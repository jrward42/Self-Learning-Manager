/* ==========================================================================
   Curio — Linguistics Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_linguistics',
    title: 'Linguistics',
    degreeType: 'Self-Designed B.A.',
    icon: '🗣️',
    color: 'indigo',
    inspiredBy: 'Inspired by linguistics curricula at MIT, Stanford, UC Berkeley & eCampusOntario OER',
    description:
      'Uncover the hidden architecture of human language—from vocal tract phonetics, syntax trees, and pragmatics to historical language families, sociolinguistics, and ancient writing systems.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_ling_101',
        code: 'LING 101',
        title: 'Introduction to Linguistics: Sound, Structure & Meaning',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Discover how linguists scientifically analyze any of the world’s 7,000+ spoken and signed languages—replacing prescriptivist "grammar rules" with descriptive insight into sound, word structure, syntax, and meaning.',
        syllabus: {
          summary:
            'Anchored by Catherine Anderson’s acclaimed open-access textbook Essentials of Linguistics (2nd ed.) and MIT 24.900, this foundational course trains you to think like a linguist. You will separate descriptive science from grammar myths, explore signed and spoken modalities equally, and tour phonetics, morphology, syntax, semantics, and child language acquisition.',
          academicBasis: 'Modeled on MIT 24.900 (Introduction to Linguistics), Stanford LINGUIST 1 & Essentials of Linguistics OER',
          objectives: [
            'Distinguish linguistic descriptivism from social prescriptivism and recognize every natural dialect and sign language as rule-governed.',
            'Analyze basic patterns across phonetics, phonology, morphology, syntax, semantics, and pragmatics.',
            'Understand how children acquire complex grammatical systems effortlessly in early childhood.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'What Is Human Language? Descriptivism & Signed Modalities',
              focus:
                'Contrast human language’s discrete infinity and displacement with animal communication; examine why ASL and other sign languages possess full phonology, morphology, and syntax independent of spoken languages.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed., eCampusOntario Pressbooks), Ch. 1–2.', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'OER', citation: 'MIT OCW 24.900: Introduction to Linguistics — Course Overview & Lecture Notes.', url: 'https://ocw.mit.edu/courses/24-900-introduction-to-linguistics-spring-2022/' },
                { type: 'Book', citation: 'Fromkin, V., Rodman, R. & Hyams, N. An Introduction to Language (11th ed.), Ch. 1.', url: 'https://doi.org/10.1353/lan.2004.0023' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Sounds & Words: IPA, Phonemes & Morphemes',
              focus:
                'Learn how the International Phonetic Alphabet (IPA) transcribes speech sounds accurately regardless of spelling, and break words into roots, affixes, and inflectional vs. derivational morphemes.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 3–5 ("Phonetics", "Phonology", & "Morphology").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'OER', citation: 'International Phonetic Association — Interactive IPA Chart & Audio.', url: 'https://www.internationalphoneticassociation.org/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Sentence Structure, Meaning & Pragmatics',
              focus:
                'Discover why sentences are hierarchical trees rather than flat strings of words (resolving structural ambiguity), and explore how context, Grice’s conversational maxims, and implicature create real-world meaning.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 6–8 ("Syntax", "Semantics", & "Pragmatics").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Article', citation: 'Grice, H. P. (1975). "Logic and Conversation." In Syntax and Semantics, Vol. 3.', url: 'https://doi.org/10.18419/opus-5709' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Language in the Brain, Child Acquisition & Global Diversity',
              focus:
                'Examine Broca’s and Wernicke’s areas alongside modern dual-stream language networks, infant statistical learning, bilingual cognitive flexibility, and the global diversity cataloged in WALS.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 10–11 ("Language Acquisition" & "Variation").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'OER', citation: 'WALS Online — World Atlas of Language Structures (Max Planck Institute).', url: 'https://wals.info/' },
                { type: 'Book', citation: 'McCulloch, G. Because Internet: Understanding the New Rules of Language.', url: 'https://doi.org/10.24197/redd.4.2021.146-156' }
              ]
            }
          ],
          project:
            'Transcribe a 3-sentence quote from your own speech into IPA, break 5 complex words into morphemes, and diagram 1 structurally ambiguous sentence two different ways.'
        },
        resources: [
          { title: 'Essentials of Linguistics (2nd ed., Catherine Anderson — Free Open Textbook)', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/', type: 'oer', note: 'Best-in-class open college textbook with embedded videos and exercises', modules: [0, 1, 2, 3] },
          { title: 'MIT OCW 24.900: Introduction to Linguistics', url: 'https://ocw.mit.edu/courses/24-900-introduction-to-linguistics-spring-2022/', type: 'course', note: 'MIT undergraduate syllabus, problem sets, and lecture notes', modules: [0, 1, 2] },
          { title: 'WALS Online — World Atlas of Language Structures', url: 'https://wals.info/', type: 'other', note: 'Interactive global database comparing structural features across 2,600+ languages', modules: [3] },
          { title: 'Lingthusiasm — Enthusiastic Linguistics Podcast', url: 'https://lingthusiasm.com/', type: 'podcast', note: 'Accessible deep dives by linguists Gretchen McCulloch & Lauren Gawne', modules: [0, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'An Introduction to Language', author: 'Victoria Fromkin, Robert Rodman & Nina Hyams (Cengage)', note: 'Classic comprehensive university introduction to linguistics.' },
          { title: 'The Language Instinct', author: 'Steven Pinker (Harper Perennial)', note: 'Lively introduction to generative linguistics and child language acquisition.' }
        ],
        modules: [
          'What Is Human Language? Descriptivism & Signed Modalities',
          'Sounds & Words: IPA, Phonemes & Morphemes',
          'Sentence Structure, Meaning & Pragmatics',
          'Language in the Brain, Child Acquisition & Global Diversity'
        ]
      },
      {
        id: 'lib_ling_201',
        code: 'LING 201',
        title: 'Phonetics, Phonology & the Sounds of Human Language',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Master the physical production and mental organization of speech—articulatory vocal-tract anatomy, acoustic spectrograms, IPA transcription, tone, syllable structure, and phonological rules.',
        syllabus: {
          summary:
            'Modeled on UCLA’s world-famous Phonetics Lab (Peter Ladefoged) and UC Berkeley Phonology, this course explores both how humans physically produce consonants, vowels, clicks, and tones, and how the mind organizes those sounds into abstract phonemic systems and phonological rules.',
          academicBasis: 'Modeled on UCLA Phonetics Lab (Ladefoged) & UC Berkeley LINGUIS 110/111',
          objectives: [
            'Classify consonants by voicing, place, and manner of articulation, and vowels by height, backness, and rounding.',
            'Read basic acoustic spectrograms (formants F1/F2, voice onset time, pitch contours).',
            'Solve phonology problem sets by distinguishing contrastive phonemes from predictable allophones.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Articulatory Phonetics & the International Phonetic Alphabet',
              focus:
                'Map the vocal tract from glottis to lips; practice pulmonic consonants, vowel quadrilaterals, and non-pulmonic airstreams including ejectives, implosives, and southern African clicks.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 3 ("Phonetics").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Book', citation: 'Ladefoged, P. & Johnson, K. A Course in Phonetics (7th ed.), Ch. 1–3.', url: 'https://doi.org/10.7208/chicago/9780226221892.001.0001' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Acoustic Phonetics: Sound Waves, Formants & Spectrograms',
              focus:
                'Connect vocal-tract resonance (source-filter theory) to visual spectrograms—seeing how F1 and F2 formants uniquely identify vowels and how voice onset time (VOT) separates /p/ from /b/.',
              readings: [
                { type: 'OER', citation: 'Praat — Free Open-Source Acoustic Phonetics Software & Tutorials.', url: 'https://www.fon.hum.uva.nl/praat/' },
                { type: 'Book', citation: 'Johnson, K. Acoustic and Auditory Phonetics (3rd ed.), Ch. 6–7.', url: 'https://so04.tci-thaijo.org/index.php/jsel/article/view/25409' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Phonemes, Allophones & Phonological Rules',
              focus:
                'Discover why English speakers treat aspirated [pʰ] in "pin" and unaspirated [p] in "spin" as one mental sound—learning minimal pairs, complementary distribution, assimilation, and natural classes.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 4 ("Phonology").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Book', citation: 'Hayes, B. Introductory Phonology (Wiley-Blackwell), Ch. 2–4.', url: 'https://doi.org/10.1353/lan.0.0166' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Syllables, Stress, Tone & Sign Language Phonology',
              focus:
                'Analyze phonotactic constraints (why "blick" could be English but "bnick" cannot), lexical tone in Mandarin and Yoruba, intonation prosody, and Stokoe’s parameters of sign-language phonology.',
              readings: [
                { type: 'Article', citation: 'Stokoe, W. C. (1960/2005). "Sign Language Structure: An Outline of the Visual Communication Systems of the American Deaf." Journal of Deaf Studies and Deaf Education 10(1): 3–37.', url: 'https://doi.org/10.1093/deafed/eni001' },
                { type: 'Book', citation: 'Yip, M. Tone (Cambridge Textbooks in Linguistics), Ch. 1.', url: 'https://doi.org/10.18653/v1/2025.sigtyp-1.11' }
              ]
            }
          ],
          project:
            'Record yourself saying 6 vowels in free Praat software (or study an online spectrogram) and plot their F1/F2 formant positions against the standard vowel trapezoid.'
        },
        resources: [
          { title: 'Interactive IPA Chart & UCLA Phonetics Lab Audio Archive', url: 'https://www.ipachart.com/', type: 'other', note: 'Click any IPA symbol to hear native-level articulatory recordings', modules: [0, 2] },
          { title: 'Praat — Doing Phonetics by Computer (Free Open-Source Software)', url: 'https://www.fon.hum.uva.nl/praat/', type: 'oer', note: 'Standard university tool for visualizing speech waveforms and spectrograms', modules: [1] },
          { title: 'Essentials of Linguistics (2nd ed.) — Phonetics & Phonology', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/', type: 'oer', note: 'Open textbook chapters with practice problem sets', modules: [0, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'A Course in Phonetics', author: 'Peter Ladefoged & Keith Johnson (Cengage)', note: 'The classic, indispensable undergraduate phonetics textbook.' },
          { title: 'Introductory Phonology', author: 'Bruce Hayes (Wiley-Blackwell)', note: 'Clear, problem-driven UCLA introduction to phonological analysis.' }
        ],
        modules: [
          'Articulatory Phonetics & the International Phonetic Alphabet',
          'Acoustic Phonetics: Sound Waves, Formants & Spectrograms',
          'Phonemes, Allophones & Phonological Rules',
          'Syllables, Stress, Tone & Sign Language Phonology'
        ]
      },
      {
        id: 'lib_ling_210',
        code: 'LING 210',
        title: 'Morphology, Syntax & Semantics',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Analyze how languages build words and infinite sentences—comparing isolating, agglutinative, and polysynthetic languages, constituency tests, X-bar phrase trees, and formal semantics.',
        syllabus: {
          summary:
            'Modeled on MIT and Stanford core grammar courses, this class explores how finite building blocks generate limitless human expression. You will compare word-formation typologies across Mandarin, Turkish, Arabic, and Mohawk, build syntactic trees using constituency tests, and connect sentence structure to truth-conditional semantics and pragmatics.',
          academicBasis: 'Modeled on MIT 24.902 (Syntax), Stanford LINGUIST 120 & Carnie Syntax',
          objectives: [
            'Classify languages by morphological typology (isolating, agglutinative, fusional, polysynthetic, templatic).',
            'Use constituency tests (substitution, movement, coordination) to draw hierarchical phrase-structure trees.',
            'Explain compositionality, theta roles, presupposition, and speech-act theory.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Morphological Typology: From Isolating to Polysynthetic Languages',
              focus:
                'Examine inflection vs. derivation, compounding, reduplication, Arabic triliteral root-and-pattern templates, and polysynthetic languages like Inuktitut and Mohawk where one word expresses a full English sentence.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 5 ("Morphology").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Book', citation: 'Haspelmath, M. & Sims, A. D. Understanding Morphology (2nd ed.), Ch. 1–3.', url: 'https://doi.org/10.4324/9780203776506' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Constituency, Phrase Structure & Syntactic Trees',
              focus:
                'Test hidden phrase boundaries with substitution, movement, and clefting; build X-bar trees (NP, VP, PP, TP, CP) and compare SVO, SOV, and VSO word-order typologies across the world.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 6 ("Syntax").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Book', citation: 'Carnie, A. Syntax: A Generative Introduction (4th ed.), Ch. 3 & 6.', url: 'https://doi.org/10.4000/linx.234' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Movement, Questions, Relative Clauses & Case Systems',
              focus:
                'Analyze wh-movement, passive voice, binding theory (pronouns vs. reflexives), and compare nominative-accusative languages (English, Latin) with ergative-absolutive systems (Basque, Dyirbal).',
              readings: [
                { type: 'Book', citation: 'Carnie, A. Syntax: A Generative Introduction, Ch. 9–11.', url: 'https://doi.org/10.4000/linx.234' },
                { type: 'OER', citation: 'WALS Online — Alignment of Case Marking & Order of Subject, Object, and Verb.', url: 'https://wals.info/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Semantics, Compositionality & Pragmatic Inference',
              focus:
                'Explore Frege’s Principle of Compositionality, entailment vs. presupposition, thematic roles (Agent, Theme, Experiencer), Austin’s speech acts, and politeness theory.',
              readings: [
                { type: 'OER', citation: 'Anderson, C. et al. Essentials of Linguistics (2nd ed.), Ch. 7–8 ("Semantics" & "Pragmatics").', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/' },
                { type: 'Book', citation: 'Saeed, J. I. Semantics (4th ed., Wiley-Blackwell), Ch. 1 & 6.', url: 'https://doi.org/10.1017/cbo9781139548922.008' }
              ]
            }
          ],
          project:
            'Compare the word order, case/agreement strategy, and morphological typology of English against two unrelated languages using WALS Online.'
        },
        resources: [
          { title: 'Essentials of Linguistics (2nd ed.) — Morphology, Syntax & Semantics', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/', type: 'oer', note: 'Open textbook chapters with tree-drawing walkthroughs', modules: [0, 1, 3] },
          { title: 'WALS Online — Global Morphological & Syntactic Typology Atlas', url: 'https://wals.info/', type: 'other', note: 'Compare case systems, word order, and affixation worldwide', modules: [0, 2] }
        ],
        recommendedBooks: [
          { title: 'Syntax: A Generative Introduction', author: 'Andrew Carnie (Wiley-Blackwell)', note: 'Gold-standard, approachable undergraduate syntax textbook.' },
          { title: 'Understanding Morphology', author: 'Martin Haspelmath & Andrea D. Sims (Routledge)', note: 'Clear, cross-linguistically rich morphology textbook.' }
        ],
        modules: [
          'Morphological Typology: From Isolating to Polysynthetic Languages',
          'Constituency, Phrase Structure & Syntactic Trees',
          'Movement, Questions, Relative Clauses & Case Systems',
          'Semantics, Compositionality & Pragmatic Inference'
        ]
      },
      {
        id: 'lib_ling_401',
        code: 'LING 401',
        title: 'Senior Capstone: Sketch Grammar or Language Documentation Dossier',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize phonetics, morphology, syntax, and sociolinguistics by compiling a mini typological sketch grammar of an unfamiliar natural language—or designing a realistic constructed language (conlang) grounded in linguistic universals.',
        syllabus: {
          summary:
            'Modeled on linguistics field-methods capstones, this project lets you apply every level of linguistic analysis—phoneme inventory, syllable structure, word formation, clause syntax, and cultural/historical context—to produce a structured 5-page Sketch Grammar of either a real under-studied natural language or a linguistically rigorous conlang.',
          academicBasis: 'Modeled on UC Berkeley Field Methods & MIT Senior Linguistics Capstones',
          objectives: [
            'Document a language’s phoneme inventory, phonological processes, morphological typology, and core syntax.',
            'Produce clean Leipzig-style interlinear morpheme-by-morpheme glosses.',
            'Contextualize language structure within its speaker community, history, and vitality status.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Language Selection, Phoneme Inventory & Orthography',
              focus:
                'Choose a natural language (using Glottolog/WALS) or design a naturalistic conlang; chart its IPA consonant/vowel inventory, syllable rules, and stress/tone patterns.',
              readings: [
                { type: 'OER', citation: 'Glottolog (Max Planck Institute) — Comprehensive Reference Guide to the World’s Languages.', url: 'https://glottolog.org/' },
                { type: 'OER', citation: 'Leipzig Glossing Rules — International Standard for Interlinear Morpheme Glosses.', url: 'https://www.eva.mpg.de/lingua/resources/glossing-rules.php' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Morphology, Clause Syntax & Interlinear Text Analysis',
              focus:
                'Describe noun/verb inflection, basic word order, question and negation strategies, and provide 5 fully glossed example sentences.',
              readings: [
                { type: 'Book', citation: 'Payne, T. E. Describing Morphosyntax: A Guide for Field Linguists (Cambridge University Press).', url: 'https://hdl.handle.net/10138/229495' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Historical Context, Vitality & Final Sketch Grammar',
              focus:
                'Add language family classification, sociolinguistic vitality/revitalization notes, and polish your complete Sketch Grammar Dossier.',
              readings: [
                { type: 'OER', citation: 'Endangered Languages Project — Global Vitality & Revitalization Archive.', url: 'https://www.endangeredlanguages.com/' }
              ]
            }
          ],
          project:
            'Produce a 5-page Sketch Grammar Dossier complete with IPA charts, morphosyntactic overview, 5 Leipzig-glossed sentences, and historical/sociolinguistic context.'
        },
        resources: [
          { title: 'Glottolog — World Language Families & Bibliographies', url: 'https://glottolog.org/', type: 'other', note: 'Open bibliographic catalog of every documented language family', modules: [0, 2] },
          { title: 'Leipzig Glossing Rules (Max Planck Institute)', url: 'https://www.eva.mpg.de/lingua/resources/glossing-rules.php', type: 'oer', note: 'Standard academic conventions for interlinear linguistic glossing', modules: [0, 1] }
        ],
        recommendedBooks: [
          { title: 'Describing Morphosyntax: A Guide for Field Linguists', author: 'Thomas E. Payne (Cambridge University Press)', note: 'Indispensable handbook for writing a structured grammar sketch.' }
        ],
        modules: [
          'Language Selection, Phoneme Inventory & Orthography',
          'Morphology, Clause Syntax & Interlinear Text Analysis',
          'Historical Context, Vitality & Final Sketch Grammar'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_ling_305',
        code: 'LING 305',
        title: 'Historical Linguistics, Etymology & Language Families',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Become a linguistic archaeologist—tracing regular sound laws (Grimm’s Law), reconstructing extinct proto-languages like Proto-Indo-European, and mapping global language families.',
        syllabus: {
          summary:
            'Modeled on Harvard and Oxford historical linguistics courses, this elective reveals how languages change systematically over centuries. You will apply the Comparative Method to reconstruct ancestral Proto-Indo-European roots, trace semantic shift and grammaticalization, and connect linguistic trees to archaeological and ancient DNA evidence.',
          academicBasis: 'Modeled on Harvard Historical Linguistics, Oxford Comparative Philology & Campbell',
          objectives: [
            'Explain regular sound change (Grimm’s Law, Great Vowel Shift, lenition, palatalization) vs. analogy and borrowing.',
            'Apply the Comparative Method to cognate sets to reconstruct proto-phonemes and proto-words.',
            'Survey major global language families (Indo-European, Sino-Tibetan, Niger-Congo, Austronesian, Afroasiatic, Uto-Aztecan).'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Sound Change, Grimm’s Law & the Great Vowel Shift',
              focus:
                'Discover why English "father" corresponds to Latin "pater" and Sanskrit "pitar"—studying systematic sound laws, chain shifts, and why English spelling preserves 15th-century pronunciations.',
              readings: [
                { type: 'Book', citation: 'Campbell, L. Historical Linguistics: An Introduction (4th ed.), Ch. 2 ("Sound Change").', url: 'https://doi.org/10.1515/9781474463133' },
                { type: 'OER', citation: 'Online Etymology Dictionary (Etymonline) — Tracing Word Histories.', url: 'https://www.etymonline.com/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'The Comparative Method & Reconstructing Proto-Indo-European (PIE)',
              focus:
                'Practice aligning cognates to reconstruct ancestral *PIE words for wheel, horse, honey, and snow—and see how linguistic paleontology connects to the Steppe Yamnaya archaeology of ARCH 308.',
              readings: [
                { type: 'Book', citation: 'Anthony, D. W. The Horse, the Wheel, and Language, Ch. 1–4.', url: 'https://doi.org/10.29091/kratylos/2010/1/4' },
                { type: 'Article', citation: 'Heggarty, P. et al. (2023). "Language trees with sampled ancestors support a hybrid model for the origin of Indo-European languages." Science 381(6656): eabg0818.', url: 'https://doi.org/10.1126/science.abg0818' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Semantic Change, Grammaticalization & Language Contact',
              focus:
                'Trace how words broaden, narrow, ameliorate, or pejorate ("silly" once meant "blessed"!), how lexical verbs become future-tense markers ("going to" → "gonna"), and how pidgins and creoles form.',
              readings: [
                { type: 'Book', citation: 'Campbell, L. Historical Linguistics, Ch. 10–11 ("Semantic Change" & "Language Contact").', url: 'https://doi.org/10.29091/kratylos/2004/1/25' },
                { type: 'Book', citation: 'McWhorter, J. The Power of Babel: A Natural History of Language.', url: 'https://doi.org/10.30574/ijsra.2025.15.3.1839' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Global Language Families: Austronesian, Afroasiatic & Beyond',
              focus:
                'Expand beyond Eurasia to trace the vast maritime Austronesian dispersal (Taiwan to Madagascar and Hawaiʻi), Bantu migrations across Africa, and the astonishing linguistic diversity of the Americas and New Guinea.',
              readings: [
                { type: 'OER', citation: 'Glottolog — Global Language Family Trees.', url: 'https://glottolog.org/' },
                { type: 'Article', citation: 'Gray, R. D., Drummond, A. J. & Greenhill, S. J. (2009). "Language Phylogenies Reveal Expansion Pulses and Pauses in Pacific Settlement." Science 323(5913): 479–483.', url: 'https://doi.org/10.1126/science.1166858' }
              ]
            }
          ],
          project:
            'Trace the etymology of 10 everyday English words back to Old English, Norman French, Latin, Greek, or Proto-Indo-European using Etymonline and map their sound and meaning shifts.'
        },
        resources: [
          { title: 'Online Etymology Dictionary (Etymonline)', url: 'https://www.etymonline.com/', type: 'other', note: 'Scholarly, addictive database tracing English words back to PIE roots', modules: [0, 2] },
          { title: 'Glottolog — Global Language Family Classification', url: 'https://glottolog.org/', type: 'oer', note: 'Explore the branching trees of all 400+ human language families', modules: [1, 3] },
          { title: 'History of English Podcast (Kevin Stroud)', url: 'https://historyofenglishpodcast.com/', type: 'podcast', note: 'Meticulous historical linguistics journey from PIE through Modern English', modules: [0, 1, 2] }
        ],
        recommendedBooks: [
          { title: 'Historical Linguistics: An Introduction', author: 'Lyle Campbell (MIT Press)', note: 'Gold-standard university textbook on sound laws and reconstruction.' },
          { title: 'The Horse, the Wheel, and Language', author: 'David W. Anthony (Princeton University Press)', note: 'Brilliant bridge between Proto-Indo-European linguistics and archaeology.' }
        ],
        modules: [
          'Sound Change, Grimm’s Law & the Great Vowel Shift',
          'The Comparative Method & Reconstructing Proto-Indo-European (PIE)',
          'Semantic Change, Grammaticalization & Language Contact',
          'Global Language Families: Austronesian, Afroasiatic & Beyond'
        ]
      },
      {
        id: 'lib_ling_315',
        code: 'LING 315',
        title: 'Sociolinguistics, Dialects & Language Revitalization',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore how language reflects and constructs social identity—studying regional dialects, African American English, code-switching, linguistic prejudice, and community-led Indigenous language revitalization.',
        syllabus: {
          summary:
            'Modeled on Stanford’s renowned Sociolinguistics program (Penelope Eckert, John Rickford), this elective examines how every speaker shifts style across contexts, how dialects follow rigorous grammatical rules, and how communities worldwide are reclaiming endangered languages.',
          academicBasis: 'Modeled on Stanford Sociolinguistics (Eckert & Rickford) & Endangered Languages Project',
          objectives: [
            'Explain variationist sociolinguistics (Labov’s department-store study, social networks, and Third-Wave stylistic identity).',
            'Analyze the grammatical systematicity of stigmatized varieties (e.g., AAE habitual "be") and dismantle linguistic prejudice.',
            'Evaluate successful community-led language revitalization models (Hawaiian, Māori, Wampanoag).'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Dialects, Accents & Variationist Sociolinguistics',
              focus:
                'Study William Labov’s classic Martha’s Vineyard and New York City studies, regional vowel shifts (Northern Cities, California Vowel Shift), and why "standard" dialects are social conventions rather than linguistic superiors.',
              readings: [
                { type: 'Article', citation: 'Eckert, P. (2012). "Three Waves of Variation Study: The Emergence of Meaning in the Study of Sociolinguistic Variation." Annual Review of Anthropology 41: 87–100.', url: 'https://doi.org/10.1146/annurev-anthro-092611-145828' },
                { type: 'Book', citation: 'Meyerhoff, M. Introducing Sociolinguistics (3rd ed.), Ch. 2–3.', url: 'https://doi.org/10.22363/2618-8163-2024-22-2-318-325' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'African American English, Code-Switching & Language Ideologies',
              focus:
                'Analyze the nuanced tense-aspect grammar of African American English (habitual "be", remote past "BIN"), multilingual translanguaging and code-switching, and how accent bias operates in housing, classrooms, and courts.',
              readings: [
                { type: 'Book', citation: 'Green, L. J. African American English: A Linguistic Introduction (Cambridge University Press), Ch. 2.', url: 'https://doi.org/10.1017/cbo9780511800306' },
                { type: 'Article', citation: 'Rickford, J. R. & King, S. (2016). "Language and linguistics on trial: Hearing Rachel Jeantel (and other vernacular speakers) in the courtroom and beyond." Language 92(4): 948–988.', url: 'https://doi.org/10.1353/lan.2016.0078' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Language, Gender, Age & Digital Discourse',
              focus:
                'Move beyond stereotypes about "women’s language" to see why young speakers—especially young women—consistently lead linguistic innovation, and how emoji, punctuation, and memes serve nuanced pragmatic functions online.',
              readings: [
                { type: 'Book', citation: 'McCulloch, G. Because Internet: Understanding the New Rules of Language, Ch. 3–5.', url: 'https://doi.org/10.24197/redd.4.2021.146-156' },
                { type: 'Article', citation: 'Tagliamonte, S. A. (2016). Teen Talk: The Language of Adolescents (Cambridge University Press).', url: 'https://doi.org/10.1017/cbo9781139583800' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Language Endangerment & Community-Led Revitalization',
              focus:
                'Examine why nearly half of Earth’s 7,000 languages are threatened by colonial assimilation, and celebrate thriving revitalization models including Hawaiian Pūnana Leo language nests, Māori, and Wampanoag reclamation from historical texts.',
              readings: [
                { type: 'OER', citation: 'Endangered Languages Project — Revitalization Case Studies & Interactive Map.', url: 'https://www.endangeredlanguages.com/' },
                { type: 'Book', citation: 'Hinton, L., Huss, L. & Roche, G. (eds.). The Routledge Handbook of Language Revitalization.', url: 'https://doi.org/10.25501/soas.00035592' }
              ]
            }
          ],
          project:
            'Research one language revitalization initiative (e.g., Hawaiian, Lushootseed, Cherokee, or Cornish) and write a 2-page case study on its immersion strategies and community goals.'
        },
        resources: [
          { title: 'Endangered Languages Project — Global Vitality & Revitalization Hub', url: 'https://www.endangeredlanguages.com/', type: 'other', note: 'Community-supported portal documenting endangered languages and revitalization efforts', modules: [3] },
          { title: 'Essentials of Linguistics (2nd ed.) — Sociolinguistics & Language Variation', url: 'https://ecampusontario.pressbooks.pub/essentialsoflinguistics2/', type: 'oer', note: 'Open chapters on dialects, linguistic justice, and Indigenous languages', modules: [0, 1, 3] }
        ],
        recommendedBooks: [
          { title: 'Introducing Sociolinguistics', author: 'Miriam Meyerhoff (Routledge)', note: 'Engaging, globally inclusive college sociolinguistics textbook.' },
          { title: 'Because Internet', author: 'Gretchen McCulloch (Riverhead)', note: 'Smart, joyful sociolinguistics of digital communication.' }
        ],
        modules: [
          'Dialects, Accents & Variationist Sociolinguistics',
          'African American English, Code-Switching & Language Ideologies',
          'Language, Gender, Age & Digital Discourse',
          'Language Endangerment & Community-Led Revitalization'
        ]
      },
      {
        id: 'lib_ling_325',
        code: 'LING 325',
        title: 'Writing Systems, Epigraphy & Decipherment',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Bridge linguistics and archaeology by studying how humans invented writing—logographies, syllabaries, abjads, abugidas, and alphabets—and the detective stories behind deciphering Egyptian, Cuneiform, Linear B, and Maya.',
        syllabus: {
          summary:
            'Writing was invented independently only a handful of times (Mesopotamia, Egypt, China, Mesoamerica). This course classifies the world’s script typologies (including Cherokee syllabary and Korean Hangul’s featural genius) and walks through the linguistic logic that cracked the Rosetta Stone, Behistun Rock, Linear B, and Classic Maya glyphs—plus still-undeciphered scripts like Linear A and Indus.',
          academicBasis: 'Modeled on Cambridge Writing Systems, Oxford Epigraphy & Daniels & Bright',
          objectives: [
            'Classify scripts into logographic, syllabic, abjad, abugida, alphabetic, and featural systems.',
            'Explain the rebus principle and phonetic complements in ancient writing origins.',
            'Trace the linguistic methods behind major decipherments (Egyptian, Cuneiform, Linear B, Maya) and why Linear A remains undeciphered.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Origins of Writing & Script Typologies',
              focus:
                'Trace how Sumerian clay accounting tokens evolved via the rebus principle into cuneiform, and compare logographies (Chinese), syllabaries (Japanese kana, Sequoyah’s Cherokee), abjads (Arabic, Hebrew), abugidas (Devanagari), and featural Korean Hangul.',
              readings: [
                { type: 'Book', citation: 'Daniels, P. T. & Bright, W. (eds.). The World’s Writing Systems (Oxford University Press), Part I.', url: 'https://doi.org/10.2143/orb.40.1.505064' },
                { type: 'OER', citation: 'Omniglot — Encyclopedia of Writing Systems & Scripts.', url: 'https://omniglot.com/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Cracking Ancient Near Eastern Scripts: Egyptian & Cuneiform',
              focus:
                'Follow Jean-François Champollion’s bilingual breakthrough on the Rosetta Stone (realizing hieroglyphs were phonetic, not purely symbolic) and Henry Rawlinson’s trilingual Behistun cliff decipherment of cuneiform.',
              readings: [
                { type: 'Book', citation: 'Robinson, A. The Story of Writing: Alphabets, Hieroglyphs & Pictograms (2nd ed.), Ch. 1–4.', url: 'https://doi.org/10.1038/35001131' },
                { type: 'OER', citation: 'British Museum — Cracking the Rosetta Stone & Cuneiform Archives.', url: 'https://www.britishmuseum.org/blog/everything-you-ever-wanted-know-about-rosetta-stone' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Pure Linguistic Detective Work: Linear B & Classic Maya Glyphs',
              focus:
                'Marvel at Michael Ventris and Alice Kober deciphering Mycenaean Linear B without a bilingual key using internal inflectional grids, alongside Yuri Knorozov and Tatiana Proskouriakoff unlocking phonetic Maya hieroglyphs.',
              readings: [
                { type: 'Book', citation: 'Fox, M. The Riddle of the Labyrinth: The Quest to Crack an Ancient Code (Alice Kober & Linear B).', url: 'https://doi.org/10.47315/archives2024.340.131' },
                { type: 'Book', citation: 'Coe, M. D. Breaking the Maya Code (3rd ed., Thames & Hudson).', url: 'https://doi.org/10.1215/9780822394679-004' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Undeciphered Scripts: Linear A, Indus Valley & Rongorongo',
              focus:
                'Investigate why Minoan Linear A, the Indus Valley sign system, Etruscan vocabulary gaps, and Rapa Nui’s Rongorongo continue to resist decipherment—and how computational linguistics is testing new hypotheses.',
              readings: [
                { type: 'Book', citation: 'Robinson, A. Lost Languages: The Enigma of the World’s Undeciphered Scripts.', url: 'https://openlibrary.org/works/OL2990493W' },
                { type: 'Article', citation: 'Rao, R. P. N. et al. (2009). "Entropic Evidence for Linguistic Structure in the Indus Script." Science 324(5931): 1165.', url: 'https://doi.org/10.1126/science.1170391' }
              ]
            }
          ],
          project:
            'Analyze one non-Latin script (e.g., Korean Hangul, Cherokee syllabary, Devanagari, or Egyptian hieroglyphs) and explain how its graphic architecture maps onto spoken phonology.'
        },
        resources: [
          { title: 'Omniglot — Online Encyclopedia of Writing Systems and Languages', url: 'https://omniglot.com/', type: 'other', note: 'Visual charts and histories of hundreds of ancient and living scripts', modules: [0, 3] },
          { title: 'British Museum — Rosetta Stone, Cuneiform & Ancient Scripts', url: 'https://www.britishmuseum.org/blog/everything-you-ever-wanted-know-about-rosetta-stone', type: 'article', note: 'Curatorial stories on Champollion, Rawlinson, and ancient literacy', modules: [1] },
          { title: 'Mesoweb — Classic Maya Epigraphy & Decipherment Resources', url: 'https://www.mesoweb.com/', type: 'oer', note: 'Open scholarly guides to reading Maya phonetic and logographic glyphs', modules: [2] }
        ],
        recommendedBooks: [
          { title: 'The Riddle of the Labyrinth', author: 'Margalit Fox (Ecco)', note: 'Page-turning biography of Alice Kober and the decipherment of Linear B.' },
          { title: 'Breaking the Maya Code', author: 'Michael D. Coe (Thames & Hudson)', note: 'Classic firsthand account of unlocking Maya hieroglyphs.' }
        ],
        modules: [
          'Origins of Writing & Script Typologies',
          'Cracking Ancient Near Eastern Scripts: Egyptian & Cuneiform',
          'Pure Linguistic Detective Work: Linear B & Classic Maya Glyphs',
          'Undeciphered Scripts: Linear A, Indus Valley & Rongorongo'
        ]
      }
    ]
  });
})(window);
