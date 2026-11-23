// 🔑 Key-term cards for the Chemistry papers (materials, particles, acids & alkalis, reactions, Earth, water cycle).
// Format: EXAM_GUIDE.md ("Key terms"). A card must not contain the typed answer of a part it appears in (tested).
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };

  // ---- 🖼️ Pictures. F = a lesson figure (with its caption and any real photo); our own drawings follow. ----
  // A picture must not give an answer away either (no "nucleus", no charges, no colour charts, no limewater, no stage
  // names of the water cycle): the test also reads the text inside pictures and captions.
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const svg = function (w, hgt, label, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + hgt + "' role='img' aria-label='" + label +
      "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif' font-size='13'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    more = more || "";
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none'" + (/text-anchor/.test(more) ? "" : " text-anchor='middle'") + more + ">" + s + "</text>";
  };
  const dot = function (x, y, r, fill, more) {
    return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "'" + (fill ? " fill='" + fill + "'" : "") + (more || "") + "/>";
  };
  const ah = function (x, y, deg) {   // arrow head with its tip at (x, y), pointing at angle deg (0 = right)
    return "<path d='M" + (x - 7) + " " + (y - 4) + " L" + x + " " + y + " L" + (x - 7) + " " + (y + 4) + "' transform='rotate(" + deg + " " + x + " " + y + ")'/>";
  };

  // Periodic Table outline: metals left/middle, non-metals past the staircase (metalloids drawn with the non-metals).
  const ptable = function (metals) {
    const c = 15, x0 = 25, y0 = 10, fill = metals ? "#7f8fa6" : "#5aa469";
    let b = "", grid = "";
    // Each row as runs of cells [from, to, isNonMetal]: one rect per run, the cell walls as one path.
    for (let r = 1; r <= 7; r++) {
      const cut = r === 1 ? 0 : r <= 6 ? 11 + r : 19;
      const runs = r === 1 ? [[1, 1, true], [18, 18, true]] : r <= 3 ? [[1, 2, false], [13, cut - 1, false], [cut, 18, true]]
        : r <= 6 ? [[1, cut - 1, false], [cut, 18, true]] : [[1, 18, false]];
      runs.filter(function (q) { return q[1] >= q[0]; }).forEach(function (q) {
        const y = y0 + (r - 1) * c;
        b += "<rect x='" + (x0 + (q[0] - 1) * c) + "' y='" + y + "' width='" + (q[1] - q[0] + 1) * c + "' height='" + c + "'" +
          (q[2] !== metals ? " fill='" + fill + "' fill-opacity='0.75'" : "") + "/>";
        for (let k = q[0] + 1; k <= q[1]; k++) grid += "M" + (x0 + (k - 1) * c) + " " + y + "v" + c;
      });
    }
    b = "<g stroke-width='0.7'>" + b + "<path d='" + grid + "'/></g>";
    let p = "M" + (x0 + 12 * c) + " " + (y0 + c);
    for (let r = 2; r <= 6; r++) p += " V" + (y0 + r * c) + (r < 6 ? " H" + (x0 + (11 + r) * c) : "");
    b += "<path d='" + p + "' stroke-width='3'/>";
    const key = function (y, on, s) {
      return "<rect x='40' y='" + (y - 11) + "' width='14' height='14' stroke-width='0.8'" + (on ? " fill='" + fill + "' fill-opacity='0.75'" : "") + "/>" +
        tx(62, y, s, " text-anchor='start'");
    };
    b += key(140, metals, "kim loại (metals)") + key(162, !metals, "phi kim (non-metals)");
    return svg(320, 172, metals ? "Bảng tuần hoàn, kim loại tô màu" : "Bảng tuần hoàn, phi kim tô màu", b);
  };
  const SVG_METAL = ptable(true);
  const SVG_NONMETAL = ptable(false);

  const SVG_PROPERTY = svg(320, 160, "Quan sát một vật liệu qua kính lúp",
    "<rect x='25' y='70' width='95' height='60' rx='6' fill='#b08850' fill-opacity='0.45'/>" +
    dot(92, 66, 30, "currentColor", " fill-opacity='0.06' stroke-width='3'") + "<path d='M114 87 L140 113' stroke-width='7' stroke-linecap='round'/>" +
    dot(170, 34, 3, "currentColor") + tx(180, 38, "cứng hay mềm?", " text-anchor='start'") + tx(180, 54, "hard or soft?", " text-anchor='start'") +
    dot(170, 80, 3, "currentColor") + tx(180, 84, "nặng hay nhẹ?", " text-anchor='start'") + tx(180, 100, "heavy or light?", " text-anchor='start'") +
    dot(170, 126, 3, "currentColor") + tx(180, 130, "màu gì?", " text-anchor='start'") + tx(180, 146, "what colour?", " text-anchor='start'"));

  // A lithium atom: 3 protons + 4 neutrons in the centre, 3 electrons around it. No charges (C3 asks for them).
  const atomParts = function (hl) {
    const P = "#d9534f", N = "#9a9a9a", E = "#3b7dd8", cx = 105, cy = 100;
    const nuc = [[0, 0, N], [-12, 0, P], [12, 0, N], [-6, -10, N], [6, -10, P], [-6, 10, N], [6, 10, P]]
      .map(function (q) { return dot(cx + q[0], cy + q[1], 6.5, q[2], " stroke-width='1'"); }).join("");
    const key = function (y, col, s) {
      const on = s === hl;
      return dot(215, y - 5, on ? 8 : 6.5, col, " stroke-width='1'") + tx(232, y, s, " text-anchor='start'" + (on ? " font-weight='bold' font-size='16'" : ""));
    };
    return svg(320, 200, "Nguyên tử với proton, neutron và electron",
      dot(cx, cy, 40, "", " stroke-opacity='0.5' stroke-dasharray='4 3'") + dot(cx, cy, 78, "", " stroke-opacity='0.5' stroke-dasharray='4 3'") + nuc +
      dot(cx + 40, cy, 5, E, " stroke-width='1'") + dot(cx - 40, cy, 5, E, " stroke-width='1'") + dot(155, 40, 5, E, " stroke-width='1'") +
      key(75, P, "proton") + key(105, N, "neutron") + key(135, E, "electron"));
  };

  const SVG_RUTHERFORD = svg(320, 200, "Mô hình nguyên tử Rutherford",
    "<g stroke-opacity='0.6'><ellipse cx='175' cy='100' rx='90' ry='28'/><ellipse cx='175' cy='100' rx='90' ry='28' transform='rotate(60 175 100)'/>" +
    "<ellipse cx='175' cy='100' rx='90' ry='28' transform='rotate(120 175 100)'/></g>" + dot(175, 100, 5, "currentColor") +
    dot(265, 100, 4.5, "#3b7dd8") + dot(220, 178, 4.5, "#3b7dd8") + dot(220, 22, 4.5, "#3b7dd8") +
    tx(55, 34, "phần giữa") + tx(55, 50, "nhỏ và nặng") + "<path d='M85 56 L168 96' stroke-width='1'/>" +
    tx(55, 160, "phần lớn là") + tx(55, 176, "khoảng trống") + "<path d='M70 146 L140 128' stroke-width='1'/>");

  let ticks = "";
  for (let i = 0; i <= 14; i++) ticks += "<path d='M" + (20 + i * 20) + " 62 V72'/>" + tx(20 + i * 20, 90, String(i), i === 7 ? " font-weight='bold'" : " font-size='12'");
  const SVG_NEUTRAL = svg(320, 130, "Thang pH, pH 7 là trung tính",
    "<path d='M20 67 H300' stroke-width='2'/>" + ticks + "<path d='M160 58 L153 46 H167 Z' fill='currentColor'/>" +
    tx(160, 36, "7 = trung tính (neutral)", " font-weight='bold'") +
    tx(70, 118, "← acid") + tx(250, 118, "kiềm (alkali) →"));

  const SVG_PH_PROBE = svg(320, 200, "Máy đo pH nhúng trong cốc dung dịch",
    "<path d='M35 115 H149 V185 H35 Z' fill='#6aa9d8' fill-opacity='0.25' stroke='none'/><path d='M30 70 H35 V186 H150 V70 H155'/>" +
    "<rect x='86' y='35' width='12' height='120' rx='5' fill='currentColor' fill-opacity='0.15'/>" + dot(92, 162, 9, "currentColor", " fill-opacity='0.25'") +
    "<path d='M92 35 C92 5 175 10 200 60'/><rect x='190' y='60' width='115' height='95' rx='10'/>" +
    "<rect x='203' y='73' width='89' height='42' rx='4' fill='currentColor' fill-opacity='0.08'/>" + tx(247, 104, "7.0", " font-size='26' font-weight='bold'") +
    tx(247, 140, "pH"));

  // Dropper bottle + a drop falling into a test tube; the liquid stays plain grey (the colours are exam answers).
  const dropper = function (l1, l2, label) {
    return svg(320, 205, label,
      "<rect x='40' y='85' width='90' height='105' rx='8' fill='currentColor' fill-opacity='0.08'/><rect x='66' y='62' width='38' height='23'/>" +
      "<rect x='48' y='112' width='74' height='46' rx='3' fill='#ffffff' fill-opacity='0.7'/>" + tx(85, 131, l1, " font-size='12'") + tx(85, 149, l2, " font-size='12'") +
      "<ellipse cx='230' cy='28' rx='10' ry='13' fill='currentColor' fill-opacity='0.3'/><path d='M225 40 V82 L230 94 L235 82 V40'/>" +
      "<path d='M230 104 Q224 113 230 117 Q236 113 230 104 Z' fill='currentColor' fill-opacity='0.35'/>" +
      "<path d='M211 152 V178 A19 19 0 0 0 249 178 V152 Z' fill='currentColor' fill-opacity='0.18' stroke='none'/>" +
      "<path d='M210 125 V178 A20 20 0 0 0 250 178 V125'/>" + ah(196, 75, 0) + "<path d='M140 75 H196' stroke-dasharray='5 4'/>");
  };

  const SVG_LITMUS = svg(320, 200, "Nhúng giấy quỳ vào dung dịch",
    "<rect x='152' y='25' width='16' height='140' fill='#4a7fd4' fill-opacity='0.75' stroke-width='1'/>" +
    "<path d='M96 125 H224 V185 H96 Z' fill='currentColor' fill-opacity='0.15' stroke='none'/><path d='M90 80 H95 V186 H225 V80 H230'/>" +
    tx(185, 30, "giấy quỳ xanh", " text-anchor='start'") + tx(185, 46, "(blue litmus paper)", " text-anchor='start'") + "<path d='M182 40 L169 52' stroke-width='1'/>");

  const sol = "#8e5bb5";
  const beaker = function (x) { return "<path d='M" + (x + 1) + " 75 H" + (x + 109) + " V149 H" + (x + 1) + " Z' fill='#6aa9d8' fill-opacity='0.22' stroke='none'/><path d='M" + (x - 5) + " 50 H" + x + " V150 H" + (x + 110) + " V50 H" + (x + 115) + "'/>"; };
  let clump = "", spread = "";
  [[65, 124], [75, 124], [85, 124], [65, 134], [75, 134], [85, 134], [65, 144], [75, 144], [85, 144]].forEach(function (q) { clump += dot(q[0], q[1], 4.5, sol, " stroke='none'"); });
  [[205, 88], [240, 82], [278, 92], [220, 110], [262, 108], [200, 132], [238, 128], [285, 130], [255, 142]].forEach(function (q) { spread += dot(q[0], q[1], 4.5, sol, " stroke='none'"); });
  const SVG_DISSOLVE = svg(320, 192, "Đường hoà tan trong nước",
    beaker(20) + clump + beaker(190) + spread + "<path d='M142 100 H175'/>" + ah(178, 100, 0) +
    tx(75, 170, "đường + nước") + tx(75, 186, "(sugar + water)") + tx(245, 170, "dung dịch") + tx(245, 186, "(solution)"));

  let rays = "";
  for (let a = 0; a < 360; a += 45) { const r = a * Math.PI / 180; rays += "<path d='M" + (40 + 21 * Math.cos(r)).toFixed(1) + " " + (35 + 21 * Math.sin(r)).toFixed(1) + " L" + (40 + 29 * Math.cos(r)).toFixed(1) + " " + (35 + 29 * Math.sin(r)).toFixed(1) + "' stroke='#e0a020'/>"; }
  const SVG_WATER_CYCLE = svg(320, 190, "Nước đi vòng giữa biển, mây và đất liền",
    dot(40, 35, 15, "#f2b630", " stroke='#e0a020'") + rays +
    "<path d='M0 152 Q12 146 25 152 T50 152 T75 152 T100 152 T125 152 T150 152 V190 H0 Z' fill='#4a90d9' fill-opacity='0.4' stroke='#4a90d9'/>" +
    "<path d='M150 190 V152 L238 72 L320 135 V190 Z' fill='#8a7a5a' fill-opacity='0.3'/>" +
    "<g fill='#9aa5b1' fill-opacity='0.75' stroke='#7a8591'>" + dot(178, 42, 14) + dot(212, 42, 14) + dot(195, 33, 17) + "</g>" +
    "<g stroke='#4a90d9'><path d='M60 140 q6 -8 0 -16 t0 -16 t0 -16'/>" + ah(60, 88, -90) + "<path d='M95 140 q6 -8 0 -16 t0 -16 t0 -16'/>" + ah(95, 88, -90) + "</g>" +
    "<path d='M108 72 Q135 48 158 44'/>" + ah(160, 44, -10) +
    "<g stroke='#4a90d9'><path d='M182 64 l-5 12 M194 66 l-5 12 M206 64 l-5 12 M188 82 l-5 12 M200 84 l-5 12'/>" +
    "<path d='M228 96 Q200 118 182 134 Q170 144 158 150' stroke-width='2.5'/>" + ah(156, 151, 150) +
    "<path d='M275 165 Q215 182 160 172' stroke-dasharray='5 4'/>" + ah(158, 171, 190) + "</g>");

  const SVG_CUCO3 = svg(320, 205, "Đun nóng bột copper carbonate trong ống nghiệm",
    "<path d='M30 155 V88 H70' stroke-width='3'/><rect x='70' y='76' width='16' height='26' rx='2' fill='currentColor' fill-opacity='0.5'/>" +
    "<path d='M86 74 H222 A15 15 0 0 1 222 104 H86'/><path d='M180 103 Q205 90 233 98 Q236 103 222 104 H180 Z' fill='#3f9f7f' fill-opacity='0.9' stroke='none'/>" +
    "<rect x='118' y='66' width='14' height='46' rx='2' fill='currentColor' fill-opacity='0.2'/><path d='M125 112 V195 M100 196 H150' stroke-width='3'/>" +
    "<path d='M210 160 Q194 138 210 112 Q226 138 210 160 Z' fill='#4a7fd4' fill-opacity='0.35' stroke='#4a7fd4'/>" +
    "<rect x='202' y='160' width='16' height='30' fill='currentColor' fill-opacity='0.12'/><rect x='186' y='190' width='48' height='8' fill='currentColor' fill-opacity='0.12'/>" +
    tx(210, 52, "copper carbonate") + "<path d='M210 56 L210 92' stroke-width='1'/>" + tx(268, 150, "đun nóng") + tx(268, 166, "(heat)"));

  const Cu = "#c47a3a", O = "#d9534f", C = "#444444";
  const SVG_THERMAL = svg(320, 150, "Mô hình hạt: một chất tách thành hai chất mới khi đun nóng",
    dot(28, 75, 12, Cu) + dot(48, 75, 9, O) + dot(66, 75, 9, C) + dot(66, 57, 9, O) + dot(84, 75, 9, O) +
    "<path d='M105 75 H168'/>" + ah(171, 75, 0) + tx(138, 66, "đun nóng") + tx(138, 94, "(heat)") +
    dot(198, 75, 12, Cu) + dot(218, 75, 9, O) + tx(244, 80, "+", " font-size='18'") + dot(266, 75, 9, O) + dot(284, 75, 9, C) + dot(302, 75, 9, O) +
    tx(55, 122, "1 chất") + tx(55, 138, "(one substance)") + tx(250, 122, "2 chất mới") + tx(250, 138, "(two new substances)"));

  const ATOM_CAP = T("Một nguyên tử (lithium): proton (đỏ) và neutron (xám) ở phần giữa, electron (xanh lam) chuyển động xung quanh (không theo tỉ lệ).",
    "An atom (lithium): protons (red) and neutrons (grey) are in the centre; electrons (blue) move around it (not to scale).");
  const PICS = {
    "metal": { svg: SVG_METAL, cap: T("Bảng tuần hoàn: kim loại (tô màu) chiếm phần bên trái và ở giữa; đường bậc thang ngăn cách chúng với phi kim.",
      "The Periodic Table: metals (shaded) fill the left and the middle; the staircase line separates them from the non-metals.") },
    "non-metal": { svg: SVG_NONMETAL, cap: T("Bảng tuần hoàn: phi kim (tô màu) ở góc trên bên phải, sau đường bậc thang; hydrogen ở góc trên bên trái.",
      "The Periodic Table: non-metals (shaded) are in the top right, past the staircase line; hydrogen sits at the top left."), fig: [F(5, "5.1", 5)] },
    "physical-property": { fig: [F(2, "2.1", 0), F(2, "2.2", 2)] },
    "property": { svg: SVG_PROPERTY, cap: T("Quan sát kĩ và thử một vật liệu để tìm ra các tính chất của nó.", "Look closely at a material and test it to find its properties.") },
    "conduct-electricity": { fig: [F(5, "5.2", 2)] },
    "ductile": { fig: [F(5, "5.1", 0)] },
    "melting-point": { fig: [F(2, "2.2", 0), F(2, "2.2", 2)] },
    "boiling-point": { fig: [F(2, "2.2", 3), F(2, "2.3", 2)] },
    "gas": { fig: [F(2, "2.1", 3), F(2, "2.1", 5)] },
    "solid": { fig: [F(2, "2.1", 3), F(2, "2.3", 0)] },
    "particle": { fig: [F(2, "2.1", 3), F(2, "2.1", 4)] },
    "particle-model": { fig: [F(2, "2.6", 3), F(2, "2.7", 4)] },
    "atom": { fig: [F(2, "2.5", 2), F(2, "2.5", 0)] },
    "rutherford-model": { svg: SVG_RUTHERFORD, cap: T("Mô hình Rutherford: ở chính giữa là một phần rất nhỏ, rất nặng; các hạt nhỏ hơn chuyển động xung quanh; phần lớn nguyên tử là khoảng trống (không theo tỉ lệ).",
      "Rutherford's model: a tiny, heavy part right at the centre, smaller particles moving around it, and mostly empty space (not to scale).") },
    "proton": { svg: atomParts("proton"), cap: ATOM_CAP },
    "neutron": { svg: atomParts("neutron"), cap: ATOM_CAP },
    "electron": { svg: atomParts("electron"), cap: ATOM_CAP, fig: [F(9, "9.1", 1)] },
    "element": { fig: [F(2, "2.5", 2), F(2, "2.5", 3)] },
    "compound": { fig: [F(2, "2.6", 0), F(2, "2.6", 3)] },
    "mixture": { fig: [F(5, "5.4", 0), F(2, "2.7", 1)] },
    "acid": { fig: [F(5, "5.5", 0), F(5, "5.5", 1)] },
    "alkali": { fig: [F(5, "5.5", 2)] },
    "neutral": { svg: SVG_NEUTRAL, cap: T("Thang pH: pH 7 là trung tính, ví dụ nước tinh khiết; nhỏ hơn 7 là acid, lớn hơn 7 là kiềm.",
      "The pH scale: pH 7 is neutral, like pure water; below 7 is acidic, above 7 is alkaline.") },
    "ph-probe": { svg: SVG_PH_PROBE, cap: T("Đầu đo nhúng vào dung dịch; màn hình hiện độ pH bằng một con số.", "The probe dips into the solution; the screen shows the pH as a number.") },
    "indicator": { fig: [F(5, "5.6", 0)] },
    "universal-indicator": { svg: dropper("universal", "indicator", "Nhỏ chất chỉ thị vạn năng vào ống nghiệm"),
      cap: T("Nhỏ vài giọt chất chỉ thị vạn năng vào dung dịch, rồi so màu với bảng màu pH.", "Add a few drops of universal indicator to the solution, then compare the colour with a pH colour chart.") },
    "litmus": { svg: SVG_LITMUS, cap: T("Nhúng giấy quỳ vào dung dịch rồi xem giấy có đổi màu không.", "Dip litmus paper into the solution and see whether it changes colour.") },
    "methyl-orange": { svg: dropper("methyl", "orange", "Nhỏ methyl orange vào ống nghiệm"),
      cap: T("Nhỏ vài giọt methyl orange vào dung dịch cần thử rồi quan sát màu.", "Add a few drops of methyl orange to the solution you are testing and watch its colour.") },
    "thymolphthalein": { svg: dropper("thymol-", "phthalein", "Nhỏ thymolphthalein vào ống nghiệm"),
      cap: T("Nhỏ vài giọt thymolphthalein vào dung dịch cần thử rồi quan sát màu.", "Add a few drops of thymolphthalein to the solution you are testing and watch its colour.") },
    "hydrochloric-acid": { fig: [F(5, "5.5", 0), F(8, "8.1", 4)] },
    "sodium-hydroxide": { fig: [F(5, "5.5", 2)] },
    "dilute": { fig: [F(5, "5.5", 1)] },
    "solution": { fig: [F(5, "5.4", 1)], svg: SVG_DISSOLVE, cap: T("Đường hoà tan trong nước: các hạt đường tách ra, trộn đều giữa các hạt nước, tạo thành dung dịch.",
      "Sugar dissolving in water: its particles spread out evenly between the water particles to make a solution.") },
    "chemical-reaction": { fig: [F(8, "8.1", 2), F(8, "8.1", 0)] },
    "reactant": { fig: [F(8, "8.1", 1)] },
    "product": { fig: [F(8, "8.1", 2), F(8, "8.1", 1)] },
    "word-equation": { fig: [F(8, "8.1", 1)] },
    "dissolve": { svg: SVG_DISSOLVE, cap: T("Đường hoà tan trong nước: các hạt đường tách ra, trộn đều giữa các hạt nước, tạo thành dung dịch.",
      "Sugar dissolving in water: its particles spread out evenly between the water particles to make a solution.") },
    "hydrogen": { fig: [F(8, "8.1", 4), F(8, "8.1", 5)] },
    "carbon-dioxide": { fig: [F(2, "2.6", 2)] },
    "copper-carbonate": { svg: SVG_CUCO3, cap: T("Đun nóng bột copper carbonate màu xanh lá trong ống nghiệm.", "Heating green copper carbonate powder in a test tube.") },
    "thermal-decomposition": { svg: SVG_THERMAL, cap: T("Nhiệt phân: nhiệt làm một chất tách ra thành hai chất mới (mô hình hạt).",
      "Thermal decomposition: heat breaks one substance down into two new substances (particle model).") },
    "earth-structure": { fig: [F(6, "6.3", 0)] },
    "crust": { fig: [F(6, "6.3", 0), F(6, "6.3", 1)] },
    "mantle": { fig: [F(6, "6.3", 0), F(6, "6.3", 4)] },
    "core": { fig: [F(6, "6.3", 0)] },
    "water-cycle": { svg: SVG_WATER_CYCLE, cap: T("Nước đi vòng mãi giữa biển, không khí và đất liền; năng lượng của Mặt Trời làm vòng tuần hoàn chạy.",
      "Water keeps going round between the sea, the air and the land; the Sun's energy keeps the cycle running.") },
    "water-vapour": { fig: [F(2, "2.2", 3), F(2, "2.3", 2)] }
  };
  const card = function (o) { window.GAME_TERMS.push(Object.assign({}, o, PICS[o.id] || {}, { book: "s7" })); };

  // ---- Materials and their properties (unit 5.1–5.2) ----
  card({ id: "metal", term: T("kim loại", "metal"), match: ["metal", "kim loại"],
    what: T("Kim loại là một nhóm nguyên tố như sắt, đồng, vàng, nhôm. Trong Bảng tuần hoàn, kim loại nằm ở bên trái và ở giữa.",
      "Metals are a group of elements such as iron, copper, gold and aluminium. In the Periodic Table they are on the left and in the middle."),
    use: T("Kim loại là vật liệu rất hữu ích: làm dây điện, nồi, xu, cầu. Bài 5.1 liệt kê các tính chất giúp nhận ra kim loại.",
      "Metals are very useful materials: wires, pans, coins, bridges. Lesson 5.1 lists the properties that help you recognise a metal."),
    links: [L(5, "5.1", 0), X(5, "5.1")] });
  card({ id: "non-metal", term: T("phi kim", "non-metal"), match: ["non-metal", "phi kim"],
    what: T("Phi kim là các nguyên tố không phải kim loại, ví dụ oxygen, nitrogen, carbon, lưu huỳnh. Trong Bảng tuần hoàn chúng nằm ở góc trên bên phải.",
      "Non-metals are the elements that are not metals, for example oxygen, nitrogen, carbon and sulfur. They are in the top right of the Periodic Table."),
    use: T("Phi kim có tính chất gần như ngược với kim loại, nên ta dùng tính chất để phân biệt hai nhóm.",
      "Non-metals have properties that are mostly the opposite of metals, so properties help you tell the two groups apart."),
    links: [L(5, "5.1", 8), L(5, "5.2", 0)] });
  card({ id: "physical-property", term: T("tính chất vật lí", "physical property"),
    match: ["physical property", "physical properties", "tính chất vật lí", "tính chất vật lý"],
    what: T("Tính chất vật lí cho biết một chất trông thế nào và ứng xử ra sao mà không biến nó thành chất mới: màu sắc, thể, độ cứng…",
      "A physical property tells you what a substance is like without turning it into a new substance: its colour, its state, how hard it is…"),
    use: T("Nhờ tính chất vật lí ta chọn đúng vật liệu cho mỗi việc và phân loại các chất.",
      "Physical properties help you choose the right material for a job and sort substances into groups."),
    links: [L(8, "8.1", 0), L(5, "5.2", 0)] });
  card({ id: "property", term: T("tính chất", "property"), match: ["property", "properties", "tính chất"],
    what: T("Tính chất là một đặc điểm của chất hay vật liệu, ví dụ cứng hay mềm, nặng hay nhẹ, có dẫn nhiệt không.",
      "A property is a feature of a substance or material, for example hard or soft, heavy or light, whether it conducts heat."),
    use: T("So sánh tính chất giúp ta nhận ra và phân loại các chất.", "Comparing properties lets you identify and sort substances."),
    links: [L(5, "5.2", 1), L(8, "8.1", 0)] });
  card({ id: "conduct-electricity", term: T("dẫn điện", "conduct electricity"),
    match: ["conduct electricity", "conducts electricity", "conductor", "dẫn điện", "chất dẫn điện"],
    what: T("Một vật dẫn điện khi dòng điện chạy qua được nó. Vật không dẫn điện gọi là vật cách điện.",
      "A material conducts electricity when an electric current can flow through it. A material that does not is an insulator."),
    use: T("Dây điện cần lõi dẫn điện tốt, bọc ngoài bằng chất cách điện để không bị giật.",
      "Wires need a core that conducts well, covered by an insulator so you do not get a shock."),
    eg: T("Thử bằng một mạch điện có pin, bóng đèn và hai kẹp cá sấu: đèn sáng là vật dẫn điện.",
      "Test it in a circuit with a cell, a lamp and two crocodile clips: if the lamp lights, the material conducts."),
    links: [L(5, "5.1", 6), L(5, "5.2", 4)] });
  card({ id: "ductile", term: T("dễ kéo sợi", "ductile"), match: ["ductile", "dễ kéo sợi", "kéo sợi"],
    what: T("Một chất dễ kéo sợi khi có thể kéo nó dài ra thành sợi mảnh mà không bị đứt.",
      "A ductile material can be pulled out into a long, thin wire without breaking."),
    use: T("Tính chất này cần cho vật liệu làm dây điện và dây cáp.", "This property matters for materials used to make wires and cables."),
    eg: T("Giống như vuốt một cục đất nặn thành sợi dài.", "Like rolling and stretching a lump of modelling clay into a long string."),
    links: [L(5, "5.1", 2)] });
  card({ id: "melting-point", term: T("nhiệt độ nóng chảy", "melting point"), match: ["melting point", "nhiệt độ nóng chảy"],
    what: T("Nhiệt độ nóng chảy là nhiệt độ mà tại đó một chất rắn chuyển thành chất lỏng.",
      "The melting point is the temperature at which a solid turns into a liquid."),
    use: T("Mỗi chất tinh khiết có nhiệt độ nóng chảy riêng, nên nó giúp nhận ra chất và chọn vật liệu chịu nóng.",
      "Each pure substance has its own melting point, so it helps you identify a substance and choose materials that can take heat."),
    eg: T("Nước đá nóng chảy ở 0 °C.", "Ice melts at 0 °C."),
    links: [L(2, "2.2", 0), L(5, "5.1", 3)] });
  card({ id: "boiling-point", term: T("nhiệt độ sôi", "boiling point"), match: ["boiling point", "nhiệt độ sôi"],
    what: T("Nhiệt độ sôi là nhiệt độ mà tại đó chất lỏng sôi, chuyển rất nhanh thành chất khí.",
      "The boiling point is the temperature at which a liquid boils and turns quickly into a gas."),
    use: T("Nếu nhiệt độ sôi thấp hơn nhiệt độ phòng, chất đó là chất khí ở nhiệt độ phòng.",
      "If a substance's boiling point is below room temperature, it is a gas at room temperature."),
    eg: T("Nước sôi ở 100 °C.", "Water boils at 100 °C."),
    links: [L(2, "2.2", 2), L(5, "5.1", 3)] });
  card({ id: "gas", term: T("chất khí", "gas"), match: ["gas", "chất khí"],
    what: T("Chất khí là một thể của chất: các hạt ở rất xa nhau và chuyển động nhanh theo mọi hướng.",
      "A gas is a state of matter: its particles are far apart and move quickly in all directions."),
    use: T("Chất khí không có hình dạng hay thể tích riêng: nó lan ra đầy bình chứa và dễ bị nén.",
      "A gas has no fixed shape or volume: it spreads out to fill its container and is easy to squash."),
    eg: T("Không khí và hơi nước là chất khí.", "Air and steam are gases."),
    links: [L(2, "2.1", 3), L(2, "2.1", 7)] });
  card({ id: "solid", term: T("chất rắn", "solid"), match: ["solid", "chất rắn"],
    what: T("Chất rắn là một thể của chất: các hạt xếp sát nhau theo trật tự cố định và chỉ dao động tại chỗ.",
      "A solid is a state of matter: its particles are packed tightly in a fixed pattern and only vibrate in place."),
    use: T("Vì thế chất rắn giữ nguyên hình dạng và thể tích, không rót được và không nén được.",
      "That is why a solid keeps its shape and volume, cannot be poured and cannot be squashed."),
    eg: T("Đá, sắt, muối ăn, nước đá.", "Rock, iron, table salt, ice."),
    links: [L(2, "2.1", 1), L(2, "2.1", 6)] });

  // ---- Particles, atoms, elements, compounds, mixtures (unit 2.1, 2.5–2.7) ----
  card({ id: "particle", term: T("hạt", "particle"), match: ["particle", "các hạt"],
    what: T("Mọi vật chất đều được tạo nên từ những hạt cực nhỏ, nhỏ đến mức không nhìn thấy được.",
      "All matter is made of tiny particles, far too small to see."),
    use: T("Cách các hạt sắp xếp và chuyển động giải thích vì sao chất rắn, lỏng, khí khác nhau.",
      "How the particles are arranged and how they move explains why solids, liquids and gases behave differently."),
    links: [L(2, "2.1", 5), L(2, "2.1", 7)] });
  card({ id: "particle-model", term: T("mô hình hạt", "particle model"), match: ["particle model", "mô hình hạt"],
    what: T("Mô hình hạt là hình vẽ dùng các hình tròn để biểu diễn nguyên tử. Hình tròn khác màu là nguyên tử khác loại; hình tròn chạm nhau là nguyên tử liên kết với nhau.",
      "A particle model is a drawing that uses circles for atoms. Different colours are different kinds of atom; touching circles are atoms joined together."),
    use: T("Nhờ nó ta 'thấy' được bên trong một chất: mấy loại hạt, và mỗi hạt gồm những nguyên tử nào.",
      "It lets you 'see' inside a substance: how many kinds of particle there are, and which atoms each particle is made of."),
    links: [L(2, "2.6", 6), L(2, "2.7", 8)] });
  card({ id: "atom", term: T("nguyên tử", "atom"), match: ["atom", "nguyên tử"],
    what: T("Nguyên tử là hạt cực nhỏ tạo nên mọi chất. Mỗi nguyên tố có một loại nguyên tử riêng.",
      "An atom is the tiny particle that every substance is made of. Each element has its own kind of atom."),
    use: T("Các nguyên tử kết hợp với nhau theo nhiều cách để tạo ra mọi chất quanh ta.",
      "Atoms join together in different ways to make all the substances around us."),
    eg: T("Có 94 loại nguyên tử có trong tự nhiên, ví dụ carbon, oxygen, sắt, vàng.",
      "94 kinds of atom occur naturally, for example carbon, oxygen, iron and gold."),
    links: [L(2, "2.5", 0), L(2, "2.5", 2)] });
  card({ id: "rutherford-model", term: T("mô hình nguyên tử Rutherford", "Rutherford model"),
    match: ["rutherford model", "mô hình nguyên tử rutherford"],
    what: T("Năm 1911 nhà khoa học Ernest Rutherford đề xuất một mô hình nguyên tử: ở chính giữa có một phần rất nhỏ, rất nặng; các hạt nhỏ hơn chuyển động xung quanh nó.",
      "In 1911 the scientist Ernest Rutherford suggested a model of the atom: a very small, heavy part right at the centre, with smaller particles moving around it."),
    use: T("Mô hình cho thấy phần lớn nguyên tử là khoảng trống.", "The model shows that most of an atom is empty space."),
    links: [X(2, "2.5")] });
  card({ id: "proton", term: T("proton", "proton"), match: ["proton"],
    what: T("Proton là một trong ba loại hạt nhỏ hơn tạo nên nguyên tử. Proton nằm ở phần giữa của nguyên tử.",
      "A proton is one of the three smaller particles that make up an atom. Protons are in the centre of the atom."),
    use: T("Số proton quyết định nguyên tử đó thuộc nguyên tố nào.", "The number of protons decides which element an atom belongs to."),
    links: [X(2, "2.5")] });
  card({ id: "neutron", term: T("neutron", "neutron"), match: ["neutron", "nơtron"],
    what: T("Neutron là một trong ba loại hạt nhỏ hơn tạo nên nguyên tử. Neutron ở phần giữa của nguyên tử, cùng với proton.",
      "A neutron is one of the three smaller particles that make up an atom. Neutrons are in the centre of the atom, together with the protons."),
    use: T("Neutron làm nguyên tử nặng thêm; nặng gần bằng proton.", "Neutrons add mass to the atom; a neutron is about as heavy as a proton."),
    links: [X(2, "2.5")] });
  card({ id: "electron", term: T("electron", "electron"), match: ["electron"],
    what: T("Electron là hạt nhỏ nhất trong ba loại hạt của nguyên tử; nó chuyển động xung quanh phần giữa của nguyên tử.",
      "An electron is the smallest of the three particles in an atom; it moves around the centre of the atom."),
    use: T("Khi các electron chạy trong dây kim loại, ta có dòng điện.", "When electrons flow through a metal wire, that is an electric current."),
    links: [X(2, "2.5"), L(9, "9.1", 3)] });
  card({ id: "element", term: T("nguyên tố", "element"), match: ["element", "nguyên tố"],
    what: T("Nguyên tố là chất chỉ gồm một loại nguyên tử.", "An element is a substance made of only one kind of atom."),
    use: T("Mọi chất đều được tạo nên từ các nguyên tố; chúng được xếp trong Bảng tuần hoàn.",
      "Every substance is built from elements; they are arranged in the Periodic Table."),
    eg: T("Carbon, vàng, oxygen, sắt. Trong mô hình hạt: mọi hình tròn cùng một màu.",
      "Carbon, gold, oxygen, iron. In a particle model: all the circles are the same colour."),
    links: [L(2, "2.5", 3), L(2, "2.5", 4)] });
  card({ id: "compound", term: T("hợp chất", "compound"), match: ["compound", "hợp chất"],
    what: T("Hợp chất là chất có các nguyên tử khác loại liên kết chặt với nhau.",
      "A compound is a substance in which different kinds of atom are joined tightly together."),
    use: T("Hợp chất có tính chất mới, rất khác các nguyên tố tạo nên nó.",
      "A compound has new properties, very different from the elements it is made from."),
    eg: T("Nước, muối ăn (sodium chloride), carbon dioxide.", "Water, table salt (sodium chloride), carbon dioxide."),
    links: [L(2, "2.6", 0), L(2, "2.6", 6)] });
  card({ id: "mixture", term: T("hỗn hợp", "mixture"), match: ["mixture", "hỗn hợp"],
    what: T("Hỗn hợp gồm hai hay nhiều chất trộn lẫn nhưng không liên kết với nhau.",
      "A mixture is two or more substances mixed together but not joined to each other."),
    use: T("Mỗi chất trong hỗn hợp giữ tính chất riêng, nên có thể tách chúng ra (nam châm, lọc, làm bay hơi…).",
      "Each substance in a mixture keeps its own properties, so they can be separated (magnet, filtering, evaporating…)."),
    eg: T("Không khí, nước biển, bột sắt trộn với bột lưu huỳnh.", "Air, sea water, iron filings mixed with sulfur powder."),
    links: [L(2, "2.7", 3), L(5, "5.4", 0)] });

  // ---- Acids, alkalis, indicators, pH (unit 5.5–5.6, 8.2) ----
  card({ id: "acid", term: T("acid", "acid"), match: ["acid", "acidic"],
    what: T("Acid là chất có vị chua. Acid mạnh có tính ăn mòn và có thể gây bỏng.",
      "An acid is a substance that tastes sour. Strong acids are corrosive and can burn your skin."),
    use: T("Acid và kiềm là hai loại chất 'ngược nhau'. Chất chỉ thị cho biết một chất có phải acid không — không bao giờ nếm thử!",
      "Acids and alkalis are chemical opposites. An indicator tells you whether something is an acid — never taste it!"),
    eg: T("Nước chanh, giấm, me có acid; quỳ xanh hoá đỏ trong acid.", "Lemon juice, vinegar and tamarind contain acids; blue litmus turns red in an acid."),
    links: [L(5, "5.5", 0), L(5, "5.5", 5)] });
  card({ id: "alkali", term: T("kiềm", "alkali"), match: ["alkali", "alkaline", "kiềm"],
    what: T("Kiềm là chất 'ngược' với acid. Dung dịch kiềm sờ vào thấy trơn như xà phòng; kiềm mạnh cũng ăn mòn.",
      "An alkali is the chemical opposite of an acid. Alkaline solutions feel soapy; strong alkalis are corrosive too."),
    use: T("Kiềm có trong nhiều chất tẩy rửa và dùng để làm giảm tác hại của acid.",
      "Alkalis are in many cleaning products and are used to cancel out acids."),
    eg: T("Xà phòng, kem đánh răng, vôi tôi, nước tẩy bồn cầu.", "Soap, toothpaste, slaked lime, oven cleaner."),
    links: [L(5, "5.5", 3), L(5, "5.5", 5)] });
  card({ id: "neutral", term: T("trung tính", "neutral"), match: ["neutral", "trung tính"],
    what: T("Một chất trung tính khi nó không phải acid cũng không phải kiềm.", "A substance is neutral when it is neither acidic nor alkaline."),
    use: T("Chất chỉ thị cho màu riêng với chất trung tính, nên ta tách được nó khỏi acid và kiềm.",
      "Indicators show a separate colour for neutral substances, so you can tell them from acids and alkalis."),
    eg: T("Nước tinh khiết là trung tính; quỳ có màu tím trong chất trung tính.", "Pure water is neutral; litmus is purple in a neutral substance."),
    links: [L(5, "5.6", 2), X(5, "5.6")] });
  card({ id: "ph-probe", term: T("máy đo pH", "pH probe"), match: ["pH probe", "máy đo pH", "pH meter"],
    what: T("Máy đo pH có một đầu dò nhúng vào chất lỏng và hiện ra con số pH.",
      "A pH probe (pH meter) has a tip you dip into a liquid; it shows the pH as a number."),
    use: T("pH là con số từ 0 đến 14 cho biết một chất acid hay kiềm và mạnh đến mức nào. Máy đo chính xác hơn so màu chất chỉ thị.",
      "pH is a number from 0 to 14 that shows how acidic or alkaline a substance is. A probe is more exact than matching an indicator colour."),
    links: [X(5, "5.6"), L(5, "5.6", 7)] });
  card({ id: "indicator", term: T("chất chỉ thị", "indicator"), match: ["indicator", "chất chỉ thị", "chỉ thị"],
    what: T("Chất chỉ thị là chất đổi màu tuỳ theo môi trường acid, trung tính hay kiềm.",
      "An indicator is a substance that changes colour depending on whether it is in an acid, a neutral substance or an alkali."),
    use: T("Nước, acid và kiềm trông giống hệt nhau; vài giọt chất chỉ thị giúp phân biệt chúng an toàn.",
      "Water, acids and alkalis can look exactly the same; a few drops of indicator tell them apart safely."),
    eg: T("Nước bắp cải tím, giấy quỳ.", "Red cabbage juice, litmus."),
    links: [L(5, "5.6", 0), L(5, "5.6", 1)] });
  card({ id: "universal-indicator", term: T("chất chỉ thị vạn năng", "universal indicator"),
    match: ["universal indicator", "chất chỉ thị vạn năng"],
    what: T("Chất chỉ thị vạn năng là hỗn hợp nhiều chất chỉ thị. Nó có cả một dải màu như cầu vồng, mỗi màu ứng với một khoảng pH.",
      "Universal indicator is a mixture of several indicators. It has a whole rainbow of colours, each colour for a different pH."),
    use: T("Nó cho biết không chỉ acid hay kiềm mà còn mạnh hay yếu.", "It tells you not just acid or alkali, but also how strong or weak."),
    eg: T("Nhỏ vài giọt, rồi so màu với bảng màu pH để đọc số pH (bảng màu ở bài 8.2).",
      "Add a few drops, then compare the colour with a pH colour chart to read the pH (see the chart in lesson 8.2)."),
    links: [L(5, "5.6", 6), X(8, "8.2")] });
  card({ id: "litmus", term: T("quỳ", "litmus"), match: ["blue litmus", "litmus", "quỳ xanh", "quỳ"],
    what: T("Quỳ là một chất chỉ thị rất thông dụng, thường ở dạng giấy.", "Litmus is a very common indicator, often used as paper."),
    use: T("Nó chỉ cho biết acid hay không, chứ không cho biết mạnh hay yếu.", "It only tells you acid or not, not how strong."),
    eg: T("Quỳ xanh hoá đỏ trong acid; trong chất trung tính và kiềm nó vẫn xanh.", "Blue litmus turns red in an acid; it stays blue in neutral substances and alkalis."),
    links: [L(5, "5.6", 2), X(5, "5.6")] });
  card({ id: "methyl-orange", term: T("methyl orange", "methyl orange"), match: ["methyl orange"],
    what: T("Methyl orange là một chất chỉ thị dùng trong phòng thí nghiệm.", "Methyl orange is an indicator used in the laboratory."),
    use: T("Nó tách acid khỏi các chất khác, nhưng không phân biệt được trung tính với kiềm.",
      "It picks out acids, but cannot tell neutral substances from alkalis."),
    eg: T("Đỏ trong acid; vàng trong chất trung tính và kiềm.", "Red in acids; yellow in neutral substances and alkalis."),
    links: [X(5, "5.6")] });
  card({ id: "thymolphthalein", term: T("thymolphthalein", "thymolphthalein"), match: ["thymolphthalein"],
    what: T("Thymolphthalein là một chất chỉ thị dùng trong phòng thí nghiệm.", "Thymolphthalein is an indicator used in the laboratory."),
    use: T("Nó tách kiềm khỏi các chất khác, nhưng không phân biệt được acid với trung tính.",
      "It picks out alkalis, but cannot tell acids from neutral substances."),
    eg: T("Không màu trong acid và chất trung tính; xanh lam trong kiềm.", "Colourless in acids and neutral substances; blue in alkalis."),
    links: [X(5, "5.6")] });
  card({ id: "hydrochloric-acid", term: T("hydrochloric acid", "hydrochloric acid"), match: ["hydrochloric acid"],
    what: T("Hydrochloric acid là một acid mạnh, tạo từ khí hydrogen chloride hoà tan trong nước.",
      "Hydrochloric acid is a strong acid: hydrogen chloride gas dissolved in water."),
    use: T("Ở lớp học người ta dùng nó ở dạng loãng để cho phản ứng với kim loại và với kiềm.",
      "In school it is used dilute, to react with metals and with alkalis."),
    eg: T("Dạ dày của em tiết ra hydrochloric acid loãng để giúp tiêu hoá thức ăn.", "Your stomach makes dilute hydrochloric acid to help digest food."),
    links: [X(5, "5.6"), L(8, "8.1", 9)] });
  card({ id: "sodium-hydroxide", term: T("sodium hydroxide", "sodium hydroxide"), match: ["sodium hydroxide"],
    what: T("Sodium hydroxide là một hoá chất mạnh, tạo từ sodium, oxygen và hydrogen.",
      "Sodium hydroxide is a strong chemical made of sodium, oxygen and hydrogen."),
    use: T("Nó có trong nước thông cống và dùng để làm xà phòng. Nó ăn mòn da, nên phải đeo kính bảo hộ.",
      "It is in drain cleaners and is used to make soap. It is corrosive, so wear safety glasses."),
    links: [L(5, "5.5", 3)] });
  card({ id: "dilute", term: T("loãng", "dilute"), match: ["dilute", "loãng"],
    what: T("Một dung dịch loãng có rất nhiều nước, nên chất hoà tan trong đó yếu đi.",
      "A dilute solution has a lot of water in it, so the dissolved chemical is weaker."),
    use: T("Pha loãng acid hay kiềm làm chúng bớt nguy hiểm, nhưng vẫn có hại — vẫn phải cẩn thận.",
      "Diluting an acid or alkali makes it less dangerous, but it is still harmful — take care."),
    links: [L(5, "5.5", 2)] });
  card({ id: "solution", term: T("dung dịch", "solution"), match: ["solution", "dung dịch"],
    what: T("Dung dịch là chất lỏng có một chất khác hoà tan đều trong đó.", "A solution is a liquid with another substance dissolved evenly in it."),
    use: T("Hầu hết acid và kiềm dùng ở phòng thí nghiệm là dung dịch trong nước.", "Most acids and alkalis used in the laboratory are solutions in water."),
    eg: T("Nước muối, nước đường.", "Salt water, sugar water."),
    links: [X(5, "5.4"), L(5, "5.4", 1)] });

  // ---- Chemical reactions (unit 8.1, 8.4) ----
  card({ id: "chemical-reaction", term: T("phản ứng hoá học", "chemical reaction"),
    match: ["chemical reaction", "reaction", "react", "reacting", "reacted", "phản ứng hoá học", "phản ứng hóa học", "phản ứng"],
    what: T("Phản ứng hoá học là sự biến đổi tạo ra chất mới. Chất mới có tính chất khác hẳn chất ban đầu.",
      "A chemical reaction is a change that makes new substances. The new substances have different properties from the starting ones."),
    use: T("Khác với nóng chảy hay sôi (không tạo chất mới). Dấu hiệu có thể là: bọt khí, đổi màu, toả nhiệt.",
      "It is different from melting or boiling (no new substance). Clues include bubbles of gas, a colour change, heat given out."),
    eg: T("Đốt cháy, đinh sắt bị gỉ, nướng bánh mì.", "Burning, an iron nail rusting, toasting bread."),
    links: [L(8, "8.1", 3), L(8, "8.4", 0)] });
  card({ id: "reactant", term: T("chất phản ứng", "reactant"), match: ["reactant", "chất phản ứng"],
    what: T("Chất phản ứng là chất có từ đầu, bị biến đổi trong phản ứng hoá học.", "A reactant is a starting substance that gets changed in a chemical reaction."),
    use: T("Trong phương trình chữ, chất phản ứng viết ở bên trái mũi tên.", "In a word equation the reactants go on the left of the arrow."),
    eg: T("Đốt magnesium: magnesium và oxygen là chất phản ứng.", "Burning magnesium: magnesium and oxygen are the reactants."),
    links: [L(8, "8.1", 3)] });
  card({ id: "product", term: T("sản phẩm", "product"), match: ["product", "sản phẩm", "chất tạo thành"],
    what: T("Sản phẩm là chất mới được tạo ra trong phản ứng hoá học.", "A product is a new substance made in a chemical reaction."),
    use: T("Trong phương trình chữ, sản phẩm viết ở bên phải mũi tên.", "In a word equation the products go on the right of the arrow."),
    eg: T("Đốt magnesium tạo ra sản phẩm là magnesium oxide (bột trắng).", "Burning magnesium makes the product magnesium oxide (a white powder)."),
    links: [L(8, "8.1", 3), L(8, "8.1", 6)] });
  card({ id: "word-equation", term: T("phương trình chữ", "word equation"), match: ["word equation", "phương trình chữ"],
    what: T("Phương trình chữ viết một phản ứng bằng tên các chất: chất phản ứng → sản phẩm.",
      "A word equation writes a reaction using the names of the substances: reactants → products."),
    use: T("Nó cho biết nhanh chất nào phản ứng và chất nào được tạo thành. Các chất ở cùng một bên nối bằng dấu +.",
      "It shows quickly what reacts and what is made. Substances on the same side are joined with +."),
    eg: T("carbon + oxygen → carbon dioxide", "carbon + oxygen → carbon dioxide"),
    links: [L(8, "8.1", 3), X(8, "8.1")] });
  card({ id: "dissolve", term: T("hoà tan", "dissolve"), match: ["dissolve", "hoà tan", "hòa tan"],
    what: T("Một chất rắn hoà tan khi nó tách thành những hạt quá nhỏ để nhìn thấy và trộn đều vào chất lỏng.",
      "A solid dissolves when it breaks up into particles too small to see and spreads evenly through a liquid."),
    use: T("Nhờ đó có thể tách hỗn hợp: chất hoà tan đi qua giấy lọc cùng nước.", "This helps separate mixtures: a dissolved solid passes through filter paper with the water."),
    eg: T("Muối hay đường cho vào nước.", "Salt or sugar stirred into water."),
    links: [X(5, "5.4"), L(5, "5.4", 7)] });
  card({ id: "hydrogen", term: T("hydrogen", "hydrogen"), match: ["hydrogen"],
    what: T("Hydrogen là chất khí nhẹ nhất, không màu, không mùi và cháy được.", "Hydrogen is the lightest gas; it has no colour or smell, and it burns."),
    use: T("Nhiều kim loại phản ứng với acid giải phóng khí hydrogen (sủi bọt). Bài 8.1 có cách thử khí này.",
      "Many metals react with acids and give off hydrogen (fizzing). Lesson 8.1 shows how to test for it."),
    links: [L(8, "8.1", 9), L(8, "8.1", 10)] });
  card({ id: "carbon-dioxide", term: T("carbon dioxide", "carbon dioxide"), match: ["carbon dioxide", "CO₂"],
    what: T("Carbon dioxide là chất khí không màu, mỗi hạt gồm một nguyên tử carbon và hai nguyên tử oxygen.",
      "Carbon dioxide is a colourless gas; each particle has one carbon atom and two oxygen atoms."),
    use: T("Nó sinh ra khi đốt nhiên liệu và khi ta thở ra; cây dùng nó để làm thức ăn. Bài 8.4 có cách thử khí này.",
      "It is made when fuels burn and when we breathe out; plants use it to make food. Lesson 8.4 shows how to test for it."),
    links: [L(8, "8.4", 2), L(2, "2.6", 5)] });
  card({ id: "copper-carbonate", term: T("copper carbonate", "copper carbonate"), match: ["copper carbonate"],
    what: T("Copper carbonate là hợp chất của đồng, carbon và oxygen; nó là chất rắn màu xanh lục.",
      "Copper carbonate is a compound of copper, carbon and oxygen; it is a green solid."),
    use: T("Tên có đuôi 'carbonate' cho biết hợp chất có carbon và oxygen. Lớp gỉ xanh trên tượng đồng cũng có chất này.",
      "The ending 'carbonate' tells you the compound contains carbon and oxygen. The green coating on old copper statues contains it too."),
    links: [X(8, "8.1"), L(2, "2.6", 4)] });
  card({ id: "thermal-decomposition", term: T("nhiệt phân", "thermal decomposition"), match: ["thermal decomposition", "nhiệt phân"],
    what: T("Nhiệt phân là phản ứng trong đó đun nóng làm một chất bị phân huỷ thành các chất mới.",
      "Thermal decomposition is a reaction in which heating breaks one substance down into new substances."),
    use: T("Đây là kiểu phản ứng chỉ có một chất phản ứng nhưng có nhiều sản phẩm.", "It is a kind of reaction with only one reactant but more than one product."),
    links: [X(8, "8.1"), L(8, "8.1", 4)] });

  // ---- The Earth (unit 6.3) ----
  card({ id: "earth-structure", term: T("cấu tạo Trái Đất", "structure of the Earth"),
    match: ["structure of the earth", "earth's structure", "cấu tạo trái đất"],
    what: T("Trái Đất gồm các lớp lồng vào nhau như một quả trứng: vỏ, lớp phủ (manti) và lõi.",
      "The Earth is made of layers, one inside another like an egg: the crust, the mantle and the core."),
    use: T("Không ai đào được tới tâm Trái Đất, nên các nhà khoa học dùng bằng chứng và mô hình để hình dung bên trong.",
      "Nobody can dig to the centre of the Earth, so scientists use evidence and models to picture the inside."),
    links: [L(6, "6.3", 0), L(6, "6.3", 1)] });
  card({ id: "crust", term: T("vỏ Trái Đất", "crust"), match: ["crust", "vỏ trái đất"],
    what: T("Vỏ là lớp ngoài cùng của Trái Đất, bằng đá rắn. Ta sống trên lớp này.", "The crust is the outer layer of the Earth, made of solid rock. We live on it."),
    use: T("Vỏ rất mỏng so với cả Trái Đất (khoảng 5–70 km) và bị chia thành các mảng kiến tạo.",
      "It is very thin compared with the whole Earth (about 5–70 km) and is broken into tectonic plates."),
    links: [L(6, "6.3", 1), X(6, "6.3")] });
  card({ id: "mantle", term: T("lớp phủ (manti)", "mantle"), match: ["mantle", "lớp phủ", "manti"],
    what: T("Lớp phủ (manti) nằm dưới lớp vỏ; đó là đá rất nóng, có thể chảy rất chậm.",
      "The mantle is the layer under the crust: very hot rock that can flow very slowly."),
    use: T("Sự chuyển động trong lớp phủ làm các mảng kiến tạo trên vỏ di chuyển.", "Movement in the mantle makes the tectonic plates of the crust move."),
    links: [L(6, "6.3", 2), X(6, "6.3")] });
  card({ id: "core", term: T("lõi Trái Đất", "core"), match: ["core", "lõi trái đất"],
    what: T("Lõi là phần ở chính giữa Trái Đất, làm bằng sắt và nickel.", "The core is the centre of the Earth, made of iron and nickel."),
    use: T("Lõi ngoài là kim loại nóng chảy, lõi trong là kim loại rắn; đây là phần nóng nhất của Trái Đất.",
      "The outer core is molten metal and the inner core is solid metal; it is the hottest part of the Earth."),
    links: [L(6, "6.3", 3)] });

  // ---- The water cycle (unit 2.4) ----
  card({ id: "water-cycle", term: T("vòng tuần hoàn của nước", "water cycle"), match: ["water cycle", "vòng tuần hoàn của nước"],
    what: T("Vòng tuần hoàn của nước là hành trình không bao giờ dừng của nước: từ biển, sông, hồ lên không khí, thành mây, rơi xuống đất rồi lại chảy ra biển.",
      "The water cycle is the never-ending journey of water: from seas, rivers and lakes into the air, into clouds, down onto the land and back to the sea."),
    use: T("Trên đường đi nước đổi thể (lỏng ↔ khí ↔ rắn). Năng lượng Mặt Trời làm cả vòng quay.",
      "On the way water changes state (liquid ↔ gas ↔ solid). Energy from the Sun drives the whole cycle."),
    links: [L(2, "2.4", 1), L(2, "2.4", 9)] });
  card({ id: "water-vapour", term: T("hơi nước", "water vapour"), match: ["water vapour", "water vapor", "hơi nước"],
    what: T("Hơi nước là nước ở thể khí. Nó không màu và không nhìn thấy được.", "Water vapour is water as a gas. It is colourless and invisible."),
    use: T("Không khí luôn chứa một ít hơi nước; gặp lạnh, nó lại thành những giọt nước nhỏ.",
      "Air always contains some water vapour; when it gets cold it turns back into tiny drops of water."),
    eg: T("'Khói trắng' ở vòi ấm đun nước không phải hơi nước mà là những giọt nước nhỏ.",
      "The 'white smoke' at a kettle spout is not water vapour but tiny water droplets."),
    links: [L(2, "2.2", 1), X(2, "2.2")] });
})();
