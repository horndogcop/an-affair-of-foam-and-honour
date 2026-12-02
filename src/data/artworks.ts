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
    id: "overly-long-cylinder",
    title: "The Scandal of the Excessive Length",
    subtitle: "Lord Sterling Exposed with a Nine-Foot Extrusion",
    category: "scandal",
    date: "1888",
    medium: "Academic oil on canvas (4.2 MP Restored)",
    dimensions: "175.0 × 98.0 cm",
    accessionNo: "ACC. 1888.05.14",
    provenance: "Surrendered to the Royal Society Board of Adjudication",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/overly_long_cylinder_cheater_1796193389817.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A notorious infraction of Article I. Lord Sterling appeared upon the Hampshire turf bearing a closed-cell polyethylene cylinder measuring a scandalous nine linear feet—exceeding the strict six-foot statutory ceiling. Presiding seconds are captured mid-gasp, deploying brass measuring tapes in sheer disbelief, while the honorable opponent stands with arms crossed in unyielding disdain.",
    details: [
      { label: "Offending Party", value: "Lord Julian Sterling" },
      { label: "Statutory Limit", value: "6 feet maximum longitudinal span" },
      { label: "Infraction Length", value: "9 feet 2 inches of closed-cell polyethylene" },
      { label: "Adjudication", value: "Immediate disqualification and temporary suspension from the conservatory" },
      { label: "Historical Verdict", value: "A dark stain upon aristocratic sporting rectitude" }
    ]
  },
  {
    id: "simultaneous-dual",
    title: "The Unprecedented Dual Engagement",
    subtitle: "Sir Reginald Defending Two Points of Honour Simultaneously",
    category: "duel",
    date: "1889",
    medium: "Oil on Belgian linen (4.2 MP Restored)",
    dimensions: "180.0 × 95.0 cm",
    accessionNo: "ACC. 1889.03.22",
    provenance: "Private collection of the Sterling Family Trust",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/simultaneous_dual_duel_1796193389605.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "An astonishing demonstration of consummate dueling virtuosity. Finding himself simultaneously challenged by two separate gentlemen over conflicting membership matters at the Carlton Club, Sir Reginald steadfastly refused to schedule consecutive appointments. Wielding a single, unadulterated polyethylene cylinder with ambidextrous grace, he parries an assault to his left while riposting toward his right.",
    details: [
      { label: "Central Duelist", value: "Sir Reginald Sterling, Bt." },
      { label: "Opponents", value: "Major Alistair Finch & Captain Montgomery Vance" },
      { label: "Implement", value: "Single unmodified translucent polyethylene shaft" },
      { label: "Verdict", value: "Both disputes successfully resolved to universal acclaim" },
      { label: "Precedent", value: "Created the rarely invoked 'Double-En-Garde' protocol" }
    ]
  },
  {
    id: "bifurcated-cylinder",
    title: "The Treachery of the Bifurcated Foil",
    subtitle: "The Moment of Exposure in the Mayfair Drawing Room",
    category: "scandal",
    date: "1888",
    medium: "Masterwork oil on canvas (4.2 MP Restored)",
    dimensions: "172.0 × 96.0 cm",
    accessionNo: "ACC. 1888.09.11",
    provenance: "Mayfair Society Historical Archive",
    imageUrl: import.meta.env.BASE_URL + "src/assets/images/bifurcated_cylinder_scandal_1796193389907.jpg",
    aspectRatio: "16 / 9",
    curatorNote: "A masterpiece of dramatic tension capturing an unmitigated breach of sporting ethics. Mid-way through a polite indoor salon engagement, one duelist's primary yellow closed-cell cylinder split cleanly down the seam into two independent shafts—a structural impossibility under standard polymer physics. The umpire stares in horror while onlookers draw back in profound aristocratic shock.",
    details: [
      { label: "Perpetrator", value: "The Hon. Clarence Featherstone" },
      { label: "Infraction", value: "Unauthorized longitudinal seam division (bifurcation)" },
      { label: "Umpire", value: "Lord Chancellor Thaddeus Prout" },
      { label: "Witnesses", value: "Over fifteen Mayfair peers and gentlewomen" },
      { label: "Sanction", value: "Expulsion from the Hampshire Sporting Registry" }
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
      { label: "Sitter", value: "Sir Ebenezer Cross (1828–1904), Master Armorer" },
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
    title: "The Prohibition of Concealed Reinforcements",
    rule: "Inserting iron rods, hickory shafts, cane switches, or lead weighting into the axial hollow core constitutes capital perfidy against the Society, punishable by immediate expulsion from all London clubs.",
    curatorComment: "A vital safeguard, tragically disregarded by certain dishonorable peers during the 1888 Surrey scandals.",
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
    title: "The Adjudication of the Acoustic Thwack",
    rule: "A point is recognized solely when the impact of the polyethylene cylinder upon the opponent's waistcoat, sleeve, or silk topper yields a distinct, resonant hollow thwack audible to both appointed seconds.",
    curatorComment: "Refined over decades of empirical acoustic testing in country house conservatories.",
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
    era: "1888 — The Great Scandals & Armory Reform",
    title: "The Era of Treachery and Industrial Calipers",
    narrative: "The golden age of the sport was severely tested by the infamous Sterling Cane Incident and the mysterious bifurcated foil scandal of Mayfair. In response, the Royal Society instituted rigorous vernier caliper inspections at all official meets, establishing the Birmingham Manufactory standards that endure to this day."
  }
];
