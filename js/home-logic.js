// 🏠 What the home screens show, worked out from saved answers and data/outline.js (no DOM, no book data):
// the progress of every book, the lesson to go on with, and the picture of each unit and lesson.
window.MQ = window.MQ || {};

MQ.home = (function () {
  const LESSON_DONE = 0.7;              // same as two stars in MQ.state.starsFor

  // One picture per unit, chosen from the 3D films (img/film/<id>.jpg); index 0 is the cover of the book.
  const PICS = {
    "7": ["numberline", "numberline", "balance", "placevalue", "roundzoom", "m7-5-2", "m7-6-2", "m7-7-3", "reflectgrid",
      "matchsticks", "m7-10-2", "m7-11-3", "paintmix", "m7-13-1", "m7-14-4", "m7-15-3", "m7-16-3"],
    "8": ["m8-8-2", "m8-1-1", "m8-2-5", "placevalue", "roundzoom", "m8-5-2", "m7-6-2", "m8-7-5", "m8-8-2",
      "machine", "m8-10-1", "m8-11-3", "paintmix", "m8-13-1", "m8-14-1", "m8-15-1", "m8-16-2"],
    "s7": ["s7-cell-1-1", "s7-cell-1-1", "particles", "lab-candle", "s7-4-3", "s7-5-1", "plates", "s7-microbes-7-1", "titration", "circuit"],
    "s8": ["s8-6-5", "s8-1-1", "s8-2-2", "s8-3-1", "s8-desert-4-1", "s8-5-4", "lab-prism", "s8-7-2", "lab-metalacid", "s8-9-2"],
    "e8": ["e8-4-3", "e8-1-1", "e8-2-4", "e8-3-3", "e8-4-3", "e8-5-6", "e8-6-6", "e8-7-1", "e8-8-5", "e8-9-4"]
  };
  const url = function (id) { return "img/film/" + id + ".jpg"; };
  const coverPic = function (b) { return url(PICS[b][0]); };
  const unitPic = function (b, u) { return url(PICS[b][u] || PICS[b][0]); };
  /** the lesson's own film picture, or the picture of its unit */
  function lessonPic(b, u, sec) {
    const f = (MQ.FILM_LIST || []).find(function (x) { return x.b === b && x.s === String(sec); });
    return f ? url(f.id) : unitPic(b, u);
  }

  /** share of a lesson's questions solved; the same rule as MQ.state.sectionMastery */
  function mastery(unit, lesson, answers) {
    let total = 0, got = 0;
    (lesson.q ? lesson.q.split(" ") : []).forEach(function (id) {
      const hard = id.slice(-1) === "*", bare = hard ? id.slice(0, -1) : id, w = hard ? 2 : 1;
      const a = answers["u" + unit.id + ":" + (bare.charAt(0) === "=" ? bare.slice(1) : lesson.id + "-" + bare)];
      total += w;
      if (a && a.correct) got += a.hints > 0 ? w * 0.75 : w;
    });
    return total ? got / total : 0;
  }

  function lastAnswer(units, answers) {
    let best = null;
    Object.keys(answers).forEach(function (k) {
      const a = answers[k], at = Number(a && a.last) || 0;
      if (!at || (best && at <= best.at)) return;
      const m = /^u(\d+):(\d+\.\d+)-/.exec(k);
      if (m && find(units, Number(m[1]), m[2])) best = { u: Number(m[1]), s: m[2], at: at };
    });
    return best;
  }
  function find(units, u, s) {
    const unit = units.find(function (x) { return x.id === u; });
    const lesson = unit && unit.lessons.find(function (x) { return x.id === s; });
    return lesson ? { unit: unit, lesson: lesson } : null;
  }

  /**
   * One book: { started, at, lessons, done, pct 0..1, units: { id: { pct, done, lessons } }, next: { unit, lesson } | null }.
   * next = the lesson last opened or answered while it is not done, else the first lesson after it that is not done
   * (going round to the start of the book); null when every lesson is done.
   */
  function book(units, save) {
    const s = save && typeof save === "object" ? save : {};
    const answers = s.answers && typeof s.answers === "object" ? s.answers : {};
    const flat = [], per = {};
    let sum = 0, done = 0;
    units.forEach(function (u) {
      const p = per[u.id] = { pct: 0, done: 0, lessons: u.lessons.length };
      u.lessons.forEach(function (l) {
        const m = mastery(u, l, answers);
        p.pct += m / u.lessons.length;
        if (m >= LESSON_DONE) { p.done += 1; done += 1; }
        sum += m;
        flat.push({ unit: u, lesson: l, m: m });
      });
    });
    const opened = s.last && find(units, Number(s.last.u), String(s.last.s)) ? { u: Number(s.last.u), s: String(s.last.s), at: Number(s.last.at) || 0 } : null;
    const answered = lastAnswer(units, answers);
    const last = opened && answered ? (opened.at >= answered.at ? opened : answered) : opened || answered;
    const from = last ? flat.findIndex(function (x) { return x.unit.id === last.u && x.lesson.id === last.s; }) : 0;
    let next = null;
    for (let i = 0; i < flat.length && !next; i++) {
      const x = flat[(from + i) % flat.length];
      if (x.m < LESSON_DONE) next = { unit: x.unit, lesson: x.lesson };
    }
    return { started: !!last || sum > 0, at: last ? last.at : 0, lessons: flat.length, done: done, pct: flat.length ? sum / flat.length : 0, units: per, next: next };
  }

  function saved(b) {
    try { return JSON.parse(localStorage.getItem("mathquest" + b + ".v1") || "null"); } catch (e) { return null; }
  }
  /** every book, read from storage: { "7": book(), … } */
  function all() {
    const out = {}, O = window.GAME_OUTLINE || {};
    Object.keys(MQ.BOOKS).forEach(function (b) { out[b] = book(O[b] || [], b === MQ.book && MQ.state ? MQ.state.get() : saved(b)); });
    return out;
  }
  /** the book worked on last that still has a lesson to do, or null for a new learner */
  function current(books) {
    return Object.keys(books).filter(function (b) { return books[b].started && books[b].next; })
      .sort(function (a, b) { return books[b].at - books[a].at; })[0] || null;
  }

  /** the outline entry of one lesson */
  function lessonOf(b, u, s) { const x = find((window.GAME_OUTLINE || {})[b] || [], u, s); return x && x.lesson; }

  return { lessonOf: lessonOf, PICS: PICS, coverPic: coverPic, unitPic: unitPic, lessonPic: lessonPic, mastery: mastery, book: book, all: all, current: current, LESSON_DONE: LESSON_DONE };
})();
