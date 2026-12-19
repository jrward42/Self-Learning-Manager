/* ==========================================================================
   Curio — Botany Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_botany',
    title: 'Botany',
    degreeType: 'Self-Designed B.S.',
    icon: '🌿',
    color: 'emerald',
    inspiredBy: 'Inspired by plant biology curricula at Cornell, UC Davis, Kew Gardens & UW',
    description:
      'Discover how plants build the living biosphere—from cellular photosynthesis and floral evolution to field taxonomy, mycorrhizal networks, ethnobotany, and botanical illustration.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_bot_101',
        code: 'BOT 101',
        title: 'Foundations of Plant Biology & Anatomy',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Examine plant cells, meristems, vascular tissues (xylem and phloem), roots, stems, leaves, and the structural adaptations that let plants thrive on land.',
        syllabus: {
          academicBasis: 'Modeled on Cornell PLBIO 1110, UC Davis PLB 105 & ASCCC OER Botany',
          objectives: [
            'Identify plant cell organelles, cell walls, and the three major tissue systems (dermal, ground, vascular).',
            'Relate root, stem, and leaf anatomy to water transport, structural support, and gas exchange.',
            'Compare primary and secondary growth in herbaceous plants and woody trees.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'The Plant Cell, Plastids & Meristems', focus: 'Cellulose walls, vacuoles, chloroplasts, and apical vs. lateral meristems.' },
            { weeks: 'Weeks 4–6', topic: 'Roots, Stems & Vascular Architecture', focus: 'Xylem tracheids, phloem sieve tubes, monocot vs. eudicot stem arrangements.' },
            { weeks: 'Weeks 7–9', topic: 'Leaf Morphology, Stomata & Adaptations', focus: 'Mesophyll layers, cuticles, succulents, tendrils, and carnivorous traps.' },
            { weeks: 'Weeks 10–12', topic: 'Wood, Bark & Secondary Growth', focus: 'Vascular cambium, annual growth rings, heartwood, and cork cambium.' }
          ],
          project: 'Dissect 3 everyday grocery plants (e.g., celery stalk, onion bulb, flower stem) and sketch their visible vascular bundles and tissue layers.'
        },
        resources: [
          { title: 'LibreTexts OER: Botany (Ha, Morrow & Algiers)', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)', type: 'book', note: 'Complete open-access college botany textbooks and photo lab atlases', modules: [0, 1, 2, 3] },
          { title: 'OpenStax Biology 2e — Plant Structure & Function', url: 'https://openstax.org/details/books/biology-2e', type: 'book', note: 'Free peer-reviewed chapters on plant tissues, transport, and growth', modules: [0, 1] },
          { title: 'Royal Botanic Gardens, Kew (YouTube)', url: 'https://www.youtube.com/@kewgardens', type: 'video', note: 'Behind-the-scenes botanical science, plant anatomy, and glasshouse tours', modules: [2, 3] },
          { title: 'Botanical Society of America — Plant Science Resources', url: 'https://cms.botany.org/', type: 'article', note: 'Educational guides and plant anatomy galleries', modules: [1, 2] }
        ],
        modules: [
          'The Plant Cell, Plastids & Meristems',
          'Roots, Stems & Vascular Architecture',
          'Leaf Morphology, Stomata & Adaptations',
          'Wood, Bark & Secondary Growth'
        ]
      },
      {
        id: 'lib_bot_102',
        code: 'BOT 102',
        title: 'Plant Diversity & Evolutionary History',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Trace 470 million years of green evolution—from aquatic green algae and bryophytes to ferns, conifers, and the explosive radiation of flowering plants.',
        syllabus: {
          academicBasis: 'Modeled on UC Berkeley IB 102 & Harvard OEB Plant Evolution',
          objectives: [
            'Explain alternation of generations (gametophyte vs. sporophyte) across major plant lineages.',
            'Trace key evolutionary innovations: cuticle, vascular tissue, seeds, pollen, flowers, and fruit.',
            'Distinguish bryophytes, lycophytes, ferns, gymnosperms, and angiosperms in the field.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Green Algae to Bryophytes: Colonizing Land', focus: 'Mosses, liverworts, hornworts, and surviving desiccation without roots.' },
            { weeks: 'Weeks 4–6', topic: 'Seedless Vascular Plants: Clubmosses & Ferns', focus: 'Carboniferous coal forests, sori, spores, and fiddlehead unfurling.' },
            { weeks: 'Weeks 7–9', topic: 'Gymnosperms: Conifers, Cycads & Ginkgo', focus: 'Evolution of the seed and pollen grain; cones and living fossils.' },
            { weeks: 'Weeks 10–12', topic: 'Angiosperms: Flowers, Double Fertilization & Coevolution', focus: 'Why flowering plants dominate Earth; pollinator syndromes and fruit dispersal.' }
          ],
          project: 'Build a visual "4-Lineage Field Scavenger Hunt" photo log documenting one moss, one fern, one conifer, and one flowering plant near you.'
        },
        resources: [
          { title: 'LibreTexts: Introduction to Botany (Alexey Shipunov)', url: 'https://bio.libretexts.org/Bookshelves/Botany/Introduction_to_Botany_(Shipunov)', type: 'book', note: 'Clear phylogenetic walkthrough of plant groups and life cycles', modules: [0, 1, 2, 3] },
          { title: 'Crime Pays But Botany Doesn’t (YouTube)', url: 'https://www.youtube.com/@CrimePaysButBotanyDoesnt', type: 'video', note: 'Field-based plant evolution, flora walk-throughs, and taxonomy', modules: [1, 2, 3] },
          { title: 'Kew Science: Plants of the World Online (POWO)', url: 'https://powo.science.kew.org/', type: 'other', note: 'Global taxonomic database of over 1.4 million plant species', modules: [2, 3] },
          { title: 'In Defense of Plants — Podcast & Articles', url: 'https://www.indefenseofplants.com/', type: 'podcast', note: 'Deep dives into mosses, ferns, ancient conifers, and angiosperm oddities', modules: [0, 3] }
        ],
        modules: [
          'Green Algae to Bryophytes: Colonizing Land',
          'Seedless Vascular Plants: Clubmosses & Ferns',
          'Gymnosperms: Conifers, Cycads & Ginkgo',
          'Angiosperms: Flowers, Double Fertilization & Coevolution'
        ]
      },
      {
        id: 'lib_bot_201',
        code: 'BOT 201',
        title: 'Plant Physiology: Photosynthesis, Water & Hormones',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Understand how plants run on sunlight—exploring C3/C4/CAM photosynthesis, transpiration, sugar translocation, phytohormones, and circadian rhythms.',
        syllabus: {
          academicBasis: 'Modeled on Taiz & Zeiger Plant Physiology & UC Davis PLB 111',
          objectives: [
            'Compare C3, C4, and CAM photosynthetic pathways as adaptations to heat and aridity.',
            'Explain cohesion-tension water transport and pressure-flow phloem loading.',
            'Describe how auxin, gibberellin, cytokinin, ethylene, and abscisic acid coordinate growth and stress.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Light Reactions, Calvin Cycle & C3/C4/CAM Pathways', focus: 'Chlorophyll pigments, Rubisco, photorespiration, and desert succulent adaptations.' },
            { weeks: 'Weeks 4–6', topic: 'Water Relations, Transpiration & Mineral Nutrition', focus: 'Water potential, root pressure, stomatal guard cells, and soil macronutrients.' },
            { weeks: 'Weeks 7–9', topic: 'Plant Hormones & Tropisms', focus: 'Phototropism, gravitropism, fruit ripening (ethylene), and drought signaling (ABA).' },
            { weeks: 'Weeks 10–12', topic: 'Photoperiodism, Vernalization & Plant Defense', focus: 'How plants sense seasons, flower on time, and deploy chemical defenses.' }
          ],
          project: 'Run a 1-week windowsill experiment testing phototropism in sprouting beans or radish seedlings and chart stem curvature daily.'
        },
        resources: [
          { title: 'OpenStax Biology 2e — Photosynthesis & Plant Sensory Systems', url: 'https://openstax.org/details/books/biology-2e', type: 'book', note: 'Clear diagrams of light reactions, Calvin cycle, and phytohormones', modules: [0, 2, 3] },
          { title: 'Plant Physiology and Development (Taiz & Zeiger — Open Library)', url: 'https://openlibrary.org/works/OL2664625W/Plant_physiology', type: 'book', note: 'Premier university textbook on plant biochemistry and physiology', modules: [0, 1, 2] },
          { title: 'Missouri Botanical Garden — Plant Biology & Horticulture', url: 'https://www.missouribotanicalgarden.org/', type: 'article', note: 'Applied insights into water stress, soils, and seasonal plant behavior', modules: [1, 3] },
          { title: 'Kew Gardens Science & Research Videos (YouTube)', url: 'https://www.youtube.com/@kewgardens', type: 'video', note: 'Visual explanations of pollination, seed dormancy, and climate resilience', modules: [2, 3] }
        ],
        modules: [
          'Light Reactions, Calvin Cycle & C3/C4/CAM Pathways',
          'Water Relations, Transpiration & Mineral Nutrition',
          'Plant Hormones & Tropisms',
          'Photoperiodism, Vernalization & Plant Defense'
        ]
      },
      {
        id: 'lib_bot_210',
        code: 'BOT 210',
        title: 'Plant Systematics & Field Taxonomy',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Master the art of identifying unknown plants using dichotomous keys, floral formulas, major plant families (Asteraceae, Fabaceae, Poaceae, Rosaceae), and herbarium curation.',
        syllabus: {
          academicBasis: 'Modeled on Cornell Plant Systematics, Kew Herbarium & Botany in a Day',
          objectives: [
            'Use dichotomous keys and botanical terminology to identify local wildflowers and trees.',
            'Recognize 8+ major flowering plant families on sight by floral and vegetative patterns.',
            'Understand modern APG IV phylogenetic classification and herbarium specimen curation.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Botanical Terminology, Floral Formulas & Dichotomous Keys', focus: 'Leaf margins, phyllotaxy, symmetry, sepals, petals, stamens, and carpels.' },
            { weeks: 'Weeks 4–6', topic: 'Major Plant Families I: Asteraceae, Fabaceae & Rosaceae', focus: 'Composite flower heads, pea-family pods, and rose-family fruits.' },
            { weeks: 'Weeks 7–9', topic: 'Major Plant Families II: Poaceae, Lamiaceae & Brassicaceae', focus: 'Grasses, square-stemmed mints, and four-petaled mustards.' },
            { weeks: 'Weeks 10–12', topic: 'Herbaria, Pressing Specimens & Citizen Science Flora', focus: 'Creating archival herbarium vouchers and logging observations on iNaturalist.' }
          ],
          project: 'Identify 10 wild or garden plants in your neighborhood using iNaturalist and record each species’ family, leaf arrangement, and flower symmetry.'
        },
        resources: [
          { title: 'iNaturalist — Global Flora Identification & Citizen Science', url: 'https://www.inaturalist.org/', type: 'other', note: 'Practice field IDs and learn from botanists worldwide', modules: [0, 3] },
          { title: 'Plants of the World Online (Kew Gardens)', url: 'https://powo.science.kew.org/', type: 'other', note: 'Authoritative family keys, species descriptions, and range maps', modules: [1, 2] },
          { title: 'Botany in a Day (Thomas J. Elpel — Open Library)', url: 'https://openlibrary.org/works/OL8252414W/Botany_in_a_Day', type: 'book', note: 'Beloved patterns-method guide to recognizing plant families fast', modules: [0, 1, 2] },
          { title: 'Crime Pays But Botany Doesn’t — Field Taxonomy (YouTube)', url: 'https://www.youtube.com/@CrimePaysButBotanyDoesnt', type: 'video', note: 'Unfiltered field identification of plant families in wild habitats', modules: [1, 2, 3] }
        ],
        modules: [
          'Botanical Terminology, Floral Formulas & Dichotomous Keys',
          'Major Plant Families I: Asteraceae, Fabaceae & Rosaceae',
          'Major Plant Families II: Poaceae, Lamiaceae & Brassicaceae',
          'Herbaria, Pressing Specimens & Citizen Science Flora'
        ]
      },
      {
        id: 'lib_bot_220',
        code: 'BOT 220',
        title: 'Plant Ecology, Biomes & Mycorrhizal Networks',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Explore how plant communities assemble across Earth’s biomes—studying succession, fire ecology, plant-pollinator webs, and underground fungal symbioses.',
        syllabus: {
          academicBasis: 'Modeled on UW Plant Ecology & Kew State of the World’s Plants',
          objectives: [
            'Connect climate, soil, and disturbance regimes to global vegetation biomes.',
            'Explain primary and secondary succession, competition, and facilitation in plant communities.',
            'Evaluate mycorrhizal symbioses, nitrogen fixation, and conservation threats to plant biodiversity.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Global Biomes, Climate Envelopes & Soil Ecology', focus: 'Tundra to tropical rainforest; how precipitation and soils shape flora.' },
            { weeks: 'Weeks 4–6', topic: 'Ecological Succession, Fire & Disturbance', focus: 'Pioneer species, climax myths, serotinous cones, and prairie fire regimes.' },
            { weeks: 'Weeks 7–9', topic: 'Mycorrhizae, Pollinators & Seed Dispersers', focus: 'Arbuscular vs. ectomycorrhizal fungi, nitrogen-fixing rhizobia, and mutualisms.' },
            { weeks: 'Weeks 10–12', topic: 'Invasive Species, Restoration & Conservation Botany', focus: 'Seed banks (Millennium Seed Bank), native restoration, and climate shifts.' }
          ],
          project: 'Survey a local park or trail edge and note 5 native vs. non-native species, mapping which microhabitats (sun, shade, disturbed soil) they occupy.'
        },
        resources: [
          { title: 'Kew Gardens: State of the World’s Plants and Fungi', url: 'https://www.kew.org/science', type: 'article', note: 'Annual global reports on plant biodiversity, fungi, and conservation', modules: [0, 3] },
          { title: 'In Defense of Plants — Ecology & Conservation Podcast', url: 'https://www.indefenseofplants.com/', type: 'podcast', note: 'Interviews with field ecologists on fire, prairies, and mycorrhizae', modules: [1, 2, 3] },
          { title: 'Entangled Life (Merlin Sheldrake — Open Library)', url: 'https://openlibrary.org/works/OL20832872W/Entangled_Life', type: 'book', note: 'Accessible deep dive into mycorrhizal networks and fungal-plant symbiosis', modules: [2] },
          { title: 'New York Botanical Garden — Plant Science & Conservation', url: 'https://www.nybg.org/plant-research-and-conservation/', type: 'article', note: 'Research updates on forest ecology, climate change, and rare flora', modules: [0, 3] }
        ],
        modules: [
          'Global Biomes, Climate Envelopes & Soil Ecology',
          'Ecological Succession, Fire & Disturbance',
          'Mycorrhizae, Pollinators & Seed Dispersers',
          'Invasive Species, Restoration & Conservation Botany'
        ]
      },
      {
        id: 'lib_bot_401',
        code: 'BOT 401',
        title: 'Senior Capstone: Local Flora Field Guide',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize anatomy, taxonomy, and ecology by creating an illustrated or photographed mini-flora of 15–20 species from your local ecosystem.',
        syllabus: {
          academicBasis: 'Modeled on Undergraduate Field Botany Practica & Herbarium Projects',
          objectives: [
            'Conduct structured botanical field observations across a chosen local habitat.',
            'Compile accurate taxonomic descriptions, family keys, and ecological notes for 15+ species.',
            'Present your findings as a polished digital or printable neighborhood field guide.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–4', topic: 'Site Selection & Field Observation Protocol', focus: 'Choose a park, trail, or garden plot and log initial species sightings.' },
            { weeks: 'Weeks 5–8', topic: 'Taxonomic Verification & Ecological Profiles', focus: 'Verify IDs via keys/iNaturalist and note pollinators, soils, and native status.' },
            { weeks: 'Weeks 9–12', topic: 'Assembling & Illustrating Your Mini-Flora', focus: 'Organize by plant family with photos or sketches and a mini dichotomous key.' }
          ],
          project: 'Publish a 15-species Local Flora Field Guide featuring scientific names, families, key ID traits, and one ecological story per plant.'
        },
        resources: [
          { title: 'iNaturalist — Creating a Personal Flora Project', url: 'https://www.inaturalist.org/', type: 'other', note: 'Track, map, and verify all your capstone species observations', modules: [0, 1] },
          { title: 'Harvard University Herbaria & Libraries', url: 'https://huh.harvard.edu/', type: 'other', note: 'Explore digitized historic herbarium sheets for voucher inspiration', modules: [1, 2] },
          { title: 'Biodiversity Heritage Library (BHL)', url: 'https://www.biodiversitylibrary.org/', type: 'other', note: 'Open-access archive of classic illustrated floras and botanical plates', modules: [2] }
        ],
        modules: [
          'Site Selection & Field Observation Protocol',
          'Taxonomic Verification & Ecological Profiles',
          'Assembling & Illustrating Your Mini-Flora'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_bot_305',
        code: 'BOT 305',
        title: 'Ethnobotany: Plants, Food, Medicine & Culture',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore the deep relationship between humans and plants—tracing crop domestication, spice routes, traditional plant medicines, fibers, and dyes.',
        syllabus: {
          academicBasis: 'Modeled on Harvard Ethnobotany & University of Hawaii Botany 105',
          objectives: [
            'Trace the geographic centers of origin of staple crops (wheat, rice, maize, potatoes, cacao).',
            'Understand how plant secondary metabolites (alkaloids, terpenes, phenolics) produce flavors and medicines.',
            'Appreciate Indigenous ecological knowledge and ethical bioprospecting.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Domestication & the World’s Staple Crops', focus: 'Vavilov centers, teosinte to maize, wild brassicas, and seed diversity.' },
            { weeks: 'Weeks 4–6', topic: 'Spices, Stimulants & Global Trade Histories', focus: 'Coffee, tea, cacao, black pepper, nutmeg, and botanical gardens in empire.' },
            { weeks: 'Weeks 7–9', topic: 'Medicinal Plants & Secondary Metabolites', focus: 'Salicylic acid (willow), quinine (cinchona), taxol, and plant chemical ecology.' },
            { weeks: 'Weeks 10–12', topic: 'Fibers, Natural Dyes & Indigenous Plant Stewardship', focus: 'Indigo, madder, flax, cotton, and respectful cultural stewardship.' }
          ],
          project: 'Audit 10 plant-derived items in your kitchen pantry and map their botanical families and geographic centers of origin.'
        },
        resources: [
          { title: 'Braiding Sweetgrass (Robin Wall Kimmerer — Open Library)', url: 'https://openlibrary.org/works/OL16808862W/Braiding_Sweetgrass', type: 'book', note: 'Poetic synthesis of Indigenous botanical wisdom and Western plant ecology', modules: [0, 3] },
          { title: 'The Botany of Desire (Michael Pollan — Open Library)', url: 'https://openlibrary.org/works/OL496032W/The_Botany_of_Desire', type: 'book', note: 'Engaging exploration of coevolution through apples, tulips, and potatoes', modules: [0, 1] },
          { title: 'Kew Gardens: Economic Botany & Useful Plants', url: 'https://www.kew.org/science', type: 'article', note: 'Research on medicinal plants, food security, and global crop relatives', modules: [1, 2] },
          { title: 'In Defense of Plants — Ethnobotany Episodes', url: 'https://www.indefenseofplants.com/', type: 'podcast', note: 'Stories of wild crop ancestors, spices, and plant chemistry', modules: [2, 3] }
        ],
        modules: [
          'Domestication & the World’s Staple Crops',
          'Spices, Stimulants & Global Trade Histories',
          'Medicinal Plants & Secondary Metabolites',
          'Fibers, Natural Dyes & Indigenous Plant Stewardship'
        ]
      },
      {
        id: 'lib_bot_315',
        code: 'BOT 315',
        title: 'Botanical Illustration & Scientific Drawing',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Combine art and close scientific observation—learning botanical graphite shading, watercolor washes, diagnostic floral dissections, and the history of florilegia.',
        syllabus: {
          academicBasis: 'Modeled on Kew School of Botanical Art & NYBG Botanical Illustration Program',
          objectives: [
            'Observe and measure plant proportions, venation, and symmetry with scientific accuracy.',
            'Use line weight, stippling, and watercolor layering to convey three-dimensional botanical form.',
            'Appreciate historic botanical illustrators from Maria Sibylla Merian to Pierre-Joseph Redouté.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'History of Botanical Art & Florilegia', focus: 'Herbals, voyage illustrators, and why hand drawing still outperforms photography.' },
            { weeks: 'Weeks 4–6', topic: 'Observational Line Drawing & Leaf Venation', focus: 'Contour accuracy, measuring proportions, and graphite tonal studies.' },
            { weeks: 'Weeks 7–9', topic: 'Floral Dissections & Diagnostic Details', focus: 'Drawing cross-sections of ovaries, stamens, seeds, and scale bars.' },
            { weeks: 'Weeks 10–12', topic: 'Botanical Watercolor & Composing a Plate', focus: 'Color matching natural greens, glazing washes, and final plate layout.' }
          ],
          project: 'Create one complete botanical study plate of a single plant showing its habit, leaf detail, and a magnified flower dissection.'
        },
        resources: [
          { title: 'Biodiversity Heritage Library — Historic Botanical Plates', url: 'https://www.biodiversitylibrary.org/', type: 'other', note: 'Thousands of high-resolution botanical illustrations to study and copy', modules: [0, 3] },
          { title: 'Kew Gardens: Botanical Art & Shirley Sherwood Gallery', url: 'https://www.kew.org/', type: 'article', note: 'Contemporary and historic botanical art collections', modules: [0, 3] },
          { title: 'The art and science of botanical illustration ft. Alice Tangerini, Smithsonian (Smithsonian Gardens)', url: 'https://www.youtube.com/watch?v=-1sIkiQXDE8', type: 'video', note: 'Step-by-step graphite shading and watercolor layering demos', modules: [1, 2, 3] }
        ],
        modules: [
          'History of Botanical Art & Florilegia',
          'Observational Line Drawing & Leaf Venation',
          'Floral Dissections & Diagnostic Details',
          'Botanical Watercolor & Composing a Plate'
        ]
      },
      {
        id: 'lib_bot_325',
        code: 'BOT 325',
        title: 'Dendrology: Biology & Identification of Trees',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Study the world’s forest giants—covering bark, buds, cones, winter twig ID, wood anatomy, old-growth forest dynamics, and urban forestry.',
        syllabus: {
          academicBasis: 'Modeled on Yale School of the Environment & Oregon State Dendrology',
          objectives: [
            'Identify broadleaf and coniferous trees in both summer (leaves) and winter (bark, twigs, buds).',
            'Understand how trees achieve extreme height and longevity (hydraulics, compartmentalization of decay).',
            'Evaluate the ecological role of urban canopies and old-growth forests.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Tree Architecture, Hydraulics & Longevity', focus: 'How redwoods lift water 100+ meters; bristlecone pines and clonal aspen groves.' },
            { weeks: 'Weeks 4–6', topic: 'Conifers: Pines, Spruces, Firs & Cypresses', focus: 'Needle bundles, cone scales, resin defenses, and boreal vs. montane forests.' },
            { weeks: 'Weeks 7–9', topic: 'Broadleaf Hardwoods & Winter Twig Identification', focus: 'Oaks, maples, birches, beeches; leaf scars, lenticels, and bark textures.' },
            { weeks: 'Weeks 10–12', topic: 'Old-Growth Dynamics & Urban Forestry', focus: 'Nurse logs, canopy stratification, and cooling cities with street trees.' }
          ],
          project: 'Create a mini winter/summer ID profile for 6 tree species growing along your favorite walking route.'
        },
        resources: [
          { title: 'The Songs of Trees (David George Haskell — Open Library)', url: 'https://openlibrary.org/works/OL17816117W/The_Songs_of_Trees', type: 'book', note: 'Lyrical science writing on tree biology and ecological networks', modules: [0, 3] },
          { title: 'Missouri Botanical Garden — Tree & Woody Plant Finder', url: 'https://www.missouribotanicalgarden.org/plantfinder/plantfindersearch.aspx', type: 'other', note: 'Detailed profiles of bark, leaves, cones, and hardiness zones', modules: [1, 2] },
          { title: 'Arbor Day Foundation — What Tree Is That?', url: 'https://www.arborday.org/trees/whattree/', type: 'other', note: 'Interactive dichotomous key for North American tree identification', modules: [1, 2] },
          { title: 'Field Station Dendrology Review Presentation (Jeremy Stovall)', url: 'https://www.youtube.com/watch?v=ZziOeOce3ws', type: 'video', note: 'University forestry field walks on twigs, bark, and conifers', modules: [1, 2, 3] }
        ],
        modules: [
          'Tree Architecture, Hydraulics & Longevity',
          'Conifers: Pines, Spruces, Firs & Cypresses',
          'Broadleaf Hardwoods & Winter Twig Identification',
          'Old-Growth Dynamics & Urban Forestry'
        ]
      },
      {
        id: 'lib_bot_335',
        code: 'BOT 335',
        title: 'Mycology & Lichenology for Botanists',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore Kingdom Fungi and symbiotic lichens—essential partners of plants—covering fungal life cycles, decomposition, mushroom morphology, and lichen bioindicators.',
        syllabus: {
          academicBasis: 'Modeled on Cornell Mycology & UC Berkeley Plant & Microbial Biology',
          objectives: [
            'Distinguish fungal cell walls, nutrition, and life cycles from those of plants.',
            'Identify major mushroom fruiting body structures and ecological guilds (saprotrophs, mycorrhizae, parasites).',
            'Recognize crustose, foliose, and fruticose lichens and their role as air-quality indicators.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Hyphae, Mycelium & Fungal Evolution', focus: 'Why fungi are closer to animals than plants; chitin walls and external digestion.' },
            { weeks: 'Weeks 4–6', topic: 'Macrofungi: Gills, Pores, Spore Prints & Guilds', focus: 'Basidiomycetes, ascomycetes, wood decay, and forest floor nutrient cycling.' },
            { weeks: 'Weeks 7–9', topic: 'Lichens: Composite Organisms & Symbiosis', focus: 'Fungal-algal-cyanobacterial partnerships and pioneer rock colonization.' },
            { weeks: 'Weeks 10–12', topic: 'Fungi in Human Culture, Ecology & Conservation', focus: 'Fermentation, mycoremediation, plant pathogens, and ethical foraging.' }
          ],
          project: 'Make a spore print from a store-bought portobello or oyster mushroom and document 3 lichen growth forms on local bark or stone.'
        },
        resources: [
          { title: 'MushroomExpert.com — Scientific Mushroom Key & Morphology', url: 'https://www.mushroomexpert.com/', type: 'article', note: 'Detailed taxonomy keys, spore print guides, and fungal ecology', modules: [0, 1] },
          { title: 'Kew Gardens: Fungi & Lichens Research', url: 'https://www.kew.org/science', type: 'article', note: 'Global fungal diversity reports and lichen conservation insights', modules: [2, 3] },
          { title: 'iNaturalist — Fungi & Lichens Observations', url: 'https://www.inaturalist.org/', type: 'other', note: 'Explore regional mushroom and lichen biodiversity', modules: [1, 2] },
          { title: 'Lichens - Natalie Howe (MAWDC 2/2/21) (Mycological Association of Washington DC)', url: 'https://www.youtube.com/watch?v=eWqyVcUDISQ', type: 'video', note: 'Recorded university talks on fungal biology and lichen symbiosis', modules: [0, 2, 3] }
        ],
        modules: [
          'Hyphae, Mycelium & Fungal Evolution',
          'Macrofungi: Gills, Pores, Spore Prints & Guilds',
          'Lichens: Composite Organisms & Symbiosis',
          'Fungi in Human Culture, Ecology & Conservation'
        ]
      }
    ]
  });
})(window);
