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
    acousticProfile: "Crisp, resonant hollow thwack (135 Hz)",
  },
  {
    modelName: "The Hampshire Heavy Duty",
    designation: "Extended-Span Field Edition",
    colorway: "Tangerine Orange & Royal Violet",
    description: "Engineered specifically for blustery country house lawns and prolonged multi-round twilight engagements against stubborn adversaries.",
    acousticProfile: "Deep, authoritative thud (110 Hz)",
  },
  {
    modelName: "The Regent Tonalist",
    designation: "Nocturnal Westminster Edition",
    colorway: "Matte Charcoal & Primrose Yellow",
    description: "Treated with a matte light-absorbing polymer skin designed for evening gaslight duels on wet London bridges.",
    acousticProfile: "Muffled, damp acoustic dampening for urban discretion",
  },
  {
    modelName: "The Ambassador Gold-Trim",
    designation: "Grand Exhibition Championship Foil",
    colorway: "Crimson Red with 24k Gold Leaf Trim",
    description: "Reserved exclusively for inter-club championship matches and state visits by foreign military attachés. Unmistakable prestige.",
    acousticProfile: "Brilliant aristocratic chime and deep resonance",
  },
];
