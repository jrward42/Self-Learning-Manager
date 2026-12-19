/* ==========================================================================
   Curio — Archeology Catalog Extensions
   European Prehistory + CSU San Marcos, Univ. of Tennessee & Stanford Inspired Courses
   ========================================================================== */

(function (global) {
  'use strict';

  const lib = global.CurioLibrary;
  if (!lib || !Array.isArray(lib.PATHS)) return;

  const archPath = lib.PATHS.find((p) => p.id === 'lib_archeology');
  if (!archPath) return;

  archPath.inspiredBy =
    'Inspired by undergraduate curricula at Oxford, Cambridge, Harvard, MIT, Stanford, UC Berkeley, CSU San Marcos & University of Tennessee';

  const newClasses = [
    {
      id: 'lib_arch_308',
      code: 'ARCH 308',
      title: 'European Prehistory: Paleolithic Cave Art to the Iron Age',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 4,
      description:
        'Trace 40,000 years of European prehistory—from Ice Age cave sanctuaries and Neolithic megalithic monuments to Bronze Age Bell Beaker migrations and Iron Age Celtic oppida.',
      syllabus: {
        summary:
          'This 12-week survey examines how human societies transformed Europe between the arrival of Upper Paleolithic hunter-gatherers and the expansion of Rome. Combining traditional typology with breakthroughs in ancient DNA and strontium isotope analysis, you will explore painted caves, the spread of farming, monumental stone circles like Stonehenge and Newgrange, Bronze Age long-distance metal networks, and Iron Age Hallstatt and La Tène chiefdoms.',
        academicBasis: 'Modeled on Oxford, Cambridge & Stanford European Prehistory Curricula',
        objectives: [
          'Trace major cultural, technological, and demographic transitions from the Upper Paleolithic through the European Iron Age.',
          'Evaluate how ancient DNA (aDNA) and isotopic studies have reshaped debates over Neolithic farming and Bell Beaker migrations.',
          'Analyze monumental landscapes—such as Stonehenge, Carnac, and Newgrange—as arenas of ritual, cosmology, and social cohesion.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Upper Paleolithic Europe: Ice Age Foragers, Cave Art & Portable Figurines',
            focus:
              'Examine Aurignacian, Gravettian, and Magdalenian traditions across Western and Central Europe. Explore the chronology and symbolism of Chauvet, Lascaux, and Altamira caves alongside carved ivory flutes, Venus figurines, and mammoth-bone dwellings.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Mesolithic Transitions & the Neolithic Farming Wave',
            focus:
              'Contrast post-glacial Mesolithic fisher-foragers (Star Carr, Lepenski Vir) with incoming Anatolian-derived farming communities. Trace the rapid spread of Linearbandkeramik (LBK) longhouses across Central Europe and Cardial Ware along the Mediterranean.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Megalithic Europe: Stonehenge, Newgrange & Monumental Landscapes',
            focus:
              'Investigate passage tombs, henges, causewayed enclosures, and stone rows across Britain, Ireland, Brittany, and Iberia. Review recent excavations linking Stonehenge’s bluestones to the dismantled Welsh circle at Waun Mawn and solstice alignments.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Bronze & Iron Age Europe: Bell Beakers, Steppe Migrations & Celtic Chiefdoms',
            focus:
              'Analyze the 3rd-millennium BCE Bell Beaker phenomenon and Steppe genetic turnover, followed by Bronze Age tin-copper trade (Nebra Sky Disk) and Iron Age Hallstatt princely burials, La Tène art, and fortified Celtic oppida.'
          }
        ],
        project:
          'Select one European prehistoric monument or assemblage (e.g., Newgrange, Ötzi the Iceman, or the Nebra Sky Disk) and write a 2-page synthesis combining stratigraphic context with recent scientific (aDNA/isotope) findings.'
      },
      resources: [
        {
          title: 'Digging into Archaeology: OER Introduction (LibreTexts — Prehistory & Chronology)',
          url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)',
          type: 'oer',
          note: 'Open-access textbook foundation for Paleolithic, Neolithic, and Bronze/Iron Age frameworks',
          modules: [0, 1]
        },
        {
          title: 'Olalde et al. (2018): The Beaker Phenomenon and the Genomic Transformation of Northwest Europe (Nature / PMC)',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5973796/',
          type: 'journal',
          note: 'Landmark open-access aDNA paper resolving the Bell Beaker "pots vs. people" debate',
          modules: [3]
        },
        {
          title: 'Antiquity Journal — Open Access European Prehistory & Stonehenge Articles',
          url: 'https://www.cambridge.org/core/journals/antiquity/open-access',
          type: 'journal',
          note: 'Peer-reviewed open-access papers including Parker Pearson et al. on Stonehenge and Waun Mawn',
          modules: [1, 2]
        },
        {
          title: 'Bradshaw Foundation — Paleolithic Cave Art Archive (Chauvet, Lascaux, Altamira)',
          url: 'https://www.bradshawfoundation.com/',
          type: 'other',
          note: 'Curated academic essays and visual tours of European Upper Paleolithic rock art',
          modules: [0]
        },
        {
          title: 'British Museum — Prehistoric Britain & Europe (YouTube)',
          url: 'https://www.youtube.com/@britishmuseum',
          type: 'video',
          note: 'Curator talks on Ice Age art, Stonehenge, the Nebra Sky Disk, and Iron Age hoards',
          modules: [0, 2, 3]
        }
      ],
      recommendedBooks: [
        { title: 'Europe Between the Oceans: 9000 BC–AD 1000', author: 'Barry Cunliffe (Yale University Press)', note: 'Sweeping, richly illustrated narrative synthesis of European prehistory.' },
        { title: 'Ancestral Journeys: The Peopling of Europe from the First Venturers to the Vikings', author: 'Jean Manco (Thames & Hudson)', note: 'Integrates archeology, linguistics, and ancient DNA across prehistoric Europe.' },
        { title: 'Stonehenge: Making Sense of a Prehistoric Mystery', author: 'Mike Parker Pearson (Council for British Archaeology)', note: 'Accessible account of the Stonehenge Riverside Project excavations.' }
      ],
      modules: [
        'Upper Paleolithic Europe: Ice Age Foragers, Cave Art & Portable Figurines',
        'Mesolithic Transitions & the Neolithic Farming Wave',
        'Megalithic Europe: Stonehenge, Newgrange & Monumental Landscapes',
        'Bronze & Iron Age Europe: Bell Beakers, Steppe Migrations & Celtic Chiefdoms'
      ]
    },
    {
      id: 'lib_arch_355',
      code: 'ARCH 355',
      title: 'California Archeology & Cultural Resource Management (CRM)',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Explore 13,000+ years of Indigenous California archeology alongside applied Cultural Resource Management (CRM), historic preservation law, and collaborative tribal stewardship.',
      syllabus: {
        summary:
          'Inspired by CSU San Marcos’s applied archaeology and local practice curriculum (ANTH 380 / ANTH 480), this course pairs the deep Indigenous history of California—from Channel Islands coastal voyagers to complex acorn-processing societies—with the practical legal and ethical realities of modern Cultural Resource Management (CRM), NHPA Section 106, CEQA, and tribal consultation.',
        academicBasis: 'Inspired by CSU San Marcos Anthropology (ANTH 380 Current Archaeology & ANTH 480 Local Archaeological Practice)',
        objectives: [
          'Trace California’s diverse regional lifeways across coastal, desert, Sierra, and Central Valley environments.',
          'Understand how CRM archeologists evaluate site significance under NHPA Section 106 and California CEQA.',
          'Apply ethical best practices for tribal consultation, CalNAGPRA, and community-based heritage stewardship.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Deep Time in California: The Kelp Highway & Channel Islands',
            focus:
              'Examine late Pleistocene coastal migration hypotheses, Arlington Springs, stemmed projectile points, and early maritime adaptations along the Pacific coast and Santa Barbara Channel.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Regional Lifeways: Acorn Economies, Plank Canoes & Shell Mounds',
            focus:
              'Study how Indigenous California nations—including Kumeyaay, Luiseño, Chumash, and Ohlone—managed landscapes with cultural burning, bedrock milling features, shell bead currencies, and sewn-plank tomols.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Cultural Resource Management (CRM): Section 106, CEQA & Field Compliance',
            focus:
              'Learn the three-phase CRM workflow (Phase I survey, Phase II significance testing, Phase III mitigation), National Register criteria, and how applied archeology accounts for most fieldwork in North America.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Local Practice, Tribal Consultation & Collaborative Stewardship',
            focus:
              'Analyze California AB 52, CalNAGPRA, tribal monitoring, and case studies where universities, CRM firms, and Indigenous communities co-design non-invasive research and heritage protection.'
          }
        ],
        project:
          'Draft a mock 2-page Phase I CRM Desk Assessment for a hypothetical coastal trail project—outlining archival checks, survey methodology, tribal consultation steps, and mitigation options.'
      },
      resources: [
        {
          title: 'Digging into Archaeology (OER Textbook — CRM, Ethics & Public Archaeology Chapters)',
          url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)',
          type: 'oer',
          note: 'Open-access California-authored OER textbook covering CRM and regional practice',
          modules: [0, 2, 3]
        },
        {
          title: 'Society for California Archaeology (SCA) — Publications & Open Resources',
          url: 'https://scahome.org/',
          type: 'journal',
          note: 'Open proceedings, California archaeological site stewardship, and regional papers',
          modules: [0, 1, 2]
        },
        {
          title: 'Advances in Archaeological Practice — Open Access CRM & Applied Articles (SAA / Cambridge)',
          url: 'https://www.cambridge.org/core/journals/advances-in-archaeological-practice/open-access',
          type: 'journal',
          note: 'Peer-reviewed open-access articles on modern CRM methods, ethics, and tribal collaboration',
          modules: [2, 3]
        },
        {
          title: 'Advisory Council on Historic Preservation: Citizen’s Guide to Section 106',
          url: 'https://www.achp.gov/protecting-historic-properties',
          type: 'article',
          note: 'Clear federal guide to the Section 106 historic preservation review process',
          modules: [2, 3]
        },
        {
          title: 'CSU San Marcos Department of Anthropology — Program & Field Resources',
          url: 'https://www.csusm.edu/anthropology/',
          type: 'article',
          note: 'Overview of CSUSM’s applied archaeology, CRM, and local Southern California focus',
          modules: [1, 3]
        }
      ],
      recommendedBooks: [
        { title: 'California Prehistory: Colonization, Culture, and Complexity', author: 'Terry L. Jones & Kathryn A. Klar, eds. (AltaMira Press)', note: 'Authoritative regional synthesis of California archeology.' },
        { title: 'Tending the Wild: Native American Knowledge and the Management of California’s Natural Resources', author: 'M. Kat Anderson (UC Press)', note: 'Essential study of Indigenous ecological management and cultural fire.' },
        { title: 'Cultural Resource Laws and Practice', author: 'Thomas F. King (Rowman & Littlefield)', note: 'Widely assigned CRM handbook explaining Section 106 and preservation law.' }
      ],
      modules: [
        'Deep Time in California: The Kelp Highway & Channel Islands',
        'Regional Lifeways: Acorn Economies, Plank Canoes & Shell Mounds',
        'Cultural Resource Management (CRM): Section 106, CEQA & Field Compliance',
        'Local Practice, Tribal Consultation & Collaborative Stewardship'
      ]
    },
    {
      id: 'lib_arch_360',
      code: 'ARCH 360',
      title: 'Forensic Anthropology, Human Taphonomy & Skeletal Trauma',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 4,
      description:
        'Study how skeletal biology, decomposition science, and archaeological recovery methods intersect in forensic contexts—from biological profiles and taphonomy to trauma analysis.',
      syllabus: {
        summary:
          'Inspired by the University of Tennessee, Knoxville’s pioneering Forensic Anthropology Center (FAC), this course explores how biological anthropologists assist medicolegal and human rights investigations. You will examine how skeletal markers inform the biological profile, how environmental and taphonomic processes alter human remains over time, how bone responds to mechanical trauma, and the rigorous ethical standards governing forensic recovery.',
        academicBasis: 'Inspired by University of Tennessee, Knoxville — Forensic Anthropology Center (FAC) & Biological Anthropology',
        objectives: [
          'Explain how osteologists estimate age-at-death, skeletal sex, stature, and individualizing features while addressing population affinity ethically.',
          'Understand human decomposition stages, postmortem interval (PMI) estimation, and environmental taphonomy.',
          'Distinguish antemortem, perimortem, and postmortem skeletal trauma across blunt, sharp, and ballistic mechanics.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Forensic Osteology & Building the Biological Profile',
            focus:
              'Review cranial and postcranial landmarks used for sex estimation (pelvis, skull), age-at-death (pubic symphysis, auricular surface, epiphyseal fusion), stature formulas, and modern critiques of typological ancestry estimation.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Human Decomposition & Forensic Taphonomy',
            focus:
              'Study how the UTK Anthropology Research Facility revolutionized taphonomy: accumulated degree-days (ADD), soil chemistry, scavenging, weathering, and burial microenvironments affecting postmortem interval estimation.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Skeletal Trauma Analysis: Blunt, Sharp, Ballistic & Thermal',
            focus:
              'Apply bone biomechanics to differentiate healed antemortem injuries, fresh perimortem fractures, and dry postmortem breaks; examine beveling, fracture propagation, and heat-induced color and warping changes.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Forensic Archeology, Human Rights & Ethical Practice',
            focus:
              'Connect stratigraphic excavation techniques to clandestine grave recovery, mass disaster victim identification (DVI), international human rights investigations, and the ethical stewardship of donated skeletal collections.'
          }
        ],
        project:
          'Write a 2-page comparative case analysis explaining how archaeological excavation methods (mapping, stratigraphy, screening) improve evidence preservation in forensic recoveries.'
      },
      resources: [
        {
          title: 'Explorations: An Open Invitation to Biological Anthropology (AAA OER — Bioarchaeology & Forensic Chapters)',
          url: 'https://explorations.americananthro.org/',
          type: 'oer',
          note: 'Peer-reviewed open-access textbook with dedicated chapters on osteology and forensic anthropology',
          modules: [0, 2, 3]
        },
        {
          title: 'University of Tennessee Forensic Anthropology Center (FAC) — Research & Overview',
          url: 'https://fac.utk.edu/',
          type: 'article',
          note: 'Official portal for UTK’s Anthropology Research Facility and Bass Donated Skeletal Collection',
          modules: [0, 1, 3]
        },
        {
          title: 'eSkeletons — UT Austin Interactive Human Osteology Atlas',
          url: 'https://eskeletons.org/',
          type: 'other',
          note: 'High-resolution anatomical reference for cranial and postcranial skeletal landmarks',
          modules: [0, 2]
        },
        {
          title: 'PLOS ONE — Open Access Forensic Anthropology & Taphonomy Articles',
          url: 'https://journals.plos.org/plosone/browse/anthropology',
          type: 'journal',
          note: 'Peer-reviewed open-access studies on PMI, skeletal trauma, and taphonomic modeling',
          modules: [1, 2]
        },
        {
          title: 'Smithsonian\'s Own Crime Scene Investigator (Smithsonian Magazine)', url: 'https://www.youtube.com/watch?v=0l-EsE-QMcM',
          type: 'video',
          note: 'Scholarly talks demonstrating skeletal analysis and forensic casework ethics',
          modules: [0, 3]
        }
      ],
      recommendedBooks: [
        { title: 'The Human Bone Manual', author: 'Tim D. White & Pieter A. Folkens (Academic Press)', note: 'Compact, indispensable field and lab guide to human osteology.' },
        { title: 'Introduction to Forensic Anthropology', author: 'Steven N. Byers (Routledge)', note: 'Standard undergraduate textbook covering biological profiles and trauma.' },
        { title: 'Death’s Acre: Inside the Legendary Forensic Lab the Body Farm', author: 'Bill Bass & Jon Jefferson (Putnam)', note: 'Engaging memoir by the founder of the University of Tennessee FAC.' }
      ],
      modules: [
        'Forensic Osteology & Building the Biological Profile',
        'Human Decomposition & Forensic Taphonomy',
        'Skeletal Trauma Analysis: Blunt, Sharp, Ballistic & Thermal',
        'Forensic Archeology, Human Rights & Ethical Practice'
      ]
    },
    {
      id: 'lib_arch_365',
      code: 'ARCH 365',
      title: 'Zooarcheology & Ancient Human–Animal Relationships',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Analyze animal bones, teeth, and shells from archeological sites to reconstruct ancient diets, hunting strategies, animal domestication, feasting, and past environments.',
      syllabus: {
        summary:
          'Modeled on zooarchaeology laboratories at the University of Tennessee and Cambridge, this course teaches how faunal remains illuminate the intertwined histories of humans and animals. You will learn comparative skeletal identification, quantitative measures (NISP and MNI), cut-mark and taphonomic analysis, the biology of animal domestication, and how ancient herds and wild game reveal past climates and rituals.',
        academicBasis: 'Inspired by University of Tennessee Zooarchaeology Lab & Cambridge Faunal Analysis',
        objectives: [
          'Understand how comparative skeletal collections are used to identify mammal, bird, fish, and shell remains.',
          'Calculate and critique core zooarcheological metrics including NISP, MNI, and meat-utility indices.',
          'Trace morphological and genetic signatures of animal domestication and secondary-products economies.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Comparative Osteology & Faunal Identification',
            focus:
              'Distinguish major vertebrate skeletal elements across mammals, birds, and fish; explore tooth eruption and wear stages for building age-at-death mortality profiles.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Quantifying Assemblages: NISP, MNI & Bone Taphonomy',
            focus:
              'Compare Number of Identified Specimens (NISP) with Minimum Number of Individuals (MNI); identify stone vs. metal cut marks, carnivore gnawing, burning, and marrow-extraction fractures.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Domestication Syndromes & Secondary Products',
            focus:
              'Trace the domestication of dogs, sheep, goats, pigs, cattle, and horses; examine Andrew Sherratt’s Secondary Products Revolution (milk, wool, traction) using kill-off patterns and lipid residues.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Feasting, Ritual Animal Burials & Paleoenvironmental Reconstruction',
            focus:
              'Use microfauna, shells, and stable isotopes to reconstruct ancient climates, seasonal mobility, elite feasting deposits, and symbolic animal burials from the Neolithic to historical periods.'
          }
        ],
        project:
          'Analyze a sample published faunal dataset on Open Context (e.g., an ancient village assemblage) and summarize the top 3 species, likely subsistence strategy, and seasonal clues.'
      },
      resources: [
        {
          title: 'Digging into Archaeology (OER — Bioarchaeology, Ecofacts & Subsistence Chapters)',
          url: 'https://socialsci.libretexts.org/Bookshelves/Anthropology/Archaeology/Digging_into_Archaeology%3A_A_Brief_OER_Introduction_to_Archaeology_with_Activities_(Paskey_and_Cisneros)',
          type: 'oer',
          note: 'Open-access introduction to faunal analysis, ecofacts, and subsistence reconstruction',
          modules: [0, 1]
        },
        {
          title: 'Open Context — Open-Access Zooarchaeology Datasets & Bone Catalogs',
          url: 'https://opencontext.org/',
          type: 'other',
          note: 'Browse real published faunal databases from sites across the Mediterranean, Near East, and Americas',
          modules: [1, 3]
        },
        {
          title: 'Zeder (2012): The Domestication of Animals (Journal of Anthropological Research / PMC Open Access)',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3405749/',
          type: 'journal',
          note: 'Foundational peer-reviewed article outlining commensal, prey, and directed pathways to domestication',
          modules: [2]
        },
        {
          title: 'Faunal 1  Basics (ANTH 550 Archaeological Artifact Analysis)', url: 'https://www.youtube.com/watch?v=nC8brCO2PU4',
          type: 'video',
          note: 'Lab walkthroughs on bone identification, cut marks, and domestication',
          modules: [0, 1, 2]
        }
      ],
      recommendedBooks: [
        { title: 'Zooarchaeology (Cambridge Manuals in Archaeology)', author: 'Elizabeth J. Reitz & Elizabeth S. Wing (Cambridge University Press)', note: 'Comprehensive, gold-standard university reference on faunal analysis.' },
        { title: 'The Archaeology of Animal Bones', author: 'Terry O’Connor (Texas A&M University Press)', note: 'Clear, engaging introduction to taphonomy, metrics, and domestication.' }
      ],
      modules: [
        'Comparative Osteology & Faunal Identification',
        'Quantifying Assemblages: NISP, MNI & Bone Taphonomy',
        'Domestication Syndromes & Secondary Products',
        'Feasting, Ritual Animal Burials & Paleoenvironmental Reconstruction'
      ]
    },
    {
      id: 'lib_arch_370',
      code: 'ARCH 370',
      title: 'Human Evolution & Biological Anthropology',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 4,
      description:
        'Explore human evolutionary biology from genetics and primate behavior to the 7-million-year hominin fossil record, Neanderthal/Denisovan admixture, and modern human biological variation.',
      syllabus: {
        summary:
          'Inspired by Stanford’s Human Evolutionary Biology and Biological Anthropology curriculum and anchored by the peer-reviewed open-access textbook Explorations (AAA), this course investigates what makes humans unique primates. You will connect evolutionary genetics and living primate ecology to the fossil evidence of bipedalism, encephalization, Neanderthal–Denisovan–Homo sapiens interactions, and biocultural adaptation.',
        academicBasis: 'Inspired by Stanford Anthropology (Biological Anthropology Track) & AAA Explorations OER',
        objectives: [
          'Apply the four forces of evolution (mutation, selection, gene flow, genetic drift) to human adaptation and variation.',
          'Use living primate ecology and comparative anatomy to frame hypotheses about early hominin behavior.',
          'Trace major hominin species from Sahelanthropus and Australopithecus to Homo erectus, Neanderthals, Denisovans, and Homo sapiens.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Evolutionary Theory, Human Genetics & Molecular Clocks',
            focus:
              'Review Mendelian and population genetics, natural selection, genetic drift, and how ancient DNA and molecular clocks date evolutionary divergences and past bottlenecks.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Primate Ecology, Social Behavior & Comparative Anatomy',
            focus:
              'Survey strepsirrhines, monkeys, and great apes; examine tool use in chimpanzees and orangutans, cooperative breeding, and anatomical contrasts between quadrupedalism and obligate bipedalism.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'The Hominin Fossil Record: Australopithecines & Early Homo',
            focus:
              'Follow the emergence of bipedalism (Ardipithecus, Australopithecus afarensis "Lucy", Laetoli footprints), early stone tools (Lomekwian/Oldowan), and the global dispersal of Homo erectus.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Archaic Humans & Modern Origins: Neanderthals, Denisovans & Admixture',
            focus:
              'Examine the braided stream of late Pleistocene human evolution—comparing Homo sapiens, Neanderthals, Denisovans, and Homo floresiensis—and how paleogenomics revealed interbreeding and biocultural adaptation.'
          }
        ],
        project:
          'Build an annotated 7-Million-Year Hominin Timeline highlighting 6 key fossil species, their cranial capacity, toolkits, geographic range, and one unresolved scientific debate.'
      },
      resources: [
        {
          title: 'Explorations: An Open Invitation to Biological Anthropology (AAA Open Textbook)',
          url: 'https://explorations.americananthro.org/',
          type: 'oer',
          note: 'Complete, peer-reviewed CC-licensed textbook covering genetics, primates, fossils, and human variation',
          modules: [0, 1, 2, 3]
        },
        {
          title: 'MIT OCW 3.987: Human Origins and Evolution',
          url: 'https://ocw.mit.edu/courses/3-987-human-origins-and-evolution-spring-2006/',
          type: 'course',
          note: 'Open MIT syllabus bridging human paleontology and evolutionary archaeology',
          modules: [2, 3]
        },
        {
          title: 'Smithsonian Human Origins — 3D Fossil Collection & Evidence Portal',
          url: 'https://humanorigins.si.edu/evidence/3d-collection',
          type: 'other',
          note: 'Interactive 3D scans of hominin crania, mandibles, and stone tools',
          modules: [2, 3]
        },
        {
          title: 'Bergström et al. (2021): Origins of Modern Human Ancestry (Nature / PMC Open Access)',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8104914/',
          type: 'journal',
          note: 'Open-access synthesis of African multiregionalism, Neanderthal/Denisovan admixture, and fossil evidence',
          modules: [0, 3]
        },
        {
          title: '1. Introduction to Human Behavioral Biology (Stanford)', url: 'https://www.youtube.com/watch?v=NNnIGh9g6fA',
          type: 'video',
          note: 'Recorded Stanford lectures on evolutionary biology, genetics, and primate behavior',
          modules: [0, 1]
        }
      ],
      recommendedBooks: [
        { title: 'Our Human Story', author: 'Louise Humphrey & Chris Stringer (Natural History Museum)', note: 'Crisp, authoritative guide to the hominin fossil record.' },
        { title: 'Kindred: Neanderthal Life, Love, Death and Art', author: 'Rebecca Wragg Sykes (Bloomsbury)', note: 'Acclaimed synthesis of modern Neanderthal archeology and cognition.' },
        { title: 'Who We Are and How We Got Here: Ancient DNA and the New Science of the Human Past', author: 'David Reich (Pantheon)', note: 'Accessible account of the ancient DNA revolution in human evolution.' }
      ],
      modules: [
        'Evolutionary Theory, Human Genetics & Molecular Clocks',
        'Primate Ecology, Social Behavior & Comparative Anatomy',
        'The Hominin Fossil Record: Australopithecines & Early Homo',
        'Archaic Humans & Modern Origins: Neanderthals, Denisovans & Admixture'
      ]
    },
    {
      id: 'lib_arch_375',
      code: 'ARCH 375',
      title: 'Neolithic Anatolia, Near East & Urban Origins (Çatalhöyük)',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Investigate the dawn of settled village life, ritual monumentality, and the earliest cities across Anatolia and the Fertile Crescent—centered on Stanford’s landmark Çatalhöyük excavations.',
      syllabus: {
        summary:
          'Inspired by the Stanford Archaeology Center’s 25-year Çatalhöyük Research Project directed by Ian Hodder, this course explores how hunter-gatherers in Southwest Asia pioneered monumental sanctuaries (Göbekli Tepe), dense egalitarian farming towns (Çatalhöyük), and eventually the first urban city-states in Mesopotamia. You will also study Stanford’s reflexive excavation methodology and open digital archiving.',
        academicBasis: 'Inspired by Stanford Archaeology Center — Çatalhöyük Research Project & Near Eastern Archaeology',
        objectives: [
          'Explain why monumental ritual architecture (Göbekli Tepe) preceded full-scale agriculture in the Fertile Crescent.',
          'Analyze household space, wall paintings, bull-horn installations, and sub-floor burials at Neolithic Çatalhöyük.',
          'Evaluate reflexive excavation methods, multivocality, and open digital archives in modern fieldwork.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'The Fertile Crescent: Natufian Foragers & Monumental Göbekli Tepe',
            focus:
              'Trace semi-sedentary Natufian communities, wild cereal harvesting, and Pre-Pottery Neolithic T-shaped limestone pillars at Göbekli Tepe and Karahan Tepe.'
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Çatalhöyük: Rooftop Villages, Wall Paintings & Household Archeology',
            focus:
              'Step inside 9,000-year-old mudbrick houses entered through the roof; examine plastered walls, leopard reliefs, bucrania, obsidian mirrors, and ancestors buried beneath sleeping platforms.'
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Reflexive Excavation & Multivocal Interpretation',
            focus:
              'Study how the Stanford Çatalhöyük team transformed field practice by integrating lab specialists at the trench edge, video diaries, local community voices, and open-access databases.'
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Early Urbanism in Mesopotamia: Uruk, Cuneiform & First City-States',
            focus:
              'Follow the Ubaid and Uruk periods as temple economies, cylinder seals, beveled-rim bowls, and proto-cuneiform accounting tablets gave birth to the world’s earliest cities.'
          }
        ],
        project:
          'Explore the Çatalhöyük Research Project archive reports and write a 1-page "House Biography" reconstructing how one mudbrick building changed across generations.'
      },
      resources: [
        {
          title: 'Çatalhöyük Research Project — Open Archive Reports & Site Database',
          url: 'https://www.catalhoyuk.com/',
          type: 'other',
          note: 'Open-access excavation reports, house plans, and reflexive methodology from the Stanford-led project',
          modules: [1, 2]
        },
        {
          title: 'Stanford Archaeology Center — Research & Public Programs',
          url: 'https://archaeology.stanford.edu/',
          type: 'article',
          note: 'Explore Stanford’s interdisciplinary archaeology initiatives, collections, and lecture announcements',
          modules: [1, 2]
        },
        {
          title: 'Open Archaeology (De Gruyter) — Open Access Near Eastern & Neolithic Papers',
          url: 'https://www.degruyter.com/journal/key/opar/html',
          type: 'journal',
          note: 'Peer-reviewed open-access research on Anatolia, Göbekli Tepe, and early villages',
          modules: [0, 1]
        },
        {
          title: 'ISAC (University of Chicago) — Ancient Near East & Mesopotamia Lectures (YouTube)',
          url: 'https://www.youtube.com/@ISAC_UChicago',
          type: 'video',
          note: 'Scholarly lectures on Göbekli Tepe, Çatalhöyük, Uruk, and cuneiform origins',
          modules: [0, 3]
        }
      ],
      recommendedBooks: [
        { title: 'The Leopard’s Tale: Revealing the Mysteries of Çatalhöyük', author: 'Ian Hodder (Thames & Hudson)', note: 'Vivid firsthand synthesis by the Stanford director of the Çatalhöyük excavations.' },
        { title: 'After the Ice: A Global Human History, 20,000–5000 BC', author: 'Steven Mithen (Harvard University Press)', note: 'Engaging narrative tour of Natufian, Anatolian, and global Neolithic transitions.' }
      ],
      modules: [
        'The Fertile Crescent: Natufian Foragers & Monumental Göbekli Tepe',
        'Çatalhöyük: Rooftop Villages, Wall Paintings & Household Archeology',
        'Reflexive Excavation & Multivocal Interpretation',
        'Early Urbanism in Mesopotamia: Uruk, Cuneiform & First City-States'
      ]
    },
    {
      id: 'lib_arch_358',
      code: 'ARCH 358',
      title: 'Pre-Columbian Pacific Northwest Archeology',
      tier: 'Electives',
      requirement: 'Elective',
      credits: 3,
      description:
        'Explore 14,000 years of Indigenous Northwest Coast archeology—from post-glacial coastal sites and clam gardens to cedar plank-house villages, the Ozette wet site, and potlatch economies.',
      syllabus: {
        summary:
          'Modeled on Northwest Coast archaeology programs at the University of Washington, UBC, and Simon Fraser University, this course examines how Coast Salish, Makah, Nuu-chah-nulth, Haida, and Tlingit societies built dense, socially stratified maritime civilizations sustained by salmon storage, intertidal mariculture, and masterful cedar woodworking—without cereal agriculture.',
        academicBasis: 'Inspired by University of Washington, UBC & Simon Fraser University Northwest Coast Archaeology',
        objectives: [
          'Trace early post-glacial human occupation along the Northwest Coast from Triquet Island and Manis Mastodon to shell-midden villages.',
          'Analyze how salmon weir traps, intertidal clam gardens, and delayed-return storage supported monumental cedar plank houses and hereditary rank.',
          'Evaluate wet-site archaeology (Ozette) and collaborative Indigenous heritage stewardship across Washington, Oregon, British Columbia, and Southeast Alaska.'
        ],
        weeklyPlan: [
          {
            weeks: 'Weeks 1–3',
            topic: 'Post-Glacial Coasts & Early Maritime Foragers',
            focus:
              'Examine late Pleistocene paleoshorelines, drowned coastal terraces, Triquet Island (14,000 BP), the Manis Mastodon site on the Olympic Peninsula, and early pebble-tool and microblade traditions across the Salish Sea and Haida Gwaii.',
            readings: [
              { type: 'Article', citation: 'McLaren, D. et al. (2018). "Terminal Pleistocene epoch human footprints from the Pacific coast of Canada." PLOS ONE 13(3): e0193522.', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0193522' },
              { type: 'Book', citation: 'Ames, K. M. & Maschner, H. D. G. Peoples of the Northwest Coast: Their Archaeology and Prehistory, Ch. 3.', url: 'https://doi.org/10.1086/jar.56.2.3631371' },
              { type: 'Article', citation: 'Waters, M. R. et al. (2011). "Pre-Clovis Mastodon Hunting 13,800 Years Ago at the Manis Site, Washington." Science 334(6054): 351–353.', url: 'https://doi.org/10.1126/science.1207663' }
            ]
          },
          {
            weeks: 'Weeks 4–6',
            topic: 'Salmon Economies, Intertidal Clam Gardens & Shell Middens',
            focus:
              'Investigate how Northwest Coast nations actively engineered coastal ecosystems through tidal stone fish traps, wooden stake weirs, terraced stone-walled clam gardens (loxiwey), and controlled estuarine root gardens that sustained large sedentary populations.',
            readings: [
              { type: 'Article', citation: 'Groesbeck, A. S., Rowell, K., Lepofsky, D. & Salomon, A. K. (2014). "Ancient Clam Gardens Increased Shellfish Production: Adaptive Strategies from the Past Can Inform Food Security Today." PLOS ONE 9(3): e91235.', url: 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0091235' },
              { type: 'Article', citation: 'Moss, M. L. (2011). Northwest Coast: Archaeology as Deep History (SAA Press), Ch. 4–5.', url: 'https://www.abdn.ac.uk/staffpages/uploads/arc006/CJA.pdf' },
              { type: 'Book', citation: 'Deur, D. & Turner, N. J. (eds.). Keeping It Living: Traditions of Plant Use and Cultivation on the Northwest Coast of North America.', url: 'https://doi.org/10.1186/2192-1709-2-12' }
            ]
          },
          {
            weeks: 'Weeks 7–9',
            topic: 'Cedar Plank Houses, the Ozette Wet Site & Material Mastery',
            focus:
              'Study how waterlogged mudslides at the Makah village of Ozette (c. 1700 CE) preserved 55,000+ perishable cedar artifacts—bentwood boxes, whaling harpoons, woven baskets, and carved house panels—illuminating household hierarchy and artistic continuity.',
            readings: [
              { type: 'Book', citation: 'Kirk, R. & Daugherty, R. D. Archaeology in Washington, Ch. 6 ("Ozette: A Makah Whaling Village").', url: 'https://doi.org/10.14713/jrul.v9i2.1234' },
              { type: 'Article', citation: 'Samuels, S. R. (2006). "Households at Ozette." In Household Archaeology on the Northwest Coast, pp. 200–232.', url: 'https://doi.org/10.1515/9781789201789-013' },
              { type: 'OER', citation: 'Burke Museum (University of Washington) — Pacific Northwest Archaeology & Collections.', url: 'https://www.burkemuseum.org/collections-and-research/culture/archaeology' }
            ]
          },
          {
            weeks: 'Weeks 10–12',
            topic: 'Potlatch Complexity, Trade Networks & Indigenous Stewardship',
            focus:
              'Analyze long-distance obsidian, copper, and dentalium shell exchange, archaeological signatures of potlatch feasting and hereditary rank, and contemporary tribal-led archaeology and repatriation across the Pacific Northwest.',
            readings: [
              { type: 'Article', citation: 'Ames, K. M. (1994). "The Northwest Coast: Complex Hunter-Gatherers, Ecology, and Social Evolution." Annual Review of Anthropology 23: 209–229.', url: 'https://doi.org/10.1146/annurev.an.23.100194.001233' },
              { type: 'Article', citation: 'Martindale, A. & Nicholas, G. (2014). "Archaeology as Federated Knowledge." Canadian Journal of Archaeology 38(2): 434–465.', url: 'https://research-information.bris.ac.uk/en/publications/48359df0-a61a-42a1-a471-a5fdcce178ad' },
              { type: 'Book', citation: 'Matson, R. G. & Coupland, G. The Prehistory of the Northwest Coast, Ch. 7–8.', url: 'https://doi.org/10.1525/aa.1996.98.2.02a00300' }
            ]
          }
        ],
        project:
          'Write a 2-page case study of either the Ozette wet site or Coast Salish clam gardens, explaining how organic preservation or ecological engineering challenges traditional definitions of "hunter-gatherer" societies.'
      },
      resources: [
        { title: 'Burke Museum (UW) — Pacific Northwest Archaeology Research & Open Collections', url: 'https://www.burkemuseum.org/collections-and-research/culture/archaeology', type: 'other', note: 'Explore Northwest Coast artifacts, excavation summaries, and tribal partnerships', modules: [0, 2, 3] },
        { title: 'Clam Garden Network — Academic & Indigenous Research Portal', url: 'https://www.clamgarden.com/', type: 'article', note: 'Open scholarly essays, diagrams, and videos on ancient intertidal mariculture', modules: [1] },
        { title: 'PLOS ONE Open-Access Pacific Northwest Archaeology Papers', url: 'https://journals.plos.org/plosone/browse/archaeology', type: 'journal', note: 'Peer-reviewed open-access papers including Triquet Island footprints and clam gardens', modules: [0, 1] },
        { title: 'Makah Cultural and Research Center — Ozette Archeology Overview', url: 'https://makahmuseum.com/', type: 'article', note: 'Tribal museum preserving and interpreting the Ozette wet-site excavation', modules: [2, 3] }
      ],
      recommendedBooks: [
        { title: 'Peoples of the Northwest Coast: Their Archaeology and Prehistory', author: 'Kenneth M. Ames & Herbert D. G. Maschner (Thames & Hudson)', note: 'Comprehensive, richly illustrated standard university textbook.' },
        { title: 'Northwest Coast: Archaeology as Deep History', author: 'Madonna L. Moss (Society for American Archaeology Press)', note: 'Incisive synthesis integrating archaeology with Indigenous oral histories.' }
      ],
      modules: [
        'Post-Glacial Coasts & Early Maritime Foragers',
        'Salmon Economies, Intertidal Clam Gardens & Shell Middens',
        'Cedar Plank Houses, the Ozette Wet Site & Material Mastery',
        'Potlatch Complexity, Trade Networks & Indigenous Stewardship'
      ]
    }
  ];

  archPath.classes.push(...newClasses);
})(window);
