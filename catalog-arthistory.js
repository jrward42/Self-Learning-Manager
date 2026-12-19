/* ==========================================================================
   Curio — Art History Learning Path Catalog
   ========================================================================== */

(function (global) {
  'use strict';

  global.CurioLibrary = global.CurioLibrary || { PATHS: [] };

  global.CurioLibrary.PATHS.push({
    id: 'lib_arthistory',
    title: 'Art History',
    degreeType: 'Self-Designed B.A.',
    icon: '🖼️',
    color: 'plum',
    inspiredBy: 'Inspired by art history curricula at Yale, Courtauld Institute, Harvard, MIT & Smarthistory',
    description:
      'Learn to read visual culture across millennia and continents—from visual analysis and ancient monuments to Renaissance workshops, global exchanges, modern avant-gardes, and museum curation.',
    classes: [
      // ---- REQUIRED CLASSES ----
      {
        id: 'lib_ah_101',
        code: 'ARTH 101',
        title: 'Visual Analysis & Global Art: Prehistory to 1400',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Build the core toolkit of formal analysis—line, composition, medium, iconography—while surveying global art from Paleolithic caves to Gothic cathedrals and Song Dynasty painting.',
        syllabus: {
          academicBasis: 'Modeled on Smarthistory Global Survey I & MIT 4.601 (Introduction to Art History)',
          objectives: [
            'Perform close formal analysis of painting, sculpture, architecture, and decorative arts.',
            'Connect artistic form to patronage, ritual, politics, and sacred spaces across cultures.',
            'Compare visual traditions across the Ancient Near East, Mediterranean, Asia, Africa, and Europe.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'How to Look: Formal Analysis, Medium & Iconography', focus: 'Composition, light, color, scale, and distinguishing formal vs. contextual reading.' },
            { weeks: 'Weeks 4–6', topic: 'Sacred Monuments: Paleolithic, Mesopotamia, Egypt & Aegean', focus: 'Lascaux, ziggurats, canons of proportion, and temple architecture.' },
            { weeks: 'Weeks 7–9', topic: 'Classical, Buddhist, Hindu & Islamic Visual Traditions', focus: 'Greek contrapposto, Gandharan sculpture, Great Mosque of Córdoba, and calligraphy.' },
            { weeks: 'Weeks 10–12', topic: 'Medieval Europe, Byzantium & East Asian Ink Painting', focus: 'Hagia Sophia mosaics, Chartres stained glass, and Song Dynasty landscapes.' }
          ],
          project: 'Write a 500-word close visual analysis of a single pre-1400 object from The Met’s online collection—describing only what your eyes observe before adding context.'
        },
        resources: [
          { title: 'Smarthistory — Reframing Art History (Open Textbook)', url: 'https://smarthistory.org/reframing-art-history/', type: 'book', note: 'Peer-reviewed global art history textbook with high-res visuals and essays', modules: [0, 1, 2, 3] },
          { title: 'The Met: Heilbrunn Timeline of Art History', url: 'https://www.metmuseum.org/toah/', type: 'article', note: 'Chronological essays and museum objects spanning every continent', modules: [1, 2, 3] },
          { title: 'How to do visual (formal) analysis in art history (Smarthistory)', url: 'https://www.youtube.com/watch?v=sM2MOyonDsY', type: 'video', note: 'Conversational on-site analyses recorded directly in front of artworks', modules: [0, 1, 2] },
          { title: 'The Getty Museum: Understanding Formal Analysis', url: 'https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html', type: 'article', note: 'Clear glossary of elements of art and principles of design', modules: [0] }
        ],
        modules: [
          'How to Look: Formal Analysis, Medium & Iconography',
          'Sacred Monuments: Paleolithic, Mesopotamia, Egypt & Aegean',
          'Classical, Buddhist, Hindu & Islamic Visual Traditions',
          'Medieval Europe, Byzantium & East Asian Ink Painting'
        ]
      },
      {
        id: 'lib_ah_102',
        code: 'ARTH 102',
        title: 'Global Art: Renaissance to the Present',
        tier: 'Foundations',
        requirement: 'Required',
        credits: 4,
        description:
          'Follow the transformation of art from 15th-century Florence, Edo Japan, and Mughal ateliers through Baroque drama, Enlightenment print culture, modernism, and global contemporary art.',
        syllabus: {
          academicBasis: 'Modeled on Smarthistory Global Survey II & Harvard HAA 10',
          objectives: [
            'Trace how trade, printing, colonialism, and industrialization reshaped artistic materials and subjects.',
            'Recognize major shifts from Renaissance naturalism and Baroque theatricality to Impressionism and abstraction.',
            'Situate Western art movements alongside contemporaneous Edo, Mughal, Qing, and Benin royal traditions.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Early Modern Worlds: Italian & Northern Renaissance, Benin & Ming', focus: 'Linear perspective, oil glazing, lost-wax Benin bronzes, and blue-and-white porcelain.' },
            { weeks: 'Weeks 4–6', topic: 'Baroque, Mughal Miniatures & Global Trade Networks', focus: 'Caravaggio’s chiaroscuro, Dutch still lifes, Vermeer, and Shah Jahan’s ateliers.' },
            { weeks: 'Weeks 7–9', topic: 'Revolutions, Romanticism, Realism & Impressionism', focus: 'Goya, Turner, Courbet, Manet, Monet, and the impact of photography and Japonisme.' },
            { weeks: 'Weeks 10–12', topic: '20th-Century Avant-Gardes to Global Contemporary Art', focus: 'Cubism, Bauhaus, Abstract Expressionism, Pop, and contemporary installation art.' }
          ],
          project: 'Pair two artworks created in the same century from different continents (e.g., 1600s Netherlands & Mughal India) and compare their materials, patrons, and visual goals.'
        },
        resources: [
          { title: 'Smarthistory — World Art History (1400 to Present)', url: 'https://smarthistory.org/', type: 'course', note: 'Complete open-access multimedia modules for Renaissance through Contemporary art', modules: [0, 1, 2, 3] },
          { title: 'National Gallery of Art — Collection & Stories', url: 'https://www.nga.gov/', type: 'other', note: 'High-resolution zoomable paintings and curatorial essays', modules: [0, 1, 2] },
          { title: 'The Art Assignment (PBS Digital Studios on YouTube)', url: 'https://www.youtube.com/@theartassignment', type: 'video', note: 'Engaging deep dives into art movements, concepts, and masterpieces', modules: [2, 3] },
          { title: 'Google Arts & Culture — Global Museum Collections', url: 'https://artsandculture.google.com/', type: 'other', note: 'Gigapixel artwork zoom and virtual walks through world museums', modules: [0, 1, 3] }
        ],
        modules: [
          'Early Modern Worlds: Italian & Northern Renaissance, Benin & Ming',
          'Baroque, Mughal Miniatures & Global Trade Networks',
          'Revolutions, Romanticism, Realism & Impressionism',
          '20th-Century Avant-Gardes to Global Contemporary Art'
        ]
      },
      {
        id: 'lib_ah_201',
        code: 'ARTH 201',
        title: 'Art Historical Methods, Criticism & Historiography',
        tier: 'Core',
        requirement: 'Required',
        credits: 3,
        description:
          'Go behind the scenes of how art history is written—studying Vasari, Wölfflin’s formalism, Panofsky’s iconology, social art history, feminist critique, and postcolonial theory.',
        syllabus: {
          academicBasis: 'Modeled on Courtauld Methods of Art History & Columbia Art Humanities',
          objectives: [
            'Apply multiple interpretive frameworks (formalism, iconography, social history, feminist analysis) to the same work.',
            'Understand how the Western "canon" was constructed from Giorgio Vasari onward.',
            'Evaluate primary sources such as artists’ letters, guild contracts, and exhibition reviews.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Biography, Connoisseurship & Formalism', focus: 'Giorgio Vasari, Heinrich Wölfflin’s visual pairs, and Clement Greenberg.' },
            { weeks: 'Weeks 4–6', topic: 'Iconography, Iconology & Semiotics', focus: 'Erwin Panofsky’s three levels of meaning, symbols, and visual signs.' },
            { weeks: 'Weeks 7–9', topic: 'Social Art History, Patronage & Feminist Critiques', focus: 'T.J. Clark, Linda Nochlin’s "Why Have There Been No Great Women Artists?", and gender.' },
            { weeks: 'Weeks 10–12', topic: 'Decolonizing Art History & Global Visual Studies', focus: 'Challenging Eurocentrism, provenance, and visual culture beyond the fine arts.' }
          ],
          project: 'Select one famous painting (e.g., Velázquez’s Las Meninas or Manet’s Olympia) and interpret it using 3 different art historical methods.'
        },
        resources: [
          { title: 'Ways of Seeing (John Berger — Open Library)', url: 'https://openlibrary.org/works/OL1818908W/Ways_of_seeing', type: 'book', note: 'Landmark accessible book on how power, gender, and media shape looking', modules: [2, 3] },
          { title: 'Tate Art Terms & Concepts Glossary', url: 'https://www.tate.org.uk/art/art-terms', type: 'article', note: 'Crisp definitions of critical movements, methods, and artistic terms', modules: [0, 1, 2] },
          { title: 'The Courtauld Institute — Research & Public Lectures', url: 'https://courtauld.ac.uk/', type: 'article', note: 'Leading art history research essays and scholarly discussions', modules: [1, 3] },
          { title: 'Tate YouTube — Art History & Criticism Explainers', url: 'https://www.youtube.com/@Tate', type: 'video', note: 'Curators and critics unpacking theory, feminism, and global modernism', modules: [2, 3] }
        ],
        modules: [
          'Biography, Connoisseurship & Formalism',
          'Iconography, Iconology & Semiotics',
          'Social Art History, Patronage & Feminist Critiques',
          'Decolonizing Art History & Global Visual Studies'
        ]
      },
      {
        id: 'lib_ah_210',
        code: 'ARTH 210',
        title: 'Renaissance & Baroque Art in Europe',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Study the workshops, guilds, and court commissions of 15th–17th century Italy, Flanders, Spain, and the Dutch Republic—from Brunelleschi and van Eyck to Artemisia Gentileschi and Rembrandt.',
        syllabus: {
          academicBasis: 'Modeled on Yale Renaissance Art & National Gallery of Art Lectures',
          objectives: [
            'Explain technical breakthroughs in linear perspective, oil painting, fresco, and intaglio printmaking.',
            'Compare Italian humanist ideals with Northern European microscopic naturalism.',
            'Analyze Counter-Reformation drama and Dutch mercantile visual culture in the Baroque era.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Early Renaissance Florence & Northern Oil Painting', focus: 'Brunelleschi, Donatello, Masaccio, Jan van Eyck, and Rogier van der Weyden.' },
            { weeks: 'Weeks 4–6', topic: 'High Renaissance Masters & Venetian Color', focus: 'Leonardo, Michelangelo, Raphael, Sofonisba Anguissola, and Titian.' },
            { weeks: 'Weeks 7–9', topic: 'Italian & Spanish Baroque: Light, Drama & Illusion', focus: 'Caravaggio, Bernini, Artemisia Gentileschi, and Diego Velázquez.' },
            { weeks: 'Weeks 10–12', topic: 'The Dutch Golden Age: Portraits, Interiors & Prints', focus: 'Rembrandt’s etchings, Vermeer’s optical realism, and Rachel Ruysch’s still lifes.' }
          ],
          project: 'Examine a high-resolution scan of Jan van Eyck’s Arnolfini Portrait or Velázquez’s Las Meninas and list 8 hidden symbolic or optical details.'
        },
        resources: [
          { title: 'Smarthistory: Renaissance & Baroque Europe', url: 'https://smarthistory.org/europe-1300-1800/', type: 'course', note: 'Detailed essays and museum videos on Florence, Venice, Flanders, and Rome', modules: [0, 1, 2, 3] },
          { title: 'The Forgotten Queen of Portraits-Why Was She Erased? (The enigmatic veil)', url: 'https://www.youtube.com/watch?v=Dc7E5Lao8n4', type: 'video', note: 'Curator talks and conservation studies of Renaissance & Dutch masters', modules: [0, 1, 3] },
          { title: 'Painting and Experience in Fifteenth-Century Italy (Michael Baxandall — Open Library)', url: 'https://openlibrary.org/works/OL2664611W/Painting_and_experience_in_fifteenth_century_Italy', type: 'book', note: 'Classic study of the "period eye", pigments, and Renaissance contracts', modules: [0, 1] },
          { title: 'The Met Heilbrunn Timeline: Baroque Art & Dutch Republic', url: 'https://www.metmuseum.org/toah/', type: 'article', note: 'Curatorial essays on Caravaggio, Rembrandt, Vermeer, and printmaking', modules: [2, 3] }
        ],
        modules: [
          'Early Renaissance Florence & Northern Oil Painting',
          'High Renaissance Masters & Venetian Color',
          'Italian & Spanish Baroque: Light, Drama & Illusion',
          'The Dutch Golden Age: Portraits, Interiors & Prints'
        ]
      },
      {
        id: 'lib_ah_220',
        code: 'ARTH 220',
        title: 'Modern & Contemporary Art (1850–Present)',
        tier: 'Core',
        requirement: 'Required',
        credits: 4,
        description:
          'Chart the radical reinvention of art in the modern era—from Impressionism, Cubism, and Surrealism to Abstract Expressionism, conceptual art, land art, and digital/social practice.',
        syllabus: {
          academicBasis: 'Modeled on MoMA Modern Art Curriculum & Tate Modern Frameworks',
          objectives: [
            'Explain why artists broke with academic illusionism in response to photography, urbanization, and war.',
            'Distinguish major modern and postmodern movements by visual strategy and manifesto.',
            'Analyze contemporary art forms including performance, video, site-specific installation, and digital media.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Impressionism, Post-Impressionism & Modern Life', focus: 'Manet, Morisot, Cézanne, Van Gogh, and painting modern cities in plein air.' },
            { weeks: 'Weeks 4–6', topic: 'Early 20th-Century Avant-Gardes: Cubism, Dada & Surrealism', focus: 'Picasso, Braque, Kandinsky, Duchamp’s readymades, Frida Kahlo, and Bauhaus design.' },
            { weeks: 'Weeks 7–9', topic: 'Postwar Shifts: Abstract Expressionism, Pop & Minimalism', focus: 'Pollock, Krasner, Rothko, Warhol, Judd, and the shift to New York & Tokyo (Gutai).' },
            { weeks: 'Weeks 10–12', topic: 'Conceptual, Feminist, Land & Global Contemporary Art', focus: 'Yayoi Kusama, Kara Walker, Ai Weiwei, Olafur Eliasson, and institutional critique.' }
          ],
          project: 'Choose a single decade (e.g., 1910s or 1960s) and curate a 5-work "Manifesto Board" explaining how those artists challenged tradition.'
        },
        resources: [
          { title: 'MoMA Learning — Modern & Contemporary Art Themes', url: 'https://www.moma.org/learn/moma_learning/', type: 'course', note: 'Curated Museum of Modern Art study guides, artworks, and primary quotes', modules: [0, 1, 2, 3] },
          { title: 'How to paint like Mark Rothko – No 16 Red, Brown, and Black – with Corey D\'Augustine | IN THE STUDIO (The Museum of Modern Art)', url: 'https://www.youtube.com/watch?v=vSiu8qzHV6c', type: 'video', note: 'How-to-paint analyses (Pollock, Rothko, Kusama) and curatorial talks', modules: [1, 2, 3] },
          { title: 'Tate: Modern & Contemporary Art Movements', url: 'https://www.tate.org.uk/art/art-terms', type: 'article', note: 'Clear essays on Dada, Surrealism, Minimalism, and Conceptual Art', modules: [1, 2, 3] },
          { title: 'The Shock of the New (Robert Hughes — Open Library)', url: 'https://openlibrary.org/works/OL1818914W/The_shock_of_the_new', type: 'book', note: 'Witty, unforgettable tour of 20th-century modern art and architecture', modules: [0, 1, 2] }
        ],
        modules: [
          'Impressionism, Post-Impressionism & Modern Life',
          'Early 20th-Century Avant-Gardes: Cubism, Dada & Surrealism',
          'Postwar Shifts: Abstract Expressionism, Pop & Minimalism',
          'Conceptual, Feminist, Land & Global Contemporary Art'
        ]
      },
      {
        id: 'lib_ah_401',
        code: 'ARTH 401',
        title: 'Senior Capstone: Curating a Virtual Exhibition',
        tier: 'Capstone',
        requirement: 'Required',
        credits: 4,
        description:
          'Step into the curator’s shoes—researching a theme, selecting 8–10 artworks from open museum collections, writing wall labels, and designing a cohesive virtual exhibition catalog.',
        syllabus: {
          academicBasis: 'Modeled on MIT Curatorial Studies & Courtauld Curating Seminars',
          objectives: [
            'Develop an original curatorial thesis connecting artworks across periods, media, or cultures.',
            'Write engaging, jargon-free museum wall labels and a 1,000-word exhibition essay.',
            'Consider spatial sequencing, lighting, accessibility, and provenance ethics in exhibition design.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–4', topic: 'Curatorial Thesis & Object Checklist Selection', focus: 'Define your theme and assemble 8–10 open-access works from Met, NGA, or Rijksmuseum.' },
            { weeks: 'Weeks 5–8', topic: 'Researching Provenance & Writing Wall Labels', focus: 'Draft crisp 100-word object labels that guide visitors’ eyes without lecturing.' },
            { weeks: 'Weeks 9–12', topic: 'Gallery Sequencing & Exhibition Catalog Essay', focus: 'Map room-by-room visual dialogues and finalize your personal exhibition booklet.' }
          ],
          project: 'Assemble a complete 8-artwork Virtual Exhibition Dossier with title, curatorial intro, wall labels, and open-access museum links.'
        },
        resources: [
          { title: 'The Met Open Access Collection (490,000+ Public Domain Artworks)', url: 'https://www.metmuseum.org/art/collection', type: 'other', note: 'Search high-resolution public domain works to build your checklist', modules: [0, 1] },
          { title: 'National Gallery of Art — Open Access Images', url: 'https://www.nga.gov/open-access-images.html', type: 'other', note: 'Downloadable open-access masterpieces with curatorial provenance notes', modules: [0, 1] },
          { title: 'The Getty Museum — Curating & Exhibition Design Videos (YouTube)', url: 'https://www.youtube.com/@gettymuseum', type: 'video', note: 'Behind-the-scenes looks at how curators design gallery narratives', modules: [1, 2] }
        ],
        modules: [
          'Curatorial Thesis & Object Checklist Selection',
          'Researching Provenance & Writing Wall Labels',
          'Gallery Sequencing & Exhibition Catalog Essay'
        ]
      },

      // ---- ELECTIVES ----
      {
        id: 'lib_ah_305',
        code: 'ARTH 305',
        title: 'East Asian Art: China, Japan & Korea',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Explore bronze ritual vessels, monochrome ink landscapes, Zen gardens, Korean celadon ceramics, and Japanese ukiyo-e woodblock prints.',
        syllabus: {
          academicBasis: 'Modeled on Harvard & Freer/Sackler Smithsonian Asian Art Curricula',
          objectives: [
            'Understand the aesthetic ideals of brushwork, empty space (ma), and literati ink painting.',
            'Trace cross-cultural exchanges in Buddhist sculpture and ceramic technology across China, Korea, and Japan.',
            'Analyze how Edo-period ukiyo-e prints (Hokusai, Hiroshige) transformed global visual culture.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Chinese Ritual Bronzes, Calligraphy & Song Landscapes', focus: 'Shang bronzes, the "Three Perfections" (poetry, calligraphy, painting), and Fan Kuan.' },
            { weeks: 'Weeks 4–6', topic: 'Korean Celadon, Joseon Painting & Ceramic Mastery', focus: 'Goryeo inlaid celadon, moon jars, and genre painting.' },
            { weeks: 'Weeks 7–9', topic: 'Japanese Buddhist Art, Zen Gardens & Folding Screens', focus: 'Nara temples, Ryōan-ji dry garden, Kano school gold screens, and tea-bowl aesthetics (wabi-sabi).' },
            { weeks: 'Weeks 10–12', topic: 'Ukiyo-e Woodblock Prints & Modern East Asian Art', focus: 'Utamaro, Hokusai’s Great Wave, Hiroshige, and contemporary Asian voices.' }
          ],
          project: 'Do a visual comparison between a Song Dynasty hanging scroll and a European oil landscape—contrasting perspective, medium, and the viewer’s journey.'
        },
        resources: [
          { title: 'Smarthistory: Art of Asia (China, Japan & Korea)', url: 'https://smarthistory.org/asia/', type: 'course', note: 'Rich essays and videos on bronzes, celadon, Zen gardens, and ukiyo-e', modules: [0, 1, 2, 3] },
          { title: 'Smithsonian National Museum of Asian Art (Freer & Sackler)', url: 'https://asia.si.edu/', type: 'other', note: 'Open-access masterpieces of Chinese, Japanese, and Korean art', modules: [0, 1, 2] },
          { title: 'The Met Heilbrunn Timeline: Woodblock Prints in the Ukiyo-e Style', url: 'https://www.metmuseum.org/toah/', type: 'article', note: 'Curatorial essays on Edo printmaking, tea ceremonies, and Chinese ink painting', modules: [2, 3] },
          { title: 'How to do visual (formal) analysis in art history (Smarthistory)', url: 'https://www.youtube.com/watch?v=sM2MOyonDsY', type: 'video', note: 'Close readings of Hokusai, Fan Kuan, and Korean celadon vessels', modules: [0, 1, 3] }
        ],
        modules: [
          'Chinese Ritual Bronzes, Calligraphy & Song Landscapes',
          'Korean Celadon, Joseon Painting & Ceramic Mastery',
          'Japanese Buddhist Art, Zen Gardens & Folding Screens',
          'Ukiyo-e Woodblock Prints & Modern East Asian Art'
        ]
      },
      {
        id: 'lib_ah_315',
        code: 'ARTH 315',
        title: 'History of Architecture & Sacred Spaces',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Read buildings as cultural texts—from Roman domes, Islamic muqarnas vaults, and Gothic flying buttresses to Japanese timber joinery and modernist glass towers.',
        syllabus: {
          academicBasis: 'Modeled on Open Yale HSAR 252 (Roman Architecture) & MIT History of Architecture',
          objectives: [
            'Read architectural plans, sections, and elevations alongside structural principles (post-and-lintel, arch, dome, steel frame).',
            'Analyze how light, acoustics, and geometry shape sacred and civic spaces.',
            'Trace how industrialization and concrete/steel reshaped 20th-century cities.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Classical Orders, Roman Concrete & the Pantheon', focus: 'Doric/Ionic/Corinthian orders, barrel vaults, domes, and civic forums.' },
            { weeks: 'Weeks 4–6', topic: 'Byzantine, Islamic & Gothic Sacred Geometry', focus: 'Pendentive domes (Hagia Sophia), hypostyle mosques, pointed arches, and stained glass.' },
            { weeks: 'Weeks 7–9', topic: 'Renaissance Palazzi, Timber Traditions & Vernacular Craft', focus: 'Palladian villas, Japanese mortise-and-tenon shrines, and earthen architecture (Djenné).' },
            { weeks: 'Weeks 10–12', topic: 'Modernist Steel, Organic Architecture & Contemporary Cities', focus: 'Bauhaus, Frank Lloyd Wright, Le Corbusier, Zaha Hadid, and sustainable design.' }
          ],
          project: 'Photograph and analyze 1 notable building in your own city—identifying its structural system, facade rhythm, and historical influences.'
        },
        resources: [
          { title: 'Open Yale Courses HSAR 252: Roman Architecture', url: 'https://oyc.yale.edu/history-of-art/hsar-252', type: 'course', note: 'Full Yale video lectures on architectural engineering and urbanism', modules: [0] },
          { title: 'Smarthistory: Global Architecture Essays & Site Videos', url: 'https://smarthistory.org/', type: 'video', note: 'Walkthroughs of the Pantheon, Hagia Sophia, Alhambra, and Chartres', modules: [0, 1, 2] },
          { title: 'ArchDaily — Architecture Classics Archive', url: 'https://www.archdaily.com/tag/ad-classics', type: 'article', note: 'Floor plans, sections, and analyses of landmark modern buildings', modules: [3] },
          { title: 'Open Yale Courses YouTube — Architecture Lectures', url: 'https://www.youtube.com/@YaleCourses', type: 'video', note: 'Full-length university architecture lectures', modules: [0, 1, 2] }
        ],
        modules: [
          'Classical Orders, Roman Concrete & the Pantheon',
          'Byzantine, Islamic & Gothic Sacred Geometry',
          'Renaissance Palazzi, Timber Traditions & Vernacular Craft',
          'Modernist Steel, Organic Architecture & Contemporary Cities'
        ]
      },
      {
        id: 'lib_ah_325',
        code: 'ARTH 325',
        title: 'History of Photography & Visual Media',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Trace how the camera revolutionized human vision—from daguerreotypes and Victorian cyanotypes to documentary photojournalism, street photography, and digital image-making.',
        syllabus: {
          academicBasis: 'Modeled on MoMA Seeing Through Photographs & George Eastman Museum',
          objectives: [
            'Understand early photographic chemistry (daguerreotype, calotype, cyanotype, wet-plate collodion).',
            'Evaluate photography’s dual role as artistic expression and contested documentary "truth".',
            'Analyze how framing, timing, and sequence create meaning in street, portrait, and conceptual photography.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Invention of Photography: Daguerreotypes to Cyanotypes', focus: 'Niépce, Daguerre, Fox Talbot, Anna Atkins’ botanical cyanotypes, and Julia Margaret Cameron.' },
            { weeks: 'Weeks 4–6', topic: 'Pictorialism, Straight Photography & Modernist Vision', focus: 'Alfred Stieglitz, Paul Strand, Imogen Cunningham, Ansel Adams, and Bauhaus photograms.' },
            { weeks: 'Weeks 7–9', topic: 'Documentary, Photojournalism & Street Photography', focus: 'Dorothea Lange, Gordon Parks, Henri Cartier-Bresson, Vivian Maier, and Saul Leiter.' },
            { weeks: 'Weeks 10–12', topic: 'Color, Conceptual Staging & the Digital Image', focus: 'William Eggleston, Cindy Sherman, Andreas Gursky, and AI/computational photography.' }
          ],
          project: 'Choose 1 iconic photograph and analyze its framing, light, vantage point, and historical context—then shoot a modern homage on your phone.'
        },
        resources: [
          { title: 'MoMA: Seeing Through Photographs (Curated Collection & Guides)', url: 'https://www.moma.org/learn/moma_learning/themes/photography/', type: 'course', note: 'MoMA’s exploration of photographic genres, techniques, and ethics', modules: [0, 1, 2, 3] },
          { title: 'George Eastman Museum — Photographic Processes (YouTube)', url: 'https://www.youtube.com/@GeorgeEastmanMuseum', type: 'video', note: 'Fascinating live lab demos of daguerreotypes, cyanotypes, and tintypes', modules: [0, 1] },
          { title: 'On Photography (Susan Sontag — Open Library)', url: 'https://openlibrary.org/works/OL1818909W/On_photography', type: 'book', note: 'Essential philosophical essays on cameras, memory, and visual ethics', modules: [2, 3] },
          { title: 'The Met Heilbrunn Timeline: History of Photography', url: 'https://www.metmuseum.org/toah/', type: 'article', note: 'Scholarly timelines from 1839 to contemporary conceptual photography', modules: [0, 2, 3] }
        ],
        modules: [
          'Invention of Photography: Daguerreotypes to Cyanotypes',
          'Pictorialism, Straight Photography & Modernist Vision',
          'Documentary, Photojournalism & Street Photography',
          'Color, Conceptual Staging & the Digital Image'
        ]
      },
      {
        id: 'lib_ah_335',
        code: 'ARTH 335',
        title: 'Technical Art History: Pigments, Forgeries & Conservation',
        tier: 'Electives',
        requirement: 'Elective',
        credits: 3,
        description:
          'Peek beneath the paint surface using X-rays, infrared reflectography, and pigment chemistry to uncover hidden underdrawings, historic trade pigments, and famous art forgeries.',
        syllabus: {
          academicBasis: 'Modeled on National Gallery London Technical Bulletin & Harvard Straus Center for Conservation',
          objectives: [
            'Identify historic pigments (ultramarine, vermilion, lead white, Prussian blue) and how they date artworks.',
            'Understand how X-radiography, infrared reflectography, and cross-sections reveal artists’ pentimenti.',
            'Evaluate ethical dilemmas in art restoration, cleaning controversies, and forgery detection.'
          ],
          weeklyPlan: [
            { weeks: 'Weeks 1–3', topic: 'Alchemy of Color: Historic Pigments & Binding Media', focus: 'Lapis lazuli, cochineal, egg tempera vs. linseed oil, and synthetic 19th-century tubes.' },
            { weeks: 'Weeks 4–6', topic: 'Seeing Beneath the Surface: X-Ray & Infrared Imaging', focus: 'Underdrawings, hidden portraits beneath masterpieces, and brushwork forensics.' },
            { weeks: 'Weeks 7–9', topic: 'Conservation Ethics & Restoration Debates', focus: 'Varnish removal, Sistine Chapel cleaning debate, and reversible conservation treatments.' },
            { weeks: 'Weeks 10–12', topic: 'Art Forgery, Provenance & Scientific Authentication', focus: 'Han van Meegeren’s fake Vermeers, anachronistic pigments, and dendrochronology of wood panels.' }
          ],
          project: 'Explore Harvard’s Forbes Pigment Collection online and write a mini-profile of 3 historic pigments (origin, toxicity, and famous paintings that used them).'
        },
        resources: [
          { title: 'Harvard Art Museums: Forbes Pigment Collection & Conservation', url: 'https://harvardartmuseums.org/collections', type: 'other', note: 'World-famous library of over 2,500 historic pigments used to authenticate art', modules: [0, 3] },
          { title: 'How we uncovered the secrets of the Gallery’s oldest painting | National Gallery (The National Gallery)', url: 'https://www.youtube.com/watch?v=QLWxhlOKEyk', type: 'video', note: 'Conservators revealing X-rays, underdrawings, and varnish cleaning live', modules: [1, 2] },
          { title: 'Color: A Natural History of the Palette (Victoria Finlay — Open Library)', url: 'https://openlibrary.org/works/OL2664617W/Color', type: 'book', note: 'Captivating travelogue through the history and chemistry of pigments', modules: [0] },
          { title: 'The Getty Conservation Institute — Research & Case Studies', url: 'https://www.getty.edu/conservation/', type: 'article', note: 'Open technical reports on painting, sculpture, and wall conservation', modules: [1, 2, 3] }
        ],
        modules: [
          'Alchemy of Color: Historic Pigments & Binding Media',
          'Seeing Beneath the Surface: X-Ray & Infrared Imaging',
          'Conservation Ethics & Restoration Debates',
          'Art Forgery, Provenance & Scientific Authentication'
        ]
      }
    ]
  });
})(window);
