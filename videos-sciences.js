/* ==========================================================================
   Curio — Curated Video Lectures & Documentaries:
   Botany, Oceanography, Psychology, Psychiatry & Genetics
   ========================================================================== */

(function (global) {
  'use strict';

  const { yt, nf, pv, hbo, v } = global.CurioVideoHelpers || {};
  if (!yt || typeof global.CurioAttachVideos !== 'function') return;

  const SCIENCES_VIDEOS = {
    // ==================== BOTANY (10 Classes) ====================
    lib_bot_101: [
      [
        v('Plant Cells: Crash Course Biology #6', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=9UvlqAVCoqY'),
        v('kingdom of plants - Sir David Attenborough', 'jota ka', 'YouTube', 'https://www.youtube.com/watch?v=9tgpy9yQF8s')
      ],
      [
        v('Xylem and Phloem - Transport in Plants | Biology | FreeAnimatedEducation', 'Free Animated Education', 'YouTube', 'https://www.youtube.com/watch?v=DhyYtT1K844')
      ],
      [
        v('Carnivorous pitcher plants: Flesh-eaters at Kew Gardens | Dig Deeper episode 18 | Kew', 'Royal Botanic Gardens, Kew', 'YouTube', 'https://www.youtube.com/watch?v=MU7qBDBcE_o')
      ],
      [
        v('The Structure of Wood and Ring Anomalies', 'Professor Dave Explains', 'YouTube', 'https://www.youtube.com/watch?v=QoWzlcbyNWM')
      ]
    ],
    lib_bot_102: [
      [
        v('When Trees Took Over the World', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=UrwMUQbUR30')
      ],
      [
        v('When the Rainforests Collapsed', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=sFHTA8dKceI')
      ],
      [
        v('Botany by Boat in New York City', 'Crime Pays But Botany Doesn\'t', 'YouTube', 'https://www.youtube.com/watch?v=6wIdCTn2lZY')
      ],
      [
        v('When Did the First Flower Bloom?', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=13aUo5fEjNY'),
        v('Amazing! Giant waterlillies in the Amazon - The Private Life of Plants - David Attenborough  - BBC wildlife', 'BBC Studios', 'YouTube', 'https://www.youtube.com/watch?v=igkjcuw_n_U')
      ]
    ],
    lib_bot_201: [
      [
        v('Types of Photosynthesis in Plants: C3, C4, and CAM', 'Professor Dave Explains', 'YouTube', 'https://www.youtube.com/watch?v=8oodcy8SEBk')
      ],
      [
        v('How Trees Bend the Laws of Physics', 'Veritasium', 'YouTube', 'https://www.youtube.com/watch?v=BickMFHAZR0')
      ],
      [
        v('GCSE Biology - Plant Hormones - Tropisms & Auxins', 'Cognito', 'YouTube', 'https://www.youtube.com/watch?v=rKHIfsHX1aA')
      ],
      [
        v('Photoperiodism  | Plant Biology | Khan Academy', 'Khan Academy', 'YouTube', 'https://www.youtube.com/watch?v=AQf3gKTCffs')
      ]
    ],
    lib_bot_210: [
      [
        v('Intro to Identifying Flowering Plants', 'Crime Pays But Botany Doesn\'t', 'YouTube', 'https://www.youtube.com/watch?v=Z314Njbw5k0')
      ],
      [
        v('Learn To Identify Plants | ASTERACEAE (Sunflower family)', 'Nature Clearly', 'YouTube', 'https://www.youtube.com/watch?v=QR-RGxXaioE')
      ],
      [
        v('Learn to Identify Plants | BRASSICACEAE (Mustard Family)', 'Nature Clearly', 'YouTube', 'https://www.youtube.com/watch?v=Ezgqauguwcw')
      ],
      [
        v('Kew’s Herbarium', 'Royal Botanic Gardens, Kew', 'YouTube', 'https://www.youtube.com/watch?v=5BXcB63N5Rk')
      ]
    ],
    lib_bot_220: [
      [
        v('Serpentine Ecology: Wacky soils build glorious places!', 'CNPS North Coast', 'YouTube', 'https://www.youtube.com/watch?v=_RBqXB7l6Q4')
      ],
      [
        v('The Botany & Adaptation of Cupressus: Serotinous Cones, Scale Foliage & Fire Ecology | Scio', 'Scio', 'YouTube', 'https://www.youtube.com/watch?v=H5BYQXG3q-Y')
      ],
      [
        v('Fantastic Fungi 🍄 🖤 (2019 Documentary)', 'Mushy Lov3n69 🍄🖤', 'YouTube', 'https://www.youtube.com/watch?v=_l5-0NusgXo'),
        v('Merlin Sheldrake - How Fungi Make our Worlds', 'Bioneers', 'YouTube', 'https://www.youtube.com/watch?v=ZRFmCXBv5R4')
      ],
      [
        v('Beyond the Gardens: Millennium Seed Bank Partnership', 'Royal Botanic Gardens, Kew', 'YouTube', 'https://www.youtube.com/watch?v=KvL3B9594Vk')
      ]
    ],
    lib_bot_401: [
      [
        v('Start learning how to identify plants | Identifying on iNaturalist, Part 2', 'iNaturalist', 'YouTube', 'https://www.youtube.com/watch?v=leDTjupNpVA')
      ],
      [
        v('Herbarium At Home: A Beginner\'s Guide', 'New York Botanical Garden', 'YouTube', 'https://www.youtube.com/watch?v=2kEbCaTe8XM')
      ],
      [
        v('The Nature Journal Connection, Episode 1:  Introduction to Nature Journaling', 'John Muir Laws', 'YouTube', 'https://www.youtube.com/watch?v=0Fb65ZOjBDA')
      ]
    ],
    lib_bot_305: [
      [
        v('Michael Pollan: "Cannabis, The Importance of Forgetting, and the Botany of Desire"', 'UC Berkeley Events', 'YouTube', 'https://www.youtube.com/watch?v=S7QA7Ae1ENA'),
        v('How Did Humans Domesticate Corn?', 'Neon Rush', 'YouTube', 'https://www.youtube.com/watch?v=CmSOqTBTNJk')
      ],
      [
        v('Stimulating Beverages: An Ethnobotanical History of Coffee & Chocolate', '73rdStProductions', 'YouTube', 'https://www.youtube.com/watch?v=8qMJx_6pfRo')
      ],
      [
        v('100 Medicinal Plants  Names And Their Uses | Blissed Zone', 'Blissed Zone', 'YouTube', 'https://www.youtube.com/watch?v=yp58geKmdYE')
      ],
      [
        v('Robin Wall Kimmerer on Reciprocity & the Living World', 'Sounds True', 'YouTube', 'https://www.youtube.com/watch?v=YsyAGlRsazE')
      ]
    ],
    lib_bot_315: [
      [
        v('Maria Sibylla Merian: The woman who changed science forever | BBC Ideas', 'BBC Ideas', 'YouTube', 'https://www.youtube.com/watch?v=-5PyrJUmKXM')
      ],
      [
        v('How to draw a REALISTIC LEAF with just a pencil!🍃 | Botanical art for beginners | Graphite art tips', 'Vlada Repina Art', 'YouTube', 'https://www.youtube.com/watch?v=xi0eABFd7IU')
      ],
      [
        v('How to Dissect a Flower for Botanical Drawing | Step-by-Step Tutorial', 'Domestika English', 'YouTube', 'https://www.youtube.com/watch?v=C1BJVAYJHmM')
      ],
      [
        v('How To Mix Natural Greens With Watercolor | Shayda Shorts', 'Shayda Campbell', 'YouTube', 'https://www.youtube.com/watch?v=o-qvhYUH8Hs')
      ]
    ],
    lib_bot_325: [
      [
        v('How tall can a tree grow? - Valentin Hammoudi', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=vvtPJKWUb2g')
      ],
      [
        v('HOW TO DISTINGUISH BETWEEN PINE, SPRUCE, FIR, and LARCH | CONIFER ID', 'Nicklas Baran', 'YouTube', 'https://www.youtube.com/watch?v=r4Qw3ecGw9o')
      ],
      [
        v('How to Identify ANY Tree in the Winter', 'Feral Foraging', 'YouTube', 'https://www.youtube.com/watch?v=lBcIQ75Nkko')
      ],
      [
        v('What SF and Oakland are doing to increase their tree canopy in most vulnerable areas', 'ABC7 News Bay Area', 'YouTube', 'https://www.youtube.com/watch?v=Ts2HjRqF_oA')
      ]
    ],
    lib_bot_335: [
      [
        v('When Giant Fungi Ruled', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=-G64DagHuOg')
      ],
      [
        v('5 Steps to Identify a Mushroom (Using Spore Prints)', 'Garrett Kopp', 'YouTube', 'https://www.youtube.com/watch?v=cMz-GPl_b_4')
      ],
      [
        v('Lichen Biology', 'Harvard Museum of Natural History', 'YouTube', 'https://www.youtube.com/watch?v=wFcgrY9oizc')
      ],
      [
        v('Merlin Sheldrake - How Fungi Make our Worlds', 'Bioneers', 'YouTube', 'https://www.youtube.com/watch?v=ZRFmCXBv5R4')
      ]
    ],

    // ==================== OCEANOGRAPHY (10 Classes) ====================
    lib_ocn_101: [
      [
        v('How One Brilliant Woman Mapped the Secrets of the Ocean Floor | Short Film Showcase', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=vE2FK0B7gPo'),
        v('Blue Planet II in 4K Narrated By Sir David Attenborough | BBC Earth', 'BBC Earth', 'YouTube', 'https://www.youtube.com/watch?v=fPzadO3WXdk')
      ],
      [
        v('Oceanography: Ocean Temperature, salinity & density', 'Earth Science Classroom', 'YouTube', 'https://www.youtube.com/watch?v=4YnHgOVRZH0')
      ],
      [
        v('How do ocean currents work? - Jennifer Verduin', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=p4pWafuvdrY')
      ],
      [
        v('Our Planet | Coastal Seas | FULL EPISODE | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=r9PeYPHdpNo')
      ]
    ],
    lib_ocn_102: [
      [
        v('Magnetic Striping and Seafloor Spreading', 'Science and Nature with Thomas Stevenson', 'YouTube', 'https://www.youtube.com/watch?v=JJEZ3Vizdww')
      ],
      [
        v('Seafloor Mapping: The Foundation for Ocean Exploration', 'NOAA Ocean Exploration', 'YouTube', 'https://www.youtube.com/watch?v=cpHr1MKIn2c')
      ],
      [
        v('Giant Black Smoker Hydrothermal Vent | Nautilus Live', 'EVNautilus', 'YouTube', 'https://www.youtube.com/watch?v=KtFFmDGIsa4')
      ],
      [
        v('How Do We Record Past Climate?:  A Dive into Ice Cores & Foraminifera Paleontology', 'Nature Time Services', 'YouTube', 'https://www.youtube.com/watch?v=W4Bb5lJrA3I')
      ]
    ],
    lib_ocn_201: [
      [
        v('Surface currents, the Ekman spiral, and Ekman transport', 'SciencePrimer', 'YouTube', 'https://www.youtube.com/watch?v=KBKmKI3tl4Q')
      ],
      [
        v('NASA | Perpetual Ocean', 'NASA Goddard', 'YouTube', 'https://www.youtube.com/watch?v=CCmTY0PKGDs')
      ],
      [
        v('The Atlantic Meridional Overturning Circulation (AMOC): What Is It and Why Is It So Important?', 'National Oceanography Centre', 'YouTube', 'https://www.youtube.com/watch?v=KTnhtQ2YtGo')
      ],
      [
        v('How science explains monster waves', 'Physics Girl', 'YouTube', 'https://www.youtube.com/watch?v=8Zpi9V0_5tw')
      ]
    ],
    lib_ocn_210: [
      [
        v('Ocean Salinity Simplified', 'Jon Bergmann', 'YouTube', 'https://www.youtube.com/watch?v=6EJ6ZhTx1OA')
      ],
      [
        v('Can the ocean run out of oxygen? - Kate Slabosky', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=ovl_XbgmCbw')
      ],
      [
        v('Ocean Acidification', 'Bozeman Science', 'YouTube', 'https://www.youtube.com/watch?v=fgBozLCGUHY')
      ],
      [
        v('The Marine Carbon Cycle Explained', 'Natural World Facts', 'YouTube', 'https://www.youtube.com/watch?v=RbVRwlNutCo')
      ]
    ],
    lib_ocn_220: [
      [
        v('Why We Owe Our Lives to Phytoplankton', 'SciShow', 'YouTube', 'https://www.youtube.com/watch?v=fS422O4SLc4')
      ],
      [
        v('The Greatest Animal Migration On Earth Happens Every Night In The Ocean! | Into The Deep', 'Monterey Bay Aquarium', 'YouTube', 'https://www.youtube.com/watch?v=4LrD-r0K_O0')
      ],
      [
        v('My Octopus Teacher | Official Trailer | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=3s0LTDhqe5A'),
        v('Blue Planet II in 4K Narrated By Sir David Attenborough | BBC Earth', 'BBC Earth', 'YouTube', 'https://www.youtube.com/watch?v=fPzadO3WXdk')
      ],
      [
        v('Some Animals Are More Equal than Others: Keystone Species and Trophic Cascades', 'biointeractive', 'YouTube', 'https://www.youtube.com/watch?v=hRGg5it5FMI')
      ]
    ],
    lib_ocn_401: [
      [
        v('Understanding Ocean Mixing with Argo Floats | Nautilus Live', 'EVNautilus', 'YouTube', 'https://www.youtube.com/watch?v=YI_qhwMB9ME')
      ],
      [
        v('Monterey Canyon: A Grand Canyon beneath the waves', 'MBARI (Monterey Bay Aquarium Research Institute)', 'YouTube', 'https://www.youtube.com/watch?v=xDbKaQOrgPo')
      ],
      [
        v('What is a Hope Spot? | Dr. Sylvia Earle\'s Dream to Protect the Ocean', 'Mission Blue®', 'YouTube', 'https://www.youtube.com/watch?v=9XpB5nCur8g')
      ]
    ],
    lib_ocn_305: [
      [
        v('Edith Widder: The weird and wonderful world of bioluminescence', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=IDkSDPgrtjs'),
        v('Blue Planet II in 4K Narrated By Sir David Attenborough | BBC Earth', 'BBC Earth', 'YouTube', 'https://www.youtube.com/watch?v=fPzadO3WXdk')
      ],
      [
        v('Giant Tube Worms of the Galapagos | Nautilus Live', 'EVNautilus', 'YouTube', 'https://www.youtube.com/watch?v=QffkyLYB_PA')
      ],
      [
        v('Whale Fall Actively Devoured by Scavengers at Davidson Seamount | Nautilus Live', 'EVNautilus', 'YouTube', 'https://www.youtube.com/watch?v=CZzQhiNQXxU')
      ],
      [
        v('Visualizing Deep-sea Mining', 'MIT Mechanical Engineering', 'YouTube', 'https://www.youtube.com/watch?v=Lwq1j3nOODA')
      ]
    ],
    lib_ocn_315: [
      [
        v('Coral: What is it?', 'Khaled bin Sultan Living Oceans Foundation', 'YouTube', 'https://www.youtube.com/watch?v=IEWJAEkGeNk')
      ],
      [
        v('Darwin\'s theory of atolls formation is incorrect!', 'Ifremer', 'YouTube', 'https://www.youtube.com/watch?v=J950wu7tsmw')
      ],
      [
        v('The big-beaked, rock-munching fish that protect coral reefs - Mike Gil', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=rI9yUJl00Ik')
      ],
      [
        v('Chasing Coral | FULL FEATURE | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=aGGBGcjdjXA'),
        v('Behind-the-scenes: Microfragmentation', 'Keys Education', 'YouTube', 'https://www.youtube.com/watch?v=GrX25_nZRCQ')
      ]
    ],
    lib_ocn_325: [
      [
        v('Sea Ice - Brine Rejection in the Climate & Fluid Physics Lab - Best viewed in HD', 'fluidsin4k', 'YouTube', 'https://www.youtube.com/watch?v=tN3jLRmRmpU')
      ],
      [
        v('Arctic Sea Ice Maximum 2025', 'NASA Goddard', 'YouTube', 'https://www.youtube.com/watch?v=IGAlJjCOcyc')
      ],
      [
        v('Inside Antarctica\'s Doomsday Glacier | Full Episode | Resolve to Solve with Miles O’Brien', 'PBS', 'YouTube', 'https://www.youtube.com/watch?v=YzLra9Yp4FI')
      ],
      [
        v('Our Planet | Frozen Worlds | FULL EPISODE | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=cTQ3Ko9ZKg8')
      ]
    ],
    lib_ocn_335: [
      [
        v('The Hidden Channel That Carries Sound Across Oceans', 'mechanicono', 'YouTube', 'https://www.youtube.com/watch?v=DsvhtjLi_xk')
      ],
      [
        v('John Ryan, MBARI & John Joseph, NPS. "The Ocean Soundscape is a Whalefest"', 'Your Sanctuary TV', 'YouTube', 'https://www.youtube.com/watch?v=oWXj2fiv6yA')
      ],
      [
        v('Seafloor Mapping in 60 Seconds | Nautilus Live', 'EVNautilus', 'YouTube', 'https://www.youtube.com/watch?v=tpbfKf0dan8')
      ],
      [
        v('Underwater Gliders – Ocean Intelligence', 'Maritime Foundation', 'YouTube', 'https://www.youtube.com/watch?v=tTxWxXu1_yk')
      ]
    ],

    // ==================== PSYCHOLOGY (8 Classes) ====================
    lib_psyc_101: [
      [
        v('1. Introduction', 'YaleCourses', 'YouTube', 'https://www.youtube.com/watch?v=P3FKHH2RzjI'),
        v('Intro to Psychology: Crash Course Psychology #1', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=vo4pMVb0R6M')
      ],
      [
        v('The Mind, Explained | Trailer | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=9SzZTTHbj-8'),
        v('Sensation and Perception: Crash Course Psychology #5', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=unWnZvXJH2o')
      ],
      [
        v('How reliable is your memory? | Elizabeth Loftus', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=PB2OegI6wvI')
      ],
      [
        v('Measuring Personality: Crash Course Psychology #22', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=sUrV6oZ3zsk')
      ]
    ],
    lib_psyc_102: [
      [
        v('Psychological Research: Crash Course Psychology #2', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=hFV71QPvX2I')
      ],
      [
        v('Psychological Research: Crash Course Psychology #2', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=hFV71QPvX2I')
      ],
      [
        v('p-values: What they are and how to interpret them', 'StatQuest with Josh Starmer', 'YouTube', 'https://www.youtube.com/watch?v=vemZtEM63GY')
      ],
      [
        v('Is Most Published Research Wrong?', 'Veritasium', 'YouTube', 'https://www.youtube.com/watch?v=42QuXLucH3Q')
      ]
    ],
    lib_psyc_201: [
      [
        v('selective attention test', 'Daniel Simons', 'YouTube', 'https://www.youtube.com/watch?v=vJG698U2Mvo')
      ],
      [
        v('Spaced repetition in learning theory', 'Osmosis from Elsevier', 'YouTube', 'https://www.youtube.com/watch?v=cVf38y07cfk')
      ],
      [
        v('Concepts, Prototypes & Schemas (AP Psychology)', 'Mr Carter\'s Study Guides', 'YouTube', 'https://www.youtube.com/watch?v=Ld1kQz0eN5w')
      ],
      [
        v('Daniel Kahneman: Thinking Fast vs. Thinking Slow | Inc. Magazine', 'Inc.', 'YouTube', 'https://www.youtube.com/watch?v=PirFrDVRBo4')
      ]
    ],
    lib_psyc_210: [
      [
        v('Babies (2010) Official Trailer - Documentary HD', 'Rotten Tomatoes Classic Trailers', 'YouTube', 'https://www.youtube.com/watch?v=FPDSu9v3odM'),
        v('Experiences Build Brain Architecture', 'Center on the Developing Child at Harvard University', 'YouTube', 'https://www.youtube.com/watch?v=VNNsN9IJkws'),
        v('The Strange Situation - Mary Ainsworth', 'thibs44', 'YouTube', 'https://www.youtube.com/watch?v=QTsewNrHUHU')
      ],
      [
        v('Alison Gopnik: What do babies think?', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=cplaWsiu7Yg')
      ],
      [
        v('1. Introduction', 'YaleCourses', 'YouTube', 'https://www.youtube.com/watch?v=P3FKHH2RzjI')
      ],
      [
        v('The mysterious workings of the adolescent brain - Sarah-Jayne Blakemore', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=6oKsikHollM')
      ]
    ],
    lib_psyc_401: [
      [
        v('How to Write a Literature Review: 3 Minute Step-by-step Guide | Scribbr 🎓', 'Scribbr', 'YouTube', 'https://www.youtube.com/watch?v=zIYC6zG265E')
      ],
      [
        v('Registration & Preregistration', 'Center for Open Science', 'YouTube', 'https://www.youtube.com/watch?v=1fsqW-9MwNw')
      ],
      [
        v('Format a Student Paper in APA 7th Edition Using Microsoft Word', 'Smart Student', 'YouTube', 'https://www.youtube.com/watch?v=EE-IWUYcvVo')
      ]
    ],
    lib_psyc_305: [
      [
        v('The Stanford Neurodiversity Project, with Dr. Lawrence Fung | EDB', 'Different Brains', 'YouTube', 'https://www.youtube.com/watch?v=P4MyVkEpQFI'),
        v('Steve Silberman: The forgotten history of autism', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=_MBiP3G2Pzc')
      ],
      [
        v('The double empathy problem', 'Autism Central Learn', 'YouTube', 'https://www.youtube.com/watch?v=R2LBd0mJKdM'),
        v('Interoception and Monotropism: Paying Attention to Autistic & ADHD Experiences', 'Kelly Mahler', 'YouTube', 'https://www.youtube.com/watch?v=SKIxHE0Gzsg')
      ],
      [
        v('ADHD and Executive Function - Dr. Russell Barkley | Child Mind Institute', 'Child Mind Institute', 'YouTube', 'https://www.youtube.com/watch?v=GR1IZJXc6d8'),
        v('Time Blindness - An ADHD or Executive Dysfunction Trait', 'Therapy in a Nutshell', 'YouTube', 'https://www.youtube.com/watch?v=wk_iX7pXGwk')
      ],
      [
        v('Autistic Burnout: Defining, Measuring, and Understanding with Dr. Dora Raymaker', 'The Torres Autism Renaissance Certificate', 'YouTube', 'https://www.youtube.com/watch?v=SFixaliygnA')
      ]
    ],
    lib_psyc_315: [
      [
        v('Social Thinking: Crash Course Psychology #37', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=h6HLDV0T5Q8')
      ],
      [
        v('The Stanford Prison Experiment (Summary + Lessons)', 'Practical Psychology', 'YouTube', 'https://www.youtube.com/watch?v=iXv91xFipLM')
      ],
      [
        v('Prejudice and Discrimination: Crash Course Psychology #39', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=7P0iP2Zm6a4')
      ],
      [
        v('The War for Kindness: Why Empathy Is a Superpower with Jamil Zaki, Psychology Professor @ Stanford', 'BoomPop', 'YouTube', 'https://www.youtube.com/watch?v=u5i1v2_CuTs')
      ]
    ],
    lib_psyc_325: [
      [
        v('2-Minute Neuroscience: Action Potential', 'Neuroscientifically Challenged', 'YouTube', 'https://www.youtube.com/watch?v=W2hHt_PXe5o')
      ],
      [
        v('2-Minute Neuroscience: Default Mode Network', 'Neuroscientifically Challenged', 'YouTube', 'https://www.youtube.com/watch?v=YV3QuF-2wdw')
      ],
      [
        v('Bringing new life to ‘Patient H.M.,’ the man who couldn’t make memories', 'PBS NewsHour', 'YouTube', 'https://www.youtube.com/watch?v=_7akPs8ptg4')
      ],
      [
        v('Robert Sapolsky: The Psychology of Stress', 'Greater Good Science Center', 'YouTube', 'https://www.youtube.com/watch?v=bEcdGK4DQSg')
      ]
    ],

    // ==================== PSYCHIATRY (7 Classes) ====================
    lib_psyt_101: [
      [
        v('Building Strong Case Formulations: The Biopsychosocial Model & 5 Ps', 'Psychiatry Boot Camp', 'YouTube', 'https://www.youtube.com/watch?v=zVhDnLb9Pws')
      ],
      [
        v('DSM-5 vs ICD-11: How Are Psychological Disorders Diagnosed?', 'AntigenicShift', 'YouTube', 'https://www.youtube.com/watch?v=rAEtGWwmCMk')
      ],
      [
        v('Real-World Opportunities & Challenges: Using NIMH\'s RDoC Framework in Global Mental Health Research', 'National Institute of Mental Health (NIMH)', 'YouTube', 'https://www.youtube.com/watch?v=ZlhILuHVxl4')
      ],
      [
        v('Challenges and Rewards of a culturally-informed approach to mental health | Jessica Dere | TEDxUTSC', 'TEDx Talks', 'YouTube', 'https://www.youtube.com/watch?v=VrYmQDiunSc')
      ]
    ],
    lib_psyt_201: [
      [
        v('Stanford\'s Sapolsky On Depression in U.S. (Full Lecture)', 'Stanford', 'YouTube', 'https://www.youtube.com/watch?v=NOAgplgTxfc'),
        v('Circadian Rhythms and Bipolar: Scientific Deep Dive | BrainTalk Podcast Ep 22 | Dr. Michael McCarthy', 'Bipolar Documentary & Podcast: BrainStorm the Film', 'YouTube', 'https://www.youtube.com/watch?v=viHxVjIc1uU')
      ],
      [
        v('Neuroscientist Joseph LeDoux on Anxiety and Fear', 'New York State Writers Institute', 'YouTube', 'https://www.youtube.com/watch?v=87xF-wB9LEs')
      ],
      [
        v('2-Minute Neuroscience: Obsessive-Compulsive Disorder (OCD)', 'Neuroscientifically Challenged', 'YouTube', 'https://www.youtube.com/watch?v=BJshegpcFv8')
      ],
      [
        v('A tale of mental illness | Elyn Saks', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=f6CILJA110Y')
      ]
    ],
    lib_psyt_210: [
      [
        v('Agonist vs Antagonist I How Drugs Imitate and Block Neurotransmitters', 'Psych Explained', 'YouTube', 'https://www.youtube.com/watch?v=sJrIWKEjTpM')
      ],
      [
        v('SSRIs & Neuroplasticity  Can Antidepressants Rewire Your Brain', 'Health Decoded', 'YouTube', 'https://www.youtube.com/watch?v=mEohXbcFywM')
      ],
      [
        v('Adderall, Stimulants & Modafinil for ADHD: Short- & Long-Term Effects', 'Andrew Huberman', 'YouTube', 'https://www.youtube.com/watch?v=sxgCC4H1dl8')
      ],
      [
        v('How Ketamine Treats Depression - Yale Medicine Explains', 'Yale Medicine', 'YouTube', 'https://www.youtube.com/watch?v=nW21-AYY_fs')
      ]
    ],
    lib_psyt_401: [
      [
        v('Understand FOREST PLOTS IN META-ANALYSIS in Only 3 Minutes!', 'Meta-Analysis Academy', 'YouTube', 'https://www.youtube.com/watch?v=5GVZT7htI3s')
      ],
      [
        v('Thomas ‘Tom’ Insel, MD | Healing: Our Path from Mental Illness to Mental Health', 'Stanford Center for Precision Mental Health (CPMH)', 'YouTube', 'https://www.youtube.com/watch?v=N0QXTDp0Cns')
      ],
      [
        v('Preventing suicide: World Mental Health Day 2019', 'World Health Organization (WHO)', 'YouTube', 'https://www.youtube.com/watch?v=v0EV_6UPZmA')
      ]
    ],
    lib_psyt_305: [
      [
        v('What is Cognitive Behavior Therapy (CBT)?', 'Beck Institute for Cognitive Behavior Therapy', 'YouTube', 'https://www.youtube.com/watch?v=IlmaA5nToYM')
      ],
      [
        v('Marsha Linehan DBT with Suicidal Clients Video', 'PsychotherapyNet', 'YouTube', 'https://www.youtube.com/watch?v=x0Iky4NWN2U')
      ],
      [
        v('Is Psychodynamic Psychotherapy Effective? | Jonathan Shedler', 'Robinson\'s Podcast Clips', 'YouTube', 'https://www.youtube.com/watch?v=ESaew4plHNw')
      ],
      [
        v('#28: "Key Factors That Make Psychotherapy TRULY Effective" - with Bruce Wampold, Ph.D.', 'Making Therapy Better', 'YouTube', 'https://www.youtube.com/watch?v=0w7EOCaCS0U')
      ]
    ],
    lib_psyt_315: [
      [
        v('Ann Masten: Inside resilient children', 'PopTech', 'YouTube', 'https://www.youtube.com/watch?v=GBMet8oIvXQ')
      ],
      [
        v('A Neurodiversity Affirming Approach to Autism/ADHD Support with Dr. Jaclyn Halpern', 'The Reading And Language Learning Center', 'YouTube', 'https://www.youtube.com/watch?v=2S0JD8sbOqw')
      ],
      [
        v('Rethinking Treatment for Child Anxiety and OCD | Dr. Eli Lebowitz | TEDxWrigleyville', 'TEDx Talks', 'YouTube', 'https://www.youtube.com/watch?v=ExVvAn9hcjY')
      ],
      [
        v('How digital technologies affect adolescent psychological well-being and mental health - Dr Amy Orben', 'Association for Child and Adolescent Mental Health', 'YouTube', 'https://www.youtube.com/watch?v=wTZe5Dxmt3M')
      ]
    ],
    lib_psyt_325: [
      [
        v('Philippe Pinel and Early "Moral" Psychiatry', 'UWaterlooPsych380', 'YouTube', 'https://www.youtube.com/watch?v=tIs8fsWrxeE')
      ],
      [
        v('The Mystery of Mental Illness', 'TVO Today', 'YouTube', 'https://www.youtube.com/watch?v=FeiLoQKRAik')
      ],
      [
        v('Are Jails in the US Replacing Asylums? | Vice News', 'VICE News', 'YouTube', 'https://www.youtube.com/watch?v=R1lC01WJVaw')
      ],
      [
        v('Why I train grandmothers to treat depression | Dixon Chibanda', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=Cprp_EjVtwA')
      ]
    ],

    // ==================== GENETICS (7 Classes) ====================
    lib_gen_101: [
      [
        v('Mendelian Genetics', 'Bozeman Science', 'YouTube', 'https://www.youtube.com/watch?v=NWqgZUnJdAY'),
        v('Ken Burns Presents The Gene: An Intimate History | Promo', 'WPBS-TV', 'YouTube', 'https://www.youtube.com/watch?v=YMf8wz4Jk4g')
      ],
      [
        v('Recombination & Linkage: Genetics Lesson Essentials (Full Lesson) | Sketchy MCAT', 'Sketchy Learning', 'YouTube', 'https://www.youtube.com/watch?v=wZeTy-2_2cI')
      ],
      [
        v('From DNA to protein - 3D', 'yourgenome', 'YouTube', 'https://www.youtube.com/watch?v=gG7uCskUOrA')
      ],
      [
        v('Part 1: How Does New Genetic Information Evolve? Point Mutations', 'Stated Clearly', 'YouTube', 'https://www.youtube.com/watch?v=DlhpvcgK_28')
      ]
    ],
    lib_gen_201: [
      [
        v('Regulation of Gene Expression: Operons, Epigenetics, and Transcription Factors', 'Professor Dave Explains', 'YouTube', 'https://www.youtube.com/watch?v=J9jhg90A7Lw')
      ],
      [
        v('What is epigenetics? - Carlos Guerrero-Bosagna', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=_aAhcNjmvhc')
      ],
      [
        v('RNA interference (RNAi): by Nature Video', 'nature video', 'YouTube', 'https://www.youtube.com/watch?v=cK-OGB1_ELE')
      ],
      [
        v('UM EEB Special Seminar: Sean B Carroll, HHMI and University of Maryland', 'UM Ecology and Evolutionary Biology YouTube', 'YouTube', 'https://www.youtube.com/watch?v=ppi7Xwro4PA')
      ]
    ],
    lib_gen_210: [
      [
        v('Solving Hardy Weinberg Problems', 'Bozeman Science', 'YouTube', 'https://www.youtube.com/watch?v=xPkOAnK20kw')
      ],
      [
        v('The Evolution of Lactose Tolerance — HHMI BioInteractive Video', 'biointeractive', 'YouTube', 'https://www.youtube.com/watch?v=MA9boI1qTuk')
      ],
      [
        v('Genome-Wide Association Studies (GWAS), Part 1', 'Biology For All', 'YouTube', 'https://www.youtube.com/watch?v=LGevar2v_3c')
      ],
      [
        v('What is Comparative Genomics?', 'Rogério de Leon Pereira', 'YouTube', 'https://www.youtube.com/watch?v=Irs65GAu1YM')
      ]
    ],
    lib_gen_401: [
      [
        v('How to Use the NCBI’s Bioinformatics Tools and Databases', 'Science Buddies', 'YouTube', 'https://www.youtube.com/watch?v=QLcmEqBayr0')
      ],
      [
        v('Genome Annotation Explained Simply | How Scientists Read the Book of Life', 'Bioinformatics simply', 'YouTube', 'https://www.youtube.com/watch?v=0tGgWmhA-jw')
      ],
      [
        v('The dark history of genetics - with Adam Rutherford (2023 HBS Haldane Lecture)', 'The Royal Institution', 'YouTube', 'https://www.youtube.com/watch?v=Gddkc5Snq3I')
      ]
    ],
    lib_gen_305: [
      [
        v('Genetic Variation and Disease ~Direct-to-Consumer Genetic Testing~ (23andMe)', 'Osmosis from Elsevier', 'YouTube', 'https://www.youtube.com/watch?v=97fEMaI7LFs')
      ],
      [
        v('Oncogenetics - Mechanism of Cancer (tumor suppressor genes and oncogenes)', 'Armando Hasudungan', 'YouTube', 'https://www.youtube.com/watch?v=1mo80kTZgW4')
      ],
      [
        v('CYP450 Enzymes Drug Interactions MADE EASY in 5 MINS', 'The Pharmacist Academy', 'YouTube', 'https://www.youtube.com/watch?v=vle_0dN3bwA')
      ],
      [
        v('What Is A Genetic Counselor?', 'National Society of Genetic Counselors', 'YouTube', 'https://www.youtube.com/watch?v=GDjLazXGV0s')
      ]
    ],
    lib_gen_315: [
      [
        v('Denisova Cave Gave Up Human DNA From Its Floor — 250,000 Years of It', 'Ancestra', 'YouTube', 'https://www.youtube.com/watch?v=J98sDfx8lvA')
      ],
      [
        v('Nobel Prize lecture: Svante Pääbo, Nobel Prize in Physiology or Medicine 2022', 'Nobel Prize', 'YouTube', 'https://www.youtube.com/watch?v=FXgW1WZV0rc')
      ],
      [
        v('Who We Are and How We Got Here: Ancient DNA as a Window into Human History and Biology | David Reich', 'Harvard Radcliffe Institute', 'YouTube', 'https://www.youtube.com/watch?v=ra6sKKDvA3M')
      ],
      [
        v('Justin Lund - The Ethics of Ancient DNA Research', 'Flagstaff Festival of Science', 'YouTube', 'https://www.youtube.com/watch?v=k0kkMlfotYA')
      ]
    ],
    lib_gen_325: [
      [
        v('The Realities of Gene Editing with CRISPR I NOVA I PBS', 'NOVA PBS Official', 'YouTube', 'https://www.youtube.com/watch?v=E8vi_PdGrKg'),
        v('Genetic Engineering Will Change Everything Forever – CRISPR', 'Kurzgesagt – In a Nutshell', 'YouTube', 'https://www.youtube.com/watch?v=jAhjPd4uNFY')
      ],
      [
        v('The Gene Editor: 2025 Breakthrough Prize Winner David Liu', 'Breakthrough', 'YouTube', 'https://www.youtube.com/watch?v=Kr_XxS1rtJA')
      ],
      [
        v('New CRISPR-based sickle cell treatment, explained', 'STAT', 'YouTube', 'https://www.youtube.com/watch?v=2sAGtqm3o1g')
      ],
      [
        v('Unnatural Selection: Season 1 | Main Trailer | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=WIIVh7H6nvI'),
        v('The ethics of CRISPR gene editing with Jennifer Doudna', 'UC Berkeley', 'YouTube', 'https://www.youtube.com/watch?v=8Ijr1ccYPtI')
      ]
    ]
  };

  global.CurioAttachVideos(SCIENCES_VIDEOS);
})(window);
