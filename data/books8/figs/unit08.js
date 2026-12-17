// 📖 Book figures of Unit 8 "Chemical reactions" (Science Learner's Book 8, pages 263–292), redrawn and played step by step.
// Every label and number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  // ---- helpers: atoms and particles of the book's particle models ----
  var COL = { C: "#9aa0a6", O: "#e0533f", H: "#f4f4f4", Mg: "#4caf6a", K: "#9b6fc9", Cl: "#b9d340" };
  function atom(x, y, el, r, sym) {
    var a = [{ circle: { at: [x, y], r: r, fill: COL[el], solid: true, color: "#555" } }];
    if (sym) a.push({ note: { at: [x, y], text: el, color: "#222" } });
    return a;
  }
  // atoms in a row, touching, centred on (x, y)
  function mol(x, y, els, r, sym) {
    var d = 1.75 * r, x0 = x - d * (els.length - 1) / 2, a = [];
    els.forEach(function (e, i) { a = a.concat(atom(Math.round((x0 + i * d) * 1000) / 1000, y, e, r, sym)); });
    return a;
  }
  function note(x, y, text, o) { var v = { at: [x, y], text: text }; o = o || {}; Object.keys(o).forEach(function (k) { v[k] = o[k]; }); return { note: v }; }
  function lead(from, to) { return { seg: { from: from, to: to, color: "a", width: 1 } }; }   // a leader line
  function heat(from, to) { return { arrow: { from: from, to: to, color: "#d9483b" } }; }
  function cat() { return [].concat.apply([], arguments); }
  // an open test tube (U shape) from x0 to x1, top yt, bottom yb
  function tubePts(x0, x1, yt, yb) {
    var m = (x0 + x1) / 2, r = (x1 - x0) / 2, p = [[x0, yt], [x0, yb + r]];
    for (var k = 1; k < 8; k++) { var a = Math.PI + k * Math.PI / 8; p.push([Math.round((m + r * Math.cos(a)) * 1000) / 1000, Math.round((yb + r + r * Math.sin(a)) * 1000) / 1000]); }
    p.push([x1, yb + r]); p.push([x1, yt]);
    return p;
  }
  var WATER = "#9fd0f0", RUST = "#b0532b", IRON = "#6b7279";

  window.GAME_BOOKFIGS.push(
    // ---- 8.1 Exothermic reactions ----
    {
      book: "s8", unit: 8, sec: "8.1", at: 0, page: 263,
      title: { vi: "Khởi động: carbon + oxygen → carbon dioxide (mô hình hạt)", en: "Getting started: carbon + oxygen → carbon dioxide (particle model)" },
      graph: { x: [0, 10], y: [0, 3.4], plain: true, equal: true, h: 200 },
      steps: [
        { say: { vi: "Bên trái là một nguyên tử carbon – chất sẽ cháy.", en: "On the left is an atom of carbon – the substance that burns." },
          show: cat(atom(1.3, 2.2, "C", 0.36), [note(1.3, 1.2, "carbon")]) },
        { say: { vi: "Chất phản ứng thứ hai là oxygen: mỗi hạt oxygen gồm hai nguyên tử gắn với nhau.", en: "The other reactant is oxygen: each oxygen particle is two atoms joined together." },
          show: cat([note(2.6, 2.2, "+", { big: true })], mol(3.9, 2.2, ["O", "O"], 0.36), [note(2.6, 1.2, "+"), note(3.9, 1.2, "oxygen")]) },
        { say: { vi: "Khi carbon cháy, các nguyên tử kết hợp theo cách mới, tạo thành sản phẩm carbon dioxide.", en: "When carbon burns, the atoms join in a new way and make the product, carbon dioxide." },
          show: cat([{ arrow: { from: [5.0, 2.2], to: [6.3, 2.2], color: "a" } }], mol(8.1, 2.2, ["O", "C", "O"], 0.36), [note(5.65, 1.2, "→"), note(8.1, 1.2, "carbon dioxide")]) },
        { say: { vi: "Giờ đến lượt em: kể tên một chất phản ứng, một sản phẩm, và đếm các nguyên tử trong một hạt carbon dioxide.", en: "Your turn: name a reactant and a product, and count the atoms in one particle of carbon dioxide." },
          show: [note(5, 0.35, "carbon + oxygen → carbon dioxide", { color: "d" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 1, page: 264,
      title: { vi: "Tam giác lửa: sự cháy cần oxygen, nhiên liệu và nhiệt", en: "The fire triangle: burning needs oxygen, fuel and heat" },
      graph: { x: [0, 10], y: [0, 6.4], plain: true, equal: true, h: 340 },
      steps: [
        { say: { vi: "Cạnh đáy là nhiên liệu – như than củi, gỗ, than đá, khí thiên nhiên hay dầu – dự trữ năng lượng hóa học.", en: "The base is the fuel – such as charcoal, wood, coal, natural gas or oil – with its store of chemical energy." },
          show: [{ seg: { from: [1.5, 0.8], to: [8.5, 0.8], color: "#8a5a35", width: 12 } }, note(5, 0.25, "fuel", { big: true })] },
        { say: { vi: "Cạnh thứ hai là oxygen: khi cháy, nhiên liệu kết hợp với oxygen.", en: "The second side is oxygen: in burning, the fuel combines with oxygen." },
          show: [{ seg: { from: [1.5, 0.8], to: [5, 6.0], color: "#2f7fc1", width: 12 } }, note(2.6, 3.8, "oxygen", { big: true, anchor: "end" })] },
        { say: { vi: "Cạnh thứ ba là nhiệt (nhiệt năng).", en: "The third side is heat (thermal energy)." },
          show: [{ seg: { from: [5, 6.0], to: [8.5, 0.8], color: "#e07b35", width: 12 } }, note(7.4, 3.8, "heat", { big: true, anchor: "start" })] },
        { say: { vi: "Đủ cả ba thì nhiên liệu cháy: một phản ứng hóa học.", en: "With all three, the fuel burns: a chemical reaction takes place." },
          show: [{ poly: { pts: [[5, 4.4], [4.45, 3.5], [4.2, 2.6], [4.45, 1.95], [5, 1.7], [5.55, 1.95], [5.8, 2.6], [5.55, 3.5]], fill: "#f08a24", solid: true, color: "#c8641a" } },
                 { poly: { pts: [[5, 3.0], [4.7, 2.4], [4.75, 2.0], [5, 1.85], [5.25, 2.0], [5.3, 2.4]], fill: "#ffd34d", solid: true, color: "#e0a020" } }] },
        { say: { vi: "Năng lượng hóa học chuyển thành nhiệt năng, quang năng và năng lượng âm thanh rồi tiêu tán ra xung quanh.", en: "The chemical energy becomes thermal, light and sound energy, which dissipate into the surroundings." },
          show: [heat([5.9, 3.0], [6.7, 3.5]), heat([4.1, 3.0], [3.3, 3.5]), note(8.6, 4.9, "energy out", { color: "#d9483b" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 5, page: 265,
      title: { vi: "Hydrogen cháy: hydrogen + oxygen → nước", en: "Burning hydrogen: hydrogen + oxygen → water" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Hydrogen là nhiên liệu; mỗi hạt hydrogen gồm hai nguyên tử.", en: "Hydrogen is the fuel; each hydrogen particle is two atoms." },
          show: cat(mol(1.3, 2.8, ["H", "H"], 0.3), mol(1.3, 2.0, ["H", "H"], 0.3), [note(1.3, 1.0, "hydrogen")]) },
        { say: { vi: "Nó phản ứng với oxygen.", en: "It reacts with oxygen." },
          show: cat([note(2.55, 2.4, "+", { big: true }), note(2.55, 1.0, "+")], mol(3.7, 2.4, ["O", "O"], 0.34), [note(3.7, 1.0, "oxygen")]) },
        { say: { vi: "Các nguyên tử sắp xếp lại và kết hợp: sản phẩm là nước.", en: "The atoms rearrange and combine: the product is water." },
          show: cat([{ arrow: { from: [4.75, 2.4], to: [5.95, 2.4], color: "a" } }, note(5.35, 1.0, "→")], mol(7.9, 2.8, ["H", "O", "H"], 0.3), mol(7.9, 2.0, ["H", "O", "H"], 0.3), [note(7.9, 1.0, "water")]) },
        { say: { vi: "Khi đó năng lượng được giải phóng: năng lượng hóa học thành động năng, nhiệt năng, năng lượng âm thanh và quang năng. Phản ứng tỏa nhiệt.", en: "Energy is given out: chemical energy becomes kinetic, thermal, sound and light energy. It is an exothermic reaction." },
          show: [heat([9.0, 2.4], [9.8, 2.4]), heat([7.9, 3.2], [7.9, 3.55]), note(5, 0.3, "kinetic + thermal + sound + light energy", { color: "#d9483b" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 5, page: 265,
      title: { vi: "Tên lửa chai nhựa chạy bằng hydrogen", en: "Burning hydrogen can push a plastic bottle like a rocket" },
      graph: { x: [0, 10], y: [0, 4.6], plain: true, equal: true, h: 256 },
      steps: [
        { say: { vi: "Một chai nhựa lớn chứa hỗn hợp hydrogen và không khí, gắn vào thanh gỗ và treo trên sợi dây căng ngang phòng.", en: "A large plastic bottle holds a mixture of hydrogen and air. It is fixed to a wooden strip hanging from a string across the room." },
          show: [{ seg: { from: [0.3, 4.05], to: [9.7, 4.0], color: "a", width: 1 } }, note(6.6, 4.35, "string"),
                 { rect: { from: [3.2, 3.75], to: [8.4, 3.95], fill: "#c8964f", solid: true, color: "#8a6a3a" } },
                 { poly: { pts: [[3.4, 3.7], [8.3, 3.7], [8.5, 3.5], [8.5, 2.2], [8.3, 2.0], [3.4, 2.0], [3.0, 2.55], [2.5, 2.55], [2.5, 3.15], [3.0, 3.15]], fill: "#cfe6f5", color: "a" } },
                 note(5.9, 2.75, "mixture of hydrogen and air"), lead([5.9, 2.0], [5.9, 1.55]), note(5.9, 1.25, "plastic bottle")] },
        { say: { vi: "Nút chai có dây điện nối với máy tạo tia lửa.", en: "The stopper has wires going to a spark generator." },
          show: [{ rect: { from: [2.1, 2.55], to: [2.5, 3.15], fill: "#d98b5a", solid: true, color: "#8a4a2a" } },
                 { curve: { pts: [[2.1, 2.95], [1.6, 2.7], [1.15, 2.1], [0.7, 1.5]], color: "#d9483b" } },
                 { curve: { pts: [[2.1, 2.75], [1.7, 2.4], [1.35, 1.75], [1.0, 1.2]], color: "a" } },
                 note(2.3, 3.45, "stopper"), note(1.6, 0.75, "to spark generator"), note(2.9, 4.35, "bent paperclips")] },
        { say: { vi: "Tia lửa nóng cung cấp năng lượng để khơi mào phản ứng; hydrogen và oxygen phản ứng với nhau.", en: "The hot spark gives the energy to start the reaction; the hydrogen and oxygen react together." },
          show: [{ circle: { at: [2.75, 2.85], r: 0.13, fill: "#ffd34d", solid: true, color: "#e0a020" } }, note(3.6, 3.35, "spark", { color: "#d9483b" })] },
        { say: { vi: "Phản ứng tỏa rất nhiều năng lượng: nút bật ra và chai lao vút dọc sợi dây.", en: "The reaction gives out a lot of energy: the stopper is pushed out and the bottle shoots along the string." },
          show: [{ arrow: { from: [2.0, 3.0], to: [0.6, 3.6], color: "#d9483b" } }, { arrow: { from: [8.6, 2.85], to: [9.8, 2.85], color: "#d9483b" } }, note(9.2, 2.35, "shoots", { color: "#d9483b" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 6, page: 266,
      title: { vi: "Đốt magnesium: magnesium + oxygen → magnesium oxide", en: "Burning magnesium: magnesium + oxygen → magnesium oxide" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Hai nguyên tử magnesium và một hạt oxygen (hai nguyên tử O) là các chất phản ứng.", en: "Two magnesium atoms and one oxygen particle (two O atoms) are the reactants." },
          show: cat(atom(0.8, 2.35, "Mg", 0.36, 1), atom(1.65, 2.35, "Mg", 0.36, 1), [note(2.55, 2.35, "+", { big: true })], mol(3.55, 2.35, ["O", "O"], 0.36, 1),
                    [note(1.2, 1.0, "magnesium"), note(2.55, 1.0, "+"), note(3.55, 1.0, "oxygen")]) },
        { say: { vi: "Các nguyên tử magnesium và oxygen sắp xếp lại thành magnesium oxide; năng lượng tỏa ra dưới dạng nhiệt và ánh sáng.", en: "The magnesium and oxygen atoms rearrange into magnesium oxide; energy is given out as heat and light." },
          show: cat([{ arrow: { from: [4.5, 2.35], to: [5.7, 2.35], color: "a" } }, note(5.1, 1.0, "→")], mol(7.5, 2.8, ["Mg", "O"], 0.36, 1), mol(7.5, 1.95, ["Mg", "O"], 0.36, 1),
                    [note(7.5, 1.0, "magnesium oxide"), heat([8.4, 2.4], [9.4, 2.4]), note(9.2, 2.85, "heat and light", { color: "#d9483b" })]) },
        { say: { vi: "Chất cháy kết hợp với oxygen tạo ra một oxide. Mọi phản ứng của một chất với oxygen là phản ứng oxi hóa.", en: "A burning substance combines with oxygen and forms an oxide. Any reaction of a substance with oxygen is an oxidation reaction." },
          show: [note(5, 0.3, "substance + oxygen → oxide: an oxidation reaction", { color: "d" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 7, page: 266,
      title: { vi: "Với nước: potassium + nước → potassium hydroxide + hydrogen", en: "With water: potassium + water → potassium hydroxide + hydrogen" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Các chất phản ứng: potassium và nước. Hạt nước chứa nguyên tử hydrogen và oxygen.", en: "The reactants: potassium and water. Water particles contain atoms of hydrogen and oxygen." },
          show: cat(atom(0.55, 2.8, "K", 0.3, 1), atom(0.55, 2.0, "K", 0.3, 1), [note(1.25, 2.4, "+", { big: true })],
                    mol(2.4, 2.8, ["H", "O", "H"], 0.3, 1), mol(2.4, 2.0, ["H", "O", "H"], 0.3, 1), [note(0.65, 1.0, "potassium"), note(2.4, 1.0, "water")]) },
        { say: { vi: "Liên kết giữa nguyên tử oxygen và hydrogen trong nước bị phá vỡ.", en: "The bonds between the oxygen and hydrogen atoms in the water break." },
          show: [{ seg: { from: [2.66, 3.15], to: [2.66, 1.65], dash: true } }] },
        { say: { vi: "Các nguyên tử sắp xếp lại thành sản phẩm: potassium hydroxide và hydrogen.", en: "The atoms rearrange to form the products: potassium hydroxide and hydrogen." },
          show: cat([{ arrow: { from: [3.45, 2.4], to: [4.45, 2.4], color: "a" } }], mol(5.7, 2.8, ["K", "O", "H"], 0.3, 1), mol(5.7, 2.0, ["K", "O", "H"], 0.3, 1),
                    [note(7.15, 2.4, "+", { big: true })], mol(8.4, 2.4, ["H", "H"], 0.3, 1), [note(5.7, 1.0, "potassium hydroxide"), note(8.4, 1.0, "hydrogen")]) },
        { say: { vi: "Năng lượng hóa học dự trữ chuyển thành nhiệt năng và tiêu tán ra môi trường: phản ứng tỏa nhiệt.", en: "Stored chemical energy becomes thermal energy, which dissipates into the environment: an exothermic reaction." },
          show: [heat([5.7, 3.2], [5.7, 3.55]), heat([9.0, 2.4], [9.8, 2.4]), note(5, 0.3, "thermal energy given out", { color: "#d9483b" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 7, page: 266,
      title: { vi: "Với acid: magnesium + hydrochloric acid → magnesium chloride + hydrogen", en: "With acid: magnesium + hydrochloric acid → magnesium chloride + hydrogen" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Cho magnesium vào hydrochloric acid loãng.", en: "Magnesium is added to dilute hydrochloric acid." },
          show: cat(atom(0.65, 2.4, "Mg", 0.34, 1), [note(1.4, 2.4, "+", { big: true })], mol(2.55, 2.8, ["H", "Cl"], 0.32, 1), mol(2.55, 2.0, ["H", "Cl"], 0.32, 1),
                    [note(0.65, 1.0, "magnesium"), note(2.75, 0.55, "hydrochloric acid")]) },
        { say: { vi: "Các nguyên tử sắp xếp lại: magnesium chloride và hydrogen được tạo thành.", en: "The atoms rearrange: magnesium chloride and hydrogen are made." },
          show: cat([{ arrow: { from: [3.55, 2.4], to: [4.45, 2.4], color: "a" } }], mol(5.65, 2.4, ["Cl", "Mg", "Cl"], 0.32, 1), [note(7.0, 2.4, "+", { big: true })],
                    mol(8.3, 2.4, ["H", "H"], 0.3, 1), [note(5.65, 1.0, "magnesium chloride"), note(8.3, 1.0, "hydrogen")]) },
        { say: { vi: "Ống nghiệm nóng lên: đây cũng là phản ứng tỏa nhiệt.", en: "The test tube gets hot: this is an exothermic reaction too." },
          show: [heat([5.65, 2.85], [5.65, 3.5]), note(7.6, 3.3, "the tube gets hot", { color: "#d9483b" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.1", at: 8, page: 267,
      title: { vi: "Kết quả của Sofia và Marcus: nhiệt độ đầu và cuối", en: "Sofia's and Marcus's results: start and end temperatures" },
      grid: { rows: [["", "Start temperature in °C", "End temperature in °C"], ["Sofia", 18, 42], ["Marcus", 21, 45]], head: 1, side: true, hide: [[1, 1], [2, 1], [1, 2], [2, 2]] },
      steps: [
        { say: { vi: "Mỗi bạn đong 10 cm³ hydrochloric acid loãng vào ống nghiệm và đo nhiệt độ đầu.", en: "Each measured 10 cm³ of dilute hydrochloric acid into a test tube and took the start temperature." },
          show: [{ reveal: [[1, 1], [2, 1]] }] },
        { say: { vi: "Mỗi bạn cho một mẩu dải magnesium giống hệt nhau vào; khi phản ứng dừng thì đo nhiệt độ cuối.", en: "Each added an identical piece of magnesium ribbon; when the reaction stopped they measured the end temperature." },
          show: [{ reveal: [[1, 2], [2, 2]] }] },
        { say: { vi: "Nhiệt độ cuối của Marcus cao hơn. Phản ứng của bạn ấy có tỏa nhiều nhiệt hơn không? Hãy tự tính độ tăng nhiệt độ của mỗi bạn (câu 6).", en: "Marcus's end temperature is higher. Did his reaction give out more thermal energy? Work out each temperature rise yourself (question 6)." },
          show: [{ hl: [[1, 2], [2, 2]] }] }
      ]
    },

    // ---- 8.2 Endothermic reactions ----
    {
      book: "s8", unit: 8, sec: "8.2", at: 0, page: 269,
      title: { vi: "Khởi động: ba bia bắn cung A, B, C", en: "Getting started: three archery targets, A, B and C" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Ba cung thủ, mỗi người bắn ba mũi tên vào bia của mình.", en: "Three archers each shoot three arrows at a target." },
          show: [1.65, 5, 8.35].reduce(function (a, cx, i) {
            return a.concat([1.45, 1.16, 0.87, 0.58, 0.29].map(function (r, k) {
              return { circle: { at: [cx, 1.75], r: r, fill: ["#ffffff", "#4a4f55", "#3a8fd6", "#e04a3a", "#f3d23a"][k], solid: true, color: "#555" } };
            }), [note(cx - 1.35, 3.4, ["A", "B", "C"][i], { big: true })]);
          }, []) },
        { say: { vi: "Các mũi tên của cung thủ A.", en: "Archer A's arrows." },
          show: [[2.45, 2.8], [1.1, 1.95], [2.4, 0.85]].map(function (p) { return { circle: { at: p, r: 0.08, fill: "#111111", solid: true, color: "#ffffff" } }; }) },
        { say: { vi: "Các mũi tên của cung thủ B.", en: "Archer B's arrows." },
          show: [[5.1, 1.85], [4.9, 1.7], [5.08, 1.6]].map(function (p) { return { circle: { at: p, r: 0.08, fill: "#111111", solid: true, color: "#ffffff" } }; }) },
        { say: { vi: "Các mũi tên của cung thủ C. Chính xác = gần tâm; chụm = gần nhau. Em hãy tự quyết định cung thủ nào là thế nào.", en: "Archer C's arrows. Accurate = near the centre; precise = close together. Decide for yourself which archer is which." },
          show: [[7.3, 2.6], [7.43, 2.73], [7.23, 2.45]].map(function (p) { return { circle: { at: p, r: 0.08, fill: "#111111", solid: true, color: "#ffffff" } }; }) }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.2", at: 3, page: 270,
      title: { vi: "Sodium hydrogencarbonate + citric acid: nhiệt được lấy vào", en: "Sodium hydrogencarbonate + citric acid: thermal energy is taken in" },
      graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 276 },
      steps: [
        { say: { vi: "Ống nghiệm chứa citric acid khoảng một nửa, có nhiệt kế. Đo nhiệt độ đầu.", en: "A test tube about half full of citric acid, with a thermometer. Measure the start temperature." },
          show: [{ poly: { pts: tubePts(4.42, 5.58, 2.6, 0.62), fill: WATER, color: WATER } }, { poly: { pts: tubePts(4.4, 5.6, 4.4, 0.6), open: true, color: "a" } },
                 { seg: { from: [5.3, 4.8], to: [5.1, 0.95], color: "a", width: 3 } }, { circle: { at: [5.1, 0.9], r: 0.1, fill: "#d9483b", solid: true, color: "#d9483b" } },
                 note(5.55, 4.6, "thermometer", { anchor: "start" }), note(4.2, 1.8, "citric acid", { anchor: "end" })] },
        { say: { vi: "Thêm ba thìa sodium hydrogencarbonate và khuấy bằng đũa – không khuấy bằng nhiệt kế.", en: "Add three spatulas of sodium hydrogencarbonate and stir with a rod – not with the thermometer." },
          show: [{ seg: { from: [7.6, 4.5], to: [5.7, 3.25], color: "a", width: 2 } }, { circle: { at: [5.55, 3.15], r: 0.16, fill: "#ffffff", solid: true, color: "a" } },
                 note(6.4, 3.0, "sodium hydrogencarbonate", { anchor: "start" })] },
        { say: { vi: "Hỗn hợp sủi bọt khi phản ứng xảy ra.", en: "The mixture fizzes as the reaction happens." },
          show: [[4.7, 1.2], [4.9, 1.7], [4.75, 2.2], [5.35, 1.45], [5.4, 2.0]].map(function (p) { return { circle: { at: p, r: 0.06, fill: "#ffffff", solid: true, color: "a" } }; }) },
        { say: { vi: "Nhiệt năng được hấp thụ từ môi trường và dự trữ dưới dạng liên kết hóa học, nên ống nghiệm sờ thấy mát hơn.", en: "Thermal energy is absorbed from the surroundings and stored as chemical bonds, so the test tube feels cooler." },
          show: [heat([2.6, 1.3], [4.2, 1.3]), heat([7.4, 1.3], [5.8, 1.3]), note(1.8, 0.75, "heat taken in", { color: "#d9483b" }),
                 { calc: "sodium hydrogencarbonate + citric acid → sodium citrate + water + carbon dioxide" }] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.2", at: 6, page: 272,
      title: { vi: "Nước đá tan: một quá trình thu nhiệt", en: "Ice melting: an endothermic process" },
      graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 230 },
      steps: [
        { say: { vi: "Trong nước đá, các hạt xếp thành hàng và chỉ dao động quanh vị trí cố định; lực giữa chúng mạnh.", en: "In ice the particles are lined up in rows and only vibrate about fixed positions; the forces between them are strong." },
          show: (function () { var a = []; for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) a.push({ circle: { at: [1.3 + c * 0.38, 1.1 + r * 0.38], r: 0.17, fill: "#5b8fd9", solid: true, color: "#3a6fb8" } }); a.push(note(2.06, 0.45, "ice")); return a; })() },
        { say: { vi: "Các hạt hấp thụ nhiệt năng từ môi trường và dao động ngày càng mạnh. Nước đá bắt đầu tan.", en: "The particles absorb thermal energy from the surroundings and vibrate more and more. The ice begins to melt." },
          show: [heat([2.06, 3.8], [2.06, 3.2]), heat([0.3, 3.4], [1.0, 2.9]), heat([3.8, 3.4], [3.1, 2.9]), note(2.3, 3.75, "energy taken in", { anchor: "start", color: "#d9483b" })] },
        { say: { vi: "Khi đủ năng lượng, chúng thắng lực giữ chúng lại và trượt qua nhau: nước ở thể lỏng.", en: "With enough energy they overcome the forces holding them and slide past one another: the water is now liquid." },
          show: [{ arrow: { from: [4.4, 1.85], to: [5.6, 1.85], color: "a" } }].concat(
            [[6.1, 1.0], [6.45, 1.15], [6.8, 0.98], [7.15, 1.2], [7.5, 1.0], [7.85, 1.15], [8.2, 0.98], [8.55, 1.12], [8.9, 1.0], [6.3, 1.5], [6.7, 1.45], [7.05, 1.6], [7.4, 1.45], [7.8, 1.58], [8.15, 1.45], [8.5, 1.55], [8.85, 1.42], [9.25, 1.1], [9.2, 1.5]]
              .map(function (p) { return { circle: { at: p, r: 0.17, fill: "#5b8fd9", solid: true, color: "#3a6fb8" } }; }), [note(7.7, 0.45, "water")]) }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.2", at: 7, page: 272,
      title: { vi: "Quá trình tỏa nhiệt và quá trình thu nhiệt", en: "An exothermic process and an endothermic process" },
      graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 276 },
      steps: [
        { say: { vi: "Nước sôi trong cốc đang nguội dần.", en: "Boiling water in a beaker is cooling down." },
          show: [{ rect: { from: [1.25, 1.05], to: [2.95, 2.0], fill: WATER, solid: true, color: WATER } }, { poly: { pts: [[1.2, 3.1], [1.2, 1.0], [3.0, 1.0], [3.0, 3.1]], open: true, color: "a" } },
                 { seg: { from: [2.3, 3.3], to: [2.05, 1.2], color: "a", width: 3 } }, note(2.1, 3.7, "boiling water cooling")] },
        { say: { vi: "Nhiệt tỏa ra môi trường: đó là quá trình tỏa nhiệt.", en: "Heat is given out to the surroundings: an exothermic process." },
          show: [heat([1.0, 1.6], [0.2, 1.9]), heat([3.2, 1.6], [4.0, 1.9]), heat([1.0, 1.1], [0.2, 0.9]), heat([3.2, 1.1], [4.0, 0.9]), heat([1.7, 4.0], [1.4, 4.7]), heat([2.7, 4.0], [3.0, 4.7]),
                 note(2.1, 4.85, "heat given out", { color: "#d9483b" }), note(2.1, 0.4, "Exothermic process", { color: "d" })] },
        { say: { vi: "Nước đá trong cốc đang tan.", en: "Ice in a beaker is melting." },
          show: [{ rect: { from: [7.05, 1.05], to: [8.75, 2.1], fill: WATER, solid: true, color: WATER } }, { poly: { pts: [[7.0, 3.1], [7.0, 1.0], [8.8, 1.0], [8.8, 3.1]], open: true, color: "a" } },
                 { seg: { from: [8.1, 3.3], to: [7.85, 1.2], color: "a", width: 3 } },
                 { rect: { from: [7.2, 1.3], to: [7.5, 1.6], fill: "#ffffff", solid: true, color: "a" } }, { rect: { from: [8.2, 1.2], to: [8.5, 1.5], fill: "#ffffff", solid: true, color: "a" } },
                 { rect: { from: [7.4, 1.8], to: [7.7, 2.1], fill: "#ffffff", solid: true, color: "a" } }, note(7.9, 3.7, "ice melting")] },
        { say: { vi: "Nhiệt được lấy vào từ môi trường: đó là quá trình thu nhiệt.", en: "Heat is taken in from the surroundings: an endothermic process." },
          show: [heat([6.0, 1.9], [6.8, 1.6]), heat([9.8, 1.9], [9.0, 1.6]), heat([6.0, 0.9], [6.8, 1.1]), heat([9.8, 0.9], [9.0, 1.1]), heat([7.3, 4.7], [7.6, 4.0]), heat([8.6, 4.7], [8.3, 4.0]),
                 note(7.9, 4.85, "heat taken in", { color: "#d9483b" }), note(7.9, 0.4, "Endothermic process", { color: "d" })] }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.2", at: 9, page: 274,
      title: { vi: "Lon tự làm nóng dùng phản ứng tỏa nhiệt", en: "A self-heating can uses an exothermic reaction" },
      graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 330 },
      steps: [
        { say: { vi: "Một lon cà phê tự làm nóng: cà phê ở trong, có lớp cách nhiệt bao quanh.", en: "A can of self-heating coffee: the coffee inside, with insulation around it." },
          show: [{ rect: { from: [3.6, 0.4], to: [6.0, 5.6], fill: "#c9cdd2", solid: true, color: "a" } }, { rect: { from: [3.8, 0.6], to: [5.8, 5.4], fill: "#b8835a", solid: true, color: "a" } },
                 { rect: { from: [4.2, 5.6], to: [5.4, 5.8], fill: "#c9cdd2", solid: true, color: "a" } },
                 lead([5.3, 5.7], [6.8, 5.7]), note(6.9, 5.7, "Ring pull", { anchor: "start" }),
                 lead([3.9, 4.2], [2.6, 4.2]), note(2.5, 4.2, "Coffee", { anchor: "end" }),
                 lead([5.95, 4.6], [6.8, 4.6]), note(6.9, 4.6, "Insulation", { anchor: "start" })] },
        { say: { vi: "Ở đáy có một ngăn nhỏ chia hai phần bằng lá nhôm: một phần chứa calcium oxide, phần kia chứa nước.", en: "At the bottom is a small compartment in two parts, separated by foil: one holds calcium oxide, the other water." },
          show: [{ rect: { from: [3.8, 0.6], to: [5.8, 1.2], fill: "#bfe0f5", solid: true, color: "a" } },
                 { poly: { pts: [[4.3, 1.2], [4.4, 2.2], [4.8, 2.7], [5.2, 2.2], [5.3, 1.2]], fill: "#fbf3d0", solid: true, color: "a" } },
                 { poly: { pts: [[4.6, 0.6], [4.6, 0.85], [4.8, 0.98], [5.0, 0.85], [5.0, 0.6]], fill: "#333333", solid: true, color: "#333333" } },
                 lead([4.7, 1.9], [2.6, 2.3]), note(2.5, 2.45, "Calcium", { anchor: "end" }), note(2.5, 2.05, "oxide", { anchor: "end" }),
                 lead([3.9, 0.9], [2.6, 0.9]), note(2.5, 0.9, "Water", { anchor: "end" }),
                 lead([5.3, 1.2], [6.8, 1.7]), note(6.9, 1.85, "Foil", { anchor: "start" }), note(6.9, 1.45, "separator", { anchor: "start" }),
                 lead([4.9, 0.7], [6.8, 0.4]), note(6.9, 0.4, "Button", { anchor: "start" })] },
        { say: { vi: "Ấn nút làm rách lá nhôm; nước và calcium oxide trộn vào nhau và phản ứng.", en: "Pressing the button breaks the foil seal; the water and calcium oxide mix and react." },
          show: [{ arrow: { from: [4.8, 0.05], to: [4.8, 0.55], color: "#d9483b" } }, { calc: "calcium oxide + water → calcium hydroxide" }] },
        { say: { vi: "Phản ứng tỏa nhiệt; nhiệt năng truyền sang cà phê.", en: "The reaction gives off heat; the thermal energy is transferred to the coffee." },
          show: [heat([4.8, 2.8], [4.8, 3.8]), heat([4.4, 2.5], [4.05, 3.4]), heat([5.2, 2.5], [5.55, 3.4])] }
      ]
    },

    // ---- 8.3 Reactions of metals with oxygen ----
    {
      book: "s8", unit: 8, sec: "8.3", at: 8, page: 280,
      title: { vi: "Điều gì làm sắt bị gỉ? Bốn ống nghiệm và bảng kết quả", en: "What causes iron to rust? Four test tubes and the results table" },
      graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 276 },
      grid: { rows: [["Tube number", "Contains", "Result"], [1, "moist air", "nail is rusted"], [2, "water and air", "nail is very rusty"], [3, "dry air", "no rust"], [4, "boiled water covered with oil, no air", "small amount of rust"]],
              head: 1, side: false, hide: [[1, 2], [2, 2], [3, 2], [4, 2]] },
      steps: [
        { say: { vi: "Ống 1: chỉ có một đinh sắt mới, để hở với không khí.", en: "Tube 1: just a new iron nail, open to the air." },
          show: [{ poly: { pts: tubePts(1.0, 1.8, 4.4, 0.7), open: true, color: "a" } }, { seg: { from: [1.15, 3.4], to: [1.65, 3.4], color: IRON, width: 3 } }, { seg: { from: [1.4, 3.4], to: [1.35, 1.0], color: IRON, width: 2.5 } }, note(1.4, 0.3, "tube 1")] },
        { say: { vi: "Ống 2: có nước, đinh ngập một nửa, để hở – nên có cả không khí và nước.", en: "Tube 2: water, with the nail half in it, open to the air – so air and water." },
          show: [{ poly: { pts: tubePts(3.42, 4.18, 2.3, 0.72), fill: WATER, solid: true, color: WATER } }, { poly: { pts: tubePts(3.4, 4.2, 4.4, 0.7), open: true, color: "a" } },
                 { seg: { from: [3.55, 3.4], to: [4.05, 3.4], color: IRON, width: 3 } }, { seg: { from: [3.8, 3.4], to: [3.75, 1.0], color: IRON, width: 2.5 } }, note(3.8, 0.3, "tube 2")] },
        { say: { vi: "Ống 3: calcium chloride ở đáy hút nước nên không khí trong ống khô; ống được đậy nút.", en: "Tube 3: calcium chloride at the bottom absorbs water, so the air inside is dry; the tube is stoppered." },
          show: [[6.0, 0.95], [6.25, 0.92], [6.15, 1.18], [5.95, 1.2], [6.35, 1.15]].map(function (p) { return { circle: { at: p, r: 0.12, fill: "#ffffff", solid: true, color: "a" } }; }).concat([
                 { poly: { pts: tubePts(5.8, 6.6, 4.4, 0.7), open: true, color: "a" } }, { rect: { from: [5.7, 4.25], to: [6.7, 4.75], fill: "#e3a57a", solid: true, color: "a" } },
                 { seg: { from: [5.95, 3.3], to: [6.45, 3.3], color: IRON, width: 3 } }, { seg: { from: [6.2, 3.3], to: [6.15, 1.45], color: IRON, width: 2.5 } }, note(6.2, 0.3, "tube 3")]) },
        { say: { vi: "Ống 4: nước đã đun sôi (đuổi bớt khí hòa tan), phủ một lớp dầu để không khí không vào được; ống được đậy nút.", en: "Tube 4: water boiled to remove dissolved gas, with a layer of oil on top to stop air getting in; the tube is stoppered." },
          show: [{ poly: { pts: tubePts(8.22, 8.98, 3.5, 0.72), fill: WATER, solid: true, color: WATER } }, { rect: { from: [8.22, 3.5], to: [8.98, 3.75], fill: "#f3dc7a", solid: true, color: "#e0b840" } },
                 { poly: { pts: tubePts(8.2, 9.0, 4.4, 0.7), open: true, color: "a" } }, { rect: { from: [8.1, 4.25], to: [9.1, 4.75], fill: "#e3a57a", solid: true, color: "a" } },
                 { seg: { from: [8.35, 3.2], to: [8.85, 3.2], color: IRON, width: 3 } }, { seg: { from: [8.6, 3.2], to: [8.55, 1.0], color: IRON, width: 2.5 } }, note(8.6, 0.3, "tube 4")] },
        { say: { vi: "Sau vài tuần, quan sát các chiếc đinh và ghi kết quả.", en: "After a few weeks, look at the nails and record the results." },
          show: [{ seg: { from: [1.4, 3.4], to: [1.35, 1.0], color: RUST, width: 3 } }, { seg: { from: [3.8, 3.4], to: [3.75, 1.0], color: RUST, width: 4.5 } }, { seg: { from: [8.58, 2.2], to: [8.56, 1.6], color: RUST, width: 2.5 } },
                 { reveal: [[1, 2], [2, 2], [3, 2], [4, 2]] }] },
        { say: { vi: "Giờ dùng bảng để tự trả lời câu 4–8: sắt cần những điều kiện nào để gỉ?", en: "Now use the table to answer questions 4–8 yourself: which conditions does iron need to rust?" },
          show: [{ hl: [[1, 1], [2, 1], [3, 1], [4, 1]] }] }
      ]
    },

    // ---- 8.4 Reactions of metals with water ----
    {
      book: "s8", unit: 8, sec: "8.4", at: 5, page: 284,
      title: { vi: "Calcium với nước: thu khí bằng cách đẩy nước", en: "Calcium and water: collecting the gas by the displacement of water" },
      graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 330 },
      steps: [
        { say: { vi: "Một mẩu calcium nằm ở đáy cốc, ngập trong nước.", en: "A piece of calcium is at the bottom of a beaker, covered with water." },
          show: [{ rect: { from: [2.25, 0.45], to: [6.15, 3.2], fill: WATER, solid: true, color: WATER } }, { poly: { pts: [[2.0, 4.2], [2.2, 4.0], [2.2, 0.4], [6.2, 0.4], [6.2, 4.0]], open: true, color: "a" } },
                 { rect: { from: [4.05, 0.45], to: [4.35, 0.62], fill: "#c0c4c8", solid: true, color: "a" } },
                 lead([4.4, 0.55], [7.0, 0.8]), note(7.1, 0.8, "metal (calcium)", { anchor: "start" }), lead([5.8, 2.6], [7.0, 2.6]), note(7.1, 2.6, "water", { anchor: "start" })] },
        { say: { vi: "Một phễu lọc được úp ngược lên trên kim loại.", en: "A filter funnel is placed upside down over the metal." },
          show: [{ poly: { pts: [[3.2, 0.5], [4.05, 1.7], [4.05, 2.7]], open: true, color: "a" } }, { poly: { pts: [[5.2, 0.5], [4.35, 1.7], [4.35, 2.7]], open: true, color: "a" } }] },
        { say: { vi: "Một ống nghiệm chứa đầy nước được úp ngược lên cuống phễu.", en: "A test tube full of water is turned upside down over the funnel's stem." },
          show: [{ rect: { from: [3.97, 2.5], to: [4.43, 5.4], fill: WATER, solid: true, color: WATER } }, { poly: { pts: tubePts(3.95, 4.45, 5.6, 2.5).map(function (p) { return [p[0], Math.round((8.1 - p[1]) * 1000) / 1000]; }), open: true, color: "a" } }] },
        { say: { vi: "Bọt khí từ kim loại nổi lên, gom ở đỉnh ống và đẩy nước xuống: khí được thu bằng cách đẩy nước. Khí đó là khí gì? (câu 4)", en: "Bubbles of gas rise from the metal, collect at the top of the tube and push the water down: the gas is collected by displacement of water. Which gas is it? (question 4)" },
          show: [{ rect: { from: [3.99, 4.5], to: [4.41, 5.45], fill: "#ffffff", solid: true, color: "#ffffff" } }].concat(
            [[4.2, 0.9], [4.18, 1.4], [4.22, 2.0], [4.2, 2.8], [4.18, 3.5], [4.22, 4.1]].map(function (p) { return { circle: { at: p, r: 0.07, fill: "#ffffff", solid: true, color: "a" } }; }),
            [lead([4.25, 4.1], [7.0, 4.4]), note(7.1, 4.4, "bubbles of gas", { anchor: "start" })]) }
      ]
    },
    {
      book: "s8", unit: 8, sec: "8.4", at: 6, page: 285,
      title: { vi: "Nung magnesium trong hơi nước", en: "Heating magnesium in steam" },
      graph: { x: [0, 10], y: [0, 3.6], plain: true, equal: true, h: 210 },
      steps: [
        { say: { vi: "Một dải magnesium nằm giữa ống nghiệm nằm ngang; ở đáy ống là bông gốm đã thấm nước.", en: "A magnesium ribbon lies in the middle of a horizontal tube; at the closed end is ceramic wool soaked in water." },
          show: [{ rect: { from: [2.6, 1.6], to: [9.3, 2.2], fill: "#e6f2fa", solid: true, color: "a" } }, { rect: { from: [2.2, 1.55], to: [2.6, 2.25], fill: "#d98b5a", solid: true, color: "#8a4a2a" } },
                 { seg: { from: [0.9, 1.9], to: [2.2, 1.9], color: "a", width: 3 } },
                 { rect: { from: [5.3, 1.62], to: [5.9, 1.72], fill: "#9aa0a6", solid: true, color: "a" } }, { circle: { at: [8.8, 1.9], r: 0.24, fill: "#ffffff", solid: true, color: "a" } },
                 lead([5.6, 1.75], [5.6, 2.85]), note(5.6, 3.1, "magnesium ribbon"), lead([8.8, 2.1], [8.6, 2.85]), note(8.6, 3.1, "ceramic wool")] },
        { say: { vi: "Đun nóng magnesium; thỉnh thoảng hướng lửa vào bông gốm để nước bay hơi thành hơi nước nóng (steam).", en: "The magnesium is heated; from time to time the heat is turned to the ceramic wool, so its water becomes steam." },
          show: [{ arrow: { from: [5.6, 0.3], to: [5.6, 1.45], color: "#d9483b" } }, note(6.0, 0.55, "heat", { anchor: "start", color: "#d9483b" }),
                 { arrow: { from: [8.5, 1.9], to: [7.0, 1.9], color: "#2f7fc1" } }, note(7.6, 1.35, "steam", { color: "#2f7fc1" })] },
        { say: { vi: "Magnesium phản ứng với nước ở thể khí: tạo ra magnesium oxide và hydrogen; khí hydrogen thoát ra có thể đốt cháy.", en: "The magnesium reacts with water as a gas: magnesium oxide and hydrogen form, and the hydrogen given off can be burnt." },
          show: [{ rect: { from: [5.3, 1.62], to: [5.9, 1.72], fill: "#ffffff", solid: true, color: "a" } },
                 { poly: { pts: [[0.9, 1.9], [0.6, 2.15], [0.15, 1.9], [0.6, 1.65]], fill: "#ffd34d", solid: true, color: "#e0702f" } },
                 lead([0.5, 2.05], [1.0, 2.85]), note(1.4, 3.1, "hydrogen gas burning"),
                 { calc: "magnesium + water (g) → magnesium oxide + hydrogen" }] },
        { say: { vi: "(g) nghĩa là nước ở thể khí – ở đây là hơi nước nóng (steam), tạo ra khi đun sôi nước.", en: "(g) means water in the form of a gas – here steam, made by boiling water and very hot." },
          show: [{ calc: "(g) = gas: steam" }] }
      ]
    },

    // ---- 8.5 Reactions of metals with dilute acids ----
    {
      book: "s8", unit: 8, sec: "8.5", at: 2, page: 287,
      title: { vi: "Từ một phản ứng quen thuộc đến phương trình chung", en: "From a familiar reaction to the general equation" },
      graph: { x: [0, 10], y: [0, 3], plain: true, equal: true, h: 180 },
      steps: [
        { say: { vi: "Phản ứng quen thuộc: magnesium với hydrochloric acid loãng.", en: "A familiar reaction: magnesium with dilute hydrochloric acid." },
          show: [note(0.7, 2.3, "magnesium"), note(1.6, 2.3, "+"), note(2.95, 2.3, "hydrochloric acid")] },
        { say: { vi: "Sản phẩm: magnesium chloride và hydrogen.", en: "The products: magnesium chloride and hydrogen." },
          show: [note(4.45, 2.3, "→"), note(5.95, 2.3, "magnesium chloride"), note(7.55, 2.3, "+"), note(8.5, 2.3, "hydrogen")] },
        { say: { vi: "Magnesium là một kim loại; magnesium chloride là một ví dụ về muối.", en: "Magnesium is a metal; magnesium chloride is an example of a salt." },
          show: [{ arrow: { from: [0.7, 2.0], to: [0.7, 1.25], color: "d" } }, { arrow: { from: [2.95, 2.0], to: [2.95, 1.25], color: "d" } },
                 { arrow: { from: [5.95, 2.0], to: [5.95, 1.25], color: "d" } }, { arrow: { from: [8.5, 2.0], to: [8.5, 1.25], color: "d" } }] },
        { say: { vi: "Phương trình chung: kim loại + acid → muối + hydrogen.", en: "The general equation: metal + acid → salt + hydrogen." },
          show: [note(0.7, 0.8, "metal", { big: true, color: "d" }), note(1.6, 0.8, "+", { big: true, color: "d" }), note(2.95, 0.8, "acid", { big: true, color: "d" }), note(4.45, 0.8, "→", { big: true, color: "d" }),
                 note(5.95, 0.8, "salt", { big: true, color: "d" }), note(7.55, 0.8, "+", { big: true, color: "d" }), note(8.5, 0.8, "hydrogen", { big: true, color: "d" })] }
      ]
    }
  );
})();
