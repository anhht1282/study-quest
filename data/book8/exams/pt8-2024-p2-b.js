// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2024, 3142_02, 50 marks, 1 hour,
// calculator allowed). Real past paper: docs/exams/math8/stage8_2024_p2_qp.pdf + stage8_2024_p2_ms.pdf.
// Format: EXAM_GUIDE.md. This file: questions 13–25 (part "b"). Questions 1–12 live in pt8-2024-p2-a.js.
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
  const ALWAYS = [T("Luôn đúng", "Always true"), T("Đôi khi đúng", "Sometimes true"), T("Sai", "False")];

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
  const pts = function (list, c) { return list.map(function (p) { return (10 + c * p[0]) + "," + (10 + c * p[1]); }).join(" "); };

  // Q13a: three views on a grid of 14 px squares (grid units, origin top-left at 10,10):
  // front = Γ shape 7 wide (top bar 2 high) with a leg 3 wide, 8 high; side = 5 × 8; plan = 7 × 5
  const Q13_VIEWS = SVG0(430, 190) + grid(10, 416, 14, 10, 178, 14) +
    "<g stroke-width='2'><polygon points='" + pts([[2, 2], [9, 2], [9, 4], [5, 4], [5, 10], [2, 10]], 14) + "'/>" +
    "<polygon points='" + pts([[12, 2], [17, 2], [17, 10], [12, 10]], 14) + "'/>" +
    "<polygon points='" + pts([[20, 2], [27, 2], [27, 7], [20, 7]], 14) + "'/></g>" +
    tx(87, 168, "Front", "middle", 12) + tx(213, 168, "Side", "middle", 12) + tx(339, 168, "Plan", "middle", 12) + "</svg>";

  // Q13b: Ahmed's 3D sketch of the prism with two blank lengths and the 25 cm depth
  const Q13_SKETCH = SVG0(520, 300) +
    "<polygon points='28,95 260,95 260,140 103,140 103,270 28,270'/>" +
    "<path d='M28 95 L162 33 L393 33 L260 95 M393 33 L393 78 L260 140 M103 270 L236 208 L236 140'/>" +
    line(166, 18, 389, 18) + "<path d='M172 14 L164 18 L172 22 M383 14 L391 18 L383 22'/>" + tx(278, 12, "…… cm", "middle", 12) +
    line(408, 36, 408, 75) + "<path d='M404 42 L408 34 L412 42 M404 69 L408 77 L412 69'/>" + tx(416, 60, "…… cm", "start", 12) +
    line(108, 285, 236, 225) + "<path d='M117 285 L107 286 L113 278 M227 226 L237 224 L231 232'/>" + tx(160, 290, "25 cm", "middle", 12) +
    tx(510, 140, "NOT TO", "end", 10) + tx(510, 153, "SCALE", "end", 10) + "</svg>";

  // Q18: shape A (shaded) and shape B on a grid, point C; x px = 40 + 30x, y px = 280 − 30y
  const Q18_GRID = (function () {
    const p = function (x, y) { return (40 + 30 * x) + "," + (280 - 30 * y); };
    let s = SVG0(270, 310) + grid(40, 220, 30, 40, 280, 30) + line(25, 280, 245, 280) + line(40, 290, 40, 22) +
      "<path d='M239 276 L247 280 L239 284 M36 30 L40 22 L44 30'/>";
    for (let i = 1; i <= 6; i++) s += tx(40 + 30 * i, 296, String(i), "middle", 11);
    for (let j = 1; j <= 8; j++) s += tx(34, 284 - 30 * j, String(j), "end", 11);
    s += tx(30, 296, "0", "end", 11) + tx(252, 296, "x", "start", 13, true) + tx(50, 22, "y", "start", 13, true);
    s += "<polygon points='" + [p(1, 2), p(3, 2), p(3, 3), p(2, 3), p(3, 4), p(1, 4)].join(" ") + "' stroke-width='2' fill='currentColor' fill-opacity='0.15'/>";
    s += "<polygon points='" + [p(1, 5), p(3, 5), p(3, 6), p(2, 6), p(3, 7), p(1, 7)].join(" ") + "' stroke-width='2'/>";
    s += tx(85, 194, "A", "middle", 13) + tx(85, 104, "B", "middle", 13);
    s += "<path d='M189 154 L201 166 M201 154 L189 166' stroke-width='2'/>" + tx(205, 165, "C", "start", 13, true);
    return s + "</svg>";
  })();

  // Q24: cuboid 5 × 4 × 2.6 cm and a triangular prism (right angle between the 6 cm and 3.25 cm edges, 8 cm long)
  const Q24_SOLIDS = SVG0(520, 260) +
    "<path d='M30 100 H130 V180 H30 Z M30 100 L60 72 H160 L130 100 M160 72 V152 L130 180'/>" +
    "<path d='M60 72 V152 H160 M60 152 L30 180' stroke-dasharray='4 3'/>" +
    tx(24, 145, "4 cm", "end", 12) + tx(80, 198, "5 cm", "middle", 12) + tx(150, 182, "2.6 cm", "start", 12) +
    "<path d='M260 20 L395 50 L345 103 Z M260 20 V165 M345 103 V245 M395 50 V195 M260 165 L345 245 L395 195'/>" +
    line(260, 165, 395, 195, " stroke-dasharray='4 3'") +
    "<path d='M383 47 L380 59 L390 61 M383 192 L380 204 L390 206'/>" +
    tx(325, 28, "6 cm", "middle", 12) + tx(402, 125, "8 cm", "start", 12) + tx(378, 236, "3.25 cm", "start", 12) +
    tx(510, 120, "NOT TO", "end", 10) + tx(510, 133, "SCALE", "end", 10) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–25", "Questions 13–25"), questions: [
    { id: "Q13", topic: T("Hình chiếu và bản phác 3D của lăng trụ", "Views and a 3D sketch of a prism"),
      stim: [TXT("Ahmed vẽ theo tỉ lệ hình chiếu đứng (front view), hình chiếu cạnh (side view) và hình chiếu bằng (plan view) của một lăng trụ (prism) trên lưới ô vuông.",
        "Ahmed makes scale drawings of the front view, side view and plan view of a prism on a square grid."),
        SVG(Q13_VIEWS, "Hình chiếu đứng hình chữ Γ: rộng 7 ô, thanh trên cao 2 ô, chân rộng 3 ô, cao 8 ô. Hình chiếu cạnh 5 ô × 8 ô. Hình chiếu bằng 7 ô × 5 ô.",
          "Front: a Γ shape 7 squares wide, top bar 2 squares high, leg 3 squares wide and 8 squares high. Side: 5 by 8 squares. Plan: 7 by 5 squares."),
        TXT("Sau đó Ahmed phác hình 3D của lăng trụ. Chiều sâu ghi 25 cm; hai độ dài còn để trống.", "He then sketches the prism in 3D. The depth is marked 25 cm; two lengths are left blank."),
        SVG(Q13_SKETCH, "Bản phác 3D: độ dài trên cùng (dọc theo thanh ngang) và bề dày thanh ngang để trống; cạnh sâu 25 cm (không đúng tỉ lệ)",
          "3D sketch: the top length (along the top bar) and the thickness of the top bar are blank; the depth edge is 25 cm (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm hai độ dài còn thiếu trên bản phác 3D.", "Work out the two missing lengths on the 3D sketch."),
          think: [T("Chiều sâu 25 cm hiện ra ở hình chiếu nào, và dài mấy ô? Từ đó một ô ứng với bao nhiêu cm?", "Which view shows the 25 cm depth, and how many squares long is it? So one square stands for how many cm?"),
            T("Đếm số ô của chiều dài trên cùng và bề dày thanh ngang ở hình chiếu đứng, rồi nhân với số cm mỗi ô.", "Count the squares of the top length and of the bar's thickness on the front view, then multiply by the cm per square.")],
          links: [L(8, 3, 2), L(8, 3, 3)], fields: [num("Độ dài trên cùng / Top length", 35, 0, "cm"), num("Bề dày thanh ngang / Thickness of the bar", 10, 0, "cm")],
          answer: A("Hình chiếu cạnh rộng 5 ô = 25 cm nên 1 ô = 5 cm. Chiều dài trên cùng 7 ô = 35 cm ; bề dày thanh 2 ô = 10 cm",
            "The side view is 5 squares wide = 25 cm, so 1 square = 5 cm. Top length 7 squares = 35 cm ; bar thickness 2 squares = 10 cm",
            "Bài 8.3, ý 3: hình chiếu đứng nhìn từ trước, hình chiếu cạnh nhìn từ bên. Ý 4: bản vẽ tỉ lệ – mọi độ dài nhân cùng một hệ số. Mark scheme: 1 điểm khi nhận ra 1 ô = 5 cm (một đáp số đúng).",
            "Lesson 8.3, idea 3: the front view is seen from the front, the side view from the side. Idea 4: a scale drawing – every length uses the same scale. Mark scheme: 1 mark for seeing 1 square = 5 cm (one right answer).") },
      ] },
    { id: "Q14", topic: T("Máy hàm số hai bước", "A two-step function machine"),
      stim: [TXT("Máy hàm số (function machine): đầu vào x → × 3 → − 5 → đầu ra y.", "A function machine: input x → × 3 → − 5 → output y."),
        { type: "table", caption: T("Bảng đầu vào – đầu ra cần hoàn thành", "Input–output table to complete"), head: [T("Đầu vào (x)", "Input (x)"), T("Đầu ra (y)", "Output (y)")],
          rows: [["−10", "…"], ["…", "7"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Điền hai ô trống của bảng.", "Fill in the two empty cells of the table."),
          think: [T("Hàng đầu: cho −10 chạy qua máy theo đúng thứ tự. Âm nhân dương ra âm hay dương?", "First row: put −10 through the machine in order. Negative times positive gives negative or positive?"),
            T("Hàng hai: chạy NGƯỢC máy – đảo từng bước và đảo thứ tự.", "Second row: run the machine BACKWARDS – undo each step, in reverse order.")],
          links: [L(9, 4, 1), L(9, 4, 3), L(1, 2, 0)], fields: [txt("y khi x = −10 / y when x = −10", "-35", ["−35", "y=-35", "y=−35"]), num("x khi y = 7 / x when y = 7", 4)],
          answer: A("−10 × 3 = −30 ; −30 − 5 = −35. Ngược lại: 7 + 5 = 12 ; 12 ÷ 3 = 4. Vậy hai ô là y = −35 và x = 4",
            "−10 × 3 = −30 ; −30 − 5 = −35. Backwards: 7 + 5 = 12 ; 12 ÷ 3 = 4. So the cells are y = −35 and x = 4",
            "Bài 9.4, ý 2: máy hàm số hai bước. Ý 4: hàm ngược đảo từng phép tính theo thứ tự ngược lại. Bài 1.2, ý 1: âm × dương = âm. Mỗi ô đúng được 1 điểm.",
            "Lesson 9.4, idea 2: a two-step function machine. Idea 4: the inverse undoes each step in reverse order. Lesson 1.2, idea 1: negative × positive = negative. 1 mark for each cell.") },
      ] },
    { id: "Q15", topic: T("Chọn mẫu và cách hỏi", "Choosing a sample and a method"),
      stim: [TXT("Lily muốn tìm hiểu dụng cụ tập yêu thích của các hội viên phòng gym. Phòng gym có 700 người lớn và 50 trẻ em.",
        "Lily wants to find out the favourite gym equipment of the members of her gym. The gym has 700 adult members and 50 child members.")],
      items: [
        { id: "a", marks: 1, ask: T("Lily chọn mẫu (sample) 30 người lớn và 30 trẻ em. Nêu một lý do vì sao mẫu này có thể KHÔNG phù hợp.", "Lily decides to sample 30 adults and 30 children. Give one reason why this may NOT be a suitable sample."),
          think: [T("So sánh: trong phòng gym, người lớn chiếm bao nhiêu phần? Trong mẫu thì sao?", "Compare: what share of the gym is adults? What share of the sample?"),
            T("Mark scheme không chấp nhận câu chung chung 'không đại diện' – phải nói rõ sai ở đâu.", "The mark scheme does not accept a bare 'not representative' – say exactly what is wrong.")],
          links: [L(6, 2, 2), L(6, 1, 3)],
          scheme: [P("Tỉ lệ người lớn/trẻ em trong mẫu (1 : 1) khác hẳn trong phòng gym (700 : 50 = 14 : 1): quá nhiều trẻ em được hỏi so với số trẻ em thật",
            "The sample has adults and children 1 : 1, not in the same proportion as the gym (700 : 50 = 14 : 1): far too many children compared with the 50 in the gym",
            ["proportion", "tỉ lệ", "too many children", "quá nhiều trẻ", "nhiều trẻ em", "only 50", "chỉ có 50", "700", "same number", "bằng nhau"])],
          answer: A("Mẫu có số người lớn và trẻ em bằng nhau, nhưng phòng gym có 700 người lớn mà chỉ 50 trẻ em. Mẫu có quá nhiều trẻ em, không đúng tỉ lệ của tổng thể.",
            "The sample has equal numbers of adults and children, but the gym has 700 adults and only 50 children. There are too many children in the sample – it does not keep the proportions of the population.",
            "Bài 6.2, ý 3: nếu có các nhóm khác nhau, số người chọn ở mỗi nhóm phải theo tỉ lệ của nhóm đó trong tổng thể. Ở đây khoảng 56 người lớn và 4 trẻ em mới đúng tỉ lệ.",
            "Lesson 6.2, idea 3: when there are different groups, choose from each group in proportion to its size in the population. About 56 adults and 4 children would keep the proportion.") },
        { id: "b", marks: 1, ask: T("Lily quyết định phỏng vấn (interview) các thành viên của mẫu thay vì phát phiếu hỏi (questionnaire). Viết một ưu điểm của cách này.",
          "Lily decides to interview the members of her sample instead of giving them a questionnaire. Write down one advantage of this method."),
          think: [T("Khi đọc một câu hỏi trên giấy mà không hiểu, người trả lời làm gì? Khi được hỏi trực tiếp thì sao?", "If someone does not understand a written question, what can they do? What if they are asked face to face?"),
            T("Phiếu hỏi phát ra thì có chắc ai cũng gửi lại không?", "If questionnaires are handed out, will everyone return them?")],
          links: [X(6, 1), L(6, 1, 1)],
          scheme: [P("Một ưu điểm đúng: giải thích được câu hỏi người ta không hiểu / hỏi thêm khi câu trả lời chưa rõ / chắc chắn có câu trả lời (nhiều người trả lời hơn)",
            "One correct advantage: she can explain questions that are not understood / ask follow-up questions / she is more likely to get a response",
            ["explain", "giải thích", "response", "trả lời", "understand", "hiểu", "follow", "hỏi thêm", "answer", "clarify"])],
          answer: A("Lily có thể giải thích ngay câu hỏi nào người ta không hiểu, và chắc chắn nhận được câu trả lời (phiếu hỏi thì nhiều người không gửi lại).",
            "Lily can explain any question that is not understood, and she is more likely to get a response (many questionnaires are never returned).",
            "Bài 6.1, ý 2 nêu các cách thu thập: phiếu hỏi, phỏng vấn, quan sát. Mở rộng 6.1: ưu và nhược điểm của phỏng vấn so với phiếu hỏi. Mọi ưu điểm đúng của phỏng vấn đều được điểm.",
            "Lesson 6.1, idea 2 lists the methods: questionnaire, interview, observation. Going further 6.1: pros and cons of an interview versus a questionnaire. Any correct advantage of interviewing earns the mark.") },
      ] },
    { id: "Q16", topic: T("Từ phân số đến tỉ số ba phần", "From fractions to a three-part ratio"),
      stim: [TXT("Một hộp chỉ có bút xanh lá, đỏ và đen. 5/12 số bút là xanh lá; 1/3 số bút là đỏ.", "A box holds only green, red and black pens. 5/12 of the pens are green; 1/3 of the pens are red.")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm tỉ số (ratio) xanh lá : đỏ : đen ở dạng tối giản (simplest form).", "Find the ratio green : red : black in its simplest form."),
          think: [T("Đổi 1/3 thành phân số có mẫu 12. Phần còn lại là bút đen: 1 trừ đi tổng hai phân số.", "Write 1/3 with denominator 12. The rest are black: 1 minus the two fractions."),
            T("Ba phân số cùng mẫu 12: tỉ số chính là tỉ số giữa các tử số. Còn rút gọn được nữa không?", "With all three over 12, the ratio is the ratio of the numerators. Can it be simplified further?")],
          links: [L(12, 1, 4), L(12, 1, 2), X(7, 2)], fields: [txt("Xanh lá : đỏ : đen / Green : red : black", "5:4:3")],
          answer: A("1/3 = 4/12 ; đen = 1 − 5/12 − 4/12 = 3/12. Tỉ số 5/12 : 4/12 : 3/12 = 5 : 4 : 3 (5, 4, 3 không có ước chung lớn hơn 1)",
            "1/3 = 4/12 ; black = 1 − 5/12 − 4/12 = 3/12. Ratio 5/12 : 4/12 : 3/12 = 5 : 4 : 3 (5, 4, 3 have no common factor bigger than 1)",
            "Mở rộng 7.2: phân số tương đương – đưa về cùng mẫu. Bài 12.1, ý 5: tỉ số ba phần phải chia cả ba số cho cùng một số. Mark scheme: 1 điểm cho tỉ số đúng chưa gọn, hoặc thấy 4/12 và 3/12.",
            "Going further 7.2: equivalent fractions – use a common denominator. Lesson 12.1, idea 5: a three-part ratio divides all three numbers by the same number. Mark scheme: 1 mark for an unsimplified equal ratio, or 4/12 and 3/12 seen.") },
      ] },
    { id: "Q17", topic: T("Tìm bán kính từ chu vi đường tròn", "Radius from the circumference"), items: [
      { id: "a", marks: 2, ask: T("Chu vi đường tròn (circumference) là 136.4 cm. Tính bán kính (radius).", "The circumference of a circle is 136.4 cm. Calculate the radius."),
        think: [T("Công thức nối chu vi với bán kính là gì? Có số π và số 2.", "Which formula links circumference and radius? It has π and a 2."),
          T("Dùng phép tính ngược: chia chu vi cho cả π lẫn 2. Làm tròn hợp lý.", "Use inverse operations: divide the circumference by both π and 2. Round sensibly.")],
        links: [L(8, 2, 3), L(8, 2, 1)], fields: [num("r =", 21.71, 0.011, "cm")],
        answer: A("r = 136.4 ÷ (2π) = 21.708… ≈ 21.7 cm (đáp số từ 21.70 đến 21.72 đều đúng, ví dụ 21.71 )", "r = 136.4 ÷ (2π) = 21.708… ≈ 21.7 cm (any answer from 21.70 to 21.72 is right, e.g. 21.71 )",
          "Bài 8.2, ý 4: biết C thì r = C ÷ 2π. Ý 2: C = 2πr. Mark scheme: 1 điểm cho 136.4 ÷ π (đường kính ≈ 43.4).",
          "Lesson 8.2, idea 4: given C, r = C ÷ 2π. Idea 2: C = 2πr. Mark scheme: 1 mark for 136.4 ÷ π (the diameter ≈ 43.4).") },
    ] },
    { id: "Q18", topic: T("Tịnh tiến và đối xứng trên lưới", "Translation and reflection on a grid"),
      stim: [TXT("Lưới có hình A (tô đậm), hình B và điểm C.", "The grid shows shape A (shaded), shape B and point C."),
        SVG(Q18_GRID, "Hình A chiếm từ x = 1 đến 3, y = 2 đến 4; hình B giống hệt, chiếm y = 5 đến 7; điểm C ở (5 ; 4)",
          "Shape A covers x = 1 to 3, y = 2 to 4; shape B is identical and covers y = 5 to 7; point C is at (5 ; 4)")],
      items: [
        { id: "a", marks: 1, ask: T("Viết vectơ cột tịnh tiến hình A thành hình B.", "Write down the column vector that translates shape A onto shape B."),
          think: [T("Chọn một góc của A và góc tương ứng của B. Đi sang ngang bao nhiêu, lên xuống bao nhiêu?", "Pick a corner of A and the matching corner of B. How far across, how far up or down?"),
            T("Số trên của vectơ là chuyển động ngang, số dưới là chuyển động đứng.", "The top number of the vector is the move across, the bottom number the move up or down.")],
          links: [L(14, 3, 2), L(14, 3, 1)], fields: [num("Số trên / Top", 0), num("Số dưới / Bottom", 3)],
          answer: A("Mỗi góc của A đi lên 3 ô, không sang ngang: vectơ (0 ; 3), số trên 0 , số dưới 3", "Every corner of A moves 3 up and 0 across: vector (0 ; 3), top 0 , bottom 3",
            "Bài 14.3, ý 3: vectơ cột (a ; b) – a ngang (dương: phải), b đứng (dương: lên).", "Lesson 14.3, idea 3: a column vector (a ; b) – a across (positive: right), b up/down (positive: up).") },
        { id: "b", marks: 1, ask: T("Điểm C được tịnh tiến đến điểm D theo vectơ cho dưới đây. Viết vectơ tịnh tiến D về C.", "Point C is translated to point D by the vector below. Write down the vector that translates D back onto C."),
          stim: [TXT("Vectơ đưa C đến D: số trên −25, số dưới 40.", "The vector taking C to D: top −25, bottom 40.")],
          think: [T("Đi ngược lại đường cũ: hướng nào cũng đảo chiều, quãng đường giữ nguyên.", "Go back the same way: every direction is reversed, the distances stay the same."),
            T("Đảo chiều một số nghĩa là đổi dấu của nó.", "Reversing a direction means changing its sign.")],
          links: [L(14, 3, 3), L(14, 3, 5)], fields: [txt("Vectơ (số trên, số dưới) / Vector (top, bottom)", "25,-40", ["(25,-40)", "25,−40", "(25,−40)", "+25,-40"])],
          answer: A("Đổi dấu cả hai số: vectơ từ D về C là (25 ; −40)", "Change the sign of both numbers: the vector from D to C is (25 ; −40)",
            "Bài 14.3, ý 4: vectơ quay về chỗ cũ là (−a ; −b). Ý 6: tịnh tiến ngược hướng với cùng quãng.", "Lesson 14.3, idea 4: the vector back is (−a ; −b). Idea 6: translate the opposite way by the same distance.") },
        { id: "c", marks: 1, ask: T("Lấy đối xứng điểm C qua đường thẳng x = 6 được điểm E. Tìm tọa độ (coordinates) của E.", "Point C is reflected in the line x = 6 to give point E. Find the coordinates of E."),
          think: [T("Đường x = 6 là đường thẳng đứng hay nằm ngang? Tọa độ nào giữ nguyên?", "Is x = 6 a vertical or a horizontal line? Which coordinate stays the same?"),
            T("C cách đường gương bao nhiêu ô? E ở phía bên kia, cách đúng bằng thế.", "How many squares is C from the mirror line? E is on the other side, the same distance away.")],
          links: [L(14, 4, 2), L(14, 4, 1)], fields: [num("x", 7), num("y", 4)],
          answer: A("C (5 ; 4) cách x = 6 một ô về bên trái, nên E cách một ô về bên phải: E (7 ; 4), x = 7 , y = 4", "C (5 ; 4) is 1 square left of x = 6, so E is 1 square right of it: E (7 ; 4), x = 7 , y = 4",
            "Bài 14.4, ý 3: phản xạ qua x = a thì giữ y, x' = 2a − x = 12 − 5. Ý 2: điểm và ảnh cách đều đường gương.",
            "Lesson 14.4, idea 3: reflecting in x = a keeps y, x' = 2a − x = 12 − 5. Idea 2: a point and its image are the same distance from the mirror line.") },
      ] },
    { id: "Q19", topic: T("Làm tròn đến chữ số có nghĩa", "Rounding to significant figures"), items: [
      { id: "a", marks: 2, ask: T("Làm tròn 307021 đến 2 chữ số có nghĩa (significant figures) và 0.0389647 đến 3 chữ số có nghĩa.", "Round 307021 to 2 significant figures and 0.0389647 to 3 significant figures."),
        think: [T("307021: chữ số có nghĩa thứ hai là chữ số nào? Nhìn chữ số ngay sau nó. Nhớ giữ số 0 thay chỗ.", "307021: which is the second significant figure? Look at the digit after it. Keep zeros as place holders."),
          T("0.0389647: các số 0 ở đầu không tính. Khi làm tròn lên mà một chữ số thành 0, có được bỏ nó đi không?", "0.0389647: the leading zeros do not count. If rounding up turns a digit into 0, may you drop that 0?")],
        links: [L(3, 2, 1), L(3, 2, 2), L(3, 2, 3)], fields: [num("307021 ≈", 310000), txt("0.0389647 ≈", "0.0390", ["0,0390", ".0390"])],
        answer: A("307021: hai chữ số đầu 3, 0 ; chữ số tiếp là 7 ≥ 5 nên thành 310000 ; 0.0389647: ba chữ số có nghĩa 3, 8, 9 ; chữ số tiếp 6 ≥ 5 nên 389 → 390, viết 0.0390 (phải giữ số 0 cuối).",
          "307021: the first two figures are 3, 0 ; the next digit 7 ≥ 5 so it becomes 310000 ; 0.0389647: the three figures are 3, 8, 9 ; the next digit 6 ≥ 5 so 389 → 390, written 0.0390 (the last 0 must stay).",
          "Bài 3.2, ý 2: nhìn chữ số ngay bên phải chữ số cuối cần giữ. Ý 3: số lớn phải có số 0 thay chỗ. Ý 4: số 0 đứng đầu không có nghĩa. Mark scheme không chấp nhận 0.039 vì chỉ có 2 chữ số có nghĩa.",
          "Lesson 3.2, idea 2: look at the digit just right of the last kept figure. Idea 3: big numbers need zeros as place holders. Idea 4: leading zeros are not significant. The mark scheme rejects 0.039 because it shows only 2 significant figures.") },
    ] },
    { id: "Q20", topic: T("Hệ số nhân và thay đổi tuyệt đối", "Multipliers and absolute change"), items: [
      { id: "a", marks: 2, ask: T("Điền số: (1) Muốn tăng một giá trị 4% thì nhân với số thập phân …  (2) Muốn tăng một giá trị …% thì nhân với 2.",
        "Fill in the numbers: (1) To increase a value by 4% you multiply by the decimal …  (2) To increase a value by …% you multiply by 2."),
        think: [T("Giá trị ban đầu là toàn bộ (1). Tăng 4% thì giá trị mới bằng 1 cộng thêm bao nhiêu phần?", "The original value is the whole (1). After a 4% increase, the new value is 1 plus what part?"),
          T("Nhân với 2 là gấp đôi: phần thêm vào lớn bằng chính giá trị ban đầu. Đổi phần đó ra phần trăm.", "Multiplying by 2 doubles: the extra part is as big as the original value itself. Write that part as a percentage.")],
        links: [L(10, 2, 0), L(10, 2, 3)], fields: [num("(1) Hệ số nhân / Multiplier", 1.04), num("(2) Tăng / Increase (%)", 100, 0, "%")],
        answer: A("(1) 1 + 0.04 = 1.04 ; (2) × 2 = 1 + 1, phần thêm bằng cả giá trị cũ, tức tăng 100 %", "(1) 1 + 0.04 = 1.04 ; (2) × 2 = 1 + 1, the extra equals the whole old value, an increase of 100 %",
          "Bài 10.2, ý 1: tăng p% là nhân (1 + p/100) – hệ số nhân (multiplier). Ý 4: hệ số > 1 thì phần vượt 1 chính là phần trăm tăng. Mỗi ô đúng được 1 điểm.",
          "Lesson 10.2, idea 1: increasing by p% means multiplying by (1 + p/100) – the multiplier. Idea 4: for a multiplier above 1, the part above 1 is the percentage increase. 1 mark for each.") },
      { id: "b", marks: 1, ask: T("Điền số: Khi giảm 150 đi 300% thì thay đổi tuyệt đối (absolute change) là …", "Fill in the number: When 150 is decreased by 300%, the absolute change is …"),
        think: [T("300% của 150 là bao nhiêu? Giảm đi chừng đó thì giá trị mới là bao nhiêu?", "What is 300% of 150? Take that away – what is the new value?"),
          T("Thay đổi tuyệt đối = giá trị mới − giá trị cũ. Giảm thì kết quả mang dấu gì?", "Absolute change = new value − old value. For a decrease, what sign does it have?")],
        links: [L(10, 1, 0), L(10, 2, 1)], fields: [txt("Thay đổi tuyệt đối / Absolute change", "-450", ["−450"])],
        answer: A("−450 là đáp số: 300% của 150 là 3 × 150 = 450 ; giá trị mới 150 − 450 = −300 ; thay đổi = −300 − 150 = −450 (mark scheme KHÔNG nhận 450 không dấu)",
          "−450 is the answer: 300% of 150 is 3 × 150 = 450 ; new value 150 − 450 = −300 ; change = −300 − 150 = −450 (the mark scheme does NOT accept 450 without the sign)",
          "Bài 10.1, ý 1: thay đổi tuyệt đối = giá trị mới − giá trị cũ, nên một lần giảm cho số âm. Bài 10.2, ý 2: giảm 300% là nhân (1 − 3) = −2: 150 × (−2) = −300.",
          "Lesson 10.1, idea 1: absolute change = new value − old value, so a decrease gives a negative number. Lesson 10.2, idea 2: a 300% decrease multiplies by (1 − 3) = −2: 150 × (−2) = −300.") },
    ] },
    { id: "Q21", topic: T("Phương trình về đơn vị thời gian", "Equations about units of time"),
      stim: [TXT("Mike viết ba phương trình (equation), trong đó h là số giờ, d là số ngày, m là số tháng, y là số năm. Phương trình d = 24h đã được đánh dấu là Sai.",
        "Mike writes three equations where h is the number of hours, d the number of days, m the number of months and y the number of years. The equation d = 24h is already marked False.")],
      items: [
        { id: "a", marks: 1, ask: T("Mỗi phương trình m = 12y và d = 31m luôn đúng, đôi khi đúng hay sai?", "Is each of the equations m = 12y and d = 31m always true, sometimes true or false?"),
          think: [T("Thử với 1: 1 năm có bao nhiêu tháng? Câu đó có đúng cho 2 năm, 3 năm… không?", "Try 1: how many months are in 1 year? Is it also right for 2 years, 3 years…?"),
            T("Mọi tháng có cùng số ngày không? Tìm một tháng làm phương trình đúng và một tháng làm nó sai.", "Do all months have the same number of days? Find a month that makes the equation true and one that makes it false."),
            T("Vì sao d = 24h sai: 1 ngày là 24 giờ, vậy số nào phải lớn hơn – số giờ hay số ngày?", "Why d = 24h is false: 1 day is 24 hours, so which is the bigger number – hours or days?")],
          links: [L(2, 2, 2), L(2, 1, 4)], fields: [mc("m = 12y", ALWAYS, 0), mc("d = 31m", ALWAYS, 1)],
          answer: A("m = 12y luôn đúng (mỗi năm luôn có 12 tháng). d = 31m chỉ đôi khi đúng: đúng với tháng có 31 ngày (như tháng 1), sai với tháng 2 hay tháng 4.",
            "m = 12y is always true (every year has 12 months). d = 31m is only sometimes true: right for a 31-day month (like January), wrong for February or April.",
            "Bài 2.2, ý 3: công thức là quy tắc – biến đứng một mình bên trái được tính từ vế phải, nên phải kiểm tra quy tắc đúng với MỌI giá trị. Bài 2.1, ý 5: luôn đúng nghĩa là đúng với mọi số. Cả hai đúng mới được điểm.",
            "Lesson 2.2, idea 3: a formula is a rule – the letter alone on the left is worked out from the right, so check the rule for EVERY value. Lesson 2.1, idea 5: always true means true for every number. Both must be right for the mark.") },
      ] },
    { id: "Q22", topic: T("Xác suất với vé đỏ và vàng", "Probability with red and yellow tickets"),
      stim: [TXT("Angelique có vé đỏ và vé vàng; mỗi vé ghi một số. Cô rút ngẫu nhiên một vé. Cô viết hai câu, mỗi câu có một phân số SAI: 'Xác suất vé đỏ là 1/2' và 'Xác suất vé ghi số chẵn là 1/2'.",
        "Angelique has red tickets and yellow tickets; each has one number on it. She picks a ticket at random. She writes two sentences, each with a WRONG fraction: 'The probability my ticket is red is 1/2' and 'The probability my ticket shows an even number is 1/2'."),
        { type: "table", caption: T("Các vé", "The tickets"), head: [T("Màu vé", "Colour of the ticket"), T("Các số trên vé", "Numbers used on the tickets")],
          rows: [[T("đỏ", "red"), T("1 đến 27", "1 to 27")], [T("vàng", "yellow"), T("1 đến 20", "1 to 20")]], rowHead: true }],
      items: [
        { id: "a", marks: 2, ask: T("Viết phân số đúng cho hai câu của Angelique.", "Write the correct fraction for each of Angelique's sentences."),
          think: [T("Mỗi số ứng với một vé. Có bao nhiêu vé đỏ, bao nhiêu vé vàng, tổng cộng bao nhiêu vé?", "Each number is on one ticket. How many red tickets, how many yellow, how many altogether?"),
            T("Đếm số chẵn từ 1 đến 27 và từ 1 đến 20 rồi cộng lại. Mẫu số là tổng số vé.", "Count the even numbers from 1 to 27 and from 1 to 20, then add. The denominator is the total number of tickets.")],
          links: [L(13, 1, 2), L(13, 1, 4)], fields: [txt("P(đỏ / red)", "27/47"), txt("P(chẵn / even)", "23/47")],
          answer: A("Vé đỏ 27, vé vàng 20, tổng 47. P(đỏ) = 27/47. Số chẵn: 13 vé đỏ (2 đến 26) + 10 vé vàng (2 đến 20) = 23, nên P(chẵn) = 23/47",
            "27 red, 20 yellow, 47 in total. P(red) = 27/47 ; even numbers: 13 red (2 to 26) + 10 yellow (2 to 20) = 23, so P(even) = 23/47",
            "Bài 13.1, ý 3: P = số kết quả thuận lợi / tổng số kết quả; mỗi vé là một kết quả đồng khả năng. Hai màu không có cùng số vé nên P(đỏ) ≠ 1/2. Mark scheme: 1 điểm cho một phân số đúng.",
            "Lesson 13.1, idea 3: P = successful outcomes / total outcomes; each ticket is one equally likely outcome. The colours do not have equal numbers of tickets, so P(red) ≠ 1/2. Mark scheme: 1 mark for one right fraction.") },
      ] },
    { id: "Q23", topic: T("Giải phương trình có ngoặc hai vế", "Solving an equation with brackets on both sides"), items: [
      { id: "a", marks: 3, ask: T("Giải phương trình (equation) 5(4x + 3) = 97 − 8(0.5 − x).", "Solve the equation 5(4x + 3) = 97 − 8(0.5 − x)."),
        think: [T("Mở ngoặc hai vế trước. Cẩn thận: −8 nhân với −x ra dấu gì?", "Expand both sides first. Careful: −8 times −x gives which sign?"),
          T("Chuyển các số hạng có x về một vế, các số về vế kia.", "Collect the x terms on one side and the numbers on the other."),
          T("Thử lại bằng cách thế x vào cả hai vế.", "Check by substituting x into both sides.")],
        links: [L(2, 5, 2), L(2, 5, 3), L(2, 3, 2)], fields: [num("x =", 6.5)],
        answer: A("20x + 15 = 97 − 4 + 8x → 20x − 8x = 97 − 4 − 15 → 12x = 78 → x = 6.5 (hoặc 13/2). Thử lại: 5 × 29 = 145 và 97 − 8 × (−6) = 145",
          "20x + 15 = 97 − 4 + 8x → 20x − 8x = 97 − 4 − 15 → 12x = 78 → x = 6.5 (or 13/2). Check: 5 × 29 = 145 and 97 − 8 × (−6) = 145",
          "Bài 2.5, ý 3: có ngoặc thì mở ngoặc trước. Ý 4: ẩn ở hai vế thì chuyển về một vế. Bài 2.3, ý 3: dấu trừ nhân với cả hai số hạng. Mark scheme: 1 điểm mở ngoặc đúng, 1 điểm gộp đúng, 1 điểm đáp số.",
          "Lesson 2.5, idea 3: expand brackets first. Idea 4: unknowns on both sides – bring them to one side. Lesson 2.3, idea 3: a minus sign multiplies both terms. Mark scheme: 1 mark for the expansion, 1 for collecting, 1 for the answer.") },
    ] },
    { id: "Q24", topic: T("Đổ nước từ hình hộp sang lăng trụ", "Pouring water from a cuboid into a prism"),
      stim: [TXT("Một bình hình hộp chữ nhật (cuboid) 5 cm × 4 cm × 2.6 cm đầy nước. Một bình lăng trụ (prism) tam giác rỗng có mặt cắt ngang (cross-section) là tam giác vuông với hai cạnh góc vuông 6 cm và 3.25 cm; lăng trụ dài 8 cm. Đổ hết nước từ hình hộp sang lăng trụ.",
        "A cuboid container 5 cm by 4 cm by 2.6 cm is full of water. An empty triangular prism container has a cross-section that is a right-angled triangle with shorter sides 6 cm and 3.25 cm; the prism is 8 cm long. All the water is poured from the cuboid into the prism."),
        SVG(Q24_SOLIDS, "Trái: hình hộp 5 cm, 4 cm, 2.6 cm. Phải: lăng trụ đứng, đáy tam giác vuông (6 cm và 3.25 cm), cao 8 cm (không đúng tỉ lệ)",
          "Left: cuboid 5 cm, 4 cm, 2.6 cm. Right: upright prism, right-angled triangle ends (6 cm and 3.25 cm), 8 cm tall (not to scale)")],
      items: [
        { id: "a", marks: 4, ask: T("Nước chiếm bao nhiêu phần lăng trụ? Viết dưới dạng phân số (fraction) tối giản.", "What fraction of the triangular prism is filled by the water? Give the fraction in its simplest form."),
          think: [T("Tính thể tích (volume) nước = thể tích hình hộp.", "Work out the volume of water = the volume of the cuboid."),
            T("Thể tích lăng trụ = diện tích mặt cắt ngang × chiều dài. Mặt cắt là tam giác – đừng quên ½.", "Prism volume = cross-section area × length. The cross-section is a triangle – do not forget the ½."),
            T("Phân số = thể tích nước ÷ thể tích lăng trụ, rồi rút gọn hết mức.", "Fraction = water volume ÷ prism volume, then simplify fully.")],
          links: [L(15, 3, 1), L(15, 3, 2), X(7, 2)], fields: [txt("Phân số / Fraction", "2/3")],
          answer: A("Nước: 5 × 4 × 2.6 = 52 cm³. Lăng trụ: ½ × 6 × 3.25 = 9.75 cm² ; 9.75 × 8 = 78 cm³. Phân số 52/78 = 2/3 (chia cả hai cho 26)",
            "Water: 5 × 4 × 2.6 = 52 cm³. Prism: ½ × 6 × 3.25 = 9.75 cm² ; 9.75 × 8 = 78 cm³. Fraction 52/78 = 2/3 (divide both by 26)",
            "Bài 15.3, ý 2: thể tích lăng trụ = diện tích mặt cắt × chiều dài. Ý 3: tam giác cần ½. Mở rộng 7.2: rút gọn phân số. Mark scheme: 52/78 chưa gọn được 3 điểm; 78 được 2 điểm; 52 hoặc 9.75 được 1 điểm.",
            "Lesson 15.3, idea 2: prism volume = cross-section area × length. Idea 3: a triangle needs the ½. Going further 7.2: simplify the fraction. Mark scheme: 52/78 unsimplified earns 3; 78 earns 2; 52 or 9.75 earns 1.") },
      ] },
    { id: "Q25", topic: T("So sánh x và y từ một phương trình", "Comparing x and y from an equation"), items: [
      { id: "a", marks: 1, ask: T("Cho phương trình (equation) 8 − x + y = 20. Hoàn thành câu: 'x … y một lượng là …' (chọn 'lớn hơn' hoặc 'nhỏ hơn', và một trong các số 8, 20, 12, 28).",
        "Here is an equation: 8 − x + y = 20. Complete the sentence 'x is … y by …' (choose 'greater than' or 'less than', and one of 8, 20, 12, 28)."),
        think: [T("Trừ 8 ở hai vế. Còn lại y − x bằng bao nhiêu?", "Subtract 8 from both sides. What is y − x equal to?"),
          T("Nếu y − x là số dương thì số nào lớn hơn?", "If y − x is positive, which one is bigger?")],
        links: [L(2, 5, 1), L(2, 6, 0)],
        fields: [mc("x là … y / x is … y", [T("lớn hơn", "greater than"), T("nhỏ hơn", "less than")], 1), mc("một lượng / by", ["8", "20", "12", "28"], 2)],
        answer: A("8 − x + y = 20 → y − x = 12, nên y lớn hơn x 12 đơn vị: x nhỏ hơn y một lượng là 12 (ví dụ x = 0, y = 12)",
          "8 − x + y = 20 → y − x = 12, so y is 12 more than x: x is less than y by 12 (e.g. x = 0, y = 12)",
          "Bài 2.5, ý 2: làm cùng một phép tính ở hai vế (trừ 8). Bài 2.6, ý 1: 'nhỏ hơn'. Cần đúng cả hai chỗ trống theo đúng thứ tự.",
          "Lesson 2.5, idea 2: do the same to both sides (subtract 8). Lesson 2.6, idea 1: 'less than'. Both blanks must be right, in order.") },
    ] },
  ] });
})();
