// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2025, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2025_p1_qp.pdf + stage8_2025_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 14–25 (part "b"). Questions 1–13 live in pt8-2025-p1-a.js. Key terms: glossary-pt8-2025-p1.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2025-p1"; });
  if (!ex) { ex = { id: "pt8-2025-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2025)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2025)");
  ex.note = T("Đề thật của Cambridge: 25 câu, 50 điểm, 1 giờ, KHÔNG dùng máy tính. Cần dụng cụ hình học (thước kẻ, thước đo góc; giấy can không bắt buộc).",
    "A real Cambridge paper: 25 questions, 50 marks, 1 hour, NO calculator. You need geometrical instruments (ruler, protractor; tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const dim = function (x1, x2, y) {   // horizontal measuring arrow with heads at both ends
    return "<path d='M" + x1 + " " + y + " H" + x2 + " M" + (x1 + 7) + " " + (y - 4) + " L" + x1 + " " + y + " L" + (x1 + 7) + " " + (y + 4) +
      " M" + (x2 - 7) + " " + (y - 4) + " L" + x2 + " " + y + " L" + (x2 - 7) + " " + (y + 4) + "'/>";
  };

  // Q14: trapezium (parallel sides 6 cm and 16 cm, height 5 cm) and parallelogram (base 14 cm, height 3 cm)
  const Q14_SHAPES = SVG0(520, 185) +
    "<polygon points='20,150 220,150 125,40 50,40'/><path d='M60 40 V150' stroke-dasharray='4 3'/><path d='M60 140 h10 v10'/>" +
    tx(66, 100, "5 cm", "start", 12) + dim(50, 125, 28) + tx(87, 20, "6 cm", "middle", 12) + dim(20, 220, 168) + tx(120, 183, "16 cm", "middle", 12) +
    "<polygon points='250,150 410,150 450,85 290,85'/><path d='M390 85 V150' stroke-dasharray='4 3'/><path d='M390 140 h10 v10'/>" +
    tx(396, 122, "3 cm", "start", 12) + dim(250, 410, 168) + tx(330, 183, "14 cm", "middle", 12) +
    tx(512, 100, "NOT TO", "end", 11) + tx(512, 114, "SCALE", "end", 11) + "</svg>";

  // Q15: Venn diagram, two overlapping ovals; (0, 3) is written outside both
  const Q15_VENN = SVG0(480, 240) + "<rect x='8' y='8' width='464' height='224'/>" +
    "<ellipse cx='175' cy='125' rx='120' ry='68'/><ellipse cx='305' cy='125' rx='120' ry='68'/>" +
    tx(110, 40, "On the line y = x + 2", "middle", 13) + tx(370, 40, "On the line y = 2x", "middle", 13) +
    tx(110, 130, "( … , … )", "middle", 13) + tx(240, 130, "( … , … )", "middle", 13) + tx(370, 130, "( … , … )", "middle", 13) +
    tx(60, 220, "(0, 3)", "middle", 13) + "</svg>";

  // Q18: a square cut into four rectangles; the bottom strip is 3 cm tall
  const Q18_SQUARE = SVG0(380, 200) + "<rect x='110' y='15' width='170' height='170'/><path d='M212 15 V185 M110 134 H280'/>" +
    "<path d='M98 134 V185 M94 141 L98 134 L102 141 M94 178 L98 185 L102 178'/>" + tx(92, 164, "3 cm", "end", 12) +
    tx(161, 164, "18 cm²", "middle", 12) + tx(246, 164, "1200 mm²", "middle", 12) +
    tx(370, 90, "NOT TO", "end", 11) + tx(370, 104, "SCALE", "end", 11) + "</svg>";

  // Q19: empty grid, x from −2 to 2 (a line every 0.5), y from −6 to 6
  const Q19_GRID = (function () {
    const OX = 150, OY = 165, UX = 50, UY = 25;
    let s = SVG0(300, 330);
    for (let i = -4; i <= 4; i++) s += "<path d='M" + (OX + i * UX / 2) + " " + (OY - 6 * UY) + " V" + (OY + 6 * UY) + "' stroke-width='0.5' stroke-dasharray='2 2'/>";
    for (let j = -6; j <= 6; j++) s += "<path d='M" + (OX - 2 * UX) + " " + (OY - j * UY) + " H" + (OX + 2 * UX) + "' stroke-width='0.5' stroke-dasharray='2 2'/>";
    s += "<path d='M" + OX + " " + (OY + 6 * UY) + " V" + (OY - 6 * UY - 12) + " M" + (OX - 2 * UX) + " " + OY + " H" + (OX + 2 * UX + 14) + "'/>";
    for (let j = -6; j <= 6; j++) if (j) s += tx(OX - 5, OY - j * UY + 4, String(j).replace("-", "−"), "end", 10);
    for (let i = -2; i <= 2; i++) s += tx(OX + i * UX + (i ? 0 : -6), OY + 14, String(i).replace("-", "−"), "middle", 10);
    return s + tx(OX + 2 * UX + 18, OY + 4, "x", "start", 12, true) + tx(OX + 6, OY - 6 * UY - 10, "y", "start", 12, true) + "</svg>";
  })();

  // Q24: rectangle ABCD, M = midpoint of BD
  const Q24_RECT = SVG0(380, 280) + "<polygon points='105,20 30,95 180,245 255,170'/><path d='M30 95 L255 170'/>" +
    "<circle cx='142.5' cy='132.5' r='2.5' fill='currentColor'/>" + tx(105, 14, "A", "middle", 14, true) + tx(20, 99, "B", "end", 14, true) +
    tx(262, 176, "D", "start", 14, true) + tx(150, 122, "M = (5, 4)", "start", 13) + tx(180, 263, "C = (6, 1)", "middle", 13) +
    tx(370, 130, "NOT TO", "end", 11) + tx(370, 144, "SCALE", "end", 11) + "</svg>";

  const BRACKETS = ["(0.6 − 0.2) × 2 + 0.1", "0.6 − (0.2 × 2) + 0.1", "0.6 − 0.2 × (2 + 0.1)", "0.6 − (0.2 × 2 + 0.1)"];

  ex.parts.push({ id: "b", order: 2, title: T("Câu 14–25", "Questions 14–25"), questions: [
    { id: "Q14", topic: T("Hiệu hai diện tích", "The difference of two areas"),
      stim: [SVG(Q14_SHAPES, "Hình thang: hai đáy 6 cm và 16 cm, cao 5 cm. Hình bình hành: đáy 14 cm, cao 3 cm (không đúng tỉ lệ)",
        "Trapezium: parallel sides 6 cm and 16 cm, height 5 cm. Parallelogram: base 14 cm, height 3 cm (not to scale)")],
      items: [
        { id: "a", marks: 3, ask: T("Tính hiệu giữa diện tích (area) hình thang và diện tích hình bình hành.", "Work out the difference between the area of the trapezium and the area of the parallelogram."),
          think: [T("Hình thang: cộng hai cạnh song song, nhân với chiều cao, rồi lấy một nửa.", "Trapezium: add the two parallel sides, multiply by the height, then halve."),
            T("Hình bình hành: đáy nhân chiều cao VUÔNG GÓC – không dùng cạnh nghiêng.", "Parallelogram: base times the PERPENDICULAR height – not the slanting side."),
            T("'Hiệu' là lấy diện tích lớn trừ diện tích nhỏ.", "'Difference' means the larger area minus the smaller one.")],
          links: [L(15, 2, 2), L(15, 2, 0)], fields: [num("Hiệu / Difference", 13, 0, "cm²")],
          answer: A("Hình thang: ½ × (6 + 16) × 5 = ½ × 22 × 5 = 55 cm² ; hình bình hành: 14 × 3 = 42 cm² ; hiệu: 55 − 42 = 13 cm²",
            "Trapezium: ½ × (6 + 16) × 5 = ½ × 22 × 5 = 55 cm² ; parallelogram: 14 × 3 = 42 cm² ; difference: 55 − 42 = 13 cm²",
            "Bài 15.2, ý 3: diện tích hình thang = ½ × (a + b) × h. Ý 1: diện tích hình bình hành = đáy × chiều cao vuông góc. Mark scheme: 1 điểm cho 55, 1 điểm cho 42, 1 điểm cho kết quả.",
            "Lesson 15.2, idea 3: trapezium area = ½ × (a + b) × h. Idea 1: parallelogram area = base × perpendicular height. Mark scheme: 1 mark for 55, 1 for 42, 1 for the answer.") },
      ] },
    { id: "Q15", topic: T("Điểm nằm trên đường thẳng – biểu đồ Venn", "Points on lines – a Venn diagram"),
      stim: [TXT("Biểu đồ Venn có hai vòng: 'nằm trên đường y = x + 2' và 'nằm trên đường y = 2x'. Điểm (0, 3) đã được viết ở ngoài cả hai vòng.",
        "A Venn diagram has two ovals: 'on the line y = x + 2' and 'on the line y = 2x'. The point (0, 3) is already written outside both ovals."),
        SVG(Q15_VENN, "Ba ô trống: chỉ vòng trái, phần chung, chỉ vòng phải", "Three gaps: left oval only, the overlap, right oval only")],
      items: [
        { id: "a", marks: 3, ask: T("Viết một cặp tọa độ (coordinates) phù hợp vào mỗi phần trong ba phần của biểu đồ.", "Write a suitable pair of coordinates in each of the three sections of the diagram."),
          think: [T("Một điểm nằm trên đường thẳng khi thay x của nó vào phương trình thì ra đúng y của nó.", "A point is on a line when putting its x into the equation gives exactly its y."),
            T("Phần chung: cần một điểm thỏa CẢ HAI phương trình. Thử x = 0, 1, 2, 3… và so sánh x + 2 với 2x.", "The overlap needs a point that fits BOTH equations. Try x = 0, 1, 2, 3… and compare x + 2 with 2x."),
            T("Phần riêng một vòng: điểm nằm trên đường này nhưng KHÔNG nằm trên đường kia.", "A section of one oval only: the point is on that line but NOT on the other one.")],
          links: [L(11, 2, 3), L(16, 5, 0)],
          scheme: [P("Chỉ vòng trái: một điểm (k, k + 2) với k ≠ 2, ví dụ (0, 2) hay (1, 3)", "Left oval only: a point (k, k + 2) with k ≠ 2, e.g. (0, 2) or (1, 3)", ["(0, 2)", "(1, 3)", "(3, 5)", "(4, 6)", "(-1, 1)"]),
            P("Phần chung: (2, 4) – điểm duy nhất nằm trên cả hai đường", "Overlap: (2, 4) – the only point on both lines", ["(2, 4)", "2, 4"]),
            P("Chỉ vòng phải: một điểm (c, 2c) với c ≠ 2, ví dụ (1, 2) hay (3, 6)", "Right oval only: a point (c, 2c) with c ≠ 2, e.g. (1, 2) or (3, 6)", ["(1, 2)", "(3, 6)", "(0, 0)", "(4, 8)", "(-1, -2)"])],
          answer: A("Trái: (0, 2) vì 0 + 2 = 2 nhưng 2 × 0 = 0 ; giữa: (2, 4) vì 2 + 2 = 4 và 2 × 2 = 4 ; phải: (1, 2) vì 2 × 1 = 2 nhưng 1 + 2 = 3.",
            "Left: (0, 2) because 0 + 2 = 2 but 2 × 0 = 0 ; middle: (2, 4) because 2 + 2 = 4 and 2 × 2 = 4 ; right: (1, 2) because 2 × 1 = 2 but 1 + 2 = 3.",
            "Bài 11.2, ý 4: một điểm nằm trên đồ thị khi tọa độ của nó thỏa hàm số. Bài 16.5, ý 1: biểu đồ Venn xếp loại theo đặc điểm chung – phần giao là thỏa cả hai. Mỗi cặp đúng 1 điểm.",
            "Lesson 11.2, idea 4: a point is on a graph when its coordinates fit the function. Lesson 16.5, idea 1: a Venn diagram sorts by shared properties – the overlap fits both. 1 mark per correct pair.") },
      ] },
    { id: "Q16", topic: T("Thứ tự phép tính có căn bậc hai", "Order of operations with a square root"),
      stim: [TXT("Phép tính: 50 − √(80 + 8²) × 1.5 (dấu căn phủ cả 80 + 8²).", "The calculation: 50 − √(80 + 8²) × 1.5 (the root sign covers all of 80 + 8²).")],
      items: [
        { id: "a", marks: 2, ask: T("Tính giá trị của phép tính trên (không dùng máy tính).", "Work out the value of the calculation above (no calculator)."),
          think: [T("Phần dưới dấu căn tính như trong ngoặc: làm lũy thừa trước, rồi cộng.", "Treat the part under the root like a bracket: power first, then add."),
            T("Lấy căn bậc hai, rồi nhân với 1.5 TRƯỚC khi trừ (thứ tự phép tính).", "Take the square root, then multiply by 1.5 BEFORE subtracting (order of operations).")],
          links: [L(1, 2, 4), L(1, 3, 0)], fields: [num("=", 32)],
          answer: A("8² = 64 ; 80 + 64 = 144 ; √144 = 12 ; 12 × 1.5 = 18 ; 50 − 18 = 32", "8² = 64 ; 80 + 64 = 144 ; √144 = 12 ; 12 × 1.5 = 18 ; 50 − 18 = 32",
            "Bài 1.2, ý 5: ngoặc trước, rồi lũy thừa, rồi nhân chia, cuối cùng cộng trừ. Bài 1.3, ý 1: √144 là căn dương 12. Mark scheme: 1 điểm khi đến được √144, 12 hay 18.",
            "Lesson 1.2, idea 5: brackets, then powers, then × and ÷, then + and −. Lesson 1.3, idea 1: √144 means the positive root 12. Mark scheme: 1 mark for reaching √144, 12 or 18.") },
      ] },
    { id: "Q17", topic: T("Biểu thức chu vi của ngũ giác", "An expression for the perimeter of a pentagon"),
      stim: [TXT("Jamila vẽ một ngũ giác. Hai cạnh ngắn nhất mỗi cạnh dài x cm. Hai cạnh dài nhất mỗi cạnh dài gấp 3 lần cạnh ngắn nhất. Cạnh thứ năm dài hơn cạnh ngắn nhất 5 cm.",
        "Jamila draws a pentagon. The two shortest sides are each x cm long. The two longest sides are each 3 times as long as a shortest side. The fifth side is 5 cm longer than a shortest side.")],
      items: [
        { id: "a", marks: 2, ask: T("Viết biểu thức (expression) theo x cho chu vi (perimeter) của ngũ giác, ở dạng tối giản (simplest form).", "Write an expression in x for the perimeter of the pentagon, in its simplest form."),
          think: [T("Viết độ dài từng cạnh theo x: cạnh dài nhất là gì? cạnh thứ năm là gì?", "Write each side in terms of x: what is a longest side? what is the fifth side?"),
            T("Chu vi là tổng CẢ NĂM cạnh – nhớ có hai cạnh ngắn và hai cạnh dài.", "The perimeter is the sum of ALL FIVE sides – remember there are two short and two long ones."),
            T("Gộp các số hạng có x với nhau, giữ riêng số hạng không có x.", "Collect the terms in x together and keep the number term on its own.")],
          links: [L(2, 1, 0), L(2, 3, 4), L(7, 3, 4)], fields: [txt("Chu vi / Perimeter (cm) =", "9x+5", ["5+9x", "9x+5cm"])],
          answer: A("Các cạnh: x, x, 3x, 3x, x + 5. Chu vi = x + x + 3x + 3x + x + 5 = 9x + 5 (cm)", "The sides: x, x, 3x, 3x, x + 5. Perimeter = x + x + 3x + 3x + x + 5 = 9x + 5 (cm)",
            "Bài 2.1, ý 1: dùng chữ thay cho số chưa biết, 3 lần x viết là 3x. Bài 2.3, ý 5: gộp các số hạng đồng dạng. Mark scheme: 1 điểm cho biểu thức đúng chưa gộp, hoặc khi thấy 3x và x + 5.",
            "Lesson 2.1, idea 1: use a letter for the unknown, 3 times x is written 3x. Lesson 2.3, idea 5: collect like terms. Mark scheme: 1 mark for a correct uncollected expression, or for 3x and x + 5 seen.") },
      ] },
    { id: "Q18", topic: T("Cạnh hình vuông từ hai diện tích", "The side of a square from two areas"),
      stim: [TXT("Samira kẻ hai đường thẳng bên trong một hình vuông để được bốn hình chữ nhật. Dải dưới cao 3 cm. Hai hình chữ nhật nhỏ nhất ở dải dưới có diện tích 18 cm² và 1200 mm² (chú ý: mm²).",
        "Samira draws two straight lines inside a square to make four rectangles. The bottom strip is 3 cm tall. The two smallest rectangles, in the bottom strip, have areas 18 cm² and 1200 mm² (careful: mm²)."),
        SVG(Q18_SQUARE, "Hình vuông chia bốn; dải dưới cao 3 cm (không đúng tỉ lệ)", "The square cut into four; the bottom strip is 3 cm tall (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tính độ dài một cạnh của hình vuông, theo xăng-ti-mét.", "Work out the length of one side of the square, in centimetres."),
          think: [T("Hình chữ nhật bên trái cao 3 cm, diện tích 18 cm²: chiều rộng của nó là bao nhiêu?", "The left rectangle is 3 cm tall with area 18 cm²: how wide is it?"),
            T("Hình bên phải cho theo mm². Đổi nó sang cm² (1 cm² = 100 mm²), hoặc đổi 3 cm sang mm trước.", "The right one is in mm². Change it to cm² (1 cm² = 100 mm²), or change 3 cm into mm first."),
            T("Cạnh đáy của hình vuông gồm chiều rộng của hai hình chữ nhật nhỏ.", "The bottom side of the square is made of the widths of the two small rectangles.")],
          links: [L(7, 4, 4), X(15, 2)], fields: [num("Cạnh / Side", 10, 0, "cm")],
          answer: A("Trái: 18 ÷ 3 = 6 cm. Phải: 1200 mm² = 12 cm², 12 ÷ 3 = 4 cm (hoặc 1200 ÷ 30 mm = 40 mm). Cạnh = 6 + 4 = 10 cm",
            "Left: 18 ÷ 3 = 6 cm. Right: 1200 mm² = 12 cm², 12 ÷ 3 = 4 cm (or 1200 ÷ 30 mm = 40 mm). Side = 6 + 4 = 10 cm",
            "Bài 7.4, ý 5: diện tích hình chữ nhật = dài × rộng, nên rộng = diện tích ÷ chiều cao. Mở rộng 15.2: 1 cm² = 100 mm², hoặc đổi độ dài về cùng đơn vị trước. Mark scheme: 1 điểm cho 12 cm², 4 cm hay 6 cm.",
            "Lesson 7.4, idea 5: rectangle area = length × width, so width = area ÷ height. Going further 15.2: 1 cm² = 100 mm², or put the lengths in the same unit first. Mark scheme: 1 mark for 12 cm², 4 cm or 6 cm.") },
      ] },
    { id: "Q19", topic: T("Vẽ đồ thị đường thẳng", "Drawing a straight-line graph"),
      stim: [TXT("Vẽ đồ thị của y = 2x + 1 trên lưới, với x từ −2 đến 2. Có thể dùng bảng giá trị (table of values) để giúp.", "Draw the graph of y = 2x + 1 on the grid, for x from −2 to 2. You may use the table of values to help."),
        { type: "table", caption: T("Bảng giá trị (để trống)", "Table of values (empty)"), head: ["x", "−2", "0", "2"], rows: [["y", "", "", ""]] },
        SVG(Q19_GRID, "Lưới: x từ −2 đến 2 (mỗi vạch 0.5), y từ −6 đến 6", "Grid: x from −2 to 2 (a line every 0.5), y from −6 to 6")],
      items: [
        { id: "a", marks: 3, ask: T("Hoàn thành bảng và vẽ đồ thị của y = 2x + 1 lên lưới.", "Complete the table and draw the graph of y = 2x + 1 on the grid."),
          think: [T("Thay từng giá trị x vào: nhân 2 rồi cộng 1. Cẩn thận khi x âm.", "Put in each x value: times 2, then add 1. Take care when x is negative."),
            T("Mỗi cột của bảng là một điểm (x, y). Đánh dấu từng điểm.", "Each column of the table is a point (x, y). Mark each point."),
            T("Ba điểm phải thẳng hàng. Kẻ MỘT đường thẳng bằng thước qua cả ba, từ x = −2 đến x = 2.", "The three points must be in line. Rule ONE straight line through all three, from x = −2 to x = 2.")],
          links: [L(11, 2, 0), L(11, 2, 1), L(11, 3, 1)],
          scheme: [P("Bảng đúng: x = −2, 0, 2 cho y = −3, 1, 5", "Correct table: x = −2, 0, 2 give y = −3, 1, 5", ["-3", "−3", "1, 5", "-3, 1, 5"]),
            P("Vẽ đúng các điểm (−2, −3), (0, 1), (2, 5)", "Points (−2, −3), (0, 1), (2, 5) plotted correctly", ["(0, 1)", "(2, 5)", "(-2, -3)", "plot", "điểm"]),
            P("Một đường thẳng kẻ thước nối từ (−2, −3) đến (2, 5)", "One ruled straight line from (−2, −3) to (2, 5)", ["ruled", "straight", "line", "thẳng", "thước"])],
          answer: A("x = −2 → y = 2 × (−2) + 1 = −3 ; x = 0 → y = 1 ; x = 2 → y = 5. Vẽ ba điểm (−2, −3), (0, 1), (2, 5) và kẻ một đường thẳng bằng thước qua chúng.",
            "x = −2 → y = 2 × (−2) + 1 = −3 ; x = 0 → y = 1 ; x = 2 → y = 5. Plot (−2, −3), (0, 1), (2, 5) and rule one straight line through them.",
            "Bài 11.2, ý 1: lập bảng giá trị bằng cách thay x vào hàm. Ý 2: mỗi cặp (x, y) là một điểm, nối bằng đường thẳng. Bài 11.3, ý 2: gradient 2 – x tăng 1 thì y tăng 2. Mark scheme: bảng đúng hoặc 2 điểm đúng được 2 điểm; đường thẳng đúng, kẻ thước được 3.",
            "Lesson 11.2, idea 1: make a table of values by putting x into the function. Idea 2: each (x, y) is a point, joined by a straight line. Lesson 11.3, idea 2: gradient 2 – when x goes up 1, y goes up 2. Mark scheme: a correct table or 2 correct points earns 2; the correct ruled line earns 3.") },
      ] },
    { id: "Q20", topic: T("Tịnh tiến và lấy đối xứng một điểm", "Translating and reflecting a point"),
      stim: [TXT("Điểm P có tọa độ (−3, 9).", "The point P has coordinates (−3, 9).")],
      items: [
        { id: "a", marks: 1, ask: T("P được tịnh tiến theo vectơ cột (8, 2) (8 ở trên, 2 ở dưới). Tìm tọa độ ảnh của P.", "P is translated by the column vector (8, 2) (8 on top, 2 below). Find the coordinates of the image of P."),
          think: [T("Số trên của vectơ cho dịch ngang, số dưới cho dịch dọc.", "The top number of the vector moves across, the bottom number moves up or down."),
            T("Cộng từng tọa độ: x với số trên, y với số dưới. Cẩn thận với số âm −3.", "Add coordinate by coordinate: x with the top number, y with the bottom one. Take care with the negative −3.")],
          links: [L(14, 3, 2), L(14, 3, 3)], fields: [txt("Ảnh / Image (x, y)", "(5,11)", ["5,11"])],
          answer: A("(−3 + 8, 9 + 2) = (5, 11)", "(−3 + 8, 9 + 2) = (5, 11)",
            "Bài 14.3, ý 3: vectơ cột (a, b) – số trên là dịch ngang, số dưới là dịch dọc. Ý 4: ảnh = (x + a, y + b).",
            "Lesson 14.3, idea 3: column vector (a, b) – top is across, bottom is up/down. Idea 4: image = (x + a, y + b).") },
        { id: "b", marks: 1, ask: T("P được lấy đối xứng (reflected) qua đường thẳng x = 2. Tìm tọa độ ảnh của P.", "P is reflected in the line x = 2. Find the coordinates of the image of P."),
          think: [T("Đường x = 2 là đường thẳng đứng. Khi lật qua nó, tọa độ nào giữ nguyên?", "The line x = 2 is vertical. When you flip over it, which coordinate stays the same?"),
            T("P cách đường gương bao nhiêu đơn vị theo chiều ngang? Ảnh cách đúng bấy nhiêu ở phía bên kia.", "How many units across is P from the mirror line? The image is the same distance on the other side.")],
          links: [L(14, 4, 2), L(14, 4, 1)], fields: [txt("Ảnh / Image (x, y)", "(7,9)", ["7,9"])],
          answer: A("P cách x = 2 năm đơn vị về bên trái (−3 → 2), nên ảnh cách năm đơn vị về bên phải: x = 2 + 5 ; y giữ nguyên. Ảnh: (7, 9)",
            "P is five units to the left of x = 2 (−3 → 2), so the image is five units to the right: x = 2 + 5 ; y stays the same. Image: (7, 9)",
            "Bài 14.4, ý 3: phản xạ qua x = a thì giữ nguyên y và x' = 2a − x = 4 − (−3). Ý 2: điểm và ảnh cách đều đường gương.",
            "Lesson 14.4, idea 3: reflecting in x = a keeps y and makes x' = 2a − x = 4 − (−3). Idea 2: a point and its image are the same distance from the mirror line.") },
        { id: "c", marks: 1, ask: T("P được lấy đối xứng qua đường thẳng y = k và ảnh là (−3, 5). Tìm k.", "P is reflected in the line y = k and the image is (−3, 5). Find k."),
          think: [T("Đường gương nằm ở đâu so với một điểm và ảnh của nó?", "Where does the mirror line lie compared with a point and its image?"),
            T("Tìm số nằm chính giữa hai tung độ 9 và 5.", "Find the number exactly halfway between the y-values 9 and 5.")],
          links: [L(14, 4, 5), L(14, 4, 0)], fields: [num("k =", 7)],
          answer: A("Đường gương đi qua trung điểm của P và ảnh: k = (9 + 5) ÷ 2 = 7", "The mirror line passes halfway between P and its image: k = (9 + 5) ÷ 2 = 7",
            "Bài 14.4, ý 6: biết vật và ảnh thì đường gương đi qua trung điểm đoạn nối chúng. Ý 1: đường nằm ngang có phương trình y = số.",
            "Lesson 14.4, idea 6: knowing an object and its image, the mirror line passes through the midpoint between them. Idea 1: a horizontal line has the equation y = a number.") },
      ] },
    { id: "Q21", topic: T("Đặt dấu ngoặc cho đúng", "Putting in brackets"), items: [
      { id: "a", marks: 1, ask: T("Đặt MỘT cặp ngoặc vào 0.6 − 0.2 × 2 + 0.1 = 0.18 để phép tính đúng (nhớ thứ tự phép tính). Chọn cách đặt đúng.", "Put ONE pair of brackets into 0.6 − 0.2 × 2 + 0.1 = 0.18 to make it correct (remember the order of operations). Choose the right placement."),
        think: [T("Không có ngoặc thì thứ tự phép tính cho kết quả bao nhiêu? Kết quả cần là 0.18 – rất nhỏ.", "With no brackets, what does the order of operations give? The result must be 0.18 – very small."),
          T("0.6 − 0.18 = 0.42. Phần nào của phép tính phải bằng 0.42?", "0.6 − 0.18 = 0.42. Which part of the calculation has to be 0.42?")],
        links: [L(4, 4, 0), L(2, 1, 2)], fields: [mc(T("Cách đặt ngoặc", "Brackets"), BRACKETS, 2)],
        answer: A("0.6 − 0.2 × (2 + 0.1) = 0.6 − 0.2 × 2.1 = 0.6 − 0.42 = 0.18. Các cách khác cho 0.9 ; 0.3 ; 0.1.",
          "0.6 − 0.2 × (2 + 0.1) = 0.6 − 0.2 × 2.1 = 0.6 − 0.42 = 0.18. The other placements give 0.9 ; 0.3 ; 0.1.",
          "Bài 4.4, ý 1: làm trong ngoặc trước, rồi nhân chia, rồi cộng trừ. Bài 2.1, ý 3: muốn cộng trước khi nhân thì phải đặt ngoặc.",
          "Lesson 4.4, idea 1: brackets first, then × and ÷, then + and −. Lesson 2.1, idea 3: to add before multiplying you need brackets.") },
    ] },
    { id: "Q22", topic: T("Xác suất lấy bút không phải màu xanh", "The probability of a pen that is not blue"),
      stim: [TXT("Hộp của Chen có số bút xanh dương nhiều gấp 9 lần số bút KHÔNG phải màu xanh dương. Chen lấy ngẫu nhiên một cây bút.",
        "Chen's box has 9 times as many blue pens as pens that are NOT blue. Chen takes a pen at random.")],
      items: [
        { id: "a", marks: 1, ask: T("Tính xác suất (probability) cây bút Chen lấy KHÔNG phải màu xanh dương.", "Work out the probability that the pen Chen takes is NOT blue."),
          think: [T("Giả sử chỉ có 1 bút không xanh: có bao nhiêu bút xanh? Cả hộp có bao nhiêu bút?", "Suppose there is just 1 pen that is not blue: how many blue pens are there? How many pens in the box?"),
            T("Xác suất = số bút không xanh ÷ tổng số bút. Thử với 2 hay 3 bút không xanh: kết quả có đổi không?", "Probability = pens not blue ÷ all pens. Try 2 or 3 pens that are not blue: does the result change?")],
          links: [L(13, 1, 2), L(13, 1, 1)], fields: [num(T("P(không xanh) – phân số hoặc số thập phân", "P(not blue) – a fraction or a decimal"), 0.1)],
          answer: A("Cứ 1 bút không xanh thì có 9 bút xanh, tổng 10 bút. P(không xanh) = 1/10 = 0.1 = 10%", "For every 1 pen that is not blue there are 9 blue ones, 10 pens in all. P(not blue) = 1/10 = 0.1 = 10%",
            "Bài 13.1, ý 3: P = số kết quả thuận lợi / tổng số kết quả; tỉ lệ 9 : 1 cho 1 phần trong 10 phần. Ý 2: kiểm tra bằng biến cố đối: P(xanh) = 9/10, và 1 − 9/10 cho kết quả trên.",
            "Lesson 13.1, idea 3: P = favourable outcomes / all outcomes; the ratio 9 : 1 gives 1 part out of 10. Idea 2: check with the complement: P(blue) = 9/10, and 1 − 9/10 gives the same result.") },
      ] },
    { id: "Q23", topic: T("Hệ số nhân và thay đổi tuyệt đối", "Multipliers and absolute change"),
      stim: [TXT("Bốn câu về phần trăm thay đổi (percentage change) và thay đổi tuyệt đối (absolute change); câu đầu đã làm mẫu.", "Four sentences about percentage change and absolute change; the first is done for you."),
        { type: "table", caption: T("Hoàn thành các câu", "Complete the sentences"), head: [T("Câu", "Sentence"), T("Chỗ trống", "Gap")],
          rows: [[T("Muốn tăng một đại lượng thêm …% thì nhân với số thập phân 1.6", "To increase something by …% you multiply by the decimal 1.6"), T("60 (mẫu)", "60 (example)")],
            [T("Muốn tăng thêm 0.5% thì nhân với số thập phân …", "To increase something by 0.5% you multiply by the decimal …"), "(1)"],
            [T("Muốn tăng thêm …% thì nhân với 5", "To increase something by …% you multiply by 5"), "(2)"],
            [T("400 kg giảm 50% thì thay đổi tuyệt đối là … kg", "When 400 kg is decreased by 50% the absolute change is … kg"), "(3)"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Điền ba chỗ trống (1), (2), (3).", "Fill in the three gaps (1), (2) and (3)."),
          think: [T("Tăng p% là nhân với hệ số nhân (multiplier) 1 + p/100. Viết 0.5% dưới dạng số thập phân trước.", "Increasing by p% means multiplying by the multiplier 1 + p/100. Write 0.5% as a decimal first."),
            T("Nhân với 5 nghĩa là được 500% giá trị cũ. Phần TĂNG THÊM là bao nhiêu phần trăm?", "Multiplying by 5 gives 500% of the old value. How many percent is the INCREASE?"),
            T("Thay đổi tuyệt đối = giá trị mới − giá trị cũ. Khi giảm thì kết quả mang dấu gì?", "Absolute change = new value − old value. When something decreases, what sign does it have?")],
          links: [L(10, 2, 0), L(10, 2, 3), L(10, 1, 0)],
          fields: [num("(1)", 1.005), num("(2)", 400, 0, "%"), txt("(3) kg", "-200", ["−200", "-200kg", "−200kg", "minus 200", "âm 200"])],
          answer: A("(1) 1 + 0.5/100 = 1 + 0.005 = 1.005 ; (2) 5 = 1 + 4 = 1 + 400/100, nên tăng 400 % ; (3) 50% của 400 kg là nửa số đó; giá trị mới là nửa của 400 kg nên thay đổi = mới − cũ = −200 kg (âm 200 kg)",
            "(1) 1 + 0.5/100 = 1 + 0.005 = 1.005 ; (2) 5 = 1 + 4 = 1 + 400/100, so an increase of 400 % ; (3) 50% of 400 kg is half of it; the new value is half of 400 kg, so change = new − old = −200 kg (minus 200 kg)",
            "Bài 10.2, ý 1: tăng p% là nhân với 1 + p/100. Ý 4: hệ số nhân lớn hơn 1 thì phần vượt 100% là phần tăng. Bài 10.1, ý 1: thay đổi tuyệt đối = giá trị mới − giá trị cũ (giảm thì âm). Mark scheme: 1 hoặc 2 câu đúng được 1 điểm, cả 3 được 2.",
            "Lesson 10.2, idea 1: increasing by p% is multiplying by 1 + p/100. Idea 4: for a multiplier above 1, the part above 100% is the increase. Lesson 10.1, idea 1: absolute change = new value − old value (negative for a decrease). Mark scheme: 1 or 2 right earn 1 mark, all 3 earn 2.") },
      ] },
    { id: "Q24", topic: T("Tìm đỉnh của hình chữ nhật", "Finding a corner of a rectangle"),
      stim: [TXT("ABCD là hình chữ nhật. M là trung điểm (midpoint) của đường chéo (diagonal) BD. M = (5, 4) và C = (6, 1).", "ABCD is a rectangle. M is the midpoint of the diagonal BD. M = (5, 4) and C = (6, 1)."),
        SVG(Q24_RECT, "Hình chữ nhật ABCD với M trên BD (không đúng tỉ lệ)", "Rectangle ABCD with M on BD (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm tọa độ của A.", "Find the coordinates of A."),
          think: [T("Hai đường chéo của hình chữ nhật cắt nhau tại trung điểm của cả hai. M còn là trung điểm của đường chéo nào nữa?", "The diagonals of a rectangle cut each other in half. M is also the midpoint of which other diagonal?"),
            T("Từ C đến M: đi ngang bao nhiêu, đi lên bao nhiêu? Đi thêm đúng như vậy từ M thì tới A.", "From C to M: how far across and how far up? Go the same again from M to reach A.")],
          links: [L(14, 2, 3), L(14, 2, 2)], fields: [num("A: x =", 4), num("A: y =", 7)],
          answer: A("M là trung điểm của AC. Từ C(6, 1) đến M(5, 4): sang trái 1, lên 3. Thêm một lần nữa: A = (5 − 1, 4 + 3) = (4, 7). (Hay A = 2M − C.)",
            "M is the midpoint of AC. From C(6, 1) to M(5, 4): 1 left, 3 up. Once more: A = (5 − 1, 4 + 3) = (4, 7). (Or A = 2M − C.)",
            "Bài 14.2, ý 4: hai đường chéo của hình bình hành (hình chữ nhật là một loại) cắt nhau tại trung điểm mỗi đường. Ý 3: biết trung điểm M và đầu mút C thì đầu kia là 2·M − C. Mỗi tọa độ đúng 1 điểm.",
            "Lesson 14.2, idea 4: the diagonals of a parallelogram (a rectangle is one) cross at the midpoint of each. Idea 3: knowing the midpoint M and the end C, the other end is 2·M − C. 1 mark for each coordinate.") },
      ] },
    { id: "Q25", topic: T("Giải phương trình có ngoặc", "Solving an equation with brackets"), items: [
      { id: "a", marks: 3, ask: T("Giải phương trình (equation): 2(5x + 1) = 2 − 5(4x − 3).", "Solve the equation 2(5x + 1) = 2 − 5(4x − 3)."),
        think: [T("Mở ngoặc ở cả hai vế. Cẩn thận: −5 nhân với −3 ra số dương.", "Expand the brackets on both sides. Careful: −5 times −3 is positive."),
          T("Chuyển các số hạng có x về một vế, các số về vế kia.", "Move the x terms to one side and the numbers to the other."),
          T("Chia cho hệ số của x, rồi thay lại vào phương trình để kiểm tra.", "Divide by the number in front of x, then substitute back to check.")],
        links: [L(2, 5, 2), L(2, 5, 3), L(2, 3, 2)], fields: [num("x =", 0.5)],
        answer: A("10x + 2 = 2 − 20x + 15 → 10x + 2 = 17 − 20x → 30x = 15 → x = 0.5 (= 1/2). Kiểm tra: 2 × 3.5 = 7 và 2 − 5 × (−1) = 7.",
          "10x + 2 = 2 − 20x + 15 → 10x + 2 = 17 − 20x → 30x = 15 → x = 0.5 (= 1/2). Check: 2 × 3.5 = 7 and 2 − 5 × (−1) = 7.",
          "Bài 2.5, ý 3: có ngoặc thì mở ngoặc trước. Ý 4: có ẩn ở hai vế thì chuyển ẩn về một vế. Bài 2.3, ý 3: dấu trừ nhân với cả hai số hạng trong ngoặc. Mark scheme: 1 điểm mở ngoặc đúng, 1 điểm chuyển vế đúng, 1 điểm kết quả.",
          "Lesson 2.5, idea 3: expand brackets first. Idea 4: with x on both sides, move the x terms to one side. Lesson 2.3, idea 3: the minus multiplies both terms in the bracket. Mark scheme: 1 mark for correct expansion, 1 for collecting terms, 1 for the answer.") },
    ] },
  ] });
})();
