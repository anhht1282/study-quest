// 📖 Book figures of Unit 7 "Fractions" (Learner's Book 8, pages 137–170), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 7.1 Fractions and recurring decimals ----
  {
    book: "8", unit: 7, sec: "7.1", at: 1, page: 138,
    title: { vi: "Chia tử cho mẫu: dừng lại hay lặp mãi?", en: "Divide top by bottom: does it stop or repeat?" },
    graph: { x: [0, 20], y: [0, 6], plain: true, h: 190 },
    steps: [
      { say: { vi: "Phân số 5/8 nghĩa là 5 chia cho 8. Phép chia dừng lại: đây là số thập phân hữu hạn.", en: "The fraction 5/8 means 5 divided by 8. The division comes to an end: a terminating decimal." }, show: [{ calc: "5 ÷ 8 = 0.625" }, { note: { at: [8.6, 4.9], text: "5/8 =", big: true, anchor: "end" } }, { note: { at: [8.95, 4.9], text: "0.625", big: true, anchor: "start" } }] },
      { say: { vi: "71 ÷ 99 thì không dừng: hai chữ số 7 và 1 lặp lại mãi. Đây là số thập phân vô hạn tuần hoàn.", en: "71 ÷ 99 never stops: the digits 7 and 1 repeat forever. This is a recurring decimal." }, show: [{ calc: "71 ÷ 99 = 0.71717171…" }] },
      { say: { vi: "Sách đặt dấu chấm trên 7 và 1 để nói hai chữ số này lặp mãi.", en: "The book puts dots above the 7 and the 1 to show that they repeat forever." }, show: [{ calc: "71 ÷ 99 = 0.71717171…" }, { note: { at: [8.6, 2.9], text: "71/99 =", big: true, anchor: "end" } }, { note: { at: [9.2, 2.9], text: "0", big: true } }, { note: { at: [9.6, 2.9], text: ".", big: true } }, { note: { at: [10.05, 2.9], text: "7", big: true } }, { note: { at: [10.6, 2.9], text: "1", big: true } }, { note: { at: [10.05, 3.35], text: "•", color: "b" } }, { note: { at: [10.6, 3.35], text: "•", color: "b" } }] },
      { say: { vi: "1 ÷ 14: nhóm 714285 lặp lại. Chỉ đặt chấm trên chữ số đầu (7) và chữ số cuối (5) của nhóm lặp.", en: "1 ÷ 14: the group 714285 repeats. Put a dot only above the first digit (7) and the last digit (5) of the group." }, show: [{ calc: "1 ÷ 14 = 0.0714285714285…" }, { note: { at: [8.6, 1.1], text: "1/14 =", big: true, anchor: "end" } }, { note: { at: [9.2, 1.1], text: "0", big: true } }, { note: { at: [9.6, 1.1], text: ".", big: true } }, { note: { at: [10.05, 1.1], text: "0", big: true } }, { note: { at: [10.6, 1.1], text: "7", big: true } }, { note: { at: [11.15, 1.1], text: "1", big: true } }, { note: { at: [11.7, 1.1], text: "4", big: true } }, { note: { at: [12.25, 1.1], text: "2", big: true } }, { note: { at: [12.8, 1.1], text: "8", big: true } }, { note: { at: [13.35, 1.1], text: "5", big: true } }, { note: { at: [10.6, 1.55], text: "•", color: "b" } }, { note: { at: [13.35, 1.55], text: "•", color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.1", at: 2, page: 139,
    title: { vi: "Ví dụ mẫu 7.1: đổi phân số ra số thập phân", en: "Worked example 7.1: fractions to decimals" },
    graph: { x: [0, 20], y: [0, 6], plain: true, h: 190 },
    steps: [
      { say: { vi: "a) 3 ÷ 8 dừng lại sau ba chữ số: số thập phân hữu hạn, viết hết các chữ số.", en: "a) 3 ÷ 8 stops after three digits: a terminating decimal, so write down all the digits." }, show: [{ calc: "a)  3 ÷ 8 = 0.375" }, { note: { at: [8.6, 4.9], text: "a)   3/8 =", big: true, anchor: "end" } }, { note: { at: [8.95, 4.9], text: "0.375", big: true, anchor: "start" } }] },
      { say: { vi: "b) 5 ÷ 11 cho 0.454545… Hai chữ số 4 và 5 lặp lại.", en: "b) 5 ÷ 11 gives 0.454545… The digits 4 and 5 repeat." }, show: [{ calc: "b)  5 ÷ 11 = 0.454545…" }] },
      { say: { vi: "Viết gọn bằng dấu chấm trên 4 và 5.", en: "Write it in short with dots above the 4 and the 5." }, show: [{ calc: "b)  5 ÷ 11 = 0.454545…" }, { note: { at: [8.6, 2.9], text: "b)   5/11 =", big: true, anchor: "end" } }, { note: { at: [9.2, 2.9], text: "0", big: true } }, { note: { at: [9.6, 2.9], text: ".", big: true } }, { note: { at: [10.05, 2.9], text: "4", big: true } }, { note: { at: [10.6, 2.9], text: "5", big: true } }, { note: { at: [10.05, 3.35], text: "•", color: "b" } }, { note: { at: [10.6, 3.35], text: "•", color: "b" } }] },
      { say: { vi: "c) 11 ÷ 12 cho 0.916666… Chỉ có chữ số 6 lặp lại.", en: "c) 11 ÷ 12 gives 0.916666… Only the 6 is recurring." }, show: [{ calc: "c)  11 ÷ 12 = 0.916666…" }] },
      { say: { vi: "Vì vậy chỉ đặt chấm trên chữ số 6; số 9 và 1 không lặp.", en: "So put a dot above the 6 only; the 9 and the 1 do not repeat." }, show: [{ calc: "c)  11 ÷ 12 = 0.916666…" }, { note: { at: [8.6, 0.9], text: "c)   11/12 =", big: true, anchor: "end" } }, { note: { at: [9.2, 0.9], text: "0", big: true } }, { note: { at: [9.6, 0.9], text: ".", big: true } }, { note: { at: [10.05, 0.9], text: "9", big: true } }, { note: { at: [10.6, 0.9], text: "1", big: true } }, { note: { at: [11.15, 0.9], text: "6", big: true } }, { note: { at: [11.15, 1.35], text: "•", color: "b" } }] }
    ]
  },
  // ---- 7.2 Ordering fractions ----
  {
    book: "8", unit: 7, sec: "7.2", at: 1, page: 144,
    title: { vi: "Ví dụ mẫu 7.2a: xếp 7/3, 8/9 và 12/5 từ bé đến lớn", en: "Worked example 7.2a: order 7/3, 8/9 and 12/5" },
    steps: [
      { say: { vi: "Trước hết đổi các phân số lớn hơn 1 thành hỗn số.", en: "First, write the improper fractions as mixed numbers." }, show: [{ calc: "7/3 = 2 1/3" }, { calc: "12/5 = 2 2/5" }] },
      { say: { vi: "8/9 nhỏ hơn 1, còn hai số kia đều lớn hơn 2, nên 8/9 đứng đầu.", en: "8/9 is less than 1 and the other two are more than 2, so 8/9 comes first." }, show: [{ calc: "8/9,  … ,  …" }] },
      { say: { vi: "Hai hỗn số có cùng phần nguyên 2. So phần phân số bằng cách quy đồng mẫu số 15.", en: "Both mixed numbers start with 2. Compare the fraction parts using a common denominator of 15." }, show: [{ calc: "2 1/3 = 2 5/15" }, { calc: "2 2/5 = 2 6/15" }] },
      { say: { vi: "5/15 nhỏ hơn 6/15, nên 2 1/3 nhỏ hơn 2 2/5.", en: "5/15 is less than 6/15, so 2 1/3 is smaller than 2 2/5." }, show: [{ calc: "2 5/15 < 2 6/15" }] },
      { say: { vi: "Thứ tự từ bé đến lớn.", en: "The order, starting with the smallest." }, show: [{ calc: "8/9,  2 1/3,  2 2/5" }, { calc: "8/9,  7/3,  12/5" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.2", at: 2, page: 144,
    title: { vi: "Ví dụ mẫu 7.2b: −3 4/7 hay −43/12 nhỏ hơn?", en: "Worked example 7.2b: which is smaller, −3 4/7 or −43/12?" },
    steps: [
      { say: { vi: "Đổi phân số lớn hơn 1 thành hỗn số.", en: "Write the improper fraction as a mixed number." }, show: [{ calc: "−43/12 = −3 7/12" }] },
      { say: { vi: "Chia 4 cho 7 để đổi 4/7 ra số thập phân.", en: "Divide 4 by 7 to write 4/7 as a decimal." }, show: [{ calc: "4/7 = 4 ÷ 7 = 0.5714…" }, { calc: "−3 4/7 = −3.5714…" }] },
      { say: { vi: "Chia 7 cho 12 để đổi 7/12 ra số thập phân.", en: "Divide 7 by 12 to write 7/12 as a decimal." }, show: [{ calc: "7/12 = 7 ÷ 12 = 0.583…" }, { calc: "−3 7/12 = −3.583…" }] },
      { say: { vi: "Đây là số âm: −3.58 nằm bên trái −3.57 trên trục số nên nhỏ hơn.", en: "These are negative numbers: −3.58 is to the left of −3.57 on the number line, so it is smaller." }, show: [{ calc: "−3.583… < −3.5714…" }] },
      { say: { vi: "Viết câu trả lời bằng các phân số của đề bài.", en: "Write the answer using the fractions given in the question." }, show: [{ calc: "−43/12 < −3 4/7" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.2", at: 2, page: 146,
    title: { vi: "So sánh −8/3 và −2 4/7 trên trục số", en: "Comparing −8/3 and −2 4/7 on a number line" },
    graph: { x: [-3.25, -0.75], y: [0.3, 3], plain: true, h: 170 },
    steps: [
      { say: { vi: "Sofia phác một trục số từ −3 đến −1 để so sánh. Bước 1: đổi −8/3 thành hỗn số.", en: "Sofia sketches a number line from −3 to −1 to compare. Step 1: write −8/3 as a mixed number." }, show: [{ seg: { from: [-3.2, 2], to: [-0.8, 2], color: "c" } }, { seg: { from: [-3, 1.85], to: [-3, 2.15], color: "c" } }, { seg: { from: [-2, 1.85], to: [-2, 2.15], color: "c" } }, { seg: { from: [-1, 1.85], to: [-1, 2.15], color: "c" } }, { note: { at: [-3, 2.5], text: "−3" } }, { note: { at: [-2, 2.5], text: "−2" } }, { note: { at: [-1, 2.5], text: "−1" } }, { calc: "−8/3 = −2 2/3" }] },
      { say: { vi: "Bước 2: quy đồng mẫu số 21 cho −2 2/3 và −2 4/7.", en: "Step 2: write −2 2/3 and −2 4/7 with a common denominator of 21." }, show: [{ calc: "−2 2/3 = −2 14/21" }, { calc: "−2 4/7 = −2 12/21" }] },
      { say: { vi: "Bước 3: đặt hai số lên trục số. Cả hai nằm giữa −3 và −2. Số −2 14/21 cách −2 xa hơn nên nằm bên trái.", en: "Step 3: mark both numbers on the number line. Both lie between −3 and −2. −2 14/21 is further from −2, so it is on the left." }, show: [{ arrow: { from: [-2.667, 1.1], to: [-2.667, 1.92], color: "b" } }, { note: { at: [-2.7, 0.75], text: "−2 14/21", anchor: "end", color: "b" } }, { arrow: { from: [-2.571, 1.1], to: [-2.571, 1.92], color: "d" } }, { note: { at: [-2.54, 0.75], text: "−2 12/21", anchor: "start", color: "d" } }] },
      { say: { vi: "Số bên trái là số nhỏ hơn: −2 14/21 < −2 12/21, tức là −8/3 < −2 4/7.", en: "The number on the left is the smaller one: −2 14/21 < −2 12/21, so −8/3 < −2 4/7." }, show: [{ calc: "−2 14/21 < −2 12/21" }, { calc: "−8/3 < −2 4/7" }] }
    ]
  },
  // ---- 7.3 Subtracting mixed numbers ----
  {
    book: "8", unit: 7, sec: "7.3", at: 1, page: 150,
    title: { vi: "Ví dụ mẫu 7.3a: 3 1/5 − 1 4/5", en: "Worked example 7.3a: 3 1/5 − 1 4/5" },
    graph: { x: [0, 22], y: [0, 4], plain: true, h: 130 },
    steps: [
      { say: { vi: "3 1/5 là 3 thanh nguyên và 1/5 thanh. Mỗi thanh chia thành 5 phần bằng nhau.", en: "3 1/5 is 3 whole bars and 1/5 of a bar. Each bar is cut into 5 equal parts." }, show: [
        { rect: { from: [0.25, 1], to: [5.25, 3], fill: "c" } }, { rect: { from: [5.75, 1], to: [10.75, 3], fill: "c" } }, { rect: { from: [11.25, 1], to: [16.25, 3], fill: "c" } }, { rect: { from: [16.75, 1], to: [21.75, 3] } }, { rect: { from: [16.75, 1], to: [17.75, 3], fill: "c" } },
        { seg: { from: [1.25, 1], to: [1.25, 3], dash: true, color: "c" } }, { seg: { from: [2.25, 1], to: [2.25, 3], dash: true, color: "c" } }, { seg: { from: [3.25, 1], to: [3.25, 3], dash: true, color: "c" } }, { seg: { from: [4.25, 1], to: [4.25, 3], dash: true, color: "c" } },
        { seg: { from: [6.75, 1], to: [6.75, 3], dash: true, color: "c" } }, { seg: { from: [7.75, 1], to: [7.75, 3], dash: true, color: "c" } }, { seg: { from: [8.75, 1], to: [8.75, 3], dash: true, color: "c" } }, { seg: { from: [9.75, 1], to: [9.75, 3], dash: true, color: "c" } },
        { seg: { from: [12.25, 1], to: [12.25, 3], dash: true, color: "c" } }, { seg: { from: [13.25, 1], to: [13.25, 3], dash: true, color: "c" } }, { seg: { from: [14.25, 1], to: [14.25, 3], dash: true, color: "c" } }, { seg: { from: [15.25, 1], to: [15.25, 3], dash: true, color: "c" } },
        { seg: { from: [18.75, 1], to: [18.75, 3], dash: true, color: "c" } }, { seg: { from: [19.75, 1], to: [19.75, 3], dash: true, color: "c" } }, { seg: { from: [20.75, 1], to: [20.75, 3], dash: true, color: "c" } }
      ] },
      { say: { vi: "Đổi cả hai hỗn số thành phân số: đếm số phần năm.", en: "Change both mixed numbers into improper fractions: count the fifths." }, show: [{ note: { at: [11, 3.5], text: "3 1/5 = 16/5", color: "c" } }, { calc: "3 1/5 = 16/5" }, { calc: "1 4/5 = 9/5" }] },
      { say: { vi: "Hai phân số đã cùng mẫu 5, nên chỉ việc trừ tử số: bớt đi 9 phần năm.", en: "The fractions already have a common denominator of 5, so just subtract the numerators: take away 9 fifths." }, show: [{ rect: { from: [0.25, 1], to: [5.25, 3], fill: "#ffffff", solid: true, color: "b" } }, { rect: { from: [5.75, 1], to: [9.75, 3], fill: "#ffffff", solid: true, color: "b" } }, { note: { at: [5, 0.45], text: "− 9/5", color: "b" } }, { calc: "16/5 − 9/5 = 7/5" }] },
      { say: { vi: "Còn lại 7 phần năm: đủ 1 thanh nguyên và thêm 2 phần năm.", en: "7 fifths are left: enough for 1 whole bar and 2 more fifths." }, show: [{ note: { at: [14.5, 0.45], text: "7/5", color: "c" } }, { calc: "7/5 = 1 2/5" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.3", at: 0, page: 150,
    title: { vi: "Ví dụ mẫu 7.3b: 6 1/3 − 2 4/9", en: "Worked example 7.3b: 6 1/3 − 2 4/9" },
    steps: [
      { say: { vi: "Đổi cả hai hỗn số thành phân số.", en: "Change both mixed numbers into improper fractions." }, show: [{ calc: "6 1/3 = 19/3" }, { calc: "2 4/9 = 22/9" }] },
      { say: { vi: "Mẫu 3 và 9 khác nhau nên chưa trừ được. Mẫu số chung nhỏ nhất là 9: 19/3 = 57/9.", en: "The denominators 3 and 9 are different, so you cannot subtract yet. The lowest common denominator is 9: 19/3 = 57/9." }, show: [{ calc: "19/3 − 22/9 = 57/9 − 22/9" }] },
      { say: { vi: "Bây giờ trừ các tử số.", en: "Now subtract the numerators." }, show: [{ calc: "57/9 − 22/9 = 35/9" }] },
      { say: { vi: "Kết quả là phân số lớn hơn 1, nên đổi lại thành hỗn số: 35 ÷ 9 = 3 dư 8.", en: "The answer is an improper fraction, so change it back to a mixed number: 35 ÷ 9 = 3 remainder 8." }, show: [{ calc: "35/9 = 3 8/9" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.3", at: 2, page: 151,
    title: { vi: "Hai cách khác để tính 9 4/7 − 3 6/7", en: "Two other ways to work out 9 4/7 − 3 6/7" },
    steps: [
      { say: { vi: "Cách của Anders: 4/7 không đủ để trừ 6/7, nên đổi 1 đơn vị của 9 thành 7/7.", en: "Anders' method: 4/7 is too small to take 6/7 from, so change 1 whole of the 9 into 7/7." }, show: [{ calc: "9 4/7 = 8 + 1 + 4/7 = 8 + 7/7 + 4/7 = 8 11/7" }] },
      { say: { vi: "Giờ trừ phần nguyên và phần phân số riêng.", en: "Now subtract the whole numbers and the fractions separately." }, show: [{ calc: "8 11/7 − 3 6/7" }, { calc: "8 − 3 = 5   and   11/7 − 6/7 = 5/7" }, { calc: "= 5 5/7" }] },
      { say: { vi: "Cách của Xavier: trừ phần nguyên trước.", en: "Xavier's method: subtract the whole numbers first." }, show: [{ calc: "9 − 3 = 6" }] },
      { say: { vi: "Rồi trừ phần phân số: kết quả là số âm.", en: "Then subtract the fractions: the result is negative." }, show: [{ calc: "4/7 − 6/7 = −2/7" }] },
      { say: { vi: "Ghép hai kết quả lại: cả hai cách đều ra 5 5/7.", en: "Put the two results together: both methods give 5 5/7." }, show: [{ calc: "9 4/7 − 3 6/7 = 6 − 2/7 = 5 5/7" }] }
    ]
  },
  // ---- 7.4 Multiplying an integer by a mixed number ----
  {
    book: "8", unit: 7, sec: "7.4", at: 0, page: 155,
    title: { vi: "Ví dụ mẫu 7.4a: 2 1/2 × 16", en: "Worked example 7.4a: 2 1/2 × 16" },
    graph: { x: [-2.6, 16.6], y: [-0.7, 2.7], plain: true, h: 210 },
    steps: [
      { say: { vi: "Hình dung 2 1/2 × 16 là diện tích hình chữ nhật dài 16, rộng 2 1/2. Ước lượng trước: làm tròn 2 1/2 lên 3.", en: "Picture 2 1/2 × 16 as the area of a rectangle 16 long and 2 1/2 wide. Estimate first: round 2 1/2 up to 3." }, show: [{ calc: "Estimate:  3 × 16 = 48" }, { rect: { from: [0, 0], to: [16, 2.5] } }, { note: { at: [8, -0.4], text: "16" } }, { note: { at: [-1.4, 1.25], text: "2 1/2" } }] },
      { say: { vi: "Tách 2 1/2 thành 2 và 1/2: phép nhân chia làm hai phần.", en: "Split 2 1/2 into 2 and 1/2: the multiplication is in two parts." }, show: [{ rect: { from: [0, 0], to: [16, 2], fill: "c" } }, { rect: { from: [0, 2], to: [16, 2.5], fill: "b" } }, { note: { at: [16.3, 1], text: "2", color: "c" } }, { note: { at: [16.3, 2.25], text: "½", color: "b" } }, { calc: "2 1/2 × 16 = 2 × 16 + 1/2 × 16" }] },
      { say: { vi: "Tính từng phần: 2 × 16 = 32 và 1/2 × 16 = 8.", en: "Work out each part: 2 × 16 = 32 and 1/2 × 16 = 8." }, show: [{ note: { at: [8, 1], text: "2 × 16 = 32", color: "c" } }, { note: { at: [8, 2.25], text: "½ × 16 = 8", color: "b" } }, { calc: "= 32 + 8" }] },
      { say: { vi: "Cộng hai phần lại. 40 gần với ước lượng 48 nên hợp lí.", en: "Add the two parts together. 40 is close to the estimate of 48, so it is sensible." }, show: [{ calc: "2 1/2 × 16 = 32 + 8 = 40" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.4", at: 2, page: 155,
    title: { vi: "Ví dụ mẫu 7.4b: 4 2/3 × 20", en: "Worked example 7.4b: 4 2/3 × 20" },
    steps: [
      { say: { vi: "Ước lượng: làm tròn 4 2/3 lên 5.", en: "Estimate: round 4 2/3 up to 5." }, show: [{ calc: "Estimate:  5 × 20 = 100" }] },
      { say: { vi: "Tách phép nhân thành hai phần.", en: "Use partitioning to split the multiplication into two parts." }, show: [{ calc: "4 2/3 × 20 = 4 × 20 + 2/3 × 20" }] },
      { say: { vi: "4 × 20 = 80 và 2/3 × 20 = 40/3.", en: "4 × 20 = 80 and 2/3 × 20 = 40/3." }, show: [{ calc: "= 80 + 40/3" }] },
      { say: { vi: "Đổi 40/3 thành hỗn số: 40 ÷ 3 = 13 dư 1.", en: "Change 40/3 into a mixed number: 40 ÷ 3 = 13 remainder 1." }, show: [{ calc: "= 80 + 13 1/3" }] },
      { say: { vi: "Cộng lại. 93 1/3 gần với ước lượng 100.", en: "Add them together. 93 1/3 is close to the estimate of 100." }, show: [{ calc: "4 2/3 × 20 = 93 1/3" }] }
    ]
  },
  // ---- 7.5 Dividing an integer by a fraction ----
  {
    book: "8", unit: 7, sec: "7.5", at: 0, page: 159,
    title: { vi: "3 ÷ 1/2: có bao nhiêu nửa trong 3?", en: "3 ÷ 1/2: how many halves are in three?" },
    graph: { x: [0, 8], y: [0, 3.2], plain: true, h: 170 },
    steps: [
      { say: { vi: "Đây là 3 hình chữ nhật: số 3.", en: "Here are 3 rectangles: the number 3." }, show: [{ rect: { from: [0.5, 1], to: [2.5, 2], fill: "c" } }, { rect: { from: [3, 1], to: [5, 2], fill: "c" } }, { rect: { from: [5.5, 1], to: [7.5, 2], fill: "c" } }, { seg: { from: [0.5, 2.4], to: [7.5, 2.4], color: "c" } }, { note: { at: [4, 2.8], text: "3" } }] },
      { say: { vi: "Chia mỗi hình làm hai nửa.", en: "Cut each rectangle in half." }, show: [{ seg: { from: [1.5, 1], to: [1.5, 2], dash: true, color: "c" } }, { seg: { from: [4, 1], to: [4, 2], dash: true, color: "c" } }, { seg: { from: [6.5, 1], to: [6.5, 2], dash: true, color: "c" } }, { seg: { from: [0.5, 0.65], to: [1.5, 0.65], color: "b" } }, { note: { at: [1, 0.3], text: "½", color: "b" } }] },
      { say: { vi: "Đếm các nửa: có 6 nửa trong 3.", en: "Count the halves: there are 6 halves in 3." }, show: [{ note: { at: [1, 1.5], text: "1" } }, { note: { at: [2, 1.5], text: "2" } }, { note: { at: [3.5, 1.5], text: "3" } }, { note: { at: [4.5, 1.5], text: "4" } }, { note: { at: [6, 1.5], text: "5" } }, { note: { at: [7, 1.5], text: "6" } }, { calc: "3 ÷ 1/2 = 6" }] },
      { say: { vi: "Cách khác: lật ngược phân số rồi nhân. 2/1 là số nghịch đảo của 1/2.", en: "Another way: turn the fraction upside down, then multiply. 2/1 is the reciprocal of 1/2." }, show: [{ calc: "3 ÷ 1/2 = 3 × 2/1 = 6/1 = 6" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.5", at: 2, page: 160,
    title: { vi: "Ví dụ mẫu 7.5: 4 ÷ 1/3 và 10 ÷ 3/4", en: "Worked example 7.5: 4 ÷ 1/3 and 10 ÷ 3/4" },
    graph: { x: [0, 10.8], y: [0, 2], plain: true, h: 110 },
    steps: [
      { say: { vi: "a) 4 ÷ 1/3 hỏi: có bao nhiêu phần ba trong 4? Vẽ 4 hình, mỗi hình chia làm 3.", en: "a) 4 ÷ 1/3 asks: how many thirds are in four? Draw 4 rectangles, each cut into 3." }, show: [
        { rect: { from: [0.3, 0.5], to: [2.7, 1.5], fill: "c" } }, { rect: { from: [2.9, 0.5], to: [5.3, 1.5], fill: "c" } }, { rect: { from: [5.5, 0.5], to: [7.9, 1.5], fill: "c" } }, { rect: { from: [8.1, 0.5], to: [10.5, 1.5], fill: "c" } },
        { seg: { from: [1.1, 0.5], to: [1.1, 1.5], dash: true, color: "c" } }, { seg: { from: [1.9, 0.5], to: [1.9, 1.5], dash: true, color: "c" } }, { seg: { from: [3.7, 0.5], to: [3.7, 1.5], dash: true, color: "c" } }, { seg: { from: [4.5, 0.5], to: [4.5, 1.5], dash: true, color: "c" } },
        { seg: { from: [6.3, 0.5], to: [6.3, 1.5], dash: true, color: "c" } }, { seg: { from: [7.1, 0.5], to: [7.1, 1.5], dash: true, color: "c" } }, { seg: { from: [8.9, 0.5], to: [8.9, 1.5], dash: true, color: "c" } }, { seg: { from: [9.7, 0.5], to: [9.7, 1.5], dash: true, color: "c" } }
      ] },
      { say: { vi: "Đếm: mỗi hình có 3 phần ba, nên có 4 × 3 = 12 phần ba.", en: "Count: each rectangle has 3 thirds, so there are 4 × 3 = 12 thirds." }, show: [
        { note: { at: [0.7, 1], text: "1" } }, { note: { at: [1.5, 1], text: "2" } }, { note: { at: [2.3, 1], text: "3" } }, { note: { at: [3.3, 1], text: "4" } }, { note: { at: [4.1, 1], text: "5" } }, { note: { at: [4.9, 1], text: "6" } },
        { note: { at: [5.9, 1], text: "7" } }, { note: { at: [6.7, 1], text: "8" } }, { note: { at: [7.5, 1], text: "9" } }, { note: { at: [8.5, 1], text: "10" } }, { note: { at: [9.3, 1], text: "11" } }, { note: { at: [10.1, 1], text: "12" } },
        { calc: "a)  4 ÷ 1/3 = 4 × 3 = 12" }
      ] },
      { say: { vi: "b) 10 ÷ 3/4: dùng số nghịch đảo. Lật ngược 3/4 thành 4/3 rồi nhân.", en: "b) 10 ÷ 3/4: use the reciprocal. Turn 3/4 upside down to get 4/3, then multiply." }, show: [{ calc: "b)  10 ÷ 3/4 = 10 × 4/3" }] },
      { say: { vi: "10 × 4 = 40, giữ nguyên mẫu 3. Phân số 40/3 không rút gọn được.", en: "10 × 4 = 40 and the denominator stays 3. The fraction 40/3 cannot be cancelled down." }, show: [{ calc: "10 × 4/3 = 40/3" }] },
      { say: { vi: "Viết kết quả thành hỗn số: 40 ÷ 3 = 13 dư 1.", en: "Write the answer as a mixed number: 40 ÷ 3 = 13 remainder 1." }, show: [{ calc: "10 ÷ 3/4 = 40/3 = 13 1/3" }] }
    ]
  },
  // ---- 7.6 Making fraction calculations easier ----
  {
    book: "8", unit: 7, sec: "7.6", at: 1, page: 165,
    title: { vi: "Ví dụ mẫu 7.6b: 4/5 − 3/4 bằng cách nhân chéo", en: "Worked example 7.6b: 4/5 − 3/4 with the diagonal method" },
    graph: { x: [0, 10], y: [0, 4], plain: true, h: 190 },
    steps: [
      { say: { vi: "Tính nhẩm 4/5 − 3/4. Hai mẫu số khác nhau.", en: "Work out 4/5 − 3/4 mentally. The denominators are different." }, show: [{ note: { at: [1, 3], text: "4", big: true } }, { seg: { from: [0.6, 2], to: [1.4, 2], color: "c" } }, { note: { at: [1, 1], text: "5", big: true } }, { note: { at: [2.25, 2], text: "−", big: true } }, { note: { at: [3.5, 3], text: "3", big: true } }, { seg: { from: [3.1, 2], to: [3.9, 2], color: "c" } }, { note: { at: [3.5, 1], text: "4", big: true } }] },
      { say: { vi: "Tử số: nhân chéo từng cặp, 4 × 4 và 3 × 5, rồi trừ.", en: "Numerator: multiply the diagonal pairs, 4 × 4 and 3 × 5, then subtract." }, show: [{ arrow: { from: [1.35, 2.9], to: [3.15, 1.25], color: "b", bend: 34 } }, { arrow: { from: [3.15, 2.9], to: [1.35, 1.25], color: "d", bend: -34 } }, { note: { at: [4.6, 2], text: "=", big: true } }, { note: { at: [6.2, 3], text: "4 × 4", color: "b" } }, { note: { at: [7.4, 3], text: "−" } }, { note: { at: [8.6, 3], text: "3 × 5", color: "d" } }, { seg: { from: [5.4, 2], to: [9.4, 2], color: "c" } }] },
      { say: { vi: "Mẫu số: nhân hai mẫu với nhau, 5 × 4.", en: "Denominator: multiply the denominators, 5 × 4." }, show: [{ note: { at: [7.4, 1], text: "5 × 4" } }, { calc: "4/5 − 3/4 = (4 × 4 − 3 × 5) / (5 × 4)" }] },
      { say: { vi: "Tính: 16 − 15 ở trên, 20 ở dưới.", en: "Work it out: 16 − 15 on top, 20 underneath." }, show: [{ calc: "= (16 − 15) / 20" }] },
      { say: { vi: "Tử số là 1, mẫu số là 20.", en: "This gives a numerator of 1 with a denominator of 20." }, show: [{ calc: "4/5 − 3/4 = 1/20" }] }
    ]
  },
  {
    book: "8", unit: 7, sec: "7.6", at: 3, page: 166,
    title: { vi: "Ví dụ mẫu 7.6d: 2/5 × (2/3 + 1/2)", en: "Worked example 7.6d: 2/5 × (2/3 + 1/2)" },
    steps: [
      { say: { vi: "Theo thứ tự thực hiện phép tính, làm trong ngoặc trước: 2/3 + 1/2, cũng nhân chéo.", en: "By the order of operations, brackets come first: 2/3 + 1/2, again with the diagonal method." }, show: [{ calc: "2/3 + 1/2 = (2 × 2 + 3 × 1) / (3 × 2)" }] },
      { say: { vi: "Tính phép cộng. Cứ để kết quả là phân số 7/6.", en: "Work out the addition. Leave the answer as the improper fraction 7/6." }, show: [{ calc: "= (4 + 3) / 6 = 7/6" }] },
      { say: { vi: "Bây giờ mới nhân: tử nhân tử, mẫu nhân mẫu.", en: "Now do the multiplication: multiply the numerators and multiply the denominators." }, show: [{ calc: "2/5 × 7/6 = 14/30" }] },
      { say: { vi: "Rút gọn: chia cả tử và mẫu cho 2.", en: "Write the answer in its simplest form: divide top and bottom by 2." }, show: [{ calc: "14/30 = 7/15" }] }
    ]
  }
);
