/* ==========================================================================
   Curio — Main UI Controller & View Renderers
   ========================================================================== */

(function () {
  'use strict';

  const Store = window.CurioStore;
  const Library = window.CurioLibrary || { PATHS: [] };

  const ui = {
    state: Store.loadState(),
    theme: Store.loadTheme(),
    activeView: 'dashboard', // 'dashboard' | 'library' | 'library-class' | 'path' | 'class' | 'roadmap' | 'transcript' | 'logs'
    activePathId: null,
    activeClassId: null,
    activePathTab: 'classes', // 'classes' | 'roadmap'
    libraryPathId: Library.PATHS[0] ? Library.PATHS[0].id : null,
    libraryClassId: null,
    libraryFilter: 'all', // 'all' | 'Required' | 'Elective'
    roadmapPathId: 'all',
    transcriptTab: 'transcript', // 'transcript' | 'diploma'
    diplomaPathId: null,
    openClasses: new Set(),
    openModules: new Set(),
    openLinkFormModules: new Set(),
    drawerContext: null // { pathId, classId, moduleId }
  };

  // ---- Utilities ----

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    if (!raw) return '';
    try {
      const parsed = new URL(raw);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
      return '';
    } catch {
      return '';
    }
  }

  function statusLabel(status) {
    if (status === 'completed') return 'Completed';
    if (status === 'in_progress') return 'In Progress';
    return 'Not Started';
  }

  function statusBadgeClass(status) {
    if (status === 'completed') return 'badge-accent';
    if (status === 'in_progress') return 'badge-gold';
    return 'badge-neutral';
  }

  function resourceTypeLabel(type) {
    const map = {
      oer: '📘 Open Textbook (OER)',
      journal: '📑 Academic Article',
      book: '📖 Book',
      course: '🎓 Open Course',
      article: '📄 Article',
      video: '▶️ YouTube',
      podcast: '🎧 Podcast',
      notes: '📝 Notes',
      project: '🛠️ Project',
      other: '🏛️ Archive'
    };
    return map[type] || '🔗 Resource';
  }

  function renderModuleVideosHtml(videos) {
    if (!Array.isArray(videos) || videos.length === 0) return '';
    return `
      <div class="module-videos-box">
        <div class="module-readings-title">🎬 Video Lectures &amp; Documentaries (${videos.length})</div>
        <ul class="module-videos-list">
          ${videos.map((vid) => {
            const plat = String(vid.platform || 'YouTube');
            const pLow = plat.toLowerCase();
            let platClass = 'plat-open';
            if (pLow.includes('youtube')) platClass = 'plat-youtube';
            else if (pLow.includes('netflix')) platClass = 'plat-netflix';
            else if (pLow.includes('prime')) platClass = 'plat-prime';
            else if (pLow.includes('hbo') || pLow.includes('max')) platClass = 'plat-hbo';
            const href = safeUrl(vid.url);
            const titleHtml = href
              ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(vid.title)}</strong> ↗</a>`
              : `<strong>${escapeHtml(vid.title)}</strong>`;
            return `
              <li class="module-video-item">
                <div class="module-video-main">
                  <span class="video-platform-tag ${platClass}">${escapeHtml(plat)}</span>
                  <span>${titleHtml}</span>
                  ${vid.creator ? `<span class="video-creator">— ${escapeHtml(vid.creator)}</span>` : ''}
                </div>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `;
  }

  function renderModuleReadingsHtml(readings) {
    if (!Array.isArray(readings) || readings.length === 0) return '';
    return `
      <div class="module-readings-box">
        <div class="module-readings-title">Assigned Readings &amp; Academic References (${readings.length})</div>
        <ul class="module-readings-list">
          ${readings.map((rd) => {
            const typeKey = String(rd.type || 'Book').toLowerCase();
            const tagClass = typeKey === 'oer' ? 'tag-oer' : typeKey === 'article' ? 'tag-article' : '';
            const href = safeUrl(rd.url);
            const citationHtml = href
              ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(rd.citation)} ↗</a>`
              : `<span>${escapeHtml(rd.citation)}</span>`;
            return `
              <li class="module-reading-item">
                <span class="reading-tag ${tagClass}">${escapeHtml(rd.type || 'Reading')}</span>
                <div>${citationHtml}</div>
              </li>
            `;
          }).join('')}
        </ul>
      </div>
    `;
  }

  function renderSyllabusSummaryCard(cls) {
    const syllabus = cls.syllabus || {};
    const resources = cls.resources || [];
    const recBooks = cls.recommendedBooks || [];
    const modCount = Array.isArray(cls.modules) ? cls.modules.length : 0;
    const oerCount = resources.filter((r) => r.type === 'oer' || r.type === 'course').length;
    const articleCount = resources.filter((r) => r.type === 'journal' || r.type === 'article').length;
    const summaryText = syllabus.summary ||
      `${cls.description} Structured across ${modCount} self-paced modules${syllabus.academicBasis ? ` (${syllabus.academicBasis})` : ''}, combining open-access textbooks, scholarly articles, and multimedia resources.`;

    return `
      <section class="syllabus-summary-card" aria-label="Class Syllabus Summary">
        <div class="eyebrow">Class Syllabus Summary</div>
        <p class="syllabus-summary-text">${escapeHtml(summaryText)}</p>
        <div class="syllabus-summary-strip">
          <div>
            <div class="syllabus-summary-stat-label">Structure</div>
            <div class="syllabus-summary-stat-val">12 Weeks · ${modCount} Modules</div>
          </div>
          <div>
            <div class="syllabus-summary-stat-label">Open-Source Core</div>
            <div class="syllabus-summary-stat-val">${oerCount} OER / Open ${oerCount === 1 ? 'Course' : 'Courses'}</div>
          </div>
          <div>
            <div class="syllabus-summary-stat-label">Academic Articles</div>
            <div class="syllabus-summary-stat-val">${articleCount} ${articleCount === 1 ? 'Article / Journal' : 'Articles & Journals'}</div>
          </div>
          <div>
            <div class="syllabus-summary-stat-label">Non-OER Print Titles</div>
            <div class="syllabus-summary-stat-val">${recBooks.length > 0 ? `${recBooks.length} Recommended ${recBooks.length === 1 ? 'Book' : 'Books'}` : 'Optional Further Reading'}</div>
          </div>
        </div>
      </section>
    `;
  }

  function renderGroupedResourcesHtml(resources, recommendedBooks) {
    const resList = resources || [];
    const recBooks = recommendedBooks || [];

    const oerItems = resList.filter((r) => r.type === 'oer' || r.type === 'course');
    const articleItems = resList.filter((r) => r.type === 'journal' || r.type === 'article');
    const mediaItems = resList.filter((r) => !['oer', 'course', 'journal', 'article'].includes(r.type));

    const renderCard = (r) => {
      const href = safeUrl(r.url);
      const titleHtml = href
        ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(r.title)} ↗</a>`
        : `<strong>${escapeHtml(r.title)}</strong>`;
      return `
        <div class="syllabus-resource-card">
          <div>
            <div>${titleHtml}</div>
            ${r.note ? `<div class="muted-xs" style="margin-top:4px;">${escapeHtml(r.note)}</div>` : ''}
            ${Array.isArray(r.modules) && r.modules.length > 0 ? `
              <div class="resource-module-tags">
                ${r.modules.map((idx) => `<span class="resource-module-tag">Module ${idx + 1}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          <span class="badge badge-neutral">${resourceTypeLabel(r.type)}</span>
        </div>
      `;
    };

    const groups = [];
    if (oerItems.length > 0) {
      groups.push(`
        <div class="reading-group-heading">Open-Source Textbooks &amp; Open Courses (Free)</div>
        <div class="syllabus-resource-list">${oerItems.map(renderCard).join('')}</div>
      `);
    }
    if (articleItems.length > 0) {
      groups.push(`
        <div class="reading-group-heading">Suggested Academic Articles &amp; Open Journals</div>
        <div class="syllabus-resource-list">${articleItems.map(renderCard).join('')}</div>
      `);
    }
    if (mediaItems.length > 0) {
      groups.push(`
        <div class="reading-group-heading">Lectures, Videos, Podcasts &amp; Digital Archives</div>
        <div class="syllabus-resource-list">${mediaItems.map(renderCard).join('')}</div>
      `);
    }
    if (recBooks.length > 0) {
      groups.push(`
        <div class="reading-group-heading">Recommended Non-Open-Source Reading (Library / Print)</div>
        <div class="syllabus-resource-list">
          ${recBooks.map((b) => `
            <div class="non-oer-book-card">
              <div class="non-oer-book-title">${escapeHtml(b.title)}</div>
              <div class="non-oer-book-author">${escapeHtml(b.author || '')}</div>
              ${b.note ? `<div class="muted-xs" style="margin-top:4px;">${escapeHtml(b.note)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      `);
    }

    if (groups.length === 0) {
      return `<p class="muted-xs">No curated links listed for this class yet.</p>`;
    }
    return groups.join('');
  }

  function persist() {
    Store.saveState(ui.state);
  }

  function showToast(message) {
    const region = document.getElementById('toast-region');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  function applyTheme(theme) {
    ui.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    Store.saveTheme(theme);
    const isDark = theme === 'dark';
    const icon = isDark ? '☀️' : '🌙';
    const label = isDark ? 'Light Mode' : 'Dark Mode';
    document.getElementById('theme-icon').textContent = icon;
    document.getElementById('theme-label').textContent = label;
    document.getElementById('mobile-theme-btn').textContent = icon;
  }

  function findPath(pathId) {
    return ui.state.paths.find((p) => p.id === pathId) || null;
  }

  function findClass(pathId, classId) {
    const path = findPath(pathId);
    if (!path) return null;
    return path.classes.find((c) => c.id === classId) || null;
  }

  function findModule(pathId, classId, moduleId) {
    const cls = findClass(pathId, classId);
    if (!cls) return null;
    return cls.modules.find((m) => m.id === moduleId) || null;
  }

  // ---- Navigation & Sidebar ----

  function renderSidebar() {
    const profile = ui.state.profile;
    document.getElementById('sidebar-avatar').textContent = profile ? profile.avatar : '✨';
    document.getElementById('sidebar-name').textContent = profile ? profile.name : 'Create Profile';
    document.getElementById('sidebar-title').textContent = profile
      ? profile.title || 'Independent Scholar'
      : 'Click to set up';

    document.querySelectorAll('.nav-item').forEach((btn) => {
      const isLibraryGroup = btn.dataset.view === 'library' && (ui.activeView === 'library' || ui.activeView === 'library-class');
      btn.classList.toggle('is-active', btn.dataset.view === ui.activeView || isLibraryGroup);
    });

    const pathsEl = document.getElementById('sidebar-paths');
    const activePaths = ui.state.paths.filter((p) => !p.archived);
    const archivedCount = ui.state.paths.length - activePaths.length;

    if (activePaths.length === 0) {
      pathsEl.innerHTML = archivedCount > 0
        ? `<div class="muted-xs" style="padding: 8px 10px;">${archivedCount} archived on Dashboard.</div>`
        : `<div class="muted-xs" style="padding: 8px 10px;">No learning paths yet.</div>`;
    } else {
      pathsEl.innerHTML = activePaths
        .map((path) => {
          const stats = Store.getPathStats(path);
          const isActive = (ui.activeView === 'path' || ui.activeView === 'class') && ui.activePathId === path.id;
          return `
            <button type="button" class="sidebar-path-item ${isActive ? 'is-active' : ''}" data-open-path="${escapeHtml(path.id)}">
              <span aria-hidden="true">${escapeHtml(path.icon)}</span>
              <span class="sidebar-path-title">${escapeHtml(path.title)}</span>
              <span class="sidebar-path-pct">${stats.percent}%</span>
            </button>
          `;
        })
        .join('');
    }
  }

  function toggleArchivePath(pathId) {
    const path = findPath(pathId);
    if (!path) return;
    path.archived = !path.archived;
    path.archivedAt = path.archived ? new Date().toISOString().slice(0, 10) : null;
    persist();
    renderAll();
    showToast(path.archived ? `Archived "${path.title}".` : `Restored "${path.title}" to active paths!`);
  }

  function deletePathById(pathId) {
    const path = findPath(pathId);
    if (!path) return;
    if (!confirm(`Delete "${path.title}" and all of its classes, modules, notes, and logs? This cannot be undone.`)) {
      return;
    }
    ui.state.paths = ui.state.paths.filter((p) => p.id !== pathId);
    if (ui.activePathId === pathId) {
      ui.activePathId = null;
      ui.activeView = 'dashboard';
    }
    if (ui.drawerContext && ui.drawerContext.pathId === pathId) {
      closeDrawer();
    }
    persist();
    renderAll();
    showToast(`Deleted "${path.title}".`);
  }

  function navigate(view, opts = {}) {
    ui.activeView = view;
    if (opts.pathId !== undefined) ui.activePathId = opts.pathId;
    if (opts.classId !== undefined) ui.activeClassId = opts.classId;
    if (opts.pathTab !== undefined) ui.activePathTab = opts.pathTab;
    if (opts.openClassId) ui.openClasses.add(opts.openClassId);
    closeMobileSidebar();
    renderAll();
  }

  function closeMobileSidebar() {
    document.querySelector('.sidebar').classList.remove('is-mobile-open');
  }

  // ---- Main Render Router ----

  function renderAll() {
    renderSidebar();
    const container = document.getElementById('view-container');
    container.classList.toggle('is-full-bleed', ui.activeView === 'class');

    if (!ui.state.profile) {
      container.innerHTML = renderOnboarding();
      return;
    }

    if (ui.activeView === 'dashboard') {
      container.innerHTML = renderDashboard();
    } else if (ui.activeView === 'library') {
      container.innerHTML = renderLibraryView();
    } else if (ui.activeView === 'library-class') {
      container.innerHTML = renderLibraryClassDetailView();
    } else if (ui.activeView === 'path') {
      const path = findPath(ui.activePathId);
      if (!path) {
        ui.activeView = 'dashboard';
        container.innerHTML = renderDashboard();
      } else {
        container.innerHTML = renderPathDetail(path);
      }
    } else if (ui.activeView === 'class') {
      const path = findPath(ui.activePathId);
      const cls = path ? findClass(path.id, ui.activeClassId) : null;
      if (!path || !cls) {
        ui.activeView = path ? 'path' : 'dashboard';
        container.classList.remove('is-full-bleed');
        container.innerHTML = path ? renderPathDetail(path) : renderDashboard();
      } else {
        container.innerHTML = renderClassDetailPage(path, cls);
      }
    } else if (ui.activeView === 'roadmap') {
      container.innerHTML = renderRoadmapView();
    } else if (ui.activeView === 'transcript') {
      container.innerHTML = renderTranscriptView();
    } else if (ui.activeView === 'logs') {
      container.innerHTML = renderLogsView();
    }

    if (ui.drawerContext) {
      refreshDrawer();
    }
  }

  // ---- View 0: First-Time Onboarding ----

  function renderOnboarding() {
    return `
      <section class="onboarding-card">
        <div class="onboarding-badge">🎓 Welcome to Curio</div>
        <h1>Design your own degree, purely for fun.</h1>
        <p>Create your learner profile to start organizing self-directed learning paths, classes, and modules—complete with credits, notes, study logs, a visual curriculum roadmap, and printable transcripts.</p>

        <form id="onboarding-profile-form">
          <div class="form-grid">
            <label class="field">
              <span>Your Name *</span>
              <input type="text" id="ob-name" class="input" placeholder="e.g. Alex Rivera" required>
            </label>
            <label class="field">
              <span>Scholar Title</span>
              <input type="text" id="ob-title" class="input" placeholder="e.g. Curious Polymath" value="Independent Scholar">
            </label>
          </div>
          <label class="field">
            <span>Learning Motto (optional)</span>
            <textarea id="ob-bio" class="textarea" rows="2" placeholder="What sparks your curiosity?"></textarea>
          </label>
          <div class="form-grid">
            <label class="field">
              <span>Avatar Emoji</span>
              <input type="text" id="ob-avatar" class="input" maxlength="4" value="🦉">
            </label>
            <label class="field">
              <span>Weekly Study Goal (hours, optional)</span>
              <input type="number" id="ob-goal" class="input" min="0" max="100" step="0.5" value="5">
            </label>
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; gap:12px; margin-top:18px;">
            <button type="submit" class="btn btn-primary">Create My Profile</button>
            <button type="button" id="ob-import-trigger" class="btn btn-ghost">Restore from Backup JSON</button>
          </div>
        </form>
      </section>
    `;
  }

  // ---- View 1: Dashboard ----

  function renderDashboard() {
    const profile = ui.state.profile;
    const stats = Store.getGlobalStats(ui.state);
    const recentLogs = Store.getAllStudyLogs(ui.state).slice(0, 5);
    const weeklyHours = (stats.weeklyMinutes / 60).toFixed(1);
    const goalText = profile.weeklyGoalHours > 0
      ? `${weeklyHours}h / ${profile.weeklyGoalHours}h this week`
      : `${Store.formatDuration(stats.weeklyMinutes)} this week`;

    const activePaths = ui.state.paths.filter((p) => !p.archived);
    const archivedPaths = ui.state.paths.filter((p) => p.archived);

    const renderPathCardHtml = (path) => {
      const ps = Store.getPathStats(path);
      const accent = Store.COLOR_MAP[path.color] || 'var(--accent)';
      return `
        <article class="path-card ${path.archived ? 'is-archived' : ''}" style="--card-accent: ${accent}" data-open-path="${escapeHtml(path.id)}">
          <div class="path-card-top">
            <div class="path-icon-box" aria-hidden="true">${escapeHtml(path.icon)}</div>
            <div style="display:flex; gap:6px; align-items:center;">
              ${path.archived ? `<span class="badge badge-gold">Archived</span>` : ''}
              <span class="badge badge-neutral">${escapeHtml(path.degreeType)}</span>
            </div>
          </div>
          <h3 class="path-card-title">${escapeHtml(path.title)}</h3>
          <p class="path-card-desc">${escapeHtml(path.description || 'No description yet—click to build your syllabus.')}</p>
          <div class="path-card-footer">
            <div class="path-card-stats">
              <span>${ps.earnedCredits} / ${ps.totalCredits} credits · ${ps.totalClasses} ${ps.totalClasses === 1 ? 'class' : 'classes'}</span>
              <strong class="mono">${ps.percent}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${ps.percent}%; background:${accent};"></div>
            </div>
            <div class="path-card-actions">
              <button
                type="button"
                class="btn btn-ghost btn-sm"
                data-archive-path="${escapeHtml(path.id)}"
              >${path.archived ? '↩️ Restore' : '📦 Archive'}</button>
              <button
                type="button"
                class="btn btn-danger-ghost btn-sm"
                data-delete-path="${escapeHtml(path.id)}"
              >🗑️ Delete</button>
            </div>
          </div>
        </article>
      `;
    };

    const pathsHtml = activePaths.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-state-icon">🧭</div>
          <h3>${archivedPaths.length > 0 ? 'No active learning paths' : 'Start your first Learning Path'}</h3>
          <p>${archivedPaths.length > 0
            ? 'All your paths are currently archived below. Restore one anytime, or start a new degree from the Library!'
            : 'Think of a Learning Path like a self-designed major or passion degree. Add classes inside it, then break each class into bite-sized modules.'}</p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-nav="library">📚 Browse Library</button>
            <button type="button" class="btn btn-secondary" data-action="new-path">+ Create Custom Path</button>
          </div>
        </div>
      `
      : `<div class="path-grid">${activePaths.map(renderPathCardHtml).join('')}</div>`;

    const archivedSectionHtml = archivedPaths.length > 0
      ? `
        <details class="archived-section">
          <summary>📦 Archived Learning Paths (${archivedPaths.length})</summary>
          <div class="path-grid">${archivedPaths.map(renderPathCardHtml).join('')}</div>
        </details>
      `
      : '';

    const recentLogsHtml = recentLogs.length === 0
      ? `<div class="muted-xs">No study sessions logged yet. Open any module inside a class to log your first session!</div>`
      : `
        <div class="log-feed">
          ${recentLogs.map((log) => `
            <div class="log-card">
              <div>
                <div style="font-weight:600; font-size:0.92rem;">
                  <span class="course-code" style="margin-right:6px;">${escapeHtml(log.classCode)}</span>
                  ${escapeHtml(log.moduleTitle)}
                </div>
                <div class="muted-xs" style="margin-top:4px;">
                  ${escapeHtml(log.pathTitle)}${log.reflection ? ` · “${escapeHtml(log.reflection)}”` : ''}
                </div>
              </div>
              <div style="text-align:right; flex-shrink:0;">
                <span class="badge badge-accent">${Store.formatDuration(log.minutes)}</span>
                <div class="muted-xs" style="margin-top:4px;">${escapeHtml(log.date)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      `;

    return `
      <header class="page-header">
        <div>
          <div class="eyebrow">${escapeHtml(profile.avatar)} ${escapeHtml(profile.title)}</div>
          <h1 class="page-title">Welcome back, ${escapeHtml(profile.name)}</h1>
          ${profile.bio ? `<p class="page-subtitle">${escapeHtml(profile.bio)}</p>` : ''}
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-secondary" data-action="edit-profile">Edit Profile</button>
          <button type="button" class="btn btn-primary" data-action="new-path">+ New Learning Path</button>
        </div>
      </header>

      <section class="stat-grid" aria-label="Progress Overview">
        <div class="stat-card">
          <div class="eyebrow">Credits Earned</div>
          <div class="stat-value">${stats.earnedCredits} <span style="font-size:1rem; color:var(--text-soft); font-weight:500;">/ ${stats.totalCredits}</span></div>
          <div class="stat-meta">${stats.completedModules} of ${stats.totalModules} modules complete</div>
        </div>
        <div class="stat-card">
          <div class="eyebrow">Overall Mastery</div>
          <div class="stat-value">${stats.percent}%</div>
          <div class="stat-meta">${stats.totalPaths} learning ${stats.totalPaths === 1 ? 'path' : 'paths'}</div>
        </div>
        <div class="stat-card">
          <div class="eyebrow">Mastery GPA</div>
          <div class="stat-value">${stats.gpa ?? '—'}</div>
          <div class="stat-meta">${stats.gpa ? 'Weighted by graded credits' : 'Optional — grade classes when ready'}</div>
        </div>
        <div class="stat-card">
          <div class="eyebrow">Study Time</div>
          <div class="stat-value">${Store.formatDuration(stats.totalMinutes)}</div>
          <div class="stat-meta">${goalText}</div>
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Your Learning Paths</h2>
          ${activePaths.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" data-action="new-path">+ Add Path</button>` : ''}
        </div>
        ${pathsHtml}
        ${archivedSectionHtml}
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Recent Study Activity</h2>
          ${recentLogs.length > 0 ? `<button type="button" class="btn btn-ghost btn-sm" data-nav="logs">View All Logs →</button>` : ''}
        </div>
        ${recentLogsHtml}
      </section>
    `;
  }

  // ---- View 1B: Curated Curriculum Library ----

  function findLibraryPath(libPathId) {
    return Library.PATHS.find((p) => p.id === libPathId) || Library.PATHS[0] || null;
  }

  function buildClassFromLibrary(libClass) {
    const classResources = libClass.resources || [];
    return {
      id: Store.uid('cls'),
      code: libClass.code,
      title: libClass.title,
      tier: libClass.tier,
      credits: libClass.credits,
      grade: '',
      description: libClass.description,
      syllabus: libClass.syllabus ? JSON.parse(JSON.stringify(libClass.syllabus)) : null,
      recommendedBooks: Array.isArray(libClass.recommendedBooks)
        ? JSON.parse(JSON.stringify(libClass.recommendedBooks))
        : [],
      resources: classResources.map((r) => ({
        id: Store.uid('res'),
        title: r.title,
        url: r.url,
        type: r.type || 'article',
        note: r.note || '',
        modules: Array.isArray(r.modules) ? [...r.modules] : []
      })),
      modules: (libClass.modules || []).map((modTitle, idx) => {
        const linked = classResources.filter((r) =>
          Array.isArray(r.modules) ? r.modules.includes(idx) : idx === 0
        );
        const weekItem = libClass.syllabus && Array.isArray(libClass.syllabus.weeklyPlan)
          ? libClass.syllabus.weeklyPlan[idx]
          : null;
        return {
          id: Store.uid('mod'),
          title: modTitle,
          completed: false,
          completedAt: null,
          overview: weekItem && weekItem.focus ? weekItem.focus : '',
          readings: weekItem && Array.isArray(weekItem.readings)
            ? JSON.parse(JSON.stringify(weekItem.readings))
            : [],
          videos: weekItem && Array.isArray(weekItem.videos)
            ? JSON.parse(JSON.stringify(weekItem.videos))
            : [],
          notes: '',
          resources: linked.map((r) => ({
            id: Store.uid('res'),
            title: r.title,
            url: r.url,
            type: r.type || 'article',
            note: r.note || ''
          })),
          studyLogs: []
        };
      })
    };
  }

  function adoptLibraryPath(libPathId, mode) {
    const libPath = findLibraryPath(libPathId);
    if (!libPath) return;

    const selectedClasses = mode === 'required'
      ? libPath.classes.filter((c) => c.requirement === 'Required')
      : libPath.classes;

    const created = {
      id: Store.uid('path'),
      title: libPath.title,
      degreeType: libPath.degreeType,
      icon: libPath.icon,
      color: libPath.color,
      targetDate: '',
      description: libPath.description,
      createdAt: new Date().toISOString(),
      classes: selectedClasses.map(buildClassFromLibrary)
    };

    ui.state.paths.push(created);
    if (created.classes[0]) ui.openClasses.add(created.classes[0].id);
    persist();
    navigate('path', { pathId: created.id, pathTab: 'classes' });
    showToast(`Added "${libPath.title}" (${created.classes.length} classes) to your Learning Paths!`);
  }

  function openAdoptClassModal(libPathId, libClassId) {
    const libPath = findLibraryPath(libPathId);
    if (!libPath) return;
    const libClass = libPath.classes.find((c) => c.id === libClassId);
    if (!libClass) return;

    if (ui.state.paths.length === 0) {
      // Create a new path based on the library program and add this class to it
      const createdPath = {
        id: Store.uid('path'),
        title: libPath.title,
        degreeType: libPath.degreeType,
        icon: libPath.icon,
        color: libPath.color,
        targetDate: '',
        description: libPath.description,
        createdAt: new Date().toISOString(),
        classes: [buildClassFromLibrary(libClass)]
      };
      ui.state.paths.push(createdPath);
      ui.openClasses.add(createdPath.classes[0].id);
      persist();
      renderAll();
      showToast(`Created "${libPath.title}" and added ${libClass.code}!`);
      return;
    }

    document.getElementById('adopt-lib-path-id').value = libPath.id;
    document.getElementById('adopt-lib-class-id').value = libClass.id;
    document.getElementById('adopt-class-summary').textContent =
      `${libClass.code} — ${libClass.title} (${libClass.credits} credits, ${libClass.modules.length} starter modules)`;

    const select = document.getElementById('adopt-target-path');
    select.innerHTML = ui.state.paths
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.icon)} ${escapeHtml(p.title)}</option>`)
      .join('');

    document.getElementById('adopt-class-modal').showModal();
  }

  function openSyllabusModal(cls, opts = {}) {
    if (!cls) return;
    const syllabus = cls.syllabus;
    const resources = cls.resources || [];

    document.getElementById('syllabus-modal-eyebrow').textContent =
      `${cls.code} · ${cls.tier} · ${cls.credits} Credits`;
    document.getElementById('syllabus-modal-title').textContent = cls.title;

    const parts = [];

    if (syllabus && syllabus.academicBasis) {
      parts.push(`<div class="library-inspired" style="margin-bottom:16px;">🏛️ ${escapeHtml(syllabus.academicBasis)}</div>`);
    }

    parts.push(renderSyllabusSummaryCard(cls));

    if (syllabus && Array.isArray(syllabus.objectives) && syllabus.objectives.length > 0) {
      parts.push(`
        <section class="syllabus-section">
          <h3>Learning Objectives</h3>
          <ul class="syllabus-objectives">
            ${syllabus.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
          </ul>
        </section>
      `);
    }

    if (syllabus && Array.isArray(syllabus.weeklyPlan) && syllabus.weeklyPlan.length > 0) {
      parts.push(`
        <section class="syllabus-section">
          <h3>Course Syllabus &amp; Schedule</h3>
          <div class="syllabus-schedule">
            ${syllabus.weeklyPlan.map((w) => `
              <div class="syllabus-week-row">
                <div class="syllabus-week-label">${escapeHtml(w.weeks)}</div>
                <div>
                  <div style="font-weight:600; font-size:0.9rem;">${escapeHtml(w.topic)}</div>
                  <div class="module-focus-text">${escapeHtml(w.focus)}</div>
                  ${renderModuleVideosHtml(w.videos)}
                  ${renderModuleReadingsHtml(w.readings)}
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      `);
    }

    if (syllabus && syllabus.project) {
      parts.push(`
        <section class="syllabus-section">
          <h3>Suggested Self-Study Project</h3>
          <div class="syllabus-project-box">${escapeHtml(syllabus.project)}</div>
        </section>
      `);
    }

    if (resources.length > 0 || (cls.recommendedBooks && cls.recommendedBooks.length > 0)) {
      parts.push(`
        <section class="syllabus-section">
          <h3>Curated Readings, Lectures &amp; Media</h3>
          ${renderGroupedResourcesHtml(resources, cls.recommendedBooks)}
        </section>
      `);
    }

    document.getElementById('syllabus-modal-body').innerHTML = parts.join('');

    const adoptBtn = document.getElementById('syllabus-adopt-btn');
    if (opts.libPathId && opts.libClassId) {
      adoptBtn.dataset.libPathId = opts.libPathId;
      adoptBtn.dataset.libClassId = opts.libClassId;
      adoptBtn.classList.remove('hidden');
    } else {
      adoptBtn.classList.add('hidden');
    }

    document.getElementById('syllabus-modal').showModal();
  }

  function renderLibraryClassCard(libPath, libClass) {
    const isReq = libClass.requirement === 'Required';
    const resList = libClass.resources || [];
    const mediaTypes = [...new Set(resList.map((r) => resourceTypeLabel(r.type)))];

    return `
      <article class="library-class-card" data-open-lib-class="${escapeHtml(libClass.id)}" data-lib-path-id="${escapeHtml(libPath.id)}">
        <div class="library-class-top">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="course-code">${escapeHtml(libClass.code)}</span>
            <span class="badge ${isReq ? 'badge-accent' : 'badge-gold'}">${escapeHtml(libClass.requirement)}</span>
          </div>
          <span class="muted-xs mono">${libClass.credits} cr · ${escapeHtml(libClass.tier)}</span>
        </div>
        <h3 class="library-class-title">${escapeHtml(libClass.title)}</h3>
        <p class="library-class-desc">${escapeHtml(libClass.description)}</p>
        ${mediaTypes.length > 0 ? `
          <div class="library-card-links-preview">
            ${mediaTypes.map((label) => `<span class="badge badge-neutral">${label}</span>`).join('')}
          </div>
        ` : ''}
        <details class="library-modules-preview">
          <summary>Preview ${libClass.modules.length} starter modules &amp; ${resList.length} links</summary>
          <ul>
            ${libClass.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
          </ul>
        </details>
        <div class="library-class-footer">
          <button
            type="button"
            class="btn btn-ghost btn-sm"
            data-open-lib-class="${escapeHtml(libClass.id)}"
            data-lib-path-id="${escapeHtml(libPath.id)}"
          >View Class →</button>
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            data-adopt-class="${escapeHtml(libClass.id)}"
            data-lib-path-id="${escapeHtml(libPath.id)}"
          >+ Add to My Path</button>
        </div>
      </article>
    `;
  }

  function renderLibraryClassDetailView() {
    const libPath = findLibraryPath(ui.libraryPathId);
    if (!libPath) return renderLibraryView();
    const classIdx = libPath.classes.findIndex((c) => c.id === ui.libraryClassId);
    const libClass = classIdx >= 0 ? libPath.classes[classIdx] : null;
    if (!libClass) return renderLibraryView();

    const accent = Store.COLOR_MAP[libPath.color] || 'var(--accent)';
    const isReq = libClass.requirement === 'Required';
    const syllabus = libClass.syllabus || {};
    const resources = libClass.resources || [];
    const prevClass = classIdx > 0 ? libPath.classes[classIdx - 1] : null;
    const nextClass = classIdx < libPath.classes.length - 1 ? libPath.classes[classIdx + 1] : null;

    // Check if this class code already exists in any of Jessica's active paths
    let existingMatch = null;
    for (const p of ui.state.paths) {
      const found = p.classes.find((c) => c.code === libClass.code);
      if (found) {
        existingMatch = { path: p, cls: found };
        break;
      }
    }

    return `
      <div style="margin-bottom:14px;">
        <button type="button" class="btn btn-ghost btn-sm" data-nav="library">← Back to ${escapeHtml(libPath.title)} Library</button>
      </div>

      <section class="path-hero" style="--hero-accent:${accent};">
        ${syllabus.academicBasis ? `<div class="library-inspired">🏛️ ${escapeHtml(syllabus.academicBasis)}</div>` : ''}
        <div class="path-hero-top">
          <div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:8px;">
              <span class="course-code">${escapeHtml(libClass.code)}</span>
              <span class="badge ${isReq ? 'badge-accent' : 'badge-gold'}">${escapeHtml(libClass.requirement)}</span>
              <span class="badge badge-neutral">${escapeHtml(libClass.tier)}</span>
              <span class="badge badge-neutral mono">${libClass.credits} credits</span>
            </div>
            <h1 class="page-title" style="font-size:1.8rem;">${escapeHtml(libClass.title)}</h1>
          </div>
          <div class="page-actions">
            ${existingMatch ? `
              <button
                type="button"
                class="btn btn-secondary btn-sm"
                data-jump-class="${escapeHtml(existingMatch.cls.id)}"
                data-path-id="${escapeHtml(existingMatch.path.id)}"
              >✓ Open in "${escapeHtml(existingMatch.path.title)}" →</button>
            ` : ''}
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-adopt-class="${escapeHtml(libClass.id)}"
              data-lib-path-id="${escapeHtml(libPath.id)}"
            >+ Add Class to My Path</button>
          </div>
        </div>

        <p class="muted">${escapeHtml(libClass.description)}</p>
      </section>

      ${renderSyllabusSummaryCard(libClass)}

      <div class="library-class-detail-grid">
        <div style="display:flex; flex-direction:column; gap:20px;">
          ${Array.isArray(syllabus.objectives) && syllabus.objectives.length > 0 ? `
            <section class="card">
              <h2 class="section-title" style="margin-bottom:12px;">Learning Objectives</h2>
              <ul class="syllabus-objectives">
                ${syllabus.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}
              </ul>
            </section>
          ` : ''}

          <section class="card">
            <div class="section-header" style="margin-bottom:14px;">
              <div>
                <h2 class="section-title">Course Syllabus &amp; Modules</h2>
                <div class="muted-xs">${libClass.modules.length} starter modules included when you add this class</div>
              </div>
            </div>
            ${Array.isArray(syllabus.weeklyPlan) && syllabus.weeklyPlan.length > 0 ? `
              <div class="syllabus-schedule">
                ${syllabus.weeklyPlan.map((w, i) => {
                  const modResources = resources.filter((r) =>
                    Array.isArray(r.modules) ? r.modules.includes(i) : i === 0
                  );
                  return `
                    <div class="syllabus-week-row">
                      <div>
                        <div class="syllabus-week-label">${escapeHtml(w.weeks)}</div>
                        <div class="muted-xs mono" style="margin-top:2px;">Module ${i + 1}</div>
                      </div>
                      <div>
                        <div style="font-weight:600; font-size:0.96rem;">${escapeHtml(w.topic)}</div>
                        <div class="module-focus-text">${escapeHtml(w.focus)}</div>
                        ${renderModuleVideosHtml(w.videos)}
                        ${renderModuleReadingsHtml(w.readings)}
                        ${modResources.length > 0 ? `
                          <div class="module-materials-list">
                            ${modResources.map((r) => {
                              const href = safeUrl(r.url);
                              const shortType = resourceTypeLabel(r.type).split(' ')[0];
                              return href
                                ? `<a class="module-material-chip" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(r.note || r.title)}"><span>${shortType}</span><span>${escapeHtml(r.title)}</span><span>↗</span></a>`
                                : `<span class="module-material-chip"><span>${shortType}</span><span>${escapeHtml(r.title)}</span></span>`;
                            }).join('')}
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <ul class="syllabus-objectives">
                ${libClass.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
              </ul>
            `}
          </section>

          ${syllabus.project ? `
            <section class="card">
              <h2 class="section-title" style="margin-bottom:10px;">Suggested Self-Study Project</h2>
              <div class="syllabus-project-box">${escapeHtml(syllabus.project)}</div>
            </section>
          ` : ''}
        </div>

        <aside style="display:flex; flex-direction:column; gap:20px;">
          <section class="card">
            <div class="section-header" style="margin-bottom:12px;">
              <div>
                <h2 class="section-title">Readings, Videos &amp; Media</h2>
                <div class="muted-xs">Open-source textbooks prioritized, plus academic articles &amp; print titles</div>
              </div>
            </div>
            ${renderGroupedResourcesHtml(resources, libClass.recommendedBooks)}
          </section>
        </aside>
      </div>

      <nav class="library-class-nav" aria-label="Browse adjacent classes">
        <div>
          ${prevClass ? `
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-open-lib-class="${escapeHtml(prevClass.id)}"
              data-lib-path-id="${escapeHtml(libPath.id)}"
            >← ${escapeHtml(prevClass.code)}: ${escapeHtml(prevClass.title)}</button>
          ` : ''}
        </div>
        <div>
          ${nextClass ? `
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-open-lib-class="${escapeHtml(nextClass.id)}"
              data-lib-path-id="${escapeHtml(libPath.id)}"
            >${escapeHtml(nextClass.code)}: ${escapeHtml(nextClass.title)} →</button>
          ` : ''}
        </div>
      </nav>
    `;
  }

  function renderLibraryView() {
    const activeLibPath = findLibraryPath(ui.libraryPathId);
    if (!activeLibPath) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">📚</div>
          <h3>Library catalog is empty</h3>
          <p>Suggested degree paths will appear here.</p>
        </div>
      `;
    }

    const accent = Store.COLOR_MAP[activeLibPath.color] || 'var(--accent)';
    const requiredClasses = activeLibPath.classes.filter((c) => c.requirement === 'Required');
    const electiveClasses = activeLibPath.classes.filter((c) => c.requirement === 'Elective');
    const reqCredits = requiredClasses.reduce((s, c) => s + c.credits, 0);
    const elecCredits = electiveClasses.reduce((s, c) => s + c.credits, 0);

    const showRequired = ui.libraryFilter === 'all' || ui.libraryFilter === 'Required';
    const showElectives = ui.libraryFilter === 'all' || ui.libraryFilter === 'Elective';

    return `
      <header class="page-header">
        <div>
          <div class="eyebrow">Curated Degree Catalog</div>
          <h1 class="page-title">Curriculum Library</h1>
          <p class="page-subtitle">Explore suggested learning paths modeled on top university programs. Adopt an entire degree plan or cherry-pick individual classes into your own paths.</p>
        </div>
      </header>

      <div class="library-path-switcher" role="tablist" aria-label="Library Learning Paths">
        ${Library.PATHS.map((lp) => `
          <button
            type="button"
            class="library-pill ${lp.id === activeLibPath.id ? 'is-active' : ''}"
            data-select-lib-path="${escapeHtml(lp.id)}"
          >
            <span aria-hidden="true">${escapeHtml(lp.icon)}</span>
            <span>${escapeHtml(lp.title)}</span>
          </button>
        `).join('')}
      </div>

      <section class="path-hero" style="--hero-accent:${accent};">
        <div class="library-inspired">🏛️ ${escapeHtml(activeLibPath.inspiredBy)}</div>
        <div class="path-hero-top">
          <div class="path-hero-title-row">
            <div class="path-hero-icon" aria-hidden="true">${escapeHtml(activeLibPath.icon)}</div>
            <div>
              <div class="eyebrow">${escapeHtml(activeLibPath.degreeType)} · Catalog Blueprint</div>
              <h2 class="page-title" style="font-size:1.75rem;">${escapeHtml(activeLibPath.title)}</h2>
            </div>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-adopt-path="${escapeHtml(activeLibPath.id)}" data-adopt-mode="required">Adopt Required Only (${requiredClasses.length})</button>
            <button type="button" class="btn btn-primary btn-sm" data-adopt-path="${escapeHtml(activeLibPath.id)}" data-adopt-mode="all">+ Adopt Full Path (${activeLibPath.classes.length} classes)</button>
          </div>
        </div>

        <p class="muted">${escapeHtml(activeLibPath.description)}</p>

        <div class="path-hero-metrics">
          <div>
            <div class="hero-metric-label">Required Core</div>
            <div class="hero-metric-value">${requiredClasses.length} classes · ${reqCredits} cr</div>
          </div>
          <div>
            <div class="hero-metric-label">Suggested Electives</div>
            <div class="hero-metric-value">${electiveClasses.length} classes · ${elecCredits} cr</div>
          </div>
          <div>
            <div class="hero-metric-label">Total Catalog</div>
            <div class="hero-metric-value">${reqCredits + elecCredits} credits</div>
          </div>
        </div>
      </section>

      <div class="library-filter-bar">
        <div class="tabs" style="margin-bottom:0;" role="tablist">
          <button type="button" class="tab-btn ${ui.libraryFilter === 'all' ? 'is-active' : ''}" data-lib-filter="all">All Classes (${activeLibPath.classes.length})</button>
          <button type="button" class="tab-btn ${ui.libraryFilter === 'Required' ? 'is-active' : ''}" data-lib-filter="Required">Required (${requiredClasses.length})</button>
          <button type="button" class="tab-btn ${ui.libraryFilter === 'Elective' ? 'is-active' : ''}" data-lib-filter="Elective">Electives (${electiveClasses.length})</button>
        </div>
      </div>

      ${showRequired ? `
        <section>
          <div class="section-header">
            <div>
              <h2 class="section-title">Required Classes</h2>
              <div class="muted-xs">Foundations, Core theory &amp; science, and Senior Capstone (${reqCredits} credits)</div>
            </div>
          </div>
          <div class="library-class-grid">
            ${requiredClasses.map((c) => renderLibraryClassCard(activeLibPath, c)).join('')}
          </div>
        </section>
      ` : ''}

      ${showElectives ? `
        <section>
          <div class="section-header">
            <div>
              <h2 class="section-title">Suggested Electives</h2>
              <div class="muted-xs">Regional specializations and methodological deep dives (${elecCredits} credits available)</div>
            </div>
          </div>
          <div class="library-class-grid">
            ${electiveClasses.map((c) => renderLibraryClassCard(activeLibPath, c)).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  // ---- View 2: Learning Path Detail ----

  function renderPathDetail(path) {
    const ps = Store.getPathStats(path);
    const accent = Store.COLOR_MAP[path.color] || 'var(--accent)';

    const tabContent = ui.activePathTab === 'roadmap'
      ? renderRoadmapBoard([path])
      : renderPathClasses(path);

    return `
      <div style="margin-bottom:14px;">
        <button type="button" class="btn btn-ghost btn-sm" data-nav="dashboard">← Back to Dashboard</button>
      </div>

      ${path.archived ? `
        <div class="archived-banner">
          <span>📦 This learning path is archived${path.archivedAt ? ` (${escapeHtml(path.archivedAt)})` : ''}. Your progress, notes, and transcript records are safely preserved.</span>
          <button type="button" class="btn btn-secondary btn-sm" data-archive-path="${escapeHtml(path.id)}">↩️ Restore to Active</button>
        </div>
      ` : ''}

      <section class="path-hero" style="--hero-accent:${accent};">
        <div class="path-hero-top">
          <div class="path-hero-title-row">
            <div class="path-hero-icon" aria-hidden="true">${escapeHtml(path.icon)}</div>
            <div>
              <div class="eyebrow">${escapeHtml(path.degreeType)}${path.targetDate ? ` · Target ${escapeHtml(path.targetDate)}` : ''}</div>
              <h1 class="page-title" style="font-size:1.75rem;">${escapeHtml(path.title)}</h1>
            </div>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-archive-path="${escapeHtml(path.id)}">${path.archived ? '↩️ Restore' : '📦 Archive'}</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-delete-path="${escapeHtml(path.id)}">🗑️ Delete</button>
            <button type="button" class="btn btn-secondary btn-sm" data-edit-path="${escapeHtml(path.id)}">Edit Path</button>
            <button type="button" class="btn btn-primary btn-sm" data-add-class="${escapeHtml(path.id)}">+ Add Class</button>
          </div>
        </div>

        ${path.description ? `<p class="muted" style="margin-bottom:16px;">${escapeHtml(path.description)}</p>` : ''}

        <div class="progress-track" style="height:10px;">
          <div class="progress-fill" style="width:${ps.percent}%; background:${accent};"></div>
        </div>

        <div class="path-hero-metrics">
          <div>
            <div class="hero-metric-label">Completion</div>
            <div class="hero-metric-value">${ps.percent}%</div>
          </div>
          <div>
            <div class="hero-metric-label">Credits</div>
            <div class="hero-metric-value">${ps.earnedCredits} / ${ps.totalCredits}</div>
          </div>
          <div>
            <div class="hero-metric-label">Classes Done</div>
            <div class="hero-metric-value">${ps.completedClasses} / ${ps.totalClasses}</div>
          </div>
          <div>
            <div class="hero-metric-label">Path GPA</div>
            <div class="hero-metric-value">${ps.gpa ?? '—'}</div>
          </div>
          <div>
            <div class="hero-metric-label">Time Logged</div>
            <div class="hero-metric-value">${Store.formatDuration(ps.totalMinutes)}</div>
          </div>
        </div>
      </section>

      <div class="tabs" role="tablist">
        <button type="button" class="tab-btn ${ui.activePathTab === 'classes' ? 'is-active' : ''}" data-path-tab="classes">Classes &amp; Modules</button>
        <button type="button" class="tab-btn ${ui.activePathTab === 'roadmap' ? 'is-active' : ''}" data-path-tab="roadmap">Curriculum Roadmap</button>
      </div>

      ${tabContent}
    `;
  }

  function renderPathClasses(path) {
    if (path.classes.length === 0) {
      return `
        <div class="empty-state">
          <div class="empty-state-icon">📖</div>
          <h3>No classes in this learning path yet</h3>
          <p>Add your first class (like "ART 101" or "HIST 202") and then add modules inside it to track your progress.</p>
          <button type="button" class="btn btn-primary" data-add-class="${escapeHtml(path.id)}">+ Add First Class</button>
        </div>
      `;
    }

    return Store.TIERS.map((tier) => {
      const tierClasses = path.classes.filter((c) => c.tier === tier);
      if (tierClasses.length === 0) return '';
      const tierCredits = tierClasses.reduce((s, c) => s + c.credits, 0);

      return `
        <section class="tier-group">
          <div class="tier-header">
            <h2 class="tier-title">${escapeHtml(tier)}</h2>
            <span class="muted-xs mono">${tierClasses.length} ${tierClasses.length === 1 ? 'class' : 'classes'} · ${tierCredits} cr</span>
          </div>
          <div class="class-list">
            ${tierClasses.map((cls) => renderClassCard(path, cls)).join('')}
          </div>
        </section>
      `;
    }).join('');
  }

  function renderClassCard(path, cls) {
    const cs = Store.getClassStats(cls);
    const isOpen = ui.openClasses.has(cls.id);

    const modulesHtml = cls.modules.length === 0
      ? `<div class="muted-xs" style="padding:10px 0;">No modules yet. Add modules to break this class into manageable pieces.</div>`
      : `
        <div class="module-accordion-list">
          ${cls.modules.map((mod, idx) => renderModuleAccordionHtml(path, cls, mod, idx)).join('')}
        </div>
      `;

    return `
      <article class="class-card ${isOpen ? 'is-open' : ''}">
        <div class="class-card-header" data-toggle-class="${escapeHtml(cls.id)}">
          <div class="class-card-left">
            <span class="class-chevron" aria-hidden="true">▶</span>
            <span class="course-code">${escapeHtml(cls.code)}</span>
            <div class="class-title-wrap">
              <h3 class="class-title">${escapeHtml(cls.title)}</h3>
            </div>
          </div>
          <div class="class-card-right">
            ${cls.grade ? `<span class="badge badge-gold">Grade: ${escapeHtml(cls.grade)}</span>` : ''}
            <span class="badge ${statusBadgeClass(cs.status)}">${statusLabel(cs.status)}</span>
            <span class="muted-xs mono">${cls.credits} cr</span>
            <div class="class-mini-progress" title="${cs.completedModules}/${cs.totalModules} modules">
              <div class="progress-track">
                <div class="progress-fill" style="width:${cs.percent}%;"></div>
              </div>
              <span class="muted-xs mono">${cs.percent}%</span>
            </div>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-open-class-page="${escapeHtml(cls.id)}"
              data-path-id="${escapeHtml(path.id)}"
            >Open Class →</button>
          </div>
        </div>

        <div class="class-body">
          ${cls.description ? `<p class="class-desc">${escapeHtml(cls.description)}</p>` : ''}
          <div class="class-toolbar">
            <span class="eyebrow">Modules (${cs.completedModules}/${cs.totalModules}) — Click a module to expand</span>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${cls.modules.length > 0 ? `
                <button type="button" class="btn btn-ghost btn-sm" data-expand-all-modules="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Expand All</button>
                <button type="button" class="btn btn-ghost btn-sm" data-collapse-all-modules="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Collapse All</button>
              ` : ''}
              ${(cls.syllabus || (cls.resources && cls.resources.length > 0))
                ? `<button type="button" class="btn btn-ghost btn-sm" data-view-class-syllabus="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">📜 Syllabus</button>`
                : ''}
              <button type="button" class="btn btn-ghost btn-sm" data-edit-class="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Edit Class</button>
              <button type="button" class="btn btn-secondary btn-sm" data-add-module="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">+ Add Module</button>
            </div>
          </div>
          ${modulesHtml}
        </div>
      </article>
    `;
  }

  // ---- Shared Expandable Module Accordion (used in Learning Path & Full Class Page) ----

  function getModuleItemCounts(mod) {
    const videos = Array.isArray(mod.videos) ? mod.videos : [];
    const readings = Array.isArray(mod.readings) ? mod.readings : [];
    const resources = Array.isArray(mod.resources) ? mod.resources : [];
    const files = Array.isArray(mod.files) ? mod.files : [];
    const total = videos.length + readings.length + resources.length + files.length;
    const done =
      videos.filter((x) => x.completed).length +
      readings.filter((x) => x.completed).length +
      resources.filter((x) => x.completed).length +
      files.filter((x) => x.completed).length;
    return { total, done };
  }

  function fileIconFor(name, mimeType) {
    const lower = String(name || '').toLowerCase();
    const mime = String(mimeType || '').toLowerCase();
    if (mime.includes('pdf') || lower.endsWith('.pdf')) return '📄';
    if (mime.startsWith('image/') || /\.(png|jpe?g|gif|webp|svg)$/.test(lower)) return '🖼️';
    if (mime.startsWith('audio/') || /\.(mp3|wav|m4a|ogg)$/.test(lower)) return '🎵';
    if (mime.startsWith('video/') || /\.(mp4|webm|mov)$/.test(lower)) return '🎞️';
    if (/\.(csv|xlsx?|ods)$/.test(lower)) return '📊';
    if (/\.(md|txt|docx?|rtf|pages)$/.test(lower)) return '📝';
    return '📎';
  }

  function renderModuleAccordionHtml(path, cls, mod, idx) {
    const isOpen = ui.openModules.has(mod.id);
    const isLinkFormOpen = ui.openLinkFormModules.has(mod.id);
    const counts = getModuleItemCounts(mod);
    const mins = Store.getModuleMinutes(mod);
    const videos = Array.isArray(mod.videos) ? mod.videos : [];
    const readings = Array.isArray(mod.readings) ? mod.readings : [];
    const resources = Array.isArray(mod.resources) ? mod.resources : [];
    const files = Array.isArray(mod.files) ? mod.files : [];

    const videosCard = videos.length > 0 ? `
      <div class="module-videos-box" style="margin-top:0;">
        <div class="module-readings-title">🎬 Video Lectures &amp; Documentaries (${videos.filter((x) => x.completed).length}/${videos.length})</div>
        <div class="module-videos-list">
          ${videos.map((vid, vIdx) => {
            const plat = String(vid.platform || 'YouTube');
            const pLow = plat.toLowerCase();
            let platClass = 'plat-open';
            if (pLow.includes('youtube')) platClass = 'plat-youtube';
            else if (pLow.includes('netflix')) platClass = 'plat-netflix';
            else if (pLow.includes('prime')) platClass = 'plat-prime';
            else if (pLow.includes('hbo') || pLow.includes('max')) platClass = 'plat-hbo';
            const href = safeUrl(vid.url);
            const titleHtml = href
              ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(vid.title)}</strong> ↗</a>`
              : `<strong class="checklist-item-text">${escapeHtml(vid.title)}</strong>`;
            return `
              <label class="checklist-item-row ${vid.completed ? 'is-checked' : ''}">
                <input
                  type="checkbox"
                  class="item-check"
                  ${vid.completed ? 'checked' : ''}
                  data-toggle-mod-item="videos"
                  data-item-index="${vIdx}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                >
                <div class="checklist-item-body">
                  <span class="video-platform-tag ${platClass}" style="margin-right:6px;">${escapeHtml(plat)}</span>
                  ${titleHtml}
                  ${vid.creator ? `<span class="video-creator"> — ${escapeHtml(vid.creator)}</span>` : ''}
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const readingsCard = readings.length > 0 ? `
      <div class="module-readings-box" style="margin-top:0;">
        <div class="module-readings-title">📚 Assigned Readings &amp; Academic References (${readings.filter((x) => x.completed).length}/${readings.length})</div>
        <div class="module-readings-list">
          ${readings.map((rd, rIdx) => {
            const typeKey = String(rd.type || 'Book').toLowerCase();
            const tagClass = typeKey === 'oer' ? 'tag-oer' : typeKey === 'article' ? 'tag-article' : '';
            const href = safeUrl(rd.url);
            const citHtml = href
              ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(rd.citation)} ↗</a>`
              : `<span class="checklist-item-text">${escapeHtml(rd.citation)}</span>`;
            return `
              <label class="checklist-item-row ${rd.completed ? 'is-checked' : ''}">
                <input
                  type="checkbox"
                  class="item-check"
                  ${rd.completed ? 'checked' : ''}
                  data-toggle-mod-item="readings"
                  data-item-index="${rIdx}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                >
                <div class="checklist-item-body">
                  <span class="reading-tag ${tagClass}" style="margin-right:6px;">${escapeHtml(rd.type || 'Reading')}</span>
                  ${citHtml}
                </div>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const resourcesCard = resources.length > 0 ? `
      <div class="module-readings-box" style="margin-top:0;">
        <div class="module-readings-title">🔗 Study Materials &amp; Links (${resources.filter((x) => x.completed).length}/${resources.length})</div>
        <div class="module-readings-list">
          ${resources.map((res, resIdx) => {
            const href = safeUrl(res.url);
            const titleHtml = href
              ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(res.title)}</strong> ↗</a>`
              : `<strong class="checklist-item-text">${escapeHtml(res.title)}</strong>`;
            return `
              <div class="checklist-item-row ${res.completed ? 'is-checked' : ''}">
                <input
                  type="checkbox"
                  class="item-check"
                  ${res.completed ? 'checked' : ''}
                  data-toggle-mod-item="resources"
                  data-item-index="${resIdx}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                  aria-label="Mark ${escapeHtml(res.title)} complete"
                >
                <div class="checklist-item-row-wrap">
                  <div class="checklist-item-body">
                    <div>
                      <span class="badge badge-neutral" style="margin-right:6px;">${resourceTypeLabel(res.type)}</span>
                      ${titleHtml}
                    </div>
                    ${res.note ? `<div class="muted-xs" style="margin-top:3px;">${escapeHtml(res.note)}</div>` : ''}
                  </div>
                  ${res.userAdded ? `
                    <div class="item-row-actions">
                      <button
                        type="button"
                        class="item-icon-btn is-danger"
                        title="Remove link"
                        aria-label="Remove ${escapeHtml(res.title)}"
                        data-delete-mod-resource="${escapeHtml(res.id)}"
                        data-path-id="${escapeHtml(path.id)}"
                        data-class-id="${escapeHtml(cls.id)}"
                        data-module-id="${escapeHtml(mod.id)}"
                      >✕</button>
                    </div>
                  ` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    ` : '';

    const filesListHtml = files.length > 0 ? `
      <div class="module-files-list">
        ${files.map((f, fIdx) => `
          <div class="checklist-item-row ${f.completed ? 'is-checked' : ''}">
            <input
              type="checkbox"
              class="item-check"
              ${f.completed ? 'checked' : ''}
              data-toggle-mod-item="files"
              data-item-index="${fIdx}"
              data-path-id="${escapeHtml(path.id)}"
              data-class-id="${escapeHtml(cls.id)}"
              data-module-id="${escapeHtml(mod.id)}"
              aria-label="Mark ${escapeHtml(f.name)} complete"
            >
            <div class="checklist-item-row-wrap">
              <div class="checklist-item-body">
                <button
                  type="button"
                  class="file-open-btn"
                  data-open-mod-file="${escapeHtml(f.id)}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                >${fileIconFor(f.name, f.mimeType)} ${escapeHtml(f.name)}</button>
                <span class="muted-xs mono" style="margin-left:8px;">${Store.formatBytes(f.size)}</span>
              </div>
              <div class="item-row-actions">
                <button
                  type="button"
                  class="item-icon-btn"
                  title="Download file"
                  aria-label="Download ${escapeHtml(f.name)}"
                  data-download-mod-file="${escapeHtml(f.id)}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                >⬇</button>
                <button
                  type="button"
                  class="item-icon-btn is-danger"
                  title="Remove file"
                  aria-label="Remove ${escapeHtml(f.name)}"
                  data-delete-mod-file="${escapeHtml(f.id)}"
                  data-path-id="${escapeHtml(path.id)}"
                  data-class-id="${escapeHtml(cls.id)}"
                  data-module-id="${escapeHtml(mod.id)}"
                >✕</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    ` : '';

    const linkFormHtml = isLinkFormOpen ? `
      <form
        class="module-inline-link-form"
        data-add-mod-link-form="${escapeHtml(mod.id)}"
        data-path-id="${escapeHtml(path.id)}"
        data-class-id="${escapeHtml(cls.id)}"
      >
        <div class="module-inline-link-grid">
          <input type="text" name="title" class="input" placeholder="Link title (e.g. Field Notes, YouTube Lecture)" required>
          <input type="text" name="url" class="input" placeholder="https://..." required>
          <select name="type" class="select" aria-label="Link type">
            <option value="article">Article</option>
            <option value="video">Video</option>
            <option value="book">Book / PDF</option>
            <option value="course">Course</option>
            <option value="podcast">Podcast</option>
            <option value="notes">Notes</option>
          </select>
        </div>
        <div class="module-inline-link-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-toggle-mod-link-form="${escapeHtml(mod.id)}">Cancel</button>
          <button type="submit" class="btn btn-primary btn-sm">Save Link</button>
        </div>
      </form>
    ` : '';

    const uploadsPanel = `
      <div class="module-uploads-box">
        <div class="module-uploads-header">
          <div class="module-readings-title">📎 My Files &amp; Custom Links${files.length > 0 ? ` (${files.filter((x) => x.completed).length}/${files.length} files)` : ''}</div>
          <div class="module-uploads-actions">
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-toggle-mod-link-form="${escapeHtml(mod.id)}"
            >${isLinkFormOpen ? 'Close Link Form' : '+ Add Link'}</button>
            <label class="btn btn-secondary btn-sm file-btn">
              ⬆ Upload File
              <input
                type="file"
                multiple
                hidden
                data-upload-mod-files="${escapeHtml(mod.id)}"
                data-path-id="${escapeHtml(path.id)}"
                data-class-id="${escapeHtml(cls.id)}"
              >
            </label>
          </div>
        </div>
        ${linkFormHtml}
        ${filesListHtml}
        <label
          class="module-dropzone"
          data-mod-file-dropzone="${escapeHtml(mod.id)}"
          data-path-id="${escapeHtml(path.id)}"
          data-class-id="${escapeHtml(cls.id)}"
        >
          <span>📂 Drop files here or click to upload PDFs, images, slides, or notes</span>
          <input
            type="file"
            multiple
            hidden
            data-upload-mod-files="${escapeHtml(mod.id)}"
            data-path-id="${escapeHtml(path.id)}"
            data-class-id="${escapeHtml(cls.id)}"
          >
        </label>
      </div>
    `;

    const hasChecklistCards = videos.length > 0 || readings.length > 0 || resources.length > 0;

    return `
      <article class="module-accordion ${isOpen ? 'is-open' : ''} ${mod.completed ? 'is-done' : ''}">
        <div class="module-accordion-header" data-toggle-module-accordion="${escapeHtml(mod.id)}">
          <div class="module-accordion-left">
            <span class="module-accordion-chevron" aria-hidden="true">▶</span>
            <input
              type="checkbox"
              class="module-check"
              ${mod.completed ? 'checked' : ''}
              data-toggle-module="${escapeHtml(mod.id)}"
              data-path-id="${escapeHtml(path.id)}"
              data-class-id="${escapeHtml(cls.id)}"
              aria-label="Mark Module ${idx + 1}: ${escapeHtml(mod.title)} complete"
            >
            <div style="min-width:0;">
              <div class="eyebrow">Module ${idx + 1}</div>
              <div class="module-accordion-title">${escapeHtml(mod.title)}</div>
            </div>
          </div>
          <div class="module-accordion-right">
            ${counts.total > 0 ? `<span class="badge ${counts.done === counts.total ? 'badge-accent' : 'badge-neutral'} mono">${counts.done}/${counts.total} items</span>` : ''}
            ${mins > 0 ? `<span class="badge badge-neutral">⏱️ ${Store.formatDuration(mins)}</span>` : ''}
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-open-drawer="${escapeHtml(mod.id)}"
              data-path-id="${escapeHtml(path.id)}"
              data-class-id="${escapeHtml(cls.id)}"
            >📝 Notes &amp; Log</button>
          </div>
        </div>

        <div class="module-accordion-body">
          ${mod.overview ? `<p class="module-focus-text" style="margin-top:0;">${escapeHtml(mod.overview)}</p>` : ''}
          ${hasChecklistCards ? `
            <div class="module-checklist-grid">
              ${videosCard}
              ${readingsCard}
              ${resourcesCard}
            </div>
          ` : ''}
          ${uploadsPanel}
        </div>
      </article>
    `;
  }

  // ---- View 2B: Full-Page Single Class Workspace ----

  function renderClassDetailPage(path, cls) {
    const cs = Store.getClassStats(cls);
    const accent = Store.COLOR_MAP[path.color] || 'var(--accent)';
    const classIdx = path.classes.findIndex((c) => c.id === cls.id);
    const prevClass = classIdx > 0 ? path.classes[classIdx - 1] : null;
    const nextClass = classIdx >= 0 && classIdx < path.classes.length - 1 ? path.classes[classIdx + 1] : null;

    let totalItems = 0;
    let doneItems = 0;
    cls.modules.forEach((m) => {
      const c = getModuleItemCounts(m);
      totalItems += c.total;
      doneItems += c.done;
    });

    const modulesAccordionHtml = cls.modules.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-state-icon">📑</div>
          <h3>No modules in this class yet</h3>
          <p>Add your first module to start organizing readings, video lectures, notes, and study sessions.</p>
          <button type="button" class="btn btn-primary" data-add-module="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">+ Add First Module</button>
        </div>
      `
      : `
        <div class="module-accordion-list">
          ${cls.modules.map((mod, idx) => renderModuleAccordionHtml(path, cls, mod, idx)).join('')}
        </div>
      `;

    return `
      <div class="class-page-topbar">
        <button type="button" class="btn btn-ghost btn-sm" data-open-path="${escapeHtml(path.id)}">← Back to ${escapeHtml(path.title)}</button>
        <div class="page-actions">
          ${cls.syllabus ? `<button type="button" class="btn btn-ghost btn-sm" data-view-class-syllabus="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">📜 Full Syllabus Modal</button>` : ''}
          <button type="button" class="btn btn-secondary btn-sm" data-edit-class="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Edit Class</button>
          <button type="button" class="btn btn-primary btn-sm" data-add-module="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">+ Add Module</button>
        </div>
      </div>

      <section class="path-hero" style="--hero-accent:${accent};">
        <div class="path-hero-top">
          <div>
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:8px;">
              <span class="course-code">${escapeHtml(cls.code)}</span>
              <span class="badge ${statusBadgeClass(cs.status)}">${statusLabel(cs.status)}</span>
              <span class="badge badge-neutral">${escapeHtml(cls.tier)}</span>
              <span class="badge badge-neutral mono">${cls.credits} credits</span>
              ${cls.grade ? `<span class="badge badge-gold">Grade: ${escapeHtml(cls.grade)}</span>` : ''}
            </div>
            <h1 class="page-title" style="font-size:1.85rem;">${escapeHtml(cls.title)}</h1>
          </div>
        </div>

        ${cls.description ? `<p class="muted" style="margin-bottom:16px;">${escapeHtml(cls.description)}</p>` : ''}

        <div class="progress-track" style="height:10px;">
          <div class="progress-fill" style="width:${cs.percent}%; background:${accent};"></div>
        </div>

        <div class="path-hero-metrics">
          <div>
            <div class="hero-metric-label">Class Progress</div>
            <div class="hero-metric-value">${cs.percent}%</div>
          </div>
          <div>
            <div class="hero-metric-label">Modules Completed</div>
            <div class="hero-metric-value">${cs.completedModules} / ${cs.totalModules}</div>
          </div>
          <div>
            <div class="hero-metric-label">Items Checked Off</div>
            <div class="hero-metric-value">${doneItems} / ${totalItems}</div>
          </div>
          <div>
            <div class="hero-metric-label">Study Time</div>
            <div class="hero-metric-value">${Store.formatDuration(cs.totalMinutes)}</div>
          </div>
        </div>
      </section>

      ${cls.syllabus ? renderSyllabusSummaryCard(cls) : ''}

      <section>
        <div class="class-modules-header">
          <div>
            <h2 class="section-title">Course Modules (${cs.completedModules}/${cs.totalModules})</h2>
            <div class="muted-xs">Click any module to expand or collapse it, and check off individual videos, readings, and links as you complete them.</div>
          </div>
          ${cls.modules.length > 0 ? `
            <div style="display:flex; gap:8px;">
              <button type="button" class="btn btn-ghost btn-sm" data-expand-all-modules="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Expand All</button>
              <button type="button" class="btn btn-ghost btn-sm" data-collapse-all-modules="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">Collapse All</button>
            </div>
          ` : ''}
        </div>
        ${modulesAccordionHtml}
      </section>

      ${cls.syllabus && cls.syllabus.project ? `
        <section class="card" style="margin-top:22px;">
          <h2 class="section-title" style="margin-bottom:10px;">Suggested Self-Study Project</h2>
          <div class="syllabus-project-box">${escapeHtml(cls.syllabus.project)}</div>
        </section>
      ` : ''}

      <nav class="library-class-nav" aria-label="Adjacent classes in path">
        <div>
          ${prevClass ? `
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-open-class-page="${escapeHtml(prevClass.id)}"
              data-path-id="${escapeHtml(path.id)}"
            >← ${escapeHtml(prevClass.code)}: ${escapeHtml(prevClass.title)}</button>
          ` : ''}
        </div>
        <div>
          ${nextClass ? `
            <button
              type="button"
              class="btn btn-ghost btn-sm"
              data-open-class-page="${escapeHtml(nextClass.id)}"
              data-path-id="${escapeHtml(path.id)}"
            >${escapeHtml(nextClass.code)}: ${escapeHtml(nextClass.title)} →</button>
          ` : ''}
        </div>
      </nav>
    `;
  }

  // ---- View 3: Visual Curriculum Roadmap ----

  function renderRoadmapView() {
    const selectedPaths = ui.roadmapPathId === 'all'
      ? ui.state.paths
      : ui.state.paths.filter((p) => p.id === ui.roadmapPathId);

    return `
      <header class="page-header">
        <div>
          <div class="eyebrow">Degree Progression</div>
          <h1 class="page-title">Visual Curriculum Roadmap</h1>
          <p class="page-subtitle">See how your classes flow from Foundations to Capstone across your learning paths. Click any class card to jump directly into its modules.</p>
        </div>
        <div class="roadmap-controls" style="margin-bottom:0;">
          <select id="roadmap-path-filter" class="select" style="width:auto; min-width:220px;" aria-label="Filter by learning path">
            <option value="all" ${ui.roadmapPathId === 'all' ? 'selected' : ''}>All Learning Paths</option>
            ${ui.state.paths.map((p) => `
              <option value="${escapeHtml(p.id)}" ${ui.roadmapPathId === p.id ? 'selected' : ''}>${escapeHtml(p.icon)} ${escapeHtml(p.title)}</option>
            `).join('')}
          </select>
        </div>
      </header>

      ${ui.state.paths.length === 0
        ? `
          <div class="empty-state">
            <div class="empty-state-icon">🗺️</div>
            <h3>Your curriculum map is waiting</h3>
            <p>Create a learning path and add classes to visualize your Foundations → Core → Electives → Capstone journey.</p>
            <button type="button" class="btn btn-primary" data-action="new-path">+ New Learning Path</button>
          </div>
        `
        : renderRoadmapBoard(selectedPaths)
      }
    `;
  }

  function renderRoadmapBoard(paths) {
    const showPathLabel = paths.length > 1;
    const allItems = [];
    paths.forEach((p) => {
      p.classes.forEach((c) => allItems.push({ path: p, cls: c }));
    });

    return `
      <div class="roadmap-board">
        ${Store.TIERS.map((tier, idx) => {
          const items = allItems.filter((item) => item.cls.tier === tier);
          const credits = items.reduce((s, i) => s + i.cls.credits, 0);
          return `
            <section class="roadmap-column">
              <div class="roadmap-col-header">
                <div>
                  <div class="roadmap-stage-num">STAGE 0${idx + 1}</div>
                  <h3 style="font-size:1.05rem;">${escapeHtml(tier)}</h3>
                </div>
                <span class="badge badge-neutral mono">${credits} cr</span>
              </div>
              <div class="roadmap-nodes">
                ${items.length === 0
                  ? `<div class="muted-xs" style="padding:12px 4px;">No ${escapeHtml(tier.toLowerCase())} classes yet.</div>`
                  : items.map(({ path, cls }) => {
                      const cs = Store.getClassStats(cls);
                      return `
                        <article class="roadmap-node status-${cs.status}" data-jump-class="${escapeHtml(cls.id)}" data-path-id="${escapeHtml(path.id)}">
                          <div class="roadmap-node-top">
                            <span class="course-code">${escapeHtml(cls.code)}</span>
                            <span class="muted-xs mono">${cls.credits} cr</span>
                          </div>
                          <div class="roadmap-node-title">${escapeHtml(cls.title)}</div>
                          ${showPathLabel ? `<div class="muted-xs" style="margin-bottom:8px;">${escapeHtml(path.icon)} ${escapeHtml(path.title)}</div>` : ''}
                          <div style="display:flex; align-items:center; gap:8px;">
                            <div class="progress-track" style="height:6px;">
                              <div class="progress-fill" style="width:${cs.percent}%;"></div>
                            </div>
                            <span class="muted-xs mono">${cs.percent}%</span>
                          </div>
                        </article>
                      `;
                    }).join('')
                }
              </div>
            </section>
          `;
        }).join('')}
      </div>
    `;
  }

  // ---- View 4: Printable Transcript & Diploma ----

  function renderTranscriptView() {
    const profile = ui.state.profile;
    const stats = Store.getGlobalStats(ui.state);
    const todayFormatted = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

    if (!ui.diplomaPathId && ui.state.paths.length > 0) {
      ui.diplomaPathId = ui.state.paths[0].id;
    }

    let bodyHtml = '';
    if (ui.transcriptTab === 'transcript') {
      const pathsRows = ui.state.paths.length === 0
        ? `<p class="muted">No learning paths recorded yet.</p>`
        : ui.state.paths.map((path) => {
            const ps = Store.getPathStats(path);
            return `
              <div style="margin-bottom:26px;">
                <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">
                  <h3 style="font-size:1.15rem;">${escapeHtml(path.icon)} ${escapeHtml(path.title)} <span class="muted-xs" style="font-family:var(--font-sans);">(${escapeHtml(path.degreeType)})</span></h3>
                  <span class="muted-xs mono">${ps.earnedCredits}/${ps.totalCredits} cr · ${ps.percent}%</span>
                </div>
                ${path.classes.length === 0
                  ? `<p class="muted-xs" style="margin-top:6px;">No classes added to this path.</p>`
                  : `
                    <table class="transcript-table">
                      <thead>
                        <tr>
                          <th>Code</th>
                          <th>Class Title</th>
                          <th>Tier</th>
                          <th>Modules</th>
                          <th>Credits</th>
                          <th>Grade</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${path.classes.map((cls) => {
                          const cs = Store.getClassStats(cls);
                          return `
                            <tr>
                              <td class="mono">${escapeHtml(cls.code)}</td>
                              <td><strong>${escapeHtml(cls.title)}</strong></td>
                              <td>${escapeHtml(cls.tier)}</td>
                              <td class="mono">${cs.completedModules}/${cs.totalModules}</td>
                              <td class="mono">${cls.credits}</td>
                              <td class="mono">${escapeHtml(cls.grade || '—')}</td>
                              <td>${statusLabel(cs.status)}</td>
                            </tr>
                          `;
                        }).join('')}
                      </tbody>
                    </table>
                  `
                }
              </div>
            `;
          }).join('');

      bodyHtml = `
        <section class="transcript-sheet">
          <div class="transcript-header">
            <div>
              <div class="eyebrow">Curio Independent Academy · Self-Directed Learning Record</div>
              <h2 style="font-size:1.8rem; margin-top:4px;">Academic Transcript</h2>
              <div class="muted" style="margin-top:4px;"><strong>${escapeHtml(profile.name)}</strong> — ${escapeHtml(profile.title)}</div>
            </div>
            <div style="text-align:right;">
              <div class="eyebrow">Date Issued</div>
              <div class="mono" style="font-size:0.88rem; margin-top:2px;">${escapeHtml(todayFormatted)}</div>
            </div>
          </div>

          <div class="transcript-summary-bar">
            <div>
              <div class="eyebrow">Credits Earned</div>
              <div class="hero-metric-value">${stats.earnedCredits} / ${stats.totalCredits}</div>
            </div>
            <div>
              <div class="eyebrow">Cumulative GPA</div>
              <div class="hero-metric-value">${stats.gpa ?? 'N/A'}</div>
            </div>
            <div>
              <div class="eyebrow">Modules Completed</div>
              <div class="hero-metric-value">${stats.completedModules} / ${stats.totalModules}</div>
            </div>
            <div>
              <div class="eyebrow">Study Time Logged</div>
              <div class="hero-metric-value">${Store.formatDuration(stats.totalMinutes)}</div>
            </div>
          </div>

          ${pathsRows}
        </section>
      `;
    } else {
      const selectedPath = findPath(ui.diplomaPathId) || ui.state.paths[0] || null;
      if (!selectedPath) {
        bodyHtml = `
          <div class="empty-state">
            <div class="empty-state-icon">🎓</div>
            <h3>No learning path selected</h3>
            <p>Create a learning path first to preview and print your personalized graduation diploma.</p>
          </div>
        `;
      } else {
        const ps = Store.getPathStats(selectedPath);
        const isGraduated = ps.totalModules > 0 && ps.percent === 100;
        bodyHtml = `
          <div class="no-print" style="display:flex; justify-content:center; margin-bottom:18px; gap:10px; align-items:center;">
            <label class="muted-xs" for="diploma-path-select">Select Learning Path:</label>
            <select id="diploma-path-select" class="select" style="width:auto; min-width:260px;">
              ${ui.state.paths.map((p) => `
                <option value="${escapeHtml(p.id)}" ${p.id === selectedPath.id ? 'selected' : ''}>${escapeHtml(p.icon)} ${escapeHtml(p.title)}</option>
              `).join('')}
            </select>
          </div>

          <section class="diploma-frame">
            <div class="diploma-institution">Curio Institute of Independent Study</div>
            <h2 class="diploma-heading">Certificate of Self-Directed Mastery</h2>
            <p class="muted">Be it known that in pursuit of curiosity, joy, and lifelong discovery,</p>
            <div class="diploma-recipient">${escapeHtml(profile.name)}</div>
            <p class="muted">has ${isGraduated ? 'successfully completed the self-designed curriculum for' : `progressed ${ps.percent}% through the self-designed curriculum for`}</p>
            <div class="diploma-degree">${escapeHtml(selectedPath.degreeType)} in ${escapeHtml(selectedPath.title)}</div>
            <p class="muted-xs" style="max-width:540px; margin:8px auto 0;">${escapeHtml(selectedPath.description || 'Awarded for dedicated independent exploration and creative inquiry.')}</p>

            <div class="diploma-seal" aria-hidden="true">${isGraduated ? '🏅' : escapeHtml(selectedPath.icon)}</div>
            <div class="badge ${isGraduated ? 'badge-gold' : 'badge-neutral'}">
              ${isGraduated ? 'Graduated with Distinction' : `In Progress · ${ps.percent}% Complete`}
            </div>

            <div class="diploma-meta-row">
              <div><strong>${ps.earnedCredits} / ${ps.totalCredits}</strong> Credits</div>
              <div><strong>${ps.completedClasses} / ${ps.totalClasses}</strong> Classes</div>
              ${ps.gpa ? `<div><strong>${ps.gpa}</strong> Mastery GPA</div>` : ''}
              <div>Issued ${escapeHtml(todayFormatted)}</div>
            </div>
          </section>
        `;
      }
    }

    return `
      <header class="page-header no-print">
        <div>
          <div class="eyebrow">Academic Records</div>
          <h1 class="page-title">Transcript &amp; Diploma</h1>
          <p class="page-subtitle">Celebrate your self-directed learning with a clean printable transcript or graduation certificate.</p>
        </div>
        <div class="page-actions">
          <button type="button" class="btn btn-primary" id="print-record-btn">🖨️ Print / Save PDF</button>
        </div>
      </header>

      <div class="tabs no-print" role="tablist">
        <button type="button" class="tab-btn ${ui.transcriptTab === 'transcript' ? 'is-active' : ''}" data-transcript-tab="transcript">Academic Transcript</button>
        <button type="button" class="tab-btn ${ui.transcriptTab === 'diploma' ? 'is-active' : ''}" data-transcript-tab="diploma">Graduation Diploma</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ---- View 5: Study Log ----

  function renderLogsView() {
    const logs = Store.getAllStudyLogs(ui.state);
    const totalMinutes = logs.reduce((s, l) => s + (Number(l.minutes) || 0), 0);

    return `
      <header class="page-header">
        <div>
          <div class="eyebrow">Learning Journal</div>
          <h1 class="page-title">Study Session Log</h1>
          <p class="page-subtitle">${logs.length} ${logs.length === 1 ? 'session' : 'sessions'} logged · ${Store.formatDuration(totalMinutes)} total learning time.</p>
        </div>
      </header>

      ${logs.length === 0
        ? `
          <div class="empty-state">
            <div class="empty-state-icon">⏱️</div>
            <h3>No study sessions yet</h3>
            <p>Open any module in a class to log study time and jot down what you explored or built.</p>
            <button type="button" class="btn btn-secondary" data-nav="dashboard">Go to Dashboard</button>
          </div>
        `
        : `
          <div class="log-feed">
            ${logs.map((log) => `
              <div class="log-card">
                <div>
                  <div style="font-weight:600;">
                    <span class="course-code" style="margin-right:6px;">${escapeHtml(log.classCode)}</span>
                    ${escapeHtml(log.moduleTitle)}
                  </div>
                  <div class="muted-xs" style="margin-top:4px;">
                    ${escapeHtml(log.pathTitle)} · ${escapeHtml(log.classTitle)}
                  </div>
                  ${log.reflection ? `<p style="margin-top:8px; font-size:0.9rem;">“${escapeHtml(log.reflection)}”</p>` : ''}
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <span class="badge badge-accent">${Store.formatDuration(log.minutes)}</span>
                  <div class="muted-xs mono" style="margin-top:4px;">${escapeHtml(log.date)}</div>
                  <button type="button" class="btn btn-ghost btn-sm" style="margin-top:6px;" data-open-drawer="${escapeHtml(log.moduleId)}" data-path-id="${escapeHtml(log.pathId)}" data-class-id="${escapeHtml(log.classId)}">Open Module</button>
                </div>
              </div>
            `).join('')}
          </div>
        `
      }
    `;
  }

  // ---- Module Detail Drawer ----

  function openDrawer(pathId, classId, moduleId) {
    const mod = findModule(pathId, classId, moduleId);
    if (!mod) return;
    ui.drawerContext = { pathId, classId, moduleId };
    refreshDrawer();
    const drawer = document.getElementById('module-drawer');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.getElementById('log-date').value = new Date().toISOString().slice(0, 10);
  }

  function closeDrawer() {
    ui.drawerContext = null;
    const drawer = document.getElementById('module-drawer');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function refreshDrawer() {
    if (!ui.drawerContext) return;
    const { pathId, classId, moduleId } = ui.drawerContext;
    const cls = findClass(pathId, classId);
    const mod = findModule(pathId, classId, moduleId);
    if (!cls || !mod) {
      closeDrawer();
      return;
    }

    document.getElementById('drawer-breadcrumb').textContent = `${cls.code} · ${cls.title}`;
    document.getElementById('drawer-module-title').textContent = mod.title;
    document.getElementById('drawer-complete-toggle').checked = mod.completed;
    document.getElementById('drawer-complete-label').textContent = mod.completed ? 'Completed' : 'Mark module complete';
    document.getElementById('drawer-time-badge').textContent = `${Store.formatDuration(Store.getModuleMinutes(mod))} logged`;

    const syllabusSec = document.getElementById('drawer-syllabus-section');
    const syllabusContent = document.getElementById('drawer-syllabus-content');
    if (mod.overview || (Array.isArray(mod.videos) && mod.videos.length > 0) || (Array.isArray(mod.readings) && mod.readings.length > 0)) {
      syllabusSec.classList.remove('hidden');
      syllabusContent.innerHTML = `
        ${mod.overview ? `<p class="module-focus-text" style="margin-top:0;">${escapeHtml(mod.overview)}</p>` : ''}
        ${renderModuleVideosHtml(mod.videos)}
        ${renderModuleReadingsHtml(mod.readings)}
      `;
    } else {
      syllabusSec.classList.add('hidden');
      syllabusContent.innerHTML = '';
    }

    const notesEl = document.getElementById('drawer-notes');
    if (document.activeElement !== notesEl) {
      notesEl.value = mod.notes || '';
    }

    // Resources
    const resList = document.getElementById('drawer-resources-list');
    if (mod.resources.length === 0) {
      resList.innerHTML = `<div class="muted-xs">No resources saved yet.</div>`;
    } else {
      resList.innerHTML = mod.resources
        .map((r) => {
          const href = safeUrl(r.url);
          const titleHtml = href
            ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(r.title)}</strong> ↗</a>`
            : `<strong>${escapeHtml(r.title)}</strong>`;
          return `
            <div class="resource-item">
              <div>
                <div>${titleHtml}</div>
                ${r.note ? `<div class="muted-xs" style="margin-top:3px;">${escapeHtml(r.note)}</div>` : ''}
                <span class="badge badge-neutral" style="margin-top:5px;">${resourceTypeLabel(r.type)}</span>
              </div>
              <button type="button" class="icon-btn" data-delete-resource="${escapeHtml(r.id)}" aria-label="Remove resource">✕</button>
            </div>
          `;
        })
        .join('');
    }

    // Study Logs
    const logsList = document.getElementById('drawer-logs-list');
    if (mod.studyLogs.length === 0) {
      logsList.innerHTML = `<div class="muted-xs">No study sessions logged for this module yet.</div>`;
    } else {
      const sorted = [...mod.studyLogs].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      logsList.innerHTML = sorted
        .map((l) => `
          <div class="log-item">
            <div>
              <div><strong class="mono">${escapeHtml(l.date)}</strong> · <span class="badge badge-accent">${Store.formatDuration(l.minutes)}</span></div>
              ${l.reflection ? `<div class="muted-xs" style="margin-top:4px;">${escapeHtml(l.reflection)}</div>` : ''}
            </div>
            <button type="button" class="icon-btn" data-delete-log="${escapeHtml(l.id)}" aria-label="Delete log">✕</button>
          </div>
        `)
        .join('');
    }
  }

  // ---- Modals ----

  function openProfileModal() {
    const p = ui.state.profile || { name: '', title: 'Independent Scholar', bio: '', avatar: '🦉', weeklyGoalHours: 5 };
    document.getElementById('profile-modal-title').textContent = ui.state.profile ? 'Edit Learner Profile' : 'Create Learner Profile';
    document.getElementById('profile-name').value = p.name;
    document.getElementById('profile-title').value = p.title;
    document.getElementById('profile-bio').value = p.bio;
    document.getElementById('profile-avatar').value = p.avatar;
    document.getElementById('profile-goal').value = p.weeklyGoalHours || '';
    document.getElementById('profile-modal').showModal();
  }

  function openPathModal(pathId = null) {
    const path = pathId ? findPath(pathId) : null;
    document.getElementById('path-modal-title').textContent = path ? 'Edit Learning Path' : 'New Learning Path';
    document.getElementById('path-id').value = path ? path.id : '';
    document.getElementById('path-title').value = path ? path.title : '';
    document.getElementById('path-degree-type').value = path ? path.degreeType : 'Self-Designed B.A.';
    document.getElementById('path-icon').value = path ? path.icon : '📚';
    document.getElementById('path-color').value = path ? path.color : 'emerald';
    document.getElementById('path-target-date').value = path ? path.targetDate : '';
    document.getElementById('path-description').value = path ? path.description : '';
    document.getElementById('delete-path-btn').classList.toggle('hidden', !path);
    document.getElementById('path-modal').showModal();
  }

  function openClassModal(pathId, classId = null) {
    const cls = classId ? findClass(pathId, classId) : null;
    document.getElementById('class-modal-title').textContent = cls ? 'Edit Class' : 'Add Class';
    document.getElementById('class-path-id').value = pathId;
    document.getElementById('class-id').value = cls ? cls.id : '';
    document.getElementById('class-code').value = cls ? cls.code : '';
    document.getElementById('class-credits').value = cls ? cls.credits : 3;
    document.getElementById('class-title').value = cls ? cls.title : '';
    document.getElementById('class-tier').value = cls ? cls.tier : 'Foundations';
    document.getElementById('class-grade').value = cls ? cls.grade : '';
    document.getElementById('class-description').value = cls ? cls.description : '';
    document.getElementById('delete-class-btn').classList.toggle('hidden', !cls);
    document.getElementById('class-modal').showModal();
  }

  function openModuleModal(pathId, classId, moduleId = null) {
    const mod = moduleId ? findModule(pathId, classId, moduleId) : null;
    document.getElementById('module-modal-title').textContent = mod ? 'Edit Module' : 'Add Module';
    document.getElementById('module-path-id').value = pathId;
    document.getElementById('module-class-id').value = classId;
    document.getElementById('module-id').value = mod ? mod.id : '';
    document.getElementById('module-title').value = mod ? mod.title : '';
    document.getElementById('module-notes').value = mod ? mod.notes : '';
    document.getElementById('delete-module-btn').classList.toggle('hidden', !mod);
    document.getElementById('module-modal').showModal();
  }

  // ---- Backup Export / Import ----

  function exportJsonBackup() {
    const payload = JSON.stringify(ui.state, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `curio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup exported as JSON.');
  }

  function importJsonBackup(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const normalized = Store.normalizeState(parsed);
        ui.state = normalized;
        persist();
        ui.activeView = 'dashboard';
        ui.activePathId = null;
        document.getElementById('settings-modal').close();
        renderAll();
        showToast('Backup restored successfully!');
      } catch {
        alert('That file does not appear to be a valid Curio JSON backup.');
      }
    };
    reader.readAsText(file);
  }

  // ---- Event Wiring ----

  function bindEvents() {
    // Theme toggles
    const toggleTheme = () => applyTheme(ui.theme === 'dark' ? 'light' : 'dark');
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('mobile-theme-btn').addEventListener('click', toggleTheme);

    // Mobile sidebar toggle
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.querySelector('.sidebar').classList.toggle('is-mobile-open');
    });

    // Sidebar controls
    document.getElementById('sidebar-profile-btn').addEventListener('click', openProfileModal);
    document.getElementById('sidebar-add-path').addEventListener('click', () => {
      if (!ui.state.profile) {
        showToast('Create your profile first!');
        return;
      }
      openPathModal();
    });
    document.getElementById('open-settings-btn').addEventListener('click', () => {
      document.getElementById('settings-modal').showModal();
    });

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    // Sidebar path clicks
    document.getElementById('sidebar-paths').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-path]');
      if (btn) navigate('path', { pathId: btn.dataset.openPath, pathTab: 'classes' });
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.closeModal).close();
      });
    });

    document.querySelectorAll('dialog.modal').forEach((dialog) => {
      dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
      });
    });

    // Main delegated click handler
    document.getElementById('view-container').addEventListener('click', (e) => {
      const target = e.target;

      const navBtn = target.closest('[data-nav]');
      if (navBtn) {
        navigate(navBtn.dataset.nav);
        return;
      }

      const actionBtn = target.closest('[data-action]');
      if (actionBtn) {
        const act = actionBtn.dataset.action;
        if (act === 'new-path') openPathModal();
        if (act === 'edit-profile') openProfileModal();
        if (act === 'add-sample') {
          const sample = Store.createSamplePath();
          ui.state.paths.push(sample);
          persist();
          renderAll();
          showToast('Sample learning path added!');
        }
        return;
      }

      if (target.closest('#ob-import-trigger')) {
        document.getElementById('import-json-input').click();
        return;
      }

      if (target.closest('#print-record-btn')) {
        window.print();
        return;
      }

      const pathTabBtn = target.closest('[data-path-tab]');
      if (pathTabBtn) {
        ui.activePathTab = pathTabBtn.dataset.pathTab;
        renderAll();
        return;
      }

      const transcriptTabBtn = target.closest('[data-transcript-tab]');
      if (transcriptTabBtn) {
        ui.transcriptTab = transcriptTabBtn.dataset.transcriptTab;
        renderAll();
        return;
      }

      const archivePathBtn = target.closest('[data-archive-path]');
      if (archivePathBtn) {
        toggleArchivePath(archivePathBtn.dataset.archivePath);
        return;
      }

      const deletePathBtn = target.closest('[data-delete-path]');
      if (deletePathBtn) {
        deletePathById(deletePathBtn.dataset.deletePath);
        return;
      }

      const editPathBtn = target.closest('[data-edit-path]');
      if (editPathBtn) {
        openPathModal(editPathBtn.dataset.editPath);
        return;
      }

      const addClassBtn = target.closest('[data-add-class]');
      if (addClassBtn) {
        openClassModal(addClassBtn.dataset.addClass);
        return;
      }

      const editClassBtn = target.closest('[data-edit-class]');
      if (editClassBtn) {
        openClassModal(editClassBtn.dataset.pathId, editClassBtn.dataset.editClass);
        return;
      }

      const addModBtn = target.closest('[data-add-module]');
      if (addModBtn) {
        openModuleModal(addModBtn.dataset.pathId, addModBtn.dataset.addModule);
        return;
      }

      const drawerTrigger = target.closest('[data-open-drawer]');
      if (drawerTrigger) {
        openDrawer(drawerTrigger.dataset.pathId, drawerTrigger.dataset.classId, drawerTrigger.dataset.openDrawer);
        return;
      }

      const openClassPageBtn = target.closest('[data-open-class-page]');
      if (openClassPageBtn) {
        const pathId = openClassPageBtn.dataset.pathId;
        const classId = openClassPageBtn.dataset.openClassPage;
        const cls = findClass(pathId, classId);
        if (cls && cls.modules.length > 0) {
          const hasAnyOpen = cls.modules.some((m) => ui.openModules.has(m.id));
          if (!hasAnyOpen) {
            const firstIncomplete = cls.modules.find((m) => !m.completed) || cls.modules[0];
            ui.openModules.add(firstIncomplete.id);
          }
        }
        navigate('class', { pathId, classId });
        window.scrollTo(0, 0);
        return;
      }

      const expandAllBtn = target.closest('[data-expand-all-modules]');
      if (expandAllBtn) {
        const cls = findClass(expandAllBtn.dataset.pathId, expandAllBtn.dataset.expandAllModules);
        if (cls) {
          cls.modules.forEach((m) => ui.openModules.add(m.id));
          renderAll();
        }
        return;
      }

      const collapseAllBtn = target.closest('[data-collapse-all-modules]');
      if (collapseAllBtn) {
        const cls = findClass(collapseAllBtn.dataset.pathId, collapseAllBtn.dataset.collapseAllModules);
        if (cls) {
          cls.modules.forEach((m) => ui.openModules.delete(m.id));
          renderAll();
        }
        return;
      }

      const toggleModAcc = target.closest('[data-toggle-module-accordion]');
      if (toggleModAcc && !target.closest('input, button')) {
        const modId = toggleModAcc.dataset.toggleModuleAccordion;
        if (ui.openModules.has(modId)) ui.openModules.delete(modId);
        else ui.openModules.add(modId);
        renderAll();
        return;
      }

      const toggleLinkFormBtn = target.closest('[data-toggle-mod-link-form]');
      if (toggleLinkFormBtn) {
        const modId = toggleLinkFormBtn.dataset.toggleModLinkForm;
        if (ui.openLinkFormModules.has(modId)) ui.openLinkFormModules.delete(modId);
        else ui.openLinkFormModules.add(modId);
        renderAll();
        return;
      }

      const deleteModResBtn = target.closest('[data-delete-mod-resource]');
      if (deleteModResBtn) {
        const mod = findModule(
          deleteModResBtn.dataset.pathId,
          deleteModResBtn.dataset.classId,
          deleteModResBtn.dataset.moduleId
        );
        if (mod && Array.isArray(mod.resources)) {
          mod.resources = mod.resources.filter((r) => r.id !== deleteModResBtn.dataset.deleteModResource);
          persist();
          renderAll();
          showToast('Link removed.');
        }
        return;
      }

      const openFileBtn = target.closest('[data-open-mod-file]');
      if (openFileBtn) {
        openOrDownloadModuleFile(
          openFileBtn.dataset.pathId,
          openFileBtn.dataset.classId,
          openFileBtn.dataset.moduleId,
          openFileBtn.dataset.openModFile,
          false
        );
        return;
      }

      const downloadFileBtn = target.closest('[data-download-mod-file]');
      if (downloadFileBtn) {
        openOrDownloadModuleFile(
          downloadFileBtn.dataset.pathId,
          downloadFileBtn.dataset.classId,
          downloadFileBtn.dataset.moduleId,
          downloadFileBtn.dataset.downloadModFile,
          true
        );
        return;
      }

      const deleteFileBtn = target.closest('[data-delete-mod-file]');
      if (deleteFileBtn) {
        const mod = findModule(
          deleteFileBtn.dataset.pathId,
          deleteFileBtn.dataset.classId,
          deleteFileBtn.dataset.moduleId
        );
        const fileId = deleteFileBtn.dataset.deleteModFile;
        if (mod && Array.isArray(mod.files)) {
          mod.files = mod.files.filter((f) => f.id !== fileId);
          Store.deleteFileBlob(fileId);
          persist();
          renderAll();
          showToast('File removed.');
        }
        return;
      }

      const toggleClass = target.closest('[data-toggle-class]');
      if (toggleClass) {
        const id = toggleClass.dataset.toggleClass;
        if (ui.openClasses.has(id)) ui.openClasses.delete(id);
        else ui.openClasses.add(id);
        renderAll();
        return;
      }

      const jumpClass = target.closest('[data-jump-class]');
      if (jumpClass) {
        const pathId = jumpClass.dataset.pathId;
        const classId = jumpClass.dataset.jumpClass;
        const cls = findClass(pathId, classId);
        if (cls && cls.modules.length > 0 && !cls.modules.some((m) => ui.openModules.has(m.id))) {
          const firstIncomplete = cls.modules.find((m) => !m.completed) || cls.modules[0];
          ui.openModules.add(firstIncomplete.id);
        }
        navigate('class', { pathId, classId });
        window.scrollTo(0, 0);
        return;
      }

      const openPathCard = target.closest('[data-open-path]');
      if (openPathCard) {
        navigate('path', { pathId: openPathCard.dataset.openPath, pathTab: 'classes' });
        return;
      }

      const selectLibPath = target.closest('[data-select-lib-path]');
      if (selectLibPath) {
        ui.libraryPathId = selectLibPath.dataset.selectLibPath;
        ui.libraryFilter = 'all';
        renderAll();
        return;
      }

      const libFilterBtn = target.closest('[data-lib-filter]');
      if (libFilterBtn) {
        ui.libraryFilter = libFilterBtn.dataset.libFilter;
        renderAll();
        return;
      }

      const adoptPathBtn = target.closest('[data-adopt-path]');
      if (adoptPathBtn) {
        adoptLibraryPath(adoptPathBtn.dataset.adoptPath, adoptPathBtn.dataset.adoptMode);
        return;
      }

      const adoptClassBtn = target.closest('[data-adopt-class]');
      if (adoptClassBtn) {
        openAdoptClassModal(adoptClassBtn.dataset.libPathId, adoptClassBtn.dataset.adoptClass);
        return;
      }

      const viewLibSyllabus = target.closest('[data-view-lib-syllabus]');
      if (viewLibSyllabus) {
        const libPath = findLibraryPath(viewLibSyllabus.dataset.libPathId);
        const libClass = libPath && libPath.classes.find((c) => c.id === viewLibSyllabus.dataset.viewLibSyllabus);
        if (libClass) {
          openSyllabusModal(libClass, { libPathId: libPath.id, libClassId: libClass.id });
        }
        return;
      }

      const viewClassSyllabus = target.closest('[data-view-class-syllabus]');
      if (viewClassSyllabus) {
        const cls = findClass(viewClassSyllabus.dataset.pathId, viewClassSyllabus.dataset.viewClassSyllabus);
        if (cls) openSyllabusModal(cls);
        return;
      }

      // Clicking a Library class card or "View Class →" button (ignore <details> toggle)
      if (!target.closest('details')) {
        const openLibClass = target.closest('[data-open-lib-class]');
        if (openLibClass) {
          ui.libraryPathId = openLibClass.dataset.libPathId;
          ui.libraryClassId = openLibClass.dataset.openLibClass;
          navigate('library-class');
          window.scrollTo(0, 0);
        }
      }
    });

    // Delegated change events (checkboxes, dropdowns, file uploads)
    document.getElementById('view-container').addEventListener('change', (e) => {
      const target = e.target;

      if (target.matches('[data-upload-mod-files]')) {
        if (target.files && target.files.length > 0) {
          handleModuleFileUpload(
            target.dataset.pathId,
            target.dataset.classId,
            target.dataset.uploadModFiles,
            target.files
          );
          target.value = '';
        }
        return;
      }

      if (target.matches('[data-toggle-mod-item]')) {
        const mod = findModule(target.dataset.pathId, target.dataset.classId, target.dataset.moduleId);
        const bucket = target.dataset.toggleModItem;
        const idx = Number(target.dataset.itemIndex);
        if (mod && Array.isArray(mod[bucket]) && mod[bucket][idx]) {
          mod[bucket][idx].completed = target.checked;
          const counts = getModuleItemCounts(mod);
          if (counts.total > 0 && counts.done === counts.total && !mod.completed) {
            mod.completed = true;
            mod.completedAt = new Date().toISOString().slice(0, 10);
            showToast(`All items done — marked "${mod.title}" complete!`);
          }
          persist();
          renderAll();
        }
        return;
      }

      if (target.matches('[data-toggle-module]')) {
        const mod = findModule(target.dataset.pathId, target.dataset.classId, target.dataset.toggleModule);
        if (mod) {
          mod.completed = target.checked;
          mod.completedAt = mod.completed ? new Date().toISOString().slice(0, 10) : null;
          persist();
          renderAll();
        }
        return;
      }

      if (target.id === 'roadmap-path-filter') {
        ui.roadmapPathId = target.value;
        renderAll();
        return;
      }

      if (target.id === 'diploma-path-select') {
        ui.diplomaPathId = target.value;
        renderAll();
      }
    });

    // Delegated submit for onboarding profile form & inline module link form
    document.getElementById('view-container').addEventListener('submit', (e) => {
      if (e.target.matches('[data-add-mod-link-form]')) {
        e.preventDefault();
        const form = e.target;
        const modId = form.dataset.addModLinkForm;
        const mod = findModule(form.dataset.pathId, form.dataset.classId, modId);
        if (!mod) return;
        const title = (form.elements.title.value || '').trim();
        let rawUrl = (form.elements.url.value || '').trim();
        const type = form.elements.type.value || 'article';
        if (!title || !rawUrl) return;
        if (!/^https?:\/\//i.test(rawUrl)) {
          rawUrl = `https://${rawUrl}`;
        }
        const validated = safeUrl(rawUrl);
        if (!validated) {
          showToast('Please enter a valid web link (http:// or https://).');
          return;
        }
        if (!Array.isArray(mod.resources)) mod.resources = [];
        mod.resources.push({
          id: Store.uid('res'),
          title,
          url: validated,
          type,
          note: '',
          completed: false,
          userAdded: true
        });
        ui.openLinkFormModules.delete(modId);
        persist();
        renderAll();
        showToast(`Added link "${title}"!`);
        return;
      }

      if (e.target.id === 'onboarding-profile-form') {
        e.preventDefault();
        ui.state.profile = {
          name: document.getElementById('ob-name').value.trim(),
          title: document.getElementById('ob-title').value.trim() || 'Independent Scholar',
          bio: document.getElementById('ob-bio').value.trim(),
          avatar: document.getElementById('ob-avatar').value.trim() || '🦉',
          weeklyGoalHours: Number(document.getElementById('ob-goal').value) || 0,
          createdAt: new Date().toISOString()
        };
        persist();
        renderAll();
        showToast(`Welcome, ${ui.state.profile.name}!`);
      }
    });

    // Delegated drag-and-drop for module file dropzones
    const viewEl = document.getElementById('view-container');
    viewEl.addEventListener('dragover', (e) => {
      const zone = e.target.closest('[data-mod-file-dropzone]');
      if (!zone) return;
      e.preventDefault();
      zone.classList.add('is-dragover');
    });
    viewEl.addEventListener('dragleave', (e) => {
      const zone = e.target.closest('[data-mod-file-dropzone]');
      if (!zone) return;
      zone.classList.remove('is-dragover');
    });
    viewEl.addEventListener('drop', (e) => {
      const zone = e.target.closest('[data-mod-file-dropzone]');
      if (!zone) return;
      e.preventDefault();
      zone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleModuleFileUpload(
          zone.dataset.pathId,
          zone.dataset.classId,
          zone.dataset.modFileDropzone,
          e.dataTransfer.files
        );
      }
    });

    async function handleModuleFileUpload(pathId, classId, moduleId, fileList) {
      const mod = findModule(pathId, classId, moduleId);
      if (!mod) return;
      if (!Array.isArray(mod.files)) mod.files = [];

      const filesArr = Array.from(fileList || []);
      let addedCount = 0;

      for (const file of filesArr) {
        const fileId = Store.uid('file');
        let fallbackDataUrl = '';
        try {
          await Store.saveFileBlob(fileId, file);
        } catch (err) {
          if (file.size <= 1.5 * 1024 * 1024) {
            fallbackDataUrl = await new Promise((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(String(reader.result || ''));
              reader.onerror = () => resolve('');
              reader.readAsDataURL(file);
            });
          } else {
            showToast(`Could not store "${file.name}" (browser storage unavailable for large files).`);
            continue;
          }
        }

        mod.files.push({
          id: fileId,
          name: file.name || 'Untitled File',
          size: file.size || 0,
          mimeType: file.type || 'application/octet-stream',
          uploadedAt: new Date().toISOString().slice(0, 10),
          completed: false,
          dataUrl: fallbackDataUrl
        });
        addedCount += 1;
      }

      if (addedCount > 0) {
        ui.openModules.add(moduleId);
        persist();
        renderAll();
        showToast(addedCount === 1 ? `Uploaded "${filesArr[0].name}"!` : `Uploaded ${addedCount} files!`);
      }
    }

    async function openOrDownloadModuleFile(pathId, classId, moduleId, fileId, forceDownload) {
      const mod = findModule(pathId, classId, moduleId);
      if (!mod || !Array.isArray(mod.files)) return;
      const meta = mod.files.find((f) => f.id === fileId);
      if (!meta) return;

      let objectUrl = '';
      let shouldRevoke = false;
      try {
        const blob = await Store.getFileBlob(fileId);
        if (blob) {
          objectUrl = URL.createObjectURL(blob);
          shouldRevoke = true;
        }
      } catch {
        // fallback below
      }

      if (!objectUrl && meta.dataUrl) {
        objectUrl = meta.dataUrl;
      }

      if (!objectUrl) {
        showToast(`File "${meta.name}" is not available in this browser's local storage.`);
        return;
      }

      if (forceDownload) {
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = meta.name || 'download';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        window.open(objectUrl, '_blank', 'noopener,noreferrer');
      }

      if (shouldRevoke) {
        setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      }
    }

    // Adopt from inside Syllabus modal
    document.getElementById('syllabus-adopt-btn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const libPathId = btn.dataset.libPathId;
      const libClassId = btn.dataset.libClassId;
      document.getElementById('syllabus-modal').close();
      if (libPathId && libClassId) {
        openAdoptClassModal(libPathId, libClassId);
      }
    });

    // Adopt single class modal form
    document.getElementById('adopt-class-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const libPathId = document.getElementById('adopt-lib-path-id').value;
      const libClassId = document.getElementById('adopt-lib-class-id').value;
      const targetPathId = document.getElementById('adopt-target-path').value;
      const libPath = findLibraryPath(libPathId);
      const targetPath = findPath(targetPathId);
      if (!libPath || !targetPath) return;
      const libClass = libPath.classes.find((c) => c.id === libClassId);
      if (!libClass) return;

      const createdClass = buildClassFromLibrary(libClass);
      targetPath.classes.push(createdClass);
      ui.openClasses.add(createdClass.id);
      persist();
      document.getElementById('adopt-class-modal').close();
      renderAll();
      showToast(`Added ${createdClass.code} to "${targetPath.title}"!`);
    });

    // Profile modal form
    document.getElementById('profile-form').addEventListener('submit', (e) => {
      e.preventDefault();
      ui.state.profile = {
        name: document.getElementById('profile-name').value.trim(),
        title: document.getElementById('profile-title').value.trim() || 'Independent Scholar',
        bio: document.getElementById('profile-bio').value.trim(),
        avatar: document.getElementById('profile-avatar').value.trim() || '🦉',
        weeklyGoalHours: Number(document.getElementById('profile-goal').value) || 0,
        createdAt: ui.state.profile?.createdAt || new Date().toISOString()
      };
      persist();
      document.getElementById('profile-modal').close();
      renderAll();
      showToast('Profile saved.');
    });

    // Path modal form
    document.getElementById('path-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('path-id').value;
      const data = {
        title: document.getElementById('path-title').value.trim(),
        degreeType: document.getElementById('path-degree-type').value,
        icon: document.getElementById('path-icon').value.trim() || '📚',
        color: document.getElementById('path-color').value,
        targetDate: document.getElementById('path-target-date').value,
        description: document.getElementById('path-description').value.trim()
      };

      if (id) {
        const existing = findPath(id);
        if (existing) Object.assign(existing, data);
        showToast('Learning path updated.');
      } else {
        const created = {
          id: Store.uid('path'),
          ...data,
          createdAt: new Date().toISOString(),
          classes: []
        };
        ui.state.paths.push(created);
        ui.activeView = 'path';
        ui.activePathId = created.id;
        ui.activePathTab = 'classes';
        showToast('Learning path created!');
      }

      persist();
      document.getElementById('path-modal').close();
      renderAll();
    });

    document.getElementById('delete-path-btn').addEventListener('click', () => {
      const id = document.getElementById('path-id').value;
      if (!id) return;
      if (!confirm('Delete this learning path and all its classes and modules?')) return;
      ui.state.paths = ui.state.paths.filter((p) => p.id !== id);
      if (ui.activePathId === id) {
        ui.activePathId = null;
        ui.activeView = 'dashboard';
      }
      persist();
      document.getElementById('path-modal').close();
      renderAll();
      showToast('Learning path deleted.');
    });

    // Class modal form
    document.getElementById('class-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const pathId = document.getElementById('class-path-id').value;
      const classId = document.getElementById('class-id').value;
      const path = findPath(pathId);
      if (!path) return;

      const data = {
        code: document.getElementById('class-code').value.trim().toUpperCase(),
        credits: Number(document.getElementById('class-credits').value) || 0,
        title: document.getElementById('class-title').value.trim(),
        tier: document.getElementById('class-tier').value,
        grade: document.getElementById('class-grade').value,
        description: document.getElementById('class-description').value.trim()
      };

      if (classId) {
        const cls = findClass(pathId, classId);
        if (cls) Object.assign(cls, data);
        showToast('Class updated.');
      } else {
        const created = {
          id: Store.uid('cls'),
          ...data,
          modules: []
        };
        path.classes.push(created);
        ui.openClasses.add(created.id);
        showToast('Class added!');
      }

      persist();
      document.getElementById('class-modal').close();
      renderAll();
    });

    document.getElementById('delete-class-btn').addEventListener('click', () => {
      const pathId = document.getElementById('class-path-id').value;
      const classId = document.getElementById('class-id').value;
      const path = findPath(pathId);
      if (!path || !classId) return;
      if (!confirm('Delete this class and all of its modules?')) return;
      path.classes = path.classes.filter((c) => c.id !== classId);
      persist();
      document.getElementById('class-modal').close();
      renderAll();
      showToast('Class deleted.');
    });

    // Module modal form
    document.getElementById('module-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const pathId = document.getElementById('module-path-id').value;
      const classId = document.getElementById('module-class-id').value;
      const moduleId = document.getElementById('module-id').value;
      const cls = findClass(pathId, classId);
      if (!cls) return;

      const title = document.getElementById('module-title').value.trim();
      const notes = document.getElementById('module-notes').value;

      if (moduleId) {
        const mod = findModule(pathId, classId, moduleId);
        if (mod) {
          mod.title = title;
          mod.notes = notes;
        }
        showToast('Module updated.');
      } else {
        cls.modules.push({
          id: Store.uid('mod'),
          title,
          completed: false,
          completedAt: null,
          notes,
          resources: [],
          studyLogs: []
        });
        ui.openClasses.add(classId);
        showToast('Module added!');
      }

      persist();
      document.getElementById('module-modal').close();
      renderAll();
    });

    document.getElementById('delete-module-btn').addEventListener('click', () => {
      const pathId = document.getElementById('module-path-id').value;
      const classId = document.getElementById('module-class-id').value;
      const moduleId = document.getElementById('module-id').value;
      const cls = findClass(pathId, classId);
      if (!cls || !moduleId) return;
      if (!confirm('Delete this module and its notes, resources, and logs?')) return;
      cls.modules = cls.modules.filter((m) => m.id !== moduleId);
      if (ui.drawerContext && ui.drawerContext.moduleId === moduleId) {
        closeDrawer();
      }
      persist();
      document.getElementById('module-modal').close();
      renderAll();
      showToast('Module deleted.');
    });

    // Drawer events
    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && ui.drawerContext) closeDrawer();
    });

    document.getElementById('drawer-edit-module').addEventListener('click', () => {
      if (!ui.drawerContext) return;
      openModuleModal(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
    });

    document.getElementById('drawer-complete-toggle').addEventListener('change', (e) => {
      if (!ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      mod.completed = e.target.checked;
      mod.completedAt = mod.completed ? new Date().toISOString().slice(0, 10) : null;
      persist();
      renderAll();
    });

    let notesTimer = null;
    document.getElementById('drawer-notes').addEventListener('input', (e) => {
      if (!ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      mod.notes = e.target.value;
      document.getElementById('notes-save-status').textContent = 'Saving...';
      clearTimeout(notesTimer);
      notesTimer = setTimeout(() => {
        persist();
        document.getElementById('notes-save-status').textContent = 'Saved';
        renderAll();
      }, 300);
    });

    document.getElementById('add-resource-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      const title = document.getElementById('resource-title').value.trim();
      const url = document.getElementById('resource-url').value.trim();
      const type = document.getElementById('resource-type').value;
      if (!title) return;
      mod.resources.push({ id: Store.uid('res'), title, url, type });
      e.target.reset();
      persist();
      renderAll();
      showToast('Resource added.');
    });

    document.getElementById('drawer-resources-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-resource]');
      if (!btn || !ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      mod.resources = mod.resources.filter((r) => r.id !== btn.dataset.deleteResource);
      persist();
      renderAll();
    });

    document.getElementById('add-log-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      const date = document.getElementById('log-date').value || new Date().toISOString().slice(0, 10);
      const minutes = Math.max(1, Number(document.getElementById('log-minutes').value) || 15);
      const reflection = document.getElementById('log-reflection').value.trim();
      mod.studyLogs.push({ id: Store.uid('log'), date, minutes, reflection });
      document.getElementById('log-minutes').value = '';
      document.getElementById('log-reflection').value = '';
      persist();
      renderAll();
      showToast(`Logged ${Store.formatDuration(minutes)}!`);
    });

    document.getElementById('drawer-logs-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-delete-log]');
      if (!btn || !ui.drawerContext) return;
      const mod = findModule(ui.drawerContext.pathId, ui.drawerContext.classId, ui.drawerContext.moduleId);
      if (!mod) return;
      mod.studyLogs = mod.studyLogs.filter((l) => l.id !== btn.dataset.deleteLog);
      persist();
      renderAll();
    });

    // Backup & Settings
    document.getElementById('export-json-btn').addEventListener('click', exportJsonBackup);
    document.getElementById('import-json-input').addEventListener('change', (e) => {
      importJsonBackup(e.target.files[0]);
      e.target.value = '';
    });
    document.getElementById('load-sample-btn').addEventListener('click', () => {
      if (!ui.state.profile) {
        ui.state.profile = {
          name: 'Independent Learner',
          title: 'Curious Scholar',
          bio: 'Exploring ideas purely for the joy of learning.',
          avatar: '🦉',
          weeklyGoalHours: 5,
          createdAt: new Date().toISOString()
        };
      }
      const sample = Store.createSamplePath();
      ui.state.paths.push(sample);
      persist();
      document.getElementById('settings-modal').close();
      navigate('path', { pathId: sample.id, pathTab: 'classes' });
      showToast('Sample learning path added!');
    });
    document.getElementById('reset-all-btn').addEventListener('click', () => {
      if (!confirm('Are you sure you want to erase your profile and all learning paths? Consider exporting a JSON backup first.')) return;
      ui.state = Store.createEmptyState();
      ui.activeView = 'dashboard';
      ui.activePathId = null;
      ui.openClasses.clear();
      closeDrawer();
      persist();
      document.getElementById('settings-modal').close();
      renderAll();
      showToast('All local data cleared.');
    });
  }

  // ---- Init ----
  applyTheme(ui.theme);
  bindEvents();
  renderAll();
})();
