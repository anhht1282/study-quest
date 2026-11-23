// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 1 (2025) – pt8-2025-p1-*.js.
// Shared cards live in glossary-math.js, glossary-math-b.js and the other glossary-pt8-*.js files; this file only adds
// the words that paper needs and those files do not card. Ids start with "p25a-".
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' font-family='sans-serif' font-size='14'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'" + (more || "") + ">" + s + "</text>";
  };
  const FILL = " fill='currentColor' fill-opacity='0.25'";
  const card = function (id, term, match, what, use, eg, links, pic, cap) {
    return { id: id, book: "8", term: term, match: match, what: what, use: use, eg: eg, links: links, svg: pic, cap: cap };
  };
  const box = function (x, label, w) {
    return "<rect x='" + x + "' y='30' width='" + (w || 56) + "' height='34' rx='4'/>" + tx(x + (w || 56) / 2, 52, label);
  };
  const arr = function (x1, x2) { return "<path d='M" + x1 + " 47 H" + x2 + " M" + (x2 - 6) + " 43 L" + x2 + " 47 L" + (x2 - 6) + " 51'/>"; };

  window.GAME_TERMS.push(
    card("p25a-terminating", T("số thập phân hữu hạn", "terminating decimal"), ["terminating decimal", "số thập phân hữu hạn"],
      T("Số thập phân có chỗ kết thúc: phép chia tử cho mẫu dừng lại, không lặp mãi.", "A decimal that comes to an end: dividing the top by the bottom stops instead of repeating for ever."),
      T("Giúp phân biệt với số thập phân vô hạn tuần hoàn; nhìn mẫu số tối giản là đoán được.", "Tells it apart from a recurring decimal; the denominator of the simplified fraction tells you which."),
      T("3/8 = 0.375 dừng lại; còn 2/3 = 0.666… thì lặp mãi.", "3/8 = 0.375 stops; but 2/3 = 0.666… repeats for ever."), [L(7, 1, 1), L(7, 1, 3)],
      svg(80, tx(80, 35, "3 ÷ 8 = 0.375") + tx(80, 60, "STOP ✓", " font-size='12'") + tx(240, 35, "2 ÷ 3 = 0.666…") + tx(240, 60, "repeats", " font-size='12'")),
      T("Trái: dừng lại (hữu hạn). Phải: lặp mãi (tuần hoàn)", "Left: it stops (terminating). Right: it repeats (recurring)"))
  );
})();
