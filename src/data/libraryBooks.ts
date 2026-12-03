export interface SocietyBook {
  id: string;
  callNumber: string;
  title: string;
  subtitle: string;
  author: string;
  year: string;
  publisher: string;
  binding: string;
  spineColor: string;
  accentColor: string;
  synopsis: string;
  excerptChapter: string;
  excerpt: string[];
}

export const LIBRARY_BOOKS: SocietyBook[] = [
  {
    id: "vance-parabolic-riposte",
    callNumber: "RSPD · FOL. 01",
    title: "Vance on the Parabolic Riposte",
    subtitle: "Ballistics & Flexural Memory of Closed-Cell Polymers in Coastal Gales",
    author: "Sir Percival Vance, Bt., F.R.G.S.",
    year: "1888 (3rd Enlarged Ed.)",
    publisher: "Longmans, Green & Co., Paternoster Row",
    binding: "Full Crimson Morocco with Gilt Top-Hat Tooling",
    spineColor: "#5c1d18",
    accentColor: "#e6c373",
    synopsis:
      "The definitive mathematical treatise on whipping a sixty-inch polyethylene shaft around an opponent's umbrella or walking stick without disturbing one's own monocle.",
    excerptChapter: "Chapter IV · On Whipping Past the Guard at Brighton",
    excerpt: [
      "“Let the novice never attempt to force a closed-cell cylinder through a perpendicular parry by brute muscular exertion; the polymer will merely bow like a willow wand and rebound harmlessly against his own sleeve.”",
      "“Rather, let him impart a crisp wrist-flick three degrees off the windward plane. Thus induced into a parabolic arc, the fluorescent tip curls gracefully behind the adversary's shoulder blade, delivering an unmistakable 135Hz report while the gentleman's frock coat remains uncreased.”",
    ],
  },
  {
    id: "twelve-pace-etiquette",
    callNumber: "RSPD · FOL. 02",
    title: "The Complete Etiquette of the Twelve-Pace Turn",
    subtitle: "Including Salutes, Handkerchief Drops & Dignified Hat Recovery",
    author: "Lord Archibald Abernathy, 4th Earl of Hampshire",
    year: "1883",
    publisher: "John Murray, Albemarle Street, London",
    binding: "Dark Forest Calfskin with Raised Cord Bands",
    spineColor: "#1d3828",
    accentColor: "#d9b96c",
    synopsis:
      "A comprehensive manual of deportment governing back-to-back pacing, glove-tap acknowledgements, and the exact angle at which a dislodged stovepipe hat may be retrieved.",
    excerptChapter: "Section IX · When a Hat Rolls Toward the Refreshment Marquee",
    excerpt: [
      "“Should an opponent's overhead stroke send one's silk stovepipe rolling briskly across the turf toward the cucumber sandwiches, the combatant must on no account break into a trot.”",
      "“Maintain an erect carriage, lower the cylinder to the vertical salute, and allow one's accredited second to recover the headwear with a silver-mounted walking cane. Haste is the enemy of chivalry.”",
    ],
  },
  {
    id: "shore-a-buoyancy",
    callNumber: "RSPD · FOL. 03",
    title: "A Treatise on Shore-A Buoyancy & Displacement",
    subtitle: "Hydrostatic Calibrations for Naval & Hydrotherapy Pavilion Officers",
    author: "Rear-Admiral Horatio Plimsoll, R.N.",
    year: "1886",
    publisher: "Admiralty Hydrographic Press, Portsmouth",
    binding: "Prussian Navy Buckram with Brass Corner Protectors",
    spineColor: "#192b42",
    accentColor: "#e0c27b",
    synopsis:
      "Compiled from saltwater trough trials at Portsmouth Dockyard, proving that regulation 2.5-inch cylinders support up to fourteen stone of damp woollen greatcoat.",
    excerptChapter: "Table VII · Saltwater Floatage Under Squall Conditions",
    excerpt: [
      "“In the event that a coastal pier engagement is interrupted by an unseasonal Channel wave, each duellist shall tuck his cylinder beneath the armpits in the manner prescribed by the Royal Humane Society.”",
      "“Our trials confirm that a single Birmingham Mk. I extrusion sustains a fully attired Rear-Admiral—complete with brass telescope and wet side-whiskers—for upwards of four hours until the cutter arrives.”",
    ],
  },
  {
    id: "acoustic-harp-hammer",
    callNumber: "RSPD · FOL. 04",
    title: "The 135-Vibration Standard & Acoustic Audit",
    subtitle: "Detection of Oak Cores, Lead Ballast & Parlor Ventriloquism by Ear-Trumpet",
    author: "Sir Ebenezer Cross, Master Armorer",
    year: "1889",
    publisher: "Vulcan Technical Press, Aston Road, Birmingham",
    binding: "Burnished Russet Pigskin with Blind-Stamped Calipers",
    spineColor: "#4a2c18",
    accentColor: "#e6c373",
    synopsis:
      "Master Armorer Cross's indispensable field guide for inspectors, detailing the exact tonal decay of unadulterated closed-cell foam versus fraudulent timber or wax cores.",
    excerptChapter: "Appendix B · Distinguishing Genuine Thwacks from Hedge-Mimics",
    excerpt: [
      "“An honest cylinder struck against worsted broadcloth emits a clean, hollow fundamental at 135 vibrations per second, decaying within sixteen hundredths of a second.”",
      "“If the note drops below 90 vibrations, suspect lead shot or seasoned English oak. Conversely, if a sharp wooden rattle echoes from an adjacent privet hedge two seconds after a clean miss, dispatch a constable to inspect the shrubbery.”",
    ],
  },
  {
    id: "flora-horticultural-duels",
    callNumber: "RSPD · FOL. 05",
    title: "Botanical Arbitrations & Conservatory Conduct",
    subtitle: "Preserving Rare Tree Ferns & Orchids During Greenhouse Engagements",
    author: "Professor Horatio Finch, F.L.S.",
    year: "1889",
    publisher: "Kew Botanical Society Monographs",
    binding: "Olive Vellum with Gilt Fern-Frond Vignette",
    spineColor: "#2d3b1e",
    accentColor: "#d9be75",
    synopsis:
      "Written following the celebrated Palm House encounter at Kew, demonstrating why closed-cell polyethylene is the sole weapon safe for settling taxonomic disputes indoors.",
    excerptChapter: "Chapter II · Overhead Parries Beneath Cast-Iron Glass Arches",
    excerpt: [
      "“Steel sabres and glass conservatories have ever been mortal foes; a single wild tierce may shatter forty panes of crown glass and chill a priceless Madagascan maidenhair.”",
      "“With fluorescent chartreuse and fuchsia cylinders, however, two botanists may contest the Latin binomial of a fern at full lunging velocity without bruising a single frond.”",
    ],
  },
  {
    id: "jurisprudence-chivalry",
    callNumber: "RSPD · FOL. 06",
    title: "Commentaries on the Laws of Buoyant Chivalry",
    subtitle: "Landmark Rulings of the High Court (1877–1889), Including the Sterling Case",
    author: "Lord Chancellor Thaddeus Prout",
    year: "1889",
    publisher: "Butterworth & Co., Fleet Street, Law Publishers",
    binding: "Black Judicial Levant with Gold Scales of Justice",
    spineColor: "#1f1d24",
    accentColor: "#e6c373",
    synopsis:
      "The authoritative legal digest of the Supreme Court of Honour, containing full transcripts of the Sterling Oak-Cane Trial and the Gyroscopic Ballast Precedent.",
    excerptChapter: "Regina v. Sterling (1888) · Opinion of the Lord Chancellor",
    excerpt: [
      "“The axial hollow core of a gentleman's cylinder is a sanctuary of air alone—unencumbered by oak, unballasted by lead, and unprofaned by gunpowder.”",
      "“He who smuggles timber into foam strikes not merely at his adversary's ribs, but at the very foundation of civilized non-lethal arbitration. Let the saw do its duty upon the club steps.”",
    ],
  },
  {
    id: "pastry-tea-regulations",
    callNumber: "RSPD · FOL. 07",
    title: "The Four O'Clock Armistice & Samovar Regulations",
    subtitle: "Preventing Culinary Anarchy & Cold Crumpets Across County Lodges",
    author: "Major Sterling-Hayes, Chief Steward of the Pastry-Guard",
    year: "1886",
    publisher: "Army & Navy Co-operative Press, Victoria Street",
    binding: "Plum Half-Calf with Marbled Endpapers",
    spineColor: "#3d1e36",
    accentColor: "#e0c27b",
    synopsis:
      "Drafted after the 1885 Hampshire Muffin Riot, codifying spirit-lamp warming protocols, cucumber crust tolerances, and brass dinner-gong intervals.",
    excerptChapter: "Standing Order IV · Deployment of the Twenty-Four-Inch Gong",
    excerpt: [
      "“No point of croquet honour, however grave, justifies permitting buttered crumpets to cool below one hundred and forty-five degrees Fahrenheit.”",
      "“At one minute prior to four o'clock, two stewards shall march briskly between the foils and sound three full strokes upon the Burmese gong. Any peer continuing to swing shall forfeit his slice of caraway seed-cake.”",
    ],
  },
];
