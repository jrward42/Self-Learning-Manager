/* ==========================================================================
   Curio — Rigorous College-Level Module Content & Readings: Art History (10 Classes)
   ========================================================================== */

(function (global) {
  'use strict';

  const ARTH_MODULES = {
    lib_ah_101: [
      {
        focus: 'Art history begins with slow, disciplined looking. This module trains you in formal visual analysis—evaluating line, color, value, spatial illusion, composition, scale, and material medium—before introducing iconography (identifying subjects and symbols) and contextual analysis (patronage, audience, and original setting).',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Reframing Art History, "Introduction to Art History & How to Do Visual (Formal) Analysis."', url: 'https://smarthistory.org/reframing-art-history/' },
          { type: 'OER', citation: 'The Getty Museum: Understanding Formal Analysis (Elements of Art & Principles of Design).', url: 'https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html' },
          { type: 'Book', citation: 'Barnet, S. A Short Guide to Writing About Art (11th ed.), Ch. 2–3.', url: 'https://doi.org/10.2307/3192747' }
        ]
      },
      {
        focus: 'From Paleolithic painted caves to monumental stone temples, early visual culture anchored communities in cosmos and memory. We examine Lascaux and Chauvet, Sumerian votive figures and ziggurats, Egyptian canons of proportion and mortuary reliefs, and Aegean Bronze Age frescoes.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Ancient Near East, Ancient Egypt & Prehistoric Aegean Modules.', url: 'https://smarthistory.org/ancient-mediterranean/' },
          { type: 'OER', citation: 'The Met Heilbrunn Timeline of Art History — Essays on Ancient Near Eastern & Egyptian Art.', url: 'https://www.metmuseum.org/toah/' },
          { type: 'Book', citation: 'Stokstad, M. & Cothren, M. W. Art History (6th ed.), Ch. 1–4.', url: 'https://doi.org/10.2307/1358404' }
        ]
      },
      {
        focus: 'This module compares four major classical and sacred visual traditions across Eurasia: Greek contrapposto and architectural proportion, Gandharan and Gupta Buddhist sculpture, Chola bronze and Hindu temple iconography, and the geometric calligraphy and hypostyle spaces of early Islamic mosques (Córdoba, Damascus).',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Ancient Greece, South Asian Art & Islamic World Chapters.', url: 'https://smarthistory.org/reframing-art-history/' },
          { type: 'Article', citation: 'Flood, F. B. (2009). Objects of Translation: Material Culture and Medieval "Hindu-Muslim" Encounter, Ch. 1.', url: 'https://doi.org/10.37862/aaeportal.00088' },
          { type: 'Book', citation: 'Dehejia, V. Indian Art (Phaidon), Ch. 2–4.', url: 'https://doi.org/10.22215/etd/1986-01185' }
        ]
      },
      {
        focus: 'Contrasting Western medieval visual culture with contemporaneous East Asian mastery, we study Byzantine gold-ground mosaics at Hagia Sophia and Ravenna, Romanesque pilgrimages, Gothic soaring light at Chartres, and Northern Song monumental ink landscapes (Fan Kuan, Guo Xi).',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Byzantine, Medieval Europe & Song Dynasty Painting Modules.', url: 'https://smarthistory.org/' },
          { type: 'Book', citation: 'Camille, M. Gothic Art: Glorious Visions (Perspectives Series), Ch. 1–2.', url: 'https://doi.org/10.5860/choice.34-3132' },
          { type: 'Book', citation: 'Fong, W. C. Beyond Representation: Chinese Painting and Calligraphy, 8th–14th Century.', url: 'https://doi.org/10.5860/choice.30-4789' }
        ]
      }
    ],
    lib_ah_102: [
      {
        focus: 'The 15th and 16th centuries saw parallel flowerings of technical mastery and court patronage worldwide. Alongside Florentine linear perspective and Flemish oil glazing, we examine the extraordinarily refined lost-wax brass plaques of the Kingdom of Benin and imperial Ming Dynasty blue-and-white porcelain.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Early Modern Europe, Kingdom of Benin & Ming Dynasty Art.', url: 'https://smarthistory.org/reframing-art-history/' },
          { type: 'OER', citation: 'The Met Heilbrunn Timeline — "Benin Plaques" & "Ming Dynasty Porcelain."', url: 'https://www.metmuseum.org/toah/' },
          { type: 'Book', citation: 'Brotton, J. The Renaissance Bazaar: From the Silk Road to Michelangelo.', url: 'https://doi.org/10.1086/529603' }
        ]
      },
      {
        focus: 'In the 17th century, global maritime trade connected Dutch living rooms, Mughal Indian courts, and Counter-Reformation Rome. We analyze Caravaggio’s dramatic tenebrism, Bernini’s theatrical sculpture, Dutch still lifes encoding global spice and tulip commerce, Vermeer’s optical interiors, and the jewel-like ateliers of Emperors Jahangir and Shah Jahan.',
        readings: [
          { type: 'Book', citation: 'Brook, T. Vermeer’s Hat: The Seventeenth Century and the Dawn of the Global World, Ch. 1–3.', url: 'https://doi.org/10.1017/s174002280900309x' },
          { type: 'OER', citation: 'National Gallery of Art — Baroque & Dutch Golden Age Curatorial Essays.', url: 'https://www.nga.gov/' },
          { type: 'Book', citation: 'Beach, M. C. Mughal and Rajput Painting (New Cambridge History of India), Ch. 3.', url: 'https://doi.org/10.1017/chol9780521400275' }
        ]
      },
      {
        focus: 'Political revolutions, industrialization, and the invention of photography upended academic art between 1780 and 1890. We trace Goya’s haunting war prints, Turner’s sublime industrial atmospheres, Courbet’s defiant Realism, Manet’s break with illusionism, and how Japanese ukiyo-e prints catalyzed Impressionism.',
        readings: [
          { type: 'Book', citation: 'Clark, T. J. The Painting of Modern Life: Paris in the Art of Manet and His Followers, Ch. 1.', url: 'https://doi.org/10.2307/3051054' },
          { type: 'OER', citation: 'Smarthistory — Becoming Modern: Romanticism, Realism & Impressionism.', url: 'https://smarthistory.org/becoming-modern/' },
          { type: 'Article', citation: 'Baudelaire, C. (1863). "The Painter of Modern Life" (Primary Source Essay).', url: 'https://doi.org/10.4324/9781315833125-26' }
        ]
      },
      {
        focus: 'From Picasso’s fractured Cubist planes and Bauhaus total design to postwar Abstract Expressionism, Pop Art, and global contemporary installations, this module examines how artists continuously redefined what counts as art—and who gets to participate in the global art world.',
        readings: [
          { type: 'OER', citation: 'MoMA Learning — Modern & Contemporary Art Movement Guides.', url: 'https://www.moma.org/learn/moma_learning/' },
          { type: 'Book', citation: 'Foster, H., Krauss, R., Bois, Y.-A. & Buchloh, B. Art Since 1900 (3rd ed.), Selected Chapters.', url: 'https://doi.org/10.1086/adx.24.2.27949380' },
          { type: 'Article', citation: 'Enwezor, O. (2003). "The Postcolonial Constellation: Contemporary Art in a State of Permanent Transition." Research in African Literatures 34(4): 57–82.', url: 'https://doi.org/10.2979/ral.2003.34.4.57' }
        ]
      }
    ],
    lib_ah_201: [
      {
        focus: 'Who invented art history? We begin with Giorgio Vasari’s 1550 Lives of the Artists—which established biography and stylistic progress—before examining Giovanni Morelli’s connoisseurship, Heinrich Wölfflin’s paired formal principles (linear vs. painterly), and Clement Greenberg’s modernist formalism.',
        readings: [
          { type: 'Primary Source', citation: 'Vasari, G. (1550/1568). Lives of the Most Excellent Painters, Sculptors, and Architects — Prefaces.', url: 'https://doi.org/10.4324/9780203138786-12' },
          { type: 'Book', citation: 'Wölfflin, H. Principles of Art History (1915), Introduction.', url: 'https://doi.org/10.4324/9780203138786-21' },
          { type: 'Book', citation: 'Hatt, M. & Klonk, C. Art History: A Critical Introduction to Its Methods, Ch. 2 & 4.', url: 'https://doi.org/10.7765/9781526192325' }
        ]
      },
      {
        focus: 'How do images communicate layered cultural meanings? You will study Erwin Panofsky’s three-tier iconological method (pre-iconographical description, iconographical identification, and deeper cultural iconology) alongside Ferdinand de Saussure and Roland Barthes’s semiotics.',
        readings: [
          { type: 'Article', citation: 'Panofsky, E. (1939). "Introductory" in Studies in Iconology: Humanistic Themes in the Art of the Renaissance.', url: 'https://doi.org/10.1016/c2013-0-11652-2' },
          { type: 'Article', citation: 'Bal, M. & Bryson, N. (1991). "Semiotics and Art History." The Art Bulletin 73(2): 174–208.', url: 'https://doi.org/10.2307/3045790' },
          { type: 'Book', citation: 'D’Alleva, A. Methods and Theories of Art History (2nd ed.), Ch. 2.', url: 'https://openlibrary.org/works/OL2681982W' }
        ]
      },
      {
        focus: 'In the 1970s, social and feminist art historians challenged the myth of the solitary male genius. We read Linda Nochlin’s landmark 1971 essay "Why Have There Been No Great Women Artists?", John Berger’s Ways of Seeing, and Griselda Pollock’s analyses of class, patronage, and the gaze.',
        readings: [
          { type: 'Article', citation: 'Nochlin, L. (1971). "Why Have There Been No Great Women Artists?" ARTnews (January 1971).', url: 'https://openlibrary.org/works/OL21978402W' },
          { type: 'Book', citation: 'Berger, J. Ways of Seeing (Penguin / BBC), Ch. 1–3.', url: 'https://doi.org/10.4324/9780080468389-8' },
          { type: 'Article', citation: 'Pollock, G. (1988). "Modernity and the Spaces of Femininity." In Vision and Difference.', url: 'https://openlibrary.org/works/OL15414471W' }
        ]
      },
      {
        focus: 'Contemporary art history interrogates the discipline’s own Eurocentric foundations. We explore global art history, postcolonial critiques of "primitivism" in modernism, provenance and restitution ethics, and visual studies expanding beyond fine art to photography, textiles, and digital media.',
        readings: [
          { type: 'Article', citation: 'Nelson, R. S. (1997). "The Map of Art History." The Art Bulletin 79(1): 28–40.', url: 'https://doi.org/10.2307/3046228' },
          { type: 'Book', citation: 'Mirzoeff, N. How to See the World: An Introduction to Images, from Self-Portraits to Selfies, Maps to Movies, and More.', url: 'https://doi.org/10.1086/698184' },
          { type: 'OER', citation: 'Tate Art Terms & Critical Theory Essays.', url: 'https://www.tate.org.uk/art/art-terms' }
        ]
      }
    ],
    lib_ah_210: [
      {
        focus: 'Two parallel revolutions transformed European painting around 1420: Filippo Brunelleschi and Masaccio’s mathematical one-point linear perspective in Florence, and Jan van Eyck and Rogier van der Weyden’s luminous, jewel-like oil glazing in Flanders. We compare workshop guilds, civic patronage, and optical realism across both regions.',
        readings: [
          { type: 'Book', citation: 'Baxandall, M. Painting and Experience in Fifteenth-Century Italy, Ch. 1–2 ("Conditions of Trade" & "The Period Eye").', url: 'https://doi.org/10.2307/2077056' },
          { type: 'OER', citation: 'Smarthistory — Early Renaissance in Florence & Northern Europe.', url: 'https://smarthistory.org/europe-1300-1800/' },
          { type: 'Article', citation: 'Seidel, L. (1989). "Jan van Eyck’s Arnolfini Portrait: Business as Usual?" Critical Inquiry 16(1): 54–86.', url: 'https://doi.org/10.1086/448526' }
        ]
      },
      {
        focus: 'Moving into the High Renaissance (c. 1495–1530), we examine Leonardo da Vinci’s sfumato and anatomical notebooks, Michelangelo’s Sistine Chapel and sculptural terribilità, Raphael’s harmonious papal frescoes, Sofonisba Anguissola’s court portraiture, and Venetian colore (color and atmosphere) in Bellini and Titian.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — High Renaissance & Venice Modules.', url: 'https://smarthistory.org/europe-1300-1800/' },
          { type: 'Book', citation: 'Goffen, R. Renaissance Rivals: Michelangelo, Leonardo, Raphael, Titian.', url: 'https://doi.org/10.2307/20474261' },
          { type: 'Article', citation: 'Garrard, M. D. (1994). "Here’s Looking at Me: Sofonisba Anguissola and the Problem of the Woman Artist." Renaissance Quarterly 47(3): 556–622.', url: 'https://doi.org/10.2307/2863021' }
        ]
      },
      {
        focus: 'In response to the Protestant Reformation, Catholic Baroque art embraced theatrical light, visceral emotion, and illusionistic space. We study Caravaggio’s radical naturalism, Artemisia Gentileschi’s powerful biblical heroines, Gian Lorenzo Bernini’s sculptural fusion of marble and architecture, and Diego Velázquez’s self-reflexive Spanish court masterwork Las Meninas.',
        readings: [
          { type: 'Book', citation: 'Garrard, M. D. Artemisia Gentileschi: The Image of the Female Hero in Italian Baroque Art, Ch. 1.', url: 'https://doi.org/10.2307/1358189' },
          { type: 'Article', citation: 'Snyder, J. & Cohen, T. (1980). "Reflexions on Las Meninas: Paradox Lost." Critical Inquiry 7(2): 429–447.', url: 'https://doi.org/10.1086/448107' },
          { type: 'OER', citation: 'The Met Heilbrunn Timeline — Baroque Rome & Golden Age Spain.', url: 'https://www.metmuseum.org/toah/' }
        ]
      },
      {
        focus: 'Without royal or Catholic church commissions, the 17th-century Dutch Republic pioneered an open middle-class art market. We examine Rembrandt’s deeply psychological portraits and drypoint etchings, Johannes Vermeer’s quiet domestic light, Frans Hals’s bravura brushwork, and Rachel Ruysch’s botanical still lifes.',
        readings: [
          { type: 'Book', citation: 'Alpers, S. The Art of Describing: Dutch Art in the Seventeenth Century, Ch. 1–2.', url: 'https://doi.org/10.7208/chicago/9780226201665.001.0001' },
          { type: 'Book', citation: 'Schama, S. Rembrandt’s Eyes (or The Embarrassment of Riches).', url: 'https://doi.org/10.2307/3051386' },
          { type: 'OER', citation: 'National Gallery of Art — Dutch Paintings of the Seventeenth Century Online Catalog.', url: 'https://www.nga.gov/' }
        ]
      }
    ],
    lib_ah_220: [
      {
        focus: 'In mid-19th-century Paris, artists abandoned salon history painting to capture fleeting urban light, cafés, railways, and suburban leisure. We examine Manet’s flattened planes, Berthe Morisot and Mary Cassatt’s modern domestic spaces, Monet’s serial landscapes, and Post-Impressionist structural and expressive departures in Cézanne, Seurat, and Van Gogh.',
        readings: [
          { type: 'OER', citation: 'MoMA Learning — Impressionism & Post-Impressionism Themes.', url: 'https://www.moma.org/learn/moma_learning/' },
          { type: 'Book', citation: 'Rewald, J. The History of Impressionism, Ch. 7–9.', url: 'https://openlibrary.org/works/OL9817861W' },
          { type: 'Article', citation: 'Garb, T. (1998). Bodies of Modernity: Figure and Flesh in Fin-de-Siècle France, Ch. 4.', url: 'https://doi.org/10.1057/9780230246843_1' }
        ]
      },
      {
        focus: 'Between 1907 and 1939, avant-garde movements shattered pictorial convention across Europe and the Americas. We trace Analytic and Synthetic Cubism (Picasso, Braque), Kandinsky and Malevich’s leap into pure abstraction, Dada anti-art and Duchamp’s readymades, Bauhaus functionalism, and Surrealist dreamscapes (Frida Kahlo, Remedios Varo, Salvador Dalí).',
        readings: [
          { type: 'Article', citation: 'Krauss, R. (1979). "Grids." October 9: 50–64.', url: 'https://doi.org/10.2307/778321' },
          { type: 'Book', citation: 'Hughes, R. The Shock of the New, Ch. 1–3.', url: 'https://openlibrary.org/works/OL8090838W' },
          { type: 'Book', citation: 'Chadwick, W. Women Artists and the Surrealist Movement, Ch. 1–2.', url: 'https://doi.org/10.2307/25557045' }
        ]
      },
      {
        focus: 'After World War II, avant-garde energy expanded from Paris to New York, Tokyo, and São Paulo. We study Abstract Expressionism (Pollock, Lee Krasner, Rothko), Japanese Gutai performance-painting, Pop Art’s embrace of mass media (Warhol, Lichtenstein), and Minimalism’s industrial geometry (Donald Judd, Agnes Martin).',
        readings: [
          { type: 'Article', citation: 'Greenberg, C. (1960). "Modernist Painting." Forum Lectures (Primary Source).', url: 'https://doi.org/10.37862/aaeportal.00407.006' },
          { type: 'Article', citation: 'Judd, D. (1965). "Specific Objects." Arts Yearbook 8 (Primary Source).', url: 'https://doi.org/10.1093/acprof:oso/9780199682744.003.0006' },
          { type: 'OER', citation: 'MoMA Learning — Abstract Expressionism, Pop Art & Minimalism.', url: 'https://www.moma.org/learn/moma_learning/' }
        ]
      },
      {
        focus: 'Since the late 1960s, art has moved off the canvas into ideas, landscapes, bodies, and social activism. This module explores Conceptual Art, Feminist performance (Ana Mendieta, Judy Chicago), Land Art (Robert Smithson), institutional critique (Fred Wilson), and global contemporary practices (Yayoi Kusama, Kara Walker, Ai Weiwei, Olafur Eliasson).',
        readings: [
          { type: 'Article', citation: 'LeWitt, S. (1967). "Paragraphs on Conceptual Art." Artforum 5(10): 79–83.', url: 'https://doi.org/10.14236/ewic/cat2010.7' },
          { type: 'Article', citation: 'Krauss, R. (1979). "Sculpture in the Expanded Field." October 8: 30–44.', url: 'https://doi.org/10.3828/sj.2009.2' },
          { type: 'OER', citation: 'Tate — Conceptual Art, Land Art & Institutional Critique Guides.', url: 'https://www.tate.org.uk/art/art-terms' }
        ]
      }
    ],
    lib_ah_401: [
      {
        focus: 'Great exhibitions begin with an incisive question that makes familiar objects speak in new ways. You will define a focused curatorial thesis, mine open-access museum repositories (The Met, National Gallery of Art, Smithsonian), and select an 8–10 object checklist with balanced media and visual rhythm.',
        readings: [
          { type: 'OER', citation: 'The Met Open Access Collection & Curatorial Research Guides.', url: 'https://www.metmuseum.org/art/collection' },
          { type: 'Book', citation: 'Obrist, H. U. Ways of Curating (Farrar, Straus and Giroux), Ch. 1–3.', url: 'https://doi.org/10.51427/ptl.fdv.2017.0060' }
        ]
      },
      {
        focus: 'Museum wall labels are a specialized form of public scholarship—distilling complex provenance, technique, and meaning into 80–120 vivid, jargon-free words. You will research each object’s exhibition history and craft engaging labels that guide visitors’ eyes.',
        readings: [
          { type: 'Book', citation: 'Serrell, B. Exhibit Labels: An Interpretive Approach (2nd ed.), Ch. 2 & 7.', url: 'https://doi.org/10.5040/9798216405337' },
          { type: 'OER', citation: 'National Gallery of Art — Open Access Object Provenance & Curatorial Entries.', url: 'https://www.nga.gov/open-access-images.html' }
        ]
      },
      {
        focus: 'You bring your exhibition together by designing the gallery floor sequence (sightlines, thematic pairings, lighting mood) and authoring a 1,000-word catalog essay situating your thesis in current scholarship.',
        readings: [
          { type: 'Book', citation: 'Ferguson, B. W., Greenberg, R. & Nairne, S. (eds.). Thinking About Exhibitions.', url: 'https://doi.org/10.4324/9780203991534' },
          { type: 'Book', citation: 'Barnet, S. A Short Guide to Writing About Art, Ch. 9 ("Writing the Research Paper").', url: 'https://openlibrary.org/works/OL550933W' }
        ]
      }
    ],
    lib_ah_305: [
      {
        focus: 'Chinese visual culture prized enduring bronze ritual craft and the "Three Perfections"—poetry, calligraphy, and monochrome ink painting. We examine Shang and Zhou piece-mold ritual bronzes, Wang Xizhi’s calligraphic lineage, and Northern/Southern Song landscape painting (Fan Kuan, Ma Yuan) as philosophical reflections of Daoist and Neo-Confucian cosmos.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Chinese Art (Bronzes, Calligraphy & Song Landscapes).', url: 'https://smarthistory.org/asia/china/' },
          { type: 'Book', citation: 'Clunas, C. Art in China (2nd ed., Oxford History of Art), Ch. 1 & 4.', url: 'https://doi.org/10.2307/3177292' },
          { type: 'Book', citation: 'Cahill, J. Chinese Painting (Skira), Ch. 2–4.', url: 'https://doi.org/10.1515/9780824841973-008' }
        ]
      },
      {
        focus: 'Korean art forged distinctive aesthetic traditions bridging continental China and island Japan. This module examines Three Kingdoms gold crowns, the luminous jade-green inlaid celadon ceramics of the Goryeo Dynasty, austere Joseon white porcelain "moon jars," and lively genre paintings (Kim Hongdo).',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Korean Art (Goryeo Celadon & Joseon Dynasty).', url: 'https://smarthistory.org/asia/korea/' },
          { type: 'OER', citation: 'The Met Heilbrunn Timeline — Essays on Goryeo Celadon & Joseon Porcelain.', url: 'https://www.metmuseum.org/toah/' },
          { type: 'Book', citation: 'Portal, J. Korea: Art and Archaeology (British Museum Press), Ch. 3–4.', url: 'https://doi.org/10.1093/oao/9781884446054.013.90000372246' }
        ]
      },
      {
        focus: 'Exploring Japanese sacred and aristocratic arts, we trace Nara-period Buddhist bronze sculpture, Heian narrative handscrolls (Tale of Genji), Muromachi Zen dry rock gardens (Ryōan-ji), Momoyama gold-leaf folding screens (Kano school), and the quiet rustic aesthetic of tea-ceremony ceramics (wabi-sabi).',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Japanese Art (Buddhist Temples, Zen Gardens & Screens).', url: 'https://smarthistory.org/asia/japan/' },
          { type: 'Book', citation: 'Mason, P. History of Japanese Art (2nd ed.), Ch. 4–6.', url: 'https://doi.org/10.2307/133113' },
          { type: 'Book', citation: 'Tanizaki, J. In Praise of Shadows (Classic Essay on Japanese Aesthetics).', url: 'https://doi.org/10.1353/mod.2026.a994685' }
        ]
      },
      {
        focus: 'During the Edo period (1603–1868), booming urban print culture in Edo (Tokyo) produced ukiyo-e ("pictures of the floating world"). We analyze polychrome woodblock collaboration among publishers, carvers, and artists (Utamaro, Hokusai, Hiroshige), their explosive impact on European Japonisme, and modern/contemporary East Asian art.',
        readings: [
          { type: 'OER', citation: 'Smithsonian National Museum of Asian Art — Ukiyo-e & Edo Print Essays.', url: 'https://asia.si.edu/' },
          { type: 'Book', citation: 'Guth, C. Art of Edo Japan: The Artist and the City 1615–1868.', url: 'https://doi.org/10.2307/2385444' },
          { type: 'Article', citation: 'Weisberg, G. P. (1975). Japonisme: Japanese Influence on French Art, 1854–1910.', url: 'https://doi.org/10.2307/3049693' }
        ]
      }
    ],
    lib_ah_315: [
      {
        focus: 'Architecture organizes human movement, power, and gravity. Beginning with Greek post-and-lintel orders (Doric, Ionic, Corinthian) and the optical refinements of the Parthenon, we trace how Roman hydraulic concrete unlocked vaulted interiors, culminating in the unreinforced 43-meter dome of the Pantheon.',
        readings: [
          { type: 'OER', citation: 'Open Yale Courses HSAR 252: Roman Architecture — Lectures on Orders, Concrete & the Pantheon.', url: 'https://oyc.yale.edu/history-of-art/hsar-252' },
          { type: 'Primary Source', citation: 'Vitruvius. De Architectura (Ten Books on Architecture) — Firmness, Commodity, and Delight.', url: 'https://openlibrary.org/works/OL1847603W' },
          { type: 'Book', citation: 'Ching, F. D. K., Jarzombek, M. & Prakash, V. A Global History of Architecture (3rd ed.), Ch. 5–6.', url: 'https://doi.org/10.1525/jsah.2008.67.1.134' }
        ]
      },
      {
        focus: 'Sacred buildings choreograph light and acoustics to evoke the transcendent. We compare the hovering pendentive dome of Byzantine Hagia Sophia, the rhythmic forest of arches and muqarnas stalactite vaults of Islamic mosques (Córdoba, Alhambra, Süleymaniye), and the skeletal flying buttresses and stained-glass walls of Gothic cathedrals.',
        readings: [
          { type: 'OER', citation: 'Smarthistory — Hagia Sophia, Alhambra, Great Mosque of Córdoba & Chartres Cathedral.', url: 'https://smarthistory.org/' },
          { type: 'Book', citation: 'Pentcheva, B. V. Hagia Sophia: Sound, Space, and Spirit in Byzantium.', url: 'https://iconsofsound.stanford.edu/' },
          { type: 'Book', citation: 'Hillenbrand, R. Islamic Architecture: Form, Function, and Meaning, Ch. 2.', url: 'https://doi.org/10.1515/9781474469159' }
        ]
      },
      {
        focus: 'Expanding beyond stone monuments, this module pairs Andrea Palladio’s symmetrical Renaissance villas with masterful non-Western structural traditions: earthquake-resilient Japanese mortise-and-tenon timber shrines (Ise, Hōryū-ji) and the monumental annual community-replastered earthen Great Mosque of Djenné in Mali.',
        readings: [
          { type: 'Book', citation: 'Ching, F. D. K., Jarzombek, M. & Prakash, V. A Global History of Architecture, Selected Chapters on Timber & Earthen Traditions.', url: 'https://doi.org/10.1525/jsah.2008.67.1.134' },
          { type: 'Article', citation: 'Bourgeois, J.-L. (1987). "The History of the Great Mosques of Djenné." African Arts 20(3): 54–63.', url: 'https://doi.org/10.2307/3336477' },
          { type: 'Primary Source', citation: 'Palladio, A. (1570). The Four Books of Architecture (I Quattro Libri dell’Architettura).', url: 'https://openlibrary.org/works/OL3299015W' }
        ]
      },
      {
        focus: 'Steel frames, reinforced concrete, plate glass, and elevators transformed skylines in the 20th century. We examine the Chicago School, Bauhaus and International Style (Mies van der Rohe, Le Corbusier), Frank Lloyd Wright’s organic architecture, and contemporary parametric and climate-resilient urban design.',
        readings: [
          { type: 'Book', citation: 'Frampton, K. Modern Architecture: A Critical History (5th ed.), Part II–III.', url: 'https://doi.org/10.17454/ardeth10-11.19' },
          { type: 'OER', citation: 'ArchDaily — AD Classics Plans, Sections & Essays on Landmark Modern Buildings.', url: 'https://www.archdaily.com/tag/ad-classics' },
          { type: 'Book', citation: 'Jacobs, J. The Death and Life of Great American Cities, Ch. 1–2.', url: 'https://doi.org/10.1007/978-3-658-10438-2_22' }
        ]
      }
    ],
    lib_ah_325: [
      {
        focus: 'When photography was announced in 1839, it felt like magic: nature drawing itself with light and chemistry. We examine Niépce’s heliographs, Daguerre’s mirror-like silvered copper daguerreotypes, Fox Talbot’s paper calotypes, Anna Atkins’s groundbreaking botanical cyanotypes, and Julia Margaret Cameron’s atmospheric portraits.',
        readings: [
          { type: 'OER', citation: 'MoMA Learning — Early Photography & Camera Processes.', url: 'https://www.moma.org/learn/moma_learning/themes/photography/' },
          { type: 'Book', citation: 'Marien, M. W. Photography: A Cultural History (4th ed.), Ch. 1–3.', url: 'https://doi.org/10.1080/03087298.1997.10443727' },
          { type: 'Article', citation: 'Batchen, G. (1997). Burning with Desire: The Conception of Photography, Ch. 1.', url: 'https://doi.org/10.1086/384292' }
        ]
      },
      {
        focus: 'Could a mechanical camera be a fine art? We trace the battle between soft-focus Pictorialism and crisp "Straight Photography" championed by Alfred Stieglitz, Paul Strand, Imogen Cunningham, and Group f/64 (Ansel Adams, Edward Weston), alongside experimental Bauhaus photograms by László Moholy-Nagy.',
        readings: [
          { type: 'OER', citation: 'The Met Heilbrunn Timeline — "Alfred Stieglitz" & "Group f/64."', url: 'https://www.metmuseum.org/toah/' },
          { type: 'Book', citation: 'Newhall, B. The History of Photography (5th ed.), Ch. 9–11.', url: 'https://openlibrary.org/works/OL11088635W' },
          { type: 'Article', citation: 'Benjamin, W. (1931). "Little History of Photography" (Classic Critical Essay).', url: 'https://doi.org/10.7208/chicago/9780226049069.001.0001' }
        ]
      },
      {
        focus: 'Portable 35mm cameras turned photography into an urgent witness of social struggle and everyday urban poetry. We study FSA Depression-era documentary work (Dorothea Lange, Gordon Parks), Henri Cartier-Bresson’s "decisive moment," and street photography by Vivian Maier, Garry Winogrand, and Saul Leiter.',
        readings: [
          { type: 'Book', citation: 'Sontag, S. On Photography (Farrar, Straus and Giroux), "In Plato’s Cave" & "Melancholy Objects."', url: 'https://doi.org/10.1007/978-1-137-08886-4_5' },
          { type: 'Book', citation: 'Barthes, R. Camera Lucida: Reflections on Photography, Part I (Studium and Punctum).', url: 'https://doi.org/10.1007/978-1-137-08886-4_6' },
          { type: 'Article', citation: 'Rosler, M. (1981). "In, Around, and Afterthoughts (On Documentary Photography)."', url: 'https://doi.org/10.4324/9780080468389-12' }
        ]
      },
      {
        focus: 'From William Eggleston’s pioneering fine-art color prints and Cindy Sherman’s postmodern staged Film Stills to Andreas Gursky’s monumental digital composites and modern generative/computational imagery, this module asks what becomes of photographic "truth" in the digital age.',
        readings: [
          { type: 'OER', citation: 'MoMA Learning — Staging, Color & Digital Manipulation in Contemporary Photography.', url: 'https://www.moma.org/learn/moma_learning/themes/photography/' },
          { type: 'Book', citation: 'Cotton, C. The Photograph as Contemporary Art (4th ed., Thames & Hudson), Ch. 1–3.', url: 'https://doi.org/10.1525/aft.2005.32.4.14' },
          { type: 'Article', citation: 'Ritchin, F. Bending the Frame: Photojournalism, Documentary, and the Citizen.', url: 'https://doi.org/10.3202/caa.reviews.2014.26' }
        ]
      }
    ],
    lib_ah_335: [
      {
        focus: 'Before 19th-century paint tubes, artists were applied chemists grinding minerals, roots, and insects into pigment. We trace the trade routes and chemistry of ultramarine (lapis lazuli), vermilion, lead white, cochineal carmine, Indian yellow, and Prussian blue—exploring how pigment availability dates paintings to the exact decade.',
        readings: [
          { type: 'OER', citation: 'Harvard Art Museums — Forbes Pigment Collection & Pigment History Database.', url: 'https://harvardartmuseums.org/collections' },
          { type: 'Book', citation: 'Finlay, V. Color: A Natural History of the Palette, Selected Chapters.', url: 'https://doi.org/10.1515/9780691222714-014' },
          { type: 'Primary Source', citation: 'Cennini, C. (c. 1400). Il Libro dell’Arte (The Craftsman’s Handbook) — Pigment & Tempera Recipes.', url: 'https://doi.org/10.1515/9783110688702-024' }
        ]
      },
      {
        focus: 'Modern museum laboratories peer right through layers of paint without touching the canvas. You will learn how X-radiography reveals lead-white compositions and reused canvases, how infrared reflectography uncovers carbon underdrawings and artists’ changes of mind (pentimenti), and how microscopic paint cross-sections map stratigraphy.',
        readings: [
          { type: 'OER', citation: 'The Getty Conservation Institute — Technical Art History & Imaging Case Studies.', url: 'https://www.getty.edu/conservation/' },
          { type: 'Article', citation: 'Alfeld, M. et al. (2013). "A mobile instrument for in situ scanning macro-XRF investigation of historical paintings." Journal of Analytical Atomic Spectrometry 28: 760–767.', url: 'https://doi.org/10.1039/c3ja30341a' },
          { type: 'Book', citation: 'Bomford, D. & Leonard, M. (eds.). Issues in the Conservation of Paintings.', url: 'https://openlibrary.org/works/OL18607739W' }
        ]
      },
      {
        focus: 'Should a 500-year-old painting look freshly painted or gracefully aged? This module dives into conservation ethics—reversibility, yellowed varnish removal, inpainting fills, the fierce 1980s Sistine Chapel cleaning debate, and preserving ephemeral contemporary materials like plastics and video tape.',
        readings: [
          { type: 'Book', citation: 'Muñoz Viñas, S. Contemporary Theory of Conservation (Routledge), Ch. 1 & 7.', url: 'https://doi.org/10.1179/sic.2002.47.supplement-1.25' },
          { type: 'Article', citation: 'Beck, J. & Daley, M. (1993). Art Restoration: The Culture, the Business and the Scandal (Sistine Chapel Debate).', url: 'https://doi.org/10.2307/1506492' },
          { type: 'OER', citation: 'AIC (American Institute for Conservation) — Code of Ethics & Guidelines for Practice.', url: 'https://www.culturalheritage.org/about-conservation/code-of-ethics' }
        ]
      },
      {
        focus: 'Why do master forgers fool experts—and how does science catch them? Examining famous cases including Han van Meegeren’s fake Vermeers and Wolfgang Beltracchi’s modernist forgeries, we explore anachronistic synthetic pigments (titanium white), dendrochronology of oak panels, and provenance forensics.',
        readings: [
          { type: 'Book', citation: 'Dolnick, E. The Forger’s Spell: A True Story of Vermeer, Nazis, and the Greatest Art Hoax of the Twentieth Century.', url: 'https://doi.org/10.1017/cbo9780511804205.004' },
          { type: 'Book', citation: 'Charney, N. The Art of Forgery: The Minds, Motives and Methods of Master Forgers.', url: 'https://doi.org/10.5040/9781350545168' },
          { type: 'Article', citation: 'Craddock, P. (2009). Scientific Investigation of Copies, Fakes and Forgeries, Ch. 1 & 12.', url: 'https://doi.org/10.4324/9780080939001' }
        ]
      }
    ]
  };

  if (typeof global.CurioApplyEnrichment === 'function') {
    global.CurioApplyEnrichment(ARTH_MODULES);
  }
})(window);
