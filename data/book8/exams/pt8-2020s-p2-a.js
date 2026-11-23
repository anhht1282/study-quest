// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 – SPECIMEN (sample) paper for the
// curriculum published in September 2020 (UCLES 2020, 50 marks, 1 hour, calculator allowed).
// Real paper: docs/exams/math8/stage8_2020s_p2_qp.pdf + stage8_2020s_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 1–11 (part "a"). Questions 12–21 live in pt8-2020s-p2-b.js.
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
  const YN = [T("Có", "Yes"), T("Không", "No")];
  const WORDS = [T("hệ số (coefficient)", "coefficient"), T("hằng số (constant)", "constant"), T("biến số (variable)", "variable"), T("số hạng (term)", "term")];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2020s-p2"; });
  if (!ex) { ex = { id: "pt8-2020s-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề mẫu 2020)", "Progression Test Maths Stage 8 – Paper 2 (specimen paper, 2020)");
  ex.note = T("Đề mẫu của Cambridge (chương trình từ 2020): 21 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A Cambridge specimen paper (curriculum from 2020): 21 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (tracing paper optional).");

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
  const cross = function (x, y) { return "<path d='M" + (x - 4) + " " + (y - 4) + " L" + (x + 4) + " " + (y + 4) + " M" + (x - 4) + " " + (y + 4) + " L" + (x + 4) + " " + (y - 4) + "' stroke-width='1.3'/>"; };

  // Q10: websites (millions) 2004–2018. x = 70 + 22 × (year − 2004), y = 250 − 0.11 × millions.
  const Q10_GRAPH = (function () {
    const v = [52, 65, 86, 122, 172, 238, 207, 346, 697, 673, 969, 863, 1046, 1767, 1630];
    const X0 = function (i) { return 70 + 22 * i; };
    const Y0 = function (m) { return +(250 - 0.11 * m).toFixed(1); };
    let s = SVG0(420, 300) + "<g stroke-width='0.6' stroke-opacity='0.35'>";
    for (let i = 0; i <= 14; i++) s += line(X0(i), 30, X0(i), 250);
    for (let m = 0; m <= 2000; m += 200) s += line(70, Y0(m), 378, Y0(m));
    s += "</g>" + line(70, 250, 392, 250) + line(70, 250, 70, 22) + "<path d='M386 246 L392 250 L386 254 M66 28 L70 22 L74 28'/>";
    for (let m = 0; m <= 2000; m += 200) s += tx(64, Y0(m) + 4, String(m), "end", 10);
    for (let i = 0; i <= 14; i += 2) s += tx(X0(i), 266, String(2004 + i), "middle", 10);
    s += tx(224, 288, "Year", "middle", 12) + tx(84, 14, "Number of websites (millions)", "start", 11);
    s += "<polyline points='" + v.map(function (m, i) { return X0(i) + "," + Y0(m); }).join(" ") + "' stroke-width='1.6'/>";
    v.forEach(function (m, i) { s += cross(X0(i), Y0(m)); });
    return s + "</svg>";
  })();

  // Q11: grid x −4..13, y −4..8; X = 40 + 22(x + 4), Y = 20 + 22(8 − y). A = (3,3)(3,5)(4,5)(5,7)(6,4)(4,3); B = A + (6, −3).
  const GX = function (x) { return 40 + 22 * (x + 4); };
  const GY = function (y) { return 20 + 22 * (8 - y); };
  const pts = function (list) { return list.map(function (p) { return GX(p[0]) + "," + GY(p[1]); }).join(" "); };
  const Q11_GRID = (function () {
    let s = SVG0(440, 310) + "<g stroke-width='0.5' stroke-opacity='0.35' stroke-dasharray='2 2'>";
    for (let x = -4; x <= 13; x++) s += line(GX(x), GY(8), GX(x), GY(-4));
    for (let y = -4; y <= 8; y++) s += line(GX(-4), GY(y), GX(13), GY(y));
    s += "</g>" + line(GX(-4), GY(0), GX(13) + 14, GY(0)) + line(GX(0), GY(-4), GX(0), GY(8) - 12);
    s += "<path d='M" + (GX(13) + 8) + " " + (GY(0) - 4) + " L" + (GX(13) + 14) + " " + GY(0) + " L" + (GX(13) + 8) + " " + (GY(0) + 4) + "'/>";
    s += "<path d='M" + (GX(0) - 4) + " " + (GY(8) - 6) + " L" + GX(0) + " " + (GY(8) - 12) + " L" + (GX(0) + 4) + " " + (GY(8) - 6) + "'/>";
    for (let x = -4; x <= 13; x++) if (x !== 0) s += tx(GX(x), GY(0) + 13, String(x).replace("-", "−"), "middle", 9);
    for (let y = -4; y <= 8; y++) if (y !== 0) s += tx(GX(0) - 4, GY(y) + 3, String(y).replace("-", "−"), "end", 9);
    s += tx(GX(0) - 4, GY(0) + 13, "0", "end", 9) + tx(GX(13) + 18, GY(0) + 4, "x", "start", 12, true) + tx(GX(0) + 6, GY(8) - 6, "y", "start", 12, true);
    s += "<polygon points='" + pts([[3, 3], [3, 5], [4, 5], [5, 7], [6, 4], [4, 3]]) + "' fill='currentColor' fill-opacity='0.15' stroke-width='1.8'/>";
    s += "<polygon points='" + pts([[9, 0], [9, 2], [10, 2], [11, 4], [12, 1], [10, 0]]) + "' stroke-width='1.8'/>";
    s += tx(GX(4.6), GY(4.3), "A", "middle", 13, true) + tx(GX(10.6), GY(1.3), "B", "middle", 13, true);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–11", "Questions 1–11"), questions: [
    { id: "Q1", topic: T("Chia theo tỉ số ba phần", "Sharing in a three-part ratio"),
      stim: [TXT("Một quán cà phê có đĩa ba màu theo tỉ số xám : trắng : đen = 3 : 8 : 5. Tổng cộng quán có 304 cái đĩa.",
        "A café has plates in three colours in the ratio grey : white : black = 3 : 8 : 5. Altogether the café has 304 plates.")],
      items: [
        { id: "a", marks: 2, ask: T("Quán có bao nhiêu đĩa màu XÁM?", "How many GREY plates does the café have?"),
          think: [T("Ba số trong tỉ số cộng lại là bao nhiêu phần?", "How many parts do the three numbers of the ratio make altogether?"),
            T("Chia tổng số đĩa cho số phần để được giá trị một phần, rồi nhân với số phần của màu xám.", "Divide the total number of plates by the number of parts to get one part, then multiply by the grey number of parts.")],
          links: [L(12, 2, 0), L(12, 2, 1), L(12, 2, 2)], fields: [num("Đĩa xám / Grey plates", 57)],
          answer: A("3 + 8 + 5 = 16 phần ; 304 ÷ 16 = 19 đĩa mỗi phần ; xám = 3 × 19 = 57 đĩa", "3 + 8 + 5 = 16 parts ; 304 ÷ 16 = 19 plates per part ; grey = 3 × 19 = 57 plates",
            "Bài 12.2, ý 1–3: cộng các số của tỉ số, chia tổng cho số phần, nhân với số phần cần tìm. Mark scheme: 304 ÷ 16 (hay 19) được 1 điểm.",
            "Lesson 12.2, ideas 1–3: add the ratio numbers, divide the total by the parts, multiply by the parts you need. Mark scheme: 304 ÷ 16 (or 19) earns 1 mark.") },
      ] },
    { id: "Q2", topic: T("Đổi dặm sang km", "Miles to kilometres"), items: [
      { id: "a", marks: 1, ask: T("30 dặm (mile) bằng khoảng bao nhiêu km?", "About how many kilometres are equal to 30 miles?"),
        think: [T("Nhớ cặp quy đổi của sách: 5 dặm ứng với mấy km?", "Recall the book's pair: 5 miles is about how many km?"),
          T("30 dặm gấp mấy lần 5 dặm? Số km phải lớn hơn số dặm.", "How many lots of 5 miles are in 30 miles? The km number must be bigger than the miles number.")],
        links: [L(15, 1, 0), L(15, 1, 2)], fields: [num("km", 48, 0.3, "km")],
        answer: A("30 ÷ 5 = 6 ; 6 × 8 = 48 km (hoặc 30 × 1,6 = 48 km). Mark scheme nhận mọi giá trị từ 48 đến 48,3.", "30 ÷ 5 = 6 ; 6 × 8 = 48 km (or 30 × 1.6 = 48 km). The mark scheme accepts anything from 48 to 48.3.",
          "Bài 15.1, ý 1 và 3: 5 dặm ≈ 8 km, nên dặm sang km thì nhân 1,6 (hay chia 5 rồi nhân 8).",
          "Lesson 15.1, ideas 1 and 3: 5 miles ≈ 8 km, so miles to km is × 1.6 (or ÷ 5 then × 8).") },
    ] },
    { id: "Q3", topic: T("Xác suất và liệt kê có hệ thống", "Probability and listing systematically"), items: [
      { id: "a", marks: 1,
        stim: [TXT("Mật khẩu của một máy tính là MỘT trong năm mật khẩu sau (khả năng như nhau): 245tcb3, 541tcb2, 315tcc1, 924tcc5, 815tce2. Angelique nói xác suất để mật khẩu có chữ b là 1/5.",
          "A laptop password is ONE of these five (all equally likely): 245tcb3, 541tcb2, 315tcc1, 924tcc5, 815tce2. Angelique says the probability that the password contains the letter b is 1/5.")],
        ask: T("Angelique nói đúng hay KHÔNG đúng? Giải thích.", "Is Angelique correct or NOT correct? Explain your answer."),
        think: [T("Đếm xem trong năm mật khẩu có bao nhiêu cái chứa chữ b.", "Count how many of the five passwords contain the letter b."),
          T("Xác suất = số kết quả thuận lợi ÷ tổng số kết quả. So với 1/5.", "Probability = favourable outcomes ÷ all outcomes. Compare with 1/5.")],
        links: [L(13, 1, 2)],
        scheme: [P("Chọn «không đúng» và giải thích: có 2 trong 5 mật khẩu chứa chữ b nên xác suất là 2/5",
          "Ticks 'not correct' and explains: 2 of the 5 passwords contain b, so the probability is 2/5",
          ["2/5", "2 out of 5", "2 trong 5", "not correct", "không đúng", "two"])],
        answer: A("Không đúng. Có 2 mật khẩu chứa chữ b (245tcb3 và 541tcb2) trong 5 mật khẩu, nên xác suất là 2/5, không phải 1/5.",
          "Not correct. 2 passwords contain b (245tcb3 and 541tcb2) out of 5, so the probability is 2/5, not 1/5.",
          "Bài 13.1, ý 3: với các kết quả đồng khả năng, P = số kết quả thuận lợi ÷ tổng số kết quả = 2 ÷ 5. Mark scheme nhận cả lời ngắn «nó phải là 2/5».",
          "Lesson 13.1, idea 3: with equally likely outcomes, P = favourable ÷ total = 2 ÷ 5. The mark scheme also accepts the short 'it should be 2/5'.") },
      { id: "b", marks: 2,
        stim: [TXT("Mã điện thoại của Angelique gồm bốn chữ số KHÁC NHAU, lấy từ 1 đến 9. Chữ số ĐẦU TIÊN là 6, ba chữ số còn lại đều là số chẵn.",
          "Angelique's phone code is four DIFFERENT digits from 1 to 9. The FIRST digit is 6 and the other three digits are even.")],
        ask: T("Liệt kê TẤT CẢ các mã bốn chữ số có thể có.", "List ALL the possible four-digit codes."),
        think: [T("Những chữ số chẵn nào từ 1 đến 9 còn dùng được, khi 6 đã nằm ở vị trí đầu?", "Which even digits from 1 to 9 are still free once 6 is in first place?"),
          T("Có ba chữ số để xếp vào ba chỗ. Cố định chữ số thứ hai rồi đổi chỗ hai chữ số cuối – làm có thứ tự để không sót, không lặp.", "Three digits fill three places. Fix the second digit, then swap the last two – work in order so you miss none and repeat none.")],
        links: [L(13, 1, 3)],
        scheme: [P("Cả sáu mã, mỗi mã bắt đầu bằng 6 và dùng 2, 4, 8 một lần: 6248, 6284, 6428, 6482, 6842, 6824", "All six codes, each starting with 6 and using 2, 4, 8 once: 6248, 6284, 6428, 6482, 6842, 6824",
          ["6248", "6284", "6428", "6482", "6842", "6824"]),
          P("Không lặp mã nào và không thiếu mã nào (thiếu hoặc lặp một mã chỉ được 1 điểm)", "No code repeated and none missing (one missing or repeated earns only 1 mark)",
            ["six", "sáu", "6 codes", "6 mã", "no repeat", "không lặp"])],
        answer: A("Chữ số chẵn còn lại: 2, 4, 8. Mã: 6248, 6284, 6428, 6482, 6842, 6824 (3 × 2 × 1 = 6 mã).",
          "The free even digits are 2, 4, 8. Codes: 6248, 6284, 6428, 6482, 6842, 6824 (3 × 2 × 1 = 6 codes).",
          "Bài 13.1, ý 4: liệt kê có hệ thống để không sót kết quả. Mark scheme: thiếu hoặc lặp một mã (hay viết các bộ ba 248, 284… mà quên số 6) được 1 điểm.",
          "Lesson 13.1, idea 4: list systematically so no outcome is missed. Mark scheme: one code missing or repeated (or the triples 248, 284… without the 6) earns 1 mark.") },
    ] },
    { id: "Q4", topic: T("Phần trăm giảm (percentage decrease) – dùng hệ số nhân", "Percentage decrease – using a multiplier"), items: [
      { id: "a", marks: 2, ask: T("Hassan mua một căn hộ giá $78 000. Sau một năm, giá trị căn hộ GIẢM 5%. Tính giá trị mới.", "Hassan buys an apartment for $78 000. After one year its value DECREASES by 5%. Work out the new value."),
        think: [T("Giảm 5% thì còn lại bao nhiêu phần trăm giá trị cũ?", "After a 5% decrease, what percentage of the old value is left?"),
          T("Đổi phần trăm còn lại thành số thập phân rồi nhân với giá cũ. Hoặc tính 5% rồi TRỪ đi.", "Change the percentage left into a decimal and multiply the old price by it. Or work out 5% and SUBTRACT it.")],
        links: [L(10, 2, 1), L(10, 1, 1)], fields: [num("$", 74100, 0, "$")],
        answer: A("Hệ số nhân 1 − 0,05 = 0,95 ; 78 000 × 0,95 = 74100 $ (hoặc 5% của 78 000 là 3 900 ; 78 000 − 3 900 = $74100).",
          "Multiplier 1 − 0.05 = 0.95 ; 78 000 × 0.95 = $ 74100 (or 5% of 78 000 is 3 900 ; 78 000 − 3 900 = $ 74100).",
          "Bài 10.2, ý 2: giảm p% là nhân (1 − p/100). Bài 10.1, ý 2: hoặc tính p% rồi trừ đi. Mark scheme: 78 000 × 0,95 hoặc thấy 3 900 được 1 điểm; ra 81 900 (cộng nhầm) cũng được 1 điểm.",
          "Lesson 10.2, idea 2: a p% decrease is × (1 − p/100). Lesson 10.1, idea 2: or work out p% and subtract it. Mark scheme: 78 000 × 0.95 or 3 900 seen earns 1 mark; 81 900 (added by mistake) also earns 1.") },
    ] },
    { id: "Q5", topic: T("Đổi chủ thể (subject) của công thức", "Changing the subject of a formula"), items: [
      { id: "a", marks: 1, ask: T("Cho công thức p = m/3 (m chia 3). Biến đổi để m là chủ thể: m = …", "The formula is p = m/3 (m divided by 3). Rearrange it to make m the subject: m = …"),
        think: [T("Lúc này m đang bị làm gì? Phép toán ngược của nó là gì?", "What is being done to m now? What is the inverse operation?"),
          T("Làm cùng một phép toán với cả hai vế để m đứng một mình.", "Do the same operation to both sides so that m stands alone.")],
        links: [L(2, 2, 3)], fields: [txt("m =", "3p", ["3×p", "p×3", "m=3p"])],
        answer: A("p = m/3 → nhân hai vế với 3 → 3p = m, tức m = 3p", "p = m/3 → multiply both sides by 3 → 3p = m, so m = 3p",
          "Bài 2.2, ý 4: đổi chủ thể bằng phép toán ngược. m bị chia cho 3, nên nhân cả hai vế với 3.",
          "Lesson 2.2, idea 4: change the subject with inverse operations. m is divided by 3, so multiply both sides by 3.") },
    ] },
    { id: "Q6", topic: T("Phân số và số thập phân vô hạn tuần hoàn", "Fractions and recurring decimals"), items: [
      { id: "a", marks: 1, ask: T("Với mỗi phân số: nó có bằng một số thập phân vô hạn tuần hoàn (recurring decimal) không? (Đề yêu cầu khoanh TẤT CẢ.)", "For each fraction: is it equal to a recurring decimal? (The paper asks you to ring ALL of them.)"),
        think: [T("Dùng máy tính chia tử cho mẫu: phép chia có dừng lại không?", "Use the calculator to divide the numerator by the denominator: does the division stop?"),
          T("Hoặc nhìn mẫu số: nó chỉ có thừa số nguyên tố 2 và 5, hay có thừa số khác?", "Or look at the denominator: does it have only the prime factors 2 and 5, or another one?")],
        links: [L(7, 1, 1), L(7, 1, 3)],
        fields: [mc("1/3", YN, 0), mc("1/5", YN, 1), mc("1/7", YN, 0), mc("1/8", YN, 1)],
        answer: A("1/3 = 0.333… (có) ; 1/5 = 0.2 (không) ; 1/7 = 0.142857142857… (có) ; 1/8 = 0.125 (không). Khoanh 1/3 và 1/7.",
          "1/3 = 0.333… (yes) ; 1/5 = 0.2 (no) ; 1/7 = 0.142857142857… (yes) ; 1/8 = 0.125 (no). Ring 1/3 and 1/7.",
          "Bài 7.1, ý 4: mẫu chỉ có thừa số 2 và 5 (5, 8 = 2³) cho số hữu hạn; mẫu có thừa số 3 hay 7 cho số tuần hoàn. Phải đúng cả hai mới được điểm.",
          "Lesson 7.1, idea 4: a denominator with only factors 2 and 5 (5, 8 = 2³) gives a terminating decimal; a factor 3 or 7 gives a recurring one. Both must be right for the mark.") },
    ] },
    { id: "Q7", topic: T("Bất đẳng thức với số nguyên", "An inequality with a whole number"), items: [
      { id: "a", marks: 1, ask: T("x là một số nguyên (whole number) và x ≥ 0.5. Viết giá trị NHỎ NHẤT có thể của x.", "x is a whole number and x ≥ 0.5. Write down the SMALLEST possible value of x."),
        think: [T("≥ nghĩa là gì? x có thể là 0.5 không, khi x phải là số nguyên?", "What does ≥ mean? Can x be 0.5 when x must be a whole number?"),
          T("Tìm số nguyên đầu tiên lớn hơn hoặc bằng 0.5 trên trục số.", "Find the first whole number that is greater than or equal to 0.5 on the number line.")],
        links: [L(2, 6, 0), L(2, 6, 3)], fields: [num("x =", 1)],
        answer: A("0.5 không phải số nguyên; số nguyên nhỏ nhất ≥ 0.5 là x = 1 (số 0 nhỏ hơn 0.5 nên không được).", "0.5 is not a whole number; the smallest whole number ≥ 0.5 is x = 1 (0 is less than 0.5, so it is not allowed).",
          "Bài 2.6, ý 1: ≥ là «lớn hơn hoặc bằng». Ý 4: kiểm tra các số nguyên ở gần điểm đầu xem có thỏa không.",
          "Lesson 2.6, idea 1: ≥ means 'greater than or equal to'. Idea 4: test the whole numbers near the end point.") },
    ] },
    { id: "Q8", topic: T("Số hạng tổng quát của dãy số", "The nth term of a sequence"), items: [
      { id: "a", marks: 1, ask: T("Số hạng tổng quát (nth term) của một dãy số là 15 − n/2. Tính số hạng thứ 8.", "The nth term of a sequence is 15 − n/2. Work out the 8th term."),
        think: [T("Số hạng thứ 8 nghĩa là thay n bằng số nào?", "The 8th term means replacing n with which number?"),
          T("Nhớ thứ tự phép tính: chia trước, trừ sau.", "Remember the order of operations: divide first, then subtract.")],
        links: [L(9, 3, 1)], fields: [num("Số hạng thứ 8 / 8th term", 11)],
        answer: A("n = 8: 15 − 8/2 = 15 − 4 = 11", "n = 8: 15 − 8/2 = 15 − 4 = 11",
          "Bài 9.3, ý 2: muốn tìm số hạng thứ k thì thay n = k vào biểu thức.", "Lesson 9.3, idea 2: to find the kth term, substitute n = k into the expression.") },
      { id: "b", marks: 2,
        stim: [TXT("Một dãy số KHÁC có năm số hạng đầu là 1, 6, 11, 16, 21, …", "A DIFFERENT sequence starts 1, 6, 11, 16, 21, …")],
        ask: T("Tìm số hạng tổng quát (nth term) của dãy số này.", "Work out the nth term of this sequence."),
        think: [T("Mỗi bước dãy tăng thêm bao nhiêu? Số đó là hệ số của n.", "By how much does the sequence go up each step? That number goes in front of n."),
          T("Thay n = 1 vào phần «hệ số × n»: cần cộng hay trừ bao nhiêu để ra số hạng đầu?", "Put n = 1 into the 'number × n' part: what must you add or subtract to get the first term?"),
          T("Kiểm tra lại với n = 2.", "Check with n = 2.")],
        links: [L(9, 3, 2), L(9, 2, 2)], fields: [txt("nth term =", "5n-4", ["-4+5n", "5×n-4"])],
        answer: A("Mỗi bước tăng 5 → 5n. Với n = 1: 5 × 1 = 5, cần trừ 4 để được 1. Số hạng tổng quát: 5n − 4 (kiểm tra n = 2: 10 − 4 = 6 ✓).",
          "It goes up by 5 each time → 5n. For n = 1: 5 × 1 = 5, subtract 4 to get 1. The nth term is 5n − 4 (check n = 2: 10 − 4 = 6 ✓).",
          "Bài 9.3, ý 3: hệ số của n bằng mức tăng, rồi cộng/trừ để khớp số hạng đầu. Mark scheme: 5n + c hoặc kn − 4 được 1 điểm; viết «n = 5n − 4» cũng chỉ được 1 điểm.",
          "Lesson 9.3, idea 3: the number in front of n is the step, then add or subtract to fit the first term. Mark scheme: 5n + c or kn − 4 earns 1 mark; writing 'n = 5n − 4' also earns only 1.") },
    ] },
    { id: "Q9", topic: T("Tên các phần của một biểu thức", "Naming the parts of an expression"),
      stim: [TXT("Xét biểu thức (expression) 3x + 5. Bốn từ cần dùng, mỗi từ một lần: coefficient (hệ số), constant (hằng số), variable (biến số), term (số hạng).",
        "Look at the expression 3x + 5. Four words to use, each once: coefficient, constant, variable, term.")],
      items: [
        { id: "a", marks: 1, ask: T("Điền từ đúng vào mỗi câu: «x là một …», «5 là một …», «3 là … của x», «3x là một …».", "Put the right word in each sentence: 'x is a …', '5 is a …', '3 is the … of x', '3x is a …'."),
          think: [T("Phần nào có thể nhận nhiều giá trị khác nhau? Phần nào luôn giữ nguyên giá trị?", "Which part can take many different values? Which part always keeps the same value?"),
            T("Số đứng ngay trước chữ và nhân với chữ gọi là gì? Các phần được nối bằng dấu + hoặc − gọi là gì?", "What do we call the number in front of a letter that multiplies it? What are the parts joined by + or − called?")],
          links: [L(2, 1, 0)],
          fields: [mc("x", WORDS, 2), mc("5", WORDS, 1), mc("3 (… của x / … of x)", WORDS, 0), mc("3x", WORDS, 3)],
          answer: A("x là biến số (variable) ; 5 là hằng số (constant) ; 3 là hệ số (coefficient) của x ; 3x là một số hạng (term).",
            "x is a variable ; 5 is a constant ; 3 is the coefficient of x ; 3x is a term.",
            "Bài 2.1, ý 1: trong 3n + 8 thì n là biến, 3 là hệ số, 8 là hằng số, 3n và 8 là các số hạng. Ở đây giống hệt với x và 5. Cả bốn đúng mới được điểm.",
            "Lesson 2.1, idea 1: in 3n + 8, n is the variable, 3 the coefficient, 8 the constant, and 3n and 8 are terms. Here it is the same with x and 5. All four must be right for the mark.") },
      ] },
    { id: "Q10", topic: T("Số trang web trên thế giới", "The number of websites in the world"),
      stim: [TXT("Safia tìm hiểu xem số trang web trên thế giới thay đổi thế nào theo thời gian.", "Safia investigates how the number of websites in the world has changed over time.")],
      items: [
        { id: "a", marks: 1, ask: T("Năm 1999 có 3 177 453 trang web. Viết số này làm tròn đến 2 chữ số có nghĩa (significant figure).", "In 1999 there were 3 177 453 websites. Write this number correct to 2 significant figures."),
          think: [T("Chữ số có nghĩa thứ nhất và thứ hai là chữ số nào? Nhìn chữ số ngay sau chữ số thứ hai.", "Which are the 1st and 2nd significant figures? Look at the digit just after the 2nd one."),
            T("Đừng bỏ mất độ lớn: các hàng bị bỏ phải thay bằng số 0.", "Do not lose the size: the dropped places become zeros.")],
          links: [L(3, 2, 1), L(3, 2, 2)], fields: [txt("≈", "3200000", ["3 200 000", "3,200,000", "3.2 million", "3,2 triệu", "3.2 triệu", "3.2×10^6", "3.2×10⁶"])],
          answer: A("3 177 453: hai chữ số đầu là 3 và 1, chữ số tiếp theo là 7 ≥ 5 nên 31 thành 32 → 3 200 000 (tức 3.2 million).",
            "3 177 453: the first two digits are 3 and 1, the next digit 7 ≥ 5 so 31 becomes 32 → 3 200 000 (that is 3.2 million).",
            "Bài 3.2, ý 2: nhìn chữ số ngay bên phải chữ số có nghĩa thứ hai. Ý 3: số lớn phải giữ các số 0 thay chỗ. Mark scheme nhận cả 3.2 million hay 3.2 × 10⁶.",
            "Lesson 3.2, idea 2: look at the digit just right of the 2nd significant figure. Idea 3: a big number keeps zeros as place holders. The mark scheme also accepts 3.2 million or 3.2 × 10⁶.") },
        { id: "bi", marks: 1,
          stim: [SVG(Q10_GRAPH, "Biểu đồ theo thời gian: số trang web (triệu) mỗi năm từ 2004 đến 2018, mỗi năm một dấu ×, các dấu được nối bằng đoạn thẳng",
            "Time series graph: the number of websites (millions) each year from 2004 to 2018, one cross per year, crosses joined by straight lines")],
          ask: T("Đọc biểu đồ theo thời gian (time series graph): năm ĐẦU TIÊN mà số trang web vượt quá 200 triệu là năm nào?", "Read the time series graph: in which year did the number of websites FIRST go over 200 million?"),
          think: [T("Tìm vạch 200 trên trục đứng và nhìn dọc theo nó từ trái sang phải.", "Find the 200 line on the vertical axis and look along it from left to right."),
            T("Mỗi cột lưới là một năm; chỉ nhãn năm chẵn được ghi – đếm cột cho đúng.", "Each grid column is one year; only even years are labelled – count the columns carefully.")],
          links: [L(16, 2, 0), L(16, 2, 2)], fields: [num("Năm / Year", 2009)],
          answer: A("Các dấu × còn dưới 200 triệu đến năm 2008; dấu của năm 2009 (cột sau 2008) cao hơn vạch 200 → 2009.",
            "The crosses stay below 200 million up to 2008; the cross for 2009 (the column after 2008) is above the 200 line → 2009.",
            "Bài 16.2, ý 1: trục ngang là thời gian, mỗi dấu là một số đo. Ý 3: chỉ các dấu là dữ liệu thật – đọc ở dấu, không đọc ở giữa đoạn nối.",
            "Lesson 16.2, idea 1: the horizontal axis is time and each cross is a measurement. Idea 3: only the crosses are real data – read at a cross, not part-way along a line.") },
        { id: "bii", marks: 1,
          stim: [SVG(Q10_GRAPH, "Cùng biểu đồ số trang web (triệu) từ 2004 đến 2018", "The same graph of websites (millions) from 2004 to 2018")],
          ask: T("Hai năm liên tiếp (consecutive) nào có mức tăng số trang web LỚN NHẤT? Viết năm trước và năm sau.", "Which two consecutive years had the BIGGEST increase in the number of websites? Write the earlier and the later year."),
          think: [T("Tìm đoạn nối đi LÊN dốc nhất – đoạn đó nối hai năm nào?", "Find the line segment that climbs most STEEPLY – which two years does it join?"),
            T("So sánh vài ứng viên bằng phép trừ: giá trị sau − giá trị trước.", "Compare a few candidates by subtracting: later value − earlier value.")],
          links: [L(16, 2, 3), L(16, 2, 1)], fields: [num("Năm trước / Earlier year", 2016), num("Năm sau / Later year", 2017)],
          answer: A("Đoạn dốc nhất đi từ khoảng 1050 triệu (năm 2016) lên khoảng 1770 triệu (năm 2017): tăng hơn 700 triệu. Đoạn dốc thứ hai (2011 → 2012) chỉ tăng khoảng 350 triệu.",
            "The steepest segment goes from about 1050 million (in 2016) to about 1770 million (in 2017): a rise of over 700 million. The next steepest (2011 → 2012) only rises about 350 million.",
            "Bài 16.2, ý 4: thay đổi giữa hai thời điểm = giá trị sau − giá trị trước; trên biểu đồ, đoạn dốc nhất cho mức tăng lớn nhất.",
            "Lesson 16.2, idea 4: change between two times = later value − earlier value; on the graph the steepest segment shows the biggest rise.") },
        { id: "c", marks: 1, ask: T("Năm 1991 chỉ có 1 trang web; năm 1992 có 10 trang web. Tính phần trăm thay đổi (percentage change) từ 1991 đến 1992.", "In 1991 there was 1 website; in 1992 there were 10 websites. Work out the percentage change from 1991 to 1992."),
          think: [T("Thay đổi bao nhiêu trang web? Chia cho giá trị nào – giá trị cũ hay mới?", "By how many websites did it change? Divide by which value – the old one or the new one?"),
            T("Nhân với 100 để ra phần trăm. Phần trăm tăng có thể lớn hơn 100%.", "Multiply by 100 to get a percentage. A percentage increase can be more than 100%.")],
          links: [L(10, 1, 0), L(10, 1, 4)], fields: [num("%", 900, 0, "%")],
          answer: A("Thay đổi = 10 − 1 = 9 ; 9 ÷ 1 × 100 = 900 % (tăng). Chú ý: không phải 1000%.", "Change = 10 − 1 = 9 ; 9 ÷ 1 × 100 = 900 % (an increase). Careful: not 1000%.",
            "Bài 10.1, ý 1: phần trăm thay đổi = thay đổi ÷ giá trị CŨ × 100%. Ý 5: phần trăm tăng có thể vượt 100%.",
            "Lesson 10.1, idea 1: percentage change = change ÷ OLD value × 100%. Idea 5: a percentage increase can be more than 100%.") },
      ] },
    { id: "Q11", topic: T("Phản xạ và tịnh tiến hình", "Reflecting and translating shapes"),
      stim: [TXT("Hai hình A và B vẽ trên lưới tọa độ (coordinates). Các đỉnh của A: (3, 3), (3, 5), (4, 5), (5, 7), (6, 4), (4, 3). Các đỉnh của B: (9, 0), (9, 2), (10, 2), (11, 4), (12, 1), (10, 0).",
        "Shapes A and B are drawn on a coordinate grid. Vertices of A: (3, 3), (3, 5), (4, 5), (5, 7), (6, 4), (4, 3). Vertices of B: (9, 0), (9, 2), (10, 2), (11, 4), (12, 1), (10, 0)."),
        SVG(Q11_GRID, "Lưới: x từ −4 đến 13, y từ −4 đến 8. Hình A (tô nhạt) ở trên, hình B ở bên phải phía dưới", "Grid: x from −4 to 13, y from −4 to 8. Shape A (shaded) is higher up, shape B lower down on the right")],
      items: [
        { id: "ai", marks: 2, ask: T("Vẽ ảnh phản xạ (reflect) của hình A qua đường thẳng y = 2 (trên giấy).", "Reflect shape A in the line y = 2 (draw it on paper)."),
          think: [T("Đường y = 2 nằm ngang hay thẳng đứng? Kẻ nó trước làm đường gương (mirror line).", "Is the line y = 2 horizontal or vertical? Draw it first as the mirror line."),
            T("Mỗi đỉnh và ảnh của nó cách đều đường gương: đỉnh cao hơn đường bao nhiêu ô thì ảnh thấp hơn bấy nhiêu ô. Tọa độ x giữ nguyên.", "Each vertex and its image are the same distance from the mirror line: as many squares above the line as the image is below it. The x-coordinate stays the same.")],
          links: [L(14, 4, 0), L(14, 4, 1), L(14, 4, 2)],
          scheme: [P("Ảnh có đủ 6 đỉnh đúng: (3, 1), (3, −1), (4, −1), (5, −3), (6, 0), (4, 1) – ít nhất 5 đỉnh đúng được 1 điểm", "The image has all 6 correct vertices: (3, 1), (3, −1), (4, −1), (5, −3), (6, 0), (4, 1) – 5 correct vertices earn 1 mark",
            ["(5, -3)", "(5, −3)", "(6, 0)", "(3, 1)", "(3, -1)", "(4, -1)", "(4, 1)"]),
            P("Đường y = 2 được kẻ (nằm ngang) và hình đã lật qua nó, không lật nhầm qua x = 2", "The line y = 2 is drawn (horizontal) and the shape is flipped over it, not over x = 2 by mistake",
              ["y = 2", "y=2", "horizontal", "nằm ngang", "mirror", "gương"])],
          answer: A("Kẻ đường nằm ngang y = 2. Mỗi đỉnh (x, y) → (x, 4 − y): (3, 3)→(3, 1) ; (3, 5)→(3, −1) ; (4, 5)→(4, −1) ; (5, 7)→(5, −3) ; (6, 4)→(6, 0) ; (4, 3)→(4, 1). Nối lại theo thứ tự.",
            "Draw the horizontal line y = 2. Each vertex (x, y) → (x, 4 − y): (3, 3)→(3, 1) ; (3, 5)→(3, −1) ; (4, 5)→(4, −1) ; (5, 7)→(5, −3) ; (6, 4)→(6, 0) ; (4, 3)→(4, 1). Join them in order.",
            "Bài 14.4, ý 1: y = số là đường nằm ngang. Ý 3: qua y = b thì x giữ nguyên, y' = 2b − y; ở đây b = 2 nên y' = 4 − y. Mark scheme: kẻ đúng y = 2, hoặc 5 đỉnh đúng, hoặc lật đúng qua x = 2 được 1 điểm.",
            "Lesson 14.4, idea 1: y = number is a horizontal line. Idea 3: in y = b, x stays and y' = 2b − y; here b = 2 so y' = 4 − y. Mark scheme: y = 2 drawn, or 5 correct vertices, or a correct reflection in x = 2 earns 1 mark.") },
        { id: "aii", marks: 1, ask: T("Viết vectơ cột (column vector) tịnh tiến (translate) hình A thành hình B.", "Write down the column vector that translates shape A onto shape B."),
          think: [T("Chọn một đỉnh của A và đỉnh tương ứng của B (ví dụ góc dưới bên trái của phần hình vuông).", "Pick a vertex of A and the matching vertex of B (for example the bottom-left corner of the square part)."),
            T("Sang phải bao nhiêu ô (số trên)? Lên hay xuống bao nhiêu ô (số dưới, xuống thì âm)?", "How many squares right (top number)? How many up or down (bottom number, down is negative)?")],
          links: [L(14, 3, 2), L(14, 3, 3)], fields: [num("Số trên / Top (x)", 6), txt("Số dưới / Bottom (y)", "-3", ["−3"])],
          answer: A("(3, 3) của A ↦ (9, 0) của B: sang phải 9 − 3 = 6, xuống 3 (0 − 3 = −3). Vectơ (6, −3) – viết 6 ở trên, −3 ở dưới.",
            "(3, 3) on A ↦ (9, 0) on B: right 9 − 3 = 6, down 3 (0 − 3 = −3). The vector is (6, −3) – 6 on top, −3 underneath.",
            "Bài 14.3, ý 3: số trên là dịch ngang (phải dương), số dưới là dịch đứng (xuống âm). Ý 4: vectơ = tọa độ ảnh − tọa độ vật.",
            "Lesson 14.3, idea 3: the top number is the move across (right positive), the bottom is the move up/down (down negative). Idea 4: vector = image coordinates − object coordinates.") },
        { id: "b", marks: 1,
          stim: [TXT("Trên một lưới KHÁC, hình C được tịnh tiến thành hình D theo vectơ cột (−11, −14) (số trên −11, số dưới −14).",
            "On a DIFFERENT grid, shape C is translated onto shape D by the column vector (−11, −14) (top −11, bottom −14).")],
          ask: T("Viết vectơ cột đưa hình D trở về hình C.", "Write down the column vector that translates shape D back onto shape C."),
          think: [T("Đi về chỗ cũ là đi ngược lại: trái thành phải, xuống thành lên.", "Going back means reversing the move: left becomes right, down becomes up."),
            T("Quãng đường giữ nguyên, chỉ đổi dấu của từng số.", "The distances stay the same; only the sign of each number changes.")],
          links: [L(14, 3, 3), L(14, 3, 5)], fields: [num("Số trên / Top (x)", 11), num("Số dưới / Bottom (y)", 14)],
          answer: A("Vectơ quay về là (−a, −b): đổi dấu (−11, −14) được (11, 14) – 11 ở trên, 14 ở dưới.", "The return vector is (−a, −b): changing the signs of (−11, −14) gives (11, 14) – 11 on top, 14 underneath.",
            "Bài 14.3, ý 4: vectơ quay về chỗ cũ là (−a, −b). Ý 6: cùng quãng, hướng ngược lại.",
            "Lesson 14.3, idea 4: the vector back to the start is (−a, −b). Idea 6: the same distance in the opposite direction.") },
      ] },
  ] });
})();
