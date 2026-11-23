// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2022, 3142_02, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2022_p2_qp.pdf + stage8_2022_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 1–12 (part "a"). Questions 13–22 live in pt8-2022-p2-b.js.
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
  const TF = [T("Đúng", "True"), T("Sai", "False")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2022-p2"; });
  if (!ex) { ex = { id: "pt8-2022-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2022)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2022)");
  ex.note = T("Đề thật của Cambridge: 22 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (thước, thước đo góc); giấy can không bắt buộc.",
    "A real Cambridge paper: 22 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (ruler, protractor); tracing paper optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const arrowUp = function (x, y) { return "<path d='M" + (x - 4) + " " + (y + 9) + " L" + x + " " + y + " L" + (x + 4) + " " + (y + 9) + " Z' fill='currentColor'/>"; };

  // Q8: a two-step function machine with two empty boxes
  const Q8_MACHINE = SVG0(420, 60) +
    tx(8, 35, "Input (x) →") + "<rect x='92' y='12' width='62' height='36'/>" + tx(172, 35, "→", "middle") +
    "<rect x='190' y='12' width='62' height='36'/>" + tx(262, 35, "→ Output (y)") + "</svg>";

  // Q11: possibility diagram, spinner B (1–5) across, spinner A (1–3) up
  const Q11_DOTS = (function () {
    let s = SVG0(270, 150) + "<path d='M112 12 V100 H242'/>";
    for (let a = 1; a <= 3; a++) {
      s += tx(104, 90 - 25 * (a - 1), String(a), "end", 12);
      for (let b = 1; b <= 5; b++) s += "<circle cx='" + (128 + 25 * (b - 1)) + "' cy='" + (86 - 25 * (a - 1)) + "' r='2.5' fill='currentColor'/>";
    }
    for (let b = 1; b <= 5; b++) s += tx(128 + 25 * (b - 1), 118, String(b), "middle", 12);
    return s + tx(10, 65, "Spinner A", "start", 12) + tx(178, 140, "Spinner B", "middle", 12) + "</svg>";
  })();

  // Q12: A (60,110); bearing of B from A is 105°, |AB| = 200; bearing of C from B is 83°, |BC| = 180.
  // So at C the angle from North anticlockwise to CB is 97° and the bearing of B from C is 263°.
  const Q12_MAP = SVG0(480, 190) +
    "<path d='M60 110 V22 M253.2 161.8 V40 M431.8 139.8 V40'/>" + arrowUp(60, 18) + arrowUp(253.2, 36) + arrowUp(431.8, 36) +
    tx(60, 12, "North", "middle", 12) + tx(253.2, 30, "North", "middle", 12) + tx(431.8, 30, "North", "middle", 12) +
    "<path d='M60 110 L253.2 161.8 L431.8 139.8'/>" +
    "<path d='M431.8 113.8 A26 26 0 0 0 406 143' stroke-width='1'/>" + tx(400, 117, "97°", "middle", 11) +
    tx(54, 126, "A", "end", 14, true) + tx(253.2, 180, "B", "middle", 14, true) + tx(440, 156, "C", "start", 14, true) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–12", "Questions 1–12"), questions: [
    { id: "Q1", topic: T("Số nguyên thỏa mãn bất đẳng thức", "Integers that fit an inequality"), items: [
      { id: "a", marks: 1, ask: T("x là một số nguyên (integer) và x < 8. Viết hai giá trị có thể có của x.", "x is an integer and x < 8. Write down two possible values of x."),
        think: [T("Dấu < nghĩa là x có được bằng 8 không?", "Does the sign < let x be equal to 8?"),
          T("Số nguyên gồm cả số 0 và số âm. Có bao nhiêu số nguyên nhỏ hơn 8?", "Integers include 0 and the negative whole numbers. How many integers are less than 8?")],
        links: [L(2, 6, 3), L(2, 6, 0), L(1, 3, 4)],
        scheme: [P("Hai số nguyên KHÁC nhau, mỗi số nhỏ hơn 8 (ví dụ 7 và 0, hoặc −7); không được viết 8 hay số thập phân",
          "Two DIFFERENT integers, each less than 8 (e.g. 7 and 0, or −7); not 8 and not a decimal",
          ["integer", "số nguyên", "less than 8", "nhỏ hơn 8", "−1", "-1", "−7", "-7"])],
        answer: A("Ví dụ: x = 7 hoặc x = 0 (cũng được: 6, 1, −3, −7 …). Không được lấy 8 vì dấu < không gồm 8.",
          "For example: x = 7 or x = 0 (also fine: 6, 1, −3, −7 …). 8 is not allowed because < does not include 8.",
          "Bài 2.6, ý 1: < là \"nhỏ hơn\" (không bằng). Ý 4: kiểm tra điểm đầu, điểm cuối có được lấy không. Bài 1.3, ý 5: số nguyên gồm cả số âm và 0. Mọi cặp số nguyên khác nhau nhỏ hơn 8 đều được điểm.",
          "Lesson 2.6, idea 1: < means \"less than\" (not equal). Idea 4: check whether the end point is included. Lesson 1.3, idea 5: integers include negatives and 0. Any two different integers below 8 earn the mark.") },
    ] },
    { id: "Q2", topic: T("Đối xứng quay của lục giác đều", "Rotational symmetry of a regular hexagon"), items: [
      { id: "a", marks: 1, ask: T("Viết bậc đối xứng quay (order of rotational symmetry) của hình lục giác đều.", "Write down the order of rotational symmetry of a regular hexagon."),
        think: [T("Tưởng tượng quay hình một vòng quanh tâm: có bao nhiêu vị trí hình trông y hệt lúc đầu?", "Imagine turning the shape one full turn about its centre: in how many positions does it look exactly as it started?"),
          T("Với đa giác đều, bậc đối xứng quay liên quan đến số cạnh thế nào? Lục giác có mấy cạnh?", "For a regular polygon, how is the order linked to the number of sides? How many sides does a hexagon have?")],
        links: [L(8, 1, 0), X(8, 1)], fields: [num("Bậc / Order", 6)],
        answer: A("Lục giác đều có 6 cạnh bằng nhau, quay mỗi lần 360° ÷ 6 = 60° hình lại trùng khít. Bậc đối xứng quay là 6",
          "A regular hexagon has 6 equal sides; every turn of 360° ÷ 6 = 60° fits it onto itself. The order of rotational symmetry is 6",
          "Bài 8.1, ý 1: đa giác đều n cạnh có đối xứng quay bậc n. Mở rộng 8.1: bậc n nghĩa là trong một vòng quay có n vị trí hình trông y hệt ban đầu.",
          "Lesson 8.1, idea 1: a regular polygon with n sides has rotational symmetry of order n. Going further 8.1: order n means n positions in one full turn where it looks the same.") },
    ] },
    { id: "Q3", topic: T("Chủ thể của công thức", "The subject of a formula"), items: [
      { id: "a", marks: 1, ask: T("Chữ cái nào là chủ thể (subject) của công thức at − v = u?", "Which letter is the subject of the formula at − v = u?"),
        think: [T("Chủ thể là chữ đứng MỘT MÌNH ở một vế của dấu bằng.", "The subject is the letter that stands ON ITS OWN on one side of the equals sign."),
          T("Nhìn cả hai vế, không chỉ vế trái: vế nào chỉ có một chữ cái?", "Look at both sides, not only the left: which side has a single letter?")],
        links: [L(2, 2, 2), L(2, 2, 3)], fields: [mc("Chủ thể / Subject", ["a", "t", "u", "v"], 2)],
        answer: A("u đứng một mình ở vế phải (u = at − v), nên u là chủ thể.", "u is on its own on the right-hand side (u = at − v), so u is the subject.",
          "Bài 2.2, ý 3: biến đứng một mình là đại lượng được tính – đó là chủ thể. Công thức viết ngược (at − v = u) vẫn có chủ thể là u.",
          "Lesson 2.2, idea 3: the letter on its own is the quantity being worked out – the subject. Written the other way round (at − v = u), the subject is still u.") },
    ] },
    { id: "Q4", topic: T("Xác suất của biến cố đối", "Probability of an event not happening"),
      stim: [TXT("Một túi chỉ có các thẻ màu đỏ, xanh lá hoặc xanh dương. Lấy ngẫu nhiên một thẻ. Bảng cho xác suất lấy được mỗi màu.",
        "A bag holds only red, green or blue counters. One counter is picked at random. The table gives the probability of each colour."),
        { type: "table", caption: T("Xác suất mỗi màu", "Probability of each colour"), head: [T("Đỏ", "Red"), T("Xanh lá", "Green"), T("Xanh dương", "Blue")], rows: [["0.05", "0.3", "0.65"]] }],
      items: [
        { id: "a", marks: 1, ask: T("Tìm xác suất KHÔNG lấy được thẻ xanh dương.", "Find the probability of NOT picking a blue counter."),
          think: [T("Tổng xác suất của mọi kết quả bằng bao nhiêu?", "What do the probabilities of all the outcomes add up to?"),
            T("\"Không xanh dương\" nghĩa là lấy được màu nào? Hoặc dùng 1 − P(xanh dương).", "\"Not blue\" means which colours? Or use 1 − P(blue).")],
          links: [L(13, 1, 1), L(13, 1, 0)], fields: [num("P(không xanh dương / not blue)", 0.35)],
          answer: A("1 − 0.65 = 0.35 (hoặc 0.05 + 0.3 = 0.35). Viết 7/20 hay 35% cũng đúng.", "1 − 0.65 = 0.35 (or 0.05 + 0.3 = 0.35). 7/20 or 35% is also right.",
            "Bài 13.1, ý 2: P(A không xảy ra) = 1 − P(A). Ý 1: tổng xác suất mọi kết quả bằng 1.",
            "Lesson 13.1, idea 2: P(not A) = 1 − P(A). Idea 1: the probabilities of all outcomes add up to 1.") },
      ] },
    { id: "Q5", topic: T("Quan hệ giữa các tứ giác", "How quadrilaterals are related"), items: [
      { id: "a", marks: 1, ask: T("Mỗi câu sau về tứ giác (quadrilateral) đúng hay sai? (Đề yêu cầu đánh dấu mọi câu đúng.)", "Is each statement about quadrilaterals true or false? (The paper asks you to tick every correct one.)"),
        think: [T("Câu \"Mọi P đều là Q\" đúng khi MỌI tính chất của Q đều có ở P. Ví dụ: hình chữ nhật cần gì? Hình vuông có đủ không?", "\"All P are Q\" is true when every P has ALL the properties of Q. E.g. what does a rectangle need? Does a square have it all?"),
          T("Để thấy một câu sai, chỉ cần MỘT ví dụ ngược: một hình thoi không có góc vuông thì sao?", "To show a statement is false you need just ONE counter-example: what about a rhombus with no right angles?")],
        links: [L(8, 1, 4), L(8, 1, 2)],
        fields: [mc("Mọi hình vuông đều là hình chữ nhật / All squares are rectangles", TF, 0),
          mc("Mọi hình thoi đều là hình vuông / All rhombuses are squares", TF, 1),
          mc("Mọi hình bình hành đều là hình thoi / All parallelograms are rhombuses", TF, 1),
          mc("Mọi hình chữ nhật đều là hình bình hành / All rectangles are parallelograms", TF, 0)],
        answer: A("Đúng (hình vuông có 4 góc vuông) ; Sai (hình thoi có thể không có góc vuông) ; Sai (hình bình hành có thể có hai cạnh kề khác nhau) ; Đúng (hình chữ nhật có hai cặp cạnh song song).",
          "True (a square has 4 right angles) ; False (a rhombus need not have right angles) ; False (a parallelogram can have unequal neighbouring sides) ; True (a rectangle has two pairs of parallel sides).",
          "Bài 8.1, ý 5: hình vuông là hình chữ nhật đặc biệt và hình thoi đặc biệt; hình thoi là hình bình hành đặc biệt. Ý 3: hình chữ nhật là hình bình hành có thêm 4 góc vuông. Phải đúng cả bốn mới được điểm.",
          "Lesson 8.1, idea 5: a square is a special rectangle and a special rhombus; a rhombus is a special parallelogram. Idea 3: a rectangle is a parallelogram with 4 right angles. All four must be right for the mark.") },
    ] },
    { id: "Q6", topic: T("Cộng hỗn số: so sánh hai cách làm", "Adding mixed numbers: comparing two methods"),
      stim: [TXT("Jamila và Yuri đều tính đúng 4 3/8 + 2 3/5 mà không dùng máy tính. Đây là bài làm của hai bạn.", "Jamila and Yuri both work out 4 3/8 + 2 3/5 correctly without a calculator. Here is their working."),
        { type: "table", caption: T("Hai cách làm", "Two methods"), head: [T("Cách của Jamila", "Jamila's working"), T("Cách của Yuri", "Yuri's working")],
          rows: [["4 3/8 + 2 3/5", "4 3/8 + 2 3/5"], ["= 35/8 + 13/5", "= 4 + 2 + 3/8 + 3/5"], ["= 175/40 + 104/40", "= 6 + 15/40 + 24/40"], ["= 279/40", "= 6 39/40"], ["= 6 39/40", ""]] }],
      items: [
        { id: "a", marks: 1, ask: T("Cách của Yuri ít bước hơn. Nêu MỘT lợi ích khác của cách Yuri so với cách Jamila.", "Yuri's method has fewer steps. Give ANOTHER advantage of Yuri's method over Jamila's."),
          think: [T("So sánh các con số mà mỗi bạn phải nhân, cộng: số nào lớn hơn, khó hơn?", "Compare the numbers each of them has to multiply and add: whose numbers are bigger and harder?"),
            T("Cách nào dễ nhầm hơn khi tính nhẩm? Cách nào phải đổi lại thành hỗn số ở cuối?", "Which method is easier to slip up with in your head? Which one has to change back into a mixed number at the end?")],
          links: [L(7, 3, 2), L(7, 3, 1)],
          scheme: [P("Một lợi ích về độ dễ / độ chính xác: phần nguyên để riêng nên các phân số nhỏ, dễ tính, ít nhầm (không phải nhân 35 × 5, 13 × 8, không phải đổi 279/40 lại)",
            "An advantage about ease or accuracy: the whole numbers are kept apart, so the fractions stay small and easy, with less chance of a mistake (no 35 × 5 or 13 × 8, no changing 279/40 back)",
            ["easier", "dễ", "smaller", "nhỏ", "whole number", "phần nguyên", "mistake", "error", "nhầm", "sai", "accura", "chính xác"])],
          answer: A("Yuri giữ riêng phần nguyên nên chỉ phải làm với các phân số nhỏ (3/8 và 3/5): số nhỏ dễ tính hơn và ít nhầm hơn; cũng không phải đổi phân số lớn 279/40 về hỗn số.",
            "Yuri keeps the whole numbers separate, so he only works with small fractions (3/8 and 3/5): small numbers are easier and there is less chance of an error; he also does not have to change the big fraction 279/40 back.",
            "Bài 7.3, ý 2 và ý 3: hai cách làm với hỗn số – đổi ra phân số, hoặc tách phần nguyên và phần phân số riêng. Cách tách giữ số nhỏ nên dễ và chính xác hơn. Mọi lý do đúng về \"dễ hơn / ít sai hơn\" đều được điểm.",
            "Lesson 7.3, ideas 2 and 3: two methods for mixed numbers – change to fractions, or deal with whole numbers and fractions separately. Splitting keeps the numbers small, so it is easier and more accurate. Any correct reason about ease or accuracy earns the mark.") },
      ] },
    { id: "Q7", topic: T("Lập công thức tính tiền thuê xe đạp", "A formula for the cost of hiring a bike"),
      stim: [TXT("Tiền thuê một chiếc xe đạp gồm: phí cố định $35 CỘNG thêm $20 cho mỗi ngày thuê.", "The cost of hiring a bike is: a fixed charge of $35 PLUS an extra $20 for each day.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết công thức (formula) cho tổng tiền $C khi thuê xe trong d ngày.", "Write a formula for the total cost, $C, of hiring the bike for d days."),
          think: [T("Thuê 1 ngày, 2 ngày, 3 ngày thì trả bao nhiêu? Phần nào thay đổi theo số ngày, phần nào giữ nguyên?", "What do you pay for 1 day, 2 days, 3 days? Which part changes with the number of days and which part stays the same?"),
            T("Một công thức phải có dấu bằng và chữ C ở một vế – chỉ viết biểu thức thì không được điểm.", "A formula needs an equals sign with C on one side – writing only an expression earns no mark.")],
          links: [L(11, 1, 0), L(11, 1, 1), L(2, 2, 2)],
          fields: [txt("Công thức / Formula", "C=35+20d", ["C=20d+35", "C=35+20×d", "C=20×d+35", "35+20d=C", "20d+35=C", "C=35+d×20", "C=20×d+35"])],
          answer: A("Phần cố định 35, mỗi ngày thêm 20 nên d ngày thêm 20d. Công thức: C = 35 + 20d",
            "Fixed part 35, plus 20 for each day, so d days add 20d. Formula: C = 35 + 20d",
            "Bài 11.1, ý 1 và ý 2: tổng = (giá mỗi đơn vị) × (số đơn vị) + phần cố định, như c = 40n + 15. Bài 2.2, ý 3: công thức có dấu bằng; mark scheme không nhận biểu thức 35 + 20d đứng một mình.",
            "Lesson 11.1, ideas 1 and 2: total = (cost per unit) × (number of units) + fixed part, like c = 40n + 15. Lesson 2.2, idea 3: a formula has an equals sign; the mark scheme does not accept the expression 35 + 20d on its own.") },
      ] },
    { id: "Q8", topic: T("Máy hàm số và bảng giá trị", "A function machine and a table of values"),
      stim: [TXT("Hàm số y = 2x − 4 được biểu diễn bằng một máy hàm số (function machine) có hai ô.", "The function y = 2x − 4 can be shown by a function machine with two boxes."),
        SVG(Q8_MACHINE, "Đầu vào x → ô 1 → ô 2 → đầu ra y (hai ô còn trống)", "Input x → box 1 → box 2 → output y (both boxes empty)")],
      items: [
        { id: "a", marks: 1, ask: T("Điền phép tính vào hai ô của máy hàm số.", "Fill in the operation in each box of the function machine."),
          think: [T("Đọc 2x − 4 theo thứ tự phép tính: với x, việc gì làm TRƯỚC, việc gì làm SAU?", "Read 2x − 4 using the order of operations: what happens to x FIRST, and what happens AFTER?"),
            T("2x nghĩa là gì? Phép tính đó phải ở ô đầu tiên.", "What does 2x mean? That operation goes in the first box.")],
          links: [L(9, 4, 1), L(9, 4, 2)],
          fields: [txt("Ô 1 / Box 1", "×2", ["x2", "*2", "times 2", "multiply by 2", "nhân 2", "nhân với 2"]),
            txt("Ô 2 / Box 2", "−4", ["-4", "minus 4", "subtract 4", "trừ 4", "trừ đi 4"])],
          answer: A("Ô 1: ×2 (nhân 2) ; ô 2: −4 (trừ 4) – nhân x với 2 trước, rồi mới trừ 4.", "Box 1: ×2 (multiply by 2) ; box 2: −4 (subtract 4) – multiply x by 2 first, then subtract 4.",
            "Bài 9.4, ý 2: máy hàm số hai bước. Ý 3: y = 2x + 1 là \"nhân 2 rồi cộng 1\"; tương tự 2x − 4 là nhân rồi trừ. Đổi thứ tự hai ô thì được hàm số khác.",
            "Lesson 9.4, idea 2: two-step function machines. Idea 3: y = 2x + 1 is \"multiply by 2 then add 1\"; in the same way 2x − 4 is multiply then subtract. Swapping the boxes gives a different function.") },
        { id: "b", marks: 2, ask: T("Điền vào bảng giá trị của hàm số y = 2x − 4: đầu ra khi x = −3.5, và đầu vào khi đầu ra là 11.", "Complete the table for y = 2x − 4: the output when x = −3.5, and the input when the output is 11."),
          stim: [{ type: "table", caption: T("Bảng giá trị", "Table of values"), head: [T("Đầu vào (x)", "Input (x)"), T("Đầu ra (y)", "Output (y)")], rows: [["−3.5", "?"], ["?", "11"]] }],
          think: [T("Dòng 1: thay x vào, nhớ quy tắc dấu khi nhân với số âm.", "Row 1: substitute x, and remember the sign rule when multiplying a negative number."),
            T("Dòng 2: đi NGƯỢC máy: làm phép tính ngược của từng ô, theo thứ tự ngược lại.", "Row 2: go BACKWARDS through the machine: undo each box, in reverse order.")],
          links: [L(2, 2, 0), L(1, 2, 0), L(9, 4, 3)],
          fields: [txt("Đầu ra khi x = −3.5 / Output", "-11", ["−11", "y=-11", "y = −11"]), num("Đầu vào khi y = 11 / Input", 7.5)],
          answer: A("x = −3.5: y = 2 × (−3.5) − 4 = −7 − 4 = −11, so y = −11 ; y = 11: x = (11 + 4) ÷ 2 = 15 ÷ 2 = 7.5",
            "x = −3.5: y = 2 × (−3.5) − 4 = −7 − 4 = −11, so y = −11 ; y = 11: x = (11 + 4) ÷ 2 = 15 ÷ 2 = 7.5",
            "Bài 2.2, ý 1: thế số theo thứ tự phép tính. Bài 1.2, ý 1: dương × âm = âm. Bài 9.4, ý 4: hàm ngược – đảo từng phép tính theo thứ tự ngược (cộng 4 rồi chia 2). Mỗi ô đúng 1 điểm.",
            "Lesson 2.2, idea 1: substitute using the order of operations. Lesson 1.2, idea 1: positive × negative = negative. Lesson 9.4, idea 4: the inverse – undo each step in reverse order (add 4, then divide by 2). 1 mark for each box.") },
      ] },
    { id: "Q9", topic: T("Làm tròn đến chữ số có nghĩa", "Rounding to significant figures"), items: [
      { id: "a", marks: 2, ask: T("Làm tròn 792344 đến 3 chữ số có nghĩa (significant figure), và 0.39523 đến 2 chữ số có nghĩa.", "Round 792344 to three significant figures, and 0.39523 to two significant figures."),
        think: [T("Số lớn: giữ 3 chữ số đầu, nhìn chữ số thứ tư. Các hàng bị bỏ phải điền gì để số không bị nhỏ đi?", "The big number: keep the first 3 digits and look at the fourth. What must fill the dropped places so the number keeps its size?"),
          T("Số nhỏ: số 0 đầu không tính. Chữ số thứ hai là 9 – nếu phải làm tròn lên thì nó \"nhớ\" sang chữ số trước.", "The small number: the leading 0 does not count. The second digit is 9 – if it rounds up, it carries into the digit before."),
          T("Đề hỏi đúng 2 chữ số có nghĩa: số 0 ở cuối có cần giữ lại không?", "Exactly 2 significant figures are asked for: does a zero at the end need to stay?")],
        links: [L(3, 2, 1), L(3, 2, 2), L(3, 2, 3)],
        fields: [num("792344 ≈", 792000), txt("0.39523 ≈", "0.40", ["0,40", ".40"])],
        answer: A("792344 → 792000 (chữ số thứ tư là 3 < 5, giữ 792 và thêm ba số 0) ; 0.39523 → 0.40 (chữ số thứ ba là 5 nên 39 thành 40; phải viết số 0 cuối để đủ 2 chữ số có nghĩa).",
          "792344 → 792000 (the fourth digit 3 < 5, keep 792 and add three zeros) ; 0.39523 → 0.40 (the third digit is 5, so 39 becomes 40; the final zero must be written to show 2 significant figures).",
          "Bài 3.2, ý 2: nhìn chữ số ngay bên phải chữ số cuối được giữ. Ý 3: số lớn giữ số 0 thay chỗ – mark scheme không nhận 792. Ý 4: số 0 đầu không phải chữ số có nghĩa – mark scheme không nhận 0.4 vì chỉ có 1 chữ số có nghĩa.",
          "Lesson 3.2, idea 2: look at the digit just right of the last one kept. Idea 3: a big number keeps zeros as place holders – the mark scheme rejects 792. Idea 4: leading zeros are not significant – the mark scheme rejects 0.4 because it shows only 1 significant figure.") },
    ] },
    { id: "Q10", topic: T("Chia theo tỉ số; tỉ số và tỉ lệ", "Sharing in a ratio; ratio and proportion"),
      items: [
        { id: "a", marks: 2, ask: T("Ahmed có một hộp 154 bút chì màu vàng, xanh lá hoặc xanh dương, theo tỉ số (ratio) vàng : xanh lá : xanh dương = 2 : 5 : 7. Có bao nhiêu bút chì xanh lá?",
          "Ahmed has a box of 154 pencils that are yellow, green or blue, in the ratio yellow : green : blue = 2 : 5 : 7. How many green pencils are in the box?"),
          think: [T("Tổng cộng có bao nhiêu phần? Mỗi phần ứng với bao nhiêu bút chì?", "How many parts are there altogether? How many pencils is one part worth?"),
            T("Bút xanh lá chiếm mấy phần?", "How many parts are green?")],
          links: [L(12, 2, 0), L(12, 2, 1), L(12, 2, 2)], fields: [num("Xanh lá / Green", 55)],
          answer: A("2 + 5 + 7 = 14 phần ; 154 ÷ 14 = 11 bút mỗi phần ; xanh lá = 5 × 11 = 55 (hay 5/14 × 154 = 55).",
            "2 + 5 + 7 = 14 parts ; 154 ÷ 14 = 11 pencils per part ; green = 5 × 11 = 55 (or 5/14 × 154 = 55).",
            "Bài 12.2, ý 1–3: cộng số phần, chia để được giá trị một phần, nhân với số phần cần tìm. Mark scheme: 1 điểm cho 5/14 × 154 hoặc tìm được một phần = 11.",
            "Lesson 12.2, ideas 1–3: add the parts, divide to get one part, multiply by the parts you want. Mark scheme: 1 mark for 5/14 × 154 or for finding one part = 11.") },
        { id: "b", marks: 2, ask: T("Ahmed có hai hộp bút chỉ gồm bút đỏ và bút đen. Điền hai ô còn trống: tỉ lệ (proportion) bút đỏ của Hộp 1, và tỉ số đỏ : đen của Hộp 2.",
          "Ahmed has two boxes of pens, each with only red and black pens. Fill in the two gaps: the proportion of red pens in Box 1, and the ratio red : black for Box 2."),
          stim: [{ type: "table", caption: T("Bút trong hai hộp", "Pens in the two boxes"), head: ["", T("Tỉ số đỏ : đen", "Ratio of red to black"), T("Tỉ lệ bút đỏ", "Proportion of red pens")],
            rows: [[T("Hộp 1", "Box 1"), "2 : 7", "?"], [T("Hộp 2", "Box 2"), "?", "3/10"]] }],
          think: [T("Tỉ lệ là phần của TOÀN BỘ: với tỉ số đỏ : đen, toàn bộ là bao nhiêu phần?", "A proportion is a fraction of the WHOLE: with a red : black ratio, how many parts make the whole?"),
            T("Đi ngược: nếu đỏ chiếm 3 phần trong 10 phần, thì đen chiếm mấy phần?", "Going back: if red is 3 parts out of 10, how many parts are black?")],
          links: [L(12, 3, 0), L(12, 3, 2)],
          fields: [num("Tỉ lệ đỏ Hộp 1 / Box 1 proportion red", 0.2222, 0.0005), txt("Tỉ số đỏ : đen Hộp 2 / Box 2 ratio", "3:7", ["3 : 7", "6:14", "30:70", "0.3:0.7"])],
          answer: A("Hộp 1: 2 + 7 = 9 phần, đỏ chiếm 2 phần → tỉ lệ 2/9 (≈ 0.2222) ; Hộp 2: đỏ 3 phần trong 10, đen 10 − 3 phần → tỉ số 3 : 7",
            "Box 1: 2 + 7 = 9 parts, red is 2 of them → proportion 2/9 (≈ 0.2222) ; Box 2: red is 3 parts out of 10, black is 10 − 3 parts → ratio 3 : 7",
            "Bài 12.3, ý 1: tỉ số a : b ứng với phân số a/(a + b) của toàn bộ. Ý 3: biết phân số a/c thì tỉ số là a : (c − a). Mỗi ô đúng 1 điểm; phân số và tỉ số tương đương cũng được.",
            "Lesson 12.3, idea 1: the ratio a : b gives the fraction a/(a + b) of the whole. Idea 3: from a fraction a/c the ratio is a : (c − a). 1 mark for each box; equivalent fractions and ratios are accepted.") },
      ] },
    { id: "Q11", topic: T("Xác suất với hai con quay; con quay nào cân đối?", "Probability with two spinners; which spinner is fair?"),
      stim: [TXT("Hassan có hai con quay cân đối (fair): con quay A có 3 ô ghi 1, 2, 3; con quay B có 5 ô ghi 1, 2, 3, 4, 5. Cậu quay cả hai và vẽ sơ đồ khả năng (possibility diagram) bên dưới.", "Hassan has two fair spinners: spinner A has 3 sections numbered 1, 2, 3; spinner B has 5 sections numbered 1, 2, 3, 4, 5. He spins both and draws the possibility diagram below."),
        SVG(Q11_DOTS, "Sơ đồ khả năng: 3 hàng (con quay A: 1, 2, 3) × 5 cột (con quay B: 1–5), mỗi chấm là một kết quả", "Possibility diagram: 3 rows (spinner A: 1, 2, 3) × 5 columns (spinner B: 1–5), each dot is one outcome")],
      items: [
        { id: "ai", marks: 1, ask: T("(a)(i) Tìm xác suất hai con quay ra CÙNG một số.", "(a)(i) Find the probability that both spinners show the SAME number."),
          think: [T("Đếm tổng số chấm: đó là tổng số kết quả đồng khả năng.", "Count all the dots: that is the number of equally likely outcomes."),
            T("Chấm nào có số của A bằng số của B? Chúng nằm trên một đường chéo.", "Which dots have A's number equal to B's? They lie on a diagonal.")],
          links: [L(13, 1, 3), L(13, 1, 2)], fields: [num("P(cùng số / same)", 0.2)],
          answer: A("Có 3 × 5 = 15 kết quả; cùng số: (1, 1), (2, 2), (3, 3) là 3 kết quả. P = 3/15 = 1/5 = 0.2 (hay 20%).",
            "There are 3 × 5 = 15 outcomes; the same number: (1, 1), (2, 2), (3, 3) is 3 outcomes. P = 3/15 = 1/5 = 0.2 (or 20%).",
            "Bài 13.1, ý 4: liệt kê có hệ thống bằng bảng: 3 × 5 = 15 kết quả. Ý 3: P = số kết quả thuận lợi ÷ tổng số kết quả.",
            "Lesson 13.1, idea 4: list systematically in a grid: 3 × 5 = 15 outcomes. Idea 3: P = favourable outcomes ÷ total outcomes.") },
        { id: "aii", marks: 1, ask: T("(a)(ii) Tìm xác suất con quay B ra số LỚN HƠN con quay A.", "(a)(ii) Find the probability that spinner B shows a HIGHER number than spinner A."),
          think: [T("Đi từng hàng: khi A ra 1, B ra những số nào thì lớn hơn? Khi A ra 2? Khi A ra 3?", "Go row by row: when A shows 1, which numbers on B are higher? When A shows 2? When A shows 3?"),
            T("Cộng các chấm đếm được rồi chia cho tổng số chấm.", "Add up the dots you counted and divide by the total number of dots.")],
          links: [L(13, 1, 3), L(13, 1, 2)], fields: [num("P(B > A)", 0.6)],
          answer: A("A = 1: B = 2, 3, 4, 5 (4 cách) ; A = 2: B = 3, 4, 5 (3 cách) ; A = 3: B = 4, 5 (2 cách). Tổng 9. P = 9/15 = 3/5 = 0.6 (hay 60%).",
            "A = 1: B = 2, 3, 4, 5 (4 ways) ; A = 2: B = 3, 4, 5 (3 ways) ; A = 3: B = 4, 5 (2 ways). Total 9. P = 9/15 = 3/5 = 0.6 (or 60%).",
            "Bài 13.1, ý 4: đếm có hệ thống trên sơ đồ, theo từng hàng để không sót. Ý 3: P = 9 ÷ 15. Mọi dạng tương đương (9/15, 0.6, 60%) đều được.",
            "Lesson 13.1, idea 4: count systematically on the diagram, row by row so none is missed. Idea 3: P = 9 ÷ 15. Any equivalent form (9/15, 0.6, 60%) is accepted.") },
        { id: "b", marks: 1, ask: T("(b) Hassan có thêm bốn con quay C, D, E, F, mỗi con có 4 ô ghi 1, 2, 3, 4. Cậu quay mỗi con 200 lần và ghi số lần ra số 3. Chỉ một con là cân đối. Con nào có khả năng cân đối nhất?",
          "(b) Hassan also has four spinners C, D, E and F, each with 4 sections numbered 1, 2, 3, 4. He spins each one 200 times and records how many times it shows 3. Only one is fair. Which spinner is most likely to be fair?"),
          stim: [{ type: "table", caption: T("Số lần ra số 3 trong 200 lần quay", "Number of 3s in 200 spins"), head: [T("Con quay", "Spinner"), "C", "D", "E", "F"],
            rows: [[T("Số lần ra 3", "Number of 3s"), 82, 46, 37, 65]] }],
          think: [T("Con quay cân đối 4 ô: xác suất ra số 3 là bao nhiêu? Trong 200 lần, em KỲ VỌNG khoảng bao nhiêu lần?", "A fair 4-section spinner: what is the probability of a 3? In 200 spins, about how many 3s do you EXPECT?"),
            T("Con nào có kết quả GẦN số kỳ vọng nhất?", "Which result is CLOSEST to the expected number?")],
          links: [L(13, 2, 2), L(13, 2, 3), L(13, 2, 4)], fields: [mc("Con quay / Spinner", ["C", "D", "E", "F"], 1)],
          answer: A("Kỳ vọng: 1/4 × 200 = 50 lần. Độ lệch: C 32, D 4, E 13, F 15. D (46 lần) gần 50 nhất nên D có khả năng cân đối nhất.",
            "Expected: 1/4 × 200 = 50 times. Distance from 50: C 32, D 4, E 13, F 15. D (46 times) is closest, so D is most likely to be fair.",
            "Bài 13.2, ý 3: số lần kỳ vọng = xác suất × số lần thử. Ý 4: nhiều lần thử thì kết quả gần lý thuyết. Ý 5: lệch xa lý thuyết thì có thể không cân đối.",
            "Lesson 13.2, idea 3: expected number = probability × number of trials. Idea 4: with many trials results get close to theory. Idea 5: far from theory suggests the spinner is biased.") },
      ] },
    { id: "Q12", topic: T("Góc phương vị trên bản đồ", "Bearings on a map"),
      stim: [TXT("Bản đồ có ba làng A, B, C, mỗi làng có mũi tên chỉ hướng Bắc. Hình được vẽ lại với các góc đúng như đề, nên em có thể đo bằng thước đo góc.",
        "A map shows three villages A, B and C, each with a North arrow. The drawing keeps the paper's angles, so you can measure it with a protractor."),
        SVG(Q12_MAP, "Ba làng A, B, C nối bằng đoạn thẳng; tại C, góc giữa hướng Bắc và đoạn CB là 97°", "Villages A, B and C joined by lines; at C the angle between North and CB is 97°")],
      items: [
        { id: "a", marks: 1, ask: T("Đo góc phương vị (bearing) của B từ A.", "Measure the bearing of B from A."),
          think: [T("Đặt thước đo góc tại điểm đứng sau chữ \"từ\" (from). Đo từ hướng Bắc, quay theo chiều kim đồng hồ đến đoạn AB.", "Put the protractor at the point after \"from\". Measure from North, turning clockwise to the line AB."),
            T("Ước lượng trước: B nằm hơi chếch về phía Nam so với hướng Đông của A, vậy góc lớn hơn hay nhỏ hơn 90°?", "Estimate first: B is a little south of due East from A, so is the angle more or less than 90°?")],
          links: [L(14, 1, 0), L(14, 1, 3), L(14, 1, 2)], fields: [num("Bearing", 105, 2, "°")],
          answer: A("Từ hướng Bắc tại A quay theo chiều kim đồng hồ đến AB được khoảng 105° (mark scheme nhận 103° đến 107°).",
            "From North at A, turning clockwise to AB gives about 105° (the mark scheme accepts 103° to 107°).",
            "Bài 14.1, ý 1: bearing đo từ hướng Bắc theo chiều kim đồng hồ. Ý 4: đặt mũi tên Bắc tại điểm sau chữ \"from\" – ở đây là A. Ý 3: Đông là 090°, B hơi lệch về phía Nam nên lớn hơn 90° một chút.",
            "Lesson 14.1, idea 1: a bearing is measured clockwise from North. Idea 4: the North line is at the point after \"from\" – here A. Idea 3: East is 090°, and B is a little south of it, so a bit more than 90°.") },
        { id: "b", marks: 1, ask: T("Tính góc phương vị của B từ C.", "Work out the bearing of B from C."),
          think: [T("Góc 97° tại C được đo theo chiều nào – thuận hay ngược chiều kim đồng hồ?", "Which way is the 97° at C measured – clockwise or anticlockwise?"),
            T("Bearing phải đo thuận chiều kim đồng hồ từ hướng Bắc. Một vòng đủ là bao nhiêu độ?", "A bearing must go clockwise from North. How many degrees make a full turn?")],
          links: [L(14, 1, 0), L(14, 1, 1), L(14, 1, 2)], fields: [num("Bearing", 263, 0, "°")],
          answer: A("97° là góc NGƯỢC chiều kim đồng hồ từ hướng Bắc đến CB. Bearing = 360° − 97° = 263°",
            "The 97° is turned ANTICLOCKWISE from North to CB. Bearing = 360° − 97° = 263°",
            "Bài 14.1, ý 1: bearing quay theo chiều kim đồng hồ từ hướng Bắc. Ý 2: bearing từ 000° đến 360°, nên góc ngược chiều 97° ứng với 360° − 97°. Ý 3: Tây là 270°, B lệch chút về phía Nam so với hướng Tây nên nhỏ hơn 270°. Chỉ nhận đúng 263.",
            "Lesson 14.1, idea 1: a bearing turns clockwise from North. Idea 2: bearings go from 000° to 360°, so an anticlockwise 97° matches 360° − 97°. Idea 3: West is 270°, and B is a little south of West, so a bit less than 270°. Only 263 is accepted.") },
      ] },
  ] });
})();
