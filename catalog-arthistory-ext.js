/* ==========================================================================
   Curio — Art History Catalog Extensions
   Architecture, Gothic Cathedrals, Prehistoric Art, Indigenous American Art,
   Early Medieval European Art & Pre-Christian European Art
   ========================================================================== */

(function (global) {
  'use strict';

  const lib = global.CurioLibrary;
  if (!lib || !Array.isArray(lib.PATHS)) return;

  const ahPath = lib.PATHS.find((p) => p.id === 'lib_arthistory');
  if (!ahPath) return;

  const extraArtClasses = [
    {
      id: 'lib_ah_340',
      code: 'ARTH 340',
      title: 'Architectural History: Structural Systems & Civic Space',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 4,
      description:
        'An in-depth architectural history tracing how structural breakthroughs—stone vaults, masonry domes, iron trusses, reinforced concrete, and timber joinery—shaped cities and public life.',
      syllabus: {
        summary:
          'Going far deeper than a brief survey, this 12-week architectural history seminar examines buildings through plans, sections, structural mechanics, and urbanism. Moving from ancient stone and timber engineering through Renaissance treatises, 19th-century iron-and-glass stations, and 20th-century modernism, you will learn to read any building as a physical diagram of technology and civic values.',
        academicBasis: 'Modeled on MIT 4.605 (Global History of Architecture) & Columbia GSAPP History of Architecture',
        objectives: [
          'Read architectural floor plans, cross-sections, elevations, and axonometric projections fluently.',
          'Explain how load paths work across post-and-lintel, masonry arch/vault, dome, steel-frame, and shell structures.',
          'Evaluate how urban planning, zoning, and public plazas shape civic equity and climate resilience.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Reading Plans, Sections & Structural Load Paths',
            focus:
              'Master the graphic language of architecture—plans, sections, elevations, and structural mechanics comparing compression (stone/brick) with tension (timber/steel) across ancient temples, amphitheaters, and aqueducts.',
            readings: [
              { type: 'Book', citation: 'Ching, F. D. K. Architecture: Form, Space, and Order (4th ed.), Ch. 1–3.', url: 'https://doi.org/10.4324/9781003502883-7' },
              { type: 'OER', citation: 'MIT OCW — A Global History of Architecture Lecture Notes & Plans.', url: 'https://ocw.mit.edu/search/?q=history+of+architecture' },
              { type: 'Book', citation: 'Salvadori, M. Why Buildings Stand Up: The Strength of Architecture, Ch. 1–4.', url: 'https://openlibrary.org/works/OL2752953W' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Renaissance Treatises, Baroque Urbanism & Neo-Classical Cities',
            focus:
              'Trace Alberti and Palladio’s proportional harmonics, Sixtus V’s Baroque axial boulevards in Rome, Beaux-Arts civic monuments, and Haussmann’s 19th-century redesign of Paris.',
            readings: [
              { type: 'Primary Source', citation: 'Alberti, L. B. (1452). De Re Aedificatoria (On the Art of Building) — Book I.', url: 'https://doi.org/10.18830/issn.1679-0944.n35.2023.07' },
              { type: 'Book', citation: 'Kostof, S. A History of Architecture: Settings and Rituals (2nd ed.), Ch. 17–20.', url: 'https://doi.org/10.1093/oso/9780195083781.001.0001' },
              { type: 'OER', citation: 'Smarthistory — Renaissance, Baroque & Neoclassical Architecture Essays.', url: 'https://smarthistory.org/europe-1300-1800/' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Iron, Glass, Skyscrapers & the Industrial City',
            focus:
              'Investigate how cast iron, structural steel, plate glass, and safety elevators birthed the Crystal Palace, Parisian train sheds, Louis Sullivan’s Chicago skyscrapers, and Art Nouveau organic ornament.',
            readings: [
              { type: 'Article', citation: 'Sullivan, L. (1896). "The Tall Office Building Artistically Considered." Lippincott’s Magazine (Primary Source).', url: 'https://openlibrary.org/works/OL15669476W' },
              { type: 'Book', citation: 'Giedion, S. Space, Time and Architecture, Part III ("Industrialization").', url: 'https://doi.org/10.1086/358633' },
              { type: 'OER', citation: 'The Met Heilbrunn Timeline — 19th-Century Iron & Glass Architecture.', url: 'https://www.metmuseum.org/toah/' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Modernism, Brutalism & Sustainable Contemporary Architecture',
            focus:
              'Compare Le Corbusier’s Five Points of Architecture and Mies van der Rohe’s glass curtain walls with post-war Brutalism, regional vernacular revivals, and mass-timber net-zero design.',
            readings: [
              { type: 'Book', citation: 'Frampton, K. Modern Architecture: A Critical History (5th ed.), Ch. 16 & 25.', url: 'https://doi.org/10.17454/ardeth10-11.19' },
              { type: 'OER', citation: 'ArchDaily — AD Classics Plans & Structural Analyses.', url: 'https://www.archdaily.com/tag/ad-classics' },
              { type: 'Article', citation: 'Frampton, K. (1983). "Towards a Critical Regionalism: Six Points for an Architecture of Resistance."', url: 'https://doi.org/10.5040/9781350183827.ch-18' }
            ]
          }
        ],
        project:
          'Draw a simple annotated plan and section diagram of a favorite local civic building, labeling its structural system, circulation flow, and natural lighting strategy.'
      },
      resources: [
        { title: 'MIT OCW — History & Theory of Architecture Courses', url: 'https://ocw.mit.edu/search/?q=history+of+architecture', type: 'course', note: 'Open MIT syllabi, reading lists, and architectural history lectures', modules: [0, 1, 3] },
        { title: 'Smarthistory — Architecture History & Structural Videos', url: 'https://smarthistory.org/', type: 'oer', note: 'Illustrated essays and videos analyzing domes, vaults, and modern landmarks', modules: [0, 1, 2] },
        { title: 'ArchDaily — AD Classics Archive (Plans & Sections)', url: 'https://www.archdaily.com/tag/ad-classics', type: 'article', note: 'High-resolution architectural drawings of iconic buildings', modules: [2, 3] },
        { title: 'Open Yale Courses YouTube — Architecture Lectures', url: 'https://www.youtube.com/@YaleCourses', type: 'video', note: 'University lectures on structural engineering and urban form', modules: [0, 1] }
      ],
      recommendedBooks: [
        { title: 'A Global History of Architecture', author: 'Francis D. K. Ching, Mark Jarzombek & Vikramaditya Prakash (Wiley)', note: 'Comprehensive, richly drawn global architectural reference.' },
        { title: 'Why Buildings Stand Up: The Strength of Architecture', author: 'Mario Salvadori (W. W. Norton)', note: 'Crystal-clear explanation of structural physics for non-engineers.' }
      ],
      modules: [
        'Reading Plans, Sections & Structural Load Paths',
        'Renaissance Treatises, Baroque Urbanism & Neo-Classical Cities',
        'Iron, Glass, Skyscrapers & the Industrial City',
        'Modernism, Brutalism & Sustainable Contemporary Architecture'
      ]
    },
    {
      id: 'lib_ah_345',
      code: 'ARTH 345',
      title: 'Gothic Cathedrals: Light, Stone & Medieval Engineering',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Ascend into the soaring stone skeletons of High Medieval Europe—studying Abbot Suger’s theology of light, pointed arches, rib vaults, flying buttresses, stained glass, and master-mason guilds.',
      syllabus: {
        summary:
          'Modeled on Columbia’s renowned Mapping Gothic France project and Oxford medieval architecture courses, this seminar unpacks how 12th- and 13th-century master masons engineered walls of colored glass. You will analyze Saint-Denis, Chartres, Notre-Dame de Paris, Amiens, and Bourges—connecting structural geometry, Scholastic theology, stained-glass iconography, and urban guild patronage.',
        academicBasis: 'Modeled on Columbia University Mapping Gothic France & Courtauld Medieval Architecture',
        objectives: [
          'Explain how pointed arches, quadripartite rib vaults, and flying buttresses work together to open walls for glass.',
          'Connect Abbot Suger’s Neoplatonic theology of lux nova ("new light") to stained-glass programs at Saint-Denis and Chartres.',
          'Trace stylistic evolution from Early and High Gothic through Rayonnant (Sainte-Chapelle), Flamboyant, and English Perpendicular Gothic.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Abbot Suger, Saint-Denis & the Theology of Lux Nova',
            focus:
              'Examine how Abbot Suger rebuilt the royal abbey church of Saint-Denis near Paris (1140–1144), fusing Romanesque ambulatory chapels with pointed arches and luminous stained glass inspired by Pseudo-Dionysius’s metaphysics of divine light.',
            readings: [
              { type: 'Primary Source', citation: 'Abbot Suger (c. 1144). De Administratione & De Consecratione (ed. & trans. Erwin Panofsky, Princeton University Press).', url: 'https://doi.org/10.11606/d.8.2014.tde-20012015-170252' },
              { type: 'OER', citation: 'Smarthistory — Birth of the Gothic: Abbot Suger and the Ambulatory at Saint-Denis.', url: 'https://smarthistory.org/birth-of-the-gothic-abbot-suger-and-the-ambulatory-at-st-denis/' },
              { type: 'Book', citation: 'von Simson, O. The Gothic Cathedral: Origins of Gothic Architecture and the Medieval Concept of Order, Ch. 4.', url: 'https://doi.org/10.15633/lie.4175' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Structural Engineering: Pointed Arches, Rib Vaults & Flying Buttresses',
            focus:
              'Analyze the physics of Gothic masonry—how pointed arches reduce lateral thrust, how flying buttresses transfer wind and vault loads outward, and what the dramatic 1284 collapse of Beauvais Cathedral taught medieval engineers.',
            readings: [
              { type: 'Book', citation: 'Mark, R. Experiments in Gothic Structure (MIT Press), Ch. 1–4.', url: 'https://doi.org/10.2307/j.ctv3zp024' },
              { type: 'Article', citation: 'Heyman, J. (1966). "The Stone Skeleton." International Journal of Solids and Structures 2(2): 249–279.', url: 'https://doi.org/10.1201/b10285-9' },
              { type: 'OER', citation: 'Columbia University — Mapping Gothic France (Interactive Plans, Vaults & Photos).', url: 'https://mappinggothic.org/' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Chartres, Notre-Dame de Paris, Amiens & Stained-Glass Iconography',
            focus:
              'Read a Gothic cathedral from portal to rose window: Royal Portal jamb sculptures, trade-guild donor windows at Chartres, the nave elevation of Amiens, and modern conservation insights following the 2019 Notre-Dame fire.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Chartres Cathedral, Notre-Dame de Paris & Amiens Cathedral.', url: 'https://smarthistory.org/medieval-europe-byzantium/gothic/' },
              { type: 'Book', citation: 'Murray, S. Plotting Gothic (University of Chicago Press), Ch. 2–3.', url: 'https://doi.org/10.5334/ah.bs' },
              { type: 'Article', citation: 'Tallon, A. (2014). "Divining Proportions in the Information Age." Architectural Histories 2(1): 15 (Open Access Laser-Scan Study).', url: 'https://doi.org/10.5334/ah.bo' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Rayonnant Glass Caskets, English Gothic & Master-Mason Guilds',
            focus:
              'Compare Louis IX’s jewel-box Sainte-Chapelle with English fan-vaulted Perpendicular cathedrals (Salisbury, Wells, King’s College Chapel) and explore the medieval sketchbook of Villard de Honnecourt.',
            readings: [
              { type: 'Book', citation: 'Scott, R. A. The Gothic Enterprise: A Guide to Understanding the Medieval Cathedral, Ch. 5–7.', url: 'https://doi.org/10.70121/001c.143045' },
              { type: 'Primary Source', citation: 'Villard de Honnecourt (c. 1230). Portfolio / Sketchbook of Medieval Geometry & Masonry (BnF Gallica Digital Archive).', url: 'https://doi.org/10.1163/9789004529106_005' },
              { type: 'Book', citation: 'Wilson, C. The Gothic Cathedral: The Architecture of the Great Church 1130–1530.', url: 'https://doi.org/10.2307/2863821' }
            ]
          }
        ],
        project:
          'Compare the nave elevation (arcade, triforium, clerestory) of two Gothic cathedrals using Mapping Gothic France and explain how their proportions create different spatial moods.'
      },
      resources: [
        { title: 'Mapping Gothic France (Columbia University & Vassar College)', url: 'https://mappinggothic.org/', type: 'other', note: 'Extraordinary academic database of plans, panoramas, and architectural essays', modules: [0, 1, 2] },
        { title: 'Smarthistory — Gothic Art & Architecture Open Textbook', url: 'https://smarthistory.org/medieval-europe-byzantium/gothic/', type: 'oer', note: 'Peer-reviewed essays and on-site videos inside Saint-Denis, Chartres, and Sainte-Chapelle', modules: [0, 2, 3] },
        { title: 'Architectural Histories (Open Access Journal) — Medieval Vaults & Laser Scanning', url: 'https://journal.eahn.org/', type: 'journal', note: 'Open-access scholarly papers including Andrew Tallon’s laser scans of Gothic cathedrals', modules: [1, 2] },
        { title: 'How to do visual (formal) analysis in art history (Smarthistory)', url: 'https://www.youtube.com/watch?v=sM2MOyonDsY', type: 'video', note: 'Guided visual tours of stained glass, flying buttresses, and portal sculpture', modules: [0, 2, 3] }
      ],
      recommendedBooks: [
        { title: 'The Gothic Enterprise: A Guide to Understanding the Medieval Cathedral', author: 'Robert A. Scott (University of California Press)', note: 'Masterful, readable synthesis of cathedral finance, engineering, and spiritual life.' },
        { title: 'Experiments in Gothic Structure', author: 'Robert Mark (MIT Press)', note: 'Classic structural-engineering analysis of flying buttresses and vaults.' }
      ],
      modules: [
        'Abbot Suger, Saint-Denis & the Theology of Lux Nova',
        'Structural Engineering: Pointed Arches, Rib Vaults & Flying Buttresses',
        'Chartres, Notre-Dame de Paris, Amiens & Stained-Glass Iconography',
        'Rayonnant Glass Caskets, English Gothic & Master-Mason Guilds'
      ]
    },
    {
      id: 'lib_ah_350',
      code: 'ARTH 350',
      title: 'Prehistoric Art: Ice Age Caves, Megaliths & Global Rock Art',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Explore humanity’s earliest visual expressions across every inhabited continent—from 45,000-year-old Indonesian cave paintings and European Paleolithic sanctuaries to African, Australian, and Neolithic art.',
      syllabus: {
        summary:
          'Challenging older textbooks that treated prehistoric art as a purely European story, this course surveys the global dawn of image-making. You will analyze Pleistocene hand stencils and animal panels in Sulawesi (Indonesia), Chauvet and Lascaux in France, Blombos Cave ochre engravings in South Africa, Australian Gwion Gwion rock art, and Neolithic ceramics and stone reliefs.',
        academicBasis: 'Modeled on Cambridge Paleolithic Art, Smarthistory Global Prehistory & Bradshaw Foundation',
        objectives: [
          'Trace the global chronology of symbolic behavior from Middle Stone Age ochre engravings to Pleistocene cave art.',
          'Compare techniques—charcoal drawing, mineral pigment blowing, engraving, and bas-relief carving—in dark-zone caves vs. open-air rock shelters.',
          'Critically evaluate interpretive theories: hunting magic, structuralism (Leroi-Gourhan), shamanism/entoptic imagery, and acoustic cave landscapes.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'The Dawn of Symbolism: Africa & Southeast Asia (100,000–40,000 BP)',
            focus:
              'Examine cross-hatched ochre at Blombos Cave (South Africa), shell beads, and uranium-series dated cave paintings of Sulawesi and Borneo (Indonesia) proving figurative art is far older and more global than once believed.',
            readings: [
              { type: 'Article', citation: 'Aubert, M. et al. (2019). "Earliest hunting scene in prehistoric art." Nature 576: 442–445.', url: 'https://doi.org/10.1038/s41586-019-1806-y' },
              { type: 'Article', citation: 'Henshilwood, C. S. et al. (2018). "An abstract drawing from the 73,000-year-old levels at Blombos Cave, South Africa." Nature 562: 115–118.', url: 'https://doi.org/10.1038/s41586-018-0514-3' },
              { type: 'OER', citation: 'Smarthistory — Paleolithic Art: Global Origins & Context.', url: 'https://smarthistory.org/prehistoric-art-paleolithic-origins/' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'European Ice Age Sanctuaries: Chauvet, Lascaux & Portable Sculpture',
            focus:
              'Study how Paleolithic artists used flickering tallow lamps, natural cave rock contours, and motion-blur shading to animate lions, horses, and bison—alongside carved ivory figurines (Lion-Man of Hohlenstein-Stadel, Venus of Willendorf).',
            readings: [
              { type: 'Article', citation: 'Clottes, J. (2008). Cave Art (Phaidon) / Chauvet Cave Interpretation Essays.', url: 'https://doi.org/10.1002/9781118253892.ch33' },
              { type: 'Article', citation: 'Lewis-Williams, D. (2002). The Mind in the Cave: Consciousness and the Origins of Art, Ch. 7–8.', url: 'https://doi.org/10.19080/gjaa.2018.05.555668' },
              { type: 'Book', citation: 'Bahn, P. G. Prehistoric Rock Art: Polemics and Progress (Cambridge University Press).', url: 'https://doi.org/10.1146/annurev-anthro-102116-041354' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Global Rock Art Traditions: Sahara, Southern Africa & Australia',
            focus:
              'Survey open-air rock art masterpieces across the Green Sahara (Tassili n’Ajjer), San/Bushman polychrome eland paintings of the Drakensberg, and millennia-long Australian Indigenous rock art traditions (Arnhem Land, Kimberley).',
            readings: [
              { type: 'OER', citation: 'Bradshaw Foundation — Global Rock Art Archives (Africa, Australia & Europe).', url: 'https://www.bradshawfoundation.com/' },
              { type: 'Article', citation: 'David, B. (2017). Cave Art (Thames & Hudson World of Art), Ch. 4–5.', url: 'https://doi.org/10.1038/s41598-018-30049-w' },
              { type: 'OER', citation: 'The Met Heilbrunn Timeline — African Rock Art & Tassili n’Ajjer.', url: 'https://www.metmuseum.org/toah/' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Neolithic Art: Architecture, Figurines & Painted Pottery',
            focus:
              'Follow the dramatic shift from wild animal imagery to human figures, architectural reliefs (Göbekli Tepe, Çatalhöyük), megalithic geometric carvings (Newgrange), and richly painted Neolithic ceramics (Yangshao, Jōmon, Susa).',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Neolithic Art, Jade Cong & Jōmon Pottery.', url: 'https://smarthistory.org/reframing-art-history/' },
              { type: 'Book', citation: 'Bailey, D. W. Prehistoric Figurines: Representation and Corporeality in the Neolithic.', url: 'https://doi.org/10.4324/9780203392454_chapter_1' },
              { type: 'Article', citation: 'Cauvin, J. (2000). The Birth of the Gods and the Origins of Agriculture, Ch. 3.', url: 'https://doi.org/10.2307/1593832' }
            ]
          }
        ],
        project:
          'Compare two prehistoric artworks from different continents (e.g., Sulawesi pig panel vs. Chauvet lions, or Jōmon flame pottery vs. Yangshao bowls) in a 2-page visual essay.'
      },
      resources: [
        { title: 'Smarthistory — Global Prehistoric Art (Open Textbook)', url: 'https://smarthistory.org/prehistoric-art-paleolithic-origins/', type: 'oer', note: 'Open essays and videos covering global Paleolithic and Neolithic art', modules: [0, 1, 3] },
        { title: 'Bradshaw Foundation — World Rock Art & Cave Art Archive', url: 'https://www.bradshawfoundation.com/', type: 'other', note: 'Curated visual archives of Chauvet, Sulawesi, African, and Australian rock art', modules: [0, 1, 2] },
        { title: 'Nature / PMC Open-Access Prehistoric Art Dating Papers', url: 'https://pmc.ncbi.nlm.nih.gov/', type: 'journal', note: 'Search peer-reviewed uranium-series and radiocarbon studies of early rock art', modules: [0, 1] },
        { title: 'British Museum — Ice Age Art & Prehistoric Collections (YouTube)', url: 'https://www.youtube.com/@britishmuseum', type: 'video', note: 'Curator close-ups of the Lion-Man ivory sculpture and Neolithic masterpieces', modules: [1, 3] }
      ],
      recommendedBooks: [
        { title: 'The Mind in the Cave: Consciousness and the Origins of Art', author: 'David Lewis-Williams (Thames & Hudson)', note: 'Influential neuropsychological and ethnographic study of cave art.' },
        { title: 'First Signs: Unlocking the Mysteries of the World’s Oldest Symbols', author: 'Genevieve von Petzinger (Atria Books)', note: 'Accessible exploration of geometric signs across Ice Age Europe.' }
      ],
      modules: [
        'The Dawn of Symbolism: Africa & Southeast Asia (100,000–40,000 BP)',
        'European Ice Age Sanctuaries: Chauvet, Lascaux & Portable Sculpture',
        'Global Rock Art Traditions: Sahara, Southern Africa & Australia',
        'Neolithic Art: Architecture, Figurines & Painted Pottery'
      ]
    },
    {
      id: 'lib_ah_355',
      code: 'ARTH 355',
      title: 'Indigenous American Art: North, Central & South America',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 4,
      description:
        'Survey the extraordinary visual traditions of Indigenous peoples across the Americas—from Woodlands earthworks, Pueblo pottery, and Northwest Coast formline to Mesoamerican codices, Andean textiles, and contemporary Native art.',
      syllabus: {
        summary:
          'Spanning millennia and two continents, this course approaches Indigenous American visual culture on its own aesthetic, philosophical, and material terms—rejecting colonial divisions between "art" and "craft." You will study Woodlands effigy mounds, Southwest Pueblo ceramics and Navajo weaving, Northwest Coast cedar carving and formline, Mesoamerican featherwork and codices, Andean textiles, and contemporary Indigenous artists.',
        academicBasis: 'Modeled on Smithsonian NMAI, University of New Mexico & Smarthistory Indigenous Americas',
        objectives: [
          'Analyze how Indigenous American aesthetics unite function, cosmology, kinship, and landscape across diverse media.',
          'Recognize regional visual languages including Northwest Coast formline, Southwest polychrome pottery, Plains quillwork/ledger art, and Andean weaving.',
          'Connect historical continuity and resilience to contemporary Indigenous artists working in painting, sculpture, and installation.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Woodlands Earthworks, Mississippian Shell & Plains Visual Traditions',
            focus:
              'Study Hopewell mica and copper regalia, Great Serpent Mound, Cahokia and Spiro engraved marine shell gorgets, and Plains hide painting, porcupine quillwork, beadwork, and 19th-century ledger drawings.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Art of Indigenous North America (Woodlands & Plains).', url: 'https://smarthistory.org/americas-before-1900/north-america/' },
              { type: 'Book', citation: 'Berlo, J. C. & Phillips, R. B. Native North American Art (2nd ed., Oxford History of Art), Ch. 3–4.', url: 'https://hdl.handle.net/1773/22854' },
              { type: 'Article', citation: 'Szabo, J. M. (2011). "Plains Indian Ledger Drawings: Visual History and Continuity."', url: 'https://doi.org/10.1080/2052546.1965.11908405' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Southwest Pueblo Pottery, Architecture & Diné (Navajo) Weaving',
            focus:
              'Examine Ancestral Puebloan masonry at Chaco Canyon and Mesa Verde, Mimbres black-on-white bowls, Maria Martinez’s San Ildefonso blackware revival, and the geometric mastery of Diné (Navajo) textiles.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Ancestral Puebloan Architecture, Mimbres Pottery & Maria Martinez.', url: 'https://smarthistory.org/americas-before-1900/north-america/' },
              { type: 'Book', citation: 'Brody, J. J. Mimbres Painted Pottery (Rev. ed., SAR Press), Ch. 1–3.', url: 'https://doi.org/10.2307/3335365' },
              { type: 'OER', citation: 'Smithsonian National Museum of the American Indian (NMAI) — Southwest Collections.', url: 'https://americanindian.si.edu/' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Northwest Coast Formline, Mesoamerican Codices & Andean Textiles',
            focus:
              'Master the grammar of Northwest Coast formline design (ovoids, U-forms, split representation) in cedar totem poles and Chilkat robes, alongside Mixtec/Aztec screenfold codices, featherwork, and Paracas/Inca Andean tapestries.',
            readings: [
              { type: 'Book', citation: 'Holm, B. Northwest Coast Indian Art: An Analysis of Form (50th Anniv. ed.), Ch. 1–2.', url: 'https://doi.org/10.1515/9780295999500' },
              { type: 'Book', citation: 'Stone, R. R. Art of the Andes: From Chavín to Inca (3rd ed., Thames & Hudson), Ch. 3 & 7.', url: 'https://doi.org/10.1080/21500894.2025.2451640' },
              { type: 'OER', citation: 'The Met Heilbrunn Timeline — Andean Textiles & Mesoamerican Codices.', url: 'https://www.metmuseum.org/toah/' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Contemporary Indigenous Art, Sovereignty & Museum Critique',
            focus:
              'Explore how 20th- and 21st-century Indigenous artists—including Jaune Quick-to-See Smith, Fritz Scholder, Kent Monkman, Wendy Red Star, Rebecca Belmore, and Jeffrey Gibson—reclaim visual sovereignty and reshape contemporary museums.',
            readings: [
              { type: 'Article', citation: 'Rickard, J. (2011). "Visualizing Sovereignty in the Time of Biometric Sensors." South Atlantic Quarterly 110(2): 465–486.', url: 'https://doi.org/10.1215/00382876-1162543' },
              { type: 'OER', citation: 'Smithsonian NMAI — Contemporary Native Art Exhibitions & Essays.', url: 'https://americanindian.si.edu/' },
              { type: 'Book', citation: 'Rushing, W. J. (ed.). Native American Art in the Twentieth Century.', url: 'https://openlibrary.org/works/OL17597290W' }
            ]
          }
        ],
        project:
          'Analyze one historical work and one contemporary Indigenous artwork from the same region (e.g., historic Pueblo pottery and a contemporary Southwest artist) to trace visual continuity and innovation.'
      },
      resources: [
        { title: 'Smarthistory — Indigenous Art of the Americas (Open Textbook)', url: 'https://smarthistory.org/americas-before-1900/', type: 'oer', note: 'Peer-reviewed essays and videos spanning North, Central, and South America', modules: [0, 1, 2, 3] },
        { title: 'Smithsonian National Museum of the American Indian (NMAI)', url: 'https://americanindian.si.edu/', type: 'other', note: 'Open digital collections, artist interviews, and Indigenous-authored essays', modules: [0, 1, 3] },
        { title: 'First American Art Magazine — Indigenous Art Criticism & Essays', url: 'https://firstamericanartmagazine.com/', type: 'article', note: 'Scholarly and critical writing on historic and contemporary Native American art', modules: [2, 3] },
        { title: 'How to do visual (formal) analysis in art history (Smarthistory)', url: 'https://www.youtube.com/watch?v=sM2MOyonDsY', type: 'video', note: 'Close visual analyses of Chilkat robes, Pueblo ceramics, and Jaune Quick-to-See Smith', modules: [1, 2, 3] }
      ],
      recommendedBooks: [
        { title: 'Native North American Art', author: 'Janet Catherine Berlo & Ruth B. Phillips (Oxford University Press)', note: 'Standard, deeply respectful university survey of Indigenous North American art.' },
        { title: 'Northwest Coast Indian Art: An Analysis of Form', author: 'Bill Holm (University of Washington Press)', note: 'Classic visual grammar of ovoids, U-forms, and formline composition.' }
      ],
      modules: [
        'Woodlands Earthworks, Mississippian Shell & Plains Visual Traditions',
        'Southwest Pueblo Pottery, Architecture & Diné (Navajo) Weaving',
        'Northwest Coast Formline, Mesoamerican Codices & Andean Textiles',
        'Contemporary Indigenous Art, Sovereignty & Museum Critique'
      ]
    },
    {
      id: 'lib_ah_360',
      code: 'ARTH 360',
      title: 'Early Medieval European Art: Migrations, Insular Manuscripts & Carolingians',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Dispel the myth of the "Dark Ages"—studying dazzling Migration-period garnet metalwork (Sutton Hoo), Insular illuminated manuscripts (Book of Kells), Viking woodcarving, and Carolingian revivals.',
      syllabus: {
        summary:
          'Covering c. 400–1000 CE, this course reveals the extraordinary artistic fusion of Germanic, Celtic, Roman, and Byzantine traditions in Early Medieval Europe. You will inspect the Anglo-Saxon royal ship burial at Sutton Hoo, the intricate interlace of the Lindisfarne Gospels and Book of Kells, Norse Oseberg and Urnes woodcarving, and Charlemagne’s imperial revival at Aachen.',
        academicBasis: 'Modeled on Oxford, Cambridge & Courtauld Early Medieval Art Curricula',
        objectives: [
          'Analyze portable luxury metalwork (cloisonné garnet, filigree, animal interlace) as expressions of aristocratic identity.',
          'Trace how Hiberno-Saxon (Insular) monastic scriptoria fused Celtic spirals, Germanic zoomorphic interlace, and Mediterranean book traditions.',
          'Evaluate how Carolingian and Ottonian rulers revived classical Roman forms to project Christian imperial authority.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Migration-Period Metalwork & the Sutton Hoo Ship Burial',
            focus:
              'Study Frankish, Ostrogothic, Visigothic, and Anglo-Saxon portable treasures—eagle fibulae, the Staffordshire Hoard, and the 7th-century Sutton Hoo helmet, purse lid, and gold-and-garnet shoulder clasps.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Early Medieval & Anglo-Saxon Art (Sutton Hoo Ship Burial).', url: 'https://smarthistory.org/medieval-europe-byzantium/early-medieval/' },
              { type: 'Book', citation: 'Nees, L. Early Medieval Art (Oxford History of Art), Ch. 5–6.', url: 'https://etheses.whiterose.ac.uk/id/eprint/14198/1/472896_Vol1.pdf' },
              { type: 'OER', citation: 'British Museum — Sutton Hoo & Staffordshire Hoard Curatorial Essays.', url: 'https://www.britishmuseum.org/collection/death-and-memory/anglo-saxon-ship-burial-sutton-hoo' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Insular Illuminated Manuscripts: Lindisfarne Gospels & Book of Kells',
            focus:
              'Peer into the monastic scriptoria of Iona, Lindisfarne, and Kells—examining vellum preparation, lapis and woad pigments, carpet pages, Chi-Rho monograms, and Irish high stone crosses.',
            readings: [
              { type: 'OER', citation: 'Trinity College Dublin Digital Collections — The Book of Kells Digitized Manuscript.', url: 'https://digitalcollections.tcd.ie/' },
              { type: 'Book', citation: 'Brown, M. P. The Lindisfarne Gospels and the Early Medieval World, Ch. 1 & 4.', url: 'https://doi.org/10.4324/9781315602301-3' },
              { type: 'Article', citation: 'Meehan, B. (2012). The Book of Kells (Thames & Hudson) — Visual & Iconographic Guide.', url: 'https://doi.org/10.1007/978-3-319-28099-8_2265-1' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Viking Age Art: Oseberg Ship, Runestones & Stave Churches',
            focus:
              'Trace the six classic Viking art styles (Oseberg, Borre, Jelling, Mammen, Ringerike, Urnes) across carved oak ship prows, Jelling runestones, silver arm-rings, and Norwegian stave church portals.',
            readings: [
              { type: 'Book', citation: 'Graham-Campbell, J. Viking Art (Thames & Hudson World of Art), Ch. 1–4.', url: 'https://doi.org/10.1163/9789004424593_010' },
              { type: 'Article', citation: 'Fuglesang, S. H. (1982). "Early Viking Art." Acta ad Archaeologiam et Artium Historiam Pertinentia.', url: 'https://doi.org/10.5617/acta.5787' },
              { type: 'OER', citation: 'Smarthistory — Viking Art & Urnes Stave Church Essays.', url: 'https://smarthistory.org/medieval-europe-byzantium/early-medieval/' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Carolingian & Ottonian Imperial Revivals: Aachen to Hildesheim',
            focus:
              'Examine Charlemagne’s Palatine Chapel at Aachen (modeled on San Vitale in Ravenna), the expressive line drawings of the Utrecht Psalter, and Ottonian monumental bronze doors at Hildesheim.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Carolingian & Ottonian Art (Palatine Chapel, Ebbo Gospels & Hildesheim Doors).', url: 'https://smarthistory.org/medieval-europe-byzantium/early-medieval/' },
              { type: 'Book', citation: 'Nees, L. Early Medieval Art, Ch. 9–11.', url: 'https://etheses.whiterose.ac.uk/id/eprint/14198/1/472896_Vol1.pdf' },
              { type: 'Book', citation: 'Stokstad, M. Medieval Art (2nd ed.), Ch. 4–5.', url: 'https://openlibrary.org/works/OL29921W' }
            ]
          }
        ],
        project:
          'Inspect a digitized carpet page or Chi-Rho page from the Book of Kells and map how Celtic spirals, Germanic animal interlace, and Christian iconography interlock.'
      },
      resources: [
        { title: 'Smarthistory — Early Medieval Europe (Open Textbook)', url: 'https://smarthistory.org/medieval-europe-byzantium/early-medieval/', type: 'oer', note: 'Open essays and videos on Sutton Hoo, Lindisfarne, Carolingian, and Ottonian art', modules: [0, 1, 2, 3] },
        { title: 'British Museum — Sutton Hoo Anglo-Saxon Ship Burial Portal', url: 'https://www.britishmuseum.org/collection/death-and-memory/anglo-saxon-ship-burial-sutton-hoo', type: 'other', note: 'High-resolution object essays and conservation stories from Mound 1', modules: [0] },
        { title: 'Trinity College Dublin — Digitized Book of Kells', url: 'https://digitalcollections.tcd.ie/', type: 'other', note: 'Zoomable manuscript folios from one of history’s greatest illuminated books', modules: [1] },
        { title: 'British Museum — Curator’s Corner: Anglo-Saxon & Viking Treasures (YouTube)', url: 'https://www.youtube.com/@britishmuseum', type: 'video', note: 'Curators examining garnet cloisonné, Viking silver, and medieval manuscripts', modules: [0, 2] }
      ],
      recommendedBooks: [
        { title: 'Early Medieval Art', author: 'Lawrence Nees (Oxford University Press)', note: 'Acclaimed, accessible college textbook covering 400–1000 CE.' },
        { title: 'Viking Art', author: 'James Graham-Campbell (Thames & Hudson)', note: 'Authoritative illustrated guide to Norse woodcarving, metalwork, and stone.' }
      ],
      modules: [
        'Migration-Period Metalwork & the Sutton Hoo Ship Burial',
        'Insular Illuminated Manuscripts: Lindisfarne Gospels & Book of Kells',
        'Viking Age Art: Oseberg Ship, Runestones & Stave Churches',
        'Carolingian & Ottonian Imperial Revivals: Aachen to Hildesheim'
      ]
    },
    {
      id: 'lib_ah_365',
      code: 'ARTH 365',
      title: 'Pre-Christian European Art: Megalithic, Celtic, Etruscan & Norse Worlds',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Explore the vibrant visual worlds of pre-Christian Europe—megalithic spiral carvings, Bronze Age sun-cult goldwork, Celtic La Tène metalwork, Etruscan painted tombs, and pagan Norse imagery.',
      syllabus: {
        summary:
          'Long before Christian iconography unified Europe, diverse indigenous European traditions developed breathtaking non-classical visual languages. This course traces Neolithic passage-tomb carvings (Newgrange, Gavrinis), Bronze Age gold sun disks and lur horns, swirling Iron Age Celtic La Tène torcs and mirrors (Battersea Shield, Gundestrup Cauldron), lively Etruscan funerary art, and pre-Christian Germanic/Norse mythological imagery.',
        academicBasis: 'Modeled on Oxford Celtic Art, British Museum Pre-Roman Europe & Etruscan Art Studies',
        objectives: [
          'Distinguish non-naturalistic abstract and zoomorphic aesthetics of Neolithic, Bronze Age, and Celtic Europe from Greco-Roman classicism.',
          'Analyze prestigious metalwork (gold torcs, bronze shields, silver cauldrons) as instruments of ritual offering and social power.',
          'Compare Etruscan funerary murals and pre-Christian Norse mythological carvings (picture stones, bracteates) as windows into ancient belief.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Megalithic Carvings & Bronze Age Solar Art',
            focus:
              'Study triple-spiral and lozenge carvings at Newgrange (Ireland) and Gavrinis (Brittany), alongside Nordic and Central European Bronze Age solar cosmology: the Trundholm Sun Chariot, gold "sun hats," and the Nebra Sky Disk.',
            readings: [
              { type: 'Book', citation: 'Twohig, E. S. The Megalithic Art of Western Europe (Oxford University Press), Ch. 1 & 7.', url: 'https://doi.org/10.2307/jj.26622555.7' },
              { type: 'Article', citation: 'Meller, H. (2010). "Nebra: Vom Logos zum Mythos" / Nebra Sky Disk Archaeological Syntheses.', url: 'https://doi.org/10.1553/archaeologia104s89' },
              { type: 'OER', citation: 'Smarthistory — Newgrange & Bronze Age European Art.', url: 'https://smarthistory.org/' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Celtic Art: Hallstatt Elegance to La Tène Swirling Abstraction',
            focus:
              'Explore the mathematical compass geometry and optical ambiguity ("hidden faces") of La Tène Celtic art across the Battersea Shield, Desborough Mirror, Snettisham gold torcs, and the enigmatic silver Gundestrup Cauldron.',
            readings: [
              { type: 'Book', citation: 'Farley, J. & Hunter, F. (eds.). Celts: Art and Identity (British Museum Press), Ch. 2–4.', url: 'https://doi.org/10.1017/s0068113x16000180' },
              { type: 'Book', citation: 'Megaw, R. & Megaw, V. Celtic Art: From Its Beginnings to the Book of Kells (Rev. ed.), Ch. 2–5.', url: 'https://doi.org/10.2307/300338' },
              { type: 'Article', citation: 'Garrow, D. & Gosden, C. (2012). Technologies of Enchantment? Exploring Celtic Art: 400 BC to AD 100.', url: 'https://doi.org/10.71936/knwt1330' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Etruscan Art: Painted Tombs, Terracotta Sarcophagi & Bronze Mirrors',
            focus:
              'Step inside pre-Roman Italy’s vibrant Etruscan civilization—examining the joyful banquets and dancers of Tarquinia’s painted tombs, the life-size Sarcophagus of the Spouses, the Chimera of Arezzo, and engraved bronze mirrors.',
            readings: [
              { type: 'OER', citation: 'Smarthistory — Etruscan Art (Tarquinia Tombs, Sarcophagus of the Spouses & Temple of Minerva).', url: 'https://smarthistory.org/ancient-mediterranean/etruscan/' },
              { type: 'Book', citation: 'Haynes, S. Etruscan Civilization: A Cultural History, Ch. 3–4.', url: 'https://hdl.handle.net/11590/151412' },
              { type: 'OER', citation: 'The Met Heilbrunn Timeline — Etruscan Art & Funerary Culture.', url: 'https://www.metmuseum.org/toah/' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Pre-Christian Germanic, Pictish & Norse Mythological Imagery',
            focus:
              'Investigate Migration-period gold bracteates (Odinic charms), Gotlandic picture stones depicting Valhalla and Sleipnir, Scottish Pictish symbol stones, and how pagan visual motifs persisted into early medieval Christian art.',
            readings: [
              { type: 'Book', citation: 'Price, N. Children of Ash and Elm: A History of the Vikings, Ch. 2–3 ("Mythic Worlds").', url: 'https://doi.org/10.1126/science.abb3580' },
              { type: 'Article', citation: 'Andrén, A. (1993). "Doors to Other Worlds: Scandinavian Death Rituals in Gotlandic Perspectives." Journal of European Archaeology 1(1): 33–56.', url: 'https://doi.org/10.1179/096576693800731154' },
              { type: 'Book', citation: 'Henderson, G. & Henderson, I. The Art of the Picts: Sculpture and Metalwork in Early Medieval Scotland.', url: 'https://doi.org/10.3202/caa.reviews.2007.14' }
            ]
          }
        ],
        project:
          'Compare how two pre-Christian European traditions (e.g., La Tène Celtic mirrors vs. Etruscan bronze mirrors, or Gotland picture stones vs. Pictish symbol stones) communicate myth and status without classical naturalism.'
      },
      resources: [
        { title: 'Smarthistory — Etruscan & Pre-Roman European Art (Open Textbook)', url: 'https://smarthistory.org/ancient-mediterranean/etruscan/', type: 'oer', note: 'Open-access visual walkthroughs of Etruscan tombs, Newgrange, and Iron Age treasures', modules: [0, 2] },
        { title: 'British Museum — Celts: Art and Identity & Iron Age Collections', url: 'https://www.britishmuseum.org/collection', type: 'other', note: 'Explore the Battersea Shield, Snettisham torcs, and Bronze Age goldwork', modules: [0, 1] },
        { title: 'National Museum of Denmark — Trundholm Sun Chariot & Gundestrup Cauldron', url: 'https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/', type: 'article', note: 'Curatorial essays on Bronze Age solar cosmology, Celtic cauldrons, and Norse prehistory', modules: [0, 1, 3] },
        { title: 'British Museum — Celtic & Prehistoric Europe Talks (YouTube)', url: 'https://www.youtube.com/@britishmuseum', type: 'video', note: 'Curator close-ups of Celtic compass geometry and Iron Age goldsmithing', modules: [1, 3] }
      ],
      recommendedBooks: [
        { title: 'Celts: Art and Identity', author: 'Julia Farley & Fraser Hunter, eds. (British Museum Press)', note: 'Sumptuously illustrated modern reassessment of Celtic art.' },
        { title: 'Etruscan Civilization: A Cultural History', author: 'Sybille Haynes (Getty Publications)', note: 'Engaging scholarly overview of Etruscan tombs, bronzes, and daily life.' }
      ],
      modules: [
        'Megalithic Carvings & Bronze Age Solar Art',
        'Celtic Art: Hallstatt Elegance to La Tène Swirling Abstraction',
        'Etruscan Art: Painted Tombs, Terracotta Sarcophagi & Bronze Mirrors',
        'Pre-Christian Germanic, Pictish & Norse Mythological Imagery'
      ]
    }
  ];

  ahPath.classes.push(...extraArtClasses);
})(window);
