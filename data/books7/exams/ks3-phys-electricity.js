// 📝 KS3 Physics topic questions (Access Tuition) — part "Electricity" (KS3-Electricity-QP/MS.pdf). Format: EXAM_GUIDE.md.
// Every question is retold in our own words; circuits are redrawn as plain SVG (currentColor). Keys follow the official mark scheme.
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

  const ONOFF = [T("sáng (on)", "on"), T("tắt (off)", "off")];
  const BRIGHT = [T("sáng hơn", "brighter"), T("mờ hơn", "dimmer"), T("không đổi", "no change"), T("tắt hẳn", "goes out")];
  const YESNO = [T("Đúng – đánh dấu", "Yes – tick it"), T("Không", "No")];
  // energy source / waste: the paper prints the word list or labels the battery, so these items carry stimShows
  const SRC = ["cell", "cells", "batteries", "pin", "bộ pin", "power supply", "power pack", "the battery", "the cells", "viên pin"];
  const HS = ["heat", "sound", "thermal", "nhiệt", "nhiệt năng", "năng lượng âm", "heat energy", "thermal energy", "sound energy", "âm thanh", "năng lượng âm thanh"];

  // ---- drawing helpers: a component sits on a wire; vertical parts are rotated, their letters are not ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 12) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const dot = function (x, y, r) { return "<circle cx='" + x + "' cy='" + y + "' r='" + (r || 2.6) + "' fill='currentColor' stroke='none'/>"; };
  const ring = function (x, y) { return "<circle cx='" + x + "' cy='" + y + "' r='2.4'/>"; };
  const sub = function (a, n) { return a + "<tspan font-size='8' dy='3'>" + n + "</tspan>"; };
  const HALF = { cell: 5, bat: 11, sw: 14, swc: 14, comb: 24, key: 18, buz: 8, pad: 12 };
  const half = function (c) { return c.r || HALF[c.t] || 10; };
  function shape(c, x, y) {
    const r = c.r || 10, k = r * 0.7, d = c.flip ? -1 : 1;
    switch (c.t) {
      case "lamp": return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'/>" + ln(x - k, y - k, x + k, y + k) + ln(x - k, y + k, x + k, y - k);
      case "cell": return ln(x - 3 * d, y - 11, x - 3 * d, y + 11) + ln(x + 3 * d, y - 6, x + 3 * d, y + 6, " stroke-width='3'");
      case "bat": return ln(x - 11, y - 11, x - 11, y + 11) + ln(x - 5, y - 6, x - 5, y + 6, " stroke-width='3'") + ln(x - 5, y, x + 5, y) +
        ln(x + 5, y - 11, x + 5, y + 11) + ln(x + 11, y - 6, x + 11, y + 6, " stroke-width='3'");
      case "sw": return dot(x - 14, y, 2) + dot(x + 14, y, 2) + ln(x - 14, y, x + 11, y - 11);
      case "swc": return dot(x - 14, y, 2) + dot(x + 14, y, 2) + ln(x - 14, y, x + 14, y);
      case "amm": case "mot": return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'/>";
      case "comb": return "<rect x='" + (x - 24) + "' y='" + (y - 7) + "' width='48' height='6' rx='2' fill='currentColor' fill-opacity='0.15'/>" +
        [-20, -14, -8, -2, 4, 10, 16, 22].map(function (o) { return ln(x + o, y - 1, x + o, y + 7, " stroke-width='1.2'"); }).join("");
      case "key": return "<circle cx='" + (x - 11) + "' cy='" + y + "' r='7' fill='currentColor' fill-opacity='0.15'/>" + ln(x - 4, y, x + 18, y, " stroke-width='3'") +
        ln(x + 10, y, x + 10, y + 5) + ln(x + 15, y, x + 15, y + 5);
      case "pad": return ring(x - 12, y) + ring(x + 12, y) + (c.closed
        ? "<rect x='" + (x - 20) + "' y='" + (y - 11) + "' width='40' height='6' fill='currentColor' fill-opacity='0.2'/>" + ln(x - 12, y - 5, x - 12, y - 2) + ln(x + 12, y - 5, x + 12, y - 2)
        : "<rect x='" + (x - 20) + "' y='" + (y - 22) + "' width='40' height='6' fill='currentColor' fill-opacity='0.2'/>" + ln(x - 12, y - 16, x - 12, y - 10) + ln(x + 12, y - 16, x + 12, y - 10));
      case "buz": return "<path d='M" + (x - 3) + "," + (y - 8) + " V" + (y + 8) + " M" + (x - 3) + "," + (y - 8) + " H" + (x + 2) + " A8,8 0 0 1 " + (x + 2) + "," + (y + 8) + " H" + (x - 3) + "' fill='currentColor' fill-opacity='0.15'/>";
    }
    return "";
  }
  const word = function (c, x, y) { return c.t === "amm" ? tx(x, y + 4, c.n ? sub("A", c.n) : "A", "middle", 11) : c.t === "mot" ? tx(x, y + 4, "M", "middle", 11) : ""; };
  function comp(c, x, y, vert) {
    let s = vert && c.t !== "buz" ? "<g transform='rotate(90 " + x + " " + y + ")'>" + shape(c, x, y) + "</g>" : shape(c, x, y);
    s += word(c, x, y);
    if (c.lab) s += tx(x + (c.dx != null ? c.dx : vert ? -16 : 0), y + (c.dy != null ? c.dy : vert ? 4 : -15), c.lab, c.dx != null || !vert ? "middle" : "end", 12);
    return s;
  }
  function hw(x1, x2, y, cs) {
    let s = "", p = x1;
    (cs || []).slice().sort(function (a, b) { return a.at - b.at; }).forEach(function (c) { s += ln(p, y, c.at - half(c), y) + comp(c, c.at, y, false); p = c.at + half(c); });
    return s + ln(p, y, x2, y);
  }
  function vw(x, y1, y2, cs) {
    let s = "", p = y1;
    (cs || []).slice().sort(function (a, b) { return a.at - b.at; }).forEach(function (c) { s += ln(x, p, x, c.at - half(c)) + comp(c, x, c.at, true); p = c.at + half(c); });
    return s + ln(x, p, x, y2);
  }
  const lamp = function (at, lab, more) { return Object.assign({ t: "lamp", at: at, lab: lab }, more || {}); };

  // Q1(d): (i) three cells the same way round; (ii) two cells facing each other
  const Q1_CELLS = SVG0(320, 70) + tx(10, 24, "(i)", null, 13) + hw(40, 160, 20, [{ t: "cell", at: 76 }, { t: "cell", at: 100 }, { t: "cell", at: 124 }]) +
    tx(170, 24, "(ii)", null, 13) + hw(200, 310, 20, [{ t: "cell", at: 248 }, { t: "cell", at: 262, flip: true }]) + "</svg>";
  const Q1_GIVEN = SVG0(200, 44) + hw(40, 160, 22, [{ t: "cell", at: 92 }, { t: "cell", at: 108 }]) + "</svg>";

  // Q2(a): four symbols numbered 1–4
  const Q2_SYMS = (function () {
    let s = SVG0(340, 60);
    s += hw(8, 76, 24, [{ t: "sw", at: 42 }]) + hw(92, 160, 24, [lamp(126)]) + hw(176, 244, 24, [{ t: "bat", at: 210 }]) + hw(260, 328, 24, [{ t: "amm", at: 294 }]);
    [42, 126, 210, 294].forEach(function (x, i) { s += tx(x, 54, String(i + 1), "middle", 13, true); });
    return s + "</svg>";
  })();
  const Q2_C1 = SVG0(300, 130) + hw(40, 260, 20, [{ t: "bat", at: 150 }]) + vw(260, 20, 110, [{ t: "amm", at: 65 }]) + vw(40, 20, 110, [lamp(65)]) +
    hw(40, 260, 110, [{ t: "sw", at: 110 }, lamp(185)]) + tx(150, 128, "circuit 1", "middle", 12, true) + "</svg>";
  const Q2_C2 = SVG0(300, 160) + hw(40, 260, 20, [{ t: "bat", at: 150 }]) + vw(40, 20, 135) + vw(260, 20, 135, [{ t: "amm", at: 48 }]) +
    hw(40, 260, 85, [{ t: "sw", at: 110 }, lamp(185)]) + hw(40, 260, 135, [{ t: "sw", at: 110 }, lamp(185)]) + dot(40, 85) + dot(260, 85) +
    tx(150, 155, "circuit 2", "middle", 12, true) + "</svg>";

  // Q3(a): four pictures of real circuits (holder with two cells, lamps on bases) and four diagrams P–S
  const bulbPic = function (x, y) {
    return "<ellipse cx='" + x + "' cy='" + y + "' rx='12' ry='4' fill='currentColor' fill-opacity='0.12'/>" + "<rect x='" + (x - 4) + "' y='" + (y - 9) + "' width='8' height='6'/>" +
      "<circle cx='" + x + "' cy='" + (y - 15) + "' r='6'/>" + "<path d='M" + (x - 2) + "," + (y - 10) + " l1,-4 l2,0 l1,4' stroke-width='0.8'/>" + dot(x - 12, y, 1.8) + dot(x + 12, y, 1.8);
  };
  const batPic = function (x, y) {
    return "<rect x='" + (x - 30) + "' y='" + (y + 2) + "' width='60' height='5' fill='currentColor' fill-opacity='0.12'/>" +
      "<rect x='" + (x - 27) + "' y='" + (y - 9) + "' width='25' height='11' rx='3'/><rect x='" + (x + 2) + "' y='" + (y - 9) + "' width='25' height='11' rx='3'/>" +
      dot(x - 32, y + 4, 1.8) + dot(x + 32, y + 4, 1.8);
  };
  const cv = function (a, b, c, d) { return "<path d='M" + a + " C" + b + " " + c + " " + d + "'/>"; };
  const Q3_PICS = (function () {
    let s = SVG0(340, 330);
    const ladder = function (ox, oy, ys) {   // lamps one above the other, each joined left-to-left and right-to-right
      let t = batPic(ox + 80, oy + 18);
      let pl = [ox + 48, oy + 22], pr = [ox + 112, oy + 22];
      ys.forEach(function (y, i) {
        const l = [ox + 68, oy + y], r = [ox + 92, oy + y];
        t += bulbPic(ox + 80, oy + y);
        const w = i === 0 ? 34 : 20;
        t += cv(pl.join(","), (pl[0] - w) + "," + (pl[1] + 10), (l[0] - w) + "," + (l[1] - 6), l.join(",")) + cv(pr.join(","), (pr[0] + w) + "," + (pr[1] + 10), (r[0] + w) + "," + (r[1] - 6), r.join(","));
        pl = l; pr = r;
      });
      return t;
    };
    s += ladder(0, 0, [60, 100, 140]);
    // picture 2: two lamps side by side joined to each other, a third lamp underneath across both
    s += batPic(250, 18) + bulbPic(222, 80) + bulbPic(278, 80) + bulbPic(250, 140);
    s += cv("218,22", "160,30", "190,80", "210,80") + cv("234,80", "240,72", "260,72", "266,80") + cv("290,80", "310,80", "330,30", "282,22") +
      cv("210,80", "180,110", "200,140", "238,140") + cv("290,80", "320,110", "300,140", "262,140");
    // picture 3: three lamps in one row
    s += batPic(80, 188) + bulbPic(45, 300) + bulbPic(80, 300) + bulbPic(115, 300);
    s += cv("48,192", "0,200", "0,300", "33,300") + cv("57,300", "60,292", "65,292", "68,300") + cv("92,300", "95,292", "100,292", "103,300") + cv("127,300", "170,300", "170,200", "112,192");
    s += ladder(170, 170, [70, 120]);
    s += tx(10, 18, "1", null, 14, true) + tx(180, 18, "2", null, 14, true) + tx(10, 188, "3", null, 14, true) + tx(180, 188, "4", null, 14, true);
    return s + ln(170, 0, 170, 330, " stroke-width='0.5' stroke-dasharray='3 3'") + ln(0, 168, 340, 168, " stroke-width='0.5' stroke-dasharray='3 3'") + "</svg>";
  })();
  const Q3_DIAG = (function () {
    let s = SVG0(340, 250);
    // P: three lamps in one loop
    s += hw(20, 150, 20, [{ t: "bat", at: 85 }]) + vw(20, 20, 90) + vw(150, 20, 90) + hw(20, 150, 90, [lamp(50), lamp(85), lamp(120)]) + tx(6, 14, "P", null, 13, true);
    // Q: two lamps on separate rungs
    s += hw(200, 300, 20, [{ t: "bat", at: 250 }]) + vw(200, 20, 100) + vw(300, 20, 100) + hw(200, 300, 60, [lamp(250)]) + hw(200, 300, 100, [lamp(250)]) +
      dot(200, 60) + dot(300, 60) + tx(186, 14, "Q", null, 13, true);
    // R: three lamps on separate rungs
    s += hw(30, 140, 130, [{ t: "bat", at: 85 }]) + vw(30, 130, 240) + vw(140, 130, 240) + [165, 203, 240].map(function (y) { return hw(30, 140, y, [lamp(85)]); }).join("") +
      dot(30, 165) + dot(140, 165) + dot(30, 203) + dot(140, 203) + tx(16, 124, "R", null, 13, true);
    // S: two lamps on one rung, one lamp on a second rung
    s += hw(195, 305, 130, [{ t: "bat", at: 250 }]) + vw(195, 130, 220) + vw(305, 130, 220) + hw(195, 305, 175, [lamp(228), lamp(272)]) + hw(195, 305, 220, [lamp(250)]) +
      dot(195, 175) + dot(305, 175) + tx(181, 124, "S", null, 13, true);
    return s + "</svg>";
  })();
  const Q3_B = SVG0(340, 150) + hw(15, 155, 30, [{ t: "bat", at: 85 }]) + vw(15, 30, 110) + vw(155, 30, 110) +
    hw(15, 155, 110, [lamp(45, "1", { dy: 26 }), lamp(85, "2", { dy: 26 }), lamp(125, "3", { dy: 26 })]) + tx(85, 146, "circuit A", "middle", 12, true) +
    hw(210, 310, 15, [{ t: "bat", at: 260 }]) + vw(210, 15, 120) + vw(310, 15, 120) +
    [50, 85, 120].map(function (y, i) { return hw(210, 310, y, [lamp(260, String(i + 1), { dx: -26, dy: -4 })]); }).join("") +
    dot(210, 50) + dot(310, 50) + dot(210, 85) + dot(310, 85) + tx(260, 146, "circuit B", "middle", 12, true) + "</svg>";

  // Q4(a): the three symbols, labelled as on the paper
  const Q4_SYMS = SVG0(330, 56) + hw(10, 100, 22, [{ t: "bat", at: 55 }]) + hw(120, 210, 22, [{ t: "mot", at: 165 }]) + hw(230, 320, 22, [{ t: "sw", at: 275 }]) +
    tx(55, 50, "battery", "middle") + tx(165, 50, "motor", "middle") + tx(275, 50, "switch", "middle") + "</svg>";

  // Q5: circuit 1 (lamps A–E, switch S), circuit 2 (comb and key), circuit 3 (three ammeters)
  const Q5_C1 = SVG0(340, 130) + hw(30, 310, 20, [{ t: "bat", at: 255 }]) + vw(30, 20, 100, [lamp(60, "A")]) + vw(95, 20, 100, [lamp(60, "B")]) +
    vw(200, 20, 100, [lamp(60, "D")]) + vw(310, 20, 100, [lamp(60, "E")]) + hw(30, 95, 100) + hw(95, 200, 100, [lamp(147, "C")]) +
    hw(200, 310, 100, [{ t: "sw", at: 255, lab: "S", dy: 20 }]) + dot(95, 20) + dot(95, 100) + dot(200, 20) + dot(200, 100) + tx(170, 124, "circuit 1", "middle", 12, true) + "</svg>";
  const Q5_C2 = SVG0(340, 190) + hw(20, 320, 30, [{ t: "bat", at: 100 }, lamp(180, "P")]) +
    hw(20, 320, 85, [{ t: "comb", at: 85, lab: "plastic comb", dy: 24 }, lamp(180, "Q"), { t: "sw", at: 260, lab: "switch 1", dy: 22 }]) +
    hw(20, 320, 150, [{ t: "key", at: 85, lab: "metal key", dy: 24 }, lamp(180, "R"), { t: "sw", at: 260, lab: "switch 2", dy: 22 }]) +
    vw(20, 30, 150) + vw(320, 30, 150) + dot(20, 85) + dot(320, 85) + tx(170, 186, "circuit 2", "middle", 12, true) + "</svg>";
  const Q5_C3 = SVG0(340, 130) + hw(30, 310, 20, [{ t: "bat", at: 170 }]) + vw(30, 20, 100, [{ t: "amm", at: 60, n: 1 }]) + vw(310, 20, 100, [{ t: "amm", at: 60, n: 3 }]) +
    hw(30, 310, 100, [lamp(100), { t: "amm", at: 170, n: 2 }, lamp(240)]) + tx(170, 124, "circuit 3", "middle", 12, true) + "</svg>";

  // Q6(a): two-way switch S at the top; its blade joins the middle wire (through R and the cells) to the right-hand wire
  const Q6_A = SVG0(300, 186) + hw(40, 136, 20) + ring(138, 20) + ring(162, 20) + hw(164, 260, 20) + dot(150, 46, 2) + ln(150, 46, 162, 22) +
    tx(150, 12, "S", "middle", 12, true) + vw(150, 46, 150, [lamp(78, "R", { dx: 18, dy: 4 }), { t: "bat", at: 118 }]) + vw(40, 20, 150) + vw(260, 20, 150) +
    hw(40, 260, 150, [lamp(95, "P", { dy: 28 }), lamp(205, "Q", { dy: 28 })]) + dot(150, 150) + "</svg>";
  // Q6(c): staircase light. Two wires run up the stairs; each two-way switch touches the inner (upper-left) or the outer wire.
  const stair = function (ox, oy, low, high, lab) {
    let s = hw(ox + 20, ox + 140, oy + 20, [lamp(ox + 80)]) + vw(ox + 20, oy + 20, oy + 135, [{ t: "cell", at: oy + 70 }]) + ln(ox + 20, oy + 135, ox + 42, oy + 135) +
      ln(ox + 140, oy + 20, ox + 140, oy + 38) + dot(ox + 42, oy + 135, 2) + dot(ox + 140, oy + 38, 2);
    const inLo = [ox + 60, oy + 112], outLo = [ox + 80, oy + 128], inHi = [ox + 112, oy + 58], outHi = [ox + 134, oy + 74];
    s += ln(inLo[0], inLo[1], inHi[0], inHi[1]) + ln(outLo[0], outLo[1], outHi[0], outHi[1]);
    [inLo, outLo, inHi, outHi].forEach(function (p) { s += ring(p[0], p[1]); });
    const lo = low === "in" ? inLo : outLo, hi = high === "in" ? inHi : outHi;
    s += ln(ox + 42, oy + 135, lo[0], lo[1] + 2) + ln(ox + 140, oy + 38, hi[0] + 1, hi[1] - 2);
    let st = "M" + (ox + 100) + "," + (oy + 145);
    for (let k = 0; k < 5; k++) st += " v-8 h8";
    s += "<path d='" + st + " V" + (oy + 145) + " Z' fill='currentColor' fill-opacity='0.15' stroke-width='0.8'/>";
    return s + tx(ox + 6, oy + 14, lab, null, 12, true);
  };
  const Q6_C = SVG0(330, 320) + stair(0, 0, "out", "out", "ví dụ / example: on") + stair(170, 0, "out", "in", "1") + stair(0, 165, "in", "out", "2") + stair(170, 165, "in", "in", "3") + "</svg>";

  // Q7: (a) S2 joins the point after S1 to the point between B and C; (b) lamps E and F with switches S3, S4, S5
  const Q7_A = SVG0(300, 150) + hw(30, 250, 20, [{ t: "bat", at: 80 }, { t: "sw", at: 140, lab: sub("S", 1), dy: 22 }]) + vw(30, 20, 120) + vw(250, 20, 120, [lamp(70, "D", { dx: 18, dy: 4 })]) +
    vw(190, 20, 120, [{ t: "sw", at: 70, lab: sub("S", 2) }]) + hw(30, 250, 120, [lamp(80, "A", { dy: 28 }), lamp(140, "B", { dy: 28 }), lamp(220, "C", { dy: 28 })]) +
    dot(190, 20) + dot(190, 120) + "</svg>";
  const Q7_B = SVG0(300, 150) + hw(30, 240, 20, [{ t: "bat", at: 75 }, lamp(130, "E", { dy: 28 })]) + vw(30, 20, 120) + vw(175, 20, 120, [lamp(55, "F", { dx: 18, dy: 4 }), { t: "sw", at: 95, lab: sub("S", 4) }]) +
    vw(240, 20, 120, [{ t: "sw", at: 70, lab: sub("S", 3), dx: 20, dy: 4 }]) + hw(30, 240, 120, [{ t: "sw", at: 100, lab: sub("S", 5), dy: 24 }]) + dot(175, 20) + dot(175, 120) + "</svg>";

  // Q8: torches. Two cells side by side joined by a spring at the bottom; the lamp sits on the left cell; the switch joins the lamp to the right cell.
  const torch = function (ox, opt) {
    let s = "<rect x='" + (ox + 20) + "' y='30' width='86' height='170' rx='4' stroke-width='2'/>";
    const cellPic = function (x, top) {
      return "<rect x='" + x + "' y='62' width='26' height='126' rx='3'/>" + "<rect x='" + x + "' y='" + (top === "+" ? 62 : 162) + "' width='26' height='26' fill='currentColor' fill-opacity='0.25' stroke='none'/>" +
        tx(x + 13, 80, top === "+" ? "+" : "−", "middle", 15) + tx(x + 13, 182, top === "+" ? "−" : "+", "middle", 15);
    };
    s += cellPic(ox + 32, "+") + cellPic(ox + 66, opt.bothUp ? "+" : "−");
    s += "<path d='M" + (ox + 40) + ",188 l4,6 l4,-6 l4,6 l4,-6 l4,6 l4,-6 l4,6 l4,-6 l4,6 l4,-6 l4,6' stroke-width='1.2'/>";
    s += "<circle cx='" + (ox + 45) + "' cy='34' r='13'/>" + "<rect x='" + (ox + 38) + "' y='46' width='14' height='12' fill='currentColor' fill-opacity='0.2'/>" + ln(ox + 45, 58, ox + 45, 62);
    s += opt.broken ? "<path d='M" + (ox + 40) + ",46 L" + (ox + 41) + ",34 l1,-3 M" + (ox + 50) + ",46 L" + (ox + 49) + ",34 l-1,-3' stroke-width='1'/>"
      : "<path d='M" + (ox + 40) + ",46 L" + (ox + 41) + ",34 l2,-3 l2,3 l2,-3 l2,3 L" + (ox + 50) + ",46' stroke-width='1'/>";
    s += "<path d='M" + (ox + 52) + ",52 H" + (ox + 74) + " V40'/>" + dot(ox + 74, 40, 2) + ln(ox + 74, 40, ox + 118, 34, " stroke-width='2'") + "<path d='M" + (ox + 79) + ",62 V52 H" + (ox + 84) + "'/>";
    if (opt.closed) s += ln(ox + 74, 40, ox + 84, 52, " stroke-width='2'");
    if (opt.strip) s += "<path d='M" + (ox + 78) + ",46 L" + (ox + 98) + ",44 Q" + (ox + 122) + ",44 " + (ox + 128) + ",62' stroke-width='2.6' stroke-opacity='0.6'/>";
    return s;
  };
  const Q8_A = SVG0(300, 210) + torch(30, {}) + ln(64, 26, 160, 12, " stroke-width='0.8'") + tx(164, 16, "bulb") + ln(110, 38, 160, 34, " stroke-width='0.8'") +
    tx(164, 38, "switch / switch contact") + ln(116, 54, 160, 60, " stroke-width='0.8'") + tx(164, 64, "switch contact") + ln(80, 120, 160, 110, " stroke-width='0.8'") +
    tx(164, 114, "battery") + ln(136, 170, 160, 170, " stroke-width='0.8'") + tx(164, 174, "plastic case") + "</svg>";
  const Q8_B = SVG0(330, 222) + torch(0, { broken: true, closed: true }) + tx(60, 218, "torch A", "middle", 12, true) + torch(170, { bothUp: true, closed: true }) + tx(230, 218, "torch B", "middle", 12, true) + "</svg>";
  const Q8_C = SVG0(300, 210) + torch(30, { strip: true }) + ln(158, 62, 190, 80, " stroke-width='0.8'") + tx(194, 84, "paper strip") + "</svg>";

  // Q9: two sets of tree lights. A: one loop of 11 lamps. B: 11 lamps, each on its own rung between two wires.
  const Q9_LIGHTS = (function () {
    let s = SVG0(340, 250);
    const ys = [50, 80, 110, 140, 170];
    s += tx(70, 12, "to mains plug", "middle", 11) + hw(30, 60, 24) + ring(63, 24) + ring(77, 24) + hw(80, 110, 24);
    s += vw(30, 24, 210, ys.map(function (y) { return lamp(y, null, { r: 9 }); })) + vw(110, 24, 210, ys.map(function (y) { return lamp(y, null, { r: 9 }); })) + hw(30, 110, 210, [lamp(70, null, { r: 9 })]);
    s += tx(70, 240, "circuit A", "middle", 12, true);
    s += tx(260, 12, "to mains plug", "middle", 11) + hw(210, 250, 24) + ring(253, 24) + ring(267, 24) + hw(270, 310, 24) + vw(210, 24, 214) + vw(310, 24, 214);
    for (let i = 0; i < 11; i++) { const y = 40 + i * 17.4; s += hw(210, 310, Math.round(y), [lamp(260, null, { r: 7 })]); }
    return s + tx(260, 240, "circuit B", "middle", 12, true) + "</svg>";
  })();

  // Q10: the heating element in the back window. A: one wire zigzags across; B: six strips between two side wires. X and Y mark the breaks.
  const Q10_EL = SVG0(340, 180) + hw(15, 160, 20, [{ t: "bat", at: 90 }]) + vw(160, 20, 150) + vw(15, 20, 56, [{ t: "sw", at: 36 }]) +
    "<path d='M15,56 H140 V70 H22 V84 H140 V98 H22 V112 H140 V126 H15 V150 H160' stroke-width='1.8'/>" + tx(26, 166, "X", "middle", 13, true) + ln(26, 155, 26, 150, " stroke-width='0.8'") +
    hw(190, 330, 20, [{ t: "bat", at: 260 }]) + vw(330, 20, 150) + vw(190, 20, 150, [{ t: "sw", at: 36 }]) +
    [56, 75, 94, 113, 132, 150].map(function (y) { return ln(190, y, 330, y, " stroke-width='1.8'"); }).join("") + tx(201, 166, "Y", "middle", 13, true) + ln(201, 155, 201, 150, " stroke-width='0.8'") +
    tx(88, 178, "circuit A", "middle", 12, true) + tx(260, 178, "circuit B", "middle", 12, true) + "</svg>";

  // Q11: symbol key and five alarm circuits A–E
  const Q11_KEY = SVG0(340, 120) + hw(10, 80, 40, [{ t: "pad", at: 45 }]) + tx(45, 62, "open pressure pad", "middle", 10) +
    hw(110, 180, 40, [{ t: "pad", at: 145, closed: true }]) + tx(145, 62, "closed pressure pad", "middle", 10) +
    ln(210, 40, 236, 40) + dot(236, 40, 2) + ln(236, 40, 262, 30) + ring(264, 30) + ring(264, 46) + ln(266, 30, 290, 30) + ln(266, 46, 290, 46) + tx(250, 66, "two-way switch", "middle", 10) +
    vw(80, 80, 112, [{ t: "buz", at: 96 }]) + tx(100, 100, "buzzer") + vw(230, 80, 112, [lamp(96, null, { r: 8 })]) + tx(246, 100, "lamp") + "</svg>";
  const alarm = function (ox, oy, padClosed, to, lab) {
    let s = vw(ox + 12, oy + 20, oy + 100, [{ t: "cell", at: oy + 60 }]) + hw(ox + 12, ox + (to ? 116 : 136), oy + 20, [{ t: "pad", at: ox + 55, closed: padClosed }]) + hw(ox + 12, ox + 136, oy + 100);
    if (to) {
      s += ln(ox + 116, oy + 20, ox + 116, oy + 34) + dot(ox + 116, oy + 34, 2) + ring(ox + 100, oy + 48) + ring(ox + 136, oy + 48);
      s += ln(ox + 116, oy + 34, to === "lamp" ? ox + 101 : ox + 135, oy + 46);
      s += vw(ox + 100, oy + 50, oy + 100, [lamp(oy + 74, null, { r: 9 })]) + vw(ox + 136, oy + 50, oy + 100, [{ t: "buz", at: oy + 74 }]);
    } else {
      s += vw(ox + 100, oy + 20, oy + 100, [lamp(oy + 60, null, { r: 9 })]) + vw(ox + 136, oy + 20, oy + 100, [{ t: "buz", at: oy + 60 }]) + dot(ox + 100, oy + 20);
    }
    return s + dot(ox + 100, oy + 100) + tx(ox + 74, oy + 120, lab, "middle", 13, true);
  };
  const Q11_C = SVG0(340, 400) + alarm(0, 10, false, "lamp", "A") + alarm(170, 10, true, "lamp", "B") + alarm(0, 140, true, "buzzer", "C") +
    alarm(170, 140, false, null, "D") + alarm(85, 270, true, null, "E") + "</svg>";
  const ALARM = [T("chỉ chuông kêu", "only the buzzer is on"), T("chỉ đèn sáng", "only the lamp is on"), T("cả chuông và đèn", "both the buzzer and the lamp are on"), T("không cái nào", "neither the buzzer nor the lamp is on")];
  const NAMES = [T("ampe kế", "ammeter"), T("công tắc", "switch"), T("động cơ", "motor"), T("bộ pin", "battery"), T("bóng đèn", "bulb")];
  const SP = [T("nối tiếp (series)", "series"), T("song song (parallel)", "parallel")];
  const PARTS = [T("công tắc", "the switch"), T("bóng đèn", "the bulb"), T("pin / bộ pin", "the cells / battery"), T("dây nối", "the wires")];

  ex.parts.push({ id: "electricity", order: 6, title: T("Điện", "Electricity"),
    paper: T("Giữ đủ 11 câu. Ảnh trên đề (Ben, chiếc quạt, ô tô) được kể lại bằng lời; mạch song song, công tắc hai chiều và pin lắp ngược có thêm ý ở «Mở rộng» bài 9.2 và 9.5.",
      "All 11 questions kept. The photos (Ben, the fan, the car) are retold in words; parallel circuits, two-way switches and reversed cells have extra notes in Going further 9.2 and 9.5."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "ELCQ1", topic: T("Mạch nối tiếp của Ben: hai pin, một bóng đèn, một công tắc", "Ben's series circuit: two cells, a bulb and a switch"),
      stim: [TXT("Ben lắp một mạch nối tiếp gồm hai pin giống nhau, một bóng đèn và một công tắc để bật, tắt đèn.", "Ben builds a series circuit with two identical cells, a bulb and a switch to turn the bulb on and off.")], items: [
      { id: "a", marks: 3, stim: [SVG(Q1_GIVEN, "Hai pin đã được vẽ sẵn trên đề.", "The two cells are already drawn on the paper.")],
        ask: T("(a) Vẽ sơ đồ mạch của Ben bằng đúng kí hiệu (hai pin đã vẽ sẵn).", "(a) Draw a circuit diagram of Ben's circuit with the correct symbols (the cells are drawn for you)."),
        think: [T("Mạch có những linh kiện nào? Mỗi linh kiện có kí hiệu chuẩn nào (bài 9.2)?", "Which components are in the circuit? What is the standard symbol for each (lesson 9.2)?"),
          T("«Nối tiếp» nghĩa là tất cả nằm trên một vòng duy nhất, không rẽ nhánh. Công tắc vẽ ở trạng thái nào thì chắc chắn được chấm?", "'Series' means everything sits on one single loop with no branches. Which way should you draw the switch to be safe?")],
        links: [L(9, "9.2", 2), L(9, "9.2", 6), L(9, "9.5", 0)],
        answer: A("Một vòng khép kín: hai pin → công tắc mở (đường nghiêng) → bóng đèn (vòng tròn có dấu ×) → trở về pin, dây vẽ thẳng, không hở.",
          "One closed loop: the two cells → an open switch (a tilted line) → a bulb (a circle with a cross) → back to the cells, straight wires, no gaps.",
          "Bài 9.2, ý 3: mỗi linh kiện có kí hiệu chuẩn; ý 7: không để hở nét, không vẽ dây xuyên qua kí hiệu. Bài 9.5, ý 1: mạch nối tiếp có một vòng duy nhất. Đáp án chấm vẽ công tắc ở trạng thái mở (vẽ công tắc đóng không được điểm).",
          "Lesson 9.2, idea 3: each component has a standard symbol; idea 7: no gaps, no wire through a symbol. Lesson 9.5, idea 1: a series circuit is one single loop. The mark scheme wants the switch drawn open (a closed switch is not accepted)."),
        scheme: [P("kí hiệu bóng đèn đúng (vòng tròn có dấu ×)", "correct bulb symbol (circle with a cross)", ["bulb", "lamp", "cross", "bóng đèn", "đèn", "dấu ×", "vòng tròn"]),
          P("kí hiệu công tắc mở đúng", "correct open switch symbol", ["switch", "open", "công tắc", "mở"]),
          P("pin, công tắc, đèn nằm trên một vòng nối tiếp (thứ tự nào cũng được)", "cells, switch and bulb on one series loop (any order)", ["series", "loop", "nối tiếp", "một vòng", "vòng kín"])] },
      { id: "b", marks: 1, ask: T("(b) Bộ phận nào trong mạch cung cấp năng lượng?", "(b) Which part of the circuit supplies the energy?"),
        fields: [mc("", PARTS, 2)],
        think: [T("Bộ phận nào dự trữ năng lượng hoá học và «đẩy» electron chạy quanh mạch?", "Which part stores chemical energy and 'pushes' the electrons round the circuit?")],
        links: [L(9, "9.1", 1), L(9, "9.2", 3)],
        answer: A("Hai pin (bộ pin) cung cấp năng lượng.", "The cells (battery) supply the energy.",
          "Bài 9.1, ý 2: pin dự trữ năng lượng hoá học; bài 9.2, ý 4: pin cung cấp năng lượng để dòng điện chạy. Công tắc, đèn và dây không có kho năng lượng.",
          "Lesson 9.1, idea 2: a cell stores chemical energy; lesson 9.2, idea 4: the cell supplies the energy that makes the current flow. The switch, bulb and wires store none.") },
      { id: "c", marks: 1, ask: T("(c) Ben mắc thêm một bóng đèn giống hệt, nối tiếp. Độ sáng của bóng đèn thứ nhất thay đổi thế nào?", "(c) Ben adds another identical bulb in series. How does the brightness of the first bulb change?"),
        fields: [mc("", BRIGHT, 1)],
        think: [T("Thêm một đèn vào mạch nối tiếp thì electron chạy nhanh lên hay chậm đi? Dòng điện tăng hay giảm?", "Adding a bulb in series: do the electrons speed up or slow down? Does the current go up or down?")],
        links: [L(9, "9.5", 8), L(9, "9.5", 9)],
        answer: A("Bóng thứ nhất mờ hơn (dimmer).", "The first bulb becomes dimmer.",
          "Bài 9.5, ý 9: thêm một đèn làm electron chậm lại trên toàn mạch, dòng điện giảm và các đèn mờ hơn. Đáp án cần một câu so sánh: «mờ hơn», không phải «mờ».",
          "Lesson 9.5, idea 9: adding a lamp slows the electrons all round the circuit, the current falls and the lamps are dimmer. The mark needs a comparison: 'dimmer', not just 'dim'.") },
      { id: "d", marks: 2, stim: [SVG(Q1_CELLS, "Hai cách lắp pin khác nhau vào mạch của Ben.", "Two different sets of cells put into Ben's circuit.")],
        ask: T("(d) Độ sáng của bóng đèn thay đổi thế nào khi lắp vào mạch của Ben (i) bộ pin thứ nhất, (ii) bộ pin thứ hai?", "(d) How does the brightness of the bulbs change when Ben's circuit gets (i) the first set of cells, (ii) the second set?"),
        fields: [mc("(i)", BRIGHT, 0), mc("(ii)", BRIGHT, 3)],
        think: [T("Đếm số pin ở (i) và so với hai pin lúc đầu. Thêm pin thì dòng điện thế nào (bài 9.5)?", "Count the cells in (i) and compare with Ben's two. What does adding a cell do to the current (lesson 9.5)?"),
          T("Ở (ii), vạch dài là cực +. Hai pin có quay cùng chiều không? Nếu chúng đẩy electron ngược chiều nhau thì sao?", "In (ii) the long line is +. Do the two cells face the same way? What if they push the electrons in opposite directions?")],
        links: [L(9, "9.5", 6), X(9, "9.2"), X(9, "9.5")],
        answer: A("(i) Sáng hơn (ba pin thay vì hai). (ii) Đèn tắt hẳn – hai pin lắp ngược chiều nhau nên triệt tiêu.", "(i) Brighter (three cells instead of two). (ii) The bulbs go out – the two cells face opposite ways and cancel.",
          "Bài 9.5, ý 7: thêm pin làm dòng điện tăng nên đèn sáng hơn. Mở rộng 9.2: vạch dài là cực +; Mở rộng 9.5: hai pin giống nhau lắp ngược chiều thì đẩy electron ngược nhau, mạch không có dòng điện, đèn không sáng.",
          "Lesson 9.5, idea 7: adding a cell increases the current, so the bulb is brighter. Going further 9.2: the long line is +; Going further 9.5: two identical cells facing opposite ways push the electrons against each other, there is no current and the bulb does not light.") }
    ] },
    // ---------------- Q2 ----------------
    { id: "ELCQ2", topic: T("Kí hiệu mạch điện và hai mạch của Fred", "Circuit symbols and Fred's two circuits"), items: [
      { id: "a", marks: 3, stim: [SVG(Q2_SYMS, "Bốn kí hiệu mạch điện, đánh số 1–4.", "Four circuit symbols, numbered 1–4.")],
        ask: T("(a) Nối mỗi kí hiệu 1–4 với đúng tên (có 5 tên, một tên thừa).", "(a) Match each symbol 1–4 to its correct name (there are five names, one is spare)."),
        fields: [mc("1", NAMES, 1), mc("2", NAMES, 4), mc("3", NAMES, 3), mc("4", NAMES, 0)],
        think: [T("Kí hiệu nào có một đoạn dây nghiêng, có thể nhấc lên? Kí hiệu nào là vòng tròn có dấu ×, vòng tròn có chữ?", "Which symbol has a tilted line that can lift up? Which is a circle with a cross, and which a circle with a letter?"),
          T("Hai cặp vạch dài–ngắn liền nhau là gì? Tên nào không có kí hiệu ở đây?", "What are two long–short pairs side by side? Which name has no symbol here?")],
        links: [L(9, "9.2", 2), L(9, "9.2", 3), X(9, "9.2")],
        answer: A("1 – công tắc (switch); 2 – bóng đèn (bulb); 3 – bộ pin (battery); 4 – ampe kế (ammeter). «Động cơ» là tên thừa.", "1 – switch; 2 – bulb; 3 – battery; 4 – ammeter. 'Motor' is the spare name.",
          "Bài 9.2, ý 3–4: kí hiệu chuẩn của công tắc, bóng đèn, pin và ampe kế (vòng tròn có chữ A); Mở rộng 9.2: bộ pin là vài pin vẽ liền nhau, động cơ là vòng tròn có chữ M – không có ở đây.",
          "Lesson 9.2, ideas 3–4: the standard symbols for a switch, a bulb, cells and an ammeter (a circle with an A); Going further 9.2: a battery is a few cells drawn together, a motor is a circle with an M – not shown here.") },
      { id: "b", marks: 1, stimShows: true, stim: [SVG(Q2_C1, "Mạch 1 của Fred.", "Fred's circuit 1.")],
        ask: T("(b) Gọi tên bộ phận là nguồn năng lượng của mạch 1.", "(b) Name the part that is the energy source for circuit 1."),
        fields: [txt("", "battery", SRC)],
        think: [T("Tìm kí hiệu có các cặp vạch dài–ngắn. Đề đã cho tên của nó ở câu (a).", "Find the symbol made of long–short line pairs. Its name is already in the list in (a)."),
          T("Bộ phận đó dự trữ dạng năng lượng nào?", "What kind of energy does that part store?")],
        links: [L(9, "9.1", 1), L(9, "9.2", 3)],
        answer: A("Bộ pin (battery) – cũng được chấm đúng: pin (cell, cells).", "The battery – 'cell' or 'cells' is also accepted.",
          "Bài 9.1, ý 2: pin dự trữ năng lượng hoá học, bộ pin gồm hai hay nhiều pin; bài 9.2, ý 4: pin cung cấp năng lượng cho dòng điện. Trên mạch 1, kí hiệu đó nằm ở cạnh trên.",
          "Lesson 9.1, idea 2: a cell stores chemical energy and a battery is two or more cells; lesson 9.2, idea 4: the cell supplies the energy for the current. In circuit 1 that symbol is on the top side.") },
      { id: "c", marks: 1, stim: [SVG(Q2_C2, "Mạch 2 của Fred (mạch 1 ở câu b).", "Fred's circuit 2 (circuit 1 is in part b).")],
        ask: T("(c) Mỗi mạch 1 và 2 là mạch nối tiếp hay song song?", "(c) Is each of circuit 1 and circuit 2 a series or a parallel circuit?"),
        fields: [mc("circuit 1", SP, 0), mc("circuit 2", SP, 1)],
        think: [T("Lấy ngón tay đi vòng quanh mạch, bắt đầu từ cạnh trên. Có chỗ nào đường đi tách làm hai không?", "Trace a finger around the circuit, starting at the top side. Is there anywhere the path splits in two?"),
          T("Một vòng duy nhất là một kiểu; nhiều nhánh, mỗi nhánh một đường riêng là kiểu kia.", "One single loop is one kind; several branches, each its own path, is the other.")],
        links: [L(9, "9.5", 0), X(9, "9.5")],
        answer: A("Mạch 1: nối tiếp (series). Mạch 2: song song (parallel).", "Circuit 1: series. Circuit 2: parallel.",
          "Bài 9.5, ý 1: mạch nối tiếp có một vòng duy nhất – mạch 1 như vậy. Mở rộng 9.5: mạch song song có nhiều nhánh – mạch 2 tách thành hai nhánh, mỗi nhánh một công tắc và một đèn.",
          "Lesson 9.5, idea 1: a series circuit is one single loop – that is circuit 1. Going further 9.5: a parallel circuit has several branches – circuit 2 splits into two branches, each with a switch and a lamp.") },
      { id: "d", marks: 1, ask: T("(d) Dây nối trong mạch điện thường làm bằng kim loại nào?", "(d) Which metal are the wires in electric circuits usually made of?"),
        fields: [mc("", [T("sắt", "iron"), T("đồng", "copper"), T("chì", "lead"), T("kẽm", "zinc")], 1)],
        think: [T("Dây cần dẫn điện rất tốt mà không quá đắt. Bài 9.4 nói dây điện trong nhà và trường học làm bằng gì?", "A wire must conduct very well but not cost too much. What does lesson 9.4 say home and school wiring is made of?")],
        links: [L(9, "9.4", 2), L(9, "9.4", 3)],
        answer: A("Đồng (copper). Đáp án cũng nhận nhôm hoặc vàng, nhưng không nhận kim loại khác.", "Copper. The mark scheme also accepts aluminium or gold, but no other metal.",
          "Bài 9.4, ý 3: mọi kim loại đều dẫn điện; ý 4: dây điện trong nhà và trường học chủ yếu bằng đồng có vỏ nhựa.",
          "Lesson 9.4, idea 3: all metals conduct electricity; idea 4: wiring in homes and schools is mainly copper with a plastic coat.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "ELCQ3", topic: T("Mạch thật và sơ đồ mạch; khi một bóng đèn hỏng", "Real circuits and circuit diagrams; when one bulb breaks"), items: [
      { id: "a", marks: 2, stim: [SVG(Q3_PICS, "Bốn mạch thật 1–4: hộp hai pin ở trên, các bóng đèn có hai chốt nối hai bên đế.", "Four real circuits 1–4: a holder with two cells at the top; each bulb has a terminal on each side of its base."),
          SVG(Q3_DIAG, "Bốn sơ đồ mạch P, Q, R, S (đề không ghi chữ, các chữ do mình đặt).", "Four circuit diagrams P, Q, R, S (the letters are ours, the paper has none).")],
        ask: T("(a) Nối mỗi mạch thật 1–4 với sơ đồ mạch đúng của nó.", "(a) Match each real circuit 1–4 to its correct circuit diagram."),
        fields: [mc("1", ["P", "Q", "R", "S"], 2), mc("2", ["P", "Q", "R", "S"], 3), mc("3", ["P", "Q", "R", "S"], 0), mc("4", ["P", "Q", "R", "S"], 1)],
        think: [T("Trước hết đếm số bóng đèn trong mỗi hình và mỗi sơ đồ.", "First count the bulbs in each picture and each diagram."),
          T("Với mỗi bóng, xem hai chốt của nó nối tới đâu: nối thẳng về hai đầu pin (mỗi bóng một đường riêng), hay nối vào bóng bên cạnh?", "For each bulb, follow its two terminals: do they go straight back to the two ends of the cells (each bulb its own path), or on to the next bulb?")],
        links: [L(9, "9.2", 0), X(9, "9.2"), X(9, "9.5")],
        answer: A("1 → R; 2 → S; 3 → P; 4 → Q.", "1 → R; 2 → S; 3 → P; 4 → Q.",
          "Bài 9.2, ý 1: cùng một mạch có thể vẽ bằng hình hoặc bằng sơ đồ; Mở rộng 9.2: hai cách vẽ đúng nếu linh kiện nối với nhau theo cùng một cách. Hình 3: ba bóng nối liền nhau thành một vòng (P). Hình 1 và 4: mỗi bóng nối thẳng về hai đầu pin – ba nhánh (R) và hai nhánh (Q). Hình 2: hai bóng nối liền nhau trên một nhánh, bóng thứ ba ở nhánh riêng (S).",
          "Lesson 9.2, idea 1: a circuit can be shown as a drawing or a diagram; Going further 9.2: two drawings match if the components are joined the same way. Picture 3: three bulbs one after another in a loop (P). Pictures 1 and 4: each bulb joined straight back to the cells – three branches (R) and two branches (Q). Picture 2: two bulbs joined to each other on one branch, the third on its own branch (S).") },
      { id: "b", marks: 2, stim: [SVG(Q3_B, "Mạch A và mạch B; trong mỗi mạch, bóng 1 bị hỏng và tắt.", "Circuit A and circuit B; in each, bulb 1 breaks and goes off.")],
        ask: T("(b) Trong mỗi mạch, bóng 1 bị hỏng và tắt. Bóng 2 và bóng 3 sáng hay tắt?", "(b) In each circuit bulb 1 breaks and goes off. Are bulbs 2 and 3 on or off?"),
        fields: [mc("A · 2", ONOFF, 1), mc("A · 3", ONOFF, 1), mc("B · 2", ONOFF, 0), mc("B · 3", ONOFF, 0)],
        think: [T("Bóng hỏng giống như một chỗ hở trên dây. Ở mạch A, electron còn đường nào để đi vòng về pin không?", "A broken bulb is like a gap in the wire. In circuit A, is there still any path for electrons back to the cells?"),
          T("Ở mạch B, bóng 2 và bóng 3 có nằm trên đường đi qua bóng 1 không?", "In circuit B, are bulbs 2 and 3 on the path that goes through bulb 1?")],
        links: [L(9, "9.1", 8), X(9, "9.5")],
        answer: A("Mạch A: bóng 2 tắt, bóng 3 tắt. Mạch B: bóng 2 sáng, bóng 3 sáng.", "Circuit A: bulb 2 off, bulb 3 off. Circuit B: bulb 2 on, bulb 3 on.",
          "Bài 9.1, ý 9: mạch hở một chỗ thì mọi electron ngừng chạy – mạch A là một vòng nên cả vòng tắt. Mở rộng 9.5: trong mạch song song, một nhánh hở thì các nhánh khác vẫn có dòng điện – ở mạch B bóng 2 và 3 vẫn sáng.",
          "Lesson 9.1, idea 9: a gap anywhere stops all the electrons – circuit A is one loop, so everything goes off. Going further 9.5: in a parallel circuit a broken branch leaves the other branches working – in circuit B bulbs 2 and 3 stay on.") },
      { id: "c", marks: 1, ask: T("(c) Bộ phận nào cung cấp năng lượng cho mỗi mạch?", "(c) Which part provides the energy for each circuit?"),
        fields: [mc("", PARTS, 2)],
        think: [T("Trong cả hai mạch, bộ phận nào có kho năng lượng hoá học?", "In both circuits, which part has a store of chemical energy?")],
        links: [L(9, "9.1", 1), L(9, "9.2", 3)],
        answer: A("Pin / bộ pin (cells, battery).", "The cells (battery).",
          "Bài 9.1, ý 2 và bài 9.2, ý 4: pin dự trữ năng lượng hoá học và cung cấp năng lượng để dòng điện chạy.",
          "Lesson 9.1, idea 2 and lesson 9.2, idea 4: cells store chemical energy and supply the energy that makes the current flow.") },
      { id: "d", marks: 1, ask: T("(d) Vì sao dây nối trong mạch được làm bằng đồng? Chọn một lí do.", "(d) Why is copper used for wires in a circuit? Choose one reason."),
        fields: [mc("", [T("Đồng không bị nam châm hút", "Copper does not stick to a magnet"), T("Đồng là kim loại màu nâu", "Copper is a brown metal"),
          T("Đồng dẫn điện tốt", "Copper is a good conductor of electricity"), T("Đồng dẫn nhiệt tốt", "Copper is a good conductor of heat")], 2)],
        think: [T("Một sợi dây trong mạch phải làm việc gì? Lí do nào gắn với việc đó, lí do nào đúng nhưng không liên quan?", "What job does a wire in a circuit do? Which reason is about that job, and which are true but beside the point?")],
        links: [L(9, "9.4", 0), L(9, "9.4", 2)],
        answer: A("Đồng dẫn điện tốt (Copper is a good conductor of electricity).", "Copper is a good conductor of electricity.",
          "Bài 9.4, ý 1: vật dẫn điện cho dòng điện chạy qua; ý 3: dây dẫn điện được làm bằng kim loại. Dây phải cho dòng điện chạy qua dễ dàng – màu sắc, nam châm hay dẫn nhiệt không phải lí do.",
          "Lesson 9.4, idea 1: a conductor lets current flow through it; idea 3: wires are made of metal. A wire must let current through easily – colour, magnets or heat are not the reason.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "ELCQ4", topic: T("Chiếc quạt cầm tay của Susan", "Susan's small hand-held fan"),
      stim: [TXT("Susan có một chiếc quạt nhỏ. Khi bật công tắc, một động cơ (motor) làm cánh quạt quay để thổi gió.", "Susan has a small fan. When she switches it on, a motor turns the blades to blow air.")], items: [
      { id: "a", marks: 1, stim: [SVG(Q4_SYMS, "Ba kí hiệu đề cho.", "The three symbols given on the paper.")],
        ask: T("(a) Dùng ba kí hiệu này, vẽ sơ đồ mạch nối tiếp cho chiếc quạt.", "(a) Using these three symbols, draw a series circuit diagram for the fan."),
        think: [T("«Nối tiếp»: ba kí hiệu nằm trên một vòng khép kín, không rẽ nhánh. Thứ tự có quan trọng không?", "'Series': the three symbols on one closed loop, no branches. Does the order matter?")],
        links: [L(9, "9.2", 6), L(9, "9.5", 0), X(9, "9.2")],
        answer: A("Một vòng kín gồm kí hiệu nguồn (vạch dài–ngắn), động cơ (vòng tròn có M) và công tắc, nối nối tiếp.", "One closed loop with the battery symbol, the motor (circle with M) and the switch, all in series.",
          "Bài 9.2, ý 7: vẽ sơ đồ không để hở nét; bài 9.5, ý 1: nối tiếp là một vòng duy nhất; Mở rộng 9.2: động cơ là vòng tròn có chữ M. Cả ba kí hiệu phải vẽ đúng và nằm trên một vòng.",
          "Lesson 9.2, idea 7: no gaps in the diagram; lesson 9.5, idea 1: series means one single loop; Going further 9.2: a motor is a circle with an M. All three symbols must be correct and on one loop."),
        scheme: [P("ba kí hiệu đúng, nối thành một vòng nối tiếp kín", "all three correct symbols joined in one closed series loop", ["series", "loop", "closed", "nối tiếp", "vòng kín", "một vòng"])] },
      { id: "b1", marks: 1, stimShows: true, ask: T("(b)(i) Bộ phận nào cung cấp năng lượng cho mạch?", "(b)(i) Which part provides energy for the circuit?"),
        fields: [txt("", "battery", SRC)],
        think: [T("Trong ba kí hiệu ở câu (a), cái nào là kho năng lượng hoá học?", "Of the three symbols in (a), which one is a store of chemical energy?")],
        links: [L(9, "9.1", 1), L(9, "9.2", 3)],
        answer: A("Bộ pin (battery) – pin (cell) cũng đúng.", "The battery – 'cells' is also right.",
          "Bài 9.1, ý 2: pin dự trữ năng lượng hoá học; bài 9.2, ý 4: pin cung cấp năng lượng cho dòng điện. Động cơ dùng năng lượng, công tắc chỉ đóng mở mạch.",
          "Lesson 9.1, idea 2: cells store chemical energy; lesson 9.2, idea 4: they supply the energy for the current. The motor uses energy and the switch only opens and closes the circuit.") },
      { id: "b2", marks: 1, stimShows: true,
        stim: [TXT("Danh sách từ trên đề: chemical (hoá năng) · heat (nhiệt) · light (ánh sáng) · sound (âm thanh).", "Word list on the paper: chemical · heat · light · sound.")],
        ask: T("(b)(ii) Một phần năng lượng làm cánh quạt quay, phần còn lại bị hao phí. Khi cánh quay, năng lượng hao phí dưới hai dạng nào?", "(b)(ii) Some energy turns the blades; the rest is wasted. When the blades turn, energy is wasted as which two forms?"),
        distinct: true, groups: [["heat", "thermal", "nhiệt", "nhiệt năng", "heat energy", "thermal energy"], ["sound", "âm thanh", "năng lượng âm", "sound energy", "năng lượng âm thanh"]],
        fields: [txt("1", "heat", HS), txt("2", "sound", HS)],
        think: [T("Đứng cạnh quạt đang chạy: em nghe được gì?", "Stand next to a running fan: what can you hear?"),
          T("Chạy lâu rồi chạm vào thân quạt chỗ động cơ: em thấy gì?", "After a long run, touch the body near the motor: what do you feel?")],
        links: [L(3, "3.7", 0), L(3, "3.7", 1), X(9, "9.5")],
        answer: A("Nhiệt (heat) và âm thanh (sound) – thứ tự nào cũng được.", "Heat (thermal) energy and sound energy – either order.",
          "Bài 3.7, ý 1–2: một phần năng lượng có ích, phần còn lại hao phí; xe máy hao phí thành nhiệt năng và năng lượng âm thanh. Mở rộng 9.5: động cơ điện cũng luôn hao phí một phần dưới dạng nhiệt và âm thanh.",
          "Lesson 3.7, ideas 1–2: some energy is useful and the rest is wasted; a motorbike wastes energy as thermal energy and sound. Going further 9.5: an electric motor also always wastes some as heat and sound.") },
      { id: "c1", marks: 1, stim: [TXT("Susan lắp một mạch gồm bộ pin, động cơ và công tắc rồi đóng công tắc. Cô mắc thêm một bóng đèn: dòng điện trong mạch GIẢM.", "Susan builds a circuit with a battery, a motor and a switch and closes the switch. She adds a bulb: the current in the circuit DECREASES.")],
        ask: T("(c)(i) Điều đó ảnh hưởng thế nào đến động cơ?", "(c)(i) How does this affect the motor?"),
        fields: [mc("", [T("quay nhanh hơn", "it turns faster"), T("quay chậm hơn", "it turns more slowly"), T("không thay đổi", "no change")], 1)],
        think: [T("Dòng điện nhỏ hơn thì động cơ nhận ít hay nhiều năng lượng mỗi giây hơn?", "With a smaller current, does the motor get more or less energy each second?")],
        links: [L(9, "9.5", 7), X(9, "9.5")],
        answer: A("Động cơ quay chậm hơn (turns more slowly).", "The motor turns more slowly.",
          "Bài 9.5, ý 8: electron mang năng lượng điện đi quanh mạch; Mở rộng 9.5: dòng điện giảm thì động cơ quay chậm hơn. (Đáp án cũng nhận «động cơ dừng».)",
          "Lesson 9.5, idea 8: electrons carry electrical energy round the circuit; Going further 9.5: a smaller current makes a motor turn more slowly. (The mark scheme also accepts 'it stops'.)") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Sau đó Susan bỏ động cơ ra khỏi mạch: dòng điện TĂNG. Điều đó ảnh hưởng thế nào đến bóng đèn?", "(c)(ii) Then Susan removes the motor: the current INCREASES. How does this affect the bulb?"),
        fields: [mc("", [T("sáng hơn", "it is brighter"), T("mờ hơn", "it is dimmer"), T("không thay đổi", "no change")], 0)],
        think: [T("Bỏ bớt một linh kiện trong mạch nối tiếp thì dòng điện thế nào, và đèn thể hiện điều đó ra sao?", "Removing a component from a series circuit changes the current how, and how does the bulb show it?")],
        links: [L(9, "9.5", 9)],
        answer: A("Bóng đèn sáng hơn (brighter).", "The bulb is brighter.",
          "Bài 9.5, ý 10: bớt đèn (bớt linh kiện) làm dòng điện tăng; dòng điện lớn hơn mang nhiều năng lượng hơn tới đèn nên đèn sáng hơn.",
          "Lesson 9.5, idea 10: removing a component increases the current; a bigger current carries more energy to the bulb, so it is brighter.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "ELCQ5", topic: T("Ba mạch của Max: tìm bóng hỏng, lược nhựa và chìa khoá kim loại, ba ampe kế", "Max's three circuits: the broken bulb, a plastic comb and a metal key, three ammeters"), items: [
      { id: "a", marks: 1, stim: [SVG(Q5_C1, "Mạch 1: năm bóng đèn A–E và công tắc S.", "Circuit 1: five bulbs A–E and switch S.")],
        ask: T("(a) Max đóng công tắc S, mọi bóng đều sáng. Rồi một bóng hỏng và TẤT CẢ các bóng đều tắt. Bóng nào chắc chắn đã hỏng? Ghi chữ cái.", "(a) Max closes switch S and all the bulbs light. Then one bulb breaks and ALL the bulbs go off. Which bulb must have broken? Give its letter."),
        fields: [txt("", "E", ["bulb E", "lamp E", "đèn E", "bóng E"])],
        think: [T("Nếu chỉ một nhánh bị hở, các nhánh khác còn sáng. Muốn tất cả tắt, chỗ hở phải nằm ở đâu?", "If only one branch breaks, the others stay on. For everything to go off, where must the break be?"),
          T("Tìm bóng mà MỌI dòng điện đều phải đi qua, cùng đoạn dây với pin và công tắc.", "Find the bulb that ALL the current must pass through, on the same stretch as the cells and the switch.")],
        links: [L(9, "9.1", 8), X(9, "9.5")],
        answer: A("Bóng E – bulb E", "Bulb E – the broken one",
          "Bài 9.1, ý 9: hở một chỗ trên đường duy nhất thì mọi electron ngừng chạy. Mở rộng 9.5: hở ở phần dây chung (đoạn đi qua pin) thì mọi nhánh đều tắt. Bóng E nằm trên đoạn chung với pin và S; A, B, C, D nằm trên các nhánh.",
          "Lesson 9.1, idea 9: a gap on the only path stops all the electrons. Going further 9.5: a break in the shared wire (through the cells) turns every branch off. Bulb E is on the shared part with the cells and S; A, B, C and D are on branches.") },
      { id: "b", marks: 2, stim: [SVG(Q5_C2, "Mạch 2: lược nhựa và chìa khoá kim loại được mắc vào hai nhánh.", "Circuit 2: a plastic comb and a metal key are connected in two branches."),
          { type: "table", caption: T("Bảng trên đề (dòng đầu đã cho sẵn)", "The table on the paper (first row given)"),
            head: ["switch 1", "switch 2", "P", "Q", "R"], rows: [["open", "open", "off", "off", "off"], ["open", "closed", "…", "…", "…"], ["closed", "open", "…", "…", "…"]] }],
        ask: T("(b) Điền sáng (on) hay tắt (off) cho các bóng P, Q, R ở hai dòng còn lại của bảng.", "(b) Fill in on or off for bulbs P, Q and R in the two remaining rows of the table."),
        fields: [mc("open · closed → P", ONOFF, 0), mc("open · closed → Q", ONOFF, 1), mc("open · closed → R", ONOFF, 0),
          mc("closed · open → P", ONOFF, 1), mc("closed · open → Q", ONOFF, 1), mc("closed · open → R", ONOFF, 1)],
        think: [T("Lược nhựa và chìa khoá kim loại: cái nào cho dòng điện chạy qua, cái nào không (bài 9.4)?", "Plastic comb and metal key: which lets current through and which does not (lesson 9.4)?"),
          T("Với mỗi dòng của bảng, tìm xem có nhánh nào tạo được một vòng kín đi qua pin và P không.", "For each row, check whether any branch makes a complete loop through the cells and P.")],
        links: [L(9, "9.4", 2), L(9, "9.4", 5), L(9, "9.1", 8)],
        answer: A("Dòng 2 (công tắc 1 mở, công tắc 2 đóng): P sáng, Q tắt, R sáng. Dòng 3 (công tắc 1 đóng, công tắc 2 mở): P tắt, Q tắt, R tắt.",
          "Row 2 (switch 1 open, switch 2 closed): P on, Q off, R on. Row 3 (switch 1 closed, switch 2 open): P off, Q off, R off.",
          "Bài 9.4, ý 3: kim loại là vật dẫn điện – chìa khoá cho dòng điện qua; ý 6: phần lớn phi kim (nhựa) cách điện – lược chặn dòng điện. Bài 9.1, ý 9: chỉ có dòng điện khi có vòng kín. Dòng 2: vòng qua chìa khoá, R và công tắc 2 kín nên P và R sáng. Dòng 3: nhánh duy nhất đóng công tắc lại có lược nhựa nên không có vòng kín.",
          "Lesson 9.4, idea 3: metals conduct – the key lets current through; idea 6: most non-metals (plastic) insulate – the comb blocks it. Lesson 9.1, idea 9: current flows only in a complete loop. Row 2: the loop through the key, R and switch 2 is complete, so P and R light. Row 3: the only closed branch holds the plastic comb, so there is no complete loop.") },
      { id: "c", marks: 1, stim: [SVG(Q5_C3, "Mạch 3: bộ pin, hai bóng đèn và ba ampe kế A1, A2, A3.", "Circuit 3: a battery, two bulbs and three ammeters A1, A2, A3.")],
        ask: T("(c) Ampe kế A1 chỉ 0,8 A. A2 và A3 chỉ bao nhiêu? Chọn cặp số đúng.", "(c) Ammeter A1 reads 0.8 A. What do A2 and A3 read? Choose the correct pair."),
        fields: [mc("A2 · A3", ["0.8 A · 0.8 A", "0.8 A · 0.4 A", "0.4 A · 0.8 A", "0.4 A · 0.4 A"], 0)],
        think: [T("Mạch 3 có rẽ nhánh không? Electron trong một vòng duy nhất chạy như thế nào ở các chỗ khác nhau?", "Does circuit 3 branch anywhere? How do the electrons move at different places in one single loop?"),
          T("Đèn có «dùng hết» electron không, hay electron vẫn đi tiếp tới ampe kế sau?", "Does a bulb 'use up' electrons, or do they carry on to the next ammeter?")],
        links: [L(9, "9.5", 0), L(9, "9.5", 2)],
        answer: A("A2 = 0,8 A và A3 = 0,8 A.", "A2 = 0.8 A and A3 = 0.8 A.",
          "Bài 9.5, ý 1: dòng điện như nhau ở mọi chỗ trong mạch nối tiếp; ý 3: đặt ampe kế ở vị trí nào cũng cho cùng số chỉ. Mạch 3 là một vòng nên cả ba ampe kế chỉ 0,8 A.",
          "Lesson 9.5, idea 1: the current is the same everywhere in a series circuit; idea 3: an ammeter gives the same reading in any position. Circuit 3 is one loop, so all three ammeters read 0.8 A.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "ELCQ6", topic: T("Công tắc hai chiều và đèn cầu thang", "Two-way switches and a staircase light"), items: [
      { id: "a", marks: 1, stim: [SVG(Q6_A, "Mạch có công tắc hai chiều S, đặt ở vị trí như hình.", "A circuit with a two-way switch S, set as shown.")],
        ask: T("(a) Rosie đặt công tắc S như hình. Mỗi bóng P, Q, R sáng hay tắt?", "(a) Rosie sets switch S as shown. Is each bulb P, Q and R on or off?"),
        fields: [mc("P", ONOFF, 1), mc("Q", ONOFF, 0), mc("R", ONOFF, 0)],
        think: [T("Lưỡi công tắc nối chân chung với dây bên nào? Dây bên kia bị bỏ hở.", "Which side wire does the switch blade join? The other side wire is left open."),
          T("Từ pin, đi qua R, qua S, rồi theo dây được nối: em về lại pin qua bóng nào?", "From the cells, go through R, through S, then along the joined wire: which bulb takes you back to the cells?")],
        links: [X(9, "9.2"), L(9, "9.1", 8)],
        answer: A("P tắt (off); Q sáng (on); R sáng (on).", "P off; Q on; R on.",
          "Mở rộng 9.2: công tắc hai chiều nối chân chung với chân này HOẶC chân kia. Ở đây vòng kín là pin → R → S → dây bên phải → Q → về pin, nên R và Q sáng. Bài 9.1, ý 9: dây bên trái bị hở nên P không có dòng điện.",
          "Going further 9.2: a two-way switch joins the common contact to one outlet OR the other. Here the complete loop is cells → R → S → right-hand wire → Q → back to the cells, so R and Q are on. Lesson 9.1, idea 9: the left-hand wire is open, so P has no current.") },
      { id: "b", marks: 1, ask: T("(b) Bộ phận nào cung cấp năng lượng cho mạch ở câu (a)?", "(b) Which part provides the energy for the circuit in (a)?"),
        fields: [mc("", PARTS, 2)],
        think: [T("Kí hiệu nào trên sơ đồ là kho năng lượng hoá học?", "Which symbol in the diagram is a store of chemical energy?")],
        links: [L(9, "9.1", 1), L(9, "9.2", 3)],
        answer: A("Pin / bộ pin (cells, battery).", "The cells (battery).",
          "Bài 9.1, ý 2 và bài 9.2, ý 4: pin dự trữ năng lượng hoá học và cung cấp năng lượng cho dòng điện.",
          "Lesson 9.1, idea 2 and lesson 9.2, idea 4: cells store chemical energy and supply the energy for the current.") },
      { id: "c", marks: 2, stim: [TXT("Đèn trên cầu thang của một ngôi nhà mô hình. Ở chân và ở đầu cầu thang mỗi chỗ có một công tắc hai chiều; hai dây chạy dọc cầu thang nối hai công tắc. Hình «ví dụ» đã được làm sẵn: đèn sáng.",
          "A light over the staircase of a model house. There is a two-way switch at the bottom and another at the top; two wires run up the stairs between them. The 'example' is done for you: the bulb is on."),
          SVG(Q6_C, "Bốn hình: ví dụ (sáng) và ba hình 1–3; mỗi lưỡi công tắc chạm dây trong (phía trên bên trái) hoặc dây ngoài.", "Four diagrams: the example (on) and diagrams 1–3; each switch blade touches the inner (upper-left) wire or the outer wire.")],
        ask: T("(c) Ở mỗi hình 1–3, bóng đèn sáng hay tắt?", "(c) In each of diagrams 1–3, is the bulb on or off?"),
        fields: [mc("1", ONOFF, 1), mc("2", ONOFF, 1), mc("3", ONOFF, 0)],
        think: [T("Ở hình ví dụ, hai lưỡi công tắc cùng chạm dây nào? Vì sao khi đó có vòng kín?", "In the example, which wire do both blades touch? Why does that make a complete loop?"),
          T("Với mỗi hình, hỏi: hai lưỡi có chọn CÙNG một dây không?", "For each diagram ask: do both blades pick the SAME wire?")],
        links: [X(9, "9.2"), L(9, "9.1", 8)],
        answer: A("Hình 1: tắt (off). Hình 2: tắt (off). Hình 3: sáng (on).", "Diagram 1: off. Diagram 2: off. Diagram 3: on.",
          "Mở rộng 9.2: đèn cầu thang chỉ sáng khi hai công tắc hai chiều cùng chọn một dây. Hình 1 và 2: hai lưỡi chọn hai dây khác nhau nên mạch hở (bài 9.1, ý 9). Hình 3: cả hai cùng chạm dây trong nên có vòng kín.",
          "Going further 9.2: the staircase light is on only when both two-way switches pick the same wire. Diagrams 1 and 2: the blades pick different wires, so the circuit is broken (lesson 9.1, idea 9). Diagram 3: both touch the inner wire, so the loop is complete.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "ELCQ7", topic: T("Mạch của Lorna: công tắc nối qua hai bóng đèn", "Lorna's circuit: a switch connected across two bulbs"), items: [
      { id: "a", marks: 3, stim: [TXT("Tất cả các bóng đèn giống nhau.", "All the bulbs are identical."), SVG(Q7_A, "Mạch của Lorna: bốn bóng A–D, công tắc S1 và S2.", "Lorna's circuit: four bulbs A–D, switches S1 and S2."),
          { type: "table", caption: T("Bảng trên đề (dòng đầu đã cho sẵn)", "The table on the paper (first row given)"),
            head: ["S1", "S2", "A", "B", "C", "D"], rows: [["open", "open", "off", "off", "off", "off"], ["open", "closed", "…", "…", "…", "…"], ["closed", "open", "…", "…", "…", "…"], ["closed", "closed", "…", "…", "…", "…"]] }],
        ask: T("(a) Điền sáng (on) hay tắt (off) cho mỗi bóng A–D ở ba dòng còn lại.", "(a) Fill in on or off for each bulb A–D in the three remaining rows."),
        fields: ["A", "B", "C", "D"].map(function (b, i) { return mc("S1 open · S2 closed → " + b, ONOFF, 1); })
          .concat(["A", "B", "C", "D"].map(function (b) { return mc("S1 closed · S2 open → " + b, ONOFF, 0); }))
          .concat(["A", "B", "C", "D"].map(function (b, i) { return mc("S1 closed · S2 closed → " + b, ONOFF, i < 2 ? 0 : 1); })),
        think: [T("S1 nằm ngay cạnh pin. Khi S1 mở, có bóng nào có vòng kín không?", "S1 is right next to the cells. With S1 open, can any bulb be on a complete loop?"),
          T("Khi S1 đóng, S2 mở: đi từ pin một vòng – em đi qua những bóng nào?", "With S1 closed and S2 open, go round from the cells – which bulbs do you pass?"),
          T("Khi S2 đóng, electron có một đường tắt từ điểm sau S1 xuống điểm giữa B và C. Bóng nào bị bỏ qua?", "With S2 closed the electrons have a shortcut from after S1 down to the point between B and C. Which bulbs get bypassed?")],
        links: [L(9, "9.1", 8), L(9, "9.5", 0), X(9, "9.5")],
        answer: A("S1 mở, S2 đóng: A, B, C, D đều tắt. S1 đóng, S2 mở: A, B, C, D đều sáng. S1 đóng, S2 đóng: A sáng, B sáng, C tắt, D tắt.",
          "S1 open, S2 closed: A, B, C, D all off. S1 closed, S2 open: A, B, C, D all on. S1 closed, S2 closed: A on, B on, C off, D off.",
          "Bài 9.1, ý 9: S1 mở thì mạch hở, mọi bóng tắt. Bài 9.5, ý 1: S1 đóng, S2 mở thì bốn bóng nằm trên một vòng nối tiếp nên đều sáng. Mở rộng 9.5: công tắc đóng nối qua hai đầu một nhóm bóng là đường dễ hơn – S2 đóng thì dòng điện đi tắt qua S2, bỏ qua D và C (tắt), còn A và B vẫn sáng.",
          "Lesson 9.1, idea 9: with S1 open the circuit is broken, so every bulb is off. Lesson 9.5, idea 1: S1 closed and S2 open puts all four bulbs on one series loop, so all are on. Going further 9.5: a closed switch across bulbs is the easier path – with S2 closed the current goes through S2 and bypasses D and C (off), while A and B stay on.") },
      { id: "b", marks: 1, stim: [SVG(Q7_B, "Mạch khác của Lorna: bóng E, F và các công tắc S3, S4, S5 (đều đang mở).", "Lorna's other circuit: bulbs E and F and switches S3, S4, S5 (all open).")],
        ask: T("(b) Lorna làm thế nào để cả hai bóng cùng sáng một lúc?", "(b) How could Lorna get both bulbs to light at the same time?"),
        think: [T("Tìm một vòng kín đi qua pin, E và F. Vòng đó cần những công tắc nào đóng?", "Find a complete loop through the cells, E and F. Which switches does that loop need closed?"),
          T("Nếu S3 cũng đóng thì electron có đường nào dễ hơn, bỏ qua bóng nào?", "If S3 were closed too, what easier path would the electrons have, and which bulb would they skip?")],
        links: [L(9, "9.1", 8), X(9, "9.5")],
        answer: A("Đóng S4 và S5, để S3 mở.", "Close S4 and S5 and leave S3 open.",
          "Bài 9.1, ý 9: chỉ có dòng điện trong vòng kín: pin → E → F → S4 → S5 → về pin. Mở rộng 9.5: nếu đóng thêm S3, dòng điện đi tắt qua S3 và bỏ qua F, nên S3 phải để mở. Đáp án: «chỉ để S3 mở» cũng đúng.",
          "Lesson 9.1, idea 9: current flows only in a complete loop: cells → E → F → S4 → S5 → back. Going further 9.5: if S3 were closed the current would take the shortcut through S3 and bypass F, so S3 must stay open. 'Only leave S3 open' is also accepted."),
        scheme: [P("đóng S4 và S5 (S3 để mở) – hoặc: chỉ để S3 mở", "close S4 and S5 (leave S3 open) – or: only leave S3 open",
          ["S4", "S5", "S3 open", "close 4", "đóng S4", "đóng 4", "S3 mở", "để S3 mở"])] }
    ] },
    // ---------------- Q8 ----------------
    { id: "ELCQ8", topic: T("Đèn pin của Paul", "Paul's torch"), items: [
      { id: "a1", marks: 1, stim: [SVG(Q8_A, "Các bộ phận của đèn pin (vẽ lại theo đề).", "The parts of a torch (redrawn from the paper).")],
        ask: T("(a)(i) Paul đóng công tắc. Vì sao đèn pin sáng lên?", "(a)(i) Paul closes the switch. Why does this turn the torch on?"),
        think: [T("Khi công tắc mở, hai tiếp điểm có chạm nhau không? Còn khi đóng?", "When the switch is open, do the two contacts touch? And when it is closed?")],
        links: [L(9, "9.2", 5), L(9, "9.1", 8)],
        answer: A("Đóng công tắc làm hai tiếp điểm chạm nhau, mạch kín nên dòng điện chạy qua bóng đèn.", "Closing the switch brings the contacts together and completes the circuit, so current flows through the bulb.",
          "Bài 9.2, ý 6: công tắc đóng làm dòng điện bắt đầu chạy; bài 9.1, ý 9: electron chỉ chạy trong mạch kín.",
          "Lesson 9.2, idea 6: closing a switch starts the current; lesson 9.1, idea 9: electrons flow only in a complete circuit."),
        scheme: [P("mạch kín / dòng điện chạy được qua bóng đèn", "it completes the circuit / lets the current flow through the bulb",
          ["complete", "current", "flow", "contacts", "kín", "dòng điện", "chạm nhau", "khép kín"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nối các kí hiệu bộ pin, bóng đèn và công tắc thành một mạch nối tiếp cho đèn pin.", "(a)(ii) Join the symbols for a battery, a bulb and a switch to make a series circuit for the torch."),
        think: [T("Nối tiếp: một vòng duy nhất qua cả ba kí hiệu. Dây cong hay thẳng đều được chấm, miễn là nối đúng.", "Series: one single loop through all three symbols. Straight or curved wires both count, as long as they join correctly.")],
        links: [L(9, "9.2", 6), L(9, "9.5", 0)],
        answer: A("Một vòng kín: bộ pin → bóng đèn → công tắc → về bộ pin.", "One closed loop: battery → bulb → switch → back to the battery.",
          "Bài 9.5, ý 1: mạch nối tiếp là một vòng; bài 9.2, ý 7: không để hở nét.",
          "Lesson 9.5, idea 1: a series circuit is one loop; lesson 9.2, idea 7: leave no gaps."),
        scheme: [P("cả ba kí hiệu nối thành một vòng nối tiếp kín", "all three symbols joined in one closed series loop", ["series", "loop", "nối tiếp", "vòng kín", "một vòng"])] },
      { id: "b1", marks: 1, stim: [SVG(Q8_B, "Đèn pin A và đèn pin B: đóng công tắc mà bóng vẫn không sáng.", "Torch A and torch B: the bulbs stay off even with the switch closed.")],
        ask: T("(b)(i) Nhìn kĩ hình. Vì sao mạch của đèn pin A không kín?", "(b)(i) Look carefully. Why is the circuit of torch A not complete?"),
        think: [T("So pin của đèn A với đèn pin ở câu (a): có khác không? Nếu không, hãy nhìn kĩ phần còn lại của mạch.", "Compare torch A's cells with the torch in (a): any difference? If not, look closely at the rest of the circuit."),
          T("Bên trong bóng đèn có gì phải liền mạch thì dòng điện mới chạy qua?", "What inside the bulb must be unbroken for current to pass?")],
        links: [X(9, "9.1"), L(9, "9.1", 8)],
        answer: A("Bóng đèn bị hỏng: dây tóc bị đứt.", "The bulb is broken: its filament is broken.",
          "Mở rộng 9.1: dây tóc đứt làm bóng đèn thành một chỗ hở, không có dòng điện dù công tắc đóng. Pin của đèn A xếp đúng như đèn pin tốt, nên chỗ hở là ở bóng.",
          "Going further 9.1: a broken filament makes the bulb a gap, so there is no current even with the switch closed. Torch A's cells are the same way round as the working torch, so the gap is in the bulb."),
        scheme: [P("bóng đèn hỏng / dây tóc bị đứt", "the bulb is broken / the filament is broken", ["filament", "broken", "blown", "dây tóc", "đứt", "hỏng", "cháy"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Có thể làm gì với đèn pin B để bóng sáng?", "(b)(ii) What could you do to torch B to make the bulb light?"),
        think: [T("Ở đèn pin tốt, hai pin đặt thế nào: cực nào ở trên mỗi pin? Ở đèn B thì sao?", "In the working torch, which terminal of each cell is at the top? And in torch B?")],
        links: [X(9, "9.5"), L(9, "9.1", 2)],
        answer: A("Quay ngược một pin lại (để hai pin cùng chiều).", "Turn one of the cells round (so they face the same way).",
          "Bài 9.1, ý 3: pin có cực + và −; Mở rộng 9.5: các pin phải xếp cùng chiều, + của pin này nối với − của pin kia. Ở đèn B cả hai pin đều quay + lên trên nên chúng triệt tiêu. Đáp án: «quay các pin lại» thì chưa đủ – chỉ quay MỘT pin.",
          "Lesson 9.1, idea 3: a cell has + and − terminals; Going further 9.5: cells must face the same way, + of one to − of the next. In torch B both cells have + at the top, so they cancel. 'Turn the batteries round' is not enough – turn ONE cell."),
        scheme: [P("quay ngược một pin", "turn one cell round", ["turn", "round", "around", "one cell", "quay", "lật", "đảo", "ngược"])] },
      { id: "c", marks: 1, stim: [SVG(Q8_C, "Đèn pin mới mua: một mảnh giấy kẹp giữa hai tiếp điểm của công tắc.", "The new torch: a paper strip between the switch contacts.")],
        ask: T("(c) Khi mới mua, có một mảnh giấy kẹp giữa hai tiếp điểm công tắc; Paul phải rút nó ra mới bật được đèn. Vì sao?", "(c) The new torch had a paper strip between the switch contacts, and Paul had to remove it before the torch would work. Why?"),
        think: [T("Giấy là vật dẫn điện hay vật cách điện? Khi giấy nằm giữa hai tiếp điểm, chúng có chạm nhau được không?", "Is paper a conductor or an insulator? With paper between them, can the contacts touch?")],
        links: [L(9, "9.4", 5), L(9, "9.4", 6), X(9, "9.1")],
        answer: A("Giấy là vật cách điện, nên nó ngăn dòng điện chạy (mạch bị hở) – để pin không bị hết khi còn ở cửa hàng.", "Paper is an insulator, so it stops the current flowing (the circuit is broken) – so the cells do not run down in the shop.",
          "Bài 9.4, ý 6–7: vật cách điện không cho dòng điện chạy qua, electron không tự do chuyển động; Mở rộng 9.1: mảnh giấy giữa hai tiếp điểm làm mạch hở.",
          "Lesson 9.4, ideas 6–7: an insulator does not let current flow, its electrons are not free to move; Going further 9.1: a paper strip between the contacts breaks the circuit."),
        scheme: [P("giấy cách điện / ngăn dòng điện / mạch bị hở", "paper is an insulator / it stops the current / the circuit is broken",
          ["insulator", "does not conduct", "stop", "broken", "incomplete", "cách điện", "không dẫn điện", "ngăn", "hở", "running down"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "ELCQ9", topic: T("Hai dây đèn trang trí của Ahmed", "Ahmed's two sets of tree lights"), items: [
      { id: "a", marks: 2, stimShows: true, stim: [SVG(Q9_LIGHTS, "Sơ đồ hai dây đèn A và B.", "Circuit diagrams of the two sets of lights A and B."),
          TXT("Danh sách từ trên đề: all · none · some · parallel · series · short.", "Word list on the paper: all · none · some · parallel · series · short.")],
        ask: T("(a) Điền từ trong danh sách: (i) Mạch A là mạch …; nếu một bóng trong mạch A hỏng thì … các bóng khác sẽ tắt. (ii) Mạch B là mạch …; nếu một bóng trong mạch B hỏng thì … các bóng khác sẽ tắt.",
          "(a) Fill the gaps from the list: (i) Circuit A is a … circuit; if one bulb in A breaks, … of the other bulbs will go out. (ii) Circuit B is a … circuit; if one bulb in B breaks, … of the other bulbs will go out."),
        fields: ["(i) A: kiểu mạch / type", "(i) A: bao nhiêu bóng tắt / how many go out", "(ii) B: kiểu mạch / type", "(ii) B: bao nhiêu bóng tắt / how many go out"].map(function (lb, i) {
          return mc(lb, ["all", "none", "some", "parallel", "series", "short"], [4, 0, 3, 1][i]); }),
        think: [T("Mạch A có rẽ nhánh không? Một chỗ hở trong một vòng duy nhất làm gì với mọi bóng?", "Does circuit A branch? What does one gap in a single loop do to every bulb?"),
          T("Ở mạch B, mỗi bóng nằm trên nhánh riêng nối thẳng tới hai dây hai bên. Một nhánh hở có chặn được nhánh khác không?", "In circuit B each bulb sits on its own branch between the two side wires. Can one broken branch stop another?")],
        links: [L(9, "9.5", 0), X(9, "9.5")],
        answer: A("(i) series; all – mạch A nối tiếp, một bóng hỏng thì tất cả các bóng khác tắt. (ii) parallel; none – mạch B song song, một bóng hỏng thì không bóng nào khác tắt.",
          "(i) series; all – one bulb breaks and all the others go out. (ii) parallel; none – one bulb breaks and none of the others go out.",
          "Bài 9.5, ý 1: mạch nối tiếp là một vòng; Mở rộng 9.5: dây đèn Tết nối tiếp – một bóng đứt là cả dây tắt; mạch song song – một nhánh hở thì các nhánh khác vẫn sáng.",
          "Lesson 9.5, idea 1: a series circuit is one loop; Going further 9.5: series party lights – one bulb breaks and the whole string goes out; in a parallel circuit a broken branch leaves the others on.") },
      { id: "b", marks: 1, ask: T("(b) Ánh sáng từ các bóng đèn chiếu vào gương ô tô của Ahmed. Điều gì xảy ra với các tia sáng khi gặp gương?", "(b) Light from the bulbs reaches the mirror of Ahmed's car. What happens to the light rays when they hit the mirror?"),
        think: [T("Bài 6.2 nói gì về mọi loại sóng khi gặp một bề mặt nhẵn, phẳng? Ánh sáng cũng là sóng.", "What does lesson 6.2 say happens to every kind of wave at a smooth, flat surface? Light is a wave too."),
          T("Nhớ mô hình định vị bằng tiếng vang dùng gương và ánh sáng.", "Remember the echo-location model that used a mirror and light.")],
        links: [L(6, "6.2", 0), L(6, "6.2", 9)],
        answer: A("Các tia sáng bị phản xạ (bật trở lại) khỏi gương.", "The light rays are reflected (they bounce off the mirror).",
          "Bài 6.2, ý 1: mọi sóng đều có thể bị phản xạ trên bề mặt; ý 2: phản xạ tốt nhất trên bề mặt nhẵn, phẳng như gương; ý 10: mô hình dùng ánh sáng và gương. (Đáp án cũng nhận «tán xạ» hoặc «nảy ra».)",
          "Lesson 6.2, idea 1: every wave can be reflected by a surface; idea 2: smooth, flat surfaces like a mirror reflect best; idea 10: the model uses light and a mirror. (The mark scheme also accepts 'scattered' or 'bounced off'.)"),
        scheme: [P("tia sáng bị phản xạ / bật lại", "the rays are reflected / bounce off", ["reflect", "bounce", "scatter", "phản xạ", "bật lại", "dội lại", "hắt lại"])] },
      { id: "c", marks: 2, stim: [TXT("Năm câu trên đề về lông hút của rễ cây (chọn hai câu đúng): 1. Hấp thụ nước từ đất. 2. Hấp thụ ánh sáng mặt trời. 3. Tạo ra hạt. 4. Hấp thụ khoáng chất từ đất. 5. Thu hút ong đến thụ phấn.",
          "The five statements on the paper about root hairs (tick two): 1. They absorb water from the soil. 2. They absorb sunlight. 3. They produce seeds. 4. They absorb minerals from the soil. 5. They attract bees for pollination.")],
        ask: T("(c) Cái cây có lông hút ở rễ. Câu nào nói đúng chức năng của lông hút? Đánh dấu đúng hai câu.", "(c) The tree has root hairs. Which statements give their functions? Tick exactly two."),
        fields: [1, 2, 3, 4, 5].map(function (n) { return mc(String(n), YESNO, n === 1 || n === 4 ? 0 : 1); }),
        think: [T("Lông hút ở dưới đất, trong bóng tối. Chúng có thể nhận được thứ gì từ đất?", "Root hairs are underground, in the dark. What can they take in from the soil?"),
          T("Việc tạo hạt và thu hút ong là của bộ phận nào khác của cây?", "Which other parts of the plant make seeds or attract bees?")],
        links: [L(1, "1.3", 9), X(1, "1.3")],
        answer: A("Câu 1 (hấp thụ nước từ đất) và câu 4 (hấp thụ khoáng chất từ đất).", "Statement 1 (absorb water from the soil) and statement 4 (absorb minerals from the soil).",
          "Bài 1.3, ý 10: tế bào lông hút hấp thụ nước từ đất; Mở rộng 1.3: lông hút hấp thụ cả nước lẫn muối khoáng và không có lục lạp vì ở trong bóng tối – nên không hấp thụ ánh sáng.",
          "Lesson 1.3, idea 10: root hair cells absorb water from the soil; Going further 1.3: they absorb both water and mineral salts and have no chloroplasts because they are in the dark – so not sunlight.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "ELCQ10", topic: T("Dây sưởi ở kính sau ô tô", "The heating element in a car's back window"),
      stim: [TXT("Kính sau của một chiếc ô tô có gắn một dây sưởi, nối với ắc quy của xe qua một công tắc. Hình cho hai cách nối dây sưởi; X và Y là chỗ dây bị đứt ở câu (b).",
        "The back window of a car has a heating element joined to the car's battery through a switch. The figure shows two ways of wiring the element; X and Y mark where a wire breaks in part (b)."),
        SVG(Q10_EL, "Hai cách nối dây sưởi: mạch A (một dây chạy đi chạy lại) và mạch B (sáu dải nối giữa hai dây hai bên).", "Two ways of wiring the element: circuit A (one wire running back and forth) and circuit B (six strips between two side wires).")], items: [
      { id: "a", marks: 1, ask: T("(a) Gọi tên kiểu mạch của mạch A và mạch B.", "(a) Name the type of circuit A and of circuit B."),
        fields: [txt("A", "series", ["nối tiếp", "mạch nối tiếp", "series circuit", "a series circuit"]), txt("B", "parallel", ["song song", "mạch song song", "parallel circuit", "a parallel circuit"])],
        think: [T("Ở mạch A, electron có mấy đường để đi từ công tắc về ắc quy? Còn ở mạch B?", "In circuit A, how many paths do the electrons have from the switch back to the battery? And in circuit B?")],
        links: [L(9, "9.5", 0), X(9, "9.5")],
        answer: A("Mạch A: nối tiếp (series). Mạch B: song song (parallel).", "Circuit A: series. Circuit B: parallel.",
          "Bài 9.5, ý 1: một vòng duy nhất là mạch nối tiếp – mạch A chỉ có một dây chạy đi chạy lại. Mở rộng 9.5: nhiều nhánh, mỗi nhánh một đường riêng là mạch song song – mạch B có sáu dải.",
          "Lesson 9.5, idea 1: one single loop is a series circuit – circuit A is one wire going back and forth. Going further 9.5: several branches, each a separate path, is a parallel circuit – circuit B has six strips.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Dây bị đứt ở X trên mạch A. Khi đóng công tắc, chỗ đứt ảnh hưởng thế nào đến dây sưởi?", "(b)(i) The wire breaks at X in circuit A. With the switch closed, how does the break affect the element?"),
        think: [T("Mạch A chỉ có một đường. Hở một chỗ trên đường duy nhất thì sao?", "Circuit A has only one path. What does a gap on the only path do?")],
        links: [L(9, "9.1", 8), L(9, "9.5", 0)],
        answer: A("Cả dây sưởi ngừng hoạt động (không có dòng điện, không ấm lên).", "The whole element stops working (no current, it does not warm up).",
          "Bài 9.1, ý 9: hở một chỗ thì mọi electron ngừng chạy; mạch A là một vòng nên X làm cả dây sưởi tắt.",
          "Lesson 9.1, idea 9: one gap stops all the electrons; circuit A is a single loop, so the break at X stops the whole element."),
        scheme: [P("cả dây sưởi / cả mạch ngừng hoạt động, không có dòng điện", "the whole element / circuit stops working, no current", ["stop", "not work", "off", "no current", "ngừng", "không hoạt động", "tắt", "không có dòng"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Dây bị đứt ở Y trên mạch B. Chỗ đứt ảnh hưởng thế nào đến dây sưởi?", "(b)(ii) The wire breaks at Y in circuit B. How does the break affect the element?"),
        think: [T("Y chỉ nằm trên một dải. Các dải khác có cần đi qua Y để về ắc quy không?", "Y is on one strip only. Do the other strips need to pass Y to get back to the battery?"),
          T("Đáp án «không ảnh hưởng gì» là chưa đủ: dải có chỗ đứt thì sao?", "'Nothing happens' is not enough: what about the strip that is broken?")],
        links: [X(9, "9.5")],
        answer: A("Dây sưởi vẫn hoạt động, chỉ riêng dải dưới cùng (có chỗ đứt Y) không ấm lên.", "The element keeps working; only the bottom strip (broken at Y) does not warm the window.",
          "Mở rộng 9.5: trong mạch song song, một nhánh hở thì các nhánh khác vẫn có dòng điện. Năm dải còn lại vẫn sưởi kính, chỉ dải có Y không có dòng điện.",
          "Going further 9.5: in a parallel circuit a broken branch leaves the other branches with a current. The other five strips still warm the window; only the strip with Y has no current."),
        scheme: [P("vẫn hoạt động; chỉ một dải (dải dưới cùng) không ấm / không có dòng điện", "it still works; only one strip (the bottom one) does not warm up / has no current",
          ["still work", "continue", "one wire", "bottom", "less well", "vẫn hoạt động", "vẫn sưởi", "một dải", "dải dưới"])] },
      { id: "c1", marks: 1, stim: [TXT("Trời rất lạnh, trên kính sau đóng một lớp băng. Bật dây sưởi lên thì lớp băng biến mất, mặt kính trở nên trong và khô.", "In very cold weather ice forms on the back window. When the element is switched on, the ice disappears and the window becomes clear and dry.")],
        ask: T("(c)(i) Điền chỗ trống: khi bật dây sưởi, năng lượng … được truyền từ các dây sang lớp băng.", "(c)(i) Fill the gap: when the heater is switched on, … energy is transferred from the wires to the ice."),
        fields: [txt("", "thermal", ["heat", "nhiệt", "nhiệt năng", "thermal energy", "heat energy", "năng lượng nhiệt"])],
        think: [T("Dây sưởi ấm lên. Năng lượng dự trữ trong vật nóng rồi truyền sang vật lạnh hơn gọi là gì (bài 3.5)?", "The wires get warm. What is the energy stored in a hot object that passes to a colder one called (lesson 3.5)?")],
        links: [L(3, "3.5", 4), L(3, "3.5", 6)],
        answer: A("Năng lượng nhiệt (thermal / heat energy).", "Thermal (heat) energy.",
          "Bài 3.5, ý 5: nhiệt năng dự trữ trong vật nóng và truyền sang vật lạnh hơn; ý 7: điện năng là một cách truyền năng lượng – dây sưởi đổi điện năng thành nhiệt năng rồi truyền sang lớp băng.",
          "Lesson 3.5, idea 5: thermal energy is stored in hot things and passes to colder ones; idea 7: electrical energy is a way of transferring energy – the element turns it into thermal energy that passes to the ice.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Khi kính trong và khô dần, lớp băng trải qua các biến đổi vật lí. Điền: từ thể … sang thể … rồi sang thể … .", "(c)(ii) As the window clears and dries, the ice goes through physical changes. Fill in: from … to … to … ."),
        fields: [txt("1", "solid", ["chất rắn", "rắn", "thể rắn"]), txt("2", "liquid", ["chất lỏng", "lỏng", "thể lỏng"]),
          txt("3", "gas", ["chất khí", "thể khí", "vapour", "vapor", "water vapour", "water vapor", "steam", "hơi nước"])],
        think: [T("Lúc đầu, lớp trên kính ở thể nào? Nó «biến mất» qua hai bước: tan ra, rồi khô đi.", "What state is the layer on the glass at first? It 'disappears' in two steps: it melts, then it dries."),
          T("Khô đi nghĩa là chất đó bay hơi vào không khí. Sau khi bay hơi, nó ở thể nào?", "Drying means the substance evaporates into the air. After evaporating, what state is it in?")],
        links: [L(2, "2.2", 0), L(2, "2.2", 1), L(2, "2.2", 3)],
        answer: A("Từ chất rắn (solid) sang chất lỏng (liquid) rồi sang chất khí (gas – hơi nước).", "From solid to liquid to gas (water vapour).",
          "Bài 2.2, ý 1: nước đá nóng chảy thành nước lỏng; ý 2: nước bay hơi thành hơi nước – một chất khí vô hình; ý 4: đó là các sự chuyển thể. Cần đủ cả ba thể theo đúng thứ tự.",
          "Lesson 2.2, idea 1: ice melts into liquid water; idea 2: water evaporates into water vapour, an invisible gas; idea 4: these are changes of state. All three states are needed, in order.") }
    ] },
    // ---------------- Q11 ----------------
    { id: "ELCQ11", topic: T("Báo trộm dùng tấm cảm ứng áp lực", "A burglar alarm with a pressure pad"),
      stim: [TXT("Tấm cảm ứng áp lực (pressure pad) là một công tắc trải dưới thảm: khi có người dẫm lên, hai tiếp điểm chạm nhau. Chuông báo trộm kêu bằng chuông (buzzer), hoặc bật đèn, hoặc cả hai.",
        "A pressure pad is a switch under a mat: when someone steps on it, its two contacts touch. The alarm sounds a buzzer, or switches on a lamp, or both."),
        SVG(Q11_KEY, "Các kí hiệu: tấm áp lực mở và đóng, công tắc hai chiều, chuông, đèn.", "The symbols: open and closed pressure pad, two-way switch, buzzer, lamp."),
        SVG(Q11_C, "Năm sơ đồ mạch A–E.", "Five circuit diagrams A–E.")], items: [
      { id: "a", marks: 5, ask: T("Với mỗi sơ đồ A–E, chọn điều đang xảy ra.", "For each diagram A–E, choose what is happening."),
        fields: ["A", "B", "C", "D", "E"].map(function (c, i) { return mc(c, ALARM, [3, 1, 0, 3, 2][i]); }),
        think: [T("Bước 1: tấm áp lực đang mở hay đóng? Nếu mở thì cả mạch hở.", "Step 1: is the pressure pad open or closed? If it is open, the whole circuit is broken."),
          T("Bước 2: ở A, B, C, lưỡi công tắc hai chiều chạm chân dẫn tới đèn hay tới chuông? Ở D, E, đèn và chuông nằm trên hai nhánh riêng.", "Step 2: in A, B and C, does the two-way switch blade touch the outlet to the lamp or to the buzzer? In D and E the lamp and buzzer are on separate branches.")],
        links: [L(9, "9.1", 8), X(9, "9.2"), X(9, "9.5")],
        answer: A("A: không cái nào. B: chỉ đèn sáng. C: chỉ chuông kêu. D: không cái nào. E: cả chuông và đèn.",
          "A: neither. B: only the lamp. C: only the buzzer. D: neither. E: both the buzzer and the lamp.",
          "Bài 9.1, ý 9: tấm áp lực mở (A, D) làm mạch hở nên không có gì hoạt động. Mở rộng 9.2: công tắc hai chiều chỉ nối một chân ra – B dẫn tới đèn, C dẫn tới chuông. Mở rộng 9.5: ở E, đèn và chuông ở hai nhánh song song nên cả hai cùng hoạt động.",
          "Lesson 9.1, idea 9: an open pad (A, D) breaks the circuit, so nothing works. Going further 9.2: a two-way switch joins one outlet only – B leads to the lamp, C to the buzzer. Going further 9.5: in E the lamp and the buzzer are on parallel branches, so both work.") }
    ] }
  ] });
})();
