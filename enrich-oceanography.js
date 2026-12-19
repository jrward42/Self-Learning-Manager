/* ==========================================================================
   Curio — Rigorous College-Level Module Content & Readings: Oceanography (10 Classes)
   ========================================================================== */

(function (global) {
  'use strict';

  const OCEAN_MODULES = {
    lib_ocn_101: [
      {
        focus: 'Humanity’s scientific knowledge of the ocean spans Polynesian swell-chart navigation, the landmark 1872–1876 HMS Challenger expedition, Marie Tharp’s mid-20th-century hand-drawn seafloor maps revealing the global mid-ocean ridge system, and today’s satellite altimetry and autonomous profiling floats.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography (Pressbooks OER), Ch. 1–2 ("Introduction to the Oceans" & "Getting Our Bearings").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Book', citation: 'Felt, H. Soundings: The Story of the Remarkable Woman Who Mapped the Ocean Floor (Marie Tharp).', url: 'https://openlibrary.org/works/OL8090838W' },
          { type: 'Article', citation: 'Tharp, M. & Frankel, H. (1986). "Mappers of the Deep." Natural History 95(10): 49–62.', url: 'https://doi.org/10.1080/03745484209445189' }
        ]
      },
      {
        focus: 'Water’s polar hydrogen bonds give the ocean its extraordinary heat capacity, buffering Earth’s climate. You will study salinity (~35 PSU), density stratification across the thermocline, halocline, and pycnocline, and how light attenuation creates the photic, twilight, and midnight zones while sound travels thousands of kilometers.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 5–6 ("Chemical Oceanography" & "Physical Properties of Seawater").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Book', citation: 'Garrison, T. & Ellis, R. Oceanography: An Invitation to Marine Science (9th ed.), Ch. 6–7.', url: 'https://doi.org/10.5670/oceanog.2006.103' },
          { type: 'OER', citation: 'NOAA National Ocean Service — Ocean Layers, Salinity & Density Primers.', url: 'https://oceanservice.noaa.gov/' }
        ]
      },
      {
        focus: 'The ocean is in perpetual motion driven by solar heating, winds, Earth’s rotation, and lunar/solar gravity. This module introduces the Coriolis deflection, subtropical gyres, coastal upwelling supporting Earth’s richest fisheries, wave energy propagation, and spring vs. neap tidal cycles.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 9–11 ("Ocean Circulation", "Waves", & "Tides").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Book', citation: 'Trujillo, A. P. & Thurman, H. V. Essentials of Oceanography (13th ed.), Ch. 7–9.', url: 'https://doi.org/10.5962/bhl.title.59942' },
          { type: 'Article', citation: 'Talley, L. D. et al. (2011). Descriptive Physical Oceanography (6th ed.), Ch. 1.', url: 'https://doi.org/10.1016/b978-0-7506-4552-2.10001-0' }
        ]
      },
      {
        focus: 'Over 90% of Earth’s habitable volume lies beneath the sea surface. We connect physical and chemical ocean zones to marine life—from microscopic phytoplankton producing half of Earth’s oxygen to deep-sea trenches—and evaluate modern ocean stewardship challenges including overfishing, plastic pollution, and marine protected areas.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 7 & 14 ("Primary Production" & "Ocean Ecosystems").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'OER', citation: 'Smithsonian Ocean Portal — Ocean Life, Ecosystems & Conservation Essays.', url: 'https://ocean.si.edu/' },
          { type: 'Book', citation: 'Earle, S. A. The World Is Blue: How Our Fate and the Ocean’s Are One.', url: 'https://doi.org/10.1596/42318' }
        ]
      }
    ],
    lib_ocn_102: [
      {
        focus: 'The seafloor is the birthplace and graveyard of Earth’s tectonic plates. We examine how magnetic striping symmetrical across mid-ocean ridges confirmed Vine–Matthews–Morley seafloor spreading, why oceanic basaltic crust is younger than 200 million years, and how transform faults offset the global ridge crest.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 3–4 ("Plate Tectonics" & "Seafloor Features").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Article', citation: 'Vine, F. J. & Matthews, D. H. (1963). "Magnetic Anomalies Over Oceanic Ridges." Nature 199: 947–949.', url: 'https://doi.org/10.1038/201591a0' },
          { type: 'Book', citation: 'Seibold, E. & Berger, W. The Sea Floor: An Introduction to Marine Geology (4th ed.), Ch. 1–2.', url: 'https://doi.org/10.1007/978-3-662-03317-3' }
        ]
      },
      {
        focus: 'Beneath the waves lie canyons deeper than the Grand Canyon and mountain ranges longer than the Andes. You will contrast passive vs. active continental margins, turbidity currents carving submarine canyons, Mariana-style subduction trenches, volcanic island arcs, and mantle-plume hotspot chains like the Hawaiian–Emperor seamounts.',
        readings: [
          { type: 'OER', citation: 'NOAA Ocean Exploration — Multibeam Bathymetry & Seafloor Province Guides.', url: 'https://oceanexplorer.noaa.gov/' },
          { type: 'Article', citation: 'Wessel, P., Sandwell, D. T. & Kim, S.-S. (2010). "The Global Seamount Census." Oceanography 23(1): 24–33.', url: 'https://doi.org/10.1111/j.1365-246x.2011.05076.x' },
          { type: 'Book', citation: 'Kennett, J. P. Marine Geology, Ch. 4–5.', url: 'https://doi.org/10.1016/0025-3227(92)90010-f' }
        ]
      },
      {
        focus: 'In 1977, the submersible Alvin discovered 350°C "black smoker" hydrothermal vents along the Galápagos Rift—upending biology by revealing thriving ecosystems powered by chemosynthesis rather than sunlight. We study vent fluid chemistry, alkaline "Lost City" carbonate chimneys, and hydrothermal theories for the origin of life.',
        readings: [
          { type: 'Article', citation: 'Corliss, J. B. et al. (1979). "Submarine Thermal Springs on the Galápagos Rift." Science 203(4385): 1073–1083.', url: 'https://doi.org/10.1126/science.203.4385.1073' },
          { type: 'Article', citation: 'Martin, W., Baross, J., Kelley, D. & Russell, M. J. (2008). "Hydrothermal vents and the origin of life." Nature Reviews Microbiology 6: 805–814.', url: 'https://doi.org/10.1038/nrmicro1991' },
          { type: 'OER', citation: 'WHOI Dive & Discover — Hydrothermal Vent Geology & Alvin Expeditions.', url: 'https://www.whoi.edu/' }
        ]
      },
      {
        focus: 'Deep-sea sediments accumulate grain by grain into an unbroken multimillion-year archive of Earth’s climate. You will classify lithogenous, biogenous (calcareous and siliceous oozes), hydrogenous, and cosmogenous sediments, understand the Carbonate Compensation Depth (CCD), and see how oxygen isotopes in foraminifera shells track Ice Age cycles.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 12 ("Ocean Sediments").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Article', citation: 'Zachos, J. et al. (2001). "Trends, Rhythms, and Aberrations in Global Climate 65 Ma to Present." Science 292(5517): 686–693.', url: 'https://doi.org/10.1126/science.1059412' },
          { type: 'Book', citation: 'Ruddiman, W. F. Earth’s Climate: Past and Future (3rd ed.), Ch. 10–11.', url: 'https://openlibrary.org/works/OL20368888W' }
        ]
      }
    ],
    lib_ocn_201: [
      {
        focus: 'Earth’s oceans and atmosphere form a coupled heat engine redistributing solar energy from equator to poles. We examine trade winds and westerlies, the Coriolis force on a rotating sphere, Ekman spiral wind-driven transport (net 90° right in the Northern Hemisphere), and geostrophic flow.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 8–9 ("Atmospheric Circulation" & "Ocean Circulation").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'OER', citation: 'MIT OCW: Earth, Atmospheric & Planetary Sciences — Geophysical Fluid Dynamics Notes.', url: 'https://ocw.mit.edu/search/?d=Earth%2C%20Atmospheric%2C%20and%20Planetary%20Sciences&q=oceanography' },
          { type: 'Book', citation: 'Stewart, R. H. Introduction to Physical Oceanography (Open PDF Textbook, Texas A&M), Ch. 9–10.', url: 'https://openlibrary.org/works/OL1262495W' }
        ]
      },
      {
        focus: 'Why is the Gulf Stream narrow, deep, and fast while the Canary Current on the eastern Atlantic is wide and sluggish? This module explores Stommel’s westward intensification theory, warm- and cold-core mesoscale eddies, and how Ekman divergence drives cold, nutrient-rich coastal upwelling off California, Peru, and Benguela.',
        readings: [
          { type: 'Article', citation: 'Stommel, H. (1948). "The Westward Intensification of Wind-Driven Ocean Currents." Eos, Transactions American Geophysical Union 29(2): 202–206.', url: 'https://doi.org/10.1029/tr029i002p00202' },
          { type: 'Book', citation: 'Talley, L. D., Pickard, G. L., Emery, W. J. & Swift, J. H. Descriptive Physical Oceanography (6th ed.), Ch. 7.', url: 'https://doi.org/10.1016/b978-0-7506-4552-2.10001-0' },
          { type: 'OER', citation: 'Scripps Institution of Oceanography — Ocean Currents & Eddy Dynamics Talks.', url: 'https://scripps.ucsd.edu/' }
        ]
      },
      {
        focus: 'Beneath the wind-driven surface lies the slow, planet-spanning Meridional Overturning Circulation (AMOC), powered by cold, salty water sinking in the North Atlantic and Southern Ocean. We pair deep overturning dynamics with El Niño–Southern Oscillation (ENSO), analyzing how Pacific trade-wind shifts reshape global rainfall, droughts, and fisheries.',
        readings: [
          { type: 'Article', citation: 'Broecker, W. S. (1991). "The Great Ocean Conveyor." Oceanography 4(2): 79–89.', url: 'https://doi.org/10.5670/oceanog.1991.07' },
          { type: 'Article', citation: 'McPhaden, M. J., Zebiak, S. E. & Glantz, M. H. (2006). "ENSO as an Integrating Concept in Earth Science." Science 314(5806): 1740–1745.', url: 'https://doi.org/10.1126/science.1132588' },
          { type: 'Book', citation: 'Cushman-Roisin, B. & Beckers, J.-M. Introduction to Geophysical Fluid Dynamics (2nd ed.).', url: 'https://doi.org/10.1016/b978-0-12-088759-0.00001-8' }
        ]
      },
      {
        focus: 'From wind-generated open-ocean swell to destructive seismic tsunamis, wave physics governs coastal hazards and surf. You will distinguish deep-water vs. shallow-water wave celerity, constructive interference behind rogue waves, dynamic equilibrium tidal theory (amphidromic points), and tsunami shoaling.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 10–11 ("Waves" & "Tides").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Book', citation: 'Open University Course Team. Waves, Tides and Shallow-Water Processes (2nd ed.), Ch. 1–2.', url: 'https://openlibrary.org/works/OL25696738W' },
          { type: 'OER', citation: 'NOAA Ocean Today — Waves, Tides & Tsunami Physics Videos.', url: 'https://oceantoday.noaa.gov/' }
        ]
      }
    ],
    lib_ocn_210: [
      {
        focus: 'Despite local evaporation and rainfall changing total salinity, the ratios of seawater’s six major ions (Cl⁻, Na⁺, SO₄²⁻, Mg²⁺, Ca²⁺, K⁺) remain remarkably constant across the entire global ocean. We explore Marcet’s Principle of Constant Proportions, chemical residence times, and conservative vs. nutrient-type vertical profiles.',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 5.3 ("Salinity Patterns & Major Ions").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Book', citation: 'Pilson, M. E. Q. An Introduction to the Chemistry of the Sea (2nd ed., Cambridge University Press), Ch. 4.', url: 'https://doi.org/10.1093/benz/9780199773787.article.b00300140' },
          { type: 'Book', citation: 'Emerson, S. & Hedges, J. Chemical Oceanography and the Marine Carbon Cycle, Ch. 1.', url: 'https://doi.org/10.1017/cbo9780511793202' }
        ]
      },
      {
        focus: 'Dissolved oxygen profiles tell a vivid story of surface photosynthesis versus midwater microbial respiration. We examine gas solubility as a function of temperature, natural Oxygen Minimum Zones (OMZs), and how agricultural fertilizer runoff fuels seasonal coastal hypoxia ("dead zones") in the Gulf of Mexico and Baltic Sea.',
        readings: [
          { type: 'Article', citation: 'Breitburg, D. et al. (2018). "Declining oxygen in the global ocean and coastal waters." Science 359(6371): eaam7240.', url: 'https://doi.org/10.1126/science.aam7240' },
          { type: 'Article', citation: 'Diaz, R. J. & Rosenberg, R. (2008). "Spreading Dead Zones and Consequences for Marine Ecosystems." Science 321(5891): 926–929.', url: 'https://doi.org/10.1126/science.1156401' },
          { type: 'OER', citation: 'MIT OCW — Marine Chemistry & Dissolved Gases Lecture Notes.', url: 'https://ocw.mit.edu/search/?q=marine+chemistry' }
        ]
      },
      {
        focus: 'The ocean has absorbed roughly 25–30% of human CO₂ emissions—slowing atmospheric warming at the cost of altering seawater pH. You will master the marine carbonate buffer system (CO₂, H₂CO₃, HCO₃⁻, CO₃²⁻), aragonite/calcite saturation horizons, and why ocean acidification threatens pteropods, oysters, and reef-building corals.',
        readings: [
          { type: 'Article', citation: 'Doney, S. C., Fabry, V. J., Feely, R. A. & Kleypas, J. A. (2009). "Ocean Acidification: The Other CO₂ Problem." Annual Review of Marine Science 1: 169–192.', url: 'https://doi.org/10.1021/es503107u' },
          { type: 'OER', citation: 'NOAA Ocean Acidification Program — Carbonate Chemistry & Ecosystem Primers.', url: 'https://oceanacidification.noaa.gov/' },
          { type: 'Book', citation: 'Sarmiento, J. L. & Gruber, N. Ocean Biogeochemical Dynamics, Ch. 8.', url: 'https://doi.org/10.2307/j.ctt3fgxqx' }
        ]
      },
      {
        focus: 'Marine phytoplankton require carbon, nitrogen, and phosphorus in the remarkably consistent Redfield Ratio (106:16:1)—plus trace micronutrients like iron. We examine nitrogen fixation, denitrification, and John Martin’s Iron Hypothesis explaining High-Nutrient, Low-Chlorophyll (HNLC) waters of the Southern Ocean.',
        readings: [
          { type: 'Article', citation: 'Redfield, A. C. (1958). "The Biological Control of Chemical Factors in the Environment." American Scientist 46(3): 205–221.', url: 'https://doi.org/10.1006/bcon.1997.0515' },
          { type: 'Article', citation: 'Martin, J. H. (1990). "Glacial-Interglacial CO₂ Change: The Iron Hypothesis." Paleoceanography 5(1): 1–13.', url: 'https://doi.org/10.1029/pa005i001p00001' },
          { type: 'Book', citation: 'Emerson, S. & Hedges, J. Chemical Oceanography and the Marine Carbon Cycle, Ch. 6.', url: 'https://doi.org/10.1017/cbo9780511793202' }
        ]
      }
    ],
    lib_ocn_220: [
      {
        focus: 'Microscopic phytoplankton—glass-shelled diatoms, chalk-armored coccolithophores, dinoflagellates, and tiny Prochlorococcus cyanobacteria—generate roughly half of Earth’s oxygen. We study Sverdrup’s Critical Depth model of spring blooms, satellite ocean-color chlorophyll mapping, and harmful algal blooms (red tides).',
        readings: [
          { type: 'OER', citation: 'Webb, P. Introduction to Oceanography, Ch. 7 ("Primary Production & Phytoplankton").', url: 'https://rwu.pressbooks.pub/webboceanography/' },
          { type: 'Article', citation: 'Field, C. B., Behrenfeld, M. J., Randerson, J. T. & Falkowski, P. (1998). "Primary Production of the Biosphere: Integrating Terrestrial and Oceanic Components." Science 281(5374): 237–240.', url: 'https://doi.org/10.1126/science.281.5374.237' },
          { type: 'Book', citation: 'Miller, C. B. & Wheeler, P. A. Biological Oceanography (2nd ed.), Ch. 1–2.', url: 'https://doi.org/10.1080/01965581.1987.10749503' }
        ]
      },
      {
        focus: 'Every night at sunset, billions of tons of copepods, krill, lanternfish, and jellies ascend hundreds of meters from the dark mesopelagic zone to feed near the surface before diving back at dawn—the largest animal migration on Earth. We analyze how this diel vertical migration and sinking "marine snow" pump carbon into the deep ocean.',
        readings: [
          { type: 'Article', citation: 'Hays, G. C. (2003). "A review of the adaptive significance and ecosystem consequences of zooplankton diel vertical migrations." Hydrobiologia 503: 163–170.', url: 'https://doi.org/10.1023/b:hydr.0000008476.23617.b0' },
          { type: 'Article', citation: 'Turner, J. T. (2015). "Zooplankton fecal pellets, marine snow, phytodetritus and the ocean’s biological pump." Progress in Oceanography 130: 205–248.', url: 'https://doi.org/10.1016/j.pocean.2014.08.005' },
          { type: 'Book', citation: 'Lalli, C. M. & Parsons, T. R. Biological Oceanography: An Introduction (2nd ed.), Ch. 4.', url: 'https://doi.org/10.1016/b978-075063384-0/50015-3' }
        ]
      },
      {
        focus: 'Active swimmers (nekton)—from tuna and sharks to sea turtles, penguins, and baleen whales—have evolved exquisite solutions to buoyancy, drag, and sensory navigation in a vast, featureless fluid. We study countershading, regional endothermy, cetacean echolocation, and trans-oceanic migrations.',
        readings: [
          { type: 'OER', citation: 'Smithsonian Ocean Portal — Marine Vertebrates, Whales & Sharks.', url: 'https://ocean.si.edu/ocean-life' },
          { type: 'Article', citation: 'Block, B. A. et al. (2011). "Tracking apex marine predator movements in a dynamic ocean." Nature 475: 86–90.', url: 'https://doi.org/10.3410/f.12231957.13400055' },
          { type: 'Book', citation: 'Castro, P. & Huber, M. E. Marine Biology (11th ed.), Ch. 8–9.', url: 'https://doi.org/10.1086/393822' }
        ]
      },
      {
        focus: 'Where land meets sea, biological productivity explodes. We investigate rocky intertidal vertical zonation (Connell’s barnacles, Paine’s keystone sea stars), Pacific kelp forest trophic cascades driven by sea otters and urchins, estuarine nursery habitats, and "blue carbon" storage in seagrass meadows and mangrove forests.',
        readings: [
          { type: 'Article', citation: 'Estes, J. A. & Palmisano, J. F. (1974). "Sea Otters: Their Role in Structuring Nearshore Communities." Science 185(4156): 1058–1060.', url: 'https://doi.org/10.1126/science.185.4156.1058' },
          { type: 'Article', citation: 'Paine, R. T. (1966). "Food Web Complexity and Species Diversity." The American Naturalist 100(910): 65–75.', url: 'https://openlibrary.org/works/OL13483066W' },
          { type: 'Book', citation: 'Bertness, M. D. et al. (eds.). Marine Community Ecology and Conservation, Ch. 11–13.', url: 'https://doi.org/10.22621/cfn.v129i1.1680' }
        ]
      }
    ],
    lib_ocn_401: [
      {
        focus: 'In the opening capstone phase, you select a focal marine region—such as Monterey Submarine Canyon, the Sargasso Sea, the Gulf of Maine, or the Ross Sea—and assemble baseline bathymetric maps, Argo float temperature/salinity profiles, and NOAA expedition summaries.',
        readings: [
          { type: 'OER', citation: 'NOAA Ocean Exploration — Regional Expedition Archives & Bathymetry Maps.', url: 'https://oceanexplorer.noaa.gov/' },
          { type: 'OER', citation: 'Argo Global Data Repository — Real-Time Regional Temperature & Salinity Profiles.', url: 'https://argo.ucsd.edu/' }
        ]
      },
      {
        focus: 'True oceanography is interdisciplinary. You synthesize how seafloor geology steers regional currents, how those currents control nutrient supply and dissolved oxygen, and how that physical-chemical engine sustains your region’s signature phytoplankton blooms and apex predators.',
        readings: [
          { type: 'OER', citation: 'WHOI — Know Your Ocean Regional & Thematic Syntheses.', url: 'https://www.whoi.edu/know-your-ocean/' },
          { type: 'Book', citation: 'Talley, L. D. et al. Descriptive Physical Oceanography, Regional Ocean Chapters.', url: 'https://doi.org/10.1016/b978-0-7506-4552-2.10001-0' }
        ]
      },
      {
        focus: 'You compile your research into a 4–6 page Regional Ocean Dossier featuring a physical-chemical-biological synthesis diagram, 3 flagship species profiles, and an evidence-based assessment of climate and conservation outlook.',
        readings: [
          { type: 'OER', citation: 'MBARI — Ocean Science Storytelling & Conservation Case Studies.', url: 'https://www.mbari.org/' },
          { type: 'Article', citation: 'Lubchenco, J. & Grorud-Colvert, K. (2015). "Making waves: The science and politics of ocean protection." Science 350(6259): 382–383.', url: 'https://doi.org/10.1126/science.aad5443' }
        ]
      }
    ],
    lib_ocn_305: [
      {
        focus: 'Between 200 and 1,000 meters lies the dimly lit mesopelagic "twilight zone," where over 75% of animals generate their own light. We examine luciferin-luciferase bioluminescence chemistry, counterillumination camouflage, transparent gelatinous siphonophores, tubular barreleye fish eyes, and why red pigment acts as invisibility cloaking at depth.',
        readings: [
          { type: 'Article', citation: 'Haddock, S. H. D., Moline, M. A. & Case, J. F. (2010). "Bioluminescence in the Sea." Annual Review of Marine Science 2: 443–493.', url: 'https://doi.org/10.1146/annurev-marine-120308-081028' },
          { type: 'Article', citation: 'Martini, S. & Haddock, S. H. D. (2017). "Quantification of bioluminescence from the surface to the deep sea demonstrates its predominance as an ecological trait." Scientific Reports 7: 45750.', url: 'https://www.nature.com/articles/srep45750' },
          { type: 'Book', citation: 'Widder, E. Below the Edge of Darkness: A Memoir of Exploring Light and Life in the Deep Sea.', url: 'https://doi.org/10.1002/bies.202100217' }
        ]
      },
      {
        focus: 'Hydrothermal vents and methane cold seeps prove that complex animal ecosystems can flourish completely independent of sunlight. We explore giant gutless tube worms (Riftia pachyptila) housing sulfur-oxidizing endosymbiotic bacteria, scaly-foot iron-plated snails, and fuzzy Yeti crabs farming bacteria on their claws.',
        readings: [
          { type: 'Article', citation: 'Van Dover, C. L. (2000). The Ecology of Deep-Sea Hydrothermal Vents (Princeton University Press), Ch. 1 & 6.', url: 'https://doi.org/10.1515/9780691239477' },
          { type: 'Article', citation: 'Cavanaugh, C. M. et al. (1981). "Prokaryotic Cells in the Hydrothermal Vent Tube Worm Riftia pachyptila." Science 213(4505): 340–342.', url: 'https://doi.org/10.1126/science.213.4505.340' },
          { type: 'OER', citation: 'E/V Nautilus Live — Hydrothermal Vent & Cold Seep Science Briefs.', url: 'https://nautiluslive.org/' }
        ]
      },
      {
        focus: 'On the vast abyssal plains and inside 11-kilometer-deep hadal trenches, food arrives mostly as sparse marine snow—or the sudden windfall of a sunken whale carcass. We trace multi-decade whale-fall ecological succession (including bone-eating Osedax worms), deep-sea gigantism, and piezophilic snailfish thriving under 800 atmospheres of pressure.',
        readings: [
          { type: 'Article', citation: 'Smith, C. R., Glover, A. G., Treude, T., Higgs, N. D. & Amon, D. J. (2015). "Whale-Fall Ecosystems: Recent Insights into Ecology, Paleoecology, and Evolution." Annual Review of Marine Science 7: 571–596.', url: 'https://doi.org/10.1146/annurev-marine-010213-135144' },
          { type: 'Article', citation: 'Jamieson, A. J. (2015). The Hadal Zone: Life in the Deepest Oceans (Cambridge University Press), Ch. 1–2.', url: 'https://doi.org/10.1017/cbo9781139061384' },
          { type: 'Book', citation: 'Nouvian, C. The Deep: The Extraordinary Creatures of the Abyss.', url: 'https://openlibrary.org/works/OL8256490W/The_deep' }
        ]
      },
      {
        focus: 'Exploring the abyss requires cutting-edge pressure spheres, fiber-optic ROVs (Hercules, SuBastian), and autonomous landers. We close by examining the urgent international debate over deep-sea mining of polymetallic nodules in the Clarion–Clipperton Zone and its risks to slow-growing benthic life.',
        readings: [
          { type: 'Article', citation: 'Amon, D. J. et al. (2022). "Assessment of scientific gaps related to the effective environmental management of deep-seabed mining." Marine Policy 138: 105006.', url: 'https://www.sciencedirect.com/science/article/pii/S0308597X22000537' },
          { type: 'OER', citation: 'WHOI — Submersibles (Alvin), ROVs (Jason) & Deep-Sea Engineering.', url: 'https://www.whoi.edu/' },
          { type: 'Book', citation: 'Scales, H. The Brilliant Abyss: Exploring the Majestic Hidden Life of the Deep Ocean.', url: 'https://doi.org/10.1111/maec.12736' }
        ]
      }
    ],
    lib_ocn_315: [
      {
        focus: 'How do coral reefs build Earth’s largest living structures in crystal-clear, nutrient-poor tropical waters ("Darwin’s Paradox")? We examine stony coral polyp anatomy, aragonite skeleton calcification, and the tight metabolic symbiosis between coral hosts and photosynthetic Symbiodiniaceae algae (zooxanthellae).',
        readings: [
          { type: 'OER', citation: 'NOAA Coral Reef Conservation Program — Coral Biology & Symbiosis Primers.', url: 'https://coralreef.noaa.gov/' },
          { type: 'Article', citation: 'Muscatine, L. & Porter, J. W. (1977). "Reef Corals: Mutualistic Symbioses Adapted to Nutrient-Poor Environments." BioScience 27(7): 454–460.', url: 'https://doi.org/10.2307/1297526' },
          { type: 'Book', citation: 'Sheppard, C., Davy, S., Pilling, G. & Graham, N. The Biology of Coral Reefs (2nd ed., Oxford University Press), Ch. 1–2.', url: 'https://doi.org/10.1093/oso/9780198787341.001.0001' }
        ]
      },
      {
        focus: 'During the voyage of HMS Beagle, young Charles Darwin deduced how fringing reefs evolve into barrier reefs and ring-shaped atolls as volcanic islands slowly subside beneath the sea. We pair Darwin’s subsidence theory with modern Pleistocene sea-level karst models and reef-crest vs. lagoon zonation.',
        readings: [
          { type: 'Primary Source', citation: 'Darwin, C. (1842). The Structure and Distribution of Coral Reefs — Ch. 5 ("Theory of the Formation of the Different Classes of Coral-Reefs").', url: 'https://doi.org/10.5962/bhl.title.59008' },
          { type: 'Article', citation: 'Droxler, A. W. & Jorry, S. J. (2021). "The Origin of Modern Atolls: Challenging Darwin’s Deeply Ingrained Theory." Annual Review of Marine Science 13: 537–573.', url: 'https://doi.org/10.1130/abs/2020am-357864' },
          { type: 'Book', citation: 'Spalding, M., Ravilious, C. & Green, E. P. World Atlas of Coral Reefs.', url: 'https://doi.org/10.1016/s0025-326x(01)00310-1' }
        ]
      },
      {
        focus: 'Occupying less than 1% of the seafloor, coral reefs shelter roughly 25% of all marine species. This module explores niche partitioning, cleaner-wrasse mutualisms, reef soundscapes guiding larval fish home, and the crucial grazing role of parrotfish and sea urchins in preventing macroalgal phase shifts.',
        readings: [
          { type: 'Article', citation: 'Hughes, T. P. (1994). "Catastrophes, Phase Shifts, and Large-Scale Degradation of a Caribbean Coral Reef." Science 265(5178): 1547–1551.', url: 'https://doi.org/10.1126/science.265.5178.1547' },
          { type: 'Article', citation: 'Gordon, T. A. C. et al. (2019). "Acoustic enrichment can enhance fish community development on degraded coral reef habitat." Nature Communications 10: 5414.', url: 'https://www.nature.com/articles/s41467-019-13186-2' },
          { type: 'OER', citation: 'Smithsonian Ocean Portal — Corals and Coral Reef Biodiversity.', url: 'https://ocean.si.edu/ocean-life/invertebrates/corals-and-coral-reefs' }
        ]
      },
      {
        focus: 'Marine heatwaves trigger coral bleaching—the breakdown of coral-algal symbiosis. We examine Degree Heating Weeks (NOAA Coral Reef Watch), ocean acidification, assisted evolution and heat-tolerant symbionts, microfragmentation coral nurseries, and the role of well-enforced Marine Protected Areas (MPAs).',
        readings: [
          { type: 'Article', citation: 'Hughes, T. P. et al. (2017). "Global warming and recurrent mass bleaching of corals." Nature 543: 373–377.', url: 'https://doi.org/10.1371/journal.pone.0070443' },
          { type: 'Article', citation: 'van Oppen, M. J. H. et al. (2015). "Building coral reef resilience through assisted evolution." PNAS 112(8): 2307–2313.', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4345611/' },
          { type: 'OER', citation: 'NOAA Coral Reef Watch — Satellite Bleaching Monitoring & Restoration Science.', url: 'https://coralreef.noaa.gov/' }
        ]
      }
    ],
    lib_ocn_325: [
      {
        focus: 'When seawater freezes, salt is expelled from the crystal lattice in a process called brine rejection—producing cold, ultra-dense water that plunges to the abyss and powers global ocean overturning. We study frazil and pancake ice, coastal polynyas, and how high-albedo white sea ice reflects solar energy back to space.',
        readings: [
          { type: 'OER', citation: 'National Snow and Ice Data Center (NSIDC) — Sea Ice Physics & Albedo Science.', url: 'https://nsidc.org/sea-ice-today' },
          { type: 'Book', citation: 'Thomas, D. N. (ed.). Sea Ice (3rd ed., Wiley-Blackwell), Ch. 1–2.', url: 'https://openlibrary.org/works/OL23119946W' },
          { type: 'Article', citation: 'Screen, J. A. & Simmonds, I. (2010). "The central role of diminishing sea ice in recent Arctic temperature amplification." Nature 464: 1334–1337.', url: 'https://doi.org/10.1038/nature09051' }
        ]
      },
      {
        focus: 'The Arctic is an ocean surrounded by continents—warming roughly three to four times faster than the global average. We examine the freshwater-storing Beaufort Gyre, inflowing Atlantic and Pacific gateways, thawing subsea permafrost, and the geopolitical and ecological impacts of vanishing summer sea ice.',
        readings: [
          { type: 'Article', citation: 'Rantanen, M. et al. (2022). "The Arctic has warmed nearly four times faster than the globe since 1979." Communications Earth & Environment 3: 168.', url: 'https://www.nature.com/articles/s43247-022-00498-3' },
          { type: 'OER', citation: 'WHOI Polar Discovery — Arctic Ocean Circulation & Sea Ice Reports.', url: 'https://www.whoi.edu/' },
          { type: 'Book', citation: 'Wadhams, P. A Farewell to Ice: A Report from the Arctic.', url: 'https://openlibrary.org/works/OL19725495W' }
        ]
      },
      {
        focus: 'In stark contrast, Antarctica is a frozen continent ringed by the uninterrupted Southern Ocean. We explore Earth’s mightiest current—the Antarctic Circumpolar Current (ACC)—alongside warm Circumpolar Deep Water eroding West Antarctic ice-shelf cavities (Thwaites Glacier) and Antarctic Bottom Water formation.',
        readings: [
          { type: 'Article', citation: 'Rintoul, S. R. (2018). "The global influence of localized dynamics in the Southern Ocean." Nature 558: 209–218.', url: 'https://doi.org/10.1038/s41586-018-0182-3' },
          { type: 'Article', citation: 'Scambos, T. A. et al. (2017). "How much, how fast?: A science review and outlook for research on the instability of Antarctica’s Thwaites Glacier." Global and Planetary Change 153: 16–34.', url: 'https://doi.org/10.1016/j.gloplacha.2017.04.008' },
          { type: 'Book', citation: 'Priscu, J. & Foreman, C. / British Antarctic Survey Polar Oceanography Primers.', url: 'https://www.bas.ac.uk/science/our-research/our-science-topics/' }
        ]
      },
      {
        focus: 'Far from barren, polar seas explode with seasonal life anchored by algae growing inside sea-ice brine channels. We trace short, energy-efficient polar food webs—from Antarctic krill (Euphausia superba) swarms to Adélie penguins, leopard seals, narwhals, and migrating baleen whales.',
        readings: [
          { type: 'Article', citation: 'Atkinson, A. et al. (2004). "Long-term decline in krill stock and increase in salps within the Southern Ocean." Nature 432: 100–103.', url: 'https://doi.org/10.1038/nature02996' },
          { type: 'Article', citation: 'Nicol, S. (2006). "Krill, Currents, and Sea Ice: Euphausia superba and Its Changing Environment." BioScience 56(2): 111–120.', url: 'https://doi.org/10.1641/0006-3568(2006)056[0111:kcasie]2.0.co;2' },
          { type: 'Book', citation: 'Knox, G. A. Biology of the Southern Ocean (2nd ed.), Ch. 1 & 4.', url: 'https://openlibrary.org/works/OL791531W' }
        ]
      }
    ],
    lib_ocn_335: [
      {
        focus: 'Because sunlight vanishes within a few hundred meters while sound travels over four times faster in seawater than air (~1,500 m/s), acoustics is the true "vision" of the ocean. We derive how temperature, salinity, and pressure create a minimum-velocity waveguide—the deep SOFAR sound channel—allowing low-frequency sounds to cross entire ocean basins.',
        readings: [
          { type: 'OER', citation: 'DOSITS (Discovery of Sound in the Sea, URI) — Science of Sound & the SOFAR Channel.', url: 'https://dosits.org/' },
          { type: 'Book', citation: 'Medwin, H. Sounds in the Sea: From Ocean Acoustics to Acoustical Oceanography, Ch. 1–2.', url: 'https://doi.org/10.1016/b978-012487570-8/50008-8' },
          { type: 'Article', citation: 'Munk, W., Worcester, P. & Wunsch, C. (1995). Ocean Acoustic Tomography (Cambridge University Press), Ch. 1.', url: 'https://doi.org/10.1017/cbo9780511666926.010' }
        ]
      },
      {
        focus: 'The ocean is alive with sound—from blue whale 20-Hz songs and humpback chorus revolutions to dolphin echolocation clicks, snapping shrimp crackles, and fish choruses. We also examine how commercial shipping and seismic airguns mask marine mammal communication and how quieter hull designs can restore ocean soundscapes.',
        readings: [
          { type: 'Article', citation: 'Duarte, C. M. et al. (2021). "The soundscape of the Anthropocene ocean." Science 371(6529): eaba4658.', url: 'https://doi.org/10.3410/f.739487788.793583564' },
          { type: 'OER', citation: 'DOSITS Audio Gallery — Marine Mammal, Fish & Anthropogenic Sound Profiles.', url: 'https://dosits.org/' },
          { type: 'Article', citation: 'Payne, R. S. & McVay, S. (1971). "Songs of Humpback Whales." Science 173(3997): 585–597.', url: 'https://doi.org/10.1515/9780691260150-041' }
        ]
      },
      {
        focus: 'We have better maps of Mars than of Earth’s seafloor—a gap the Seabed 2030 initiative aims to close. This module explains active sonar principles: multibeam echosounders sweeping swath bathymetry, side-scan sonar imaging shipwrecks and ripples, and sub-bottom profilers peering beneath seafloor sediments.',
        readings: [
          { type: 'Article', citation: 'Mayer, L. et al. (2018). "The Nippon Foundation—GEBCO Seabed 2030 Project: The Quest to See the World’s Oceans Completely Mapped by 2030." Geosciences 8(2): 63.', url: 'https://www.mdpi.com/2076-3263/8/2/63' },
          { type: 'OER', citation: 'NOAA Ocean Exploration — Multibeam Sonar & Bathymetric Mapping Technology.', url: 'https://oceanexplorer.noaa.gov/technology/technology.html' },
          { type: 'Book', citation: 'Blondel, P. The Handbook of Sidescan Sonar, Ch. 1–2.', url: 'https://doi.org/10.22541/au.174585449.96036607/v1' }
        ]
      },
      {
        focus: 'Modern oceanography relies on a robotic global observing network. You will explore the 4,000 autonomous Argo profiling floats drifting down to 2,000 meters (plus Deep-Argo and Biogeochemical-Argo), buoyancy-driven underwater gliders, AUVs, and satellite altimeters measuring millimeter-scale sea-level rise from orbit.',
        readings: [
          { type: 'OER', citation: 'Argo Program (UCSD/Scripps) — How the Global Profiling Float Array Works.', url: 'https://argo.ucsd.edu/' },
          { type: 'Article', citation: 'Roemmich, D. et al. (2019). "On the Future of Argo: A Global, Full-Depth, Multi-Disciplinary Array." Frontiers in Marine Science 6: 439.', url: 'https://www.frontiersin.org/articles/10.3389/fmars.2019.00439/full' },
          { type: 'Article', citation: 'Wynn, R. B. et al. (2014). "Autonomous Underwater Vehicles (AUVs): Their past, present and future contributions to the advancement of marine geoscience." Marine Geology 352: 451–468.', url: 'https://doi.org/10.1016/j.margeo.2014.03.012' }
        ]
      }
    ]
  };

  if (typeof global.CurioApplyEnrichment === 'function') {
    global.CurioApplyEnrichment(OCEAN_MODULES);
  }
})(window);
