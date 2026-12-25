// 🎨 The landscape of each book's island: ground, trees and coast line (js/world3d/nature.js).
const THEME = {
  "7": { seed: 0, woods: 1, conifers: 0, tone: {}, leaves: null },                                                                  // summer meadows
  "8": { seed: 2, woods: 1.1, conifers: 0, tone: { grass: 0x9a8f45, grassDark: 0x6f6a30, dry: 0xb58a45, sand: 0xe2c393 }, leaves: ["#d9822b", "#c25428", "#dfa23a", "#a8482c", "#98983e"] },   // autumn
  "s7": { seed: 4, woods: 1.15, conifers: -0.2, tone: { grass: 0x4f8f3a, grassDark: 0x2c6128, dry: 0x6c9a48 }, leaves: null },      // green forest
  "s8": { seed: 1, woods: 1.15, conifers: 0.16, tone: { grass: 0x6d9150, grassDark: 0x44693f, dry: 0x8f9a68, snow: 1.6 }, leaves: null },   // snowy mountains
  "e8": { seed: 5, woods: 1, conifers: -0.1, tone: { grass: 0x86a653, grassDark: 0x5d8040, dry: 0xb3b46e }, leaves: ["#f0a9c4", "#f6cbd9", "#e58db0", "#a9c26c"] }   // spring blossom
};
export const theme = (book) => THEME[book] || THEME["7"];

/** the five islands of the first screen: place in the sea, mountain, and the things that stand on them [unit, dx, dz, height] */
export const ISLANDS = {
  "7": { x: -13.5, z: 4.5, back: 3.6, peak: 2.6, things: [[1, -1.2, 2.2, 3.4], [2, 2.6, 0.6, 2.8]] },
  "8": { x: 13.5, z: -5.5, back: -0.9, peak: 5, things: [[8, -1.4, 2.4, 2.8], [9, 2.2, 2.4, 3]] },
  "s7": { x: -5.5, z: -13, back: -2, peak: 3.2, things: [[1, 2.4, 2.2, 3], [6, -2, 1.2, 2.6]] },
  "s8": { x: 15, z: 10.5, back: -0.4, peak: 6, things: [[6, -1.6, 2.2, 3], [5, 1.8, 2.8, 2.6]] },
  "e8": { x: 1.5, z: 14.5, back: 2.6, peak: 2, things: [[1, 2.2, 1.2, 2.6], [4, -1.8, 2, 2.8]] }
};
