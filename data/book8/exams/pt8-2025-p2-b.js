// 📝 Progression Test Mathematics Stage 8, Paper 2 (UCLES 2025) – questions 14–25 (part "b").
// Questions 1–13 and the paper header live in pt8-2025-p2-a.js. Format: EXAM_GUIDE.md.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const SEQ_PAIRS = ["A, B", "A, C", "A, D", "B, C", "B, D", "C, D"];

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2025-p2"; });
  if (!ex) { ex = { id: "pt8-2025-p2", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 2 (đề thật 2025)", "Progression Test Maths Stage 8 – Paper 2 (real paper, 2025)");
  ex.note = T("Đề thật của Cambridge: 25 câu, 50 điểm, 1 giờ, ĐƯỢC dùng máy tính. Cần dụng cụ hình học (giấy can không bắt buộc).",
    "A real Cambridge paper: 25 questions, 50 marks, 1 hour, calculator ALLOWED. You need geometrical instruments (tracing paper optional).");

  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + ">" + s + "</text>";
  };
  const DASH = " stroke-dasharray='5 4'";

  // Q14: a triangular prism; right-angled triangle 12 cm (base) and 9 cm (height), length a cm
  const Q14_PRISM = SVG0(380, 170) +
    "<path d='M20 140 L120 140 L120 60 Z M120 60 L300 20 L300 100 L120 140'/>" +
    "<path d='M20 140 L200 100 L300 100 M200 100 L300 20'" + DASH + "/>" +
    "<path d='M110 140 v-10 h10 M290 100 v-10 h10'/>" +
    tx(70, 158, "12 cm", "middle") + tx(306, 64, "9 cm", "start") + tx(222, 140, "a cm", "middle") + tx(375, 160, "NOT TO SCALE", "end", 10) + "</svg>";

  // Q18: Venn diagram, three nested rings
  const Q18_VENN = SVG0(400, 235) +
    "<ellipse cx='200' cy='117' rx='192' ry='112'/><ellipse cx='200' cy='145' rx='145' ry='80'/><ellipse cx='200' cy='175' rx='98' ry='45'/>" +
    tx(200, 30, "Rational numbers", "middle", 13) + tx(200, 86, "Integers", "middle", 13) + tx(200, 180, "Natural numbers", "middle", 13) + "</svg>";

  // Q20: triangles A and B on axes (1 unit = 25 px, origin at 200,200)
  const P20 = function (x, y) { return (200 + 25 * x) + "," + (200 - 25 * y); };
  const Q20_TRI = SVG0(310, 260) +
    "<path d='M20 200 H295 M200 245 V15'/><path d='M289 196 L297 200 L289 204 M196 21 L200 13 L204 21'/>" +
    tx(196, 214, "0", "end", 11) + tx(300, 214, "x", "end", 12) + tx(208, 20, "y", "start", 12) +
    "<polygon points='" + [P20(-1, 5), P20(2, 6), P20(-2, 1)].join(" ") + "'/>" +
    "<polygon points='" + [P20(-5, 3), P20(-2, 4), P20(-6, -1)].join(" ") + "'/>" +
    tx(190, 112, "A", "middle", 14) + tx(92, 150, "B", "middle", 14) +
    tx(172, 70, "(−1, 5)", "middle", 11) + tx(258, 44, "(2, 6)", "start", 11) + tx(150, 192, "(−2, 1)", "middle", 11) +
    tx(70, 118, "(−5, 3)", "middle", 11) + tx(146, 92, "(−2, 4)", "middle", 11) + tx(52, 243, "(−6, −1)", "middle", 11) + "</svg>";

  // Q25: a field made of two rectangles and a right-angled triangle (lengths in metres)
  const Q25_FIELD = SVG0(380, 250) +
    "<path d='M40 30 H250 V200 H190 L40 130 Z'/>" + "<path d='M40 130 H190 V200'" + DASH + "/>" +
    "<path d='M40 40 h10 v-10 M240 30 v10 h10 M240 200 v-10 h10 M190 190 h-10 v10 M40 120 h10 v10 M180 130 v10 h10'/>" +
    tx(145, 22, "105 m", "middle") + tx(34, 84, "50 m", "end") + tx(258, 118, "85 m", "start") + tx(220, 218, "30 m", "middle") +
    tx(375, 245, "NOT TO SCALE", "end", 10) + "</svg>";

  ex.parts.push({ id: "b", order: 2, title: T("Câu 14–25", "Questions 14–25"), questions: [
    { id: "Q14", topic: T("Thể tích lăng trụ tam giác", "Volume of a triangular prism"),
      stim: [SVG(Q14_PRISM, "Lăng trụ: mặt cắt là tam giác vuông có hai cạnh góc vuông 12 cm và 9 cm; chiều dài a cm (không đúng tỉ lệ)",
        "A prism: its cross-section is a right-angled triangle with sides 12 cm and 9 cm at the right angle; length a cm (not to scale)"),
        TXT("Thể tích (volume) của lăng trụ là 1269 cm³. Chiều dài của lăng trụ là a cm.", "The volume of the prism is 1269 cm³. The length of the prism is a cm.")],
      items: [
        { id: "a", marks: 2, ask: T("Tính a.", "Calculate the value of a."),
          think: [T("Thể tích lăng trụ = diện tích mặt cắt × chiều dài. Mặt cắt ở đây là hình gì?", "Prism volume = cross-section area × length. What shape is the cross-section here?"),
            T("Diện tích tam giác: đừng quên ½.", "Triangle area: do not forget the ½."),
            T("Biết thể tích và diện tích mặt cắt thì dùng phép tính ngược để tìm chiều dài.", "Knowing the volume and the cross-section area, use the inverse operation to find the length.")],
          links: [L(15, 3, 1), L(15, 3, 2)], fields: [num("a =", 23.5, 0, "cm")],
          answer: A("Diện tích mặt cắt = ½ × 12 × 9 = 54 cm² ; a = 1269 ÷ 54 = 23.5 cm", "Cross-section area = ½ × 12 × 9 = 54 cm² ; a = 1269 ÷ 54 = 23.5 cm",
            "Bài 15.3, ý 2: V = diện tích mặt cắt × chiều dài. Ý 3: mặt cắt tam giác = ½ × đáy × cao. 1 điểm cho 1269 ÷ (½ × 12 × 9).",
            "Lesson 15.3, idea 2: V = cross-section area × length. Idea 3: triangle cross-section = ½ × base × height. 1 mark for 1269 ÷ (½ × 12 × 9).") },
      ] },
    { id: "Q15", topic: T("Từ phân số sang tỉ số ba phần", "From fractions to a three-part ratio"),
      stim: [TXT("Hộp sô-cô-la của Hassan (theo phân số của cả hộp): 1/5 số viên là sô-cô-la sữa, 3/10 là sô-cô-la trắng, phần còn lại là sô-cô-la đen.",
        "Hassan's box of chocolates (as a fraction of the box): 1/5 of them are milk chocolates, 3/10 are white chocolates, the rest are dark chocolates.")],
      items: [
        { id: "a", marks: 3, ask: T("Viết tỉ số (ratio) sữa : trắng : đen ở dạng tối giản.", "Write the ratio milk : white : dark in its simplest form."),
          think: [T("Phân số của phần sô-cô-la đen là bao nhiêu? Cả hộp là 1.", "What fraction are the dark chocolates? The whole box is 1."),
            T("Đưa ba phân số về cùng mẫu số; khi đó tỉ số chính là tỉ số các tử số.", "Put the three fractions over the same denominator; the ratio is then the ratio of the numerators."),
            T("Rút gọn: chia CẢ BA số cho cùng một số lớn nhất có thể.", "Simplify: divide ALL THREE numbers by the largest number you can.")],
          links: [L(12, 3, 2), L(7, 2, 0), L(12, 1, 4)], fields: [txt("sữa : trắng : đen / milk : white : dark", "2:3:5", [])],
          answer: A("Đen = 1 − 1/5 − 3/10 = 1 − 2/10 − 3/10 = 5/10. Vậy sữa : trắng : đen = 2/10 : 3/10 : 5/10 = 2 : 3 : 5",
            "Dark = 1 − 1/5 − 3/10 = 1 − 2/10 − 3/10 = 5/10. So milk : white : dark = 2/10 : 3/10 : 5/10 = 2 : 3 : 5",
            "Bài 7.2, ý 1: quy đồng mẫu số. Bài 12.3, ý 3: biết phân số của toàn thể thì tìm được phần còn lại và tỉ số. Bài 12.1, ý 5: tỉ số ba phần chia cả ba số. Mark scheme: 1 điểm cho phần đen = 1/2; 2 điểm cho tỉ số tương đương chưa tối giản.",
            "Lesson 7.2, idea 1: common denominator. Lesson 12.3, idea 3: from fractions of the whole, find the rest and the ratio. Lesson 12.1, idea 5: a three-part ratio divides all three numbers. Mark scheme: 1 mark for dark = 1/2; 2 marks for an equivalent ratio not yet simplified.") },
      ] },
    { id: "Q16", topic: T("Thu thập dữ liệu và chọn mẫu", "Collecting data and sampling"),
      stim: [TXT("Angelique muốn tìm hiểu món ăn yêu thích của học sinh trường mình.", "Angelique wants to investigate the favourite food of the students in her school.")],
      items: [
        { id: "a", marks: 1, ask: T("Điền vào mỗi câu của Angelique từ phù hợp nhất trong hộp (một từ có thể dùng nhiều lần).", "Complete each of Angelique's sentences with the best word from the box (a word may be used more than once)."),
          stim: [{ type: "table", caption: T("Hộp từ", "Word box"), head: [T("phiếu hỏi", "questionnaires"), T("phỏng vấn", "interviews")], rows: [["…", "…"]] },
            TXT("(1) Dùng … sẽ mất nhiều thời gian vì em phải nói chuyện với từng người. (2) Dùng … thì có thể giải thích câu hỏi khi bạn nào chưa hiểu. (3) Dùng … giúp em thu dữ liệu từ một mẫu lớn cùng một lúc.",
              "(1) Using … will take a long time because I have to talk to every person. (2) Using … lets me explain a question if a student does not understand it. (3) Using … lets me collect data from a large sample at the same time.")],
          think: [T("Cách nào cần em gặp và nói chuyện trực tiếp với từng người?", "Which method needs you to meet and talk to each person yourself?"),
            T("Cách nào phát được cho rất nhiều người cùng lúc để họ tự điền?", "Which method can be handed to many people at once for them to fill in?")],
          links: [L(6, 1, 1), L(6, 1, 4)],
          fields: [mc("Câu 1 / Sentence 1", [T("phiếu hỏi", "questionnaires"), T("phỏng vấn", "interviews")], 1),
            mc("Câu 2 / Sentence 2", [T("phiếu hỏi", "questionnaires"), T("phỏng vấn", "interviews")], 1),
            mc("Câu 3 / Sentence 3", [T("phiếu hỏi", "questionnaires"), T("phỏng vấn", "interviews")], 0)],
          answer: A("(1) phỏng vấn – phải nói với từng người ; (2) phỏng vấn – có mặt để giải thích ; (3) phiếu hỏi – phát cho nhiều người cùng lúc.",
            "(1) interviews – you talk to each person ; (2) interviews – you are there to explain ; (3) questionnaires – handed to many people at once.",
            "Bài 6.1, ý 2: phiếu hỏi tự điền và phỏng vấn trực tiếp là hai cách thu thập khác nhau. Ý 5: nêu lý do chọn cách. Cả ba đúng mới được điểm.",
            "Lesson 6.1, idea 2: self-completed questionnaires and face-to-face interviews are different methods. Idea 5: give a reason for the method. All three must be right for the mark.") },
        { id: "b", marks: 1, ask: T("Trường có 500 nữ và 550 nam. Angelique chọn mẫu 50 nữ và 55 nam. Giải thích vì sao mẫu này hợp lý.",
          "The school has 500 girls and 550 boys. Angelique decides to sample 50 girls and 55 boys. Explain why this is an appropriate sample."),
          think: [T("50 là bao nhiêu phần của 500? 55 là bao nhiêu phần của 550?", "What fraction of 500 is 50? What fraction of 550 is 55?"),
            T("Nhóm nào đông hơn trong trường thì trong mẫu cũng nên thế nào?", "If one group is bigger in the school, what should be true in the sample?")],
          links: [L(6, 2, 2)],
          scheme: [P("Mỗi nhóm được chọn cùng một tỉ lệ (10%) – nam đông hơn trong trường nên mẫu cũng có nhiều nam hơn",
            "The same proportion (10%) of each group is chosen – there are more boys in the school, so more boys in the sample",
            ["10%", "10 %", "proportion", "tỉ lệ", "same fraction", "1/10", "more boys", "nhiều nam", "đông hơn", "represent", "đại diện"])],
          answer: A("50/500 = 55/550 = 10%: Angelique chọn cùng một tỉ lệ (10%) ở mỗi giới. Trường có nhiều nam hơn nên mẫu cũng có nhiều nam hơn – mẫu đại diện cho trường.",
            "50/500 = 55/550 = 10%: she samples the same proportion (10%) of each gender. There are more boys in the school, so there are more boys in the sample – it represents the school.",
            "Bài 6.2, ý 3: có nhiều nhóm thì chọn số người mỗi nhóm theo tỉ lệ của nhóm đó trong tổng thể.",
            "Lesson 6.2, idea 3: with different groups, choose from each group in proportion to its size in the population.") },
        { id: "c", marks: 1, ask: T("Angelique định chọn 50 bạn nữ đầu tiên đi vào cổng trường. Nêu MỘT ưu điểm của cách chọn này.",
          "Angelique plans to pick the first 50 girls she sees coming into school. Write down ONE advantage of this method."),
          think: [T("Cách này cần chuẩn bị nhiều không? Mất bao lâu?", "Does this method need much preparation? How long does it take?"),
            T("Những bạn được chọn có chắc đang có mặt ở trường không?", "Are the girls picked sure to be in school that day?")],
          links: [L(6, 2, 1), L(6, 2, 3)],
          scheme: [P("Một ưu điểm hợp lý: nhanh / tiện / dễ làm, hoặc mọi bạn được chọn đều đang có mặt ở trường",
            "A sensible advantage: quick / convenient / easy, or every girl picked is certainly in school",
            ["quick", "nhanh", "convenient", "tiện", "easy", "dễ", "fast", "có mặt", "in school", "absent", "vắng"])],
          answer: A("Cách này nhanh và tiện: chỉ cần đứng ở cổng một buổi sáng, và các bạn được chọn chắc chắn có mặt ở trường (không ai vắng).",
            "It is quick and convenient: she just stands at the gate one morning, and every girl picked is certainly in school (nobody is absent).",
            "Bài 6.2, ý 2: '50 người đầu tiên' không phải mẫu ngẫu nhiên nên dễ thiên lệch – nhưng ưu điểm của nó là nhanh, ít công sức (ý 4: mẫu lớn tốn thời gian và công sức).",
            "Lesson 6.2, idea 2: 'the first 50' is not a random sample and may be biased – but its advantage is speed and little effort (idea 4: samples cost time and effort).") },
      ] },
    { id: "Q17", topic: T("Quy luật nối tiếp của các dãy", "Term-to-term rules of related sequences"),
      stim: [TXT("Dãy A: 2, 5, 8, 11, … Nhân đôi mỗi số hạng của A được dãy B. Cộng 2 vào mỗi số hạng của B được dãy C. Chia mỗi số hạng của C cho 3 được dãy D.",
        "Sequence A: 2, 5, 8, 11, … Double each term of A to make sequence B. Add 2 to each term of B to make sequence C. Divide each term of C by 3 to make sequence D.")],
      items: [
        { id: "a", marks: 2, ask: T("Viết quy luật nối tiếp (term-to-term rule) của dãy D, và cho biết hai dãy nào có cùng quy luật nối tiếp.",
          "Give the term-to-term rule of sequence D, and say which two sequences have the same term-to-term rule."),
          think: [T("Viết ra bốn số hạng đầu của B, rồi của C, rồi của D.", "Write out the first four terms of B, then C, then D."),
            T("Mỗi dãy tăng bao nhiêu mỗi bước? So sánh các mức tăng.", "How much does each sequence go up by each step? Compare the steps.")],
          links: [L(9, 1, 0), L(9, 1, 1), L(9, 1, 2)],
          fields: [mc("Quy luật của D / Rule of D", ["+ 1", "+ 2", "+ 3", "+ 6", "× 2", "÷ 3"], 1), mc("Cùng quy luật / Same rule", SEQ_PAIRS, 3)],
          answer: A("B: 4, 10, 16, 22 (+6) ; C: 6, 12, 18, 24 (+6) ; D: 2, 4, 6, 8 nên quy luật của D là cộng 2 ; B và C cùng quy luật cộng 6.",
            "B: 4, 10, 16, 22 (+6) ; C: 6, 12, 18, 24 (+6) ; D: 2, 4, 6, 8 so the rule for D is add 2 ; B and C share the rule add 6.",
            "Bài 9.1, ý 1–3: quy luật nối tiếp cho biết cách đi từ số hạng này sang số hạng sau; biết số hạng đầu thì tính lần lượt. Cộng một hằng số không đổi mức tăng, nên B và C cùng tăng 6. Mỗi câu đúng 1 điểm.",
            "Lesson 9.1, ideas 1–3: a term-to-term rule says how to get from one term to the next; work the terms out one by one. Adding a constant does not change the step, so B and C both go up by 6. 1 mark for each sentence.") },
      ] },
    { id: "Q18", topic: T("Biểu đồ Venn các tập số", "A Venn diagram of number sets"),
      stim: [SVG(Q18_VENN, "Ba vòng lồng nhau: số hữu tỉ (ngoài cùng) chứa số nguyên, số nguyên chứa số tự nhiên (trong cùng)",
        "Three nested rings: rational numbers (outer) contain integers, which contain natural numbers (inner)"),
        TXT("Các số cần xếp: −5 ; 0.15 ; 6 ; 153.2 ; 2/3 ; −1", "Numbers to place: −5 ; 0.15 ; 6 ; 153.2 ; 2/3 ; −1")],
      items: [
        { id: "a", marks: 2, ask: T("Mỗi số nằm ở vùng nào của biểu đồ? Chọn vùng NHỎ nhất chứa số đó.", "Where does each number go on the diagram? Choose the SMALLEST region that holds it."),
          think: [T("Số tự nhiên: 0, 1, 2, 3, … Số nguyên (integer): thêm cả số âm. Số hữu tỉ (rational number): viết được dạng phân số.", "Natural numbers: 0, 1, 2, 3, … Integers: the negative whole numbers too. Rational numbers: can be written as a fraction."),
            T("Số thập phân hữu hạn như 0.15 có viết được thành phân số không? Mẫu số là bao nhiêu?", "Can a terminating decimal like 0.15 be written as a fraction? Over what?")],
          links: [L(1, 3, 4), L(7, 1, 0)],
          fields: [
            mc("−5", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 1),
            mc("0.15", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 2),
            mc("6", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 0),
            mc("153.2", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 2),
            mc("2/3", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 2),
            mc("−1", [T("Số tự nhiên", "Natural numbers"), T("Số nguyên (ngoài vòng tự nhiên)", "Integers (outside natural)"), T("Số hữu tỉ (ngoài vòng số nguyên)", "Rational (outside integers)")], 1)],
          answer: A("Vòng trong cùng (tự nhiên): 6. Vòng số nguyên, ngoài vòng tự nhiên: −5 và −1. Vòng số hữu tỉ, ngoài vòng số nguyên: 0.15 = 15/100, 153.2 = 1532/10 và 2/3.",
            "Inner ring (natural): 6. Integer ring, outside the natural ring: −5 and −1. Rational ring, outside the integers: 0.15 = 15/100, 153.2 = 1532/10 and 2/3.",
            "Bài 1.3, ý 5: số tự nhiên 0, 1, 2, …; số nguyên có thêm số âm; số hữu tỉ viết được dạng phân số. Bài 7.1, ý 1: phân số ↔ số thập phân. Mark scheme: 4 hoặc 5 số đúng được 1 điểm.",
            "Lesson 1.3, idea 5: natural numbers 0, 1, 2, …; integers add the negatives; rationals can be written as fractions. Lesson 7.1, idea 1: fractions ↔ decimals. Mark scheme: 4 or 5 correct earn 1 mark.") },
      ] },
    { id: "Q19", topic: T("Thay số âm vào biểu thức", "Substituting a negative number"), items: [
      { id: "a", marks: 1, ask: T("Thay số x = −2 vào 10x² và tính giá trị.", "Substitute x = −2 into 10x² and find its value."),
        think: [T("Theo thứ tự phép tính: lũy thừa làm trước phép nhân. Chỉ x được bình phương, không phải 10x.", "Order of operations: the power comes before the multiplication. Only x is squared, not 10x."),
          T("Bình phương một số âm cho số dương hay âm?", "Does squaring a negative number give a positive or a negative?")],
        links: [L(2, 2, 0), L(2, 2, 1)], fields: [num("10x² =", 40)],
        answer: A("(−2)² = 4 ; 10 × 4 = 40", "(−2)² = 4 ; 10 × 4 = 40",
          "Bài 2.2, ý 1: thay số rồi tính theo thứ tự phép tính. Ý 2: (−3)² = 9 – bình phương số âm cho số dương. Không phải (10 × −2)² = 400.",
          "Lesson 2.2, idea 1: substitute, then follow the order of operations. Idea 2: (−3)² = 9 – a negative squared is positive. It is not (10 × −2)² = 400.") },
    ] },
    { id: "Q20", topic: T("Vectơ tịnh tiến", "The vector of a translation"),
      stim: [SVG(Q20_TRI, "Tam giác A: (−1, 5), (2, 6), (−2, 1). Tam giác B: (−5, 3), (−2, 4), (−6, −1)", "Triangle A: (−1, 5), (2, 6), (−2, 1). Triangle B: (−5, 3), (−2, 4), (−6, −1)")],
      items: [
        { id: "a", marks: 1, ask: T("Tìm vectơ cột tịnh tiến tam giác A thành tam giác B (từ A sang B). Gõ hai số theo thứ tự (ngang, dọc), số âm có dấu trừ.",
          "Find the column vector that translates triangle A onto triangle B (from A to B). Type the two numbers as (across, up-down), negatives with a minus sign."),
          think: [T("Ghép mỗi đỉnh (vertex) của A với đỉnh tương ứng của B – cùng vị trí trong hình.", "Pair each vertex of A with the matching vertex of B – the one in the same place in the shape."),
            T("Vectơ = tọa độ điểm mới − tọa độ điểm cũ, tính riêng x và y. Đi sang trái hay xuống thì số âm.", "Vector = new coordinates − old coordinates, x and y separately. Moving left or down gives a negative.")],
          links: [L(14, 3, 2), L(14, 3, 3)], fields: [txt("Vectơ (ngang, dọc) / vector (across, up-down)", "(-4,-2)", ["-4,-2"])],
          answer: A("−4, −2 là hai số của vectơ (số trên −4, số dưới −2). (−1, 5) → (−5, 3): x: −5 − (−1) = −4 ; y: 3 − 5 = −2. Kiểm tra với (2, 6) → (−2, 4): sang trái 4, xuống 2.",
            "−4, −2 are the two numbers of the vector (top −4, bottom −2). (−1, 5) → (−5, 3): x: −5 − (−1) = −4 ; y: 3 − 5 = −2. Check with (2, 6) → (−2, 4): 4 left, 2 down.",
            "Bài 14.3, ý 3: số trên là dịch ngang (âm: sang trái), số dưới là dịch dọc (âm: xuống). Ý 4: (x, y) + (a, b) = (x + a, y + b).",
            "Lesson 14.3, idea 3: the top number is across (negative: left), the bottom is up/down (negative: down). Idea 4: (x, y) + (a, b) = (x + a, y + b).") },
      ] },
    { id: "Q21", topic: T("ƯCLN và BCNN từ thừa số nguyên tố", "HCF and LCM from prime factors"),
      stim: [TXT("Hai số được viết dưới dạng tích các thừa số nguyên tố: 2⁵ × 3 × 5² × 7 và 2³ × 3² × 5³. Gọi h là ước chung lớn nhất và l là bội chung nhỏ nhất của hai số.",
        "Two numbers written as products of prime factors: 2⁵ × 3 × 5² × 7 and 2³ × 3² × 5³. h is the highest common factor and l is the lowest common multiple of the two numbers.")],
      items: [
        { id: "a", marks: 3, ask: T("Tìm h và l (dùng máy tính để nhân).", "Find the value of h and the value of l (use a calculator to multiply)."),
          think: [T("ƯCLN: chỉ lấy thừa số nguyên tố có ở CẢ HAI số, mỗi cái với số mũ NHỎ hơn.", "HCF: take only the primes in BOTH numbers, each with the SMALLER power."),
            T("BCNN: lấy MỌI thừa số nguyên tố xuất hiện, mỗi cái với số mũ LỚN hơn – kể cả số 7.", "LCM: take EVERY prime that appears, each with the BIGGER power – the 7 too."),
            T("Kiểm tra: h phải chia hết cả hai số, và l phải chia hết cho cả hai số.", "Check: h must divide both numbers, and both numbers must divide l.")],
          links: [L(1, 1, 3), L(1, 1, 2)], fields: [num("h =", 600), num("l =", 252000)],
          answer: A("h = 2³ × 3 × 5² = 8 × 3 × 25 = 600 ; l = 2⁵ × 3² × 5³ × 7 = 32 × 9 × 125 × 7 = 252000 (252 000).",
            "h = 2³ × 3 × 5² = 8 × 3 × 25 = 600 ; l = 2⁵ × 3² × 5³ × 7 = 32 × 9 × 125 × 7 = 252000 (252 000).",
            "Bài 1.1, ý 4: ƯCLN lấy thừa số chung với số mũ nhỏ nhất; BCNN lấy mọi thừa số với số mũ lớn nhất. Mark scheme: viết đúng dạng lũy thừa của h và l được 2 điểm; đổi chỗ h và l chỉ được 1 điểm.",
            "Lesson 1.1, idea 4: HCF uses the common primes with the smallest powers; LCM uses every prime with the biggest powers. Mark scheme: correct index forms of h and l earn 2 marks; h and l swapped earns 1.") },
      ] },
    { id: "Q22", topic: T("Biểu đồ thân và lá – thời gian chạy", "Stem-and-leaf diagram – race times"),
      stim: [TXT("Mỗi người lớn ở nhóm A và nhóm B chạy một cuộc đua; thời gian (giây) được ghi lại. Biểu đồ thân và lá cho kết quả của nhóm A.",
        "Each adult in group A and group B runs a race and the time in seconds is recorded. The stem-and-leaf diagram shows group A's results."),
        { type: "table", caption: T("Nhóm A – khóa: 9 | 3 nghĩa là 93 giây", "Group A – key: 9 | 3 stands for 93 seconds"), head: [T("Thân", "Stem"), T("Lá", "Leaves")],
          rows: [["6", "2  4  6"], ["7", "0  2  2  7  9"], ["8", "1  1  1  7"], ["9", "3  4  8"]], rowHead: true }],
      items: [
        { id: "a", marks: 1, ask: T("Thời gian NHANH nhất của nhóm A là bao nhiêu giây?", "What is the FASTEST time in group A, in seconds?"),
          think: [T("Chạy nhanh nhất là thời gian lớn nhất hay nhỏ nhất?", "Is the fastest runner the biggest time or the smallest?"),
            T("Đọc bằng khóa: ghép thân với lá.", "Read it with the key: join the stem and the leaf.")],
          links: [L(16, 3, 0)], fields: [num("giây / seconds", 62, 0, "s")],
          answer: A("Nhanh nhất = thời gian nhỏ nhất: thân 6, lá 2 → 62 giây", "Fastest = the smallest time: stem 6, leaf 2 → 62 seconds",
            "Bài 16.3, ý 1: thân là chữ số hàng chục, lá là hàng đơn vị, đọc theo khóa. Thời gian nhỏ = chạy nhanh.",
            "Lesson 16.3, idea 1: the stem is the tens digit, the leaf the units, read with the key. A small time = a fast run.") },
        { id: "b", marks: 1, ask: T("Có bao nhiêu người ở nhóm A chạy LÂU hơn 80 giây?", "How many adults in group A took LONGER than 80 seconds?"),
          think: [T("'Lâu hơn 80 giây' bắt đầu từ hàng thân nào?", "Which stem row does 'longer than 80 seconds' start in?"),
            T("Đếm các lá ở những hàng đó (lá trùng nhau vẫn đếm riêng).", "Count the leaves in those rows (repeated leaves still count separately).")],
          links: [L(16, 3, 2)], fields: [num("Số người / Adults", 7)],
          answer: A("Hàng 8: 81, 81, 81, 87 (4 người) ; hàng 9: 93, 94, 98 (3 người) ; tổng 7 người", "Row 8: 81, 81, 81, 87 (4 adults) ; row 9: 93, 94, 98 (3 adults) ; total 7 adults",
            "Bài 16.3, ý 3: biểu đồ giữ mọi giá trị nên đếm được số giá trị thỏa điều kiện.", "Lesson 16.3, idea 3: the diagram keeps every value, so you can count the values that fit a condition.") },
        { id: "c", marks: 1, ask: T("Khoảng biến thiên (range) cho thấy nhóm A có thời gian ĐỀU hơn nhóm B. Giá trị nào có thể là khoảng biến thiên của nhóm B?",
          "The ranges show that group A has more consistent times than group B. Which value could be the range for group B?"),
          think: [T("Tính khoảng biến thiên của nhóm A trước: lớn nhất − nhỏ nhất.", "First work out group A's range: largest − smallest."),
            T("Đều hơn nghĩa là khoảng biến thiên lớn hơn hay nhỏ hơn? Vậy nhóm B phải thế nào so với A?", "Is 'more consistent' a bigger or a smaller range? So what must group B's be compared with A's?")],
          links: [L(16, 6, 0), L(16, 6, 2)], fields: [mc("Khoảng biến thiên B / Range B", ["30", "32", "34", "36", "38"], 4)],
          answer: A("Khoảng biến thiên A = 98 − 62 = 36 giây. A đều hơn nên B có khoảng biến thiên LỚN hơn 36: chỉ có 38.",
            "Range of A = 98 − 62 = 36 seconds. A is more consistent, so B has a range BIGGER than 36: only 38 works.",
            "Bài 16.6, ý 1: khoảng biến thiên = lớn nhất − nhỏ nhất. Ý 3: khoảng biến thiên nhỏ hơn thì dữ liệu đều hơn.",
            "Lesson 16.6, idea 1: range = largest − smallest. Idea 3: a smaller range means more consistent data.") },
        { id: "d", marks: 2, ask: T("Trung vị (median) của nhóm B là 82 giây. Viết một câu so sánh nhóm A với nhóm B, có dùng số liệu.",
          "The median time for group B is 82 seconds. Write a comparison between group A and group B, using data to support it."),
          think: [T("Nhóm A có bao nhiêu giá trị? Giá trị ở giữa là giá trị thứ mấy?", "How many values does group A have? Which position is the middle one?"),
            T("Trung vị nhỏ hơn ở cuộc chạy nghĩa là nhanh hơn hay chậm hơn? Nói rõ trong bối cảnh cuộc đua.", "In a race, does a smaller median mean faster or slower? Say it in the context of the race.")],
          links: [L(16, 3, 3), L(16, 6, 2)],
          scheme: [P("Tìm đúng trung vị của nhóm A là 79 giây", "Finds group A's median correctly as 79 seconds", ["79"]),
            P("So sánh có bối cảnh: trung vị A (79) < B (82) nên nhóm A chạy nhanh hơn (tính trung bình)",
              "A comparison in context: A's median (79) < B's (82), so group A was faster on average",
              ["faster", "nhanh hơn", "quicker", "slower", "chậm hơn", "on average", "trung bình", "lower", "thấp hơn", "nhỏ hơn"])],
          answer: A("Nhóm A có 15 giá trị, trung vị là giá trị thứ 8 = 79 giây. Vì 79 < 82 nên nhóm A chạy nhanh hơn nhóm B (tính trung bình).",
            "Group A has 15 values; the median is the 8th value = 79 seconds. Since 79 < 82, group A was faster than group B on average.",
            "Bài 16.3, ý 4: trung vị là giá trị ở giữa (thứ (15 + 1) ÷ 2 = 8). Bài 16.6, ý 3: dùng trung bình/trung vị để nói bên nào cao hơn. Mark scheme: chỉ nói 'trung vị A thấp hơn' mà không nói 'nhanh hơn' là chưa đủ.",
            "Lesson 16.3, idea 4: the median is the middle value (the (15 + 1) ÷ 2 = 8th). Lesson 16.6, idea 3: use an average to say which is higher. Mark scheme: 'A's median is lower' without 'faster' is not enough.") },
      ] },
    { id: "Q23", topic: T("Số hạng tổng quát của dãy giảm", "The nth term of a decreasing sequence"),
      stim: [TXT("Bốn số hạng đầu của một dãy tuyến tính (cộng đều): 3.4 ; 2.8 ; 2.2 ; 1.6", "The first four terms of a linear sequence: 3.4 ; 2.8 ; 2.2 ; 1.6")],
      items: [
        { id: "a", marks: 2, ask: T("Tìm số hạng tổng quát (nth term) của dãy.", "Find the nth term of this sequence."),
          think: [T("Mỗi bước dãy thay đổi bao nhiêu? Tăng hay giảm?", "How much does the sequence change each step? Up or down?"),
            T("Hệ số của n bằng mức thay đổi đó (kể cả dấu). Rồi cộng thêm bao nhiêu để số hạng thứ nhất ra 3.4?", "The number in front of n equals that change (sign included). Then what must you add so the first term is 3.4?"),
            T("Kiểm tra với n = 2 và n = 4.", "Check with n = 2 and n = 4.")],
          links: [L(9, 3, 2), L(9, 3, 4)], fields: [txt("Số hạng thứ n / nth term", "4-0.6n", ["-0.6n+4", "4-0.6×n", "4-3n/5"])],
          answer: A("Mỗi bước giảm 0.6 → hệ số −0.6n ; n = 1: −0.6 + 4 = 3.4 nên số hạng tổng quát là 4 − 0.6n (kiểm tra n = 4: 4 − 2.4 = 1.6).",
            "It goes down 0.6 each step → −0.6n ; n = 1: −0.6 + 4 = 3.4, so the nth term is 4 − 0.6n (check n = 4: 4 − 2.4 = 1.6).",
            "Bài 9.3, ý 3: hệ số của n bằng mức tăng, rồi chỉnh cho khớp số hạng đầu. Ý 5: dãy giảm có hệ số âm. Mark scheme: 1 điểm cho −0.6n hoặc dạng 4 + kn với k < 0.",
            "Lesson 9.3, idea 3: the n-coefficient is the step, then adjust to fit the first term. Idea 5: a decreasing sequence has a negative coefficient. Mark scheme: 1 mark for −0.6n or for 4 + kn with k < 0.") },
      ] },
    { id: "Q24", topic: T("Bánh xe quay bao nhiêu vòng?", "How many turns does the wheel make?"),
      stim: [TXT("Bánh xe ô tô có bán kính 22.5 cm. Xe đi được 1.1 km.", "A car wheel has a radius of 22.5 cm. The car travels 1.1 km.")],
      items: [
        { id: "a", marks: 3, ask: T("Bánh xe quay bao nhiêu vòng khi xe đi 1.1 km? Làm tròn đến số nguyên gần nhất.", "How many times does the wheel turn while the car travels 1.1 km? Give your answer to the nearest whole number."),
          think: [T("Mỗi vòng quay, xe đi được một quãng bằng chu vi bánh xe (chu vi đường tròn).", "In one turn the car moves the length of the wheel's circumference."),
            T("Đổi hai độ dài về CÙNG một đơn vị trước khi chia (1 km = 100 000 cm).", "Put both lengths in the SAME unit before dividing (1 km = 100 000 cm)."),
            T("Dùng nút π của máy tính, chỉ làm tròn ở bước cuối.", "Use the calculator's π key and round only at the very end.")],
          links: [L(8, 2, 1), L(8, 2, 2)], fields: [num("Số vòng / Turns", 778)],
          answer: A("C = 2 × π × 22.5 = 45π ≈ 141.37 cm ; 1.1 km = 110 000 cm ; 110 000 ÷ 141.37 ≈ 778.09 → 778 vòng",
            "C = 2 × π × 22.5 = 45π ≈ 141.37 cm ; 1.1 km = 110 000 cm ; 110 000 ÷ 141.37 ≈ 778.09 → 778 turns",
            "Bài 8.2, ý 2: C = 2πr. Ý 3: dùng nút π cho chính xác. Mark scheme: 2 điểm nếu có chu vi 141 đến 141.43 hoặc đáp số 777–780 khác 778.",
            "Lesson 8.2, idea 2: C = 2πr. Idea 3: use the π key for accuracy. Mark scheme: 2 marks for a circumference of 141 to 141.43 or an answer of 777–780 other than 778.") },
      ] },
    { id: "Q25", topic: T("Hạt giống cỏ cho cánh đồng", "Grass seed for a field"),
      stim: [SVG(Q25_FIELD, "Cánh đồng: cạnh trên 105 m, cạnh trái 50 m, cạnh phải 85 m, cạnh dưới 30 m; đường nét đứt chia thành hai hình chữ nhật và một tam giác vuông (không đúng tỉ lệ)",
        "The field: top 105 m, left side 50 m, right side 85 m, bottom 30 m; dashed lines split it into two rectangles and a right-angled triangle (not to scale)"),
        TXT("Mia muốn gieo hạt cỏ khắp cánh đồng. Hạt bán theo bao 25 kg. 5 kg hạt phủ được 115 m². Mia nghĩ cô cần mua 13 bao.",
          "Mia wants to cover the field with grass seed. Seed is sold in 25 kg bags. 5 kg of seed covers 115 m². Mia thinks she needs to buy 13 bags.")],
      items: [
        { id: "a", marks: 4, ask: T("Chứng tỏ rằng Mia KHÔNG đúng (tính diện tích rồi số bao cần mua).", "Show that Mia is NOT correct (work out the area, then the number of bags)."),
          think: [T("Tìm các cạnh còn thiếu của hình chữ nhật nhỏ và của tam giác: 85 − 50 = ? và 105 − 30 = ?", "Find the missing lengths of the small rectangle and the triangle: 85 − 50 = ? and 105 − 30 = ?"),
            T("Cộng diện tích ba phần (tam giác: ½ × đáy × cao).", "Add the areas of the three parts (triangle: ½ × base × height)."),
            T("Một bao 25 kg phủ được bao nhiêu m²? Số bao phải là số nguyên – làm tròn lên hay xuống?", "How many m² does one 25 kg bag cover? The number of bags must be whole – round up or down?")],
          links: [L(15, 3, 2), L(15, 2, 2)],
          scheme: [P("Diện tích một phần đúng: hình chữ nhật trên 105 × 50 = 5250 m², hình chữ nhật dưới 30 × 35 = 1050 m², hoặc tam giác ½ × 75 × 35 = 1312.5 m²",
            "One part's area correct: top rectangle 105 × 50 = 5250 m², bottom rectangle 30 × 35 = 1050 m², or triangle ½ × 75 × 35 = 1312.5 m²",
            ["5250", "1050", "1312.5", "1312,5", "6300", "35", "75"]),
            P("Tổng diện tích 7612.5 m²", "Total area 7612.5 m²", ["7612.5", "7612,5"]),
            P("Số bao: một bao phủ 575 m², 7612.5 ÷ 575 ≈ 13.2 bao (hoặc 13 bao chỉ phủ 7475 m²)", "Bags: one bag covers 575 m², 7612.5 ÷ 575 ≈ 13.2 bags (or 13 bags cover only 7475 m²)",
              ["575", "13.2", "13,2", "7475", "331", "330.9"]),
            P("Kết luận: cần 14 bao, 13 bao không đủ nên Mia sai", "Conclusion: 14 bags are needed, 13 are not enough, so Mia is wrong",
              ["14", "not enough", "không đủ", "wrong", "sai", "incorrect"])],
          answer: A("Diện tích = 105 × 50 + 30 × 35 + ½ × 75 × 35 = 5250 + 1050 + 1312.5 = 7612.5 m². Một bao 25 kg phủ 25 ÷ 5 × 115 = 575 m². 7612.5 ÷ 575 ≈ 13.24 bao → cần 14 bao. (13 bao chỉ phủ 13 × 575 = 7475 m² < 7612.5 m².) Vậy Mia sai.",
            "Area = 105 × 50 + 30 × 35 + ½ × 75 × 35 = 5250 + 1050 + 1312.5 = 7612.5 m². One 25 kg bag covers 25 ÷ 5 × 115 = 575 m². 7612.5 ÷ 575 ≈ 13.24 bags → 14 bags are needed. (13 bags cover only 13 × 575 = 7475 m² < 7612.5 m².) So Mia is wrong.",
            "Bài 15.3, ý 3: diện tích tam giác = ½ × đáy × cao. Bài 15.2, ý 3: phần dưới cũng là hình thang ½ × (30 + 105) × 35 = 2362.5 m². Số bao phải làm tròn LÊN vì thiếu hạt thì không phủ hết.",
            "Lesson 15.3, idea 3: triangle area = ½ × base × height. Lesson 15.2, idea 3: the lower part is also a trapezium ½ × (30 + 105) × 35 = 2362.5 m². Bags must be rounded UP, since too little seed will not cover the field.") },
      ] },
  ] });
})();
