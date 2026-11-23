// 📝 Kiểm tra cuối Học kì 1 (End of Term 1 Test), Paper 1 (8 câu, 40 phút). Format: EXAM_GUIDE.md.
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Paper 2 lives in eot1-p2.js.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  // model answer (text) + bridge from the lesson (why); P = one mark-scheme point for a written part
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "eot1"; });
  if (!ex) { ex = { id: "eot1", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Kiểm tra cuối Học kì 1 (End of Term 1 Test)", "End of Term 1 Test");
  ex.note = T("Hai đề, mỗi đề 40 phút: Paper 1 (8 câu) và Paper 2 (10 câu).", "Two papers, 40 minutes each: Paper 1 (8 questions) and Paper 2 (10 questions).");

  const METAL = [T("kim loại", "metal"), T("phi kim", "non-metal")];
  const HILO = [T("cao", "high"), T("thấp", "low")];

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
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + "' fill='currentColor'/>";
  };
  const poly = function (pts, more) { return "<polygon points='" + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + "'" + (more || "") + "/>"; };
  const LEAF = " fill='currentColor' fill-opacity='0.22'";

  // Q1: six leaves A–F, as on the paper (A divided into leaflets, B long and narrow, C oval with a toothed edge,
  // D with several pointed lobes, E round with a toothed edge, F with needle-like parts)
  const Q1_LEAVES = (function () {
    let s = SVG0(360, 290);
    // A: a stalk with paired leaflets and one at the tip
    s += ln(60, 118, 60, 18);
    [30, 46, 62, 78, 94].forEach(function (y, i) {
      const w = 12 - i * 0.4;
      s += "<ellipse cx='" + (60 - w - 2) + "' cy='" + (y + 4) + "' rx='" + w + "' ry='5' transform='rotate(-20 " + (60 - w - 2) + " " + (y + 4) + ")'" + LEAF + "/>";
      s += "<ellipse cx='" + (60 + w + 2) + "' cy='" + y + "' rx='" + w + "' ry='5' transform='rotate(20 " + (60 + w + 2) + " " + y + ")'" + LEAF + "/>";
    });
    s += "<ellipse cx='60' cy='14' rx='5' ry='10'" + LEAF + "/>";
    // B: long narrow curved blade, one pointed end, smooth edge
    s += "<path d='M182,104 C168,80 164,42 171,10 C190,34 195,74 182,104 Z'" + LEAF + "/>" +
      "<path d='M182,104 C177,72 175,40 172,14' stroke-width='0.8'/>" + ln(182, 104, 183, 118);
    // C: oval with one pointed tip and a finely toothed edge, parallel side veins
    const cpts = [];
    for (let k = 0; k <= 48; k++) {
      const t = (k / 48) * 2 * Math.PI;
      const x = 300 + 30 * Math.sin(t) * Math.pow((1 - Math.cos(t)) / 2, 0.6), y = 62 - 48 * Math.cos(t);   // ovate: wide below, pointed tip at the top
      const tooth = k % 2 ? 1.6 : 0;
      cpts.push([x + tooth * Math.sin(t), y - tooth * Math.cos(t)]);
    }
    s += poly(cpts, LEAF) + ln(300, 16, 300, 116, " stroke-width='0.8'");
    [[40, 7], [52, 12], [64, 16], [76, 18], [88, 18], [100, 14]].forEach(function (v) { s += "<path d='M300," + (v[0] + 6) + " L" + (300 - v[1]) + "," + v[0] + " M300," + (v[0] + 6) + " L" + (300 + v[1]) + "," + v[0] + "' stroke-width='0.7'/>"; });
    // D: five pointed lobes with small teeth, long thin stalk
    const dpts = [];
    for (let k = 0; k < 60; k++) {
      const t = (k / 60) * 2 * Math.PI;
      const lobe = Math.pow(Math.abs(Math.cos(2.5 * (t + Math.PI / 2))), 1.6);         // five lobes, one pointing up
      const r = 26 + 22 * lobe + (k % 3 === 0 ? 2.5 : 0);
      dpts.push([60 + r * Math.cos(t), 200 - 6 + r * Math.sin(t) * 0.92]);
    }
    s += poly(dpts, LEAF) + "<path d='M60,212 Q52,240 44,262'/>";
    [-90, -18, 54, 126, 198].forEach(function (d) { const a = d * Math.PI / 180; s += ln(60, 210, r1(60 + 38 * Math.cos(a)), r1(194 + 35 * Math.sin(a)), " stroke-width='0.7'"); });
    // E: round leaf with a toothed edge and a dark midrib with side veins
    const epts = [];
    for (let k = 0; k < 56; k++) {
      const t = (k / 56) * 2 * Math.PI;
      const r = 40 + (k % 2 ? 2.5 : 0);
      epts.push([180 + r * Math.cos(t), 196 + r * Math.sin(t) * 0.92]);
    }
    s += poly(epts, LEAF) + ln(180, 158, 180, 250, " stroke-width='2.2'");
    [174, 188, 202, 216].forEach(function (y) { s += "<path d='M180," + (y + 8) + " L154," + (y - 4) + " M180," + (y + 8) + " L206," + (y - 4) + "' stroke-width='1.1'/>"; });
    // F: a thin stem with many needle-like parts on both sides
    s += "<path d='M300,262 Q301,210 300,152' stroke-width='1.6'/>";
    for (let y = 160; y <= 246; y += 8) {
      const len = 16 - Math.abs(y - 200) / 8;
      s += "<path d='M300," + (y + 4) + " L" + (300 - len) + "," + (y - 6) + " M300," + (y + 4) + " L" + (300 + len) + "," + (y - 6) + "' stroke-width='2.4'/>";
    }
    s += tx(60, 138, "species <tspan font-weight='bold'>A</tspan>", "middle") + tx(180, 138, "species <tspan font-weight='bold'>B</tspan>", "middle") +
      tx(300, 138, "species <tspan font-weight='bold'>C</tspan>", "middle") + tx(60, 284, "species <tspan font-weight='bold'>D</tspan>", "middle") +
      tx(180, 284, "species <tspan font-weight='bold'>E</tspan>", "middle") + tx(300, 284, "species <tspan font-weight='bold'>F</tspan>", "middle");
    return s + "</svg>";
  })();

  // Q1(b): the dichotomous key with its three empty boxes (all printed words copied)
  const Q1_KEY = (function () {
    const qbox = function (x, y, w, lines) {
      let s = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + (lines.length * 15 + 8) + "' stroke-width='1.2'/>";
      lines.forEach(function (l, i) { s += tx(x + 6, y + 16 + i * 15, l, null, 12); });
      return s;
    };
    const dots = function (x1, x2, y) { return ln(x1, y, x2, y, " stroke-dasharray='1.5 3' stroke-width='1'"); };
    let s = SVG0(380, 336);
    s += qbox(125, 4, 130, ["Is the leaf divided", "into many separate", "parts?"]);
    s += arrow(160, 57, 110, 84) + tx(122, 70, "yes", "end", 12) + arrow(220, 57, 270, 84) + tx(258, 70, "no", "start", 12);
    s += qbox(30, 86, 132, ["Are the separate", "parts like needles?"]);
    s += qbox(222, 86, 122, ["Is the leaf round", "in shape?"]);
    s += arrow(62, 125, 46, 146) + tx(48, 136, "yes", "end", 12) + arrow(122, 125, 140, 146) + tx(136, 136, "no", "start", 12);
    s += tx(42, 162, "yew", "middle", 13, true) + tx(144, 162, "rowan", "middle", 13, true);
    s += arrow(258, 125, 244, 146) + tx(246, 136, "yes", "end", 12) + arrow(312, 125, 326, 152) + tx(322, 136, "no", "start", 12);
    s += tx(244, 162, "alder", "middle", 13, true);
    s += qbox(262, 154, 112, ["Does the leaf", "have only one", "pointed end?"]);
    s += arrow(296, 207, 278, 230) + tx(282, 219, "yes", "end", 12) + arrow(340, 207, 352, 230) + tx(350, 219, "no", "start", 12);
    s += tx(376, 246, "vine maple", "end", 12, true);
    s += "<rect x='100' y='232' width='186' height='54' stroke-width='1.2'/>" + dots(110, 276, 248) + dots(110, 276, 263) + dots(110, 270, 278) + tx(277, 281, "?", "start", 12);
    s += arrow(180, 288, 166, 314) + arrow(206, 288, 220, 314);
    s += "<rect x='70' y='292' width='80' height='20' stroke-width='1.2'/>" + dots(78, 142, 306);
    s += "<rect x='236' y='292' width='80' height='20' stroke-width='1.2'/>" + dots(244, 308, 306);
    s += tx(160, 330, "eucalyptus", "middle", 13, true) + tx(232, 330, "beech", "middle", 13, true);
    return s + "</svg>";
  })();

  // Q4: a cell with an unshaded nucleus, oval structures with folded inner lines, dots and small vesicles; A on the outer line, B on one oval
  const Q4_CELL = (function () {
    const mito = function (x, y, rot) {
      return "<g transform='translate(" + x + " " + y + ") rotate(" + rot + ")'><ellipse rx='13' ry='7' fill='currentColor' fill-opacity='0.15'/>" +
        "<path d='M-9,0 L-6,-4 L-3,4 L0,-4 L3,4 L6,-4 L9,0' stroke-width='0.9'/></g>";
    };
    let s = SVG0(340, 200);
    s += "<path d='M40,96 C40,44 130,18 200,22 C262,26 282,64 280,104 C278,150 236,168 160,170 C88,172 40,146 40,96 Z' stroke-width='1.6'/>";
    s += "<ellipse cx='162' cy='96' rx='36' ry='26' stroke-width='1.8'/>";
    s += mito(120, 42, -10) + mito(214, 50, 25) + mito(70, 116, 15) + mito(240, 110, -15) + mito(130, 146, 20) + mito(196, 148, 70);
    [[92, 70], [110, 76], [176, 36], [62, 92], [86, 96], [228, 82], [252, 82], [262, 120], [70, 140], [108, 136], [150, 160], [170, 132], [214, 136], [240, 140]]
      .forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='1.8' fill='currentColor' stroke='none'/>"; });
    s += "<ellipse cx='98' cy='52' rx='5' ry='3.5'/><ellipse cx='246' cy='70' rx='4' ry='3'/><ellipse cx='232' cy='160' rx='4.5' ry='3'/>";
    s += ln(280, 100, 316, 88) + tx(320, 93, "A", "start", 14, true);
    s += ln(124, 152, 100, 186) + tx(92, 196, "B", "middle", 14, true);
    return s + "</svg>";
  })();

  // Q5: a ruler held in one hand; the elastic band is hooked over its far end and pulled back along it
  const Q5_BAND = (function () {
    let s = SVG0(340, 130);
    s += "<rect x='30' y='70' width='270' height='16' rx='2'/>";
    for (let x = 40; x <= 290; x += 10) s += ln(x, 70, x, x % 50 === 0 ? 77 : 74, " stroke-width='0.8'");
    s += "<path d='M300,74 C312,76 312,80 300,82' stroke-width='1.2'/>" + ln(300, 74, 128, 66, " stroke-width='1.2'") + ln(300, 82, 128, 70, " stroke-width='1.2'");
    s += "<path d='M96,54 C110,44 140,50 138,64 C136,76 120,80 104,76 C92,73 86,62 96,54 Z' fill='currentColor' fill-opacity='0.12'/>";
        s += "<path d='M282,66 C300,58 322,62 324,76 C326,92 312,100 296,98 C286,97 280,90 282,80 Z' fill='currentColor' fill-opacity='0.12'/>";
    s += ln(210, 70, 236, 26, " stroke-width='1'") + tx(238, 22, "elastic band", "start", 13);
    return s + "</svg>";
  })();

  // Q8: Hassan's model — hot water in a beaker, plastic sheet held on by an elastic band, ice cubes on top, droplets underneath
  const Q8_MODEL = (function () {
    let s = SVG0(340, 250);
    s += "<path d='M56,74 V226 Q56,236 66,236 H186 Q196,236 196,226 V74'/>";
    s += "<path d='M57,168 H195 V226 Q195,235 186,235 H66 Q57,235 57,226 Z' fill='currentColor' fill-opacity='0.22' stroke='none'/>" + ln(57, 168, 195, 168);
    [80, 104, 128, 152, 174].forEach(function (x, i) {
      s += "<path d='M" + x + ",160 C" + (x - 6) + ",148 " + (x + 6) + ",138 " + x + ",126 C" + (x - 6) + ",116 " + (x + 4) + ",108 " + x + ",100' stroke-width='1' stroke-opacity='0.5'/>";
    });
    s += "<path d='M40,66 Q126,58 212,66 L210,72 Q126,64 42,72 Z' fill='currentColor' fill-opacity='0.12'/>";
    s += "<path d='M42,72 C44,82 50,86 56,84 M210,72 C208,82 202,86 196,84' stroke-width='1.2'/>";
    s += ln(54, 80, 198, 80, " stroke-width='3'");
    [70, 90, 112, 134, 156, 178, 100, 146].forEach(function (x, i) {
      const y = i < 6 ? 74 : 96;
      s += "<path d='M" + x + "," + y + " q-2.5,5 0,7 q2.5,-2 0,-7 Z' fill='currentColor' stroke-width='0.8'/>";
    });
    [[82, 44], [106, 44], [130, 44], [154, 44], [94, 20], [118, 20], [142, 20]].forEach(function (p) {
      s += "<rect x='" + p[0] + "' y='" + p[1] + "' width='22' height='21' rx='3' fill='currentColor' fill-opacity='0.06'/>";
    });
    s += ln(166, 30, 236, 18, " stroke-width='1'") + tx(240, 22, "ice cubes", "start", 13);
    s += ln(206, 64, 236, 56, " stroke-width='1'") + tx(240, 60, "plastic sheet", "start", 13);
    s += ln(198, 80, 236, 108, " stroke-width='1'") + tx(240, 112, "elastic band", "start", 13);
    s += ln(180, 196, 236, 200, " stroke-width='1'") + tx(240, 204, "hot water", "start", 13);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "p1", order: 1, title: T("Paper 1", "Paper 1"), questions: [
    // ---------------- Q1 ----------------
    { id: "P1Q1", topic: T("Lá của sáu loài cây và một khóa lưỡng phân", "Leaves of six tree species and a dichotomous key"),
      stim: [TXT("Hình vẽ lá của sáu loài cây khác nhau, ghi chữ A đến F.", "The drawing shows leaves from six different species of tree, labelled A to F."),
        SVG(Q1_LEAVES, "Lá của sáu loài cây A–F (vẽ lại theo đề).", "Leaves of the six species A–F (redrawn from the paper).")], items: [
      { id: "a", marks: 2, ask: T("(a) Thuật ngữ «loài» (species) nghĩa là gì?", "(a) What does the term species mean?"),
        think: [T("Không phải cứ trông giống nhau là cùng loài. Nhà khoa học dùng phép thử nào để chắc chắn hai sinh vật cùng một loài?", "Looking alike is not enough. What test do scientists use to be sure two organisms belong to one species?"),
          T("Hai ý được chấm: các sinh vật làm được gì với nhau, và con của chúng lớn lên thì thế nào (nhớ ví dụ sư hổ ở bài 4.3).", "Two marks: what the organisms can do together, and what their young can do when they grow up (remember the liger in lesson 4.3).")],
        links: [L(4, "4.3", 8), L(4, "4.3", 4), L(4, "4.3", 5)],
        answer: A("Loài là một nhóm sinh vật có thể sinh sản với nhau và tạo ra con hữu thụ (con lớn lên cũng sinh sản được).",
          "A species is a group of organisms that can breed (reproduce) with each other to produce fertile offspring.",
          "Bài 4.3, ý 9: loài là một nhóm sinh vật có thể sinh sản với nhau để tạo ra con hữu thụ; ý 5–6: con sinh ra cùng loài với bố mẹ và hữu thụ. Hai điểm của câu này chính là hai nửa của định nghĩa: «sinh sản với nhau» và «con hữu thụ».",
          "Lesson 4.3, idea 9: a species is a group of organisms that can breed together to produce fertile offspring; ideas 5–6: the offspring are the same species as the parents and are fertile. The two marks are the two halves of the definition: 'breed together' and 'fertile offspring'."),
        scheme: [P("nhóm sinh vật có thể sinh sản (giao phối) với nhau", "a group of organisms that can breed / reproduce with each other",
            ["breed", "reproduce", "interbreed", "mate", "sinh sản", "giao phối"]),
          P("tạo ra con hữu thụ (con lớn lên cũng sinh sản được)", "to produce fertile offspring",
            ["fertile", "hữu thụ", "offspring that can", "con có thể sinh sản", "con cũng sinh sản"])] },
      { id: "b1", marks: 1, stimShows: true, stim: [SVG(Q1_KEY, "Khóa lưỡng phân trên đề (có ba ô trống).", "The dichotomous key printed on the paper (with three empty boxes).")],
        ask: T("(b)(i) Dùng khóa để gọi tên loài A.", "(b)(i) Use the key to identify species A."),
        fields: [txt("A", "rowan", ["rowan tree", "a rowan", "thanh lương trà", "cây thanh lương trà"])],
        think: [T("Bắt đầu ở ô trên cùng. Lá A có được chia thành nhiều phần nhỏ tách rời không? Đi theo mũi tên tương ứng.", "Start at the top box. Is leaf A divided into many separate parts? Follow that arrow."),
          T("Ở câu hỏi thứ hai, so các phần nhỏ của lá A với lá F: chúng có mảnh như cây kim không?", "At the second question compare A's small parts with leaf F: are they thin like needles?")],
        links: [L(4, "4.4", 4), L(4, "4.4", 1)],
        answer: A("Loài A là rowan (thanh lương trà).", "Species A is rowan.",
          "Bài 4.4, ý 5: bắt đầu từ câu trên cùng, trả lời có/không rồi đi theo đường nối. Lá A chia thành nhiều lá chét tách rời → «yes»; các lá chét bầu dục, rộng, không giống kim → «no» → rowan.",
          "Lesson 4.4, idea 5: start at the top question, answer yes or no and follow the line. Leaf A is divided into many separate leaflets → 'yes'; the leaflets are broad ovals, not needles → 'no' → rowan.") },
      { id: "b2", marks: 2, stim: [TXT("Khóa còn thiếu. Loài B là cây bạch đàn (eucalyptus), loài C là cây dẻ gai (beech).", "The key is incomplete. Species B is a eucalyptus tree. Species C is a beech tree.")],
        ask: T("(b)(ii) Điền ba ô trống trong khóa: một câu hỏi tách B khỏi C, và hai ô trả lời nhỏ ở hai nhánh.", "(b)(ii) Complete the three empty boxes in the key: a question that separates B from C, and the two small answer boxes on its branches."),
        think: [T("Đặt lá B và lá C cạnh nhau. Chúng khác nhau ở điểm nào mà ai nhìn cũng thấy giống nhau: hình dạng? độ dài so với bề rộng? mép lá?", "Put leaves B and C side by side. What difference would everyone see the same way: shape? length compared with width? the edge of the leaf?"),
          T("Viết câu hỏi chỉ trả lời được bằng có/không, giống các câu khác trong khóa. Tránh từ so sánh mơ hồ như «to», «đẹp».", "Write a question with a yes/no answer, like the others in the key. Avoid vague words such as 'big' or 'nice'."),
          T("Ô nhỏ bên trái nằm trên nhánh dẫn tới bạch đàn, ô bên phải dẫn tới dẻ gai. Với câu hỏi của em, B trả lời gì? C trả lời gì?", "The left small box is on the branch to eucalyptus, the right one on the branch to beech. With your question, what does B answer? And C?")],
        links: [L(4, "4.5", 2), L(4, "4.5", 3), X(4, "4.5")],
        answer: A("Ô câu hỏi: «Lá có dài và hẹp không?» (Is the leaf long and thin?). Ô trái (tới bạch đàn): yes. Ô phải (tới dẻ gai): no. (Cũng đúng: «Mép lá có nhẵn không?» – bạch đàn yes, dẻ gai no; hoặc «Mép lá có răng cưa không?» – khi đó bạch đàn no, dẻ gai yes.)",
          "Question box: 'Is the leaf long and thin?' Left box (to eucalyptus): yes. Right box (to beech): no. (Also right: 'Is the edge of the leaf smooth?' – eucalyptus yes, beech no; or 'Does the leaf have a toothed edge?' – then eucalyptus no, beech yes.)",
          "Bài 4.5, ý 3–4: mỗi câu hỏi chia một nhóm thành hai bằng một đặc điểm; Mở rộng 4.5: dùng đặc điểm ai nhìn cũng trả lời giống nhau. Lá B dài, hẹp, mép nhẵn; lá C bầu dục, rộng hơn, mép có răng cưa nhỏ. Câu hỏi về độ dài/hẹp (hoặc về mép lá) tách được hai loài, và câu trả lời có/không ở hai ô phải khớp với loài ở cuối nhánh.",
          "Lesson 4.5, ideas 3–4: each question splits a group into two by one feature; Going further 4.5: use features everyone will answer the same way. Leaf B is long, narrow and smooth-edged; leaf C is a wider oval with a finely toothed edge. A question about long and thin (or about the edge) separates them, and the yes/no in the two boxes must match the tree at the end of each branch."),
        scheme: [P("một câu hỏi có/không dựa vào đặc điểm nhìn thấy, tách được B khỏi C (dài và hẹp / mép nhẵn / mép răng cưa)", "a yes/no question about a visible feature that separates B from C (long and thin / smooth edge / toothed edge)",
            ["long", "thin", "narrow", "smooth", "toothed", "jagged", "serrated", "edge", "dài", "hẹp", "mép", "răng cưa", "nhẵn"]),
          P("hai ô yes/no điền đúng chiều với câu hỏi (bạch đàn bên trái, dẻ gai bên phải)", "yes/no in the two boxes match the question (eucalyptus on the left, beech on the right)",
            ["yes", "no", "có", "không"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "P1Q2", topic: T("Lực hấp dẫn giữa hai vật", "The force of gravity between two objects"),
      stim: [TXT("Lực hấp dẫn (gravity) là một lực. Mike muốn tìm hiểu tổng khối lượng của hai vật có ảnh hưởng tới lực giữa chúng không. Cậu lấy trên internet khối lượng của hai vật A và B, khoảng cách giữa chúng, và lực giữa chúng, rồi ghi vào bảng.",
          "Gravity is a force. Mike wants to find out if the total mass of two objects affects the force between them. He collects from the internet the mass of two objects A and B, the distance between them and the force between them, and puts it in a table."),
        { type: "table", caption: T("Bảng số liệu của Mike", "Mike's table"),
          head: [T("khối lượng vật A (kg)", "mass of object A in kg"), T("khối lượng vật B (kg)", "mass of object B in kg"),
            T("khoảng cách giữa vật A và vật B (m)", "distance between object A and object B in m"), T("lực giữa vật A và vật B (N)", "force between object A and object B in N")],
          rows: [[1, 1, 1, 1], [2, 1, 1, 2], [2, 2, 1, 3], [2, 3, 1, 6], [3, 3, 1, 9]] }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Mike nói đây là một phép thử công bằng. Dựa vào bảng, giải thích vì sao.", "(a)(i) Mike says this is a fair test. Use the table to explain why."),
        think: [T("Mike muốn xem khối lượng ảnh hưởng tới lực. Vậy còn đại lượng nào khác cũng có thể làm lực thay đổi?", "Mike is studying how mass affects the force. Which other quantity in the table could also change the force?"),
          T("Nhìn cột đó từ trên xuống: các số có thay đổi không?", "Read that column from top to bottom: do the numbers change?")],
        links: [X(8, "8.3"), L(3, "3.1", 2)],
        answer: A("Khoảng cách giữa vật A và vật B được giữ nguyên (luôn là 1 m) ở mọi dòng; chỉ có khối lượng thay đổi.",
          "The distance between object A and object B is kept the same (1 m) in every row; only the masses change.",
          "Mở rộng 8.3: thí nghiệm công bằng chỉ thay đổi một yếu tố, các yếu tố khác giữ nguyên. Bài 3.1, ý 3: càng xa, lực hấp dẫn càng yếu — nên khoảng cách cũng làm lực thay đổi. Cột khoảng cách trong bảng đều là 1 m, vậy mọi thay đổi của lực chỉ có thể do khối lượng.",
          "Going further 8.3: a fair test changes only one thing and keeps the others the same. Lesson 3.1, idea 3: the further apart, the weaker gravity — so distance would also change the force. The distance column is 1 m in every row, so any change in force can only come from the masses."),
        scheme: [P("khoảng cách giữ nguyên / luôn là 1 m", "the distance is kept the same / always 1 m",
          ["distance", "1 m", "same distance", "khoảng cách", "giữ nguyên", "không đổi"])] },
      { id: "a2", marks: 2, ask: T("(a)(ii) Có một giá trị lực trong bảng bị ghi sai; giá trị đúng phải là 4 N. Đó là giá trị nào? Giải thích.", "(a)(ii) One value of the force in the table is wrong; it should be 4 N. Which value is it? Explain your answer."),
        think: [T("Tìm quy luật ở các dòng đúng: lấy khối lượng A và khối lượng B — cộng hay nhân thì ra đúng con số lực?", "Find the rule in the correct rows: take mass A and mass B — does adding or multiplying them give the force?"),
          T("Thử quy luật đó trên từng dòng. Dòng nào không khớp? Theo quy luật, dòng đó phải ra bao nhiêu?", "Test the rule on every row. Which row does not fit? What should it give?")],
        links: [X(3, "3.1"), L(3, "3.1", 0), X(3, "3.3")],
        answer: A("Giá trị sai: 3 N (dòng A = 2 kg, B = 2 kg). Ở các dòng khác, lực = khối lượng A × khối lượng B (1 × 1 = 1; 2 × 1 = 2; 2 × 3 = 6; 3 × 3 = 9), nên dòng này phải là 2 × 2 = 4 N.",
          "The wrong value is 3 N (the row with A = 2 kg and B = 2 kg). In the other rows force = mass A × mass B (1 × 1 = 1; 2 × 1 = 2; 2 × 3 = 6; 3 × 3 = 9), so this row should be 2 × 2 = 4 N.",
          "Mở rộng 3.1: khoảng cách giữ nguyên thì khối lượng càng lớn, lực hút càng mạnh — nhân đôi khối lượng một vật thì lực gấp đôi (lực tỉ lệ với tích hai khối lượng). Từ dòng 2 (A = 2, B = 1, lực 2 N) sang dòng 3, khối lượng B tăng gấp đôi nên lực cũng phải gấp đôi: 4 N, không phải 3 N. Mở rộng 3.3: số liệu không theo quy luật chung là kết quả bất thường.",
          "Going further 3.1: at the same distance, more mass means a stronger pull — doubling one mass doubles the force (the force goes with the two masses multiplied). From row 2 (A = 2, B = 1, force 2 N) to row 3, mass B doubles, so the force must double too: 4 N, not 3 N. Going further 3.3: a value that does not follow the pattern is an anomalous result."),
        scheme: [P("chỉ ra giá trị sai là 3 N", "identifies 3 N as the wrong value", ["3 n", "3n", "3 newton", "the 3", "số 3", "giá trị 3"]),
          P("giải thích bằng quy luật: lực = khối lượng A × khối lượng B (hoặc B tăng gấp đôi nên lực gấp đôi), 2 × 2 = 4", "explains with the pattern: force = mass A × mass B (or B doubles so the force doubles), 2 × 2 = 4",
            ["multiply", "multiplied", "times", "2 x 2", "2 × 2", "double", "doubles", "nhân", "gấp đôi"])] },
      { id: "b", marks: 1, ask: T("(b) Hoàn thành câu: «Lực hấp dẫn là lực … giữa hai vật.» Chọn một từ trong danh sách của đề.", "(b) Complete the sentence 'Gravity is the force of … between two objects.' Choose a word from the paper's list."),
        fields: [mc("", [T("attraction (lực hút)", "attraction"), T("mass (khối lượng)", "mass"), T("repulsion (lực đẩy)", "repulsion"), T("weight (trọng lượng)", "weight")], 0)],
        think: [T("Lực hấp dẫn kéo hai vật lại gần nhau hay đẩy chúng ra xa? Quả táo rơi về phía Trái Đất hay bay ra xa?", "Does gravity pull two objects together or push them apart? Does an apple fall towards the Earth or fly away?"),
          T("Hai từ trong danh sách là tên đại lượng (đo bằng kg và N), không phải kiểu tác dụng của lực.", "Two words in the list are names of quantities (measured in kg and N), not the kind of action a force has.")],
        links: [L(3, "3.1", 0), L(3, "3.1", 1), X(3, "3.1")],
        answer: A("Gravity is the force of attraction between two objects. (Lực hấp dẫn là lực hút giữa hai vật.)", "Gravity is the force of attraction between two objects.",
          "Bài 3.1, ý 1–2: mọi vật đều gây ra lực hấp dẫn, và lực này hướng vào tâm vật gây ra nó — tức là kéo vật kia lại gần. Mở rộng 3.1: lực hấp dẫn là lực hút, không bao giờ là lực đẩy. Khối lượng (kg) và trọng lượng (N) là đại lượng, không phải loại lực.",
          "Lesson 3.1, ideas 1–2: every object causes gravity, and it acts towards the centre of the object causing it — it pulls the other object closer. Going further 3.1: gravity is a force of attraction, never a push. Mass (kg) and weight (N) are quantities, not kinds of force.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "P1Q3", topic: T("Calcium carbonate tác dụng với hydrochloric acid loãng", "Calcium carbonate and dilute hydrochloric acid"),
      stim: [TXT("Safia cho calcium carbonate (chất rắn màu trắng) tác dụng với dilute hydrochloric acid. Phản ứng tạo ra carbon dioxide, nước và dung dịch calcium chloride không màu.",
        "Safia reacts some white solid calcium carbonate with dilute hydrochloric acid. Carbon dioxide, water and a colourless solution of calcium chloride are made.")], items: [
      { id: "a", marks: 2, ask: T("(a) Nêu hai điều Safia quan sát được cho thấy có phản ứng hoá học.", "(a) Suggest two observations Safia makes that show a chemical reaction takes place."),
        think: [T("Một sản phẩm là chất khí. Chất khí sinh ra trong chất lỏng trông như thế nào?", "One product is a gas. What does a gas being made inside a liquid look like?"),
          T("Chất rắn trắng ban đầu sẽ ra sao khi nó bị dùng hết trong phản ứng? Sản phẩm còn lại là dung dịch không màu.", "What happens to the white solid as it is used up? The other product is a colourless solution.")],
        links: [L(8, "8.4", 1), L(8, "8.4", 2), L(8, "8.4", 6)],
        answer: A("1. Có bọt khí / sủi bọt (khí carbon dioxide thoát ra). 2. Chất rắn màu trắng nhỏ dần rồi biến mất (bị dùng hết), còn lại dung dịch không màu.",
          "1. Bubbles / fizzing (carbon dioxide gas is given off). 2. The white solid gets smaller and disappears (it is used up), leaving a colourless solution.",
          "Bài 8.4, ý 2–3: phản ứng sinh khí cho thấy bọt khí (bột nở với giấm sinh carbon dioxide); ý 7: chất phản ứng «biến mất» vì bị dùng hết. Ở đây sản phẩm có carbon dioxide (khí → sủi bọt), và calcium carbonate rắn bị dùng hết thành dung dịch không màu.",
          "Lesson 8.4, ideas 2–3: a reaction that makes a gas shows bubbles (baking soda and vinegar make carbon dioxide); idea 7: a reactant 'disappears' because it is used up. Here a product is carbon dioxide (gas → fizzing), and the solid calcium carbonate is used up into a colourless solution."),
        scheme: [P("có bọt khí / sủi bọt / có khí thoát ra", "bubbles / fizzing / effervescence / a gas is given off", ["bubble", "fizz", "effervesc", "gas", "bọt", "sủi", "khí"]),
          P("chất rắn trắng nhỏ dần / biến mất / tan hết", "the white solid gets smaller / disappears / is used up", ["disappear", "smaller", "used up", "dissolve", "biến mất", "nhỏ dần", "tan", "hết"])] },
      { id: "b", marks: 1, ask: T("(b) Trong phản ứng, dilute hydrochloric acid bị trung hoà. pH của nó thay đổi thế nào?", "(b) During the reaction the dilute hydrochloric acid is neutralised. Describe what happens to its pH."),
        think: [T("Lúc đầu acid có pH lớn hơn hay nhỏ hơn 7?", "At the start, is the acid's pH above or below 7?"),
          T("Một dung dịch đã được trung hoà thì trung tính — pH của chất trung tính là bao nhiêu? Đi từ số ban đầu tới số đó là lên hay xuống?", "A neutralised solution is neutral — what pH is neutral? Going from the starting number to that one, is it up or down?")],
        links: [L(8, "8.2", 0), X(5, "5.6"), L(8, "8.4", 9)],
        answer: A("pH tăng lên (từ thấp, dưới 7) tới khoảng 7 (trung tính).", "The pH increases (rises from below 7) towards 7 (neutral).",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid, pH = 7 là trung tính. Bài 8.2, ý 1: trung hoà tạo ra dung dịch trung tính. Acid bắt đầu với pH thấp; khi bị trung hoà, nó tiến về trung tính, nên pH tăng lên gần 7.",
          "Going further 5.6: pH below 7 is acidic, pH 7 is neutral. Lesson 8.2, idea 1: neutralisation makes a neutral solution. The acid starts with a low pH; as it is neutralised it moves towards neutral, so the pH rises towards 7."),
        scheme: [P("pH tăng lên", "the pH increases / goes up", ["increase", "rise", "goes up", "higher", "tăng", "cao hơn"]),
          P("(chấp nhận thêm) tiến tới 7 / trung tính", "(also accept) towards 7 / neutral", ["pH 7", "neutral", "trung tính"])] }
    ] },
    // ---------------- Q4 ----------------
    // Q4(a) and (c) are typed: the words "animal cell", "organelle" and "respiration" stay out of the shared text, because
    // their key-term cards name the answers.
    { id: "P1Q4", topic: T("Hai cấu trúc trong một tế bào của động vật", "Two structures in a cell from an animal"),
      stim: [SVG(Q4_CELL, "Hình trên đề: một tế bào lấy từ cơ thể động vật, có hai cấu trúc ghi chữ A và B.", "The paper's diagram: a cell from an animal, with two structures labelled A and B.")], items: [
      { id: "a", marks: 1, ask: T("(a) Gọi tên cấu trúc A.", "(a) Name structure A."),
        fields: [txt("A", "cell membrane", ["membrane", "cell surface membrane", "plasma membrane", "màng tế bào", "màng sinh chất", "màng"])],
        think: [T("Đường chỉ của A chạm vào đâu: lớp viền ngoài cùng, khối tròn lớn ở giữa, hay một vật nhỏ bên trong?", "Where does A's line end: on the outer edge, on the big round body in the middle, or on a small thing inside?"),
          T("Tế bào này không có lớp vỏ cứng dày như tế bào thực vật. Vậy lớp mỏng bao quanh nó tên là gì (bài 1.1, ý 3)?", "This cell has no thick stiff wall like a plant cell. So what is the thin layer around it called (lesson 1.1, idea 3)?")],
        links: [L(1, "1.1", 2), L(1, "1.2", 1)],
        answer: A("A là màng tế bào (cell membrane).", "A is the cell membrane.",
          "Bài 1.2, ý 2–3: tế bào động vật có màng tế bào, tế bào chất và nhân, nhưng không có thành tế bào. Đường chỉ A dừng ở lớp viền ngoài cùng của tế bào — với tế bào không có thành tế bào, lớp đó là màng tế bào (bài 1.1, ý 3).",
          "Lesson 1.2, ideas 2–3: an animal cell has a cell membrane, cytoplasm and a nucleus, but no cell wall. Line A ends on the outermost edge of the cell — in a cell without a wall, that edge is the cell membrane (lesson 1.1, idea 3).") },
      { id: "b", marks: 1, ask: T("(b) Nêu chức năng của cấu trúc A.", "(b) Write down the function of structure A."),
        think: [T("Lớp ngoài cùng là «cửa» của tế bào. Những gì phải đi vào tế bào, và những gì phải đi ra?", "The outer layer is the cell's 'door'. What has to get into the cell, and what has to get out?"),
          T("Một động từ trong bài 1.1, ý 3 nói lớp này làm gì với các chất đó.", "A verb in lesson 1.1, idea 3 says what this layer does to those substances.")],
        links: [L(1, "1.1", 2)],
        answer: A("Kiểm soát các chất đi vào và đi ra khỏi tế bào.", "It controls what substances go into and out of the cell.",
          "Bài 1.1, ý 3: màng tế bào kiểm soát các chất đi vào và đi ra khỏi tế bào. A là màng tế bào nên đó là chức năng của nó.",
          "Lesson 1.1, idea 3: the cell membrane controls substances going into and out of the cell. A is the cell membrane, so that is its function."),
        scheme: [P("kiểm soát chất đi vào và đi ra khỏi tế bào", "controls what goes into and out of the cell",
          ["control", "in and out", "into and out", "enter", "leave", "kiểm soát", "ra vào", "đi vào", "đi ra"])] },
      { id: "c", marks: 1, ask: T("(c) Gọi tên cấu trúc B.", "(c) Name structure B."),
        fields: [txt("B", "mitochondrion", ["mitochondria", "a mitochondrion", "ti thể"])],
        think: [T("B là một trong mấy vật nhỏ hình bầu dục có nếp gấp bên trong. Trong tế bào có nhiều vật như vậy.", "B is one of several small ovals with a folded line inside. The cell has many of them."),
          T("Bài 1.1, ý 6 nhắc tới hai cấu trúc nhỏ: một cái chỉ có ở cây (màu xanh), và một cái có trong cả cây lẫn động vật. Tế bào này lấy từ động vật — vậy là cái nào?", "Lesson 1.1, idea 6 names two small structures: one only in plants (green) and one found in both plants and animals. This cell is from an animal — so which one?")],
        links: [L(1, "1.1", 5)],
        answer: A("B là ti thể (mitochondrion; số nhiều: mitochondria).", "B is a mitochondrion (plural: mitochondria).",
          "Bài 1.1, ý 6: ti thể là nơi giải phóng năng lượng từ thức ăn. Trên hình, B là vật hình bầu dục có nếp gấp bên trong và có nhiều cái giống nó — đó là hình vẽ quen thuộc của ti thể. Lục lạp thì không có trong tế bào động vật (bài 1.2, ý 3).",
          "Lesson 1.1, idea 6: mitochondria are where energy is released from food. On the diagram B is an oval with a folded inner line and there are many like it — the usual drawing of a mitochondrion. Chloroplasts are not found in animal cells (lesson 1.2, idea 3).") },
      { id: "d", marks: 1, ask: T("(d) Nêu chức năng của cấu trúc B.", "(d) Write down the function of structure B."),
        think: [T("Tế bào cần năng lượng để sống và hoạt động. Năng lượng đó nằm sẵn trong thứ gì ta ăn vào?", "A cell needs energy to live and work. In what that we eat is the energy stored?"),
          T("Cấu trúc B làm gì với năng lượng đó — cất giữ, hay giải phóng ra cho tế bào dùng?", "What does B do with that energy — store it, or release it for the cell to use?")],
        links: [L(1, "1.1", 5), L(3, "3.5", 3)],
        answer: A("Giải phóng năng lượng từ thức ăn (glucose) cho tế bào — nơi diễn ra hô hấp.", "It releases energy from food (glucose) for the cell — it is where respiration happens.",
          "Bài 1.1, ý 6: ti thể là nơi giải phóng năng lượng từ thức ăn. Bài 3.5, ý 4: năng lượng hoá học được dự trữ trong thức ăn. Vậy B (ti thể) lấy năng lượng dự trữ trong thức ăn ra để tế bào dùng; quá trình đó gọi là hô hấp.",
          "Lesson 1.1, idea 6: mitochondria are where energy is released from food. Lesson 3.5, idea 4: chemical energy is stored in food. So B (a mitochondrion) releases the stored energy for the cell to use; this process is respiration."),
        scheme: [P("giải phóng năng lượng từ thức ăn / nơi hô hấp", "releases energy from food / where respiration happens",
          ["energy", "respiration", "năng lượng", "hô hấp"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "P1Q5", topic: T("Năng lượng dự trữ trong dây chun", "Energy stored in an elastic band"),
      stim: [TXT("Carlos tìm hiểu năng lượng dự trữ trong một sợi dây chun (elastic band). Cách làm: kéo dãn dây chun tới dài 10 cm, thả tay, đo quãng đường dây chun bay đi, rồi làm lại thêm hai lần. Sau đó cậu làm tương tự với dây chun kéo dài 12 cm, 14 cm và 16 cm.",
          "Carlos investigates the energy stored in an elastic band. His method: stretch the band to a length of 10 cm, let go, measure the distance the band travels, and repeat two more times. He then does the same with the band stretched to 12 cm, 14 cm and 16 cm."),
        SVG(Q5_BAND, "Hình trên đề: dây chun được kéo dãn dọc theo một cây thước rồi thả ra.", "The paper's drawing: the elastic band is stretched along a ruler and then let go."),
        { type: "table", caption: T("Kết quả: quãng đường dây chun bay đi (cm). Ô trung bình ở dòng 10 cm để trống.", "Results: distance the elastic band travels in cm. The average for 10 cm is left blank."),
          head: [T("độ dài dây chun khi kéo (cm)", "length of the stretched elastic band in cm"), T("lần 1", "1st experiment"), T("lần 2", "2nd experiment"), T("lần 3", "3rd experiment"), T("trung bình", "average")],
          rows: [[10, 78, 46, 80, "……"], [12, 120, 125, 124, 123], [14, 220, 220, 215, 218], [16, 380, 370, 400, 383]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Khi Carlos thả tay, năng lượng dự trữ trong dây chun bị kéo dãn được chuyển hoá. Hoàn thành sơ đồ: năng lượng dự trữ → … + … (hai dạng năng lượng được giải phóng).", "(a) When Carlos lets go, the energy stored in the stretched band changes. Complete the diagram: stored energy → … + … (two types of energy released)."),
        think: [T("Ngay sau khi thả tay, dây chun làm gì? Dạng năng lượng nào gắn với một vật đang chuyển động?", "Right after he lets go, what does the band do? Which energy goes with a moving object?"),
          T("Em có nghe thấy gì khi dây chun bật ra không? Đó cũng là một cách truyền năng lượng (bài 3.5, ý 7).", "Do you hear anything as the band flies off? That is also a way energy is transferred (lesson 3.5, idea 7).")],
        links: [L(3, "3.5", 5), L(3, "3.5", 2), L(3, "3.5", 6), L(3, "3.6", 6)],
        answer: A("Năng lượng dự trữ (thế năng đàn hồi) → động năng (kinetic) + năng lượng âm thanh (sound). (Cũng chấp nhận nhiệt năng – thermal.)",
          "Stored (elastic potential) energy → kinetic energy + sound energy. (Thermal energy is also accepted.)",
          "Bài 3.5, ý 6: thế năng đàn hồi là năng lượng dự trữ; ý 3: động năng là năng lượng của vật chuyển động; ý 7: âm thanh là một cách truyền năng lượng. Dây chun bị kéo dãn giữ thế năng đàn hồi; khi thả, nó bay đi (động năng) và phát ra tiếng «tách» (âm thanh). Bài 3.7, ý 6: luôn có một phần thành nhiệt năng.",
          "Lesson 3.5, idea 6: elastic potential energy is a store; idea 3: kinetic energy is the energy of a moving object; idea 7: sound is a way energy is transferred. The stretched band holds elastic potential energy; when released it flies (kinetic) and makes a snap (sound). Lesson 3.7, idea 6: some always becomes thermal energy."),
        scheme: [P("động năng", "kinetic energy", ["kinetic", "movement", "motion", "động năng", "chuyển động"]),
          P("năng lượng âm thanh (hoặc nhiệt năng)", "sound energy (or thermal energy)", ["sound", "thermal", "heat", "âm", "nhiệt"])] },
      { id: "b", marks: 1, ask: T("(b) Carlos dùng dụng cụ gì để đo quãng đường dây chun bay đi?", "(b) Name the equipment Carlos uses to measure the distance the band travels."),
        fields: [txt("", "tape measure", ["measuring tape", "metre rule", "meter rule", "metre stick", "meter stick", "metre ruler", "ruler", "thước dây", "thước mét", "thước cuộn"])],
        think: [T("Nhìn bảng: quãng đường dài tới bao nhiêu xentimét? Dụng cụ phải đo được cả quãng dài như vậy.", "Look at the table: how many centimetres do the distances reach? The equipment must measure that far."),
          T("Mục Mở rộng 3.3 nêu dụng cụ đo quãng đường khi đo tốc độ trong phòng thí nghiệm.", "Going further 3.3 names the equipment used to measure distance in a speed experiment.")],
        links: [X(3, "3.3")],
        answer: A("Thước dây (tape measure) hoặc thước mét (metre rule).", "A tape measure (or a metre rule).",
          "Mở rộng 3.3: đo quãng đường bằng thước mét (metre rule) hoặc thước dây (tape measure). Quãng đường trong bảng lên tới 400 cm = 4 m, nên thước dây dài là phù hợp nhất.",
          "Going further 3.3: distance is measured with a metre rule or a tape measure. The distances in the table reach 400 cm = 4 m, so a long tape measure fits best.") },
      { id: "c1", marks: 1, ask: T("(c)(i) Một kết quả trong bảng là bất thường. Đó là số nào? (Trên đề: khoanh tròn nó.)", "(c)(i) One of the results is anomalous. Which number is it? (On the paper: circle it.)"),
        fields: [num("cm", 46, 0, "cm")],
        think: [T("Ở mỗi dòng, ba lần đo phải gần bằng nhau vì Carlos làm giống hệt nhau. Dòng nào có một số lệch hẳn hai số còn lại?", "In each row the three results should be close because Carlos did the same thing. In which row is one number far from the other two?")],
        links: [X(3, "3.3"), X(8, "8.3")],
        answer: A("46 (lần 2, dây chun dài 10 cm) — hai lần còn lại là 78 và 80.", "46 (2nd experiment at 10 cm) — the other two results are 78 and 80.",
          "Mở rộng 3.3 và 8.3: kết quả khác hẳn các lần còn lại, không theo quy luật chung, là kết quả bất thường. Ở dòng 10 cm, 78 và 80 gần nhau, còn 46 thấp hơn khoảng 30 cm — đó là kết quả bất thường.",
          "Going further 3.3 and 8.3: a result very different from the others, not following the pattern, is anomalous. In the 10 cm row 78 and 80 are close, but 46 is about 30 cm lower — that is the anomalous result.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Với dây chun kéo dài 10 cm, tính quãng đường trung bình (để điền vào ô trống).", "(c)(ii) For the band stretched to 10 cm, calculate the average distance (to write in the blank box)."),
        fields: [num("cm", 79, 0, "cm")],
        think: [T("Có nên tính kết quả bất thường vào trung bình không? Mở rộng 8.3 trả lời câu này.", "Should the anomalous result go into the average? Going further 8.3 answers that."),
          T("Cộng các kết quả còn lại rồi chia cho số kết quả em đã cộng. Kiểm tra: số trung bình phải nằm giữa các số đó.", "Add the remaining results and divide by how many you added. Check: the average must lie between them.")],
        links: [X(8, "8.3"), L(8, "8.3", 9)],
        answer: A("Bỏ kết quả bất thường 46: trung bình = (78 + 80) ÷ 2 = 79 cm.", "Leave out the anomalous 46: average = (78 + 80) ÷ 2 = 79 cm.",
          "Mở rộng 8.3: kết quả bất thường không được tính vào trung bình (ví dụ trong sách: bỏ số 6 rồi lấy (17 + 16) ÷ 2). Áp dụng ở đây: bỏ 46, lấy (78 + 80) ÷ 2 = 158 ÷ 2 = 79. Nếu tính cả 46 sẽ ra 68 — thấp sai.",
          "Going further 8.3: an anomalous result is left out of the average (the book's example drops 6 and takes (17 + 16) ÷ 2). Here: drop 46 and take (78 + 80) ÷ 2 = 158 ÷ 2 = 79. Including 46 would give 68 — too low.") },
      { id: "c3", marks: 1, ask: T("(c)(iii) Carlos nghĩ kết quả đó bất thường vì cậu đã hướng dây chun lên trên chứ không bắn ngang. Vì sao điều đó làm kết quả bất thường?", "(c)(iii) Carlos thinks the result is anomalous because he pointed the band upwards, not sideways. Suggest why this makes the result anomalous."),
        think: [T("Khi bắn lên trên, có lực nào kéo dây chun ngược về phía mặt đất suốt đường bay?", "When it is fired upwards, which force pulls the band back towards the ground all the way?"),
          T("Một phần năng lượng dùng để đưa dây chun lên cao thay vì đi xa. Vậy quãng đường đo dọc mặt sàn sẽ thế nào?", "Some of the energy goes into lifting the band instead of carrying it forward. So what happens to the distance measured along the floor?")],
        links: [L(3, "3.1", 1), L(3, "3.6", 2)],
        answer: A("Khi bắn lên trên, lực hấp dẫn kéo dây chun rơi trở xuống (một phần động năng thành thế năng hấp dẫn), nên nó rơi xuống gần hơn — quãng đường ngắn hơn hẳn các lần bắn ngang.",
          "Fired upwards, gravity pulls the band back down (some kinetic energy becomes gravitational potential energy), so it lands closer — the distance is much shorter than when fired sideways.",
          "Bài 3.1, ý 2: lực hấp dẫn của Trái Đất hướng vào tâm Trái Đất — kéo mọi vật xuống. Bài 3.6, ý 3: đi lên cao, động năng thành thế năng hấp dẫn. Bắn lên trên, dây chun dùng năng lượng để đi lên rồi bị kéo rơi xuống, nên quãng đường dọc sàn ngắn (46 cm thay vì khoảng 80 cm) và không so sánh công bằng với các lần khác.",
          "Lesson 3.1, idea 2: the Earth's gravity acts towards its centre — it pulls everything down. Lesson 3.6, idea 3: going up, kinetic energy becomes gravitational potential energy. Fired upwards, the band uses energy to rise and is pulled back down, so it travels a shorter distance along the floor (46 cm instead of about 80 cm) and is not a fair comparison with the other tries."),
        scheme: [P("lực hấp dẫn kéo dây chun xuống / dây chun đi lên rồi rơi xuống, nên quãng đường ngắn hơn", "gravity pulls the band down / it goes up and falls back, so it travels a shorter distance",
          ["gravity", "pulled down", "falls", "shorter", "less distance", "potential", "lực hấp dẫn", "rơi", "ngắn hơn", "thế năng"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "P1Q6", topic: T("Xếp sáu chất vào kim loại hay phi kim", "Sorting six substances into metals and non-metals"),
      stim: [{ type: "table", caption: T("Thông tin Ahmed tìm được về sáu chất", "Information Ahmed finds about six substances"), head: [T("chất", "substance"), T("tính chất", "property")],
        rows: [["A", T("nhiệt độ sôi cao", "high boiling point")], ["B", T("nhiệt độ nóng chảy thấp", "low melting point")], ["C", T("là chất khí ở nhiệt độ phòng", "gas at room temperature")],
          ["D", T("sáng bóng", "shiny")], ["E", T("có từ tính", "magnetic")], ["F", T("dễ kéo sợi", "ductile")]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Dựa vào tính chất, xếp sáu chất vào nhóm kim loại hay phi kim. (E đã được xếp mẫu vào kim loại.)", "(a) Use the properties to sort the six substances into metals and non-metals. (E is done for you: metal.)"),
        fields: [mc("A", METAL, 0), mc("B", METAL, 1), mc("C", METAL, 1), mc("D", METAL, 0), mc("F", METAL, 0)],
        think: [T("Với từng tính chất, hỏi: điều này thường đúng với kim loại hay với phi kim (bài 5.1)?", "For each property ask: is this usually true of metals or of non-metals (lesson 5.1)?"),
          T("Thử nghĩ tới ví dụ: sắt, đồng (kim loại) và oxygen, lưu huỳnh (phi kim). Tính chất đó giống bên nào hơn?", "Think of examples: iron and copper (metals), oxygen and sulfur (non-metals). Which side does the property fit?")],
        links: [L(5, "5.1", 1), L(5, "5.1", 2), L(5, "5.1", 3), L(5, "5.1", 10), X(5, "5.1")],
        answer: A("Kim loại: A (nhiệt độ sôi cao), D (sáng bóng), E (có từ tính), F (dễ kéo sợi). Phi kim: B (nhiệt độ nóng chảy thấp), C (chất khí ở nhiệt độ phòng).",
          "Metal: A (high boiling point), D (shiny), E (magnetic), F (ductile). Non-metal: B (low melting point), C (gas at room temperature).",
          "Bài 5.1: kim loại sáng bóng (ý 2), dễ kéo sợi (ý 3), có nhiệt độ sôi cao (ý 4), một số có từ tính (ý 6); nhiều phi kim là chất khí (ý 11). Mở rộng 5.1: phần lớn phi kim có nhiệt độ nóng chảy thấp. So từng tính chất trong bảng với các ý này.",
          "Lesson 5.1: metals are shiny (idea 2), ductile (idea 3), have high boiling points (idea 4) and some are magnetic (idea 6); many non-metals are gases (idea 11). Going further 5.1: most non-metals have low melting points. Match each property in the table to these facts.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "P1Q7", topic: T("So sánh tính chất vật lí của kim loại và phi kim", "Comparing the physical properties of metals and non-metals"),
      stim: [{ type: "table", caption: T("Bảng trên đề (bốn ô để trống)", "The paper's table (four boxes left blank)"),
        head: [T("tính chất vật lí", "physical property"), T("kim loại", "metal"), T("phi kim", "non-metal")],
        rows: [[T("độ dẫn điện", "electrical conductivity"), "……", T("thấp", "low")], [T("độ dẫn nhiệt", "thermal conductivity"), T("cao", "high"), "……"],
          [T("nhiệt độ nóng chảy", "melting point"), "……", T("thấp", "low")], [T("khối lượng riêng", "density"), T("cao", "high"), "……"]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("Điền bốn ô trống trong bảng: mỗi ô là «cao» hay «thấp»?", "Complete the four blank boxes in the table: is each one high or low?"),
        fields: [mc(T("độ dẫn điện – kim loại", "electrical conductivity – metal"), HILO, 0), mc(T("độ dẫn nhiệt – phi kim", "thermal conductivity – non-metal"), HILO, 1),
          mc(T("nhiệt độ nóng chảy – kim loại", "melting point – metal"), HILO, 0), mc(T("khối lượng riêng – phi kim", "density – non-metal"), HILO, 1)],
        think: [T("Ở mỗi dòng, kim loại và phi kim thường ngược nhau. Ô đã cho ở cùng dòng gợi ý gì cho ô trống?", "In each row metals and non-metals are usually opposites. What does the filled box in the same row tell you about the blank one?"),
          T("Kiểm tra bằng ví dụ: dây điện làm bằng gì? Nồi có tay cầm bằng nhựa vì sao? Một khối sắt so với khối gỗ cùng cỡ?", "Check with examples: what are electric wires made of? Why do pans have plastic handles? A block of iron versus a block of wood of the same size?")],
        links: [L(5, "5.1", 6), L(5, "5.1", 9), L(5, "5.1", 3), X(5, "5.1")],
        answer: A("Độ dẫn điện của kim loại: cao. Độ dẫn nhiệt của phi kim: thấp. Nhiệt độ nóng chảy của kim loại: cao. Khối lượng riêng của phi kim: thấp. (high, low, high, low)",
          "Electrical conductivity of metals: high. Thermal conductivity of non-metals: low. Melting point of metals: high. Density of non-metals: low.",
          "Bài 5.1: kim loại dẫn điện tốt (ý 7), phần lớn có nhiệt độ nóng chảy cao (ý 4); phần lớn phi kim dẫn nhiệt, dẫn điện kém (ý 10). Mở rộng 5.1: phần lớn kim loại có khối lượng riêng cao, phần lớn phi kim có khối lượng riêng thấp. Mỗi dòng, ô trống là ngược lại với ô đã cho.",
          "Lesson 5.1: metals conduct electricity well (idea 7) and most have high melting points (idea 4); most non-metals are poor conductors of heat and electricity (idea 10). Going further 5.1: most metals have a high density, most non-metals a low density. In each row the blank is the opposite of the given box.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "P1Q8", topic: T("Mô hình nước bay hơi rồi đọng giọt của Hassan", "Hassan's model: water rising and forming droplets"),
      stim: [TXT("Hassan làm một mô hình (model) để thể hiện vòng tuần hoàn của nước: rót nước nóng vào cốc thủy tinh, phủ một tấm nhựa lên miệng cốc (giữ bằng dây chun), đặt vài viên đá lên tấm nhựa, rồi quan sát trong năm phút.",
          "Hassan makes a model to show the water cycle: he pours hot water into a beaker, covers the top with a plastic sheet (held with an elastic band), places some ice cubes on the sheet and observes for five minutes."),
        SVG(Q8_MODEL, "Hình trên đề: mô hình của Hassan.", "The paper's drawing: Hassan's model.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Các giọt nước xuất hiện ở mặt dưới tấm nhựa. Quá trình nào tạo ra những giọt nước này?", "(a)(i) Droplets of water form on the underside of the plastic sheet. Name the process that forms them."),
        fields: [txt("", "condensation", ["condensing", "condense", "condenses", "ngưng tụ", "sự ngưng tụ"])],
        think: [T("Thứ bốc lên từ nước nóng là chất khí vô hình. Khi nó chạm vào tấm nhựa bị đá làm lạnh thì nó đổi sang thể nào?", "What rises from the hot water is an invisible gas. When it touches the sheet cooled by the ice, which state does it change into?"),
          T("Khí → lỏng khi gặp bề mặt lạnh: bài 2.2, ý 4 có tên của sự chuyển thể này.", "Gas → liquid on a cold surface: lesson 2.2, idea 4 gives this change of state its name.")],
        links: [L(2, "2.2", 3), L(2, "2.3", 4), L(2, "2.4", 3)],
        answer: A("Sự ngưng tụ (condensation): hơi nước gặp tấm nhựa lạnh thì chuyển thành nước lỏng.", "Condensation: water vapour meets the cold sheet and turns back into liquid water.",
          "Bài 2.2, ý 4: hơi nước chạm vật lạnh thì ngưng tụ. Bài 2.3, ý 5: hạt khí chạm bề mặt lạnh truyền nhiệt cho nó, chậm lại và xích lại gần nhau thành chất lỏng. Ở đây hơi nước từ nước nóng chạm tấm nhựa được đá làm lạnh nên ngưng tụ thành giọt — giống hơi nước ngưng tụ thành mây (bài 2.4, ý 4).",
          "Lesson 2.2, idea 4: water vapour condenses when it touches something cold. Lesson 2.3, idea 5: gas particles hitting a cold surface pass heat to it, slow down and move closer to form a liquid. Here vapour from the hot water touches the sheet cooled by ice and condenses into droplets — like vapour condensing into clouds (lesson 2.4, idea 4).") },
      { id: "a2", marks: 2, ask: T("(a)(ii) Hassan làm lại nhưng dùng nước lạnh thay nước nóng. Lần này có ÍT giọt nước hơn ở mặt dưới tấm nhựa. Nêu hai lí do.", "(a)(ii) Hassan repeats it with cold water instead of hot water. FEWER droplets form under the sheet. Give two reasons."),
        think: [T("Nước lạnh có ít năng lượng hơn. Điều đó ảnh hưởng thế nào tới số hạt nước thoát ra khỏi mặt nước thành hơi (bài 2.3, ý 4)?", "Cold water has less energy. How does that affect how many water particles escape from its surface as vapour (lesson 2.3, idea 4)?"),
          T("Nếu ít hơi nước bốc lên, thì có bao nhiêu hơi chạm được tới tấm nhựa để biến thành giọt?", "If less vapour rises, how much of it reaches the sheet to turn into droplets?")],
        links: [L(2, "2.3", 3), L(2, "2.2", 1), X(2, "2.2"), L(2, "2.3", 4)],
        answer: A("1. Nước lạnh bay hơi chậm hơn / ít hơn (các hạt có ít năng lượng hơn để thoát ra), nên có ít hơi nước hơn. 2. Ít hơi nước bay lên chạm tới tấm nhựa, nên ít hơi nước ngưng tụ thành giọt hơn.",
          "1. Cold water evaporates more slowly / less (its particles have less energy to escape), so less water vapour is made. 2. Less water vapour rises and reaches the sheet, so less condenses into droplets.",
          "Bài 2.3, ý 4: khi chất lỏng được đun, một số hạt có đủ năng lượng để thoát ra thành khí — nước càng nóng thì càng nhiều hạt thoát ra. Mở rộng 2.2: bay hơi xảy ra ở mọi nhiệt độ nhưng chậm hơn khi lạnh. Bài 2.3, ý 5: hơi nước chạm bề mặt lạnh thì ngưng tụ. Nước lạnh → ít bay hơi → ít hơi nước tới tấm nhựa → ít ngưng tụ → ít giọt.",
          "Lesson 2.3, idea 4: when a liquid is heated some particles get enough energy to escape as a gas — the hotter the water, the more particles escape. Going further 2.2: evaporation happens at any temperature but is slower when cold. Lesson 2.3, idea 5: vapour touching a cold surface condenses. Cold water → less evaporation → less vapour reaches the sheet → less condensation → fewer droplets."),
        scheme: [P("nước lạnh bay hơi ít hơn / chậm hơn (hạt có ít năng lượng)", "cold water evaporates less / more slowly (particles have less energy)",
            ["evaporat", "less energy", "slower", "bay hơi", "ít năng lượng", "chậm hơn"]),
          P("ít hơi nước bay lên / tới tấm nhựa, nên ít ngưng tụ", "less water vapour rises / reaches the sheet, so less condensation",
            ["less water vapour", "less vapour", "less condensation", "fewer", "ít hơi nước", "ít hơi", "ngưng tụ"])] },
      { id: "b", marks: 2, ask: T("(b) Nêu hai điều mà mô hình của Hassan KHÔNG thể hiện được so với vòng tuần hoàn của nước đầy đủ.", "(b) Write down two ways Hassan's model does NOT show the complete water cycle."),
        think: [T("Kể lại các bước của vòng tuần hoàn của nước ở bài 2.4: cái gì làm nước ấm lên? Nước đi đâu sau khi thành mây?", "List the stages of the water cycle in lesson 2.4: what warms the water? Where does water go after it forms clouds?"),
          T("Với từng bước, hỏi: trong cốc của Hassan có cái gì giống bước đó không? Có cây, có đất, có sông không?", "For each stage ask: is there anything like it in Hassan's beaker? Are there plants, land or rivers?")],
        links: [L(2, "2.4", 2), L(2, "2.4", 4), L(2, "2.4", 5), L(2, "2.4", 8)],
        answer: A("Bất kì hai ý: không có Mặt Trời làm nóng nước (dùng nước nóng có sẵn); không có mưa/giáng thủy rơi trở lại mặt đất; không có dòng chảy mặt, sông chảy ra biển; không có sự thoát hơi nước từ cây; không có nước ngầm thấm vào đất; mây không được tạo ra trên cao trong khí quyển.",
          "Any two: no Sun heating the water (hot water is used instead); no rain / precipitation falling back to the land; no surface run-off or rivers flowing to the sea; no transpiration from plants; no groundwater soaking into the soil; no clouds forming high in the atmosphere.",
          "Bài 2.4, ý 3: năng lượng Mặt Trời làm nước bay hơi, cây thoát hơi nước; ý 5: giọt nước trong mây rơi xuống thành giáng thủy; ý 6 và 9: nước tụ lại ở sông, hồ, biển và chảy trên mặt đất. Mô hình chỉ có bay hơi và ngưng tụ trong một cái cốc: không có Mặt Trời, cây, đất, sông, và không có mưa rơi xuống mặt đất.",
          "Lesson 2.4, idea 3: the Sun's energy evaporates water and plants transpire; idea 5: droplets in clouds fall as precipitation; ideas 6 and 9: water collects in rivers, lakes and seas and runs off over the land. The model only shows evaporation and condensation in a beaker: no Sun, no plants, no land, no rivers and no rain falling on the ground."),
        scheme: [P("không có Mặt Trời làm nóng (dùng nước nóng thay)", "no Sun heating the water (hot water used instead)", ["sun", "mặt trời"]),
          P("không có mưa / giáng thủy rơi xuống mặt đất", "no rain / precipitation falling to the ground", ["rain", "precipitation", "snow", "mưa", "giáng thủy"]),
          P("không có dòng chảy mặt / sông / nước chảy về biển", "no run-off / rivers / water flowing back to the sea", ["run-off", "runoff", "river", "sea", "ocean", "dòng chảy", "sông", "biển"]),
          P("không có cây thoát hơi nước / nước ngầm / mây trên cao", "no transpiration from plants / groundwater / clouds high in the sky", ["transpiration", "plant", "groundwater", "cloud", "thoát hơi", "cây", "nước ngầm", "mây"])] }
    ] }
  ] });
})();
