// 📖 Book figures of Unit 3 "Place value and rounding" (Learner's Book 8, pages 66–79), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 3.1 Multiplying and dividing by 0.1 and 0.01 ----
  {
    book: "8", unit: 3, sec: "3.1", at: 0, page: 69,
    title: { vi: "56 × 0.1 trên bảng giá trị theo hàng", en: "56 × 0.1 in the place value table" },
    grid: { rows: [["10", "1", ".", "1/10"], ["5", "6", ".", ""], ["", "5", ".", "6"]], head: 1, hide: [[2, 1], [2, 3]] },
    steps: [
      { say: { vi: "Số thập phân 0.1 chính là 1/10, nên nhân với 0.1 cũng như chia cho 10.", en: "The decimal 0.1 is the same as 1/10, so multiplying by 0.1 has the same effect as dividing by 10." }, show: [{ calc: "56 × 0.1 = 56 × 1/10 = 56 ÷ 10" }] },
      { say: { vi: "Cách của Sofia: viết 56 vào bảng, rồi dời chữ số 5 và 6 sang PHẢI một hàng.", en: "Sofia's method: write 56 in the table, then move the digits 5 and 6 one place to the RIGHT." }, show: [{ hl: [[1, 0], [1, 1]] }, { reveal: [[2, 1], [2, 3]] }] },
      { say: { vi: "Chữ số 5 từ hàng chục xuống hàng đơn vị, chữ số 6 xuống hàng phần mười: được 5.6.", en: "The 5 moves from the tens to the units and the 6 moves to the tenths: the answer is 5.6." }, show: [{ hl: [[2, 1], [2, 3]] }, { reveal: [[2, 1], [2, 3]] }, { calc: "56 × 0.1 = 5.6" }] },
      { say: { vi: "Cách của Arun: dời dấu thập phân sang TRÁI một hàng. Hai cách cho cùng kết quả.", en: "Arun's method: move the decimal point one place to the LEFT. Both methods give the same answer." }, show: [{ reveal: [[2, 1], [2, 3]] }, { calc: "56.   →   5.6" }, { calc: "56 × 0.1 = 5.6" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.1", at: 2, page: 68,
    title: { vi: "Ví dụ mẫu 3.1: nhân và chia cho 0.1 và 0.01", en: "Worked example 3.1: multiplying and dividing by 0.1 and 0.01" },
    steps: [
      { say: { vi: "a) Nhân với 0.1 cũng như chia cho 10.", en: "a) Multiplying by 0.1 is the same as dividing by 10." }, show: [{ calc: "32 × 0.1 = 32 ÷ 10 = 3.2" }] },
      { say: { vi: "b) Nhân với 0.01 cũng như chia cho 100.", en: "b) Multiplying by 0.01 is the same as dividing by 100." }, show: [{ calc: "4.2 × 0.01 = 4.2 ÷ 100 = 0.042" }] },
      { say: { vi: "c) Chia cho 0.1 cũng như nhân với 10.", en: "c) Dividing by 0.1 is the same as multiplying by 10." }, show: [{ calc: "6 ÷ 0.1 = 6 × 10 = 60" }] },
      { say: { vi: "d) Chia cho 0.01 cũng như nhân với 100.", en: "d) Dividing by 0.01 is the same as multiplying by 100." }, show: [{ calc: "4.156 ÷ 0.01 = 4.156 × 100 = 415.6" }] },
      { say: { vi: "Tóm lại: nhân với 0.1 hay 0.01 làm số NHỎ đi; chia cho 0.1 hay 0.01 làm số LỚN lên.", en: "In short: multiplying by 0.1 or 0.01 makes the number SMALLER; dividing by 0.1 or 0.01 makes it BIGGER." }, show: [{ calc: "× 0.1  =  ÷ 10          × 0.01  =  ÷ 100" }, { calc: "÷ 0.1  =  × 10          ÷ 0.01  =  × 100" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.1", at: 3, page: 71,
    title: { vi: "Jake kiểm tra bằng phép tính ngược", en: "Jake checks with an inverse operation" },
    steps: [
      { say: { vi: "i) Jake tính 23 × 0.1.", en: "i) Jake works out 23 × 0.1." }, show: [{ calc: "23 × 0.1 = 23 ÷ 10 = 2.3" }] },
      { say: { vi: "Kiểm tra: anh đã chia cho 10, nên nhân kết quả với 10. Ra lại 23: đúng.", en: "Check: he divided by 10, so multiply the answer by 10. It gives 23 again: correct." }, show: [{ calc: "23 × 0.1 = 23 ÷ 10 = 2.3" }, { calc: "2.3 × 10 = 23   ✓" }] },
      { say: { vi: "ii) Jake tính 8.3 ÷ 0.01 và viết ra 8300.", en: "ii) Jake works out 8.3 ÷ 0.01 and writes 8300." }, show: [{ calc: "8.3 ÷ 0.01 = 8.3 × 100 = 8300 ?" }] },
      { say: { vi: "Kiểm tra: anh đã nhân với 100, nên chia kết quả cho 100. Ra 83 chứ không phải 8.3: sai rồi.", en: "Check: he multiplied by 100, so divide the answer by 100. It gives 83, not 8.3: the answer is wrong." }, show: [{ calc: "8.3 ÷ 0.01 = 8.3 × 100 = 8300 ?" }, { calc: "8300 ÷ 100 = 83   ✗" }] },
      { say: { vi: "Kết quả đúng là 830.", en: "The correct answer is 830." }, show: [{ calc: "8.3 ÷ 0.01 = 8.3 × 100 = 830" }, { calc: "830 ÷ 100 = 8.3   ✓" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.1", at: 4, page: 70,
    title: { vi: "Phép tính tương đương của Win", en: "Win's equivalent calculations" },
    steps: [
      { say: { vi: "i) Win viết phép chia 3.2 ÷ 0.1 dưới dạng phân số.", en: "i) Win writes the division 3.2 ÷ 0.1 as a fraction." }, show: [{ calc: "3.2 ÷ 0.1 = 3.2/0.1" }] },
      { say: { vi: "Nhân cả số trên và số dưới với 10: giá trị không đổi nhưng số chia thành 1.", en: "She multiplies the top and the bottom by 10: the value stays the same but the divisor becomes 1." }, show: [{ calc: "3.2/0.1 = (3.2 × 10)/(0.1 × 10) = 32/1" }] },
      { say: { vi: "Chia cho 1 thì dễ.", en: "Dividing by 1 is easy." }, show: [{ calc: "3.2/0.1 = (3.2 × 10)/(0.1 × 10) = 32/1" }, { calc: "3.2 ÷ 0.1 = 32 ÷ 1 = 32" }] },
      { say: { vi: "ii) Với 12.8 ÷ 0.01, nhân với 10 một lần thì số chia mới thành 0.1.", en: "ii) For 12.8 ÷ 0.01, multiplying by 10 once only makes the divisor 0.1." }, show: [{ calc: "12.8/0.01 = (12.8 × 10)/(0.01 × 10) = 128/0.1" }] },
      { say: { vi: "Nhân với 10 thêm một lần nữa để số chia thành 1.", en: "Multiply by 10 once more to make the divisor 1." }, show: [{ calc: "12.8/0.01 = 128/0.1" }, { calc: "128/0.1 = (128 × 10)/(0.1 × 10) = 1280/1" }, { calc: "12.8 ÷ 0.01 = 1280 ÷ 1 = 1280" }] }
    ]
  },
  // ---- 3.2 Rounding ----
  {
    book: "8", unit: 3, sec: "3.2", at: 0, page: 73,
    title: { vi: "Chữ số có nghĩa trong 450 và 0.00806", en: "Significant figures in 450 and 0.00806" },
    grid: { rows: [["4", "5", "0", "", "0", ".", "0", "0", "8", "0", "6"], ["1", "2", "3", "", "", "", "", "", "1", "2", "3"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 8], [1, 9], [1, 10]] },
    steps: [
      { say: { vi: "Chữ số có nghĩa thứ nhất là chữ số KHÁC 0 đầu tiên của số. Trong 450 đó là chữ số 4.", en: "The first significant figure is the first NON-ZERO digit in the number. In 450 it is the 4." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0]] }] },
      { say: { vi: "Tiếp theo: 5 là chữ số có nghĩa thứ hai, 0 là thứ ba.", en: "Next: 5 is the second significant figure and 0 is the third." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[0, 1], [0, 2]] }] },
      { say: { vi: "Trong 0.00806, các số 0 đứng đầu không phải chữ số có nghĩa. Chữ số có nghĩa thứ nhất là 8.", en: "In 0.00806 the zeros at the start are not significant. The first significant figure is the 8." }, show: [{ reveal: [[1, 8]] }, { hl: [[0, 8]] }] },
      { say: { vi: "Số 0 đứng SAU số 8 thì có nghĩa: nó là chữ số thứ hai, còn 6 là thứ ba.", en: "The zero AFTER the 8 does count: it is the second significant figure, and 6 is the third." }, show: [{ reveal: [[1, 9], [1, 10]] }, { hl: [[0, 9], [0, 10]] }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.2", at: 1, page: 74,
    title: { vi: "Ví dụ mẫu 3.2 c: làm tròn 0.7963 đến 2 chữ số có nghĩa", en: "Worked example 3.2 c: round 0.7963 to two significant figures" },
    grid: { rows: [["0", ".", "7", "9", "6", "3"], ["0", ".", "8", "0", "", ""]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Chữ số có nghĩa thứ nhất là 7, thứ hai là 9.", en: "The first significant figure is 7 and the second is 9." }, show: [{ hl: [[0, 2], [0, 3]] }] },
      { say: { vi: "Nhìn chữ số ngay bên phải số 9: đó là 6.", en: "Look at the digit to the right of the 9: it is 6." }, show: [{ hl: [[0, 4]] }] },
      { say: { vi: "6 lớn hơn 5 nên làm tròn 9 lên thành 10. Tức là \"79\" được làm tròn lên thành \"80\".", en: "6 is more than 5, so round the 9 up to 10. This has the effect of rounding '79' up to '80'." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3]] }, { hl: [[1, 2], [1, 3]] }] },
      { say: { vi: "Phải giữ số 0 sau số 8 để cho biết đã làm tròn đến 2 chữ số có nghĩa: 0.80 chứ không viết 0.8.", en: "You must keep the zero after the 8 to show that you have rounded to 2 s.f.: 0.80, not 0.8." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3]] }, { calc: "0.7963 = 0.80 (2 s.f.)" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.2", at: 2, page: 73,
    title: { vi: "Ví dụ mẫu 3.2 a: làm tròn 4286 đến 1 chữ số có nghĩa", en: "Worked example 3.2 a: round 4286 to one significant figure" },
    grid: { rows: [["4", "2", "8", "6"], ["4", "0", "0", "0"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Chữ số có nghĩa thứ nhất là 4.", en: "The first significant figure is 4." }, show: [{ hl: [[0, 0]] }] },
      { say: { vi: "Chữ số ngay bên phải nó là 2.", en: "The digit to the right of it is 2." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "2 nhỏ hơn 5 nên chữ số 4 giữ nguyên.", en: "2 is less than 5, so the 4 stays the same." }, show: [{ reveal: [[1, 0]] }] },
      { say: { vi: "Thay 2, 8 và 6 bằng các số 0 để giữ đúng giá trị theo hàng: 4000, không phải 4.", en: "Replace the 2, the 8 and the 6 with zeros to keep the place value consistent: 4000, not 4." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3]] }, { hl: [[1, 1], [1, 2], [1, 3]] }] },
      { say: { vi: "Ở đây làm tròn đến 1 chữ số có nghĩa cũng chính là làm tròn đến hàng nghìn.", en: "In this case, rounding to one significant figure is the same as rounding to the nearest 1000." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3]] }, { calc: "4286 = 4000 (1 s.f.)" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.2", at: 3, page: 74,
    title: { vi: "Ví dụ mẫu 3.2 b: làm tròn 0.08069 đến 3 chữ số có nghĩa", en: "Worked example 3.2 b: round 0.08069 to three significant figures" },
    grid: { rows: [["0", ".", "0", "8", "0", "6", "9"], ["0", ".", "0", "8", "0", "7", ""]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] },
    steps: [
      { say: { vi: "Chữ số có nghĩa thứ nhất là 8, thứ hai là 0, thứ ba là 6.", en: "The first significant figure is 8, the second is 0 and the third is 6." }, show: [{ hl: [[0, 3], [0, 4], [0, 5]] }] },
      { say: { vi: "Chữ số ngay bên phải số 6 là 9.", en: "The digit to the right of the 6 is 9." }, show: [{ hl: [[0, 6]] }] },
      { say: { vi: "9 lớn hơn 5 nên làm tròn 6 lên thành 7.", en: "9 is more than 5, so round the 6 up to 7." }, show: [{ reveal: [[1, 3], [1, 4], [1, 5]] }, { hl: [[1, 5]] }] },
      { say: { vi: "Phải giữ các số 0 ở đầu số để giữ đúng giá trị theo hàng.", en: "You must keep the zeros at the start of the number to keep the place value consistent." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] }, { hl: [[1, 0], [1, 2]] }] },
      { say: { vi: "Ở đây làm tròn đến 3 chữ số có nghĩa cũng chính là làm tròn đến 4 chữ số thập phân.", en: "In this case, rounding to 3 s.f. is the same as rounding to 4 d.p." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] }, { calc: "0.08069 = 0.0807 (3 s.f.)" }] }
    ]
  },
  {
    book: "8", unit: 3, sec: "3.2", at: 4, page: 78,
    title: { vi: "Jake ước lượng rồi so với kết quả chính xác", en: "Jake estimates, then compares with the accurate value" },
    steps: [
      { say: { vi: "Jake cần tính (0.238 × 576) ÷ 39.76. Trước hết anh làm tròn mỗi số đến 1 chữ số có nghĩa.", en: "Jake has to work out (0.238 × 576) ÷ 39.76. First he rounds each number to one significant figure." }, show: [{ calc: "0.238 ≈ 0.2" }, { calc: "576 ≈ 600" }, { calc: "39.76 ≈ 40" }] },
      { say: { vi: "a) Tính với các số đã làm tròn: ước lượng là 3.", en: "a) He calculates with the rounded numbers: the estimate is 3." }, show: [{ calc: "0.2 × 600 = 120" }, { calc: "120 ÷ 40 = 3" }] },
      { say: { vi: "b) Rồi anh tính giá trị chính xác bằng máy tính.", en: "b) Then he works out the accurate value with a calculator." }, show: [{ calc: "0.238 × 576 = 137.088" }, { calc: "137.088 ÷ 39.76 = 3.45 (3 s.f.)" }] },
      { say: { vi: "c) So sánh: ước lượng 3 gần với 3.45, nên kết quả chính xác nhiều khả năng là đúng.", en: "c) Compare: the estimate 3 is close to 3.45, so the accurate answer is probably correct." }, show: [{ calc: "3  ≈  3.45   ✓" }] }
    ]
  }
);
