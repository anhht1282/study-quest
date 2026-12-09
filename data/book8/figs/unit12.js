// 📖 Book figures of Unit 12 "Ratio and proportion" (Learner's Book 8, pages 257–274), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 12.1 Simplifying ratios ----
  {
    book: "8", unit: 12, sec: "12.1", at: 1, page: 258,
    title: { vi: "Công thức bột bánh: rút gọn 0.5 kg : 250 g", en: "Pastry recipe: simplifying 0.5 kg : 250 g" },
    graph: { x: [0, 20], y: [1.6, 10], plain: true, h: 270 },
    steps: [
      { say: { vi: "Công thức cần 0.5 kg bột và 250 g bơ. Tỉ số bột : bơ là 0.5 kg : 250 g.", en: "The recipe uses 0.5 kg of flour and 250 g of butter. The ratio of flour to butter is 0.5 kg : 250 g." }, show: [{ note: { at: [5, 9.1], text: "0.5 kg : 250 g", big: true } }] },
      { say: { vi: "Trước khi rút gọn phải đưa về cùng đơn vị: 0.5 kg = 500 g. Cùng đơn vị rồi thì không cần viết đơn vị nữa.", en: "Before you simplify, write both quantities in the same units: 0.5 kg = 500 g. When the units are the same you do not need to write them." }, show: [{ note: { at: [5, 7.7], text: "500 g : 250 g", big: true } }, { note: { at: [5, 6.1], text: "500 : 250", big: true } }] },
      { say: { vi: "Chia cả hai số cho ước chung lớn nhất là 250: tỉ số rút gọn là 2 : 1.", en: "Divide both numbers by the highest common factor, 250: the ratio simplifies to 2 : 1." }, show: [{ arrow: { from: [3.1, 5.8], to: [3.9, 3.5], bend: -16 } }, { arrow: { from: [6.9, 5.8], to: [6.1, 3.5], bend: 16 } }, { note: { at: [1.9, 4.6], text: "÷250", color: "b" } }, { note: { at: [8.1, 4.6], text: "÷250", color: "b" } }, { note: { at: [5, 3.1], text: "2 : 1", big: true } }] },
      { say: { vi: "Chưa thấy ước chung lớn nhất? Cứ chia dần cho các ước chung: chia 10, chia 5, rồi chia 5 nữa. Kết quả vẫn là 2 : 1.", en: "Cannot see the highest common factor? Divide by common factors in stages: by 10, by 5, then by 5 again. You get the same answer, 2 : 1." }, show: [
        { seg: { from: [10.6, 2.0], to: [10.6, 9.6], dash: true, color: "#99a" } },
        { note: { at: [15.5, 9.1], text: "500 : 250", big: true } },
        { arrow: { from: [13.6, 8.8], to: [14.0, 7.3], bend: -10 } }, { arrow: { from: [17.4, 8.8], to: [17.0, 7.3], bend: 10 } }, { note: { at: [12.6, 8.0], text: "÷10", color: "b" } }, { note: { at: [18.4, 8.0], text: "÷10", color: "b" } },
        { note: { at: [15.5, 6.9], text: "50 : 25", big: true } },
        { arrow: { from: [13.9, 6.6], to: [14.2, 5.1], bend: -10 } }, { arrow: { from: [17.1, 6.6], to: [16.8, 5.1], bend: 10 } }, { note: { at: [12.9, 5.8], text: "÷5", color: "b" } }, { note: { at: [18.1, 5.8], text: "÷5", color: "b" } },
        { note: { at: [15.5, 4.7], text: "10 : 5", big: true } },
        { arrow: { from: [14.1, 4.4], to: [14.4, 2.9], bend: -10 } }, { arrow: { from: [16.9, 4.4], to: [16.6, 2.9], bend: 10 } }, { note: { at: [13.1, 3.6], text: "÷5", color: "b" } }, { note: { at: [17.9, 3.6], text: "÷5", color: "b" } },
        { note: { at: [15.5, 2.5], text: "2 : 1", big: true } }
      ] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.1", at: 2, page: 259,
    title: { vi: "Ví dụ mẫu 12.1: rút gọn ba tỉ số", en: "Worked example 12.1: simplifying three ratios" },
    graph: { x: [0, 32], y: [2.2, 10], plain: true, h: 235 },
    steps: [
      { say: { vi: "Rút gọn các tỉ số: a) 12 : 20, b) 12 : 30 : 24, c) 2 m : 50 cm.", en: "Simplify these ratios: a) 12 : 20, b) 12 : 30 : 24, c) 2 m : 50 cm." }, show: [{ note: { at: [0.8, 6.4], text: "a", big: true, color: "c" } }, { note: { at: [5.2, 6.4], text: "12 : 20", big: true } }, { note: { at: [10.6, 6.4], text: "b", big: true, color: "c" } }, { note: { at: [16.4, 6.4], text: "12 : 30 : 24", big: true } }, { note: { at: [22.4, 8.9], text: "c", big: true, color: "c" } }, { note: { at: [27, 8.9], text: "2 m : 50 cm", big: true } }] },
      { say: { vi: "a) Ước chung lớn nhất của 12 và 20 là 4, nên chia cả hai số cho 4.", en: "a) The highest common factor of 12 and 20 is 4, so divide both numbers by 4." }, show: [{ arrow: { from: [3.2, 6.0], to: [4.0, 3.9], bend: -14 } }, { arrow: { from: [7.2, 6.0], to: [6.4, 3.9], bend: 14 } }, { note: { at: [2.3, 4.8], text: "÷4", color: "b" } }, { note: { at: [8.1, 4.8], text: "÷4", color: "b" } }, { note: { at: [5.2, 3.1], text: "3 : 5", big: true } }] },
      { say: { vi: "b) Ước chung lớn nhất của 12, 30 và 24 là 6. Phải chia CẢ BA số cho 6.", en: "b) The highest common factor of 12, 30 and 24 is 6. Divide ALL THREE numbers by 6." }, show: [{ arrow: { from: [13.2, 6.0], to: [14.2, 3.9], bend: -14 } }, { arrow: { from: [16.4, 5.9], to: [16.4, 4.0] } }, { arrow: { from: [19.6, 6.0], to: [18.6, 3.9], bend: 14 } }, { note: { at: [12.3, 4.8], text: "÷6", color: "b" } }, { note: { at: [17.3, 4.8], text: "÷6", color: "b" } }, { note: { at: [20.5, 4.8], text: "÷6", color: "b" } }, { note: { at: [16.4, 3.1], text: "2 : 5 : 4", big: true } }] },
      { say: { vi: "c) Khác đơn vị! Trước hết đổi 2 mét thành 200 xăng-ti-mét.", en: "c) Different units! First change 2 metres into 200 centimetres." }, show: [{ note: { at: [27, 6.4], text: "200 : 50", big: true } }] },
      { say: { vi: "Ước chung lớn nhất của 200 và 50 là 50, nên chia cả hai số cho 50.", en: "The highest common factor of 200 and 50 is 50, so divide both numbers by 50." }, show: [{ arrow: { from: [24.7, 6.0], to: [25.7, 3.9], bend: -14 } }, { arrow: { from: [29.3, 6.0], to: [28.3, 3.9], bend: 14 } }, { note: { at: [23.5, 4.8], text: "÷50", color: "b" } }, { note: { at: [30.5, 4.8], text: "÷50", color: "b" } }, { note: { at: [27, 3.1], text: "4 : 1", big: true } }] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.1", at: 3, page: 262,
    title: { vi: "Cách của Jed: tỉ số có số thập phân", en: "Jed's method: ratios with decimals" },
    graph: { x: [0, 20], y: [1.7, 10], plain: true, h: 265 },
    steps: [
      { say: { vi: "Jed cần rút gọn hai tỉ số có số thập phân: a) 1.5 : 2 và b) 0.8 : 3.6.", en: "Jed has to simplify two ratios with decimals: a) 1.5 : 2 and b) 0.8 : 3.6." }, show: [{ note: { at: [1.2, 8.6], text: "a", big: true, color: "c" } }, { note: { at: [5.4, 8.6], text: "1.5 : 2", big: true } }, { note: { at: [11.2, 8.6], text: "b", big: true, color: "c" } }, { note: { at: [15.4, 8.6], text: "0.8 : 3.6", big: true } }] },
      { say: { vi: "a) Bước đầu: nhân cả hai số với 10 để hết dấu thập phân.", en: "a) First step: multiply both numbers by 10 to get rid of the decimal." }, show: [{ arrow: { from: [3.9, 8.2], to: [3.9, 6.0], bend: -14 } }, { arrow: { from: [6.9, 8.2], to: [6.9, 6.0], bend: 14 } }, { note: { at: [2.6, 7.1], text: "×10", color: "b" } }, { note: { at: [8.2, 7.1], text: "×10", color: "b" } }, { note: { at: [5.4, 5.6], text: "15 : 20", big: true } }] },
      { say: { vi: "Bây giờ là số nguyên: chia cả hai cho ước chung lớn nhất là 5.", en: "Now they are whole numbers: divide both by the highest common factor, 5." }, show: [{ arrow: { from: [3.9, 5.2], to: [3.9, 3.0], bend: -14 } }, { arrow: { from: [6.9, 5.2], to: [6.9, 3.0], bend: 14 } }, { note: { at: [2.7, 4.1], text: "÷5", color: "b" } }, { note: { at: [8.1, 4.1], text: "÷5", color: "b" } }, { note: { at: [5.4, 2.6], text: "3 : 4", big: true } }] },
      { say: { vi: "b) Làm tương tự: nhân cả hai số với 10.", en: "b) In the same way: multiply both numbers by 10." }, show: [{ arrow: { from: [13.7, 8.2], to: [13.7, 6.0], bend: -14 } }, { arrow: { from: [17.1, 8.2], to: [17.1, 6.0], bend: 14 } }, { note: { at: [12.4, 7.1], text: "×10", color: "b" } }, { note: { at: [18.4, 7.1], text: "×10", color: "b" } }, { note: { at: [15.4, 5.6], text: "8 : 36", big: true } }] },
      { say: { vi: "Rồi chia cả hai cho ước chung lớn nhất là 4.", en: "Then divide both by the highest common factor, 4." }, show: [{ arrow: { from: [13.7, 5.2], to: [13.7, 3.0], bend: -14 } }, { arrow: { from: [17.1, 5.2], to: [17.1, 3.0], bend: 14 } }, { note: { at: [12.5, 4.1], text: "÷4", color: "b" } }, { note: { at: [18.3, 4.1], text: "÷4", color: "b" } }, { note: { at: [15.4, 2.6], text: "2 : 9", big: true } }] }
    ]
  },
  // ---- 12.2 Sharing in a ratio ----
  {
    book: "8", unit: 12, sec: "12.2", at: 0, page: 263,
    title: { vi: "Mua chung bức tranh $600", en: "Buying a $600 painting together" },
    graph: { x: [-0.2, 6.2], y: [0, 5], plain: true, h: 235 },
    steps: [
      { say: { vi: "Zara, Sofia và Marcus mua một bức tranh giá $600. Zara trả $200, Sofia $300, Marcus $100.", en: "Zara, Sofia and Marcus buy a painting for $600. Zara pays $200, Sofia pays $300 and Marcus pays $100." }, show: [{ note: { at: [1, 4.4], text: "Zara" } }, { note: { at: [3.5, 4.4], text: "Sofia" } }, { note: { at: [5.5, 4.4], text: "Marcus" } }, { rect: { from: [0, 3.1], to: [2, 4], fill: "c", label: "$200" } }, { rect: { from: [2, 3.1], to: [5, 4], fill: "d", label: "$300" } }, { rect: { from: [5, 3.1], to: [6, 4], fill: "b", label: "$100" } }] },
      { say: { vi: "Viết số tiền mỗi bạn trả thành một tỉ số.", en: "Write the amounts they pay as a ratio." }, show: [{ calc: "Zara : Sofia : Marcus" }, { calc: "200 : 300 : 100" }] },
      { say: { vi: "Rút gọn tỉ số bằng cách chia cả ba số cho 100.", en: "Simplify the ratio by dividing all three numbers by 100." }, show: [{ calc: "200 : 300 : 100" }, { calc: "2 : 3 : 1" }] },
      { say: { vi: "Zara trả gấp đôi Marcus, Sofia trả gấp ba Marcus. Tất cả có 2 + 3 + 1 = 6 phần bằng nhau.", en: "Zara paid twice as much as Marcus, and Sofia three times as much. There are 2 + 3 + 1 = 6 equal parts in total." }, show: [{ rect: { from: [0, 1.1], to: [1, 2], fill: "c" } }, { rect: { from: [1, 1.1], to: [2, 2], fill: "c" } }, { rect: { from: [2, 1.1], to: [3, 2], fill: "d" } }, { rect: { from: [3, 1.1], to: [4, 2], fill: "d" } }, { rect: { from: [4, 1.1], to: [5, 2], fill: "d" } }, { rect: { from: [5, 1.1], to: [6, 2], fill: "b" } }, { note: { at: [1, 0.5], text: "2", big: true, color: "c" } }, { note: { at: [2, 0.5], text: ":", big: true } }, { note: { at: [3.5, 0.5], text: "3", big: true, color: "d" } }, { note: { at: [5, 0.5], text: ":", big: true } }, { note: { at: [5.5, 0.5], text: "1", big: true, color: "b" } }, { calc: "2 + 3 + 1 = 6" }] },
      { say: { vi: "Khi bán bức tranh, để công bằng, họ chia tiền theo đúng tỉ số 2 : 3 : 1 đó.", en: "When they sell the painting, to be fair they share the money in the same ratio 2 : 3 : 1." }, show: [{ calc: "Zara : Sofia : Marcus = 2 : 3 : 1" }] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.2", at: 2, page: 264,
    title: { vi: "Ví dụ mẫu 12.2: chia $840 theo tỉ số 2 : 3 : 1", en: "Worked example 12.2: sharing $840 in the ratio 2 : 3 : 1" },
    graph: { x: [-0.2, 6.2], y: [0, 4.2], plain: true, h: 215 },
    steps: [
      { say: { vi: "Chia $840 cho Alan, Bob và Chris theo tỉ số 2 : 3 : 1. Bước 1: cộng các số trong tỉ số để biết tổng số phần.", en: "Share $840 between Alan, Bob and Chris in the ratio 2 : 3 : 1. Step 1: add the numbers in the ratio to find the total number of parts." }, show: [{ note: { at: [1, 3.3], text: "Alan" } }, { note: { at: [3.5, 3.3], text: "Bob" } }, { note: { at: [5.5, 3.3], text: "Chris" } }, { rect: { from: [0, 1.8], to: [1, 2.8], fill: "c" } }, { rect: { from: [1, 1.8], to: [2, 2.8], fill: "c" } }, { rect: { from: [2, 1.8], to: [3, 2.8], fill: "d" } }, { rect: { from: [3, 1.8], to: [4, 2.8], fill: "d" } }, { rect: { from: [4, 1.8], to: [5, 2.8], fill: "d" } }, { rect: { from: [5, 1.8], to: [6, 2.8], fill: "b" } }, { calc: "2 + 3 + 1 = 6" }] },
      { say: { vi: "Bước 2: lấy số tiền chia cho tổng số phần để biết giá trị của một phần.", en: "Step 2: divide the amount by the total number of parts to find the value of one part." }, show: [{ note: { at: [0.5, 2.3], text: "$140" } }, { note: { at: [1.5, 2.3], text: "$140" } }, { note: { at: [2.5, 2.3], text: "$140" } }, { note: { at: [3.5, 2.3], text: "$140" } }, { note: { at: [4.5, 2.3], text: "$140" } }, { note: { at: [5.5, 2.3], text: "$140" } }, { calc: "840 ÷ 6 = 140" }] },
      { say: { vi: "Bước 3: nhân để tìm phần của từng người. Alan có 2 phần.", en: "Step 3: use multiplication to work out each share. Alan has 2 parts." }, show: [{ seg: { from: [0.06, 1.45], to: [1.94, 1.45], color: "c" } }, { note: { at: [1, 0.8], text: "$280", big: true, color: "c" } }, { calc: "Alan:  2 × 140 = $280" }] },
      { say: { vi: "Bob có 3 phần.", en: "Bob has 3 parts." }, show: [{ seg: { from: [2.06, 1.45], to: [4.94, 1.45], color: "d" } }, { note: { at: [3.5, 0.8], text: "$420", big: true, color: "d" } }, { calc: "Bob:  3 × 140 = $420" }] },
      { say: { vi: "Chris có 1 phần. Nhớ viết tên mỗi người bên cạnh số tiền của họ.", en: "Chris has 1 part. Remember to write the name of the person with each amount." }, show: [{ seg: { from: [5.06, 1.45], to: [5.94, 1.45], color: "b" } }, { note: { at: [5.5, 0.8], text: "$140", big: true, color: "b" } }, { calc: "Chris:  1 × 140 = $140" }] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.2", at: 3, page: 266,
    title: { vi: "Bài làm của Zara: chia $2520 theo tuổi 6, 9 và 15", en: "Zara's homework: sharing $2520 by the ages 6, 9 and 15" },
    grid: { rows: [["Age", 6, 9, 15], ["Gets", "$504", "$756", "$1260"]], head: 0, side: true, hide: [[1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Bà để lại $2520 chia cho ba cháu theo tỉ số tuổi của các cháu: 6, 9 và 15 tuổi.", en: "A grandmother leaves $2520 to be shared among her grandchildren in the ratio of their ages: 6, 9 and 15 years old." }, show: [{ calc: "6 : 9 : 15" }] },
      { say: { vi: "Tổng số phần.", en: "The total number of parts." }, show: [{ calc: "6 + 9 + 15 = 30" }] },
      { say: { vi: "Giá trị của một phần.", en: "The value of one part." }, show: [{ calc: "$2520 ÷ 30 = $84" }] },
      { say: { vi: "Nhân $84 với số phần của từng cháu.", en: "Multiply $84 by each child's number of parts." }, show: [{ calc: "$84 × 6 = $504" }, { calc: "$84 × 9 = $756" }, { calc: "$84 × 15 = $1260" }, { reveal: [[1, 1], [1, 2], [1, 3]] }] },
      { say: { vi: "Kiểm tra: tổng ba phần phải bằng số tiền ban đầu. Zara đúng, nhưng các phép tính khá nặng. Em có cách nào làm cho dễ tính hơn không?", en: "Check: the three shares must add up to the original amount. Zara is correct, but the calculations were hard. Can you think of a way to make them easier?" }, show: [{ hl: [[1, 1], [1, 2], [1, 3]] }, { calc: "$504 + $756 + $1260 = $2520 ✓" }] }
    ]
  },
  // ---- 12.3 Ratio and direct proportion ----
  {
    book: "8", unit: 12, sec: "12.3", at: 1, page: 270,
    title: { vi: "Hai cách của Tio và Kai: dàn hợp xướng 36 bạn", en: "Tio's and Kai's methods: a choir of 36 students" },
    graph: { x: [-0.2, 3.2], y: [0, 3.7], plain: true, h: 180 },
    steps: [
      { say: { vi: "Dàn hợp xướng có nữ và nam theo tỉ số 2 : 1, tất cả 36 bạn. Có bao nhiêu bạn nữ?", en: "A school choir is made up of girls and boys in the ratio 2 : 1. There are 36 students altogether. How many are girls?" }, show: [{ note: { at: [1, 2.75], text: "girls" } }, { note: { at: [2.5, 2.75], text: "boys" } }, { rect: { from: [0, 1.3], to: [1, 2.3], fill: "d" } }, { rect: { from: [1, 1.3], to: [2, 2.3], fill: "d" } }, { rect: { from: [2, 1.3], to: [3, 2.3], fill: "c" } }, { seg: { from: [0.03, 0.9], to: [2.97, 0.9], color: "#667" } }, { note: { at: [1.5, 0.45], text: "36" } }, { calc: "2 : 1" }] },
      { say: { vi: "Tio dùng cách “chia theo tỉ số”: tìm tổng số phần rồi giá trị một phần.", en: "Tio uses the ‘sharing in a ratio’ method: the total number of parts, then the value of one part." }, show: [{ note: { at: [0.5, 1.8], text: "12", big: true } }, { note: { at: [1.5, 1.8], text: "12", big: true } }, { note: { at: [2.5, 1.8], text: "12", big: true } }, { calc: "Tio:  2 + 1 = 3" }, { calc: "36 ÷ 3 = 12" }] },
      { say: { vi: "Nữ chiếm 2 phần.", en: "The girls are 2 parts." }, show: [{ note: { at: [1, 3.3], text: "2 × 12 = 24", color: "d" } }, { calc: "Tio:  2 × 12 = 24" }] },
      { say: { vi: "Kai dùng cách “phân số của một số”: nữ chiếm 2 trong 3 phần, tức là 2/3 dàn hợp xướng.", en: "Kai uses the ‘fraction of an amount’ method: the girls are 2 parts out of 3, which is 2/3 of the choir." }, show: [{ calc: "Kai:  2/(2 + 1) = 2/3" }] },
      { say: { vi: "Rồi tính 2/3 của 36. Hai cách cho cùng một đáp số: 24 bạn nữ.", en: "Then find 2/3 of 36. Both methods give the same answer: 24 girls." }, show: [{ calc: "Kai:  2/3 × 36 = 36 ÷ 3 × 2 = 24" }] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.3", at: 2, page: 271,
    title: { vi: "Cách của Jan: từ phân số 3/11 ra tỉ số", en: "Jan's method: from the fraction 3/11 to a ratio" },
    graph: { x: [-0.2, 11.2], y: [0, 3.3], plain: true, h: 165 },
    steps: [
      { say: { vi: "Một túi có các khối xanh dương và vàng. 3/11 số khối màu xanh dương: cứ 11 phần thì có 3 phần xanh.", en: "A bag contains blue and yellow cubes. 3/11 of the cubes are blue: 3 parts out of every 11 are blue." }, show: [{ rect: { from: [0, 1.2], to: [1, 2.2], fill: "#1e88e5", solid: true } }, { rect: { from: [1, 1.2], to: [2, 2.2], fill: "#1e88e5", solid: true } }, { rect: { from: [2, 1.2], to: [3, 2.2], fill: "#1e88e5", solid: true } }, { rect: { from: [3, 1.2], to: [4, 2.2] } }, { rect: { from: [4, 1.2], to: [5, 2.2] } }, { rect: { from: [5, 1.2], to: [6, 2.2] } }, { rect: { from: [6, 1.2], to: [7, 2.2] } }, { rect: { from: [7, 1.2], to: [8, 2.2] } }, { rect: { from: [8, 1.2], to: [9, 2.2] } }, { rect: { from: [9, 1.2], to: [10, 2.2] } }, { rect: { from: [10, 1.2], to: [11, 2.2] } }, { note: { at: [1.5, 2.7], text: "3/11" } }, { calc: "3/11" }] },
      { say: { vi: "Phần còn lại là màu vàng: lấy 1 trừ đi 3/11.", en: "The rest are yellow: subtract 3/11 from 1." }, show: [{ rect: { from: [3, 1.2], to: [4, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [4, 1.2], to: [5, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [5, 1.2], to: [6, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [6, 1.2], to: [7, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [7, 1.2], to: [8, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [8, 1.2], to: [9, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [9, 1.2], to: [10, 2.2], fill: "#f2c200", solid: true } }, { rect: { from: [10, 1.2], to: [11, 2.2], fill: "#f2c200", solid: true } }, { note: { at: [7, 2.7], text: "8/11" } }, { calc: "1 − 3/11 = 11/11 − 3/11 = 8/11" }] },
      { say: { vi: "Hai phân số cùng mẫu 11, nên tỉ số xanh : vàng chính là tỉ số hai tử số.", en: "Both fractions have the denominator 11, so the ratio blue : yellow is the ratio of the two numerators." }, show: [{ note: { at: [1.5, 0.55], text: "3", big: true } }, { note: { at: [3, 0.55], text: ":", big: true } }, { note: { at: [7, 0.55], text: "8", big: true } }, { calc: "3/11 : 8/11 = 3 : 8" }] }
    ]
  },
  {
    book: "8", unit: 12, sec: "12.3", at: 4, page: 268,
    title: { vi: "Ví dụ mẫu 12.3: hai màu sơn hồng, màu nào đậm hơn?", en: "Worked example 12.3: two shades of pink, which is darker?" },
    graph: { x: [-0.5, 35.5], y: [0, 6], plain: true, h: 255 },
    steps: [
      { say: { vi: "Perfect pink pha đỏ : trắng = 3 : 4. Cộng lại được 7 phần: 3 phần đỏ, 4 phần trắng.", en: "Perfect pink is mixed red : white = 3 : 4. That makes 7 parts: three are red, four are white." }, show: [{ note: { at: [0, 5.25], text: "Perfect pink   3 : 4", anchor: "start" } }, { rect: { from: [0, 3.7], to: [5, 4.7], fill: "#d81b60", solid: true } }, { rect: { from: [5, 3.7], to: [10, 4.7], fill: "#d81b60", solid: true } }, { rect: { from: [10, 3.7], to: [15, 4.7], fill: "#d81b60", solid: true } }, { rect: { from: [15, 3.7], to: [20, 4.7] } }, { rect: { from: [20, 3.7], to: [25, 4.7] } }, { rect: { from: [25, 3.7], to: [30, 4.7] } }, { rect: { from: [30, 3.7], to: [35, 4.7] } }, { calc: "Perfect pink:  3 + 4 = 7" }] },
      { say: { vi: "a) Vậy phần màu đỏ của Perfect pink là 3/7.", en: "a) So the fraction of Perfect pink that is red is 3/7." }, show: [{ note: { at: [35, 5.25], text: "red = 3/7", anchor: "end", color: "#b0124a" } }, { calc: "Perfect pink:  3/7" }] },
      { say: { vi: "Rose pink pha đỏ : trắng = 2 : 3. Có 5 phần, 2 phần đỏ: phần màu đỏ là 2/5.", en: "Rose pink is mixed red : white = 2 : 3. There are 5 parts and two are red: the fraction that is red is 2/5." }, show: [{ note: { at: [0, 2.75], text: "Rose pink   2 : 3", anchor: "start" } }, { rect: { from: [0, 1.2], to: [7, 2.2], fill: "#d81b60", solid: true } }, { rect: { from: [7, 1.2], to: [14, 2.2], fill: "#d81b60", solid: true } }, { rect: { from: [14, 1.2], to: [21, 2.2] } }, { rect: { from: [21, 1.2], to: [28, 2.2] } }, { rect: { from: [28, 1.2], to: [35, 2.2] } }, { note: { at: [35, 2.75], text: "red = 2/5", anchor: "end", color: "#b0124a" } }, { calc: "Rose pink:  2 + 3 = 5" }, { calc: "Rose pink:  2/5" }] },
      { say: { vi: "b) Để so sánh, quy đồng hai phân số về mẫu chung 35. Với Perfect pink: nhân cả tử và mẫu với 5.", en: "b) To compare, write both fractions with the common denominator 35. For Perfect pink: multiply top and bottom by 5." }, show: [{ note: { at: [7.5, 4.2], text: "15/35", big: true } }, { calc: "Perfect pink:  3/7 = (3 × 5)/(7 × 5) = 15/35" }] },
      { say: { vi: "Với Rose pink: nhân cả tử và mẫu với 7.", en: "For Rose pink: multiply top and bottom by 7." }, show: [{ note: { at: [7, 1.7], text: "14/35", big: true } }, { calc: "Rose pink:  2/5 = (2 × 7)/(5 × 7) = 14/35" }] },
      { say: { vi: "15 phần trên 35 nhiều hơn 14 phần trên 35: Perfect pink có tỉ lệ đỏ lớn hơn nên đậm hơn.", en: "15 parts out of 35 is more than 14 parts out of 35: Perfect pink has the greater proportion of red, so it is darker." }, show: [{ seg: { from: [15, 0.7], to: [15, 5.0], dash: true, color: "a" } }, { seg: { from: [14, 0.7], to: [14, 2.5], dash: true, color: "#667" } }, { calc: "15/35 > 14/35" }] }
    ]
  }
);
