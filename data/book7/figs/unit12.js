// 📖 Book figures of Unit 12 "Ratio and proportion" (Learner's Book 7, pages 246–261), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 12.1 Simplifying ratios ----
  {
    book: "7", unit: 12, sec: "12.1", at: 0, page: 248,
    title: { vi: "Chuỗi hạt: tỉ số hạt đỏ so với hạt vàng", en: "A necklace: the ratio of red beads to yellow beads" },
    graph: { x: [0, 16], y: [0.6, 9], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Chuỗi hạt này có hai hạt đỏ và sáu hạt vàng.", en: "In this necklace there are two red beads and six yellow beads." }, show: [
        { curve: { pts: [[1, 8.5], [1.7, 7.9], [2.5, 7.35], [3.2, 7.05]], color: "h" } }, { curve: { pts: [[12.8, 7.05], [13.5, 7.35], [14.3, 7.9], [15, 8.5]], color: "h" } },
        { circle: { at: [3.8, 7], r: 0.6, fill: "#e53935", solid: true } }, { circle: { at: [5, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [6.2, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [7.4, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [8.6, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [9.8, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [11, 7], r: 0.6, fill: "#fdd835", solid: true } }, { circle: { at: [12.2, 7], r: 0.6, fill: "#e53935", solid: true } }
      ] },
      { say: { vi: "Tỉ số hạt đỏ so với hạt vàng viết là 2 : 6, đọc là “hai so với sáu”.", en: "You can write the ratio of red beads to yellow beads as 2 : 6. You say ‘two to six’." }, show: [{ note: { at: [8, 5.3], text: "red : yellow" } }, { note: { at: [8, 4.4], text: "2 : 6", big: true } }] },
      { say: { vi: "Cứ một hạt đỏ thì có ba hạt vàng. Ước chung lớn nhất của 2 và 6 là 2, nên chia cả hai số cho 2: tỉ số rút gọn là 1 : 3.", en: "For every one red bead there are three yellow beads. The highest common factor of 2 and 6 is 2, so divide both numbers by 2: the ratio simplifies to 1 : 3." }, show: [{ arrow: { from: [7.1, 4.0], to: [7.3, 2.1], bend: -12 } }, { arrow: { from: [8.9, 4.0], to: [8.7, 2.1], bend: 12 } }, { note: { at: [6.0, 3.0], text: "÷2", color: "b" } }, { note: { at: [10.0, 3.0], text: "÷2", color: "b" } }, { note: { at: [8, 1.5], text: "1 : 3", big: true } }] },
      { say: { vi: "1 : 3 là tỉ số ở dạng tối giản. Tỉ số tối giản không được chứa số thập phân hay phân số.", en: "1 : 3 is the ratio in its simplest form. A ratio in its simplest form must not contain any decimals or fractions." }, show: [{ calc: "2 : 6 = 1 : 3" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.1", at: 1, page: 248,
    title: { vi: "Ví dụ mẫu 12.1a: ô xanh dương và ô xanh lá", en: "Worked example 12.1a: blue squares and green squares" },
    graph: { x: [-0.2, 10.2], y: [-4.5, 2.25], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Hình chữ nhật gồm các ô vuông xanh dương (blue) và xanh lá (green).", en: "The rectangle is made up of blue squares and green squares." }, show: [
        { rect: { from: [0, 1], to: [1, 2], fill: "#29b6f6", solid: true } }, { rect: { from: [1, 1], to: [2, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [2, 1], to: [3, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [3, 1], to: [4, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [4, 1], to: [5, 2], fill: "#29b6f6", solid: true } }, { rect: { from: [5, 1], to: [6, 2], fill: "#29b6f6", solid: true } }, { rect: { from: [6, 1], to: [7, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [7, 1], to: [8, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [8, 1], to: [9, 2], fill: "#8bc34a", solid: true } }, { rect: { from: [9, 1], to: [10, 2], fill: "#29b6f6", solid: true } },
        { rect: { from: [0, 0], to: [1, 1], fill: "#29b6f6", solid: true } }, { rect: { from: [1, 0], to: [2, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [2, 0], to: [3, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [3, 0], to: [4, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [4, 0], to: [5, 1], fill: "#29b6f6", solid: true } }, { rect: { from: [5, 0], to: [6, 1], fill: "#29b6f6", solid: true } }, { rect: { from: [6, 0], to: [7, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [7, 0], to: [8, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [8, 0], to: [9, 1], fill: "#8bc34a", solid: true } }, { rect: { from: [9, 0], to: [10, 1], fill: "#29b6f6", solid: true } }
      ] },
      { say: { vi: "i) Đếm: có 8 ô xanh dương và 12 ô xanh lá.", en: "i) Count: there are eight blue squares and 12 green squares in the rectangle." }, show: [{ note: { at: [5, -0.6], text: "blue : green" } }, { note: { at: [5, -1.45], text: "8 : 12", big: true } }, { calc: "blue : green = 8 : 12" }] },
      { say: { vi: "ii) Ước chung lớn nhất của 8 và 12 là 4, nên chia cả hai số cho 4.", en: "ii) The highest common factor of 8 and 12 is 4, so divide both numbers by 4." }, show: [{ arrow: { from: [4.2, -1.8], to: [4.4, -3.4], bend: -12 } }, { arrow: { from: [5.8, -1.8], to: [5.6, -3.4], bend: 12 } }, { note: { at: [3.3, -2.6], text: "÷4", color: "b" } }, { note: { at: [6.7, -2.6], text: "÷4", color: "b" } }, { note: { at: [5, -3.9], text: "2 : 3", big: true } }, { calc: "8 : 12 = 2 : 3" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.1", at: 1, page: 250,
    title: { vi: "Cách viết của Zara: 4 : 6 ở dạng tối giản", en: "How Zara writes 4 : 6 in its simplest form" },
    graph: { x: [0, 20], y: [3.6, 10], plain: true, h: 215 },
    steps: [
      { say: { vi: "Zara viết tỉ số 4 : 6 ở dạng tối giản. Ước chung lớn nhất của 4 và 6 là 2.", en: "Zara writes the ratio 4 : 6 in its simplest form. The highest common factor of 4 and 6 is 2." }, show: [{ note: { at: [5, 9.0], text: "4 : 6", big: true } }] },
      { say: { vi: "Chia cả hai số cho 2.", en: "Divide both numbers by 2." }, show: [{ arrow: { from: [4.1, 8.6], to: [4.3, 5.6], bend: -14 } }, { arrow: { from: [5.9, 8.6], to: [5.7, 5.6], bend: 14 } }, { note: { at: [2.9, 7.1], text: "÷2", color: "b" } }, { note: { at: [7.1, 7.1], text: "÷2", color: "b" } }, { note: { at: [5, 5.0], text: "2 : 3", big: true } }] },
      { say: { vi: "2 : 3 đã là dạng tối giản. Không được rút gọn tiếp thành 1 : 1.5, vì tỉ số đó chứa số thập phân nên KHÔNG phải dạng tối giản.", en: "The ratio 2 : 3 is in its simplest form. You cannot simplify it to 1 : 1.5, as this contains a decimal and so is NOT in its simplest form." }, show: [{ arrow: { from: [7.4, 5.0], to: [11.6, 5.0], dash: true, color: "h" } }, { note: { at: [14.5, 5.0], text: "1 : 1.5", big: true, color: "h" } }, { seg: { from: [12.4, 4.3], to: [16.6, 5.7] } }, { note: { at: [14.5, 6.6], text: "contains a decimal", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.1", at: 3, page: 249,
    title: { vi: "Ví dụ mẫu 12.1b: mô hình ô tô cao 6 cm, ô tô thật cao 160 cm", en: "Worked example 12.1b: a model car 6 cm high, the real car 160 cm high" },
    graph: { x: [0, 20], y: [2.2, 10.6], plain: true, h: 265 },
    steps: [
      { say: { vi: "Trước hết viết hai chiều cao theo đúng thứ tự: mô hình trước, ô tô thật sau.", en: "Start by writing the two heights in the correct order, model car : real car." }, show: [{ note: { at: [10, 10.0], text: "model car : real car" } }, { note: { at: [10, 9.0], text: "6 cm : 160 cm", big: true } }] },
      { say: { vi: "Hai đơn vị giống nhau nên có thể bỏ đơn vị.", en: "As the units are the same, you can ignore them." }, show: [{ note: { at: [10, 6.8], text: "6 : 160", big: true } }] },
      { say: { vi: "Ước chung lớn nhất của 6 và 160 là 2, nên chia cả hai số cho 2.", en: "The highest common factor of 6 and 160 is 2, so divide both numbers by 2." }, show: [{ arrow: { from: [8.7, 6.4], to: [9.0, 3.6], bend: -14 } }, { arrow: { from: [11.3, 6.4], to: [11.0, 3.6], bend: 14 } }, { note: { at: [7.5, 5.0], text: "÷2", color: "b" } }, { note: { at: [12.5, 5.0], text: "÷2", color: "b" } }, { note: { at: [10, 3.0], text: "3 : 80", big: true } }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.1", at: 4, page: 251,
    title: { vi: "Bài tập 12.1, câu 10: sơn xanh của ai đậm hơn?", en: "Exercise 12.1, question 10: who has the darker blue paint?" },
    graph: { x: [0, 14], y: [0.6, 5.9], plain: true, equal: true, h: 215 },
    steps: [
      { say: { vi: "Bryn pha các hộp sơn trắng với sơn xanh theo tỉ số 1 : 2.", en: "Bryn mixes tins of white paint with blue paint in the ratio 1 : 2." }, show: [{ note: { at: [0.3, 4.4], text: "Bryn  1 : 2", anchor: "start" } }, { rect: { from: [6.4, 3.8], to: [7.3, 5.0] } }, { rect: { from: [8.4, 3.8], to: [9.3, 5.0], fill: "#1e88e5", solid: true } }, { rect: { from: [9.9, 3.8], to: [10.8, 5.0], fill: "#1e88e5", solid: true } }] },
      { say: { vi: "Alun pha sơn trắng với sơn xanh theo tỉ số 2 : 3.", en: "Alun mixes tins of white paint with blue paint in the ratio 2 : 3." }, show: [{ note: { at: [0.3, 2.1], text: "Alun  2 : 3", anchor: "start" } }, { rect: { from: [4.9, 1.5], to: [5.8, 2.7] } }, { rect: { from: [6.4, 1.5], to: [7.3, 2.7] } }, { rect: { from: [8.4, 1.5], to: [9.3, 2.7], fill: "#1e88e5", solid: true } }, { rect: { from: [9.9, 1.5], to: [10.8, 2.7], fill: "#1e88e5", solid: true } }, { rect: { from: [11.4, 1.5], to: [12.3, 2.7], fill: "#1e88e5", solid: true } }] },
      { say: { vi: "Đến lượt em: sơn xanh của ai đậm hơn, Bryn hay Alun? Hãy nghĩ ra vài cách khác nhau để trả lời, rồi chọn cách em thích nhất.", en: "Your turn: who has the darker blue paint, Bryn or Alun? Think of different methods you could use, then decide which is your favourite." }, show: [] }
    ]
  },
  // ---- 12.2 Sharing in a ratio ----
  {
    book: "7", unit: 12, sec: "12.2", at: 0, page: 253,
    title: { vi: "Sally và Bob mua chung ô tô $15 000", en: "Sally and Bob buy a car for $15 000" },
    graph: { x: [0, 20], y: [4.2, 10.6], plain: true, h: 215 },
    steps: [
      { say: { vi: "Sally và Bob mua một ô tô giá $15 000. Sally trả $10 000, Bob trả $5000. Viết số tiền mỗi người trả thành một tỉ số.", en: "Sally and Bob buy a car for $15 000. Sally pays $10 000 and Bob pays $5000. Write the amounts they paid as a ratio." }, show: [{ note: { at: [10, 10.0], text: "Sally : Bob" } }, { note: { at: [10, 9.0], text: "10 000 : 5000", big: true } }] },
      { say: { vi: "Ước chung lớn nhất của 10 000 và 5000 là 5000, nên chia cả hai số cho 5000.", en: "The highest common factor of 10 000 and 5000 is 5000, so you divide by 5000 to simplify the ratio." }, show: [{ arrow: { from: [7.3, 8.6], to: [8.9, 5.9], bend: -16 } }, { arrow: { from: [12.7, 8.6], to: [11.1, 5.9], bend: 16 } }, { note: { at: [5.6, 7.2], text: "÷5000", color: "b" } }, { note: { at: [14.4, 7.2], text: "÷5000", color: "b" } }, { note: { at: [10, 5.3], text: "2 : 1", big: true } }] },
      { say: { vi: "Vậy Sally trả gấp đôi Bob. Năm năm sau họ bán xe được $9000: để công bằng, Sally cũng phải nhận gấp đôi Bob.", en: "So Sally paid twice as much as Bob. Five years later they sell the car for $9000: to be fair, Sally should get twice as much as him." }, show: [{ calc: "Sally : Bob = 2 : 1" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.2", at: 2, page: 253,
    title: { vi: "Ví dụ mẫu 12.2: chia $9000 theo tỉ số 2 : 1", en: "Worked example 12.2: sharing $9000 in the ratio 2 : 1" },
    graph: { x: [-0.2, 3.2], y: [0.2, 3.8], plain: true, h: 200 },
    steps: [
      { say: { vi: "Chia $9000 cho Sally và Bob theo tỉ số 2 : 1. Cộng các số trong tỉ số để biết tổng số phần.", en: "Share $9000 between Sally and Bob in the ratio 2 : 1. Add the numbers in the ratio to find the total number of parts." }, show: [{ note: { at: [1, 3.3], text: "Sally" } }, { note: { at: [2.5, 3.3], text: "Bob" } }, { rect: { from: [0, 1.8], to: [1, 2.8], fill: "c" } }, { rect: { from: [1, 1.8], to: [2, 2.8], fill: "c" } }, { rect: { from: [2, 1.8], to: [3, 2.8], fill: "b" } }, { calc: "Total number of parts:  2 + 1 = 3" }] },
      { say: { vi: "Lấy số tiền cần chia chia cho tổng số phần để biết giá trị của một phần.", en: "Divide the amount to be shared by the total number of parts to find the value of one part." }, show: [{ note: { at: [0.5, 2.3], text: "$3000" } }, { note: { at: [1.5, 2.3], text: "$3000" } }, { note: { at: [2.5, 2.3], text: "$3000" } }, { calc: "Value of one part:  $9000 ÷ 3 = $3000" }] },
      { say: { vi: "Nhân với 2 để có phần của Sally.", en: "Multiply by 2 to get Sally's share." }, show: [{ seg: { from: [0.04, 1.45], to: [1.96, 1.45], color: "c" } }, { note: { at: [1, 0.8], text: "$6000", big: true, color: "c" } }, { calc: "Sally gets:  $3000 × 2 = $6000" }] },
      { say: { vi: "Nhân với 1 để có phần của Bob.", en: "Multiply by 1 to get Bob's share." }, show: [{ seg: { from: [2.04, 1.45], to: [2.96, 1.45], color: "b" } }, { note: { at: [2.5, 0.8], text: "$3000", big: true, color: "b" } }, { calc: "Bob gets:  $3000 × 1 = $3000" }] },
      { say: { vi: "Kiểm tra: tổng hai phần phải bằng số tiền ban đầu.", en: "Check: the two shares must add up to the amount you started with." }, show: [{ calc: "Check:  $6000 + $3000 = $9000 ✓" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.2", at: 3, page: 255,
    title: { vi: "Bài tập 12.2, câu 4: bài làm của Lily", en: "Exercise 12.2, question 4: Lily's homework" },
    steps: [
      { say: { vi: "Raine và Abella chia nhau trả hoá đơn tiền điện $72 theo tỉ số 5 : 4. Mỗi người trả bao nhiêu?", en: "Raine and Abella share an electricity bill in the ratio 5 : 4. The electricity bill is $72. How much does each of them pay?" }, show: [{ calc: "Raine : Abella = 5 : 4" }] },
      { say: { vi: "Lily bắt đầu bằng tổng số phần.", en: "Lily starts with the total number of parts." }, show: [{ calc: "Total number of parts:  5 + 4 = 9" }] },
      { say: { vi: "Rồi tìm giá trị của một phần.", en: "Then she finds the value of one part." }, show: [{ calc: "Total number of parts:  5 + 4 = 9" }, { calc: "Value of one part:  $72 ÷ 9 = $8" }] },
      { say: { vi: "Đến lượt em: chép lại và làm nốt bài của Lily. Nhớ viết thêm bước kiểm tra (Check).", en: "Your turn: copy and complete Lily's solution. Make sure you include a check." }, show: [{ calc: "Total number of parts:  5 + 4 = 9" }, { calc: "Value of one part:  $72 ÷ 9 = $8" }, { calc: "Raine pays:  5 × $8 = □" }, { calc: "Abella pays:  4 × $8 = □" }, { calc: "Check:" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.2", at: 4, page: 256,
    title: { vi: "Bài tập 12.2, câu 7: bài làm của Rafina", en: "Exercise 12.2, question 7: Rafina's homework" },
    steps: [
      { say: { vi: "Brad và Lola mua một bức tranh giá $120: Brad trả $80, Lola trả $40. Sau đó họ bán được $630. Mỗi người nên nhận bao nhiêu?", en: "Brad and Lola buy a painting for $120. Brad pays $80 and Lola pays $40. They later sell the painting for $630. How much should each of them get?" }, show: [{ calc: "Ratio for Brad : Lola is 80 : 40" }] },
      { say: { vi: "Rafina cộng hai số của tỉ số để có tổng số phần.", en: "Rafina adds the two numbers in the ratio to get the total number of parts." }, show: [{ calc: "Total number of parts:  80 + 40 = 120" }] },
      { say: { vi: "Giá trị của một phần là một số thập phân.", en: "The value of one part is a decimal." }, show: [{ calc: "Value of one part:  $630 ÷ 120 = 5.25" }] },
      { say: { vi: "Rồi nhân để tìm phần của mỗi người, và kiểm tra.", en: "Then she multiplies to find each share, and checks." }, show: [{ calc: "Brad gets:  $80 × 5.25 = $420" }, { calc: "Lola gets:  $40 × 5.25 = $210" }, { calc: "Check:  $420 + $210 = $630 ✓" }] },
      { say: { vi: "Rafina làm đúng, nhưng các phép tính khá khó và bạn ấy phải dùng máy tính. Đến lượt em: Rafina có thể thêm bước nào để phép tính dễ hơn? Hãy viết lại lời giải mà không dùng máy tính.", en: "Rafina has got the answer correct, but some of her calculations were quite difficult and she had to use a calculator. Your turn: what extra step could she add to make them easier? Rewrite the solution without a calculator." }, show: [{ calc: "Ratio for Brad : Lola is 80 : 40" }, { calc: "Total number of parts:  80 + 40 = 120" }, { calc: "Value of one part:  $630 ÷ 120 = 5.25" }, { calc: "Brad gets:  $80 × 5.25 = $420" }, { calc: "Lola gets:  $40 × 5.25 = $210" }] }
    ]
  },
  // ---- 12.3 Using direct proportion ----
  {
    book: "7", unit: 12, sec: "12.3", at: 0, page: 257,
    title: { vi: "Tỉ lệ thuận: gấp đôi và một nửa", en: "Direct proportion: twice as much and half as much" },
    graph: { x: [0, 20], y: [0.4, 8], plain: true, h: 250 },
    steps: [
      { say: { vi: "Một gói gạo giá $3.25.", en: "One packet of rice costs $3.25." }, show: [{ rect: { from: [1, 5.6], to: [3.2, 7.2], fill: "f" } }, { note: { at: [2.1, 4.9], text: "$3.25" } }] },
      { say: { vi: "Hai gói gạo thì giá gấp đôi (twice as much).", en: "So two packets of rice cost twice as much." }, show: [{ arrow: { from: [4.0, 6.4], to: [9.2, 6.4], label: "× 2" } }, { rect: { from: [10, 5.6], to: [12.2, 7.2], fill: "f" } }, { rect: { from: [12.5, 5.6], to: [14.7, 7.2], fill: "f" } }, { note: { at: [12.35, 4.9], text: "2 × $3.25 = $6.50" } }, { calc: "2 × $3.25 = $6.50" }] },
      { say: { vi: "Sáu vé xem hoà nhạc giá $120.", en: "Six tickets to a concert cost $120." }, show: [{ rect: { from: [1, 1.9], to: [2, 3.1], fill: "d" } }, { rect: { from: [2.1, 1.9], to: [3.1, 3.1], fill: "d" } }, { rect: { from: [3.2, 1.9], to: [4.2, 3.1], fill: "d" } }, { rect: { from: [4.3, 1.9], to: [5.3, 3.1], fill: "d" } }, { rect: { from: [5.4, 1.9], to: [6.4, 3.1], fill: "d" } }, { rect: { from: [6.5, 1.9], to: [7.5, 3.1], fill: "d" } }, { note: { at: [4.25, 1.2], text: "$120" } }] },
      { say: { vi: "Ba vé thì giá bằng một nửa (half as much).", en: "So three tickets cost half as much." }, show: [{ arrow: { from: [8.2, 2.5], to: [11.4, 2.5], label: "÷ 2" } }, { rect: { from: [12.2, 1.9], to: [13.2, 3.1], fill: "d" } }, { rect: { from: [13.3, 1.9], to: [14.3, 3.1], fill: "d" } }, { rect: { from: [14.4, 1.9], to: [15.4, 3.1], fill: "d" } }, { note: { at: [13.8, 1.2], text: "$120 ÷ 2 = $60" } }, { calc: "$120 ÷ 2 = $60" }] },
      { say: { vi: "Hai đại lượng tỉ lệ thuận (direct proportion) khi tỉ số của chúng giữ nguyên lúc chúng tăng hay giảm.", en: "Two quantities are in direct proportion when their ratio stays the same as the quantities increase or decrease." }, show: [] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.3", at: 1, page: 259,
    title: { vi: "Bài tập 12.3, câu 7: cách của Jamila và cách của Xun", en: "Exercise 12.3, question 7: Jamila's method and Xun's method" },
    grid: { rows: [["People", 6, 1, 24, 9], ["Rice (g)", 450, 75, 1800, 675]], head: 0, side: true, hide: [[1, 2], [1, 3], [1, 4]] },
    steps: [
      { say: { vi: "Một công thức dùng 450 gam gạo cho sáu người. Cần bao nhiêu gạo cho 24 người? Cho chín người?", en: "A recipe uses 450 grams of rice for six people. How much rice is needed for 24 people? For nine people?" }, show: [{ hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Jamila dùng phương pháp về đơn vị (unitary method): trước hết tìm lượng gạo cho một người.", en: "Jamila uses the unitary method: first she finds the rice for one person." }, show: [{ reveal: [[1, 2]] }, { calc: "Jamila:  450 ÷ 6 = 75 grams" }] },
      { say: { vi: "Rồi Jamila nhân lên cho 24 người và cho chín người.", en: "Then Jamila multiplies up for 24 people and for nine people." }, show: [{ reveal: [[1, 3], [1, 4]] }, { calc: "Jamila:  24 × 75 = 1800 grams or 1.8 kilograms" }, { calc: "Jamila:  9 × 75 = 675 grams" }] },
      { say: { vi: "Xun dùng cách gộp dần (build-up method). 24 người gấp bốn lần sáu người, nên cần gấp bốn lần gạo.", en: "Xun uses a build-up method. 24 people need four times as much, as 6 × 4 = 24." }, show: [{ hl: [[0, 3], [1, 3]] }, { calc: "Xun:  6 × 4 = 24" }, { calc: "Xun:  4 × 450 = 1800 grams or 1.8 kilograms" }] },
      { say: { vi: "Với chín người, Xun tìm lượng gạo cho ba người rồi cộng vào lượng gạo của sáu người.", en: "For nine people, Xun finds the rice for three people and adds it to the rice for six people." }, show: [{ hl: [[0, 4], [1, 4]] }, { calc: "Xun:  three people need 450 ÷ 2 = 225 grams" }, { calc: "Xun:  nine people need 450 + 225 = 675 grams" }] },
      { say: { vi: "Hai cách cho cùng đáp số. Đến lượt em: nếu có máy tính em chọn cách nào? Nếu không có máy tính thì sao? Vì sao?", en: "Both methods give the same answers. Your turn: if you were using a calculator, which method would you choose? And if you didn't have a calculator? Explain why." }, show: [] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.3", at: 2, page: 258,
    title: { vi: "Ví dụ mẫu 12.3a: ba quyển sách giá $12, mười quyển giá bao nhiêu?", en: "Worked example 12.3a: three books cost $12, what do 10 books cost?" },
    graph: { x: [0, 20], y: [0.3, 9], plain: true, h: 280 },
    steps: [
      { say: { vi: "Ba quyển sách giá $12.", en: "Three books cost $12." }, show: [{ rect: { from: [1, 7], to: [2, 8.4], fill: "g" } }, { rect: { from: [2.3, 7], to: [3.3, 8.4], fill: "g" } }, { rect: { from: [3.6, 7], to: [4.6, 8.4], fill: "g" } }, { note: { at: [5.4, 7.7], text: "3 books:  $12", anchor: "start" } }] },
      { say: { vi: "Trước hết tìm giá của một quyển: lấy tổng số tiền chia cho 3.", en: "First, work out the cost of one book by dividing the total cost of the books by 3." }, show: [{ arrow: { from: [1.5, 6.7], to: [1.5, 5.9] } }, { note: { at: [2.2, 6.3], text: "÷ 3", anchor: "start", color: "b" } }, { rect: { from: [1, 4.2], to: [2, 5.6], fill: "g" } }, { note: { at: [5.4, 4.9], text: "1 book:  $12 ÷ 3 = $4", anchor: "start" } }, { calc: "$12 ÷ 3 = $4" }] },
      { say: { vi: "Rồi tìm giá của 10 quyển: nhân giá một quyển với 10.", en: "Now work out the cost of 10 books by multiplying the cost of one book by 10." }, show: [{ arrow: { from: [1.5, 3.9], to: [1.5, 3.1] } }, { note: { at: [2.2, 3.5], text: "× 10", anchor: "start", color: "b" } }, { rect: { from: [1, 1.4], to: [2, 2.8], fill: "g" } }, { rect: { from: [2.3, 1.4], to: [3.3, 2.8], fill: "g" } }, { rect: { from: [3.6, 1.4], to: [4.6, 2.8], fill: "g" } }, { rect: { from: [4.9, 1.4], to: [5.9, 2.8], fill: "g" } }, { rect: { from: [6.2, 1.4], to: [7.2, 2.8], fill: "g" } }, { rect: { from: [7.5, 1.4], to: [8.5, 2.8], fill: "g" } }, { rect: { from: [8.8, 1.4], to: [9.8, 2.8], fill: "g" } }, { rect: { from: [10.1, 1.4], to: [11.1, 2.8], fill: "g" } }, { rect: { from: [11.4, 1.4], to: [12.4, 2.8], fill: "g" } }, { rect: { from: [12.7, 1.4], to: [13.7, 2.8], fill: "g" } }, { note: { at: [1, 0.75], text: "10 books:  10 × $4 = $40", anchor: "start" } }, { calc: "10 × $4 = $40" }] },
      { say: { vi: "Cách làm này gọi là phương pháp về đơn vị (unitary method): tìm giá của MỘT quyển, rồi dùng nó để tìm giá của 10 quyển.", en: "This is called the unitary method, because you find the cost of ONE book, then use this to find the cost of 10 books." }, show: [{ calc: "$12 ÷ 3 = $4" }, { calc: "10 × $4 = $40" }] }
    ]
  },
  {
    book: "7", unit: 12, sec: "12.3", at: 3, page: 258,
    title: { vi: "Ví dụ mẫu 12.3b: trứng cho 36 cái bánh cupcake", en: "Worked example 12.3b: eggs for 36 cupcakes" },
    grid: { rows: [["Cupcakes", 12, 36], ["Eggs", 2, 6]], head: 0, side: true, hide: [[1, 2]] },
    steps: [
      { say: { vi: "Một công thức dùng hai quả trứng để làm 12 bánh cupcake. Cần bao nhiêu trứng để làm 36 bánh?", en: "A recipe uses two eggs to make 12 cupcakes. How many eggs are needed to make 36 cupcakes?" }, show: [{ hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "36 bánh gấp 3 lần 12 bánh: phải nhân cả công thức với 3.", en: "36 cupcakes is 3 times 12 cupcakes: you need to multiply the recipe by 3." }, show: [{ hl: [[0, 1], [0, 2]] }, { calc: "36 ÷ 12 = 3" }] },
      { say: { vi: "Vậy nhân số trứng với 3.", en: "So, multiply the number of eggs by 3." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 1], [1, 2]] }, { calc: "2 × 3 = 6 eggs" }] }
    ]
  }
);
