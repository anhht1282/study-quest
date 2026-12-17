// Step-by-step labs of Science 8, units 1–3: limewater and breathed air (1.2), the syringe-and-balloon breathing
// model (1.3), germinating peas in insulated flasks (1.4), dissolving and mass (2.1), paper chromatography (2.4) and
// the speed of diffusion at different temperatures (3.7). Steps follow the Learner's Book methods in our own words;
// numbers the book does not give (masses, temperatures, times) are examples and the drawings are models.
// Text inside the pictures is English only (the Vietnamese helper line is in the step text).
(function () {
  const L = MQ.labs;
  const n = function (x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); };
  const f1 = function (x) { return Math.round(x * 10) / 10; };
  const A = function (x) { return f1(x); };
  // glass pipe from (x1, y1) to (x2, y2)
  function pipe(x1, y1, x2, y2) {
    return "<line x1='" + A(x1) + "' y1='" + A(y1) + "' x2='" + A(x2) + "' y2='" + A(y2) + "' stroke='#7fb2c8' stroke-width='4' stroke-linecap='round'/>" +
      "<line x1='" + A(x1) + "' y1='" + A(y1) + "' x2='" + A(x2) + "' y2='" + A(y2) + "' stroke='#ffffff' stroke-opacity='0.6' stroke-width='1.2'/>";
  }
  // rubber bung in the mouth of a tube or syringe: centre x, top y, width w
  function bung(x, y, w) {
    return "<path d='M" + A(x - w / 2) + " " + A(y) + " L" + A(x + w / 2) + " " + A(y) + " L" + A(x + w / 2 - 3) + " " + A(y + 18) + " L" + A(x - w / 2 + 3) + " " + A(y + 18) +
      " Z' fill='#c98b52' stroke='#8a5a2b' stroke-width='1.2'/>";
  }
  // thermometer: stem top at (x, top), length len, red column 0..1
  function therm(x, top, len, level) {
    const yb = top + len, yl = yb - Math.max(0, Math.min(1, level)) * (len - 8);
    return "<rect x='" + A(x - 3.5) + "' y='" + A(top) + "' width='7' height='" + A(len) + "' rx='3.5' fill='#f8f9fa' fill-opacity='0.85' stroke='#868e96'/>" +
      "<rect x='" + A(x - 1.3) + "' y='" + A(yl) + "' width='2.6' height='" + A(yb - yl) + "' fill='#e03131' stroke='none'/>" +
      "<circle cx='" + A(x) + "' cy='" + A(yb + 4) + "' r='6' fill='#e03131' stroke='#a61e2d'/>";
  }
  // digital readout (dark box, green digits) centred on x with its text baseline at y
  function readout(K, x, y, text, w) {
    w = w || 66;
    return "<rect x='" + A(x - w / 2) + "' y='" + A(y - 14) + "' width='" + w + "' height='19' rx='3' fill='#212529' stroke='#495057'/>" +
      K.label(x, y, text, { size: 12, bold: true, color: "#69db7c" });
  }
  // arrow from (x1, y1) to (x2, y2)
  function arrow(x1, y1, x2, y2, c) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 7;
    return "<line x1='" + A(x1) + "' y1='" + A(y1) + "' x2='" + A(x2) + "' y2='" + A(y2) + "' stroke='" + c + "' stroke-width='2'/>" +
      "<path d='M" + A(x2) + " " + A(y2) + " L" + A(x2 - h * Math.cos(a - 0.45)) + " " + A(y2 - h * Math.sin(a - 0.45)) + " L" + A(x2 - h * Math.cos(a + 0.45)) + " " +
      A(y2 - h * Math.sin(a + 0.45)) + " Z' fill='" + c + "' stroke='none'/>";
  }

  // ---------- 1.2 limewater and the carbon dioxide in breathed air ----------
  L.define("lab-breathe", {
    title: "exp.breathe.title", intro: "exp.breathe.intro", safety: "exp.breathe.safety", view: "60 12 390 250",
    steps: [
      { ask: "exp.breathe.s1", act: "exp.breathe.a1", say: "exp.breathe.d1", dur: 2.2 },
      { ask: "exp.breathe.s2", act: "exp.breathe.a2", say: "exp.breathe.d2", dur: 2.4,
        predict: { q: "exp.breathe.p1", opts: ["exp.breathe.p1a", "exp.breathe.p1b", "exp.breathe.p1c"], ans: 0 } },
      { ask: "exp.breathe.s3", act: "exp.breathe.a3", say: "exp.breathe.d3", dur: 2.4 },
      { ask: "exp.breathe.s4", act: "exp.breathe.a4", say: "exp.breathe.d4", dur: 3.6 },
      { ask: "exp.breathe.s5", act: "exp.breathe.a5", say: "exp.breathe.d5", dur: 2.6,
        predict: { q: "exp.breathe.p2", opts: ["exp.breathe.p2a", "exp.breathe.p2b", "exp.breathe.p2c"], ans: 1 } }
    ],
    draw: function (K, i, p) {
      const XL = 190, XR = 330, TOP = 110, H = 120, LV = TOP + H - 0.45 * (H - 4);
      let mode = "";
      if (i === 1) mode = "out";
      if (i === 2) mode = "in";
      if (i === 3) mode = Math.floor(p * 6) % 2 === 0 ? "out" : "in";
      if (i === 4) mode = p < 0.75 ? (Math.floor(p * 6) % 2 === 0 ? "out" : "in") : "";
      const cloudL = i < 3 ? 0 : i === 3 ? 0.5 * K.seg(p, 0, 1) : 0.5 + 0.5 * K.seg(p, 0, 0.75);
      const cloudR = i < 3 ? 0 : i === 3 ? 0.03 * p : 0.03 + 0.04 * K.seg(p, 0, 0.75);
      let s = K.rack(140, 380, TOP + H + 2);
      s += K.tube(XL, TOP, H, { fill: 0.45, color: "#e9f2f7", cloudy: cloudL, w: 28 });
      s += K.tube(XR, TOP, H, { fill: 0.45, color: "#e9f2f7", cloudy: cloudR, w: 28 });
      if (mode === "out") s += K.bubbles(XL - 6, TOP + H - 16, LV + 3, 9, 1, "#868e96");
      if (mode === "in") s += K.bubbles(XR + 6, TOP + H - 16, LV + 3, 9, 1, "#868e96");
      // glass tubing: from the mouthpiece into both tubes; each tube also has an open pipe to the room
      s += pipe(260, 56, 260, 72) + pipe(XL - 6, 72, XR - 6, 72) + pipe(XL - 6, 72, XL - 6, TOP + H - 16) + pipe(XR - 6, 72, XR - 6, TOP + 16);
      s += pipe(XL + 6, 88, XL + 6, TOP + 16) + pipe(XR + 6, 88, XR + 6, TOP + H - 16);
      s += bung(XL, TOP - 6, 34) + bung(XR, TOP - 6, 34);
      s += "<path d='M260 56 Q300 26 410 36' stroke='#e8a87c' stroke-width='6' stroke-linecap='round' fill='none'/>";
      // step 1: follow the tubing from the mouthpiece
      if (i === 0) {
        const tr = K.seg(p, 0, 0.9);
        s += "<path d='M410 36 Q300 26 260 56 L260 72 L" + (XL - 6) + " 72 L" + (XL - 6) + " " + (TOP + H - 16) + " M260 72 L" + (XR - 6) + " 72 L" + (XR - 6) + " " + (TOP + 16) +
          "' pathLength='1' stroke='#f08c00' stroke-width='2.5' stroke-dasharray='1' stroke-dashoffset='" + n(1 - tr, 3) + "' fill='none'/>";
      }
      if (mode === "out") s += K.label(400, 26, "breathe out", { bold: true, color: "#e8590c" }) + arrow(420, 50, 405, 40, "#e8590c");
      if (mode === "in") s += K.label(400, 26, "breathe in", { bold: true, color: "#1971c2" }) + arrow(395, 38, 420, 52, "#1971c2");
      s += K.label(395, 72, "rubber tubing", { size: 11 });
      s += K.label(260, 196, "limewater", { size: 11 });
      if (i === 4 && p > 0.75 || i > 4) {
        const op = i > 4 ? 1 : K.seg(p, 0.75, 1);
        s += K.label(XL, 256, "milky", { bold: true, op: op }) + K.label(XR, 256, "still clear", { bold: true, op: op });
      }
      return s;
    }
  });

  // ---------- 1.3 a syringe and balloon as a model of breathing ----------
  L.define("lab-syringe", {
    title: "exp.syringe.title", intro: "exp.syringe.intro", safety: "exp.syringe.safety", view: "110 0 300 262",
    steps: [
      { ask: "exp.syringe.s1", act: "exp.syringe.a1", say: "exp.syringe.d1", dur: 1.8 },
      { ask: "exp.syringe.s2", act: "exp.syringe.a2", say: "exp.syringe.d2", dur: 2.4,
        predict: { q: "exp.syringe.p", opts: ["exp.syringe.p0", "exp.syringe.p1", "exp.syringe.p2"], ans: 0 } },
      { ask: "exp.syringe.s3", act: "exp.syringe.a3", say: "exp.syringe.d3", dur: 2.4 },
      { ask: "exp.syringe.s4", act: "exp.syringe.a4", say: "exp.syringe.d4", dur: 4 }
    ],
    draw: function (K, i, p) {
      const P0 = 118, P1 = 182;
      const fit = i < 0 ? 0 : i === 0 ? K.seg(p, 0, 1) : 1;
      let py = P0, flow = 0;
      if (i === 1) { py = K.lerp(P0, P1, K.seg(p, 0.1, 0.9)); flow = 1; }
      if (i === 2) { py = K.lerp(P1, P0, K.seg(p, 0.1, 0.9)); flow = -1; }
      if (i === 3) {
        py = K.lerp(P0, P1, (1 - Math.cos(4 * Math.PI * p)) / 2);
        const v = Math.sin(4 * Math.PI * p);
        flow = v > 0.2 ? 1 : v < -0.2 ? -1 : 0;
      }
      const inf = (py - P0) / (P1 - P0), by = -42 * (1 - fit);
      // barrel with its scale
      let s = "<rect x='222' y='62' width='56' height='150' fill='url(#" + K.P + "glass)' stroke='#5f8fa6' stroke-width='1.4'/>";
      for (let y = 80; y <= 200; y += 12) s += "<line x1='222' y1='" + y + "' x2='" + (y % 24 === 8 ? 232 : 228) + "' y2='" + y + "' stroke='#5f8fa6' stroke-width='1'/>";
      s += "<rect x='204' y='212' width='92' height='6' rx='2' fill='url(#" + K.P + "glass)' stroke='#5f8fa6'/>";
      // plunger
      s += "<rect x='223' y='" + A(py) + "' width='54' height='8' rx='2' fill='#495057' stroke='#343a40'/>" +
        "<rect x='246' y='" + A(py + 8) + "' width='8' height='62' fill='#ced4da' stroke='#868e96'/>" +
        "<rect x='226' y='" + A(py + 70) + "' width='48' height='6' rx='2' fill='#ced4da' stroke='#868e96'/>";
      // balloon hanging from the bung, then the bung with its small hole
      const rx = 10 + 13 * inf, ry = 12 + 22 * inf;
      s += "<rect x='246' y='" + A(66 + by) + "' width='8' height='9' fill='#e64980' stroke='none'/>" +
        "<ellipse cx='250' cy='" + A(74 + by + ry) + "' rx='" + A(rx) + "' ry='" + A(ry) + "' fill='#f06595' fill-opacity='0.85' stroke='#c2255c'/>";
      s += bung(250, 46 + by, 66) + "<rect x='247.5' y='" + A(46 + by) + "' width='5' height='18' fill='#5c3a1e' stroke='none'/>";
      if (flow > 0) s += arrow(250, 14, 250, 40, "#1971c2") + K.label(262, 26, "air in", { anchor: "start", size: 11, bold: true, color: "#1971c2" });
      if (flow < 0) s += arrow(250, 40, 250, 14, "#e8590c") + K.label(262, 26, "air out", { anchor: "start", size: 11, bold: true, color: "#e8590c" });
      // labels on the right, with short leader lines
      const lead = function (y, x2, text) {
        return "<line x1='298' y1='" + A(y - 4) + "' x2='" + x2 + "' y2='" + A(y - 4) + "' stroke='currentColor' stroke-width='0.7' opacity='0.6'/>" +
          K.label(302, y, text, { anchor: "start", size: 11 });
      };
      s += lead(60 + by, 286, "rubber bung") + lead(82 + by + ry, A(250 + rx), "balloon") + lead(139, 278, "syringe") + lead(A(py + 44), 254, "plunger");
      if (i === 3 && p > 0.85 || i > 3) s += K.label(250, 256, "lungs? trachea? diaphragm?", { bold: true, size: 11, color: "#7048e8" });
      return s;
    }
  });

  // ---------- 1.4 respiration in germinating peas ----------
  // model readings: live peas warm up about 0.6 °C an hour, dead peas stay at the starting temperature
  const PEA_LIVE = [20, 20.6, 21.2, 21.8, 22.4, 23, 23.5];
  function flask(K, x, op) {
    return "<path d='M" + (x - 14) + " 92 L" + (x - 14) + " 125 L" + (x - 55) + " 220 Q" + (x - 56) + " 226 " + (x - 50) + " 226 L" + (x + 50) + " 226 Q" + (x + 56) + " 226 " +
      (x + 55) + " 220 L" + (x + 14) + " 125 L" + (x + 14) + " 92' fill='url(#" + K.P + "glass)' stroke='#5f8fa6' stroke-width='1.4' opacity='" + n(op, 2) + "'/>";
  }
  function peas(x, live, sprout, op) {
    let s = "<g opacity='" + n(op, 2) + "'>";
    for (let j = 0; j < 24; j++) {
      const row = Math.floor(j / 8), cx = x - 38 + (j % 8) * 11 + (row % 2 ? 5 : 0), cy = 219 - row * 8;
      s += "<circle cx='" + cx + "' cy='" + cy + "' r='4.6' fill='" + (live ? "#94d82d" : "#b5a46a") + "' stroke='" + (live ? "#5c940d" : "#7c6d3a") + "' stroke-width='0.8'/>";
      if (live && sprout > 0 && j % 3 === 0) s += "<path d='M" + cx + " " + (cy - 4) + " q3 " + A(-5 * sprout) + " " + A(6 * sprout) + " " + A(-7 * sprout) + "' stroke='#f8f0c8' stroke-width='1.6' fill='none'/>";
    }
    return s + "</g>";
  }
  L.define("lab-peas", {
    title: "exp.peas.title", intro: "exp.peas.intro", safety: "exp.peas.safety", view: "20 0 450 262",
    steps: [
      { ask: "exp.peas.s1", act: "exp.peas.a1", say: "exp.peas.d1", dur: 2.4 },
      { ask: "exp.peas.s2", act: "exp.peas.a2", say: "exp.peas.d2", dur: 2.6 },
      { ask: "exp.peas.s3", act: "exp.peas.a3", say: "exp.peas.d3", dur: 1.4 },
      { ask: "exp.peas.s4", act: "exp.peas.a4", say: "exp.peas.d4", dur: 3.6,
        predict: { q: "exp.peas.p", opts: ["exp.peas.p0", "exp.peas.p1", "exp.peas.p2"], ans: 1 } },
      { ask: "exp.peas.s5", act: "exp.peas.a5", say: "exp.peas.d5", dur: 3 }
    ],
    draw: function (K, i, p) {
      const FD = 105, FL = 245;
      let s = "";
      if (i < 1) {
        // soaking: a beaker of peas fills with water and the peas start to sprout; dead peas wait in a dish
        const water = i < 0 ? 0 : K.seg(p, 0, 0.4), sprout = i < 0 ? 0 : K.seg(p, 0.45, 1);
        s += K.beaker(245, 226, 130, 90, { fill: 0.75 * water, color: "#a5d8ff" }) + peas(245, true, sprout, 1);
        s += "<ellipse cx='95' cy='222' rx='48' ry='7' fill='#e9ecef' stroke='#868e96'/>";
        for (let j = 0; j < 7; j++) s += "<circle cx='" + (68 + j * 9) + "' cy='" + (216 - (j % 2) * 3) + "' r='4.4' fill='#b5a46a' stroke='#7c6d3a' stroke-width='0.8'/>";
        s += K.label(95, 246, "dead peas", { size: 11 }) + K.label(245, 246, i < 0 ? "dry peas" : "peas soaking in water", { size: 11 });
        return s;
      }
      const op = i === 1 ? K.seg(p, 0, 0.4) : 1, wrap = i === 1 ? K.seg(p, 0.5, 1) : 1;
      [[FD, false], [FL, true]].forEach(function (f) {
        const x = f[0];
        s += peas(x, f[1], 1, op) + flask(K, x, op);
        s += "<path d='M" + (x - 21) + " 120 L" + (x - 63) + " 228 L" + (x + 63) + " 228 L" + (x + 21) + " 120' stroke='#adb5bd' stroke-width='6' stroke-dasharray='3 3' fill='none' opacity='" + n(wrap * 0.9, 2) + "'/>";
        const t = !f[1] ? 20 : i < 3 ? 20 : i === 3 ? K.lerp(20, 23.5, K.seg(p, 0, 1)) : 23.5;
        s += "<g opacity='" + n(op, 2) + "'>" + therm(x, 40, 122, (t - 15) / 12);
        for (let j = 0; j < 5; j++) s += "<circle cx='" + (x - 12 + j * 6) + "' cy='" + (88 + (j % 2) * 3) + "' r='6' fill='#f8f9fa' stroke='#ced4da'/>";
        s += "</g>";
        if (i >= 2) s += readout(K, x, 26, n(t, 1) + " °C");
      });
      s += K.label(FD, 248, "dead peas", { size: 11 }) + K.label(FL, 248, "germinating peas", { size: 11 });
      if (i >= 2) s += K.label(175, 26, "time: " + (i < 3 ? 0 : i === 3 ? Math.round(6 * K.seg(p, 0, 1)) : 6) + " h", { size: 11, bold: true });
      if (i >= 4) {
        // line graph: time (h) across, temperature (°C) up; crosses for live peas, circled dots for dead peas
        const gx = function (h) { return 340 + h * 19; }, gy = function (T) { return 200 - (T - 19) * 26; };
        const k = i === 4 ? Math.floor(K.seg(p, 0.1, 0.9) * 7.99) : 7;
        s += "<path d='M336 64 L336 204 L462 204' stroke='currentColor' stroke-width='1.2' fill='none'/>";
        [20, 22, 24].forEach(function (T) { s += K.label(331, gy(T) + 4, String(T), { anchor: "end", size: 9 }); });
        [0, 2, 4, 6].forEach(function (h) { s += K.label(gx(h), 216, String(h), { size: 9 }); });
        s += K.label(400, 232, "time (h)", { size: 10 }) + "<g transform='rotate(-90 306 134)'>" + K.label(306, 134, "temperature (°C)", { size: 10 }) + "</g>";
        let live = "", dead = "";
        for (let h = 0; h < Math.min(k, 7); h++) {
          const x = gx(h), yl = gy(PEA_LIVE[h]), yd = gy(20);
          s += "<path d='M" + (x - 3) + " " + A(yl - 3) + " l6 6 m0 -6 l-6 6' stroke='#2f9e44' stroke-width='1.6'/>" +
            "<circle cx='" + x + "' cy='" + A(yd) + "' r='3.2' fill='none' stroke='#9c6b30' stroke-width='1.3'/><circle cx='" + x + "' cy='" + A(yd) + "' r='0.9' fill='#9c6b30' stroke='none'/>";
          live += (h ? " L" : "M") + x + " " + A(yl);
          dead += (h ? " L" : "M") + x + " " + A(yd);
        }
        if (k > 1) s += "<path d='" + live + "' stroke='#2f9e44' stroke-width='1' fill='none'/><path d='" + dead + "' stroke='#9c6b30' stroke-width='1' fill='none'/>";
        s += K.label(352, 58, "x live", { anchor: "start", size: 10, color: "#2f9e44" }) + K.label(402, 58, "o dead", { anchor: "start", size: 10, color: "#9c6b30" });
      }
      return s;
    }
  });

  // ---------- 2.1 dissolving and mass ----------
  // example readings: filter paper 0.85 g, paper + salt 23.25 g, beaker + water 168.50 g
  L.define("lab-dissolve", {
    title: "exp.dissolve.title", intro: "exp.dissolve.intro", safety: "exp.dissolve.safety", view: "60 40 400 220",
    steps: [
      { ask: "exp.dissolve.s1", act: "exp.dissolve.a1", say: "exp.dissolve.d1", dur: 1.6 },
      { ask: "exp.dissolve.s2", act: "exp.dissolve.a2", say: "exp.dissolve.d2", dur: 2.6 },
      { ask: "exp.dissolve.s3", act: "exp.dissolve.a3", say: "exp.dissolve.d3", dur: 1.8 },
      { ask: "exp.dissolve.s4", act: "exp.dissolve.a4", say: "exp.dissolve.d4", dur: 1.8 },
      { ask: "exp.dissolve.s5", act: "exp.dissolve.a5", say: "exp.dissolve.d5", dur: 3.6,
        predict: { q: "exp.dissolve.p", opts: ["exp.dissolve.p0", "exp.dissolve.p1", "exp.dissolve.p2"], ans: 1 } }
    ],
    draw: function (K, i, p) {
      const PAPER = 0.85, SALT = 22.4, BW = 168.5;
      let s = "<line x1='70' y1='238' x2='450' y2='238' stroke='currentColor' stroke-width='1.2' opacity='0.5'/>";
      // top pan balance
      s += "<rect x='170' y='206' width='160' height='32' rx='6' fill='#dee2e6' stroke='#868e96'/>" +
        "<rect x='238' y='202' width='24' height='5' fill='#adb5bd' stroke='none'/>" +
        "<rect x='185' y='197' width='130' height='6' rx='2' fill='url(#" + K.P + "metal)' stroke='#5c636a'/>";
      // where the paper and the salt are: on the pan, moved to the bench, then tipped into the beaker
      let px = 0, py = 0, pop = 1, heap = 0, read = 0;
      if (i < 0) pop = 0;
      if (i === 0) { py = -50 * (1 - K.seg(p, 0, 0.8)); pop = K.seg(p, 0, 0.3); read = p > 0.8 ? PAPER : 0; }
      if (i >= 1) { heap = i === 1 ? K.seg(p, 0.1, 0.8) : 1; read = PAPER + SALT * heap; }
      if (i >= 2) { const m = i === 2 ? K.seg(p, 0, 0.8) : 1; px = 150 * m; py = 40 * m - 30 * Math.sin(Math.PI * m); read = m > 0.15 ? 0 : read; }
      const bin = i < 3 ? 0 : i === 3 ? K.seg(p, 0, 0.8) : 1;
      if (i >= 3) read = bin > 0.95 ? BW : 0;
      let tip = 0, stir = 0;
      if (i === 4) { tip = K.seg(p, 0.05, 0.45); stir = K.seg(p, 0.45, 1); read = BW + SALT * K.seg(p, 0.2, 0.45); }
      if (i > 4) { tip = 1; stir = 1; read = BW + SALT; }
      if (bin > 0) {
        const dy = -70 * (1 - bin);
        s += "<g transform='translate(0 " + A(dy) + ")'>" + K.beaker(250, 196, 92, 96, { fill: 0.62, color: "#a5d8ff" });
        // salt crystals on the bottom, disappearing while it is stirred
        if (tip > 0.6 && stir < 1) for (let j = 0; j < 16; j++) {
          s += "<rect x='" + (216 + (j * 37) % 66) + "' y='" + (186 - (j % 3) * 3) + "' width='3' height='3' fill='#f8f9fa' stroke='#adb5bd' stroke-width='0.5' opacity='" + n(1 - stir, 2) + "'/>";
        }
        if (stir > 0 && stir < 1) {
          const sx = 250 + Math.sin(stir * 30) * 22;
          s += "<line x1='" + A(sx) + "' y1='186' x2='" + A(sx + 18) + "' y2='96' stroke='#ced4da' stroke-width='4' stroke-linecap='round'/>";
        }
        s += "</g>";
        if (stir >= 1) s += K.label(302, 150, "salt solution", { anchor: "start", size: 11 });
        else if (bin >= 1) s += K.label(302, 150, "water", { anchor: "start", size: 11 });
      }
      // filter paper with salt (hidden once tipped into the beaker)
      if (pop > 0 && tip < 1) {
        const x = 250 + px - 120 * tip, y = 194 + py - 110 * Math.sin(Math.PI * tip / 2), rot = -60 * K.seg(tip, 0.5, 1);
        s += "<g opacity='" + n(pop * (1 - K.seg(tip, 0.85, 1)), 2) + "' transform='rotate(" + A(rot) + " " + A(x) + " " + A(y) + ")'>" +
          "<rect x='" + A(x - 34) + "' y='" + A(y) + "' width='68' height='4' fill='#ffffff' stroke='#ced4da'/>";
        const hh = heap * (1 - K.seg(tip, 0.55, 0.9));
        if (hh > 0) s += "<path d='M" + A(x - 24) + " " + A(y) + " Q" + A(x) + " " + A(y - 26 * hh) + " " + A(x + 24) + " " + A(y) + " Z' fill='#f8f9fa' stroke='#adb5bd'/>";
        s += "</g>";
        if (tip === 0 && i < 2) s += K.label(176, 186, heap > 0.5 ? "salt on filter paper" : "filter paper", { anchor: "end", size: 11 });
      }
      // spatula tipping salt on in step 2
      if (i === 1 && p < 0.85) {
        s += "<line x1='330' y1='140' x2='272' y2='166' stroke='url(#" + K.P + "metal)' stroke-width='5' stroke-linecap='round'/>";
        for (let j = 0; j < 6; j++) {
          const fy = 170 + ((K.now * 60 + j * 5) % 22);
          s += "<rect x='" + (266 + (j % 3) * 3) + "' y='" + A(fy) + "' width='2.5' height='2.5' fill='#f8f9fa' stroke='#adb5bd' stroke-width='0.4'/>";
        }
      }
      s += readout(K, 250, 228, n(read, 2) + " g", 76);
      s += K.label(250, 254, "top pan balance", { size: 11 });
      return s;
    }
  });

  // ---------- 2.4 paper chromatography of a black ink ----------
  L.define("lab-chroma", {
    title: "exp.chroma.title", intro: "exp.chroma.intro", safety: "exp.chroma.safety", view: "30 20 410 242",
    steps: [
      { ask: "exp.chroma.s1", act: "exp.chroma.a1", say: "exp.chroma.d1", dur: 1.6 },
      { ask: "exp.chroma.s2", act: "exp.chroma.a2", say: "exp.chroma.d2", dur: 2 },
      { ask: "exp.chroma.s3", act: "exp.chroma.a3", say: "exp.chroma.d3", dur: 1.6 },
      { ask: "exp.chroma.s4", act: "exp.chroma.a4", say: "exp.chroma.d4", dur: 2 },
      { ask: "exp.chroma.s5", act: "exp.chroma.a5", say: "exp.chroma.d5", dur: 4,
        predict: { q: "exp.chroma.p", opts: ["exp.chroma.p0", "exp.chroma.p1", "exp.chroma.p2"], ans: 1 } },
      { ask: "exp.chroma.s6", act: "exp.chroma.a6", say: "exp.chroma.d6", dur: 2 }
    ],
    draw: function (K, i, p) {
      const W = 26, LEN = 150;
      const water = i < 2 ? 0 : i === 2 ? K.seg(p, 0, 1) : 1;
      let x = 120, top = 70;
      if (i === 3) { const m = K.seg(p, 0, 0.9); x = K.lerp(120, 240, m); top = K.lerp(70, 82, m) - 40 * Math.sin(Math.PI * m); }
      if (i === 4) { x = 240; top = 82; }
      if (i >= 5) { const m = i === 5 ? K.seg(p, 0, 0.8) : 1; x = K.lerp(240, 380, m); top = K.lerp(82, 70, m) - 40 * Math.sin(Math.PI * m); }
      const bot = top + LEN, line = bot - 16;
      const run = i < 4 ? 0 : i === 4 ? K.seg(p, 0, 1) : 1;
      const front = K.lerp(bot, top + 24, run), d = Math.max(0, line - front);
      const dry = i < 5 ? 0 : i === 5 ? K.seg(p, 0.5, 1) : 1;
      let s = K.beaker(240, 238, 120, 125, { fill: 0.12 * water, color: "#a5d8ff" });
      // the strip
      s += "<rect x='" + A(x - W / 2) + "' y='" + A(top) + "' width='" + W + "' height='" + LEN + "' fill='#fdfdfd' stroke='#adb5bd'/>";
      if (run > 0) s += "<rect x='" + A(x - W / 2 + 0.5) + "' y='" + A(front) + "' width='" + (W - 1) + "' height='" + A(bot - front) + "' fill='#a5d8ff' fill-opacity='" + n(0.45 * (1 - dry * 0.8), 2) + "' stroke='none'/>";
      // pencil line (step 1) and the ink spot (step 2)
      const pl = i < 0 ? 0 : i === 0 ? K.seg(p, 0, 0.9) : 1;
      if (pl > 0) s += "<line x1='" + A(x - W / 2 + 3) + "' y1='" + A(line) + "' x2='" + A(x - W / 2 + 3 + (W - 6) * pl) + "' y2='" + A(line) + "' stroke='#495057' stroke-width='1'/>";
      if (i === 0 && p < 0.95) {
        const tx = x - W / 2 + 3 + (W - 6) * pl;
        s += "<line x1='" + A(tx) + "' y1='" + A(line) + "' x2='" + A(tx + 34) + "' y2='" + A(line - 34) + "' stroke='#f59f00' stroke-width='5' stroke-linecap='round'/>" +
          "<line x1='" + A(tx) + "' y1='" + A(line) + "' x2='" + A(tx + 4) + "' y2='" + A(line - 4) + "' stroke='#343a40' stroke-width='2'/>";
      }
      const dab = i < 1 ? 0 : i === 1 ? (p < 0.5 ? 0.5 * K.seg(p, 0.05, 0.3) : 0.5 + 0.5 * K.seg(p, 0.6, 0.85)) : 1;
      if (dab > 0) {
        const sep = K.seg(run, 0.05, 0.5);
        s += "<circle cx='" + A(x) + "' cy='" + A(line) + "' r='" + A(1.5 + 2.5 * dab) + "' fill='#212529' opacity='" + n(1 - 0.85 * sep, 2) + "'/>";
        [["#f59f00", 0.86], ["#e64980", 0.6], ["#1c7ed6", 0.36]].forEach(function (c) {
          if (sep > 0) s += "<ellipse cx='" + A(x) + "' cy='" + A(line - d * c[1]) + "' rx='" + A(4 + 3 * sep) + "' ry='" + A(3 + 3 * sep) + "' fill='" + c[0] + "' fill-opacity='" + n(0.8 * sep, 2) + "' stroke='none'/>";
        });
      }
      if (i === 1 && p < 0.9) s += K.dropper(x, line - 8, K.seg(p, 0.1, 0.25) - K.seg(p, 0.3, 0.4) + K.seg(p, 0.6, 0.75), "#212529");
      // glass rod with the strip folded over it
      if (x === 240) s += "<line x1='166' y1='" + A(top - 3) + "' x2='314' y2='" + A(top - 3) + "' stroke='#7fb2c8' stroke-width='5' stroke-linecap='round'/>" +
        K.label(318, top + 1, "glass rod", { anchor: "start", size: 11 });
      if (i <= 2 && i >= 0) s += K.label(x - W / 2 - 6, line + 4, "pencil line", { anchor: "end", size: 11 });
      if (water > 0) s += K.label(306, 228, "water", { anchor: "start", size: 11 });
      if (dry > 0.5) s += K.label(x, top - 8, "chromatogram", { bold: true, size: 11, op: (dry - 0.5) * 2 });
      return s;
    }
  });

  // ---------- 3.7 the effect of temperature on the speed of diffusion ----------
  const DIF_T = [10, 25, 45], DIF_MIN = [14, 9, 4];        // example temperatures (°C) and times (minutes)
  L.define("lab-diffuse", {
    title: "exp.diffuse.title", intro: "exp.diffuse.intro", safety: "exp.diffuse.safety", view: "40 10 410 250",
    steps: [
      { ask: "exp.diffuse.s1", act: "exp.diffuse.a1", say: "exp.diffuse.d1", dur: 2 },
      { ask: "exp.diffuse.s2", act: "exp.diffuse.a2", say: "exp.diffuse.d2", dur: 2.4 },
      { ask: "exp.diffuse.s3", act: "exp.diffuse.a3", say: "exp.diffuse.d3", dur: 2.6 },
      { ask: "exp.diffuse.s4", act: "exp.diffuse.a4", say: "exp.diffuse.d4", dur: 3.4,
        predict: { q: "exp.diffuse.p", opts: ["exp.diffuse.p0", "exp.diffuse.p1", "exp.diffuse.p2"], ans: 2 } },
      { ask: "exp.diffuse.s5", act: "exp.diffuse.a5", say: "exp.diffuse.d5", dur: 3.4 }
    ],
    draw: function (K, i, p) {
      const X = [110, 240, 370], BASE = 222, LV = BASE - 3 - 0.72 * 90;
      const t = i < 3 ? 0 : i === 3 ? 4 * K.seg(p, 0, 1) : i === 4 ? 4 + 10 * K.seg(p, 0, 1) : 14;
      let s = "";
      X.forEach(function (x, k) {
        const fill = i < 0 ? 0 : i === 0 ? K.seg(p, k * 0.25, k * 0.25 + 0.4) : 1;
        const dye = i < 2 ? 0 : i === 2 ? K.seg(p, k * 0.3 + 0.1, k * 0.3 + 0.25) : 1;
        const sp = Math.min(1, t / DIF_MIN[k]);
        s += K.beaker(x, BASE, 96, 100, { fill: 0.72 * fill, color: k === 0 ? "#c5e3f6" : "#d0ebff" });
        if (dye > 0) {
          s += "<rect x='" + (x - 46) + "' y='" + A(LV) + "' width='92' height='" + A(BASE - 2 - LV) + "' fill='#7048e8' fill-opacity='" + n(0.45 * sp, 2) + "' stroke='none'/>";
          s += "<ellipse cx='" + x + "' cy='" + A(211 - 30 * sp) + "' rx='" + A(7 + 31 * sp) + "' ry='" + A(5 + 21 * sp) + "' fill='#7048e8' fill-opacity='" + n(0.8 * (1 - sp) * dye, 2) + "' stroke='none'/>";
        }
        if (i === 1) {
          const dip = K.seg(p, k * 0.3, k * 0.3 + 0.25) * (1 - K.seg(p, 0.9, 1) * 0);
          s += therm(x + 22, K.lerp(40, 90, dip), 110, (DIF_T[k] + 5) / 60);
        }
        if (i >= 1 && (i > 1 || p > k * 0.3 + 0.2)) s += K.label(x, 242, DIF_T[k] + " °C", { bold: true, size: 12 });
        if (i === 2 && p > k * 0.3 && p < k * 0.3 + 0.3) s += K.dropper(x, 206, K.seg(p, k * 0.3 + 0.08, k * 0.3 + 0.2), "#7048e8");
        if (sp >= 1) s += K.label(x, 112, DIF_MIN[k] + " min", { bold: true, size: 12, color: "#7048e8" });
      });
      if (i >= 2) {
        s += "<circle cx='240' cy='44' r='17' fill='#f8f9fa' stroke='#495057' stroke-width='2'/><rect x='236' y='22' width='8' height='6' fill='#495057'/>" +
          "<line x1='240' y1='44' x2='" + A(240 + 12 * Math.sin(t * 0.9)) + "' y2='" + A(44 - 12 * Math.cos(t * 0.9)) + "' stroke='#e03131' stroke-width='1.6'/>";
        s += K.label(266, 48, n(t, 1) + " min", { anchor: "start", bold: true, size: 12 });
      }
      return s;
    }
  });
})();
