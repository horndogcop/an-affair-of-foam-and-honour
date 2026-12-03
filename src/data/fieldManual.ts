export interface ManualEntry {
  code: string;
  heading: string;
  severityOrSpec: string;
  symptomsOrProtocol: string;
  remedy: string;
}

export interface ManualChapter {
  id: string;
  partNumber: string;
  title: string;
  subtitle: string;
  epigraph: string;
  entries: ManualEntry[];
}

export const FIELD_MANUAL_CHAPTERS: ManualChapter[] = [
  {
    id: "buoyant-trauma",
    partNumber: "Part I",
    title: "Classification of Buoyant Trauma",
    subtitle: "Clinical Diagnosis of Closed-Cell Polyethylene Contusions & Pride Bruising",
    epigraph:
      "“Though the closed-cell shaft breaks neither collarbone nor rib, a crisp 135Hz thwack upon the waistcoat button may severely wound a peer's amour-propre.” — Dr. Julian Preece, M.D.",
    entries: [
      {
        code: "GRADE I",
        heading: "Superficial Waistcoat Contusion",
        severityOrSpec: "Zero Epidermal Damage · Mild Sartorial Shock",
        symptomsOrProtocol:
          "Produced by a direct aristocratic lunge to the third waistcoat button. Characterized by an audible hollow pop, startled blinking, and involuntary adjustment of the cravat.",
        remedy:
          "Apply one light brushing with a dry clothes-whisk, offer a reassuring nod from the seconds, and resume en garde within fifteen seconds.",
      },
      {
        code: "GRADE II",
        heading: "Acute Silk Stovepipe Collapse",
        severityOrSpec: "Severe Millinery Compression · Spectacle Displacement",
        symptomsOrProtocol:
          "Resulting from a downward High-Hat Concussion. The silk crown concertinas downward onto the ears, temporarily blinding the combatant and inducing muffled indignation.",
        remedy:
          "Escort the gentleman blindfolded to the sideline bench, extract the hat gently upward by the brim, and administer smelling salts of hartshorn.",
      },
      {
        code: "GRADE III",
        heading: "Earl Grey Deprivation Tremens",
        severityOrSpec: "Critical Onset at 4:05 PM Post Meridiem",
        symptomsOrProtocol:
          "Observed in stubborn duellists who ignore the four o'clock armistice bell. Manifests as wild over-swinging, irritable muttering about crumpets, and erratic footwork.",
        remedy:
          "Immediate intervention by the Armed Pastry-Guard with brass dinner-gongs, followed by two cups of bergamot-infused tea at 185°F.",
      },
      {
        code: "GRADE IV",
        heading: "Parabolic Ear-Tickle Vertigo",
        severityOrSpec: "Transient Aural Vibration · Sideburn Disarray",
        symptomsOrProtocol:
          "Caused when a whipped magenta riposte bows sixty degrees around the guard and grazes the tip of the ear or mutton-chop whiskers.",
        remedy:
          "Administer one dab of Dr. Preece's Mustard & Camphor Salve behind the earlobe and comb the whiskers symmetrical prior to the next salute.",
      },
    ],
  },
  {
    id: "tea-armistice",
    partNumber: "Part II",
    title: "The Official 4:00 PM Armistice Menu",
    subtitle: "Statutory Refreshment Tolerances & Armed Pastry-Guard Deployment",
    epigraph:
      "“Never again shall Hampshire witness the shattered porcelain of '85. At the fourth stroke of the clock, honour yields to bergamot.”",
    entries: [
      {
        code: "ITEM I",
        heading: "Bergamot-Scented Earl Grey Infusion",
        severityOrSpec: "Steep Time: 4 Minutes 15 Seconds · Silver Samovar",
        symptomsOrProtocol:
          "Brewed exclusively from loose-leaf Ceylon and Darjeeling black tea scented with cold-pressed Calabrian bergamot oil. Lapsang Souchong is strictly forbidden on the lawn.",
        remedy:
          "Served in bone-china cups with optional splash of Jersey cream; sugar tongs must be handled with bare or ungloved fingers only.",
      },
      {
        code: "ITEM II",
        heading: "Regulation Cucumber Sandwiches",
        severityOrSpec: "Crust Removal Tolerance: ±0.5 Millimetres",
        symptomsOrProtocol:
          "Thinly sliced hothouse ridge cucumber, salted and drained for twenty minutes, layered upon white Pullman loaf buttered with unsalted Devonshire cream butter.",
        remedy:
          "Cut diagonally into exact isosceles triangles; any sandwich retaining brown crust shall be confiscated by the presiding steward.",
      },
      {
        code: "ITEM III",
        heading: "Hot Buttered Crumpets & Seed-Cake",
        severityOrSpec: "Thermal Threshold: Minimum 145°F at Service",
        symptomsOrProtocol:
          "Kept beneath domed Sheffield plate warmers over methylated spirit-lamps so prolonged twilight bouts never result in congealed butter.",
        remedy:
          "Distributed strictly in order of seniority; combatants with dislodged hats receive priority access to the caraway seed-cake.",
      },
      {
        code: "ITEM IV",
        heading: "Brass Dinner-Gong Armistice Protocol",
        severityOrSpec: "Deployed at 3:59 PM Sharp · 24-Inch Burmese Gong",
        symptomsOrProtocol:
          "Two uniformed pastry-stewards advance between the combatants at one minute before the hour, sounding three resonant strikes to enforce immediate ceasefire.",
        remedy:
          "Combatants must ground their cylinders vertically upon the turf; continuing to thwack after the third gong incurs a Tier I solecism.",
      },
    ],
  },
  {
    id: "millinery-resuscitation",
    partNumber: "Part III",
    title: "Millinery Resuscitation & Hat Surgery",
    subtitle: "Emergency Field Restoration of Dented Stovepipes & Monocle Cords",
    epigraph:
      "“A peer may endure forty thwacks to the coat-tails, yet a creased silk hat demands the immediate attendance of a qualified hatter.”",
    entries: [
      {
        code: "PROC. A",
        heading: "Internal Crown Re-Blocking",
        severityOrSpec: "Tool: Expandable Boxwood Hat-Stretcher",
        symptomsOrProtocol:
          "When a vertical crown dent occurs without splitting the gossamer shell, insert the warm boxwood block and turn the brass screw two full revolutions.",
        remedy:
          "Allow three minutes for the shellac stiffener to set before returning the hat to the duelists' head at a dignified 5-degree rake.",
      },
      {
        code: "PROC. B",
        heading: "Velvet Pad Nap Smoothing",
        severityOrSpec: "Direction: Strictly Clockwise with the Grain",
        symptomsOrProtocol:
          "A glancing yellow cylinder strike raises unsightly static fuzz along the hatter's plush, dulling the mirror-like Victorian sheen.",
        remedy:
          "Warm a silk velvet pad over the tea-urn steam for ten seconds and stroke smoothly around the cylinder until the lustre returns.",
      },
      {
        code: "PROC. C",
        heading: "Monocle & Watch-Chain Untangling",
        severityOrSpec: "Duration: Under 45 Seconds Between Rounds",
        symptomsOrProtocol:
          "Vigorous parabolic parries frequently whip a gentleman's silk monocle cord around his cravat pin or watch-fob.",
        remedy:
          "Seconds must unhook the gallery-rim lens gently without tugging the waistcoat button; spare tortoiseshell frames are kept in Box 3.",
      },
    ],
  },
  {
    id: "windage-calisthenics",
    partNumber: "Part IV",
    title: "Pre-Bout Calisthenics, Windage & Turf Audit",
    subtitle: "Adjusting Flexural Parabolic Arcs for Coastal Gales & Morning Dew",
    epigraph:
      "“On a blustery Brighton pier, an uncalibrated cylinder will curve six inches leeward and thwack one's own second.”",
    entries: [
      {
        code: "DRILL 1",
        heading: "The Three-Minute Wrist & Cuff Limbering",
        severityOrSpec: "Mandatory Prior to Pacing Twelve Strides",
        symptomsOrProtocol:
          "Stiff starched shirt-cuffs restrict the wrist snap required for La Riposte Élastique and invite premature forearm fatigue.",
        remedy:
          "Execute twelve slow figure-eight flourishes in open air while verifying that cufflinks are securely fastened.",
      },
      {
        code: "DRILL 2",
        heading: "Beaufort Scale Windage Compensation",
        severityOrSpec: "Gales Above Force 4 Require Heavy Duty Mk. II",
        symptomsOrProtocol:
          "Because closed-cell polyethylene weighs mere ounces, crosswinds above 15 knots deflect straight lunges dramatically off-axis.",
        remedy:
          "Aim four inches into the windward quarter, or petition the umpire to substitute the denser Hampshire Heavy Duty edition.",
      },
      {
        code: "DRILL 3",
        heading: "Topiary & Hedge Acoustic Sweep",
        severityOrSpec: "Compliance with Article XIII (Ventriloquist Ban)",
        symptomsOrProtocol:
          "Before any garden bout, seconds must prod adjacent boxwood hedges with a walking stick to ensure no hired mimic is concealed within.",
        remedy:
          "If sneezing or wooden ratchets are detected in the foliage, halt the match and summon the local constable immediately.",
      },
    ],
  },
  {
    id: "apothecary-kit",
    partNumber: "Part V",
    title: "The Surgeon's Gladstone Kit & Formulary",
    subtitle: "Standard Medical & Acoustic Chest Carried by Accredited Field Surgeons",
    epigraph:
      "“Prepared for every contingency from a bruised dignity to a ruptured axial core.”",
    entries: [
      {
        code: "VIAL I",
        heading: "Preece's Mustard & Camphor Salve",
        severityOrSpec: "Stoneware Jar · External Application Only",
        symptomsOrProtocol:
          "Compounded from Wiltshire mustard flour, spirits of camphor, and sweet almond oil to warm chilled knuckles during winter campaigns.",
        remedy:
          "Rub briskly onto wrists and temples between rounds; keep well clear of the eyes and silk lapel facings.",
      },
      {
        code: "VIAL II",
        heading: "Aromatic Salts of Hartshorn",
        severityOrSpec: "Faceted Cut-Glass Decanter · Ground Stopper",
        symptomsOrProtocol:
          "Essential for reviving seconds or spectators who faint upon discovering a concealed oak cane or flintlock inside a ruptured foil.",
        remedy:
          "Wave twice beneath the nostrils at a distance of four inches while fanning the patient with a broadsheet.",
      },
      {
        code: "TOOL III",
        heading: "Sheffield Vernier Calipers & 135Hz Tuning Fork",
        severityOrSpec: "Solid Brass & Blued Steel · Velvet Case",
        symptomsOrProtocol:
          "Carried in the upper tray of the Gladstone bag to perform spot audits of external diameter (2.5 in.) and acoustic pitch.",
        remedy:
          "Strike the fork upon the heel of the boot and compare against the cylinder's hollow thwack prior to the handkerchief drop.",
      },
    ],
  },
];
