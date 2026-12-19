/* ==========================================================================
   Curio — Genetics Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_genetics',
    title: 'Genetics',
    degreeType: 'Self-Designed B.S.',
    icon: '🧬',
    color: 'emerald',
    inspiredBy: 'Inspired by genetics curricula at MIT (7.03), Stanford Genetics, Harvard & NHGRI / OpenStax',
    description:
      'Decode the language of life—from Mendelian inheritance, molecular gene regulation, and population genomics to medical genetics, ancient DNA (aDNA), and CRISPR bioethics.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_gen_101',
        code: 'GEN 101',
        title: 'Principles of Genetics: DNA, Inheritance & Gene Expression',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Build a rock-solid foundation in classical and molecular genetics—Mendelian ratios, linkage mapping, DNA replication, transcription, translation, and how mutations create biological variation.',
        syllabus: {
          summary:
            'Modeled on MIT 7.03 (Genetics) and the open-access Open Genetics Lectures (LibreTexts / OpenStax Biology 2e), this foundational course connects Mendel’s peas directly to the double helix. You will master probability in pedigree analysis, chromosomal recombination, the Central Dogma (DNA → RNA → protein), and mutation mechanisms.',
          academicBasis: 'Modeled on MIT OCW 7.03 (Genetics), Open Genetics Lectures (LibreTexts) & OpenStax Biology 2e',
          objectives: [
            'Predict inheritance patterns across autosomal, X-linked, mitochondrial, incomplete dominance, and epistatic traits.',
            'Explain meiosis, chromosomal crossing-over, and genetic linkage mapping.',
            'Trace DNA replication, RNA transcription, splicing, and ribosomal translation of the genetic code.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Mendelian Inheritance, Pedigrees & Extensions of Mendel',
              focus:
                'Apply segregation and independent assortment to monohybrid/dihybrid crosses and human pedigrees; explore codominance (ABO blood types), epistasis, pleiotropy, and polygenic quantitative traits.',
              readings: [
                { type: 'OER', citation: 'Nickle, T. & Barrette-Ng, I. Online Open Genetics (LibreTexts), Ch. 1 & 3.', url: 'https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)' },
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 12 ("Mendel’s Experiments and Heredity").', url: 'https://openstax.org/details/books/biology-2e' },
                { type: 'OER', citation: 'MIT OCW 7.03: Genetics — Problem Sets & Lecture Notes on Mendelian Logic.', url: 'https://ocw.mit.edu/courses/7-03-genetics-fall-2004/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Chromosomes, Meiosis, Linkage & Genetic Mapping',
              focus:
                'Connect Thomas Hunt Morgan’s fruit-fly experiments to chromosome behavior in meiosis, crossing-over recombination frequencies (centimorgans), and sex-linked inheritance.',
              readings: [
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 13 ("Modern Understandings of Inheritance").', url: 'https://openstax.org/details/books/biology-2e' },
                { type: 'OER', citation: 'Online Open Genetics (LibreTexts), Ch. 7 ("Linkage and Mapping").', url: 'https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'DNA Structure, Replication & the Central Dogma',
              focus:
                'Follow the discovery of DNA’s antiparallel double helix (Franklin, Wilkins, Watson, Crick), semi-conservative replication, leading/lagging strands, RNA polymerase transcription, introns/exons, and codon translation.',
              readings: [
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 14–15 ("DNA Structure and Function" & "Genes and Proteins").', url: 'https://openstax.org/details/books/biology-2e' },
                { type: 'Primary Source', citation: 'Watson, J. D. & Crick, F. H. C. (1953) & Franklin, R. E. & Gosling, R. G. (1953). Nature 171: 737–741.', url: 'https://doi.org/10.13140/rg.2.2.18362.96966' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Mutations, DNA Repair & Phenotypic Variation',
              focus:
                'Classify point substitutions (silent, missense, nonsense), frameshift indels, copy-number variants, and chromosomal rearrangements alongside cellular proofreading and mismatch-repair pathways.',
              readings: [
                { type: 'OER', citation: 'Online Open Genetics (LibreTexts), Ch. 4 ("Mutation and Variation").', url: 'https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)' },
                { type: 'Book', citation: 'Mukherjee, S. The Gene: An Intimate History, Part I–II.', url: 'https://doi.org/10.1186/s12052-016-0063-x' }
              ]
            }
          ],
          project:
            'Solve 3 multi-generation human pedigree puzzles (autosomal dominant, autosomal recessive, and X-linked recessive) and write a brief explanation of the diagnostic clues for each.'
        },
        resources: [
          { title: 'Online Open Genetics (Nickle & Barrette-Ng — LibreTexts OER)', url: 'https://bio.libretexts.org/Bookshelves/Genetics/Online_Open_Genetics_(Nickle_and_Barrette-Ng)', type: 'oer', note: 'Complete open-access college genetics textbook with practice problems', modules: [0, 1, 3] },
          { title: 'OpenStax Biology 2e — Genetics & Molecular Biology Chapters', url: 'https://openstax.org/details/books/biology-2e', type: 'oer', note: 'Peer-reviewed open textbook chapters 12–17 with clear illustrations', modules: [0, 1, 2] },
          { title: 'MIT OCW 7.03: Genetics', url: 'https://ocw.mit.edu/courses/7-03-genetics-fall-2004/', type: 'course', note: 'MIT’s flagship undergraduate genetics syllabus and problem sets', modules: [0, 1, 2] },
          { title: 'NHGRI — Talking Glossary of Genomic and Genetic Terms', url: 'https://www.genome.gov/genetics-glossary', type: 'other', note: 'NIH visual animations and audio explanations of core genetic concepts', modules: [2, 3] }
        ],
        recommendedBooks: [
          { title: 'Introduction to Genetic Analysis', author: 'Anthony J. F. Griffiths et al. (W. H. Freeman)', note: 'Premier, problem-rich undergraduate genetics textbook.' },
          { title: 'The Gene: An Intimate History', author: 'Siddhartha Mukherjee (Scribner)', note: 'Sweeping, deeply human narrative history of genetics.' }
        ],
        modules: [
          'Mendelian Inheritance, Pedigrees & Extensions of Mendel',
          'Chromosomes, Meiosis, Linkage & Genetic Mapping',
          'DNA Structure, Replication & the Central Dogma',
          'Mutations, DNA Repair & Phenotypic Variation'
        ]
      },
      {
        id: 'lib_gen_201',
        code: 'GEN 201',
        title: 'Molecular Genetics, Epigenetics & Gene Regulation',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Understand how identical DNA inside every cell builds neurons, liver cells, and skin—exploring operons, enhancers, chromatin folding, epigenetic marks, non-coding RNAs, and developmental evo-devo.',
        syllabus: {
          summary:
            'Modeled on Stanford and Harvard molecular genetics courses, this class answers one of biology’s deepest questions: how genomes regulate themselves. You will move from classic bacterial operons (lac/trp) to eukaryotic chromatin remodeling, DNA methylation, histone codes, microRNAs, and Hox genes sculpting animal body plans.',
          academicBasis: 'Modeled on Harvard MCB 60, Stanford BIO 82 & OpenStax Gene Expression',
          objectives: [
            'Compare prokaryotic operon regulation with combinatorial eukaryotic transcription factors and enhancers.',
            'Explain chromatin architecture, DNA methylation, histone acetylation, and X-chromosome inactivation.',
            'Understand non-coding RNAs (miRNA, siRNA, lncRNA) and Hox gene regulation in developmental biology.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Prokaryotic Operons & Eukaryotic Transcriptional Control',
              focus:
                'Study Jacob & Monod’s lac operon alongside eukaryotic promoters, distant enhancers looping through 3D space (TADs), and master transcription factors that orchestrate cell identity.',
              readings: [
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 16 ("Gene Expression").', url: 'https://openstax.org/details/books/biology-2e' },
                { type: 'Article', citation: 'Jacob, F. & Monod, J. (1961). "Genetic regulatory mechanisms in the synthesis of proteins." Journal of Molecular Biology 3(3): 318–356.', url: 'https://doi.org/10.1016/b978-0-12-131200-8.50010-1' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Chromatin, Epigenetics & X-Chromosome Inactivation',
              focus:
                'Explore how nucleosomes, histone tail modifications, and CpG DNA methylation turn genes on or off without altering DNA sequence—including genomic imprinting, calico-cat X-inactivation, and debunking hype around transgenerational epigenetics.',
              readings: [
                { type: 'Article', citation: 'Allis, C. D. & Jenuwein, T. (2016). "The molecular hallmarks of epigenetic control." Nature Reviews Genetics 17: 487–500.', url: 'https://doi.org/10.3410/f.726449204.793554912' },
                { type: 'Article', citation: 'Heard, E. & Martienssen, R. A. (2014). "Transgenerational Epigenetic Inheritance: Myths and Mechanisms." Cell 157(1): 95–109.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4020004/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Alternative Splicing & the World of Non-Coding RNAs',
              focus:
                'See how ~20,000 human protein-coding genes generate over 100,000 proteins via alternative splicing, and how microRNAs, RNA interference (RNAi), and long non-coding RNAs fine-tune gene networks.',
              readings: [
                { type: 'Article', citation: 'Bartel, D. P. (2018). "Metazoan MicroRNAs." Cell 173(1): 20–51.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6091663/' },
                { type: 'Book', citation: 'Alberts, B. et al. Molecular Biology of the Cell (7th ed.), Ch. 7 ("Control of Gene Expression").', url: 'https://doi.org/10.1086/380007' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Developmental Genetics & Evo-Devo (Hox Genes)',
              focus:
                'Discover how deeply conserved "toolkit genes" (Hox, Pax6, Sonic hedgehog) pattern embryos from fruit flies to humans, and how tiny mutations in regulatory switches drive dramatic evolutionary innovation.',
              readings: [
                { type: 'Book', citation: 'Carroll, S. B. Endless Forms Most Beautiful: The New Science of Evo Devo, Ch. 1–4.', url: 'https://doi.org/10.1098/rstb.2011.0007' },
                { type: 'Article', citation: 'Carroll, S. B. (2008). "Evo-Devo and an Expanding Evolutionary Synthesis: A Genetic Theory of Morphological Evolution." Cell 134(1): 25–36.', url: 'https://doi.org/10.1016/j.cell.2008.06.030' }
              ]
            }
          ],
          project:
            'Explain in a 2-page visual essay how a neuron and a skin cell in the same person can share 100% identical DNA yet look and behave completely differently.'
        },
        resources: [
          { title: 'OpenStax Biology 2e — Ch. 16 Gene Expression & Regulation', url: 'https://openstax.org/details/books/biology-2e', type: 'oer', note: 'Clear open-access walkthrough of operons, epigenetics, and RNA regulation', modules: [0, 1, 2] },
          { title: 'Learn.Genetics (University of Utah Genetic Science Learning Center)', url: 'https://learn.genetics.utah.edu/', type: 'oer', note: 'Beloved interactive animations of epigenetics, RNA, and cell signaling', modules: [1, 2, 3] },
          { title: 'PubMed Central (PMC) — Open-Access Epigenetics & RNA Reviews', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4020004/', type: 'journal', note: 'Landmark reviews on epigenetic inheritance and microRNA regulation', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'Endless Forms Most Beautiful: The New Science of Evo Devo', author: 'Sean B. Carroll (W. W. Norton)', note: 'Joyful, illuminating tour of developmental gene regulation.' },
          { title: 'The Epigenetics Revolution', author: 'Nessa Carey (Columbia University Press)', note: 'Clear scientific guide to chromatin, methylation, and cell identity.' }
        ],
        modules: [
          'Prokaryotic Operons & Eukaryotic Transcriptional Control',
          'Chromatin, Epigenetics & X-Chromosome Inactivation',
          'Alternative Splicing & the World of Non-Coding RNAs',
          'Developmental Genetics & Evo-Devo (Hox Genes)'
        ]
      },
      {
        id: 'lib_gen_210',
        code: 'GEN 210',
        title: 'Population Genetics, Genomics & Evolutionary Biology',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Scale up from single cells to whole species—mastering Hardy-Weinberg equilibrium, genetic drift, natural selection, genome-wide association studies (GWAS), and comparative genomics.',
        syllabus: {
          summary:
            'Modeled on UC Berkeley and Stanford population genetics, this core course connects allele-frequency math to modern whole-genome sequencing. You will analyze Hardy-Weinberg departures, selective sweeps (lactase persistence, high-altitude adaptation), neutral theory, GWAS Manhattan plots, and polygenic scores.',
          academicBasis: 'Modeled on Stanford BIO 101, UC Berkeley IB 160 & Open Population Genetics (Coop)',
          objectives: [
            'Use Hardy-Weinberg equilibrium as a null model to detect selection, drift, inbreeding, or migration.',
            'Interpret genomic signatures of positive selection, balancing selection (sickle-cell/malaria), and population bottlenecks.',
            'Critically read Genome-Wide Association Studies (GWAS) and understand limits of polygenic scores.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Allele Frequencies, Hardy-Weinberg & Genetic Drift',
              focus:
                'Derive p² + 2pq + q² = 1, explore random sampling drift in small populations, founder effects, bottlenecks, and Motoo Kimura’s Neutral Theory of Molecular Evolution.',
              readings: [
                { type: 'OER', citation: 'Coop, G. Population and Quantitative Genetics (UC Davis Open PDF Textbook), Ch. 1–3.', url: 'https://github.com/cooplab/popgen-notes' },
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 19 ("The Evolution of Populations").', url: 'https://openstax.org/details/books/biology-2e' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Natural Selection, Selective Sweeps & Human Adaptation',
              focus:
                'Examine directional, stabilizing, and balancing selection (heterozygote advantage in sickle-cell trait), plus classic human selective sweeps including lactase persistence (LCT) and Tibetan high-altitude adaptation (EPAS1).',
              readings: [
                { type: 'Article', citation: 'Huerta-Sánchez, E. et al. (2014). "Altitude adaptation in Tibetans caused by introgression of Denisovan-like DNA." Nature 512: 194–197.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4134395/' },
                { type: 'Article', citation: 'Tishkoff, S. A. et al. (2007). "Convergent adaptation of human lactase persistence in Africa and Europe." Nature Genetics 39: 31–40.', url: 'https://doi.org/10.3410/f.1058789.509751' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Whole-Genome Sequencing, GWAS & Polygenic Traits',
              focus:
                'Learn how next-generation sequencing works, how GWAS scans millions of SNPs for complex traits (height, heart disease), and why environmental confounding and European-ancestry bias limit polygenic score portability.',
              readings: [
                { type: 'Article', citation: 'Martin, A. R. et al. (2019). "Clinical use of current polygenic risk scores may exacerbate health disparities." Nature Genetics 51: 584–591.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6563838/' },
                { type: 'OER', citation: 'NHGRI — Genome-Wide Association Studies (GWAS) Fact Sheet.', url: 'https://www.genome.gov/about-genomics/fact-sheets/Genome-Wide-Association-Studies-Fact-Sheet' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Comparative Genomics, Phylogenetics & Conservation Genetics',
              focus:
                'Compare genomes across the tree of life (conserved synteny, gene duplications, transposons) and see how conservation geneticists manage inbreeding depression in endangered wildlife like Florida panthers and cheetahs.',
              readings: [
                { type: 'OER', citation: 'OpenStax Biology 2e, Ch. 17 ("Biotechnology and Genomics").', url: 'https://openstax.org/details/books/biology-2e' },
                { type: 'Book', citation: 'Nielsen, R. & Slatkin, M. An Introduction to Population Genetics: Theory and Applications.', url: 'https://doi.org/10.7717/peerj.281' }
              ]
            }
          ],
          project:
            'Look up one human adaptive trait (lactase persistence, EPAS1 high altitude, or skin pigmentation genetics) and summarize its selective pressure, key gene(s), and evolutionary history.'
        },
        resources: [
          { title: 'Graham Coop (UC Davis) — Population and Quantitative Genetics (Free Open Textbook)', url: 'https://github.com/cooplab/popgen-notes', type: 'oer', note: 'Widely used university open textbook on drift, selection, and GWAS', modules: [0, 1, 2] },
          { title: 'NHGRI — Genomics Fact Sheets & Human Genome Project History', url: 'https://www.genome.gov/about-genomics/fact-sheets', type: 'oer', note: 'Clear NIH scientific primers on sequencing, GWAS, and comparative genomics', modules: [2, 3] },
          { title: 'PubMed Central (PMC) — Open-Access Human Adaptation & GWAS Papers', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4134395/', type: 'journal', note: 'Landmark papers on Tibetan EPAS1 Denisovan introgression and GWAS equity', modules: [1, 2] }
        ],
        recommendedBooks: [
          { title: 'An Introduction to Population Genetics: Theory and Applications', author: 'Rasmus Nielsen & Montgomery Slatkin (Sinauer)', note: 'Crisp, authoritative UC Berkeley population genetics text.' },
          { title: 'She Has Her Mother’s Laugh: The Powers, Perversions, and Potential of Heredity', author: 'Carl Zimmer (Dutton)', note: 'Masterful science journalism on heredity, genomics, and human variation.' }
        ],
        modules: [
          'Allele Frequencies, Hardy-Weinberg & Genetic Drift',
          'Natural Selection, Selective Sweeps & Human Adaptation',
          'Whole-Genome Sequencing, GWAS & Polygenic Traits',
          'Comparative Genomics, Phylogenetics & Conservation Genetics'
        ]
      },
      {
        id: 'lib_gen_401',
        code: 'GEN 401',
        title: 'Senior Capstone: Genomic Case Study & Literature Synthesis',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Synthesize molecular, population, and applied genetics by exploring a real gene or genomic dataset using public NIH bioinformatics portals (NCBI Gene, OMIM, ClinVar) and authoring a structured scientific brief.',
        syllabus: {
          summary:
            'Modeled on undergraduate genetics capstones, this project lets you pick a real human, plant, or ancient-DNA gene of interest (e.g., BRCA1, LCT, FOXP2, EPAS1), explore its sequence, expression, evolutionary history, and clinical/ethical significance in public NCBI databases, and author a polished 5-page Gene & Genome Dossier.',
          academicBasis: 'Modeled on Stanford & MIT Undergraduate Genetics Senior Capstones & NCBI Bioinformatics',
          objectives: [
            'Navigate public genomic databases (NCBI Gene, MedlinePlus Genetics, OMIM, Ensembl).',
            'Synthesize molecular mechanism, evolutionary selection, and human/ecological impact for a chosen gene.',
            'Communicate complex genomic evidence accurately without genetic determinism.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–4',
              topic: 'Selecting a Gene or Genomic Question & Database Exploration',
              focus:
                'Choose a focal gene or genomic phenomenon and inspect its chromosomal locus, protein function, and tissue expression on NCBI Gene and MedlinePlus Genetics.',
              readings: [
                { type: 'OER', citation: 'NCBI Gene & MedlinePlus Genetics — Public Genomic Reference Portals.', url: 'https://medlineplus.gov/genetics/' }
              ]
            },
            {
              weeks: 'Weeks 5–8',
              topic: 'Molecular Mechanism, Variation & Evolutionary History',
              focus:
                'Review 6–8 primary peer-reviewed papers tracing how variants in your gene affect phenotype, how selection acted on it across populations, or how it is studied with CRISPR.',
              readings: [
                { type: 'OER', citation: 'PubMed Central (PMC) — Primary Genetics Research Literature.', url: 'https://pmc.ncbi.nlm.nih.gov/' }
              ]
            },
            {
              weeks: 'Weeks 9–12',
              topic: 'Writing the Gene & Genome Dossier',
              focus:
                'Produce a clear 5-page scientific dossier featuring molecular summary, evolutionary context, ethical considerations, and curated bibliography.',
              readings: [
                { type: 'OER', citation: 'NHGRI — Ethical, Legal and Social Implications (ELSI) Research Program.', url: 'https://www.genome.gov/Funded-Programs-Projects/ELSI-Research-Program-ethical-legal-social-implications' }
              ]
            }
          ],
          project:
            'Author a 5-page Gene & Genome Dossier profiling one chosen gene from its chromosomal locus and protein function to its evolutionary and ethical significance.'
        },
        resources: [
          { title: 'MedlinePlus Genetics (NIH) — Authoritative Gene & Condition Profiles', url: 'https://medlineplus.gov/genetics/', type: 'oer', note: 'Clear, peer-reviewed NIH reference on thousands of human genes', modules: [0, 1] },
          { title: 'NHGRI — ELSI (Ethical, Legal & Social Implications) Hub', url: 'https://www.genome.gov/Funded-Programs-Projects/ELSI-Research-Program-ethical-legal-social-implications', type: 'article', note: 'Frameworks for ethical genomic communication and privacy', modules: [2] }
        ],
        recommendedBooks: [
          { title: 'A Brief History of Everyone Who Ever Lived', author: 'Adam Rutherford (The Experiment)', note: 'Witty, rigorous model of communicating genomics accurately to the public.' }
        ],
        modules: [
          'Selecting a Gene or Genomic Question & Database Exploration',
          'Molecular Mechanism, Variation & Evolutionary History',
          'Writing the Gene & Genome Dossier'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_gen_305',
        code: 'GEN 305',
        title: 'Human Medical Genetics & Genetic Counseling Foundations',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore how genetic variation impacts human health—single-gene disorders, cancer oncogenes, pharmacogenomics, carrier screening, and compassionate, non-directive genetic counseling.',
        syllabus: {
          summary:
            'Modeled on Johns Hopkins and Stanford human genetics courses, this elective examines Mendelian disorders (cystic fibrosis, Huntington’s, sickle-cell), chromosomal aneuploidies, somatic cancer genetics (BRCA1/2, p53), pharmacogenomics, and the ethical art of non-directive genetic counseling.',
          academicBasis: 'Modeled on Stanford Human Genetics, MedlinePlus Genetics & Thompson & Thompson',
          objectives: [
            'Distinguish germline vs. somatic mutations, penetrance, and variable expressivity in human disease.',
            'Understand oncogenes, tumor-suppressor genes (Knudson’s two-hit hypothesis), and targeted cancer genomics.',
            'Explain pharmacogenomics and the ethical principles of non-directive genetic counseling and GINA privacy protections.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Single-Gene Disorders, Penetrance & Chromosomal Conditions',
              focus:
                'Examine cystic fibrosis (CFTR), sickle-cell anemia, fragile X trinucleotide repeats, Down syndrome (trisomy 21), and why identical mutations can show variable expressivity.',
              readings: [
                { type: 'OER', citation: 'MedlinePlus Genetics (NIH) — Help Me Understand Genetics Handbook.', url: 'https://medlineplus.gov/genetics/understanding/' },
                { type: 'Book', citation: 'Nussbaum, R. L., McInnes, R. R. & Willard, H. F. Thompson & Thompson Genetics in Medicine (8th ed.), Ch. 7.', url: 'https://doi.org/10.4103/0974-620x.106092' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Cancer Genetics: Oncogenes, Tumor Suppressors & Precision Oncology',
              focus:
                'Study Knudson’s two-hit hypothesis, TP53 ("guardian of the genome"), hereditary BRCA1/BRCA2 DNA-repair pathways, and how tumor sequencing guides targeted therapies.',
              readings: [
                { type: 'Article', citation: 'Hanahan, D. (2022). "Hallmarks of Cancer: New Dimensions." Cancer Discovery 12(1): 31–46.', url: 'https://doi.org/10.1158/2159-8290.cd-21-1059' },
                { type: 'OER', citation: 'National Cancer Institute (NCI) — The Genetics of Cancer.', url: 'https://www.cancer.gov/about-cancer/causes-prevention/genetics' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Pharmacogenomics & Direct-to-Consumer Testing',
              focus:
                'See how CYP450 enzyme variants change medication metabolism (warfarin, clopidogrel, SSRIs), and critically evaluate the limits, false positives, and privacy risks of consumer DNA tests.',
              readings: [
                { type: 'Article', citation: 'Relling, M. V. & Evans, W. E. (2015). "Pharmacogenomics in the clinic." Nature 526: 343–350.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4711261/' },
                { type: 'OER', citation: 'NHGRI — Direct-to-Consumer Genomic Testing Fact Sheet.', url: 'https://www.genome.gov/about-genomics/fact-sheets' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Genetic Counseling, Variants of Uncertain Significance & Privacy (GINA)',
              focus:
                'Explore how genetic counselors communicate probability compassionately without coercion, navigate Variants of Uncertain Significance (VUS), and uphold legal protections like the Genetic Information Nondiscrimination Act (GINA).',
              readings: [
                { type: 'Article', citation: 'Resta, R. et al. (2006). "A New Definition of Genetic Counseling: National Society of Genetic Counselors’ Task Force Report." Journal of Genetic Counseling 15(2): 77–83.', url: 'https://doi.org/10.1007/s10897-005-9014-3' },
                { type: 'OER', citation: 'NHGRI — Genetic Discrimination & GINA Law Overview.', url: 'https://www.genome.gov/about-genomics/policy-issues/Genetic-Discrimination' }
              ]
            }
          ],
          project:
            'Write a 2-page plain-language patient-education guide explaining what a "Variant of Uncertain Significance (VUS)" means and why genetic testing is probabilistic rather than destiny.'
        },
        resources: [
          { title: 'MedlinePlus Genetics — Help Me Understand Genetics (Free NIH Handbook)', url: 'https://medlineplus.gov/genetics/understanding/', type: 'oer', note: 'Crystal-clear open reference on inheritance, mutations, and genetic counseling', modules: [0, 2, 3] },
          { title: 'National Cancer Institute (NCI) — The Genetics of Cancer', url: 'https://www.cancer.gov/about-cancer/causes-prevention/genetics', type: 'article', note: 'Authoritative overview of oncogenes, tumor suppressors, and hereditary syndromes', modules: [1] }
        ],
        recommendedBooks: [
          { title: 'Thompson & Thompson Genetics in Medicine', author: 'Robert L. Nussbaum, Roderick R. McInnes & Huntington F. Willard (Elsevier)', note: 'Standard medical genetics textbook.' }
        ],
        modules: [
          'Single-Gene Disorders, Penetrance & Chromosomal Conditions',
          'Cancer Genetics: Oncogenes, Tumor Suppressors & Precision Oncology',
          'Pharmacogenomics & Direct-to-Consumer Testing',
          'Genetic Counseling, Variants of Uncertain Significance & Privacy (GINA)'
        ]
      },
      {
        id: 'lib_gen_315',
        code: 'GEN 315',
        title: 'Ancient DNA (aDNA) & Paleogenomics',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Bridge genetics and archaeology—exploring how ultra-clean labs extract 100,000-year-old DNA from petrous bones and cave dirt to reconstruct Neanderthal genomes, Ice Age migrations, and ancient plagues.',
        syllabus: {
          summary:
            'Modeled on Max Planck Institute for Evolutionary Anthropology (Svante Pääbo) and Harvard’s David Reich lab, this course dives into the paleogenomics revolution. You will learn why ancient DNA fragments and deaminates over millennia, how sedimentary DNA recovers genomes without bones, how aDNA transformed our view of human migrations and ancient pathogens (Black Death), and the ethical guidelines governing ancestral sampling.',
          academicBasis: 'Modeled on Max Planck EVA (Svante Pääbo) & Harvard Ancient DNA Seminars',
          objectives: [
            'Explain postmortem DNA damage (fragmentation, cytosine deamination) and contamination safeguards in cleanrooms.',
            'Understand how ancient genomes revealed Neanderthal/Denisovan admixture, European Steppe migrations, and peopling of the Americas.',
            'Apply global ethical standards for consulting descendant communities before sampling ancestral remains.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'Ancient DNA Chemistry, Petrous Bones & Sedimentary DNA',
              focus:
                'Study why ancient DNA breaks into 40–70 bp fragments with characteristic C→T damage at ends (which actually authenticates ancient origin!), why the inner-ear petrous bone preserves rich DNA, and how scientists extract hominin DNA directly from cave sediments.',
              readings: [
                { type: 'Article', citation: 'Orlando, L. et al. (2021). "Ancient DNA analysis." Nature Reviews Methods Primers 1: 14.', url: 'https://doi.org/10.1038/s43586-020-00011-0' },
                { type: 'Article', citation: 'Slon, V. et al. (2017). "Neandertal and Denisovan DNA from Pleistocene sediments." Science 356(6338): 605–608.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5924782/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Archaic Hominin Genomes: Neanderthals & Denisovans',
              focus:
                'Follow Svante Pääbo’s Nobel Prize–winning sequencing of the Neanderthal genome, the discovery of Denisovans in Siberia, "Denny" (a first-generation Neanderthal–Denisovan hybrid), and surviving archaic immune/altitude alleles in modern people.',
              readings: [
                { type: 'Article', citation: 'Green, R. E. et al. (2010). "A Draft Sequence of the Neandertal Genome." Science 328(5979): 710–722.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5100745/' },
                { type: 'Book', citation: 'Pääbo, S. Neanderthal Man: In Search of Lost Genomes.', url: 'https://doi.org/10.1556/2065.184.2023.1.9' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Ancient Migrations & Paleomicrobiology (Ancient Plagues)',
              focus:
                'Trace how ancient genomes resolved debates over the Neolithic farming wave, Bronze Age Bell Beakers, and the peopling of the Americas—while reconstructing ancient Yersinia pestis (Black Death) and smallpox genomes from teeth.',
              readings: [
                { type: 'Article', citation: 'Spyrou, M. A. et al. (2022). "The source of the Black Death in fourteenth-century central Eurasia." Nature 606: 718–724.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9217749/' },
                { type: 'Book', citation: 'Reich, D. Who We Are and How We Got Here: Ancient DNA and the New Science of the Human Past.', url: 'https://doi.org/10.1353/hub.2017.0036' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Ethics of Ancient DNA & Indigenous Governance',
              focus:
                'Critically examine destructive sampling of skeletal remains, extractive "helicopter science," and global community-centered ethical protocols ensuring Indigenous and local stewardship over ancestral genomic data.',
              readings: [
                { type: 'Article', citation: 'Alpaslan-Roodenberg, S. et al. (2021). "Ethics of DNA Research on Human Remains: Five Globally Applicable Guidelines." Nature 599: 41–46.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8648573/' },
                { type: 'Article', citation: 'Claw, K. G. et al. (2018). "A framework for enhancing ethical genomic research with Indigenous communities." Nature Communications 9: 2957.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6063854/' }
              ]
            }
          ],
          project:
            'Write a 2-page synthesis showing how one ancient DNA study complemented (or complicated!) traditional archaeological evidence.'
        },
        resources: [
          { title: 'PubMed Central (PMC) — Open-Access Landmark Ancient DNA Papers', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5100745/', type: 'journal', note: 'Read the original Neanderthal genome, sediment DNA, Black Death, and aDNA ethics papers', modules: [0, 1, 2, 3] },
          { title: 'Nobel Prize Lecture — Svante Pääbo (Paleogenomics)', url: 'https://www.nobelprize.org/prizes/medicine/2022/paabo/lecture/', type: 'video', note: 'Svante Pääbo’s clear, thrilling Nobel lecture on sequencing extinct hominins', modules: [0, 1] }
        ],
        recommendedBooks: [
          { title: 'Neanderthal Man: In Search of Lost Genomes', author: 'Svante Pääbo (Basic Books)', note: 'Nobel laureate’s gripping lab memoir of founding paleogenomics.' },
          { title: 'Origin: A Genetic History of the Americas', author: 'Jennifer Raff (Twelve)', note: 'Ethical, deeply readable synthesis of ancient DNA and archaeology in the Americas.' }
        ],
        modules: [
          'Ancient DNA Chemistry, Petrous Bones & Sedimentary DNA',
          'Archaic Hominin Genomes: Neanderthals & Denisovans',
          'Ancient Migrations & Paleomicrobiology (Ancient Plagues)',
          'Ethics of Ancient DNA & Indigenous Governance'
        ]
      },
      {
        id: 'lib_gen_325',
        code: 'GEN 325',
        title: 'Gene Editing (CRISPR), Synthetic Biology & Bioethics',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore how bacterial immune systems became precision genome editors—studying CRISPR-Cas9, base and prime editing, gene therapies for sickle-cell disease, gene drives, and urgent bioethical boundaries.',
        syllabus: {
          summary:
            'Modeled on UC Berkeley (Innovative Genomics Institute / Jennifer Doudna) and Broad Institute courses, this elective unpacks the molecular mechanics of CRISPR-Cas9, next-generation base/prime editing, somatic gene therapy breakthroughs, agricultural resilience, and the bioethical governance of germline editing and ecological gene drives.',
          academicBasis: 'Modeled on UC Berkeley Innovative Genomics Institute (IGI) & MIT Synthetic Biology',
          objectives: [
            'Explain how guide RNA directs Cas9 endonuclease to target DNA and how cells repair breaks via NHEJ vs. HDR.',
            'Compare Cas9 double-strand cutting with precision base editing and prime editing.',
            'Evaluate ethical and governance distinctions between somatic gene therapy, heritable germline editing, and ecological gene drives.'
          ],
          weeklyPlan: [
            {
              weeks: 'Weeks 1–3',
              topic: 'From Bacterial Immunity to CRISPR-Cas9 Genome Editing',
              focus:
                'Trace how microbes use CRISPR spacers to remember viruses, how Doudna & Charpentier engineered programmable single-guide RNAs (sgRNA), and how NHEJ knockouts vs. HDR templated edits work.',
              readings: [
                { type: 'Article', citation: 'Jinek, M. et al. (2012). "A Programmable Dual-RNA–Guided DNA Endonuclease in Adaptive Bacterial Immunity." Science 337(6096): 816–821.', url: 'https://doi.org/10.3410/f.717951303.793456603' },
                { type: 'OER', citation: 'Innovative Genomics Institute (UC Berkeley) — CRISPRpedia Free Online Textbook.', url: 'https://innovativegenomics.org/crisprpedia/' }
              ]
            },
            {
              weeks: 'Weeks 4–6',
              topic: 'Next-Generation Precision: Base Editing, Prime Editing & Epigenome Editing',
              focus:
                'Explore David Liu’s base editors (changing single letters without cutting both DNA strands), prime editing ("search-and-replace" for genomes), CRISPRi/a transcriptional control, and delivery challenges (LNPs, AAVs).',
              readings: [
                { type: 'Article', citation: 'Anzalone, A. V., Koblan, L. W. & Liu, D. R. (2020). "Genome editing with CRISPR–Cas nucleases, base editors, transposases and prime editors." Nature Biotechnology 38: 824–844.', url: 'https://doi.org/10.1038/s41587-020-0561-9' },
                { type: 'OER', citation: 'Innovative Genomics Institute — CRISPRpedia: Modern Editing Tools.', url: 'https://innovativegenomics.org/crisprpedia/' }
              ]
            },
            {
              weeks: 'Weeks 7–9',
              topic: 'Gene Therapies, Sickle-Cell Breakthroughs & Climate-Resilient Crops',
              focus:
                'Examine the first FDA-approved CRISPR therapy for sickle-cell disease (reactivating fetal hemoglobin via BCL11A), CAR-T cancer immunotherapy, drought-tolerant crops, and global access/pricing equity.',
              readings: [
                { type: 'Article', citation: 'Frangoul, H. et al. (2021). "CRISPR-Cas9 Gene Editing for Sickle Cell Disease and β-Thalassemia." New England Journal of Medicine 384: 252–260.', url: 'https://doi.org/10.1016/s0145-2126(19)30235-8' },
                { type: 'OER', citation: 'Innovative Genomics Institute — Clinical Trials Tracker & Agricultural CRISPR.', url: 'https://innovativegenomics.org/crisprpedia/' }
              ]
            },
            {
              weeks: 'Weeks 10–12',
              topic: 'Bioethics: Germline Editing, Gene Drives & Governance',
              focus:
                'Debate the bright ethical line between somatic therapy (affecting one consenting patient) and heritable germline editing, ecological gene drives targeting malaria-carrying mosquitoes, and international governance.',
              readings: [
                { type: 'Article', citation: 'Lander, E. S. et al. (2019). "Adopt a moratorium on heritable genome editing." Nature 567: 165–168.', url: 'https://doi.org/10.1038/d41586-019-00726-5' },
                { type: 'Book', citation: 'Doudna, J. A. & Sternberg, S. H. A Crack in Creation: Gene Editing and the Unthinkable Power to Control Evolution.', url: 'https://doi.org/10.1096/fj.181202ufm' }
              ]
            }
          ],
          project:
            'Write a 2-page policy brief evaluating either somatic CRISPR therapy pricing/access or the ecological risks vs. benefits of a malaria-mosquito gene drive.'
        },
        resources: [
          { title: 'CRISPRpedia (UC Berkeley Innovative Genomics Institute — Free Open Textbook)', url: 'https://innovativegenomics.org/crisprpedia/', type: 'oer', note: 'Beautifully illustrated open textbook on CRISPR science, medicine, and ethics', modules: [0, 1, 2, 3] },
          { title: 'Innovative Genomics Institute (YouTube)', url: 'https://www.youtube.com/@InnovativeGenomicsInstitute', type: 'video', note: 'Clear 3D animations and lectures from Jennifer Doudna’s institute', modules: [0, 1, 2] }
        ],
        recommendedBooks: [
          { title: 'A Crack in Creation: Gene Editing and the Unthinkable Power to Control Evolution', author: 'Jennifer A. Doudna & Samuel H. Sternberg (Houghton Mifflin)', note: 'Co-discoverer’s lucid, candid guide to CRISPR and its ethical dilemmas.' },
          { title: 'The Code Breaker', author: 'Walter Isaacson (Simon & Schuster)', note: 'Narrative biography of Jennifer Doudna and the CRISPR revolution.' }
        ],
        modules: [
          'From Bacterial Immunity to CRISPR-Cas9 Genome Editing',
          'Next-Generation Precision: Base Editing, Prime Editing & Epigenome Editing',
          'Gene Therapies, Sickle-Cell Breakthroughs & Climate-Resilient Crops',
          'Bioethics: Germline Editing, Gene Drives & Governance'
        ]
      }
    ]
  });
})(window);
