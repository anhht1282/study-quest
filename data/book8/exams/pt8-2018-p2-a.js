// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2018, 45 marks, 55 min,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2018_p2_qp.pdf (+ stage8_2018_ms.pdf, Paper 2 part).
// Format: EXAM_GUIDE.md. This file: questions 1–11 (part "a"). Questions 12–21 live in pt8-2018-p2-b.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2018-p2"; });
  if (!ex) { ex = { id: "pt8-2018-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2018)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2018)");
  ex.note = T("Đề thật của Cambridge: 21 câu, 45 điểm, 55 phút, ĐƯỢC dùng máy tính. Cần thước kẻ, compa (bộ dụng cụ hình học); giấy can tùy chọn.",
    "A real Cambridge paper: 21 questions, 45 marks, 55 minutes, calculator ALLOWED. You need a ruler and compasses (geometrical instruments); tracing paper is optional.");

  // ---- Redrawn figures (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const line = function (x1, y1, x2, y2, extra) {
    return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (extra || "") + "/>";
  };
  // light grid: vertical lines every dx from x0 to x1, horizontal every dy from y0 to y1
  const grid = function (x0, x1, dx, y0, y1, dy) {
    let s = "<g stroke-width='0.5' stroke-opacity='0.3'>";
    for (let x = x0; x <= x1 + 0.01; x += dx) s += line(+x.toFixed(2), y0, +x.toFixed(2), y1);
    for (let y = y0; y <= y1 + 0.01; y += dy) s += line(x0, +y.toFixed(2), x1, +y.toFixed(2));
    return s + "</g>";
  };

  // Q3: x = 60 + 10 × minutes after 10:00, y = 270 − 100 × km. Aiko 10:00→10:10 (1 km)→10:29 (2.3 km); Mia 10:08→10:22 (2.3 km).
  const Q3_GRAPH = (function () {
    let s = SVG0(400, 320) + grid(60, 360, 10, 20, 270, 10) + line(60, 270, 375, 270) + line(60, 270, 60, 12);
    ["10:00", "10:05", "10:10", "10:15", "10:20", "10:25", "10:30"].forEach(function (l, i) { s += tx(60 + 50 * i, 287, l, "middle", 11); });
    ["0", "0.5", "1", "1.5", "2", "2.5"].forEach(function (l, i) { s += tx(54, 274 - 50 * i, l, "end", 11); });
    s += tx(210, 308, "Time", "middle", 12) + tx(14, 140, "km", "middle", 12);
    s += "<polyline points='60,270 160,170 350,40' stroke-width='2'/>" + "<polyline points='140,270 280,40' stroke-width='2' stroke-dasharray='6 4'/>";
    s += tx(272, 34, "Mia", "end", 12) + tx(352, 34, "Aiko", "middle", 12);
    return s + "</svg>";
  })();

  // Q7: x = 60 + 0.3 × dollars, y = 250 − 0.3 × pounds; the line goes from (0, 0) to ($1000, £625).
  const Q7_GRAPH = (function () {
    let s = SVG0(400, 300) + grid(60, 360, 6, 40, 250, 6) + line(60, 250, 372, 250) + line(60, 250, 60, 30);
    for (let i = 0; i <= 10; i++) s += tx(60 + 30 * i, 266, String(100 * i), "middle", 10);
    for (let j = 0; j <= 7; j++) s += tx(54, 254 - 30 * j, String(100 * j), "end", 10);
    s += tx(210, 286, "US dollars ($)", "middle", 12) + tx(20, 26, "UK pounds (£)", "start", 12);
    s += line(60, 250, 360, 62.5, " stroke-width='2'");
    return s + "</svg>";
  })();

  // Q9: rectangle ABCD 7 cm × 6 cm; E on DC with DE = 3 cm, EC = 4 cm; triangle AEC shaded.
  const Q9_RECT = SVG0(380, 240) +
    "<polygon points='60,30 300,30 300,190 60,190'/>" +
    "<polygon points='60,30 162.9,190 300,190' fill='currentColor' fill-opacity='0.25'/>" +
    tx(50, 26, "A", "end", 14) + tx(310, 26, "B", "start", 14) + tx(310, 206, "C", "start", 14) + tx(50, 206, "D", "end", 14) +
    tx(111, 212, "3 cm", "middle", 12) + tx(231, 212, "4 cm", "middle", 12) + line(162.9, 186, 162.9, 196) +
    tx(306, 115, "6 cm", "start", 12) + tx(372, 120, "NOT TO SCALE", "end", 10) + "</svg>";

  ex.parts.push({ id: "a", order: 1, title: T("Câu 1–11", "Questions 1–11"), questions: [
    { id: "Q1", topic: T("Tỉ số ba phần – rút gọn", "Three-part ratio – simplest form"),
      stim: [TXT("Trong một căn phòng có 12 người lớn, 24 bạn gái và 6 bạn trai.", "A room holds 12 adults, 24 girls and 6 boys.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết tỉ số người lớn : bạn gái : bạn trai ở dạng tối giản.", "Write the ratio adults : girls : boys in its simplest form."),
          think: [T("Tìm số lớn nhất chia hết cả ba số (ƯCLN).", "Find the biggest number that divides all three numbers (the HCF)."),
            T("Chia CẢ BA số cho cùng một số, giữ đúng thứ tự người lớn, gái, trai.", "Divide ALL THREE numbers by the same number and keep the order adults, girls, boys.")],
          links: [L(12, 1, 2), L(12, 1, 4)],
          fields: [num("Người lớn / Adults", 2), num("Bạn gái / Girls", 4), num("Bạn trai / Boys", 1)],
          answer: A("ƯCLN của 12, 24, 6 là 6: 12 : 24 : 6 = 2 : 4 : 1 (người lớn 2 , gái 4 , trai 1 ).", "The HCF of 12, 24 and 6 is 6: 12 : 24 : 6 = 2 : 4 : 1 (adults 2 , girls 4 , boys 1 ).",
            "Bài 12.1, ý 3 và 5: chia tất cả các số cho ƯCLN; tỉ số ba phần phải chia cả ba số.", "Lesson 12.1, ideas 3 and 5: divide every number by the HCF; a three-part ratio must divide all three.") },
      ] },
    { id: "Q2", topic: T("Liệt kê có hệ thống các cách kết hợp", "Listing all combinations systematically"),
      stim: [TXT("Buổi sáng mỗi bạn chọn một môn: Bơi (S), Leo núi (C) hoặc Bắn cung (A). Buổi chiều chọn một môn: Quần vợt (T), Bóng chuyền (V) hoặc Bóng đá (F).",
        "In the morning each child picks one of Swimming (S), Climbing (C) or Archery (A). In the afternoon each picks one of Tennis (T), Volleyball (V) or Football (F)."),
        { type: "table", caption: T("Bảng của đề: hai dòng đầu đã điền, còn 9 dòng trống (có thể không cần dùng hết)", "The paper's table: two rows are filled in, 9 rows are empty (you may not need them all)"),
          head: [T("Hoạt động buổi sáng", "Morning activity"), T("Hoạt động buổi chiều", "Afternoon activity")],
          rows: [["S", "T"], ["S", "V"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"], ["…", "…"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Viết thêm vào bảng để có đủ mọi cách kết hợp hoạt động sáng – chiều (không lặp lại).", "Complete the table to show every possible combination of a morning and an afternoon activity (no repeats)."),
          think: [T("Giữ nguyên một môn buổi sáng, rồi lần lượt ghép với từng môn buổi chiều. Xong thì sang môn buổi sáng tiếp theo.", "Keep one morning activity fixed and pair it with each afternoon activity in turn. Then move to the next morning activity."),
            T("Có bao nhiêu môn buổi sáng và bao nhiêu môn buổi chiều? Nhân lên để biết tổng số dòng cần có, rồi trừ hai dòng đã cho.", "How many morning and how many afternoon choices are there? Multiply to know how many rows you need, then take off the two given rows.")],
          links: [L(13, 1, 3)],
          scheme: [P("Đủ 7 cách kết hợp mới, không lặp: S F, C T, C V, C F, A T, A V, A F", "All 7 new combinations with no repeats: S F, C T, C V, C F, A T, A V, A F", ["bảy", "seven", "CF", "AF", "C F", "A F"]),
            P("Liệt kê có thứ tự (cố định môn sáng, đổi môn chiều) – 1 điểm nếu có ít nhất 5 cách mới đúng và tối đa 1 lỗi hoặc lặp", "A systematic order (fix the morning, change the afternoon) – 1 mark for at least 5 correct new ones with at most 1 error or repeat", ["thứ tự", "order", "hệ thống", "systematic", "3 × 3"])],
          answer: A("3 × 3 = 9 cách, đã có 2 nên thêm 7: S–F; C–T, C–V, C–F; A–T, A–V, A–F.", "3 × 3 = 9 combinations, 2 are given so add 7: S–F; C–T, C–V, C–F; A–T, A–V, A–F.",
            "Bài 13.1, ý 4: liệt kê có hệ thống (bảng hoặc sơ đồ cây) để không thiếu, không lặp; 3 lựa chọn × 3 lựa chọn = 9 kết quả. Mark scheme: thứ tự liệt kê không quan trọng.",
            "Lesson 13.1, idea 4: list systematically (table or tree) so nothing is missed or repeated; 3 choices × 3 choices = 9 outcomes. Mark scheme: the order of the list does not matter.") },
      ] },
    { id: "Q3", topic: T("Đồ thị quãng đường-thời gian: hai người cùng đường", "Distance-time graph: two people on one path"),
      stim: [TXT("Mia và Aiko đi từ khách sạn ra bãi biển trên cùng một con đường. Đồ thị cho biết quãng đường mỗi bạn cách khách sạn (km) theo thời gian. Mỗi ô nhỏ: 1 phút theo chiều ngang, 0,1 km theo chiều dọc.",
        "Mia and Aiko go from a hotel to the beach along the same path. The graph shows each one's distance from the hotel (km) against time. Each small square: 1 minute across, 0.1 km up."),
        SVG(Q3_GRAPH, "Đồ thị: đường liền là Aiko, đường nét đứt là Mia (mỗi ô nhỏ 1 phút × 0,1 km)", "Graph: solid line Aiko, dashed line Mia (each small square 1 minute × 0.1 km)")],
      items: [
        { id: "a", marks: 1, ask: T("Mia vượt qua Aiko lúc mấy giờ? (viết dạng giờ:phút)", "At what time does Mia pass Aiko? (write it as hours:minutes)"),
          think: [T("Hai người ở cùng một chỗ khi hai đường đồ thị làm sao?", "Where are the two people at the same place on the graph?"),
            T("Từ giao điểm đi thẳng xuống trục thời gian và đếm từng ô nhỏ (1 phút) kể từ vạch gần nhất.", "From the crossing point go straight down to the time axis and count small squares (1 minute each) from the nearest labelled mark.")],
          links: [L(11, 4, 2), L(11, 4, 0)], fields: [txt("Thời điểm / Time", "10:17", ["10.17", "10h17", "10:17am", "10:17 am", "10 h 17"])],
          answer: A("Hai đường cắt nhau lúc 10:17 (khi đó cả hai cách khách sạn khoảng 1,5 km).", "The lines cross at 10:17 (both are then about 1.5 km from the hotel).",
            "Bài 11.4, ý 3: giao điểm của hai đường là lúc hai đại lượng bằng nhau – ở đây hai bạn ở cùng một chỗ. Ý 1: từ điểm đó đọc giá trị trên trục thời gian.",
            "Lesson 11.4, idea 3: where two lines cross, the two quantities are equal – here both people are at the same place. Idea 1: read the time axis below that point.") },
        { id: "b", marks: 2, ask: T("Mia đi hết bao nhiêu phút, Aiko đi hết bao nhiêu phút? Tính hiệu hai số phút đó.", "How many minutes does each girl take to reach the beach? Work out the difference between the two times."),
          think: [T("Mỗi bạn bắt đầu ở đâu trên trục thời gian (quãng đường 0) và đến bãi biển (điểm cao nhất của đường) lúc nào?", "Where does each line start on the time axis (distance 0), and when does it reach the beach (its top end)?"),
            T("Thời gian đi = lúc đến − lúc đi. Mia không xuất phát lúc 10:00!", "Time taken = arrival time − start time. Mia does not start at 10:00!")],
          links: [L(11, 4, 4), L(11, 4, 0)], fields: [num("Hiệu / Difference", 15, 0, "minutes")],
          answer: A("Aiko: 10:00 → 10:29 = 29 phút. Mia: 10:08 → 10:22 = 14 phút. Hiệu: 29 − 14 = 15 phút.", "Aiko: 10:00 → 10:29 = 29 minutes. Mia: 10:08 → 10:22 = 14 minutes. Difference: 29 − 14 = 15 minutes.",
            "Bài 11.4, ý 5: đồ thị nhiều đoạn kể câu chuyện theo giai đoạn; ý 1: đọc thời điểm ở đầu và cuối mỗi đường. Mark scheme: 1 điểm nếu thấy 14, 29, 7 hoặc 8 phút.",
            "Lesson 11.4, idea 5: a multi-part graph tells the story in stages; idea 1: read the time at each end of each line. Mark scheme: 1 mark for seeing 14, 29, 7 or 8 minutes.") },
      ] },
    { id: "Q4", topic: T("Lập công thức và thay số", "Writing a formula and using it"),
      stim: [TXT("Vé xem kịch giá $18 một vé. Mua bao nhiêu vé cũng chỉ trả thêm một khoản phí gửi $3.", "Theatre tickets cost $18 each. There is one postage charge of $3, however many tickets are bought.")],
      items: [
        { id: "a", marks: 1, ask: T("Viết công thức tính tổng tiền C (đô la) khi mua t vé.", "Write a formula for the total cost C (dollars) of t tickets."),
          think: [T("Phần nào thay đổi theo số vé, phần nào cố định?", "Which part changes with the number of tickets, and which part is fixed?"),
            T("Tổng = (giá mỗi vé) × (số vé) + (phần cố định). Viết gọn, không cần dấu ×.", "Total = (price per ticket) × (number of tickets) + (fixed part). Write it neatly without the × sign.")],
          links: [L(11, 1, 0), L(2, 2, 2)], fields: [txt("C =", "18t+3", ["18t + 3", "C=18t+3", "C = 18t + 3", "3+18t", "18×t+3", "18*t+3", "t×18+3"])],
          answer: A("C = 18t + 3", "C = 18t + 3",
            "Bài 11.1, ý 1–2: tổng = giá mỗi đơn vị × số đơn vị + phần cố định (giống c = 40n + 15). Bài 2.2, ý 3: công thức có dấu bằng, C đứng một mình bên trái.",
            "Lesson 11.1, ideas 1–2: total = price per unit × number of units + fixed part (like c = 40n + 15). Lesson 2.2, idea 3: a formula has an equals sign with C alone on the left.") },
        { id: "b", marks: 1, ask: T("Jamila mua 8 vé. Dùng công thức để tính tổng tiền.", "Jamila buys 8 tickets. Use your formula to find the total cost."),
          think: [T("Thay t bằng số vé vào công thức của câu (a).", "Put the number of tickets in place of t in your formula from (a)."),
            T("Nhân trước rồi mới cộng.", "Multiply first, then add.")],
          links: [L(2, 2, 0), L(11, 1, 2)], fields: [num("$", 147, 0, "$")],
          answer: A("C = 18 × 8 + 3 = 144 + 3 = 147 đô la.", "C = 18 × 8 + 3 = 144 + 3 = $ 147 .",
            "Bài 2.2, ý 1: thế số vào rồi tính theo thứ tự (nhân trước, cộng sau). Mark scheme cho điểm theo đáp án sai của (a) nếu công thức có hơn một phép tính.",
            "Lesson 2.2, idea 1: substitute, then follow the order of operations (multiply before adding). The mark scheme follows through from a wrong (a) if it has more than one operation.") },
      ] },
    { id: "Q5", topic: T("Số thập phân nằm giữa hai số", "A decimal between two numbers"), items: [
      { id: "a", marks: 1, ask: T("Viết một số thập phân □ sao cho 11,375 < □ < 11,38.", "Write a decimal □ so that 11.375 < □ < 11.38."),
        think: [T("Thêm số 0 vào cuối để hai số có cùng số chữ số thập phân: 11,38 = 11,380.", "Add a zero at the end so both have the same number of decimal places: 11.38 = 11.380."),
          T("Giữa 375 phần nghìn và 380 phần nghìn có những số nào? Có thể thêm một chữ số nữa.", "Which numbers lie between 375 thousandths and 380 thousandths? You may add one more digit.")],
        links: [L(4, 1, 1), L(4, 1, 0)], fields: [num("□", 11.3775, 0.002499)],
        answer: A("Ví dụ 11.3775 hoặc 11,376; 11,377; 11,378; 11,379 – mọi số nằm hẳn giữa 11,375 và 11,380 (không lấy hai đầu).", "For example 11.3775 , or 11.376, 11.377, 11.378, 11.379 – any number strictly between 11.375 and 11.380 (not the end numbers).",
          "Bài 4.1, ý 2: viết thêm số 0 để cùng số chữ số thập phân rồi so sánh. Mark scheme: không chấp nhận 11,375 hay 11,38.", "Lesson 4.1, idea 2: add zeros to match the decimal places, then compare. Mark scheme: 11.375 and 11.38 themselves are not accepted.") },
      { id: "b", marks: 1, ask: T("Viết một số thập phân □ sao cho 1 > □ > 0,99.", "Write a decimal □ so that 1 > □ > 0.99."),
        think: [T("Viết 1 = 1,000 và 0,99 = 0,990. Những số nào nằm giữa?", "Write 1 = 1.000 and 0.99 = 0.990. Which numbers lie in between?")],
        links: [L(4, 1, 1), L(4, 1, 0)], fields: [num("□", 0.995, 0.004999)],
        answer: A("Ví dụ 0.995 (hoặc 0,991; 0,999; …) – nhỏ hơn 1 nhưng lớn hơn 0,99.", "For example 0.995 (or 0.991, 0.999, …) – less than 1 but more than 0.99.",
          "Bài 4.1, ý 1–2: so phần nguyên, rồi từng hàng thập phân; thêm số 0 để dễ thấy số ở giữa.", "Lesson 4.1, ideas 1–2: compare whole parts, then each decimal place; add zeros to see the numbers in between.") },
    ] },
    { id: "Q6", topic: T("Phân số nào lớn nhất?", "Which fraction is the largest?"),
      stim: [TXT("Ba phân số: 5/7, 7/10, 10/13. Đề yêu cầu khoanh phân số lớn nhất và trình bày cách làm.", "Three fractions: 5/7, 7/10, 10/13. Ring the largest fraction and show how you worked it out.")],
      items: [
        { id: "a", marks: 2, ask: T("Phân số nào lớn nhất? Trình bày phép so sánh (đề không cho điểm nếu chỉ ghi đáp án).", "Which fraction is the largest? Show a comparison (no marks for a choice with no working)."),
          think: [T("Máy tính được phép: đổi mỗi phân số thành số thập phân (tử ÷ mẫu).", "Calculators are allowed: turn each fraction into a decimal (top ÷ bottom)."),
            T("Hoặc quy đồng mẫu số rồi so các tử số.", "Or use a common denominator and compare the numerators.")],
          links: [L(7, 2, 0), L(7, 2, 3)],
          scheme: [P("Đổi đúng các phân số sang dạng so sánh được: 5/7 ≈ 0,714; 7/10 = 0,7; 10/13 ≈ 0,769 (hoặc 650/910, 637/910, 700/910)", "Fractions correctly put in a comparable form: 5/7 ≈ 0.714, 7/10 = 0.7, 10/13 ≈ 0.769 (or 650/910, 637/910, 700/910)", ["0.714", "0,714", "0.769", "0,769", "910", "0.7", "0,7"]),
            P("Chọn 10/13 là lớn nhất, có phép so sánh kèm theo", "Choose 10/13 as the largest, with the comparison shown", ["10/13", "lớn nhất", "largest", "biggest"])],
          answer: A("5/7 ≈ 0,714; 7/10 = 0,7; 10/13 ≈ 0,769. Lớn nhất là 10/13.", "5/7 ≈ 0.714, 7/10 = 0.7, 10/13 ≈ 0.769. The largest is 10/13.",
            "Bài 7.2, ý 1: so sánh phân số bằng cách đổi ra số thập phân hoặc quy đồng mẫu. Mark scheme: 1 điểm nếu hai phân số đã đưa đúng về dạng so sánh được (ví dụ 10/14 và 10/13 – cùng tử thì mẫu nhỏ hơn lớn hơn).",
            "Lesson 7.2, idea 1: compare fractions as decimals or with a common denominator. Mark scheme: 1 mark for two fractions correctly put in a comparable form (e.g. 10/14 and 10/13 – same numerator, smaller denominator is larger).") },
      ] },
    { id: "Q7", topic: T("Đồ thị quy đổi đô la – bảng Anh", "Conversion graph: dollars and pounds"),
      stim: [TXT("Đồ thị dùng để đổi giữa đô la Mỹ ($) và bảng Anh (£). Mỗi ô nhỏ: $20 theo chiều ngang, £20 theo chiều dọc.", "The graph converts between US dollars ($) and UK pounds (£). Each small square: $20 across, £20 up."),
        SVG(Q7_GRAPH, "Đồ thị quy đổi: đô la (trục ngang) và bảng Anh (trục dọc), mỗi ô nhỏ 20", "Conversion graph: dollars (across) and pounds (up), each small square 20")],
      items: [
        { id: "a", marks: 1, ask: T("Dùng đồ thị: £400 đổi được bao nhiêu đô la?", "Use the graph: change £400 into dollars."),
          think: [T("Bắt đầu ở trục bảng Anh, đi ngang tới đường thẳng rồi đi xuống trục đô la.", "Start on the pounds axis, go across to the line, then down to the dollars axis.")],
          links: [L(11, 4, 0)], fields: [num("$", 640, 0, "$")],
          answer: A("Từ £400 đi ngang tới đường rồi xuống: $ 640 .", "From £400 across to the line and down: $ 640 .",
            "Bài 11.4, ý 1: đọc đồ thị – từ một trục đi tới đường rồi đọc trục kia.", "Lesson 11.4, idea 1: reading a graph – from one axis go to the line, then read the other axis.") },
        { id: "b", marks: 1, ask: T("Dùng đồ thị: $300 đổi được bao nhiêu bảng Anh?", "Use the graph: change $300 into pounds."),
          think: [T("Lần này bắt đầu ở trục đô la, đi lên tới đường rồi sang trục bảng Anh.", "This time start on the dollars axis, go up to the line, then across to the pounds axis."),
            T("Điểm đọc được nằm giữa hai vạch: đếm ô nhỏ (mỗi ô £20).", "The reading falls between grid lines: count small squares (each is £20).")],
          links: [L(11, 4, 0)], fields: [num("£", 187.5, 2.5, "£")],
          answer: A("Từ $300 đi lên tới đường rồi sang ngang: khoảng £ 187.5 (đọc từ 185 đến 190 đều được).", "From $300 up to the line and across: about £ 187.5 (any reading from 185 to 190 is accepted).",
            "Bài 11.4, ý 1: đọc đồ thị theo chiều ngược lại. Mark scheme chấp nhận £185 đến £190.", "Lesson 11.4, idea 1: read the graph the other way. The mark scheme accepts £185 to £190.") },
        { id: "c", marks: 1, ask: T("Tỉ giá không đổi với mọi số tiền. £1000 bằng bao nhiêu đô la?", "The rate is the same for any amount. How many dollars is £1000 worth?"),
          think: [T("£1000 nằm ngoài đồ thị. £1000 gấp mấy lần một số tiền em đã đổi được?", "£1000 is off the graph. How many times bigger is it than an amount you have already changed?"),
            T("Đồ thị là đường thẳng đi qua gốc: gấp số bảng lên bao nhiêu lần thì số đô la cũng gấp lên bấy nhiêu lần.", "The graph is a straight line through 0: multiply the pounds by a number and the dollars are multiplied by the same number.")],
          links: [L(11, 4, 0), L(11, 4, 3)], fields: [num("$", 1600, 0, "$")],
          answer: A("£1000 = 2,5 × £400 nên đô la = 2,5 × 640 = $ 1600 (tức £1 = $1,60).", "£1000 = 2.5 × £400, so dollars = 2.5 × 640 = $ 1600 (that is, £1 = $1.60).",
            "Bài 11.4, ý 4: độ dốc là mức thay đổi mỗi đơn vị – mỗi £1 ứng với $1,60. Mark scheme cho điểm theo 2,5 × đáp án (a) của em.",
            "Lesson 11.4, idea 4: the gradient is the change per unit – each £1 matches $1.60. The mark scheme follows through 2.5 × your answer to (a).") },
      ] },
    { id: "Q8", topic: T("Tăng theo phần trăm (percentage increase)", "Percentage increase"),
      stim: [TXT("Một vé tàu giá $14,50. Giá vé tăng 8%.", "A train ticket costs $14.50. The price rises by 8%.")],
      items: [
        { id: "a", marks: 2, ask: T("Tính giá vé mới.", "Work out the new price of the ticket."),
          think: [T("Tăng 8% nghĩa là giá mới bằng bao nhiêu phần trăm giá cũ? Đổi ra hệ số nhân.", "A rise of 8% means the new price is what percentage of the old one? Turn it into a multiplier."),
            T("Hoặc: tính 8% của 14,50 rồi cộng vào giá cũ. Tiền viết với 2 chữ số thập phân.", "Or: find 8% of 14.50 and add it on. Write money with 2 decimal places.")],
          links: [L(10, 2, 0), L(10, 1, 1)], fields: [num("$", 15.66, 0.001, "$")],
          answer: A("Hệ số nhân 1,08: 14,50 × 1,08 = $ 15.66 (hoặc 8% của 14,50 là 1,16; 14,50 + 1,16 = 15,66).", "Multiplier 1.08: 14.50 × 1.08 = $ 15.66 (or 8% of 14.50 is 1.16; 14.50 + 1.16 = 15.66).",
            "Bài 10.2, ý 1: tăng p% là nhân với (1 + p/100) = 1,08. Bài 10.1, ý 2: hoặc tính p% rồi cộng vào. Mark scheme: 1 điểm khi thấy 1,16 hoặc 1,08 hoặc 108%.",
            "Lesson 10.2, idea 1: increasing by p% means × (1 + p/100) = 1.08. Lesson 10.1, idea 2: or find p% and add it. Mark scheme: 1 mark for seeing 1.16, 1.08 or 108%.") },
      ] },
    { id: "Q9", topic: T("Diện tích tam giác trong hình chữ nhật", "Area of a triangle inside a rectangle"),
      stim: [TXT("ABCD là hình chữ nhật, BC = 6 cm. Điểm trên cạnh DC chia DC thành 3 cm (phía D) và 4 cm (phía C). Tam giác tô đậm có đỉnh A, điểm đó và C.",
        "ABCD is a rectangle with BC = 6 cm. A point on DC splits it into 3 cm (next to D) and 4 cm (next to C). The shaded triangle has corners A, that point and C."),
        SVG(Q9_RECT, "Hình chữ nhật ABCD với tam giác tô đậm (không đúng tỉ lệ)", "Rectangle ABCD with the shaded triangle (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tính diện tích tam giác tô đậm (cm²).", "Work out the area of the shaded triangle (cm²)."),
          think: [T("Chọn cạnh nằm trên DC làm đáy. Đáy dài bao nhiêu?", "Use the side lying on DC as the base. How long is it?"),
            T("Chiều cao là khoảng cách VUÔNG GÓC từ A xuống đường DC – cạnh nào của hình chữ nhật cho khoảng cách đó?", "The height is the PERPENDICULAR distance from A down to line DC – which side of the rectangle gives it?"),
            T("Kiểm tra cách khác: tam giác lớn ADC trừ tam giác trắng.", "Check another way: the big triangle ADC minus the white triangle.")],
          links: [L(15, 3, 2), L(15, 2, 0)], fields: [num("Diện tích / Area", 12, 0, "cm²")],
          answer: A("Đáy 4 cm, chiều cao 6 cm: ½ × 4 × 6 = 12 cm². (Hoặc: ADC = ½ × 7 × 6 = 21; tam giác trắng = ½ × 3 × 6 = 9; 21 − 9 = 12 .)", "Base 4 cm, height 6 cm: ½ × 4 × 6 = 12 cm². (Or: ADC = ½ × 7 × 6 = 21; white triangle = ½ × 3 × 6 = 9; 21 − 9 = 12 .)",
            "Bài 15.3, ý 3: diện tích tam giác = ½ × đáy × chiều cao (đừng quên ½). Bài 15.2, ý 1: chiều cao phải vuông góc với đáy – ở đây là AD = BC = 6 cm, dù tam giác 'nghiêng'.",
            "Lesson 15.3, idea 3: triangle area = ½ × base × height (don't forget ½). Lesson 15.2, idea 1: the height must be perpendicular to the base – here AD = BC = 6 cm, even though the triangle leans.") },
      ] },
    { id: "Q10", topic: T("Thứ tự thực hiện phép tính với lũy thừa", "Order of operations with a power"), items: [
      { id: "a", marks: 1, ask: T("Tính (42,5 − 7 × 6)⁴.", "Work out (42.5 − 7 × 6)⁴."),
        think: [T("Trong ngoặc có cả trừ và nhân: phép nào làm trước?", "Inside the bracket there is a subtraction and a multiplication: which comes first?"),
          T("Tính xong ngoặc mới nâng lên lũy thừa 4 (nhân 4 thừa số giống nhau).", "Finish the bracket, then raise it to the power 4 (four equal factors multiplied).")],
        links: [L(4, 4, 0), L(1, 4, 0)], fields: [num("=", 0.0625, 0.00001)],
        answer: A("7 × 6 = 42; 42,5 − 42 = 0,5; 0,5⁴ = 0.0625 (= 1/16).", "7 × 6 = 42 ; 42.5 − 42 = 0.5 ; 0.5⁴ = 0.0625 (= 1/16).",
          "Bài 4.4, ý 1: làm trong ngoặc trước, trong ngoặc nhân trước trừ sau. Bài 1.4, ý 1: a⁴ là tích 4 thừa số a. Mark scheme chấp nhận 1/16.",
          "Lesson 4.4, idea 1: brackets first, and inside them × before −. Lesson 1.4, idea 1: a⁴ is four a's multiplied. The mark scheme accepts 1/16.") },
    ] },
    { id: "Q11", topic: T("Trung bình cộng (mean) từ bảng tần số", "Mean mark from a frequency table"),
      stim: [TXT("20 người làm một bài đố vui. Bảng cho điểm số và tần số (số người đạt điểm đó).", "20 people take a quiz. The table gives each mark and its frequency (how many people got it)."),
        { type: "table", caption: T("Điểm và tần số", "Marks and frequencies"), head: [T("Điểm", "Mark"), "7", "8", "9", "10"],
          rows: [[T("Tần số", "Frequency"), "6", "2", "4", "8"]], rowHead: true }],
      items: [
        { id: "a", marks: 2, ask: T("Tính điểm trung bình cộng (mean).", "Calculate the mean mark."),
          think: [T("Mỗi điểm phải được tính bao nhiêu lần? Nhân điểm với tần số của nó.", "How many times does each mark count? Multiply each mark by its frequency."),
            T("Cộng các tích lại để có tổng điểm, rồi chia cho tổng số người.", "Add the products for the total of all marks, then divide by the number of people.")],
          links: [L(16, 6, 4), L(16, 6, 0)], fields: [num("Mean", 8.7, 0.001)],
          answer: A("7 × 6 + 8 × 2 + 9 × 4 + 10 × 8 = 42 + 16 + 36 + 80 = 174; 174 ÷ 20 = 8.7 điểm.", "7 × 6 + 8 × 2 + 9 × 4 + 10 × 8 = 42 + 16 + 36 + 80 = 174 ; 174 ÷ 20 = 8.7 .",
            "Bài 16.6, ý 5: với bảng tần số, trung bình = Σ(giá trị × tần số) ÷ tổng tần số. Mark scheme: 1 điểm khi có tổng 174.",
            "Lesson 16.6, idea 5: for a frequency table, mean = Σ(value × frequency) ÷ total frequency. Mark scheme: 1 mark for the total 174.") },
      ] },
  ] });
})();
