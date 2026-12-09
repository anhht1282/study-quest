// 📖 Book figures of Unit 13 "Probability" (Learner's Book 8, pages 275–288), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 13.1 Calculating probabilities ----
  {
    book: "8", unit: 13, sec: "13.1", at: 0, page: 276,
    title: { vi: "Vòng quay: P(đỏ) = 0.2 và P(xanh dương) = 0.15", en: "A spinner: P(red) = 0.2 and P(blue) = 0.15" },
    // only red and blue are named in the book; the other sectors are drawn by eye
    graph: { x: [-1.5, 2.4], y: [-1.32, 1.32], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Đây là một vòng quay. Kim có thể dừng ở bất kỳ màu nào.", en: "This is a spinner. The pointer can stop on any of the colours." }, show: [{ arc: { at: [0, 0], r: 1, units: true, from: 18, to: 90, fill: "#e53935", label: "Red" } }, { arc: { at: [0, 0], r: 1, units: true, from: 90, to: 135, fill: "#ffffff" } }, { arc: { at: [0, 0], r: 1, units: true, from: 135, to: 198, fill: "#fbc02d" } }, { arc: { at: [0, 0], r: 1, units: true, from: 198, to: 324, fill: "#7cb342" } }, { arc: { at: [0, 0], r: 1, units: true, from: 324, to: 378, fill: "#1e88e5", label: "Blue" } }] },
      { say: { vi: "Xác suất kim chỉ vào đỏ là 0.2; vào xanh dương là 0.15.", en: "The probability that it points to red is 0.2. The probability that it points to blue is 0.15." }, show: [{ note: { at: [1.2, 0.85], text: "P(red) = 0.2", anchor: "start", color: "#c62828" } }, { note: { at: [1.2, -0.12], text: "P(blue) = 0.15", anchor: "start", color: "#1565c0" } }, { calc: "P(red) = 0.2" }, { calc: "P(blue) = 0.15" }] },
      { say: { vi: "Tổng xác suất của tất cả các màu bằng 1. Vậy xác suất KHÔNG chỉ vào đỏ là 1 − 0.2.", en: "The sum of the probabilities for all the colours is 1. So the probability that it does NOT point to red is 1 − 0.2." }, show: [{ arc: { at: [0, 0], r: 1.08, units: true, from: 90, to: 378, color: "#c62828" } }, { note: { at: [1.2, 0.6], text: "P(not red) = 0.8", anchor: "start", color: "#c62828" } }, { calc: "P(not red) = 1 − 0.2 = 0.8" }] },
      { say: { vi: "Tương tự, xác suất KHÔNG chỉ vào xanh dương là 1 − 0.15.", en: "In the same way, the probability that it does NOT point to blue is 1 − 0.15." }, show: [{ arc: { at: [0, 0], r: 1.17, units: true, from: 18, to: 324, color: "#1565c0" } }, { note: { at: [1.2, -0.37], text: "P(not blue) = 0.85", anchor: "start", color: "#1565c0" } }, { calc: "P(not blue) = 1 − 0.15 = 0.85" }] },
      { say: { vi: "“Ra xanh dương” và “không ra xanh dương” là hai biến cố đối: chắc chắn một trong hai xảy ra, và không thể cùng xảy ra.", en: "‘Blue’ and ‘not blue’ are complementary events: one of them must happen and they cannot both happen." }, show: [{ calc: "P(A′) = 1 − P(A)" }] }
    ]
  },
  {
    book: "8", unit: 13, sec: "13.1", at: 1, page: 277,
    title: { vi: "Ví dụ mẫu 13.1a: thời tiết ngày mai", en: "Worked example 13.1a: tomorrow's weather" },
    graph: { x: [-2, 102], y: [0, 4.6], plain: true, h: 225 },
    steps: [
      { say: { vi: "Xác suất ngày mai trời nắng là 40%.", en: "The probability that it will be sunny tomorrow is 40%." }, show: [{ note: { at: [20, 4.15], text: "sunny" } }, { rect: { from: [0, 2.9], to: [40, 3.7], fill: "#fbc02d", solid: true, label: "40%" } }, { rect: { from: [0, 2.9], to: [100, 3.7] } }, { calc: "P(sunny) = 40%" }] },
      { say: { vi: "a) “Không nắng” là biến cố đối của “nắng”: lấy 100% trừ đi.", en: "a) ‘Not sunny’ is the complementary event of ‘sunny’: subtract from 100%." }, show: [{ note: { at: [70, 4.15], text: "not sunny" } }, { rect: { from: [40, 2.9], to: [100, 3.7], fill: "#90a4ae", label: "60%" } }, { calc: "P(not sunny) = 1 − P(sunny)" }, { calc: "100% − 40% = 60%" }] },
      { say: { vi: "Xác suất ngày mai trời KHÔNG mưa là 95%.", en: "The probability that it will NOT rain tomorrow is 95%." }, show: [{ note: { at: [47.5, 2.05], text: "not rain" } }, { rect: { from: [0, 0.8], to: [95, 1.6], fill: "c", label: "95%" } }, { rect: { from: [0, 0.8], to: [100, 1.6] } }, { calc: "P(not rain) = 95%" }] },
      { say: { vi: "b) “Mưa” là biến cố đối của “không mưa”.", en: "b) ‘Rain’ is the complementary event of ‘not rain’." }, show: [{ note: { at: [100, 2.05], text: "rain", anchor: "end" } }, { rect: { from: [95, 0.8], to: [100, 1.6], fill: "#1e88e5", solid: true } }, { note: { at: [97.5, 0.4], text: "5%" } }, { calc: "P(rain) = 1 − P(not rain)" }, { calc: "100% − 95% = 5%" }] }
    ]
  },
  {
    book: "8", unit: 13, sec: "13.1", at: 3, page: 277,
    title: { vi: "Ví dụ mẫu 13.1b (a): gieo hai xúc xắc, hai mặt giống nhau", en: "Worked example 13.1b (a): two dice, the same number on both" },
    graph: { x: [-1, 7.2], y: [-1.15, 7.45], plain: true, equal: true, h: 420 },
    steps: [
      { say: { vi: "Gieo hai xúc xắc cân đối. Mỗi dấu × là một kết quả: xem số của xúc xắc thứ nhất ở dưới và số của xúc xắc thứ hai ở bên trái.", en: "Two unbiased dice are thrown. Each × is one outcome: read the first dice below it and the second dice to its left." }, show: [
          { seg: { from: [0.4, 0.4], to: [6.7, 0.4], color: "#556" } }, { seg: { from: [0.4, 0.4], to: [0.4, 6.7], color: "#556" } },
          { note: { at: [1, -0.1], text: "1" } }, { note: { at: [2, -0.1], text: "2" } }, { note: { at: [3, -0.1], text: "3" } }, { note: { at: [4, -0.1], text: "4" } }, { note: { at: [5, -0.1], text: "5" } }, { note: { at: [6, -0.1], text: "6" } },
          { note: { at: [-0.05, 1], text: "1" } }, { note: { at: [-0.05, 2], text: "2" } }, { note: { at: [-0.05, 3], text: "3" } }, { note: { at: [-0.05, 4], text: "4" } }, { note: { at: [-0.05, 5], text: "5" } }, { note: { at: [-0.05, 6], text: "6" } },
          { note: { at: [3.5, -0.8], text: "First dice" } }, { note: { at: [-0.9, 7.15], text: "Second dice", anchor: "start" } },
          { note: { at: [1, 1], text: "×", big: true } }, { note: { at: [2, 1], text: "×", big: true } }, { note: { at: [3, 1], text: "×", big: true } }, { note: { at: [4, 1], text: "×", big: true } }, { note: { at: [5, 1], text: "×", big: true } }, { note: { at: [6, 1], text: "×", big: true } },
          { note: { at: [1, 2], text: "×", big: true } }, { note: { at: [2, 2], text: "×", big: true } }, { note: { at: [3, 2], text: "×", big: true } }, { note: { at: [4, 2], text: "×", big: true } }, { note: { at: [5, 2], text: "×", big: true } }, { note: { at: [6, 2], text: "×", big: true } },
          { note: { at: [1, 3], text: "×", big: true } }, { note: { at: [2, 3], text: "×", big: true } }, { note: { at: [3, 3], text: "×", big: true } }, { note: { at: [4, 3], text: "×", big: true } }, { note: { at: [5, 3], text: "×", big: true } }, { note: { at: [6, 3], text: "×", big: true } },
          { note: { at: [1, 4], text: "×", big: true } }, { note: { at: [2, 4], text: "×", big: true } }, { note: { at: [3, 4], text: "×", big: true } }, { note: { at: [4, 4], text: "×", big: true } }, { note: { at: [5, 4], text: "×", big: true } }, { note: { at: [6, 4], text: "×", big: true } },
          { note: { at: [1, 5], text: "×", big: true } }, { note: { at: [2, 5], text: "×", big: true } }, { note: { at: [3, 5], text: "×", big: true } }, { note: { at: [4, 5], text: "×", big: true } }, { note: { at: [5, 5], text: "×", big: true } }, { note: { at: [6, 5], text: "×", big: true } },
          { note: { at: [1, 6], text: "×", big: true } }, { note: { at: [2, 6], text: "×", big: true } }, { note: { at: [3, 6], text: "×", big: true } }, { note: { at: [4, 6], text: "×", big: true } }, { note: { at: [5, 6], text: "×", big: true } }, { note: { at: [6, 6], text: "×", big: true } }
        ] },
      { say: { vi: "Sơ đồ cho thấy mọi kết quả có thể xảy ra: tất cả có 36 kết quả đồng khả năng.", en: "The diagram shows all the possible outcomes: there are 36 equally likely outcomes altogether." }, show: [{ calc: "6 × 6 = 36" }] },
      { say: { vi: "Vòng khoanh các kết quả có hai số giống nhau: (1, 1), (2, 2), … Có 6 kết quả như vậy.", en: "The loop shows the outcomes with the same number: (1, 1), (2, 2) and so on. There are 6 of them." }, show: [{ poly: { pts: [[0.5, 0.93], [0.93, 0.5], [6.5, 6.07], [6.07, 6.5]], color: "b", fill: "b" } }] },
      { say: { vi: "Xác suất = số kết quả thuận lợi chia cho tổng số kết quả.", en: "Probability = number of favourable outcomes divided by the total number of outcomes." }, show: [{ calc: "6/36 = 1/6" }] }
    ]
  },
  {
    book: "8", unit: 13, sec: "13.1", at: 3, page: 278,
    title: { vi: "Ví dụ mẫu 13.1b (b, c): bảng tổng của hai xúc xắc", en: "Worked example 13.1b (b, c): the table of totals for two dice" },
    grid: { rows: [["6", 7, 8, 9, 10, 11, 12], ["5", 6, 7, 8, 9, 10, 11], ["4", 5, 6, 7, 8, 9, 10], ["3", 4, 5, 6, 7, 8, 9], ["2", 3, 4, 5, 6, 7, 8], ["1", 2, 3, 4, 5, 6, 7], ["+", "1", "2", "3", "4", "5", "6"]], head: 0, side: true },
    steps: [
      { say: { vi: "Bảng ghi tổng của mỗi kết quả. Cột bên trái là xúc xắc thứ hai, hàng dưới cùng là xúc xắc thứ nhất.", en: "This table shows the total for each outcome. The left column is the second dice, the bottom row is the first dice." }, show: [{ hl: [[6, 1], [6, 2], [6, 3], [6, 4], [6, 5], [6, 6]] }] },
      { say: { vi: "Ví dụ: xúc xắc thứ nhất ra 5 và xúc xắc thứ hai ra 3 thì tổng là 8.", en: "For example, 5 on the first dice and 3 on the second gives a total of 8." }, show: [{ hl: [[3, 5]] }, { calc: "5 + 3 = 8" }] },
      { say: { vi: "b) Có 5 kết quả cho tổng bằng 6, nằm trên một đường chéo.", en: "b) Five outcomes give a total of 6. They lie on a diagonal." }, show: [{ hl: [[1, 1], [2, 2], [3, 3], [4, 4], [5, 5]] }, { calc: "P(total = 6) = 5/36" }] },
      { say: { vi: "c) Có 10 kết quả cho tổng bằng 9, 10, 11 hoặc 12, tức là từ 9 trở lên.", en: "c) Ten outcomes give a total of 9, 10, 11 or 12, that is 9 or more." }, show: [{ hl: [[0, 3], [0, 4], [0, 5], [0, 6], [1, 4], [1, 5], [1, 6], [2, 5], [2, 6], [3, 6]] }, { calc: "P(total ≥ 9) = 10/36 = 5/18" }] }
    ]
  },
  // ---- 13.2 Experimental and theoretical probabilities ----
  {
    book: "8", unit: 13, sec: "13.2", at: 0, page: 282,
    title: { vi: "Mô phỏng gieo xúc xắc 200 lần: xác suất thực nghiệm", en: "Simulating 200 throws of a dice: experimental probabilities" },
    grid: { rows: [["Score", 1, 2, 3, 4, 5, 6], ["Frequency", 30, 36, 37, 33, 35, 29]], head: 1, side: true },
    steps: [
      { say: { vi: "Dùng bảng tính mô phỏng việc gieo một xúc xắc 200 lần. Bảng ghi tần số (frequency) của mỗi điểm số (score).", en: "A spreadsheet is used to simulate throwing a dice 200 times. The table shows how often each score came up." }, show: [{ calc: "30 + 36 + 37 + 33 + 35 + 29 = 200" }] },
      { say: { vi: "Xác suất thực nghiệm của mặt 1: số lần ra mặt 1 chia cho tổng số lần gieo.", en: "The experimental probability of 1: the number of 1s divided by the total number of throws." }, show: [{ hl: [[1, 1]] }, { calc: "P(1) = 30/200 = 0.15" }] },
      { say: { vi: "Xác suất thực nghiệm của mặt 2.", en: "The experimental probability of 2." }, show: [{ hl: [[1, 2]] }, { calc: "P(2) = 36/200 = 0.18" }] },
      { say: { vi: "Số chẵn là 2, 4 hoặc 6: cộng ba tần số rồi chia cho 200.", en: "An even number is 2, 4 or 6: add the three frequencies, then divide by 200." }, show: [{ hl: [[1, 2], [1, 4], [1, 6]] }, { calc: "(36 + 33 + 29)/200 = 98/200 = 0.49" }] }
    ]
  },
  {
    book: "8", unit: 13, sec: "13.2", at: 1, page: 283,
    title: { vi: "So sánh với xác suất lý thuyết của xúc xắc cân đối", en: "Comparing with the theoretical probabilities of a fair dice" },
    grid: { rows: [["", "1", "2", "even"], ["Experiment", 0.15, 0.18, 0.49], ["Theory", "0.167", "0.167", 0.5]], head: 1, side: true, hide: [[2, 1], [2, 2], [2, 3]] },
    steps: [
      { say: { vi: "Với xúc xắc cân đối, sáu mặt đồng khả năng. Xác suất lý thuyết của mặt 1 là 1/6 (làm tròn 3 chữ số thập phân).", en: "With a fair dice each of the six numbers is equally likely. The theoretical probability of 1 is 1/6 (to 3 decimal places)." }, show: [{ reveal: [[2, 1]] }, { calc: "P(1) = 1/6 = 0.167" }] },
      { say: { vi: "Mặt 2 cũng vậy.", en: "It is the same for 2." }, show: [{ reveal: [[2, 2]] }, { calc: "P(2) = 1/6 = 0.167" }] },
      { say: { vi: "Có 3 mặt chẵn trong 6 mặt.", en: "Three of the six numbers are even." }, show: [{ reveal: [[2, 3]] }, { calc: "3/6 = 1/2 = 0.5" }] },
      { say: { vi: "Xác suất thực nghiệm (experimental) và xác suất lý thuyết (theoretical) rất gần nhau: phép mô phỏng bằng bảng tính đáng tin cậy.", en: "The experimental and theoretical probabilities are very similar: this shows the spreadsheet simulation is reliable." }, show: [{ hl: [[1, 1], [2, 1], [1, 2], [2, 2], [1, 3], [2, 3]] }] }
    ]
  },
  {
    book: "8", unit: 13, sec: "13.2", at: 4, page: 283,
    title: { vi: "Ví dụ mẫu 13.2: Marcus tung 2 đồng xu 50 lần", en: "Worked example 13.2: Marcus throws 2 coins 50 times" },
    grid: { rows: [["Event", "2 heads", "2 tails", "1 head, 1 tail"], ["Frequency", 17, 14, 19], ["Experiment", 0.34, 0.28, 0.38], ["Theory", 0.25, 0.25, 0.5]], head: 1, side: true, hide: [[2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]] },
    steps: [
      { say: { vi: "Marcus nói đã tung 2 đồng xu 50 lần và ghi kết quả vào bảng (head = mặt ngửa, tail = mặt sấp).", en: "Marcus says he has thrown 2 coins 50 times. The results are in the table." }, show: [{ calc: "17 + 14 + 19 = 50" }] },
      { say: { vi: "a) Xác suất thực nghiệm của mỗi biến cố: tần số chia cho 50.", en: "a) The experimental probability of each outcome: frequency divided by 50." }, show: [{ reveal: [[2, 1], [2, 2], [2, 3]] }, { calc: "17/50 = 0.34" }, { calc: "14/50 = 0.28" }, { calc: "19/50 = 0.38" }] },
      { say: { vi: "b) Có bốn kết quả đồng khả năng: HH, HT, TH, TT. Hai mặt ngửa chỉ có 1 cách (HH), hai mặt sấp cũng 1 cách (TT).", en: "b) There are four equally likely outcomes: HH, HT, TH, TT. Two heads happens in 1 way (HH) and two tails in 1 way (TT)." }, show: [{ reveal: [[3, 1], [3, 2]] }, { calc: "HH, HT, TH, TT" }, { calc: "1/4 = 0.25" }] },
      { say: { vi: "Một ngửa một sấp có HAI cách: HT hoặc TH.", en: "There are TWO ways to get 1 head and 1 tail: HT or TH." }, show: [{ reveal: [[3, 3]] }, { calc: "2/4 = 1/2 = 0.5" }] },
      { say: { vi: "c) Xác suất thực nghiệm và lý thuyết không gần nhau. Có vẻ như Marcus đã tự bịa ra kết quả.", en: "c) The experimental and theoretical probabilities are not similar. It looks as if Marcus may have made up his results." }, show: [{ hl: [[2, 1], [3, 1], [2, 2], [3, 2], [2, 3], [3, 3]] }] }
    ]
  }
);
