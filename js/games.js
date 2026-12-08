// js/games.js
export const GAME_PRESETS = {
  wuwa_char: {
    name: "Wuthering Waves — Personaje",
    type: "char",
    currencyName: "Astritas",
    costPerPull: 160,
    hardPity: 80,
    baseRate: 0.008,
    softPityStart: 66,
    softPityIncrement: 0.066,
    winRate: 0.5, // 50/50
    minOwned: -1, // -1 = No lo tienes, 0 = S0, ..., 6 = S6
    maxRank: 6,
    rankLabels: ["S0 (Base)", "S1", "S2", "S3", "S4", "S5", "S6 (Max)"]
  },
  wuwa_weap: {
    name: "Wuthering Waves — Arma",
    type: "weapon",
    currencyName: "Astritas",
    costPerPull: 160,
    hardPity: 80,
    baseRate: 0.008,
    softPityStart: 66,
    softPityIncrement: 0.066,
    winRate: 1.0, // 100% asegurada
    minOwned: 0,  // 0 = No la tienes, 1 = R1, ..., 5 = R5
    maxRank: 5,
    rankLabels: ["", "R1 (Base)", "R2", "R3", "R4", "R5 (Max)"]
  },
  zzz_char: {
    name: "Zenless Zone Zero — Agente",
    type: "char",
    currencyName: "Policromos",
    costPerPull: 160,
    hardPity: 90,
    baseRate: 0.006,
    softPityStart: 74,
    softPityIncrement: 0.06,
    winRate: 0.5,
    minOwned: -1,
    maxRank: 6,
    rankLabels: ["M0 (Base)", "M1", "M2", "M3", "M4", "M5", "M6 (Max)"]
  },
  zzz_weap: {
    name: "Zenless Zone Zero — Amplificador (Arma)",
    type: "weapon",
    currencyName: "Policromos",
    costPerPull: 160,
    hardPity: 80,
    baseRate: 0.01,
    softPityStart: 65,
    softPityIncrement: 0.06,
    winRate: 0.75, // 75/25
    minOwned: 0,
    maxRank: 5,
    rankLabels: ["", "W1 (Base)", "W2", "W3", "W4", "W5 (Max)"]
  },
  hsr_char: {
    name: "Honkai: Star Rail — Personaje",
    type: "char",
    currencyName: "Jades Estelares",
    costPerPull: 160,
    hardPity: 90,
    baseRate: 0.006,
    softPityStart: 74,
    softPityIncrement: 0.06,
    winRate: 0.5,
    minOwned: -1,
    maxRank: 6,
    rankLabels: ["E0 (Base)", "E1", "E2", "E3", "E4", "E5", "E6 (Max)"]
  },
  hsr_weap: {
    name: "Honkai: Star Rail — Cono de Luz (Arma)",
    type: "weapon",
    currencyName: "Jades Estelares",
    costPerPull: 160,
    hardPity: 80,
    baseRate: 0.008,
    softPityStart: 66,
    softPityIncrement: 0.06,
    winRate: 0.75, // 75/25
    minOwned: 0,
    maxRank: 5,
    rankLabels: ["", "S1 (Base)", "S2", "S3", "S4", "S5 (Max)"]
  },
  genshin_char: {
    name: "Genshin Impact — Personaje",
    type: "char",
    currencyName: "Protogemas",
    costPerPull: 160,
    hardPity: 90,
    baseRate: 0.006,
    softPityStart: 74,
    softPityIncrement: 0.06,
    winRate: 0.5,
    minOwned: -1,
    maxRank: 6,
    rankLabels: ["C0 (Base)", "C1", "C2", "C3", "C4", "C5", "C6 (Max)"]
  },
  genshin_weap: {
    name: "Genshin Impact — Arma (1 Punto Destino)",
    type: "weapon",
    currencyName: "Protogemas",
    costPerPull: 160,
    hardPity: 80,
    baseRate: 0.007,
    softPityStart: 63,
    softPityIncrement: 0.07,
    winRate: 0.375, // 37.5% de sacar el arma elegida sin Punto de Destino
    minOwned: 0,
    maxRank: 5,
    rankLabels: ["", "R1 (Base)", "R2", "R3", "R4", "R5 (Max)"]
  }
};
