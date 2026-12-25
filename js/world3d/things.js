// 🫁 The real object that stands for a unit on the map: one file per book in things/, loaded when the book is shown.
const load = { "7": () => import("./things/m7.js"), "8": () => import("./things/m8.js"), s7: () => import("./things/s7.js"), s8: () => import("./things/s8.js"), e8: () => import("./things/e8.js") };
/** -> { g, tick(t)?, y? } or null when the unit has none. u: the light of the scene */
export async function thing(book, unit, u) { if (!load[book]) return null; const f = (await load[book]()).T[unit]; return f ? f(u) : null; }
export { fit } from "./things/kit.js";
