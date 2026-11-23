// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 1 (2024) – pt8-2024-p1-*.js.
// Shared cards live in glossary-math.js; this file only adds the words that paper needs and no other glossary has
// (circumference, ratio, HCF, factorise, translation, vertically opposite are already carded in glossary-pt8-2025-p2.js).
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
    card("chord", T("dây cung", "chord"), ["chord", "dây cung"],
      T("Đoạn thẳng nối hai điểm bất kỳ trên đường tròn.", "A straight line joining any two points on a circle."),
      T("Đường kính là dây cung dài nhất vì nó đi qua tâm.", "The diameter is the longest chord because it passes through the centre."),
      T("Cắt một chiếc bánh tròn bằng một nhát thẳng không qua tâm: vết cắt là một dây cung.", "One straight cut across a round cake, not through the centre: the cut is a chord."), [X(8, 2)],
      svg(110, "<circle cx='110' cy='55' r='45'/><path d='M75 27 L150 75' stroke-width='3'/><circle cx='110' cy='55' r='3' fill='currentColor'/>" + tx(240, 60, "chord")),
      T("Đoạn đậm nối hai điểm trên đường tròn", "The thick segment joins two points on the circle")),
    card("tangent", T("tiếp tuyến", "tangent"), ["tangent", "tiếp tuyến"],
      T("Đường thẳng chạm vào đường tròn tại đúng một điểm, ở phía ngoài.", "A straight line that touches a circle at exactly one point, from the outside."),
      T("Nhận ra các phần thẳng và phần cong của hình tròn.", "Helps tell the straight parts of a circle from the curved parts."),
      T("Bánh xe chạm mặt đường tại một điểm: mặt đường giống một tiếp tuyến.", "A wheel touches the road at one point: the road is like a tangent."), [X(8, 2)],
      svg(110, "<circle cx='110' cy='50' r='40'/><path d='M20 90 H220' stroke-width='3'/><circle cx='110' cy='90' r='3' fill='currentColor'/>" + tx(270, 95, "tangent")),
      T("Đường đậm chỉ chạm đường tròn tại một điểm", "The thick line touches the circle at one point only")),
    card("negative-number", T("số âm", "negative number"), ["negative number", "số âm"],
      T("Số nhỏ hơn 0, viết có dấu trừ phía trước, như −4.", "A number less than 0, written with a minus sign, like −4."),
      T("Nhân hay chia hai số: cùng dấu cho kết quả dương, khác dấu cho kết quả âm.", "Multiplying or dividing two numbers: same signs give a positive answer, different signs a negative one."),
      T("−3 × −4 = 12 ; −3 × 4 = −12.", "−3 × −4 = 12 ; −3 × 4 = −12."), [L(1, 2, 1), L(1, 2, 0)],
      svg(70, "<path d='M20 35 H300'/>" + [-3, -2, -1, 0, 1, 2, 3].map(function (n, i) { return "<path d='M" + (40 + i * 40) + " 29 v12'/>" + tx(40 + i * 40, 60, n < 0 ? "−" + (-n) : String(n)); }).join("")),
      T("Số âm nằm bên trái số 0", "Negative numbers lie to the left of 0")),
    card("formula-subject", T("chủ thể của công thức", "subject of a formula"), ["subject", "chủ thể"],
      T("Biến đứng một mình ở một vế của công thức – đại lượng mà công thức dùng để tính.", "The letter standing on its own on one side of a formula – the quantity the formula works out."),
      T("Muốn tính đại lượng khác thì đổi chủ thể bằng phép toán ngược.", "To work out another quantity, change the subject using inverse operations."),
      T("Trong v = u + 10t, v là chủ thể.", "In v = u + 10t, v is the subject."), [L(2, 2, 2), L(2, 2, 3)],
      svg(70, tx(160, 40, "F = m × a", " font-size='22'") + "<circle cx='117' cy='33' r='16'/>" + tx(117, 66, "subject")),
      T("F đứng một mình nên là chủ thể", "F stands alone, so it is the subject")),
    card("alternate-angles", T("góc so le trong", "alternate angles"), ["alternate angles", "alternate angle", "góc so le trong"],
      T("Hai góc nằm giữa hai đường song song, ở hai phía khác nhau của cát tuyến (hình chữ Z).", "Two angles between a pair of parallel lines, on opposite sides of the crossing line (a Z shape)."),
      T("Góc so le trong bằng nhau – dùng để tính góc và nêu lý do.", "Alternate angles are equal – use them to find angles and to give reasons."),
      T("Trong chữ Z, hai góc nhọn ở hai đầu bằng nhau.", "In a Z shape the two acute corners are equal."), [L(5, 1, 2)],
      svg(100, "<path d='M20 20 H300 M20 80 H300'/><path d='M80 80 L240 20' stroke-width='3'/><path d='M60 20 H240 M80 80 H260' stroke-width='3' stroke-opacity='0.4'/>" +
        "<path d='M216 20 A24 24 0 0 0 218 29' /><path d='M104 80 A24 24 0 0 0 102 71'/>"),
      T("Hai góc đánh dấu tạo thành chữ Z", "The two marked angles make a Z")),
    card("corresponding-angles", T("góc đồng vị", "corresponding angles"), ["corresponding angles", "corresponding angle", "góc đồng vị"],
      T("Hai góc ở cùng một vị trí tại hai giao điểm khi một đường thẳng cắt hai đường song song (hình chữ F).", "Two angles in the same position at the two crossings when a line cuts a pair of parallel lines (an F shape)."),
      T("Góc đồng vị bằng nhau.", "Corresponding angles are equal."),
      T("Góc phía trên, bên phải ở giao điểm trên bằng góc phía trên, bên phải ở giao điểm dưới.", "The top-right angle at the upper crossing equals the top-right angle at the lower crossing."), [L(5, 1, 1)],
      svg(100, "<path d='M20 30 H300 M20 80 H300 M90 98 L230 8'/><path d='M220 30 A20 20 0 0 0 208 18'/><path d='M142 80 A20 20 0 0 0 130 68'/>"),
      T("Hai góc đánh dấu ở cùng vị trí", "The two marked angles are in the same position")),
    card("parallelogram", T("hình bình hành", "parallelogram"), ["parallelogram", "hình bình hành"],
      T("Tứ giác có hai cặp cạnh đối song song và bằng nhau; các góc đối bằng nhau.", "A quadrilateral with two pairs of equal, parallel opposite sides; opposite angles are equal."),
      T("Diện tích = đáy × chiều cao vuông góc; hai góc kề nhau cộng lại 180°.", "Area = base × perpendicular height; two angles next to each other add up to 180°."),
      T("Hình chữ nhật, hình thoi, hình vuông đều là hình bình hành đặc biệt.", "Rectangles, rhombuses and squares are special parallelograms."), [L(8, 1, 2), L(15, 2, 0)],
      svg(100, "<polygon points='40,85 90,15 280,15 230,85'" + FILL + "/><path d='M150 15 V85' stroke-dasharray='5 4'/><path d='M150 73 h12 v12'/>" + tx(135, 55, "h")),
      T("Chiều cao h vuông góc với đáy", "The height h is perpendicular to the base")),
    card("regular-polygon", T("đa giác đều", "regular polygon"), ["regular polygon", "đa giác đều"],
      T("Đa giác có mọi cạnh bằng nhau và mọi góc bằng nhau.", "A polygon with all sides equal and all angles equal."),
      T("Đa giác đều n cạnh có n trục đối xứng và đối xứng quay bậc n.", "A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n."),
      T("Hình vuông là tứ giác đều; tam giác đều có 3 cạnh bằng nhau.", "A square is a regular quadrilateral; an equilateral triangle has 3 equal sides."), [L(8, 1, 0)],
      svg(110, "<polygon points='160,10 212,38 212,82 160,105 108,82 108,38'" + FILL + "/><path d='M160 0 V110 M98 32 L222 88 M98 88 L222 32' stroke-dasharray='4 4'/>"),
      T("Lục giác đều với vài trục đối xứng", "A regular hexagon with some of its lines of symmetry")),
    card("sequence", T("dãy số", "sequence"), ["sequence", "dãy số"],
      T("Danh sách các số (hoặc hình) theo một quy luật.", "A list of numbers (or patterns) that follows a rule."),
      T("Tìm mức tăng mỗi bước để viết quy luật và số hạng tổng quát.", "Find how much it goes up each step to write the rule and the nth term."),
      T("5, 9, 13, 17, … tăng 4 mỗi bước.", "5, 9, 13, 17, … goes up by 4 each step."), [L(9, 1, 0), L(9, 2, 0)],
      svg(80, tx(50, 45, "5") + tx(120, 45, "9") + tx(190, 45, "13") + tx(260, 45, "17") + [50, 120, 190].map(function (x) { return "<path d='M" + (x + 10) + " 30 q25 -20 50 0'/>" + tx(x + 35, 15, "+4"); }).join("")),
      T("Mỗi bước cộng thêm 4", "Add 4 each step")),
    card("exterior-angle", T("góc ngoài", "exterior angle"), ["exterior angle", "góc ngoài"],
      T("Góc tạo bởi một cạnh của tam giác và phần kéo dài của cạnh kề.", "The angle between one side of a triangle and the extension of the next side."),
      T("Góc ngoài bằng tổng hai góc trong không kề với nó.", "An exterior angle equals the sum of the two interior angles not next to it."),
      T("Hai góc trong 50° và 60° → góc ngoài ở đỉnh thứ ba là 110°.", "Interior angles 50° and 60° → the exterior angle at the third corner is 110°."), [L(5, 2, 0), L(5, 2, 2)],
      svg(100, "<polygon points='30,85 200,85 90,20'" + FILL + "/><path d='M200 85 H300'/><path d='M230 85 A30 30 0 0 0 178 64'/>" + tx(250, 70, "ext")),
      T("Góc ngoài nằm giữa cạnh tam giác và phần kéo dài", "The exterior angle sits between a side and the extended line")),
    card("quadrilateral", T("tứ giác", "quadrilateral"), ["quadrilateral", "tứ giác"],
      T("Đa giác có 4 cạnh và 4 góc; tổng các góc là 360°.", "A polygon with 4 sides and 4 angles; the angles add up to 360°."),
      T("Phân loại theo cạnh song song, cạnh bằng nhau và góc vuông; một tứ giác có thể thuộc nhiều loại.", "Sort them by parallel sides, equal sides and right angles; one shape can belong to several families."),
      T("Hình vuông vừa là hình thoi vừa là hình chữ nhật.", "A square is both a rhombus and a rectangle."), [L(8, 1, 1), L(8, 1, 4)],
      svg(90, "<rect x='20' y='20' width='55' height='55'/><polygon points='110,75 130,20 190,20 170,75'/><polygon points='240,15 275,45 240,85 205,45'/>"),
      T("Ba tứ giác khác nhau", "Three different quadrilaterals")),
    card("order-of-operations", T("thứ tự phép tính", "order of operations"), ["order of operations", "thứ tự phép tính"],
      T("Quy ước làm phép tính: ngoặc, rồi lũy thừa, rồi nhân chia, cuối cùng cộng trừ.", "The rule for which part to do first: brackets, then powers, then × and ÷, then + and −."),
      T("Giúp mọi người tính cùng một biểu thức ra cùng một kết quả.", "It makes everyone get the same answer from the same calculation."),
      T("3 + 4 × 2 = 3 + 8 = 11, không phải 7 × 2.", "3 + 4 × 2 = 3 + 8 = 11, not 7 × 2."), [L(1, 2, 4), L(2, 1, 2)],
      svg(70, tx(160, 40, "( )  →  x²  →  × ÷  →  + −", " font-size='18'")),
      T("Thứ tự từ trái sang phải", "The order, left to right")),
    card("bearing", T("góc phương vị", "bearing"), ["bearing", "góc phương vị"],
      T("Hướng đo bằng góc tính từ hướng Bắc, quay theo chiều kim đồng hồ; viết đủ ba chữ số.", "A direction given as an angle measured clockwise from North; always three digits."),
      T("Chỉ đường trên bản đồ: Đông 090°, Nam 180°, Tây 270°.", "Giving directions on maps: East 090°, South 180°, West 270°."),
      T("Hướng Đông Nam là 135°.", "South-east is 135°."), [L(14, 1, 0), L(14, 1, 2)],
      svg(110, "<path d='M160 95 V15'/><polygon points='160,8 155,20 165,20' fill='currentColor'/><path d='M160 95 L235 70'/><path d='M160 70 A25 25 0 0 1 184 87'/>" + tx(160, 108, "N ↑ clockwise", " font-size='12'")),
      T("Đo từ hướng Bắc theo chiều kim đồng hồ", "Measured clockwise from North")),
    card("divisible", T("chia hết", "divisible"), ["divisible", "chia hết"],
      T("Một số chia hết cho n khi chia cho n không còn dư.", "A number is divisible by n when dividing by n leaves no remainder."),
      T("Dấu hiệu chia hết giúp kiểm tra nhanh mà không cần chia: nhìn chữ số cuối, vài chữ số cuối, hoặc tổng các chữ số.", "Divisibility tests check quickly without dividing: look at the last digit, the last few digits, or the digit sum."),
      T("2 718: tổng chữ số 18 nên chia hết cho 9.", "2718: digit sum 18, so it is divisible by 9."), [X(1, 1)],
      svg(80, tx(160, 35, "2 7 1 8", " font-size='22'") + tx(160, 65, "2 + 7 + 1 + 8 = 18")),
      T("Cộng các chữ số để thử chia hết cho 9", "Add the digits to test for 9")),
    card("table-of-values", T("bảng giá trị", "table of values"), ["table of values", "bảng giá trị"],
      T("Bảng ghi các giá trị x đã chọn và giá trị y tương ứng tính từ hàm số.", "A table of chosen x-values and the y-values the function gives."),
      T("Mỗi cột là một điểm (x, y) để vẽ đồ thị.", "Each column is a point (x, y) to plot on a graph."),
      T("y = x + 4: x = 0 cho y = 4.", "y = x + 4: x = 0 gives y = 4."), [L(11, 2, 0), L(11, 2, 1)],
      svg(80, "<rect x='40' y='10' width='240' height='60'/><path d='M40 40 H280 M100 10 V70 M160 10 V70 M220 10 V70'/>" + tx(70, 30, "x") + tx(70, 60, "y") + tx(130, 30, "0") + tx(190, 30, "1") + tx(250, 30, "2") + tx(130, 60, "4") + tx(190, 60, "5") + tx(250, 60, "6")),
      T("Bảng giá trị của y = x + 4", "A table of values for y = x + 4")),
    card("tessellation", T("lát kín mặt phẳng", "tessellation"), ["tessellation", "tessellate", "lát kín"],
      T("Các hình giống nhau xếp khít cạnh nhau, không hở và không chồng lên nhau.", "Copies of a shape fitted together with no gaps and no overlaps."),
      T("Tại mỗi đỉnh chung, các góc ghép lại thành 360°.", "At every shared corner the angles fit together to make 360°."),
      T("Gạch lát nền hình chữ nhật hay hình lục giác.", "Rectangular or hexagonal floor tiles."), [L(8, 1, 2)],
      svg(90, (function () { let s = ""; for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) s += "<polygon points='" + (40 + c * 60 + r * 30) + "," + (80 - r * 35) + " " + (100 + c * 60 + r * 30) + "," + (80 - r * 35) + " " + (130 + c * 60 + r * 30) + "," + (45 - r * 35) + " " + (70 + c * 60 + r * 30) + "," + (45 - r * 35) + "'" + ((r + c) % 2 ? FILL : "") + "/>"; return s; })()),
      T("Các hình bình hành lát kín không hở", "Parallelograms fitting together with no gaps")),
    card("prime-factor", T("thừa số nguyên tố", "prime factor"), ["prime factor", "thừa số nguyên tố"],
      T("Một ước của số đó mà bản thân là số nguyên tố.", "A factor of a number that is itself a prime number."),
      T("Mỗi số lớn hơn 1 viết được thành tích các thừa số nguyên tố; gộp lại bằng số mũ.", "Every number above 1 is a product of prime factors; group repeats with powers."),
      T("60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.", "60 = 2 × 2 × 3 × 5 = 2² × 3 × 5."), [L(1, 1, 1), L(1, 1, 2)],
      svg(110, tx(160, 20, "60") + "<path d='M150 26 L110 50 M170 26 L210 50 M200 62 L180 84 M220 62 L240 84'/>" + tx(105, 64, "4") + tx(215, 64, "15") + tx(175, 100, "3") + tx(245, 100, "5")),
      T("Cây thừa số của 60", "A factor tree for 60")),
    card("coordinates", T("tọa độ", "coordinates"), ["coordinates", "tọa độ"],
      T("Cặp số (x, y) cho biết vị trí của một điểm: x đi ngang, y đi dọc.", "A pair of numbers (x, y) giving the position of a point: x across, y up."),
      T("Dùng để tìm trung điểm, vẽ đồ thị và mô tả phép biến hình.", "Used to find midpoints, plot graphs and describe transformations."),
      T("Điểm (3, 2): sang phải 3, lên 2.", "The point (3, 2): 3 across, 2 up."), [L(14, 3, 1), L(14, 2, 1)],
      svg(110, "<path d='M40 95 H300 M40 95 V5'/><path d='M40 95 H160 V45' stroke-dasharray='5 4'/><circle cx='160' cy='45' r='5' fill='currentColor'/>" + tx(100, 108, "x = 3") + tx(195, 75, "y = 2") + tx(185, 38, "(3, 2)")),
      T("Đi ngang trước, rồi đi lên", "Go across first, then up"))
  );
})();
