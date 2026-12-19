/* ==========================================================================
   Curio — California Master Gardener Learning Path Catalog
   Inspired by the UC Master Gardener Program (UC ANR)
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
    id: 'lib_master_gardener',
    title: 'California Master Gardener',
    degreeType: 'Certificate',
    icon: '🌻',
    color: 'gold',
    inspiredBy: 'Inspired by the UC Master Gardener Program (UC Agriculture & Natural Resources / UC IPM)',
    description:
      'Science-based horticulture for California’s Mediterranean climate—covering living soils, composting, plant propagation, UC Integrated Pest Management (IPM), water-wise irrigation, native habitat gardening, and edible crops.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_mg_101',
        code: 'MG 101',
        title: 'Soil Science, Composting & Plant Nutrition',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Master the foundation of every thriving California garden—soil texture (clay, silt, sand), structure, soil pH, the microbial soil food web, hot composting, vermicomposting, and responsible nutrient management.',
        syllabus: {
          summary:
            'Modeled on the core soil-science training of the UC Master Gardener Program, this course teaches you to read and steward California’s famously diverse soils—from heavy coastal clay to alkaline desert sands. You will learn jar texture testing, how organic matter builds crumbly soil aggregates, how nitrogen/phosphorus/potassium move in soil, and how to turn kitchen and yard waste into rich finished compost.',
          academicBasis: 'Inspired by UC ANR California Master Gardener Handbook (Ch. 2–3) & UC Davis SoilWeb',
          objectives: [
            'Diagnose soil texture, drainage, compaction, and pH using simple field and lab tests.',
            'Explain how organic matter, mycorrhizae, and the soil food web improve both clay drainage and sandy water retention.',
            'Manage hot aerobic compost piles (C:N ratio ~30:1), worm bins, and sheet mulching safely and effectively.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Soil Texture, Structure, Porosity & California Soil Types',
              focus:
                'Distinguish sand, silt, and clay particle sizes (and why you never add sand to clay to "loosen" it—that makes concrete!), test infiltration rates, and explore California’s regional soil series using UC Davis SoilWeb.',
              videos: [
                v('Love Your Santa Clara County Clay', 'UC Master Gardeners of Santa Clara County', 'YouTube', 'https://www.youtube.com/watch?v=mzd3LoDOdFY'),
                v('Testing Soil Texture - Mason Jar Soil Test', 'Growit Buildit', 'YouTube', 'https://www.youtube.com/watch?v=77kQPIx-sIQ')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Soil and Water Management for Home Gardens (Free Publication).', url: 'https://mg.ucanr.edu/Gardening/Soil/' },
                { type: 'OER', citation: 'UC Davis California Soil Resource Lab — SoilWeb Interactive Map.', url: 'https://casoilresource.lawr.ucdavis.edu/gmap/' },
                { type: 'Book', citation: 'Pitten, D. R. (ed.). California Master Gardener Handbook (2nd ed., UC ANR), Ch. 2 ("Soil and Fertilizer Management").', url: 'https://scholarworks.smith.edu/theses/627' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'The Living Soil Food Web, pH & Essential Nutrients',
              focus:
                'Examine how soil bacteria, fungi, protozoa, and earthworms cycle nutrients; read soil pH nutrient-availability charts (especially iron chlorosis in alkaline California soils); and distinguish mobile vs. immobile nutrient deficiencies.',
              videos: [
                v('Soil Food Web 2.0: The Science of Healthy Soil with Jeff Lowenfels', 'KIS Organics', 'YouTube', 'https://www.youtube.com/watch?v=5x9hpXo6sfg'),
                v('Fertilizing Summer Vegetable Gardens Organically', 'Urban Farmstead', 'YouTube', 'https://www.youtube.com/watch?v=5REItIg6ifo')
              ],
              readings: [
                { type: 'OER', citation: 'UC IPM — Abiotic Disorders: Nutrient Deficiencies & Soil Salinity.', url: 'https://ipm.ucanr.edu/' },
                { type: 'Book', citation: 'Lowenfels, J. & Lewis, W. Teaming with Microbes: The Organic Gardener’s Guide to the Soil Food Web.', url: 'https://doi.org/10.2307/4452092' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Aerobic Composting, Vermicomposting & Sheet Mulching',
              focus:
                'Balance carbon-rich "browns" and nitrogen-rich "greens" (30:1 C:N ratio) for thermophilic composting that kills weed seeds; troubleshoot odors or slow piles; and use cardboard-and-woodchip sheet mulching to replace thirsty turfgrass.',
              videos: [
                v('Composting for Soil Health', 'UC Master Gardener Program', 'YouTube', 'https://www.youtube.com/watch?v=sg_LJqM11T4'),
                v('3) Lawn Removal', 'UC Master Gardeners of Monterey Bay', 'YouTube', 'https://www.youtube.com/watch?v=06fwvUTubic')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR Publication 8367 — Composting Is Good for Your Garden and the Environment.', url: 'https://anrcatalog.ucanr.edu/' },
                { type: 'Book', citation: 'California Master Gardener Handbook (2nd ed.), Ch. 4 ("Composting").', url: 'https://doi.org/10.56021/9781421451855' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Cover Crops, Biochar & Sustainable Soil Stewardship',
              focus:
                'Use cool-season California cover crops (fava beans, crimson clover, vetch, oats) to fix atmospheric nitrogen, prevent winter erosion, and support beneficial insects—while avoiding over-tilling that destroys fungal hyphae.',
              videos: [
                v('Cover Cropping for Soil Health | No-Till and Low-Till Strategies', 'No-Till Growers', 'YouTube', 'https://www.youtube.com/watch?v=XQMJK9UYOF4')
              ],
              readings: [
                { type: 'OER', citation: 'UC SAREP — Cover Crops Database for California Climates.', url: 'https://sarep.ucdavis.edu/covercrop' },
                { type: 'Article', citation: 'Chalker-Scott, L. (2007). "Impact of Mulches on Landscape Plants and the Environment — A Review." Journal of Environmental Horticulture 25(4): 239–249.', url: 'https://doi.org/10.24266/0738-2898-25.4.239' }
              ]
            }
          ],
          project:
            'Perform a mason-jar soil texture test and percolation drainage test on a soil sample from your yard or neighborhood, then write a 1-page soil-improvement plan.'
        },
        resources: [
          { title: 'UC Master Gardener Program — Soils, Composting & Gardening Portal', url: 'https://mg.ucanr.edu/', type: 'oer', note: 'Official research-backed UC ANR gardening guides and county workshops', modules: [0, 1, 2, 3] },
          { title: 'UC Davis SoilWeb — Interactive California Soil Survey Map', url: 'https://casoilresource.lawr.ucdavis.edu/gmap/', type: 'other', note: 'Look up the exact soil series beneath your home or garden', modules: [0] },
          { title: 'UC SAREP Cover Crops Database', url: 'https://sarep.ucdavis.edu/covercrop', type: 'oer', note: 'Choose nitrogen-fixing cover crops suited to your California climate zone', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'California Master Gardener Handbook (2nd ed.)', author: 'Dennis R. Pittenger, ed. (UC ANR Publication 3382)', note: 'The official bible of California science-based home horticulture.' },
          { title: 'How Plants Work: The Science Behind the Amazing Things Plants Do', author: 'Linda Chalker-Scott (Timber Press)', note: 'Evidence-based myth-busting horticulture for curious gardeners.' }
        ],
        modules: [
          'Soil Texture, Structure, Porosity & California Soil Types',
          'The Living Soil Food Web, pH & Essential Nutrients',
          'Aerobic Composting, Vermicomposting & Sheet Mulching',
          'Cover Crops, Biochar & Sustainable Soil Stewardship'
        ]
      },
      {
        id: 'lib_mg_102',
        code: 'MG 102',
        title: 'California Plant Science, Propagation & Pruning',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Apply practical botany to everyday gardening—understanding Sunset climate zones, microclimates, seed germination, stem cuttings, grafting, and structural pruning of trees and shrubs.',
        syllabus: {
          summary:
            'Why does a plant that thrives in Santa Barbara struggle 20 miles inland in Pasadena? This course pairs practical plant physiology with California’s unique Sunset climate zones, propagation science (seeds, divisions, softwood/hardwood cuttings), and the biology of pruning cuts (branch collars, apical dominance, and fruit-tree training).',
          academicBasis: 'Inspired by UC ANR Master Gardener Core Botany, Propagation & Pruning Modules',
          objectives: [
            'Use Sunset Climate Zones and USDA Hardiness Zones alongside yard microclimates to match "right plant, right place."',
            'Propagate plants reliably from seed (scarification/stratification), stem cuttings, layering, and division.',
            'Make biologically sound heading vs. thinning pruning cuts that preserve branch collars and tree health.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'California Microclimates, Sunset Zones & Plant Physiology',
              focus:
                'Contrast USDA winter-minimum zones with Sunset’s 24 Western climate zones accounting for coastal fog, summer heat, elevation, and Santa Ana winds; map sun/shade and frost pockets in a yard.',
              videos: [
                v('The New California Landscape: Maintaining an Existing Landscape', 'UC Master Gardener Program', 'YouTube', 'https://www.youtube.com/watch?v=tPLPz5a1Vk4'),
                v('Botany for Gardeners', 'UCCE Central Sierra', 'YouTube', 'https://www.youtube.com/watch?v=j--BUTXDcK0')
              ],
              readings: [
                { type: 'Book', citation: 'California Master Gardener Handbook (2nd ed.), Ch. 1 ("Introduction to Horticulture & Botany").', url: 'https://doi.org/10.56021/9781421451855' },
                { type: 'Book', citation: 'Brenzel, K. N. (ed.). The New Sunset Western Garden Book — Climate Zone Maps.', url: 'https://doi.org/10.2307/1223916' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Sexual Propagation: Seed Dormancy, Germination & Seed Saving',
              focus:
                'Break seed dormancy using cold stratification, scarification, or smoke-water (for California natives); prevent damping-off fungus; and save open-pollinated heirloom seeds.',
              videos: [
                v('New Master Gardener Class Propagation Part 1', 'UC Master Gardeners of San Luis Obispo County', 'YouTube', 'https://www.youtube.com/watch?v=SIvSUQHFaAo')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Plant Propagation & Seed Starting Guides.', url: 'https://mg.ucanr.edu/' },
                { type: 'Book', citation: 'Ashworth, S. Seed to Seed: Seed Saving and Growing Techniques for Vegetable Gardeners.', url: 'https://doi.org/10.5962/bhl.title.123225' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Asexual Propagation: Cuttings, Division, Layering & Grafting',
              focus:
                'Clone favorite perennials, herbs, and succulents via softwood/semi-hardwood stem cuttings, rooting hormones (auxin), root division, air layering, and basic citrus/fruit-tree grafting concepts.',
              videos: [
                v('New Master Gardener Class Propagation Part 1', 'UC Master Gardeners of San Luis Obispo County', 'YouTube', 'https://www.youtube.com/watch?v=SIvSUQHFaAo')
              ],
              readings: [
                { type: 'Book', citation: 'California Master Gardener Handbook (2nd ed.), Ch. 5 ("Plant Propagation").', url: 'https://doi.org/10.21273/horttech.4.2.181' },
                { type: 'Book', citation: 'Toogood, A. (ed.). RHS Propagating Plants: How to Create New Plants for Free.', url: 'https://doi.org/10.55277/researchhub.cfky7vtc.1' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'The Science of Pruning: Branch Collars, Fruit Trees & Shrubs',
              focus:
                'Understand apical dominance, why "topping" ruins trees, how to locate the branch bark ridge and branch collar for clean healing, and when to prune winter-dormant fruit trees vs. spring-blooming ornamentals.',
              videos: [
                v('Fruit Tree Pruning Basics Feb 2022', 'UC Master Gardeners Monterey & Santa Cruz Counties', 'YouTube', 'https://www.youtube.com/watch?v=e3TKU_Iqny0')
              ],
              readings: [
                { type: 'OER', citation: 'UC Home Orchard — Training and Pruning Fruit Trees (Free Guide).', url: 'https://homeorchard.ucanr.edu/' },
                { type: 'Book', citation: 'Gilman, E. F. An Illustrated Guide to Pruning (3rd ed.), Ch. 1–4.', url: 'https://doi.org/10.5962/bhl.title.34695' }
              ]
            }
          ],
          project:
            'Map your yard, balcony, or local park’s microclimates (full sun, afternoon shade, wind tunnel, frost pocket) and successfully root 2 cuttings or germinate 2 seed trays.'
        },
        resources: [
          { title: 'UC Home Orchard — Pruning, Grafting & Chill-Hour Guides', url: 'https://homeorchard.ucanr.edu/', type: 'oer', note: 'Free UC ANR university portal on backyard fruit trees and pruning', modules: [2, 3] },
          { title: 'Love Your Santa Clara County Clay (UC Master Gardeners of Santa Clara County)', url: 'https://www.youtube.com/watch?v=mzd3LoDOdFY', type: 'video', note: 'Recorded UC Master Gardener county workshop on California soils and gardening', modules: [0, 1, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'The New Sunset Western Garden Book', author: 'Kathleen Norris Brenzel, ed. (Time Home Entertainment)', note: 'Indispensable climate-zone encyclopedia for California gardeners.' }
        ],
        modules: [
          'California Microclimates, Sunset Zones & Plant Physiology',
          'Sexual Propagation: Seed Dormancy, Germination & Seed Saving',
          'Asexual Propagation: Cuttings, Division, Layering & Grafting',
          'The Science of Pruning: Branch Collars, Fruit Trees & Shrubs'
        ]
      },
      {
        id: 'lib_mg_201',
        code: 'MG 201',
        title: 'Integrated Pest Management (IPM) & Plant Diagnostics',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Become a garden detective using UC IPM’s science-based framework—diagnosing abiotic stress vs. insects and plant diseases, welcoming beneficial predators, and choosing least-toxic interventions.',
        syllabus: {
          summary:
            'UC Integrated Pest Management (UC IPM) is the national gold standard for eco-friendly pest and disease management. In this core class, you will learn the Diagnostic Plant Disease Triangle, tell sunburn/overwatering apart from fungal blights, identify beneficial insects (lady beetles, lacewings, hoverflies, parasitoid wasps), and navigate UC IPM Pest Notes like a certified Master Gardener.',
          academicBasis: 'Modeled directly on UC Statewide Integrated Pest Management Program (UC IPM)',
          objectives: [
            'Apply the 5-step UC IPM process: identify the pest, monitor thresholds, prevent, use cultural/mechanical/biological controls, and reserve least-toxic chemicals as a last resort.',
            'Distinguish abiotic disorders (water stress, frost, salt burn, herbicide drift) from biotic pathogens (fungi, bacteria, viruses).',
            'Identify key California garden pests and the beneficial natural enemies that keep them in balance.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'The UC IPM Philosophy & Systematic Plant Diagnostics',
              focus:
                'Learn why 70%+ of plant problems are abiotic (watering, soil, planting depth) rather than pests; practice systematic diagnostic questioning and use the UC IPM Plant Problem Diagnostic Tool.',
              videos: [
                v('5 IPM (integrated pest management) strategies to keep your garden pest free!', 'MU Extension Integrated Pest Management', 'YouTube', 'https://www.youtube.com/watch?v=-h4ny_sqY4k')
              ],
              readings: [
                { type: 'OER', citation: 'UC IPM — Home, Garden, Turf, and Landscape Pests Portal (Free Database).', url: 'https://ipm.ucanr.edu/PMG/menu.homegarden.html' },
                { type: 'Book', citation: 'Flint, M. L. Pests of the Garden and Small Farm: A Grower’s Guide to Using Less Pesticide (UC ANR).', url: 'https://doi.org/10.21273/horttech.9.4.693' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Garden Entomology: Common Pests & Beneficial Natural Enemies',
              focus:
                'Distinguish piercing-sucking pests (aphids, whiteflies, scale, spider mites) and chewing pests (hornworms, earwigs, slugs) from beneficial allies—lacewing larvae, syrphid flies, parasitic braconid wasps, and predatory mites.',
              videos: [
                v('Natural Enemies and Beneficial Insects: what are they?', 'UCIPM', 'YouTube', 'https://www.youtube.com/watch?v=7b-m8hPIHH0')
              ],
              readings: [
                { type: 'OER', citation: 'UC IPM — Natural Enemies Gallery (Interactive Photo Guide).', url: 'https://ipm.ucanr.edu/natural-enemies/' },
                { type: 'Book', citation: 'Flint, M. L. & Dreistadt, S. H. Natural Enemies Handbook (UC ANR / UC Press).', url: 'https://doi.org/10.1086/394189' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Plant Pathology: Fungi, Bacteria, Viruses & Abiotic Disorders',
              focus:
                'Apply the Disease Triangle (susceptible host + virulent pathogen + favorable environment) to manage powdery mildew, peach leaf curl, Verticillium wilt, fire blight, and blossom-end rot.',
              videos: [
                v('Fundamentals of Plant Diseases - Slide 2 - THE DISEASE TRIANGLE', 'UWPDDC', 'YouTube', 'https://www.youtube.com/watch?v=zdf1viBhw5k')
              ],
              readings: [
                { type: 'OER', citation: 'UC IPM — Pest Notes Library (Powdery Mildew, Peach Leaf Curl, Root Rot).', url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/' },
                { type: 'Book', citation: 'California Master Gardener Handbook (2nd ed.), Ch. 10 ("Plant Pathology").', url: 'https://doi.org/10.21273/horttech.4.2.181' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Weed Ecology, Vertebrate Pests & Pollinator-Safe Stewardship',
              focus:
                'Identify annual vs. perennial weeds (Bermudagrass, oxalis, bindweed), manage gophers and squirrels humanely with exclusion cages, and protect native bees from neonicotinoids and broad-spectrum sprays.',
              videos: [
                v('How to Get Rid of and Prevent Weeds - IPM', 'UC Agriculture and Natural Resources', 'YouTube', 'https://www.youtube.com/watch?v=A-YkQXmdrY8')
              ],
              readings: [
                { type: 'OER', citation: 'UC IPM — Weed Photo Gallery & Bee Precaution Pesticide Ratings.', url: 'https://ipm.ucanr.edu/beeprecaution/' },
                { type: 'OER', citation: 'Xerces Society — Pollinator Conservation & Pesticide Protection Guides.', url: 'https://xerces.org/' }
              ]
            }
          ],
          project:
            'Diagnose 3 real plant issues (from your yard, neighborhood, or UC IPM photos) using a formal diagnostic sheet: host plant, symptoms, abiotic vs. biotic evidence, and a least-toxic UC IPM action plan.'
        },
        resources: [
          { title: 'UC IPM — Home & Landscape Pests & Pest Notes Library', url: 'https://ipm.ucanr.edu/PMG/menu.homegarden.html', type: 'oer', note: 'The premier free, peer-reviewed pest & plant disease reference in North America', modules: [0, 1, 2, 3] },
          { title: 'UC IPM Natural Enemies Gallery', url: 'https://ipm.ucanr.edu/natural-enemies/', type: 'other', note: 'Identify ladybird larvae, lacewings, hoverflies, and parasitoids', modules: [1] },
          { title: 'Xerces Society for Invertebrate Conservation', url: 'https://xerces.org/', type: 'article', note: 'Research-backed guides to native bee habitat and pollinator-safe gardening', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'Pests of the Garden and Small Farm (3rd ed.)', author: 'Mary Louise Flint (UC ANR Publication 3332)', note: 'Essential illustrated California IPM field manual.' }
        ],
        modules: [
          'The UC IPM Philosophy & Systematic Plant Diagnostics',
          'Garden Entomology: Common Pests & Beneficial Natural Enemies',
          'Plant Pathology: Fungi, Bacteria, Viruses & Abiotic Disorders',
          'Weed Ecology, Vertebrate Pests & Pollinator-Safe Stewardship'
        ]
      },
      {
        id: 'lib_mg_401',
        code: 'MG 401',
        title: 'Capstone: Sustainable California Garden Plan & Public Workshop',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize soils, plant selection, hydrozoning, and IPM by designing a complete sustainable California garden blueprint—plus an educational handout or workshop outline in the Master Gardener volunteer tradition.',
        syllabus: {
          summary:
            'True Master Gardeners combine horticultural science with joyful community education. In this capstone, you will conduct a full site analysis, design a water-wise and pollinator-friendly planting plan organized by hydrozones, create a 12-month maintenance calendar, and author a friendly 1-page research-backed public gardening guide.',
          academicBasis: 'Inspired by UC Master Gardener Volunteer Demonstration Gardens & Public Education Projects',
          objectives: [
            'Integrate site microclimates, soil biology, hydrozoning, and California-friendly plants into one cohesive layout.',
            'Build a realistic 12-month seasonal planting, pruning, and IPM monitoring calendar.',
            'Translate peer-reviewed UC ANR horticulture into clear, accessible community education.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Site Analysis, Base Map & Hydrozone Planning',
              focus:
                'Measure sun paths, slopes, prevailing winds, soil drainage, and water access to sketch a scaled base map dividing the space into high-, moderate-, and low-water hydrozones.',
              videos: [
                v('Site Assessment and Regenerative Landscape Design', 'URI Cooperative Extension', 'YouTube', 'https://www.youtube.com/watch?v=sQeEwx4ETUA')
              ],
              readings: [
                { type: 'OER', citation: 'UC Davis Arboretum All-Stars — 100 Tough, Water-Wise California Plants.', url: 'https://arboretum.ucdavis.edu/arboretum-all-stars' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Plant Palette Selection & 12-Month Seasonal Calendar',
              focus:
                'Select staggered bloomers for year-round pollinators, layer canopy/shrub/groundcover strata, and chart monthly pruning, mulching, and edible sowing milestones.',
              videos: [
                v('Arboretum All Stars_08042022', 'UC Master Gardeners of Placer County', 'YouTube', 'https://www.youtube.com/watch?v=C22qLomNagI')
              ],
              readings: [
                { type: 'OER', citation: 'CNPS Calscape — Custom California Native Plant Lists by Zip Code.', url: 'https://calscape.org/' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Community Education Handout & Final Portfolio',
              focus:
                'Package your garden blueprint alongside a crisp, jargon-free 1-page Master Gardener "Tip Sheet" teaching neighbors one sustainable skill (e.g., sheet mulching, citrus care, or native bees).',
              videos: [
                v('A Walking Tour of the Water Efficient Landscape (WEL) Garden', 'UC Master Gardeners of Sacramento County', 'YouTube', 'https://www.youtube.com/watch?v=S5rAxVKgZvo')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR Master Gardener — Public Education & Outreach Examples.', url: 'https://mg.ucanr.edu/' }
              ]
            }
          ],
          project:
            'Complete a Sustainable California Garden Blueprint (base map, hydrozoned plant list, 12-month calendar) plus a 1-page community gardening tip sheet.'
        },
        resources: [
          { title: 'UC Davis Arboretum All-Stars Plant Database', url: 'https://arboretum.ucdavis.edu/arboretum-all-stars', type: 'oer', note: '100 university-tested, drought-tolerant, wildlife-friendly plants for California', modules: [0, 1] },
          { title: 'CNPS Calscape — California Native Plant Garden Planner', url: 'https://calscape.org/', type: 'other', note: 'Enter any California zip code to discover local native plants and butterflies', modules: [1] }
        ],
        recommendedBooks: [
          { title: 'The Drought-Defying California Garden', author: 'Greg Rubin & Lucy Warren (Timber Press)', note: 'Practical guide to designing thriving, low-water California landscapes.' }
        ],
        modules: [
          'Site Analysis, Base Map & Hydrozone Planning',
          'Plant Palette Selection & 12-Month Seasonal Calendar',
          'Community Education Handout & Final Portfolio'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_mg_305',
        code: 'MG 305',
        title: 'California Native Plant Gardening & Habitat Landscapes',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Transform yards into thriving biodiversity corridors using California’s unmatched native flora—oaks, manzanitas, sages, ceanothus, buckwheats, and summer-dormant meadow grasses.',
        syllabus: {
          summary:
            'Modeled on the California Native Plant Society (CNPS) and Theodore Payne Foundation curricula, this elective teaches how to establish and care for California natives that evolved with winter rain and summer drought—supporting 10× more native bees, butterflies, and songbirds than exotic turfgrass.',
          academicBasis: 'Inspired by CNPS Calscape, Theodore Payne Foundation & UC Davis Arboretum',
          objectives: [
            'Understand why California native plants prefer autumn planting, minimal summer water, and unamended native soils.',
            'Select keystone native genera (Quercus, Ceanothus, Arctostaphylos, Salvia, Eriogonum) that anchor local food webs.',
            'Design fire-wise, aesthetically structured native gardens that look intentional year-round.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Mediterranean Climate Adaptations & Keystone California Genera',
              focus:
                'Learn how waxy leaves, silvery hairs, aromatic oils, and summer dormancy help natives thrive without summer rain; meet keystone wildlife hosts like coast live oak, California buckwheat, and California lilac.',
              videos: [
                v('Native Plant Gardening 101: Container Gardening for California Native Plants', 'California Native Plant Society', 'YouTube', 'https://www.youtube.com/watch?v=7kEjXUQqktQ')
              ],
              readings: [
                { type: 'OER', citation: 'CNPS Calscape — Planting & Care Guide for California Native Gardens.', url: 'https://calscape.org/' },
                { type: 'Book', citation: 'Bornstein, C., Fross, D. & O’Brien, B. California Native Plants for the Garden (Cachuma Press).', url: 'https://doi.org/10.3733/ucanr.8531' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Establishing Natives: Autumn Planting & Summer Watering Myths',
              focus:
                'Master the critical first-year establishment schedule, why warm-soil summer overwatering invites Phytophthora root rot, and why native plants rarely want rich synthetic fertilizer.',
              videos: [
                v('About the Theodore Payne Foundation', 'Theodore Payne Foundation', 'YouTube', 'https://www.youtube.com/watch?v=6TdG9g19SgY')
              ],
              readings: [
                { type: 'OER', citation: 'Theodore Payne Foundation — Native Plant Care & Establishment Guides.', url: 'https://www.cnps.org/gardening' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Pollinator Corridors, Native Bees & Butterfly Host Plants',
              focus:
                'Discover California’s 1,600+ native bee species (mason, leafcutter, bumble, carpenter), provide bare-ground nesting sites, and pair nectar flowers with larval host plants (narrowleaf milkweed, California pipevine).',
              videos: [
                v('NPI Brown Bag: Ingrid Feng', 'UC Agriculture and Natural Resources', 'YouTube', 'https://www.youtube.com/watch?v=2Nym-O5rJSA')
              ],
              readings: [
                { type: 'Book', citation: 'Frankie, G. W. et al. California Bees and Blooms: A Guide for Gardeners and Naturalists (Heyday).', url: 'https://doi.org/10.7208/chicago/9780226568539.001.0001' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Fire-Wise Landscaping & Defensible Space Design',
              focus:
                'Integrate UC ANR fire-science principles: Zone 0 ember-resistant 5-foot perimeters, vertical/horizontal spacing to break fire ladders, hydrated low-fuel native groundcovers, and seasonal maintenance.',
              videos: [
                v('Landscaping for Defensible Space', 'UC ANR Fire Network', 'YouTube', 'https://www.youtube.com/watch?v=2imiaBElw7A')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Fire-Smart Landscaping & Defensible Space Guidelines.', url: 'https://ucanr.edu/sites/fire/' }
              ]
            }
          ],
          project:
            'Use Calscape to design a 10-species native pollinator border tailored to your exact zip code, noting bloom season, mature size, and butterfly/bee hosts.'
        },
        resources: [
          { title: 'Calscape (California Native Plant Society)', url: 'https://calscape.org/', type: 'oer', note: 'Zip-code native plant finder, butterfly host lists, and nursery locator', modules: [0, 1, 2] },
          { title: 'Theodore Payne Foundation — Native Plant Guides & Videos', url: 'https://www.cnps.org/gardening', type: 'article', note: 'Practical Southern & Central California native horticulture', modules: [1, 2] },
          { title: 'UC ANR Fire Network — Defensible Space Landscaping', url: 'https://ucanr.edu/sites/fire/', type: 'oer', note: 'Research-backed California wildfire resilience for home landscapes', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'California Native Plants for the Garden', author: 'Carol Bornstein, David Fross & Bart O’Brien (Cachuma Press)', note: 'The classic, gorgeous reference on California native gardening.' }
        ],
        modules: [
          'Mediterranean Climate Adaptations & Keystone California Genera',
          'Establishing Natives: Autumn Planting & Summer Watering Myths',
          'Pollinator Corridors, Native Bees & Butterfly Host Plants',
          'Fire-Wise Landscaping & Defensible Space Design'
        ]
      },
      {
        id: 'lib_mg_315',
        code: 'MG 315',
        title: 'Water-Wise Gardening, Drip Irrigation & Rainwater Harvesting',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Conserve every drop in a drought-prone state—mastering WUCOLS water-use ratings, evapotranspiration (ETo), drip-irrigation design, mulch science, greywater basics, and rain gardens.',
        syllabus: {
          summary:
            'Modeled on UC ANR’s Water-Wise Landscape and WUCOLS (Water Use Classification of Landscape Species) training, this elective turns irrigation from guesswork into simple, sustainable engineering. You will design efficient inline drip systems, build stormwater-capturing bioswales, and calculate real plant water budgets.',
          academicBasis: 'Inspired by UC ANR WUCOLS IV & California Water-Wise Master Gardener Workshops',
          objectives: [
            'Group plants into hydrozones using UC’s WUCOLS water-use ratings (Very Low, Low, Moderate, High).',
            'Design, pressure-regulate, and troubleshoot residential drip irrigation systems.',
            'Capture winter rain onsite using berms, bioswales, permeable paths, and laundry-to-landscape greywater.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Evapotranspiration (ETo), WUCOLS & Smart Hydrozoning',
              focus:
                'Understand how solar radiation, wind, and humidity drive plant water demand (CIMIS ETo), look up species in WUCOLS, and avoid the classic mistake of putting thirsty veggies on the same valve as drought-tolerant rosemary.',
              videos: [
                v('Modern Drip Irrigation', 'UC Master Gardeners of Santa Clara County', 'YouTube', 'https://www.youtube.com/watch?v=J7xjK8QLo6I')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR WUCOLS IV — Water Use Classification of Landscape Species Database.', url: 'https://ccuh.ucdavis.edu/wucols' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Drip Irrigation Design: Pressure Regulators, Filters & Emitters',
              focus:
                'Learn the anatomy of a drip head assembly (backflow preventer, 25-psi pressure regulator, mesh filter), compare inline emitter tubing vs. point-source emitters, and match flow rates to clay vs. sandy soil.',
              videos: [
                v('Convert Sprinkler Head To Drip | Drip Irrigation Emitters', 'John & Bob\'s Smart Soil Solutions', 'YouTube', 'https://www.youtube.com/watch?v=FAs48O8uXho')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Drip Irrigation for Home Gardens & Landscapes.', url: 'https://mg.ucanr.edu/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Rainwater Harvesting, Bioswales & "Slow It, Spread It, Sink It"',
              focus:
                'Transform downspouts from runoff hazards into underground soil sponges using contour swales, rain gardens, permeable gravel, and coarse arborist woodchip mulch.',
              videos: [
                v('Brad Lancaster: FREE RAIN-WATER systems', 'SuburbanBiologist', 'YouTube', 'https://www.youtube.com/watch?v=Q7sCtUKiEjs')
              ],
              readings: [
                { type: 'Book', citation: 'Lancaster, B. Rainwater Harvesting for Drylands and Beyond (Vol. 1, 3rd ed.).', url: 'https://doi.org/10.3390/w12092646' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Laundry-to-Landscape Greywater & Drought Survival Strategies',
              focus:
                'Understand California’s permit-exempt laundry-to-landscape greywater code, biocompatible soaps, and emergency triage for prioritizing mature trees during severe multi-year droughts.',
              videos: [
                v('Laundry Water to Landscape: Greywater System', 'Rebel with a Rake', 'YouTube', 'https://www.youtube.com/watch?v=J8_oE1Xh23o')
              ],
              readings: [
                { type: 'OER', citation: 'Greywater Action — California Greywater Policy & Design Guides.', url: 'https://greywateraction.org/' }
              ]
            }
          ],
          project:
            'Audit one outdoor watering zone (or design a mock 200-sq-ft drip layout) specifying emitter spacing, run time, and mulch depth.'
        },
        resources: [
          { title: 'UC Davis WUCOLS IV — Landscape Plant Water-Use Database', url: 'https://ccuh.ucdavis.edu/wucols', type: 'oer', note: 'Official California water-use classifications for 3,500+ landscape plants', modules: [0] },
          { title: 'Greywater Action — Rainwater & Greywater Guides', url: 'https://greywateraction.org/', type: 'article', note: 'Practical California-legal guides to laundry-to-landscape and rain gardens', modules: [2, 3] }
        ],
        recommendedBooks: [
          { title: 'Rainwater Harvesting for Drylands and Beyond', author: 'Brad Lancaster (Rainsource Press)', note: 'Inspiring, hands-on bible of water-harvesting earthworks.' }
        ],
        modules: [
          'Evapotranspiration (ETo), WUCOLS & Smart Hydrozoning',
          'Drip Irrigation Design: Pressure Regulators, Filters & Emitters',
          'Rainwater Harvesting, Bioswales & "Slow It, Spread It, Sink It"',
          'Laundry-to-Landscape Greywater & Drought Survival Strategies'
        ]
      },
      {
        id: 'lib_mg_325',
        code: 'MG 325',
        title: 'Edible Gardening: Vegetables, Herbs, Citrus & Backyard Orchards',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Grow food year-round in California’s mild climate—covering cool- and warm-season vegetables, raised beds, chill hours for stone fruit, backyard citrus/avocados, and harvest food safety.',
        syllabus: {
          summary:
            'California’s long growing season lets gardeners harvest fresh food 12 months a year—if you time your seasons right. Modeled on UC ANR’s Vegetable Research & Information Center and UC Home Orchard, this elective covers succession planting, tomato/pepper troubleshooting, low-chill peaches and figs, citrus care, and organic kitchen gardening.',
          academicBasis: 'Inspired by UC ANR Vegetable Research & Information Center (VRIC) & UC Home Orchard',
          objectives: [
            'Plan a 12-month California vegetable calendar alternating cool-season (brassicas, peas, greens) and warm-season (tomatoes, squash, peppers) crops.',
            'Select deciduous fruit trees matched to local winter chill hours and care for backyard citrus and avocados.',
            'Apply crop rotation, companion planting science, and backyard harvest food-safety practices.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Year-Round California Vegetable Gardening & Raised Beds',
              focus:
                'Build optimal raised-bed soil mixes, understand determinate vs. indeterminate tomatoes, time cool- vs. warm-season plantings by coastal vs. inland climate, and maximize yields in containers.',
              videos: [
                v('2027 Gardening Guide & Calendar', 'UC Master Gardeners of Placer County', 'YouTube', 'https://www.youtube.com/watch?v=DoLuRpALCqM')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Vegetable Research & Information Center (Home Gardening Guides).', url: 'https://vric.ucdavis.edu/' },
                { type: 'Book', citation: 'Peirce, P. Golden Gate Gardening (3rd ed.) / regional California edible guides.', url: 'https://doi.org/10.2307/j.ctv21hrk34.21' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Backyard Citrus, Avocados & Subtropical Fruit Trees',
              focus:
                'Care for Meyer lemons, mandarins, limes, and Hass avocados—covering nitrogen feeding, rootstock vigor, frost protection, and monitoring for Asian Citrus Psyllid (HLB prevention).',
              videos: [
                v('Growing Avocados on the Central Coast - 2025', 'UC Master Gardeners Monterey & Santa Cruz Counties', 'YouTube', 'https://www.youtube.com/watch?v=Z8FgWOx3eMM')
              ],
              readings: [
                { type: 'OER', citation: 'UC Home Orchard — Citrus & Avocado Care Guides.', url: 'https://homeorchard.ucanr.edu/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Deciduous Fruit Trees: Chill Hours, Pollination & Summer Pruning',
              focus:
                'Match peaches, plums, figs, pomegranates, and apples to local winter chill hours; understand cross-pollination; and use Dave Wilson–style backyard orchard summer pruning to keep trees pedestrian-sized.',
              videos: [
                v('How To (& WHY TO) SUMMER PRUNE FRUIT TREES  |  DO\'S & DON\'TS', 'IV Organic', 'YouTube', 'https://www.youtube.com/watch?v=ujo3a32UA6U')
              ],
              readings: [
                { type: 'OER', citation: 'UC Fruit & Nut Research Center — Chill Hours & Backyard Orchard Guides.', url: 'https://fruitsandnuts.ucdavis.edu/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Culinary Herbs, Succession Planting & Food Safety',
              focus:
                'Grow Mediterranean perennials (rosemary, thyme, sage, oregano) alongside annual herbs (basil, cilantro), practice succession sowing, and follow UC food-safety guidelines for manure, compost, and harvest washing.',
              videos: [
                v('Spice It Up! Growing Culinary Herbs', 'UC Master Gardeners of Placer County', 'YouTube', 'https://www.youtube.com/watch?v=VsWURZMwgPI')
              ],
              readings: [
                { type: 'OER', citation: 'UC ANR — Food Safety in Your Home Vegetable Garden.', url: 'https://mg.ucanr.edu/' }
              ]
            }
          ],
          project:
            'Draft a 4-season edible planting plan for a 4×8 ft raised bed (or 6 patio containers) showing spring, summer, fall, and winter crop rotations.'
        },
        resources: [
          { title: 'UC Davis Vegetable Research & Information Center (VRIC)', url: 'https://vric.ucdavis.edu/', type: 'oer', note: 'Peer-reviewed California vegetable calendars and crop guides', modules: [0, 3] },
          { title: 'UC Home Orchard & Fruit & Nut Center', url: 'https://homeorchard.ucanr.edu/', type: 'oer', note: 'Comprehensive citrus, avocado, fig, and stone-fruit science', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'Golden Gate Gardening: The Complete Guide to Year-Round Food Gardening', author: 'Pam Peirce (Sasquatch Books)', note: 'Beloved California edible-gardening classic.' }
        ],
        modules: [
          'Year-Round California Vegetable Gardening & Raised Beds',
          'Backyard Citrus, Avocados & Subtropical Fruit Trees',
          'Deciduous Fruit Trees: Chill Hours, Pollination & Summer Pruning',
          'Culinary Herbs, Succession Planting & Food Safety'
        ]
      }
    ]
  });
})(window);
