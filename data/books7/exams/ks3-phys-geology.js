// KS3 Physics topic questions (source: Access Tuition "KS3 Geological Changes", QP + official MS). One part of exam
// "ks3-phys". Only the questions that unit 6 (Earth physics) + its Going-further boxes cover are kept; the rock-cycle
// detail (erosion, deposition, sills, contact metamorphism, sequences of events) is listed in the part's paper note.
// Format: EXAM_GUIDE.md.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-phys"; });
  if (!ex) { ex = { id: "ks3-phys", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Vật lý — câu hỏi theo chủ đề", "KS3 Physics — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  // ---- drawing helpers (line drawings in currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const LEAD = " stroke-width='0.8'";
  const SHADE = function (o) { return " fill='currentColor' fill-opacity='" + o + "'"; };
  const box = function (x, y, s) { return "<rect x='" + x + "' y='" + y + "' width='22' height='22' fill='none'/>" + tx(x + 11, y + 16, s, "middle", 13, true); };
  const cloud = function (cx, cy, r) {
    let s = "";
    [[0, 0, 1], [-0.8, 0.3, 0.7], [0.8, 0.3, 0.7], [-0.4, -0.6, 0.75], [0.45, -0.55, 0.7], [0, 0.65, 0.65]].forEach(function (c) {
      s += "<circle cx='" + Math.round(cx + c[0] * r) + "' cy='" + Math.round(cy + c[1] * r) + "' r='" + Math.round(c[2] * r * 0.62) + "'" + SHADE(0.25) + "/>";
    });
    return s;
  };

  // Q2(c): the remains found in chalk – a round shell with a five-part star pattern (like a sea urchin)
  const G1_SHELL = (function () {
    let s = SVG0(180, 150) + "<circle cx='90' cy='74' r='58'" + SHADE(0.15) + "/>";
    for (let k = 0; k < 5; k++) {
      const a = -90 + k * 72;
      s += "<ellipse cx='90' cy='46' rx='9' ry='28' transform='rotate(" + (a + 90) + " 90 74)' stroke-width='1.1'/>";
      s += "<ellipse cx='90' cy='46' rx='3' ry='22' transform='rotate(" + (a + 90) + " 90 74)' stroke-width='0.6' stroke-dasharray='1.5 2'/>";
    }
    return s + "<circle cx='90' cy='74' r='3' fill='currentColor'/></svg>";
  })();
  // Q3: the statue in 1936 (smooth base) and 2006 (rough, worn base)
  const panda = function (x) {
    return "<ellipse cx='" + x + "' cy='86' rx='30' ry='30'" + SHADE(0.08) + "/><circle cx='" + x + "' cy='44' r='20'" + SHADE(0.08) + "/>" +
      "<circle cx='" + (x - 15) + "' cy='27' r='6'" + SHADE(0.7) + "/><circle cx='" + (x + 15) + "' cy='27' r='6'" + SHADE(0.7) + "/>" +
      "<ellipse cx='" + (x - 7) + "' cy='42' rx='5' ry='6'" + SHADE(0.7) + "/><ellipse cx='" + (x + 7) + "' cy='42' rx='5' ry='6'" + SHADE(0.7) + "/>" +
      "<ellipse cx='" + (x - 18) + "' cy='112' rx='10' ry='7'" + SHADE(0.5) + "/><ellipse cx='" + (x + 18) + "' cy='112' rx='10' ry='7'" + SHADE(0.5) + "/>";
  };
  const G2_STATUE = (function () {
    let s = SVG0(360, 200);
    s += panda(70) + "<rect x='22' y='118' width='96' height='44'/>" + tx(70, 147, "ZOO", "middle", 20, true);
    // the worn base: a rectangle whose edges wobble in and out
    const rough = [];
    [[238, 118, 342, 118], [342, 118, 342, 162], [342, 162, 238, 162], [238, 162, 238, 118]].forEach(function (e) {
      for (let k = 0; k < 8; k++) rough.push([e[0] + (e[2] - e[0]) * k / 8 + ((k * 7) % 5 - 2) * 0.9, e[1] + (e[3] - e[1]) * k / 8 + ((k * 3) % 5 - 2) * 0.9]);
    });
    s += panda(290) + "<polygon points='" + rough.map(function (p) { return Math.round(p[0]) + "," + Math.round(p[1]); }).join(" ") + "'/>" +
      tx(290, 147, "ZOO", "middle", 20, true) + "<path d='M246,126 l6,4 M330,154 l5,-4 M300,124 l4,5' stroke-width='0.8'/>";
    s += ln(98, 36, 152, 30, LEAD) + ln(270, 36, 216, 30, LEAD) + tx(184, 24, "panda made", "middle", 12) + tx(184, 37, "of granite", "middle", 12, true);
    s += ln(118, 124, 156, 96, LEAD) + ln(238, 124, 212, 96, LEAD) + tx(184, 88, "limestone", "middle", 12, true) + tx(184, 101, "base", "middle", 12);
    s += ln(98, 141, 156, 141, LEAD) + ln(262, 141, 212, 141, LEAD) + tx(184, 138, "metal", "middle", 12, true) + tx(184, 151, "letters", "middle", 12);
    return s + tx(70, 186, "1936", "middle", 13, true) + tx(290, 186, "2006", "middle", 13, true) + "</svg>";
  })();
  // Q4: section through a volcano (labels as on the paper)
  const G3_VOLCANO = (function () {
    let s = SVG0(410, 290);
    s += "<path d='M90,130 L204,72 L216,72 L330,130 Z'" + SHADE(0.06) + "/>";
    [0, 1, 2, 3].forEach(function (i) { const y = 84 + i * 11; s += "<path d='M" + (204 - (y - 72) * 1.9) + "," + (y + 6) + " Q210," + (y - 8) + " " + (216 + (y - 72) * 2.3) + "," + (y + 6) + "' stroke-width='0.6'/>"; });
    s += "<path d='M216,72 L262,92 L300,108' stroke-width='4'/>";
    s += "<rect x='110' y='130' width='220' height='150'" + SHADE(0.15) + " stroke='none'/>" + ln(90, 130, 330, 130);
    s += "<path d='M154,280 C154,214 190,206 205,198 L205,72 L215,72 L215,198 C230,206 266,214 266,280 Z'" + SHADE(0.65) + " stroke='none'/>";
    s += "<path d='M138,280 C138,206 176,194 193,186 L193,131 M282,280 C282,206 244,194 227,186 L227,131' stroke-dasharray='3 3'/>";
    s += cloud(210, 32, 26) + ln(236, 26, 270, 22, LEAD) + tx(274, 26, "ash cloud", "start", 12);
    s += ln(282, 100, 300, 76, LEAD) + tx(304, 74, "lava", "start", 12);
    s += ln(208, 160, 104, 152, LEAD) + tx(100, 146, "magma", "end", 12) + tx(100, 159, "moving", "end", 12) + tx(100, 172, "upwards", "end", 12);
    s += ln(222, 150, 334, 152, LEAD) + tx(338, 146, "zone of", "start", 12) + tx(338, 159, "metamorphic", "start", 12) + tx(338, 172, "rock", "start", 12);
    s += ln(126, 236, 104, 236, LEAD) + tx(100, 232, "sedimentary", "end", 12) + tx(100, 245, "rock", "end", 12);
    s += ln(236, 250, 334, 236, LEAD) + tx(338, 232, "magma", "start", 12) + tx(338, 245, "chamber", "start", 12);
    return s + "</svg>";
  })();
  // Q5: an erupting volcano with letter boxes only (A lava on the slope, B ash cloud, C magma in the pipe, D the cone's rock layers)
  const G4_VOLCANO = (function () {
    let s = SVG0(330, 250);
    s += "<path d='M30,190 L150,92 L176,92 L300,190 Z'" + SHADE(0.1) + "/>";
    [[60, 165], [90, 140], [110, 127]].forEach(function (p) { s += "<path d='M" + p[0] + "," + p[1] + " L" + (p[0] + 50) + "," + (p[1] + 24) + "' stroke-width='0.6'/>"; });
    [[270, 165], [240, 140], [220, 127]].forEach(function (p) { s += "<path d='M" + p[0] + "," + p[1] + " L" + (p[0] - 50) + "," + (p[1] + 24) + "' stroke-width='0.6'/>"; });
    s += ln(10, 190, 320, 190) + ln(10, 206, 320, 206, " stroke-width='0.7'") + ln(10, 224, 320, 224, " stroke-width='0.7'");
    s += "<path d='M156,92 C152,130 160,170 150,240 L178,240 C170,170 176,130 170,92 Z'" + SHADE(0.6) + " stroke='none'/>";
    s += "<path d='M150,92 C138,100 128,108 118,118 L124,120 C134,112 144,104 154,98 Z M176,92 C188,100 198,108 206,116 L200,118 C190,110 182,104 172,98 Z'" + SHADE(0.75) + "/>";
    s += cloud(170, 48, 34);
    s += box(26, 40, "A") + ln(48, 58, 134, 105, LEAD) + box(282, 14, "B") + ln(282, 30, 204, 40, LEAD);
    s += box(282, 82, "C") + ln(282, 100, 166, 222, LEAD) + box(26, 104, "D") + ln(48, 122, 96, 150, LEAD);
    return s + tx(320, 246, "not to scale", "end", 11) + "</svg>";
  })();
  // Q5(d): the remains of a fish millions of years later (outline with spine, ribs and fins)
  const G4_FISH = (function () {
    let s = SVG0(300, 130) + "<rect x='4' y='4' width='292' height='122' rx='4'" + SHADE(0.08) + "/>";
    s += "<path d='M40,66 C70,26 170,24 220,58 L268,34 L262,66 L270,98 L220,76 C170,108 70,108 40,66 Z' stroke-width='1.2'/>";
    s += "<circle cx='62' cy='58' r='6'/>" + ln(70, 66, 232, 66, " stroke-width='2.2'");
    for (let x = 90; x <= 214; x += 8) {
      const d = 30 - Math.abs(x - 140) / 5;
      s += ln(x, 66, x - 8, 66 - d, " stroke-width='0.9'") + ln(x, 66, x - 8, 66 + d, " stroke-width='0.9'");
    }
    for (let y = 40; y <= 92; y += 6) s += ln(250, 66, 266, y, " stroke-width='0.6'");
    return s + "</svg>";
  })();
  // Q6(b): a section through a limestone cliff (labels as on the paper)
  const G5_CLIFF = (function () {
    let s = SVG0(360, 230);
    s += "<path d='M20,96 L20,196 L320,196 L320,170 L250,150 L200,140 L160,112 L120,96 Z'/>";
    for (let y = 108; y < 196; y += 12) {
      s += ln(20, y, Math.min(320, 120 + (y - 96) * 2.4), y, " stroke-width='0.6'");
      for (let x = 32 + ((y / 12) % 2) * 14; x < Math.min(310, 112 + (y - 96) * 2.4); x += 28) s += ln(x, y - 12, x, y, " stroke-width='0.6'");
    }
    s += "<path d='M20,96 L120,96 L120,88 L20,84 Z'" + SHADE(0.7) + "/>";
    s += "<path d='M20,196 L320,196 L320,210 L20,210 Z'" + SHADE(0.7) + "/>";
    s += "<path d='M118,96 L120,150 L140,152 L142,178 L210,182' stroke-width='3'/>";
    s += "<path d='M118,98 L119,148' stroke-width='2' stroke-dasharray='4 2' stroke-opacity='0.6'/>";
    s += "<path d='M210,170 C240,160 286,166 318,176 L318,194 L210,194 Z'" + SHADE(0.3) + "/>";
    s += ln(30, 86, 22, 30, LEAD) + tx(14, 16, "impermeable", "start", 11) + tx(14, 28, "layer of rock", "start", 11);
    s += ln(70, 120, 110, 32, LEAD) + tx(112, 26, "limestone", "middle", 11);
    s += ln(119, 130, 176, 32, LEAD) + tx(178, 26, "water", "middle", 11);
    s += ln(150, 108, 226, 44, LEAD) + tx(218, 14, "soil worn away and rock", "start", 10) + tx(218, 26, "surface is weathered,", "start", 10) + tx(218, 38, "forming deep cracks", "start", 10);
    s += ln(280, 176, 320, 66, LEAD) + tx(322, 60, "cave", "end", 11);
    return s + "</svg>";
  })();
  // Q7(a): Joseph's lumpy solid with pebbles, and Meena's solid tipped out of the crucible, full of crystals
  const G6_ROCKS = (function () {
    let s = SVG0(340, 130);
    s += "<path d='M14,96 C30,60 70,50 104,58 C130,48 160,66 166,96 Z'" + SHADE(0.12) + "/>";
    [[40, 86, 7], [62, 76, 5], [84, 88, 8], [106, 72, 6], [128, 86, 7], [148, 90, 5], [70, 92, 4], [120, 64, 4]].forEach(function (p) {
      s += "<ellipse cx='" + p[0] + "' cy='" + p[1] + "' rx='" + p[2] + "' ry='" + (p[2] - 2) + "'" + SHADE(0.35) + "/>";
    });
    s += tx(90, 120, "Joseph", "middle", 12, true);
    s += "<path d='M200,40 L320,40 C320,90 290,104 260,104 C230,104 200,90 200,40 Z'" + SHADE(0.08) + "/><ellipse cx='260' cy='40' rx='60' ry='10'/>";
    [[214, 46, 236, 88], [236, 44, 250, 100], [256, 46, 262, 102], [276, 44, 280, 100], [300, 46, 290, 90], [222, 60, 300, 72], [228, 80, 296, 64], [244, 96, 312, 52]].forEach(function (l) { s += ln(l[0], l[1], l[2], l[3], " stroke-width='0.8'"); });
    return s + tx(260, 122, "Meena", "middle", 12, true) + "</svg>";
  })();

  const ROCK3 = [T("đá magma (igneous)", "igneous"), T("đá biến chất (metamorphic)", "metamorphic"), T("đá trầm tích (sedimentary)", "sedimentary")];
  const TICK = [T("đánh dấu ✓", "tick"), T("để trống", "leave blank")];
  const ABCD = ["A", "B", "C", "D"];

  ex.parts.push({ id: "geology", order: 2, title: T("Biến đổi địa chất", "Geological changes"),
    paper: T("Bỏ câu 1 (chu trình đá: xói mòn, bồi tụ, tuổi các lớp đá), câu 2(a)(b) (xói mòn do lắc và do sóng biển), câu 6(a) (cách hình thành và đặc điểm từng loại đá), câu 8 (đá xâm nhập, đá biến chất tiếp xúc, thứ tự các sự kiện địa chất): ngoài chương trình lớp 7.",
      "Skipped Q1 (the rock cycle: erosion, deposition, ages of layers), Q2(a)(b) (erosion by shaking and by sea waves), Q6(a) (how each rock type forms and its features), Q8 (intrusions, contact metamorphism, sequence of geological events): beyond Stage 7."), questions: [
    // ---------------- paper Q2 (c)(d) ----------------
    { id: "GEOQ1", topic: T("Dấu vết sinh vật trong đá phấn, và đá hình thành từ đá nóng chảy", "Animal remains in chalk, and rock made from melted rock"),
      paper: T("Bỏ ý (a)(b): xói mòn đá phấn và granite – ngoài chương trình lớp 7.", "Skipped parts (a)(b): erosion of chalk and granite – beyond Stage 7."), items: [
      { id: "c1", marks: 1, stim: [SVG(G1_SHELL, "Ảnh trên đề (vẽ lại): phần còn lại của một con vật tìm thấy trong đá phấn (chalk).", "The paper's photo (redrawn): the remains of an animal found in chalk rock.")],
        ask: T("(c)(i) Phần còn lại của sinh vật được tìm thấy trong đá gọi là gì?", "(c)(i) What are the remains of living things found in rock called?"),
        fields: [txt("", "fossils", ["fossil", "hoá thạch", "hóa thạch"])],
        think: [T("Wegener dùng ba loại bằng chứng để nói các lục địa từng nối liền: hình dạng, loại đá và … của sinh vật cổ giống nhau ở hai bờ đại dương. Từ còn thiếu là gì?", "Wegener used three kinds of evidence that the continents were once joined: their shape, the rock types, and the matching … of ancient living things. What is the missing word?")],
        links: [L(6, "6.3", 6), X(6, "6.3")],
        answer: A("Hoá thạch (fossils).", "Fossils.",
          "Bài 6.3, ý 7: một bằng chứng của Wegener là hoá thạch khớp nhau trên các lục địa; Mở rộng 6.3: hoá thạch là phần còn lại hoặc dấu vết của sinh vật cổ được giữ trong đá. Vật tròn trong đá phấn là một hoá thạch như thế.",
          "Lesson 6.3, idea 7: one of Wegener's pieces of evidence was matching fossils on the continents; Going further 6.3: a fossil is the remains or trace of an ancient living thing kept in rock. The round object in the chalk is one.") },
      { id: "c2", marks: 1, stim: [TXT("Đề cho bốn ô để chọn: ốc sên (snail), sao biển (starfish), bọ rùa (ladybird), sên trần (slug).", "The paper gives four boxes: snail, starfish, ladybird, slug.")],
        ask: T("(c)(ii) Nhìn kĩ phần còn lại trong hình. Nó có thể có họ hàng với con vật nào? Chọn một, và nêu lí do.", "(c)(ii) Look carefully at the remains in the picture. Which animal could it be related to? Choose one and give a reason."),
        think: [T("Đếm số phần giống nhau xếp quanh tâm của hình. Con vật nào trong bốn con có cơ thể chia thành chừng ấy phần quanh tâm?", "Count the matching parts arranged around the centre. Which of the four animals has a body with that many parts around its centre?")],
        links: [X(6, "6.3"), X(4, "4.4")],
        answer: A("Sao biển (starfish): hình có năm phần giống nhau toả ra từ tâm như hình ngôi sao, giống năm cánh của sao biển.", "Starfish: it has five matching parts spreading from the centre in a star shape, like a starfish's five arms.",
          "Mở rộng 6.3: so sánh hình dạng hoá thạch với sinh vật ngày nay (ví dụ năm cánh như sao biển) cho biết nó có họ hàng với loài nào. Mở rộng 4.4: các nhà khoa học xếp loại sinh vật cổ dựa vào hình dạng hoá thạch. Năm «cánh» toả từ tâm → họ hàng với sao biển.",
          "Going further 6.3: comparing a fossil's shape with living things today (for example five arms like a starfish) shows what it is related to. Going further 4.4: scientists classify ancient organisms from the shapes of their fossils. Five 'arms' from the centre → related to the starfish."),
        scheme: [P("chọn sao biển VÀ lí do: hình ngôi sao / năm phần (cánh) toả từ tâm", "starfish AND a reason: star shape / five parts (arms) from the centre", ["starfish", "star", "five", "5 arms", "sao biển", "ngôi sao", "năm cánh", "5 cánh"])] },
      { id: "d1", marks: 1, stim: [TXT("Granite hình thành dưới lòng đất từ đá nóng chảy rất nóng.", "Granite is formed underground from very hot melted rock.")],
        ask: T("(d)(i) Trong granite không tìm thấy phần còn lại của động vật. Vì sao?", "(d)(i) Animal remains are not found in granite. Give the reason."),
        think: [T("Granite bắt đầu là đá nóng chảy. Nhiệt độ ấy làm gì với xương, vỏ của một con vật rơi vào?", "Granite starts as melted rock. What would that heat do to the bones or shell of an animal that fell in?"),
          T("Có con vật nào sống được bên trong đá nóng chảy không?", "Could any animal live inside melted rock?")],
        links: [X(6, "6.3"), L(6, "6.3", 2)],
        answer: A("Đá nóng chảy quá nóng: mọi xác động vật bị đốt cháy, phá huỷ (tan chảy), và không con vật nào sống được trong đó.", "The melted rock is far too hot: any animal remains would be burnt or destroyed (melted), and no animals can live in it.",
          "Mở rộng 6.3: đá magma không có dấu tích sinh vật vì đá nóng chảy quá nóng, sẽ đốt cháy, phá huỷ mọi xác sinh vật. Bài 6.3, ý 3: đá nóng chảy là đá lỏng, rất nóng.",
          "Going further 6.3: igneous rock has no animal remains because melted rock is so hot it burns and destroys them. Lesson 6.3, idea 3: molten rock is hot, liquid rock."),
        scheme: [P("đá nóng chảy quá nóng: xác bị đốt cháy / phá huỷ, hoặc không con vật nào sống trong đó", "too hot: remains are burnt / destroyed / melt, or no animals live in melted rock", ["hot", "burn", "destroy", "melt", "no animals", "nóng", "cháy", "phá huỷ", "phá hủy", "tan chảy", "không sống"])] },
      { id: "d2", marks: 1, ask: T("(d)(ii) Đá nóng chảy nóng ở dưới lòng đất gọi là gì? Chọn ô đúng.", "(d)(ii) What is hot melted rock called when it is underground? Choose the correct box."),
        fields: [mc("", [T("cát (sand)", "sand"), "magma", T("dung nham (lava)", "lava"), T("bùn (mud)", "mud")], 1)],
        think: [T("Đá lỏng có hai tên khác nhau tuỳ nơi nó ở: dưới lòng đất và khi đã phun lên mặt đất. Câu hỏi hỏi nơi nào?", "Liquid rock has two names depending on where it is: underground, and once it has erupted onto the surface. Which place does the question ask about?")],
        links: [L(6, "6.4", 7), L(6, "6.3", 10)],
        answer: A("Magma.", "Magma.",
          "Bài 6.4, ý 8: núi lửa hình thành khi magma từ lớp manti đi lên qua vết nứt của vỏ – đá lỏng dưới lòng đất là magma, phun lên mặt đất mới gọi là dung nham. Bài 6.3, ý 11: lớp đá lỏng bên dưới các mảng gọi là magma.",
          "Lesson 6.4, idea 8: volcanoes form when magma from the mantle rises through cracks in the crust – liquid rock underground is magma; on the surface it is lava. Lesson 6.3, idea 11: the liquid rock under the plates is called magma.") }
    ] },
    // ---------------- paper Q3 ----------------
    { id: "GEOQ2", topic: T("Bức tượng gấu trúc: đá granite, chân đế đá vôi và mưa acid", "The panda statue: granite, a limestone base and acid rain"),
      stim: [TXT("Một bức tượng trước sở thú làm bằng hai loại đá: con gấu trúc bằng granite, chân đế bằng đá vôi (limestone). Chữ «ZOO» trên chân đế bằng kim loại. Hình vẽ bức tượng năm 1936 và năm 2006.",
          "A statue outside a zoo is made of two types of rock: the panda is granite and the base is limestone. The letters 'ZOO' on the base are metal. The drawings show the statue in 1936 and in 2006."),
        SVG(G2_STATUE, "Bức tượng năm 1936 (chân đế nhẵn) và năm 2006 (chân đế sần sùi, mòn vẹt).", "The statue in 1936 (smooth base) and in 2006 (rough, worn base).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Bề mặt chân đế đá vôi đã thay đổi qua nhiều năm. Quá trình nào gây ra thay đổi này? Chọn ô đúng.", "(a)(i) The surface of the limestone base has changed over the years. Which process caused this? Choose the correct box."),
        fields: [mc("", [T("bay hơi (evaporating)", "evaporating"), T("nóng chảy (melting)", "melting"), T("phản xạ (reflecting)", "reflecting"), T("phong hoá (weathering)", "weathering")], 3)],
        think: [T("Bức tượng đứng ngoài trời 70 năm, chịu mưa nắng. Quá trình nào là đá bị thời tiết phá vỡ dần tại chỗ?", "The statue stood outside for 70 years in rain and sun. Which process is rock slowly broken down by the weather where it is?")],
        links: [X(6, "6.4")],
        answer: A("Phong hoá (weathering).", "Weathering.",
          "Mở rộng 6.4: phong hoá là đá bị thời tiết phá vỡ dần tại chỗ; nước mưa có tính acid nhẹ hoà tan dần đá vôi. Đá không nóng chảy hay bay hơi ở nhiệt độ ngoài trời.",
          "Going further 6.4: weathering is rock slowly broken down by the weather where it is; slightly acidic rainwater slowly dissolves limestone. Rock does not melt or evaporate at outdoor temperatures.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Bề mặt con gấu bằng granite không đổi. Gợi ý vì sao granite không thay đổi giống đá vôi.", "(a)(ii) The granite panda has not changed. Suggest why granite does not change in the same way as limestone."),
        think: [T("Nước mưa hơi có tính acid. Acid phản ứng với chất nào trong đá vôi? Granite có chứa chất đó không?", "Rainwater is slightly acidic. What in limestone does acid react with? Is that in granite?"),
          T("Hoặc so độ cứng: đá nào cứng hơn, khó bị mài mòn hơn?", "Or compare hardness: which rock is harder to wear away?")],
        links: [X(6, "6.4"), X(6, "6.3")],
        answer: A("Granite cứng hơn và không phản ứng với mưa acid (khó bị phong hoá); đá vôi mềm hơn và bị nước mưa acid hoà tan.", "Granite is harder and is not attacked by acid rain (it resists weathering); limestone is softer and is dissolved by acidic rain.",
          "Mở rộng 6.4: nước mưa acid phản ứng với đá vôi (calcium carbonate) và hoà tan dần nó; đá cứng, không bị acid tác dụng như granite thay đổi rất chậm. Mở rộng 6.3: granite là đá magma cứng.",
          "Going further 6.4: acidic rainwater reacts with limestone (calcium carbonate) and slowly dissolves it; hard rock that acid does not attack, like granite, changes very slowly. Going further 6.3: granite is a hard igneous rock."),
        scheme: [P("granite cứng hơn / không bị mưa acid tác dụng / khó bị phong hoá (hoặc đá vôi mềm hơn, bị acid hoà tan)", "granite is harder / resists acid rain / weathers less easily (or limestone is softer, attacked by acid)", ["hard", "resist", "acid", "softer", "weather", "cứng", "acid", "không phản ứng", "mềm hơn"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Mưa acid có thể hình thành khi đốt nhiên liệu hoá thạch. Kể tên một nhiên liệu hoá thạch.", "(b)(i) Acid rain can form when fossil fuels burn. Name one fossil fuel."),
        think: [T("Nhà máy điện, xe máy, bếp đun đốt những nhiên liệu nào được đào hay khoan lên từ lòng đất?", "Which fuels dug or drilled out of the ground are burned in power stations, motorbikes and cookers?")],
        links: [X(6, "6.4"), L(3, "3.5", 3), L(3, "3.6", 3)],
        answer: A("Than đá (coal) – hoặc dầu mỏ (oil, xăng, dầu diesel), khí thiên nhiên (natural gas, methane), than bùn (peat).", "Coal – or oil (petrol, diesel), natural gas (methane), peat.",
          "Mở rộng 6.4: nhiên liệu hoá thạch là than đá, dầu mỏ, khí thiên nhiên, hình thành từ xác sinh vật qua hàng triệu năm. Bài 3.5, ý 4: nhiên liệu như dầu, than dự trữ hoá năng; Bài 3.6, ý 4: nhà máy điện đốt khí thiên nhiên.",
          "Going further 6.4: fossil fuels are coal, oil and natural gas, formed from remains of living things over millions of years. Lesson 3.5, idea 4: fuels like oil and coal store chemical energy; Lesson 3.6, idea 4: a power station burns natural gas."),
        scheme: [P("một nhiên liệu hoá thạch: than đá / dầu mỏ / khí thiên nhiên / than bùn", "one fossil fuel: coal / oil / natural gas / peat", ["coal", "oil", "gas", "petrol", "diesel", "methane", "peat", "than đá", "dầu", "khí thiên nhiên", "xăng", "than bùn"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Điều nào đúng với mọi nhiên liệu hoá thạch? Chọn ô đúng.", "(b)(ii) What is true about all fossil fuels? Choose the correct box."),
        fields: [mc("", [T("Mọi nhiên liệu hoá thạch đều là nguồn năng lượng.", "All fossil fuels are a source of energy."), T("Mọi nhiên liệu hoá thạch đều màu đen.", "All fossil fuels are black."),
          T("Mọi nhiên liệu hoá thạch đều là chất lỏng.", "All fossil fuels are liquid."), T("Mọi nhiên liệu hoá thạch hình thành trong chưa tới 50 năm.", "All fossil fuels take less than 50 years to form.")], 0)],
        think: [T("Thử từng câu với ba nhiên liệu cụ thể (một chất rắn, một chất lỏng, một chất khí). Câu nào vẫn đúng với cả ba?", "Test each sentence on three real fuels (one solid, one liquid, one gas). Which sentence stays true for all three?"),
          T("Chữ «hoá thạch» nói gì về thời gian hình thành?", "What does 'fossil' say about how long they took to form?")],
        links: [X(6, "6.4"), L(3, "3.5", 3)],
        answer: A("Mọi nhiên liệu hoá thạch đều là nguồn năng lượng.", "All fossil fuels are a source of energy.",
          "Mở rộng 6.4: nhiên liệu hoá thạch hình thành qua hàng triệu năm và đều là nguồn năng lượng (kho hoá năng). Bài 3.5, ý 4: nhiên liệu dự trữ hoá năng. Than đá rắn, dầu lỏng, khí thiên nhiên là khí – nên chúng không cùng màu, cùng thể.",
          "Going further 6.4: fossil fuels formed over millions of years and are all a source of energy (a chemical energy store). Lesson 3.5, idea 4: fuels store chemical energy. Coal is solid, oil liquid, natural gas a gas – so they are not all one colour or state.") },
      { id: "b3", marks: 1, ask: T("(b)(iii) Mưa acid đã làm bề mặt các chữ kim loại thay đổi. Từ nào mô tả tác dụng của mưa acid lên kim loại? Chọn ô đúng.", "(b)(iii) Acid rain has changed the surface of the metal letters. Which word describes the effect of acid rain on a metal? Choose the correct box."),
        fields: [mc("", [T("ăn mòn (corrosion)", "corrosion"), T("ma sát (friction)", "friction"), T("từ tính (magnetism)", "magnetism"), T("dao động (vibration)", "vibration")], 0)],
        think: [T("Acid mạnh làm gì với da và nhiều vật liệu? Từ dùng trên kí hiệu cảnh báo của acid là gì?", "What do strong acids do to skin and many materials? What word is on an acid's hazard symbol?")],
        links: [X(6, "6.4"), L(5, "5.5", 1)],
        answer: A("Ăn mòn (corrosion).", "Corrosion.",
          "Mở rộng 6.4: mưa acid làm kim loại bị ăn mòn. Bài 5.5, ý 2: một số acid có tính ăn mòn – chúng phá huỷ dần bề mặt vật liệu.",
          "Going further 6.4: acid rain makes metals corrode. Lesson 5.5, idea 2: some acids are corrosive – they slowly eat away the surface of materials.") },
      { id: "b4", marks: 1, ask: T("(b)(iv) Chủ sở thú có thể phủ gì lên các chữ kim loại để bảo vệ chúng khỏi mưa acid?", "(b)(iv) What could the zoo owner put on the metal letters to protect them from acid rain?"),
        think: [T("Mưa acid chỉ hại kim loại khi chạm được vào kim loại. Thứ gì phủ kín bề mặt, không để nước mưa chạm tới?", "Acid rain can only harm the metal if it touches it. What could cover the surface and keep the rain off?"),
          T("Hãy gọi tên một vật liệu cụ thể, không chỉ nói «một lớp chống nước».", "Name a real material, not just 'a waterproof coating'.")],
        links: [X(6, "6.4"), X(9, "9.4")],
        answer: A("Một lớp sơn (paint) – hoặc dầu mỡ, sáp, vecni, nhựa, hay mạ kẽm.", "Paint – or grease, oil, wax, varnish, plastic, or zinc (galvanising).",
          "Mở rộng 6.4: phủ lên kim loại một lớp sơn, dầu mỡ, sáp hoặc nhựa sẽ ngăn mưa acid chạm vào kim loại. Mở rộng 9.4: đồ kim loại thường được sơn hoặc phủ nhựa bên ngoài.",
          "Going further 6.4: a coat of paint, grease, wax or plastic on a metal stops acid rain reaching it. Going further 9.4: metal objects are often painted or coated with plastic."),
        scheme: [P("tên một lớp phủ: sơn / dầu mỡ / sáp / vecni / nhựa / mạ kẽm", "a named coating: paint / grease / oil / wax / varnish / plastic / zinc", ["paint", "grease", "oil", "wax", "varnish", "plastic", "zinc", "galvanis", "polish", "sơn", "dầu", "mỡ", "sáp", "nhựa", "kẽm"])] }
    ] },
    // ---------------- paper Q4 ----------------
    { id: "GEOQ3", topic: T("Lát cắt qua một núi lửa: magma nguội dưới lòng đất", "A section through a volcano: magma cooling underground"),
      stim: [TXT("Magma đi lên từ một khoang chứa magma. Một phần magma phun trào thành dung nham; dung nham lỏng nguội đi và thành đá rắn.", "Magma moves up from a magma chamber. Some of it erupts to form lava; the liquid lava cools and becomes solid rock."),
        SVG(G3_VOLCANO, "Lát cắt qua núi lửa (các nhãn như trên đề).", "A section through the volcano (labels as on the paper).")], items: [
      { id: "a", marks: 1, ask: T("(a) Giải thích vì sao magma sâu dưới lòng đất giữ thể lỏng lâu hơn dung nham trên mặt đất.", "(a) Explain why magma deep underground stays liquid longer than lava on the surface."),
        think: [T("Magma được bao quanh bởi gì? Dung nham trên mặt đất được bao quanh bởi gì?", "What surrounds the magma? What surrounds the lava on the surface?"),
          T("Vật nóng mất nhiệt nhanh hơn ra không khí lạnh hay vào đá nóng xung quanh?", "Does a hot thing lose heat faster to cold air, or to hot rock around it?")],
        links: [X(6, "6.3"), L(6, "6.3", 2), L(6, "6.4", 7)],
        answer: A("Magma được đá nóng xung quanh bao bọc, giữ nhiệt (và có khối lượng rất lớn) nên nguội rất chậm; dung nham tiếp xúc không khí nên mất nhiệt và nguội nhanh.", "The magma is surrounded and insulated by hot rock (and there is a lot of it), so it cools very slowly; lava is in contact with the air, so it loses heat and cools quickly.",
          "Mở rộng 6.3: magma nguội chậm dưới lòng đất vì được đá xung quanh giữ nhiệt; nguội nhanh ngoài không khí. Bài 6.3, ý 3: lớp manti nóng; Bài 6.4, ý 8: magma đi lên qua vết nứt của vỏ.",
          "Going further 6.3: magma cools slowly underground because the rock around it keeps it warm; it cools quickly in the air. Lesson 6.3, idea 3: the mantle is hot; Lesson 6.4, idea 8: magma rises through cracks in the crust."),
        scheme: [P("magma nguội chậm hơn: được đá bao quanh giữ nhiệt / có rất nhiều magma / dung nham nguội nhanh trong không khí", "magma cools more slowly: insulated by surrounding rock / a large volume / lava cools quickly in the air", ["slowly", "slower", "insulat", "surrounded", "lot of", "hotter underground", "quickly", "chậm", "giữ nhiệt", "bao quanh", "nguội nhanh", "nóng hơn"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Khi magma nguội dưới lòng đất, nó đông đặc và tạo tinh thể. Các tinh thể này khác tinh thể tạo ra khi dung nham đông đặc trên mặt đất thế nào?", "(b)(i) As magma cools underground it solidifies and crystals form. How are these crystals different from those formed when lava solidifies above ground?"),
        think: [T("Tinh thể lớn dần trong lúc chất lỏng còn chưa đông đặc hết. Nguội chậm thì tinh thể có nhiều hay ít thời gian để lớn?", "Crystals grow while the liquid is still setting. Cooling slowly gives the crystals more or less time to grow?")],
        links: [X(6, "6.3")],
        answer: A("Tinh thể hình thành dưới lòng đất lớn hơn.", "The crystals formed underground are larger.",
          "Mở rộng 6.3: nguội chậm dưới lòng đất cho tinh thể lớn (như granite); nguội nhanh ngoài không khí cho tinh thể nhỏ.",
          "Going further 6.3: cooling slowly underground gives big crystals (as in granite); cooling quickly in the air gives small crystals."),
        scheme: [P("tinh thể dưới lòng đất lớn hơn (hoặc của dung nham nhỏ hơn)", "the underground crystals are larger (or lava's are smaller)", ["larger", "bigger", "smaller", "lớn hơn", "to hơn", "nhỏ hơn"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nêu lí do cho câu trả lời của em.", "(b)(ii) Give the reason for your answer."),
        think: [T("Dùng kết quả ở ý (a): nơi nào nguội chậm hơn? Nối điều đó với thời gian để tinh thể lớn.", "Use your answer to (a): where is the cooling slower? Link that to the time crystals have to grow.")],
        links: [X(6, "6.3")],
        answer: A("Vì magma dưới lòng đất nguội chậm hơn dung nham, nên tinh thể có nhiều thời gian để lớn.", "Because magma underground cools more slowly than lava, so the crystals have longer to grow.",
          "Mở rộng 6.3: nguội chậm → tinh thể lớn; nguội nhanh → tinh thể nhỏ. Lí do phải nói về tốc độ nguội của magma/dung nham, không phải của tinh thể.",
          "Going further 6.3: slow cooling → big crystals; fast cooling → small crystals. The reason must be about how fast the magma or lava cools, not the crystals."),
        scheme: [P("magma nguội chậm hơn / dung nham nguội nhanh hơn", "magma cools more slowly / lava cools more quickly", ["slowly", "slower", "quickly", "faster", "chậm", "nhanh"])] },
      { id: "c1", marks: 1, ask: T("(c)(i) Một vùng đá bao quanh magma đã thành đá biến chất. Điều kiện nào làm điều này xảy ra?", "(c)(i) A zone of rock around the magma has become metamorphic rock. What conditions would cause this?"),
        think: [T("Đá này nằm sát một khối đá nóng chảy, sâu dưới lòng đất. Hai điều kiện nào ở đó rất lớn?", "This rock is right next to melted rock, deep underground. Which two conditions are very high there?")],
        links: [X(6, "6.3")],
        answer: A("Nhiệt độ cao (nhiệt từ magma) và/hoặc áp suất lớn.", "High temperature (heat from the magma) and/or high pressure.",
          "Mở rộng 6.3: đá biến chất là đá có sẵn bị nhiệt độ cao và áp suất lớn làm biến đổi mà không nóng chảy. Vùng đá sát khoang magma bị nung nóng mạnh.",
          "Going further 6.3: metamorphic rock is an existing rock changed by high temperature and high pressure without melting. The rock next to the magma chamber is strongly heated."),
        scheme: [P("nhiệt độ cao / nóng, hoặc áp suất lớn", "high temperature / heat, or high pressure", ["heat", "hot", "temperature", "pressure", "nhiệt", "nóng", "áp suất"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Đá vôi biến đổi theo cách này thành loại đá biến chất nào? Ghi tên.", "(c)(ii) Name the metamorphic rock formed from limestone in this way."),
        fields: [txt("", "marble", ["đá cẩm thạch", "cẩm thạch", "đá hoa"])],
        think: [T("Mở phần Mở rộng của bài Cấu tạo Trái Đất: ví dụ đá biến chất được nêu là đá vôi biến thành đá gì?", "Open the Going further box of The structure of the Earth: its example of a metamorphic rock says limestone becomes what?")],
        links: [X(6, "6.3")],
        answer: A("Marble (đá hoa, đá cẩm thạch).", "Marble.",
          "Mở rộng 6.3: đá vôi gặp nhiệt độ cao và áp suất lớn biến thành đá hoa – marble (đá cẩm thạch), loại đá dùng làm tượng và lát sàn.",
          "Going further 6.3: limestone heated and squeezed becomes marble, the rock used for statues and floors.") }
    ] },
    // ---------------- paper Q5 ----------------
    { id: "GEOQ4", topic: T("Một núi lửa đang phun trào; con cá bị vùi trong tro", "An erupting volcano; a fish buried under ash"),
      stim: [SVG(G4_VOLCANO, "Núi lửa đang phun trào, với bốn ô chữ A, B, C, D (không đúng tỉ lệ).", "A volcano erupting, with four letter boxes A, B, C and D (not to scale).")], items: [
      { id: "a", marks: 3, ask: T("(a) Nhìn hình, chọn chữ chỉ: (i) magma; (ii) dung nham lỏng; (iii) đá rắn cũ.", "(a) Look at the diagram. Give the letter that labels (i) magma; (ii) liquid lava; (iii) old solid rock."),
        fields: [mc(T("(i) magma", "(i) magma"), ABCD, 2), mc(T("(ii) dung nham lỏng", "(ii) liquid lava"), ABCD, 0), mc(T("(iii) đá rắn cũ", "(iii) old solid rock"), ABCD, 3)],
        think: [T("Magma và dung nham là cùng một thứ đá lỏng – khác nhau ở chỗ nó đang ở dưới hay trên mặt đất. Chữ nào chỉ vào ống bên trong núi? Chữ nào chỉ vào dòng chảy trên sườn?", "Magma and lava are the same liquid rock – the difference is whether it is below or above the surface. Which letter points into the pipe inside the mountain? Which to the flow on the slope?"),
          T("Núi lửa được xây từ những lớp gì sau mỗi lần phun? Một chữ chỉ vào các lớp đó; chữ còn lại chỉ vào đám mây.", "What layers build a volcano up after each eruption? One letter points to those layers; the last points to the cloud.")],
        links: [L(6, "6.4", 7), L(6, "6.4", 4), L(6, "6.4", 9)],
        answer: A("(i) magma: C; (ii) dung nham lỏng: A; (iii) đá rắn cũ: D. (B là đám mây tro.)", "(i) magma: C; (ii) liquid lava: A; (iii) old solid rock: D. (B is the ash cloud.)",
          "Bài 6.4, ý 8: magma từ lớp manti đi lên qua vết nứt của vỏ – nằm trong ống dưới núi (C); khi phun lên mặt đất nó là dung nham, chảy trên sườn (A). Lần phun trước để lại các lớp dung nham và tro đã đông cứng – đá rắn cũ làm nên thân núi (D).",
          "Lesson 6.4, idea 8: magma rises from the mantle through cracks in the crust – it is in the pipe under the mountain (C); erupted onto the surface it is lava, flowing down the slope (A). Earlier eruptions left layers of hardened lava and ash – the old solid rock of the cone (D).") },
      { id: "b", marks: 1, ask: T("(b) Khi magma và dung nham nguội đi, chúng tạo thành loại đá cứng có tinh thể. Đó là loại đá nào? Chọn ô đúng.", "(b) When magma and lava cool, they form a hard crystalline rock. What type of rock is this? Choose the correct box."),
        fields: [mc("", ROCK3, 0)],
        think: [T("Loại đá nào bắt đầu từ đá nóng chảy? Loại nào từ các lớp cát bùn bị nén, loại nào từ đá có sẵn bị nung và nén?", "Which rock type starts as melted rock? Which from layers of sand and mud pressed together, and which from rock heated and squeezed?")],
        links: [X(6, "6.3")],
        answer: A("Đá magma (igneous rock).", "Igneous rock.",
          "Mở rộng 6.3: đá magma (igneous) hình thành khi magma hoặc dung nham nguội đi và đông đặc thành đá cứng có tinh thể.",
          "Going further 6.3: igneous rock forms when magma or lava cools and solidifies into hard rock made of crystals.") },
      { id: "c", marks: 1, ask: T("(c) Khi núi lửa phun, có ba thay đổi dưới đây. Thay đổi nào có thể đảo ngược? Chọn ô đúng.", "(c) These changes happen when a volcano erupts. Which one could be reversed? Choose the correct box."),
        fields: [mc("", [T("Đá cũ bị nung nóng thành một loại đá khác.", "Old rock is heated to form a different rock."), T("Lưu huỳnh cháy tạo thành sulfur dioxide.", "Sulphur burns to form sulphur dioxide."),
          T("Nước bị đun nóng thành hơi nước.", "Water is heated to form water vapour.")], 2)],
        think: [T("Thay đổi nào tạo ra chất mới, thay đổi nào chỉ là đổi thể của cùng một chất?", "Which changes make a new substance, and which is only a change of state of the same substance?"),
          T("Với thay đổi chỉ là đổi thể: làm lạnh lại thì có quay về như cũ không?", "For the change of state: if you cool it again, does it go back?")],
        links: [L(8, "8.1", 2), L(2, "2.2", 1), L(2, "2.2", 3)],
        answer: A("Nước bị đun nóng thành hơi nước.", "Water is heated to form water vapour.",
          "Bài 8.1, ý 3: biến đổi hoá học tạo ra chất mới; biến đổi vật lí thì không. Bài 2.2, ý 2 và ý 4: nước bay hơi thành hơi nước, và hơi nước gặp lạnh lại ngưng tụ thành nước – một sự chuyển thể đảo ngược được. Đốt lưu huỳnh và nung đá tạo chất mới, không quay lại được.",
          "Lesson 8.1, idea 3: a chemical change makes a new substance; a physical change does not. Lesson 2.2, ideas 2 and 4: water evaporates into water vapour, and the vapour condenses back to water when cooled – a change of state that can be reversed. Burning sulphur and baking rock make new substances that do not go back.") },
      { id: "d1", marks: 1, stim: [TXT("Tro núi lửa rơi vào một cái hồ; mọi con cá trong hồ chết và bị vùi dưới lớp tro trong bùn đáy hồ. Ảnh (vẽ lại) cho thấy phần còn lại của một con cá sau hàng triệu năm.", "Ash from the volcano fell into a lake. All the fish died and were buried under the ash in the mud at the bottom. The photo (redrawn) shows the remains of a fish millions of years later."),
          SVG(G4_FISH, "Phần còn lại của một con cá trong đá (vẽ lại từ ảnh).", "The remains of a fish in rock (redrawn from the photo).")],
        ask: T("(d)(i) Ảnh cho thấy các bộ phận nâng đỡ cơ thể con cá. Gọi tên các bộ phận này.", "(d)(i) The photo shows the body parts that supported the fish. Name these body parts."),
        fields: [txt("", "skeleton", ["bones", "bone", "backbone", "spine", "ribs", "skull", "bộ xương", "xương", "xương sống"])],
        think: [T("Phần mềm của con cá đã mất hết. Phần cứng nào bên trong giữ cho thân cá có hình dạng, chạy dọc thân và toả ra hai bên?", "The soft parts have gone. Which hard parts inside give the fish its shape – one long line along the body with thin rods on both sides?")],
        links: [X(6, "6.3"), X(4, "4.4")],
        answer: A("Bộ xương (skeleton): xương sống và các xương sườn.", "The skeleton: the backbone and ribs (bones).",
          "Mở rộng 6.3: phần thường được giữ lại trong đá là phần cứng như xương, bộ xương, vỏ, răng. Mở rộng 4.4: cá là động vật có cột sống. Đường dài giữa thân là xương sống, các que mảnh hai bên là xương sườn.",
          "Going further 6.3: the parts usually kept in rock are hard parts such as bones, the skeleton, shells and teeth. Going further 4.4: fish have a backbone. The long line is the backbone, the thin rods on each side are ribs.") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Phần còn lại của động vật và thực vật được tìm thấy trong đá sau hàng triệu năm gọi là gì?", "(d)(ii) What is the name for animal and plant remains found in rock after millions of years?"),
        fields: [txt("", "fossils", ["fossil", "hoá thạch", "hóa thạch"])],
        think: [T("Wegener tìm thấy cùng một loại phần còn lại của sinh vật cổ trong đá ở hai lục địa cách xa nhau. Bằng chứng ấy tên là gì?", "Wegener found the same kind of ancient remains in rocks on two distant continents. What is that evidence called?")],
        links: [L(6, "6.3", 6), X(6, "6.3")],
        answer: A("Hoá thạch (fossils).", "Fossils.",
          "Bài 6.3, ý 7: Wegener dùng hoá thạch giống nhau trên các lục địa làm bằng chứng; Mở rộng 6.3: hoá thạch là phần còn lại hoặc dấu vết của sinh vật cổ được giữ trong đá. Bộ xương cá trong bùn hoá đá chính là một hoá thạch.",
          "Lesson 6.3, idea 7: Wegener used matching fossils on the continents as evidence; Going further 6.3: a fossil is the remains or trace of an ancient living thing kept in rock. The fish skeleton in the hardened mud is one.") }
    ] },
    // ---------------- paper Q6 (b) ----------------
    { id: "GEOQ5", topic: T("Vách đá vôi: hang động và đá vỡ vụn", "A limestone cliff: caves and crumbling rock"),
      paper: T("Bỏ ý (a): nối tên đá với cách hình thành và đặc điểm – ngoài chương trình lớp 7.", "Skipped part (a): matching rocks to how they form and their features – beyond Stage 7."),
      stim: [SVG(G5_CLIFF, "Lát cắt qua một vách đá vôi (các nhãn như trên đề).", "A section through a limestone cliff (labels as on the paper).")], items: [
      { id: "b1", marks: 2, ask: T("(b)(i) Trong đá vôi có hang động. Giải thích phong hoá hoá học tạo ra hang động trong đá vôi như thế nào.", "(b)(i) There are caves in the limestone. Explain how chemical weathering makes caves form in limestone."),
        think: [T("Nước mưa không hoàn toàn trung tính. Nó có tính gì, dù rất nhẹ?", "Rainwater is not quite neutral. What is it, even if only weakly?"),
          T("Chất đó gặp đá vôi (calcium carbonate) thì xảy ra gì? Nước chảy dọc khe nứt nhiều năm sẽ để lại gì?", "What happens when that meets limestone (calcium carbonate)? What does water flowing along a crack for many years leave behind?")],
        links: [X(6, "6.4"), L(8, "8.1", 2)],
        answer: A("Nước mưa có tính acid nhẹ, thấm và chảy qua các khe nứt; acid phản ứng với đá vôi (calcium carbonate) và hoà tan dần nó, khoét khe nứt rộng dần thành hang.", "Rainwater is slightly acidic and drains through the cracks; the acid reacts with the limestone (calcium carbonate) and slowly dissolves it, widening the cracks into caves.",
          "Mở rộng 6.4: nước mưa có tính acid nhẹ phản ứng với đá vôi và hoà tan dần nó – nước chảy qua khe nứt khoét dần thành hang động. Bài 8.1, ý 3: đây là biến đổi hoá học – đá vôi thành chất mới tan trong nước.",
          "Going further 6.4: slightly acidic rainwater reacts with limestone and slowly dissolves it – water flowing through cracks hollows out caves. Lesson 8.1, idea 3: this is a chemical change – the limestone becomes new substances that dissolve."),
        scheme: [P("nước mưa có tính acid, thấm/chảy qua khe nứt", "rainwater is acidic and drains through cracks", ["acid", "rain", "crack", "drain", "mưa", "khe nứt"]),
          P("acid phản ứng với đá vôi / hoà tan đá vôi", "the acid reacts with / dissolves the limestone", ["react", "dissolve", "calcium carbonate", "phản ứng", "hoà tan", "hòa tan"])] },
      { id: "b2", marks: 2, ask: T("(b)(ii) Đá vôi là đá xốp: nước vào được các khoảng trống bên trong. Mô tả điều này gây ra phong hoá vật lí đá vôi như thế nào.", "(b)(ii) Limestone is porous: water can get into spaces in it. Describe how this causes physical weathering of the limestone."),
        think: [T("Mùa đông, nhiệt độ có thể xuống thấp tới đâu? Nước trong các khe đó sẽ thành gì?", "In winter, how low can the temperature fall? What does the water in the spaces turn into?"),
          T("Khi nước thành băng, thể tích của nó tăng hay giảm? Điều đó đẩy vào thành khe nứt ra sao?", "When water turns to ice, does it take up more or less space? What does that do to the walls of the crack?")],
        links: [X(6, "6.4"), L(2, "2.2", 3)],
        answer: A("Khi nhiệt độ xuống dưới điểm đông đặc, nước trong khe đóng băng; nước nở ra khi thành băng, ép khe nứt mở rộng; băng tan rồi lại đóng băng nhiều lần làm đá vỡ thành mảnh (đóng băng – tan băng).", "When the temperature falls below freezing, the water in the spaces freezes; water expands as it freezes and forces the cracks apart; freezing and thawing many times breaks up the limestone (freeze-thaw).",
          "Mở rộng 6.4: phong hoá đóng băng – tan băng: nước vào khe nứt, dưới điểm đông đặc thành băng và nở ra, ép khe nứt mở rộng; lặp lại nhiều lần đá vỡ thành mảnh. Bài 2.2, ý 4: nước đông đặc khi bị làm lạnh.",
          "Going further 6.4: freeze-thaw weathering: water in cracks freezes below freezing point and expands, forcing the cracks open; after many times the rock splits up. Lesson 2.2, idea 4: water freezes when cooled."),
        scheme: [P("nước trong khe đóng băng khi trời lạnh (dưới điểm đông đặc)", "water in the cracks freezes at low temperatures", ["freez", "ice", "cold", "đóng băng", "băng", "lạnh"]),
          P("nước nở ra khi đóng băng, ép đá vỡ ra", "the water expands as it freezes and forces the rock apart", ["expand", "forces", "apart", "breaks", "nở ra", "giãn nở", "vỡ", "tách"])] }
    ] },
    // ---------------- paper Q7 ----------------
    { id: "GEOQ6", topic: T("Làm «đá» trong phòng thí nghiệm; nước đóng băng làm vỡ đá", "Making 'rocks' in the lab; freezing water splits rock"),
      stim: [TXT("Joseph và Meena làm thí nghiệm để xem đá mới có thể hình thành thế nào. Đá được chia thành ba loại: magma (igneous), biến chất (metamorphic) và trầm tích (sedimentary).",
          "Joseph and Meena did experiments to show how new rocks can form. Rocks are grouped into three types: igneous, metamorphic and sedimentary."),
        SVG(G6_ROCKS, "Khối rắn của Joseph (có sỏi lẫn bên trong) và khối rắn Meena đổ ra từ chén nung (đầy tinh thể).", "Joseph's solid (with pebbles inside) and the solid Meena tipped out of the crucible (full of crystals).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Joseph trộn cát, sỏi, nước và thạch cao rồi để hỗn hợp cứng lại. «Đá» của Joseph giống loại đá nào nhất?", "(a)(i) Joseph mixed sand, pebbles, water and plaster and left it to go hard. Which type of rock is Joseph's 'rock' most like?"),
        fields: [mc("", ROCK3, 2)],
        think: [T("Đá của Joseph làm từ những mẩu nhỏ (cát, sỏi) gắn lại với nhau, không hề bị nung chảy. Loại đá nào hình thành như thế?", "Joseph's rock is made of small bits (sand, pebbles) stuck together, never melted. Which rock type forms like that?")],
        links: [X(6, "6.3")],
        answer: A("Đá trầm tích (sedimentary).", "Sedimentary.",
          "Mở rộng 6.3: đá trầm tích hình thành khi cát, sỏi, bùn lắng thành lớp rồi bị nén, gắn chặt với nhau. Thạch cao đóng vai «chất keo» gắn cát và sỏi.",
          "Going further 6.3: sedimentary rock forms when sand, pebbles and mud settle in layers and are pressed and stuck together. The plaster plays the part of the 'glue' between the sand and pebbles.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Meena cho tinh thể vào chén nung, đun tới khi tinh thể nóng chảy, rồi để nguội thật chậm tới khi đông đặc. «Đá» của Meena giống loại đá nào nhất?", "(a)(ii) Meena heated crystals in a crucible until they melted, then let it cool very slowly until it went solid. Which type of rock is Meena's 'rock' most like?"),
        fields: [mc("", ROCK3, 0)],
        think: [T("Đá của Meena bắt đầu ở thể lỏng nóng chảy rồi nguội đi. Trong tự nhiên, đá lỏng nóng chảy tên là gì, và nó nguội thành loại đá nào?", "Meena's rock starts as a hot melted liquid and cools. In nature, what is melted rock called, and what rock type does it cool into?")],
        links: [X(6, "6.3"), L(6, "6.4", 7)],
        answer: A("Đá magma (igneous).", "Igneous.",
          "Mở rộng 6.3: đá magma hình thành khi đá nóng chảy (magma, dung nham) nguội đi và đông đặc thành tinh thể – nguội chậm cho tinh thể lớn, đúng như khối đá của Meena.",
          "Going further 6.3: igneous rock forms when melted rock (magma, lava) cools and solidifies into crystals – slow cooling gives big crystals, just like Meena's solid.") },
      { id: "b", marks: 2, stim: [TXT("Đá có thể bị phong hoá làm vỡ khi: 1. Nước vào các khe nứt trong đá. 2. Nước trong khe thành băng và nở ra. 3. Đá tách thành những mảnh nhỏ hơn.",
          "Rocks can be broken by weathering when: 1. Water gets into cracks in rocks. 2. The water in the cracks turns to ice and expands. 3. The rocks split into smaller pieces.")],
        ask: T("(b) Trong quá trình này còn phải xảy ra thêm hai điều nào nữa? Với mỗi dòng, chọn «đánh dấu» hay «để trống».", "(b) What else must happen during this weathering process? For each line, choose tick or leave blank (tick two)."),
        fields: [mc(T("Nhiệt độ giữ nguyên.", "The temperature stays the same."), TICK, 1), mc(T("Nhiệt độ xuống dưới điểm đông đặc.", "The temperature falls below freezing point."), TICK, 0),
          mc(T("Nhiệt độ luôn trên điểm đông đặc.", "The temperature stays above freezing point."), TICK, 1), mc(T("Sự nở ra ép các khe nứt khép lại.", "Expansion forces the cracks in the rock to close."), TICK, 1),
          mc(T("Sự nở ra ép các khe nứt mở rộng.", "Expansion forces the cracks in the rock to open."), TICK, 0), mc(T("Sự nở ra đẩy hết nước ra khỏi khe nứt.", "Expansion forces all of the water out of the cracks."), TICK, 1)],
        think: [T("Để nước thành băng, nhiệt độ phải thế nào so với điểm đông đặc?", "For water to turn to ice, how must the temperature compare with freezing point?"),
          T("Băng to hơn nước đã tạo ra nó. Băng đẩy vào thành khe – khe sẽ hẹp lại hay rộng ra?", "Ice takes more space than the water it came from. Pushing on the walls, does it make the crack narrower or wider?")],
        links: [X(6, "6.4"), L(2, "2.2", 3), L(2, "2.3", 5)],
        answer: A("Đánh dấu: «Nhiệt độ xuống dưới điểm đông đặc» và «Sự nở ra ép các khe nứt mở rộng». Để trống bốn dòng còn lại.", "Tick: 'The temperature falls below freezing point' and 'Expansion forces the cracks in the rock to open'. Leave the other four blank.",
          "Mở rộng 6.4: đóng băng – tan băng: khi nhiệt độ xuống dưới điểm đông đặc, nước thành băng và nở ra, ép khe nứt mở rộng. Bài 2.2, ý 4 và Bài 2.3, ý 6: nước chỉ đông đặc khi được làm lạnh đủ – nhiệt độ giữ nguyên hoặc luôn trên điểm đông đặc thì không có băng.",
          "Going further 6.4: freeze-thaw: when the temperature falls below freezing point, water turns to ice and expands, forcing the cracks open. Lesson 2.2, idea 4 and Lesson 2.3, idea 6: water only freezes when cooled enough – if the temperature stays the same or above freezing, no ice forms.") }
    ] }
  ] });
})();
