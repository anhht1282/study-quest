// 📝 Cambridge Lower Secondary Progression Test, Mathematics Stage 8, Paper 1 (UCLES 2022, 3142_01) – questions 15–28
// (part "b"). Questions 1–14 and the paper header live in pt8-2022-p1-a.js. Key terms: glossary-pt8-2022-p1.js.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "pt8-2022-p1"; });
  if (!ex) { ex = { id: "pt8-2022-p1", book: "8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test Toán Stage 8 – Paper 1 (đề thật 2022)", "Progression Test Maths Stage 8 – Paper 1 (real paper, 2022)");
  ex.note = T("Đề thật của Cambridge: 28 câu, 50 điểm, 1 giờ, không dùng máy tính. Cần thước kẻ, thước đo góc, compa (giấy can nếu muốn).",
    "A real Cambridge paper: 28 questions, 50 marks, 1 hour, no calculator. You need geometrical instruments (tracing paper optional).");

  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, italic) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (italic ? " font-style='italic'" : "") + ">" + s + "</text>";
  };
  const NTS = function (x, y) { return tx(x, y, "NOT TO", "end", 11) + tx(x, y + 15, "SCALE", "end", 11); };
  const r1 = function (v) { return Math.round(v * 10) / 10; };

  // Q17: right-angled triangle R(0,0), S(300,0), T(0,202.4) (angles 34° at S, 56° at T), cut along P–Q–R with
  // P(90.8,141.1) on the hypotenuse and Q(137,61) inside (angle TPQ = 154°, PQR = 84°, QRS = 24°: checked with node).
  // Shaded piece T-P-Q-R, white piece P-S-R-Q.
  const Q17_PIECES = (function () {
    const k = 0.75;
    const pt = { T: [0, 202.4], P: [90.8, 141.1], Q: [137, 61], R: [0, 0], S: [300, 0] };
    const place = function (dx, dy) { return function (n) { return [r1(dx + k * pt[n][0]), r1(dy - k * pt[n][1])]; }; };
    const unit = function (a, b) { const x = b[0] - a[0], y = b[1] - a[1], d = Math.hypot(x, y); return [x / d, y / d]; };
    const mod = function (a) { const t = 2 * Math.PI; return ((a % t) + t) % t; };
    // arc + label inside the angle at V between neighbours U and W (reflex: the big side)
    const angle = function (V, U, W, label, rad, dist, reflex) {
      const u = unit(V, U), w = unit(V, W);
      let m = [u[0] + w[0], u[1] + w[1]];
      const dm = Math.hypot(m[0], m[1]);
      m = [m[0] / dm * (reflex ? -1 : 1), m[1] / dm * (reflex ? -1 : 1)];
      const au = Math.atan2(u[1], u[0]), aw = Math.atan2(w[1], w[0]), am = Math.atan2(m[1], m[0]);
      const toW = mod(aw - au), toM = mod(am - au);
      const sweep = toM < toW ? 1 : 0, span = sweep ? toW : 2 * Math.PI - toW;
      const s = [r1(V[0] + rad * u[0]), r1(V[1] + rad * u[1])], e = [r1(V[0] + rad * w[0]), r1(V[1] + rad * w[1])];
      return "<path stroke-width='1' d='M" + s[0] + " " + s[1] + " A" + rad + " " + rad + " 0 " + (span > Math.PI ? 1 : 0) + " " + sweep + " " + e[0] + " " + e[1] + "'/>" +
        tx(r1(V[0] + dist * m[0]), r1(V[1] + dist * m[1]) + 4, label, "middle", 12, label.length === 1);
    };
    const a = place(22, 182), b = place(72, 214);
    const shaded = ["T", "P", "Q", "R"].map(a), white = ["P", "S", "R", "Q"].map(b);
    let s = SVG0(330, 225);
    s += "<polygon fill='currentColor' fill-opacity='0.18' points='" + shaded.map(function (p) { return p.join(","); }).join(" ") + "'/>";
    s += "<polygon points='" + white.map(function (p) { return p.join(","); }).join(" ") + "'/>";
    s += angle(a("T"), a("R"), a("P"), "p", 14, 26) + angle(a("P"), a("T"), a("Q"), "154°", 12, 26) +
      angle(a("Q"), a("P"), a("R"), "84°", 12, 26) + angle(a("R"), a("Q"), a("T"), "q", 14, 24);
    s += angle(b("P"), b("Q"), b("S"), "r", 16, 34) + angle(b("S"), b("R"), b("P"), "t", 22, 40) +
      angle(b("R"), b("S"), b("Q"), "24°", 26, 46) + angle(b("Q"), b("R"), b("P"), "s", 14, 26, true);
    return s + NTS(322, 30) + "</svg>";
  })();

  // the same triangle in one piece (scale 0.55): R(40,120), S(205,120), T(40,8.7), P(89.9,42.4), Q(115.4,86.4)
  const Q17_WHOLE = SVG0(330, 130) + "<polygon points='40,120 205,120 40,8.7'/>" +
    "<polygon fill='currentColor' fill-opacity='0.18' points='40,8.7 89.9,42.4 115.4,86.4 40,120'/><path d='M40 110 H50 V120'/>" + NTS(322, 30) + "</svg>";

  const Q18_CARDS = (function () {
    let s = SVG0(330, 70);
    [1, 2, 3, 4, 5].forEach(function (d, i) {
      s += "<rect x='" + (42 + i * 52) + "' y='10' width='40' height='48' rx='8'/>" + tx(62 + i * 52, 42, String(d), "middle", 20);
    });
    return s + "</svg>";
  })();

  // Q25: Mia's infographic – hexagons of different sizes with a 3D edge, joined to a centre disc
  const Q25_INFO = (function () {
    const hex = function (cx, cy, R) {
      const pts = function (ox, oy) {
        const out = [];
        for (let i = 0; i < 6; i++) { const t = Math.PI / 3 * i; out.push(r1(cx + ox + R * Math.cos(t)) + "," + r1(cy + oy + R * Math.sin(t))); }
        return out.join(" ");
      };
      return "<polygon fill='currentColor' fill-opacity='0.22' stroke-width='1' points='" + pts(-0.2 * R, 0.12 * R) + "'/><polygon fill='currentColor' fill-opacity='0.04' points='" + pts(0, 0) + "'/>";
    };
    const box = [[85, 62, 56, "Science fiction", "10%"], [262, 62, 34, "Comedy", "42%"], [80, 192, 36, "Action", "13%"], [255, 190, 54, "Crime", "35%"]];
    let s = SVG0(340, 255);
    box.forEach(function (b) {   // dotted link from the edge of the centre disc to the edge of the hexagon
      const dx = 170 - b[0], dy = 128 - b[1], d = Math.hypot(dx, dy);
      s += "<path stroke-dasharray='2 3' d='M" + r1(170 - dx / d * 38) + " " + r1(128 - dy / d * 34) + " L" + r1(b[0] + dx / d * b[2]) + " " + r1(b[1] + dy / d * b[2]) + "'/>";
    });
    s += "<ellipse cx='170' cy='128' rx='40' ry='34' fill='currentColor' fill-opacity='0.08'/>" + tx(170, 125, "Favourite", "middle", 11) + tx(170, 139, "films", "middle", 11);
    box.forEach(function (b) { s += hex(b[0], b[1], b[2]) + tx(b[0], b[1] - 2, b[3], "middle", b[2] > 45 ? 12 : 10) + tx(b[0], b[1] + 13, b[4], "middle", 12); });
    return s + "</svg>";
  })();

  const Q28_TRI = SVG0(330, 175) + "<polygon points='140,10 140,140 185,140'/><path d='M140 130 H150 V140'/>" +
    tx(162, 160, "2y − 5", "middle", 13, true) + NTS(320, 70) + "</svg>";

  const ODDEVEN = ["241", "243", "245", "421", "423", "425"];
  const card = function (n) { return txt(T("Số " + n, "Number " + n), ODDEVEN[0], ODDEVEN.slice(1)); };
  const GYM = [T("Hỏi mọi hội viên đến phòng tập vào sáng thứ Ba", "Ask every member who comes to the gym on Tuesday morning"),
    T("Dùng máy tạo số ngẫu nhiên chọn 50 mã số hội viên rồi hỏi những người đó", "Use a random number generator to pick 50 membership numbers and ask those members"),
    T("Hỏi cứ người thứ 10 đến phòng tập trong một tuần", "Ask every 10th member who comes to the gym during one week"),
    T("Gọi điện cho mọi hội viên đã một tháng không đến phòng tập", "Phone all members who have not been to the gym for a month")];

  ex.parts.push({ id: "b", order: 2, title: T("Câu 15–28", "Questions 15–28"), questions: [
    { id: "Q15", topic: T("Nhân số nguyên với hỗn số", "Multiplying an integer by a mixed number"), items: [
      { id: "a", marks: 2, ask: T("Tính 4 × 1 7/12. Viết kết quả là hỗn số ở dạng tối giản.", "Work out 4 × 1 7/12. Give your answer as a mixed number in its simplest form."),
        think: [T("Tách hỗn số: 4 × 1 và 4 × 7/12, rồi cộng hai phần.", "Split the mixed number: 4 × 1 and 4 × 7/12, then add the two parts."),
          T("4 × 7/12 = 28/12. Phân số này lớn hơn 1: đổi ra hỗn số rồi rút gọn phần phân số.", "4 × 7/12 = 28/12. This is more than 1: change it to a mixed number and simplify the fraction part."),
          T("Kiểm tra bằng ước lượng: 1 7/12 gần 1.5, nhân 4 được khoảng bao nhiêu?", "Estimate to check: 1 7/12 is close to 1.5; times 4 is about what?")],
        links: [L(7, 4, 0), L(7, 4, 3), L(7, 4, 2)], fields: [txt(T("Hỗn số", "Mixed number"), "6 1/3", ["6+1/3"])],
        answer: A("4 × 1 = 4 ; 4 × 7/12 = 28/12 = 2 4/12 = 2 1/3 ; 4 + 2 1/3 = 6 1/3 (hoặc 19/12 × 4 = 76/12 = 19/3 = 6 1/3)",
          "4 × 1 = 4 ; 4 × 7/12 = 28/12 = 2 4/12 = 2 1/3 ; 4 + 2 1/3 = 6 1/3 (or 19/12 × 4 = 76/12 = 19/3 = 6 1/3)",
          "Bài 7.4, ý 1: a b/c × n = a × n + b/c × n. Ý 4: hoặc đổi hỗn số thành phân số rồi nhân. Ý 3: ước lượng 1.5 × 4 = 6 để kiểm tra. Mark scheme: chỉ 6 1/3 được 2 điểm; 76/12, 19/3, 6 4/12 hoặc 6.3 lặp được 1 điểm.",
          "Lesson 7.4, idea 1: a b/c × n = a × n + b/c × n. Idea 4: or change the mixed number to a fraction and multiply. Idea 3: estimate 1.5 × 4 = 6 to check. Mark scheme: only 6 1/3 earns 2 marks; 76/12, 19/3, 6 4/12 or 6.3 recurring earn 1 mark.") },
    ] },
    { id: "Q16", topic: T("Chọn mẫu khảo sát và đánh giá kết luận", "Choosing a sample and judging a conclusion"),
      stim: [TXT("Safia có một phòng tập thể dục. Cô muốn khảo sát hội viên xem họ có hài lòng với phòng tập không.", "Safia owns a gym. She wants to survey members to find out if they are happy with the gym.")],
      items: [
        { id: "a", marks: 1, ask: T("Cách chọn mẫu nào có khả năng cho kết quả công bằng nhất?", "Which method of sampling is likely to give the fairest results?"),
          think: [T("Mẫu công bằng: mọi hội viên đều có cơ hội được chọn như nhau.", "A fair sample: every member has the same chance of being chosen."),
            T("Với mỗi cách, hỏi: nhóm nào bị bỏ sót hoặc bị chọn nhiều hơn? (người không đến vào buổi sáng, người hay đến, người bỏ tập…)", "For each method ask: which group is left out or picked more often? (people who never come in the morning, frequent visitors, people who stopped coming…)")],
          links: [L(6, 2, 1), L(6, 2, 4)], fields: [mc(T("Cách chọn", "Method"), GYM, 1)],
          answer: A("Dùng máy tạo số ngẫu nhiên chọn 50 mã số hội viên: mọi hội viên có cơ hội như nhau. Các cách khác thiên lệch: chỉ người đến sáng thứ Ba, chỉ người đến trong tuần đó (người đến thường xuyên dễ được chọn hơn), hoặc chỉ người đã bỏ tập.",
            "Use a random number generator to pick 50 membership numbers: every member has the same chance. The others are biased: only Tuesday-morning visitors, only people who come that week (regular visitors are more likely to be picked), or only people who stopped coming.",
            "Bài 6.2, ý 2: mẫu ngẫu nhiên cho mọi cá thể cơ hội được chọn như nhau, ít thiên lệch hơn. Ý 5: chọn mẫu rải đều theo thời gian, không chỉ một lúc.",
            "Lesson 6.2, idea 2: a random sample gives every member the same chance of being chosen, so it is less biased. Idea 5: spread the sample over time, not just one session.") },
        { id: "b", marks: 1, ask: T("Safia hỏi 10 hội viên khoanh một điểm từ 1 (không vui) đến 10 (rất vui). Điểm trung bình (mean) của 10 người là 8.5, nên cô kết luận phần lớn hội viên hài lòng. Nêu một lý do vì sao kết luận này có thể KHÔNG đúng.",
          "Safia asks 10 members to ring a score from 1 (not happy) to 10 (very happy). The mean score of the 10 members is 8.5, so she concludes that most members of her gym are happy. Give one reason why her conclusion may NOT be true."),
          think: [T("10 người có đủ để nói về cả phòng tập không?", "Are 10 people enough to speak for the whole gym?"),
            T("10 người đó được chọn thế nào? Họ có đại diện cho mọi hội viên không?", "How were those 10 chosen? Do they represent all the members?"),
            T("Điểm trung bình cao có chắc là PHẦN LỚN mọi người đều cho điểm cao không?", "Does a high mean really show that MOST people gave a high score?")],
          links: [L(6, 2, 3), L(6, 1, 3), L(16, 6, 1)],
          scheme: [P("Nêu một lý do đúng: mẫu quá nhỏ (chỉ 10 người), HOẶC mẫu có thể không đại diện cho mọi hội viên (cách chọn thiên lệch), HOẶC số trung bình có thể bị vài điểm rất cao kéo lên",
            "Gives one correct reason: the sample is too small (only 10 people), OR the sample may not represent all the members (biased choice), OR the mean can be pulled up by a few very high scores",
            ["small", "nhỏ", "ít", "few", "only 10", "chỉ 10", "represent", "đại diện", "biased", "thiên lệch", "random", "ngẫu nhiên"])],
          answer: A("Mẫu quá nhỏ: chỉ hỏi 10 hội viên nên có thể không đại diện cho cả phòng tập (ví dụ cô có thể chỉ hỏi những người đang vui vẻ tập ở đó).",
            "The sample is too small: only 10 members were asked, so it may not represent the whole gym (for example she may only have asked people happily training there).",
            "Bài 6.2, ý 4: mẫu lớn thường chính xác hơn. Bài 6.1, ý 4: mẫu phải đại diện cho tổng thể. Bài 16.6, ý 2: giá trị rất lớn hoặc rất nhỏ kéo lệch số trung bình. Mark scheme: chấp nhận mọi lý do đúng, ví dụ mẫu nhỏ hoặc không đại diện.",
            "Lesson 6.2, idea 4: a larger sample is usually more accurate. Lesson 6.1, idea 4: a sample must represent the population. Lesson 16.6, idea 2: very large or very small values pull the mean. Mark scheme: any correct reason, e.g. small sample or not representative.") },
      ] },
    { id: "Q17", topic: T("Góc trong hai tứ giác cắt ra từ một tam giác vuông", "Angles in two quadrilaterals cut from a right-angled triangle"),
      stim: [SVG(Q17_WHOLE, "Một tam giác vuông (góc vuông ở dưới bên trái) được cắt theo đường gấp khúc thành hai tứ giác; phần tô đậm ở bên trái", "A right-angled triangle (right angle bottom left) is cut along a bent line into two quadrilaterals; the shaded piece is on the left"),
        SVG(Q17_PIECES, "Hai mảnh tách rời (không đúng tỉ lệ). Mảnh tô đậm: góc 154°, 84° và hai góc thiếu p, q. Mảnh trắng: góc 24° và ba góc thiếu r, s (góc lớn hơn 180°), t",
          "The two pieces pulled apart (not to scale). Shaded piece: angles 154°, 84° and missing angles p, q. White piece: angle 24° and missing angles r, s (bigger than 180°), t")],
      items: [
        { id: "a", marks: 3, ask: T("Tính năm góc còn thiếu p, q, r, s, t. (Trong đề, các góc không có chữ; ta đặt chữ để dễ ghi.) Góc s là góc phản (reflex angle), lớn hơn 180°.",
          "Work out the five missing angles p, q, r, s, t. (The paper has no letters; we added them so you can write the answers.) Angle s is a reflex angle, bigger than 180°."),
          think: [T("Ghép hai mảnh lại: q và góc 24° nằm cạnh nhau ở góc vuông của tam giác. 154° và r nằm cạnh nhau trên cạnh huyền (một đường thẳng).", "Put the pieces back together: q and the 24° angle sit side by side in the triangle's right angle. 154° and r sit side by side on the long sloping side (a straight line)."),
            T("Ở điểm cắt bên trong, góc 84° và góc s ghép lại thành một vòng quanh một điểm.", "At the inner cut point, the 84° angle and angle s together go all the way round a point."),
            T("Mỗi tứ giác có tổng các góc là 360°: dùng nó để tìm góc cuối cùng của mỗi mảnh. Kiểm tra: hai góc nhọn của tam giác vuông cộng lại 90°.", "The angles of each quadrilateral add up to 360°: use this for the last angle in each piece. Check: the two acute angles of the right-angled triangle add up to 90°.")],
          links: [X(8, 1), L(5, 1, 0), L(5, 2, 1)],
          fields: [num("p", 56, 0, "°"), num("q", 66, 0, "°"), num("r", 26, 0, "°"), num("s", 276, 0, "°"), num("t", 34, 0, "°")],
          answer: A("q = 90° − 24° = 66° ; p = 360° − 154° − 84° − 66° = 56° ; r = 180° − 154° = 26° ; s = 360° − 84° = 276° ; t = 360° − 24° − 276° − 26° = 34° (kiểm tra: 56° + 34° = 90°).",
            "q = 90° − 24° = 66° ; p = 360° − 154° − 84° − 66° = 56° ; r = 180° − 154° = 26° ; s = 360° − 84° = 276° ; t = 360° − 24° − 276° − 26° = 34° (check: 56° + 34° = 90°).",
            "Mở rộng 8.1: tổng các góc trong của tứ giác là 360°, các góc quanh một điểm cộng lại 360°, góc lớn hơn 180° là góc phản. Bài 5.1, ý 1: hai góc kề trên một đường thẳng cộng lại 180°. Mark scheme: 2 điểm khi đúng bốn góc, 1 điểm khi đúng hai góc.",
            "Going further 8.1: the angles of a quadrilateral add up to 360°, angles around a point add up to 360°, an angle over 180° is a reflex angle. Lesson 5.1, idea 1: angles next to each other on a straight line add up to 180°. Mark scheme: 2 marks for four correct angles, 1 mark for two.") },
      ] },
    { id: "Q18", topic: T("Liệt kê có hệ thống các số ba chữ số", "Listing three-digit numbers systematically"),
      stim: [SVG(Q18_CARDS, "Năm thẻ số 1, 2, 3, 4, 5", "Five digit cards 1, 2, 3, 4, 5"),
        TXT("Pierre dùng BA trong năm thẻ để viết một số có ba chữ số (mỗi thẻ dùng một lần). Hai chữ số đầu là chữ số chẵn, chữ số cuối là chữ số lẻ.",
          "Pierre uses THREE of the five cards to make a three-digit number (each card once). The first two digits are even digits and the last digit is an odd digit.")],
      items: [
        { id: "a", marks: 2, distinct: true, ask: T("Liệt kê TẤT CẢ các số Pierre có thể viết (mỗi ô một số, không lặp).", "List ALL the numbers Pierre could write (one number per box, no repeats)."),
          think: [T("Trong năm thẻ, thẻ nào chẵn, thẻ nào lẻ? Có bao nhiêu thẻ chẵn?", "Which cards are even and which are odd? How many even cards are there?"),
            T("Hai chữ số đầu phải dùng HẾT các thẻ chẵn, nhưng theo hai thứ tự khác nhau.", "The first two digits must use ALL the even cards, in two possible orders."),
            T("Với mỗi thứ tự đó, chữ số cuối có thể là thẻ lẻ nào? Liệt kê theo thứ tự để không sót.", "For each order, which odd cards can go last? List them in order so you miss none.")],
          links: [L(13, 1, 3), X(1, 1)],
          fields: [card(1), card(2), card(3), card(4), card(5), card(6)],
          answer: A("Thẻ chẵn: 2 và 4; thẻ lẻ: 1, 3, 5. Đầu 24: 241, 243, 245. Đầu 42: 421, 423, 425. Tất cả 2 × 3 = 6 số.",
            "Even cards: 2 and 4; odd cards: 1, 3, 5. Starting 24: 241, 243, 245. Starting 42: 421, 423, 425. That is 2 × 3 = 6 numbers.",
            "Bài 13.1, ý 4: liệt kê có hệ thống (như bảng hay sơ đồ cây) để không sót, không lặp – ở đây 2 thứ tự cho hai chữ số đầu × 3 chữ số cuối = 6. Mở rộng 1.1: chữ số chẵn là 0, 2, 4, 6, 8. Mark scheme: 2 điểm khi đủ 6 số, không lặp; 1 điểm khi thiếu một số hoặc lặp một số.",
            "Lesson 13.1, idea 4: list systematically (like a table or tree) so nothing is missed or repeated – here 2 orders for the first two digits × 3 last digits = 6. Going further 1.1: even digits are 0, 2, 4, 6, 8. Mark scheme: 2 marks for all 6 with no repeats; 1 mark with one missing or one repeated.") },
      ] },
    { id: "Q19", topic: T("Nhân và chia số thập phân", "Multiplying and dividing decimals"), items: [
      { id: "a", marks: 1, ask: T("Tính 3.85 × −7.", "Work out 3.85 × −7."),
        think: [T("Dấu trước: dương nhân âm cho kết quả âm hay dương?", "Sign first: is positive × negative positive or negative?"),
          T("Bỏ dấu phẩy: 385 × 7, rồi đặt lại dấu phẩy với 2 chữ số thập phân.", "Ignore the point: 385 × 7, then put the point back with 2 decimal places.")],
        links: [L(4, 2, 0), L(1, 2, 0)], fields: [txt("=", "-26.95", ["−26.95", "-26,95", "3.85×-7=-26.95"])],
        answer: A("385 × 7 = 2695 → 26.95 ; dương × âm = âm nên 3.85 × −7 = −26.95", "385 × 7 = 2695 → 26.95 ; positive × negative = negative, so 3.85 × −7 = −26.95",
          "Bài 4.2, ý 1: nhân như số nguyên rồi đặt lại dấu phẩy theo tổng số chữ số thập phân. Bài 1.2, ý 1: dương × âm = âm.",
          "Lesson 4.2, idea 1: multiply as whole numbers, then put back as many decimal places as the factors have. Lesson 1.2, idea 1: positive × negative = negative.") },
      { id: "b", marks: 1, ask: T("Tính 0.72 ÷ 0.8.", "Work out 0.72 ÷ 0.8."),
        think: [T("Nhân cả số bị chia và số chia với 10 để số chia thành số nguyên: được phép chia nào?", "Multiply both numbers by 10 so you divide by a whole number: which division do you get?"),
          T("Thương không đổi khi nhân cả hai số với cùng một số. Kiểm tra bằng phép nhân ngược với 0.8.", "The answer does not change when both numbers are multiplied by the same number. Check by multiplying back by 0.8.")],
        links: [L(4, 3, 0), L(4, 3, 1), L(4, 3, 3)], fields: [num("=", 0.9)],
        answer: A("0.72 ÷ 0.8 = 7.2 ÷ 8 = 0.9 (kiểm tra 0.9 × 0.8 = 0.72)", "0.72 ÷ 0.8 = 7.2 ÷ 8 = 0.9 (check 0.9 × 0.8 = 0.72)",
          "Bài 4.3, ý 1: nhân tử và mẫu với 10 để số chia thành số nguyên. Ý 2: thương không đổi. Ý 4: kiểm tra bằng phép tính ngược.",
          "Lesson 4.3, idea 1: multiply top and bottom by 10 so you divide by a whole number. Idea 2: the answer stays the same. Idea 4: check with the inverse calculation.") },
    ] },
    { id: "Q20", topic: T("Tìm số thập phân và phân số nằm giữa hai số", "Finding a decimal and a fraction between two numbers"),
      stim: [TXT("Các số được xếp theo thứ tự: 9/20 < x < 0.5 < y < 7/12", "These numbers are in order of size: 9/20 < x < 0.5 < y < 7/12")],
      items: [
        { id: "a", marks: 2, ask: T("Hoàn thành: x là một SỐ THẬP PHÂN, một giá trị có thể của x là … ; y là một PHÂN SỐ, một giá trị có thể của y là …",
          "Complete: x is a DECIMAL and a possible value of x is … ; y is a FRACTION and a possible value of y is …"),
          think: [T("Đổi 9/20 ra số thập phân (nhân tử và mẫu cho 5 được mẫu 100). x phải nằm giữa số đó và 0.5.", "Change 9/20 to a decimal (multiply top and bottom by 5 to get hundredths). x must lie between that and 0.5."),
            T("Với y: viết 0.5 và 7/12 cùng mẫu số. Nếu không có tử số nào nằm giữa, nhân đôi mẫu số rồi thử lại.", "For y: write 0.5 and 7/12 over the same denominator. If no numerator fits between them, double the denominator and try again."),
            T("Nhớ đúng dạng đề yêu cầu: x viết dạng số thập phân, y viết dạng phân số.", "Keep the form asked for: x as a decimal, y as a fraction.")],
          links: [L(7, 2, 0), L(7, 1, 0), L(4, 1, 1), X(7, 2)],
          scheme: [P("x là một số thập phân lớn hơn 0.45 và nhỏ hơn 0.5 (ví dụ 0.46 hoặc 0.475)", "x is a decimal greater than 0.45 and less than 0.5 (e.g. 0.46 or 0.475)", ["0.46", "0.47", "0.48", "0.49", "0.475", "0,4"]),
            P("y là một phân số lớn hơn 12/24 và nhỏ hơn 14/24 (ví dụ 13/24)", "y is a fraction greater than 12/24 and less than 14/24 (e.g. 13/24)", ["13/24", "/24", "/48", "/36"])],
          answer: A("9/20 = 45/100 = 0.45, nên x có thể là 0.47. 0.5 = 12/24 và 7/12 = 14/24, nên y có thể là 13/24.",
            "9/20 = 45/100 = 0.45, so x could be 0.47. 0.5 = 12/24 and 7/12 = 14/24, so y could be 13/24.",
            "Bài 7.2, ý 1: so sánh phân số bằng cách quy đồng mẫu hoặc đổi ra số thập phân. Bài 7.1, ý 1: chia tử cho mẫu để đổi ra số thập phân. Bài 4.1, ý 2: thêm chữ số 0 (0.45 = 0.450) để thấy số nằm giữa. Mở rộng 7.2: phân số tương đương. Mark scheme: 1 điểm cho x, 1 điểm cho y.",
            "Lesson 7.2, idea 1: compare fractions with a common denominator or as decimals. Lesson 7.1, idea 1: divide numerator by denominator to get a decimal. Lesson 4.1, idea 2: add zeros (0.45 = 0.450) to see numbers in between. Going further 7.2: equivalent fractions. Mark scheme: 1 mark for x, 1 mark for y.") },
      ] },
    { id: "Q21", topic: T("Phép phản xạ qua đường nằm ngang", "Reflection in a horizontal line"), items: [
      { id: "a", marks: 1, ask: T("Điểm A có tọa độ (−4, 3). A được phản xạ (reflected) qua đường thẳng y = 2. Tìm tọa độ ảnh của A.", "Point A has coordinates (−4, 3). Point A is reflected in the line y = 2. Find the coordinates of the image of A."),
          think: [T("Đường y = 2 nằm ngang. Phản xạ qua đường nằm ngang thì tọa độ nào giữ nguyên?", "The line y = 2 is horizontal. Reflecting in a horizontal line keeps which coordinate the same?"),
            T("A cách đường gương mấy đơn vị, ở phía trên hay dưới? Ảnh cách đường gương bằng đúng chừng đó, ở phía bên kia.", "How far is A from the mirror line, above or below it? The image is the same distance away on the other side.")],
          links: [L(14, 4, 2), L(14, 4, 1), L(14, 4, 0)], fields: [txt(T("Ảnh", "Image"), "(-4,1)", ["-4,1", "x=-4,y=1"])],
          answer: A("A ở trên đường y = 2 một đơn vị (3 − 2 = 1). Ảnh ở dưới một đơn vị: y = 2 − 1 = 1, x giữ nguyên. Ảnh là (−4, 1), tức x = −4, y = 1 ",
            "A is 1 unit above the line y = 2 (3 − 2 = 1). The image is 1 unit below: y = 2 − 1 = 1, x stays the same. The image is (−4, 1).",
            "Bài 14.4, ý 3: phản xạ qua y = b thì giữ nguyên x, y' = 2b − y = 4 − 3. Ý 2: điểm và ảnh cách đều đường gương.",
            "Lesson 14.4, idea 3: reflecting in y = b keeps x and gives y' = 2b − y = 4 − 3. Idea 2: a point and its image are the same distance from the mirror line.") },
    ] },
    { id: "Q22", topic: T("Đỉnh, mặt và cạnh của khối đa diện", "Vertices, faces and edges of polyhedra"),
      stim: [{ type: "table", caption: T("Một số khối đa diện (polyhedra)", "Some polyhedra"),
        head: [T("Số đỉnh", "Number of vertices"), T("Số mặt", "Number of faces"), T("Số cạnh", "Number of edges")],
        rows: [["4", "4", "6"], ["12", "…", "30"], ["v", "f", "…"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Điền hai ô trống: số mặt ở hàng thứ hai, và một biểu thức theo v và f cho số cạnh ở hàng cuối.",
          "Fill in the two gaps: the number of faces in the second row, and an expression in v and f for the number of edges in the last row."),
          think: [T("Hàng đầu (4 đỉnh, 4 mặt, 6 cạnh) gợi ý một quan hệ: số mặt + số đỉnh so với số cạnh thế nào?", "The first row (4 vertices, 4 faces, 6 edges) hints at a link: how does faces + vertices compare with edges?"),
            T("Công thức Euler: F + V = E + 2. Với hàng hai, thay V và E rồi giải tìm F.", "Euler's formula: F + V = E + 2. For row two, put in V and E and solve for F."),
            T("Với hàng cuối, đổi chủ thể công thức để E đứng một mình.", "For the last row, rearrange the formula so that E is on its own.")],
          links: [L(8, 3, 1), L(8, 3, 0), L(2, 2, 3)],
          fields: [num(T("Số mặt", "Faces"), 20), txt(T("Số cạnh", "Edges"), "v+f-2", ["f+v-2", "-2+v+f", "v-2+f", "e=v+f-2"])],
          answer: A("F + V = E + 2. Hàng hai: F + 12 = 30 + 2 nên F = 20 mặt. Hàng cuối: E = v + f − 2 (kiểm tra hàng đầu: 4 + 4 − 2 = 6).",
            "F + V = E + 2. Row two: F + 12 = 30 + 2, so F = 20 faces. Last row: E = v + f − 2 (check row one: 4 + 4 − 2 = 6).",
            "Bài 8.3, ý 2: công thức Euler F + V = E + 2 cho hình khối có mặt phẳng. Bài 2.2, ý 4: đổi chủ thể bằng phép toán ngược. Mark scheme: 1 điểm mỗi ô.",
            "Lesson 8.3, idea 2: Euler's formula F + V = E + 2 for solids with flat faces. Lesson 2.2, idea 4: change the subject with inverse operations. Mark scheme: 1 mark for each gap.") },
      ] },
    { id: "Q23", topic: T("Dùng quy luật của số chính phương", "Using a pattern of square numbers"),
      stim: [{ type: "table", caption: T("Quy luật cho sẵn", "The given pattern"), head: [T("Phép bình phương", "Square"), T("Kết quả", "Result")],
        rows: [["1001²", "1 002 001"], ["1002²", "1 004 004"], ["1003²", "1 006 009"], ["1004²", "1 008 016"], ["1005²", "1 010 025"], ["1006²", "1 012 036"]] }],
      items: [
        { id: "a", marks: 2, ask: T("Dùng quy luật để hoàn thành: 1007² = … ; √1 018 081 = … ; 1012² = …", "Use the pattern to complete: 1007² = … ; √1 018 081 = … ; 1012² = …"),
          think: [T("Với 1000 + n, nhìn kết quả theo ba nhóm: \"1\", rồi ba chữ số giữa, rồi ba chữ số cuối. Ba chữ số giữa liên quan thế nào đến n? Ba chữ số cuối thì sao?", "For 1000 + n, read the result in three groups: \"1\", then the middle three digits, then the last three. How are the middle three linked to n? And the last three?"),
            T("Căn bậc hai là đi ngược: nhóm giữa 018 và nhóm cuối 081 cho biết n là số nào?", "The square root works backwards: which n gives a middle group of 018 and a last group of 081?"),
            T("Với 1012, n có hai chữ số: nhóm giữa là 2 × n, nhóm cuối là n² viết bằng ba chữ số.", "For 1012, n has two digits: the middle group is 2 × n and the last group is n² written with three digits.")],
          links: [L(9, 1, 0), L(1, 3, 0), L(1, 4, 0)],
          fields: [num("1007²", 1014049), num("√1 018 081", 1009), num("1012²", 1024144)],
          answer: A("(1000 + n)² = 1 000 000 + 2n × 1000 + n². 1007² = 1014049 (2 × 7 = 14, 7² = 49). √1018081 = 1009 (2 × 9 = 18, 9² = 81). 1012² = 1024144 (2 × 12 = 24, 12² = 144).",
            "(1000 + n)² = 1 000 000 + 2n × 1000 + n². 1007² = 1014049 (2 × 7 = 14, 7² = 49). √1018081 = 1009 (2 × 9 = 18, 9² = 81). 1012² = 1024144 (2 × 12 = 24, 12² = 144).",
            "Bài 9.1, ý 1: một dãy theo quy luật – tìm quy luật rồi đi tiếp. Bài 1.3, ý 1: căn bậc hai là phép ngược của bình phương. Bài 1.4, ý 1: n² = n × n. Mark scheme: 1 điểm khi đúng hai trong ba.",
            "Lesson 9.1, idea 1: a sequence follows a rule – find the rule and continue it. Lesson 1.3, idea 1: the square root undoes squaring. Lesson 1.4, idea 1: n² = n × n. Mark scheme: 1 mark for two of the three.") },
      ] },
    { id: "Q24", topic: T("Tích các thừa số nguyên tố và lũy thừa", "Products of prime factors and powers"), items: [
      { id: "a", marks: 2, ask: T("Tìm x biết 36 × 56 = 2ˣ × 3² × 7.", "Find the value of x when 36 × 56 = 2ˣ × 3² × 7."),
        think: [T("Viết 36 và 56 thành tích các thừa số nguyên tố (dùng sơ đồ cây).", "Write 36 and 56 as products of prime factors (use factor trees)."),
          T("Nhân hai tích đó: các lũy thừa cùng cơ số 2 thì cộng số mũ.", "Multiply the two products: powers of 2 with the same base – add the indices."),
          T("So sánh với vế phải: thừa số 3² và 7 đã khớp, còn lại lũy thừa của 2.", "Compare with the right-hand side: 3² and 7 already match, what is left is the power of 2.")],
        links: [L(1, 1, 1), L(1, 1, 2), L(1, 4, 2)], fields: [num("x", 5)],
        answer: A("36 = 2² × 3², 56 = 2³ × 7. 36 × 56 = 2² × 2³ × 3² × 7 = 2⁵ × 3² × 7, nên x = 5", "36 = 2² × 3², 56 = 2³ × 7. 36 × 56 = 2² × 2³ × 3² × 7 = 2⁵ × 3² × 7, so x = 5",
          "Bài 1.1, ý 2 và 3: sơ đồ cây thừa số và viết gọn bằng số mũ. Bài 1.4, ý 3: nhân cùng cơ số thì cộng số mũ (2² × 2³ = 2⁵). Mark scheme: 1 điểm cho 36 = 2² × 3² hoặc 56 = 2³ × 7, hoặc cho 2016 ÷ 63 = 32, hoặc trả lời 2⁵.",
          "Lesson 1.1, ideas 2 and 3: factor trees and index notation. Lesson 1.4, idea 3: same base multiplied – add the indices (2² × 2³ = 2⁵). Mark scheme: 1 mark for 36 = 2² × 3² or 56 = 2³ × 7, or for 2016 ÷ 63 = 32, or for the answer 2⁵.") },
    ] },
    { id: "Q25", topic: T("Phê bình một đồ họa thông tin", "Criticising an infographic"),
      stim: [SVG(Q25_INFO, "Đồ họa thông tin của Mia về loại phim yêu thích của một nhóm người lớn: Khoa học viễn tưởng 10% (hình lục giác 3D lớn nhất), Hài 42% (nhỏ nhất), Hành động 13% (nhỏ), Hình sự 35% (lớn)",
        "Mia's infographic of a group of adults' favourite film type: Science fiction 10% (biggest 3D hexagon), Comedy 42% (smallest), Action 13% (small), Crime 35% (big)")],
      items: [
        { id: "a", marks: 1, ask: T("Viết một lời phê bình (chỉ ra một điểm chưa tốt) về đồ họa thông tin của Mia.", "Write a criticism of Mia's infographic."),
          think: [T("So kích thước các hình với phần trăm ghi trong hình: hình lớn nhất có phải phần trăm lớn nhất không?", "Compare the sizes of the shapes with their percentages: is the biggest shape the biggest percentage?"),
            T("Hình vẽ 3D làm mắt nhìn thể tích. Điều đó có làm người xem hiểu sai không?", "3D pictures make the eye judge volume. Could that mislead the reader?")],
          links: [X(16, 5), L(16, 5, 3)],
          scheme: [P("Nêu một lời phê bình đúng, ví dụ: kích thước các hình không tỉ lệ với phần trăm (khoa học viễn tưởng 10% lại có hình lớn hơn hài 42%), hoặc hình 3D làm thể tích trông như biểu diễn phần trăm",
            "Gives a correct criticism, e.g. the sizes of the shapes are not in proportion to the percentages (science fiction 10% has a bigger shape than comedy 42%), or the 3D shapes make volume look like it shows the percentage",
            ["size", "kích thước", "proportion", "tỉ lệ", "bigger", "lớn hơn", "to hơn", "3d", "volume", "thể tích", "science fiction", "khoa học viễn tưởng"])],
          answer: A("Kích thước các hình không tỉ lệ với phần trăm: khoa học viễn tưởng chỉ 10% nhưng có hình to nhất, còn hài 42% lại có hình nhỏ nhất. (Hoặc: hình 3D khiến người xem so thể tích.)",
            "The shape sizes are not in proportion to the percentages: science fiction is only 10% but has the biggest shape, while comedy at 42% has the smallest. (Or: the 3D shapes make readers compare volumes.)",
            "Mở rộng 16.5: đồ họa thông tin gây hiểu lầm khi kích thước hình không tỉ lệ với số liệu, hoặc khi hình 3D. Bài 16.5, ý 4: cẩn thận biểu đồ gây hiểu lầm. Mark scheme: chấp nhận mọi lời phê bình đúng.",
            "Going further 16.5: an infographic misleads when shape sizes are not in proportion to the data, or when shapes are 3D. Lesson 16.5, idea 4: beware of misleading diagrams. Mark scheme: any correct criticism.") },
      ] },
    { id: "Q26", topic: T("Thay đổi tuyệt đối khi giảm hơn 100%", "Absolute change for a decrease of more than 100%"), items: [
      { id: "a", marks: 2, ask: T("Tính thay đổi tuyệt đối (absolute change) khi 45 giảm 300%.", "Work out the absolute change when 45 is decreased by 300%."),
        think: [T("300% của một số là gấp mấy lần số đó?", "300% of a number is how many times the number?"),
          T("Giảm nghĩa là trừ đi phần đó. Giá trị mới bằng bao nhiêu? (Với một số thuần, giá trị mới có thể âm.)", "Decreasing means subtracting that amount. What is the new value? (For a pure number the new value can be negative.)"),
          T("Thay đổi tuyệt đối = giá trị mới − giá trị cũ. Khi giảm, nó mang dấu gì?", "Absolute change = new value − old value. For a decrease, what sign does it have?")],
        links: [L(10, 1, 0), L(10, 1, 1), X(10, 1), L(10, 2, 1)], fields: [txt(T("Thay đổi tuyệt đối", "Absolute change"), "-135", ["−135", "change=-135"])],
        answer: A("300% của 45 = 3 × 45 = 135. Giá trị mới 45 − 135 = −90. Thay đổi tuyệt đối = −90 − 45 = −135.",
          "300% of 45 = 3 × 45 = 135. New value 45 − 135 = −90. So the absolute change = −90 − 45, change = −135 ",
          "Bài 10.1, ý 1: thay đổi tuyệt đối = mới − cũ. Ý 2: giảm p% thì tính p% rồi trừ. Mở rộng 10.1: với một số thuần có thể giảm hơn 100%, giá trị mới âm, và thay đổi khi giảm luôn âm. Bài 10.2, ý 2: hệ số nhân 1 − 3 = −2. Mark scheme: 1 điểm cho 45 × −3 (hoặc 45 × −2, tức −90), hoặc cho đáp số 135 thiếu dấu.",
          "Lesson 10.1, idea 1: absolute change = new − old. Idea 2: to decrease by p%, work out p% and subtract. Going further 10.1: a pure number can decrease by more than 100%, the new value is negative, and a decrease always gives a negative change. Lesson 10.2, idea 2: multiplier 1 − 3 = −2. Mark scheme: 1 mark for 45 × −3 (or 45 × −2, i.e. −90), or for the answer 135 without the sign.") },
    ] },
    { id: "Q27", topic: T("So sánh hai ẩn trong một phương trình", "Comparing two letters in an equation"), items: [
      { id: "a", marks: 1, ask: T("Cho phương trình 5 − g = 6 − h. Trong g và h, số nào lớn hơn, và lớn hơn bao nhiêu?", "Here is an equation: 5 − g = 6 − h. Which of g and h is greater, and by how much?"),
        think: [T("Làm cùng một việc ở hai vế: cộng g và cộng h vào cả hai vế.", "Do the same to both sides: add g and add h to both sides."),
          T("Sau đó so sánh: h bằng g cộng hay trừ bao nhiêu? Thử với một số, ví dụ g = 0.", "Then compare: is h equal to g plus or minus something? Try a number, e.g. g = 0.")],
        links: [L(2, 5, 1), L(2, 5, 3)],
        fields: [mc(T("Lớn hơn", "Greater"), ["g", "h"], 1), num(T("Lớn hơn bao nhiêu", "Greater by"), 1)],
        answer: A("5 − g = 6 − h → cộng g và h vào hai vế: 5 + h = 6 + g → h = g + 1. Vậy h lớn hơn g đúng 1 (ví dụ g = 0 thì h = 1).",
          "5 − g = 6 − h → add g and h to both sides: 5 + h = 6 + g → h = g + 1. So h is greater, by 1 (e.g. g = 0 gives h = 1).",
          "Bài 2.5, ý 2: giải phương trình bằng cách làm cùng một phép tính ở cả hai vế. Ý 4: có ẩn ở hai vế thì chuyển về một vế.",
          "Lesson 2.5, idea 2: solve by doing the same operation to both sides. Idea 4: with letters on both sides, gather them on one side.") },
    ] },
    { id: "Q28", topic: T("Diện tích tam giác và phân tích thành nhân tử", "Area of a triangle and taking out a common factor"),
      stim: [SVG(Q28_TRI, "Tam giác vuông có cạnh đáy 2y − 5 (không đúng tỉ lệ)", "A right-angled triangle with base 2y − 5 (not to scale)")],
      items: [
        { id: "a", marks: 2, ask: T("Diện tích tam giác vuông này là 6y² − 15y. Tìm một biểu thức cho chiều cao vuông góc (perpendicular height) của tam giác.",
          "The area of this right-angled triangle is 6y² − 15y. Find an expression for the perpendicular height of the triangle."),
          think: [T("Diện tích tam giác = ½ × đáy × chiều cao. Vậy đáy × chiều cao bằng hai lần diện tích – đó là diện tích của hình chữ nhật bao quanh.", "Area of a triangle = ½ × base × height. So base × height is twice the area – the area of the surrounding rectangle."),
            T("Phân tích 6y² − 15y thành nhân tử: ƯCLN của hai số hạng là gì? Trong ngoặc còn lại gì?", "Factorise 6y² − 15y: what is the HCF of the two terms? What is left in the bracket?"),
            T("So sánh nhân tử trong ngoặc với cạnh đáy 2y − 5.", "Compare the bracket with the base 2y − 5.")],
          links: [L(15, 3, 2), L(2, 4, 1), L(2, 4, 0)], fields: [txt(T("Chiều cao", "Height"), "6y", ["6×y", "6*y", "y6"])],
          answer: A("6y² − 15y = 3y(2y − 5). Diện tích = ½ × (2y − 5) × h nên (2y − 5) × h = 2 × 3y(2y − 5) = 6y(2y − 5). Chiều cao h = 6y.",
            "6y² − 15y = 3y(2y − 5). Area = ½ × (2y − 5) × h, so (2y − 5) × h = 2 × 3y(2y − 5) = 6y(2y − 5). The height is h = 6y.",
            "Bài 15.3, ý 3: diện tích tam giác = ½ × đáy × chiều cao. Bài 2.4, ý 2: đặt ƯCLN của các số hạng ra ngoài ngoặc; ý 1: phân tích là phép ngược của mở ngoặc. Mark scheme: 1 điểm cho 3y(2y − 5), hoặc cho diện tích hình chữ nhật 12y² − 30y.",
            "Lesson 15.3, idea 3: triangle area = ½ × base × height. Lesson 2.4, idea 2: take the HCF of the terms outside a bracket; idea 1: factorising undoes expanding. Mark scheme: 1 mark for 3y(2y − 5), or for the rectangle's area 12y² − 30y.") },
      ] },
  ] });
})();
