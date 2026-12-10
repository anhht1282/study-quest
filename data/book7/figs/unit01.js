// 📖 Book figures of Unit 1 "Integers" (Learner's Book 7, pages 9–29), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 1.1 Adding and subtracting integers ----
  {
    book: "7", unit: 1, sec: "1.1", at: 0, page: 10,
    title: { vi: "Ví dụ mẫu 1.1: cộng số nguyên trên trục số", en: "Worked example 1.1: adding integers on a number line" },
    graph: { x: [0, 16], y: [0, 7.6], plain: true, equal: true, h: 247 },
    steps: [
      { say: { vi: "a) −4 + 6. Vẽ trục số và bắt đầu tại −4.", en: "a) −4 + 6. Draw a number line and start at −4." }, show: [{ poly: { pts: [[2.4, 6.4], [14.6, 6.4]], open: true } }, { poly: { pts: [[3, 6.54], [3, 6.26]], open: true } }, { note: { at: [3, 5.8], text: "−5" } }, { poly: { pts: [[4, 6.54], [4, 6.26]], open: true } }, { note: { at: [4, 5.8], text: "−4" } }, { poly: { pts: [[5, 6.54], [5, 6.26]], open: true } }, { note: { at: [5, 5.8], text: "−3" } }, { poly: { pts: [[6, 6.54], [6, 6.26]], open: true } }, { note: { at: [6, 5.8], text: "−2" } }, { poly: { pts: [[7, 6.54], [7, 6.26]], open: true } }, { note: { at: [7, 5.8], text: "−1" } }, { poly: { pts: [[8, 6.54], [8, 6.26]], open: true } }, { note: { at: [8, 5.8], text: "0" } }, { poly: { pts: [[9, 6.54], [9, 6.26]], open: true } }, { note: { at: [9, 5.8], text: "1" } }, { poly: { pts: [[10, 6.54], [10, 6.26]], open: true } }, { note: { at: [10, 5.8], text: "2" } }, { poly: { pts: [[11, 6.54], [11, 6.26]], open: true } }, { note: { at: [11, 5.8], text: "3" } }, { poly: { pts: [[12, 6.54], [12, 6.26]], open: true } }, { note: { at: [12, 5.8], text: "4" } }, { poly: { pts: [[13, 6.54], [13, 6.26]], open: true } }, { note: { at: [13, 5.8], text: "5" } }, { poly: { pts: [[14, 6.54], [14, 6.26]], open: true } }, { note: { at: [14, 5.8], text: "6" } }, { note: { at: [1.1, 6.4], text: "a)", big: true } }, { circle: { at: [4, 5.8], r: 0.36, color: "b" } }, { calc: "−4 + 6" }] },
      { say: { vi: "Đi 6 bước sang phải, mỗi lần một bước. Em dừng ở 2.", en: "Move 6 to the right, one step at a time. You stop at 2." }, show: [{ arrow: { from: [4, 6.5], to: [5, 6.5], bend: 16 } }, { arrow: { from: [5, 6.5], to: [6, 6.5], bend: 16 } }, { arrow: { from: [6, 6.5], to: [7, 6.5], bend: 16 } }, { arrow: { from: [7, 6.5], to: [8, 6.5], bend: 16 } }, { arrow: { from: [8, 6.5], to: [9, 6.5], bend: 16 } }, { arrow: { from: [9, 6.5], to: [10, 6.5], bend: 16 } }, { point: { at: [10, 6.4], color: "c" } }, { calc: "−4 + 6 = 2" }] },
      { say: { vi: "b) 8 + −3. Bắt đầu tại 8.", en: "b) 8 + −3. Start at 8." }, show: [{ poly: { pts: [[2.4, 3.8], [15.6, 3.8]], open: true } }, { poly: { pts: [[3, 3.94], [3, 3.66]], open: true } }, { note: { at: [3, 3.2], text: "−3" } }, { poly: { pts: [[4, 3.94], [4, 3.66]], open: true } }, { note: { at: [4, 3.2], text: "−2" } }, { poly: { pts: [[5, 3.94], [5, 3.66]], open: true } }, { note: { at: [5, 3.2], text: "−1" } }, { poly: { pts: [[6, 3.94], [6, 3.66]], open: true } }, { note: { at: [6, 3.2], text: "0" } }, { poly: { pts: [[7, 3.94], [7, 3.66]], open: true } }, { note: { at: [7, 3.2], text: "1" } }, { poly: { pts: [[8, 3.94], [8, 3.66]], open: true } }, { note: { at: [8, 3.2], text: "2" } }, { poly: { pts: [[9, 3.94], [9, 3.66]], open: true } }, { note: { at: [9, 3.2], text: "3" } }, { poly: { pts: [[10, 3.94], [10, 3.66]], open: true } }, { note: { at: [10, 3.2], text: "4" } }, { poly: { pts: [[11, 3.94], [11, 3.66]], open: true } }, { note: { at: [11, 3.2], text: "5" } }, { poly: { pts: [[12, 3.94], [12, 3.66]], open: true } }, { note: { at: [12, 3.2], text: "6" } }, { poly: { pts: [[13, 3.94], [13, 3.66]], open: true } }, { note: { at: [13, 3.2], text: "7" } }, { poly: { pts: [[14, 3.94], [14, 3.66]], open: true } }, { note: { at: [14, 3.2], text: "8" } }, { poly: { pts: [[15, 3.94], [15, 3.66]], open: true } }, { note: { at: [15, 3.2], text: "9" } }, { note: { at: [1.1, 3.8], text: "b)", big: true } }, { circle: { at: [14, 3.2], r: 0.36, color: "b" } }, { calc: "8 + −3" }] },
      { say: { vi: "Cộng với −3 nên đi 3 bước sang TRÁI. Em dừng ở 5.", en: "You are adding −3, so move 3 to the LEFT. You stop at 5." }, show: [{ arrow: { from: [14, 3.9], to: [11, 3.9], bend: -30 } }, { point: { at: [11, 3.8], color: "c" } }, { calc: "8 + −3 = 5" }] },
      { say: { vi: "c) −3 + −5. Bắt đầu tại −3.", en: "c) −3 + −5. Start at −3." }, show: [{ poly: { pts: [[2.4, 1.2], [12.6, 1.2]], open: true } }, { poly: { pts: [[3, 1.34], [3, 1.06]], open: true } }, { note: { at: [3, 0.6], text: "−8" } }, { poly: { pts: [[4, 1.34], [4, 1.06]], open: true } }, { note: { at: [4, 0.6], text: "−7" } }, { poly: { pts: [[5, 1.34], [5, 1.06]], open: true } }, { note: { at: [5, 0.6], text: "−6" } }, { poly: { pts: [[6, 1.34], [6, 1.06]], open: true } }, { note: { at: [6, 0.6], text: "−5" } }, { poly: { pts: [[7, 1.34], [7, 1.06]], open: true } }, { note: { at: [7, 0.6], text: "−4" } }, { poly: { pts: [[8, 1.34], [8, 1.06]], open: true } }, { note: { at: [8, 0.6], text: "−3" } }, { poly: { pts: [[9, 1.34], [9, 1.06]], open: true } }, { note: { at: [9, 0.6], text: "−2" } }, { poly: { pts: [[10, 1.34], [10, 1.06]], open: true } }, { note: { at: [10, 0.6], text: "−1" } }, { poly: { pts: [[11, 1.34], [11, 1.06]], open: true } }, { note: { at: [11, 0.6], text: "0" } }, { poly: { pts: [[12, 1.34], [12, 1.06]], open: true } }, { note: { at: [12, 0.6], text: "1" } }, { note: { at: [1.1, 1.2], text: "c)", big: true } }, { circle: { at: [8, 0.6], r: 0.36, color: "b" } }, { calc: "−3 + −5" }] },
      { say: { vi: "Đi 5 bước sang trái. Em dừng ở −8.", en: "Move 5 to the left. You stop at −8." }, show: [{ arrow: { from: [8, 1.3], to: [3, 1.3], bend: -36 } }, { point: { at: [3, 1.2], color: "c" } }, { calc: "−3 + −5 = −8" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.1", at: 2, page: 11,
    title: { vi: "Ví dụ mẫu 1.2: trừ là cộng với số đối", en: "Worked example 1.2: to subtract, add the inverse" },
    graph: { x: [0, 16], y: [0, 7.6], plain: true, equal: true, h: 247 },
    steps: [
      { say: { vi: "a) 2 − 6. Số đối của 6 là −6, nên đổi thành cộng −6. Bắt đầu tại 2.", en: "a) 2 − 6. The inverse of 6 is −6, so add −6 instead. Start at 2." }, show: [{ poly: { pts: [[2.4, 6.4], [12.6, 6.4]], open: true } }, { poly: { pts: [[3, 6.54], [3, 6.26]], open: true } }, { note: { at: [3, 5.8], text: "−6" } }, { poly: { pts: [[4, 6.54], [4, 6.26]], open: true } }, { note: { at: [4, 5.8], text: "−5" } }, { poly: { pts: [[5, 6.54], [5, 6.26]], open: true } }, { note: { at: [5, 5.8], text: "−4" } }, { poly: { pts: [[6, 6.54], [6, 6.26]], open: true } }, { note: { at: [6, 5.8], text: "−3" } }, { poly: { pts: [[7, 6.54], [7, 6.26]], open: true } }, { note: { at: [7, 5.8], text: "−2" } }, { poly: { pts: [[8, 6.54], [8, 6.26]], open: true } }, { note: { at: [8, 5.8], text: "−1" } }, { poly: { pts: [[9, 6.54], [9, 6.26]], open: true } }, { note: { at: [9, 5.8], text: "0" } }, { poly: { pts: [[10, 6.54], [10, 6.26]], open: true } }, { note: { at: [10, 5.8], text: "1" } }, { poly: { pts: [[11, 6.54], [11, 6.26]], open: true } }, { note: { at: [11, 5.8], text: "2" } }, { poly: { pts: [[12, 6.54], [12, 6.26]], open: true } }, { note: { at: [12, 5.8], text: "3" } }, { note: { at: [1.1, 6.4], text: "a)", big: true } }, { circle: { at: [11, 5.8], r: 0.36, color: "b" } }, { calc: "2 − 6 = 2 + −6" }] },
      { say: { vi: "Cộng −6 là đi 6 bước sang trái. Em dừng ở −4.", en: "Adding −6 moves you 6 to the left. You stop at −4." }, show: [{ arrow: { from: [11, 6.5], to: [5, 6.5], bend: -38 } }, { point: { at: [5, 6.4], color: "c" } }, { calc: "2 − 6 = 2 + −6 = −4" }] },
      { say: { vi: "b) −4 − −3. Số đối của −3 là 3, nên đổi thành cộng 3. Bắt đầu tại −4.", en: "b) −4 − −3. The inverse of −3 is 3, so add 3. Start at −4." }, show: [{ poly: { pts: [[2.4, 3.8], [10.6, 3.8]], open: true } }, { poly: { pts: [[3, 3.94], [3, 3.66]], open: true } }, { note: { at: [3, 3.2], text: "−5" } }, { poly: { pts: [[4, 3.94], [4, 3.66]], open: true } }, { note: { at: [4, 3.2], text: "−4" } }, { poly: { pts: [[5, 3.94], [5, 3.66]], open: true } }, { note: { at: [5, 3.2], text: "−3" } }, { poly: { pts: [[6, 3.94], [6, 3.66]], open: true } }, { note: { at: [6, 3.2], text: "−2" } }, { poly: { pts: [[7, 3.94], [7, 3.66]], open: true } }, { note: { at: [7, 3.2], text: "−1" } }, { poly: { pts: [[8, 3.94], [8, 3.66]], open: true } }, { note: { at: [8, 3.2], text: "0" } }, { poly: { pts: [[9, 3.94], [9, 3.66]], open: true } }, { note: { at: [9, 3.2], text: "1" } }, { poly: { pts: [[10, 3.94], [10, 3.66]], open: true } }, { note: { at: [10, 3.2], text: "2" } }, { note: { at: [1.1, 3.8], text: "b)", big: true } }, { circle: { at: [4, 3.2], r: 0.36, color: "b" } }, { calc: "−4 − −3 = −4 + 3" }] },
      { say: { vi: "Cộng 3 là đi 3 bước sang phải. Em dừng ở −1.", en: "Adding 3 moves you 3 to the right. You stop at −1." }, show: [{ arrow: { from: [4, 3.9], to: [7, 3.9], bend: 30 } }, { point: { at: [7, 3.8], color: "c" } }, { calc: "−4 − −3 = −4 + 3 = −1" }] },
      { say: { vi: "c) 2 − −4. Số đối của −4 là 4, nên đổi thành cộng 4. Bắt đầu tại 2.", en: "c) 2 − −4. The inverse of −4 is 4, so add 4. Start at 2." }, show: [{ poly: { pts: [[2.4, 1.2], [11.6, 1.2]], open: true } }, { poly: { pts: [[3, 1.34], [3, 1.06]], open: true } }, { note: { at: [3, 0.6], text: "0" } }, { poly: { pts: [[4, 1.34], [4, 1.06]], open: true } }, { note: { at: [4, 0.6], text: "1" } }, { poly: { pts: [[5, 1.34], [5, 1.06]], open: true } }, { note: { at: [5, 0.6], text: "2" } }, { poly: { pts: [[6, 1.34], [6, 1.06]], open: true } }, { note: { at: [6, 0.6], text: "3" } }, { poly: { pts: [[7, 1.34], [7, 1.06]], open: true } }, { note: { at: [7, 0.6], text: "4" } }, { poly: { pts: [[8, 1.34], [8, 1.06]], open: true } }, { note: { at: [8, 0.6], text: "5" } }, { poly: { pts: [[9, 1.34], [9, 1.06]], open: true } }, { note: { at: [9, 0.6], text: "6" } }, { poly: { pts: [[10, 1.34], [10, 1.06]], open: true } }, { note: { at: [10, 0.6], text: "7" } }, { poly: { pts: [[11, 1.34], [11, 1.06]], open: true } }, { note: { at: [11, 0.6], text: "8" } }, { note: { at: [1.1, 1.2], text: "c)", big: true } }, { circle: { at: [5, 0.6], r: 0.36, color: "b" } }, { calc: "2 − −4 = 2 + 4" }] },
      { say: { vi: "Đi 4 bước sang phải. Em dừng ở 6: trừ một số nguyên âm thì số lớn lên.", en: "Move 4 to the right. You stop at 6: subtracting a negative integer makes the number bigger." }, show: [{ arrow: { from: [5, 1.3], to: [9, 1.3], bend: 34 } }, { point: { at: [9, 1.2], color: "c" } }, { calc: "2 − −4 = 2 + 4 = 6" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.1", at: 4, page: 11,
    title: { vi: "Ví dụ mẫu 1.3: ước lượng bằng cách làm tròn", en: "Worked example 1.3: estimating by rounding" },
    steps: [
      { say: { vi: "a) −48 + −73. Làm tròn mỗi số đến hàng chục.", en: "a) −48 + −73. Round each number to the nearest 10." }, show: [{ calc: "−48 + −73" }, { calc: "−48 rounds to −50  −73 rounds to −70" }] },
      { say: { vi: "Cộng hai số đã làm tròn.", en: "Add the rounded numbers." }, show: [{ calc: "−48 + −73 is approximately" }, { calc: "−50 + −70 = −120" }] },
      { say: { vi: "b) 123 − 393. Lần này làm tròn đến hàng trăm.", en: "b) 123 − 393. This time round to the nearest hundred." }, show: [{ calc: "123 − 393 is approximately" }, { calc: "100 − 400 = −300" }] },
      { say: { vi: "c) 6.15 − −4.87. Làm tròn đến số nguyên gần nhất.", en: "c) 6.15 − −4.87. Round to the nearest whole number." }, show: [{ calc: "6.15 − −4.87" }, { calc: "6.15 rounds to 6  −4.87 rounds to −5" }] },
      { say: { vi: "Trừ −5 cũng là cộng 5.", en: "Subtracting −5 is the same as adding 5." }, show: [{ calc: "6.15 − −4.87 is approximately" }, { calc: "6 − −5 = 6 + 5 = 11" }] }
    ]
  },
  // ---- 1.2 Multiplying and dividing integers ----
  {
    book: "7", unit: 1, sec: "1.2", at: 0, page: 14,
    title: { vi: "Phép nhân là phép cộng lặp lại; Ví dụ mẫu 1.4", en: "Multiplying as repeated addition; Worked example 1.4" },
    steps: [
      { say: { vi: "3 × 4 nghĩa là cộng bốn số 3.", en: "3 × 4 means four 3s added together." }, show: [{ calc: "3 × 4 = 3 + 3 + 3 + 3 = 12" }] },
      { say: { vi: "Tương tự, −3 × 4 là cộng bốn số −3.", en: "In a similar way, −3 × 4 is four −3s added together." }, show: [{ calc: "3 × 4 = 3 + 3 + 3 + 3 = 12" }, { calc: "−3 × 4 = −3 + −3 + −3 + −3 = −12" }] },
      { say: { vi: "5 × 2 là năm số 2. Tương tự, 5 × −2 là năm số −2.", en: "5 × 2 is five 2s. In a similar way, 5 × −2 is five −2s." }, show: [{ calc: "5 × 2 = 2 + 2 + 2 + 2 + 2 = 10" }, { calc: "5 × −2 = −2 + −2 + −2 + −2 + −2 = −10" }] },
      { say: { vi: "Ví dụ mẫu 1.4 a) 6 × −4. Nhân trước chưa xét dấu, rồi cho kết quả mang dấu âm.", en: "Worked example 1.4 a) 6 × −4. First multiply without the sign, then make the answer negative." }, show: [{ calc: "6 × 4 = 24" }, { calc: "So 6 × −4 = −24" }] },
      { say: { vi: "b) −9 × 3. Một số dương nhân một số âm luôn cho tích âm.", en: "b) −9 × 3. A positive and a negative integer always give a negative product." }, show: [{ calc: "9 × 3 = 27" }, { calc: "So −9 × 3 = −27" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.2", at: 1, page: 14,
    title: { vi: "Phép chia là phép ngược của phép nhân; Ví dụ mẫu 1.5", en: "Division is the inverse of multiplication; Worked example 1.5" },
    steps: [
      { say: { vi: "Phép chia là phép tính ngược của phép nhân.", en: "Division is the inverse operation of multiplication." }, show: [{ calc: "3 × 4 = 12  so  12 ÷ 4 = 3" }] },
      { say: { vi: "Điều này cũng đúng khi chia một số nguyên âm cho một số nguyên dương.", en: "This is also true when you divide a negative integer by a positive integer." }, show: [{ calc: "3 × 4 = 12  so  12 ÷ 4 = 3" }, { calc: "−3 × 4 = −12  so  −12 ÷ 4 = −3" }] },
      { say: { vi: "Ví dụ mẫu 1.5 a) −20 ÷ 5. Có một số âm nên kết quả âm.", en: "Worked example 1.5 a) −20 ÷ 5. One integer is negative, so the answer is negative." }, show: [{ calc: "20 ÷ 5 = 4,  so  −20 ÷ 5 = −4" }] },
      { say: { vi: "b) 20 ÷ −10. Lại một số dương, một số âm.", en: "b) 20 ÷ −10. Again one integer is positive and the other is negative." }, show: [{ calc: "20 ÷ 10 = 2,  so  20 ÷ −10 = −2" }] },
      { say: { vi: "c) 5 × (1 + −4). Trước hết tính phép cộng trong ngoặc.", en: "c) 5 × (1 + −4). First do the addition in the brackets." }, show: [{ calc: "5 × (1 + −4)" }, { calc: "1 + −4 = −3" }] },
      { say: { vi: "Sau đó nhân kết quả với 5.", en: "Then multiply the answer by 5." }, show: [{ calc: "5 × (1 + −4) = 5 × −3 = −15" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.2", at: 2, page: 16,
    title: { vi: "Sơ đồ tích: ô vuông là tích của hai hình tròn bên cạnh", en: "Product diagram: each square is the product of the circles next to it" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Đây là sơ đồ ở câu 11a. Số trong ô vuông là tích của hai số trong hai hình tròn bên cạnh.", en: "This is the diagram of question 11a. The integer in a square is the product of the integers in the two circles next to it." }, show: [{ circle: { at: [3, 5], r: 0.5 } }, { circle: { at: [7, 5], r: 0.5 } }, { circle: { at: [3, 1], r: 0.5 } }, { circle: { at: [7, 1], r: 0.5 } }, { rect: { from: [4.52, 4.55], to: [5.48, 5.45] } }, { rect: { from: [2.52, 2.55], to: [3.48, 3.45] } }, { rect: { from: [6.52, 2.55], to: [7.48, 3.45] } }, { rect: { from: [4.52, 0.55], to: [5.48, 1.45] } }, { poly: { pts: [[3.5, 5], [4.52, 5]], open: true } }, { poly: { pts: [[5.48, 5], [6.5, 5]], open: true } }, { poly: { pts: [[3.5, 1], [4.52, 1]], open: true } }, { poly: { pts: [[5.48, 1], [6.5, 1]], open: true } }, { poly: { pts: [[3, 4.5], [3, 3.45]], open: true } }, { poly: { pts: [[3, 2.55], [3, 1.5]], open: true } }, { poly: { pts: [[7, 4.5], [7, 3.45]], open: true } }, { poly: { pts: [[7, 2.55], [7, 1.5]], open: true } }, { note: { at: [3, 5], text: "−3", big: true } }, { note: { at: [7, 5], text: "4", big: true } }, { note: { at: [3, 1], text: "2", big: true } }, { note: { at: [7, 1], text: "−5", big: true } }] },
      { say: { vi: "Sách đã điền ô trên cùng: âm × dương = âm.", en: "The book fills in the top square: negative × positive = negative." }, show: [{ note: { at: [5, 5], text: "−12", big: true, color: "b" } }, { calc: "−3 × 4 = −12" }] },
      { say: { vi: "Ba ô còn lại là phần của em. Xét dấu trước, rồi mới nhân.", en: "The other three squares are for you. Decide the sign first, then multiply." }, show: [{ note: { at: [3, 3], text: "?", big: true, color: "b" } }, { note: { at: [7, 3], text: "?", big: true, color: "b" } }, { note: { at: [5, 1], text: "?", big: true, color: "b" } }] }
    ]
  },
  // ---- 1.3 Lowest common multiples ----
  {
    book: "7", unit: 1, sec: "1.3", at: 0, page: 17,
    title: { vi: "Bội chung và bội chung nhỏ nhất của 4 và 6", en: "Common multiples and the lowest common multiple of 4 and 6" },
    graph: { x: [0, 14], y: [0, 5.6], plain: true, equal: true, h: 208 },
    steps: [
      { say: { vi: "Các bội của 4 là 4 × 1, 4 × 2, 4 × 3, và cứ thế tiếp tục.", en: "The multiples of 4 are 4 × 1, 4 × 2, 4 × 3, and so on." }, show: [{ note: { at: [0.5, 4.9], text: "Multiples of 4:", anchor: "start" } }, { note: { at: [1, 4], text: "4", big: true } }, { note: { at: [2.3, 4], text: "8", big: true } }, { note: { at: [3.6, 4], text: "12", big: true } }, { note: { at: [4.9, 4], text: "16", big: true } }, { note: { at: [6.2, 4], text: "20", big: true } }, { note: { at: [7.5, 4], text: "24", big: true } }, { note: { at: [8.8, 4], text: "28", big: true } }, { note: { at: [10.1, 4], text: "32", big: true } }, { note: { at: [11.4, 4], text: "36", big: true } }, { note: { at: [12.7, 4], text: "40", big: true } }, { note: { at: [13.65, 4], text: "…" } }] },
      { say: { vi: "Các bội của 6 là 6, 12, 18, 24, …", en: "The multiples of 6 are 6, 12, 18, 24, …" }, show: [{ note: { at: [0.5, 2.4], text: "Multiples of 6:", anchor: "start" } }, { note: { at: [1, 1.5], text: "6", big: true } }, { note: { at: [2.3, 1.5], text: "12", big: true } }, { note: { at: [3.6, 1.5], text: "18", big: true } }, { note: { at: [4.9, 1.5], text: "24", big: true } }, { note: { at: [6.2, 1.5], text: "30", big: true } }, { note: { at: [7.5, 1.5], text: "36", big: true } }, { note: { at: [8.8, 1.5], text: "42", big: true } }, { note: { at: [9.75, 1.5], text: "…" } }] },
      { say: { vi: "12, 24 và 36 có trong cả hai dãy. Chúng là bội chung của 4 và 6.", en: "12, 24 and 36 are in both lists. They are common multiples of 4 and 6." }, show: [{ circle: { at: [3.6, 4], r: 0.42, color: "b" } }, { circle: { at: [7.5, 4], r: 0.42, color: "b" } }, { circle: { at: [11.4, 4], r: 0.42, color: "b" } }, { circle: { at: [2.3, 1.5], r: 0.42, color: "b" } }, { circle: { at: [4.9, 1.5], r: 0.42, color: "b" } }, { circle: { at: [7.5, 1.5], r: 0.42, color: "b" } }, { calc: "Common multiples of 4 and 6:  12, 24, 36, …" }] },
      { say: { vi: "12 là số nhỏ nhất vừa là bội của 4 vừa là bội của 6: đó là bội chung nhỏ nhất (LCM).", en: "12 is the smallest number that is a multiple of both 4 and 6: it is the lowest common multiple (LCM)." }, show: [{ circle: { at: [3.6, 4], r: 0.42, color: "b", fill: "f" } }, { circle: { at: [2.3, 1.5], r: 0.42, color: "b", fill: "f" } }, { calc: "LCM of 4 and 6 = 12" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.3", at: 2, page: 17,
    title: { vi: "Ví dụ mẫu 1.6: BCNN của 6 và 10", en: "Worked example 1.6: the lowest common multiple of 6 and 10" },
    graph: { x: [0, 14], y: [0, 3], plain: true, equal: true, h: 111 },
    steps: [
      { say: { vi: "Liệt kê các bội của 6.", en: "List the multiples of 6." }, show: [{ note: { at: [0.5, 2.4], text: "Multiples of 6:", anchor: "start" } }, { note: { at: [2, 1.3], text: "6", big: true } }, { note: { at: [3.9, 1.3], text: "12", big: true } }, { note: { at: [5.8, 1.3], text: "18", big: true } }, { note: { at: [7.7, 1.3], text: "24", big: true } }, { note: { at: [9.6, 1.3], text: "30", big: true } }, { note: { at: [11.5, 1.3], text: "36", big: true } }, { note: { at: [12.9, 1.3], text: "…" } }] },
      { say: { vi: "Bội của 10 có chữ số tận cùng là 0. Dò trong dãy để tìm số tận cùng bằng 0.", en: "The last digit of a multiple of 10 is 0. Look along the list for a number that ends in 0." }, show: [{ circle: { at: [9.6, 1.3], r: 0.5, color: "b" } }] },
      { say: { vi: "30 là bội đầu tiên của 6 đồng thời là bội của 10, nên nó là BCNN.", en: "30 is the first multiple of 6 that is also a multiple of 10, so it must be the LCM." }, show: [{ circle: { at: [9.6, 1.3], r: 0.5, color: "b", fill: "f" } }, { calc: "30 = 6 × 5  30 = 10 × 3" }, { calc: "LCM of 6 and 10 = 30" }] }
    ]
  },
  // ---- 1.4 Highest common factors ----
  {
    book: "7", unit: 1, sec: "1.4", at: 0, page: 19,
    title: { vi: "Ước chung và ước chung lớn nhất của 18 và 27", en: "Common factors and the highest common factor of 18 and 27" },
    graph: { x: [0, 11], y: [0, 5.6], plain: true, equal: true, h: 265 },
    steps: [
      { say: { vi: "Tìm các ước của 18 theo cặp: 18 = 1 × 18 hoặc 2 × 9 hoặc 3 × 6.", en: "Find the factors of 18 in pairs: 18 = 1 × 18 or 2 × 9 or 3 × 6." }, show: [{ note: { at: [0.5, 4.9], text: "Factors of 18:", anchor: "start" } }, { note: { at: [1.6, 4], text: "1", big: true } }, { note: { at: [3.1, 4], text: "2", big: true } }, { note: { at: [4.6, 4], text: "3", big: true } }, { note: { at: [6.1, 4], text: "6", big: true } }, { note: { at: [7.6, 4], text: "9", big: true } }, { note: { at: [9.1, 4], text: "18", big: true } }, { calc: "18 = 1 × 18  or  2 × 9  or  3 × 6" }] },
      { say: { vi: "Các ước của 27 là 1, 3, 9 và 27.", en: "The factors of 27 are 1, 3, 9 and 27." }, show: [{ note: { at: [0.5, 2.4], text: "Factors of 27:", anchor: "start" } }, { note: { at: [1.6, 1.5], text: "1", big: true } }, { note: { at: [3.1, 1.5], text: "3", big: true } }, { note: { at: [4.6, 1.5], text: "9", big: true } }, { note: { at: [6.1, 1.5], text: "27", big: true } }] },
      { say: { vi: "1, 3 và 9 có trong cả hai dãy: chúng là ước chung của 18 và 27.", en: "1, 3 and 9 are in both lists: they are the common factors of 18 and 27." }, show: [{ circle: { at: [1.6, 4], r: 0.42, color: "b" } }, { circle: { at: [4.6, 4], r: 0.42, color: "b" } }, { circle: { at: [7.6, 4], r: 0.42, color: "b" } }, { circle: { at: [1.6, 1.5], r: 0.42, color: "b" } }, { circle: { at: [3.1, 1.5], r: 0.42, color: "b" } }, { circle: { at: [4.6, 1.5], r: 0.42, color: "b" } }, { calc: "Common factors of 18 and 27:  1, 3, 9" }] },
      { say: { vi: "9 là ước lớn nhất của cả 18 và 27: đó là ước chung lớn nhất (HCF).", en: "9 is the largest factor of both 18 and 27: it is the highest common factor (HCF)." }, show: [{ circle: { at: [7.6, 4], r: 0.42, color: "b", fill: "f" } }, { circle: { at: [4.6, 1.5], r: 0.42, color: "b", fill: "f" } }, { calc: "HCF of 18 and 27 = 9" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.4", at: 2, page: 19,
    title: { vi: "Ví dụ mẫu 1.7: ƯCLN của 28 và 42", en: "Worked example 1.7: the highest common factor of 28 and 42" },
    graph: { x: [0, 11], y: [0, 5.6], plain: true, equal: true, h: 265 },
    steps: [
      { say: { vi: "Tìm các cặp số tự nhiên có tích bằng 28.", en: "Find pairs of whole numbers that have a product of 28." }, show: [{ calc: "28 = 1 × 28  28 = 2 × 14  28 = 4 × 7" }] },
      { say: { vi: "Mọi số trong các cặp đó đều là ước của 28.", en: "Every number in those pairs is a factor of 28." }, show: [{ note: { at: [0.5, 4.9], text: "Factors of 28:", anchor: "start" } }, { note: { at: [1, 4], text: "1", big: true } }, { note: { at: [2.3, 4], text: "2", big: true } }, { note: { at: [3.6, 4], text: "4", big: true } }, { note: { at: [4.9, 4], text: "7", big: true } }, { note: { at: [6.2, 4], text: "14", big: true } }, { note: { at: [7.5, 4], text: "28", big: true } }] },
      { say: { vi: "Tìm các cặp số tự nhiên có tích bằng 42.", en: "Find pairs of whole numbers that have a product of 42." }, show: [{ calc: "42 = 1 × 42 = 2 × 21 = 3 × 14 = 6 × 7" }] },
      { say: { vi: "Vậy đây là các ước của 42.", en: "So these are the factors of 42." }, show: [{ note: { at: [0.5, 2.4], text: "Factors of 42:", anchor: "start" } }, { note: { at: [1, 1.5], text: "1", big: true } }, { note: { at: [2.3, 1.5], text: "2", big: true } }, { note: { at: [3.6, 1.5], text: "3", big: true } }, { note: { at: [4.9, 1.5], text: "6", big: true } }, { note: { at: [6.2, 1.5], text: "7", big: true } }, { note: { at: [7.5, 1.5], text: "14", big: true } }, { note: { at: [8.8, 1.5], text: "21", big: true } }, { note: { at: [10.1, 1.5], text: "42", big: true } }] },
      { say: { vi: "Các ước chung có trong cả hai dãy: 1, 2, 7 và 14.", en: "The common factors are in both of the lists: 1, 2, 7 and 14." }, show: [{ circle: { at: [1, 4], r: 0.42, color: "b" } }, { circle: { at: [2.3, 4], r: 0.42, color: "b" } }, { circle: { at: [4.9, 4], r: 0.42, color: "b" } }, { circle: { at: [6.2, 4], r: 0.42, color: "b" } }, { circle: { at: [1, 1.5], r: 0.42, color: "b" } }, { circle: { at: [2.3, 1.5], r: 0.42, color: "b" } }, { circle: { at: [6.2, 1.5], r: 0.42, color: "b" } }, { circle: { at: [7.5, 1.5], r: 0.42, color: "b" } }, { calc: "Common factors:  1, 2, 7, 14" }] },
      { say: { vi: "Ước chung lớn nhất của 28 và 42 là 14.", en: "The highest common factor of 28 and 42 is 14." }, show: [{ circle: { at: [6.2, 4], r: 0.42, color: "b", fill: "f" } }, { circle: { at: [7.5, 1.5], r: 0.42, color: "b", fill: "f" } }, { calc: "HCF of 28 and 42 = 14" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.4", at: 3, page: 20,
    title: { vi: "Ví dụ mẫu 1.8: dùng ƯCLN để rút gọn 16/40", en: "Worked example 1.8: using the HCF to simplify 16/40" },
    steps: [
      { say: { vi: "a) Tìm ƯCLN của 16 và 40. Bắt đầu từ các ước của 16.", en: "a) Find the HCF of 16 and 40. Start with the factors of 16." }, show: [{ calc: "Factors of 16:  1, 2, 4, 8, 16" }] },
      { say: { vi: "Số lớn nhất trong dãy này mà là ước của 40 là 8.", en: "The largest number in this list that is a factor of 40 is 8." }, show: [{ calc: "Factors of 16:  1, 2, 4, 8, 16" }, { calc: "8 × 5 = 40" }] },
      { say: { vi: "Vậy ƯCLN của 16 và 40 là 8.", en: "So the HCF of 16 and 40 is 8." }, show: [{ calc: "HCF of 16 and 40 = 8" }] },
      { say: { vi: "b) Để viết 16/40 gọn nhất, chia cả 16 và 40 cho ƯCLN của chúng là 8.", en: "b) To write 16/40 as simply as possible, divide both 16 and 40 by their HCF, 8." }, show: [{ calc: "16 ÷ 8 = 2" }, { calc: "40 ÷ 8 = 5" }] },
      { say: { vi: "Phân số không rút gọn được nữa.", en: "The fraction cannot be simplified any more." }, show: [{ calc: "16/40 = 2/5" }] }
    ]
  },
  // ---- 1.5 Tests for divisibility ----
  {
    book: "7", unit: 1, sec: "1.5", at: 0, page: 22,
    title: { vi: "Thử chia hết với số 87 654", en: "Testing 87 654 for divisibility" },
    graph: { x: [0, 10], y: [0, 2.8], plain: true, equal: true, h: 146 },
    steps: [
      { say: { vi: "Chia hết cho 2? Xem chữ số cuối: phải là 0, 2, 4, 6 hoặc 8. Chữ số cuối là 4.", en: "Divisible by 2? Look at the last digit: it must be 0, 2, 4, 6 or 8. The last digit is 4." }, show: [{ note: { at: [2.9, 1.9], text: "8", big: true } }, { note: { at: [3.8, 1.9], text: "7", big: true } }, { note: { at: [5, 1.9], text: "6", big: true } }, { note: { at: [5.9, 1.9], text: "5", big: true } }, { note: { at: [6.8, 1.9], text: "4", big: true } }, { circle: { at: [6.8, 1.9], r: 0.42, color: "b" } }, { calc: "87 654 is divisible by 2" }] },
      { say: { vi: "Chia hết cho 5 hoặc 10? Chữ số cuối phải là 0 hoặc 5 (với 10 thì phải là 0). Ở đây là 4.", en: "Divisible by 5 or by 10? The last digit must be 0 or 5 (for 10 it must be 0). It is 4." }, show: [{ calc: "87 654 is not divisible by 5" }, { calc: "87 654 is not divisible by 10" }] },
      { say: { vi: "Chia hết cho 3 hoặc 9? Cộng các chữ số. 30 là bội của 3 nhưng không là bội của 9.", en: "Divisible by 3 or by 9? Add the digits. 30 is a multiple of 3 but not of 9." }, show: [{ calc: "8 + 7 + 6 + 5 + 4 = 30  30 = 10 × 3" }, { calc: "divisible by 3,  not divisible by 9" }] },
      { say: { vi: "Chia hết cho 4? Xem số tạo bởi hai chữ số cuối.", en: "Divisible by 4? Look at the number formed by the last two digits." }, show: [{ seg: { from: [5.55, 1.25], to: [7.2, 1.25], color: "c" } }, { note: { at: [8.3, 1.25], text: "54", color: "c" } }, { calc: "54 ÷ 4 = 13 r 2" }, { calc: "87 654 is not divisible by 4" }] },
      { say: { vi: "Chia hết cho 8? Xem số tạo bởi ba chữ số cuối.", en: "Divisible by 8? Look at the number formed by the last three digits." }, show: [{ seg: { from: [4.65, 0.65], to: [7.2, 0.65], color: "d" } }, { note: { at: [8.3, 0.65], text: "654", color: "d" } }, { calc: "654 ÷ 8 = 81 r 6" }, { calc: "87 654 is not divisible by 8" }] },
      { say: { vi: "Chia hết cho 6? Một số chia hết cho 6 khi nó chia hết cho cả 2 và 3.", en: "Divisible by 6? A number is divisible by 6 when it is divisible by 2 and by 3." }, show: [{ calc: "divisible by 2 and by 3" }, { calc: "87 654 is divisible by 6" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.5", at: 5, page: 22,
    title: { vi: "Thử chia hết cho 7 với số 87 654", en: "Testing 87 654 for divisibility by 7" },
    graph: { x: [0, 10], y: [0, 2.8], plain: true, equal: true, h: 146 },
    steps: [
      { say: { vi: "Bắt đầu với số 87 654.", en: "Start with 87 654." }, show: [{ note: { at: [2.9, 1.9], text: "8", big: true } }, { note: { at: [3.8, 1.9], text: "7", big: true } }, { note: { at: [5, 1.9], text: "6", big: true } }, { note: { at: [5.9, 1.9], text: "5", big: true } }, { note: { at: [6.8, 1.9], text: "4", big: true } }] },
      { say: { vi: "Bỏ chữ số cuối là 4, còn lại 8765.", en: "Remove the last digit, 4, to leave 8765." }, show: [{ poly: { pts: [[6.35, 1.3], [6.35, 2.5]], open: true, dash: true, color: "b" } }, { circle: { at: [6.8, 1.9], r: 0.4, color: "b" } }, { note: { at: [4.4, 0.7], text: "8765", color: "c" } }, { note: { at: [6.8, 0.7], text: "4", color: "b" } }] },
      { say: { vi: "Lấy 8765 trừ đi hai lần chữ số cuối.", en: "Subtract twice the last digit from 8765." }, show: [{ calc: "8765 − 2 × 4 = 8765 − 8 = 8757" }] },
      { say: { vi: "Nếu số này chia hết cho 7 thì số ban đầu cũng vậy. Chia 8757 cho 7: không có dư.", en: "If this number is divisible by 7, so is the original number. Divide 8757 by 7: there is no remainder." }, show: [{ calc: "8757 ÷ 7 = 1251  with no remainder" }] },
      { say: { vi: "Vậy 87 654 chia hết cho 7.", en: "So 87 654 is divisible by 7." }, show: [{ calc: "8757 is divisible by 7" }, { calc: "87 654 is divisible by 7" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.5", at: 4, page: 23,
    title: { vi: "Ví dụ mẫu 1.9: tìm chữ số còn thiếu của *7 258", en: "Worked example 1.9: the missing digit of *7 258" },
    graph: { x: [0, 10], y: [0, 2.8], plain: true, equal: true, h: 146 },
    steps: [
      { say: { vi: "a i) Chia hết cho 6 nghĩa là bội của cả 2 và 3. Chữ số cuối là 8 nên số này chia hết cho 2.", en: "a i) Divisible by 6 means a multiple of 2 and of 3. The last digit is 8, so the number is divisible by 2." }, show: [{ note: { at: [2.9, 1.9], text: "*", big: true, color: "b" } }, { note: { at: [3.8, 1.9], text: "7", big: true } }, { note: { at: [5, 1.9], text: "2", big: true } }, { note: { at: [5.9, 1.9], text: "5", big: true } }, { note: { at: [6.8, 1.9], text: "8", big: true } }, { circle: { at: [6.8, 1.9], r: 0.42, color: "h" } }] },
      { say: { vi: "Cộng các chữ số. Để là bội của 3 thì * + 22 phải là 24, 27 hoặc 30, nên có ba giá trị có thể.", en: "Add the digits. For a multiple of 3, * + 22 must be 24, 27 or 30, so there are three possible values." }, show: [{ calc: "* + 7 + 2 + 5 + 8 = * + 22" }, { calc: "* is 2 or 5 or 8" }] },
      { say: { vi: "a ii) Chia hết cho 11: cộng riêng các chữ số ở vị trí lẻ và ở vị trí chẵn, đếm từ bên phải.", en: "a ii) Divisible by 11: add the odd digits and the even digits separately, counting from the right." }, show: [{ seg: { from: [6.5, 1.3], to: [7.1, 1.3], color: "c" } }, { seg: { from: [4.7, 1.3], to: [5.3, 1.3], color: "c" } }, { seg: { from: [2.6, 1.3], to: [3.2, 1.3], color: "c" } }, { seg: { from: [5.6, 1.3], to: [6.2, 1.3], color: "d" } }, { seg: { from: [3.5, 1.3], to: [4.1, 1.3], color: "d" } }, { note: { at: [8.5, 2.2], text: "odd digits", color: "c" } }, { note: { at: [8.5, 1.6], text: "even digits", color: "d" } }, { calc: "odd digits:  8 + 2 + * = 10 + *" }, { calc: "even digits:  5 + 7 = 12" }] },
      { say: { vi: "Khi * = 2 thì hiệu của 10 + * và 12 bằng 0, nên 27 258 chia hết cho 11.", en: "When * = 2 the difference between 10 + * and 12 is zero, so 27 258 is divisible by 11." }, show: [{ calc: "* = 2:   10 + 2 = 12  12 − 12 = 0" }, { calc: "27 258 is divisible by 11" }] },
      { say: { vi: "b) Một số chia hết cho 66 khi nó chia hết cho cả 6 và 11. Chỉ có * = 2 thoả mãn cả hai.", en: "b) A number is divisible by 66 when it is divisible by 6 and by 11. Only * = 2 is in both answers." }, show: [{ calc: "divisible by 6:  * = 2, 5 or 8" }, { calc: "divisible by 11:  * = 2" }, { calc: "divisible by 66 only when * = 2" }] }
    ]
  },
  // ---- 1.6 Square roots and cube roots ----
  {
    book: "7", unit: 1, sec: "1.6", at: 1, page: 26,
    title: { vi: "Số chính phương, căn bậc hai và Ví dụ mẫu 1.10", en: "Square numbers, square roots and Worked example 1.10" },
    table: { x: [1, 2, 3, 4, 5], y: [1, 4, 9, 16, 25], xName: "n", yName: "n²", given: [] },
    steps: [
      { say: { vi: "Nhân một số tự nhiên với chính nó thì được số chính phương.", en: "Multiply a whole number by itself to get a square number." }, show: [{ cells: [0, 1, 2] }, { calc: "1 × 1 = 1  2 × 2 = 4  3 × 3 = 9" }] },
      { say: { vi: "Các số chính phương là 1, 4, 9, 16, 25, … Số mũ 2 chỉ bình phương: 4² đọc là '4 bình phương'.", en: "The square numbers are 1, 4, 9, 16, 25, … An index of 2 shows a square: 4² is read as '4 squared'." }, show: [{ cells: [3, 4] }, { calc: "4 × 4 = 4² = 16  5 × 5 = 5² = 25" }] },
      { say: { vi: "4² = 16 tương đương với 4 = √16: 4 là căn bậc hai của 16.", en: "4² = 16 is equivalent to 4 = √16: 4 is the square root of 16." }, show: [{ calc: "4² = 16" }, { calc: "4 = √16" }] },
      { say: { vi: "Ví dụ mẫu 1.10: tính √100 − √81. Trước hết tìm hai số chính phương.", en: "Worked example 1.10: work out √100 − √81. First find the two square numbers." }, show: [{ calc: "10² = 10 × 10 = 100   and   9² = 81" }, { calc: "So √100 = 10   and   √81 = 9" }] },
      { say: { vi: "Bây giờ thực hiện phép trừ.", en: "Now subtract." }, show: [{ calc: "√100 − √81 = 10 − 9 = 1" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.6", at: 2, page: 27,
    title: { vi: "Số lập phương, căn bậc ba và Ví dụ mẫu 1.11", en: "Cube numbers, cube roots and Worked example 1.11" },
    table: { x: [1, 2, 3], y: [1, 8, 27], xName: "n", yName: "n³", given: [] },
    steps: [
      { say: { vi: "Nhân ba thừa số giống nhau thì được số lập phương.", en: "Multiply three of the same number to get a cube number." }, show: [{ cells: [0, 1, 2] }, { calc: "1 × 1 × 1 = 1  2 × 2 × 2 = 8  3 × 3 × 3 = 27" }] },
      { say: { vi: "Số mũ 3 chỉ lập phương: 2³ đọc là '2 lập phương'. 2 là căn bậc ba của 8.", en: "An index of 3 shows a cube: 2³ is read as '2 cubed'. 2 is the cube root of 8." }, show: [{ calc: "2³ = 8" }, { calc: "2 = ∛8" }] },
      { say: { vi: "Ví dụ mẫu 1.11: tính √64 ÷ ∛64. 64 là số chính phương.", en: "Worked example 1.11: work out √64 ÷ ∛64. 64 is a square number." }, show: [{ calc: "8² = 64   and so   √64 = 8" }] },
      { say: { vi: "64 cũng là số lập phương.", en: "64 is also a cube number." }, show: [{ calc: "8² = 64   and so   √64 = 8" }, { calc: "4³ = 64   and so   ∛64 = 4" }] },
      { say: { vi: "Do đó lấy 8 chia cho 4.", en: "Hence divide 8 by 4." }, show: [{ calc: "√64 ÷ ∛64 = 8 ÷ 4 = 2" }] }
    ]
  },
  {
    book: "7", unit: 1, sec: "1.6", at: 3, page: 27,
    title: { vi: "Ví dụ mẫu 1.12: ước lượng √79 và √215", en: "Worked example 1.12: estimating √79 and √215" },
    graph: { x: [0, 35], y: [0, 10], plain: true, equal: true, h: 149 },
    steps: [
      { say: { vi: "a) 79 không phải số chính phương. Tìm hai số chính phương ở hai bên nó: 8² = 64 và 9² = 81.", en: "a) 79 is not a square number. Find the square numbers on each side of it: 8² = 64 and 9² = 81." }, show: [{ poly: { pts: [[2, 7.2], [21, 7.2]], open: true } }, { poly: { pts: [[3, 7.4], [3, 7]], open: true } }, { poly: { pts: [[4, 7.4], [4, 7]], open: true } }, { poly: { pts: [[5, 7.4], [5, 7]], open: true } }, { poly: { pts: [[6, 7.4], [6, 7]], open: true } }, { poly: { pts: [[7, 7.4], [7, 7]], open: true } }, { poly: { pts: [[8, 7.4], [8, 7]], open: true } }, { poly: { pts: [[9, 7.4], [9, 7]], open: true } }, { poly: { pts: [[10, 7.4], [10, 7]], open: true } }, { poly: { pts: [[11, 7.4], [11, 7]], open: true } }, { poly: { pts: [[12, 7.4], [12, 7]], open: true } }, { poly: { pts: [[13, 7.4], [13, 7]], open: true } }, { poly: { pts: [[14, 7.4], [14, 7]], open: true } }, { poly: { pts: [[15, 7.4], [15, 7]], open: true } }, { poly: { pts: [[16, 7.4], [16, 7]], open: true } }, { poly: { pts: [[17, 7.4], [17, 7]], open: true } }, { poly: { pts: [[18, 7.4], [18, 7]], open: true } }, { poly: { pts: [[19, 7.4], [19, 7]], open: true } }, { poly: { pts: [[20, 7.4], [20, 7]], open: true } }, { poly: { pts: [[3, 7.75], [3, 6.65]], open: true } }, { note: { at: [3, 5.85], text: "64" } }, { note: { at: [3, 8.5], text: "8² = 64" } }, { poly: { pts: [[20, 7.75], [20, 6.65]], open: true } }, { note: { at: [20, 5.85], text: "81" } }, { note: { at: [20, 8.5], text: "9² = 81" } }, { calc: "8² = 64   and   9² = 81" }] },
      { say: { vi: "79 nằm giữa 64 và 81 nên √79 nằm giữa 8 và 9.", en: "79 is between 64 and 81, so √79 is between 8 and 9." }, show: [{ point: { at: [18, 7.2], color: "b" } }, { note: { at: [18, 5.85], text: "79", color: "b" } }, { calc: "64 < 79 < 81" }, { calc: "√79 is between 8 and 9" }] },
      { say: { vi: "79 gần 81 hơn nhiều so với 64, nên 9 là số nguyên gần √79 nhất.", en: "79 is much closer to 81 than to 64, so 9 is the closest integer to √79." }, show: [{ calc: "9 is the closest integer to √79" }] },
      { say: { vi: "b) Với √215, dùng 14² = 196 và 15² = 225.", en: "b) For √215 use 14² = 196 and 15² = 225." }, show: [{ poly: { pts: [[2, 2.6], [33, 2.6]], open: true } }, { poly: { pts: [[3, 2.8], [3, 2.4]], open: true } }, { poly: { pts: [[4, 2.8], [4, 2.4]], open: true } }, { poly: { pts: [[5, 2.8], [5, 2.4]], open: true } }, { poly: { pts: [[6, 2.8], [6, 2.4]], open: true } }, { poly: { pts: [[7, 2.8], [7, 2.4]], open: true } }, { poly: { pts: [[8, 2.8], [8, 2.4]], open: true } }, { poly: { pts: [[9, 2.8], [9, 2.4]], open: true } }, { poly: { pts: [[10, 2.8], [10, 2.4]], open: true } }, { poly: { pts: [[11, 2.8], [11, 2.4]], open: true } }, { poly: { pts: [[12, 2.8], [12, 2.4]], open: true } }, { poly: { pts: [[13, 2.8], [13, 2.4]], open: true } }, { poly: { pts: [[14, 2.8], [14, 2.4]], open: true } }, { poly: { pts: [[15, 2.8], [15, 2.4]], open: true } }, { poly: { pts: [[16, 2.8], [16, 2.4]], open: true } }, { poly: { pts: [[17, 2.8], [17, 2.4]], open: true } }, { poly: { pts: [[18, 2.8], [18, 2.4]], open: true } }, { poly: { pts: [[19, 2.8], [19, 2.4]], open: true } }, { poly: { pts: [[20, 2.8], [20, 2.4]], open: true } }, { poly: { pts: [[21, 2.8], [21, 2.4]], open: true } }, { poly: { pts: [[22, 2.8], [22, 2.4]], open: true } }, { poly: { pts: [[23, 2.8], [23, 2.4]], open: true } }, { poly: { pts: [[24, 2.8], [24, 2.4]], open: true } }, { poly: { pts: [[25, 2.8], [25, 2.4]], open: true } }, { poly: { pts: [[26, 2.8], [26, 2.4]], open: true } }, { poly: { pts: [[27, 2.8], [27, 2.4]], open: true } }, { poly: { pts: [[28, 2.8], [28, 2.4]], open: true } }, { poly: { pts: [[29, 2.8], [29, 2.4]], open: true } }, { poly: { pts: [[30, 2.8], [30, 2.4]], open: true } }, { poly: { pts: [[31, 2.8], [31, 2.4]], open: true } }, { poly: { pts: [[32, 2.8], [32, 2.4]], open: true } }, { poly: { pts: [[3, 3.15], [3, 2.05]], open: true } }, { note: { at: [3, 1.25], text: "196" } }, { note: { at: [3, 3.9], text: "14² = 196" } }, { poly: { pts: [[32, 3.15], [32, 2.05]], open: true } }, { note: { at: [32, 1.25], text: "225" } }, { note: { at: [32, 3.9], text: "15² = 225" } }, { calc: "14² = 196   and   15² = 225" }] },
      { say: { vi: "215 nằm giữa 196 và 225, nên √215 nằm giữa 14 và 15.", en: "215 is between 196 and 225, and so √215 is between 14 and 15." }, show: [{ point: { at: [22, 2.6], color: "b" } }, { note: { at: [22, 1.25], text: "215", color: "b" } }, { calc: "196 < 215 < 225" }, { calc: "√215 is between 14 and 15" }] }
    ]
  }
);
