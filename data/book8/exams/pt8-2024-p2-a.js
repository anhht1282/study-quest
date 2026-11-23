// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2024, 3142_02, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2024_p2_qp.pdf + stage8_2024_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 1–12 (part "a"). Questions 13–25 live in pt8-2024-p2-b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const MUST = [T("Chắc chắn đúng", "Must be true"), T("Có thể đúng", "Could be true"), T("Chắc chắn sai", "Must be false")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2024-p2"; });
  if (!ex) { ex = { id: "pt8-2024-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2024)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2024)");
  ex.note = T("Đề thật của Cambridge: 25 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A real Cambridge paper: 25 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (tracing paper optional).");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const line = function (x1, y1, x2, y2, extra) {
    return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (extra || "") + "/>";
  };
  const grid = function (x0, x1, dx, y0, y1, dy) {
    let s = "<g stroke-width='0.6' stroke-opacity='0.35' stroke-dasharray='2 2'>";
    for (let x = x0; x <= x1 + 0.01; x += dx) s += line(x, y0, x, y1);
    for (let y = y0; y <= y1 + 0.01; y += dy) s += line(x0, y, x1, y);
    return s + "</g>";
  };

  // Q4: right trapezium (10 px = 1 cm): left 13, bottom 8, right 7, slant 10; dashed line splits it into a rectangle + triangle
  const Q4_SHAPE = SVG0(340, 190) +
    "<path d='M90 20 L170 80 L170 150 L90 150 Z'/>" + line(90, 80, 170, 80, " stroke-dasharray='5 4'") +
    "<path d='M90 140 h10 v10 M160 150 v-10 h10'/>" +
    line(62, 22, 62, 148) + "<path d='M57 30 L62 20 L67 30 M57 140 L62 150 L67 140'/>" +
    tx(56, 90, "13 cm", "end", 12) + tx(136, 42, "10 cm", "start", 12) + tx(176, 120, "7 cm", "start", 12) + tx(130, 168, "8 cm", "middle", 12) +
    tx(330, 80, "NOT TO", "end", 10) + tx(330, 93, "SCALE", "end", 10) + "</svg>";

  // Q9: net of a square-based pyramid: square 12 cm, each triangle 7 cm high (80 px = 12 cm)
  const Q9_NET = SVG0(360, 230) +
    "<rect x='110' y='75' width='80' height='80'/>" +
    "<path d='M110 75 L150 28 L190 75 M110 155 L150 202 L190 155 M110 75 L63 115 L110 155 M190 75 L237 115 L190 155'/>" +
    line(193, 115, 234, 115) + "<path d='M199 111 L193 115 L199 119 M228 111 L234 115 L228 119'/>" + "<path d='M190 107 h8 v8'/>" +
    tx(214, 108, "7 cm", "middle", 11) +
    line(112, 145, 188, 145) + "<path d='M118 141 L112 145 L118 149 M182 141 L188 145 L182 149'/>" + tx(150, 140, "12 cm", "middle", 11) +
    tx(350, 100, "NOT TO", "end", 10) + tx(350, 113, "SCALE", "end", 10) + "</svg>";

  // Q11: shape ABCDEFG on a grid; x px = 60 + 30x, y px = 280 − 30y.  A(0,5) B(0,3) C(2,0) D(3,0) E(3,3) F(5,5) G(5,7)
  const Q11_GRID = (function () {
    let s = SVG0(280, 330) + grid(30, 240, 30, 40, 310, 30) + line(25, 280, 255, 280) + line(60, 315, 60, 25) +
      "<path d='M249 276 L257 280 L249 284 M56 31 L60 23 L64 31'/>";
    for (let i = -1; i <= 6; i++) s += tx(60 + 30 * i - (i === 0 ? 6 : 0), 296, i < 0 ? "−" + (-i) : String(i), "middle", 11);
    s += tx(262, 296, "x", "start", 13, true);
    for (let j = 1; j <= 8; j++) s += tx(54, 284 - 30 * j, String(j), "end", 11);
    s += tx(54, 314, "−1", "end", 11) + tx(70, 22, "y", "start", 13, true);
    s += "<polygon points='60,130 60,190 120,280 150,280 150,190 210,130 210,70' stroke-width='2'/>";
    s += tx(64, 124, "A", "start", 13, true) + tx(52, 202, "B", "end", 13, true) + tx(114, 274, "C", "end", 13, true) + tx(156, 274, "D", "start", 13, true) +
      tx(156, 196, "E", "start", 13, true) + tx(216, 136, "F", "start", 13, true) + tx(216, 70, "G", "start", 13, true);
    return s + "</svg>";
  })();

  const LINES = [T("Đường qua F và G", "Line through F and G"), T("Đường qua C và D", "Line through C and D"), T("Đường qua D và E", "Line through D and E"),
    T("Đường qua B và E", "Line through B and E"), T("Đường qua A và F", "Line through A and F"), T("Đường qua A và B", "Line through A and B")];

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Mở ngoặc", "Expanding brackets"), items: [
      { id: "a", marks: 1, ask: T("Mở ngoặc (expand) biểu thức 5x(x + 4).", "Expand the brackets in 5x(x + 4)."),
        think: [T("Nhân 5x với TỪNG số hạng trong ngoặc – có hai số hạng.", "Multiply 5x by EACH term inside the bracket – there are two terms."),
          T("x nhân x viết gọn thế nào? Nhân số với số, chữ với chữ.", "How do you write x times x in short? Numbers with numbers, letters with letters.")],
        links: [L(2, 3, 0), L(2, 3, 1)], fields: [txt("5x(x + 4) =", "5x²+20x", ["5x^2+20x", "20x+5x²", "20x+5x^2"])],
        answer: A("5x × x = 5x² ; 5x × 4 = 20x ; vậy 5x(x + 4) = 5x² + 20x", "5x × x = 5x² ; 5x × 4 = 20x ; so 5x(x + 4) = 5x² + 20x",
          "Bài 2.3, ý 1: nhân số hạng ngoài ngoặc với mọi số hạng trong ngoặc. Ý 2: chữ nhân với chính nó ra bình phương (x × x = x²).",
          "Lesson 2.3, idea 1: multiply the outside term by every term inside. Idea 2: a letter times itself gives a square (x × x = x²).") },
    ] },
    { id: "Q2", topic: T("Chia theo tỉ số ba phần", "Sharing in a three-part ratio"),
      stim: [TXT("Rajiv bán cà phê ba cỡ cốc theo tỉ số (ratio) lớn : vừa : nhỏ = 3 : 9 : 2. Tổng cộng anh bán 238 cốc.",
        "Rajiv sells coffee in three cup sizes in the ratio large : medium : small = 3 : 9 : 2. He sells 238 cups altogether.")],
      items: [
        { id: "a", marks: 2, ask: T("Rajiv bán bao nhiêu cốc cỡ NHỎ?", "How many SMALL cups does Rajiv sell?"),
          think: [T("Tổng cộng tỉ số có bao nhiêu phần?", "How many parts are there in the ratio altogether?"),
            T("Một phần ứng với bao nhiêu cốc? Cốc nhỏ chiếm mấy phần?", "How many cups is one part worth? How many parts are the small cups?")],
          links: [L(12, 2, 0), L(12, 2, 1), L(12, 2, 2)], fields: [num("Cốc nhỏ / Small cups", 34)],
          answer: A("3 + 9 + 2 = 14 phần ; 238 ÷ 14 = 17 cốc mỗi phần ; cốc nhỏ = 2 × 17 = 34 cốc", "3 + 9 + 2 = 14 parts ; 238 ÷ 14 = 17 cups per part ; small = 2 × 17 = 34 cups",
            "Bài 12.2, ý 1–3: cộng số phần, chia tổng cho số phần, rồi nhân với số phần cần tìm. Mark scheme: 1 điểm cho 238 ÷ (3 + 9 + 2) hoặc 17.",
            "Lesson 12.2, ideas 1–3: add the parts, divide the total by the parts, then multiply by the parts you need. Mark scheme: 1 mark for 238 ÷ (3 + 9 + 2) or 17.") },
      ] },
    { id: "Q3", topic: T("Giá trị lớn nhất của một bất đẳng thức", "The greatest value in an inequality"), items: [
      { id: "a", marks: 1, ask: T("Cho bất đẳng thức (inequality) x ≤ 7. Viết giá trị lớn nhất có thể của x.", "Here is an inequality: x ≤ 7. Write down the greatest possible value of x."),
        think: [T("Dấu ≤ đọc là gì? Có gạch dưới nghĩa là điểm đầu có được lấy không?", "How do you read ≤? Does the line underneath mean the end value is allowed?")],
        links: [L(2, 6, 0), L(2, 6, 1)], fields: [num("x =", 7)],
        answer: A("x ≤ 7 nghĩa là x nhỏ hơn HOẶC BẰNG 7, nên giá trị lớn nhất là x = 7", "x ≤ 7 means x is less than OR EQUAL TO 7, so the greatest value is x = 7",
          "Bài 2.6, ý 1: ≤ là 'nhỏ hơn hoặc bằng'. Ý 2: trên trục số, ≤ dùng vòng tròn đặc – số đó được lấy.",
          "Lesson 2.6, idea 1: ≤ means 'less than or equal to'. Idea 2: on a number line ≤ uses a filled circle – that number is included.") },
    ] },
    { id: "Q4", topic: T("Diện tích hình ghép", "Area of a compound shape"),
      stim: [TXT("Một hình ghép (compound shape) gồm một hình chữ nhật và một tam giác. Anastasia muốn tính diện tích của hình.",
        "A compound shape is made of a rectangle and a triangle. Anastasia wants to work out its area."),
        SVG(Q4_SHAPE, "Cạnh trái 13 cm, đáy 8 cm, cạnh phải 7 cm, cạnh nghiêng 10 cm; hai góc dưới vuông; nét đứt chia hình (không đúng tỉ lệ)",
          "Left side 13 cm, bottom 8 cm, right side 7 cm, sloping side 10 cm; both bottom corners are right angles; the dashed line splits the shape (not to scale)")],
      items: [
        { id: "a", marks: 1, ask: T("Độ dài nào Anastasia KHÔNG cần dùng?", "Which side length does she NOT need to use?"),
          think: [T("Diện tích hình chữ nhật cần chiều dài và chiều rộng. Diện tích tam giác cần đáy và chiều cao VUÔNG GÓC.", "A rectangle's area needs its length and width. A triangle's area needs a base and a PERPENDICULAR height."),
            T("Chiều cao của tam giác phía trên tính từ hai cạnh đứng thế nào? Cạnh nào nghiêng, không vuông góc với đáy?", "How do you get the height of the top triangle from the two upright sides? Which side slopes and is not perpendicular to a base?")],
          links: [L(15, 2, 0), L(15, 2, 2)], fields: [mc("Không cần / Not needed", ["7 cm", "8 cm", "10 cm", "13 cm"], 2)],
          answer: A("Chữ nhật 8 × 7 = 56 cm² ; tam giác ½ × 8 × (13 − 7) = 24 cm² ; tổng 80 cm². Không cần cạnh nghiêng 10 cm.",
            "Rectangle 8 × 7 = 56 cm² ; triangle ½ × 8 × (13 − 7) = 24 cm² ; total 80 cm². The sloping 10 cm side is not needed.",
            "Bài 15.2, ý 1: dùng chiều cao vuông góc, không dùng cạnh bên nghiêng. Ý 3: cả hình là hình thang ½ × (13 + 7) × 8 = 80 cm² – cũng không cần cạnh nghiêng.",
            "Lesson 15.2, idea 1: use the perpendicular height, not the sloping side. Idea 3: the whole shape is a trapezium ½ × (13 + 7) × 8 = 80 cm² – again no sloping side.") },
      ] },
    { id: "Q5", topic: T("Bình phương và căn bậc hai", "Squares and square roots"),
      stim: [TXT("Gabriella nói: 'Mình lấy một số, bình phương nó lên và được 169.'", "Gabriella says: 'I start with a number, I square it and the answer is 169.'")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm HAI số mà Gabriella có thể đã lấy lúc đầu (viết cách nhau bằng dấu phẩy).", "Find the TWO numbers Gabriella could have started with (separate them with a comma)."),
          think: [T("Số nào nhân với chính nó được 169? Dùng nút căn bậc hai trên máy tính.", "Which number times itself gives 169? Use the square root key on your calculator."),
            T("Một số âm nhân với chính nó cho kết quả âm hay dương?", "A negative number times itself – is the result negative or positive?")],
          links: [L(1, 3, 0), L(1, 2, 1)], fields: [txt("Hai số / Two numbers", "13,-13", ["-13,13", "±13", "+-13"])],
          answer: A("√169 = 13 và (−13)² = 169 cũng đúng, nên hai số là 13, −13 (viết gọn ±13)", "√169 = 13 and (−13)² = 169 too, so the two numbers are 13, −13 (or ±13)",
            "Bài 1.3, ý 1: một số dương có hai căn bậc hai, một dương một âm. Bài 1.2, ý 2: âm × âm = dương.",
            "Lesson 1.3, idea 1: a positive number has two square roots, one positive and one negative. Lesson 1.2, idea 2: negative × negative = positive.") },
      ] },
    { id: "Q6", topic: T("Xác suất của biến cố đối", "Probability of an event not happening"),
      stim: [TXT("Một bình chỉ có hoa trắng, đỏ hoặc hồng. Lấy ngẫu nhiên một bông. Bảng cho xác suất (probability) của mỗi màu.",
        "A vase holds only white, red or pink flowers. One flower is picked at random. The table gives the probability of each colour."),
        { type: "table", caption: T("Xác suất mỗi màu", "Probability of each colour"), head: [T("Trắng", "White"), T("Đỏ", "Red"), T("Hồng", "Pink")], rows: [["0.15", "0.05", "0.8"]] }],
      items: [
        { id: "a", marks: 1, ask: T("Tìm xác suất KHÔNG lấy được hoa đỏ.", "Find the probability of NOT picking a red flower."),
          think: [T("Tổng xác suất của mọi kết quả bằng bao nhiêu?", "What do the probabilities of all outcomes add up to?"),
            T("'Không đỏ' là biến cố đối của 'đỏ'.", "'Not red' is the complement of 'red'.")],
          links: [L(13, 1, 1), L(13, 1, 0)], fields: [num("P(không đỏ / not red)", 0.95)],
          answer: A("P(không đỏ) = 1 − 0.05 = 0.95 (hoặc 0.15 + 0.8 = 0.95 ; 19/20 ; 95% cũng được)", "P(not red) = 1 − 0.05 = 0.95 (or 0.15 + 0.8 = 0.95 ; 19/20 ; 95% is also accepted)",
            "Bài 13.1, ý 2: P(A') = 1 − P(A). Ý 1: tổng xác suất của mọi kết quả bằng 1.", "Lesson 13.1, idea 2: P(A') = 1 − P(A). Idea 1: the probabilities of all outcomes add up to 1.") },
      ] },
    { id: "Q7", topic: T("Đổi chủ thể của công thức", "Changing the subject of a formula"), items: [
      { id: "a", marks: 2, ask: T("Biến đổi công thức (formula) m = (x + y)/2 để x là chủ thể (subject).", "Rearrange the formula m = (x + y)/2 to make x the subject."),
        think: [T("Việc cuối cùng làm với x + y là chia 2. Phép tính ngược của nó là gì? Làm ở cả hai vế.", "The last thing done to x + y is dividing by 2. What is the inverse? Do it to both sides."),
          T("Sau đó còn y đang được cộng vào x – gỡ nó ra bằng phép ngược.", "Then y is still added to x – undo that with the inverse operation.")],
        links: [L(2, 2, 3), L(9, 4, 3)], fields: [txt("x =", "2m-y", ["-y+2m", "2×m-y", "m×2-y"])],
        answer: A("Nhân hai vế với 2: 2m = x + y ; trừ y ở hai vế: x = 2m − y", "Multiply both sides by 2: 2m = x + y ; subtract y from both sides: x = 2m − y",
          "Bài 2.2, ý 4: đổi chủ thể bằng phép toán ngược, làm ở cả hai vế. Mark scheme: 1 điểm cho bước đầu đúng (2m = x + y).",
          "Lesson 2.2, idea 4: change the subject with inverse operations done to both sides. Mark scheme: 1 mark for a correct first step (2m = x + y).") },
    ] },
    { id: "Q8", topic: T("Biểu thức cho chu vi", "An expression for a perimeter"),
      stim: [TXT("Chiều rộng của một hình chữ nhật là biểu thức (expression) x + 3 (cm). Chiều dài gấp đôi chiều rộng.",
        "The width of a rectangle is the expression x + 3 (in cm). The length is twice the width.")],
      items: [
        { id: "a", marks: 2, ask: T("Viết biểu thức theo x cho chu vi (perimeter) hình chữ nhật, ở dạng tối giản (simplest form).", "Find an expression in x for the perimeter of the rectangle, in its simplest form."),
          think: [T("Viết chiều dài thành biểu thức: gấp đôi (x + 3) là gì? Đặt ngoặc!", "Write the length as an expression: twice (x + 3) is what? Use brackets!"),
            T("Chu vi = tổng bốn cạnh: hai chiều dài và hai chiều rộng. Mở ngoặc rồi gộp số hạng đồng dạng.", "Perimeter = all four sides: two lengths and two widths. Expand, then collect like terms.")],
          links: [L(2, 1, 2), L(2, 3, 0), L(2, 3, 4)], fields: [txt("Chu vi / Perimeter (cm)", "6x+18", ["18+6x", "6(x+3)", "6(3+x)"])],
          answer: A("Dài = 2(x + 3) = 2x + 6 ; chu vi = 2(2x + 6) + 2(x + 3) = 4x + 12 + 2x + 6 = 6x + 18 cm", "Length = 2(x + 3) = 2x + 6 ; perimeter = 2(2x + 6) + 2(x + 3) = 4x + 12 + 2x + 6 = 6x + 18 cm",
            "Bài 2.1, ý 3: muốn nhân cả tổng thì đặt ngoặc. Bài 2.3, ý 1 và ý 5: mở ngoặc rồi gộp số hạng đồng dạng. Mark scheme: 1 điểm nếu biểu thức đúng nhưng chưa gọn.",
            "Lesson 2.1, idea 3: brackets are needed to multiply a whole sum. Lesson 2.3, ideas 1 and 5: expand, then collect like terms. Mark scheme: 1 mark for a correct expression not simplified.") },
      ] },
    { id: "Q9", topic: T("Diện tích toàn phần hình chóp", "Surface area of a pyramid"),
      stim: [TXT("Hình vẽ là hình khai triển (net) của một hình chóp (pyramid) đáy vuông. Đỉnh của hình chóp nằm ngay trên tâm của đáy.",
        "The drawing is the net of a square-based pyramid. The top vertex is directly above the centre of the base."),
        SVG(Q9_NET, "Đáy vuông cạnh 12 cm; mỗi tam giác có chiều cao 7 cm (không đúng tỉ lệ)", "Square base of side 12 cm; each triangle is 7 cm high (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tính diện tích toàn phần (surface area) của hình chóp.", "Calculate the total surface area of the pyramid."),
          think: [T("Hình khai triển có những mặt nào? Đếm hình vuông và tam giác.", "Which faces does the net have? Count the squares and the triangles."),
            T("Diện tích mỗi tam giác = ½ × đáy × chiều cao. Bốn tam giác bằng nhau.", "Each triangle's area = ½ × base × height. The four triangles are the same.")],
          links: [L(15, 4, 3), L(15, 4, 4), L(15, 4, 0)], fields: [num("cm²", 312, 0, "cm²")],
          answer: A("Đáy 12 × 12 = 144 cm² ; mỗi tam giác ½ × 12 × 7 = 42 cm², bốn cái là 168 cm² ; tổng 144 + 168 = 312 cm²",
            "Base 12 × 12 = 144 cm² ; each triangle ½ × 12 × 7 = 42 cm², four of them make 168 cm² ; total 144 + 168 = 312 cm²",
            "Bài 15.4, ý 4: hình chóp đáy vuông có 1 hình vuông và 4 tam giác bằng nhau. Ý 5: tam giác = ½ × cạnh đáy × đường cao mặt bên. Mark scheme: 1 điểm khi thấy 42, 168 hoặc 144.",
            "Lesson 15.4, idea 4: a square-based pyramid has 1 square and 4 equal triangles. Idea 5: triangle = ½ × base edge × slant height. Mark scheme: 1 mark for 42, 168 or 144 seen.") },
      ] },
    { id: "Q10", topic: T("Bộ thẻ số: xác suất thực nghiệm và bảng không gian mẫu","Number cards: experimental probability and a sample space"),
      stim: [TXT("Yuri có bốn bộ thẻ số A, B, C, D.", "Yuri has four sets of number cards, A, B, C and D."),
        { type: "table", caption: T("Các thẻ trong mỗi bộ", "The cards in each set"), head: [T("Bộ", "Set"), T("Các số trên thẻ", "Numbers on the cards")],
          rows: [["A", "1, 2, 3, 4"], ["B", "1, 2, 3"], ["C", "1, 1, 2"], ["D", "1, 2, 3, 3, 4"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Yuri chọn MỘT bộ. Anh rút ngẫu nhiên một thẻ rồi bỏ lại, làm 600 lần với cùng bộ đó, và rút được số 1 tất cả 118 lần. Yuri nhiều khả năng đã chọn bộ nào?",
          "Yuri chooses ONE set. He picks a card at random and puts it back, 600 times from the same set, and gets the number 1 a total of 118 times. Which set is he most likely to have chosen?"),
          think: [T("Tính xác suất thực nghiệm (experimental probability) của số 1: 118 chia cho mấy?", "Work out the experimental probability of a 1: 118 divided by what?"),
            T("Với mỗi bộ, xác suất lý thuyết rút được số 1 là bao nhiêu? Bộ nào gần nhất?", "For each set, what is the theoretical probability of a 1? Which is closest?")],
          links: [L(13, 2, 0), L(13, 2, 1), L(13, 2, 3)], fields: [mc("Bộ / Set", ["A", "B", "C", "D"], 3)],
          answer: A("118 ÷ 600 ≈ 0.197 ≈ 1/5. Lý thuyết: A 1/4 ; B 1/3 ; C 2/3 ; D 1/5. Gần nhất là bộ D.",
            "118 ÷ 600 ≈ 0.197 ≈ 1/5. Theory: A 1/4 ; B 1/3 ; C 2/3 ; D 1/5. The closest is set D.",
            "Bài 13.2, ý 1: xác suất thực nghiệm = số lần xảy ra ÷ số lần thử. Ý 2: xác suất lý thuyết = số thẻ ghi 1 ÷ số thẻ. Ý 4: thử nhiều lần thì hai số này gần nhau.",
            "Lesson 13.2, idea 1: experimental probability = times it happened ÷ trials. Idea 2: theoretical probability = cards showing 1 ÷ number of cards. Idea 4: with many trials the two get close.") },
        { id: "b", marks: 2, ask: T("Yuri rút ngẫu nhiên một thẻ từ bộ A và một thẻ từ bộ C rồi cộng hai số. Hoàn thành bảng không gian mẫu (sample space diagram): điền hai số còn thiếu ở hàng tiêu đề bộ C và mọi ô tổng.",
          "Yuri picks one card at random from set A and one from set C and adds the two numbers. Complete the sample space diagram: the two missing set C headings and every total."),
          stim: [{ type: "table", caption: T("Bảng Yuri mới bắt đầu (cột = bộ C, hàng = bộ A)", "Yuri's diagram so far (columns = set C, rows = set A)"),
            head: ["+", "1", "…", "…"], rows: [["1", "", "", ""], ["2", "", "", ""], ["3", "4", "", ""], ["4", "", "", ""]], rowHead: true }],
          think: [T("Hàng tiêu đề phải có MỌI thẻ của bộ C, kể cả hai thẻ cùng số.", "The heading row must show EVERY card of set C, even two cards with the same number."),
            T("Mỗi ô = số ở đầu hàng + số ở đầu cột. Bảng có bao nhiêu ô?", "Each cell = the row heading + the column heading. How many cells does the diagram have?")],
          links: [L(13, 1, 3), L(13, 1, 4)],
          scheme: [P("Hàng tiêu đề bộ C là 1, 1, 2 (hai thẻ số 1 là hai cột riêng)", "The set C headings are 1, 1, 2 (the two 1-cards are separate columns)", ["1, 1, 2", "1 1 2", "two 1", "hai thẻ", "hai số 1"]),
            P("Đủ 12 ô tổng đúng: hàng 1: 2, 2, 3 ; hàng 2: 3, 3, 4 ; hàng 3: 4, 4, 5 ; hàng 4: 5, 5, 6 (8 ô đúng trở lên được 1 điểm)",
              "All 12 totals right: row 1: 2, 2, 3 ; row 2: 3, 3, 4 ; row 3: 4, 4, 5 ; row 4: 5, 5, 6 (8 or more right earns 1 mark)", ["2 2 3", "3 3 4", "4 4 5", "5 5 6", "2, 2, 3", "5, 5, 6"])],
          answer: A("Tiêu đề bộ C: 1, 1, 2. Hàng 1: 2, 2, 3 ; hàng 2: 3, 3, 4 ; hàng 3: 4, 4, 5 ; hàng 4: 5, 5, 6.",
            "Set C headings: 1, 1, 2. Row 1: 2, 2, 3 ; row 2: 3, 3, 4 ; row 3: 4, 4, 5 ; row 4: 5, 5, 6.",
            "Bài 13.1, ý 4: liệt kê có hệ thống bằng bảng – 4 thẻ × 3 thẻ = 12 kết quả đồng khả năng. Ý 5: hai thẻ cùng ghi 1 vẫn là hai kết quả khác nhau. Mark scheme: 8 ô đúng trở lên được 1 điểm; cột theo thứ tự nào cũng được.",
            "Lesson 13.1, idea 4: list systematically in a table – 4 cards × 3 cards = 12 equally likely outcomes. Idea 5: two cards both showing 1 are still two different outcomes. Mark scheme: 8 or more right earns 1 mark; the columns may be in any order.") },
        { id: "c", marks: 1, ask: T("Tìm xác suất tổng hai thẻ bằng 3 (câu (b)(ii) của đề).", "Find the probability that the two cards add up to 3 (part (b)(ii) of the paper)."),
          think: [T("Đếm trong bảng của em: bao nhiêu ô có tổng 3? Bảng có tất cả bao nhiêu ô?", "Count in your diagram: how many cells show a total of 3? How many cells are there altogether?")],
          links: [L(13, 1, 2)], fields: [num("P(tổng = 3 / total = 3)", 0.25)],
          answer: A("Có 3 ô tổng bằng 3 trong 12 ô: P = 3/12 = 1/4 = 0.25", "3 of the 12 cells show a total of 3: P = 3/12 = 1/4 = 0.25",
            "Bài 13.1, ý 3: P = số kết quả thuận lợi / tổng số kết quả. Ô (1 ; 2), (2 ; 1), (2 ; 1) – nhớ đếm cả hai thẻ số 1.",
            "Lesson 13.1, idea 3: P = number of successful outcomes / total outcomes. Cells (1 ; 2), (2 ; 1), (2 ; 1) – remember both 1-cards.") },
      ] },
    { id: "Q11", topic: T("Phương trình đường thẳng trên lưới", "Equations of lines on a grid"),
      stim: [TXT("Hình ABCDEFG được vẽ trên lưới ô vuông có trục.", "Shape ABCDEFG is drawn on a grid with axes."),
        SVG(Q11_GRID, "A ở (0 ; 5), B ở (0 ; 3), C ở (2 ; 0), D ở (3 ; 0), E ở (3 ; 3), F ở (5 ; 5), G ở (5 ; 7)",
          "A is at (0 ; 5), B at (0 ; 3), C at (2 ; 0), D at (3 ; 0), E at (3 ; 3), F at (5 ; 5), G at (5 ; 7)")],
      items: [
        { id: "a", marks: 2, ask: T("Ghép mỗi phương trình (equation) với đúng đường thẳng.", "Match each equation to the correct line."),
          think: [T("Đường x = một số là đường thẳng đứng: mọi điểm trên nó có cùng hoành độ. Đường y = một số là đường nằm ngang.", "A line x = number is vertical: every point on it has the same first number. A line y = number is horizontal."),
            T("Với mỗi phương trình, tìm hai điểm của hình có số tương ứng đúng bằng số đó.", "For each equation, find the two points of the shape whose matching number is exactly that value.")],
          links: [L(14, 4, 0), L(11, 3, 1)],
          fields: [mc("y = 3", LINES, 3), mc("x = 0", LINES, 5), mc("x = 5", LINES, 0), mc("y = 0", LINES, 1)],
          answer: A("y = 3 → qua B và E ; x = 0 → qua A và B ; x = 5 → qua F và G ; y = 0 → qua C và D", "y = 3 → through B and E ; x = 0 → through A and B ; x = 5 → through F and G ; y = 0 → through C and D",
            "Bài 14.4, ý 1: đường thẳng đứng có phương trình x = số, đường nằm ngang có phương trình y = số. Bài 11.3, ý 2: m = 0 thì đường nằm ngang. Mark scheme: 2 hoặc 3 đúng được 1 điểm.",
            "Lesson 14.4, idea 1: a vertical line has equation x = number, a horizontal line y = number. Lesson 11.3, idea 2: m = 0 gives a horizontal line. Mark scheme: 2 or 3 right earn 1 mark.") },
        { id: "b", marks: 1, ask: T("Viết phương trình của đường thẳng đi qua E và F.", "Write down the equation of the line through E and F."),
          think: [T("Đọc vị trí E và F. Em thấy điều gì giống nhau giữa hai số của mỗi điểm?", "Read where E and F are. What do you notice about the two numbers of each point?"),
            T("Đi từ E đến F: sang phải bao nhiêu, lên bao nhiêu? Đường có đi qua điểm (0 ; 0) không?", "Going from E to F: how far right, how far up? Does the line pass through the origin?")],
          links: [L(14, 4, 4), L(11, 3, 1)], fields: [txt("Phương trình / Equation", "y=x", ["x=y", "y=1x"])],
          answer: A("E (3 ; 3) và F (5 ; 5): mỗi điểm có hai số bằng nhau, gradient 1, cắt trục tại 0 → y = x", "E (3 ; 3) and F (5 ; 5): each point has two equal numbers, gradient 1, through the origin → y = x",
            "Bài 14.4, ý 5: đường chéo y = x gồm các điểm có hai tọa độ bằng nhau. Bài 11.3, ý 2: x tăng 1 thì y tăng 1 nên m = 1, c = 0.",
            "Lesson 14.4, idea 5: the diagonal line y = x holds the points whose two coordinates are equal. Lesson 11.3, idea 2: x up 1 gives y up 1, so m = 1 and c = 0.") },
      ] },
    { id: "Q12", topic: T("Biến cố chẵn – lẻ", "Even and odd outcomes"),
      stim: [TXT("Mia viết năm số tự nhiên (whole numbers). Cô chọn ngẫu nhiên một số. Biến cố E: chọn được số chẵn. Biến cố O: chọn được số lẻ.",
        "Mia writes down five whole numbers. She picks one of them at random. Outcome E: she picks an even number. Outcome O: she picks an odd number.")],
      items: [
        { id: "a", marks: 1, ask: T("Mỗi câu chắc chắn đúng, có thể đúng hay chắc chắn sai? (1) E có khả năng xảy ra hơn O. (2) E và O có thể xảy ra cùng lúc.",
          "Is each statement must be true, could be true or must be false? (1) Outcome E is more likely than outcome O. (2) E and O can happen at the same time."),
          think: [T("Câu (1): ta không biết Mia viết những số nào. Thử một bộ năm số nhiều số chẵn, rồi một bộ nhiều số lẻ.", "Statement (1): we do not know Mia's numbers. Try five numbers with mostly even ones, then five with mostly odd ones."),
            T("Câu (2): một số có thể vừa chẵn vừa lẻ không?", "Statement (2): can one number be both even and odd?")],
          links: [X(13, 1), L(13, 1, 2)], fields: [mc("(1) E có khả năng hơn O / E more likely than O", MUST, 1), mc("(2) E và O cùng lúc / E and O together", MUST, 2)],
          answer: A("(1) Có thể đúng: 2, 4, 6, 8, 1 thì E dễ xảy ra hơn, còn 1, 3, 5, 7, 2 thì không. (2) Chắc chắn sai: một số không thể vừa chẵn vừa lẻ.",
            "(1) Could be true: with 2, 4, 6, 8, 1 E is more likely, with 1, 3, 5, 7, 2 it is not. (2) Must be false: a number cannot be both even and odd.",
            "Mở rộng 13.1: hai biến cố loại trừ nhau không thể xảy ra cùng lúc; câu có trường hợp đúng và trường hợp sai thì chỉ 'có thể đúng'. Bài 13.1, ý 3: P(E) = số số chẵn / 5. Cả hai câu đúng mới được điểm.",
            "Going further 13.1: mutually exclusive events cannot happen together; a statement true in some cases and false in others only 'could be true'. Lesson 13.1, idea 3: P(E) = even numbers / 5. Both must be right for the mark.") },
      ] },
  ] });
})();
