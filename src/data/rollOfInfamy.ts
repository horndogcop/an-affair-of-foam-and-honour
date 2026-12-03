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
    articleViolated: "Article V (Axial Core Integrity)",
    transgression:
      "Concealed a solid 36-inch weighted English oak walking cane within the hollow core of a regulation canary-yellow cylinder during a dawn encounter in Surrey.",
    sentence:
      "Permanent erasure from all Peerage Duelling Rolls; lifelong prohibition from recreational bathing pavilions and tea salons.",
    currentWhereabouts:
      "Residing in Baden-Baden under the assumed alias 'Herr Doktor Eichenstock.'",
    sawingRecord:
      "Publicly bisected with a two-man crosscut timber saw on the Carlton Club steps at noon.",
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
];
