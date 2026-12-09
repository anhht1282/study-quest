// 📖 Book pages — Unit 4 Grouping and identifying organisms (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 121–142; diagrams drawn for this game after the book's labelled diagrams and keys.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: o.a = anchor (middle by default), o.w = bold, o.s = font size
  function t(x, y, en, vi, o) {
    o = o || {};
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (o.a || "middle") + "\" fill=\"currentColor\"" +
      (o.w ? " font-weight=\"bold\"" : "") + (o.s ? " font-size=\"" + o.s + "\"" : "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var tx = x2, ty = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") tx = x2 + 3;
    if (anchor === "end") tx = x2 - 3;
    if (anchor === "above") { anchor = "middle"; ty = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; ty = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" +
      t(tx, ty, en, vi, { a: anchor });
  }
  function el(cx, cy, rx, ry, fill, extra) {
    return "<ellipse cx=\"" + cx + "\" cy=\"" + cy + "\" rx=\"" + rx + "\" ry=\"" + ry + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.6\"" + (extra || "") + "/>";
  }
  var BOX = "#cfeaf2", CYTO = "#dbeaf7", NUC = "#7b5cb0", COAT = "#8fd3c4", CORE = "#f6c48b", RNA = "#b5461f", GREEN = "#5cb85c";
  // a question box of a key (centre cx, cy; 20 high)
  function box(cx, cy, w, en, vi, fill) {
    return "<rect x=\"" + (cx - w / 2) + "\" y=\"" + (cy - 10) + "\" width=\"" + w + "\" height=\"20\" rx=\"3\" fill=\"" + (fill || BOX) + "\" " + INK + " stroke-width=\"0.7\"/>" +
      t(cx, cy + 3.5, en, vi, { s: 9 });
  }
  function name(cx, cy, en, vi) { return t(cx, cy + 3.5, en, vi, { w: 1 }); }
  // a branch of a key from a parent box (px, bottom py) down to a child whose top is at cy, labelled Yes / No
  function br(px, py, cx, cy, yes) {
    var my = py + 6;
    return "<path d=\"M" + px + " " + py + " V" + my + " H" + cx + " V" + cy + "\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
      "<path d=\"M" + (cx - 2.5) + " " + (cy - 4) + " L" + cx + " " + cy + " L" + (cx + 2.5) + " " + (cy - 4) + "\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
      t(cx + 4, my + 11, yes ? "Yes" : "No", yes ? "Có" : "Không", { a: "start", s: 8 });
  }
  function arrow(x1, y1, x2, y2) {
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.9\"/>" +
      "<circle cx=\"" + x2 + "\" cy=\"" + y2 + "\" r=\"1.8\" fill=\"currentColor\"/>";
  }

  // ---------- 4.1 ----------
  var figSeven = svg("0 0 340 200",
    "<line x1=\"0\" y1=\"160\" x2=\"340\" y2=\"160\" " + INK + " stroke-width=\"0.6\"/>" +
    "<rect x=\"42\" y=\"95\" width=\"8\" height=\"65\" fill=\"#8a5a2b\"/>" +
    "<polygon points=\"46,32 18,100 74,100\" fill=\"" + GREEN + "\" " + INK + " stroke-width=\"0.6\"/>" +
    el(200, 135, 75, 26, "#f4efe0") + el(278, 126, 22, 16, "#f4efe0") + "<circle cx=\"268\" cy=\"111\" r=\"5\" fill=\"#f4efe0\" " + INK + " stroke-width=\"0.6\"/>" +
    "<circle cx=\"299\" cy=\"129\" r=\"3\" fill=\"currentColor\"/>" +
    el(150, 116, 24, 15, "#fbf8ef") + "<circle cx=\"172\" cy=\"103\" r=\"11\" fill=\"#fbf8ef\" " + INK + " stroke-width=\"0.6\"/>" +
    "<circle cx=\"182\" cy=\"105\" r=\"2\" fill=\"currentColor\"/>" +
    lab(40, 60, 30, 22, "nutrition", "dinh dưỡng", "above") +
    lab(58, 75, 110, 22, "growth", "sinh trưởng", "above") +
    lab(225, 112, 230, 22, "movement", "vận động", "above") +
    lab(140, 128, 60, 180, "reproduction", "sinh sản", "below") +
    lab(182, 106, 140, 180, "sensitivity", "cảm ứng", "below") +
    lab(215, 150, 220, 180, "respiration", "hô hấp", "below") +
    lab(299, 133, 300, 180, "excretion", "bài tiết", "below"));

  // ---------- 4.2 ----------
  var figSize = svg("0 0 320 120",
    el(90, 60, 80, 48, CYTO, " stroke-width=\"0.9\"") + el(100, 64, 14, 10, NUC) +
    "<circle cx=\"240\" cy=\"42\" r=\"1.6\" fill=\"" + RNA + "\"/>" +
    lab(160, 35, 190, 18, "one of your cells", "một tế bào của em") +
    lab(114, 64, 190, 100, "nucleus", "nhân") +
    lab(241, 44, 225, 70, "a virus", "một virus") +
    t(228, 84, "(really far smaller still)", "(thật ra còn nhỏ hơn nhiều)", { a: "start", s: 8 }));

  var figVirus = (function () {
    var cx = 100, cy = 85, s = "";
    for (var i = 0; i < 16; i++) {
      var a = i * Math.PI / 8, c = Math.cos(a), d = Math.sin(a);
      s += "<line x1=\"" + (cx + 55 * c).toFixed(1) + "\" y1=\"" + (cy + 55 * d).toFixed(1) + "\" x2=\"" + (cx + 64 * c).toFixed(1) + "\" y2=\"" + (cy + 64 * d).toFixed(1) + "\" " + INK + " stroke-width=\"1\"/>" +
        "<circle cx=\"" + (cx + 67 * c).toFixed(1) + "\" cy=\"" + (cy + 67 * d).toFixed(1) + "\" r=\"3\" fill=\"" + COAT + "\" " + INK + " stroke-width=\"0.5\"/>";
    }
    var rna = "";
    [[70, 70], [85, 100], [105, 62], [112, 92], [80, 84]].forEach(function (p) {
      rna += "<path d=\"M" + p[0] + " " + p[1] + " q5 -7 10 0 t10 0 t10 0\" fill=\"none\" stroke=\"" + RNA + "\" stroke-width=\"1.4\"/>";
    });
    return svg("0 0 370 170", s +
      "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"55\" fill=\"" + COAT + "\" " + INK + " stroke-width=\"0.8\"/>" +
      "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"45\" fill=\"" + CORE + "\" " + INK + " stroke-width=\"0.5\"/>" + rna +
      lab(147, 38, 195, 22, "peg", "gai") +
      lab(152, 85, 195, 70, "coat made of protein", "vỏ làm bằng protein") +
      lab(130, 100, 195, 118, "RNA threads (coded instructions)", "các sợi RNA (chỉ dẫn mã hoá)") +
      t(195, 152, "no cell membrane, no cytoplasm", "không có màng tế bào, không có tế bào chất", { a: "start", s: 9 }));
  })();

  var figReplicate = (function () {
    function cell(x, dashed) {
      return "<rect x=\"" + (x + 10) + "\" y=\"55\" width=\"80\" height=\"55\" rx=\"10\" fill=\"" + CYTO + "\" " + INK + " stroke-width=\"0.8\"" + (dashed ? " stroke-dasharray=\"4 3\"" : "") + "/>";
    }
    function vir(x, y) {
      return "<circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"4.5\" fill=\"" + COAT + "\" " + INK + " stroke-width=\"0.5\"/><circle cx=\"" + x + "\" cy=\"" + y + "\" r=\"2\" fill=\"" + CORE + "\"/>";
    }
    function step(x, n, en, vi) {
      return "<circle cx=\"" + (x + 12) + "\" cy=\"16\" r=\"8\" fill=\"" + BOX + "\" " + INK + " stroke-width=\"0.6\"/>" +
        t(x + 12, 19.5, String(n), String(n), { w: 1, s: 9 }) + t(x + 24, 19.5, en, vi, { a: "start", s: 9 });
    }
    var s = cell(0) + vir(50, 50) + cell(100) +
      "<path d=\"M143 78 l4 -5 m2 6 l5 -3 m-6 8 l4 4\" " + INK + " stroke-width=\"0.8\" fill=\"none\"/>" +
      "<path d=\"M138 92 q4 -5 8 0 t8 0\" fill=\"none\" stroke=\"" + RNA + "\" stroke-width=\"1.3\"/>" + cell(200);
    [[225, 72], [245, 70], [265, 74], [230, 92], [250, 94], [270, 90]].forEach(function (p) { s += vir(p[0], p[1]); });
    s += cell(300, true);
    [[318, 45], [345, 38], [372, 46], [392, 70], [395, 98], [312, 118]].forEach(function (p) { s += vir(p[0], p[1]); });
    return svg("0 0 405 132", s +
      step(0, 1, "sticks on", "bám vào") + step(100, 2, "bursts open", "vỡ ra") + step(200, 3, "copies made", "tạo bản sao") + step(300, 4, "cell dies", "tế bào chết") +
      lab(55, 47, 80, 34, "virus", "virus") +
      lab(20, 100, 8, 121, "cell", "tế bào") +
      lab(150, 92, 170, 118, "RNA", "RNA") +
      lab(392, 98, 370, 120, "new viruses", "virus mới", "end"));
  })();

  // ---------- 4.3 ----------
  var figSpecies = svg("0 0 384 70",
    box(62, 30, 118, "two Indian elephants", "hai con voi Ấn Độ") + arrow(121, 30, 133, 30) +
    box(192, 30, 118, "an Indian elephant calf", "một voi con Ấn Độ") + arrow(251, 30, 263, 30) +
    box(322, 30, 118, "grows up, has calves too", "lớn lên, cũng sinh con") +
    t(192, 60, "offspring: same species", "con: cùng loài", { s: 9 }) +
    t(322, 60, "fertile", "hữu thụ", { s: 9, w: 1 }));

  var figLiger = svg("0 0 320 125",
    box(70, 20, 100, "male lion", "sư tử đực", "#f6dfae") + t(160, 24, "×", "×", { s: 14, w: 1 }) + box(250, 20, 100, "female tiger", "hổ cái", "#f6c48b") +
    "<path d=\"M70 30 V45 H250 V30 M160 45 V58\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
    box(160, 68, 140, "liger: a healthy animal", "sư hổ: con vật khỏe mạnh", "#fbe3c6") + arrow(160, 78, 160, 96) +
    box(160, 106, 160, "infertile: no offspring", "bất thụ: không có con", "#f7d0d0") +
    "<path d=\"M246 98 l12 16 m0 -16 l-12 16\" stroke=\"#c0392b\" stroke-width=\"2\"/>");

  // ---------- 4.4 ----------
  var figAnimalKey = svg("0 0 400 168",
    box(200, 15, 110, "Does it have legs?", "Nó có chân không?") +
    br(200, 25, 110, 50, true) + br(200, 25, 310, 50, false) +
    box(110, 60, 160, "Does it have more than six legs?", "Nó có hơn sáu chân không?") +
    box(310, 60, 150, "Is its body made up of rings?", "Thân có gồm các đốt vòng không?") +
    br(110, 70, 45, 98, true) + br(110, 70, 165, 95, false) + name(45, 106, "crab", "cua") +
    br(310, 70, 265, 98, true) + br(310, 70, 360, 98, false) + name(265, 106, "earthworm", "giun đất") + name(360, 106, "slug", "sên") +
    box(165, 105, 120, "Does it have four wings?", "Nó có bốn cánh không?") +
    br(165, 115, 120, 143, true) + br(165, 115, 215, 143, false) +
    name(120, 151, "dragonfly", "chuồn chuồn") + name(215, 151, "housefly", "ruồi nhà"));

  var figFishKey = svg("0 0 340 168",
    box(200, 15, 120, "Does it have stripes?", "Nó có sọc không?") +
    br(200, 25, 130, 50, true) + br(200, 25, 300, 53, false) + name(300, 61, "horn shark", "cá mập sừng") +
    box(130, 60, 130, "Are the stripes vertical?", "Sọc có thẳng đứng không?") +
    br(130, 70, 80, 95, true) + br(130, 70, 225, 98, false) + name(225, 106, "zebra fish", "cá ngựa vằn") +
    box(80, 105, 130, "Do the fins have spines?", "Vây có gai không?") +
    br(80, 115, 35, 143, true) + br(80, 115, 125, 143, false) +
    name(35, 151, "dragon fish", "cá rồng") + name(125, 151, "clown fish", "cá hề"));

  // ---------- 4.5 ----------
  var figLearnerKey = svg("0 0 400 125",
    box(200, 15, 120, "Is the learner male?", "Bạn này có phải nam không?", "#ffffff") +
    br(200, 25, 110, 50, true) + br(200, 25, 290, 50, false) +
    box(110, 60, 150, "? (your own question)", "? (câu hỏi em tự viết)", "#ffffff") +
    box(290, 60, 150, "? (your own question)", "? (câu hỏi em tự viết)", "#ffffff") +
    br(110, 70, 60, 98, true) + br(110, 70, 160, 98, false) + br(290, 70, 240, 98, true) + br(290, 70, 340, 98, false) +
    name(60, 106, "Ben", "Ben") + name(160, 106, "Ari", "Ari") + name(240, 106, "Deidre", "Deidre") + name(340, 106, "Elsa", "Elsa"));

  // Each part: its heading, ONE 💡 key idea, then short points (one fact each); ==…== marks the words to remember.
  (window.GAME_PAGE = window.GAME_PAGE || []).push({
    book: "s7", unit: 4,
    sections: {
      // ======================= 4.1 Characteristics of living organisms =======================
      "4.1": {
        defs: {
          "organism": { en: "a living thing, such as a plant, an animal or a bacterium", vi: "một vật sống, như thực vật, động vật hay vi khuẩn" },
          "nutrition": { en: "taking in food (feeding); plants make their own food by photosynthesis", vi: "lấy thức ăn (ăn); thực vật tự tạo thức ăn bằng quang hợp" },
          "growth": { en: "getting bigger: young plants and animals grow into adults", vi: "lớn lên: cây non và con non lớn dần thành cá thể trưởng thành" },
          "movement": { en: "changing the shape or the position of the body", vi: "thay đổi hình dạng hoặc vị trí của cơ thể" },
          "sensitivity": { en: "noticing changes in the surroundings and responding to them, e.g. smelling food", vi: "nhận biết những thay đổi xung quanh và phản ứng lại, ví dụ ngửi thấy thức ăn" },
          "excretion": { en: "getting rid of waste substances made in the body, such as carbon dioxide", vi: "thải ra các chất thải do cơ thể tạo ra, như carbon dioxide" },
          "reproduction": { en: "producing young (offspring) of the same kind", vi: "tạo ra con (thế hệ con) cùng loại với mình" },
          "respiration": { en: "breaking down food inside cells to release energy", vi: "phân giải thức ăn bên trong tế bào để giải phóng năng lượng" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "A living thing can do things that a thing that has never been alive cannot.",
                   vi: "Vật sống làm được những việc mà một vật chưa từng sống không làm được." }, ideas: [0] },
          { pts: [
            { en: "In your classroom, find one living thing and one thing that has never been alive.",
              vi: "Trong lớp, hãy tìm một vật sống và một vật chưa từng sống." },
            { en: "With a partner, list what the living thing can do but the other cannot. Share your list with the class.",
              vi: "Cùng bạn, liệt kê những việc vật sống làm được mà vật kia không làm được. Chia sẻ với cả lớp." }
          ], ideas: [0] },

          { h: { en: "Living and non-living", vi: "Vật sống và vật không sống" } },
          { key: { en: "Every **organism** shows ==seven characteristics== that non-living things do not have.",
                   vi: "Mọi **sinh vật (organism)** đều có ==bảy đặc trưng== mà vật không sống không có." }, ideas: [1] },
          { pts: [
            { en: "To check that a person is alive, you can look for breathing or a heartbeat.",
              vi: "Để biết một người còn sống, em có thể xem họ có thở hay có nhịp tim không." },
            { en: "Plants do not breathe like us and have no heart – yet they are alive. So we need better tests.",
              vi: "Thực vật không thở như ta và không có tim – nhưng chúng vẫn sống. Vì vậy cần những dấu hiệu tốt hơn." }
          ], ideas: [0] },
          { pts: [
            { en: "A living thing is called an organism.",
              vi: "Một vật sống được gọi là sinh vật." },
            { en: "The seven: nutrition, growth, movement, sensitivity, excretion, reproduction and respiration.",
              vi: "Bảy đặc trưng: dinh dưỡng, sinh trưởng, vận động, cảm ứng, bài tiết, sinh sản và hô hấp." },
            { en: "The book shows all seven in one photo: a polar bear family next to a tree.",
              vi: "Sách minh hoạ cả bảy đặc trưng trong một bức ảnh: gia đình gấu Bắc Cực bên một cái cây." }
          ], ideas: [1] },
          { fig: { svg: figSeven, wide: true, photo: {"src": "img/s7/p4-polarbears.webp", "w": 900, "h": 573, "by": "Alaska Region U.S. Fish & Wildlife Service", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:2007-01-24_Polar_Bear_Female_With_Cubs_Along_the_Beaufort_Sea.jpg", "labels": [{"en": "sensitivity", "vi": "cảm ứng", "at": [61, 32], "to": [80, 10]}, {"en": "reproduction: cubs", "vi": "sinh sản: gấu con", "at": [22, 45], "to": [22, 12]}, {"en": "growth", "vi": "sinh trưởng", "at": [76, 52], "to": [84, 88]}, {"en": "movement", "vi": "vận động", "at": [62, 72], "to": [45, 90]}]}, caption: { en: "Polar bears and a tree: the seven characteristics of living things", vi: "Gấu Bắc Cực và cái cây: bảy đặc trưng của sinh vật" } } },
          { pts: [
            { en: "**Nutrition**: taking in food. The tree makes its own food by photosynthesis; the bears ==eat meat==.",
              vi: "**Dinh dưỡng (nutrition)**: lấy thức ăn. Cái cây tự tạo thức ăn bằng quang hợp; gấu ==ăn thịt==." },
            { en: "**Growth**: all organisms grow. The cubs and the young tree get bigger over time.",
              vi: "**Sinh trưởng (growth)**: mọi sinh vật đều lớn lên. Gấu con và cây non to dần theo thời gian." }
          ], ideas: [2, 3] },
          { pts: [
            { en: "**Movement**: most organisms can ==change the shape and position of their bodies==, like the mother bear and her cubs.",
              vi: "**Vận động (movement)**: hầu hết sinh vật có thể ==thay đổi hình dạng và vị trí cơ thể==, như gấu mẹ và gấu con." },
            { en: "**Sensitivity**: organisms notice changes around them. A polar bear's nose senses the smell of meat.",
              vi: "**Cảm ứng (sensitivity)**: sinh vật nhận biết những thay đổi xung quanh. Mũi gấu Bắc Cực ngửi thấy mùi thịt." }
          ], ideas: [4, 5] },
          { pts: [
            { en: "**Excretion**: organisms ==get rid of waste==. Animals give out carbon dioxide when they breathe out.",
              vi: "**Bài tiết (excretion)**: sinh vật ==thải chất thải ra ngoài==. Động vật thải carbon dioxide khi thở ra." },
            { en: "**Reproduction**: organisms ==make more of their own kind== – the mother bear has had cubs.",
              vi: "**Sinh sản (reproduction)**: sinh vật ==tạo ra thêm cá thể cùng loại== – gấu mẹ đã sinh ra các gấu con." },
            { en: "**Respiration**: inside its cells, every organism ==breaks down some food to release energy==.",
              vi: "**Hô hấp (respiration)**: bên trong tế bào, mọi sinh vật ==phân giải một phần thức ăn để giải phóng năng lượng==." }
          ], ideas: [6, 7, 8] },
          { q: [
            { en: "Complete each sentence about the polar bears. Word bank (use a word once, more than once or not at all): carbon dioxide, chewing, feeding, growth, movement, oxygen, sight, smell, reproduce, respiration.",
              vi: "Hoàn thành mỗi câu về gấu Bắc Cực. Từ cho sẵn (mỗi từ dùng một lần, nhiều lần hoặc không dùng): carbon dioxide, chewing, feeding, growth, movement, oxygen, sight, smell, reproduce, respiration." },
            { en: "1. Another word for taking in nutrition is … 2. With their nose, polar bears can sense the … of meat. 3. Animals excrete … when they breathe out.",
              vi: "1. Một từ khác chỉ việc lấy dinh dưỡng là … 2. Bằng mũi, gấu Bắc Cực cảm nhận được … của thịt. 3. Động vật bài tiết … khi thở ra." },
            { en: "4. Living organisms … to make more of the same kind. 5. Young plants and animals getting bigger is called … 6. Breaking down food in cells to get energy is called … 7. Changing the shape and position of the body is called …",
              vi: "4. Sinh vật … để tạo thêm cá thể cùng loại. 5. Cây non và con non lớn lên gọi là … 6. Phân giải thức ăn trong tế bào để lấy năng lượng gọi là … 7. Thay đổi hình dạng và vị trí cơ thể gọi là …" }
          ] },

          { h: { en: "Is a car alive?", vi: "Ô tô có sống không?" } },
          { key: { en: "A car shares ==some features== with living things – compare it with the seven characteristics.",
                   vi: "Ô tô có ==một vài điểm== giống sinh vật – hãy so sánh nó với bảy đặc trưng." }, ideas: [9] },
          { pts: [
            { en: "A car uses fuel and oxygen.",
              vi: "Ô tô dùng nhiên liệu và oxygen." },
            { en: "In the engine, the fuel and oxygen give the energy that makes the car move.",
              vi: "Trong động cơ, nhiên liệu và oxygen cung cấp năng lượng làm xe chuyển động." },
            { en: "The engine makes waste gases, including carbon dioxide, which leave through the exhaust.",
              vi: "Động cơ tạo ra khí thải, trong đó có carbon dioxide, thoát ra qua ống xả." },
            { en: "Some cars have sensors: they detect when it gets dark and switch the lights on by themselves.",
              vi: "Một số xe có cảm biến: nhận ra khi trời tối và tự bật đèn." }
          ], ideas: [9] },
          { q: [
            { en: "In your group, list the ways a car is similar to living organisms.",
              vi: "Theo nhóm, liệt kê những điểm ô tô giống sinh vật." },
            { en: "Now list the ways a car is different from living organisms.",
              vi: "Bây giờ liệt kê những điểm ô tô khác sinh vật." }
          ] }
        ]
      },

      // ======================= 4.2 Viruses =======================
      "4.2": {
        defs: {
          "virus": { en: "a tiny particle, far smaller than a cell, that can only make copies of itself inside a living cell", vi: "hạt cực nhỏ, nhỏ hơn tế bào rất nhiều, chỉ tự nhân lên được khi ở bên trong một tế bào sống" },
          "electron microscope": { en: "a very powerful microscope that shows things as small as viruses; it makes its picture on a screen", vi: "kính hiển vi rất mạnh, thấy được những vật nhỏ như virus; nó tạo hình ảnh trên màn hình" },
          "protein": { en: "a kind of substance found in living things; a virus's outer coat is made of it", vi: "một loại chất có trong sinh vật; vỏ ngoài của virus được làm từ chất này" },
          "RNA": { en: "the threads inside a virus that carry the coded instructions for making more viruses", vi: "các sợi bên trong virus mang chỉ dẫn mã hoá để làm ra thêm virus" },
          "influenza": { en: "flu: an illness caused by influenza viruses, such as H3N2", vi: "bệnh cúm: bệnh do virus cúm gây ra, ví dụ H3N2" },
          "replication": { en: "how a virus makes copies of itself: it forces a cell to build many new viruses", vi: "cách virus tạo bản sao của chính nó: nó buộc tế bào làm ra nhiều virus mới" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "Respiration is one characteristic of living things – can you name the other six?",
                   vi: "Hô hấp là một đặc trưng của sinh vật – em có kể được sáu đặc trưng còn lại không?" }, ideas: [6] },
          { pts: [
            { en: "With a partner, list the other six characteristics, then explain what each word means.",
              vi: "Cùng bạn, liệt kê sáu đặc trưng còn lại, rồi giải thích nghĩa của từng từ." }
          ], ideas: [6] },

          { h: { en: "What is a virus?", vi: "Virus là gì?" } },
          { key: { en: "A **virus** is ==far smaller than a cell== – and it is not made of cells at all.",
                   vi: "**Virus (virus)** ==nhỏ hơn tế bào rất nhiều== – và hoàn toàn không được cấu tạo từ tế bào." }, ideas: [0, 2] },
          { pts: [
            { en: "A virus is much smaller than one of your own cells.",
              vi: "Một virus nhỏ hơn rất nhiều so với một tế bào của em." },
            { en: "The microscopes used in school cannot show viruses at all.",
              vi: "Kính hiển vi dùng ở trường hoàn toàn không thấy được virus." },
            { en: "To see a virus you need a special, very powerful microscope: an **electron microscope**.",
              vi: "Muốn thấy virus cần một loại kính đặc biệt, rất mạnh: **kính hiển vi điện tử (electron microscope)**." }
          ], ideas: [0, 1] },
          { pts: [
            { en: "The book shows a scientist in Jakarta, Indonesia, using one. The grey machine makes a picture on a screen in front of her.",
              vi: "Sách có ảnh một nhà khoa học ở Jakarta (Indonesia) đang dùng kính này. Khối máy màu xám tạo hình ảnh trên màn hình trước mặt cô." },
            { en: "In its photos, viruses look ==100 000 times bigger== than they really are – it is hard even to imagine how small they are.",
              vi: "Trong ảnh chụp bằng kính này, virus trông ==to gấp 100 000 lần== so với thật – khó mà hình dung chúng nhỏ đến mức nào." }
          ], ideas: [0, 1] },
          { fig: { svg: figSize, caption: { en: "A cell and a virus (the virus is drawn far too big)", vi: "Một tế bào và một virus (virus được vẽ to hơn thật rất nhiều)" } } },
          { pts: [
            { en: "A virus has ==no cell membrane and no cytoplasm==.",
              vi: "Virus ==không có màng tế bào và không có tế bào chất==." },
            { en: "Its outside is a coat made of **protein** (blue-green in the book's photo), with little pegs sticking out of it.",
              vi: "Bên ngoài là lớp vỏ làm bằng **protein (protein)** (màu xanh lam – lục trong ảnh), có những cái gai nhỏ nhô ra." },
            { en: "Inside the coat (orange in the photo) is **RNA**: little threads holding ==coded instructions for making more viruses==.",
              vi: "Bên trong vỏ (màu cam trong ảnh) là **RNA (RNA)**: những sợi nhỏ mang ==chỉ dẫn mã hoá để làm ra thêm virus==." }
          ], ideas: [2, 3, 4] },
          { fig: { svg: figVirus, photo: {"src": "img/s7/p4-virus.webp", "w": 480, "h": 448, "by": "NIAID", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Novel_Coronavirus_SARS-CoV-2_(50960620707)_(cropped).jpg", "labels": [{"en": "peg (spike)", "vi": "gai", "at": [83, 52], "to": [78, 90]}, {"en": "outer coat", "vi": "vỏ ngoài", "at": [29, 55], "to": [20, 90]}]}, caption: { en: "The structure of a virus", vi: "Cấu tạo của một virus" } } },

          { h: { en: "Making a model of a virus", vi: "Làm mô hình virus" } },
          { key: { en: "Build a model virus, using a different material for each of its three parts.",
                   vi: "Làm mô hình virus, mỗi bộ phận trong ba bộ phận dùng một vật liệu khác nhau." }, ideas: [5] },
          { pts: [
            { en: "You need: modelling clay, paper you can tear into small pieces, and push pins.",
              vi: "Cần: đất nặn, giấy xé được thành mẩu nhỏ, và đinh ghim." },
            { en: "Make an outer protein coat, some little RNA threads inside it, and some pegs on the outside of the coat.",
              vi: "Làm một lớp vỏ protein bên ngoài, vài sợi RNA nhỏ bên trong vỏ, và vài cái gai trên mặt ngoài vỏ." },
            { en: "You could photograph your model and stick the photo into your notebook.",
              vi: "Em có thể chụp ảnh mô hình rồi dán ảnh vào vở." }
          ], ideas: [5] },

          { h: { en: "How viruses replicate", vi: "Virus nhân lên như thế nào" } },
          { key: { en: "On its own a virus can do nothing: it must ==get inside a living cell== to copy itself.",
                   vi: "Đứng một mình virus không làm được gì: nó phải ==chui vào một tế bào sống== mới tự sao chép được." }, ideas: [6] },
          { pts: [
            { en: "Viruses do not respire, feed, excrete or grow.",
              vi: "Virus không hô hấp, không ăn, không bài tiết và không lớn lên." },
            { en: "They are not sensitive, and they cannot move.",
              vi: "Chúng không có cảm ứng và không thể di chuyển." }
          ], ideas: [6] },
          { pts: [
            { en: "H3N2 **influenza** viruses (brown in the book's photo) invade – get inside – cells of birds, humans and other mammals.",
              vi: "Virus **cúm (influenza)** H3N2 (màu nâu trong ảnh) xâm nhập – chui vào – tế bào của chim, người và các loài thú khác." },
            { en: "They get into your body through your nose when you breathe in.",
              vi: "Chúng vào cơ thể em qua mũi khi em hít vào." },
            { en: "The pegs on the coat help a virus ==stick to a cell== and then get inside it.",
              vi: "Các gai trên vỏ giúp virus ==bám vào tế bào== rồi chui vào bên trong." }
          ], ideas: [7] },
          { pts: [
            { en: "Inside the cell, each virus bursts open.",
              vi: "Vào trong tế bào, mỗi virus vỡ ra." },
            { en: "It forces the cell to copy the instructions on its RNA and build many new viruses. This is **replication**.",
              vi: "Nó buộc tế bào sao chép chỉ dẫn trên RNA của nó và làm ra nhiều virus mới. Đó là **sự nhân lên (replication)**." },
            { en: "This ==kills the cell==. The new viruses burst out of the dying cell, ready to infect more cells.",
              vi: "Việc này ==giết chết tế bào==. Virus mới thoát ra khỏi tế bào đang chết, sẵn sàng lây sang tế bào khác." },
            { en: "That is why an animal with infected cells feels ill.",
              vi: "Vì vậy con vật có tế bào bị nhiễm sẽ thấy ốm." }
          ], ideas: [8] },
          { fig: { svg: figReplicate, wide: true, caption: { en: "Replication: how a virus uses a cell to copy itself", vi: "Sự nhân lên: virus dùng tế bào để tự sao chép như thế nào" } } },
          { pts: [
            { en: "H3N2 causes a very unpleasant and dangerous flu. In 1968–1969 it killed about ==one million people==.",
              vi: "H3N2 gây ra một kiểu cúm rất khó chịu và nguy hiểm. Năm 1968–1969 nó làm chết khoảng ==một triệu người==." },
            { en: "Flu viruses are just one of thousands of kinds of virus that we know about.",
              vi: "Virus cúm chỉ là một trong hàng nghìn loại virus mà ta biết." },
            { en: "Each kind of virus ==infects its own particular kind of cell==. Some viruses infect plant cells.",
              vi: "Mỗi loại virus ==nhiễm vào một kiểu tế bào riêng==. Có loại virus nhiễm tế bào thực vật." }
          ], ideas: [9] },
          { pts: [
            { en: "In 2019 a new virus appeared: SARS-CoV-2. Scientists think it developed in a wild animal and then spread to humans.",
              vi: "Năm 2019 xuất hiện một virus mới: SARS-CoV-2. Các nhà khoa học cho rằng nó hình thành ở một loài thú hoang rồi lây sang người." },
            { en: "It is like the viruses that cause flu and colds. Its illness is Covid-19 ('coronavirus disease 2019'), which spread worldwide.",
              vi: "Nó giống các virus gây cúm và cảm lạnh. Bệnh do nó gây ra là Covid-19 (“bệnh do virus corona năm 2019”), đã lan khắp thế giới." },
            { en: "Many people who catch it are not ill at all or have mild symptoms; in some it causes dangerous illness, even death.",
              vi: "Nhiều người nhiễm mà không ốm hoặc chỉ có triệu chứng nhẹ; ở một số người nó gây bệnh nguy hiểm, thậm chí tử vong." },
            { en: "The red 'spike proteins' on its outside help it attach to cells and get in.",
              vi: "Các “gai protein” (spike proteins) màu đỏ bên ngoài giúp nó bám vào tế bào và chui vào trong." },
            { en: "Scientists will work for years on the best ways to prevent it, including vaccination, and on drugs to treat it.",
              vi: "Các nhà khoa học sẽ làm việc nhiều năm để tìm cách phòng bệnh tốt nhất, gồm tiêm vaccine, và thuốc để chữa bệnh." }
          ], ideas: [10] },

          { h: { en: "Are viruses alive?", vi: "Virus có sống không?" } },
          { key: { en: "Scientists ==do not agree== on whether viruses are living organisms.",
                   vi: "Các nhà khoa học ==chưa thống nhất== virus có phải là sinh vật sống hay không." }, ideas: [11] },
          { pts: [
            { en: "Some scientists count viruses as living organisms; others say they are not.",
              vi: "Một số nhà khoa học coi virus là sinh vật sống; số khác nói không phải." },
            { en: "In a group of three, decide what you think. List your reasons and be ready to share them.",
              vi: "Theo nhóm ba người, quyết định ý kiến của nhóm. Lập danh sách lí do và sẵn sàng chia sẻ." },
            { en: "By the end you should be able to describe a virus, explain how it replicates and give reasons for calling it living or non-living.",
              vi: "Cuối bài, em cần mô tả được virus, giải thích cách nó nhân lên và nêu lí do xếp nó là vật sống hay không sống." }
          ], ideas: [11] },
          { q: [
            { en: "Are viruses living organisms? Make a list of reasons for your decision, using the seven characteristics.",
              vi: "Virus có phải là sinh vật sống không? Lập danh sách lí do cho quyết định của em, dựa vào bảy đặc trưng." }
          ] }
        ]
      },

      // ======================= 4.3 What is a species? =======================
      "4.3": {
        defs: {
          "species": { en: "a group of organisms that can reproduce together to produce fertile offspring", vi: "một nhóm sinh vật có thể sinh sản với nhau và tạo ra con hữu thụ" },
          "identical": { en: "exactly the same in every way", vi: "giống nhau hoàn toàn về mọi mặt" },
          "variation": { en: "the small differences between individuals of the same species", vi: "những khác biệt nhỏ giữa các cá thể cùng loài" },
          "offspring": { en: "the young (children) that parents produce", vi: "con non (con cái) do bố mẹ sinh ra" },
          "fertile": { en: "able to produce offspring", vi: "có khả năng sinh ra con" },
          "infertile": { en: "not able to produce offspring", vi: "không có khả năng sinh ra con" },
          "specimen": { en: "a sample of an organism (or part of one) that you look at closely", vi: "một mẫu của sinh vật (hoặc một phần của nó) để quan sát kĩ" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "All living things belong to groups called **species**.",
                   vi: "Mọi sinh vật đều thuộc về những nhóm gọi là **loài (species)**." }, ideas: [0] },
          { pts: [
            { en: "Imagine two birds in your garden. They look quite alike, but not exactly the same.",
              vi: "Hãy tưởng tượng hai con chim trong vườn. Chúng trông khá giống nhau, nhưng không hoàn toàn như nhau." },
            { en: "With a partner, discuss: how could you decide if they are one species or two different species?",
              vi: "Cùng bạn thảo luận: làm sao quyết định chúng cùng một loài hay thuộc hai loài khác nhau?" }
          ], ideas: [0] },

          { h: { en: "Species", vi: "Loài" } },
          { key: { en: "Scientists sort organisms into different kinds: ==each kind is a species==.",
                   vi: "Các nhà khoa học xếp sinh vật thành nhiều loại: ==mỗi loại là một loài==." }, ideas: [0] },
          { pts: [
            { en: "The book shows two species of elephant: the Indian elephant and the African elephant.",
              vi: "Sách cho ảnh hai loài voi: voi Ấn Độ và voi châu Phi." },
            { en: "With a partner, list the similarities you can see between them.",
              vi: "Cùng bạn, liệt kê những điểm giống nhau nhìn thấy được giữa chúng." },
            { en: "Then list the differences you can see, e.g. the size of the ears and the shape of the back.",
              vi: "Rồi liệt kê những điểm khác nhau nhìn thấy được, ví dụ kích thước tai và hình dáng lưng." }
          ], ideas: [1] },

          { h: { en: "Species and reproduction", vi: "Loài và sự sinh sản" } },
          { key: { en: "A species is ==a group of organisms that can reproduce together to make fertile offspring==.",
                   vi: "Loài là ==một nhóm sinh vật có thể sinh sản với nhau để tạo ra con hữu thụ==." }, ideas: [8] },
          { pts: [
            { en: "All members of a species share the same features, but they are not all **identical**.",
              vi: "Mọi cá thể trong một loài có chung các đặc điểm, nhưng không phải đều **giống hệt nhau (identical)**." },
            { en: "Some Indian elephants have straighter tusks than others, and their pink skin markings are in different places.",
              vi: "Có con voi Ấn Độ có ngà thẳng hơn những con khác, và các đốm hồng trên da nằm ở những chỗ khác nhau." },
            { en: "These differences between individuals are called **variation**.",
              vi: "Những khác biệt như vậy giữa các cá thể gọi là **biến dị (variation)**." }
          ], ideas: [2] },
          { pts: [
            { en: "Variation can make it hard to tell whether two organisms belong to the same species.",
              vi: "Biến dị đôi khi làm khó quyết định hai sinh vật có cùng loài hay không." },
            { en: "To be sure, scientists find out whether they ==can reproduce with each other==.",
              vi: "Để chắc chắn, nhà khoa học tìm hiểu xem chúng ==có sinh sản được với nhau không==." }
          ], ideas: [3] },
          { pts: [
            { en: "Indian elephants reproduce only with other Indian elephants – never with African elephants.",
              vi: "Voi Ấn Độ chỉ sinh sản với voi Ấn Độ khác – không bao giờ với voi châu Phi." },
            { en: "Their **offspring** (young) belong to the same species as their parents.",
              vi: "**Con (offspring)** của chúng thuộc cùng loài với bố mẹ." },
            { en: "The offspring are **fertile**: they can grow up and have offspring of their own.",
              vi: "Con sinh ra **hữu thụ (fertile)**: chúng lớn lên và có thể sinh con của mình." }
          ], ideas: [4, 5] },
          { fig: { svg: figSpecies, wide: true, photo: {"src": "img/s7/p4-elephants.webp", "w": 900, "h": 681, "by": "Gozitano", "lic": "CC BY-SA 4.0", "page": "https://commons.wikimedia.org/wiki/File:Elephant_mother_and_calf_-_chitwan.jpg", "labels": [{"en": "mother: Indian elephant", "vi": "voi mẹ: voi Ấn Độ", "at": [30, 33], "to": [30, 10]}, {"en": "calf: same species", "vi": "voi con: cùng loài", "at": [34, 66], "to": [18, 90]}]}, caption: { en: "Within one species: parents → offspring → fertile, so they can breed too", vi: "Trong một loài: bố mẹ → con → hữu thụ, nên con cũng sinh sản được" } } },
          { pts: [
            { en: "Organisms of different species ==usually cannot reproduce together==.",
              vi: "Sinh vật khác loài ==thường không sinh sản được với nhau==." },
            { en: "Very rarely they do – sometimes in a zoo, when animals of two species share the same enclosure.",
              vi: "Rất hiếm khi chúng sinh sản với nhau – đôi khi trong vườn thú, khi hai con vật khác loài ở chung một chuồng." }
          ], ideas: [6] },
          { pts: [
            { en: "A male lion and a female tiger may breed in a zoo – but only if they have no mate of their own species.",
              vi: "Sư tử đực và hổ cái có thể giao phối trong vườn thú – nhưng chỉ khi chúng không có bạn cùng loài." },
            { en: "Their young are called ligers. Ligers are healthy animals.",
              vi: "Con non của chúng gọi là sư hổ. Sư hổ là những con vật khỏe mạnh." },
            { en: "But ligers cannot have offspring: they are **infertile**.",
              vi: "Nhưng sư hổ không thể có con: chúng **bất thụ (infertile)**." }
          ], ideas: [7] },
          { fig: { svg: figLiger, photo: {"src": "img/s7/p4-liger.webp", "w": 800, "h": 943, "by": "Ali West", "lic": "CC BY 2.0", "page": "https://commons.wikimedia.org/wiki/File:Liger.jpg", "labels": [{"en": "liger: a healthy animal", "vi": "sư hổ: con vật khỏe mạnh", "at": [68, 35], "to": [40, 12]}, {"en": "faint tiger stripes", "vi": "sọc hổ mờ", "at": [25, 55], "to": [25, 85]}]}, caption: { en: "Lion × tiger → liger: healthy but infertile", vi: "Sư tử × hổ → sư hổ: khỏe mạnh nhưng bất thụ" } } },
          { pts: [
            { en: "So there are two tests: can they reproduce together, and ==are their offspring fertile==?",
              vi: "Vậy có hai điều kiện: chúng có sinh sản được với nhau không, và ==con của chúng có hữu thụ không==?" },
            { en: "Lions and tigers pass the first test but fail the second, because ligers are infertile.",
              vi: "Sư tử và hổ đạt điều kiện thứ nhất nhưng không đạt điều kiện thứ hai, vì sư hổ bất thụ." }
          ], ideas: [8] },
          { pts: [
            { en: "By the end you should be able to compare different species, say what a species is and explain how scientists decide.",
              vi: "Cuối bài, em cần so sánh được các loài khác nhau, nói được loài là gì và giải thích cách nhà khoa học quyết định." }
          ], ideas: [9] },
          { q: [
            { en: "Copy and complete with words from this list: bigger, different, identical, similar. Organisms of the same species usually look … to one another. They look … from organisms of other species.",
              vi: "Chép và điền từ trong danh sách: bigger, different, identical, similar. Sinh vật cùng loài thường trông … nhau. Chúng trông … so với sinh vật thuộc loài khác." },
            { en: "Lions and tigers can sometimes reproduce together. Explain why biologists still say they are two different species.",
              vi: "Sư tử và hổ đôi khi sinh sản được với nhau. Giải thích vì sao các nhà sinh học vẫn nói chúng thuộc hai loài khác nhau." }
          ] },

          { h: { en: "Comparing organisms belonging to different species", vi: "So sánh sinh vật thuộc các loài khác nhau" } },
          { key: { en: "Look very closely at **specimens** to find ==similarities and differences==.",
                   vi: "Quan sát thật kĩ các **mẫu vật (specimen)** để tìm ==điểm giống và điểm khác==." }, ideas: [10] },
          { pts: [
            { en: "A specimen is a sample of an organism. This task trains careful looking and describing.",
              vi: "Mẫu vật là một mẫu của sinh vật. Bài này luyện quan sát kĩ và mô tả." },
            { en: "You need: specimens of two similar species of organism.",
              vi: "Cần: mẫu vật của hai loài sinh vật giống nhau." },
            { en: "Safety: if you handle live organisms, ==wash your hands carefully afterwards==.",
              vi: "An toàn: nếu cầm sinh vật sống, ==phải rửa tay cẩn thận sau đó==." }
          ], ideas: [10] },
          { q: [
            { en: "Write down **five** similarities between the two species.",
              vi: "Ghi ra **năm** điểm giống nhau giữa hai loài." },
            { en: "Write down some differences between them – try to find at least **two**.",
              vi: "Ghi ra một số điểm khác nhau giữa chúng – cố tìm ít nhất **hai** điểm." },
            { en: "Suggest what a scientist would do to make sure these organisms really belong to two different species.",
              vi: "Thử đề xuất nhà khoa học sẽ làm gì để chắc chắn hai sinh vật này thật sự thuộc hai loài khác nhau." }
          ] }
        ]
      },

      // ======================= 4.4 Using keys =======================
      "4.4": {
        defs: {
          "key": { en: "a set of questions (or pairs of statements) about an organism; following the answers leads you to its name", vi: "một chuỗi câu hỏi (hoặc cặp nhận định) về sinh vật; đi theo câu trả lời sẽ tới tên của nó" },
          "dichotomous": { en: "branching into two: in a dichotomous key every question has just two answers", vi: "chia làm hai nhánh: trong khóa lưỡng phân mỗi câu hỏi chỉ có hai câu trả lời" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "You find an insect you have never seen before. How could you find out its name?",
                   vi: "Em tìm thấy một con côn trùng chưa từng thấy. Làm sao để biết tên nó?" }, ideas: [0] },
          { pts: [
            { en: "With a partner, think of at least three ways to find out. Which way do you think is best?",
              vi: "Cùng bạn, nghĩ ít nhất ba cách để tìm ra. Theo em, cách nào tốt nhất?" }
          ], ideas: [0] },

          { h: { en: "Identifying organisms", vi: "Nhận biết sinh vật" } },
          { key: { en: "Biologists name organisms with a **key**: ==a set of questions that leads you to the name==.",
                   vi: "Nhà sinh học gọi tên sinh vật bằng **khóa phân loại (key)**: ==chuỗi câu hỏi dẫn em tới tên của nó==." }, ideas: [1] },
          { pts: [
            { en: "A good first step is to look for a picture with a name in a reference book or on the internet.",
              vi: "Bước đầu tốt là tìm hình kèm tên trong sách tham khảo hoặc trên internet." },
            { en: "But that does not always work.",
              vi: "Nhưng cách đó không phải lúc nào cũng thành công." }
          ], ideas: [0] },
          { pts: [
            { en: "In a key, the answer to each question takes you on to another question.",
              vi: "Trong khóa, câu trả lời cho mỗi câu hỏi đưa em tới một câu hỏi khác." },
            { en: "Work through the questions until you reach the organism's name.",
              vi: "Làm lần lượt qua các câu hỏi cho đến khi tới tên của sinh vật." }
          ], ideas: [1] },
          { pts: [
            { en: "The key below is a **dichotomous** key. ==Dichotomous means 'branching into two'==.",
              vi: "Khóa dưới đây là khóa **lưỡng phân (dichotomous)**. ==Lưỡng phân nghĩa là “chia làm hai nhánh”==." },
            { en: "Each question has only two answers, so the path splits in two at every step.",
              vi: "Mỗi câu hỏi chỉ có hai câu trả lời, nên ở mỗi bước đường đi tách làm hai." },
            { en: "When you use it, imagine you have the whole animal to look at, not just a picture.",
              vi: "Khi dùng khóa, hãy hình dung em có cả con vật thật để quan sát, không chỉ có tấm hình." }
          ], ideas: [2] },
          { pts: [
            { en: "This key identifies five animals: a crab, an earthworm, a dragonfly, a slug and a housefly.",
              vi: "Khóa này nhận biết năm con vật: cua, giun đất, chuồn chuồn, sên và ruồi nhà." },
            { en: "The first question is: does it have legs?",
              vi: "Câu hỏi đầu tiên là: nó có chân không?" }
          ], ideas: [3] },
          { fig: { svg: figAnimalKey, wide: true, caption: { en: "A dichotomous key drawn as a diagram", vi: "Khóa lưỡng phân vẽ dạng sơ đồ" } } },
          { pts: [
            { en: "To use the key: 1. Choose the one organism you want to identify.",
              vi: "Cách dùng khóa: 1. Chọn một sinh vật em muốn nhận biết." },
            { en: "2. Start at the top and answer the first question: yes or no?",
              vi: "2. Bắt đầu ở đầu khóa, trả lời câu hỏi thứ nhất: có hay không?" },
            { en: "3. Follow the line to the next question. ==Keep going until you reach a name==.",
              vi: "3. Đi theo đường nối tới câu hỏi tiếp theo. ==Cứ tiếp tục cho đến khi tới một cái tên==." }
          ], ideas: [4] },
          { pts: [
            { en: "The same key can also be written in a different way.",
              vi: "Cùng khóa đó cũng có thể viết theo một cách khác." },
            { en: "Instead of a question, each step is ==a pair of statements to choose from==.",
              vi: "Thay cho câu hỏi, mỗi bước là ==một cặp nhận định để chọn một==." },
            { en: "Instead of arrows, a number tells you which pair to go to next.",
              vi: "Thay cho mũi tên, một con số cho biết đi tới cặp nhận định nào tiếp theo." }
          ], ideas: [5] },
          { pts: [
            { en: "1a It has legs → go to 2.   1b It has no legs → go to 3.",
              vi: "1a Có chân → đi tới 2.   1b Không có chân → đi tới 3." },
            { en: "2a It has exactly six legs → go to 4.   2b It has more than six legs → crab.",
              vi: "2a Có đúng sáu chân → đi tới 4.   2b Có hơn sáu chân → cua." },
            { en: "3a Its body is made of rings → earthworm.   3b Its body is not made of rings → slug.",
              vi: "3a Thân gồm các đốt vòng → giun đất.   3b Thân không gồm các đốt vòng → sên." },
            { en: "4a It has four wings → dragonfly.   4b It has two wings → housefly.",
              vi: "4a Có bốn cánh → chuồn chuồn.   4b Có hai cánh → ruồi nhà." },
            { en: "Try it for the dragonfly: you pass through steps ==1a, 2a, 4a==.",
              vi: "Thử với chuồn chuồn: em đi qua các bước ==1a, 2a, 4a==." }
          ], ideas: [6] },
          { q: [
            { en: "Using the statement key, which steps would you go through to identify the earthworm?",
              vi: "Dùng khóa kiểu cặp nhận định, em đi qua những bước nào để nhận biết giun đất?" },
            { en: "Explain why this key is called a dichotomous key.",
              vi: "Giải thích vì sao khóa này được gọi là khóa lưỡng phân." }
          ] },

          { h: { en: "Using a key to identify species of fish", vi: "Dùng khóa để nhận biết các loài cá" } },
          { key: { en: "Use a diagram key to name four species of fish, ==one fish at a time==.",
                   vi: "Dùng khóa sơ đồ để gọi tên bốn loài cá, ==mỗi lần một con==." }, ideas: [7] },
          { pts: [
            { en: "The book's photos: A – a pinkish fish with dark spots; B – a stripy fish with long, spiny fins.",
              vi: "Ảnh trong sách: A – cá màu hồng có chấm đen; B – cá có sọc với vây dài nhiều gai." },
            { en: "C – a slim fish with stripes running along its body; D – an orange fish with white bands around it.",
              vi: "C – cá thon có sọc chạy dọc thân; D – cá màu cam có các vạch trắng quấn quanh thân." },
            { en: "Take one fish at a time, starting with fish A. Begin at the top of the key and work down to a name.",
              vi: "Xét từng con một, bắt đầu với cá A. Bắt đầu từ đầu khóa và đi xuống cho tới một cái tên." },
            { en: "Then do the same for fish B, and so on.",
              vi: "Rồi làm tương tự với cá B, và tiếp tục như vậy." }
          ], ideas: [7] },
          { fig: { svg: figFishKey, wide: true, caption: { en: "A key to four species of fish", vi: "Khóa nhận biết bốn loài cá" } } },
          { pts: [
            { en: "The same fish key can be written as pairs of statements. It starts like this:",
              vi: "Khóa cá này cũng viết được theo kiểu cặp nhận định. Nó bắt đầu như sau:" },
            { en: "1a The fish has stripes → go to 2.   1b The fish has no stripes → horn shark.",
              vi: "1a Cá có sọc → đi tới 2.   1b Cá không có sọc → cá mập sừng." },
            { en: "Which style do you find easier to use, and why?",
              vi: "Em thấy kiểu khóa nào dễ dùng hơn, và vì sao?" }
          ], ideas: [8] },
          { q: [
            { en: "Use the key to identify each of the four fish, A, B, C and D.",
              vi: "Dùng khóa để nhận biết từng con cá A, B, C và D." },
            { en: "Write out the whole fish key in the style that uses pairs of statements.",
              vi: "Viết lại toàn bộ khóa cá theo kiểu cặp nhận định." },
            { en: "Which style of key do you find easier to use? Why do you think it is easier?",
              vi: "Em thấy kiểu khóa nào dễ dùng hơn? Vì sao em nghĩ nó dễ hơn?" }
          ] },

          { h: { en: "Check your progress: using a key to classify", vi: "Kiểm tra tiến độ: dùng khóa để phân loại" } },
          { key: { en: "A key can also sort animals ==into groups==, such as classes, not just give their names.",
                   vi: "Khóa còn dùng để xếp động vật ==vào các nhóm==, như các lớp, không chỉ để gọi tên." }, ideas: [9] },
          { pts: [
            { en: "1a has three pairs of legs → class insects.   1b has more than three pairs of legs → go to 2.",
              vi: "1a có ba đôi chân → lớp côn trùng.   1b có hơn ba đôi chân → đi tới 2." },
            { en: "2a body has many segments (rings), a pair of legs on each → class myriapods.   2b not → go to 3.",
              vi: "2a thân nhiều đốt (vòng), mỗi đốt một đôi chân → lớp nhiều chân.   2b không → đi tới 3." },
            { en: "3a has eight legs → class arachnids.   3b has more than eight legs → class crustacea.",
              vi: "3a có tám chân → lớp hình nhện.   3b có hơn tám chân → lớp giáp xác." }
          ], ideas: [9] },
          { q: [
            { en: "The book shows five animals: a spider, a fly, a damselfly, a centipede and a woodlouse. Use the key to put each one into its class.",
              vi: "Sách cho năm con vật: nhện, ruồi, chuồn chuồn kim, rết và mọt ẩm (woodlouse). Dùng khóa để xếp mỗi con vào đúng lớp." }
          ] }
        ]
      },

      // ======================= 4.5 Constructing keys =======================
      "4.5": {
        defs: {
          "dichotomous key": { en: "a key in which every question (or pair of statements) splits the organisms into two groups", vi: "khóa trong đó mỗi câu hỏi (hoặc cặp nhận định) chia các sinh vật làm hai nhóm" },
          "peer assessment": { en: "checking and marking a classmate's work, so that you both learn how to do better", vi: "bạn cùng lớp kiểm tra và chấm bài của nhau, để cả hai biết cách làm tốt hơn" },
          "feedback": { en: "comments from someone who tried your work, telling you what worked and what to improve", vi: "nhận xét của người đã dùng thử sản phẩm của em: chỗ nào tốt, chỗ nào cần sửa" },
          "classify": { en: "to sort organisms into groups, such as species", vi: "xếp sinh vật vào các nhóm, ví dụ các loài" },
          "habitat": { en: "the place where an organism lives", vi: "nơi một sinh vật sống" },
          "extinct": { en: "gone for ever: no member of the species is left alive anywhere", vi: "mất đi vĩnh viễn: không còn cá thể nào của loài còn sống ở bất kì đâu" }
        },
        blocks: [
          { h: { en: "Getting started", vi: "Khởi động" } },
          { key: { en: "A good key question gives ==everyone the same answer==.",
                   vi: "Câu hỏi tốt trong khóa cho ==mọi người cùng một câu trả lời==." }, ideas: [0] },
          { pts: [
            { en: "Here are four questions that could be part of a **dichotomous key** to identify plants:",
              vi: "Đây là bốn câu hỏi có thể dùng trong một **khóa lưỡng phân (dichotomous key)** để nhận biết thực vật:" },
            { en: "Is the plant tall?   Do its flowers have five or more petals?",
              vi: "Cây có cao không?   Hoa có từ năm cánh trở lên không?" },
            { en: "Does the plant have dark green leaves?   Are the leaves darker on the upper surface than on the lower surface?",
              vi: "Cây có lá xanh đậm không?   Mặt trên lá có sẫm màu hơn mặt dưới không?" }
          ], ideas: [0] },
          { q: [
            { en: "With a partner, decide which **two** of these questions would not be good to use in a key. Explain your answer.",
              vi: "Cùng bạn, quyết định **hai** câu hỏi nào không tốt để dùng trong khóa. Giải thích." }
          ] },

          { h: { en: "Constructing a key", vi: "Xây dựng một khóa" } },
          { key: { en: "To build a key, ==keep splitting a group into two== until each organism stands alone.",
                   vi: "Để xây dựng khóa, ==cứ chia đôi từng nhóm== cho đến khi mỗi sinh vật đứng riêng." }, ideas: [1, 2, 3, 4] },
          { pts: [
            { en: "The book shows photos of four learners: Deidre, Ben, Ari and Elsa.",
              vi: "Sách có ảnh bốn bạn: Deidre, Ben, Ari và Elsa." },
            { en: "Imagine you are making a key so that someone else can identify each of them.",
              vi: "Hãy tưởng tượng em làm một khóa để người khác nhận ra từng bạn." }
          ], ideas: [1] },
          { pts: [
            { en: "Step 1: find a way to split all the learners into two groups, e.g. male and female.",
              vi: "Bước 1: tìm cách chia tất cả các bạn thành hai nhóm, ví dụ nam và nữ." },
            { en: "So the first question could be: 'Is the learner female?'",
              vi: "Vậy câu hỏi đầu tiên có thể là: “Bạn này có phải nữ không?”" }
          ], ideas: [2] },
          { pts: [
            { en: "Step 2: look at just one of the groups – the girls, say – and find a way to split it in two, e.g. by hair colour.",
              vi: "Bước 2: chỉ nhìn một nhóm – ví dụ các bạn nữ – và tìm cách chia nhóm này làm hai, ví dụ theo màu tóc." }
          ], ideas: [3] },
          { pts: [
            { en: "Step 3: ==repeat Step 2== until you have a way to identify every learner in turn.",
              vi: "Bước 3: ==lặp lại bước 2== cho đến khi nhận biết được lần lượt từng bạn." },
            { en: "Then use your ideas in the next activity.",
              vi: "Sau đó dùng các ý này cho hoạt động tiếp theo." }
          ], ideas: [4] },

          { h: { en: "Making keys to identify four learners", vi: "Làm khóa để nhận biết bốn bạn học sinh" } },
          { key: { en: "Finish a diagram key, then ==rewrite it as pairs of statements==.",
                   vi: "Hoàn thành một khóa sơ đồ, rồi ==viết lại nó bằng các cặp nhận định==." }, ideas: [5] },
          { fig: { svg: figLearnerKey, wide: true, caption: { en: "Copy and complete: write the two missing questions", vi: "Chép và hoàn thành: viết hai câu hỏi còn trống" } } },
          { pts: [
            { en: "The key starts 'Is the learner male?'. Yes leads to Ben and Ari; No leads to Deidre and Elsa.",
              vi: "Khóa bắt đầu bằng “Bạn này có phải nam không?”. Có dẫn tới Ben và Ari; Không dẫn tới Deidre và Elsa." },
            { en: "Write your own question in each empty box.",
              vi: "Tự viết câu hỏi vào mỗi ô trống." },
            { en: "Then write the key in the other style, with pairs of statements 1a and 1b, 2a and 2b, and so on.",
              vi: "Sau đó viết khóa theo kiểu kia, với các cặp nhận định 1a và 1b, 2a và 2b, và cứ thế." },
            { en: "Use the same pairs of features as before – or challenge yourself with different ones.",
              vi: "Dùng lại các cặp đặc điểm như trước – hoặc thử thách bản thân bằng những cặp khác." }
          ], ideas: [5] },

          { h: { en: "Peer assessment", vi: "Đánh giá đồng đẳng" } },
          { key: { en: "In **peer assessment** you mark a partner's key – and ==both learn how to do better==.",
                   vi: "Trong **đánh giá đồng đẳng (peer assessment)** em chấm khóa của bạn – và ==cả hai học cách làm tốt hơn==." }, ideas: [6] },
          { pts: [
            { en: "Swap keys. For each statement below give 2 marks (really well), 1 mark (quite well) or 0 (very badly or not at all).",
              vi: "Đổi khóa cho nhau. Với mỗi tiêu chí dưới đây chấm 2 điểm (rất tốt), 1 điểm (khá tốt) hoặc 0 (rất kém hoặc không làm)." },
            { en: "The key is made of pairs of statements to choose from.",
              vi: "Khóa gồm các cặp nhận định để chọn." },
            { en: "It is ==easy to choose== between the two statements every time.",
              vi: "Mỗi lần đều ==dễ chọn== giữa hai nhận định." },
            { en: "There are ==no more than three pairs== of statements.",
              vi: "Có ==không quá ba cặp== nhận định." },
            { en: "The key works: someone can use it to identify all four learners.",
              vi: "Khóa dùng được: người khác nhận ra được cả bốn bạn." },
            { en: "Look at the marks together: what could each of you do better next time?",
              vi: "Cùng xem lại điểm: lần sau mỗi người có thể làm tốt hơn ở chỗ nào?" }
          ], ideas: [6] },

          { h: { en: "Writing a key to identify species of cat", vi: "Viết khóa để nhận biết các loài mèo" } },
          { key: { en: "Write your own key, test it on a partner, then use their **feedback** to improve it.",
                   vi: "Tự viết khóa, cho bạn dùng thử, rồi dựa vào **góp ý (feedback)** của bạn để sửa khóa." }, ideas: [7, 8] },
          { pts: [
            { en: "The book shows four species of cat: Pallas's cat, the leopard, the lynx and the tiger.",
              vi: "Sách cho ảnh bốn loài mèo: mèo Pallas, báo hoa mai, linh miêu và hổ." },
            { en: "Write a key that someone could use to identify them. Either style of key is fine.",
              vi: "Viết một khóa giúp người khác nhận biết chúng. Kiểu khóa nào cũng được." }
          ], ideas: [7] },
          { pts: [
            { en: "Swap keys with a partner and ask them to try yours out. ==Does it work?==",
              vi: "Đổi khóa với bạn và nhờ bạn dùng thử khóa của em. ==Nó có dùng được không?==" },
            { en: "Ask for ideas to improve it, then change your key so it works better.",
              vi: "Xin bạn gợi ý cách cải thiện, rồi sửa khóa cho dùng tốt hơn." },
            { en: "By the end you should be able to write your own key and improve it using a user's feedback.",
              vi: "Cuối bài, em cần tự viết được khóa và cải thiện nó nhờ góp ý của người dùng." }
          ], ideas: [8] },
          { q: [
            { en: "What problems did you have when writing your key? How did you solve them?",
              vi: "Em gặp khó khăn gì khi viết khóa? Em đã giải quyết thế nào?" }
          ] },

          { h: { en: "Project: Consequences of classifying organisms", vi: "Dự án: Hệ quả của việc phân loại sinh vật" } },
          { key: { en: "How we **classify** organisms can decide ==whether they are protected==.",
                   vi: "Cách ta **phân loại (classify)** sinh vật có thể quyết định ==chúng có được bảo vệ hay không==." }, ideas: [9] },
          { pts: [
            { en: "Biologists sometimes disagree on whether two kinds of organism are one species or two.",
              vi: "Các nhà sinh học đôi khi không đồng ý hai loại sinh vật là một loài hay hai loài." },
            { en: "This can lead to arguments about saving a kind of organism, or protecting its **habitat**.",
              vi: "Điều đó có thể gây tranh cãi về việc có cứu một loại sinh vật, hay bảo vệ **môi trường sống (habitat)** của nó không." },
            { en: "In a group, think about how these decisions affect survival, and make a short play showing different viewpoints.",
              vi: "Theo nhóm, suy nghĩ các quyết định ấy ảnh hưởng thế nào tới sự sống còn, rồi dựng một vở kịch ngắn thể hiện các quan điểm khác nhau." }
          ], ideas: [9] },
          { pts: [
            { en: "Imagine a small rainforest. Farmers want to plant coffee trees; traders want a factory to process and pack the beans.",
              vi: "Hãy tưởng tượng một khu rừng mưa nhỏ. Nông dân muốn trồng cà phê; người buôn muốn xây nhà máy chế biến và đóng gói hạt." },
            { en: "Some biologists count 200 bird species there. If the forest is cut down, some may become **extinct**.",
              vi: "Một số nhà sinh học đếm được 200 loài chim ở đó. Nếu chặt rừng, một số loài có thể bị **tuyệt chủng (extinct)**." },
            { en: "Other biologists say 100 of these 'species' are ==not separate species at all==.",
              vi: "Các nhà sinh học khác nói 100 “loài” trong số đó ==hoàn toàn không phải là loài riêng==." }
          ], ideas: [10] },
          { pts: [
            { en: "Biologist 1: 'There are at least 200 different bird species here.'",
              vi: "Nhà sinh học 1: “Ở đây chắc chắn có ít nhất 200 loài chim khác nhau.”" },
            { en: "Biologist 2: 'Many of your species are not real species – but there are surely at least 100.'",
              vi: "Nhà sinh học 2: “Nhiều ‘loài’ của anh không phải loài thật – nhưng chắc chắn có ít nhất 100 loài.”" },
            { en: "Trader: 'A coffee packing factory here would give jobs to many people.' Farmer: 'Coffee here would earn me a lot of money.'",
              vi: "Người buôn: “Nhà máy đóng gói cà phê ở đây sẽ tạo việc làm cho nhiều người.” Nông dân: “Trồng cà phê ở đây tôi sẽ kiếm được nhiều tiền.”" },
            { en: "You could add other people, e.g. children who play in the forest, or someone from an international conservation group.",
              vi: "Có thể thêm nhân vật khác, như trẻ em hay chơi trong rừng, hoặc người của một tổ chức bảo tồn quốc tế." }
          ], ideas: [11] }
        ]
      }
    }
  });
})();

// 🔭 Going further — "Did you know?" cards (one per point of each section's `extend`; BOOKPAGE_GUIDE.md)
(function (pg) {
  const s = pg.sections;
  s["4.1"].extend = [
    { src: 0, icon: "🧠", tag: { en: "Memory trick", vi: "Mẹo ghi nhớ" },
      q: { en: "Is there a trick to remember all seven characteristics?", vi: "Có mẹo nào nhớ đủ bảy đặc trưng không?" },
      a: { en: "Yes: ==MRS GREN== – Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.",
           vi: "Có: MRS GREN – Movement (vận động), Respiration (hô hấp), Sensitivity (cảm ứng), Growth (sinh trưởng), Reproduction (sinh sản), Excretion (bài tiết), Nutrition (dinh dưỡng)." } },
    { src: 1, icon: "🚗", tag: { en: "Think", vi: "Suy nghĩ" },
      q: { en: "So, is a car alive?", vi: "Vậy ô tô có sống không?" },
      a: { en: "No. It uses fuel and oxygen, gives off CO₂, moves and may have sensors – but it ==cannot grow or reproduce by itself==.",
           vi: "Không. Nó dùng nhiên liệu và oxygen, thải CO₂, chuyển động và có thể có cảm biến – nhưng nó không tự lớn lên hay tự sinh sản được." } },
    { src: 2, icon: "🌿", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Can plants move?", vi: "Thực vật có cử động được không?" },
      a: { en: "Yes, slowly: shoots turn towards the light and flowers open and close. The sensitive plant (mimosa) ==folds its leaves when touched== – that is sensitivity.",
           vi: "Có, nhưng chậm: chồi hướng về phía ánh sáng, hoa nở rồi khép. Cây xấu hổ (mimosa) cụp lá ngay khi bị chạm – đó là cảm ứng." } },
    { src: 3, icon: "🌰", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Is a dry seed in a packet alive?", vi: "Hạt khô trong gói có sống không?" },
      a: { en: "Yes! It respires very slowly and only germinates when it gets water and warmth. Organisms ==do not always clearly show all seven== characteristics.",
           vi: "Có! Nó hô hấp rất chậm và chỉ nảy mầm khi có nước và hơi ấm. Không phải lúc nào sinh vật cũng thể hiện rõ cả bảy đặc trưng." } },
    { src: 4, icon: "🌙", tag: { en: "Plants", vi: "Thực vật" },
      q: { en: "Do plants respire at night?", vi: "Ban đêm cây có hô hấp không?" },
      a: { en: "Plants respire ==all day and all night==. They excrete too, giving out oxygen, carbon dioxide and water vapour through their leaves.",
           vi: "Cây hô hấp cả ngày lẫn đêm. Cây cũng bài tiết, thải oxygen, carbon dioxide và hơi nước qua lá." } },
    { src: 5, icon: "🐸", tag: { en: "Adaptation", vi: "Thích nghi" },
      q: { en: "Why does a frog have long back legs?", vi: "Vì sao ếch có chân sau dài?" },
      a: { en: "Every organism is ==adapted to where it lives==: strong back legs let a frog jump. Fins and webbed feet help swimmers, thick fur keeps out cold, spines protect, hollow bones make birds light.",
           vi: "Mỗi sinh vật đều thích nghi với nơi nó sống: chân sau khỏe giúp ếch nhảy. Vây và chân màng giúp bơi, lông dày giữ ấm, gai để tự vệ, xương rỗng giúp chim nhẹ." } }
  ];
  s["4.2"].extend = [
    { src: 0, icon: "📏", tag: { en: "Size", vi: "Kích thước" },
      q: { en: "How much smaller than a cell is a flu virus?", vi: "Virus cúm nhỏ hơn tế bào bao nhiêu?" },
      a: { en: "A flu virus is about 0.0001 mm (100 nanometres) across; a cheek cell is about 0.06 mm – ==about 600 times wider==.",
           vi: "Virus cúm rộng khoảng 0,0001 mm (100 nanomet); tế bào má rộng khoảng 0,06 mm – rộng gấp khoảng 600 lần." } },
    { src: 1, icon: "💊", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "Do antibiotics cure flu?", vi: "Kháng sinh có chữa được cúm không?" },
      a: { en: "No. Antibiotics kill bacteria, ==not viruses==, so they do not cure flu or a cold caused by a virus.",
           vi: "Không. Kháng sinh diệt vi khuẩn, không diệt virus, nên không chữa được cúm hay cảm lạnh do virus gây ra." } },
    { src: 2, icon: "💉", tag: { en: "Health", vi: "Sức khoẻ" },
      q: { en: "How does a vaccine protect you?", vi: "Vaccine bảo vệ em như thế nào?" },
      a: { en: "It helps your body ==recognise a kind of virus before you are infected==. Vietnam's Expanded Programme on Immunisation vaccinates children against measles, polio, hepatitis B and more.",
           vi: "Nó giúp cơ thể nhận ra một loại virus trước khi bị nhiễm. Chương trình Tiêm chủng mở rộng của Việt Nam tiêm cho trẻ vaccine phòng sởi, bại liệt, viêm gan B…" } },
    { src: 3, icon: "🦟", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Which virus do mosquitoes spread in Vietnam?", vi: "Ở Việt Nam muỗi truyền virus nào?" },
      a: { en: "The dengue virus, which causes dengue fever. ==Aedes mosquitoes== carry it from one person to another.",
           vi: "Virus Dengue gây bệnh sốt xuất huyết. Muỗi vằn (Aedes) mang virus từ người này sang người khác." } }
  ];
  s["4.3"].extend = [
    { src: 0, icon: "🦁", tag: { en: "Hint", vi: "Gợi ý" },
      q: { en: "If lions and tigers can breed, why are they two species?", vi: "Sư tử và hổ giao phối được, sao vẫn là hai loài?" },
      a: { en: "Ligers are infertile, so lions and tigers ==cannot produce fertile offspring== – by the definition, they are two species.",
           vi: "Sư hổ bất thụ, nên sư tử và hổ không tạo ra được con hữu thụ – theo định nghĩa, chúng là hai loài." } },
    { src: 1, icon: "🐴", tag: { en: "Animals", vi: "Động vật" },
      q: { en: "What is a mule?", vi: "Con la là gì?" },
      a: { en: "The young of a male donkey and a female horse: strong and good at pulling heavy loads, but ==almost always infertile== – more proof that horses and donkeys are two species.",
           vi: "Con của lừa đực và ngựa cái: khỏe, kéo hàng nặng giỏi, nhưng gần như luôn bất thụ – thêm bằng chứng ngựa và lừa là hai loài." } },
    { src: 2, icon: "🐕", tag: { en: "Variation", vi: "Biến dị" },
      q: { en: "Are a Chihuahua and a Tibetan Mastiff one species?", vi: "Chó Chihuahua và chó ngao Tây Tạng có cùng loài không?" },
      a: { en: "Yes! All dog breeds breed together and their puppies are fertile, so they are ==one species==. Their different shapes are just variation.",
           vi: "Có! Mọi giống chó đều giao phối được với nhau và chó con hữu thụ, nên chúng là một loài. Hình dáng khác nhau chỉ là biến dị." } },
    { src: 3, icon: "🦌", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Are big new animals still being discovered?", vi: "Người ta còn phát hiện thú lớn mới không?" },
      a: { en: "Yes: the saola was found in Vu Quang (Ha Tinh) in 1992 – a large mammal ==new to science==. Many species in Vietnam are still not fully known.",
           vi: "Có: sao la được phát hiện ở Vũ Quang (Hà Tĩnh) năm 1992 – một loài thú lớn mới với khoa học. Nhiều loài ở Việt Nam vẫn chưa được biết đầy đủ." } },
    { src: 4, icon: "🏷️", tag: { en: "Names", vi: "Tên gọi" },
      q: { en: "Does every species have one name used worldwide?", vi: "Mỗi loài có một tên dùng khắp thế giới không?" },
      a: { en: "Yes, a two-part scientific name: humans are ==Homo sapiens== and tigers are Panthera tigris.",
           vi: "Có, một tên khoa học gồm hai phần: người là Homo sapiens, hổ là Panthera tigris." } }
  ];
  s["4.4"].extend = [
    { src: 0, icon: "🐟", tag: { en: "Answer", vi: "Đáp án" },
      q: { en: "What does the whole fish key look like as statements?", vi: "Toàn bộ khóa cá viết theo cặp nhận định ra sao?" },
      a: { en: "1a stripes → 2; 1b no stripes → horn shark. 2a stripes vertical → 3; 2b not vertical → zebra fish. 3a fins have spines → dragon fish; 3b no spines → clown fish.",
           vi: "1a có sọc → 2; 1b không sọc → cá mập sừng. 2a sọc thẳng đứng → 3; 2b không thẳng đứng → cá ngựa vằn. 3a vây có gai → cá rồng; 3b vây không gai → cá hề." } },
    { src: 1, icon: "⚠️", tag: { en: "Careful", vi: "Lưu ý" },
      q: { en: "Can a key name any organism?", vi: "Khóa có gọi tên được mọi sinh vật không?" },
      a: { en: "No – only the organisms it was written for. Meet a new one that is not in the key and ==the key will give a wrong name==.",
           vi: "Không – chỉ những sinh vật mà khóa được viết cho. Gặp một sinh vật mới không có trong khóa thì khóa sẽ cho ra tên sai." } },
    { src: 2, icon: "📱", tag: { en: "Technology", vi: "Công nghệ" },
      q: { en: "Can a phone app identify a plant?", vi: "Ứng dụng điện thoại nhận biết được cây không?" },
      a: { en: "Apps can name plants, birds and insects from a photo, but scientists ==still use keys to check carefully==.",
           vi: "Ứng dụng có thể gọi tên cây, chim, côn trùng từ một bức ảnh, nhưng nhà khoa học vẫn dùng khóa để kiểm tra kĩ." } },
    { src: 3, icon: "🌳", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "How do researchers survey a national park?", vi: "Nhà nghiên cứu khảo sát vườn quốc gia thế nào?" },
      a: { en: "Parks such as Cuc Phuong and Cat Tien hold thousands of plant and animal species. Researchers identify them with ==keys written for each group== of organisms.",
           vi: "Các vườn như Cúc Phương, Cát Tiên có hàng nghìn loài thực vật và động vật. Nhà nghiên cứu nhận biết chúng bằng khóa viết riêng cho từng nhóm sinh vật." } },
    { src: 4, icon: "🦴", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "What is a vertebrate?", vi: "Động vật có xương sống là gì?" },
      a: { en: "An animal with a ==backbone==. Vertebrates form 5 classes: fish, amphibians, reptiles, birds and mammals.",
           vi: "Động vật có xương sống. Chúng gồm 5 lớp: cá, lưỡng cư, bò sát, chim và thú." } },
    { src: 5, icon: "🐠", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "How are fish different from amphibians?", vi: "Cá khác lưỡng cư thế nào?" },
      a: { en: "Fish: scales, fins, breathe with gills, no legs. Amphibians such as frogs: moist, smooth skin with no scales; tadpoles live in water with gills, ==adults have legs and lungs==.",
           vi: "Cá: có vảy, vây, thở bằng mang, không có chân. Lưỡng cư như ếch: da ẩm, trơn, không vảy; nòng nọc sống dưới nước thở bằng mang, con trưởng thành có chân và phổi." } },
    { src: 6, icon: "🦎", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "How do reptiles, birds and mammals differ?", vi: "Bò sát, chim và thú khác nhau thế nào?" },
      a: { en: "Reptiles: dry scaly skin, most have legs (not snakes), eggs with leathery shells. Birds: feathers, wings, a beak. Mammals: fur or hair, feed young on milk. ==All three breathe with lungs==.",
           vi: "Bò sát: da khô có vảy, đa số có chân (rắn thì không), trứng vỏ dai. Chim: lông vũ, cánh, mỏ. Thú: lông mao, nuôi con bằng sữa. Cả ba đều thở bằng phổi." } },
    { src: 7, icon: "🕷️", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "What are animals without a backbone called?", vi: "Động vật không có xương sống gọi là gì?" },
      a: { en: "==Invertebrates==. Insects: 6 legs, body in 3 parts, often wings. Arachnids: 8 legs (spiders). Crustaceans: hard shell, many legs (crab, water louse). Molluscs: soft body, often a shell (snail, slug).",
           vi: "Động vật không xương sống. Côn trùng: 6 chân, cơ thể 3 phần, nhiều loài có cánh. Hình nhện: 8 chân. Giáp xác: vỏ cứng, nhiều chân (cua, rận nước). Thân mềm: thân mềm, thường có vỏ (ốc, sên)." } },
    { src: 8, icon: "🥚", tag: { en: "Groups", vi: "Nhóm" },
      q: { en: "Which animals lay eggs with shells?", vi: "Những con vật nào đẻ trứng có vỏ?" },
      a: { en: "==Reptiles and birds==, on land. Fish and amphibians lay eggs without hard shells in water (frog spawn dries out on land). Most mammals give birth to live young fed on milk, and have fur and outer ears.",
           vi: "Bò sát và chim, đẻ trên cạn. Cá và lưỡng cư đẻ trứng không vỏ cứng trong nước (trứng ếch khô đi trên cạn). Đa số thú đẻ con, nuôi con bằng sữa, có lông và tai ngoài." } },
    { src: 9, icon: "🦖", tag: { en: "History", vi: "Lịch sử" },
      q: { en: "How can we classify animals that died out long ago?", vi: "Làm sao phân loại những con vật đã chết từ rất lâu?" },
      a: { en: "From ==fossils== kept in sedimentary rock. Archaeopteryx had feathers and wings like a bird but teeth and a long bony tail like a reptile. Colours and soft parts rarely survive, so drawings are partly a guess.",
           vi: "Nhờ hoá thạch trong đá trầm tích. Chim thuỷ tổ có lông vũ và cánh như chim nhưng có răng và đuôi xương dài như bò sát. Màu sắc và phần mềm hiếm khi còn, nên tranh vẽ phần nào là phỏng đoán." } }
  ];
  s["4.5"].extend = [
    { src: 0, icon: "🌵", tag: { en: "Hint", vi: "Gợi ý" },
      q: { en: "Which two plant questions make a poor key?", vi: "Hai câu hỏi nào về cây không tốt cho khóa?" },
      a: { en: "'Is the plant tall?' and 'Does it have dark green leaves?' – people judge tall or dark differently. Counting petals or comparing leaf sides ==gives everyone the same answer==.",
           vi: "“Cây có cao không?” và “Lá có xanh đậm không?” – mỗi người đánh giá cao hay đậm khác nhau. Đếm cánh hoa hay so hai mặt lá thì ai cũng ra cùng câu trả lời." } },
    { src: 1, icon: "🔢", tag: { en: "Maths", vi: "Toán" },
      q: { en: "How many questions does a key need?", vi: "Một khóa cần bao nhiêu câu hỏi?" },
      a: { en: "Each question splits a group in two, so n organisms need ==at least n − 1== questions: 4 organisms need 3, 10 need 9.",
           vi: "Mỗi câu hỏi chia một nhóm làm hai, nên n sinh vật cần ít nhất n − 1 câu hỏi: 4 sinh vật cần 3, 10 sinh vật cần 9." } },
    { src: 2, icon: "🔍", tag: { en: "Tip", vi: "Mẹo" },
      q: { en: "Why avoid 'Is it bigger than the others?' in a key?", vi: "Vì sao tránh câu “Nó có to hơn những con khác không?”" },
      a: { en: "Someone using a key usually has ==only one specimen== in front of them. Use features that can be counted or measured.",
           vi: "Người dùng khóa thường chỉ có một mẫu vật trước mặt. Hãy dùng đặc điểm đếm được hoặc đo được." } },
    { src: 3, icon: "🐢", tag: { en: "Vietnam", vi: "Việt Nam" },
      q: { en: "Why does naming a species correctly matter?", vi: "Vì sao cần gọi đúng tên loài?" },
      a: { en: "Vietnam's Red Data Book lists threatened species such as the saola, the Tonkin snub-nosed monkey and the Hoan Kiem turtle. ==Identifying a species correctly== is the first step to protecting it.",
           vi: "Sách Đỏ Việt Nam ghi các loài bị đe doạ như sao la, voọc mũi hếch và rùa Hoàn Kiếm. Nhận biết đúng loài là bước đầu tiên để bảo vệ nó." } }
  ];
})((window.GAME_PAGE || []).find(function (p) { return p.book === "s7" && p.unit === 4; }));
