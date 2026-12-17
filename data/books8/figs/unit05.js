// 📖 Book figures of Unit 5 "Materials and cycles on Earth" (Science Learner's Book 8, pages 152–189), redrawn and played step by step.
// Format: BOOKFIG_GUIDE.md. The book's own numbers; the figures stop before the answers to the book's questions.
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  var F = window.GAME_BOOKFIGS;
  var BLUE = "#3b82f6", PROT = "#e2463c", NEUT = "#9aa3b2", GOLD = "#e0b63a", SILV = "#c9ced8";
  function ball(x, y, r, fill, stroke) { return { circle: { at: [x, y], r: r, fill: fill, solid: true, color: stroke || "#555" } }; }
  function note(x, y, text, o) { var n = { at: [x, y], text: text }; o = o || {}; Object.keys(o).forEach(function (k) { n[k] = o[k]; }); return { note: n }; }
  function seg(a, b, color, width, dash) { var s = { from: a, to: b, color: color || "a", width: width || 1.3 }; if (dash) s.dash = true; return { seg: s }; }
  // a pie slice; percent p starting at angle a0 (degrees, anticlockwise)
  function slice(c, r, a0, p, fill) { return { arc: { at: c, r: r, units: true, from: a0, to: a0 + p * 3.6, fill: fill, color: "#555" } }; }

  // ======================= 5.1 The structure of the atom =======================
  // helium atom: nucleus of 2 protons + 2 neutrons, 2 electrons moving around it (page 153)
  F.push({
    book: "s8", unit: 5, sec: "5.1", at: 2, page: 153,
    title: { vi: "Nguyên tử helium: hạt nhân và các electron", en: "A helium atom: the nucleus and the electrons" },
    graph: { x: [0, 52], y: [0, 30], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Ở tâm nguyên tử, các proton và neutron dồn sát vào nhau. Nguyên tử helium có 2 proton (đỏ) và 2 neutron (xám).", en: "In the centre of the atom, the protons and neutrons are grouped closely together. A helium atom has 2 protons (red) and 2 neutrons (grey)." },
        show: [ball(25.2, 16, 1.3, NEUT), ball(27.4, 16.4, 1.3, NEUT), ball(24.8, 13.8, 1.3, PROT, "#9a2a20"), ball(26.9, 13.6, 1.3, PROT, "#9a2a20"), note(24.8, 13.4, "+", { color: "#5a0d07" }), note(26.9, 13.2, "+", { color: "#5a0d07" }),
          seg([22.5, 16.4], [15, 22]), note(14.6, 22, "neutron", { anchor: "end" }), seg([23.6, 13.4], [15, 11]), note(14.6, 10.6, "proton", { anchor: "end" })] },
      { say: { vi: "Proton và neutron cùng nhau tạo thành hạt nhân (nucleus) của nguyên tử. Đừng nhầm với nhân của tế bào!", en: "Together the protons and neutrons form the nucleus of the atom. Do not confuse it with the nucleus of a cell!" },
        show: [{ circle: { at: [26.1, 15], r: 3.2, color: "b" } }, seg([29.3, 15], [38.2, 15], "b"), note(38.6, 15, "nucleus", { anchor: "start", color: "b" })] },
      { say: { vi: "Các electron (xanh) chuyển động quanh hạt nhân. Helium có 2 electron.", en: "The electrons (blue) move around the nucleus. Helium has 2 electrons." },
        show: [{ circle: { at: [26, 15], r: 11, color: "h" } }, ball(26, 26, 0.8, BLUE, "#1d4ed8"), ball(19, 6.5, 0.8, BLUE, "#1d4ed8"), seg([18.2, 6.2], [12, 4]), note(11.6, 3.6, "electron", { anchor: "end" })] },
      { say: { vi: "Proton mang điện tích dương, electron mang điện tích âm, neutron không mang điện. Proton và neutron nặng như nhau; electron hầu như không có khối lượng.", en: "Protons have a positive electrical charge, electrons a negative one, and neutrons have no charge. Protons and neutrons have the same mass; electrons have almost no mass." },
        show: [note(39, 8, "proton: +", { anchor: "start", color: PROT }), note(39, 6, "neutron: no charge", { anchor: "start", color: "h" }), note(39, 4, "electron: −", { anchor: "start", color: "#1d4ed8" })] },
      { say: { vi: "Giữa hạt nhân và các electron là khoảng trống – trống hoàn toàn, không có gì cả. Điện tích dương của proton và điện tích âm của electron hút nhau: lực hút tĩnh điện.", en: "Between the nucleus and the electrons there is empty space – completely empty, with nothing in it. The positive protons and the negative electrons attract each other: electrostatic attraction." },
        show: [note(34, 24, "empty space", { anchor: "start", color: "h" }), { arrow: { from: [26, 24.6], to: [26, 19], color: "d" } }, { arrow: { from: [20, 7.8], to: [23.3, 11.8], color: "d" } }, note(13, 27.5, "electrostatic attraction", { color: "d" })] }
    ]
  });

  // J. J. Thompson's 'plum pudding' model (page 154)
  F.push({
    book: "s8", unit: 5, sec: "5.1", at: 7, page: 154,
    title: { vi: "Mô hình nguyên tử của J. J. Thompson (bánh pudding mận)", en: "J. J. Thompson's model of the atom (the 'plum pudding model')" },
    graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
    steps: [
      { say: { vi: "Cuối thập niên 1890, nhà khoa học người Anh J. J. Thompson tìm ra electron. Theo mô hình của ông, nguyên tử là một khối vật chất mang điện dương.", en: "In the late 1890s the British scientist J. J. Thompson discovered the electron. In his model, the atom is a ball of positively charged matter." },
        show: [{ circle: { at: [14, 14], r: 11, fill: "#e8594c", color: "#b8382c" } }, seg([22, 21], [28, 24]), note(28.4, 24, "positively charged matter", { anchor: "start" })] },
      { say: { vi: "Các electron nằm rải rác khắp nguyên tử, xếp ngẫu nhiên.", en: "The electrons are scattered throughout the atom, arranged randomly." },
        show: [ball(10, 21, 1, BLUE, "#1d4ed8"), ball(17, 20, 1, BLUE, "#1d4ed8"), ball(7, 15, 1, BLUE, "#1d4ed8"), ball(13, 16, 1, BLUE, "#1d4ed8"), ball(21, 14, 1, BLUE, "#1d4ed8"),
          ball(8, 9, 1, BLUE, "#1d4ed8"), ball(15, 11, 1, BLUE, "#1d4ed8"), ball(11, 6, 1, BLUE, "#1d4ed8"), ball(17, 5.5, 1, BLUE, "#1d4ed8"), ball(21, 8, 1, BLUE, "#1d4ed8"),
          seg([22, 13.6], [28, 12]), seg([22, 7.8], [28, 11.4]), note(28.4, 11.6, "electrons", { anchor: "start", color: "#1d4ed8" })] },
      { say: { vi: "Vì các hạt nằm lẫn khắp nơi như trái cây trong bánh, người ta gọi đây là mô hình «bánh pudding mận».", en: "Because the particles are mixed all through it, like fruit in a cake or pudding, it is called the 'plum pudding model'." },
        show: [note(28.4, 5, "like fruit in a pudding", { anchor: "start", color: "b" })] },
      { say: { vi: "Hãy so với hình nguyên tử helium ở trang trước. Mô hình này khác mô hình ngày nay ở điểm nào? Em tự trả lời nhé.", en: "Compare it with the helium atom on the page before. How is this model different from the one scientists use today? Answer it yourself." },
        show: [note(14, 0.8, "?", { big: true, color: "#d9483b" })] }
    ]
  });

  // Rutherford's gold foil experiment (page 155)
  F.push({
    book: "s8", unit: 5, sec: "5.1", at: 8, page: 155,
    title: { vi: "Thí nghiệm lá vàng của Rutherford", en: "Rutherford's gold foil experiment" },
    graph: { x: [0, 52], y: [0, 24], plain: true, equal: true, h: 255 },
    steps: [
      { say: { vi: "Một nguồn phát bắn ra những hạt chuyển động nhanh, nhỏ hơn nguyên tử.", en: "A particle source fires fast moving particles, smaller than an atom." },
        show: [{ rect: { from: [1, 9], to: [7, 15], fill: "#7a5cc7", solid: true, color: "#4b3590" } }, note(0.5, 17.5, "particle source", { anchor: "start" })] },
      { say: { vi: "Các hạt bay tới một lá vàng rất mỏng. Phía sau là tấm đầu dò để biết hạt đi đâu.", en: "The particles hit very thin gold foil. A particle detector shows where they go." },
        show: [{ rect: { from: [21, 6.5], to: [22.2, 17.5], fill: GOLD, solid: true, color: "#8a6d1a" } }, note(21.6, 19.3, "gold foil"),
          { rect: { from: [45, 6], to: [47, 18], fill: "#e5e7eb", solid: true, color: "#555" } }, note(45, 3.8, "particle detector")] },
      { say: { vi: "Phần lớn các hạt đi thẳng qua lá vàng.", en: "Most of the particles passed straight through the foil." },
        show: [{ arrow: { from: [7.5, 13.5], to: [44.5, 13.5], color: "#d6408f" } }, { arrow: { from: [7.5, 12], to: [44.5, 12], color: "#d6408f" } }, { arrow: { from: [7.5, 10.5], to: [44.5, 10.5], color: "#d6408f" } },
          note(35, 8.4, "passed through the foil", { color: "#b02f73" })] },
      { say: { vi: "Chỉ vài hạt (khoảng 1 trên 8000) bị lệch hướng (deflected): hướng đi của chúng bị thay đổi.", en: "Only a few of the particles (about 1 in 8000) were deflected in various directions: their direction was changed." },
        show: [{ arrow: { from: [22.4, 12.6], to: [32, 19.5], color: "b" } }, { arrow: { from: [22.4, 11.4], to: [27, 3.5], color: "b" } }, note(36, 21.8, "deflected: about 1 in 8000", { color: "b" })] },
      { say: { vi: "Hiếm hoi có hạt bật ngược trở lại! Từ kết quả này Rutherford nghĩ ra cấu tạo mới cho nguyên tử – xem hình sau.", en: "A rare particle even bounced back! These results gave Rutherford a new idea about the atom – see the next figure." },
        show: [{ arrow: { from: [20.6, 11], to: [12, 4], color: "#d9483b" } }, note(11, 2, "rare particle bounces back", { color: "#d9483b" })] }
    ]
  });

  // Rutherford's model of the atom (page 155)
  F.push({
    book: "s8", unit: 5, sec: "5.1", at: 9, page: 155,
    title: { vi: "Mô hình nguyên tử của Rutherford", en: "Rutherford's model of the atom" },
    graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
    steps: [
      { say: { vi: "Phần lớn hạt đi thẳng qua lá vàng, nên Rutherford cho rằng nguyên tử vàng phần lớn là khoảng trống.", en: "Most particles went straight through the gold foil, so Rutherford decided that gold atoms must be mostly empty space." },
        show: [{ circle: { at: [17, 14], r: 12.5, color: "h" } }, note(35, 24, "mostly empty space", { anchor: "start", color: "h" })] },
      { say: { vi: "Các hạt của nguyên tử dồn vào một hạt nhân đặc, mang điện dương ở tâm – nên đôi khi có hạt bị đẩy lệch hay bật lại.", en: "Its particles are packed into a dense, positive nucleus at the centre – so now and then a particle is deflected or bounces back." },
        show: [ball(17, 14, 2, "#e2463c", "#9a2a20"), note(16.2, 14.7, "+", { color: "#5a0d07" }), note(17.8, 14.7, "+", { color: "#5a0d07" }), note(17, 12.9, "+", { color: "#5a0d07" }),
          seg([19.2, 14], [35, 14]), note(35.4, 14, "dense nucleus", { anchor: "start", color: "#d9483b" })] },
      { say: { vi: "Các electron mang điện âm ở xung quanh hạt nhân, cách xa hạt nhân.", en: "The negative electrons are around the nucleus, far away from it." },
        show: [ball(16, 25, 0.7, BLUE, "#1d4ed8"), ball(24, 22, 0.7, BLUE, "#1d4ed8"), ball(8, 15, 0.7, BLUE, "#1d4ed8"), ball(28, 12, 0.7, BLUE, "#1d4ed8"), ball(22, 8, 0.7, BLUE, "#1d4ed8"), ball(12, 4.5, 0.7, BLUE, "#1d4ed8"),
          seg([28.8, 12], [35, 8]), note(35.4, 8, "electrons", { anchor: "start", color: "#1d4ed8" })] },
      { say: { vi: "Năm 1932, James Chadwick chứng minh neutron tồn tại. So mô hình này với nguyên tử helium: em thấy khác nhau ở đâu?", en: "In 1932 James Chadwick proved that neutrons exist. Compare this model with the helium atom: what difference can you see?" },
        show: [note(44, 3, "?", { big: true, color: "#d9483b" })] }
    ]
  });

  // ======================= 5.2 Purity =======================
  // 18 carat gold: 18 parts out of 24 (page 158)
  (function () {
    var gold = [], other = [];
    for (var i = 0; i < 24; i++) {
      var x0 = 2 + i * 2;
      (i < 18 ? gold : other).push({ rect: { from: [x0, 12], to: [x0 + 2, 17], fill: i < 18 ? GOLD : SILV, solid: true, color: "#6b5a2a" } });
    }
    F.push({
      book: "s8", unit: 5, sec: "5.2", at: 2, page: 158,
      title: { vi: "Vàng 18 cara có độ tinh khiết bao nhiêu?", en: "How pure is 18 carat gold?" },
      graph: { x: [0, 52], y: [0, 24], plain: true, equal: true, h: 255 },
      steps: [
        { say: { vi: "Vàng nguyên chất là 24 cara. Hãy chia một thanh vàng thành 24 phần bằng nhau.", en: "Pure gold is 24 carat. Split a gold bar into 24 equal parts." },
          show: [{ rect: { from: [2, 12], to: [50, 17], color: "a" } }, note(26, 19.5, "24 parts")] },
        { say: { vi: "Vàng 18 cara có 18 phần trên 24 phần là vàng.", en: "18 carat gold has 18 parts out of 24 that are gold." },
          show: gold.concat([note(19, 9.5, "18 parts gold", { color: "#8a6d1a" })]) },
        { say: { vi: "6 phần còn lại là kim loại khác như bạc hoặc đồng. Vàng như vậy là một hợp kim.", en: "The other 6 parts are other metals, such as silver or copper. This gold is an alloy." },
          show: other.concat([note(51.5, 9.5, "6 parts silver or copper", { anchor: "end", color: "h" })]) },
        { say: { vi: "Tính phần trăm vàng: 18/24 × 100 = 75%. Vàng 18 cara có độ tinh khiết 75%.", en: "Work out the percentage of gold: 18/24 × 100 = 75%. 18 carat gold has a purity of 75%." },
          show: [{ calc: "18/24 × 100 = 75%" }, note(19, 4, "purity: 75%", { big: true, color: "#8a6d1a" })] },
        { say: { vi: "Càng nhiều vàng, độ tinh khiết càng cao. Giờ em thử tự tính với vàng 9 cara.", en: "The more gold it has, the higher its purity. Now try 9 carat gold yourself." },
          show: [] }
      ]
    });
  })();

  // silver marked 925 (page 158): 1000 parts drawn as 40 blocks of 25
  (function () {
    var ag = [], other = [];
    for (var i = 0; i < 40; i++) {
      var col = i % 20, row = i < 20 ? 0 : 1, x0 = 3 + col * 2.3, y0 = 14 - row * 2.6;
      (i < 37 ? ag : other).push({ rect: { from: [x0, y0], to: [x0 + 2.1, y0 + 2.3], fill: i < 37 ? SILV : "#c07a4a", solid: true, color: "#5b6475" } });
    }
    F.push({
      book: "s8", unit: 5, sec: "5.2", at: 3, page: 158,
      title: { vi: "Bạc ghi 925 tinh khiết bao nhiêu?", en: "How pure is silver marked 925?" },
      graph: { x: [0, 52], y: [0, 24], plain: true, equal: true, h: 255 },
      steps: [
        { say: { vi: "Bạc được ghi số phần bạc trên 1000 phần. Ở đây mỗi ô là 25 phần, 40 ô là 1000 phần.", en: "Silver is marked with the number of parts per thousand that are silver. Here each block is 25 parts, so 40 blocks are 1000 parts." },
          show: [note(26, 20, "1000 parts (each block = 25 parts)")] },
        { say: { vi: "Nhẫn bạc ghi 925: 925 phần là bạc (37 ô).", en: "A silver ring marked 925: 925 parts are silver (37 blocks)." },
          show: ag.concat([note(20, 8.5, "925 parts silver", { color: "#5b6475" })]) },
        { say: { vi: "75 phần còn lại (3 ô) là kim loại khác.", en: "The other 75 parts (3 blocks) are some other metal." },
          show: other.concat([note(42, 8.5, "75 parts other metal", { color: "#9a5a2a" })]) },
        { say: { vi: "925/1000 × 100 = 92.5%. Chiếc nhẫn là bạc tinh khiết 92.5%.", en: "925/1000 × 100 = 92.5%. The ring is 92.5% pure silver." },
          show: [{ calc: "925/1000 × 100 = 92.5%" }, note(26, 4, "92.5% pure silver", { big: true, color: "#5b6475" })] },
        { say: { vi: "Bạc ghi 900 có độ tinh khiết thấp hơn bạc ghi 925. Em hãy tự tính phần trăm bạc của nó.", en: "Silver marked 900 is of lower purity than silver marked 925. Work out its percentage yourself." },
          show: [] }
      ]
    });
  })();

  // the salts in seawater: two pie charts (page 160)
  (function () {
    var c1 = [8, 23], c2 = [19, 10];
    F.push({
      book: "s8", unit: 5, sec: "5.2", at: 7, page: 160,
      title: { vi: "Muối trong nước biển: hai biểu đồ hình tròn", en: "The salts in seawater: two pie charts" },
      graph: { x: [0, 52], y: [0, 31], plain: true, equal: true, h: 321 },
      steps: [
        { say: { vi: "1000 g nước biển: 96.5% là nước, chỉ khoảng 35 g (3.5%) là muối.", en: "1000 g of seawater: 96.5% is water and only about 35 g (3.5%) is salts." },
          show: [slice(c1, 6, 102.6, 96.5, "#3b82f6"), slice(c1, 6, 90, 3.5, "#f4f4f4"), note(8, 30.2, "seawater"), note(8, 21.5, "water 96.5%", { color: "#1d4ed8" }), seg([8.6, 28.6], [16, 28.4]), note(16.4, 28.4, "salts 3.5%", { anchor: "start" })] },
        { say: { vi: "Phóng to phần muối. Khoảng 68% số muối đó là sodium chloride.", en: "Look closer at the salts. About 68% of them is sodium chloride." },
          show: [seg([14, 22.5], [18.4, 18.6], "h", 1, true), slice(c2, 8.5, 90, 68, "#eef4ff"), note(16.5, 8, "sodium chloride"), note(16.5, 6.3, "68%"), note(30, 22.5, "salts from seawater", { anchor: "start" })] },
        { say: { vi: "Phần còn lại là các muối khác: magnesium chloride, sodium sulfate, calcium chloride và một số muối khác.", en: "The rest is other salts: magnesium chloride, sodium sulfate, calcium chloride and some other salts." },
          show: [slice(c2, 8.5, 334.8, 14.6, "#e8a6d6"), slice(c2, 8.5, 387.36, 11.4, "#5bb38a"), slice(c2, 8.5, 428.4, 3.1, "#c9b6e6"), slice(c2, 8.5, 439.56, 2.9, "#f08a5d"),
            { rect: { from: [30, 18], to: [31.4, 19.4], fill: "#e8a6d6", solid: true, color: "#555" } }, note(32, 18.7, "magnesium chloride 14.6%", { anchor: "start" }),
            { rect: { from: [30, 15], to: [31.4, 16.4], fill: "#5bb38a", solid: true, color: "#555" } }, note(32, 15.7, "sodium sulfate 11.4%", { anchor: "start" }),
            { rect: { from: [30, 12], to: [31.4, 13.4], fill: "#c9b6e6", solid: true, color: "#555" } }, note(32, 12.7, "calcium chloride 3.1%", { anchor: "start" }),
            { rect: { from: [30, 9], to: [31.4, 10.4], fill: "#f08a5d", solid: true, color: "#555" } }, note(32, 9.7, "other salts 2.9%", { anchor: "start" })] },
        { say: { vi: "Khối lượng sodium chloride trong 1000 g nước biển: 68/100 × 35 = 23.8 g. Muối thu được chỉ có 68% là sodium chloride.", en: "The mass of sodium chloride in 1000 g of seawater: 68/100 × 35 = 23.8 g. The salt you get is only 68% sodium chloride." },
          show: [{ calc: "68/100 × 35 = 23.8 g" }, note(40, 4, "23.8 g sodium chloride", { color: "b" })] },
        { say: { vi: "Muốn có sodium chloride tinh khiết phải loại bỏ các muối khác. Giờ em thử tính khối lượng magnesium chloride theo cùng cách.", en: "To get pure sodium chloride you must remove the other salts. Now work out the mass of magnesium chloride the same way." },
          show: [] }
      ]
    });
  })();

  // finding the mass of salts in seawater (page 161)
  F.push({
    book: "s8", unit: 5, sec: "5.2", at: 9, page: 161,
    title: { vi: "Tìm khối lượng muối trong nước biển", en: "Finding the mass of salts in seawater" },
    graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
    steps: [
      { say: { vi: "Trước tiên đọc kĩ cách làm, nghĩ về các nguy cơ và viết bản đánh giá rủi ro. Đeo kính bảo hộ.", en: "First read the method, think carefully about the risks and write a risk assessment. Wear safety glasses." },
        show: [note(13, 26, "1  risk assessment", { color: "b" })] },
      { say: { vi: "Đặt bát sứ bay hơi lên cân điện tử và ghi khối lượng của nó.", en: "Place an evaporating basin on a top pan balance and record its mass." },
        show: [{ poly: { pts: [[3, 3], [23, 3], [22, 7], [4, 7]], fill: "#e5e7eb", solid: true, color: "#5b6475" } }, { rect: { from: [10, 3.8], to: [16, 5.8], fill: "#fff", solid: true, color: "#5b6475" } }, note(13, 4.8, "mass"),
          { rect: { from: [6, 7], to: [20, 7.8], fill: "#9aa3b2", solid: true, color: "#5b6475" } },
          { poly: { pts: [[9, 12], [10.5, 8.6], [15.5, 8.6], [17, 12]], fill: "#ffffff", solid: true, color: "#5b6475" } }, note(13, 14, "evaporating basin"), note(13, 1, "top pan balance")] },
      { say: { vi: "Cho nước biển vào bát và tìm khối lượng của nước biển.", en: "Add some seawater and find the mass of the seawater." },
        show: [{ poly: { pts: [[9.7, 10.4], [16.3, 10.4], [15.7, 9.1], [10.3, 9.1]], fill: "#9fd0f0", solid: true, color: "#3b82c4" } }, note(13, 17.5, "2, 3  weigh basin, then seawater", { color: "b" })] },
      { say: { vi: "Đặt bát lên tam giác sứ trên kiềng ba chân, đun bằng đèn Bunsen đến khi nước bắt đầu bắn tóe. Nhấc ra khỏi lửa để phần nước còn lại tự bay hơi.", en: "Heat the seawater on a pipe-clay triangle and tripod over a Bunsen burner until it begins to spit. Remove it from the heat and let the rest of the water evaporate." },
        show: [seg([31, 18], [46, 18], "#5b6475", 2.5), seg([32, 18], [30.5, 3], "#5b6475", 2.5), seg([45, 18], [46.5, 3], "#5b6475", 2.5),
          { poly: { pts: [[34.5, 21.6], [36, 18.2], [41, 18.2], [42.5, 21.6]], fill: "#ffffff", solid: true, color: "#5b6475" } }, { poly: { pts: [[35.6, 20.2], [41.4, 20.2], [40.9, 18.9], [36.1, 18.9]], fill: "#9fd0f0", solid: true, color: "#3b82c4" } },
          { rect: { from: [37.8, 3.4], to: [39.2, 11], fill: "#9aa3b2", solid: true, color: "#5b6475" } }, { rect: { from: [36, 2.4], to: [41, 3.4], fill: "#9aa3b2", solid: true, color: "#5b6475" } },
          { poly: { pts: [[37.7, 11], [38.5, 15.5], [39.3, 11]], fill: "#5aa9e6", solid: true, color: "#3b82c4" } },
          note(30, 19.8, "pipe-clay triangle", { anchor: "end" }), seg([30.3, 19.6], [33.6, 18.2]), note(47.6, 9, "tripod", { anchor: "start" }), note(38.5, 0.8, "Bunsen burner"), note(38.5, 24, "4  heat until it spits", { color: "b" })] },
      { say: { vi: "Khi không còn nước và bát đã nguội, cân để tìm khối lượng muối. Kết quả của em là bao nhiêu? Hãy tự tính.", en: "When no water is left and the basin is cool, find the mass of the salts. What will your results be? Work them out yourself." },
        show: [note(38.5, 26.5, "5  cool, then weigh the salts", { color: "b" })] }
    ]
  });

  // ======================= 5.3 Weather and climate =======================
  F.push({
    book: "s8", unit: 5, sec: "5.3", at: 10, page: 170,
    title: { vi: "Các đới khí hậu và khí hậu đặc trưng", en: "Climate zones and their climates" },
    grid: { rows: [["Climate zone", "Description of climate"], ["Polar", "very cold and dry all year"], ["Temperate", "cold winters and mild summers"], ["Arid", "hot and dry all year"],
      ["Tropical", "hot and wet all year"], ["Mediterranean", "mild winters and hot, dry summers"], ["Mountains/tundra/taiga", "very cold all year"]],
      head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] },
    steps: [
      { say: { vi: "Bản đồ trong sách chia Trái Đất thành các đới khí hậu chính. Mỗi đới có một khí hậu đặc trưng.", en: "The book's map divides the Earth into its main climate zones. Each zone has a characteristic climate." }, show: [] },
      { say: { vi: "Đới cực: rất lạnh và khô quanh năm.", en: "Polar: very cold and dry all year." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0]] }] },
      { say: { vi: "Ôn đới: mùa đông lạnh, mùa hè ôn hòa.", en: "Temperate: cold winters and mild summers." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Khô hạn: nóng và khô quanh năm.", en: "Arid: hot and dry all year." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Nhiệt đới: nóng và ẩm ướt quanh năm.", en: "Tropical: hot and wet all year." }, show: [{ reveal: [[4, 1]] }, { hl: [[4, 0]] }] },
      { say: { vi: "Địa Trung Hải: mùa đông ôn hòa, mùa hè nóng và khô.", en: "Mediterranean: mild winters and hot, dry summers." }, show: [{ reveal: [[5, 1]] }, { hl: [[5, 0]] }] },
      { say: { vi: "Núi cao, đài nguyên, rừng taiga: rất lạnh quanh năm. Em sống ở đới khí hậu nào?", en: "Mountains, tundra and taiga: very cold all year. Which climate zone do you live in?" }, show: [{ reveal: [[6, 1]] }, { hl: [[6, 0]] }] }
    ]
  });

  // ======================= 5.4 Climate and ice ages =======================
  // average global temperature over the last 2500 million years (page 173); x = 8 + (2500 − Ma) × 0.0168, y = 4 + (T − 5) × 1.2
  (function () {
    function P(ma, t) { return [Math.round((8 + (2500 - ma) * 0.0168) * 100) / 100, Math.round((4 + (t - 5) * 1.2) * 100) / 100]; }
    var curve = [[2400, 10.8], [2300, 10.2], [2200, 10], [2100, 10.4], [1900, 11.5], [1700, 12.2], [1500, 12.4], [1300, 12.2], [1100, 11.3], [900, 10.4], [800, 10], [700, 10.2],
      [620, 11], [580, 18], [550, 23.2], [520, 23.4], [490, 20], [470, 12], [455, 10.3], [445, 12], [430, 20], [415, 23], [395, 23], [375, 20], [360, 12], [340, 10.3], [300, 10],
      [270, 10.5], [255, 20], [245, 24], [225, 23.3], [205, 20], [190, 16.5], [175, 20], [160, 23.3], [100, 23.5], [60, 23], [30, 18], [15, 12.5], [0, 13]].map(function (p) { return P(p[0], p[1]); });
    var axes = [seg(P(2500, 5), P(0, 5), "a", 1.6), seg(P(2500, 5), P(2500, 25), "a", 1.6)];
    [2500, 2000, 1500, 1000, 500, 0].forEach(function (m) { var p = P(m, 5); axes.push(seg(p, [p[0], p[1] - 0.6], "a", 1.2)); axes.push(note(p[0], p[1] - 1.9, String(m))); });
    [5, 10, 15, 20, 25].forEach(function (t) { var p = P(2500, t); axes.push(seg(p, [p[0] - 0.6, p[1]], "a", 1.2)); axes.push(note(p[0] - 1, p[1], String(t), { anchor: "end" })); });
    axes.push(note(29, 0.6, "Millions of years ago"), note(50, -0.2 + 1.5 - 1.2, "today"), note(1, 30.5, "Average global temperature in °C", { anchor: "start" }));
    // an "ice age" arrow at ma million years ago, from y0 down to y1, with its label at [lx, ly]
    function down(ma, y0, y1, lx, ly, anchor) { var x = P(ma, 5)[0], n = { at: [lx, ly], text: "ice age", color: "g" }; if (anchor) n.anchor = anchor; return [{ arrow: { from: [x, y0], to: [x, y1], color: "g" } }, { note: n }]; }
    F.push({
      book: "s8", unit: 5, sec: "5.4", at: 6, page: 173,
      title: { vi: "Các kỉ băng hà trong 2500 triệu năm", en: "Ice ages over 2500 million years" },
      graph: { x: [0, 52], y: [0, 31], plain: true, equal: true, h: 321 },
      steps: [
        { say: { vi: "Đồ thị cho biết nhiệt độ trung bình toàn cầu (°C) theo thời gian, từ 2500 triệu năm trước đến nay (bên phải).", en: "The graph shows the average global temperature (°C) through time, from 2500 million years ago to today (on the right)." }, show: axes },
        { say: { vi: "Rất lâu, nhiệt độ ở khoảng 10–12 °C. Gần đây hơn (khoảng 600 triệu năm trở lại), nhiệt độ dao động mạnh: có lúc lên tới khoảng 24 °C.", en: "For a very long time the temperature stayed at about 10–12 °C. More recently (in the last 600 million years or so) it swung a lot, reaching about 24 °C at times." }, show: [{ curve: { pts: curve, color: "g" } }] },
        { say: { vi: "Có những thời gian dài Trái Đất ấm đến mức không có băng vĩnh cửu, kể cả ở hai cực. Xen giữa là các thời kì lạnh – các kỉ băng hà – mũi tên chỉ chúng.", en: "There were long times when the Earth was so warm that there was no permanent ice, not even at the Poles. In between came cold periods – ice ages – and the arrows point to them." },
          show: down(2200, 28, 19, 13.8, 27, "start").concat(down(800, 28, 19, 35.5, 29.3)) },
        { say: { vi: "Các nhà khoa học cho rằng kỉ băng hà thứ hai, bắt đầu khoảng 850 triệu năm trước, là lạnh nhất: có thể cả Trái Đất bị băng tuyết phủ kín như một quả cầu tuyết khổng lồ.", en: "Scientists think the second ice age, which began about 850 million years ago, was the coldest: the whole Earth may have been covered in ice and snow, like a giant snowball." },
          show: [{ mark: { at: P(800, 10), label: "giant snowball?", below: true } }] },
        { say: { vi: "Trong 500 triệu năm gần đây còn có thêm các kỉ băng hà. Hãy tự đếm các mũi tên trong sách: đã có bao nhiêu kỉ băng hà?", en: "There were more ice ages in the last 500 million years. Count the arrows in the book yourself: how many ice ages have there been?" },
          show: down(460, 28.2, 17, 41.5, 30.4).concat(down(320, 28.8, 14.5, 47.3, 30.4), down(12, 28, 17.5, 52, 28.6, "end")) }
      ]
    });
  })();

  // a peat bog core from New Zealand (page 176); y = 34 − depth × 0.03
  (function () {
    function Y(d) { return Math.round((34 - d * 0.03) * 100) / 100; }
    var scale = [seg([7.5, Y(0)], [7.5, Y(1000)], "a", 1.6)];
    [0, 200, 400, 600, 800, 1000].forEach(function (d) { scale.push(seg([7.5, Y(d)], [6.9, Y(d)], "a", 1.2), note(6.5, Y(d), String(d), { anchor: "end" })); });
    scale.push(note(0.3, 36.4, "Depth (cm)", { anchor: "start" }), note(11, 35.2, "Core"));
    function band(d1, d2, fill) { return { rect: { from: [21, Y(d1)], to: [52, Y(d2)], fill: fill, color: fill } }; }
    // a "years ago" label with a leader line from the core at depth d to the label height ly
    function year(d, y, ly) { return [seg([12.6, Y(d)], [14, ly], "a", 1), note(14.3, ly, y, { anchor: "start" })]; }
    function layer(d1, d2, fill) { return { rect: { from: [9.5, Y(d1)], to: [12.5, Y(d2)], fill: fill, solid: true, color: "#555" } }; }
    F.push({
      book: "s8", unit: 5, sec: "5.4", at: 11, page: 176,
      title: { vi: "Lõi than bùn ở New Zealand: phấn hoa kể chuyện khí hậu", en: "A peat bog core from New Zealand: what the pollen tells us" },
      graph: { x: [0, 52], y: [0, 37], plain: true, equal: true, h: 378 },
      steps: [
        { say: { vi: "Một nhà khoa học lấy một lõi đất dài 10 m từ đầm than bùn. Lớp càng sâu càng cổ: lớp sâu nhất hình thành 127 000 năm trước.", en: "A scientist took a core of soil 10 m long from a peat bog. The deeper the layer, the older it is: the deepest level formed 127 000 years ago." },
          show: scale.concat([layer(0, 1000, "#e9e4dc"), note(14.3, 35.2, "Years ago", { anchor: "start" })], year(880, "127 000", Y(880))) },
        { say: { vi: "Đáy lõi: phấn hoa của cây vùng lạnh, gần một sông băng – thời kì băng hà.", en: "At the bottom: pollen from cold climate plants, with a glacier nearby – a glacial period." },
          show: [band(880, 1000, "#a9d3ee"), layer(880, 1000, "#6f8ea8"), note(22, Y(915), "cold climate vegetation", { anchor: "start" }), note(22, Y(970), "with a glacier nearby", { anchor: "start" }), note(51.5, Y(945), "glacial", { anchor: "end", color: "g" })] },
        { say: { vi: "Phía trên (từ 127 000 đến 75 000 năm trước): rừng của khí hậu ấm mở rộng – thời kì gian băng.", en: "Above it (from 127 000 to 75 000 years ago): warm climate forest expands – an interglacial period." },
          show: [band(545, 880, "#f4b6a6"), layer(545, 880, "#a8322c")].concat(year(545, "75 000", Y(560)), [{ arrow: { from: [25, Y(850)], to: [25, Y(600)], color: "a" } }, note(27, Y(715), "warm climate forest expands", { anchor: "start" }), note(51.5, Y(600), "interglacial", { anchor: "end", color: "b" })]) },
        { say: { vi: "Rồi khí hậu lạnh đi: đồng cỏ tăng, rừng giảm; sau đó là cây cận núi cao của khí hậu lạnh – lại một thời kì băng hà.", en: "Then the climate cools: grassland increases and forest decreases; later comes subalpine vegetation of a cold climate – a glacial period again." },
          show: [band(290, 545, "#a9d3ee"), layer(290, 545, "#6f8ea8")].concat(year(485, "48 000", Y(495)), year(370, "27 280", 22.6),
            [note(22, Y(460), "climate cools, grassland increases,", { anchor: "start" }), note(22, Y(510), "forest decreases", { anchor: "start" }), note(22, Y(340), "cold climate, subalpine plants", { anchor: "start" }), note(51.5, Y(405), "glacial", { anchor: "end", color: "g" })]) },
        { say: { vi: "Trên cùng: khí hậu ấm lên, băng rút đi, hồ biến thành đầm; nay chủ yếu là rừng đồng bằng – thời kì gian băng. Vậy khí hậu đã dao động giữa băng hà và gian băng.", en: "At the top: the climate warms, the ice retreats and a lake becomes a bog; now it is mainly lowland forest – an interglacial period. So the climate has cycled between glacial and interglacial." },
          show: [band(0, 290, "#f4b6a6"), layer(0, 290, "#e7c9c3")].concat(year(320, "17 300", 24.2), year(285, "14 500", 25.8), year(255, "11 000", 27.4),
            [note(22, Y(185), "climate warms, ice retreats,", { anchor: "start" }), note(22, Y(235), "lake becomes a bog", { anchor: "start" }), note(22, Y(70), "mainly lowland forest", { anchor: "start" }), note(51.5, Y(130), "interglacial", { anchor: "end", color: "b" })]) }
      ]
    });
  })();

  // ======================= 5.5 Atmosphere and climate =======================
  // Earth's early atmosphere and today (page 178)
  (function () {
    var a = [12, 14], b = [39, 14], r = 9;
    F.push({
      book: "s8", unit: 5, sec: "5.5", at: 1, page: 178,
      title: { vi: "Khí quyển ban đầu và khí quyển ngày nay", en: "Earth's early atmosphere and the atmosphere today" },
      graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
      steps: [
        { say: { vi: "Khí quyển ban đầu, hình thành từ khí núi lửa: khoảng 95% là carbon dioxide.", en: "Earth's early atmosphere, made by gases from volcanoes: about 95% carbon dioxide." },
          show: [slice(a, r, 108, 95, "#f2c6b8"), note(12, 27.4, "Earth's early atmosphere"), note(12, 10.5, "95%"), note(12, 8.7, "carbon dioxide")] },
        { say: { vi: "4% là hơi nước, cùng một lượng rất nhỏ nitrogen, ammonia, methane. Hầu như không có oxygen. Nhiệt độ bề mặt trung bình trên 400 °C.", en: "4% water vapour and traces of nitrogen, ammonia and methane. Little or no oxygen. The average surface temperature was above 400 °C." },
          show: [slice(a, r, 93.6, 4, "#9fd0f0"), slice(a, r, 90, 1, "#2e8b57"), seg([10.8, 22.9], [6, 24.4]), note(0.3, 25.2, "4% water vapour", { anchor: "start" }), seg([12.3, 23], [17, 25]), note(17.4, 25.2, "traces", { anchor: "start" }), note(12, 2.4, "above 400 °C", { color: "b" })] },
        { say: { vi: "Khí quyển ngày nay: 78% nitrogen và 21% oxygen.", en: "The atmosphere today: 78% nitrogen and 21% oxygen." },
          show: [slice(b, r, 169.2, 78, "#fbf1b0"), slice(b, r, 93.6, 21, "#eeeaf7"), note(39, 27.4, "Earth's atmosphere today"), note(40.5, 10.5, "78%"), note(40.5, 8.7, "nitrogen"), note(35.4, 18.2, "21%"), note(35.4, 16.4, "oxygen")] },
        { say: { vi: "Chỉ còn một lượng rất nhỏ carbon dioxide, hơi nước, ammonia, methane. Nhiệt độ bề mặt trung bình 20 °C. Hãy tự tìm ít nhất hai điểm khác nhau giữa hai khí quyển.", en: "Only traces of carbon dioxide, water vapour, ammonia and methane. The average surface temperature is 20 °C. Find at least two differences between the two atmospheres yourself." },
          show: [slice(b, r, 90, 1, "#2e8b57"), seg([39.3, 23], [44, 25]), note(44.4, 25.2, "traces", { anchor: "start" }), note(39, 2.4, "20 °C", { color: "g" })] }
      ]
    });
  })();

  // the greenhouse effect: five steps (page 182). The Earth is a circle of centre (−10, 13), cut at the left edge of the picture.
  function ARC(r, a0, a1) { var p = []; for (var a = a0; a <= a1 + 1e-9; a += (a1 - a0) / 16) p.push([Math.round((-10 + r * Math.cos(a * Math.PI / 180)) * 100) / 100, Math.round((13 + r * Math.sin(a * Math.PI / 180)) * 100) / 100]); return p; }
  F.push({
    book: "s8", unit: 5, sec: "5.5", at: 8, page: 182,
    title: { vi: "Hiệu ứng nhà kính: năm bước của năng lượng", en: "The greenhouse effect: five steps of the energy" },
    graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
    steps: [
      { say: { vi: "Bên trái là Trái Đất với lớp khí quyển bao quanh; bên phải là Mặt Trời.", en: "On the left is the Earth with its atmosphere around it; on the right is the Sun." },
        show: [{ poly: { pts: ARC(26.5, -29.3, 34.4).concat([[0, 28], [0, 0]]), fill: "#9fd0f0", solid: true, color: "#7fb8de" } }, { poly: { pts: ARC(22, -36, 43).concat([[0, 28], [0, 0]]), fill: "#b9905a", solid: true, color: "#8a6a3a" } },
          { circle: { at: [48, 4], r: 4, fill: "#ffd84a", solid: true, color: "#f59e0b" } }, note(48, 10, "Sun"), note(16.5, 1.2, "atmosphere", { anchor: "start", color: "#1d4ed8" }), note(2, 13, "Earth", { anchor: "start" })] },
      { say: { vi: "(1) Năng lượng từ Mặt Trời chiếu tới Trái Đất và làm nó ấm lên.", en: "(1) Energy from the Sun falls on the Earth and warms it up." },
        show: [{ arrow: { from: [44, 4.6], to: [11.6, 8.4], color: "#d9483b" } }, note(30, 4.6, "1", { big: true, color: "#d9483b" })] },
      { say: { vi: "(2) Một phần năng lượng không xuyên qua được khí quyển mà bị phản xạ trở lại không gian.", en: "(2) Some of this energy does not get through the atmosphere and is reflected back into space." },
        show: [seg([44, 5.4], [16.5, 13.4], "#d9483b", 2), { arrow: { from: [16.5, 13.4], to: [21, 22], color: "#d9483b" } }, note(22.6, 21, "2", { big: true, color: "#d9483b" })] },
      { say: { vi: "(3) Năng lượng rời Trái Đất đi vào khí quyển.", en: "(3) Energy leaves the Earth and passes into the atmosphere." },
        show: [{ arrow: { from: [12, 13], to: [15.9, 18.5], color: "#d9483b" } }, note(12.4, 16.8, "3", { big: true, color: "#d9483b" })] },
      { say: { vi: "(4) Phần lớn năng lượng này bị lớp khí nhà kính (carbon dioxide, methane, hơi nước) phản xạ trở lại Trái Đất.", en: "(4) Much of this energy is reflected back to Earth by the layer of greenhouse gases such as carbon dioxide, methane and water vapour." },
        show: [{ arrow: { from: [15.9, 18.5], to: [10.9, 20.4], color: "#d9483b" } }, note(12.6, 22.4, "4", { big: true, color: "#d9483b" })] },
      { say: { vi: "(5) Một phần năng lượng từ Trái Đất đi xuyên qua khí quyển ra không gian. Càng nhiều khí nhà kính, càng ít nhiệt thoát ra.", en: "(5) Some of this energy from the Earth passes through the atmosphere into space. The more greenhouse gases, the less heat escapes." },
        show: [{ arrow: { from: [15.9, 18.5], to: [18, 27], color: "#d9483b" } }, note(19.6, 26, "5", { big: true, color: "#d9483b" })] }
    ]
  });

  // modelling the greenhouse effect with three bottles (page 183)
  (function () {
    function bottle(x) {
      return [{ poly: { pts: [[x - 3, 4], [x - 3, 14], [x - 1.2, 17.5], [x - 1.2, 19], [x + 1.2, 19], [x + 1.2, 17.5], [x + 3, 14], [x + 3, 4]], fill: "#eef6fb", color: "#5b6475" } },
        { rect: { from: [x - 1.4, 19], to: [x + 1.4, 20.4], fill: "#e2463c", solid: true, color: "#9a2a20" } },
        seg([x, 6], [x + 0.6, 25], "#5b6475", 1.6), { rect: { from: [x - 0.3, 5.2], to: [x + 0.3, 8], fill: "#e2463c", solid: true, color: "#e2463c" } }];
    }
    F.push({
      book: "s8", unit: 5, sec: "5.5", at: 9, page: 183,
      title: { vi: "Mô hình hiệu ứng nhà kính với ba chai nhựa", en: "Modelling the greenhouse effect with three bottles" },
      graph: { x: [0, 52], y: [0, 28], plain: true, equal: true, h: 293 },
      steps: [
        { say: { vi: "Ba chai nhựa lớn có nắp khoét lỗ. Đặt nhiệt kế vào mỗi chai, giữ bằng đất nặn, sao cho bầu nhiệt kế không chạm vào chai.", en: "Three large plastic bottles with a hole in each lid. Put a thermometer in each, held by modelling clay, so the bulb does not touch the bottle." },
          show: bottle(22).concat([seg([19, 12], [16, 12]), note(15.6, 12, "plastic bottle", { anchor: "end" }), seg([22.4, 23.5], [16, 24.5]), note(15.6, 24.5, "thermometer", { anchor: "end" }), seg([20.6, 20.6], [16, 21.5]), note(15.6, 21.5, "modelling clay", { anchor: "end" })]) },
        { say: { vi: "Thêm một ít carbon dioxide vào chai thứ nhất.", en: "Add some carbon dioxide to one bottle." },
          show: [note(22, 2.3, "extra", { color: "b" }), note(22, 0.7, "carbon dioxide", { color: "b" })] },
        { say: { vi: "Thêm khoảng 5 cm³ nước vào chai thứ hai.", en: "Add about 5 cm³ of water to another bottle." },
          show: bottle(34).concat([{ rect: { from: [31.1, 4.1], to: [36.9, 5], fill: "#9fd0f0", solid: true, color: "#9fd0f0" } }, note(34, 1.8, "extra water", { color: "b" })]) },
        { say: { vi: "Chai thứ ba để không khí thường. Dán nhãn các chai.", en: "Leave the third bottle with normal air. Label the bottles." },
          show: bottle(46).concat([note(46, 1.8, "normal air", { color: "b" })]) },
        { say: { vi: "Đặt ba chai cạnh nhau ngoài trời (hoặc gần cửa sổ), đo nhiệt độ lúc đầu rồi ghi nhiệt độ trong vài ngày. Kết quả sẽ thế nào? Em hãy tự làm và giải thích.", en: "Place the bottles side by side outside (or near a window), take the temperatures at the start, then record them over the next few days. What will happen? Do it and explain it yourself." },
          show: [note(32, 26.8, "same place, same light: compare the temperatures", { color: "g" })] }
      ]
    });
  })();
})();
