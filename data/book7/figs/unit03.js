// 📖 Book figures of Unit 3 "Place value and rounding" (Learner's Book 7, pages 62–75), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 3.1 Multiplying and dividing by powers of 10 ----
  {
    book: "7", unit: 3, sec: "3.1", at: 0, page: 64,
    title: { vi: "Các lũy thừa của 10 và Ví dụ mẫu 3.1", en: "Powers of 10 and Worked example 3.1" },
    grid: { rows: [["10", "", "10¹"], ["100", "10 × 10", "10²"], ["1000", "10 × 10 × 10", "10³"], ["10 000", "10 × 10 × 10 × 10", "10⁴"]], head: 0, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Có thể viết 10, 100, 1000, 10 000, … thành lũy thừa của 10. 10 là mười mũ 1, hay đơn giản là 10.", en: "You can write 10, 100, 1000, 10 000, … as powers of 10. 10 is ten to the power of 1, or simply 10." }, show: [{ hl: [[0, 2]] }] },
      { say: { vi: "100 = 10 × 10. Đó là mười mũ 2, hay '10 bình phương'.", en: "100 = 10 × 10. It is ten to the power of 2, or '10 squared'." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 2]] }] },
      { say: { vi: "1000 là mười mũ 3, hay '10 lập phương'. 10 000 là mười mũ 4.", en: "1000 is ten to the power of 3, or '10 cubed'. 10 000 is ten to the power of 4." }, show: [{ reveal: [[2, 1], [2, 2], [3, 1], [3, 2]] }, { hl: [[2, 2], [3, 2]] }] },
      { say: { vi: "Số mũ là số thừa số 10 nhân với nhau. Nó cũng bằng số chữ số 0 đứng sau chữ số 1.", en: "The index is the number of 10s that you multiply together. It is also the number of zeros that follow the digit 1." }, show: [{ hl: [[3, 0], [3, 2]] }, { calc: "10 000 = 10⁴" }] },
      { say: { vi: "Ví dụ mẫu 3.1 a) 10⁶ là sáu số 10 nhân với nhau: số 1 kèm sáu chữ số 0, tức là một triệu.", en: "Worked example 3.1 a) 10⁶ is six 10s multiplied together: a 1 followed by six zeros, which is one million." }, show: [{ calc: "10⁶ = 10 × 10 × 10 × 10 × 10 × 10" }, { calc: "10⁶ = 1 000 000 = one million" }] },
      { say: { vi: "b) Sau số 1 trong 100 000 có năm chữ số 0, nên 100 000 = 10⁵.", en: "b) There are five zeros after the 1 in 100 000, so 100 000 = 10⁵." }, show: [{ calc: "100 000 = 10⁵" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.1", at: 1, page: 65,
    title: { vi: "Ví dụ mẫu 3.2 a, b: nhân với lũy thừa của 10", en: "Worked example 3.2 a, b: multiplying by a power of 10" },
    grid: { rows: [["10⁵", "10⁴", "10³", "10²", "10", "1"], ["", "", "", "", "2", "3"], ["2", "3", "0", "0", "0", "0"]], head: 1, hide: [[2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5]] },
    steps: [
      { say: { vi: "a) 23 × 10⁴. 10⁴ chính là 10 000. Bắt đầu với 23 trên bảng giá trị theo hàng.", en: "a) 23 × 10⁴. 10⁴ is the same as 10 000. Start with 23 in the place value table." }, show: [{ hl: [[1, 4], [1, 5]] }, { calc: "23 × 10⁴ = 23 × 10 000" }] },
      { say: { vi: "Khi nhân với một lũy thừa của 10, các chữ số dời sang trái. Chữ số 2 và 3 dời bốn hàng sang trái.", en: "When you multiply by a power of 10, the digits move to the left. The digits 2 and 3 move four places to the left." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 0], [2, 1]] }, { calc: "23 × 10⁴ = 23 × 10 000" }] },
      { say: { vi: "Bốn chỗ trống được điền số 0.", en: "The four empty spaces are filled with zeros." }, show: [{ reveal: [[2, 2], [2, 3], [2, 4], [2, 5]] }, { hl: [[2, 2], [2, 3], [2, 4], [2, 5]] }, { calc: "23 × 10⁴ = 230 000" }] },
      { say: { vi: "b) 3.581 × 10⁶. 10⁶ chính là 1 000 000.", en: "b) 3.581 × 10⁶. 10⁶ is the same as 1 000 000." }, show: [{ calc: "3.581 × 10⁶ = 3.581 × 1 000 000" }] },
      { say: { vi: "Các chữ số 3, 5, 8 và 1 dời sáu hàng sang trái trên bảng giá trị theo hàng. Ba chỗ trống được điền số 0.", en: "The digits 3, 5, 8 and 1 move six places to the left in the place value table. The three empty spaces are filled with zeros." }, show: [{ calc: "3.581 × 10⁶ = 3.581 × 1 000 000" }, { calc: "= 3 581 000" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.1", at: 2, page: 65,
    title: { vi: "Ví dụ mẫu 3.2 c: chia cho lũy thừa của 10", en: "Worked example 3.2 c: dividing by a power of 10" },
    grid: { rows: [["10⁴", "10³", "10²", "10", "1", ".", "1/10", "1/100"], ["4", "5", "0", "0", "0", ".", "", ""], ["", "", "", "", "0", ".", "4", "5"]], head: 1, hide: [[2, 4], [2, 5], [2, 6], [2, 7]] },
    steps: [
      { say: { vi: "c) 45 000 ÷ 10⁵. 10⁵ chính là 100 000. Bắt đầu với 45 000 trên bảng giá trị theo hàng.", en: "c) 45 000 ÷ 10⁵. 10⁵ is the same as 100 000. Start with 45 000 in the place value table." }, show: [{ hl: [[1, 0], [1, 1]] }, { calc: "45 000 ÷ 10⁵ = 45 000 ÷ 100 000" }] },
      { say: { vi: "Khi chia cho một lũy thừa của 10, các chữ số dời sang phải. Chữ số 4 và 5 dời năm hàng sang phải.", en: "When you divide by a power of 10, the digits move to the right. The digits 4 and 5 move five places to the right." }, show: [{ reveal: [[2, 5], [2, 6], [2, 7]] }, { hl: [[2, 6], [2, 7]] }, { calc: "45 000 ÷ 10⁵ = 45 000 ÷ 100 000" }] },
      { say: { vi: "Chỗ trống trước dấu thập phân được điền số 0.", en: "The one empty space before the decimal point is filled with a zero." }, show: [{ reveal: [[2, 4]] }, { hl: [[2, 4]] }, { calc: "45 000 ÷ 10⁵ = 0.45" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.1", at: 3, page: 67,
    title: { vi: "Cách của Sofia và Maya để tính 4.56 × 10⁵", en: "Sofia's and Maya's methods for 4.56 × 10⁵" },
    graph: { x: [0, 10], y: [0, 3.4], plain: true, equal: true, h: 177 },
    steps: [
      { say: { vi: "Câu 7 in sẵn hai cách tính 4.56 × 10⁵. Sofia: 10⁵ có năm chữ số 0, nên dời dấu thập phân năm hàng sang phải.", en: "Question 7 prints two methods for 4.56 × 10⁵. Sofia: there are five zeros in 10⁵, so move the decimal point five places to the right." }, show: [{ note: { at: [2.5, 2], text: "4", big: true } }, { note: { at: [3, 2], text: ".", big: true, color: "b" } }, { note: { at: [3.5, 2], text: "5", big: true } }, { note: { at: [4.5, 2], text: "6", big: true } }, { calc: "4.56 × 10⁵" }] },
      { say: { vi: "Đếm năm bước nhảy: qua số 5, qua số 6, rồi qua ba chỗ trống.", en: "Count the five jumps: past the 5, past the 6, and then past three empty spaces." }, show: [{ arrow: { from: [3, 2.42], to: [4, 2.42], bend: 22, color: "b" } }, { arrow: { from: [4, 2.42], to: [5, 2.42], bend: 22, color: "b" } }, { arrow: { from: [5, 2.42], to: [6, 2.42], bend: 22, color: "b" } }, { arrow: { from: [6, 2.42], to: [7, 2.42], bend: 22, color: "b" } }, { arrow: { from: [7, 2.42], to: [8, 2.42], bend: 22, color: "b" } }, { poly: { pts: [[5.25, 1.72], [5.75, 1.72]], open: true, color: "h" } }, { poly: { pts: [[6.25, 1.72], [6.75, 1.72]], open: true, color: "h" } }, { poly: { pts: [[7.25, 1.72], [7.75, 1.72]], open: true, color: "h" } }] },
      { say: { vi: "Có ba chỗ trống nên điền số 0 vào.", en: "There are three empty spaces, so fill them with zeros." }, show: [{ note: { at: [5.5, 2], text: "0", big: true, color: "c" } }, { note: { at: [6.5, 2], text: "0", big: true, color: "c" } }, { note: { at: [7.5, 2], text: "0", big: true, color: "c" } }, { note: { at: [5, 0.6], text: "= 456 000", big: true } }, { calc: "4.56 × 10⁵ = 456 000" }] },
      { say: { vi: "Maya: 4.56 có hai chữ số thập phân, 10⁵ có năm chữ số 0. 5 − 2 = 3, nên bạn ấy thêm ba số 0 vào cuối và gạch bỏ dấu thập phân.", en: "Maya: 4.56 has two decimal places and 10⁵ has five zeros. 5 − 2 = 3, so she adds three zeros to the end and crosses out the decimal point." }, show: [{ calc: "5 − 2 = 3" }, { calc: "4.56 × 10⁵ = 456 000" }] },
      { say: { vi: "Cả hai cách đều cho 456 000. Em thích cách nào hơn, và vì sao ở đây không thể chỉ 'thêm năm số 0'?", en: "Both methods give 456 000. Which one do you prefer, and why does just 'adding five zeros' not work here?" }, show: [{ calc: "4.56 × 10⁵ = 456 000" }] }
    ]
  },
  // ---- 3.2 Rounding ----
  {
    book: "7", unit: 3, sec: "3.2", at: 0, page: 63,
    title: { vi: "Làm tròn trong đời sống: 74 836 cổ động viên", en: "Rounding in real life: 74 836 football fans" },
    graph: { x: [0, 12], y: [0, 3], plain: true, equal: true, h: 130 },
    steps: [
      { say: { vi: "Một bài báo đưa con số chính xác về số cổ động viên xem trận đấu: 74 836.", en: "One newspaper article gives the accurate number of football fans at the game: 74 836." }, show: [{ poly: { pts: [[0.6, 1.4], [11.4, 1.4]], open: true } }, { poly: { pts: [[1, 1.6], [1, 1.2]], open: true } }, { poly: { pts: [[2, 1.5], [2, 1.3]], open: true } }, { poly: { pts: [[3, 1.5], [3, 1.3]], open: true } }, { poly: { pts: [[4, 1.5], [4, 1.3]], open: true } }, { poly: { pts: [[5, 1.5], [5, 1.3]], open: true } }, { poly: { pts: [[6, 1.6], [6, 1.2]], open: true } }, { poly: { pts: [[7, 1.5], [7, 1.3]], open: true } }, { poly: { pts: [[8, 1.5], [8, 1.3]], open: true } }, { poly: { pts: [[9, 1.5], [9, 1.3]], open: true } }, { poly: { pts: [[10, 1.5], [10, 1.3]], open: true } }, { poly: { pts: [[11, 1.6], [11, 1.2]], open: true } }, { note: { at: [1, 0.75], text: "74 000" } }, { note: { at: [6, 0.75], text: "74 500" } }, { note: { at: [11, 0.75], text: "75 000" } }, { point: { at: [9.36, 1.4], color: "b" } }, { note: { at: [9.06, 2], text: "74 836", color: "b" } }] },
      { say: { vi: "Bài báo kia làm tròn con số thành 75 000. Như vậy dễ đọc hơn, và con số chính xác không quan trọng với câu chuyện.", en: "The other article rounds the number to 75 000. It is easier to read, and the exact number is not important to the story." }, show: [{ arrow: { from: [9.36, 1.55], to: [11, 1.55], bend: 20, color: "b" } }, { calc: "74 836 is rounded to 75 000" }] },
      { say: { vi: "Số đã làm tròn cũng dễ so sánh hơn. Số điện thoại trên mỗi người: khoảng 0.5 ở Bangladesh và khoảng 2 ở Hồng Kông.", en: "Rounded numbers are also easier to compare. Phones per person: about 0.5 in Bangladesh and about 2 in Hong Kong." }, show: [{ calc: "Bangladesh:  0.467882…  is approximately 0.5" }, { calc: "Hong Kong:  1.862391…  is approximately 2" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.2", at: 1, page: 71,
    title: { vi: "Ví dụ mẫu 3.3 a: làm tròn 5.376 398 đến một chữ số thập phân", en: "Worked example 3.3 a: rounding 5.376 398 to one decimal place" },
    graph: { x: [0, 10], y: [0, 3.3], plain: true, equal: true, h: 172 },
    steps: [
      { say: { vi: "Làm tròn 5.376 398 đến một chữ số thập phân. Xem chữ số ở hàng thập phân thứ nhất: đó là 3.", en: "Round 5.376 398 to one decimal place. Look at the digit in the first decimal place: it is 3." }, show: [{ note: { at: [2, 2.1], text: "5", big: true } }, { note: { at: [2.5, 2.1], text: ".", big: true } }, { note: { at: [3, 2.1], text: "3", big: true } }, { note: { at: [3.9, 2.1], text: "7", big: true } }, { note: { at: [4.8, 2.1], text: "6", big: true } }, { note: { at: [5.9, 2.1], text: "3", big: true } }, { note: { at: [6.8, 2.1], text: "9", big: true } }, { note: { at: [7.7, 2.1], text: "8", big: true } }, { circle: { at: [3, 2.1], r: 0.4, color: "b" } }] },
      { say: { vi: "Làm gì với chữ số này tuỳ vào chữ số bên phải nó. Chữ số bên phải số 3 là 7.", en: "What you do to this digit depends on the digit to the right of it. The digit to the right of the 3 is 7." }, show: [{ seg: { from: [3.6, 1.65], to: [4.2, 1.65], color: "c" } }] },
      { say: { vi: "Nếu chữ số bên phải từ 5 trở lên thì tăng chữ số đang xét thêm 1. Nếu nhỏ hơn 5 thì giữ nguyên. 7 lớn hơn 5 nên làm tròn 3 lên thành 4.", en: "If the digit to the right is 5 or more, increase the original digit by 1. If it is less than 5, leave the digit as it is. 7 is more than 5, so round the 3 up to 4." }, show: [{ calc: "7 is more than 5:  3 rounds up to 4" }] },
      { say: { vi: "Viết kết quả với một chữ số thập phân. Chữ 'd.p.' là viết tắt của 'decimal place' (chữ số thập phân).", en: "Write the answer with one decimal place. The letters 'd.p.' stand for 'decimal place'." }, show: [{ note: { at: [5, 0.6], text: "5.4 (to 1 d.p.)", big: true } }, { calc: "5.376 398 = 5.4 (to 1 d.p.)" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.2", at: 4, page: 71,
    title: { vi: "Ví dụ mẫu 3.3 b, c: làm tròn đến ba và năm chữ số thập phân", en: "Worked example 3.3 b, c: rounding to three and to five decimal places" },
    graph: { x: [0, 10], y: [0, 2.6], plain: true, equal: true, h: 135 },
    steps: [
      { say: { vi: "b) Ba chữ số thập phân. Chữ số ở hàng thập phân thứ ba là 6. Chữ số bên phải số 6 là 3.", en: "b) Three decimal places. The digit in the third decimal place is 6. The digit to the right of the 6 is 3." }, show: [{ note: { at: [2, 1.5], text: "5", big: true } }, { note: { at: [2.5, 1.5], text: ".", big: true } }, { note: { at: [3, 1.5], text: "3", big: true } }, { note: { at: [3.9, 1.5], text: "7", big: true } }, { note: { at: [4.8, 1.5], text: "6", big: true } }, { note: { at: [5.9, 1.5], text: "3", big: true } }, { note: { at: [6.8, 1.5], text: "9", big: true } }, { note: { at: [7.7, 1.5], text: "8", big: true } }, { circle: { at: [4.8, 1.5], r: 0.4, color: "b" } }, { seg: { from: [5.6, 1.05], to: [6.2, 1.05], color: "b" } }] },
      { say: { vi: "3 nhỏ hơn 5 nên số 6 giữ nguyên.", en: "3 is less than 5, so the 6 stays the same." }, show: [{ calc: "5.376 398 = 5.376 (to 3 d.p.)" }] },
      { say: { vi: "c) Năm chữ số thập phân. Chữ số ở hàng thập phân thứ năm là 9. Chữ số bên phải số 9 là 8.", en: "c) Five decimal places. The digit in the fifth decimal place is 9. The digit to the right of the 9 is 8." }, show: [{ circle: { at: [6.8, 1.5], r: 0.4, color: "d" } }, { seg: { from: [7.4, 1.05], to: [8, 1.05], color: "d" } }] },
      { say: { vi: "8 lớn hơn 5 nên làm tròn 9 lên thành 10. Như vậy hai chữ số thứ tư và thứ năm, 39, được làm tròn lên thành 40.", en: "8 is more than 5, so round the 9 up to 10. This has the effect of rounding the fourth and fifth digits, 39, up to 40." }, show: [{ calc: "39 rounds up to 40" }] },
      { say: { vi: "Phải viết số 0 ở cuối, vì kết quả cần có đủ năm chữ số thập phân.", en: "You must write down the zero at the end, because the number must have five decimal places." }, show: [{ calc: "5.376 398 = 5.376 40 (to 5 d.p.)" }] }
    ]
  },
  {
    book: "7", unit: 3, sec: "3.2", at: 3, page: 72,
    title: { vi: "Cách của Fina: làm tròn 17.825 684 đến bốn chữ số thập phân", en: "Fina's method: rounding 17.825 684 to four decimal places" },
    graph: { x: [0, 10], y: [0, 3.3], plain: true, equal: true, h: 172 },
    steps: [
      { say: { vi: "Câu 5 in sẵn cách của Fina. Trước hết bạn ấy kẻ một vạch sau chữ số ở hàng thập phân thứ tư.", en: "Question 5 prints Fina's method. First she draws a line after the digit in the fourth decimal place." }, show: [{ note: { at: [2, 2.1], text: "1", big: true } }, { note: { at: [2.7, 2.1], text: "7", big: true } }, { note: { at: [3.15, 2.1], text: ".", big: true } }, { note: { at: [3.6, 2.1], text: "8", big: true } }, { note: { at: [4.3, 2.1], text: "2", big: true } }, { note: { at: [5, 2.1], text: "5", big: true } }, { note: { at: [5.7, 2.1], text: "6", big: true } }, { note: { at: [6.7, 2.1], text: "8", big: true } }, { note: { at: [7.4, 2.1], text: "4", big: true } }, { seg: { from: [6.2, 1.6], to: [6.2, 2.65] } }] },
      { say: { vi: "Sau đó bạn ấy khoanh chữ số ở hàng thập phân thứ năm: chỉ một chữ số này quyết định.", en: "Then she circles the digit in the fifth decimal place: only this one digit decides." }, show: [{ circle: { at: [6.7, 2.1], r: 0.36, color: "b" } }] },
      { say: { vi: "Chữ số được khoanh là 8, nên bạn ấy tăng chữ số đứng trước vạch thêm 1: số 6 thành số 7.", en: "The circled digit is 8, so she increases the digit before the line by 1: the 6 becomes a 7." }, show: [{ note: { at: [5, 0.6], text: "17.8257 (4 d.p.)", big: true } }, { calc: "17.825 684 = 17.8257 (4 d.p.)" }] }
    ]
  }
);
