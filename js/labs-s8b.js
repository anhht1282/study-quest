// Step-by-step labs of Science 8, units 6–9: making a rainbow with a prism (6.3), testing foods for starch (7.1), an
// endothermic reaction (8.2), metals in dilute acid (8.5) and the number of turns on an electromagnet (9.4).
// Steps follow the Learner's Book methods in our own words; readings the book does not give (temperatures, numbers of
// paperclips, which foods are tested) are examples and the drawings are models. Text inside the pictures is English.
(function () {
  const L = MQ.labs;
  const n = function (x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); };
  const A = function (x) { return Math.round(x * 10) / 10; };
  function therm(x, top, len, level) {
    const yb = top + len, yl = yb - Math.max(0, Math.min(1, level)) * (len - 8);
    return "<rect x='" + A(x - 3.5) + "' y='" + A(top) + "' width='7' height='" + A(len) + "' rx='3.5' fill='#f8f9fa' fill-opacity='0.85' stroke='#868e96'/>" +
      "<rect x='" + A(x - 1.3) + "' y='" + A(yl) + "' width='2.6' height='" + A(yb - yl) + "' fill='#e03131' stroke='none'/>" +
      "<circle cx='" + A(x) + "' cy='" + A(yb + 4) + "' r='6' fill='#e03131' stroke='#a61e2d'/>";
  }
  function readout(K, x, y, text, w) {
    w = w || 66;
    return "<rect x='" + A(x - w / 2) + "' y='" + A(y - 14) + "' width='" + w + "' height='19' rx='3' fill='#212529' stroke='#495057'/>" +
      K.label(x, y, text, { size: 12, bold: true, color: "#69db7c" });
  }

  // ---------- 6.3 making a rainbow: a ray of white light through a triangular prism ----------
  const RAINBOW = ["#ff3b30", "#ff9500", "#ffd60a", "#34c759", "#0a84ff", "#5e5ce6", "#bf5af2"];
  L.define("lab-prism", {
    title: "exp.prism.title", intro: "exp.prism.intro", safety: "exp.prism.safety", view: "0 14 480 242",
    steps: [
      { ask: "exp.prism.s1", act: "exp.prism.a1", say: "exp.prism.d1", dur: 1.8 },
      { ask: "exp.prism.s2", act: "exp.prism.a2", say: "exp.prism.d2", dur: 2.4,
        predict: { q: "exp.prism.p", opts: ["exp.prism.p0", "exp.prism.p1", "exp.prism.p2"], ans: 1 } },
      { ask: "exp.prism.s3", act: "exp.prism.a3", say: "exp.prism.d3", dur: 2.4 },
      { ask: "exp.prism.s4", act: "exp.prism.a4", say: "exp.prism.d4", dur: 2.6 }
    ],
    draw: function (K, i, p) {
      const LT = "#e9ecef", EX = 234.8, EY = 131.8;
      const app = i < 0 ? 0 : i === 0 ? K.seg(p, 0, 1) : 1;
      const ray = i < 1 ? 0 : i === 1 ? K.seg(p, 0.1, 0.6) : 1;
      let SX = 380;
      if (i === 2) SX = K.lerp(380, 300, K.seg(p, 0.1, 0.9));
      if (i >= 3) SX = i === 3 ? K.lerp(300, 440, K.seg(p, 0.1, 0.9)) : 440;
      // the room is dark, so the panel is dark on light and dark cards alike
      let s = "<rect x='8' y='18' width='464' height='236' rx='8' fill='#14161d' stroke='#495057'/>";
      if (app < 1) s += K.label(240, 140, "a dark room", { size: 13, color: LT, op: 1 - app });
      s += "<g opacity='" + n(app, 2) + "'>";
      s += "<rect x='36' y='132' width='64' height='30' rx='3' fill='#495057' stroke='#adb5bd'/><rect x='100' y='142' width='3' height='9' fill='#ced4da' stroke='none'/>";
      s += "<path d='M210 85 L255 170 L165 170 Z' fill='#a5d8ff' fill-opacity='0.28' stroke='#a5d8ff' stroke-width='1.4'/>";
      s += "<rect x='" + A(SX) + "' y='106' width='6' height='138' fill='#f8f9fa' stroke='#adb5bd'/>";
      s += K.label(68, 180, "ray box", { size: 11, color: LT }) + K.label(210, 74, "glass prism", { size: 11, color: LT }) +
        K.label(SX + 3, 100, "screen", { size: 11, color: LT });
      s += "</g>";
      if (ray > 0) {
        // white ray in, bent at both faces of the prism, then spread out into colours
        const ex = K.lerp(103, 187.5, K.seg(ray, 0, 0.5));
        s += "<line x1='103' y1='146' x2='" + A(ex) + "' y2='" + A(K.lerp(146, 127.5, K.seg(ray, 0, 0.5))) + "' stroke='#ffffff' stroke-width='3'/>";
        if (ray > 0.5) s += "<line x1='187.5' y1='127.5' x2='" + EX + "' y2='" + EY + "' stroke='#ffffff' stroke-width='2.5' opacity='0.9'/>";
        s += K.label(140, 124, "white light", { size: 11, color: LT });
        const fan = K.seg(ray, 0.55, 1);
        if (fan > 0) {
          const reach = EX + (SX - EX) * fan;
          for (let j = 0; j < 7; j++) {
            const a1 = (12 + j * 8 / 7) * Math.PI / 180, a2 = (12 + (j + 1) * 8 / 7) * Math.PI / 180;
            const y1 = EY + Math.tan(a1) * (reach - EX), y2 = EY + Math.tan(a2) * (reach - EX);
            s += "<path d='M" + EX + " " + EY + " L" + A(reach) + " " + A(y1) + " L" + A(reach) + " " + A(y2) + " Z' fill='" + RAINBOW[j] + "' fill-opacity='0.8' stroke='none'/>";
            if (fan >= 1) s += "<rect x='" + A(SX) + "' y='" + A(y1) + "' width='4' height='" + A(Math.max(0.6, y2 - y1)) + "' fill='" + RAINBOW[j] + "' stroke='none'/>";
          }
        }
      }
      return s;
    }
  });

  // ---------- 7.1 testing foods for starch with iodine solution ----------
  // example foods (the learner chooses their own); starch turns orange-brown iodine solution blue-black
  const FOODS = [["bread", "#e0b46a", 1], ["potato", "#f1e3a0", 1], ["rice", "#ffffff", 1], ["cucumber", "#8ce99a", 0], ["sugar", "#ffffff", 0], ["flour", "#f1f3f5", 1]];
  L.define("lab-starch", {
    title: "exp.starch.title", intro: "exp.starch.intro", safety: "exp.starch.safety", view: "12 20 458 232",
    steps: [
      { ask: "exp.starch.s1", act: "exp.starch.a1", say: "exp.starch.d1", dur: 1.8 },
      { ask: "exp.starch.s2", act: "exp.starch.a2", say: "exp.starch.d2", dur: 1.6 },
      { ask: "exp.starch.s3", act: "exp.starch.a3", say: "exp.starch.d3", dur: 3,
        predict: { q: "exp.starch.p", opts: ["exp.starch.p0", "exp.starch.p1", "exp.starch.p2"], ans: 0 } },
      { ask: "exp.starch.s4", act: "exp.starch.a4", say: "exp.starch.d4", dur: 6 },
      { ask: "exp.starch.s5", act: "exp.starch.a5", say: "exp.starch.d5", dur: 2 }
    ],
    draw: function (K, i, p) {
      // which food is on the tile (k) and how far its test has gone (q: 0 move in, 0.3 drops, 0.5 colour, 0.85 recorded)
      let k = -1, q = 0;
      if (i === 2) { k = 0; q = p; }
      if (i === 3) { const sub = Math.min(4.999, p * 5); k = 1 + Math.floor(sub); q = p >= 1 ? 1 : sub - Math.floor(sub); }
      if (i > 3) { k = 5; q = 1; }
      const plates = i < 0 ? 0 : i === 0 ? K.seg(p, 0, 1) : 1;
      let s = "";
      FOODS.forEach(function (f, j) {
        const x = 40 + j * 44;
        s += "<g opacity='" + n(plates, 2) + "'><ellipse cx='" + x + "' cy='76' rx='19' ry='6' fill='#f8f9fa' stroke='#adb5bd'/>";
        if (j > k || (j === k && q < 0.05)) s += "<ellipse cx='" + x + "' cy='70' rx='11' ry='6' fill='" + f[1] + "' stroke='#868e96' stroke-width='0.8'/>";
        s += K.label(x, 96, f[0], { size: 9 }) + "</g>";
      });
      // white tile with the food being tested
      s += "<rect x='50' y='150' width='200' height='72' rx='3' fill='#f8f9fa' stroke='#adb5bd'/>" + K.label(150, 240, "white tile", { size: 11 });
      if (k >= 0) {
        const f = FOODS[k], move = K.seg(q, 0, 0.25), drop = K.seg(q, 0.3, 0.45), turn = K.seg(q, 0.45, 0.75) * f[2];
        const fx = K.lerp(40 + k * 44, 150, move), fy = K.lerp(70, 188, move);
        s += "<ellipse cx='" + A(fx) + "' cy='" + A(fy) + "' rx='" + A(K.lerp(11, 26, move)) + "' ry='" + A(K.lerp(6, 13, move)) + "' fill='" + f[1] + "' stroke='#868e96'/>";
        if (drop > 0) s += "<ellipse cx='150' cy='186' rx='" + A(13 * drop) + "' ry='" + A(7 * drop) + "' fill='#c8741a' fill-opacity='0.9' stroke='none'/>" +
          "<ellipse cx='150' cy='186' rx='" + A(13 * drop) + "' ry='" + A(7 * drop) + "' fill='#1f1d3a' fill-opacity='" + n(turn, 2) + "' stroke='none'/>";
        if (q > 0.2 && q < 0.5) s += K.dropper(150, 168, K.seg(q, 0.3, 0.4), "#c8741a");
        if (q > 0.2 && q < 0.5) s += K.label(176, 132, "iodine solution", { anchor: "start", size: 11 });
      }
      // results table
      const tab = i < 1 ? 0 : i === 1 ? K.seg(p, 0, 1) : 1;
      if (tab > 0) {
        const X0 = 285, X1 = 340, X2 = 425, X3 = 466, Y0 = 34;
        s += "<g opacity='" + n(tab, 2) + "'><rect x='" + X0 + "' y='" + Y0 + "' width='" + (X3 - X0) + "' height='" + (18 * 7) + "' fill='none' stroke='currentColor' stroke-width='1'/>";
        for (let r = 1; r < 7; r++) s += "<line x1='" + X0 + "' y1='" + (Y0 + 18 * r) + "' x2='" + X3 + "' y2='" + (Y0 + 18 * r) + "' stroke='currentColor' stroke-width='0.6'/>";
        [X1, X2].forEach(function (x) { s += "<line x1='" + x + "' y1='" + Y0 + "' x2='" + x + "' y2='" + (Y0 + 126) + "' stroke='currentColor' stroke-width='0.6'/>"; });
        s += K.label((X0 + X1) / 2, Y0 + 13, "food", { size: 9, bold: true }) + K.label((X1 + X2) / 2, Y0 + 13, "colour of iodine", { size: 9, bold: true }) +
          K.label((X2 + X3) / 2, Y0 + 13, "starch?", { size: 9, bold: true });
        FOODS.forEach(function (f, j) {
          const y = Y0 + 18 * (j + 1) + 13;
          s += K.label((X0 + X1) / 2, y, f[0], { size: 9 });
          if (j < k || (j === k && q >= 0.85)) s += K.label((X1 + X2) / 2, y, f[2] ? "blue-black" : "orange-brown", { size: 9, color: f[2] ? "#7048e8" : "#d9480f" });
          const yes = i < 4 ? 0 : i === 4 ? K.seg(p, j * 0.14, j * 0.14 + 0.2) : 1;
          if (yes > 0) s += K.label((X2 + X3) / 2, y, f[2] ? "yes" : "no", { size: 9, bold: true, op: yes });
        });
        s += "</g>";
      }
      return s;
    }
  });

  // ---------- 8.2 an endothermic reaction: citric acid and sodium hydrogencarbonate ----------
  const ENDO = [21, 15.5];                                 // example start and end temperatures (°C)
  L.define("lab-endo", {
    title: "exp.endo.title", intro: "exp.endo.intro", safety: "exp.endo.safety", view: "60 12 380 250",
    steps: [
      { ask: "exp.endo.s1", act: "exp.endo.a1", say: "exp.endo.d1", dur: 2.2 },
      { ask: "exp.endo.s2", act: "exp.endo.a2", say: "exp.endo.d2", dur: 1.8 },
      { ask: "exp.endo.s3", act: "exp.endo.a3", say: "exp.endo.d3", dur: 3.6 },
      { ask: "exp.endo.s4", act: "exp.endo.a4", say: "exp.endo.d4", dur: 3,
        predict: { q: "exp.endo.p", opts: ["exp.endo.p0", "exp.endo.p1", "exp.endo.p2"], ans: 1 } }
    ],
    draw: function (K, i, p) {
      const X = 220, TOP = 90, H = 132;
      const fill = i < 0 ? 0 : i === 0 ? 0.5 * K.seg(p, 0.25, 0.75) : 0.5;
      const fizz = i < 2 ? 0 : i === 2 ? K.seg(p, 0.15, 0.4) : 0.4 + 0.6 * (1 - K.seg(p, 0, 1));
      const LV = TOP + H - fill * (H - 4);
      let s = K.rack(150, 300, TOP + H + 2);
      s += K.tube(X, TOP, H, { fill: fill, color: "#ffe066" });
      if (fizz > 0) s += K.bubbles(X, TOP + H - 10, LV + 4, 14, fizz, "#f08c00");
      if (i === 0) s += K.pour(X, TOP, p, "citric acid", "#ffe066");
      // powder from the spatula lying on the bottom
      if (i >= 2) {
        const pw = i === 2 ? K.seg(p, 0.1, 0.7) : 1;
        for (let j = 0; j < Math.round(12 * pw); j++) s += "<rect x='" + (X - 8 + (j * 5) % 16) + "' y='" + (TOP + H - 10 - (j % 3) * 3) + "' width='2.5' height='2.5' fill='#ffffff' stroke='#adb5bd' stroke-width='0.4'/>";
      }
      if (i === 2 && p < 0.72) {
        const trip = (p * 3) % 1, out = Math.sin(Math.PI * trip);
        s += "<line x1='" + A(K.lerp(360, 250, out)) + "' y1='" + A(K.lerp(70, 72, out)) + "' x2='" + A(K.lerp(320, 222, out)) + "' y2='" + A(K.lerp(84, 86, out)) + "' stroke='url(#" + K.P + "metal)' stroke-width='5' stroke-linecap='round'/>";
        s += K.label(330, 44, "sodium hydrogencarbonate", { size: 11 });
      }
      if (i === 2 && p >= 0.72) {
        const w = Math.sin(K.now * 14) * 4;
        s += "<line x1='" + A(X + w) + "' y1='" + (TOP + H - 8) + "' x2='" + A(X + 6) + "' y2='" + (TOP - 50) + "' stroke='#ced4da' stroke-width='4' stroke-linecap='round'/>" +
          K.label(X + 18, TOP - 36, "stirring rod", { anchor: "start", size: 11 });
      }
      // thermometer in the liquid (taken out while the powder is added)
      let t = ENDO[0], dip = 0;
      if (i === 1) dip = K.seg(p, 0, 0.6);
      if (i === 3) { dip = K.seg(p, 0, 0.25); t = K.lerp(ENDO[0], ENDO[1], K.seg(p, 0.25, 1)); }
      if (i > 3) { dip = 1; t = ENDO[1]; }
      if (dip > 0) s += therm(X, K.lerp(10, 76, dip), 132, (t - 5) / 25) + K.label(X - 14, K.lerp(10, 76, dip) + 12, "thermometer", { anchor: "end", size: 11 });
      if (i >= 1) {
        s += readout(K, 340, 130, n(i === 1 ? ENDO[0] : t, 1) + " °C");
        s += K.label(340, 150, "example reading", { size: 9, op: 0.8 });
      }
      if (fill > 0.3) s += K.label(X - 18, 200, "citric acid solution", { anchor: "end", size: 11 });
      return s;
    }
  });

  // ---------- 8.5 four metals in dilute hydrochloric acid ----------
  const METALS = [["magnesium", "#ced4da", 1], ["zinc", "#adb5bd", 0.55], ["iron", "#868e96", 0.2], ["copper", "#d9480f", 0]];
  L.define("lab-metalacid", {
    title: "exp.metalacid.title", intro: "exp.metalacid.intro", safety: "exp.metalacid.safety", view: "60 10 380 250",
    steps: [
      { ask: "exp.metalacid.s1", act: "exp.metalacid.a1", say: "exp.metalacid.d1", dur: 2.4 },
      { ask: "exp.metalacid.s2", act: "exp.metalacid.a2", say: "exp.metalacid.d2", dur: 2 },
      { ask: "exp.metalacid.s3", act: "exp.metalacid.a3", say: "exp.metalacid.d3", dur: 3,
        predict: { q: "exp.metalacid.p", opts: ["exp.metalacid.p0", "exp.metalacid.p1", "exp.metalacid.p2"], ans: 1 } },
      { ask: "exp.metalacid.s4", act: "exp.metalacid.a4", say: "exp.metalacid.d4", dur: 2.6 }
    ],
    draw: function (K, i, p) {
      const X = [140, 200, 260, 320], TOP = 76, H = 116;
      let s = K.rack(80, 380, TOP + H + 2);
      METALS.forEach(function (m, k) {
        const x = X[k];
        const fill = i < 0 ? 0 : i === 0 ? 0.45 * K.seg(p, k * 0.2, k * 0.2 + 0.3) : 0.45, LV = TOP + H - fill * (H - 4);
        const dropT = i < 1 ? 0 : i === 1 ? K.seg(p, k * 0.15, k * 0.15 + 0.4) : 1;
        const fizz = i < 2 ? 0 : (i === 2 ? K.seg(p, 0, 0.3) : 1) * m[2];
        s += K.tube(x, TOP, H, { fill: fill, color: "#e7f5ff" });
        if (fizz > 0) s += K.bubbles(x, TOP + H - 12, LV + 4, 12, fizz);
        if (dropT > 0) {
          const y = K.lerp(30, TOP + H - 13, dropT);
          s += "<rect x='" + (x - 6) + "' y='" + A(y) + "' width='12' height='5' rx='1' fill='" + m[1] + "' stroke='#495057' stroke-width='0.8'/>";
        }
        s += K.label(x, TOP + H + 30, m[0], { size: 10 });
      });
      if (i >= 0 && i < 3) s += K.label(230, 28, "same volume of dilute hydrochloric acid", { size: 11, op: i === 0 ? K.seg(p, 0, 0.2) : 1 });
      if (i >= 3) {
        // lighted splint held at the mouth of the magnesium tube: the hydrogen burns with a squeaky pop
        const near = i === 3 ? K.seg(p, 0.1, 0.5) : 1, pop = i === 3 ? K.seg(p, 0.5, 0.65) * (1 - 0.5 * K.seg(p, 0.85, 1)) : 0.5;
        s += K.splint(K.lerp(210, 146, near), K.lerp(40, 70, near), 70, -35, pop > 0 ? "out" : "lit");
        if (pop > 0) s += K.burst(140, 54, pop, "pop!");
      }
      return s;
    }
  });

  // ---------- 9.4 electromagnet strength and the number of turns ----------
  const EM = [[5, 3], [10, 6], [15, 8], [20, 11]];        // example results: turns, paperclips held
  function emState(K, i, p) {
    const st = { turns: 0, on: false, held: 0, rows: 0, wires: 0 };
    if (i < 0) return st;
    if (i === 0) { st.turns = Math.round(5 * K.seg(p, 0, 0.7)); st.wires = K.seg(p, 0.6, 1); return st; }
    st.wires = 1;
    if (i === 1) { st.turns = 5; st.on = p > 0.15; st.held = Math.round(3 * K.seg(p, 0.3, 0.7)); st.rows = p > 0.8 ? 1 : 0; return st; }
    if (i === 2) { st.turns = Math.round(K.lerp(5, 10, K.seg(p, 0.35, 0.9))); st.held = p < 0.15 ? 3 : 0; st.on = p < 0.1; st.rows = 1; return st; }
    if (i === 3) { st.turns = 10; st.on = p > 0.15; st.held = Math.round(6 * K.seg(p, 0.3, 0.7)); st.rows = p > 0.8 ? 2 : 1; return st; }
    const sub = i === 4 ? Math.min(1.999, p * 2) : 1.999, c = Math.floor(sub), q = i === 4 && p < 1 ? sub - c : 1;
    const from = EM[1 + c], to = EM[2 + c];
    st.on = q > 0.55 || q < 0.08;
    st.turns = Math.round(K.lerp(from[0], to[0], K.seg(q, 0.15, 0.5)));
    st.held = q < 0.08 ? from[1] : Math.round(to[1] * K.seg(q, 0.6, 0.8));
    st.rows = 2 + c + (q > 0.85 ? 1 : 0);
    return st;
  }
  function clip(x, y, upright) {
    return upright ? "<rect x='" + A(x - 2.6) + "' y='" + A(y) + "' width='5.2' height='11' rx='2.6' fill='none' stroke='#868e96' stroke-width='1.5'/>"
      : "<rect x='" + A(x - 5.5) + "' y='" + A(y - 2.6) + "' width='11' height='5.2' rx='2.6' fill='none' stroke='#868e96' stroke-width='1.5'/>";
  }
  L.define("lab-emag", {
    title: "exp.emag.title", intro: "exp.emag.intro", safety: "exp.emag.safety", view: "30 14 440 246",
    steps: [
      { ask: "exp.emag.s1", act: "exp.emag.a1", say: "exp.emag.d1", dur: 2.4 },
      { ask: "exp.emag.s2", act: "exp.emag.a2", say: "exp.emag.d2", dur: 2 },
      { ask: "exp.emag.s3", act: "exp.emag.a3", say: "exp.emag.d3", dur: 2.4 },
      { ask: "exp.emag.s4", act: "exp.emag.a4", say: "exp.emag.d4", dur: 2,
        predict: { q: "exp.emag.p", opts: ["exp.emag.p0", "exp.emag.p1", "exp.emag.p2"], ans: 1 } },
      { ask: "exp.emag.s5", act: "exp.emag.a5", say: "exp.emag.d5", dur: 5 }
    ],
    draw: function (K, i, p) {
      const st = emState(K, i, p), NX = 240, yb = 74 + Math.max(1, st.turns) * 4.4;
      let s = "<line x1='150' y1='244' x2='330' y2='244' stroke='currentColor' stroke-width='1.2' opacity='0.5'/>";
      // iron nail, head up
      s += "<rect x='226' y='56' width='28' height='7' rx='2' fill='url(#" + K.P + "metal)' stroke='#5c636a'/>" +
        "<path d='M236 63 L244 63 L244 168 L240 178 L236 168 Z' fill='url(#" + K.P + "metal)' stroke='#5c636a'/>";
      for (let j = 0; j < st.turns; j++) {
        const y = 74 + j * 4.4;
        s += "<path d='M231 " + A(y) + " Q240 " + A(y + 3.4) + " 249 " + A(y) + "' stroke='#d9480f' stroke-width='2.2' fill='none'/>";
      }
      // cells, switch and wires
      const wo = n(st.wires, 2), lever = st.on ? "196 110" : "192 92";
      s += "<g opacity='" + wo + "'>";
      for (let c = 0; c < 3; c++) s += "<rect x='" + (70 + c * 22) + "' y='101' width='20' height='18' rx='2' fill='#fab005' stroke='#5c636a'/><rect x='" + (90 + c * 22) + "' y='106' width='2' height='8' fill='#5c636a'/>";
      s += "<path d='M231 74 L50 74 L50 110 L70 110 M136 110 L160 110 M196 110 L210 110 L210 " + A(yb) + " L231 " + A(yb) + "' stroke='#495057' stroke-width='1.6' fill='none'/>" +
        "<circle cx='160' cy='110' r='2.5' fill='#495057'/><circle cx='196' cy='110' r='2.5' fill='#495057'/>" +
        "<line x1='160' y1='110' x2='" + lever.split(" ")[0] + "' y2='" + lever.split(" ")[1] + "' stroke='#495057' stroke-width='2.2' stroke-linecap='round'/>";
      s += K.label(102, 136, "cells", { size: 11 }) + K.label(178, 132, st.on ? "switch on" : "switch off", { size: 11, bold: st.on });
      s += "</g>";
      // paperclips: held under the tip, the rest in a pile on the bench
      for (let k = 0; k < st.held; k++) s += clip(NX + ((k % 3) - 1) * 10, 180 + Math.floor(k / 3) * 13, true);
      for (let k = 0; k < 14 - st.held; k++) s += clip(196 + (k % 7) * 13, 239 - Math.floor(k / 7) * 6, false);
      s += "<line x1='298' y1='59' x2='256' y2='59' stroke='currentColor' stroke-width='0.7' opacity='0.6'/>" + K.label(302, 63, "iron nail", { anchor: "start", size: 11 });
      if (st.turns > 0) s += "<line x1='298' y1='86' x2='252' y2='86' stroke='currentColor' stroke-width='0.7' opacity='0.6'/>" + K.label(302, 90, "coil of wire", { anchor: "start", size: 11 });
      s += K.label(338, 242, "paperclips", { anchor: "start", size: 11 });
      // results table
      if (st.rows > 0) {
        const X0 = 350, X1 = 405, X2 = 460, Y0 = 118;
        s += "<rect x='" + X0 + "' y='" + Y0 + "' width='" + (X2 - X0) + "' height='" + (18 * (st.rows + 1)) + "' fill='none' stroke='currentColor' stroke-width='1'/>" +
          "<line x1='" + X1 + "' y1='" + Y0 + "' x2='" + X1 + "' y2='" + (Y0 + 18 * (st.rows + 1)) + "' stroke='currentColor' stroke-width='0.6'/>" +
          K.label((X0 + X1) / 2, Y0 + 13, "turns", { size: 10, bold: true }) + K.label((X1 + X2) / 2, Y0 + 13, "paperclips", { size: 9, bold: true });
        for (let r = 0; r < st.rows; r++) {
          const y = Y0 + 18 * (r + 1);
          s += "<line x1='" + X0 + "' y1='" + y + "' x2='" + X2 + "' y2='" + y + "' stroke='currentColor' stroke-width='0.6'/>" +
            K.label((X0 + X1) / 2, y + 13, String(EM[r][0]), { size: 10 }) + K.label((X1 + X2) / 2, y + 13, String(EM[r][1]), { size: 10 });
        }
      }
      return s;
    }
  });
})();
