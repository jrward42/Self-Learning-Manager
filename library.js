/* ==========================================================================
   Curio — Curated Curriculum Library (Inspired by Top University Programs)
   ========================================================================== */

(function (global) {
  'use strict';

  const LIBRARY_PATHS = [
    {
      id: 'lib_archeology',
      title: 'Archeology',
      degreeType: 'Self-Designed B.A.',
      icon: '🏺',
      color: 'terracotta',
      inspiredBy:
        'Inspired by undergraduate curricula at Oxford, Cambridge, Harvard, MIT, Stanford, UC Berkeley, CSU San Marcos & University of Tennessee',
      description:
        'Trace the human story through material culture—from Paleolithic toolmakers and European prehistory to modern excavation methods, bioarcheology, forensic taphonomy, and heritage ethics.',
      classes: [
        // ---- REQUIRED CLASSES (Foundations, Core, Capstone) ----
        {
          id: 'lib_arch_101',
          code: 'ARCH 101',
          title: 'Introduction to Archeology & World Prehistory',
          tier: 'Foundations',
          requirement: 'Required',
          credits: 4,
          description:
            'A sweeping survey of human prehistory from the origins of hominins and the Neolithic Revolution to the rise of the first cities and states.',
          syllabus: {
            summary:
              'This foundational 12-week course introduces how archeologists read material culture, stratigraphy, and landscape context to reconstruct 3 million years of human history. Moving from early hominin stone industries and Paleolithic dispersals through the independent origins of agriculture and the emergence of complex states in Mesopotamia, Egypt, the Indus Valley, and Mesoamerica, the course pairs open-access textbooks with MIT lecture materials and peer-reviewed syntheses.',
            academicBasis: 'Modeled on MIT 3.986 (The Human Past), Cambridge Part I World Archaeology & ASCCC OER',
            objectives: [
              'Explain how archeologists reconstruct human behavior from material culture and site context.',
              'Trace major global transitions: hominin toolmaking, domestication of plants/animals, and early urbanism.',
              'Compare state formation across Mesopotamia, Egypt, the Indus Valley, China, and Mesoamerica.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'What Is Archeology? Material Culture, Context & Site Formation',
                focus:
                  'Distinguish artifacts, ecofacts, and features; examine primary vs. secondary context, taphonomy, and environmental preservation bias (arid deserts, waterlogged bogs, and volcanic ash) that govern what survives in the archaeological record.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Human Origins & the Paleolithic World',
                focus:
                  'Trace Lomekwian, Oldowan, Acheulean, and Levallois stone tool technologies alongside cognitive shifts, control of fire, Upper Paleolithic symbolic art, and human migrations into Eurasia, Australia, and the Americas.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'The Neolithic Transition: Agriculture, Sedentism & Domestication',
                focus:
                  'Investigate why foraging groups independently domesticated plants and animals across Southwest Asia, East Asia, Mesoamerica, and the Andes, studying key early villages such as Göbekli Tepe and Çatalhöyük.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Early Complex Societies: Mesopotamia, Egypt, Indus & Mesoamerica',
                focus:
                  'Compare how monumental architecture, craft specialization, long-distance trade networks, writing systems, and political hierarchies emerged across the world’s earliest urban civilizations.'
              }
            ],
            project:
              'Choose one prehistoric site (e.g., Çatalhöyük, Mohenjo-daro, or Cahokia) and write a 1-page "Artifact Biographies" brief explaining what 3 objects reveal about daily life.'
          },
          resources: [
            { title: 'Digging into Archaeology: A Brief OER Introduction (Paskey & Cisneros — LibreTexts)', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)', type: 'oer', note: 'Primary open-source college textbook with hands-on activities and case studies', modules: [0, 1, 2, 3] },
            { title: 'MIT OCW 3.986: The Human Past — Introduction to Archaeology', url: 'https://ocw.mit.edu/courses/3-986-the-human-past-introduction-to-archaeology-fall-2006/', type: 'course', note: 'Full MIT syllabus, lecture notes, and artifact lab exercises', modules: [0, 2, 3] },
            { title: 'PLOS ONE: Open-Access World Prehistory & Archaeology Research Articles', url: 'https://journals.plos.org/plosone/browse/archaeology', type: 'journal', note: 'Peer-reviewed open-access papers on early tools, domestication, and ancient cities', modules: [1, 2, 3] },
            { title: 'Smithsonian National Museum of Natural History: Human Origins', url: 'https://humanorigins.si.edu/', type: 'article', note: 'Interactive timeline of hominin fossils and stone tools', modules: [1] },
            { title: 'Penn Museum Lectures on YouTube', url: 'https://www.youtube.com/@PennMuseum', type: 'video', note: 'Archaeology in Action & Artifacts in Action lecture series', modules: [2, 3] }
          ],
          recommendedBooks: [
            { title: 'The Human Past: World Prehistory and the Development of Human Societies', author: 'Chris Scarre, ed. (Thames & Hudson)', note: 'Standard university world-prehistory textbook with global chapter authors.' },
            { title: 'The Dawn of Everything: A New History of Humanity', author: 'David Graeber & David Wengrow (Farrar, Straus and Giroux)', note: 'Provocative reassessment of early cities, inequality, and prehistoric politics.' }
          ],
          modules: [
            'What Is Archeology? Material Culture, Context & Site Formation',
            'Human Origins & the Paleolithic World',
            'The Neolithic Transition: Agriculture, Sedentism & Domestication',
            'Early Complex Societies: Mesopotamia, Egypt, Indus & Mesoamerica'
          ]
        },
        {
          id: 'lib_arch_102',
          code: 'ARCH 102',
          title: 'Archeological Field Methods & Stratigraphy',
          tier: 'Foundations',
          requirement: 'Required',
          credits: 4,
          description:
            'How archeologists find, map, excavate, and record sites—covering survey design, Harris matrices, relative vs. absolute dating, and laboratory cataloging.',
          syllabus: {
            summary:
              'Designed around undergraduate field-school fundamentals at Oxford and AIA professional standards, this class demystifies how archeologists locate buried sites, plan excavations, read soil layers, and date finds. You will master non-invasive remote sensing (LiDAR, magnetometry, GPR), stratigraphic Harris Matrices, radiocarbon calibration, and ethical lab documentation.',
            academicBasis: 'Modeled on Oxford Prelim Practical Archaeology, Renfrew & Bahn & AIA Fieldwork Standards',
            objectives: [
              'Design a non-invasive site survey using pedestrian sampling, geophysics, and LiDAR.',
              'Interpret stratigraphic sections and construct a Harris Matrix sequence.',
              'Select appropriate relative and chronometric dating methods (radiocarbon, dendrochronology, OSL).'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Reconnaissance, Remote Sensing, LiDAR & Surface Survey',
                focus:
                  'Compare probabilistic vs. judgmental pedestrian survey designs, aerial cropmarks, airborne LiDAR under forest canopies, and subsurface geophysical prospecting (magnetometry, resistivity, and GPR).'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Principles of Stratigraphy & the Harris Matrix',
                focus:
                  'Apply the Law of Superposition, Law of Original Horizontality, and stratigraphic interfaces (cuts, fills, walls) to translate complex trench profiles into clear Harris Matrix chronologies.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Dating the Past: Radiocarbon, Dendrochronology & Seriation',
                focus:
                  'Distinguish relative dating (stylistic and frequency seriation) from absolute chronometric techniques including AMS radiocarbon dating (IntCal calibration curves), tree-ring dating, potassium-argon, and OSL.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Artifact Recording, Conservation & Field Notebooks',
                focus:
                  'Follow artifacts from trench to laboratory: single-context recording sheets, measured plan/section drawings, wet-sieving and flotation for botanicals, conservation stabilization, and archival cataloging.'
              }
            ],
            project:
              'Draw a mock Harris Matrix for a 6-layer urban trench (topsoil, modern pit, medieval wall, Roman floor, hearth, natural clay) and explain the sequence.'
          },
          resources: [
            { title: 'Digging into Archaeology (OER Textbook — Survey, Excavation & Dating Chapters)', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)', type: 'oer', note: 'Open-access chapters with stratigraphy exercises and dating labs', modules: [0, 1, 2, 3] },
            { title: 'Advances in Archaeological Practice — Open Access Field Methods Articles (Cambridge)', url: 'https://www.cambridge.org/core/journals/advances-in-archaeological-practice/open-access', type: 'journal', note: 'Peer-reviewed open-access papers on LiDAR, geophysical survey, and digital field recording', modules: [0, 3] },
            { title: 'Archaeological Institute of America (AIA): Fieldwork & Standards', url: 'https://www.archaeological.org/programs/professionals/fieldwork/', type: 'article', note: 'Field school guides, excavation standards, and glossaries', modules: [0, 3] },
            { title: 'Time Team Official — Excavation Documentaries (YouTube)', url: 'https://www.youtube.com/@TimeTeamOfficial', type: 'video', note: 'Real-world geophysics, trenching, and stratigraphy in action', modules: [0, 1, 2] }
          ],
          recommendedBooks: [
            { title: 'Archaeology: Theories, Methods, and Practice', author: 'Colin Renfrew & Paul Bahn (Thames & Hudson)', note: 'The gold-standard university reference textbook on field & lab methods.' },
            { title: 'Principles of Archaeological Stratigraphy', author: 'Edward C. Harris (Academic Press)', note: 'Foundational handbook introducing the Harris Matrix method.' }
          ],
          modules: [
            'Reconnaissance, Remote Sensing, LiDAR & Surface Survey',
            'Principles of Stratigraphy & the Harris Matrix',
            'Dating the Past: Radiocarbon, Dendrochronology & Stratigraphic Seriation',
            'Artifact Recording, Conservation & Field Notebooks'
          ]
        },
        {
          id: 'lib_arch_201',
          code: 'ARCH 201',
          title: 'Archeological Theory: From Antiquarianism to Post-Processualism',
          tier: 'Core',
          requirement: 'Required',
          credits: 3,
          description:
            'Explore how archeologists interpret evidence—tracing culture-historical, processual ("New Archeology"), post-processual, and indigenous frameworks.',
          syllabus: {
            summary:
              'Every excavation is guided by ideas about how human societies work. Modeled on Cambridge and UC Berkeley theory seminars, this course traces how archeological thought evolved from 19th-century antiquarian collecting and culture-historical typologies to Lewis Binford’s scientific processualism, Ian Hodder’s post-processual hermeneutics, and contemporary Indigenous and relational frameworks.',
            academicBasis: 'Modeled on Cambridge Archaeological Thought, UC Berkeley ANTHRO 136 & Matthew Johnson',
            objectives: [
              'Trace how intellectual movements shaped the questions archeologists ask of the past.',
              'Contrast Lewis Binford’s processual scientific approach with Ian Hodder’s post-processual hermeneutics.',
              'Evaluate how feminist, phenomenological, and Indigenous archeologies broaden interpretation.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Antiquarianism & Culture-Historical Archeology',
                focus:
                  'Trace Christian Jürgensen Thomsen’s Three-Age System (Stone, Bronze, Iron), Oscar Montelius’s typology, and V. Gordon Childe’s concept of archeological cultures, diffusion, and migration.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Processual Archeology: Systems, Ecology & Hypothesis Testing',
                focus:
                  'Examine the 1960s "New Archaeology" led by Lewis Binford and David Clarke: positivist hypothesis testing, cultural ecology, systems theory, ethnoarcheology, and middle-range theory.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Post-Processual Critiques: Agency, Symbolism & Identity',
                focus:
                  'Explore Ian Hodder’s contextual archeology, Pierre Bourdieu’s practice theory, feminist and gender critiques of male-centered narratives, and landscape phenomenology.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Contemporary & Community-Led Archeological Frameworks',
                focus:
                  'Engage with 21st-century theory: Indigenous archeology, decolonizing methodologies, Ian Hodder’s entanglement theory, symmetrical archeology, and integrating ancient DNA with social theory.'
              }
            ],
            project:
              'Pick one famous monument (e.g., Stonehenge) and write 3 short paragraphs interpreting it through Culture-Historical, Processual, and Post-Processual lenses.'
          },
          resources: [
            { title: 'Perspectives: An Open Invitation to Cultural Anthropology (AAA OER — Theory & Culture)', url: 'https://perspectives.americananthro.org/', type: 'oer', note: 'Open-access anthropological theory foundation paralleling archeological thought', modules: [0, 1, 3] },
            { title: 'Open Archaeology (De Gruyter) — Open Access Theory & Method Articles', url: 'https://www.degruyter.com/journal/key/opar/html', type: 'journal', note: 'Peer-reviewed open-access debates on agency, ontology, and post-processualism', modules: [1, 2, 3] },
            { title: 'SAPIENS Magazine: Archaeology Theory & Public Debates', url: 'https://www.sapiens.org/category/archaeology/', type: 'article', note: 'Anthropologists and archeologists writing on modern theory & decolonization', modules: [2, 3] },
            { title: 'Institute for the Study of Ancient Cultures (ISAC) Lectures (YouTube)', url: 'https://www.youtube.com/@ISAC_UChicago', type: 'video', note: 'University of Chicago scholarly talks on interpretation and theory', modules: [0, 2] }
          ],
          recommendedBooks: [
            { title: 'Archaeological Theory: An Introduction', author: 'Matthew Johnson (Wiley-Blackwell)', note: 'Witty, widely assigned undergraduate guide to archeological theory.' },
            { title: 'A History of Archaeological Thought', author: 'Bruce G. Trigger (Cambridge University Press)', note: 'Definitive intellectual history of the discipline.' }
          ],
          modules: [
            'Antiquarianism & Culture-Historical Archeology',
            'Processual Archeology: Systems, Ecology & Scientific Hypothesis Testing',
            'Post-Processual Critiques: Agency, Symbolism & Identity',
            'Contemporary & Community-Led Archeological Frameworks'
          ]
        },
        {
          id: 'lib_arch_210',
          code: 'ARCH 210',
          title: 'Archeological Science & Material Analysis',
          tier: 'Core',
          requirement: 'Required',
          credits: 4,
          description:
            'Apply chemistry, biology, and geology to artifacts—studying ceramic petrography, ancient metallurgy, lithic analysis, and isotopic diet reconstruction.',
          syllabus: {
            summary:
              'Bridging materials science and archaeology (modeled on MIT 3.094 and Oxford Archaeological Science), this course examines how ancient craftspeople transformed stone, clay, and ore—and how modern laboratory instruments (XRF, microscopy, stable isotopes, and paleogenomics) unlock hidden biographies of trade, diet, and mobility.',
            academicBasis: 'Modeled on MIT 3.094 (Materials in Human Experience) & Oxford Archaeological Science',
            objectives: [
              'Understand chaîne opératoire (operational sequences) in stone, clay, and metal production.',
              'Interpret laboratory techniques including XRF, thin-section petrography, and stable isotope ratios.',
              'Assess how ancient DNA (aDNA) and organic residue analysis reshape understandings of migration and diet.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Lithic Technology & Stone Tool Manufacture',
                focus:
                  'Study conchoidal fracture mechanics, core-reduction sequences, pressure flaking, obsidian geochemical sourcing (pXRF), and microscopic use-wear polishes on flint and chert edges.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Ceramic Analysis: Clay, Temper, Firing & Trade Networks',
                focus:
                  'Analyze vessel forming (coiling, wheel-throwing), mineral tempers via thin-section petrography, kiln firing atmospheres, and absorbed lipid residue analysis (ancient milk, wine, and oils).'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Ancient Metallurgy & Archeometallurgical Slag',
                focus:
                  'Follow the pyrotechnology of native copper hammering, crucible smelting, tin-bronze alloying, iron bloomeries, and reading slag microstructures to reconstruct ancient furnaces.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Stable Isotopes, Ancient DNA (aDNA) & Biomolecular Archeology',
                focus:
                  'Interpret carbon (δ¹³C) and nitrogen (δ¹⁵N) isotopes for paleodiet, strontium (⁸⁷Sr/⁸⁶Sr) and oxygen isotopes for childhood mobility, ancient proteomics, and ethical aDNA sampling.'
              }
            ],
            project:
              'Trace the chaîne opératoire of one ancient craft (e.g., Bronze Age sword casting or Greek black-figure pottery) from raw ore/clay to finished object.'
          },
          resources: [
            { title: 'MIT OCW 3.094: Materials in Human Experience (Prof. Heather Lechtman)', url: 'https://ocw.mit.edu/courses/3-094-materials-in-human-experience-spring-2004/', type: 'course', note: 'Open MIT course bridging materials science and ancient craft technology', modules: [1, 2] },
            { title: 'Explorations OER (AAA) — Isotopes, Genetics & Biomolecular Foundations', url: 'https://explorations.americananthro.org/', type: 'oer', note: 'Open-access textbook explanations of isotopes and ancient DNA methods', modules: [0, 3] },
            { title: 'STAR: Science & Technology of Archaeological Research (Open Access Journal)', url: 'https://www.tandfonline.com/journals/ysta20', type: 'journal', note: 'Peer-reviewed open-access papers on archaeometry, ceramics, metallurgy, and isotopes', modules: [0, 1, 2, 3] },
            { title: 'British Museum — Curator’s Corner (YouTube)', url: 'https://www.youtube.com/@britishmuseum', type: 'video', note: 'Close-up scientific and conservation studies of ancient materials', modules: [1, 2, 3] }
          ],
          recommendedBooks: [
            { title: 'Archaeological Chemistry', author: 'A. Mark Pollard & Carl Heron (Royal Society of Chemistry)', note: 'Clear scientific introduction to obsidian sourcing, ceramics, metals, and isotopes.' },
            { title: 'Pottery in Archaeology', author: 'Clive Orton & Michael Hughes (Cambridge University Press)', note: 'Classic manual on ceramic classification, petrography, and quantification.' }
          ],
          modules: [
            'Lithic Technology & Stone Tool Manufacture',
            'Ceramic Analysis: Clay, Temper, Firing & Trade Networks',
            'Ancient Metallurgy & Archeometallurgical Slag',
            'Stable Isotopes, Ancient DNA (aDNA) & Residue Analysis'
          ]
        },
        {
          id: 'lib_arch_220',
          code: 'ARCH 220',
          title: 'Cultural Heritage, Museum Ethics & Repatriation',
          tier: 'Core',
          requirement: 'Required',
          credits: 3,
          description:
            'Examine who owns the past, international antiquities law, museum curation, NAGPRA, looting prevention, and digital preservation of endangered sites.',
          syllabus: {
            summary:
              'Archeology is never purely about the past—it unfolds in living legal, political, and moral worlds. Drawing on Harvard, Penn Cultural Heritage Center, NPS NAGPRA, and UNESCO frameworks, this course investigates colonial museum histories, repatriation law, illicit antiquities trafficking, and how community co-curation and open digital heritage are reshaping the field.',
            academicBasis: 'Modeled on Harvard Heritage Studies, Penn Cultural Heritage Center & UNESCO/NPS Frameworks',
            objectives: [
              'Analyze the colonial history of encyclopedic museums and contemporary repatriation debates.',
              'Understand key legal instruments: NAGPRA (1990) and the UNESCO 1970 Convention.',
              'Evaluate ethical stewardship, provenance research, and collaborative public archeology.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'History of Museums, Collecting & Colonial Legacies',
                focus:
                  'Trace the evolution from Renaissance cabinets of curiosity to imperial museums, examining landmark restitution debates including the Parthenon Marbles, Benin Bronzes, and Rosetta Stone.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Heritage Law, UNESCO Conventions & NAGPRA',
                focus:
                  'Examine the legal mechanics of NAGPRA (1990 and updated 2024 regulations), tribal consultation, cultural affiliation, and the UNESCO 1970 Convention on illicit cultural property.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Illicit Antiquities Markets & Site Protection',
                focus:
                  'Analyze how clandestine looting severs artifacts from stratigraphic context, how provenance due diligence works in auction houses, and how heritage is protected during armed conflicts.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Public Archeology, Digital Twin Archives & Ethical Storytelling',
                focus:
                  'Explore community-led co-curation, open digital repatriation (3D archives), museum accessibility, and countering pseudoarcheology in popular media.'
              }
            ],
            project:
              'Write a balanced case brief on one high-profile repatriation debate, outlining the historical provenance, legal framework, and ethical arguments.'
          },
          resources: [
            { title: 'Digging into Archaeology (OER — Archaeological Ethics & Heritage Law)', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)', type: 'oer', note: 'Open-access chapters on ethical stewardship, looting, and repatriation', modules: [0, 1, 3] },
            { title: 'National Park Service: Native American Graves Protection & Repatriation Act (NAGPRA)', url: 'https://www.nps.gov/subjects/nagpra/index.htm', type: 'article', note: 'Official US law overview, 2024 regulations, and repatriation resources', modules: [1] },
            { title: 'UNESCO 1970 Convention on Fighting Illicit Trafficking of Cultural Property', url: 'https://www.unesco.org/en/fight-illicit-trafficking/about', type: 'article', note: 'International treaty framework for protecting antiquities', modules: [1, 2] },
            { title: 'Journal of Community Archaeology & Heritage (Open Access Articles)', url: 'https://www.tandfonline.com/journals/ycah20', type: 'journal', note: 'Peer-reviewed studies on public engagement, repatriation, and co-curation', modules: [0, 3] },
            { title: 'How to do visual (formal) analysis in art history (Smarthistory)', url: 'https://www.youtube.com/watch?v=sM2MOyonDsY', type: 'video', note: 'Scholarly dialogues on museum ethics, looting, and repatriation', modules: [0, 2, 3] }
          ],
          recommendedBooks: [
            { title: 'Who Owns Antiquity? Museums and the Battle over Our Ancient Heritage', author: 'James Cuno (Princeton University Press)', note: 'Influential argument for encyclopedic museums that sparked global debate.' },
            { title: 'The Brutish Museums: The Benin Bronzes, Colonial Violence and Cultural Restitution', author: 'Dan Hicks (Pluto Press)', note: 'Acclaimed Oxford curator’s case for restitution and museum reckoning.' }
          ],
          modules: [
            'History of Museums, Collecting & Colonial Legacies',
            'Heritage Law, UNESCO Conventions & NAGPRA',
            'Illicit Antiquities Markets & Site Protection',
            'Public Archeology, Digital Twin Archives & Ethical Storytelling'
          ]
        },
        {
          id: 'lib_arch_401',
          code: 'ARCH 401',
          title: 'Senior Capstone: Site Case Study & Synthesis',
          tier: 'Capstone',
          requirement: 'Required',
          credits: 4,
          description:
            'Synthesize method, theory, and regional knowledge by producing an independent dossier on a chosen archeological site, artifact assemblage, or debate.',
          syllabus: {
            summary:
              'Your culminating capstone brings together field methods, theory, material science, and regional knowledge in an independent research project. Using open-access excavation archives (such as Open Context and Çatalhöyük) and peer-reviewed journals, you will formulate a focused question, analyze real stratigraphic and material datasets, and author a polished Site Dossier or digital exhibition guide.',
            academicBasis: 'Modeled on Senior Honours Dissertations in Archaeology (Oxford, Cambridge & Harvard)',
            objectives: [
              'Formulate an original, evidence-driven archeological research question.',
              'Synthesize primary excavation reports, open datasets, and peer-reviewed literature.',
              'Communicate findings clearly through a structured site dossier or public-facing exhibition guide.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–4',
                topic: 'Selecting a Site or Research Question & Literature Review',
                focus:
                  'Define a compelling, answerable research question, locate open-access primary excavation reports and datasets, and build an annotated bibliography contrasting at least two scholarly viewpoints.'
              },
              {
                weeks: 'Weeks 5–8',
                topic: 'Stratigraphic & Material Evidence Synthesis',
                focus:
                  'Integrate radiocarbon chronologies, architectural plans, artifact/faunal assemblages, and theoretical interpretation into a coherent evidence-based argument.'
              },
              {
                weeks: 'Weeks 9–12',
                topic: 'Writing the Site Report or Visual Exhibition Guide',
                focus:
                  'Draft, revise, and illustrate your capstone dossier with chronology tables, artifact spotlights, ethical reflections, and a clean bibliography.'
              }
            ],
            project:
              'Produce a complete 4–6 page Independent Site Dossier (or digital mini-exhibition) with bibliography, chronology table, and 3 key artifact analyses.'
          },
          resources: [
            { title: 'Open Context — Open-Access Archaeological Research Data', url: 'https://opencontext.org/', type: 'other', note: 'Explore real published excavation datasets and artifact catalogs for your capstone', modules: [0, 1] },
            { title: 'Antiquity & Open Archaeology — Open-Access Synthesis Journals', url: 'https://www.cambridge.org/core/journals/antiquity/open-access', type: 'journal', note: 'Model peer-reviewed site syntheses and research articles', modules: [0, 1, 2] },
            { title: 'Archaeology Magazine (AIA)', url: 'https://www.archaeology.org/', type: 'article', note: 'Current excavation reports and accessible public science writing', modules: [0, 2] },
            { title: 'Marine Archaeology: Mapping and Evaluating Archaeological Resources | Lauren Shultz (Geosyntec Consultants)', url: 'https://www.youtube.com/watch?v=ZH4Q3aPh0d4', type: 'video', note: 'Recorded field reports and keynote syntheses by leading researchers', modules: [1, 2] }
          ],
          recommendedBooks: [
            { title: 'Writing Archaeology: Telling Stories About the Past', author: 'Brian Fagan (Routledge)', note: 'Practical guide to clear, vivid archeological writing for scholars and public audiences.' }
          ],
          modules: [
            'Selecting a Site or Research Question & Literature Review',
            'Stratigraphic & Material Evidence Synthesis',
            'Writing the Site Report or Visual Exhibition Guide'
          ]
        },

        // ---- ELECTIVES ----
        {
          id: 'lib_arch_305',
          code: 'ARCH 305',
          title: 'Archeology of Ancient Egypt & Nubia',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Investigate Predynastic Nile communities, pyramid complexes, royal and non-royal tombs, Amarna urbanism, and the kingdoms of Kush and Meroë.',
          syllabus: {
            summary:
              'Spanning 3,500 years of Nile Valley civilization, this elective integrates Harvard’s Digital Giza archives with Oxford and Penn Museum Egyptology. You will trace how Nile ecology fostered Predynastic unification, study Old Kingdom pyramid towns and New Kingdom workers’ villages (Deir el-Medina), and examine the powerful Nubian kingdoms of Kerma, Napata, and Meroë.',
            academicBasis: 'Modeled on HarvardX Pyramids of Giza, Oxford Egyptology & Penn Museum Nile Valley Studies',
            objectives: [
              'Connect Nile inundation ecology to Predynastic unification and pharaonic statecraft.',
              'Analyze monumental mortuary architecture alongside non-royal workers’ settlements like Deir el-Medina.',
              'Examine cultural exchange, rivalry, and sovereignty in Ancient Nubia (Kerma, Napata, Meroë).'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Nile Ecology & Predynastic State Formation',
                focus:
                  'Investigate Naqada pottery chronologies, Hierakonpolis, the royal cemeteries of Abydos (Tomb U-j), the Narmer Palette, and the earliest evidence for Egyptian hieroglyphs.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Old Kingdom Monumentality: Giza, Saqqara & Workforce Villages',
                focus:
                  'Follow the evolution from Djoser’s Step Pyramid to Giza’s Great Pyramid, examining Mark Lehner’s excavations of the Heit el-Ghurab workers’ town, bakeries, and quarry logistics.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'New Kingdom Temples, Amarna & Deir el-Medina',
                focus:
                  'Explore Karnak, the Valley of the Kings, Akhenaten’s short-lived capital at Amarna, and thousands of limestone ostraca recording daily disputes, medical recipes, and strikes at Deir el-Medina.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Nubia, Kerma & the Kushite Dynasty',
                focus:
                  'Decenter the Nile narrative by examining the monumental mudbrick deffufas of Kerma, Nubian 25th Dynasty pharaohs who ruled all of Egypt, and the iron-working royal city of Meroë.'
              }
            ],
            project:
              'Explore a mastaba tomb in Harvard’s Digital Giza archive and write a brief architectural & iconographic tour.'
          },
          resources: [
            { title: 'Digital Giza — The Giza Project at Harvard University', url: 'https://giza.fas.harvard.edu/', type: 'other', note: 'Massive interactive archive of Giza excavations, 3D tours, and photos', modules: [1] },
            { title: 'HarvardX: Pyramids of Giza — Ancient Egyptian Art & Archaeology (edX)', url: 'https://pll.harvard.edu/course/pyramids-giza-ancient-egyptian-art-and-archaeology', type: 'course', note: 'Free-to-audit Harvard course by Prof. Peter Der Manuelian', modules: [0, 1] },
            { title: 'UCLA Encyclopedia of Egyptology (Open Access Academic Articles)', url: 'https://escholarship.org/uc/nelc_uee', type: 'journal', note: 'Peer-reviewed open-access scholarly articles on Egyptian and Nubian archaeology', modules: [0, 2, 3] },
            { title: 'Smarthistory: Ancient Egypt Essays & Videos', url: 'https://smarthistory.org/ancient-mediterranean/ancient-egypt-2/', type: 'video', note: 'Guided visual walkthroughs of Egyptian temples, tombs, and Nubian monuments', modules: [2, 3] }
          ],
          recommendedBooks: [
            { title: 'The Oxford History of Ancient Egypt', author: 'Ian Shaw, ed. (Oxford University Press)', note: 'Standard scholarly overview of Egyptian and Nubian chronology.' },
            { title: 'Ancient Egypt: Anatomy of a Civilization', author: 'Barry J. Kemp (Routledge)', note: 'Masterful archaeological analysis of Egyptian cities, ideology, and economy.' }
          ],
          modules: [
            'Nile Ecology & Predynastic State Formation',
            'Old Kingdom Monumentality: Giza, Saqqara & Workforce Villages',
            'New Kingdom Temples, Amarna & Deir el-Medina',
            'Nubia, Kerma & the Kushite Dynasty'
          ]
        },
        {
          id: 'lib_arch_312',
          code: 'ARCH 312',
          title: 'Classical Mediterranean: Aegean, Greece & Rome',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Explore Minoan palaces, Mycenaean citadels, Greek sanctuaries and poleis, Pompeii’s preserved urban fabric, and Roman provincial infrastructure.',
          syllabus: {
            summary:
              'Combining Open Yale’s renowned Roman Architecture lectures with MIT’s The Ancient City, this course explores the material worlds of the Bronze Age Aegean, Classical Greece, and the Roman Empire. You will read urban plans, pottery chronologies, sacred sanctuaries, Roman concrete engineering, and the remarkably preserved households of Pompeii and Herculaneum.',
            academicBasis: 'Modeled on Open Yale HSAR 252 (Roman Architecture) & MIT 21H.405J (The Ancient City)',
            objectives: [
              'Trace Aegean Bronze Age palace economies and the Late Bronze Age Collapse.',
              'Analyze Greek civic, sacred, and domestic spaces (agora, sanctuary, theater, pottery workshops).',
              'Explain how Roman concrete, aqueducts, and urban planning transformed Mediterranean cities.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Bronze Age Aegean: Knossos, Mycenae & the Late Bronze Age Collapse',
                focus:
                  'Compare Minoan palace complexes and marine frescoes with fortified Mycenaean citadels, shaft graves, Linear B administrative tablets, and the interconnected Late Bronze Age Collapse.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Greek Sanctuaries, Pottery Styles & Urban Planning',
                focus:
                  'Explore Panhellenic sanctuaries (Delphi, Olympia), the Athenian Agora and Acropolis, Geometric to Red-Figure Attic pottery chronologies, and Greek colonial grid cities.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Roman Architecture, Engineering & Provincial Frontiers',
                focus:
                  'Study the Roman architectural revolution in opus caementicium (hydraulic concrete), vaulted baths, aqueducts, imperial forums, and military frontier life along Hadrian’s Wall.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Pompeii & Herculaneum: Micro-Archeology of Everyday Life',
                focus:
                  'Reconstruct street-level Roman life through Vesuvian stratigraphy—domus floor plans, bakeries, thermopolia, election graffiti, carbonized papyri, and modern site conservation.'
              }
            ],
            project:
              'Compare the urban layout of classical Athens with Pompeii—focusing on public plazas, water supply, and domestic life.'
          },
          resources: [
            { title: 'Open Yale Courses HSAR 252: Roman Architecture (Prof. Diana Kleiner)', url: 'https://oyc.yale.edu/history-of-art/hsar-252', type: 'course', note: '23 full Yale video lectures with transcripts and slide guides', modules: [2, 3] },
            { title: 'MIT OCW 21H.405J: The Ancient City (Athens, Rome, Pompeii)', url: 'https://ocw.mit.edu/courses/21h-405j-the-ancient-city-spring-2005/', type: 'course', note: 'Open MIT syllabus and readings on classical urbanism', modules: [1, 3] },
            { title: 'American Journal of Archaeology (AJA) — Open Access Articles', url: 'https://www.ajaonline.org/', type: 'journal', note: 'Flagship peer-reviewed journal of Mediterranean archaeology with open-access articles', modules: [0, 1, 2] },
            { title: 'Smarthistory: Ancient Mediterranean (Aegean, Greece & Rome)', url: 'https://smarthistory.org/ancient-mediterranean/', type: 'oer', note: 'Open-access multimedia textbook covering Knossos, the Acropolis, and Pompeii', modules: [0, 1, 3] },
            { title: 'Open Yale Courses on YouTube — Classical History & Architecture', url: 'https://www.youtube.com/@YaleCourses', type: 'video', note: 'Full-length Yale video lectures on Greece and Rome', modules: [1, 2] }
          ],
          recommendedBooks: [
            { title: 'The Fires of Vesuvius: Pompeii Lost and Found', author: 'Mary Beard (Belknap / Harvard University Press)', note: 'Lively, authoritative social archaeology of Pompeii.' },
            { title: '1177 B.C.: The Year Civilization Collapsed', author: 'Eric H. Cline (Princeton University Press)', note: 'Riveting synthesis of Late Bronze Age trade and collapse.' }
          ],
          modules: [
            'Bronze Age Aegean: Knossos, Mycenae & the Late Bronze Age Collapse',
            'Greek Sanctuaries, Pottery Styles & Urban Planning',
            'Roman Architecture, Engineering & Provincial Frontiers',
            'Pompeii & Herculaneum: Micro-Archeology of Everyday Life'
          ]
        },
        {
          id: 'lib_arch_320',
          code: 'ARCH 320',
          title: 'Mesoamerican & Andean Civilizations',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Study Olmec, Maya, Teotihuacan, Aztec, Chavín, Moche, and Inca material culture, landscape engineering, writing systems, and ceremonial centers.',
          syllabus: {
            summary:
              'Journey across two of the world’s great cradles of indigenous urbanism—Mesoamerica and the Andes. Drawing on Harvard Peabody, UC Berkeley, and Mesoweb archives, this course investigates Olmec ritual art, Teotihuacan’s multi-ethnic metropolis, Classic Maya epigraphy and LiDAR-mapped cities, Andean vertical archipelagos, and Inca road and khipu administration.',
            academicBasis: 'Modeled on Harvard Peabody Museum & UC Berkeley Ancient Americas Curricula',
            objectives: [
              'Understand how diverse ecologies (lowland rainforest, highland basins, Andean vertical zones) shaped urbanism.',
              'Examine Mesoamerican calendars, Maya epigraphy, and Andean khipu knotted-cord records.',
              'Analyze recent LiDAR breakthroughs revealing vast Maya urban-agricultural networks.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Olmec Origins & Urban Teotihuacan',
                focus:
                  'Examine Olmec basalt colossal heads and San Lorenzo drainage systems alongside Teotihuacan’s Avenue of the Dead, Pyramid of the Feathered Serpent, and standardized multi-family apartment compounds.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Classic Maya City-States, Epigraphy & LiDAR Landscapes',
                focus:
                  'Trace dynastic politics at Tikal, Palenque, and Copán through deciphered Maya hieroglyphs, and see how airborne LiDAR has revealed dense wetland chinampas, causeways, and water reservoirs.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Andean Verticality: Chavín, Moche & Nazca',
                focus:
                  'Explore John Murra’s vertical archipelago model across coastal deserts and high puna: acoustic labyrinths at Chavín de Huántar, Moche royal tombs (Sipán), and Nazca desert geoglyphs.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Inca Road Systems (Qhapaq Ñan), Khipu & Imperial Architecture',
                focus:
                  'Analyze how Tawantinsuyu unified 40,000 km of Andean terrain through earthquake-resistant ashlar masonry, agricultural terraces, mit’a labor tax, and knotted khipu accounting cords.'
              }
            ],
            project:
              'Compare two ancient information systems—Classic Maya hieroglyphs and Inca khipus—and how archeologists decode them.'
          },
          resources: [
            { title: 'Smarthistory: Art & Archaeology of the Ancient Americas (Open Textbook)', url: 'https://smarthistory.org/americas-before-1900/', type: 'oer', note: 'Open-access scholarly chapters and videos on Olmec, Maya, Aztec, and Inca sites', modules: [0, 1, 2, 3] },
            { title: 'Mesoweb — Mesoamerican Archaeology & Epigraphy Archive', url: 'https://www.mesoweb.com/', type: 'journal', note: 'Open-access scholarly reports, PARI Journal articles, and Maya glyph guides', modules: [0, 1] },
            { title: 'Latin American Antiquity — Open Access Articles (Cambridge)', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/open-access', type: 'journal', note: 'Peer-reviewed open-access research on Mesoamerican and Andean archeology', modules: [1, 2, 3] },
            { title: 'Penn Museum: Americas & Mesoamerica Research Highlights', url: 'https://www.penn.museum/collections/highlights/american/', type: 'other', note: 'Artifact highlights from Tikal, Piedras Negras, and the Andes', modules: [1, 2, 3] }
          ],
          recommendedBooks: [
            { title: 'The Maya', author: 'Michael D. Coe & Stephen Houston (Thames & Hudson)', note: 'Classic, vivid synthesis of Maya archeology and epigraphy.' },
            { title: 'The Incas and Their Ancestors: The Archaeology of Peru', author: 'Michael E. Moseley (Thames & Hudson)', note: 'Authoritative survey of Andean prehistory from Caral to Cusco.' }
          ],
          modules: [
            'Olmec Origins & Urban Teotihuacan',
            'Classic Maya City-States, Epigraphy & LiDAR Landscapes',
            'Andean Verticality: Chavín, Moche & Nazca',
            'Inca Road Systems (Qhapaq Ñan), Khipu & Imperial Architecture'
          ]
        },
        {
          id: 'lib_arch_330',
          code: 'ARCH 330',
          title: 'Bioarcheology & Human Osteology',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Learn how human skeletal remains reveal ancient health, nutrition, trauma, migration, and mortuary practices—with strong emphasis on ethical care.',
          syllabus: {
            summary:
              'Combining human osteology with archaeological context (modeled on Stanford, University of Tennessee, and Durham bioarchaeology tracks), this course explores how bones and teeth record lived experience—from childhood malnutrition and infectious disease to agricultural diet shifts, migration isotopes, and respectful mortuary stewardship.',
            academicBasis: 'Modeled on Stanford, University of Tennessee & Durham Bioarchaeology Tracks',
            objectives: [
              'Identify major human skeletal elements and basic methods of age-at-death and biological profile estimation.',
              'Recognize skeletal indicators of physiological stress, infectious disease, and healed trauma.',
              'Apply ethical guidelines for the respectful study, curation, and repatriation of ancestral remains.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Fundamentals of the Human Skeleton & Taphonomy',
                focus:
                  'Learn axial and appendicular bone anatomy, bone growth and remodeling, and how soil pH, root etching, and burial conditions shape skeletal preservation.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Paleopathology: Disease, Stress Markers & Trauma',
                focus:
                  'Examine skeletal evidence of health and hardship: linear enamel hypoplasia, cribra orbitalia, osteoarthritis, tuberculosis, leprosy, and healed surgical trepanation.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Paleodiet, Mobility & Isotopic Signatures',
                focus:
                  'Reconstruct weaning ages, agricultural transitions, and childhood origins through dental caries, dental calculus (calcified plaque microfossils), and stable isotope chemistry.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Mortuary Archeology & Ethical Stewardship of Remains',
                focus:
                  'Interpret grave goods, burial posture, and cemetery demography alongside descendant-community consent, NAGPRA, and global ethics for handling ancestral remains.'
              }
            ],
            project:
              'Use the UT Austin eSkeletons viewer to map 10 key skeletal landmarks and note what bioarcheologists can learn from each.'
          },
          resources: [
            { title: 'Explorations: An Open Invitation to Biological Anthropology (AAA OER — Osteology & Bioarchaeology)', url: 'https://explorations.americananthro.org/', type: 'oer', note: 'Open-access textbook covering skeletal biology, paleopathology, and bioarchaeological ethics', modules: [0, 1, 2, 3] },
            { title: 'eSkeletons — University of Texas at Austin', url: 'https://eskeletons.org/', type: 'other', note: 'Interactive academic osteology atlas with labeled bone views', modules: [0] },
            { title: 'Bioarchaeology International — Open Access Journal (University Press of Florida)', url: 'https://journals.upress.ufl.edu/bioarchaeology', type: 'journal', note: 'Peer-reviewed open-access research on ancient health, diet, and mortuary practices', modules: [1, 2, 3] },
            { title: 'British Museum: Ancient Lives & Bioarchaeology Talks (YouTube)', url: 'https://www.youtube.com/@britishmuseum', type: 'video', note: 'CT scanning, osteology, and ethical museum research videos', modules: [1, 3] }
          ],
          recommendedBooks: [
            { title: 'Bioarchaeology: Interpreting Behavior from the Human Skeleton', author: 'Clark Spencer Larsen (Cambridge University Press)', note: 'Foundational university textbook on paleopathology, diet, and activity markers.' },
            { title: 'Osteoarchaeology: A Guide to the Macroscopic Study of Human Skeletal Remains', author: 'Efthymia Nikita (Academic Press)', note: 'Modern, thorough laboratory reference on skeletal analysis.' }
          ],
          modules: [
            'Fundamentals of the Human Skeleton & Taphonomy',
            'Paleopathology: Disease, Stress Markers & Trauma',
            'Paleodiet, Mobility & Isotopic Signatures',
            'Mortuary Archeology & Ethical Stewardship of Remains'
          ]
        },
        {
          id: 'lib_arch_340',
          code: 'ARCH 340',
          title: 'Maritime & Underwater Archeology',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Dive into shipwrecks, submerged prehistoric landscapes, ancient harbors, seafaring trade routes, and underwater conservation techniques.',
          syllabus: {
            summary:
              'Modeled on MIT STS.467 and Texas A&M’s Nautical Archaeology program, this course explores humanity’s relationship with rivers, coasts, and open seas. From Bronze Age shipwrecks like Uluburun and submerged Ice Age landscapes like Doggerland to deep-sea ROV photogrammetry and waterlogged wood conservation, you will see how underwater sites preserve perishable worlds rarely found on land.',
            academicBasis: 'Modeled on MIT STS.467 (Deep Sea Archaeology), Texas A&M Nautical Archaeology & Oxford Maritime',
            objectives: [
              'Explain how shipwrecks act as "time capsules" of ancient trade, engineering, and shipboard life.',
              'Trace the evolution of hull construction from mortise-and-tenon shells to frame-first carvels.',
              'Understand underwater survey, ROV deep-sea exploration, and waterlogged wood conservation.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Ancient Shipbuilding & Seafaring Technologies',
                focus:
                  'Compare sewn-plank boats, Egyptian Nile barges, Mediterranean shell-first mortise-and-tenon hulls, Viking clinker construction, and traditional Pacific wayfinding.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Famous Shipwrecks: Uluburun, Kyrenia & Mary Rose',
                focus:
                  'Analyze closed-context shipwreck assemblages—Bronze Age copper/tin ingots and glass from Uluburun, Hellenistic wine amphorae from Kyrenia, and Tudor crew gear from the Mary Rose.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: 'Submerged Landscapes & Coastal Paleogeography',
                focus:
                  'Investigate Pleistocene sea-level rise that drowned Doggerland and coastal Beringia, alongside monumental Roman hydraulic concrete harbors such as Caesarea Maritima.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Underwater Survey, Photogrammetry & Waterlogged Conservation',
                focus:
                  'Explore side-scan sonar, deep-sea ROV excavation, 3D underwater photogrammetry, polyethylene glycol (PEG) wood conservation, and the UNESCO 2001 Underwater Cultural Heritage Convention.'
              }
            ],
            project:
              'Map the cargo origins of the Late Bronze Age Uluburun shipwreck to visualize Eastern Mediterranean trade networks.'
          },
          resources: [
            { title: 'MIT OCW STS.467: Research Seminar in Deep Sea Archaeology', url: 'https://ocw.mit.edu/courses/sts-467-research-seminar-in-deep-sea-archaeology-spring-2002/', type: 'course', note: 'Open MIT seminar on oceanography, robotics, and deep-water shipwrecks', modules: [3] },
            { title: 'NOAA Ocean Exploration: Maritime Heritage', url: 'https://oceanexplorer.noaa.gov/explorations/explorations.html', type: 'article', note: 'Live expedition logs, shipwreck mapping, and underwater archeology articles', modules: [2, 3] },
            { title: 'Institute of Nautical Archaeology (INA) — Project Archives', url: 'https://nauticalarch.org/', type: 'other', note: 'Detailed excavation reports on Uluburun, Kyrenia, and medieval wrecks', modules: [0, 1] },
            { title: 'Journal of Maritime Archaeology — Open Access Articles (Springer)', url: 'https://link.springer.com/journal/11457', type: 'journal', note: 'Peer-reviewed open-access papers on shipwrecks, submerged landscapes, and conservation', modules: [0, 2, 3] },
            { title: '18 th of November_4 th Warsaw Seminar on Underwater Archaeology (Wydział Archeologii Uniwersytet Warszawski)', url: 'https://www.youtube.com/watch?v=As3CXesg1Zc', type: 'video', note: 'Recorded nautical excavation talks and shipwreck reconstructions', modules: [1, 2] }
          ],
          recommendedBooks: [
            { title: 'Archaeology Beneath the Sea', author: 'George F. Bass (Walker & Co.)', note: 'Classic memoir and introduction by the pioneer of underwater archeology.' },
            { title: 'The Oxford Handbook of Maritime Archaeology', author: 'Ben Ford, Donny L. Hamilton & Alexis Catsambis, eds. (Oxford University Press)', note: 'Comprehensive scholarly reference on maritime methods and shipwrecks.' }
          ],
          modules: [
            'Ancient Shipbuilding & Seafaring Technologies',
            'Famous Shipwrecks: Uluburun, Kyrenia & Mary Rose',
            'Submerged Landscapes & Coastal Paleogeography',
            'Underwater Survey, Photogrammetry & Waterlogged Conservation'
          ]
        },
        {
          id: 'lib_arch_350',
          code: 'ARCH 350',
          title: 'GIS, Photogrammetry & Digital Archeology',
          tier: 'Electives',
          requirement: 'Elective',
          credits: 3,
          description:
            'Use spatial mapping, satellite imagery, 3D photogrammetry, and virtual reconstructions to analyze landscapes and preserve sites digitally.',
          syllabus: {
            summary:
              'Modeled on UCL and Stanford digital archaeology labs, this hands-on elective introduces the computational tools transforming 21st-century fieldwork. You will explore open-source Geographic Information Systems (QGIS), satellite remote sensing, Structure-from-Motion (SfM) 3D photogrammetry, and FAIR open-access heritage archives like CyArk and Sketchfab.',
            academicBasis: 'Modeled on UCL Digital Archaeology, Stanford Spatial Lab & CyArk Open Heritage',
            objectives: [
              'Apply Geographic Information Systems (GIS) concepts—layers, viewsheds, and least-cost paths—to landscapes.',
              'Understand how structure-from-motion (SfM) photogrammetry and LiDAR create metric 3D records.',
              'Critically evaluate open data repositories, virtual reconstructions, and digital preservation ethics.'
            ],
            weeklyPlan: [
              {
                weeks: 'Weeks 1–3',
                topic: 'Geographic Information Systems (GIS) & Viewshed Analysis',
                focus:
                  'Master vector vs. raster spatial data, Digital Elevation Models (DEMs), viewshed visibility modeling, and least-cost path analysis of ancient roads using open-source QGIS.'
              },
              {
                weeks: 'Weeks 4–6',
                topic: 'Satellite Imagery & Predictive Landscape Modeling',
                focus:
                  'Explore "space archaeology": multispectral satellite bands, vegetation stress cropmarks, synthetic aperture radar (SAR), and monitoring endangered heritage sites from orbit.'
              },
              {
                weeks: 'Weeks 7–9',
                topic: '3D Photogrammetry of Artifacts & Architecture',
                focus:
                  'Learn Structure-from-Motion (SfM) capture workflows—overlapping camera angles, scale bars, dense point clouds, textured 3D meshes, and orthophoto trench plans.'
              },
              {
                weeks: 'Weeks 10–12',
                topic: 'Virtual Museums & Open-Access Archeological Data',
                focus:
                  'Examine FAIR data principles, Open Heritage 3D, persistent archiving on Open Context, and ethical questions around virtual reconstructions and digital sovereignty.'
              }
            ],
            project:
              'Inspect 3 high-resolution artifact scans on Sketchfab Cultural Heritage or CyArk and critique what 3D modeling reveals beyond 2D photos.'
          },
          resources: [
            { title: 'QGIS — Free & Open Source Geographic Information System & Training Manual', url: 'https://qgis.org/', type: 'oer', note: 'Industry-standard open-source GIS software with free step-by-step tutorials', modules: [0, 1] },
            { title: 'Journal of Computer Applications in Archaeology (JCAA — Open Access)', url: 'https://journal.caa-international.org/', type: 'journal', note: 'Peer-reviewed open-access journal on GIS, photogrammetry, and computational archeology', modules: [0, 1, 2, 3] },
            { title: 'CyArk — 3D Digital Heritage Preservation & Open Heritage 3D', url: 'https://www.cyark.org/', type: 'other', note: 'Explore laser-scanned world heritage sites and downloadable 3D datasets', modules: [2, 3] },
            { title: 'Sketchfab: Cultural Heritage & History 3D Models', url: 'https://sketchfab.com/categories/cultural-heritage-history', type: 'other', note: 'Thousands of museum-curated 3D photogrammetry scans of artifacts', modules: [2, 3] },
            { title: 'QGIS 4 Archaeology - Basics of Geospatial Data (ArchaeoSquatch)', url: 'https://www.youtube.com/watch?v=-7XasG3oIL0', type: 'video', note: 'Hands-on walkthroughs for spatial mapping and 3D artifact capture', modules: [0, 2] }
          ],
          recommendedBooks: [
            { title: 'Archaeology from Space: How the Future Shapes Our Past', author: 'Sarah Parcak (Henry Holt)', note: 'Engaging introduction to satellite remote sensing in archeology.' },
            { title: 'Spatial Analysis in Archaeology', author: 'James Conolly & Mark Lake (Cambridge University Press)', note: 'Standard textbook on GIS methods for archeologists.' }
          ],
          modules: [
            'Geographic Information Systems (GIS) & Viewshed Analysis',
            'Satellite Imagery & Predictive Landscape Modeling',
            '3D Photogrammetry of Artifacts & Architecture',
            'Virtual Museums & Open-Access Archeological Data'
          ]
        }
      ]
    }
  ];

  global.CurioLibrary = {
    PATHS: LIBRARY_PATHS
  };
})(window);
