// 📝 Cambridge Lower Secondary Progression Test 2024, Stage 7 Science, Paper 2 — questions 1–7 (part p2a).
// No official mark scheme: the model answers are written by us in mark-scheme style. Format: EXAM_GUIDE.md.
// Questions 8–14 live in prog2024-p2b.js; Paper 1 parts are in prog2024-p1a.js / prog2024-p1b.js.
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
  const TABLE = function (cap, head, rows) { return { type: "table", caption: cap, head: head, rows: rows, rowHead: true }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2024"; });
  if (!ex) { ex = { id: "prog2024", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2024 — Khoa học lớp 7 (Cambridge)", "Progression Test 2024 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: 2 đề × 45 phút, mỗi đề 50 điểm. Paper 1 chấm theo đáp án chính thức (mark scheme); đáp án Paper 2 do chúng tôi soạn.", "Real Cambridge papers: 2 papers × 45 minutes, 50 marks each. Paper 1 follows the official mark scheme; the Paper 2 answers are written by us.");

  const HILO = [T("cao", "high"), T("thấp", "low")];
  const GAP = "……";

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

  // Q4: the Sun on the left, the Earth on the right with four Moon positions around it (A left, B above, C right, D below)
  const Q4_ECLIPSE = (function () {
    const moon = function (x, y, name) { return "<circle cx='" + x + "' cy='" + y + "' r='13'/>" + tx(x, y + 5, name, "middle", 13, true); };
    let s = SVG0(340, 220);
    s += "<circle cx='62' cy='104' r='50'/>" + tx(62, 109, "Sun", "middle", 14);
    s += "<circle cx='244' cy='104' r='22'/>" + tx(244, 109, "Earth", "middle", 12);
    s += moon(188, 104, "A") + moon(244, 44, "B") + moon(300, 104, "C") + moon(244, 164, "D");
    return s + tx(336, 212, "NOT TO SCALE", "end", 11) + "</svg>";
  })();

  // Q5: the ocean food chain, with room above and below it (the paper leaves space to add penguins)
  const Q5_CHAIN = (function () {
    let s = SVG0(340, 120);
    s += tx(34, 65, "plankton", "middle", 13) + arrow(66, 60, 90, 60) + tx(124, 65, "small fish", "middle", 13) +
      arrow(158, 60, 186, 60) + tx(212, 65, "squid", "middle", 13) + arrow(236, 60, 264, 60) + tx(294, 65, "whale", "middle", 13);
    return s + "</svg>";
  })();

  // Q7: a bat (lower left) and its prey, a small fly (upper right). Solid arcs = sound made by the bat, spreading
  // towards the prey; dashed arcs = sound travelling back towards the bat. Legend underneath, as on the paper.
  const Q7_BAT = (function () {
    const arc = function (cx, cy, r, mid, half, dash) {
      const a1 = (mid - half) * Math.PI / 180, a2 = (mid + half) * Math.PI / 180;
      return "<path d='M" + r1(cx + r * Math.cos(a1)) + "," + r1(cy + r * Math.sin(a1)) + " A" + r + "," + r + " 0 0 1 " +
        r1(cx + r * Math.cos(a2)) + "," + r1(cy + r * Math.sin(a2)) + "'" + (dash ? " stroke-dasharray='4 4' stroke-width='1.3'" : " stroke-width='1.5'") + "/>";
    };
    let s = SVG0(340, 270);
    // bat: two scalloped wings, a body and a head with pointed ears, facing up-right
    s += "<path d='M102,150 L72,98 L40,84 Q48,100 32,108 Q44,122 26,138 Q56,140 88,166 Z'" + LEAF + "/>" +
      "<path d='M72,98 L32,108 M72,98 L26,138' stroke-width='0.9'/>";
    s += "<path d='M94,166 L56,176 L24,172 Q34,184 28,194 Q46,192 50,206 Q66,194 80,196 Z'" + LEAF + "/>" +
      "<path d='M56,176 L28,194 M56,176 L50,206' stroke-width='0.9'/>";
    s += "<ellipse cx='96' cy='158' rx='24' ry='10' transform='rotate(-35 96 158)' fill='currentColor' fill-opacity='0.35'/>";
    s += "<circle cx='117' cy='141' r='8' fill='currentColor' fill-opacity='0.35'/><path d='M112,134 L110,124 L117,132 M120,133 L125,124 L124,136'/>";
    s += tx(66, 216, "bat", "middle", 13);
    // prey: a small fly
    s += "<ellipse cx='262' cy='38' rx='7' ry='4' transform='rotate(-30 262 38)' fill='currentColor' fill-opacity='0.6'/>" +
      "<ellipse cx='258' cy='30' rx='6' ry='3' transform='rotate(-70 258 30)' fill='currentColor' fill-opacity='0.15' stroke-width='0.8'/>" +
      "<ellipse cx='268' cy='31' rx='6' ry='3' transform='rotate(-10 268 31)' fill='currentColor' fill-opacity='0.15' stroke-width='0.8'/>";
    s += tx(276, 30, "prey", "start", 13);
    // sound from the bat (solid, centred on its head) and the echo (dashed, centred on the prey)
    [26, 62, 100, 138].forEach(function (r) { s += arc(120, 138, r, -36, 22, false); });
    [34, 72, 110].forEach(function (r) { s += arc(262, 38, r, 144, 22, true); });
    // legend
    s += ln(30, 238, 66, 238, " stroke-width='1.5'") + tx(72, 242, "represents sound made by the bat", "start", 11.5);
    s += ln(30, 258, 66, 258, " stroke-dasharray='4 4' stroke-width='1.3'") + tx(72, 262, "represents sound travelling towards the bat", "start", 11.5);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "p2a", order: 3, title: T("Paper 2 — câu 1–7", "Paper 2 — questions 1–7"), questions: [
    // ---------------- Q1 ----------------
    { id: "2Q1", topic: T("Lá của sáu loài cây và một khóa lưỡng phân", "Leaves of six tree species and a dichotomous key"),
      stim: [TXT("Hình vẽ lá của sáu loài cây khác nhau, ghi chữ A đến F.", "The drawing shows leaves from six different species of tree, labelled A to F."),
        SVG(Q1_LEAVES, "Lá của sáu loài cây A–F (vẽ lại theo đề).", "Leaves of the six species A–F (redrawn from the paper).")], items: [
      { id: "a", marks: 2, ask: T("(a) Viết ý nghĩa của thuật ngữ «loài» (species).", "(a) Write down what the term species means."),
        think: [T("Hai sinh vật trông giống nhau chưa chắc đã cùng loài. Nhà khoa học kiểm tra điều gì để biết chắc?", "Two organisms that look alike are not always one species. What do scientists check to be sure?"),
          T("Có hai điểm: các sinh vật làm được gì với nhau, và con của chúng khi lớn lên thì thế nào (nhớ con sư hổ ở bài 4.3).", "There are two marks: what the organisms can do together, and what their young can do when they grow up (remember the liger in lesson 4.3).")],
        links: [L(4, "4.3", 8), L(4, "4.3", 4), L(4, "4.3", 5)],
        answer: A("Loài là một nhóm sinh vật có thể sinh sản với nhau và tạo ra con hữu thụ (con lớn lên cũng sinh sản được).",
          "A species is a group of organisms that can reproduce (breed) with each other to produce fertile offspring.",
          "Bài 4.3, ý 9: loài là một nhóm sinh vật có thể sinh sản với nhau để tạo ra con hữu thụ; ý 5–6: con cùng loài với bố mẹ và hữu thụ. Hai điểm của câu chính là hai nửa của định nghĩa: «sinh sản với nhau» và «con hữu thụ».",
          "Lesson 4.3, idea 9: a species is a group of organisms that can reproduce together to produce fertile offspring; ideas 5–6: the offspring are the same species as the parents and are fertile. The two marks are the two halves of the definition: 'reproduce together' and 'fertile offspring'."),
        scheme: [P("nhóm sinh vật có thể sinh sản (giao phối) với nhau", "a group of organisms that can reproduce / breed with each other",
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
      { id: "b2", marks: 2, stim: [TXT("Khóa chưa hoàn chỉnh. Loài B là cây bạch đàn (eucalyptus), loài C là cây dẻ gai (beech).", "The key is incomplete. Species B is a eucalyptus tree. Species C is a beech tree.")],
        ask: T("(b)(ii) Hoàn thành ba ô trống của khóa: một câu hỏi tách B khỏi C, và hai ô trả lời nhỏ ở hai nhánh.", "(b)(ii) Complete the three empty boxes of the key: a question that separates B from C, and the two small answer boxes on its branches."),
        think: [T("Đặt lá B và lá C cạnh nhau. Chúng khác nhau ở điểm nào mà ai nhìn cũng thấy như nhau: hình dạng? dài so với rộng? mép lá?", "Put leaves B and C side by side. What difference would everyone see the same way: shape? length compared with width? the edge of the leaf?"),
          T("Viết câu hỏi chỉ trả lời được bằng có/không, giống các câu khác trong khóa. Tránh từ mơ hồ như «to», «đẹp».", "Write a question with a yes/no answer, like the others in the key. Avoid vague words such as 'big' or 'nice'."),
          T("Ô nhỏ bên trái nằm trên nhánh dẫn tới bạch đàn, ô bên phải dẫn tới dẻ gai. Với câu hỏi của em, B trả lời gì? C trả lời gì?", "The left small box is on the branch to eucalyptus, the right one on the branch to beech. With your question, what does B answer? And C?")],
        links: [L(4, "4.5", 2), L(4, "4.5", 3), X(4, "4.5")],
        answer: A("Ô câu hỏi: «Lá có dài và hẹp không?» (Is the leaf long and thin?). Ô trái (tới bạch đàn): yes. Ô phải (tới dẻ gai): no. (Cũng đúng: «Mép lá có nhẵn không?» – bạch đàn yes, dẻ gai no; hoặc «Mép lá có răng cưa không?» – khi đó bạch đàn no, dẻ gai yes.)",
          "Question box: 'Is the leaf long and thin?' Left box (to eucalyptus): yes. Right box (to beech): no. (Also right: 'Is the edge of the leaf smooth?' – eucalyptus yes, beech no; or 'Does the leaf have a toothed edge?' – then eucalyptus no, beech yes.)",
          "Bài 4.5, ý 3–4: mỗi câu hỏi chia một nhóm thành hai bằng một đặc điểm; Mở rộng 4.5: dùng đặc điểm ai nhìn cũng trả lời giống nhau. Lá B dài, hẹp, mép nhẵn; lá C bầu dục, rộng hơn, mép có răng cưa nhỏ. Câu hỏi về dài/hẹp (hoặc về mép lá) tách được hai loài, và «yes/no» ở hai ô phải khớp với cây ở cuối mỗi nhánh.",
          "Lesson 4.5, ideas 3–4: each question splits a group into two by one feature; Going further 4.5: use features everyone will answer the same way. Leaf B is long, narrow and smooth-edged; leaf C is a wider oval with a finely toothed edge. A question about long and thin (or about the edge) separates them, and the yes/no in the two boxes must match the tree at the end of each branch."),
        scheme: [P("một câu hỏi có/không về đặc điểm nhìn thấy, tách được B khỏi C (dài và hẹp / mép nhẵn / mép răng cưa)", "a yes/no question about a visible feature that separates B from C (long and thin / smooth edge / toothed edge)",
            ["long", "thin", "narrow", "smooth", "toothed", "jagged", "serrated", "edge", "dài", "hẹp", "mép", "răng cưa", "nhẵn"]),
          P("hai ô yes/no điền đúng chiều với câu hỏi (bạch đàn bên trái, dẻ gai bên phải)", "yes/no in the two boxes match the question (eucalyptus on the left, beech on the right)",
            ["yes", "no", "có", "không"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "2Q2", topic: T("Tính chất vật lí của kim loại và phi kim", "Physical properties of metals and non-metals"),
      stim: [TXT("Kim loại và phi kim có những tính chất vật lí khác nhau. Đề cho một bảng còn bốn ô trống.", "Metals and non-metals have different physical properties. The paper gives a table with four empty boxes."),
        TABLE(T("Bảng trên đề (…… = ô em phải điền)", "The paper's table (…… = a box you fill in)"),
          [T("tính chất vật lí", "physical property"), T("kim loại", "metal"), T("phi kim", "non-metal")],
          [[T("khả năng dẫn điện", "electrical conductivity"), GAP, T("thấp", "low")],
            [T("khả năng dẫn nhiệt", "thermal conductivity"), T("cao", "high"), GAP],
            [T("nhiệt độ nóng chảy", "melting point"), GAP, T("thấp", "low")],
            [T("khối lượng riêng", "density"), T("cao", "high"), GAP]])], items: [
      { id: "a", marks: 2, ask: T("Điền bốn ô trống trong bảng: mỗi ô là «cao» hay «thấp»?", "Complete the four empty boxes of the table: is each one high or low?"),
        fields: [mc(T("dẫn điện — kim loại", "electrical conductivity — metal"), HILO, 0), mc(T("dẫn nhiệt — phi kim", "thermal conductivity — non-metal"), HILO, 1),
          mc(T("nhiệt độ nóng chảy — kim loại", "melting point — metal"), HILO, 0), mc(T("khối lượng riêng — phi kim", "density — non-metal"), HILO, 1)],
        think: [T("Dây điện trong nhà có lõi làm bằng gì, vỏ bọc làm bằng gì? Phần nào cho dòng điện đi qua tốt?", "What is the core of a house wire made of, and what is its cover made of? Which part lets the current through well?"),
          T("Ở mỗi dòng, kim loại và phi kim thường ngược nhau. Nhìn ô đã có sẵn trong dòng đó rồi suy ra ô còn lại.", "In each row metals and non-metals are usually opposite. Look at the box already filled in that row and work out the other one.")],
        links: [L(5, "5.1", 6), L(5, "5.1", 4), L(5, "5.1", 9), L(5, "5.1", 3), X(5, "5.1")],
        answer: A("Dẫn điện — kim loại: cao. Dẫn nhiệt — phi kim: thấp. Nhiệt độ nóng chảy — kim loại: cao. Khối lượng riêng — phi kim: thấp. (Đúng cả bốn: 2 điểm; đúng hai hoặc ba: 1 điểm.)",
          "Electrical conductivity — metal: high. Thermal conductivity — non-metal: low. Melting point — metal: high. Density — non-metal: low. (All four right: 2 marks; two or three right: 1 mark.)",
          "Bài 5.1, ý 7: kim loại dẫn điện tốt; ý 5: kim loại dẫn nhiệt tốt; ý 10: phần lớn phi kim dẫn nhiệt, dẫn điện kém (là chất cách điện, cách nhiệt); ý 4: phần lớn kim loại có nhiệt độ nóng chảy cao. Mở rộng 5.1: phần lớn phi kim có khối lượng riêng thấp, kim loại thì cao.",
          "Lesson 5.1, idea 7: metals conduct electricity well; idea 5: metals conduct heat well; idea 10: most non-metals conduct heat and electricity poorly (they are insulators); idea 4: most metals have high melting points. Going further 5.1: most non-metals have a low density, metals a high one.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "2Q3", topic: T("Lực hấp dẫn giữa hai vật", "The force of gravity between two objects"),
      stim: [TXT("Lực hấp dẫn (gravity) là một lực. Mike muốn biết tổng khối lượng của hai vật có ảnh hưởng tới lực giữa chúng không. Cậu lấy trên internet khối lượng của hai vật A và B, khoảng cách giữa chúng, và lực giữa chúng, rồi ghi vào bảng.",
          "Gravity is a force. Mike wants to find out if the total mass of two objects affects the force between them. He collects from the internet the mass of two objects A and B, the distance between them and the force between them, and puts it in a table."),
        { type: "table", caption: T("Bảng số liệu của Mike", "Mike's table"),
          head: [T("khối lượng vật A (kg)", "mass of object A in kg"), T("khối lượng vật B (kg)", "mass of object B in kg"),
            T("khoảng cách giữa vật A và vật B (m)", "distance between object A and object B in m"), T("lực giữa vật A và vật B (N)", "force between object A and object B in N")],
          rows: [[1, 1, 1, 1], [2, 1, 1, 2], [2, 2, 1, 3], [2, 3, 1, 6], [3, 3, 1, 9]] }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Mike nói: «Đây là một phép thử công bằng.» Dựa vào bảng, giải thích vì sao.", "(a)(i) Mike says: 'This is a fair test.' Use the table to explain why."),
        think: [T("Mike đang tìm ảnh hưởng của khối lượng. Trong bảng còn đại lượng nào khác cũng có thể làm lực thay đổi?", "Mike is studying the effect of mass. Which other quantity in the table could also change the force?"),
          T("Đọc cột đó từ trên xuống: các số có thay đổi không?", "Read that column from top to bottom: do the numbers change?")],
        links: [X(8, "8.3"), L(3, "3.1", 2)],
        answer: A("Khoảng cách giữa vật A và vật B được giữ nguyên (luôn là 1 m) ở mọi dòng; chỉ có khối lượng thay đổi.",
          "The distance between object A and object B is kept the same (1 m) in every row; only the masses change.",
          "Mở rộng 8.3: phép thử công bằng chỉ thay đổi một yếu tố, các yếu tố khác giữ nguyên. Bài 3.1, ý 3: càng xa, lực hấp dẫn càng yếu — nên khoảng cách cũng làm lực thay đổi. Cột khoảng cách đều là 1 m, vậy mọi thay đổi của lực chỉ có thể do khối lượng.",
          "Going further 8.3: a fair test changes only one thing and keeps the others the same. Lesson 3.1, idea 3: the further apart, the weaker gravity — so distance would also change the force. The distance column is 1 m in every row, so any change in force can only come from the masses."),
        scheme: [P("khoảng cách giữ nguyên / luôn là 1 m", "the distance is kept the same / always 1 m",
          ["distance", "1 m", "same distance", "khoảng cách", "giữ nguyên", "không đổi"])] },
      { id: "a2", marks: 2, ask: T("(a)(ii) Một giá trị lực trong bảng bị ghi sai; đáng lẽ phải là 4 N. Chỉ ra giá trị sai và giải thích.", "(a)(ii) One value of the force in the table is a mistake; it should be 4 N. Identify the incorrect value and explain your answer."),
        think: [T("Tìm quy luật ở các dòng còn lại: lấy khối lượng A và khối lượng B — cộng hay nhân thì ra đúng số lực?", "Find the rule in the other rows: take mass A and mass B — does adding or multiplying them give the force?"),
          T("Thử quy luật trên từng dòng. Dòng nào không khớp? Theo quy luật, dòng đó phải ra bao nhiêu?", "Test the rule on every row. Which row does not fit? What should it give?")],
        links: [X(3, "3.1"), L(3, "3.1", 0), X(3, "3.3")],
        answer: A("Giá trị sai: 3 N (dòng A = 2 kg, B = 2 kg). Ở các dòng khác, lực = khối lượng A × khối lượng B (1 × 1 = 1; 2 × 1 = 2; 2 × 3 = 6; 3 × 3 = 9), nên dòng này phải là 2 × 2 = 4 N.",
          "The incorrect value is 3 N (the row with A = 2 kg and B = 2 kg). In the other rows force = mass A × mass B (1 × 1 = 1; 2 × 1 = 2; 2 × 3 = 6; 3 × 3 = 9), so this row should be 2 × 2 = 4 N.",
          "Mở rộng 3.1: khoảng cách giữ nguyên thì khối lượng càng lớn, lực hút càng mạnh — nhân đôi khối lượng một vật thì lực gấp đôi (lực tỉ lệ với tích hai khối lượng). Từ dòng 2 (A = 2, B = 1, lực 2 N) sang dòng 3, khối lượng B gấp đôi nên lực cũng phải gấp đôi: 4 N, không phải 3 N. Mở rộng 3.3: số liệu không theo quy luật chung là kết quả bất thường.",
          "Going further 3.1: at the same distance, more mass means a stronger pull — doubling one mass doubles the force (the force goes with the two masses multiplied). From row 2 (A = 2, B = 1, force 2 N) to row 3, mass B doubles, so the force must double too: 4 N, not 3 N. Going further 3.3: a value that does not follow the pattern is an anomalous result."),
        scheme: [P("chỉ ra giá trị sai là 3 N", "identifies 3 N as the incorrect value", ["3 n", "3n", "3 newton", "the 3", "số 3", "giá trị 3"]),
          P("giải thích bằng quy luật: lực = khối lượng A × khối lượng B (hoặc B gấp đôi nên lực gấp đôi), 2 × 2 = 4", "explains with the pattern: force = mass A × mass B (or B doubles so the force doubles), 2 × 2 = 4",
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
    // ---------------- Q4 ----------------
    { id: "2Q4", topic: T("Vị trí của Mặt Trăng khi có nhật thực", "Where the Moon is during a solar eclipse"),
      stim: [TXT("Mỗi năm trên Trái Đất có vài lần nhật thực. Hình vẽ Mặt Trời, Trái Đất và bốn vị trí A, B, C, D của Mặt Trăng (không theo tỉ lệ).", "Several times a year there are solar eclipses on Earth. The diagram shows the Sun, the Earth and four positions A, B, C and D of the Moon (not to scale)."),
        SVG(Q4_ECLIPSE, "Mặt Trời ở bên trái; Trái Đất ở bên phải; bốn vị trí của Mặt Trăng quanh Trái Đất: A bên trái, B phía trên, C bên phải, D phía dưới.", "The Sun on the left; the Earth on the right; four positions of the Moon around the Earth: A to the left, B above, C to the right, D below.")], items: [
      { id: "a", marks: 1, ask: T("Mặt Trăng ở vị trí nào thì gây ra nhật thực? Khoanh một chữ.", "Which position of the Moon causes a solar eclipse? Circle one letter."),
        fields: [mc("", ["A", "B", "C", "D"], 0)],
        think: [T("Khi nhật thực, người trên Trái Đất không nhìn thấy Mặt Trời vì có vật chắn sáng. Vật chắn đó phải nằm ở đâu?", "In a solar eclipse people on Earth cannot see the Sun because something blocks its light. Where must that thing be?"),
          T("Ánh sáng đi theo đường thẳng. Vẽ một đường từ Mặt Trời tới Trái Đất: vị trí nào nằm trên đường đó?", "Light travels in straight lines. Draw a line from the Sun to the Earth: which position is on that line?")],
        links: [L(6, "6.5", 3), L(6, "6.5", 2), L(6, "6.5", 7)],
        answer: A("A — Mặt Trăng nằm giữa Mặt Trời và Trái Đất.", "A — the Moon is between the Sun and the Earth.",
          "Bài 6.5, ý 4: nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất; ý 3: tia sáng bị chắn không tới được vùng phía sau. Trên hình chỉ có A nằm trên đường thẳng Mặt Trời – Trái Đất, ở giữa hai vật. (Ở C, Trái Đất ở giữa: đó là nguyệt thực, bài 6.5, ý 7.)",
          "Lesson 6.5, idea 4: a solar eclipse happens when the Moon comes between the Sun and the Earth; idea 3: rays that are blocked cannot reach the area behind. In the diagram only A is on the straight line from the Sun to the Earth, between them. (At C the Earth is in the middle: that is a lunar eclipse, lesson 6.5, idea 7.)") }
    ] },
    // ---------------- Q5 ----------------
    { id: "2Q5", topic: T("Một chuỗi thức ăn ở đại dương", "An ocean food chain"),
      stim: [TXT("Hình là một phần của chuỗi thức ăn ở đại dương.", "The diagram shows part of an ocean food chain."),
        SVG(Q5_CHAIN, "Chuỗi thức ăn trên đề: plankton → small fish → squid → whale (sinh vật phù du → cá nhỏ → mực → cá voi).", "The food chain on the paper: plankton → small fish → squid → whale.")], items: [
      { id: "a", marks: 1, stimShows: true, ask: T("(a) Gọi tên một động vật ăn thực vật (herbivore) trong chuỗi thức ăn.", "(a) Name a herbivore from the food chain."),
        fields: [txt("", "small fish", ["fish", "the small fish", "small fishes", "cá nhỏ", "con cá nhỏ", "cá"])],
        think: [T("Sinh vật đứng đầu chuỗi là sinh vật sản xuất: nó tự làm thức ăn nhờ ánh sáng, giống như cây.", "The first organism in a chain is the producer: it makes its own food using light, like a plant."),
          T("Động vật ăn thực vật chỉ ăn sinh vật sản xuất. Mũi tên từ sinh vật đầu tiên chỉ vào ai?", "A herbivore eats only producers. Which organism does the arrow from the first one point to?")],
        links: [L(7, "7.2", 6), L(7, "7.2", 4), L(7, "7.2", 3)],
        answer: A("Cá nhỏ (small fish).", "The small fish.",
          "Bài 7.2, ý 5: sinh vật đầu tiên của chuỗi là sinh vật sản xuất — ở đây là sinh vật phù du (plankton); ý 7: sinh vật tiêu thụ chỉ ăn thực vật là động vật ăn thực vật. Mũi tên plankton → small fish nghĩa là cá nhỏ ăn sinh vật phù du, nên cá nhỏ là động vật ăn thực vật; mực và cá voi ăn động vật nên là động vật ăn thịt.",
          "Lesson 7.2, idea 5: the first organism in a chain is a producer — here the plankton; idea 7: consumers that eat only plants are herbivores. The arrow plankton → small fish means the small fish eats the plankton, so the small fish is the herbivore; the squid and the whale eat animals, so they are carnivores.") },
      { id: "b", marks: 2, ask: T("(b) Chim cánh cụt ăn cá nhỏ; cá voi ăn chim cánh cụt. Thêm chim cánh cụt vào hình để chuỗi thức ăn thành một lưới thức ăn.", "(b) Penguins eat small fish. Whales eat penguins. Add penguins to the diagram to make the chain into a food web."),
        think: [T("Viết «penguin» ở chỗ trống phía trên hoặc phía dưới chuỗi. Nó cần những mũi tên nào nối vào chuỗi?", "Write 'penguin' in the space above or below the chain. Which arrows does it need to join it to the chain?"),
          T("Mũi tên chỉ từ sinh vật BỊ ĂN tới sinh vật ĂN nó (hướng năng lượng truyền đi). Kiểm tra chiều của từng mũi tên em vẽ.", "An arrow points from the organism that IS EATEN to the one that eats it (the way the energy goes). Check the direction of each arrow you draw.")],
        links: [L(7, "7.2", 8), L(7, "7.2", 3), X(7, "7.2")],
        answer: A("Viết «penguin» ở phía trên (hoặc dưới) chuỗi. Vẽ một mũi tên từ small fish tới penguin, và một mũi tên từ penguin tới whale. (Các mũi tên cũ giữ nguyên.)",
          "Write 'penguin' above (or below) the chain. Draw one arrow from small fish to penguin, and one arrow from penguin to whale. (The old arrows stay as they are.)",
          "Bài 7.2, ý 9: nhiều chuỗi thức ăn nối với nhau tạo thành lưới thức ăn; ý 4: mũi tên cho thấy năng lượng truyền khi một con vật ăn sinh vật khác. Mở rộng 7.2: mũi tên đọc là «bị ăn bởi», từ sinh vật bị ăn tới sinh vật ăn. Cá nhỏ bị chim cánh cụt ăn → mũi tên small fish → penguin; chim cánh cụt bị cá voi ăn → mũi tên penguin → whale.",
          "Lesson 7.2, idea 9: many food chains linked together make a food web; idea 4: an arrow shows energy being transferred when an animal eats another organism. Going further 7.2: read an arrow as 'is eaten by', from the eaten organism to the eater. Small fish are eaten by penguins → arrow small fish → penguin; penguins are eaten by whales → arrow penguin → whale."),
        scheme: [P("mũi tên từ cá nhỏ tới chim cánh cụt (đúng chiều)", "an arrow from small fish to penguin (correct direction)", ["small fish", "fish to penguin", "fish → penguin", "cá nhỏ", "cá"]),
          P("mũi tên từ chim cánh cụt tới cá voi (đúng chiều)", "an arrow from penguin to whale (correct direction)", ["penguin to whale", "penguin → whale", "whale", "cá voi"])] },
      { id: "c", marks: 1, ask: T("(c) Trong đại dương cũng có vi sinh vật; một số là sinh vật phân giải (decomposer). Sinh vật phân giải có vai trò gì trong lưới thức ăn?", "(c) Microorganisms also live in the ocean; some are decomposers. What is the function of a decomposer in a food web?"),
        think: [T("Khi cá voi, mực hay sinh vật phù du chết, xác của chúng sẽ ra sao nếu không có sinh vật phân giải?", "When whales, squid or plankton die, what would happen to their bodies if there were no decomposers?"),
          T("Trong xác và chất thải có chất dinh dưỡng. Sinh vật phân giải làm gì để những chất này được dùng lại?", "Dead bodies and waste contain nutrients. What do decomposers do so these can be used again?")],
        links: [L(7, "7.4", 3), L(7, "7.4", 1), L(7, "7.3", 2)],
        answer: A("Sinh vật phân giải phân giải (làm phân hủy) xác sinh vật chết và chất thải, trả lại chất dinh dưỡng cho môi trường (đất, nước) để sinh vật sản xuất dùng lại.",
          "Decomposers break down (decay) dead organisms and waste, returning the nutrients to the environment (soil, water) so producers can use them again.",
          "Bài 7.3, ý 3: sinh vật làm cho vật phân hủy gọi là sinh vật phân giải; bài 7.4, ý 2: vi sinh vật phân giải xác chết và chất thải; ý 4: trong xác và chất thải có chất dinh dưỡng, sinh vật phân giải trả chúng lại cho đất để cây lớn lên. Ở đại dương cũng vậy: chất dinh dưỡng được trả lại cho sinh vật phù du dùng.",
          "Lesson 7.3, idea 3: organisms that make things decay are decomposers; lesson 7.4, idea 2: microorganisms break down dead bodies and waste; idea 4: these contain nutrients, and decomposers return them to the soil so plants can grow. In the ocean it is the same: the nutrients go back for the plankton to use."),
        scheme: [P("phân giải xác chết / chất thải (làm phân hủy), trả lại chất dinh dưỡng", "breaks down dead organisms / waste (decay), returning nutrients",
          ["break down", "breaks down", "decay", "decompose", "dead", "nutrient", "recycle", "phân giải", "phân hủy", "xác", "chất dinh dưỡng"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "2Q6", topic: T("Calcium carbonate tác dụng với hydrochloric acid loãng", "Calcium carbonate and dilute hydrochloric acid"),
      stim: [TXT("Safia cho calcium carbonate (chất rắn màu trắng) tác dụng với dilute hydrochloric acid. Phản ứng tạo ra carbon dioxide, nước và dung dịch calcium chloride không màu.",
        "Safia reacts some white solid calcium carbonate with dilute hydrochloric acid. Carbon dioxide, water and a colourless solution of calcium chloride are made in the reaction.")], items: [
      { id: "a", marks: 2, ask: T("(a) Nêu hai điều Safia quan sát được để khẳng định có phản ứng hoá học.", "(a) Suggest two observations Safia makes to confirm a chemical reaction takes place."),
        think: [T("Một sản phẩm là chất khí. Chất khí sinh ra trong chất lỏng trông như thế nào?", "One product is a gas. What does a gas being made inside a liquid look like?"),
          T("Chất rắn trắng ban đầu sẽ ra sao khi bị dùng hết trong phản ứng? Sản phẩm còn lại là một dung dịch không màu.", "What happens to the white solid as it is used up? The other product is a colourless solution.")],
        links: [L(8, "8.4", 1), L(8, "8.4", 2), L(8, "8.4", 6), X(8, "8.2")],
        answer: A("1. Có bọt khí / sủi bọt (khí carbon dioxide thoát ra). 2. Chất rắn màu trắng nhỏ dần rồi biến mất (bị dùng hết), còn lại dung dịch không màu.",
          "1. Bubbles / fizzing (carbon dioxide gas is given off). 2. The white solid gets smaller and disappears (it is used up), leaving a colourless solution.",
          "Bài 8.4, ý 2–3: phản ứng sinh khí cho thấy bọt khí (bột nở với giấm sinh carbon dioxide); ý 7: chất phản ứng «biến mất» vì bị dùng hết. Mở rộng 8.2: acid + carbonate → muối + nước + carbon dioxide. Ở đây có khí carbon dioxide (sủi bọt), và calcium carbonate rắn bị dùng hết thành dung dịch không màu.",
          "Lesson 8.4, ideas 2–3: a reaction that makes a gas shows bubbles (baking powder and vinegar make carbon dioxide); idea 7: a reactant 'disappears' because it is used up. Going further 8.2: acid + carbonate → salt + water + carbon dioxide. Here carbon dioxide is made (fizzing), and the solid calcium carbonate is used up into a colourless solution."),
        scheme: [P("có bọt khí / sủi bọt / có khí thoát ra", "bubbles / fizzing / effervescence / a gas is given off", ["bubble", "fizz", "effervesc", "gas", "bọt", "sủi", "khí"]),
          P("chất rắn trắng nhỏ dần / biến mất / bị dùng hết", "the white solid gets smaller / disappears / is used up", ["disappear", "smaller", "used up", "dissolve", "biến mất", "nhỏ dần", "tan", "hết"])] },
      { id: "b", marks: 1, ask: T("(b) Trong phản ứng, dilute hydrochloric acid bị trung hoà. Mô tả điều xảy ra với pH của nó.", "(b) During the reaction the dilute hydrochloric acid is neutralised. Describe what happens to its pH."),
        think: [T("Lúc đầu acid có pH lớn hơn hay nhỏ hơn 7?", "At the start, is the acid's pH above or below 7?"),
          T("Dung dịch đã được trung hoà thì trung tính — pH trung tính là bao nhiêu? Đi từ số ban đầu tới số đó là lên hay xuống?", "A neutralised solution is neutral — what pH is neutral? Going from the starting number to that one, is it up or down?")],
        links: [L(8, "8.2", 0), X(5, "5.6"), L(8, "8.4", 9)],
        answer: A("pH tăng lên (từ dưới 7) tới khoảng 7 (trung tính).", "The pH increases (rises from below 7) towards 7 (neutral).",
          "Mở rộng 5.6: pH nhỏ hơn 7 là acid, pH = 7 là trung tính. Bài 8.2, ý 1: trung hoà tạo ra dung dịch trung tính. Acid bắt đầu với pH thấp; khi bị trung hoà nó tiến về trung tính, nên pH tăng lên gần 7.",
          "Going further 5.6: pH below 7 is acidic, pH 7 is neutral. Lesson 8.2, idea 1: neutralisation makes a neutral solution. The acid starts with a low pH; as it is neutralised it moves towards neutral, so the pH rises towards 7."),
        scheme: [P("pH tăng lên (tới khoảng 7 / trung tính)", "the pH increases / goes up (towards 7 / neutral)", ["increase", "rise", "goes up", "higher", "tăng", "cao hơn"])] }
    ] },
    // ---------------- Q7 ----------------
    { id: "2Q7", topic: T("Dơi dùng tiếng vang để tìm con mồi", "Bats use echoes to find their prey"),
      stim: [TXT("Dơi dùng cách định vị bằng tiếng vang (echolocation) để tìm con mồi. Trên hình: nét liền là âm do dơi phát ra; nét đứt là âm đi về phía con dơi.",
          "Bats use echolocation to find their prey. In the diagram, the continuous lines are the sound made by the bat; the dashed lines are sound travelling towards the bat."),
        SVG(Q7_BAT, "Con dơi (dưới, bên trái) và con mồi là một con ruồi (trên, bên phải). Các cung nét liền lan từ đầu con dơi về phía con mồi; các cung nét đứt lan từ con mồi trở về phía con dơi.",
          "The bat (lower left) and its prey, a fly (upper right). Continuous arcs spread from the bat's head towards the prey; dashed arcs spread from the prey back towards the bat.")], items: [
      { id: "a", marks: 2, ask: T("(a) Giải thích cách con dơi dùng tiếng vang để tìm con mồi.", "(a) Explain how the bat uses echoes to find the prey."),
        think: [T("Kể theo thứ tự: con dơi làm gì trước? Âm đó gặp con mồi thì sao? Rồi cái gì quay về?", "Tell it in order: what does the bat do first? What happens when that sound reaches the prey? Then what comes back?"),
          T("Khi nghe được âm quay về, con dơi dùng hai thông tin nào để biết con mồi ở đâu (bài 6.2, ý 4)?", "When it hears the sound coming back, which two pieces of information tell the bat where the prey is (lesson 6.2, idea 4)?")],
        links: [L(6, "6.2", 3), L(6, "6.2", 2), L(6, "6.2", 0)],
        answer: A("Con dơi phát ra âm (âm rất cao). Sóng âm gặp con mồi và bị phản xạ trở lại thành tiếng vang. Con dơi nghe tiếng vang và dùng thời gian tiếng vang quay về (và hướng nó tới) để biết con mồi ở đâu, cách bao xa.",
          "The bat sends out sound (very high-pitched). The sound waves hit the prey and are reflected back as an echo. The bat hears the echo and uses the time it takes to come back (and the direction it comes from) to work out where the prey is and how far away.",
          "Bài 6.2, ý 1: sóng âm có thể bị phản xạ; ý 3: âm phản xạ lại gọi là tiếng vang; ý 4: dơi dùng tiếng vang để tìm côn trùng — dơi phát ra âm, âm phản xạ từ con côn trùng, dơi tính ra vị trí con mồi từ thời gian tiếng vang quay về và hướng của nó. Trên hình: nét liền là âm dơi phát ra, nét đứt là tiếng vang quay về.",
          "Lesson 6.2, idea 1: sound waves can be reflected; idea 3: a reflected sound is an echo; idea 4: bats use echoes to find insects — the bat makes a sound, it reflects off the insect, and the bat works out where the prey is from the time the echo takes to return and the direction it comes from. In the diagram the continuous lines are the bat's sound and the dashed lines the returning echo."),
        scheme: [P("dơi phát ra âm; âm gặp con mồi và phản xạ trở lại (tiếng vang)", "the bat makes / sends out sound; it reflects / bounces off the prey (echo)",
            ["reflect", "bounce", "hits the prey", "sends out", "sound", "phản xạ", "dội", "phát ra"]),
          P("dơi nghe / thu tiếng vang và dùng thời gian (và hướng) của nó để xác định vị trí con mồi", "the bat hears / detects the echo and uses the time taken (and direction) to locate the prey",
            ["time", "direction", "hears", "detect", "receives", "thời gian", "hướng", "nghe"])] },
      { id: "b", marks: 1, ask: T("(b) Con mồi bay lại gần con dơi hơn. Mô tả cách con dơi biết, nhờ tiếng vang, rằng con mồi đã gần hơn.", "(b) The prey moves closer to the bat. Describe how the bat knows, using echoes, that the prey is closer."),
        think: [T("Âm đi tới con mồi rồi quay về. Nếu con mồi gần hơn, quãng đường đi và về dài hơn hay ngắn hơn?", "The sound goes to the prey and back. If the prey is closer, is the journey there and back longer or shorter?"),
          T("Âm luôn đi với cùng một tốc độ trong không khí. Vậy quãng đường đó ảnh hưởng thế nào tới lúc tiếng vang quay về?", "Sound always travels at the same speed in air. So how does that journey change when the echo arrives?")],
        links: [L(6, "6.2", 5), L(6, "6.2", 3), L(6, "6.1", 4), { unit: 6, sec: "6.2", focus: "extend" }],
        answer: A("Tiếng vang quay về sớm hơn (mất ít thời gian hơn), vì âm phải đi một quãng đường ngắn hơn. (Cũng được: tiếng vang to hơn.)",
          "The echo comes back sooner (it takes less time to return), because the sound has a shorter distance to travel. (Also accepted: the echo is louder.)",
          "Bài 6.2, ý 6: âm đi gấp đôi khoảng cách tới vật phản xạ (đi rồi về); bài 6.1, ý 5: tốc độ âm trong không khí khoảng 343 m/s, không đổi. Con mồi gần hơn → quãng đường đi và về ngắn hơn → cùng tốc độ thì tiếng vang về sau ít thời gian hơn. Bài 6.2, ý 4: dơi dùng chính thời gian này để biết con mồi ở đâu. Mở rộng 6.2: tiếng vang tới mỗi lúc một sớm hơn (và to hơn) nghĩa là con mồi đang lại gần.",
          "Lesson 6.2, idea 6: the sound travels double the distance to the reflecting object (there and back); lesson 6.1, idea 5: the speed of sound in air is about 343 m/s and stays the same. Closer prey → a shorter journey there and back → at the same speed the echo returns after less time. Lesson 6.2, idea 4: the bat uses exactly this time to tell where the prey is. Going further 6.2: when each echo arrives sooner (and louder) than the last, the prey is getting nearer."),
        scheme: [P("tiếng vang quay về sớm hơn / mất ít thời gian hơn (chấp nhận: to hơn)", "the echo returns sooner / takes less time (accept: is louder)",
          ["sooner", "less time", "shorter time", "quicker", "faster", "earlier", "louder", "sớm hơn", "ít thời gian", "nhanh hơn", "to hơn"])] }
    ] }
  ] });
})();
