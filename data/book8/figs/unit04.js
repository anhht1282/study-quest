// 📖 Book figures of Unit 4 "Decimals" (Learner's Book 8, pages 80–103), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 4.1 Ordering decimals ----
  {
    book: "8", unit: 4, sec: "4.1", at: 0, page: 82,
    title: { vi: "Sắp xếp 8.56, 7.4 và 8.518", en: "Putting 8.56, 7.4 and 8.518 in order" },
    grid: { rows: [["", "1", ".", "1/10", "1/100", "1/1000"], ["8.56", 8, ".", 5, 6, ""], ["7.4", 7, ".", 4, "", ""], ["8.518", 8, ".", 5, 1, 8]], head: 1, side: true },
    steps: [
      { say: { vi: "Ba số thập phân của sách, viết mỗi chữ số vào đúng hàng của nó.", en: "The book's three decimal numbers, each digit written in its own place." }, show: [] },
      { say: { vi: "So sánh phần nguyên trước. 7 nhỏ hơn 8 nên 7.4 là số nhỏ nhất, đứng đầu.", en: "Compare the whole numbers first. 7 is less than 8, so 7.4 is the smallest and goes first." }, show: [{ hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "Hai số còn lại đều có 8 đơn vị, nên xét hàng phần mười: cả hai đều là 5.", en: "The other two both have 8 units, so look at the tenths: both have 5." }, show: [{ hl: [[1, 3], [3, 3]] }] },
      { say: { vi: "Phần mười bằng nhau thì xét hàng phần trăm: 1 nhỏ hơn 6 nên 8.518 nhỏ hơn 8.56.", en: "The tenths are the same, so look at the hundredths: 1 is less than 6, so 8.518 is smaller than 8.56." }, show: [{ hl: [[1, 4], [3, 4]] }] },
      { say: { vi: "Thứ tự từ nhỏ đến lớn là 7.4, 8.518, 8.56.", en: "In order of size the numbers are 7.4, 8.518, 8.56." }, show: [{ calc: "7.4  <  8.518  <  8.56" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.1", at: 2, page: 83,
    title: { vi: "Ví dụ mẫu 4.1a: sắp xếp 5.6, 4.95, 5.68, 5.609", en: "Worked example 4.1a: ordering 5.6, 4.95, 5.68, 5.609" },
    grid: { rows: [["", "1", ".", "1/10", "1/100", "1/1000"], ["5.6", 5, ".", 6, 0, 0], ["4.95", 4, ".", 9, 5, ""], ["5.68", 5, ".", 6, 8, ""], ["5.609", 5, ".", 6, 0, 9]], head: 1, side: true, hide: [[1, 4], [1, 5]] },
    steps: [
      { say: { vi: "4.95 có phần nguyên nhỏ nhất (4) nên nó là số nhỏ nhất.", en: "4.95 has the smallest whole-number part (4), so it is the smallest number." }, show: [{ hl: [[1, 1], [2, 1], [3, 1], [4, 1]] }] },
      { say: { vi: "Ba số còn lại cùng phần nguyên 5 và cùng 6 phần mười.", en: "The other three numbers have the same whole-number part, 5, and the same number of tenths, 6." }, show: [{ hl: [[1, 3], [3, 3], [4, 3]] }] },
      { say: { vi: "So sánh hàng phần trăm: 5.68 có 8, còn 5.6 và 5.609 có 0. Vậy 5.68 lớn nhất.", en: "Compare the hundredths: 5.68 has 8, while 5.6 and 5.609 have 0. So 5.68 is the biggest." }, show: [{ reveal: [[1, 4]] }, { hl: [[1, 4], [3, 4], [4, 4]] }] },
      { say: { vi: "So sánh hàng phần nghìn của 5.6 và 5.609: 0 nhỏ hơn 9 nên 5.6 nhỏ hơn.", en: "Compare the thousandths in 5.6 and 5.609: 0 is less than 9, so 5.6 is smaller." }, show: [{ reveal: [[1, 4], [1, 5]] }, { hl: [[1, 5], [4, 5]] }] },
      { say: { vi: "Thứ tự từ nhỏ đến lớn. Chú ý: 5.609 có nhiều chữ số hơn nhưng vẫn nhỏ hơn 5.68.", en: "The numbers in order of size. Notice that 5.609 has more digits but is still smaller than 5.68." }, show: [{ reveal: [[1, 4], [1, 5]] }, { calc: "4.95,  5.6,  5.609,  5.68" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.1", at: 3, page: 83,
    title: { vi: "Ví dụ mẫu 4.1b, c: so sánh số đo", en: "Worked example 4.1b, c: comparing measures" },
    grid: { rows: [["Length", "10 mm = 1 cm"], ["", "100 cm = 1 m"], ["", "1000 m = 1 km"], ["Mass", "1000 g = 1 kg"], ["", "1000 kg = 1 t"], ["Capacity", "1000 ml = 1 l"]], head: 0, side: true },
    steps: [
      { say: { vi: "Bảng đổi đơn vị ở trang 82. Muốn so sánh hai số đo, phải đưa chúng về cùng đơn vị.", en: "The conversion factors from page 82. To compare two measures, put them in the same units first." }, show: [] },
      { say: { vi: "b) So sánh 7.5 m với 75 cm. 1 m có 100 cm nên nhân 7.5 với 100.", en: "b) Compare 7.5 m with 75 cm. There are 100 cm in 1 m, so multiply 7.5 by 100." }, show: [{ hl: [[1, 1]] }, { calc: "7.5 m × 100 = 750 cm" }] },
      { say: { vi: "750 cm khác 75 cm nên hai số đo không bằng nhau: dùng dấu ≠.", en: "750 cm is not 75 cm, so the measures are not equal: use the ≠ symbol." }, show: [{ calc: "7.5 m  ≠  75 cm" }] },
      { say: { vi: "c) So sánh 4.5 kg với 450 g. 1 kg có 1000 g nên nhân 4.5 với 1000.", en: "c) Compare 4.5 kg with 450 g. There are 1000 g in 1 kg, so multiply 4.5 by 1000." }, show: [{ hl: [[3, 1]] }, { calc: "4.5 kg × 1000 = 4500 g" }] },
      { say: { vi: "4500 g lớn hơn 450 g nên 4.5 kg lớn hơn: dùng dấu >.", en: "4500 g is more than 450 g, so 4.5 kg is greater: use the > symbol." }, show: [{ calc: "4.5 kg  >  450 g" }] }
    ]
  },
  // ---- 4.2 Multiplying decimals ----
  {
    book: "8", unit: 4, sec: "4.2", at: 0, page: 88,
    title: { vi: "Ví dụ mẫu 4.2b: 5.96 × 0.35 bằng cách đặt tính", en: "Worked example 4.2b: 5.96 × 0.35 by a written method" },
    grid: { rows: [["", "", "", "5", "9", "6"], ["×", "", "", "", "3", "5"], ["", "", "2", "9", "8", "0"], ["+", "1", "7", "8", "8", "0"], ["", "2", "0", "8", "6", "0"]], head: 0, hide: [[2, 2], [2, 3], [2, 4], [2, 5], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5]] },
    steps: [
      { say: { vi: "Bỏ dấu thập phân đi: tính 596 × 35 như với số tự nhiên.", en: "Work out the multiplication without the decimal points: 596 × 35." }, show: [{ calc: "5.96 × 0.35   →   596 × 35" }] },
      { say: { vi: "Tính 596 × 5.", en: "Work out 596 × 5." }, show: [{ reveal: [[2, 2], [2, 3], [2, 4], [2, 5]] }, { calc: "596 × 5 = 2980" }] },
      { say: { vi: "Tính 596 × 30.", en: "Work out 596 × 30." }, show: [{ reveal: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5]] }, { calc: "596 × 30 = 17880" }] },
      { say: { vi: "Cộng hai dòng lại.", en: "Add together the two lines." }, show: [{ reveal: [[3, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5]] }, { calc: "2980 + 17880 = 20860" }] },
      { say: { vi: "Đặt lại dấu thập phân: đề bài có tất cả 2 + 2 = 4 chữ số sau dấu thập phân nên kết quả cũng có 4. Số 0 ở cuối bỏ được.", en: "Put the decimal point back: there are 2 + 2 = 4 digits after the decimal points in the question, so there must be 4 in the answer. The zero at the end can be ignored." }, show: [{ calc: "5.96 × 0.35 = 2.0860 = 2.086" }] },
      { say: { vi: "Kiểm tra bằng ước lượng: làm tròn mỗi số đến 1 chữ số có nghĩa. 2.4 gần với 2.086 nên kết quả hợp lí.", en: "Check by estimation: round both numbers to one significant figure. 2.4 is close to 2.086, so the answer is probably correct." }, show: [{ calc: "6 × 0.4 = 2.4 ✓" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.2", at: 1, page: 88,
    title: { vi: "Ví dụ mẫu 4.2a: nhân nhẩm số thập phân", en: "Worked example 4.2a: multiplying decimals mentally" },
    steps: [
      { say: { vi: "i) 0.02 × −12: trước hết nhân như không có dấu thập phân.", en: "i) 0.02 × −12: first work out the multiplication without the decimal point." }, show: [{ calc: "2 × −12 = −24" }] },
      { say: { vi: "Đề bài có 2 chữ số sau dấu thập phân nên kết quả cũng phải có 2 chữ số sau dấu thập phân.", en: "There are 2 digits after the decimal point in the question, so there must be 2 digits after the decimal point in the answer." }, show: [{ calc: "2 × −12 = −24" }, { calc: "0.02 × −12 = −0.24" }] },
      { say: { vi: "ii) 3.2 × 0.04: lại nhân như không có dấu thập phân.", en: "ii) 3.2 × 0.04: again work out the multiplication without the decimal points." }, show: [{ calc: "32 × 4 = 128" }] },
      { say: { vi: "Đề bài có tất cả 1 + 2 = 3 chữ số sau dấu thập phân nên kết quả có 3 chữ số sau dấu thập phân.", en: "There are 1 + 2 = 3 digits in total after the decimal points in the question, so there must be 3 in the answer." }, show: [{ calc: "32 × 4 = 128" }, { calc: "3.2 × 0.04 = 0.128" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.2", at: 2, page: 89,
    title: { vi: "Vì sao 0.2 × 0.3 = 0.06 chứ không phải 0.6?", en: "Why is 0.2 × 0.3 equal to 0.06 and not 0.6?" },
    grid: { rows: [["2 × 3 =", "6"], ["0.2 × 3 =", "0.6"], ["0.2 × 0.3 =", "0.06"], ["0.2 × 0.03 =", "0.006"], ["0.2 × 0.003 =", "0.0006"]], head: 0, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1]] },
    steps: [
      { say: { vi: "Dãy phép tính Zara viết cho Arun bắt đầu từ 2 × 3 = 6.", en: "The pattern Zara shows Arun starts from 2 × 3 = 6." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Đổi 2 thành 0.2: một thừa số nhỏ đi 10 lần nên tích cũng nhỏ đi 10 lần.", en: "Change 2 to 0.2: one of the numbers is 10 times smaller, so the answer is 10 times smaller." }, show: [{ reveal: [[1, 1]] }] },
      { say: { vi: "Đổi tiếp 3 thành 0.3: tích lại nhỏ đi 10 lần nữa, từ 0.6 còn 0.06.", en: "Now change 3 to 0.3: the answer is 10 times smaller again, from 0.6 to 0.06." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Dãy cứ tiếp tục như thế: mỗi lần thêm một chữ số thập phân ở thừa số thì thêm một chữ số thập phân ở tích.", en: "The pattern carries on: each extra decimal place in the question gives one more decimal place in the answer." }, show: [{ reveal: [[3, 1], [4, 1]] }] },
      { say: { vi: "0.2 là 2 phần mười, 0.3 là 3 phần mười. Phần mười nhân phần mười ra phần trăm: 6 phần trăm.", en: "0.2 is 2 tenths and 0.3 is 3 tenths. Tenths times tenths give hundredths: 6 hundredths." }, show: [{ hl: [[2, 0], [2, 1]] }, { calc: "0.2 × 0.3 = 0.06" }] }
    ]
  },
  // ---- 4.3 Dividing by decimals ----
  {
    book: "8", unit: 4, sec: "4.3", at: 0, page: 93,
    title: { vi: "5.67 ÷ 0.7 thành phép chia cho số nguyên", en: "Turning 5.67 ÷ 0.7 into a division by a whole number" },
    graph: { x: [0, 10], y: [0.4, 2.6], plain: true, equal: true, h: 140 },
    steps: [
      { say: { vi: "Viết phép chia 5.67 ÷ 0.7 dưới dạng phân số.", en: "Write the division 5.67 ÷ 0.7 as a fraction." }, show: [{ note: { at: [1.6, 1.5], text: "5.67 ÷ 0.7 =", big: true } }, { note: { at: [3.5, 1.92], text: "5.67", big: true } }, { curve: { pts: [[3, 1.5], [4, 1.5]] } }, { note: { at: [3.5, 1.08], text: "0.7", big: true } }] },
      { say: { vi: "Nhân cả tử số và mẫu số với 10.", en: "Multiply the numerator and the denominator by 10." }, show: [{ note: { at: [4.45, 1.5], text: "=", big: true } }, { note: { at: [5.8, 1.92], text: "5.67 × 10", big: true, color: "b" } }, { curve: { pts: [[4.9, 1.5], [6.7, 1.5]] } }, { note: { at: [5.8, 1.08], text: "0.7 × 10", big: true, color: "b" } }] },
      { say: { vi: "Mẫu số bây giờ là số nguyên 7.", en: "The denominator is now the whole number 7." }, show: [{ note: { at: [7.15, 1.5], text: "=", big: true } }, { note: { at: [8.1, 1.92], text: "56.7", big: true } }, { curve: { pts: [[7.6, 1.5], [8.6, 1.5]] } }, { note: { at: [8.1, 1.08], text: "7", big: true } }] },
      { say: { vi: "Hai phép chia cho cùng kết quả, nhưng chia cho 7 dễ hơn nhiều so với chia cho 0.7.", en: "The two calculations are equivalent, but dividing by 7 is much easier than dividing by 0.7." }, show: [{ calc: "5.67 ÷ 0.7  =  56.7 ÷ 7" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.3", at: 1, page: 93,
    title: { vi: "Ví dụ mẫu 4.3a: −32 ÷ 0.2", en: "Worked example 4.3a: −32 ÷ 0.2" },
    graph: { x: [0, 10], y: [0, 4.4], plain: true, equal: true, h: 250 },
    steps: [
      { say: { vi: "Trước hết viết −32 ÷ 0.2 dưới dạng phân số.", en: "First of all write −32 ÷ 0.2 as a fraction." }, show: [{ note: { at: [3.7, 3.5], text: "−32 ÷ 0.2 =", big: true } }, { note: { at: [5.6, 3.92], text: "−32", big: true } }, { curve: { pts: [[5.15, 3.5], [6.05, 3.5]] } }, { note: { at: [5.6, 3.08], text: "0.2", big: true } }] },
      { say: { vi: "Nhân cả tử số và mẫu số với 10.", en: "Multiply the numerator and the denominator by 10." }, show: [{ note: { at: [3.8, 2.32], text: "−32 × 10", big: true, color: "b" } }, { curve: { pts: [[2.9, 1.9], [4.7, 1.9]] } }, { note: { at: [3.8, 1.48], text: "0.2 × 10", big: true, color: "b" } }] },
      { say: { vi: "Được −320 chia cho 2: thương không đổi vì cả hai số cùng được nhân với 10.", en: "This gives −320 divided by 2: the answer does not change, because both numbers were multiplied by 10." }, show: [{ note: { at: [5.2, 1.9], text: "=", big: true } }, { note: { at: [6.1, 2.32], text: "−320", big: true } }, { curve: { pts: [[5.6, 1.9], [6.6, 1.9]] } }, { note: { at: [6.1, 1.48], text: "2", big: true } }] },
      { say: { vi: "Cuối cùng thực hiện phép chia.", en: "Finally work out the division." }, show: [{ note: { at: [5, 0.5], text: "−320 ÷ 2 = −160", big: true, color: "c" } }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.3", at: 2, page: 93,
    title: { vi: "Ví dụ mẫu 4.3b: 3.468 ÷ 0.8 bằng chia theo cột", en: "Worked example 4.3b: 3.468 ÷ 0.8 by short division" },
    graph: { x: [0, 10], y: [0.4, 5.2], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Viết 3.468 ÷ 0.8 dưới dạng phân số.", en: "First, write 3.468 ÷ 0.8 as a fraction." }, show: [{ note: { at: [2.5, 4.3], text: "3.468 ÷ 0.8 =", big: true } }, { note: { at: [4.6, 4.72], text: "3.468", big: true } }, { curve: { pts: [[4.05, 4.3], [5.15, 4.3]] } }, { note: { at: [4.6, 3.88], text: "0.8", big: true } }] },
      { say: { vi: "Nhân cả tử số và mẫu số với 10: được 34.68 chia cho 8.", en: "Multiply the numerator and the denominator by 10: this gives 34.68 divided by 8." }, show: [{ note: { at: [5.55, 4.3], text: "=", big: true } }, { note: { at: [6.9, 4.72], text: "3.468 × 10", big: true, color: "b" } }, { curve: { pts: [[5.95, 4.3], [7.85, 4.3]] } }, { note: { at: [6.9, 3.88], text: "0.8 × 10", big: true, color: "b" } }, { note: { at: [8.2, 4.3], text: "=", big: true } }, { note: { at: [9, 4.72], text: "34.68", big: true } }, { curve: { pts: [[8.5, 4.3], [9.5, 4.3]] } }, { note: { at: [9, 3.88], text: "8", big: true } }] },
      { say: { vi: "Bây giờ chia theo cột 34.68 ÷ 8.", en: "Now use short division to work out 34.68 ÷ 8." }, show: [{ note: { at: [2.6, 1.4], text: "8", big: true } }, { curve: { pts: [[3.1, 0.9], [3.1, 2], [8.6, 2]] } }, { note: { at: [3.7, 1.4], text: "3", big: true } }, { note: { at: [4.5, 1.4], text: "4", big: true } }, { note: { at: [4.95, 1.4], text: ".", big: true } }, { note: { at: [5.7, 1.4], text: "6", big: true } }, { note: { at: [6.8, 1.4], text: "8", big: true } }] },
      { say: { vi: "34 ÷ 8 được 4 dư 2. Viết 4 ở trên, đặt dấu thập phân thẳng cột, nhớ 2 sang trước chữ số 6.", en: "34 ÷ 8 is 4 remainder 2. Write 4 above, keep the decimal point in line, and carry the 2 in front of the 6." }, show: [{ note: { at: [4.5, 2.5], text: "4", big: true, color: "c" } }, { note: { at: [4.95, 2.5], text: ".", big: true, color: "c" } }, { note: { at: [5.33, 1.68], text: "2", color: "b" } }] },
      { say: { vi: "26 ÷ 8 được 3 dư 2. Rồi 28 ÷ 8 được 3 dư 4.", en: "26 ÷ 8 is 3 remainder 2. Then 28 ÷ 8 is 3 remainder 4." }, show: [{ note: { at: [5.7, 2.5], text: "3", big: true, color: "c" } }, { note: { at: [6.43, 1.68], text: "2", color: "b" } }, { note: { at: [6.8, 2.5], text: "3", big: true, color: "c" } }, { note: { at: [7.53, 1.68], text: "4", color: "b" } }] },
      { say: { vi: "Viết thêm số 0 để chia tiếp: 40 ÷ 8 = 5. Vậy 3.468 ÷ 0.8 = 4.335.", en: "Write a 0 to carry on: 40 ÷ 8 = 5. So 3.468 ÷ 0.8 = 4.335." }, show: [{ note: { at: [7.9, 1.4], text: "0", big: true } }, { note: { at: [7.9, 2.5], text: "5", big: true, color: "c" } }, { calc: "3.468 ÷ 0.8 = 4.335" }] }
    ]
  },
  // ---- 4.4 Making decimal calculations easier ----
  {
    book: "8", unit: 4, sec: "4.4", at: 1, page: 99,
    title: { vi: "Ví dụ mẫu 4.4b: 22 × 0.9", en: "Worked example 4.4b: 22 × 0.9" },
    steps: [
      { say: { vi: "Thay 0.9 bằng (1 − 0.1).", en: "Replace 0.9 with (1 − 0.1)." }, show: [{ calc: "22 × 0.9 = 22 × (1 − 0.1)" }] },
      { say: { vi: "Tính 22 × 1 và 22 × 0.1.", en: "Work out 22 × 1 and 22 × 0.1." }, show: [{ calc: "22 × 0.9 = 22 × (1 − 0.1)" }, { calc: "= 22 × 1 − 22 × 0.1" }, { calc: "= 22 − 2.2" }] },
      { say: { vi: "Trừ 2.2 khỏi 22 bằng cách trừ 2 trước…", en: "Now subtract 2.2 from 22 by subtracting the 2 first…" }, show: [{ calc: "22 × 0.9 = 22 × (1 − 0.1)" }, { calc: "= 22 × 1 − 22 × 0.1" }, { calc: "= 22 − 2.2" }, { calc: "= 22 − 2 − 0.2" }] },
      { say: { vi: "…rồi trừ tiếp 0.2.", en: "…and then subtracting the 0.2." }, show: [{ calc: "22 × 0.9 = 22 × (1 − 0.1)" }, { calc: "= 22 × 1 − 22 × 0.1" }, { calc: "= 22 − 2.2" }, { calc: "= 22 − 2 − 0.2" }, { calc: "= 20 − 0.2" }] },
      { say: { vi: "Kết quả là 19.8.", en: "This gives an answer of 19.8." }, show: [{ calc: "22 × 0.9 = 22 × (1 − 0.1)" }, { calc: "= 22 × 1 − 22 × 0.1" }, { calc: "= 22 − 2.2" }, { calc: "= 22 − 2 − 0.2" }, { calc: "= 20 − 0.2" }, { calc: "= 19.8" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.4", at: 2, page: 99,
    title: { vi: "Ví dụ mẫu 4.4c: 4 × 12.6 × 2.5", en: "Worked example 4.4c: 4 × 12.6 × 2.5" },
    steps: [
      { say: { vi: "Phép nhân làm theo thứ tự nào cũng được. Để ý 4 × 2.5 = 10 nên đổi chỗ các thừa số.", en: "You can do the multiplications in any order. Notice that 4 × 2.5 = 10, so rearrange the question." }, show: [{ calc: "4 × 12.6 × 2.5 = 4 × 2.5 × 12.6" }] },
      { say: { vi: "Thay 4 × 2.5 bằng 10.", en: "Replace 4 × 2.5 with 10." }, show: [{ calc: "4 × 12.6 × 2.5 = 4 × 2.5 × 12.6" }, { calc: "= 10 × 12.6" }] },
      { say: { vi: "Nhân với 10 thì rất dễ.", en: "Multiplying by 10 is easy." }, show: [{ calc: "4 × 12.6 × 2.5 = 4 × 2.5 × 12.6" }, { calc: "= 10 × 12.6" }, { calc: "= 126" }] }
    ]
  },
  {
    book: "8", unit: 4, sec: "4.4", at: 3, page: 99,
    title: { vi: "Ví dụ mẫu 4.4d: 12 × 0.15", en: "Worked example 4.4d: 12 × 0.15" },
    steps: [
      { say: { vi: "Tách 0.15 thành thừa số: 0.15 = 0.5 × 0.3.", en: "Use factors of 15 to make the calculation easier: 0.15 = 0.5 × 0.3." }, show: [{ calc: "12 × 0.15 = 12 × 0.5 × 0.3" }] },
      { say: { vi: "12 × 0.5 là phép tính dễ hơn nên làm trước: 12 × 0.5 = 6.", en: "12 × 0.5 is the easier calculation, so do this first: 12 × 0.5 = 6." }, show: [{ calc: "12 × 0.15 = 12 × 0.5 × 0.3" }, { calc: "= 6 × 0.3" }] },
      { say: { vi: "Thay 0.3 bằng 3 ÷ 10.", en: "Replace 0.3 with 3 ÷ 10." }, show: [{ calc: "12 × 0.15 = 12 × 0.5 × 0.3" }, { calc: "= 6 × 0.3" }, { calc: "= 6 × 3 ÷ 10" }] },
      { say: { vi: "Tính 3 × 6 = 18.", en: "Then do 3 × 6 = 18." }, show: [{ calc: "12 × 0.15 = 12 × 0.5 × 0.3" }, { calc: "= 6 × 0.3" }, { calc: "= 6 × 3 ÷ 10" }, { calc: "= 18 ÷ 10" }] },
      { say: { vi: "Cuối cùng 18 ÷ 10 = 1.8.", en: "Finally 18 ÷ 10 = 1.8." }, show: [{ calc: "12 × 0.15 = 12 × 0.5 × 0.3" }, { calc: "= 6 × 0.3" }, { calc: "= 6 × 3 ÷ 10" }, { calc: "= 18 ÷ 10" }, { calc: "= 1.8" }] }
    ]
  }
);
