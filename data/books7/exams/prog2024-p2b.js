// 📝 Cambridge Lower Secondary Progression Test 2024, Stage 7 Science, Paper 2 — questions 8–14 (part p2b).
// No official mark scheme: the model answers are written by us in mark-scheme style. Format: EXAM_GUIDE.md.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2024"; });
  if (!ex) { ex = { id: "prog2024", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2024 — Khoa học lớp 7 (Cambridge)", "Progression Test 2024 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: 2 đề × 45 phút, mỗi đề 50 điểm. Paper 1 chấm theo đáp án chính thức (mark scheme); đáp án Paper 2 do chúng tôi soạn.", "Real Cambridge papers: 2 papers × 45 minutes, 50 marks each. Paper 1 follows the official mark scheme; the Paper 2 answers are written by us.");

  // ---- Paper material, redrawn (line drawings, currentColor so they follow the theme) ----
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const TABLE = function (cap, head, rows) { return { type: "table", caption: cap, head: head, rows: rows, rowHead: true }; };
  const OPEN = function (w, h) { return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>"; };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "' text-anchor='" + (anchor || "middle") + "'" +
      (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, w) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (w ? " stroke-width='" + w + "'" : "") + "/>"; };
  const dot = function (x, y, r, op) {
    return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (op ? " fill='currentColor' fill-opacity='" + op + "'" : "") + "/>";
  };
  const g = function (x, y, rot, inner) { return "<g transform='translate(" + x + " " + y + ")" + (rot ? " rotate(" + rot + ")" : "") + "'>" + inner + "</g>"; };
  const DARK = 0.8, GREY = 0.35;

  // Q14: a small feather (vane + quill), drawn along its own x-axis.
  const FEATHER = "<path d='M-13 0 Q-2 -8 13 -1 Q0 6 -13 0 Z' fill='currentColor' fill-opacity='0.2' stroke-width='1.2'/>" + ln(-16, 1, 14, -1, 1.2);
  const Q14_SETUP = OPEN(340, 175) +
    "<rect x='154' y='12' width='26' height='60'/>" + tx(167, 30, "N") + tx(167, 66, "S") +
    "<rect x='95' y='72' width='144' height='20' rx='10' fill='currentColor' fill-opacity='0.55'/>" +
    g(165, 104, -6, "<path d='M-48 4 Q-10 -12 46 0 Q10 14 -48 4 Z' fill='currentColor' fill-opacity='0.2'/>" + ln(-56, 8, 44, -1, 1.2)) +
    dot(168, 120, 10, DARK) +
    "<g stroke-width='1'>" + ln(180, 34, 250, 22) + ln(100, 80, 62, 62) + ln(205, 104, 250, 96) + ln(177, 124, 250, 148) + "</g>" +
    tx(254, 26, "magnet", "start") + tx(58, 60, "lid", "end") + tx(254, 100, "feather", "start") + tx(254, 152, "iron ball", "start") + "</svg>";
  // Q14: the four sealed tubes 0.5 s after the magnet is removed (positions as on the paper).
  const Q14_TUBES = (function () {
    const tube = function (cx, name, featherY, featherRot, ballY, ballDx) {
      return "<rect x='" + (cx - 26) + "' y='10' width='52' height='9' rx='4' fill='currentColor' fill-opacity='0.55'/>" +
        "<path d='M" + (cx - 18) + " 19 V196 M" + (cx + 18) + " 19 V196'/>" +
        "<rect x='" + (cx - 28) + "' y='196' width='56' height='9' rx='2' fill='currentColor' fill-opacity='0.55'/>" +
        g(cx - 2, featherY, featherRot, FEATHER) + dot(cx + (ballDx || 0), ballY, 4.5, DARK) + tx(cx, 226, name, "middle", 15, true);
    };
    return OPEN(340, 236) + tube(50, "A", 62, -35, 158) + tube(130, "B", 178, 65, 190, -9) + tube(210, "C", 27, -15, 112) + tube(290, "D", 27, -15, 40, 2) + "</svg>";
  })();

  // Q8: Rajiv's fruit model — eight cut fruits, sizes in the same ratio as on the paper (inner planets on the top row)
  const Q8_FRUITS = (function () {
    const fruit = function (x, y, r, name, op) {
      let s = "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'/>";
      if (r > 8) {
        const ri = Math.round(r * 0.8 * 10) / 10;
        s += "<circle cx='" + x + "' cy='" + y + "' r='" + ri + "' fill='currentColor' fill-opacity='" + (op || 0.3) + "' stroke-width='0.8'/>";
        for (let k = 0; k < 8; k++) {
          const a = k * Math.PI / 4;
          s += ln(x, y, Math.round((x + ri * Math.cos(a)) * 10) / 10, Math.round((y + ri * Math.sin(a)) * 10) / 10, 0.7);
        }
      }
      return s + tx(x, y + r + 15, name, "middle", 12);
    };
    let s = OPEN(340, 190);
    s += fruit(70, 34, 5, "Mercury") + fruit(122, 34, 14, "Venus") + fruit(178, 34, 17, "Earth", 0.6) + fruit(232, 34, 12, "Mars");
    s += fruit(58, 122, 35, "Jupiter") + fruit(140, 122, 32, "Saturn", 0.2) + fruit(218, 122, 26, "Uranus") + fruit(288, 122, 20, "Neptune");
    return s + "</svg>";
  })();

  // Q11: the battery of cells already drawn on the paper (cell, dashed gap, cell)
  const Q11_BATTERY = OPEN(200, 70) + ln(20, 35, 64, 35) + ln(64, 12, 64, 58, 2) + ln(74, 24, 74, 46, 5) +
    "<line x1='78' y1='35' x2='104' y2='35' stroke-dasharray='5 4'/>" + ln(104, 12, 104, 58, 2) + ln(114, 24, 114, 46, 5) + ln(114, 35, 160, 35) + "</svg>";

  // Q13(c): the empty grid, same scales as the paper: x 0–60 (1 small square = 1 cm³), y 0–30 (1 small square = 0.5 °C)
  const Q13_GRID = (function () {
    const X0 = 60, Y0 = 292, W = 280, H = 280;
    const gx = function (v) { return Math.round((X0 + v * W / 60) * 100) / 100; };
    const gy = function (v) { return Math.round((Y0 - v * H / 30) * 100) / 100; };
    let s = OPEN(350, 340);
    for (let i = 0; i <= 60; i++) {
      const w = i === 30 ? 1.2 : i % 10 === 0 ? 0.8 : i % 5 === 0 ? 0.55 : 0.3;
      const op = i % 5 === 0 ? 0.8 : 0.4;
      s += "<line x1='" + gx(i) + "' y1='" + gy(0) + "' x2='" + gx(i) + "' y2='" + gy(30) + "' stroke-width='" + w + "' stroke-opacity='" + op + "'/>";
      s += "<line x1='" + X0 + "' y1='" + gy(i / 2) + "' x2='" + gx(60) + "' y2='" + gy(i / 2) + "' stroke-width='" + (i === 30 ? 1.2 : i % 10 === 0 ? 0.8 : i % 5 === 0 ? 0.55 : 0.3) + "' stroke-opacity='" + op + "'/>";
    }
    s += "<rect x='" + X0 + "' y='" + gy(30) + "' width='" + W + "' height='" + H + "' stroke-width='1.2'/>";
    for (let v = 0; v <= 60; v += 10) s += tx(gx(v), Y0 + 16, String(v), "middle", 12);
    for (let v = 0; v <= 30; v += 5) s += tx(X0 - 6, gy(v) + 4, String(v), "end", 12);
    // dotted lines where the paper leaves space for the axis labels
    [130, 146, 162].forEach(function (y) { s += "<line x1='2' y1='" + y + "' x2='36' y2='" + y + "' stroke-dasharray='1.5 3' stroke-width='1'/>"; });
    [318, 334].forEach(function (y) { s += "<line x1='150' y1='" + y + "' x2='250' y2='" + y + "' stroke-dasharray='1.5 3' stroke-width='1'/>"; });
    return s + "</svg>";
  })();

  const DESC = [T("sinh vật lấy vào và sử dụng chất dinh dưỡng", "organisms take in and use nutrients"),
    T("sinh vật tăng về số lượng", "organisms increase in number"),
    T("sinh vật nhận biết thay đổi và phản ứng lại", "organisms detect changes and respond to them"),
    T("sinh vật phân giải chất dinh dưỡng để giải phóng năng lượng", "organisms break down nutrients to release energy"),
    T("sinh vật thải chất dinh dưỡng ra khỏi cơ thể", "organisms remove nutrients from their bodies"),
    T("sinh vật thay đổi vị trí của mình", "organisms change their position")];
  const FLUID = [T("không khí", "air"), T("dầu đặc", "thick oil"), T("nước", "water")];

  ex.parts.push({ id: "p2b", order: 4, title: T("Paper 2 — câu 8–14", "Paper 2 — questions 8–14"), questions: [
    // ---------------- Q8 ----------------
    { id: "2Q8", topic: T("Mô hình Hệ Mặt Trời bằng hoa quả", "A fruit model of the Solar System"),
      stim: [TXT("Rajiv dùng các loại quả (cắt đôi) để làm mô hình Hệ Mặt Trời. Mỗi quả là một hành tinh.", "Rajiv uses fruits (cut in half) to model the Solar System. Each fruit is one planet."),
        SVG(Q8_FRUITS, "Tám quả theo thứ tự: Mercury (rất nhỏ), Venus, Earth, Mars ở hàng trên; Jupiter (lớn nhất), Saturn, Uranus, Neptune ở hàng dưới. Kích thước tương đối như trên đề.",
          "Eight fruits in order: Mercury (very small), Venus, Earth, Mars on the top row; Jupiter (largest), Saturn, Uranus, Neptune on the bottom row. Relative sizes as on the paper.")], items: [
      { id: "a", marks: 2, ask: T("(a) Viết hai điểm mạnh của mô hình Hệ Mặt Trời này.", "(a) Write down two strengths of this model of the Solar System."),
        think: [T("Mô hình nào cũng được làm để cho thấy một điều gì đó. Nhìn hình: em học được gì về các hành tinh từ những quả này?", "Every model is made to show something. Look at the picture: what can you learn about the planets from these fruits?"),
          T("Nghĩ về hai điều: các quả được xếp theo thứ tự nào, và các quả to nhỏ khác nhau ra sao.", "Think about two things: what order the fruits are in, and how their sizes differ.")],
        links: [L(3, "3.2", 10), X(3, "3.2"), L(3, "3.3", 3)],
        answer: A("Bất kì hai ý: cho thấy đúng thứ tự các hành tinh tính từ Mặt Trời; cho thấy kích thước tương đối của các hành tinh (Sao Mộc lớn nhất, Sao Thủy nhỏ nhất, các hành tinh ngoài lớn hơn các hành tinh trong); cho thấy có tám hành tinh; quả tròn giống hình dạng hành tinh; rẻ, dễ làm và dễ nhìn.",
          "Any two: it shows the planets in the correct order from the Sun; it shows the relative sizes of the planets (Jupiter largest, Mercury smallest, the outer planets bigger than the inner ones); it shows there are eight planets; the fruits are round like planets; it is cheap, easy to make and easy to see.",
          "Bài 3.2, ý 11: mô hình giúp thấy những điều khó quan sát trực tiếp, nhưng mô hình nào cũng có hạn chế. Mở rộng 3.2: mô hình bằng quả cho thấy thứ tự các hành tinh và kích thước tương đối của chúng. Bài 3.3, ý 4: Sao Thủy gần Mặt Trời nhất — đúng là quả đầu tiên, quả nhỏ nhất.",
          "Lesson 3.2, idea 11: models help us see things that are hard to observe directly, but every model has limitations. Going further 3.2: a fruit model shows the order of the planets and their relative sizes. Lesson 3.3, idea 4: Mercury is closest to the Sun — it is the first fruit, and the smallest."),
        scheme: [P("cho thấy thứ tự các hành tinh (tính từ Mặt Trời)", "shows the order of the planets (from the Sun)", ["order", "thứ tự", "sequence", "position"]),
          P("cho thấy kích thước tương đối (Sao Mộc lớn nhất, Sao Thủy nhỏ nhất…)", "shows the relative sizes (Jupiter largest, Mercury smallest…)", ["size", "bigger", "largest", "smallest", "kích thước", "lớn nhất", "nhỏ nhất", "to nhỏ"]),
          P("ý khác: có tám hành tinh / hình tròn giống hành tinh / rẻ, dễ làm, dễ nhìn", "other: shows eight planets / round like planets / cheap, easy to make or to see", ["eight", "8 planets", "round", "sphere", "cheap", "easy", "tám", "tròn", "rẻ", "dễ"])] },
      { id: "b", marks: 2, ask: T("(b) Viết hai hạn chế của mô hình Hệ Mặt Trời này.", "(b) Write down two limitations of this model of the Solar System."),
        think: [T("Hạn chế là những chỗ mô hình KHÔNG giống Hệ Mặt Trời thật. Trong Hệ Mặt Trời thật, cái gì ở chính giữa? Mô hình có nó không?", "A limitation is a way the model is NOT like the real Solar System. What is at the centre of the real Solar System? Does the model have it?"),
          T("Các quả đặt sát nhau. Các hành tinh thật có ở sát nhau như vậy không? Chúng có đứng yên không? Chúng làm bằng gì?", "The fruits sit close together. Are the real planets that close? Do they stand still? What are they made of?")],
        links: [X(3, "3.2"), L(3, "3.2", 10), L(3, "3.3", 2)],
        answer: A("Bất kì hai ý: khoảng cách giữa các hành tinh không theo tỉ lệ (thật ra xa hơn rất nhiều); kích thước không đúng tỉ lệ (ví dụ Sao Mộc thật rộng gấp khoảng 11 lần Trái Đất); không có Mặt Trời; không cho thấy các hành tinh chuyển động (quay quanh Mặt Trời, tự quay); quả không làm bằng cùng chất như hành tinh (đá, khí) / màu sắc khác; không có mặt trăng hay vành đai của Sao Thổ.",
          "Any two: the distances between the planets are not to scale (really they are much further apart); the sizes are not to scale (e.g. Jupiter is really about 11 times wider than the Earth); there is no Sun; it does not show the planets moving (orbiting the Sun, spinning); fruits are not made of the same materials as planets (rock, gas) / the colours are wrong; no moons or Saturn's rings.",
          "Bài 3.2, ý 11: mô hình nào cũng có hạn chế — những điểm nó không giống vật thật. Mở rộng 3.2: mô hình bằng quả không thể hiện đúng khoảng cách, không có Mặt Trời, không thấy hành tinh chuyển động trên quỹ đạo, không cho biết hành tinh làm bằng gì. Bài 3.3, ý 3: các hành tinh luôn chuyển động trên quỹ đạo quanh Mặt Trời — mô hình đứng yên.",
          "Lesson 3.2, idea 11: every model has limitations — ways it is not like the real thing. Going further 3.2: a fruit model does not show the real distances, has no Sun, does not show the planets moving in their orbits and does not show what they are made of. Lesson 3.3, idea 3: the planets are always moving in orbits around the Sun — the model stands still."),
        scheme: [P("khoảng cách giữa các hành tinh không theo tỉ lệ / quá gần nhau", "distances between the planets are not to scale / too close together", ["distance", "far", "apart", "close", "spacing", "khoảng cách", "xa", "gần"]),
          P("kích thước không đúng tỉ lệ / không có Mặt Trời", "sizes not to scale / no Sun", ["scale", "no sun", "the sun", "tỉ lệ", "mặt trời"]),
          P("không cho thấy chuyển động (quỹ đạo, tự quay) / chất liệu, màu sắc, mặt trăng, vành đai khác thật", "does not show movement (orbits, spin) / wrong materials, colours, no moons or rings", ["move", "orbit", "spin", "rotate", "made of", "material", "rock", "gas", "colour", "moon", "ring", "chuyển động", "quỹ đạo", "quay", "chất liệu", "màu", "vành"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "2Q9", topic: T("Đặc trưng của sinh vật; virus sống hay không sống?", "Characteristics of living organisms; are viruses alive?"), items: [
      { id: "a", marks: 3, ask: T("(a) Ba đặc trưng của sinh vật sống là cảm ứng, dinh dưỡng và vận động. Nối mỗi đặc trưng với mô tả đúng (có 6 mô tả, chỉ 3 cái được dùng).",
          "(a) Three characteristics of living organisms are sensitivity, nutrition and movement. Match each characteristic to its correct description (6 descriptions, only 3 are used)."),
        fields: [mc(T("cảm ứng (sensitivity)", "sensitivity"), DESC, 2), mc(T("dinh dưỡng (nutrition)", "nutrition"), DESC, 0), mc(T("vận động (movement)", "movement"), DESC, 5)],
        think: [T("Với mỗi đặc trưng, nhớ lại câu định nghĩa ở bài 4.1 (ý 3, 5, 6) rồi tìm mô tả nói cùng một điều.", "For each characteristic, recall its definition in lesson 4.1 (ideas 3, 5, 6) and find the description that says the same thing."),
          T("Cẩn thận với mô tả «bẫy»: phân giải chất dinh dưỡng lấy năng lượng là một đặc trưng khác; tăng số lượng cũng là một đặc trưng khác.", "Watch the trap descriptions: breaking down nutrients for energy is a different characteristic; increasing in number is another one.")],
        links: [L(4, "4.1", 2), L(4, "4.1", 4), L(4, "4.1", 5)],
        answer: A("Cảm ứng → sinh vật nhận biết thay đổi và phản ứng lại. Dinh dưỡng → sinh vật lấy vào và sử dụng chất dinh dưỡng. Vận động → sinh vật thay đổi vị trí của mình.",
          "Sensitivity → organisms detect changes and respond to them. Nutrition → organisms take in and use nutrients. Movement → organisms change their position.",
          "Bài 4.1, ý 3: dinh dưỡng là lấy thức ăn (chất dinh dưỡng) vào để dùng; ý 5: vận động là thay đổi hình dạng và vị trí cơ thể; ý 6: cảm ứng là nhận biết những thay đổi xung quanh. «Phân giải chất dinh dưỡng để giải phóng năng lượng» là hô hấp (ý 9), «tăng số lượng» là sinh sản (ý 8), còn «thải chất dinh dưỡng» không phải đặc trưng nào (bài tiết là thải chất THẢI, ý 7).",
          "Lesson 4.1, idea 3: nutrition is taking in food (nutrients) to use; idea 5: movement is changing shape and position; idea 6: sensitivity is detecting changes around them. 'Break down nutrients to release energy' is respiration (idea 9), 'increase in number' is reproduction (idea 8), and 'remove nutrients' is no characteristic (excretion removes WASTE, idea 7).") },
      { id: "b1", marks: 1, ask: T("(b)(i) Virus gây bệnh. Viết một lí do khiến một số nhà khoa học cho rằng virus là vật SỐNG.", "(b)(i) Viruses cause disease. Write down one reason why some scientists think viruses are LIVING."),
        think: [T("Trong bảy đặc trưng của sinh vật, virus làm được điều nào — dù chỉ khi đã vào trong một tế bào?", "Of the seven characteristics, which one can a virus do — even if only once it is inside a cell?"),
          T("Bên trong vỏ protein của virus có gì? Thứ đó dùng để làm gì (bài 4.2, ý 5)?", "What is inside a virus's protein coat? What is it for (lesson 4.2, idea 5)?")],
        links: [L(4, "4.2", 8), L(4, "4.2", 4), L(4, "4.2", 11)],
        answer: A("Virus sinh sản được: khi vào trong tế bào sống, nó tạo ra rất nhiều virus mới giống nó (sự nhân lên). (Cũng được: virus chứa RNA – bộ chỉ dẫn để tạo virus mới.)",
          "Viruses can reproduce: inside a living cell they make many new copies of themselves (replication). (Also accepted: they contain RNA – instructions for making new viruses.)",
          "Bài 4.2, ý 9: virus buộc tế bào sao chép RNA của nó để tạo rất nhiều virus mới — giống đặc trưng sinh sản (bài 4.1, ý 8). Ý 5: bên trong virus có RNA chứa chỉ dẫn tạo virus mới, giống vật chất di truyền của sinh vật. Ý 12: các nhà khoa học vẫn chưa thống nhất.",
          "Lesson 4.2, idea 9: a virus makes the cell copy its RNA to produce many new viruses — like the characteristic reproduction (lesson 4.1, idea 8). Idea 5: inside a virus is RNA with the instructions for new viruses, like the genetic material of living things. Idea 12: scientists still disagree."),
        scheme: [P("virus sinh sản / tạo bản sao của chính nó / nhân lên (trong tế bào sống) — hoặc: virus có RNA", "viruses reproduce / make copies of themselves / replicate (inside living cells) — or: they contain RNA",
          ["reproduce", "copies", "copy", "replicate", "replication", "multiply", "RNA", "sinh sản", "nhân lên", "bản sao", "sao chép"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Viết một lí do khiến một số nhà khoa học cho rằng virus là vật KHÔNG SỐNG.", "(b)(ii) Write down one reason why some scientists think viruses are NON-LIVING."),
        think: [T("Mọi sinh vật đều được tạo thành từ tế bào. Virus có màng tế bào, tế bào chất không (bài 4.2, ý 3)?", "All organisms are made of cells. Does a virus have a cell membrane or cytoplasm (lesson 4.2, idea 3)?"),
          T("Một virus nằm một mình bên ngoài tế bào thì làm được gì (ý 7)? Nó có ăn, hô hấp, lớn lên không?", "What can a virus do on its own, outside a cell (idea 7)? Does it feed, respire or grow?")],
        links: [L(4, "4.2", 2), L(4, "4.2", 6), L(4, "4.1", 1)],
        answer: A("Virus không có cấu tạo tế bào (không có màng tế bào, không có tế bào chất). (Cũng được: tự nó không sinh sản được, phải vào trong tế bào sống; nó không dinh dưỡng, không hô hấp, không bài tiết, không lớn lên.)",
          "Viruses are not made of cells (no cell membrane, no cytoplasm). (Also accepted: they cannot reproduce on their own – they must get inside a living cell; they do not feed, respire, excrete or grow.)",
          "Bài 4.2, ý 3: virus không có cấu tạo tế bào — không màng tế bào, không tế bào chất. Ý 7: tự mình virus không làm được gì, phải vào trong tế bào sống mới tạo được bản sao. Bài 4.1, ý 2: sinh vật có đủ bảy đặc trưng — virus thì không.",
          "Lesson 4.2, idea 3: viruses are not made of cells — no membrane, no cytoplasm. Idea 7: on its own a virus can do nothing; it must get inside a living cell to be copied. Lesson 4.1, idea 2: organisms show all seven characteristics — viruses do not."),
        scheme: [P("virus không phải tế bào / không có màng, tế bào chất — hoặc: không tự sinh sản / không ăn, hô hấp, lớn lên khi ở ngoài tế bào", "not made of cells / no membrane or cytoplasm — or: cannot reproduce by itself / does not feed, respire or grow outside a cell",
          ["not made of cells", "no cells", "not cells", "cell membrane", "cytoplasm", "on its own", "by itself", "outside", "respire", "grow", "feed", "không có tế bào", "không phải tế bào", "tế bào chất", "màng", "tự nó", "một mình", "hô hấp", "lớn lên"])] }
    ] },
    // ---------------- Q10 ----------------
    { id: "2Q10", topic: T("Phản ứng tạo ra kết tủa", "Reactions that make a precipitate"), items: [
      { id: "a", marks: 2, ask: T("Một số phản ứng hoá học tạo ra kết tủa. Điền hai chỗ trống: «Kết tủa được tạo ra khi hai chất phản ứng … tạo ra ít nhất một sản phẩm ….»",
          "Some chemical reactions make a precipitate. Fill in the two gaps: 'A precipitate is made when two … reactants make at least one … product.'"),
        think: [T("Trong các phản ứng tạo kết tủa ở bài 8.4, hai chất ban đầu ở dạng nào: chất rắn, hay dung dịch trong nước?", "In the precipitate reactions of lesson 8.4, what form are the two starting substances in: solids, or solutions in water?"),
          T("Sau phản ứng, hỗn hợp vẩn đục và có chất rắn lắng xuống. Chất đó có tan trong nước không? Từ nào tả điều đó (Mở rộng 5.4)?", "After the reaction the mixture goes cloudy and a solid settles out. Does that substance dissolve in water? Which word says so (Going further 5.4)?")],
        links: [L(8, "8.4", 10), X(8, "8.4"), X(5, "5.4")],
        answer: A("Kết tủa được tạo ra khi hai chất phản ứng tan được (soluble) tạo ra ít nhất một sản phẩm không tan (insoluble). (Chỗ 1 chấp nhận: đã hoà tan / ở dạng dung dịch; chỗ 2 chấp nhận: rắn, không tan.)",
          "A precipitate is made when two soluble reactants make at least one insoluble product. (Gap 1 also: dissolved / in solution; gap 2 also: solid that does not dissolve.)",
          "Bài 8.4, ý 11: kết tủa là chất rắn tạo thành khi trộn hai dung dịch — nên hai chất phản ứng đều tan trong nước. Mở rộng 8.4: kết tủa là chất rắn không tan, nên hỗn hợp vẩn đục rồi chất rắn lắng xuống. Mở rộng 5.4: chất hoà tan được trong nước là «soluble», không tan là «insoluble».",
          "Lesson 8.4, idea 11: a precipitate is a solid made when two solutions are mixed — so both reactants are dissolved in water. Going further 8.4: a precipitate is an insoluble solid, so the mixture goes cloudy and the solid settles. Going further 5.4: a substance that dissolves in water is soluble, one that does not is insoluble."),
        scheme: [P("chỗ 1: tan được (soluble) / đã hoà tan / dung dịch", "gap 1: soluble / dissolved / in solution", ["soluble", "dissolved", "solution", "aqueous", "tan được", "hoà tan", "hòa tan", "dung dịch"]),
          P("chỗ 2: không tan (insoluble) / rắn", "gap 2: insoluble / solid", ["insoluble", "not soluble", "solid", "không tan", "rắn"])] }
    ] },
    // ---------------- Q11 ----------------
    { id: "2Q11", topic: T("Vẽ sơ đồ mạch điện nối tiếp của Blessy", "Drawing Blessy's series circuit"),
      stim: [TXT("Blessy tả mạch điện của mình: «Mạch của mình là một mạch nối tiếp hoàn chỉnh, gồm: một bộ pin (battery of cells); hai bóng đèn; một công tắc đang đóng; một cái còi (buzzer); một đồng hồ đo dòng điện trong cả mạch.»",
          "Blessy describes her circuit: 'My circuit is a complete series circuit with: a battery of cells; two lamps; one closed switch; one buzzer; a meter to measure the current in the whole circuit.'"),
        SVG(Q11_BATTERY, "Bộ pin đã vẽ sẵn trên đề: hai pin nối với nhau bằng một đoạn nét đứt.", "The battery of cells already drawn on the paper: two cells joined by a dashed line.")], items: [
      { id: "a", marks: 4, ask: T("Vẽ mạch điện của Blessy bằng các kí hiệu chuẩn, bắt đầu từ bộ pin đã vẽ sẵn.", "Draw her circuit using standard electrical symbols, starting from the battery that is already drawn."),
        think: [T("Mạch nối tiếp chỉ có MỘT vòng: dòng điện đi qua lần lượt từng linh kiện. Liệt kê các kí hiệu em cần vẽ trên vòng đó.", "A series circuit has only ONE loop: the current passes through each component in turn. List the symbols you need to draw on that loop."),
          T("Đồng hồ đo dòng điện tên là gì, kí hiệu thế nào? Nó phải mắc nối tiếp hay song song (bài 9.3, ý 6)?", "What is the meter that measures current called, and what is its symbol? Must it be connected in series or in parallel (lesson 9.3, idea 6)?"),
          T("Kiểm tra: dây nối bằng đường thẳng, không có chỗ hở, không vẽ dây xuyên qua linh kiện; công tắc phải ở trạng thái ĐÓNG.", "Check: straight wires, no gaps, no wire drawn through a component; the switch must be CLOSED.")],
        links: [L(9, "9.2", 2), L(9, "9.2", 5), L(9, "9.3", 5), X(9, "9.2"), L(9, "9.2", 6)],
        answer: A("Một vòng kín duy nhất: bộ pin → bóng đèn (vòng tròn có dấu ×) → bóng đèn thứ hai → công tắc đóng (đoạn thẳng nối liền hai đầu) → còi (kí hiệu nửa vòng tròn) → ampe kế (vòng tròn có chữ A) → về bộ pin. Thứ tự các linh kiện trong vòng không quan trọng; dây thẳng, không có chỗ hở.",
          "One single closed loop: battery → lamp (circle with a cross) → second lamp → closed switch (a line joining both contacts) → buzzer (half-circle symbol) → ammeter (circle with A) → back to the battery. The order of the components in the loop does not matter; straight wires, no gaps.",
          "Bài 9.2, ý 3: các linh kiện có kí hiệu chuẩn dùng ở mọi nước; ý 6: công tắc đóng cho dòng điện chạy; ý 7: không để hở và không vẽ dây xuyên qua linh kiện. Mở rộng 9.2: còi có kí hiệu hình nửa vòng tròn. Bài 9.3, ý 2 và 6: dòng điện đo bằng ampe kế, luôn mắc nối tiếp. Mạch nối tiếp nên mọi thứ nằm trên một vòng duy nhất.",
          "Lesson 9.2, idea 3: components have standard symbols used in all countries; idea 6: a closed switch lets current flow; idea 7: no gaps and no wires through components. Going further 9.2: a buzzer has a half-circle symbol. Lesson 9.3, ideas 2 and 6: current is measured with an ammeter, always connected in series. It is a series circuit, so everything is in one single loop."),
        scheme: [P("hai kí hiệu bóng đèn đúng (vòng tròn có dấu ×)", "two correct lamp symbols (circle with a cross)", ["lamp", "cross", "bóng đèn", "đèn"]),
          P("kí hiệu công tắc ĐÓNG đúng", "correct CLOSED switch symbol", ["closed switch", "switch", "công tắc đóng", "công tắc"]),
          P("kí hiệu còi (buzzer) đúng", "correct buzzer symbol", ["buzzer", "còi", "chuông"]),
          P("kí hiệu ampe kế (vòng tròn có chữ A), mắc nối tiếp", "ammeter symbol (circle with A), in series", ["ammeter", "ampe kế", "circle with a"]),
          P("tất cả trên một vòng kín duy nhất (nối tiếp), không có chỗ hở", "everything in one single complete loop (series), no gaps", ["series", "one loop", "single loop", "no gaps", "nối tiếp", "một vòng", "không hở"])] }
    ] },
    // ---------------- Q12 ----------------
    { id: "2Q12", topic: T("Không khí là một hỗn hợp các chất khí", "The atmosphere is a mixture of gases"), items: [
      { id: "a", marks: 1, ask: T("(a) Trong không khí sạch và khô, nitrogen chiếm bao nhiêu phần trăm thể tích?", "(a) What is the percentage by volume of nitrogen in clean dry air?"),
        fields: [num("%", 78, 1, "%")],
        think: [T("Trong không khí có hai khí chính. Khí nào nhiều hơn: nitrogen hay oxygen?", "Air has two main gases. Which is there more of: nitrogen or oxygen?"),
          T("Oxygen chiếm khoảng một phần năm (21%), các khí khác chỉ khoảng 1%. Phần còn lại của 100% là nitrogen.", "Oxygen is about one fifth (21%) and the other gases only about 1%. The rest of the 100% is nitrogen.")],
        links: [L(2, "2.7", 6)],
        answer: A("Khoảng 78%.", "About 78%.",
          "Bài 2.7, ý 7: không khí là hỗn hợp gồm khoảng 78% nitrogen, 21% oxygen và 1% các khí khác (carbon dioxide, argon, hơi nước…). 100 − 21 − 1 = 78.",
          "Lesson 2.7, idea 7: air is a mixture of about 78% nitrogen, 21% oxygen and 1% other gases (carbon dioxide, argon, water vapour…). 100 − 21 − 1 = 78.") },
      { id: "b", marks: 2, ask: T("(b) Từ «hỗn hợp» (mixture) nghĩa là gì?", "(b) What is the meaning of the word mixture?"),
        think: [T("Một hỗn hợp có một chất hay nhiều chất? Nghĩ tới bột sắt trộn với bột lưu huỳnh ở bài 2.7.", "Does a mixture have one substance or more than one? Think of iron filings mixed with sulfur powder in lesson 2.7."),
          T("Trong hỗn hợp, các chất có liên kết hoá học với nhau như trong hợp chất không? Vì thế tách chúng ra có dễ không?", "In a mixture, are the substances chemically joined as in a compound? So is it easy to separate them?")],
        links: [L(2, "2.7", 5), L(2, "2.7", 3), L(5, "5.4", 0)],
        answer: A("Hỗn hợp gồm hai hay nhiều chất (nguyên tố hoặc hợp chất) trộn lẫn với nhau nhưng không liên kết hoá học với nhau; mỗi chất giữ tính chất riêng và có thể tách ra được.",
          "A mixture is two or more different substances (elements or compounds) mixed together but not chemically joined (combined); each keeps its own properties and they can be separated.",
          "Bài 2.7, ý 6: hỗn hợp không tinh khiết vì có nhiều loại hạt khác nhau trộn lẫn; ý 4: sắt và lưu huỳnh trộn lại vẫn giữ tính chất của mình và tách được bằng nam châm. Bài 5.4, ý 1: hỗn hợp gồm các chất không kết hợp hoá học, tách được nhờ tính chất khác nhau.",
          "Lesson 2.7, idea 6: a mixture is not pure because it has different kinds of particle mixed together; idea 4: mixed iron and sulfur keep their properties and can be separated with a magnet. Lesson 5.4, idea 1: mixtures contain substances that are not chemically combined and can be separated by their different properties."),
        scheme: [P("hai hay nhiều chất (khác nhau) trộn lẫn", "two or more (different) substances mixed together", ["two or more", "more than one", "different substances", "different kinds", "hai hay nhiều", "nhiều chất", "trộn"]),
          P("không liên kết / kết hợp hoá học với nhau (giữ tính chất riêng, tách được)", "not chemically joined / combined (keep their own properties, can be separated)", ["not chemically", "not joined", "not combined", "not bonded", "separated", "không liên kết", "không kết hợp", "tách"])] }
    ] },
    // ---------------- Q13 ----------------
    { id: "2Q13", topic: T("Nhiệt độ tăng khi trung hoà acid bằng kiềm", "The temperature rise when an acid is neutralised by an alkali"),
      stim: [TXT("Carlos khảo sát phản ứng trung hoà giữa một acid và một alkali (kiềm). Lần đầu, cậu: cho 50 cm³ acid vào cốc; đo nhiệt độ của acid; thêm 10 cm³ kiềm vào acid; khuấy; đo nhiệt độ cao nhất mà hỗn hợp đạt được. Cậu làm lại thêm bốn lần với thể tích kiềm khác nhau.",
          "Carlos investigates the neutralisation reaction between an acid and an alkali. In his first experiment he: adds 50 cm³ of acid to a beaker; measures the temperature of the acid; adds 10 cm³ of alkali to the acid; stirs the mixture; measures the highest temperature reached by the mixture. He repeats this four more times with different volumes of alkali."),
        { type: "table", caption: T("Bảng kết quả của Carlos (ô cuối để trống)", "Carlos's results table (the last box is blank)"),
          head: [T("thể tích kiềm thêm vào (cm³)", "volume of alkali added in cm³"), T("nhiệt độ của acid (°C)", "temperature of acid in °C"),
            T("nhiệt độ cao nhất của hỗn hợp (°C)", "highest temperature of mixture in °C"), T("độ tăng nhiệt độ (°C)", "change in temperature in °C")],
          rows: [[10, 21, 26, 5], [20, 21, 31, 10], [30, 22, 37, 15], [40, 21, 40, 19], [50, 23, 47, "……"]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Carlos dùng gì để đo nhiệt độ của acid, và dùng gì để đo thể tích của acid?", "(a) What does Carlos use to measure the temperature of the acid, and what does he use to measure the volume of the acid?"),
        fields: [txt(T("nhiệt độ", "temperature"), "thermometer", ["a thermometer", "digital thermometer", "temperature probe", "temperature sensor", "nhiệt kế", "nhiet ke"]),
          txt(T("thể tích", "volume"), "measuring cylinder", ["a measuring cylinder", "graduated cylinder", "measuring cylinders", "burette", "pipette", "ống đong", "ong dong", "ống đong chia độ"])],
        think: [T("Ở bài 2.2, khi đun nước, em đọc nhiệt độ bằng một ống thủy tinh có chất lỏng dâng lên khi nóng. Nó tên là gì?", "In lesson 2.2, when heating water, you read the temperature from a glass tube whose liquid rises when hot. What is it called?"),
          T("Cũng ở bài 2.2: để đo thể tích chất lỏng, em đọc vạch ở đáy mặt khum trong một ống hình trụ có chia vạch. Đó là gì? (Cốc thủy tinh không đủ chính xác.)", "Also in lesson 2.2: to measure the volume of a liquid you read the bottom of the meniscus in a tall marked cylinder. What is it? (A beaker is not accurate enough.)")],
        links: [L(2, "2.2", 6), L(2, "2.2", 5)],
        answer: A("Nhiệt độ: nhiệt kế (thermometer). Thể tích: ống đong (measuring cylinder). (Chấp nhận thêm cho thể tích: buret, pipet; không chấp nhận cốc thủy tinh.)",
          "Temperature: a thermometer. Volume: a measuring cylinder. (Also accepted for volume: burette, pipette; a beaker is not accepted.)",
          "Bài 2.2, ý 7: đo nhiệt độ bằng nhiệt kế — chất lỏng bên trong nở ra và dâng lên khi nóng; ý 6: đo thể tích chất lỏng bằng ống đong, đọc ở đáy mặt khum với mắt ngang tầm. Carlos cần đúng 50 cm³ acid và nhiệt độ của nó, nên dùng hai dụng cụ đo này.",
          "Lesson 2.2, idea 7: measure temperature with a thermometer — the liquid inside expands and rises when hot; idea 6: measure the volume of a liquid with a measuring cylinder, reading the bottom of the meniscus at eye level. Carlos needs exactly 50 cm³ of acid and its temperature, so he uses these two measuring instruments.") },
      { id: "b", marks: 1, ask: T("(b) Tính độ tăng nhiệt độ khi Carlos dùng 50 cm³ kiềm (điền vào ô trống của bảng).", "(b) Calculate the change in temperature when Carlos uses 50 cm³ of alkali (write it in the blank box of the table)."),
        fields: [num("", 24, 0, "°C")],
        think: [T("Xem các dòng trên: độ tăng nhiệt độ được tính từ hai cột nào? Thử với dòng 10 cm³.", "Look at the rows above: which two columns give the change in temperature? Try it on the 10 cm³ row."),
          T("Lấy nhiệt độ cao nhất trừ đi nhiệt độ ban đầu của acid ở dòng 50 cm³.", "Take the highest temperature minus the starting temperature of the acid in the 50 cm³ row.")],
        links: [L(2, "2.2", 9), L(8, "8.4", 8)],
        answer: A("Độ tăng nhiệt độ = 47 − 23 = 24 °C.", "Change in temperature = 47 − 23 = 24 °C.",
          "Bài 8.4, ý 9: phản ứng có thể toả nhiệt — ở đây trung hoà làm hỗn hợp nóng lên. Độ tăng = nhiệt độ cao nhất − nhiệt độ ban đầu, giống các dòng trên (26 − 21 = 5). Dòng 50 cm³: 47 − 23 = 24 °C. Chú ý acid lần này bắt đầu ở 23 °C, không phải 21 °C.",
          "Lesson 8.4, idea 9: a reaction can produce heat — here the neutralisation warms the mixture. Change = highest temperature − starting temperature, as in the rows above (26 − 21 = 5). For 50 cm³: 47 − 23 = 24 °C. Note that this time the acid started at 23 °C, not 21 °C.") },
      { id: "c", marks: 2, stim: [{ type: "svg", svg: Q13_GRID, caption: T("Lưới trống trên đề: trục ngang 0–60 (mỗi ô nhỏ 1), trục dọc 0–30 (mỗi ô nhỏ 0,5); các dòng chấm để ghi tên trục.", "The empty grid on the paper: horizontal axis 0–60 (each small square 1), vertical axis 0–30 (each small square 0.5); dotted lines for the axis labels.") }],
        ask: T("(c) Vẽ các kết quả lên lưới (vẽ trên giấy) và ghi tên hai trục.", "(c) Plot the results on the grid (on paper) and label the axes."),
        think: [T("Trục ngang đánh số 0–60, trục dọc 0–30. Cột nào trong bảng có giá trị từ 10 đến 50? Cột nào có giá trị từ 5 đến khoảng 25?", "The horizontal axis goes 0–60, the vertical axis 0–30. Which column of the table has values from 10 to 50? Which has values from 5 to about 25?"),
          T("Tên trục ghi đại lượng kèm đơn vị, giống tiêu đề cột trong bảng. Mỗi điểm vẽ bằng một dấu × nhỏ, gọn.", "An axis label gives the quantity and its unit, like the column heading in the table. Mark each point with a small, neat ×."),
          T("Đếm ô cẩn thận: trên trục dọc mỗi ô nhỏ chỉ là 0,5 °C. Đừng quên điểm em tính ở câu (b).", "Count squares carefully: on the vertical axis each small square is only 0.5 °C. Don't forget the point you worked out in (b).")],
        links: [X(6, "6.2"), L(3, "3.1", 11), L(2, "2.2", 9)],
        answer: A("Trục ngang: «thể tích kiềm thêm vào (cm³)»; trục dọc: «độ tăng nhiệt độ (°C)». Năm điểm: (10; 5), (20; 10), (30; 15), (40; 19), (50; 24), mỗi điểm chính xác tới nửa ô nhỏ.",
          "Horizontal axis: 'volume of alkali added in cm³'; vertical axis: 'change in temperature in °C'. Five points: (10, 5), (20, 10), (30, 15), (40, 19), (50, 24), each accurate to half a small square.",
          "Mở rộng 6.2: đặt đại lượng em thay đổi (thể tích kiềm) trên trục ngang, đại lượng em đo được (độ tăng nhiệt độ) trên trục dọc, ghi tên trục kèm đơn vị. Bài 3.1, ý 12: vẽ đồ thị khối lượng – trọng lượng theo cùng cách. Thang đo đã có sẵn trên lưới, nên chỉ cần đếm ô cho đúng.",
          "Going further 6.2: put the quantity you change (volume of alkali) on the horizontal axis and the quantity you measure (change in temperature) on the vertical axis, labelling each with its unit. Lesson 3.1, idea 12: the mass–weight graph is drawn the same way. The scales are already printed, so you only need to count squares correctly."),
        scheme: [P("ghi tên hai trục kèm đơn vị: thể tích kiềm (cm³) ở trục ngang, độ tăng nhiệt độ (°C) ở trục dọc", "both axes labelled with units: volume of alkali in cm³ (horizontal), change in temperature in °C (vertical)",
            ["volume", "change in temperature", "cm3", "cm³", "°c", "thể tích", "độ tăng", "nhiệt độ"]),
          P("vẽ đúng cả năm điểm (trong phạm vi nửa ô nhỏ)", "all five points plotted correctly (within half a small square)", ["points", "plotted", "plot", "điểm", "chấm"])] },
      { id: "d", marks: 1, ask: T("(d) Vẽ một đường thẳng phù hợp nhất (line of best fit).", "(d) Draw a straight line of best fit."),
        think: [T("Đường phù hợp nhất KHÔNG nối từng điểm. Dùng thước kẻ MỘT đường thẳng.", "A line of best fit does NOT join the dots. Use a ruler to draw ONE straight line."),
          T("Đặt thước sao cho các điểm nằm sát đường nhất, số điểm ở trên và ở dưới đường gần bằng nhau. Đường có nên đi gần gốc (0; 0) không: không thêm kiềm thì nhiệt độ tăng bao nhiêu?", "Place the ruler so the points lie as close to it as possible, with about as many above as below. Should it pass near (0, 0): with no alkali added, how much does the temperature rise?")],
        links: [X(6, "6.2"), L(3, "3.7", 10)],
        answer: A("Một đường thẳng kẻ bằng thước, đi qua (hoặc rất sát) các điểm, gần gốc (0; 0); điểm (40; 19) hơi nằm dưới đường. Không nối từng điểm.",
          "One straight line drawn with a ruler, through (or very close to) the points, passing near (0, 0); the point (40, 19) lies just below it. Not dot to dot.",
          "Mở rộng 6.2: đường phù hợp nhất là một đường thẳng kẻ bằng thước, số điểm hai bên gần bằng nhau, không nối từng điểm. Bài 3.7, ý 11: làm đường trơn nhất có thể. Các điểm ở đây gần như thẳng hàng và hướng về gốc tọa độ, vì không thêm kiềm thì không có phản ứng, nhiệt độ không tăng.",
          "Going further 6.2: a line of best fit is one straight line drawn with a ruler with about as many points on each side, not dot to dot. Lesson 3.7, idea 11: make the line as smooth as possible. These points lie almost in a straight line heading towards the origin, because with no alkali there is no reaction and no temperature rise."),
        scheme: [P("một đường thẳng (kẻ thước) đi sát mọi điểm, không nối từng điểm", "a single straight (ruled) line close to all the points, not dot to dot",
          ["straight", "ruler", "ruled", "close to", "through", "thẳng", "thước", "sát", "đi qua"])] },
      { id: "e", marks: 1, ask: T("(e) Mô tả quy luật giữa thể tích kiềm thêm vào và độ tăng nhiệt độ.", "(e) Describe the pattern between the volume of alkali added and the change in temperature."),
        think: [T("Đọc đồ thị từ trái sang phải: khi thể tích kiềm tăng, độ tăng nhiệt độ làm gì?", "Read the graph from left to right: as the volume of alkali increases, what does the change in temperature do?"),
          T("Viết theo mẫu «Thể tích … càng …, thì độ tăng nhiệt độ càng …». Nếu được, nói thêm mỗi 10 cm³ kiềm làm nhiệt độ tăng thêm khoảng bao nhiêu.", "Use the pattern 'The more …, the … the change in temperature'. If you can, add about how much more it rises for every 10 cm³ of alkali.")],
        links: [L(2, "2.2", 9), X(6, "6.2"), L(8, "8.4", 8)],
        answer: A("Thêm càng nhiều kiềm thì độ tăng nhiệt độ càng lớn (tỉ lệ thuận: cứ thêm 10 cm³ kiềm thì nhiệt độ tăng thêm khoảng 5 °C).",
          "The greater the volume of alkali added, the greater the change in temperature (directly proportional: about 5 °C more for every extra 10 cm³ of alkali).",
          "Bài 2.2, ý 10: mô tả đồ thị bằng câu «càng … thì càng …». Bài 8.4, ý 9: phản ứng toả nhiệt; thêm nhiều kiềm thì nhiều acid bị trung hoà hơn nên toả nhiều nhiệt hơn. Mở rộng 6.2: đường thẳng qua gốc tọa độ nghĩa là tỉ lệ thuận — gấp đôi thể tích (10 → 20 cm³) thì độ tăng nhiệt độ cũng gấp đôi (5 → 10 °C).",
          "Lesson 2.2, idea 10: describe a graph with 'the more …, the more …'. Lesson 8.4, idea 9: the reaction gives out heat; more alkali neutralises more acid, so more heat is released. Going further 6.2: a straight line through the origin means proportional — double the volume (10 → 20 cm³) and the change in temperature doubles too (5 → 10 °C)."),
        scheme: [P("thể tích kiềm tăng thì độ tăng nhiệt độ tăng (tỉ lệ thuận)", "as the volume of alkali increases the change in temperature increases (proportional)",
          ["increase", "greater", "more", "higher", "proportional", "tăng", "càng", "tỉ lệ thuận", "lớn hơn"])] }
    ] },
    // ---------------- Q14 ----------------
    { id: "2Q14", topic: T("Thả rơi quả bóng sắt và lông vũ trong ống kín", "Dropping an iron ball and a feather in sealed tubes"),
      stim: [TXT("Angelique khảo sát cách các vật rơi. Bạn ấy dùng một nam châm giữ một quả bóng sắt và một chiếc lông vũ ở mặt dưới một cái nắp:",
          "Angelique investigates how objects fall. She uses a magnet to hold an iron ball and a feather against the bottom of a lid:"),
        SVG(Q14_SETUP, "Nam châm (N ở trên, S ở dưới) đặt trên nắp; dưới nắp là chiếc lông vũ và quả bóng sắt bị nam châm giữ lại.", "A magnet (N at the top, S at the bottom) on the lid; under the lid the feather and the iron ball are held by the magnet."),
        TXT("Bạn ấy đậy nắp lên một ống để bịt kín ống, rồi bỏ nam châm ra để bóng và lông vũ cùng bắt đầu rơi. Bạn ấy làm lại với những chất khác nhau chứa trong ống kín, và chụp ảnh mỗi ống 0,5 s sau khi bỏ nam châm. Vị trí của bóng và lông vũ trong ảnh:",
          "She puts the lid on top of a tube to seal it, then removes the magnet so the ball and feather fall at the same time. She repeats this with different contents inside the sealed tube, and photographs each tube 0.5 s after removing the magnet. The positions of the ball and feather in the photos:"),
        SVG(Q14_TUBES, "Bốn ống A–D sau 0,5 s. A: lông vũ mới xuống một đoạn ngắn, bóng đã xuống gần đáy. B: bóng và lông vũ cùng ở đáy. C: lông vũ vẫn sát nắp, bóng ở khoảng giữa ống. D: lông vũ sát nắp, bóng chỉ mới xuống một chút.",
          "Four tubes A–D after 0.5 s. A: the feather has dropped a little, the ball is near the bottom. B: ball and feather are both at the bottom. C: the feather is still at the lid, the ball is about halfway down. D: the feather is at the lid, the ball has hardly moved.")], items: [
      { id: "a", marks: 1, ask: T("(a) Một ống là chân không (ống B — đề đã cho sẵn). Mỗi ống còn lại chứa không khí, dầu đặc hoặc nước. Chọn chất trong ống A, C và D.",
          "(a) One tube is a vacuum (tube B — given). The other tubes contain air, thick oil or water. Choose what tubes A, C and D contain."),
        fields: [mc(T("ống A", "tube A"), FLUID, 0), mc(T("ống C", "tube C"), FLUID, 2), mc(T("ống D", "tube D"), FLUID, 1)],
        think: [T("Chất trong ống càng «cản» vật chuyển động thì sau 0,5 s quả bóng càng đi được ít. Xếp ba ống theo quãng đường bóng đã rơi.", "The more the contents push against a moving object, the less far the ball falls in 0.5 s. Rank the three tubes by how far the ball has fallen."),
          T("Bây giờ xếp không khí, nước, dầu đặc: khuấy thìa trong chất nào dễ nhất, chất nào khó nhất?", "Now rank air, water and thick oil: which is easiest to stir a spoon through, and which is hardest?")],
        links: [L(3, "3.3", 5), X(3, "3.3")],
        answer: A("Ống A chứa không khí; ống C chứa nước; ống D chứa dầu đặc.", "Tube A contains air; tube C contains water; tube D contains thick oil.",
          "Bài 3.3, ý 6: vật chuyển động bị lực cản làm chậm lại; lực cản sinh ra vì vật phải đẩy các hạt ra khỏi đường đi. Dầu đặc cản nhiều nhất, rồi đến nước, không khí cản ít nhất. Trên hình, bóng ở D đi ít nhất (dầu đặc), ở C đi được nửa ống (nước), ở A gần chạm đáy (không khí).",
          "Lesson 3.3, idea 6: moving objects are slowed by a resisting force; it comes from having to push the particles out of the way. Thick oil resists most, then water, and air least. In the picture the ball in D has moved least (thick oil), in C about halfway (water), in A nearly to the bottom (air).") },
      { id: "b", marks: 2, ask: T("(b) Giải thích kết quả ở ống B (chân không).", "(b) Explain the results for tube B (the vacuum)."),
        think: [T("Trong ống B có hạt nào để cản bóng hay lông vũ không? Vậy còn lực nào tác dụng lên chúng?", "Are there any particles in tube B to push against the ball or the feather? So which force is left acting on them?"),
          T("Ở ống A lông vũ rơi chậm hơn bóng nhiều. Điều gì ở ống B đã khác, khiến hai vật rơi như nhau? (Mở rộng 3.3)", "In tube A the feather falls much more slowly than the ball. What is different in tube B, so the two fall together? (Going further 3.3)")],
        links: [L(3, "3.3", 6), L(3, "3.3", 5), X(3, "3.3")],
        answer: A("Bóng và lông vũ rơi cùng nhau và cùng tới đáy, vì trong chân không không có hạt không khí nên không có lực cản không khí. Lực duy nhất tác dụng lên chúng là lực hấp dẫn (trọng lượng), nên cả hai rơi nhanh như nhau.",
          "The ball and feather fall together and reach the bottom at the same time, because a vacuum has no air particles, so there is no air resistance. The only force on them is gravity (their weight), so both fall at the same rate.",
          "Bài 3.3, ý 7: chân không là khoảng không không có hạt nào; ý 6: lực cản không khí làm vật chậm lại. Mở rộng 3.3: trong không khí lông vũ rơi chậm vì lực cản gần bằng trọng lượng của nó; trong chân không không có lực cản, chỉ còn lực hấp dẫn, nên mọi vật thả cùng lúc chạm đáy cùng lúc — đúng như ống B.",
          "Lesson 3.3, idea 7: a vacuum is a space with no particles; idea 6: air resistance slows moving things. Going further 3.3: in air a feather falls slowly because air resistance nearly equals its weight; in a vacuum there is no air resistance, only gravity, so things dropped together land together — exactly as in tube B."),
        scheme: [P("trong chân không không có hạt (không khí) → không có lực cản không khí", "a vacuum has no (air) particles → no air resistance",
            ["no air resistance", "no air", "no particles", "no drag", "no resistance", "không có lực cản", "không có không khí", "không có hạt"]),
          P("chỉ còn lực hấp dẫn / trọng lượng, nên bóng và lông vũ rơi nhanh như nhau, cùng chạm đáy", "only gravity / weight acts, so ball and feather fall at the same rate and land together",
            ["only gravity", "gravity", "weight", "same rate", "same speed", "same time", "together", "lực hấp dẫn", "trọng lượng", "cùng lúc", "như nhau", "cùng nhau"])] }
    ] }
  ] });
})();
