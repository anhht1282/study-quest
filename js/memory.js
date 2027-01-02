// 🏮 The village that remembers — pure rules (no DOM, no storage). A house's lantern shows how well its lesson is remembered; it is
// read from the lesson's review card (js/review.js), so every review anywhere in the game lights it. It never goes out again:
// a missed day only makes it softer, and one right answer at the door brings it back.
if (typeof window === "undefined") globalThis.window = globalThis;
window.MQ = window.MQ || {};
MQ.memory = (function () {
  const GAPS = [1, 3, 7, 14, 30, 60];                         // as in js/review.js (tested)
  const TOP = [0.55, 0.7, 0.82, 0.92, 1, 1], SOFT = 0.28;     // brightness just after an answer, by box; brightness when due

  /** rec: card record { box, due } or null. { v: brightness 0..1, state: "dark" | "soft" | "lit" | "long", days: until the next visit } */
  function lamp(rec, today) {
    if (!rec) return { v: 0, state: "dark", days: 0 };
    const box = Math.max(0, Math.min(GAPS.length - 1, rec.box || 0)), days = Math.max(0, rec.due - today);
    if (!days) return { v: SOFT, state: "soft", days: 0 };
    const left = Math.min(1, days / GAPS[box]);
    return { v: SOFT + 0.12 + (TOP[box] - SOFT - 0.12) * left, state: box >= 3 ? "long" : "lit", days: days };
  }

  /** which parts of a recall the learner's own words mention (English or Vietnamese); longer words are taken first ("bronchiole" is not "bronchi") */
  function found(text, parts) {
    let s = " " + String(text || "").toLowerCase().normalize("NFC") + " ";
    const words = [];
    parts.forEach(function (p, i) { p.slice(1).forEach(function (w) { words.push([w.toLowerCase().normalize("NFC"), i]); }); });
    words.sort(function (a, b) { return b[0].length - a[0].length; });
    const out = parts.map(function () { return false; });
    words.forEach(function (w) { if (s.indexOf(w[0]) >= 0) { out[w[1]] = true; s = s.split(w[0]).join("|"); } });
    return out;
  }

  /** the riddle of a lesson: null (not told yet), "wait" (told today: the answer comes tomorrow), "ready", "done" */
  function riddle(v, sec, today) {
    const day = v && v.riddle[sec];
    if (!day) return null;
    return v.told[sec] ? "done" : today > day ? "ready" : "wait";
  }

  const COAT = { bear: "#b07a52", bunny: "#f49ac1", panda: "#5ccfb0", cat: "#f5d547", penguin: "#5aa9e6", fox: "#f28c38", dino: "#5ccfb0", robot: "#8f9bab" };
  /** the friend at door i of a unit: never the learner's own animal; the same one in the village and in the lesson */
  function friend(mine, unit, i) {
    const others = Object.keys(COAT).filter(function (a) { return a !== mine; }), animal = others[(i + unit) % others.length];
    return { animal: animal, color: COAT[animal] };
  }

  // 🎁 presents of a house, known beforehand and never taken away: 1 lanterns lit, 2 riddle answered, 4 friend taught, 8 remembered for long
  const GIFTS = [1, 2, 4, 8];
  function gifts(state, v, sec) {
    return ((v.gift[sec] || 0) & 15) | (state !== "dark" ? 1 : 0) | (v.told[sec] ? 2 : 0) | (v.taught[sec] ? 4 : 0) | (state === "long" ? 8 : 0);
  }
  const count = function (bits) { return GIFTS.filter(function (b) { return bits & b; }).length; };
  /** the dragon egg of a village with n houses: hatches at half of the presents; with all of them there is a feast */
  function pet(have, n) { const all = n * GIFTS.length, hatch = all / 2; return { have: have, all: all, hatch: hatch, state: have >= all ? "feast" : have >= hatch ? "dragon" : "egg" }; }
  const petName = function (x) { return typeof x === "string" ? x.replace(/\s+/g, " ").trim().slice(0, 14) : ""; };

  const blank = function () { return { guess: {}, riddle: {}, told: {}, taught: {}, gift: {}, pet: {} }; };
  /** saved or imported data: small numbers under lesson numbers, nothing else */
  function clean(src) {
    const out = blank();
    if (!src || typeof src !== "object") return out;
    if (typeof src.pet === "string") { if (petName(src.pet)) out.pet[1] = petName(src.pet); }            // the first version had one dragon only
    else if (src.pet && typeof src.pet === "object") Object.keys(src.pet).forEach(function (u) { const n = petName(src.pet[u]); if (/^\d{1,2}$/.test(u) && n) out.pet[u] = n; });
    Object.keys(out).forEach(function (k) {
      if (k === "pet") return;
      const m = src[k];
      if (!m || typeof m !== "object" || Array.isArray(m)) return;
      Object.keys(m).slice(0, 200).forEach(function (s) { const n = Number(m[s]); if (/^\d{1,2}\.\d{1,2}$/.test(s) && Number.isInteger(n) && n >= 0) out[k][s] = n; });
    });
    return out;
  }
  return { lamp: lamp, found: found, riddle: riddle, friend: friend, gifts: gifts, count: count, pet: pet, petName: petName, GIFTS: GIFTS, clean: clean, blank: blank, GAPS: GAPS };
})();
if (typeof module !== "undefined") module.exports = MQ.memory;
