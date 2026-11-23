// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2025, 3142_01, 50 marks, 1 hour,
// no calculator). Real past paper: docs/exams/math8/stage8_2025_p1_qp.pdf + stage8_2025_p1_ms.pdf. Format: EXAM_GUIDE.md.
// This file: questions 1–13 (part "a"). Questions 14–25 live in pt8-2025-p1-b.js. Key terms: glossary-pt8-2025-p1.js.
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
  const arrow = function (x1, y, x2) {   // horizontal arrow x1 → x2 at height y
    return "<path d='M" + x1 + " " + y + " H" + x2 + "'/><path d='M" + (x2 - 7) + " " + (y - 4) + " L" + x2 + " " + y + " L" + (x2 - 7) + " " + (y + 4) + "' fill='currentColor'/>";
  };
  const step = function (x, y, w, h, label) {   // a function-machine step: a box with a pointed right end
    return "<path d='M" + x + " " + y + " H" + (x + w - 16) + " L" + (x + w) + " " + (y + h / 2) + " L" + (x + w - 16) + " " + (y + h) + " H" + x + " Z'/>" +
      (label ? tx(x + (w - 16) / 2 + 4, y + h / 2 + 5, label, "middle", 14) : "");
  };

  // Q4: Input → −3 → +7 → Output, and the one-step machine to complete
  const Q4_MACHINES = SVG0(470, 150) +
    "<rect x='10' y='15' width='80' height='40'/>" + tx(50, 40, "Input", "middle") + arrow(90, 35, 118) +
    step(120, 15, 90, 40, "− 3") + arrow(210, 35, 238) + step(240, 15, 90, 40, "+ 7") + arrow(330, 35, 358) +
    "<rect x='360' y='15' width='90' height='40'/>" + tx(405, 40, "Output", "middle") +
    "<rect x='60' y='95' width='80' height='40'/>" + tx(100, 120, "Input", "middle") + arrow(140, 115, 168) +
    step(170, 95, 120, 40, "?") + arrow(290, 115, 318) +
    "<rect x='320' y='95' width='90' height='40'/>" + tx(365, 120, "Output", "middle") + "</svg>";

  // Q8: time series graph, 0–2500 visitors (one grid line every 100), 8 quarters; 5 points already plotted
  const Q8_GRAPH = (function () {
    const X0 = 80, DX = 40, Y0 = 270;
    const yOf = function (v) { return Y0 - v / 10; };
    let s = SVG0(420, 330);
    for (let v = 100; v <= 2500; v += 100) s += "<path d='M" + X0 + " " + yOf(v) + " H" + (X0 + 7 * DX) + "' stroke-width='0.5' stroke-dasharray='2 2'/>";
    for (let i = 1; i <= 7; i++) s += "<path d='M" + (X0 + i * DX) + " " + Y0 + " V" + yOf(2500) + "' stroke-width='0.5' stroke-dasharray='2 2'/>";
    s += "<path d='M" + X0 + " " + (Y0 + 4) + " V12 M" + (X0 - 4) + " " + Y0 + " H" + (X0 + 7 * DX + 25) + "'/>";
    for (let v = 0; v <= 2500; v += 500) s += tx(X0 - 6, yOf(v) + 4, String(v), "end", 11);
    ["Q1", "Q2", "Q3", "Q4", "Q1", "Q2", "Q3", "Q4"].forEach(function (q, i) { s += tx(X0 + i * DX, Y0 + 15, q, "middle", 11); });
    s += tx(X0 + 1.5 * DX, Y0 + 30, "2023", "middle", 11) + tx(X0 + 5.5 * DX, Y0 + 30, "2024", "middle", 11) +
      tx(X0 + 3.5 * DX, Y0 + 46, "Year and quarter", "middle", 11) + tx(8, 120, "Number of", "start", 11) + tx(8, 134, "visitors", "start", 11);
    const pts = [1100, 2250, 900, 600, 1000].map(function (v, i) { return [X0 + i * DX, yOf(v)]; });
    s += "<path d='M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L") + "'/>";
    pts.forEach(function (p) { s += "<path d='M" + (p[0] - 4) + " " + (p[1] - 4) + " l8 8 m0 -8 l-8 8'/>"; });
    return s + "</svg>";
  })();

  // Q11(a): a North line at X; (b) ships A and B, AB on a bearing of 060°, the angle at B between North and BA is 120°
  const Q11A_NORTH = SVG0(200, 170) + "<path d='M100 140 V30'/><path d='M95 42 L100 26 L105 42 Z' fill='currentColor'/>" +
    "<circle cx='100' cy='140' r='2' fill='currentColor'/>" + tx(100, 20, "North", "middle", 12) + tx(100, 160, "X", "middle", 14, true) + "</svg>";
  const Q11B_SHIPS = SVG0(320, 215) +
    "<path d='M120 180 V70 M206.6 130 V20'/><path d='M115 82 L120 66 L125 82 Z M201.6 32 L206.6 16 L211.6 32 Z' fill='currentColor'/>" +
    tx(120, 60, "North", "middle", 12) + tx(206.6, 11, "North", "middle", 12) + "<path d='M120 180 L206.6 130'/>" +
    "<path d='M120 155 A25 25 0 0 1 141.7 167.5'/>" + tx(126, 160, "60°", "start", 11) +
    "<path d='M206.6 104 A26 26 0 0 0 184.1 143'/>" + tx(202, 122, "120°", "end", 11) +
    "<circle cx='120' cy='180' r='2' fill='currentColor'/><circle cx='206.6' cy='130' r='2' fill='currentColor'/>" +
    tx(120, 198, "A", "middle", 14, true) + tx(214, 146, "B", "start", 14, true) + "</svg>";

  // Q12(b): a spinner with four equal sections 1, 1, 2, 2
  const Q12_SPINNER = SVG0(160, 130) + "<circle cx='80' cy='65' r='55'/><path d='M80 10 V120 M25 65 H135'/>" +
    tx(58, 48, "1", "middle", 14) + tx(102, 48, "1", "middle", 14) + tx(58, 92, "2", "middle", 14) + tx(102, 92, "2", "middle", 14) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–13", "Questions 1–13"), questions: [
    { id: "Q1", topic: T("Trừ hai hỗn số", "Subtracting mixed numbers"), items: [
      { id: "a", marks: 2, ask: T("Tính 4 7/12 − 1 5/12. Viết kết quả là hỗn số ở dạng tối giản (simplest form).", "Work out 4 7/12 − 1 5/12. Give the result as a mixed number in its simplest form."),
        think: [T("Hai phân số đã cùng mẫu. Có thể trừ phần nguyên với nhau và phần phân số với nhau.", "The two fractions already share a denominator. You can subtract the whole parts and the fraction parts separately."),
          T("Phần phân số còn lại có rút gọn được không? Số nào chia hết cả tử và mẫu?", "Can the fraction part that is left be simplified? Which number divides both top and bottom?")],
        links: [L(7, 3, 2), L(7, 3, 1), X(7, 2)], fields: [txt("4 7/12 − 1 5/12 =", "3 1/6")],
        answer: A("Phần nguyên: 4 − 1 = 3 ; phần phân số: 7/12 − 5/12 = 2/12 = 1/6. Kết quả: 3 1/6 (viết 3 2/12 chỉ được 1 điểm vì chưa tối giản).",
          "Whole parts: 4 − 1 = 3 ; fraction parts: 7/12 − 5/12 = 2/12 = 1/6. Result: 3 1/6 (3 2/12 earns only 1 mark because it is not simplified).",
          "Bài 7.3, ý 3: trừ phần nguyên và phần phân số riêng. Mở rộng 7.2, ý 1: rút gọn bằng cách chia cả tử và mẫu cho ƯCLN (ở đây là 2).",
          "Lesson 7.3, idea 3: subtract the whole parts and the fraction parts separately. Going further 7.2, idea 1: simplify by dividing top and bottom by the HCF (here 2).") },
    ] },
    { id: "Q2", topic: T("Nhân và chia cho 0.1", "Multiplying and dividing by 0.1"), items: [
      { id: "a", marks: 2, ask: T("Hoàn thành hai phép tính với số thập phân: 7.2 × 0.1 = … và 7.2 ÷ 0.1 = …", "Complete the two calculations with decimals: 7.2 × 0.1 = … and 7.2 ÷ 0.1 = …"),
        think: [T("0.1 bằng một phần mười. Nhân với một phần mười giống chia cho mấy?", "0.1 is one tenth. Multiplying by one tenth is the same as dividing by what?"),
          T("Chia cho một phần mười thì kết quả LỚN hơn hay nhỏ hơn số ban đầu?", "Dividing by one tenth makes the result BIGGER or smaller than the starting number?")],
        links: [L(3, 1, 0), L(3, 1, 2)], fields: [num("7.2 × 0.1 =", 0.72), num("7.2 ÷ 0.1 =", 72)],
        answer: A("7.2 × 0.1 = 7.2 ÷ 10 = 0.72 ; 7.2 ÷ 0.1 = 7.2 × 10 = 72 (đúng thứ tự, mỗi ô 1 điểm)",
          "7.2 × 0.1 = 7.2 ÷ 10 = 0.72 ; 7.2 ÷ 0.1 = 7.2 × 10 = 72 (in this order, 1 mark each)",
          "Bài 3.1, ý 1: nhân với 0.1 giống chia cho 10. Ý 3: chia cho 0.1 giống nhân với 10.",
          "Lesson 3.1, idea 1: multiplying by 0.1 is the same as dividing by 10. Idea 3: dividing by 0.1 is the same as multiplying by 10.") },
    ] },
    { id: "Q3", topic: T("Phân số, số thập phân và phần trăm tương đương", "Equivalent fractions, decimals and percentages"),
      stim: [TXT("Eva lập bảng các phân số, số thập phân và phần trăm bằng nhau. Mỗi hàng có đúng MỘT giá trị sai. Hàng đầu đã làm mẫu: 2.5 là giá trị sai.",
        "Eva makes a table of equal fractions, decimals and percentages. Each row has exactly ONE wrong value. The first row is done for you: 2.5 is the wrong value."),
        { type: "table", caption: T("Bảng của Eva", "Eva's table"), head: [T("Phân số", "Fraction"), T("Số thập phân", "Decimal"), T("Phần trăm", "Percentage")],
          rows: [["1/4", T("2.5 (sai – mẫu)", "2.5 (wrong – example)"), "25%"], ["3/10", "0.03", "3%"], ["9/20", "0.45", "4.5%"], ["75/50", "1.5", "15%"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Ở mỗi hàng còn lại, chọn giá trị SAI (đề yêu cầu khoanh tròn).", "In each of the other rows, choose the WRONG value (the paper asks you to ring it)."),
          think: [T("Đổi cả ba giá trị của một hàng về cùng một dạng (ví dụ số thập phân) rồi so sánh: hai cái giống nhau là đúng.", "Change all three values in a row to one form (for example decimals) and compare: the two that agree are right."),
            T("Số thập phân sang phần trăm: nhân với 100. Phân số sang số thập phân: chia tử cho mẫu.", "Decimal to percentage: multiply by 100. Fraction to decimal: divide the top by the bottom.")],
          links: [L(7, 1, 0), X(7, 2)],
          fields: [mc(T("Hàng 3/10", "Row 3/10"), ["3/10", "0.03", "3%"], 0), mc(T("Hàng 9/20", "Row 9/20"), ["9/20", "0.45", "4.5%"], 2),
            mc(T("Hàng 75/50", "Row 75/50"), ["75/50", "1.5", "15%"], 2)],
          answer: A("0.03 = 3% nhưng 3/10 = 0.3, nên 3/10 sai ; 9/20 = 0.45 = 45%, nên 4.5% sai ; 75/50 = 1.5 = 150%, nên 15% sai.",
            "0.03 = 3% but 3/10 = 0.3, so 3/10 is wrong ; 9/20 = 0.45 = 45%, so 4.5% is wrong ; 75/50 = 1.5 = 150%, so 15% is wrong.",
            "Bài 7.1, ý 1: phân số ra số thập phân bằng cách chia tử cho mẫu. Mở rộng 7.2, ý 3: phần trăm là phân số có mẫu 100. Mark scheme: 2 hàng đúng được 1 điểm, cả 3 hàng được 2 điểm.",
            "Lesson 7.1, idea 1: a fraction becomes a decimal by dividing the top by the bottom. Going further 7.2, idea 3: a percentage is a fraction out of 100. Mark scheme: 2 rows right earn 1 mark, all 3 earn 2.") },
      ] },
    { id: "Q4", topic: T("Gộp hai bước của máy hàm số", "Joining the two steps of a function machine"),
      stim: [TXT("Mike có một hàm số gồm hai bước: trừ 3 rồi cộng 7. Hàm này cũng viết được bằng một máy hàm số (function machine) chỉ có MỘT bước.",
        "Mike's function has two steps: subtract 3, then add 7. The same function can also be shown by a function machine with only ONE step."),
        SVG(Q4_MACHINES, "Trên: máy hai bước của Mike. Dưới: máy một bước cần điền", "Top: Mike's two-step machine. Bottom: the one-step machine to complete")],
      items: [
        { id: "a", marks: 1, ask: T("Điền phép tính vào máy một bước.", "Fill in the operation of the one-step machine."),
          think: [T("Thử một đầu vào, ví dụ 10: qua hai bước được bao nhiêu? Nó thay đổi bao nhiêu so với lúc đầu?", "Try an input, say 10: what comes out after both steps? How much has it changed?"),
            T("Bớt 3 rồi thêm 7: tổng cộng là thêm hay bớt, bao nhiêu? Viết cả dấu phép tính.", "Take away 3 then put back 7: overall is that adding or subtracting, and how much? Write the operation sign too.")],
          links: [L(9, 4, 1), L(9, 4, 0)], fields: [txt("Phép tính / Operation", "+4", ["+ 4", "add 4", "plus 4", "add four", "plus four", "cộng 4", "cộng thêm 4"])],
          answer: A("−3 rồi +7 cũng như +4 (vì −3 + 7 = 4). Máy một bước là + 4 (cộng 4). Thử: 10 → 7 → 14, và 10 + 4 = 14.",
            "−3 then +7 is the same as +4 (because −3 + 7 = 4). The one-step machine is + 4 (add 4). Check: 10 → 7 → 14, and 10 + 4 = 14.",
            "Bài 9.4, ý 2: máy hàm số có thể có một hay hai bước. Hai bước cộng/trừ liên tiếp gộp được thành một bước bằng cách cộng hai số (có dấu) lại.",
            "Lesson 9.4, idea 2: a function machine can have one or two steps. Two adding/subtracting steps in a row join into one step by adding the two (signed) numbers.") },
      ] },
    { id: "Q5", topic: T("Nhân số nguyên với hỗn số", "Multiplying an integer by a mixed number"), items: [
      { id: "a", marks: 1, ask: T("Tính 4 × 1 5/7. Viết kết quả dưới dạng phân số (fraction).", "Work out 4 × 1 5/7. Give the result as a fraction."),
        think: [T("Tách hỗn số: 4 × 1 và 4 × 5/7, rồi cộng lại. Hoặc đổi hỗn số thành phân số trước.", "Split the mixed number: 4 × 1 and 4 × 5/7, then add. Or change the mixed number to a fraction first."),
          T("1 5/7 có bao nhiêu phần bảy?", "How many sevenths are in 1 5/7?")],
        links: [L(7, 4, 0), L(7, 4, 3)], fields: [txt("4 × 1 5/7 =", "48/7", ["6 6/7"])],
        answer: A("1 5/7 = 12/7 ; 4 × 12/7 = 48/7 = 6 6/7 (cả hai dạng đều được chấp nhận).", "1 5/7 = 12/7 ; 4 × 12/7 = 48/7 = 6 6/7 (both forms are accepted).",
          "Bài 7.4, ý 4: đổi hỗn số thành phân số rồi nhân. Ý 1: hoặc nhân từng phần: 4 × 1 + 4 × 5/7 = 4 + 20/7.",
          "Lesson 7.4, idea 4: change the mixed number to a fraction, then multiply. Idea 1: or multiply each part: 4 × 1 + 4 × 5/7 = 4 + 20/7.") },
    ] },
    { id: "Q6", topic: T("Đa giác đều và tính đối xứng", "A regular polygon and its symmetry"),
      stim: [TXT("Một đa giác đều (regular polygon) có đúng 6 trục đối xứng (lines of symmetry).", "A regular polygon has exactly 6 lines of symmetry.")],
      items: [
        { id: "a", marks: 2, ask: T("Đa giác có bao nhiêu cạnh? Bậc đối xứng quay (rotational symmetry) của nó là bao nhiêu?", "How many sides does the polygon have? What is its order of rotational symmetry?"),
          think: [T("Vẽ một tam giác đều và một hình vuông: mỗi hình có bao nhiêu trục đối xứng? Có liên hệ gì với số cạnh?", "Draw an equilateral triangle and a square: how many lines of symmetry does each have? How does that link to the number of sides?"),
            T("Quay hình vuông một vòng: có mấy vị trí trông y như ban đầu?", "Turn a square through a full turn: in how many positions does it look the same?")],
          links: [L(8, 1, 0), X(8, 1)], fields: [num("Số cạnh / Sides", 6), num("Bậc đối xứng quay / Order", 6)],
          answer: A("Đa giác đều n cạnh có n trục đối xứng và đối xứng quay bậc n. Vậy: 6 cạnh (lục giác đều) ; đối xứng quay bậc 6",
            "A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n. So: 6 sides (a regular hexagon) ; rotational symmetry of order 6",
            "Bài 8.1, ý 1: đa giác đều n cạnh có n trục đối xứng và đối xứng quay bậc n. Mỗi ô đúng 1 điểm.",
            "Lesson 8.1, idea 1: a regular n-sided polygon has n lines of symmetry and rotational symmetry of order n. 1 mark for each box.") },
      ] },
    { id: "Q7", topic: T("Phân số cho số thập phân hữu hạn", "A fraction that gives a terminating decimal"), items: [
      { id: "a", marks: 1, ask: T("Trong bốn phân số 1/3, 1/5, 1/7, 1/9, phân số nào bằng một số thập phân hữu hạn (terminating decimal)?", "Of the four fractions 1/3, 1/5, 1/7 and 1/9, which one is equal to a terminating decimal?"),
        think: [T("Nhìn mẫu số: phân tích thành thừa số nguyên tố. Mẫu nào chỉ có thừa số 2 và 5?", "Look at the denominators as products of primes. Which one has only the prime factors 2 and 5?"),
          T("Hoặc chia thử: phép chia 1 ÷ mẫu có dừng lại không?", "Or divide: does 1 ÷ the denominator stop?")],
        links: [L(7, 1, 3), L(7, 1, 1)], fields: [mc(T("Phân số", "Fraction"), ["1/3", "1/5", "1/7", "1/9"], 1)],
        answer: A("1/5 = 0.2 (dừng lại). 1/3 = 0.333…, 1/7 = 0.142857…, 1/9 = 0.111… đều tuần hoàn.", "1/5 = 0.2 (it stops). 1/3 = 0.333…, 1/7 = 0.142857… and 1/9 = 0.111… all recur.",
          "Bài 7.1, ý 4: phân số tối giản có mẫu chỉ gồm thừa số 2 và 5 cho số thập phân hữu hạn; mẫu 3, 7, 9 có thừa số khác nên tuần hoàn.",
          "Lesson 7.1, idea 4: a simplified fraction whose denominator has only the prime factors 2 and 5 terminates; 3, 7 and 9 have other factors, so they recur.") },
    ] },
    { id: "Q8", topic: T("Biểu đồ khách tham quan theo quý", "Gallery visitors quarter by quarter"),
      stim: [TXT("Lily ghi số khách tham quan một phòng tranh theo từng quý (Q) của năm 2023 và 2024. Biểu đồ theo thời gian (time series graph) đã vẽ 5 điểm đầu; ô của quý 1 năm 2023 trong bảng bị bỏ trống.",
        "Lily records the number of visitors to an art gallery in each quarter (Q) of 2023 and 2024. The time series graph already shows the first 5 points; the 2023 Q1 cell of the table is empty."),
        { type: "table", caption: T("Số khách mỗi quý", "Visitors in each quarter"), head: [T("Năm, quý", "Year, quarter"), "2023 Q1", "2023 Q2", "2023 Q3", "2023 Q4", "2024 Q1", "2024 Q2", "2024 Q3", "2024 Q4"],
          rows: [[T("Số khách", "Number of visitors"), "…", "2250", "900", "600", "1000", "2300", "1200", "800"]] },
        SVG(Q8_GRAPH, "Trục dọc 0–2500, mỗi vạch kẻ mờ là 100 khách; 5 điểm đầu đã vẽ và nối", "Vertical axis 0–2500, each faint grid line is 100 visitors; the first 5 points are plotted and joined")],
      items: [
        { id: "a", marks: 2, ask: T("Hoàn thành biểu đồ: vẽ các điểm còn thiếu và nối chúng.", "Complete the graph: plot the missing points and join them."),
          think: [T("Những quý nào trong bảng có số liệu mà chưa có điểm trên biểu đồ?", "Which quarters have a value in the table but no point on the graph yet?"),
            T("Mỗi vạch kẻ là 100. Đếm vạch từ mốc 0, 500, 1000… gần nhất để đặt dấu ×.", "Each grid line is 100. Count lines from the nearest mark 0, 500, 1000… to place the cross."),
            T("Nối các điểm liên tiếp bằng đoạn thẳng kẻ thước, giống phần đã vẽ.", "Join neighbouring points with ruled straight lines, like the part already drawn.")],
          links: [L(16, 2, 0), L(16, 2, 2)],
          scheme: [P("Vẽ đúng ít nhất hai điểm: (2024 Q2, 2300), (2024 Q3, 1200), (2024 Q4, 800)", "At least two points plotted correctly: (2024 Q2, 2300), (2024 Q3, 1200), (2024 Q4, 800)", ["2300", "1200", "800"]),
            P("Vẽ đủ cả ba điểm và nối từ điểm 2024 Q1 qua chúng bằng đoạn thẳng kẻ thước", "All three points plotted and joined on from 2024 Q1 with ruled straight lines", ["ruled", "straight", "join", "nối", "thẳng", "thước"])],
          answer: A("Vẽ ba điểm: Q2 năm 2024 ở 2300, Q3 ở 1200, Q4 ở 800; nối 1000 → 2300 → 1200 → 800 bằng các đoạn thẳng.",
            "Plot three points: 2024 Q2 at 2300, Q3 at 1200, Q4 at 800; join 1000 → 2300 → 1200 → 800 with straight lines.",
            "Bài 16.2, ý 1: biểu đồ theo thời gian nối các số đo ở các thời điểm liên tiếp, trục ngang là thời gian. Ý 3: chỉ các điểm là dữ liệu thật, đoạn nối giúp thấy xu hướng. Mark scheme: 2 điểm đúng được 1, đủ cả và nối được 2.",
            "Lesson 16.2, idea 1: a time series graph joins measurements at times one after another, with time across. Idea 3: only the points are real data; the lines show the trend. Mark scheme: 2 correct points earn 1 mark, all plotted and joined earn 2.") },
        { id: "b", marks: 1, ask: T("Dùng biểu đồ để điền số khách còn thiếu trong bảng (quý 1 năm 2023).", "Use the graph to fill in the missing number of visitors in the table (2023 Q1)."),
          think: [T("Tìm dấu × đầu tiên bên trái. Nó nằm giữa hai mốc có ghi số nào?", "Find the first cross on the left. Which two labelled marks is it between?"),
            T("Đếm số vạch kẻ (mỗi vạch 100) từ mốc dưới lên tới dấu ×.", "Count the grid lines (100 each) from the lower mark up to the cross.")],
          links: [L(16, 2, 0)], fields: [num("2023 Q1", 1100)],
          answer: A("Dấu × đầu tiên nằm trên mốc 1000 đúng 1 vạch: 1000 + 100 = 1100 khách", "The first cross is 1 grid line above the 1000 mark: 1000 + 100 = 1100 visitors",
            "Bài 16.2, ý 1: mỗi điểm trên biểu đồ là một số đo; đọc giá trị của nó trên trục dọc, chú ý mỗi vạch chia bằng bao nhiêu.",
            "Lesson 16.2, idea 1: each point on the graph is a measurement; read its value on the vertical axis, checking what each grid line is worth.") },
      ] },
    { id: "Q9", topic: T("Xác suất lấy được thẻ xanh", "The probability of a green counter"),
      stim: [TXT("Carlos có hai túi thẻ màu. Túi A: 5 thẻ xanh lá và 10 thẻ đỏ. Túi B: 50 thẻ xanh lá và 100 thẻ đỏ. Mỗi lần lấy ngẫu nhiên một thẻ.",
        "Carlos has two bags of coloured counters. Bag A: 5 green and 10 red counters. Bag B: 50 green and 100 red counters. Each time a counter is taken at random.")],
      items: [
        { id: "a", marks: 1, ask: T("Carlos nói xác suất (probability) lấy được thẻ xanh từ túi A là 1/3. Giải thích vì sao bạn ấy đúng.", "Carlos says the probability of taking a green counter from bag A is 1/3. Explain why he is right."),
          think: [T("Túi A có tất cả bao nhiêu thẻ? Bao nhiêu thẻ là xanh?", "How many counters are in bag A altogether? How many are green?"),
            T("Viết xác suất thành phân số rồi rút gọn.", "Write the probability as a fraction and simplify it.")],
          links: [L(13, 1, 2), X(7, 2)],
          scheme: [P("Có 5 thẻ xanh trong tổng 15 thẻ, và 5/15 = 1/3", "There are 5 green counters out of 15 counters in all, and 5/15 = 1/3", ["5/15", "15", "5 out of 15", "5 trên 15"])],
          answer: A("Túi A có 5 + 10 = 15 thẻ, trong đó 5 thẻ xanh. P(xanh) = 5/15 = 1/3.", "Bag A holds 5 + 10 = 15 counters, 5 of them green. P(green) = 5/15 = 1/3.",
            "Bài 13.1, ý 3: với kết quả đồng khả năng, P = số kết quả thuận lợi / tổng số kết quả. Mở rộng 7.2, ý 1: rút gọn 5/15 bằng cách chia cả tử và mẫu cho 5.",
            "Lesson 13.1, idea 3: with equally likely outcomes, P = favourable outcomes / total outcomes. Going further 7.2, idea 1: simplify 5/15 by dividing top and bottom by 5.") },
        { id: "b", marks: 1, ask: T("Carlos nói lấy từ túi B dễ được thẻ xanh hơn vì túi B có nhiều thẻ xanh hơn. Giải thích vì sao bạn ấy SAI.", "Carlos says he is more likely to get a green counter from bag B, because bag B has more green counters. Explain why he is NOT right."),
          think: [T("Xác suất phụ thuộc vào số thẻ xanh hay vào tỉ lệ thẻ xanh trong cả túi?", "Does a probability depend on the number of green counters, or on the fraction of the bag that is green?"),
            T("Tính xác suất lấy thẻ xanh ở túi B rồi so với túi A.", "Work out the probability of green from bag B and compare it with bag A.")],
          links: [L(13, 1, 2), X(7, 2)],
          scheme: [P("Hai túi khả năng như nhau: túi B có 50/150 = 1/3, bằng túi A (nhiều thẻ xanh hơn nhưng cũng nhiều thẻ đỏ hơn)", "Both bags are equally likely: bag B gives 50/150 = 1/3, the same as bag A (more green, but also more red)",
            ["equally", "same", "như nhau", "bằng nhau", "50/150", "1/3", "150"])],
          answer: A("Túi B: P(xanh) = 50/150 = 1/3, bằng đúng túi A. Túi B có nhiều thẻ xanh hơn nhưng cũng nhiều thẻ đỏ hơn gấp 10 lần, nên khả năng như nhau.",
            "Bag B: P(green) = 50/150 = 1/3, exactly the same as bag A. Bag B has more green counters but also 10 times as many red ones, so it is equally likely.",
            "Bài 13.1, ý 3: xác suất là số kết quả thuận lợi CHIA tổng số kết quả, nên phải so sánh phân số chứ không so số thẻ xanh. 50/150 rút gọn được 1/3.",
            "Lesson 13.1, idea 3: a probability is favourable outcomes DIVIDED by all outcomes, so compare fractions, not numbers of green counters. 50/150 simplifies to 1/3.") },
      ] },
    { id: "Q10", topic: T("Căn bậc ba", "Cube roots"),
      stim: [TXT("Hai căn bậc ba (cube root) cần tìm: ∛(−125) và ∛(12³).", "The two cube roots to find: ∛(−125) and ∛(12³).")],
      items: [
        { id: "a", marks: 2, ask: T("Viết giá trị của từng căn bậc ba ở trên.", "Write down the value of each cube root above."),
          think: [T("Số nào nhân với chính nó ba lần được 125? Số âm nhân ba lần thì ra âm hay dương?", "Which number times itself three times makes 125? Is a negative number cubed negative or positive?"),
            T("Căn bậc ba và lập phương là hai phép ngược nhau – một cái xóa tác dụng của cái kia.", "Cube root and cubing are inverse operations – one undoes the other.")],
          links: [L(1, 3, 2), L(1, 4, 0)], fields: [txt("∛(−125) =", "-5", ["−5"]), num("∛(12³) =", 12)],
          answer: A("(−5)³ = −5 × −5 × −5 = −125 nên ∛(−125) = −5 ; căn bậc ba xóa phép lập phương nên ∛(12³) = 12",
            "(−5)³ = −5 × −5 × −5 = −125, so ∛(−125) = −5 ; the cube root undoes the cube, so ∛(12³) = 12",
            "Bài 1.3, ý 3: mọi số, kể cả số âm, có đúng một căn bậc ba: ∛(−125) = −5 vì (−5)³ = −125. Bài 1.4, ý 1: 12³ là 12 × 12 × 12, lấy căn bậc ba thì về lại 12. Mỗi ô 1 điểm, đúng thứ tự.",
            "Lesson 1.3, idea 3: every number, negative ones too, has exactly one cube root: ∛(−125) = −5 because (−5)³ = −125. Lesson 1.4, idea 1: 12³ is 12 × 12 × 12, and its cube root brings you back to 12. 1 mark each, in order.") },
      ] },
    { id: "Q11", topic: T("Góc phương vị", "Bearings"), items: [
      { id: "a", marks: 1, ask: T("Vẽ từ điểm X một đường theo góc phương vị (bearing) 070°.", "From point X, draw a line on a bearing of 070°."),
        stim: [SVG(Q11A_NORTH, "Hướng Bắc tại điểm X", "North at point X")],
        think: [T("Góc phương vị đo từ hướng nào, quay theo chiều nào?", "A bearing is measured from which direction, turning which way?"),
          T("Đặt tâm thước đo góc tại X, số 0 trên đường Bắc, đếm 70° theo chiều kim đồng hồ.", "Put the protractor's centre on X with 0 on the North line, and count 70° clockwise.")],
        links: [L(14, 1, 0), L(14, 1, 1)],
        scheme: [P("Đường kẻ từ X lệch 70° (±2°) theo chiều kim đồng hồ so với hướng Bắc (giữa hướng Bắc và hướng Đông)", "A line from X turned 70° (±2°) clockwise from North (between North and East)", ["70", "clockwise", "chiều kim đồng hồ", "070"])],
        answer: A("Đặt thước đo góc tại X, 0° trùng hướng Bắc, đánh dấu 70° theo chiều kim đồng hồ rồi kẻ đường từ X qua dấu đó (đường nghiêng sang phải, gần hướng Đông hơn hướng Bắc).",
          "Put the protractor on X with 0° on North, mark 70° clockwise and rule a line from X through the mark (the line leans right, closer to East than to North).",
          "Bài 14.1, ý 1: góc phương vị đo từ hướng Bắc, quay theo chiều kim đồng hồ. Ý 2: viết đủ ba chữ số, 070° là 70°. Mark scheme cho sai số ±2°.",
          "Lesson 14.1, idea 1: a bearing is measured from North, turning clockwise. Idea 2: it is written with three digits, 070° means 70°. The mark scheme allows ±2°.") },
      { id: "b", marks: 1, ask: T("Hình vẽ cho vị trí hai con tàu A và B. Tìm góc phương vị của A tính từ B.", "The diagram shows two ships, A and B. Find the bearing of A from B."),
        stim: [SVG(Q11B_SHIPS, "Tại A: góc 60° giữa hướng Bắc và AB. Tại B: góc 120° giữa hướng Bắc và BA", "At A: 60° between North and AB. At B: 120° between North and BA")],
        think: [T("'From B' nghĩa là đứng ở B, bắt đầu từ hướng Bắc tại B, quay theo chiều kim đồng hồ tới khi nhìn thấy A.", "'From B' means stand at B, start at North at B and turn clockwise until you face A."),
          T("Góc 120° đánh dấu nằm phía nào của hướng Bắc? Quay theo chiều kim đồng hồ thì góc cần tìm là 120° hay phần còn lại của một vòng 360°?", "Which side of North is the marked 120°? Turning clockwise, is the bearing 120° or the rest of the full 360° turn?")],
        links: [L(14, 1, 4), L(14, 1, 3)], fields: [num("Góc phương vị / Bearing", 240, 0, "°")],
        answer: A("Tại B, góc 120° nằm ở phía ngược chiều kim đồng hồ (bên trái hướng Bắc). Quay theo chiều kim đồng hồ: 360° − 120° = 240° (cũng bằng 60° + 180°). Góc phương vị: 240 °",
          "At B the 120° is on the anticlockwise side (left of North). Turning clockwise: 360° − 120° = 240° (also 60° + 180°). The bearing is 240 °",
          "Bài 14.1, ý 1 và ý 4: góc phương vị đo theo chiều kim đồng hồ; hai đường Bắc song song nên phương vị ngược bằng phương vị đi cộng 180°: 060° + 180°.",
          "Lesson 14.1, ideas 1 and 4: bearings turn clockwise; the two North lines are parallel, so the back bearing is the bearing plus 180°: 060° + 180°.") },
    ] },
    { id: "Q12", topic: T("Vòng quay may mắn", "Spinners"), items: [
      { id: "a", marks: 1, ask: T("Safia có 4 vòng quay A, B, C, D, mỗi cái có 4 phần ghi số 1, 2, 3, 4. Bạn quay mỗi cái 200 lần và tính xác suất thực nghiệm (experimental probability) ra số 4 (bảng). Có một vòng quay KHÔNG cân đối (not fair). Đó nhiều khả năng là vòng nào?",
        "Safia has 4 spinners A, B, C and D, each with 4 sections numbered 1, 2, 3, 4. She spins each one 200 times and finds the experimental probability of a 4 (table). One spinner is NOT fair. Which one is it most likely to be?"),
        stim: [{ type: "table", caption: T("Xác suất thực nghiệm ra số 4 (200 lần quay)", "Experimental probability of a 4 (200 spins)"), head: [T("Vòng quay", "Spinner"), "A", "B", "C", "D"],
          rows: [[T("P(4) thực nghiệm", "Experimental P(4)"), "0.22", "0.16", "0.30", "0.27"]] }],
        think: [T("Nếu vòng quay cân đối, xác suất lý thuyết ra số 4 là bao nhiêu (4 phần bằng nhau)?", "If a spinner is fair, what is the theoretical probability of a 4 (4 equal sections)?"),
          T("Với 200 lần quay, kết quả thực nghiệm nào lệch XA nhất so với giá trị đó?", "With 200 spins, which experimental result is FURTHEST from that value?")],
        links: [L(13, 2, 4), L(13, 2, 1)], fields: [mc(T("Vòng quay", "Spinner"), ["A", "B", "C", "D"], 1)],
        answer: A("Cân đối thì P(4) = 1/4 = 0.25. Độ lệch: A 0.03, B 0.09, C 0.05, D 0.02. B lệch xa nhất nên nhiều khả năng B không cân đối.",
          "A fair spinner gives P(4) = 1/4 = 0.25. Differences: A 0.03, B 0.09, C 0.05, D 0.02. B is furthest away, so B is most likely not fair.",
          "Bài 13.2, ý 2: xác suất lý thuyết dựa trên kết quả đồng khả năng (1/4). Ý 5: nếu kết quả thực nghiệm lệch rất xa lý thuyết thì có thể dụng cụ không cân đối.",
          "Lesson 13.2, idea 2: theoretical probability uses equally likely outcomes (1/4). Idea 5: if an experimental result is far from the theory, the spinner may be biased.") },
      { id: "b", marks: 1, ask: T("Oliver có một vòng quay 4 phần bằng nhau ghi 1, 1, 2, 2. Bạn quay 3 lần và viết các kết quả (outcome) liền nhau thành một số có ba chữ số. Có thể tạo được bao nhiêu số KHÁC nhau?",
        "Oliver has a spinner with 4 equal sections showing 1, 1, 2, 2. He spins it 3 times and writes the outcomes side by side as a three-digit number. How many DIFFERENT three-digit numbers can he make?"),
        stim: [SVG(Q12_SPINNER, "Vòng quay của Oliver", "Oliver's spinner")],
        think: [T("Mỗi lần quay chỉ có thể ra mấy chữ số khác nhau?", "How many different digits can each spin give?"),
          T("Liệt kê có hệ thống: bắt đầu 111, 112, … hoặc vẽ sơ đồ cây với ba tầng.", "List them in order: start 111, 112, … or draw a tree diagram with three levels.")],
        links: [L(13, 1, 3), L(13, 1, 4)], fields: [num("Số các số / How many", 8)],
        answer: A("Mỗi lần quay ra 1 hoặc 2 (2 cách), nên 2 × 2 × 2 = 8 số: 111, 112, 121, 122, 211, 212, 221, 222.", "Each spin gives 1 or 2 (2 ways), so 2 × 2 × 2 = 8 numbers: 111, 112, 121, 122, 211, 212, 221, 222.",
          "Bài 13.1, ý 4: liệt kê có hệ thống – ba đồng xu có 8 kết quả, giống ba lần quay có hai kết quả. Ý 5: 112 và 121 là hai kết quả khác nhau.",
          "Lesson 13.1, idea 4: list systematically – three coins give 8 outcomes, just like three spins with two results each. Idea 5: 112 and 121 are different outcomes.") },
    ] },
    { id: "Q13", topic: T("Đi ngược một dãy số", "Working back along a sequence"),
      stim: [TXT("Một dãy số (sequence) có quy luật từ số hạng này sang số hạng kế (term-to-term rule): trừ 1½. Số hạng thứ 3 là 7.",
        "A sequence has the term-to-term rule: subtract 1½. The 3rd term is 7.")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm số hạng thứ nhất của dãy.", "Find the 1st term of the sequence."),
          think: [T("Đi từ số hạng thứ 3 về số hạng thứ 1 là đi ngược mấy bước?", "Going from the 3rd term back to the 1st term is how many steps backwards?"),
            T("Mỗi bước tiến là trừ 1½, vậy mỗi bước lùi phải làm phép tính ngược nào?", "Each step forward subtracts 1½, so what inverse operation does each step back need?")],
          links: [L(9, 1, 3), L(9, 1, 1)], fields: [num("Số hạng thứ 1 / 1st term", 10)],
          answer: A("Đi ngược hai bước, mỗi bước cộng 1½: số hạng thứ 2 = 7 + 1½ = 8½ ; số hạng thứ 1 = 8½ + 1½ = 10", "Go back two steps, adding 1½ each time: 2nd term = 7 + 1½ = 8½ ; 1st term = 8½ + 1½ = 10",
            "Bài 9.1, ý 4: muốn đi ngược về số hạng trước, làm phép tính ngược (trừ 1½ thành cộng 1½). Thử lại: 10 → 8½ → 7.",
            "Lesson 9.1, idea 4: to go back to an earlier term, use the inverse operation (subtract 1½ becomes add 1½). Check: 10 → 8½ → 7.") },
      ] },
  ] });
})();
