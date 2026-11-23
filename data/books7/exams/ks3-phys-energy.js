// 📝 KS3 Physics topic questions (Access Tuition) — pack "Energy transfer". Format: EXAM_GUIDE.md.
// Parts are retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Keys follow the official mark scheme.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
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
  const head = function (x, y, dx, dy, w) {
    const a = Math.atan2(dy, dx), k = w || 9;
    const p = function (d) { return r1(x - k * Math.cos(a + d)) + "," + r1(y - k * Math.sin(a + d)); };
    return "<path d='M" + p(0.4) + " L" + r1(x) + "," + r1(y) + " L" + p(-0.4) + " Z' fill='currentColor'/>";
  };
  const arrow = function (x1, y1, x2, y2, more) { return ln(x1, y1, x2, y2, more) + head(x2, y2, x2 - x1, y2 - y1); };

  // Q1: four beakers of hot water, each with a lid, a thermometer and a different wrapping (A–D)
  const BEAKERS = (function () {
    let s = SVG0(360, 150);
    const wraps = [
      "", // A: plain smooth wrap
      "<path d='M{x0},60 l50,40 M{x0},80 l30,24 M{x1},60 l-50,40 M{x1},80 l-30,24 M{x0},100 l20,16' stroke-width='0.8'/>",        // B: criss-cross
      "<path d='M{x0},64 H{x1} M{x0},72 H{x1} M{x0},80 H{x1} M{x0},88 H{x1} M{x0},96 H{x1} M{x0},104 H{x1} M{x0},112 H{x1}' stroke-width='0.6'/>",  // C: woven
      "<path d='M{x0},70 L{x1},62 M{x0},96 L{x1},84 M{x0},116 L{x1},108' stroke-width='0.8'/>"                                  // D: bands
    ];
    ["A", "B", "C", "D"].forEach(function (k, i) {
      const x = 18 + i * 86, x0 = x, x1 = x + 64;
      s += "<rect x='" + x + "' y='52' width='64' height='72' rx='14' fill='currentColor' fill-opacity='" + (0.08 + i * 0.06) + "'/>";
      s += wraps[i].split("{x0}").join(String(x0)).split("{x1}").join(String(x1));
      s += "<ellipse cx='" + (x + 32) + "' cy='52' rx='32' ry='6' fill='currentColor' fill-opacity='0.15'/>";
      s += ln(x + 40, 76, x + 58, 18, " stroke-width='3'") + "<circle cx='" + (x + 40) + "' cy='78' r='3' fill='currentColor'/>";
      s += tx(x + 32, 142, "material " + k, "middle", 11, true);
    });
    s += tx(12, 40, "lid", "start", 10) + ln(26, 42, 36, 50, " stroke-width='0.8'") + tx(330, 14, "thermometer", "end", 10);
    return s + "</svg>";
  })();

  // Q2: heat lost every second from parts of a house (roof value given)
  const HOUSE = function (title, roof) {
    let s = SVG0(340, 200);
    s += tx(170, 16, title, "middle", 12, true);
    s += "<rect x='110' y='92' width='130' height='70' fill='currentColor' fill-opacity='0.1'/><path d='M100,94 L175,46 L250,94' fill='currentColor' fill-opacity='0.18'/>";
    s += "<rect x='126' y='106' width='22' height='18'/><rect x='202' y='106' width='22' height='18'/><rect x='164' y='126' width='22' height='36'/>";
    s += arrow(212, 66, 250, 36, " stroke-width='3'") + tx(256, 32, "roof", "start", 11, true) + tx(256, 46, roof, "start", 11);
    s += arrow(128, 112, 80, 94, " stroke-width='3'") + tx(74, 80, "windows", "end", 11, true) + tx(74, 94, "1000 J", "end", 11);
    s += arrow(240, 130, 280, 130, " stroke-width='3'") + tx(286, 126, "walls", "start", 11, true) + tx(286, 140, "4000 J", "start", 11);
    s += arrow(140, 162, 106, 186, " stroke-width='3'") + tx(100, 178, "floor", "end", 11, true) + tx(100, 192, "200 J", "end", 11);
    return s + "</svg>";
  };

  // Q4: Jenny's graph — height the spring reached against distance pressed down (h = 5 d², crosses at 2, 3, 4 cm)
  const SPRING_GRAPH = (function () {
    const x0 = 60, y0 = 230, kx = 48, ky = 2.2;   // 1 cm across = 48 px; 1 cm up = 2.2 px
    let s = SVG0(340, 280);
    for (let v = 0; v <= 90; v += 2) s += ln(x0, y0 - v * ky, x0 + 5 * kx, y0 - v * ky, " stroke-width='" + (v % 10 === 0 ? 0.7 : 0.25) + "' stroke-opacity='0.6'");
    for (let d = 0; d <= 5; d += 0.2) s += ln(x0 + d * kx, y0, x0 + d * kx, y0 - 90 * ky, " stroke-width='" + (Math.abs(d - Math.round(d)) < 0.01 ? 0.7 : 0.25) + "' stroke-opacity='0.6'");
    s += ln(x0, y0, x0 + 5 * kx + 8, y0, " stroke-width='1.4'") + ln(x0, y0, x0, y0 - 90 * ky - 8, " stroke-width='1.4'");
    for (let v = 0; v <= 90; v += 10) s += tx(x0 - 6, y0 - v * ky + 4, String(v), "end", 10);
    for (let d = 0; d <= 5; d++) s += tx(x0 + d * kx, y0 + 14, String(d), "middle", 10);
    const pts = [];
    for (let d = 0; d <= 4.001; d += 0.1) pts.push(r1(x0 + d * kx) + "," + r1(y0 - 5 * d * d * ky));
    s += "<polyline points='" + pts.join(" ") + "' stroke-width='2'/>";
    [2, 3, 4].forEach(function (d) { const x = x0 + d * kx, y = y0 - 5 * d * d * ky; s += "<path d='M" + (x - 4) + "," + r1(y - 4) + " l8,8 M" + (x + 4) + "," + r1(y - 4) + " l-8,8' stroke-width='1.3'/>"; });
    s += tx(x0 + 2.5 * kx, y0 + 32, "distance the spring was pressed down (cm)", "middle", 11);
    s += tx(4, 22, "height the", "start", 11) + tx(4, 35, "spring", "start", 11) + tx(4, 48, "reached", "start", 11) + tx(4, 61, "(cm)", "start", 11);
    return s + "</svg>";
  })();

  // Q4(c): the spring moving up the rod: A at the bottom, B half way, C at the top
  const SPRING_ROD = (function () {
    let s = SVG0(240, 230);
    s += ln(100, 14, 100, 206, " stroke-width='3'") + ln(50, 208, 160, 208, " stroke-width='4'");
    const coil = function (y) { let p = "M92," + y; for (let i = 0; i < 6; i++) p += " l16,3 l-16,3"; return "<path d='" + p + "' stroke-width='1.3'/>"; };
    s += coil(18) + coil(96) + coil(170);
    s += tx(80, 30, "C", "end", 13, true) + tx(80, 108, "B", "end", 13, true) + tx(80, 186, "A", "end", 13, true);
    s += ln(126, 206, 126, 26, " stroke-dasharray='3 3' stroke-width='1'") + head(126, 22, 0, -1, 7) + head(126, 206, 0, 1, 7);
    s += tx(134, 110, "height", "start", 11) + tx(134, 124, "reached", "start", 11);
    return s + "</svg>";
  })();

  // Q5(c): the empty grid — temperature inside the model house against time, with the room temperature line
  const GRID = (function () {
    let s = SVG0(340, 250);
    for (let x = 90; x <= 330; x += 12) s += ln(x, 20, x, 210, " stroke-width='0.3' stroke-opacity='0.6'");
    for (let y = 20; y <= 210; y += 10) s += ln(90, y, 330, y, " stroke-width='0.3' stroke-opacity='0.6'");
    s += ln(90, 210, 334, 210, " stroke-width='1.4'") + ln(90, 210, 90, 12, " stroke-width='1.4'") + tx(84, 214, "0", "end", 10);
    s += ln(90, 172, 330, 172, " stroke-width='2' stroke-dasharray='8 6'");
    s += tx(4, 92, "temperature", "start", 10) + tx(4, 104, "inside the", "start", 10) + tx(4, 116, "model house", "start", 10) + tx(4, 128, "(°C)", "start", 10);
    s += tx(4, 168, "room", "start", 10) + tx(4, 180, "temperature", "start", 10);
    s += tx(210, 228, "time after switching", "middle", 10) + tx(210, 241, "the lamp off (minutes)", "middle", 10);
    return s + "</svg>";
  })();

  const MSL = [T("nhiều nhất", "most"), T("một phần (vừa)", "some"), T("ít nhất", "least")];
  const BOXW = [T("hoá năng", "chemical"), T("điện năng", "electrical"), T("thế năng hấp dẫn", "gravitational"), T("động năng", "kinetic"), T("quang năng (ánh sáng)", "light"), T("âm thanh", "sound"), T("nhiệt năng", "thermal")];

  ex.parts.push({ id: "energy", order: 4, title: T("Truyền năng lượng", "Energy transfer"),
    paper: T("Bỏ câu 3(a) (vị trí công tắc trong mạch song song), 3(b) (kính lọc màu đỏ) (ngoài chương trình lớp 7), và 6(b) (đọc dạng sóng âm trên máy hiện sóng – trùng với câu 7(b) của phần Âm thanh).",
      "Skipped Q3(a) (switch positions in a parallel circuit), Q3(b) (a red colour filter) (beyond Stage 7), and Q6(b) (reading sound waves on an oscilloscope – the same as Q7(b) in the Sound part)."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "ENTQ1", topic: T("Thử độ giữ ấm của vải «Wellwarm»", "Testing how well 'Wellwarm' keeps things warm"),
      stim: [TXT("Một công ty làm ra loại vải mới «Wellwarm» và muốn dùng nó để may áo khoác. Một nhà khoa học thử xem «Wellwarm» cách nhiệt cho cốc nước nóng tốt thế nào: bà thử «Wellwarm» và ba loại vải khác, mỗi cốc quấn một loại vải, rồi ghi nhiệt độ của nước lúc đầu và sau 20 phút.",
        "A company has made a new material called 'Wellwarm' for coats. A scientist tested how well it insulated a beaker of hot water: she tested 'Wellwarm' and three other materials, wrapping each beaker in a different one, and recorded the water temperature at the start and 20 minutes later."),
        SVG(BEAKERS, "Bốn cốc nước nóng có nắp và nhiệt kế, quấn bốn loại vải A, B, C, D.", "Four beakers of hot water with lids and thermometers, wrapped in materials A, B, C and D.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Biến độc lập (thứ nhà khoa học cố ý thay đổi) là gì?", "(a)(i) What was the independent variable that the scientist changed?"),
        think: [T("Giữa bốn cốc, điều gì khác nhau do chính nhà khoa học chọn?", "Between the four beakers, what is different because the scientist chose it?"),
          T("Biến độc lập là thứ ta thay đổi, biến phụ thuộc là thứ ta đo.", "The independent variable is what you change; the dependent variable is what you measure.")],
        links: [X(8, "8.3"), L(8, "8.3", 4)],
        answer: A("Loại vải quấn quanh cốc.", "The type of material wrapped round the beaker.",
          "Mở rộng 8.3: biến độc lập là thứ ta cố ý thay đổi. Mỗi cốc được quấn một loại vải khác nhau – đó là thứ duy nhất nhà khoa học thay đổi.",
          "Going further 8.3: the independent variable is what you deliberately change. Each beaker was wrapped in a different material – that is the one thing she changed."),
        scheme: [S("loại vải (vật liệu) quấn quanh cốc", "the (type of) material / fabric", ["material", "fabric", "vải", "vật liệu", "chất liệu"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Biến phụ thuộc (thứ nhà khoa học đo) là gì?", "(a)(ii) What was the dependent variable that the scientist measured?"),
        think: [T("Nhà khoa học dùng dụng cụ nào trong mỗi cốc? Dụng cụ đó đo đại lượng gì?", "Which instrument is in each beaker? What does it measure?"),
          T("Đo lúc nào? Chỉ nói «nhiệt độ lúc đầu» là chưa đủ.", "Measured when? 'The temperature at the start' alone is not enough.")],
        links: [X(8, "8.3"), L(3, "3.5", 4)],
        answer: A("Nhiệt độ của nước sau 20 phút (hoặc độ giảm nhiệt độ).", "The temperature of the water after 20 minutes (or the change in temperature).",
          "Mở rộng 8.3: biến phụ thuộc là thứ ta đo. Nhiệt kế trong mỗi cốc đo nhiệt độ nước; kết quả quan trọng là nhiệt độ sau 20 phút – cho biết bao nhiêu nhiệt năng đã thoát ra (bài 3.5, ý 5).",
          "Going further 8.3: the dependent variable is what you measure. The thermometer measures the water temperature; the result that matters is the temperature after 20 minutes – it shows how much thermal energy escaped (lesson 3.5, idea 5)."),
        scheme: [S("nhiệt độ của nước (sau 20 phút) / độ thay đổi nhiệt độ", "the temperature (after 20 minutes) / the temperature change", ["temperature", "how hot", "nhiệt độ", "nóng"])] },
      { id: "b1", marks: 1, stim: [{ type: "table", caption: T("Nhiệt độ của nước (°C) trong cốc được quấn", "Temperature of the water (°C) wrapped in"),
          head: [T("thời gian (phút)", "time (minutes)"), "material A", "material B", "material C", "material D"], rows: [[0, 60, 60, 60, 60], [20, 34, 40, 38, 36]], rowHead: true }],
        ask: T("(b)(i) Nhà khoa học nói «Wellwarm» là chất cách nhiệt tốt nhất. «Wellwarm» là vải nào?", "(b)(i) The scientist said 'Wellwarm' is the best insulator. Which material was 'Wellwarm'?"),
        fields: [mc("", ["A", "B", "C", "D"], 1)],
        think: [T("Cả bốn cốc bắt đầu ở cùng nhiệt độ. Sau 20 phút, cốc nào còn nóng nhất?", "All four beakers start at the same temperature. After 20 minutes, which is still the hottest?"),
          T("Vải cách nhiệt tốt thì nhiệt năng thoát ra nhanh hay chậm?", "With a good insulator, does thermal energy escape quickly or slowly?")],
        links: [X(3, "3.7"), L(3, "3.5", 4)],
        answer: A("B.", "B.",
          "Mở rộng 3.7: vật liệu cách nhiệt làm chậm sự truyền nhiệt năng ra môi trường; cách nhiệt càng tốt thì sau cùng thời gian nhiệt độ càng giảm ít. Cốc B còn 40 °C – cao nhất – nên B giữ nhiệt tốt nhất.",
          "Going further 3.7: an insulator slows thermal energy escaping to the surroundings; the better it is, the less the temperature drops in the same time. Beaker B is still at 40 °C – the highest – so B kept the heat in best.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Dùng bảng kết quả để giải thích lựa chọn của em.", "(b)(ii) Use the evidence in the table to explain your choice."),
        think: [T("So sánh nhiệt độ sau 20 phút của cốc em chọn với các cốc khác – dùng từ so sánh.", "Compare your beaker's temperature after 20 minutes with the others – use a comparing word."),
          T("Chỉ chép lại «cốc đó 40 °C» là chưa đủ: con số ấy có ý nghĩa gì so với các cốc còn lại?", "Just copying '40 °C' is not enough: what does it mean compared with the other beakers?")],
        links: [X(3, "3.7"), L(3, "3.7", 3)],
        answer: A("Sau 20 phút cốc B ấm nhất (40 °C, cao hơn A, C, D) – nhiệt độ của nó giảm ít nhất (chỉ 20 °C), tức là mất ít nhiệt nhất.",
          "After 20 minutes beaker B was the warmest (40 °C, higher than A, C and D) – its temperature dropped the least (only 20 °C), so it lost the least heat.",
          "Mở rộng 3.7: cách nhiệt tốt nhất thì nhiệt độ giảm ít nhất trong cùng thời gian. Bắt đầu đều 60 °C; B giảm 20 °C, D giảm 24 °C, C giảm 22 °C, A giảm 26 °C.",
          "Going further 3.7: the best insulator gives the smallest temperature drop in the same time. All started at 60 °C; B fell 20 °C, D 24 °C, C 22 °C and A 26 °C."),
        scheme: [S("cốc B ấm nhất lúc cuối / nhiệt độ giảm ít nhất / mất ít nhiệt nhất", "B was warmest at the end / its temperature dropped the least / it lost the least heat",
          ["warmest", "hottest", "highest", "dropped the least", "least heat", "ấm nhất", "nóng nhất", "cao nhất", "giảm ít nhất", "ít nhất"])] },
      { id: "c", marks: 2, stim: [TXT("Công ty may một chiếc áo khoác từ mỗi loại vải. Một người lần lượt mặc từng áo trong một phòng lạnh và đo nhiệt độ bên trong áo trong 30 phút.",
          "The company made a coat from each of the four materials. A person wore each coat in turn in a cold room and measured the temperature inside the coat for 30 minutes.")],
        ask: T("(c) Nêu hai biến khác cần giữ nguyên để phép thử công bằng.", "(c) Write down two other variables that should be kept the same to make this a fair test."),
        think: [T("Ngoài loại vải, còn những gì có thể làm bên trong áo ấm hơn hay lạnh hơn? Nghĩ về căn phòng, chiếc áo và chính người mặc.", "Apart from the material, what else could make it warmer or colder inside the coat? Think about the room, the coat and the person."),
          T("Viết cụ thể: chỉ ghi «nhiệt độ» hay «người mặc» là chưa đủ – nhiệt độ của cái gì? điều gì về người mặc?", "Be specific: just 'temperature' or 'the person' is not enough – temperature of what? what about the person?")],
        links: [X(8, "8.3"), X(3, "3.7")],
        distinct: true,
        answer: A("Hai trong: nhiệt độ của phòng lạnh; kiểu dáng và cỡ áo (lượng vải); quần áo mặc bên trong; mức vận động của người thử (đứng yên hay đi lại).",
          "Any two of: the temperature of the cold room; the style and size of the coat (amount of material); the clothes worn underneath; how active the person is.",
          "Mở rộng 8.3: biến kiểm soát là những thứ giữ nguyên để chỉ có biến độc lập thay đổi. Ở đây, phòng lạnh hơn, áo to hơn, mặc thêm áo bên trong hay vận động nhiều đều làm nhiệt độ trong áo khác đi – nên phải giữ nguyên.",
          "Going further 8.3: control variables are kept the same so only the independent variable changes. A colder room, a bigger coat, extra clothes underneath or moving about would all change the temperature inside – so they must be kept the same."),
        scheme: [S("nhiệt độ của phòng lạnh", "the temperature of the cold room", ["room temperature", "temperature of the room", "cold room", "nhiệt độ phòng", "phòng lạnh"]),
          S("kiểu dáng / cỡ áo / lượng vải", "the style / size of the coat / amount of material", ["size", "style", "amount of material", "thickness", "cỡ", "kích thước", "kiểu", "độ dày"]),
          S("quần áo mặc bên trong", "the clothes worn underneath", ["clothes", "underclothes", "quần áo", "áo bên trong"]),
          S("mức vận động / ăn uống của người thử", "how active the person is / what they ate", ["activity", "active", "moving", "exercise", "eaten", "vận động", "đi lại", "ăn"])] },
      { id: "d", marks: 1, ask: T("(d) Nêu một việc các nhà khoa học nên làm để giữ an toàn cho người thử áo.", "(d) Write down one thing the scientists should do to keep the person testing the coats safe."),
        think: [T("Ở lâu trong phòng lạnh, cơ thể người có thể gặp nguy hiểm gì?", "Staying a long time in a cold room, what could go wrong for the body?"),
          T("Cần theo dõi điều gì, hoặc giới hạn điều gì, để tránh chuyện đó?", "What should be watched, or limited, to stop that happening?")],
        links: [L(3, "3.7", 9), X(8, "8.3")],
        answer: A("Không để thân nhiệt người thử xuống quá thấp: theo dõi người đó (nhiệt độ cơ thể, nhịp tim), không để phòng quá lạnh, có bác sĩ ở gần (hoặc kiểm tra người thử khoẻ mạnh, không dị ứng với vải).",
          "Do not let the volunteer's body temperature fall too far: monitor them (body temperature, heart rate), do not let the room get too cold, have a doctor nearby (or check they are healthy and not allergic to the material).",
          "Bài 3.7, ý 10 (thí nghiệm trà nóng): nhiệt năng truyền từ vật nóng ra môi trường lạnh hơn. Cơ thể người trong phòng lạnh cũng mất nhiệt năng như thế; mất quá nhiều thì nguy hiểm, nên cần theo dõi người thử và có giới hạn.",
          "Lesson 3.7, idea 10 (the hot-tea experiment): thermal energy moves from a hot object to colder surroundings. A body in a cold room loses thermal energy in the same way; losing too much is dangerous, so the person must be watched and limits set."),
        scheme: [S("theo dõi người thử / không để quá lạnh / có bác sĩ / kiểm tra sức khoẻ", "monitor the person / do not let them get too cold / doctor nearby / check they are healthy",
          ["monitor", "check", "too cold", "body temperature", "doctor", "heart rate", "healthy", "allergic", "theo dõi", "kiểm tra", "quá lạnh", "bác sĩ", "thân nhiệt", "sức khỏe", "sức khoẻ", "dị ứng"])] },
      { id: "e", marks: 1, ask: T("(e) Gợi ý một ưu điểm của việc dùng cảm biến nhiệt độ nối với máy ghi dữ liệu (data logger) thay cho nhiệt kế trong thí nghiệm này.", "(e) Suggest one advantage of using a temperature sensor and data logger instead of a thermometer in this experiment."),
        think: [T("Muốn đọc nhiệt kế đặt bên trong áo khoác thì người thử phải làm gì? Việc đó ảnh hưởng thế nào tới kết quả?", "To read a thermometer inside the coat, what would the person have to do? How would that affect the result?"),
          T("Máy ghi dữ liệu tự ghi số đo suốt 30 phút. Như thế có lợi gì so với một người tự đọc và ghi?", "A data logger records readings by itself for the whole 30 minutes. Why is that better than a person reading and writing them?")],
        links: [L(3, "3.6", 10), L(3, "3.7", 9)],
        answer: A("Một trong: đọc được nhiệt độ từ bên ngoài, không phải mở áo; ghi liên tục suốt thời gian thí nghiệm; không phải tự ghi chép; tránh sai sót của người đọc (chính xác hơn).",
          "Any one of: the temperature can be read from outside without opening the coat; it gives a continuous record; nobody has to write the results down; it removes human reading errors (more precise).",
          "Bài 3.6, ý 11 và bài 3.7, ý 10: đo nhiệt độ cứ mỗi phút để vẽ đồ thị. Máy ghi dữ liệu làm việc đó tự động và liên tục, không cần mở áo (mở áo sẽ làm thoát nhiệt và làm sai kết quả).",
          "Lesson 3.6, idea 11 and lesson 3.7, idea 10: measure the temperature every minute to draw a graph. A data logger does this automatically and continuously, without opening the coat (which would let heat out and spoil the result)."),
        scheme: [S("đọc từ xa, không mở áo / ghi liên tục / không cần tự ghi / tránh sai sót của người", "read from outside without opening the coat / continuous record / no need to write results / no human error",
          ["outside", "remote", "open the coat", "continuous", "all the time", "write down", "human error", "bên ngoài", "từ xa", "mở áo", "liên tục", "tự động", "sai sót"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "ENTQ2", topic: T("Nhiệt thoát ra khỏi ngôi nhà và nhiên liệu để sưởi", "Heat lost from a house and fuels for heating"),
      stim: [SVG(HOUSE("without insulation", "3400 J"), "Nhiệt năng thoát ra mỗi giây qua các phần của ngôi nhà, khi chưa cách nhiệt.", "Thermal energy lost every second through parts of the house, without insulation.")], items: [
      { id: "a", marks: 1, ask: T("(a) Nhiệt thoát ra nhiều nhất qua phần nào của ngôi nhà?", "(a) Through which part of the house is most heat lost?"),
        fields: [mc("", [T("cửa sổ (windows)", "windows"), T("mái (roof)", "roof"), T("tường (walls)", "walls"), T("sàn (floor)", "floor")], 2)],
        think: [T("Đọc bốn con số trên hình. Số nào lớn nhất?", "Read the four numbers on the drawing. Which is biggest?")],
        links: [X(3, "3.7"), L(3, "3.7", 5)],
        answer: A("Tường (walls) – 4000 J mỗi giây.", "The walls – 4000 J every second.",
          "Bài 3.7, ý 6: mỗi khi năng lượng được truyền đi, một phần nhiệt năng bị hao phí ra môi trường. Hình cho số jun thoát ra mỗi giây qua từng phần; lớn nhất là 4000 J qua tường.",
          "Lesson 3.7, idea 6: whenever energy is transferred some thermal energy is wasted to the surroundings. The drawing gives the joules lost each second through each part; the largest is 4000 J through the walls.") },
      { id: "b1", marks: 1, stim: [SVG(HOUSE("with insulation", "700 J"), "Cùng ngôi nhà sau khi một phần được cách nhiệt.", "The same house after one part has been insulated.")],
        ask: T("(b)(i) Một phần của ngôi nhà đã được cách nhiệt để giảm nhiệt thoát ra. Đó là phần nào?", "(b)(i) Part of the house has been insulated to reduce heat loss. Which part?"),
        fields: [mc("", [T("cửa sổ (windows)", "windows"), T("mái (roof)", "roof"), T("tường (walls)", "walls"), T("sàn (floor)", "floor")], 1)],
        think: [T("So từng con số ở hình trước và hình sau. Con số nào đã thay đổi?", "Compare each number before and after. Which one has changed?")],
        links: [X(3, "3.7")],
        answer: A("Mái nhà (roof).", "The roof.",
          "Mở rộng 3.7: lớp cách nhiệt trên mái nhà làm chậm sự truyền nhiệt năng ra ngoài. Chỉ có số của mái thay đổi: từ 3400 J xuống 700 J mỗi giây.",
          "Going further 3.7: insulation in the roof slows thermal energy escaping. Only the roof's number changed: from 3400 J down to 700 J every second.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Giải thích câu trả lời của em.", "(b)(ii) Explain your answer."),
        think: [T("Nói rõ con số đã đổi từ bao nhiêu thành bao nhiêu, hoặc nó tăng hay giảm.", "Say what the number changed from and to, or whether it went up or down."),
          T("Các phần khác có thay đổi không?", "Did any of the other parts change?")],
        links: [X(3, "3.7")],
        answer: A("Nhiệt thoát qua mái giảm từ 3400 J xuống chỉ còn 700 J mỗi giây, còn các phần khác giữ nguyên.", "The heat lost through the roof went down from 3400 J to only 700 J every second, while all the other parts stayed the same.",
          "Mở rộng 3.7: cách nhiệt làm chậm sự truyền nhiệt, nên phần được cách nhiệt sẽ mất ít nhiệt hơn trước. Chỉ mái có số giảm, nên chính mái được cách nhiệt.",
          "Going further 3.7: insulation slows heat transfer, so the insulated part loses less heat than before. Only the roof's number went down, so the roof was insulated."),
        scheme: [S("nhiệt mất qua mái giảm (3400 J → 700 J) / các phần khác không đổi", "the roof now loses less (3400 J → 700 J) / the others did not change", ["700", "3400", "less", "gone down", "decreas", "others", "giảm", "ít hơn", "không đổi"])] },
      { id: "c1", marks: 1, stim: [{ type: "table", caption: T("Ba nhiên liệu hoá thạch dùng để sưởi ấm", "Three fossil fuels that can heat a house"),
          head: [T("nhiên liệu", "fuel"), T("thể", "physical state"), T("năng lượng giải phóng khi đốt 1 g (J)", "energy released when 1 g is burned (J)"), T("có tạo ra nước?", "produces water?"), T("có tạo ra sulfur dioxide?", "produces sulphur dioxide?")],
          rows: [["coal", T("rắn", "solid"), 25000, T("có", "yes"), T("có", "yes")], ["oil", T("lỏng", "liquid"), 42000, T("có", "yes"), T("có", "yes")], ["methane", T("khí", "gas"), 55000, T("có", "yes"), T("không", "no")]], rowHead: true }],
        ask: T("(c)(i) Nhiên liệu nào trong bảng giải phóng ít năng lượng nhất khi đốt 1 g?", "(c)(i) Which fuel in the table releases the least energy when 1 g is burned?"),
        fields: [mc("", [T("than đá (coal)", "coal"), T("dầu (oil)", "oil"), T("khí methane", "methane")], 0)],
        think: [T("Đọc cột năng lượng. Số nhỏ nhất ở dòng nào? Trả lời bằng tên nhiên liệu, không phải bằng con số hay thể.", "Read the energy column. Which row has the smallest number? Answer with the fuel's name, not the number or the state.")],
        links: [L(3, "3.5", 3), L(3, "3.5", 1)],
        answer: A("Than đá (coal) – 25 000 J mỗi gam.", "Coal – 25 000 J per gram.",
          "Bài 3.5, ý 4: nhiên liệu như than, dầu dự trữ năng lượng hoá học; ý 2: năng lượng đo bằng jun. So cột năng lượng: 25 000 < 42 000 < 55 000, nên than đá giải phóng ít nhất.",
          "Lesson 3.5, idea 4: fuels such as coal and oil store chemical energy; idea 2: energy is measured in joules. In the energy column 25 000 < 42 000 < 55 000, so coal releases the least.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Methane có thể bị nén. Thông tin nào trong bảng cho thấy điều đó?", "(c)(ii) Methane can be compressed. Which information in the table shows this?"),
        think: [T("Chất ở thể nào thì rất dễ nén? Bảng có một cột cho biết thể của mỗi nhiên liệu.", "Which state of matter is easy to compress? One column of the table gives each fuel's state.")],
        links: [L(2, "2.1", 3), L(2, "2.1", 1)],
        answer: A("Methane là chất khí (cột «thể»).", "Methane is a gas (the 'physical state' column).",
          "Bài 2.1, ý 4: chất khí rất dễ nén; ý 2–3: chất rắn và chất lỏng không nén được. Bảng ghi methane ở thể khí.",
          "Lesson 2.1, idea 4: gases are very easy to compress; ideas 2–3: solids and liquids cannot be compressed. The table shows methane is a gas."),
        scheme: [S("methane là chất khí / cột thể", "it is a gas / the physical state", ["gas", "physical state", "state", "khí", "thể"])] },
      { id: "c3", marks: 1, ask: T("(c)(iii) Sulfur dioxide gây mưa acid. Dùng bảng để giải thích vì sao đốt methane không gây mưa acid.", "(c)(iii) Sulphur dioxide causes acid rain. Use the table to explain why burning methane does not cause acid rain."),
        think: [T("Tìm cột sulfur dioxide. Dòng methane ghi gì?", "Find the sulphur dioxide column. What does the methane row say?"),
          T("Cẩn thận cách nói: bảng cho biết methane khi cháy tạo ra gì, không nói methane chứa gì.", "Careful with wording: the table tells you what burning methane produces, not what methane contains.")],
        links: [L(8, "8.2", 9), L(3, "3.5", 3)],
        answer: A("Khi đốt, methane không tạo ra sulfur dioxide (bảng ghi «không»), mà sulfur dioxide mới là chất gây mưa acid.", "Burning methane gives off no sulphur dioxide (the table says 'no'), and sulphur dioxide is what causes acid rain.",
          "Bài 8.2, ý 10: mưa acid làm thay đổi pH của ao hồ. Đề cho biết sulfur dioxide gây mưa acid; cột sulfur dioxide ghi «không» ở dòng methane, nên đốt methane không gây mưa acid.",
          "Lesson 8.2, idea 10: acid rain changes the pH of lakes. The paper says sulphur dioxide causes acid rain; the sulphur dioxide column says 'no' for methane, so burning it does not cause acid rain."),
        scheme: [S("đốt methane không tạo ra sulfur dioxide", "no sulphur dioxide is given off when it burns", ["no sulphur", "no sulfur", "does not produce", "not given off", "says no", "không tạo", "không sinh", "không có sulfur", "ghi không"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "ENTQ3", topic: T("Đèn xe đạp chạy bằng máy phát điện (dynamo)", "Bicycle lamps powered by a dynamo"),
      stim: [TXT("Xe đạp của Nina có đèn trước và đèn sau. Nina thay pin bằng một máy phát điện nhỏ (dynamo): khi Nina đạp, bánh sau làm máy phát quay. Đề cho một khung từ (dịch kèm): chemical (hoá năng), electrical (điện năng), gravitational (thế năng hấp dẫn), kinetic (động năng), light (ánh sáng), sound (âm thanh), thermal (nhiệt năng).",
        "Nina's bicycle has a front lamp and a rear lamp. She replaces the battery with a small generator (a dynamo): when she pedals, the back wheel turns the generator. The paper gives a word box: chemical, electrical, gravitational, kinetic, light, sound, thermal.")], items: [
      { id: "c1", marks: 1, ask: T("(c) «Khi Nina đạp, năng lượng … trong cơ bắp được chuyển thành động năng.» Điền từ.", "(c) 'As Nina pedals, … energy in her muscles is changed to kinetic energy.' Fill the gap."),
        fields: [mc("", BOXW, 0)],
        think: [T("Cơ bắp lấy năng lượng từ đâu? Năng lượng đó được dự trữ ở dạng nào?", "Where do muscles get their energy from? In what store is that energy kept?")],
        links: [L(3, "3.6", 2), L(3, "3.5", 3)],
        answer: A("chemical (hoá năng).", "chemical.",
          "Bài 3.6, ý 3: đi lên cầu thang – hoá năng từ thức ăn chuyển thành động năng; bài 3.5, ý 4: hoá năng được dự trữ trong thức ăn. Cơ bắp của Nina dùng năng lượng hoá học từ thức ăn.",
          "Lesson 3.6, idea 3: climbing stairs – chemical energy from food becomes kinetic energy; lesson 3.5, idea 4: chemical energy is stored in food. Nina's muscles use chemical energy from food.") },
      { id: "c2", marks: 1, ask: T("«Khi máy phát quay, động năng được chuyển thành năng lượng … có ích trong dây dẫn.»", "'When the generator turns, kinetic energy is changed to useful … energy in the wires.'"),
        fields: [mc("", BOXW, 1)],
        think: [T("Máy phát điện làm ra thứ gì chạy trong dây dẫn tới đèn?", "What does a generator make that flows along the wires to the lamp?")],
        links: [L(3, "3.6", 3), L(3, "3.5", 6)],
        answer: A("electrical (điện năng).", "electrical.",
          "Bài 3.6, ý 4: trong nhà máy điện, động năng (của tua-bin) → điện năng; bài 3.5, ý 7: điện là một cách truyền năng lượng. Máy phát của xe đạp cũng đổi động năng thành điện năng chạy trong dây.",
          "Lesson 3.6, idea 4: in a power station kinetic energy (of the turbine) → electrical energy; lesson 3.5, idea 7: electricity is a way energy is transferred. The bicycle generator also changes kinetic energy into electrical energy in the wires.") },
      { id: "c3", marks: 1, ask: T("«Năng lượng trong dây dẫn được chuyển thành năng lượng … có ích ở bóng đèn.»", "'This energy in the wires is changed to useful … energy in the bulb.'"),
        fields: [mc("", BOXW, 4)],
        think: [T("Người ta lắp đèn xe đạp để làm gì? Đó chính là phần năng lượng có ích.", "Why do people fit lamps to a bicycle? That is the useful energy.")],
        links: [L(9, "9.5", 7), L(3, "3.7", 0)],
        answer: A("light (ánh sáng).", "light.",
          "Bài 9.5, ý 8: đèn đổi điện năng thành năng lượng ánh sáng và nhiệt năng; bài 3.7, ý 1: phần năng lượng có ích là phần ta muốn. Với đèn xe, phần có ích là ánh sáng.",
          "Lesson 9.5, idea 8: a lamp changes electrical energy into light and thermal energy; lesson 3.7, idea 1: the useful part is what we want. For a bicycle lamp that is light.") },
      { id: "c4", marks: 1, ask: T("«Khi đèn sáng, một phần năng lượng ở bóng đèn bị hao phí dưới dạng năng lượng …»", "'When the lamps are on, some of the energy in the bulb is wasted as … energy.'"),
        fields: [mc("", BOXW, 6)],
        think: [T("Chạm vào một bóng đèn sợi đốt đang sáng thì thấy thế nào?", "What do you feel if you touch a filament bulb that is on?"),
          T("Mỗi lần năng lượng được chuyển hoá, dạng hao phí nào luôn xuất hiện?", "Every time energy is changed, which wasted form always appears?")],
        links: [L(3, "3.7", 5), L(9, "9.5", 7)],
        answer: A("thermal (nhiệt năng). (Đáp án không nhận «heat» vì đề yêu cầu chọn từ trong khung.)", "thermal. ('heat' does not score: the word must come from the box.)",
          "Bài 3.7, ý 6: mỗi khi năng lượng được chuyển hoá hay truyền đi, một phần nhiệt năng bị hao phí và tiêu tán; bài 9.5, ý 8: bóng đèn cho ra cả ánh sáng và nhiệt năng.",
          "Lesson 3.7, idea 6: every time energy is changed or transferred some thermal energy is wasted and dissipated; lesson 9.5, idea 8: a bulb gives out light and thermal energy.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "ENTQ4", topic: T("Lò xo bật lên dọc theo một thanh gỗ", "A spring jumping up a wooden rod"),
      stim: [TXT("Jenny lồng một lò xo vào một thanh gỗ thẳng đứng, ấn lò xo xuống 2 cm rồi thả tay và đo độ cao lò xo bật lên. Jenny làm lại nhiều lần, mỗi lần ấn lò xo xuống nhiều hơn. Kết quả ở đồ thị.",
        "Jenny put a spring over an upright wooden rod, pressed it down 2 cm, let go and measured the height it reached. She repeated this, pressing the spring down further each time. Her results are on the graph."),
        SVG(SPRING_GRAPH, "Đồ thị của Jenny: độ cao lò xo đạt được theo khoảng ấn xuống.", "Jenny's graph: the height the spring reached against how far it was pressed down.")], items: [
      { id: "a", marks: 1, ask: T("(a) Dùng đồ thị, hoàn thành bảng: độ cao lò xo đạt được khi ấn xuống 2 cm, 3 cm và 4 cm.", "(a) Use the graph to complete the table: the height reached when the spring was pressed down 2 cm, 3 cm and 4 cm."),
        fields: [num("2 cm →", 20, 1, "cm"), num("3 cm →", 45, 1, "cm"), num("4 cm →", 80, 1, "cm")],
        think: [T("Từ một giá trị trên trục ngang, đi thẳng lên tới đường cong (chỗ có dấu ×), rồi đi ngang sang trục đứng.", "From a value on the bottom axis go straight up to the curve (where the × is), then across to the side axis."),
          T("Mỗi ô nhỏ trên trục đứng là bao nhiêu cm? Đếm ô cẩn thận khi điểm không nằm đúng vạch đậm.", "How many cm is one small square on the side axis? Count carefully when the point is not on a bold line.")],
        links: [L(3, "3.6", 11), L(3, "3.1", 11)],
        answer: A("2 cm → 20 cm; 3 cm → 45 cm (chấp nhận 46); 4 cm → 80 cm.", "2 cm → 20 cm; 3 cm → 45 cm (46 accepted); 4 cm → 80 cm.",
          "Bài 3.6, ý 12 và bài 3.1, ý 12: đọc đồ thị bằng cách đi từ trục ngang lên đường đồ thị rồi sang trục đứng. Trục đứng mỗi vạch đậm là 10 cm, mỗi ô nhỏ 2 cm: các dấu × nằm ở 20, giữa 40 và 50 (45), và 80.",
          "Lesson 3.6, idea 12 and lesson 3.1, idea 12: read a graph by going up from the bottom axis to the line and across to the side axis. On the side axis each bold line is 10 cm and each small square 2 cm: the crosses are at 20, half way between 40 and 50 (45), and 80.") },
      { id: "b", marks: 1, ask: T("(b) Jenny nói: «Nếu ấn lò xo xuống gấp đôi thì độ cao nó đạt được cũng gấp đôi.» Kết quả cho thấy Jenny sai như thế nào?", "(b) Jenny said: 'If I double the distance I press the spring down, the height will also double.' How do the results show she was wrong?"),
        think: [T("Tìm hai khoảng ấn mà một khoảng gấp đôi khoảng kia. Độ cao tương ứng gấp mấy lần?", "Find two press distances where one is double the other. How many times bigger is the matching height?"),
          T("Nếu «gấp đôi thì gấp đôi», đồ thị sẽ có dạng gì? Đồ thị của Jenny có dạng đó không?", "If 'double gives double' were true, what shape would the graph be? Is Jenny's graph that shape?")],
        links: [X(3, "3.6"), L(3, "3.6", 11)],
        answer: A("Ấn 2 cm thì lò xo lên 20 cm, nhưng ấn 4 cm (gấp đôi) thì lên 80 cm – gấp bốn lần chứ không phải gấp đôi (gấp đôi phải là 40 cm). Đồ thị là đường cong, không phải đường thẳng.",
          "Pressed 2 cm it reached 20 cm, but pressed 4 cm (double) it reached 80 cm – four times as high, not double (double would be 40 cm). The graph is a curve, not a straight line.",
          "Mở rộng 3.6: nén lò xo càng nhiều thì nó dự trữ càng nhiều năng lượng và bay càng cao – nhưng không theo tỉ lệ «gấp đôi – gấp đôi». Số liệu: 2 cm → 20 cm, 4 cm → 80 cm, tức gấp 4 lần.",
          "Going further 3.6: the more a spring is squashed, the more energy it stores and the higher it jumps – but not 'double gives double'. Data: 2 cm → 20 cm, 4 cm → 80 cm, which is 4 times as high."),
        scheme: [S("dẫn số liệu: ấn gấp đôi (2 → 4 cm) thì độ cao gấp bốn (20 → 80 cm) / đồ thị cong, không thẳng", "uses data: doubling the press (2 → 4 cm) gives four times the height (20 → 80 cm) / the graph is a curve, not straight",
          ["four times", "4 times", "80", "40", "curve", "not a straight", "not straight", "gấp bốn", "gấp 4", "đường cong", "không thẳng"])] },
      { id: "c1", marks: 1, stim: [SVG(SPRING_ROD, "Lò xo đang chuyển động ở ba vị trí: A dưới cùng, B ở giữa, C ở điểm cao nhất.", "The moving spring in three positions: A at the bottom, B half way, C at the top.")],
        ask: T("(c) Chọn từ most (nhiều nhất), some (một phần), least (ít nhất); mỗi từ dùng được nhiều lần. (i) «Khi đang chuyển động qua B, lò xo có động năng và … thế năng hấp dẫn.»", "(c) Choose from most, some, least; each word can be used more than once. (i) 'When the spring is moving at B it has kinetic energy and … gravitational potential energy.'"),
        fields: [mc("B: thế năng hấp dẫn / GPE", MSL, 1)],
        think: [T("B ở lưng chừng: lò xo đã lên cao được một đoạn nhưng chưa tới đỉnh. Thế năng hấp dẫn phụ thuộc vào điều gì?", "B is part of the way up: the spring has risen some way but not to the top. What does gravitational potential energy depend on?")],
        links: [X(3, "3.6"), L(3, "3.5", 5), L(3, "3.6", 2)],
        answer: A("some (một phần).", "some.",
          "Mở rộng 3.6: khi lò xo bay lên, động năng giảm dần và thế năng hấp dẫn tăng dần. Ở B – lưng chừng – nó có một phần động năng và một phần thế năng hấp dẫn.",
          "Going further 3.6: as the spring rises its kinetic energy falls and its gravitational potential energy rises. At B – part way up – it has some of each.") },
      { id: "c2", marks: 1, ask: T("(ii) «Khi tới C, lò xo có … thế năng hấp dẫn và … động năng.»", "(ii) 'When the spring reaches C it has … gravitational potential energy and … kinetic energy.'"),
        fields: [mc("C: thế năng hấp dẫn / GPE", MSL, 0), mc("C: động năng / kinetic", MSL, 2)],
        think: [T("C là điểm cao nhất. Ở đó lò xo dừng lại trong chốc lát hay vẫn bay nhanh?", "C is the highest point. Does the spring stop for a moment there, or is it still moving fast?")],
        links: [X(3, "3.6"), L(3, "3.6", 7)],
        answer: A("most (nhiều nhất) thế năng hấp dẫn và least (ít nhất) động năng.", "most gravitational potential energy and least kinetic energy.",
          "Mở rộng 3.6: ở điểm cao nhất lò xo dừng lại trong chốc lát – thế năng hấp dẫn lớn nhất, động năng nhỏ nhất. Bài 3.6, ý 8: khi rơi xuống, thế năng hấp dẫn lại đổi thành động năng.",
          "Going further 3.6: at the highest point the spring stops for a moment – most gravitational potential energy, least kinetic energy. Lesson 3.6, idea 8: falling back, the gravitational potential energy changes to kinetic energy again.") },
      { id: "c3", marks: 1, ask: T("(iii) «Khi dừng hẳn ở A, lò xo có … động năng và … thế năng hấp dẫn.»", "(iii) 'When the spring stops at A it has … kinetic energy and … gravitational potential energy.'"),
        fields: [mc("A: động năng / kinetic", MSL, 2), mc("A: thế năng hấp dẫn / GPE", MSL, 2)],
        think: [T("Ở A lò xo đứng yên. Vật đứng yên có động năng không?", "At A the spring is still. Does a still object have kinetic energy?"),
          T("A cao hay thấp so với B và C?", "Is A high or low compared with B and C?")],
        links: [L(3, "3.5", 2), L(3, "3.5", 5), X(3, "3.6")],
        answer: A("least (ít nhất) động năng và least (ít nhất) thế năng hấp dẫn.", "least kinetic energy and least gravitational potential energy.",
          "Bài 3.5, ý 3: động năng là năng lượng do chuyển động – lò xo dừng hẳn thì động năng ít nhất. Thế năng hấp dẫn phụ thuộc độ cao: A là chỗ thấp nhất, nên thế năng hấp dẫn cũng ít nhất.",
          "Lesson 3.5, idea 3: kinetic energy is energy due to movement – a spring that has stopped has least. Gravitational potential energy depends on height: A is the lowest place, so it has least of that too.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "ENTQ5", topic: T("Mô hình ngôi nhà: kính hai lớp hay cách nhiệt mái?", "A model house: double glazing or roof insulation?"),
      stim: [TXT("Một nhóm học sinh tìm hiểu xem kính hai lớp (double glazing) hay cách nhiệt mái giảm thoát nhiệt hiệu quả hơn. Mô hình ngôi nhà có thể lắp: cửa sổ kính một lớp; cửa sổ kính hai lớp; mái không cách nhiệt; mái có cách nhiệt. Trong nhà đặt một cảm biến nhiệt độ và một bóng đèn nhỏ làm nguồn nhiệt. Khi nhà đạt một nhiệt độ cho trước thì tắt đèn, rồi máy ghi dữ liệu ghi nhiệt độ đều đặn theo thời gian.",
        "Some pupils investigate whether double glazing or roof insulation is better at reducing heat loss. Their model house can have: a single-glazed window; a double-glazed window; a roof without insulation; a roof with insulation. A temperature sensor and a small lamp (the heat source) are inside. When the house reaches a set temperature the lamp is switched off, and a data logger records the temperature regularly over time.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Cách lắp «kính một lớp + mái không cách nhiệt» cho học sinh biết điều gì có ích cho thí nghiệm?", "(a)(i) What can the combination of single glazing and no roof insulation tell the pupils that is useful for their investigation?"),
        think: [T("Trong cách lắp này, có biện pháp giữ nhiệt nào được dùng không?", "In this combination, is any way of keeping heat in being used?"),
          T("Muốn biết một biện pháp có tác dụng hay không, ta cần so nó với cái gì?", "To know whether a method works, what do you need to compare it with?")],
        links: [X(8, "8.3"), X(3, "3.7")],
        answer: A("Nó là mốc so sánh (đối chứng): cho biết nhà mất nhiệt nhanh thế nào khi không có biện pháp cách nhiệt nào.", "It is a baseline (control) for comparison: it shows how fast the house loses heat with no extra insulation at all.",
          "Mở rộng 8.3: muốn biết một thay đổi có tác dụng gì, ta so với trường hợp không thay đổi. Mở rộng 3.7: cách nhiệt làm chậm thoát nhiệt – muốn thấy «chậm hơn» thì phải biết tốc độ mất nhiệt khi chưa cách nhiệt.",
          "Going further 8.3: to see what a change does, compare with no change. Going further 3.7: insulation slows heat loss – to see 'slower' you must know how fast heat is lost without it."),
        scheme: [S("làm mốc so sánh / đối chứng: mất nhiệt thế nào khi không cách nhiệt", "a baseline / control / comparison: heat loss with no insulation", ["baseline", "control", "compar", "no insulation", "nothing", "normally lost", "so sánh", "đối chứng", "mốc", "không cách nhiệt"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Hai cách lắp nào phải dùng để tìm ra biện pháp giữ nhiệt hiệu quả hơn?", "(a)(ii) Which two combinations must they use to find the better way of preventing heat loss?"),
        think: [T("Muốn thử riêng kính hai lớp thì mái phải thế nào? Muốn thử riêng mái cách nhiệt thì cửa sổ phải thế nào?", "To test double glazing on its own, what must the roof be like? To test roof insulation on its own, what must the window be like?"),
          T("Mỗi lần chỉ được một biện pháp giữ nhiệt – để phép thử công bằng.", "Only one heat-saving method each time – so the test is fair.")],
        links: [X(8, "8.3"), L(8, "8.3", 4)],
        answer: A("Kính hai lớp + mái không cách nhiệt; và kính một lớp + mái có cách nhiệt.", "Double glazing with a roof without insulation; and single glazing with a roof with insulation.",
          "Mở rộng 8.3: mỗi lần chỉ thay đổi một biến, các biến khác giữ nguyên. Mỗi cách lắp chỉ có đúng một biện pháp giữ nhiệt, nên nếu nhà nào nguội chậm hơn thì biết ngay nhờ biện pháp nào.",
          "Going further 8.3: change one variable at a time and keep the others the same. Each combination has exactly one heat-saving method, so whichever house cools more slowly shows which method works better."),
        scheme: [S("kính hai lớp + mái không cách nhiệt VÀ kính một lớp + mái cách nhiệt", "double glazing + uninsulated roof AND single glazing + insulated roof", ["double glazing and", "single glazing and", "without insulation", "with insulation", "kính hai lớp", "kính một lớp", "mái không", "mái có"])] },
      { id: "b", marks: 1, ask: T("(b) Học sinh dự đoán cách nhiệt mái hiệu quả hơn kính hai lớp. Kết quả nào sẽ ủng hộ dự đoán này?", "(b) The pupils predicted that roof insulation will be better than double glazing at reducing heat loss. What evidence would support this?"),
        think: [T("Sau khi tắt đèn, nhà nguội dần. Nhà cách nhiệt tốt hơn thì nguội nhanh hay chậm?", "After the lamp is switched off the house cools. Does the better-insulated house cool quickly or slowly?"),
          T("Diễn đạt bằng số đo: sau cùng một thời gian thì…? hoặc để giảm cùng một số độ thì mất…?", "Put it in measurements: after the same time…? or to fall by the same amount it takes…?")],
        links: [X(3, "3.7"), L(3, "3.7", 9)],
        answer: A("Nhà có mái cách nhiệt nguội chậm hơn: sau cùng một thời gian nhiệt độ của nó giảm ít hơn (hoặc mất nhiều thời gian hơn để giảm giữa hai nhiệt độ) so với nhà có kính hai lớp.",
          "The house with roof insulation cools more slowly: in the same time its temperature falls less (or it takes longer to fall between two temperatures) than the double-glazed house.",
          "Mở rộng 3.7: vật liệu cách nhiệt càng tốt thì sau cùng một thời gian nhiệt độ giảm càng ít. Vậy nếu mái cách nhiệt tốt hơn, nhà đó sẽ giữ ấm lâu hơn nhà kính hai lớp.",
          "Going further 3.7: the better the insulation, the less the temperature drops in the same time. So if roof insulation is better, that house stays warm longer than the double-glazed one."),
        scheme: [S("nhà cách nhiệt mái giảm nhiệt độ ít hơn / chậm hơn / lâu hơn mới nguội", "the roof-insulated house's temperature falls less / more slowly / takes longer", ["slower", "longer", "smaller", "falls less", "stays warmer", "chậm hơn", "lâu hơn", "ít hơn", "ấm hơn"])] },
      { id: "c", marks: 2, stim: [SVG(GRID, "Lưới trên đề: trục đứng là nhiệt độ trong nhà (°C), trục ngang là thời gian sau khi tắt đèn (phút); đường nét đứt là nhiệt độ phòng.", "The grid on the paper: temperature inside the model house (°C) up the side, time after switching the lamp off (minutes) along the bottom; the dashed line is room temperature.")],
        ask: T("(c) Phác dạng hai đồ thị máy ghi dữ liệu sẽ cho nếu dự đoán đúng (không cần ghi số trên trục): nét liền cho kính hai lớp, nét chấm cho cách nhiệt mái. Mô tả hình em vẽ.", "(c) Sketch the shape of the two graphs the data logger would show if the prediction is right (no scales needed): a solid line for double glazing, a dotted line for roof insulation. Describe your sketch."),
        think: [T("Lúc tắt đèn, hai nhà có cùng nhiệt độ không? Vậy hai đường bắt đầu ở đâu?", "When the lamp goes off, are both houses at the same temperature? So where do both lines start?"),
          T("Nhiệt độ trong nhà có thể xuống thấp hơn nhiệt độ phòng không? Nhớ dạng đồ thị cốc trà nóng nguội dần.", "Can the house get colder than the room? Remember the shape of the cooling hot-tea graph."),
          T("Đường nào phải dốc xuống nhanh hơn?", "Which line must drop more steeply?")],
        links: [X(3, "3.7"), L(3, "3.7", 10), L(3, "3.7", 9)],
        answer: A("Hai đường cong bắt đầu cùng một điểm cao trên trục đứng, đi xuống và cong dần, tiến sát (nhưng không cắt) đường nhiệt độ phòng. Đường liền (kính hai lớp) dốc xuống nhanh hơn đường chấm (cách nhiệt mái).",
          "Two curves starting from the same high point on the side axis, falling and levelling off towards (but not crossing) the room-temperature line. The solid line (double glazing) drops more steeply than the dotted line (roof insulation).",
          "Mở rộng 3.7: cốc trà nóng nguội nhanh lúc đầu rồi chậm dần, và thôi nguội khi bằng nhiệt độ phòng – nên đồ thị là đường cong đi xuống tiến về nhiệt độ phòng. Nhà cách nhiệt kém hơn (theo dự đoán là kính hai lớp) mất nhiệt nhanh hơn nên đường của nó dốc hơn.",
          "Going further 3.7: a hot cup of tea cools quickly at first, then more slowly, and stops at room temperature – so each graph is a falling curve that levels off at room temperature. The worse-insulated house (double glazing, by the prediction) loses heat faster, so its line is steeper."),
        scheme: [S("hai đường bắt đầu cùng nhiệt độ, đi xuống, cong dần về phía (không cắt) đường nhiệt độ phòng", "both lines start at the same temperature, fall and level off towards (not crossing) room temperature", ["same start", "same temperature", "curve", "level", "room temperature", "cùng điểm", "cùng nhiệt độ", "đường cong", "nhiệt độ phòng"]),
          S("đường liền (kính hai lớp) dốc hơn đường chấm (cách nhiệt mái)", "the solid line (double glazing) falls more steeply than the dotted line", ["steeper", "solid", "faster", "dốc hơn", "nét liền", "nhanh hơn"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "ENTQ6", topic: T("Năng lượng trong pin điện thoại", "Energy in a phone battery"),
      stim: [TXT("Jacquie có một điện thoại di động; năng lượng được dự trữ trong pin của máy. Hình trên đề vẽ pin đang được sạc bằng dây cắm vào ổ điện.",
        "Jacquie has a mobile phone; energy is stored in its battery. The paper's drawing shows the battery being charged from a socket.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Khi đang sạc, trong pin diễn ra sự chuyển hoá năng lượng nào?", "(a)(i) Which energy transfer takes place in the battery while it is being charged?"),
        fields: [mc("", [T("hoá năng → âm thanh", "chemical to sound"), T("âm thanh → nhiệt năng", "sound to thermal"), T("điện năng → hoá năng", "electrical to chemical"), T("nhiệt năng → điện năng", "thermal to electrical")], 2)],
        think: [T("Năng lượng đi vào pin qua dây sạc ở dạng nào?", "In what form does energy go into the battery through the charging lead?"),
          T("Pin cất giữ năng lượng lâu dài ở dạng nào (giống thức ăn, nhiên liệu)?", "In what store does a battery keep energy for a long time (like food and fuels)?")],
        links: [X(3, "3.5"), L(3, "3.5", 3), L(3, "3.5", 8)],
        answer: A("điện năng → hoá năng.", "electrical to chemical.",
          "Mở rộng 3.5: khi sạc pin điện thoại, điện năng được đổi thành năng lượng hoá học cất trong pin. Bài 3.5, ý 4: hoá năng được dự trữ trong pin.",
          "Going further 3.5: when you charge a phone battery, electrical energy is stored as chemical energy in the battery. Lesson 3.5, idea 4: chemical energy is stored in batteries.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Pin đã đầy, Jacquie rút dây sạc. Khi điện thoại đổ chuông, năng lượng chuyển hoá theo chuỗi nào?", "(a)(ii) The battery is full and Jacquie unplugs the phone. Which energy transfers happen when the phone rings?"),
        fields: [mc("", [T("hoá năng → điện năng → âm thanh", "chemical to electrical to sound"), T("điện năng → hoá năng → âm thanh", "electrical to chemical to sound"),
          T("động năng → điện năng → âm thanh", "kinetic to electrical to sound"), T("nhiệt năng → điện năng → âm thanh", "thermal to electrical to sound")], 0)],
        think: [T("Lúc này năng lượng bắt đầu từ kho nào trong pin?", "Where does the energy start now – which store in the battery?"),
          T("Để loa kêu, năng lượng phải đi qua mạch điện trong máy ở dạng nào trước?", "To make the speaker sound, in what form must energy first go round the phone's circuit?")],
        links: [X(3, "3.5"), L(3, "3.6", 6), L(3, "3.5", 6)],
        answer: A("hoá năng → điện năng → âm thanh.", "chemical to electrical to sound.",
          "Mở rộng 3.5: khi dùng máy, năng lượng hoá học trong pin lại được đổi thành điện năng. Bài 3.5, ý 7: điện và âm thanh là các cách truyền năng lượng – loa đổi điện năng thành âm thanh.",
          "Going further 3.5: when the phone is used, the battery's chemical energy is changed back into electrical energy. Lesson 3.5, idea 7: electricity and sound are ways energy is transferred – the speaker turns electrical energy into sound.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "ENTQ7", topic: T("Bánh đà (flywheel) – một bánh xe quay để dự trữ năng lượng", "A flywheel – a spinning wheel that stores energy"),
      stim: [TXT("Bánh đà là một bánh xe quay dùng để dự trữ năng lượng. Phải truyền năng lượng cho bánh đà thì nó mới quay.", "A flywheel is a rotating wheel used to store energy. Energy must be transferred to a flywheel to make it rotate.")], items: [
      { id: "a", marks: 1, ask: T("(a) Năng lượng của bánh đà đang quay được xếp vào loại nào?", "(a) How is the energy in the rotating flywheel classified?"),
        fields: [mc("", [T("hoá năng", "as chemical energy"), T("động năng", "as kinetic energy"), T("thế năng", "as potential energy"), T("nhiệt năng", "as thermal energy")], 1)],
        think: [T("Bánh đà dự trữ năng lượng nhờ nó đang làm gì?", "The flywheel stores energy because it is doing what?")],
        links: [L(3, "3.5", 2), L(3, "3.5", 9)],
        answer: A("Động năng.", "Kinetic energy.",
          "Bài 3.5, ý 3: động năng là năng lượng dự trữ do vật chuyển động. Bánh đà đang quay – đang chuyển động – nên năng lượng của nó là động năng (ý 10: loại này chỉ dự trữ được trong thời gian ngắn, vì bánh đà chậm dần).",
          "Lesson 3.5, idea 3: kinetic energy is stored due to movement. A spinning flywheel is moving, so its energy is kinetic (idea 10: this store lasts only a short time, as the flywheel slows down).") },
      { id: "b1", marks: 2, stim: [TXT("Bánh đà đang quay rất nhanh và không được cấp thêm năng lượng. Nó làm quay một máy phát điện nhỏ (dynamo), và điện từ máy phát làm sáng một bóng đèn. Để đèn nối cho tới khi bánh đà dừng hẳn.",
          "The flywheel is spinning fast and no more energy is supplied. It turns a dynamo, and the electricity from the dynamo lights a bulb. The bulb is left connected until the flywheel stops.")],
        ask: T("(b)(i) Không phải toàn bộ năng lượng của bánh đà tới được bóng đèn; một phần bị mất. Nêu hai nơi năng lượng bị mất và giải thích nó mất bằng cách nào.", "(b)(i) Not all the flywheel's energy reaches the bulb; some is lost. Give two places where it is lost and explain how it is lost."),
        think: [T("Đi theo đường năng lượng: trục quay của bánh đà → máy phát → dây dẫn → bóng đèn. Ở chỗ nào có cọ xát hoặc có tiếng kêu?", "Follow the energy: the flywheel's axle → the dynamo → the wires → the bulb. Where is there rubbing, or noise?"),
          T("Mỗi ý cần cả hai: NƠI mất và CÁCH mất (nóng lên, tiếng kêu). Chỉ viết «mất ra không khí dưới dạng nhiệt» là chưa đủ.", "Each mark needs both: WHERE it is lost and HOW (warming up, noise). Just 'into the air as heat' is not enough.")],
        links: [L(3, "3.7", 5), L(3, "3.7", 1), L(3, "3.7", 3)],
        distinct: true,
        answer: A("1. Ở trục (ổ bi) của bánh đà: ma sát làm nó nóng lên và kêu – năng lượng mất dưới dạng nhiệt và âm thanh. 2. Ở dây dẫn (hoặc máy phát): dây nóng lên – năng lượng mất dưới dạng nhiệt.",
          "1. At the flywheel's axle (bearings): friction makes them warm and noisy – energy lost as heat and sound. 2. In the wires (or the dynamo): they get hot – energy lost as heat.",
          "Bài 3.7, ý 2: xe máy biến một phần hoá năng thành nhiệt và âm thanh hao phí; ý 6: mỗi lần chuyển hoá đều có nhiệt năng bị hao phí và tiêu tán. Ở đây các chỗ chuyển hoá là trục quay, máy phát và dây dẫn – mỗi chỗ nóng lên (hoặc kêu) một chút.",
          "Lesson 3.7, idea 2: a motorcycle wastes some chemical energy as heat and sound; idea 6: every change wastes and dissipates some thermal energy. Here the changes happen at the axle, the dynamo and the wires – each warms up (or makes noise) a little."),
        scheme: [S("trục / ổ bi: ma sát làm nóng hoặc kêu (nhiệt, âm thanh)", "the axle / bearings: friction makes heat or sound", ["axle", "bearing", "friction", "squeak", "trục", "ổ bi", "ma sát", "kêu"]),
          S("dây dẫn hoặc máy phát nóng lên (nhiệt)", "the wires or the dynamo get hot (heat)", ["wire", "dynamo", "generator", "hot", "dây", "máy phát", "nóng"])] },
      { id: "b2", marks: 2, ask: T("(b)(ii) Làm lại thí nghiệm với một bóng đèn khác, phát ra nhiều năng lượng hơn mỗi giây. So với bóng đầu, bóng thứ hai ảnh hưởng thế nào tới chuyển động của bánh đà? Giải thích.", "(b)(ii) The experiment is repeated with a different bulb that gives out more energy each second. Compared with the first bulb, how will the second bulb affect the flywheel's motion? Explain."),
        think: [T("Bánh đà có một lượng động năng cố định và không được cấp thêm. Nếu mỗi giây lấy đi nhiều hơn thì kho đó cạn nhanh hơn hay chậm hơn?", "The flywheel has a fixed amount of kinetic energy and gets no more. If more is taken each second, does the store run out sooner or later?"),
          T("Chỉ viết «nó chậm lại» là chưa đủ – lần đầu nó cũng chậm lại. Phải so sánh.", "Just 'it slows down' is not enough – it slowed down the first time too. You must compare.")],
        links: [L(3, "3.5", 2), X(3, "3.7"), L(3, "3.6", 0)],
        answer: A("Bánh đà chậm lại nhanh hơn (quay được thời gian ngắn hơn), vì bóng thứ hai lấy năng lượng từ nó nhanh hơn – mỗi giây truyền nhiều năng lượng hơn sang bóng đèn.",
          "The flywheel slows down more quickly (it spins for a shorter time), because the second bulb takes energy from it faster – more energy is transferred to the bulb each second.",
          "Mở rộng 3.7: năng lượng không tự sinh ra cũng không mất đi, chỉ chuyển dạng. Bài 3.5, ý 3: động năng của bánh đà là kho năng lượng duy nhất ở đây. Bóng thứ hai lấy nhiều năng lượng mỗi giây hơn, nên động năng giảm nhanh hơn và bánh đà dừng sớm hơn.",
          "Going further 3.7: energy is not created or destroyed, only changed. Lesson 3.5, idea 3: the flywheel's kinetic energy is the only store here. The second bulb takes more energy each second, so the kinetic energy falls faster and the flywheel stops sooner."),
        scheme: [S("bánh đà chậm lại nhanh hơn / quay trong thời gian ngắn hơn", "it slows down more quickly / rotates for a shorter time", ["more quickly", "faster", "shorter time", "sooner", "nhanh hơn", "ngắn hơn", "sớm hơn"]),
          S("vì năng lượng được truyền sang bóng đèn nhanh hơn / nhiều hơn mỗi giây", "because energy is transferred to the bulb more quickly / more each second", ["more energy", "more quickly", "each second", "per second", "faster", "nhiều năng lượng", "mỗi giây", "nhanh hơn"])] }
    ] }
  ] });
})();
