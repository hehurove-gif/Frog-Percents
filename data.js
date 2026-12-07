// ====== DATOS ======
// Para añadir datos reales: PERCENTS[escenario][oponente] = { setupId: [min, max, optimizado?] }
const DEMO = true; // pon false cuando uses datos reales

const SKINS = [
  { name: "Default", accent: "#2f63c4", alt: "#f4e46a" },
  { name: "Rojo",    accent: "#c9302c", alt: "#f3d56b" },
  { name: "Rosa",    accent: "#ff6fa8", alt: "#ffd0e0" },
  { name: "Naranja", accent: "#f08a1a", alt: "#ffd95a" },
  { name: "Morado",  accent: "#8a58b8", alt: "#86a95a" },
  { name: "Verde",   accent: "#4f9040", alt: "#f0c92a" },
  { name: "Gris",    accent: "#8a8a8a", alt: "#e0c0a8" },
  { name: "Oscuro",  accent: "#6a3fa0", alt: "#8a8a8a" },
];

const STAGES = ["Battlefield", "Small Battlefield", "Final Destination",
  "Pokémon Stadium 2", "Smashville", "Town and City", "Kalos Pokémon League"];

// Setups de Greninja (ejemplos; reemplaza por los reales)
const SETUPS = [
  { id: "setup1", label: "Setup 1 (ejemplo)" },
  { id: "setup2", label: "Setup 2 (ejemplo)" },
];

// Roster parcial: añade el resto de personajes
const ROSTER = ["Mario","Donkey Kong","Link","Samus","Yoshi","Kirby","Fox","Pikachu",
  "Captain Falcon","Ness","Bayonetta","Cloud","Joker","Sora","Greninja"];

const PERCENTS = {}; // vacío = se generan valores de ejemplo si DEMO = true
