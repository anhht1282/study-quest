// 📝 KS3 Physics topic questions (Access Tuition) — pack "Space". Format: EXAM_GUIDE.md.
// Parts are retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Keys follow the official mark scheme.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const S = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-phys"; });
  if (!ex) { ex = { id: "ks3-phys", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Vật lý — câu hỏi theo chủ đề", "KS3 Physics — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  // ---- drawing kit (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + r1(x) + "' y='" + r1(y) + "' fill='currentColor' stroke='none' font-size='" + (size || 12) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + r1(x1) + "' y1='" + r1(y1) + "' x2='" + r1(x2) + "' y2='" + r1(y2) + "'" + (more || "") + "/>"; };
  const dot = function (x, y, r, op) { return "<circle cx='" + r1(x) + "' cy='" + r1(y) + "' r='" + r + "' fill='currentColor' fill-opacity='" + (op == null ? 0.3 : op) + "'/>"; };
  const head = function (x, y, dx, dy) {   // filled arrowhead with its tip at (x, y) pointing along (dx, dy)
    const a = Math.atan2(dy, dx);
    const p = function (d) { return r1(x - 9 * Math.cos(a + d)) + "," + r1(y - 9 * Math.sin(a + d)); };
    return "<path d='M" + p(0.4) + " L" + r1(x) + "," + r1(y) + " L" + p(-0.4) + " Z' fill='currentColor'/>";
  };
  const arrow = function (x1, y1, x2, y2) { return ln(x1, y1, x2, y2) + head(x2, y2, x2 - x1, y2 - y1); };
  // point on a circle/ellipse; th in degrees, counter-clockwise as seen on screen
  const at = function (cx, cy, rx, ry, th) { const t = th * Math.PI / 180; return [cx + rx * Math.cos(t), cy - ry * Math.sin(t)]; };
  const ccw = function (cx, cy, rx, ry, th) {   // arrowhead on an orbit, moving counter-clockwise
    const p = at(cx, cy, rx, ry, th), t = th * Math.PI / 180;
    return head(p[0], p[1], -rx * Math.sin(t), -ry * Math.cos(t));
  };
  const box = function (x, y, s) { return "<rect x='" + x + "' y='" + y + "' width='20' height='18' stroke-width='1.2'/>" + tx(x + 10, y + 14, s, "middle", 13, true); };
  const NTS = function (x, y) { return tx(x, y, "not to scale", "end", 10); };

  // Q1: Sun – Moon – Earth in line during a solar eclipse; four lettered boxes P, Q, R, S where the paper has empty boxes
  const ECLIPSE = (function () {
    let s = SVG0(420, 236);
    s += "<circle cx='78' cy='124' r='62'/><circle cx='268' cy='124' r='15'/><circle cx='362' cy='124' r='50'/>";
    s += ln(80, 62, 311, 118, " stroke-dasharray='5 4' stroke-width='1.1'") + ln(80, 186, 311, 130, " stroke-dasharray='5 4' stroke-width='1.1'");
    s += "<ellipse cx='313' cy='124' rx='3' ry='7' fill='currentColor'/>";
    s += box(60, 8, "P") + ln(70, 26, 70, 80);
    s += box(258, 170, "Q") + ln(268, 139, 268, 170);
    s += box(330, 14, "R") + ln(338, 32, 314, 117);
    s += box(388, 196, "S") + ln(396, 196, 378, 150);
    return s + NTS(416, 232) + "</svg>";
  })();

  // Q2: orbits of Mercury, Venus, Earth and Mars (all moving counter-clockwise) at one moment
  const ORBITS4 = (function () {
    const c = [170, 162];
    let s = SVG0(340, 344);
    s += "<circle cx='170' cy='162' r='18' fill='currentColor' fill-opacity='0.25'/>" + tx(170, 166, "Sun", "middle", 11);
    [[45, 270, 300, 4, "Mercury", 0, 17], [75, 120, 150, 6, "Venus", 30, 2], [100, 0, 15, 6, "Earth", 30, 4], [150, 270, 285, 6, "Mars", 0, 20]].forEach(function (o) {
      s += "<circle cx='170' cy='162' r='" + o[0] + "' stroke-width='1.1'/>" + ccw(c[0], c[1], o[0], o[0], o[2]);
      const p = at(c[0], c[1], o[0], o[0], o[1]);
      s += dot(p[0], p[1], o[3], 0.35) + tx(p[0] + 8 + (o[5] ? 4 : 0) - (o[5] ? 0 : 8), p[1] + o[6], o[4], o[5] ? "start" : "middle", 11);
    });
    return s + NTS(336, 340) + "</svg>";
  })();

  // Q2(d): a stretched orbit of an asteroid; the Sun sits near one end. P, Q, R, T mark four places on the path.
  const ASTEROID = (function () {
    const cx = 170, cy = 128, a = 112, b = 60, al = -40 * Math.PI / 180, c = Math.sqrt(a * a - b * b);
    const P = function (u, v) { return [cx + u * Math.cos(al) - v * Math.sin(al), cy + u * Math.sin(al) + v * Math.cos(al)]; };
    const on = function (t) { const r = t * Math.PI / 180; return P(a * Math.cos(r), b * Math.sin(r)); };
    let s = SVG0(340, 262);
    s += "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + a + "' ry='" + b + "' transform='rotate(-40 " + cx + " " + cy + ")' stroke-width='1.2'/>";
    const f = P(-c, 0);
    s += dot(f[0], f[1], 10, 0.35) + tx(f[0] + 14, f[1] + 16, "Sun", "start", 11);
    [[0, "P"], [90, "Q"], [180, "R"], [270, "T"]].forEach(function (m) {
      const p = on(m[0]), dx = p[0] - cx, dy = p[1] - cy, d = Math.sqrt(dx * dx + dy * dy);
      s += dot(p[0], p[1], 2.5, 1) + tx(p[0] + 15 * dx / d, p[1] + 15 * dy / d + 5, m[1], "middle", 13, true);
    });
    const ast = on(40);
    s += dot(ast[0], ast[1], 5, 0.4) + ln(ast[0] + 6, ast[1] - 2, ast[0] + 30, ast[1] - 10, " stroke-width='0.9'") + tx(ast[0] + 32, ast[1] - 10, "asteroid", "start", 11);
    const h1 = on(135), h0 = on(130);
    s += head(h1[0], h1[1], h1[0] - h0[0], h1[1] - h0[1]);
    return s + NTS(336, 258) + "</svg>";
  })();

  // Q3: the planets' orbits drawn flat (seen almost edge-on) and Pluto's orbit tilted across them
  const PLUTO = (function () {
    const cx = 172, cy = 104;
    let s = SVG0(360, 210);
    s += dot(cx, cy, 11, 0.25) + tx(cx, cy + 4, "Sun", "middle", 9);
    const pl = [[24, -70, "Mercury"], [36, 40, "Venus"], [50, 150, "Earth"], [66, -30, "Mars"], [92, 168, "Jupiter"], [118, -95, "Saturn"], [146, -12, "Uranus"], [166, 28, "Neptune"]];
    pl.forEach(function (o) {
      const ry = r1(o[0] * 0.24);
      s += "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + o[0] + "' ry='" + ry + "' stroke-width='0.9'/>";
      const p = at(cx, cy, o[0], ry, o[1]);
      s += dot(p[0], p[1], 2.6, 0.8) + tx(p[0] + (o[1] > 90 && o[1] < 270 ? -4 : 4), p[1] + (o[1] < 0 ? 12 : -4), o[2], o[1] > 90 && o[1] < 270 ? "end" : "start", 10);
    });
    s += "<ellipse cx='" + cx + "' cy='" + (cy + 4) + "' rx='176' ry='48' transform='rotate(-16 " + cx + " " + (cy + 4) + ")' stroke-width='0.9'/>";
    const al = -16 * Math.PI / 180, u = 176 * Math.cos(1.75), v = -48 * Math.sin(1.75);
    const px = cx + u * Math.cos(al) - v * Math.sin(al), py = cy + 4 + u * Math.sin(al) + v * Math.cos(al);
    s += dot(px, py, 2.6, 0.8) + tx(px - 4, py - 6, "Pluto", "end", 10);
    return s + NTS(356, 206) + "</svg>";
  })();

  // Q4(b): Venus and Earth on their orbits around the Sun
  const VENUS_EARTH = (function () {
    let s = SVG0(300, 236);
    s += dot(150, 118, 14, 1) + tx(150, 148, "Sun", "middle", 11);
    s += "<circle cx='150' cy='118' r='58' stroke-width='1.1'/><circle cx='150' cy='118' r='98' stroke-width='1.1'/>";
    s += ccw(150, 118, 58, 58, 215) + ccw(150, 118, 98, 98, 150);
    const v = at(150, 118, 58, 58, 150), e = at(150, 118, 98, 98, 55);
    s += dot(v[0], v[1], 8, 0.3) + tx(v[0] - 4, v[1] - 12, "Venus", "middle", 11) + dot(e[0], e[1], 9, 0.3) + tx(e[0] + 13, e[1] + 4, "Earth", "start", 11);
    return s + NTS(296, 232) + "</svg>";
  })();

  // Q4(c): Ptolemy's arrangement — the Earth in the middle, then Moon, Mercury, Venus, Sun, Mars, Jupiter, Saturn
  const PTOLEMY = (function () {
    let s = SVG0(330, 330);
    s += dot(165, 165, 5, 1) + tx(165, 182, "Earth", "middle", 10);
    [[26, 80, "Moon"], [44, 245, "Mercury"], [62, 55, "Venus"], [80, 112, "Sun"], [102, 0, "Mars"], [126, 222, "Jupiter"], [150, 118, "Saturn"]].forEach(function (o) {
      s += "<circle cx='165' cy='165' r='" + o[0] + "' stroke-width='1' stroke-dasharray='6 3'/>";
      const p = at(165, 165, o[0], o[0], o[1]);
      s += dot(p[0], p[1], 4, 1) + tx(p[0] + 6, p[1] - 5, o[2], "start", 10);
    });
    return s + NTS(326, 326) + "</svg>";
  })();

  // Q5: the Hubble telescope on its orbit around the Earth
  const HUBBLE = (function () {
    let s = SVG0(340, 180);
    s += "<circle cx='150' cy='88' r='40'/>";
    s += "<path d='M128,70 C138,60 152,64 156,74 C160,84 148,92 140,88 C132,86 124,80 128,70 Z' fill='currentColor' fill-opacity='0.25' stroke-width='0.8'/>";
    s += "<path d='M160,98 C170,94 178,102 174,110 C168,116 158,112 160,98 Z' fill='currentColor' fill-opacity='0.25' stroke-width='0.8'/>";
    s += "<circle cx='150' cy='88' r='74' stroke-width='1.1'/>" + ccw(150, 88, 74, 74, 250);
    s += "<rect x='70' y='76' width='14' height='6' transform='rotate(-20 77 79)' fill='currentColor' fill-opacity='0.5'/>";
    s += tx(62, 70, "Hubble", "end", 11) + tx(62, 84, "telescope", "end", 11);
    s += ln(168, 70, 210, 24, " stroke-width='0.9'") + tx(214, 24, "Earth", "start", 11);
    s += ln(224, 84, 236, 84, " stroke-width='0.9'") + tx(240, 82, "orbit of the", "start", 11) + tx(240, 96, "Hubble telescope", "start", 11);
    return s + NTS(336, 176) + "</svg>";
  })();

  // a bar chart: [label, value or null]; vmax with grid every "step"
  const BARS = function (w, h, data, vmax, step, ylab) {
    const x0 = 64, y0 = h - 50, top = 16, bw = (w - x0 - 8) / data.length, k = (y0 - top) / vmax;
    let s = SVG0(w, h);
    for (let v = step; v <= vmax; v += step) s += ln(x0, y0 - v * k, w - 8, y0 - v * k, " stroke-width='0.6' stroke-opacity='0.5'");
    for (let v = 0; v <= vmax; v += step) s += tx(x0 - 5, y0 - v * k + 4, String(v), "end", 10);
    s += ln(x0, y0, w - 8, y0) + ln(x0, y0, x0, top - 6);
    data.forEach(function (d, i) {
      const x = x0 + i * bw;
      if (d[1] != null) s += "<rect x='" + r1(x + bw * 0.18) + "' y='" + r1(y0 - d[1] * k) + "' width='" + r1(bw * 0.64) + "' height='" + r1(d[1] * k) + "' fill='currentColor' fill-opacity='0.2' stroke-width='1'/>";
      s += "<text x='" + r1(x + bw / 2) + "' y='" + (y0 + 10) + "' fill='currentColor' stroke='none' font-size='10' text-anchor='end' transform='rotate(-35 " + r1(x + bw / 2) + " " + (y0 + 10) + ")'>" + d[0] + "</text>";
    });
    s += ylab.map(function (l, i) { return tx(6, top + 30 + i * 13, l, "start", 10); }).join("");
    return s + "</svg>";
  };
  const SIZES = BARS(360, 250, [["Mercury", 0.4], ["Venus", 0.95], ["Earth", 1], ["Mars", 0.55], ["Jupiter", 11.2], ["Saturn", 9.4], ["Uranus", null]], 12, 1,
    ["size of", "planet", "compared", "to Earth"]);
  const GRAV = BARS(380, 260, [["Mercury", 3.7], ["Venus", 8.9], ["Earth", 9.7], ["Mars", 3.4], ["Jupiter", 25.6], ["Saturn", 11.1], ["Uranus", 9.0], ["Neptune", null], ["Pluto", 0.6]], 30, 5,
    ["gravity", "(N/kg)"]);

  // Q6: the inner orbits around X (Y is the innermost planet), the outer planets' orbits and a comet's long orbit
  const SOLAR = (function () {
    const cx = 100, cy = 196, rot = -14;
    const E = function (rx, ry, th) {
      const t = th * Math.PI / 180, al = rot * Math.PI / 180, u = rx * Math.cos(t), v = -ry * Math.sin(t);
      return [cx + u * Math.cos(al) - v * Math.sin(al), cy + u * Math.sin(al) + v * Math.cos(al)];
    };
    const orbit = function (rx, ry) { return "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry + "' transform='rotate(" + rot + " " + cx + " " + cy + ")' stroke-width='0.9'/>"; };
    let s = SVG0(360, 270) + "<rect x='2' y='2' width='356' height='266' stroke-width='1'/>";
    s += dot(cx, cy, 9, 1) + tx(cx + 13, cy + 5, "X", "start", 13, true);
    [[22, 13, 150, "Y", true], [38, 21, 10, "Venus"], [56, 30, 250, "Earth"], [76, 40, 60, "Mars"]].forEach(function (o) {
      s += orbit(o[0], o[1]);
      const p = E(o[0], o[1], o[2]);
      s += dot(p[0], p[1], 4, 1) + tx(p[0] + (o[4] ? -7 : 7), p[1] + (o[4] ? -3 : -4), o[3], o[4] ? "end" : "start", o[4] ? 13 : 10, !!o[4]);
    });
    [[220, 110, 106, "Jupiter"], [262, 132, 80, "Saturn"], [300, 152, 92, "Uranus"], [336, 170, 70, "Neptune"], [366, 186, 41, "Pluto"]].forEach(function (o) {
      s += orbit(o[0], o[1]);
      const p = E(o[0], o[1], o[2]);
      s += dot(p[0], p[1], o[3] === "Jupiter" || o[3] === "Saturn" ? 7 : 4.5, 1) + (o[3] === "Pluto" ? tx(p[0] - 8, p[1] + 12, o[3], "end", 10) : tx(p[0] + 9, p[1] + 4, o[3], "start", 10));
    });
    // the comet: a long thin orbit passing close to X and far out to the upper right
    s += "<ellipse cx='205' cy='120' rx='160' ry='34' transform='rotate(-36 205 120)' stroke-width='1' stroke-dasharray='4 3'/>";
    s += dot(202, 163, 2.5, 1) + tx(208, 172, "comet", "start", 11, true) + tx(118, 128, "orbit of comet", "end", 10);
    return s + NTS(354, 262) + "</svg>";
  })();

  // Q8: A in the middle of a big oval orbit; B at one end with a small orbit; C on that small orbit; a satellite near B
  const SKY = (function () {
    let s = SVG0(380, 220);
    s += "<ellipse cx='175' cy='112' rx='160' ry='62' stroke-width='1.1' stroke-dasharray='5 3'/>" + ccw(175, 112, 160, 62, 270) + ccw(175, 112, 160, 62, 100);
    s += "<circle cx='150' cy='112' r='30' fill='currentColor' fill-opacity='0.2'/>" + tx(150, 117, "A", "middle", 13, true);
    s += "<circle cx='335' cy='112' r='10' fill='currentColor' fill-opacity='0.3'/>" + tx(335, 116, "B", "middle", 10, true);
    s += "<ellipse cx='335' cy='112' rx='24' ry='9' transform='rotate(-30 335 112)' stroke-width='0.9'/>";
    s += dot(353, 118, 3.5, 1) + ln(354, 122, 364, 176, " stroke-width='0.9'") + tx(364, 190, "C", "middle", 13, true);
    s += "<rect x='341' y='93' width='7' height='4' fill='currentColor'/>" + ln(345, 92, 330, 36, " stroke-width='0.9'") + tx(330, 18, "artificial", "middle", 10) + tx(330, 30, "satellite", "middle", 10);
    return s + NTS(376, 216) + "</svg>";
  })();

  // Q9: Alfie's model — balls on wires joined to one stand
  const MODEL = (function () {
    let s = SVG0(340, 210);
    s += ln(64, 100, 64, 190, " stroke-width='2'") + ln(30, 190, 100, 190, " stroke-width='3'");
    s += "<circle cx='64' cy='58' r='40' fill='currentColor' fill-opacity='0.2'/>" + tx(64, 12, "A", "middle", 13, true);
    [[118, 54, 4, "B", 110], [158, 52, 10, "C", 118], [204, 50, 10, "D", 126], [258, 52, 10, "F", 134], [306, 50, 18, "G", 142]].forEach(function (b) {
      s += "<circle cx='" + b[0] + "' cy='" + b[1] + "' r='" + b[2] + "' fill='currentColor' fill-opacity='0.12'/>";
      s += "<path d='M64," + b[4] + " H" + b[0] + " V" + (b[1] + b[2]) + "' stroke-width='1'/>" + tx(b[0], b[1] - b[2] - 6, b[3], "middle", 13, true);
    });
    s += "<circle cx='222' cy='46' r='3.5' fill='currentColor' fill-opacity='0.4'/><path d='M222,50 V70 H204' stroke-width='0.9'/>" + tx(224, 36, "E", "start", 13, true);
    return s + "</svg>";
  })();

  const LETTERS3 = ["A", "B", "C"];
  const LETTERS7 = ["A", "B", "C", "D", "E", "F", "G"];
  const PQRS = ["P", "Q", "R", "S"];

  ex.parts.push({ id: "space", order: 3, title: T("Không gian", "Space"),
    paper: T("Bỏ câu 7 (góc Trái Đất đi trên quỹ đạo mỗi ngày, ngày sao) và câu 8(d)(e) (đường đi của Mặt Trời trên bầu trời mùa hè, mùa đông): ngoài chương trình lớp 7.",
      "Skipped Q7 (the angle the Earth moves in one day, the sidereal day) and Q8(d)(e) (the Sun's path across the sky in summer and winter): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "SPCQ1", topic: T("Nhật thực và chu kì Saros", "A solar eclipse and the Saros cycle"),
      stim: [TXT("Hình vẽ vị trí của Mặt Trời, Mặt Trăng và Trái Đất trong một lần nhật thực (không theo tỉ lệ). Đề có bốn ô trống; ở đây các ô được ghi chữ P, Q, R, S.",
        "The drawing shows the Sun, the Moon and the Earth during a solar eclipse (not to scale). The paper has four empty boxes; here they carry the letters P, Q, R and S."),
        SVG(ECLIPSE, "Nhật thực: ba vật thẳng hàng, bốn ô P, Q, R, S.", "A solar eclipse: three bodies in line, four boxes P, Q, R, S.")], items: [
      { id: "a", marks: 2, ask: T("(a) Ô nào chỉ: 1. Trái Đất; 2. Mặt Trăng; 3. Mặt Trời; 4. vùng đang có nhật thực toàn phần?", "(a) Which box points to: 1. the Earth; 2. the Moon; 3. the Sun; 4. a region where a total eclipse of the Sun is happening?"),
        fields: [mc("1. Trái Đất / the Earth", PQRS, 3), mc("2. Mặt Trăng / the Moon", PQRS, 1), mc("3. Mặt Trời / the Sun", PQRS, 0), mc("4. nhật thực toàn phần / total eclipse", PQRS, 2)],
        think: [T("Trong ba vật, vật nào lớn nhất? Vật nào nhỏ nhất? Nhật thực xảy ra khi vật nào đứng ở giữa?", "Of the three bodies, which is biggest and which is smallest? In a solar eclipse, which one is in the middle?"),
          T("Tia sáng đi thẳng. Hai đường nét đứt gặp nhau ở đâu? Người đứng ở chỗ tối hẳn đó thấy gì?", "Light travels in straight lines. Where do the two dashed lines meet? What does a person standing in that fully dark spot see?")],
        links: [L(6, "6.5", 3), L(6, "6.5", 4), L(6, "6.5", 2)],
        answer: A("1. Trái Đất: S. 2. Mặt Trăng: Q. 3. Mặt Trời: P. 4. Vùng nhật thực toàn phần: R (chấm đen nhỏ trên Trái Đất, chỗ bóng của Mặt Trăng rơi xuống).",
          "1. the Earth: S. 2. the Moon: Q. 3. the Sun: P. 4. the total-eclipse region: R (the small dark patch on the Earth where the Moon's shadow falls).",
          "Bài 6.5, ý 4: nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất; ý 5: ai ở giữa bóng của Mặt Trăng thì thấy nhật thực toàn phần. Vật lớn bên trái là Mặt Trời (P), vật nhỏ ở giữa là Mặt Trăng (Q), vật bên phải là Trái Đất (S); chấm đen nơi hai đường nét đứt gặp mặt Trái Đất là vùng bóng tối (R).",
          "Lesson 6.5, idea 4: a solar eclipse happens when the Moon comes between the Sun and the Earth; idea 5: people in the middle of the Moon's shadow see a total eclipse. The big body on the left is the Sun (P), the small one in the middle is the Moon (Q), the one on the right is the Earth (S); the dark patch where the dashed lines reach the Earth is the shadow (R).") },
      { id: "b1", marks: 1, stim: [{ type: "table", caption: T("Ngày của một số lần nhật thực trong chu kì Saros", "Dates of some eclipses in the Saros cycle"),
          head: [T("lần nhật thực", "eclipse"), T("ngày", "date")],
          rows: [[T("lần 1", "eclipse 1"), "20th July 1963"], [T("lần 2", "eclipse 2"), "31st July 1981"], [T("lần 3", "eclipse 3"), "11th August 1999"], [T("lần 4", "eclipse 4"), "……"]], rowHead: true }],
        ask: T("(b) Các nhà khoa học tìm ra một chu kì nhật thực lặp lại đều đặn, gọi là chu kì Saros. Dự đoán ngày (ngày và tháng) của lần nhật thực thứ 4.", "(b) Scientists found a regular cycle of eclipses called the Saros cycle. Predict the day and month of eclipse 4."),
        fields: [mc("", [T("11 tháng 8", "11th August"), T("22 tháng 8", "22nd August"), T("31 tháng 7", "31st July"), T("2 tháng 9", "2nd September")], 1)],
        think: [T("Từ lần 1 tới lần 2 cách nhau bao nhiêu năm và bao nhiêu ngày? Từ lần 2 tới lần 3 có cùng khoảng cách đó không?", "From eclipse 1 to eclipse 2, how many years and how many days pass? Is the gap from eclipse 2 to eclipse 3 the same?"),
          T("Cộng đúng khoảng cách đó vào ngày của lần 3. Tháng 8 có 31 ngày.", "Add the same gap to the date of eclipse 3. August has 31 days.")],
        links: [L(6, "6.5", 10), X(6, "6.5")],
        answer: A("Khoảng 22 tháng 8 (đáp án chấp nhận 21, 22 hoặc 23 tháng 8). Mỗi lần cách nhau 18 năm và khoảng 11 ngày: 11/8 + 11 ngày = 22/8.",
          "About 22nd August (21st, 22nd or 23rd August are accepted). Each eclipse comes 18 years and about 11 days after the last: 11th August + 11 days = 22nd August.",
          "Bài 6.5, ý 11: từ xưa người ta đã dự đoán nhật thực nhờ một quy luật lặp lại sau 223 tháng âm lịch; Mở rộng 6.5: 223 × 29,5 ngày ≈ 18 năm – đó là chu kì Saros. Trong bảng, 20/7/1963 → 31/7/1981 và 31/7/1981 → 11/8/1999 đều là 18 năm 11 ngày, nên lần sau là 11 ngày sau 11/8.",
          "Lesson 6.5, idea 11: eclipses were predicted long ago from a pattern repeating every 223 lunar months; Going further 6.5: 223 × 29.5 days ≈ 18 years – the Saros cycle. In the table 20 July 1963 → 31 July 1981 and 31 July 1981 → 11 August 1999 are both 18 years 11 days, so the next one is 11 days after 11 August.") },
      { id: "b2", marks: 1, ask: T("(b) (tiếp) Lần nhật thực thứ 4 rơi vào năm nào?", "(b) (continued) In which year is eclipse 4?"),
        fields: [num("năm / year", 2017, 0, "")],
        think: [T("Khoảng cách giữa hai lần liên tiếp là bao nhiêu năm (bỏ qua mấy ngày lẻ)?", "How many whole years apart are two eclipses in a row (ignore the extra days)?"),
          T("Cộng số năm đó vào năm của lần 3.", "Add that number of years to the year of eclipse 3.")],
        links: [L(6, "6.5", 10), X(6, "6.5")],
        answer: A("Năm 2017 (1999 + 18). Lần 4: khoảng 22 tháng 8 năm 2017.", "2017 (1999 + 18). Eclipse 4: about 22nd August 2017.",
          "Mở rộng 6.5: chu kì Saros dài khoảng 18 năm. 1981 − 1963 = 18 và 1999 − 1981 = 18, nên lần 4 là 1999 + 18 = 2017. (Thật vậy, ngày 21/8/2017 có nhật thực toàn phần ở Mỹ.)",
          "Going further 6.5: the Saros cycle is about 18 years. 1981 − 1963 = 18 and 1999 − 1981 = 18, so eclipse 4 is in 1999 + 18 = 2017. (Indeed, a total eclipse crossed the USA on 21 August 2017.)") }
    ] },
    // ---------------- Q2 ----------------
    { id: "SPCQ2", topic: T("Bốn hành tinh trong cùng: quỹ đạo, khoảng cách và một tiểu hành tinh", "Four inner planets: orbits, distances and an asteroid"),
      stim: [{ type: "table", caption: T("Thông tin về bốn hành tinh", "Information about four planets"),
        head: [T("hành tinh", "planet"), T("thời gian quay một vòng quanh Mặt Trời (năm Trái Đất)", "time taken to orbit the Sun (Earth years)"), T("khoảng cách tới Mặt Trời (triệu km)", "distance from the Sun (million km)")],
        rows: [["Mercury", "0.25", 60], ["Venus", "0.5", 108], ["Earth", "1.0", 150], ["Mars", "2.0", 228]], rowHead: true }], items: [
      { id: "a", marks: 2, stim: [SVG(ORBITS4, "Quỹ đạo và vị trí bốn hành tinh ở một thời điểm; mũi tên chỉ chiều chuyển động.", "The orbits and positions of the four planets at one moment; arrows show the direction of motion.")],
        ask: T("(a) Mỗi hành tinh sẽ ở đâu sau sáu tháng nữa? Mô tả (hoặc vẽ dấu X trên quỹ đạo của từng hành tinh).", "(a) Where will each planet be six months later? Describe it (or mark an X on each planet's orbit)."),
        think: [T("Sáu tháng là mấy phần của một năm Trái Đất? Dùng cột thứ hai của bảng: trong sáu tháng, mỗi hành tinh đi được bao nhiêu vòng?", "What fraction of an Earth year is six months? Use the second column: how many orbits does each planet complete in six months?"),
          T("Đi đúng một vòng (hay hai vòng) thì hành tinh trở về đâu? Đi nửa vòng, một phần tư vòng thì tới đâu – theo chiều mũi tên?", "After exactly one (or two) whole orbits, where is a planet? After half an orbit, or a quarter, where is it – following the arrows?")],
        links: [L(3, "3.2", 2), L(3, "3.3", 3), X(3, "3.3")],
        answer: A("Mercury (0,25 năm/vòng) đi đúng 2 vòng, Venus (0,5 năm) đi đúng 1 vòng → cả hai ở lại đúng chỗ cũ. Earth (1 năm) đi nửa vòng → sang phía đối diện (bên trái Mặt Trời). Mars (2 năm) đi một phần tư vòng ngược chiều kim đồng hồ → từ dưới cùng sang bên phải Mặt Trời.",
          "Mercury (0.25 years per orbit) makes exactly 2 orbits and Venus (0.5 years) exactly 1 → both are back where they are now. Earth (1 year) goes half way round → to the opposite side (left of the Sun). Mars (2 years) goes a quarter of the way round, anticlockwise → from the bottom to the right of the Sun.",
          "Bài 3.2, ý 3: mọi hành tinh quay quanh Mặt Trời cùng một chiều; Mở rộng 3.3: «một năm» của hành tinh là thời gian nó đi hết một vòng. Sáu tháng = 0,5 năm; chia 0,5 cho thời gian một vòng của mỗi hành tinh: Mercury 2 vòng, Venus 1 vòng, Earth ½ vòng, Mars ¼ vòng – rồi đi theo chiều mũi tên.",
          "Lesson 3.2, idea 3: all the planets orbit the Sun in the same direction; Going further 3.3: a planet's 'year' is the time for one orbit. Six months = 0.5 years; divide 0.5 by each orbit time: Mercury 2 orbits, Venus 1, Earth ½, Mars ¼ – then follow the arrows."),
        scheme: [S("Mercury và Venus ở đúng vị trí ban đầu (đi trọn 2 vòng và 1 vòng)", "Mercury and Venus are at their starting positions (2 and 1 whole orbits)", ["same place", "same position", "back", "where they", "start", "chỗ cũ", "vị trí cũ", "ban đầu", "trở lại"]),
          S("Earth ở phía đối diện; Mars đi một phần tư vòng theo chiều mũi tên (sang bên phải Mặt Trời)", "Earth on the opposite side; Mars a quarter of an orbit on in the direction of the arrow (to the right of the Sun)", ["opposite", "half", "quarter", "right", "đối diện", "nửa vòng", "một phần tư", "bên phải"])] },
      { id: "b1", marks: 1, ask: T("(b) Dùng bảng, tính khoảng cách nhỏ nhất giữa Trái Đất và Sao Kim (Venus).", "(b) Use the table to work out the smallest distance between the Earth and Venus."),
        fields: [num("gần nhất / closest", 42, 0, "million km")],
        think: [T("Coi quỹ đạo gần như hình tròn. Khi nào hai hành tinh ở gần nhau nhất: cùng một phía của Mặt Trời hay hai phía khác nhau?", "Treat the orbits as almost circles. When are two planets closest: on the same side of the Sun or on opposite sides?"),
          T("Cùng một phía thì khoảng cách giữa chúng là hiệu hay tổng hai khoảng cách tới Mặt Trời?", "On the same side, is the gap between them the difference or the sum of their distances from the Sun?")],
        links: [L(3, "3.3", 2), L(3, "3.2", 3)],
        answer: A("Gần nhất: 150 − 108 = 42 triệu km (hai hành tinh ở cùng một phía của Mặt Trời, thẳng hàng).", "Closest: 150 − 108 = 42 million km (both planets on the same side of the Sun, in line).",
          "Bài 3.3, ý 3: quỹ đạo của các hành tinh gần như tròn, nên khoảng cách tới Mặt Trời gần như không đổi. Khi Venus nằm giữa Mặt Trời và Trái Đất trên cùng một đường thẳng, khoảng cách giữa chúng là hiệu 150 − 108.",
          "Lesson 3.3, idea 3: the planets' orbits are almost circular, so each distance from the Sun hardly changes. When Venus is between the Sun and the Earth on one straight line, the gap is the difference 150 − 108.") },
      { id: "b2", marks: 1, ask: T("(b) (tiếp) Tính khoảng cách lớn nhất giữa Trái Đất và Sao Kim.", "(b) (continued) Work out the largest distance between the Earth and Venus."),
        fields: [num("xa nhất / furthest", 258, 0, "million km")],
        think: [T("Khi nào hai hành tinh xa nhau nhất? Mặt Trời nằm ở đâu khi đó?", "When are the two planets furthest apart? Where is the Sun then?"),
          T("Khi Mặt Trời ở giữa, đường nối hai hành tinh gồm hai đoạn nào nối tiếp nhau?", "With the Sun in the middle, which two lengths join up to make the line between the planets?")],
        links: [L(3, "3.3", 2)],
        answer: A("Xa nhất: 150 + 108 = 258 triệu km (hai hành tinh ở hai phía đối diện của Mặt Trời).", "Furthest: 150 + 108 = 258 million km (the planets on opposite sides of the Sun).",
          "Bài 3.3, ý 3: quỹ đạo gần như tròn. Khi Mặt Trời nằm giữa Venus và Trái Đất trên cùng một đường thẳng, khoảng cách giữa hai hành tinh là tổng hai khoảng cách tới Mặt Trời: 150 + 108.",
          "Lesson 3.3, idea 3: the orbits are almost circles. When the Sun is between Venus and the Earth on one straight line, the gap is the sum of the two distances from the Sun: 150 + 108.") },
      { id: "c", marks: 1, ask: T("(c) Ánh sáng đi được 300 000 km mỗi giây. Tính thời gian ánh sáng đi từ Mặt Trời tới Trái Đất (theo giây).", "(c) Light travels 300 000 km every second. Calculate how long light takes to travel from the Sun to the Earth, in seconds."),
        fields: [num("thời gian / time", 500, 1, "s")],
        think: [T("Đổi khoảng cách Trái Đất – Mặt Trời trong bảng ra km: «triệu km» nghĩa là nhân với bao nhiêu?", "Write the Earth–Sun distance from the table in km: 'million km' means multiply by what?"),
          T("Tốc độ = quãng đường ÷ thời gian. Muốn tìm thời gian thì lấy gì chia cho gì?", "Speed = distance ÷ time. To find the time, what do you divide by what?")],
        links: [X(3, "3.3"), L(3, "3.3", 3)],
        answer: A("Thời gian = quãng đường ÷ tốc độ = 150 000 000 km ÷ 300 000 km/s = 500 s (khoảng 8,3 phút).", "Time = distance ÷ speed = 150 000 000 km ÷ 300 000 km/s = 500 s (about 8.3 minutes).",
          "Mở rộng 3.3: tốc độ trung bình = quãng đường ÷ thời gian, nên thời gian = quãng đường ÷ tốc độ. Bảng cho Trái Đất cách Mặt Trời 150 triệu km = 150 000 000 km; chia cho 300 000 km/s được 500 s.",
          "Going further 3.3: average speed = distance ÷ time, so time = distance ÷ speed. The table gives the Earth 150 million km = 150 000 000 km from the Sun; divided by 300 000 km/s that is 500 s.") },
      { id: "d1", marks: 1, stim: [SVG(ASTEROID, "Đường đi của một tiểu hành tinh quanh Mặt Trời; P, Q, R, T là bốn vị trí trên đường đi (đề yêu cầu tự vẽ chữ S và F).", "The path of an asteroid around the Sun; P, Q, R and T are four places on the path (the paper asks you to draw the letters S and F).")],
        ask: T("(d)(i) Trên đường đi, ở vị trí nào tiểu hành tinh chuyển động chậm nhất? Ở vị trí nào nhanh nhất?", "(d)(i) At which place on its path is the asteroid moving slowest? At which place is it fastest?"),
        fields: [mc("chậm nhất / slowest (S)", ["P", "Q", "R", "T"], 0), mc("nhanh nhất / fastest (F)", ["P", "Q", "R", "T"], 2)],
        think: [T("Nhớ quy luật của các hành tinh: hành tinh gần Mặt Trời chuyển động nhanh hơn hay chậm hơn hành tinh ở xa?", "Remember the rule for planets: does a planet near the Sun move faster or slower than one far away?"),
          T("Trên đường đi dẹt này, điểm nào gần Mặt Trời nhất, điểm nào xa nhất?", "On this stretched path, which place is nearest the Sun and which is furthest away?")],
        links: [X(3, "3.3"), L(3, "3.3", 3)],
        answer: A("Chậm nhất (S): P – đầu xa Mặt Trời nhất. Nhanh nhất (F): R – đầu gần Mặt Trời nhất.", "Slowest (S): P – the end furthest from the Sun. Fastest (F): R – the end nearest the Sun.",
          "Mở rộng 3.3: sao chổi (và tiểu hành tinh) có quỹ đạo dẹt: lại gần Mặt Trời thì chạy rất nhanh, ở xa thì rất chậm – «càng gần, càng nhanh» (bài 3.3, ý 4: Sao Thủy gần nhất nên nhanh nhất). R ở sát Mặt Trời nên nhanh nhất; P ở đầu kia, xa nhất, nên chậm nhất.",
          "Going further 3.3: comets (and asteroids) on stretched orbits move very fast near the Sun and very slowly far away – 'closer means faster' (lesson 3.3, idea 4: Mercury is closest, so it is fastest). R is right next to the Sun, so fastest; P at the other end is furthest, so slowest.") },
      { id: "d2", marks: 1, ask: T("(d)(ii) Giải thích vì sao tốc độ của tiểu hành tinh thay đổi.", "(d)(ii) Explain why the speed of the asteroid changes."),
        think: [T("Lực nào tác dụng lên tiểu hành tinh trong chân không? Lực đó do vật nào gây ra?", "Which force acts on the asteroid in the vacuum of space? Which body causes it?"),
          T("Lực đó mạnh hơn khi tiểu hành tinh ở gần hay ở xa vật ấy?", "Is that force stronger when the asteroid is near that body or far from it?")],
        links: [L(3, "3.3", 1), L(3, "3.3", 7), X(3, "3.3")],
        answer: A("Vì lực hấp dẫn của Mặt Trời kéo tiểu hành tinh. Ở gần Mặt Trời lực hút mạnh hơn nên nó được kéo nhanh lên; ở xa lực yếu hơn nên nó chậm lại.",
          "Because it is attracted by the Sun's gravity. Near the Sun the pull is stronger, so it is pulled faster; far away the pull is weaker, so it slows down.",
          "Bài 3.3, ý 2: lực hấp dẫn của Mặt Trời giữ các vật trên quỹ đạo và yếu dần khi ra xa; ý 8: trong chân không, lực duy nhất là lực hấp dẫn. Vậy tốc độ thay đổi chỉ do lực hút của Mặt Trời mạnh, yếu khác nhau dọc đường đi.",
          "Lesson 3.3, idea 2: the Sun's gravity holds things in orbit and gets weaker further away; idea 8: in a vacuum the only force is gravity. So the speed changes only because the Sun's pull is stronger or weaker along the path."),
        scheme: [S("lực hấp dẫn của Mặt Trời hút nó (mạnh hơn khi ở gần Mặt Trời)", "it is attracted by the Sun's gravity (stronger near the Sun)", ["gravity", "gravitational", "pull", "attract", "hấp dẫn", "lực hút", "hút"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "SPCQ3", topic: T("Sao Diêm Vương có phải là hành tinh không?", "Is Pluto a planet?"),
      stim: [TXT("Sao Diêm Vương (Pluto) được phát hiện năm 1930 và được xếp là một hành tinh. Năm 2006, các nhà khoa học thống nhất rằng Pluto không phải là hành tinh.",
        "Pluto was discovered in 1930 and classified as a planet. In 2006 scientists agreed that Pluto is not a planet.")], items: [
      { id: "a1", marks: 1, stim: [SVG(PLUTO, "Hệ Mặt Trời: quỹ đạo các hành tinh và quỹ đạo của Pluto (không theo tỉ lệ).", "Our solar system: the planets' orbits and Pluto's orbit (not to scale).")],
        ask: T("(a)(i) Nhìn hình: điều gì ủng hộ ý kiến Pluto là một hành tinh?", "(a)(i) From the diagram, what supports the idea that Pluto is a planet?"),
        think: [T("Tám hành tinh trong hình cùng làm một việc gì? Pluto có làm việc đó không?", "What do all eight planets in the diagram do? Does Pluto do it too?"),
          T("Chỉ nói «nó có quỹ đạo» là chưa đủ: quỹ đạo quanh vật nào?", "Just 'it has an orbit' is not enough: an orbit around what?")],
        links: [L(3, "3.2", 2), X(3, "3.2")],
        answer: A("Pluto quay quanh Mặt Trời (giống các hành tinh).", "Pluto orbits the Sun (like the planets do).",
          "Bài 3.2, ý 3: mọi hành tinh đi theo quỹ đạo quanh Mặt Trời. Trên hình, quỹ đạo của Pluto cũng bao quanh Mặt Trời – đó là điểm giống hành tinh. Mở rộng 3.2: Pluto quả thật có quay quanh Mặt Trời.",
          "Lesson 3.2, idea 3: all the planets follow an orbit around the Sun. In the diagram Pluto's orbit goes round the Sun too – that is how it is like a planet. Going further 3.2: Pluto does orbit the Sun."),
        scheme: [S("nó quay quanh Mặt Trời", "it orbits / goes round the Sun", ["orbits the sun", "round the sun", "around the sun", "quanh mặt trời", "quay quanh"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nhìn hình: điều gì ủng hộ ý kiến Pluto không phải là hành tinh?", "(a)(ii) From the diagram, what supports the idea that Pluto is not a planet?"),
        think: [T("So quỹ đạo của Pluto với tám quỹ đạo kia: chúng có nằm trên cùng một «mặt phẳng» không?", "Compare Pluto's orbit with the other eight: do they lie in the same flat plane?"),
          T("Đề hỏi «nhìn hình». Kích thước của Pluto có thể hiện trong hình không?", "The question says 'from the diagram'. Does the diagram show Pluto's size?")],
        links: [L(3, "3.2", 3), X(3, "3.2")],
        answer: A("Quỹ đạo của Pluto nghiêng, không nằm cùng mặt phẳng với quỹ đạo các hành tinh khác.", "Pluto's orbit is tilted: it is not in the same plane as the other planets' orbits.",
          "Bài 3.2, ý 4: mọi hành tinh quay quanh Mặt Trời trong cùng một mặt phẳng nên Hệ Mặt Trời trông dẹt. Trên hình, quỹ đạo của Pluto cắt chéo qua các quỹ đạo kia – khác hẳn tám hành tinh. (Đáp án không nhận «nó quá nhỏ» vì hình không cho thấy điều đó.)",
          "Lesson 3.2, idea 4: all the planets orbit the Sun in the same plane, so the Solar System looks flat. In the diagram Pluto's orbit cuts across the others at an angle – unlike all eight planets. ('It is too small' does not score here: the diagram does not show that.)"),
        scheme: [S("quỹ đạo nghiêng / không cùng mặt phẳng / lệch góc với các hành tinh khác", "its orbit is tilted / not in the same plane / at a different angle to the others", ["plane", "tilt", "angle", "not in line", "mặt phẳng", "nghiêng", "lệch", "chéo"])] },
      { id: "b", marks: 1, stim: [{ type: "table", caption: T("Đường kính các hành tinh (số liệu in trên đề)", "Diameters of the planets (as printed on the paper)"),
          head: [T("hành tinh", "planet"), T("đường kính (km)", "diameter (km)")],
          rows: [["Mercury", 4800], ["Venus", 12200], ["Earth", 12800], ["Mars", 6800], ["Jupiter", 142600], ["Saturn", 120200], ["Uranus", 49000], ["Neptune", 50000]], rowHead: true },
        TXT("Pluto có đường kính 2 300 km.", "Pluto has a diameter of 2 300 km.")],
        ask: T("(b) Thông tin này gợi ý vì sao Pluto không phải là hành tinh?", "(b) How does this information suggest to scientists that Pluto is not a planet?"),
        think: [T("Tìm hành tinh nhỏ nhất trong bảng. Pluto lớn hơn hay nhỏ hơn nó?", "Find the smallest planet in the table. Is Pluto bigger or smaller than it?"),
          T("Câu trả lời cần so sánh, không chỉ nói «nó rất nhỏ».", "The answer needs a comparison, not just 'it is very small'.")],
        links: [X(3, "3.2"), L(3, "3.2", 7)],
        answer: A("Pluto nhỏ hơn mọi hành tinh: đường kính của nó (2 300 km) nhỏ hơn cả hành tinh nhỏ nhất là Mercury (4 800 km).", "Pluto is smaller than all the planets: its diameter (2 300 km) is less than even the smallest planet, Mercury (4 800 km).",
          "Mở rộng 3.2: Pluto nhỏ hơn mọi hành tinh rất nhiều nên nay được xếp là hành tinh lùn. So với bảng: số nhỏ nhất là 4 800 km (Mercury), mà Pluto chỉ 2 300 km – chưa bằng một nửa.",
          "Going further 3.2: Pluto is far smaller than every planet, so it is now called a dwarf planet. In the table the smallest is 4 800 km (Mercury), and Pluto is only 2 300 km – less than half of that."),
        scheme: [S("Pluto có đường kính nhỏ nhất / nhỏ hơn mọi hành tinh", "Pluto has the smallest diameter / all the planets are bigger", ["smallest", "smaller than", "too small", "bigger", "nhỏ nhất", "nhỏ hơn", "lớn hơn", "quá nhỏ"])] },
      { id: "c", marks: 1, ask: T("(c) Có một vật tên là Charon quay quanh Pluto. Điều này ủng hộ ý kiến Pluto là hành tinh như thế nào?", "(c) An object called Charon orbits Pluto. How does this support the idea that Pluto is a planet?"),
        think: [T("Một vật quay quanh một hành tinh thì được gọi là gì? Trái Đất có vật nào như thế không?", "What do we call an object that orbits a planet? Does the Earth have one?"),
          T("Chỉ nhắc lại «Charon quay quanh Pluto» là chưa đủ – hãy nói Charon là gì và so với các hành tinh khác.", "Repeating 'Charon orbits Pluto' is not enough – say what Charon is and compare with other planets.")],
        links: [L(6, "6.5", 7), X(3, "3.2")],
        answer: A("Charon là một mặt trăng (vệ tinh) của Pluto, mà các hành tinh khác cũng có mặt trăng (như Trái Đất có Mặt Trăng).", "Charon is a moon (satellite) of Pluto, and other planets have moons too (like the Earth's Moon).",
          "Mở rộng 3.2: Pluto có mặt trăng, lớn nhất là Charon. Bài 6.5, ý 8: Mặt Trăng đi trên quỹ đạo quanh Trái Đất. Hành tinh thường có mặt trăng quay quanh, nên việc Pluto có mặt trăng là một điểm giống hành tinh.",
          "Going further 3.2: Pluto has moons, the largest is Charon. Lesson 6.5, idea 8: the Moon moves on an orbit around the Earth. Planets often have moons orbiting them, so Pluto having a moon makes it look like a planet."),
        scheme: [S("Charon là mặt trăng / vệ tinh; các hành tinh khác cũng có mặt trăng", "Charon is a moon / satellite; other planets have moons too", ["moon", "satellite", "mặt trăng", "vệ tinh"])] },
      { id: "d", marks: 1, stim: [{ type: "table", caption: T("Khí quyển của một số vật trong Hệ Mặt Trời", "The atmosphere of some objects in our solar system"),
          head: [T("vật", "object"), T("khí quyển", "atmosphere")],
          rows: [["Mercury", T("không có", "none")], ["Venus", T("chủ yếu là carbon dioxide", "mainly carbon dioxide")], ["Earth", T("chủ yếu là nitrogen và oxygen", "mainly nitrogen and oxygen")],
            ["Neptune", T("hydrogen, helium và methane", "hydrogen, helium and methane")], [T("Mặt Trăng của Trái Đất", "Earth's moon"), T("không có", "none")],
            [T("Titan (một mặt trăng)", "Titan (a moon)"), T("nitrogen và methane", "nitrogen and methane")], ["Pluto", T("nitrogen và methane", "nitrogen and methane")]], rowHead: true }],
        ask: T("(d) Người ta không dùng khí quyển để phân loại một vật là mặt trăng hay hành tinh. Dùng bảng, nêu một lí do.", "(d) Atmosphere is not used to decide whether an object is a moon or a planet. Use the table to suggest a reason."),
        think: [T("Tìm trong bảng: có hành tinh nào không có khí quyển không? Có mặt trăng nào lại có khí quyển không?", "Look in the table: is there a planet with no atmosphere? Is there a moon that does have one?"),
          T("Nếu cả hành tinh lẫn mặt trăng đều có thể có (hoặc không có) khí quyển, thì khí quyển có giúp phân biệt chúng không?", "If both planets and moons can have (or not have) an atmosphere, can the atmosphere tell them apart?")],
        links: [L(3, "3.2", 1), L(3, "3.2", 8)],
        answer: A("Vì cả hành tinh và mặt trăng đều có thể có khí quyển (Titan là mặt trăng nhưng có khí quyển; Mercury là hành tinh nhưng không có) – không có quy luật nào.",
          "Because both planets and moons can have atmospheres (Titan is a moon with an atmosphere; Mercury is a planet without one) – there is no pattern.",
          "Bài 3.2, ý 2 và 9: nhà khoa học tìm bằng chứng và xem nó ủng hộ hay mâu thuẫn với một ý kiến. Trong bảng, khí quyển xuất hiện ở cả hành tinh lẫn mặt trăng và thiếu ở cả hai loại, nên nó không phải bằng chứng để phân loại.",
          "Lesson 3.2, ideas 2 and 9: scientists look for evidence and check whether it supports or contradicts an idea. In the table atmospheres appear on both planets and moons and are missing from both, so they are no evidence for classifying."),
        scheme: [S("cả hành tinh và mặt trăng đều có (hoặc không có) khí quyển / không có quy luật", "both planets and moons have (or lack) atmospheres / there is no pattern", ["both", "no pattern", "titan", "mercury", "some planets", "cả hai", "không có quy luật", "mặt trăng cũng", "hành tinh cũng"])] },
      { id: "e", marks: 1, ask: T("(e) Theo em, vì sao các nhà khoa học thấy khó quyết định nên xếp Pluto vào loại nào?", "(e) Why do you think scientists found it difficult to decide how to classify Pluto?"),
        think: [T("Nhìn lại (a)–(c): có những bằng chứng nào ủng hộ, và những bằng chứng nào chống lại?", "Look back at (a)–(c): what evidence is for, and what is against?"),
          T("Hãy nêu cụ thể một điểm «ủng hộ» và một điểm «chống lại» (chỉ nói «có lí do ủng hộ và phản đối» là chưa đủ).", "Name one specific point for and one against (just 'there are reasons for and against' is not enough).")],
        links: [L(3, "3.2", 8), X(3, "3.2")],
        answer: A("Vì có bằng chứng cho cả hai phía: Pluto quay quanh Mặt Trời và có mặt trăng (giống hành tinh), nhưng nó nhỏ hơn mọi hành tinh và quỹ đạo nghiêng (không giống). Các nhà khoa học cũng phải thống nhất «hành tinh» là gì.",
          "Because there is evidence both ways: Pluto orbits the Sun and has a moon (like a planet), but it is smaller than every planet and its orbit is tilted (unlike one). Scientists also had to agree what a 'planet' is.",
          "Bài 3.2, ý 9: có sự thật ủng hộ và có sự thật mâu thuẫn với một giả thuyết. Mở rộng 3.2: Pluto quay quanh Mặt Trời, có mặt trăng, nhưng rất nhỏ và quỹ đạo nghiêng – nên năm 2006 người ta xếp nó là hành tinh lùn.",
          "Lesson 3.2, idea 9: some facts support an idea and some contradict it. Going further 3.2: Pluto orbits the Sun and has moons, but is very small with a tilted orbit – so in 2006 it was called a dwarf planet."),
        scheme: [S("có bằng chứng cả ủng hộ lẫn phản đối (nêu ví dụ cụ thể) / chưa thống nhất hành tinh là gì", "there is evidence for and against (with an example) / scientists could not agree what a planet is",
          ["for and against", "evidence", "but", "too small", "what a planet is", "define", "ủng hộ", "chống", "nhưng", "bằng chứng", "định nghĩa"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "SPCQ4", topic: T("Sao Kim, Trái Đất và mô hình của Ptolemy", "Venus, the Earth and Ptolemy's model"),
      stim: [{ type: "table", caption: T("Thời gian quay một vòng quanh Mặt Trời", "Time taken to orbit the Sun"),
        head: [T("hành tinh", "planet"), T("thời gian (năm Trái Đất)", "time (Earth years)")], rows: [["Mars", "2.0"], ["Venus", "0.6"], ["Earth", "1.0"]], rowHead: true }], items: [
      { id: "a", marks: 1, ask: T("(a) Nêu một lí do khiến Venus quay một vòng quanh Mặt Trời mất ít thời gian hơn Trái Đất.", "(a) Give one reason why Venus takes less time than the Earth to orbit the Sun."),
        think: [T("So vị trí của Venus và Trái Đất so với Mặt Trời. Hành tinh nào phải đi một vòng ngắn hơn?", "Compare where Venus and the Earth are from the Sun. Which planet has a shorter trip round?"),
          T("Đáp án phải so sánh: «Venus … hơn Trái Đất». Chỉ nói «nó gần» là chưa đủ.", "The answer must compare: 'Venus is … than the Earth'. Just 'it is close' is not enough.")],
        links: [L(3, "3.3", 3), L(3, "3.3", 1), X(3, "3.3")],
        answer: A("Venus ở gần Mặt Trời hơn Trái Đất, nên quỹ đạo ngắn hơn (và nó chạy nhanh hơn vì lực hút của Mặt Trời mạnh hơn).", "Venus is nearer to the Sun than the Earth is, so its orbit is smaller (and it moves faster because the Sun's pull on it is stronger).",
          "Bài 3.3, ý 4: hành tinh gần Mặt Trời nhất chịu lực hút mạnh nhất và chạy nhanh nhất; Mở rộng 3.3: hành tinh xa vừa đi chậm vừa phải đi đường dài. Venus gần Mặt Trời hơn Trái Đất: đường đi ngắn hơn và tốc độ lớn hơn, nên một vòng mất ít thời gian hơn.",
          "Lesson 3.3, idea 4: the planet closest to the Sun has the strongest pull and the highest speed; Going further 3.3: a far planet moves slowly and has a long way to go. Venus is nearer the Sun than the Earth: shorter path and faster, so one orbit takes less time."),
        scheme: [S("Venus gần Mặt Trời hơn / quỹ đạo nhỏ hơn / chạy nhanh hơn / chịu lực hấp dẫn lớn hơn", "Venus is nearer the Sun / has a smaller orbit / travels faster / feels more gravity",
          ["nearer", "closer to the sun", "smaller orbit", "faster", "not as far", "gần mặt trời hơn", "gần hơn", "ngắn hơn", "nhanh hơn", "nhỏ hơn"])] },
      { id: "b", marks: 2, stim: [SVG(VENUS_EARTH, "Quỹ đạo của Sao Kim và Trái Đất (không theo tỉ lệ). Mặt Trời là nguồn sáng; Sao Kim không tự phát sáng.", "The orbits of Venus and the Earth (not to scale). The Sun is a source of light; Venus does not produce its own light.")],
        ask: T("(b) Vẽ các tia sáng (dùng thước) cho thấy vì sao từ Trái Đất nhìn thấy được Sao Kim, và vẽ mũi tên trên mỗi tia để chỉ chiều ánh sáng. Mô tả hình em vẽ.", "(b) Draw rays of light (with a ruler) to show how Venus can be seen from the Earth, with an arrow on each ray showing the direction of the light. Describe your drawing."),
        think: [T("Sao Kim không tự phát sáng. Vậy ánh sáng ta thấy từ nó ban đầu đến từ đâu?", "Venus makes no light of its own. So where does the light we see from it come from first?"),
          T("Ánh sáng đi thẳng. Cần mấy đoạn thẳng: từ đâu tới đâu, rồi từ đâu tới đâu?", "Light travels in straight lines. How many straight lines: from where to where, and then from where to where?")],
        links: [L(6, "6.5", 2), X(6, "6.5")],
        answer: A("Một tia thẳng từ Mặt Trời tới Sao Kim, mũi tên hướng về Sao Kim; một tia thẳng từ Sao Kim tới Trái Đất, mũi tên hướng về Trái Đất (ánh sáng Mặt Trời phản xạ trên Sao Kim rồi tới mắt ta).",
          "One straight ray from the Sun to Venus, arrow pointing towards Venus; one straight ray from Venus to the Earth, arrow pointing towards the Earth (sunlight reflects off Venus into our eyes).",
          "Bài 6.5, ý 3: ánh sáng truyền theo đường thẳng gọi là tia sáng. Mở rộng 6.5: Mặt Trăng không tự phát sáng, ta thấy nó vì nó phản xạ ánh sáng Mặt Trời; chỉ Mặt Trời tự phát sáng. Sao Kim cũng vậy: ánh sáng đi Mặt Trời → Sao Kim → Trái Đất. (Không nhận một tia đi thẳng từ Mặt Trời tới Trái Đất.)",
          "Lesson 6.5, idea 3: light travels in straight lines called rays. Going further 6.5: the Moon makes no light, we see it because it reflects sunlight; only the Sun gives out its own light. Venus is the same: light goes Sun → Venus → Earth. (A ray straight from the Sun to the Earth does not score.)"),
        scheme: [S("đường thẳng từ Mặt Trời tới Sao Kim và từ Sao Kim tới Trái Đất", "a straight line from the Sun to Venus and from Venus to the Earth", ["sun to venus", "venus to earth", "straight", "reflect", "mặt trời tới sao kim", "sao kim tới trái đất", "thẳng", "phản xạ"]),
          S("mũi tên trên cả hai tia đúng chiều (từ Mặt Trời đi ra, tới Trái Đất)", "arrows on both rays in the right direction (away from the Sun, towards the Earth)", ["arrow", "direction", "towards", "mũi tên", "chiều", "hướng"])] },
      { id: "c1", marks: 1, stim: [SVG(PTOLEMY, "Hệ Mặt Trời theo cách vẽ của nhà thiên văn Ptolemy, khoảng 2000 năm trước (không theo tỉ lệ).", "The solar system as the astronomer Ptolemy drew it about 2000 years ago (not to scale).")],
        ask: T("(c)(i) Hình của Ptolemy thiếu Sao Thiên Vương (Uranus) và Sao Hải Vương (Neptune). Gợi ý vì sao ông không vẽ hai hành tinh này.", "(c)(i) Uranus and Neptune are missing from Ptolemy's diagram. Suggest why he did not include them."),
        think: [T("Hai hành tinh này ở rất xa và mờ. 2000 năm trước người ta quan sát bầu trời bằng gì?", "These two planets are very far away and faint. What did people use to watch the sky 2000 years ago?"),
          T("Nhớ chuyện tìm ra Sao Hải Vương trong bài 3.3: chuyện đó xảy ra vào năm nào?", "Remember how Neptune was found in lesson 3.3: in what year did that happen?")],
        links: [L(3, "3.3", 8), L(3, "3.3", 9)],
        answer: A("Thời đó chưa ai phát hiện (nhìn thấy) hai hành tinh này – chúng quá mờ để thấy bằng mắt thường, nên Ptolemy không biết chúng tồn tại.", "They had not been discovered yet – they are too faint to see with the naked eye, so Ptolemy did not know they existed.",
          "Bài 3.3, ý 9–10: quỹ đạo của Sao Thiên Vương được tính vào năm 1821, và nhờ đó người ta tìm ra Sao Hải Vương năm 1846 – rất lâu sau thời Ptolemy. Ông không thể vẽ những thứ chưa ai thấy. (Đáp án không nhận «chúng chưa tồn tại».)",
          "Lesson 3.3, ideas 9–10: Uranus's orbit was worked out in 1821, and using it Neptune was found in 1846 – long after Ptolemy. He could not draw what nobody had seen. ('They did not exist' does not score.)"),
        scheme: [S("chúng chưa được phát hiện / chưa ai nhìn thấy / ông không biết chúng tồn tại", "they had not been discovered / seen; he did not know they existed", ["discovered", "seen", "not know", "telescope", "phát hiện", "nhìn thấy", "không biết", "kính thiên văn"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Nêu một điểm sai trong cách sắp xếp của Ptolemy. Bắt đầu bằng: «Trong cách sắp xếp đúng, …»", "(c)(ii) Give one way the diagram is wrong. Start with: 'In the correct arrangement …'"),
        think: [T("Trong hình của Ptolemy, vật nào ở chính giữa? Ngày nay ta biết vật nào ở giữa Hệ Mặt Trời?", "In Ptolemy's diagram, what is in the very middle? What do we now know is in the middle of the Solar System?"),
          T("Câu trả lời phải nói về cách sắp xếp, không phải về những hành tinh bị thiếu.", "Your answer must be about the arrangement, not about the missing planets.")],
        links: [L(3, "3.3", 0), L(3, "3.3", 1), L(3, "3.2", 2)],
        answer: A("Trong cách sắp xếp đúng, Mặt Trời ở giữa và các hành tinh (kể cả Trái Đất) quay quanh Mặt Trời – Trái Đất không ở trung tâm.", "In the correct arrangement the Sun is in the middle and the planets (including the Earth) orbit the Sun – the Earth is not at the centre.",
          "Bài 3.3, ý 1–2: Mặt Trời có khối lượng lớn nhất nên lực hấp dẫn mạnh nhất, và lực đó giữ mọi hành tinh trên quỹ đạo quanh nó; bài 3.2, ý 3: mọi hành tinh quay quanh Mặt Trời. Hình của Ptolemy lại đặt Trái Đất ở giữa và cho Mặt Trời quay quanh Trái Đất.",
          "Lesson 3.3, ideas 1–2: the Sun has the largest mass, so the strongest gravity, which holds every planet in orbit around it; lesson 3.2, idea 3: all the planets orbit the Sun. Ptolemy put the Earth in the middle with the Sun going round it."),
        scheme: [S("Mặt Trời ở giữa / Trái Đất không ở giữa / các hành tinh (cả Trái Đất) quay quanh Mặt Trời", "the Sun is in the middle / the Earth is not at the centre / the planets (and the Earth) orbit the Sun",
          ["sun is in the middle", "centre", "center", "middle", "orbit the sun", "go round the sun", "ở giữa", "trung tâm", "quanh mặt trời"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "SPCQ5", topic: T("Kính thiên văn Hubble và kích thước các vật trong vũ trụ", "The Hubble telescope and the sizes of things in space"),
      stim: [SVG(HUBBLE, "Kính thiên văn Hubble trên quỹ đạo quanh Trái Đất (không theo tỉ lệ).", "The Hubble telescope in orbit around the Earth (not to scale).")], items: [
      { id: "a", marks: 1, ask: T("(a) Lực nào giữ kính thiên văn trên quỹ đạo quanh Trái Đất?", "(a) Which force keeps the telescope in orbit around the Earth?"),
        fields: [mc("", [T("lực cản không khí", "air resistance"), T("lực ma sát", "friction"), T("lực hấp dẫn", "gravity"), T("lực từ", "magnetism")], 2)],
        think: [T("Lực nào giữ Mặt Trăng quay quanh Trái Đất, và giữ các hành tinh quay quanh Mặt Trời?", "Which force keeps the Moon going round the Earth, and the planets round the Sun?"),
          T("Ngoài không gian gần như là chân không. Lực nào cần không khí hoặc hai bề mặt cọ vào nhau thì mới có?", "Space is almost a vacuum. Which forces need air, or two surfaces rubbing, to exist?")],
        links: [L(3, "3.3", 2), L(3, "3.3", 7), X(3, "3.3")],
        answer: A("Lực hấp dẫn (gravity) của Trái Đất.", "The Earth's gravity.",
          "Bài 3.3, ý 3: lực hấp dẫn luôn hướng vào vật ở giữa giữ một vật trên quỹ đạo; Mở rộng 3.3: vệ tinh nhân tạo như Hubble được lực hấp dẫn của Trái Đất giữ trên quỹ đạo, giống Mặt Trăng. Bài 3.3, ý 8: trong chân không lực duy nhất là lực hấp dẫn – không có lực cản không khí hay ma sát.",
          "Lesson 3.3, idea 3: gravity always acting towards the body in the middle keeps an object in orbit; Going further 3.3: artificial satellites such as Hubble are held in orbit by the Earth's gravity, like the Moon. Lesson 3.3, idea 8: in a vacuum the only force is gravity – no air resistance or friction.") },
      { id: "b", marks: 1, ask: T("(b) Hubble là một vệ tinh dùng để quan sát hành tinh và ngôi sao. Nêu một công dụng khác của vệ tinh.", "(b) Hubble is a satellite used for looking at planets and stars. Give one other use of satellites."),
        think: [T("Nghĩ về những thứ em dùng hằng ngày: gọi điện thoại, xem ti vi, xem dự báo thời tiết, tìm đường trên bản đồ điện thoại. Cái nào cần vệ tinh?", "Think of things you use every day: phone calls, TV, the weather forecast, finding the way on a phone map. Which need satellites?"),
          T("Đừng nhắc lại công dụng đề đã cho (quan sát hành tinh, ngôi sao).", "Do not repeat the use the paper gives (looking at planets and stars).")],
        links: [X(3, "3.3")],
        answer: A("Một trong: liên lạc (điện thoại, truyền hình, internet); dự báo thời tiết; định vị GPS; chụp ảnh, theo dõi Trái Đất.", "Any one of: communications (phones, TV, the internet); weather forecasting; GPS navigation; taking pictures to monitor the Earth.",
          "Mở rộng 3.3: vệ tinh nhân tạo dùng để liên lạc (điện thoại, truyền hình, internet), dự báo thời tiết, định vị GPS, chụp ảnh theo dõi Trái Đất, hoặc làm kính thiên văn như Hubble. Đề đã cho công dụng cuối, nên chọn một trong các công dụng khác.",
          "Going further 3.3: artificial satellites are used for communications (phones, TV, internet), weather forecasting, GPS navigation, photographing the Earth, or as telescopes like Hubble. The paper gives the last one, so choose another."),
        scheme: [S("một công dụng: liên lạc / truyền hình / điện thoại / thời tiết / GPS / chụp ảnh Trái Đất", "one use: communications / TV / phones / weather / GPS / navigation / monitoring the Earth",
          ["communicat", "tv", "television", "phone", "weather", "gps", "navigation", "internet", "radio", "spy", "liên lạc", "truyền hình", "ti vi", "điện thoại", "thời tiết", "định vị"])] },
      { id: "c", marks: 1, ask: T("(c) Điền vào chỗ trống, mỗi chỗ một từ khác nhau trong khung (absorbs – hấp thụ, produces – tạo ra, reflects – phản xạ): «Ta thấy Mặt Trời vì nó … ánh sáng. Ta thấy vệ tinh vì nó … ánh sáng.»",
          "(c) Fill each gap with a different word from the box (absorbs, produces, reflects): 'You can see the Sun because it … light. You can see a satellite because it … light.'"),
        fields: [mc("Mặt Trời / the Sun", [T("hấp thụ", "absorbs"), T("tạo ra", "produces"), T("phản xạ", "reflects")], 1), mc("vệ tinh / a satellite", [T("hấp thụ", "absorbs"), T("tạo ra", "produces"), T("phản xạ", "reflects")], 2)],
        think: [T("Vật nào tự phát ra ánh sáng của chính nó? Vật nào chỉ hắt lại ánh sáng chiếu vào nó, giống Mặt Trăng?", "Which object gives out its own light? Which only sends back light that falls on it, like the Moon?"),
          T("Nếu một vật chỉ «nuốt» ánh sáng thì ta có thấy nó sáng không?", "If an object only soaks up light, would we see it shining?")],
        links: [X(6, "6.5"), X(3, "3.3")],
        answer: A("Ta thấy Mặt Trời vì nó tạo ra (produces) ánh sáng. Ta thấy vệ tinh vì nó phản xạ (reflects) ánh sáng.", "You can see the Sun because it produces light. You can see a satellite because it reflects light.",
          "Mở rộng 6.5: chỉ Mặt Trời (một ngôi sao) tự phát ra ánh sáng; Mặt Trăng được thấy vì phản xạ ánh sáng Mặt Trời. Mở rộng 3.3: vệ tinh cũng không tự phát sáng – ta thấy nó vì nó phản xạ ánh sáng Mặt Trời.",
          "Going further 6.5: only the Sun (a star) gives out its own light; we see the Moon because it reflects sunlight. Going further 3.3: a satellite gives out no light either – we see it because it reflects sunlight.") },
      { id: "d", marks: 1, stim: [SVG(SIZES, "Biểu đồ cột: kích thước của năm hành tinh so với Trái Đất; cột của Uranus còn trống.", "Bar chart: the size of five planets compared with the Earth; the bar for Uranus is empty.")],
        ask: T("(d) Uranus lớn gấp bốn lần Trái Đất. Vẽ cột cho Uranus trên biểu đồ. Cột cao tới đâu?", "(d) Uranus is four times the size of the Earth. Draw a bar for Uranus on the chart. How high does it go?"),
        think: [T("Cột của Trái Đất cao tới vạch nào? «Gấp bốn lần» thì cột Uranus cao tới vạch nào?", "Which line does the Earth's bar reach? 'Four times' that is which line?"),
          T("Vẽ cột cùng bề rộng với các cột khác, đỉnh thẳng bằng thước.", "Draw the bar the same width as the others, with a ruled flat top.")],
        links: [L(3, "3.3", 4), X(3, "3.2")],
        answer: A("Vẽ cột Uranus cao đúng tới vạch 4 trên trục dọc.", "Draw the Uranus bar up to the 4 line on the vertical axis.",
          "Bài 3.3, ý 5: vẽ biểu đồ cột cho các hành tinh. Trục dọc cho kích thước so với Trái Đất, nên cột Trái Đất cao 1; Uranus gấp 4 lần nên cột của nó cao tới 4.",
          "Lesson 3.3, idea 5: draw a bar graph of the planets. The vertical axis shows size compared with the Earth, so the Earth's bar is 1; Uranus is 4 times bigger, so its bar reaches 4."),
        scheme: [S("cột cao tới vạch 4", "a bar drawn up to 4", ["up to 4", "to 4", "four", "bốn", "vạch 4"])] },
      { id: "e1", marks: 1, ask: T("(e)(i) Xếp theo kích thước, từ nhỏ nhất tới lớn nhất: Mặt Trời, kính thiên văn Hubble, Trái Đất.", "(e)(i) Put these in order of size, smallest first: the Sun, the Hubble telescope, the Earth."),
        fields: [mc("nhỏ nhất / smallest", [T("Mặt Trời", "Sun"), T("kính Hubble", "Hubble telescope"), T("Trái Đất", "Earth")], 1),
          mc("ở giữa / middle", [T("Mặt Trời", "Sun"), T("kính Hubble", "Hubble telescope"), T("Trái Đất", "Earth")], 2),
          mc("lớn nhất / largest", [T("Mặt Trời", "Sun"), T("kính Hubble", "Hubble telescope"), T("Trái Đất", "Earth")], 0)],
        think: [T("Hubble do con người chế tạo và phóng lên: nó to cỡ một chiếc xe buýt hay cỡ một hành tinh?", "Hubble was built by people and launched: is it the size of a bus or of a planet?"),
          T("Trong hình, Hubble bay quanh Trái Đất. Còn Trái Đất thì so với vật ở giữa Hệ Mặt Trời thế nào?", "In the picture Hubble goes round the Earth. And how big is the Earth next to the body in the middle of the Solar System?")],
        links: [X(3, "3.2"), L(3, "3.3", 0)],
        answer: A("Nhỏ nhất → lớn nhất: kính thiên văn Hubble, Trái Đất, Mặt Trời.", "Smallest → largest: Hubble telescope, Earth, Sun.",
          "Mở rộng 3.3: Hubble là vệ tinh nhân tạo do con người phóng lên quỹ đạo quanh Trái Đất – một cỗ máy (cỡ một chiếc xe buýt), nhỏ hơn Trái Đất rất nhiều. Mở rộng 3.2: Mặt Trời chiếm khoảng 99,8% khối lượng của cả Hệ Mặt Trời, lớn hơn Trái Đất rất nhiều.",
          "Going further 3.3: Hubble is an artificial satellite people launched into orbit around the Earth – a machine (about the size of a bus), far smaller than the Earth. Going further 3.2: the Sun has about 99.8% of the mass of the whole Solar System, far bigger than the Earth.") },
      { id: "e2", marks: 1, ask: T("(e)(ii) Có những ngôi sao lớn hơn Mặt Trời nhưng trông nhỏ hơn. Vì sao?", "(e)(ii) Some stars are bigger than the Sun but look smaller. Why?"),
        fields: [mc("", [T("Chúng sáng hơn Mặt Trời.", "They are brighter than the Sun."), T("Chúng cùng màu với Mặt Trời.", "They are the same colour as the Sun."),
          T("Chúng ở xa hơn Mặt Trời.", "They are further away than the Sun."), T("Chúng ở gần hơn Mặt Trời.", "They are nearer than the Sun.")], 2)],
        think: [T("Một chiếc máy bay to trông thế nào khi nó ở rất cao trên trời? Một quả bóng nhỏ trông thế nào khi để sát mắt?", "How does a big plane look high up in the sky? How does a small ball look held close to your eye?"),
          T("Điều gì làm một vật trông nhỏ đi mà kích thước thật không đổi?", "What makes an object look smaller without changing its real size?")],
        links: [X(3, "3.2")],
        answer: A("Vì chúng ở xa hơn Mặt Trời rất nhiều.", "Because they are further away than the Sun.",
          "Mở rộng 3.2: các ngôi sao khác cũng là «mặt trời» ở rất xa; có sao lớn hơn Mặt Trời nhiều lần nhưng trông chỉ như chấm sáng nhỏ vì ở xa hơn rất nhiều. Vật càng xa trông càng nhỏ.",
          "Going further 3.2: other stars are also 'suns', very far away; some are many times bigger than the Sun but look like tiny dots because they are much further away. The further away, the smaller it looks.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "SPCQ6", topic: T("Một phần hệ hành tinh và quỹ đạo của một sao chổi", "Part of the planetary system and a comet's orbit"),
      stim: [SVG(SOLAR, "Một phần hệ hành tinh: vật X ở giữa, hành tinh Y gần X nhất, các quỹ đạo khác và quỹ đạo của một sao chổi (không theo tỉ lệ).", "Part of the planetary system: body X in the middle, planet Y nearest to X, other orbits and the orbit of a comet (not to scale).")], items: [
      { id: "a", marks: 2, ask: T("(a) Nhìn hình. X và Y là gì?", "(a) Look at the diagram. What are X and Y?"),
        fields: [mc("X", [T("Mặt Trăng", "the Moon"), T("Sao Thủy", "Mercury"), T("Mặt Trời", "the Sun"), T("Sao Diêm Vương", "Pluto")], 2),
          mc("Y", [T("Mặt Trăng", "the Moon"), T("Sao Thủy", "Mercury"), T("Mặt Trời", "the Sun"), T("Sao Diêm Vương", "Pluto")], 1)],
        think: [T("Mọi quỹ đạo trong hình đều bao quanh X. Vật nào có lực hấp dẫn đủ mạnh để giữ tất cả các hành tinh?", "Every orbit in the picture goes round X. Which body has gravity strong enough to hold all the planets?"),
          T("Hình đã ghi tên Venus, Earth, Mars. Hành tinh nào ở gần vật trung tâm hơn cả Venus?", "Venus, Earth and Mars are labelled. Which planet is even closer to the central body than Venus?")],
        links: [L(3, "3.3", 0), L(3, "3.3", 1), L(3, "3.3", 3)],
        answer: A("X là Mặt Trời. Y là Sao Thủy (Mercury).", "X is the Sun. Y is Mercury.",
          "Bài 3.3, ý 1–2: Mặt Trời có khối lượng lớn nhất nên lực hấp dẫn mạnh nhất và giữ mọi hành tinh trên quỹ đạo quanh nó – vậy vật ở giữa là Mặt Trời. Bài 3.3, ý 4: Sao Thủy là hành tinh gần Mặt Trời nhất – Y ở trên quỹ đạo trong cùng, bên trong quỹ đạo Venus.",
          "Lesson 3.3, ideas 1–2: the Sun has the largest mass, so the strongest gravity, and holds every planet in orbit round it – so the central body is the Sun. Lesson 3.3, idea 4: Mercury is the planet closest to the Sun – Y is on the innermost orbit, inside Venus's.") },
      { id: "b", marks: 2, ask: T("(b) Sao Mộc (Jupiter) mất nhiều thời gian hơn Sao Hỏa (Mars) rất nhiều để đi hết một vòng. Nêu hai lí do.", "(b) Jupiter takes much longer than Mars to complete one orbit. Give two reasons."),
        think: [T("So hai quỹ đạo trong hình: vòng nào dài hơn?", "Compare the two orbits in the picture: which one is longer?"),
          T("Lực hút của vật trung tâm lên hành tinh ở xa mạnh hay yếu? Điều đó làm hành tinh đi nhanh hay chậm?", "Is the central body's pull on a far planet strong or weak? Does that make the planet move fast or slowly?"),
          T("Viết câu so sánh («… dài hơn», «… xa hơn», «… chậm hơn»). Chỉ viết «nó ở xa» là chưa đủ.", "Write comparisons ('… longer', '… further from …', '… slower'). Just 'it is further' is not enough.")],
        links: [L(3, "3.3", 1), L(3, "3.3", 3), X(3, "3.3")],
        distinct: true,
        answer: A("1. Sao Mộc ở xa Mặt Trời hơn nên quỹ đạo dài hơn (phải đi quãng đường lớn hơn). 2. Ở xa, lực hấp dẫn của Mặt Trời lên nó yếu hơn nên nó chuyển động chậm hơn.",
          "1. Jupiter is further from the Sun, so its orbit is longer (a greater distance to cover). 2. Far away, the Sun's gravity on it is weaker, so it moves more slowly.",
          "Bài 3.3, ý 2: lực hấp dẫn của Mặt Trời yếu dần khi ra xa; ý 4: hành tinh gần nhất chạy nhanh nhất. Mở rộng 3.3: hành tinh ở xa «vừa đi chậm vừa phải đi một quãng đường rất dài» – đó chính là hai lí do.",
          "Lesson 3.3, idea 2: the Sun's gravity gets weaker further away; idea 4: the closest planet is fastest. Going further 3.3: a far planet 'moves slowly and has a very long way to go' – those are the two reasons."),
        scheme: [S("quỹ đạo dài hơn / to hơn / xa Mặt Trời hơn", "a longer / bigger orbit; further from the Sun", ["longer orbit", "bigger orbit", "further from the sun", "further out", "greater distance", "dài hơn", "xa mặt trời hơn", "quỹ đạo lớn", "quãng đường"]),
          S("lực hấp dẫn của Mặt Trời yếu hơn / chuyển động chậm hơn", "the Sun's gravity on it is weaker / it moves slower", ["slower", "less gravity", "weaker", "smaller gravitational", "chậm hơn", "yếu hơn", "lực hút nhỏ"])] },
      { id: "c1", marks: 1, ask: T("(c)(i) Vào các năm 1531, 1607 và 1683 người ta ghi lại việc thấy một sao chổi trên bầu trời. Edmund Halley cho rằng đó là cùng một sao chổi. Giải thích ông đã suy ra điều đó thế nào.",
          "(c)(i) In 1531, 1607 and 1683 people recorded seeing a comet. Edmund Halley suggested it was the same comet each time. Explain how he worked this out."),
        think: [T("Tính khoảng cách giữa hai lần thấy liên tiếp. Các khoảng cách đó có giống nhau không?", "Work out the gap between two sightings in a row. Are the gaps the same?"),
          T("Một vật đi trên quỹ đạo khép kín thì quay lại sau những khoảng thời gian thế nào?", "An object on a closed orbit comes back after what kind of time gaps?")],
        links: [X(3, "3.3"), L(3, "3.3", 2)],
        answer: A("Các lần cách nhau đều đặn, mỗi lần 76 năm (1607 − 1531 = 76; 1683 − 1607 = 76), đúng như một vật quay lại sau mỗi vòng quỹ đạo.",
          "The sightings came at regular intervals, every 76 years (1607 − 1531 = 76; 1683 − 1607 = 76), just as an object would on returning after each orbit.",
          "Bài 3.3, ý 3 và Mở rộng 3.3: sao chổi đi trên quỹ đạo khép kín quanh Mặt Trời, nên mỗi vòng mất cùng một khoảng thời gian. Khoảng cách giữa các năm đều bằng 76 năm, nên rất có thể là cùng một sao chổi quay lại.",
          "Lesson 3.3, idea 3 and Going further 3.3: a comet moves on a closed orbit round the Sun, so each orbit takes the same time. The gaps between the years are all 76 years, so it is very likely the same comet coming back."),
        scheme: [S("khoảng cách giữa các lần bằng nhau / đều đặn (76 năm)", "the time between sightings was the same / regular (every 76 years)", ["76", "same time", "regular", "interval", "every", "bằng nhau", "đều", "giống nhau", "cứ"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Sao chổi này được thấy lần gần nhất vào năm 1986. Dự đoán năm nó được thấy lần tới.", "(c)(ii) The comet was last seen in 1986. Predict when it will be seen next."),
        fields: [num("năm / year", 2062, 0, "")],
        think: [T("Dùng khoảng cách em tìm được ở (c)(i).", "Use the gap you found in (c)(i)."),
          T("Cộng khoảng cách đó vào năm 1986.", "Add that gap to 1986.")],
        links: [X(3, "3.3")],
        answer: A("Năm 2062 (1986 + 76).", "2062 (1986 + 76).",
          "Mở rộng 3.3: sao chổi quay lại sau mỗi vòng quỹ đạo; ở câu (c)(i) mỗi vòng mất 76 năm, nên lần tới là 1986 + 76 = 2062.",
          "Going further 3.3: a comet returns after each orbit; in (c)(i) one orbit takes 76 years, so the next visit is 1986 + 76 = 2062.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "SPCQ8", topic: T("Trái Đất, Mặt Trời, Mặt Trăng và một vệ tinh nhân tạo", "The Earth, the Sun, the Moon and an artificial satellite"),
      stim: [SVG(SKY, "Ba vật A, B, C và một vệ tinh nhân tạo (không theo tỉ lệ).", "Three bodies A, B and C and an artificial satellite (not to scale).")], items: [
      { id: "a", marks: 2, ask: T("(a) Chữ nào trên hình là Trái Đất, Mặt Trời, Mặt Trăng?", "(a) Which letters on the diagram show the Earth, the Sun and the Moon?"),
        fields: [mc("Trái Đất / the Earth", LETTERS3, 1), mc("Mặt Trời / the Sun", LETTERS3, 0), mc("Mặt Trăng / the Moon", LETTERS3, 2)],
        think: [T("Vật nào ở giữa quỹ đạo lớn và to nhất? Vật nào đi trên quỹ đạo lớn đó?", "Which body is in the middle of the big orbit, and largest? Which body travels on that big orbit?"),
          T("Vật nhỏ nhất quay quanh vật nào? Vệ tinh nhân tạo cũng quay quanh chính vật ấy.", "The smallest body goes round which one? The artificial satellite goes round that same body.")],
        links: [L(3, "3.3", 0), L(6, "6.5", 7), X(3, "3.3")],
        answer: A("Trái Đất: B. Mặt Trời: A. Mặt Trăng: C.", "Earth: B. Sun: A. Moon: C.",
          "Bài 3.3, ý 1–2: Mặt Trời lớn nhất và giữ các hành tinh quay quanh nó – A ở giữa quỹ đạo lớn. Trái Đất đi trên quỹ đạo đó – B. Mặt Trăng và vệ tinh nhân tạo quay quanh Trái Đất (Mở rộng 3.3) – C trên vòng nhỏ quanh B.",
          "Lesson 3.3, ideas 1–2: the Sun is the largest and holds the planets in orbit round it – A is in the middle of the big orbit. The Earth travels on that orbit – B. The Moon and the artificial satellite orbit the Earth (Going further 3.3) – C on the small ring round B.") },
      { id: "b", marks: 1, ask: T("(b) Nêu một công dụng của vệ tinh nhân tạo.", "(b) Give one use of an artificial satellite."),
        think: [T("Em xem dự báo thời tiết, gọi điện ra nước ngoài, mở bản đồ tìm đường: những việc đó nhờ đâu?", "You watch the weather forecast, phone abroad, open a map to find the way: what makes these work?")],
        links: [X(3, "3.3")],
        answer: A("Một trong: dự báo thời tiết; liên lạc (điện thoại, internet); truyền hình; định vị GPS; kính thiên văn vũ trụ (như Hubble); theo dõi Trái Đất.", "Any one of: weather forecasting; communications (phone, internet); TV; GPS navigation; a space telescope (such as Hubble); monitoring the Earth.",
          "Mở rộng 3.3: vệ tinh nhân tạo dùng để liên lạc, truyền hình, dự báo thời tiết, định vị GPS, chụp ảnh theo dõi Trái Đất hoặc làm kính thiên văn như Hubble.",
          "Going further 3.3: artificial satellites are used for communications, TV, weather forecasting, GPS navigation, photographing the Earth or as telescopes like Hubble."),
        scheme: [S("một công dụng đúng (thời tiết / liên lạc / truyền hình / GPS / kính thiên văn / theo dõi Trái Đất)", "one correct use (weather / communications / TV / GPS / telescope / monitoring the Earth)",
          ["weather", "communicat", "phone", "internet", "tv", "television", "gps", "navigation", "telescope", "hubble", "spy", "thời tiết", "liên lạc", "điện thoại", "truyền hình", "định vị", "kính thiên văn"])] },
      { id: "c", marks: 1, ask: T("(c) Vật nào là nguồn sáng (tự phát ra ánh sáng)?", "(c) Which of these is a source of light?"),
        fields: [mc("", [T("Trái Đất", "the Earth"), T("Mặt Trăng", "the Moon"), T("Mặt Trời", "the Sun"), T("một vệ tinh", "a satellite")], 2)],
        think: [T("Mặt Trăng sáng rực vào ban đêm – nhưng ánh sáng đó có phải của chính nó không?", "The Moon shines brightly at night – but is that light its own?"),
          T("Trong bốn vật, vật nào là một ngôi sao?", "Which of the four is a star?")],
        links: [X(6, "6.5"), X(3, "3.3")],
        answer: A("Mặt Trời.", "The Sun.",
          "Mở rộng 6.5: Mặt Trăng không tự phát sáng mà phản xạ ánh sáng Mặt Trời; chỉ Mặt Trời (một ngôi sao) tự phát ra ánh sáng. Mở rộng 3.3: vệ tinh cũng chỉ phản xạ ánh sáng Mặt Trời.",
          "Going further 6.5: the Moon makes no light of its own but reflects sunlight; only the Sun (a star) gives out its own light. Going further 3.3: a satellite only reflects sunlight too.") }
    ] },
    // ---------------- Q9 ----------------
    { id: "SPCQ9", topic: T("Mô hình một phần Hệ Mặt Trời và lực hấp dẫn trên các hành tinh", "A model of part of the Solar System and gravity on the planets"),
      stim: [TXT("Alfie làm mô hình một phần Hệ Mặt Trời bằng các quả cầu kim loại cho Mặt Trời, Mặt Trăng và các hành tinh. E quay quanh D. B, C, D, F và G quay quanh A.",
        "Alfie made a model of part of the Solar System with metal balls for the Sun, the Moon and the planets. E goes around D. B, C, D, F and G go around A."),
        SVG(MODEL, "Mô hình của Alfie: các quả cầu A–G gắn trên một giá.", "Alfie's model: balls A–G fixed to one stand.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Chữ nào là Mặt Trời trong mô hình?", "(a)(i) Which letter is the model Sun?"),
        fields: [mc("", LETTERS7, 0)],
        think: [T("Các quả cầu B, C, D, F, G cùng quay quanh quả nào? Quả đó có kích thước thế nào so với các quả khác?", "Which ball do B, C, D, F and G all go round? How big is it compared with the others?")],
        links: [L(3, "3.3", 0), L(3, "3.2", 2)],
        answer: A("A.", "A.", "Bài 3.2, ý 3: mọi hành tinh quay quanh Mặt Trời; bài 3.3, ý 1: Mặt Trời là vật có khối lượng lớn nhất. Năm quả cầu quay quanh A, và A là quả lớn nhất – A là Mặt Trời.",
          "Lesson 3.2, idea 3: all the planets orbit the Sun; lesson 3.3, idea 1: the Sun has the largest mass. Five balls go round A, and A is the biggest – A is the Sun.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Chữ nào là Trái Đất trong mô hình?", "(a)(ii) Which letter is the model Earth?"),
        fields: [mc("", LETTERS7, 3)],
        think: [T("Trái Đất là hành tinh có một mặt trăng quay quanh. Trong mô hình, quả nào có một quả nhỏ quay quanh nó?", "The Earth is a planet with a moon going round it. In the model, which ball has a small ball going round it?")],
        links: [L(6, "6.5", 7), L(3, "3.2", 2)],
        answer: A("D.", "D.", "Bài 6.5, ý 8: Mặt Trăng đi trên quỹ đạo quanh Trái Đất. Đề cho biết E quay quanh D, và D quay quanh A (Mặt Trời) – vậy D là Trái Đất, E là Mặt Trăng của nó.",
          "Lesson 6.5, idea 8: the Moon moves on an orbit round the Earth. The paper says E goes round D, and D goes round A (the Sun) – so D is the Earth and E its Moon.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Chữ nào là Mặt Trăng trong mô hình?", "(a)(iii) Which letter is the model Moon?"),
        fields: [mc("", LETTERS7, 4)],
        think: [T("Mặt Trăng không quay trực tiếp quanh Mặt Trời mà quay quanh một hành tinh. Câu nào trong đề nói về một quả quay quanh một quả không phải A?", "The Moon does not go straight round the Sun but round a planet. Which sentence in the paper describes a ball going round a ball that is not A?")],
        links: [L(6, "6.5", 7)],
        answer: A("E.", "E.", "Bài 6.5, ý 8: Mặt Trăng đi trên quỹ đạo quanh Trái Đất. E là quả duy nhất quay quanh một hành tinh (D) chứ không quay quanh A.",
          "Lesson 6.5, idea 8: the Moon moves on an orbit round the Earth. E is the only ball that goes round a planet (D) instead of round A.") },
      { id: "a4", marks: 1, ask: T("(a)(iv) Chữ nào là hành tinh có quỹ đạo lớn nhất trong mô hình?", "(a)(iv) Which letter is the model planet with the largest orbit?"),
        fields: [mc("", LETTERS7, 6)],
        think: [T("Trong mô hình, quỹ đạo của một quả cầu lớn hay nhỏ phụ thuộc vào khoảng cách từ nó tới quả nào?", "In the model, the size of a ball's orbit depends on its distance from which ball?"),
          T("Quả nào được gắn xa A nhất?", "Which ball is fixed furthest from A?")],
        links: [L(3, "3.3", 2), L(3, "3.3", 1)],
        answer: A("G (hành tinh xa Mặt Trời nhất trong mô hình; nó cũng lớn nhất, giống Sao Mộc).", "G (the planet furthest from the Sun in the model; it is also the biggest, like Jupiter).",
          "Bài 3.3, ý 2–3: các hành tinh đi trên quỹ đạo gần như tròn quanh Mặt Trời; hành tinh càng xa Mặt Trời thì vòng quỹ đạo càng lớn. G được gắn xa A nhất nên quỹ đạo của nó lớn nhất.",
          "Lesson 3.3, ideas 2–3: planets move on almost circular orbits round the Sun; the further from the Sun, the bigger the orbit. G is fixed furthest from A, so its orbit is largest.") },
      { id: "b1", marks: 1, stim: [SVG(GRAV, "Biểu đồ cột: lực hấp dẫn (N/kg) trên tám hành tinh và Pluto; cột của một hành tinh còn trống.", "Bar chart: the gravity (N/kg) on eight of the planets and Pluto; one planet's bar is empty.")],
        ask: T("(b)(i) Lực hấp dẫn trên Neptune là 12 N/kg. Vẽ cột cho Neptune (dùng thước). Đỉnh cột ở đâu?", "(b)(i) The gravity on Neptune is 12 N/kg. Draw a bar for Neptune with a ruler. Where is the top of the bar?"),
        think: [T("Trục dọc chia mỗi ô 5 N/kg. Số cần vẽ nằm giữa hai vạch nào?", "The vertical axis goes up in 5 N/kg steps. Between which two lines is the value you need?"),
          T("Ước lượng: số đó gần vạch dưới hay vạch trên hơn?", "Estimate: is the value nearer the lower line or the upper line?")],
        links: [L(3, "3.1", 8), L(3, "3.1", 7), L(3, "3.3", 4)],
        answer: A("Vẽ cột cao tới 12 N/kg: giữa vạch 10 và vạch 15, ở khoảng hai phần năm quãng từ vạch 10 lên (đáp án chấp nhận đỉnh nằm ở phần ba giữa của khoảng 10–15).",
          "Draw the bar up to 12 N/kg: between the 10 and 15 lines, about two-fifths of the way up from 10 (the mark scheme accepts a top in the middle third between 10 and 15).",
          "Bài 3.1, ý 9: cường độ hấp dẫn khác nhau ở mỗi nơi trong Hệ Mặt Trời (đơn vị N/kg, như 10 N/kg trên Trái Đất ở ý 8). Trục dọc chia 5 N/kg mỗi khoảng, nên 12 nằm trên vạch 10 một chút.",
          "Lesson 3.1, idea 9: the strength of gravity differs around the Solar System (in N/kg, like 10 N/kg on Earth in idea 8). The axis goes up in 5s, so 12 is a little above the 10 line."),
        scheme: [S("cột cao tới 12 N/kg (giữa vạch 10 và 15)", "a bar drawn to 12 N/kg (between the 10 and 15 lines)", ["12", "between 10 and 15", "giữa 10 và 15"])] },
      { id: "b2", marks: 1, stimShows: true, ask: T("(b)(ii) Nêu tên một hành tinh mà ở đó em nặng hơn khi ở Trái Đất.", "(b)(ii) Name a planet where you would weigh more than you weigh on Earth."),
        fields: [txt("hành tinh / planet", "Jupiter", ["Saturn", "Neptune", "Sao Mộc", "Sao Thổ", "Sao Hải Vương", "Mộc tinh", "Thổ tinh"])],
        think: [T("Trọng lượng = khối lượng × cường độ hấp dẫn. Khối lượng của em ở đâu cũng như nhau. Vậy em nặng hơn ở nơi nào?", "Weight = mass × gravity strength. Your mass is the same everywhere. So where would you weigh more?"),
          T("Tìm cột Trái Đất trên biểu đồ rồi tìm một cột cao hơn nó (nhớ cả cột vừa vẽ ở (b)(i)).", "Find the Earth's bar on the chart, then find any bar taller than it (remember the bar you drew in (b)(i)).")],
        links: [L(3, "3.1", 8), L(3, "3.1", 7), L(3, "3.1", 3)],
        answer: A("Jupiter (Sao Mộc) – cũng đúng: Saturn (Sao Thổ) hoặc Neptune (Sao Hải Vương).", "Jupiter – Saturn or Neptune are also right.",
          "Bài 3.1, ý 9: cường độ hấp dẫn khác nhau trong Hệ Mặt Trời – trọng lượng thay đổi, khối lượng không đổi; ý 8: W = m × cường độ hấp dẫn. Cột Trái Đất cao gần 10 N/kg; cột cao hơn là Jupiter (khoảng 26), Saturn (khoảng 11) và Neptune (12).",
          "Lesson 3.1, idea 9: the strength of gravity differs around the Solar System – weight changes, mass does not; idea 8: W = m × gravity strength. The Earth's bar is nearly 10 N/kg; taller bars are Jupiter (about 26), Saturn (about 11) and Neptune (12).") },
      { id: "b3", marks: 1, ask: T("(b)(iii) Ở hành tinh nào một tàu vũ trụ cần lực lớn nhất để cất cánh?", "(b)(iii) On which planet would a spaceship need the largest force to take off?"),
        fields: [mc("", [T("Sao Thủy", "Mercury"), T("Trái Đất", "Earth"), T("Sao Mộc", "Jupiter"), T("Sao Thiên Vương", "Uranus")], 2)],
        think: [T("Để cất cánh, lực đẩy của tàu phải thắng lực nào kéo tàu xuống?", "To take off, the spaceship's push must beat which force pulling it down?"),
          T("Lực kéo đó lớn nhất ở hành tinh có cột cao nhất trên biểu đồ.", "That pull is biggest on the planet with the tallest bar on the chart.")],
        links: [L(3, "3.1", 3), L(3, "3.1", 8)],
        answer: A("Sao Mộc (Jupiter) – nơi có lực hấp dẫn lớn nhất (khoảng 26 N/kg), nên trọng lượng của tàu lớn nhất.", "Jupiter – it has the strongest gravity (about 26 N/kg), so the spaceship's weight is largest there.",
          "Bài 3.1, ý 4: lực hấp dẫn lên một vật là trọng lượng của nó; ý 9: cường độ hấp dẫn khác nhau giữa các hành tinh. Cột cao nhất trên biểu đồ là Jupiter, nên ở đó tàu nặng nhất và cần lực lớn nhất để bay lên.",
          "Lesson 3.1, idea 4: the force of gravity on an object is its weight; idea 9: gravity strength differs between planets. The tallest bar is Jupiter, so the spaceship is heaviest there and needs the largest force to lift off.") }
    ] }
  ] });
})();
