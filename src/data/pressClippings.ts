export interface PressAdvertisement {
  headline: string;
  subhead: string;
  copy: string;
  price: string;
}

export interface PressClipping {
  id: string;
  masthead: string;
  issueLine: string;
  date: string;
  price: string;
  headline: string;
  subheadline: string;
  dateline: string;
  leadColumn: string[];
  secondColumn: string[];
  letterToEditor: {
    title: string;
    salutation: string;
    body: string;
    signature: string;
    replyNote?: string;
  };
  advertisement: PressAdvertisement;
}

export const PRESS_CLIPPINGS: PressClipping[] = [
  {
    id: "ludgate-fog-special",
    masthead: "THE ILLUSTRATED POLYETHYLENE NEWS",
    issueLine: "Vol. II · No. 48 · Registered at the General Post Office as a Newspaper",
    date: "Saturday, November 10, 1888",
    price: "Price Two Pence",
    headline: "UNPRECEDENTED FREE-FOR-ALL AT LUDGATE CIRCUS",
    subheadline:
      "Ten Distinguished Aldermen & Barristers Engage in Anarchic Multi-Directional Flotation Melee Before St. Paul's Cathedral; Seven Stovepipe Hats Dislodged",
    dateline: "FLEET STREET, FRIDAY EVENING.—",
    leadColumn: [
      "Traffic along Ludgate Hill was brought to an abrupt and most dignified standstill yesterday afternoon when a dispute over municipal omnibus right-of-way escalated into a ten-gentleman polyethylene melee directly beneath the shadow of St. Paul's Cathedral.",
      "Eyewitnesses report that within ninety seconds of the initial glove-slap, bright cyan, magenta, and safety-orange cylinders were bowing in furious parabolic arcs across the wet cobblestones. A City of London constable, summoned to restore order, was promptly furnished with a spare lime-green cylinder by Alderman Crumpe and acquitted himself with notable vigour.",
    ],
    secondColumn: [
      "RECAPITULATION OF THE ST. SWITHIN'S FOG DEBACLE.—Our readers will recall a similar triumph of blind persistence during July's historic pea-souper fog on the Thames Embankment, wherein Captain Hawkes and Baronet Vance thrashed a cast-iron lamppost and a bronze pillar-box respectively for fifty-five minutes before shaking hands and praising each other's 'immovably stalwart guard.'",
      "At Ludgate Circus yesterday, casualties were confined to two trampled silk stovepipes and one overturned chestnut brazier. Honour was unanimously declared satisfied at 3:55 PM—just five minutes shy of the statutory Earl Grey armistice.",
    ],
    letterToEditor: {
      title: "CORRESPONDENCE: NEON POLYMERS IN HYDE PARK",
      salutation: "To the Editor of The Illustrated Polyethylene News,",
      body: "Sir,—Must the serene mist of Rotten Row at daybreak be visually assaulted by incandescent fuchsia and chartreuse flotation rods? Yesterday morning I mistook two battling viscounts for an escaped circus semaphore. Let the Society return to sober carriage-varnish hues immediately.",
      signature: "I remain, Sir, your obedient servant, DISGUSTED OF TUNBRIDGE WELLS.",
      replyNote:
        "ED. NOTE: Sir Percival Vance replies that high-luminosity pigments are mandated by the Admiralty to prevent dawn duellists from inadvertently thrashing passing milkmaids.",
    },
    advertisement: {
      headline: "DR. PREECE'S POST-THWACK MUSTARD & CAMPHOR SALVE",
      subhead: "As Supplied to the Hampshire & St. James's Chapters",
      copy: "Soothes waistcoat contusions, restores dignity after an overhead high-hat concussion, and banishes 4:05 PM tea-deprivation tremens within ten minutes.",
      price: "1s. 6d. per Stoneware Jar · Apothecaries' Hall, London",
    },
  },
  {
    id: "sterling-cane-extra",
    masthead: "THE PALL MALL GAZETTE & FLOTATION CHRONICLE",
    issueLine: "Extraordinary Evening Edition · Supreme Court of Chivalry Supplement",
    date: "Friday, July 20, 1888",
    price: "One Penny",
    headline: "INFAMOUS TREACHERY ON THE SURREY TURF!",
    subheadline:
      "Lord Julian Sterling's Yellow Cylinder Ruptures Mid-Thrust to Expose Thirty-Six Inches of Solid English Oak Heartwood; Pocket Watches Smashed in Horror",
    dateline: "GUILDFORD, SURREY, THURSDAY.—",
    leadColumn: [
      "A pall of unspeakable shame has descended upon the British peerage following yesterday's dawn encounter between Lord Julian Sterling and Baron Christopher Woodhouse. Upon the fourteenth exchange, Lord Sterling's regulation canary-yellow shaft split lengthwise, laying bare a weighted oak walking cane concealed within the axial core.",
      "Presiding seconds gasped aloud; Dr. Preece dropped his gold hunter watch upon the gravel path in sheer moral revulsion. Baron Woodhouse, though struck squarely upon the ribs, remained upright through sheer aristocratic breeding.",
    ],
    secondColumn: [
      "PUBLIC SAWING ORDERED.—By emergency decree of Lord Chancellor Thaddeus Prout, the offending cylinder was conveyed under armed guard to the steps of the Carlton Club and publicly sawed in twain with a crosscut timber saw at noon today.",
      "Lord Sterling has been struck from all club rolls, barred for life from recreational bathing pavilions, and is understood to have taken the evening boat-train for Baden-Baden under an assumed name.",
    ],
    letterToEditor: {
      title: "ON MANDATORY PRE-BOUT CALIPER AUDITS",
      salutation: "Sir,",
      body: "If a peer of the realm may stuff seasoned timber into a closed-cell extrusion, what next? Cast-iron pokers? Rolled copies of Hansard? Every second must henceforth carry a brass tuning fork and verify the full 135Hz hollow ring before dropping the handkerchief.",
      signature: "MAJOR STERLING-HAYES, Accredited Second (1st Class).",
    },
    advertisement: {
      headline: "LOCK & CO. REINFORCED STOVEPIPE HAT LINERS",
      subhead: "Woven Whalebone & Cork Crown Armour",
      copy: "Endures forty consecutive overhead polyethylene blows without crumpling onto the spectacles. Indispensable for windy lawn arbitrations.",
      price: "Ten Shillings · St. James's Street, S.W.",
    },
  },
  {
    id: "hampshire-muffin-riot",
    masthead: "THE HAMPSHIRE OBSERVER & COUNTY CRICKET COURIER",
    issueLine: "Vol. XIV · No. 312 · Published Every Saturday Morning at Winchester",
    date: "Saturday, October 17, 1885",
    price: "Three Halfpence",
    headline: "THE GREAT HIGHCLERE MUFFIN RIOT!",
    subheadline:
      "Twelve Peers Neglect the Four O'Clock Afternoon Tea Armistice During Protracted Twilight Melee; Forty Porcelain Saucers Shattered Over Stone-Cold Crumpets",
    dateline: "HIGHCLERE CASTLE, HAMPSHIRE.—",
    leadColumn: [
      "What began as an exemplary twelve-pace exhibition upon the south croquet lawn degenerated into scenes of unbridled culinary anarchy yesterday evening after combatants repeatedly ignored the chimes of the stable clock at four o'clock post meridiem.",
      "So absorbed were the twelve gentlemen in perfecting the curved parabolic riposte that another forty-five minutes elapsed before the bout was called. Repairing at last to the cedar tea marquee, the combatants discovered the buttered muffins congealed and the Earl Grey bitter beyond redemption.",
    ],
    secondColumn: [
      "FORMATION OF THE ARMED PASTRY-GUARD.—Words of sharp reproach were swiftly followed by flying bone-china saucers. Order was restored only when the butler sounded the luncheon gong and interposed a sideboard of seed-cake.",
      "The Grand Board of Adjudication has responded with utmost severity: henceforth, uniformed stewards armed with brass dinner-gongs shall physically separate stubborn duellists at 3:59 PM sharp.",
    ],
    letterToEditor: {
      title: "IN DEFENCE OF TWILIGHT CONTINUATIONS",
      salutation: "To the Editor,",
      body: "Sir,—When a gentleman has finally mastered the windage on a Hampshire lawn at dusk, it is cruel tyranny to halt proceedings for a cucumber sandwich. Let the tea-urn be kept over a spirit-lamp until honour is satisfied!",
      signature: "AN UNREPENTANT RIPOSTER, Basingstoke.",
      replyNote:
        "ED. NOTE: Article IV admits no spirit-lamp exceptions. Cold crumpets are the root of all continental anarchy.",
    },
    advertisement: {
      headline: "VULCAN WORKS MARINE OFFCUTS (BIRMINGHAM)",
      subhead: "Slightly Irregular Shore-A Extrusions",
      copy: "Cylinders failing the 135Hz acoustic audit by fewer than three vibrations per second. Ideal for nursery fencing, bathing instruction, or subduing unruly hedge-ventriloquists.",
      price: "2s. 9d. per Half-Dozen · Aston Road, Birmingham",
    },
  },
  {
    id: "prussian-espionage-dispatch",
    masthead: "THE BIRMINGHAM INDUSTRIAL MERCURY",
    issueLine: "Commercial & Admiralty Engineering Edition · Illustrated by Woodcut",
    date: "Wednesday, November 28, 1888",
    price: "Two Pence",
    headline: "PRUSSIAN MILITARY ATTACHÉ AUDITS VULCAN WORKS",
    subheadline:
      "Colonel von Hinden-Bismarck Inspects Closed-Cell Cooling Vats Through Monocle; Chancellor Bismarck Deems British Flotation Tactics 'Too Civilised for Hussars'",
    dateline: "ASTON ROAD, BIRMINGHAM, TUESDAY.—",
    leadColumn: [
      "Considerable diplomatic intrigue attended the arrival yesterday morning of Colonel Count von Hinden-Bismarck of the Imperial Prussian General Staff at the Vulcan Extruded Polymer Works, bearing personal letters of introduction from Berlin.",
      "Escorted by Master Armorer Sir Ebenezer Cross, the Colonel examined our twin 150-horsepower Watt steam extruders and tested a freshly calibrated cyan shaft with silver ear-trumpets in the 135Hz Acoustic Proving Chamber.",
    ],
    secondColumn: [
      "IMPERIAL VERDICT TELEGRAPHED TO WHITEHALL.—Though visibly impressed by the flexural recovery of our closed-cell cylinders against a Pomeranian lance, Colonel von Hinden-Bismarck confided over luncheon that Chancellor Bismarck fears non-lethal buoyant combat would soften the Prussian cavalry spirit.",
      "Meanwhile, Dover Customs officials report seizing three crates of inferior Belgian cork-stuffed counterfeits emitting a vulgar 80Hz thud.",
    ],
    letterToEditor: {
      title: "GUARD OUR BLOWING FORMULAE!",
      salutation: "Sir,",
      body: "It is well that the Prussians prefer cold steel, yet we must remain vigilant. Let not a single ounce of Birmingham blowing-agent cross the Channel, lest Parisian fencing masters abandon their leaky inflatable rubber foils for true British polyethylene!",
      signature: "VIGILANS, Fellow of the Guild of Extruded Armorers.",
    },
    advertisement: {
      headline: "CROSS & PRENTISS POCKET VERNIER CALIPERS",
      subhead: "Solid Sheffield Brass · Graduated to 1/64th Inch",
      copy: "Verify the statutory 2.5-inch external caliber and 0.75-inch hollow core upon any lawn in the Empire. Includes velvet-lined mahogany pocket case.",
      price: "14s. 6d. · Post Free via Great Western Railway",
    },
  },
];
