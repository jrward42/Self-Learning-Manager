/* ==========================================================================
   Curio — California Naturalist Learning Path Catalog
   Inspired by the UC California Naturalist Program (UC ANR / CalNat)
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  function yt(q) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  }
  function v(title, creator, platform, url) {
    return { title, creator, platform, url };
  }

  global.CurioLibrary.PATHS.push({
    id: 'lib_ca_naturalist',
    title: 'California Naturalist',
    degreeType: 'Certificate',
    icon: '🦅',
    color: 'terracotta',
    inspiredBy: 'Inspired by the UC California Naturalist Program (UC ANR / CalNat) & The California Naturalist Handbook',
    description:
      'Explore one of Earth’s 36 global biodiversity hotspots—mastering Grinnell field journaling, California geology and watersheds, native plant communities, wildfire ecology, wildlife tracking, and community stewardship.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_cn_101',
        code: 'CALNAT 101',
        title: 'California Natural History, Field Journaling & Citizen Science',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Learn to observe California’s extraordinary biodiversity like a trained field naturalist—practicing the Grinnell journal method, nature sketching, iNaturalist biodiversity logging, and Indigenous land acknowledgment.',
        syllabus: {
          summary:
            'Directly modeled on Chapter 1 and core field protocols of the UC California Naturalist Program, this foundational course explores why the California Floristic Province is a global biodiversity hotspot. You will adopt Joseph Grinnell’s scientific field-journaling method, learn John Muir Laws’s "I Notice, I Wonder, It Reminds Me Of" observation framework, and contribute verifiable biodiversity records via iNaturalist.',
          academicBasis: 'Modeled on UC California Naturalist Program (CalNat) & The California Naturalist Handbook (Ch. 1)',
          objectives: [
            'Explain why California’s varied topography, Mediterranean climate, and geology create unmatched endemic biodiversity.',
            'Maintain a structured Grinnell-style field notebook combining date, weather, habitat notes, sketches, and questions.',
            'Contribute research-grade biodiversity observations to iNaturalist and understand California’s deep Indigenous stewardship history.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'The California Floristic Province & Global Biodiversity Hotspot',
              focus:
                'Discover why California hosts over 6,500 native plant taxa (roughly one-third endemic!)—driven by colliding tectonic plates, coastal-to-alpine gradients, serpentine soils, and evolutionary isolation.',
              videos: [
                v('Introduction to the California Naturalist Program by Adina Merenlender', 'UC Environmental Stewards', 'YouTube', 'https://www.youtube.com/watch?v=U_9N8FZRWxg'),
                v('Biodiversity hotspot case study: California', 'California Academy of Sciences', 'YouTube', 'https://www.youtube.com/watch?v=q9W0Uqi4Y58')
              ],
              readings: [
                { type: 'Book', citation: 'de Nevers, G., Edelman, D. S. & Merenlender, A. The California Naturalist Handbook (UC Press), Ch. 1 ("California Natural History and the Role of Naturalists").', url: 'https://doi.org/10.3733/ucanr.8597' },
                { type: 'OER', citation: 'UC California Naturalist Program — Curriculum & Naturalist Resources.', url: 'https://calnat.ucanr.edu/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'The Grinnell Method & Nature Journaling with Curiosity',
              focus:
                'Practice UC Berkeley zoologist Joseph Grinnell’s century-old field-journal standard alongside John Muir Laws’s observational prompts ("I Notice, I Wonder, It Reminds Me Of") to sharpen attention to ecological patterns.',
              videos: [
                v('The Nature Journal Connection, Episode 1:  Introduction to Nature Journaling', 'John Muir Laws', 'YouTube', 'https://www.youtube.com/watch?v=0Fb65ZOjBDA')
              ],
              readings: [
                { type: 'Book', citation: 'Laws, J. M. The Laws Guide to Nature Drawing and Journaling (Heyday), Part I.', url: 'https://doi.org/10.59350/hjsw4-dws78' },
                { type: 'OER', citation: 'UC Berkeley Museum of Vertebrate Zoology — Grinnell Resurvey Project.', url: 'https://mvz.berkeley.edu/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Participatory Science: iNaturalist, eBird & BioBlitzes',
              focus:
                'Learn how community scientists power real peer-reviewed ecology—tracking invasive species, shifting phenology, and range expansions using iNaturalist, CalFlora, and City Nature Challenge BioBlitzes.',
              videos: [
                v('iNaturalist: Tracking for the Future | California Academy of Sciences', 'California Academy of Sciences', 'YouTube', 'https://www.youtube.com/watch?v=uuLvaPB2JYk')
              ],
              readings: [
                { type: 'OER', citation: 'iNaturalist — California Naturalist Project & Getting Started Guide.', url: 'https://www.inaturalist.org/' },
                { type: 'Article', citation: 'Merenlender, A. M. et al. (2016). "Evaluating environmental education, citizen science, and stewardship through naturalist programs." Conservation Biology 30(6): 1255–1265.', url: 'https://doi.org/10.26077/eyks-gb93' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Indigenous Stewardship & Deep Time in California Landscapes',
              focus:
                'Challenge the colonial myth of "untouched wilderness" by studying how over 100 California tribal nations actively tended oak savannas, meadows, marshes, and salmon streams for millennia.',
              videos: [
                v('Tending the Wild (Hour Long Special)', 'PBS SoCal', 'YouTube', 'https://www.youtube.com/watch?v=TbxLv9EEzs8')
              ],
              readings: [
                { type: 'Book', citation: 'Anderson, M. K. Tending the Wild: Native American Knowledge and the Management of California’s Natural Resources, Ch. 1–2.', url: 'https://doi.org/10.1525/9780520933101-014' },
                { type: 'OER', citation: 'Native Land Digital — Researching Indigenous Territories of California.', url: 'https://native-land.ca/' }
              ]
            }
          ],
          project:
            'Complete 4 weekly Grinnell-style field journal entries at a single local "sit spot" and upload 15 photographed species observations to iNaturalist.'
        },
        resources: [
          { title: 'UC California Naturalist Program (CalNat) Official Portal', url: 'https://calnat.ucanr.edu/', type: 'oer', note: 'Official UC ANR program guides, capstone examples, and naturalist networks', modules: [0, 2] },
          { title: 'iNaturalist — California Biodiversity & Citizen Science', url: 'https://www.inaturalist.org/', type: 'other', note: 'Log field observations and contribute to California ecology', modules: [2] },
          { title: 'UC Berkeley MVZ — Grinnell Resurvey Project', url: 'https://mvz.berkeley.edu/', type: 'article', note: 'See how 100-year-old naturalist field notes document climate shifts today', modules: [1] }
        ],
        recommendedBooks: [
          { title: 'The California Naturalist Handbook', author: 'Greg de Nevers, Deborah Stanger Edelman & Adina Merenlender (UC Press)', note: 'The official textbook of the UC California Naturalist Program.' },
          { title: 'The Laws Field Guide to the Sierra Nevada', author: 'John Muir Laws (Heyday)', note: 'Masterpiece illustrated field guide to California flora and fauna.' }
        ],
        modules: [
          'The California Floristic Province & Global Biodiversity Hotspot',
          'The Grinnell Method & Nature Journaling with Curiosity',
          'Participatory Science: iNaturalist, eBird & BioBlitzes',
          'Indigenous Stewardship & Deep Time in California Landscapes'
        ]
      },
      {
        id: 'lib_cn_201',
        code: 'CALNAT 201',
        title: 'California Geology, Climate & Watersheds',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Read California’s dramatic landforms and water systems—San Andreas transform tectonics, Sierra granite batholiths, Mediterranean winter rain and coastal fog, snowpack watersheds, and salmon streams.',
        syllabus: {
          summary:
            'California’s biodiversity begins with its restless geology and scarce water. Modeled on Chapters 2 and 4 of The California Naturalist Handbook, this core course connects plate tectonics (Coast Ranges, Sierra Nevada, Cascade volcanoes) to atmospheric rivers, coastal fog belts, groundwater basins, and the engineered vs. natural watersheds that sustain both cities and wild salmon.',
          academicBasis: 'Modeled on UC California Naturalist Handbook (Ch. 2 Geology & Ch. 4 Water) & USGS California',
          objectives: [
            'Identify California’s major geomorphic provinces and explain how subduction, transform faulting, and uplift shaped them.',
            'Explain Mediterranean winter-rain climate dynamics, atmospheric rivers, rain shadows, and coastal fog drip.',
            'Trace water from Sierra snowpack through riparian watersheds, deltas, and estuaries—and evaluate conservation challenges.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Colliding Plates: San Andreas Fault, Sierra Granite & Serpentine',
              focus:
                'Trace how the Farallon Plate subducted beneath North America—forging Yosemite’s granite batholith, scraping oceanic Franciscan melange and serpentine (California’s state rock) onto the Coast Ranges, and birthing the San Andreas Fault.',
              videos: [
                v('Geology of the Sierra Nevada (California, USA)', 'Geology with Solomon', 'YouTube', 'https://www.youtube.com/watch?v=PvAhL2Qxwcg'),
                v('Borderwall Botany & San Diego\'s Rarest Plant', 'Crime Pays But Botany Doesn\'t', 'YouTube', 'https://www.youtube.com/watch?v=QD6mVnBciIQ')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 2 ("Geology, Climate, and Soils").', url: 'https://doi.org/10.1525/9780520954618' },
                { type: 'Book', citation: 'McPhee, J. Assembling California (Farrar, Straus and Giroux).', url: 'https://doi.org/10.13136/2281-4582/2018.i11.337' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Mediterranean Climate, Atmospheric Rivers & Coastal Fog Belts',
              focus:
                'Understand the Pacific High pressure system that brings dry summers and winter storms, "Pineapple Express" atmospheric rivers, Sierra rain shadows creating deserts, and summer fog drip sustaining coastal redwoods.',
              videos: [
                v('What is an Atmospheric River?', 'Scripps Oceanography', 'YouTube', 'https://www.youtube.com/watch?v=NULrvr8pTBg')
              ],
              readings: [
                { type: 'OER', citation: 'Scripps Center for Western Weather and Water Extremes (CW3E) — Atmospheric Rivers.', url: 'https://cw3e.ucsd.edu/' },
                { type: 'Article', citation: 'Dawson, T. E. (1998). "Fog in the California redwood forest: ecosystem inputs and use by plants." Oecologia 117: 476–485.', url: 'https://doi.org/10.1007/s004420050683' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Watersheds, Riparian Corridors & California Salmonids',
              focus:
                'Follow a drop of water from headwater creeks to the Sacramento–San Joaquin Delta; study steelhead and Chinook salmon life cycles, beaver dam analogues restoring wet meadows, and dam-removal milestones (Klamath River).',
              videos: [
                v('First salmon in century reach Oregon\'s Klamath Basin after dam removal | VOA News', 'Voice of America', 'YouTube', 'https://www.youtube.com/watch?v=t6P_g2Si2jQ'),
                v('#37, Emily Fairfax - Beavers, Wildfires, Flooding & the Ecology of Watersheds', 'Todd Votteler', 'YouTube', 'https://www.youtube.com/watch?v=t7gQTDy7UIw')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 4 ("Water").', url: 'https://doi.org/10.1525/9780520412729-015' },
                { type: 'OER', citation: 'UC Water Resources — California Watersheds & Groundwater Primers.', url: 'https://water.ca.gov/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'California Water Policy, Groundwater & Climate Adaptation',
              focus:
                'Explore how aqueducts move snowpack south, the Sustainable Groundwater Management Act (SGMA), vernal pool wetlands, and nature-based floodplain reconnection.',
              videos: [
                v('California\'s Water Explained | KQED Newsroom', 'KQED News', 'YouTube', 'https://www.youtube.com/watch?v=RKs1QneIFcs')
              ],
              readings: [
                { type: 'Book', citation: 'Reisner, M. Cadillac Desert: The American West and Its Disappearing Water, Ch. 1–2.', url: 'https://digitalcommons.unl.edu/greatplainsresearch/129' },
                { type: 'OER', citation: 'PPIC Water Policy Center — California Water Briefing Papers.', url: 'https://www.ppic.org/water/' }
              ]
            }
          ],
          project:
            'Identify your own home watershed (from headwaters to ocean or sink), map its primary creek/river, and write a 1-page natural history profile of its geology and seasonal water flow.'
        },
        resources: [
          { title: 'Scripps CW3E — Atmospheric Rivers & California Weather', url: 'https://cw3e.ucsd.edu/', type: 'article', note: 'Real-time atmospheric river science and educational explainers', modules: [1] },
          { title: 'USGS California Geology & Fault Maps', url: 'https://www.usgs.gov/centers/california-water-science-center', type: 'oer', note: 'Open federal maps of California geology, watersheds, and stream gauges', modules: [0, 2] },
          { title: 'PPIC Water Policy Center — Open California Water Reports', url: 'https://www.ppic.org/water/', type: 'article', note: 'Clear, non-partisan primers on groundwater, snowpack, and ecosystems', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'Assembling California', author: 'John McPhee (Farrar, Straus and Giroux)', note: 'Pulitzer-level narrative geology of California’s tectonic origins.' },
          { title: 'Introduction to California Soils and Plants', author: 'Arthur R. Kruckeberg (UC Press)', note: 'Classic guide to serpentine and California’s geological flora.' }
        ],
        modules: [
          'Colliding Plates: San Andreas Fault, Sierra Granite & Serpentine',
          'Mediterranean Climate, Atmospheric Rivers & Coastal Fog Belts',
          'Watersheds, Riparian Corridors & California Salmonids',
          'California Water Policy, Groundwater & Climate Adaptation'
        ]
      },
      {
        id: 'lib_cn_210',
        code: 'CALNAT 210',
        title: 'California Plant Communities, Wildlife & Fire Ecology',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Recognize California’s signature ecosystems—coastal redwood forests, oak woodlands, chaparral, grasslands, and wetlands—while understanding wildfire regimes, cultural burning, and wildlife corridors.',
        syllabus: {
          summary:
            'Modeled on Chapters 3, 5, and 6 of The California Naturalist Handbook, this core course teaches you to read landscapes as interacting plant and animal communities. You will learn to distinguish coastal sage scrub from chaparral, understand why oak woodlands support over 300 vertebrate species, and compare healthy low-intensity fire regimes with modern megafires.',
          academicBasis: 'Modeled on UC California Naturalist Handbook (Ch. 3 Plants, Ch. 5 Forests & Ch. 6 Animals)',
          objectives: [
            'Identify 6+ major California plant communities by dominant indicator species and ecological drivers.',
            'Explain fire-adapted plant strategies (resprouting burls, obligate seeders, thick redwood bark) and why fire suppression altered Sierra forests.',
            'Understand wildlife corridors, apex predators (mountain lions), and urban-wildland coexistence.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Chaparral, Coastal Sage Scrub & Oak Woodlands',
              focus:
                'Compare drought-deciduous coastal sage scrub with evergreen sclerophyllous chaparral (manzanita, chamise, toyon), and explore why California’s 20 native oak species (coast live, valley, blue oak) anchor entire food webs.',
              videos: [
                v('California Chaparral: The Most Underrated Biome', 'Jack 4 the Planet', 'YouTube', 'https://www.youtube.com/watch?v=VB2qKm-hC1M')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 3 ("Plants").', url: 'https://doi.org/10.2307/3670640' },
                { type: 'OER', citation: 'CalFlora — California Plant Communities & Species Distribution Maps.', url: 'https://www.calflora.org/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Coast Redwoods, Giant Sequoias & Mixed Conifer Forests',
              focus:
                'Contrast coastal Sequoia sempervirens (fog-fed, tallest trees on Earth) with Sierra Sequoiadendron giganteum (most massive trees, reliant on fire-cleared mineral soil for seedlings), plus Douglas-fir and ponderosa pine forests.',
              videos: [
                v('Redwoods Shouldn\'t Be So Tall. Here\'s Why They Are', 'PBS Terra', 'YouTube', 'https://www.youtube.com/watch?v=-BVHSUMAWR4')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 5 ("Forests, Woodland, and Range Resources").', url: 'https://doi.org/10.1525/9780520954618' },
                { type: 'OER', citation: 'Save the Redwoods League — Redwood Forest Science & Climate Reports.', url: 'https://www.savetheredwoods.org/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'California Fire Ecology, Cultural Burning & Megafire Science',
              focus:
                'Differentiate Sierra frequent low-severity fire regimes from chaparral crown-fire regimes (where too-frequent fires convert shrubland to invasive grass); learn how Indigenous cultural burning and prescribed fire build resilience.',
              videos: [
                v('Is THIS the Real Reason More Homes Are Burning in Wildfires?', 'PBS Terra', 'YouTube', 'https://www.youtube.com/watch?v=Mt0vu9MvjCg')
              ],
              readings: [
                { type: 'Article', citation: 'Stephens, S. L. et al. (2020). "Fire and climate change: conserving seasonally dry forests is still possible." Frontiers in Ecology and the Environment 18(6): 354–360.', url: 'https://doi.org/10.1002/fee.2218' },
                { type: 'OER', citation: 'UC ANR Fire Network — California Fire Ecology & Cultural Burning Resources.', url: 'https://ucanr.edu/sites/fire/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'California Wildlife, Keystone Species & Urban Corridors',
              focus:
                'Explore how mountain lions (like Los Angeles’s famous P-22 and the Wallis Annenberg Wildlife Crossing), California condors, tule elk, and acorn woodpeckers navigate fragmented landscapes.',
              videos: [
                v('The World\'s Largest Wildlife Crossing Just Opened in L.A.', 'LA Times Studios', 'YouTube', 'https://www.youtube.com/watch?v=wmccG8CTnZE')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 6 ("Animals").', url: 'https://doi.org/10.2307/3670640' },
                { type: 'OER', citation: 'California Department of Fish and Wildlife (CDFW) — California Wildlife Habitat Relationships.', url: 'https://wildlife.ca.gov/Data/CWHR' }
              ]
            }
          ],
          project:
            'Visit two contrasting local plant communities (e.g., oak woodland vs. chaparral or riparian creek vs. grassland) and compare 5 indicator plants, canopy layers, and wildlife signs in each.'
        },
        resources: [
          { title: 'CalFlora — Wild California Plant Identification & Community Maps', url: 'https://www.calflora.org/', type: 'oer', note: 'Authoritative database of all wild plants growing in California', modules: [0, 1] },
          { title: 'UC ANR Fire Network — California Fire Science', url: 'https://ucanr.edu/sites/fire/', type: 'oer', note: 'University research on fire ecology, chaparral, and cultural burning', modules: [2] },
          { title: 'CDFW — California Wildlife & Biodiversity Data', url: 'https://wildlife.ca.gov/', type: 'article', note: 'State species profiles, condor recovery, and wildlife corridor maps', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'Introduction to California Plant Life (Rev. ed.)', author: 'Robert Ornduff, Phyllis M. Faber & Todd Keeler-Wolf (UC Press)', note: 'Beloved pocket guide to California’s plant communities.' }
        ],
        modules: [
          'Chaparral, Coastal Sage Scrub & Oak Woodlands',
          'Coast Redwoods, Giant Sequoias & Mixed Conifer Forests',
          'California Fire Ecology, Cultural Burning & Megafire Science',
          'California Wildlife, Keystone Species & Urban Corridors'
        ]
      },
      {
        id: 'lib_cn_401',
        code: 'CALNAT 401',
        title: 'Capstone: Community Stewardship & Interpretive Naturalist Project',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Modeled directly on the UC California Naturalist certification capstone—design and document an independent stewardship, habitat restoration, citizen-science, or interpretive trail-guide project.',
        syllabus: {
          summary:
            'Every certified California Naturalist completes a capstone project translating natural history knowledge into community impact. In this course, you will select one of the four official CalNat capstone tracks—Stewardship, Education/Interpretation, Participatory Science, or Program Support—and produce a polished project dossier ready to share.',
          academicBasis: 'Modeled directly on UC California Naturalist Certification Capstone Guidelines',
          objectives: [
            'Apply Freeman Tilden’s principles of effective nature interpretation to engage diverse audiences.',
            'Design a concrete stewardship, restoration, or participatory-science project rooted in local ecology.',
            'Document observations, ecological impact, and next steps in a shareable naturalist portfolio.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Choosing Your Capstone Track & Local Ecological Partner',
              focus:
                'Select from Stewardship, Interpretation/Education, or Participatory Science; define a local site or species focus and outline clear, achievable outcomes.',
              videos: [
                v('California Naturalist Capstone Project', 'Ginger Ivey', 'YouTube', 'https://www.youtube.com/watch?v=1Gilyi4RfmI')
              ],
              readings: [
                { type: 'OER', citation: 'UC CalNat — Official Capstone Project Guidelines & Examples.', url: 'https://calnat.ucanr.edu/' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Principles of Nature Interpretation & Science Storytelling',
              focus:
                'Study Freeman Tilden’s classic principles of interpretation (provoke curiosity rather than lecture!) and design a self-guided trail brochure, storymap, or BioBlitz protocol.',
              videos: [
                v('Freeman Tilden: Principles of Interpretation', 'Zoo Biology and Animal Behaviour', 'YouTube', 'https://www.youtube.com/watch?v=2M7iYhW3-T4')
              ],
              readings: [
                { type: 'Book', citation: 'Tilden, F. Interpreting Our Heritage (4th ed., University of North Carolina Press).', url: 'https://openlibrary.org/works/OL503666W' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Field Execution & Final Naturalist Presentation',
              focus:
                'Complete your field observations, interpretive trail guide, or stewardship report and reflect on how citizen naturalists strengthen local conservation.',
              videos: [
                v('Acterra Stewardship and Habitat Tracker Programs', 'Microsoft Bay Area', 'YouTube', 'https://www.youtube.com/watch?v=O4fwyQxmkJ4')
              ],
              readings: [
                { type: 'Book', citation: 'The California Naturalist Handbook, Ch. 8 ("Interpretation, Collaboration, and Citizen Science").', url: 'https://doi.org/10.1525/9780520412729-015' }
              ]
            }
          ],
          project:
            'Produce a complete California Naturalist Capstone Deliverable—such as an illustrated 6-stop Self-Guided Nature Walk Brochure for a local trail or a 30-species iNaturalist BioBlitz report.'
        },
        resources: [
          { title: 'UC California Naturalist — Capstone Project Gallery & Guides', url: 'https://calnat.ucanr.edu/', type: 'oer', note: 'Browse real stewardship and interpretive projects by California Naturalists', modules: [0, 2] },
          { title: 'iNaturalist — Creating a Local BioBlitz or Place Project', url: 'https://www.inaturalist.org/', type: 'other', note: 'Organize and map your capstone species observations', modules: [0, 2] }
        ],
        recommendedBooks: [
          { title: 'Interpreting Our Heritage', author: 'Freeman Tilden (University of North Carolina Press)', note: 'The timeless classic on inspiring curiosity as a naturalist.' }
        ],
        modules: [
          'Choosing Your Capstone Track & Local Ecological Partner',
          'Principles of Nature Interpretation & Science Storytelling',
          'Field Execution & Final Naturalist Presentation'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_cn_305',
        code: 'CALNAT 305',
        title: 'California Birding, Herpetology & Mammal Tracking',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Sharpen your field eyes and ears—studying Pacific Flyway birds (eBird & Merlin), California’s extraordinary endemic salamanders and reptiles, and reading mammal tracks, gaits, and sign.',
        syllabus: {
          summary:
            'California boasts over 650 bird species along the Pacific Flyway, world-famous ring-species salamanders (Ensatina), and elusive mammals that leave stories in mud and sand. This field-focused elective combines Cornell Lab of Ornithology tools with CaliforniaHerps and wildlife tracking science.',
          academicBasis: 'Inspired by Cornell Lab of Ornithology, UC Berkeley MVZ & CaliforniaHerps',
          objectives: [
            'Identify common California birds by visual field marks, habitat, silhouette, and song using Merlin and eBird.',
            'Recognize California’s iconic amphibians and reptiles (Ensatina salamanders, California newts, western fence lizards, rattlesnakes) and their ecological roles.',
            'Read mammal tracks, gaits (direct register, bounders, gallopers), and sign for coyotes, bobcats, deer, and raccoons.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Birding by Ear & Eye: The Pacific Flyway',
              focus:
                'Master the four keys to bird ID (size/shape, color pattern, behavior, habitat), practice acoustic birding with Cornell’s Merlin Bird ID, and trace seasonal migrations along California’s coastal wetlands and Central Valley.',
              videos: [
                v('Inside Birding: Size and Shape', 'Cornell Lab of Ornithology', 'YouTube', 'https://www.youtube.com/watch?v=ridajl8uic0')
              ],
              readings: [
                { type: 'OER', citation: 'Cornell Lab of Ornithology — All About Birds & eBird California.', url: 'https://www.allaboutbirds.org/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'California Amphibians: Newts, Treefrogs & Ring-Species Salamanders',
              focus:
                'Explore Ensatina eschscholtzii (a textbook evolutionary ring species encircling the Central Valley), toxic California newts, red-legged frogs, and vernal pool tiger salamanders.',
              videos: [
                v('Ensatina Salamanders Are Heading For a Family Split | Deep Look', 'Deep Look', 'YouTube', 'https://www.youtube.com/watch?v=GppCj4Al7Rg')
              ],
              readings: [
                { type: 'OER', citation: 'CaliforniaHerps.com — Comprehensive Guide to Amphibians & Reptiles of California.', url: 'https://californiaherps.com/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'California Reptiles: Lizards, Snakes & Desert Tortoises',
              focus:
                'Learn how Western fence lizards reduce Lyme disease prevalence in ticks, distinguish harmless gopher snakes from rattlesnakes, and explore Mojave desert tortoise adaptations.',
              videos: [
                v('This Lizard Cures Lyme Disease (in Ticks)', 'Bizarre Beasts', 'YouTube', 'https://www.youtube.com/watch?v=mGgg50OOHBo')
              ],
              readings: [
                { type: 'OER', citation: 'CaliforniaHerps.com — Reptiles of California Photo & Ecology Guide.', url: 'https://californiaherps.com/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Wildlife Tracking: Reading Mammal Tracks, Gaits & Sign',
              focus:
                'Tell canine tracks (coyote, fox—X-shaped negative space, claw marks) from feline tracks (bobcat, mountain lion—asymmetrical toes, no claws), and read browse marks, scat, and trails.',
              videos: [
                v('Mountain Lion Tracks Vs Coyote, Wolf, Dog, Elk and Deer Tracks', 'Cliff Gray', 'YouTube', 'https://www.youtube.com/watch?v=t8ObWBWU92o')
              ],
              readings: [
                { type: 'Book', citation: 'Elbroch, M. Mammal Tracks & Sign: A Guide to North American Species (2nd ed.).', url: 'https://doi.org/10.22621/cfn.v133i2.2405' }
              ]
            }
          ],
          project:
            'Log 15 bird species on eBird (or Merlin) during a 1-hour walk and sketch or photograph 3 wildlife signs (tracks, feathers, burrows, or woodpecker granary trees).'
        },
        resources: [
          { title: 'All About Birds & Merlin Bird ID (Cornell Lab)', url: 'https://www.allaboutbirds.org/', type: 'oer', note: 'Free identification guides, audio songs, and range maps for California birds', modules: [0] },
          { title: 'CaliforniaHerps — Guide to California Amphibians & Reptiles', url: 'https://californiaherps.com/', type: 'other', note: 'Unmatched photo and sound database of every California frog, salamander, lizard, and snake', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'The Sibley Field Guide to Birds of Western North America', author: 'David Allen Sibley (Knopf)', note: 'Gold-standard illustrated western birding guide.' }
        ],
        modules: [
          'Birding by Ear & Eye: The Pacific Flyway',
          'California Amphibians: Newts, Treefrogs & Ring-Species Salamanders',
          'California Reptiles: Lizards, Snakes & Desert Tortoises',
          'Wildlife Tracking: Reading Mammal Tracks, Gaits & Sign'
        ]
      },
      {
        id: 'lib_cn_315',
        code: 'CALNAT 315',
        title: 'Coastal, Tidepool & Marine Natural History of California',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore California’s 840-mile coastline—cold upwelling currents, rocky intertidal tidepools, bull and giant kelp forests, coastal estuaries, elephant seal rookeries, and migrating gray whales.',
        syllabus: {
          summary:
            'Powered by the cold, nutrient-rich California Current, the Golden State’s coast is one of the most productive marine ecosystems on Earth. Modeled on UC Santa Cruz, Monterey Bay Aquarium, and Bodega Marine Lab field courses, you will explore intertidal zonation, sea-star wasting and kelp dynamics, coastal estuaries, and Marine Protected Areas.',
          academicBasis: 'Inspired by UC Santa Cruz Coastal Science, Monterey Bay Aquarium & California MPAs',
          objectives: [
            'Explain why wind-driven coastal upwelling makes California’s chilly ocean extraordinarily rich in marine life.',
            'Recognize splash, high, mid, and low rocky intertidal zones and their signature invertebrates (ochre stars, giant green anemones, nudibranchs).',
            'Understand California’s statewide network of Marine Protected Areas (MPAs) and coastal marine mammal recoveries.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'The California Current, Upwelling & Kelp Forest Ecology',
              focus:
                'Trace how spring northwest winds pull deep, nutrient-rich water to the surface—fueling towering giant kelp (Macrocystis pyrifera) forests, sea otters, garibaldi, and leopard sharks.',
              videos: [
                v('Live Kelp Forest Cam | Monterey Bay Aquarium', 'Monterey Bay Aquarium', 'YouTube', 'https://www.youtube.com/watch?v=w3LjpFhySTg')
              ],
              readings: [
                { type: 'OER', citation: 'Monterey Bay Aquarium — Animals & Kelp Forest Natural History Guides.', url: 'https://www.montereybayaquarium.org/animals' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Rocky Intertidal Tidepools & Vertical Zonation',
              focus:
                'Walk from splash-zone periwinkles and acorn barnacles down through California mussel beds, ochre sea stars, hermit crabs, and purple sea urchins—practicing gentle tidepool etiquette.',
              videos: [
                v('This Adorable Sea Slug Is a Sneaky Little Thief | Deep Look', 'Deep Look', 'YouTube', 'https://www.youtube.com/watch?v=KLVfWKxtfow')
              ],
              readings: [
                { type: 'Book', citation: 'Ricketts, E. F., Calvin, J. & Hedgpeth, J. W. Between Pacific Tides (5th ed., Stanford University Press).', url: 'https://doi.org/10.1017/s0025315400042491' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Marine Mammals: Gray Whales, Elephant Seals & Sea Otters',
              focus:
                'Follow the 12,000-mile gray whale migration past California headlands, Año Nuevo’s northern elephant seal rookeries (a stunning recovery from near-extinction), and harbor seals.',
              videos: [
                v('Año Nuevo State Park - Elephant Seal Guided Walks', 'Año Nuevo State Park', 'YouTube', 'https://www.youtube.com/watch?v=AfAJGqy90NE')
              ],
              readings: [
                { type: 'OER', citation: 'NOAA Channel Islands & Monterey Bay National Marine Sanctuaries.', url: 'https://montereybay.noaa.gov/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Coastal Estuaries, Salt Marshes & California’s MPA Network',
              focus:
                'Discover why coastal estuaries (Elkhorn Slough, San Francisco Bay, Tijuana Estuary) are vital fish nurseries and carbon sinks, and how California’s 124 Marine Protected Areas restore biodiversity.',
              videos: [
                v('California Marine Protected Area - Elkhorn Slough Reserve', 'Karen Carlson', 'YouTube', 'https://www.youtube.com/watch?v=TooTFXCPu5g')
              ],
              readings: [
                { type: 'OER', citation: 'California Marine Protected Areas (MPAs) — Interactive Map & Science.', url: 'https://wildlife.ca.gov/Conservation/Marine/MPAs' }
              ]
            }
          ],
          project:
            'Look up a local California tide chart for a minus tide and plan a tidepool field guide profiling 8 intertidal organisms by zone and survival adaptation.'
        },
        resources: [
          { title: 'Monterey Bay Aquarium — California Marine Life Guide', url: 'https://www.montereybayaquarium.org/animals', type: 'oer', note: 'Rich species profiles of kelp forests, tidepools, and coastal mammals', modules: [0, 1, 2] },
          { title: 'California Marine Protected Areas (CDFW)', url: 'https://wildlife.ca.gov/Conservation/Marine/MPAs', type: 'article', note: 'Explore California’s 124 protected coastal reserves', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'Between Pacific Tides (5th ed.)', author: 'Edward F. Ricketts, Jack Calvin & Joel W. Hedgpeth (Stanford University Press)', note: 'The legendary, poetic classic of California intertidal natural history.' }
        ],
        modules: [
          'The California Current, Upwelling & Kelp Forest Ecology',
          'Rocky Intertidal Tidepools & Vertical Zonation',
          'Marine Mammals: Gray Whales, Elephant Seals & Sea Otters',
          'Coastal Estuaries, Salt Marshes & California’s MPA Network'
        ]
      },
      {
        id: 'lib_cn_325',
        code: 'CALNAT 325',
        title: 'California Deserts, Sierra Nevada & Sky Islands',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Journey across California’s dramatic extremes—from Mojave Joshua trees, Sonoran superblooms, and Great Basin sagebrush to Sierra Nevada alpine life zones and ancient bristlecone pines.',
        syllabus: {
          summary:
            'Few places on Earth pack 14,500-foot alpine peaks and below-sea-level desert basins within 85 miles of each other. This elective explores the ecological and evolutionary wonders of California’s three deserts (Mojave, Sonoran/Colorado, Great Basin) alongside the Sierra Nevada’s vertical elevation zones and desert "sky islands."',
          academicBasis: 'Inspired by UC Natural Reserve System (Granite Mountains, White Mountain) & Mojave Desert Land Trust',
          objectives: [
            'Distinguish California’s three deserts (Mojave, Sonoran, Great Basin) by elevation, rainfall timing, and indicator plants.',
            'Explain desert survival adaptations in plants (creosote, Joshua tree/yucca moth mutualism, ephemeral superblooms) and animals (kangaroo rats, desert tortoises).',
            'Map the Sierra Nevada’s five vertical life zones from foothill woodland to alpine fell-fields and ancient bristlecone pines.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'California’s Three Deserts: Mojave, Sonoran & Great Basin',
              focus:
                'Learn how rain shadows create three distinct deserts—warm low-elevation Sonoran (ocotillo, palo verde), mid-elevation Mojave (Joshua trees, Death Valley), and cold high-elevation Great Basin (big sagebrush, Mono Lake).',
              videos: [
                v('The Great Basin: Why America\'s Largest Desert Defies Geography', 'Geography By Geoff', 'YouTube', 'https://www.youtube.com/watch?v=vCjdc8Mt4RI')
              ],
              readings: [
                { type: 'OER', citation: 'National Park Service — Mojave, Joshua Tree & Death Valley Natural History.', url: 'https://www.nps.gov/jotr/learn/nature/index.htm' },
                { type: 'Book', citation: 'Schoenherr, A. A. A Natural History of California (2nd ed., UC Press), Ch. 10 ("The Deserts").', url: 'https://openlibrary.org/works/OL19744672W' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Desert Adaptations: Superblooms, Yucca Moths & Kangaroo Rats',
              focus:
                'Marvel at obligate mutualism between Joshua trees and yucca moths, seed-bank dormancy producing rare desert superblooms, creosote clonal rings 11,000 years old, and kangaroo rats that never drink liquid water.',
              videos: [
                v('These \'Resurrection Plants\' Spring Back to Life in Seconds | Deep Look', 'Deep Look', 'YouTube', 'https://www.youtube.com/watch?v=eoFGKlZMo2g')
              ],
              readings: [
                { type: 'Article', citation: 'Pellmyr, O. (2003). "Yuccas, Yucca Moths, and Coevolution: A Review." Annals of the Missouri Botanical Garden 90(1): 35–55.', url: 'https://doi.org/10.1371/journal.pone.0025628' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Sierra Nevada Life Zones: Foothills to Alpine Glaciers',
              focus:
                'Ascend the western slope of the Sierra Nevada through Foothill Woodland, Lower & Upper Montane conifer belts, Subalpine whitebark pines, and Alpine tundra—meeting American pikas, Clark’s nutcrackers, and glacial tarns.',
              videos: [
                v('Mountain Yellow-Legged Frogs - Yosemite Nature Notes - Episode 32', 'yosemitenationalpark', 'YouTube', 'https://www.youtube.com/watch?v=JblxFD6kxKM')
              ],
              readings: [
                { type: 'Book', citation: 'Storer, T. I., Usinger, R. L. & Lukas, D. Sierra Nevada Natural History (Rev. ed., UC Press).', url: 'https://doi.org/10.1016/j.scitotenv.2017.01.196' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Sky Islands, Bristlecone Pines & Climate Refugia',
              focus:
                'Explore the White Mountains’ 4,800-year-old Great Basin bristlecone pines, isolated desert mountain "sky islands," and how conservationists identify climate refugia as species shift upslope.',
              videos: [
                v('This WAS The Oldest Tree In The World!', 'MyLifeOutdoors', 'YouTube', 'https://www.youtube.com/watch?v=MT6FNICWWFo')
              ],
              readings: [
                { type: 'OER', citation: 'UC Natural Reserve System — Desert & Mountain Field Stations.', url: 'https://ucnrs.org/' }
              ]
            }
          ],
          project:
            'Create an elevation-transect diagram from Death Valley (−282 ft) to Mount Whitney (14,505 ft) marking 5 distinct habitats and 2 indicator species per zone.'
        },
        resources: [
          { title: 'UC Natural Reserve System — 41 Wild California Field Stations', url: 'https://ucnrs.org/', type: 'oer', note: 'Explore UC research reserves from the Mojave Desert to the High Sierra', modules: [0, 3] },
          { title: 'National Park Service — Joshua Tree, Death Valley & Yosemite Nature', url: 'https://www.nps.gov/jotr/learn/nature/index.htm', type: 'article', note: 'Field natural history guides on desert ecology and Sierra life zones', modules: [0, 1, 2] }
        ],
        recommendedBooks: [
          { title: 'A Natural History of California (2nd ed.)', author: 'Allan A. Schoenherr (University of California Press)', note: 'The definitive, comprehensive natural history of every California region.' }
        ],
        modules: [
          'California’s Three Deserts: Mojave, Sonoran & Great Basin',
          'Desert Adaptations: Superblooms, Yucca Moths & Kangaroo Rats',
          'Sierra Nevada Life Zones: Foothills to Alpine Glaciers',
          'Sky Islands, Bristlecone Pines & Climate Refugia'
        ]
      }
    ]
  });
})(window);
