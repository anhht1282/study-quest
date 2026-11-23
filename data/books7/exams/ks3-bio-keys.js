// 📝 KS3 Biology topic questions (Access Tuition) — part 3: Classification and keys. Format: EXAM_GUIDE.md.
// Retold in our own words with thinking hints (never the answer), links to the lesson idea (0-based index in
// section.learn) or its "Going further" box, and the official mark scheme as model answers / scheme points.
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
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-bio"; });
  if (!ex) { ex = { id: "ks3-bio", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Sinh học — câu hỏi theo chủ đề", "KS3 Biology — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const TICK = [T("đánh dấu ✓", "tick ✓"), T("để trống", "leave empty")];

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
  const thin = " stroke-width='0.9'";
  const SH = " fill='currentColor' fill-opacity='0.18'";
  const DOT = " fill='currentColor' stroke='none'";

  // Q8: a spider seen from above. o.c = front part, o.a = back part, o.leg = leg length, o.round = rounded mouthparts
  const spider = function (cx, cy, o, letter) {
    let s = "";
    const hy = cy - 6, ay = hy + o.c * 1.2 + o.a;
    s += "<ellipse cx='" + cx + "' cy='" + hy + "' rx='" + o.c + "' ry='" + r1(o.c * 1.2) + "'" + SH + "/>";
    s += "<ellipse cx='" + cx + "' cy='" + r1(ay) + "' rx='" + r1(o.a * 0.8) + "' ry='" + o.a + "'" + SH + "/>";
    [-55, -18, 18, 55].forEach(function (deg, i) {
      [-1, 1].forEach(function (sd) {
        const a = deg * Math.PI / 180, y0 = hy + (i - 1.5) * o.c * 0.35, x0 = cx + sd * o.c * 0.85;
        const k = [x0 + sd * o.leg * 0.5 * Math.cos(a - 0.5), y0 + o.leg * 0.5 * Math.sin(a - 0.5)];
        const f = [k[0] + sd * o.leg * 0.5 * Math.cos(a + 0.6), k[1] + o.leg * 0.5 * Math.sin(a + 0.6)];
        s += "<polyline points='" + r1(x0) + "," + r1(y0) + " " + r1(k[0]) + "," + r1(k[1]) + " " + r1(f[0]) + "," + r1(f[1]) + "' stroke-width='1.2'/>";
      });
    });
    const my = hy - o.c * 1.2;
    if (o.round) s += "<circle cx='" + (cx - 3) + "' cy='" + r1(my - 2) + "' r='3'" + SH + "/><circle cx='" + (cx + 3) + "' cy='" + r1(my - 2) + "' r='3'" + SH + "/>";
    else s += "<path d='M" + (cx - 5) + "," + r1(my + 1) + " L" + (cx - 2) + "," + r1(my - 8) + " L" + (cx - 1) + "," + r1(my + 1) + " M" + (cx + 1) + "," + r1(my + 1) + " L" + (cx + 2) + "," + r1(my - 8) + " L" + (cx + 5) + "," + r1(my + 1) + "'" + SH + "/>";
    s += ln(cx, r1(my - 10), cx, cy - 66, thin) + tx(cx, cy - 70, "mouthparts", "middle", 10);
    s += tx(cx, cy + 92, "spider " + letter, "middle", 12, true);
    return s;
  };
  const Q8_SPIDERS = SVG0(360, 420) +
    spider(90, 100, { c: 8, a: 12, leg: 92, round: false }, "A") + spider(270, 100, { c: 13, a: 7, leg: 38, round: true }, "B") +
    spider(90, 310, { c: 9, a: 13, leg: 46, round: false }, "C") + spider(270, 310, { c: 11, a: 12, leg: 50, round: true }, "D") + "</svg>";

  // Q9: five river animals A–E
  const Q9_ANIMALS = (function () {
    let s = SVG0(360, 130);
    // A mayfly nymph: long segmented body, six legs, three tail threads
    s += "<ellipse cx='36' cy='24' rx='6' ry='5'" + SH + "/><ellipse cx='36' cy='42' rx='8' ry='12'" + SH + "/>";
    for (let y = 58; y <= 82; y += 8) s += "<ellipse cx='36' cy='" + y + "' rx='" + (7 - (y - 58) / 10) + "' ry='4'" + SH + "/>";
    [34, 42, 50].forEach(function (y) { s += "<path d='M28," + y + " l-12,-4 l-4,8 M44," + y + " l12,-4 l4,8'/>"; });
    s += "<path d='M36,86 l-8,26 M36,86 l0,28 M36,86 l8,26'/>";
    s += tx(36, 126, "A", "middle", 13, true);
    // B water beetle: oval body, six legs, no tail
    s += "<ellipse cx='108' cy='34' rx='7' ry='5'" + SH + "/><ellipse cx='108' cy='66' rx='18' ry='26'" + SH + "/>" + ln(108, 42, 108, 92, thin);
    [50, 64, 78].forEach(function (y, i) { s += "<path d='M90," + y + " l-14," + (i * 8 - 8) + " l-4,10 M126," + y + " l14," + (i * 8 - 8) + " l4,10'/>"; });
    s += tx(108, 126, "B", "middle", 13, true);
    // C lymnaea: a pointed spiral shell, no legs
    s += "<path d='M180,20 C196,40 206,64 200,86 C194,104 166,104 162,88 C158,70 172,48 180,20 Z'" + SH + "/>";
    s += "<path d='M170,58 C182,60 192,64 198,70 M166,76 C180,78 192,82 200,88 M174,40 C182,42 188,46 192,50'" + thin + "/><ellipse cx='176' cy='88' rx='8' ry='6'/>";
    s += tx(182, 126, "C", "middle", 13, true);
    // D water louse: flat segmented body, many pairs of legs, long antennae
    s += "<path d='M254,28 l-16,-22 M262,28 l16,-22'/><ellipse cx='258' cy='34' rx='7' ry='6'" + SH + "/>";
    for (let k = 0; k < 7; k++) {
      const y = 44 + k * 9;
      s += "<ellipse cx='258' cy='" + y + "' rx='12' ry='5'" + SH + "/><path d='M246," + y + " l-12," + (k - 3) * 2 + " l-3,6 M270," + y + " l12," + (k - 3) * 2 + " l3,6'/>";
    }
    s += tx(258, 126, "D", "middle", 13, true);
    // E tubifex worm: a long thin coiled worm, no legs, no shell
    s += "<path d='M330,16 C350,22 350,34 330,38 C312,42 312,54 330,58 C348,62 348,74 330,78 C314,82 316,94 332,100 C342,104 336,112 326,112' stroke-width='3'/>";
    s += tx(332, 126, "E", "middle", 13, true);
    return s + "</svg>";
  })();
  // Q9(a): the branching key, as printed
  const Q9_KEY = (function () {
    let s = SVG0(360, 220);
    const box = function (x, y, w, l1, l2) {
      return "<rect x='" + (x - w / 2) + "' y='" + y + "' width='" + w + "' height='" + (l2 ? 30 : 20) + "' stroke-width='1'/>" + tx(x, y + 14, l1, "middle", 10) + (l2 ? tx(x, y + 26, l2, "middle", 10) : "");
    };
    const fork = function (x, y, x1, x2, y2) { return ln(x, y, x, y + 8, thin) + ln(x1, y + 8, x2, y + 8, thin) + ln(x1, y + 8, x1, y2, thin) + ln(x2, y + 8, x2, y2, thin); };
    s += box(180, 4, 60, "animal") + fork(180, 24, 90, 270, 44);
    s += box(90, 44, 60, "no legs") + box(270, 44, 60, "legs");
    s += fork(90, 64, 40, 130, 84) + box(40, 84, 60, "no shell") + box(130, 84, 60, "shell");
    s += fork(270, 64, 220, 316, 84) + box(220, 84, 56, "3 pairs") + box(316, 84, 76, "more than", "3 pairs");
    s += fork(220, 104, 196, 246, 136) + box(196, 136, 46, "no tail") + box(246, 136, 40, "tail");
    s += fork(316, 114, 289, 334, 136) + box(289, 136, 40, "4 pairs") + box(334, 136, 50, "more than", "4 pairs");
    s += ln(40, 104, 40, 180, thin) + ln(130, 104, 130, 180, thin) + ln(196, 156, 196, 180, thin) + ln(246, 156, 246, 180, thin) + ln(289, 156, 289, 180, thin) + ln(334, 166, 334, 180, thin);
    s += box(40, 180, 60, "tubifex") + box(130, 180, 64, "lymnaea") + box(196, 180, 50, "water", "beetle") + box(246, 180, 44, "mayfly", "nymph") + box(289, 180, 44, "water", "spider") + box(334, 180, 44, "water", "louse");
    return s + "</svg>";
  })();

  ex.parts.push({ id: "keys", order: 3, title: T("Phân loại và khoá lưỡng phân", "Classification and keys"),
    paper: T("Bỏ câu 3(b)–(d) (xương sống, sụn, cơ co duỗi) và 4(b) (gọi tên xương chi trước): ngoài chương trình lớp 7.",
      "Skipped 3(b)–(d) (backbone, cartilage, muscles working in pairs) and 4(b) (labelling limb bones): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "KEYQ1", topic: T("Chim ăn gì trong vườn của Tom", "What the birds in Tom's garden eat"), stimShows: true,
      stim: [TXT("Tom quan sát chim kiếm ăn trong vườn và ghi lại mỗi loài ăn gì (✓ = có ăn).", "Tom made observations of birds feeding in his garden and recorded what each one ate (✓ = eats it)."),
        { type: "table", caption: T("Kết quả của Tom", "Tom's results"), rowHead: true,
          head: [T("chim", "bird"), T("quả (fruit)", "fruit"), T("hạt cứng (nuts)", "nuts"), T("giun (worms)", "worms"), T("hạt (seeds)", "seeds")],
          rows: [["blackbird", "✓", "", "✓", ""], ["blue tit", "", "✓", "", "✓"], ["bullfinch", "", "", "", "✓"], ["dove", "", "", "", "✓"],
            ["sparrow", "", "✓", "", "✓"], ["robin", "✓", "", "✓", "✓"]] }], items: [
      { id: "a1", marks: 1, distinct: true, ask: T("(a)(i) Tom để vài miếng quả (fruit) trong vườn. Hai loài chim nào sẽ ăn?", "(a)(i) Tom put some pieces of fruit in his garden. Which two birds will eat it?"),
        groups: [["blackbird", "blackbirds"], ["robin", "robins", "chim cổ đỏ"]],
        fields: [txt(T("chim 1", "bird 1"), "blackbird", ["blackbirds", "robin", "robins", "chim cổ đỏ"]), txt(T("chim 2", "bird 2"), "robin", ["robins", "chim cổ đỏ", "blackbird", "blackbirds"])],
        think: [T("Đọc dọc cột thứ hai của bảng: những dòng nào có dấu ✓?", "Read the second column of the table from top to bottom: which rows have a ✓?")],
        links: [L(4, "4.4", 0), L(7, "7.2", 0)],
        answer: A("Blackbird và robin.", "The blackbird and the robin.",
          "Bài 7.2, ý 1: sinh thái học nghiên cứu sinh vật trong môi trường của chúng – ở đây là chúng ăn gì. Trong bảng, cột «fruit» chỉ có ✓ ở dòng blackbird và robin.",
          "Lesson 7.2, idea 1: ecology studies organisms in their environment – here, what they eat. In the table the 'fruit' column has a ✓ only for the blackbird and the robin.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Có bao nhiêu loài chim ăn hạt cứng (nuts)?", "(a)(ii) How many types of bird eat nuts?"),
        fields: [num(T("số loài", "number of types"), 2)],
        think: [T("Đếm số dấu ✓ trong cột «nuts».", "Count the ✓ marks in the 'nuts' column.")],
        links: [L(4, "4.4", 0)],
        answer: A("2 loài (blue tit và sparrow).", "2 (the blue tit and the sparrow).",
          "Đọc bảng: cột «nuts» có ✓ ở dòng blue tit và sparrow – tổng cộng 2.", "Reading the table: the 'nuts' column has a ✓ for the blue tit and the sparrow – 2 in all.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Loại thức ăn nào trong bảng thu hút được nhiều loài chim nhất?", "(a)(iii) Which food in the table will attract the most types of bird?"),
        fields: [txt(T("thức ăn", "food"), "seeds", ["seed", "hạt giống", "các hạt"])],
        think: [T("Đếm số ✓ trong từng cột (mỗi cột là một loại thức ăn). Cột nào nhiều nhất?", "Count the ✓ marks in each column (each column is a food). Which has the most?")],
        links: [L(4, "4.4", 0)],
        answer: A("Hạt (seeds) – 5 loài ăn.", "Seeds – 5 types of bird eat them.",
          "Đếm ✓ theo cột: fruit 2, nuts 2, worms 2, seeds 5. Cột «seeds» nhiều nhất.", "Count the ✓ marks by column: fruit 2, nuts 2, worms 2, seeds 5. 'Seeds' has the most.") },
      { id: "a4", marks: 1, ask: T("(a)(iv) Loài chim nào ăn nhiều loại thức ăn nhất?", "(a)(iv) Which bird eats the most types of food?"),
        fields: [txt(T("chim", "bird"), "robin", ["robins", "chim cổ đỏ"])],
        think: [T("Lần này đếm theo dòng: mỗi loài chim có bao nhiêu dấu ✓?", "This time count along each row: how many ✓ marks does each bird have?")],
        links: [L(4, "4.4", 0)],
        answer: A("Robin – 3 loại thức ăn (quả, giun, hạt).", "The robin – 3 types of food (fruit, worms, seeds).",
          "Đếm ✓ theo dòng: blackbird 2, blue tit 2, bullfinch 1, dove 1, sparrow 2, robin 3. Robin nhiều nhất.", "Counting along the rows: blackbird 2, blue tit 2, bullfinch 1, dove 1, sparrow 2, robin 3. The robin has the most.") },
      { id: "b", marks: 1, ask: T("(b) Cơ thể chim được phủ bởi thứ gì giúp giữ ấm?", "(b) What are birds covered with to keep them warm?"),
        fields: [txt(T("lớp phủ", "covering"), "feathers", ["feather", "lông vũ", "down"])],
        think: [T("Mở rộng 4.4 nêu ba đặc điểm của lớp chim. Đặc điểm nào phủ khắp cơ thể?", "Going further 4.4 gives three features of birds. Which one covers the whole body?")],
        links: [X(4, "4.4")],
        answer: A("Lông vũ (feathers).", "Feathers.", "Mở rộng 4.4: chim có lông vũ, cánh và mỏ. Lông vũ xốp, giữ một lớp không khí ấm sát cơ thể.",
          "Going further 4.4: birds have feathers, wings and a beak. Feathers are fluffy and hold warm air next to the body.") },
      { id: "c", marks: 1, ask: T("(c) Nhiều loài chim sinh sản vào mùa xuân. Gợi ý vì sao mùa xuân chim cần thêm thức ăn.", "(c) Many birds reproduce in the spring. Suggest why birds need extra food in the spring."),
        think: [T("Khi sinh sản, chim bố mẹ phải làm những việc gì (làm tổ, đẻ trứng, ấp trứng, nuôi con)?", "When breeding, what jobs do the parent birds have (nests, eggs, keeping them warm, chicks)?"),
          T("«Cần nhiều năng lượng hơn» thôi chưa đủ – hãy nói năng lượng đó để làm gì.", "'It needs more energy' alone is not enough – say what the energy is for.")],
        links: [L(4, "4.1", 7), L(4, "4.1", 2)],
        answer: A("Để nuôi chim con (cũng đúng: để tạo trứng; để làm tổ; để ấp trứng; để thu hút bạn đời).", "To feed their young (also right: to produce eggs; to build nests; to keep the eggs warm; to attract mates).",
          "Bài 4.1, ý 3 và 8: sinh vật lấy thức ăn vào và sinh ra con cùng loại. Tạo trứng, làm tổ, ấp trứng và mớm mồi cho con đều cần thêm thức ăn. («Để sinh sản» chưa đủ; không chấp nhận «mùa đông ít thức ăn».)",
          "Lesson 4.1, ideas 3 and 8: organisms take in food and produce young. Making eggs, building nests, keeping eggs warm and feeding chicks all need extra food. ('To reproduce' alone is not enough; 'there is less food in winter' is not accepted.)"),
        scheme: [P("để nuôi con / tạo trứng / làm tổ / ấp trứng / tìm bạn đời", "to feed the young / make eggs / build nests / keep eggs warm / attract mates",
          ["feed their young", "feed the young", "chick", "produce eggs", "make eggs", "nest", "keep eggs warm", "mate", "nuôi con", "chim con", "tạo trứng", "làm tổ", "ấp", "bạn đời"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "KEYQ2", topic: T("Chồn ermine, chồn nâu và chồn vizon Mỹ", "Stoats, weasels and American mink"),
      stim: [TXT("Chồn ermine (stoat) và chồn nâu (weasel) là động vật hoang dã của Anh; chồn vizon (mink) đến từ châu Mỹ. Cả ba đều săn và ăn thỏ – chúng cùng nằm trong một chuỗi thức ăn với thỏ. Năm 1998, 1 000 con chồn vizon Mỹ được thả vào vùng quê nước Anh.",
        "The stoat and the weasel are British wild animals; mink are from America. All three hunt and eat rabbits – they are in the same food chain as the rabbits. In 1998, 1 000 American mink were set free into the British countryside.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Số thỏ ở vùng quê thay đổi thế nào? Nêu lí do.", "(a)(i) What happened to the number of rabbits in the countryside? Give a reason."),
        think: [T("Có thêm 1 000 con vật săn thỏ. Mỗi ngày sẽ có nhiều hay ít thỏ bị bắt hơn trước?", "There are now 1 000 more animals hunting rabbits. Are more or fewer rabbits caught each day?")],
        links: [L(7, "7.2", 7), L(7, "7.2", 11)],
        answer: A("Số thỏ giảm, vì có nhiều con vật ăn thỏ hơn – chồn vizon ăn thêm nhiều thỏ.", "The number of rabbits went down, because more were eaten – the mink ate them too.",
          "Bài 7.2, ý 8: kẻ săn mồi bắt và ăn con mồi; ý 12: các sinh vật trong lưới thức ăn phụ thuộc vào nhau. Thêm kẻ săn thỏ → nhiều thỏ bị ăn hơn → số thỏ giảm. (Không chấp nhận «thỏ chết hết».)",
          "Lesson 7.2, idea 8: predators catch and eat their prey; idea 12: organisms in a food web depend on each other. More rabbit hunters → more rabbits eaten → fewer rabbits. ('They all died' is not accepted.)"),
        scheme: [P("số thỏ giảm", "the rabbits decreased / went down", ["decrease", "went down", "fewer", "less", "giảm", "ít"]),
          P("vì bị ăn / bị giết nhiều hơn (chồn vizon ăn chúng)", "because more were eaten / killed (the mink ate them)", ["eaten", "eat", "killed", "mink", "bị ăn", "ăn", "giết", "vizon"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Điều này ảnh hưởng thế nào tới chồn ermine và chồn nâu sống ở đó?", "(a)(ii) How did this affect the stoats and weasels living there?"),
        think: [T("Chồn ermine và chồn nâu cũng ăn thỏ. Nay thỏ ít đi và phải chia với chồn vizon – chúng có đủ ăn không?", "Stoats and weasels eat rabbits too. With fewer rabbits, shared with the mink – do they get enough food?")],
        links: [L(7, "7.2", 11), L(7, "7.2", 8)],
        answer: A("Chúng có ít thức ăn hơn (phải tranh thỏ với chồn vizon), nên số lượng của chúng giảm.", "They had less food (they had to share the rabbits with the mink), so their numbers went down.",
          "Bài 7.2, ý 9 và 12: lưới thức ăn nối các sinh vật phụ thuộc nhau về thức ăn. Ba loài chồn cùng ăn thỏ; chồn vizon ăn mất phần thức ăn của chồn ermine và chồn nâu.",
          "Lesson 7.2, ideas 9 and 12: a food web links organisms that depend on each other for food. All three hunters eat rabbits; the mink eats food the stoats and weasels need."),
        scheme: [P("ít thức ăn hơn / phải chia thức ăn → số lượng giảm", "less food / had to share food → their numbers went down",
          ["less food", "no food", "share", "food", "decrease", "fewer", "went down", "thức ăn", "chia", "giảm", "ít"])] },
      { id: "b", marks: 1, ask: T("(b) Hoàn thành câu: «Chồn ermine, chồn nâu và chồn vizon đều là kẻ săn mồi (predators), còn thỏ là … của chúng.»", "(b) Complete the sentence: 'The stoats, weasels and mink are all predators and the rabbits are their …'"),
        fields: [txt(T("từ", "word"), "prey", ["their prey", "the prey", "con mồi"])],
        think: [T("Bài 7.2, ý 8 có hai từ đi thành cặp. Từ thứ nhất đã có trong câu – từ còn lại là gì?", "Lesson 7.2, idea 8 has two words that go together. The first is already in the sentence – what is the other?")],
        links: [L(7, "7.2", 7)],
        answer: A("Con mồi (prey).", "Prey.", "Bài 7.2, ý 8: động vật bắt, giết và ăn con vật khác là kẻ săn mồi; những con vật chúng ăn là con mồi của chúng.",
          "Lesson 7.2, idea 8: animals that catch, kill and eat other animals are predators; the animals they eat are their prey.") },
      { id: "c1", marks: 1, ask: T("(c)(i) Kể tên một động vật hoang dã khác ở Anh săn những con vật nhỏ như thỏ.", "(c)(i) Name one other wild animal in Britain that hunts small animals such as rabbits."),
        think: [T("Nghĩ tới những con vật săn mồi ban đêm hoặc trên trời: chúng có răng nanh sắc hoặc móng quặp.", "Think of hunters at night or in the sky: they have sharp teeth or hooked talons.")],
        links: [L(7, "7.2", 7)],
        answer: A("Cáo (fox). (Cũng đúng: chim săn mồi như cú, diều hâu, đại bàng; lửng; rắn; mèo.)", "A fox. (Also right: a bird of prey such as an owl, hawk or eagle; a badger; a snake; a cat.)",
          "Bài 7.2, ý 8: kẻ săn mồi bắt, giết và ăn con vật khác. Ở Anh, cáo và chim săn mồi (cú, diều hâu) đều bắt thỏ.",
          "Lesson 7.2, idea 8: predators catch, kill and eat other animals. In Britain foxes and birds of prey (owls, hawks) all catch rabbits."),
        scheme: [P("cáo / chim săn mồi (cú, diều hâu, đại bàng) / lửng / rắn / mèo", "fox / bird of prey (owl, hawk, eagle) / badger / snake / cat",
          ["fox", "owl", "hawk", "eagle", "buzzard", "falcon", "bird of prey", "badger", "snake", "cat", "cáo", "cú", "diều hâu", "đại bàng", "lửng", "rắn", "mèo"])] },
      { id: "c2", marks: 2, ask: T("(c)(ii) Không con vật nào ở Anh săn chồn vizon, nhưng nhiều con vẫn chết. Gợi ý hai lí do khác nhau.", "(c)(ii) No animals hunted the American mink in Britain, but many of them died. Suggest two different reasons."),
        think: [T("Chồn vizon đến từ một nơi khác: khí hậu và nơi sống ở Anh có giống quê nhà của chúng không?", "The mink came from somewhere else: is Britain's climate and habitat like their home?"),
          T("Nghĩ thêm: thức ăn (đủ không? phải tranh với ai?), bệnh tật, con người. («Già mà chết» không được tính.)", "Also think: food (enough? shared with whom?), disease, people. ('Old age' does not count.)")],
        links: [X(4, "4.1"), L(7, "7.2", 11)],
        answer: A("1. Thiếu thức ăn – phải tranh thỏ với chồn ermine và chồn nâu. 2. Khí hậu / nơi sống khác quê nhà. (Cũng đúng: bệnh tật; bị người bắn, bẫy, đánh độc hay xe cán; bị thương khi đánh nhau.)",
          "1. Not enough food – competition with stoats and weasels for rabbits. 2. A different climate / habitat from home. (Also right: disease; shot, trapped, poisoned or run over by people; injuries from fighting.)",
          "Mở rộng 4.1: mỗi sinh vật thích nghi với nơi nó sống – nơi ở mới có thể không hợp với nó. Bài 7.2, ý 12: các sinh vật phụ thuộc nhau về thức ăn, nên thêm kẻ săn thỏ thì thức ăn bị chia nhỏ.",
          "Going further 4.1: every organism is adapted to where it lives – a new place may not suit it. Lesson 7.2, idea 12: organisms depend on each other for food, so more rabbit hunters means the food is shared out."),
        scheme: [P("một lí do: thiếu thức ăn / cạnh tranh thức ăn; khí hậu hoặc nơi sống khác; bệnh; bị người bắn, bẫy, đánh độc, xe cán; đánh nhau bị thương", "one reason: not enough food / competition for food; different climate or habitat; disease; shot, trapped, poisoned or run over by people; fighting injuries",
            ["food", "starve", "competition", "climate", "habitat", "disease", "shot", "trap", "poison", "run over", "fight", "thức ăn", "đói", "tranh", "khí hậu", "nơi sống", "bệnh", "bắn", "bẫy", "độc", "xe", "đánh nhau"]),
          P("một lí do thứ hai, khác lí do thứ nhất, từ cùng danh sách đó («già mà chết» không được tính)", "a second reason from the same list, different from the first ('old age' does not count)",
            ["climate", "habitat", "cold", "disease", "ill", "shot", "trap", "poison", "run over", "people", "fight", "khí hậu", "nơi sống", "lạnh", "bệnh", "bắn", "bẫy", "độc", "người", "đánh nhau"])] },
      { id: "d", marks: 1, stim: [TXT("Hình vẽ: ba con chồn thân dài, bốn chân ngắn, đuôi dài; đầu nhỏ có mắt, mũi, ria và tai; cả thân được vẽ bằng nhiều nét lông nhỏ.", "The drawings: three long-bodied animals with four short legs and a long tail; a small head with eyes, nose, whiskers and ears; the whole body is drawn with many small hair strokes.")],
        ask: T("(d) Chồn ermine, chồn nâu và chồn vizon đều là thú (mammals). Nhìn hình, nêu một dấu hiệu cho thấy điều đó.", "(d) Stoats, weasels and mink are all mammals. Give one way you can tell from the drawings."),
        think: [T("Chỉ dùng những gì nhìn thấy trên hình: lớp phủ cơ thể là gì? Có tai nhô ra ngoài không?", "Use only what you can see: what covers the body? Are there ears sticking out?")],
        links: [X(4, "4.4")],
        answer: A("Chúng có lông mao (cũng đúng: có tai ngoài).", "They have fur (also right: they have ears on the outside).",
          "Mở rộng 4.4: thú có lông mao hoặc tóc và có tai ngoài; chúng cũng nuôi con bằng sữa (nhưng điều này không nhìn thấy trên hình). («Máu nóng» chưa đủ.)",
          "Going further 4.4: mammals have fur or hair and ears on the outside; they also feed their young on milk (not visible in a drawing). ('Warm-blooded' is not enough.)"),
        scheme: [P("có lông mao / tai ngoài", "fur or hair / external ears", ["fur", "hair", "ear", "lông", "tai"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "KEYQ3", topic: T("Bốn sinh vật có xương sống", "Four organisms that have a backbone"),
      stim: [TXT("Đề vẽ bốn con vật đều có xương sống, mỗi con ghi tên nhóm: amphibian (lưỡng cư – ếch), bird (chim), mammal (thú – người), fish (cá).",
        "The paper shows four animals that all have backbones, each labelled with its group: amphibian (a frog), bird, mammal (a man), fish.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Từ nào dùng để gọi các con vật có xương sống?", "(a)(i) What word describes animals with a backbone?"),
        fields: [txt(T("từ", "word"), "vertebrates", ["vertebrate", "động vật có xương sống"])],
        think: [T("Bài 4.4, ý 10 và Mở rộng 4.4: động vật được chia thành hai nhóm lớn theo việc có hay không có bộ xương dọc lưng. Nhóm có xương được gọi bằng một từ tiếng Anh nào?", "Lesson 4.4, idea 10 and Going further 4.4: animals are split by whether they have a spine. What English word names the group that has one?"),
          T("Đừng nhầm với tên của từng đốt xương (vertebrae) – đề hỏi tên của nhóm động vật.", "Do not confuse it with the name of the small bones (vertebrae) – the question asks for the name of the animals.")],
        links: [X(4, "4.4"), L(4, "4.4", 9)],
        answer: A("Vertebrates (động vật có xương sống).", "Vertebrates.",
          "Mở rộng 4.4: động vật có xương sống (vertebrates) là động vật có xương sống; chúng chia thành 5 lớp. (Không chấp nhận «vertebrae» – đó là các đốt xương.)",
          "Going further 4.4: vertebrates are animals with a backbone; they are divided into 5 classes. ('Vertebrae' is not accepted – those are the bones themselves.)") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Có năm nhóm động vật có xương sống nhưng hình chỉ vẽ bốn. Nhóm nào còn thiếu?", "(a)(ii) There are five groups of animals with a backbone, but only four are shown. Name the missing group."),
        fields: [txt(T("nhóm", "group"), "reptiles", ["reptile", "bò sát", "lớp bò sát"])],
        think: [T("Viết ra năm lớp ở Mở rộng 4.4, rồi gạch bốn lớp đã có trong hình.", "Write down the five classes from Going further 4.4, then cross off the four in the drawing."),
          T("Hình có ếch, chim, người và cá – mỗi con thuộc một lớp. Lớp nào trong danh sách không có con nào?", "The drawing has a frog, a bird, a man and a fish – one per class. Which class in the list has none?")],
        links: [X(4, "4.4")],
        answer: A("Bò sát (reptiles).", "Reptiles.",
          "Mở rộng 4.4: 5 lớp là cá, lưỡng cư, bò sát, chim, thú. Hình có lưỡng cư, chim, thú, cá – còn thiếu bò sát.",
          "Going further 4.4: the 5 classes are fish, amphibians, reptiles, birds and mammals. The drawing shows amphibian, bird, mammal and fish – reptiles are missing.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "KEYQ4", topic: T("Người, chim sẻ đồng, chó và cá voi", "A human, a chaffinch, a dog and a whale"),
      stim: [TXT("Đề vẽ một người, một con chim sẻ đồng (chaffinch), một con chó và một con cá voi. Một con là chim, ba con còn lại là thú (mammals).",
        "The paper shows a human, a chaffinch, a dog and a whale. One of these animals is a bird; the other three are mammals.")], items: [
      { id: "a", marks: 1, ask: T("(a) Cả bốn con thuộc nhóm lớn nào?", "(a) Which group do all four animals belong to?"),
        fields: [txt(T("nhóm", "group"), "vertebrates", ["vertebrate", "động vật có xương sống", "animals with backbones", "animals with a backbone"])],
        think: [T("Chim và thú là hai lớp khác nhau. Chúng cùng nằm trong nhóm lớn nào chứa năm lớp (Mở rộng 4.4)?", "Birds and mammals are different classes. Which big group contains all five classes (Going further 4.4)?"),
          T("«Máu nóng» không được tính – đề hỏi nhóm trong cách phân loại.", "'Warm-blooded' is not accepted – the question asks for a group in classification.")],
        links: [X(4, "4.4"), L(4, "4.4", 9)],
        answer: A("Động vật có xương sống (vertebrates).", "Vertebrates (animals with backbones).",
          "Mở rộng 4.4: động vật có xương sống được chia thành 5 lớp: cá, lưỡng cư, bò sát, chim, thú. Chim sẻ đồng là chim, người, chó và cá voi là thú – tất cả đều thuộc nhóm này.",
          "Going further 4.4: vertebrates are divided into 5 classes: fish, amphibians, reptiles, birds and mammals. The chaffinch is a bird; the human, dog and whale are mammals – all are in this group.") },
      { id: "c", marks: 1, stim: [TXT("Đề vẽ xương chi trước của bốn con: chi trước của cá voi ngắn, rộng và dẹt, các xương ngón xoè ra.", "The paper shows the bones of the front limbs of the four animals: the whale's front limb is short, wide and flat, with spread-out finger bones.")],
        ask: T("(c) Hình dạng chi trước của cá voi thích nghi với việc di chuyển trong nước như thế nào?", "(c) Describe how the shape of the whale's front limb is adapted for moving in water."),
        think: [T("Mái chèo của thuyền có dạng gì để đẩy được nhiều nước?", "What shape is a boat's paddle, so that it pushes a lot of water?"),
          T("«To» hay «khoẻ» thì chưa đủ – hãy tả hình dạng.", "'Big' or 'strong' is not enough – describe the shape.")],
        links: [X(4, "4.1")],
        answer: A("Nó có dạng mái chèo (giống vây) – rộng, dẹt, diện tích lớn để đẩy nước.", "It is paddle-shaped (fin-like) – wide and flat with a large surface to push water.",
          "Mở rộng 4.1: động vật bơi giỏi thường có thân thuôn, vây hoặc chi dạng mái chèo. Chi trước rộng và dẹt của cá voi đẩy được nhiều nước như một mái chèo.",
          "Going further 4.1: good swimmers often have a streamlined body and fins or paddle-shaped limbs. The whale's wide, flat front limb pushes a lot of water like a paddle."),
        scheme: [P("dạng mái chèo / giống vây / rộng, dẹt, diện tích lớn", "paddle-shaped / fin-like / wide, flat, large surface",
          ["paddle", "fin", "flat", "wide", "large surface", "surface", "flipper", "streamline", "mái chèo", "vây", "dẹt", "rộng", "bề mặt"])] },
      { id: "d", marks: 1, ask: T("(d) Xương của chim rỗng. Điều đó giúp chim bay như thế nào?", "(d) The bones of birds are hollow. How does this help birds to fly?"),
        think: [T("Một ống rỗng và một thanh đặc cùng cỡ: cái nào nặng hơn? Bay có dễ hơn khi cơ thể nhẹ không?", "A hollow tube and a solid rod of the same size: which is heavier? Is flying easier when the body is light?")],
        links: [X(4, "4.1")],
        answer: A("Xương rỗng làm chim nhẹ hơn, nên dễ bay.", "Hollow bones make the bird lighter, so flying is easier.",
          "Mở rộng 4.1: xương rỗng làm chim nhẹ để bay.", "Going further 4.1: hollow bones make a bird light enough to fly."),
        scheme: [P("nhẹ hơn", "lighter / light", ["light", "weigh", "nhẹ"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "KEYQ5", topic: T("Tám sinh vật A–H", "Eight living things A–H"),
      stim: [{ type: "table", caption: T("Tám sinh vật (organisms) trên đề", "The eight organisms on the paper"), head: [T("chữ", "letter"), T("hình vẽ", "drawing")],
        rows: [["A", T("một con chim", "a bird")], ["B", T("một cây có hoa", "a flowering plant")], ["C", T("một cậu bé", "a boy")], ["D", T("một cây gỗ", "a tree")],
          ["E", T("một con cá", "a fish")], ["F", T("một con ếch", "a frog")], ["G", T("một con rắn", "a snake")], ["H", T("một khóm cỏ", "a clump of grass")]] }], items: [
      { id: "a", marks: 1, ask: T("(a) Ghi chữ cái của một sinh vật dùng mang để lấy oxygen.", "(a) Give the letter of one living thing which uses gills to take in oxygen."),
        fields: [txt(T("chữ cái", "letter"), "E", [])],
        think: [T("Mang dùng để thở dưới nước. Sinh vật nào sống suốt đời dưới nước?", "Gills are for breathing under water. Which living thing spends its whole life in water?")],
        links: [X(4, "4.4")],
        answer: A("E (con cá).", "E (the fish).", "Mở rộng 4.4: cá thở bằng mang.", "Going further 4.4: fish breathe with gills.") },
      { id: "b", marks: 1, ask: T("(b) Ghi chữ cái của một sinh vật tạo ra hạt.", "(b) Give the letter of one living thing which produces seeds."),
        fields: [txt(T("chữ cái", "letter"), "B", ["D", "H"])],
        think: [T("Hạt là thứ thực vật tạo ra để mọc thành cây mới. Những chữ nào là thực vật?", "Seeds are made by plants to grow into new plants. Which letters are plants?")],
        links: [L(4, "4.1", 7), X(4, "4.1")],
        answer: A("B (cây có hoa) – cũng đúng: D hoặc H.", "B (the flowering plant) – D or H are also right.",
          "Bài 4.1, ý 8: sinh vật sinh ra con cùng loại; Mở rộng 4.1: hạt khô vẫn sống và nảy mầm khi có nước, hơi ấm. Cây có hoa, cây gỗ và cỏ đều là thực vật tạo hạt.",
          "Lesson 4.1, idea 8: organisms produce young of the same kind; Going further 4.1: dry seeds are alive and germinate with water and warmth. The flowering plant, the tree and the grass all make seeds.") },
      { id: "c", marks: 1, ask: T("(c) Ghi chữ cái của một sinh vật thở bằng phổi.", "(c) Give the letter of one living thing which uses lungs to breathe."),
        fields: [txt(T("chữ cái", "letter"), "C", ["A", "F", "G"])],
        think: [T("Thực vật không có phổi, cá dùng mang. Những động vật còn lại hít không khí bằng gì?", "Plants have no lungs and the fish uses gills. What do the other animals breathe air with?")],
        links: [X(4, "4.4")],
        answer: A("C (cậu bé) – cũng đúng: A, F hoặc G.", "C (the boy) – A, F or G are also right.",
          "Mở rộng 4.4: cá thở bằng mang. Các động vật còn lại trong hình – chim, cậu bé, ếch trưởng thành, rắn – hít không khí bằng phổi; thực vật không có phổi.",
          "Going further 4.4: fish breathe with gills. The other animals in the drawing – the bird, the boy, the adult frog and the snake – breathe air with lungs; plants have no lungs.") },
      { id: "d", marks: 2, distinct: true, ask: T("(d) Ghi chữ cái của hai sinh vật đẻ trứng trong nước.", "(d) Give the letters of two living things which lay eggs in water."),
        fields: [txt(T("chữ 1", "letter 1"), "E", ["F"]), txt(T("chữ 2", "letter 2"), "F", ["E"])],
        think: [T("Trứng không có vỏ cứng sẽ khô trên cạn. Hai lớp nào đẻ loại trứng mềm đó (Mở rộng 4.4)?", "Eggs without a hard shell dry out on land. Which two classes lay such soft eggs (Going further 4.4)?")],
        links: [X(4, "4.4")],
        answer: A("E (cá) và F (ếch).", "E (the fish) and F (the frog).", "Mở rộng 4.4: cá và lưỡng cư đẻ trứng không có vỏ cứng trong nước; chim và bò sát đẻ trứng có vỏ trên cạn.",
          "Going further 4.4: fish and amphibians lay eggs without hard shells in water; birds and reptiles lay shelled eggs on land.") },
      { id: "e", marks: 2, distinct: true, ask: T("(e) Ghi chữ cái của hai sinh vật có cơ thể phủ vảy.", "(e) Give the letters of two living things which are covered in scales."),
        fields: [txt(T("chữ 1", "letter 1"), "E", ["G"]), txt(T("chữ 2", "letter 2"), "G", ["E"])],
        think: [T("Hai lớp nào có vảy (Mở rộng 4.4)? Tìm một đại diện của mỗi lớp trong bảng.", "Which two classes have scales (Going further 4.4)? Find one of each in the table.")],
        links: [X(4, "4.4")],
        answer: A("E (cá) và G (rắn).", "E (the fish) and G (the snake).", "Mở rộng 4.4: cá có vảy; bò sát (rắn là bò sát không chân) có da khô phủ vảy.",
          "Going further 4.4: fish have scales; reptiles (a snake is a legless reptile) have dry, scaly skin.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "KEYQ6", topic: T("Bốn bạn xếp động vật thành hai nhóm", "Four learners sort animals into two groups"),
      stim: [TXT("Bốn cách chia sinh vật (organisms) thành hai nhóm: 1. Có cánh / không có cánh. 2. Có xương sống / không có xương sống. 3. Nuôi con bằng sữa / không nuôi con bằng sữa. 4. Có chân màng / không có chân màng.",
        "Four ways to sort organisms into two groups: 1. They have wings / they do not. 2. They have a backbone / they do not. 3. They feed their young on milk / they do not. 4. They have webbed feet / they do not."),
        { type: "table", caption: T("Năm con vật: vịt, bướm, nhện, cá, mèo. Cách chia của từng bạn", "Five animals: duck, butterfly, spider, fish, cat. How each learner split them"),
          head: [T("bạn", "learner"), T("nhóm thứ nhất", "first group"), T("nhóm thứ hai", "second group")],
          rows: [["Kate", T("vịt, cá, mèo", "duck, fish, cat"), T("bướm, nhện", "butterfly, spider")], ["Tom", T("vịt, bướm", "duck, butterfly"), T("nhện, cá, mèo", "spider, fish, cat")],
            ["Dylan", T("vịt", "duck"), T("mèo, nhện, bướm, cá", "cat, spider, butterfly, fish")], ["Rania", T("mèo", "cat"), T("vịt, bướm, nhện, cá", "duck, butterfly, spider, fish")]] }], items: [
      { id: "a", marks: 4, ask: T("(a)–(d) Mỗi bạn đã chia theo cách số mấy?", "(a)–(d) Which way (number) did each learner use?"),
        fields: [mc("Kate", ["1", "2", "3", "4"], 1), mc("Tom", ["1", "2", "3", "4"], 0), mc("Dylan", ["1", "2", "3", "4"], 3), mc("Rania", ["1", "2", "3", "4"], 2)],
        think: [T("Với mỗi bạn, hỏi: các con trong nhóm thứ nhất có chung điều gì mà mọi con trong nhóm thứ hai đều không có?", "For each learner ask: what do all animals in the first group share that no animal in the second group has?"),
          T("Thử lần lượt bốn câu hỏi; câu nào chia đúng y như vậy là đáp án.", "Try each of the four questions in turn; the one that splits them exactly that way is the answer.")],
        links: [L(4, "4.5", 2), L(4, "4.5", 3), X(4, "4.4")],
        answer: A("Kate: 2 (có xương sống). Tom: 1 (có cánh). Dylan: 4 (chân màng). Rania: 3 (nuôi con bằng sữa).", "Kate: 2 (backbone). Tom: 1 (wings). Dylan: 4 (webbed feet). Rania: 3 (feed young on milk).",
          "Bài 4.5, ý 3–4: mỗi câu hỏi dùng một đặc điểm để chia nhóm làm hai. Mở rộng 4.4: vịt, cá, mèo có xương sống, bướm và nhện thì không; vịt và bướm có cánh; chỉ vịt có chân màng; chỉ mèo (thú) nuôi con bằng sữa.",
          "Lesson 4.5, ideas 3–4: each question uses one feature to split a group in two. Going further 4.4: the duck, fish and cat have backbones and the butterfly and spider do not; the duck and butterfly have wings; only the duck has webbed feet; only the cat (a mammal) feeds its young on milk.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "KEYQ7", topic: T("Năm lớp động vật có xương sống; Megatherium và con ếch", "The five vertebrate groups; Megatherium and the frog"), stimShows: true,
      stim: [TXT("Năm nhóm chính của động vật có xương sống (vertebrate) là: fish (cá), amphibians (lưỡng cư), reptiles (bò sát), birds (chim), mammals (thú).", "The five main groups of vertebrate animals are: fish, amphibians, reptiles, birds, mammals.")], items: [
      { id: "a", marks: 1, ask: T("(a) Câu nào đúng? Chọn một.", "(a) Which sentence is true? Choose one."),
        fields: [mc("", [T("Mọi động vật có xương sống đều thở bằng phổi.", "All vertebrates breathe with lungs."), T("Mọi động vật có xương sống đều có bốn chân.", "All vertebrates have four legs."),
          T("Mọi động vật có xương sống đều có xương sống.", "All vertebrates have a backbone."), T("Mọi động vật có xương sống đều sống trên cạn.", "All vertebrates live on land.")], 2)],
        think: [T("Với mỗi câu, tìm một con vật làm câu đó sai: cá thở bằng gì? rắn có mấy chân? cá sống ở đâu?", "For each sentence, find one animal that makes it false: what does a fish breathe with? how many legs has a snake? where do fish live?")],
        links: [X(4, "4.4")],
        answer: A("«Mọi động vật có xương sống đều có xương sống.»", "'All vertebrates have a backbone.'",
          "Mở rộng 4.4: động vật có xương sống là động vật có xương sống – đó là định nghĩa. Cá thở bằng mang và sống dưới nước, rắn không có chân, nên ba câu kia sai.",
          "Going further 4.4: vertebrates are animals with a backbone – that is the definition. Fish use gills and live in water, snakes have no legs, so the other three are false.") },
      { id: "b1", marks: 1, stim: [TXT("Megatherium là một loài thú lớn, nay đã tuyệt chủng. Hình vẽ theo phỏng đoán của các nhà khoa học: một con vật bốn chân to lớn, móng vuốt dài và cong, mõm dài, tai nhỏ, cả thân vẽ bằng những nét lông dài bờm xờm.", "Megatherium was a large mammal, now extinct. The scientists' drawing shows a huge four-legged animal with long curved claws, a long snout and small ears, its whole body drawn with long shaggy hair strokes.")],
        ask: T("(b)(i) Nhìn hình, làm sao biết Megatherium là thú?", "(b)(i) How can you tell from the drawing that Megatherium was a mammal?"),
        think: [T("Trong các đặc điểm của thú ở Mở rộng 4.4, đặc điểm nào nhìn thấy được trên một hình vẽ?", "Of the mammal features in Going further 4.4, which one can you see in a drawing?")],
        links: [X(4, "4.4")],
        answer: A("Nó có lông mao (tóc) phủ cơ thể (cũng đúng: tai ngoài).", "It had fur or hair (also right: ears on the outside of its body).",
          "Mở rộng 4.4: thú có lông mao hoặc tóc và tai ngoài. Hình vẽ cho thấy lớp lông dài phủ khắp cơ thể. («Có bộ lông» (coat) chung chung không được tính.)",
          "Going further 4.4: mammals have fur or hair and external ears. The drawing shows long hair all over the body. ('It has a coat' is not accepted.)"),
        scheme: [P("có lông mao / tóc / tai ngoài", "fur / hair / external ears", ["fur", "hair", "ear", "lông", "tai"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nêu một điểm khác nữa giúp phân biệt thú với các động vật có xương sống khác.", "(b)(ii) Give one other way that mammals are different from other vertebrate animals."),
        think: [T("Con non của thú ra đời và được nuôi thế nào?", "How are a mammal's young born and fed?"),
          T("«Máu nóng» không được tính.", "'Warm-blooded' is not accepted.")],
        links: [X(4, "4.4")],
        answer: A("Thú nuôi con bằng sữa (cũng đúng: đẻ con, có tuyến sữa).", "They feed their young on milk (also right: give birth to live young; have mammary glands).",
          "Mở rộng 4.4: hầu hết thú đẻ con – con non lớn lên trong cơ thể mẹ – và được nuôi bằng sữa mẹ.", "Going further 4.4: most mammals give birth to live young, which grow inside the mother, and are fed on her milk."),
        scheme: [P("nuôi con bằng sữa / đẻ con / tuyến sữa", "milk for the young / live young / mammary glands",
          ["milk", "suckle", "live young", "give birth", "do not lay eggs", "mammary", "teat", "sữa", "đẻ con", "tuyến sữa"])] },
      { id: "c1", marks: 1, stim: [TXT("Hình vẽ một con ếch đang ngồi: mắt to lồi, miệng rộng, chân trước ngắn, chân sau dài và to gập lại, bàn chân sau có màng giữa các ngón, da trơn có đốm.", "The drawing shows a sitting frog: big bulging eyes, a wide mouth, short front legs, long big back legs folded up, webs between the toes of the back feet, smooth spotted skin.")],
        ask: T("(c)(i) Ếch thuộc nhóm động vật có xương sống nào?", "(c)(i) Which group of vertebrates does the frog belong to?"),
        fields: [txt(T("nhóm", "group"), "amphibians", ["amphibian", "lưỡng cư", "lớp lưỡng cư"])],
        think: [T("Ếch có da ẩm trơn, không vảy, sống cả dưới nước lẫn trên cạn. Lớp nào trong Mở rộng 4.4?", "A frog has moist smooth skin without scales and lives both in water and on land. Which class in Going further 4.4?")],
        links: [X(4, "4.4")],
        answer: A("Lưỡng cư (amphibians).", "Amphibians.", "Mở rộng 4.4: lưỡng cư (ví dụ ếch) có da ẩm, trơn, không vảy; con trưởng thành có chân.",
          "Going further 4.4: amphibians (e.g. frogs) have moist, smooth skin without scales; adults have legs.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Nêu một đặc điểm giúp ếch nhảy.", "(c)(ii) Give one way the frog is adapted for jumping."),
        think: [T("Bộ phận nào đẩy cơ thể bật lên khi nhảy? Nó trông thế nào trên hình?", "Which part pushes the body up in a jump? What does it look like in the drawing?")],
        links: [X(4, "4.1")],
        answer: A("Chân sau dài và khoẻ.", "Long, strong back legs.", "Mở rộng 4.1: chân sau dài khoẻ giúp ếch nhảy xa.", "Going further 4.1: long, strong back legs help a frog jump."),
        scheme: [P("chân (sau) dài / to / khoẻ", "long / big / strong (back) legs", ["leg", "chân"])] },
      { id: "c3", marks: 1, ask: T("(c)(iii) Nêu một đặc điểm giúp ếch di chuyển trong nước.", "(c)(iii) Give one way the frog is adapted for moving about in water."),
        think: [T("Nhìn bàn chân sau: giữa các ngón có gì? Nó giúp đẩy nước thế nào?", "Look at the back feet: what is between the toes? How does that help push water?")],
        links: [X(4, "4.1")],
        answer: A("Chân có màng (cũng đúng: chân sau khoẻ; da trơn; thân thuôn).", "Webbed feet (also right: strong back legs; smooth skin; streamlined).",
          "Mở rộng 4.1: động vật bơi giỏi thường có chân có màng và thân thuôn. Màng giữa các ngón chân ếch đẩy được nhiều nước.",
          "Going further 4.1: good swimmers often have webbed feet and a streamlined body. The webs between a frog's toes push a lot of water."),
        scheme: [P("chân có màng / chân sau khoẻ / da trơn / thân thuôn", "webbed feet / strong back legs / smooth skin / streamlined",
          ["web", "flipper", "big feet", "strong", "smooth", "streamline", "màng", "khoẻ", "khỏe", "trơn", "thuôn"])] },
      { id: "d", marks: 1, stim: [TXT("Hình vẽ trứng ếch: mỗi trứng nằm trong một khối thạch (jelly). Ếch cái đẻ trứng trong nước.", "The drawing shows frog's eggs: each egg sits in a ball of jelly. The female frog lays her eggs in water.")],
        ask: T("(d) Nêu một lí do trứng ếch phải được đẻ trong nước.", "(d) Give one reason why frog's eggs must be laid in water."),
        think: [T("Trứng ếch có vỏ cứng như trứng gà không? Lớp thạch ra khỏi nước sẽ ra sao?", "Do frog's eggs have a hard shell like a hen's egg? What happens to the jelly out of water?"),
          T("Khi nở ra, nòng nọc thở bằng gì?", "When they hatch, what do tadpoles breathe with?")],
        links: [X(4, "4.4")],
        answer: A("Trứng không có vỏ cứng (chỉ có lớp thạch), nên ra khỏi nước sẽ bị khô. (Cũng đúng: nòng nọc có mang, chỉ sống được trong nước; trứng được thụ tinh trong nước.)",
          "The eggs have no shell (only jelly), so they would dry out on land. (Also right: tadpoles have gills and can live only in water; the eggs are fertilised in water.)",
          "Mở rộng 4.4: cá và lưỡng cư đẻ trứng không có vỏ cứng trong nước; trứng ếch được bọc trong lớp thạch và ra khỏi nước sẽ khô. (Không chấp nhận «để tránh kẻ săn mồi».)",
          "Going further 4.4: fish and amphibians lay eggs without hard shells in water; frog eggs are wrapped in jelly and dry out out of water. ('To protect them from predators' is not accepted.)"),
        scheme: [P("không có vỏ / sẽ bị khô / nòng nọc có mang / thụ tinh trong nước", "no shell / would dry out / tadpoles have gills / fertilised in water",
          ["shell", "dry", "jelly", "gill", "fertilised", "fertilized", "vỏ", "khô", "thạch", "mang", "thụ tinh"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "KEYQ8", topic: T("Dùng khoá để gọi tên bốn con nhện", "Using a key to name four spiders"), stimShows: true,
      stim: [SVG(Q8_SPIDERS, "Bốn con nhện A–D nhìn từ trên xuống (vẽ lại theo đề; nhãn «mouthparts» = phần miệng).", "Four spiders A–D seen from above (redrawn from the paper; 'mouthparts' as labelled)."),
        { type: "table", caption: T("Khoá phân loại trên đề (bắt đầu ở 1)", "The key on the paper (start at 1)"), head: [T("bước", "step"), T("nhận định", "statement"), T("tiếp theo", "next")],
          rows: [["1", T("Phần miệng của nhện tròn", "The spider's mouthparts are rounded"), T("tới 2", "go to 2")], ["", T("Phần miệng của nhện nhọn", "The spider's mouthparts are pointed"), T("tới 3", "go to 3")],
            ["2", T("Hai phần chính của cơ thể nhện có kích thước khác nhau", "The two main parts of the spider's body are different sizes"), "Jumping Spider"],
            ["", T("Hai phần chính của cơ thể nhện có kích thước gần bằng nhau", "The two main parts of the spider's body are about the same size"), "House Spider"],
            ["3", T("Chân nhện dài gần bằng cơ thể", "The spider's legs are about the same length as the body"), "Wolf Spider"],
            ["", T("Chân nhện dài hơn cơ thể rất nhiều", "The spider's legs are much longer than the body"), "Orb Weaving Spider"]] }], items: [
      { id: "a", marks: 4, ask: T("Dùng khoá phân loại để tìm tên từng con nhện (follow the key, bắt đầu ở bước 1).", "Use the key to find the name of each spider (follow the key, starting at 1)."),
        fields: ["A", "B", "C", "D"].map(function (l, i) { return mc(T("nhện " + l, "spider " + l), ["Jumping Spider", "House Spider", "Wolf Spider", "Orb Weaving Spider"], [3, 0, 2, 1][i]); }),
        think: [T("Làm từng con một. Bước 1: nhìn kĩ phần miệng – hai núm tròn hay hai móc nhọn?", "Do one spider at a time. Step 1: look closely at the mouthparts – two round bumps or two sharp points?"),
          T("Bước 2 so hai phần cơ thể với nhau; bước 3 so độ dài chân với độ dài cả cơ thể.", "Step 2 compares the two body parts with each other; step 3 compares the leg length with the whole body length.")],
        links: [L(4, "4.4", 4), L(4, "4.4", 5), L(4, "4.4", 6)],
        answer: A("A: Orb Weaving Spider. B: Jumping Spider. C: Wolf Spider. D: House Spider.", "A: Orb Weaving Spider. B: Jumping Spider. C: Wolf Spider. D: House Spider.",
          "Bài 4.4, ý 6–7: khoá dạng cặp nhận định – chọn nhận định đúng rồi đi tới số được chỉ. A: miệng nhọn → 3 → chân dài hơn thân rất nhiều. B: miệng tròn → 2 → phần trước to, phần sau nhỏ. C: miệng nhọn → 3 → chân dài gần bằng thân. D: miệng tròn → 2 → hai phần gần bằng nhau.",
          "Lesson 4.4, ideas 6–7: a key of paired statements – choose the true one and go to the number it gives. A: pointed → 3 → legs much longer than the body. B: rounded → 2 → front part big, back part small. C: pointed → 3 → legs about as long as the body. D: rounded → 2 → both parts about the same size.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "KEYQ9", topic: T("Động vật sống ở sông và ô nhiễm", "River animals and pollution"), stimShows: true,
      stim: [SVG(Q9_ANIMALS, "Năm động vật A–E sống ở các đoạn sông khác nhau (vẽ lại theo đề).", "Five animals A–E that live in different parts of a river (redrawn from the paper).")], items: [
      { id: "a", marks: 3, stim: [SVG(Q9_KEY, "Khoá phân loại dạng sơ đồ trên đề.", "The branching key printed on the paper.")],
        ask: T("(a) Dùng khoá phân loại để gọi tên động vật A, B và C.", "(a) Use the key to identify animals A, B and C."),
        fields: ["A", "B", "C"].map(function (l, i) { return mc(l, ["tubifex", "lymnaea", "water beetle", "mayfly nymph", "water spider", "water louse"], [3, 2, 1][i]); }),
        think: [T("Bắt đầu ở ô «animal» trên cùng: con vật có chân không? Nếu có, đếm số cặp chân (một cặp = hai chân, mỗi bên một).", "Start at the top box 'animal': does it have legs? If so, count the pairs of legs (one pair = two legs, one on each side)."),
          T("Với con có ba cặp chân: nhìn phía sau thân xem có đuôi (những sợi dài) không.", "For an animal with three pairs: look at the back end – is there a tail (long threads)?")],
        links: [L(4, "4.4", 4), L(4, "4.4", 3)],
        answer: A("A: mayfly nymph (ấu trùng phù du). B: water beetle (bọ nước). C: lymnaea (ốc).", "A: mayfly nymph. B: water beetle. C: lymnaea.",
          "Bài 4.4, ý 5: bắt đầu ở trên cùng, trả lời có/không và đi theo đường nối. A: có chân → 3 cặp → có đuôi → mayfly nymph. B: có chân → 3 cặp → không đuôi → water beetle. C: không chân → có vỏ → lymnaea.",
          "Lesson 4.4, idea 5: start at the top, answer yes or no and follow the line. A: legs → 3 pairs → tail → mayfly nymph. B: legs → 3 pairs → no tail → water beetle. C: no legs → shell → lymnaea.") },
      { id: "b1", marks: 1, stim: [TXT("Nước thải làm ô nhiễm sông ở điểm X; càng xuôi dòng, ô nhiễm càng giảm. Phía trên X (nước sạch): gặp A, B, C và D. Ngay dưới X (ô nhiễm nặng): chỉ gặp E. Xa hơn (bớt ô nhiễm): gặp C, D và E. Xa nữa: gặp A, B, C và D.",
          "Sewage pollutes the river at X; the pollution gets less further downstream. Above X (clean water): A, B, C and D are found. Just below X (heavily polluted): only E. Further down (less polluted): C, D and E. Further still: A, B, C and D.")],
        ask: T("(b)(i) Con vật nào sống tốt nhất trong nước ô nhiễm? Ghi chữ cái.", "(b)(i) Which animal survives best in polluted water? Give the letter."),
        fields: [txt(T("chữ cái", "letter"), "E", [])],
        think: [T("Ở chỗ ô nhiễm nặng nhất, con nào vẫn còn sống?", "In the most polluted part, which animal is still found?")],
        links: [L(7, "7.4", 9), L(7, "7.2", 0)],
        answer: A("E (giun tubifex).", "E (tubifex).", "Bài 7.2, ý 1: sinh vật bị ảnh hưởng bởi môi trường sống; bài 7.4, ý 10: chất độc có thể làm hại động vật. Ngay dưới X, nước ô nhiễm nặng nhất, chỉ còn E sống được.",
          "Lesson 7.2, idea 1: organisms are affected by their environment; lesson 7.4, idea 10: pollutants can harm animals. Just below X, where pollution is worst, only E is found.") },
      { id: "b2", marks: 2, distinct: true, ask: T("(b)(ii) Hai con vật nào không sống được trong nước ô nhiễm? Ghi chữ cái.", "(b)(ii) Two of the animals cannot live in polluted water. Give their letters."),
        fields: [txt(T("chữ 1", "letter 1"), "A", ["B"]), txt(T("chữ 2", "letter 2"), "B", ["A"])],
        think: [T("Xem đoạn «bớt ô nhiễm»: so với đoạn nước sạch, những con nào biến mất?", "Look at the 'less polluted' stretch: compared with clean water, which animals are missing?")],
        links: [L(7, "7.4", 9), L(7, "7.2", 0)],
        answer: A("A và B (ấu trùng phù du và bọ nước).", "A and B (the mayfly nymph and the water beetle).",
          "Đọc thông tin sông: A và B chỉ có ở nước sạch (trên X và rất xa phía dưới), không có ở cả hai đoạn ô nhiễm; C và D thì sống được ở đoạn bớt ô nhiễm.",
          "Reading the river information: A and B are found only in clean water (above X and far downstream), never in either polluted stretch; C and D survive where it is less polluted.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "KEYQ10", topic: T("Bốn loài thú khác nhau", "Four different mammals"), stimShows: true,
      stim: [TXT("Đề vẽ bốn loài thú, có ghi tên: hedgehog (nhím – lưng đầy gai cứng), musk ox (bò xạ – lông rất dày và dài), seal (hải cẩu – thân thuôn, chi dạng mái chèo), bat (dơi – cánh bằng da).",
        "The paper shows four mammals, each named: a hedgehog (covered in stiff spines), a musk ox (very thick, long hair), a seal (streamlined body, flippers) and a bat (skin wings).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Ghi tên một loài thú trong hình thích nghi để bơi.", "(a)(i) Write the name of one of these mammals which is adapted for swimming."),
        fields: [txt(T("tên", "name"), "seal", ["seals", "hải cẩu", "con hải cẩu"])],
        think: [T("Mở rộng 4.1: động vật bơi giỏi có thân thuôn và chi dạng mái chèo. Con nào có những thứ đó?", "Going further 4.1: good swimmers have a streamlined body and paddle-shaped limbs. Which one has them?")],
        links: [X(4, "4.1")],
        answer: A("Hải cẩu (seal).", "The seal.", "Mở rộng 4.1: động vật bơi giỏi thường có thân thuôn và chi dạng mái chèo – hải cẩu có cả hai.",
          "Going further 4.1: good swimmers often have a streamlined body and paddle-shaped limbs – the seal has both.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Ghi tên một loài thú trong hình thích nghi để sống ở nơi rất lạnh.", "(a)(ii) Write the name of one of these mammals which is adapted for living in very cold places."),
        fields: [txt(T("tên", "name"), "musk ox", ["musk oxen", "muskox", "bò xạ", "bò xạ hương", "seal", "seals", "hải cẩu", "con hải cẩu"])],
        think: [T("Thứ gì giữ ấm cho thú (Mở rộng 4.1)? Con nào có nhiều thứ đó nhất?", "What keeps a mammal warm (Going further 4.1)? Which one has most of it?")],
        links: [X(4, "4.1")],
        answer: A("Bò xạ (musk ox) – cũng đúng: hải cẩu.", "The musk ox – the seal is also right.",
          "Mở rộng 4.1: lông dày giữ ấm ở nơi rất lạnh. Bò xạ có bộ lông rất dày và dài; hải cẩu cũng sống ở biển lạnh (có lớp mỡ dày).",
          "Going further 4.1: thick fur keeps an animal warm in very cold places. The musk ox has very thick, long hair; the seal also lives in cold seas (with thick fat).") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Ghi tên một loài thú trong hình có lông biến đổi để tự vệ trước kẻ săn mồi.", "(a)(iii) Write the name of one of these mammals whose hair is adapted to protect it from predators."),
        fields: [txt(T("tên", "name"), "hedgehog", ["hedgehogs", "nhím", "con nhím"])],
        think: [T("Lông của con nào cứng và nhọn, khiến kẻ săn mồi khó cắn?", "Whose hairs are stiff and sharp, so a predator cannot bite it easily?")],
        links: [X(4, "4.1")],
        answer: A("Nhím (hedgehog).", "The hedgehog.", "Mở rộng 4.1: gai cứng giúp tránh kẻ săn mồi. Gai của nhím là những sợi lông biến đổi thành cứng, nhọn.",
          "Going further 4.1: stiff spines protect against predators. A hedgehog's spines are hairs that have become stiff and sharp.") },
      { id: "b", marks: 3, ask: T("(b) Chọn ba câu mô tả đúng nhất về thú (đánh dấu ba câu, để trống ba câu).", "(b) Tick the three sentences which best describe mammals (tick three, leave three empty)."),
        fields: [mc(T("Thú cái tiết sữa nuôi con.", "Female mammals produce milk to feed their young."), TICK, 0), mc(T("Thú ngủ vào ban đêm.", "Mammals sleep at night."), TICK, 1),
          mc(T("Thú ăn thịt.", "Mammals eat meat."), TICK, 1), mc(T("Thú đi bằng hai chân.", "Mammals walk on two legs."), TICK, 1),
          mc(T("Con non của thú lớn lên trong cơ thể mẹ.", "Young mammals develop inside the mother's body."), TICK, 0), mc(T("Thú có lông mao trên cơ thể.", "Mammals have hair on their bodies."), TICK, 0)],
        think: [T("Một câu đúng phải đúng với mọi loài thú. Với mỗi câu, thử tìm một loài thú làm nó sai (dơi ngủ lúc nào? bò ăn gì? chó đi mấy chân?).", "A true sentence must fit every mammal. For each, try to find one mammal that breaks it (when do bats sleep? what do cows eat? how many legs does a dog walk on?).")],
        links: [X(4, "4.4")],
        answer: A("Đánh dấu: «Thú cái tiết sữa nuôi con», «Con non lớn lên trong cơ thể mẹ», «Thú có lông mao trên cơ thể». Để trống ba câu còn lại.",
          "Tick: 'Female mammals produce milk to feed their young', 'Young mammals develop inside the mother's body', 'Mammals have hair on their bodies'. Leave the other three empty.",
          "Mở rộng 4.4: thú có lông mao hoặc tóc, đẻ con (con non lớn lên trong cơ thể mẹ) và nuôi con bằng sữa. Dơi ngủ ban ngày, bò ăn cỏ, chó đi bốn chân – nên ba câu kia không đúng với mọi loài thú.",
          "Going further 4.4: mammals have fur or hair, give birth to live young that grow inside the mother, and feed them on milk. Bats sleep by day, cows eat grass, dogs walk on four legs – so the other three are not true of all mammals.") }
    ] },
    // ---------------- Q11 ----------------
    { id: "KEYQ11", topic: T("Dùng khoá để gọi tên địa y", "Using a key to name lichens"), stimShows: true,
      stim: [{ type: "table", caption: T("Năm loại địa y (sinh vật mọc trên đá hoặc vỏ cây) trên đề", "The five lichens on the paper (organisms that grow on rocks or trees)"),
        head: [T("địa y", "lichen"), T("mô tả hình vẽ", "what the drawing shows")],
        rows: [["A", T("màu xanh lục rất nhạt; mọc trên một cành cây (vỏ cây); có những nhánh ngắn chĩa ra khỏi cành", "very pale green; growing on a twig (tree bark); short branches sticking out from it")],
          ["B", T("màu cam tươi; mọc dẹt sát trên một hòn đá", "bright orange; growing flat on a rock")],
          ["C", T("màu xanh ô liu; mọc trên một khúc gỗ (vỏ cây); những nhánh dài rủ thõng xuống", "olive green; growing on a log (tree bark); long branches dangling down")],
          ["D", T("màu xám xanh nhạt; mọc dẹt sát trên một hòn đá", "pale grey-green; growing flat on a rock")],
          ["E", T("màu vàng xanh nhạt; mọc dẹt sát trên một khúc gỗ", "pale yellow-green; growing flat on a piece of wood")]] },
        { type: "table", caption: T("Khoá phân loại trên đề", "The key on the paper"), head: [T("bước", "step"), T("nhận định", "statement"), T("tiếp theo", "next")],
          rows: [["1", T("Địa y mọc trên vỏ cây", "The lichens grow on tree bark"), T("tới 2", "go to 2")], ["", T("Địa y mọc trên đá", "The lichens grow on rocks"), T("tới 4", "go to 4")],
            ["2", T("Chúng mọc dẹt sát bề mặt", "They grow flat against the surface"), "Parmelia subrudecta"], ["", T("Chúng có nhánh mọc ra khỏi bề mặt", "They have branches which grow away from the surface"), T("tới 3", "go to 3")],
            ["3", T("Chúng có nhánh dài rủ thõng", "They have long dangling branches"), "Usnea"], ["", T("Chúng có nhánh ngắn", "They have short branches"), "Evernia"],
            ["4", T("Chúng màu cam tươi", "They are bright orange"), "Xanthoria"], ["", T("Chúng màu xám xanh nhạt", "They are pale grey-green"), "Parmelia saxatilis"]] }], items: [
      { id: "a", marks: 3, ask: T("Dùng khoá phân loại để gọi tên địa y A, C và D (follow the key, bắt đầu ở bước 1).", "Use the key to identify lichens A, C and D (follow the key, starting at 1)."),
        fields: ["A", "C", "D"].map(function (l, i) { return mc(T("địa y " + l, "lichen " + l), ["Parmelia subrudecta", "Usnea", "Evernia", "Xanthoria", "Parmelia saxatilis"], [2, 1, 4][i]); }),
        think: [T("Bước 1 hỏi địa y mọc trên gì. Đọc cột mô tả: A, C, D mọc trên vỏ cây hay trên đá?", "Step 1 asks what the lichen grows on. Read the descriptions: do A, C and D grow on bark or on rock?"),
          T("Với địa y mọc trên vỏ cây, bước 2 và 3 hỏi về nhánh: có nhánh không, nhánh dài rủ hay ngắn?", "For those on bark, steps 2 and 3 ask about branches: are there any, and are they long and dangling or short?")],
        links: [L(4, "4.4", 5), L(4, "4.4", 6), L(4, "4.4", 4)],
        answer: A("A: Evernia. C: Usnea. D: Parmelia saxatilis.", "A: Evernia. C: Usnea. D: Parmelia saxatilis.",
          "Bài 4.4, ý 6–7: khoá dạng cặp nhận định có số chỉ bước tiếp theo. A: trên vỏ cây → 2 → có nhánh → 3 → nhánh ngắn → Evernia. C: trên vỏ cây → 2 → có nhánh → 3 → nhánh dài rủ → Usnea. D: trên đá → 4 → xám xanh nhạt → Parmelia saxatilis.",
          "Lesson 4.4, ideas 6–7: a key of paired statements with numbers telling you the next step. A: bark → 2 → branches → 3 → short → Evernia. C: bark → 2 → branches → 3 → long and dangling → Usnea. D: rock → 4 → pale grey-green → Parmelia saxatilis.") }
    ] }
  ] });
})();
