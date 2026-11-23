// 🔑 Key-term cards for Progression Test Maths Stage 8, Paper 1 (2018): terms not already in the other glossary files.
// Tap an underlined word in a question → what it is · what it is for · an example, plus the lesson idea.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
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

  window.GAME_TERMS.push(
    card("p18a-cube-root", T("căn bậc ba", "cube root"), ["cube root", "căn bậc ba"],
      T("Căn bậc ba của một số là số mà nhân với chính nó ba lần thì được số đó.", "The cube root of a number is the number that, multiplied by itself three times, gives that number."),
      T("Đi ngược phép lập phương: biết lập phương, tìm lại số ban đầu.", "It undoes cubing: from a cube you get back the starting number."),
      T("5 × 5 × 5 = 125 nên căn bậc ba của 125 là 5 (∛125 = 5).", "5 × 5 × 5 = 125, so the cube root of 125 is 5 (∛125 = 5)."),
      [L(1, 3, 2), L(1, 4, 0)],
      svg(110, "<path d='M120 30 h40 v40 h-40 z M120 30 l16 -14 h40 l-16 14 M160 70 l16 -14 v-40'/>" +
        tx(140, 92, "cạnh 5 / edge 5", " font-size='12'") + tx(250, 56, "5³ = 125", " font-size='16'")),
      T("Khối lập phương cạnh 5 có thể tích 125: căn bậc ba của 125 là 5", "A cube with edge 5 has volume 125: the cube root of 125 is 5")),
    card("p18a-kilometre", T("ki-lô-mét (km) và các đơn vị độ dài", "kilometre (km) and other length units"), ["kilometre", "ki-lô-mét"],
      T("Đơn vị đo độ dài trong hệ mét: 1 km = 1000 m, 1 m = 100 cm.", "Metric units of length: 1 km = 1000 m, 1 m = 100 cm."),
      T("Muốn so sánh hay cộng các độ dài, đổi tất cả về CÙNG một đơn vị trước.", "To compare or add lengths, change them all to the SAME unit first."),
      T("2,5 km = 2500 m; 340 cm = 3,4 m.", "2.5 km = 2500 m; 340 cm = 3.4 m."),
      [L(4, 1, 3)],
      svg(90, "<path d='M30 40 H290 M30 32 v16 M290 32 v16'/>" + tx(160, 30, "1 km = 1000 m") +
        tx(160, 70, "1 m = 100 cm", " font-size='13'")),
      T("Bậc thang đơn vị: km → m nhân 1000, m → cm nhân 100", "Unit ladder: km → m multiply by 1000, m → cm multiply by 100")),
    card("p18a-kite", T("hình diều", "kite"), ["kite", "hình diều"],
      T("Tứ giác có hai cặp cạnh KỀ nhau bằng nhau; nó có một trục đối xứng là một đường chéo.", "A quadrilateral with two pairs of equal ADJACENT sides; one diagonal is its line of symmetry."),
      T("Nhận ra hình diều qua cạnh và đường chéo: hai đường chéo vuông góc, một đường bị chia đôi.", "Recognise it by its sides and diagonals: the diagonals cross at 90°, and one of them is cut in half."),
      T("Con diều giấy thả trên trời thường có dạng này.", "A paper kite flown in the sky usually has this shape."),
      [L(8, 1, 3), X(8, 1)],
      svg(130, "<polygon points='160,10 210,45 160,120 110,45'/><path d='M160 10 V120 M110 45 H210' stroke-dasharray='5 4'/>" +
        "<path d='M160 37 h8 v8'/>"),
      T("Hình diều với hai đường chéo vuông góc", "A kite with its two diagonals at right angles")),
    card("p18a-distributive", T("tính chất phân phối", "distributive law"), ["distributive", "tính chất phân phối"],
      T("Nhân một số với một tổng bằng cách nhân với từng số hạng rồi cộng lại: a × (b + c) = a × b + a × c.", "Multiplying a number by a sum is the same as multiplying each part and adding: a × (b + c) = a × b + a × c."),
      T("Dùng một phép nhân đã biết để tính nhanh phép nhân gần với nó, hoặc để mở ngoặc.", "Use a fact you know to work out a nearby product quickly, or to expand brackets."),
      T("Biết 12 × 10 = 120 thì 12 × 11 = 12 × 10 + 12 = 132.", "If 12 × 10 = 120, then 12 × 11 = 12 × 10 + 12 = 132."),
      [L(2, 3, 0), L(4, 4, 1)],
      svg(100, "<rect x='40' y='20' width='160' height='50'" + FILL + "/><rect x='200' y='20' width='40' height='50'/>" +
        tx(120, 50, "a × b") + tx(220, 50, "a × c", " font-size='11'") + tx(140, 90, "a × (b + c)", " font-size='13'")),
      T("Hình chữ nhật a × (b + c) chia thành hai phần a × b và a × c", "A rectangle a × (b + c) split into a × b and a × c"))
  );
})();
