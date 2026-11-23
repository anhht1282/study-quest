// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 1 (2022) – pt8-2022-p1-*.js.
// Shared cards (probability, power, mile, ratio, simplest form, midpoint, chord, circumference, radius, inequality,
// parallel, quadrilateral, compasses, distance-time graph, sequence, nth term, mixed number, sample, mean, decimal,
// fraction, coordinates, vertex, area of a triangle…) live in the other glossary files; this file only adds what is missing.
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
  const card = function (id, term, match, what, use, eg, links, pic, cap) {
    return { id: id, book: "8", term: term, match: match, what: what, use: use, eg: eg, links: links, svg: pic, cap: cap };
  };

  window.GAME_TERMS.push(
    card("p22a-diameter", T("đường kính", "diameter"), ["diameter", "đường kính"],
      T("Đoạn thẳng đi qua tâm, nối hai điểm trên đường tròn. Nó dài gấp đôi bán kính: d = 2r.", "A straight line through the centre joining two points on the circle. It is twice the radius: d = 2r."),
      T("Dùng để tính chu vi C = πd; đường kính là dây cung dài nhất.", "Used to find the circumference C = πd; it is the longest chord."),
      T("Bán kính 4 cm thì đường kính 8 cm.", "A radius of 4 cm gives a diameter of 8 cm."), [X(8, 2), L(8, 2, 1)],
      svg(110, "<circle cx='110' cy='55' r='45'/><path d='M65 55 H155' stroke-width='3'/><circle cx='110' cy='55' r='3' fill='currentColor'/>" + tx(245, 60, "d = 2r")),
      T("Đoạn đậm đi qua tâm", "The thick segment goes through the centre")),
    card("p22a-line-equation", T("phương trình đường thẳng", "equation of a line"), ["equation of a line", "phương trình đường thẳng"],
      T("Quy tắc nối tọa độ x và y của MỌI điểm trên một đường thẳng, thường viết dạng y = mx + c.", "The rule linking x and y for EVERY point on a straight line, usually written y = mx + c."),
      T("Kiểm tra một điểm có nằm trên đường không, hoặc vẽ đường. Đường thẳng đứng có dạng x = một số; đường nằm ngang có dạng y = một số.", "Check whether a point is on the line, or draw it. A vertical line is x = a number; a horizontal line is y = a number."),
      T("y = 2x + 1 đi qua (0, 1) và (3, 7).", "y = 2x + 1 goes through (0, 1) and (3, 7)."), [L(11, 3, 0), L(14, 4, 0)],
      svg(120, "<path d='M20 100 H300 M60 115 V10' stroke-width='1'/><path d='M40 110 L200 10' stroke-width='2.5'/>" + tx(250, 40, "y = mx + c")),
      T("Mọi điểm trên đường thẳng đều thỏa cùng một phương trình", "Every point on the line fits the same equation")),
    card("p22a-perp-bisector", T("đường trung trực", "perpendicular bisector"), ["perpendicular bisector", "đường trung trực"],
      T("Đường thẳng đi qua trung điểm của một đoạn thẳng và vuông góc với đoạn đó.", "The line through the midpoint of a segment, at right angles to it."),
      T("Mọi điểm trên đường trung trực cách đều hai đầu đoạn thẳng. Dựng bằng thước và compa.", "Every point on it is the same distance from both ends of the segment. Constructed with a ruler and compasses."),
      T("Hai cung cùng bán kính từ A và từ B cắt nhau ở hai điểm; nối hai điểm đó.", "Equal arcs from A and from B cross at two points; join those points."), [L(5, 3, 4)],
      svg(130, "<path d='M60 65 H260' stroke-width='2'/><path d='M160 5 V125' stroke-width='2.5'/><path d='M160 55 h10 v10'/>" +
        "<path d='M135 20 A100 100 0 0 1 135 110 M185 20 A100 100 0 0 0 185 110' stroke-width='1'/>" + tx(50, 70, "A") + tx(272, 70, "B")),
      T("Hai cặp cung và đường đi qua giao điểm của chúng", "Two pairs of arcs and the line through their crossing points")),
    card("p22a-reflex-angle", T("góc phản", "reflex angle"), ["reflex angle", "góc phản"],
      T("Góc lớn hơn 180° nhưng nhỏ hơn 360°.", "An angle bigger than 180° but smaller than 360°."),
      T("Gặp ở chỗ \"lõm vào\" của một hình. Góc phản + góc nhỏ ở cùng điểm = 360°.", "Found at a 'dent' in a shape. The reflex angle + the small angle at the same point = 360°."),
      T("Góc nhỏ 100° thì góc phản là 260°.", "If the small angle is 100°, the reflex angle is 260°."), [X(8, 1)],
      svg(120, "<path d='M160 65 L280 65 M160 65 L230 10' stroke-width='2.5'/><path d='M190 65 A30 30 0 1 1 184 47' stroke-width='1.5'/>" + tx(110, 70, "> 180°")),
      T("Cung lớn đi vòng phía ngoài là góc phản", "The big arc going round the outside is the reflex angle")),
    card("p22a-even-odd", T("chữ số chẵn, chữ số lẻ", "even digit, odd digit"), ["even digit", "odd digit", "chữ số chẵn", "chữ số lẻ"],
      T("Chữ số chẵn: 0, 2, 4, 6, 8 (chia hết cho 2). Chữ số lẻ: 1, 3, 5, 7, 9.", "Even digits: 0, 2, 4, 6, 8 (divisible by 2). Odd digits: 1, 3, 5, 7, 9."),
      T("Chữ số cuối cho biết cả số là chẵn hay lẻ.", "The last digit tells you whether the whole number is even or odd."),
      T("538 chẵn vì tận cùng là 8; 67 lẻ vì tận cùng là 7.", "538 is even because it ends in 8; 67 is odd because it ends in 7."), [X(1, 1)],
      svg(80, ["0", "2", "4", "6", "8"].map(function (d, i) { return "<rect x='" + (20 + i * 30) + "' y='10' width='24' height='28' rx='5'/>" + tx(32 + i * 30, 30, d); }).join("") +
        ["1", "3", "5", "7", "9"].map(function (d, i) { return "<rect x='" + (20 + i * 30) + "' y='46' width='24' height='28' rx='5' stroke-dasharray='3 2'/>" + tx(32 + i * 30, 66, d); }).join("") +
        tx(250, 30, "even / chẵn") + tx(250, 66, "odd / lẻ")),
      T("Hàng trên: chẵn; hàng dưới: lẻ", "Top row: even; bottom row: odd")),
    card("p22a-polyhedron", T("khối đa diện", "polyhedron"), ["polyhedron", "polyhedra", "khối đa diện"],
      T("Hình khối 3D mà mọi mặt đều phẳng và là đa giác (không có mặt cong).", "A 3D solid whose faces are all flat polygons (no curved faces)."),
      T("Với mọi khối đa diện, số mặt + số đỉnh = số cạnh + 2 (công thức Euler).", "For every polyhedron, faces + vertices = edges + 2 (Euler's formula)."),
      T("Hình lập phương: 6 mặt, 8 đỉnh, 12 cạnh (6 + 8 = 12 + 2). Hình cầu, hình trụ không phải khối đa diện.", "A cube: 6 faces, 8 vertices, 12 edges (6 + 8 = 12 + 2). A sphere or a cylinder is not a polyhedron."), [L(8, 3, 1), L(8, 3, 0)],
      svg(120, "<polygon points='60,100 140,100 100,20'/><path d='M140 100 L170 80 L100 20' /><path d='M60 100 L170 80' stroke-dasharray='4 3'/>" + tx(245, 60, "4 + 4 = 6 + 2")),
      T("Một hình chóp tam giác: 4 mặt, 4 đỉnh, 6 cạnh", "A triangular pyramid: 4 faces, 4 vertices, 6 edges")),
    card("p22a-square-number", T("số chính phương", "square number"), ["square number", "số chính phương"],
      T("Số bằng một số nguyên nhân với chính nó.", "A number made by multiplying a whole number by itself."),
      T("Xếp được thành một hình vuông các chấm. Căn bậc hai của nó là một số nguyên.", "It can be arranged as a square of dots. Its square root is a whole number."),
      T("1, 4, 9, 16, 25, 36, … (6² = 36).", "1, 4, 9, 16, 25, 36, … (6² = 36)."), [L(1, 4, 0), L(1, 3, 0)],
      svg(100, [0, 1, 2].map(function (r) { return [0, 1, 2].map(function (c) { return "<circle cx='" + (40 + c * 22) + "' cy='" + (25 + r * 22) + "' r='7' fill='currentColor'/>"; }).join(""); }).join("") + tx(210, 55, "3 × 3 = 9")),
      T("9 chấm xếp thành hình vuông 3 × 3", "9 dots make a 3 × 3 square")),
    card("p22a-infographic", T("đồ họa thông tin", "infographic"), ["infographic", "đồ họa thông tin"],
      T("Hình minh họa dùng biểu tượng, hình vẽ và con số để kể nhanh về một bộ dữ liệu.", "A picture that uses icons, drawings and numbers to tell the story of some data quickly."),
      T("Đọc nhanh, nhưng phải kiểm tra: kích thước hình có tỉ lệ với số liệu không, hình 3D có làm hiểu sai không.", "Quick to read, but check: are the picture sizes in proportion to the numbers, and do 3D pictures mislead?"),
      T("Hai hình tròn cho 20% và 40%: hình thứ hai nên lớn gấp đôi về diện tích, không phải về chiều rộng.", "Two circles for 20% and 40%: the second should have double the area, not double the width."), [X(16, 5), L(16, 5, 3)],
      svg(110, "<circle cx='80' cy='55' r='20'/><circle cx='200' cy='55' r='28'/>" + tx(80, 100, "20%") + tx(200, 100, "40%")),
      T("Hình 40% có diện tích gấp đôi hình 20%", "The 40% circle has twice the area of the 20% circle")),
    card("p22a-absolute-change", T("thay đổi tuyệt đối", "absolute change"), ["absolute change", "thay đổi tuyệt đối"],
      T("Lượng thay đổi thật sự: giá trị mới trừ giá trị cũ.", "The actual amount of change: new value minus old value."),
      T("Tăng thì thay đổi dương, giảm thì thay đổi âm. Khác với phần trăm thay đổi (chia cho giá trị cũ).", "An increase gives a positive change, a decrease a negative one. Different from percentage change (divided by the old value)."),
      T("Giá từ $50 lên $65: thay đổi tuyệt đối +$15; từ $50 xuống $40: −$10.", "A price from $50 to $65: absolute change +$15; from $50 to $40: −$10."), [L(10, 1, 0), X(10, 1)],
      svg(100, "<path d='M30 70 H290' stroke-width='1'/><path d='M80 66 v8 M200 66 v8'/><path d='M80 45 H200' stroke-width='2'/><path d='M192 40 L200 45 L192 50'/>" + tx(80, 92, "old") + tx(200, 92, "new") + tx(140, 35, "new − old")),
      T("Mũi tên từ giá trị cũ tới giá trị mới", "The arrow from the old value to the new value")),
    card("p22a-equation", T("phương trình", "equation"), ["equation", "phương trình"],
      T("Một câu toán có dấu bằng và chứa ẩn (chữ) mà ta cần tìm hoặc so sánh.", "A maths statement with an equals sign containing unknown letters to find or compare."),
      T("Giải bằng cách làm cùng một phép tính ở hai vế để giữ cân bằng.", "Solve it by doing the same operation to both sides to keep the balance."),
      T("3x + 1 = 10 → 3x = 9 → x = 3.", "3x + 1 = 10 → 3x = 9 → x = 3."), [L(2, 5, 0), L(2, 5, 1)],
      svg(110, "<path d='M160 30 V90 M60 30 H260'/><path d='M120 95 H200'/><rect x='70' y='10' width='60' height='20'/><rect x='190' y='10' width='60' height='20'/>" + tx(100, 25, "3x + 1", " font-size='12'") + tx(220, 25, "10", " font-size='12'")),
      T("Hai vế của phương trình giống hai đĩa cân thăng bằng", "The two sides of an equation are like the pans of a balanced scale"))
  );
})();
