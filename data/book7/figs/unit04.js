// 📖 Book figures of Unit 4 "Decimals" (Learner's Book 7, pages 76–101), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 4.1 Ordering decimals ----
  {
    book: "7", unit: 4, sec: "4.1", at: 0, page: 78,
    title: { vi: "Cùng phần nguyên: sắp xếp 2.82, 2.6 và 2.816", en: "Same whole-number parts: ordering 2.82, 2.6 and 2.816" },
    grid: { rows: [["", "1", ".", "1/10", "1/100", "1/1000"], ["2.82", 2, ".", 8, 2, ""], ["2.6", 2, ".", 6, "", ""], ["2.816", 2, ".", 8, 1, 6]], head: 1, side: true },
    steps: [
      { say: { vi: "Ba số thập phân của sách, mỗi chữ số viết vào đúng hàng của nó.", en: "The book's three decimal numbers, each digit written in its own place." }, show: [] },
      { say: { vi: "Cả ba số có cùng phần nguyên là 2, nên chưa biết số nào nhỏ hơn.", en: "They all have the same whole number of 2, so this does not tell us which is smaller." }, show: [{ hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "So sánh hàng phần mười: 6 nhỏ hơn 8 nên 2.6 là số nhỏ nhất. Hai số kia đều có 8 phần mười.", en: "Compare the tenths: 6 is less than 8, so 2.6 is the smallest. The other two numbers both have 8 tenths." }, show: [{ hl: [[1, 3], [2, 3], [3, 3]] }] },
      { say: { vi: "Xét tiếp hàng phần trăm của hai số còn lại: 1 nhỏ hơn 2 nên 2.816 nhỏ hơn 2.82.", en: "Now look at the hundredths of the other two: 1 is less than 2, so 2.816 is smaller than 2.82." }, show: [{ hl: [[1, 4], [3, 4]] }] },
      { say: { vi: "Thứ tự từ nhỏ đến lớn là 2.6, 2.816, 2.82.", en: "So, in order of size, the numbers are 2.6, 2.816, 2.82." }, show: [{ calc: "2.6,  2.816,  2.82" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.1", at: 1, page: 79,
    title: { vi: "Ví dụ mẫu 4.1: viết các số thập phân theo thứ tự", en: "Worked example 4.1: decimal numbers in order of size" },
    grid: { rows: [["", "1", ".", "1/10", "1/100"], ["4.66", 4, ".", 6, 6], ["4.6", 4, ".", 6, 0], ["4.08", 4, ".", 0, 8]], head: 1, side: true, hide: [[2, 4]] },
    steps: [
      { say: { vi: "a) 6.8, 4.23, 7.811, 0.77 có phần nguyên khác nhau (6, 4, 7, 0), nên chỉ cần xếp theo phần nguyên.", en: "a) 6.8, 4.23, 7.811 and 0.77 have different whole-number parts (6, 4, 7 and 0), so just put them in order of their whole-number parts." }, show: [{ calc: "a   0.77,  4.23,  6.8,  7.811" }] },
      { say: { vi: "b) 4.66, 4.6, 4.08 ở trong bảng: cả ba có cùng phần nguyên là 4.", en: "b) 4.66, 4.6 and 4.08 are in the table: they all have the same whole-number part, 4." }, show: [{ hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "So sánh hàng phần mười. 4.08 có 0 phần mười, ít nhất, nên đứng đầu.", en: "Start by comparing the tenths. 4.08 has the smallest number of tenths (0 tenths), so it comes first." }, show: [{ hl: [[1, 3], [2, 3], [3, 3]] }] },
      { say: { vi: "4.6 và 4.66 cùng có 6 phần mười nên so sánh hàng phần trăm. 4.6 bằng 4.60, tức là có 0 phần trăm.", en: "4.6 and 4.66 both have 6 tenths, so compare the hundredths. 4.6 is the same as 4.60, so it has 0 hundredths." }, show: [{ reveal: [[2, 4]] }, { hl: [[1, 4], [2, 4]] }] },
      { say: { vi: "0 nhỏ hơn 6 nên 4.6 đứng trước 4.66.", en: "0 is less than 6, so 4.6 comes before 4.66." }, show: [{ calc: "b   4.08,  4.6,  4.66" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.1", at: 2, page: 80,
    title: { vi: "Cách của Ulrika: sắp xếp 4.23, 4.6 và 4.179", en: "Ulrika's method: ordering 4.23, 4.6 and 4.179" },
    grid: { rows: [["Number", "3 decimal places", "Compare"], ["4.23", "4.230", "230"], ["4.6", "4.600", "600"], ["4.179", "4.179", "179"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [1, 2], [2, 2], [3, 2]] },
    steps: [
      { say: { vi: "Câu 6 trong sách cho thấy một cách khác. 4.179 có nhiều chữ số thập phân nhất: ba chữ số.", en: "Question 6 in the book shows a different method. 4.179 has the most decimal places: three." }, show: [{ hl: [[3, 0]] }] },
      { say: { vi: "Thêm chữ số 0 vào cuối để mọi số đều có ba chữ số thập phân.", en: "Give all the other numbers three decimal places by adding zeros at the end." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "Bây giờ so sánh 230, 600 và 179 như số tự nhiên: 179 nhỏ nhất, rồi 230, và 600 lớn nhất.", en: "Now compare 230, 600 and 179 like whole numbers: 179 is the smallest, then 230, and 600 is the biggest." }, show: [{ reveal: [[1, 2], [2, 2], [3, 2]] }, { hl: [[1, 2], [2, 2], [3, 2]] }] },
      { say: { vi: "Thứ tự từ nhỏ đến lớn là 4.179, 4.23, 4.6.", en: "In order of size, the numbers are 4.179, 4.23, 4.6." }, show: [{ calc: "4.179,  4.23,  4.6" }] }
    ]
  },
  // ---- 4.2 Adding and subtracting decimals ----
  {
    book: "7", unit: 4, sec: "4.2", at: 0, page: 83,
    title: { vi: "Ví dụ mẫu 4.3a: 27.52 + 4.8 bằng cách đặt tính", en: "Worked example 4.3a: 27.52 + 4.8 by a written method" },
    grid: { rows: [["", "2", "7", ".", "5", "2"], ["+", "", "4", ".", "8", "0"], ["", "3", "2", ".", "3", "2"], ["", "1", "1", "", "", ""]], head: 0, hide: [[1, 5], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Viết phép tính theo cột, các dấu thập phân thẳng hàng. Trước hết viết 4.8 thành 4.80.", en: "Write the calculation in columns with the decimal points in line. First write 4.8 as 4.80." }, show: [{ reveal: [[1, 5]] }, { hl: [[1, 5]] }] },
      { say: { vi: "Bắt đầu từ cột phần trăm.", en: "Start with the hundredths column." }, show: [{ reveal: [[2, 5]] }, { hl: [[0, 5], [1, 5]] }, { calc: "2 + 0 = 2" }] },
      { say: { vi: "Cộng cột phần mười: được 13. Viết 3 và nhớ 1. Đừng quên dấu thập phân ở kết quả.", en: "Next add the tenths: 13. Write down the 3 and carry the 1. Remember the decimal point in the answer." }, show: [{ reveal: [[2, 4], [2, 3], [3, 2]] }, { hl: [[0, 4], [1, 4]] }, { calc: "5 + 8 = 13" }] },
      { say: { vi: "Cộng cột đơn vị, kể cả số nhớ: được 12. Viết 2 và nhớ 1.", en: "Now add the units, with the carried 1: 12. Write down the 2 and carry the 1." }, show: [{ reveal: [[2, 2], [3, 1]] }, { hl: [[0, 2], [1, 2]] }, { calc: "7 + 4 + 1 = 12" }] },
      { say: { vi: "Cuối cùng cộng cột chục. Vậy 27.52 + 4.8 = 32.32.", en: "Finally, add the tens. So 27.52 + 4.8 = 32.32." }, show: [{ reveal: [[2, 1]] }, { calc: "2 + 1 = 3" }, { calc: "27.52 + 4.8 = 32.32" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.2", at: 1, page: 83,
    title: { vi: "Ví dụ mẫu 4.3b: 43.6 − 5.45 bằng cách đặt tính", en: "Worked example 4.3b: 43.6 − 5.45 by a written method" },
    grid: { rows: [["", "4", "3", ".", "6", "0"], ["−", "", "5", ".", "4", "5"], ["", "3", "8", ".", "1", "5"]], head: 0, hide: [[0, 5], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5]] },
    steps: [
      { say: { vi: "Trước hết viết 43.6 thành 43.60 để hai số có cùng số chữ số thập phân.", en: "First, write 43.6 as 43.60 so that both numbers have the same number of decimal places." }, show: [{ reveal: [[0, 5]] }, { hl: [[0, 5]] }] },
      { say: { vi: "Cột phần trăm: không lấy 5 từ 0 được, nên mượn 1 ở 6 phần mười (còn 5 phần mười).", en: "Hundredths column: you can't take 5 from 0, so borrow from the 6 tenths (5 tenths are left)." }, show: [{ reveal: [[2, 5]] }, { hl: [[0, 5], [1, 5], [0, 4]] }, { calc: "10 − 5 = 5" }] },
      { say: { vi: "Trừ cột phần mười: bây giờ là 5 phần mười trừ 4 phần mười.", en: "Now subtract the tenths: there are 5 tenths now, take away 4 tenths." }, show: [{ reveal: [[2, 4], [2, 3]] }, { hl: [[0, 4], [1, 4]] }, { calc: "5 − 4 = 1" }] },
      { say: { vi: "Cột đơn vị: không lấy 5 từ 3 được, nên mượn 1 ở 4 chục (còn 3 chục).", en: "Units column: you can't take 5 from 3, so borrow from the 4 tens (3 tens are left)." }, show: [{ reveal: [[2, 2]] }, { hl: [[0, 2], [1, 2], [0, 1]] }, { calc: "13 − 5 = 8" }] },
      { say: { vi: "Cuối cùng trừ cột chục. Vậy 43.6 − 5.45 = 38.15.", en: "Finally, subtract the tens. So 43.6 − 5.45 = 38.15." }, show: [{ reveal: [[2, 1]] }, { calc: "3 − 0 = 3" }, { calc: "43.6 − 5.45 = 38.15" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.2", at: 2, page: 82,
    title: { vi: "Ví dụ mẫu 4.2a: nhẩm 2.3 + 7.8", en: "Worked example 4.2a: 2.3 + 7.8 mentally" },
    steps: [
      { say: { vi: "Tách mỗi số thành phần nguyên và phần thập phân.", en: "Separate the numbers into whole-number parts and decimal parts." }, show: [{ calc: "2.3 + 7.8 = 2 + 7 + 0.3 + 0.8" }] },
      { say: { vi: "Cộng riêng các phần nguyên và cộng riêng các phần thập phân.", en: "Separately, add the whole-number parts and add the decimal parts." }, show: [{ calc: "2.3 + 7.8 = 2 + 7 + 0.3 + 0.8" }, { calc: "= 9 + 1.1" }] },
      { say: { vi: "Cộng kết quả phần nguyên với kết quả phần thập phân.", en: "Add the whole-number answer to the decimal answer." }, show: [{ calc: "2.3 + 7.8 = 2 + 7 + 0.3 + 0.8" }, { calc: "= 9 + 1.1" }, { calc: "= 10.1" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.2", at: 3, page: 82,
    title: { vi: "Ví dụ mẫu 4.2b, c: làm tròn rồi bù lại", en: "Worked example 4.2b, c: round, then adjust" },
    steps: [
      { say: { vi: "b) 6.9 + 12.4: làm tròn 6.9 lên 7. Ta đã cộng thừa 0.1 nên phải trừ lại 0.1.", en: "b) 6.9 + 12.4: round 6.9 up to 7. That adds 0.1 too much, so 0.1 must be subtracted." }, show: [{ calc: "6.9 + 12.4 = 7 + 12.4 − 0.1" }] },
      { say: { vi: "Cộng 7 với 12.4, rồi trừ 0.1.", en: "Add 7 to 12.4, then subtract 0.1." }, show: [{ calc: "6.9 + 12.4 = 7 + 12.4 − 0.1" }, { calc: "= 19.4 − 0.1" }, { calc: "= 19.3" }] },
      { say: { vi: "c) 13.3 − 5.8: làm tròn 5.8 lên 6. Ta đã trừ thừa 0.2 nên phải cộng lại 0.2.", en: "c) 13.3 − 5.8: round 5.8 up to 6. That takes away 0.2 too much, so 0.2 must be added back." }, show: [{ calc: "13.3 − 5.8 = 13.3 − 6 + 0.2" }] },
      { say: { vi: "Lấy 13.3 trừ 6, rồi cộng 0.2.", en: "Subtract 6 from 13.3, then add 0.2." }, show: [{ calc: "13.3 − 5.8 = 13.3 − 6 + 0.2" }, { calc: "= 7.3 + 0.2" }, { calc: "= 7.5" }] }
    ]
  },
  // ---- 4.3 Multiplying decimals ----
  {
    book: "7", unit: 4, sec: "4.3", at: 0, page: 88,
    title: { vi: "Ví dụ mẫu 4.4b: 476 × 3.7 bằng cách đặt tính", en: "Worked example 4.4b: 476 × 3.7 by a written method" },
    grid: { rows: [["", "", "", "4", "7", "6"], ["×", "", "", "", "3", "7"], ["", "", "3", "3", "3", "2"], ["+", "1", "4", "2", "8", "0"], ["", "1", "7", "6", "1", "2"]], head: 0, hide: [[2, 2], [2, 3], [2, 4], [2, 5], [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5]] },
    steps: [
      { say: { vi: "Bỏ dấu thập phân đi: tính 476 × 37 như với số tự nhiên.", en: "Do the multiplication without the decimal point: 476 × 37." }, show: [{ calc: "476 × 3.7   →   476 × 37" }] },
      { say: { vi: "Tính 476 × 7.", en: "Work out 476 × 7." }, show: [{ reveal: [[2, 2], [2, 3], [2, 4], [2, 5]] }, { calc: "476 × 7 = 3332" }] },
      { say: { vi: "Tính 476 × 30.", en: "Work out 476 × 30." }, show: [{ reveal: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5]] }, { calc: "476 × 30 = 14280" }] },
      { say: { vi: "Cộng hai kết quả lại.", en: "Add together the answers to the multiplications." }, show: [{ reveal: [[3, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5]] }, { calc: "3332 + 14280 = 17612" }] },
      { say: { vi: "Đặt lại dấu thập phân: đề bài có 1 chữ số sau dấu thập phân nên kết quả cũng có 1 chữ số sau dấu thập phân.", en: "Put the decimal point back: there is one digit after the decimal point in the question, so there must be one digit after the decimal point in the answer." }, show: [{ calc: "476 × 3.7 = 1761.2" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.3", at: 1, page: 88,
    title: { vi: "Ví dụ mẫu 4.4a: nhân nhẩm số thập phân", en: "Worked example 4.4a: multiplying decimals mentally" },
    steps: [
      { say: { vi: "i) 0.002 × 4: trước hết nhân như không có dấu thập phân.", en: "i) 0.002 × 4: first do the multiplication without the decimal point." }, show: [{ calc: "2 × 4 = 8" }] },
      { say: { vi: "Đề bài có 3 chữ số sau dấu thập phân nên kết quả cũng phải có 3 chữ số sau dấu thập phân.", en: "There are three digits after the decimal point in the question, so there must be three digits after the decimal point in the answer." }, show: [{ calc: "2 × 4 = 8" }, { calc: "0.002 × 4 = 0.008" }] },
      { say: { vi: "ii) 30 × 0.06: lại nhân như không có dấu thập phân.", en: "ii) 30 × 0.06: again do the multiplication without the decimal point." }, show: [{ calc: "30 × 6 = 180" }] },
      { say: { vi: "Đề bài có 2 chữ số sau dấu thập phân nên kết quả có 2 chữ số sau dấu thập phân.", en: "There are two digits after the decimal point in the question, so there must be two in the answer." }, show: [{ calc: "30 × 6 = 180" }, { calc: "30 × 0.06 = 1.80" }] },
      { say: { vi: "Viết 1.80 thành 1.8 vì số 0 ở cuối không cần thiết.", en: "You can write 1.80 as 1.8 because the zero is not needed." }, show: [{ calc: "30 × 6 = 180" }, { calc: "30 × 0.06 = 1.80" }, { calc: "30 × 0.06 = 1.8" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.3", at: 3, page: 90,
    title: { vi: "Cách của Raj: 0.45 × 372 và kiểm tra bằng ước lượng", en: "Raj's method: 0.45 × 372 and a check by estimation" },
    grid: { rows: [["×", "300", "70", "2"], ["40", "12 000", "2800", "80"], ["5", "1500", "350", "10"], ["Total", "13 500", "3150", "90"]], head: 1, side: true, hide: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]] },
    steps: [
      { say: { vi: "Câu 7 trong sách: Raj tính 45 × 372 trước. Bạn tách 372 thành 300 + 70 + 2 và 45 thành 40 + 5.", en: "Question 7 in the book: Raj first works out 45 × 372. He splits 372 into 300 + 70 + 2 and 45 into 40 + 5." }, show: [{ calc: "0.45 × 372   →   45 × 372" }] },
      { say: { vi: "Nhân từng phần với 40, rồi với 5.", en: "Multiply each part by 40, then by 5." }, show: [{ reveal: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3]] }] },
      { say: { vi: "Cộng từng cột, rồi cộng ba tổng lại.", en: "Add each column, then add the three totals." }, show: [{ reveal: [[3, 1], [3, 2], [3, 3]] }, { hl: [[3, 1], [3, 2], [3, 3]] }, { calc: "13500 + 3150 + 90 = 16740" }] },
      { say: { vi: "0.45 có 2 chữ số sau dấu thập phân nên kết quả cũng có 2 chữ số sau dấu thập phân.", en: "0.45 has two digits after the decimal point, so the answer has two digits after the decimal point." }, show: [{ calc: "0.45 × 372 = 167.40 = 167.4" }] },
      { say: { vi: "Kiểm tra: làm tròn 0.45 thành 0.5 và 372 thành 400. 200 gần với 167.4 nên dấu thập phân đặt đúng chỗ.", en: "Check: round 0.45 to 0.5 and 372 to 400. 200 is close to 167.4, so the decimal point is in the right place." }, show: [{ calc: "0.5 × 400 = 200 ✓" }] }
    ]
  },
  // ---- 4.4 Dividing decimals ----
  {
    book: "7", unit: 4, sec: "4.4", at: 0, page: 92,
    title: { vi: "Ví dụ mẫu 4.5a: 4.258 ÷ 2 bằng chia theo cột", en: "Worked example 4.5a: 4.258 ÷ 2 by short division" },
    graph: { x: [0, 10], y: [0.5, 3.1], plain: true, equal: true, h: 150 },
    steps: [
      { say: { vi: "Viết phép chia theo cột: số chia 2 ở ngoài, số bị chia 4.258 ở trong.", en: "Set out the short division: the 2 outside, 4.258 inside." }, show: [{ note: { at: [2.6, 1.4], text: "2", big: true } }, { curve: { pts: [[3.1, 0.9], [3.1, 2], [7.7, 2]] } }, { note: { at: [3.7, 1.4], text: "4", big: true } }, { note: { at: [4.2, 1.4], text: ".", big: true } }, { note: { at: [4.9, 1.4], text: "2", big: true } }, { note: { at: [6, 1.4], text: "5", big: true } }, { note: { at: [7.1, 1.4], text: "8", big: true } }] },
      { say: { vi: "Trước hết 4 ÷ 2 = 2. Viết 2 ở trên chữ số 4.", en: "First, work out 4 ÷ 2 = 2. Write 2 above the 4." }, show: [{ note: { at: [3.7, 2.5], text: "2", big: true, color: "c" } }, { calc: "4 ÷ 2 = 2" }] },
      { say: { vi: "Viết dấu thập phân ở thương, thẳng cột với dấu thập phân của số bị chia.", en: "Now write the decimal point in the answer, above the decimal point in the question." }, show: [{ note: { at: [4.2, 2.5], text: ".", big: true, color: "c" } }] },
      { say: { vi: "Chia tiếp: 2 ÷ 2 = 1, viết 1 ở trên chữ số 2. Rồi 5 ÷ 2 = 2 dư 1: viết 2 ở trên chữ số 5 và nhớ 1 sang chữ số 8.", en: "Continue: 2 ÷ 2 = 1, so write 1 above the 2. Then 5 ÷ 2 = 2 r 1 (r means remainder): write 2 above the 5 and carry the 1 onto the 8." }, show: [{ note: { at: [4.9, 2.5], text: "1", big: true, color: "c" } }, { note: { at: [6, 2.5], text: "2", big: true, color: "c" } }, { note: { at: [6.72, 1.68], text: "1", color: "b" } }, { calc: "2 ÷ 2 = 1" }, { calc: "5 ÷ 2 = 2 r 1" }] },
      { say: { vi: "18 ÷ 2 = 9, chia hết. Viết 9 ở trên. Vậy 4.258 ÷ 2 = 2.129.", en: "18 ÷ 2 = 9 exactly. Write 9 above. So 4.258 ÷ 2 = 2.129." }, show: [{ note: { at: [7.1, 2.5], text: "9", big: true, color: "c" } }, { calc: "18 ÷ 2 = 9" }, { calc: "4.258 ÷ 2 = 2.129" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.4", at: 1, page: 93,
    title: { vi: "Ví dụ mẫu 4.5b: 41.481 ÷ 18", en: "Worked example 4.5b: 41.481 ÷ 18" },
    graph: { x: [0, 10], y: [0.5, 3.1], plain: true, equal: true, h: 150 },
    steps: [
      { say: { vi: "Viết phép chia theo cột: số chia 18 ở ngoài, số bị chia 41.481 ở trong.", en: "Set out the short division: 18 outside, 41.481 inside." }, show: [{ note: { at: [2.3, 1.4], text: "18", big: true } }, { curve: { pts: [[3, 0.9], [3, 2], [9.3, 2]] } }, { note: { at: [3.6, 1.4], text: "4", big: true } }, { note: { at: [4.4, 1.4], text: "1", big: true } }, { note: { at: [4.85, 1.4], text: ".", big: true } }, { note: { at: [5.7, 1.4], text: "4", big: true } }, { note: { at: [6.7, 1.4], text: "8", big: true } }, { note: { at: [7.7, 1.4], text: "1", big: true } }] },
      { say: { vi: "41 ÷ 18 = 2 dư 5. Viết 2 ở trên chữ số 1, nhớ 5 sang chữ số 4, rồi viết dấu thập phân ở thương.", en: "41 ÷ 18 = 2 r 5. Write 2 above the 1, carry the 5 onto the 4, then write the decimal point in the answer." }, show: [{ note: { at: [4.4, 2.5], text: "2", big: true, color: "c" } }, { note: { at: [5.32, 1.68], text: "5", color: "b" } }, { note: { at: [4.85, 2.5], text: ".", big: true, color: "c" } }, { calc: "41 ÷ 18 = 2 r 5" }] },
      { say: { vi: "54 ÷ 18 = 3, chia hết: viết 3. Rồi 8 ÷ 18 = 0 dư 8: viết 0 ở trên chữ số 8 và nhớ 8 sang chữ số 1.", en: "54 ÷ 18 = 3 exactly: write 3. Then 8 ÷ 18 = 0 r 8: write the 0 above the 8 and carry the 8 onto the 1." }, show: [{ note: { at: [5.7, 2.5], text: "3", big: true, color: "c" } }, { note: { at: [6.7, 2.5], text: "0", big: true, color: "c" } }, { note: { at: [7.32, 1.68], text: "8", color: "b" } }, { calc: "54 ÷ 18 = 3" }, { calc: "8 ÷ 18 = 0 r 8" }] },
      { say: { vi: "81 ÷ 18 = 4 dư 9. Viết 4, rồi viết thêm một chữ số 0 mới và nhớ 9 sang đó.", en: "81 ÷ 18 = 4 r 9. Write 4, then write a new zero and carry the 9 onto it." }, show: [{ note: { at: [7.7, 2.5], text: "4", big: true, color: "c" } }, { note: { at: [8.7, 1.4], text: "0", big: true } }, { note: { at: [8.32, 1.68], text: "9", color: "b" } }, { calc: "81 ÷ 18 = 4 r 9" }] },
      { say: { vi: "90 ÷ 18 = 5, chia hết. Vậy 41.481 ÷ 18 = 2.3045.", en: "90 ÷ 18 = 5 exactly. So 41.481 ÷ 18 = 2.3045." }, show: [{ note: { at: [8.7, 2.5], text: "5", big: true, color: "c" } }, { calc: "90 ÷ 18 = 5" }, { calc: "41.481 ÷ 18 = 2.3045" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.4", at: 2, page: 96,
    title: { vi: "Cách của Zara: 8.46 ÷ 7, làm tròn đến 2 chữ số thập phân", en: "Zara's method: 8.46 ÷ 7 correct to 2 d.p." },
    graph: { x: [0, 10], y: [0.5, 3.1], plain: true, equal: true, h: 150 },
    steps: [
      { say: { vi: "Câu 12 trong sách: Zara phải viết kết quả đến 2 chữ số thập phân (2 d.p.), nên bạn chỉ cần chia đến 3 chữ số thập phân.", en: "Question 12 in the book: Zara must give her answer to 2 d.p., so she needs to work out the division to only 3 d.p." }, show: [{ note: { at: [2.6, 1.4], text: "7", big: true } }, { curve: { pts: [[3.1, 0.9], [3.1, 2], [9, 2]] } }, { note: { at: [3.7, 1.4], text: "8", big: true } }, { note: { at: [4.2, 1.4], text: ".", big: true } }, { note: { at: [5.1, 1.4], text: "4", big: true } }, { note: { at: [6.1, 1.4], text: "6", big: true } }] },
      { say: { vi: "8 ÷ 7 = 1 dư 1. Viết 1, viết dấu thập phân, nhớ 1 sang chữ số 4. Rồi 14 ÷ 7 = 2.", en: "8 ÷ 7 = 1 r 1. Write 1 and the decimal point, and carry the 1 onto the 4. Then 14 ÷ 7 = 2." }, show: [{ note: { at: [3.7, 2.5], text: "1", big: true, color: "c" } }, { note: { at: [4.2, 2.5], text: ".", big: true, color: "c" } }, { note: { at: [4.72, 1.68], text: "1", color: "b" } }, { note: { at: [5.1, 2.5], text: "2", big: true, color: "c" } }] },
      { say: { vi: "6 ÷ 7 = 0 dư 6. Viết 0, rồi viết thêm một chữ số 0 vào số bị chia và nhớ 6 sang đó.", en: "6 ÷ 7 = 0 r 6. Write 0, then write a zero at the end of 8.46 and carry the 6 onto it." }, show: [{ note: { at: [6.1, 2.5], text: "0", big: true, color: "c" } }, { note: { at: [7.1, 1.4], text: "0", big: true } }, { note: { at: [6.72, 1.68], text: "6", color: "b" } }] },
      { say: { vi: "60 ÷ 7 = 8 dư 4. Đã có 3 chữ số thập phân nên dừng lại: phép chia còn tiếp tục.", en: "60 ÷ 7 = 8 r 4. That is 3 decimal places, so she stops here: the division carries on." }, show: [{ note: { at: [7.1, 2.5], text: "8", big: true, color: "c" } }, { note: { at: [8.1, 1.4], text: "0", big: true } }, { note: { at: [7.72, 1.68], text: "4", color: "b" } }, { note: { at: [8.1, 2.5], text: "…", big: true, color: "c" } }] },
      { say: { vi: "Chữ số thập phân thứ ba là 8 nên làm tròn lên: 1.208… thành 1.21.", en: "The third decimal digit is 8, so round up: 1.208… becomes 1.21." }, show: [{ calc: "8.46 ÷ 7 = 1.208… = 1.21 (2 d.p.)" }] }
    ]
  },
  // ---- 4.5 Making decimal calculations easier ----
  {
    book: "7", unit: 4, sec: "4.5", at: 0, page: 97,
    title: { vi: "Ví dụ mẫu 4.6a: 0.06 × 3500", en: "Worked example 4.6a: 0.06 × 3500" },
    steps: [
      { say: { vi: "Viết 0.06 theo giá trị hàng: 6 phần trăm, tức là 6 chia cho 100.", en: "Write 0.06 using its place value: 6 hundredths, which is 6 divided by 100." }, show: [{ calc: "0.06 = 6/100 = 6 ÷ 100" }] },
      { say: { vi: "Viết lại phép nhân với 6 ÷ 100 thay cho 0.06.", en: "Rewrite the decimal as a division." }, show: [{ calc: "0.06 × 3500 = 6 ÷ 100 × 3500" }] },
      { say: { vi: "Phép × và ÷ làm theo thứ tự nào cũng được. Tính 3500 ÷ 100 trước, được 6 × 35.", en: "You can do the × and ÷ in any order. Do 3500 ÷ 100 first, then 6 × 35." }, show: [{ calc: "0.06 × 3500 = 6 ÷ 100 × 3500" }, { calc: "= 6 × 3500 ÷ 100" }, { calc: "= 6 × 35" }] },
      { say: { vi: "Tách 35 thành 30 + 5 để nhân dễ hơn.", en: "Use partitioning to make the multiplication easier: 35 = 30 + 5." }, show: [{ calc: "0.06 × 3500 = 6 ÷ 100 × 3500" }, { calc: "= 6 × 3500 ÷ 100" }, { calc: "= 6 × 35" }, { calc: "= 6 × 30 + 6 × 5" }] },
      { say: { vi: "Cộng hai tích lại: kết quả là 210.", en: "Add the two products: the answer is 210." }, show: [{ calc: "0.06 × 3500 = 6 ÷ 100 × 3500" }, { calc: "= 6 × 3500 ÷ 100" }, { calc: "= 6 × 35" }, { calc: "= 6 × 30 + 6 × 5" }, { calc: "= 180 + 30" }, { calc: "= 210" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.5", at: 1, page: 97,
    title: { vi: "Ví dụ mẫu 4.6b: 8.2 × 9", en: "Worked example 4.6b: 8.2 × 9" },
    steps: [
      { say: { vi: "Thay 9 bằng (10 − 1).", en: "Swap the 9 for (10 − 1)." }, show: [{ calc: "8.2 × 9 = 8.2 × (10 − 1)" }] },
      { say: { vi: "Tính riêng 8.2 × 10 và 8.2 × 1.", en: "Separately, work out 8.2 × 10 and 8.2 × 1." }, show: [{ calc: "8.2 × 9 = 8.2 × (10 − 1)" }, { calc: "= 8.2 × 10 − 8.2 × 1" }, { calc: "= 82 − 8.2" }] },
      { say: { vi: "Lấy 82 trừ 8.2: trừ 8 trước…", en: "Now subtract 8.2 from 82: first subtract the 8…" }, show: [{ calc: "8.2 × 9 = 8.2 × (10 − 1)" }, { calc: "= 8.2 × 10 − 8.2 × 1" }, { calc: "= 82 − 8.2" }, { calc: "= 82 − 8 − 0.2" }] },
      { say: { vi: "…rồi trừ tiếp 0.2.", en: "…and then subtract the 0.2." }, show: [{ calc: "8.2 × 9 = 8.2 × (10 − 1)" }, { calc: "= 8.2 × 10 − 8.2 × 1" }, { calc: "= 82 − 8.2" }, { calc: "= 82 − 8 − 0.2" }, { calc: "= 74 − 0.2" }] },
      { say: { vi: "Kết quả là 73.8.", en: "This gives an answer of 73.8." }, show: [{ calc: "8.2 × 9 = 8.2 × (10 − 1)" }, { calc: "= 8.2 × 10 − 8.2 × 1" }, { calc: "= 82 − 8.2" }, { calc: "= 82 − 8 − 0.2" }, { calc: "= 74 − 0.2" }, { calc: "= 73.8" }] }
    ]
  },
  {
    book: "7", unit: 4, sec: "4.5", at: 3, page: 98,
    title: { vi: "Ví dụ mẫu 4.6c: 12.56 ÷ 40", en: "Worked example 4.6c: 12.56 ÷ 40" },
    graph: { x: [0, 10], y: [0.4, 2.6], plain: true, equal: true, h: 140 },
    steps: [
      { say: { vi: "Viết phép chia 12.56 ÷ 40 dưới dạng phân số. Chia cho 40 không dễ.", en: "Write the division 12.56 ÷ 40 as a fraction. Dividing by 40 isn't easy." }, show: [{ note: { at: [1.5, 1.5], text: "12.56 ÷ 40 =", big: true } }, { note: { at: [3.5, 1.92], text: "12.56", big: true } }, { curve: { pts: [[2.95, 1.5], [4.05, 1.5]] } }, { note: { at: [3.5, 1.08], text: "40", big: true } }] },
      { say: { vi: "Chia cả tử số và mẫu số cho 10.", en: "Start by dividing the top and bottom of the fraction by 10." }, show: [{ note: { at: [4.45, 1.5], text: "=", big: true } }, { note: { at: [5.85, 1.92], text: "12.56 ÷ 10", big: true, color: "b" } }, { curve: { pts: [[4.85, 1.5], [6.85, 1.5]] } }, { note: { at: [5.85, 1.08], text: "40 ÷ 10", big: true, color: "b" } }] },
      { say: { vi: "Bây giờ chỉ còn phải chia số thập phân 1.256 cho 4.", en: "Now you only have to divide the decimal 1.256 by 4." }, show: [{ note: { at: [7.25, 1.5], text: "=", big: true } }, { note: { at: [8.2, 1.92], text: "1.256", big: true } }, { curve: { pts: [[7.65, 1.5], [8.75, 1.5]] } }, { note: { at: [8.2, 1.08], text: "4", big: true } }] },
      { say: { vi: "Chia 1.256 cho 4 theo cách em thích. Kết quả cuối cùng là 0.314.", en: "Use your favourite method to divide 1.256 by 4. The final answer is 0.314." }, show: [{ calc: "12.56 ÷ 40 = 1.256 ÷ 4 = 0.314" }] }
    ]
  }
);
