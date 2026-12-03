export interface Artwork {
  id: string;
  title: string;
  subtitle: string;
  category: "duel" | "portrait" | "institution" | "scandal";
  date: string;
  medium: string;
  dimensions: string;
  accessionNo: string;
  provenance: string;
  imageUrl: string;
  aspectRatio: string;
  curatorNote: string;
  details: {
    label: string;
    value: string;
  }[];
}

export const ARTWORKS: Artwork[] = [
  {
    id: "masterwork-dawn",
    title: "An Affair of Honour at Daybreak",
    subtitle: "The Meeting of Lord Abernathy and Sir Percival at Blackwood Manor",
    category: "duel",
    date: "Circa October 1887",
    medium: "Oil on stretched canvas with natural varnish patina (4.2 MP Restored)",
    dimensions: "142.5 × 84.0 cm",
    accessionNo: "ACC. 1887.09.24",
    provenance: "Acquired from the Estate of the 4th Earl of Sussex; Royal Society of Polyethylene Duellists Collection",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/victorian_noodle_duel_1796189070724.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Regarded by contemporary critics as the pinnacle of late-Victorian academic absurdism. Two aristocrats, clad in formal morning dress and silk top hats, resolve a dispute over disputed croquet boundaries using standard-issue hollow cyan and yellow polyethylene cylinders. Note the severe, uncompromising resolve etched into Abernathy's jaw, and the stoic reserve of the seconds observing from the gravel promenade.",
    details: [
      { label: "Duelists", value: "Lord Archibald Abernathy vs. Sir Percival Vance" },
      { label: "Weapons", value: "Cylindrical Closed-Cell Polyethylene (Cyan & Fluorescent Yellow)" },
      { label: "Location", value: "Blackwood Manor, Upper Lawn, Hampshire" },
      { label: "Seconds in Attendance", value: "Major Sterling-Hayes & Dr. Julian Preece" },
      { label: "Resolution", value: "Mutual exhaustion after 47 glancing thwacks; settled over Earl Grey" }
    ]
  },
  {
    id: "hidden-pistol-scandal",
    title: "The Treachery of the Concealed Flintlock",
    subtitle: "The Discovery of Firearms Within the Polyethylene Core",
    category: "scandal",
    date: "1889",
    medium: "Masterwork oil on canvas (4.2 MP Restored)",
    dimensions: "185.0 × 102.0 cm",
    accessionNo: "ACC. 1889.08.14",
    provenance: "Surrendered to the High Court of Polyethylene Chivalry, London",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/hidden_pistol_scandal_1796265962358.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "The gravest and most horrifying breach of protocol in the history of flotation combat. In a dimly lit Edinburgh courtyard, a duelist's cyan cylinder hinged open mid-bout to reveal a loaded 18th-century flintlock dueling pistol concealed within the axial core. Presiding seconds are captured drawing their steel blades in absolute societal revulsion.",
    details: [
      { label: "Perpetrator", value: "The Hon. Alistair Vane (instantly struck from all rolls)" },
      { label: "Infraction", value: "Concealed smoothbore flintlock pistol within hollow polymer shaft" },
      { label: "Sentence", value: "Permanent banishment from all British soil and gentleman's clubs" },
      { label: "Curatorial Verdict", value: "An abomination against non-lethal aristocratic arbitration" },
      { label: "Artifact Status", value: "Imprisoned in the Tower of London security vault" }
    ]
  },
  {
    id: "dual-wielding-scandal",
    title: "The Scandal of the Bifurcated Dual-Shaft",
    subtitle: "Lord Montgomery Caught Dual-Wielding Mini-Cylinders",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on Belgian linen (4.2 MP Restored)",
    dimensions: "178.0 × 98.0 cm",
    accessionNo: "ACC. 1888.10.02",
    provenance: "Bequest of the Hampshire Adjudication Board",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/dual_wielding_scandal_1796265962635.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "An astonishing case of unauthorized polymer division. During an estate match in Hampshire, Lord Montgomery's primary yellow cylinder miraculously snapped in twain, producing two fully functional miniature buoyant foils which he immediately proceeded to dual-wield with beaming bravado.",
    details: [
      { label: "Perpetrator", value: "Lord Montgomery Blair" },
      { label: "Infraction", value: "Unsanctioned mid-bout division into dual mini-cylinders" },
      { label: "Opponent's Reaction", value: "Utter confusion and lowering of guard" },
      { label: "Ruling", value: "Disqualification under Article IX (Prohibition of Multi-Foil Multiplication)" },
      { label: "Legacy", value: "Inspired the legendary 'Double-Handed Mayfair' maneuver" }
    ]
  },
  {
    id: "cane-cheater-scandal",
    title: "The Infamous Concealed Cane Scandal",
    subtitle: "Lord Sterling's Ruptured Cylinder Exposed",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on linen (4.2 MP Restored)",
    dimensions: "168.0 × 94.5 cm",
    accessionNo: "ACC. 1888.07.19",
    provenance: "Surrendered under judicial decree to the Royal Court of Chivalry",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/cane_cheater_scandal_1796265962542.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "During a foggy morning encounter in Surrey, Lord Sterling's yellow closed-cell cylinder ruptured mid-thrust, laying bare a solid weighted English oak walking cane concealed within the hollow core. The opposing duelist stands in breathless horror.",
    details: [
      { label: "Disgraced Party", value: "Lord Julian Sterling (expelled from Carlton & Reform Clubs)" },
      { label: "Infraction", value: "Concealed 36-inch solid oak heartwood rod within closed-cell foam" },
      { label: "Challenger", value: "Baron Christopher Woodhouse (uninjured but deeply affronted)" },
      { label: "Seconds' Reaction", value: "Audible gasps; two pocket watches smashed on gravel" },
      { label: "Official Penalty", value: "Lifelong prohibition from recreational water sports and tea salons" }
    ]
  },
  {
    id: "pneumatic-extension-scandal",
    title: "The Pneumatic Telescopic Rigs Infraction",
    subtitle: "Lord Featherstone's Unauthorized Rubber Air-Bulb",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on canvas (4.2 MP Restored)",
    dimensions: "175.0 × 96.0 cm",
    accessionNo: "ACC. 1888.09.11",
    provenance: "Brighton Adjudication Archives",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/pneumatic_extension_scandal_1796265963206.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A brazen attempt to lengthen a buoyant cylinder mid-bout using hidden pneumatic rubber air-bulbs concealed within sleeve cuffs. The umpire is captured raising his silk handkerchief in stern censure.",
    details: [
      { label: "Perpetrator", value: "Lord Featherstone" },
      { label: "Infraction", value: "Concealed pneumatic rubber air-bulb extension mechanism" },
      { label: "Ruling", value: "Condemned under Article VI (Prohibition of Pneumatic Telescopic Rigs)" },
      { label: "Penalty", value: "Forfeiture of match and surrender of pneumatic pump" }
    ]
  },
  {
    id: "magnetic-cuff-scandal",
    title: "The Magnetized Cuffs & Steel Wires Outrage",
    subtitle: "Baron von Sleight Bound to the Iron Gate",
    category: "scandal",
    date: "1889",
    medium: "Masterwork oil on canvas (4.2 MP Restored)",
    dimensions: "180.0 × 98.0 cm",
    accessionNo: "ACC. 1889.03.22",
    provenance: "Mayfair Conservatory Security Vault",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/magnetic_cuff_scandal_1796265963368.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "An unforgettable incident where a duelist's sleeve cuffs, woven with magnetized iron filings and flexible steel spines, snapped firmly onto a cast-iron garden fence mid-parry, exposing his entire apparatus to amused onlookers.",
    details: [
      { label: "Perpetrator", value: "Baron von Sleight" },
      { label: "Infraction", value: "Magnetized iron filings in sleeve cuffs and spring-steel spine" },
      { label: "Ruling", value: "Violated Article VII; immediate club expulsion" },
      { label: "Curatorial Remark", value: "Extricated after two hours with the aid of a blacksmith" }
    ]
  },
  {
    id: "paraffin-wax-scandal",
    title: "The Paraffin 'Heavy Bonnets' Violation",
    subtitle: "Armorer Inspecting Saturated Tip at Birmingham",
    category: "scandal",
    date: "1888",
    medium: "Industrial oil painting (4.2 MP Restored)",
    dimensions: "170.0 × 95.0 cm",
    accessionNo: "ACC. 1888.05.30",
    provenance: "Birmingham Guild of Armorers",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/paraffin_wax_scandal_1796265972964.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Master armorer inspecting a duelist's polyethylene cylinder tip saturated in illicit molten paraffin wax to increase impact mass. The judicial lantern illuminates the hardened polymer crust.",
    details: [
      { label: "Perpetrator", value: "Sir Reginald Waxham" },
      { label: "Infraction", value: "Molten paraffin wax saturation on distal tip ('Heavy Bonnet')" },
      { label: "Ruling", value: "Violated Article VIII (Prohibition of Heavy Bonnets)" },
      { label: "Penalty", value: "Public confiscation and melting down of offending cylinder" }
    ]
  },
  {
    id: "invisible-oil-scandal",
    title: "The Optical Refraction Transparency Debacle",
    subtitle: "Duelling Phantom Shadows in the Morning Mist",
    category: "scandal",
    date: "1888",
    medium: "Tonalist oil on canvas (4.2 MP Restored)",
    dimensions: "165.0 × 92.0 cm",
    accessionNo: "ACC. 1888.10.19",
    provenance: "National Gallery of Satire",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/invisible_oil_scandal_1796265974800.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Two gentlemen coat their polyethylene cylinders in optical refraction chemical oils to render them invisible against morning mist, leading to twenty minutes of furious swinging at empty air.",
    details: [
      { label: "Perpetrators", value: "Count Phantomov & Sir Arthur Finch" },
      { label: "Infraction", value: "Chemical oil refraction rendering shafts invisible" },
      { label: "Ruling", value: "Violated Article X (Prohibition of Optical Refraction Tints)" },
      { label: "Curatorial Verdict", value: "An embarrassing display of spectral absurdity" }
    ]
  },
  {
    id: "clockwork-gyroscope-scandal",
    title: "The Clockwork Gyroscope Tick Scandal",
    subtitle: "Discovery of Brass Cogs Within the Grip",
    category: "scandal",
    date: "1889",
    medium: "Academic oil on linen (4.2 MP Restored)",
    dimensions: "172.0 × 95.0 cm",
    accessionNo: "ACC. 1889.07.03",
    provenance: "Supreme Court of Honour Archives",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/clockwork_gyroscope_scandal_1796265974346.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A duelist freezes in absolute embarrassment as his polyethylene cylinder handle begins ticking loudly due to a concealed brass clockwork gyroscope mounted inside to stabilize trajectory through coastal gales.",
    details: [
      { label: "Perpetrator", value: "Professor Gyro Gear" },
      { label: "Infraction", value: "Concealed brass clockwork gyroscope inside grip" },
      { label: "Ruling", value: "Violated Article XI (Prohibition of Clockwork Gyroscopes)" },
      { label: "Penalty", value: "Suspension of academic fellowship" }
    ]
  },
  {
    id: "chemical-softening-scandal",
    title: "The Chemical Turpentine Limpness Incident",
    subtitle: "The Premature Drooping of the Cyan Foil",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on canvas (4.2 MP Restored)",
    dimensions: "160.0 × 90.0 cm",
    accessionNo: "ACC. 1888.08.12",
    provenance: "Hampshire Historical Society",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/chemical_softening_scandal_1796265974759.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A humorous duelling mishap where a gentleman's polyethylene cylinder droops limply downward mid-match after exposure to illicit turpentine applied by an overzealous rival.",
    details: [
      { label: "Perpetrator", value: "Sir Softwood & Adversary" },
      { label: "Infraction", value: "Application of chemical turpentine to induce limpness" },
      { label: "Ruling", value: "Violated Article XII (Prohibition of Chemical Softening Agents)" },
      { label: "Curatorial Verdict", value: "Source of endless amusement among society wits" }
    ]
  },
  {
    id: "shrubbery-ventriloquist-scandal",
    title: "The Shrubbery Ventriloquist Fraud",
    subtitle: "Discovery of the Hidden Sound-Maker in the Topiary",
    category: "scandal",
    date: "1889",
    medium: "Academic oil on canvas (4.2 MP Restored)",
    dimensions: "175.0 × 98.0 cm",
    accessionNo: "ACC. 1889.09.15",
    provenance: "Highclere Castle Archival Trust",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/shrubbery_ventriloquist_scandal_1796265974392.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A hidden gentleman assistant is discovered crouching inside a clipped topiary garden hedge, frantically making fake acoustic thwack sound effects with a wooden ratchet for missed swings.",
    details: [
      { label: "Perpetrator", value: "Lord Alistair's Hired Mimic" },
      { label: "Infraction", value: "Employing hidden vocal mimics in hedges for false acoustic thwacks" },
      { label: "Ruling", value: "Violated Article XIII (Prohibition of Shrubbery Ventriloquists)" },
      { label: "Penalty", value: "Arrest for acoustic fraud and public ridicule" }
    ]
  },
  {
    id: "portrait-villain-sterling",
    title: "Portrait of Lord Sterling in Disgrace",
    subtitle: "Study of the Notorious Perpetrator of the Cane Infraction",
    category: "portrait",
    date: "1888",
    medium: "Chiaroscuro oil portrait on canvas (4.3 MP Restored)",
    dimensions: "84.0 × 112.5 cm",
    accessionNo: "ACC. 1888.08.05",
    provenance: "Gallery of Infamous Peers, Reform Club Basement",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/portrait_villain_sterling_1796265147517.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "A chilling academic portrait of Lord Julian Sterling following his permanent expulsion from the Society. Clad in a velvet frock coat with a sardonic smirk, he conceals a suspicious yellow closed-cell cylinder behind his back. The painting serves as a perpetual cautionary reminder of the fragility of aristocratic honor.",
    details: [
      { label: "Subject", value: "Lord Julian Sterling (1850–1912)" },
      { label: "Infraction", value: "Concealed solid oak heartwood rod (1888 Scandal)" },
      { label: "Attire", value: "Maroon velvet frock coat with gold-brocade waistcoat" },
      { label: "Current Status", value: "Residing permanently in Baden-Baden under an assumed name" },
      { label: "Curator's Note", value: "Visitors are advised not to tap upon the canvas frame" }
    ]
  },
  {
    id: "portrait-grand-chancellor",
    title: "The Grand Chancellor Thaddeus Prout",
    subtitle: "Chief Arbiter of the High Court of Polyethylene Chivalry",
    category: "portrait",
    date: "1889",
    medium: "Masterwork judicial oil portrait (4.3 MP Restored)",
    dimensions: "85.0 × 115.0 cm",
    accessionNo: "ACC. 1889.06.18",
    provenance: "Supreme Court of Honour, Royal Society Chambers",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/portrait_grand_chancellor_1796265148597.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "An imposing and uncorruptible likeness of Lord Chancellor Thaddeus Prout. Dressed in ermine-trimmed judicial robes and wearing the gold medallion of the Supreme Court of Honour, he rests his hand upon the leather-bound 1877 Code Duello. His piercing gaze brooked zero tolerance for hollow-core adulteration.",
    details: [
      { label: "Subject", value: "Lord Chancellor Thaddeus Prout (1821–1901)" },
      { label: "Office", value: "Supreme Grand Arbiter of Buoyant Arbitrations" },
      { label: "Attributes", value: "1877 Code Duello leather folio, ermine robes" },
      { label: "Jurisprudence", value: "Author of the landmark 1888 Ruling on Gyroscopic Ballast" },
      { label: "Legacy", value: "Established the absolute supremacy of acoustic thwack verification" }
    ]
  },
  {
    id: "portrait-foreign-attache",
    title: "The Prussian Military Attaché",
    subtitle: "Count von Hinden-Bismarck Inspecting British Buoyant Foils",
    category: "portrait",
    date: "1888",
    medium: "Official state oil portrait (4.3 MP Restored)",
    dimensions: "82.0 × 110.0 cm",
    accessionNo: "ACC. 1888.11.20",
    provenance: "Imperial Berlin Military Archives; on permanent loan",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/portrait_foreign_attache_1796265147578.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "A fascinating depiction of international espionage and military curiosity. Dispatched directly by Chancellor Otto von Bismarck, Colonel von Hinden-Bismarck inspects a cyan polyethylene extrusion through his monocle in the Birmingham testing room. The Prussian General Staff sought eagerly to determine whether non-lethal marine buoyancy cylinders could be adapted for cavalry tactics.",
    details: [
      { label: "Subject", value: "Colonel von Hinden-Bismarck, Imperial Prussian Army" },
      { label: "Mission", value: "Official State Assessment of British Flotation Technology" },
      { label: "Attire", value: "Prussian Pickelhaube, dark blue tunic, Iron Cross" },
      { label: "Conclusion", value: "Concluded that British polyethylene maneuvers were 'too civilised for Pomeranian hussars'" },
      { label: "Artifact", value: "Cyan inspection cylinder bearing Prussian seal" }
    ]
  },
  {
    id: "factory-floor-assembly",
    title: "The Vulcan Works Assembly Floor",
    subtitle: "Steam Boilers and Polymer Extrusion in Birmingham",
    category: "institution",
    date: "1887",
    medium: "Industrial oil painting on canvas (4.2 MP Restored)",
    dimensions: "180.0 × 100.0 cm",
    accessionNo: "ACC. 1887.10.15",
    provenance: "Birmingham Industrial Heritage Trust",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/factory_floor_assembly_1796265149515.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A magnificent industrial panorama of the Vulcan Extruded Polymer Works. Towering iron steam boilers, glowing furnaces, and massive leather drive belts power the continuous extrusion of glowing polymer cylinders into cooling vats. Artisans in rolled sleeves ensure uniform density for every aristocratic duelist in the empire.",
    details: [
      { label: "Location", value: "Vulcan Works, Aston Road, Birmingham" },
      { label: "Power Source", value: "Twin 150-horsepower Watt steam engines" },
      { label: "Output", value: "1,200 linear yards of closed-cell cylinder per week" },
      { label: "Safety Record", value: "Zero boiler explosions; immaculate union standards" },
      { label: "Patronage", value: "Official Purveyor to the Royal Society of Polyethylene Duellists" }
    ]
  },
  {
    id: "factory-quality-testing",
    title: "The Acoustic Quality Assurance Chamber",
    subtitle: "Master Inspectors Testing Resonance and Caliber in Birmingham",
    category: "institution",
    date: "1888",
    medium: "Industrial genre oil painting (4.2 MP Restored)",
    dimensions: "175.0 × 98.0 cm",
    accessionNo: "ACC. 1888.03.29",
    provenance: "Birmingham Guild of Extruded Armorers Archive",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/factory_quality_testing_1796265149214.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Inside the hallowed testing chamber of the Vulcan Works, veteran inspectors verify every finished cylinder with silver ear-trumpets, vernier calipers, and heavy wooden mallets. No buoyant foil was permitted to leave Birmingham without yielding an immaculate 135Hz hollow thwack upon a calibrated felt target.",
    details: [
      { label: "Chief Inspector", value: "Master Artisans Cross & Prentiss" },
      { label: "Instruments", value: "Silver acoustic ear-trumpets, vernier calipers, impact mallets" },
      { label: "Standard", value: "Exact 135Hz resonant frequency on impact" },
      { label: "Rejection Rate", value: "Fewer than 2% of cylinders failed acoustic audit" },
      { label: "Destination", value: "Shipped in cedar crates to clubs across Mayfair and Hampshire" }
    ]
  },
  {
    id: "noodle-cheater",
    title: "The Disgrace of Lord Sterling",
    subtitle: "The Infamous Concealed Cane Scandal of 1888",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on linen (4.2 MP Restored)",
    dimensions: "168.0 × 94.5 cm",
    accessionNo: "ACC. 1888.07.19",
    provenance: "Surrendered under judicial decree to the Royal Court of Chivalry",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/noodle_cheater_duel_1796192291190.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "The most scandalous confrontation in Victorian dueling history. During a foggy morning encounter in Surrey, Lord Sterling's yellow closed-cell cylinder ruptured mid-thrust, laying bare a solid weighted English oak walking cane concealed within the hollow core. The opposing duelist stands in breathless horror, while the seconds drop their gold pocket watches in utter disbelief.",
    details: [
      { label: "Disgraced Party", value: "Lord Julian Sterling (expelled from Carlton & Reform Clubs)" },
      { label: "Infraction", value: "Concealed 36-inch solid oak heartwood rod within closed-cell foam" },
      { label: "Challenger", value: "Baron Christopher Woodhouse (uninjured but deeply affronted)" },
      { label: "Seconds' Reaction", value: "Audible gasps; two pocket watches smashed on gravel" },
      { label: "Official Penalty", value: "Lifelong prohibition from recreational water sports and tea salons" }
    ]
  },
  {
    id: "freeforall-melee",
    title: "The Great Melee at Ludgate Circus",
    subtitle: "An Eight-Gentleman Free-For-All Before St. Paul's",
    category: "duel",
    date: "1888",
    medium: "Tonalist narrative oil on Belgian canvas (4.2 MP Restored)",
    dimensions: "185.0 × 104.0 cm",
    accessionNo: "ACC. 1888.11.05",
    provenance: "Commissioned by the Aldermen of the City of London; Guildhall Archive",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/freeforall_melee_duel_1796192292739.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A tour-de-force of kinetic Victorian farce. With the dome of St. Paul's Cathedral rising in the background, a dozen distinguished gentlemen in wool frock coats and checked trousers engage in an anarchic multi-directional polyethylene brawl. Top hats tumble through the air, mustachios bristle with laughter, and bright cyan, magenta, and orange cylinders bend into chaotic arcs.",
    details: [
      { label: "Participants", value: "Over 10 London aldermen, barristers, and society wits" },
      { label: "Rules Observed", value: "Free-for-all; each gentleman fighting for himself" },
      { label: "Setting", value: "Ludgate Circus cobblestones, Fleet Street entrance" },
      { label: "Hat Casualties", value: "7 stovepipes dislodged, 2 severely trampled" },
      { label: "Police Intervention", value: "Constable joined with borrowed lime-green cylinder" }
    ]
  },
  {
    id: "armory-foam",
    title: "The Royal Polyethylene Armory",
    subtitle: "The Master Arsenal of Buoyant Foil Weapons at Highclere",
    category: "institution",
    date: "1887",
    medium: "Academic interior oil on oak panel (4.2 MP Restored)",
    dimensions: "172.0 × 96.0 cm",
    accessionNo: "ACC. 1887.12.01",
    provenance: "Bequest of the Master of the Armoury; Royal Heritage Collection",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/armory_foam_arsenal_1796192293095.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A breathtaking glimpse into the official sanctuary of Victorian non-lethal honor. Between antique Milanese plate armor and medieval halberds, rich mahogany racks and crimson velvet pedestals hold hundreds of high-grade closed-cell cylinders in every conceivable hue. A roaring hearth reflects off polished floorboards, illuminating the brass heraldic plaque: 'POLYETHYLENE ARMORY 1887'.",
    details: [
      { label: "Curator", value: "Sir Bartholomew Pendelton, Grand Armorer" },
      { label: "Collection Size", value: "340 certified competition-grade polyethylene cylinders" },
      { label: "Notable Pieces", value: "The 1886 Brighton Derby Gold-Foam Prototype" },
      { label: "Security", value: "Triple-locked cedar gun-cases and 24-hour night watchman" },
      { label: "Temperature", value: "Strictly climate-controlled to prevent polymer degradation" }
    ]
  },
  {
    id: "workshop-craft",
    title: "The Manufactory of Buoyant Foils",
    subtitle: "Steam-Driven Precision and Artisan Craftsmanship in Birmingham",
    category: "institution",
    date: "1888",
    medium: "Industrial genre oil painting (4.2 MP Restored)",
    dimensions: "170.0 × 95.0 cm",
    accessionNo: "ACC. 1888.04.14",
    provenance: "Birmingham Industrial Guild Permanent Archive",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/workshop_artisan_craft_1796192293939.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A fascinating documentation of 19th-century industrial ingenuity. Victorian craftsmen in bowler hats and leather aprons operate steam-driven cutting presses and brass calipers, shaping raw extruded polymer into calibrated duel-grade cylinders. Large technical schematics on the brick wall illustrate the patented hollow-core air-displacement mechanism that produces the signature resonant thwack.",
    details: [
      { label: "Manufactory", value: "The Vulcan Extruded Polymer Works, Birmingham" },
      { label: "Workforce", value: "Master joiners, steam mechanics, and caliper inspectors" },
      { label: "Patent Number", value: "UK Patent No. 1887/4921 ('Hollow Buoyant Shaft')" },
      { label: "Daily Output", value: "60 competition-grade cylinders per steam shift" },
      { label: "Quality Metric", value: "Zero tolerance for air bubbles exceeding 0.5mm" }
    ]
  },
  {
    id: "portrait-master-armorer",
    title: "The Chief Polyethylene Armorer",
    subtitle: "Official Portrait of Sir Ebenezer Cross, Master of the Foam Guild",
    category: "portrait",
    date: "1889",
    medium: "Chiaroscuro oil portrait on canvas (4.3 MP Restored)",
    dimensions: "84.0 × 112.5 cm",
    accessionNo: "ACC. 1889.09.28",
    provenance: "Guild of Extruded Armorers, London",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/portrait_master_armorer_1796192294143.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "A portrait of profound craftsmanship and dignity. Sir Ebenezer Cross, sporting spectacles and magnificent mutton-chops, sits beside his workshop cabinet holding a brass vernier caliper and a freshly turned cyan polyethylene rapier. His weathered leather apron and stern gaze reflect forty years dedicated to the honorable standardization of recreational flotation dueling.",
    details: [
      { label: "Subject", value: "Sir Ebenezer Cross (1828–1904), Master Armorer" },
      { label: "Implement", value: "Calibrated 2.5-inch Shore-A cyan inspection cylinder" },
      { label: "Instruments", value: "Vernier brass calipers, horn-handled draw-knife" },
      { label: "Symbolism", value: "Precision over violence; science over barbarism" },
      { label: "Exhibited", value: "Royal Academy Summer Exhibition, 1889" }
    ]
  },
  {
    id: "portrait-champion-lady",
    title: "Lady Genevieve in Emerald Velvet",
    subtitle: "Champion of the Hampshire Ladies' Foam Fencing Circle",
    category: "portrait",
    date: "1889",
    medium: "Academic oil on linen panel (4.3 MP Restored)",
    dimensions: "82.5 × 110.0 cm",
    accessionNo: "ACC. 1889.10.12",
    provenance: "Estate of the Dowager Countess of Southampton",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/portrait_champion_lady_1796192294334.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "An arresting portrait of aristocratic athletic elegance. Lady Genevieve Vance, dressed in a military-frogged emerald velvet riding habit and netted pillbox hat, holds a vibrant hot-pink closed-cell cylinder poised in flawless en garde salute. Revered as the undefeated champion of the Southern Counties, she was renowned for her rapid-fire counter-riposte.",
    details: [
      { label: "Subject", value: "Lady Genevieve Vance (1862–1938)" },
      { label: "Weapon", value: "Competition Fuchsia Rapier with kidskin grip" },
      { label: "Record", value: "32 engagements, 0 hat losses, 94 recorded thwacks" },
      { label: "Attire", value: "Dark green velvet riding habit with soutache frogging" },
      { label: "Legacy", value: "Founded the British Society of Women Foam Swordsmen" }
    ]
  },
  {
    id: "croquet-lawn",
    title: "The Croquet Lawn Engagement",
    subtitle: "Afternoon Tea and Polyethylene Foils at Sunningdale",
    category: "duel",
    date: "1888",
    medium: "Oil on Belgian canvas in the manner of John Singer Sargent (4.2 MP Restored)",
    dimensions: "165.0 × 94.0 cm",
    accessionNo: "ACC. 1888.06.12",
    provenance: "Private Collection of the Sunningdale Horticultural Trust",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/croquet_lawn_duel_1796191696185.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Captured in radiant afternoon sunlight, this brilliant canvas depicts a gentlemanly dispute arising from an ambiguous croquet hoop clearance. Clad in navy blazers, white flannels, and straw boater hats, the combatants cross bright orange and cyan closed-cell cylinders with jovial determination while a lady observes with her parasol.",
    details: [
      { label: "Duelists", value: "Hon. Arthur Pendelton vs. Captain Julian Fairfax" },
      { label: "Weapons", value: "High-Buoyancy Closed-Cell Extrusions (Tangerine & Cerulean)" },
      { label: "Location", value: "Sunningdale Country House Lawn, Berkshire" },
      { label: "Observer", value: "Lady Evelina Vance (holding lace parasol)" },
      { label: "Archival Note", value: "Teacups remained entirely undisturbed throughout the engagement" }
    ]
  },
  {
    id: "morning-parlor",
    title: "The Morning Parlor Dispute",
    subtitle: "Velvet Smoking Jackets and Turquoise Foils",
    category: "duel",
    date: "1889",
    medium: "Academic oil on linen panel (4.3 MP Restored)",
    dimensions: "135.0 × 102.0 cm",
    accessionNo: "ACC. 1889.02.08",
    provenance: "Bequest of Lord Chancellor Alistair Morley",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/morning_parlor_duel_1796191696106.jpg",
    aspectRatio: "4 / 3",
    curatorNote: "An exquisite interior scene set amidst Chippendale cabinets and potted ferns. Two distinguished gentlemen in velvet smoking jackets engage in a furious indoor parlor lunge with turquoise and purple closed-cell cylinders. A remarkably unbothered pug dog observes proceedings from the oriental carpet.",
    details: [
      { label: "Duelists", value: "Sir Alistair Morley vs. Lord Montgomery St. John" },
      { label: "Weapons", value: "Velvet-Grip Polyethylene Rods (Turquoise & Purple)" },
      { label: "Location", value: "Morley House Morning Parlor, Mayfair, London" },
      { label: "Animal Witness", value: "Winston the Pug (unfazed by impacts)" },
      { label: "Condition", value: "Pristine; minor dusting required" }
    ]
  },
  {
    id: "snowy-estate",
    title: "Winter Campaign at Elizabethan Manor",
    subtitle: "Overcoats, Woolen Gloves, and Frosty Foils",
    category: "duel",
    date: "1888",
    medium: "Impressionist oil on canvas (4.2 MP Restored)",
    dimensions: "150.0 × 88.5 cm",
    accessionNo: "ACC. 1888.12.20",
    provenance: "North Yorkshire Heritage and Archival Board",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/snowy_estate_duel_1796191696735.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Painting executed during the bitter frost of December 1888. The canvas portrays two gentlemen in heavy wool overcoats and fur-lined top hats duelling amidst falling snowflakes on the stone approach of an Elizabethan manor. Breath freezes in the crisp air as neon-green and pink closed-cell cylinders clash in perfect silence.",
    details: [
      { label: "Duelists", value: "Col. Thomas Sterling vs. Major Robert Hawthorn" },
      { label: "Weapons", value: "Winter-Grade Insulated Extrusions (Neon Lime & Hot Pink)" },
      { label: "Location", value: "Stourton Elizabethan Manor, North Yorkshire" },
      { label: "Atmosphere", value: "Snowfall, -2°C, visible breath condensation" },
      { label: "Seconds", value: "Stationed near stone pillar with woolen blankets" }
    ]
  },
  {
    id: "fencer-portrait-two",
    title: "Portrait of a Veteran Duelist in Mess Dress",
    subtitle: "Study of Major-General Sir Sterling in Full Regalia",
    category: "portrait",
    date: "1889",
    medium: "Oil on canvas with chiaroscuro staging (4.3 MP Restored)",
    dimensions: "95.0 × 125.0 cm",
    accessionNo: "ACC. 1889.04.01",
    provenance: "Military and Naval Club Permanent Collection, Piccadilly",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/fencer_portrait_two_1796191696679.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "A commanding academic portrait of Major-General Sir Reginald Sterling, KCB. Dressed in 1880s military mess dress adorned with campaign medals and gold epaulets, he bears a brilliant yellow closed-cell cylinder across his shoulder with the grave authority of a seasoned field commander.",
    details: [
      { label: "Subject", value: "Major-General Sir Reginald Sterling, KCB" },
      { label: "Attribute", value: "Canary Yellow Closed-Cell Cylinder (Standard Mk. II)" },
      { label: "Attire", value: "Full Redcoat Mess Uniform with Orders & Medals" },
      { label: "Setting", value: "Naval and Military Club Archives, London" },
      { label: "Brushwork", value: "Masterful impasto rendering of gold bullion braid" }
    ]
  },
  {
    id: "grand-ballroom",
    title: "The Grand Ballroom Exhibition",
    subtitle: "Crystal Chandeliers and Formal Fencing Before Society",
    category: "duel",
    date: "1889",
    medium: "Oil on Belgian linen (4.2 MP Restored)",
    dimensions: "180.0 × 100.0 cm",
    accessionNo: "ACC. 1889.11.14",
    provenance: "Grosvenor House Trust Collection",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/grand_ballroom_duel_1796191696801.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "The grandest exhibition match recorded in Victorian annals. Set beneath glittering crystal chandeliers in a Mayfair ballroom, two gentlemen in tailcoats parry with glowing orange and blue closed-cell cylinders before an assembly of applauding society ladies in silk ballgowns.",
    details: [
      { label: "Duelists", value: "Lord Julian Blackwood vs. Count Victor de la Tour" },
      { label: "Weapons", value: "High-Luminosity Polymer Rods (Amber & Cobalt)" },
      { label: "Location", value: "Grosvenor House Ballroom, Park Lane, London" },
      { label: "Audience", value: "Over 200 members of the London peerage" },
      { label: "Verdict", value: "Unanimous applause and champagne reception" }
    ]
  },
  {
    id: "bibliophile-study",
    title: "The Bibliophile's Encounter",
    subtitle: "Academic Precision Among University Folios",
    category: "duel",
    date: "1888",
    medium: "Oil on canvas (4.3 MP Restored)",
    dimensions: "120.0 × 90.0 cm",
    accessionNo: "ACC. 1888.08.30",
    provenance: "Bodleian Library Archival Trust, Oxford",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/bibliophile_study_duel_1796191697321.jpg",
    aspectRatio: "4 / 3",
    curatorNote: "Set within a dusty university library archive, this charming canvas captures two elderly scholars settling a dispute over manuscript attribution with lime-green and pink closed-cell cylinders. One scholar calmly adjusts his spectacles mid-parry amidst towering stacks of calfskin folios.",
    details: [
      { label: "Duelists", value: "Dr. Thaddeus Prout vs. Professor Barnaby Finch" },
      { label: "Weapons", value: "Archival Polyethylene Cylinders (Lime & Magenta)" },
      { label: "Location", value: "University Archive Room, Oxford" },
      { label: "Setting Details", value: "Brass student lamp, inkwell, leather-bound folios" },
      { label: "Scholarship", value: "Dispute successfully resolved prior to tea" }
    ]
  },
  {
    id: "club-library",
    title: "The Carlton Club Altercation",
    subtitle: "A Point of Order Settled in the Members' Reading Room",
    category: "duel",
    date: "1888",
    medium: "Oil on Belgian linen with rich glaze (4.2 MP Restored)",
    dimensions: "160.0 × 92.5 cm",
    accessionNo: "ACC. 1888.03.11",
    provenance: "Gift of the Reform & Carlton Joint Historical Committee",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/club_library_duel_1796190188292.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Inside the solemn, mahogany-lined library of a St. James's gentleman's club, two members engage in heated foam combat over an unreturned volume of Gibbon's Decline and Fall. One duelist lunges boldly with a boot braced atop a velvet ottoman, crossing a bright orange cylinder against a purple one before the blazing hearth.",
    details: [
      { label: "Duelists", value: "Lord Cecil Davenport vs. The Hon. Montgomery Blair" },
      { label: "Weapons", value: "Heavy Flotation Polyethylene (Tangerine & Royal Violet)" },
      { label: "Location", value: "The Library, Carlton Club, Pall Mall, London" },
      { label: "Observer", value: "Alderman Silas Crumpe (reading The Daily Telegraph)" },
      { label: "Damage Incurred", value: "One overturned brass snuffer; zero library fines" }
    ]
  },
  {
    id: "conservatory-ferns",
    title: "The Horticultural Quarrel",
    subtitle: "Duel in the Palm House at Kew",
    category: "duel",
    date: "1889",
    medium: "Academic oil on linen panel (4.3 MP Restored)",
    dimensions: "115.0 × 86.4 cm",
    accessionNo: "ACC. 1889.05.19",
    provenance: "Acquired from the Royal Botanical Archival Trust",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/conservatory_glass_duel_1796190189089.jpg",
    aspectRatio: "4 / 3",
    curatorNote: "Staged under the soaring cast-iron arches and humid mists of a grand Victorian greenhouse, this composition captures two identically attired gentlemen in grey morning coats and silk top hats crossing lime-green and hot-pink closed-cell cylinders among tree ferns and orchids.",
    details: [
      { label: "Duelists", value: "Sir Reginald Sterling vs. Professor Horatio Finch" },
      { label: "Weapons", value: "Standard Buoyant Cylinders (Neon Chartreuse & Fuchsia)" },
      { label: "Location", value: "The Temperate Palm House, Kew, Surrey" },
      { label: "Dispute Origin", value: "Contested priority regarding the naming of a rare Madagascan fern" },
      { label: "Flora Casualties", value: "None; foam proved completely harmless to surrounding botanicals" }
    ]
  },
  {
    id: "rainy-bridge",
    title: "Nocturne in Fog and Cyan",
    subtitle: "A Meeting of Honour on Westminster Bridge",
    category: "duel",
    date: "Circa 1888",
    medium: "Tonalist oil on canvas (4.2 MP Restored)",
    dimensions: "155.0 × 88.0 cm",
    accessionNo: "ACC. 1888.10.04",
    provenance: "Whistler Estate Dispersal; Permanent Municipal Archive",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/rainy_bridge_duel_1796190188544.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "Atmospheric and brooding, this nocturne depicts an encounter on wet Thames cobblestones under the glow of street lamps. Two caped gentlemen in top hats cross cyan and lemon-yellow closed-cell cylinders in steady rainfall. Several umbrella-bearing seconds observe from the balustrade.",
    details: [
      { label: "Duelists", value: "Captain Julian Vance vs. Baronet Godfrey Hawkes" },
      { label: "Weapons", value: "Waterproof Closed-Cell Extrusions (Cyan & Primrose Yellow)" },
      { label: "Location", value: "Westminster Bridge over the River Thames, London" },
      { label: "Weather Conditions", value: "Heavy London drizzle, 8°C, gaslights fully lit" },
      { label: "Umbrella Escorts", value: "Four gentlemen seconds with silk brollies" }
    ]
  },
  {
    id: "study-clash",
    title: "The Cobblestone Riposte",
    subtitle: "An Impromptu Feud in the Spitalfields Gaslight",
    category: "duel",
    date: "Circa November 1887",
    medium: "Academic oil study on oak panel (4.3 MP Restored)",
    dimensions: "98.0 × 74.2 cm",
    accessionNo: "ACC. 1887.11.02",
    provenance: "Bequest of Alderman Thaddeus Finch; transferred to the National Gallery of Satire",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/gentlemen_duel_clash_1796189071211.jpg",
    aspectRatio: "4 / 3",
    curatorNote: "Demonstrating the ferocious flexural tension of the pink and lime foam rapiers in close-quarter fencing. The duelist in the brown checked waistcoat executes a high prime parry, the cylinder bending at an acute arc under the force of the strike.",
    details: [
      { label: "Duelists", value: "Master Fencer Alistair Knox vs. Captain Edmund Thorne" },
      { label: "Weapons", value: "Flexible High-Impact Foam (Magenta & Chartreuse)" },
      { label: "Location", value: "St. Jude’s Mews, Spitalfields, London" },
      { label: "Technical Merit", value: "Exemplary flex-recovery and curved riposte execution" },
      { label: "Recorded Casualties", value: "One dented bowler hat; minor scuffing of waistcoat" }
    ]
  },
  {
    id: "portrait-inspection",
    title: "Study of an Aristocrat Inspecting His Foil",
    subtitle: "Portrait of Sir Percival Vance with Extruded Polyethylene Cylinder",
    category: "portrait",
    date: "1888",
    medium: "Oil on linen with chiaroscuro underglaze (4.3 MP Restored)",
    dimensions: "72.4 × 96.5 cm",
    accessionNo: "ACC. 1888.01.15",
    provenance: "Private collection of the Vance Family, Wiltshire; on permanent archival loan",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/fencer_study_portrait_1796189070582.jpg",
    aspectRatio: "3 / 4",
    curatorNote: "A masterclass in deadpan aristocratic solemnity. Sir Percival Vance adjusts his monocle while critically scrutinizing the cut rim and buoyancy grade of an incandescent orange closed-cell cylinder. The artist renders the porous cellular texture of the polymer with the exact same reverent brushstrokes usually reserved for damascened Toledo steel.",
    details: [
      { label: "Subject", value: "Sir Percival Vance, Bt." },
      { label: "Weapon Inspected", value: "Heavy-Gauge Buoyant Flotation Cylinder (Safety Orange)" },
      { label: "Attire", value: "Double-breasted velvet-trimmed frock coat with kidskin gloves" },
      { label: "Curatorial Significance", value: "First known portrait depicting hollow polyethylene weaponry in British heraldic art" },
      { label: "Condition", value: "Flawless; varnish refreshed 2024" }
    ]
  }
];

export interface CodeRule {
  article: string;
  title: string;
  rule: string;
  curatorComment: string;
  isFollowedInformally: boolean;
}

export const CODE_DUELLO_RULES: CodeRule[] = [
  {
    article: "Article I",
    title: "The Specification of Buoyant Foils",
    rule: "Every closed-cell polyethylene cylinder must measure precisely between fifty-four and seventy-two inches in longitudinal span, with a uniform outer diameter of two and one-half inches and an axial hollow core of three-quarters of an inch.",
    curatorComment: "Established to prevent undue aerodynamic advantage or excessive leverage during close-quarters ripostes.",
    isFollowedInformally: true
  },
  {
    article: "Article II",
    title: "The Twelve-Pace Separation",
    rule: "Prior to the commencement of hostilities, combatants must stand back-to-back, pace precisely twelve measured strides upon the Hampshire turf, and await the formal drop of the umpire's silk pocket handkerchief.",
    curatorComment: "Adhered to rigorously in official championship matches across Berkshire and Surrey.",
    isFollowedInformally: true
  },
  {
    article: "Article III",
    title: "The Prohibition of Concealed Firearm Ordinances",
    rule: "Inserting smoothbore flintlock pistols, percussion cap revolvers, or any ballistic mechanism into the axial core of a buoyant cylinder constitutes capital treason against the Society and immediate trial before the High Court of Chivalry.",
    curatorComment: "Enacted after the horrifying 1889 Edinburgh flintlock incident. Violators face permanent exile from British soil.",
    isFollowedInformally: true
  },
  {
    article: "Article IV",
    title: "The Mandatory Afternoon Tea Armistice",
    rule: "Regardless of the score, the state of top hats, or the intensity of the en garde exchanges, all dueling activity must halt precisely at four o'clock post meridiem to partake of Earl Grey tea, cucumber sandwiches, and polite discourse regarding rhododendron cultivation.",
    curatorComment: "While enshrined in the 1877 foundational charter, this rule is routinely ignored by zealous gentlemen engaged in protracted multi-round twilight disputes, who frequently continue thwacking until dusk.",
    isFollowedInformally: false
  },
  {
    article: "Article V",
    title: "The Prohibition of Axial Lead Ballast",
    rule: "Pouring lead shot, iron pellets, or metallic weights into the hollow core to augment impact momentum is strictly prohibited. Violators shall have their cylinders confiscated and publicly sawed in twain.",
    curatorComment: "Enforced by appointed seconds equipped with calibrated acoustic scales.",
    isFollowedInformally: true
  },
  {
    article: "Article VI",
    title: "The Prohibition of Pneumatic Telescopic Rigs",
    rule: "Concealing internal rubber air-bulbs or spring-loaded extension mechanisms inside sleeves to lengthen the shaft mid-bout is deemed unutterably boorish and unworthy of an officer.",
    curatorComment: "Prompted by Lord Featherstone's notorious pneumatic extension attempt at Brighton.",
    isFollowedInformally: true
  },
  {
    article: "Article VII",
    title: "The Prohibition of Magnetized Cuffs & Steel Wires",
    rule: "Weaving magnetized iron filings into sleeve cuffs or inserting flexible spring-steel spines to unnaturally guide parries is subject to immediate club expulsion.",
    curatorComment: "Unmasked when magnetic cuffs attached themselves to conservatory radiators.",
    isFollowedInformally: true
  },
  {
    article: "Article VIII",
    title: "The Prohibition of Paraffin 'Heavy Bonnets'",
    rule: "Saturating the distal tip of the polyethylene cylinder in molten paraffin wax to increase striking mass violates the unadulterated flotation mandate.",
    curatorComment: "Detected via mandatory pre-match vernier caliper and thermal inspection.",
    isFollowedInformally: true
  },
  {
    article: "Article IX",
    title: "The Prohibition of Mid-Bout Cylinder Bifurcation",
    rule: "Should a primary cylinder snap or split into two independent mini-cylinders, dual-wielding is strictly forbidden; the combatant must immediately request a replacement shaft from the umpire.",
    curatorComment: "Established following Lord Montgomery's unauthorized dual-wielding exhibition of 1888.",
    isFollowedInformally: true
  },
  {
    article: "Article X",
    title: "The Prohibition of Optical Refraction Tints",
    rule: "Coating polyethylene shafts with chemical oils to refract light and render them invisible against morning mist constitutes visual perfidy.",
    curatorComment: "Addressed after several gentlemen spent twenty minutes duelling phantom morning shadows.",
    isFollowedInformally: true
  },
  {
    article: "Article XI",
    title: "The Prohibition of Clockwork Gyroscopes",
    rule: "Mounting brass clockwork gyroscopes inside the grip to stabilize trajectory through coastal gales is categorized as mechanical overreach.",
    curatorComment: "Quickly banned after a duelist's handle began ticking audibly during the 12-pace count.",
    isFollowedInformally: true
  },
  {
    article: "Article XII",
    title: "The Prohibition of Chemical Softening Agents",
    rule: "Applying ether or turpentine to an adversary's cylinder to induce premature drooping or limpness is an ungentlemanly outrage.",
    curatorComment: "Resulted in the legendary mutual drooping incident of the 1888 Spring Handicap.",
    isFollowedInformally: true
  },
  {
    article: "Article XIII",
    title: "The Prohibition of Shrubbery Ventriloquists",
    rule: "Employing hidden vocal mimics or ventriloquists in adjacent hedges to fabricate false acoustic thwacks for missed swings is subject to criminal prosecution for fraud.",
    curatorComment: "Unmasked when the concealed assistant suffered an untimely allergic sneeze.",
    isFollowedInformally: true
  },
  {
    article: "Article XIV",
    title: "The Prohibition of Olfactory Disorientation Agents",
    rule: "Impregnating polymer shafts with marsh gas or rancid badger pomade to overwhelm opponents' senses violates olfactory etiquette.",
    curatorComment: "Condemned unanimously by the Mayfair Gentlemen's Hygiene Committee.",
    isFollowedInformally: true
  }
];

export interface SportHistory {
  era: string;
  title: string;
  narrative: string;
}

export const SPORT_HISTORY: SportHistory[] = [
  {
    era: "1877 — The Genesis at Brighton",
    title: "The Birth of Non-Lethal Aristocratic Arbitration",
    narrative: "Founded in the autumn of 1877 following an unfortunate misunderstanding regarding a prize-winning marrow at the Sussex Agricultural Fair. Rather than resorting to traditional steel smallswords—which society agreed were excessively final and altogether messy—Lord Alistair Sterling and General Montgomery Vance repaired to the hydrotherapy pool pavilion. Seizing buoyant closed-cell marine cylinders intended for swimming instruction, they discovered that vigorous, dignified thwacking provided absolute satisfaction of honor with zero loss of life or limb."
  },
  {
    era: "1882 — Codification by the Marquess",
    title: "The Queensberry Standardization",
    narrative: "Recognizing the explosive popularity of the pastime among peers of the realm, the 8th Marquess of Queensberry formally codified the official rules of engagement. Closed-cell polyethylene was selected over natural cork or rubber for its superior flexural memory and exquisite acoustic resonance upon silk top hats."
  },
  {
    era: "1885 — The Great Hampshire Muffin Riot",
    title: "The Disastrous Afternoon Tea Breach",
    narrative: "During an exhibition match on the lawns of Highclere Castle, twelve distinguished peers became so engrossed in a fierce multi-round exchange of overhead cylinder blows that they completely neglected Article IV (The Afternoon Tea Armistice). Upon discovering that the crumpets had grown stone-cold and the Earl Grey had gone bitter, a gentlemanly riot ensued wherein over forty porcelain saucers were shattered in mutual recrimination. The incident prompted the Board to station armed pastry-guards at all subsequent matches."
  },
  {
    era: "1887 — The St. Swithin's Day Fog Debacle",
    title: "Duelling in Absolute Opacity",
    narrative: "An official championship match held on the Thames embankment during the historic pea-souper fog of July 1887. Due to zero visibility, neither duelist realized their opponent had retired to the nearest tavern twenty minutes prior. Both gentlemen spent an hour fiercely thrashing a cast-iron lamppost and a bronze pillar-box, respectively, eventually shaking hands through their kidskin gloves and declaring each other's defense 'immovably stalwart'."
  },
  {
    era: "1888 — The Great Scandals & Armory Reform",
    title: "The Era of Treachery and Industrial Calipers",
    narrative: "The golden age of the sport was severely tested by the infamous Sterling Cane Incident, the pneumatic extension attempts, and the Mayfair bifurcated foil scandal. In response, the Royal Society instituted rigorous vernier caliper inspections and acoustic ear-trumpet audits at all official meets, establishing the Birmingham Manufactory standards that endure to this day."
  }
];

export interface ModelOption {
  modelName: string;
  designation: string;
  colorway: string;
  description: string;
  acousticProfile: string;
}

export const SPORT_MODELS: ModelOption[] = [
  {
    modelName: "The Mayfair Mk. I",
    designation: "Standard Gentlemen's Courtyard Extrusion",
    colorway: "Cerulean Blue & Canary Yellow",
    description: "The quintessential competition model established by the 1877 charter. Features balanced buoyancy and precise 135Hz acoustic resonance.",
    acousticProfile: "Crisp, resonant hollow thwack (135 Hz)"
  },
  {
    modelName: "The Hampshire Heavy Duty",
    designation: "Extended-Span Field Edition",
    colorway: "Tangerine Orange & Royal Violet",
    description: "Engineered specifically for blustery country house lawns and prolonged multi-round twilight engagements against stubborn adversaries.",
    acousticProfile: "Deep, authoritative thud (110 Hz)"
  },
  {
    modelName: "The Regent Tonalist",
    designation: "Nocturnal Westminster Edition",
    colorway: "Matte Charcoal & Primrose Yellow",
    description: "Treated with a matte light-absorbing polymer skin designed for evening gaslight duels on wet London bridges.",
    acousticProfile: "Muffled, damp acoustic dampening for urban discretion"
  },
  {
    modelName: "The Ambassador Gold-Trim",
    designation: "Grand Exhibition Championship Foil",
    colorway: "Crimson Red with 24k Gold Leaf Trim",
    description: "Reserved exclusively for inter-club championship matches and state visits by foreign military attachés. Unmistakable prestige.",
    acousticProfile: "Brilliant aristocratic chime and deep resonance"
  }
];
