/* ==========================================================================
   Curio — Rigorous College-Level Module Content & Readings: Botany (10 Classes)
   ========================================================================== */

(function (global) {
  'use strict';

  const BOTANY_MODULES = {
    lib_bot_101: [
      {
        focus: 'Plant anatomy begins at the cellular level, where rigid cellulose cell walls, turgor-regulating central vacuoles, and photosynthetic plastids define how plants grow without moving. You will examine plasmodesmata intercellular channels and compare shoot/root apical meristems with lateral meristems that enable indeterminate growth throughout a plant’s life.',
        readings: [
          { type: 'OER', citation: 'Ha, M., Morrow, M. & Algiers, K. Botany (ASCCC OER / LibreTexts), Ch. 2–3 ("Plant Cells" & "Meristems and Tissues").', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)' },
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 30.1 ("The Plant Body").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Book', citation: 'Evert, R. F. & Eichhorn, S. E. Raven Biology of Plants (8th ed.), Ch. 3 & 23.', url: 'https://doi.org/10.1007/978-1-319-15626-8' }
        ]
      },
      {
        focus: 'Vascular tissues allowed plants to conquer vertical space on land. We analyze the fine structure of xylem tracheids and vessel elements versus living phloem sieve-tube elements and companion cells, contrasting monocot scattered vascular bundles with eudicot rings across root and stem cross-sections.',
        readings: [
          { type: 'OER', citation: 'Ha, M., Morrow, M. & Algiers, K. Botany (LibreTexts), Ch. 4–5 ("Roots" & "Stems").', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)' },
          { type: 'Book', citation: 'Beck, C. B. An Introduction to Plant Structure and Development (2nd ed.), Ch. 4 & 12.', url: 'https://doi.org/10.5962/bhl.title.30235' },
          { type: 'Article', citation: 'Lucas, W. J. et al. (2013). "The Plant Vascular System: Evolution, Development and Functions." Journal of Integrative Plant Biology 55(4): 294–388.', url: 'https://openlibrary.org/works/OL28169611W' }
        ]
      },
      {
        focus: 'Leaves are precision solar collectors engineered to balance carbon dioxide intake against lethal water loss. You will inspect waxy cuticles, palisade and spongy mesophyll layers, stomatal guard-cell mechanics, and dramatic leaf modifications including spines, tendrils, succulent water-storage leaves, and carnivorous pitcher/snap traps.',
        readings: [
          { type: 'OER', citation: 'Ha, M., Morrow, M. & Algiers, K. Botany (LibreTexts), Ch. 6 ("Leaves and Leaf Modifications").', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)' },
          { type: 'Article', citation: 'Nicotra, A. B. et al. (2011). "The evolution and functional significance of leaf shape in the angiosperms." Functional Plant Biology 38(7): 535–552.', url: 'https://doi.org/10.1071/fp11057' },
          { type: 'Book', citation: 'Esau, K. / Evert, R. F. Esau’s Plant Anatomy (3rd ed.), Ch. 16.', url: 'https://doi.org/10.1016/b978-0-12-746620-0.50001-2' }
        ]
      },
      {
        focus: 'How does a slender sapling become a massive oak or redwood? This module explores secondary growth driven by the vascular cambium and cork cambium, examining earlywood vs. latewood annual growth rings, heartwood vs. sapwood chemistry, lenticels, and how dendrochronologists read centuries of climate history in wood anatomy.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 30.2 ("Stems and Secondary Growth").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Article', citation: 'Spicer, R. & Groover, A. (2010). "Evolution of development of vascular cambia and secondary growth." New Phytologist 186(3): 577–592.', url: 'https://doi.org/10.1111/j.1469-8137.2010.03236.x' },
          { type: 'Book', citation: 'Schweingruber, F. H. Wood Structure and Environment, Ch. 1–2.', url: 'https://doi.org/10.26614/les-wood.2020.v69n01a08' }
        ]
      }
    ],
    lib_bot_102: [
      {
        focus: 'Roughly 470 million years ago, charophyte green algae gave rise to the first embryophytes (land plants), transforming Earth’s atmosphere and soils. We study the dominant gametophyte life cycle of mosses, liverworts, and hornworts, examining how non-vascular bryophytes survive desiccation, absorb water directly across cells, and rely on film water for swimming sperm.',
        readings: [
          { type: 'OER', citation: 'Shipunov, A. Introduction to Botany (LibreTexts), Ch. 6 ("Bryophytes and the Origin of Land Plants").', url: 'https://bio.libretexts.org/Bookshelves/Botany/Introduction_to_Botany_(Shipunov)' },
          { type: 'Article', citation: 'Morris, J. L. et al. (2018). "The timescale of early land plant evolution." PNAS 115(10): E2274–E2283.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5877938/' },
          { type: 'Book', citation: 'Kimmerer, R. W. Gathering Moss: A Natural and Cultural History of Mosses.', url: 'https://doi.org/10.1353/book7316' }
        ]
      },
      {
        focus: 'The evolution of lignified xylem and branching sporophytes birthed the first forests during the Devonian and Carboniferous periods. You will compare lycophytes (clubmosses, quillworts) with monilophytes (horsetails and ferns), tracing sporangia, sori, fiddlehead vernation, and the coal-forming giant lycopsids of the Paleozoic.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 25.4 ("Seedless Vascular Plants").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Article', citation: 'PPG I (2016). "A community-derived classification for extant lycophytes and ferns." Journal of Systematics and Evolution 54(6): 563–603.', url: 'https://doi.org/10.1111/jse.12229' },
          { type: 'Book', citation: 'Ranker, T. A. & Haufler, C. H. (eds.). Biology and Evolution of Ferns and Lycophytes, Ch. 1.', url: 'https://doi.org/10.1017/cbo9780511541827' }
        ]
      },
      {
        focus: 'Seeds and pollen freed plants from needing liquid water for fertilization, unlocking dry continental interiors. This module surveys the four extant gymnosperm clades—conifers, cycads, gnetophytes, and the lone surviving Ginkgo biloba—highlighting naked ovules, wind pollination, and Mesozoic dominance.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 26.2 ("Gymnosperms").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Article', citation: 'Leslie, A. B. et al. (2018). "An overview of extant conifer evolution from the perspective of the fossil record." American Journal of Botany 105(9): 1531–1544.', url: 'https://doi.org/10.2458/azu_acku_pamphlet_hv555_a3_l47_1991' },
          { type: 'Book', citation: 'Crane, P. Ginkgo: The Tree That Time Forgot (Yale University Press).', url: 'https://doi.org/10.12987/9780300190472' }
        ]
      },
      {
        focus: 'Charles Darwin famously called the rapid Cretaceous diversification of flowering plants an "abominable mystery." We examine the innovations behind angiosperm dominance—enclosed carpels, double fertilization producing nutrient-rich endosperm, vessel elements, and intricate coevolution with insect, bird, and mammal pollinators and seed dispersers.',
        readings: [
          { type: 'Article', citation: 'Friedman, W. E. (2009). "The meaning of Darwin’s ‘abominable mystery’." American Journal of Botany 96(1): 5–21.', url: 'https://doi.org/10.20944/preprints202506.1612.v2' },
          { type: 'OER', citation: 'Kew Science: Plants of the World Online — Angiosperm Phylogeny Overview.', url: 'https://powo.science.kew.org/' },
          { type: 'Book', citation: 'Willis, K. J. & McElwain, J. C. The Evolution of Plants (2nd ed.), Ch. 6–7.', url: 'https://openlibrary.org/works/OL16163488W' }
        ]
      }
    ],
    lib_bot_201: [
      {
        focus: 'Photosynthesis converts solar photons into the chemical energy powering nearly all terrestrial life. You will trace thylakoid light reactions, photosystems I and II, the Calvin-Benson cycle, and Rubisco’s photorespiration flaw—comparing how C4 grasses (spatial separation) and desert CAM succulents (temporal night-time CO₂ uptake) overcome heat and drought.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 8 ("Photosynthesis").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Book', citation: 'Taiz, L., Zeiger, E., Møller, I. M. & Murphy, A. Plant Physiology and Development (6th ed.), Ch. 7–8.', url: 'https://doi.org/10.1093/hesc/9780197614204.001.0001' },
          { type: 'Article', citation: 'Sage, R. F. (2004). "The evolution of C4 photosynthesis." New Phytologist 161(2): 341–370.', url: 'https://doi.org/10.1016/b978-012614440-6/50013-6' }
        ]
      },
      {
        focus: 'Without a mechanical heart, tall trees lift hundreds of liters of water daily from soil to canopy. This module explains water potential gradients, the cohesion-tension mechanism of transpiration, xylem cavitation risk during drought, pressure-flow sugar translocation in phloem, and essential soil macronutrients and micronutrients.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 30.5 ("Transport of Water and Solutes in Plants").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Book', citation: 'Taiz, L. et al. Plant Physiology and Development, Ch. 3–5 ("Water Balance" & "Mineral Nutrition").', url: 'https://doi.org/10.1007/springerreference_30493' },
          { type: 'Article', citation: 'Tyree, M. T. (1997). "The Cohesion-Tension theory of sap ascent: current controversies." Journal of Experimental Botany 48(10): 1753–1765.', url: 'https://doi.org/10.1093/jexbot/48.315.1753' }
        ]
      },
      {
        focus: 'Plants coordinate growth and environmental responses through five classical phytohormones plus brassinosteroids, jasmonates, and strigolactones. We explore how auxin drives phototropism and apical dominance, how gibberellins break seed dormancy, how ethylene orchestrates fruit ripening and leaf senescence, and how abscisic acid (ABA) slams stomata shut during drought.',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 30.6 ("Plant Sensory Systems and Responses").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Article', citation: 'Santner, A., Calderon-Villalobos, L. I. A. & Estelle, M. (2009). "Plant hormones are versatile chemical regulators of plant growth." Nature Chemical Biology 5: 301–307.', url: 'https://doi.org/10.1038/nchembio.165' },
          { type: 'Book', citation: 'Chamovitz, D. What a Plant Knows: A Field Guide to the Senses.', url: 'https://doi.org/10.1126/science.1224876' }
        ]
      },
      {
        focus: 'Rooted in place, plants must accurately track seasons and defend against herbivores and pathogens. You will study phytochrome red/far-red light sensing, photoperiodism (short-day vs. long-day flowering), winter vernalization, systemic acquired resistance, and volatile chemical signaling triggered by insect feeding.',
        readings: [
          { type: 'Article', citation: 'Song, Y. H., Shim, J. S., Kinmonth-Schultz, H. A. & Imaizumi, T. (2015). "Photoperiodic Flowering: Time Measurement Mechanisms in Leaves." Annual Review of Plant Biology 66: 441–464.', url: 'https://doi.org/10.3410/f.725306379.793514179' },
          { type: 'Article', citation: 'Heil, M. & Karban, R. (2010). "Explaining evolution of plant communication by airborne signals." Trends in Ecology & Evolution 25(3): 137–144.', url: 'https://doi.org/10.1016/j.tree.2009.09.010' },
          { type: 'Book', citation: 'Taiz, L. et al. Plant Physiology and Development, Ch. 20 & 23.', url: 'https://openlibrary.org/works/OL2664625W/Plant_physiology' }
        ]
      }
    ],
    lib_bot_210: [
      {
        focus: 'Plant systematics combines descriptive morphology with evolutionary phylogenetics. You will master essential descriptive vocabulary—leaf venation, margins, phyllotaxy, inflorescence types, actinomorphic vs. zygomorphic symmetry, and superior vs. inferior ovaries—and practice constructing floral formulas and navigating dichotomous keys.',
        readings: [
          { type: 'OER', citation: 'Ha, M., Morrow, M. & Algiers, K. Botany (LibreTexts), Ch. 7–8 ("Flowers, Fruits & Plant Identification").', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)' },
          { type: 'Book', citation: 'Simpson, M. G. Plant Systematics (3rd ed.), Ch. 9 ("Plant Morphology").', url: 'https://openlibrary.org/works/OL16163488W' },
          { type: 'Book', citation: 'Harris, J. G. & Harris, M. W. Plant Identification Terminology: An Illustrated Glossary.', url: 'https://doi.org/10.2307/1222694' }
        ]
      },
      {
        focus: 'Learning plant families unlocks global flora recognition. This module focuses on three powerhouse eudicot families: Asteraceae (composites with disk and ray florets), Fabaceae (nitrogen-fixing legumes with banner-wing-keel flowers), and Rosaceae (apples, roses, and cherries with hypanthium cups and numerous stamens).',
        readings: [
          { type: 'Book', citation: 'Elpel, T. J. Botany in a Day: The Patterns Method of Plant Identification (6th ed.), Eudicot Family Profiles.', url: 'https://doi.org/10.1002/ajb2.70298' },
          { type: 'OER', citation: 'Kew Science: Plants of the World Online — Asteraceae, Fabaceae & Rosaceae Treatments.', url: 'https://powo.science.kew.org/' },
          { type: 'Article', citation: 'APG IV (2016). "An update of the Angiosperm Phylogeny Group classification for the orders and families of flowering plants." Botanical Journal of the Linnean Society 181(1): 1–20.', url: 'https://doi.org/10.1111/j.1095-8339.2009.00996.x' }
        ]
      },
      {
        focus: 'Expanding your family toolkit, we tackle grasses (Poaceae—modified spikelets, glumes, lemmas, and paleas that feed humanity), mints (Lamiaceae—square stems, opposite aromatic leaves, bilabiate corollas), and mustards (Brassicaceae—4-petaled cross flowers, tetradynamous stamens, and siliques).',
        readings: [
          { type: 'Book', citation: 'Judd, W. S., Campbell, C. S., Kellogg, E. A., Stevens, P. F. & Donoghue, M. J. Plant Systematics: A Phylogenetic Approach (4th ed.), Ch. 9.', url: 'https://doi.org/10.1093/hesc/9781605353890.001.0001' },
          { type: 'Book', citation: 'Elpel, T. J. Botany in a Day — Poaceae, Lamiaceae & Brassicaceae.', url: 'https://doi.org/10.22215/etd/2014-10552' },
          { type: 'OER', citation: 'Missouri Botanical Garden — Tropicos Taxonomic Reference.', url: 'https://www.tropicos.org/' }
        ]
      },
      {
        focus: 'Herbaria are time machines of global biodiversity—preserving pressed plant vouchers that document shifting flowering dates, extinct species, and historical biogeography. You will learn archival pressing, mounting, and label standards alongside digital citizen-science verification on iNaturalist.',
        readings: [
          { type: 'Article', citation: 'Heberling, J. M., Prather, L. A. & Tonsor, S. J. (2019). "The Changing Uses of Herbarium Data in an Era of Global Change." BioScience 69(10): 812–822.', url: 'https://doi.org/10.1093/biosci/biz094' },
          { type: 'Article', citation: 'Meineke, E. K., Davis, C. C. & Davies, T. J. (2018). "The unrealized potential of herbaria for global change biology." Ecological Monographs 88(4): 505–525.', url: 'https://doi.org/10.1101/218776' },
          { type: 'OER', citation: 'Harvard University Herbaria & iNaturalist — Digital Voucher & Identification Standards.', url: 'https://huh.harvard.edu/' }
        ]
      }
    ],
    lib_bot_220: [
      {
        focus: 'Why do boreal spruce forests grow at high latitudes while chaparral shrublands ring Mediterranean coasts? We analyze Whittaker’s temperature–precipitation biome framework, rain shadows, soil horizons (O/A/B/C), pH, cation-exchange capacity, and how edaphic (soil) islands like serpentine rock foster rare endemic flora.',
        readings: [
          { type: 'Book', citation: 'Gurevitch, J., Scheiner, S. M. & Fox, G. A. The Ecology of Plants (3rd ed.), Ch. 18–19 ("Biomes & Global Ecology").', url: 'https://doi.org/10.1093/hesc/9781605358291.001.0001' },
          { type: 'OER', citation: 'Kew Gardens: State of the World’s Plants and Fungi — Global Biodiversity Reports.', url: 'https://www.kew.org/science' },
          { type: 'Article', citation: 'Whittaker, R. H. (1975). Communities and Ecosystems (2nd ed.), Ch. 4.', url: 'https://doi.org/10.2307/4445419' }
        ]
      },
      {
        focus: 'Plant communities are dynamic mosaics shaped by disturbance. Contrasting Clements’s "climax superorganism" with Gleason’s individualistic concept, we examine primary succession on volcanic lava and glacial moraines, secondary succession in abandoned fields, and fire-adapted ecosystems (serotinous pine cones, smoke-triggered germination, and prairie burns).',
        readings: [
          { type: 'Article', citation: 'Connell, J. H. & Slatyer, R. O. (1977). "Mechanisms of Succession in Natural Communities and Their Role in Community Stability and Organization." The American Naturalist 111(982): 1119–1144.', url: 'https://doi.org/10.1086/283241' },
          { type: 'Article', citation: 'Pausas, J. G. & Keeley, J. E. (2009). "A Burning Story: The Role of Fire in the History of Life." BioScience 59(7): 593–601.', url: 'https://openlibrary.org/works/OL8090838W' },
          { type: 'Book', citation: 'Gurevitch, J. et al. The Ecology of Plants, Ch. 11–12.', url: 'https://doi.org/10.1093/hesc/9781605358291.001.0001' }
        ]
      },
      {
        focus: 'Over 90% of land plants depend on underground fungal partners. This module explores arbuscular vs. ectomycorrhizal networks, carbon-for-phosphorus trade, nitrogen-fixing rhizobia in legume root nodules, pollination mutualisms, and current scientific debates over the "Wood Wide Web" hypothesis.',
        readings: [
          { type: 'Article', citation: 'Karst, J., Jones, M. D. & Hoeksema, J. D. (2023). "Positive citation bias and overinterpreted results lead to misinformation on common mycorrhizal networks in forests." Nature Ecology & Evolution 7: 501–511.', url: 'https://doi.org/10.3410/f.742533268.793597856' },
          { type: 'Article', citation: 'van der Heijden, M. G. A. et al. (2015). "Mycorrhizal ecology and evolution: the past, the present, and the future." New Phytologist 205(4): 1406–1423.', url: 'https://doi.org/10.1111/nph.13288' },
          { type: 'Book', citation: 'Sheldrake, M. Entangled Life: How Fungi Make Our Worlds, Change Our Minds & Shape Our Futures, Ch. 5.', url: 'https://openlibrary.org/works/OL20832872W/Entangled_Life' }
        ]
      },
      {
        focus: 'Roughly two in five plant species face extinction risk from habitat fragmentation, invasive species, and climate velocity. We evaluate ex-situ seed banking (Kew’s Millennium Seed Bank), ecological restoration ecology, assisted migration debates, and urban native-plant corridors.',
        readings: [
          { type: 'OER', citation: 'Kew Gardens: State of the World’s Plants and Fungi (2023 Open Report).', url: 'https://www.kew.org/science' },
          { type: 'Article', citation: 'Nic Lughadha, E. et al. (2020). "Extinction risk and threats to plants and fungi." Plants, People, Planet 2(5): 389–408.', url: 'https://openlibrary.org/works/OL17198654W' },
          { type: 'Book', citation: 'Tallamy, D. W. Nature’s Best Hope: A New Approach to Conservation That Starts in Your Yard.', url: 'https://doi.org/10.1111/j.1523-1739.1998.98299.x' }
        ]
      }
    ],
    lib_bot_401: [
      {
        focus: 'In the opening capstone phase, you select a defined study site—a neighborhood park, watershed trail, or botanical garden—and establish a repeatable field observation protocol covering phenology (flowering/fruiting dates), microhabitat notes, and diagnostic photography.',
        readings: [
          { type: 'OER', citation: 'iNaturalist — Field Photography & Observation Best Practices for Plant Identification.', url: 'https://www.inaturalist.org/' },
          { type: 'Book', citation: 'Simpson, M. G. Plant Systematics, Appendix 1 ("Plant Description & Field Collecting").', url: 'https://openlibrary.org/works/OL16163488W' }
        ]
      },
      {
        focus: 'Using regional floras, dichotomous keys, and Kew’s Plants of the World Online, you verify the scientific nomenclature, plant family, native vs. introduced status, pollinator associations, and ecological role of 15–20 observed species.',
        readings: [
          { type: 'OER', citation: 'Kew Science: Plants of the World Online (POWO) — Authoritative Nomenclature & Range Maps.', url: 'https://powo.science.kew.org/' },
          { type: 'OER', citation: 'Harvard University Herbaria — Specimen Description Standards.', url: 'https://huh.harvard.edu/' }
        ]
      },
      {
        focus: 'You synthesize your fieldwork into a polished, illustrated Local Flora Field Guide organized by plant family, complete with a custom dichotomous key for your 15+ species, diagnostic photos or sketches, and an ecological narrative of your site.',
        readings: [
          { type: 'OER', citation: 'Biodiversity Heritage Library (BHL) — Classic Floras & Field Guide Layouts.', url: 'https://www.biodiversitylibrary.org/' },
          { type: 'Book', citation: 'Laws, J. M. The Laws Guide to Nature Drawing and Journaling.', url: 'https://doi.org/10.59350/hjsw4-dws78' }
        ]
      }
    ],
    lib_bot_305: [
      {
        focus: 'Human civilization rests on a remarkably small set of domesticated plants. Tracing Nikolai Vavilov’s centers of crop origin, we examine the genetic domestication syndrome in wheat, rice, maize (from wild teosinte), potatoes, and the wild cabbage (Brassica oleracea) family alongside the perils of modern agricultural monoculture.',
        readings: [
          { type: 'Article', citation: 'Meyer, R. S. & Purugganan, M. D. (2013). "Evolution of crop species: genetics of domestication and diversification." Nature Reviews Genetics 14: 840–852.', url: 'https://doi.org/10.1038/nrg3605' },
          { type: 'Book', citation: 'Pollan, M. The Botany of Desire: A Plant’s-Eye View of the World.', url: 'https://doi.org/10.1663/0013-0001(2003)057[0146:br]2.0.co;2' },
          { type: 'Book', citation: 'Harlan, J. R. Crops and Man (2nd ed.), Ch. 3–5.', url: 'https://doi.org/10.2135/1992.cropsandman' }
        ]
      },
      {
        focus: 'Plant secondary compounds drove empires, voyages, and global culinary revolutions. We trace the botany and colonial trade histories of black pepper, nutmeg, cloves, tea, coffee, cacao, sugar cane, and rubber—examining how royal botanical gardens served as transfer hubs of imperial economic botany.',
        readings: [
          { type: 'Book', citation: 'Schiebinger, L. Plants and Empire: Colonial Bioprospecting in the Atlantic World, Ch. 1–2.', url: 'https://openlibrary.org/works/OL8275890W' },
          { type: 'Book', citation: 'Hobhouse, H. Seeds of Change: Six Plants That Transformed Mankind.', url: 'https://doi.org/10.2307/1863553' },
          { type: 'OER', citation: 'Kew Gardens — Economic Botany Collection & Useful Plants Essays.', url: 'https://www.kew.org/science' }
        ]
      },
      {
        focus: 'Plants synthesize thousands of alkaloids, terpenoids, and phenolic compounds to deter herbivores and microbes—many of which became foundational pharmaceuticals. We explore willow bark (salicylic acid/aspirin), cinchona bark (quinine), Pacific yew (paclitaxel/taxol), Madagascar periwinkle, and evidence-based pharmacognosy.',
        readings: [
          { type: 'Article', citation: 'Newman, D. J. & Cragg, G. M. (2020). "Natural Products as Sources of New Drugs over the Nearly Four Decades from 01/1981 to 09/2019." Journal of Natural Products 83(3): 770–803.', url: 'https://doi.org/10.1021/acs.jnatprod.9b01285.s009' },
          { type: 'Book', citation: 'Lewis, W. H. & Elvin-Lewis, M. P. F. Medical Botany: Plants Affecting Human Health (2nd ed.), Ch. 1.', url: 'https://doi.org/10.2307/4109845' },
          { type: 'OER', citation: 'In Defense of Plants — Plant Chemistry & Pharmacognosy Interviews.', url: 'https://www.indefenseofplants.com/' }
        ]
      },
      {
        focus: 'From flax linen, cotton, and hemp cordage to indigo, madder, and weld natural dyes, plants clothed and colored human history. We close by examining Traditional Ecological Knowledge (TEK), Indigenous plant reciprocity, and ethical protocols preventing biopiracy.',
        readings: [
          { type: 'Book', citation: 'Kimmerer, R. W. Braiding Sweetgrass: Indigenous Wisdom, Scientific Knowledge, and the Teachings of Plants.', url: 'https://doi.org/10.14321/jj.23440238.12' },
          { type: 'Article', citation: 'Turner, N. J., Ignace, M. B. & Ignace, R. (2000). "Traditional Ecological Knowledge and Wisdom of Aboriginal Peoples in British Columbia." Ecological Applications 10(5): 1275–1287.', url: 'https://doi.org/10.1890/1051-0761(2000)010[1275:tekawo]2.0.co;2' },
          { type: 'Book', citation: 'Balick, M. J. & Cox, P. A. Plants, People, and Culture: The Science of Ethnobotany (2nd ed.).', url: 'https://doi.org/10.1201/9781003049074' }
        ]
      }
    ],
    lib_bot_315: [
      {
        focus: 'Before photography—and still today in taxonomic descriptions—botanical illustration bridged art and precision science. We survey Renaissance woodcut herbals, Maria Sibylla Merian’s ecological plates in Suriname, Pierre-Joseph Redouté’s lilies, and Margaret Mee’s Amazonian florilegia.',
        readings: [
          { type: 'OER', citation: 'Biodiversity Heritage Library (BHL) — Digitized Historic Botanical Art & Florilegia.', url: 'https://www.biodiversitylibrary.org/' },
          { type: 'Book', citation: 'Blunt, W. & Stearn, W. T. The Art of Botanical Illustration (Rev. ed.), Ch. 1 & 9.', url: 'https://doi.org/10.2307/4120278' },
          { type: 'Article', citation: 'Sherwood, S. & Rix, M. Treasures of Botanical Art (Royal Botanic Gardens, Kew).', url: 'https://doi.org/10.1111/j.1467-8748.2008.00642_2.x' }
        ]
      },
      {
        focus: 'Scientific drawing trains the eye to notice diagnostic details photography often blurs. You will practice proportional measuring, continuous contour line drawing, mapping primary and reticulate leaf venation, and using graphite directional shading to render three-dimensional cylindrical stems and curving petals.',
        readings: [
          { type: 'Book', citation: 'West, K. How to Draw Plants: The Techniques of Botanical Illustration, Ch. 2–4.', url: 'https://openlibrary.org/works/OL21051948W' },
          { type: 'Book', citation: 'Woodin, W. The Botanical Illustrator’s Handbook, Ch. 3.', url: 'https://openlibrary.org/works/OL34330789W' }
        ]
      },
      {
        focus: 'A true botanical plate documents reproductive anatomy required for species identification. We study how illustrators use hand lenses to dissect and draw magnified stamens, pistils, ovary cross-sections, ovule placentation, and seed coats alongside accurate scale bars.',
        readings: [
          { type: 'Book', citation: 'Hodges, E. R. S. (ed.). The Guild Handbook of Scientific Illustration (2nd ed.), Ch. 12 ("Illustrating Plants").', url: 'https://doi.org/10.5962/p.356486' },
          { type: 'OER', citation: 'Ha, M. et al. Botany OER — Floral Dissection & Anatomy Diagrams.', url: 'https://bio.libretexts.org/Bookshelves/Botany/Botany_(Ha_Morrow_and_Algiers)' }
        ]
      },
      {
        focus: 'Transparent watercolor glazes capture the luminosity of living petals and foliage. You will practice mixing natural greens (avoiding flat tube greens), wet-on-dry layering, dry-brush texture for bark and fuzzy stems, and balancing habit, detail, and white space in a finished plate.',
        readings: [
          { type: 'Book', citation: 'Stevens, M. The Art of Botanical Painting (Society of Botanical Artists), Ch. 4–6.', url: 'https://doi.org/10.26686/wgtn.19288361' },
          { type: 'OER', citation: 'Kew Gardens — Shirley Sherwood Gallery of Botanical Art Online Features.', url: 'https://www.kew.org/' }
        ]
      }
    ],
    lib_bot_325: [
      {
        focus: 'Trees are the largest and oldest individual organisms on Earth. We investigate the biomechanical and hydraulic limits of tree height (why redwoods top out near 115 meters), CODIT compartmentalization of wood decay, and the extraordinary longevity of bristlecone pines and clonal quaking aspen groves.',
        readings: [
          { type: 'Article', citation: 'Koch, G. W., Sillett, S. C., Jennings, G. M. & Davis, S. D. (2004). "The limits to tree height." Nature 428: 851–854.', url: 'https://doi.org/10.2307/1313077' },
          { type: 'Book', citation: 'Thomas, P. A. Trees: Their Natural History (2nd ed., Cambridge University Press), Ch. 1–3.', url: 'https://openlibrary.org/works/OL8322913W' },
          { type: 'Book', citation: 'Haskell, D. G. The Songs of Trees: Stories from Nature’s Great Connectors.', url: 'https://doi.org/10.5558/tfc2018-011' }
        ]
      },
      {
        focus: 'Conifers dominate boreal taigas, alpine timberlines, and Pacific temperate rainforests. You will learn to distinguish pines (needle fascicles), spruces (square needles on woody pegs), firs (flat needles with suction-cup bases and upright cones), hemlocks, cedars, and cypresses.',
        readings: [
          { type: 'OER', citation: 'Arbor Day Foundation — Interactive Conifer & Broadleaf Tree Key.', url: 'https://www.arborday.org/trees/whattree/' },
          { type: 'Book', citation: 'Hardin, J. W., Leopold, D. J. & White, F. M. Harlow & Harrar’s Textbook of Dendrology (9th ed.), Conifer Families.', url: 'https://doi.org/10.1093/benz/9780199773787.article.b00196639' },
          { type: 'OER', citation: 'Missouri Botanical Garden — Woody Plant & Conifer Database.', url: 'https://www.missouribotanicalgarden.org/plantfinder/plantfindersearch.aspx' }
        ]
      },
      {
        focus: 'Identifying deciduous hardwoods in winter—when leaves are gone—is a classic dendrology rite of passage. We examine opposite vs. alternate branching (MADCapHorse mnemonic), terminal buds, bundle scars inside leaf scars, chambered pith, and diagnostic bark fissures across oaks, maples, birches, beeches, and hickories.',
        readings: [
          { type: 'Book', citation: 'Wojtech, M. Bark: A Field Guide to Trees of the Northeast (or regional equivalent).', url: 'https://doi.org/10.3119/0035-4902-114.957.103' },
          { type: 'Book', citation: 'Sibley, D. A. The Sibley Guide to Trees — Twig, Bud & Bark Identification Sections.', url: 'https://doi.org/10.5860/choice.47-3161' },
          { type: 'Article', citation: 'Hipp, A. L. et al. (2020). "Genomic landscape of the global oak phylogeny." New Phytologist 226(4): 1198–1212.', url: 'https://doi.org/10.1111/nph.16162' }
        ]
      },
      {
        focus: 'Old-growth forests are intricate multi-layered ecosystems built around nurse logs, standing snags, canopy epiphytes, and carbon-rich soils. We pair old-growth forest ecology with urban forestry—quantifying how city street canopies mitigate urban heat islands, filter stormwater, and support human well-being.',
        readings: [
          { type: 'Article', citation: 'Luyssaert, S. et al. (2008). "Old-growth forests as global carbon sinks." Nature 455: 213–215.', url: 'https://doi.org/10.3410/f.1121740.578811' },
          { type: 'Article', citation: 'Nowak, D. J. et al. (2014). "Tree and forest effects on air quality and human health in the United States." Environmental Pollution 193: 119–129.', url: 'https://doi.org/10.1016/j.envpol.2014.05.028' },
          { type: 'Book', citation: 'Wohlleben, P. / Franklin, J. F. et al. Ecological Forest Management, Ch. 4.', url: 'https://doi.org/10.1017/s0022149x26101734.sm001' }
        ]
      }
    ],
    lib_bot_335: [
      {
        focus: 'Long grouped with plants, fungi are actually closer evolutionary cousins of animals. This module examines chitinous cell walls, apical hyphal growth, absorptive extracellular digestion, mycelial networks, and the major fungal phyla (Chytridiomycota, Zygomycota, Glomeromycota, Ascomycota, and Basidiomycota).',
        readings: [
          { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 24 ("Fungi").', url: 'https://openstax.org/details/books/biology-2e' },
          { type: 'Book', citation: 'Money, N. P. Fungi: A Very Short Introduction (Oxford University Press), Ch. 1–3.', url: 'https://doi.org/10.1093/actrade/9780199688784.003.0006' },
          { type: 'Article', citation: 'Naranjo-Ortiz, M. A. & Gabaldón, T. (2019). "Fungal evolution: diversity, taxonomy and phylogeny of the Fungi." Biological Reviews 94(6): 2101–2137.', url: 'https://doi.org/10.3897/mycokeys.coll.254' }
        ]
      },
      {
        focus: 'Mushrooms are merely the reproductive fruiting bodies of vast subterranean mycelia. You will learn diagnostic macrofungi traits—cap margin, gill attachment, pores vs. teeth, partial and universal veils, and spore-print colors—while distinguishing saprotrophic wood decomposers from mycorrhizal forest partners and plant parasites.',
        readings: [
          { type: 'OER', citation: 'Kuo, M. MushroomExpert.com — Morphology, Spore Prints & Taxonomic Keys.', url: 'https://www.mushroomexpert.com/' },
          { type: 'Book', citation: 'Arora, D. Mushrooms Demystified (2nd ed.), Introduction & Key to Major Groups.', url: 'https://doi.org/10.2307/3759750' },
          { type: 'Article', citation: 'Floudas, D. et al. (2012). "The Paleozoic Origin of Enzymatic Lignin Decomposition Reconstructed from 31 Fungal Genomes." Science 336(6089): 1715–1719.', url: 'https://doi.org/10.1016/j.fbr.2019.06.002' }
        ]
      },
      {
        focus: 'Lichens are not single organisms, but miniature ecosystems uniting a mycobiont fungus with photosynthetic green algae and/or cyanobacteria (plus embedded basidiomycete yeasts). We classify crustose, foliose, and fruticose growth forms, examine rock weathering and pioneer colonization, and explore how lichens serve as sensitive bioindicators of sulfur dioxide and nitrogen air pollution.',
        readings: [
          { type: 'Article', citation: 'Spribille, T. et al. (2016). "Basidiomycete yeasts in the cortex of ascomycete macrolichens." Science 353(6298): 488–492.', url: 'https://doi.org/10.1126/science.aaf8287' },
          { type: 'Book', citation: 'Brodo, I. M., Sharnoff, S. D. & Sharnoff, S. Lichens of North America, Introduction.', url: 'https://doi.org/10.29173/bluejay5827' },
          { type: 'OER', citation: 'Kew Gardens Science — Lichens & Symbiosis Research Features.', url: 'https://www.kew.org/science' }
        ]
      },
      {
        focus: 'Fungi shape human diets, medicine, and global food security. We examine yeast and koji fermentation, penicillin and statin discovery, devastating plant pathogens (chestnut blight, potato late blight, banana Fusarium wilt), experimental mycoremediation, and ethical sustainable foraging.',
        readings: [
          { type: 'Article', citation: 'Fisher, M. C. et al. (2012). "Emerging fungal threats to animal, plant and ecosystem health." Nature 484: 186–194.', url: 'https://doi.org/10.3410/f.715097869.790502926' },
          { type: 'Book', citation: 'Sheldrake, M. Entangled Life, Ch. 6–8 ("Radical Mycology" & "Making Sense of Fungi").', url: 'https://openlibrary.org/works/OL20758206W' },
          { type: 'Book', citation: 'Hudler, G. W. Magical Mushrooms, Mischievous Molds (Princeton University Press).', url: 'https://doi.org/10.1515/9780691207230' }
        ]
      }
    ]
  };

  if (typeof global.CurioApplyEnrichment === 'function') {
    global.CurioApplyEnrichment(BOTANY_MODULES);
  }
})(window);
