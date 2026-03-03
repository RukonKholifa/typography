import { Preset, FontData } from './types';

export const FONTS: FontData[] = [
  // DISPLAY / IMPACT
  { id: 'bebas', name: 'Bebas Neue', cssFamily: "'Bebas Neue', sans-serif", type: 'DISPLAY', weights: [400] },
  { id: 'anton', name: 'Anton', cssFamily: "'Anton', sans-serif", type: 'DISPLAY', weights: [400] },
  { id: 'russo', name: 'Russo One', cssFamily: "'Russo One', sans-serif", type: 'DISPLAY', weights: [400] },
  { id: 'blackhan', name: 'Black Han Sans', cssFamily: "'Black Han Sans', sans-serif", type: 'DISPLAY', weights: [400] },
  { id: 'oswald', name: 'Oswald', cssFamily: "'Oswald', sans-serif", type: 'DISPLAY', weights: [200, 300, 400, 500, 600, 700] },
  { id: 'barlow', name: 'Barlow Condensed', cssFamily: "'Barlow Condensed', sans-serif", type: 'DISPLAY', weights: [300, 400, 500, 600, 700, 800] },
  
  // MODERN SANS
  { id: 'montserrat', name: 'Montserrat', cssFamily: "'Montserrat', sans-serif", type: 'SANS', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { id: 'inter', name: 'Inter', cssFamily: "'Inter', sans-serif", type: 'SANS', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },
  { id: 'figtree', name: 'Figtree', cssFamily: "'Figtree', sans-serif", type: 'SANS', weights: [300, 400, 500, 600, 700, 800, 900] },
  { id: 'dmsans', name: 'DM Sans', cssFamily: "'DM Sans', sans-serif", type: 'SANS', weights: [300, 400, 500, 600, 700, 800, 900] },
  { id: 'poppins', name: 'Poppins', cssFamily: "'Poppins', sans-serif", type: 'SANS', weights: [300, 400, 500, 600, 700, 800] },
  { id: 'syne', name: 'Syne', cssFamily: "'Syne', sans-serif", type: 'SANS', weights: [400, 500, 600, 700, 800] },
  { id: 'space', name: 'Space Grotesk', cssFamily: "'Space Grotesk', sans-serif", type: 'SANS', weights: [300, 400, 500, 600, 700] },
  { id: 'raleway', name: 'Raleway', cssFamily: "'Raleway', sans-serif", type: 'SANS', weights: [100, 200, 300, 400, 500, 600, 700, 800, 900] },

  // TECH / FUTURISTIC
  { id: 'orbitron', name: 'Orbitron', cssFamily: "'Orbitron', sans-serif", type: 'TECH', weights: [400, 500, 600, 700, 800, 900] },
  { id: 'chakra', name: 'Chakra Petch', cssFamily: "'Chakra Petch', sans-serif", type: 'TECH', weights: [300, 400, 500, 600, 700] },
  { id: 'jetbrains', name: 'JetBrains Mono', cssFamily: "'JetBrains Mono', monospace", type: 'MONO', weights: [100, 200, 300, 400, 500, 600, 700, 800] },

  // SERIF / ELEGANT
  { id: 'cinzel', name: 'Cinzel', cssFamily: "'Cinzel', serif", type: 'SERIF', weights: [400, 500, 600, 700] },
  { id: 'playfair', name: 'Playfair Display', cssFamily: "'Playfair Display', serif", type: 'SERIF', weights: [400, 500, 600, 700, 800, 900] }
];

export const PRESETS: Preset[] = [
  {
    name: "MKBHD",
    category: "MODERN",
    bigFont: "Bebas Neue",
    bigText: "VIDEO EDITING",
    bigWeight: 400,
    layers: [
      { text: 'VIDEO EDITING', fontFamily: "'Bebas Neue', sans-serif", fontSize: 120, fontWeight: 400, tracking: -2, leading: 0.95, x: 0, y: -20, opacity: 1, stroke: false },
      { text: 'INSPIRATION', fontFamily: "'Inter', sans-serif", fontSize: 28, fontWeight: 300, tracking: 4, leading: 1, x: 0, y: 60, opacity: 0.6, stroke: false, isSmall: true }
    ]
  },
  {
    name: "MRBEAST",
    category: "BOLD",
    bigFont: "Anton",
    bigText: "GO CRAZY",
    bigWeight: 400,
    layers: [
      { text: 'GO CRAZY', fontFamily: "'Anton', sans-serif", fontSize: 140, fontWeight: 400, tracking: 0, leading: 0.9, x: 0, y: -30, opacity: 1, stroke: false },
      { text: 'RIGHT NOW', fontFamily: "'Anton', sans-serif", fontSize: 40, fontWeight: 400, tracking: 2, leading: 1, x: 0, y: 80, opacity: 1, stroke: false, isSmall: true }
    ]
  },
  {
    name: "CINEMATIC",
    category: "EDITORIAL",
    bigFont: "Playfair Display",
    bigText: "The Unknown",
    bigWeight: 700,
    layers: [
      { text: 'The Unknown', fontFamily: "'Playfair Display', serif", fontSize: 90, fontWeight: 700, tracking: 2, leading: 1.2, x: 0, y: -20, opacity: 1, stroke: false },
      { text: 'A SHORT FILM', fontFamily: "'Inter', sans-serif", fontSize: 20, fontWeight: 300, tracking: 10, leading: 1, x: 0, y: 60, opacity: 0.5, stroke: false, isSmall: true }
    ]
  },
  {
    name: "MINIMAL TECH",
    category: "MINIMAL",
    bigFont: "Inter",
    bigText: "SYSTEM",
    bigWeight: 900,
    layers: [
      { text: 'SYSTEM', fontFamily: "'Inter', sans-serif", fontSize: 100, fontWeight: 900, tracking: -4, leading: 1, x: 0, y: -20, opacity: 1, stroke: false },
      { text: 'V2.0 INITIALIZED', fontFamily: "'JetBrains Mono', monospace", fontSize: 16, fontWeight: 400, tracking: 4, leading: 1, x: 0, y: 60, opacity: 0.4, stroke: false, isSmall: true }
    ]
  }
];
