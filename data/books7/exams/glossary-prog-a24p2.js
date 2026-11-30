// 🔑 Key-term cards added for the Progression Test 2024, Paper 2 (prog2024-p2a.js / prog2024-p2b.js).
// Format: EXAM_GUIDE.md ("Key terms"). A card must not contain the typed answer of a part it appears in (tested).
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };

  // Two clear solutions are poured together; the mixture turns cloudy and a solid settles at the bottom.
  const SVG_PRECIP = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 120' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" +
    "<path d='M20 20 V80 Q20 92 32 92 Q44 92 44 80 V20'/><path d='M21 50 H43 V80 Q43 91 32 91 Q21 91 21 80 Z' fill='currentColor' fill-opacity='0.08' stroke='none'/>" +
    "<path d='M64 20 V80 Q64 92 76 92 Q88 92 88 80 V20'/><path d='M65 50 H87 V80 Q87 91 76 91 Q65 91 65 80 Z' fill='currentColor' fill-opacity='0.08' stroke='none'/>" +
    "<text x='66' y='112' fill='currentColor' stroke='none' font-size='12' text-anchor='middle'>two solutions</text>" +
    "<line x1='100' y1='56' x2='132' y2='56'/><path d='M126 51 L133 56 L126 61' fill='currentColor'/>" +
    "<path d='M150 20 V80 Q150 92 166 92 Q182 92 182 80 V20'/><path d='M151 40 H181 V80 Q181 91 166 91 Q151 91 151 80 Z' fill='currentColor' fill-opacity='0.25' stroke='none'/>" +
    "<path d='M151 80 Q166 76 181 80 V82 Q181 91 166 91 Q151 91 151 82 Z' fill='currentColor' fill-opacity='0.8' stroke='none'/>" +
    "<line x1='186' y1='86' x2='200' y2='96' stroke-width='1'/><text x='166' y='112' fill='currentColor' stroke='none' font-size='12' text-anchor='middle'>cloudy, solid settles</text>" +
    "</svg>";

  window.GAME_TERMS.push({ id: "precipitate", book: "s7",
    term: T("kết tủa", "precipitate"), match: ["precipitate", "kết tủa"],
    what: T("Đó là một chất rắn mới xuất hiện khi trộn hai dung dịch trong suốt với nhau: hỗn hợp vẩn đục, rồi chất rắn lắng dần xuống đáy.",
      "It is a new solid that appears when two clear solutions are mixed: the mixture turns cloudy, then the solid slowly settles to the bottom."),
    use: T("Nó là một dấu hiệu cho thấy đã có phản ứng hoá học, vì có chất mới được tạo thành. Có thể lọc để lấy chất rắn đó ra.",
      "It is a clue that a chemical reaction has happened, because a new substance has been made. The solid can be filtered off."),
    eg: T("Trộn dung dịch silver nitrate với nước muối → chất rắn màu trắng (silver chloride).", "Silver nitrate solution mixed with salty water → a white solid (silver chloride)."),
    links: [L(8, "8.4", 10), X(8, "8.4")],
    svg: SVG_PRECIP,
    cap: T("Hai dung dịch trong suốt trộn lại: hỗn hợp vẩn đục và có chất rắn lắng xuống đáy.", "Two clear solutions mixed together: the mixture turns cloudy and a solid settles at the bottom.") });
})();
