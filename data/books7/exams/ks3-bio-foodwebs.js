// 📝 KS3 Biology topic questions (Access Tuition) — part "Food chains and webs" (KS3-Food-Chains-and-Webs QP + MS).
// Format: EXAM_GUIDE.md. Retold in our own words, with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Keys and scheme points follow the official mark scheme.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-bio"; });
  if (!ex) { ex = { id: "ks3-bio", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Sinh học — câu hỏi theo chủ đề", "KS3 Biology — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.",
    "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const w1 = [r1(x2 - 8 * Math.cos(a - 0.4)), r1(y2 - 8 * Math.sin(a - 0.4))], w2 = [r1(x2 - 8 * Math.cos(a + 0.4)), r1(y2 - 8 * Math.sin(a + 0.4))];
    return ln(r1(x1), r1(y1), r1(x2), r1(y2), " stroke-width='1.2'") + "<path d='M" + w1.join(",") + " L" + r1(x2) + "," + r1(y2) + " L" + w2.join(",") + "' fill='currentColor' stroke-width='1'/>";
  };
  // A food web: nodes { name: [x, y] } drawn as boxed words; edges [from, to] = arrows from the eaten to the eater
  const web = function (w, h, nodes, edges, size) {
    const fs = size || 12;
    const half = function (n) { return [n.length * fs * 0.29 + 6, fs * 0.5 + 4]; };
    let s = SVG0(w, h);
    Object.keys(nodes).forEach(function (n) {
      const p = nodes[n], hw = half(n);
      s += "<rect x='" + r1(p[0] - hw[0]) + "' y='" + r1(p[1] - hw[1]) + "' width='" + r1(2 * hw[0]) + "' height='" + r1(2 * hw[1]) + "' rx='3' stroke-width='1'/>" + tx(p[0], p[1] + fs * 0.35, n, "middle", fs);
    });
    const edge = function (p, q, hw, out) {   // point where the line p→q leaves the box round p (out) or enters the box round q
      const c = out ? p : q, dx = q[0] - p[0], dy = q[1] - p[1];
      const t = Math.min(dx ? hw[0] / Math.abs(dx) : 1e9, dy ? hw[1] / Math.abs(dy) : 1e9);
      return out ? [c[0] + dx * t, c[1] + dy * t] : [c[0] - dx * t, c[1] - dy * t];
    };
    edges.forEach(function (e) {
      const p = nodes[e[0]], q = nodes[e[1]];
      const a = edge(p, q, half(e[0]), true), b = edge(p, q, [half(e[1])[0] + 2, half(e[1])[1] + 2], false);
      s += arrow(a[0], a[1], b[0], b[1]);
    });
    return s + "</svg>";
  };
  const axes = function (ox, oy, w, h, xt, yt, fx, fy) {
    let s = arrow(ox, oy, ox + w, oy) + arrow(ox, oy, ox, oy - h);
    xt.forEach(function (t) { s += ln(fx(t), oy, fx(t), oy + 4) + tx(fx(t), oy + 16, t, "middle", 11); });
    yt.forEach(function (t) { s += ln(ox - 4, fy(t), ox, fy(t)) + tx(ox - 7, fy(t) + 4, t, "end", 11); });
    return s;
  };
  // Pyramids of numbers: widths listed from the bottom bar to the top bar, drawn centred
  const pyramids = function (w, h, list, k, bar) {
    let s = SVG0(w, h);
    list.forEach(function (p) {
      let y = p.y;
      p.widths.forEach(function (wd) {
        const ww = Math.max(2, wd * k);
        s += "<rect x='" + r1(p.x - ww / 2) + "' y='" + (y - bar) + "' width='" + r1(ww) + "' height='" + bar + "' stroke-width='1.2'/>";
        y -= bar;
      });
      s += tx(p.x, p.y + 16, p.label, "middle", 13, true);
    });
    return s + "</svg>";
  };

  // Q1: part of a grassland food web (as on the paper)
  const Q1_WEB = web(340, 226,
    { fox: [36, 18], owl: [222, 18], blackbird: [222, 74], rabbit: [36, 110], mouse: [126, 110], caterpillar: [296, 122], snail: [222, 150], grasses: [40, 206], dandelions: [222, 206] },
    [["grasses", "rabbit"], ["grasses", "mouse"], ["grasses", "snail"], ["dandelions", "rabbit"], ["dandelions", "snail"], ["dandelions", "caterpillar"],
      ["rabbit", "fox"], ["mouse", "fox"], ["rabbit", "owl"], ["mouse", "owl"], ["snail", "blackbird"], ["caterpillar", "blackbird"], ["blackbird", "owl"], ["caterpillar", "owl"]]);
  // Q1(d): graph paper with the dandelion bar already drawn; key: one square = 10 organisms
  const Q1_PAPER = (function () {
    const sq = 13, x0 = 14, y0 = 14, cols = 24, rows = 6;
    let s = SVG0(340, 104);
    for (let i = 0; i <= cols; i++) s += ln(x0 + i * sq, y0, x0 + i * sq, y0 + rows * sq, " stroke-width='0.5' stroke-opacity='0.55'");
    for (let j = 0; j <= rows; j++) s += ln(x0, y0 + j * sq, x0 + cols * sq, y0 + j * sq, " stroke-width='0.5' stroke-opacity='0.55'");
    s += "<rect x='" + (x0 + 2 * sq) + "' y='" + (y0 + 4 * sq) + "' width='" + 20 * sq + "' height='" + sq + "' fill='currentColor' fill-opacity='0.25' stroke-width='1.2'/>" + tx(x0 + 12 * sq, y0 + 5 * sq - 3, "dandelions", "middle", 11);
    s += ln(x0 + 12 * sq, y0 + 4 * sq, x0 + 12 * sq, y0 + 2, " stroke-width='0.8'") + ln(x0 + 12 * sq, y0 + 5 * sq, x0 + 12 * sq, y0 + rows * sq + 4, " stroke-width='0.8'");
    s += "<rect x='" + (x0 + 17 * sq) + "' y='" + (y0 + sq) + "' width='" + sq + "' height='" + sq + "' fill='currentColor' fill-opacity='0.25' stroke-width='1'/>" + tx(x0 + 18 * sq + 4, y0 + 2 * sq - 3, "= 10 organisms", "start", 11) + tx(x0 + 17 * sq, y0 + sq - 3, "Key", "start", 11, true);
    return s + "</svg>";
  })();

  // Q3: a snail and a slug (both with two pairs of feelers, the upper pair with eyes on stalks; only the snail has a shell)
  const Q3_SNAILS = (function () {
    let s = SVG0(340, 120);
    const body = function (x, flip) { return "<path d='M" + x + ",96 C" + (x + 30) + ",86 " + (x + 90) + ",84 " + (x + 120) + ",78 C" + (x + 134) + ",76 " + (x + 140) + ",86 " + (x + 132) + ",94 C" + (x + 100) + ",100 " + (x + 40) + ",102 " + x + ",96 Z' fill='currentColor' fill-opacity='0.1'/>" +
      "<path d='M" + (x + 124) + ",80 L" + (x + 136) + ",56 M" + (x + 128) + ",82 L" + (x + 146) + ",62 M" + (x + 132) + ",88 L" + (x + 146) + ",84 M" + (x + 130) + ",92 L" + (x + 144) + ",94'/>" +
      "<circle cx='" + (x + 136) + "' cy='56' r='2' fill='currentColor'/><circle cx='" + (x + 146) + "' cy='62' r='2' fill='currentColor'/>"; };
    s += body(10) + "<path d='M70,84 m-36,0 a36,32 0 1,1 72,0 Z' fill='currentColor' fill-opacity='0.12'/>" +
      "<path d='M70,74 m-6,0 a6,6 0 1,1 12,0 a12,12 0 1,1 -24,0 a20,19 0 1,1 40,2'/>" + tx(70, 18, "snail", "middle", 13, true);
    s += body(180) + "<ellipse cx='272' cy='82' rx='22' ry='7' fill='currentColor' fill-opacity='0.2'/>" + tx(250, 18, "slug", "middle", 13, true);
    return s + "</svg>";
  })();
  // Q3(c): the boxes to complete — "plants" and three empty boxes
  const Q3_BOXES = (function () {
    let s = SVG0(340, 100);
    s += "<rect x='8' y='38' width='84' height='26' rx='3'/>" + tx(50, 56, "plants", "middle", 13);
    s += "<rect x='126' y='38' width='84' height='26' rx='3'/><rect x='244' y='14' width='88' height='26' rx='3'/><rect x='244' y='62' width='88' height='26' rx='3'/>";
    return s + "</svg>";
  })();

  // Q4: part of a food web in the sea around Antarctica
  const Q4_WEB = web(340, 236,
    { "leopard seal": [170, 16], penguin: [40, 128], squid: [118, 82], cod: [212, 120], "crabeater seal": [276, 150], krill: [170, 182], "tiny 'plants'": [170, 226] },
    [["tiny 'plants'", "krill"], ["krill", "penguin"], ["krill", "squid"], ["krill", "leopard seal"], ["krill", "cod"], ["krill", "crabeater seal"],
      ["squid", "penguin"], ["squid", "leopard seal"], ["penguin", "leopard seal"], ["cod", "leopard seal"]]);

  // Q5(c): breeding pairs of great tits in the wood, 1950–1988
  const Q5_TITS = (function () {
    const v = [32, 32, 20, 21, 31, 28, 24, 50, 28, 38, 50, 87, 43, 39, 57, 46, 46, 33, 33, 39, 29, 47, 37, 39, 26, 32, 13, 30, 24, 18, 29, 39, 27, 45, 37, 30, 34, 34, 48];
    const fx = function (y) { return 70 + (y - 1950) * 6.6; }, fy = function (n) { return 190 - n * 1.9; };
    let s = SVG0(340, 230);
    s += axes(70, 190, 268, 180, [1950, 1960, 1970, 1980], [0, 20, 40, 60, 80], fx, fy);
    for (let y = 1955; y <= 1985; y += 10) s += ln(fx(y), 190, fx(y), 194);
    s += "<polyline points='" + v.map(function (n, i) { return r1(fx(1950 + i)) + "," + r1(fy(n)); }).join(" ") + "' stroke-width='1.4'/>";
    s += tx(26, 90, "number", "middle", 10, true) + tx(26, 102, "of breeding", "middle", 10, true) + tx(26, 114, "pairs of", "middle", 10, true) + tx(26, 126, "great tits", "middle", 10, true);
    s += tx(200, 222, "year", "middle", 12, true);
    return s + "</svg>";
  })();

  // Q6: part of a food web in a pond
  const Q6_WEB = web(340, 226,
    { perch: [150, 16], "midge larva": [60, 80], "diving beetle": [250, 80], "water flea": [60, 146], "pond snail": [250, 146], "tiny algae": [60, 210], waterweed: [250, 210] },
    [["tiny algae", "water flea"], ["tiny algae", "pond snail"], ["waterweed", "pond snail"], ["water flea", "midge larva"], ["water flea", "diving beetle"],
      ["pond snail", "diving beetle"], ["midge larva", "perch"], ["diving beetle", "perch"]]);

  // Q7: part of a food web in a wood
  const Q7_WEB = (function () {
    const s = web(340, 250,
      { weasels: [44, 16], stoats: [170, 16], sparrowhawks: [290, 16], "blue tits": [150, 96], "great tits": [256, 96], "wood mice": [44, 166], aphids: [170, 166], caterpillars: [290, 166], "oak trees": [170, 220] },
      [["oak trees", "wood mice"], ["oak trees", "aphids"], ["oak trees", "great tits"], ["oak trees", "caterpillars"], ["wood mice", "weasels"], ["wood mice", "stoats"],
        ["aphids", "blue tits"], ["aphids", "great tits"], ["caterpillars", "blue tits"], ["caterpillars", "great tits"],
        ["blue tits", "weasels"], ["blue tits", "stoats"], ["blue tits", "sparrowhawks"], ["great tits", "weasels"], ["great tits", "stoats"], ["great tits", "sparrowhawks"]]);
    return s.replace("</svg>", tx(170, 244, "(buds, flowers, fruits, leaves, seeds)", "middle", 11) + "</svg>");
  })();
  // Q7(d) and Q8: four pyramids of numbers each (as on the paper)
  const Q7_PYR = pyramids(340, 100, [
    { x: 42, y: 74, label: "A", widths: [155, 68, 32, 6] }, { x: 126, y: 74, label: "B", widths: [8, 51, 25, 155] },
    { x: 210, y: 74, label: "C", widths: [27, 155, 57, 6] }, { x: 294, y: 74, label: "D", widths: [155, 60, 10, 93] }], 0.48, 12);
  const Q8_PYR = pyramids(340, 100, [
    { x: 42, y: 74, label: "A", widths: [18, 260, 43, 8] }, { x: 126, y: 74, label: "B", widths: [225, 42, 12, 68] },
    { x: 210, y: 74, label: "C", widths: [6, 70, 175, 68] }, { x: 294, y: 74, label: "D", widths: [175, 128, 42, 10] }], 0.29, 12);

  const ABCD = ["A", "B", "C", "D"];
  const ROOT_ALL = ["water", "h2o", "moisture", "nước", "minerals", "mineral", "mineral salts", "salts", "nutrients", "muối khoáng", "khoáng chất", "chất khoáng", "chất dinh dưỡng", "oxygen"];
  const ROOT_GROUPS = [["water", "h2o", "moisture", "nước"], ["minerals", "mineral", "mineral salts", "salts", "nutrients", "muối khoáng", "khoáng chất", "chất khoáng", "chất dinh dưỡng"], ["oxygen"]];
  const KRILL_ONLY = ["crabeater seal", "crabeater seals", "crabeater", "hải cẩu ăn cua", "cod", "fish", "cá tuyết", "cá", "squid", "squids", "mực", "con mực"];
  const KRILL_GROUPS = [["crabeater seal", "crabeater seals", "crabeater", "hải cẩu ăn cua"], ["cod", "fish", "cá tuyết", "cá"], ["squid", "squids", "mực", "con mực"]];

  ex.parts.push({ id: "foodwebs", order: 5, title: T("Chuỗi và lưới thức ăn", "Food chains and webs"),
    paper: T("Bỏ câu 2(a), 3(b), 3(d): ngoài chương trình lớp 7 (hướng của lực, ma sát, thích nghi ngụy trang).",
      "Skipped 2(a), 3(b) and 3(d): beyond Stage 7 (direction of a force, friction, camouflage as an adaptation)."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "FWQ1", topic: T("Lưới thức ăn ở đồng cỏ", "A grassland food web"),
      stim: [SVG(Q1_WEB, "Một phần lưới thức ăn ở đồng cỏ (vẽ lại theo đề). Mũi tên chỉ từ sinh vật bị ăn tới sinh vật ăn nó.", "Part of a grassland food web (redrawn from the paper). Arrows point from the eaten to the eater.")], items: [
      { id: "a", marks: 1, ask: T("(a) Một năm nọ số ốc sên ở đồng cỏ tăng lên. Vì sao điều đó có thể làm số sâu bướm (caterpillar) cũng tăng?", "(a) One year the number of snails increased. How could more snails cause the caterpillar population to increase?"),
        think: [T("Tìm một con vật ăn cả ốc sên lẫn sâu bướm.", "Find one animal that eats both snails and caterpillars."),
          T("Khi có nhiều ốc sên, con vật đó ăn nhiều ốc hơn — vậy nó ăn sâu bướm nhiều hơn hay ít hơn? (Chỉ nói «nó ăn nhiều ốc hơn» thì chưa đủ.)", "With more snails around, it eats more snails — so does it eat more or fewer caterpillars? ('It eats more snails' alone is not enough.)")],
        links: [X(7, "7.2"), L(7, "7.2", 8)],
        answer: A("Chim sáo đen (blackbird) ăn nhiều ốc sên hơn nên ăn ít sâu bướm hơn; ít sâu bị ăn nên số sâu bướm tăng.",
          "Blackbirds eat more snails, so they eat fewer caterpillars; fewer caterpillars are eaten, so their number increases.",
          "Bài 7.2, ý 9: các chuỗi nối với nhau qua cách ăn thành lưới. Mở rộng 7.2: khi một loài thay đổi số lượng, các loài nối với nó thay đổi theo; kẻ săn mồi ăn nhiều thứ có thể chuyển sang thứ khác. Blackbird ăn cả ốc sên và sâu bướm: có nhiều ốc thì nó ăn ốc thay cho sâu.",
          "Lesson 7.2, idea 9: chains link together through feeding into a web. Going further 7.2: when one species changes in number, linked species change too; a predator that eats many things can switch. Blackbirds eat both snails and caterpillars: with more snails they eat snails instead of caterpillars."),
        scheme: [P("chim sáo đen ăn nhiều ốc hơn nên ăn ít sâu bướm hơn", "blackbirds eat more snails so they eat fewer caterpillars", ["fewer caterpillars", "instead", "less caterpillars", "ít sâu", "thay cho", "thay vì", "ăn ít sâu"])] },
      { id: "b", marks: 2, ask: T("(b) Người ta dùng thuốc diệt ốc sên để giảm số ốc. Sau một thời gian, mỗi con cú chứa nhiều thuốc độc hơn mỗi con ốc. Giải thích vì sao.", "(b) Snail poison is used to control snails. After some time each owl contains more poison than each snail. Explain why."),
        think: [T("Lần theo lưới: thuốc độc đi từ ốc sên lên tới cú qua con vật nào?", "Follow the web: through which animal does the poison get from the snails up to the owl?"),
          T("Một con chim ăn bao nhiêu ốc trong đời? Một con cú ăn bao nhiêu con chim? Thuốc có bị đào thải khỏi cơ thể không? (Chỉ nói «cú to hơn» thì không được điểm.)", "How many snails does one bird eat in its life? How many birds does one owl eat? Is the poison got rid of by the body? ('Owls are bigger' does not score.)")],
        links: [L(7, "7.4", 9), X(7, "7.4")],
        answer: A("Chim sáo đen ăn rất nhiều ốc có thuốc, rồi cú ăn rất nhiều chim sáo đen. Thuốc không bị phân huỷ hay thải ra mà tích lại trong cơ thể, nên càng lên cao trong chuỗi thức ăn thuốc càng đậm đặc.",
          "Blackbirds eat many poisoned snails, and owls eat many blackbirds. The poison is not broken down or excreted but builds up in their bodies, so it becomes more concentrated at each step up the food chain.",
          "Bài 7.4, ý 10: DDT không bị phân huỷ hết trong cơ thể con vật nên đi theo chuỗi thức ăn. Mở rộng 7.4: vì con vật ăn rất nhiều con mồi, chất độc dồn lại nhiều nhất ở cuối chuỗi — tích luỹ sinh học. Chuỗi ở đây: ốc → chim sáo đen → cú.",
          "Lesson 7.4, idea 10: DDT is not fully broken down in an animal's body, so it passes along the food chain. Going further 7.4: because an animal eats many prey, the poison builds up most at the end of the chain — bioaccumulation. Here the chain is snail → blackbird → owl."),
        scheme: [P("chim sáo đen ăn (nhiều) ốc, cú ăn (nhiều) chim sáo đen", "blackbirds eat (many) snails, owls eat (many) blackbirds", ["blackbird", "eat many", "eats many", "sáo đen", "ăn nhiều"]),
          P("thuốc tích luỹ / đậm đặc dần lên chuỗi (không bị thải ra)", "the poison accumulates / becomes more concentrated up the chain (not excreted)", ["concentrat", "accumulat", "build up", "builds up", "not excreted", "persist", "tích luỹ", "tích lũy", "dồn lại", "đậm đặc", "không thải"])] },
      { id: "c", marks: 2, ask: T("(c) Một nhà khoa học muốn ước tính số cây bồ công anh (dandelion) trên cả đồng cỏ. Mô tả cách dùng một khung vuông 1 m² (quadrat) để làm việc này.", "(c) A scientist wants to estimate the number of dandelions on the whole grassland. Describe how to use a 1 m² quadrat to do this."),
        think: [T("Không thể đếm hết từng cây. Đặt khung ở đâu, mấy lần, và đếm gì trong khung?", "You cannot count every plant. Where do you put the frame, how many times, and what do you count inside it?"),
          T("Có được số cây trung bình trên 1 m² rồi, làm sao đổi ra số cây trên cả đồng cỏ? (Muốn đủ 2 điểm phải có bước này.)", "Once you have the average per 1 m², how do you get the number for the whole field? (Both marks need this step.)")],
        links: [X(7, "7.2"), L(8, "8.3", 9)],
        answer: A("Đặt (tung) khung 1 m² ngẫu nhiên ở nhiều chỗ trên đồng cỏ, đếm số cây bồ công anh trong khung mỗi lần, tính trung bình số cây trên 1 m², rồi nhân với diện tích cả đồng cỏ (m²).",
          "Put (throw) the 1 m² quadrat down at random in many places, count the dandelions inside each time, work out the average per 1 m², then multiply by the area of the whole grassland (in m²).",
          "Mở rộng 7.2: ước tính số cây bằng cách đặt khung 1 m² ngẫu nhiên nhiều lần, đếm, lấy trung bình trên 1 m² rồi nhân với diện tích. Bài 8.3, ý 10: làm lặp lại và lấy giá trị trung bình cho kết quả đáng tin hơn.",
          "Going further 7.2: estimate plant numbers by placing a 1 m² quadrat at random many times, counting, finding the average per 1 m² and multiplying by the area. Lesson 8.3, idea 10: repeats and a mean make results more trustworthy."),
        scheme: [P("đặt khung ngẫu nhiên, đếm số cây trong khung (nhiều lần, lấy trung bình)", "place the quadrat at random and count the dandelions in it (several times, find an average)", ["random", "throw", "count", "several", "average", "mean", "ngẫu nhiên", "đếm", "nhiều lần", "trung bình"]),
          P("nhân với diện tích cả đồng cỏ", "multiply by the total area of the grassland", ["multiply", "times the area", "total area", "whole area", "nhân với", "diện tích"])] },
      { id: "d", marks: 2, stim: [{ type: "table", caption: T("Số lượng của một chuỗi thức ăn trong lưới", "Numbers for one food chain from the web"),
          head: [T("sinh vật", "organism"), T("số lượng", "number")], rows: [["dandelions", 200], ["rabbits", 20], ["foxes", 4]] },
        SVG(Q1_PAPER, "Giấy kẻ ô trên đề: thanh «dandelions» đã vẽ sẵn; chú thích: 1 ô = 10 sinh vật.", "The paper's graph paper: the dandelions bar is drawn; key: one square = 10 organisms.")],
        ask: T("(d) Vẽ tiếp tháp số lượng (pyramid of numbers) cho chuỗi thức ăn này lên giấy kẻ ô, và ghi tên mỗi con vật.", "(d) Complete the pyramid of numbers for this food chain on the graph paper and label each animal."),
        think: [T("Con nào ăn bồ công anh, con nào ăn con đó? Thanh của chúng chồng lên theo thứ tự nào?", "Which animal eats the dandelions, and which eats that one? In what order are their bars stacked?"),
          T("Đổi số lượng ra số ô: 1 ô = 10 sinh vật. Thanh bồ công anh dài bao nhiêu ô? Vậy hai thanh kia dài bao nhiêu ô? Vẽ chúng cân giữa.", "Turn numbers into squares: 1 square = 10 organisms. How many squares long is the dandelion bar? So how long are the other two? Centre them.")],
        links: [X(7, "7.2"), L(7, "7.2", 3)],
        answer: A("Trên thanh dandelions (20 ô) vẽ thanh rabbits dài 2 ô (20 ÷ 10), rồi trên cùng thanh foxes dài 0,4 ô (4 ÷ 10); các thanh cân giữa và ghi tên.",
          "On top of the dandelions bar (20 squares) draw a rabbits bar 2 squares long (20 ÷ 10), then on top a foxes bar 0.4 of a square long (4 ÷ 10); centre the bars and label them.",
          "Mở rộng 7.2: tháp số lượng vẽ mỗi bậc thành một thanh ngang có độ rộng theo số cá thể, sinh vật sản xuất ở dưới cùng. Bài 7.2, ý 4: mũi tên chỉ hướng năng lượng truyền: dandelions → rabbits → foxes. Với 1 ô = 10: 200 → 20 ô, 20 → 2 ô, 4 → 0,4 ô.",
          "Going further 7.2: a pyramid of numbers draws each stage as a horizontal bar as wide as the number of organisms, producer at the bottom. Lesson 7.2, idea 4: arrows show energy passing: dandelions → rabbits → foxes. With 1 square = 10: 200 → 20 squares, 20 → 2 squares, 4 → 0.4 square."),
        scheme: [P("đúng thứ tự từ dưới lên: dandelions, rabbits, foxes, có ghi tên", "bars labelled in the right order: dandelions, rabbits, foxes (bottom to top)", ["rabbits", "foxes", "order", "label", "thỏ", "cáo", "thứ tự"]),
          P("đúng độ dài: rabbits 2 ô, foxes 0,4 ô", "correct sizes: rabbits 2 squares, foxes 0.4 square", ["2 squares", "0.4", "0,4", "2 ô", "0,4 ô", "two squares"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "FWQ2", topic: T("Củ cải, giòi và bọ cánh cộc", "Turnips, maggots and rove beetles"),
      stim: [TXT("Giòi rễ (root maggots) ăn củ cải và làm hỏng rễ của nó. Rễ bị hỏng thì lớn kém.", "Root maggots eat turnips and damage their roots. Damaged roots do not grow very well.")], items: [
      { id: "b", marks: 2, distinct: true, groups: ROOT_GROUPS,
        ask: T("(b) Hoàn thành câu: «Rễ bị hỏng không hút được nhiều … và … từ đất.»", "(b) Complete the sentence: 'Damaged roots cannot take up as much … and … from the soil.'"),
        fields: [txt("1", "water", ROOT_ALL), txt("2", "minerals", ROOT_ALL)],
        think: [T("Nghĩ tới các tế bào ở mặt ngoài rễ (bài 1.3, ý 10): chúng hấp thụ gì từ đất?", "Think of the cells on the outside of a root (lesson 1.3, idea 10): what do they take in from the soil?"),
          T("Mở rộng 1.3 kể thêm một thứ nữa có sẵn trong đất. Đừng viết «thức ăn» — cây không lấy thức ăn từ đất.", "Going further 1.3 names one more thing found in the soil. Do not write 'food' — plants do not take food from the soil.")],
        links: [L(1, "1.3", 9), X(1, "1.3")],
        answer: A("Rễ bị hỏng không hút được nhiều nước (water) và muối khoáng (minerals) từ đất.", "Damaged roots cannot take up as much water and minerals from the soil.",
          "Bài 1.3, ý 10: tế bào lông hút ở mặt ngoài rễ hấp thụ nước từ đất; Mở rộng 1.3: chúng hút cả nước lẫn muối khoáng hoà tan, và hình dạng dài mảnh làm tăng diện tích bề mặt. Rễ bị giòi ăn mất phần ngoài nên hút được ít hơn.",
          "Lesson 1.3, idea 10: root hair cells on the outside of the root absorb water from the soil; Going further 1.3: they take in both water and dissolved mineral salts, and their long thin shape gives a large surface area. Roots eaten by maggots lose that outer part, so they take up less.") },
      { id: "c", marks: 1, stim: [TXT("Một chuỗi thức ăn: turnip (củ cải) → maggots (giòi) → rove beetle (bọ cánh cộc).", "A food chain: turnip → maggots → rove beetle.")],
        ask: T("(c) Từ nào mô tả con bọ cánh cộc?", "(c) Which word describes a rove beetle?"),
        fields: [mc("", [T("herbivore (động vật ăn thực vật)", "herbivore"), T("predator (kẻ săn mồi)", "predator"), T("prey (con mồi)", "prey"), T("producer (sinh vật sản xuất)", "producer")], 1)],
        think: [T("Đọc mũi tên: bọ cánh cộc ăn gì? Thứ đó là thực vật hay động vật?", "Read the arrow: what does the rove beetle eat? Is that a plant or an animal?"),
          T("Trong chuỗi này có con nào ăn bọ cánh cộc không? Vậy nó là bên đi săn hay bên bị săn?", "Does anything in this chain eat the rove beetle? So is it the hunter or the hunted?")],
        links: [L(7, "7.2", 7), L(7, "7.2", 6), X(7, "7.2")],
        answer: A("predator (kẻ săn mồi).", "predator.",
          "Bài 7.2, ý 8: động vật bắt, giết và ăn động vật khác là kẻ săn mồi. Bọ cánh cộc ăn giòi (một con vật), và trong chuỗi này không có gì ăn nó — nên nó không phải con mồi, không ăn thực vật, không tự tạo thức ăn.",
          "Lesson 7.2, idea 8: an animal that catches, kills and eats other animals is a predator. The rove beetle eats maggots (animals), and nothing in this chain eats it — so it is not prey, not a plant-eater and not a food-maker.") },
      { id: "d1", marks: 1, ask: T("(d)(i) Cây củ cải tự tạo thức ăn nhờ năng lượng ánh sáng. Bộ phận nào của cây tạo ra thức ăn?", "(d)(i) Turnip plants make their own food using light energy. Which part of a plant makes the food?"),
        fields: [txt("", "leaf", ["leaves", "the leaves", "lá", "lá cây", "chloroplast", "chloroplasts", "lục lạp", "chlorophyll", "diệp lục", "stem"])],
        think: [T("Bộ phận nào của cây hứng nhiều ánh sáng nhất và thường có màu xanh?", "Which part of the plant catches the most light and is usually green?"),
          T("Bài 1.3, ý 11 nói nơi có các tế bào chuyên tạo thức ăn. Đó là bộ phận nào?", "Lesson 1.3, idea 11 says where the cells that make food are. Which part is it?")],
        links: [L(1, "1.3", 10), L(1, "1.1", 5), L(7, "7.2", 2)],
        answer: A("Lá (leaf / leaves).", "The leaf (leaves).",
          "Bài 1.3, ý 11: tế bào mô giậu ở lá tạo thức ăn bằng quang hợp; bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn. Lá rộng, mỏng, hứng ánh sáng và chứa nhiều lục lạp.",
          "Lesson 1.3, idea 11: palisade cells in the leaf make food by photosynthesis; lesson 1.1, idea 6: chloroplasts are where a plant makes food. Leaves are broad and thin, catch light and are full of chloroplasts.") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Cây củ cải dùng thức ăn dự trữ (trong củ) để làm gì?", "(d)(ii) What will the turnip plant use its stored food for?"),
        think: [T("Nhớ bảy đặc trưng của sinh vật (MRS GREN). Đặc trưng nào cần «nguyên liệu» để làm thêm tế bào mới?", "Recall the seven characteristics of life (MRS GREN). Which one needs 'building material' to make new cells?"),
          T("Một cách khác: thức ăn được phân giải trong tế bào để giải phóng thứ gì (bài 4.1, ý 9)?", "Another way: food is broken down in cells to release what (lesson 4.1, idea 9)?")],
        links: [L(4, "4.1", 3), L(4, "4.1", 8), L(7, "7.2", 2)],
        answer: A("Để lớn lên (tạo tế bào mới), hoặc để hô hấp giải phóng năng lượng (ví dụ để sống qua mùa đông).", "For growth (making new cells), or for energy through respiration (e.g. to survive the winter).",
          "Bài 4.1, ý 4: mọi sinh vật đều lớn lên; ý 9: hô hấp phân giải thức ăn trong tế bào để cung cấp năng lượng. Bài 7.2, ý 3: cây tự tạo thức ăn và dự trữ ở rễ, thân, quả, lá — củ cải chính là rễ dự trữ.",
          "Lesson 4.1, idea 4: every organism grows; idea 9: respiration breaks food down in cells to release energy. Lesson 7.2, idea 3: plants make food and store it in roots, stems, fruits and leaves — a turnip is a storage root."),
        scheme: [P("để lớn lên / tạo tế bào mới, hoặc để có năng lượng (hô hấp)", "for growth / new cells, or for energy (respiration)", ["grow", "growth", "new cells", "energy", "respiration", "lớn", "sinh trưởng", "tế bào mới", "năng lượng", "hô hấp"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "FWQ3", topic: T("Ốc sên, sên trần và chim ăn ốc", "Snails, slugs and the birds that eat them"),
      stim: [SVG(Q3_SNAILS, "Một con ốc sên và một con sên trần (vẽ lại theo đề).", "A snail and a slug (redrawn from the paper).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Nhìn hình, nêu một điểm ốc sên và sên trần khác nhau.", "(a)(i) From the drawings, give one way the snail and the slug are different."),
        think: [T("So từng phần cơ thể, từ đầu tới đuôi. Con nào mang một thứ trên lưng mà con kia không có?", "Compare body parts from head to tail. Which one carries something on its back that the other lacks?"),
          T("Kích thước không được tính — hãy chọn một đặc điểm (bộ phận) nhìn thấy được.", "Size does not count — choose a feature (body part) you can see.")],
        links: [L(4, "4.5", 2), L(4, "4.4", 4)],
        answer: A("Ốc sên có vỏ, sên trần không có vỏ.", "The snail has a shell; the slug has no shell.",
          "Bài 4.5, ý 3: phân biệt sinh vật bằng đặc điểm nhìn thấy được mà ai nhìn cũng trả lời giống nhau. Đặc điểm rõ nhất trong hình là cái vỏ xoắn trên lưng ốc sên.",
          "Lesson 4.5, idea 3: tell organisms apart by visible features everyone would answer the same way. The clearest one in the drawing is the coiled shell on the snail's back."),
        scheme: [P("ốc sên có vỏ / sên trần không có vỏ", "the snail has a shell / the slug has none", ["shell", "vỏ"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nêu một điểm ốc sên và sên trần giống nhau.", "(a)(ii) Give one way the snail and the slug are the same."),
        think: [T("Nhìn phần đầu của cả hai: chúng có những «sợi» gì giống nhau? Mắt nằm ở đâu?", "Look at both heads: what 'stalks' do they share? Where are the eyes?"),
          T("Cũng có thể so cách di chuyển, có chân hay không, cơ thể khô hay ướt. (Kích thước không được tính.)", "You could also compare how they move, whether they have legs, whether the body is dry or slimy. (Size does not count.)")],
        links: [L(4, "4.5", 2), L(4, "4.4", 4)],
        answer: A("Cả hai đều có râu (tua cảm giác), mắt nằm trên cuống; (cũng đúng: cơ thể mềm, ướt nhớt, không có chân, bò bằng một «chân» cơ).",
          "Both have feelers (tentacles), with eyes on stalks; (also right: soft slimy body, no legs, move on one muscular foot).",
          "Bài 4.5, ý 3: chọn đặc điểm nhìn thấy được. Trong hình, cả hai có hai cặp râu, cặp trên mang mắt; cơ thể dài, mềm, không chân.",
          "Lesson 4.5, idea 3: choose visible features. In the drawing both have two pairs of feelers, the upper pair carrying eyes; both have long, soft bodies with no legs."),
        scheme: [P("đều có râu / mắt trên cuống / cơ thể mềm, nhớt / không có chân", "both have feelers (tentacles) / stalked eyes / soft slimy body / no legs", ["antenna", "tentacle", "feeler", "horn", "stalk", "eyes", "slimy", "mucus", "no legs", "foot", "râu", "xúc tu", "cuống", "mắt", "nhớt", "không có chân"])] },
      { id: "c", marks: 2, stim: [TXT("Ốc sên là động vật ăn thực vật (herbivore). Chim hét (thrush) và chim sáo đen (blackbird) ăn ốc sên.", "Snails are herbivores. Thrushes and blackbirds eat snails."),
        SVG(Q3_BOXES, "Các ô trên đề: «plants» và ba ô trống.", "The boxes on the paper: 'plants' and three empty boxes.")],
        ask: T("(c) Hoàn thành lưới thức ăn: viết tên vào ba ô trống và vẽ mũi tên nối plants, snails, thrushes, blackbirds.", "(c) Complete the food web: write names in the three empty boxes and draw arrows linking plants, snails, thrushes and blackbirds."),
        think: [T("Ai ăn thực vật? Con đó vào ô giữa. Hai ô bên phải dành cho ai?", "Who eats the plants? That goes in the middle box. Who goes in the two boxes on the right?"),
          T("Mũi tên chỉ từ con bị ăn tới con ăn nó (hướng năng lượng truyền). Cần đủ ba mũi tên.", "Arrows point from the one eaten to the one that eats it (the way energy passes). You need all three arrows.")],
        links: [X(7, "7.2"), L(7, "7.2", 8), L(7, "7.2", 3)],
        answer: A("Ô giữa: snails; hai ô bên phải: thrushes và blackbirds (thứ tự nào cũng được). Mũi tên: plants → snails; snails → thrushes; snails → blackbirds.",
          "Middle box: snails; the two right-hand boxes: thrushes and blackbirds (either order). Arrows: plants → snails; snails → thrushes; snails → blackbirds.",
          "Bài 7.2, ý 4: mũi tên trong chuỗi thức ăn chỉ hướng năng lượng truyền; Mở rộng 7.2: đọc mũi tên là «được ăn bởi», vẽ ngược chiều là lỗi hay gặp. Ốc ăn thực vật, hai loài chim ăn ốc — chuỗi tách thành hai nhánh ở ốc.",
          "Lesson 7.2, idea 4: arrows in a food chain show the direction energy passes; Going further 7.2: read an arrow as 'is eaten by'; drawing it backwards is a common mistake. Snails eat plants and both birds eat snails — the chain branches at the snail."),
        scheme: [P("đúng vị trí: snails ở giữa, thrushes và blackbirds ở hai ô bên phải", "organisms in the right places: snails in the middle, thrushes and blackbirds on the right", ["snail", "middle", "thrush", "blackbird", "ốc", "ở giữa", "chim hét", "sáo đen"]),
          P("đủ ba mũi tên đúng chiều: plants → snails → thrushes, snails → blackbirds", "all three arrows the right way: plants → snails, snails → thrushes, snails → blackbirds", ["arrow", "plants → snails", "mũi tên", "đúng chiều"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "FWQ4", topic: T("Lưới thức ăn ở biển quanh Nam Cực", "A food web in the sea around Antarctica"),
      stim: [SVG(Q4_WEB, "Một phần lưới thức ăn ở biển quanh Nam Cực (vẽ lại theo đề, không theo tỉ lệ).", "Part of a food web in the sea around Antarctica (redrawn from the paper, not to scale).")], items: [
      { id: "a", marks: 2, stimShows: true, distinct: true, groups: KRILL_GROUPS,
        ask: T("(a) Dựa vào lưới thức ăn, kể tên hai con vật CHỈ ăn krill (loài tôm nhỏ ở biển).", "(a) From the food web, name two animals that ONLY eat krill."),
        fields: [txt("1", "squid", KRILL_ONLY), txt("2", "cod", KRILL_ONLY)],
        think: [T("Với mỗi con vật, đếm số mũi tên đi VÀO nó. Con chỉ có đúng một mũi tên vào, xuất phát từ krill, là con chỉ ăn krill.", "For each animal, count the arrows coming IN to it. One with exactly one arrow in, from krill, eats only krill."),
          T("Cẩn thận: chim cánh cụt và hải cẩu báo cũng ăn krill, nhưng còn ăn thêm con khác.", "Careful: the penguin and the leopard seal eat krill too, but they also eat something else.")],
        links: [L(7, "7.2", 8), X(7, "7.2")],
        answer: A("Hai trong ba con: squid (mực), cod (cá tuyết), crabeater seal (hải cẩu ăn cua).", "Any two of: squid, cod, crabeater seal.",
          "Bài 7.2, ý 9: trong lưới thức ăn, mỗi mũi tên đi vào một con vật là một thứ nó ăn. Mực, cá tuyết và hải cẩu ăn cua mỗi con chỉ có một mũi tên vào, từ krill; chim cánh cụt còn ăn mực, hải cẩu báo ăn nhiều thứ.",
          "Lesson 7.2, idea 9: in a food web, each arrow into an animal is one thing it eats. Squid, cod and crabeater seal each have just one arrow in, from krill; the penguin also eats squid and the leopard seal eats many things.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Từ nào mô tả thực vật trong một lưới thức ăn?", "(b)(i) Which word describes the plants in a food web?"),
        fields: [mc("", [T("producers (sinh vật sản xuất)", "producers"), T("predators (kẻ săn mồi)", "predators"), T("herbivores (động vật ăn thực vật)", "herbivores"), T("carnivores (động vật ăn thịt)", "carnivores")], 0)],
        think: [T("Thực vật lấy thức ăn từ đâu — ăn sinh vật khác hay tự làm ra?", "Where do plants get food — by eating others or by making it?")],
        links: [L(7, "7.2", 4), L(7, "7.2", 2)],
        answer: A("producers (sinh vật sản xuất).", "producers.",
          "Bài 7.2, ý 3: thực vật dùng năng lượng ánh sáng để tự tạo thức ăn; ý 5: sinh vật đầu tiên của chuỗi thức ăn là sinh vật sản xuất.",
          "Lesson 7.2, idea 3: plants use light energy to make their own food; idea 5: the first organism in a food chain is the producer.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Krill là những con vật nhỏ ăn «thực vật» tí hon. Từ nào mô tả krill trong lưới thức ăn?", "(b)(ii) Krill are small animals that eat tiny plants. Which word describes krill in the food web?"),
        fields: [mc("", [T("producers (sinh vật sản xuất)", "producers"), T("predators (kẻ săn mồi)", "predators"), T("herbivores (động vật ăn thực vật)", "herbivores"), T("carnivores (động vật ăn thịt)", "carnivores")], 2)],
        think: [T("Krill ăn gì: thực vật hay động vật? Gọi tên kiểu ăn đó.", "What do krill eat: plants or animals? Name that way of feeding.")],
        links: [L(7, "7.2", 6), L(7, "7.2", 5)],
        answer: A("herbivores (động vật ăn thực vật).", "herbivores.",
          "Bài 7.2, ý 7: sinh vật tiêu thụ chỉ ăn thực vật là động vật ăn thực vật. Krill chỉ ăn «thực vật» tí hon nên là động vật ăn thực vật.",
          "Lesson 7.2, idea 7: consumers that eat only plants are herbivores. Krill eat only tiny plants, so they are herbivores.") },
      { id: "c1", marks: 1, ask: T("(c)(i) Hải cẩu ăn cua (crabeater seal) ăn krill. Ngư dân đánh bắt rất nhiều krill. Số krill giảm sẽ ảnh hưởng thế nào tới số hải cẩu ăn cua?", "(c)(i) Crabeater seals eat krill. Fishermen catch large amounts of krill. How would fewer krill affect the number of crabeater seals?"),
        think: [T("Krill là thức ăn của loài hải cẩu này. Ít thức ăn hơn thì loài đó sinh sôi hay thiếu đói?", "Krill are this seal's food. With less food, does the seal population thrive or go hungry?")],
        links: [X(7, "7.2"), L(7, "7.2", 11)],
        answer: A("Số hải cẩu ăn cua sẽ giảm (một số chết đói vì thiếu thức ăn).", "The number of crabeater seals would decrease (some would starve).",
          "Mở rộng 7.2: con mồi giảm thì kẻ săn mồi thiếu thức ăn và giảm theo. Bài 7.2, ý 12: lưới thức ăn là mô hình cho thấy các sinh vật phụ thuộc nhau về thức ăn.",
          "Going further 7.2: when prey decrease, their predators run short of food and decrease too. Lesson 7.2, idea 12: a food web models how organisms depend on each other for food."),
        scheme: [P("số hải cẩu giảm / một số chết", "it would decrease / fewer seals / some would die", ["decrease", "fewer", "go down", "die", "giảm", "ít hơn", "chết"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Hải cẩu báo (leopard seal) cũng ăn krill. Vì sao krill giảm sẽ ảnh hưởng tới hải cẩu ăn cua sớm hơn hải cẩu báo?", "(c)(ii) Leopard seals also eat krill. Why would fewer krill affect the crabeater seals sooner than the leopard seals?"),
        think: [T("Đếm số mũi tên đi vào mỗi loài hải cẩu: mỗi loài ăn bao nhiêu thứ?", "Count the arrows going into each seal: how many kinds of food does each eat?"),
          T("Khi krill hiếm, loài nào còn món khác để ăn? («Có nhiều thức ăn hơn» chung chung chưa đủ — hãy nói rõ.)", "When krill are scarce, which seal still has other food? ('They have more food' is not enough — be specific.)")],
        links: [X(7, "7.2"), L(7, "7.2", 8)],
        answer: A("Hải cẩu báo còn ăn các con vật khác (mực, cá tuyết, chim cánh cụt), còn hải cẩu ăn cua chỉ ăn krill.",
          "Leopard seals also eat other animals (squid, cod, penguins), while crabeater seals eat only krill.",
          "Mở rộng 7.2: loài chỉ ăn đúng một thứ bị ảnh hưởng sớm và mạnh nhất, loài ăn nhiều thứ có thể chuyển sang thứ khác. Trong lưới, hải cẩu báo có bốn mũi tên đi vào, hải cẩu ăn cua chỉ có một.",
          "Going further 7.2: a species that eats only one thing is affected soonest and most; one that eats many things can switch. In the web the leopard seal has four arrows in, the crabeater seal just one."),
        scheme: [P("hải cẩu báo ăn cả con khác (mực, cá, chim cánh cụt) / hải cẩu ăn cua chỉ ăn krill", "leopard seals eat other animals (squid, fish, penguins) / crabeater seals only eat krill", ["other", "penguin", "squid", "cod", "fish", "only eat krill", "only krill", "con khác", "chim cánh cụt", "chỉ ăn krill", "thứ khác"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "FWQ5", topic: T("Chim bạc má lớn, diều hâu và thuốc trừ sâu trong rừng", "Great tits, sparrowhawks and insecticide in a wood"),
      stim: [TXT("Các nhà khoa học nghiên cứu một khu rừng lớn trong nhiều năm. Một chuỗi thức ăn trong rừng: oak trees (cây sồi) → winter moth caterpillars (sâu bướm đêm) → great tits (chim bạc má lớn) → sparrowhawks (diều hâu).",
        "Scientists studied a large wood over many years. One food chain in the wood: oak trees → winter moth caterpillars → great tits → sparrowhawks.")], items: [
      { id: "a", marks: 2, ask: T("(a) Vẽ tháp số lượng cho chuỗi thức ăn này.", "(a) Draw a pyramid of numbers for this food chain."),
        think: [T("Một cây sồi to nuôi được bao nhiêu con sâu: ít hơn hay nhiều hơn số cây sồi rất nhiều?", "One big oak tree feeds how many caterpillars: far fewer or far more than the number of oaks?"),
          T("Từ sâu trở lên: mỗi con chim ăn rất nhiều sâu, mỗi con diều hâu ăn nhiều chim. Vậy các thanh phía trên thay đổi độ rộng thế nào?", "From caterpillars up: each bird eats many caterpillars, each hawk eats many birds. So how do the upper bars change in width?")],
        links: [X(7, "7.2"), L(7, "7.2", 3)],
        answer: A("Bốn thanh xếp chồng: dưới cùng thanh cây sồi hẹp; thanh sâu bướm phía trên rộng hơn nhiều; rồi thanh chim bạc má hẹp hơn; trên cùng thanh diều hâu hẹp nhất.",
          "Four stacked bars: a narrow oak-tree bar at the bottom; a much wider caterpillar bar above it; then a narrower great-tit bar; and the narrowest sparrowhawk bar on top.",
          "Mở rộng 7.2: tháp số lượng vẽ mỗi bậc thành thanh rộng theo số cá thể; một cây rất to nuôi được hàng nghìn sâu bọ nên thanh thứ hai rộng hơn thanh đáy. Từ đó trở lên, mỗi con vật ăn nhiều con mồi nên số lượng giảm dần.",
          "Going further 7.2: a pyramid of numbers draws each stage as a bar as wide as its number; one very large tree feeds thousands of insects, so the second bar is wider than the bottom one. From there up, each animal eats many prey, so numbers get smaller."),
        scheme: [P("thanh thứ hai (sâu bướm) rộng hơn thanh đáy (cây sồi)", "the second bar (caterpillars) is wider than the first (oak trees)", ["wider", "caterpillar", "more caterpillars", "rộng hơn", "sâu"]),
          P("ba thanh trên hẹp dần (sâu > chim bạc má > diều hâu)", "the top three bars get narrower (caterpillars > great tits > sparrowhawks)", ["narrower", "smaller", "fewer", "get less", "hẹp dần", "nhỏ dần", "ít dần"])] },
      { id: "b1", marks: 2, stim: [TXT("Thuốc trừ sâu được phun lên cánh đồng gần rừng; gió thổi một ít vào rừng.", "Insecticide was sprayed on fields near the wood; the wind blew some into the wood.")],
        ask: T("(b)(i) Trong chuỗi trên, diều hâu chứa thuốc trừ sâu đậm đặc nhất. Giải thích vì sao.", "(b)(i) In this food chain the sparrowhawks contained the highest concentration of insecticide. Explain why."),
        think: [T("Thuốc đi vào chuỗi ở đâu, và đi lên bậc trên bằng cách nào?", "Where does the insecticide enter the chain, and how does it move up a step?"),
          T("Mỗi con ở bậc trên ăn bao nhiêu con ở bậc dưới? Thuốc có bị đào thải khỏi cơ thể không?", "How many animals from the step below does each one eat? Is the insecticide got rid of by the body?")],
        links: [L(7, "7.4", 9), X(7, "7.4")],
        answer: A("Sâu ăn lá có thuốc; mỗi con chim bạc má ăn rất nhiều sâu, mỗi con diều hâu ăn rất nhiều chim bạc má. Thuốc không dễ bị thải ra khỏi cơ thể (bền), nên đậm đặc dần ở mỗi bậc và nhiều nhất ở diều hâu.",
          "Caterpillars take in the insecticide; each great tit eats lots of caterpillars and each sparrowhawk eats lots of great tits. The insecticide is not easily got rid of from the body (it is persistent), so it becomes more concentrated at each level, most in the sparrowhawks.",
          "Bài 7.4, ý 10: DDT không bị phân huỷ hết trong cơ thể nên đi theo chuỗi thức ăn. Mở rộng 7.4: vì con vật ăn rất nhiều con mồi, chất độc dồn lại nhiều nhất ở cuối chuỗi (tích luỹ sinh học). Diều hâu ở cuối chuỗi này.",
          "Lesson 7.4, idea 10: DDT is not fully broken down in the body, so it travels along the food chain. Going further 7.4: because an animal eats many prey, the poison builds up most at the end of the chain (bioaccumulation). Sparrowhawks are at the end of this chain."),
        scheme: [P("mỗi con ở bậc trên ăn rất nhiều con có thuốc ở bậc dưới (diều hâu ăn nhiều chim bạc má…)", "each animal eats lots of poisoned prey from the level below (a sparrowhawk eats many great tits…)", ["eats lots", "eat many", "eats many", "lots of", "ăn nhiều", "rất nhiều"]),
          P("thuốc không bị thải ra / bền, nên đậm đặc dần ở mỗi bậc", "not easily eliminated / persistent, so it concentrates at each level", ["concentrat", "accumulat", "persist", "not eliminated", "not excreted", "build up", "tích luỹ", "tích lũy", "đậm đặc", "không thải", "dồn lại"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Thuốc trừ sâu có thể làm số diều hâu giảm. Nêu một lí do khác có thể làm số diều hâu giảm.", "(b)(ii) Insecticides could make the sparrowhawk population fall. Give one other reason it might fall."),
        think: [T("Diều hâu sống được nhờ những gì: thức ăn, chỗ ở, sức khoẻ…? Thiếu cái nào cũng có thể làm chúng giảm.", "What do sparrowhawks need to survive: food, a home, good health…? Losing any of these could make them fall."),
          T("Nhìn chuỗi thức ăn: nếu con mồi của diều hâu giảm thì sao?", "Look at the chain: what if the sparrowhawks' prey decreased?")],
        links: [X(7, "7.2"), L(7, "7.2", 0)],
        answer: A("Ví dụ: ít chim bạc má hơn (thiếu thức ăn); bệnh tật; mất nơi sống (chặt rừng); thời tiết, khí hậu thay đổi; có thêm kẻ săn mồi.",
          "For example: fewer great tits (lack of food); disease; loss of habitat; climate change; new predators.",
          "Mở rộng 7.2: con mồi giảm thì kẻ săn mồi thiếu thức ăn và giảm theo. Bài 7.2, ý 1: sinh vật sống cùng nhau ảnh hưởng lẫn nhau trong môi trường — bệnh, mất nơi ở hay thay đổi khí hậu cũng làm số lượng giảm.",
          "Going further 7.2: when prey decrease, predators run short of food and decrease too. Lesson 7.2, idea 1: organisms living together affect each other in their environment — disease, habitat loss or climate change can also cut numbers."),
        scheme: [P("thiếu thức ăn (ít chim bạc má) / bệnh / mất nơi ở / khí hậu thay đổi / thêm kẻ săn mồi", "lack of food (fewer great tits) / disease / less habitat / climate change / new predators", ["food", "fewer great tits", "disease", "habitat", "climate", "predator", "thức ăn", "bệnh", "nơi ở", "khí hậu", "kẻ săn mồi"])] },
      { id: "c1", marks: 1, stim: [SVG(Q5_TITS, "Số cặp chim bạc má lớn làm tổ trong rừng, 1950–1988 (vẽ lại theo đề).", "Number of breeding pairs of great tits in the wood, 1950–1988 (redrawn from the paper).")],
        ask: T("(c)(i) Dùng đồ thị, đoán năm nào trong rừng có lẽ có ít diều hâu nhất. Bằng chứng trên đồ thị là gì?", "(c)(i) Use the graph to suggest the year when there were probably fewest sparrowhawks. What is the evidence from the graph?"),
        think: [T("Diều hâu ăn chim bạc má. Khi có rất ít diều hâu, chim bạc má sẽ thế nào?", "Sparrowhawks eat great tits. When there are very few sparrowhawks, what happens to the great tits?"),
          T("Tìm năm có điểm đặc biệt nhất trên đường đồ thị, ghi cả năm lẫn điều em thấy. (Cũng có một cách nghĩ ngược lại được chấp nhận — xem đáp án.)", "Find the year with the most striking point on the line, and give both the year and what you see. (One opposite line of reasoning is also accepted — see the answer.)")],
        links: [X(7, "7.2"), L(2, "2.2", 9)],
        answer: A("Năm 1961 (chấp nhận 1960–1962), vì lúc đó số chim bạc má cao nhất. (Cũng được chấp nhận: năm 1976 — chấp nhận 1975–1977 — vì số chim bạc má thấp nhất.)",
          "1961 (1960–1962 accepted), because the number of great tits was highest. (Also accepted: 1976 — 1975–1977 — because the number of great tits was lowest.)",
          "Mở rộng 7.2: kẻ săn mồi giảm thì con mồi tăng; con mồi giảm thì kẻ săn mồi thiếu thức ăn. Đồ thị có đỉnh rất cao (khoảng 87 cặp) năm 1961 và đáy thấp nhất (khoảng 13 cặp) năm 1976 — bằng chứng phải gồm cả năm và điều nhìn thấy.",
          "Going further 7.2: fewer predators means more prey; fewer prey means the predators run short of food. The graph has a very high peak (about 87 pairs) in 1961 and its lowest point (about 13 pairs) in 1976 — the answer needs both the year and what is seen."),
        scheme: [P("năm 1961 vì số chim bạc má cao nhất (hoặc 1976 vì thấp nhất) — cần cả năm và bằng chứng", "1961 because great tits were highest (or 1976 because they were lowest) — year and evidence both needed", ["1961", "1960", "1962", "1976", "1975", "1977", "highest", "lowest", "cao nhất", "thấp nhất"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Giải thích lập luận cho câu trả lời ở (c)(i).", "(c)(ii) Explain the reasoning for your answer to (c)(i)."),
        think: [T("Nếu em chọn đỉnh: ít diều hâu thì điều gì xảy ra với số chim bị ăn?", "If you chose the peak: with few sparrowhawks, what happens to the number of birds eaten?"),
          T("Nếu em chọn đáy: ít chim bạc má thì diều hâu có đủ thức ăn không?", "If you chose the lowest point: with few great tits, do the sparrowhawks have enough food?")],
        links: [X(7, "7.2"), L(7, "7.2", 7)],
        answer: A("Với 1961: ít diều hâu nên ít chim bạc má bị ăn, số chim tăng vọt. (Với 1976: quá ít chim bạc má nên diều hâu không đủ thức ăn và giảm.)",
          "For 1961: few sparrowhawks, so fewest great tits were eaten and their number shot up. (For 1976: so few great tits that there was not enough food for the sparrowhawks.)",
          "Bài 7.2, ý 8: diều hâu là kẻ săn mồi, chim bạc má là con mồi của nó. Mở rộng 7.2: kẻ săn mồi giảm thì con mồi tăng; con mồi giảm thì kẻ săn mồi thiếu thức ăn và giảm theo.",
          "Lesson 7.2, idea 8: sparrowhawks are predators and great tits their prey. Going further 7.2: fewer predators means more prey; fewer prey means predators run short of food and decrease."),
        scheme: [P("ít diều hâu → ít chim bạc má bị ăn (hoặc: ít chim bạc má → diều hâu thiếu thức ăn)", "few sparrowhawks → fewest great tits eaten (or: few great tits → not enough food for sparrowhawks)", ["eaten", "not enough food", "less food", "food", "bị ăn", "thiếu thức ăn", "không đủ thức ăn"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "FWQ6", topic: T("Lưới thức ăn trong ao", "A pond food web"),
      stim: [SVG(Q6_WEB, "Một phần lưới thức ăn trong ao (vẽ lại theo đề, không theo tỉ lệ).", "Part of a food web in a pond (redrawn from the paper, not to scale).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Số tảo nhỏ và rong nước (waterweed) trong ao tăng lên. Điều đó ảnh hưởng thế nào tới số ốc ao và bọ chét nước (water flea)?", "(a)(i) The numbers of tiny algae and waterweed increase. What effect will this have on the numbers of pond snails and water fleas?"),
        think: [T("Ốc ao và bọ chét nước ăn gì? Theo các mũi tên đi vào chúng.", "What do pond snails and water fleas eat? Follow the arrows into them."),
          T("Thức ăn nhiều hơn thì loài ăn nó thường thế nào?", "With more food, what usually happens to the animals that eat it?")],
        links: [X(7, "7.2"), L(7, "7.2", 8)],
        answer: A("Số ốc ao và bọ chét nước sẽ tăng (vì có nhiều thức ăn hơn).", "The numbers of pond snails and water fleas will increase (more food).",
          "Mở rộng 7.2: thức ăn tăng thì loài ăn nó thường tăng. Trong lưới, ốc ao ăn tảo và rong; bọ chét nước ăn tảo — thức ăn của cả hai đều tăng.",
          "Going further 7.2: more food usually means more of the animals that eat it. In the web, pond snails eat algae and waterweed; water fleas eat algae — both get more food."),
        scheme: [P("chúng sẽ tăng lên", "they will increase", ["increase", "more", "go up", "rise", "tăng", "nhiều hơn"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Người ta thả thêm cá rô (perch) vào ao. Số ấu trùng muỗi (midge larvae) và bọ lặn (diving beetles) sẽ thế nào?", "(a)(ii) More perch are put into the pond. What will happen to the numbers of midge larvae and diving beetles?"),
        think: [T("Theo mũi tên: cá rô ăn những con nào?", "Follow the arrows: what do the perch eat?"),
          T("Kẻ săn mồi nhiều hơn thì con mồi của nó tăng hay giảm? (Viết về số lượng, đừng chỉ viết «chúng bị ăn».)", "More predators — do their prey increase or decrease? (Write about numbers, not just 'they get eaten'.)")],
        links: [X(7, "7.2"), L(7, "7.2", 7)],
        answer: A("Số ấu trùng muỗi và bọ lặn sẽ giảm (vì bị nhiều cá rô ăn hơn).", "The numbers of midge larvae and diving beetles will decrease (more of them are eaten).",
          "Bài 7.2, ý 8: kẻ săn mồi ăn con mồi. Mở rộng 7.2: kẻ săn mồi tăng thì con mồi giảm. Hai mũi tên đi vào cá rô xuất phát từ ấu trùng muỗi và bọ lặn — chúng là con mồi của cá rô.",
          "Lesson 7.2, idea 8: predators eat prey. Going further 7.2: more predators means fewer prey. The two arrows into the perch come from the midge larvae and diving beetles — they are the perch's prey."),
        scheme: [P("chúng sẽ giảm", "they will decrease", ["decrease", "fewer", "go down", "fall", "less", "giảm", "ít hơn"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Dựa vào lưới thức ăn, kể tên một kẻ săn mồi.", "(b)(i) From the food web, name one predator."),
        think: [T("Kẻ săn mồi là con vật ăn con vật khác. Tìm một con có mũi tên đi vào xuất phát từ một con vật (không phải từ tảo, rong).", "A predator is an animal that eats other animals. Find one with an arrow coming in from an animal (not from algae or waterweed).")],
        links: [L(7, "7.2", 7)],
        answer: A("Một trong: perch (cá rô), midge larva (ấu trùng muỗi), diving beetle (bọ lặn).", "Any one of: perch, midge larva, diving beetle.",
          "Bài 7.2, ý 8: động vật bắt, giết, ăn động vật khác là kẻ săn mồi. Cá rô ăn ấu trùng muỗi và bọ lặn; ấu trùng muỗi ăn bọ chét nước; bọ lặn ăn bọ chét nước và ốc ao.",
          "Lesson 7.2, idea 8: an animal that catches, kills and eats other animals is a predator. Perch eat midge larvae and diving beetles; midge larvae eat water fleas; diving beetles eat water fleas and pond snails."),
        scheme: [P("perch / midge larva / diving beetle", "perch / midge larva / diving beetle", ["perch", "midge", "diving beetle", "beetle", "cá rô", "ấu trùng", "bọ lặn"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Kể tên con mồi của kẻ săn mồi em vừa chọn.", "(b)(ii) Name the prey of the predator you chose."),
        think: [T("Lần theo mũi tên đi VÀO kẻ săn mồi của em: nó xuất phát từ con vật nào?", "Trace the arrow going INTO your predator: which animal does it come from?")],
        links: [L(7, "7.2", 7), X(7, "7.2")],
        answer: A("Con mồi phải khớp với kẻ săn mồi: cá rô → ấu trùng muỗi hoặc bọ lặn; ấu trùng muỗi → bọ chét nước; bọ lặn → bọ chét nước hoặc ốc ao.",
          "The prey must match the predator: perch → midge larva or diving beetle; midge larva → water flea; diving beetle → water flea or pond snail.",
          "Bài 7.2, ý 8: con vật bị kẻ săn mồi ăn là con mồi của nó. Mở rộng 7.2: mũi tên chỉ từ con bị ăn tới con ăn nó, nên con mồi nằm ở đầu kia của mũi tên đi vào kẻ săn mồi.",
          "Lesson 7.2, idea 8: the animal a predator eats is its prey. Going further 7.2: arrows point from the eaten to the eater, so the prey is at the other end of an arrow into the predator."),
        scheme: [P("con mồi đúng của kẻ săn mồi đã chọn", "a correct prey of the chosen predator", ["midge", "diving beetle", "water flea", "pond snail", "ấu trùng", "bọ lặn", "bọ chét", "ốc"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Viết một chuỗi thức ăn đầy đủ kết thúc bằng cá rô: … → … → … → perch.", "(b)(iii) Write one complete food chain ending with perch: … → … → … → perch."),
        think: [T("Bắt đầu từ một sinh vật sản xuất ở hàng dưới cùng của lưới.", "Start with a producer on the bottom row of the web."),
          T("Mỗi bước phải đi theo đúng một mũi tên trên hình, và cần bốn sinh vật.", "Every step must follow an arrow in the drawing, and you need four organisms.")],
        links: [L(7, "7.2", 4), L(7, "7.2", 3), X(7, "7.2")],
        answer: A("Ví dụ: tiny algae → water flea → midge larva → perch. (Cũng đúng: algae → water flea → diving beetle → perch; algae → pond snail → diving beetle → perch; waterweed → pond snail → diving beetle → perch.)",
          "For example: tiny algae → water flea → midge larva → perch. (Also right: algae → water flea → diving beetle → perch; algae → pond snail → diving beetle → perch; waterweed → pond snail → diving beetle → perch.)",
          "Bài 7.2, ý 5: chuỗi thức ăn bắt đầu bằng sinh vật sản xuất; ý 4: mũi tên chỉ hướng năng lượng truyền. Mở rộng 7.2: ở ao hồ, tảo cũng là sinh vật sản xuất.",
          "Lesson 7.2, idea 5: a food chain starts with a producer; idea 4: arrows show the direction energy passes. Going further 7.2: in ponds, algae are producers too."),
        scheme: [P("chuỗi bốn sinh vật đúng mũi tên, bắt đầu bằng tảo hoặc rong, kết thúc ở cá rô", "a four-organism chain following the arrows, starting with algae or waterweed, ending with perch", ["algae", "waterweed", "tảo", "rong"])] }
    ] },
    // ---------------- Q7 ----------------
    { id: "FWQ7", topic: T("Lưới thức ăn trong rừng sồi", "A food web in an oak wood"),
      stim: [SVG(Q7_WEB, "Một phần lưới thức ăn trong rừng (vẽ lại theo đề). Mũi tên chỉ hướng năng lượng truyền.", "Part of a food web in a wood (redrawn from the paper). Arrows show the direction of energy flow."),
        TXT("Chỉ dùng thông tin trên hình để trả lời (a) và (b).", "Use only the information in the diagram for (a) and (b).")], items: [
      { id: "a", marks: 2, ask: T("(a) Kể tên một động vật ăn thực vật (herbivore) và một động vật ăn tạp (omnivore).", "(a) Name one herbivore and one omnivore."),
        think: [T("Động vật ăn thực vật: chỉ có mũi tên đi vào từ cây sồi. Có ba con như vậy.", "A herbivore has arrows in only from the oak trees. There are three like that."),
          T("Động vật ăn tạp: có mũi tên đi vào cả từ cây sồi lẫn từ con vật. Kiểm tra từng loài chim.", "An omnivore has arrows in from the oak trees AND from animals. Check each bird.")],
        links: [L(7, "7.2", 6), X(7, "7.2")],
        answer: A("Động vật ăn thực vật: wood mouse (chuột rừng), aphid (rệp) hoặc caterpillar (sâu bướm). Động vật ăn tạp: great tit (chim bạc má lớn).",
          "Herbivore: wood mouse, aphid or caterpillar. Omnivore: great tit.",
          "Bài 7.2, ý 7: động vật chỉ ăn thực vật là động vật ăn thực vật. Mở rộng 7.2: động vật ăn tạp ăn cả thực vật lẫn động vật. Chuột rừng, rệp, sâu bướm chỉ ăn cây sồi; chim bạc má lớn ăn cây sồi và cả rệp, sâu bướm.",
          "Lesson 7.2, idea 7: animals that eat only plants are herbivores. Going further 7.2: omnivores eat both plants and animals. Wood mice, aphids and caterpillars eat only oak; great tits eat oak and also aphids and caterpillars."),
        scheme: [P("động vật ăn thực vật: wood mouse / aphid / caterpillar", "herbivore: wood mouse / aphid / caterpillar", ["wood mouse", "wood mice", "mouse", "mice", "aphid", "caterpillar", "chuột", "rệp", "sâu"]),
          P("động vật ăn tạp: great tit", "omnivore: great tit", ["great tit", "bạc má lớn", "bạc má"])] },
      { id: "b1", marks: 1, stim: [TXT("Số chim bạc má xanh (blue tits) trong rừng giảm, và điều này ảnh hưởng tới số chim bạc má lớn (great tits).", "The number of blue tits in the wood decreases. This affects the number of great tits.")],
        ask: T("(b)(i) Nêu một lí do số chim bạc má lớn có thể tăng.", "(b)(i) Give one reason why the number of great tits might increase."),
        think: [T("Hai loài chim bạc má ăn chung những thức ăn nào?", "Which foods do the two kinds of tit share?"),
          T("Bớt một loài cùng tranh thức ăn thì loài kia có nhiều hay ít thức ăn hơn?", "With fewer rivals for that food, does the other species get more food or less?")],
        links: [X(7, "7.2"), L(7, "7.2", 8)],
        answer: A("Ít cạnh tranh hơn: chim bạc má xanh giảm nên chim bạc má lớn có nhiều rệp và sâu bướm (thức ăn) hơn.", "Less competition: with fewer blue tits there are more aphids and caterpillars (more food) for the great tits.",
          "Mở rộng 7.2: thức ăn tăng thì loài ăn nó thường tăng. Trong lưới, cả hai loài chim ăn rệp và sâu bướm; bớt chim bạc má xanh thì phần thức ăn đó còn lại cho chim bạc má lớn.",
          "Going further 7.2: more food usually means more of the animals that eat it. In the web both tits eat aphids and caterpillars; fewer blue tits leave more of that food for the great tits."),
        scheme: [P("ít cạnh tranh / nhiều rệp, sâu bướm (thức ăn) hơn", "less competition / more aphids or caterpillars (more food)", ["competition", "more food", "more caterpillars", "more aphids", "cạnh tranh", "nhiều thức ăn", "nhiều sâu", "nhiều rệp"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nêu một lí do số chim bạc má lớn có thể giảm.", "(b)(ii) Give one reason why the number of great tits might decrease."),
        think: [T("Những con nào ăn chim bạc má xanh? Chúng có ăn cả chim bạc má lớn không?", "Which animals eat blue tits? Do they eat great tits too?"),
          T("Khi một món ăn của chúng hiếm đi, chúng sẽ ăn món còn lại nhiều hơn hay ít hơn?", "When one of their foods becomes scarce, will they eat more or less of the other one?")],
        links: [X(7, "7.2"), L(7, "7.2", 7)],
        answer: A("Chồn (weasels, stoats) và diều hâu (sparrowhawks) — những kẻ săn mồi — sẽ ăn nhiều chim bạc má lớn hơn vì chim bạc má xanh đã hiếm.",
          "Weasels, stoats or sparrowhawks (the predators) will eat more great tits because blue tits have become scarce.",
          "Mở rộng 7.2: kẻ săn mồi ăn nhiều thứ có thể chuyển sang món khác. Ba kẻ săn mồi ăn cả hai loài chim bạc má; thiếu chim bạc má xanh, chúng bắt chim bạc má lớn nhiều hơn.",
          "Going further 7.2: a predator that eats many things can switch to other food. The three predators eat both kinds of tit; with fewer blue tits they catch more great tits."),
        scheme: [P("kẻ săn mồi (chồn, diều hâu) ăn nhiều chim bạc má lớn hơn", "predators (weasels, stoats, sparrowhawks) eat more of them", ["weasel", "stoat", "sparrowhawk", "predator", "eat more", "chồn", "diều hâu", "kẻ săn mồi", "ăn nhiều"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Vì sao chim bạc má xanh giảm có thể ảnh hưởng tới diều hâu (sparrowhawks) nhiều hơn tới chồn ecmin (stoats)?", "(b)(iii) Why might fewer blue tits affect the sparrowhawks more than the stoats?"),
        think: [T("Đếm các mũi tên đi vào diều hâu, rồi vào chồn ecmin. Mỗi loài ăn mấy thứ?", "Count the arrows into the sparrowhawks, then into the stoats. How many foods does each have?"),
          T("Loài nào còn một món khác (không phải chim) để ăn?", "Which one still has another food that is not a bird?")],
        links: [X(7, "7.2"), L(7, "7.2", 8)],
        answer: A("Diều hâu chỉ ăn hai loài chim bạc má (thức ăn ít loại), còn chồn ecmin ăn thêm chuột rừng.", "Sparrowhawks eat only blue tits and great tits (a limited diet), while stoats also eat wood mice.",
          "Mở rộng 7.2: loài ăn ít thứ bị ảnh hưởng mạnh nhất khi một món giảm; loài ăn nhiều thứ có thể chuyển sang món khác. Diều hâu có hai mũi tên vào (hai loài chim), chồn ecmin có ba (thêm chuột rừng).",
          "Going further 7.2: a species with few foods is hit hardest when one of them falls; one with many can switch. Sparrowhawks have two arrows in (two birds), stoats three (plus wood mice)."),
        scheme: [P("diều hâu chỉ ăn hai loài chim bạc má / chồn ecmin còn ăn chuột rừng", "sparrowhawks only eat blue and great tits / stoats also eat wood mice", ["only eat", "wood mice", "mice", "limited", "variety", "chỉ ăn", "chuột", "ít loại"])] },
      { id: "c", marks: 2, ask: T("(c) Mũi tên chỉ hướng năng lượng truyền. Một con chồn (weasel) ăn một con chuột rừng, nhưng phần lớn hoá năng dự trữ trong chuột không trở thành hoá năng trong chồn. Giải thích vì sao.", "(c) The arrows show the direction of energy flow. A weasel eats a wood mouse, but most of the chemical energy stored in the mouse does not end up as chemical energy in the weasel. Explain why."),
        think: [T("Trước khi bị ăn, con chuột đã dùng phần lớn năng lượng từ thức ăn của nó để làm gì? Cuối cùng năng lượng đó đi đâu?", "Before being eaten, what did the mouse use most of its food energy for? Where does that energy end up?"),
          T("Khi chồn ăn chuột, có phần nào không bị ăn, không tiêu hoá được, hay bị thải ra ngoài không?", "When the weasel eats the mouse, are there parts not eaten, not digested, or passed out as waste?")],
        links: [X(7, "7.2"), L(4, "4.1", 8), L(3, "3.7", 5)],
        answer: A("Phần lớn năng lượng bị mất cho môi trường dưới dạng nhiệt qua hô hấp (chạy, giữ ấm…); một phần nằm trong những phần không bị ăn hoặc không tiêu hoá được, bị thải ra trong phân và nước tiểu.",
          "Most energy is lost to the surroundings as heat through respiration (running about, keeping warm…); some is in parts that are not eaten or not digested, and is lost in waste (faeces, urine).",
          "Mở rộng 7.2: phần lớn năng lượng không tới được bậc sau — sinh vật dùng nó để hô hấp (cuối cùng thoát ra dạng nhiệt), và một phần nằm trong chất thải, phân hay phần không bị ăn. Bài 4.1, ý 9: hô hấp phân giải thức ăn để có năng lượng; bài 3.7, ý 6: mỗi lần năng lượng chuyển hoá luôn có nhiệt năng hao phí.",
          "Going further 7.2: most energy never reaches the next stage — organisms use it for respiration (finally escaping as heat), and some is in waste, faeces or uneaten parts. Lesson 4.1, idea 9: respiration breaks food down to release energy; lesson 3.7, idea 6: every energy transfer wastes some as heat."),
        scheme: [P("mất dưới dạng nhiệt / dùng cho hô hấp, vận động", "lost as heat / used in respiration or moving about", ["heat", "thermal", "respiration", "running", "moving", "nhiệt", "hô hấp", "vận động", "chạy"]),
          P("một phần không bị ăn / không tiêu hoá / thải ra (phân, nước tiểu)", "some is not eaten / not digested / lost in waste (faeces, urine)", ["not digested", "not eaten", "waste", "faeces", "urine", "excret", "không tiêu hoá", "không tiêu hóa", "không bị ăn", "phân", "chất thải", "bài tiết"])] },
      { id: "d", marks: 1, stim: [SVG(Q7_PYR, "Bốn tháp số lượng A–D trên đề (vẽ lại; mỗi tháp có bốn thanh, thanh dưới cùng là bậc đầu chuỗi).", "The paper's four pyramids of numbers A–D (redrawn; four bars each, the bottom bar is the first stage).")],
        ask: T("(d) Một chuỗi thức ăn trong lưới: oak trees → aphids → blue tits → sparrowhawks. Hình nào (A, B, C hay D) thể hiện đúng nhất tháp số lượng của chuỗi này?", "(d) One food chain in the web is oak trees → aphids → blue tits → sparrowhawks. Which drawing, A, B, C or D, best shows its pyramid of numbers?"),
        fields: [mc("", ABCD, 2)],
        think: [T("Thanh dưới cùng là cây sồi: có nhiều hay ít cây sồi so với số rệp sống trên chúng?", "The bottom bar is oak trees: are there many or few oaks compared with the aphids living on them?"),
          T("Rệp rất nhiều, rồi chim bạc má xanh ít hơn, diều hâu ít nhất. Tìm tháp có thanh đáy hẹp, thanh thứ hai rộng nhất, rồi hẹp dần.", "Aphids are very many, then fewer blue tits, fewest hawks. Find the pyramid with a narrow base, the widest second bar, then narrowing.")],
        links: [X(7, "7.2")],
        answer: A("C.", "C.",
          "Mở rộng 7.2: tháp số lượng vẽ mỗi bậc rộng theo số cá thể; một cây rất to nuôi được hàng nghìn sâu bọ nhỏ nên thanh thứ hai rộng hơn thanh đáy. Tháp C: đáy hẹp (ít cây sồi), thanh rệp rộng nhất, rồi chim bạc má xanh, diều hâu hẹp dần.",
          "Going further 7.2: a pyramid of numbers draws each stage as wide as its number; one large tree feeds thousands of small insects, so the second bar is wider than the base. Pyramid C: narrow base (few oaks), widest aphid bar, then narrower blue tits and sparrowhawks.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "FWQ8", topic: T("Chọn tháp số lượng cho chuỗi thức ăn", "Matching pyramids of numbers to food chains"),
      stim: [TXT("Tháp số lượng (pyramid of numbers) cho biết số sinh vật ở mỗi bậc của một chuỗi thức ăn.", "Pyramids of numbers show the numbers of organisms at each stage of a food chain."),
        SVG(Q8_PYR, "Bốn tháp số lượng A–D trên đề (vẽ lại; thanh dưới cùng là bậc đầu chuỗi).", "The paper's four pyramids of numbers A–D (redrawn; the bottom bar is the first stage).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Chọn tháp cho chuỗi: grass → insects → spiders → birds.", "(a)(i) Choose the pyramid for: grass → insects → spiders → birds."),
        fields: [mc("", ABCD, 3)],
        think: [T("Cỏ là những cây nhỏ, rất nhiều. Mỗi bậc sau ăn nhiều con ở bậc trước. Vậy các thanh thay đổi thế nào từ dưới lên?", "Grass plants are small and very many. Each stage eats many of the one below. So how do the bars change from the bottom up?")],
        links: [X(7, "7.2")],
        answer: A("D.", "D.",
          "Mở rộng 7.2: thường thì càng lên cao thanh càng hẹp. Cỏ nhiều nhất, côn trùng ít hơn, nhện ít hơn nữa, chim ít nhất — tháp D hẹp dần đều.",
          "Going further 7.2: usually the bars get narrower going up. Most grass, fewer insects, fewer spiders, fewest birds — pyramid D narrows steadily.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Chọn tháp cho chuỗi: oak trees → aphids → blue tits → sparrowhawks.", "(a)(ii) Choose the pyramid for: oak trees → aphids → blue tits → sparrowhawks."),
        fields: [mc("", ABCD, 0)],
        think: [T("Có ít cây sồi nhưng mỗi cây mang rất nhiều rệp. Tìm tháp có thanh đáy hẹp và thanh thứ hai rất rộng.", "There are few oaks, but each carries a huge number of aphids. Find the pyramid with a narrow base and a very wide second bar.")],
        links: [X(7, "7.2")],
        answer: A("A.", "A.",
          "Mở rộng 7.2: một cây rất to nuôi được hàng nghìn sâu bọ nhỏ, nên tháp có thể mang hình lạ. Tháp A: đáy hẹp (ít cây sồi), thanh rệp rất rộng, rồi chim và diều hâu hẹp dần.",
          "Going further 7.2: one very large tree can feed thousands of small insects, so a pyramid can have an odd shape. Pyramid A: narrow base (few oaks), very wide aphid bar, then narrower birds and hawks.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Chọn tháp cho chuỗi: grass → rabbits → foxes → fleas.", "(a)(iii) Choose the pyramid for: grass → rabbits → foxes → fleas."),
        fields: [mc("", ABCD, 1)],
        think: [T("Bọ chét (fleas) là những con vật nhỏ sống bám trên cáo. Một con cáo mang nhiều hay ít bọ chét?", "Fleas are tiny animals living on foxes. Does one fox carry many fleas or few?"),
          T("Vậy thanh trên cùng hẹp hay rộng hơn thanh cáo ngay dưới nó?", "So is the top bar narrower or wider than the fox bar just below it?")],
        links: [X(7, "7.2")],
        answer: A("B.", "B.",
          "Mở rộng 7.2: một con vật có thể mang rất nhiều kí sinh trùng nhỏ, nên tháp có hình lạ. Cỏ nhiều, thỏ ít hơn, cáo rất ít, nhưng bọ chét lại nhiều — tháp B có thanh trên cùng rộng hơn thanh cáo.",
          "Going further 7.2: one animal can carry many tiny parasites, so the pyramid gets an odd shape. Lots of grass, fewer rabbits, very few foxes, but many fleas — pyramid B has a top bar wider than the fox bar.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Quá trình chính nào truyền năng lượng ra môi trường xung quanh ở mỗi bậc của chuỗi thức ăn?", "(b)(i) Which is the main process transferring energy to the surroundings at each stage of a food chain?"),
        fields: [mc("", [T("growth (sinh trưởng)", "growth"), T("nutrition (dinh dưỡng)", "nutrition"), T("reproduction (sinh sản)", "reproduction"), T("respiration (hô hấp)", "respiration")], 3)],
        think: [T("Quá trình nào diễn ra trong mọi tế bào, phân giải thức ăn để giải phóng năng lượng — và làm cơ thể ấm lên?", "Which process happens in every cell, breaking food down to release energy — and warms the body?")],
        links: [L(4, "4.1", 8), X(7, "7.2"), X(7, "7.4")],
        answer: A("respiration (hô hấp).", "respiration.",
          "Bài 4.1, ý 9: hô hấp phân giải thức ăn trong tế bào để cung cấp năng lượng. Mở rộng 7.2: sinh vật dùng phần lớn năng lượng cho hô hấp, cuối cùng thoát ra môi trường dưới dạng nhiệt; Mở rộng 7.4: vì thế đống ủ phân ấm lên.",
          "Lesson 4.1, idea 9: respiration breaks food down in cells to release energy. Going further 7.2: organisms use most energy for respiration, which finally escapes to the surroundings as heat; Going further 7.4: that is why a compost heap warms up.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Quá trình nào truyền năng lượng từ sinh vật ở bậc này sang sinh vật ở bậc kế tiếp?", "(b)(ii) Which process transfers energy from organisms at one stage of a food chain to those at the next?"),
        fields: [mc("", [T("reproduction (sinh sản)", "reproduction"), T("feeding (ăn)", "feeding"), T("movement (vận động)", "movement"), T("photosynthesis (quang hợp)", "photosynthesis")], 1)],
        think: [T("Một mũi tên trong chuỗi thức ăn nghĩa là «… bởi». Con thỏ nhận năng lượng của cỏ bằng cách nào?", "An arrow in a food chain means 'is … by'. How does a rabbit get the grass's energy?")],
        links: [L(7, "7.2", 3), X(7, "7.2")],
        answer: A("feeding (ăn).", "feeding.",
          "Bài 7.2, ý 4: động vật ăn thực vật thì nhận năng lượng — đó là sự truyền năng lượng. Mở rộng 7.2: năng lượng truyền từ bậc này sang bậc sau nhờ việc ăn. (Quang hợp chỉ đưa năng lượng ánh sáng vào sinh vật sản xuất.)",
          "Lesson 7.2, idea 4: an animal that eats a plant gets its energy — that is energy transfer. Going further 7.2: energy passes from stage to stage by feeding. (Photosynthesis only brings light energy into the producer.)") }
    ] }
  ] });
})();
