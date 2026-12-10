// 📖 Book figures of Unit 2 "Expressions, formulae and equations" (Learner's Book 7, pages 32–61), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 2.1 Constructing expressions ----
  {
    book: "7", unit: 2, sec: "2.1", at: 0, page: 34,
    title: { vi: "Túi kẹo: chữ n thay cho số chưa biết", en: "A bag of sweets: the letter n represents an unknown number" },
    graph: { x: [0, 10], y: [0, 4.4], plain: true, equal: true, h: 229 },
    steps: [
      { say: { vi: "Em không biết trong túi có bao nhiêu viên kẹo, nên dùng một chữ: n thay cho số kẹo chưa biết.", en: "You don't know how many sweets are in the bag, so use a letter: n represents the unknown number of sweets." }, show: [{ circle: { at: [2.5, 2.2], r: 0.95, fill: "f", color: "f" } }, { poly: { pts: [[2.15, 3], [1.9, 3.7], [3.1, 3.7], [2.85, 3]], fill: "f", color: "f" } }, { note: { at: [2.5, 0.7], text: "n sweets" } }] },
      { say: { vi: "Lấy ba viên kẹo ra khỏi túi.", en: "Three sweets are taken out of the bag." }, show: [{ circle: { at: [7.3, 2.2], r: 0.95, fill: "f", color: "f" } }, { poly: { pts: [[6.95, 3], [6.7, 3.7], [7.9, 3.7], [7.65, 3]], fill: "f", color: "f" } }, { arrow: { from: [6.9, 3.9], to: [5.2, 1.5], bend: -34, color: "a" } }, { circle: { at: [4.75, 1.1], r: 0.18, fill: "b", color: "b", solid: true } }, { circle: { at: [5.2, 1.1], r: 0.18, fill: "b", color: "b", solid: true } }, { circle: { at: [5.65, 1.1], r: 0.18, fill: "b", color: "b", solid: true } }] },
      { say: { vi: "Bây giờ trong túi còn n − 3 viên kẹo. n − 3 là một biểu thức.", en: "Now there are n − 3 sweets left in the bag. n − 3 is an expression." }, show: [{ note: { at: [7.3, 0.7], text: "n − 3 sweets" } }, { calc: "n − 3" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.1", at: 1, page: 34,
    title: { vi: "Các phần của biểu thức 5n + 4", en: "The parts of the expression 5n + 4" },
    graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "5n + 4 là một biểu thức: có số và chữ nhưng không có dấu bằng.", en: "5n + 4 is an expression: it contains numbers and letters, but not an equals sign." }, show: [{ note: { at: [4, 3.6], text: "5", big: true } }, { note: { at: [4.42, 3.6], text: "n", big: true } }, { note: { at: [5.15, 3.6], text: "+", big: true } }, { note: { at: [5.9, 3.6], text: "4", big: true } }, { calc: "5n + 4 means 5 × n + 4" }] },
      { say: { vi: "Có hai hạng tử: 5n là một hạng tử, 4 là hạng tử kia.", en: "There are two terms: 5n is one term and 4 is the other term." }, show: [{ seg: { from: [3.75, 3.2], to: [4.65, 3.2], color: "c" } }, { note: { at: [4.2, 2.8], text: "term", color: "c" } }, { seg: { from: [5.65, 3.2], to: [6.15, 3.2], color: "c" } }, { note: { at: [5.9, 2.8], text: "term", color: "c" } }] },
      { say: { vi: "Chữ n là biến: nó có thể nhận các giá trị khác nhau. Hệ số của n là 5, tức số nhân với biến.", en: "The letter n is the variable: it can have different values. The coefficient of n is 5, the number that multiplies the variable." }, show: [{ note: { at: [2, 3.6], text: "coefficient", color: "b" } }, { arrow: { from: [3, 3.6], to: [3.75, 3.6], color: "b" } }, { note: { at: [4.9, 4.65], text: "variable", color: "d" } }, { arrow: { from: [4.6, 4.45], to: [4.45, 4], color: "d" } }] },
      { say: { vi: "5n + 4 = 19 là một phương trình: nó có dấu bằng. Các số 4 và 19 là hằng số.", en: "5n + 4 = 19 is an equation: it has an equals sign. The numbers 4 and 19 are constants." }, show: [{ note: { at: [4.2, 1.5], text: "5n", big: true } }, { note: { at: [4.8, 1.5], text: "+", big: true } }, { note: { at: [5.3, 1.5], text: "4", big: true } }, { note: { at: [5.85, 1.5], text: "=", big: true } }, { note: { at: [6.5, 1.5], text: "19", big: true } }, { seg: { from: [5.1, 1.1], to: [5.5, 1.1], color: "g" } }, { seg: { from: [6.2, 1.1], to: [6.8, 1.1], color: "g" } }, { note: { at: [5.95, 0.6], text: "constants", color: "g" } }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.1", at: 3, page: 34,
    title: { vi: "Ví dụ mẫu 2.1: biểu thức cho tuổi của từng người", en: "Worked example 2.1: an expression for each person's age" },
    grid: { rows: [["Person", "Age in years"], ["Mathew", "x"], ["David", "x + 4"], ["Adam", "x − 2"], ["Kathryn", "3x"], ["Ella", "x/2"]], head: 1, side: true, hide: [[2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Mathew x tuổi. Đây là thông tin ban đầu.", en: "Mathew is x years old. This is the information you start with." }, show: [{ hl: [[1, 1]] }] },
      { say: { vi: "David hơn Mathew 4 tuổi, nên cộng 4 vào x.", en: "David is 4 years older than Mathew, so add 4 to x." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Adam kém Mathew 2 tuổi, nên lấy x trừ 2.", en: "Adam is 2 years younger than Mathew, so subtract 2 from x." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Tuổi Kathryn gấp ba tuổi Mathew: nhân x với 3. Viết 3 × x thành 3x, số đứng trước chữ.", en: "Kathryn is three times Mathew's age: multiply x by 3. Write 3 × x as 3x, with the number before the letter." }, show: [{ reveal: [[4, 1]] }, { hl: [[4, 1]] }, { calc: "3 × x = 3x" }] },
      { say: { vi: "Tuổi Ella bằng nửa tuổi Mathew: chia x cho 2. Viết x ÷ 2 dưới dạng phân số.", en: "Ella is half Mathew's age: divide x by 2. Write x ÷ 2 as a fraction." }, show: [{ reveal: [[5, 1]] }, { hl: [[5, 1]] }, { calc: "x ÷ 2 = x/2" }] }
    ]
  },
  // ---- 2.2 Using expressions and formulae ----
  {
    book: "7", unit: 2, sec: "2.2", at: 0, page: 38,
    title: { vi: "Công thức: diện tích hình chữ nhật", en: "A formula: the area of a rectangle" },
    graph: { x: [0, 10], y: [0, 5.8], plain: true, equal: true, h: 302 },
    steps: [
      { say: { vi: "Công thức là quy tắc cho biết mối liên hệ giữa các đại lượng. Có thể viết bằng lời.", en: "A formula is a rule that shows the relationship between quantities. You can write it using words." }, show: [{ rect: { from: [2.5, 1.2], to: [7.5, 5.2], fill: "e", color: "e" } }, { calc: "Area of rectangle = length × width" }] },
      { say: { vi: "Hoặc viết bằng chữ cái.", en: "Or you can write it using letters." }, show: [{ calc: "Area of rectangle = length × width" }, { calc: "A = l × w" }] },
      { say: { vi: "Em có thể thay số vào công thức. Ở đây l = 5 cm và w = 4 cm.", en: "You can substitute numbers into a formula. Here l = 5 cm and w = 4 cm." }, show: [{ note: { at: [5, 0.65], text: "l = 5 cm" } }, { note: { at: [1.4, 3.2], text: "w = 4 cm" } }, { calc: "A = l × w" }, { calc: "A = 5 × 4" }] },
      { say: { vi: "Tính ra: diện tích là 20 cm².", en: "Work it out: the area is 20 cm²." }, show: [{ note: { at: [5, 3.2], text: "A = 20 cm²", big: true } }, { calc: "A = 5 × 4 = 20 cm²" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.2", at: 1, page: 39,
    title: { vi: "Ví dụ mẫu 2.2 a: thay số vào biểu thức", en: "Worked example 2.2 a: substituting into expressions" },
    steps: [
      { say: { vi: "i) Tính a + b khi a = 2 và b = 4. Thay a bằng 2 và b bằng 4.", en: "i) Find a + b when a = 2 and b = 4. Substitute 2 for a and 4 for b." }, show: [{ calc: "a + b = 2 + 4" }] },
      { say: { vi: "Cộng 2 với 4.", en: "Add 2 and 4." }, show: [{ calc: "a + b = 2 + 4" }, { calc: "= 6" }] },
      { say: { vi: "ii) Tính 2w − 3v khi w = 12 và v = 5. Thay w bằng 12 và v bằng 5.", en: "ii) Find 2w − 3v when w = 12 and v = 5. Substitute 12 for w and 5 for v." }, show: [{ calc: "2w − 3v = 2 × 12 − 3 × 5" }] },
      { say: { vi: "Theo đúng thứ tự phép tính: làm các phép nhân trước phép trừ.", en: "Use the correct order of operations: do the multiplications before the subtraction." }, show: [{ calc: "2w − 3v = 2 × 12 − 3 × 5" }, { calc: "= 24 − 15" }] },
      { say: { vi: "Bây giờ thực hiện phép trừ.", en: "Now subtract." }, show: [{ calc: "2w − 3v = 2 × 12 − 3 × 5" }, { calc: "= 24 − 15" }, { calc: "= 9" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.2", at: 0, page: 39,
    title: { vi: "Ví dụ mẫu 2.2 b, c: công thức đổi tuần ra ngày", en: "Worked example 2.2 b, c: a formula for days and weeks" },
    steps: [
      { say: { vi: "b i) Bằng lời: một tuần có bảy ngày, nên nhân số tuần với 7.", en: "b i) In words: there are seven days in a week, so multiply the number of weeks by 7." }, show: [{ calc: "number of days = 7 × number of weeks" }] },
      { say: { vi: "b ii) Bằng chữ: chọn d cho số ngày và w cho số tuần. Viết 7 × w thành 7w, không viết w7.", en: "b ii) In letters: choose d for days and w for weeks. Write 7 × w as 7w, not w7." }, show: [{ calc: "number of days = 7 × number of weeks" }, { calc: "d = 7w" }] },
      { say: { vi: "c) Số ngày trong tám tuần: thay w = 8 vào công thức.", en: "c) The number of days in eight weeks: substitute w = 8 into the formula." }, show: [{ calc: "d = 7w" }, { calc: "d = 7 × 8" }] },
      { say: { vi: "Tám tuần có 56 ngày.", en: "There are 56 days in eight weeks." }, show: [{ calc: "d = 7 × 8" }, { calc: "= 56" }] }
    ]
  },
  // ---- 2.3 Collecting like terms ----
  {
    book: "7", unit: 2, sec: "2.3", at: 0, page: 43,
    title: { vi: "Viên gạch đỏ dài x cm, viên gạch xanh dài y cm", en: "Red bricks of length x cm and blue bricks of length y cm" },
    graph: { x: [0, 14], y: [0, 8.2], plain: true, equal: true, h: 305 },
    steps: [
      { say: { vi: "Đây là hai viên gạch khác nhau. Viên đỏ dài x cm. Viên xanh dài y cm.", en: "Here are two different bricks. The length of the red brick is x cm. The length of the blue brick is y cm." }, show: [{ rect: { from: [0.5, 7.2], to: [1.7, 7.7], fill: "b", color: "b", solid: true } }, { note: { at: [1.1, 6.75], text: "x cm" } }, { rect: { from: [3.2, 7.2], to: [5.2, 7.7], fill: "g", color: "g", solid: true } }, { note: { at: [4.2, 6.75], text: "y cm" } }] },
      { say: { vi: "Ghép ba viên gạch đỏ: tổng chiều dài là 3x cm.", en: "Join together three red bricks: the total length is 3x cm." }, show: [{ rect: { from: [0.5, 5.2], to: [1.7, 5.7], fill: "b", color: "b", solid: true } }, { rect: { from: [1.7, 5.2], to: [2.9, 5.7], fill: "b", color: "b", solid: true } }, { rect: { from: [2.9, 5.2], to: [4.1, 5.7], fill: "b", color: "b", solid: true } }, { note: { at: [2.3, 4.75], text: "x cm + x cm + x cm" } }, { note: { at: [4.7, 4.75], text: "= 3x cm", anchor: "start" } }, { calc: "x + x + x = 3x" }] },
      { say: { vi: "Ghép hai viên gạch xanh: tổng chiều dài là 2y cm.", en: "Join together two blue bricks: the total length is 2y cm." }, show: [{ rect: { from: [0.5, 3.2], to: [2.5, 3.7], fill: "g", color: "g", solid: true } }, { rect: { from: [2.5, 3.2], to: [4.5, 3.7], fill: "g", color: "g", solid: true } }, { note: { at: [2.5, 2.75], text: "y cm + y cm" } }, { note: { at: [4.7, 2.75], text: "= 2y cm", anchor: "start" } }, { calc: "y + y = 2y" }] },
      { say: { vi: "Ghép ba viên đỏ và hai viên xanh: tổng chiều dài là 3x cm + 2y cm.", en: "Join together three red bricks and two blue bricks: the total length is 3x cm + 2y cm." }, show: [{ rect: { from: [0.5, 1.2], to: [1.7, 1.7], fill: "b", color: "b", solid: true } }, { rect: { from: [1.7, 1.2], to: [2.9, 1.7], fill: "b", color: "b", solid: true } }, { rect: { from: [2.9, 1.2], to: [4.1, 1.7], fill: "b", color: "b", solid: true } }, { rect: { from: [4.1, 1.2], to: [6.1, 1.7], fill: "g", color: "g", solid: true } }, { rect: { from: [6.1, 1.2], to: [8.1, 1.7], fill: "g", color: "g", solid: true } }, { note: { at: [2.3, 0.75], text: "x cm + x cm + x cm" } }, { note: { at: [6.1, 0.75], text: "y cm + y cm" } }, { note: { at: [8.5, 0.75], text: "= 3x cm + 2y cm", anchor: "start" } }] },
      { say: { vi: "Em cộng được các hạng tử đồng dạng như x + x + x. Không gộp được các hạng tử có chữ khác nhau, nên 3x + 2y giữ nguyên.", en: "You can add like terms such as x + x + x. You cannot combine terms that contain different letters, so 3x + 2y stays as it is." }, show: [{ calc: "x + x + x + y + y = 3x + 2y" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.3", at: 4, page: 43,
    title: { vi: "Bảng cách viết biểu thức đã rút gọn", en: "The table of good practice for simplified expressions" },
    grid: { rows: [["✓", "✗"], ["a", "1a,  1 × a,  a¹"], ["2a", "a + a,  2 × a,  a²,  a2"], ["ab", "a × b,  ba,  b × a"], ["a/b", "a ÷ b"], ["a²", "a × a"], ["a³", "a × a × a"]], head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] },
    steps: [
      { say: { vi: "Cột ✓ là cách viết tốt nhất cho biểu thức đã rút gọn. Cột ✗ là những cách viết chưa tốt nhất.", en: "The ✓ column shows the best way to write a simplified expression. The ✗ column shows ways that are not the best." }, show: [{ hl: [[0, 0], [0, 1]] }] },
      { say: { vi: "Viết a, không viết 1a. Viết 2a, không viết a + a hay 2 × a, và không được viết thành a² hay a2.", en: "Write a, not 1a. Write 2a, not a + a or 2 × a, and never a² or a2 for it." }, show: [{ reveal: [[1, 1], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Bỏ dấu × và xếp các chữ theo thứ tự bảng chữ cái: ab. Viết phép chia dưới dạng phân số.", en: "Leave out the × sign and put the letters in alphabetical order: ab. Write a division as a fraction." }, show: [{ reveal: [[3, 1], [4, 1]] }, { hl: [[3, 0], [4, 0]] }] },
      { say: { vi: "Dùng số mũ khi một chữ nhân với chính nó: a² và a³.", en: "Use indices when a letter is multiplied by itself: a² and a³." }, show: [{ reveal: [[5, 1], [6, 1]] }, { hl: [[5, 0], [6, 0]] }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.3", at: 1, page: 44,
    title: { vi: "Ví dụ mẫu 2.3: rút gọn biểu thức", en: "Worked example 2.3: simplify each expression" },
    steps: [
      { say: { vi: "a) 2x và 3x là hạng tử đồng dạng, nên cộng lại được 5x.", en: "a) 2x and 3x are like terms, so add them to get 5x." }, show: [{ calc: "2x + 3x = 5x" }] },
      { say: { vi: "b) 7y và 2y là hạng tử đồng dạng, nên trừ đi được 5y.", en: "b) 7y and 2y are like terms, so subtract to get 5y." }, show: [{ calc: "7y − 2y = 5y" }] },
      { say: { vi: "c) Gom các hạng tử chứa p, rồi các hạng tử chứa q.", en: "c) Collect the p terms, then the q terms." }, show: [{ calc: "4p + 3q + 2p − q" }, { calc: "4p + 2p = 6p   and   3q − q = 2q" }] },
      { say: { vi: "6p và 2q không đồng dạng nên không rút gọn thêm được.", en: "6p and 2q are not like terms, so you cannot simplify any further." }, show: [{ calc: "4p + 3q + 2p − q = 6p + 2q" }] },
      { say: { vi: "d) Gom các hạng tử chứa t, rồi các số.", en: "d) Collect the t terms, then the numbers." }, show: [{ calc: "5t + 7 − 3t + 3" }, { calc: "5t − 3t = 2t   and   7 + 3 = 10" }] },
      { say: { vi: "2t và 10 không đồng dạng nên dừng ở đây.", en: "2t and 10 are not like terms, so stop here." }, show: [{ calc: "5t + 7 − 3t + 3 = 2t + 10" }] }
    ]
  },
  // ---- 2.4 Expanding brackets ----
  {
    book: "7", unit: 2, sec: "2.4", at: 0, page: 48,
    title: { vi: "Ví dụ mẫu 2.4: khai triển ngoặc", en: "Worked example 2.4: expand the brackets" },
    steps: [
      { say: { vi: "a) 4(n + 3) nghĩa là 4 × (n + 3). Nhân 4 với n, rồi nhân 4 với 3.", en: "a) 4(n + 3) means 4 × (n + 3). Multiply the 4 by the n, then multiply the 4 by the 3." }, show: [{ calc: "4(n + 3) = 4 × n + 4 × 3" }] },
      { say: { vi: "Rút gọn 4 × n thành 4n và 4 × 3 thành 12.", en: "Simplify 4 × n to 4n and 4 × 3 to 12." }, show: [{ calc: "4(n + 3) = 4 × n + 4 × 3" }, { calc: "= 4n + 12" }] },
      { say: { vi: "b) 2(x − 5). Trước số 5 có dấu trừ.", en: "b) 2(x − 5). There is a minus sign before the 5." }, show: [{ calc: "2(x − 5) = 2 × x − 2 × 5" }] },
      { say: { vi: "Vậy lấy 2x trừ đi 10.", en: "So you take away the 10 from the 2x." }, show: [{ calc: "2(x − 5) = 2 × x − 2 × 5" }, { calc: "= 2x − 10" }] },
      { say: { vi: "c) 3(2g + h − 7). Nhân mọi hạng tử trong ngoặc với 3.", en: "c) 3(2g + h − 7). Multiply every term inside the brackets by 3." }, show: [{ calc: "3(2g + h − 7) = 3 × 2g + 3 × h − 3 × 7" }] },
      { say: { vi: "3 × 2g cũng là 3 × 2 × g, rút gọn thành 6g.", en: "3 × 2g is the same as 3 × 2 × g, which simplifies to 6g." }, show: [{ calc: "3(2g + h − 7) = 3 × 2g + 3 × h − 3 × 7" }, { calc: "= 6g + 3h − 21" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.4", at: 3, page: 49,
    title: { vi: "Hai cách khai triển 6(x + 4): bảng nhân của Su và cung nhân của Li", en: "Two ways to expand 6(x + 4): Su's multiplication box and Li's arcs" },
    grid: { rows: [["×", "x", "+ 4"], ["6", "6x", "+ 24"]], head: 1, side: true, hide: [[1, 1], [1, 2]] },
    graph: { x: [0, 10], y: [0, 2.9], plain: true, equal: true, h: 151 },
    steps: [
      { say: { vi: "Su dùng bảng nhân: số 6 ở bên cạnh, các hạng tử x và + 4 ở hàng trên.", en: "Su uses a multiplication box: the 6 goes at the side and the terms x and + 4 go along the top." }, show: [{ hl: [[1, 0], [0, 1], [0, 2]] }] },
      { say: { vi: "6 × x = 6x.", en: "6 × x = 6x." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "6 × 4 = 24. Vậy 6(x + 4) = 6x + 24.", en: "6 × 4 = 24. So 6(x + 4) = 6x + 24." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 2]] }, { calc: "So 6(x + 4) = 6x + 24" }] },
      { say: { vi: "Li dùng cung nhân. Cung thứ nhất nối 6 với x: 6 × x = 6x.", en: "Li uses multiplication arcs. The first arc joins the 6 to the x: 6 × x = 6x." }, show: [{ note: { at: [1.8, 1.2], text: "6", big: true } }, { note: { at: [2.2, 1.2], text: "(", big: true } }, { note: { at: [2.7, 1.2], text: "x", big: true, color: "b" } }, { note: { at: [3.4, 1.2], text: "+", big: true } }, { note: { at: [4.1, 1.2], text: "4", big: true, color: "g" } }, { note: { at: [4.55, 1.2], text: ")", big: true } }, { arrow: { from: [1.8, 1.65], to: [2.7, 1.65], bend: 26, color: "b" } }, { note: { at: [5.3, 1.2], text: "=", big: true } }, { note: { at: [6.2, 1.2], text: "6x", big: true, color: "b" } }] },
      { say: { vi: "Cung thứ hai nối 6 với 4: 6 × 4 = 24. Cả hai cách đều cho 6x + 24.", en: "The second arc joins the 6 to the 4: 6 × 4 = 24. Both methods give 6x + 24." }, show: [{ arrow: { from: [1.8, 1.65], to: [4.1, 1.65], bend: 54, color: "g" } }, { note: { at: [7, 1.2], text: "+", big: true } }, { note: { at: [7.8, 1.2], text: "24", big: true, color: "g" } }, { calc: "So 6(x + 4) = 6x + 24" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.4", at: 4, page: 51,
    title: { vi: "Rachel khai triển rồi rút gọn 5(2x + 4) − 12", en: "Rachel expands and simplifies 5(2x + 4) − 12" },
    steps: [
      { say: { vi: "Đây là lời giải in ở câu 11. Trước hết Rachel khai triển ngoặc; − 12 nằm ngoài ngoặc nên giữ nguyên.", en: "This is the working printed in question 11. First Rachel expands the brackets; the − 12 is outside, so it stays as it is." }, show: [{ calc: "5(2x + 4) − 12 = 5 × 2x + 5 × 4 − 12" }] },
      { say: { vi: "Bạn ấy tính hai phép nhân.", en: "She works out the two multiplications." }, show: [{ calc: "5(2x + 4) − 12 = 5 × 2x + 5 × 4 − 12" }, { calc: "= 10x + 20 − 12" }] },
      { say: { vi: "Sau đó gom các hạng tử đồng dạng: 20 − 12 = 8.", en: "Then she collects the like terms: 20 − 12 = 8." }, show: [{ calc: "5(2x + 4) − 12 = 5 × 2x + 5 × 4 − 12" }, { calc: "= 10x + 20 − 12" }, { calc: "= 10x + 8" }] }
    ]
  },
  // ---- 2.5 Constructing and solving equations ----
  {
    book: "7", unit: 2, sec: "2.5", at: 1, page: 52,
    title: { vi: "Giải x + 5 = 12 và Ví dụ mẫu 2.5 a", en: "Solving x + 5 = 12, and Worked example 2.5 a" },
    steps: [
      { say: { vi: "Giải phương trình là tìm giá trị của chữ chưa biết. Xét phương trình này.", en: "To solve an equation, find the value of the unknown letter. Consider this equation." }, show: [{ calc: "x + 5 = 12" }] },
      { say: { vi: "Trừ 5 ở cả hai vế của phương trình.", en: "Subtract 5 from both sides of the equation." }, show: [{ calc: "x + 5 = 12" }, { calc: "x + 5 − 5 = 12 − 5" }] },
      { say: { vi: "Em đã tìm được nghiệm của phương trình.", en: "You have found the solution to the equation." }, show: [{ calc: "x + 5 = 12" }, { calc: "x + 5 − 5 = 12 − 5" }, { calc: "x = 7" }] },
      { say: { vi: "Ví dụ mẫu 2.5 a) x − 3 = 12. Cộng 3 vào cả hai vế.", en: "Worked example 2.5 a) x − 3 = 12. Add 3 to both sides." }, show: [{ calc: "x − 3 = 12" }, { calc: "x − 3 + 3 = 12 + 3" }] },
      { say: { vi: "Tính giá trị của x.", en: "Work out the value of x." }, show: [{ calc: "x − 3 = 12" }, { calc: "x − 3 + 3 = 12 + 3" }, { calc: "x = 15" }] },
      { say: { vi: "Thay giá trị này vào phương trình để kiểm tra đáp số.", en: "Substitute this value back into the equation to check that the answer is correct." }, show: [{ calc: "x = 15" }, { calc: "Check:  15 − 3 = 12  ✓" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.5", at: 2, page: 52,
    title: { vi: "Ví dụ mẫu 2.5 b: giải 2y + 4 = 16", en: "Worked example 2.5 b: solving 2y + 4 = 16" },
    steps: [
      { say: { vi: "Giải 2y + 4 = 16 rồi kiểm tra đáp số.", en: "Solve 2y + 4 = 16 and check your answer." }, show: [{ calc: "2y + 4 = 16" }] },
      { say: { vi: "Trừ 4 ở cả hai vế.", en: "Subtract 4 from both sides." }, show: [{ calc: "2y + 4 = 16" }, { calc: "2y = 16 − 4" }] },
      { say: { vi: "Rút gọn vế phải.", en: "Simplify the right-hand side." }, show: [{ calc: "2y + 4 = 16" }, { calc: "2y = 16 − 4" }, { calc: "2y = 12" }] },
      { say: { vi: "Chia cả hai vế cho 2.", en: "Divide both sides by 2." }, show: [{ calc: "2y = 12" }, { calc: "y = 12/2" }] },
      { say: { vi: "Tính giá trị của y.", en: "Work out the value of y." }, show: [{ calc: "2y = 12" }, { calc: "y = 12/2" }, { calc: "y = 6" }] },
      { say: { vi: "Kiểm tra: thay y = 6 vào phương trình.", en: "Check: substitute y = 6 back into the equation." }, show: [{ calc: "y = 6" }, { calc: "Check:  2 × 6 + 4 = 12 + 4 = 16  ✓" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.5", at: 3, page: 53,
    title: { vi: "Cách của Dayita khi ẩn nằm ở vế phải", en: "Dayita's method when the unknown is on the right-hand side" },
    steps: [
      { say: { vi: "Trong phương trình này ẩn y nằm ở vế phải.", en: "In this equation the unknown, y, is on the right-hand side." }, show: [{ calc: "12 = y + 3" }] },
      { say: { vi: "Dayita viết phương trình theo chiều ngược lại.", en: "Dayita writes the equation the other way round." }, show: [{ calc: "12 = y + 3" }, { calc: "y + 3 = 12" }] },
      { say: { vi: "Rồi giải như bình thường: trừ 3 ở cả hai vế.", en: "Then she solves as normal: subtract 3 from both sides." }, show: [{ calc: "y + 3 = 12" }, { calc: "y + 3 − 3 = 12 − 3" }] },
      { say: { vi: "Nghiệm là y = 9.", en: "The solution is y = 9." }, show: [{ calc: "y + 3 = 12" }, { calc: "y + 3 − 3 = 12 − 3" }, { calc: "y = 9" }] }
    ]
  },
  // ---- 2.6 Inequalities ----
  {
    book: "7", unit: 2, sec: "2.6", at: 1, page: 56,
    title: { vi: "Bất đẳng thức x > 4 và y < 7 trên trục số", en: "The inequalities x > 4 and y < 7 on a number line" },
    graph: { x: [0, 13], y: [0, 4.8], plain: true, equal: true, h: 192 },
    steps: [
      { say: { vi: "x > 4 nghĩa là x có thể là bất kì số nào lớn hơn 4. Vẽ một trục số.", en: "x > 4 means that x can be any number greater than 4. Draw a number line." }, show: [{ note: { at: [1.6, 3.6], text: "x > 4", big: true } }, { poly: { pts: [[3.8, 3.6], [10.2, 3.6]], open: true } }, { poly: { pts: [[4.5, 3.74], [4.5, 3.46]], open: true } }, { note: { at: [4.5, 3], text: "2" } }, { poly: { pts: [[5.5, 3.74], [5.5, 3.46]], open: true } }, { note: { at: [5.5, 3], text: "3" } }, { poly: { pts: [[6.5, 3.74], [6.5, 3.46]], open: true } }, { note: { at: [6.5, 3], text: "4" } }, { poly: { pts: [[7.5, 3.74], [7.5, 3.46]], open: true } }, { note: { at: [7.5, 3], text: "5" } }, { poly: { pts: [[8.5, 3.74], [8.5, 3.46]], open: true } }, { note: { at: [8.5, 3], text: "6" } }, { poly: { pts: [[9.5, 3.74], [9.5, 3.46]], open: true } }, { note: { at: [9.5, 3], text: "7" } }] },
      { say: { vi: "x không thể bằng 4, nên vẽ vòng tròn rỗng tại 4.", en: "x cannot be equal to 4, so use an open circle at 4." }, show: [{ circle: { at: [6.5, 4.1], r: 0.13, color: "b" } }] },
      { say: { vi: "Mũi tên chỉ sang phải cho biết x có thể là bất kì số nào lớn hơn 4 và tiếp tục mãi về phía dương vô cùng.", en: "The arrow pointing to the right shows that x can be any number above 4 and continues towards positive infinity." }, show: [{ arrow: { from: [6.63, 4.1], to: [9.5, 4.1], color: "b" } }] },
      { say: { vi: "y < 7 nghĩa là y có thể là bất kì số nào nhỏ hơn 7. Lại dùng vòng tròn rỗng vì y không thể bằng 7.", en: "y < 7 means that y can be any number less than 7. Again use an open circle, because y cannot be equal to 7." }, show: [{ note: { at: [1.6, 1.3], text: "y < 7", big: true } }, { poly: { pts: [[3.8, 1.3], [11.2, 1.3]], open: true } }, { poly: { pts: [[4.5, 1.44], [4.5, 1.16]], open: true } }, { note: { at: [4.5, 0.7], text: "4" } }, { poly: { pts: [[5.5, 1.44], [5.5, 1.16]], open: true } }, { note: { at: [5.5, 0.7], text: "5" } }, { poly: { pts: [[6.5, 1.44], [6.5, 1.16]], open: true } }, { note: { at: [6.5, 0.7], text: "6" } }, { poly: { pts: [[7.5, 1.44], [7.5, 1.16]], open: true } }, { note: { at: [7.5, 0.7], text: "7" } }, { poly: { pts: [[8.5, 1.44], [8.5, 1.16]], open: true } }, { note: { at: [8.5, 0.7], text: "8" } }, { poly: { pts: [[9.5, 1.44], [9.5, 1.16]], open: true } }, { note: { at: [9.5, 0.7], text: "9" } }, { poly: { pts: [[10.5, 1.44], [10.5, 1.16]], open: true } }, { note: { at: [10.5, 0.7], text: "10" } }, { circle: { at: [7.5, 1.8], r: 0.13, color: "b" } }] },
      { say: { vi: "Mũi tên chỉ sang trái cho biết y có thể là bất kì số nào nhỏ hơn 7 và tiếp tục mãi về phía âm vô cùng.", en: "The arrow pointing to the left shows that y can be any number below 7 and continues towards negative infinity." }, show: [{ arrow: { from: [7.37, 1.8], to: [4.5, 1.8], color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.6", at: 3, page: 57,
    title: { vi: "Ví dụ mẫu 2.6 a: x > 5", en: "Worked example 2.6 a: x > 5" },
    graph: { x: [0, 13], y: [0, 2.7], plain: true, equal: true, h: 108 },
    steps: [
      { say: { vi: "a i) Biểu diễn x > 5 trên trục số. Dấu > dùng vòng tròn rỗng, và bắt đầu vạch từ số 5.", en: "a i) Show x > 5 on a number line. Use an open circle for the > sign, and start the line at the number 5." }, show: [{ note: { at: [1.6, 1.3], text: "x > 5", big: true } }, { poly: { pts: [[3.8, 1.3], [11.2, 1.3]], open: true } }, { poly: { pts: [[4.5, 1.44], [4.5, 1.16]], open: true } }, { note: { at: [4.5, 0.7], text: "3" } }, { poly: { pts: [[5.5, 1.44], [5.5, 1.16]], open: true } }, { note: { at: [5.5, 0.7], text: "4" } }, { poly: { pts: [[6.5, 1.44], [6.5, 1.16]], open: true } }, { note: { at: [6.5, 0.7], text: "5" } }, { poly: { pts: [[7.5, 1.44], [7.5, 1.16]], open: true } }, { note: { at: [7.5, 0.7], text: "6" } }, { poly: { pts: [[8.5, 1.44], [8.5, 1.16]], open: true } }, { note: { at: [8.5, 0.7], text: "7" } }, { poly: { pts: [[9.5, 1.44], [9.5, 1.16]], open: true } }, { note: { at: [9.5, 0.7], text: "8" } }, { poly: { pts: [[10.5, 1.44], [10.5, 1.16]], open: true } }, { note: { at: [10.5, 0.7], text: "9" } }, { circle: { at: [6.5, 1.8], r: 0.13, color: "b" } }] },
      { say: { vi: "Vạch đi sang phải vì đây là 'lớn hơn'.", en: "The line goes to the right because it is 'greater than'." }, show: [{ arrow: { from: [6.63, 1.8], to: [10.5, 1.8], color: "b" } }] },
      { say: { vi: "a ii) x lớn hơn 5, nên 6 là số nguyên nhỏ nhất mà x có thể nhận.", en: "a ii) x is greater than 5, so 6 is the smallest integer that x could be." }, show: [{ point: { at: [7.5, 1.3], color: "c" } }, { calc: "smallest integer:  6" }] },
      { say: { vi: "a iii) Không thể liệt kê hết các số nguyên vì dãy kéo dài mãi. Liệt kê năm số đầu rồi viết '…'.", en: "a iii) You cannot list all of the integers because the list goes on forever. List the first five and write '…'." }, show: [{ point: { at: [8.5, 1.3], color: "c" } }, { point: { at: [9.5, 1.3], color: "c" } }, { point: { at: [10.5, 1.3], color: "c" } }, { calc: "6, 7, 8, 9, 10, …" }] }
    ]
  },
  {
    book: "7", unit: 2, sec: "2.6", at: 4, page: 57,
    title: { vi: "Ví dụ mẫu 2.6 b: y < 2", en: "Worked example 2.6 b: y < 2" },
    graph: { x: [0, 13], y: [0, 2.7], plain: true, equal: true, h: 108 },
    steps: [
      { say: { vi: "b i) Biểu diễn y < 2 trên trục số. Dấu < dùng vòng tròn rỗng, và bắt đầu vạch từ số 2.", en: "b i) Show y < 2 on a number line. Use an open circle for the < sign, and start the line at the number 2." }, show: [{ note: { at: [1.6, 1.3], text: "y < 2", big: true } }, { poly: { pts: [[4.8, 1.3], [11.2, 1.3]], open: true } }, { poly: { pts: [[5.5, 1.44], [5.5, 1.16]], open: true } }, { note: { at: [5.5, 0.7], text: "−1" } }, { poly: { pts: [[6.5, 1.44], [6.5, 1.16]], open: true } }, { note: { at: [6.5, 0.7], text: "0" } }, { poly: { pts: [[7.5, 1.44], [7.5, 1.16]], open: true } }, { note: { at: [7.5, 0.7], text: "1" } }, { poly: { pts: [[8.5, 1.44], [8.5, 1.16]], open: true } }, { note: { at: [8.5, 0.7], text: "2" } }, { poly: { pts: [[9.5, 1.44], [9.5, 1.16]], open: true } }, { note: { at: [9.5, 0.7], text: "3" } }, { poly: { pts: [[10.5, 1.44], [10.5, 1.16]], open: true } }, { note: { at: [10.5, 0.7], text: "4" } }, { circle: { at: [8.5, 1.8], r: 0.13, color: "b" } }] },
      { say: { vi: "Vạch đi sang trái vì đây là 'nhỏ hơn'.", en: "The line goes to the left because it is 'less than'." }, show: [{ arrow: { from: [8.37, 1.8], to: [4.95, 1.8], color: "b" } }] },
      { say: { vi: "b ii) y nhỏ hơn 2, nên 1 là số nguyên lớn nhất mà y có thể nhận.", en: "b ii) y is less than 2, so 1 is the largest integer that y could be." }, show: [{ point: { at: [7.5, 1.3], color: "c" } }, { calc: "largest integer:  1" }] },
      { say: { vi: "b iii) Dãy kéo dài mãi về bên trái, nên liệt kê năm số nguyên đầu rồi viết '…'.", en: "b iii) The list goes on forever to the left, so list the first five integers and write '…'." }, show: [{ point: { at: [6.5, 1.3], color: "c" } }, { point: { at: [5.5, 1.3], color: "c" } }, { calc: "1, 0, −1, −2, −3, …" }] }
    ]
  }
);
