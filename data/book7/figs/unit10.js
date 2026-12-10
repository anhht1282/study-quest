// 📖 Book figures of Unit 10 "Percentages" (Learner's Book 7, pages 213–224), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 10.1 Fractions, decimals and percentages ----
  {
    book: "7", unit: 10, sec: "10.1", at: 0, page: 214,
    title: { vi: "Ví dụ mẫu 10.1a: bao nhiêu phần hình tròn màu hồng, màu xanh?", en: "Worked example 10.1a: how much of the circle is pink, and blue?" },
    graph: { x: [-1.3, 3.3], y: [-1.25, 1.25], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Hình tròn được chia thành 10 phần bằng nhau: một số phần màu hồng, còn lại màu xanh.", en: "The circle is divided into 10 equal parts: some are pink and the rest are blue." }, show: [
        { arc: { at: [0, 0], r: 1, units: true, from: -54, to: -18, fill: "#ec407a" } }, { arc: { at: [0, 0], r: 1, units: true, from: -18, to: 18, fill: "#ec407a" } }, { arc: { at: [0, 0], r: 1, units: true, from: 18, to: 54, fill: "#ec407a" } },
        { arc: { at: [0, 0], r: 1, units: true, from: 54, to: 90, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 90, to: 126, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 126, to: 162, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 162, to: 198, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 198, to: 234, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 234, to: 270, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 270, to: 306, fill: "#1e88e5" } }
      ] },
      { say: { vi: "a i) Có 3 phần trong 10 phần màu hồng. Phân số là 3/10 và số thập phân là 0.3.", en: "a i) 3 parts out of 10 are pink. The fraction is 3/10 and the decimal is 0.3." }, show: [{ arc: { at: [0, 0], r: 1.08, units: true, from: -54, to: 54, color: "#c2185b" } }, { note: { at: [1.4, 0.75], text: "pink:  3/10 = 0.3", anchor: "start", color: "#c2185b" } }, { calc: "3/10 = 0.3" }] },
      { say: { vi: "Đổi 3/10 về mẫu số 100 để đọc ra phần trăm: 30%.", en: "Write 3/10 with the denominator 100 to read off the percentage: 30%." }, show: [{ note: { at: [1.4, 0.45], text: "3/10 = 30/100 = 30%", anchor: "start", color: "#c2185b" } }, { calc: "3/10 = 30/100 = 30%" }] },
      { say: { vi: "a ii) Phần còn lại của hình tròn màu xanh: 7/10 hay 0.7 hay 70%.", en: "a ii) The rest of the circle is blue, so that is 7/10 or 0.7 or 70%." }, show: [{ note: { at: [1.4, -0.4], text: "blue:  7/10 = 0.7 = 70%", anchor: "start", color: "#1565c0" } }, { calc: "7/10 = 0.7 = 70%" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.1", at: 1, page: 214,
    title: { vi: "Viết 32%, 60% và 83% thành phân số tối giản", en: "Writing 32%, 60% and 83% as fractions in a simpler form" },
    graph: { x: [0, 30], y: [3.2, 9.6], plain: true, h: 215 },
    steps: [
      { say: { vi: "Phần trăm viết được thành phân số có mẫu 100, hoặc thành số thập phân.", en: "You can write a percentage as a fraction out of 100, or as a decimal." }, show: [{ note: { at: [5, 8.7], text: "32/100", big: true } }, { note: { at: [15, 8.7], text: "60/100", big: true } }, { note: { at: [25, 8.7], text: "83/100", big: true } }, { calc: "32% = 32/100 = 0.32" }, { calc: "60% = 60/100 = 0.6" }, { calc: "83% = 83/100 = 0.83" }] },
      { say: { vi: "Với 32/100: chia cả tử số và mẫu số cho 4 thì được 8/25. Hai phân số này tương đương.", en: "For 32/100 you can divide the numerator and the denominator by 4 to get 8/25. 32/100 is equivalent to 8/25." }, show: [{ arrow: { from: [3.3, 8.2], to: [3.9, 5.0], bend: -14 } }, { arrow: { from: [6.7, 8.2], to: [6.1, 5.0], bend: 14 } }, { note: { at: [1.9, 6.6], text: "÷4", color: "b" } }, { note: { at: [8.1, 6.6], text: "÷4", color: "b" } }, { note: { at: [5, 4.2], text: "8/25", big: true } }, { calc: "32/100 = 8/25" }] },
      { say: { vi: "Với 60/100: chia cả tử số và mẫu số cho 20 thì được 3/5.", en: "For 60/100 you can divide the numerator and the denominator by 20 to get 3/5." }, show: [{ arrow: { from: [13.3, 8.2], to: [13.9, 5.0], bend: -14 } }, { arrow: { from: [16.7, 8.2], to: [16.1, 5.0], bend: 14 } }, { note: { at: [11.7, 6.6], text: "÷20", color: "b" } }, { note: { at: [18.3, 6.6], text: "÷20", color: "b" } }, { note: { at: [15, 4.2], text: "3/5", big: true } }, { calc: "60/100 = 3/5" }] },
      { say: { vi: "83/100 không rút gọn được, vì ước chung duy nhất của 83 và 100 là 1.", en: "You cannot simplify 83/100, because the only common factor of 83 and 100 is 1." }, show: [{ note: { at: [25, 6.6], text: "common factor: only 1", color: "b" } }, { note: { at: [25, 4.2], text: "83/100", big: true } }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.1", at: 2, page: 216,
    title: { vi: "Bài tập 10.1, câu 6: hai hình tô màu", en: "Exercise 10.1, question 6: two coloured shapes" },
    graph: { x: [0, 13], y: [-0.7, 6.2], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Hình 1 (shape 1) gồm các ô vuông bằng nhau: có ô hồng, ô xanh và ô trắng.", en: "Shape 1 is made of equal squares: some are pink, some are blue and some are white." }, show: [
        { note: { at: [3, 4.55], text: "shape 1" } },
        { rect: { from: [0.5, 3], to: [1.5, 4], fill: "#64b5f6", solid: true } }, { rect: { from: [1.5, 3], to: [2.5, 4], fill: "#64b5f6", solid: true } }, { rect: { from: [2.5, 3], to: [3.5, 4], fill: "#f48fb1", solid: true } }, { rect: { from: [3.5, 3], to: [4.5, 4], fill: "#64b5f6", solid: true } }, { rect: { from: [4.5, 3], to: [5.5, 4], fill: "#64b5f6", solid: true } },
        { rect: { from: [0.5, 2], to: [1.5, 3] } }, { rect: { from: [1.5, 2], to: [2.5, 3], fill: "#f48fb1", solid: true } }, { rect: { from: [2.5, 2], to: [3.5, 3] } }, { rect: { from: [3.5, 2], to: [4.5, 3], fill: "#f48fb1", solid: true } }, { rect: { from: [4.5, 2], to: [5.5, 3] } }
      ] },
      { say: { vi: "Hình 2 (shape 2): bốn góc màu xanh, các ô còn lại ở viền màu hồng, bên trong màu trắng.", en: "Shape 2: the four corners are blue, the other squares round the edge are pink and the inside is white." }, show: [
        { note: { at: [10, 5.75], text: "shape 2" } },
        { rect: { from: [7.5, 4.3], to: [8.5, 5.3], fill: "#64b5f6", solid: true } }, { rect: { from: [8.5, 4.3], to: [9.5, 5.3], fill: "#f48fb1", solid: true } }, { rect: { from: [9.5, 4.3], to: [10.5, 5.3], fill: "#f48fb1", solid: true } }, { rect: { from: [10.5, 4.3], to: [11.5, 5.3], fill: "#f48fb1", solid: true } }, { rect: { from: [11.5, 4.3], to: [12.5, 5.3], fill: "#64b5f6", solid: true } },
        { rect: { from: [7.5, 3.3], to: [8.5, 4.3], fill: "#f48fb1", solid: true } }, { rect: { from: [8.5, 3.3], to: [9.5, 4.3] } }, { rect: { from: [9.5, 3.3], to: [10.5, 4.3] } }, { rect: { from: [10.5, 3.3], to: [11.5, 4.3] } }, { rect: { from: [11.5, 3.3], to: [12.5, 4.3], fill: "#f48fb1", solid: true } },
        { rect: { from: [7.5, 2.3], to: [8.5, 3.3], fill: "#f48fb1", solid: true } }, { rect: { from: [8.5, 2.3], to: [9.5, 3.3] } }, { rect: { from: [9.5, 2.3], to: [10.5, 3.3] } }, { rect: { from: [10.5, 2.3], to: [11.5, 3.3] } }, { rect: { from: [11.5, 2.3], to: [12.5, 3.3], fill: "#f48fb1", solid: true } },
        { rect: { from: [7.5, 1.3], to: [8.5, 2.3], fill: "#f48fb1", solid: true } }, { rect: { from: [8.5, 1.3], to: [9.5, 2.3] } }, { rect: { from: [9.5, 1.3], to: [10.5, 2.3] } }, { rect: { from: [10.5, 1.3], to: [11.5, 2.3] } }, { rect: { from: [11.5, 1.3], to: [12.5, 2.3], fill: "#f48fb1", solid: true } },
        { rect: { from: [7.5, 0.3], to: [8.5, 1.3], fill: "#64b5f6", solid: true } }, { rect: { from: [8.5, 0.3], to: [9.5, 1.3], fill: "#f48fb1", solid: true } }, { rect: { from: [9.5, 0.3], to: [10.5, 1.3], fill: "#f48fb1", solid: true } }, { rect: { from: [10.5, 0.3], to: [11.5, 1.3], fill: "#f48fb1", solid: true } }, { rect: { from: [11.5, 0.3], to: [12.5, 1.3], fill: "#64b5f6", solid: true } }
      ] },
      { say: { vi: "Sách cho biết diện tích của hình 1 là 45 cm² và của hình 2 là 75 cm².", en: "The book tells you that the area of shape 1 is 45 cm² and the area of shape 2 is 75 cm²." }, show: [{ note: { at: [3, 1.45], text: "area = 45 cm²" } }, { note: { at: [10, -0.25], text: "area = 75 cm²" } }] },
      { say: { vi: "Đến lượt em: với mỗi hình, phần màu hồng là phân số nào, bao nhiêu phần trăm, số thập phân nào? Còn phần màu xanh? Hãy đếm tổng số ô vuông của cả hình trước.", en: "Your turn: for each shape, what fraction, percentage and decimal is coloured pink? And blue? Count the squares in the whole shape first." }, show: [] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.1", at: 3, page: 215,
    title: { vi: "Ví dụ mẫu 10.1b: diện tích phần màu hồng", en: "Worked example 10.1b: the area of the pink region" },
    graph: { x: [-1.3, 3.3], y: [-1.25, 1.25], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Diện tích hình tròn là 60 cm². Phần màu hồng là 30% của 60 cm².", en: "The area of the circle is 60 cm². The area that is pink is 30% of 60 cm²." }, show: [
        { arc: { at: [0, 0], r: 1, units: true, from: -54, to: -18, fill: "#ec407a" } }, { arc: { at: [0, 0], r: 1, units: true, from: -18, to: 18, fill: "#ec407a" } }, { arc: { at: [0, 0], r: 1, units: true, from: 18, to: 54, fill: "#ec407a" } },
        { arc: { at: [0, 0], r: 1, units: true, from: 54, to: 90, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 90, to: 126, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 126, to: 162, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 162, to: 198, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 198, to: 234, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 234, to: 270, fill: "#1e88e5" } }, { arc: { at: [0, 0], r: 1, units: true, from: 270, to: 306, fill: "#1e88e5" } },
        { note: { at: [1.4, 0.85], text: "circle: 60 cm²", anchor: "start" } }, { note: { at: [1.4, 0.55], text: "pink: 30% of 60 cm²", anchor: "start", color: "#c2185b" } }
      ] },
      { say: { vi: "Dùng phân số: 30% = 3/10. Chia 60 cho 10 để biết mỗi phần là 6 cm².", en: "Using the fraction: 30% = 3/10. Divide 60 by 10: each part is 6 cm²." }, show: [{ note: { at: [0.52, 0.37], text: "6" } }, { note: { at: [0.64, 0], text: "6" } }, { note: { at: [0.52, -0.37], text: "6" } }, { calc: "3/10 × 60 = 60 ÷ 10 × 3" }] },
      { say: { vi: "Rồi nhân với 3, vì có 3 phần màu hồng.", en: "Then multiply by 3, because 3 parts are pink." }, show: [{ note: { at: [1.4, -0.3], text: "6 × 3 = 18 cm²", anchor: "start", color: "#c2185b" } }, { calc: "3/10 × 60 = 60 ÷ 10 × 3 = 6 × 3 = 18 cm²" }] },
      { say: { vi: "Dùng số thập phân: 30% = 0.3. Kết quả giống nhau.", en: "Using the decimal: 30% = 0.3. The answer is the same." }, show: [{ calc: "0.3 × 60 = 18 cm²" }] },
      { say: { vi: "Viết bằng đại số: r là diện tích phần hồng, c là diện tích hình tròn.", en: "Using algebra: r is the area of the pink region and c is the area of the circle." }, show: [{ calc: "r = 0.3c   or   r = 3/10 c" }] }
    ]
  },
  // ---- 10.2 Percentages large and small ----
  {
    book: "7", unit: 10, sec: "10.2", at: 0, page: 218,
    title: { vi: "50%, 5% và 0.5%", en: "50%, 5% and 0.5%" },
    graph: { x: [-2, 102], y: [0.2, 5], plain: true, h: 215 },
    steps: [
      { say: { vi: "50% là một nửa: 0.5 hay 50/100 = 1/2.", en: "50% is one half: 0.5, or 50/100 = 1/2." }, show: [{ rect: { from: [0, 3.3], to: [50, 4.1], fill: "#9575cd", solid: true } }, { rect: { from: [0, 3.3], to: [100, 4.1] } }, { note: { at: [25, 4.5], text: "50%" } }, { calc: "50% = 0.5" }, { calc: "50% = 50/100 = 1/2" }] },
      { say: { vi: "5% nhỏ hơn mười lần: 0.05 hay 5/100 = 1/20.", en: "5% is ten times smaller: 0.05, or 5/100 = 1/20." }, show: [{ rect: { from: [0, 1.6], to: [5, 2.4], fill: "#9575cd", solid: true } }, { rect: { from: [0, 1.6], to: [100, 2.4] } }, { note: { at: [2.5, 2.8], text: "5%" } }, { calc: "5% = 0.05" }, { calc: "5% = 5/100 = 1/20" }] },
      { say: { vi: "0.5% nhỏ đến mức không vẽ được trên sơ đồ. Vẫn chia cho 100: 0.5% = 0.005.", en: "0.5% is too small to show on a diagram. Still divide by 100: 0.5% = 0.005." }, show: [{ note: { at: [0, 0.75], text: "0.5%: too small to show on a diagram", anchor: "start", color: "b" } }, { calc: "0.5% = 0.005" }, { calc: "0.5% = 0.5/100" }] },
      { say: { vi: "Để viết 0.5/100 thành phân số tối giản: trước hết nhân tử số và mẫu số với 10 để hết số thập phân.", en: "To write 0.5/100 as a fraction in its simplest form: first multiply the numerator and denominator by 10 to remove the decimal." }, show: [{ calc: "0.5/100 = 5/1000" }] },
      { say: { vi: "Rồi chia tử số và mẫu số cho 5.", en: "Then divide the numerator and denominator by 5." }, show: [{ calc: "0.5% = 0.5/100 = 5/1000 = 1/200" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.2", at: 0, page: 219,
    title: { vi: "Giá nhà tăng 75%: phần trăm lớn hơn 100", en: "A house price increases by 75%: a percentage more than 100" },
    graph: { x: [-5, 7.5], y: [-0.4, 7.5], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Giá cũ của ngôi nhà là 100%. Vẽ thành 4 khối bằng nhau, mỗi khối là 25%.", en: "The old price of the house is 100%. Draw it as 4 equal blocks, 25% each." }, show: [{ rect: { from: [0, 0], to: [1, 1], fill: "#64b5f6", solid: true } }, { rect: { from: [0, 1], to: [1, 2], fill: "#64b5f6", solid: true } }, { rect: { from: [0, 2], to: [1, 3], fill: "#64b5f6", solid: true } }, { rect: { from: [0, 3], to: [1, 4], fill: "#64b5f6", solid: true } }, { seg: { from: [-0.3, 0], to: [-0.3, 4], color: "h" } }, { note: { at: [-0.6, 2.3], text: "old price", anchor: "end" } }, { note: { at: [-0.6, 1.7], text: "100%", anchor: "end" } }] },
      { say: { vi: "Sau 20 năm giá tăng 75%: thêm 3 khối nữa lên trên.", en: "Over 20 years the price increases by 75%: put 3 more blocks on top." }, show: [{ rect: { from: [2.6, 0], to: [3.6, 1], fill: "#64b5f6", solid: true } }, { rect: { from: [2.6, 1], to: [3.6, 2], fill: "#64b5f6", solid: true } }, { rect: { from: [2.6, 2], to: [3.6, 3], fill: "#64b5f6", solid: true } }, { rect: { from: [2.6, 3], to: [3.6, 4], fill: "#64b5f6", solid: true } }, { rect: { from: [2.6, 4], to: [3.6, 5], fill: "#f48fb1", solid: true } }, { rect: { from: [2.6, 5], to: [3.6, 6], fill: "#f48fb1", solid: true } }, { rect: { from: [2.6, 6], to: [3.6, 7], fill: "#f48fb1", solid: true } }, { seg: { from: [3.9, 4], to: [3.9, 7], color: "h" } }, { note: { at: [4.2, 5.5], text: "75%", anchor: "start" } }, { note: { at: [4.2, 2], text: "new price", anchor: "start" } }] },
      { say: { vi: "Giá mới bằng 175% giá cũ: nhiều hơn cả một lượng nguyên.", en: "The new price is 175% of the old price: more than the whole amount." }, show: [{ calc: "100% + 75% = 175%" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.2", at: 1, page: 218,
    title: { vi: "Ví dụ mẫu 10.2: viết 17.5% thành số thập phân và phân số", en: "Worked example 10.2: writing 17.5% as a decimal and as a fraction" },
    graph: { x: [0, 20], y: [1.3, 10.2], plain: true, h: 300 },
    steps: [
      { say: { vi: "a) Muốn có số thập phân, chia 17.5 cho 100.", en: "a) For the decimal, divide 17.5 by 100." }, show: [{ calc: "17.5% = 0.175" }] },
      { say: { vi: "b) Viết 17.5% thành phân số có mẫu 100.", en: "b) Write 17.5% as a fraction out of 100." }, show: [{ note: { at: [8.0, 9.4], text: "17.5% =", big: true, anchor: "end" } }, { note: { at: [10, 9.4], text: "17.5/100", big: true } }, { calc: "17.5% = 17.5/100" }] },
      { say: { vi: "Để có số nguyên, nhân tử số và mẫu số với 10.", en: "To get whole numbers, multiply the numerator and denominator by 10." }, show: [{ arrow: { from: [8.5, 9.0], to: [8.8, 7.5], bend: -10 } }, { arrow: { from: [11.5, 9.0], to: [11.2, 7.5], bend: 10 } }, { note: { at: [7.2, 8.2], text: "×10", color: "b" } }, { note: { at: [12.8, 8.2], text: "×10", color: "b" } }, { note: { at: [10, 7.0], text: "175/1000", big: true } }, { calc: "17.5/100 = 175/1000" }] },
      { say: { vi: "Bây giờ chia cho ước chung. Chia cho 5 được 35/200.", en: "Now divide by common factors. When you divide by 5, you get 35/200." }, show: [{ arrow: { from: [8.6, 6.6], to: [8.9, 5.1], bend: -10 } }, { arrow: { from: [11.4, 6.6], to: [11.1, 5.1], bend: 10 } }, { note: { at: [7.5, 5.8], text: "÷5", color: "b" } }, { note: { at: [12.5, 5.8], text: "÷5", color: "b" } }, { note: { at: [10, 4.6], text: "35/200", big: true } }, { calc: "175/1000 = 35/200" }] },
      { say: { vi: "Chia cho 5 lần nữa được 7/40. Đây là phân số tối giản.", en: "When you divide by 5 again, you get 7/40. This is in its simplest form." }, show: [{ arrow: { from: [8.8, 4.2], to: [9.1, 2.7], bend: -10 } }, { arrow: { from: [11.2, 4.2], to: [10.9, 2.7], bend: 10 } }, { note: { at: [7.7, 3.4], text: "÷5", color: "b" } }, { note: { at: [12.3, 3.4], text: "÷5", color: "b" } }, { note: { at: [10, 2.2], text: "7/40", big: true } }, { calc: "17.5% = 7/40" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.2", at: 2, page: 219,
    title: { vi: "Ví dụ mẫu 10.3: chiều cao bằng 140% của 70 cm", en: "Worked example 10.3: a height that is 140% of 70 cm" },
    graph: { x: [-6.6, 8.6], y: [-1, 7.5], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Hai năm trước em bé cao 70 cm: đó là 100%.", en: "Two years ago the child's height was 70 centimetres: that is 100%." }, show: [{ rect: { from: [0, 0], to: [1.6, 1] } }, { rect: { from: [0, 1], to: [1.6, 2] } }, { rect: { from: [0, 2], to: [1.6, 3] } }, { rect: { from: [0, 3], to: [1.6, 4] } }, { rect: { from: [0, 4], to: [1.6, 5] } }, { seg: { from: [-0.3, 0], to: [-0.3, 5], color: "h" } }, { note: { at: [-0.6, 2.8], text: "Two years ago", anchor: "end" } }, { note: { at: [-0.6, 2.2], text: "70 cm", anchor: "end" } }, { note: { at: [0.8, -0.55], text: "100%" } }] },
      { say: { vi: "Bây giờ chiều cao bằng 140% chiều cao lúc đó. Dùng số thập phân: 140% = 1.4.", en: "Now the height is 140% of that height. Using decimals: 140% = 1.4." }, show: [{ rect: { from: [3, 0], to: [4.6, 1] } }, { rect: { from: [3, 1], to: [4.6, 2] } }, { rect: { from: [3, 2], to: [4.6, 3] } }, { rect: { from: [3, 3], to: [4.6, 4] } }, { rect: { from: [3, 4], to: [4.6, 5] } }, { rect: { from: [3, 5], to: [4.6, 6] } }, { rect: { from: [3, 6], to: [4.6, 7] } }, { seg: { from: [1.6, 5], to: [3, 5], dash: true, color: "h" } }, { note: { at: [3.8, -0.55], text: "140%" } }, { calc: "140% = 1.4" }] },
      { say: { vi: "Chiều cao bây giờ là 1.4 × 70 cm = 98 cm.", en: "The height is 1.4 × 70 cm = 98 cm." }, show: [{ seg: { from: [4.9, 0], to: [4.9, 7], color: "h" } }, { note: { at: [5.2, 3.5], text: "98 cm now", anchor: "start" } }, { calc: "1.4 × 70 cm = 98 cm" }] },
      { say: { vi: "Dùng phân số: 140% = 140/100 = 7/5.", en: "Using fractions: 140% = 140/100 = 7/5." }, show: [{ calc: "140% = 140/100 = 7/5" }] },
      { say: { vi: "Chia 70 cho 5: mỗi khối là 14 cm. Chiều cao bây giờ là 7 khối như thế.", en: "Divide 70 by 5: each block is 14 cm. The height now is 7 of these blocks." }, show: [{ note: { at: [0.8, 0.5], text: "14 cm" } }, { note: { at: [0.8, 1.5], text: "14 cm" } }, { note: { at: [0.8, 2.5], text: "14 cm" } }, { note: { at: [0.8, 3.5], text: "14 cm" } }, { note: { at: [0.8, 4.5], text: "14 cm" } }, { calc: "7/5 × 70 = 70 ÷ 5 × 7 = 14 × 7 = 98 cm" }] },
      { say: { vi: "Viết bằng đại số: n là chiều cao bây giờ, t là chiều cao hai năm trước.", en: "Using algebra: n is the child's height now and t is the height 2 years ago." }, show: [{ calc: "n = 1.4t   or   n = 7/5 t" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.2", at: 3, page: 220,
    title: { vi: "Ví dụ mẫu 10.4: Arun có $20", en: "Worked example 10.4: Arun has $20" },
    graph: { x: [-0.5, 20.5], y: [0.3, 3.5], plain: true, h: 180 },
    steps: [
      { say: { vi: "Arun có $20. Bạn ấy cho Marcus $5 và cho Sofia $13.", en: "Arun has $20. He gives $5 to Marcus and $13 to Sofia." }, show: [{ rect: { from: [0, 1.5], to: [5, 2.5], fill: "c", label: "$5" } }, { rect: { from: [5, 1.5], to: [18, 2.5], fill: "d", label: "$13" } }, { rect: { from: [18, 1.5], to: [20, 2.5] } }, { note: { at: [2.5, 2.95], text: "Marcus" } }, { note: { at: [11.5, 2.95], text: "Sofia" } }] },
      { say: { vi: "a) Marcus nhận $5 trong $20. Viết thành phân số rồi đổi ra phần trăm.", en: "a) Marcus gets $5 out of $20. Write it as a fraction, then as a percentage." }, show: [{ note: { at: [2.5, 0.9], text: "25%", big: true, color: "c" } }, { calc: "Marcus:  5/20 = 1/4 = 25%" }] },
      { say: { vi: "Sofia nhận $13 trong $20. Đổi về mẫu số 100.", en: "Sofia gets $13 out of $20. Change it to a fraction out of 100." }, show: [{ note: { at: [11.5, 0.9], text: "65%", big: true, color: "d" } }, { calc: "Sofia:  13/20 = 65/100 = 65%" }] },
      { say: { vi: "b) Số tiền còn lại.", en: "b) The amount left." }, show: [{ rect: { from: [18, 1.5], to: [20, 2.5], fill: "b", label: "$2" } }, { note: { at: [19, 2.95], text: "left" } }, { calc: "$20 − $5 − $13 = $2" }] },
      { say: { vi: "Phần trăm còn lại là 10%. Tổng của ba phần trăm là 100%.", en: "The percentage left is 10%. The sum of the 3 percentages is 100%." }, show: [{ note: { at: [19, 0.9], text: "10%", big: true, color: "b" } }, { calc: "2/20 = 1/10 = 10%" }, { calc: "25% + 65% + 10% = 100%" }] }
    ]
  },
  {
    book: "7", unit: 10, sec: "10.2", at: 4, page: 220,
    title: { vi: "Bài tập 10.2, câu 3: bảng 100%, 50%, 5%, 0.5%", en: "Exercise 10.2, question 3: the table of 100%, 50%, 5% and 0.5%" },
    grid: { rows: [["100%", "$80", "$300", "", ""], ["50%", "", "", "$45", ""], ["5%", "", "", "", "$3.20"], ["0.5%", "", "", "", ""]], head: 0, side: true },
    steps: [
      { say: { vi: "Đây là bảng trong sách. Mỗi cột là một số tiền; mỗi hàng là một phần trăm của số tiền đó.", en: "This is the table in the book. Each column is one amount of money; each row is a percentage of that amount." }, show: [] },
      { say: { vi: "Mỗi cột chỉ cho sẵn một ô.", en: "Only one cell is given in each column." }, show: [{ hl: [[0, 1], [0, 2], [1, 3], [2, 4]] }] },
      { say: { vi: "Đến lượt em: trong mỗi cột, bắt đầu từ ô đã biết. Từ 100% làm thế nào để có 50%, 5% và 0.5%? Chép bảng vào vở và điền cho đủ.", en: "Your turn: in each column, start from the cell you know. How do you get from 100% to 50%, to 5% and to 0.5%? Copy and complete the table." }, show: [{ hl: [[0, 0], [1, 0], [2, 0], [3, 0]] }] }
    ]
  }
);
