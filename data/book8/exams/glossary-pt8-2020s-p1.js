// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 1 (specimen paper, 2020) – pt8-2020s-p1-*.js.
// Shared cards (ratio, bearing, midpoint, stem-and-leaf, median, range, probability, …) live in the other glossary files;
// this file only adds the words that paper needs and no glossary had when it was written. Ids start with "p20a-".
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
    card("p20a-acute-angle", T("góc nhọn", "acute angle"), ["acute angle", "góc nhọn"],
      T("Góc lớn hơn 0° nhưng nhỏ hơn 90° (nhỏ hơn một góc vuông).", "An angle bigger than 0° but smaller than 90° (less than a right angle)."),
      T("Giúp loại bớt đáp án: nếu đề nói hai góc đều nhọn thì mỗi góc phải dưới 90°.", "It narrows down answers: if both angles are acute, each one is under 90°."),
      T("Góc 35° là góc nhọn; góc 90° là góc vuông; góc 120° là góc tù.", "35° is acute; 90° is a right angle; 120° is obtuse."), [L(5, 1, 2)],
      svg(110, "<path d='M40 90 H200 M40 90 L170 25'/><path d='M80 90 A40 40 0 0 0 75.8 72.1'/>" + tx(100, 82, "35°", " font-size='12'") +
        "<path d='M230 90 H300 M230 90 V30'/><path d='M230 76 H244 V90'/>" + tx(265, 105, "90°", " font-size='12'")),
      T("Bên trái: góc nhọn (nhỏ hơn góc vuông). Bên phải: góc vuông để so sánh", "Left: an acute angle (smaller than a right angle). Right: a right angle to compare")),
    card("p20a-scale-factor", T("hệ số tỉ lệ", "scale factor"), ["scale factor", "hệ số tỉ lệ"],
      T("Số lần mọi độ dài được nhân lên khi một hình được phóng to (hoặc thu nhỏ).", "The number every length is multiplied by when a shape is made bigger (or smaller)."),
      T("Tìm bằng cách chia một độ dài của ảnh cho độ dài tương ứng của hình ban đầu.", "Find it by dividing a length on the image by the matching length on the original shape."),
      T("Cạnh 2 ô thành cạnh 4 ô: hệ số tỉ lệ là 4 ÷ 2 = 2.", "A 2-square side becomes a 4-square side: the scale factor is 4 ÷ 2 = 2."), [L(14, 6, 4), L(14, 6, 0)],
      svg(120, "<rect x='30' y='70' width='40' height='20'" + FILL + "/><rect x='130' y='30' width='80' height='40'/>" +
        tx(50, 108, "2") + tx(170, 88, "4") + tx(260, 60, "× 2")),
      T("Mọi cạnh của hình lớn dài gấp 2 lần cạnh tương ứng của hình nhỏ", "Every side of the big shape is 2 times the matching side of the small one")),
    card("p20a-gradient", T("hệ số góc", "gradient"), ["gradient", "hệ số góc"],
      T("Độ dốc của một đường thẳng: x tăng 1 thì y thay đổi bao nhiêu.", "How steep a straight line is: how much y changes when x goes up by 1."),
      T("Trong y = mx + c, hệ số góc là m – số (kể cả dấu) đứng trước x. Số âm thì đường đi xuống.", "In y = mx + c the gradient is m – the number (with its sign) in front of x. Negative means the line goes down."),
      T("y = 2x + 1: hệ số góc 2. y = 7 − 4x: hệ số góc −4.", "y = 2x + 1: gradient 2. y = 7 − 4x: gradient −4."), [L(11, 3, 1), L(11, 3, 0)],
      svg(130, "<path d='M30 110 H290 M60 125 V10'/><path d='M95 120 L155 0' stroke-width='2'/><path d='M120 70 H140 V30' stroke-dasharray='4 3'/>" +
        tx(130, 86, "1", " font-size='12'") + tx(152, 54, "2", " font-size='12'")),
      T("Sang phải 1 ô thì đi lên 2 ô: hệ số góc là 2", "Across 1, up 2: the gradient is 2")),
    card("p20a-y-intercept", T("tung độ gốc", "y-intercept"), ["y-intercept", "tung độ gốc"],
      T("Điểm (giá trị y) mà đường thẳng cắt trục y, tức là giá trị của y khi x = 0.", "Where a straight line crosses the y-axis: the value of y when x = 0."),
      T("Trong y = mx + c, tung độ gốc là c – số hạng không có x.", "In y = mx + c the y-intercept is c – the term without x."),
      T("y = 2x + 1 cắt trục y tại (0, 1); y = 8 − x cắt trục y tại (0, 8).", "y = 2x + 1 crosses the y-axis at (0, 1); y = 8 − x crosses it at (0, 8)."), [L(11, 3, 2), L(11, 2, 4)],
      svg(130, "<path d='M30 110 H290 M100 125 V10'/><path d='M50 95 L250 35' stroke-width='2'/><circle cx='100' cy='80' r='4' fill='currentColor'/>" +
        tx(140, 84, "(0, 1)", " font-size='12'")),
      T("Chấm tròn: chỗ đường thẳng cắt trục y", "The dot: where the line crosses the y-axis")),
    card("p20a-reciprocal", T("số nghịch đảo", "reciprocal"), ["reciprocal", "số nghịch đảo", "nghịch đảo"],
      T("Số nghịch đảo của một phân số là phân số đó lộn ngược (đổi chỗ tử và mẫu). Một số nhân với số nghịch đảo của nó luôn bằng 1.", "The reciprocal of a fraction is the fraction turned upside down. A number times its reciprocal is always 1."),
      T("Chia cho một phân số = nhân với số nghịch đảo của phân số đó. Chỉ lộn ngược phân số đứng SAU dấu chia.", "Dividing by a fraction = multiplying by its reciprocal. Only the fraction AFTER the ÷ sign is turned over."),
      T("Số nghịch đảo của 2/5 là 5/2; của 7 (= 7/1) là 1/7.", "The reciprocal of 2/5 is 5/2; of 7 (= 7/1) it is 1/7."), [L(7, 5, 1), L(7, 5, 2)],
      svg(100, tx(90, 40, "2") + "<path d='M78 48 H102'/>" + tx(90, 70, "5") + "<path d='M125 52 H185 M178 46 L186 52 L178 58'/>" +
        tx(220, 40, "5") + "<path d='M208 48 H232'/>" + tx(220, 70, "2")),
      T("Lộn ngược phân số: tử thành mẫu, mẫu thành tử", "Turn the fraction over: the top goes to the bottom, the bottom to the top")),
    card("p20a-isosceles", T("tam giác cân", "isosceles triangle"), ["isosceles triangle", "isosceles", "tam giác cân"],
      T("Tam giác có hai cạnh bằng nhau (trên hình đánh dấu bằng vạch nhỏ giống nhau).", "A triangle with two equal sides (marked with matching small dashes on a diagram)."),
      T("Hai góc ở đáy – đối diện hai cạnh bằng nhau – cũng bằng nhau. Biết một góc đáy là biết góc đáy kia.", "The two base angles – opposite the equal sides – are equal too. Know one base angle and you know the other."),
      T("Góc ở đỉnh 40° thì mỗi góc đáy = (180° − 40°) ÷ 2 = 70°.", "Top angle 40°: each base angle = (180° − 40°) ÷ 2 = 70°."), [X(5, 2), L(2, 5, 4)],
      svg(120, "<polygon points='60,105 260,105 160,20'/><path d='M107 57 L113 67 M207 67 L213 57'/>" +
        "<path d='M92 105 A32 32 0 0 0 85.6 85'/><path d='M234.4 85 A32 32 0 0 0 228 105'/>"),
      T("Hai cạnh có vạch bằng nhau, nên hai góc ở đáy (có cung) bằng nhau", "The two marked sides are equal, so the two base angles (arcs) are equal"))
  );
})();
