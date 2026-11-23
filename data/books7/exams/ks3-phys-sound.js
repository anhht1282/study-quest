// KS3 Physics topic questions (source: Access Tuition "KS3 Sound", QP + official MS). One part of exam "ks3-phys".
// Retold in our own words, with thinking hints (never the answer) and links to the lesson idea / Going further box.
// Format: EXAM_GUIDE.md. Oscilloscope traces are drawn from numbers (amplitude, waves per screen) to match the paper.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const TAB = function (vi, en, head, rows) { return { type: "table", caption: T(vi, en), head: head, rows: rows }; };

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
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const THIN = " stroke-width='0.5' stroke-opacity='0.45'";
  // a wave inside a box: amp = fraction of half-height, cycles = waves across; fAmp(t)/fPh(t) let amplitude or spacing change along the screen
  const wave = function (x, y, w, h, amp, cycles, fAmp, fPh) {
    const n = Math.max(80, Math.round(cycles * 28));
    const pts = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      const a = amp * (fAmp ? fAmp(t) : 1) * (h / 2);
      const ph = fPh ? fPh(t) : cycles * t;
      pts.push(r1(x + t * w) + "," + r1(y + h / 2 - a * Math.sin(2 * Math.PI * ph)));
    }
    return "<polyline points='" + pts.join(" ") + "' stroke-width='1.4'/>";
  };
  const grid = function (x, y, w, h, nx, ny) {
    let s = "";
    for (let i = 1; i < nx; i++) s += ln(r1(x + i * w / nx), y, r1(x + i * w / nx), y + h, THIN);
    for (let j = 1; j < ny; j++) s += ln(x, r1(y + j * h / ny), x + w, r1(y + j * h / ny), THIN);
    return s;
  };
  // an oscilloscope screen with a centre line, optional grid, a wave and a letter under it
  const screen = function (x, y, w, h, amp, cycles, letter, opt) {
    const o = opt || {};
    let s = "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "'/>";
    if (o.grid) s += grid(x, y, w, h, o.grid[0], o.grid[1]);
    s += ln(x, y + h / 2, x + w, y + h / 2, " stroke-width='0.8'");
    if (amp) s += wave(x + 2, y, w - 4, h, amp, cycles, o.fAmp, o.fPh);
    if (letter) s += tx(x + w / 2, y + h + 18, letter, "middle", 14, true);
    return s;
  };

  // Q1(a): three traces A, B, C (A tall + far apart; B short + close; C tall + close)
  const Q1_TRACES = SVG0(360, 120) + screen(8, 8, 104, 82, 0.92, 2.5, "A") + screen(128, 8, 104, 82, 0.28, 10, "B") + screen(248, 8, 104, 82, 0.92, 10, "C") + "</svg>";
  // Q1(a)(iii): the same height all the way, waves closer and closer together from X to Y
  const Q1_CHIRP = SVG0(260, 110) + tx(20, 56, "X", "middle", 14, true) + tx(240, 56, "Y", "middle", 14, true) +
    screen(34, 8, 192, 92, 0.6, 12, "", { fPh: function (t) { return 6 * t + 9 * t * t; } }) + "</svg>";
  // the ear: outer ear, canal, eardrum, tiny bones, cochlea; optional wax against the eardrum
  const ear = function (label, wax) {
    let s = SVG0(300, 190);
    s += "<path d='M62,18 C22,22 10,78 24,120 C32,146 48,170 66,166 C80,162 76,146 68,138 C58,124 62,108 72,104'/>";
    s += "<path d='M56,40 C40,52 38,84 50,100' stroke-width='1'/>";
    s += "<path d='M72,104 C100,96 130,90 158,86' stroke-width='1.6'/><path d='M76,132 C104,124 132,118 160,120' stroke-width='1.6'/>";
    s += "<path d='M158,84 C164,96 166,110 162,122' stroke-width='3'/>";
    s += "<path d='M166,98 l10,-8 l8,6 l-6,10 Z M184,96 l10,-4 l4,10 l-8,4 Z M198,104 l8,2 l-2,10 l-8,-2 Z' fill='currentColor' fill-opacity='0.25' stroke-width='1'/>";
    s += "<path d='M232,118 C232,104 214,104 214,118 C214,130 236,132 238,116 C240,98 210,96 208,118 C206,140 244,142 246,114' stroke-width='1.3'/>";
    s += "<path d='M246,114 C262,100 276,92 292,90' stroke-width='1'/>";
    if (wax) s += "<path d='M150,112 C156,108 162,114 160,122 C152,124 146,120 150,112 Z' fill='currentColor' fill-opacity='0.6' stroke-width='1'/>" +
      ln(152, 120, 124, 160, " stroke-width='0.8'") + tx(120, 174, "wax", "middle", 13);
    s += ln(162, 92, 136, 50, " stroke-width='0.8'") + tx(136, 42, label, "middle", 13);
    return s + "</svg>";
  };
  // Q2: John's bar chart, A left empty for the learner (no material 65, B 58, C 50, D 35)
  const Q2_CHART = (function () {
    let s = SVG0(340, 262);
    const x0 = 56, y0 = 212, k = 2.6;   // 2.6 px per decibel
    s += grid(x0, y0 - 70 * k, 270, 70 * k, 27, 14);
    s += ln(x0, y0, x0 + 270, y0) + ln(x0, y0, x0, y0 - 70 * k - 6);
    for (let v = 0; v <= 70; v += 10) s += tx(x0 - 6, r1(y0 - v * k + 4), String(v), "end", 11) + ln(x0 - 3, r1(y0 - v * k), x0, r1(y0 - v * k));
    [[65, "no material", "added"], [0, "A"], [58, "B"], [50, "C"], [35, "D"]].forEach(function (b, i) {
      const cx = x0 + 30 + i * 54;
      if (b[0]) s += "<rect x='" + (cx - 15) + "' y='" + r1(y0 - b[0] * k) + "' width='30' height='" + r1(b[0] * k) + "' fill='currentColor' fill-opacity='0.25'/>";
      s += tx(cx, y0 + 15, b[1], "middle", 11) + (b[2] ? tx(cx, y0 + 28, b[2], "middle", 11) : "");
    });
    s += tx(x0 + 135, y0 + 44, "material", "middle", 12) + tx(4, 12, "sound level (decibels)", "start", 11);
    return s + "</svg>";
  })();
  // Q3: the dotar (round body, long neck, two strings) and four traces
  const Q3_DOTAR = SVG0(320, 110) + "<circle cx='60' cy='70' r='34' fill='currentColor' fill-opacity='0.12'/><circle cx='60' cy='70' r='18'/>" +
    "<path d='M86,56 L300,12 L304,20 L90,66'/>" + ln(40, 74, 302, 14, " stroke-width='0.8'") + ln(40, 78, 303, 18, " stroke-width='0.8'") + "</svg>";
  const Q3_TRACES = SVG0(300, 250) + screen(20, 8, 120, 90, 0.92, 11, "A") + screen(170, 8, 120, 90, 0.92, 2, "B") +
    screen(20, 130, 120, 90, 0.32, 11, "C") + screen(170, 130, 120, 90, 0.42, 2, "D") + "</svg>";
  // Q4: the alarm and its trace (height shrinks from X to Y, spacing stays the same)
  const Q4_ALARM = SVG0(330, 110) + "<rect x='40' y='34' width='210' height='44' rx='10'/><circle cx='64' cy='56' r='13'/><path d='M56,48 L72,64 M72,48 L56,64' stroke-width='1'/>" +
    tx(160, 60, "PERSONAL ALARM", "middle", 11) + ln(64, 43, 70, 16, " stroke-width='0.8'") + tx(70, 12, "diaphragm", "middle", 12) +
    ln(42, 66, 14, 92, " stroke-width='0.8'") + tx(12, 104, "lid", "start", 12) + ln(250, 50, 262, 40, " stroke-width='0.8'") +
    tx(264, 30, "cylinder of", "start", 11) + tx(264, 43, "nitrogen gas", "start", 11) + tx(264, 56, "under high", "start", 11) + tx(264, 69, "pressure", "start", 11) + "</svg>";
  const Q4_TRACE = SVG0(300, 200) + screen(20, 10, 260, 170, 0.92, 12, "", { grid: [3, 4], fAmp: function (t) { return 1 - 0.85 * t; } }) +
    tx(70, 30, "X", "middle", 14, true) + tx(212, 78, "Y", "middle", 14, true) + "</svg>";
  // Q5(b)(ii): Sylvia's trace on a 4 × 4 grid and Nasah's empty grid
  const Q5_GRIDS = SVG0(320, 150) + screen(16, 8, 128, 112, 0.88, 2, "Sylvia", { grid: [4, 4], fPh: function (t) { return 2 * t + 0.5; } }) +
    screen(176, 8, 128, 112, 0, 0, "Nasah", { grid: [4, 4] }) + "</svg>";
  // Q7(b): four traces in round screens, all to the same scale
  const round = function (cx, cy, amp, cycles, letter) {
    const r = 46;
    return "<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "'/>" + wave(cx - r + 6, cy - r, 2 * r - 12, 2 * r, amp, cycles) + tx(cx, cy + r + 18, letter, "middle", 14, true);
  };
  const Q7_TRACES = SVG0(260, 250) + round(64, 54, 0.82, 10, "P") + round(196, 54, 0.82, 1.5, "Q") + round(64, 178, 0.25, 11, "R") + round(196, 178, 0.14, 1.5, "S") + "</svg>";
  // Q9(c): three identical CRO screens with grids (A: one tall wave; B: two short waves; C: six tall waves)
  const Q9_SCREENS = SVG0(330, 130) + screen(10, 8, 90, 96, 0.9, 1, "Screen A", { grid: [9, 10] }) + screen(120, 8, 90, 96, 0.36, 2, "Screen B", { grid: [9, 10] }) +
    screen(230, 8, 90, 96, 0.9, 6, "Screen C", { grid: [9, 10] }) + "</svg>";

  const PAIR = [T("A và B", "A and B"), T("A và C", "A and C"), T("B và C", "B and C")];
  const TICK = [T("đánh dấu ✓", "tick"), T("để trống", "leave blank")];
  const HEAR = [T("nghe được", "can hear it"), T("không nghe được", "cannot hear it")];
  const PQRS = ["P", "Q", "R", "S"];
  const PUPILS = ["Sylvia", "Paul", "James"];

  ex.parts.push({ id: "sound", order: 1, title: T("Âm thanh", "Sound"),
    paper: T("Bỏ câu 4(b): áp suất chất khí – ngoài chương trình lớp 7.", "Skipped 4(b): gas pressure – beyond Stage 7."), questions: [
    // ---------------- Q1 ----------------
    { id: "SNDQ1", topic: T("Đọc hình sóng âm trên máy hiện sóng; màng nhĩ", "Reading sound waves on an oscilloscope; the eardrum"),
      stim: [SVG(Q1_TRACES, "Ba hình sóng âm A, B, C trên máy hiện sóng (cùng thang chia).", "Three sound-wave patterns A, B and C on an oscilloscope (same scale).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Hai sóng nào to bằng nhau? Chọn cặp chữ, rồi nói hình vẽ cho thấy điều đó thế nào.", "(a)(i) Which two waves have the same loudness? Choose the pair, then say how the diagrams show it."),
        fields: [mc("", PAIR, 1)],
        think: [T("Độ to của âm hiện ra ở chiều nào của sóng: chiều cao (từ đường giữa lên đỉnh) hay khoảng cách giữa các đỉnh?", "Which feature of the trace shows loudness: the height (from the middle line to a peak) or the gap between peaks?"),
          T("Đo bằng mắt chiều cao của từng sóng. Hai sóng nào cao bằng nhau, dù số sóng khác nhau?", "Compare the height of each trace. Which two are equally tall, even if the number of waves differs?")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("A và C: hai sóng cao bằng nhau (cùng biên độ).", "A and C: their waves are the same height (the same amplitude).",
          "Mở rộng 6.1: trên máy hiện sóng, sóng càng cao (biên độ càng lớn) thì âm càng to. A và C cao bằng nhau nên to bằng nhau; B thấp hơn nhiều nên nhỏ hơn.",
          "Going further 6.1: on an oscilloscope, the taller the waves (the bigger the amplitude), the louder the sound. A and C are equally tall, so they are equally loud; B is much shorter, so it is quieter.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Hai sóng nào có cùng độ cao (pitch)? Chọn cặp chữ, rồi nói hình vẽ cho thấy điều đó thế nào.", "(a)(ii) Which two waves have the same pitch? Choose the pair, then say how the diagrams show it."),
        fields: [mc("", PAIR, 2)],
        think: [T("Độ cao của âm (pitch) hiện ra qua khoảng cách giữa các đỉnh sóng – các sóng sít hay thưa.", "Pitch shows in how close together the peaks are."),
          T("Đếm số sóng trên mỗi màn hình. Hai màn hình nào có số sóng bằng nhau?", "Count the waves on each screen. Which two screens have the same number?")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("B và C: các sóng cách nhau bằng nhau (cùng số sóng trên màn hình – cùng tần số).", "B and C: the waves are the same distance apart (the same number of waves on the screen – the same frequency).",
          "Mở rộng 6.1: các sóng càng sít nhau (tần số càng cao) thì âm càng cao; hai sóng cách đều như nhau thì cùng độ cao. B và C đều có khoảng 10 sóng trên màn hình, A chỉ có hơn 2 sóng nên A trầm hơn.",
          "Going further 6.1: the closer together the waves (the higher the frequency), the higher the pitch; waves the same distance apart have the same pitch. B and C both have about 10 waves on the screen; A has only about 2½, so A is lower.") },
      { id: "a3", marks: 1, stim: [SVG(Q1_CHIRP, "Hình sóng của âm Shuli nghe, từ X đến Y.", "The pattern of the sound Shuli hears, from X to Y.")],
        ask: T("(a)(iii) Âm Shuli nghe thay đổi thế nào từ X đến Y?", "(a)(iii) Describe how the sound Shuli hears changes between X and Y."),
        think: [T("Từ X đến Y, chiều cao của sóng có đổi không? Còn khoảng cách giữa các đỉnh?", "From X to Y, does the height of the waves change? And the gap between peaks?"),
          T("Điều gì thay đổi thì tai nghe thấy đại lượng tương ứng thay đổi. Nói rõ «cao hơn» hay «thấp hơn» về cái gì.", "Whatever changes, the ear hears the matching quantity change. Say clearly 'higher' or 'lower' – and of what.")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("Độ cao (pitch) của âm tăng dần – âm càng lúc càng cao (tần số tăng); độ to giữ nguyên.", "The pitch gets higher (the frequency increases); the loudness stays the same.",
          "Mở rộng 6.1: sóng sít nhau hơn = tần số cao hơn = âm cao hơn; chiều cao sóng = độ to. Từ X đến Y các sóng sít lại dần nhưng chiều cao không đổi, nên âm cao dần mà không to hơn.",
          "Going further 6.1: waves closer together = a higher frequency = a higher pitch; the height of the waves = loudness. From X to Y the waves get closer but stay the same height, so the pitch rises while the loudness stays the same."),
        scheme: [P("độ cao (pitch) của âm tăng / tần số tăng (không chỉ nói «cao hơn»)", "the pitch gets higher / the frequency increases (not just 'it gets higher')", ["pitch", "frequency", "độ cao", "tần số", "bổng", "cao dần"])] },
      { id: "b", marks: 1, stim: [TAB("Thời gian nghe nhạc tối đa không hại tai", "Maximum listening time without damage to the ear",
          [T("độ to (decibel)", "sound level (decibels)"), T("thời gian tối đa (giờ)", "maximum time (hours)")], [[86, 8], [88, 4], [90, 2], [92, 1], [94, 0.5]])],
        ask: T("(b) Ước lượng thời gian tối đa một người có thể nghe âm 87 decibel.", "(b) Estimate the maximum time a person could listen to a sound of 87 decibels."),
        fields: [num(T("thời gian", "time"), 6, 1.5, "h")],
        think: [T("87 nằm giữa hai dòng nào của bảng? Thời gian ở hai dòng đó là bao nhiêu?", "87 lies between which two rows? What are the times in those rows?"),
          T("Một giá trị ở giữa hai dòng thì thời gian cũng nằm giữa hai thời gian đó.", "A value between two rows gives a time between their two times.")],
        links: [X(6, "6.1"), L(6, "6.1", 6)],
        answer: A("Khoảng 6 giờ (bất kì số nào từ 4,5 đến 7,5 giờ đều được).", "About 6 hours (any value from 4.5 to 7.5 hours).",
          "Mở rộng 6.1: âm càng to thì thời gian nghe an toàn càng ngắn. 87 dB nằm giữa 86 dB (8 giờ) và 88 dB (4 giờ), nên thời gian nằm giữa 4 và 8 giờ – khoảng 6 giờ.",
          "Going further 6.1: the louder the sound, the shorter the safe listening time. 87 dB is between 86 dB (8 hours) and 88 dB (4 hours), so the time is between 4 and 8 hours – about 6 hours.") },
      { id: "c", marks: 1, stim: [SVG(ear("ear drum"), "Một phần tai người; đường chỉ tới màng nhĩ.", "Part of the human ear; the line points to the ear drum.")],
        ask: T("(c) Khi âm to dần, màng nhĩ thay đổi thế nào?", "(c) What happens to the ear drum as a sound gets louder?"),
        think: [T("Sóng âm tới tai làm màng nhĩ làm gì? Âm to hơn nghĩa là sóng có gì lớn hơn?", "What does a sound wave make the eardrum do? A louder sound means which feature of the wave is bigger?"),
          T("«Dao động nhanh hơn» là chuyện của độ cao, không phải độ to. Hãy dùng từ chỉ độ lớn của dao động.", "'Vibrates faster' is about pitch, not loudness. Use a word for the size of the vibration.")],
        links: [X(6, "6.1"), L(6, "6.1", 5)],
        answer: A("Màng nhĩ dao động với biên độ lớn hơn (dao động mạnh, rộng hơn); âm quá to có thể làm thủng màng nhĩ.", "The eardrum vibrates with a bigger amplitude (larger vibrations); a very loud sound can burst it.",
          "Mở rộng 6.1: âm to hơn → màng nhĩ dao động với biên độ lớn hơn; âm cao hơn mới làm nó dao động nhanh hơn. Bài 6.1, ý 6: sóng âm làm vật khác dao động theo.",
          "Going further 6.1: a louder sound → the eardrum vibrates with a bigger amplitude; only a higher pitch makes it vibrate faster. Lesson 6.1, idea 6: a sound wave makes other things vibrate too."),
        scheme: [P("dao động với biên độ lớn hơn / dao động rộng hơn, mạnh hơn (không phải nhanh hơn)", "vibrates with a bigger amplitude / larger vibrations (not faster)", ["amplitude", "larger", "bigger", "moves more", "burst", "biên độ", "mạnh hơn", "rộng hơn", "lớn hơn", "thủng"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "SNDQ2", topic: T("Vật liệu cách âm: thí nghiệm của John", "Sound-proofing materials: John's investigation"),
      stim: [TXT("John đặt một cái chuông trong hộp, lần lượt phủ lên chuông từng vật liệu, và đặt một cảm biến âm thanh bên ngoài hộp để đo độ to (decibel).",
          "John puts a bell inside a box, covers the bell with each material in turn, and puts a sound sensor outside the box to measure the sound level (decibels)."),
        TAB("Kết quả của John", "John's results", [T("vật liệu", "material"), T("độ to (decibel)", "sound level (decibels)")],
          [[T("không phủ vật liệu", "no material added"), 65], ["A", 40], ["B", 58], ["C", 50], ["D", 35]])], items: [
      { id: "a", marks: 1, stim: [SVG(Q2_CHART, "Biểu đồ cột trên đề; cột A còn để trống.", "The bar chart on the paper; the bar for A is missing.")],
        ask: T("(a) Vẽ cột cho vật liệu A trên biểu đồ (trên giấy).", "(a) Draw the bar for material A on the chart (on paper)."),
        think: [T("Tìm số decibel của A trong bảng. Trên trục đứng, mỗi ô nhỏ ứng với bao nhiêu decibel?", "Find A's value in the table. On the vertical axis, how many decibels is one small square?")],
        links: [L(6, "6.1", 11), X(6, "6.2")],
        answer: A("Cột A cao tới đúng vạch 40 decibel (sai lệch không quá một ô nhỏ), rộng bằng các cột khác.", "A bar for A up to 40 decibels (within one small square), as wide as the other bars.",
          "Mở rộng 6.2: đọc và vẽ trên lưới phải theo đúng thang chia của trục. Bảng ghi A = 40 dB; trục chia mỗi vạch lớn 10 dB, nên đỉnh cột A nằm đúng vạch 40.",
          "Going further 6.2: plot using the axis scale exactly. The table gives A = 40 dB; each big line on the axis is 10 dB, so the top of bar A sits on the 40 line."),
        scheme: [P("đỉnh cột A ở 40 dB (±1 ô nhỏ)", "the top of bar A at 40 dB (± one small square)", ["40"])] },
      { id: "b", marks: 1, ask: T("(b) John đã thử bao nhiêu loại vật liệu?", "(b) How many types of material did John test?"),
        fields: [num("", 4)],
        think: [T("Dòng «không phủ vật liệu» có phải là một vật liệu được thử không, hay chỉ để so sánh?", "Is the 'no material added' row a material tested, or just there to compare with?")],
        links: [L(6, "6.1", 11)],
        answer: A("4 loại (A, B, C, D); dòng «không phủ vật liệu» chỉ để so sánh.", "4 (A, B, C and D); the 'no material' row is only for comparison.",
          "Bài 6.1, ý 12: một thí nghiệm âm thanh cần so sánh công bằng. Lần đo «không phủ vật liệu» chỉ để so sánh, các lần đo còn lại mới là vật liệu được thử. Bảng có A, B, C, D – bốn vật liệu.",
          "Lesson 6.1, idea 12: a sound investigation needs a fair comparison. The 'no material' reading is only there to compare with; the other readings are the materials tested. The table lists A, B, C and D – four materials.") },
      { id: "c", marks: 1, ask: T("(c) Vật liệu nào cản âm tốt nhất? Chọn chữ.", "(c) Which material was best at stopping the sound going through? Choose the letter."),
        fields: [mc("", ["A", "B", "C", "D"], 3)],
        think: [T("Vật liệu cản âm tốt thì cảm biến bên ngoài đo được âm to hay nhỏ?", "If a material stops sound well, does the sensor outside read a high or a low level?")],
        links: [L(6, "6.1", 5), X(6, "6.2")],
        answer: A("D – cảm biến chỉ đo được 35 dB, nhỏ nhất.", "D – the sensor read only 35 dB, the lowest.",
          "Bài 6.1, ý 6: sóng âm mang năng lượng âm đi qua vật; Mở rộng 6.2: vật liệu mềm, xốp hấp thụ âm. Vật liệu hấp thụ nhiều nhất để lọt ra ít âm nhất: D (35 dB).",
          "Lesson 6.1, idea 6: a sound wave carries sound energy through things; Going further 6.2: soft, foamy materials absorb sound. The one that absorbs most lets least through: D (35 dB).") },
      { id: "d", marks: 2, ask: T("(d) Hai việc nào John nên làm để phép thử công bằng? Với mỗi dòng của đề, chọn «đánh dấu» hay «để trống».", "(d) Which two things should John have done to make his test fair? For each line on the paper, choose tick or leave blank."),
        fields: [mc(T("Dùng cùng một hộp mỗi lần.", "Use the same box each time."), TICK, 0),
          mc(T("Mỗi lần nhờ một người khác ghi kết quả.", "Make sure a different person recorded the results each time."), TICK, 1),
          mc(T("Dùng cùng một vật liệu mỗi lần.", "Use the same material each time."), TICK, 1),
          mc(T("Giữ khoảng cách từ cảm biến tới chuông như nhau mỗi lần.", "Keep the distance between the sound sensor and the bell the same each time."), TICK, 0),
          mc(T("Thử mỗi vật liệu ở một phòng khác nhau.", "Test each material in a different room."), TICK, 1)],
        think: [T("Trong phép thử này, cái gì được thay đổi có chủ ý? Mọi thứ khác phải ra sao?", "In this test, what is changed on purpose? What must happen to everything else?"),
          T("Với mỗi dòng: việc đó giữ một thứ không đổi, hay lại thay đổi thêm một thứ?", "For each line: does it keep something the same, or change something extra?")],
        links: [L(6, "6.1", 11), X(6, "6.1")],
        answer: A("Đánh dấu: «dùng cùng một hộp» và «giữ khoảng cách cảm biến – chuông như nhau». Để trống ba dòng còn lại.", "Tick: 'use the same box each time' and 'keep the distance between the sound sensor and the bell the same'. Leave the other three blank.",
          "Bài 6.1, ý 12 và Mở rộng 6.1 (điện thoại dây): phép thử công bằng chỉ thay đổi một thứ – ở đây là vật liệu – và giữ mọi thứ khác như nhau. Hộp và khoảng cách đều ảnh hưởng tới số đo nên phải giữ nguyên; đổi người ghi, đổi phòng là thêm thay đổi; dùng cùng vật liệu thì không còn gì để so sánh.",
          "Lesson 6.1, idea 12 and Going further 6.1 (string telephone): a fair test changes only one thing – here the material – and keeps everything else the same. The box and the distance both affect the reading, so keep them the same; a different person or room adds changes; the same material would leave nothing to compare.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "SNDQ3", topic: T("Cây đàn dotar hai dây: độ to và độ cao", "The two-string dotar: loudness and pitch"),
      stim: [SVG(Q3_DOTAR, "Đàn dotar: thân tròn, cần đàn dài, hai dây.", "The dotar: a round body, a long neck and two strings.")], items: [
      { id: "a", marks: 1, ask: T("(a) Aftal chơi rất nhỏ. Cậu phải làm gì với dây đàn để âm to hơn?", "(a) Aftal plays very quietly. What must he do to the strings to make a louder sound?"),
        think: [T("Âm to hơn cần dây dao động thế nào: nhanh hơn hay với biên độ lớn hơn?", "A louder sound needs the strings to vibrate how: faster, or with a bigger amplitude?"),
          T("Bàn tay làm gì khác đi để dây dao động rộng hơn?", "What does his hand do differently to make the strings swing further?")],
        links: [L(6, "6.1", 1), X(6, "6.1")],
        answer: A("Gảy dây mạnh hơn, để dây dao động với biên độ lớn hơn.", "Pluck the strings harder, so they vibrate with a bigger amplitude.",
          "Bài 6.1, ý 2 (hình gõ trống: gõ mạnh hơn → dao động nhiều hơn → âm to hơn); Mở rộng 6.1: gảy dây mạnh hơn → biên độ lớn hơn → âm to hơn. Làm dây dao động nhanh hơn chỉ đổi độ cao.",
          "Lesson 6.1, idea 2 (the drum picture: hit harder → bigger vibrations → louder); Going further 6.1: pluck harder → bigger amplitude → louder. Making the string vibrate faster only changes the pitch."),
        scheme: [P("gảy (đánh) dây mạnh hơn / làm dây dao động nhiều hơn, rộng hơn", "pluck the strings harder / make them vibrate more (not more quickly)", ["harder", "pluck", "vibrate more", "move more", "mạnh hơn", "gảy", "biên độ"])] },
      { id: "b", marks: 1, ask: T("(b) Aftal lên dây căng hơn nên dây dao động nhanh hơn. Âm thay đổi thế nào? Chọn ô đúng.", "(b) Aftal tightens the strings so they vibrate more quickly. How does this affect the sound? Choose the correct box."),
        fields: [mc("", [T("Âm có độ cao thấp hơn.", "The sound has a lower pitch."), T("Âm to hơn.", "The sound is louder."), T("Âm có độ cao cao hơn.", "The sound has a higher pitch."), T("Âm nhỏ hơn.", "The sound is quieter.")], 2)],
        think: [T("Dao động nhanh hơn là nhiều dao động hơn mỗi giây. Đại lượng nào của âm tăng theo số dao động mỗi giây?", "Vibrating faster means more vibrations each second. Which quantity of a sound goes up with that?")],
        links: [L(6, "6.1", 1), X(6, "6.1")],
        answer: A("Âm có độ cao cao hơn (The sound has a higher pitch).", "The sound has a higher pitch.",
          "Mở rộng 6.1: dây căng hơn dao động nhanh hơn → tần số cao hơn → âm cao hơn. Độ to phụ thuộc biên độ, không phụ thuộc tốc độ dao động.",
          "Going further 6.1: a tighter string vibrates faster → a higher frequency → a higher pitch. Loudness depends on the amplitude, not on how fast it vibrates.") },
      { id: "c", marks: 1, ask: T("(c) Một dây to hơn dây kia nên dao động chậm hơn. Âm của dây to khác âm của dây mảnh thế nào?", "(c) One string is thicker, so it vibrates more slowly. How is its sound different from the thinner string's?"),
        think: [T("Dao động chậm hơn ảnh hưởng tới đại lượng nào của âm? Nhớ so sánh rõ ràng: dây to «... hơn» dây mảnh.", "Vibrating more slowly changes which quantity? Make a clear comparison: the thick string is '...-er' than the thin one.")],
        links: [L(6, "6.1", 1), X(6, "6.1")],
        answer: A("Âm của dây to có độ cao thấp hơn (trầm hơn, tần số thấp hơn) âm của dây mảnh.", "The sound from the thicker string has a lower pitch (lower frequency) than the thinner one.",
          "Mở rộng 6.1: dây to dao động chậm hơn → tần số thấp hơn → âm trầm hơn. Phải nói rõ là so sánh: «thấp hơn» về độ cao.",
          "Going further 6.1: a thick string vibrates more slowly → a lower frequency → a lower pitch. The answer must compare: a lower pitch."),
        scheme: [P("dây to cho âm có độ cao thấp hơn / tần số thấp hơn (có so sánh)", "the thicker string gives a lower pitch / lower frequency (a comparison)", ["lower pitch", "lower frequency", "deeper", "trầm", "thấp hơn"])] },
      { id: "d1", marks: 1, stim: [SVG(Q3_TRACES, "Hình sóng của bốn âm A, B, C, D trên máy hiện sóng.", "The patterns of four sounds A, B, C and D on an oscilloscope.")],
        ask: T("(d)(i) Âm ở hình A khác âm ở hình B thế nào?", "(d)(i) How does the sound in trace A differ from the sound in trace B?"),
        think: [T("So sánh chiều cao của hai sóng trước: có khác không? Rồi so sánh số sóng trên màn hình.", "Compare the heights first: are they different? Then compare the number of waves on each screen."),
          T("Viết câu so sánh có đại lượng: «âm A có ... cao hơn / thấp hơn».", "Write a comparison that names the quantity: 'A has a higher/lower ...'.")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("Âm A có độ cao cao hơn (tần số cao hơn) âm B; hai âm to bằng nhau.", "Sound A has a higher pitch (a higher frequency) than B; they are equally loud.",
          "Mở rộng 6.1: số sóng trên màn hình cho biết tần số – nhiều sóng hơn là âm cao hơn; chiều cao cho biết độ to. A và B cao bằng nhau, nhưng A có khoảng 11 sóng, B chỉ 2.",
          "Going further 6.1: the number of waves on the screen shows the frequency – more waves means a higher pitch; the height shows loudness. A and B are equally tall, but A has about 11 waves and B only 2."),
        scheme: [P("âm A có độ cao cao hơn / tần số cao hơn (có so sánh)", "A has a higher pitch / higher frequency (a comparison)", ["higher pitch", "higher frequency", "cao hơn", "tần số"])] },
      { id: "d2", marks: 1, ask: T("(d)(ii) Âm ở hình A khác âm ở hình C thế nào? (Xem bốn hình ở ý trên.)", "(d)(ii) How does the sound in trace A differ from the sound in trace C? (Use the four traces above.)"),
        think: [T("A và C có cùng số sóng không? Nếu có, thì khác nhau ở chiều nào của sóng?", "Do A and C have the same number of waves? If so, which feature is different?")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("Âm A to hơn âm C (biên độ lớn hơn); độ cao như nhau.", "Sound A is louder than C (a bigger amplitude); the pitch is the same.",
          "Mở rộng 6.1: chiều cao của sóng (biên độ) cho biết độ to. A và C có cùng số sóng (cùng độ cao), nhưng sóng A cao gấp khoảng ba lần nên A to hơn.",
          "Going further 6.1: the height of the waves (amplitude) shows loudness. A and C have the same number of waves (same pitch), but A's waves are about three times taller, so A is louder."),
        scheme: [P("âm A to hơn / C nhỏ hơn / A có biên độ lớn hơn", "A is louder / C is quieter / A has a bigger amplitude", ["louder", "quieter", "amplitude", "to hơn", "nhỏ hơn", "biên độ"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "SNDQ4", topic: T("Còi báo động dùng khí nitrogen", "A personal alarm that uses nitrogen gas"),
      paper: T("Bỏ ý (b): tốc độ các hạt khí va vào thành bình (áp suất chất khí) – ngoài chương trình lớp 7.", "Skipped part (b): how often gas particles hit the container (gas pressure) – beyond Stage 7."),
      stim: [TXT("Không khí có khí nitrogen. Còi báo động cá nhân của Zeena dùng khí nitrogen để tạo một âm rất to. Khí trong ống bị nén với áp suất cao hơn nhiều so với khí nitrogen trong không khí.",
          "Air contains nitrogen. Zeena's personal alarm uses nitrogen gas to make a very loud sound. The gas in the cylinder is under much higher pressure than the nitrogen in the air."),
        SVG(Q4_ALARM, "Còi báo động: nắp, màng rung (diaphragm), ống chứa khí nitrogen bị nén.", "The alarm: lid, diaphragm, and a cylinder of nitrogen gas under high pressure.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Vẽ năm hình tròn trong một ô vuông để cho thấy cách sắp xếp các hạt trong khí nitrogen (trên giấy).", "(a)(i) In a box, draw five circles to show the arrangement of particles in nitrogen gas (on paper)."),
        think: [T("Trong chất khí, các hạt ở gần nhau hay xa nhau? Có xếp thành hàng lối không?", "In a gas, are the particles close together or far apart? Are they in rows?")],
        links: [L(2, "2.1", 7), L(2, "2.1", 3)],
        answer: A("Năm hình tròn rải rác khắp ô, không chạm nhau, không xếp thành hàng.", "Five circles spread out over the box, not touching, in no pattern.",
          "Bài 2.1, ý 8: trong chất khí, các hạt ở rất xa nhau; ý 4: chất khí lấp đầy vật chứa – các hạt chuyển động hỗn loạn khắp nơi, không xếp hàng.",
          "Lesson 2.1, idea 8: in a gas the particles are far apart; idea 4: a gas fills its container – the particles move randomly everywhere, not in rows."),
        scheme: [P("các hình tròn không chạm nhau, rải rác ngẫu nhiên", "circles not touching, spread randomly", ["not touching", "far apart", "spread", "random", "không chạm", "xa nhau", "rải rác"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Khi khí bị nén ở áp suất cao, cách sắp xếp các hạt nitrogen thay đổi thế nào?", "(a)(ii) How does the arrangement of nitrogen particles change when the gas is under higher pressure?"),
        think: [T("Chất khí dễ nén. Khi nén, số hạt có thay đổi không – hay chỉ khoảng cách giữa chúng thay đổi?", "A gas is easy to squash. When squashed, does the number of particles change – or only the space between them?")],
        links: [L(2, "2.1", 3), X(2, "2.1")],
        answer: A("Các hạt ở gần nhau hơn (khoảng trống giữa chúng nhỏ đi).", "The particles are closer together (less space between them).",
          "Bài 2.1, ý 4: chất khí rất dễ nén vì giữa các hạt có nhiều khoảng trống; Mở rộng 2.1: bình gas bị nén mạnh. Nén khí là ép các hạt lại gần nhau hơn; bản thân hạt không đổi, không chuyển động nhanh hơn vì bị nén.",
          "Lesson 2.1, idea 4: a gas is easy to compress because there is a lot of space between particles; Going further 2.1: a gas bottle holds gas squeezed hard. Compressing pushes the particles closer together; the particles themselves do not change."),
        scheme: [P("các hạt ở gần nhau hơn (không chỉ «gần nhau»)", "the particles are closer together (not just 'close')", ["closer", "less space", "squashed", "gần nhau hơn", "gần hơn", "sát hơn"])] },
      { id: "c1", marks: 1, stim: [SVG(Q4_TRACE, "Hình sóng âm của còi trên máy hiện sóng, từ X đến Y.", "The alarm's sound wave on the oscilloscope, from X to Y.")],
        ask: T("(c)(i) Zeena ấn nắp, khí thoát ra làm màng rung dao động và phát âm. Từ X đến Y âm nhỏ dần. Nhìn hình, làm sao biết?", "(c)(i) Zeena presses the lid; gas escapes and makes the diaphragm vibrate. The loudness falls from X to Y. How can you tell from the graph?"),
        think: [T("Độ to hiện ra ở chiều nào của sóng? Chiều đó thay đổi thế nào từ X tới Y?", "Which feature of the wave shows loudness? How does it change from X to Y?")],
        links: [X(6, "6.1")],
        answer: A("Biên độ giảm dần: các sóng thấp dần từ X đến Y.", "The amplitude gets smaller: the waves get shorter from X to Y.",
          "Mở rộng 6.1: chiều cao sóng (biên độ) cho biết độ to. Trên hình các đỉnh sóng thấp dần từ X tới Y, nên âm nhỏ dần.",
          "Going further 6.1: the height of the waves (amplitude) shows the loudness. The peaks get lower from X to Y, so the sound gets quieter."),
        scheme: [P("biên độ / chiều cao sóng giảm dần", "the amplitude / height of the waves gets smaller", ["amplitude", "smaller", "shorter", "height", "biên độ", "thấp dần", "nhỏ dần"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Độ cao (pitch) của âm giữ nguyên từ X đến Y. Nhìn hình, làm sao biết?", "(c)(ii) The pitch stays the same from X to Y. How can you tell from the graph?"),
        think: [T("Độ cao hiện ra qua khoảng cách giữa các đỉnh. Đếm số đỉnh trong mỗi ô lớn của lưới.", "Pitch shows in the gap between peaks. Count the peaks in each big square of the grid.")],
        links: [X(6, "6.1")],
        answer: A("Các đỉnh sóng cách đều nhau suốt từ X đến Y (mỗi ô lớn có số sóng như nhau) – tần số không đổi.", "The peaks are equally spaced all the way (the same number of waves in each big square) – the frequency does not change.",
          "Mở rộng 6.1: các sóng cách đều nhau thì cùng độ cao. Dù sóng thấp dần, khoảng cách giữa các đỉnh vẫn như nhau, nên tần số và độ cao không đổi.",
          "Going further 6.1: waves the same distance apart have the same pitch. Although the waves get shorter, the gap between peaks stays the same, so the frequency and pitch do not change."),
        scheme: [P("các đỉnh cách đều / số sóng mỗi ô như nhau / tần số không đổi", "peaks equally spaced / same number of waves per square / frequency constant", ["same distance", "equally spaced", "same width", "frequency", "cách đều", "như nhau", "tần số"])] }
    ] },
    // ---------------- Q5 ----------------
    { id: "SNDQ5", topic: T("Ba bạn nhận ra một vụ nổ: tốc độ của âm", "Three pupils notice an explosion: the speed of sound"),
      stim: [TXT("Ba bạn cùng đứng cách một vụ nổ 1020 m. Sylvia bịt mắt. Paul đeo nút chống ồn (không nghe được). James vừa bịt mắt vừa đeo nút chống ồn, tựa đầu lên một cây gậy gỗ cắm xuống đất để cảm nhận rung động. Vụ nổ phát ra âm và ánh sáng cùng lúc.",
          "Three pupils stand 1020 m from an explosion. Sylvia wears a blindfold. Paul wears ear defenders. James wears a blindfold and ear defenders and rests his head on a wooden stick pushed into the ground, so he can feel vibrations. The explosion makes sound and light at the same time."),
        TAB("Tốc độ của âm trong hai vật liệu", "The speed of sound in two materials", [T("vật liệu", "material"), T("tốc độ âm (m/s)", "speed of sound (m/s)")],
          [[T("không khí", "air"), 340], [T("đất", "soil"), 3200]])], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Các bạn nhận ra vụ nổ theo thứ tự nào? Chọn tên cho thứ nhất, thứ hai, thứ ba.", "(a)(i) In which order do the pupils notice the explosion? Choose a name for first, second and third."),
        fields: [mc(T("thứ nhất", "first"), PUPILS, 1), mc(T("thứ hai", "second"), PUPILS, 2), mc(T("thứ ba", "third"), PUPILS, 0)],
        think: [T("Mỗi bạn nhận ra vụ nổ bằng gì: ánh sáng, âm qua không khí, hay rung động qua đất?", "How does each pupil notice it: by light, by sound through the air, or by vibrations through the ground?"),
          T("So tốc độ: ánh sáng nhanh hơn âm rất nhiều; âm trong đất và trong không khí – bảng cho biết gì?", "Compare speeds: light is far faster than sound; for soil and air, what does the table say?")],
        links: [X(6, "6.1"), L(6, "6.1", 7)],
        answer: A("Thứ nhất Paul (thấy ánh sáng), thứ hai James (cảm nhận rung động qua đất), thứ ba Sylvia (nghe âm qua không khí).", "First Paul (sees the light), second James (feels vibrations through the soil), third Sylvia (hears the sound through the air).",
          "Mở rộng 6.1: ánh sáng nhanh hơn âm rất nhiều (thấy chớp trước khi nghe sấm), và âm truyền nhanh hơn trong chất rắn. Bài 6.1, ý 8: âm truyền qua chất rắn. Đất 3200 m/s nhanh hơn không khí 340 m/s, nên James trước Sylvia; Paul chỉ cần ánh sáng nên là người đầu tiên.",
          "Going further 6.1: light is much faster than sound (lightning before thunder), and sound travels faster in solids. Lesson 6.1, idea 8: sound travels through solids. Soil at 3200 m/s beats air at 340 m/s, so James comes before Sylvia; Paul only needs the light, so he is first.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Tính thời gian âm truyền qua không khí tới Sylvia.", "(a)(ii) Calculate the time the sound takes to travel through the air to Sylvia."),
        fields: [num(T("thời gian", "time"), 3, 0, "s")],
        think: [T("Quãng đường = tốc độ × thời gian. Muốn tìm thời gian thì làm phép tính nào với quãng đường và tốc độ?", "Distance = speed × time. To find the time, what do you do with the distance and the speed?"),
          T("Dùng tốc độ âm trong không khí ở bảng, không dùng tốc độ trong đất.", "Use the speed in air from the table, not the speed in soil.")],
        links: [L(6, "6.2", 8), L(6, "6.1", 4)],
        answer: A("Thời gian = quãng đường ÷ tốc độ = 1020 ÷ 340 = 3 s.", "time = distance ÷ speed = 1020 ÷ 340 = 3 s.",
          "Bài 6.2, ý 9: quãng đường = tốc độ × thời gian, nên thời gian = quãng đường ÷ tốc độ. Bài 6.1, ý 5: âm trong không khí đi khoảng 343 m mỗi giây (đề làm tròn thành 340 m/s); 1020 m cần 1020 ÷ 340 = 3 giây.",
          "Lesson 6.2, idea 9: distance = speed × time, so time = distance ÷ speed. Lesson 6.1, idea 5: sound in air goes about 343 m each second (the paper rounds it to 340 m/s); 1020 m takes 1020 ÷ 340 = 3 seconds.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Nasah đứng cách 2000 m, nghe âm nhỏ hơn Sylvia. Vì sao âm đi càng xa càng nhỏ?", "(b)(i) Nasah stands 2000 m away and hears a quieter sound than Sylvia. Why does sound get quieter the further it travels?"),
        think: [T("Sóng âm mang năng lượng. Khi âm lan ra mọi hướng, năng lượng đó được chia cho một vùng rộng hay hẹp dần?", "A sound wave carries energy. As sound spreads in all directions, is that energy shared over a growing or shrinking area?"),
          T("Không khí có lấy đi một phần năng lượng âm trên đường đi không?", "Does the air take some of the sound energy on the way?")],
        links: [L(6, "6.1", 5), X(6, "6.1")],
        answer: A("Năng lượng âm toả ra trên một vùng ngày càng rộng (và một phần bị không khí hấp thụ), nên tới tai Nasah ít năng lượng hơn – biên độ nhỏ hơn.", "The sound energy spreads out over a bigger and bigger area (and some is absorbed by the air), so less reaches Nasah – a smaller amplitude.",
          "Bài 6.1, ý 6: sóng âm truyền năng lượng âm; Mở rộng 6.1: âm đi càng xa càng nhỏ vì năng lượng toả ra và bị không khí hấp thụ một phần. Ở 2000 m, năng lượng đã trải rộng hơn ở 1020 m.",
          "Lesson 6.1, idea 6: a sound wave carries sound energy; Going further 6.1: sound gets quieter with distance because the energy spreads out and some is absorbed by the air. At 2000 m the energy is spread wider than at 1020 m."),
        scheme: [P("năng lượng âm toả ra / bị không khí hấp thụ / biên độ giảm", "the energy spreads out / some is absorbed by the air / the amplitude decreases", ["spread", "absorb", "energy", "amplitude", "toả ra", "tỏa ra", "hấp thụ", "năng lượng", "biên độ"])] },
      { id: "b2", marks: 2, stim: [SVG(Q5_GRIDS, "Bên trái: sóng âm Sylvia nghe (lưới 4 × 4 ô). Bên phải: lưới trống cho âm Nasah nghe.", "Left: the sound Sylvia heard (a 4 × 4 grid). Right: an empty grid for the sound Nasah heard.")],
        ask: T("(b)(ii) Âm Nasah nghe nhỏ hơn nhưng cùng độ cao. Vẽ hình sóng của âm Nasah lên lưới bên phải (trên giấy).", "(b)(ii) Nasah's sound was quieter but had the same pitch. Draw its trace on the right-hand grid (on paper)."),
        think: [T("«Nhỏ hơn» thì đổi chiều nào của sóng? «Cùng độ cao» thì giữ nguyên điều gì?", "'Quieter' changes which feature? 'Same pitch' keeps what the same?"),
          T("Đếm: sóng của Sylvia có bao nhiêu sóng trọn vẹn trên 4 ô ngang, và cao bao nhiêu ô?", "Count: how many whole waves does Sylvia's trace have across 4 squares, and how many squares tall is it?")],
        links: [X(6, "6.1")],
        answer: A("Vẽ một sóng thấp hơn (ví dụ đỉnh chỉ cao khoảng 1 ô thay vì gần 2 ô) nhưng vẫn đúng 2 sóng trên 4 ô ngang, các đỉnh cách nhau như cũ.", "Draw a shorter wave (for example peaks about 1 square high instead of nearly 2) but still exactly 2 waves across the 4 squares, peaks the same distance apart.",
          "Mở rộng 6.1: độ to = chiều cao sóng, độ cao = khoảng cách giữa các đỉnh. Nhỏ hơn → biên độ nhỏ hơn; cùng độ cao → cùng số sóng trên màn hình như sóng của Sylvia.",
          "Going further 6.1: loudness = the height of the waves, pitch = the gap between peaks. Quieter → a smaller amplitude; same pitch → the same number of waves on the screen as Sylvia's."),
        scheme: [P("sóng có biên độ nhỏ hơn sóng của Sylvia", "a wave with a smaller amplitude than Sylvia's", ["smaller", "shorter", "lower", "amplitude", "thấp hơn", "nhỏ hơn", "biên độ"]),
          P("cùng tần số: 2 sóng trên 4 ô, các đỉnh cách nhau như cũ", "the same frequency: 2 waves across 4 squares, peaks the same distance apart", ["same frequency", "2 waves", "two waves", "same distance", "cùng tần số", "2 sóng", "hai sóng", "cách nhau"])] }
    ] },
    // ---------------- Q6 ----------------
    { id: "SNDQ6", topic: T("Màng nhĩ, ráy tai và giới hạn nghe của sinh vật", "The eardrum, ear wax and what living things can hear"),
      stim: [SVG(ear("eardrum", true), "Một phần tai người: màng nhĩ, và ráy tai (wax) đọng sát màng nhĩ.", "Part of the human ear: the eardrum, and wax lying against it.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Ta nghe được người khác nói vì sóng âm đi vào tai. Màng nhĩ làm gì khi sóng âm tới?", "(a)(i) We hear people speak because sound waves enter our ears. What do our eardrums do when sound waves reach them?"),
        think: [T("Sóng âm là các hạt không khí chuyển động tiến – lùi. Khi chúng va vào một màng mỏng căng, màng sẽ ra sao?", "A sound wave is air particles moving back and forth. When they push on a thin stretched skin, what does it do?")],
        links: [L(6, "6.1", 5), X(6, "6.1")],
        answer: A("Màng nhĩ dao động (rung tiến – lùi).", "They vibrate (move in and out).",
          "Bài 6.1, ý 6: dao động của các hạt trong sóng âm truyền sang vật khác làm vật đó dao động; Mở rộng 6.1: sóng âm làm màng nhĩ dao động, rồi dao động truyền vào tai trong.",
          "Lesson 6.1, idea 6: the vibrations of particles in a sound wave pass to other objects and make them vibrate; Going further 6.1: sound waves make the eardrum vibrate, and the vibrations pass into the inner ear."),
        scheme: [P("dao động / rung tiến – lùi (không chỉ «chuyển động»)", "vibrate / move in and out (not just 'move')", ["vibrat", "in and out", "dao động", "rung"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Đôi khi tai tiết nhiều ráy, ráy đọng sát màng nhĩ như hình. Nêu một lí do vì sao khi đó ta nghe kém.", "(a)(ii) Sometimes a lot of wax builds up against the eardrum, as shown. Give one reason why we cannot hear well then."),
        think: [T("Muốn nghe, màng nhĩ phải làm được gì? Một lớp sáp dính vào màng có cản việc đó không?", "To hear, what must the eardrum be able to do? Does a lump of wax stuck to it get in the way?"),
          T("Hoặc nghĩ theo đường đi của âm: sóng âm có tới được màng nhĩ một cách trọn vẹn không?", "Or follow the sound's path: can the sound wave reach the eardrum fully?")],
        links: [X(6, "6.1"), L(6, "6.1", 8)],
        answer: A("Ráy tai chặn (hấp thụ) sóng âm nên âm khó tới màng nhĩ, và làm màng nhĩ khó dao động / dao động ít hơn.", "The wax blocks (absorbs) the sound waves so they do not reach the eardrum well, and it stops the eardrum vibrating freely / it vibrates less.",
          "Mở rộng 6.1: ráy tai đọng sát màng nhĩ chặn âm và làm màng nhĩ khó dao động. Bài 6.1, ý 9: muốn nghe được phải có dao động – màng nhĩ không dao động tốt thì nghe kém.",
          "Going further 6.1: wax against the eardrum blocks sound and makes it hard for the eardrum to vibrate. Lesson 6.1, idea 9: hearing needs a vibration – if the eardrum cannot vibrate well, we hear badly."),
        scheme: [P("ráy chặn / hấp thụ âm, hoặc làm màng nhĩ khó dao động / dao động ít hơn", "the wax blocks / absorbs the sound, or stops the eardrum vibrating / it vibrates less", ["block", "absorb", "stops", "vibrate less", "chặn", "hấp thụ", "khó dao động", "ít hơn"])] },
      { id: "b1", marks: 1, stim: [TAB("Tần số thấp nhất và cao nhất mà năm sinh vật nghe được", "Lowest and highest frequencies five living things can hear",
          [T("sinh vật", "living thing"), T("tần số thấp nhất (Hz)", "lowest frequency (Hz)"), T("tần số cao nhất (Hz)", "highest frequency (Hz)")],
          [[T("người", "human"), 20, "20 000"], [T("chim sẻ", "sparrow"), 300, "20 000"], [T("chó", "dog"), 20, "45 000"], [T("mèo", "cat"), 20, "64 000"], [T("thỏ", "rabbit"), 300, "42 000"]])],
        ask: T("(b)(i) Ba sinh vật nào KHÔNG nghe được âm 43 000 Hz? Với mỗi sinh vật, chọn nghe được hay không.", "(b)(i) Which three living things cannot hear a frequency of 43 000 Hz? For each one, choose whether it can hear it."),
        fields: [mc(T("người", "human"), HEAR, 1), mc(T("chim sẻ", "sparrow"), HEAR, 1), mc(T("chó", "dog"), HEAR, 0), mc(T("mèo", "cat"), HEAR, 0), mc(T("thỏ", "rabbit"), HEAR, 1)],
        think: [T("Một sinh vật nghe được 43 000 Hz khi 43 000 nằm giữa tần số thấp nhất và cao nhất của nó. Xem cột «cao nhất».", "A living thing can hear 43 000 Hz if it lies between its lowest and highest frequency. Look at the 'highest' column.")],
        links: [X(6, "6.1")],
        answer: A("Không nghe được: người (cao nhất 20 000 Hz), chim sẻ (20 000 Hz), thỏ (42 000 Hz). Chó (45 000 Hz) và mèo (64 000 Hz) nghe được.", "Cannot hear it: human (highest 20 000 Hz), sparrow (20 000 Hz) and rabbit (42 000 Hz). The dog (45 000 Hz) and cat (64 000 Hz) can.",
          "Mở rộng 6.1: tai người nghe được khoảng 20 Hz đến 20 000 Hz; âm cao hơn là siêu âm, một số động vật nghe được. 43 000 Hz cao hơn giới hạn trên của người, chim sẻ và thỏ.",
          "Going further 6.1: human ears hear about 20 Hz to 20 000 Hz; higher sounds are ultrasound, which some animals hear. 43 000 Hz is above the top limit of the human, the sparrow and the rabbit.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Theo bảng, sinh vật nào nghe được khoảng tần số rộng nhất?", "(b)(ii) From the table, which living thing can hear the biggest range of frequencies?"),
        fields: [mc("", [T("người", "human"), T("chim sẻ", "sparrow"), T("chó", "dog"), T("mèo", "cat"), T("thỏ", "rabbit")], 3)],
        think: [T("Khoảng tần số = tần số cao nhất − tần số thấp nhất. Tính cho từng sinh vật rồi so sánh.", "Range = highest frequency − lowest frequency. Work it out for each and compare.")],
        links: [X(6, "6.1")],
        answer: A("Mèo: 64 000 − 20 = 63 980 Hz, rộng nhất.", "The cat: 64 000 − 20 = 63 980 Hz, the biggest range.",
          "Mở rộng 6.1: mỗi loài nghe được một khoảng tần số (người 20–20 000 Hz). Mèo có tần số thấp nhất nhỏ nhất (20 Hz) và cao nhất lớn nhất (64 000 Hz), nên khoảng của mèo rộng nhất.",
          "Going further 6.1: each species hears a range of frequencies (humans 20–20 000 Hz). The cat has the lowest bottom limit (20 Hz) and the highest top limit (64 000 Hz), so its range is the biggest.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "SNDQ7", topic: T("Điện thoại di động: chuyển hoá năng lượng và nhạc chuông", "A mobile phone: energy transfers and ring-tones"),
      stim: [TXT("Jacquie có một điện thoại di động; năng lượng được dự trữ trong pin của máy. Hình trên đề: điện thoại nối dây với bộ sạc cắm vào ổ điện.",
        "Jacquie has a mobile phone; energy is stored in its battery. The paper's drawing: the phone connected by a lead to a charger plugged into a socket.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Khi đang sạc, trong pin xảy ra chuyển hoá năng lượng nào? Chọn ô đúng.", "(a)(i) Which energy transfer takes place in the battery as it is being charged? Choose the correct box."),
        fields: [mc("", [T("hoá năng → năng lượng âm", "chemical to sound"), T("năng lượng âm → nhiệt năng", "sound to thermal"), T("điện năng → hoá năng", "electrical to chemical"), T("nhiệt năng → điện năng", "thermal to electrical")], 2)],
        think: [T("Năng lượng đi vào pin qua dây sạc ở dạng nào?", "In what form does energy arrive at the battery through the charger lead?"),
          T("Pin cất năng lượng ở dạng nào để dùng sau?", "In what form does a battery store energy for later?")],
        links: [X(3, "3.5"), L(9, "9.1", 1)],
        answer: A("Điện năng → hoá năng (electrical to chemical).", "Electrical to chemical.",
          "Mở rộng 3.5: khi sạc pin điện thoại, điện năng được đổi thành năng lượng hoá học cất trong pin. Bài 9.1, ý 2: pin dự trữ năng lượng hoá học.",
          "Going further 3.5: when a phone battery is charged, electrical energy is changed into chemical energy stored in the battery. Lesson 9.1, idea 2: a cell stores chemical energy.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Pin đã đầy, Jacquie rút sạc. Khi điện thoại đổ chuông, năng lượng chuyển hoá thế nào? Chọn ô đúng.", "(a)(ii) The battery is full and Jacquie unplugs the phone. Which energy transfers take place when the phone rings? Choose the correct box."),
        fields: [mc("", [T("hoá năng → điện năng → năng lượng âm", "chemical to electrical to sound"), T("điện năng → hoá năng → năng lượng âm", "electrical to chemical to sound"),
          T("động năng → điện năng → năng lượng âm", "kinetic to electrical to sound"), T("nhiệt năng → điện năng → năng lượng âm", "thermal to electrical to sound")], 0)],
        think: [T("Đã rút sạc, vậy năng lượng bắt đầu từ đâu và ở dạng nào?", "With the charger unplugged, where does the energy start, and in what form?"),
          T("Để loa kêu, năng lượng phải chạy qua mạch điện của máy ở dạng nào trước?", "To make the speaker sound, in what form must the energy first flow through the phone's circuit?")],
        links: [X(3, "3.5"), L(9, "9.5", 4), L(3, "3.5", 6)],
        answer: A("Hoá năng → điện năng → năng lượng âm.", "Chemical to electrical to sound.",
          "Mở rộng 3.5: khi dùng máy, năng lượng hoá học trong pin lại được đổi thành điện năng. Bài 9.5, ý 5: trong mạch kín, năng lượng hoá học của pin thành điện năng; Bài 3.5, ý 7: điện năng và năng lượng âm là cách truyền năng lượng – loa đổi điện năng thành âm.",
          "Going further 3.5: when the phone is used, the battery's chemical energy is changed back into electrical energy. Lesson 9.5, idea 5: in a complete circuit a cell's chemical energy becomes electrical energy; Lesson 3.5, idea 7: electrical and sound are ways energy is transferred – the speaker turns electrical energy into sound.") },
      { id: "b", marks: 3, stim: [SVG(Q7_TRACES, "Bốn hình sóng P, Q, R, S trên màn hình tròn của máy hiện sóng, cùng thang chia (so sánh được biên độ và số sóng).", "Four wave patterns P, Q, R and S on round oscilloscope screens, all to the same scale (amplitudes and numbers of waves can be compared).")],
        ask: T("(b) Chọn chữ của sóng hợp với mỗi mô tả.", "(b) Choose the letter of the wave that matches each description."),
        fields: [mc(T("(i) âm to, độ cao thấp", "(i) a loud sound with a low pitch"), PQRS, 1), mc(T("(ii) âm nhỏ, độ cao cao", "(ii) a quiet sound with a high pitch"), PQRS, 2),
          mc(T("(iii) âm to, độ cao cao", "(iii) a loud sound with a high pitch"), PQRS, 0)],
        think: [T("Chia bốn sóng thành hai nhóm theo chiều cao (to / nhỏ), rồi theo số sóng trên màn hình (cao / thấp).", "Sort the four waves twice: by height (loud / quiet), then by how many waves fit on the screen (high / low pitch)."),
          T("Mỗi mô tả cần cả hai điều đúng cùng lúc.", "Each description needs both things right at once.")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("(i) Q, (ii) R, (iii) P.", "(i) Q, (ii) R, (iii) P.",
          "Mở rộng 6.1: sóng cao = âm to, sóng sít = âm cao. P cao và sít → to, cao. Q cao, chỉ khoảng 1½ sóng → to, trầm. R thấp và sít → nhỏ, cao. S thấp và thưa → nhỏ, trầm (không dùng).",
          "Going further 6.1: tall waves = loud, close waves = high pitch. P is tall and close → loud, high. Q is tall with only about 1½ waves → loud, low. R is short and close → quiet, high. S is short and spread out → quiet, low (not used).") }
    ] },
    // ---------------- Q8 ----------------
    { id: "SNDQ8", topic: T("Màng nhĩ dao động thế nào khi âm thay đổi", "How the eardrum vibrates as a sound changes"),
      stim: [TXT("Sóng âm đi vào tai và làm màng nhĩ dao động.", "Sound waves enter the ear and make the eardrum vibrate."), SVG(ear("ear drum"), "Một phần tai người (đề vẽ lại).", "Part of an ear (redrawn from the paper).")], items: [
      { id: "a", marks: 1, ask: T("(a) Độ cao (pitch) của âm tăng lên. Cách màng nhĩ dao động thay đổi thế nào?", "(a) The pitch of the sound is increased. What difference does this make to the way the eardrum vibrates?"),
        think: [T("Độ cao của âm gắn với số dao động mỗi giây hay với độ rộng của dao động?", "Is pitch linked to the number of vibrations each second, or to how big they are?")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("Màng nhĩ dao động nhanh hơn – với tần số cao hơn.", "It vibrates more quickly – with a higher frequency.",
          "Mở rộng 6.1: âm cao hơn → màng nhĩ dao động nhanh hơn (tần số cao hơn). «Dao động nhiều hơn» chưa đủ vì không rõ là nhanh hơn hay rộng hơn.",
          "Going further 6.1: a higher pitch → the eardrum vibrates faster (a higher frequency). 'Vibrates more' is not enough: it does not say faster or bigger."),
        scheme: [P("dao động nhanh hơn / tần số cao hơn", "vibrates more quickly / with a higher frequency", ["quicker", "quickly", "faster", "higher frequency", "nhanh hơn", "tần số"])] },
      { id: "b", marks: 1, ask: T("(b) Âm được làm to hơn. Cách màng nhĩ dao động thay đổi thế nào?", "(b) The sound is made louder. What difference does this make to the way the eardrum vibrates?"),
        think: [T("Độ to gắn với chiều nào của dao động? Đừng lặp lại câu trả lời của ý (a).", "Which feature of the vibration goes with loudness? Do not repeat your answer to (a).")],
        links: [X(6, "6.1"), L(6, "6.1", 1)],
        answer: A("Màng nhĩ dao động với biên độ lớn hơn (dao động rộng hơn).", "It vibrates with a bigger amplitude (larger vibrations).",
          "Mở rộng 6.1: âm to hơn → màng nhĩ dao động với biên độ lớn hơn. Tần số không đổi nếu độ cao không đổi.",
          "Going further 6.1: a louder sound → the eardrum vibrates with a bigger amplitude. The frequency stays the same if the pitch does."),
        scheme: [P("biên độ lớn hơn / dao động rộng hơn", "a bigger amplitude / larger vibrations", ["amplitude", "larger", "bigger", "biên độ", "rộng hơn", "lớn hơn", "mạnh hơn"])] },
      { id: "c", marks: 1, ask: T("(c) Giải thích âm to có thể làm hỏng tai như thế nào.", "(c) Explain how a person's ear can be damaged by loud sounds."),
        think: [T("Âm rất to làm màng nhĩ dao động với biên độ rất lớn. Một màng mỏng bị kéo căng quá mức thì sao?", "A very loud sound makes the eardrum vibrate with a huge amplitude. What can happen to a thin skin stretched too far?"),
          T("Hãy gọi tên đúng bộ phận bị hỏng, không chỉ nói «hỏng tai».", "Name the part that is damaged – not just 'it damages the ear'.")],
        links: [L(6, "6.1", 6), X(6, "6.1")],
        answer: A("Âm rất to làm màng nhĩ dao động quá mạnh nên có thể bị thủng (rách); cũng có thể làm hỏng các xương nhỏ, ốc tai hay đầu dây thần kinh ở tai trong.", "A very loud sound can burst the eardrum (it vibrates too much); it can also damage the tiny bones, the cochlea or the nerve endings in the inner ear.",
          "Bài 6.1, ý 7: âm rất to có thể làm hỏng tai; Mở rộng 6.1: âm rất to có thể làm thủng màng nhĩ hoặc hỏng tai trong. Phải gọi tên bộ phận bị hỏng.",
          "Lesson 6.1, idea 7: very loud sounds can damage the ear; Going further 6.1: very loud sounds can burst the eardrum or damage the inner ear. Name the part that is damaged."),
        scheme: [P("làm thủng màng nhĩ / hỏng xương tai, ốc tai, dây thần kinh", "can burst the eardrum / damage the bones, cochlea or nerve endings", ["burst", "eardrum", "ear drum", "cochlea", "nerve", "bones", "thủng", "màng nhĩ", "ốc tai", "thần kinh"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "SNDQ9", topic: T("Siêu âm: làm sạch, y học và màn hình CRO", "Ultrasound: cleaning, medicine and the CRO screen"),
      stim: [TXT("Siêu âm (ultrasound) là sóng âm có tần số rất cao; con người không nghe được.", "Ultrasound waves are very high frequency sound waves. Humans cannot hear them.")], items: [
      { id: "a", marks: 2, ask: T("(a) Đồ trang sức được đặt trong một hộp chứa dung dịch tẩy rửa, rồi bật máy phát siêu âm. Hoàn thành hai câu: «Máy phát siêu âm làm các phân tử dung dịch …… . Các phân tử đánh bật các hạt …… khỏi bề mặt đồ trang sức.»",
          "(a) Jewellery is put into a container of cleaning fluid and an ultrasound generator is switched on. Complete: 'The ultrasound generator makes the molecules of the cleaning fluid …… . The molecules knock particles of …… from the surface of the jewellery.'"),
        think: [T("Sóng âm truyền qua một chất lỏng thì các hạt của chất lỏng đó làm gì?", "When a sound wave travels through a liquid, what do the liquid's particles do?"),
          T("Muốn đồ trang sức sạch thì phải đánh bật thứ gì khỏi bề mặt?", "To make jewellery clean, what has to be knocked off its surface?")],
        links: [L(6, "6.1", 3), X(6, "6.1")],
        answer: A("… làm các phân tử dao động (rung mạnh). … đánh bật các hạt bụi bẩn (dirt, dust, grit, rust) khỏi bề mặt.", "… makes the molecules vibrate (move more vigorously). … knocks particles of dirt (dust, grit, rust) from the surface.",
          "Bài 6.1, ý 4: trong sóng âm, các hạt dao động tiến – lùi theo nhịp nguồn âm; Mở rộng 6.1: siêu âm làm các hạt chất lỏng dao động rất mạnh, đánh bật bụi bẩn khỏi bề mặt.",
          "Lesson 6.1, idea 4: in a sound wave the particles vibrate back and forth with the source; Going further 6.1: ultrasound makes the liquid's particles vibrate very hard and knock dirt off the surface."),
        scheme: [P("các phân tử dao động (chuyển động mạnh hơn)", "the molecules vibrate (move more vigorously)", ["vibrat", "dao động", "rung"]),
          P("hạt bụi bẩn / đất cát / gỉ (không phải vi khuẩn)", "dirt / dust / grit / rust (not bacteria)", ["dirt", "dust", "grit", "rust", "muck", "grease", "bụi", "bẩn", "gỉ", "cát"])] },
      { id: "b", marks: 1, ask: T("(b) Nêu một ứng dụng của siêu âm trong y học.", "(b) Give a medical use for ultrasound."),
        think: [T("Tiếng vang của âm có thể tạo hình ảnh bên trong cơ thể. Ở bệnh viện, ai thường được «siêu âm» để xem bên trong?", "Echoes can make pictures of the inside of the body. In hospital, who is often scanned to look inside?")],
        links: [L(6, "6.2", 4), X(6, "6.1")],
        answer: A("Chụp ảnh (siêu âm) thai nhi trong bụng mẹ; hoặc phá sỏi thận.", "Scanning unborn babies; or breaking up kidney stones.",
          "Bài 6.2, ý 5: tiếng vang còn tạo được hình ảnh bên trong cơ thể; Mở rộng 6.1: siêu âm dùng để chụp ảnh thai nhi và phá sỏi thận.",
          "Lesson 6.2, idea 5: echoes can also make images of the inside of the body; Going further 6.1: ultrasound is used to scan unborn babies and to break up kidney stones."),
        scheme: [P("một ứng dụng y học: chụp ảnh thai nhi / nội tạng, phá sỏi thận…", "a medical use: scanning unborn babies / organs, breaking kidney stones…", ["baby", "babies", "foetus", "fetus", "scan", "stone", "thai", "em bé", "sỏi", "chụp", "ảnh"])] },
      { id: "c1", marks: 1, stim: [SVG(Q9_SCREENS, "Ba sóng siêu âm trên ba màn hình CRO giống hệt nhau A, B, C.", "Three ultrasound waves on three identical CRO screens A, B and C.")],
        ask: T("(c)(i) Màn hình B có bao nhiêu sóng trọn vẹn?", "(c)(i) How many complete waves are shown on screen B?"),
        fields: [num("", 2)],
        think: [T("Một sóng trọn vẹn gồm một đỉnh và một đáy, rồi trở lại điểm bắt đầu. Đếm số lần lặp lại như thế từ trái sang phải.", "One complete wave is one peak and one trough, back to where it started. Count how many times that repeats from left to right.")],
        links: [X(6, "6.1")],
        answer: A("2 sóng trọn vẹn.", "2 complete waves.",
          "Mở rộng 6.1: trên máy hiện sóng, đếm số sóng trên màn hình để so sánh tần số. Màn hình B lặp lại đỉnh – đáy đúng 2 lần.",
          "Going further 6.1: on an oscilloscope, count the waves on the screen to compare frequencies. Screen B repeats peak–trough exactly 2 times.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Màn hình nào cho thấy sóng có tần số cao nhất?", "(c)(ii) Which screen shows the waves with the highest frequency?"),
        fields: [mc("", ["A", "B", "C"], 2)],
        think: [T("Ba màn hình giống hệt nhau (cùng thang chia thời gian). Tần số cao nghĩa là nhiều sóng hơn hay ít sóng hơn trên cùng một màn hình?", "The screens are identical (same time scale). Does a higher frequency mean more or fewer waves on the same screen?")],
        links: [X(6, "6.1")],
        answer: A("Màn hình C (khoảng 6 sóng, nhiều nhất).", "Screen C (about 6 waves, the most).",
          "Mở rộng 6.1: tần số là số dao động mỗi giây – nhiều sóng hơn trên cùng một màn hình là tần số cao hơn. A có 1 sóng, B có 2, C có khoảng 6.",
          "Going further 6.1: frequency is vibrations per second – more waves on the same screen means a higher frequency. A has 1 wave, B has 2, C about 6.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "SNDQ10", topic: T("Giới hạn nghe của động vật và độ to an toàn", "Animal hearing ranges and safe loudness"),
      stim: [TAB("Bảng 1: Giới hạn nghe của một số loài động vật", "Table 1: Hearing ranges of some animals", [T("loài", "species of animal"), T("giới hạn nghe gần đúng (Hz)", "approximate hearing range in Hz")],
        [[T("dơi", "bat"), "20–120 000"], [T("mèo", "cat"), "45–64 000"], [T("gà", "chicken"), "125–2000"], [T("cá heo chuột", "porpoise"), "75–150 000"]])], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Dùng Bảng 1: loài nào nghe được tần số cao nhất?", "(a)(i) Using Table 1: which species can hear the highest frequency?"),
        fields: [mc("", [T("dơi", "bat"), T("mèo", "cat"), T("gà", "chicken"), T("cá heo chuột", "porpoise")], 3)],
        think: [T("Chỉ nhìn số thứ hai (giới hạn trên) của mỗi loài.", "Look only at the second number (the top limit) for each species.")],
        links: [X(6, "6.1")],
        answer: A("Cá heo chuột (porpoise): tới 150 000 Hz.", "The porpoise: up to 150 000 Hz.",
          "Mở rộng 6.1: mỗi loài nghe một khoảng tần số; dơi và nhiều loài nghe được siêu âm. So các giới hạn trên: 150 000 Hz của cá heo chuột là lớn nhất.",
          "Going further 6.1: each species hears a range of frequencies; bats and others hear ultrasound. Comparing top limits, the porpoise's 150 000 Hz is the highest.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Loài nào có khoảng tần số nghe được hẹp nhất?", "(a)(ii) Which species has the smallest frequency range?"),
        fields: [mc("", [T("dơi", "bat"), T("mèo", "cat"), T("gà", "chicken"), T("cá heo chuột", "porpoise")], 2)],
        think: [T("Khoảng = giới hạn trên − giới hạn dưới. Loài nào có hiệu nhỏ nhất?", "Range = top limit − bottom limit. Which species has the smallest difference?")],
        links: [X(6, "6.1")],
        answer: A("Gà: 2000 − 125 = 1875 Hz, hẹp nhất.", "The chicken: 2000 − 125 = 1875 Hz, the smallest.",
          "Mở rộng 6.1: khoảng nghe là từ tần số thấp nhất tới cao nhất. Gà chỉ từ 125 tới 2000 Hz; các loài khác rộng tới hàng chục nghìn Hz.",
          "Going further 6.1: a hearing range runs from the lowest to the highest frequency. The chicken's is only 125 to 2000 Hz; the others reach tens of thousands of Hz.") },
      { id: "b1", marks: 1, ask: T("(b)(i) Giới hạn nghe trung bình của người trẻ khoẻ mạnh là bao nhiêu? Ghi giới hạn dưới và giới hạn trên (Hz).", "(b)(i) What is the average hearing range for healthy young humans? Give the lower and upper limits (Hz)."),
        fields: [num(T("giới hạn dưới", "lower limit"), 20, 5, "Hz"), num(T("giới hạn trên", "upper limit"), 20000, 2000, "Hz")],
        think: [T("Mở bài Sóng âm, phần Mở rộng: tai người nghe được từ khoảng bao nhiêu hertz đến bao nhiêu hertz?", "Open Sound waves, Going further: human ears hear from about how many hertz to how many?")],
        links: [X(6, "6.1")],
        answer: A("Khoảng 20 Hz đến 20000 Hz.", "About 20 Hz to 20000 Hz.",
          "Mở rộng 6.1: tai người nghe được âm có tần số khoảng 20 Hz đến 20 000 Hz; cao hơn là siêu âm, thấp hơn là hạ âm. (Đáp án chấp nhận 15–20 Hz và 18 000–20 000 Hz.)",
          "Going further 6.1: human ears hear sounds from about 20 Hz to 20 000 Hz; higher is ultrasound, lower is infrasound. (The mark scheme allows 15–20 Hz and 18 000–20 000 Hz.)") },
      { id: "b2", marks: 2, stim: [TAB("Bảng 2: Độ to của một số âm", "Table 2: The loudness of some sounds", [T("âm", "sound"), T("độ to (dB)", "loudness in dB")],
          [[T("đường phố đông xe", "busy road traffic"), 70], [T("vũ trường (đứng phía trước)", "disco (at the front)"), 110], [T("nói chuyện bình thường", "normal talking"), 60],
            [T("máy nghe nhạc cá nhân (to)", "personal stereo (loud)"), 100], [T("máy hút bụi", "vacuum cleaner"), 80], [T("nói thầm", "whisper"), 20]]),
          TXT("Tai người nhạy với nhiều mức độ to, đo bằng decibel (dB). Âm tới 80 dB không hại tai dù nghe bao lâu – gọi là «âm an toàn».", "Human hearing is sensitive to a range of loudness, measured in decibels (dB). Sounds up to 80 dB cause no damage however long you listen – 'safe sounds'.")],
        ask: T("(b)(ii) Những âm nào trong Bảng 2 được coi là an toàn?", "(b)(ii) Which sounds in Table 2 are considered safe?"),
        think: [T("Đi qua từng dòng: số decibel có lớn hơn 80 không?", "Go down the rows: is the number of decibels above 80?")],
        links: [X(6, "6.1"), L(6, "6.1", 6)],
        answer: A("Đường phố đông xe (70 dB), nói chuyện bình thường (60 dB), nói thầm (20 dB). (Máy hút bụi đúng 80 dB – đáp án bỏ qua dòng này.)", "Busy road traffic (70 dB), normal talking (60 dB) and whisper (20 dB). (The vacuum cleaner is exactly 80 dB – the mark scheme ignores it.)",
          "Mở rộng 6.1: khoảng 80 dB trở xuống không hại tai dù nghe lâu. Ba âm dưới 80 dB là an toàn; vũ trường (110 dB) và máy nghe nhạc to (100 dB) thì không.",
          "Going further 6.1: sounds up to about 80 dB do no harm however long we listen. The three sounds below 80 dB are safe; the disco (110 dB) and loud stereo (100 dB) are not."),
        scheme: [P("nêu được ít nhất hai trong: đường phố đông xe, nói chuyện bình thường, nói thầm", "names at least two of: busy road traffic, normal talking, whisper", ["traffic", "talking", "whisper", "đường phố", "nói chuyện", "nói thầm"]),
          P("không nêu âm trên 80 dB (vũ trường, máy nghe nhạc to)", "no sound above 80 dB named (disco, loud stereo)", ["only", "not the disco", "chỉ", "không có vũ trường"])] },
      { id: "c1", marks: 2, stim: [TAB("Bảng 3: Thời gian nghe tối đa mỗi ngày không hại tai", "Table 3: The maximum time each day that does not damage hearing",
          [T("độ to (dB)", "sound loudness in dB"), T("thời gian tối đa", "time limit for exposure")],
          [[T("tới 80", "up to 80"), T("không giới hạn", "no limit")], [85, T("8 giờ", "8 hours")], [90, T("4 giờ", "4 hours")], [95, T("2 giờ", "2 hours")], [100, T("1 giờ", "1 hour")],
            [105, T("30 phút", "30 minutes")], [110, T("15 phút", "15 minutes")], [115, T("7,5 phút", "7.5 minutes")], [120, T("3,75 phút", "3.75 minutes")]])],
        ask: T("(c)(i) Mô tả quy luật trong Bảng 3 khi độ to tăng từ 85 dB.", "(c)(i) Describe the pattern in Table 3 as the loudness increases from 85 dB."),
        think: [T("Mỗi dòng độ to tăng thêm bao nhiêu dB? Khi đó thời gian thay đổi theo kiểu nào – trừ đi một lượng, hay chia cho một số?", "How many dB does each row go up by? How does the time change each time – minus a fixed amount, or divided by a number?")],
        links: [X(6, "6.1"), X(6, "6.2")],
        answer: A("Độ to càng tăng thì thời gian an toàn càng giảm; cứ tăng thêm 5 dB thì thời gian giảm một nửa.", "As the loudness increases, the time limit decreases; every 5 dB increase halves the time limit.",
          "Mở rộng 6.1: âm càng to thì thời gian nghe an toàn mỗi ngày càng ngắn. Trong bảng: 85 → 90 dB, 8 → 4 giờ; 90 → 95 dB, 4 → 2 giờ… mỗi bước 5 dB chia đôi thời gian. Mở rộng 6.2: mô tả quy luật bằng chiều thay đổi và con số cụ thể.",
          "Going further 6.1: the louder the sound, the shorter the safe listening time each day. In the table: 85 → 90 dB, 8 → 4 hours; 90 → 95 dB, 4 → 2 hours… each 5 dB step halves the time. Going further 6.2: describe a pattern with its direction and real numbers."),
        scheme: [P("độ to tăng thì thời gian giảm", "as loudness increases the time limit decreases", ["decrease", "less", "shorter", "giảm", "ngắn hơn", "ít hơn"]),
          P("mỗi lần tăng 5 dB thì thời gian giảm một nửa", "each 5 dB increase halves the time", ["half", "halve", "5 db", "một nửa", "chia đôi", "giảm nửa"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Dùng Bảng 2 và Bảng 3: mỗi ngày chỉ nên nghe máy nghe nhạc cá nhân để to tối đa bao lâu?", "(c)(ii) Use Tables 2 and 3: what is the maximum time you should listen to a loud personal stereo each day?"),
        fields: [num(T("thời gian", "time"), 1, 0, "h")],
        think: [T("Tìm độ to của máy nghe nhạc (to) ở Bảng 2, rồi tra số đó ở Bảng 3.", "Find the loud personal stereo's loudness in Table 2, then look that number up in Table 3.")],
        links: [X(6, "6.1")],
        answer: A("Máy nghe nhạc to = 100 dB → tối đa 1 giờ mỗi ngày.", "A loud personal stereo = 100 dB → a maximum of 1 hour each day.",
          "Mở rộng 6.1: âm càng to thì thời gian nghe an toàn càng ngắn. Bảng 2 cho 100 dB; Bảng 3 ứng với 100 dB là 1 giờ.",
          "Going further 6.1: the louder the sound, the shorter the safe time. Table 2 gives 100 dB; Table 3 gives 1 hour for 100 dB.") }
    ] }
  ] });
})();
