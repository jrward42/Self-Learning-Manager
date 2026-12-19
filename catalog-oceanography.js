/* ==========================================================================
   Curio — Oceanography Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_oceanography',
    title: 'Oceanography',
    degreeType: 'Self-Designed B.S.',
    icon: '🌊',
    color: 'teal',
    inspiredBy: 'Inspired by oceanography curricula at Scripps (UCSD), MIT-WHOI, UW & NOAA',
    description:
      'Explore the four pillars of ocean science—geological, physical, chemical, and biological oceanography—from mid-ocean ridges and global currents to bioluminescent deep-sea ecosystems.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_ocn_101',
        code: 'OCN 101',
        title: 'Introduction to Oceanography & the Blue Planet',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'A multidisciplinary tour of Earth’s global ocean—how basins formed, why seawater is salty, how currents and tides work, and how marine life thrives from sunlit reefs to abyssal trenches.',
        syllabus: {
          academicBasis: 'Modeled on Scripps SIO 10, UW OCEAN 101 & Paul Webb’s Introduction to Oceanography',
          objectives: [
            'Integrate the four pillars of oceanography: geological, chemical, physical, and biological.',
            'Explain how the ocean regulates global climate, heat transport, and the water cycle.',
            'Understand the history of ocean exploration from Polynesian wayfinding and HMS Challenger to autonomous gliders.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'History of Ocean Exploration & Ocean Basins', focus: 'Polynesian navigation, HMS Challenger, Marie Tharp’s seafloor map, and modern sonar.' },
            { weeks: 'Weeks 4–6', topic: 'Seawater Properties, Salinity & Ocean Layers', focus: 'Hydrogen bonding, thermocline, halocline, pycnocline, and light/sound in the sea.' },
            { weeks: 'Weeks 7–9', topic: 'Waves, Tides & Global Ocean Circulation', focus: 'Coriolis effect, surface gyres, coastal upwelling, and spring vs. neap tides.' },
            { weeks: 'Weeks 10–12', topic: 'Marine Life Zones & Ocean Stewardship', focus: 'Photic zone to hadal zone, plankton food webs, and human impacts on the ocean.' }
          ],
          project: 'Pick one ocean basin (Pacific, Atlantic, Indian, Southern, or Arctic) and create a 1-page "Ocean Basin Dossier" highlighting its deepest trench, major gyre, and signature ecosystem.'
        },
        resources: [
          { title: 'Introduction to Oceanography (Paul Webb — Open Pressbooks Textbook)', url: 'https://rwu.pressbooks.pub/webboceanography/', type: 'book', note: 'Complete, richly illustrated open-access university oceanography textbook', modules: [0, 1, 2, 3] },
          { title: 'NOAA National Ocean Service — Ocean Facts & Tutorials', url: 'https://oceanservice.noaa.gov/', type: 'article', note: 'Clear visual explainers on tides, currents, bathymetry, and marine science', modules: [1, 2] },
          { title: 'Smithsonian Ocean Portal', url: 'https://ocean.si.edu/', type: 'article', note: 'Curated essays and interactive timelines on ocean history and ecosystems', modules: [0, 3] },
          { title: 'The Marine Carbon Cycle Explained (Natural World Facts)', url: 'https://www.youtube.com/watch?v=RbVRwlNutCo', type: 'video', note: 'Short scientist-led videos on ocean technology, currents, and deep-sea discoveries', modules: [0, 2, 3] }
        ],
        modules: [
          'History of Ocean Exploration & Ocean Basins',
          'Seawater Properties, Salinity & Ocean Layers',
          'Waves, Tides & Global Ocean Circulation',
          'Marine Life Zones & Ocean Stewardship'
        ]
      },
      {
        id: 'lib_ocn_102',
        code: 'OCN 102',
        title: 'Geological Oceanography & Seafloor Tectonics',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Uncover the dynamic geology beneath the waves—mid-ocean ridges, hydrothermal vents, subduction trenches, seamounts, and how deep-sea sediment cores archive millions of years of climate history.',
        syllabus: {
          academicBasis: 'Modeled on Scripps SIO 102 & MIT-WHOI Marine Geology',
          objectives: [
            'Explain seafloor spreading, magnetic striping, and subduction zones as engines of plate tectonics.',
            'Classify marine provinces: continental shelves, submarine canyons, abyssal plains, and trenches.',
            'Interpret how lithogenous, biogenous, and hydrogenous sediments record ancient climates.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Plate Tectonics, Mid-Ocean Ridges & Seafloor Spreading', focus: 'Pillow basalts, paleomagnetism, transform faults, and the age of oceanic crust.' },
            { weeks: 'Weeks 4–6', topic: 'Continental Margins, Trenches & Seamounts', focus: 'Turbidity currents, Mariana Trench subduction, island arcs, and hotspot chains (Hawaiʻi).' },
            { weeks: 'Weeks 7–9', topic: 'Hydrothermal Vents & Black Smokers', focus: 'Superheated mineral chimneys, chemosynthesis, and origins-of-life hypotheses.' },
            { weeks: 'Weeks 10–12', topic: 'Marine Sediments & Paleoceanography', focus: 'Calcareous and siliceous oozes, foraminifera shells, and reading climate history in cores.' }
          ],
          project: 'Examine a global bathymetry map (NOAA or Google Earth) and trace 3 contrasting seafloor features: a spreading ridge, a deep trench, and a hotspot seamount chain.'
        },
        resources: [
          { title: 'Introduction to Oceanography (Webb) — Plate Tectonics & Marine Sediments', url: 'https://rwu.pressbooks.pub/webboceanography/', type: 'book', note: 'Chapters 3–4 and 12 covering bathymetry, ridges, trenches, and oozes', modules: [0, 1, 3] },
          { title: 'WHOI: Dive and Discover — Hydrothermal Vents & Seafloor Geology', url: 'https://www.whoi.edu/', type: 'article', note: 'Field reports and diagrams from Alvin submersible dives at mid-ocean ridges', modules: [0, 2] },
          { title: 'NOAA Ocean Exploration — Seafloor Mapping & Bathymetry', url: 'https://oceanexplorer.noaa.gov/', type: 'article', note: 'Multibeam sonar expeditions mapping uncharted seamounts and trenches', modules: [1, 2] },
          { title: 'Schmidt Ocean Institute — Seafloor & Vent Expeditions (YouTube)', url: 'https://www.youtube.com/@SchmidtOcean', type: 'video', note: '4K ROV footage of hydrothermal vents, underwater volcanoes, and trenches', modules: [1, 2, 3] }
        ],
        modules: [
          'Plate Tectonics, Mid-Ocean Ridges & Seafloor Spreading',
          'Continental Margins, Trenches & Seamounts',
          'Hydrothermal Vents & Black Smokers',
          'Marine Sediments & Paleoceanography'
        ]
      },
      {
        id: 'lib_ocn_201',
        code: 'OCN 201',
        title: 'Physical Oceanography: Currents, Waves & Climate',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Master the physics of ocean motion—wind-driven Ekman transport, western boundary currents like the Gulf Stream, thermohaline overturning (AMOC), El Niño–Southern Oscillation (ENSO), and tsunamis.',
        syllabus: {
          academicBasis: 'Modeled on MIT OCW Physical Oceanography & Scripps SIO 210',
          objectives: [
            'Explain how wind stress, Earth’s rotation (Coriolis), and Ekman transport drive subtropical gyres and upwelling.',
            'Understand density-driven thermohaline circulation (AMOC) and its role in planetary heat balance.',
            'Connect ocean-atmosphere coupling (ENSO, monsoons, hurricanes) to regional weather patterns.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Ocean-Atmosphere Heat Budget & Coriolis Dynamics', focus: 'Trade winds, westerlies, Ekman spiral, and geostrophic balance.' },
            { weeks: 'Weeks 4–6', topic: 'Surface Gyres, Gulf Stream & Coastal Upwelling', focus: 'Western intensification, mesoscale eddies, and nutrient-rich upwelling zones.' },
            { weeks: 'Weeks 7–9', topic: 'Deep Thermohaline Circulation & El Niño (ENSO)', focus: 'North Atlantic Deep Water, Antarctic Bottom Water, and Walker circulation flips.' },
            { weeks: 'Weeks 10–12', topic: 'Ocean Waves, Swell, Tides & Tsunamis', focus: 'Deep- vs. shallow-water wave physics, rogue waves, amphidromic points, and tsunami propagation.' }
          ],
          project: 'Track live global surface currents on Earth Nullschool or NOAA for 3 days and describe the path of the Gulf Stream or Kuroshio Current.'
        },
        resources: [
          { title: 'MIT OCW: Earth, Atmospheric & Planetary Sciences — Oceanography Courses', url: 'https://ocw.mit.edu/search/?d=Earth%2C%20Atmospheric%2C%20and%20Planetary%20Sciences&q=oceanography', type: 'course', note: 'Open MIT lecture notes on fluid dynamics, waves, and ocean circulation', modules: [0, 1, 2] },
          { title: 'Introduction to Oceanography (Webb) — Circulation, Waves & Tides', url: 'https://rwu.pressbooks.pub/webboceanography/', type: 'book', note: 'Chapters 8–11 with clear diagrams of Ekman spirals, ENSO, and tidal bulges', modules: [0, 1, 2, 3] },
          { title: 'Behind-the-scenes: Microfragmentation (Keys Education)', url: 'https://www.youtube.com/watch?v=GrX25_nZRCQ', type: 'video', note: 'Talks by physical oceanographers on El Niño, sea-level rise, and Argo floats', modules: [1, 2] },
          { title: 'NOAA Ocean Today — Waves, Tides & Rip Currents', url: 'https://oceantoday.noaa.gov/', type: 'video', note: 'Short visual briefings on wave mechanics, tsunamis, and storm surge', modules: [3] }
        ],
        modules: [
          'Ocean-Atmosphere Heat Budget & Coriolis Dynamics',
          'Surface Gyres, Gulf Stream & Coastal Upwelling',
          'Deep Thermohaline Circulation & El Niño (ENSO)',
          'Ocean Waves, Swell, Tides & Tsunamis'
        ]
      },
      {
        id: 'lib_ocn_210',
        code: 'OCN 210',
        title: 'Chemical Oceanography & Marine Biogeochemistry',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Investigate the chemistry of seawater—major ions, dissolved oxygen, nutrient cycles (nitrogen, phosphorus, iron), the marine carbon pump, and ocean acidification.',
        syllabus: {
          academicBasis: 'Modeled on MIT 12.742 (Marine Chemistry) & UW Chemical Oceanography',
          objectives: [
            'Explain the Principle of Constant Proportions and residence times of dissolved ions in seawater.',
            'Trace the biological and solubility carbon pumps and how oceans absorb atmospheric CO₂.',
            'Analyze ocean acidification, deoxygenation (dead zones), and nutrient limitation (Redfield ratio).'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Composition of Seawater, Salinity & Residence Time', focus: 'Major vs. trace elements, sources/sinks of salt, and conservative vs. non-conservative profiles.' },
            { weeks: 'Weeks 4–6', topic: 'Dissolved Gases, Oxygen Minimum Zones & Dead Zones', focus: 'Gas solubility with temperature, biological oxygen demand, and coastal eutrophication.' },
            { weeks: 'Weeks 7–9', topic: 'Marine Carbon Cycle, Carbonate Buffer & Acidification', focus: 'Bicarbonate equilibrium, aragonite saturation horizons, and impacts on pteropods and corals.' },
            { weeks: 'Weeks 10–12', topic: 'Nutrient Cycles, Redfield Ratio & Iron Fertilization', focus: 'Nitrogen fixation, upwelling nutrients, and HNLC (high-nutrient, low-chlorophyll) regions.' }
          ],
          project: 'Sketch a vertical ocean depth profile (0–4,000 m) showing how temperature, dissolved O₂, and nitrate change from the sunlit surface to the abyss.'
        },
        resources: [
          { title: 'MIT OCW: Marine Chemistry & Chemical Oceanography Resources', url: 'https://ocw.mit.edu/search/?q=marine+chemistry', type: 'course', note: 'MIT syllabi and lecture notes on biogeochemical cycles and seawater chemistry', modules: [0, 2, 3] },
          { title: 'Introduction to Oceanography (Webb) — Chemical Oceanography', url: 'https://rwu.pressbooks.pub/webboceanography/', type: 'book', note: 'Chapter 5 covering salinity, dissolved gases, pH, and the carbonate buffer', modules: [0, 1, 2] },
          { title: 'NOAA Ocean Acidification Program', url: 'https://oceanacidification.noaa.gov/', type: 'article', note: 'Accessible primers and real-world data on changing ocean chemistry', modules: [2] },
          { title: 'WHOI: Ocean Carbon & Biogeochemistry Explainers', url: 'https://www.whoi.edu/', type: 'article', note: 'Research articles on the twilight zone biological carbon pump and dead zones', modules: [1, 3] }
        ],
        modules: [
          'Composition of Seawater, Salinity & Residence Time',
          'Dissolved Gases, Oxygen Minimum Zones & Dead Zones',
          'Marine Carbon Cycle, Carbonate Buffer & Acidification',
          'Nutrient Cycles, Redfield Ratio & Iron Fertilization'
        ]
      },
      {
        id: 'lib_ocn_220',
        code: 'OCN 220',
        title: 'Biological Oceanography & Marine Food Webs',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Study life across the ocean’s vertical zones—from microscopic phytoplankton producing half of Earth’s oxygen to diel vertical migration, kelp forests, and apex predators.',
        syllabus: {
          academicBasis: 'Modeled on Scripps Biological Oceanography & MBARI Marine Biology',
          objectives: [
            'Explain primary productivity by phytoplankton (diatoms, coccolithophores, cyanobacteria) and seasonal blooms.',
            'Understand pelagic vs. benthic lifestyles and the planet’s largest daily migration (diel vertical migration).',
            'Compare trophic pyramids across open-ocean gyres, coastal upwelling zones, and rocky intertidal shores.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Phytoplankton, Primary Productivity & Spring Blooms', focus: 'Diatoms, dinoflagellates, Prochlorococcus, and satellite chlorophyll mapping.' },
            { weeks: 'Weeks 4–6', topic: 'Zooplankton, Krill & Diel Vertical Migration', focus: 'Copepods, jellies, the mesopelagic scattering layer, and marine snow.' },
            { weeks: 'Weeks 7–9', topic: 'Nekton, Marine Mammals & Sensory Adaptations', focus: 'Echolocation, countershading, hydrodynamic swimming, and long-distance migrations.' },
            { weeks: 'Weeks 10–12', topic: 'Coastal Ecosystems: Kelp Forests, Estuaries & Intertidal Zones', focus: 'Keystone species (sea otters), tidal zonation, seagrass meadows, and mangroves.' }
          ],
          project: 'Build a 4-level marine food web for one ecosystem (e.g., Monterey Bay kelp forest or Antarctic Southern Ocean) noting the primary producers and keystone species.'
        },
        resources: [
          { title: 'Introduction to Oceanography (Webb) — Primary Production & Marine Life', url: 'https://rwu.pressbooks.pub/webboceanography/', type: 'book', note: 'Chapters 7 and 14 on phytoplankton blooms, plankton, and marine habitats', modules: [0, 1, 3] },
          { title: 'MBARI — Monterey Bay Aquarium Research Institute (YouTube)', url: 'https://www.youtube.com/@MBARIvideo', type: 'video', note: 'Extraordinary footage of midwater jellies, marine snow, and ocean food webs', modules: [1, 2] },
          { title: 'Smithsonian Ocean Portal — Marine Life & Ecosystems', url: 'https://ocean.si.edu/ocean-life', type: 'article', note: 'Species profiles and essays on kelp forests, plankton, whales, and estuaries', modules: [0, 2, 3] },
          { title: 'Scripps Oceanography — Marine Biodiversity & Ecology', url: 'https://scripps.ucsd.edu/', type: 'article', note: 'Current research on plankton blooms, fisheries, and coastal ecosystems', modules: [0, 3] }
        ],
        modules: [
          'Phytoplankton, Primary Productivity & Spring Blooms',
          'Zooplankton, Krill & Diel Vertical Migration',
          'Nekton, Marine Mammals & Sensory Adaptations',
          'Coastal Ecosystems: Kelp Forests, Estuaries & Intertidal Zones'
        ]
      },
      {
        id: 'lib_ocn_401',
        code: 'OCN 401',
        title: 'Senior Capstone: Regional Ocean Synthesis',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize all four oceanographic pillars by producing a comprehensive scientific profile of a chosen marine region (e.g., Monterey Canyon, Sargasso Sea, or Southern Ocean).',
        syllabus: {
          academicBasis: 'Modeled on UW Oceanography Senior Thesis & Scripps Undergraduate Capstone',
          objectives: [
            'Integrate bathymetry, physical circulation, water chemistry, and food-web ecology for one region.',
            'Interpret real-world oceanographic datasets (Argo floats, satellite sea-surface temperature, bathymetry).',
            'Communicate conservation challenges and research frontiers clearly for a general audience.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–4', topic: 'Choosing a Marine Region & Assembling Baseline Data', focus: 'Select a canyon, reef, gyre, or polar sea and collect maps and NOAA/WHOI datasets.' },
            { weeks: 'Weeks 5–8', topic: 'Integrating Geology, Physics, Chemistry & Biology', focus: 'Connect seafloor topography and currents directly to nutrient supply and species diversity.' },
            { weeks: 'Weeks 9–12', topic: 'Writing the Regional Ocean Dossier & Conservation Outlook', focus: 'Compile your illustrated report with key graphs, species profiles, and future outlook.' }
          ],
          project: 'Create a 4–6 page Regional Ocean Dossier synthesizing the geology, currents, chemistry, biology, and conservation outlook of your chosen sea.'
        },
        resources: [
          { title: 'NOAA Ocean Exploration — Expedition Data & Maps', url: 'https://oceanexplorer.noaa.gov/', type: 'other', note: 'Real expedition reports, bathymetry maps, and dive logs for case studies', modules: [0, 1] },
          { title: 'WHOI — Know Your Ocean Topics', url: 'https://www.whoi.edu/know-your-ocean/', type: 'article', note: 'Synthesis primers across polar, coastal, and deep-ocean regions', modules: [1, 2] },
          { title: 'MBARI — Ocean Science & Data Stories', url: 'https://www.mbari.org/', type: 'article', note: 'Case studies integrating ocean engineering, chemistry, and marine biology', modules: [0, 2] }
        ],
        modules: [
          'Choosing a Marine Region & Assembling Baseline Data',
          'Integrating Geology, Physics, Chemistry & Biology',
          'Writing the Regional Ocean Dossier & Conservation Outlook'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_ocn_305',
        code: 'OCN 305',
        title: 'Deep-Sea Biology & Extreme Environments',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Descend into the twilight, midnight, and hadal zones—studying bioluminescence, gigantism, whale falls, cold seeps, and chemosynthetic hydrothermal vent communities.',
        syllabus: {
          academicBasis: 'Modeled on MBARI Deep-Sea Research & E/V Nautilus Exploration Curricula',
          objectives: [
            'Explain physiological adaptations to crushing pressure, near-freezing temperatures, and total darkness.',
            'Understand how bioluminescence functions for predation, camouflage (counterillumination), and mating.',
            'Compare chemosynthetic vent/seep oases and whale-fall succession to sunlit ecosystems.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'The Twilight Zone (Mesopelagic) & Bioluminescence', focus: 'Luciferin-luciferase chemistry, transparent bodies, barreleye fish, and siphonophores.' },
            { weeks: 'Weeks 4–6', topic: 'Hydrothermal Vents, Cold Seeps & Chemosynthesis', focus: 'Giant tube worms (Riftia), Yeti crabs, and sulfur-oxidizing symbionts.' },
            { weeks: 'Weeks 7–9', topic: 'Abyssal Plains, Whale Falls & Hadal Trenches', focus: 'Food scarcity, Osedax bone-eating worms, snailfish at 8,000 meters, and deep-sea gigantism.' },
            { weeks: 'Weeks 10–12', topic: 'ROVs, Submersibles & Deep-Sea Mining Debates', focus: 'Alvin, Hercules, polymetallic nodules, and protecting slow-growing deep habitats.' }
          ],
          project: 'Watch an E/V Nautilus or MBARI dive highlight and create a "Deep-Sea Field Log" profiling 5 organisms by depth zone and survival adaptation.'
        },
        resources: [
          { title: 'E/V Nautilus Live — Deep-Sea Exploration (YouTube)', url: 'https://www.youtube.com/@EVNautilus', type: 'video', note: 'Live-narrated scientist ROV dives featuring octopuses, vents, and whale falls', modules: [0, 1, 2, 3] },
          { title: 'MBARI — Deep-Sea Guide & Video Library', url: 'https://www.mbari.org/', type: 'other', note: 'Authoritative deep-sea species profiles and bioluminescence research', modules: [0, 2] },
          { title: 'The Deep: The Extraordinary Creatures of the Abyss (Claire Nouvian — Open Library)', url: 'https://openlibrary.org/works/OL8256490W/The_deep', type: 'book', note: 'Stunning visual and scientific essays by leading deep-sea biologists', modules: [0, 1, 2] },
          { title: 'WHOI: Deep-Sea Exploration & Vehicles (Alvin / Jason)', url: 'https://www.whoi.edu/', type: 'article', note: 'How engineers build submersibles and ROVs to survive extreme pressure', modules: [3] }
        ],
        modules: [
          'The Twilight Zone (Mesopelagic) & Bioluminescence',
          'Hydrothermal Vents, Cold Seeps & Chemosynthesis',
          'Abyssal Plains, Whale Falls & Hadal Trenches',
          'ROVs, Submersibles & Deep-Sea Mining Debates'
        ]
      },
      {
        id: 'lib_ocn_315',
        code: 'OCN 315',
        title: 'Coral Reef Ecology & Tropical Oceans',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore the "rainforests of the sea"—coral-algal symbiosis, Darwin’s atoll theory, reef biodiversity, bleaching physiology, and active coral restoration science.',
        syllabus: {
          academicBasis: 'Modeled on NOAA Coral Reef Conservation & Australian Institute of Marine Science',
          objectives: [
            'Explain the coral-zooxanthellae symbiosis and how reefs thrive in nutrient-poor tropical waters.',
            'Distinguish fringing reefs, barrier reefs, and atolls (Darwin’s subsidence model).',
            'Analyze thermal coral bleaching, ocean acidification, and modern restoration strategies.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Coral Biology, Calcification & Zooxanthellae Symbiosis', focus: 'Polyp anatomy, calcium carbonate skeletons, and photosynthetic partnerships.' },
            { weeks: 'Weeks 4–6', topic: 'Reef Geomorphology: Fringing, Barrier & Atoll Evolution', focus: 'Charles Darwin’s volcanic island subsidence theory and reef zonation.' },
            { weeks: 'Weeks 7–9', topic: 'Reef Biodiversity, Herbivory & Trophic Cascades', focus: 'Parrotfish, cleaner wrasses, crown-of-thorns starfish, and reef acoustics.' },
            { weeks: 'Weeks 10–12', topic: 'Coral Bleaching, Resilience & Restoration Frontiers', focus: 'Degree heating weeks, heat-tolerant symbionts, coral nurseries, and MPAs.' }
          ],
          project: 'Compare a healthy reef food web with an algae-dominated degraded reef, highlighting the keystone role of herbivores like parrotfish and sea urchins.'
        },
        resources: [
          { title: 'NOAA Coral Reef Conservation Program — Science & Education', url: 'https://coralreef.noaa.gov/', type: 'article', note: 'Comprehensive primers on coral biology, bleaching alerts, and restoration', modules: [0, 1, 3] },
          { title: 'Smithsonian Ocean Portal — Corals and Coral Reefs', url: 'https://ocean.si.edu/ocean-life/invertebrates/corals-and-coral-reefs', type: 'article', note: 'Detailed overview of coral symbiosis, reef structure, and biodiversity', modules: [0, 2] },
          { title: 'Behind-the-scenes: Microfragmentation (Keys Education)', url: 'https://www.youtube.com/watch?v=GrX25_nZRCQ', type: 'video', note: '3D photogrammetry and field science tracking coral reef resilience', modules: [2, 3] }
        ],
        modules: [
          'Coral Biology, Calcification & Zooxanthellae Symbiosis',
          'Reef Geomorphology: Fringing, Barrier & Atoll Evolution',
          'Reef Biodiversity, Herbivory & Trophic Cascades',
          'Coral Bleaching, Resilience & Restoration Frontiers'
        ]
      },
      {
        id: 'lib_ocn_325',
        code: 'OCN 325',
        title: 'Polar Oceanography: Arctic & Southern Oceans',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Journey to Earth’s frozen seas—sea ice physics, brine rejection, Antarctic Circumpolar Current, ice-shelf cavities, krill ecosystems, and polar climate feedbacks.',
        syllabus: {
          academicBasis: 'Modeled on Scripps Polar Center, WHOI Polar Science & British Antarctic Survey',
          objectives: [
            'Explain sea-ice formation, brine rejection, and how polar oceans drive global deep-water circulation.',
            'Contrast the geography and circulation of the enclosed Arctic Ocean vs. the Southern Ocean.',
            'Evaluate ice-albedo feedbacks, ice-shelf melting, and impacts on polar food webs (krill, penguins, whales).'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Sea Ice Physics, Brine Rejection & Albedo Feedbacks', focus: 'Pancake ice, polynyas, salt expulsion, and why white ice cools Earth.' },
            { weeks: 'Weeks 4–6', topic: 'The Arctic Ocean: Permafrost, Rivers & Rapid Change', focus: 'Beaufort Gyre, declining summer sea ice, and Arctic amplification.' },
            { weeks: 'Weeks 7–9', topic: 'The Southern Ocean & Antarctic Circumpolar Current', focus: 'Earth’s strongest current, ice-shelf basal melting, and Antarctic Bottom Water.' },
            { weeks: 'Weeks 10–12', topic: 'Polar Food Webs: Ice Algae, Krill & Apex Predators', focus: 'Under-ice algae, Antarctic krill swarms, penguins, seals, and baleen whales.' }
          ],
          project: 'Check the current Arctic and Antarctic sea-ice extent charts from NSIDC and summarize how this year compares to the 1981–2010 median.'
        },
        resources: [
          { title: 'National Snow and Ice Data Center (NSIDC) — Sea Ice Today', url: 'https://nsidc.org/sea-ice-today', type: 'other', note: 'Live satellite sea-ice maps, scientific analyses, and polar tutorials', modules: [0, 1, 2] },
          { title: 'WHOI: Polar Discovery & Arctic/Antarctic Science', url: 'https://www.whoi.edu/', type: 'article', note: 'Expedition dispatches on icebreakers, polar gliders, and melting glaciers', modules: [1, 2] },
          { title: 'The Marine Carbon Cycle Explained (Natural World Facts)', url: 'https://www.youtube.com/watch?v=RbVRwlNutCo', type: 'video', note: 'Visual explainers on sea-ice physics, ice shelves, and polar wildlife', modules: [0, 3] }
        ],
        modules: [
          'Sea Ice Physics, Brine Rejection & Albedo Feedbacks',
          'The Arctic Ocean: Permafrost, Rivers & Rapid Change',
          'The Southern Ocean & Antarctic Circumpolar Current',
          'Polar Food Webs: Ice Algae, Krill & Apex Predators'
        ]
      },
      {
        id: 'lib_ocn_335',
        code: 'OCN 335',
        title: 'Ocean Acoustics, Sonar & Autonomous Exploration',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Learn why sound is the "vision" of the ocean—studying the SOFAR sound channel, whale song acoustics, multibeam sonar, Argo profiling floats, and underwater robotics.',
        syllabus: {
          academicBasis: 'Modeled on MIT-WHOI Ocean Engineering & Discovery of Sound in the Sea (DOSITS)',
          objectives: [
            'Explain how temperature, salinity, and pressure create the deep SOFAR sound channel.',
            'Understand how marine mammals use sound for communication and echolocation—and how ship noise affects them.',
            'Compare modern ocean-observing tools: Argo floats, gliders, AUVs, and satellite altimetry.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Physics of Underwater Sound & the SOFAR Channel', focus: 'Why sound travels 4× faster in water than air and refracts across ocean basins.' },
            { weeks: 'Weeks 4–6', topic: 'Bioacoustics: Whale Song, Dolphins & Ocean Soundscapes', focus: 'Mysticete low-frequency songs, odontocete sonar clicks, snapping shrimp, and noise pollution.' },
            { weeks: 'Weeks 7–9', topic: 'Sonar Mapping: Multibeam Bathymetry & Side-Scan Imaging', focus: 'Mapping the seafloor to Seabed 2030 standards and imaging shipwrecks.' },
            { weeks: 'Weeks 10–12', topic: 'Argo Floats, Underwater Gliders & Satellite Oceanography', focus: 'Global fleet of 4,000 autonomous floats measuring temperature and salinity in real time.' }
          ],
          project: 'Listen to 5 marine sound recordings in the DOSITS Audio Gallery (e.g., blue whale, snapping shrimp, hydrothermal vent, icebergs) and note their acoustic traits.'
        },
        resources: [
          { title: 'DOSITS — Discovery of Sound in the Sea (University of Rhode Island)', url: 'https://dosits.org/', type: 'course', note: 'Premier academic portal on underwater acoustics with an interactive audio gallery', modules: [0, 1, 2] },
          { title: 'Argo Program — Global Array of Autonomous Ocean Floats', url: 'https://argo.ucsd.edu/', type: 'other', note: 'How 4,000 robotic floats continuously monitor Earth’s oceans', modules: [3] },
          { title: 'MBARI — Ocean Robotics, AUVs & Hydrophones (YouTube)', url: 'https://www.youtube.com/@MBARIvideo', type: 'video', note: 'Deep-sea listening stations and autonomous underwater vehicle demos', modules: [1, 3] },
          { title: 'NOAA Ocean Exploration — Sonar & Technology Primers', url: 'https://oceanexplorer.noaa.gov/technology/technology.html', type: 'article', note: 'Guides to multibeam sonar, CTD rosettes, and telepresence ships', modules: [2, 3] }
        ],
        modules: [
          'Physics of Underwater Sound & the SOFAR Channel',
          'Bioacoustics: Whale Song, Dolphins & Ocean Soundscapes',
          'Sonar Mapping: Multibeam Bathymetry & Side-Scan Imaging',
          'Argo Floats, Underwater Gliders & Satellite Oceanography'
        ]
      }
    ]
  });
})(window);
