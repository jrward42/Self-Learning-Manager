/* ==========================================================================
   Curio — Data Store, Calculations & Backup Utilities
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_KEY = 'curio_self_learning_v1';
  const THEME_KEY = 'curio_theme_v1';

  const GRADE_POINTS = {
    'A+': 4.0,
    'A': 4.0,
    'A-': 3.7,
    'B+': 3.3,
    'B': 3.0,
    'B-': 2.7,
    'C+': 2.3
  };

  const TIERS = ['Foundations', 'Core', 'Electives', 'Capstone'];

  const COLOR_MAP = {
    emerald: 'var(--path-emerald)',
    gold: 'var(--path-gold)',
    indigo: 'var(--path-indigo)',
    terracotta: 'var(--path-terracotta)',
    plum: 'var(--path-plum)',
    teal: 'var(--path-teal)'
  };

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function createDefaultProfile() {
    return {
      name: 'Jessica',
      title: 'Independent Scholar',
      bio: 'Exploring curiosity-driven degrees and lifelong learning purely for fun.',
      avatar: '🦉',
      weeklyGoalHours: 5,
      createdAt: new Date().toISOString()
    };
  }

  function createEmptyState() {
    return {
      version: 1,
      profile: createDefaultProfile(),
      paths: []
    };
  }

  function normalizeState(raw) {
    if (!raw || typeof raw !== 'object') return createEmptyState();
    const state = {
      version: 1,
      profile: raw.profile && typeof raw.profile === 'object' && raw.profile.name
        ? {
            name: String(raw.profile.name).trim(),
            title: String(raw.profile.title || 'Independent Scholar').trim(),
            bio: String(raw.profile.bio || '').trim(),
            avatar: String(raw.profile.avatar || '🦉').trim() || '🦉',
            weeklyGoalHours: Number(raw.profile.weeklyGoalHours) || 0,
            createdAt: raw.profile.createdAt || new Date().toISOString()
          }
        : createDefaultProfile(),
      paths: Array.isArray(raw.paths)
        ? raw.paths.map((p) => ({
            id: p.id || uid('path'),
            title: String(p.title || 'Untitled Path'),
            degreeType: String(p.degreeType || 'Self-Designed B.A.'),
            icon: String(p.icon || '📚'),
            color: COLOR_MAP[p.color] ? p.color : 'emerald',
            targetDate: p.targetDate || '',
            description: String(p.description || ''),
            archived: Boolean(p.archived),
            archivedAt: p.archivedAt || null,
            createdAt: p.createdAt || new Date().toISOString(),
            classes: Array.isArray(p.classes)
              ? p.classes.map((c) => ({
                  id: c.id || uid('cls'),
                  code: String(c.code || 'GEN 101'),
                  title: String(c.title || 'Untitled Class'),
                  tier: TIERS.includes(c.tier) ? c.tier : 'Foundations',
                  credits: Number.isFinite(Number(c.credits)) ? Number(c.credits) : 3,
                  grade: c.grade || '',
                  description: String(c.description || ''),
                  syllabus: c.syllabus && typeof c.syllabus === 'object' ? c.syllabus : null,
                  recommendedBooks: Array.isArray(c.recommendedBooks) ? c.recommendedBooks : [],
                  resources: Array.isArray(c.resources)
                    ? c.resources.map((r) => ({
                        id: r.id || uid('res'),
                        title: String(r.title || 'Resource'),
                        url: String(r.url || ''),
                        type: String(r.type || 'article'),
                        note: String(r.note || '')
                      }))
                    : [],
                  modules: Array.isArray(c.modules)
                    ? c.modules.map((m) => ({
                        id: m.id || uid('mod'),
                        title: String(m.title || 'Untitled Module'),
                        completed: Boolean(m.completed),
                        completedAt: m.completedAt || null,
                        overview: String(m.overview || ''),
                        readings: Array.isArray(m.readings)
                          ? m.readings.map((rd) => ({
                              type: String(rd.type || 'Reading'),
                              citation: String(rd.citation || ''),
                              url: String(rd.url || ''),
                              completed: Boolean(rd.completed)
                            }))
                          : [],
                        videos: Array.isArray(m.videos)
                          ? m.videos.map((vid) => ({
                              title: String(vid.title || ''),
                              creator: String(vid.creator || ''),
                              platform: String(vid.platform || 'YouTube'),
                              url: String(vid.url || ''),
                              completed: Boolean(vid.completed)
                            }))
                          : [],
                        notes: String(m.notes || ''),
                        resources: Array.isArray(m.resources)
                          ? m.resources.map((r) => ({
                              id: r.id || uid('res'),
                              title: String(r.title || 'Resource'),
                              url: String(r.url || ''),
                              type: String(r.type || 'article'),
                              note: String(r.note || ''),
                              completed: Boolean(r.completed),
                              userAdded: Boolean(r.userAdded)
                            }))
                          : [],
                        files: Array.isArray(m.files)
                          ? m.files.map((f) => ({
                              id: f.id || uid('file'),
                              name: String(f.name || 'Untitled File'),
                              size: Number(f.size) || 0,
                              mimeType: String(f.mimeType || 'application/octet-stream'),
                              uploadedAt: f.uploadedAt || new Date().toISOString().slice(0, 10),
                              completed: Boolean(f.completed),
                              dataUrl: String(f.dataUrl || '')
                            }))
                          : [],
                        studyLogs: Array.isArray(m.studyLogs)
                          ? m.studyLogs.map((l) => ({
                              id: l.id || uid('log'),
                              date: l.date || new Date().toISOString().slice(0, 10),
                              minutes: Math.max(1, Number(l.minutes) || 15),
                              reflection: String(l.reflection || '')
                            }))
                          : []
                      }))
                    : []
                }))
              : []
          }))
        : []
    };
    return state;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createEmptyState();
      return normalizeState(JSON.parse(raw));
    } catch (err) {
      console.error('Failed to load state:', err);
      return createEmptyState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error('Failed to save state:', err);
    }
  }

  function loadTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }

  // ---- Metric Calculations ----

  function getModuleMinutes(mod) {
    return (mod.studyLogs || []).reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
  }

  function getClassStats(cls) {
    const totalModules = cls.modules.length;
    const completedModules = cls.modules.filter((m) => m.completed).length;
    const percent = totalModules === 0 ? 0 : Math.round((completedModules / totalModules) * 100);
    const totalMinutes = cls.modules.reduce((sum, m) => sum + getModuleMinutes(m), 0);

    let status = 'not_started';
    if (totalModules > 0 && completedModules === totalModules) {
      status = 'completed';
    } else if (completedModules > 0 || totalMinutes > 0) {
      status = 'in_progress';
    }

    const earnedCredits = status === 'completed' ? cls.credits : 0;

    return {
      totalModules,
      completedModules,
      percent,
      totalMinutes,
      status,
      earnedCredits
    };
  }

  function getPathStats(path) {
    let totalCredits = 0;
    let earnedCredits = 0;
    let totalModules = 0;
    let completedModules = 0;
    let completedClasses = 0;
    let totalMinutes = 0;
    let gpaQualityPoints = 0;
    let gpaCredits = 0;

    path.classes.forEach((cls) => {
      const cs = getClassStats(cls);
      totalCredits += cls.credits;
      earnedCredits += cs.earnedCredits;
      totalModules += cs.totalModules;
      completedModules += cs.completedModules;
      totalMinutes += cs.totalMinutes;
      if (cs.status === 'completed') completedClasses += 1;

      if (cls.grade && GRADE_POINTS[cls.grade] !== undefined && cls.credits > 0) {
        gpaQualityPoints += GRADE_POINTS[cls.grade] * cls.credits;
        gpaCredits += cls.credits;
      }
    });

    const percent = totalModules === 0 ? 0 : Math.round((completedModules / totalModules) * 100);
    const gpa = gpaCredits > 0 ? (gpaQualityPoints / gpaCredits).toFixed(2) : null;

    return {
      totalClasses: path.classes.length,
      completedClasses,
      totalCredits,
      earnedCredits,
      totalModules,
      completedModules,
      percent,
      totalMinutes,
      gpa
    };
  }

  function getGlobalStats(state) {
    let totalCredits = 0;
    let earnedCredits = 0;
    let totalModules = 0;
    let completedModules = 0;
    let totalMinutes = 0;
    let weeklyMinutes = 0;
    let gpaQualityPoints = 0;
    let gpaCredits = 0;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const weekCutoff = sevenDaysAgo.toISOString().slice(0, 10);

    state.paths.forEach((path) => {
      const ps = getPathStats(path);
      totalCredits += ps.totalCredits;
      earnedCredits += ps.earnedCredits;
      totalModules += ps.totalModules;
      completedModules += ps.completedModules;
      totalMinutes += ps.totalMinutes;

      path.classes.forEach((cls) => {
        if (cls.grade && GRADE_POINTS[cls.grade] !== undefined && cls.credits > 0) {
          gpaQualityPoints += GRADE_POINTS[cls.grade] * cls.credits;
          gpaCredits += cls.credits;
        }
        cls.modules.forEach((mod) => {
          mod.studyLogs.forEach((log) => {
            if (log.date >= weekCutoff) {
              weeklyMinutes += Number(log.minutes) || 0;
            }
          });
        });
      });
    });

    const percent = totalModules === 0 ? 0 : Math.round((completedModules / totalModules) * 100);
    const gpa = gpaCredits > 0 ? (gpaQualityPoints / gpaCredits).toFixed(2) : null;

    const activePathsCount = state.paths.filter((p) => !p.archived).length;
    const archivedPathsCount = state.paths.length - activePathsCount;

    return {
      totalPaths: activePathsCount,
      archivedPaths: archivedPathsCount,
      totalCredits,
      earnedCredits,
      totalModules,
      completedModules,
      percent,
      totalMinutes,
      weeklyMinutes,
      gpa
    };
  }

  function getAllStudyLogs(state) {
    const logs = [];
    state.paths.forEach((path) => {
      path.classes.forEach((cls) => {
        cls.modules.forEach((mod) => {
          mod.studyLogs.forEach((log) => {
            logs.push({
              ...log,
              pathId: path.id,
              pathTitle: path.title,
              classId: cls.id,
              classCode: cls.code,
              classTitle: cls.title,
              moduleId: mod.id,
              moduleTitle: mod.title
            });
          });
        });
      });
    });
    logs.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return logs;
  }

  function formatDuration(minutes) {
    const m = Math.round(Number(minutes) || 0);
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60);
    const rem = m % 60;
    return rem === 0 ? `${h}h` : `${h}h ${rem}m`;
  }

  function createSamplePath() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      id: uid('path'),
      title: 'Creative Computing & Visual Design',
      degreeType: 'Self-Designed B.A.',
      icon: '🎨',
      color: 'emerald',
      targetDate: '',
      description: 'An independent exploration of interactive graphics, typography, and playful web experiments—built purely for curiosity.',
      createdAt: new Date().toISOString(),
      classes: [
        {
          id: uid('cls'),
          code: 'DES 101',
          title: 'Visual Hierarchy & Typography',
          tier: 'Foundations',
          credits: 3,
          grade: 'A',
          description: 'Type pairing, rhythm, grids, and editorial layouts.',
          modules: [
            {
              id: uid('mod'),
              title: 'Anatomy of Type & Serif vs. Sans Pairing',
              completed: true,
              completedAt: today,
              notes: 'High-contrast serifs pair wonderfully with geometric or humanist sans-serifs for body text.',
              resources: [
                { id: uid('res'), title: 'Butterick’s Practical Typography', url: 'https://practicaltypography.com/', type: 'book' }
              ],
              studyLogs: [
                { id: uid('log'), date: today, minutes: 45, reflection: 'Studied typographic scale ratios and practiced pairing Fraunces with Jakarta Sans.' }
              ]
            },
            {
              id: uid('mod'),
              title: 'Grid Systems & Whitespace Rhythm',
              completed: true,
              completedAt: today,
              notes: 'Generous margins create calm editorial hierarchy.',
              resources: [],
              studyLogs: [
                { id: uid('log'), date: today, minutes: 35, reflection: 'Sketched 3 poster grid layouts.' }
              ]
            }
          ]
        },
        {
          id: uid('cls'),
          code: 'ART 204',
          title: 'Generative Art with Canvas & Math',
          tier: 'Core',
          credits: 4,
          grade: '',
          description: 'Noise fields, trigonometry, color palettes, and algorithmic drawing.',
          modules: [
            {
              id: uid('mod'),
              title: 'Flow Fields & Perlin Noise',
              completed: true,
              completedAt: today,
              notes: 'Mapping angle to 2D noise produces organic ink-like trails.',
              resources: [
                { id: uid('res'), title: 'The Nature of Code', url: 'https://natureofcode.com/', type: 'book' }
              ],
              studyLogs: [
                { id: uid('log'), date: today, minutes: 60, reflection: 'Built a tiny particle flow sketch.' }
              ]
            },
            {
              id: uid('mod'),
              title: 'Procedural Color Palettes',
              completed: false,
              completedAt: null,
              notes: '',
              resources: [],
              studyLogs: []
            }
          ]
        },
        {
          id: uid('cls'),
          code: 'CAP 401',
          title: 'Interactive Digital Zine Capstone',
          tier: 'Capstone',
          credits: 4,
          grade: '',
          description: 'Publish a playful mini-site combining typography and generative sketches.',
          modules: [
            {
              id: uid('mod'),
              title: 'Concept Sketch & Content Outline',
              completed: false,
              completedAt: null,
              notes: '',
              resources: [],
              studyLogs: []
            }
          ]
        }
      ]
    };
  }

  // ---- IndexedDB File Storage (for uploaded module files) ----

  const FILE_DB_NAME = 'curio_files_v1';
  const FILE_STORE_NAME = 'blobs';

  function openFileDb() {
    return new Promise((resolve, reject) => {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB unavailable'));
        return;
      }
      const req = global.indexedDB.open(FILE_DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(FILE_STORE_NAME)) {
          db.createObjectStore(FILE_STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Failed to open file store'));
    });
  }

  function saveFileBlob(id, blob) {
    return openFileDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(FILE_STORE_NAME, 'readwrite');
      tx.objectStore(FILE_STORE_NAME).put(blob, id);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    }));
  }

  function getFileBlob(id) {
    return openFileDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(FILE_STORE_NAME, 'readonly');
      const req = tx.objectStore(FILE_STORE_NAME).get(id);
      req.onsuccess = () => { db.close(); resolve(req.result || null); };
      req.onerror = () => { db.close(); reject(req.error); };
    }));
  }

  function deleteFileBlob(id) {
    return openFileDb().then((db) => new Promise((resolve, reject) => {
      const tx = db.transaction(FILE_STORE_NAME, 'readwrite');
      tx.objectStore(FILE_STORE_NAME).delete(id);
      tx.oncomplete = () => { db.close(); resolve(); };
      tx.onerror = () => { db.close(); reject(tx.error); };
    })).catch(() => {});
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  global.CurioStore = {
    TIERS,
    COLOR_MAP,
    GRADE_POINTS,
    uid,
    createEmptyState,
    normalizeState,
    loadState,
    saveState,
    loadTheme,
    saveTheme,
    getModuleMinutes,
    getClassStats,
    getPathStats,
    getGlobalStats,
    getAllStudyLogs,
    formatDuration,
    createSamplePath,
    saveFileBlob,
    getFileBlob,
    deleteFileBlob,
    formatBytes
  };
})(window);
