// 📝 KS3 Biology topic questions (Access Tuition) — part 1: Cells and cell functions. Format: EXAM_GUIDE.md.
// Retold in our own words with thinking hints (never the answer), links to the lesson idea (0-based index in
// section.learn) or its "Going further" box, and the official mark scheme as model answers / scheme points.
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
  const thin = " stroke-width='0.9'";
  // a label: a thin pointer line from the text to the part
  const lab = function (x1, y1, x2, y2, s, anchor, size, bold) {
    const ty = y1 + 4;
    const tx0 = anchor === "end" ? x1 - 3 : anchor === "middle" ? x1 : x1 + 3;
    return ln(x1, y1, x2, y2, thin) + tx(tx0, ty, s, anchor || "start", size || 12, bold);
  };
  const SH = " fill='currentColor' fill-opacity='0.18'";
  const DOT = " fill='currentColor' stroke='none'";

  // a pig seen from the side, facing right
  const pig = function (x, y, s, o) {
    const rx = 52 * s, ry = (o.fat ? 30 : 23) * s;
    let g = "<ellipse cx='" + x + "' cy='" + y + "' rx='" + rx + "' ry='" + ry + "'" + (o.fill ? SH : "") + "/>";
    const hx = x + rx + 10 * s, hy = y - 6 * s;
    g += "<ellipse cx='" + hx + "' cy='" + hy + "' rx='" + 16 * s + "' ry='" + 14 * s + "'/>";
    g += "<rect x='" + (hx + 12 * s) + "' y='" + (hy - 2 * s) + "' width='" + o.snout * s + "' height='" + 11 * s + "' rx='" + 3 * s + "'/>";
    g += "<circle cx='" + (hx + 6 * s) + "' cy='" + (hy - 4 * s) + "' r='" + 1.6 * s + "'" + DOT + "/>";
    if (o.upright) g += "<path d='M" + (hx - 8 * s) + "," + (hy - 10 * s) + " L" + (hx - 4 * s) + "," + (hy - 30 * s) + " L" + (hx + 4 * s) + "," + (hy - 12 * s) + "'/>";
    else g += "<path d='M" + (hx - 8 * s) + "," + (hy - 11 * s) + " Q" + (hx + 4 * s) + "," + (hy - 22 * s) + " " + (hx + 14 * s) + "," + (hy - 2 * s) + " L" + (hx + 2 * s) + "," + (hy - 6 * s) + "'/>";
    [-34, -18, 20, 36].forEach(function (d) { g += ln(x + d * s, y + ry - 4 * s, x + d * s, y + ry + o.leg * s, " stroke-width='" + 3 * s + "'"); });
    g += "<path d='M" + (x - rx) + "," + (y - 8 * s) + " q-8,-6 -6,4 q2,6 -6,4'/>";
    (o.spots || []).forEach(function (p) { g += "<ellipse cx='" + (x + p[0] * s) + "' cy='" + (y + p[1] * s) + "' rx='" + 7 * s + "' ry='" + 6 * s + "'" + DOT + "/>"; });
    return g;
  };
  const SPOTS = [[-30, -10], [-6, 6], [16, -12], [32, 8], [-38, 10]];
  const Q1_PIGS = (function () {
    let s = SVG0(360, 150);
    s += pig(70, 70, 1, { snout: 13, upright: true, leg: 26 });
    s += pig(250, 72, 1, { snout: 7, upright: false, leg: 18, fat: true, spots: SPOTS });
    s += tx(80, 142, "Tamworth", "middle", 13, true) + tx(262, 142, "Gloucester Old Spot", "middle", 13, true);
    return s + "</svg>";
  })();
  const Q1_PIGLET = (function () {
    let s = SVG0(240, 120);
    s += pig(100, 55, 0.85, { snout: 13, upright: true, leg: 34, spots: [[-30, -8], [-4, 6], [20, -10], [36, 6]] });
    return s + "</svg>";
  })();

  // Q2: Euglena — one long cell; nucleus, chloroplasts, a reservoir at the front, a long whip-like flagellum
  const Q2_EUGLENA = (function () {
    let s = SVG0(360, 200);
    s += "<path d='M60,128 C90,92 200,52 300,34 C318,32 322,46 306,58 C240,104 140,140 74,140 C62,140 56,134 60,128 Z' fill='currentColor' fill-opacity='0.08'/>";
    s += "<circle cx='180' cy='96' r='9'" + DOT + "/>";
    [[120, 112, -20], [150, 84, -25], [212, 70, -25], [240, 86, -20], [268, 56, -25], [140, 122, -15]].forEach(function (c) {
      s += "<ellipse cx='" + c[0] + "' cy='" + c[1] + "' rx='10' ry='4' transform='rotate(" + c[2] + " " + c[0] + " " + c[1] + ")'" + SH + "/>";
    });
    s += "<ellipse cx='72' cy='130' rx='5' ry='3'/>";
    s += "<path d='M68,134 C50,150 40,170 54,180 C70,190 110,172 130,186 C150,198 170,178 186,184'/>";
    s += lab(232, 18, 268, 44, "membrane", "middle");
    s += lab(300, 96, 284, 66, "cytoplasm", "start", 11);
    s += lab(250, 120, 238, 90, "chloroplast");
    s += lab(176, 138, 180, 104, "nucleus", "middle");
    s += lab(20, 64, 70, 126, "reservoir (takes in", "start", 11) + tx(23, 78, "small bits of food)", "start", 11);
    s += ln(186, 184, 196, 190, thin) + tx(356, 198, "whip-like flagellum for movement", "end", 11);
    return s + "</svg>";
  })();

  // A plant cell (palisade-like): double outer line = wall, thin inner line = membrane, big vacuole, chloroplasts, dark nucleus
  const plantCell = function (labels) {
    let s = SVG0(330, 220);
    s += "<rect x='120' y='12' width='92' height='196' rx='8' stroke-width='2.2'/>";
    s += "<rect x='126' y='18' width='80' height='184' rx='6'" + thin + "/>";
    s += "<path d='M146,40 C146,30 186,30 186,40 L186,140 C186,150 176,150 176,160 L176,174 C176,184 146,184 146,174 Z' stroke-dasharray='3 2'/>";
    [[134, 34], [134, 80], [134, 128], [134, 176], [198, 30], [198, 110], [198, 156], [166, 192], [160, 24]].forEach(function (p, i) {
      const v = i > 6;
      s += "<ellipse cx='" + p[0] + "' cy='" + p[1] + "' rx='" + (v ? 7 : 4) + "' ry='" + (v ? 4 : 7) + "'" + SH + "/>";
    });
    s += "<ellipse cx='194' cy='74' rx='7' ry='11'" + DOT + "/>";
    return s + labels + "</svg>";
  };
  const Q3_CELL = plantCell(lab(100, 28, 134, 36, "chloroplast", "end") + lab(100, 108, 128, 108, "cytoplasm", "end") +
    lab(100, 196, 160, 150, "vacuole", "end") + lab(236, 24, 212, 24, "cell wall") + lab(236, 74, 201, 74, "nucleus") +
    lab(236, 170, 206, 170, "cell membrane"));
  const Q4_CELL = plantCell(lab(96, 22, 132, 74, "<tspan font-weight='bold'>A</tspan>", "end", 14) + lab(96, 104, 160, 104, "<tspan font-weight='bold'>B</tspan>", "end", 14) +
    lab(96, 200, 126, 196, "<tspan font-weight='bold'>C</tspan>", "end", 14) + lab(240, 150, 212, 150, "<tspan font-weight='bold'>D</tspan>", "start", 14) +
    lab(240, 40, 198, 68, "<tspan font-weight='bold'>E</tspan>", "start", 14));

  // Q5: lining of the airway — ciliated cells and one cell that makes mucus
  const Q5_AIRWAY = (function () {
    let s = SVG0(340, 190);
    for (let i = 0; i < 6; i++) {
      const x = 40 + i * 44;
      s += "<rect x='" + x + "' y='60' width='44' height='90'" + thin + "/>";
      s += "<ellipse cx='" + (x + 22) + "' cy='" + (i === 3 ? 130 : 112) + "' rx='7' ry='10'" + DOT + "/>";
      if (i === 3) {
        s += "<path d='M" + (x + 6) + ",60 C" + (x + 4) + ",90 " + (x + 40) + ",90 " + (x + 38) + ",60'" + SH + "/>";
      } else {
        for (let k = 4; k <= 40; k += 6) s += ln(x + k, 60, x + k + 2, 48, " stroke-width='1'");
      }
    }
    s += "<path d='M174,58 C172,40 206,34 216,44 C226,52 214,58 214,58' fill='currentColor' fill-opacity='0.35'/>";
    s += lab(30, 30, 62, 50, "cilia", "end");
    s += lab(150, 24, 176, 44, "mucus", "end");
    s += lab(200, 180, 196, 150, "cell that makes mucus", "start", 11);
    s += lab(30, 180, 60, 150, "ciliated cell", "start", 11);
    return s + "</svg>";
  })();

  // Q5(c): a nicotine particle, simplified — atoms of three elements joined in one particle
  const Q5_NICOTINE = (function () {
    let s = SVG0(330, 190);
    const atom = function (x, y, r, l) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (l === "N" ? " fill='currentColor' fill-opacity='0.45'" : l === "C" ? SH : "") + "/>" + tx(x, y + 4, l, "middle", r > 9 ? 11 : 9, true); };
    const ring6 = [[90, 60], [120, 44], [150, 60], [150, 96], [120, 112], [90, 96]];
    const ring5 = [[186, 74], [222, 62], [244, 92], [222, 122], [186, 110]];
    const bonds = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]];
    bonds.forEach(function (b) { s += ln(ring6[b[0]][0], ring6[b[0]][1], ring6[b[1]][0], ring6[b[1]][1]); });
    [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]].forEach(function (b) { s += ln(ring5[b[0]][0], ring5[b[0]][1], ring5[b[1]][0], ring5[b[1]][1]); });
    s += ln(150, 78, 186, 74) + ln(186, 110, 186, 150) + ln(186, 150, 200, 170) + ln(186, 150, 166, 168);
    const H = [[64, 48], [120, 18], [64, 108], [120, 138], [238, 40], [272, 92], [238, 148], [212, 178], [150, 178], [200, 26]];
    const HB = [[90, 60], [120, 44], [90, 96], [120, 112], [222, 62], [244, 92], [222, 122], [200, 170], [166, 168], [186, 74]];
    H.forEach(function (h, i) { s += ln(h[0], h[1], HB[i][0], HB[i][1], thin); });
    ring6.forEach(function (p, i) { s += atom(p[0], p[1], 11, i === 3 ? "N" : "C"); });
    ring5.forEach(function (p, i) { s += atom(p[0], p[1], 11, i === 4 ? "N" : "C"); });
    s += atom(186, 150, 11, "C") + atom(200, 170, 7, "H") + atom(166, 168, 7, "H");
    H.slice(0, 7).concat([[212, 178], [150, 178], [200, 26]]).forEach(function (h, i) { if (i < 7 || i === 9) s += atom(h[0], h[1], 7, "H"); });
    s += tx(300, 40, "C = carbon", "end", 10) + tx(300, 54, "H = hydrogen", "end", 10) + tx(300, 68, "N = nitrogen", "end", 10);
    return s + "</svg>";
  })();

  // a sperm cell: head with nucleus, short middle piece, long wavy tail
  const sperm = function (x, y, k) {
    return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + 13 * k + "' ry='" + 8 * k + "'/>" +
      "<circle cx='" + (x + 2 * k) + "' cy='" + y + "' r='" + 5 * k + "'" + DOT + "/>" +
      "<path d='M" + (x + 13 * k) + "," + y + " L" + (x + 26 * k) + "," + y + " C" + (x + 50 * k) + "," + (y - 10 * k) + " " + (x + 70 * k) + "," + (y + 12 * k) + " " + (x + 95 * k) + "," + y + " S" + (x + 130 * k) + "," + (y - 8 * k) + " " + (x + 150 * k) + "," + (y + 4 * k) + "'/>";
  };
  const egg = function (x, y, r) {
    let s = "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='currentColor' fill-opacity='0.08'/>";
    for (let i = 0; i < 40; i++) { const a = i * 2.4, d = (i * 7 % 10) / 10 * (r - 6); s += "<circle cx='" + Math.round(x + d * Math.cos(a)) + "' cy='" + Math.round(y + d * Math.sin(a)) + "' r='0.9'" + DOT + "/>"; }
    return s + "<circle cx='" + x + "' cy='" + y + "' r='" + r / 7 + "'" + DOT + "/>";
  };
  const Q6_A = SVG0(220, 50) + sperm(30, 24, 1) + tx(110, 46, "A", "middle", 13, true) + "</svg>";
  const Q6_B = SVG0(220, 120) + egg(110, 52, 46) + tx(110, 116, "B", "middle", 13, true) + "</svg>";
  const Q6_C = SVG0(290, 130) + egg(90, 60, 52) + sperm(132, 60, 0.9) + tx(130, 126, "C", "middle", 13, true) + tx(286, 120, "not to scale", "end", 10) + "</svg>";

  const Q7_SPERM = (function () {
    let s = SVG0(340, 90) + sperm(80, 48, 1.6);
    s += lab(50, 16, 72, 38, "cytoplasm", "middle") + lab(42, 84, 62, 56, "membrane", "middle") + lab(120, 84, 86, 54, "nucleus", "middle") + lab(230, 16, 210, 44, "tail", "middle");
    return s + "</svg>";
  })();
  const Q7_TWO = (function () {
    let s = SVG0(400, 200);
    // bacterium: a rounded box with a wall; a loose loop of genetic material in the cytoplasm
    s += "<rect x='100' y='30' width='70' height='130' rx='30' stroke-width='2.4'/><rect x='106' y='36' width='58' height='118' rx='25'" + thin + "/>";
    s += "<path d='M130,80 c10,-6 16,4 6,10 c-12,6 -2,16 8,10 c10,-6 2,-14 -8,-8 c-8,6 2,14 -2,22' stroke-width='1.2'/>";
    s += lab(94, 46, 102, 52, "cell wall", "end", 11) + lab(94, 96, 128, 92, "chromosome", "end", 11) + lab(94, 140, 112, 134, "cytoplasm", "end", 11);
    s += tx(135, 182, "a bacterium", "middle", 12, true);
    // cell from the lining of the intestine: tall box, folded top, nucleus holding the chromosomes
    s += "<rect x='236' y='40' width='64' height='120'/>";
    let f = "M236,40";
    for (let k = 0; k < 8; k++) f += " l0,-12 l8,0 l0,12";
    s += "<path d='" + f + "'" + thin + "/>";
    s += "<ellipse cx='268' cy='96' rx='12' ry='16'" + SH + "/><path d='M262,88 l6,6 l-4,6 l8,4' stroke-width='1.2'/>";
    s += lab(310, 22, 298, 32, "folded membrane", "start", 11) + lab(310, 98, 280, 96, "chromosomes", "start", 11) + lab(310, 140, 292, 140, "cytoplasm", "start", 11);
    s += tx(268, 182, "cell from the inner lining", "middle", 11, true) + tx(268, 195, "of the intestine", "middle", 11, true);
    return s + "</svg>";
  })();

  const Q8_CHEEK = (function () {
    let s = SVG0(300, 200);
    [[[110, 20], [160, 30], [170, 74], [130, 96], [96, 70]], [[170, 74], [214, 60], [240, 98], [214, 130], [176, 120]],
      [[96, 100], [130, 96], [176, 120], [160, 160], [110, 156]], [[176, 120], [214, 130], [230, 172], [190, 192], [160, 160]]]
      .forEach(function (c) { s += "<polygon points='" + c.map(function (p) { return p.join(","); }).join(" ") + "'" + SH + "/>"; });
    [[134, 56], [206, 96], [138, 128], [194, 158]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='6'" + DOT + "/>"; });
    s += lab(60, 56, 128, 56, "<tspan font-weight='bold'>P</tspan>", "end", 14);
    return s + "</svg>";
  })();

  // Q9: six cells A–F, one in each box
  const Q9_SIX = (function () {
    let s = SVG0(360, 354);
    const box = function (x, y, l) { return "<rect x='" + x + "' y='" + y + "' width='160' height='96'" + thin + "/>" + tx(x + 80, y + 112, l, "middle", 13, true); };
    s += box(10, 4, "A") + box(190, 4, "B") + box(10, 120, "C") + box(190, 120, "D") + box(10, 236, "E") + box(190, 236, "F");
    // A ciliated cell
    s += "<rect x='72' y='22' width='34' height='70'/>"; for (let k = 74; k <= 104; k += 5) s += ln(k, 22, k + 2, 12, " stroke-width='1'");
    s += "<ellipse cx='89' cy='62' rx='6' ry='11'" + DOT + "/>";
    // B sperm
    s += sperm(220, 50, 0.85);
    // C palisade cell (plant)
    s += "<rect x='70' y='128' width='38' height='82' rx='5' stroke-width='2'/><rect x='75' y='133' width='28' height='72' rx='4'" + thin + "/>";
    s += "<rect x='82' y='142' width='14' height='54' rx='6' stroke-dasharray='3 2'/>";
    [[78, 140], [78, 162], [78, 186], [100, 150], [100, 194]].forEach(function (p) { s += "<ellipse cx='" + p[0] + "' cy='" + p[1] + "' rx='2.5' ry='5'" + SH + "/>"; });
    s += "<ellipse cx='100' cy='172' rx='3' ry='5'" + DOT + "/>";
    // D red blood cell (disc dented in the middle)
    s += "<ellipse cx='270' cy='168' rx='32' ry='22' transform='rotate(-30 270 168)'" + SH + "/><ellipse cx='270' cy='168' rx='15' ry='9' transform='rotate(-30 270 168)'" + thin + "/>";
    // E root hair cell (plant): a box with a long hair
    s += "<path d='M30,256 L52,256 L52,266 L150,262 C160,262 160,276 150,276 L52,280 L52,316 L30,316 Z' stroke-width='2'/>";
    s += "<path d='M34,260 L48,260 L48,270 L148,266 M48,276 L148,272 M48,276 L48,312 L34,312 Z'" + thin + "/>";
    // F cheek cell
    s += "<polygon points='238,248 300,244 330,276 312,320 250,322 228,290'" + SH + "/><circle cx='278' cy='284' r='4'" + DOT + "/>";
    return s + "</svg>";
  })();

  const Q10_CELLS = (function () {
    let s = SVG0(390, 150) + egg(116, 66, 46) + sperm(226, 66, 1);
    s += lab(62, 18, 88, 32, "membrane", "end") + lab(62, 70, 112, 66, "nucleus", "end");
    s += lab(228, 26, 228, 62, "nucleus", "middle") + lab(274, 26, 244, 64, "membrane") + lab(192, 100, 216, 70, "head", "middle") + lab(352, 40, 332, 64, "tail", "middle");
    s += tx(116, 134, "human ovum (egg)", "middle", 12, true) + tx(296, 134, "human sperm", "middle", 12, true) + tx(386, 148, "not to scale", "end", 9);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "cells", order: 1, title: T("Tế bào và chức năng", "Cells and cell functions"),
    paper: T("Bỏ câu 2(c) (phương trình chữ của quang hợp), 5(b) (miếng dán nicotine), 5(c)(ii) (sản phẩm cháy), 6(a)(ii), 6(b)(ii), 6(d), 8(b) (tiêu hoá, enzym, chất xơ) và 10(c) (cơ quan sinh sản): ngoài chương trình lớp 7.",
      "Skipped 2(c) (photosynthesis word equation), 5(b) (nicotine patches), 5(c)(ii) (products of burning), 6(a)(ii), 6(b)(ii), 6(d), 8(b) (digestion, enzymes, fibre) and 10(c) (reproductive organs): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "CELLQ1", topic: T("Hai giống lợn và lợn con của chúng", "Two breeds of pig and their piglet"),
      stim: [TXT("Hình vẽ hai con lợn thuộc hai giống khác nhau (cùng một loài): Tamworth và Gloucester Old Spot.", "The drawings show pigs from two different breeds (of one species): a Tamworth and a Gloucester Old Spot."),
        SVG(Q1_PIGS, "Lợn Tamworth (trái) và lợn Gloucester Old Spot (phải), vẽ lại theo đề.", "Tamworth (left) and Gloucester Old Spot (right), redrawn from the paper.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Nhìn hình, nêu hai điểm khác nhau giữa hai con lợn.", "(a)(i) From the drawings, give two ways in which the pigs are different."),
        think: [T("Nhìn lần lượt từng phần: da (có đốm không?), tai, mõm, chân, dáng người.", "Look part by part: the skin (any spots?), the ears, the snout, the legs, the body shape."),
          T("Mỗi điểm phải nói rõ con nào thế nào, ví dụ «một con … còn con kia …».", "Each answer must say how they differ, e.g. 'one has … and the other …'.")],
        links: [L(4, "4.3", 2), L(4, "4.3", 10)],
        answer: A("1. Một con có đốm đen, con kia không có đốm. 2. Một con có tai dựng nhọn, con kia có tai cụp xuống. (Cũng đúng: mõm dài/ngắn, chân dài/ngắn, thân gầy/béo.)",
          "1. One has dark spots, the other has none. 2. One has upright pointed ears, the other has floppy ears. (Also right: longer/shorter snout, longer/shorter legs, thinner/fatter body.)",
          "Bài 4.3, ý 3: sinh vật cùng loài có chung đặc điểm nhưng không giống hệt nhau – có biến dị. Ý 11: so sánh mẫu vật tìm điểm giống và khác. Hai con lợn cùng loài nhưng khác nhau ở những đặc điểm nhìn thấy được: đốm, tai, mõm, chân, dáng.",
          "Lesson 4.3, idea 3: organisms of one species share characteristics but are not identical – there is variation. Idea 11: compare specimens to find similarities and differences. The two pigs are one species but differ in features you can see: spots, ears, snout, legs, body shape."),
        scheme: [P("một con có đốm / màu khác (sẫm hay nhạt hơn)", "one has spots / they are different colours",
            ["spot", "colour", "color", "darker", "lighter", "marking", "đốm", "màu", "vằn"]),
          P("tai (dựng/cụp), mõm (dài/ngắn), chân (dài/ngắn) hoặc dáng (béo/gầy) khác nhau", "ears (upright/floppy), snout (long/short), legs (long/short) or body shape (fat/thin) differ",
            ["ear", "snout", "nose", "leg", "fat", "thin", "head", "tai", "mõm", "chân", "béo", "gầy", "đầu"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Những điểm khác nhau đó gọi là gì? Chọn một.", "(a)(ii) What are these differences called? Choose one."),
        fields: [mc("", [T("sự thích nghi (adaptations)", "adaptations"), T("sự phân loại (classification)", "classification"), T("sự thụ tinh (fertilisation)", "fertilisation"), T("biến dị (variations)", "variations")], 3)],
        think: [T("Đây là những khác biệt giữa các cá thể cùng một loài. Bài 4.3 gọi chúng bằng từ nào?", "These are differences between members of one species. What word does lesson 4.3 use for them?")],
        links: [L(4, "4.3", 2)],
        answer: A("Biến dị (variations).", "Variations.",
          "Bài 4.3, ý 3: các sinh vật cùng loài không giống hệt nhau – sự khác nhau giữa chúng gọi là biến dị. Hai giống lợn cùng một loài, nên khác biệt về đốm, tai, mõm là biến dị.",
          "Lesson 4.3, idea 3: organisms in a species are not identical – the differences between them are called variation. Both breeds are one species, so the differences in spots, ears and snout are variations.") },
      { id: "b", marks: 1, stim: [TXT("Hình vẽ một con lợn con, bố mẹ là một con Tamworth và một con Gloucester Old Spot.", "The drawing shows a piglet bred from a Tamworth and a Gloucester Old Spot."),
          SVG(Q1_PIGLET, "Lợn con (vẽ lại theo đề).", "The piglet (redrawn from the paper).")],
        ask: T("(b) Nêu một đặc điểm cho thấy một trong hai bố mẹ của lợn con là Tamworth.", "(b) Give one way you can tell that one of its parents is a Tamworth."),
        think: [T("Lợn con có đốm – giống bố hay mẹ nào? Bỏ qua đặc điểm đó.", "The piglet has spots – which parent is that from? Leave that feature out."),
          T("Tìm một đặc điểm của lợn con giống Tamworth mà Gloucester Old Spot không có: tai? mõm? chân?", "Find a feature the piglet shares with the Tamworth but not with the Old Spot: ears? snout? legs?")],
        links: [X(1, "1.3"), L(4, "4.3", 4)],
        answer: A("Lợn con có tai dựng (giống Tamworth). (Cũng đúng: mõm dài, chân dài, dáng gầy.)", "It has upright ears, like a Tamworth. (Also right: a long snout, long legs, a thin body.)",
          "Mở rộng 1.3: tinh trùng và trứng mang thông tin di truyền từ cả bố lẫn mẹ sang con; bài 4.3, ý 5: con cùng loài với bố mẹ. Vì vậy lợn con mang đặc điểm của cả hai: đốm giống Gloucester Old Spot, còn tai dựng, mõm dài, chân dài giống Tamworth.",
          "Going further 1.3: sperm and egg carry genetic information from both parents to the offspring; lesson 4.3, idea 5: offspring are the same species as the parents. So the piglet shows features of both: spots from the Old Spot, but upright ears, a long snout and long legs from the Tamworth."),
        scheme: [P("tai dựng / mõm dài / chân dài / dáng gầy (giống Tamworth)", "upright ears / long snout / long legs / thin body (like the Tamworth)",
          ["ear", "snout", "leg", "thin", "head", "tai", "mõm", "chân", "gầy", "đầu"])] },
      { id: "c1", marks: 2, ask: T("(c)(i) Khi lợn sinh sản, hai loại tế bào nào mang thông tin từ bố mẹ sang lợn con? Với mỗi tế bào, chọn đánh dấu hoặc để trống (đúng hai ô được đánh dấu).", "(c)(i) When pigs reproduce, which two types of cell pass information from the pigs to their piglets? For each cell choose tick or leave empty (exactly two ticks)."),
        fields: [mc(T("tế bào máu (blood cell)", "blood cell"), TICK, 1), mc(T("tế bào thần kinh (nerve cell)", "nerve cell"), TICK, 1), mc(T("tế bào má (cheek cell)", "cheek cell"), TICK, 1),
          mc(T("tế bào trứng (egg cell)", "egg cell"), TICK, 0), mc(T("tế bào cơ (muscle cell)", "muscle cell"), TICK, 1), mc(T("tinh trùng (sperm cell)", "sperm cell"), TICK, 0)],
        think: [T("Tế bào nào rời khỏi cơ thể bố hoặc mẹ để tạo ra một con mới?", "Which cells leave the father's or the mother's body to start a new animal?"),
          T("Một tế bào đến từ con đực, một tế bào đến từ con cái.", "One cell comes from the male, one from the female.")],
        links: [X(1, "1.3")],
        answer: A("Đánh dấu tế bào trứng (egg cell) và tinh trùng (sperm cell); bốn ô còn lại để trống.", "Tick egg cell and sperm cell; leave the other four empty.",
          "Mở rộng 1.3: tinh trùng và trứng là tế bào chuyên hoá cho sinh sản, mang thông tin di truyền từ bố mẹ sang con. Tế bào máu, thần kinh, má và cơ làm việc trong cơ thể con vật, không truyền sang con.",
          "Going further 1.3: sperm cells and egg cells are specialised for reproduction and carry genetic information from the parents to the offspring. Blood, nerve, cheek and muscle cells work in the animal's own body and are not passed on.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Khi lợn sinh sản, hai tế bào kết hợp với nhau. Quá trình này gọi là gì? Chọn một.", "(c)(ii) When pigs reproduce, two cells join together. What is this process called? Choose one."),
        fields: [mc("", [T("sự thích nghi (adaptation)", "adaptation"), T("sự phân loại (classification)", "classification"), T("sự thụ tinh (fertilisation)", "fertilisation"), T("biến dị (variation)", "variation")], 2)],
        think: [T("Đọc ý cuối của Mở rộng 1.3: khi tinh trùng kết hợp với trứng thì gọi là gì?", "Read the last point of Going further 1.3: what is it called when a sperm joins with an egg?")],
        links: [X(1, "1.3")],
        answer: A("Sự thụ tinh (fertilisation).", "Fertilisation.",
          "Mở rộng 1.3: khi một tinh trùng kết hợp với một trứng, quá trình đó gọi là thụ tinh. Ba từ kia nói về chuyện khác: thích nghi (cấu tạo hợp với chức năng), phân loại (xếp nhóm), biến dị (khác nhau trong một loài).",
          "Going further 1.3: when a sperm joins with an egg, the process is called fertilisation. The other words mean something else: adaptation (structure suits a job), classification (sorting into groups), variation (differences within a species).") }
    ] },
    // ---------------- Q2 ----------------
    { id: "CELLQ2", topic: T("Euglena — sinh vật chỉ có một tế bào", "Euglena — an organism of only one cell"),
      stim: [TXT("Euglena là một sinh vật chỉ gồm một tế bào, sống ở ao và suối. Nó có đặc điểm của cả thực vật lẫn động vật.", "Euglena is an organism made of only one cell. It lives in ponds and streams and has features of both plants and animals."),
        SVG(Q2_EUGLENA, "Euglena (vẽ lại theo đề, nhãn tiếng Anh như trên đề).", "Euglena (redrawn from the paper, labels as printed).")], items: [
      { id: "a", marks: 2, ask: T("(a) Nêu hai bằng chứng trong hình cho thấy Euglena giống tế bào động vật hơn là tế bào thực vật.", "(a) Give two pieces of evidence from the diagram which suggest it is an animal cell and not a plant cell."),
        think: [T("Liệt kê ba thứ tế bào thực vật có mà tế bào động vật không có (bài 1.2, ý 3). Euglena có đủ cả ba không?", "List the three things a plant cell has that an animal cell does not (lesson 1.2, idea 3). Does Euglena have all three?"),
          T("Đọc các nhãn: có phần nào giúp nó di chuyển, hay để lấy thức ăn vào như một con vật?", "Read the labels: is there a part for moving about, or for taking food in like an animal?")],
        links: [L(1, "1.2", 2), L(4, "4.1", 4), L(4, "4.1", 2)],
        answer: A("1. Nó có roi (flagellum) giúp nó bơi, di chuyển. 2. Nó không có thành tế bào. (Cũng đúng: không có không bào lớn; có túi chứa để lấy thức ăn vào.)",
          "1. It has a flagellum (tail) to help it move / swim. 2. It does not have a cell wall. (Also right: no large vacuole; it has a reservoir for taking in food.)",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, không có lục lạp và không có không bào lớn. Bài 4.1, ý 3 và 5: động vật lấy thức ăn vào và di chuyển. Hình Euglena chỉ có màng (không có thành), không có không bào lớn, có roi để bơi và túi chứa để lấy mẩu thức ăn — đó là những điểm giống động vật.",
          "Lesson 1.2, idea 3: animal cells have no cell wall, no chloroplasts and no large vacuole. Lesson 4.1, ideas 3 and 5: animals take in food and move. The drawing shows only a membrane (no wall), no large vacuole, a flagellum for swimming and a reservoir for taking in bits of food — all animal-like."),
        scheme: [P("có roi / đuôi để di chuyển, bơi", "it has a flagellum / tail to move or swim",
            ["flagellum", "tail", "move", "swim", "roi", "đuôi", "di chuyển", "bơi"]),
          P("không có thành tế bào (hình dạng thay đổi được)", "it has no cell wall (it can change shape)",
            ["no cell wall", "no wall", "not have a cell wall", "change shape", "không có thành", "thay đổi hình dạng"]),
          P("không có không bào (lớn)", "it has no (large) vacuole", ["vacuole", "không bào"]),
          P("có túi chứa để lấy thức ăn vào / ăn thức ăn", "it has a reservoir to take in / eat food", ["reservoir", "food", "eat", "thức ăn", "túi chứa", "ăn"])] },
      { id: "b", marks: 1, stimShows: true, ask: T("(b) Tế bào thực vật quang hợp được. Nhìn hình, làm sao biết Euglena quang hợp được? Ghi tên bộ phận.", "(b) Plant cells can carry out photosynthesis. How can you tell from the diagram that Euglena can do it? Name the part."),
        fields: [txt(T("bộ phận", "part"), "chloroplasts", ["chloroplast", "it has chloroplasts", "has chloroplasts", "chlorophyll", "lục lạp", "có lục lạp", "diệp lục"])],
        think: [T("Quang hợp xảy ra ở đâu trong tế bào lá (bài 1.1, ý 6)?", "Where in a leaf cell does photosynthesis happen (lesson 1.1, idea 6)?"),
          T("Tìm trong hình nhãn của bộ phận đó.", "Look for that part among the labels on the drawing.")],
        links: [L(1, "1.1", 5), X(1, "1.1")],
        answer: A("Euglena có lục lạp (chloroplasts).", "It has chloroplasts.",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; Mở rộng 1.1: quang hợp chỉ xảy ra ở tế bào có lục lạp. Hình Euglena có các lục lạp, nên nó quang hợp được như thực vật.",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; Going further 1.1: photosynthesis happens only in cells with chloroplasts. Euglena's drawing shows chloroplasts, so it can photosynthesise like a plant.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "CELLQ3", topic: T("Một tế bào thực vật và các bộ phận của nó", "A plant cell and its parts"),
      stim: [SVG(Q3_CELL, "Tế bào thực vật, nhãn như trên đề.", "A plant cell, labelled as on the paper.")], items: [
      { id: "a", marks: 1, ask: T("(a) Loại tế bào này nằm ở bộ phận nào của cây?", "(a) In which part of a plant would you find this type of cell?"),
        think: [T("Tế bào này có rất nhiều lục lạp. Bộ phận nào của cây nhận ánh sáng để quang hợp?", "This cell has many chloroplasts. Which part of a plant gets light for photosynthesis?"),
          T("So với tế bào lông hút: nó ở trong đất tối nên có lục lạp không (Mở rộng 1.3)?", "Compare a root hair cell: it is in the dark soil — does it have chloroplasts (Going further 1.3)?")],
        links: [L(1, "1.3", 10), X(1, "1.3")],
        answer: A("Ở lá (cũng chấp nhận: thân cây xanh).", "In a leaf (stem also accepted).",
          "Bài 1.3, ý 11: tế bào mô giậu nằm ở lá, chức năng là quang hợp; Mở rộng 1.3: rễ ở trong đất tối nên không cần lục lạp. Tế bào trong hình đầy lục lạp, nên nó ở phần cây nhận ánh sáng – lá.",
          "Lesson 1.3, idea 11: palisade cells are in leaves and photosynthesise; Going further 1.3: roots are in the dark so they need no chloroplasts. This cell is full of chloroplasts, so it comes from a part that gets light – a leaf."),
        scheme: [P("lá (hoặc thân)", "leaf (or stem)", ["leaf", "leaves", "stem", "stalk", "lá", "thân"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Nêu chức năng của nhân.", "(b)(i) Give the function of the nucleus."),
        think: [T("Bài 1.1, ý 4 nói nhân làm gì với cả tế bào?", "Lesson 1.1, idea 4: what does the nucleus do for the whole cell?")],
        links: [L(1, "1.1", 3), X(1, "1.2")],
        answer: A("Nhân điều khiển hoạt động của tế bào (chứa thông tin di truyền).", "It controls the cell's activities (it contains the genetic information).",
          "Bài 1.1, ý 4: nhân điều khiển tế bào; Mở rộng 1.2: vật chất di truyền nằm trong nhân và mang các chỉ dẫn điều khiển tế bào. (Viết «bộ não của tế bào» chưa đủ điểm.)",
          "Lesson 1.1, idea 4: the nucleus controls the cell; Going further 1.2: the genetic material is inside the nucleus and carries the instructions that control the cell. ('The brain of the cell' is not enough.)"),
        scheme: [P("điều khiển tế bào / hoạt động của tế bào (hoặc chứa thông tin di truyền, gen)", "controls the cell / its activities (or contains genetic information, genes)",
          ["control", "tells the cell", "genetic", "gene", "DNA", "information", "điều khiển", "di truyền", "gen", "thông tin"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Nêu chức năng của lục lạp.", "(b)(ii) Give the function of the chloroplasts."),
        think: [T("Lục lạp cần thứ gì từ Mặt Trời, và dùng nó để làm ra gì cho cây?", "What do chloroplasts take from the Sun, and what do they make with it for the plant?")],
        links: [L(1, "1.1", 5), X(1, "1.1")],
        answer: A("Lục lạp hấp thụ ánh sáng để quang hợp, tạo ra thức ăn (đường) cho cây.", "They absorb light for photosynthesis, to make food (sugar) for the plant.",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; Mở rộng 1.1: quang hợp cần ánh sáng và tạo ra đường. («Tạo ra oxygen» thôi thì chưa đủ.)",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; Going further 1.1: photosynthesis needs light and makes sugar. ('It produces oxygen' alone is not enough.)"),
        scheme: [P("hấp thụ ánh sáng / quang hợp / tạo thức ăn (đường, tinh bột)", "absorbs light / photosynthesis / makes food (sugar, starch)",
          ["light", "photosynthesis", "food", "sugar", "glucose", "starch", "ánh sáng", "quang hợp", "thức ăn", "đường", "tinh bột"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Nêu chức năng của thành tế bào.", "(b)(iii) Give the function of the cell wall."),
        think: [T("Bài 1.1, ý 2: thành tế bào giữ cho tế bào thực vật điều gì?", "Lesson 1.1, idea 2: what does the cell wall keep for a plant cell?")],
        links: [L(1, "1.1", 1), X(1, "1.2")],
        answer: A("Thành tế bào giữ hình dạng và nâng đỡ tế bào.", "It gives the cell its shape and supports it.",
          "Bài 1.1, ý 2: thành tế bào giữ cho tế bào thực vật có hình dạng; Mở rộng 1.2: tế bào động vật không có thành cứng nên dễ đổi hình dạng. («Bảo vệ tế bào» chưa đủ điểm.)",
          "Lesson 1.1, idea 2: the cell wall keeps a plant cell in shape; Going further 1.2: animal cells have no stiff wall, so they change shape easily. ('It protects the cell' is not enough.)"),
        scheme: [P("giữ hình dạng / nâng đỡ tế bào", "gives the cell its shape / supports it", ["shape", "support", "rigid", "stiff", "hình dạng", "nâng đỡ", "cứng"])] },
      { id: "c", marks: 2, ask: T("(c) Ghi tên hai bộ phận có nhãn trong hình mà tế bào động vật không có.", "(c) Give the names of two labelled parts that are not present in animal cells."),
        think: [T("Bài 1.2, ý 3: hình tế bào động vật thiếu ba thứ so với tế bào thực vật. Chọn hai thứ có nhãn trong hình.", "Lesson 1.2, idea 3: the animal cell drawing lacks three things a plant cell has. Choose two that are labelled here.")],
        links: [L(1, "1.2", 2), L(1, "1.2", 1)],
        answer: A("Thành tế bào và lục lạp (cũng đúng: không bào).", "Cell wall and chloroplast (also right: vacuole).",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, không có lục lạp và không có không bào lớn; ý 2: màng, tế bào chất và nhân thì cả hai đều có. Vậy chọn hai trong ba: thành tế bào, lục lạp, không bào.",
          "Lesson 1.2, idea 3: an animal cell has no cell wall, no chloroplasts and no large vacuole; idea 2: membrane, cytoplasm and nucleus are in both. So any two of: cell wall, chloroplast, vacuole."),
        scheme: [P("thành tế bào", "cell wall", ["wall", "thành"]), P("lục lạp", "chloroplast", ["chloroplast", "lục lạp"]), P("không bào", "vacuole", ["vacuole", "không bào"])] },
      { id: "d", marks: 2, ask: T("(d) Với mỗi câu, chọn: đúng với quang hợp hay đúng với hô hấp?", "(d) For each statement, choose: is it true for photosynthesis or for respiration?"),
        fields: [mc(T("tạo ra carbon dioxide", "carbon dioxide is produced"), [T("quang hợp", "photosynthesis"), T("hô hấp", "respiration")], 1),
          mc(T("cần ánh sáng", "light is needed"), [T("quang hợp", "photosynthesis"), T("hô hấp", "respiration")], 0),
          mc(T("xảy ra ở cả thực vật và động vật", "it occurs in plants and animals"), [T("quang hợp", "photosynthesis"), T("hô hấp", "respiration")], 1),
          mc(T("tạo ra oxygen", "oxygen is produced"), [T("quang hợp", "photosynthesis"), T("hô hấp", "respiration")], 0)],
        think: [T("Quá trình nào chỉ xảy ra ở tế bào có lục lạp? Quá trình nào xảy ra trong mọi tế bào sống?", "Which process happens only in cells with chloroplasts? Which happens in every living cell?"),
          T("Bài 4.1, ý 7 và 9: khi giải phóng năng lượng từ thức ăn, sinh vật thải ra khí gì?", "Lesson 4.1, ideas 7 and 9: when food is broken down for energy, which gas do organisms get rid of?")],
        links: [X(1, "1.1"), L(4, "4.1", 8), L(4, "4.1", 6), X(4, "4.1")],
        answer: A("Tạo ra carbon dioxide → hô hấp. Cần ánh sáng → quang hợp. Xảy ra ở cả thực vật và động vật → hô hấp. Tạo ra oxygen → quang hợp.",
          "Carbon dioxide is produced → respiration. Light is needed → photosynthesis. Occurs in plants and animals → respiration. Oxygen is produced → photosynthesis.",
          "Mở rộng 1.1: quang hợp cần ánh sáng, lấy carbon dioxide và thải oxygen; hô hấp xảy ra trong mọi tế bào sống của thực vật và động vật, dùng oxygen và thải carbon dioxide (bài 4.1, ý 7 và 9; Mở rộng 4.1: cây cũng hô hấp suốt ngày đêm).",
          "Going further 1.1: photosynthesis needs light, takes in carbon dioxide and gives out oxygen; respiration happens in every living cell of plants and animals, uses oxygen and gives out carbon dioxide (lesson 4.1, ideas 7 and 9; Going further 4.1: plants respire day and night too).") }
    ] },
    // ---------------- Q4 ----------------
    { id: "CELLQ4", topic: T("Tế bào thực vật có các phần ghi chữ A–E", "A plant cell with parts lettered A–E"),
      stim: [SVG(Q4_CELL, "Tế bào thực vật, các phần ghi chữ A–E như trên đề.", "A plant cell with parts lettered A–E, as on the paper.")], items: [
      { id: "a", marks: 2, ask: T("(a) Ghi tên phần A và nêu chức năng của nó.", "(a) Give the name of part A and its function."),
        think: [T("A là những hạt nhỏ hình bầu dục nằm sát mép, có rất nhiều trong tế bào. So với hình ở bài 1.1.", "A is one of the small oval bodies near the edge – there are many of them. Compare with the drawing in lesson 1.1."),
          T("Hai điểm: một cho tên, một cho việc nó làm cho cây.", "Two marks: one for the name, one for what it does for the plant.")],
        links: [L(1, "1.1", 5), X(1, "1.1")],
        answer: A("A là lục lạp (chloroplast). Chức năng: hấp thụ ánh sáng để quang hợp, tạo ra thức ăn (đường) cho cây.",
          "A is a chloroplast. Function: it absorbs light for photosynthesis, making food (sugar) for the plant.",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; Mở rộng 1.1: quang hợp cần ánh sáng. Trong hình, A là một trong nhiều hạt bầu dục nằm trong tế bào chất – đó là lục lạp.",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; Going further 1.1: photosynthesis needs light. In the drawing A is one of many oval bodies in the cytoplasm – a chloroplast."),
        scheme: [P("tên: lục lạp", "name: chloroplast", ["chloroplast", "chlorophyll", "lục lạp", "diệp lục"]),
          P("chức năng: quang hợp / hấp thụ ánh sáng / tạo thức ăn (đường)", "function: photosynthesis / absorbs light / makes food (sugar)",
            ["photosynthesis", "light", "food", "sugar", "glucose", "quang hợp", "ánh sáng", "thức ăn", "đường"])] },
      { id: "b", marks: 2, ask: T("(b) Ghi tên phần E và nêu chức năng của nó.", "(b) Give the name of part E and its function."),
        think: [T("E là khối tròn sẫm màu duy nhất trong tế bào.", "E is the only dark round body in the cell."),
          T("Bài 1.1, ý 4: phần này làm gì cho tế bào? («Bộ não của tế bào» thì chưa đủ – hãy nói rõ nó làm gì.)", "Lesson 1.1, idea 4: what does this part do? ('Brain of the cell' is not enough – say what it does.)")],
        links: [L(1, "1.1", 3), X(1, "1.2")],
        answer: A("E là nhân (nucleus). Chức năng: điều khiển hoạt động của tế bào (chứa thông tin di truyền).",
          "E is the nucleus. Function: it controls the cell (it contains the genetic information).",
          "Bài 1.1, ý 4: nhân điều khiển tế bào; Mở rộng 1.2: vật chất di truyền nằm trong nhân, mang chỉ dẫn điều khiển tế bào. (Đáp án không chấp nhận «để sinh sản» hay «kiểm soát chất ra vào» – đó là việc của màng.)",
          "Lesson 1.1, idea 4: the nucleus controls the cell; Going further 1.2: the genetic material is inside the nucleus and carries the instructions that control the cell. ('For reproduction' or 'controls what enters and leaves' are not accepted – that is the membrane's job.)"),
        scheme: [P("tên: nhân", "name: nucleus", ["nucleus", "nhân"]),
          P("chức năng: điều khiển tế bào / chứa thông tin di truyền", "function: controls the cell / contains genetic information",
            ["control", "tells the cell", "genetic", "chromosome", "gene", "điều khiển", "di truyền", "nhiễm sắc thể"])] },
      { id: "c", marks: 1, distinct: true, ask: T("(c) Ghi chữ cái của hai phần có ở tế bào thực vật nhưng không có ở tế bào động vật.", "(c) Give the letters of two parts that are present in plant cells but not in animal cells."),
        fields: [txt(T("chữ 1", "letter 1"), "A", ["B", "D"]), txt(T("chữ 2", "letter 2"), "D", ["A", "B"])],
        think: [T("Trước hết gọi tên từng phần A–E. Rồi gạch đi những phần mà cả hai loại tế bào đều có (bài 1.2, ý 2).", "First name each part A–E. Then cross out the parts both kinds of cell have (lesson 1.2, idea 2)."),
          T("So sánh hai đường chỉ C và D: mỗi đường dừng ở lớp nào? Lớp nào cứng và giữ hình dạng, lớp nào mỏng và kiểm soát chất ra vào?", "Compare label lines C and D: where does each one end? Which layer is stiff and keeps the shape, which is thin and controls what goes in and out?")],
        links: [L(1, "1.2", 2), L(1, "1.2", 1)],
        answer: A("Hai trong ba chữ: A (lục lạp), B (không bào), D (thành tế bào). Ví dụ: A và D.", "Any two of: A (chloroplast), B (vacuole), D (cell wall). For example A and D.",
          "Bài 1.2, ý 3: tế bào động vật không có thành tế bào, lục lạp và không bào lớn; ý 2: màng (C), tế bào chất và nhân (E) thì cả hai đều có. Vậy các phần chỉ có ở thực vật là A, B, D.",
          "Lesson 1.2, idea 3: animal cells have no cell wall, chloroplasts or large vacuole; idea 2: membrane (C), cytoplasm and nucleus (E) are in both. So the plant-only parts are A, B and D.") },
      { id: "d", marks: 1, ask: T("(d) Làm sao biết tế bào trong hình lấy từ lá chứ không phải từ rễ?", "(d) How can you tell that the cell in the diagram is from a leaf and not from a root?"),
        think: [T("Rễ nằm trong đất tối. Tế bào rễ có cần bộ phận nào để dùng ánh sáng không?", "Roots are in the dark soil. Do root cells need the part that uses light?")],
        links: [X(1, "1.3"), L(1, "1.3", 10)],
        answer: A("Tế bào có lục lạp (có màu xanh) – tế bào rễ không có lục lạp.", "It has chloroplasts (it is green) – root cells have none.",
          "Mở rộng 1.3: rễ nằm trong đất tối, không có ánh sáng để quang hợp, nên tế bào lông hút không có lục lạp; bài 1.3, ý 11: tế bào ở lá quang hợp. Tế bào trong hình có lục lạp nên nó từ lá. («Hình dạng khác» hay «không có lông hút» chưa đủ.)",
          "Going further 1.3: roots are in dark soil with no light for photosynthesis, so root hair cells have no chloroplasts; lesson 1.3, idea 11: leaf cells photosynthesise. This cell has chloroplasts, so it is from a leaf. ('Different shape' or 'no hair' are not enough.)"),
        scheme: [P("nó có lục lạp / diệp lục / có màu xanh", "it has chloroplasts / chlorophyll / it is green", ["chloroplast", "chlorophyll", "green", "lục lạp", "diệp lục", "xanh"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "CELLQ5", topic: T("Tế bào lót đường thở và khói thuốc lá", "Cells lining the airway and cigarette smoke"),
      stim: [SVG(Q5_AIRWAY, "Hai loại tế bào ở lớp lót đường dẫn khí vào phổi (vẽ lại theo đề).", "Two types of cell in the lining of the airway to the lungs (redrawn from the paper).")], items: [
      { id: "a", marks: 2, ask: T("(a) Khi hít khói thuốc lá, lông mao bị tổn thương và cơ thể tiết ra nhiều chất nhầy hơn hẳn. Điều này dẫn tới hậu quả gì?", "(a) When a person breathes in cigarette smoke, the cilia are damaged and much more mucus is made. What will be the consequences of this?"),
        think: [T("Bình thường lông mao làm gì với chất nhầy (bài 1.3, ý 8)? Nếu lông mao không quét được nữa thì sao?", "What do cilia normally do with the mucus (lesson 1.3, idea 8)? What if they can no longer sweep?"),
          T("Chất nhầy nhiều lên mà không được đưa đi – nó sẽ ở đâu, và đường thở sẽ ra sao?", "More mucus that is not moved away – where does it stay, and what happens to the airways?")],
        links: [L(1, "1.3", 7), X(1, "1.3"), L(1, "1.4", 3)],
        answer: A("Chất nhầy tích tụ lại trong đường thở vì lông mao không quét nó đi được; đường thở bị tắc một phần (hẹp lại), nên thở khó hơn (và người hút thuốc hay ho).",
          "Mucus builds up because the cilia cannot sweep it away; the airways become (partly) blocked / narrower, so breathing is more difficult (smokers often cough).",
          "Bài 1.3, ý 8: chất nhầy bẫy bụi và vi khuẩn, lông mao quét nó lên họng; Mở rộng 1.3: khói thuốc làm lông mao kém hoạt động nên chất nhầy tích tụ trong đường thở. Nhiều nhầy hơn + không được quét đi → đường thở bị chặn, khó thở. (Đáp án không chấp nhận «phổi bị tắc».)",
          "Lesson 1.3, idea 8: mucus traps dust and bacteria and the cilia sweep it up to the throat; Going further 1.3: smoke stops the cilia working, so mucus builds up in the airways. More mucus that is not swept away → blocked airways, harder breathing. ('The lungs will be blocked' is not accepted.)"),
        scheme: [P("chất nhầy tích tụ lại (lông mao không đẩy được)", "mucus builds up (the cilia cannot move it)",
            ["build", "collect", "cannot move", "can't move", "tích tụ", "đọng", "không quét"]),
          P("đường thở bị tắc / hẹp lại, thở khó hơn", "airways (partly) blocked / narrower, breathing more difficult",
            ["block", "narrow", "breath", "cough", "tắc", "hẹp", "khó thở", "ho"])] },
      { id: "c1", marks: 1, stim: [TXT("Hình dưới là một hạt nicotine (vẽ đơn giản): nó chứa nguyên tử của ba nguyên tố.", "The diagram shows a nicotine particle (simplified): it contains atoms of three elements."),
          SVG(Q5_NICOTINE, "Một hạt nicotine, vẽ đơn giản: nguyên tử C, H, N nối với nhau.", "A nicotine particle, simplified: C, H and N atoms linked together.")],
        ask: T("(c)(i) Nicotine là một hợp chất. Hình cho thấy điều đó như thế nào?", "(c)(i) Nicotine is a compound. How does the diagram show this?"),
        think: [T("«Có ba nguyên tố» chưa đủ – đề đã cho sẵn. Các nguyên tử khác loại ở đây đứng riêng hay gắn với nhau?", "'It has three elements' is not enough – the question already says so. Are the different atoms separate or joined?")],
        links: [L(2, "2.6", 0), L(2, "2.6", 6)],
        answer: A("Các nguyên tử của những nguyên tố khác nhau liên kết (gắn chặt) với nhau trong cùng một hạt.", "The atoms of different elements are joined (bonded) together in one particle.",
          "Bài 2.6, ý 1: hợp chất là chất có các loại nguyên tử khác nhau liên kết chặt với nhau; ý 7: sơ đồ hạt có các nguyên tử khác loại liên kết là hợp chất. Trong hình, C, H và N được nối với nhau trong một hạt.",
          "Lesson 2.6, idea 1: a compound has different types of atom joined tightly together; idea 7: a particle diagram with different atoms bonded means a compound. In the drawing C, H and N atoms are all joined in one particle."),
        scheme: [P("các nguyên tử/nguyên tố liên kết, gắn với nhau", "the atoms / elements are joined / bonded / combined",
          ["join", "bond", "combine", "linked", "attached", "liên kết", "gắn", "nối", "kết hợp"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "CELLQ6", topic: T("Tế bào sinh sản và sự kết hợp của chúng", "Reproductive cells and how they join"),
      stim: [TXT("Chọn từ trong hộp dưới đây để trả lời: cell division, digestion, fertilisation, foetus, genes, intestine, ovary, ovum (egg), sperm, testis, uterus.",
        "Choose words from this box: cell division, digestion, fertilisation, foetus, genes, intestine, ovary, ovum (egg), sperm, testis, uterus.")], stimShows: true, items: [
      { id: "a", marks: 1, stim: [SVG(Q6_A, "Tế bào A (vẽ lại theo đề).", "Cell A (redrawn from the paper).")],
        ask: T("(a)(i) Tế bào A tên là gì? Chọn từ trong hộp.", "(a)(i) What is the name of cell A? Choose from the box."),
        fields: [mc("", ["cell division", "digestion", "fertilisation", "foetus", "genes", "intestine", "ovary", "ovum (egg)", "sperm", "testis", "uterus"], 8)],
        think: [T("Tế bào A nhỏ, có đầu và một đuôi dài để bơi. Đọc Mở rộng 1.3.", "Cell A is small, with a head and a long tail for swimming. Read Going further 1.3.")],
        links: [X(1, "1.3")],
        answer: A("Tinh trùng (sperm).", "Sperm.", "Mở rộng 1.3: tinh trùng có đuôi để bơi tới trứng và đầu thuôn gọn. Tế bào A có đúng hai đặc điểm đó.",
          "Going further 1.3: a sperm has a tail to swim to the egg and a streamlined head. Cell A has exactly these features.") },
      { id: "b", marks: 1, stim: [SVG(Q6_B, "Tế bào B (vẽ lại theo đề).", "Cell B (redrawn from the paper).")],
        ask: T("(b)(i) Tế bào B tên là gì? Chọn từ trong hộp.", "(b)(i) What is the name of cell B? Choose from the box."),
        fields: [mc("", ["cell division", "digestion", "fertilisation", "foetus", "genes", "intestine", "ovary", "ovum (egg)", "sperm", "testis", "uterus"], 7)],
        think: [T("Tế bào B to, tròn, không có đuôi, đầy tế bào chất. Tế bào sinh sản nào của con cái trông như vậy?", "Cell B is large and round, with no tail and lots of cytoplasm. Which female reproductive cell looks like this?")],
        links: [X(1, "1.3")],
        answer: A("Trứng (ovum / egg).", "Ovum (egg).", "Mở rộng 1.3: trứng lớn, có nhiều tế bào chất làm nguồn dự trữ thức ăn, không bơi được. Tế bào B to, tròn, không đuôi – đó là trứng.",
          "Going further 1.3: the egg is large, with plenty of cytoplasm as a food store, and cannot swim. Cell B is large, round and has no tail – an egg.") },
      { id: "c", marks: 1, stim: [SVG(Q6_C, "Hình C (vẽ lại theo đề, không theo tỉ lệ).", "Diagram C (redrawn from the paper, not to scale).")],
        ask: T("(c) Hình C cho thấy quá trình nào? Chọn từ trong hộp.", "(c) What process is shown in C? Choose from the box."),
        fields: [mc("", ["cell division", "digestion", "fertilisation", "foetus", "genes", "intestine", "ovary", "ovum (egg)", "sperm", "testis", "uterus"], 2)],
        think: [T("Trong hình C, hai tế bào ở (a) và (b) đang làm gì với nhau?", "In C, what are the two cells from (a) and (b) doing?")],
        links: [X(1, "1.3")],
        answer: A("Sự thụ tinh (fertilisation).", "Fertilisation.", "Mở rộng 1.3: khi một tinh trùng kết hợp với một trứng, quá trình đó gọi là thụ tinh. Hình C vẽ tinh trùng đang chui vào trứng.",
          "Going further 1.3: when a sperm joins with an egg the process is called fertilisation. C shows a sperm entering the egg.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "CELLQ7", topic: T("Tinh trùng, vi khuẩn và tế bào ruột", "A sperm cell, a bacterium and an intestine cell"), items: [
      { id: "a", marks: 1, stim: [SVG(Q7_SPERM, "Tinh trùng (vẽ lại theo đề, nhãn như trên đề).", "A sperm cell (redrawn from the paper, labels as printed).")],
        ask: T("(a) Tinh trùng thích nghi với việc thụ tinh; nó dùng đuôi để bơi tới trứng. Nêu một cách thích nghi khác của nó.", "(a) Sperm cells are adapted for fertilisation; they use their tail to swim to an egg. Give one other way the sperm cell is adapted."),
        think: [T("Nhìn hình dạng phần đầu: nó tròn bè hay thuôn nhọn? Điều đó giúp gì khi bơi?", "Look at the shape of the head: round and wide, or slim and pointed? How does that help it swim?"),
          T("«Nó có nhân» chưa đủ – mọi tế bào đều có. Hãy tìm điều riêng của tinh trùng.", "'It has a nucleus' is not enough – most cells do. Find something special to sperm.")],
        links: [X(1, "1.3"), L(1, "1.3", 1)],
        answer: A("Nó có hình thuôn gọn (đầu nhọn) nên bơi dễ. (Cũng đúng: có rất ít tế bào chất, nên nhỏ và nhẹ; đầu có enzym.)",
          "It is streamlined (it has a pointed head), so it swims easily. (Also right: it has very little cytoplasm; there are enzymes in the head.)",
          "Bài 1.3, ý 2: tế bào chuyên hoá có cấu tạo giúp nó làm tốt chức năng; Mở rộng 1.3: tinh trùng có đầu thuôn gọn và đuôi để bơi tới trứng. Hình vẽ cho thấy đầu nhọn, thuôn và rất ít tế bào chất.",
          "Lesson 1.3, idea 2: a specialised cell's structure helps it do its job; Going further 1.3: a sperm has a streamlined head and a tail to swim to the egg. The drawing shows a pointed, streamlined head with little cytoplasm."),
        scheme: [P("thuôn gọn / đầu nhọn / ít tế bào chất / có enzym ở đầu", "streamlined / pointed head / little cytoplasm / enzymes in the head",
          ["streamline", "pointed", "little cytoplasm", "not much cytoplasm", "enzyme", "thuôn", "nhọn", "ít tế bào chất", "enzym"])] },
      { id: "b1", marks: 1, stim: [SVG(Q7_TWO, "Một vi khuẩn và một tế bào lót ruột (vẽ lại theo đề, không theo tỉ lệ).", "A bacterium and a cell from the inner lining of the intestine (redrawn, not to scale).")],
        ask: T("(b)(i) Vật chất di truyền nằm ở chỗ khác nhau thế nào trong vi khuẩn và trong tế bào lót ruột?", "(b)(i) What is the difference between where the genetic material is in the bacterium and in the intestine cell?"),
        think: [T("Tìm nhãn «chromosome(s)» trong mỗi hình. Nó có được bao quanh bởi một màng riêng không?", "Find the 'chromosome(s)' label in each drawing. Is it wrapped in its own membrane?")],
        links: [X(1, "1.2"), L(7, "7.1", 2)],
        answer: A("Ở vi khuẩn, vật chất di truyền nằm tự do trong tế bào chất (không có nhân); ở tế bào ruột, nó nằm trong nhân.",
          "In the bacterium it is loose in the cytoplasm (there is no nucleus); in the intestine cell it is inside a nucleus.",
          "Mở rộng 1.2: vi khuẩn là một tế bào không có nhân, vật chất di truyền nằm tự do trong tế bào chất; ở tế bào động vật và thực vật nó nằm trong nhân. Bài 7.1, ý 3: mỗi vi khuẩn chỉ là một tế bào.",
          "Going further 1.2: a bacterium is one cell with no nucleus, its genetic material loose in the cytoplasm; in animal and plant cells it is inside the nucleus. Lesson 7.1, idea 3: each bacterium is just one cell."),
        scheme: [P("vi khuẩn: trong tế bào chất / không có nhân; tế bào ruột: trong nhân", "bacterium: in the cytoplasm / no nucleus; intestine cell: inside a nucleus",
          ["nucleus", "cytoplasm", "not enclosed", "membrane", "nhân", "tế bào chất", "tự do"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Vật chất di truyền có chức năng gì trong một tế bào?", "(b)(ii) What is the function of the genetic material in a cell?"),
        think: [T("Vật chất di truyền nằm trong phần nào ở tế bào thực vật/động vật, và phần đó làm gì (bài 1.1, ý 4)?", "Where is it kept in plant and animal cells, and what does that part do (lesson 1.1, idea 4)?")],
        links: [X(1, "1.2"), L(1, "1.1", 3)],
        answer: A("Nó mang chỉ dẫn (thông tin) điều khiển tế bào – cho tế bào biết phải làm gì và quyết định đặc điểm của tế bào.",
          "It carries the instructions (information) that control the cell – it tells the cell what to do and decides its characteristics.",
          "Mở rộng 1.2: vật chất di truyền mang các chỉ dẫn điều khiển hoạt động của tế bào; bài 1.1, ý 4: nhân – nơi chứa nó – điều khiển tế bào.",
          "Going further 1.2: the genetic material carries the instructions that control what the cell does; lesson 1.1, idea 4: the nucleus, where it is kept, controls the cell."),
        scheme: [P("điều khiển tế bào / cho chỉ dẫn / truyền thông tin, quyết định đặc điểm", "controls the cell / gives instructions / passes on information, decides characteristics",
          ["control", "instruction", "tells the cell", "information", "characteristic", "reproduce", "điều khiển", "chỉ dẫn", "thông tin", "đặc điểm"])] },
      { id: "c", marks: 1, ask: T("(c) Tế bào lót ruột hấp thụ thức ăn đã tiêu hoá. Màng gấp nếp giúp chúng hấp thụ được nhiều nhất bằng cách nào?", "(c) Cells lining the intestine absorb digested food. How does the folded membrane help them absorb the most?"),
        think: [T("So sánh: một tờ giấy phẳng và cùng tờ giấy gấp nếp đặt trong một ô nhỏ – cái nào có nhiều bề mặt hơn?", "Compare a flat sheet with the same sheet folded into a small space – which has more surface?"),
          T("Tế bào lông hút và hồng cầu dùng cùng một mẹo (Mở rộng 1.3).", "Root hair cells and red blood cells use the same trick (Going further 1.3).")],
        links: [X(1, "1.3"), L(1, "1.3", 1)],
        answer: A("Các nếp gấp làm tăng diện tích bề mặt, nên tiếp xúc được nhiều thức ăn và hấp thụ được nhiều hơn.", "The folds give a large surface area, so more digested food can be absorbed.",
          "Mở rộng 1.3: phần kéo dài của tế bào lông hút và dạng đĩa lõm của hồng cầu làm tăng diện tích bề mặt, nên trao đổi/hấp thụ được nhiều hơn. Màng gấp nếp của tế bào ruột cũng tăng diện tích bề mặt như vậy.",
          "Going further 1.3: the long extension of a root hair cell and the dented disc of a red blood cell increase the surface area, so more can be absorbed. The folded membrane of the intestine cell increases its surface area in the same way."),
        scheme: [P("tăng diện tích bề mặt", "increases the surface area", ["surface", "area", "diện tích", "bề mặt"])] },
      { id: "d", marks: 1, ask: T("(d) Một nhóm tế bào lót ruột là một mô. Vì sao một số tinh trùng không phải là một mô?", "(d) A group of cells lining the intestine is a tissue. Why is a number of sperm cells not a tissue?"),
        think: [T("Đọc định nghĩa mô ở bài 1.4, ý 2: các tế bào trong mô phải làm gì cùng nhau?", "Read the definition in lesson 1.4, idea 2: what must the cells in a tissue do together?"),
          T("Mỗi tinh trùng bơi đi một mình. Chúng có cùng làm một việc như một nhóm không?", "Each sperm swims off on its own. Do they work as a group?")],
        links: [L(1, "1.4", 1)],
        answer: A("Vì các tinh trùng là những tế bào riêng lẻ, mỗi con hoạt động độc lập – chúng không cùng nhau làm một chức năng như một nhóm.",
          "Because they are separate, independent cells – they do not work together as a group to carry out one function.",
          "Bài 1.4, ý 2: mô là một nhóm tế bào giống nhau cùng làm việc với nhau để thực hiện một chức năng. Tế bào ruột cùng nhau hấp thụ thức ăn; mỗi tinh trùng lại bơi và làm việc một mình. («Chúng không dính vào nhau» chưa đủ điểm.)",
          "Lesson 1.4, idea 2: a tissue is a group of similar cells that work together to carry out a function. The intestine cells absorb food together; each sperm swims and works on its own. ('They are not joined together' is not enough.)"),
        scheme: [P("chúng hoạt động riêng lẻ / không cùng làm việc như một nhóm", "they work individually / do not work together as a group",
          ["individual", "independent", "not work together", "don't work together", "on its own", "alone", "riêng", "độc lập", "không cùng", "một mình"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "CELLQ8", topic: T("Một nhóm tế bào lót khoang miệng", "A group of cells from the lining of the mouth"),
      stim: [SVG(Q8_CHEEK, "Nhóm tế bào lót miệng, phần P như trên đề.", "A group of cells from the lining of the mouth, with part P as on the paper.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Ghi tên phần P và nêu chức năng của nó.", "(a)(i) Give the name and the function of part P."),
        think: [T("P là chấm tròn sẫm ở giữa mỗi tế bào. Nhớ lại tế bào má em nhuộm xanh methylen ở bài 1.2.", "P is the dark round dot in each cell. Remember the cheek cells stained with methylene blue in lesson 1.2."),
          T("Chức năng: bài 1.1, ý 4.", "For the function: lesson 1.1, idea 4.")],
        links: [L(1, "1.1", 3), L(1, "1.2", 4), X(1, "1.2")],
        answer: A("P là nhân (nucleus). Chức năng: điều khiển tế bào (chứa thông tin di truyền).", "P is the nucleus. Function: it controls the cell (it contains the genetic information).",
          "Bài 1.2, ý 5 và Mở rộng 1.2: khi nhuộm tế bào má, nhân bắt màu đậm và hiện rõ ở giữa tế bào; bài 1.1, ý 4: nhân điều khiển tế bào.",
          "Lesson 1.2, idea 5 and Going further 1.2: when cheek cells are stained the nucleus shows up darkly in the middle; lesson 1.1, idea 4: the nucleus controls the cell."),
        scheme: [P("tên: nhân", "name: nucleus", ["nucleus", "nuclei", "nhân"]),
          P("chức năng: điều khiển tế bào / chứa thông tin di truyền", "function: controls the cell / contains genetic information",
            ["control", "genetic", "chromosome", "tells the cell", "điều khiển", "di truyền"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Từ nào mô tả nhóm tế bào này? Chọn một.", "(a)(ii) Which word describes this group of cells? Choose one."),
        fields: [mc("", [T("hợp chất (compound)", "compound"), T("sinh vật (organism)", "organism"), T("cơ quan (organ)", "organ"), T("mô (tissue)", "tissue")], 3)],
        think: [T("Đây là nhiều tế bào giống nhau xếp cạnh nhau, cùng làm một việc. Theo thứ tự ở bài 1.4, ý 9, nó ở bậc nào?", "These are many similar cells side by side doing one job. Where is that on the ladder in lesson 1.4, idea 9?")],
        links: [L(1, "1.4", 1), L(1, "1.4", 8)],
        answer: A("Mô (tissue).", "Tissue.", "Bài 1.4, ý 2: một nhóm tế bào giống nhau cùng làm một chức năng là một mô; ý 9: tế bào → mô → cơ quan → hệ cơ quan → sinh vật. Một cơ quan gồm nhiều loại mô khác nhau, nên nhóm tế bào giống nhau này là mô.",
          "Lesson 1.4, idea 2: a group of similar cells working together for one function is a tissue; idea 9: cell → tissue → organ → organ system → organism. An organ is made of several different tissues, so this group of similar cells is a tissue.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "CELLQ9", topic: T("Sáu tế bào chuyên hoá A–F", "Six specialised cells A–F"),
      stim: [SVG(Q9_SIX, "Sáu tế bào A–F (vẽ lại theo đề, không theo tỉ lệ).", "Six cells A–F (redrawn from the paper, not to scale).")], items: [
      { id: "a1", marks: 1, distinct: true, ask: T("(a)(i) Ghi chữ cái của hai tế bào thực vật.", "(a)(i) Give the letters of the two plant cells."),
        fields: [txt(T("chữ 1", "letter 1"), "C", ["E"]), txt(T("chữ 2", "letter 2"), "E", ["C"])],
        think: [T("Tế bào thực vật có lớp ngoài dày, cứng giữ hình dạng. Ô nào vẽ tế bào có đường viền kép như vậy?", "Plant cells have a thick, stiff outer layer that keeps their shape. Which boxes show a cell with that double outline?"),
          T("Một tế bào thực vật có thể không có màu xanh – hãy nghĩ tới tế bào ở dưới đất.", "A plant cell need not be green – think of cells that live under the ground.")],
        links: [L(1, "1.3", 9), L(1, "1.3", 10), L(1, "1.1", 1)],
        answer: A("C và E (C là tế bào mô giậu, E là tế bào lông hút).", "C and E (C is a palisade cell, E is a root hair cell).",
          "Bài 1.3, ý 10–11: hai tế bào thực vật chuyên hoá là tế bào lông hút (ở rễ) và tế bào mô giậu (ở lá); bài 1.1, ý 2: thành tế bào giữ hình dạng. C và E đều có thành tế bào dày; A, B, D, F là tế bào động vật.",
          "Lesson 1.3, ideas 10–11: the two specialised plant cells are root hair cells (in roots) and palisade cells (in leaves); lesson 1.1, idea 2: the cell wall keeps the shape. C and E both have a thick wall; A, B, D and F are animal cells.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Tế bào thực vật nào trong hai tế bào đó có lục lạp? Ghi chữ cái.", "(a)(ii) Which one of these plant cells contains chloroplasts? Give the letter."),
        fields: [txt(T("chữ cái", "letter"), "C", [])],
        think: [T("Một tế bào ở lá, một tế bào ở rễ. Tế bào nào nhận được ánh sáng (Mở rộng 1.3)?", "One cell is from a leaf, one from a root. Which one gets light (Going further 1.3)?")],
        links: [L(1, "1.3", 10), X(1, "1.3")],
        answer: A("C (tế bào mô giậu).", "C (the palisade cell).", "Bài 1.3, ý 11: tế bào mô giậu ở lá quang hợp nên có nhiều lục lạp; Mở rộng 1.3: tế bào lông hút ở dưới đất tối nên không có lục lạp. Tế bào C có các hạt bầu dục nhỏ – đó là lục lạp.",
          "Lesson 1.3, idea 11: palisade cells in leaves photosynthesise, so they have many chloroplasts; Going further 1.3: root hair cells are in dark soil and have none. Cell C shows small oval bodies – the chloroplasts.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Nêu chức năng của lục lạp.", "(a)(iii) Give the function of chloroplasts."),
        think: [T("Lục lạp dùng ánh sáng để làm gì cho cây?", "What do chloroplasts use light for?")],
        links: [L(1, "1.1", 5), X(1, "1.1")],
        answer: A("Hấp thụ ánh sáng để quang hợp – tạo ra thức ăn (đường) cho cây.", "To absorb light for photosynthesis – to make food (sugar) for the plant.",
          "Bài 1.1, ý 6: lục lạp là nơi cây tạo ra thức ăn; Mở rộng 1.1: quang hợp cần ánh sáng và tạo ra đường.",
          "Lesson 1.1, idea 6: chloroplasts are where the plant makes food; Going further 1.1: photosynthesis needs light and makes sugar."),
        scheme: [P("hấp thụ ánh sáng / quang hợp / tạo thức ăn", "absorb light / photosynthesis / make food",
          ["light", "photosynthesis", "food", "sugar", "glucose", "starch", "ánh sáng", "quang hợp", "thức ăn", "đường"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Ghi chữ cái của tế bào có lông mao.", "(b)(i) Give the letter of the ciliated cell."),
        fields: [txt(T("chữ cái", "letter"), "A", [])],
        think: [T("Tìm tế bào có hàng sợi nhỏ li ti dọc một cạnh (bài 1.3, ý 7).", "Find the cell with a row of tiny threads along one edge (lesson 1.3, idea 7).")],
        links: [L(1, "1.3", 6)],
        answer: A("A (tế bào có lông mao).", "A (the ciliated cell).", "Bài 1.3, ý 7: tế bào có lông mao có những sợi nhỏ dọc một cạnh. Tế bào A có hàng sợi đó ở đầu trên.",
          "Lesson 1.3, idea 7: ciliated cells have tiny threads (cilia) along one edge. Cell A has that row of threads on its top edge.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Tế bào có lông mao nằm ở đâu trong cơ thể?", "(b)(ii) In which part of the body are ciliated cells found?"),
        think: [T("Bài 1.4, ý 4: mô biểu mô có lông mao lót những ống nào?", "Lesson 1.4, idea 4: which tubes does ciliated epithelium line?")],
        links: [L(1, "1.4", 3), L(1, "1.3", 7)],
        answer: A("Trong đường thở: khí quản và phế quản (các ống dẫn khí xuống phổi).", "In the airways: the windpipe (trachea) and bronchi – the tubes leading down to the lungs.",
          "Bài 1.4, ý 4: biểu mô có lông mao là mô động vật lót các ống dẫn xuống phổi. (Đáp án cũng nhận «phổi» và «ống dẫn trứng».)",
          "Lesson 1.4, idea 4: ciliated epithelium lines the tubes leading down to the lungs. (The scheme also accepts 'lungs' and 'oviduct'.)"),
        scheme: [P("khí quản / phế quản / đường thở (hoặc phổi, ống dẫn trứng)", "windpipe / trachea / bronchus / airways (or lungs, oviduct)",
          ["windpipe", "trachea", "airway", "bronch", "lung", "oviduct", "khí quản", "phế quản", "đường thở", "phổi", "ống dẫn trứng"])] },
      { id: "b3", marks: 1, ask: T("(b)(iii) Ở đó, tế bào có lông mao có chức năng gì?", "(b)(iii) What is the function of ciliated cells in this part of the body?"),
        think: [T("Bụi và vi khuẩn bị một chất dính bẫy lại. Lông mao làm gì với chất dính đó (bài 1.3, ý 8)?", "Dust and bacteria get trapped in a sticky substance. What do the cilia do with it (lesson 1.3, idea 8)?")],
        links: [L(1, "1.3", 7)],
        answer: A("Lông mao vẫy để quét chất nhầy (có bụi, vi khuẩn bị bẫy) lên họng, đưa nó ra khỏi đường thở.", "The cilia wave to sweep mucus (with trapped dust and bacteria) up and out of the airways.",
          "Bài 1.3, ý 8: chất nhầy bẫy bụi và vi khuẩn; lông mao quét nó lên phía sau miệng để nuốt đi. («Tự làm sạch» chưa đủ điểm.)",
          "Lesson 1.3, idea 8: mucus traps dust and bacteria; the cilia sweep it up to the back of the mouth to be swallowed. ('A self-cleaning mechanism' is not enough.)"),
        scheme: [P("di chuyển / quét chất nhầy (bụi, vi khuẩn) đi", "move / sweep the mucus (dust, bacteria) away", ["mucus", "bacteria", "dust", "sweep", "chất nhầy", "vi khuẩn", "bụi", "quét"])] },
      { id: "c", marks: 1, ask: T("(c) Ghi chữ cái của tế bào mang thông tin di truyền từ bố sang con.", "(c) Give the letter of the cell which carries genetic information from the father to the offspring."),
        fields: [txt(T("chữ cái", "letter"), "B", [])],
        think: [T("Tế bào sinh sản nào đến từ con đực? Nó có hình dạng gì đặc biệt?", "Which reproductive cell comes from the male? What special shape does it have?")],
        links: [X(1, "1.3")],
        answer: A("B (tinh trùng).", "B (the sperm cell).", "Mở rộng 1.3: tinh trùng và trứng mang thông tin di truyền từ bố mẹ sang con; tinh trùng (từ bố) có đầu thuôn và đuôi dài – đó là tế bào B.",
          "Going further 1.3: sperm and egg carry genetic information from parents to offspring; the sperm (from the father) has a streamlined head and a long tail – cell B.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "CELLQ10", topic: T("Trứng và tinh trùng của người", "A human egg and a human sperm"),
      stim: [SVG(Q10_CELLS, "Trứng và tinh trùng của người (vẽ lại theo đề, nhãn như trên đề).", "A human ovum (egg) and a human sperm (redrawn from the paper, labels as printed).")], items: [
      { id: "a", marks: 1, ask: T("(a) Trứng và tinh trùng là gì? Chọn một.", "(a) What are eggs and sperm? Choose one."),
        fields: [mc("", [T("động vật (animals)", "animals"), T("tế bào (cells)", "cells"), T("cơ quan (organs)", "organs")], 1)],
        think: [T("Mỗi cái có màng, tế bào chất và nhân. Theo bài 1.2, ý 2, những phần đó là của cái gì?", "Each has a membrane, cytoplasm and a nucleus. By lesson 1.2, idea 2, what has those parts?")],
        links: [L(1, "1.2", 1), L(1, "1.4", 8)],
        answer: A("Tế bào (cells).", "Cells.", "Bài 1.2, ý 2: tế bào động vật có màng, tế bào chất và nhân – trứng và tinh trùng đều có đủ. Bài 1.4, ý 9: cơ quan gồm nhiều mô, còn một sinh vật gồm nhiều cơ quan; trứng và tinh trùng chỉ là từng tế bào đơn lẻ.",
          "Lesson 1.2, idea 2: animal cells have a membrane, cytoplasm and a nucleus – egg and sperm both do. Lesson 1.4, idea 9: an organ is made of tissues and an organism of organs; an egg or a sperm is a single cell.") },
      { id: "b", marks: 1, stimShows: true, ask: T("(b) Tinh trùng dùng phần nào để bơi tới trứng?", "(b) Which part does a sperm use to swim towards an egg?"),
        fields: [txt(T("phần", "part"), "tail", ["tails", "the tail", "its tail", "flagellum", "đuôi", "cái đuôi"])],
        think: [T("Đọc nhãn trên hình tinh trùng: phần nào dài, mảnh, uốn lượn như để quẫy?", "Read the labels on the sperm: which part is long, thin and wavy, as if it lashes about?")],
        links: [X(1, "1.3")],
        answer: A("Đuôi (tail).", "The tail.", "Mở rộng 1.3: tinh trùng có đuôi để bơi tới trứng. Trên hình, đuôi là phần dài uốn lượn phía sau đầu.",
          "Going further 1.3: a sperm has a tail to swim to the egg. In the drawing it is the long wavy part behind the head.") },
      { id: "d", marks: 1, ask: T("(d) Tinh trùng kết hợp với trứng. Quá trình này gọi là gì? Chọn một.", "(d) A sperm joins with an egg. What is this process called? Choose one."),
        fields: [mc("", [T("sự lớn lên (growth)", "growth"), T("hô hấp (respiration)", "respiration"), T("sự thụ tinh (fertilisation)", "fertilisation"), T("dinh dưỡng (nutrition)", "nutrition")], 2)],
        think: [T("Ba từ trong danh sách là đặc trưng sống mà một sinh vật luôn thực hiện (bài 4.1). Từ nào chỉ việc hai tế bào kết hợp để bắt đầu một cơ thể mới? Xem Mở rộng 1.3.", "Three of the words are life processes that one organism carries out all the time (lesson 4.1). Which word means two cells joining to start a new organism? See Going further 1.3.")],
        links: [X(1, "1.3"), L(4, "4.1", 1)],
        answer: A("Sự thụ tinh (fertilisation).", "Fertilisation.", "Mở rộng 1.3: khi tinh trùng kết hợp với trứng, quá trình đó gọi là thụ tinh. Bài 4.1: lớn lên, hô hấp, dinh dưỡng là các đặc trưng sống khác.",
          "Going further 1.3: when a sperm joins with an egg, the process is called fertilisation. Lesson 4.1: growth, respiration and nutrition are other life processes.") }
    ] }
  ] });
})();
