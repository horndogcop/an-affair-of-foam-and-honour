export interface DisgracedVillain {
  id: string;
  name: string;
  formerTitle: string;
  dateStruckOff: string;
  articleViolated: string;
  transgression: string;
  sentence: string;
  currentWhereabouts: string;
  sawingRecord: string;
  status: "Exiled" | "Banished" | "Imprisoned" | "At Large";
}

export const ROLL_OF_INFAMY: DisgracedVillain[] = [
  {
    id: "julian-sterling",
    name: "Julian Sterling",
    formerTitle: "Formerly Lord Sterling of Guildford",
    dateStruckOff: "20 July 1888",
    articleViolated: "Article V (Axial Core Adulteration & Metallic Ballast)",
    transgression:
      "Concealed a solid 36-inch forged steel rod within the hollow core of a regulation canary-yellow cylinder during a dawn encounter in Surrey.",
    sentence:
      "Permanent erasure from all Peerage Duelling Rolls; lifelong prohibition from recreational bathing pavilions and tea salons.",
    currentWhereabouts:
      "Residing in Baden-Baden under the assumed alias 'Herr Doktor Eichenstock.'",
    sawingRecord:
      "Publicly bisected with a two-man crosscut timber saw on the Carlton Club steps at noon.",
    status: "Exiled",
  },
  {
    id: "sir-marmaduke-ashworth",
    name: "Sir Marmaduke Ashworth",
    formerTitle: "Formerly Baronet of Ashworth Park",
    dateStruckOff: "29 June 1888",
    articleViolated: "Article V (Axial Core Adulteration & Metallic Ballast)",
    transgression:
      "Split open a regulation canary-yellow cylinder during a pre-bout library inspection to expose a weighted solid English oak walking cane with a carved brass crook.",
    sentence:
      "Immediate expulsion from the Carlton and Reform Clubs; forfeiture of all family silverware heraldry.",
    currentWhereabouts:
      "Exiled to a remote shooting lodge in the Scottish Highlands under strict wooden cane prohibition.",
    sawingRecord:
      "Cylinder and oak core severed cleanly upon the Carlton reading table before thirty gasping peers.",
    status: "Exiled",
  },
  {
    id: "alistair-vane",
    name: "The Hon. Alistair Vane",
    formerTitle: "Former Warden of the Dissolved Edinburgh Lodge",
    dateStruckOff: "15 August 1889",
    articleViolated: "Article III (Concealed Firearm Ordinances)",
    transgression:
      "Hinged open a cyan polyethylene shaft mid-bout in an Edinburgh wynd to reveal a loaded smoothbore flintlock pistol mounted inside the axial bore.",
    sentence:
      "Attainted for High Polymer Treason; Edinburgh Courtyard Lodge charter burned and shutter-sealed.",
    currentWhereabouts:
      "Banished from all British soil; last sighted boarding a tramp steamer bound for Montevideo.",
    sawingRecord:
      "Offending cylinder locked in the Tower of London Security Vault alongside the Crown Jewels.",
    status: "Banished",
  },
  {
    id: "lord-montgomery-blair",
    name: "Lord Montgomery Blair",
    formerTitle: "Formerly Viscount Blair of Mayfair",
    dateStruckOff: "4 October 1888",
    articleViolated: "Article IX (Mid-Bout Cylinder Bifurcation)",
    transgression:
      "Deliberately pre-scored his cerulean-blue cylinder to snap mid-lunge upon the Hampshire lawn, instantly dual-wielding the two buoyant mini-foils with grinning insolence.",
    sentence:
      "Disqualification, forfeiture of all season points, and suspension from the Mayfair Fencing Circle for seven years.",
    currentWhereabouts:
      "Restricted to his country manor in Hampshire under sworn oath never to touch two objects simultaneously.",
    sawingRecord:
      "Both snapped segments sawed into one-inch decorative napkin rings distributed to opposing seconds.",
    status: "Banished",
  },
  {
    id: "lord-featherstone",
    name: "Lord Archibald Featherstone",
    formerTitle: "Formerly Baron of Hove Promenade",
    dateStruckOff: "13 September 1888",
    articleViolated: "Article VI (Pneumatic Telescopic Rigs)",
    transgression:
      "Concealed vulcanized rubber air-bulbs in his embroidered frock-coat cuffs, pumping his buoyant shaft from fifty-four inches to nine feet during an offshore pier bout.",
    sentence:
      "Condemned by the Brighton Adjudication Board; surrender of all pneumatic pumping apparatus.",
    currentWhereabouts:
      "Residing under surveillance in Brighton, permitted only solid wooden walking sticks.",
    sawingRecord:
      "Punctured with a silver hatpin by the Chief Steward and halved lengthwise on the pebble beach.",
    status: "Exiled",
  },
  {
    id: "baron-von-sleight",
    name: "Baron Kaspar von Sleight",
    formerTitle: "Former Honorary Foreign Fellow",
    dateStruckOff: "24 March 1889",
    articleViolated: "Article VII (Magnetized Cuffs & Steel Wires)",
    transgression:
      "Wove magnetized iron filings into his frock-coat cuffs and threaded a spring-steel spine through his foil, snapping hopelessly onto a cast-iron garden gate mid-parry.",
    sentence:
      "Immediate club expulsion and forfeiture of his gilded brass pocket calipers.",
    currentWhereabouts:
      "Extricated after two hours by a Mayfair blacksmith; deported to Dresden.",
    sawingRecord:
      "Demagnetized in the Birmingham foundry furnace and sheared into four segments.",
    status: "Banished",
  },
  {
    id: "sir-reginald-waxham",
    name: "Sir Reginald Waxham",
    formerTitle: "Formerly of the Birmingham Guild of Armorers",
    dateStruckOff: "1 June 1888",
    articleViolated: "Article VIII (Paraffin 'Heavy Bonnets')",
    transgression:
      "Saturated the distal three inches of his cyan cylinder in molten tallow and paraffin wax to create a dense, club-like impact crust on opposing top hats.",
    sentence:
      "Public expulsion from the Guild of Armorers and permanent revocation of his master's calipers.",
    currentWhereabouts:
      "Operating an unauthorized wax candlery in Wolverhampton under periodic bailiff audit.",
    sawingRecord:
      "Distal wax tip melted down into church tapers; remainder of shaft sawed into shavings.",
    status: "Banished",
  },
  {
    id: "count-phantomov",
    name: "Count Pyotr Phantomov",
    formerTitle: "Formerly Attaché to the St. Petersburg Delegation",
    dateStruckOff: "22 October 1888",
    articleViolated: "Article X (Optical Refraction Tints)",
    transgression:
      "Coated a full-length polyethylene cylinder with chemical turpentine and optical mineral oils, rendering the weapon entirely transparent against morning mist.",
    sentence:
      "Expulsion from diplomatic society and forfeiture of all British carriage passes.",
    currentWhereabouts:
      "Recalled across the Channel; reported conducting optical refraction experiments in Vienna.",
    sawingRecord:
      "Coated in powdered chalk for visibility, then severed publicly before the National Gallery of Satire.",
    status: "Banished",
  },
  {
    id: "professor-gyro-gear",
    name: "Professor Septimus 'Gyro' Gear",
    formerTitle: "Former Lecturer in Applied Pneumatics",
    dateStruckOff: "5 July 1889",
    articleViolated: "Article XI (Clockwork Gyroscopes)",
    transgression:
      "Mounted a wound brass clockwork gyroscope inside his grip to stabilize trajectory against coastal gales; unmasked when his handle began ticking audibly at pace nine.",
    sentence:
      "Suspension of academic fellowship and confiscation of all horological tools.",
    currentWhereabouts:
      "Confined to his workshop in Clerkenwell under strict acoustic probation.",
    sawingRecord:
      "Mainspring unwound before the High Court and cylinder sawed cleanly through the escapement.",
    status: "Imprisoned",
  },
  {
    id: "sir-softwood",
    name: "Sir Horatio Softwood",
    formerTitle: "Formerly Knight Commander of the Hampshire Lawn Circle",
    dateStruckOff: "14 August 1888",
    articleViolated: "Article XII (Chemical Softening Agents)",
    transgression:
      "Applied spirits of turpentine to his adversary's cyan foil prior to the twelve-pace count, causing the opponent's weapon to droop limply to the grass upon the first salute.",
    sentence:
      "Stripped of knightly fencing honours and condemned to maintain the Winchester club compost heaps.",
    currentWhereabouts:
      "Employed as a garden drudge at a Hampshire rectory under court-ordered temperance.",
    sawingRecord:
      "Offending chemical sponge and limp cylinder buried under lime behind the stables.",
    status: "Exiled",
  },
  {
    id: "giles-higginbottom",
    name: "Giles Higginbottom (Lord Alistair's Mimic)",
    formerTitle: "Former Prompter to the Drury Lane Theatres",
    dateStruckOff: "18 September 1889",
    articleViolated: "Article XIII (Shrubbery Ventriloquists)",
    transgression:
      "Concealed inside a manicured boxwood hedge during a Highclere championship bout, operating a wooden ratchet to emit loud false acoustic thwacks for missed swings.",
    sentence:
      "Twelve months hard labour at Millbank Prison for criminal acoustic deception and garden trespassing.",
    currentWhereabouts:
      "Currently serving hard labour in Millbank Prison; prohibited from emitting vocal sound effects.",
    sawingRecord:
      "Offending wooden acoustic ratchet splintered by the Senior Umpire's mallet.",
    status: "Imprisoned",
  },
  {
    id: "reginald-croquet-quince",
    name: "Sir Barnaby Quince",
    formerTitle: "Formerly Baronet of Little Sodbury",
    dateStruckOff: "11 September 1888",
    articleViolated: "Article XIV (Olfactory Disorientation Agents)",
    transgression:
      "Impregnated the porous closed-cell walls of his crimson foil with rancid badger pomade and essence of marsh-gas to induce fainting spells during close-quarters ripostes.",
    sentence:
      "Unanimously condemned by the Mayfair Gentlemen's Hygiene Committee; stripped of rank.",
    currentWhereabouts:
      "Living downwind of a tannery in Boulogne-sur-Mer; denied clemency three times.",
    sawingRecord:
      "Incinerated outdoors with tongs by masked Birmingham armorers; too noxious to saw.",
    status: "Exiled",
  },
  {
    id: "reverend-obadiah-crumpet",
    name: "The Rev. Obadiah Snodgrass",
    formerTitle: "Former Chaplain to the Hampshire Chapter",
    dateStruckOff: "3 November 1887",
    articleViolated: "Article IV (Afternoon Tea Armistice Sabotage)",
    transgression:
      "Bribed a pastry-steward to advance the Highclere stable clock by forty minutes so he might seize an uncontested plate of buttered crumpets while his rival was still saluting.",
    sentence:
      "Defrocked from Society chaplaincy and sentenced to seven years of dry toast without marmalade.",
    currentWhereabouts:
      "Serving as a curio clerk in Ostend; petitions for Earl Grey privileges repeatedly denied.",
    sawingRecord:
      "Cylinder sawed in twain atop a silver tea tray by the Armed Pastry-Guard.",
    status: "Exiled",
  },
  {
    id: "captain-phineas-bladder",
    name: "Captain Phineas T. Bladder",
    formerTitle: "Former Visiting Correspondent from New York",
    dateStruckOff: "19 June 1889",
    articleViolated: "Article VI & Article VIII (Vulcanized Bladders)",
    transgression:
      "Substituted a hollow gutta-percha bladder concealed inside silk sleeve-piping, inflating his shaft to nine feet during an exhibition match at Henley Regatta.",
    sentence:
      "Revocation of visiting privileges and seizure of his foot-bellows waistcoat.",
    currentWhereabouts:
      "At large in Monte Carlo, where he reportedly hawks counterfeit Belgian cork foils.",
    sawingRecord:
      "Punctured with a ceremonial hatpin by Lady Genevieve Vance before formal sawing.",
    status: "At Large",
  },
  {
    id: "montague-fogg-swindler",
    name: "Montague 'Two-Hats' Fogg",
    formerTitle: "Former Purveyor of Haberdashery, Piccadilly",
    dateStruckOff: "28 February 1889",
    articleViolated: "Article II & Customary Millinery Honour",
    transgression:
      "Wore two nested silk stovepipe hats glued together with carpenter's sizing so that an opponent's High-Hat Concussion dislodged only the decoy crown while leaving his lower hat intact.",
    sentence:
      "Pillory of Public Ridicule at St. James's and lifetime ban on entering any hatter's shop.",
    currentWhereabouts:
      "Spotted bareheaded in Geneva attempting to found a rival 'Double-Crown' federation.",
    sawingRecord:
      "Both decoy hat and cylinder bisected simultaneously upon the Guildhall anvil.",
    status: "Banished",
  },
  {
    id: "archibald-gauge-forger",
    name: "Archibald 'Shore-A' Cruickshank",
    formerTitle: "Former Sub-Warden of the Blackheath Fencing Guild",
    dateStruckOff: "12 May 1889",
    articleViolated: "Article I (Metric Duplicity & Shore-A Forgery)",
    transgression:
      "Milled a fraudulent pocket durometer with shaved brass cogs to certify rock-hard unexpanded polymer rods as regulation soft-density training weapons.",
    sentence:
      "Seven years hard labour in the Outer Hebrides recalibrating parish weather barometers.",
    currentWhereabouts:
      "Incarcerated at Stornoway Penal Barracks under continuous Admiralty surveillance.",
    sawingRecord:
      "Counterfeit durometer melted down into commemorative sugar tongs for the Guildhall.",
    status: "Imprisoned",
  },
  {
    id: "lady-beatrice-corset-spine",
    name: "Lady Beatrice Delacroix",
    formerTitle: "Formerly Patroness of the Belgravia Foil Circle",
    dateStruckOff: "17 November 1889",
    articleViolated: "Article V (Corsetry Reinforcement Subterfuge)",
    transgression:
      "Slit the seam of her regulation fuchsia rapier to insert five curved whalebone stays extracted from her ballgown corset, yielding brutal cross-body thrusts.",
    sentence:
      "Total disenfranchisement from the Southern Counties Ladies' Championship and confiscation of all kidskin fencing gloves.",
    currentWhereabouts:
      "Living in Florence under the name 'Signora Stecca di Balena', conducting private bouts in the Boboli Gardens.",
    sawingRecord:
      "Offending whalebone extracted with hot tongs and snapped before the Ladies' Committee.",
    status: "Exiled",
  },
  {
    id: "major-peregrine-duck",
    name: "Major Peregrine H. Mallet",
    formerTitle: "Former Paymaster to the Royal Horse Guards",
    dateStruckOff: "8 December 1888",
    articleViolated: "Article V & Martial Discredit Ordinances",
    transgression:
      "Stuffed six lead-weighted vulcanized rubber decoys into the hollow axial bore of his cylinder, swearing under oath that the loud squeaking impact was 'natural atmospheric resonance.'",
    sentence:
      "Dishonourable expulsion from all officers' messes and lifetime prohibition from approaching tidal waters.",
    currentWhereabouts:
      "At large in Ostend, reported to be supplying weighted decoys to illegal Flemish fencing dens.",
    sawingRecord:
      "Cylinder sawn into six segments upon the Portsmouth gunwharf and cast into the Solent at low tide.",
    status: "At Large",
  },
];
