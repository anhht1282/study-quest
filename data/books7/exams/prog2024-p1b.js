// 📝 Cambridge Lower Secondary Progression Test 2024, Stage 7 Science, Paper 1 — questions 7–13 (24 marks).
// Keys, accept forms and scheme points follow the OFFICIAL mark scheme. Format: EXAM_GUIDE.md.
// Questions 1–6 live in prog2024-p1a.js.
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

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "prog2024"; });
  if (!ex) { ex = { id: "prog2024", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Progression Test 2024 — Khoa học lớp 7 (Cambridge)", "Progression Test 2024 — Stage 7 Science (Cambridge)");
  ex.note = T("Đề thật của Cambridge: 2 đề × 45 phút, mỗi đề 50 điểm. Paper 1 chấm theo đáp án chính thức (mark scheme); đáp án Paper 2 do chúng tôi soạn.", "Real Cambridge papers: 2 papers × 45 minutes, 50 marks each. Paper 1 follows the official mark scheme; the Paper 2 answers are written by us.");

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
  const arrow = function (x1, y1, x2, y2, w) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const s = w || 8;
    const w1 = [r1(x2 - s * Math.cos(a - 0.4)), r1(y2 - s * Math.sin(a - 0.4))], w2 = [r1(x2 - s * Math.cos(a + 0.4)), r1(y2 - s * Math.sin(a + 0.4))];
    return ln(x1, y1, x2, y2) + "<path d='M" + w1.join(",") + " L" + x2 + "," + y2 + " L" + w2.join(",") + " Z' fill='currentColor'/>";
  };
  const head = function (x, y, a, s) {   // arrow head at (x, y) pointing along angle a (radians)
    return "<path d='M" + r1(x - s * Math.cos(a - 0.4)) + "," + r1(y - s * Math.sin(a - 0.4)) + " L" + x + "," + y + " L" + r1(x - s * Math.cos(a + 0.4)) + "," + r1(y - s * Math.sin(a + 0.4)) + " Z' fill='currentColor'/>";
  };
  const dot = function (x, y, r) { return "<circle cx='" + r1(x) + "' cy='" + r1(y) + "' r='" + (r || 1.3) + "' fill='currentColor' stroke='none'/>"; };

  // Q7: a loudspeaker, bands of air particles (crowded bands and spread-out bands), and Yuri listening
  const Q7_SOUND = (function () {
    let s = SVG0(340, 200);
    s += "<rect x='34' y='86' width='16' height='32' rx='2'/>" + "<path d='M50,82 L70,64 L70,140 L50,122 Z'/>" + "<path d='M70,74 Q84,102 70,130' fill='currentColor' fill-opacity='0.35'/>";
    let seed = 7;
    const rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let k = 0; k < 1100; k++) {
      const rr = 30 + rnd() * 150;                      // distance from the cone
      const band = Math.cos((rr - 30) / 26 * 2 * Math.PI);    // crowded where band ≈ 1
      if (rnd() > (band > 0.45 ? 0.9 : 0.1)) continue;
      const a = (rnd() - 0.5) * 1.15;
      s += dot(74 + rr * Math.cos(a), 102 + rr * Math.sin(a), 1.1);
    }
    // Yuri: head and shoulders
    s += "<ellipse cx='292' cy='74' rx='24' ry='29'/>" + "<path d='M266,64 Q268,38 292,40 Q318,40 318,64' fill='currentColor' fill-opacity='0.35'/>";
    s += "<path d='M270,76 Q262,76 264,86 Q266,92 271,90'/>" + "<path d='M280,86 Q292,96 304,86' stroke-width='1.2'/>" + dot(283, 70, 1.8) + dot(301, 70, 1.8);
    s += "<path d='M246,160 Q248,116 280,108 L304,108 Q336,116 338,160'/>";
    s += ln(44, 40, 58, 72, " stroke-width='1'") + tx(16, 34, "loudspeaker", "start", 12) + tx(292, 186, "Yuri", "middle", 13);
    return s + "</svg>";
  })();

  // Q8: part of the water cycle — evaporation from water, water vapour rising, condensation in clouds, precipitation on a
  // mountain, water flowing down the slope (A) and into the ground (groundwater)
  const Q8_CYCLE = (function () {
    let s = SVG0(340, 250);
    // lake (left), mountain (right), ground
    s += "<path d='M10,206 Q60,196 120,206 L120,236 L10,236 Z' fill='currentColor' fill-opacity='0.2'/>";
    s += "<path d='M120,206 L170,196 L214,110 L232,128 L258,92 L300,170 L330,196' stroke-width='1.5'/>";
    s += "<path d='M214,110 L224,140 L232,128 M258,92 L266,118' stroke-width='0.9' stroke-opacity='0.6'/>";
    s += ln(120, 214, 330, 214, " stroke-width='0.8' stroke-dasharray='3 3'");
    // trees
    [[132, 196], [146, 192], [160, 190]].forEach(function (t) { s += "<path d='M" + t[0] + "," + t[1] + " l-6,0 l6,-16 l6,16 Z' fill='currentColor' fill-opacity='0.35'/>"; });
    // cloud at the top
    s += "<path d='M150,42 Q152,26 170,30 Q178,16 196,24 Q214,18 220,34 Q236,36 232,48 L154,48 Q140,48 150,42 Z' fill='currentColor' fill-opacity='0.12'/>";
    // rain drops on the mountain
    [[236, 62], [248, 70], [260, 60], [272, 70], [246, 84], [264, 82], [278, 88], [290, 76], [286, 104], [298, 92]].forEach(function (d) {
      s += "<path d='M" + d[0] + "," + d[1] + " q-3,6 0,8 q3,-2 0,-8 Z' stroke-width='0.9'/>";
    });
    // arrows of the cycle
    s += "<path d='M60,198 C40,170 36,140 46,110' stroke-width='2.2'/>" + head(46, 110, -1.35, 10);
    s += "<path d='M52,96 C70,66 100,50 140,42' stroke-width='2.2'/>" + head(140, 42, -0.2, 10);
    s += "<path d='M236,40 C256,40 268,46 276,54' stroke-width='2.2'/>" + head(276, 54, 0.75, 10);
    s += "<path d='M276,104 C266,132 250,150 238,164' stroke-width='2.2'/>" + head(238, 164, 2.3, 10);
    s += "<path d='M232,176 L196,222' stroke-width='2.2'/>" + head(196, 222, 2.24, 10);
    // labels as printed
    s += tx(14, 128, "evaporation", "start", 12) + tx(60, 82, "water vapour", "start", 12) + tx(192, 14, "condensation", "middle", 12);
    s += tx(336, 30, "precipitation", "end", 12) + tx(246, 158, "A", "start", 15, true) + tx(196, 244, "groundwater", "middle", 12);
    return s + "</svg>";
  })();

  // Q11: the circuit — battery of cells (two small hazard diamonds on it), a meter reading 1.20, one lamp
  const DIAMOND = function (x, y, r) { return "<path d='M" + x + "," + (y - r) + " L" + (x + r) + "," + y + " L" + x + "," + (y + r) + " L" + (x - r) + "," + y + " Z' stroke-width='1.6'/>"; };
  const Q11_CIRCUIT = (function () {
    let s = SVG0(356, 230);
    s += "<rect x='40' y='66' width='94' height='56' rx='3' fill='currentColor' fill-opacity='0.1'/>" + "<rect x='52' y='58' width='12' height='8'/><rect x='110' y='58' width='12' height='8'/>";
    s += tx(50, 88, "+", "start", 16, true) + tx(118, 86, "−", "start", 16, true) + DIAMOND(74, 104, 11) + DIAMOND(102, 104, 11);
    s += "<rect x='238' y='22' width='56' height='76' rx='5'/>" + "<rect x='245' y='29' width='42' height='20' rx='2'/>" + tx(266, 45, "1.20", "middle", 15) + "<circle cx='266' cy='72' r='14'/>" + ln(259, 79, 273, 65);
    // wires
    s += "<path d='M116,58 C130,30 200,30 248,92' stroke-width='1.3'/>" + "<path d='M284,92 C300,140 290,190 220,196' stroke-width='1.3'/>" + "<path d='M58,58 C20,60 14,150 60,170 C100,186 140,196 160,196' stroke-width='1.3'/>";
    // lamp on its holder
    s += "<rect x='160' y='190' width='60' height='12' rx='3'/>" + "<path d='M178,190 L178,182 L202,182 L202,190'/>" + "<path d='M182,182 C170,166 166,148 190,144 C214,148 210,166 198,182' fill='currentColor' fill-opacity='0.08'/>" +
      "<path d='M184,178 L188,160 L192,170 L196,160' stroke-width='1'/>";
    s += ln(86, 64, 96, 40, " stroke-width='1'") + tx(60, 34, "battery of cells", "start", 12);
    s += ln(294, 70, 312, 70, " stroke-width='1'") + tx(314, 74, "meter", "start", 12);
    s += ln(206, 154, 236, 142, " stroke-width='1'") + tx(240, 146, "lamp", "start", 12);
    return s + "</svg>";
  })();

  // Q11(a): hazard symbol A (two tubes pouring drops onto a bar and onto a hand) and B (a bare tree and a dead fish by water)
  const Q11_HAZARDS = (function () {
    let s = SVG0(340, 170);
    s += DIAMOND(90, 70, 58) + DIAMOND(250, 70, 58);
    // A
    s += "<path d='M58,48 L86,40 L88,46 L60,54 Z'/>" + "<path d='M122,48 L94,40 L92,46 L120,54 Z'/>";
    s += "<path d='M64,58 q-2,5 0,7 q2,-2 0,-7 Z M70,62 q-2,5 0,7 q2,-2 0,-7 Z M112,58 q-2,5 0,7 q2,-2 0,-7 Z M106,62 q-2,5 0,7 q2,-2 0,-7 Z' fill='currentColor' stroke-width='0.8'/>";
    s += "<rect x='56' y='84' width='26' height='6' fill='currentColor'/>";
    s += "<path d='M98,86 Q96,94 104,96 L118,96 Q122,96 122,92 L122,86 Z' fill='currentColor' fill-opacity='0.15' stroke-width='1.2'/>" + "<path d='M122,87 L131,85 M122,90 L132,90 M122,93 L130,95 M100,87 L96,80' stroke-width='1.6'/>" + "<path d='M104,82 q2,-3 0,-6 M112,82 q2,-3 0,-6 M64,80 q2,-3 0,-6 M74,80 q2,-3 0,-6' stroke-width='0.9'/>";
    // B
    s += ln(212, 92, 290, 92) + ln(236, 92, 236, 48, " stroke-width='3'") + ln(236, 60, 222, 46, " stroke-width='2'") + ln(236, 56, 250, 42, " stroke-width='2'") + ln(236, 70, 226, 62, " stroke-width='1.6'");
    s += "<path d='M254,98 Q272,88 290,98 Q272,106 254,98 Z' fill='currentColor' fill-opacity='0.6'/>" + "<path d='M290,98 L298,92 L298,104 Z' fill='currentColor' fill-opacity='0.6'/>";
    s += tx(90, 152, "hazard symbol <tspan font-weight='bold'>A</tspan>", "middle", 13) + tx(250, 152, "hazard symbol <tspan font-weight='bold'>B</tspan>", "middle", 13);
    return s + "</svg>";
  })();

  const DESCR = [T("quá trình hơi nước biến thành nước lỏng", "the process of water vapour changing into liquid water"),
    T("quá trình nước lỏng biến thành hơi nước", "the process of liquid water changing into water vapour"),
    T("quá trình nước rơi xuống từ mây", "the process by which water falls from clouds")];

  ex.parts.push({ id: "p1b", order: 2, title: T("Paper 1 — câu 7–13", "Paper 1 — questions 7–13"), questions: [
    // ---------------- Q7 ----------------
    { id: "1Q7", topic: T("Yuri nghe tiếng loa: sóng âm truyền trong không khí", "Yuri hears a loudspeaker: sound travelling through air"),
      stim: [TXT("Yuri vẽ sơ đồ cho thấy cậu nghe được âm thanh từ một chiếc loa như thế nào. Các chấm trong hình là các hạt không khí.",
        "Yuri draws a diagram to show how he hears the sound made by a loudspeaker. The dots in the diagram represent air particles."),
        SVG(Q7_SOUND, "Hình trên đề (vẽ lại): loa, các dải hạt không khí lúc dày lúc thưa, và Yuri.", "The paper's picture (redrawn): the loudspeaker, bands of air particles — crowded, then spread out — and Yuri.")], items: [
      { id: "a", marks: 2, ask: T("(a) Mô tả điều xảy ra với các hạt không khí khi loa phát ra âm thanh.", "(a) Describe what happens to the air particles when the loudspeaker makes a sound."),
        think: [T("Màng loa rung tới lui. Các hạt không khí ngay cạnh nó sẽ làm gì?", "The loudspeaker cone moves backwards and forwards. What do the air particles right next to it do?"),
          T("Một hạt bị đẩy sẽ chạm vào hạt bên cạnh. Nhìn hình: vì sao có chỗ các chấm dày đặc, có chỗ thưa?", "A pushed particle bumps into the next one. Look at the picture: why are the dots crowded in some places and spread out in others?"),
          T("Hai điểm: hai ý khác nhau về chuyển động của các hạt (chúng làm gì, va vào nhau ra sao, gần lại/xa ra theo hướng nào).", "Two marks: two different ideas about how the particles move (what they do, how they hit each other, how they get closer or further apart, and in which direction).")],
        links: [L(6, "6.1", 3), L(6, "6.1", 5), X(6, "6.1"), L(6, "6.1", 0)],
        answer: A("Các hạt không khí dao động (rung) tới lui; chúng va vào các hạt bên cạnh và truyền dao động đi; chúng lúc dồn lại gần nhau (nén), lúc giãn ra xa (giãn); chúng dao động theo cùng phương truyền của sóng âm. (Hai ý bất kì, mỗi ý 1 điểm.)",
          "The air particles vibrate (backwards and forwards); they collide with the particles next to them, passing the vibration on; they move closer together and then further apart (compressions and rarefactions); they move in the same direction as the sound wave travels. (Any two, one mark each.)",
          "Bài 6.1, ý 4: trong sóng âm các hạt không khí dao động tới lui cùng nhịp với vật phát âm; ý 6: dao động của hạt được truyền sang các vật khác. Mở rộng 6.1: chỗ các hạt dồn sát nhau là chỗ nén, chỗ giãn xa là chỗ giãn — sóng âm là chuỗi chỗ nén và chỗ giãn, đúng như các dải chấm dày/thưa trong hình.",
          "Lesson 6.1, idea 4: in a sound wave the air particles vibrate backwards and forwards in time with the vibrating object; idea 6: the vibration of particles is passed on. Going further 6.1: where particles are squashed together is a compression and where they are spread apart is a rarefaction — a sound wave is a series of these, just like the crowded and sparse bands of dots in the picture."),
        scheme: [P("các hạt dao động (rung tới lui)", "the particles vibrate (backwards and forwards)", ["vibrate", "vibration", "backwards and forwards", "dao động", "rung"]),
          P("các hạt va chạm nhau (truyền dao động cho hạt bên cạnh)", "the particles collide (pass the vibration to the next ones)", ["collide", "collision", "bump", "hit", "va chạm", "va vào", "đụng"]),
          P("các hạt dồn lại gần nhau rồi giãn ra (chỗ nén, chỗ giãn)", "the particles move closer together / further apart (compression, rarefaction)", ["closer", "further apart", "compression", "rarefaction", "gần nhau", "xa nhau", "nén", "giãn"]),
          P("các hạt dao động theo cùng phương truyền của sóng âm", "the particles move in the same direction as the sound wave", ["same direction", "direction", "cùng phương", "cùng hướng", "phương truyền"])] },
      { id: "b", marks: 1, ask: T("(b) Giải thích vì sao âm thanh KHÔNG truyền được trong chân không.", "(b) Explain why sound does NOT travel through a vacuum."),
        think: [T("Theo phần (a), âm thanh truyền đi nhờ cái gì?", "From part (a), what passes the sound along?"),
          T("Chân không là gì (bài 2.1)? Trong đó còn gì để dao động không?", "What is a vacuum (lesson 2.1)? Is there anything left in it to vibrate?")],
        links: [L(6, "6.1", 9), L(6, "6.1", 7), L(2, "2.1", 10)],
        answer: A("Vì trong chân không không có hạt nào (không có không khí) để dao động và truyền dao động đi.", "Because a vacuum has no particles (no air) to vibrate and pass the vibration on.",
          "Bài 6.1, ý 10: âm thanh không truyền được trong chân không vì không có hạt nào để dao động; ý 8: âm truyền qua mọi thứ có hạt. Bài 2.1, ý 11: chân không là khoảng không không có hạt nào.",
          "Lesson 6.1, idea 10: sound cannot travel in a vacuum because there are no particles to vibrate; idea 8: sound travels through anything that has particles. Lesson 2.1, idea 11: a vacuum is a space with no particles."),
        scheme: [P("không có hạt / không có không khí (để dao động)", "no particles / no air (to vibrate)", ["no particles", "no air", "no molecules", "nothing to vibrate", "không có hạt", "không có không khí", "không có gì"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "1Q8", topic: T("Một phần của vòng tuần hoàn của nước", "Part of the water cycle"),
      stim: [SVG(Q8_CYCLE, "Hình trên đề (vẽ lại): bay hơi, hơi nước, ngưng tụ, giáng thuỷ, quá trình A chảy xuống sườn núi, và nước ngầm.",
        "The paper's diagram (redrawn): evaporation, water vapour, condensation, precipitation, process A down the mountain side, and groundwater.")], items: [
      { id: "a", marks: 2, ask: T("(a) Gọi tên và mô tả quá trình A.", "(a) Identify and describe process A."),
        think: [T("Mưa đã rơi xuống sườn núi. Mũi tên A cho thấy nước đi đâu tiếp — thấm xuống hay chảy trên mặt đất?", "The rain has fallen on the mountain. Arrow A shows where the water goes next — does it soak in, or flow over the ground?"),
          T("Bài 2.4, ý 9 có một thuật ngữ cho nước chảy thẳng trên mặt đất vào sông, hồ.", "Lesson 2.4, idea 9 has a term for water flowing straight across the ground into rivers and lakes."),
          T("Hai điểm: một cho tên quá trình, một cho lời mô tả nước di chuyển thế nào.", "Two marks: one for the name, one for describing how the water moves.")],
        links: [L(2, "2.4", 8), L(2, "2.4", 5), L(2, "2.4", 6), X(2, "2.4")],
        answer: A("Quá trình A: dòng chảy mặt (surface run-off). Mô tả: nước (mưa) chảy trên bề mặt đất xuống dưới, vào sông, hồ hoặc thấm vào nước ngầm.",
          "Process A: (water) run-off. Description: water moving over the surface of the land (downhill, into rivers or into the groundwater).",
          "Bài 2.4, ý 9: nước chảy thẳng trên mặt đất vào sông, hồ, đại dương gọi là dòng chảy mặt (surface run-off); ý 6–7: giáng thuỷ gom vào sông hồ, một phần thấm xuống thành nước ngầm. Trong hình, A là mũi tên đi từ chỗ mưa rơi, dọc sườn núi xuống phía nước ngầm. Đáp án chấp nhận «nước trong sông, suối».",
          "Lesson 2.4, idea 9: water flowing directly across the ground into rivers, lakes and oceans is surface run-off; ideas 6–7: precipitation collects in rivers and some soaks in as groundwater. In the diagram, A runs from where the rain falls, down the mountain side towards the groundwater. The scheme also accepts 'water in rivers'."),
        scheme: [P("tên: dòng chảy mặt (run-off)", "name: (water) run-off", ["run-off", "runoff", "run off", "surface run", "dòng chảy mặt", "chảy tràn"]),
          P("mô tả: nước di chuyển trên bề mặt đất (xuống sông / vào nước ngầm)", "description: water moving over the surface of the land (into rivers / groundwater)",
            ["surface", "over the land", "across the ground", "downhill", "river", "bề mặt", "mặt đất", "chảy xuống", "sông", "suối"])] },
      { id: "b", marks: 2, ask: T("(b) Nối mỗi quá trình với mô tả đúng của nó.", "(b) Match each process to its correct description."),
        fields: [mc("precipitation", DESCR, 2), mc("condensation", DESCR, 0), mc("evaporation", DESCR, 1)],
        think: [T("Với mỗi quá trình, hỏi: nước bắt đầu ở thể nào và kết thúc ở thể nào? Hay nó chỉ đổi chỗ?", "For each process ask: which state does the water start in and end in? Or does it only change place?"),
          T("Hơi nước gặp lạnh → ? Nước được Mặt Trời làm ấm → ? Giọt nước trong mây quá nặng → ?", "Water vapour meets something cold → ? The Sun warms water → ? Cloud droplets get too heavy → ?")],
        links: [L(2, "2.4", 2), L(2, "2.4", 3), L(2, "2.4", 4), L(2, "2.2", 3)],
        answer: A("precipitation → quá trình nước rơi xuống từ mây; condensation → hơi nước biến thành nước lỏng; evaporation → nước lỏng biến thành hơi nước. (Đúng cả ba = 2 điểm; 1–2 = 1 điểm.)",
          "precipitation → the process by which water falls from clouds; condensation → water vapour changing into liquid water; evaporation → liquid water changing into water vapour. (All three = 2 marks; one or two = 1 mark.)",
          "Bài 2.4, ý 3: năng lượng Mặt Trời làm nước lỏng thành hơi nước (bay hơi); ý 4: hơi nước bốc lên, lạnh đi và ngưng tụ thành giọt nhỏ tạo mây; ý 5: giọt nước quá nặng thì rơi xuống thành mưa, tuyết, mưa đá — giáng thuỷ. Bài 2.2, ý 4: hơi nước gặp vật lạnh thì ngưng tụ.",
          "Lesson 2.4, idea 3: energy from the Sun turns liquid water into water vapour (evaporation); idea 4: water vapour rises, cools and condenses into droplets that form clouds; idea 5: droplets that are too heavy fall as rain, snow or hail — precipitation. Lesson 2.2, idea 4: water vapour touching something cold condenses.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "1Q9", topic: T("Lớp 7 tìm hiểu sự lớn lên của cây", "Class 7 investigate plant growth"),
      stim: [TXT("Lớp 7 tìm hiểu sự lớn lên của cây.", "Class 7 investigate growth in plants.")], items: [
      { id: "a", marks: 1, ask: T("(a) Cả lớp dùng các nguồn thông tin thứ cấp (secondary information sources). Nguồn thông tin thứ cấp là gì?", "(a) The class use secondary information sources. What is a secondary information source?"),
        think: [T("Ai là người đã làm thí nghiệm và thu thập thông tin đó: chính lớp em, hay người khác?", "Who did the experiment and collected that information: your own class, or somebody else?"),
          T("Nghĩ tới sách, trang web, bài báo — chúng khác gì với số liệu em tự đo?", "Think of books, websites and articles — how are they different from data you measure yourself?")],
        links: [X(1, "1.4"), L(1, "1.4", 9)],
        answer: A("Là thông tin do những người KHÔNG làm thí nghiệm của mình thu thập (người khác): sách, trang web, bài báo, kết quả của nhà khoa học khác.",
          "It is information from people who did not do the experiment (other people's work): books, websites, articles, other scientists' results.",
          "Mở rộng 1.4: nguồn thứ cấp là thông tin do người khác thu thập, không phải từ thí nghiệm của chính em; số liệu tự đo là nguồn sơ cấp. Bài 1.4, ý 10: kiến thức khoa học phát triển dần — mỗi phát hiện gợi ra câu hỏi mới cho các nhà khoa học khác, và họ dùng kết quả của người đi trước.",
          "Going further 1.4: a secondary source is information collected by other people, not from your own experiment; data you measure yourself is a primary source. Lesson 1.4, idea 10: scientific knowledge develops gradually — each discovery raises new questions for other scientists, who use earlier results."),
        scheme: [P("thông tin từ những người không làm thí nghiệm (người khác thu thập)", "information from people who did not do the experiment (collected by others)",
          ["other people", "someone else", "not do the experiment", "did not do", "books", "internet", "website", "người khác", "không làm thí nghiệm", "sách", "trang web", "mạng"])] },
      { id: "b1", marks: 1, stim: [TXT("Thí nghiệm đầu tiên — cô giáo: cho đất vào một chậu cây; gieo 5 hạt của một loài cây vào đất; tưới nước cho đất; để hạt nảy mầm thành cây con trong 10 ngày. Cô lặp lại thêm bốn lần với bốn loài cây khác (tất cả 5 loài). Mia và Jamila đo sự lớn lên theo hai cách khác nhau. Mia cân khối lượng của mỗi chậu cùng đất, trước và sau 10 ngày. Jamila đo chiều cao các cây con sau 10 ngày rồi tính chiều cao trung bình.",
        "In the first experiment the teacher: fills a plant pot with soil; puts 5 seeds of a plant species into the soil; waters the soil; leaves the seeds for 10 days to grow into seedlings. The teacher repeats the experiment four more times using different plant species (five species in all). Mia and Jamila each choose a different way to measure the growth. Mia finds the mass of each plant pot and soil before and after the 10 days. Jamila measures the height of the seedlings after 10 days and calculates the average height.")],
        ask: T("(b)(i) Giải thích vì sao cách đo sự lớn lên của Mia KHÔNG cho kết quả chính xác.", "(b)(i) Explain why Mia's method of measuring the growth does NOT give accurate results."),
        think: [T("Ngoài cây con, trong chậu còn có gì có thể thay đổi khối lượng trong 10 ngày?", "Apart from the seedlings, what else in the pot could change its mass in 10 days?"),
          T("Đất được tưới nước. Nước ấy có ở yên trong đất suốt 10 ngày không (bay hơi, rễ hút…)?", "The soil was watered. Does that water stay in the soil for all 10 days (evaporation, roots taking it up…)?")],
        links: [L(3, "3.1", 10), L(2, "2.4", 2), L(1, "1.3", 9)],
        answer: A("Khối lượng có thể thay đổi do lượng nước trong đất (nước bay hơi hoặc được tưới thêm), không chỉ do cây lớn lên — nên số đo không phản ánh đúng sự lớn lên của cây.",
          "The mass may vary because of the amount of water in the soil (water evaporates or is added), not only because the seedlings grow — so it does not measure the true growth.",
          "Bài 3.1, ý 11 (chi tiết): chính xác nghĩa là gần với giá trị thật. Bài 2.4, ý 3: nước trên bề mặt bay hơi khi được làm ấm; bài 1.3, ý 10: rễ hút nước từ đất. Vậy khối lượng chậu + đất thay đổi vì nước, không chỉ vì cây lớn. Đáp án chấp nhận mọi giải thích hợp lí khác (ví dụ: cây con quá nhẹ so với chậu và đất).",
          "Lesson 3.1, idea 11 (detail): accurate means close to the true value. Lesson 2.4, idea 3: water evaporates when it is warmed; lesson 1.3, idea 10: roots take water from the soil. So the mass of pot + soil changes because of water, not only because of growth. The scheme accepts any other valid explanation (for example: the seedlings are far too light compared with the pot and soil)."),
        scheme: [P("khối lượng thay đổi do lượng nước trong đất (bay hơi / tưới) — hoặc giải thích hợp lí khác", "the mass may vary due to the amount of water in the soil (evaporation / watering) — or any valid explanation",
          ["water", "evaporat", "moisture", "dry", "nước", "bay hơi", "khô", "ẩm"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Giải thích vì sao kết quả của Jamila đáng tin cậy.", "(b)(ii) Explain why Jamila's results are reliable."),
        think: [T("Mỗi chậu có bao nhiêu cây con? Jamila đo một cây hay tất cả?", "How many seedlings are in each pot? Does Jamila measure one of them or all of them?"),
          T("Có nhiều số đo rồi tính trung bình thì một cây lớn khác thường ảnh hưởng tới kết quả nhiều hay ít?", "With many measurements and an average, does one unusual seedling change the result a lot or a little?")],
        links: [X(3, "3.3"), L(8, "8.3", 9), X(8, "8.3")],
        answer: A("Vì mỗi chậu cô ấy có năm số đo chiều cao khác nhau (5 cây con) và tính giá trị trung bình.",
          "Because she has five different height measurements per pot (5 seedlings) and calculates an average.",
          "Mở rộng 3.3: lặp lại vài lần và lấy giá trị trung bình. Bài 8.3, ý 10: làm lặp lại cho ba kết quả rồi tính trung bình. Jamila có 5 số đo mỗi chậu và tính trung bình nên một cây khác thường không làm sai kết quả. Đáp án chấp nhận «cô ấy tính trung bình».",
          "Going further 3.3: repeat a few times and take the mean. Lesson 8.3, idea 10: repeating gives several results and a mean. Jamila has 5 measurements per pot and averages them, so one unusual seedling does not spoil the result. The scheme also accepts 'she calculates an average'."),
        scheme: [P("có năm số đo chiều cao mỗi chậu / tính trung bình", "five different height measurements per pot / she calculates an average",
          ["five", "5 seedlings", "several", "many measurements", "average", "mean", "năm", "nhiều", "trung bình"])] },
      { id: "b3", marks: 2, ask: T("(b)(iii) Mô tả và giải thích MỘT biện pháp an toàn cô giáo thực hiện trong thí nghiệm này.", "(b)(iii) Describe and explain ONE safety precaution the teacher takes in this investigation."),
        think: [T("Cô giáo cầm nắm những gì? Đất có thể chứa những sinh vật rất nhỏ nào gây bệnh?", "What does the teacher handle? What tiny living things that cause disease might be in soil?"),
          T("Hai điểm: một cho việc làm (biện pháp), một cho lí do (nó bảo vệ khỏi điều gì).", "Two marks: one for the action (the precaution), one for the reason (what it protects against).")],
        links: [X(7, "7.1"), L(4, "4.3", 10)],
        answer: A("Biện pháp: rửa tay sau khi làm hoặc đeo găng tay. Giải thích: để phòng vi khuẩn (trong đất) — chấp nhận: phòng chất có hại trong đất, hoặc dị ứng với hạt giống.",
          "Precaution: washes hands afterwards or wears gloves. Explanation: to protect against (soil) bacteria — accept: against harmful substances in the soil, or seed allergies.",
          "Mở rộng 7.1: vi sinh vật gây bệnh lây qua tay và đồ vật; rửa tay, đeo găng giúp phòng bệnh. Bài 4.3, ý 11 (chi tiết an toàn): cầm nắm sinh vật sống xong phải rửa tay cẩn thận. Đất chứa rất nhiều vi khuẩn nên sau khi cho đất vào chậu cần rửa tay hoặc đeo găng.",
          "Going further 7.1: disease-causing microorganisms spread by hands and objects; washing hands and wearing gloves prevents this. Lesson 4.3, idea 11 (safety detail): wash your hands carefully after handling living things. Soil contains many bacteria, so after filling the pot the teacher washes hands or wears gloves."),
        scheme: [P("biện pháp: rửa tay sau đó / đeo găng tay", "precaution: washes hands afterwards / wears gloves", ["wash", "glove", "rửa tay", "găng"]),
          P("giải thích: phòng vi khuẩn trong đất (hoặc chất có hại trong đất / dị ứng hạt giống)", "explanation: protects against (soil) bacteria (or harmful substances in soil / seed allergies)",
            ["bacteria", "germ", "microorganism", "harmful", "allerg", "vi khuẩn", "vi sinh vật", "có hại", "dị ứng"])] }
    ] },
    // ---------------- Q10 ----------------
    { id: "1Q10", topic: T("Đo pH của sữa, giấm và nước tẩy", "Finding the pH of milk, vinegar and bleach"),
      stim: [TXT("Mike khảo sát ba chất lỏng: sữa, giấm và nước tẩy (bleach). Cậu muốn biết pH của từng chất.", "Mike investigates three liquids: milk, vinegar and bleach. He wants to know the pH of each one.")], items: [
      { id: "a", marks: 3, ask: T("Viết cách Mike làm thí nghiệm này, gồm: tên hoá chất cậu dùng; các bước làm; cách cậu rút ra kết luận từ kết quả.",
        "Write how Mike does this investigation. Include: the names of any chemicals he uses; the method; how he is able to make a conclusion from his results."),
        think: [T("Chất chỉ thị nào cho biết một chất axit hay kiềm MẠNH TỚI MỨC NÀO, chứ không chỉ axit hay kiềm? (Quỳ tím chỉ cho biết axit/kiềm, nên không được chấm.)", "Which indicator tells HOW acidic or alkaline something is, not just acid or alkali? (Litmus only tells acid or alkali, so it is not credited.)"),
          T("Thêm chất chỉ thị vào từng mẫu rồi nhìn gì?", "After adding the indicator to each sample, what do you look at?"),
          T("Làm sao đổi một màu thành một con số pH?", "How do you turn a colour into a pH number?")],
        links: [L(5, "5.6", 6), L(5, "5.6", 7), L(5, "5.6", 8), L(5, "5.6", 9), X(5, "5.6")],
        answer: A("Cho chất chỉ thị vạn năng (universal indicator) — hoặc giấy pH — vào từng mẫu (sữa, giấm, nước tẩy). Quan sát và ghi lại màu của chất chỉ thị trong mỗi mẫu. So màu với bảng màu pH để đọc ra pH (ví dụ đỏ ≈ pH 1–3 là axit). Không dùng quỳ tím.",
          "Add universal indicator (or use pH paper) to each sample (milk, vinegar, bleach). Observe and record the colour of the indicator in each. Match the colour with a pH colour chart to find the pH (e.g. red ≈ pH 1–3, acidic). Litmus is not accepted.",
          "Bài 5.6, ý 7: chất chỉ thị vạn năng cho biết một chất axit hay kiềm tới mức nào; ý 8: độ mạnh đo trên thang pH từ 0 đến 14; ý 9–10: thực hành đo pH bằng chất chỉ thị vạn năng và bảng màu pH. Mở rộng 5.6: pH dưới 7 là axit, bằng 7 là trung tính, trên 7 là kiềm. Mỗi bước là một điểm: dùng chất chỉ thị vạn năng — quan sát màu — so với bảng màu.",
          "Lesson 5.6, idea 7: universal indicator shows how acidic or alkaline a substance is; idea 8: strength is measured on the pH scale from 0 to 14; ideas 9–10: measure pH with universal indicator and a pH chart. Going further 5.6: below 7 acidic, 7 neutral, above 7 alkaline. One mark each: universal indicator — observe the colour — match with the colour chart."),
        scheme: [P("thêm chất chỉ thị vạn năng (hoặc giấy pH) vào từng mẫu — không phải quỳ tím", "add universal indicator (or pH paper) to each sample — not litmus",
            ["universal indicator", "pH paper", "indicator paper", "chất chỉ thị vạn năng", "chỉ thị vạn năng", "giấy pH"]),
          P("quan sát / ghi lại màu của chất chỉ thị", "observe / record the colour of the indicator", ["colour", "color", "observe", "record", "màu", "quan sát", "ghi"]),
          P("so màu với bảng màu pH (hoặc nêu màu ứng với khoảng pH, ví dụ đỏ = pH 1–3)", "match the colour with a pH colour chart (or a colour linked to a pH range, e.g. red = pH 1–3)",
            ["chart", "match", "compare", "colour chart", "bảng màu", "so sánh", "so màu", "đối chiếu"])] }
    ] },
    // ---------------- Q11 ----------------
    { id: "1Q11", topic: T("Số bóng đèn trong mạch và dòng điện", "How the number of lamps affects the current"),
      stim: [TXT("Lily tìm hiểu số bóng đèn trong mạch điện ảnh hưởng thế nào tới dòng điện. Cô dùng mạch điện dưới đây.", "Lily investigates how the number of lamps in an electrical circuit affects the current. She uses this electrical circuit."),
        SVG(Q11_CIRCUIT, "Hình trên đề (vẽ lại): bộ pin có hai kí hiệu cảnh báo nhỏ, một đồng hồ đo chỉ 1.20 và một bóng đèn.", "The paper's picture (redrawn): a battery of cells with two small hazard symbols, a meter reading 1.20 and one lamp.")], items: [
      { id: "a", marks: 2, stim: [SVG(Q11_HAZARDS, "Hai kí hiệu cảnh báo trên bộ pin, vẽ phóng to. A: hai ống nghiệm nhỏ giọt lên một thanh vật liệu và lên bàn tay. B: một cái cây trơ trụi và một con cá chết bên mép nước.",
        "The two hazard symbols on the battery, enlarged. A: two test tubes dripping onto a bar of material and onto a hand. B: a bare tree and a dead fish at the water's edge.")],
        ask: T("(a) Viết ý nghĩa của từng kí hiệu cảnh báo A và B.", "(a) Write down the meaning of each hazard symbol, A and B."),
        think: [T("Kí hiệu A: chất nhỏ giọt làm hỏng cả vật liệu lẫn da tay. Bài 5.5, ý 2 có một từ cho chất «hoà tan» được da.", "Symbol A: the liquid that drips damages both the material and the skin. Lesson 5.5, idea 2 has a word for substances that dissolve skin."),
          T("Kí hiệu B: cây chết, cá chết — chất này gây hại cho ai/cho cái gì?", "Symbol B: a dead tree and a dead fish — what does this substance harm?"),
          T("Viết đầy đủ: chỉ ghi «nguy hiểm» thì không được điểm.", "Be specific: just 'dangerous' scores nothing.")],
        links: [L(5, "5.5", 7), L(5, "5.5", 8), L(5, "5.5", 1)],
        answer: A("A: ăn mòn (corrosive). B: nguy hại cho môi trường (hazardous to the environment). Mỗi ý 1 điểm; chỉ viết «nguy hiểm» không được chấm.",
          "A: corrosive. B: hazardous to the environment. One mark each; just 'dangerous' is ignored.",
          "Bài 5.5, ý 8–9: các kí hiệu cảnh báo gồm ăn mòn, độc, nguy hại cho môi trường…; ý 2: chất ăn mòn hoà tan da và gây bỏng hoá học — đúng như hình giọt chất lỏng làm hỏng thanh vật liệu và bàn tay. Cây chết và cá chết cho thấy chất gây hại cho môi trường. (Pin, ắc quy chứa axit ăn mòn và kim loại độc với môi trường.)",
          "Lesson 5.5, ideas 8–9: hazard symbols include corrosive, toxic, hazardous to the environment…; idea 2: corrosive substances dissolve skin and cause chemical burns — just like the drops damaging the bar and the hand. A dead tree and dead fish show harm to the environment. (Batteries contain corrosive acid and metals that harm the environment.)"),
        scheme: [P("A: ăn mòn (corrosive)", "A: corrosive", ["corrosive", "corrode", "ăn mòn"]),
          P("B: nguy hại cho môi trường (không chấm «nguy hiểm» chung chung)", "B: hazardous to the environment (not just 'dangerous')", ["environment", "môi trường", "sinh vật", "nature"])] },
      { id: "b", marks: 1, ask: T("(b) Đồng hồ trong mạch dùng để đo dòng điện. Viết tên của loại đồng hồ này.", "(b) The meter is used to measure current. Write down the name of this meter."),
        fields: [txt("", "ammeter", ["ammeters", "an ammeter", "ampe kế", "ampe ke", "cái ampe kế"])],
        think: [T("Dòng điện được đo bằng đơn vị gì (kí hiệu A)? Tên đồng hồ được ghép từ tên đơn vị đó.", "In what unit is current measured (symbol A)? The meter's name is built from that unit."),
          T("Chỉ viết tên đơn vị (amp) thì không được điểm — cần tên của cả đồng hồ.", "Writing only the unit (amp) scores nothing — you need the name of the meter.")],
        links: [L(9, "9.3", 1), L(9, "9.3", 5), L(9, "9.3", 2)],
        answer: A("Ammeter (ampe kế).", "An ammeter.",
          "Bài 9.3, ý 2: dòng điện được đo bằng ampe kế, đơn vị là ampe (amp), kí hiệu A; ý 6: ampe kế luôn được mắc nối tiếp. Đáp án chính thức không chấm «amp», «ampere» hay «A» (đó là đơn vị, không phải tên đồng hồ).",
          "Lesson 9.3, idea 2: current is measured with an ammeter in amps, symbol A; idea 6: ammeters are always connected in series. The official scheme does not credit 'amp', 'ampere' or 'A' (that is the unit, not the meter).") },
      { id: "c1", marks: 1, stim: [TXT("Lily tăng số bóng đèn trong mạch và ghi dòng điện. Cô làm lặp lại ba lần với mỗi số bóng đèn và tính dòng điện trung bình.",
        "Lily increases the number of lamps in the circuit and records the current. She repeats the experiment three times and calculates the average current."),
        { type: "table", caption: T("Kết quả của Lily (ô trung bình cho 5 bóng đèn để trống trên đề)", "Lily's results (the average for 5 lamps is left blank on the paper)"),
          head: [T("số bóng đèn", "number of lamps"), T("dòng điện (A)", "current in A"), T("dòng điện (A)", "current in A"), T("dòng điện (A)", "current in A"), T("dòng điện trung bình (A)", "average current in A")],
          rows: [["1", "1.22", "1.20", "1.18", "1.20"], ["2", "0.60", "0.61", "0.59", "0.60"], ["3", "0.42", "0.38", "1.30", "0.40"], ["4", "0.30", "0.30", "0.30", "0.30"], ["5", "0.25", "0.27", "0.20", "…"]], rowHead: true }],
        ask: T("(c)(i) Viết số đo dòng điện bất thường (anomalous).", "(c)(i) Write down the anomalous current reading."),
        fields: [num("current", 1.3, 0.001, "A")],
        think: [T("Đọc từng hàng: ba lần đo của cùng một số bóng đèn phải gần bằng nhau. Hàng nào có một số khác hẳn hai số kia?", "Read each row: the three readings for the same number of lamps should be close. Which row has one value far from the other two?"),
          T("Nhìn cột trung bình của hàng đó: Lily đã bỏ số nào ra khi tính trung bình?", "Look at that row's average: which value did Lily leave out when she worked it out?")],
        links: [X(3, "3.3"), X(8, "8.3")],
        answer: A("1.30 A (= 1.3 A) — ở hàng 3 bóng đèn, khác hẳn 0.42 và 0.38.", "1.30 A (= 1.3 A) — in the row for 3 lamps, far from 0.42 and 0.38.",
          "Mở rộng 3.3: một kết quả không theo quy luật chung là kết quả bất thường. Mở rộng 8.3: kết quả bất thường nên được kiểm tra, làm lại và loại khỏi giá trị trung bình. Hàng 3 bóng đèn có 0.42 và 0.38 nhưng lần ba là 1.30 — lớn gấp ba; trung bình 0.40 cho thấy Lily đã bỏ số này.",
          "Going further 3.3: a result that does not follow the pattern is anomalous. Going further 8.3: an anomalous result should be checked, repeated and left out of the mean. The 3-lamp row has 0.42 and 0.38 but the third reading is 1.30 — about three times bigger; the average 0.40 shows Lily left it out.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Tính dòng điện trung bình khi có 5 bóng đèn.", "(c)(ii) Calculate the average current for 5 lamps."),
        fields: [num("average current", 0.24, 0.005, "A")],
        think: [T("Hàng 5 bóng đèn có số nào bất thường không? Nếu không, dùng cả ba số.", "Is any value in the 5-lamp row anomalous? If not, use all three."),
          T("Trung bình = tổng các số đo ÷ số lần đo.", "Average = sum of the readings ÷ number of readings.")],
        links: [X(3, "3.3"), L(8, "8.3", 9)],
        answer: A("(0.25 + 0.27 + 0.20) ÷ 3 = 0.72 ÷ 3 = 0.24 A.", "(0.25 + 0.27 + 0.20) ÷ 3 = 0.72 ÷ 3 = 0.24 A.",
          "Mở rộng 3.3: lặp lại vài lần rồi lấy giá trị trung bình. Bài 8.3, ý 10: ba kết quả cho mỗi lần thử và một giá trị trung bình. Ba số đo 0.25, 0.27, 0.20 đều gần nhau (không có số bất thường), nên cộng cả ba rồi chia 3.",
          "Going further 3.3: repeat a few times and take the mean. Lesson 8.3, idea 10: three results for each test and a mean. The three readings 0.25, 0.27 and 0.20 are close (none is anomalous), so add all three and divide by 3.") },
      { id: "c3", marks: 1, ask: T("(c)(iii) Hoàn thành câu: «Khi số bóng đèn tăng gấp đôi thì dòng điện …»", "(c)(iii) Complete the sentence: 'As the number of lamps is doubled the current …'"),
        think: [T("So sánh hai hàng: 1 bóng → 2 bóng, rồi 2 bóng → 4 bóng. Dòng điện trung bình thay đổi theo tỉ lệ nào?", "Compare two rows: 1 lamp → 2 lamps, then 2 lamps → 4 lamps. By what fraction does the average current change?"),
          T("Không chỉ nói «giảm» — hãy nói giảm bao nhiêu phần.", "Do not only say 'goes down' — say by how much.")],
        links: [L(9, "9.5", 8), L(9, "9.5", 9), X(9, "9.5")],
        answer: A("…giảm đi một nửa (halves): 1 bóng 1.20 A → 2 bóng 0.60 A; 2 bóng 0.60 A → 4 bóng 0.30 A.", "…halves: 1 lamp 1.20 A → 2 lamps 0.60 A; 2 lamps 0.60 A → 4 lamps 0.30 A.",
          "Bài 9.5, ý 9: thêm một bóng đèn làm electron chạy chậm lại trên cả mạch: dòng điện giảm một nửa (1,4 A → 0,7 A); ý 10: thêm đèn thì dòng điện giảm. Bảng của Lily cho đúng quy luật đó: số đèn gấp đôi thì dòng điện còn một nửa.",
          "Lesson 9.5, idea 9: adding a lamp slows the electrons all the way round: the current halves (1.4 A → 0.7 A); idea 10: adding lamps decreases the current. Lily's table shows the same rule: double the lamps, half the current."),
        scheme: [P("(ý) giảm một nửa", "(idea of) halves", ["halve", "half", "halved", "divided by 2", "một nửa", "nửa", "chia đôi"])] }
    ] },
    // ---------------- Q12 ----------------
    { id: "1Q12", topic: T("Lực thủy triều trên Trái Đất", "Tidal forces on Earth"),
      stim: [TXT("Câu trên đề: «Lực thủy triều trên Trái Đất là do lực hút … giữa Trái Đất, … và ….»", "The sentence on the paper: 'Tidal forces on Earth are due to the … force of attraction between the Earth, … and ….'")], items: [
      { id: "a", marks: 2, ask: T("Hoàn thành câu về lực thủy triều (ba chỗ trống).", "Complete the sentence about tidal forces (three gaps)."),
        think: [T("Lực hút giữa mọi vật có khối lượng tên là gì? Chỗ trống đầu cần một tính từ đứng trước «force».", "What is the name of the pull between all objects with mass? The first gap needs an adjective before 'force'."),
          T("Bài 3.4, ý 4 và 6: hai thiên thể nào kéo nước biển trên Trái Đất?", "Lesson 3.4, ideas 4 and 6: which two bodies in space pull on the Earth's oceans?")],
        links: [L(3, "3.4", 3), L(3, "3.4", 5), X(3, "3.4")],
        answer: A("…do lực hút hấp dẫn (gravitational) giữa Trái Đất, Mặt Trời (Sun) và Mặt Trăng (Moon). Điểm: «gravitational» 1 điểm; Mặt Trời và Mặt Trăng (thứ tự nào cũng được) 1 điểm.",
          "…due to the gravitational force of attraction between the Earth, Sun and Moon. Marks: 'gravitational' 1 mark; Sun and Moon (either order) 1 mark.",
          "Bài 3.4, ý 4: lực hấp dẫn của Mặt Trăng kéo nước đại dương dễ hơn kéo đất liền — đó là lực thủy triều; ý 6: Mặt Trời cũng tạo lực thủy triều nhưng yếu hơn. Vậy lực thủy triều là lực hút hấp dẫn giữa Trái Đất, Mặt Trời và Mặt Trăng.",
          "Lesson 3.4, idea 4: the Moon's gravity pulls the ocean water more easily than the land — this is the tidal force; idea 6: the Sun also produces a tidal force, but weaker. So tidal forces come from the gravitational attraction between the Earth, the Sun and the Moon."),
        scheme: [P("gravitational (hấp dẫn)", "gravitational", ["gravitational", "gravity", "hấp dẫn"]),
          P("Mặt Trời và Mặt Trăng (cả hai, thứ tự nào cũng được)", "Sun and Moon (both, either order)", ["Sun", "Moon", "Mặt Trời", "Mặt Trăng"])] }
    ] },
    // ---------------- Q13 ----------------
    { id: "1Q13", topic: T("Vật dẫn điện và vật cách điện", "Electrical conductors and insulators"),
      stim: [TXT("Đề yêu cầu dùng ý về electron trong câu trả lời.", "The paper asks you to use the idea of electrons in your answer.")], items: [
      { id: "a", marks: 1, ask: T("Mô tả sự khác nhau giữa vật dẫn điện và vật cách điện, dùng ý về electron.", "Describe the difference between electrical conductors and electrical insulators. Use the idea of electrons."),
        think: [T("Dòng điện là dòng chuyển động của hạt nào?", "Current is a flow of which particles?"),
          T("Trong vật nào các hạt đó tự do di chuyển, trong vật nào thì không?", "In which kind of material are those particles free to move, and in which are they not?")],
        links: [L(9, "9.4", 1), L(9, "9.4", 6), L(9, "9.4", 5)],
        answer: A("Vật dẫn điện cho electron chuyển động (chạy) qua nó; vật cách điện không cho electron chạy qua (cản trở dòng electron).",
          "Conductors allow electrons to flow (through them); insulators do not allow electrons to flow (they inhibit the flow of electrons).",
          "Bài 9.4, ý 2: dòng điện là dòng electron nên vật dẫn điện là vật liệu trong đó electron tự do di chuyển; ý 7: trong vật cách điện electron không tự do di chuyển, nên vật cách điện cản trở dòng electron. Nói đúng một vế là được 1 điểm.",
          "Lesson 9.4, idea 2: current is a flow of electrons, so a conductor is a material in which electrons are free to move; idea 7: in an insulator the electrons are not free to move, so insulators inhibit electron flow. Either half of the comparison scores the mark."),
        scheme: [P("vật dẫn cho electron chạy qua / vật cách điện không cho (cản trở) electron chạy qua", "conductors allow electrons to flow / insulators do not allow (inhibit) electron flow",
          ["electrons flow", "allow", "free to move", "inhibit", "do not allow", "electron", "chạy qua", "di chuyển", "tự do", "cản trở"])] }
    ] }
  ] });
})();
