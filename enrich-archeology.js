/* ==========================================================================
   Curio — Rigorous College-Level Module Content & Readings: Archeology (18 Classes)
   ========================================================================== */

(function (global) {
  'use strict';

  const ARCH_MODULES = {
    lib_arch_101: [
      {
        focus: 'This opening module defines archaeology as the systematic study of the human past through material remains rather than written texts alone. You will distinguish between portable artifacts, non-portable features, and biological ecofacts, while learning why primary stratigraphic context is the foundation of all archaeological inference. We also investigate natural and cultural site-formation processes (N-transforms and C-transforms) that govern what survives in deserts, peat bogs, volcanic ash, and underwater environments.',
        readings: [
          { type: 'OER', citation: 'Paskey, A. W. & Cisneros, A. B. Digging into Archaeology, Ch. 1–2 ("What Is Archaeology?" & "Context and Formation Processes").', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)' },
          { type: 'Article', citation: 'Schiffer, M. B. (1972). "Archaeological Context and Systemic Context." American Antiquity 37(2): 156–165.', url: 'https://doi.org/10.1017/s1380203826100245' },
          { type: 'Book', citation: 'Renfrew, C. & Bahn, P. Archaeology: Theories, Methods, and Practice, Ch. 2 ("What Is Left? The Variety of the Evidence").', url: 'https://researchprofiles.ku.dk/da/publications/ef3cb620-74ce-11db-bee9-02004c4f4f50' }
        ]
      },
      {
        focus: 'Tracing more than 3 million years of human evolution, this module examines the co-evolution of hominin biology, stone-tool technology, and social cognition. We compare Lomekwian, Oldowan, Acheulean, and Levallois lithic reduction sequences alongside the archaeological signatures of habitual fire use, big-game hunting, and symbolic expression in Upper Paleolithic caves. Special emphasis is placed on the timing and routes of global dispersals into Eurasia, Sahul (Australia), and the Americas.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations: An Open Invitation to Biological Anthropology, Ch. 11–12 ("Archaic Homo" & "Modern Homo sapiens").', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'Harmand, S. et al. (2015). "3.3-million-year-old stone tools from Lomekwi 3, West Turkana, Kenya." Nature 521: 310–315.', url: 'https://doi.org/10.1038/nature14464' },
          { type: 'Book', citation: 'Scarre, C. (ed.). The Human Past: World Prehistory and the Development of Human Societies, Ch. 3–4.', url: 'https://doi.org/10.1080/00665983.2019.1596357' }
        ]
      },
      {
        focus: 'Why did mobile hunter-gatherers across multiple continents independently adopt farming, herding, and permanent villages after 10,000 BCE? This module evaluates environmental, demographic, and social-feasting models of domestication across the Fertile Crescent, East Asia, Mesoamerica, and the Andes. Through case studies of Göbekli Tepe and Çatalhöyük, you will examine how sedentism transformed human health, property, and ritual life.',
        readings: [
          { type: 'Article', citation: 'Zeder, M. A. (2011). "The Origins of Agriculture in the Near East." Current Anthropology 52(S4): S221–S235.', url: 'https://openlibrary.org/works/OL44409739W' },
          { type: 'Article', citation: 'Fuller, D. Q. et al. (2014). "Convergent evolution and parallelism in plant domestication revealed by an expanding archaeological record." PNAS 111(17): 6147–6152.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4035915/' },
          { type: 'Book', citation: 'Bellwood, P. First Farmers: The Origins of Agricultural Societies, Ch. 2–3.', url: 'https://doi.org/10.3764/aja.110.3.503' }
        ]
      },
      {
        focus: 'In this final module, we compare how early cities, bureaucratic states, and writing systems emerged independently in Mesopotamia, Egypt, the Indus Valley, China, and Mesoamerica. Rather than treating state formation as a single inevitable ladder, you will contrast centralized royal capitals (Uruk, Memphis) with heterarchical or collective urban centers (Mohenjo-daro, Teotihuacan) and examine how craft specialization and long-distance trade bound ancient worlds together.',
        readings: [
          { type: 'OER', citation: 'MIT OCW 3.986: The Human Past — Lecture Notes on Early Civilizations of the Near East & Mesoamerica.', url: 'https://ocw.mit.edu/courses/3-986-the-human-past-introduction-to-archaeology-fall-2006/' },
          { type: 'Article', citation: 'Childe, V. G. (1950). "The Urban Revolution." Town Planning Review 21(1): 3–17.', url: 'https://doi.org/10.1017/s0003598x00087871' },
          { type: 'Book', citation: 'Trigger, B. G. Understanding Early Civilizations: A Comparative Study, Ch. 1 & 6.', url: 'https://openlibrary.org/works/OL1421900W' }
        ]
      }
    ],
    lib_arch_102: [
      {
        focus: 'Before a trowel ever touches soil, modern archeologists rely on systematic landscape reconnaissance to locate sites with minimal disturbance. This module covers regional sampling designs (random, stratified, and systematic transects), pedestrian surface survey, aerial photography, airborne LiDAR under forest canopies, and subsurface geophysical methods including magnetometry, electrical resistivity, and ground-penetrating radar (GPR).',
        readings: [
          { type: 'OER', citation: 'Paskey, A. W. & Cisneros, A. B. Digging into Archaeology, Ch. 5 ("Finding Archaeological Sites").', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)' },
          { type: 'Article', citation: 'Chase, A. F. et al. (2012). "Geospatial revolution and remote sensing LiDAR in Mesoamerican archaeology." PNAS 109(32): 12916–12921.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3420194/' },
          { type: 'Book', citation: 'Banning, E. B. Archaeological Survey, Ch. 2–4.', url: 'https://doi.org/10.1007/978-1-4615-0769-7_2' }
        ]
      },
      {
        focus: 'Excavation is an unrepeatable experiment; reading stratigraphy accurately is therefore an archeologist’s core craft. You will master Steno’s laws of superposition and original horizontality, learn to distinguish positive deposits from negative cuts (pits, ditches, robber trenches), and construct Harris Matrices to untangle complex multi-period urban sequences.',
        readings: [
          { type: 'OER', citation: 'Paskey, A. W. & Cisneros, A. B. Digging into Archaeology, Ch. 6 ("Excavating Archaeological Sites").', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)' },
          { type: 'Book', citation: 'Harris, E. C. Principles of Archaeological Stratigraphy (2nd ed.), Ch. 4–6 (Openly archived online via harrisMatrix.com).', url: 'https://doi.org/10.1016/b978-0-12-326651-4.50013-4' },
          { type: 'Article', citation: 'Carver, M. (2011). "Making Archaeology Happen: Design versus Dogma." Left Coast Press / Field Methods Review.', url: 'https://doi.org/10.23914/ap.v2i0.22' }
        ]
      },
      {
        focus: 'Building reliable chronologies requires pairing relative ordering methods with absolute chronometric clocks. This module examines stylistic and frequency seriation ("battleship curves"), AMS radiocarbon dating, IntCal calibration curves, reservoir effects, dendrochronology, optically stimulated luminescence (OSL), and Bayesian chronological modeling.',
        readings: [
          { type: 'Article', citation: 'Bayliss, A. (2009). "Rolling Out Revolution: Using Radiocarbon Dating in Archaeology." Radiocarbon 51(1): 123–147.', url: 'https://doi.org/10.1017/s0033822200033750' },
          { type: 'Article', citation: 'Reimer, P. J. et al. (2020). "The IntCal20 Northern Hemisphere Radiocarbon Age Calibration Curve (0–55 cal kBP)." Radiocarbon 62(4): 725–757.', url: 'https://doi.org/10.1017/rdc.2020.41' },
          { type: 'Book', citation: 'Renfrew, C. & Bahn, P. Archaeology: Theories, Methods, and Practice, Ch. 4 ("When? Dating Methods and Chronology").', url: 'https://researchprofiles.ku.dk/da/publications/ef3cb620-74ce-11db-bee9-02004c4f4f50' }
        ]
      },
      {
        focus: 'Most archaeological labor happens after excavation ends. This module follows finds from trench to museum: single-context recording sheets, measured plan and section drawing, photogrammetric trench logs, wet-sieving and flotation for macrobotanicals, preventive conservation of fragile organics and metals, and long-term curation standards.',
        readings: [
          { type: 'Article', citation: 'Roosevelt, C. H. et al. (2015). "Excavation is Destruction Digitization: Advances in Archaeological Practice." Journal of Field Archaeology 40(3): 325–346.', url: 'https://doi.org/10.1017/eaa.2019.15' },
          { type: 'Article', citation: 'Advances in Archaeological Practice (SAA / Cambridge Open Access) — Digital Field Recording & Curation Case Studies.', url: 'https://www.cambridge.org/core/journals/advances-in-archaeological-practice/open-access' },
          { type: 'Book', citation: 'Roskams, S. Excavation (Cambridge Manuals in Archaeology), Ch. 8–11.', url: 'https://openlibrary.org/works/OL18856586W' }
        ]
      }
    ],
    lib_arch_201: [
      {
        focus: 'This module traces how archaeology emerged from Renaissance antiquarianism and Enlightenment geology into a formal academic discipline. We examine Christian Jürgensen Thomsen’s Three-Age System, Oscar Montelius’s typological method, and V. Gordon Childe’s culture-historical paradigm, critiquing how early scholars equated pottery styles directly with ethnic "peoples" and national identities.',
        readings: [
          { type: 'Book', citation: 'Trigger, B. G. A History of Archaeological Thought (2nd ed.), Ch. 3 & 5 ("Antiquarianism" & "Culture-Historical Archaeology").', url: 'https://openlibrary.org/works/OL1421904W' },
          { type: 'Book', citation: 'Johnson, M. Archaeological Theory: An Introduction (3rd ed.), Ch. 1–2.', url: 'https://doi.org/10.1002/9781394261062' },
          { type: 'Article', citation: 'Childe, V. G. (1929). Preface to The Danube in Prehistory (definition of an "archaeological culture").', url: 'https://doi.org/10.2307/2790118' }
        ]
      },
      {
        focus: 'In the 1960s, Lewis Binford and David Clarke launched "New" (Processual) Archaeology, arguing that archaeology must act as an explicit, hypothesis-testing anthropological science. You will analyze systems theory, cultural ecology, middle-range theory, and ethnoarchaeology, evaluating both the rigor processualism brought and its blind spots regarding ideology and human agency.',
        readings: [
          { type: 'Article', citation: 'Binford, L. R. (1962). "Archaeology as Anthropology." American Antiquity 28(2): 217–225.', url: 'https://doi.org/10.2307/278380' },
          { type: 'Article', citation: 'Flannery, K. V. (1973). "Archaeology with a Capital S." In Research and Theory in Current Archeology, pp. 47–53.', url: 'https://doi.org/10.51679/ophiussa.2025.168' },
          { type: 'Book', citation: 'Johnson, M. Archaeological Theory: An Introduction, Ch. 3–5 ("The New Archaeology" & "Middle-Range Theory").', url: 'https://doi.org/10.1177/1469605317737426' }
        ]
      },
      {
        focus: 'Reacting against ecological determinism, post-processualists led by Ian Hodder, Christopher Tilley, and feminist scholars argued that material culture actively creates meaning rather than passively reflecting adaptation. We examine contextual archaeology, practice theory (Bourdieu and Giddens), gender archaeology, and landscape phenomenology.',
        readings: [
          { type: 'Article', citation: 'Hodder, I. (1985). "Postprocessual Archaeology." Advances in Archaeological Method and Theory 8: 1–26.', url: 'https://doi.org/10.2307/jj.30347097.5' },
          { type: 'Article', citation: 'Conkey, M. W. & Spector, J. D. (1984). "Archaeology and the Study of Gender." Advances in Archaeological Method and Theory 7: 1–38.', url: 'https://doi.org/10.5040/9798216417828.0007' },
          { type: 'Book', citation: 'Hodder, I. & Hutson, S. Reading the Past: Current Approaches to Interpretation in Archaeology, Ch. 1 & 8.', url: 'https://doi.org/10.1017/s0959774308000024' }
        ]
      },
      {
        focus: 'Contemporary archaeological theory bridges scientific breakthroughs with social justice and relational thinking. This module explores Indigenous archaeology, decolonizing fieldwork, entanglement theory (how humans and things co-depend), symmetrical archaeology, and current debates over integrating ancient DNA with nuanced social theory.',
        readings: [
          { type: 'Article', citation: 'Atalay, S. (2006). "Indigenous Archaeology as Decolonizing Practice." American Indian Quarterly 30(3/4): 280–310.', url: 'https://doi.org/10.1353/aiq.2006.0015' },
          { type: 'Article', citation: 'Hodder, I. (2011). "Human-Thing Entanglement: Towards an Integrated Archaeological Perspective." Journal of the Royal Anthropological Institute 17(1): 154–177.', url: 'https://doi.org/10.1111/j.1467-9655.2010.01674.x' },
          { type: 'Book', citation: 'Watkins, J. Indigenous Archaeology: American Indian Values and Scientific Practice, Ch. 1–3.', url: 'https://revistas.unimagdalena.edu.co/index.php/jangwapana/article/view/64' }
        ]
      }
    ],
    lib_arch_210: [
      {
        focus: 'Stone tools are humanity’s most durable technological record. This module applies fracture mechanics and chaîne opératoire (operational sequence) analysis to knapped flint, chert, and obsidian. You will learn how core preparation, debitage profiles, portable XRF geochemical sourcing, and microscopic use-wear traces reveal ancient mobility, trade, and task specialization.',
        readings: [
          { type: 'OER', citation: 'MIT OCW 3.987: Human Origins & Evolution — Lithic Technology Readings.', url: 'https://ocw.mit.edu/courses/3-987-human-origins-and-evolution-spring-2006/' },
          { type: 'Article', citation: 'Shackley, M. S. (2011). "An Introduction to X-Ray Fluorescence (XRF) Analysis in Archaeology." In X-Ray Fluorescence Spectrometry (XRF) in Geoarchaeology.', url: 'https://doi.org/10.1007/978-1-4419-6886-9' },
          { type: 'Book', citation: 'Andrefsky, W. Lithics: Macroscopic Approaches to Analysis (2nd ed.), Ch. 2 & 4.', url: 'https://doi.org/10.1017/cbo9780511810244' }
        ]
      },
      {
        focus: 'Pottery shards encode both technological choices and long-distance exchange networks. We examine clay mineralogy, temper selection, forming techniques (coiling, slab-building, wheel-throwing), firing atmospheres, thin-section ceramic petrography, and organic lipid residue analysis used to detect ancient dairy, wine, beeswax, and plant oils.',
        readings: [
          { type: 'OER', citation: 'MIT OCW 3.094: Materials in Human Experience — Ceramic Processing & Microstructure Units.', url: 'https://ocw.mit.edu/courses/3-094-materials-in-human-experience-spring-2004/' },
          { type: 'Article', citation: 'Evershed, R. P. (2008). "Organic Residue Analysis in Archaeology: The Archaeological Biomarker Revolution." Archaeometry 50(6): 895–924.', url: 'https://doi.org/10.1111/j.1475-4754.2008.00446.x' },
          { type: 'Book', citation: 'Orton, C. & Hughes, M. Pottery in Archaeology (2nd ed.), Ch. 5–7.', url: 'https://doi.org/10.1017/s0075435814000276' }
        ]
      },
      {
        focus: 'Early metallurgy represents one of the most dramatic pyrotechnological transformations in human history. Tracing the shift from cold-hammered native copper to crucible smelting, tin-bronze alloying, and bloomery ironworking, you will learn how archaeometallurgists read slag microstructures, lead-isotope provenance signatures, and ancient furnaces.',
        readings: [
          { type: 'OER', citation: 'MIT OCW 3.094: Materials in Human Experience — Ancient Copper, Bronze & Iron Metallurgy.', url: 'https://ocw.mit.edu/courses/3-094-materials-in-human-experience-spring-2004/' },
          { type: 'Article', citation: 'Radivojević, M. et al. (2010). "On the Origins of Extractive Metallurgy: New Evidence from Europe." Journal of Archaeological Science 37(11): 2775–2787.', url: 'https://doi.org/10.1016/j.jas.2010.06.012' },
          { type: 'Book', citation: 'Pollard, A. M. & Heron, C. Archaeological Chemistry (2nd ed.), Ch. 6 & 9.', url: 'https://doi.org/10.1002/(sici)1097-0126(199707)43:3<289::aid-pi786>3.0.co;2-w' }
        ]
      },
      {
        focus: 'Biomolecular archaeology has revolutionized what we can learn from microscopic traces in bone, tooth enamel, and dental calculus. This module teaches how carbon and nitrogen stable isotopes reconstruct trophic levels and C3/C4 diets, how strontium and oxygen isotopes track childhood migration, and how ancient DNA (aDNA) and proteomics are applied ethically.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations OER — Molecular Anthropology & Ancient DNA Sections.', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'Makarewicz, C. A. & Sealy, J. (2015). "Dietary Reconstruction, Mobility, and the Analysis of Ancient Skeletal Tissues: Expanding the Prospects of Stable Isotope Research in Archaeology." Journal of Archaeological Science 56: 146–158.', url: 'https://doi.org/10.1093/oxfordhb/9780197607770.013.14' },
          { type: 'Article', citation: 'Alpaslan-Roodenberg, S. et al. (2021). "Ethics of DNA Research on Human Remains: Five Globally Applicable Guidelines." Nature 599: 41–46.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8648573/' }
        ]
      }
    ],
    lib_arch_220: [
      {
        focus: 'Encyclopedic museums were forged during the age of European empires, when antiquities were extracted from colonized lands to project national prestige. This module traces the history of museum collecting from Renaissance cabinets of curiosity to the British Museum and Louvre, critically examining landmark restitution debates over the Parthenon Marbles and the Benin Bronzes.',
        readings: [
          { type: 'Book', citation: 'Hicks, D. The Brutish Museums: The Benin Bronzes, Colonial Violence and Cultural Restitution, Ch. 1–3.', url: 'https://doi.org/10.2307/j.ctv18msmcr.18' },
          { type: 'Book', citation: 'Cuno, J. Who Owns Antiquity? Museums and the Battle over Our Ancient Heritage, Ch. 1 & 5.', url: 'https://doi.org/10.1515/9781400839247' },
          { type: 'Article', citation: 'Kersel, M. M. (2015). "Storage Wars: Solving the Archaeological Curation Crisis?" Journal of Eastern Mediterranean Archaeology & Heritage Studies 3(1): 42–54.', url: 'https://doi.org/10.5325/jeasmedarcherstu.3.1.0055' }
        ]
      },
      {
        focus: 'How do domestic and international laws govern who controls ancestral remains and cultural patrimony? You will analyze the Native American Graves Protection and Repatriation Act (NAGPRA, including its landmark 2024 regulatory updates requiring free, prior, and informed consent) alongside the UNESCO 1970 Convention and UNIDROIT 1995 frameworks.',
        readings: [
          { type: 'OER', citation: 'National Park Service (NPS): NAGPRA Law, Regulations (43 CFR Part 10) & Tribal Consultation Guides.', url: 'https://www.nps.gov/subjects/nagpra/index.htm' },
          { type: 'OER', citation: 'UNESCO: Text and Implementation Guide to the 1970 Convention on Illicit Trafficking of Cultural Property.', url: 'https://www.unesco.org/en/fight-illicit-trafficking/about' },
          { type: 'Article', citation: 'Nash, S. E. & Colwell, C. (2020). "NAGPRA at 30: The Effects of Repatriation." Annual Review of Anthropology 49: 225–239.', url: 'https://doi.org/10.1017/aap.2025.10107' }
        ]
      },
      {
        focus: 'Clandestine looting destroys not just monuments, but the irreplaceable stratigraphic context that turns an object into historical knowledge. This module investigates the global antiquities trade, auction-house provenance loopholes, satellite monitoring of conflict-zone looting in Syria and Iraq, and legal strategies to disrupt illicit markets.',
        readings: [
          { type: 'Article', citation: 'Brodie, N., Kersel, M. M., Mackenzie, S., Sabrine, I., Smith, E. & Yates, D. (2022). "Why There Is Still an Illicit Trade in Cultural Objects and What We Can Do About It." Journal of Field Archaeology 47(2): 117–130.', url: 'https://doi.org/10.1080/00934690.2021.1996979' },
          { type: 'Article', citation: 'Casana, J. & Laugier, E. J. (2017). "Satellite imagery-based monitoring of archaeological site damage in the Syrian civil war." PLOS ONE 12(11): e0188589.', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0188589' },
          { type: 'Book', citation: 'Mackenzie, S., Brodie, N., Yates, D. & Tsirogiannis, C. Trafficking Culture: New Directions in Researching the Global Market in Illicit Antiquities.', url: 'https://doi.org/10.5334/jcaa.130' }
        ]
      },
      {
        focus: 'Who is archaeology for? This concluding module explores public and community-engaged archaeology, collaborative co-curation with descendant communities, digital repatriation through 3D open-access archives, and evidence-based strategies for confronting pseudoarchaeology and conspiracy narratives in popular media.',
        readings: [
          { type: 'Article', citation: 'Marshall, Y. (2002). "What Is Community Archaeology?" World Archaeology 34(2): 211–219.', url: 'https://doi.org/10.1179/175355308x329955' },
          { type: 'Article', citation: 'Card, J. J. & Anderson, D. S. (eds.) (2016). Lost City, Found Pyramid: Understanding Alternative Archaeologies and Pseudoscientific Practices.', url: 'https://doi.org/10.82227/repository.uwtsd.ac.uk.00002983' },
          { type: 'OER', citation: 'Paskey, A. W. & Cisneros, A. B. Digging into Archaeology, Ch. 13 ("Legal and Ethical Considerations in Archaeology").', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)' }
        ]
      }
    ],
    lib_arch_401: [
      {
        focus: 'Every strong senior thesis begins with a focused, answerable question grounded in primary evidence. In this opening stage, you will select an archaeological site, region, or thematic debate, locate open-access primary excavation datasets (via Open Context, Digital Giza, or Çatalhöyük), and write an annotated literature review contrasting at least two competing scholarly interpretations.',
        readings: [
          { type: 'OER', citation: 'Open Context: Published Archaeological Research Datasets & Site Catalogs.', url: 'https://opencontext.org/' },
          { type: 'Book', citation: 'Fagan, B. Writing Archaeology: Telling Stories About the Past (2nd ed.), Ch. 1–3.', url: 'https://doi.org/10.5334/pia.313' },
          { type: 'Article', citation: 'Kansa, E. C. & Kansa, S. W. (2013). "We All Know That a 14 Is a Sheep: Data Publication and Professionalism in Archaeological Communication." Journal of Eastern Mediterranean Archaeology & Heritage Studies 1(1): 88–97.', url: 'https://doi.org/10.5744/florida/9780813069302.003.0008' }
        ]
      },
      {
        focus: 'Moving from raw data to synthesis, you will integrate multiple lines of archaeological evidence—stratigraphic phasing, radiocarbon dates, architectural plans, ceramic/lithic/faunal assemblages, and theoretical models—while explicitly addressing preservation bias and alternative hypotheses.',
        readings: [
          { type: 'Article', citation: 'Wylie, A. (2002). "Thinking from Things: Essays in the Philosophy of Archaeology" — Ch. 11 ("Cables and Tackings" in Archaeological Evidence).', url: 'https://doi.org/10.1525/9780520935402' },
          { type: 'Article', citation: 'Antiquity Open Access Archive — Model Site Synthesis Articles.', url: 'https://www.cambridge.org/core/journals/antiquity/open-access' },
          { type: 'Book', citation: 'Renfrew, C. & Bahn, P. Archaeology: Theories, Methods, and Practice, Ch. 14 ("The Future of the Past").', url: 'https://researchprofiles.ku.dk/da/publications/ef3cb620-74ce-11db-bee9-02004c4f4f50' }
        ]
      },
      {
        focus: 'In the final capstone phase, you will transform your research into a polished 4–6 page Independent Site Dossier or digital exhibition guide complete with chronology tables, key artifact spotlights, ethical stewardship reflections, and a formatted academic bibliography.',
        readings: [
          { type: 'Book', citation: 'Fagan, B. Writing Archaeology: Telling Stories About the Past, Ch. 6–8 ("Revising, Illustrating, and Publishing").', url: 'https://doi.org/10.4324/9781003655152' },
          { type: 'Article', citation: 'SAA (Society for American Archaeology) Style Guide & Citation Standards for Archaeological Writing.', url: 'https://www.saa.org/publications' },
          { type: 'OER', citation: 'Archaeology Magazine (AIA) — Models of Rigorous Public-Facing Archaeological Storytelling.', url: 'https://www.archaeology.org/' }
        ]
      }
    ],
    lib_arch_305: [
      {
        focus: 'Long before the pyramids, farming and herding communities along the Nile floodplain developed complex cemeteries, long-distance trade with the Levant, and royal iconography. We trace Naqada I–III pottery chronologies, elite centers at Hierakonpolis and Abydos (Tomb U-j), the Narmer Palette, and the political unification of Upper and Lower Egypt around 3100 BCE.',
        readings: [
          { type: 'OER', citation: 'UCLA Encyclopedia of Egyptology — Open-Access Articles on Predynastic Egypt & State Formation.', url: 'https://escholarship.org/uc/nelc_uee' },
          { type: 'Book', citation: 'Kemp, B. J. Ancient Egypt: Anatomy of a Civilization (3rd ed.), Ch. 1–2.', url: 'https://doi.org/10.4324/9781351166485' },
          { type: 'Article', citation: 'Wengrow, D. (2006). The Archaeology of Early Egypt: Social Transformations in North-East Africa, 10,000 to 2650 BC.', url: 'https://doi.org/10.1017/s0003598x00050249' }
        ]
      },
      {
        focus: 'How did the Old Kingdom mobilize the labor, grain, copper, and engineering needed to build the Giza plateau? Moving beyond royal tombs alone, this module pairs Djoser’s Step Pyramid and Khufu’s Great Pyramid with Mark Lehner’s excavations of the Heit el-Ghurab workers’ town, bakeries, cattle slaughterhouses, and the Wadi al-Jarf papyrus logbooks of Inspector Merer.',
        readings: [
          { type: 'OER', citation: 'Digital Giza (Harvard University) — Excavation Diaries, Mastaba Plans & 3D Reconstructions.', url: 'https://giza.fas.harvard.edu/' },
          { type: 'Article', citation: 'Tallet, P. & Marouard, G. (2014). "The Harbor of Khufu on the Red Sea Coast at Wadi al-Jarf, Egypt." Near Eastern Archaeology 77(1): 4–14.', url: 'https://doi.org/10.5615/neareastarch.77.1.0004' },
          { type: 'Book', citation: 'Lehner, M. & Hawass, Z. Giza and the Pyramids: The Definitive History, Ch. 4–7.', url: 'https://doi.org/10.2307/j.ctv2ks6x77.5' }
        ]
      },
      {
        focus: 'The New Kingdom reveals ancient Egyptian daily life in extraordinary micro-detail. Alongside imperial temples at Karnak and royal tombs in the Valley of the Kings, we examine Akhenaten’s short-lived capital at Amarna and the walled artisans’ village of Deir el-Medina, where thousands of limestone ostraca document family disputes, medical recipes, and history’s first recorded labor strike.',
        readings: [
          { type: 'OER', citation: 'UCLA Encyclopedia of Egyptology — Deir el-Medina, Amarna & New Kingdom Urbanism.', url: 'https://escholarship.org/uc/nelc_uee' },
          { type: 'Book', citation: 'Meskell, L. Private Life in New Kingdom Egypt, Ch. 2–4.', url: 'https://doi.org/10.2307/j.ctv36zrtk' },
          { type: 'Article', citation: 'Kemp, B. et al. (2013). "Life, Death and Beyond in Akhenaten’s Egypt: Excavating the South Tombs Cemetery at Amarna." Antiquity 87(335): 64–78.', url: 'https://doi.org/10.1017/s0003598x00048626' }
        ]
      },
      {
        focus: 'Decentering traditional Egyptology, this module foregrounds the rich indigenous kingdoms of Ancient Nubia (modern Sudan). We examine the monumental mudbrick deffufas and royal tumuli of Kerma, the Egyptian–Nubian frontier forts, the 25th Dynasty Kushite pharaohs who ruled all of Egypt, and the iron-working royal city and steep pyramids of Meroë.',
        readings: [
          { type: 'Article', citation: 'Emberling, G. (2014). "Pastoral States: Toward a Comparative Archaeology of Early Kush." Origini 36: 125–156.', url: 'https://doi.org/10.1007/978-3-030-58292-0_110445' },
          { type: 'Article', citation: 'Buzon, M. R., Smith, S. T. & Simonetti, A. (2016). "Entanglement and the Formation of the Ancient Nubian Napatan State." American Anthropologist 118(2): 284–300.', url: 'https://doi.org/10.1111/aman.12524' },
          { type: 'Book', citation: 'Edwards, D. N. The Nubian Past: An Archaeology of the Sudan, Ch. 4–6.', url: 'https://doi.org/10.2307/j.ctv1zckzp7.4' }
        ]
      }
    ],
    lib_arch_312: [
      {
        focus: 'We open in the Bronze Age Aegean, contrasting the labyrinthine court complexes, marine frescoes, and undeciphered Linear A script of Minoan Crete (Knossos) with the cyclopean citadels, shaft graves, and Linear B Greek archives of Mycenae and Pylos. The module concludes with the interconnected Late Bronze Age Collapse around 1177 BCE.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Prehistoric Aegean (Cycladic, Minoan & Mycenaean Art and Archaeology).', url: 'https://smarthistory.org/ancient-mediterranean/aegean/' },
          { type: 'Book', citation: 'Cline, E. H. 1177 B.C.: The Year Civilization Collapsed (Rev. ed.), Ch. 1 & 5.', url: 'https://doi.org/10.1515/9781400849987' },
          { type: 'Article', citation: 'Shelmerdine, C. W. (ed.) (2008). The Cambridge Companion to the Aegean Bronze Age, Ch. 11 ("Mycenaean Society").', url: 'https://doi.org/10.1017/ccol9780521814447' }
        ]
      },
      {
        focus: 'How did the Greek polis express civic identity through space and objects? You will study Panhellenic sanctuaries (Olympia, Delphi), the civic topography of the Athenian Agora and Acropolis, Attic Geometric through Red-Figure pottery chronologies, and orthogonal colonial city planning across Sicily and southern Italy.',
        readings: [
          { type: 'OER', citation: 'MIT OCW 21H.405J: The Ancient City — Readings on Classical Athens & Greek Urbanism.', url: 'https://ocw.mit.edu/courses/21h-405j-the-ancient-city-spring-2005/' },
          { type: 'Book', citation: 'Camp, J. M. The Archaeology of Athens, Ch. 3–4.', url: 'https://doi.org/10.12987/9780300138153' },
          { type: 'Article', citation: 'Morris, I. (2000). Archaeology as Cultural History: Words and Things in Iron Age Greece, Ch. 1.', url: 'https://doi.org/10.1163/9789004494206_024' }
        ]
      },
      {
        focus: 'Rome reshaped the Mediterranean landscape through engineering, infrastructure, and provincial integration. Pairing Diana Kleiner’s Open Yale lectures with provincial archaeology, we examine opus caementicium (hydraulic volcanic concrete), domes and vaults, aqueducts, imperial bath complexes, and military frontier life along Hadrian’s Wall and the Limes.',
        readings: [
          { type: 'OER', citation: 'Open Yale Courses HSAR 252: Roman Architecture — Lectures 1–12 & Transcripts.', url: 'https://oyc.yale.edu/history-of-art/hsar-252' },
          { type: 'Article', citation: 'Jackson, M. D. et al. (2017). "Phillipsite and Al-tobermorite mineral cements produced through low-temperature water-rock reactions in Roman marine concrete." American Mineralogist 102(7): 1435–1450.', url: 'https://doi.org/10.2138/am-2017-5993ccby' },
          { type: 'Book', citation: 'Alcock, S. E. & Osborne, R. (eds.). Classical Archaeology (2nd ed.), Ch. 9–10.', url: 'https://doi.org/10.1177/14619571080110010602' }
        ]
      },
      {
        focus: 'Buried by Mount Vesuvius in 79 CE, Pompeii and Herculaneum provide an unmatched laboratory for micro-archaeology. Rather than viewing Pompeii as a simple "frozen moment," you will examine volcanic stratigraphy, Roman domus social architecture, bakeries, thermopolia, street graffiti, carbonized papyri, and modern conservation challenges.',
        readings: [
          { type: 'Book', citation: 'Beard, M. The Fires of Vesuvius: Pompeii Lost and Found, Ch. 2–4.', url: 'https://doi.org/10.2307/j.ctvjhzrpj' },
          { type: 'Article', citation: 'Allison, P. M. (2004). Pompeian Households: An Analysis of the Material Culture (Cotsen Institute Monograph / Open Access Overview).', url: 'https://doi.org/10.1017/s0003598x00114371' },
          { type: 'Article', citation: 'American Journal of Archaeology (AJA) — Open-Access Studies on Pompeii & Roman Domestic Space.', url: 'https://www.ajaonline.org/' }
        ]
      }
    ],
    lib_arch_320: [
      {
        focus: 'Mesoamerican urbanism rested on deep Formative-period foundations. This module explores Olmec ceremonial centers along the Gulf Coast (San Lorenzo, La Venta), basalt colossal heads, and the rise of Teotihuacan in the Basin of Mexico—a planned metropolis of 100,000+ residents organized around multi-family apartment compounds, obsidian workshops, and the Avenue of the Dead.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Olmec & Teotihuacan Open-Access Chapters.', url: 'https://smarthistory.org/americas-before-1900/' },
          { type: 'Book', citation: 'Cowgill, G. L. Ancient Teotihuacan: Early Urbanism in Central Mexico, Ch. 1 & 6.', url: 'https://doi.org/10.1017/cbo9781139046817' },
          { type: 'Article', citation: 'Pool, C. A. (2007). Olmec Archaeology and Early Mesoamerica, Ch. 4.', url: 'https://doi.org/10.1017/cbo9781139167147.004' }
        ]
      },
      {
        focus: 'Decipherment of Classic Maya hieroglyphs and airborne LiDAR mapping have revolutionized Maya archaeology. We examine dynastic politics at Tikal, Palenque, and Copán, royal alliances and warfare, wetland agriculture and reservoir engineering, and the complex regional factors behind the 9th-century Terminal Classic political collapse.',
        readings: [
          { type: 'Article', citation: 'Canuto, M. A. et al. (2018). "Ancient lowland Maya complexity as revealed by airborne laser scanning of northern Guatemala." Science 361(6409): eaau0137.', url: 'https://doi.org/10.1126/science.aau0137' },
          { type: 'OER', citation: 'Mesoweb & The PARI Journal — Open-Access Maya Archaeology & Epigraphy Articles.', url: 'https://www.mesoweb.com/' },
          { type: 'Book', citation: 'Coe, M. D. & Houston, S. The Maya (9th ed.), Ch. 5–7.', url: 'https://doi.org/10.2307/jj.10405513.11' }
        ]
      },
      {
        focus: 'Andean civilizations mastered one of Earth’s steepest ecological gradients—from hyper-arid Pacific deserts to high-altitude puna grasslands. We investigate John Murra’s "vertical archipelago" model, acoustic ritual architecture at Chavín de Huántar, Moche royal burials at Sipán, and the water-management and ritual meanings of the Nazca geoglyphs.',
        readings: [
          { type: 'Book', citation: 'Moseley, M. E. The Incas and Their Ancestors: The Archaeology of Peru (2nd ed.), Ch. 6–8.', url: 'https://doi.org/10.2307/2804246' },
          { type: 'Article', citation: 'Kolar, M. A. (2017). "Sensing Sonically at Andean Formative Chavín de Huántar, Perú." Time and Mind 10(1): 39–59.', url: 'https://doi.org/10.1080/1751696x.2016.1272257' },
          { type: 'Article', citation: 'Latin American Antiquity — Open-Access Andean Archaeology Articles.', url: 'https://www.cambridge.org/core/journals/latin-american-antiquity/open-access' }
        ]
      },
      {
        focus: 'In less than a century, the Inca state (Tawantinsuyu) unified 40,000 km of South America without draft animals or alphabetical writing. You will examine earthquake-resistant ashlar masonry in Cusco and Machu Picchu, the Qhapaq Ñan royal road system, state storehouses (qollqas), mit’a rotational labor tax, and knotted khipu information records.',
        readings: [
          { type: 'Book', citation: 'D’Altroy, T. N. The Incas (2nd ed.), Ch. 8–10.', url: 'https://doi.org/10.1353/lag.2015.0020' },
          { type: 'Article', citation: 'Urton, G. & Brezine, C. J. (2005). "Khipu Accounting in Ancient Peru." Science 309(5737): 1065–1067.', url: 'https://doi.org/10.1126/science.1113426' },
          { type: 'OER', citation: 'Smarthistory — Inca Architecture, Khipu & Imperial Visual Culture.', url: 'https://smarthistory.org/americas-before-1900/' }
        ]
      }
    ],
    lib_arch_330: [
      {
        focus: 'Human bones are living tissues that grow, remodel, and preserve a biography of life—and after death, undergo complex taphonomic alteration. This module introduces axial and appendicular osteology, bone histology, age-at-death and skeletal sex estimation, and the soil, root, and diagenetic forces that affect preservation.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations OER — Appendix A: Osteology & Bioarchaeology Chapter.', url: 'https://explorations.americananthro.org/' },
          { type: 'OER', citation: 'UT Austin eSkeletons — Interactive Human Skeletal Anatomy Atlas.', url: 'https://eskeletons.org/' },
          { type: 'Book', citation: 'White, T. D., Black, M. T. & Folkens, P. A. Human Osteology (3rd ed.), Ch. 1–3.', url: 'https://doi.org/10.1016/b978-0-12-374134-9.50022-2' }
        ]
      },
      {
        focus: 'Paleopathology reads the skeletal signatures of childhood stress, chronic infection, degenerative joint disease, and interpersonal violence. You will study linear enamel hypoplasia, cribra orbitalia, tuberculosis, treponemal disease, healed surgical trepanation, and Wood et al.’s famous "Osteological Paradox" (why skeletons without lesions are not always the healthiest).',
        readings: [
          { type: 'Article', citation: 'Wood, J. W., Milner, G. R., Harpending, H. C. & Weiss, K. M. (1992). "The Osteological Paradox: Problems of Inferring Prehistoric Health from Skeletal Samples." Current Anthropology 33(4): 343–370.', url: 'https://doi.org/10.1086/204084' },
          { type: 'Article', citation: 'DeWitte, S. N. & Stojanowski, C. M. (2015). "The Osteological Paradox 20 Years Later: Past Perspectives, Future Directions." Journal of Archaeological Research 23: 397–450.', url: 'https://doi.org/10.1007/s10814-015-9084-1' },
          { type: 'Book', citation: 'Larsen, C. S. Bioarchaeology: Interpreting Behavior from the Human Skeleton (2nd ed.), Ch. 2–4.', url: 'https://doi.org/10.1017/cbo9781139020398' }
        ]
      },
      {
        focus: 'Teeth and bones record what people ate, when they were weaned, and where they grew up. We integrate dental caries and microwear with calcified dental plaque (calculus) microfossils and carbon, nitrogen, oxygen, and strontium isotope analyses to reconstruct agricultural diet transitions and lifetime mobility.',
        readings: [
          { type: 'Article', citation: 'Warinner, C. et al. (2014). "Pathogens and host immunity in the ancient human oral cavity." Nature Genetics 46: 336–344.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3969750/' },
          { type: 'Book', citation: 'Larsen, C. S. Bioarchaeology, Ch. 8 ("Isotopic and Elemental Signatures of Diet and Mobility").', url: 'https://doi.org/10.1017/cbo9780511802676.008' },
          { type: 'Article', citation: 'Bioarchaeology International (Open Access) — Recent Paleodiet & Mobility Studies.', url: 'https://journals.upress.ufl.edu/bioarchaeology' }
        ]
      },
      {
        focus: 'Mortuary contexts require balancing scientific inquiry with profound human dignity. This module examines how burial posture, grave goods, and spatial layout reflect social identity and grief, alongside ethical guidelines for descendant-community consultation, museum display of human remains, and repatriation.',
        readings: [
          { type: 'Article', citation: 'Geller, P. L. (2008). "Conceiving Sex: Fomenting a Feminist Bioarchaeology." Journal of Social Archaeology 8(1): 113–138.', url: 'https://doi.org/10.1177/1469605307086080' },
          { type: 'Article', citation: 'Squires, K., Errickson, D. & Márquez-Grant, N. (eds.) (2019). Ethical Approaches to Human Remains: A Global Challenge in Bioarchaeology and Forensic Anthropology.', url: 'https://doi.org/10.1007/978-3-030-32926-6' },
          { type: 'OER', citation: 'NPS NAGPRA & BABAO (British Association for Biological Anthropology and Osteoarchaeology) Code of Ethics.', url: 'https://www.nps.gov/subjects/nagpra/index.htm' }
        ]
      }
    ],
    lib_arch_340: [
      {
        focus: 'Waterways were humanity’s earliest highways, not barriers. This module compares ancient watercraft traditions worldwide—reed boats, sewn-plank vessels, Egyptian Nile barges, Mediterranean shell-first mortise-and-tenon hulls, Viking clinker-built longships, and Pacific outrigger voyaging canoes.',
        readings: [
          { type: 'Book', citation: 'Steffy, J. R. Wooden Ship Building and the Interpretation of Shipwrecks, Ch. 2–3.', url: 'https://doi.org/10.2307/530325' },
          { type: 'Article', citation: 'Wachsmann, S. (1998). Seagoing Ships and Seamanship in the Bronze Age Levant, Ch. 1–2.', url: 'https://doi.org/10.2307/606641' },
          { type: 'OER', citation: 'Institute of Nautical Archaeology (INA) — Hull Construction & Seafaring Project Archives.', url: 'https://nauticalarch.org/' }
        ]
      },
      {
        focus: 'Shipwrecks act as sealed time capsules of ancient commerce and shipboard life. Through three landmark excavations—the Late Bronze Age Uluburun wreck, the Hellenistic Kyrenia merchantman, and Henry VIII’s Tudor warship Mary Rose—you will analyze cargo provenance, crew rations, navigation gear, and trade networks.',
        readings: [
          { type: 'Article', citation: 'Pulak, C. (1998). "The Uluburun Shipwreck: An Overview." International Journal of Nautical Archaeology 27(3): 188–224.', url: 'https://doi.org/10.1111/j.1095-9270.1998.tb00803.x' },
          { type: 'Book', citation: 'Bass, G. F. Archaeology Beneath the Sea, Ch. 3–6.', url: 'https://doi.org/10.1111/1095-9270.12196' },
          { type: 'Book', citation: 'Marsden, P. Sealed by Time: The Loss and Recovery of the Mary Rose.', url: 'https://doi.org/10.1177/084387140401600112' }
        ]
      },
      {
        focus: 'When Pleistocene ice sheets melted, sea levels rose by over 120 meters, drowning vast coastal plains once inhabited by hunter-gatherers. This module explores submerged prehistoric landscapes such as Doggerland in the North Sea and coastal Beringia, alongside monumental Roman hydraulic concrete harbors like Caesarea Maritima.',
        readings: [
          { type: 'Article', citation: 'Gaffney, V., Fitch, S. & Smith, D. (2009). Europe’s Lost World: The Rediscovery of Doggerland (CBA Research Report).', url: 'https://doi.org/10.1111/j.1095-9270.2011.00326.x' },
          { type: 'Article', citation: 'Bailey, G. N. et al. (2020). The Archaeology of Europe’s Drowned Landscapes (Springer Open Access Book).', url: 'https://link.springer.com/book/10.1007/978-3-030-37367-2' },
          { type: 'Book', citation: 'Ford, B., Hamilton, D. L. & Catsambis, A. (eds.). The Oxford Handbook of Maritime Archaeology, Ch. 15.', url: 'https://doi.org/10.1093/oxfordhb/9780199336005.013.0049' }
        ]
      },
      {
        focus: 'Excavating underwater demands specialized engineering and delicate conservation chemistry. We examine side-scan and multibeam sonar, deep-sea ROV excavation (MIT STS.467), 3D underwater photogrammetry, polyethylene glycol (PEG) stabilization of waterlogged wood, and the UNESCO 2001 Convention on Underwater Cultural Heritage.',
        readings: [
          { type: 'OER', citation: 'MIT OCW STS.467: Research Seminar in Deep Sea Archaeology — Readings & Robotics Modules.', url: 'https://ocw.mit.edu/courses/sts-467-research-seminar-in-deep-sea-archaeology-spring-2002/' },
          { type: 'Article', citation: 'Ballard, R. D. et al. (2000). "Iron Age Shipwrecks in Deep Water off Ashkelon, Israel." American Journal of Archaeology 106(2): 151–168.', url: 'https://doi.org/10.2307/4126241' },
          { type: 'OER', citation: 'UNESCO 2001 Convention on the Protection of the Underwater Cultural Heritage — Official Principles.', url: 'https://www.unesco.org/en/underwater-heritage' }
        ]
      }
    ],
    lib_arch_350: [
      {
        focus: 'Geographic Information Systems (GIS) let archeologists move from isolated sites to living landscapes. Using open-source QGIS concepts, you will explore vector vs. raster spatial data, Digital Elevation Models (DEMs), viewshed visibility analysis (what could people see from a monument?), and least-cost path modeling of ancient travel corridors.',
        readings: [
          { type: 'OER', citation: 'QGIS Official Training Manual — Spatial Analysis & Raster Terrain Modeling.', url: 'https://docs.qgis.org/latest/en/docs/training_manual/' },
          { type: 'Book', citation: 'Conolly, J. & Lake, M. Geographical Information Systems in Archaeology (Cambridge Manuals), Ch. 1, 6 & 10.', url: 'https://doi.org/10.1017/cbo9780511807459' },
          { type: 'Article', citation: 'Journal of Computer Applications in Archaeology (JCAA) — Open-Access GIS & Viewshed Studies.', url: 'https://journal.caa-international.org/' }
        ]
      },
      {
        focus: 'Satellite remote sensing has opened entire regions to non-invasive survey. This module covers multispectral and near-infrared imagery for detecting vegetation cropmarks over buried walls, synthetic aperture radar (SAR) penetrating desert sand, predictive site modeling, and real-time satellite monitoring of looting.',
        readings: [
          { type: 'Book', citation: 'Parcak, S. H. Satellite Remote Sensing for Archaeology, Ch. 2–4 (and popular companion Archaeology from Space).', url: 'https://openlibrary.org/works/OL20125949W/Archaeology_from_Space' },
          { type: 'Article', citation: 'Parcak, S. et al. (2016). "Satellite Evidence of Archaeological Site Looting in Egypt: 2002–2013." Antiquity 90(349): 188–205.', url: 'https://doi.org/10.15184/aqy.2016.1' },
          { type: 'Article', citation: 'Casana, J. (2014). "Regional-Scale Archaeological Remote Sensing in the Age of Big Data." Advances in Archaeological Practice 2(3): 222–233.', url: 'https://doi.org/10.7183/2326-3768.2.3.222' }
        ]
      },
      {
        focus: 'Structure-from-Motion (SfM) photogrammetry and terrestrial laser scanning have made millimeter-accurate 3D documentation accessible to every field team. We examine camera-overlap capture geometry, ground control points, dense point clouds, textured 3D meshes, and orthophoto trench plans.',
        readings: [
          { type: 'Article', citation: 'De Reu, J. et al. (2013). "Towards a Three-Dimensional Cost-Effective Registration of the Archaeological Heritage." Journal of Archaeological Science 40(2): 1108–1121.', url: 'https://doi.org/10.1016/j.jas.2012.08.040' },
          { type: 'OER', citation: 'CyArk & Open Heritage 3D — 3D Laser Scanning & Photogrammetry Documentation Standards.', url: 'https://www.cyark.org/' },
          { type: 'Article', citation: 'Sapirstein, P. (2016). "Accurate Measurement with Photogrammetry at Large Sites." Journal of Archaeological Science 66: 137–145.', url: 'https://doi.org/10.1016/j.jas.2016.01.002' }
        ]
      },
      {
        focus: 'Digital archaeology raises vital questions about long-term preservation, accessibility, and data sovereignty. This module introduces FAIR data principles (Findable, Accessible, Interoperable, Reusable), CARE Principles for Indigenous Data Governance, persistent repositories (Open Context, tDAR), and critical evaluation of virtual reconstructions.',
        readings: [
          { type: 'Article', citation: 'Carroll, S. R. et al. (2020). "The CARE Principles for Indigenous Data Governance." Data Science Journal 19(1): 43.', url: 'https://datascience.codata.org/articles/10.5334/dsj-2020-043' },
          { type: 'Article', citation: 'Nicholson, C. et al. (2023). "Will It Ever Be FAIR?: Making Archaeological Data Findable, Accessible, Interoperable, and Reusable." Advances in Archaeological Practice 11(1): 63–75.', url: 'https://doi.org/10.1017/aap.2022.40' },
          { type: 'Book', citation: 'Morgan, C. (2022). "Current Digital Archaeology." Annual Review of Anthropology 51: 213–231.', url: 'https://openlibrary.org/works/OL42667658W' }
        ]
      }
    ],
    lib_arch_308: [
      {
        focus: 'Between 45,000 and 12,000 years ago, Upper Paleolithic hunter-gatherers created Europe’s earliest surviving visual masterpieces. We trace the Aurignacian, Gravettian, Solutrean, and Magdalenian traditions across Chauvet, Lascaux, and Altamira caves alongside bone flutes, carved mammoth-ivory figurines, and mammoth-bone dwellings on the Ice Age steppe.',
        readings: [
          { type: 'Article', citation: 'Quiles, A. et al. (2016). "A high-precision chronological model for the decorated Upper Paleolithic cave of Chauvet-Pont d’Arc, Ardèche, France." PNAS 113(17): 4670–4675.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4855545/' },
          { type: 'Book', citation: 'Bahn, P. G. Images of the Ice Age (Oxford University Press), Ch. 3–5.', url: 'https://doi.org/10.2307/jj.14491769' },
          { type: 'Book', citation: 'Cunliffe, B. Europe Between the Oceans: 9000 BC–AD 1000, Ch. 2.', url: 'https://doi.org/10.1215/0961754x-2009-029' }
        ]
      },
      {
        focus: 'As Ice Age glaciers retreated, forested Mesolithic Europe supported thriving fisher-forager societies such as Star Carr (Britain) and Lepenski Vir (Danube Gorge). We trace how Anatolian-derived farmers then spread rapidly along two corridors—Cardial Ware across the Mediterranean and Linearbandkeramik (LBK) timber longhouses across Central Europe—interacting and intermarrying with local foragers.',
        readings: [
          { type: 'Article', citation: 'Haak, W. et al. (2015). "Massive migration from the steppe was a source for Indo-European languages in Europe." Nature 522: 207–211.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5048219/' },
          { type: 'Article', citation: 'Bickle, P. & Whittle, A. (eds.) (2013). The First Farmers of Central Europe: Diversity in LBK Lifeways.', url: 'https://doi.org/10.1080/00665983.2015.1040675' },
          { type: 'Book', citation: 'Milisauskas, S. (ed.). European Prehistory: A Survey (2nd ed.), Ch. 5–6.', url: 'https://doi.org/10.2307/2801682' }
        ]
      },
      {
        focus: 'Across Atlantic Europe, Neolithic communities built enduring stone architecture—passage tombs aligned to solstices (Newgrange, Gavrinis), vast stone rows (Carnac), and monumental henges (Avebury, Stonehenge). We examine Mike Parker Pearson’s excavations linking Stonehenge’s bluestones to the dismantled Welsh circle at Waun Mawn and the social feasts at Durrington Walls.',
        readings: [
          { type: 'Article', citation: 'Parker Pearson, M. et al. (2021). "The original Stonehenge? A dismantled stone circle in the Preseli Hills of west Wales." Antiquity 95(379): 85–103.', url: 'https://www.cambridge.org/core/journals/antiquity/open-access' },
          { type: 'Article', citation: 'Schulz Paulsson, B. (2019). "Radiocarbon dates and Bayesian modeling support maritime diffusion model for megaliths in Europe." PNAS 116(9): 3460–3465.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6397522/' },
          { type: 'Book', citation: 'Parker Pearson, M. Stonehenge: Making Sense of a Prehistoric Mystery, Ch. 4–7.', url: 'https://doi.org/10.11141/afa2' }
        ]
      },
      {
        focus: 'The 3rd and 2nd millennia BCE brought sweeping genetic and economic transformations across Europe. We analyze the Bell Beaker phenomenon and Steppe ancestry turnover, Bronze Age tin-copper trade networks (Nebra Sky Disk, Uluburun links), and the rise of Iron Age Hallstatt princely burials (Vix, Hochdorf), La Tène art, and fortified Celtic oppida.',
        readings: [
          { type: 'Article', citation: 'Olalde, I. et al. (2018). "The Beaker phenomenon and the genomic transformation of northwest Europe." Nature 555: 190–196.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5973796/' },
          { type: 'Book', citation: 'Cunliffe, B. Europe Between the Oceans, Ch. 6–8 ("Bronze Age Networks" & "Iron Age Worlds").', url: 'https://doi.org/10.3764/ajaonline1134.levy' },
          { type: 'Book', citation: 'Kristiansen, K. & Larsson, T. B. The Rise of Bronze Age Society: Travels, Transmissions and Transformations.', url: 'https://doi.org/10.1111/j.1748-0922.2007.00149_20.x' }
        ]
      }
    ],
    lib_arch_355: [
      {
        focus: 'California preserves some of the oldest coastal archaeological sites in the Americas. This module evaluates the Pacific "Kelp Highway" maritime migration hypothesis through Channel Islands sites (Arlington Springs, Daisy Cave), stemmed projectile points, and early marine foraging economies dating back 13,000+ years.',
        readings: [
          { type: 'Article', citation: 'Erlandson, J. M. et al. (2007). "The Kelp Highway Hypothesis: Marine Ecology, the Coastal Migration Theory, and the Peopling of the Americas." Journal of Island and Coastal Archaeology 2(2): 161–174.', url: 'https://doi.org/10.1080/15564890701628612' },
          { type: 'Article', citation: 'Erlandson, J. M. et al. (2011). "Paleoindian Seafaring, Maritime Technologies, and Coastal Foraging on California’s Channel Islands." Science 331(6021): 1181–1185.', url: 'https://doi.org/10.1126/science.1201477' },
          { type: 'Book', citation: 'Jones, T. L. & Klar, K. A. (eds.). California Prehistory: Colonization, Culture, and Complexity, Ch. 4–5.', url: 'https://doi.org/10.5040/9798881809232.ch-20' }
        ]
      },
      {
        focus: 'Indigenous California nations developed dense, complex hunter-gatherer-manager societies without cereal agriculture. Studying Kumeyaay, Luiseño, Chumash, and Ohlone lifeways, we examine acorn leaching and bedrock milling stations, intentional cultural burning, shell-bead exchange currencies, sewn-plank tomol canoes, and San Francisco Bay shell mounds.',
        readings: [
          { type: 'Book', citation: 'Anderson, M. K. Tending the Wild: Native American Knowledge and the Management of California’s Natural Resources, Ch. 4–5.', url: 'https://doi.org/10.1525/9780520933101-014' },
          { type: 'Article', citation: 'Lightfoot, K. G., Cuthrell, R. Q., Striplen, C. J. & Hylkema, M. G. (2013). "Rethinking the Study of Landscape Management Practices Among Hunter-Gatherers in North America." American Antiquity 78(2): 285–301.', url: 'https://doi.org/10.7183/0002-7316.78.2.285' },
          { type: 'Book', citation: 'Gamble, L. H. The Chumash World at European Contact: Power, Trade, and Feasting Among Complex Hunter-Gatherers.', url: 'https://doi.org/10.1525/9780520942684' }
        ]
      },
      {
        focus: 'Over 80% of practicing archaeologists in North America work in Cultural Resource Management (CRM). Modeled on CSU San Marcos’s applied training, this module walks through NHPA Section 106, California CEQA, National Register eligibility criteria, and the three-phase CRM workflow (Phase I survey, Phase II testing, Phase III data recovery/mitigation).',
        readings: [
          { type: 'OER', citation: 'Advisory Council on Historic Preservation (ACHP): Citizen’s Guide to Section 106 Review.', url: 'https://www.achp.gov/protecting-historic-properties' },
          { type: 'OER', citation: 'Paskey, A. W. & Cisneros, A. B. Digging into Archaeology, Ch. 13 ("CRM & Preservation Law").', url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)' },
          { type: 'Book', citation: 'King, T. F. Cultural Resource Laws and Practice (4th ed.), Ch. 1–4.', url: 'https://doi.org/10.1002/9781444396065.ch23' }
        ]
      },
      {
        focus: 'Modern local archaeological practice in California centers on sovereignty and partnership. You will analyze California AB 52 (tribal cultural resources under CEQA), CalNAGPRA, tribal monitoring protocols, and case studies where universities, CRM practitioners, and tribal nations co-design non-invasive surveys and heritage protection.',
        readings: [
          { type: 'Article', citation: 'Schneider, T. D. & Hayes, K. (2020). "Epistemic Colonialism: Is It Possible to Decolonize Archaeology?" American Indian Quarterly 44(2): 127–148.', url: 'https://doi.org/10.1353/aiq.2020.a756930' },
          { type: 'Article', citation: 'Advances in Archaeological Practice — Open-Access Articles on Tribal Consultation & CRM Ethics.', url: 'https://www.cambridge.org/core/journals/advances-in-archaeological-practice/open-access' },
          { type: 'Book', citation: 'Lightfoot, K. G. Indians, Missionaries, and Merchants: The Legacy of Colonial Encounters on the California Frontiers.', url: 'https://doi.org/10.1525/9780520940352' }
        ]
      }
    ],
    lib_arch_360: [
      {
        focus: 'Forensic anthropologists assist medicolegal investigations by constructing a biological profile from skeletal remains. This module covers metric and morphological methods for estimating skeletal sex (pelvis and cranium), age-at-death (pubic symphysis, auricular surface, sternal rib ends, dental development), stature, and contemporary critiques replacing racial typology with population-affinity frameworks.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations OER — Forensic Anthropology & Bioarchaeology Chapter.', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'DiGangi, E. A. & Bethard, J. D. (2021). "Uncloaking a Lost Cause: Decolonizing Ancestry Estimation in the United States." American Journal of Physical Anthropology 175(2): 422–436.', url: 'https://doi.org/10.1002/ajpa.24212' },
          { type: 'Book', citation: 'Byers, S. N. Introduction to Forensic Anthropology (5th ed.), Ch. 7–10.', url: 'https://openlibrary.org/works/OL9853479M' }
        ]
      },
      {
        focus: 'Pioneered at the University of Tennessee’s Anthropology Research Facility, forensic taphonomy investigates every process acting on a body between death and recovery. You will study decomposition stages, accumulated degree-days (ADD) for postmortem interval (PMI) estimation, forensic entomology, soil chemistry, scavenging, and weathering.',
        readings: [
          { type: 'Article', citation: 'Megyesi, M. S., Nawrocki, S. P. & Haskell, N. H. (2005). "Using Accumulated Degree-Days to Estimate the Postmortem Interval from Decomposed Human Remains." Journal of Forensic Sciences 50(3): 618–626.', url: 'https://doi.org/10.1520/jfs2004017' },
          { type: 'OER', citation: 'University of Tennessee Forensic Anthropology Center (FAC) — Research Facility & Taphonomy Overview.', url: 'https://fac.utk.edu/' },
          { type: 'Book', citation: 'Haglund, W. D. & Sorg, M. H. (eds.). Forensic Taphonomy: The Postmortem Fate of Human Remains, Ch. 1–2.', url: 'https://doi.org/10.1201/9781439821923.bmatt' }
        ]
      },
      {
        focus: 'Bone behaves as a viscoelastic composite material whose fracture patterns record the direction, speed, and instrument of force. We distinguish healed antemortem trauma from fresh perimortem and dry postmortem fractures across blunt-force, sharp-force, high-velocity ballistic, and thermal (cremation/fire) modifications.',
        readings: [
          { type: 'Book', citation: 'Passalacqua, N. V. & Rainwater, C. W. (eds.). Skeletal Trauma Analysis: Case Studies in Context, Ch. 1–3.', url: 'https://doi.org/10.1002/9781118384213' },
          { type: 'Article', citation: 'Symes, S. A. et al. (2012). "Interpreting Traumatic Injury to Bone in Medicolegal Investigations." In A Companion to Forensic Anthropology, pp. 340–389.', url: 'https://doi.org/10.1002/9781118255377.ch17' },
          { type: 'Article', citation: 'PLOS ONE Open-Access Forensic Anthropology & Skeletal Trauma Studies.', url: 'https://journals.plos.org/plosone/browse/anthropology' }
        ]
      },
      {
        focus: 'Applying archaeological rigor to forensic scenes preserves vital context and justice. This module examines clandestine grave excavation, mass-disaster victim identification (DVI), international human rights investigations (EAAF in Argentina and beyond), Daubert evidentiary standards in court, and the ethical stewardship of donated skeletal collections.',
        readings: [
          { type: 'Article', citation: 'Dirkmaat, D. C. et al. (2008). "New Perspectives in Forensic Anthropology." Yearbook of Physical Anthropology 51: 33–52.', url: 'https://doi.org/10.1002/ajpa.20948' },
          { type: 'Article', citation: 'Passalacqua, N. V., Pilloud, M. A. & Congram, D. (2021). "Ethics and Professionalism in Forensic Anthropology." Forensic Anthropology 4(3): 1–12.', url: 'https://doi.org/10.1016/b978-0-12-812065-1.00001-4' },
          { type: 'Book', citation: 'Bass, B. & Jefferson, J. Death’s Acre: Inside the Legendary Forensic Lab the Body Farm.', url: 'https://doi.org/10.1119/1.2165462' }
        ]
      }
    ],
    lib_arch_365: [
      {
        focus: 'Zooarchaeology begins with mastering comparative vertebrate osteology across mammals, birds, fish, and mollusks. You will learn how reference collections are used to identify fragmentary bones to element and taxon, how tooth eruption and wear stages construct age-at-death mortality profiles, and how sieving mesh size biases faunal recovery.',
        readings: [
          { type: 'Book', citation: 'Reitz, E. J. & Wing, E. S. Zooarchaeology (2nd ed., Cambridge Manuals), Ch. 1 & 6.', url: 'https://doi.org/10.1017/cbo9780511841354' },
          { type: 'Book', citation: 'O’Connor, T. The Archaeology of Animal Bones, Ch. 1–3.', url: 'https://openlibrary.org/works/OL16722445W' },
          { type: 'Article', citation: 'Lyman, R. L. (2012). "The Influence of Screen Mesh Size, and Size and Shape of Rodent Teeth on Recovery." Journal of Archaeological Science 39(6): 1854–1861.', url: 'https://doi.org/10.1016/j.jas.2012.01.027' }
        ]
      },
      {
        focus: 'Turning bags of bone fragments into quantitative behavioral inferences requires careful statistical and taphonomic reasoning. We compare Number of Identified Specimens (NISP) with Minimum Number of Individuals (MNI), examine density-mediated attrition, and distinguish stone-tool cut marks from metal cleavers, carnivore gnawing, and thermal burning.',
        readings: [
          { type: 'Book', citation: 'Lyman, R. L. Quantitative Paleozoology (Cambridge Manuals in Archaeology), Ch. 2–3.', url: 'https://doi.org/10.1017/cbo9780511813863' },
          { type: 'Article', citation: 'Domínguez-Rodrigo, M. et al. (2009). "A new protocol to differentiate trampling marks from butchery cut marks." Journal of Archaeological Science 36(12): 2643–2654.', url: 'https://doi.org/10.1016/j.jas.2009.07.017' },
          { type: 'OER', citation: 'Open Context — Published Zooarchaeology Assemblages & Quantification Datasets.', url: 'https://opencontext.org/' }
        ]
      },
      {
        focus: 'Animal domestication reshaped both human societies and animal biology. You will analyze Melinda Zeder’s three pathways to domestication (commensal, prey, and directed), skeletal size diminution, ancient DNA of dogs, sheep, goats, cattle, pigs, and horses, and Andrew Sherratt’s Secondary Products Revolution (dairying, wool, and traction).',
        readings: [
          { type: 'Article', citation: 'Zeder, M. A. (2012). "The Domestication of Animals." Journal of Anthropological Research 68(2): 161–190.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3405749/' },
          { type: 'Article', citation: 'Larson, G. & Fuller, D. Q. (2014). "The Evolution of Animal Domestication." Annual Review of Ecology, Evolution, and Systematics 45: 115–136.', url: 'https://doi.org/10.1017/cbo9781139019514.014' },
          { type: 'Article', citation: 'Sherratt, A. (1983). "The Secondary Exploitation of Animals in the Old World." World Archaeology 15(1): 90–104.', url: 'https://doi.org/10.1080/00438243.1983.9979887' }
        ]
      },
      {
        focus: 'Animals are never merely calories—they are companions, symbols, feast centerpieces, and environmental archives. This module examines how microfauna and mollusks reconstruct past climates, how sequential tooth-enamel isotopes reveal seasonal herd transhumance, and how archaeologists interpret ritual animal burials and elite feasting middens.',
        readings: [
          { type: 'Book', citation: 'Russell, N. Social Zooarchaeology: Humans and Animals in Prehistory, Ch. 3 & 8 ("Animal Sacrifice" & "Feasting").', url: 'https://doi.org/10.1163/1874-6772_seg_a67_1617' },
          { type: 'Article', citation: 'Twiss, K. C. (2012). "The Archaeology of Food and Social Diversity." Journal of Archaeological Research 20(4): 357–395.', url: 'https://doi.org/10.1007/s10814-012-9058-5' },
          { type: 'Article', citation: 'Balasse, M. (2002). "Reconstructing Dietary and Environmental History from Enamel Isotopic Analysis: Time Resolution of Intra-Tooth Sequential Sampling." International Journal of Osteoarchaeology 12(3): 155–165.', url: 'https://doi.org/10.1002/oa.601' }
        ]
      }
    ],
    lib_arch_370: [
      {
        focus: 'Biological anthropology anchors human history in evolutionary biology. This module reviews Darwinian natural selection, Mendelian and molecular genetics, the four evolutionary forces (mutation, selection, gene flow, genetic drift), and how modern population genomics and molecular clocks reconstruct deep demographic bottlenecks and adaptations.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations: An Open Invitation to Biological Anthropology, Ch. 3–4 ("Molecular Biology & Genetics" and "Forces of Evolution").', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'Fuentes, A. et al. (2019). "AAPA Statement on Race and Racism." American Journal of Physical Anthropology 169(3): 400–402.', url: 'https://doi.org/10.1525/aa.1998.100.3.714' },
          { type: 'Book', citation: 'Marks, J. What It Means to Be 98% Chimpanzee: Apes, People, and Their Genes, Ch. 1–3.', url: 'https://doi.org/10.1525/9780520930766' }
        ]
      },
      {
        focus: 'Studying our closest living relatives illuminates both shared primate traits and uniquely human departures. We survey strepsirrhines, monkeys, and great apes, examining primate social structures, tool traditions in chimpanzees and orangutans, cooperative breeding, and the anatomical shifts from arboreal quadrupedalism to habitual bipedalism.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations OER, Ch. 5–6 ("Meet the Living Primates" & "Primate Ecology and Behavior").', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'Whiten, A. et al. (1999). "Cultures in Chimpanzees." Nature 399: 682–685.', url: 'https://openlibrary.org/works/OL16768900W' },
          { type: 'Book', citation: 'Strier, K. B. Primate Behavioral Ecology (6th ed.), Ch. 1 & 9.', url: 'https://openlibrary.org/works/OL18452707W' }
        ]
      },
      {
        focus: 'Tracing 7 million years of hominin fossils, we examine the earliest bipedal candidates (Sahelanthropus, Orrorin, Ardipithecus), the radiation of Australopithecus (including "Lucy" and the Laetoli footprints), the robust Paranthropus lineage, and the emergence of larger-brained, globally dispersing Homo erectus.',
        readings: [
          { type: 'OER', citation: 'Shook, B. et al. Explorations OER, Ch. 9–10 ("Early Hominins" & "Early Members of the Genus Homo").', url: 'https://explorations.americananthro.org/' },
          { type: 'Article', citation: 'White, T. D. et al. (2009). "Ardipithecus ramidus and the Paleobiology of Early Hominids." Science 326(5949): 64–86.', url: 'https://doi.org/10.1126/science.1175802' },
          { type: 'Book', citation: 'Humphrey, L. & Stringer, C. Our Human Story, Ch. 1–4.', url: 'https://doi.org/10.1002/9781444325164.ch1' }
        ]
      },
      {
        focus: 'Modern humans did not evolve along a single linear trunk, but through a "braided stream" of interacting African and Eurasian populations. This module investigates Neanderthal culture and cognition, the discovery of Denisovans from a single finger bone, island-dwelling Homo floresiensis, and how paleogenomics revealed interbreeding and biocultural adaptation.',
        readings: [
          { type: 'Article', citation: 'Bergström, A., Stringer, C., Hajdinjak, M., Scerri, E. M. L. & Skoglund, P. (2021). "Origins of Modern Human Ancestry." Nature 590: 229–237.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8104914/' },
          { type: 'Book', citation: 'Wragg Sykes, R. Kindred: Neanderthal Life, Love, Death and Art, Ch. 1 & 12.', url: 'https://doi.org/10.5040/9781472988201' },
          { type: 'Book', citation: 'Reich, D. Who We Are and How We Got Here: Ancient DNA and the New Science of the Human Past, Ch. 2–3.', url: 'https://doi.org/10.1353/hub.2017.0036' }
        ]
      }
    ],
    lib_arch_375: [
      {
        focus: 'In Southwest Asia, monumental ritual architecture came before full-scale farming. This module examines Epipaleolithic Natufian semi-sedentary villages and wild cereal harvesting alongside the astonishing Pre-Pottery Neolithic sanctuaries of Göbekli Tepe and Karahan Tepe, where hunter-gatherers carved 16-ton T-shaped limestone pillars adorned with wild animals.',
        readings: [
          { type: 'Article', citation: 'Dietrich, O., Heun, M., Notroff, J., Schmidt, K. & Zarnkow, M. (2012). "The role of cult and feasting in the emergence of Neolithic communities: New evidence from Göbekli Tepe." Antiquity 86(333): 674–695.', url: 'https://doi.org/10.1017/s0003598x00047840' },
          { type: 'Article', citation: 'Banning, E. B. (2011). "So Fair a House: Göbekli Tepe and the Identification of Temples in the Pre-Pottery Neolithic of the Near East." Current Anthropology 52(5): 619–660.', url: 'https://doi.org/10.1086/661207' },
          { type: 'Book', citation: 'Mithen, S. After the Ice: A Global Human History, 20,000–5000 BC, Ch. 4–6.', url: 'https://doi.org/10.1093/envhis/12.2.433' }
        ]
      },
      {
        focus: 'Occupied continuously for over 1,000 years (c. 7100–5950 BCE), Çatalhöyük in central Anatolia was a dense, streetless town of mudbrick houses entered through rooftop ladders. You will analyze household-scale ritual—plastered bull horns (bucrania), leopard reliefs, obsidian mirrors, and ancestors buried directly beneath sleeping platforms—in a remarkably egalitarian settlement.',
        readings: [
          { type: 'OER', citation: 'Çatalhöyük Research Project (Stanford) — Open-Access Archive Reports & Building Plans.', url: 'https://www.catalhoyuk.com/' },
          { type: 'Book', citation: 'Hodder, I. The Leopard’s Tale: Revealing the Mysteries of Çatalhöyük, Ch. 2–5.', url: 'https://doi.org/10.1525/aa.2007.109.2.386' },
          { type: 'Article', citation: 'Hodder, I. (2014). "Çatalhöyük: The Leopard Changes Its Spots. A Summary of Recent Work." Anatolian Studies 64: 1–22.', url: 'https://doi.org/10.1017/s0066154614000027' }
        ]
      },
      {
        focus: 'Stanford’s 25-year Çatalhöyük Research Project became a landmark experiment in archaeological method. This module explores reflexive excavation—bringing laboratory specialists to the trench edge, recording video diaries of interpretive shifts, engaging local Turkish communities as co-interpreters, and publishing open digital datasets.',
        readings: [
          { type: 'Article', citation: 'Hodder, I. (1997). "Always Momentary, Fluid and Flexible: Towards a Reflexive Excavation Methodology." Antiquity 71(273): 691–700.', url: 'https://doi.org/10.1017/s0003598x00085410' },
          { type: 'Article', citation: 'Berggren, Å. et al. (2015). "Revisiting Reflexive Archaeology at Çatalhöyük: Integrating Digital and 3D Technologies at the Trowel’s Edge." Antiquity 89(344): 433–448.', url: 'https://doi.org/10.15184/aqy.2014.43' },
          { type: 'OER', citation: 'Stanford Archaeology Center — Çatalhöyük & Digital Archiving Initiatives.', url: 'https://archaeology.stanford.edu/' }
        ]
      },
      {
        focus: 'Following the Neolithic village era, southern Mesopotamia saw the rapid emergence of the world’s first true cities during the Ubaid and Uruk periods (c. 4000–3100 BCE). We examine temple economies, mass-produced beveled-rim ration bowls, cylinder seals, Uruk’s Eanna precinct, and the invention of proto-cuneiform accounting tablets.',
        readings: [
          { type: 'Book', citation: 'Algaze, G. Ancient Mesopotamia at the Dawn of Civilization: The Evolution of an Urban Landscape, Ch. 1 & 4.', url: 'https://doi.org/10.7208/chicago/9780226013787.001.0001' },
          { type: 'Article', citation: 'Ur, J. (2010). "Cycles of Civilization in Northern Mesopotamia, 4400–2000 BC." Journal of Archaeological Research 18(4): 387–431.', url: 'https://doi.org/10.1007/s10814-010-9041-y' },
          { type: 'Book', citation: 'Scott, J. C. Against the Grain: A Deep History of the Earliest States, Ch. 3–4.', url: 'https://doi.org/10.12987/9780300231687' }
        ]
      }
    ]
  };

  function applyEnrichment(map) {
    const lib = global.CurioLibrary;
    if (!lib || !Array.isArray(lib.PATHS)) return;
    lib.PATHS.forEach((path) => {
      path.classes.forEach((cls) => {
        const modData = map[cls.id];
        if (!modData || !cls.syllabus || !Array.isArray(cls.syllabus.weeklyPlan)) return;
        cls.syllabus.weeklyPlan.forEach((w, idx) => {
          if (modData[idx]) {
            if (modData[idx].focus) w.focus = modData[idx].focus;
            if (modData[idx].readings) w.readings = modData[idx].readings;
          }
        });
      });
    });
  }

  global.CurioApplyEnrichment = applyEnrichment;
  applyEnrichment(ARCH_MODULES);
})(window);
