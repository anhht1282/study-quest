// 📖 Book figures of Unit 13 "Probability" (Learner's Book 7, pages 262–277), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 13.1 The probability scale ----
  {
    book: "7", unit: 13, sec: "13.1", at: 0, page: 263,
    title: { vi: "Thang xác suất từ 0 đến 1", en: "The probability scale from 0 to 1" },
    graph: { x: [-0.13, 1.13], y: [0.3, 3], plain: true, h: 170 },
    steps: [
      { say: { vi: "Xác suất là một số từ 0 đến 1. Kết quả không thể xảy ra (impossible) có xác suất 0; biến cố chắc chắn xảy ra (certain) có xác suất 1.", en: "A probability is a number between 0 and 1. An outcome that is impossible has a probability of 0. An event that is certain to happen has a probability of 1." }, show: [{ seg: { from: [0, 1.8], to: [1, 1.8], color: "a" } }, { seg: { from: [0, 1.6], to: [0, 2.0], color: "a" } }, { seg: { from: [1, 1.6], to: [1, 2.0], color: "a" } }, { note: { at: [0, 2.4], text: "0" } }, { note: { at: [1, 2.4], text: "1" } }, { note: { at: [0, 1.1], text: "impossible" } }, { note: { at: [1, 1.1], text: "certain" } }] },
      { say: { vi: "Ở chính giữa là 0.5: cơ hội ngang nhau (even chance). Có thể viết là 0.5, 1/2 hay 50%.", en: "In the middle is 0.5: an even chance. You can write it as 0.5 or 1/2 or 50%." }, show: [{ seg: { from: [0.5, 1.6], to: [0.5, 2.0], color: "a" } }, { note: { at: [0.5, 2.4], text: "0.5" } }, { note: { at: [0.5, 1.1], text: "even" } }, { note: { at: [0.5, 0.65], text: "chance" } }, { calc: "0.5 = 1/2 = 50%" }] },
      { say: { vi: "Giữa 0 và 0.5 là “ít khả năng” (unlikely); giữa 0.5 và 1 là “nhiều khả năng” (likely).", en: "Between 0 and 0.5 an event is unlikely; between 0.5 and 1 it is likely." }, show: [{ note: { at: [0.25, 1.1], text: "unlikely", color: "b" } }, { note: { at: [0.75, 1.1], text: "likely", color: "c" } }] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.1", at: 2, page: 264,
    title: { vi: "Ví dụ mẫu 13.1: đội Tigers và đội Lions", en: "Worked example 13.1: Tigers and Lions" },
    graph: { x: [-0.1, 1.1], y: [0.4, 3.4], plain: true, h: 190 },
    steps: [
      { say: { vi: "Xác suất đội Tigers thắng trận tới là 45%. Xác suất đội Lions thắng trận tới là 4/5.", en: "The probability that Tigers will win their next match is 45%. The probability that Lions will win their next match is 4/5." }, show: [{ calc: "Tigers: 45%" }, { calc: "Lions: 4/5" }] },
      { say: { vi: "a) Muốn so sánh, đổi cả hai về cùng một dạng. Lions có nhiều khả năng thắng hơn vì 80% > 45%.", en: "a) To compare, write both in the same form. Lions are more likely to win because 80% > 45%." }, show: [{ calc: "4/5 = 0.8 = 80%" }, { calc: "80% > 45%" }] },
      { say: { vi: "b) Vẽ thang xác suất và chia thành các phần mười: như thế đặt các biến cố vào rất dễ.", en: "b) Draw a probability scale. If you mark the line in tenths, it is easy to put in the events." }, show: [{ seg: { from: [0, 1.3], to: [1, 1.3], color: "a" } }, { seg: { from: [0, 1.15], to: [0, 1.45], color: "a" } }, { seg: { from: [0.1, 1.15], to: [0.1, 1.45], color: "a" } }, { seg: { from: [0.2, 1.15], to: [0.2, 1.45], color: "a" } }, { seg: { from: [0.3, 1.15], to: [0.3, 1.45], color: "a" } }, { seg: { from: [0.4, 1.15], to: [0.4, 1.45], color: "a" } }, { seg: { from: [0.5, 1.15], to: [0.5, 1.45], color: "a" } }, { seg: { from: [0.6, 1.15], to: [0.6, 1.45], color: "a" } }, { seg: { from: [0.7, 1.15], to: [0.7, 1.45], color: "a" } }, { seg: { from: [0.8, 1.15], to: [0.8, 1.45], color: "a" } }, { seg: { from: [0.9, 1.15], to: [0.9, 1.45], color: "a" } }, { seg: { from: [1, 1.15], to: [1, 1.45], color: "a" } }, { note: { at: [0, 0.75], text: "0" } }, { note: { at: [0.5, 0.75], text: "0.5" } }, { note: { at: [1, 0.75], text: "1" } }] },
      { say: { vi: "Tigers: 45% = 0.45, nằm giữa 0.4 và 0.5.", en: "Tigers: 45% = 0.45, halfway between 0.4 and 0.5." }, show: [{ arrow: { from: [0.45, 2.35], to: [0.45, 1.5], color: "b" } }, { note: { at: [0.45, 3.05], text: "Tigers", color: "b" } }, { note: { at: [0.45, 2.65], text: "win", color: "b" } }] },
      { say: { vi: "Lions: 80% = 0.8, tức là vạch thứ tám.", en: "Lions: 80% = 0.8, the eighth mark." }, show: [{ arrow: { from: [0.8, 2.35], to: [0.8, 1.5], color: "c" } }, { note: { at: [0.8, 3.05], text: "Lions", color: "c" } }, { note: { at: [0.8, 2.65], text: "win", color: "c" } }] }
    ]
  },
  // ---- 13.2 Mutually exclusive outcomes ----
  {
    book: "7", unit: 13, sec: "13.2", at: 0, page: 267,
    title: { vi: "Gieo xúc xắc: các kết quả xung khắc và đồng khả năng", en: "Throwing a dice: mutually exclusive and equally likely outcomes" },
    graph: { x: [0, 12.7], y: [0.3, 4], plain: true, equal: true, h: 175 },
    steps: [
      { say: { vi: "Khi gieo một xúc xắc, các kết quả có thể là 1, 2, 3, 4, 5 và 6.", en: "When you roll a dice, the possible outcomes are 1, 2, 3, 4, 5 and 6." }, show: [{ rect: { from: [0.9, 1.5], to: [2.3, 2.9], label: "1" } }, { rect: { from: [2.8, 1.5], to: [4.2, 2.9], label: "2" } }, { rect: { from: [4.7, 1.5], to: [6.1, 2.9], label: "3" } }, { rect: { from: [6.6, 1.5], to: [8.0, 2.9], label: "4" } }, { rect: { from: [8.5, 1.5], to: [9.9, 2.9], label: "5" } }, { rect: { from: [10.4, 1.5], to: [11.8, 2.9], label: "6" } }] },
      { say: { vi: "Nếu gieo được 1 thì không thể đồng thời được 3. Hai kết quả không thể cùng xảy ra gọi là xung khắc (mutually exclusive).", en: "If you get a 1 when you throw a dice, you cannot also get a 3. When two outcomes cannot happen at the same time they are mutually exclusive." }, show: [{ rect: { from: [0.9, 1.5], to: [2.3, 2.9], fill: "b", label: "1" } }, { rect: { from: [4.7, 1.5], to: [6.1, 2.9], fill: "b", label: "3" } }, { note: { at: [3.5, 0.8], text: "mutually exclusive", color: "b" } }] },
      { say: { vi: "Mỗi số có khả năng xuất hiện như nhau: 1, 2, 3, 4, 5, 6 là các kết quả đồng khả năng (equally likely). Khi đó có thể tính xác suất lý thuyết mà không cần làm thí nghiệm.", en: "Each number is equally likely: 1, 2, 3, 4, 5 and 6 are equally likely outcomes. Then you can calculate theoretical probabilities without doing an experiment." }, show: [{ note: { at: [6.35, 3.5], text: "6 equally likely outcomes", color: "c" } }] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.2", at: 1, page: 267,
    title: { vi: "Ví dụ mẫu 13.2 (a, b, c): mười thẻ số", en: "Worked example 13.2 (a, b, c): ten number cards" },
    graph: { x: [0, 20.7], y: [1.5, 3.9], plain: true, h: 95 },
    steps: [
      { say: { vi: "Có 10 thẻ số úp xuống. Rút một thẻ mà không nhìn, nên mỗi thẻ có khả năng được chọn như nhau.", en: "There are 10 number cards, placed face down. A card is taken without looking, so each card is equally likely to be chosen." }, show: [{ rect: { from: [0.6, 2], to: [2.1, 3.4], fill: "#81d4fa", solid: true, label: "2" } }, { rect: { from: [2.6, 2], to: [4.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [4.6, 2], to: [6.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [6.6, 2], to: [8.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [8.6, 2], to: [10.1, 3.4], fill: "#81d4fa", solid: true, label: "9" } }, { rect: { from: [10.6, 2], to: [12.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [12.6, 2], to: [14.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [14.6, 2], to: [16.1, 3.4], fill: "#81d4fa", solid: true, label: "3" } }, { rect: { from: [16.6, 2], to: [18.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [18.6, 2], to: [20.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }] },
      { say: { vi: "a) Chỉ một thẻ có số 3. Xác suất chọn được số 3 là 1/10 hay 10%.", en: "a) One card has the number 3. The probability of choosing a 3 is 1/10 or 10%." }, show: [{ rect: { from: [14.6, 2], to: [16.1, 3.4], fill: "#ffb74d", solid: true, label: "3" } }, { calc: "choosing a 3:  1/10 or 10%" }] },
      { say: { vi: "b) Bốn thẻ có số 5. Xác suất chọn được số 5 là 4/10 hay 2/5 hay 40%.", en: "b) Four cards have the number 5. The probability of choosing a 5 is 4/10 or 2/5 or 40%." }, show: [{ rect: { from: [2.6, 2], to: [4.1, 3.4], fill: "#aed581", solid: true, label: "5" } }, { rect: { from: [6.6, 2], to: [8.1, 3.4], fill: "#aed581", solid: true, label: "5" } }, { rect: { from: [12.6, 2], to: [14.1, 3.4], fill: "#aed581", solid: true, label: "5" } }, { rect: { from: [18.6, 2], to: [20.1, 3.4], fill: "#aed581", solid: true, label: "5" } }, { calc: "choosing a 5:  4/10 or 2/5 or 40%" }] },
      { say: { vi: "c) Ba thẻ có số 8. Xác suất chọn được số 8 là 3/10 hay 30%.", en: "c) Three cards have the number 8. The probability of choosing an 8 is 3/10 or 30%." }, show: [{ rect: { from: [4.6, 2], to: [6.1, 3.4], fill: "#ce93d8", solid: true, label: "8" } }, { rect: { from: [10.6, 2], to: [12.1, 3.4], fill: "#ce93d8", solid: true, label: "8" } }, { rect: { from: [16.6, 2], to: [18.1, 3.4], fill: "#ce93d8", solid: true, label: "8" } }, { calc: "choosing an 8:  3/10 or 30%" }] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.2", at: 2, page: 267,
    title: { vi: "Ví dụ mẫu 13.2 (d, e, f): không thể, số lẻ, không phải 2", en: "Worked example 13.2 (d, e, f): impossible, odd, not 2" },
    graph: { x: [0, 20.7], y: [0.3, 3.9], plain: true, h: 140 },
    steps: [
      { say: { vi: "Vẫn là 10 thẻ số đó.", en: "Here are the same 10 number cards." }, show: [{ rect: { from: [0.6, 2], to: [2.1, 3.4], fill: "#81d4fa", solid: true, label: "2" } }, { rect: { from: [2.6, 2], to: [4.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [4.6, 2], to: [6.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [6.6, 2], to: [8.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [8.6, 2], to: [10.1, 3.4], fill: "#81d4fa", solid: true, label: "9" } }, { rect: { from: [10.6, 2], to: [12.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [12.6, 2], to: [14.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }, { rect: { from: [14.6, 2], to: [16.1, 3.4], fill: "#81d4fa", solid: true, label: "3" } }, { rect: { from: [16.6, 2], to: [18.1, 3.4], fill: "#81d4fa", solid: true, label: "8" } }, { rect: { from: [18.6, 2], to: [20.1, 3.4], fill: "#81d4fa", solid: true, label: "5" } }] },
      { say: { vi: "d) Không có thẻ nào mang số 1. Chọn được số 1 là không thể: xác suất bằng 0.", en: "d) No cards have the number 1. Choosing a 1 is impossible. The probability of choosing a 1 is 0." }, show: [{ calc: "choosing a 1:  0" }] },
      { say: { vi: "e) Sáu thẻ có số lẻ. Xác suất chọn được số lẻ là 6/10 hay 3/5 hay 60%.", en: "e) Six cards have an odd number. The probability of choosing an odd number is 6/10 or 3/5 or 60%." }, show: [{ rect: { from: [2.6, 2], to: [4.1, 3.4], fill: "#ffb74d", solid: true, label: "5" } }, { rect: { from: [6.6, 2], to: [8.1, 3.4], fill: "#ffb74d", solid: true, label: "5" } }, { rect: { from: [8.6, 2], to: [10.1, 3.4], fill: "#ffb74d", solid: true, label: "9" } }, { rect: { from: [12.6, 2], to: [14.1, 3.4], fill: "#ffb74d", solid: true, label: "5" } }, { rect: { from: [14.6, 2], to: [16.1, 3.4], fill: "#ffb74d", solid: true, label: "3" } }, { rect: { from: [18.6, 2], to: [20.1, 3.4], fill: "#ffb74d", solid: true, label: "5" } }, { calc: "an odd number:  6/10 or 3/5 or 60%" }] },
      { say: { vi: "f) Chỉ một thẻ có số 2. Chín thẻ còn lại không phải số 2. Xác suất KHÔNG chọn phải số 2 là 9/10 hay 90%.", en: "f) Only one card has the number 2. The other nine cards do not have the number 2. The probability of not choosing 2 is 9/10 or 90%." }, show: [{ seg: { from: [2.6, 1.6], to: [20.1, 1.6], color: "c", width: 3 } }, { note: { at: [11.35, 0.9], text: "9 cards: not 2", color: "c" } }, { calc: "not choosing 2:  9/10 or 90%" }] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.2", at: 3, page: 268,
    title: { vi: "Tổng xác suất của các kết quả xung khắc bằng 1", en: "The probabilities of the mutually exclusive outcomes add up to 1" },
    grid: { rows: [["Outcome", 2, 3, 5, 8, 9], ["Probability", "10%", "10%", "40%", "30%", "10%"]], head: 0, side: true },
    steps: [
      { say: { vi: "Trong Ví dụ mẫu 13.2 có năm kết quả xung khắc: các số 2, 3, 5, 8 và 9. Đây là xác suất của từng kết quả.", en: "In Worked example 13.2 there are five mutually exclusive outcomes. They are the numbers 2, 3, 5, 8 and 9. Here are the probabilities for each outcome." }, show: [{ hl: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]] }] },
      { say: { vi: "Cộng tất cả các xác suất này lại.", en: "Add up all these probabilities." }, show: [{ hl: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] }, { calc: "10% + 10% + 40% + 30% + 10% = 100% = 1" }] },
      { say: { vi: "Tổng bằng 1 vì chắc chắn rút được đúng một trong các số đó.", en: "The probabilities add up to 1 because exactly one of the numbers is certain to be chosen." }, show: [{ calc: "10% + 10% + 40% + 30% + 10% = 100% = 1" }] }
    ]
  },
  // ---- 13.3 Experimental probabilities ----
  {
    book: "7", unit: 13, sec: "13.3", at: 0, page: 272,
    title: { vi: "Ví dụ mẫu 13.3: thả 124 chiếc đinh ghim", en: "Worked example 13.3: 124 drawing pins are dropped" },
    graph: { x: [-2, 126], y: [-0.5, 3.5], plain: true, h: 205 },
    steps: [
      { say: { vi: "Thả 124 chiếc đinh ghim: 48 chiếc nằm ngửa mũi lên (point up), 76 chiếc úp mũi xuống (point down).", en: "124 drawing pins are dropped. 48 land point up. 76 land point down." }, show: [{ rect: { from: [0, 1.6], to: [48, 2.5], fill: "c", label: "48" } }, { rect: { from: [48, 1.6], to: [124, 2.5], fill: "d", label: "76" } }, { note: { at: [24, 2.95], text: "point up" } }, { note: { at: [86, 2.95], text: "point down" } }, { seg: { from: [0.5, 1.25], to: [123.5, 1.25], color: "h" } }, { note: { at: [62, 0.9], text: "124" } }] },
      { say: { vi: "Tần suất tương đối (relative frequency) của “point up” = số lần point up chia cho tổng số đinh ghim.", en: "The relative frequency of point up = the frequency of point up divided by the total number of drawing pins." }, show: [{ calc: "relative frequency = frequency of point up ÷ total number of drawing pins" }] },
      { say: { vi: "a) Dùng máy tính để tính 48 ÷ 124. Xác suất thực nghiệm của point up là 39%.", en: "a) Use a calculator to work out 48 ÷ 124. The experimental probability of a drawing pin landing point up is 39%." }, show: [{ note: { at: [24, 0.05], text: "39%", big: true, color: "c" } }, { calc: "48/124 = 0.39, to 2 decimal places" }] },
      { say: { vi: "b) Tương tự với point down: xác suất thực nghiệm là 61%.", en: "b) In the same way for point down: the experimental probability is 61%." }, show: [{ note: { at: [86, 0.05], text: "61%", big: true, color: "d" } }, { calc: "76/124 = 0.61, to 2 decimal places" }] },
      { say: { vi: "Cũng có thể tìm đáp số câu b bằng một phép trừ. Mỗi lần làm thí nghiệm, kết quả có thể hơi khác; làm càng nhiều lần thử thì kết quả càng đáng tin.", en: "You can also get the answer to part b by subtracting. The answer of an experiment might not be exactly the same each time; a large number of trials gives a more reliable answer." }, show: [{ calc: "100% − 39% = 61%" }] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.3", at: 2, page: 274,
    title: { vi: "Bài tập 13.3, câu 8: Varun tung đồng xu", en: "Exercise 13.3, question 8: Varun flips a coin" },
    grid: { rows: [["Outcome", "heads", "tails", "total"], ["Frequency", 24, 16, 40]], head: 0, side: true },
    steps: [
      { say: { vi: "Varun tung một đồng xu. Hai kết quả có thể là mặt ngửa (heads) và mặt sấp (tails).", en: "Varun flips a coin. The two possible outcomes are heads and tails." }, show: [{ hl: [[0, 1], [0, 2]] }] },
      { say: { vi: "Bảng ghi kết quả của Varun sau 40 lần tung.", en: "The table shows Varun's results after 40 flips." }, show: [{ hl: [[1, 1], [1, 2], [1, 3]] }] },
      { say: { vi: "Đến lượt em: nếu hai kết quả đồng khả năng thì xác suất lý thuyết của mỗi kết quả là bao nhiêu? Dùng bảng để tìm tần suất tương đối của mỗi kết quả. Bạn Toby bảo Varun tung không công bằng: em có đồng ý không?", en: "Your turn: if the outcomes are equally likely, what are the theoretical probabilities? Use the results to find the relative frequency of each outcome. Toby says Varun is not flipping the coin fairly: do you think Toby is correct?" }, show: [] }
    ]
  },
  {
    book: "7", unit: 13, sec: "13.3", at: 4, page: 274,
    title: { vi: "Bài tập 13.3, câu 9: túi bi của Daniella", en: "Exercise 13.3, question 9: Daniella's bag of balls" },
    grid: { rows: [["Outcome", "white", "black", "red", "total"], ["Frequency", 6, 8, 36, 50]], head: 0, side: true },
    steps: [
      { say: { vi: "Một túi có một bi trắng, một bi đen và một số bi đỏ. Daniella lấy ra một bi, ghi màu rồi bỏ lại vào túi. Bạn ấy làm thế 50 lần.", en: "A bag contains one white ball, one black ball and some red balls. Daniella takes out one ball, records the colour and replaces it in the bag. She does this 50 times." }, show: [{ hl: [[1, 4]] }] },
      { say: { vi: "Bảng ghi số lần ra mỗi màu.", en: "The table shows how often each colour came out." }, show: [{ hl: [[1, 1], [1, 2], [1, 3]] }] },
      { say: { vi: "Đến lượt em: dùng bảng để tìm xác suất thực nghiệm của mỗi màu. Daniella biết số bi đỏ là một số lẻ: số nào có khả năng nhất? Hãy nêu lí do.", en: "Your turn: use the results to find the experimental probability of choosing each of the three colours. Daniella knows that there are an odd number of red balls: what is the most likely number? Give a reason." }, show: [] }
    ]
  }
);
