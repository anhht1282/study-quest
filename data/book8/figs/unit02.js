// 📖 Book figures of Unit 2 "Expressions, formulae and equations" (Learner's Book 8, pages 29–65), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 2.1 Constructing expressions ----
  {
    book: "8", unit: 2, sec: "2.1", at: 0, page: 30,
    title: { vi: "Các phần của biểu thức 3n + 8", en: "The parts of the expression 3n + 8" },
    grid: { rows: [["3", "n", "+", "8"], ["coefficient", "variable", "", "constant"]], head: 0, hide: [[1, 0], [1, 1], [1, 3]] },
    steps: [
      { say: { vi: "Biểu thức 3n + 8 có hai số hạng: 3n là một số hạng, 8 là số hạng còn lại.", en: "The expression 3n + 8 has two terms: 3n is one term and 8 is the other term." }, show: [{ calc: "3n + 8" }, { hl: [[0, 0], [0, 1]] }] },
      { say: { vi: "Chữ n gọi là biến vì nó có thể nhận nhiều giá trị khác nhau.", en: "The letter n is called the variable, because it can have different values." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1]] }] },
      { say: { vi: "Số 3 là hệ số của n: đó là số nhân với biến.", en: "3 is the coefficient of n: it is the number that multiplies the variable." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0]] }, { calc: "3n = 3 × n" }] },
      { say: { vi: "Số 8 đứng một mình gọi là hằng số.", en: "The number 8, on its own, is called a constant." }, show: [{ reveal: [[1, 3]] }, { hl: [[0, 3]] }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.1", at: 2, page: 31,
    title: { vi: "Ví dụ mẫu 2.1: Tyler nghĩ ra một số x", en: "Worked example 2.1: Tyler thinks of a number, x" },
    steps: [
      { say: { vi: "a) Gấp đôi số đó rồi trừ 3: nhân x với 2, sau đó trừ 3. Viết 2 × x là 2x.", en: "a) He doubles the number and subtracts 3: multiply x by 2, then subtract 3. Write 2 × x as 2x." }, show: [{ calc: "x  →  × 2  →  2x" }, { calc: "2x  →  − 3  →  2x − 3" }] },
      { say: { vi: "b) Chia số đó cho 3 rồi cộng 2. Viết x ÷ 3 dưới dạng phân số x/3.", en: "b) He divides the number by 3 and adds 2. Write x ÷ 3 as the fraction x/3." }, show: [{ calc: "x  →  ÷ 3  →  x/3" }, { calc: "x/3  →  + 2  →  x/3 + 2" }] },
      { say: { vi: "c) Cộng 2 vào số đó TRƯỚC, rồi mới nhân với 4.", en: "c) He adds 2 to the number FIRST, then multiplies by 4." }, show: [{ calc: "x  →  + 2  →  x + 2" }] },
      { say: { vi: "Đặt x + 2 trong ngoặc để cho biết phép cộng phải làm trước phép nhân với 4.", en: "Write x + 2 in brackets to show that this must be done before multiplying by 4." }, show: [{ calc: "x  →  + 2  →  x + 2" }, { calc: "(x + 2)  →  × 4  →  4(x + 2)" }] },
      { say: { vi: "Ba biểu thức của Tyler.", en: "Tyler's three expressions." }, show: [{ calc: "a)  2x − 3" }, { calc: "b)  x/3 + 2" }, { calc: "c)  4(x + 2)" }] }
    ]
  },
  // ---- 2.2 Using expressions and formulae ----
  {
    book: "8", unit: 2, sec: "2.2", at: 0, page: 38,
    title: { vi: "Ví dụ mẫu 2.2 a, b: thế số vào biểu thức", en: "Worked example 2.2 a, b: substituting into expressions" },
    steps: [
      { say: { vi: "a) Tính 2x + 4y khi x = 5 và y = −2: thay x bằng 5, y bằng −2.", en: "a) Work out 2x + 4y when x = 5 and y = −2: substitute x = 5 and y = −2." }, show: [{ calc: "2x + 4y" }, { calc: "= 2 × 5 + 4 × −2" }] },
      { say: { vi: "Làm hai phép nhân trước: 2 × 5 và 4 × −2.", en: "Work out the two multiplications first: 2 × 5 and 4 × −2." }, show: [{ calc: "2 × 5 + 4 × −2" }, { calc: "= 10 + −8" }] },
      { say: { vi: "Cộng −8 cũng như trừ 8.", en: "Adding −8 is the same as subtracting 8." }, show: [{ calc: "2 × 5 + 4 × −2" }, { calc: "= 10 + −8" }, { calc: "= 10 − 8 = 2" }] },
      { say: { vi: "b) Tính 3x² + 4 khi x = 10: thay x bằng 10.", en: "b) Work out 3x² + 4 when x = 10: substitute x = 10." }, show: [{ calc: "3x² + 4" }, { calc: "= 3 × 10² + 4" }] },
      { say: { vi: "Tính lũy thừa 10² trước.", en: "Work out the index 10² first." }, show: [{ calc: "3 × 10² + 4" }, { calc: "= 3 × 100 + 4" }] },
      { say: { vi: "Rồi làm phép nhân trước phép cộng.", en: "Then do the multiplication before the addition." }, show: [{ calc: "3 × 10² + 4" }, { calc: "= 3 × 100 + 4" }, { calc: "= 300 + 4 = 304" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.2", at: 2, page: 38,
    title: { vi: "Ví dụ mẫu 2.2 c–e: công thức số giờ trong d ngày", en: "Worked example 2.2 c–e: a formula for the hours in d days" },
    steps: [
      { say: { vi: "c) i) Mỗi ngày có 24 giờ. Viết công thức bằng lời.", en: "c) i) There are 24 hours in every day. Write the formula in words." }, show: [{ calc: "hours = 24 × days" }] },
      { say: { vi: "c) ii) Dùng h cho số giờ và d cho số ngày.", en: "c) ii) Use h for hours and d for days." }, show: [{ calc: "h = 24d" }] },
      { say: { vi: "d) Số giờ trong 7 ngày: thay d = 7 vào công thức.", en: "d) The number of hours in 7 days: substitute d = 7 into the formula." }, show: [{ calc: "h = 24d" }, { calc: "h = 24 × 7 = 168" }] },
      { say: { vi: "e) Đổi chủ thể thành d. Công thức là h = 24 × d, nên dùng phép toán ngược: chia cho 24.", en: "e) Make d the subject. The formula is h = 24 × d, so use the inverse operation: divide by 24." }, show: [{ calc: "h = 24d" }, { calc: "h/24 = d" }] },
      { say: { vi: "Viết lại công thức với chủ thể d ở bên trái.", en: "Rewrite the formula with the subject, d, on the left-hand side." }, show: [{ calc: "h = 24d" }, { calc: "h/24 = d" }, { calc: "d = h/24" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.2", at: 3, page: 37,
    title: { vi: "Đổi chủ thể của công thức F = ma", en: "Changing the subject of the formula F = ma" },
    steps: [
      { say: { vi: "Trong công thức F = ma, F là chủ thể: nó đứng một mình ở vế trái.", en: "In the formula F = ma, F is the subject: it is written on its own on the left-hand side." }, show: [{ calc: "F = ma" }] },
      { say: { vi: "Biết F và a, muốn tìm m. m đang được nhân với a, nên chia hai vế cho a.", en: "You know F and a and want m. m is multiplied by a, so divide both sides by a." }, show: [{ calc: "F = ma" }, { calc: "F/a = m" }] },
      { say: { vi: "Viết lại để chủ thể mới m đứng bên trái.", en: "Rewrite it with the new subject, m, on the left." }, show: [{ calc: "F = ma" }, { calc: "F/a = m" }, { calc: "m = F/a" }] }
    ]
  },
  // ---- 2.3 Expanding brackets ----
  {
    book: "8", unit: 2, sec: "2.3", at: 0, page: 43,
    title: { vi: "Ví dụ mẫu 2.3 a: mở ngoặc", en: "Worked example 2.3 a: expanding brackets" },
    steps: [
      { say: { vi: "i) Mở ngoặc 3(2b + 5): nhân 3 với 2b, rồi nhân 3 với 5.", en: "i) Expand 3(2b + 5): multiply 3 by 2b, then multiply 3 by 5." }, show: [{ calc: "3(2b + 5) = 3 × 2b + 3 × 5" }] },
      { say: { vi: "Rút gọn: 3 × 2b = 6b và 3 × 5 = 15.", en: "Simplify 3 × 2b to 6b and 3 × 5 to 15." }, show: [{ calc: "3(2b + 5) = 3 × 2b + 3 × 5" }, { calc: "= 6b + 15" }] },
      { say: { vi: "ii) Mở ngoặc a(a − 3): nhân a với a, rồi nhân a với −3.", en: "ii) Expand a(a − 3): multiply a by a, then multiply a by −3." }, show: [{ calc: "a(a − 3) = a × a − a × 3" }] },
      { say: { vi: "Rút gọn: a × a = a² và a × −3 = −3a.", en: "Simplify a × a to a² and a × −3 to −3a." }, show: [{ calc: "a(a − 3) = a × a − a × 3" }, { calc: "= a² − 3a" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.3", at: 3, page: 45,
    title: { vi: "Ba cách mở ngoặc 5k(6m − 8k)", en: "Three ways to expand 5k(6m − 8k)" },
    grid: { rows: [["×", "6m", "−8k"], ["5k", "30km", "−40k²"]], head: 1, side: true, hide: [[1, 1], [1, 2]] },
    graph: { x: [0, 10], y: [0, 4.4], plain: true, equal: true, h: 240 },
    steps: [
      { say: { vi: "Jing viết từng phép nhân ra rồi rút gọn.", en: "Jing writes out each multiplication, then simplifies." }, show: [{ calc: "5k(6m − 8k)" }, { calc: "= 5k × 6m − 5k × 8k" }, { calc: "= 30km − 40k²" }] },
      { say: { vi: "Jun dùng bảng nhân: 5k ở bên trái, hai số hạng trong ngoặc ở trên. Ô đầu: 5k × 6m = 30km.", en: "Jun uses a multiplication box: 5k at the side, the two terms of the bracket on top. First cell: 5k × 6m = 30km." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0], [0, 1]] }] },
      { say: { vi: "Ô thứ hai: 5k × −8k = −40k².", en: "Second cell: 5k × −8k = −40k²." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 0], [0, 2]] }] },
      { say: { vi: "Amira vẽ cung nối: cung thứ nhất từ 5k tới 6m.", en: "Amira draws multiplication arcs: the first arc goes from 5k to 6m." }, show: [{ note: { at: [3.3, 2.3], text: "5k", big: true } }, { note: { at: [3.85, 2.3], text: "(", big: true } }, { note: { at: [4.45, 2.3], text: "6m", big: true, color: "b" } }, { note: { at: [5.25, 2.3], text: "−", big: true } }, { note: { at: [6.0, 2.3], text: "8k", big: true, color: "c" } }, { note: { at: [6.5, 2.3], text: ")", big: true } }, { arrow: { from: [3.3, 2.7], to: [4.45, 2.7], bend: 34, color: "b" } }, { note: { at: [3.5, 0.9], text: "=", big: true } }, { note: { at: [4.45, 0.9], text: "30km", big: true, color: "b" } }] },
      { say: { vi: "Cung thứ hai từ 5k tới −8k. Cả ba cách đều cho 30km − 40k².", en: "The second arc goes from 5k to −8k. All three methods give 30km − 40k²." }, show: [{ arrow: { from: [3.3, 2.7], to: [6.0, 2.7], bend: 70, color: "c" } }, { note: { at: [5.25, 0.9], text: "−", big: true } }, { note: { at: [6.1, 0.9], text: "40k²", big: true, color: "c" } }, { calc: "5k(6m − 8k) = 30km − 40k²" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.3", at: 4, page: 43,
    title: { vi: "Ví dụ mẫu 2.3 b: mở ngoặc rồi rút gọn", en: "Worked example 2.3 b: expand and simplify" },
    steps: [
      { say: { vi: "Mở ngoặc và rút gọn 4(2x + 3x²) − x(6 + x). Bắt đầu bằng việc mở cả hai ngoặc.", en: "Expand and simplify 4(2x + 3x²) − x(6 + x). Start by multiplying out both brackets." }, show: [{ calc: "4(2x + 3x²) − x(6 + x)" }] },
      { say: { vi: "Ngoặc thứ nhất: 4 × 2x = 8x và 4 × 3x² = 12x².", en: "First bracket: 4 × 2x = 8x and 4 × 3x² = 12x²." }, show: [{ calc: "4(2x + 3x²) − x(6 + x)" }, { calc: "= 8x + 12x² …" }] },
      { say: { vi: "Ngoặc thứ hai nhân với −x: −x × 6 = −6x và −x × x = −x².", en: "The second bracket is multiplied by −x: −x × 6 = −6x and −x × x = −x²." }, show: [{ calc: "4(2x + 3x²) − x(6 + x)" }, { calc: "= 8x + 12x² − 6x − x²" }] },
      { say: { vi: "Gộp các số hạng đồng dạng: 8x − 6x = 2x và 12x² − x² = 11x².", en: "Collect like terms: 8x − 6x = 2x and 12x² − x² = 11x²." }, show: [{ calc: "4(2x + 3x²) − x(6 + x)" }, { calc: "= 8x + 12x² − 6x − x²" }, { calc: "= 2x + 11x²" }] }
    ]
  },
  // ---- 2.4 Factorising ----
  {
    book: "8", unit: 2, sec: "2.4", at: 0, page: 47,
    title: { vi: "Mở ngoặc và phân tích thành nhân tử là hai phép ngược nhau", en: "Expanding and factorising undo each other" },
    graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 220 },
    steps: [
      { say: { vi: "Mở ngoặc: nhân số đứng ngoài với từng số hạng trong ngoặc.", en: "To expand, multiply each term inside the brackets by the term outside." }, show: [{ note: { at: [2.4, 2], text: "4(x + 3)", big: true } }, { note: { at: [7.6, 2], text: "4x + 12", big: true } }, { arrow: { from: [3.5, 2.5], to: [6.6, 2.5], bend: 44, color: "b" } }, { note: { at: [5.05, 3.55], text: "expand", color: "b" } }, { calc: "4(x + 3) = 4x + 12" }] },
      { say: { vi: "Phân tích thành nhân tử là đi ngược lại: tìm ƯCLN của các số hạng rồi đặt ra ngoài ngoặc.", en: "Factorising goes the other way: take the highest common factor (HCF) and put it outside the brackets." }, show: [{ arrow: { from: [6.6, 1.5], to: [3.5, 1.5], bend: 44, color: "c" } }, { note: { at: [5.05, 0.45], text: "factorise", color: "c" } }, { calc: "4x + 12 = 4(x + 3)" }] },
      { say: { vi: "ƯCLN của 4x và 12 là 4. Chia từng số hạng cho 4 để biết trong ngoặc còn lại gì.", en: "The HCF of 4x and 12 is 4. Divide each term by 4 to see what is left inside the brackets." }, show: [{ calc: "4x + 12 = 4 × x + 4 × 3" }, { calc: "= 4(x + 3)" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.4", at: 1, page: 47,
    title: { vi: "Ví dụ mẫu 2.4 a, b: đặt ƯCLN ra ngoài ngoặc", en: "Worked example 2.4 a, b: put the HCF outside the brackets" },
    steps: [
      { say: { vi: "a) Phân tích 2x + 10. ƯCLN của 2x và 10 là 2, nên đặt 2 ra ngoài ngoặc.", en: "a) Factorise 2x + 10. The HCF of 2x and 10 is 2, so put 2 outside the brackets." }, show: [{ calc: "2x + 10 = 2(… + …)" }] },
      { say: { vi: "Chia cả hai số hạng cho 2 rồi viết kết quả vào trong ngoặc.", en: "Divide both terms by 2 and put the results inside the brackets." }, show: [{ calc: "2x ÷ 2 = x" }, { calc: "10 ÷ 2 = 5" }, { calc: "2x + 10 = 2(x + 5)" }] },
      { say: { vi: "Kiểm tra bằng cách mở ngoặc lại.", en: "Check the answer by expanding." }, show: [{ calc: "2(x + 5):   2 × x = 2x   ✓" }, { calc: "2 × 5 = 10   ✓" }] },
      { say: { vi: "b) Phân tích 8 − 12y. ƯCLN của 8 và 12y là 4. Chia cả hai số hạng cho 4.", en: "b) Factorise 8 − 12y. The HCF of 8 and 12y is 4. Divide both terms by 4." }, show: [{ calc: "8 ÷ 4 = 2" }, { calc: "12y ÷ 4 = 3y" }, { calc: "8 − 12y = 4(2 − 3y)" }] },
      { say: { vi: "Kiểm tra: mở ngoặc phải ra lại 8 − 12y.", en: "Check: expanding must give 8 − 12y again." }, show: [{ calc: "4(2 − 3y):   4 × 2 = 8   ✓" }, { calc: "4 × −3y = −12y   ✓" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.4", at: 2, page: 47,
    title: { vi: "Ví dụ mẫu 2.4 c, d: ƯCLN có chứa chữ", en: "Worked example 2.4 c, d: when the HCF contains a letter" },
    steps: [
      { say: { vi: "c) Phân tích 4a + 8ab. ƯCLN của 4a và 8ab là 4a (cả số 4 lẫn chữ a).", en: "c) Factorise 4a + 8ab. The HCF of 4a and 8ab is 4a (the number 4 and the letter a)." }, show: [{ calc: "4a + 8ab = 4a(… + …)" }] },
      { say: { vi: "Chia cả hai số hạng cho 4a.", en: "Divide both terms by 4a." }, show: [{ calc: "4a ÷ 4a = 1" }, { calc: "8ab ÷ 4a = 2b" }, { calc: "4a + 8ab = 4a(1 + 2b)" }] },
      { say: { vi: "Kiểm tra bằng cách mở ngoặc.", en: "Check the answer by expanding." }, show: [{ calc: "4a × 1 = 4a   ✓" }, { calc: "4a × 2b = 8ab   ✓" }] },
      { say: { vi: "d) Phân tích x² − 5x. ƯCLN của x² và 5x là x. Chia cả hai số hạng cho x.", en: "d) Factorise x² − 5x. The HCF of x² and 5x is x. Divide both terms by x." }, show: [{ calc: "x² ÷ x = x" }, { calc: "5x ÷ x = 5" }, { calc: "x² − 5x = x(x − 5)" }] },
      { say: { vi: "Kiểm tra bằng cách mở ngoặc.", en: "Check the answer by expanding." }, show: [{ calc: "x × x = x²   ✓" }, { calc: "x × −5 = −5x   ✓" }] }
    ]
  },
  // ---- 2.5 Constructing and solving equations ----
  {
    book: "8", unit: 2, sec: "2.5", at: 0, page: 51,
    title: { vi: "Công thức, biểu thức hay phương trình?", en: "Formula, expression or equation?" },
    grid: { rows: [["", "Examples", ""], ["formula", "F = ma", "v = u + 10t"], ["expression", "3x − 7", "a² + 2b"], ["equation", "3x − 7 = 14", "4 = 6y + 22"]], head: 1, side: true },
    steps: [
      { say: { vi: "Công thức là quy tắc nêu mối liên hệ giữa hai hay nhiều đại lượng. Nó phải có dấu bằng.", en: "A formula is a rule that shows the relationship between two or more quantities. It must have an equals sign." }, show: [{ hl: [[1, 1], [1, 2]] }] },
      { say: { vi: "Biểu thức chứa một hay nhiều biến nhưng KHÔNG có dấu bằng.", en: "An expression involves one or more variables but does NOT have an equals sign." }, show: [{ hl: [[2, 1], [2, 2]] }] },
      { say: { vi: "Phương trình có dấu bằng và một số chưa biết; giải nó để tìm số đó.", en: "An equation has an equals sign and an unknown number; it can be solved to find that number." }, show: [{ hl: [[3, 1], [3, 2]] }] },
      { say: { vi: "Ví dụ mẫu 2.5 a: 4c + 3e có hai biến nhưng không có dấu bằng; P = 8h + b liên hệ ba đại lượng; 9k − 2 = 16 giải được để tìm k.", en: "Worked example 2.5 a: 4c + 3e has two variables but no equals sign; P = 8h + b links three quantities; 9k − 2 = 16 can be solved to find k." }, show: [{ calc: "i)  4c + 3e  →  expression" }, { calc: "ii)  P = 8h + b  →  formula" }, { calc: "iii)  9k − 2 = 16  →  equation" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.5", at: 2, page: 52,
    title: { vi: "Ví dụ mẫu 2.5 b: tìm x từ hình chữ nhật", en: "Worked example 2.5 b: finding x from the rectangle" },
    graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 220 },
    steps: [
      { say: { vi: "Hình chữ nhật có hai chiều dài bằng nhau, nên lập phương trình: chiều dài trên bằng chiều dài dưới.", en: "The two lengths of the rectangle must be equal, so construct an equation by writing one length equal to the other." }, show: [{ rect: { from: [3, 1.35], to: [7, 2.65], fill: "c" } }, { note: { at: [5, 3.2], text: "3(x + 3) cm", big: true, color: "b" } }, { note: { at: [5, 0.75], text: "24 cm", big: true, color: "b" } }, { note: { at: [2.8, 2], text: "5y − 4 cm", anchor: "end" } }, { note: { at: [7.2, 2], text: "3y + 8 cm", anchor: "start" } }, { calc: "3(x + 3) = 24" }] },
      { say: { vi: "Trước hết mở ngoặc.", en: "First, multiply out the brackets." }, show: [{ calc: "3(x + 3) = 24" }, { calc: "3x + 9 = 24" }] },
      { say: { vi: "Dùng phép toán ngược: trừ 9 ở cả hai vế.", en: "Use inverse operations: subtract 9 from both sides." }, show: [{ calc: "3x + 9 = 24" }, { calc: "3x + 9 − 9 = 24 − 9" }] },
      { say: { vi: "Rút gọn hai vế.", en: "Simplify both sides of the equation." }, show: [{ calc: "3x + 9 − 9 = 24 − 9" }, { calc: "3x = 15" }] },
      { say: { vi: "Chia 15 cho 3 để tìm x.", en: "Divide 15 by 3 to find the value of x." }, show: [{ calc: "3x = 15" }, { calc: "x = 15/3 = 5" }] },
      { say: { vi: "Thử lại: thay x = 5 vào chiều dài phía trên.", en: "Check: substitute x = 5 into the top length." }, show: [{ calc: "x = 5" }, { calc: "3(5 + 3) = 3 × 8 = 24   ✓" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.5", at: 3, page: 52,
    title: { vi: "Ví dụ mẫu 2.5 b: tìm y khi ẩn ở cả hai vế", en: "Worked example 2.5 b: finding y, with the unknown on both sides" },
    graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 220 },
    steps: [
      { say: { vi: "Hai chiều rộng cũng bằng nhau: viết chiều rộng này bằng chiều rộng kia.", en: "The two widths must be equal too: write one width equal to the other." }, show: [{ rect: { from: [3, 1.35], to: [7, 2.65], fill: "c" } }, { note: { at: [5, 3.2], text: "3(x + 3) cm" } }, { note: { at: [5, 0.75], text: "24 cm" } }, { note: { at: [2.8, 2], text: "5y − 4 cm", anchor: "end", big: true, color: "b" } }, { note: { at: [7.2, 2], text: "3y + 8 cm", anchor: "start", big: true, color: "b" } }, { calc: "5y − 4 = 3y + 8" }] },
      { say: { vi: "Ẩn y có ở cả hai vế. Trừ 3y ở cả hai vế để y chỉ còn ở một vế.", en: "y is on both sides. Subtract 3y from both sides so that y is on one side only." }, show: [{ calc: "5y − 4 = 3y + 8" }, { calc: "5y − 4 − 3y = 3y + 8 − 3y" }] },
      { say: { vi: "Rút gọn.", en: "Simplify." }, show: [{ calc: "5y − 4 − 3y = 3y + 8 − 3y" }, { calc: "2y − 4 = 8" }] },
      { say: { vi: "Dùng phép toán ngược: cộng 4 vào cả hai vế, rồi rút gọn.", en: "Use inverse operations: add 4 to both sides, then simplify." }, show: [{ calc: "2y − 4 = 8" }, { calc: "2y − 4 + 4 = 8 + 4" }, { calc: "2y = 12" }] },
      { say: { vi: "Chia 12 cho 2 để tìm y.", en: "Divide 12 by 2 to work out the value of y." }, show: [{ calc: "2y = 12" }, { calc: "y = 12/2 = 6" }] },
      { say: { vi: "Thử lại: với y = 6 hai chiều rộng phải bằng nhau.", en: "Check: with y = 6 the two widths must be equal." }, show: [{ calc: "5 × 6 − 4 = 26" }, { calc: "3 × 6 + 8 = 26   ✓" }] }
    ]
  },
  // ---- 2.6 Inequalities ----
  {
    book: "8", unit: 2, sec: "2.6", at: 1, page: 58,
    title: { vi: "Ví dụ mẫu 2.6 b: −5 < y ≤ −1 trên trục số", en: "Worked example 2.6 b: −5 < y ≤ −1 on a number line" },
    graph: { x: [-6.8, 0.8], y: [0, 2.6], plain: true, equal: true, h: 200 },
    steps: [
      { say: { vi: "Vẽ trục số từ −6 đến 0.", en: "Draw a number line from −6 to 0." }, show: [{ poly: { pts: [[-6.6, 1], [0.6, 1]], open: true } }, { poly: { pts: [[-6, 1], [-6, 0.82]], open: true } }, { poly: { pts: [[-5, 1], [-5, 0.82]], open: true } }, { poly: { pts: [[-4, 1], [-4, 0.82]], open: true } }, { poly: { pts: [[-3, 1], [-3, 0.82]], open: true } }, { poly: { pts: [[-2, 1], [-2, 0.82]], open: true } }, { poly: { pts: [[-1, 1], [-1, 0.82]], open: true } }, { poly: { pts: [[0, 1], [0, 0.82]], open: true } }, { note: { at: [-6, 0.48], text: "−6" } }, { note: { at: [-5, 0.48], text: "−5" } }, { note: { at: [-4, 0.48], text: "−4" } }, { note: { at: [-3, 0.48], text: "−3" } }, { note: { at: [-2, 0.48], text: "−2" } }, { note: { at: [-1, 0.48], text: "−1" } }, { note: { at: [0, 0.48], text: "0" } }, { note: { at: [-3, 2.25], text: "−5 < y ≤ −1", big: true } }] },
      { say: { vi: "Dấu < dùng vòng tròn RỖNG: bắt đầu tại −5 nhưng không lấy −5.", en: "Use an OPEN circle for the < sign: start the line at −5, but −5 is not included." }, show: [{ circle: { at: [-5, 1.5], r: 0.1, color: "b" } }] },
      { say: { vi: "Kéo đường tới −1. Dấu ≤ dùng vòng tròn ĐẶC: có lấy −1.", en: "Extend the line to −1. Use a CLOSED circle for the ≤ sign: −1 is included." }, show: [{ seg: { from: [-4.9, 1.5], to: [-1, 1.5], color: "b" } }, { point: { at: [-1, 1.5], color: "b" } }] },
      { say: { vi: "y lớn hơn −5 nên số nguyên nhỏ nhất là −4. y nhỏ hơn hoặc bằng −1 nên số nguyên lớn nhất là −1.", en: "y is greater than −5, so −4 is the smallest integer. y is less than or equal to −1, so −1 is the greatest integer." }, show: [{ point: { at: [-4, 1], color: "c" } }, { point: { at: [-3, 1], color: "c" } }, { point: { at: [-2, 1], color: "c" } }, { point: { at: [-1, 1], color: "c" } }, { calc: "y:  −4, −3, −2, −1" }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.6", at: 2, page: 58,
    title: { vi: "Bất đẳng thức 3 ≤ x < 9 trên trục số", en: "The inequality 3 ≤ x < 9 on a number line" },
    graph: { x: [1.1, 10.9], y: [0, 2.6], plain: true, equal: true, h: 170 },
    steps: [
      { say: { vi: "3 ≤ x < 9 nghĩa là x lớn hơn hoặc bằng 3 VÀ nhỏ hơn 9.", en: "3 ≤ x < 9 means that x is greater than or equal to 3 AND less than 9." }, show: [{ poly: { pts: [[1.3, 1], [10.7, 1]], open: true } }, { poly: { pts: [[2, 1], [2, 0.82]], open: true } }, { poly: { pts: [[3, 1], [3, 0.82]], open: true } }, { poly: { pts: [[4, 1], [4, 0.82]], open: true } }, { poly: { pts: [[5, 1], [5, 0.82]], open: true } }, { poly: { pts: [[6, 1], [6, 0.82]], open: true } }, { poly: { pts: [[7, 1], [7, 0.82]], open: true } }, { poly: { pts: [[8, 1], [8, 0.82]], open: true } }, { poly: { pts: [[9, 1], [9, 0.82]], open: true } }, { poly: { pts: [[10, 1], [10, 0.82]], open: true } }, { note: { at: [2, 0.48], text: "2" } }, { note: { at: [3, 0.48], text: "3" } }, { note: { at: [4, 0.48], text: "4" } }, { note: { at: [5, 0.48], text: "5" } }, { note: { at: [6, 0.48], text: "6" } }, { note: { at: [7, 0.48], text: "7" } }, { note: { at: [8, 0.48], text: "8" } }, { note: { at: [9, 0.48], text: "9" } }, { note: { at: [10, 0.48], text: "10" } }, { note: { at: [6, 2.25], text: "3 ≤ x < 9", big: true } }] },
      { say: { vi: "x ≥ 3: có lấy số 3, nên vẽ vòng tròn ĐẶC tại 3.", en: "x ≥ 3: 3 is included, so draw a CLOSED circle at 3." }, show: [{ point: { at: [3, 1.5], color: "b" } }] },
      { say: { vi: "x < 9: không lấy số 9, nên vẽ vòng tròn RỖNG tại 9.", en: "x < 9: 9 is not included, so draw an OPEN circle at 9." }, show: [{ circle: { at: [9, 1.5], r: 0.1, color: "b" } }] },
      { say: { vi: "Nối hai vòng tròn: x là mọi số nằm trên đoạn này.", en: "Join the two circles: x can be any number on this line." }, show: [{ seg: { from: [3, 1.5], to: [8.9, 1.5], color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 2, sec: "2.6", at: 3, page: 58,
    title: { vi: "Ví dụ mẫu 2.6 a: 2 ≤ x < 6 và các giá trị nguyên", en: "Worked example 2.6 a: 2 ≤ x < 6 and its integer values" },
    graph: { x: [0.2, 8.8], y: [0, 2.6], plain: true, equal: true, h: 185 },
    steps: [
      { say: { vi: "Vẽ trục số từ 1 đến 8.", en: "Draw a number line from 1 to 8." }, show: [{ poly: { pts: [[0.4, 1], [8.6, 1]], open: true } }, { poly: { pts: [[1, 1], [1, 0.82]], open: true } }, { poly: { pts: [[2, 1], [2, 0.82]], open: true } }, { poly: { pts: [[3, 1], [3, 0.82]], open: true } }, { poly: { pts: [[4, 1], [4, 0.82]], open: true } }, { poly: { pts: [[5, 1], [5, 0.82]], open: true } }, { poly: { pts: [[6, 1], [6, 0.82]], open: true } }, { poly: { pts: [[7, 1], [7, 0.82]], open: true } }, { poly: { pts: [[8, 1], [8, 0.82]], open: true } }, { note: { at: [1, 0.48], text: "1" } }, { note: { at: [2, 0.48], text: "2" } }, { note: { at: [3, 0.48], text: "3" } }, { note: { at: [4, 0.48], text: "4" } }, { note: { at: [5, 0.48], text: "5" } }, { note: { at: [6, 0.48], text: "6" } }, { note: { at: [7, 0.48], text: "7" } }, { note: { at: [8, 0.48], text: "8" } }, { note: { at: [4.5, 2.25], text: "2 ≤ x < 6", big: true } }] },
      { say: { vi: "i) Dấu ≤ dùng vòng tròn ĐẶC: bắt đầu đường tại 2.", en: "i) Use a CLOSED circle for the ≤ sign and start the line at 2." }, show: [{ point: { at: [2, 1.5], color: "b" } }] },
      { say: { vi: "Kéo đường tới 6, ở đó dùng vòng tròn RỖNG cho dấu <.", en: "Extend the line to 6, where you use an OPEN circle for the < sign." }, show: [{ seg: { from: [2, 1.5], to: [5.9, 1.5], color: "b" } }, { circle: { at: [6, 1.5], r: 0.1, color: "b" } }] },
      { say: { vi: "ii) x lớn hơn hoặc bằng 2 nên số nguyên nhỏ nhất là 2. x nhỏ hơn 6 nên số nguyên lớn nhất là 5.", en: "ii) x is greater than or equal to 2, so 2 is the smallest integer. x is less than 6, so 5 is the greatest integer." }, show: [{ point: { at: [2, 1], color: "c" } }, { point: { at: [3, 1], color: "c" } }, { point: { at: [4, 1], color: "c" } }, { point: { at: [5, 1], color: "c" } }, { calc: "x:  2, 3, 4, 5" }] }
    ]
  }
);
