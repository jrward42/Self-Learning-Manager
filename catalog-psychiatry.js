/* ==========================================================================
   Curio — Psychiatry Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_psychiatry',
    title: 'Psychiatry',
    degreeType: 'Independent M.S.',
    icon: '🩺',
    color: 'gold',
    inspiredBy: 'Inspired by psychiatric science curricula at Harvard Medical School, Stanford, Johns Hopkins & NIMH',
    description:
      'An academic exploration of psychiatric science, neurobiology of mental health, psychopharmacology, child & adolescent psychiatry, evidence-based psychotherapies, and global mental health history.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_psyt_101',
        code: 'PSYT 101',
        title: 'Foundations of Psychiatry, Diagnosis & the Biopsychosocial Model',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Understand how modern psychiatry conceptualizes mental health and illness—comparing George Engel’s biopsychosocial model, categorical systems (DSM-5-TR / ICD-11), and dimensional frameworks (RDoC).',
        syllabus: {
          summary:
            'Modeled on preclinical psychiatry curricula at Harvard and Johns Hopkins (for educational self-study, not clinical practice), this course introduces the scientific and conceptual foundations of psychiatry. You will examine how psychiatric nosology evolved, how clinicians conduct structured biopsychosocial formulations, and how dimensional models like NIMH’s RDoC aim to link symptoms to underlying brain-behavior circuits.',
          academicBasis: 'Modeled on Johns Hopkins Psychiatry Foundations, Harvard Medical School & NIMH RDoC',
          objectives: [
            'Apply George Engel’s biopsychosocial model to analyze biological, psychological, and social contributors to mental health.',
            'Compare categorical diagnostic manuals (DSM-5-TR, ICD-11) with dimensional research frameworks (NIMH RDoC and HiTOP).',
            'Understand the components of the Mental Status Examination (MSE) and cultural formulation interviews.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'The Biopsychosocial Model & Psychiatric Formulation',
              focus:
                'Study George Engel’s 1977 landmark critique of narrow biomedical reductionism and learn how predisposing, precipitating, perpetuating, and protective factors ("the 4 Ps") build a holistic understanding of a person.',
              readings: [
                { type: 'Article', citation: 'Engel, G. L. (1977). "The Need for a New Medical Model: A Challenge for Biomedicine." Science 196(4286): 129–136.', url: 'https://doi.org/10.1016/b978-0-409-95009-0.50006-1' },
                { type: 'OER', citation: 'OpenStax Psychology 2e, Ch. 15 ("Psychological Disorders" — Diagnostic Foundations).', url: 'https://openstax.org/details/books/psychology-2e' },
                { type: 'Book', citation: 'McHugh, P. R. & Slavney, P. R. The Perspectives of Psychiatry (2nd ed., Johns Hopkins University Press).', url: 'https://doi.org/10.1017/s0033291700011971' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Nosology: DSM-5-TR, ICD-11 & Reliability vs. Validity',
              focus:
                'Trace how descriptive psychiatric classification evolved from DSM-I to DSM-5-TR and WHO’s ICD-11; examine why inter-rater reliability improved while biological validity and comorbidity remain active scientific challenges.',
              readings: [
                { type: 'OER', citation: 'WHO ICD-11 Browser — Mental, Behavioural or Neurodevelopmental Disorders.', url: 'https://icd.who.int/browse/2024-01/mms/en' },
                { type: 'Article', citation: 'Kendler, K. S. (2016). "The Nature of Psychiatric Disorders." World Psychiatry 15(1): 5–12.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4780291/' },
                { type: 'Book', citation: 'Boland, R. & Verduin, M. L. Kaplan & Sadock’s Synopsis of Psychiatry (12th ed.), Ch. 1.', url: 'https://doi.org/10.4088/jcp.09bk05044' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Dimensional Science: NIMH RDoC & HiTOP Frameworks',
              focus:
                'Explore why researchers are moving beyond rigid diagnostic boxes toward transdiagnostic dimensions—examining NIMH’s Research Domain Criteria (negative/positive valence, cognitive, arousal, social systems) and HiTOP.',
              readings: [
                { type: 'OER', citation: 'NIMH — Research Domain Criteria (RDoC) Framework & Matrix Overview.', url: 'https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc' },
                { type: 'Article', citation: 'Insel, T. et al. (2010). "Research Domain Criteria (RDoC): Toward a New Classification Framework for Research on Mental Disorders." American Journal of Psychiatry 167(7): 748–751.', url: 'https://doi.org/10.3410/f.718434848.793495966' },
                { type: 'Article', citation: 'Kotov, R. et al. (2017). "The Hierarchical Taxonomy of Psychopathology (HiTOP)." Journal of Abnormal Psychology 126(4): 454–477.', url: 'https://doi.org/10.1037/abn0000258.supp' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Cultural Psychiatry, Stigma & Social Determinants of Mental Health',
              focus:
                'Investigate how culture shapes idioms of distress, how poverty, trauma, and discrimination act as biological stressors, and how the DSM Cultural Formulation Interview centers patients’ own narratives.',
              readings: [
                { type: 'Article', citation: 'Kirmayer, L. J. (2001). "Cultural variations in the clinical presentation of depression and anxiety." Journal of Clinical Psychiatry 62(S13): 22–28.', url: 'https://doi.org/10.1016/s0270-6644(12)70141-8' },
                { type: 'Article', citation: 'Compton, M. T. & Shim, R. S. (2015). "The Social Determinants of Mental Health." Focus 13(4): 419–425.', url: 'https://doi.org/10.1891/9780826180599.0007' },
                { type: 'OER', citation: 'WHO — World Mental Health Report: Transforming Mental Health for All.', url: 'https://www.who.int/teams/mental-health-and-substance-use/world-mental-health-report' }
              ]
            }
          ],
          project:
            'Compare how DSM-5-TR/ICD-11 and NIMH’s RDoC framework each conceptualize one domain (such as sleep/arousal or anxiety) in a 2-page analytical memo.'
        },
        resources: [
          { title: 'NIMH — Research Domain Criteria (RDoC) & Mental Health Science Portal', url: 'https://www.nimh.nih.gov/research/research-funded-by-nimh/rdoc', type: 'oer', note: 'National Institute of Mental Health open scientific frameworks and primers', modules: [0, 2] },
          { title: 'WHO World Mental Health Report & ICD-11 Classification', url: 'https://www.who.int/teams/mental-health-and-substance-use/world-mental-health-report', type: 'oer', note: 'Global psychiatric epidemiology and modern diagnostic classifications', modules: [1, 3] },
          { title: 'World Psychiatry (Open Access via PMC) — Conceptual & Clinical Reviews', url: 'https://pmc.ncbi.nlm.nih.gov/journals/297/', type: 'journal', note: 'Flagship open-access international psychiatry journal', modules: [1, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'The Perspectives of Psychiatry', author: 'Paul R. McHugh & Phillip R. Slavney (Johns Hopkins University Press)', note: 'Classic four-perspectives conceptual guide to psychiatric reasoning.' },
          { title: 'Kaplan & Sadock’s Synopsis of Psychiatry', author: 'Robert Boland & Marcia L. Verduin (Wolters Kluwer)', note: 'Standard comprehensive academic reference textbook.' }
        ],
        modules: [
          'The Biopsychosocial Model & Psychiatric Formulation',
          'Nosology: DSM-5-TR, ICD-11 & Reliability vs. Validity',
          'Dimensional Science: NIMH RDoC & HiTOP Frameworks',
          'Cultural Psychiatry, Stigma & Social Determinants of Mental Health'
        ]
      },
      {
        id: 'lib_psyt_201',
        code: 'PSYT 201',
        title: 'Neurobiology of Mood, Anxiety & Psychotic Disorders',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Examine modern circuit-level neuroscience behind depression, bipolar disorder, anxiety/OCD, PTSD, and schizophrenia—moving far beyond outdated "chemical imbalance" myths.',
        syllabus: {
          summary:
            'This core course investigates how genetics, neuroplasticity, stress hormones, inflammation, and large-scale brain circuits interact in major psychiatric conditions. Drawing on NIMH and OpenStax Behavioral Neuroscience, you will explore major depressive and bipolar spectrum disorders, fear-extinction circuits in anxiety and PTSD, corticostriatal loops in OCD, and neurodevelopmental models of psychosis.',
          academicBasis: 'Modeled on Stanford Psychiatry & Behavioral Sciences & NIMH Translational Neuroscience',
          objectives: [
            'Explain why depression involves neuroplasticity, circadian rhythms, stress circuits, and inflammation rather than simple monoamine deficiency.',
            'Map fear-conditioning and extinction circuitry (amygdala, vmPFC, hippocampus) in anxiety disorders and PTSD.',
            'Understand polygenic risk, synaptic pruning, and salience-network dysregulation in bipolar and psychotic spectrum conditions.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Major Depression & Bipolar Spectrum: Circuits, Plasticity & Circadian Biology',
              focus:
                'Move past simplistic "low serotonin" slogans to examine BDNF neuroplasticity, HPA-axis stress dysregulation, subgenual anterior cingulate networks, neuroinflammation, and circadian clock disruption in bipolar mood states.',
              readings: [
                { type: 'Article', citation: 'Malhi, G. S. & Mann, J. J. (2018). "Depression." The Lancet 392(10161): 2299–2312.', url: 'https://doi.org/10.1111/cns.13385' },
                { type: 'Article', citation: 'Moncrieff, J. et al. (2023). "The serotonin theory of depression: a systematic umbrella review of the evidence." Molecular Psychiatry 28: 3243–3256.', url: 'https://www.nature.com/articles/s41380-022-01661-0' },
                { type: 'OER', citation: 'OpenStax Introduction to Behavioral Neuroscience — Mood & Stress Circuits.', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Anxiety Disorders, Fear Extinction & Trauma (PTSD)',
              focus:
                'Analyze amygdala–ventromedial prefrontal cortex (vmPFC) fear-extinction circuits, threat generalization, locus coeruleus norepinephrine arousal, and how traumatic stress alters memory contextualization.',
              readings: [
                { type: 'Article', citation: 'Ressler, K. J. et al. (2022). "Post-traumatic stress disorder: clinical and translational neuroscience from cells to circuits." Nature Reviews Neurology 18: 273–288.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9108543/' },
                { type: 'OER', citation: 'NIMH — Anxiety Disorders & PTSD Research Overviews.', url: 'https://www.nimh.nih.gov/health/topics' },
                { type: 'Book', citation: 'LeDoux, J. Anxious: Using the Brain to Understand and Treat Fear and Anxiety.', url: 'https://doi.org/10.1176/appi.ajp.2016.16030353' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Obsessive-Compulsive & Related Disorders',
              focus:
                'Examine cortico-striato-thalamo-cortical (CSTC) error-monitoring loops, intolerance of uncertainty, and why exposure and response prevention (ERP) rewires compulsive reinforcement cycles.',
              readings: [
                { type: 'Article', citation: 'Stein, D. J. et al. (2019). "Obsessive–compulsive disorder." Nature Reviews Disease Primers 5: 52.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7370844/' },
                { type: 'Book', citation: 'Abramowitz, J. S., McKay, D. & Storch, E. A. The Wiley Handbook of Obsessive Compulsive Disorders.', url: 'https://doi.org/10.1002/9781118890233' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Schizophrenia Spectrum: Neurodevelopment, Synaptic Pruning & Salience',
              focus:
                'Integrate polygenic GWAS findings (including C4 complement-mediated adolescent synaptic pruning), striatal dopamine aberrant salience, NMDA glutamate hypofunction, and early-intervention recovery models.',
              readings: [
                { type: 'Article', citation: 'Sekar, A. et al. (2016). "Schizophrenia risk from complex variation of complement component 4." Nature 530: 177–183.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4752392/' },
                { type: 'Article', citation: 'Kapur, S. (2003). "Psychosis as a State of Aberrant Salience: A Framework Linking Biology, Phenomenology, and Pharmacology in Schizophrenia." American Journal of Psychiatry 160(1): 13–23.', url: 'https://doi.org/10.1176/appi.ajp.160.1.13' },
                { type: 'Book', citation: 'Saks, E. R. The Center Cannot Hold: My Journey Through Madness.', url: 'https://doi.org/10.1037/e554252012-007' }
              ]
            }
          ],
          project:
            'Write a 2-page translational summary explaining how circuit-level neuroscience has replaced the old "single neurotransmitter imbalance" narrative for depression or schizophrenia.'
        },
        resources: [
          { title: 'NIMH — Mental Health Topics & Translational Research Briefs', url: 'https://www.nimh.nih.gov/health/topics', type: 'oer', note: 'Evidence-based scientific primers on mood, anxiety, OCD, PTSD, and psychosis', modules: [0, 1, 2, 3] },
          { title: 'OpenStax Introduction to Behavioral Neuroscience', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience', type: 'oer', note: 'Open textbook chapters on emotion circuits, stress, and psychiatric neurobiology', modules: [0, 1] },
          { title: 'Nature / PMC Open-Access Psychiatric Neuroscience Reviews', url: 'https://pmc.ncbi.nlm.nih.gov/', type: 'journal', note: 'Peer-reviewed open-access papers on depression, PTSD, OCD, and C4 synaptic pruning', modules: [0, 1, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'Anxious: Using the Brain to Understand and Treat Fear and Anxiety', author: 'Joseph LeDoux (Viking)', note: 'Leading neuroscientist’s clear breakdown of fear circuits and anxiety.' },
          { title: 'The Center Cannot Hold', author: 'Elyn R. Saks (Hyperion)', note: 'Acclaimed memoir bridging lived experience of schizophrenia with academic rigor.' }
        ],
        modules: [
          'Major Depression & Bipolar Spectrum: Circuits, Plasticity & Circadian Biology',
          'Anxiety Disorders, Fear Extinction & Trauma (PTSD)',
          'Obsessive-Compulsive & Related Disorders',
          'Schizophrenia Spectrum: Neurodevelopment, Synaptic Pruning & Salience'
        ]
      },
      {
        id: 'lib_psyt_210',
        code: 'PSYT 210',
        title: 'Psychopharmacology & Neurotransmitter Systems',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Learn the scientific mechanisms of how psychiatric medications interact with receptors, transporters, and downstream neuroplasticity—plus emerging frontiers like TMS and rapid-acting agents.',
        syllabus: {
          summary:
            'Designed as an educational overview of neuropharmacology (not prescribing guidance), this course explores pharmacokinetics, receptor binding (agonists, antagonists, partial agonists), and how major medication classes—SSRIs/SNRIs, lithium and mood stabilizers, stimulants, and antipsychotics—modulate neural networks alongside interventional psychiatry (TMS, ECT).',
          academicBasis: 'Modeled on Stahl’s Essential Psychopharmacology & Harvard Psychopharmacology',
          objectives: [
            'Distinguish pharmacokinetics (ADME) from pharmacodynamics (receptor affinity, efficacy, downstream gene expression).',
            'Explain mechanisms and side-effect profiles of antidepressants, mood stabilizers, antipsychotics, and ADHD stimulants.',
            'Understand interventional neuromodulation (rTMS, ECT) and rapid-acting glutamatergic neuroplasticity research.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Principles of Pharmacokinetics, Receptors & Signal Transduction',
              focus:
                'Study absorption, blood-brain barrier transport, hepatic CYP450 metabolism, half-life, and why binding to a receptor triggers slow intracellular signaling cascades (CREB, BDNF) over weeks.',
              readings: [
                { type: 'Book', citation: 'Stahl, S. M. Stahl’s Essential Psychopharmacology (5th ed., Cambridge University Press), Ch. 1–2.', url: 'https://openlibrary.org/works/OL12304209W' },
                { type: 'OER', citation: 'OpenStax Introduction to Behavioral Neuroscience — Synaptic Pharmacology.', url: 'https://openstax.org/details/books/introduction-behavioral-neuroscience' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Antidepressants, Mood Stabilizers & Lithium Neurobiology',
              focus:
                'Examine serotonin/norepinephrine reuptake inhibition (SSRIs/SNRIs), why clinical relief lags behind acute synaptic changes, and how lithium stabilizes mood through GSK-3β inhibition and neuroprotection.',
              readings: [
                { type: 'Article', citation: 'Castrén, E. & Monteggia, L. M. (2021). "Brain-Derived Neurotrophic Factor Signaling in Depression and Antidepressant Action." Biological Psychiatry 90(2): 128–136.', url: 'https://doi.org/10.1016/j.biopsych.2021.05.008' },
                { type: 'Article', citation: 'Machado-Vieira, R., Manji, H. K. & Zarate, C. A. (2009). "The role of lithium in the treatment of bipolar disorder: convergent evidence for neurotrophic effects as a unifying hypothesis." Bipolar Disorders 11(S2): 92–109.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2800957/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Antipsychotics, Anxiolytics & ADHD Catecholamine Pharmacology',
              focus:
                'Compare D2 dopamine antagonism vs. 5-HT2A/D2 partial agonism in antipsychotics, GABA-A allosteric modulation, and how methylphenidate and amphetamines enhance prefrontal dopamine/norepinephrine signal-to-noise ratio.',
              readings: [
                { type: 'Book', citation: 'Stahl, S. M. Stahl’s Essential Psychopharmacology, Ch. 5 & 11 ("Antipsychotics" & "ADHD").', url: 'https://openlibrary.org/works/OL12304209W' },
                { type: 'Article', citation: 'Arnsten, A. F. T. & Pliszka, S. R. (2011). "Catecholamine influences on prefrontal cortical function: Relevance to treatment of attention deficit/hyperactivity disorder." Pharmacology Biochemistry and Behavior 99(2): 211–216.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3111973/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Interventional Psychiatry: TMS, Ketamine & Emerging Frontiers',
              focus:
                'Investigate non-invasive transcranial magnetic stimulation (rTMS / SAINT protocols), electroconvulsive therapy (ECT), rapid-acting NMDA-receptor plasticity (ketamine/esketamine), and clinical trial ethics.',
              readings: [
                { type: 'Article', citation: 'Krystal, J. H., Abdallah, C. G., Sanacora, G., Charney, D. S. & Duman, R. S. (2019). "Ketamine: A Paradigm Shift for Depression Research and Treatment." Neuron 101(5): 774–778.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6560624/' },
                { type: 'OER', citation: 'NIMH — Brain Stimulation Therapies (rTMS, ECT, DBS) Scientific Guide.', url: 'https://www.nimh.nih.gov/health/topics/brain-stimulation-therapies/brain-stimulation-therapies' }
              ]
            }
          ],
          project:
            'Build a visual receptor-mechanism comparison chart contrasting 4 major classes of psychiatric interventions (SSRIs, lithium, stimulants, and rTMS).'
        },
        resources: [
          { title: 'NIMH — Mental Health Medications & Brain Stimulation Science', url: 'https://www.nimh.nih.gov/health/topics/mental-health-medications', type: 'oer', note: 'Clear, authoritative scientific summaries of psychiatric medication classes', modules: [0, 1, 2, 3] },
          { title: 'PubMed Central (PMC) — Open-Access Psychopharmacology Reviews', url: 'https://pmc.ncbi.nlm.nih.gov/', type: 'journal', note: 'Open-access papers on lithium, prefrontal ADHD mechanisms, and ketamine plasticity', modules: [1, 2, 3] }
        ],
        recommendedBooks: [
          { title: 'Stahl’s Essential Psychopharmacology: Neuroscientific Basis and Practical Applications', author: 'Stephen M. Stahl (Cambridge University Press)', note: 'Iconic, visually illustrated university textbook of psychopharmacology.' }
        ],
        modules: [
          'Principles of Pharmacokinetics, Receptors & Signal Transduction',
          'Antidepressants, Mood Stabilizers & Lithium Neurobiology',
          'Antipsychotics, Anxiolytics & ADHD Catecholamine Pharmacology',
          'Interventional Psychiatry: TMS, Ketamine & Emerging Frontiers'
        ]
      },
      {
        id: 'lib_psyt_401',
        code: 'PSYT 401',
        title: 'Senior Capstone: Biopsychosocial Case Formulation & Evidence Synthesis',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize psychiatric neuroscience, psychotherapy, and social determinants by producing an evidence-based literature synthesis on a major mental health topic or public health challenge.',
        syllabus: {
          summary:
            'Modeled on graduate psychiatry seminars, this capstone integrates neurobiology, developmental trajectories, psychotherapeutic modalities, and social determinants into a comprehensive academic white paper or historical-scientific case synthesis.',
          academicBasis: 'Modeled on Graduate Psychiatric Science & Global Mental Health Capstones',
          objectives: [
            'Integrate biological, psychological, and sociocultural evidence around one psychiatric topic.',
            'Critically appraise randomized controlled trials (RCTs) and meta-analyses in mental health.',
            'Present nuanced, stigma-free academic writing grounded in current peer-reviewed consensus.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Topic Scoping & Evidence Appraisal (Meta-Analyses & Trials)',
              focus:
                'Choose a focused topic (e.g., sleep interventions in mood disorders, youth neurodevelopmental support, or community mental health) and evaluate high-quality systematic reviews.',
              readings: [
                { type: 'OER', citation: 'Cochrane Library — Plain Language Summaries & Systematic Reviews in Mental Health.', url: 'https://www.cochranelibrary.com/' },
                { type: 'OER', citation: 'World Psychiatry (Open Access) — State-of-the-Field Reviews.', url: 'https://pmc.ncbi.nlm.nih.gov/journals/297/' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Integrating Neuroscience, Psychotherapy & Social Context',
              focus:
                'Connect mechanistic brain-behavior research with evidence-based psychosocial care and structural factors such as access, culture, and stigma.',
              readings: [
                { type: 'Article', citation: 'Patel, V. et al. (2018). "The Lancet Commission on global mental health and sustainable development." The Lancet 392(10157): 1553–1598.', url: 'https://doi.org/10.1016/s2215-0366(20)30134-6' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Writing the Synthesis White Paper',
              focus:
                'Produce a polished 5–6 page academic synthesis with clear citations, limitations, and open questions for future psychiatric research.',
              readings: [
                { type: 'OER', citation: 'NIMH Strategic Plan for Research — Current Priorities & Open Questions.', url: 'https://www.nimh.nih.gov/about/strategic-planning-reports' }
              ]
            }
          ],
          project:
            'Author a 5–6 page Biopsychosocial Evidence Synthesis paper integrating neuroscience, psychotherapy evidence, and social determinants on your chosen mental health topic.'
        },
        resources: [
          { title: 'Cochrane Library — Systematic Reviews in Mental Health', url: 'https://www.cochranelibrary.com/', type: 'journal', note: 'Gold-standard evidence syntheses comparing psychiatric and psychotherapeutic interventions', modules: [0, 1] },
          { title: 'NIMH Strategic Plan for Research', url: 'https://www.nimh.nih.gov/about/strategic-planning-reports', type: 'article', note: 'Current priorities across neuroscience, trajectories, and global access', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'Healing: Our Path from Mental Illness to Mental Health', author: 'Thomas Insel (Penguin Press)', note: 'Former NIMH director’s candid synthesis of psychiatric science and care systems.' }
        ],
        modules: [
          'Topic Scoping & Evidence Appraisal (Meta-Analyses & Trials)',
          'Integrating Neuroscience, Psychotherapy & Social Context',
          'Writing the Synthesis White Paper'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_psyt_305',
        code: 'PSYT 305',
        title: 'Evidence-Based Psychotherapies: CBT, ACT, DBT & Psychodynamic Traditions',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Compare the major theoretical engines of psychotherapy—Cognitive Behavioral Therapy, Acceptance and Commitment Therapy, Dialectical Behavior Therapy, and modern psychodynamic therapy—and what outcome research shows makes therapy work.',
        syllabus: {
          summary:
            'Psychotherapy is one of the most studied interventions in medicine. This course examines the theoretical models, mechanisms of change, and empirical trial evidence behind CBT (Beck), third-wave behavioral therapies (ACT, DBT), contemporary psychodynamic therapy, and "common factors" such as the therapeutic alliance.',
          academicBasis: 'Modeled on Beck Institute, APA Division 12 Evidence-Based Treatments & Harvard Psychotherapy',
          objectives: [
            'Explain core mechanisms of CBT (cognitive restructuring, behavioral activation, exposure) and third-wave mindfulness/values therapies (ACT, DBT).',
            'Understand contemporary relational psychodynamic models and attachment-informed therapy.',
            'Evaluate psychotherapy outcome research, effect sizes, and the central role of the therapeutic alliance.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Cognitive Behavioral Therapy (CBT) & Exposure Science',
              focus:
                'Trace Aaron Beck’s cognitive model (automatic thoughts, core schemas), behavioral activation for depression, and inhibitory-learning models of exposure therapy for phobias and OCD.',
              readings: [
                { type: 'Article', citation: 'Hofmann, S. G., Asnaani, A., Vonk, I. J. J., Sawyer, A. T. & Fang, A. (2012). "The Efficacy of Cognitive Behavioral Therapy: A Review of Meta-analyses." Cognitive Therapy and Research 36: 427–440.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3584580/' },
                { type: 'Book', citation: 'Beck, J. S. Cognitive Behavior Therapy: Basics and Beyond (3rd ed.), Ch. 1–3.', url: 'https://doi.org/10.1016/0005-7916(96)89143-9' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Third-Wave Therapies: ACT (Psychological Flexibility) & DBT',
              focus:
                'Examine Steven Hayes’s Acceptance and Commitment Therapy (cognitive defusion, values-based action) and Marsha Linehan’s Dialectical Behavior Therapy (balancing acceptance and change, distress tolerance, emotion regulation).',
              readings: [
                { type: 'Article', citation: 'Hayes, S. C. et al. (2006). "Acceptance and Commitment Therapy: Model, processes and outcomes." Behaviour Research and Therapy 44(1): 1–25.', url: 'https://doi.org/10.4324/9781315745138-25' },
                { type: 'Book', citation: 'Linehan, M. M. DBT Skills Training Manual (2nd ed.), Overview.', url: 'https://doi.org/10.1097/nmd.0000000000000387' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Modern Psychodynamic, Attachment & Trauma-Focused Therapies',
              focus:
                'Study contemporary psychodynamic psychotherapy’s focus on recurring relational patterns and affect regulation alongside trauma-focused modalities (CPT, Prolonged Exposure, EMDR).',
              readings: [
                { type: 'Article', citation: 'Shedler, J. (2010). "The Efficacy of Psychodynamic Psychotherapy." American Psychologist 65(2): 98–109.', url: 'https://openlibrary.org/works/OL19123917W' },
                { type: 'OER', citation: 'APA Division 12 — Research-Supported Psychological Treatments Database.', url: 'https://div12.org/treatments/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Common Factors, Therapeutic Alliance & Mechanisms of Change',
              focus:
                'Explore Bruce Wampold’s contextual model—why empathy, shared goals, cultural humility, and therapist responsiveness consistently predict positive outcomes across modalities.',
              readings: [
                { type: 'Article', citation: 'Wampold, B. E. (2015). "How important are the common factors in psychotherapy? An update." World Psychiatry 14(3): 270–277.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4592639/' },
                { type: 'Book', citation: 'Yalom, I. D. The Gift of Therapy.', url: 'https://hdl.handle.net/10292/4611' }
              ]
            }
          ],
          project:
            'Create a 4-column comparative matrix contrasting CBT, ACT, DBT, and Psychodynamic therapy on their view of distress, primary tools, and empirical evidence base.'
        },
        resources: [
          { title: 'APA Division 12 — Society of Clinical Psychology Evidence-Based Treatments', url: 'https://div12.org/treatments/', type: 'oer', note: 'Peer-reviewed database summarizing clinical trial evidence across modalities', modules: [0, 1, 2] },
          { title: 'PubMed Central (PMC) — Open-Access Psychotherapy Meta-Analyses', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4592639/', type: 'journal', note: 'Open-access landmark reviews by Hofmann and Wampold', modules: [0, 3] }
        ],
        recommendedBooks: [
          { title: 'Cognitive Behavior Therapy: Basics and Beyond', author: 'Judith S. Beck (Guilford Press)', note: 'Clear, gold-standard introduction to CBT theory and structure.' },
          { title: 'The Great Psychotherapy Debate', author: 'Bruce E. Wampold & Zac E. Imel (Routledge)', note: 'Incisive empirical analysis of how and why psychotherapy works.' }
        ],
        modules: [
          'Cognitive Behavioral Therapy (CBT) & Exposure Science',
          'Third-Wave Therapies: ACT (Psychological Flexibility) & DBT',
          'Modern Psychodynamic, Attachment & Trauma-Focused Therapies',
          'Common Factors, Therapeutic Alliance & Mechanisms of Change'
        ]
      },
      {
        id: 'lib_psyt_315',
        code: 'PSYT 315',
        title: 'Child & Adolescent Psychiatry & Neurodevelopmental Care',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Bridge developmental psychology and psychiatric science—studying developmental psychopathology, neurodevelopmental diversity (autism, ADHD, learning differences), childhood anxiety, and family-centered support.',
        syllabus: {
          summary:
            'Modeled on Yale Child Study Center and IACAPAP’s free open-access textbook of child and adolescent mental health, this elective examines how mental health and neurodevelopment unfold across childhood and adolescence. Emphasizing neuro-affirming, family- and school-centered perspectives, you will explore developmental cascades, early childhood regulation, pediatric anxiety/mood presentations, and protective resilience factors.',
          academicBasis: 'Modeled on Yale Child Study Center & IACAPAP Open Textbook of Child & Adolescent Mental Health',
          objectives: [
            'Understand developmental psychopathology principles (multifinality, equifinality, developmental cascades).',
            'Differentiate neurodevelopmental traits (autism, ADHD, learning differences) from co-occurring anxiety or mood distress.',
            'Evaluate family-centered, school-based, and strengths-based early support models.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Developmental Psychopathology & Protective Resilience',
              focus:
                'Examine Dante Cicchetti and Ann Masten’s foundational work on risk, resilience ("ordinary magic"), adverse childhood experiences (ACEs), and how supportive caregiving buffers developing stress systems.',
              readings: [
                { type: 'OER', citation: 'Rey, J. M. (ed.). IACAPAP e-Textbook of Child and Adolescent Mental Health (Free Open Textbook), Section A.', url: 'https://iacapap.org/english.html' },
                { type: 'Article', citation: 'Masten, A. S. (2001). "Ordinary Magic: Resilience Processes in Development." American Psychologist 56(3): 227–238.', url: 'https://doi.org/10.5334/jeps.bk' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Neurodevelopmental Diversity in Childhood: Autism, ADHD & Co-Occurrence',
              focus:
                'Study early developmental trajectories of autism, ADHD, and specific learning differences, why co-occurring anxiety often stems from unsupportive environments, and neuro-affirming developmental assessment.',
              readings: [
                { type: 'OER', citation: 'IACAPAP e-Textbook of Child & Adolescent Mental Health — Section C ("Neurodevelopmental Disorders").', url: 'https://iacapap.org/english.html' },
                { type: 'Article', citation: 'Leadbitter, K., Buckle, K. L., Ellis, C. & Dekker, M. (2021). "Autistic Self-Advocacy and the Neurodiversity Movement: Implications for Autism Early Intervention Research and Practice." Frontiers in Psychology 12: 635690.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8075160/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Pediatric Anxiety, Mood & School-Age Emotional Regulation',
              focus:
                'Explore why childhood depression often presents as irritability rather than sadness, separation/social anxiety, school avoidance, and evidence-based parent-supported programs (such as SPACE).',
              readings: [
                { type: 'OER', citation: 'IACAPAP e-Textbook — Sections E & F ("Mood" & "Anxiety Disorders in Youth").', url: 'https://iacapap.org/english.html' },
                { type: 'Article', citation: 'Lebowitz, E. R. et al. (2020). "Parent-Based Treatment as Efficacious as Cognitive-Behavioral Therapy for Childhood Anxiety: A Randomized Noninferiority Study of Supportive Parenting for Anxious Childhood Emotions." JAACAP 59(3): 362–372.', url: 'https://doi.org/10.1016/j.jaac.2019.02.014' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Adolescent Mental Health, Sleep & Digital Contexts',
              focus:
                'Analyze the emergence of most adult psychiatric conditions during adolescence, circadian phase-delay and teen sleep deprivation, peer belonging, and nuanced evidence on social media and youth well-being.',
              readings: [
                { type: 'Article', citation: 'Orben, A. & Przybylski, A. K. (2019). "The association between adolescent well-being and digital technology use." Nature Human Behaviour 3: 173–182.', url: 'https://doi.org/10.1177/2167702621994549' },
                { type: 'OER', citation: 'NIMH — Child and Adolescent Mental Health Research Portal.', url: 'https://www.nimh.nih.gov/health/topics/child-and-adolescent-mental-health' }
              ]
            }
          ],
          project:
            'Write a 2-page synthesis contrasting how developmental context shapes either neurodevelopmental support or anxiety care in childhood vs. adulthood.'
        },
        resources: [
          { title: 'IACAPAP e-Textbook of Child and Adolescent Mental Health (Free Open Textbook)', url: 'https://iacapap.org/english.html', type: 'oer', note: 'Comprehensive peer-reviewed open textbook covering every aspect of child & adolescent psychiatry', modules: [0, 1, 2, 3] },
          { title: 'NIMH — Child and Adolescent Mental Health', url: 'https://www.nimh.nih.gov/health/topics/child-and-adolescent-mental-health', type: 'article', note: 'Current developmental research briefs and family guides', modules: [1, 3] }
        ],
        recommendedBooks: [
          { title: 'Ordinary Magic: Resilience in Development', author: 'Ann S. Masten (Guilford Press)', note: 'Foundational, hopeful synthesis of developmental resilience science.' }
        ],
        modules: [
          'Developmental Psychopathology & Protective Resilience',
          'Neurodevelopmental Diversity in Childhood: Autism, ADHD & Co-Occurrence',
          'Pediatric Anxiety, Mood & School-Age Emotional Regulation',
          'Adolescent Mental Health, Sleep & Digital Contexts'
        ]
      },
      {
        id: 'lib_psyt_325',
        code: 'PSYT 325',
        title: 'History of Psychiatry, Ethics & Global Mental Health',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Trace psychiatry’s turbulent history—from Enlightenment "moral treatment" and 19th-century asylums to psychoanalysis, deinstitutionalization, patients’ rights, and global mental health equity.',
        syllabus: {
          summary:
            'Understanding psychiatry today requires reckoning honestly with its past. Drawing on Harvard History of Science and WHO global mental health initiatives, this course examines moral treatment, asylum expansion, somatic dark chapters (lobotomy), the 1950s psychopharmacology revolution, deinstitutionalization, bioethics, and community-led global mental health.',
          academicBasis: 'Modeled on Harvard History of Medicine & WHO Global Mental Health Frameworks',
          objectives: [
            'Trace major historical shifts in psychiatric care from moral treatment and asylums to community psychiatry.',
            'Analyze ethical lessons from past abuses (coercion, institutionalization, pathologizing identity) and modern patient-rights safeguards.',
            'Evaluate task-sharing and culturally grounded models expanding mental health care globally.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'From Humors to Moral Treatment & the Rise of the Asylum',
              focus:
                'Examine Philippe Pinel, the York Retreat, Dorothea Dix’s asylum reform crusade, and how idealistic moral-treatment hospitals became overcrowded custodial institutions by the late 19th century.',
              readings: [
                { type: 'Book', citation: 'Scull, A. Madness in Civilization: A Cultural History of Insanity, Ch. 7–9.', url: 'https://openlibrary.org/works/OL20244619W' },
                { type: 'Book', citation: 'Shorter, E. A History of Psychiatry: From the Era of the Asylum to the Age of Prozac, Ch. 1–2.', url: 'https://openlibrary.org/works/OL2409183W' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Kraepelin, Freud & the Mid-Century Psychopharmacology Shift',
              focus:
                'Contrast Emil Kraepelin’s descriptive biological taxonomy with Sigmund Freud’s psychoanalysis, then trace how the 1952 discovery of chlorpromazine and lithium transformed inpatient care.',
              readings: [
                { type: 'Book', citation: 'Harrington, A. Mind Fixers: Psychiatry’s Troubled Search for the Biology of Mental Illness, Ch. 1–4.', url: 'https://doi.org/10.3368/hopp.62.1-2.70' },
                { type: 'Article', citation: 'López-Muñoz, F. et al. (2005). "History of the discovery and clinical introduction of chlorpromazine." Annals of Clinical Psychiatry 17(3): 113–135.', url: 'https://doi.org/10.1080/10401230591002002' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Deinstitutionalization, Bioethics & Patients’ Rights',
              focus:
                'Analyze why mid-century deinstitutionalization closed state hospitals without adequately funding community support, alongside Erving Goffman’s Asylums, informed consent, and the peer-recovery movement.',
              readings: [
                { type: 'Book', citation: 'Goffman, E. Asylums: Essays on the Social Situation of Mental Patients and Other Inmates.', url: 'https://doi.org/10.4324/9781351327763' },
                { type: 'Article', citation: 'Davidson, L. (2016). "The Recovery Movement: Implications for Mental Health Care and Enabling People to Participate Fully in Life." Health Affairs 35(6): 1091–1097.', url: 'https://doi.org/10.1377/hlthaff.2016.0153' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Global Mental Health & Community Task-Sharing',
              focus:
                'Explore innovative global models—such as Zimbabwe’s Friendship Bench (grandmothers trained in problem-solving therapy)—demonstrating how low-cost, culturally rooted community care transforms population health.',
              readings: [
                { type: 'Article', citation: 'Chibanda, D. et al. (2016). "Effect of a Primary Care-Based Psychological Intervention on Symptoms of Common Mental Disorders in Zimbabwe: A Randomized Clinical Trial (Friendship Bench)." JAMA 316(24): 2618–2626.', url: 'https://doi.org/10.1001/jama.2016.19102' },
                { type: 'OER', citation: 'WHO — Comprehensive Mental Health Action Plan & World Mental Health Report.', url: 'https://www.who.int/teams/mental-health-and-substance-use/world-mental-health-report' }
              ]
            }
          ],
          project:
            'Write a 2-page historical reflection connecting one past turning point in psychiatry (e.g., deinstitutionalization or the Friendship Bench model) to a current mental health challenge.'
        },
        resources: [
          { title: 'WHO — World Mental Health Report & Global Equity Portal', url: 'https://www.who.int/teams/mental-health-and-substance-use/world-mental-health-report', type: 'oer', note: 'Global data and community-care case studies worldwide', modules: [2, 3] },
          { title: 'National Library of Medicine — History of Psychiatry Digital Exhibitions', url: 'https://www.nlm.nih.gov/exhibition/exhibition.html', type: 'other', note: 'Curated historical archives on asylums, reformers, and mental health history', modules: [0, 1] }
        ],
        recommendedBooks: [
          { title: 'Mind Fixers: Psychiatry’s Troubled Search for the Biology of Mental Illness', author: 'Anne Harrington (W. W. Norton)', note: 'Harvard historian’s fair, gripping intellectual history of modern psychiatry.' },
          { title: 'Madness in Civilization', author: 'Andrew Scull (Princeton University Press)', note: 'Sweeping cultural and institutional history of mental illness.' }
        ],
        modules: [
          'From Humors to Moral Treatment & the Rise of the Asylum',
          'Kraepelin, Freud & the Mid-Century Psychopharmacology Shift',
          'Deinstitutionalization, Bioethics & Patients’ Rights',
          'Global Mental Health & Community Task-Sharing'
        ]
      }
    ]
  });
})(window);
