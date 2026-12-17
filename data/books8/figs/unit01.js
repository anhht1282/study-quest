// 📖 Book figures of Unit 1 "Respiration" (Science Learner's Book 8, pages 8–39), redrawn and played step by step.
// Every label comes from the page named in "page". Shapes are computed below from the book's drawings. Format: BOOKFIG_GUIDE.md
// Each figure stops before the answers to the book's own questions.
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  function r(n) { return Math.round(n * 100) / 100; }
  // a drawing frame: page-drawing coordinates (x right, y down) → graph units (y up)
  function frame(k, dx, top) { return function (x, y) { return [r((x + dx) * k), r((top - y) * k)]; }; }
  // points along a cubic Bézier curve (drawing coordinates)
  function bez(p0, p1, p2, p3, n) {
    var out = [];
    for (var i = 0; i <= n; i++) {
      var t = i / n, u = 1 - t;
      out.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
    return out;
  }
  // points along a circle arc (drawing coordinates, degrees measured clockwise on the page)
  function arcPts(cx, cy, rad, d0, d1, n) {
    var out = [];
    for (var i = 0; i <= n; i++) { var a = (d0 + (d1 - d0) * i / n) * Math.PI / 180; out.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)]); }
    return out;
  }
  function map(P, pts) { return pts.map(function (p) { return P(p[0], p[1]); }); }
  // a label: a leader line from the part to the text
  function lbl(P, part, at, text, anchor) {
    var a = P(at[0], at[1]), b = P(part[0], part[1]);
    return [{ seg: { from: a, to: b, color: "h", width: 1.2 } }, { note: { at: [r(a[0] + (anchor === "end" ? -0.3 : anchor === "start" ? 0.3 : 0)), a[1]], text: text, anchor: anchor || "middle" } }];
  }
  function lines(P, at, texts, anchor, gap, color) {
    var a = P(at[0], at[1]);
    return texts.map(function (t, i) { return { note: { at: [a[0], r(a[1] - i * gap)], text: t, anchor: anchor || "middle", color: color } }; });
  }
  function S(vi, en, show) { return { say: { vi: vi, en: en }, show: show }; }
  var RBC = "#d9363e", PL = "#f3dc8a", LUNG = "#e98fa0", RIB = "#f08a2c", AIR = "#6fb3e0", NUC = "#6b3fa0";
  var figs = [];

  // ===== 1.1 The human respiratory system (p. 9) =====
  (function () {
    var P = function (x, y) { return [r(20 + (x - 190) * 0.115), r((360 - y) * 0.115)]; };
    var body = map(P, [].concat(bez([285, 136], [285, 128], [285, 118], [285, 112], 2), bez([285, 112], [262, 112], [256, 98], [258, 84], 6), [[250, 76], [257, 70]], bez([257, 70], [252, 40], [270, 16], [300, 16], 8), bez([300, 16], [330, 16], [348, 38], [346, 66], 8), bez([346, 66], [345, 86], [336, 100], [322, 108], 6), [[324, 136]], bez([324, 136], [360, 140], [404, 150], [414, 170], 6), [[414, 350]]));
    var left = map(P, [].concat(bez([285, 136], [240, 140], [200, 152], [190, 172], 6), [[190, 350]]));
    var lungL = map(P, [].concat(bez([290, 196], [290, 186], [282, 182], [270, 184], 4), bez([270, 184], [236, 190], [212, 236], [210, 300], 10), bez([210, 300], [210, 322], [222, 330], [240, 326], 4), bez([240, 326], [262, 322], [286, 316], [292, 310], 4)));
    var lungR = lungL.map(function (p) { return [r(2 * P(294, 0)[0] - p[0]), p[1]]; });
    var ribsL = [], ribsR = [];
    for (var k = 0; k < 11; k++) { var yy = 190 + k * 13, b = 4 * Math.sin(k / 10 * Math.PI); ribsL.push(P(201 - b, yy)); ribsR.push(P(387 + b, yy)); }
    function chain(pts) {
      var o = [];
      for (var i = 0; i < pts.length - 1; i++) o.push({ seg: { from: pts[i], to: pts[i + 1], color: RIB, width: 5 } });
      pts.forEach(function (p) { o.push({ circle: { at: p, r: 0.3, fill: "#ffffff", solid: true, color: "a" } }); });
      return o;
    }
    var sacs = [];
    for (var i = 0; i < 40; i++) { var a = i * 2.39996, rr = 32 * Math.sqrt((i + 0.5) / 40); sacs.push({ circle: { at: P(338 + rr * Math.cos(a), 262 + 1.6 * rr * Math.sin(a)), r: 0.33, fill: "#ffffff", solid: true, color: "a" } }); }
    [[232, 262], [248, 270], [262, 278]].forEach(function (p) { [[-3, 2], [2, 4], [0, -1]].forEach(function (d) { sacs.push({ circle: { at: P(p[0] + d[0], p[1] + d[1]), r: 0.3, fill: "#ffffff", solid: true, color: "a" } }); }); });
    var rings = [];
    for (var y = 126; y < 196; y += 7) rings.push({ seg: { from: P(289, y), to: P(297, y), color: "a", width: 1 } });
    figs.push({
      book: "s8", unit: 1, sec: "1.1", at: 4, page: 9,
      title: { vi: "Hệ hô hấp của người: lần lượt từng bộ phận", en: "The human respiratory system, part by part" },
      graph: { x: [0, 46.5], y: [0, 40.5], plain: true, equal: true, h: 452 },
      steps: [
        S("Không khí vào cơ thể qua mũi hoặc miệng.", "Air gets into the body through the nose or the mouth.",
          [{ poly: { pts: body, open: true, color: "a" } }, { poly: { pts: left, open: true, color: "a" } },
           { curve: { pts: map(P, bez([256, 72], [270, 70], [286, 72], [291, 96], 8)), color: AIR } }, { curve: { pts: map(P, bez([262, 90], [274, 88], [284, 90], [291, 98], 6)), color: AIR } }]
            .concat(lbl(P, [256, 72], [175, 52], "entrance to nose", "end"), lbl(P, [262, 90], [175, 74], "entrance to mouth", "end"))),
        S("Mũi và miệng đều thông với khí quản (windpipe). Ở đầu trên khí quản là thanh quản (voicebox); các vòng sụn giữ cho khí quản luôn mở.", "Both lead to the trachea (windpipe). At its top is the larynx (voicebox); rings of cartilage keep the trachea open.",
          [{ rect: { from: P(286, 122), to: P(300, 108), fill: "#f2c6a0", solid: true, color: "a" } }, { rect: { from: P(289, 198), to: P(297, 122), fill: AIR, color: "a" } }].concat(rings,
            lbl(P, [287, 114], [175, 98], "voicebox (larynx)", "end"), lbl(P, [289, 142], [175, 122], "windpipe (trachea)", "end"), lbl(P, [289, 168], [175, 146], "rings of cartilage", "end"))),
        S("Khí quản chia thành hai phế quản, mỗi phế quản vào một lá phổi; mỗi phế quản lại chia thành các tiểu phế quản.", "The trachea splits into two bronchi, one for each lung. Each bronchus divides into smaller bronchioles.",
          [{ poly: { pts: lungL, fill: LUNG, color: "a" } }, { poly: { pts: lungR, fill: LUNG, color: "a" } },
           { seg: { from: P(291, 198), to: P(262, 222), color: AIR, width: 5 } }, { seg: { from: P(297, 198), to: P(326, 222), color: AIR, width: 5 } },
           { seg: { from: P(262, 222), to: P(246, 246), color: AIR, width: 3 } }, { seg: { from: P(262, 222), to: P(268, 252), color: AIR, width: 3 } },
           { seg: { from: P(246, 246), to: P(232, 262), color: AIR, width: 2 } }, { seg: { from: P(246, 246), to: P(248, 270), color: AIR, width: 2 } }, { seg: { from: P(268, 252), to: P(262, 278), color: AIR, width: 2 } }]
            .concat(lbl(P, [232, 210], [175, 176], "lung", "end"), lbl(P, [276, 212], [175, 200], "bronchus (plural: bronchi)", "end"), lbl(P, [257, 262], [175, 224], "bronchiole", "end"))),
        S("Các tiểu phế quản tận cùng bằng rất nhiều túi khí nhỏ li ti – lá phổi bên phải được vẽ với các túi khí.", "The bronchioles end in many tiny air sacs. The lung on the right is drawn full of them.",
          sacs.concat(lbl(P, [229, 264], [175, 248], "air sacs", "end"))),
        S("Bao quanh phổi là xương sườn, các cơ giữa xương sườn (cơ liên sườn) và bên dưới là cơ hoành.", "Around the lungs are the rib bones and the muscles between them (intercostal muscles). Underneath is the diaphragm.",
          chain(ribsL).concat(chain(ribsR), [{ curve: { pts: map(P, bez([200, 334], [262, 309], [326, 309], [388, 334], 12)), color: "#c0605a" } }],
            lbl(P, [199, 255], [175, 272], "rib bone", "end"), lbl(P, [198, 290], [175, 296], "muscles between ribs", "end"),
            [{ note: { at: [P(175, 0)[0] - 0.3, P(0, 309)[1]], text: "(intercostal muscles)", anchor: "end" } }], lbl(P, [236, 322], [175, 336], "diaphragm", "end")))
      ]
    });
  })();

  // ===== 1.2 An air sac in the lungs (p. 13) =====
  (function () {
    var P = frame(0.1, 46, 266), C = [220, 150], rs = 74, R1 = 79, R2 = 97;
    var sac = [[C[0] - 15, 6]].concat(arcPts(C[0], C[1], rs, 258, -78, 60), [[C[0] + 15, 6]]);
    var outer = [[20, 66]].concat(bez([20, 66], [70, 66], [100, 78], [C[0] + R2 * Math.cos(200 * Math.PI / 180), C[1] + R2 * Math.sin(200 * Math.PI / 180)], 6).slice(1), arcPts(C[0], C[1], R2, 200, -20, 50).slice(1), bez(arcPts(C[0], C[1], R2, -20, -20, 1)[0], [340, 78], [370, 66], [420, 66], 6).slice(1));
    var inner = [[20, 88]].concat(bez([20, 88], [64, 88], [100, 96], [C[0] + R1 * Math.cos(200 * Math.PI / 180), C[1] + R1 * Math.sin(200 * Math.PI / 180)], 6).slice(1), arcPts(C[0], C[1], R1, 200, -20, 50).slice(1), bez(arcPts(C[0], C[1], R1, -20, -20, 1)[0], [340, 96], [376, 88], [420, 88], 6).slice(1));
    var band = map(P, outer.concat(inner.slice().reverse()));
    var cells = [196, 170, 144, 118, 92, 66, 40, 14, -12].map(function (d) { var p = arcPts(C[0], C[1], 88, d, d, 1)[0]; return { circle: { at: P(p[0], p[1]), r: 0.55, fill: RBC, solid: true, color: "#9b1c22" } }; });
    cells.push({ circle: { at: P(60, 77), r: 0.55, fill: RBC, solid: true, color: "#9b1c22" } }, { circle: { at: P(384, 77), r: 0.55, fill: RBC, solid: true, color: "#9b1c22" } });
    var o1 = arcPts(C[0], C[1], 66, 24, 24, 1)[0], o2 = arcPts(C[0], C[1], 86, 24, 24, 1)[0];
    var c1 = arcPts(C[0], C[1], 86, 52, 52, 1)[0], c2 = arcPts(C[0], C[1], 62, 52, 52, 1)[0];
    figs.push({
      book: "s8", unit: 1, sec: "1.2", at: 2, page: 13,
      title: { vi: "Cấu tạo một túi khí và trao đổi khí", en: "The structure of an air sac, and gas exchange" },
      graph: { x: [0, 47], y: [0, 26.6], plain: true, equal: true, h: 295 },
      steps: [
        S("Một túi khí (phế nang). Thành của nó chỉ là một lớp tế bào rất mỏng. Không khí đi vào và đi ra qua ống phía trên.", "One air sac (alveolus). Its wall is a single layer of very thin cells. Air moves in and out through the tube at the top.",
          [{ poly: { pts: map(P, sac), open: true, color: "a" } }, { arrow: { from: P(212, 6), to: P(212, 44), color: "g" } }, { arrow: { from: P(228, 44), to: P(228, 6), color: "g" } },
           { note: { at: P(204, 16), text: "air moving in", anchor: "end" } }, { note: { at: P(236, 16), text: "air moving out", anchor: "start" } }]
            .concat(lbl(P, [180, 130], [104, 118], "air inside sac", "end"), lbl(P, [148, 166], [104, 140], "thin wall", "end"), [{ note: { at: [r(P(104, 0)[0] - 0.3), P(0, 152)[1]], text: "of air sac", anchor: "end" } }])),
        S("Một mao mạch máu ép sát bên ngoài túi khí. Thành mao mạch cũng chỉ là một lớp tế bào rất mỏng.", "A blood capillary is pressed tightly around the outside. Its wall is also one layer of very thin cells.",
          [{ poly: { pts: band, fill: PL, color: "a" } }].concat(lbl(P, [126, 160], [104, 172], "thin wall of", "end"), [{ note: { at: [r(P(104, 0)[0] - 0.3), P(0, 184)[1]], text: "blood capillary", anchor: "end" } }])),
        S("Hồng cầu trôi trong huyết tương. Máu từ tim chảy đến, đi vòng quanh túi khí rồi chảy về tim.", "Red blood cells float in the blood plasma. Blood flows in from the heart, round the air sac and back towards the heart.",
          cells.concat([{ arrow: { from: P(26, 58), to: P(70, 58), color: "b" } }, { arrow: { from: P(372, 58), to: P(416, 58), color: "b" } }, { arrow: { from: P(198, 258), to: P(240, 258), color: "b" } }],
            lines(P, [20, 36], ["blood flowing", "from the heart"], "start", 1.2), lines(P, [424, 36], ["blood flowing", "towards the heart"], "end", 1.2),
            lbl(P, [157, 206], [104, 204], "red blood cell", "end"), lbl(P, [178, 228], [104, 230], "blood plasma", "end"))),
        S("Không khí trong túi có nhiều oxygen, máu đến có ít: oxygen khuếch tán từ không khí vào máu.", "The air in the sac has a lot of oxygen; the blood arriving has little. Oxygen diffuses from the air into the blood.",
          [{ arrow: { from: P(o1[0] - 22, o1[1] - 8), to: P(o2[0], o2[1]), color: "g" } }].concat(lines(P, [246, 108], ["diffusion", "of oxygen"], "middle", 1.25))),
        S("Máu có nhiều carbon dioxide, không khí trong túi có ít: carbon dioxide khuếch tán từ máu vào không khí. Đó là trao đổi khí.", "The blood has a lot of carbon dioxide; the air in the sac has little. Carbon dioxide diffuses from the blood into the air. This is gas exchange.",
          [{ arrow: { from: P(c1[0], c1[1]), to: P(c2[0] - 14, c2[1] - 4), color: "g" } }].concat(lines(P, [204, 178], ["diffusion of", "carbon dioxide"], "middle", 1.25)))
      ]
    });
  })();

  // ===== 1.2 Why are air sacs so small? (p. 15) =====
  (function () {
    function holes(cx, cy, n, rmax, hr) {
      var o = [];
      for (var k = 0; k < n; k++) { var a = k * 2.39996, rr = rmax * Math.sqrt((k + 0.5) / n); o.push({ circle: { at: [r(cx + rr * Math.cos(a)), r(cy + rr * Math.sin(a))], r: hr, fill: "#ffffff", solid: true, color: "a" } }); }
      return o;
    }
    function dye(cx, cy, n, rmax, hr) { return holes(cx, cy, n, rmax, hr).map(function (h) { return { circle: { at: h.circle.at, r: hr, fill: "#6a4fc4", solid: true, color: "#3d2a86" } }; }); }
    figs.push({
      book: "s8", unit: 1, sec: "1.2", at: 8, page: 15,
      title: { vi: "Vì sao túi khí lại nhỏ? Hai đĩa thạch agar", en: "Why are air sacs so small? Two dishes of agar jelly" },
      graph: { x: [0, 30], y: [0, 15.5], plain: true, equal: true, h: 270 },
      steps: [
        S("Hai đĩa Petri chứa đầy thạch agar. Thạch thay cho phổi.", "Two Petri dishes filled with agar jelly. The jelly stands for the lungs.",
          [{ circle: { at: [7.5, 8], r: 6.2, fill: "#d8cfa4", color: "a" } }, { circle: { at: [22.5, 8], r: 6.2, fill: "#d8cfa4", color: "a" } },
           { note: { at: [15, 14.6], text: "agar jelly", anchor: "middle" } }, { seg: { from: [13.4, 14.2], to: [10.6, 12.6], color: "h", width: 1.2 } }, { seg: { from: [16.6, 14.2], to: [19.4, 12.6], color: "h", width: 1.2 } }]),
        S("Đĩa 1: dùng dụng cụ khoan nút đường kính 10 mm tạo 8 lỗ cách đều.", "Dish 1: eight holes, evenly spaced, made with the 10 mm cork-borer.",
          holes(7.5, 8, 8, 4.3, 0.75).concat([{ note: { at: [7.5, 0.8], text: "8 holes, 10 mm across", anchor: "middle" } }])),
        S("Đĩa 2: dùng dụng cụ khoan 5 mm tạo 32 lỗ, cố gắng cách đều.", "Dish 2: 32 holes, as evenly spaced as possible, made with the 5 mm cork-borer.",
          holes(22.5, 8, 32, 4.9, 0.375).concat([{ note: { at: [22.5, 0.8], text: "32 holes, 5 mm across", anchor: "middle" } }])),
        S("Nhỏ cùng một lượng thuốc nhuộm vào mỗi lỗ – thuốc nhuộm thay cho oxygen. Tổng thể tích 32 lỗ nhỏ bằng tổng thể tích 8 lỗ lớn.", "Put the same amount of dye into every hole – the dye stands for oxygen. The 32 small holes hold the same total volume as the 8 large ones.",
          dye(7.5, 8, 8, 4.3, 0.75).concat(dye(22.5, 8, 32, 4.9, 0.375))),
        S("Để yên ít nhất 15 phút. Em dự đoán thuốc nhuộm sẽ lan vào thạch ở đĩa nào nhiều hơn? Hãy làm thí nghiệm rồi tự kiểm tra.", "Leave both dishes for at least 15 minutes. Predict: in which dish will the dye spread through more of the jelly? Then do it and see.",
          [{ note: { at: [15, 8], text: "?", anchor: "middle", big: true } }])
      ]
    });
  })();

  // ===== 1.2 Limewater apparatus (p. 16) =====
  (function () {
    var P = frame(0.1, 0, 254);
    function tube(x) {
      return [{ poly: { pts: map(P, [[x, 96]].concat(arcPts(x + 17, 214, 17, 180, 0, 12), [[x + 34, 96]])), open: true, color: "a" } },
        { poly: { pts: map(P, [[x + 1, 170]].concat(arcPts(x + 17, 214, 16, 180, 0, 12), [[x + 33, 170]])), fill: "#9fd0ee", color: "g" } }];
    }
    var G = "#5a7d99";
    figs.push({
      book: "s8", unit: 1, sec: "1.2", at: 10, page: 16,
      title: { vi: "So sánh carbon dioxide trong khí hít vào và khí thở ra: bộ dụng cụ", en: "Comparing the carbon dioxide in inspired and expired air: the apparatus" },
      graph: { x: [0, 40], y: [0, 25.4], plain: true, equal: true, h: 330 },
      steps: [
        S("Hai ống nghiệm A và B, mỗi ống chứa cùng một lượng nước vôi trong.", "Two test tubes, A and B, each with the same amount of limewater.",
          tube(80).concat(tube(220), [{ note: { at: P(97, 246), text: "A", anchor: "middle", big: true } }, { note: { at: P(237, 246), text: "B", anchor: "middle", big: true } }],
            lbl(P, [254, 130], [300, 130], "test tube", "start"), lbl(P, [250, 196], [300, 196], "limewater", "start"))),
        S("Mỗi ống được đậy bằng một nút cao su có hai ống thủy tinh xuyên qua.", "Each tube is closed by a rubber bung with two glass tubes through it.",
          [{ rect: { from: P(77, 106), to: P(117, 82), fill: "#d9935a", solid: true, color: "a" } }, { rect: { from: P(217, 106), to: P(257, 82), fill: "#d9935a", solid: true, color: "a" } },
           { seg: { from: P(90, 222), to: P(90, 60), color: G, width: 3 } }, { seg: { from: P(106, 140), to: P(106, 66), color: G, width: 3 } },
           { seg: { from: P(230, 140), to: P(230, 60), color: G, width: 3 } }, { seg: { from: P(244, 222), to: P(244, 66), color: G, width: 3 } }, { seg: { from: P(90, 60), to: P(230, 60), color: G, width: 3 } }]
            .concat(lbl(P, [257, 94], [300, 94], "rubber bung", "start"), lbl(P, [244, 72], [300, 62], "glass tubing", "start"))),
        S("Một ống cao su sạch nối vào ống thủy tinh – đây là đầu em ngậm để thở.", "A clean rubber tube joins the glass tubing. This is the mouthpiece you breathe through.",
          [{ curve: { pts: map(P, [[160, 60]].concat(bez([160, 36], [160, 22], [176, 18], [196, 18], 6), [[300, 18]])), color: "#c98a5a" } }].concat(lbl(P, [290, 18], [300, 32], "rubber tubing", "start"))),
        S("Lần theo ống thủy tinh từ ống cao su vào A và vào B: chúng khác nhau thế nào? Hãy dự đoán bọt khí sẽ xuất hiện ở ống nào khi em thổi nhẹ – rồi thử để kiểm tra.", "Follow the glass tubing from the rubber tube into A and into B. What is different? Predict where bubbles will appear when you blow gently – then try it.",
          [{ note: { at: P(168, 150), text: "?", anchor: "middle", big: true } }])
      ]
    });
  })();

  // ===== 1.3 Measuring the volume of air you can breathe out (p. 20) =====
  (function () {
    var P = frame(0.1, 0, 210), ticks = [];
    for (var y = 30; y <= 150; y += 12) ticks.push({ seg: { from: P(108, y), to: P(118, y), color: "a", width: 1 } });
    var bottle = map(P, [[120, 178], [120, 172]].concat(bez([120, 172], [120, 166], [108, 160], [108, 150], 4).slice(1), [[108, 26], [112, 17], [120, 16], [180, 16], [188, 17], [192, 26], [192, 150]], bez([192, 150], [192, 160], [180, 166], [180, 172], 4).slice(1), [[180, 178]]));
    figs.push({
      book: "s8", unit: 1, sec: "1.3", at: 1, page: 20,
      title: { vi: "Đo thể tích không khí em đẩy ra khỏi phổi", en: "Measuring the volume of air you can push out of your lungs" },
      graph: { x: [0, 34], y: [0, 21], plain: true, equal: true, h: 320 },
      steps: [
        S("Dùng ống đong để vạch một thang đo thể tích lên chai nhựa, từ đáy lên miệng chai.", "Use a measuring cylinder to mark a volume scale on the plastic bottle, all the way from the bottom to the top.",
          [{ poly: { pts: bottle, color: "a" } }].concat(ticks, lbl(P, [190, 60], [226, 50], "scale on the bottle", "start"))),
        S("Đổ đầy nước vào chai. Úp ngược chai trong chậu nước đầy một nửa rồi mở nắp: nước vẫn ở trong chai.", "Fill the bottle with water. Turn it upside down in a bowl half full of water and take the lid off: the water stays in the bottle.",
          [{ poly: { pts: bottle, fill: "#9fd0ee", color: "g" } }, { poly: { pts: map(P, bez([40, 110], [40, 210], [260, 210], [260, 110], 16)), open: true, color: "a" } },
           { poly: { pts: map(P, [[44, 132]].concat(bez([44, 132], [52, 206], [248, 206], [256, 132], 14).slice(1))), fill: "#9fd0ee", color: "g" } }]
            .concat(lbl(P, [230, 150], [266, 146], "water", "start"), lbl(P, [246, 170], [266, 182], "big bowl", "start"))),
        S("Luồn ống mềm sạch vào miệng chai, dưới mặt nước.", "Slide a clean piece of bendy tubing into the top of the bottle, under the water.",
          [{ curve: { pts: map(P, [[6, 70]].concat(bez([24, 70], [30, 100], [44, 120], [44, 120], 4), bez([70, 158], [120, 192], [146, 184], [146, 184], 5), [[146, 166]])), color: "#7d8790" } }].concat(lbl(P, [26, 84], [48, 40], "bendy tubing", "middle"))),
        S("Hít thật sâu rồi thở ra hết sức qua ống. Khí thở ra đẩy nước ra khỏi chai; đọc thể tích không khí trên thang đo. Làm ba lần và tính trung bình.", "Take a deep breath, then breathe out as much as you can through the tubing. Your expired air pushes water out; read the volume of air on the scale. Do it three times and find the mean.",
          [{ rect: { from: P(109, 64), to: P(191, 18), fill: "#ffffff", solid: true, color: "a" } }].concat(ticks, lbl(P, [150, 40], [226, 18], "air you breathed out", "start")))
      ]
    });
  })();

  // ===== 1.3 Breathing in and breathing out (p. 22) =====
  function breathShape(inn) {
    var L = [], R = [];
    for (var k = 0; k < 11; k++) {
      var t = k / 10, bulge = (inn ? 22 : 14) * Math.sin(t * Math.PI * 0.9 + 0.2), yy = (inn ? 52 : 60) + t * (inn ? 148 : 140);
      L.push([70 - bulge, yy]); R.push([250 + bulge, yy]);
    }
    var dia = inn ? bez(L[10], [120, 196], [200, 196], R[10], 12) : bez(L[10], [110, 146], [210, 146], R[10], 12);
    return { L: L, R: R, dia: dia };
  }
  function breathFig(inn) {
    var P = frame(0.1, 20, 240), A = breathShape(!inn), B = breathShape(inn);
    function chain(pts, ghost) {
      var o = [];
      for (var i = 0; i < pts.length - 1; i++) o.push({ seg: { from: P(pts[i][0], pts[i][1]), to: P(pts[i + 1][0], pts[i + 1][1]), color: ghost ? "h" : RIB, width: ghost ? 2 : 5, dash: ghost } });
      if (!ghost) pts.forEach(function (p) { o.push({ circle: { at: P(p[0], p[1]), r: 0.28, fill: "#ffffff", solid: true, color: "a" } }); });
      return o;
    }
    var bot = inn ? 182 : 150;
    var lungL = map(P, [[154, 54]].concat(bez([154, 54], [120, 46], [80, 90], [78, bot - 12], 8).slice(1), bez([78, bot - 12], [78, bot], [96, bot + 6], [150, bot - 4], 5).slice(1), [[154, 104]]));
    var lungR = lungL.map(function (p) { return [r(2 * P(160, 0)[0] - p[0]), p[1]]; });
    var air = inn
      ? [{ arrow: { from: P(160, 2), to: P(160, 88), color: "g" } }, { arrow: { from: P(160, 92), to: P(138, 106), color: "g" } }, { arrow: { from: P(160, 92), to: P(182, 106), color: "g" } }, { note: { at: P(172, 12), text: "air moves into lungs", anchor: "start" } }]
      : [{ arrow: { from: P(160, 92), to: P(160, 2), color: "g" } }, { note: { at: P(172, 12), text: "air moves out of lungs", anchor: "start" } }];
    var steps = inn ? [
      S("Trước khi hít vào: xương sườn ở vị trí thấp, cơ hoành có hình vòm (nét đứt màu xám).", "Before you breathe in: the ribs are low and the diaphragm is domed (grey dashed lines).",
        chain(A.L, true).concat(chain(A.R, true), [{ curve: { pts: map(P, A.dia), color: "h", dash: true } }, { rect: { from: P(155, 98), to: P(165, 8), fill: AIR, color: "a" } }])),
      S("Cơ liên sườn co (ngắn lại), kéo xương sườn lên trên và ra ngoài.", "The intercostal muscles contract (get shorter). This pulls the ribs upwards and outwards.",
        chain(B.L).concat(chain(B.R), [{ arrow: { from: P(A.L[4][0] - 4, A.L[4][1] + 6), to: P(B.L[4][0] - 6, B.L[4][1] - 4), color: "b" } }, { arrow: { from: P(A.R[4][0] + 4, A.R[4][1] + 6), to: P(B.R[4][0] + 6, B.R[4][1] - 4), color: "b" } }],
          lbl(P, [B.R[6][0] + 2, B.R[6][1] - 6], [300, B.R[6][1] - 34], "intercostal muscles", "start"))),
      S("Các cơ của cơ hoành co, kéo cơ hoành xuống dưới: cơ hoành phẳng ra.", "The muscles of the diaphragm contract. This pulls the diaphragm downwards, so it flattens.",
        [{ curve: { pts: map(P, B.dia), color: "#c0605a" } }, { arrow: { from: P(160, 132), to: P(160, 180), color: "b" } }].concat(lbl(P, [226, 192], [300, 206], "diaphragm", "start"))),
      S("Hai chuyển động làm tăng thể tích lồng ngực, nên áp suất trong lồng ngực và phổi giảm.", "Together these make more space in the chest cavity: the volume increases, so the pressure inside the chest and lungs falls.",
        [{ poly: { pts: lungL, fill: LUNG, color: "a" } }, { poly: { pts: lungR, fill: LUNG, color: "a" } }, { note: { at: P(160, 226), text: "volume up, pressure down", anchor: "middle" } }]),
      S("Không khí đi xuống khí quản vào phổi để lấp chỗ trống.", "Air moves down the trachea into the lungs to fill the extra space.", air)
    ] : [
      S("Lúc đầu: phổi đầy không khí, xương sườn nâng cao, cơ hoành phẳng (nét đứt màu xám).", "At the start the lungs are full: the ribs are raised and the diaphragm is flat (grey dashed lines).",
        chain(A.L, true).concat(chain(A.R, true), [{ curve: { pts: map(P, A.dia), color: "h", dash: true } }, { rect: { from: P(155, 98), to: P(165, 8), fill: AIR, color: "a" } }])),
      S("Cơ liên sườn giãn (trở lại độ dài bình thường), xương sườn hạ xuống vị trí tự nhiên.", "The intercostal muscles relax (go back to their normal length), so the ribs drop down to their natural position.",
        chain(B.L).concat(chain(B.R), [{ arrow: { from: P(A.L[4][0] - 4, A.L[4][1] - 6), to: P(B.L[4][0] - 6, B.L[4][1] + 4), color: "b" } }, { arrow: { from: P(A.R[4][0] + 4, A.R[4][1] - 6), to: P(B.R[4][0] + 6, B.R[4][1] + 4), color: "b" } }],
          lbl(P, [B.R[6][0] + 2, B.R[6][1] - 6], [300, B.R[6][1] - 34], "intercostal muscles", "start"))),
      S("Các cơ của cơ hoành giãn, cơ hoành trở lại hình vòm bình thường.", "The muscles of the diaphragm relax, so the diaphragm goes back to its normal domed shape.",
        [{ curve: { pts: map(P, B.dia), color: "#c0605a" } }, { arrow: { from: P(160, 198), to: P(160, 168), color: "b" } }].concat(lbl(P, [230, 172], [300, 186], "diaphragm", "start"))),
      S("Hai chuyển động làm giảm thể tích lồng ngực, nên áp suất tăng.", "Together these make less space in the chest cavity: the volume decreases, so the pressure increases.",
        [{ poly: { pts: lungL, fill: LUNG, color: "a" } }, { poly: { pts: lungR, fill: LUNG, color: "a" } }, { note: { at: P(160, 226), text: "volume down, pressure up", anchor: "middle" } }]),
      S("Không khí bị ép ra khỏi phổi, đi lên qua khí quản.", "Air is squeezed out of the lungs and up the trachea.", air)
    ];
    return {
      book: "s8", unit: 1, sec: "1.3", at: inn ? 6 : 8, page: 22,
      title: inn ? { vi: "Khi em hít vào", en: "When you breathe in" } : { vi: "Khi em thở ra", en: "When you breathe out" },
      graph: { x: [0, 46], y: [0, 24], plain: true, equal: true, h: 272 },
      steps: steps
    };
  }
  figs.push(breathFig(true), breathFig(false));

  // ===== 1.3 A model of breathing movements (p. 23) =====
  (function () {
    var P = frame(0.1, 10, 222), marks = [];
    for (var y = 50; y <= 186; y += 4) marks.push({ seg: { from: P(60, y), to: P(y % 20 === 10 ? 70 : 65, y), color: "a", width: 1 } });
    [10, 20, 30, 40, 50].forEach(function (n, i) { marks.push({ note: { at: P(80, 62 + i * 26), text: String(n), anchor: "start" } }); });
    figs.push({
      book: "s8", unit: 1, sec: "1.3", at: 10, page: 23,
      title: { vi: "Mô hình mô phỏng các cử động thở", en: "A model to represent breathing movements" },
      graph: { x: [0, 34], y: [0, 22.2], plain: true, equal: true, h: 340 },
      steps: [
        S("Một ống tiêm đã cắt đầu, có pít-tông ở dưới.", "A syringe with its end cut off, and its plunger at the bottom.",
          [{ rect: { from: P(60, 190), to: P(104, 40), color: "a" } }].concat(marks, [{ rect: { from: P(60, 152), to: P(104, 140), fill: "#cccccc", solid: true, color: "a" } }, { rect: { from: P(78, 204), to: P(86, 152), fill: "#cccccc", solid: true, color: "a" } }, { rect: { from: P(62, 212), to: P(102, 204), fill: "#cccccc", solid: true, color: "a" } }],
            lbl(P, [104, 70], [150, 64], "syringe with end cut off", "start"), lbl(P, [104, 146], [150, 146], "plunger", "start"))),
        S("Bên trong có một quả bóng bay, miệng bóng ở phía trên.", "Inside it is a balloon, with its neck at the top.",
          [{ poly: { pts: map(P, [[66, 44], [98, 44]].concat(bez([98, 44], [96, 100], [94, 132], [82, 128], 6).slice(1), bez([82, 128], [70, 132], [68, 100], [66, 44], 6).slice(1))), fill: "#2f6fd0", solid: true, color: "a" } }].concat(lbl(P, [94, 100], [150, 100], "balloon", "start"))),
        S("Một nút cao su có lỗ nhỏ đậy đầu ống tiêm và giữ miệng bóng.", "A rubber bung with a small hole closes the top and holds the neck of the balloon.",
          [{ rect: { from: P(56, 46), to: P(108, 20), fill: "#d9935a", solid: true, color: "a" } }, { circle: { at: P(82, 22), r: 0.25, fill: "a", solid: true, color: "a" } }]
            .concat(lbl(P, [84, 22], [150, 8], "small hole", "start"), lbl(P, [108, 33], [150, 34], "rubber bung", "start"))),
        S("Kéo pít-tông ra từ từ và quan sát quả bóng, rồi đẩy vào lại. Bộ phận nào thay cho phổi, khí quản, cơ hoành và lồng ngực? Em hãy tự suy nghĩ.", "Pull the plunger out steadily and watch the balloon, then push it back in. Which parts stand for the lungs, trachea, diaphragm and rib cage? Work it out yourself.",
          [{ arrow: { from: P(120, 196), to: P(120, 216), color: "b" } }, { note: { at: P(130, 206), text: "pull", anchor: "start" } }])
      ]
    });
  })();

  // ===== 1.4 Energy is released from glucose inside mitochondria (p. 26) =====
  (function () {
    var P = frame(0.1, 10, 262);
    var cell = map(P, [].concat(bez([40, 112], [40, 80], [110, 72], [170, 74], 8), bez([170, 74], [240, 76], [280, 92], [278, 124], 8).slice(1), bez([278, 124], [276, 160], [220, 176], [150, 174], 8).slice(1), bez([150, 174], [80, 172], [40, 150], [40, 112], 8).slice(1)));
    var mito = map(P, arcPts(178, 121, 24, 0, 360, 24).map(function (p) { return [p[0], 121 + (p[1] - 121) * 0.62]; }));
    var star = [];
    for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6, rr = k % 2 ? 22 : 40; star.push(P(178 + rr * Math.cos(a), 121 + rr * Math.sin(a))); }
    figs.push({
      book: "s8", unit: 1, sec: "1.4", at: 5, page: 26,
      title: { vi: "Năng lượng được giải phóng từ glucose trong ti thể", en: "Energy is released from glucose inside mitochondria" },
      graph: { x: [0, 38], y: [0, 26.2], plain: true, equal: true, h: 358 },
      steps: [
        S("Một tế bào, có nhân và một ti thể (vẽ to để dễ nhìn). Phần lớn tế bào có rất nhiều ti thể.", "A cell with its nucleus and one mitochondrion (drawn large). Most cells have many mitochondria.",
          [{ poly: { pts: cell, fill: "#9db4e8", color: "a" } }, { circle: { at: P(92, 136), r: 2.4, fill: NUC, solid: true, color: "a" } }, { poly: { pts: mito, fill: "#bbbbbb", solid: true, color: "a" } }]
            .concat(lbl(P, [196, 128], [292, 152], "mitochondrion", "start"), lbl(P, [86, 146], [40, 200], "nucleus", "middle"))),
        S("Glucose (do máu đưa đến) đi vào ti thể.", "Glucose, brought by the blood, goes into the mitochondrion.",
          [{ arrow: { from: P(140, 14), to: P(172, 110), color: "g" } }, { note: { at: P(134, 12), text: "glucose", anchor: "end" } }]),
        S("Oxygen cũng đi vào: hô hấp hiếu khí dùng oxygen.", "Oxygen goes in too: aerobic respiration uses oxygen.",
          [{ arrow: { from: P(222, 14), to: P(186, 110), color: "g" } }, { note: { at: P(228, 12), text: "oxygen", anchor: "start" } }]),
        S("Năng lượng được giải phóng – từng ít một, vừa đủ cho nhu cầu của tế bào.", "Energy is released – a little at a time, just enough for the cell's needs.",
          [{ poly: { pts: star, fill: "#ffd54a", color: "#e0a800" } }, { note: { at: P(222, 112), text: "energy", anchor: "start" } }, { note: { at: P(222, 126), text: "released", anchor: "start" } }]),
        S("Carbon dioxide và nước được tạo ra và đi ra ngoài.", "Carbon dioxide and water are made and leave the mitochondrion.",
          [{ arrow: { from: P(172, 132), to: P(140, 214), color: "g" } }, { arrow: { from: P(186, 132), to: P(222, 214), color: "g" } }, { note: { at: P(134, 226), text: "water", anchor: "end" } }, { note: { at: P(228, 226), text: "carbon dioxide", anchor: "start" } }]),
        S("Phương trình chữ của hô hấp hiếu khí.", "The word equation for aerobic respiration.",
          [{ note: { at: P(180, 252), text: "glucose + oxygen → carbon dioxide + water", anchor: "middle" } }])
      ]
    });
  })();

  // ===== 1.4 Investigating respiration in peas (p. 28) =====
  (function () {
    var P = frame(0.1, 0, 226);
    function flask(x, live) {
      var o = [{ poly: { pts: map(P, [[x - 16, 60], [x - 16, 96], [x - 56, 196], [x + 56, 196], [x + 16, 96], [x + 16, 60]]), open: true, color: "#b89a62", dash: true } },
        { poly: { pts: map(P, [[x - 14, 56], [x - 14, 98], [x - 50, 190], [x + 50, 190], [x + 14, 98], [x + 14, 56]]), open: true, color: "a" } }];
      return o;
    }
    function peas(x, live) {
      var o = [];
      for (var i = 0; i < 34; i++) {
        var px = x - 44 + (i % 9) * 11 + (Math.floor(i / 9) % 2) * 5, py = 182 - Math.floor(i / 9) * 9;
        if (Math.abs(px - x) < 44 - (182 - py) * 0.36) o.push({ circle: { at: P(px, py), r: 0.44, fill: live ? "#3fa244" : "#b7c98a", solid: true, color: "a" } });
      }
      return o;
    }
    function top(x) {
      return [{ poly: { pts: map(P, [[x - 16, 56]].concat(bez([x - 20, 44], [x - 6, 40], [x, 46], [x, 46], 3), bez([x + 6, 40], [x + 20, 44], [x + 16, 56], [x + 16, 56], 3))), fill: "#ffffff", solid: true, color: "a" } },
        { rect: { from: P(x - 2.5, 128), to: P(x + 2.5, 6), fill: "#ffffff", solid: true, color: "a" } }, { rect: { from: P(x - 2, 128), to: P(x + 2, 112), fill: "#d23a2f", solid: true, color: "#d23a2f" } }];
    }
    figs.push({
      book: "s8", unit: 1, sec: "1.4", at: 9, page: 28,
      title: { vi: "Tìm hiểu sự hô hấp ở hạt đậu: hai bình giống hệt nhau", en: "Investigating respiration in peas: two identical flasks" },
      graph: { x: [0, 40], y: [0, 22.6], plain: true, equal: true, h: 294 },
      steps: [
        S("Hai bình giống hệt nhau, quấn vật liệu cách nhiệt bên ngoài.", "Two identical flasks, with insulating material wrapped round the outside.",
          flask(190).concat(flask(330), lbl(P, [176, 80], [120, 74], "flask", "end"), lbl(P, [154, 140], [120, 112], "insulating material", "end"))),
        S("Mỗi bình có nhiệt kế, miệng bình nút bằng bông gòn.", "Each has a thermometer, held in place by cotton wool.",
          top(190).concat(top(330), lbl(P, [188, 16], [120, 16], "thermometer", "end"), lbl(P, [178, 48], [120, 44], "cotton wool", "end"))),
        S("Khác biệt duy nhất: một bình chứa đậu chết...", "The only difference: one flask holds dead peas...",
          peas(190, false).concat(lbl(P, [190, 186], [190, 212], "dead peas", "middle"))),
        S("...bình kia chứa cùng số lượng đậu sống đang nảy mầm.", "...and the other holds the same number of live, germinating peas.",
          peas(330, true).concat(lbl(P, [330, 186], [330, 212], "live, germinating peas", "middle"))),
        S("Đo nhiệt độ mỗi bình đều đặn, ví dụ mỗi giờ. Vẽ đồ thị: thời gian (giờ) ở trục ngang, nhiệt độ (°C) ở trục đứng. Em dự đoán điều gì?", "Measure the temperature in each flask at regular times, e.g. every hour. Plot time in hours across and temperature in °C up. What do you predict?",
          [{ note: { at: P(260, 130), text: "?", anchor: "middle", big: true } }])
      ]
    });
  })();

  // ===== 1.5 Blood viewed through a microscope (p. 32) =====
  (function () {
    var P = frame(0.1, 0, 196);
    var cells = [[22, 22], [56, 18], [92, 26], [130, 20], [168, 24], [206, 18], [240, 28], [20, 60], [62, 56], [104, 62], [146, 58], [186, 64], [226, 60], [40, 94], [118, 98], [160, 96], [236, 96], [18, 130], [58, 128], [96, 134], [138, 132], [178, 128], [220, 134], [36, 166], [76, 164], [116, 168], [158, 166], [198, 168], [240, 164]];
    var rbc = [];
    cells.forEach(function (c) { rbc.push({ circle: { at: P(c[0], c[1]), r: 1.3, fill: RBC, solid: true, color: "#9b1c22" } }, { circle: { at: P(c[0], c[1]), r: 0.5, fill: "#f08a8a", solid: true, color: "#f08a8a" } }); });
    function wbc(x, y, rr) {
      return [{ circle: { at: P(x, y), r: rr / 10, fill: "#d9cdee", solid: true, color: "a" } },
        { circle: { at: P(x - rr * 0.3, y - rr * 0.2), r: rr * 0.032, fill: NUC, solid: true, color: NUC } }, { circle: { at: P(x + rr * 0.25, y - rr * 0.15), r: rr * 0.03, fill: NUC, solid: true, color: NUC } }, { circle: { at: P(x, y + rr * 0.3), r: rr * 0.03, fill: NUC, solid: true, color: NUC } }];
    }
    figs.push({
      book: "s8", unit: 1, sec: "1.5", at: 1, page: 32,
      title: { vi: "Máu nhìn qua kính hiển vi", en: "Blood viewed through a microscope" },
      graph: { x: [0, 44], y: [0, 19.6], plain: true, equal: true, h: 232 },
      steps: [
        S("Phần lỏng của máu là huyết tương: không hề đỏ mà có màu vàng rất nhạt.", "The liquid part of blood is blood plasma. It is not red at all, but a very pale yellow.",
          [{ rect: { from: P(4, 188), to: P(256, 6), fill: "#f6e7a8", color: "a" } }].concat(lbl(P, [200, 40], [266, 22], "blood plasma", "start"))),
        S("Máu có màu đỏ vì chứa rất nhiều hồng cầu. Hầu hết tế bào trong máu là hồng cầu.", "Blood looks red because it holds a lot of red blood cells. Most of the cells in blood are red blood cells.",
          rbc.concat(lbl(P, [240, 96], [266, 80], "red blood cells", "start"))),
        S("Bạch cầu ít hơn nhiều, một số to hơn hồng cầu. Chúng được nhuộm màu; phần tím đậm là nhân.", "White blood cells are few, and some are bigger than red blood cells. They are stained here; the dark purple parts are their nuclei.",
          wbc(78, 96, 18).concat(wbc(198, 98, 15), lbl(P, [212, 98], [266, 124], "white blood cells", "start"), [{ seg: { from: P(266, 124), to: P(94, 96), color: "h", width: 1.2 } }])),
        S("Một người lớn có ít nhất 20 nghìn tỉ hồng cầu – khoảng năm triệu hồng cầu trong mỗi 1 cm³ máu.", "An adult has at least 20 trillion red blood cells – about five million in every 1 cm³ of blood.",
          [{ note: { at: P(266, 160), text: "about 5 million", anchor: "start" } }, { note: { at: P(266, 176), text: "in every 1 cm³", anchor: "start" } }])
      ]
    });
  })();

  // ===== 1.5 A red blood cell (p. 33) =====
  figs.push({
    book: "s8", unit: 1, sec: "1.5", at: 5, page: 33,
    title: { vi: "Một hồng cầu: cấu tạo phù hợp với chức năng", en: "A red blood cell: its structure suits its function" },
    graph: { x: [0, 40], y: [0, 20], plain: true, equal: true, h: 260 },
    steps: [
      S("Một hồng cầu, có màng tế bào bao quanh.", "A red blood cell, with its cell membrane around it.",
        [{ circle: { at: [24, 10], r: 8, fill: "#e9877a", color: "a" } }, { seg: { from: [29.3, 16], to: [33, 18], color: "h", width: 1.2 } }, { note: { at: [33.3, 18], text: "cell membrane", anchor: "start" } }]),
      S("Tế bào chất chứa đầy sắc tố đỏ hemoglobin, chất chở oxygen.", "Its cytoplasm is full of a red pigment, haemoglobin, which carries oxygen.",
        [{ circle: { at: [24, 10], r: 6, fill: "#ec7b6b", solid: true, color: "#ec7b6b" } }, { circle: { at: [24, 10], r: 3.4, fill: "#f7c4a8", solid: true, color: "#f7c4a8" } }, { seg: { from: [28.5, 13], to: [33, 15], color: "h", width: 1.2 } }, { note: { at: [33.3, 15], text: "cytoplasm", anchor: "start" } },
         { note: { at: [0.4, 15], text: "haemoglobin carries", anchor: "start" } }, { note: { at: [0.4, 13.8], text: "oxygen", anchor: "start" } }]),
      S("Không có nhân – nên có thêm chỗ cho hemoglobin.", "There is no nucleus, so there is more room for haemoglobin.",
        [{ note: { at: [0.4, 9.6], text: "no nucleus –", anchor: "start" } }, { note: { at: [0.4, 8.4], text: "more room", anchor: "start" } }]),
      S("Không có ti thể trong tế bào chất.", "There are no mitochondria in the cytoplasm.",
        [{ note: { at: [0.4, 4.2], text: "no mitochondria", anchor: "start" } }])
    ]
  });

  // ===== 1.5 How oxygen is transported around the body (p. 34) =====
  (function () {
    var P = frame(0.1, 40, 312);
    var capTop = [[140, 50]].concat(bez([140, 50], [160, 50], [180, 52], [186, 70], 4).slice(1), arcPts(220, 70, 34, 180, 0, 16).slice(1), bez([254, 70], [260, 52], [280, 50], [300, 50], 4).slice(1));
    var dotsTop = [[150, 50, "#8a2b6b"], [172, 54, "#8a2b6b"], [189, 86, "#8a2b6b"], [206, 100, RBC], [234, 100, RBC], [251, 86, RBC], [268, 54, RBC], [290, 50, RBC]].map(function (p) { return { circle: { at: P(p[0], p[1]), r: 0.5, fill: p[2], solid: true, color: "a" } }; });
    var body = [];
    for (var i = 0; i < 7; i++) { var cx = 166 + i * 18; body.push({ rect: { from: P(cx - 9, 256), to: P(cx + 9, 238), fill: "#c7d3f0", color: "a" } }, { rect: { from: P(cx - 9, 288), to: P(cx + 9, 270), fill: "#c7d3f0", color: "a" } }); }
    var dotsBot = [[160, "#8a2b6b"], [182, "#8a2b6b"], [204, "#8a2b6b"], [226, RBC], [248, RBC], [270, RBC]].map(function (p) { return { circle: { at: P(p[0], 263), r: 0.5, fill: p[1], solid: true, color: "a" } }; });
    figs.push({
      book: "s8", unit: 1, sec: "1.5", at: 7, page: 34,
      title: { vi: "Oxygen được vận chuyển khắp cơ thể như thế nào", en: "How oxygen is transported around the body" },
      graph: { x: [0, 53], y: [0, 31.2], plain: true, equal: true, h: 306 },
      steps: [
        S("Ở phổi, máu chảy trong mao mạch sát phế nang.", "In the lungs, blood flows through a capillary next to an alveolus.",
          [{ poly: { pts: map(P, [[206, 4], [206, 50]].concat(arcPts(220, 50, 14, 180, 0, 10), [[234, 50], [234, 4]])), open: true, color: "a" } },
           { curve: { pts: map(P, capTop), color: "#c9a227" } }].concat(lbl(P, [234, 30], [300, 14], "alveolus in lungs", "start"))),
        S("Oxygen khuếch tán từ phế nang vào máu, rồi vào hồng cầu: hemoglobin nhận oxygen, tạo thành oxyhemoglobin đỏ tươi.", "Oxygen diffuses from the alveolus into the blood, then into the red blood cells. Haemoglobin picks up oxygen and becomes bright red oxyhaemoglobin.",
          dotsTop.concat([{ arrow: { from: P(214, 58), to: P(208, 92), color: "g" } }, { arrow: { from: P(226, 58), to: P(232, 92), color: "g" } }], lines(P, [220, 128], ["haemoglobin in red blood", "cells picks up oxygen"], "middle", 1.4))),
        S("Máu chứa nhiều oxygen chảy ra khỏi phổi, đi khắp cơ thể.", "Blood containing a lot of oxygen flows away from the lungs, around the body.",
          [{ curve: { pts: map(P, bez([300, 50], [370, 50], [370, 250], [290, 262], 18)), color: RBC, dash: true } }, { arrow: { from: P(335, 90), to: P(340, 120), color: "b" } }].concat(lines(P, [356, 34], ["blood containing", "a lot of oxygen", "flows away", "from the lungs"], "start", 1.5))),
        S("Ở các tế bào đang hô hấp, hemoglobin nhả oxygen; oxygen khuếch tán vào tế bào cơ thể.", "Next to respiring cells, haemoglobin gives away its oxygen, which diffuses into the body cells.",
          body.concat([{ poly: { pts: map(P, [[150, 258], [290, 258], [290, 268], [150, 268]]), fill: PL, color: "a" } }], dotsBot, [{ arrow: { from: P(222, 262), to: P(222, 244), color: "g" } }, { arrow: { from: P(236, 264), to: P(236, 282), color: "g" } }],
            lines(P, [220, 214], ["haemoglobin in red blood", "cells gives away oxygen"], "middle", 1.4), lbl(P, [290, 276], [312, 262], "body cells", "start"), [{ note: { at: P(220, 304), text: "oxygen diffuses into body cells", anchor: "middle" } }])),
        S("Máu còn ít oxygen chảy khỏi các tế bào cơ thể, trở về phổi để nhận thêm.", "Blood containing only a small amount of oxygen flows away from the body cells, back to the lungs to collect more.",
          [{ curve: { pts: map(P, bez([150, 262], [70, 250], [70, 50], [140, 50], 18)), color: "#8a2b6b", dash: true } }, { arrow: { from: P(104, 200), to: P(99, 170), color: "#8a2b6b" } }].concat(lines(P, [-40, 226], ["blood containing a", "small amount of", "oxygen flows away", "from body cells"], "start", 1.5)))
      ]
    });
  })();

  // ===== 1.5 A white blood cell captures a pathogen (p. 35) =====
  (function () {
    var P = frame(0.1, 0, 150);
    function blob(x, y, mouth) {
      var pts = mouth ? [].concat(bez([x - 30, y], [x - 30, y - 34], [x + 30, y - 34], [x + 30, y], 8), bez([x + 30, y], [x + 30, y + 34], [x - 30, y + 34], [x - 30, y + 10], 8).slice(1), bez([x - 30, y + 10], [x - 20, y + 12], [x - 18, y - 4], [x - 30, y - 6], 4).slice(1)) : arcPts(x, y, 31, 0, 360, 30);
      return [{ poly: { pts: map(P, pts), fill: "#c9bdea", color: "a" } }, { poly: { pts: map(P, [].concat(bez([x + 2, y - 14], [x + 18, y - 20], [x + 22, y - 2], [x + 10, y + 2], 4), bez([x + 10, y + 2], [x + 20, y + 10], [x + 8, y + 22], [x - 2, y + 14], 4).slice(1), bez([x - 2, y + 14], [x - 12, y + 18], [x - 14, y + 6], [x - 4, y + 4], 4).slice(1), bez([x - 4, y + 4], [x - 8, y - 6], [x - 6, y - 12], [x + 2, y - 14], 4).slice(1))), fill: NUC, solid: true, color: NUC } }];
    }
    var bug = function (x, y) { return { poly: { pts: map(P, arcPts(x, y, 1, 0, 360, 12).map(function (p) { return [x + (p[0] - x) * 2.4, y + (p[1] - y) * 5]; })), fill: "#e5b53a", solid: true, color: "#a7801c" } }; };
    figs.push({
      book: "s8", unit: 1, sec: "1.5", at: 10, page: 35,
      title: { vi: "Bạch cầu bắt giữ một mầm bệnh", en: "A white blood cell captures a pathogen" },
      graph: { x: [0, 36], y: [0, 15], plain: true, equal: true, h: 216 },
      steps: [
        S("Một bạch cầu gặp một mầm bệnh.", "A white blood cell meets a pathogen.",
          blob(70, 60, false).concat([bug(30, 40)], lbl(P, [30, 34], [26, 10], "pathogen", "middle"), lbl(P, [96, 42], [112, 14], "white blood cell", "start"), [{ note: { at: P(70, 106), text: "1", anchor: "middle", big: true } }])),
        S("Bạch cầu đổi hình dạng, vươn tế bào chất thành “ngón tay” để bắt mầm bệnh.", "It changes shape and pushes out 'fingers' of cytoplasm to capture the pathogen.",
          [{ arrow: { from: P(106, 72), to: P(152, 84), color: "a" } }].concat(blob(190, 90, true), [bug(164, 88), { note: { at: P(190, 140), text: "2", anchor: "middle", big: true } }])),
        S("Mầm bệnh bị nhốt bên trong; bạch cầu tiết ra các chất giết và tiêu hóa nó.", "The pathogen is now inside. The white blood cell makes chemicals that kill and digest it.",
          [{ arrow: { from: P(228, 84), to: P(274, 70), color: "a" } }].concat(blob(312, 60, false), [{ circle: { at: P(296, 60), r: 0.7, fill: "#ffffff", solid: true, color: "a" } }, bug(296, 60), { note: { at: P(312, 106), text: "3", anchor: "middle", big: true } }]))
      ]
    });
  })();

  // ===== 1.5 Antibodies (p. 35) =====
  (function () {
    var P = frame(0.1, 0, 190);
    var bug = function (x, y, rot) { var a = rot * Math.PI / 180; return { seg: { from: P(x - 5 * Math.sin(a), y - 5 * Math.cos(a)), to: P(x + 5 * Math.sin(a), y + 5 * Math.cos(a)), color: "#d9a520", width: 5 } }; };
    var Y = function (x, y, rot) { var a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); function q(dx, dy) { return P(x + dx * c - dy * s, y + dx * s + dy * c); } return [{ seg: { from: q(0, 4), to: q(0, 0), color: "#d23a2f", width: 1.6 } }, { seg: { from: q(0, 0), to: q(-3, -3), color: "#d23a2f", width: 1.6 } }, { seg: { from: q(0, 0), to: q(3, -3), color: "#d23a2f", width: 1.6 } }]; };
    var bact = [[30, 40, 20], [44, 30, -30], [58, 44, 60], [40, 56, 110], [66, 30, 10]].map(function (b) { return bug(b[0], b[1], b[2]); });
    var Ys = [];
    [[146, 36, 200], [160, 30, 160], [186, 50, 90], [178, 66, 60], [148, 58, 260], [176, 84, 40], [200, 30, 100], [206, 56, 90], [200, 80, 80], [212, 96, 60], [214, 18, 120]].forEach(function (y) { Ys = Ys.concat(Y(y[0], y[1], y[2])); });
    var clump = [[160, 132, 20], [166, 142, -40], [172, 134, 80], [168, 150, 10], [176, 146, 120]].map(function (b) { return bug(b[0], b[1], b[2]); });
    var Ys2 = [];
    [[164, 126, 0], [178, 140, 90], [160, 148, 200], [180, 152, 140], [170, 158, 250]].forEach(function (y) { Ys2 = Ys2.concat(Y(y[0], y[1], y[2])); });
    var wbc2 = map(P, [].concat(bez([100, 136], [100, 104], [160, 104], [166, 124], 8), bez([166, 124], [152, 122], [146, 132], [152, 140], 3).slice(1), bez([152, 140], [146, 150], [152, 158], [166, 156], 3).slice(1), bez([166, 156], [160, 176], [100, 172], [100, 136], 8).slice(1)));
    figs.push({
      book: "s8", unit: 1, sec: "1.5", at: 11, page: 35,
      title: { vi: "Kháng thể giúp tiêu diệt vi khuẩn", en: "How antibodies help to destroy bacteria" },
      graph: { x: [0, 40], y: [0, 19], plain: true, equal: true, h: 247 },
      steps: [
        S("Vi khuẩn có thể vào cơ thể. Một số loại vi khuẩn là mầm bệnh – chúng có thể làm em bị ốm.", "Bacteria may get into the body. Some kinds of bacteria are pathogens – they could make you ill.",
          bact.concat(lines(P, [10, 84], ["1  bacteria get in"], "start", 1.3))),
        S("Một số bạch cầu tạo ra các chất gọi là kháng thể (hình chữ Y nhỏ). Kháng thể bám vào vi khuẩn.", "Some kinds of white blood cell make chemicals called antibodies (the little Y-shapes). The antibodies stick to the bacteria.",
          [{ circle: { at: P(250, 56), r: 3.2, fill: "#c9bdea", color: "a" } }, { circle: { at: P(256, 56), r: 2.2, fill: NUC, solid: true, color: NUC } }].concat([[162, 44, 30], [172, 60, -20], [180, 40, 70], [168, 74, 120]].map(function (b) { return bug(b[0], b[1], b[2]); }), Ys, lines(P, [292, 40], ["2  antibodies stick", "to the bacteria"], "start", 1.3))),
        S("Đôi khi kháng thể giết luôn vi khuẩn; đôi khi chúng dính vi khuẩn lại với nhau để bạch cầu khác đến giết.", "Sometimes the antibodies simply kill the bacteria. Sometimes they stick them together, so that other white blood cells can come and kill them.",
          [{ poly: { pts: wbc2, fill: "#c9bdea", color: "a" } }, { circle: { at: P(124, 136), r: 1.4, fill: NUC, solid: true, color: NUC } }].concat(clump, Ys2, lines(P, [196, 132], ["3  bacteria stuck together", "are captured and killed"], "start", 1.3)))
      ]
    });
  })();

  figs.forEach(function (f) { window.GAME_BOOKFIGS.push(f); });
})();
