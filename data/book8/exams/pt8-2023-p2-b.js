// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 2 (UCLES 2023, 3142_02) – part "b":
// questions 13–24. Questions 1–12 and the paper header live in pt8-2023-p2-a.js. Format: EXAM_GUIDE.md.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2023-p2"; });
  if (!ex) { ex = { id: "pt8-2023-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2023)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2023)");
  ex.note = T("Đề thật của Cambridge: 24 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (thước đo góc, thước kẻ); giấy can tùy chọn.",
    "A real Cambridge paper: 24 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (protractor, ruler); tracing paper is optional.");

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
  const thin = " stroke-width='0.5' stroke-opacity='0.35'";
  const SHADE = " fill='currentColor' fill-opacity='0.3'";

  // Q14: Safia's chart as she drew it. y px = 200 − 10 × students; plain part = girls, shaded part drawn on top up to the boys' number
  const Q14_SAFIA = (function () {
    let s = SVG0(320, 240) + "<g" + thin + ">";
    for (let v = 1; v <= 15; v++) s += line(70, 200 - 10 * v, 260, 200 - 10 * v);
    s += "</g>" + line(70, 200, 270, 200) + line(70, 200, 70, 36);
    [0, 5, 10, 15].forEach(function (v) { s += tx(64, 204 - 10 * v, String(v), "end", 11); });
    [["Basketball", 4, 6], ["Football", 12, 15], ["Volleyball", 8, 14]].forEach(function (b, i) {
      const x = 85 + 62 * i;
      s += "<rect x='" + x + "' y='" + (200 - 10 * b[1]) + "' width='32' height='" + (10 * b[1]) + "'/>" +
        "<rect x='" + x + "' y='" + (200 - 10 * b[2]) + "' width='32' height='" + (10 * (b[2] - b[1])) + "'" + SHADE + "/>" +
        tx(x + 16, 216, b[0], "middle", 11);
    });
    return s + tx(14, 120, "Students", "start", 11) + "</svg>";
  })();

  // Q15: possibility diagram, a cross for every pair (6-sided dice across, 4-sided dice up)
  const Q15_GRID = (function () {
    let s = SVG0(300, 170) + line(110, 20, 110, 125) + line(110, 125, 290, 125);
    for (let r = 1; r <= 4; r++) {
      s += tx(100, 130 - 25 * r + 4, String(r), "end", 12);
      for (let c = 1; c <= 6; c++) { const x = 105 + 28 * c, y = 130 - 25 * r; s += "<path d='M" + (x - 4) + " " + (y - 4) + " l8 8 m0 -8 l-8 8' stroke-width='1.2'/>"; }
    }
    for (let c = 1; c <= 6; c++) s += tx(105 + 28 * c, 143, String(c), "middle", 12);
    return s + tx(200, 162, "6-sided dice", "middle", 12) + tx(8, 75, "4-sided dice", "start", 12) + "</svg>";
  })();

  // Q20: rectangle with one side 3h
  const Q20_RECT = SVG0(260, 110) + "<rect x='80' y='20' width='150' height='70'/>" + tx(72, 60, "3h", "end", 14, true) + "</svg>";

  // Q21: rectangle ABCD; 18 px per unit, origin (40, 250)
  const Q21_RECT = SVG0(360, 280) + line(40, 250, 330, 250) + line(40, 250, 40, 20) +
    "<path d='M324 246 L332 250 L324 254 M36 26 L40 18 L44 26' fill='currentColor'/>" +
    "<polygon points='130,214 274,106 220,34 76,142' stroke-width='2'/>" +
    tx(136, 232, "A(5, 2)", "start", 13) + tx(282, 108, "B(13, 8)", "start", 13) + tx(220, 26, "C", "middle", 13, true) +
    tx(68, 140, "D(2, 6)", "end", 13) + tx(32, 264, "0", "end", 12) + tx(336, 254, "x", "start", 13, true) + tx(40, 12, "y", "middle", 13, true) +
    tx(352, 40, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q24: triangular prism (right angle at the back-right edge) and a cuboid tray
  const Q24_SHAPES = SVG0(460, 270) +
    "<path d='M60 30 L180 70 L130 100 Z M60 30 V170 L130 240 L180 210 V70 M130 100 V240'/>" + line(60, 170, 180, 210, " stroke-dasharray='5 4' stroke-width='1'") +
    "<path d='M168 66 l-6 9 l11 4' stroke-width='1'/><path d='M168 206 l-6 9 l11 4' stroke-width='1'/>" +
    tx(118, 38, "17.4 cm", "middle", 12) + tx(186, 145, "28 cm", "start", 12) + tx(160, 246, "15 cm", "start", 12) +
    "<path d='M260 210 h130 v-40 h-130 z M260 170 l40 -40 h130 l-40 40 M430 130 v40 l-40 40'/>" +
    tx(325, 228, "29 cm", "middle", 12) + tx(416, 202, "21 cm", "start", 12) + tx(380, 255, "tray / khay", "middle", 11) +
    tx(455, 20, "NOT TO SCALE", "end", 10) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 13–24", "Questions 13–24"), questions: [
    { id: "Q13", topic: T("Góc của tứ giác theo tỉ số", "Angles of a quadrilateral in a ratio"), items: [
      { id: "a", marks: 2, ask: T("Bốn góc của một tứ giác (quadrilateral) theo tỉ số (ratio) 3 : 6 : 7 : 2. Tính số đo góc lớn nhất.", "The angles of a quadrilateral are in the ratio 3 : 6 : 7 : 2. Work out the size of the largest angle."),
        think: [T("Bốn góc của một tứ giác cộng lại được bao nhiêu độ?", "What do the four angles of a quadrilateral add up to?"),
          T("Cộng các số của tỉ số để biết có bao nhiêu phần; tìm giá trị một phần.", "Add the numbers of the ratio to find how many parts there are; find the size of one part."),
          T("Góc lớn nhất ứng với số lớn nhất trong tỉ số.", "The largest angle matches the largest number in the ratio.")],
        links: [X(8, 1), L(12, 2, 0), L(12, 2, 1), L(12, 2, 2)], fields: [num("Góc lớn nhất / Largest angle", 140, 0, "°")],
        answer: A("Tổng 360° ; 3 + 6 + 7 + 2 = 18 phần ; 360 ÷ 18 = 20° mỗi phần ; góc lớn nhất = 7 × 20 = 140 °.",
          "Sum 360° ; 3 + 6 + 7 + 2 = 18 parts ; 360 ÷ 18 = 20° per part ; largest angle = 7 × 20 = 140 °.",
          "Mở rộng 8.1: tổng các góc trong của tứ giác là 360°. Bài 12.2, ý 1–3: cộng số phần, chia để được một phần, nhân với số phần. Mark scheme: 1 điểm cho 360 ÷ (3 + 6 + 7 + 2), hoặc thấy 20, 40, 60, 120.",
          "Going further 8.1: the angles inside a quadrilateral add up to 360°. Lesson 12.2, ideas 1–3: add the parts, divide to get one part, multiply by the number of parts. Mark scheme: 1 mark for 360 ÷ (3 + 6 + 7 + 2), or for seeing 20, 40, 60 or 120.") },
    ] },
    { id: "Q14", topic: T("Sửa biểu đồ cột chồng", "Correcting a compound bar chart"),
      stim: [{ type: "table", caption: T("Môn thể thao yêu thích của một nhóm học sinh", "Favourite sports of a group of students"),
        head: ["", T("Bóng rổ (Basketball)", "Basketball"), T("Bóng đá (Football)", "Football"), T("Bóng chuyền (Volleyball)", "Volleyball")],
        rows: [[T("Số bạn gái", "Number of girls"), 4, 12, 8], [T("Số bạn trai", "Number of boys"), 6, 15, 14]], rowHead: true },
        TXT("Safia vẽ biểu đồ cột chồng (compound bar chart) dưới đây nhưng có vài lỗi. Đề cho một lưới trống: trục dọc «số học sinh» từ 0 đến 30, ba cột Basketball, Football, Volleyball.",
          "Safia draws the compound bar chart below, but she makes some mistakes. The paper gives an empty grid: the vertical axis \"number of students\" from 0 to 30, three columns Basketball, Football, Volleyball."),
        SVG(Q14_SAFIA, "Biểu đồ của Safia: phần trắng 4, 12, 8; phần tô đậm vẽ lên tới 6, 15, 14; không có chú thích", "Safia's chart: plain parts 4, 12, 8; shaded parts drawn up to 6, 15, 14; no key")],
      items: [
        { id: "a", marks: 3, ask: T("Vẽ lại biểu đồ cột chồng cho đúng (trên lưới 0–30).", "Draw the compound bar chart correctly (on a 0–30 grid)."),
          think: [T("Trong biểu đồ cột chồng, phần thứ hai được đặt LÊN TRÊN phần thứ nhất – đỉnh cột là tổng của hai nhóm. Safia đã làm gì với số bạn trai?", "In a compound bar chart the second part sits ON TOP of the first – the top of the bar is the total of both groups. What did Safia do with the boys?"),
            T("Tính tổng gái + trai của từng môn để biết chiều cao mỗi cột.", "Work out girls + boys for each sport to know the height of each bar."),
            T("Người đọc phân biệt phần nào là gái, phần nào là trai bằng cách nào? Biểu đồ của Safia còn thiếu gì?", "How does a reader tell which part is girls and which is boys? What is missing from Safia's chart?")],
          links: [L(16, 5, 0), L(16, 1, 2), L(16, 5, 4)],
          scheme: [P("Phần dưới đúng số bạn gái: 4, 12, 8", "The bottom parts show the girls correctly: 4, 12, 8", ["4, 12, 8", "girls", "gái", "bottom", "dưới"]),
            P("Phần trai chồng lên trên, đỉnh cột bằng tổng: 10, 27, 22 (cột rộng bằng nhau, thứ tự gái/trai giống nhau ở mọi cột)", "The boys' part stacked on top, bar tops at the totals: 10, 27, 22 (equal widths, same girls/boys order in every bar)", ["10", "27", "22", "total", "tổng", "stack", "chồng"]),
            P("Có chú thích (key) cho biết kiểu tô nào là gái, kiểu nào là trai", "A key showing which shading is girls and which is boys", ["key", "chú thích", "legend"])],
          answer: A("Mỗi cột: phần dưới (trắng) = gái, phần trên (tô) = trai, đỉnh = tổng. Basketball 0→4 gái, 4→10 trai ; Football 0→12, 12→27 ; Volleyball 0→8, 8→22. Thêm chú thích: □ gái, ▨ trai.",
            "Each bar: bottom (plain) = girls, top (shaded) = boys, top of bar = total. Basketball 0→4 girls, 4→10 boys ; Football 0→12, 12→27 ; Volleyball 0→8, 8→22. Add a key: □ girls, ▨ boys.",
            "Bài 16.5, ý 1: biểu đồ cột chồng cho thấy từng phần và cả tổng. Ý 5: luôn có nhãn và chú thích. Safia vẽ trai chỉ tới số của trai (6, 15, 14) chứ không cộng thêm, và quên chú thích. Mark scheme: biểu đồ đúng không có chú thích được 2 điểm; chú thích đúng + 2 cột đúng được 2 điểm.",
            "Lesson 16.5, idea 1: a compound bar chart shows each part and the total. Idea 5: always label and give a key. Safia drew the boys only up to their own number (6, 15, 14) instead of adding them on, and gave no key. Mark scheme: a correct chart without a key earns 2; a correct key + two correct bars earn 2.") },
      ] },
    { id: "Q15", topic: T("Sơ đồ khả năng của hai xúc xắc", "A possibility diagram for two dice"),
      stim: [TXT("Oliver có một xúc xắc cân đối (fair) 4 mặt ghi 1 đến 4 và một xúc xắc cân đối 6 mặt ghi 1 đến 6. Bạn ấy vẽ sơ đồ khả năng (possibility diagram) cho mọi kết quả khi tung cả hai.",
        "Oliver has a fair dice with 4 faces numbered 1 to 4 and a fair dice with 6 faces numbered 1 to 6. He draws a possibility diagram of all the outcomes of rolling both."),
        SVG(Q15_GRID, "Mỗi dấu × là một cặp kết quả: xúc xắc 6 mặt theo chiều ngang, xúc xắc 4 mặt theo chiều dọc", "Each × is one pair of results: the 6-sided dice across, the 4-sided dice up")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm xác suất (probability) hai xúc xắc ra hai số KHÁC nhau.", "Find the probability of getting a different number on each dice."),
          think: [T("Đếm tổng số dấu × trong sơ đồ.", "Count all the crosses in the diagram."),
            T("Dấu × nào có hai số GIỐNG nhau? Chúng nằm trên một đường chéo. Dễ hơn: đếm chúng rồi bớt đi.", "Which crosses have the SAME number twice? They lie on a diagonal. Easier: count those and take them away."),
            T("Có thể viết kết quả bằng phân số; ô trả lời nhận phân số hoặc số thập phân.", "You may write the answer as a fraction; the box takes a fraction or a decimal.")],
          links: [L(13, 1, 3), L(13, 1, 2), L(13, 1, 1)], fields: [num("Xác suất (phân số hoặc số thập phân) / Probability (fraction or decimal)", 0.8333, 0.0005)],
          answer: A("Tổng 4 × 6 = 24 kết quả ; 4 cặp trùng (1,1), (2,2), (3,3), (4,4) ; khác nhau: 24 − 4 = 20. P = 20/24 = 5/6 ≈ 0.8333 .",
            "Total 4 × 6 = 24 outcomes ; 4 matching pairs (1,1), (2,2), (3,3), (4,4) ; different: 24 − 4 = 20. P = 20/24 = 5/6 ≈ 0.8333 .",
            "Bài 13.1, ý 4: liệt kê có hệ thống – sơ đồ 4 × 6 có 24 kết quả đồng khả năng. Ý 3: P = số kết quả thuận lợi ÷ tổng. Ý 2: P(khác) = 1 − P(trùng) = 1 − 4/24. Mark scheme nhận phân số tương đương, số thập phân hoặc phần trăm.",
            "Lesson 13.1, idea 4: list systematically – the 4 × 6 diagram has 24 equally likely outcomes. Idea 3: P = favourable outcomes ÷ total. Idea 2: P(different) = 1 − P(same) = 1 − 4/24. The mark scheme takes equivalent fractions, decimals or percentages.") },
      ] },
    { id: "Q16", topic: T("Giải phương trình có ngoặc", "Solving an equation with a bracket"), items: [
      { id: "a", marks: 2, ask: T("Giải phương trình (equation) 8x = 52 − 4(x − 2).", "Solve the equation 8x = 52 − 4(x − 2)."),
        think: [T("Mở ngoặc trước. Dấu trừ trước số 4 nhân với CẢ HAI số hạng trong ngoặc: −4 × (−2) bằng bao nhiêu?", "Expand the bracket first. The minus in front of 4 multiplies BOTH terms inside: what is −4 × (−2)?"),
          T("Đưa các số hạng chứa x về cùng một vế, số về vế kia.", "Collect the x terms on one side and the numbers on the other."),
          T("Thay nghiệm vào hai vế để kiểm tra.", "Substitute your answer into both sides to check.")],
        links: [L(2, 5, 2), L(2, 5, 3), L(2, 3, 2)], fields: [num("x =", 5)],
        answer: A("8x = 52 − 4x + 8 → 8x = 60 − 4x → 12x = 60 → x = 5 . Kiểm tra: 8 × 5 = 40 và 52 − 4 × 3 = 40.",
          "8x = 52 − 4x + 8 → 8x = 60 − 4x → 12x = 60 → x = 5 . Check: 8 × 5 = 40 and 52 − 4 × 3 = 40.",
          "Bài 2.3, ý 3: −4(x − 2) = −4x + 8 (dấu trừ nhân cả hai số hạng). Bài 2.5, ý 3–4: mở ngoặc trước, rồi chuyển ẩn về một vế. Mark scheme: 1 điểm cho 8x = 52 − 4x + 8; lỡ mở thành −8 mà giải đúng (x = 11/3) cũng được 1 điểm.",
          "Lesson 2.3, idea 3: −4(x − 2) = −4x + 8 (the minus multiplies both terms). Lesson 2.5, ideas 3–4: expand first, then collect x on one side. Mark scheme: 1 mark for 8x = 52 − 4x + 8; expanding to −8 but solving correctly (x = 11/3) also earns 1.") },
    ] },
    { id: "Q17", topic: T("Chọn mẫu và cách thu thập dữ liệu", "Sampling and collecting data"),
      stim: [TXT("Pierre muốn tìm hiểu sở thích của các học sinh cùng khối ở trường mình.", "Pierre wants to find out the favourite hobbies of the students in his year group at school.")],
      items: [
        { id: "a", marks: 1, ask: T("Khối có 100 bạn gái và 120 bạn trai. Pierre chọn mẫu (sample) 20 gái và 24 trai, thay vì số gái và trai bằng nhau. Nêu một lý do ủng hộ quyết định này.",
          "There are 100 girls and 120 boys in the year group. Pierre samples 20 girls and 24 boys rather than the same number of each. Give a reason to support his decision."),
          think: [T("So sánh 20 với 100 và 24 với 120: mỗi nhóm được chọn bao nhiêu phần?", "Compare 20 with 100 and 24 with 120: what fraction of each group is chosen?"),
            T("Trong khối, nhóm nào đông hơn? Mẫu có phản ánh điều đó không?", "Which group is bigger in the year? Does the sample show that?")],
          links: [L(6, 2, 2), L(6, 1, 3)],
          scheme: [P("Mẫu theo đúng tỉ lệ của tổng thể (cùng 1/5 mỗi nhóm; trai đông hơn nên mẫu có nhiều trai hơn) nên đại diện cho khối", "The sample is in proportion to the population (1/5 of each group; there are more boys so more boys are sampled), so it represents the year group",
            ["proportion", "tỉ lệ", "represent", "đại diện", "more boys", "nhiều trai", "nhiều bạn trai", "1/5", "20%"])],
          answer: A("Mẫu theo tỉ lệ với tổng thể: 20/100 = 24/120 = 1/5. Khối có nhiều bạn trai hơn nên mẫu cũng có nhiều bạn trai hơn – mẫu đại diện cho cả khối.",
            "The sample is in proportion to the population: 20/100 = 24/120 = 1/5. There are more boys in the year, so there are more boys in the sample – it represents the whole year group.",
            "Bài 6.2, ý 3: nếu có các nhóm khác nhau thì chọn số người mỗi nhóm theo tỉ lệ của nhóm đó. Bài 6.1, ý 4: mẫu phải đại diện cho tổng thể.",
            "Lesson 6.2, idea 3: when there are different groups, choose from each group in proportion to its size. Lesson 6.1, idea 4: a sample must represent the population.") },
        { id: "b", marks: 1, ask: T("Pierre phát phiếu hỏi (questionnaire) cho các bạn trong mẫu thay vì phỏng vấn. Nêu một lý do vì sao đây có thể KHÔNG phải là quyết định tốt.",
          "Pierre gives the students in his sample a questionnaire instead of interviewing them. Give a reason why this may NOT be a good decision."),
          think: [T("Khi phỏng vấn, em có mặt để làm gì mà phiếu hỏi không làm được?", "When you interview someone you are there in person – what can you do that a paper form cannot?"),
            T("Điều gì có thể xảy ra với tờ phiếu sau khi phát ra?", "What could happen to the forms after they are handed out?")],
          links: [L(6, 1, 1), L(6, 1, 4)],
          scheme: [P("Một nhược điểm của phiếu hỏi: có bạn không nộp lại phiếu / bỏ trống câu hỏi / không thể giải thích câu hỏi cho các bạn / xử lý kết quả lâu hơn",
            "A drawback of a questionnaire: some may not hand it back / may not answer every question / you cannot explain a question to them / results take longer to process",
            ["return", "nộp lại", "trả lại", "explain", "giải thích", "not answer", "không trả lời", "bỏ trống", "longer", "lâu"])],
          answer: A("Có thể có bạn không nộp lại phiếu (hoặc bỏ trống câu hỏi), và Pierre không có mặt để giải thích khi các bạn không hiểu câu hỏi.",
            "Some students may not hand the questionnaire back (or may leave questions out), and Pierre is not there to explain a question they do not understand.",
            "Bài 6.1, ý 2: có nhiều cách thu thập – phiếu tự điền hay phỏng vấn trực tiếp. Ý 5: luôn nêu lý do chọn cách đó. Phỏng vấn thì hỏi lại và giải thích được; phiếu thì có thể bị bỏ dở.",
            "Lesson 6.1, idea 2: there are several ways to collect data – a questionnaire filled in by the person, or a face-to-face interview. Idea 5: always give a reason for the method. An interviewer can explain and ask again; a form may be left unfinished.") },
        { id: "c", marks: 1, ask: T("Pierre muốn chọn 20 bạn gái một cách ngẫu nhiên (random) và công bằng. Cách nào có khả năng ngẫu nhiên và công bằng nhất?", "Pierre wants a fair, random method to choose the 20 girls. Which method is most likely to be random and fair?"),
          think: [T("Ngẫu nhiên nghĩa là MỌI bạn gái đều có cơ hội được chọn như nhau.", "Random means EVERY girl has the same chance of being chosen."),
            T("Với mỗi cách, hỏi: có nhóm bạn nào chắc chắn bị bỏ ra ngoài không?", "For each method ask: is some group of girls sure to be left out?")],
          links: [L(6, 2, 1), L(6, 2, 0)],
          fields: [mc("Cách / Method", [T("Chọn 20 bạn gái nhỏ tuổi nhất", "Choose the 20 youngest girls"), T("Chọn 20 bạn gái đầu tiên Pierre gặp khi vào trường", "Choose the first 20 girls he sees coming into school"),
            T("Bỏ tên mọi bạn gái vào mũ, bốc 20 tên mà không nhìn", "Put every girl's name in a hat and pick 20 without looking"), T("Chọn cả 20 bạn gái của một lớp", "Choose all 20 girls in one class")], 2)],
          answer: A("Bốc thăm tên trong mũ: mọi bạn gái đều có cơ hội như nhau. Ba cách kia chỉ lấy một nhóm (nhỏ tuổi nhất, đến sớm, cùng một lớp).",
            "Picking names from a hat: every girl has the same chance. The other three only take one kind of group (the youngest, the early arrivals, one class).",
            "Bài 6.2, ý 2: mẫu ngẫu nhiên là mọi cá thể có cơ hội được chọn như nhau – ít thiên lệch hơn «những người đầu tiên». Ý 1: tổng thể ở đây là mọi bạn gái trong khối.",
            "Lesson 6.2, idea 2: in a random sample every member has the same chance of being chosen – less biased than \"the first people\". Idea 1: the population here is every girl in the year.") },
      ] },
    { id: "Q18", topic: T("Giải thích xác suất", "Explaining probabilities"),
      stim: [TXT("Yuri có hai hộp chỉ đựng bút đỏ, đen và xanh dương. Hộp A: 3 đỏ, 5 đen, 2 xanh. Hộp B: 2 đỏ, 2 đen, 1 xanh. Yuri lấy ngẫu nhiên một cây bút từ một hộp.",
        "Yuri has two boxes holding only red, black and blue pens. Box A: 3 red, 5 black, 2 blue. Box B: 2 red, 2 black, 1 blue. Yuri picks a pen at random from one of the boxes.")],
      items: [
        { id: "a", marks: 1, ask: T("Yuri cho rằng xác suất lấy được bút màu xanh lá là 0. Giải thích vì sao Yuri đúng.", "Yuri thinks the probability that the pen is green is 0. Explain why Yuri is correct."),
          think: [T("Trong hai hộp có cây bút xanh lá nào không?", "Is there any green pen in either box?"),
            T("Xác suất 0 nghĩa là biến cố thế nào?", "What does a probability of 0 mean about an event?")],
          links: [L(13, 1, 0)],
          scheme: [P("Không có bút xanh lá trong hộp nào, nên lấy được bút xanh lá là không thể – xác suất 0", "There are no green pens in either box, so getting green is impossible – probability 0",
            ["no green", "không có", "impossible", "không thể", "either box", "hộp nào"])],
          answer: A("Không hộp nào có bút xanh lá, nên việc lấy được bút xanh lá là không thể xảy ra; biến cố không thể có xác suất 0.",
            "Neither box contains a green pen, so picking a green pen is impossible; an impossible event has probability 0.",
            "Bài 13.1, ý 1: xác suất từ 0 (không thể) đến 1 (chắc chắn). Mark scheme: chỉ cần nói «không có bút xanh lá trong hộp nào».",
            "Lesson 13.1, idea 1: probability runs from 0 (impossible) to 1 (certain). Mark scheme: \"there are no green pens in either box\" is enough.") },
        { id: "b", marks: 1, ask: T("Yuri nói: «Mình dễ lấy được bút đỏ ở hộp A hơn hộp B, vì hộp A có nhiều bút đỏ hơn.» Giải thích vì sao Yuri SAI.",
          "Yuri says: \"I am more likely to get a red pen from box A than from box B, because box A has more red pens.\" Explain why Yuri is NOT correct."),
          think: [T("Xác suất không chỉ phụ thuộc số bút đỏ – còn phụ thuộc tổng số bút trong hộp. Mỗi hộp có bao nhiêu bút?", "Probability depends not only on the red pens but also on the total in the box. How many pens are in each box?"),
            T("Viết hai xác suất thành phân số (hoặc %) rồi so sánh.", "Write both probabilities as fractions (or percentages) and compare.")],
          links: [L(13, 1, 2), L(7, 2, 0)],
          scheme: [P("So sánh xác suất chứ không phải số bút: P(đỏ, A) = 3/10 = 30%, P(đỏ, B) = 2/5 = 40%, nên hộp B dễ ra đỏ hơn", "Compare probabilities, not counts: P(red from A) = 3/10 = 30%, P(red from B) = 2/5 = 40%, so box B is more likely",
            ["3/10", "2/5", "30%", "40%", "4/10", "total", "tổng", "fraction", "phân số"])],
          answer: A("Hộp A có 10 bút nên P(đỏ) = 3/10 = 30%. Hộp B có 5 bút nên P(đỏ) = 2/5 = 4/10 = 40%. 40% > 30%, nên lấy từ hộp B mới dễ ra bút đỏ hơn.",
            "Box A has 10 pens so P(red) = 3/10 = 30%. Box B has 5 pens so P(red) = 2/5 = 4/10 = 40%. 40% > 30%, so box B is the more likely one.",
            "Bài 13.1, ý 3: P = số kết quả thuận lợi ÷ TỔNG số kết quả – phải chia cho tổng. Mark scheme: chỉ nói «hộp A có nhiều bút hơn» là chưa đủ; cần so sánh 3/10 với 2/5.",
            "Lesson 13.1, idea 3: P = favourable outcomes ÷ TOTAL outcomes – you must divide by the total. Mark scheme: just saying \"box A has more pens\" is not enough; compare 3/10 with 2/5.") },
      ] },
    { id: "Q19", topic: T("Chu vi hình vuông bằng chu vi đường tròn", "A square's perimeter equals a circle's circumference"),
      stim: [TXT("Một hình vuông có cạnh 23.8 cm. Chu vi (perimeter) của hình vuông bằng chu vi đường tròn (circumference) của một đường tròn.",
        "A square has edges of length 23.8 cm. Its perimeter is equal to the circumference of a circle.")],
      items: [
        { id: "a", marks: 3, ask: T("Tính bán kính (radius) của đường tròn.", "Work out the radius of the circle."),
          think: [T("Chu vi hình vuông = 4 × cạnh.", "The perimeter of a square = 4 × edge."),
            T("Chu vi đường tròn C = 2πr. Biết C thì tìm r bằng phép ngược nào?", "Circumference C = 2πr. Knowing C, which inverse finds r?"),
            T("Dùng nút π của máy tính, làm tròn kết quả cuối cùng.", "Use the π key and round only the final answer.")],
          links: [L(8, 2, 3), L(8, 2, 1)], fields: [num("r =", 15.15, 0.05, "cm")],
          answer: A("Chu vi hình vuông = 23.8 × 4 = 95.2 cm ; r = 95.2 ÷ (2π) ≈ 15.15 cm (từ 15.1 đến 15.2).",
            "Square perimeter = 23.8 × 4 = 95.2 cm ; r = 95.2 ÷ (2π) ≈ 15.15 cm (anything from 15.1 to 15.2).",
            "Bài 8.2, ý 4: biết chu vi C thì r = C ÷ 2π. Ý 2: C = 2πr. Mark scheme: 1 điểm cho 23.8 × 4 (95.2); 2 điểm cho cách tính đủ 23.8 × 4 ÷ (2 × π); π lấy từ 3.14 đến 22/7; 15 chỉ được đủ điểm khi có lời giải đúng.",
            "Lesson 8.2, idea 4: knowing the circumference C, r = C ÷ 2π. Idea 2: C = 2πr. Mark scheme: 1 mark for 23.8 × 4 (95.2); 2 marks for the full method 23.8 × 4 ÷ (2 × π); π from 3.14 to 22/7; 15 earns full marks only with correct working.") },
    ] },
    { id: "Q20", topic: T("Tìm cạnh từ biểu thức diện tích", "A side from an area expression"),
      stim: [TXT("Một hình chữ nhật có một cạnh là 3h, và biểu thức (expression) cho diện tích (area) của nó là 12h² + 15h.", "A rectangle has one side 3h, and an expression for its area is 12h² + 15h."),
        SVG(Q20_RECT, "Hình chữ nhật có cạnh ngắn 3h", "A rectangle with short side 3h")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm biểu thức cho chiều dài của hình chữ nhật, viết gọn nhất.", "Find an expression for the length of the rectangle, in its simplest form."),
          think: [T("Diện tích = chiều rộng × chiều dài. Vậy 3h × (chiều dài) phải bằng diện tích.", "Area = width × length. So 3h × (length) must equal the area."),
            T("Đặt 3h ra ngoài ngoặc: chia từng số hạng 12h² và 15h cho 3h.", "Take 3h outside a bracket: divide each term, 12h² and 15h, by 3h.")],
          links: [L(2, 4, 1), L(2, 4, 2), L(2, 4, 4)], fields: [txt("Chiều dài / Length", "4h+5", ["5+4h"])],
          answer: A("12h² + 15h = 3h(4h + 5), nên chiều dài = 4h+5 . Kiểm tra: 3h × 4h = 12h², 3h × 5 = 15h.",
            "12h² + 15h = 3h(4h + 5), so the length = 4h+5 . Check: 3h × 4h = 12h², 3h × 5 = 15h.",
            "Bài 2.4, ý 2–3: tìm ƯCLN (gồm cả số và chữ) rồi chia từng số hạng – ở đây chia cho 3h. Ý 5: mở ngoặc lại để kiểm tra.",
            "Lesson 2.4, ideas 2–3: find the HCF (numbers and letters) and divide each term by it – here by 3h. Idea 5: expand back to check.") },
    ] },
    { id: "Q21", topic: T("Trung điểm đường chéo của hình chữ nhật", "The midpoint of a rectangle's diagonal"),
      stim: [TXT("Hình chữ nhật ABCD vẽ trên hệ trục tọa độ với A(5, 2), B(13, 8), D(2, 6). Đề không cho tọa độ của C.", "A rectangle ABCD is drawn on coordinate axes with A(5, 2), B(13, 8), D(2, 6). The paper does not give the coordinates of C."),
        SVG(Q21_RECT, "Hình chữ nhật ABCD (không đúng tỉ lệ)", "Rectangle ABCD (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm trung điểm (midpoint) của đoạn AC.", "Work out the midpoint of the line AC."),
          think: [T("Hai đường chéo của hình chữ nhật (một hình bình hành) cắt nhau ở đâu?", "Where do the two diagonals of a rectangle (a kind of parallelogram) cross?"),
            T("Vậy trung điểm AC cũng là trung điểm của đường chéo nào mà em biết đủ hai đầu?", "So the midpoint of AC is also the midpoint of which diagonal whose two ends you know?"),
            T("Hoặc tìm C trước: từ A đến B đi bao nhiêu, thì từ D đến C cũng đi bấy nhiêu.", "Or find C first: the move from A to B is the same as the move from D to C.")],
          links: [L(14, 2, 1), L(14, 2, 3), L(14, 3, 3)], fields: [num("Hoành độ / x", 7.5), num("Tung độ / y", 7)],
          answer: A("Trung điểm AC = trung điểm BD = ((13 + 2) ÷ 2, (8 + 6) ÷ 2) = ( 7.5 , 7 ). (Hoặc C = (10, 12), rồi ((5 + 10) ÷ 2, (2 + 12) ÷ 2).)",
            "Midpoint of AC = midpoint of BD = ((13 + 2) ÷ 2, (8 + 6) ÷ 2) = ( 7.5 , 7 ). (Or C = (10, 12), then ((5 + 10) ÷ 2, (2 + 12) ÷ 2).)",
            "Bài 14.2, ý 2: trung điểm = (trung bình các x, trung bình các y). Ý 4: hai đường chéo của hình bình hành (kể cả hình chữ nhật) cắt nhau tại trung điểm của cả hai. Mark scheme: 1 điểm cho một tọa độ đúng hoặc cho C = (10, 12).",
            "Lesson 14.2, idea 2: midpoint = (mean of the x's, mean of the y's). Idea 4: the diagonals of a parallelogram (rectangles too) cross at the midpoint of both. Mark scheme: 1 mark for one correct coordinate or for C = (10, 12).") },
      ] },
    { id: "Q22", topic: T("Xác suất từ một quan hệ \"gấp bốn lần\"", "A probability from a \"four times\" relation"),
      stim: [TXT("Túi của Samira có các quả bóng màu, một số là màu đỏ. Số bóng KHÔNG đỏ gấp bốn lần số bóng đỏ. Samira lấy ngẫu nhiên một quả.",
        "Samira's bag holds coloured balls; some are red. The number of balls that are NOT red is four times the number of red balls. Samira takes a ball at random.")],
      items: [
        { id: "a", marks: 1, ask: T("Tính xác suất quả bóng là màu đỏ.", "Work out the probability that the ball is red."),
          think: [T("Thử với một số cụ thể: nếu có 1 bóng đỏ thì có bao nhiêu bóng không đỏ? Tổng cộng bao nhiêu?", "Try a number: if there is 1 red ball, how many are not red? How many altogether?"),
            T("Đỏ chiếm mấy phần trong tổng số phần?", "How many parts out of the total parts are red?")],
          links: [L(13, 1, 2), L(12, 2, 0)], fields: [num("Xác suất / Probability", 0.2)],
          answer: A("Đỏ : không đỏ = 1 : 4, tổng 5 phần ; P(đỏ) = 1/5 = 0.2 (20%).", "Red : not red = 1 : 4, so 5 parts in all ; P(red) = 1/5 = 0.2 (20%).",
            "Bài 13.1, ý 3: P = số kết quả thuận lợi ÷ tổng số kết quả. Bài 12.2, ý 1: cộng các phần của tỉ số để có tổng số phần. Mark scheme nhận 1/5, 0.2, 20%; KHÔNG nhận «1 in 5» hay «1:5».",
            "Lesson 13.1, idea 3: P = favourable outcomes ÷ total outcomes. Lesson 12.2, idea 1: add the parts of the ratio to get the total parts. The mark scheme takes 1/5, 0.2, 20%, but NOT \"1 in 5\" or \"1:5\".") },
      ] },
    { id: "Q23", topic: T("Số hạng tổng quát của dãy giảm có số thập phân", "The nth term of a decreasing decimal sequence"),
      stim: [TXT("Bốn số hạng đầu của một dãy số (sequence) cộng đều: 3.1, 2.3, 1.5, 0.7", "The first four terms of a linear sequence: 3.1, 2.3, 1.5, 0.7")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm số hạng tổng quát (nth term) của dãy.", "Find the nth term of this sequence."),
          think: [T("Mỗi bước dãy thay đổi bao nhiêu? Dãy giảm thì hệ số của n là số âm.", "How much does the sequence change each step? A decreasing sequence has a negative number in front of n."),
            T("Số hạng «thứ 0» (đứng trước số hạng đầu) là bao nhiêu? Đó là số cộng thêm.", "What would the \"0th\" term (just before the first) be? That is the number added on."),
            T("Thay n = 1 và n = 2 vào biểu thức của em để kiểm tra.", "Substitute n = 1 and n = 2 into your expression to check.")],
          links: [L(9, 3, 2), L(9, 3, 4), L(9, 3, 1)], fields: [txt("Số hạng thứ n / nth term", "3.9-0.8n", ["-0.8n+3.9", "3,9-0,8n"])],
          answer: A("Mỗi bước giảm 0.8 nên có −0.8n ; số hạng thứ 0 là 3.1 + 0.8 = 3.9 ; số hạng tổng quát 3.9 − 0.8n . Kiểm tra n = 1: 3.9 − 0.8 = 3.1.",
            "Each step goes down 0.8, so −0.8n ; the 0th term is 3.1 + 0.8 = 3.9 ; nth term 3.9 − 0.8n . Check n = 1: 3.9 − 0.8 = 3.1.",
            "Bài 9.3, ý 3: hệ số của n bằng mức thay đổi, rồi điều chỉnh để khớp số hạng đầu. Ý 5: dãy giảm có hệ số âm (như 30 − 6n). Mark scheme: 1 điểm cho c − 0.8n, hoặc 3.9 + kn với k < 0.",
            "Lesson 9.3, idea 3: the number in front of n is the step, then adjust to fit the first term. Idea 5: a decreasing sequence has a negative coefficient (like 30 − 6n). Mark scheme: 1 mark for c − 0.8n, or 3.9 + kn with k < 0.") },
      ] },
    { id: "Q24", topic: T("Đổ nước từ lăng trụ tam giác sang khay hình hộp", "Pouring water from a triangular prism into a tray"),
      stim: [TXT("Một bình hình lăng trụ (prism) tam giác đứng, mặt cắt (cross-section) là tam giác vuông có hai cạnh góc vuông 17.4 cm và 15 cm; bình cao 28 cm và đầy nước. Toàn bộ nước được đổ sang một khay hình hộp chữ nhật (cuboid) dài 29 cm, rộng 21 cm, và nước vừa đầy khay.",
        "A container is a triangular prism standing up; its cross-section is a right-angled triangle whose two shorter sides are 17.4 cm and 15 cm; it is 28 cm tall and full of water. All the water is poured into a cuboid tray 29 cm long and 21 cm wide, and the water fills the tray exactly."),
        SVG(Q24_SHAPES, "Bình lăng trụ tam giác (góc vuông giữa cạnh 17.4 cm và 15 cm) và khay 29 cm × 21 cm (không đúng tỉ lệ)", "The triangular prism (right angle between the 17.4 cm and 15 cm sides) and the 29 cm × 21 cm tray (not to scale)")],
      items: [
        { id: "a", marks: 4, ask: T("Tìm chiều cao của khay.", "Find the height of the tray."),
          think: [T("Lượng nước không đổi: thể tích lăng trụ = thể tích khay.", "The amount of water does not change: volume of the prism = volume of the tray."),
            T("Thể tích lăng trụ = diện tích mặt cắt tam giác × chiều dài. Đừng quên ½ trong diện tích tam giác.", "Prism volume = triangle cross-section area × length. Do not forget the ½ in the triangle's area."),
            T("Thể tích khay = dài × rộng × cao; chia để tìm chiều cao.", "Tray volume = length × width × height; divide to find the height.")],
          links: [L(15, 3, 2), L(15, 3, 1), L(2, 5, 1)], fields: [num("Chiều cao / Height", 6, 0, "cm")],
          answer: A("Diện tích tam giác = ½ × 17.4 × 15 = 130.5 cm² ; thể tích = 130.5 × 28 = 3654 cm³ ; 29 × 21 = 609 ; chiều cao = 3654 ÷ 609 = 6 cm.",
            "Triangle area = ½ × 17.4 × 15 = 130.5 cm² ; volume = 130.5 × 28 = 3654 cm³ ; 29 × 21 = 609 ; height = 3654 ÷ 609 = 6 cm.",
            "Bài 15.3, ý 3: diện tích đáy tam giác = ½ × đáy × chiều cao. Ý 2: thể tích = diện tích mặt cắt × chiều dài. Bài 2.5, ý 2: giải 609 × h = 3654. Mark scheme: 1 điểm cho 130.5 hoặc 7308 (quên ½) hoặc 29 × 21 × h; 2 điểm cho 3654; 3 điểm cho phương trình đầy đủ.",
            "Lesson 15.3, idea 3: the triangle's area = ½ × base × height. Idea 2: volume = cross-section area × length. Lesson 2.5, idea 2: solve 609 × h = 3654. Mark scheme: 1 mark for 130.5 or 7308 (½ forgotten) or 29 × 21 × h; 2 marks for 3654; 3 marks for the full equation.") },
      ] },
  ] });
})();
