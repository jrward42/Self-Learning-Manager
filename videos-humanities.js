/* ==========================================================================
   Curio — Curated Video Lectures & Documentaries: Archeology, Art History, Linguistics
   ========================================================================== */

(function (global) {
  'use strict';

  function yt(query) {
    return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  }
  function nf(query) {
    return `https://www.netflix.com/search?q=${encodeURIComponent(query)}`;
  }
  function pv(query) {
    return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&i=instant-video`;
  }
  function hbo(query) {
    return `https://www.max.com/search?q=${encodeURIComponent(query)}`;
  }

  function v(title, creator, platform, url) {
    return { title, creator, platform, url };
  }

  const HUMANITIES_VIDEOS = {
    // ==================== ARCHEOLOGY (19 Classes) ====================
    lib_arch_101: [
      [
        v('Six Key Questions in Human Evolution with Stefan Milo', 'Archaeology with Flint Dibble', 'YouTube', 'https://www.youtube.com/watch?v=rYuuirRY7VE'),
        v('When Did Humans First Reach The Americas? Footprints To Royal Tombs', 'History with Kayleigh Movies', 'YouTube', 'https://www.youtube.com/watch?v=0M8HLhufMeM'),
        v('The Druids\' Last Stand - Full Episode | S14 EP4 | Time Team - Amlwch, Anglesey', 'Time Team Classics', 'YouTube', 'https://www.youtube.com/watch?v=7x5lhfA4Kas')
      ],
      [
        v('The oldest archaeological site in the world', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=NhM-2P93hoI'),
        v('UNKNOWN: Cave of Bones | Official Trailer | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=D85B4rVcFtk'),
        v('PBS.Nova.Becoming.Human.2010.155Min', 'FiveDigitCreature', 'YouTube', 'https://www.youtube.com/watch?v=bfLKxsq7KqE')
      ],
      [
        v('Are They Covering Up History? Sinister Practices At Göbekli Tepe?!', 'History with Kayleigh', 'YouTube', 'https://www.youtube.com/watch?v=e-_G6lqBbrI'),
        v('6000 BCE: Life in Greece & The Balkans - Neolithic Europe Documentary', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=6Pnv3jelAO4'),
        v('8. The Sumerians - Fall of the First Cities', 'Fall of Civilizations', 'YouTube', 'https://www.youtube.com/watch?v=d2lJUOv0hLA')
      ],
      [
        v('The Indus Civilization: The Discovery That Changes Everything', 'Show Me the World', 'YouTube', 'https://www.youtube.com/watch?v=CmOjLH0rs9U'),
        v('Great Voyages: Gilgamesh: Journeys to the End of the World', 'Penn Museum', 'YouTube', 'https://www.youtube.com/watch?v=46Xst2do8p4'),
        v('Petra\'s Hidden Origins | Lost Cities with Albert Lin (Full Episode)', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=Ja110qpd0wU')
      ]
    ],
    lib_arch_102: [
      [
        v('The Monk\'s Manor (Full Episode) | S13 EP7 | Time Team (Harrogate, Yorkshire)', 'Time Team Classics', 'YouTube', 'https://www.youtube.com/watch?v=K20BfA6lf5k'),
        v('Sarah Parcak: Space Archeologist Wizard Genius', 'The Late Show with Stephen Colbert', 'YouTube', 'https://www.youtube.com/watch?v=vK2t27FNJmU'),
        v('Secrets of the Sun God: Lost Treasures of the Maya (Full Episode) | Albert Lin | Nat Geo', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=ZBkCKdHDaN0')
      ],
      [
        v('1.8 ArchaeoTrekOnline - How to read and record a stratigraphy: the Harris Matrix', 'ArchaeoTrek', 'YouTube', 'https://www.youtube.com/watch?v=0EpAthEqBcQ'),
        v('The Hollow Way (Full Episode) | S16 EP12 | Time Team (Ulnaby, County Durham)', 'Time Team Classics', 'YouTube', 'https://www.youtube.com/watch?v=dBg79tFmpO0')
      ],
      [
        v('How Does Radiocarbon Dating Work? - Instant Egghead #28', 'Scientific American', 'YouTube', 'https://www.youtube.com/watch?v=phZeE7Att_s'),
        v('Dendrochronology (Tree Ring Dating)', 'Neural Academy', 'YouTube', 'https://www.youtube.com/watch?v=-Vfg4GieRTc')
      ],
      [
        v('The British Museum is full of stolen artifacts', 'Vox', 'YouTube', 'https://www.youtube.com/watch?v=hoTxiRWrvp8'),
        v('Mummies Up Close: Inside the Penn Museum\'s Artifact Lab', 'Science History Institute', 'YouTube', 'https://www.youtube.com/watch?v=4AkrVkt0BtA')
      ]
    ],
    lib_arch_201: [
      [
        v('Oldest Humans In The Americas?! From Rimrock Draw To 130,000 Years Ago', 'History with Kayleigh Movies', 'YouTube', 'https://www.youtube.com/watch?v=8iv2czbdEJc'),
        v('Vere Gordon Childe Centre - University of Sydney', 'University of Sydney - School of Humanities', 'YouTube', 'https://www.youtube.com/watch?v=N7IPku92YKM')
      ],
      [
        v('Lewis Binford*', 'Washu Archaeology2016', 'YouTube', 'https://www.youtube.com/watch?v=aAryGVhValk'),
        v('Ethnoarchaeology with Dr. Kate Grillo', 'UF Anthropology', 'YouTube', 'https://www.youtube.com/watch?v=btSMD_CX_Cs')
      ],
      [
        v('Çatalhöyük - Home of the Mother Goddess? - Lead Archaeologist Ian Hodder Explains', 'Pete Kelly', 'YouTube', 'https://www.youtube.com/watch?v=JDf9Gm0xz1w'),
        v('The Rise & Fall of Europe\'s First Longhouse Builders - European Prehistory', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=OF664B27aBo')
      ],
      [
        v('The Future of Archaeology is Indigenous | John Torres | TEDxMSJC', 'TEDx Talks', 'YouTube', 'https://www.youtube.com/watch?v=jD3E3uSGR3k'),
        v('Awful Archaeology Ep. 2: The Orontius Finaeus Map', 'Miniminuteman', 'YouTube', 'https://www.youtube.com/watch?v=dBRMy-6YXcs')
      ]
    ],
    lib_arch_210: [
      [
        v('Blade Core Assemblages: Taking A Look At Prehistoric Tools', 'AncientCraftUK - Dr. James Dilley', 'YouTube', 'https://www.youtube.com/watch?v=VnA8iIe58sg'),
        v('The oldest archaeological site in the world', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=NhM-2P93hoI')
      ],
      [
        v('Replica Pottery Firing at the Upper Gila Preservation Archaeology Field School', 'Andy Ward\'s Ancient Pottery', 'YouTube', 'https://www.youtube.com/watch?v=lqNN6YF81QA'),
        v('Patrick McGovern, University of Pennsylvania. Recent Discovery:  Earliest Grape Wine from Georgia', 'Ghvino Forum of America', 'YouTube', 'https://www.youtube.com/watch?v=keBC-KVNTZc')
      ],
      [
        v('Copper Smelting & Bronze Casting at the Great Orme Copper Mines', 'AncientCraftUK - Dr. James Dilley', 'YouTube', 'https://www.youtube.com/watch?v=ErpfUswqe6Y'),
        v('PBS NOVA 2017 Secrets of the Viking Sword', 'Barry Rima', 'YouTube', 'https://www.youtube.com/watch?v=namXt4Etn_o')
      ],
      [
        v('The Next Frontier Of Ancient DNA', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=eB07m7bv5Aw'),
        v('Beth Shapiro on paleogenomics and ancient DNA', 'UC Santa Cruz', 'YouTube', 'https://www.youtube.com/watch?v=KTp8T4miOzM')
      ]
    ],
    lib_arch_220: [
      [
        v('Send them back: The Parthenon Marbles should be returned to Athens', 'Intelligence Squared', 'YouTube', 'https://www.youtube.com/watch?v=YE7DpRjDd-U'),
        v('The History of Museums: Crash Course Art History #3', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=hfKymoH9XTc')
      ],
      [
        v('Carrying Our Ancestors Home: What is NAGPRA?', 'Carrying Our Ancestors Home', 'YouTube', 'https://www.youtube.com/watch?v=eB4_yhOGQYU'),
        v('The 1970 UNESCO and 1995 UNIDROIT Conventions on Stolen or Illegally Transferred Cultural Property', 'asil1906', 'YouTube', 'https://www.youtube.com/watch?v=T9V9ediTnCE')
      ],
      [
        v('The Scourge of Looting: Trafficking Antiquities, from Temple to Museum', 'Boston University', 'YouTube', 'https://www.youtube.com/watch?v=4SSVRByUZYI'),
        v('Cultural Heritage in Armed Conflict: The 1954 Hague Convention and its two (1954 and 1999) Protocols', 'UNESCO', 'YouTube', 'https://www.youtube.com/watch?v=mqdgj1aPHqs')
      ],
      [
        v('CR hub: CyArk preserving cultural heritage', 'RealityScan', 'YouTube', 'https://www.youtube.com/watch?v=hHeFxdobLYk'),
        v('Fundamental Objections To Graham Hancock', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=RwTkDkSbO-4')
      ]
    ],
    lib_arch_401: [
      [
        v('How to Write Clearly in Archaeology - Archaeology Studio 091', 'Archaeology Studio', 'YouTube', 'https://www.youtube.com/watch?v=dv1cGFpvFsc'),
        v('Open Context & Carleton Prize for Archaeological Data Visualization', 'Shawn Graham', 'YouTube', 'https://www.youtube.com/watch?v=kYnXOxpcgRM')
      ],
      [
        v('Marine Archaeology: Mapping and Evaluating Archaeological Resources | Lauren Shultz', 'Geosyntec Consultants', 'YouTube', 'https://www.youtube.com/watch?v=ZH4Q3aPh0d4'),
        v('ISAC Lecture, Carolina Lopez Ruiz', 'The Institute for the Study of Ancient Cultures', 'YouTube', 'https://www.youtube.com/watch?v=-NQJFcFNNl8')
      ],
      [
        v('Science Communication for Archaeologists and Researchers', 'Oklahoma Public Archaeology Network', 'YouTube', 'https://www.youtube.com/watch?v=aWMF6DWl0mw'),
        v('Salmonsbury: An Exhibition of Art and Archaeology', 'Corinium Museum', 'YouTube', 'https://www.youtube.com/watch?v=yxn0DO3380U')
      ]
    ],
    lib_arch_305: [
      [
        v('Calendar Invented In 3000 BCE In Egypt?', 'History with Kayleigh', 'YouTube', 'https://www.youtube.com/watch?v=VrvTc9q_EXY'),
        v('The Narmer Palette Described', 'EgyptologyLessons', 'YouTube', 'https://www.youtube.com/watch?v=V8HuqPRXWPA')
      ],
      [
        v('The Secrets of Saqqara Pyramid\'s Architecture | FULL DOCUMENTARY', 'SLICE Full Doc', 'YouTube', 'https://www.youtube.com/watch?v=VMPL301Aq-U'),
        v('The Lost City of the Pyramid Builders: Inside Giza\'s Workers\' Town', 'House of Life | Ancient Egypt', 'YouTube', 'https://www.youtube.com/watch?v=qH46gJ9t9ws'),
        v('Does the Diary of Merer Reveal the Secrets of the Great Pyramid?', 'Ancient Architects', 'YouTube', 'https://www.youtube.com/watch?v=MHuMZlDMJXc')
      ],
      [
        v('Relaxing Documentary: Deir el Medina | The Forbidden Village That Built Egypt', 'Relaxing Documentaries', 'YouTube', 'https://www.youtube.com/watch?v=GrqnnD2oirA'),
        v('Akhenaten\'s New Autopsy Revealed the True Cause of His Death — And It Changes EVERYTHING', 'Wonder Zone', 'YouTube', 'https://www.youtube.com/watch?v=TKDoGMl1T1s')
      ],
      [
        v('Kingdom of Kush - History Of Africa with Zeinab Badawi [Episode 4]', 'BBC News Africa', 'YouTube', 'https://www.youtube.com/watch?v=CwaP1kyAqqo'),
        v('Introduction to Ancient Nubia and the Kingdom of Kush', 'History with Cy', 'YouTube', 'https://www.youtube.com/watch?v=lnoqlCV__z4')
      ]
    ],
    lib_arch_312: [
      [
        v('2. The Bronze Age Collapse - Mediterranean Apocalypse', 'Fall of Civilizations', 'YouTube', 'https://www.youtube.com/watch?v=B965f8AcNbw'),
        v('Minoans and Mycenaeans: The First People of Greece', 'Vetus Historia', 'YouTube', 'https://www.youtube.com/watch?v=OLKO8a1Bu3U')
      ],
      [
        v('The Parthenon, Acropolis', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=e143yq1sWyI'),
        v('Why Did Ancient Greece Decline?', 'toldinstone', 'YouTube', 'https://www.youtube.com/watch?v=c9kacr706T4')
      ],
      [
        v('Roman Architecture: Concrete, Domes & Urbanism', 'Open Yale Courses (Diana Kleiner)', 'Open Yale', 'https://oyc.yale.edu/history-of-art/hsar-252'),
        v('How Does Roman Concrete Heal Itself?', 'History of Simple Things', 'YouTube', 'https://www.youtube.com/watch?v=YB0YGWR-O2k'),
        v('Hadrian’s Wall: The Story of Ancient Roman Britain\'s Frontier', 'Odyssey - Ancient History Documentaries', 'YouTube', 'https://www.youtube.com/watch?v=yKdfSFuxRVg')
      ],
      [
        v('The Final Moments of Pompeii\'s Destruction (ft Tom Hiddleston)', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=G_jL4H4m1oM'),
        v('Escaping a Volcano\'s Deadly Pyroclastic Flow | Pompeii: The New Dig', 'PBS', 'YouTube', 'https://www.youtube.com/watch?v=f-doAnx4dXE'),
        v('Pompeii - Life and Death in a Roman Town ( Mary Beard )', 'Cardo Maximus', 'YouTube', 'https://www.youtube.com/watch?v=mnIY6AE4m6E')
      ]
    ],
    lib_arch_320: [
      [
        v('Archeologists Investigate Teotihuacán: The Ancient Birthplace Of The Gods', 'Timeline - World History Documentaries', 'YouTube', 'https://www.youtube.com/watch?v=1gGwJexLfgk'),
        v('Olmec Colossal Heads', '360onHistory | Where Science Meets History', 'YouTube', 'https://www.youtube.com/watch?v=VxOrAtGlcpg')
      ],
      [
        v('3. The Mayans - Ruins Among the Trees', 'Fall of Civilizations', 'YouTube', 'https://www.youtube.com/watch?v=z9YwfTerAdA'),
        v('Cracking the Maya Code (El código maya) PBS Nova 360 x 488', 'Patricia Rosmundo', 'YouTube', 'https://www.youtube.com/watch?v=5QMoK58VBo4')
      ],
      [
        v('Who Made The Nazca Lines? And Why? - Archaeology Documentary', 'History Time', 'YouTube', 'https://www.youtube.com/watch?v=BlXuSICaegk'),
        v('The Wari Empire Part 1: Wari Origins and Culture', 'Ancient Americas', 'YouTube', 'https://www.youtube.com/watch?v=pJVOMxEigQk')
      ],
      [
        v('12. The Inca - Cities in the Cloud (Part 1 of 2)', 'Fall of Civilizations', 'YouTube', 'https://www.youtube.com/watch?v=BRB9dJmZhVk'),
        v('Mysteries of Machu Pichu Revealed | Modern Marvels (S10, E56) | Full Episode | History', 'HISTORY', 'YouTube', 'https://www.youtube.com/watch?v=bZdELQOmap4')
      ]
    ],
    lib_arch_330: [
      [
        v('Human Osteology (Axial and Appendicular Skeleton)', 'Professor Dave Explains', 'YouTube', 'https://www.youtube.com/watch?v=6OhAA2LwoMw'),
        v('CT scanning ancient Egyptian mummies | #CuratorsCorner S7 Ep1', 'The British Museum', 'YouTube', 'https://www.youtube.com/watch?v=mQrbFxgDi9I')
      ],
      [
        v('How Ancient Surgeons Drilled Holes in Skulls and Patients Lived', 'How it All began', 'YouTube', 'https://www.youtube.com/watch?v=ARhvoNtxg9c'),
        v('Paleopathology', 'Ústav antropologie PřF MU', 'YouTube', 'https://www.youtube.com/watch?v=Suc8Gwd1Yus')
      ],
      [
        v('Christina Warinner: Tracking ancient diseases using ... plaque', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=4ZB29iq_Zd8'),
        v('Strontium: It Knows Where You\'ve Been', 'SciShow', 'YouTube', 'https://www.youtube.com/watch?v=rrDJ8Ri3pXk')
      ],
      [
        v('Which Ethics? A Framework for Legacy Collections of Human Remains', 'Mütter Museum of the College of Physicians of Philadelphia', 'YouTube', 'https://www.youtube.com/watch?v=Sq7ynYw0kYA'),
        v('Unexplained: Ancient Burial Practices ⚰️ Smithsonian Channel', 'Smithsonian Channel', 'YouTube', 'https://www.youtube.com/watch?v=fxxtr0liQaw')
      ]
    ],
    lib_arch_340: [
      [
        v('Ancient Ships Discovered That Left Scientists COMPLETELY STUNNED!', 'Secrets of Our Planet', 'YouTube', 'https://www.youtube.com/watch?v=F6AddYLiE0E'),
        v('Perpetuating the Art of Polynesian Wayfinding | We, The Voyagers: Our Moana | PBS Hawaiʻi Presents', 'PBS Hawaiʻi', 'YouTube', 'https://www.youtube.com/watch?v=BoacaoMoeJo')
      ],
      [
        v('Uluburun: The Shipwreck That Carried an Entire Civilization to the Bottom of the Sea', 'Terra Incognita', 'YouTube', 'https://www.youtube.com/watch?v=3nRrBoxDGd4'),
        v('The Mary Rose: What Caused Henry VIII\'s Prize Warship To Sink?', 'Parable - Free History Documentaries', 'YouTube', 'https://www.youtube.com/watch?v=p_IIGzo5IOs')
      ],
      [
        v('The Last Humans To Roam Doggerland', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=kfvnR8ZHi-8'),
        v('Caesarea: The City that Changed the World!', 'Expedition Bible', 'YouTube', 'https://www.youtube.com/watch?v=SNnCtAR_8Q8')
      ],
      [
        v('Save the Titanic: Treasures from the Deep (Full Episode) | SPECIAL | National Geographic', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=qeYQEDgEu1c'),
        v('Lost Nukes of the Cold War (Full Episode) | Drain the Oceans', 'National Geographic', 'YouTube', 'https://www.youtube.com/watch?v=dqoqnJPGxA0')
      ]
    ],
    lib_arch_350: [
      [
        v('Viewshed analysis in QGIS 3 | visibility analysis | part-1', 'Geo Guru', 'YouTube', 'https://www.youtube.com/watch?v=vyEQc72fYeM'),
        v('Analysing and visualising the ceramiscene of Roman Nepi [Updated Version]', 'TALE: The Archaeology Lecture E-library', 'YouTube', 'https://www.youtube.com/watch?v=Zm28XIrFasw')
      ],
      [
        v('Space Archaeologist Sarah Parcak Uses Satellites to Uncover Ancient Egyptian Ruins', 'Smithsonian Magazine', 'YouTube', 'https://www.youtube.com/watch?v=ems2foIY-44'),
        v('Lost beneath the leaves: Lasers reveal an ancient Amazonian civilisation', 'nature video', 'YouTube', 'https://www.youtube.com/watch?v=VaXrX0veR9Y')
      ],
      [
        v('Building a 3D Scanner Turntable: Advanced Photogrammetry Agisoft Metashape', 'Eric Strebel', 'YouTube', 'https://www.youtube.com/watch?v=28vrZIj-hYQ'),
        v('CyArk x GAC: Digitally Preserving World Heritage | Google Arts & Culture', 'Google Arts & Culture', 'YouTube', 'https://www.youtube.com/watch?v=ryaWVQM53gQ')
      ],
      [
        v('Sketchfab Cultural Heritage and History Top 10 3D Models Week 23 2022', 'Sketchfab', 'YouTube', 'https://www.youtube.com/watch?v=szyYLHNHpko')
      ]
    ],
    lib_arch_308: [
      [
        v('Cave of Forgotten Dreams - Official Trailer | HD | IFC Films', 'Independent Film Company', 'YouTube', 'https://www.youtube.com/watch?v=wmMUlNeLApU'),
        v('Life In Paleolithic Europe (35,000 Years Ago)', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=pv0RscAummQ'),
        v('What are Prehistoric Venus Figurines? : In Focus', 'Archaeosoup', 'YouTube', 'https://www.youtube.com/watch?v=EqBmDhfJs-c')
      ],
      [
        v('Prehistoric Europe was absolutely metal', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=6FfMNUBicPs'),
        v('Life In Mesolithic Europe', 'History with Kayleigh', 'YouTube', 'https://www.youtube.com/watch?v=v3jrQeTUvOs')
      ],
      [
        v('Mike Parker Pearson Just Revealed the Truth Behind the Stonehenge Mystery —And It Changes Everything', 'The Sealed Scroll', 'YouTube', 'https://www.youtube.com/watch?v=OK39QFb82jE'),
        v('Newgrange Passage Tomb. History, Excavation & New Evidence. Brú Na Bóinne, County Meath, Ireland.', 'History with Kayleigh', 'YouTube', 'https://www.youtube.com/watch?v=K2fydUOqlYI'),
        v('Secrets of Stonehenge   3715 ✪ PBS Nova Documentary Channel', 'PBS Nova Documentary Channel', 'YouTube', 'https://www.youtube.com/watch?v=Tk0F59e1zy8')
      ],
      [
        v('The Rise & Fall of Europe\'s First Longhouse Builders - European Prehistory', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=OF664B27aBo'),
        v('The Nebra Sky Disc: The World\'s Oldest Image of the Sky', 'Dan Davis History', 'YouTube', 'https://www.youtube.com/watch?v=ex3KvXeXTUg'),
        v('Proto-Celts and the Hallstatt Culture', 'Study of Antiquity and the Middle Ages', 'YouTube', 'https://www.youtube.com/watch?v=Q3KvcorSsZE')
      ]
    ],
    lib_arch_355: [
      [
        v('The Kelp Highway The Secret Ocean Route of the First Americans', 'Adi Tells', 'YouTube', 'https://www.youtube.com/watch?v=AnpNo610CE8'),
        v('A Human & Ecological History of California’s Northern Channel Islands', 'San Diego Archaeological Center', 'YouTube', 'https://www.youtube.com/watch?v=0_J35P7klYk')
      ],
      [
        v('Tending the Wild (Hour Long Special)', 'PBS SoCal', 'YouTube', 'https://www.youtube.com/watch?v=TbxLv9EEzs8'),
        v('Tomol', 'Chumash Indian Museum', 'YouTube', 'https://www.youtube.com/watch?v=6XEcZYwBRRo')
      ],
      [
        v('How to Get a CRM Job in Archaeology', 'Kinkella Teaches Archaeology', 'YouTube', 'https://www.youtube.com/watch?v=uuBf1_szKYY'),
        v('What is Section 106 of the National Historic Preservation Act?', 'ACHP - Advisory Council on Historic Preservation', 'YouTube', 'https://www.youtube.com/watch?v=tf3-R1YLLJA')
      ],
      [
        v('Introduction to the California Archaeological Site Stewardship Program', 'Partners for Archaeological Site Stewardship', 'YouTube', 'https://www.youtube.com/watch?v=lQVWc79qHrU')
      ]
    ],
    lib_arch_360: [
      [
        v('How forensic anthropologists identify human remains', 'MLive', 'YouTube', 'https://www.youtube.com/watch?v=eBovP1H4_qQ'),
        v('Change on the Horizon: Forensic Anthropology and Ancestry Estimation', 'USF Anthropology', 'YouTube', 'https://www.youtube.com/watch?v=uSOwi3hWCy8')
      ],
      [
        v('UT Forensic Anthropology Center', 'University of Tennessee, Knoxville', 'YouTube', 'https://www.youtube.com/watch?v=Qj6YI-AMyL8'),
        v('Rigor Mortis, Livor Mortis, Pallor Mortis, Algor Mortis: Forensic Science Explains Stages of Death', 'Science ABC', 'YouTube', 'https://www.youtube.com/watch?v=intBEYKlaGY')
      ],
      [
        v('How forensic anthropologists identify human remains', 'MLive', 'YouTube', 'https://www.youtube.com/watch?v=eBovP1H4_qQ')
      ],
      [
        v('GNS Exhumations at mass grave plus human rights concern and US comment', 'AP Archive', 'YouTube', 'https://www.youtube.com/watch?v=R15mCoU81jY'),
        v('Ethical Approaches to Human Remains, with Dr Kirsty Squires', 'Archaeodeath', 'YouTube', 'https://www.youtube.com/watch?v=sk-O32hsS2A')
      ]
    ],
    lib_arch_365: [
      [
        v('ARPA309 Zooarchaeology   Identifying Bones', 'UNE Archaeology', 'YouTube', 'https://www.youtube.com/watch?v=BwRTnkFGuuY'),
        v('How To Age Deer By Tooth Wear', 'Jeff Bonner', 'YouTube', 'https://www.youtube.com/watch?v=fB6euROxEbg')
      ],
      [
        v('Zooarchaeology 101: A Guide for Calculating MNI and MNE', 'Nathanael Fosaaen', 'YouTube', 'https://www.youtube.com/watch?v=EN1KwKoRZ3s')
      ],
      [
        v('How Dogs (Eventually) Became Our Best Friends', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=nDt0HKSdRRw'),
        v('Lactose Intolerants Beware! The Zooarchaeology of Dairy - Animals 61', 'Archaeology Podcast Network', 'YouTube', 'https://www.youtube.com/watch?v=vOtUNgd66S4')
      ],
      [
        v('Animals, Food, and Ancient Culture: A Primer in Zooarchaeology', 'Chicago Humanities', 'YouTube', 'https://www.youtube.com/watch?v=EdlS8e2s1kU')
      ]
    ],
    lib_arch_370: [
      [
        v('1. Introduction to Human Behavioral Biology', 'Stanford', 'YouTube', 'https://www.youtube.com/watch?v=NNnIGh9g6fA'),
        v('What is Evolution?', 'Stated Clearly', 'YouTube', 'https://www.youtube.com/watch?v=GhHOjC4oxh8')
      ],
      [
        v('Chimpanzee Tool Use', 'Dr. Jane Goodall & the Jane Goodall Institute USA', 'YouTube', 'https://www.youtube.com/watch?v=KFbqeVXzra0'),
        v('When We First Walked', 'PBS Eons', 'YouTube', 'https://www.youtube.com/watch?v=3bFtotU0of4')
      ],
      [
        v('Homo Erectus - The First Humans', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=MP00uxg-274'),
        v('NOVA Science Documentary   -  Dawn of Humanity', 'Amazing Documentaries', 'YouTube', 'https://www.youtube.com/watch?v=RzLJAa5X4Fo')
      ],
      [
        v('Where are all the Denisovans? Ancient DNA', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=NNusMHoSdss'),
        v('Neanderthal Apocalypse: A Journey from Extinction to Genetic Legacy | Extra Long Documentary', 'Get.factual', 'YouTube', 'https://www.youtube.com/watch?v=KMiyN4XuPTY')
      ]
    ],
    lib_arch_375: [
      [
        v('Are They Covering Up History? Sinister Practices At Göbekli Tepe?!', 'History with Kayleigh', 'YouTube', 'https://www.youtube.com/watch?v=e-_G6lqBbrI'),
        v('Gobekli Tepe And The People Who Built It: A Conversation With Archaeologist Jens Notroff', 'Stefan Milo', 'YouTube', 'https://www.youtube.com/watch?v=WgwiUkEL4yE')
      ],
      [
        v('Çatalhöyük: a 9000 year old town - Ian Hodder (Stanford University)', 'Università di Catania - webtv', 'YouTube', 'https://www.youtube.com/watch?v=vmFKBf5OVoI'),
        v('Çatalhöyük (Catal Huyuk) and the Dawn of Civilization', 'History with Cy', 'YouTube', 'https://www.youtube.com/watch?v=mrxh2H7JlP8')
      ],
      [
        v('Çatalhöyük: a 9000 year old town - Ian Hodder (Stanford University)', 'Università di Catania - webtv', 'YouTube', 'https://www.youtube.com/watch?v=vmFKBf5OVoI')
      ],
      [
        v('The Ancient City of Uruk // Mesopotamian Documentary', 'HistoryMush', 'YouTube', 'https://www.youtube.com/watch?v=CrxrlP3qpzo')
      ]
    ],
    lib_arch_358: [
      [
        v('Archaeologists Found a 14,000-Year-Old Settlement in Canada — It Was There During the Last Ice Age', 'Ancient Canada TV', 'YouTube', 'https://www.youtube.com/watch?v=exMQpbR1fck'),
        v('Connecting with Japanese Gulch Artifacts', 'Burke Museum', 'YouTube', 'https://www.youtube.com/watch?v=jDmsN7WqcEM')
      ],
      [
        v('A Wall Worth Building: Making Clam Habitat Great Again', 'Hakai Magazine', 'YouTube', 'https://www.youtube.com/watch?v=22Nytmxw2Z8'),
        v('How Native Americans Used Fish Traps To Hunt', 'GPB Education', 'YouTube', 'https://www.youtube.com/watch?v=30j4CjDomlg')
      ],
      [
        v('The Don Mccune Library   Makah Indian History Time Capsule at Ozette', 'Linda McCune', 'YouTube', 'https://www.youtube.com/watch?v=LavwKwStZEw'),
        v('The Great Plank Houses of the Pacific Northwest Coast', 'Studio Johwey', 'YouTube', 'https://www.youtube.com/watch?v=_ZXdm_mIjFc')
      ],
      [
        v('Inside the Collections: Pacific Northwest Coast Peoples', 'American Museum of Natural History', 'YouTube', 'https://www.youtube.com/watch?v=Mz9OkG_BlRM')
      ]
    ],

    // ==================== ART HISTORY (16 Classes) ====================
    lib_ah_101: [
      [
        v('How to do visual (formal) analysis in art history', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=sM2MOyonDsY'),
        v('How to Analyze Art (Composition)', 'Let’s Learn About Art', 'YouTube', 'https://www.youtube.com/watch?v=qx08Ms1_sX4')
      ],
      [
        v('Akhenaten, Nefertiti, and Three Daughters', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=ryycDVWXDvc'),
        v('The Role of War in the History of Humanity | Full Episode | First Civilizations', 'PBS', 'YouTube', 'https://www.youtube.com/watch?v=-1IoOJBZVkM')
      ],
      [
        v('The Parthenon, Acropolis', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=e143yq1sWyI'),
        v('The complex geometry of Islamic design - Eric Broug', 'TED-Ed', 'YouTube', 'https://www.youtube.com/watch?v=pg1NpMmPv48')
      ],
      [
        v('Hagia Sophia, Istanbul', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=XfpusWEd2jE')
      ]
    ],
    lib_ah_102: [
      [
        v('How one-point linear perspective works', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=eOksHhQ8TLM'),
        v('An introduction to Ming blue and white porcelain | Curator\'s Corner S5 Ep6 #CuratorsCorner', 'The British Museum', 'YouTube', 'https://www.youtube.com/watch?v=uwvRXJd22oI')
      ],
      [
        v('Caravaggio\'s Taking of Christ: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=wDjq2gPGIHk'),
        v('Exploring Color in Mughal Paintings', 'Getty Museum', 'YouTube', 'https://www.youtube.com/watch?v=WO9IkkjQhso')
      ],
      [
        v('Monet\'s Water Lilies: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=fd-Me3EBGYY'),
        v('Waldemar Explores Pissarro, Monet, Renoir and Bazille | The Impressionists Full Series', 'Perspective', 'YouTube', 'https://www.youtube.com/watch?v=3_fOM3Fy37w')
      ],
      [
        v('How to Learn About Contemporary Art | The Art Assignment | PBS Digital Studios', 'The Art Assignment', 'YouTube', 'https://www.youtube.com/watch?v=An3L7hQdkOg'),
        v('Abstract: The Art of Design | Tinker Hatfield: Footwear Design | FULL EPISODE | Netflix', 'Netflix', 'YouTube', 'https://www.youtube.com/watch?v=kaSvGVhtszo')
      ]
    ],
    lib_ah_201: [
      [
        v('The Man Who Knew Every Artist: Giorgio Vasari | Inside the Art Book', 'Master\'s Gaze', 'YouTube', 'https://www.youtube.com/watch?v=wg70BmYM2HE')
      ],
      [
        v('Panofsky Art Interpretation', 'Theresa Kenney', 'YouTube', 'https://www.youtube.com/watch?v=mVe-9mw9Dlo')
      ],
      [
        v('John Berger / Ways of Seeing , Episode 1 (1972)', 'Enlight Studies', 'YouTube', 'https://www.youtube.com/watch?v=P-4LwAuTw7k'),
        v('Dr. Jenkins Presents Linda Nochlin: Why Have There Been No Great Women Artists?', 'Phil Jenkins', 'YouTube', 'https://www.youtube.com/watch?v=oDN4dZ4cEg4')
      ],
      [
        v('Museum in Progress: Decolonizing Museums | Hannah Mason-Macklin | TEDxKingLincolnBronzeville', 'TEDx Talks', 'YouTube', 'https://www.youtube.com/watch?v=XRoRzMOBidc')
      ]
    ],
    lib_ah_210: [
      [
        v('The Arnolfini Portrait by Jan Van Eyck: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=T15Kv6dtYO0'),
        v('Waldemar Challenges The Renaissance Origins | The Renaissance Unchained (Full Series)', 'Perspective', 'YouTube', 'https://www.youtube.com/watch?v=OLfoOK62sZc')
      ],
      [
        v('How Did Michelangelo Paint the Ceiling of the Sistine Chapel?', 'Inspiraggio', 'YouTube', 'https://www.youtube.com/watch?v=_RxBjsyJcuE'),
        v('The Forgotten Queen of Portraits-Why Was She Erased?', 'The enigmatic veil', 'YouTube', 'https://www.youtube.com/watch?v=Dc7E5Lao8n4')
      ],
      [
        v('Great Art Explained: Las Meninas by Diego Velázquez', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=YFI6cQF1ros'),
        v('Waldemar Uncovers The Baroque Tradition | From St. Peters To St. Pauls: Full Series', 'Perspective', 'YouTube', 'https://www.youtube.com/watch?v=ViJtn2tlVl8')
      ],
      [
        v('Why This Is Rembrandt\'s Masterpiece', 'Nerdwriter1', 'YouTube', 'https://www.youtube.com/watch?v=5E8f64yj1Jk'),
        v('\'Tim\'s Vermeer\' Trailer (2014): Tim Jenison, Penn Jillette', 'Moviefone', 'YouTube', 'https://www.youtube.com/watch?v=94pCNUu6qFY')
      ]
    ],
    lib_ah_220: [
      [
        v('UPDATED: Vincent Van Gogh\'s The Starry Night: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=crCPVoPsTtk')
      ],
      [
        v('Picasso’s Guernica: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=qJLH7JAsBHA'),
        v('The Shock of the New - Ep  1 - The Mechanical Paradise', 'WantedRobot', 'YouTube', 'https://www.youtube.com/watch?v=J3ne7Udaetg')
      ],
      [
        v('How to paint like Mark Rothko – No 16 Red, Brown, and Black – with Corey D\'Augustine | IN THE STUDIO', 'The Museum of Modern Art', 'YouTube', 'https://www.youtube.com/watch?v=vSiu8qzHV6c'),
        v('DONALD JUDD : What is the symbolism behind his art ?', 'Art Theory', 'YouTube', 'https://www.youtube.com/watch?v=PHubp_hlWuY')
      ],
      [
        v('Exploring Kara Walker’s Radical Use of Silhouettes | Art21', 'Art21', 'YouTube', 'https://www.youtube.com/watch?v=nrKIGL5ZWNk'),
        v('The Case for Conceptual Art', 'The Art Assignment', 'YouTube', 'https://www.youtube.com/watch?v=VHLs76HLon4')
      ]
    ],
    lib_ah_401: [
      [
        v('Behind the Scenes with a Curator', 'Getty Museum', 'YouTube', 'https://www.youtube.com/watch?v=Umb_VBDtzbE')
      ],
      [
        v('What is art provenance? A Getty Research Institute case study', 'Getty Museum', 'YouTube', 'https://www.youtube.com/watch?v=J9yP1N0nLUg')
      ],
      [
        v('LIVE Q&A with MoMA Exhibition Designers (Nov 14)', 'The Museum of Modern Art', 'YouTube', 'https://www.youtube.com/watch?v=uqb-lDZrZDU')
      ]
    ],
    lib_ah_305: [
      [
        v('Fan Kuan\'s Travelers Amid Mountains and Streams | Northern Song monumental landscape', 'ARTSQ', 'YouTube', 'https://www.youtube.com/watch?v=pgDSoC8d2TU')
      ],
      [
        v('Reviving Traditional Korean Celadons', 'Asian Art Museum', 'YouTube', 'https://www.youtube.com/watch?v=2vSpWt7qC_M')
      ],
      [
        v('Ryoanji', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=WfZe2NLKEns')
      ],
      [
        v('The Great Wave by Hokusai: Great Art Explained', 'Great Art Explained', 'YouTube', 'https://www.youtube.com/watch?v=IBcB_dYtGUg')
      ]
    ],
    lib_ah_315: [
      [
        v('Roman Concrete & the Pantheon Explained', 'Open Yale Courses (Diana Kleiner)', 'Open Yale', 'https://oyc.yale.edu/history-of-art/hsar-252'),
        v('Why hasn\'t the Pantheon\'s dome collapsed?', 'toldinstone', 'YouTube', 'https://www.youtube.com/watch?v=GiDcLsZNMO4')
      ],
      [
        v('Hagia Sophia, Istanbul', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=XfpusWEd2jE')
      ],
      [
        v('How Djenné’s Great Mosque Endures', 'The Exploring Mind', 'YouTube', 'https://www.youtube.com/watch?v=reaC3kdm4A8')
      ],
      [
        v('Fallingwater 3D House by Frank Lloyd Wright', 'Bauhaus Movement', 'YouTube', 'https://www.youtube.com/watch?v=2AIPbJRP71E')
      ]
    ],
    lib_ah_325: [
      [
        v('The Cyanotype - Photographic Processes Series - Chapter 4 of 12', 'George Eastman Museum', 'YouTube', 'https://www.youtube.com/watch?v=3s0hiBi5c4Y')
      ],
      [
        v('Stieglitz, Strand & Adams--Early 20th Century American Photography', 'Deirdre Wills', 'YouTube', 'https://www.youtube.com/watch?v=_MX2fRh6p7g')
      ],
      [
        v('The Hidden Power Of Gordon PARKS Photography (Changing The World A Frame A At Time)', 'The Photographic Eye', 'YouTube', 'https://www.youtube.com/watch?v=A_NP_aM3f34'),
        v('Finding Vivian Maier | 2015 Oscar Nominee | Official US Trailer', 'Independent Film Company', 'YouTube', 'https://www.youtube.com/watch?v=zya5kG_9cFw')
      ],
      [
        v('William Eggleston | TateShots', 'Tate', 'YouTube', 'https://www.youtube.com/watch?v=CcJxRYb57_Y')
      ]
    ],
    lib_ah_335: [
      [
        v('This Man Protects the World\'s Rarest Colors', 'Great Big Story', 'YouTube', 'https://www.youtube.com/watch?v=F8aVfqDKx1U'),
        v('The Story of Ultramarine from the Silk Road to Renoir: The Chemistry of Colour | National Gallery', 'The National Gallery', 'YouTube', 'https://www.youtube.com/watch?v=1EzUlnRtDGM')
      ],
      [
        v('How we uncovered the secrets of the Gallery’s oldest painting | National Gallery', 'The National Gallery', 'YouTube', 'https://www.youtube.com/watch?v=QLWxhlOKEyk')
      ],
      [
        v('Restoring a painting once thought ‘impossible to clean’ | National Gallery', 'The National Gallery', 'YouTube', 'https://www.youtube.com/watch?v=fJhCf3gGzPY')
      ],
      [
        v('Made You Look: A True Story About Fake Art - Documentary Trailer - Now on Netflix', 'What\'s on Netflix', 'YouTube', 'https://www.youtube.com/watch?v=VbH6mjC4WgI'),
        v('How to Spot a Fake Painting [Art Forgery Forensics] | Artrageous with Nate', 'Artrageous with Nate', 'YouTube', 'https://www.youtube.com/watch?v=KA5Kr1qhSyg')
      ]
    ],
    lib_ah_340: [
      [
        v('How to Read Construction Drawings | Beginners Guide to Blueprint Reading | Architectural Drawings', 'Kienen Koga', 'YouTube', 'https://www.youtube.com/watch?v=e5GVlJ_N68I')
      ],
      [
        v('Villa La Rotonda – The Perfect Harmony of the Italian Renaissance', 'This Is Italy', 'YouTube', 'https://www.youtube.com/watch?v=HcJoqs0M23Q')
      ],
      [
        v('How Chicago Invented the Skyscraper | The Chicago School Explained', 'Arkininyo Creatives', 'YouTube', 'https://www.youtube.com/watch?v=nVmb89XQTiw')
      ],
      [
        v('Mass timber: the future of construction? | FT Rethink', 'Financial Times', 'YouTube', 'https://www.youtube.com/watch?v=Lth1hFeoaYU')
      ]
    ],
    lib_ah_345: [
      [
        v('Birth of the Gothic: Abbot Suger and the ambulatory at St. Denis', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=2EciWH-1ya4')
      ],
      [
        v('PBS - Cathedral - David Macaulay', 'anthony223', 'YouTube', 'https://www.youtube.com/watch?v=MZpOd2pHiI0'),
        v('5. Gothic Cathedrals', 'Engineering Models', 'YouTube', 'https://www.youtube.com/watch?v=WiX2amY7G-I')
      ],
      [
        v('PBS NOVA S38E01 Building The Great Cathedrals', 'Barry Rima', 'YouTube', 'https://www.youtube.com/watch?v=j6wyqDjLzJE'),
        v('Rebuilding Notre-Dame: The Science Behind the Restoration | FULL DOCUMENTARY', 'SLICE Full Doc', 'YouTube', 'https://www.youtube.com/watch?v=8AKDf_2TAi0')
      ],
      [
        v('Salisbury Cathedral', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=H4zXQrBeJU8')
      ]
    ],
    lib_ah_350: [
      [
        v('Oldest Cave Art Found in Sulawesi', 'Griffith University', 'YouTube', 'https://www.youtube.com/watch?v=b-wAYtBxn7E')
      ],
      [
        v('Cave of Forgotten Dreams - Official Trailer | HD | IFC Films', 'Independent Film Company', 'YouTube', 'https://www.youtube.com/watch?v=wmMUlNeLApU'),
        v('Chauvet cave: Preserving prehistoric art - BBC News', 'BBC News', 'YouTube', 'https://www.youtube.com/watch?v=3OLaNtKoJFk')
      ],
      [
        v('Tassili n\'Ajjer (UNESCO/NHK)', 'UNESCO', 'YouTube', 'https://www.youtube.com/watch?v=dEtnJHeocKg')
      ],
      [
        v('Ceramics from early Japan, the Jōmon', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=VRxcHHLSe8Y')
      ]
    ],
    lib_ah_355: [
      [
        v('The Mysterious Serpent Shaped Mound', 'Prehistoric North America', 'YouTube', 'https://www.youtube.com/watch?v=felQygy6Iwk')
      ],
      [
        v('Maria Martinez: The Potter of San Ildefonso', 'Nora Eccles Harrison Museum of Art', 'YouTube', 'https://www.youtube.com/watch?v=_bzSKNBKG0M')
      ],
      [
        v('Northwest Coast Formline Design: the Ovoid', 'Lingít Language Learning', 'YouTube', 'https://www.youtube.com/watch?v=TQ0q240gTYs')
      ],
      [
        v('Jaune Quick-to-See Smith: Raising Indigenous voices throughout her art', 'CBS Sunday Morning', 'YouTube', 'https://www.youtube.com/watch?v=hRQB9-9f8EA')
      ]
    ],
    lib_ah_360: [
      [
        v('Sutton Hoo treasures reveal ancient global connections - with Sue Brunning | Curator’s Corner S10 E7', 'The British Museum', 'YouTube', 'https://www.youtube.com/watch?v=65d27rWlU1k'),
        v('DIG! - movie trailer', 'DocuChick', 'YouTube', 'https://www.youtube.com/watch?v=dUZDSzE3qIQ')
      ],
      [
        v('The Lindisfarne Gospels: Medieval Multiculturalism | Collection in Focus | British Library', 'British Library', 'YouTube', 'https://www.youtube.com/watch?v=CU9RJSIUNhY')
      ],
      [
        v('Urnes Stave Church (UNESCO/NHK)', 'UNESCO', 'YouTube', 'https://www.youtube.com/watch?v=87YxCJoJqfw')
      ],
      [
        v('Charlemagne\'s Palace Chapel at Aachen', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=MfkNbXpDQ74')
      ]
    ],
    lib_ah_365: [
      [
        v('Newgrange, a prehistoric tomb in Ireland', 'Smarthistory', 'YouTube', 'https://www.youtube.com/watch?v=YEvWbUZZEzs')
      ],
      [
        v('Julian Cope on Celts: Art and Identity at the British Museum', 'Guardian Podcasts', 'YouTube', 'https://www.youtube.com/watch?v=oAP3nK3_6rg')
      ],
      [
        v('AP Art History: #29 Sarcophagus of Spouses', 'Ms.Sparks', 'YouTube', 'https://www.youtube.com/watch?v=vQwNhXnLHig')
      ],
      [
        v('Inveravon Pictish Stones', 'Arran', 'YouTube', 'https://www.youtube.com/watch?v=wfdpO8AaxQg')
      ]
    ],

    // ==================== LINGUISTICS (7 Classes) ====================
    lib_ling_101: [
      [
        v('What is Linguistics?: Crash Course Linguistics #1', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=3yLXNzDUH58'),
        v('Does language shape how we think? Linguistic relativity & linguistic determinism -- Linguistics 101', 'NativLang', 'YouTube', 'https://www.youtube.com/watch?v=Df25r8pcuI8')
      ],
      [
        v('Morphology: Crash Course Linguistics #2', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=93sK4jTGrss')
      ],
      [
        v('Pragmatics: Crash Course Linguistics #6', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=MPwpk-YgvjQ')
      ],
      [
        v('The linguistic genius of babies | Patricia Kuhl', 'TED', 'YouTube', 'https://www.youtube.com/watch?v=G2XBIkHW954')
      ]
    ],
    lib_ling_201: [
      [
        v('IPA Basics : Place of Articulation', 'Artifexian', 'YouTube', 'https://www.youtube.com/watch?v=xMEFr7ghMTg'),
        v('Vocal Tract MRI Shows The Complexity of Speech', 'Charlie Wiltshire-Marjot', 'YouTube', 'https://www.youtube.com/watch?v=Wrbe5fH888k')
      ],
      [
        v('Step by step through a spectrogram', 'Andy McMillin', 'YouTube', 'https://www.youtube.com/watch?v=lfZ6XSRaRR8')
      ],
      [
        v('Phonemes & Allophones', 'Evan Ashworth', 'YouTube', 'https://www.youtube.com/watch?v=wA9--WJSPws')
      ],
      [
        v('Incredible Zulu click language - The ultimate tongue twister.', 'Stray Along The Way', 'YouTube', 'https://www.youtube.com/watch?v=WHHGOYu6Fl0')
      ]
    ],
    lib_ling_210: [
      [
        v('Long and Short Words: Language Typology', 'Tom Scott', 'YouTube', 'https://www.youtube.com/watch?v=bxARj07jFp0')
      ],
      [
        v('SYNTAX-5: Constituency Tests', 'Dr. Nimer Abusalim (The University of Jordan)', 'YouTube', 'https://www.youtube.com/watch?v=a2kXW3Cs3j4')
      ],
      [
        v('Ergativity: The Most Confusing Concept in Linguistics?', 'languagejones', 'YouTube', 'https://www.youtube.com/watch?v=20XMhcpSNV0')
      ],
      [
        v('PHILOSOPHY - Language: Gricean Pragmatics [HD]', 'Wireless Philosophy', 'YouTube', 'https://www.youtube.com/watch?v=we6uSVf4qss')
      ]
    ],
    lib_ling_401: [
      [
        v('Reconstructing multilingual pasts: Field linguistics meets data-science', 'Language Documentation & Archiving', 'YouTube', 'https://www.youtube.com/watch?v=Uj7Z-Oi65ig')
      ],
      [
        v('Interlinear Glossing EXPLAINED!', 'Sundro', 'YouTube', 'https://www.youtube.com/watch?v=vRFyN7lNIWQ')
      ],
      [
        v('Jennifer Culbertson Keynote: Language Universals in Individual Minds:', 'SIGTYP', 'YouTube', 'https://www.youtube.com/watch?v=UgW8XETnWSQ')
      ]
    ],
    lib_ling_305: [
      [
        v('What Was the Great Vowel Shift?', 'Simon Roper', 'YouTube', 'https://www.youtube.com/watch?v=M16LYaaBedU'),
        v('"The King and the God" - Proto-Indo-European spoken', 'Quellant', 'YouTube', 'https://www.youtube.com/watch?v=P78SJf8NL2k')
      ],
      [
        v('Intro to Historical Linguistics: Comparative Method & Language Family Trees (lesson 3 of 4)', 'NativLang', 'YouTube', 'https://www.youtube.com/watch?v=0GdQEGbkHO0')
      ],
      [
        v('Words we\'ve ruined.', 'RobWords', 'YouTube', 'https://www.youtube.com/watch?v=CVbCY51iz1k')
      ],
      [
        v('Austronesian languages: A Family Across Oceans', 'LangShack', 'YouTube', 'https://www.youtube.com/watch?v=H49-O5Pwc-U')
      ]
    ],
    lib_ling_315: [
      [
        v('Sociolinguistics: Crash Course Linguistics #7', 'CrashCourse', 'YouTube', 'https://www.youtube.com/watch?v=of4XzrbkknM')
      ],
      [
        v('AAVE - African American Vernacular English', 'Langfocus', 'YouTube', 'https://www.youtube.com/watch?v=UZpCdI6ZKU4')
      ],
      [
        v('Gretchen McCulloch - Because Internet Linguistics - Public speaking highlight reel', 'Lingthusiasm', 'YouTube', 'https://www.youtube.com/watch?v=pGFmYiIzSnc')
      ],
      [
        v('WE STILL LIVE HERE - Âs Nutayuneân (Bullfrog Films clip)', 'Bullfrog Films', 'YouTube', 'https://www.youtube.com/watch?v=s0Vi4svvnVg')
      ]
    ],
    lib_ling_325: [
      [
        v('Thoth\'s Pill - an Animated History of Writing', 'NativLang', 'YouTube', 'https://www.youtube.com/watch?v=PdO3IP0Pro8')
      ],
      [
        v('Reading the Pharaoh\'s private mail with Irving Finkel | The Amarna Letters  | Curator\'s Corner Ep100', 'The British Museum', 'YouTube', 'https://www.youtube.com/watch?v=3MZq_ZQDhJA')
      ],
      [
        v('Dr. Alice E. Kober and the Decipherment of Linear B, as Told by John Chadwick', 'David Novak Reads Poetry', 'YouTube', 'https://www.youtube.com/watch?v=w9BkqfwZQQA')
      ],
      [
        v('9 Uncracked Codes & Undeciphered Scripts', 'NativLang', 'YouTube', 'https://www.youtube.com/watch?v=emX-DNtSXpI')
      ]
    ]
  };

  function attachVideos(map) {
    const lib = global.CurioLibrary;
    if (!lib || !Array.isArray(lib.PATHS)) return;
    lib.PATHS.forEach((path) => {
      path.classes.forEach((cls) => {
        const vidGroups = map[cls.id];
        if (!vidGroups || !cls.syllabus || !Array.isArray(cls.syllabus.weeklyPlan)) return;
        cls.syllabus.weeklyPlan.forEach((w, idx) => {
          if (vidGroups[idx]) {
            w.videos = vidGroups[idx];
          }
        });
      });
    });
  }

  global.CurioAttachVideos = attachVideos;
  global.CurioVideoHelpers = { yt, nf, pv, hbo, v };
  attachVideos(HUMANITIES_VIDEOS);
})(window);
