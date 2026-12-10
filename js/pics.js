// 🖼️ Extra pictures of a lesson, kept apart from the lesson text so any book can have them.
// data/book<key>/pics/unitNN.js pushes records into window.GAME_PICS:
//   { book, unit, sec, at, name, cap: { en, vi }, svg, photos?: [{ src, w, h, by, lic, licUrl, page }] }
// attach() adds each one to the end of its section's figures (shown after key idea `at`), so the lesson page,
// the step-by-step view and the mind-map boards show it like any other figure. English caption goes into
// the unit's translation overlay; Vietnamese is the helping line. Written with tools/pictool.js.
window.MQ = window.MQ || {};
MQ.pics = (function () {
  /**
   * Adds the pictures of this book to their sections. Returns how many were added.
   * @param {Array<object>|null} units
   * @param {Array<object>|null} pics
   * @param {Array<object>|null} trList window.GAME_TR (one overlay per unit); it gets the English captions
   * @param {string} book the open book's key ("7", "8", "s7", "e8")
   * @returns {number}
   */
  function attach(units, pics, trList, book) {
    if (!units || !pics || !pics.length) return 0;
    let count = 0;
    pics.forEach(function (p) {
      if (!p || String(p.book) !== String(book) || p.done) return;
      const u = units.find(function (x) { return Number(x.id) === Number(p.unit); });
      const sec = u && (u.sections || []).find(function (s) { return s.id === p.sec; });
      if (!sec || !p.cap || !p.svg) return;
      const old = (sec.figures || []).map(function (f) { return f.caption; });
      const fig = { svg: p.svg, caption: p.cap.vi || p.cap.en, pic: p.name };
      const last = (sec.learn || []).length - 1;
      if (Number.isInteger(p.at) && p.at >= 0 && p.at <= last) fig.at = p.at;
      if (p.photos && p.photos.length) fig.photos = p.photos;
      sec.figures = (sec.figures || []).concat([fig]);
      if (trList) {
        let o = trList.find(function (x) { return x.unit === Number(u.id); });
        if (!o) { o = { unit: Number(u.id), en: {} }; trList.push(o); }
        o.en = o.en || {};
        const path = "s." + sec.id + ".figcap";
        const en = Array.isArray(o.en[path]) && o.en[path].length === old.length ? o.en[path] : old;
        o.en[path] = en.concat([p.cap.en || p.cap.vi]);
      }
      p.done = true;      // a second call (tests, hot reload) must not add it again
      count += 1;
    });
    return count;
  }

  return { attach: attach };
})();
if (typeof module !== "undefined") module.exports = MQ.pics;
