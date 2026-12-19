/* ==========================================================================
   Curio — Psychology Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_psychology',
    title: 'Psychology',
    degreeType: 'Self-Designed B.S.',
    icon: '🧠',
    color: 'indigo',
    inspiredBy: 'Inspired by psychology curricula at Yale, Stanford, UC Berkeley & OpenStax / NOBA',
    description:
      'Explore the science of mind, brain, and behavior—from cognitive psychology, child development, and neurodiversity to research methods, social dynamics, and behavioral neuroscience.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_psyc_101',
        code: 'PSYC 101',
        title: 'Introduction to Psychological Science',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'A rigorous survey of modern psychological science—bridging neuroscience, perception, learning, memory, emotion, development, personality, and social behavior.',
        syllabus: {
          summary:
            'Modeled on Open Yale’s celebrated PSYC 110 (Paul Bloom) and OpenStax Psychology 2e, this foundational course introduces how psychologists test hypotheses about human thought, emotion, and behavior. You will move from biological foundations and perception through conditioning, memory, lifespan development, and clinical/social perspectives.',
          academicBasis: 'Modeled on Open Yale PSYC 110 (Paul Bloom), Stanford PSYCH 1 & OpenStax Psychology 2e',
          objectives: [
            'Distinguish empirical psychological science from folk intuition and pop-psychology myths.',
            'Explain core mechanisms of sensation, perception, classical/operant conditioning, and memory.',
            'Integrate biological, cognitive, developmental, and sociocultural levels of analysis.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Foundations, Research Logic & the Biological Mind',
              focus:
                'Trace psychology’s evolution from Wundt and William James to modern cognitive neuroscience; learn how neurons, neurotransmitters, brain networks, and neuroimaging (fMRI, EEG) underpin conscious experience.',
              readings: [
                { type: 'OER', citation: 'Spielman, R. M. et al. OpenStax Psychology 2e, Ch. 1 & 3 ("Introduction" & "Biopsychology").', url: 'https://openstax.org/details/books/psychology-2e' },
                { type: 'OER', citation: 'Open Yale Courses PSYC 110 (Paul Bloom) — Lectures 1–3 & Transcripts.', url: 'https://oyc.yale.edu/courses' },
                { type: 'Book', citation: 'Bloom, P. Psych: The Story of the Human Mind, Ch. 1–2.', url: 'https://doi.org/10.1177/10398562241291470' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Sensation, Perception, Consciousness & Sleep',
              focus:
                'Discover why perception is active brain construction rather than passive camera recording—examining visual illusions, Gestalt grouping, top-down expectations, circadian rhythms, and sleep’s role in memory consolidation.',
              readings: [
                { type: 'OER', citation: 'OpenStax Psychology 2e, Ch. 4–5 ("States of Consciousness" & "Sensation and Perception").', url: 'https://openstax.org/details/books/psychology-2e' },
                { type: 'OER', citation: 'NOBA Project Open Psychology — "Sensation and Perception" & "States of Consciousness."', url: 'https://nobaproject.com/' },
                { type: 'Book', citation: 'Walker, M. Why We Sleep: Unlocking the Power of Sleep and Dreams, Ch. 1–3.', url: 'https://openlibrary.org/works/OL20168133W' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Learning, Memory, Thinking & Emotion',
              focus:
                'Compare Pavlovian classical conditioning, Skinnerian reinforcement schedules, and Bandura’s observational learning alongside working vs. long-term memory, false-memory reconstruction, and emotion theories.',
              readings: [
                { type: 'OER', citation: 'OpenStax Psychology 2e, Ch. 6–8 ("Learning", "Thinking and Intelligence", & "Memory").', url: 'https://openstax.org/details/books/psychology-2e' },
                { type: 'Article', citation: 'Loftus, E. F. (2005). "Planting misinformation in the human mind: A 30-year investigation of the malleability of memory." Learning & Memory 12(4): 361–366.', url: 'https://doi.org/10.1101/lm.94705' },
                { type: 'Book', citation: 'Kahneman, D. Thinking, Fast and Slow, Part I.', url: 'https://doi.org/10.55277/researchhub.1dcvmvnu.1' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Personality, Social Context, Stress & Well-Being',
              focus:
                'Examine the Big Five (OCEAN) trait model, social influence, stress physiology (HPA axis), resilience, and evidence-based frameworks for human flourishing and psychological health.',
              readings: [
                { type: 'OER', citation: 'OpenStax Psychology 2e, Ch. 11–14 ("Personality", "Social Psychology", & "Stress & Health").', url: 'https://openstax.org/details/books/psychology-2e' },
                { type: 'Article', citation: 'McCrae, R. R. & Costa, P. T. (1997). "Personality trait structure as a human universal." American Psychologist 52(5): 509–516.', url: 'https://doi.org/10.5114/cipp.2020.97314' },
                { type: 'Book', citation: 'Myers, D. G. & DeWall, C. N. Psychology (13th ed.), Ch. 13–14.', url: 'https://doi.org/10.1007/s12124-020-09524-5' }
              ]
            }
          ],
          project:
            'Keep a 5-day "Cognitive & Perceptual Field Log" documenting 5 everyday examples of heuristics, memory bias, or conditioning you observe in yourself or media.'
        },
        resources: [
          { title: 'OpenStax Psychology 2e (Free Peer-Reviewed College Textbook)', url: 'https://openstax.org/details/books/psychology-2e', type: 'oer', note: 'Complete open-access textbook with review questions and diagrams', modules: [0, 1, 2, 3] },
          { title: 'Open Yale Courses PSYC 110: Introduction to Psychology (Prof. Paul Bloom)', url: 'https://oyc.yale.edu/courses', type: 'course', note: '20 full Yale video lectures with transcripts and reading lists', modules: [0, 1, 2, 3] },
          { title: 'NOBA Project — Open-Access Peer-Reviewed Psychology Modules', url: 'https://nobaproject.com/', type: 'oer', note: 'Expert-authored modules by leading psychologists across every subfield', modules: [1, 2, 3] },
          { title: 'Open Yale Courses Psychology Lectures (YouTube)', url: 'https://www.youtube.com/@YaleCourses', type: 'video', note: 'Watch Paul Bloom’s full Introduction to Psychology lecture series', modules: [0, 2] }
        ],
        recommendedBooks: [
          { title: 'Psych: The Story of the Human Mind', author: 'Paul Bloom (Ecco)', note: 'Crisp, witty synthesis based on Yale’s most popular undergraduate course.' },
          { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman (Farrar, Straus and Giroux)', note: 'Landmark exploration of human judgment, heuristics, and decision-making.' }
        ],
        modules: [
          'Foundations, Research Logic & the Biological Mind',
          'Sensation, Perception, Consciousness & Sleep',
          'Learning, Memory, Thinking & Emotion',
          'Personality, Social Context, Stress & Well-Being'
        ]
      },
      {
        id: 'lib_psyc_102',
        code: 'PSYC 102',
        title: 'Research Methods, Statistics & Open Science',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Learn how to design rigorous experiments, distinguish correlation from causation, interpret effect sizes and confidence intervals, and navigate psychology’s open-science replication movement.',
        syllabus: {
          summary:
            'A cornerstone of every B.S. psychology program, this course equips you to read psychological studies with sharp methodological eyes. You will study measurement reliability and validity, experimental vs. correlational designs, descriptive and inferential statistics, research ethics (Belmont Report), and open-science reforms (preregistration, statistical power, and replication).',
          academicBasis: 'Modeled on Stanford PSYCH 10, UC Berkeley PSYCH 101 & Research Methods in Psychology OER',
          objectives: [
            'Differentiate experimental, quasi-experimental, longitudinal, and correlational research designs.',
            'Evaluate construct validity, reliability, confounding variables, and statistical power.',
            'Explain how preregistration and open data address the replication crisis in psychology.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Operational Definitions, Reliability, Validity & Research Ethics',
              focus:
                'Translate abstract constructs (anxiety, empathy, working memory) into measurable variables; evaluate test-retest reliability, construct validity, IRB oversight, informed consent, and the Belmont Report principles.',
              readings: [
                { type: 'OER', citation: 'Price, P. C., Jhangiani, R. S. & Chiang, I.-C. A. Research Methods in Psychology (Open Textbook), Ch. 1–4.', url: 'https://kpu.pressbooks.pub/psychmethods4e/' },
                { type: 'Primary Source', citation: 'National Commission for the Protection of Human Subjects (1979). The Belmont Report.', url: 'https://doi.org/10.1017/cbo9780511550089.028' },
                { type: 'OER', citation: 'NOBA Project — "Research Designs" & "Ethics in Psychological Research."', url: 'https://nobaproject.com/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Experimental Design, Confounds & Correlational Traps',
              focus:
                'Master random assignment, between- vs. within-subjects designs, factorial interactions, placebo/blinding controls, and why third-variable confounds and directionality prevent causal claims from correlations.',
              readings: [
                { type: 'OER', citation: 'Price, P. C. et al. Research Methods in Psychology, Ch. 5–7 ("Experimental" & "Non-Experimental Research").', url: 'https://kpu.pressbooks.pub/psychmethods4e/' },
                { type: 'Book', citation: 'Morling, B. Research Methods in Psychology: Evaluating a World of Information (4th ed.), Ch. 8–10.', url: 'https://doi.org/10.31234/osf.io/qxwb7' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Statistical Reasoning: Effect Sizes, Confidence Intervals & p-Values',
              focus:
                'Move beyond rote formulas to intuitive statistical literacy—understanding sampling distributions, Type I/II errors, statistical power, Cohen’s d effect sizes, and why p < 0.05 alone never proves practical importance.',
              readings: [
                { type: 'OER', citation: 'Navarro, D. Learning Statistics with R / Jamovi (Free Open Textbook), Ch. 5 & 11.', url: 'https://learningstatisticswithr.com/' },
                { type: 'Article', citation: 'Cumming, G. (2014). "The New Statistics: Why and How." Psychological Science 25(1): 7–29.', url: 'https://doi.org/10.1177/0956797613504966' },
                { type: 'Article', citation: 'Wasserstein, R. L. & Lazar, N. A. (2016). "The ASA Statement on p-Values: Context, Process, and Purpose." The American Statistician 70(2): 129–133.', url: 'https://doi.org/10.3410/f.726196469.793515455' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'The Replication Crisis, WEIRD Samples & Open Science',
              focus:
                'Examine the 2015 Open Science Collaboration replication project, p-hacking, publication bias, Henrich et al.’s critique of WEIRD (Western, Educated, Industrialized, Rich, Democratic) samples, and preregistered reports.',
              readings: [
                { type: 'Article', citation: 'Open Science Collaboration (2015). "Estimating the reproducibility of psychological science." Science 349(6251): aac4716.', url: 'https://doi.org/10.1080/01973533.2017.1421953' },
                { type: 'Article', citation: 'Henrich, J., Heine, S. J. & Norenzayan, A. (2010). "The weirdest people in the world?" Behavioral and Brain Sciences 33(2–3): 61–83.', url: 'https://doi.org/10.31219/osf.io/ufjya' },
                { type: 'Article', citation: 'Nosek, B. A. et al. (2018). "The preregistration revolution." PNAS 115(11): 2600–2606.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5856500/' }
              ]
            }
          ],
          project:
            'Critique one pop-science psychology news headline by reading the original peer-reviewed paper and auditing its sample size, design, confounds, and effect size.'
        },
        resources: [
          { title: 'Research Methods in Psychology (Jhangiani, Chiang, Cuttler & Leighton — OER)', url: 'https://kpu.pressbooks.pub/psychmethods4e/', type: 'oer', note: 'Complete open-access college methods textbook', modules: [0, 1, 2, 3] },
          { title: 'Learning Statistics with R / Jamovi (Danielle Navarro — Open Textbook)', url: 'https://learningstatisticswithr.com/', type: 'oer', note: 'Witty, crystal-clear open-access statistics guide for psychology students', modules: [2] },
          { title: 'Center for Open Science (OSF) — Preregistration & Open Data Guides', url: 'https://www.cos.io/', type: 'article', note: 'Explore how modern psychologists improve rigor and transparency', modules: [3] }
        ],
        recommendedBooks: [
          { title: 'Research Methods in Psychology: Evaluating a World of Information', author: 'Beth Morling (W. W. Norton)', note: 'Beloved undergraduate methods text focused on real-world critical thinking.' },
          { title: 'The Seven Deadly Sins of Psychology: A Manifesto for Reforming the Culture of Scientific Practice', author: 'Chris Chambers (Princeton University Press)', note: 'Riveting inside account of open-science reform.' }
        ],
        modules: [
          'Operational Definitions, Reliability, Validity & Research Ethics',
          'Experimental Design, Confounds & Correlational Traps',
          'Statistical Reasoning: Effect Sizes, Confidence Intervals & p-Values',
          'The Replication Crisis, WEIRD Samples & Open Science'
        ]
      },
      {
        id: 'lib_psyc_201',
        code: 'PSYC 201',
        title: 'Cognitive Psychology: Memory, Attention & Decision Making',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Investigate how the human mind filters information, holds thoughts in working memory, retrieves autobiographical memories, solves problems, and makes decisions under uncertainty.',
        syllabus: {
          summary:
            'Modeled on MIT 9.00 / Stanford Cognitive Psychology, this core course examines the architecture of human information processing. You will study selective attention and inattentional blindness, Baddeley’s working memory model, semantic networks, metacognition, and dual-process models of judgment and creative problem solving.',
          academicBasis: 'Modeled on Stanford PSYCH 45, MIT Brain & Cognitive Sciences & NOBA Cognitive Modules',
          objectives: [
            'Explain selective attention bottlenecks, change blindness, and executive control networks.',
            'Distinguish sensory, working, episodic, semantic, and procedural memory systems.',
            'Apply evidence-based cognitive learning principles (spaced repetition, retrieval practice) and analyze judgment heuristics.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Attention, Cognitive Load & Executive Control',
              focus:
                'Study Broadbent’s filter theory, Treisman’s attenuation model, Simons & Chabris’s inattentional blindness, multitasking costs, and prefrontal executive control networks.',
              readings: [
                { type: 'OER', citation: 'NOBA Project — "Attention" & "Failures of Awareness."', url: 'https://nobaproject.com/' },
                { type: 'Article', citation: 'Simons, D. J. & Chabris, C. F. (1999). "Gorillas in our midst: Sustained inattentional blindness for dynamic events." Perception 28(9): 1059–1074.', url: 'https://doi.org/10.1068/p2952' },
                { type: 'Book', citation: 'Goldstein, E. B. Cognitive Psychology: Connecting Mind, Research, and Everyday Experience (5th ed.), Ch. 4.', url: 'https://doi.org/10.29070/ny49e396' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Working Memory, Long-Term Consolidation & Retrieval',
              focus:
                'Explore Baddeley & Hitch’s working memory model (phonological loop, visuospatial sketchpad, central executive), levels of processing, hippocampal consolidation, and why active retrieval beats re-reading.',
              readings: [
                { type: 'Article', citation: 'Baddeley, A. (2000). "The episodic buffer: a new component of working memory?" Trends in Cognitive Sciences 4(11): 417–423.', url: 'https://doi.org/10.1016/s1364-6613(00)01538-2' },
                { type: 'Article', citation: 'Roediger, H. L. & Karpicke, J. D. (2006). "Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention." Psychological Science 17(3): 249–255.', url: 'https://doi.org/10.1111/j.1467-9280.2006.01693.x' },
                { type: 'OER', citation: 'NOBA Project — "Memory (Encoding, Storage, Retrieval)."', url: 'https://nobaproject.com/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Concepts, Categorization, Mental Imagery & Language',
              focus:
                'Analyze prototype and exemplar theories of categorization (Eleanor Rosch), spreading-activation semantic networks, embodied cognition, and how language interacts with thought.',
              readings: [
                { type: 'Article', citation: 'Rosch, E. (1975). "Cognitive representations of semantic categories." Journal of Experimental Psychology: General 104(3): 192–233.', url: 'https://doi.org/10.1037/0096-3445.104.3.192' },
                { type: 'Book', citation: 'Goldstein, E. B. Cognitive Psychology, Ch. 9–11 ("Conceptual Knowledge" & "Language").', url: 'https://doi.org/10.1111/j.1756-8765.2010.01103.x' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Judgment, Heuristics, Problem Solving & Expertise',
              focus:
                'Compare Tversky & Kahneman’s heuristics-and-biases tradition (availability, representativeness, framing) with Gigerenzer’s ecological rationality, insight problem solving, and deliberate practice in expertise.',
              readings: [
                { type: 'Article', citation: 'Tversky, A. & Kahneman, D. (1974). "Judgment under Uncertainty: Heuristics and Biases." Science 185(4157): 1124–1131.', url: 'https://openlibrary.org/works/OL12970183W' },
                { type: 'Article', citation: 'Gigerenzer, G. & Gaissmaier, W. (2011). "Heuristic Decision Making." Annual Review of Psychology 62: 451–482.', url: 'https://doi.org/10.1093/acprof:oso/9780199390076.003.0007' },
                { type: 'Book', citation: 'Brown, P. C., Roediger, H. L. & McDaniel, M. A. Make It Stick: The Science of Successful Learning.', url: 'https://doi.org/10.2307/j.ctt6wprs3' }
              ]
            }
          ],
          project:
            'Design a 1-page personal "Evidence-Based Study Protocol" applying spaced repetition, interleaving, and retrieval practice to one of your own Curio learning paths.'
        },
        resources: [
          { title: 'NOBA Project — Cognitive Psychology Open Modules', url: 'https://nobaproject.com/', type: 'oer', note: 'Peer-reviewed open chapters on attention, memory, judgment, and language', modules: [0, 1, 2, 3] },
          { title: 'MIT OCW — Brain and Cognitive Sciences Open Courses', url: 'https://ocw.mit.edu/search/?d=Brain%20and%20Cognitive%20Sciences', type: 'course', note: 'MIT syllabi and lectures on cognition, memory, and perception', modules: [0, 1, 2] },
          { title: 'Learning Scientists — Cognitive Psychology of Effective Study', url: 'https://www.learningscientists.org/', type: 'article', note: 'Accessible cognitive scientists explaining retrieval practice and spacing', modules: [1, 3] }
        ],
        recommendedBooks: [
          { title: 'Cognitive Psychology: Connecting Mind, Research, and Everyday Experience', author: 'E. Bruce Goldstein (Cengage)', note: 'Clear, engaging standard undergraduate cognitive psychology textbook.' },
          { title: 'Make It Stick: The Science of Successful Learning', author: 'Peter C. Brown, Henry L. Roediger III & Mark A. McDaniel (Harvard University Press)', note: 'Direct application of cognitive memory science to lifelong learning.' }
        ],
        modules: [
          'Attention, Cognitive Load & Executive Control',
          'Working Memory, Long-Term Consolidation & Retrieval',
          'Concepts, Categorization, Mental Imagery & Language',
          'Judgment, Heuristics, Problem Solving & Expertise'
        ]
      },
      {
        id: 'lib_psyc_210',
        code: 'PSYC 210',
        title: 'Child & Adolescent Development',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Trace human psychological growth from infancy through adolescence—examining brain plasticity, attachment, Piaget & Vygotsky, language acquisition, theory of mind, play, and adolescent identity.',
        syllabus: {
          summary:
            'Modeled on Stanford’s Developmental Psychology and UC Berkeley’s Child Development courses, this core class investigates how biological maturation and rich social environments jointly build a human mind. You will study sensitive periods of brain development, Bowlby & Ainsworth’s attachment theory, cognitive milestones (Piaget, Vygotsky, executive function), language emergence, and adolescent prefrontal remodeling.',
          academicBasis: 'Modeled on Stanford PSYCH 60, UC Berkeley PSYCH 140 & OpenStax / NOBA Developmental Psychology',
          objectives: [
            'Compare classic and modern developmental frameworks: Piaget’s stages, Vygotsky’s sociocultural scaffolding, and dynamic systems theory.',
            'Explain infant attachment patterns, caregiver co-regulation, and how early adversity and protective factors shape trajectories.',
            'Trace language acquisition, Theory of Mind, executive function growth, and adolescent neurodevelopmental remodeling.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Infancy, Early Brain Plasticity & Attachment Theory',
              focus:
                'Examine synaptogenesis, experience-expectant vs. experience-dependent plasticity, infant temperament, and Bowlby & Ainsworth’s attachment research (Strange Situation) alongside cross-cultural caregiving practices.',
              readings: [
                { type: 'OER', citation: 'NOBA Project — "Attachment Through the Life Course" & "Cognitive Development in Childhood."', url: 'https://nobaproject.com/' },
                { type: 'Article', citation: 'Ainsworth, M. D. S. (1979). "Infant–Mother Attachment." American Psychologist 34(10): 932–937.', url: 'https://doi.org/10.1037/0003-066x.34.10.932' },
                { type: 'OER', citation: 'Harvard Center on the Developing Child — Serve & Return and Brain Architecture Briefs.', url: 'https://developingchild.harvard.edu/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Cognitive Development: Piaget, Vygotsky & Executive Function',
              focus:
                'Contrast Jean Piaget’s constructivist stages (object permanence, conservation) with Lev Vygotsky’s Zone of Proximal Development and cultural scaffolding, plus modern research on core knowledge and executive function.',
              readings: [
                { type: 'OER', citation: 'Lally, M. & Valentine-French, S. Lifespan Development: A Psychological Perspective (OER), Ch. 3–5.', url: 'https://open.umn.edu/opentextbooks/textbooks/lifespan-development-a-psychological-perspective' },
                { type: 'Article', citation: 'Diamond, A. (2013). "Executive Functions." Annual Review of Psychology 64: 135–168.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4084861/' },
                { type: 'Book', citation: 'Gopnik, A., Meltzoff, A. N. & Kuhl, P. K. The Scientist in the Crib: What Early Learning Tells Us About the Mind.', url: 'https://doi.org/10.1093/oso/9780198524465.003.0003' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Language Acquisition, Theory of Mind & the Role of Play',
              focus:
                'Follow how infants segment speech statistically, transition from babbling to syntax, develop Theory of Mind (false-belief understanding), and build emotional self-regulation and empathy through imaginative social play.',
              readings: [
                { type: 'Article', citation: 'Saffran, J. R., Aslin, R. N. & Newport, E. L. (1996). "Statistical Learning by 8-Month-Old Infants." Science 274(5294): 1926–1928.', url: 'https://doi.org/10.1126/science.274.5294.1926' },
                { type: 'Article', citation: 'Wellman, H. M., Cross, D. & Watson, J. (2001). "Meta-Analysis of Theory-of-Mind Development: The Truth About False Belief." Child Development 72(3): 655–684.', url: 'https://doi.org/10.1111/1467-8624.00304' },
                { type: 'Book', citation: 'Siegler, R. S., Saffran, J. R., Eisenberg, N. & Gershoff, E. How Children Develop (6th ed.), Ch. 6 & 8.', url: 'https://doi.org/10.31579/2637-8892/157' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Adolescent Brain Remodeling, Identity & Peer Worlds',
              focus:
                'Reframe adolescence not as a deficit, but as a sensitive window for social learning and exploration—studying synaptic pruning, myelination, limbic-prefrontal balance, identity formation (Erikson), and digital peer environments.',
              readings: [
                { type: 'Article', citation: 'Blakemore, S.-J. & Mills, K. L. (2014). "Is Adolescence a Sensitive Period for Sociocultural Processing?" Annual Review of Psychology 65: 187–207.', url: 'https://doi.org/10.1146/annurev-psych-010213-115202' },
                { type: 'Article', citation: 'Steinberg, L. (2008). "A social neuroscience perspective on adolescent risk-taking." Developmental Review 28(1): 78–106.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2396566/' },
                { type: 'Book', citation: 'Blakemore, S.-J. Inventing Ourselves: The Secret Life of the Teenage Brain.', url: 'https://doi.org/10.1126/science.aat9678' }
              ]
            }
          ],
          project:
            'Design a 2-page "Developmentally Informed Guide" for a chosen age group (toddler, elementary, or teen) connecting brain/cognitive science to supportive play, learning, or communication.'
        },
        resources: [
          { title: 'Lifespan Development: A Psychological Perspective (Lally & Valentine-French — OER)', url: 'https://open.umn.edu/opentextbooks/textbooks/lifespan-development-a-psychological-perspective', type: 'oer', note: 'Free peer-reviewed college developmental psychology textbook', modules: [0, 1, 2, 3] },
          { title: 'Harvard Center on the Developing Child — Science Briefs & Videos', url: 'https://developingchild.harvard.edu/', type: 'article', note: 'World-class translational science on early brain architecture and executive function', modules: [0, 1] },
          { title: 'NOBA Project — Developmental Psychology Open Modules', url: 'https://nobaproject.com/', type: 'oer', note: 'Expert chapters on attachment, cognitive growth, and adolescence', modules: [0, 2, 3] },
          { title: 'MIT OCW / Yale — Developmental Psychology & Infant Cognition Talks (YouTube)', url: 'https://www.youtube.com/@YaleCourses', type: 'video', note: 'Lectures on child language, morality, and developmental milestones', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'How Children Develop', author: 'Robert S. Siegler, Jenny R. Saffran, Nancy Eisenberg & Elizabeth Gershoff (Worth)', note: 'Gold-standard university child development textbook.' },
          { title: 'The Scientist in the Crib', author: 'Alison Gopnik, Andrew N. Meltzoff & Patricia K. Kuhl (Morrow)', note: 'Delightful synthesis of infant cognition and early learning research.' },
          { title: 'Inventing Ourselves: The Secret Life of the Teenage Brain', author: 'Sarah-Jayne Blakemore (PublicAffairs)', note: 'Acclaimed neuroscience of adolescent social development.' }
        ],
        modules: [
          'Infancy, Early Brain Plasticity & Attachment Theory',
          'Cognitive Development: Piaget, Vygotsky & Executive Function',
          'Language Acquisition, Theory of Mind & the Role of Play',
          'Adolescent Brain Remodeling, Identity & Peer Worlds'
        ]
      },
      {
        id: 'lib_psyc_401',
        code: 'PSYC 401',
        title: 'Senior Capstone: Literature Review & Research Proposal',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize psychological theory and methodology by authoring an APA-style systematic literature review and preregistered-style study proposal on a topic of your choice.',
        syllabus: {
          summary:
            'Modeled on senior psychology honors theses, this capstone guides you through formulating an empirical question, synthesizing peer-reviewed literature via PubMed/Google Scholar, designing an ethically sound study with clear hypotheses and power considerations, and presenting a polished research proposal.',
          academicBasis: 'Modeled on Undergraduate Psychology Senior Honors Seminars & OSF Preregistration Templates',
          objectives: [
            'Conduct a structured literature search and synthesize conflicting empirical findings.',
            'Design a rigorous, ethical empirical study (experimental, longitudinal, or qualitative/mixed-methods).',
            'Communicate hypotheses, methods, and limitations in clear academic prose.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Research Question Formulation & Systematic Literature Search',
              focus:
                'Narrow a compelling question in cognition, child development, neurodiversity, or social psychology; assemble 10–15 peer-reviewed articles and map consensus vs. open debates.',
              readings: [
                { type: 'OER', citation: 'Price, P. C. et al. Research Methods in Psychology, Ch. 2 & 11 ("Reviewing the Literature" & "Presenting Your Research").', url: 'https://kpu.pressbooks.pub/psychmethods4e/' },
                { type: 'Article', citation: 'Baumeister, R. F. & Leary, M. R. (1997). "Writing Narrative Literature Reviews." Review of General Psychology 1(3): 311–320.', url: 'https://doi.org/10.1179/2047480615z.000000000329' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Methodology, Measurement & Preregistration Plan',
              focus:
                'Specify participants, validated scales or behavioral tasks, control conditions, ethical safeguards, and your planned statistical or thematic analysis before "collecting" data.',
              readings: [
                { type: 'OER', citation: 'Center for Open Science (OSF) — Preregistration Template & Method Checklist.', url: 'https://www.cos.io/' },
                { type: 'Book', citation: 'American Psychological Association. Publication Manual of the APA (7th ed.) — Methods & Reporting Standards.', url: 'https://apastyle.apa.org/products/publication-manual-7th-edition' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Drafting the Capstone Paper & Translating Findings',
              focus:
                'Complete a 5–8 page literature synthesis and study proposal alongside a 1-page accessible summary explaining why the question matters in everyday life.',
              readings: [
                { type: 'OER', citation: 'Purdue OWL — APA 7th Edition Formatting & Academic Style Guide.', url: 'https://owl.purdue.edu/owl/research_and_citation/apa_style/' },
                { type: 'Book', citation: 'Silvia, P. J. How to Write a Lot: A Practical Guide to Productive Academic Writing (2nd ed.).', url: 'https://doi.org/10.1037/0000109-000' }
              ]
            }
          ],
          project:
            'Complete a 5–8 page APA-style Literature Review & Preregistered Study Proposal on your chosen topic in psychology.'
        },
        resources: [
          { title: 'PubMed Central (PMC) — Free Full-Text Peer-Reviewed Psychology Archive', url: 'https://pmc.ncbi.nlm.nih.gov/', type: 'journal', note: 'Search open-access empirical studies and meta-analyses', modules: [0, 1] },
          { title: 'Purdue OWL — APA 7th Edition Style & Citation Guide', url: 'https://owl.purdue.edu/owl/research_and_citation/apa_style/', type: 'article', note: 'Authoritative guide for formatting psychology papers and references', modules: [2] },
          { title: 'Center for Open Science (OSF) — Preregistration Templates', url: 'https://www.cos.io/', type: 'other', note: 'Model templates for structuring transparent research proposals', modules: [1] }
        ],
        recommendedBooks: [
          { title: 'Publication Manual of the American Psychological Association (7th ed.)', author: 'APA', note: 'Standard reference for psychological writing and bias-free language.' }
        ],
        modules: [
          'Research Question Formulation & Systematic Literature Search',
          'Methodology, Measurement & Preregistration Plan',
          'Drafting the Capstone Paper & Translating Findings'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_psyc_305',
        code: 'PSYC 305',
        title: 'Neurodiversity: Autism, ADHD & Cognitive Variation',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Examine the science and lived experience of neurodiversity—contrasting deficit-only medical models with the neurodiversity paradigm across autism, ADHD, dyslexia, sensory processing, and executive functioning.',
        syllabus: {
          summary:
            'Inspired by Stanford’s Neurodiversity Project and contemporary participatory autism/ADHD research, this course explores natural variation in human neurology. You will study the origins of the neurodiversity paradigm, Damian Milton’s Double Empathy Problem, sensory processing and monotropism, ADHD executive-function dynamics, masking/burnout, and how neuro-affirming design benefits schools, workplaces, and healthcare.',
          academicBasis: 'Inspired by Stanford Neurodiversity Project, UCL Centre for Research in Autism & Participatory Science',
          objectives: [
            'Contrast the traditional medical/pathology paradigm with the neurodiversity paradigm and social model of disability.',
            'Explain key contemporary theories including monotropism, predictive processing, executive-function variability, and the Double Empathy Problem.',
            'Evaluate strengths-based, participatory research and universal-design accommodations for neurodivergent learners and adults.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Foundations of the Neurodiversity Paradigm & History',
              focus:
                'Trace the coining and evolution of "neurodiversity" (Judy Singer, Kassiane Asasumasu, Nick Walker), distinguish neurodiversity (a biological fact of humanity) from the neurodiversity movement, and examine shifting diagnostic histories.',
              readings: [
                { type: 'Article', citation: 'Pellicano, E. & den Houting, J. (2022). "Annual Research Review: Shifting from ‘normal science’ to neurodiversity in autism science." Journal of Child Psychology and Psychiatry 63(4): 381–396.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9298391/' },
                { type: 'Article', citation: 'Dwyer, P. (2022). "The Neurodiversity Approach(es): What Are They and What Do They Mean for Researchers?" Human Development 66(2): 73–92.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9261839/' },
                { type: 'Book', citation: 'Walker, N. Neuroqueer Heresies: Notes on the Neurodiversity Paradigm, Autistic Empowerment, and Postnormal Possibilities.', url: 'https://doi.org/10.1080/02604027.2022.2094194' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Autism Science: Monotropism, Sensory Processing & Double Empathy',
              focus:
                'Move beyond outdated "lack of empathy" tropes to examine Damian Milton’s Double Empathy Problem (bidirectional communication mismatch), Dinah Murray’s monotropism (deep focused attention), sensory hypersensitivity/hyposensitivity, and late diagnosis in women and marginalized groups.',
              readings: [
                { type: 'Article', citation: 'Milton, D. E. M. (2012). "On the ontological status of autism: the ‘double empathy problem’." Disability & Society 27(6): 883–887.', url: 'https://doi.org/10.4324/9781003189978-6' },
                { type: 'Article', citation: 'Crompton, C. J. et al. (2020). "Autistic peer-to-peer information transfer is highly effective." Autism 24(7): 1704–1712.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7545656/' },
                { type: 'Article', citation: 'Murray, D., Lesser, M. & Lawson, W. (2005). "Attention, monotropism and the diagnostic criteria for autism." Autism 9(2): 139–156.', url: 'https://doi.org/10.1177/27546330241237883' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'ADHD, Dyslexia, Executive Functioning & Interest-Based Attention',
              focus:
                'Explore ADHD not as an absence of attention but as variable attention regulation, time blindness, dopaminergic reward sensitivity, and working-memory load—alongside phonological and visuospatial strengths in dyslexia and dyspraxia.',
              readings: [
                { type: 'Article', citation: 'Faraone, S. V. et al. (2021). "The World Federation of ADHD International Consensus Statement: 208 Evidence-based conclusions about the disorder." Neuroscience & Biobehavioral Reviews 128: 789–818.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8328933/' },
                { type: 'Article', citation: 'Sedgwick, J. A., Merwood, A. & Asherson, P. (2019). "The positive aspects of attention deficit hyperactivity disorder: a qualitative investigation of successful adults with ADHD." ADHD Attention Deficit and Hyperactivity Disorders 11: 241–253.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6697582/' },
                { type: 'Book', citation: 'Barkley, R. A. Taking Charge of Adult ADHD (2nd ed.), Ch. 1–3.', url: 'https://doi.org/10.1521/adhd.2009.17.1.1' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Camouflaging, Burnout, Universal Design & Neuro-Affirming Practice',
              focus:
                'Investigate the mental-health toll of social camouflaging ("masking") and autistic burnout, and evaluate how Universal Design for Learning (UDL), sensory-friendly environments, and participatory co-research improve outcomes for everyone.',
              readings: [
                { type: 'Article', citation: 'Hull, L. et al. (2017). "‘Putting on My Best Normal’: Social Camouflaging in Adults with Autism Spectrum Conditions." Journal of Autism and Developmental Disorders 47: 2519–2534.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5509825/' },
                { type: 'Article', citation: 'Raymaker, D. M. et al. (2020). "‘Having All of Your Internal Resources Exhausted Beyond Measure and Being Left with No Clean-Up Crew’: Defining Autistic Burnout." Autism in Adulthood 2(2): 132–143.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7313636/' },
                { type: 'OER', citation: 'Stanford Neurodiversity Project — Strengths-Based Model & Universal Design Resources.', url: 'https://med.stanford.edu/neurodiversity.html' }
              ]
            }
          ],
          project:
            'Audit one everyday environment (a classroom, museum, library, or workplace) through a neurodiversity lens and propose 5 low-cost Universal Design improvements.'
        },
        resources: [
          { title: 'Stanford Neurodiversity Project — Research & Strengths-Based Resources', url: 'https://med.stanford.edu/neurodiversity.html', type: 'article', note: 'Stanford’s hub for neurodiversity research, education, and workplace design', modules: [0, 3] },
          { title: 'PubMed Central (PMC) — Open-Access Neurodiversity, Autism & ADHD Papers', url: 'https://pmc.ncbi.nlm.nih.gov/', type: 'journal', note: 'Direct access to open-access papers by Pellicano, Dwyer, Crompton, Hull & Raymaker', modules: [0, 1, 2, 3] },
          { title: 'CAST — Universal Design for Learning (UDL) Guidelines', url: 'https://udlguidelines.cast.org/', type: 'oer', note: 'Research-backed framework for designing flexible, neuro-inclusive learning spaces', modules: [3] },
          { title: 'Ayush | Stanford Neurodiversity Summit 2026 | Sense Kaleidoscopes (Sense Kaleidoscopes - Supported by Ayathi Trust)', url: 'https://www.youtube.com/watch?v=M6mcSoVSIEA', type: 'video', note: 'Keynotes from neurodivergent scholars, clinicians, and advocates', modules: [0, 1, 3] }
        ],
        recommendedBooks: [
          { title: 'NeuroTribes: The Legacy of Autism and the Future of Neurodiversity', author: 'Steve Silberman (Avery)', note: 'Sweeping, deeply researched history of autism and the neurodiversity movement.' },
          { title: 'Unmasking Autism: Discovering the New Faces of Neurodiversity', author: 'Devon Price (Harmony)', note: 'Accessible synthesis of masking, late diagnosis, and neuro-affirming psychology.' }
        ],
        modules: [
          'Foundations of the Neurodiversity Paradigm & History',
          'Autism Science: Monotropism, Sensory Processing & Double Empathy',
          'ADHD, Dyslexia, Executive Functioning & Interest-Based Attention',
          'Camouflaging, Burnout, Universal Design & Neuro-Affirming Practice'
        ]
      },
      {
        id: 'lib_psyc_315',
        code: 'PSYC 315',
        title: 'Social Psychology: Conformity, Empathy & Group Dynamics',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Discover how invisible social situations shape human behavior—examining attribution bias, cognitive dissonance, conformity, prejudice reduction, altruism, and collective action.',
        syllabus: {
          summary:
            'Modeled on Stanford’s Social Psychology and Wesleyan’s Social Psychology Network, this course examines how thoughts, feelings, and actions are shaped by the real or imagined presence of others. We critically revisit classic studies (Asch, Milgram, Festinger) alongside modern research on implicit bias, intergroup contact, moral psychology, and prosocial empathy.',
          academicBasis: 'Modeled on Stanford PSYCH 70, UC Berkeley Social Psychology & NOBA Social Modules',
          objectives: [
            'Explain attribution biases, cognitive dissonance, and how attitudes and behaviors mutually reshape each other.',
            'Critically evaluate classic conformity and obedience studies in light of modern archival and replication findings.',
            'Apply evidence-based strategies for reducing intergroup prejudice and fostering prosocial cooperation.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Social Cognition, Attribution & Cognitive Dissonance',
              focus:
                'Study the fundamental attribution error, actor-observer asymmetry, Festinger’s cognitive dissonance theory, and how self-justification shapes beliefs and moral reasoning.',
              readings: [
                { type: 'OER', citation: 'NOBA Project — "Social Cognition and Attitudes" & "Persuasion."', url: 'https://nobaproject.com/' },
                { type: 'Book', citation: 'Aronson, E. & Aronson, J. The Social Animal (12th ed.), Ch. 4 ("Self-Justification").', url: 'https://doi.org/10.2307/2062049' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Conformity, Social Norms & Rethinking Classic Obedience Studies',
              focus:
                'Compare informational vs. normative social influence (Asch), revisit Milgram’s obedience experiments and the Stanford Prison Experiment through modern historical critiques, and explore healthy dissent.',
              readings: [
                { type: 'Article', citation: 'Le Texier, T. (2019). "Debunking the Stanford Prison Experiment." American Psychologist 74(7): 823–839.', url: 'https://doi.org/10.1037/amp0000401' },
                { type: 'Article', citation: 'Haslam, S. A. & Reicher, S. D. (2012). "Contesting the ‘Nature’ of Conformity: What Milgram and Zimbardo’s Studies Really Show." PLOS Biology 10(11): e1001426.', url: 'https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1001426' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Social Identity, Stereotypes & Intergroup Contact Theory',
              focus:
                'Examine Tajfel’s minimal group paradigm, stereotype threat, Pettigrew & Tropp’s meta-analysis of Allport’s intergroup contact hypothesis, and how cooperative goals bridge group divides.',
              readings: [
                { type: 'Article', citation: 'Pettigrew, T. F. & Tropp, L. R. (2006). "A meta-analytic test of intergroup contact theory." Journal of Personality and Social Psychology 90(5): 751–783.', url: 'https://doi.org/10.1111/j.1751-9004.2009.00230.x' },
                { type: 'OER', citation: 'NOBA Project — "Prejudice, Discrimination, and Stereotyping."', url: 'https://nobaproject.com/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Empathy, Altruism, Close Relationships & Cooperation',
              focus:
                'Investigate Batson’s empathy-altruism hypothesis, bystander intervention dynamics, prosocial norms, and how trust and belonging sustain thriving communities.',
              readings: [
                { type: 'OER', citation: 'NOBA Project — "Helping and Prosocial Behavior" & "Love, Friendship, and Social Support."', url: 'https://nobaproject.com/' },
                { type: 'Book', citation: 'Zaki, J. The War for Kindness: Building Empathy in a Fractured World.', url: 'https://doi.org/10.29173/cjfy29415' }
              ]
            }
          ],
          project:
            'Analyze one real-world public health or sustainability campaign (e.g., recycling or seatbelt norms) through social-norm and persuasion theory.'
        },
        resources: [
          { title: 'NOBA Project — Social Psychology Open Textbook Modules', url: 'https://nobaproject.com/', type: 'oer', note: 'Comprehensive peer-reviewed modules on attitudes, conformity, prejudice, and altruism', modules: [0, 1, 2, 3] },
          { title: 'PLOS Biology / PMC — Modern Reappraisals of Classic Social Psychology', url: 'https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.1001426', type: 'journal', note: 'Open-access scholarly critiques of Milgram and Zimbardo', modules: [1] }
        ],
        recommendedBooks: [
          { title: 'The Social Animal', author: 'Elliot Aronson & Joshua Aronson (Worth Publishers)', note: 'Classic, deeply engaging introduction to social psychology.' },
          { title: 'The War for Kindness', author: 'Jamil Zaki (Crown)', note: 'Stanford psychologist’s accessible synthesis of empathy science.' }
        ],
        modules: [
          'Social Cognition, Attribution & Cognitive Dissonance',
          'Conformity, Social Norms & Rethinking Classic Obedience Studies',
          'Social Identity, Stereotypes & Intergroup Contact Theory',
          'Empathy, Altruism, Close Relationships & Cooperation'
        ]
      },
      {
        id: 'lib_psyc_325',
        code: 'PSYC 325',
        title: 'Behavioral Neuroscience & the Brain',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Connect mind to biology—studying neurons, action potentials, synaptic plasticity, cortical networks, reward pathways, stress neurobiology, and modern neuroimaging.',
        syllabus: {
          summary:
            'Modeled on MIT 9.01 and OpenStax Introduction to Behavioral Neuroscience, this elective bridges cellular neurobiology with complex human behavior. You will explore electrical/chemical neural signaling, sensory-motor systems, hippocampal learning and long-term potentiation (LTP), dopaminergic motivation circuits, and the neurobiology of stress and resilience.',
          academicBasis: 'Modeled on MIT 9.01 (Introduction to Neuroscience) & OpenStax Behavioral Neuroscience',
          objectives: [
            'Explain action potentials, synaptic transmission, and major neurotransmitter systems (glutamate, GABA, dopamine, serotonin).',
            'Map core brain regions and large-scale networks (Default Mode, Salience, Central Executive).',
            'Connect cellular synaptic plasticity (LTP) to learning, memory, reward, and stress regulation.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Neurons, Glia, Action Potentials & Synaptic Signaling',
              focus:
                'Trace ion channels, resting vs. action potentials, neurotransmitter release, receptor agonism/antagonism, and the vital roles of astrocytes, microglia, and oligodendrocyte myelin.',
              readings: [
                { type: 'OER', citation: 'OpenStax Introduction to Behavioral Neuroscience (Free Textbook), Ch. 1–3.', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience' },
                { type: 'Book', citation: 'Bear, M. F., Connors, B. W. & Paradiso, M. A. Neuroscience: Exploring the Brain (4th ed.), Ch. 3–5.', url: 'https://doi.org/10.1177/0011392113476464' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Functional Neuroanatomy & Large-Scale Brain Networks',
              focus:
                'Move beyond simplistic "left brain/right brain" myths to understand cortical lobes, subcortical nuclei (hippocampus, amygdala, basal ganglia), and resting-state functional networks (DMN, Salience, Frontoparietal).',
              readings: [
                { type: 'OER', citation: 'OpenStax Introduction to Behavioral Neuroscience, Ch. 4 & 15.', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience' },
                { type: 'Article', citation: 'Menon, V. (2011). "Large-scale brain networks and psychopathology: a unifying triple network model." Trends in Cognitive Sciences 15(10): 483–506.', url: 'https://doi.org/10.1038/s41467-018-05317-y' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Neuroplasticity, Learning & Hippocampal Memory Circuits',
              focus:
                'Examine Hebbian learning ("neurons that fire together wire together"), NMDA-receptor long-term potentiation (LTP), patient H.M., and how spatial place cells and grid cells build cognitive maps.',
              readings: [
                { type: 'OER', citation: 'OpenStax Introduction to Behavioral Neuroscience, Ch. 18 ("Learning and Memory").', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience' },
                { type: 'Article', citation: 'Scoville, W. B. & Milner, B. (1957). "Loss of Recent Memory After Bilateral Hippocampal Lesions." Journal of Neurology, Neurosurgery & Psychiatry 20(1): 11–21.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC497229/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Motivation, Dopamine, Stress Physiology & Emotion',
              focus:
                'Understand dopamine as a reward-prediction-error signal rather than mere "pleasure," alongside amygdala threat circuits, HPA-axis cortisol dynamics, and neurobiological mechanisms of stress recovery.',
              readings: [
                { type: 'Article', citation: 'Schultz, W. (2016). "Dopamine reward prediction error coding." Dialogues in Clinical Neuroscience 18(1): 23–32.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767/' },
                { type: 'Book', citation: 'Sapolsky, R. M. Behave: The Biology of Humans at Our Best and Worst, Ch. 2–4.', url: 'https://doi.org/10.7202/1070668ar' }
              ]
            }
          ],
          project:
            'Create an annotated diagram of one major brain circuit (e.g., HPA stress axis, mesolimbic dopamine pathway, or hippocampal memory loop) summarizing its anatomy and behavioral role.'
        },
        resources: [
          { title: 'OpenStax: Introduction to Behavioral Neuroscience (Free Open Textbook)', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience', type: 'oer', note: 'Brand-new peer-reviewed open college neuroscience textbook', modules: [0, 1, 2, 3] },
          { title: 'MIT OCW — Introduction to Neuroscience (9.01)', url: 'https://ocw.mit.edu/search/?q=neuroscience', type: 'course', note: 'MIT lecture notes and exams covering neuroanatomy and cellular signaling', modules: [0, 1] },
          { title: 'Society for Neuroscience — BrainFacts.org Interactive 3D Brain', url: 'https://www.brainfacts.org/3d-brain', type: 'other', note: 'Explore cortical lobes and deep nuclei in an interactive 3D model', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'Neuroscience: Exploring the Brain', author: 'Mark F. Bear, Barry W. Connors & Michael A. Paradiso (Wolters Kluwer)', note: 'Classic, clearly illustrated behavioral neuroscience textbook.' },
          { title: 'Behave: The Biology of Humans at Our Best and Worst', author: 'Robert M. Sapolsky (Penguin)', note: 'Stanford neurobiologist’s brilliant synthesis of brain, hormones, and behavior.' }
        ],
        modules: [
          'Neurons, Glia, Action Potentials & Synaptic Signaling',
          'Functional Neuroanatomy & Large-Scale Brain Networks',
          'Neuroplasticity, Learning & Hippocampal Memory Circuits',
          'Motivation, Dopamine, Stress Physiology & Emotion'
        ]
      }
    ]
  });
})(window);
