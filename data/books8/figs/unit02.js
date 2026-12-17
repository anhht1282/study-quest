// 📖 Book figures of Unit 2 "Properties of materials" (Science Learner's Book 8, pages 40–67), redrawn and played step by step.
// Format: BOOKFIG_GUIDE.md. The figures stop before the answers to the book's own questions.
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  var PLAIN = { x: [0, 52], y: [0, 26], plain: true, equal: true, h: 274 };
  var WATER = "#cfe6f7", WLINE = "#5b8db8", GLASS = "#eef4f8", DYE = "#c2185b", SUGAR = "#f07a45", WP = "#7fa8e8";
  function r2(n) { return Math.round(n * 100) / 100; }
  // a beaker: bottom-left (x, y), width w, height h, liquid lvl high
  function beaker(x, y, w, h, lvl, fill) {
    var out = [];
    if (lvl) out.push({ rect: { from: [x, y], to: [x + w, y + lvl], fill: fill || WATER, solid: true, color: WLINE } });
    out.push({ curve: { pts: [[x - 0.6, y + h + 0.5], [x, y + h], [x, y], [x + w, y], [x + w, y + h]], color: "a" } });
    return out;
  }
  // a box of particles: cols × rows; `odd` = "row,col" cells (row 0 at the bottom) that hold a sugar particle
  function particles(x, y, cols, rows, gap, r, odd) {
    var out = [];
    for (var row = 0; row < rows; row++) {
      for (var c = 0; c < cols; c++) {
        var cx = r2(x + gap / 2 + c * gap + (row % 2 ? 0.25 : -0.25)), cy = r2(y + gap / 2 + row * gap);
        var s = odd.indexOf(row + "," + c) >= 0;
        out.push({ circle: { at: [cx, cy], r: r, fill: s ? SUGAR : WP, solid: true, color: s ? "#8a3b16" : "#2f5fa8" } });
      }
    }
    return out;
  }
  function spot(x, y, fill, r) { return { circle: { at: [x, y], r: r || 0.75, fill: fill, solid: true, color: fill } }; }
  // a thermometer standing at x with its bulb at y; the red column reaches `top`
  function thermo(x, y, top, len) {
    return [{ rect: { from: [x - 0.4, y], to: [x + 0.4, y + len], fill: "#fbfbfb", solid: true, color: "a" } },
      { rect: { from: [x - 0.18, y], to: [x + 0.18, top], fill: "#d8322a", solid: true, color: "#d8322a" } },
      { circle: { at: [x, y], r: 0.6, fill: "#d8322a", solid: true, color: "#a51d17" } }];
  }
  function cat() { return [].concat.apply([], arguments); }

  window.GAME_BOOKFIGS.push(
    // ---- 2.1 Dissolving ----
    {
      book: "s8", unit: 2, sec: "2.1", at: 1, page: 41,
      title: { vi: "Dung dịch là gì? Đường hòa tan trong nước", en: "What is a solution? Sugar dissolving in water" },
      graph: { x: [0, 52], y: [0, 24], plain: true, equal: true, h: 252 },
      steps: [
        { say: { vi: "Một viên đường trên đĩa. Đường là chất bị hòa tan: chất tan (solute).", en: "A sugar cube on a dish. The sugar is the substance that dissolves: the solute." },
          show: [{ poly: { pts: [[1, 8], [12, 8], [11, 7], [2, 7]], fill: "#dee2e6", solid: true, color: "a" } }, { rect: { from: [5, 8], to: [8, 11], fill: "#ffffff", solid: true, color: "a" } },
            { note: { at: [6.5, 4.6], text: "sugar:" } }, { note: { at: [6.5, 2.8], text: "the solute" } }] },
        { say: { vi: "Một cốc nước. Nước là chất mà đường tan vào: dung môi (solvent).", en: "A beaker of water. The water is the substance the sugar dissolves into: the solvent." },
          show: cat(beaker(14, 6, 8, 12, 8), [{ note: { at: [18, 4.6], text: "water:" } }, { note: { at: [18, 2.8], text: "the solvent" } }]) },
        { say: { vi: "Thả viên đường vào nước: đường bắt đầu tan và dường như biến mất dần.", en: "Put the sugar cube into the water: the sugar starts to dissolve and seems gradually to disappear." },
          show: cat([{ arrow: { from: [23, 12], to: [26.5, 12], color: "a" } }], beaker(28, 6, 8, 12, 8),
            [{ rect: { from: [31.2, 6.1], to: [33, 7.9], fill: "#ffffff", solid: true, color: "a" } }, spot(30, 8.8, "#ffffff", 0.25), spot(34.2, 9.6, "#ffffff", 0.25), spot(32.6, 10.4, "#ffffff", 0.22),
              { note: { at: [32, 4.6], text: "the sugar starts" } }, { note: { at: [32, 2.8], text: "to dissolve" } }]) },
        { say: { vi: "Khi đường tan hết, hỗn hợp đường và nước là một dung dịch (solution) không màu.", en: "When all the sugar has dissolved, the sugar and water mixture is a colourless solution." },
          show: cat([{ arrow: { from: [37, 12], to: [40.5, 12], color: "a" } }], beaker(42, 6, 8, 12, 8, "#e3f1fb"),
            [{ note: { at: [46, 4.6], text: "all dissolved:" } }, { note: { at: [46, 2.8], text: "a colourless solution" } }]) },
        { say: { vi: "Dung dịch là một hỗn hợp. Đường không mất đi: nó vẫn ở trong nước.", en: "A solution is a mixture. The sugar has not gone: it is still in the water." },
          show: [{ note: { at: [26, 21.5], text: "solute + solvent → solution (a mixture)", big: true } }] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.1", at: 3, page: 41,
      title: { vi: "Các hạt đường khi viên đường hòa tan", en: "What happens to the sugar particles when the cube dissolves" },
      graph: { x: [0, 52], y: [0, 22], plain: true, equal: true, h: 232 },
      steps: [
        { say: { vi: "Tinh thể đường (màu cam) nằm dưới đáy, giữa các hạt nước (màu xanh). Ta thấy được nó vì nó gồm nhiều nhóm hạt dao động xếp khít nhau.", en: "The sugar crystal (orange) sits at the bottom among the water particles (blue). You can see it because it is many groups of vibrating particles packed tightly together." },
          show: cat([{ rect: { from: [1, 6], to: [16, 21], fill: "#ffffff", solid: true, color: "a" } }], particles(1, 6, 7, 7, 2.14, 0.92, ["0,2", "0,3", "0,4", "1,2", "1,3", "1,4"]),
            [{ note: { at: [8.5, 4.2], text: "a sugar crystal:" } }, { note: { at: [8.5, 2.4], text: "tightly packed" } }]) },
        { say: { vi: "Các hạt nước dao động, trượt qua nhau và va vào các hạt đường. Chuyển động đó tách dần các hạt đường ra, trộn chúng vào giữa các hạt nước.", en: "The water particles vibrate, slide past one another and bump into the sugar particles. This movement separates the sugar particles and mixes them in among the water particles." },
          show: cat([{ arrow: { from: [16.4, 13.5], to: [18.1, 13.5], color: "a" } }, { rect: { from: [18.5, 6], to: [33.5, 21], fill: "#ffffff", solid: true, color: "a" } }],
            particles(18.5, 6, 7, 7, 2.14, 0.92, ["0,2", "0,3", "0,4", "1,3", "4,1", "5,5"]),
            [{ note: { at: [26, 4.2], text: "water particles" } }, { note: { at: [26, 2.4], text: "bump into the crystal" } }]) },
        { say: { vi: "Cuối cùng mọi hạt đường đều bị tách rời. Chúng không còn thành nhóm và quá nhỏ để nhìn thấy.", en: "In the end the water particles separate all the sugar particles. They are no longer in groups and are too small to be seen." },
          show: cat([{ arrow: { from: [33.9, 13.5], to: [35.6, 13.5], color: "a" } }, { rect: { from: [36, 6], to: [51, 21], fill: "#ffffff", solid: true, color: "a" } }],
            particles(36, 6, 7, 7, 2.14, 0.92, ["6,1", "5,4", "4,2", "3,5", "2,0", "1,3"]),
            [{ note: { at: [43.5, 4.2], text: "spread out:" } }, { note: { at: [43.5, 2.4], text: "too small to see" } }]) },
        { say: { vi: "Đếm thử: ô nào cũng có đúng 6 hạt đường. Đường không biến mất, các hạt chỉ phân tán ra.", en: "Count them: every box has the same 6 sugar particles. The sugar has not disappeared – its particles have only spread out." },
          show: [{ note: { at: [26, 0.6], text: "6 sugar particles in every box", color: "b" } }] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.1", at: 6, page: 42,
      title: { vi: "Hòa tan hay nóng chảy?", en: "Dissolving or melting?" },
      grid: { rows: [["Examples of dissolving", "Examples of melting"], ["sugar (solute) in black tea (solvent)", "butter in a frying pan"], ["instant coffee (solute) in hot water (solvent)", "ice cream on a warm day"], ["nail polish (solute) in nail polish remover (solvent)", "candle wax as the candle burns"]], head: 1,
        hide: [[1, 0], [2, 0], [3, 0], [1, 1], [2, 1], [3, 1]] },
      steps: [
        { say: { vi: "Hòa tan và nóng chảy rất dễ nhầm với nhau. Bảng của sách đặt hai loại cạnh nhau.", en: "It is easy to confuse melting with dissolving. The book's table puts them side by side." }, show: [] },
        { say: { vi: "Hòa tan: luôn có hai chất – một chất tan và một dung môi.", en: "Dissolving: there are always two substances – a solute and a solvent." }, show: [{ reveal: [[1, 0], [2, 0], [3, 0]] }, { hl: [[1, 0], [2, 0], [3, 0]] }] },
        { say: { vi: "Nóng chảy: chỉ có một chất, chất rắn được làm nóng thành chất lỏng.", en: "Melting: only one substance, a solid warmed until it becomes a liquid." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1]] }, { hl: [[1, 1], [2, 1], [3, 1]] }] },
        { say: { vi: "Hãy nhớ: hòa tan cần hai chất, chất tan và dung môi.", en: "Remember: dissolving needs two substances, a solute and a solvent." }, show: [{ hl: [[0, 0]] }] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.1", at: 7, page: 43,
      title: { vi: "Tư duy như nhà khoa học: Hòa tan và khối lượng", en: "Think like a scientist: Dissolving and mass" },
      graph: PLAIN,
      steps: [
        { say: { vi: "1. Đặt giấy lọc lên cân điện tử (top pan balance). Đo và ghi khối lượng của nó.", en: "1. Place the filter paper on the top pan balance. Measure and record its mass." },
          show: [{ rect: { from: [2, 2], to: [22, 7], fill: "#dee2e6", solid: true, color: "a" } }, { rect: { from: [4.5, 3.5], to: [12.5, 5.5], fill: "#d4ecd2", solid: true, color: "a" } }, { note: { at: [8.5, 4.1], text: "? g" } },
            { rect: { from: [11, 7], to: [13, 8.5], fill: "#adb5bd", solid: true, color: "a" } }, { poly: { pts: [[5, 8.5], [19, 8.5], [18, 9.2], [6, 9.2]], fill: "#ced4da", solid: true, color: "a" } },
            { poly: { pts: [[7, 9.2], [17, 9.2], [16, 9.7], [8, 9.7]], fill: "#ffffff", solid: true, color: "a" } }, { note: { at: [12, 0.7], text: "top pan balance" } }] },
        { say: { vi: "2. Cho khoảng 20–25 g muối lên giấy. Muối là chất tan. Đo và ghi khối lượng muối. 3. Lấy giấy và muối ra khỏi cân.", en: "2. Add about 20–25 g of salt. This is the solute. Measure and record the mass of the salt. 3. Take the paper and salt off the balance." },
          show: [{ poly: { pts: [[9, 9.7], [15, 9.7], [12, 11.8]], fill: "#f8f9fa", solid: true, color: "#868e96" } }, { note: { at: [9, 15.4], text: "salt (the solute)" } }, { note: { at: [9, 13.6], text: "about 20–25 g" } }] },
        { say: { vi: "4. Đặt cốc chứa ít nhất 100 cm³ nước lên cân. Đo và ghi khối lượng nước và cốc. Nước là dung môi.", en: "4. Place a beaker with at least 100 cm³ of water on the balance. Measure and record the mass of the water and beaker together. The water is the solvent." },
          show: cat([{ rect: { from: [28, 2], to: [48, 7], fill: "#dee2e6", solid: true, color: "a" } }, { rect: { from: [30.5, 3.5], to: [38.5, 5.5], fill: "#d4ecd2", solid: true, color: "a" } }, { note: { at: [34.5, 4.1], text: "? g" } },
            { rect: { from: [37, 7], to: [39, 8.5], fill: "#adb5bd", solid: true, color: "a" } }, { poly: { pts: [[31, 8.5], [45, 8.5], [44, 9.2], [32, 9.2]], fill: "#ced4da", solid: true, color: "a" } }],
            beaker(32.5, 9.2, 11, 11, 7), [{ note: { at: [38, 23.6], text: "water (the solvent)" } }, { note: { at: [38, 21.8], text: "at least 100 cm³" } }]) },
        { say: { vi: "5. Đổ muối vào nước, khuấy đến khi muối tan hết. Đo khối lượng cốc và dung dịch muối.", en: "5. Add the salt to the water and stir until all the salt has dissolved. Measure the mass of the beaker and salt solution." },
          show: [{ arrow: { from: [16.5, 12.5], to: [31, 18.5], bend: 20, color: "a" } }, { seg: { from: [36, 9.8], to: [41.5, 19.8], color: "#868e96", width: 3 } }, { note: { at: [23.5, 19.5], text: "add and stir" } }] },
        { say: { vi: "Sách hỏi: khối lượng muối, của nước và cốc, của dung dịch và cốc là bao nhiêu? Các số đó cho em biết gì về dung dịch muối? Em hãy tự so sánh.", en: "The book asks: what was the mass of the salt, of the water and beaker, and of the solution and beaker? What does this tell you about the salt solution? Compare them yourself." }, show: [] }
      ]
    },
    // ---- 2.2 Solutions and solubility ----
    {
      book: "s8", unit: 2, sec: "2.2", at: 0, page: 46,
      title: { vi: "Dung dịch đậm đặc và dung dịch loãng", en: "Concentrated and dilute solutions" },
      graph: { x: [0, 52], y: [0, 25], plain: true, equal: true, h: 262 },
      steps: [
        { say: { vi: "Một dung dịch đường. Hạt nhỏ màu xanh là nước, hạt lớn màu lục là đường.", en: "A solution of sugar. The small blue particles are water; the big green ones are sugar." },
          show: cat(particles(3, 5, 9, 8, 2.2, 0.9, []),
            [[5.5, 19.5], [10, 21], [15, 19], [6.5, 14], [12, 15], [18.5, 13.5], [8.5, 8.5], [15, 9]].map(function (p) { return { circle: { at: p, r: 1.55, fill: "#3f9b4b", solid: true, color: "#1e5a27" } }; }),
            [{ curve: { pts: [[3, 24], [3, 4.6], [23, 4.6], [23, 24]], color: "a" } }]) },
        { say: { vi: "Dung dịch này có rất nhiều hạt đường: đó là dung dịch đậm đặc (concentrated).", en: "This solution has a lot of sugar particles: it is a concentrated solution." },
          show: [{ note: { at: [13, 2.8], text: "concentrated:" } }, { note: { at: [13, 1], text: "a lot of sugar particles" } }] },
        { say: { vi: "Dung dịch thứ hai có ít hạt đường hơn: đó là dung dịch loãng (dilute).", en: "The second solution has fewer sugar particles: it is a dilute solution." },
          show: cat(particles(29, 5, 9, 8, 2.2, 0.9, []),
            [[38, 17], [33, 10]].map(function (p) { return { circle: { at: p, r: 1.55, fill: "#3f9b4b", solid: true, color: "#1e5a27" } }; }),
            [{ curve: { pts: [[29, 24], [29, 4.6], [49, 4.6], [49, 24]], color: "a" } }, { note: { at: [39, 2.8], text: "dilute:" } }, { note: { at: [39, 1], text: "fewer sugar particles" } }]) }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.2", at: 2, page: 47,
      title: { vi: "Pha các dung dịch phẩm màu A–E", en: "Making food dye solutions A–E" },
      grid: { rows: [["Solution", "Concentrated food dye in cm³", "Water in cm³", "Total volume in cm³"], ["A", 10, 0, 10], ["B", 8, 2, 10], ["C", 6, 4, 10], ["D", 4, 6, 10], ["E", 2, 8, 10]], head: 1,
        hide: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3], [4, 1], [4, 2], [4, 3], [5, 1], [5, 2], [5, 3]] },
      graph: { x: [0, 52], y: [0, 14], plain: true, equal: true, h: 160 },
      steps: [
        { say: { vi: "Dung dịch A: đong cẩn thận 10 cm³ phẩm màu đậm đặc, không thêm nước. Gần tới vạch thì dùng ống nhỏ giọt thêm hoặc bớt từng giọt.", en: "Solution A: carefully measure 10 cm³ of the concentrated food dye, with no water. Near the mark, use the pipette to add or remove the last drops." },
          show: [{ reveal: [[1, 1], [1, 2], [1, 3]] }, { rect: { from: [4, 2], to: [8, 12], fill: DYE, solid: true, color: "a" } }, { note: { at: [6, 13.2], text: "A" } }] },
        { say: { vi: "Dung dịch B: đong 8 cm³ phẩm màu rồi thêm 2 cm³ nước.", en: "Solution B: measure 8 cm³ of the dye, then add 2 cm³ of water." },
          show: [{ reveal: [[2, 1], [2, 2], [2, 3]] }, { rect: { from: [14, 2], to: [18, 10], fill: DYE, solid: true, color: "a" } }, { rect: { from: [14, 10], to: [18, 12], fill: WATER, solid: true, color: "a" } }, { note: { at: [16, 13.2], text: "B" } }, { calc: "B:  8 cm³ + 2 cm³ = 10 cm³" }] },
        { say: { vi: "Pha C, D và E theo bảng: mỗi lần bớt 2 cm³ phẩm màu và thêm 2 cm³ nước.", en: "Make C, D and E from the table: each time 2 cm³ less dye and 2 cm³ more water." },
          show: [{ reveal: [[3, 1], [3, 2], [3, 3], [4, 1], [4, 2], [4, 3], [5, 1], [5, 2], [5, 3]] },
            { rect: { from: [24, 2], to: [28, 8], fill: DYE, solid: true, color: "a" } }, { rect: { from: [24, 8], to: [28, 12], fill: WATER, solid: true, color: "a" } }, { note: { at: [26, 13.2], text: "C" } },
            { rect: { from: [34, 2], to: [38, 6], fill: DYE, solid: true, color: "a" } }, { rect: { from: [34, 6], to: [38, 12], fill: WATER, solid: true, color: "a" } }, { note: { at: [36, 13.2], text: "D" } },
            { rect: { from: [44, 2], to: [48, 4], fill: DYE, solid: true, color: "a" } }, { rect: { from: [44, 4], to: [48, 12], fill: WATER, solid: true, color: "a" } }, { note: { at: [46, 13.2], text: "E" } }] },
        { say: { vi: "Tổng thể tích luôn là 10 cm³; chỉ lượng phẩm màu đậm đặc giảm dần. Xếp các ống theo thứ tự A–E và quan sát kĩ: em nhận thấy gì? Dung dịch nào loãng nhất?", en: "The total volume is always 10 cm³; only the amount of concentrated dye goes down. Put the tubes in order A–E and look carefully: what do you notice? Which is the least concentrated?" },
          show: [{ hl: [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3]] }, { note: { at: [26, 0.7], text: "dye (red) + water (blue) = 10 cm³ in every tube" } }] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.2", at: 7, page: 49,
      title: { vi: "So sánh độ tan của các muối ở 20 °C", en: "Comparing the solubility of different salts at 20 °C" },
      grid: { rows: [["Solute", "Solubility in grams of solute per 100 g of the solvent at 20 °C"], ["sodium chloride", 36], ["copper sulfate", 32], ["calcium chloride", 74], ["potassium chlorate", 7], ["lead chloride", 1]], head: 1,
        hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
      steps: [
        { say: { vi: "Muốn so sánh độ tan, phải đo lượng chất tan hòa tan được trong cùng một lượng dung môi đã biết: ở đây là 100 g nước ở 20 °C.", en: "To compare solubility, measure how much of each solute dissolves in a known amount of the solvent: here 100 g of water at 20 °C." }, show: [{ hl: [[0, 1]] }] },
        { say: { vi: "Sodium chloride: 36 g. Copper sulfate: 32 g.", en: "Sodium chloride: 36 g. Copper sulfate: 32 g." }, show: [{ reveal: [[1, 1], [2, 1]] }] },
        { say: { vi: "Calcium chloride: 74 g. Potassium chlorate: 7 g. Lead chloride: chỉ 1 g.", en: "Calcium chloride: 74 g. Potassium chlorate: 7 g. Lead chloride: only 1 g." }, show: [{ reveal: [[3, 1], [4, 1], [5, 1]] }] },
        { say: { vi: "Đến lượt em: dùng bảng này để vẽ biểu đồ cột độ tan trong 100 g nước ở 20 °C (câu hỏi 5).", en: "Your turn: use this table to draw a bar chart of the solubility in 100 g of water at 20 °C (question 5)." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.2", at: 9, page: 50,
      title: { vi: "Ví dụ mẫu: đường hòa tan trong lượng nước khác 100 g", en: "Worked example: sugar in masses of water other than 100 g" },
      steps: [
        { say: { vi: "Đề bài: 204 g đường hòa tan trong 100 g nước ở 20 °C.", en: "Question: 204 g of sugar dissolves in 100 g of water at 20 °C." }, show: [{ calc: "100 g water at 20 °C  →  204 g sugar" }] },
        { say: { vi: "a) Bao nhiêu đường tan trong 200 g nước? 200 g gấp đôi 100 g, nên lượng đường tan cũng gấp đôi.", en: "a) How much sugar dissolves in 200 g of water? 200 g is twice 100 g, so twice as much sugar dissolves." }, show: [{ calc: "200 g = 2 × 100 g" }, { calc: "204 × 2 = 408 g" }] },
        { say: { vi: "b) Bao nhiêu đường tan trong 50 g nước? Trước hết tính cho 1 g nước: chia cho 100.", en: "b) How much sugar dissolves in 50 g of water? First work it out for 1 g of water: divide by 100." }, show: [{ calc: "In 1 g water:  204 ÷ 100 = 2.04 g" }] },
        { say: { vi: "Rồi nhân với 50.", en: "Then multiply by 50." }, show: [{ calc: "In 50 g water:  2.04 × 50 = 102 g" }] },
        { say: { vi: "Đến lượt em: 250 g nước ở 20 °C hòa tan được bao nhiêu đường? Nhớ rằng ở 80 °C, 100 g nước hòa tan được 362 g đường.", en: "Your turn: how much sugar dissolves in 250 g of water at 20 °C? Remember that at 80 °C, 100 g of water dissolves 362 g of sugar." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.2", at: 10, page: 51,
      title: { vi: "Độ tan của ba muối ở các nhiệt độ khác nhau", en: "The solubility of three salts at a range of temperatures" },
      grid: { rows: [["Temperature in °C", "Potassium nitrate in g", "Sodium nitrate in g", "Copper sulfate in g"],
        [0, 14, 73, 13], [10, 21, 81, 15], [20, 32, 88, 17], [30, 45, 96, 20], [40, 63, 105, 30], [50, 84, 114, 35], [60, 108, 124, 40], [70, 136, 134, 47], [80, 168, 148, 56]], head: 1,
        hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3]] },
      graph: { x: [0, 80], y: [0, 170], xStep: 10, yStep: 10, xMinor: 2, yMinor: 2, xName: "", yName: "", h: 460,
        xLabel: { vi: "Nhiệt độ (°C)", en: "Temperature in °C" }, yLabel: { vi: "Khối lượng muối tan trong 100 g nước (g)", en: "Mass of salt dissolved in 100 g water in g" } },
      steps: [
        { say: { vi: "Nhiệt độ ở trục ngang (0–80 °C). Khối lượng muối tan trong 100 g nước ở trục đứng (0–170 g).", en: "Temperature goes along the horizontal axis (0–80 °C). The mass of salt dissolved in 100 g of water goes up the vertical axis (0–170 g)." }, show: [] },
        { say: { vi: "Potassium nitrate: chấm 9 điểm từ bảng, rồi nối bằng một đường cong.", en: "Potassium nitrate: plot the 9 points from the table, then join them with a curve." },
          show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1]] }].concat(
            [14, 21, 32, 45, 63, 84, 108, 136, 168].map(function (m, i) { return { point: { at: [i * 10, m], color: "b" } }; }),
            [{ curve: { pts: [[0, 14], [10, 21], [20, 32], [30, 45], [40, 63], [50, 84], [60, 108], [70, 136], [80, 168]], color: "b" } }, { note: { at: [57, 88], text: "potassium nitrate", anchor: "start", color: "b" } }]) },
        { say: { vi: "Sodium nitrate: 73 g ở 0 °C, tới 148 g ở 80 °C.", en: "Sodium nitrate: 73 g at 0 °C, up to 148 g at 80 °C." },
          show: [{ reveal: [[1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [8, 2], [9, 2]] }].concat(
            [73, 81, 88, 96, 105, 114, 124, 134, 148].map(function (m, i) { return { point: { at: [i * 10, m], color: "e" } }; }),
            [{ curve: { pts: [[0, 73], [10, 81], [20, 88], [30, 96], [40, 105], [50, 114], [60, 124], [70, 134], [80, 148]], color: "e" } }, { note: { at: [36, 122], text: "sodium nitrate", color: "e" } }]) },
        { say: { vi: "Copper sulfate: 13 g ở 0 °C, tới 56 g ở 80 °C. Sách vẽ một đường cong trơn đi gần các điểm.", en: "Copper sulfate: 13 g at 0 °C, up to 56 g at 80 °C. The book draws a smooth curve close to the points." },
          show: [{ reveal: [[1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [9, 3]] }].concat(
            [13, 15, 17, 20, 30, 35, 40, 47, 56].map(function (m, i) { return { point: { at: [i * 10, m], color: "g" } }; }),
            [{ curve: { pts: [[0, 13], [10, 15], [20, 18.5], [30, 23], [40, 28.5], [50, 34], [60, 40], [70, 47], [80, 56]], color: "g" } }, { note: { at: [68, 64], text: "copper sulfate", color: "g" } }]) },
        { say: { vi: "Đến lượt em đọc đồ thị: xu hướng chung của cả ba muối là gì? Độ tan của potassium nitrate ở 45 °C? Muối nào tan nhiều nhất ở 10 °C, và ở 80 °C?", en: "Now read the graph yourself: what is the general trend for all three salts? What is the solubility of potassium nitrate at 45 °C? Which salt is the most soluble at 10 °C, and at 80 °C?" }, show: [] }
      ]
    },
    // ---- 2.3 Planning a solubility investigation ----
    {
      book: "s8", unit: 2, sec: "2.3", at: 3, page: 54,
      title: { vi: "Hòa tan muối trong nước: ba phần của thí nghiệm", en: "Dissolving salt in water: three parts of the investigation" },
      graph: PLAIN,
      steps: [
        { say: { vi: "Các bạn dùng ống đong để lấy cùng một thể tích nước, 50 cm³, cho mỗi lần thử.", en: "The students use a measuring cylinder to take the same volume of water, 50 cm³, for every test." },
          show: cat([{ rect: { from: [2, 6], to: [4.6, 21], fill: GLASS, solid: true, color: "a" } }, { rect: { from: [2, 6], to: [4.6, 14], fill: WATER, solid: true, color: WLINE } }, { arrow: { from: [5, 20], to: [10.5, 15], bend: -30, color: "g" } }],
            beaker(8, 6, 8, 8, 4), [{ note: { at: [8.5, 3.6], text: "the same volume" } }, { note: { at: [8.5, 1.8], text: "of water every time" } }]) },
        { say: { vi: "Nhiệt độ của nước được thay đổi: mỗi lần thử ở một nhiệt độ khác, đo bằng nhiệt kế.", en: "The temperature of the water is changed: each test is at a different temperature, read on a thermometer." },
          show: cat(beaker(19, 6, 6, 8, 4), thermo(22, 7, 9.5, 12), beaker(27.5, 6, 6, 8, 4), thermo(30.5, 7, 16.5, 12),
            [{ note: { at: [26.2, 3.6], text: "the water temperature" } }, { note: { at: [26.2, 1.8], text: "is changed" } }]) },
        { say: { vi: "Các bạn đếm số thìa (spatula) muối hòa tan được trong nước.", en: "The students count the number of spatulas of salt that dissolve in the water." },
          show: cat(beaker(39, 6, 8, 8, 4), thermo(44.5, 7, 12, 12),
            [{ seg: { from: [35.5, 21.5], to: [41.3, 18.2], color: "#868e96", width: 3 } }, { circle: { at: [42, 17.8], r: 0.9, fill: "#ced4da", solid: true, color: "#868e96" } },
              { circle: { at: [42, 18.4], r: 0.35, fill: "#ffffff", solid: true, color: "#868e96" } }, { circle: { at: [41.6, 16.2], r: 0.25, fill: "#ffffff", solid: true, color: "#868e96" } }, { circle: { at: [42.2, 15], r: 0.25, fill: "#ffffff", solid: true, color: "#868e96" } },
              { note: { at: [34.5, 22.8], text: "spatula", anchor: "start" } }, { note: { at: [43.5, 3.6], text: "count the spatulas" } }, { note: { at: [43.5, 1.8], text: "of salt that dissolve" } }]) },
        { say: { vi: "Biến nào là biến độc lập, biến nào là biến phụ thuộc, biến nào là biến kiểm soát? Em hãy tự trả lời (câu hỏi 3–5). Gợi ý: nghĩ thêm về cái thìa.", en: "Which is the independent variable, which is the dependent variable and which is a control variable? Answer it yourself (questions 3–5). Hint: think about the spatula too." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.3", at: 4, page: 54,
      title: { vi: "Biến nào đặt trên trục nào của đồ thị?", en: "Which variable goes on which axis of a graph?" },
      graph: PLAIN,
      steps: [
        { say: { vi: "Biến độc lập – biến em thay đổi – luôn nằm dọc theo trục ngang.", en: "The independent variable – the one you change – always goes along the horizontal axis." },
          show: [{ arrow: { from: [6, 5], to: [49, 5], color: "a" } }, { note: { at: [27.5, 2.8], text: "independent variable (the one you change)", color: "b" } }] },
        { say: { vi: "Biến phụ thuộc – biến em đo – luôn nằm theo trục đứng.", en: "The dependent variable – the one you measure – always goes up the vertical axis." },
          show: [{ arrow: { from: [6, 5], to: [6, 24.5], color: "a" } }, { note: { at: [7.5, 23.6], text: "dependent variable (the one you measure)", anchor: "start", color: "g" } }] },
        { say: { vi: "Mỗi lần đo cho một điểm: dóng ngang tới giá trị em thay đổi, rồi dóng lên tới giá trị em đo được.", en: "Each reading gives one point: go along to the value you changed, then up to the value you measured." },
          show: [{ circle: { at: [13, 8.5], r: 0.45, fill: "#495057", solid: true, color: "#495057" } }, { circle: { at: [20, 10.5], r: 0.45, fill: "#495057", solid: true, color: "#495057" } },
            { circle: { at: [27, 13], r: 0.45, fill: "#495057", solid: true, color: "#495057" } }, { circle: { at: [34, 16], r: 0.45, fill: "#495057", solid: true, color: "#495057" } }, { circle: { at: [41, 19.5], r: 0.45, fill: "#495057", solid: true, color: "#495057" } },
            { seg: { from: [27, 5], to: [27, 13], dash: true, color: "h" } }, { seg: { from: [6, 13], to: [27, 13], dash: true, color: "h" } }] },
        { say: { vi: "Đến lượt em: với thí nghiệm hòa tan muối của các bạn, trục đứng sẽ ghi nhãn gì (câu hỏi 6)?", en: "Your turn: for the students' salt investigation, what label would go on the vertical axis (question 6)?" }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.3", at: 7, page: 67,
      title: { vi: "Check your progress 2.3: copper sulfate hòa tan ở các nhiệt độ", en: "Check your progress 2.3: copper sulfate dissolved at different temperatures" },
      grid: { rows: [["Temperature of water in °C", 20, 30, 40, 50, 60, 70, 80], ["Mass of copper sulfate dissolved in g", 22, 24, 28, 32, 30, 46, 58]], head: 0, side: true },
      graph: { x: [0, 82], y: [20, 60], xStep: 10, yStep: 10, xMinor: 2, yMinor: 2, xName: "", yName: "", h: 380,
        xLabel: { vi: "Nhiệt độ của nước (°C)", en: "Temperature of water in °C" }, yLabel: { vi: "Khối lượng copper sulfate đã tan (g)", en: "Mass of copper sulfate dissolved in g" } },
      steps: [
        { say: { vi: "Các bạn thêm copper sulfate vào nước cho đến khi không tan thêm được nữa, và cân cẩn thận lượng đã thêm.", en: "The learners added copper sulfate until no more would dissolve, and carefully measured the mass they added." }, show: [] },
        { say: { vi: "Chấm ba kết quả đầu: (20, 22), (30, 24), (40, 28).", en: "Plot the first three results: (20, 22), (30, 24), (40, 28)." },
          show: [{ hl: [[1, 1], [1, 2], [1, 3]] }, { point: { at: [20, 22], color: "d" } }, { point: { at: [30, 24], color: "d" } }, { point: { at: [40, 28], color: "d" } }] },
        { say: { vi: "Chấm bốn kết quả còn lại: (50, 32), (60, 30), (70, 46), (80, 58).", en: "Plot the other four results: (50, 32), (60, 30), (70, 46), (80, 58)." },
          show: [{ hl: [[1, 4], [1, 5], [1, 6], [1, 7]] }, { point: { at: [50, 32], color: "d" } }, { point: { at: [60, 30], color: "d" } }, { point: { at: [70, 46], color: "d" } }, { point: { at: [80, 58], color: "d" } }] },
        { say: { vi: "Sách vẽ một đường cong trơn khớp nhất với các điểm.", en: "The book draws a smooth curve of best fit through the points." },
          show: [{ curve: { pts: [[20, 22], [30, 24.2], [40, 27.6], [50, 32], [60, 38], [70, 45.6], [80, 58]], color: "a" } }] },
        { say: { vi: "Đến lượt em: kết quả nào không theo quy luật? Các bạn rút ra kết luận gì? Khoảng giá trị (range) và bước nhảy (interval) của nhiệt độ là bao nhiêu?", en: "Your turn: which result does not fit the pattern? What conclusion can the learners draw? What range and what interval of temperatures did they use?" }, show: [] }
      ]
    },
    // ---- 2.4 Paper chromatography ----
    {
      book: "s8", unit: 2, sec: "2.4", at: 4, page: 59,
      title: { vi: "Tư duy như nhà khoa học: Tách các màu trong mực", en: "Think like a scientist: Separating the colours in ink" },
      graph: PLAIN,
      steps: [
        { say: { vi: "1. Lấy một dải giấy sắc ký. Kẻ một vạch bút chì cách một đầu khoảng 1 cm.", en: "1. Take a strip of chromatography paper. Draw a pencil line about 1 cm from the end." },
          show: [{ rect: { from: [2, 4], to: [5, 22], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [2, 6], to: [5, 6], color: "h", width: 1.5 } }, { note: { at: [6, 5.6], text: "pencil line, 1 cm up", anchor: "start" } }] },
        { say: { vi: "2. Chấm một chấm mực trên vạch, càng nhỏ càng tốt. 3. Để khô rồi chấm thêm một chút mực.", en: "2. Put a spot of ink on the pencil line, as small as possible. 3. Let it dry, then add a little more ink." },
          show: [{ circle: { at: [3.5, 6], r: 0.4, fill: "#212529", solid: true, color: "#212529" } }, { note: { at: [6, 8.4], text: "small spot of ink", anchor: "start" } }] },
        { say: { vi: "4. Rót nước vào cốc sâu khoảng 2 cm. 5. Treo dải giấy qua một đũa thủy tinh sao cho đầu giấy vừa chạm nước, chấm mực vẫn nằm trên mặt nước.", en: "4. Put about 2 cm depth of water in a beaker. 5. Hang the paper over a glass rod so the end just dips into the water, with the ink spot above the water level." },
          show: cat(beaker(22, 3, 12, 14, 2), [{ seg: { from: [20, 17.4], to: [36, 17.4], color: "#868e96", width: 4 } }, { rect: { from: [26.5, 3.4], to: [29.5, 17.4], fill: "#ffffff", solid: true, color: "a" } },
            { seg: { from: [26.5, 6], to: [29.5, 6], color: "h", width: 1.5 } }, { circle: { at: [28, 6], r: 0.4, fill: "#212529", solid: true, color: "#212529" } },
            { note: { at: [28, 19.3], text: "glass rod" } }, { note: { at: [28, 1.2], text: "about 2 cm of water" } }]) },
        { say: { vi: "6. Quan sát nước thấm dần lên dải giấy. Nước hòa tan các mực màu và mang chúng đi lên.", en: "6. Watch the water move up the strip. It dissolves the coloured inks and carries them up." },
          show: [{ rect: { from: [26.6, 6.4], to: [29.4, 13], fill: "#dbeaf7", solid: true, color: "#dbeaf7" } }, { arrow: { from: [31.3, 7.5], to: [31.3, 12.5], color: "g" } }, { note: { at: [35, 10], text: "the water climbs", anchor: "start", color: "g" } }] },
        { say: { vi: "7. Nhấc dải giấy ra TRƯỚC khi nước lên tới đỉnh – nhẹ tay vì giấy ướt dễ rách. 8. Để khô và dán vào vở: đó là sắc ký đồ (chromatogram) của em.", en: "7. Remove the strip BEFORE the water reaches the top – carefully, wet paper tears easily. 8. Let it dry and stick it in your book: this is your chromatogram." },
          show: [{ rect: { from: [47, 4], to: [50, 22], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [47, 6], to: [50, 6], color: "h", width: 1.5 } },
            spot(48.5, 8.5, "#7048e8", 0.55), spot(48.5, 11.5, "#1c7ed6", 0.7), spot(48.5, 14.5, "#e64980", 0.65), spot(48.5, 17.5, "#fab005", 0.65),
            { note: { at: [51.5, 1.6], text: "chromatogram", anchor: "end" } }] },
        { say: { vi: "Sách hỏi: vì sao kẻ vạch bằng bút chì? Vì sao chấm mực không được ngập nước? Vì sao phải lấy giấy ra trước khi nước lên tới đầu kia? Em hãy tự giải thích.", en: "The book asks: why use a pencil line? Why must the ink spot not go under the water? Why remove the strip before the water reaches the end? Explain them yourself." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.4", at: 6, page: 60,
      title: { vi: "Sắc ký đồ của ba phẩm màu thực phẩm", en: "A chromatogram of three food dyes" },
      graph: PLAIN,
      steps: [
        { say: { vi: "Ba phẩm màu – xanh lam, nâu và vàng – được chấm cạnh nhau trên vạch bút chì của cùng một tờ giấy.", en: "Three food dyes – blue, brown and yellow – are spotted side by side on the pencil line of one sheet." },
          show: [{ rect: { from: [6, 1], to: [46, 25], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [8, 5], to: [44, 5], color: "h", width: 1.2 } },
            { note: { at: [14, 2.6], text: "blue" } }, { note: { at: [26, 2.6], text: "brown" } }, { note: { at: [38, 2.6], text: "yellow" } }] },
        { say: { vi: "Phẩm màu xanh lam cho một vết màu xanh ở cao.", en: "The blue dye gives one blue spot, high up." }, show: [spot(14, 20, "#4c6ef5", 1.1)] },
        { say: { vi: "Phẩm màu nâu cho ba vết: xanh lam ở cao, vàng ở giữa và một vết đỏ cam ở thấp.", en: "The brown dye gives three spots: blue high up, yellow in the middle and a red-orange one low down." },
          show: [spot(26, 20, "#4c6ef5", 1.1), spot(26, 10.1, "#fcc419", 1), spot(26, 6.9, "#e8590c", 1)] },
        { say: { vi: "Phẩm màu vàng cho một vết vàng.", en: "The yellow dye gives one yellow spot." }, show: [spot(38, 10.7, "#fcc419", 1)] },
        { say: { vi: "Đến lượt em: phẩm màu nào là chất tinh khiết? Phẩm màu nào không? Chất màu nào tan nhiều nhất, chất nào tan ít nhất?", en: "Your turn: which food dyes are pure substances? Which is not? Which coloured substance is the most soluble, and which the least?" }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.4", at: 7, page: 61,
      title: { vi: "Thuốc nhuộm tóc Sunny Red và các phẩm màu được phép", en: "The hair dye Sunny Red and the permitted dyes" },
      graph: PLAIN,
      steps: [
        { say: { vi: "Sắc ký đồ của thuốc nhuộm tóc Sunny Red cho bốn chất riêng biệt: A, B, C và D.", en: "The chromatogram of the hair dye Sunny Red shows four separate substances: A, B, C and D." },
          show: [{ rect: { from: [5, 3], to: [12, 25], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [6, 5], to: [11, 5], color: "h", width: 1.2 } },
            spot(8.5, 8.7, "#e8590c"), spot(8.5, 11.5, "#fcc419"), spot(8.5, 16, "#f76707"), spot(8.5, 21.2, "#e03131", 0.85),
            { note: { at: [3.4, 8.3], text: "A" } }, { note: { at: [3.4, 11.1], text: "B" } }, { note: { at: [3.4, 15.6], text: "C" } }, { note: { at: [3.4, 20.8], text: "D" } },
            { note: { at: [8.5, 1.4], text: "Sunny Red" } }] },
        { say: { vi: "Sắc ký đồ thứ hai cho thấy tất cả các phẩm màu được phép, chạy cạnh nhau trên một tờ giấy.", en: "The second chromatogram shows all the permitted dyes, run side by side on one sheet." },
          show: [{ rect: { from: [17, 3], to: [50, 25], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [18, 5], to: [49, 5], color: "h", width: 1.2 } },
            spot(20.5, 11.2, "#fcc419"), spot(20.5, 9.2, "#e03131", 0.4), spot(20.5, 7.2, "#e03131", 0.4),
            spot(25.5, 20.8, "#e03131", 0.85), spot(25.5, 11.2, "#fcc419"),
            spot(30.5, 8.7, "#e8590c"), spot(30.5, 6, "#8d5524", 0.45),
            spot(35.5, 20.8, "#e03131", 0.85), spot(35.5, 11.4, "#fcc419"), spot(35.5, 8.7, "#e03131", 0.45),
            spot(40.5, 20.8, "#e03131", 0.85), spot(40.5, 8.4, "#e8590c", 0.5),
            spot(45.5, 11.1, "#fcc419"), spot(45.5, 8.7, "#e8590c"), spot(45.5, 6, "#e03131", 0.4),
            { note: { at: [33.5, 1.4], text: "permitted dyes" } }] },
        { say: { vi: "Đến lượt em so sánh độ cao các vết: có chất nào trong Sunny Red không được phép không? Vì sao nhà khoa học làm lại phép thử? Chất nào trong Sunny Red tan nhiều nhất?", en: "Your turn – compare the heights of the spots: are any substances in Sunny Red not permitted? Why does the scientist run the test again? Which substance in Sunny Red is the most soluble?" }, show: [] }
      ]
    },
    {
      book: "s8", unit: 2, sec: "2.4", at: 9, page: 62,
      title: { vi: "Tư duy như nhà khoa học: Màu xanh của lá có tinh khiết không?", en: "Think like a scientist: Is the green colour in plant leaves pure?" },
      graph: PLAIN,
      steps: [
        { say: { vi: "An toàn: dùng ethanol trong phòng thoáng khí, không có nguồn nhiệt ở gần. 1. Nghiền một nắm rau bina với vài giọt ethanol trong cối; để khoảng 10 phút cho sắc tố xanh hòa tan.", en: "Safety: use ethanol in a well-ventilated room with no heat sources close by. 1. Crush a handful of spinach with a few drops of ethanol in the mortar; leave it about 10 minutes for the green pigment to dissolve." },
          show: [{ poly: { pts: [[1, 9], [14, 9], [12.5, 4.5], [7.5, 3.4], [2.5, 4.5]], fill: "#f1f3f5", solid: true, color: "a" } }, { poly: { pts: [[2, 8.6], [13, 8.6], [12.3, 7.4], [2.7, 7.4]], fill: "#5c9e3a", solid: true, color: "#2b8a3e" } },
            { seg: { from: [9, 8], to: [13.5, 14], color: "#adb5bd", width: 7 } }, { note: { at: [14, 14.8], text: "pestle", anchor: "start" } }, { note: { at: [7.5, 1.6], text: "mortar" } }] },
        { say: { vi: "2. Kẻ một vạch bút chì và một dấu × cách đầu giấy sắc ký khoảng 1 cm.", en: "2. Draw a pencil line and a cross about 1 cm from the end of the chromatography paper." },
          show: [{ rect: { from: [18, 19], to: [31, 21], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [19.5, 19], to: [19.5, 21], color: "h", width: 1.5 } }, { note: { at: [19.5, 19.6], text: "×" } },
            { note: { at: [24.5, 17.2], text: "pencil line and × (1 cm)" } }] },
        { say: { vi: "3. Dùng ống nhỏ giọt nhỏ dịch xanh lên dấu ×. Để khô rồi mới nhỏ thêm.", en: "3. Use a pipette to load some green liquid onto the cross. Let the spot dry before adding more." },
          show: [{ seg: { from: [20, 21.8], to: [24, 24.6], color: "#adb5bd", width: 3 } }, { circle: { at: [24.6, 25], r: 0.8, fill: "#e03131", solid: true, color: "#a51d17" } }, spot(19.5, 20, "#2b8a3e", 0.5),
            { note: { at: [26.2, 23.2], text: "load, dry, load again", anchor: "start" } }] },
        { say: { vi: "4. Treo giấy qua đũa thủy tinh trong cốc ethanol, sao cho vạch bút chì ở ngay trên mặt ethanol.", en: "4. Hang the paper over a glass rod in a beaker of ethanol, so that the pencil line is just above the ethanol." },
          show: cat(beaker(36, 3, 12, 13, 2, "#e5dbff"), [{ seg: { from: [34, 16.4], to: [50, 16.4], color: "#868e96", width: 4 } }, { rect: { from: [40.5, 3.4], to: [43.5, 16.4], fill: "#ffffff", solid: true, color: "a" } },
            { seg: { from: [40.5, 6], to: [43.5, 6], color: "h", width: 1.5 } }, spot(42, 6, "#2b8a3e", 0.45), { note: { at: [42, 1.2], text: "ethanol" } }]) },
        { say: { vi: "5. Quan sát kĩ và lấy giấy ra trước khi ethanol lên tới đỉnh. Điểm xa nhất mà dung môi thấm tới gọi là tuyến dung môi (solvent front). Để sắc ký đồ khô rồi dán vào vở.", en: "5. Watch carefully and remove the paper before the ethanol reaches the top. The point the solvent reaches is the solvent front. Let the chromatogram dry and stick it in your book." },
          show: [{ rect: { from: [40.6, 6.5], to: [43.4, 12.5], fill: "#e5dbff", solid: true, color: "#e5dbff" } }, { seg: { from: [40.5, 12.5], to: [43.5, 12.5], dash: true, color: "d", width: 1.5 } },
            { arrow: { from: [35.2, 12.5], to: [40.2, 12.5], color: "d" } }, { note: { at: [34.8, 12], text: "solvent front", anchor: "end", color: "d" } }] },
        { say: { vi: "Đến lượt em: vì sao thí nghiệm này dùng ethanol mà không dùng nước? Sắc tố xanh trong cây có tinh khiết không, bằng chứng là gì? Hãy xem sắc ký đồ của em.", en: "Your turn: why was ethanol used and not water? Is the green pigment in plants pure, and what is your evidence? Look at your own chromatogram." }, show: [] }
      ]
    }
  );
})();
