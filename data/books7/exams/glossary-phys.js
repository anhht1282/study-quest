// 🔑 Key-term cards for Science 7 exam papers: physics, Earth and space, and scientific enquiry words.
// Tap a word in a question → what it is · what it is for · an example → the lesson idea that teaches it.
// Rule (tests/exam.test.js): a card never contains the typed answer of a part where its word appears.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const T = function (o) { o.book = "s7"; window.GAME_TERMS.push(o); };
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const C = function (vi, en) { return { vi: vi, en: en }; };

  // ---------- 🖼️ small drawings of our own (plain SVG, currentColor; labels never name a typed answer) ----------
  const S = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" + body + "</svg>";
  };
  const tx = function (x, y, s, anchor, extra) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='12' text-anchor='" + (anchor || "middle") + "'" + (extra || "") + ">" + s + "</text>";
  };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const ar = function (x1, y1, x2, y2) {   // arrow from (x1,y1) to (x2,y2)
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = function (d) { return r1(x2 - 7 * Math.cos(a + d)) + " " + r1(y2 - 7 * Math.sin(a + d)); };
    return "<path d='M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "M" + p(0.45) + "L" + x2 + " " + y2 + "L" + p(-0.45) + "'/>";
  };
  const lampSym = function (x, y) {        // circle with a cross
    const d = 8.5;
    return "<circle cx='" + x + "' cy='" + y + "' r='12'/><path d='M" + (x - d) + " " + (y - d) + "L" + (x + d) + " " + (y + d) + "M" + (x + d) + " " + (y - d) + "L" + (x - d) + " " + (y + d) + "'/>";
  };
  const SHADE = " fill='currentColor' fill-opacity='.25'";

  const SVG_ASTEROID = S(170,
    "<circle cx='0' cy='72' r='30'" + SHADE + "/>" +
    "<path d='M87.5 10A160 160 0 0 1 87.5 134M233.5 10A300 300 0 0 1 233.5 134' stroke-dasharray='4 3'/>" +
    "<circle cx='100' cy='72' r='5' fill='currentColor' fill-opacity='.5'/><circle cx='240' cy='72' r='13'" + SHADE + "/>" +
    [[195, -.30], [205, -.18], [215, -.05], [200, .08], [225, .20], [210, .30], [240, -.26], [250, -.10], [235, .02],
      [245, .14], [260, .26], [228, -.36], [192, .22], [258, -.02], [218, .38], [205, -.40], [238, .34]].map(function (q) {
      return "<circle cx='" + r1(-60 + q[0] * Math.cos(q[1] * 0.65)) + "' cy='" + r1(72 + q[0] * Math.sin(q[1] * 0.65)) + "' r='2' fill='currentColor' stroke='none'/>";
    }).join("") +
    tx(8, 158, "Mặt Trời", "start") + tx(92, 158, "Sao Hỏa") + tx(166, 158, "tiểu hành tinh") + tx(240, 158, "Sao Mộc"));

  const SVG_MOON = S(162,
    tx(4, 30, "ánh sáng Mặt Trời", "start") + ar(12, 50, 62, 50) + ar(12, 80, 62, 80) + ar(12, 110, 62, 110) +
    "<circle cx='190' cy='80' r='60' stroke-dasharray='5 4'/><circle cx='190' cy='80' r='22' fill='currentColor' fill-opacity='.12'/>" +
    "<circle cx='232.4' cy='37.6' r='9'/><path d='M232.4 28.6A9 9 0 0 1 232.4 46.6Z' fill='currentColor' fill-opacity='.6'/>" +
    ar(140, 48, 132, 62) +
    tx(190, 120, "Trái Đất") + tx(246, 26, "Mặt Trăng", "start") + tx(190, 157, "quỹ đạo: 1 vòng ≈ 1 tháng"));

  const wave = function (y) { return "<path d='M60 " + y + "Q85 " + (y - 44) + " 110 " + y + "T160 " + y + "T210 " + y + "T260 " + y + "'/>"; };
  const SVG_FOLD = S(212,
    tx(160, 16, "vỏ Trái Đất bị ép từ hai phía") +
    "<rect x='60' y='30' width='200' height='12'" + SHADE + "/><rect x='60' y='42' width='200' height='12'/><rect x='60' y='54' width='200' height='12'" + SHADE + "/>" +
    ar(14, 48, 52, 48) + ar(306, 48, 268, 48) + ar(160, 74, 160, 100) +
    wave(140) + wave(152) + wave(164) + ar(14, 152, 52, 152) + ar(306, 152, 268, 152) +
    tx(160, 204, "các lớp đá nhăn lại, gồ lên thành núi"));

  const SVG_ENERGY = S(152,
    "<path d='M20 125H305M20 125V40H70L250 125'/>" +
    "<circle cx='50' cy='30' r='10'" + SHADE + "/><circle cx='282' cy='115' r='10'" + SHADE + "/>" + ar(262, 96, 304, 96) +
    tx(45, 70, "100 J") + tx(80, 26, "trên cao: năng lượng được dự trữ", "start") +
    tx(160, 146, "lăn xuống: năng lượng được chuyển đi"));

  const rays = function (cx, cy, r0, r1x) {
    return [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      const a = i * Math.PI / 4;
      return "M" + r1(cx + r0 * Math.cos(a)) + " " + r1(cy + r0 * Math.sin(a)) + "L" + r1(cx + r1x * Math.cos(a)) + " " + r1(cy + r1x * Math.sin(a));
    }).join("");
  };
  const SVG_TRANSFER = S(122,
    "<circle cx='45' cy='52' r='20'" + SHADE + "/><path d='" + rays(45, 52, 24, 31) + "'/>" +
    "<circle cx='275' cy='52' r='22' fill='currentColor' fill-opacity='.1'/><path d='M262 44q8 -8 14 0t10 10M266 62q6 4 12 -2' />" +
    ar(84, 52, 246, 52) + tx(165, 42, "ánh sáng (light)") +
    tx(45, 96, "Mặt Trời") + tx(275, 96, "Trái Đất") + tx(160, 116, "năng lượng đi từ vật này sang vật khác"));

  const SVG_LAMP = S(122,
    "<circle cx='90' cy='46' r='26'/><path d='M78 69L80 82H100L102 69M80 86H100M81 90H99M84 94H96'/>" +
    "<path d='M82 62V50L86 42L90 50L94 42L98 50V62' stroke-width='1.2'/>" +
    "<path d='M90 8V2M118 18l5 -4M62 18l-5 -4M124 46h7M56 46h-7'/>" +
    "<path d='M180 50H218M242 50H285'/>" + lampSym(230, 50) +
    tx(90, 116, "bóng đèn thật") + tx(230, 116, "kí hiệu trên sơ đồ"));

  const SVG_COMPONENT = S(108,
    "<path d='M10 40H36M44 40H70M36 28V52'/><path d='M44 34V46' stroke-width='3.5'/>" +
    "<path d='M90 40H107L128 28M133 40H150'/><circle cx='109' cy='40' r='2'/><circle cx='131' cy='40' r='2'/>" +
    "<path d='M170 40H188M212 40H230'/>" + lampSym(200, 40) +
    "<path d='M250 30H273V38M310 30H287V38M266 38H294A14 14 0 0 1 266 38Z'" + SHADE + "/>" +
    tx(40, 82, "pin") + tx(120, 82, "công tắc") + tx(200, 82, "bóng đèn") + tx(280, 82, "chuông") +
    tx(40, 100, "cell") + tx(120, 100, "switch") + tx(200, 100, "lamp") + tx(280, 100, "buzzer"));

  const SVG_SERIES = S(148,
    "<path d='M40 30H70M100 30H155M165 30H280V120H222M198 120H122M98 120H40V30'/>" +
    "<path d='M70 30L99 24'/><circle cx='70' cy='30' r='2'/><circle cx='100' cy='30' r='2'/>" +
    "<path d='M155 18V42'/><path d='M165 24V36' stroke-width='3.5'/>" + lampSym(110, 120) + lampSym(210, 120) +
    tx(160, 72, "một vòng duy nhất,") + tx(160, 88, "không có nhánh rẽ"));

  const SVG_HAZARD = S(140,
    "<path d='M160 10L220 70L160 130L100 70Z' stroke-width='6'/>" +
    "<path d='M160 98C141 98 138 80 148 68C150 76 154 78 156 75C150 61 158 50 167 43C165 56 177 63 175 81C174 91 168 98 160 98Z'" + SHADE + "/>" +
    "<path d='M142 103H178'/>" +
    tx(48, 62, "khung hình thoi") + tx(48, 78, "viền đỏ") + tx(272, 62, "hình bên trong") + tx(272, 78, "= loại nguy hiểm"));

  const car = function (x, dash) {
    return "<g" + (dash ? " stroke-dasharray='3 2'" : "") + "><path d='M" + x + " 60V48H" + (x + 8) + "L" + (x + 14) + " 40H" + (x + 28) + "L" + (x + 34) + " 48H" + (x + 42) + "V60Z'/>" +
      "<circle cx='" + (x + 10) + "' cy='62' r='5'/><circle cx='" + (x + 32) + "' cy='62' r='5'/></g>";
  };
  const SVG_SPEED = S(134,
    tx(160, 18, "đi hết 8 m mất 4 s") + car(26, false) + car(256, true) + "<path d='M10 68H310'/>" +
    "<path d='M47 76V92M277 76V92' stroke-dasharray='2 2'/>" + ar(150, 86, 49, 86) + ar(170, 86, 275, 86) +
    tx(160, 106, "8 m") + tx(160, 128, "tốc độ trung bình = 8 m ÷ 4 s = 2 m/s"));

  const person = function (x, y) {
    return "<circle cx='" + x + "' cy='" + y + "' r='8'/><path d='M" + x + " " + (y + 8) + "V" + (y + 36) + "M" + (x - 12) + " " + (y + 20) + "H" + (x + 12) +
      "M" + x + " " + (y + 36) + "L" + (x - 9) + " " + (y + 54) + "M" + x + " " + (y + 36) + "L" + (x + 9) + " " + (y + 54) + "'/>";
  };
  const beaker = function (x, y, lvl) {
    return "<path d='M" + x + " " + y + "V" + (y + 40) + "H" + (x + 30) + "V" + y + "'/><rect x='" + (x + 1) + "' y='" + (y + lvl) + "' width='28' height='" + (39 - lvl) + "'" + SHADE + " stroke='none'/>";
  };
  const SVG_PREDICT = S(166,
    "<path d='M40 8H246V74H70L40 92L56 74H40Z'/>" + person(26, 98) +
    tx(143, 28, "Em dự đoán: đường tan") + tx(143, 46, "nhanh hơn trong nước nóng,") + tx(143, 64, "vì hạt chuyển động nhanh hơn") +
    tx(282, 22, "rồi mới") + tx(282, 38, "kiểm tra") + ar(282, 46, 282, 66) + beaker(250, 80, 12) + beaker(284, 80, 12) +
    tx(265, 136, "nóng   lạnh") + tx(160, 160, "dự đoán (kèm lí do) → thí nghiệm → so sánh"));

  const SVG_HYPOTHESIS = S(140,
    "<rect x='5' y='8' width='140' height='100' rx='6'/><rect x='175' y='8' width='140' height='100' rx='6'/>" + ar(147, 58, 173, 58) +
    tx(75, 28, "GIẢ THUYẾT", "middle", " font-weight='bold'") + tx(75, 48, "ý tưởng giải thích") + tx(75, 64, "vì sao điều đó xảy ra") + tx(75, 92, "“nấm mốc cần nước”") +
    tx(245, 28, "DỰ ĐOÁN", "middle", " font-weight='bold'") + tx(245, 48, "điều sẽ xảy ra") + tx(245, 64, "trong thí nghiệm") + tx(245, 92, "“bánh ướt mốc trước”") +
    tx(160, 132, "kiểm tra → bằng chứng ủng hộ hoặc mâu thuẫn"));

  const box = function (x, y, w, h, lines) {
    return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='6'/>" + lines.map(function (s, i) {
      return tx(x + w / 2, y + h / 2 + 4 + (i - (lines.length - 1) / 2) * 16, s);
    }).join("");
  };
  const SVG_EVIDENCE = S(104,
    box(4, 10, 92, 50, ["quan sát", "và số đo"]) + ar(98, 35, 112, 35) + box(114, 10, 92, 50, ["bằng chứng"]) +
    ar(208, 35, 222, 35) + box(224, 10, 92, 50, ["ý tưởng", "đúng hay sai?"]) +
    tx(160, 90, "ví dụ: các lục địa khớp nhau → từng nối liền"));

  const SVG_CONCLUSION = S(124,
    "<rect x='5' y='8' width='150' height='84'/><path d='M80 8V92M5 30H155'/>" +
    tx(42, 24, "nhiệt độ") + tx(118, 24, "thời gian tan") +
    tx(42, 48, "20 °C") + tx(42, 66, "40 °C") + tx(42, 84, "60 °C") + tx(118, 48, "90 s") + tx(118, 66, "60 s") + tx(118, 84, "30 s") +
    ar(160, 50, 178, 50) + box(180, 12, 136, 76, ["KẾT LUẬN:", "nước càng nóng,", "đường tan càng nhanh"]) +
    tx(160, 116, "rút ra từ số liệu thật, trích số để chứng minh"));

  const SVG_FAIR = S(156,
    "<path d='M20 30H300' stroke-dasharray='5 3'/>" + tx(160, 22, "cùng độ cao") +
    "<circle cx='90' cy='42' r='10' fill='currentColor' fill-opacity='.45'/><circle cx='230' cy='42' r='10'/><path d='M221 38H239M221 46H239'/>" +
    "<g stroke-dasharray='3 3'>" + ar(90, 56, 90, 124) + ar(230, 56, 230, 124) + "</g>" +
    "<path d='M20 128H300M30 128l-8 8M60 128l-8 8M90 128l-8 8M120 128l-8 8M150 128l-8 8M180 128l-8 8M210 128l-8 8M240 128l-8 8M270 128l-8 8M300 128l-8 8'/>" +
    tx(160, 78, "chỉ đổi 1 thứ:") + tx(160, 94, "loại bóng") + tx(90, 152, "bóng A") + tx(160, 152, "cùng sàn") + tx(230, 152, "bóng B"));

  const SVG_EQUIP = S(156,
    "<path d='M38 20V112H62V20M28 116H72'/><rect x='39' y='66' width='22' height='45'" + SHADE + " stroke='none'/>" +
    "<path d='M38 36h7M38 51h7M38 66h7M38 81h7M38 96h7' stroke-width='1'/>" +
    "<path d='M155 100V20A5 5 0 0 1 165 20V100'/><circle cx='160' cy='108' r='9' fill='currentColor' fill-opacity='.4'/>" +
    "<path d='M160 50V100' stroke-width='3'/><path d='M165 30h5M165 45h5M165 60h5M165 75h5M165 90h5' stroke-width='1'/>" +
    "<rect x='235' y='84' width='70' height='26' rx='3'/><path d='M245 76H295M270 76V84'/><rect x='255' y='91' width='30' height='12'/>" +
    "<rect x='257' y='60' width='26' height='16' rx='2'" + SHADE + "/>" +
    tx(50, 134, "ống đong") + tx(160, 134, "nhiệt kế") + tx(270, 134, "cân") +
    tx(50, 150, "thể tích") + tx(160, 150, "nhiệt độ") + tx(270, 150, "khối lượng"));

  const drop = function (x, n, v) {
    return "<circle cx='" + x + "' cy='22' r='8'" + SHADE + "/>" + "<g stroke-dasharray='3 3'>" + ar(x, 34, x, 72) + "</g><path d='M" + (x - 25) + " 78H" + (x + 25) + "'/>" +
      tx(x, 98, "lần " + n) + tx(x, 116, v);
  };
  const SVG_REPEAT = S(124,
    drop(45, 1, "2,6 s") + drop(125, 2, "2,4 s") + drop(205, 3, "2,5 s") +
    tx(275, 46, "làm y hệt") + tx(275, 62, "nhiều lần") + tx(275, 98, "→ kết quả") + tx(275, 114, "đáng tin hơn"));

  const SVG_AVERAGE = S(150,
    "<path d='M30 10V120H240'/>" +
    "<rect x='45' y='60' width='36' height='60'" + SHADE + "/><rect x='105' y='45' width='36' height='75'" + SHADE + "/><rect x='165' y='30' width='36' height='90'" + SHADE + "/>" +
    "<path d='M35 45H235' stroke-dasharray='6 4' stroke-width='2'/>" +
    tx(63, 54, "4") + tx(123, 39, "5") + tx(183, 24, "6") + tx(63, 138, "lần 1") + tx(123, 138, "lần 2") + tx(183, 138, "lần 3") +
    tx(280, 42, "trung bình") + tx(280, 58, "= 5") + tx(280, 92, "(4 + 5 + 6)") + tx(280, 108, "÷ 3 = 5"));

  const xm = function (x, y) { return "M" + (x - 5) + " " + (y - 5) + "l10 10m0 -10l-10 10"; };
  const SVG_ANOM = S(140,
    "<path d='M30 10V125H305'/><path d='M35 120L295 25' stroke-dasharray='6 4'/>" +
    "<path d='" + xm(70, 107) + xm(120, 89) + xm(170, 116) + xm(220, 52) + xm(270, 34) + "'/>" +
    "<circle cx='170' cy='116' r='11'/>" + tx(44, 24, "kết quả bất thường", "start") + tx(44, 40, "(lệch xa đường)", "start") + ar(110, 48, 162, 107));

  const SVG_TREND = S(116,
    [[10, "M18 78L48 60L78 40L98 22", "tăng"], [115, "M123 22L153 42L183 60L203 78", "giảm"], [220, "M228 50L258 50L288 50L308 50", "không đổi"]].map(function (g) {
      return "<path d='M" + g[0] + " 10V86H" + (g[0] + 98) + "'/><path d='" + g[1] + "' stroke-width='2'/>" + tx(g[0] + 50, 106, g[2]);
    }).join(""));

  const SVG_ORIGIN = S(150,
    "<path d='M50 10V120H300'/>" + ar(50, 20, 50, 8) + ar(290, 120, 304, 120) +
    "<path d='M50 120L280 25' stroke-width='2'/><circle cx='50' cy='120' r='5' fill='currentColor'/>" +
    tx(40, 142, "gốc toạ độ (0, 0)", "start") + tx(64, 22, "đường đi qua gốc → tỉ lệ thuận", "start"));

  const SVG_AXIS = S(198,
    "<path d='M60 150V12M60 150H300'/>" + ar(60, 20, 60, 6) + ar(292, 150, 306, 150) +
    "<path d='M100 150v5M140 150v5M180 150v5M220 150v5M260 150v5M60 122h-5M60 94h-5M60 66h-5M60 38h-5' stroke-width='1'/>" +
    tx(20, 80, "trục dọc (trục y)", "middle", " transform='rotate(-90 20 80)'") +
    tx(38, 80, "thứ em đo: thời gian (s)", "middle", " transform='rotate(-90 38 80)'") +
    tx(180, 174, "trục ngang (trục x)") + tx(180, 192, "thứ em thay đổi: khoảng cách (m)"));

  const SVG_SCALE = S(104,
    "<path d='M20 50H310'/>" +
    [0, 50, 100, 150, 200, 250].map(function (v, i) {
      const x = 30 + i * 54;
      return "<path d='M" + x + " 44V56'/>" + tx(x, 74, String(v)) +
        (i < 5 ? tx(x + 27, 36, "+50") + "<path d='M" + (x + 13.5) + " 50v-4M" + (x + 27) + " 50v-4M" + (x + 40.5) + " 50v-4' stroke-width='1'/>" : "");
    }).join("") +
    tx(160, 98, "các bước đều nhau, dễ đếm"));

  // ======================= SOUND =======================
  T({ id: "echo",
    term: { vi: "tiếng vang", en: "echo" },
    match: ["echo", "tiếng vang"],
    what: { vi: "Tiếng vang là khi em nghe lại một âm mình vừa tạo ra, sau một khoảng thời gian ngắn.",
            en: "An echo is when you hear a sound you made again, a short time after you made it." },
    use: { vi: "Dơi dùng tiếng vang để tìm mồi; tàu thuyền dùng tiếng vang để đo độ sâu của nước. Bài 6.2 giải thích vì sao có tiếng vang.",
           en: "Bats use echoes to find food; ships use echoes to find the depth of water. Lesson 6.2 explains why echoes happen." },
    eg: { vi: "Hét to trong hang, trong đường hầm hay trước một vách đá lớn.",
          en: "Shouting in a cave, a tunnel or in front of a big cliff." },
    fig: [F(6, "6.2", 1), F(6, "6.2", 2)],
    links: [L(6, "6.2", 2), L(6, "6.2", 3)] });

  T({ id: "sound-wave",
    term: { vi: "sóng âm", en: "sound wave" },
    match: ["sound wave", "sóng âm"],
    what: { vi: "Sóng âm là cách âm truyền đi từ vật đang dao động tới tai người nghe.",
            en: "A sound wave is the way sound travels from a vibrating object to the listener's ear." },
    use: { vi: "Sóng âm mang năng lượng của âm đi xa; nhờ nó ta nghe được tiếng nói, tiếng nhạc.",
           en: "Sound waves carry sound energy from place to place, so we can hear voices and music." },
    eg: { vi: "Mặt trống rung lên tạo ra sóng âm, sóng truyền tới tai em.",
          en: "A drum skin vibrates and makes a sound wave that reaches your ear." },
    fig: [F(6, "6.1", 0), F(6, "6.1", 2)],
    links: [L(6, "6.1", 2)] });

  T({ id: "speed-of-sound",
    term: { vi: "tốc độ âm", en: "speed of sound" },
    match: ["speed of sound", "tốc độ âm", "tốc độ truyền âm"],
    what: { vi: "Tốc độ âm cho biết mỗi giây âm đi được bao nhiêu mét. Trong không khí khoảng 343 m/s.",
            en: "The speed of sound is how many metres sound travels each second. In air it is about 343 m/s." },
    use: { vi: "Biết tốc độ âm, ta tính được khoảng cách, ví dụ tia sét cách bao xa. Tốc độ này khác nhau trong các chất khác nhau.",
           en: "Knowing it lets you work out distances, for example how far away lightning is. It is different in different materials." },
    eg: { vi: "Thấy chớp, đếm 3 giây mới nghe sấm: tia sét cách khoảng 1 km.",
          en: "You see lightning and hear thunder 3 seconds later: the lightning is about 1 km away." },
    fig: [F(6, "6.1", 3)],
    links: [L(6, "6.1", 4)] });

  T({ id: "vacuum",
    term: { vi: "chân không", en: "vacuum" },
    match: ["vacuum", "chân không"],
    what: { vi: "Chân không là một khoảng hoàn toàn trống: không có hạt nào, kể cả không khí.",
            en: "A vacuum is a completely empty space: no particles at all, not even air." },
    use: { vi: "Khoảng không giữa các hành tinh gần như là chân không. Các nhà khoa học dùng chân không để thử xem điều gì xảy ra khi không có không khí.",
           en: "The space between planets is almost a vacuum. Scientists use a vacuum to test what happens when there is no air." },
    eg: { vi: "Bơm hết không khí ra khỏi một bình kín là tạo được chân không trong bình.",
          en: "Pumping all the air out of a sealed jar makes a vacuum inside it." },
    fig: [F(6, "6.1", 4)],
    links: [L(3, "3.3", 6), L(6, "6.1", 9)] });

  T({ id: "slinky",
    term: { vi: "lò xo Slinky", en: "Slinky" },
    match: ["Slinky", "lò xo Slinky"],   // bare "lò xo" also means any spring (KS3 forces)
    what: { vi: "Slinky là một lò xo đồ chơi dài, mềm, các vòng xếp sát nhau.",
            en: "A Slinky is a long, soft toy spring with its coils close together." },
    use: { vi: "Trong bài học, Slinky là một mô hình giúp em 'nhìn thấy' sóng truyền đi; mỗi vòng lò xo đóng vai một hạt.",
           en: "In science it is a model that lets you 'see' a wave travel; each coil stands for a particle." },
    eg: { vi: "Đặt Slinky trên bàn, đẩy – kéo một đầu và quan sát xung chạy dọc lò xo.",
          en: "Lay a Slinky on a table, push and pull one end, and watch a pulse run along it." },
    fig: [F(6, "6.1", 5)],
    links: [L(6, "6.1", 10)] });

  // ======================= EARTH AND SPACE =======================
  T({ id: "tide",
    term: { vi: "thủy triều", en: "tide" },
    match: ["tide", "high tide", "low tide", "thủy triều", "thuỷ triều", "triều cao", "triều thấp", "triều"],
    what: { vi: "Thủy triều là hiện tượng mực nước biển ở bờ dâng lên rồi rút xuống đều đặn trong ngày. Lúc nước lên cao nhất là triều cao, thấp nhất là triều thấp.",
            en: "Tides are the regular rise and fall of the sea level at the coast during the day. The highest level is high tide, the lowest is low tide." },
    use: { vi: "Thuyền bè, bến cảng và ngư dân cần biết giờ thủy triều để ra vào an toàn.",
           en: "Boats, harbours and fishermen need tide times to come and go safely." },
    eg: { vi: "Triều cao: nước tràn lên gần hết bãi cát. Triều thấp: nước rút xa, lộ ra cả bãi.",
          en: "High tide: the water covers most of the beach. Low tide: the water goes far out and the beach is uncovered." },
    fig: [F(3, "3.4", 0), F(3, "3.4", 2)],
    links: [L(3, "3.4", 0)] });

  T({ id: "moon",
    term: { vi: "Mặt Trăng", en: "Moon" },
    match: ["Moon", "Mặt Trăng"],
    what: { vi: "Mặt Trăng là vệ tinh tự nhiên của Trái Đất: một khối đá lớn quay quanh Trái Đất khoảng một lần mỗi tháng.",
            en: "The Moon is the Earth's natural satellite: a big ball of rock that orbits the Earth about once a month." },
    use: { vi: "Mặt Trăng không tự phát sáng; ta thấy nó vì nó phản chiếu ánh sáng Mặt Trời. Lực hấp dẫn của nó tác động lên Trái Đất.",
           en: "The Moon does not make its own light; we see it because it reflects sunlight. Its gravity acts on the Earth." },
    eg: { vi: "Mặt Trăng cách Trái Đất khoảng 384 000 km.",
          en: "The Moon is about 384 000 km from the Earth." },
    fig: [F(6, "6.5", 2)], svg: SVG_MOON,
    cap: C("Mặt Trăng đi một vòng quanh Trái Đất khoảng mỗi tháng; nửa hướng về Mặt Trời được chiếu sáng", "The Moon goes once around the Earth about every month; the half facing the Sun is lit up"),
    links: [L(3, "3.4", 3), X(6, "6.5")] });

  T({ id: "sun",
    term: { vi: "Mặt Trời", en: "Sun" },
    match: ["Sun", "Mặt Trời"],
    what: { vi: "Mặt Trời là một ngôi sao: một khối khí rất nóng, tự phát ra ánh sáng.",
            en: "The Sun is a star: a huge ball of very hot gas that gives out its own light." },
    use: { vi: "Mặt Trời là vật có khối lượng lớn nhất ở gần chúng ta nên lực hấp dẫn của nó giữ các hành tinh chuyển động quanh nó. Nó cho Trái Đất ánh sáng và hơi ấm.",
           en: "It has by far the largest mass near us, so its gravity keeps the planets moving around it. It gives the Earth light and warmth." },
    eg: { vi: "Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi có nhật thực.",
          en: "Never look straight at the Sun, even during an eclipse." },
    fig: [F(3, "3.2", 0), F(3, "3.3", 0)],
    links: [L(3, "3.3", 0)] });

  T({ id: "orbit",
    term: { vi: "quỹ đạo", en: "orbit" },
    match: ["orbit", "orbiting", "quỹ đạo"],
    what: { vi: "Quỹ đạo là đường cong mà một vật đi theo khi quay quanh một vật khác.",
            en: "An orbit is the curved path an object follows as it travels around another object." },
    use: { vi: "Lực hấp dẫn luôn kéo về phía vật ở giữa nên giữ vật kia đi mãi trên quỹ đạo, không bay đi mất.",
           en: "Gravity always pulls towards the object in the middle, so it keeps the other object on its orbit instead of flying away." },
    eg: { vi: "Mặt Trăng đi trên quỹ đạo quanh Trái Đất; Trái Đất đi trên quỹ đạo quanh Mặt Trời (mất một năm).",
          en: "The Moon orbits the Earth; the Earth orbits the Sun (one orbit takes a year)." },
    fig: [F(3, "3.3", 1), F(6, "6.5", 4)],
    links: [L(3, "3.3", 2), L(3, "3.3", 1)] });

  T({ id: "gravity",
    term: { vi: "lực hấp dẫn", en: "gravity" },
    match: ["gravity", "lực hấp dẫn"],
    what: { vi: "Lực hấp dẫn là lực hút giữa mọi vật có khối lượng. Vật có khối lượng càng lớn thì lực hút càng mạnh.",
            en: "Gravity is the pulling force between all objects that have mass. The bigger the mass, the stronger the pull." },
    use: { vi: "Lực hấp dẫn làm vật rơi xuống đất, tạo ra trọng lượng, và giữ Mặt Trăng, các hành tinh trên quỹ đạo.",
           en: "Gravity makes things fall to the ground, gives objects their weight, and keeps the Moon and planets in orbit." },
    eg: { vi: "Thả một quả bóng: lực hấp dẫn của Trái Đất kéo nó rơi xuống.",
          en: "Let go of a ball: the Earth's gravity pulls it down." },
    fig: [F(3, "3.1", 0), F(3, "3.1", 1)],
    links: [L(3, "3.1", 0), L(3, "3.3", 1)] });

  T({ id: "planet",
    term: { vi: "hành tinh", en: "planet" },
    match: ["planet", "hành tinh"],
    what: { vi: "Hành tinh là một vật lớn, có dạng gần tròn, quay quanh một ngôi sao. Hành tinh không tự phát sáng.",
            en: "A planet is a large, round object that orbits a star. A planet does not make its own light." },
    use: { vi: "Trái Đất là một hành tinh. Có tám hành tinh quay quanh Mặt Trời.",
           en: "The Earth is a planet. Eight planets orbit the Sun." },
    eg: { vi: "Sao Thủy gần Mặt Trời nhất; Sao Mộc là hành tinh lớn nhất.",
          en: "Mercury is closest to the Sun; Jupiter is the largest planet." },
    fig: [F(3, "3.2", 0), F(3, "3.3", 2)],
    links: [L(3, "3.3", 2), L(3, "3.3", 3)] });

  T({ id: "star",
    term: { vi: "ngôi sao", en: "star" },
    match: ["star", "ngôi sao"],
    what: { vi: "Ngôi sao là một khối khí khổng lồ, rất nóng, tự phát ra ánh sáng.",
            en: "A star is a huge ball of very hot gas that gives out its own light." },
    use: { vi: "Mặt Trời là ngôi sao gần ta nhất. Các chấm sáng em thấy trên trời đêm phần lớn là những ngôi sao ở rất xa.",
           en: "The Sun is the star nearest to us. Most points of light you see in the night sky are stars very far away." },
    eg: { vi: "Mặt Trăng sáng vì phản chiếu ánh sáng, còn Mặt Trời là ngôi sao nên tự sáng.",
          en: "The Moon shines because it reflects light, but the Sun is a star so it makes its own light." },
    fig: [F(3, "3.2", 4)],
    links: [X(6, "6.5")] });

  T({ id: "asteroid",
    term: { vi: "tiểu hành tinh", en: "asteroid" },
    match: ["asteroid", "tiểu hành tinh"],
    what: { vi: "Tiểu hành tinh là một khối đá (có khi cả kim loại) quay quanh Mặt Trời, nhỏ hơn hành tinh rất nhiều.",
            en: "An asteroid is a lump of rock (sometimes with metal) that orbits the Sun. It is much smaller than a planet." },
    use: { vi: "Các nhà khoa học nghiên cứu tiểu hành tinh để tìm hiểu các hành tinh đã hình thành thế nào.",
           en: "Scientists study asteroids to learn how the planets were formed." },
    eg: { vi: "Vành đai tiểu hành tinh nằm giữa Sao Hỏa và Sao Mộc.",
          en: "The asteroid belt lies between Mars and Jupiter." },
    svg: SVG_ASTEROID,
    cap: C("Vành đai tiểu hành tinh: rất nhiều khối đá nhỏ quay quanh Mặt Trời, giữa Sao Hỏa và Sao Mộc (không theo tỉ lệ)", "The asteroid belt: lots of small rocks orbiting the Sun between Mars and Jupiter (not to scale)"),
    links: [X(3, "3.2")] });

  T({ id: "solar-system",
    term: { vi: "Hệ Mặt Trời", en: "Solar System" },
    match: ["Solar System", "Hệ Mặt Trời"],
    what: { vi: "Hệ Mặt Trời gồm Mặt Trời và mọi thứ quay quanh nó: các hành tinh, mặt trăng, tiểu hành tinh và sao chổi.",
            en: "The Solar System is the Sun and everything that orbits it: the planets, their moons, asteroids and comets." },
    use: { vi: "Lực hấp dẫn của Mặt Trời giữ cả hệ lại với nhau. Mặt Trời chiếm gần hết khối lượng của cả hệ.",
           en: "The Sun's gravity holds it all together. The Sun has almost all of its mass." },
    eg: { vi: "Trái Đất là hành tinh thứ ba tính từ Mặt Trời.",
          en: "The Earth is the third planet from the Sun." },
    fig: [F(3, "3.2", 0), F(3, "3.2", 1)],
    links: [L(3, "3.3", 0), L(3, "3.2", 3)] });

  T({ id: "fold-mountains",
    term: { vi: "núi uốn nếp", en: "fold mountains" },
    match: ["fold mountain", "núi uốn nếp"],
    what: { vi: "Núi uốn nếp là núi hình thành khi vỏ Trái Đất bị ép từ hai phía, làm nó nhăn lại và gồ lên cao.",
            en: "Fold mountains form when the Earth's crust is squeezed from two sides, so it crumples and bends upwards." },
    use: { vi: "Chúng cho thấy vỏ Trái Đất luôn chuyển động rất chậm, qua hàng triệu năm.",
           en: "They show that the Earth's crust is always moving, very slowly, over millions of years." },
    eg: { vi: "Dãy Himalaya là núi uốn nếp. Đẩy một tấm thảm vào tường, thảm cũng nhăn lên như vậy.",
          en: "The Himalayas are fold mountains. A rug pushed against a wall crumples up in the same way." },
    svg: SVG_FOLD,
    cap: C("Vỏ Trái Đất bị ép từ hai phía: các lớp đá nằm phẳng bị nhăn lại và gồ lên thành núi", "The crust is squeezed from two sides: flat rock layers crumple and bend up into mountains"),
    links: [L(6, "6.4", 6)] });

  // ======================= FORCES AND MOTION =======================
  T({ id: "air-resistance",
    term: { vi: "lực cản không khí", en: "air resistance" },
    match: ["air resistance", "lực cản không khí"],
    what: { vi: "Lực cản không khí là lực do không khí đẩy ngược lại một vật đang chuyển động trong nó.",
            en: "Air resistance is the force from the air that pushes against an object moving through it." },
    use: { vi: "Nó làm vật đang chuyển động chậm lại. Người thiết kế xe, dù nhảy và vận động viên đều phải tính tới nó.",
           en: "It slows moving objects down. Designers of cars and parachutes, and cyclists, all have to think about it." },
    eg: { vi: "Đạp xe nhanh em thấy gió ép vào người: đó là lực cản không khí.",
          en: "Cycling fast, you feel the air pushing on you: that is air resistance." },
    fig: [F(3, "3.3", 3)],
    links: [L(3, "3.3", 5)] });

  T({ id: "average-speed",
    term: { vi: "tốc độ trung bình", en: "average speed" },
    match: ["average speed", "tốc độ trung bình"],
    what: { vi: "Tốc độ trung bình là tốc độ tính cho cả chặng đường, dùng tổng quãng đường và tổng thời gian.",
            en: "Average speed is the speed for a whole journey, worked out from the total distance and the total time." },
    use: { vi: "Vật có lúc nhanh lúc chậm; tốc độ trung bình cho một con số để so sánh vật nào đi nhanh hơn. Đơn vị thường dùng là m/s.",
           en: "Things speed up and slow down; average speed gives one number to compare which is faster overall. A common unit is m/s." },
    eg: { vi: "2 m/s nghĩa là trung bình mỗi giây vật đi được 2 mét.",
          en: "2 m/s means that, on average, the object travels 2 metres every second." },
    svg: SVG_SPEED,
    cap: C("Xe đi 8 m hết 4 s: tốc độ trung bình = tổng quãng đường ÷ tổng thời gian = 2 m/s", "A car travels 8 m in 4 s: average speed = total distance ÷ total time = 2 m/s"),
    links: [X(3, "3.3")] });

  // ======================= ENERGY =======================
  T({ id: "energy",
    term: { vi: "năng lượng", en: "energy" },
    match: ["energy", "năng lượng"],
    what: { vi: "Năng lượng là thứ cần có để mọi việc xảy ra: làm vật chuyển động, phát sáng, nóng lên hay lớn lên.",
            en: "Energy is what is needed to make things happen: to make things move, light up, warm up or grow." },
    use: { vi: "Năng lượng có thể được dự trữ và được chuyển từ vật này sang vật khác, nhưng không tự mất đi. Đơn vị là jun (J).",
           en: "Energy can be stored and transferred from one thing to another, but it is never used up. It is measured in joules (J)." },
    eg: { vi: "Thức ăn, nhiên liệu và pin là những kho dự trữ năng lượng.",
          en: "Food, fuels and batteries are stores of energy." },
    svg: SVG_ENERGY,
    cap: C("Quả bóng ở trên cao có năng lượng dự trữ; khi lăn xuống, năng lượng được chuyển thành chuyển động, không mất đi. Năng lượng đo bằng jun (J)", "A ball up high has stored energy; as it rolls down the energy is transferred into movement, not used up. Energy is measured in joules (J)"),
    links: [L(3, "3.5", 0), L(3, "3.5", 1)] });

  T({ id: "energy-transfer",
    term: { vi: "truyền / chuyển năng lượng", en: "energy transfer" },
    match: ["transferred", "transfer", "được chuyển thành", "truyền ra"],
    what: { vi: "Năng lượng được truyền đi khi nó chuyển từ vật này sang vật khác, hay đổi sang một dạng khác.",
            en: "Energy is transferred when it moves from one object to another, or changes into a different form." },
    use: { vi: "Mọi việc xảy ra đều có năng lượng được truyền đi. Ta vẽ sơ đồ hộp và mũi tên để theo dõi năng lượng đi đâu.",
           en: "Whenever something happens, energy is transferred. Box-and-arrow diagrams help you follow where the energy goes." },
    eg: { vi: "Ánh sáng truyền năng lượng từ Mặt Trời tới Trái Đất.",
          en: "Light transfers energy from the Sun to the Earth." },
    svg: SVG_TRANSFER,
    cap: C("Ánh sáng truyền năng lượng từ Mặt Trời tới Trái Đất: năng lượng đi từ chỗ này sang chỗ khác", "Light transfers energy from the Sun to the Earth: energy moves from one place to another"),
    links: [L(3, "3.6", 0), L(3, "3.6", 6)] });

  // ======================= ELECTRICITY =======================
  T({ id: "circuit",
    term: { vi: "mạch điện", en: "electrical circuit" },
    match: ["circuit", "electrical circuit", "mạch điện", "mạch"],
    what: { vi: "Mạch điện là một vòng kín gồm dây dẫn và các linh kiện, để dòng điện chạy vòng quanh.",
            en: "An electrical circuit is a closed loop of wires and components that current can flow around." },
    use: { vi: "Chỉ cần hở một chỗ là dòng điện dừng lại và cả mạch ngừng hoạt động.",
           en: "If there is a gap anywhere, the current stops and nothing in the circuit works." },
    eg: { vi: "Một pin, một công tắc và một bóng đèn nối với nhau bằng dây: đóng công tắc thì đèn sáng.",
          en: "A cell, a switch and a lamp joined by wires: close the switch and the lamp lights." },
    fig: [F(9, "9.1", 4), F(9, "9.2", 0)],
    links: [L(9, "9.1", 0), L(9, "9.1", 8)] });

  T({ id: "series-circuit",
    term: { vi: "mạch nối tiếp", en: "series circuit" },
    match: ["series circuit", "in series", "mạch nối tiếp", "nối tiếp"],
    what: { vi: "Mạch nối tiếp là mạch mà các linh kiện nối liền nhau thành một vòng duy nhất, không có nhánh rẽ.",
            en: "A series circuit has all its components joined one after another in a single loop, with no branches." },
    use: { vi: "Dòng điện như nhau ở mọi chỗ trong mạch nối tiếp; một linh kiện hỏng thì cả mạch tắt.",
           en: "The current is the same everywhere in a series circuit; if one component breaks, the whole circuit stops." },
    eg: { vi: "Pin → công tắc → đèn → trở về pin, tất cả trên cùng một vòng dây.",
          en: "Cell → switch → lamp → back to the cell, all on one loop of wire." },
    fig: [F(9, "9.5", 0)], svg: SVG_SERIES,
    cap: C("Mạch nối tiếp: pin, công tắc và hai bóng đèn nằm trên cùng một vòng dây", "A series circuit: a cell, a switch and two lamps all on one single loop"),
    links: [L(9, "9.5", 0), L(9, "9.3", 5)] });

  T({ id: "circuit-diagram",
    term: { vi: "sơ đồ mạch điện", en: "circuit diagram" },
    match: ["circuit diagram", "sơ đồ mạch điện", "sơ đồ mạch"],
    what: { vi: "Sơ đồ mạch điện là hình vẽ một mạch bằng các kí hiệu chuẩn và các đường thẳng, thay cho vẽ đồ vật thật.",
            en: "A circuit diagram is a drawing of a circuit that uses standard symbols and straight lines instead of pictures of the real things." },
    use: { vi: "Vẽ nhanh, rõ ràng, và người ở mọi nước đều đọc hiểu được.",
           en: "It is quick to draw, clear, and understood by people in every country." },
    eg: { vi: "Vẽ dây bằng thước, mạch khép kín, không để hở, không vẽ dây xuyên qua kí hiệu.",
          en: "Draw the wires with a ruler as a closed loop: no gaps, and no wire through a symbol." },
    fig: [F(9, "9.2", 0), F(9, "9.2", 4)],
    links: [L(9, "9.2", 0), L(9, "9.2", 6)] });

  T({ id: "component",
    term: { vi: "linh kiện", en: "component" },
    match: ["component", "linh kiện"],
    what: { vi: "Linh kiện là từng bộ phận được lắp vào mạch điện.",
            en: "A component is each separate part that is put into an electrical circuit." },
    use: { vi: "Mỗi linh kiện làm một việc riêng và có kí hiệu riêng trên sơ đồ mạch.",
           en: "Each component does its own job and has its own symbol in a circuit diagram." },
    eg: { vi: "Pin, công tắc, bóng đèn, chuông điện đều là linh kiện.",
          en: "Cells, switches, lamps and buzzers are all components." },
    svg: SVG_COMPONENT,
    cap: C("Bốn linh kiện thường gặp và kí hiệu của chúng trên sơ đồ", "Four common components and their symbols in a diagram"),
    links: [L(9, "9.2", 2)] });

  T({ id: "current",
    term: { vi: "dòng điện", en: "current" },
    match: ["current", "dòng điện"],
    what: { vi: "Dòng điện là dòng các electron chạy vòng quanh một mạch kín.",
            en: "Current is the flow of electrons around a complete circuit." },
    use: { vi: "Dòng điện mang năng lượng tới các linh kiện. Nó được đo bằng một đồng hồ đo mắc nối tiếp trong mạch, đơn vị là ampe (A) – xem bài 9.3.",
           en: "Current carries energy to the components. It is measured with a meter joined in series in the circuit, in amps (A) – see lesson 9.3." },
    eg: { vi: "Electron chạy nhanh hơn thì dòng điện lớn hơn.",
          en: "When the electrons move faster, the current is bigger." },
    fig: [F(9, "9.1", 2), F(9, "9.1", 4)],
    links: [L(9, "9.1", 4), L(9, "9.3", 0)] });

  T({ id: "lamp",
    term: { vi: "bóng đèn", en: "lamp" },
    match: ["lamp", "bóng đèn", "đèn"],
    what: { vi: "Bóng đèn là linh kiện phát ra ánh sáng khi được nối vào một mạch kín.",
            en: "A lamp is a component that gives out light when it is part of a complete circuit." },
    use: { vi: "Đèn cho ta ánh sáng, và cũng cho biết mạch có đang hoạt động hay không.",
           en: "A lamp gives us light, and it also shows whether a circuit is working." },
    eg: { vi: "Kí hiệu bóng đèn trên sơ đồ mạch: một vòng tròn có dấu × bên trong.",
          en: "In a circuit diagram, a lamp is a circle with a cross inside it." },
    svg: SVG_LAMP,
    cap: C("Bóng đèn thật và kí hiệu của nó trên sơ đồ: một vòng tròn có dấu ×", "A real lamp and its symbol in a diagram: a circle with a cross"),
    links: [L(9, "9.2", 4)] });

  T({ id: "battery",
    term: { vi: "bộ pin", en: "battery" },
    match: ["battery", "battery of cells", "bộ pin"],
    what: { vi: "Bộ pin gồm hai hay nhiều pin nối với nhau.",
            en: "A battery is two or more cells joined together." },
    use: { vi: "Bộ pin dự trữ năng lượng và đẩy dòng điện chạy quanh mạch; càng nhiều pin thì đẩy càng mạnh.",
           en: "A battery stores energy and pushes current around a circuit; more cells give a bigger push." },
    eg: { vi: "Điều khiển ti vi thường dùng 2 viên pin xếp nối nhau.",
          en: "A TV remote often uses 2 cells joined end to end." },
    fig: [F(9, "9.1", 0)],
    links: [L(9, "9.1", 1)] });

  T({ id: "electric-cell",
    term: { vi: "pin (trong mạch điện)", en: "cell (in a circuit)" },
    match: ["one cell", "pin"],
    what: { vi: "Pin là một nguồn điện nhỏ dự trữ năng lượng, có hai cực: cực dương (+) và cực âm (−).",
            en: "A cell is a small supply that stores energy. It has two terminals: positive (+) and negative (−)." },
    use: { vi: "Pin đẩy các electron chạy quanh mạch kín, tạo ra dòng điện.",
           en: "A cell pushes electrons around a complete circuit, which makes a current." },
    eg: { vi: "Viên pin tiểu AA là một pin. Trên sơ đồ: một vạch dài (+) và một vạch ngắn.",
          en: "An AA battery from a shop is really one cell. Its symbol is a long line (+) and a short line." },
    fig: [F(9, "9.1", 0), F(9, "9.2", 3)],
    links: [L(9, "9.1", 1), L(9, "9.1", 2)] });

  T({ id: "hazard-symbol",
    term: { vi: "kí hiệu cảnh báo", en: "hazard symbol" },
    match: ["hazard symbol", "kí hiệu cảnh báo"],
    what: { vi: "Kí hiệu cảnh báo là một hình vẽ trong khung hình thoi viền đỏ, in trên đồ vật hay chai lọ có thể gây nguy hiểm.",
            en: "A hazard symbol is a picture in a red-bordered diamond, printed on things that could be dangerous." },
    use: { vi: "Hình vẽ cho biết loại nguy hiểm, để em biết cách cầm, dùng và vứt bỏ an toàn. Đọc kĩ hình vẽ bên trong để đoán nghĩa.",
           en: "The picture tells you the kind of danger, so you know how to handle, use and throw it away safely. Look closely at the picture to work out its meaning." },
    eg: { vi: "Hình ngọn lửa nghĩa là dễ cháy.",
          en: "A flame picture means the substance catches fire easily (flammable)." },
    svg: SVG_HAZARD,
    cap: C("Kí hiệu cảnh báo luôn có khung hình thoi viền đỏ; hình bên trong cho biết loại nguy hiểm – ví dụ ngọn lửa là dễ cháy", "A hazard symbol always has a red-bordered diamond; the picture inside shows the kind of danger – e.g. a flame means flammable"),
    links: [L(5, "5.5", 7), L(5, "5.5", 8)] });

  // ======================= SCIENTIFIC ENQUIRY =======================
  T({ id: "investigation",
    term: { vi: "khảo sát / tìm hiểu (investigation)", en: "investigation" },
    match: ["investigate", "investigation", "khảo sát", "tìm hiểu"],
    what: { vi: "Khảo sát là làm thí nghiệm có kế hoạch để trả lời một câu hỏi khoa học.",
            en: "An investigation is a planned experiment to answer a science question." },
    use: { vi: "Em lên kế hoạch thay đổi gì, đo gì, giữ nguyên gì, rồi ghi kết quả và rút ra kết luận.",
           en: "You plan what to change, what to measure and what to keep the same, then record results and draw a conclusion." },
    eg: { vi: "Câu hỏi: 'Độ dốc có làm xe chạy nhanh hơn không?' rồi làm thí nghiệm để trả lời.",
          en: "Question: 'Does a steeper slope make a car go faster?' – then do experiments to find out." },
    fig: [F(8, "8.3", 2), F(7, "7.3", 3)],
    links: [L(8, "8.3", 3)] });

  T({ id: "prediction",
    term: { vi: "dự đoán", en: "prediction" },
    match: ["predict", "prediction", "dự đoán"],
    what: { vi: "Dự đoán là nói trước điều em nghĩ sẽ xảy ra, trước khi kiểm tra, kèm theo lí do.",
            en: "A prediction is saying what you think will happen before you test it, with a reason." },
    use: { vi: "Sau khi làm thí nghiệm, em so kết quả với dự đoán: kết quả ủng hộ hay không ủng hộ dự đoán.",
           en: "After the test you compare the results with the prediction: do they support it or not?" },
    eg: { vi: "'Em dự đoán nước nóng sẽ hòa tan đường nhanh hơn, vì...'",
          en: "'I predict that sugar will dissolve faster in hot water, because...'" },
    svg: SVG_PREDICT,
    cap: C("Dự đoán: nói trước điều em nghĩ sẽ xảy ra, kèm lí do – rồi mới làm thí nghiệm để kiểm tra", "A prediction: say what you think will happen, with a reason – then do the experiment to test it"),
    links: [L(9, "9.1", 10), L(9, "9.3", 9)] });

  T({ id: "hypothesis",
    term: { vi: "giả thuyết", en: "hypothesis" },
    match: ["hypothesis", "hypotheses", "giả thuyết"],
    what: { vi: "Giả thuyết là một ý tưởng khoa học để giải thích điều ta quan sát được, và có thể kiểm tra được.",
            en: "A hypothesis is a scientific idea that explains something we observe and that can be tested." },
    use: { vi: "Nhà khoa học tìm bằng chứng: bằng chứng có thể ủng hộ giả thuyết hoặc mâu thuẫn với nó.",
           en: "Scientists look for evidence: evidence can support a hypothesis or contradict it." },
    eg: { vi: "Giả thuyết: 'Bánh mì ẩm bị mốc nhanh hơn bánh mì khô.'",
          en: "Hypothesis: 'Moist bread goes mouldy faster than dry bread.'" },
    fig: [F(3, "3.2", 4)], svg: SVG_HYPOTHESIS,
    cap: C("Giả thuyết giải thích vì sao; dự đoán nói điều sẽ xảy ra nếu giả thuyết đúng – rồi thí nghiệm cho bằng chứng", "A hypothesis explains why; a prediction says what will happen if it is right – then a test gives evidence"),
    links: [L(3, "3.2", 1), L(2, "2.1", 4)] });

  T({ id: "evidence",
    term: { vi: "bằng chứng", en: "evidence" },
    match: ["evidence", "bằng chứng"],
    what: { vi: "Bằng chứng là những quan sát và số đo cho thấy một ý tưởng đúng hay sai.",
            en: "Evidence is the observations and measurements that show whether an idea is right or wrong." },
    use: { vi: "Khoa học dựa vào bằng chứng chứ không dựa vào ý kiến; bằng chứng tốt thì kết luận mới đáng tin.",
           en: "Science is based on evidence, not opinions; good evidence makes a conclusion trustworthy." },
    eg: { vi: "Hình dạng các lục địa khớp nhau là một bằng chứng cho thấy chúng từng nối liền.",
          en: "The shapes of the continents fitting together is evidence that they were once joined." },
    fig: [F(2, "2.1", 2)], svg: SVG_EVIDENCE,
    cap: C("Quan sát và số đo trở thành bằng chứng cho biết một ý tưởng đúng hay sai", "Observations and measurements become evidence that shows whether an idea is right or wrong"),
    links: [L(3, "3.2", 1), L(6, "6.3", 6)] });

  T({ id: "observation",
    term: { vi: "quan sát", en: "observation" },
    match: ["observation", "quan sát"],
    what: { vi: "Quan sát là điều em nhận thấy bằng giác quan: nhìn, nghe, ngửi, sờ (không nếm hóa chất!).",
            en: "An observation is something you notice with your senses: what you see, hear, smell or feel (never taste chemicals!)." },
    use: { vi: "Quan sát cho em biết điều gì đang xảy ra trong thí nghiệm; hãy ghi lại cụ thể.",
           en: "Observations tell you what is happening in an experiment; write them down exactly." },
    eg: { vi: "'Đá tan hết sau 5 phút', 'bóng đèn sáng hơn', 'lá cây héo đi'.",
          en: "'The ice melted in 5 minutes', 'the lamp got brighter', 'the leaves wilted'." },
    fig: [F(2, "2.1", 2)],
    links: [L(3, "3.2", 0), L(2, "2.1", 11)] });

  T({ id: "conclusion",
    term: { vi: "kết luận", en: "conclusion" },
    match: ["conclude", "conclusion", "kết luận"],
    what: { vi: "Kết luận là điều em rút ra từ kết quả của thí nghiệm.",
            en: "A conclusion is what you decide from the results of an experiment." },
    use: { vi: "Kết luận phải dựa vào kết quả thật, không phải điều em mong sẽ xảy ra; hãy trích số liệu để chứng minh.",
           en: "It must come from your actual results, not from what you hoped would happen; quote the data to back it up." },
    eg: { vi: "'Dốc càng nghiêng thì thời gian xe chạy càng ngắn.'",
          en: "'The steeper the slope, the shorter the time the car takes.'" },
    svg: SVG_CONCLUSION,
    cap: C("Từ bảng kết quả rút ra kết luận, dựa vào số liệu thật", "A conclusion is drawn from the results table, using the real data"),
    links: [L(7, "7.3", 10)] });

  T({ id: "fair-test",
    term: { vi: "thí nghiệm công bằng", en: "fair test" },
    match: ["fair", "công bằng"],
    what: { vi: "Thí nghiệm công bằng là khi em chỉ thay đổi một yếu tố, còn mọi yếu tố khác giữ nguyên.",
            en: "A test is fair when you change only one thing and keep everything else the same." },
    use: { vi: "Khi đó em chắc chắn sự khác nhau của kết quả là do đúng yếu tố em đã thay đổi.",
           en: "Then you can be sure any difference in the results is caused by the one thing you changed." },
    eg: { vi: "So hai loại bóng nảy: thả cùng độ cao, trên cùng mặt sàn.",
          en: "Comparing two bouncy balls: drop both from the same height onto the same floor." },
    fig: [F(7, "7.3", 5)], svg: SVG_FAIR,
    cap: C("Thí nghiệm công bằng: hai lần thả giống hệt nhau, chỉ khác một thứ là loại bóng", "A fair test: two drops set up exactly the same, with only one thing changed – the ball"),
    links: [L(6, "6.1", 11)] });

  T({ id: "equipment",
    term: { vi: "dụng cụ (thí nghiệm)", en: "equipment" },
    match: ["equipment", "dụng cụ"],
    what: { vi: "Dụng cụ là những đồ vật em dùng trong thí nghiệm để đo, đựng, đun hay giữ các vật.",
            en: "Equipment is the things you use in an experiment to measure, hold, heat or contain things." },
    use: { vi: "Chọn đúng dụng cụ cho từng việc thì phép đo mới chính xác và an toàn.",
           en: "Choosing the right equipment for each job makes measurements accurate and safe." },
    eg: { vi: "Ống đong đo thể tích chất lỏng; nhiệt kế đo nhiệt độ; cân đo khối lượng.",
          en: "A measuring cylinder measures volume; a thermometer measures temperature; a balance measures mass." },
    fig: [F(2, "2.2", 1)], svg: SVG_EQUIP,
    cap: C("Mỗi dụng cụ đo một thứ: ống đong đo thể tích, nhiệt kế đo nhiệt độ, cân đo khối lượng", "Each piece of equipment measures one thing: a measuring cylinder for volume, a thermometer for temperature, a balance for mass"),
    links: [L(6, "6.2", 10)] });

  T({ id: "repeat",
    term: { vi: "làm lại thí nghiệm", en: "repeat the experiment" },
    match: ["repeat the experiment", "làm lại thí nghiệm"],
    what: { vi: "Làm lại là đo lại cùng một phép đo, theo đúng cách cũ, thêm vài lần.",
            en: "Repeating means doing the same measurement again, in exactly the same way, a few more times." },
    use: { vi: "Nhờ có nhiều lần đo, em phát hiện được kết quả bất thường và tính được trung bình, nên kết quả đáng tin hơn.",
           en: "With several readings you can spot an anomalous result and work out an average, so the results are more reliable." },
    eg: { vi: "Đo thời gian rơi 3 lần: 2,6 s; 2,4 s; 2,5 s.",
          en: "Timing a fall 3 times: 2.6 s, 2.4 s, 2.5 s." },
    svg: SVG_REPEAT,
    cap: C("Làm lại cùng một phép đo 3 lần, theo đúng một cách: các kết quả gần nhau thì đáng tin hơn", "Do the same measurement 3 times in exactly the same way: results that are close together are more reliable"),
    links: [L(8, "8.3", 9)] });

  T({ id: "average",
    term: { vi: "giá trị trung bình", en: "average (mean)" },
    match: ["average", "trung bình", "giá trị trung bình"],
    what: { vi: "Giá trị trung bình là một con số đại diện cho cả nhóm số đo lặp lại.",
            en: "The average (mean) is one number that represents a set of repeated readings." },
    use: { vi: "Tính trung bình giúp giảm ảnh hưởng của những sai số nhỏ. Cộng các số đo rồi chia cho số lần đo; bỏ kết quả bất thường ra trước.",
           en: "It reduces the effect of small errors. Add the readings and divide by how many there are; leave out any anomalous result first." },
    eg: { vi: "(4 + 5 + 6) ÷ 3 = 5.", en: "(4 + 5 + 6) ÷ 3 = 5." },
    svg: SVG_AVERAGE,
    cap: C("Ba lần đo 4, 5 và 6: đường nét đứt là giá trị trung bình 5", "Three readings 4, 5 and 6: the dashed line is the average (mean), 5"),
    links: [L(8, "8.3", 9), X(8, "8.3")] });

  T({ id: "anomalous",
    term: { vi: "kết quả bất thường", en: "anomalous result" },
    match: ["anomalous", "anomaly", "bất thường"],
    what: { vi: "Kết quả bất thường là một kết quả không khớp với quy luật của các kết quả khác.",
            en: "An anomalous result is a result that does not fit the pattern of the other results." },
    use: { vi: "Hãy kiểm tra và đo lại nếu được; không tính nó vào giá trị trung bình và bỏ qua khi vẽ đường phù hợp nhất.",
           en: "Check it and repeat it if you can; leave it out of averages and ignore it when drawing a line of best fit." },
    eg: { vi: "Các lần đo 2,0; 2,1; 5,3; 2,0 – số 5,3 là bất thường. Trên đồ thị, đó là điểm nằm lệch xa đường thẳng.",
          en: "Readings 2.0, 2.1, 5.3, 2.0 – the 5.3 is anomalous. On a graph it is the point far from the line." },
    svg: SVG_ANOM,
    cap: C("Một điểm nằm lệch xa đường của các điểm khác là kết quả bất thường", "One point far away from the line of the other points is an anomalous result"),
    links: [X(8, "8.3"), X(6, "6.2")] });

  T({ id: "graph",
    term: { vi: "đồ thị", en: "graph" },
    match: ["graph", "đồ thị"],
    what: { vi: "Đồ thị là hình vẽ cho thấy một đại lượng thay đổi thế nào theo một đại lượng khác; mỗi điểm là một kết quả.",
            en: "A graph is a drawing that shows how one quantity changes with another; each point is one result." },
    use: { vi: "Đồ thị giúp nhìn ra xu hướng, phát hiện kết quả bất thường và đọc giá trị nằm giữa các lần đo.",
           en: "It helps you see the trend, spot anomalous results and read values between your measurements." },
    eg: { vi: "Đặt thứ em thay đổi trên trục ngang, thứ em đo trên trục dọc.",
          en: "Put what you changed on the horizontal axis and what you measured on the vertical axis." },
    fig: [F(2, "2.2", 5), F(7, "7.4", 6)],
    links: [L(2, "2.2", 9), X(6, "6.2")] });

  T({ id: "axis",
    term: { vi: "trục (của đồ thị)", en: "axis (of a graph)" },
    match: ["axis", "axes", "x-axis", "trục", "trục x", "trục dọc", "trục ngang"],
    what: { vi: "Trục là đường thẳng có chia số ở cạnh đồ thị: trục ngang (trục x) ở dưới, trục dọc (trục y) bên trái.",
            en: "An axis is a numbered line along the edge of a graph: the horizontal (x) axis along the bottom, the vertical (y) axis up the side." },
    use: { vi: "Mỗi trục cho biết một đại lượng; ghi tên đại lượng kèm đơn vị, ví dụ 'thời gian (s)'.",
           en: "Each axis shows one quantity; label it with the quantity and its unit, e.g. 'time in s'." },
    eg: { vi: "Trục ngang: khoảng cách (m). Trục dọc: thời gian (s).",
          en: "Horizontal axis: distance in m. Vertical axis: time in s." },
    fig: [F(2, "2.2", 5)], svg: SVG_AXIS,
    cap: C("Trục ngang cho thứ em thay đổi, trục dọc cho thứ em đo; ghi cả đơn vị", "The horizontal axis is for what you change, the vertical axis for what you measure; include the units"),
    links: [L(2, "2.2", 9), X(6, "6.2")] });

  T({ id: "scale",
    term: { vi: "thang chia (trên trục)", en: "scale (on an axis)" },
    match: ["x-axis scale", "thang chia"],
    what: { vi: "Thang chia là các con số ghi dọc theo trục, tăng đều từng bước bằng nhau.",
            en: "The scale is the numbers written along an axis, going up in equal steps." },
    use: { vi: "Chọn thang chia dễ đếm (1, 2, 5, 10…) để các điểm chiếm hơn nửa lưới, đồ thị mới rõ.",
           en: "Choose an easy scale (steps of 1, 2, 5, 10…) so the points fill more than half the grid." },
    eg: { vi: "0, 50, 100, 150… mỗi ô lớn là 50.",
          en: "0, 50, 100, 150… each big square is 50." },
    svg: SVG_SCALE,
    cap: C("Thang chia tăng đều từng bước bằng nhau: 0, 50, 100, 150…", "A scale goes up in equal steps: 0, 50, 100, 150…"),
    links: [X(6, "6.2")] });

  T({ id: "line-of-best-fit",
    term: { vi: "đường phù hợp nhất", en: "line of best fit" },
    match: ["line of best fit", "best-fit line", "best-fit straight line", "đường thẳng phù hợp nhất", "đường phù hợp nhất"],
    what: { vi: "Đường phù hợp nhất là một đường thẳng (hoặc cong) trơn, đi sát các điểm, hai bên có số điểm gần bằng nhau.",
            en: "A line of best fit is one smooth straight (or curved) line that passes close to the points, with about as many points on each side." },
    use: { vi: "Nó cho thấy xu hướng chung và giúp đọc giá trị ở giữa các điểm. Không nối từng điểm, bỏ qua điểm bất thường.",
           en: "It shows the overall trend and lets you read values between the points. Don't join dot to dot; ignore anomalous points." },
    eg: { vi: "Vẽ bằng thước một đường thẳng duy nhất xuyên qua đám điểm.",
          en: "Use a ruler to draw one straight line through the cloud of points." },
    svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" stroke="currentColor" fill="none" stroke-width="1.5">' +
      '<path d="M20 10 V95 H150"/><line x1="20" y1="92" x2="145" y2="18" stroke-dasharray="5 3"/>' +
      '<path d="M37 78 l6 6 m0 -6 l-6 6 M60 72 l6 6 m0 -6 l-6 6 M83 52 l6 6 m0 -6 l-6 6 M106 44 l6 6 m0 -6 l-6 6 M129 22 l6 6 m0 -6 l-6 6"/></svg>',
    cap: C("Một đường thẳng trơn đi sát các điểm, không nối từng điểm", "One smooth straight line passing close to the points, not dot to dot"),
    links: [X(6, "6.2")] });

  T({ id: "trend",
    term: { vi: "xu hướng", en: "trend" },
    match: ["trend", "xu hướng"],
    what: { vi: "Xu hướng là cách các kết quả thay đổi nói chung: tăng, giảm hay giữ nguyên.",
            en: "A trend is the general way the results change: going up, going down or staying the same." },
    use: { vi: "Mô tả xu hướng giúp trả lời câu hỏi của thí nghiệm; nói rõ khi đại lượng này tăng thì đại lượng kia thay đổi thế nào.",
           en: "Describing the trend answers the investigation question; say how one quantity changes as the other increases." },
    eg: { vi: "'Khi nhiệt độ tăng, thời gian hòa tan giảm.'",
          en: "'As the temperature increases, the time to dissolve decreases.'" },
    svg: SVG_TREND,
    cap: C("Ba xu hướng: tăng, giảm và không đổi", "Three trends: going up, going down and staying the same"),
    links: [L(9, "9.3", 10)] });

  T({ id: "origin",
    term: { vi: "gốc toạ độ", en: "origin (of a graph)" },
    match: ["origin", "gốc toạ độ", "gốc tọa độ"],
    what: { vi: "Gốc toạ độ là điểm (0, 0), nơi trục ngang và trục dọc gặp nhau.",
            en: "The origin is the point (0, 0), where the horizontal and vertical axes meet." },
    use: { vi: "Nếu đường thẳng đi qua gốc toạ độ, hai đại lượng tỉ lệ thuận: gấp đôi cái này thì cái kia cũng gấp đôi.",
           en: "If a straight line goes through the origin, the two quantities are proportional: double one and the other doubles." },
    eg: { vi: "Không đi quãng đường nào thì cũng không mất thời gian: điểm (0, 0).",
          en: "No distance travelled takes no time: the point (0, 0)." },
    svg: SVG_ORIGIN,
    cap: C("Gốc toạ độ là điểm (0, 0) ở góc, nơi hai trục gặp nhau", "The origin is the point (0, 0) in the corner, where the two axes meet"),
    links: [X(6, "6.2")] });

  T({ id: "bar-chart",
    term: { vi: "biểu đồ cột", en: "bar chart" },
    match: ["bar chart", "biểu đồ cột", "biểu đồ"],
    what: { vi: "Biểu đồ cột dùng các cột tách rời; chiều cao mỗi cột cho biết giá trị của một nhóm.",
            en: "A bar chart uses separate bars; the height of each bar shows the value for one group." },
    use: { vi: "Dùng để so sánh giá trị của những thứ khác loại nhau (các vật liệu, các kim loại, các hành tinh).",
           en: "It is used to compare values for different kinds of things (materials, metals, planets)." },
    eg: { vi: "Đọc giá trị: từ đỉnh cột dóng ngang sang trục số.",
          en: "To read a value, go across from the top of the bar to the number axis." },
    fig: [F(3, "3.3", 2)],
    links: [L(3, "3.3", 4)] });

  T({ id: "model",
    term: { vi: "mô hình", en: "model" },
    match: ["model", "mô hình"],
    what: { vi: "Mô hình là một bản đơn giản (vật, hình vẽ hay chương trình máy tính) thay cho một thứ thật quá to, quá nhỏ, quá xa hay quá chậm để nghiên cứu trực tiếp.",
            en: "A model is a simpler version (an object, a drawing or a computer program) of something real that is too big, too small, too far away or too slow to study directly." },
    use: { vi: "Mô hình giúp giải thích và dự đoán. Mô hình nào cũng có hạn chế: những điểm nó không giống vật thật.",
           en: "Models help us explain and predict. Every model has limitations: ways it is not like the real thing." },
    eg: { vi: "Quả địa cầu là mô hình của Trái Đất.",
          en: "A globe is a model of the Earth." },
    fig: [F(3, "3.2", 2), F(6, "6.1", 5)],
    links: [L(3, "3.2", 10), L(8, "8.3", 3)] });
})();
