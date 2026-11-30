// 🔑 Key-term cards added for Progression Test 2026 Paper 2 (prog2026-p2a.js, prog2026-p2b.js).
// Format: EXAM_GUIDE.md ("Key terms"). A card must not contain the typed answer of a part it appears in (tested):
// the mitochondria card shows up in 2Q1, whose typed answers are the other parts of a plant cell, so it names none of them.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };

  // One mitochondrion, enlarged: an oval with a folded inner layer
  const SVG_MITO = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 110' stroke='currentColor' fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>" +
    "<ellipse cx='110' cy='50' rx='86' ry='36' fill='currentColor' fill-opacity='0.15'/>" +
    "<ellipse cx='110' cy='50' rx='76' ry='27'/>" +
    "<path d='M40,50 Q46,30 52,50 Q58,70 64,50 Q70,30 76,50 Q82,70 88,50 Q94,30 100,50 Q106,70 112,50 Q118,30 124,50 Q130,70 136,50 Q142,30 148,50 Q154,70 160,50 Q166,30 172,50 Q176,62 180,50' stroke-width='1.2'/>" +
    "<text x='110' y='104' fill='currentColor' stroke='none' font-size='12' text-anchor='middle'>mitochondrion (ti thể)</text></svg>";

  window.GAME_TERMS.push({ id: "mitochondria", book: "s7", term: T("ti thể", "mitochondria"),
    match: ["mitochondria", "mitochondrion", "ti thể"],
    what: T("Ti thể là những cấu trúc rất nhỏ nằm trong tế bào chất. Cả tế bào của cây và tế bào của động vật đều có ti thể.",
      "Mitochondria (one is a mitochondrion) are tiny structures in the cytoplasm. Both plant and animal cells have them."),
    use: T("Ti thể là nơi giải phóng năng lượng từ thức ăn (hô hấp), để tế bào có năng lượng sống và hoạt động.",
      "Mitochondria are where energy is released from food (respiration), so the cell has energy to live and work."),
    eg: T("Trên hình vẽ trong đề, ti thể thường là những chấm nhỏ tô đậm, hay hạt nhỏ có nếp gấp bên trong. Tế bào cơ cần nhiều năng lượng nên có rất nhiều ti thể.",
      "In exam diagrams mitochondria are often small dark dots, or tiny bodies with a folded inside. Muscle cells need a lot of energy, so they have very many."),
    links: [L(1, "1.1", 5)],
    svg: SVG_MITO, cap: T("Một ti thể vẽ phóng to: lớp bên trong gấp nếp", "One mitochondrion, enlarged: its inner layer is folded") });
})();
