// 📖 Book figures of Unit 1 "Integers" (Learner's Book 8, pages 9–28), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 1.1 Factors, multiples and primes ----
  {
    book: "8", unit: 1, sec: "1.1", at: 1, page: 11,
    title: { vi: "Sơ đồ cây thừa số của 120", en: "A factor tree for 120" },
    graph: { x: [0, 10], y: [0, 7], plain: true, equal: true, h: 350 },
    steps: [
      { say: { vi: "Viết số 120 ở trên cùng.", en: "Write 120 at the top." }, show: [{ note: { at: [5, 6.4], text: "120", big: true } }] },
      { say: { vi: "Vẽ hai nhánh tới hai số có tích bằng 120 (không dùng số 1). Ở đây chọn 12 và 10.", en: "Draw branches to two numbers with a product of 120 (do not use 1). Here 12 and 10 are chosen." }, show: [{ poly: { pts: [[4.7, 6.05], [3.5, 4.95]], open: true } }, { poly: { pts: [[5.3, 6.05], [6.5, 4.95]], open: true } }, { note: { at: [3.2, 4.6], text: "12", big: true } }, { note: { at: [6.8, 4.6], text: "10", big: true } }, { calc: "120 = 12 × 10" }] },
      { say: { vi: "Làm tương tự với 12 và 10.", en: "Do the same with 12 and 10." }, show: [{ poly: { pts: [[3.0, 4.25], [2.4, 3.2]], open: true } }, { poly: { pts: [[3.4, 4.25], [4.0, 3.2]], open: true } }, { poly: { pts: [[6.6, 4.25], [6.0, 3.2]], open: true } }, { poly: { pts: [[7.0, 4.25], [7.6, 3.2]], open: true } }, { note: { at: [2.2, 2.8], text: "3", big: true } }, { note: { at: [4.2, 2.8], text: "4", big: true } }, { note: { at: [5.8, 2.8], text: "2", big: true } }, { note: { at: [7.8, 2.8], text: "5", big: true } }, { calc: "12 = 3 × 4" }, { calc: "10 = 2 × 5" }] },
      { say: { vi: "3, 2 và 5 là số nguyên tố nên khoanh tròn lại: nhánh đó dừng ở đây.", en: "3, 2 and 5 are prime numbers, so circle them: those branches stop here." }, show: [{ circle: { at: [2.2, 2.8], r: 0.36, color: "b" } }, { circle: { at: [5.8, 2.8], r: 0.36, color: "b" } }, { circle: { at: [7.8, 2.8], r: 0.36, color: "b" } }] },
      { say: { vi: "4 chưa phải số nguyên tố: vẽ thêm hai nhánh từ 4 và khoanh hai số 2.", en: "4 is not prime: draw two more branches from 4 and circle the 2s." }, show: [{ poly: { pts: [[4.0, 2.45], [3.6, 1.45]], open: true } }, { poly: { pts: [[4.4, 2.45], [4.8, 1.45]], open: true } }, { note: { at: [3.4, 1.0], text: "2", big: true } }, { note: { at: [5.0, 1.0], text: "2", big: true } }, { circle: { at: [3.4, 1.0], r: 0.36, color: "b" } }, { circle: { at: [5.0, 1.0], r: 0.36, color: "b" } }, { calc: "4 = 2 × 2" }] },
      { say: { vi: "Mọi đầu cành đều là số nguyên tố nên dừng. 120 bằng tích của tất cả các số ở đầu cành.", en: "All the end numbers are prime, so stop. 120 is the product of all the end numbers." }, show: [{ calc: "120 = 2 × 2 × 2 × 3 × 5" }, { calc: "120 = 2³ × 3 × 5" }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.1", at: 3, page: 12,
    title: { vi: "Ví dụ mẫu 1.1: BCNN và ƯCLN của 120 và 75", en: "Worked example 1.1: LCM and HCF of 120 and 75" },
    grid: { rows: [["", "2", "3", "5"], ["120", "2 × 2 × 2", "3", "5"], ["75", "none", "3", "5 × 5"], ["LCM", "2 × 2 × 2", "3", "5 × 5"], ["HCF", "none", "3", "5"]], head: 1, side: true, hide: [[3, 1], [3, 2], [3, 3], [4, 1], [4, 2], [4, 3]] },
    steps: [
      { say: { vi: "Viết 120 và 75 thành tích các thừa số nguyên tố, rồi xếp theo từng thừa số 2, 3, 5.", en: "Write 120 and 75 as products of their prime factors, then line them up by the factors 2, 3 and 5." }, show: [{ calc: "120 = 2 × 2 × 2 × 3 × 5" }, { calc: "75 = 3 × 5 × 5" }] },
      { say: { vi: "BCNN: với mỗi thừa số lấy số lần NHIỀU hơn. 120 có ba số 2, 75 không có số 2 nào: lấy ba số 2.", en: "For the LCM use the LARGER frequency of each prime factor. 120 has three 2s and 75 has none: take three 2s." }, show: [{ reveal: [[3, 1]] }, { hl: [[1, 1], [2, 1]] }] },
      { say: { vi: "Mỗi số có một số 3: lấy một số 3. 120 có một số 5, 75 có hai số 5: lấy hai số 5.", en: "Each number has one 3: take one 3. 120 has one 5 and 75 has two 5s: take two 5s." }, show: [{ reveal: [[3, 2], [3, 3]] }, { hl: [[1, 2], [2, 2], [1, 3], [2, 3]] }] },
      { say: { vi: "Nhân các thừa số đó với nhau để được BCNN.", en: "Multiply these factors to get the LCM." }, show: [{ calc: "LCM = 2 × 2 × 2 × 3 × 5 × 5" }, { calc: "= 2³ × 3 × 5² = 8 × 3 × 25 = 600" }] },
      { say: { vi: "ƯCLN: với mỗi thừa số lấy số lần ÍT hơn. 75 không có số 2; cả hai số đều có một số 3 và một số 5.", en: "For the HCF use the SMALLER frequency of each factor. There are no 2s in 75; there is one 3 and one 5 in both numbers." }, show: [{ reveal: [[4, 1], [4, 2], [4, 3]] }] },
      { say: { vi: "Nhân các thừa số chung với nhau để được ƯCLN.", en: "Multiply these common factors to get the HCF." }, show: [{ calc: "HCF = 3 × 5 = 15" }] }
    ]
  },
  // ---- 1.2 Multiplying and dividing integers ----
  {
    book: "8", unit: 1, sec: "1.2", at: 0, page: 18,
    title: { vi: "Tháp nhân: mỗi ô là tích của hai ô bên dưới", en: "A multiplication pyramid: each number is the product of the two below" },
    graph: { x: [0, 10], y: [0, 4.8], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Đây là tháp nhân ở câu 8a. Mỗi số là tích của hai số ngay bên dưới nó.", en: "This is the multiplication pyramid of question 8a. Each number is the product of the two numbers below it." }, show: [{ rect: { from: [2.6, 0.4], to: [4.2, 1.6] } }, { rect: { from: [4.2, 0.4], to: [5.8, 1.6] } }, { rect: { from: [5.8, 0.4], to: [7.4, 1.6] } }, { note: { at: [3.4, 1.0], text: "2", big: true } }, { note: { at: [5.0, 1.0], text: "−4", big: true } }, { note: { at: [6.6, 1.0], text: "−3", big: true } }, { rect: { from: [3.4, 1.6], to: [5.0, 2.8] } }, { rect: { from: [5.0, 1.6], to: [6.6, 2.8] } }, { rect: { from: [4.2, 2.8], to: [5.8, 4.0] } }] },
      { say: { vi: "Sách đã cho sẵn ô này: dương × âm = âm.", en: "The book gives this one: positive × negative = negative." }, show: [{ note: { at: [4.2, 2.2], text: "−8", big: true } }, { calc: "2 × −4 = −8" }] },
      { say: { vi: "Hai ô còn lại là phần của em: nhân hai số ngay bên dưới, nhớ xét dấu trước rồi mới nhân.", en: "The other two boxes are for you: multiply the two numbers just below, and decide the sign before you multiply." }, show: [{ note: { at: [5.8, 2.2], text: "?", big: true, color: "b" } }, { note: { at: [5.0, 3.4], text: "?", big: true, color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.2", at: 1, page: 16,
    title: { vi: "Ví dụ mẫu 1.2: tìm quy luật trong một dãy phép trừ", en: "Worked example 1.2: the pattern in a sequence of subtractions" },
    grid: { rows: [["3 − 6", "= −3"], ["3 − 4", "= −1"], ["3 − 2", "= 1"], ["3 − 0", "= 3"], ["3 − −2", "= 5"], ["3 − −4", "= 7"], ["3 − −6", "= 9"], ["3 − −8", "= 11"], ["3 − −10", "= 13"]], head: 0, hide: [[2, 1], [3, 1], [4, 1], [5, 1], [6, 0], [6, 1], [7, 0], [7, 1], [8, 0], [8, 1]] },
    steps: [
      { say: { vi: "Dãy phép trừ này cho sẵn hai kết quả đầu: −3 rồi −1.", en: "This sequence of subtractions starts with two answers given: −3, then −1." }, show: [{ hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "a) Kết quả tăng 2 mỗi dòng, nên điền tiếp 1, 3, 5, 7.", en: "a) The answer goes up by 2 on each line, so fill in 1, 3, 5, 7." }, show: [{ reveal: [[2, 1], [3, 1], [4, 1], [5, 1]] }] },
      { say: { vi: "b) Ba dòng tiếp theo: số bị trừ đi giảm 2 mỗi lần (−6, −8, −10), kết quả tăng 2 mỗi lần.", en: "b) The next three lines: the number subtracted goes down by 2 each time (−6, −8, −10) and the answer goes up by 2." }, show: [{ reveal: [[6, 0], [6, 1], [7, 0], [7, 1], [8, 0], [8, 1]] }] },
      { say: { vi: "c) Quy luật: số 3 đứng đầu không đổi; số trừ đi giảm 2; kết quả tăng 2.", en: "c) The patterns: the first number, 3, does not change; the number subtracted decreases by 2; the answer increases by 2." }, show: [{ hl: [[4, 0], [5, 0], [6, 0], [7, 0], [8, 0]] }] },
      { say: { vi: "Nhờ quy luật ta thấy: trừ một số âm cũng như cộng số đối của nó. Dãy phép nhân trong bài tập cũng dò quy luật như vậy.", en: "The pattern shows that subtracting a negative is like adding its opposite. The multiplication sequences in the exercise are explored in the same way." }, show: [{ calc: "3 − −4 = 3 + 4 = 7" }, { hl: [[5, 0], [5, 1]] }] }
    ]
  },
  // ---- 1.3 Square roots and cube roots ----
  {
    book: "8", unit: 1, sec: "1.3", at: 0, page: 20,
    title: { vi: "Căn bậc hai của 25 và căn bậc ba của 125", en: "Square roots of 25 and cube roots of 125" },
    steps: [
      { say: { vi: "5² = 25 nên 5 là một căn bậc hai của 25.", en: "5² = 25, so 5 is a square root of 25." }, show: [{ calc: "5² = 25" }, { calc: "√25 = 5" }] },
      { say: { vi: "Nhưng −5 bình phương cũng bằng 25, nên −5 cũng là căn bậc hai của 25.", en: "But −5 squared is also 25, so −5 is a square root of 25 as well." }, show: [{ calc: "(−5)² = −5 × −5 = 25" }] },
      { say: { vi: "Mỗi số nguyên dương có hai căn bậc hai: một dương, một âm. Số âm thì không có căn bậc hai.", en: "Every positive integer has two square roots, one positive and one negative. No negative number has a square root." }, show: [{ calc: "25  →  5  and  −5" }, { calc: "x² = −25  →  no solution" }] },
      { say: { vi: "5³ = 125 nên căn bậc ba của 125 là 5.", en: "5³ = 125, so the cube root of 125 is 5." }, show: [{ calc: "5³ = 125" }, { calc: "∛125 = 5" }] },
      { say: { vi: "−5 có phải cũng là căn bậc ba của 125 không? Tính thử (−5)³.", en: "Is −5 also a cube root of 125? Work out (−5)³." }, show: [{ calc: "(−5)³ = −5 × −5 × −5" }, { calc: "= (−5 × −5) × −5 = 25 × −5 = −125" }] },
      { say: { vi: "Không: (−5)³ = −125. Mỗi số, dương, âm hay 0, chỉ có đúng một căn bậc ba.", en: "No: (−5)³ = −125. Every number, positive, negative or zero, has only one cube root." }, show: [{ calc: "∛125 = 5" }, { calc: "∛−125 = −5" }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.3", at: 2, page: 20,
    title: { vi: "Ví dụ mẫu 1.3: giải ba phương trình", en: "Worked example 1.3: solve each equation" },
    steps: [
      { say: { vi: "a) x² = 64. Số 64 có hai căn bậc hai: √64 = 8 và −√64 = −8.", en: "a) x² = 64. 64 has two square roots: √64 = 8 and −√64 = −8." }, show: [{ calc: "x² = 64" }, { calc: "√64 = 8" }, { calc: "−√64 = −8" }] },
      { say: { vi: "Vậy phương trình có hai nghiệm.", en: "So the equation has two solutions." }, show: [{ calc: "x² = 64" }, { calc: "x = 8  or  x = −8" }] },
      { say: { vi: "b) x³ = 64. Căn bậc ba của 64 là 4 vì 4 × 4 × 4 = 64. Chỉ có một nghiệm.", en: "b) x³ = 64. The cube root of 64 is 4 because 4 × 4 × 4 = 64. There is only one solution." }, show: [{ calc: "x³ = 64" }, { calc: "∛64 = 4  because  4³ = 4 × 4 × 4 = 64" }, { calc: "x = 4" }] },
      { say: { vi: "c) x³ + 64 = 0. Trước hết đưa về dạng x³ = …", en: "c) x³ + 64 = 0. First write it as x³ = …" }, show: [{ calc: "x³ + 64 = 0" }, { calc: "x³ = −64" }] },
      { say: { vi: "Số âm vẫn có căn bậc ba: ∛−64 = −4.", en: "A negative number still has a cube root: ∛−64 = −4." }, show: [{ calc: "x³ = −64" }, { calc: "x = ∛−64 = −4" }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.3", at: 4, page: 23,
    title: { vi: "Sơ đồ Venn: số tự nhiên, số nguyên, số hữu tỉ", en: "Venn diagram: natural numbers, integers, rational numbers" },
    graph: { x: [0, 10], y: [0, 6.8], plain: true, equal: true, h: 350 },
    steps: [
      { say: { vi: "N là tập số tự nhiên: các số đếm và số 0.", en: "N stands for the natural numbers: the counting numbers and zero." }, show: [{ circle: { at: [5, 3.7], r: 1.15, fill: "c", color: "c" } }, { note: { at: [5, 4.35], text: "N", big: true, color: "c" } }, { note: { at: [5, 3.45], text: "0, 1, 2, 3, …" } }] },
      { say: { vi: "I là tập số nguyên. Vòng N nằm gọn trong vòng I vì mọi số tự nhiên đều là số nguyên.", en: "I stands for the integers. The N circle lies inside the I circle because every natural number is an integer." }, show: [{ circle: { at: [5, 3.5], r: 2.15 } }, { note: { at: [6.75, 4.25], text: "I", big: true } }] },
      { say: { vi: "Phần giữa hai vòng chứa các số nguyên không phải số tự nhiên: các số nguyên âm.", en: "The part between the two circles holds the integers that are not natural numbers: the negative integers." }, show: [{ note: { at: [5, 1.9], text: "−1, −2, −3, …" } }] },
      { say: { vi: "Câu 14c: vẽ thêm một vòng nữa cho số hữu tỉ, tức các số viết được dưới dạng phân số. Mọi số nguyên đều là số hữu tỉ.", en: "Question 14c: add another circle for the rational numbers, the numbers that can be written as fractions. All integers are included in the rational numbers." }, show: [{ circle: { at: [5, 3.4], r: 3.2, color: "d" } }, { note: { at: [7.85, 5.2], text: "Q", big: true, color: "d" } }] },
      { say: { vi: "Vòng ngoài cùng chứa các phân số và hỗn số không phải số nguyên, ví dụ 7¾ và 1/15.", en: "The outer ring holds fractions and mixed numbers that are not integers, for example 7¾ and 1/15." }, show: [{ note: { at: [4.3, 0.75], text: "7¾", color: "d" } }, { note: { at: [5.7, 0.75], text: "1/15", color: "d" } }] }
    ]
  },
  // ---- 1.4 Indices ----
  {
    book: "8", unit: 1, sec: "1.4", at: 0, page: 24,
    title: { vi: "Ví dụ mẫu 1.4: lũy thừa của 7", en: "Worked example 1.4: powers of 7" },
    steps: [
      { say: { vi: "a) 7³ nghĩa là nhân ba thừa số 7.", en: "a) 7³ means three 7s multiplied together." }, show: [{ calc: "7³ = 7 × 7 × 7" }] },
      { say: { vi: "Nhân hai số 7 đầu trước, rồi nhân tiếp với 7.", en: "Multiply the first two 7s, then multiply by 7 again." }, show: [{ calc: "7³ = 7 × 7 × 7 = 49 × 7 = 343" }] },
      { say: { vi: "b) i) 7⁴ có thêm một thừa số 7 nữa, nên lấy 7³ nhân với 7.", en: "b) i) 7⁴ has one more 7, so multiply 7³ by 7." }, show: [{ calc: "7⁴ = 7³ × 7 = 343 × 7 = 2401" }] },
      { say: { vi: "b) ii) Số mũ 0: với mọi số nguyên dương n thì n⁰ = 1.", en: "b) ii) Index zero: for any positive integer n, n⁰ = 1." }, show: [{ calc: "7⁰ = 1" }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.4", at: 1, page: 24,
    title: { vi: "Bảng lũy thừa của 5: tìm 5¹ và 5⁰", en: "The powers of 5: finding 5¹ and 5⁰" },
    table: { x: [0, 1, 2, 3, 4, 5], y: [1, 5, 25, 125, 625, 3125], xName: "n", yName: "5ⁿ", given: [2, 3, 4, 5] },
    steps: [
      { say: { vi: "Bảng cho các lũy thừa của 5, còn thiếu hai ô đầu.", en: "The table shows powers of 5; the first two cells are missing." }, show: [{ calc: "5³ = 5 × 5 × 5 = 125" }, { calc: "5⁴ = 5 × 5 × 5 × 5 = 625" }] },
      { say: { vi: "Đi sang PHẢI một ô thì số ở hàng dưới được NHÂN với 5.", en: "As you move to the RIGHT, the numbers in the bottom row MULTIPLY by 5." }, show: [{ hops: { top: "+1", bottom: "×5" } }] },
      { say: { vi: "Vậy đi sang TRÁI một ô thì số ở hàng dưới được CHIA cho 5.", en: "So as you move to the LEFT, the numbers in the bottom row DIVIDE by 5." }, show: [{ calc: "3125 ÷ 5 = 625" }, { calc: "625 ÷ 5 = 125" }, { calc: "125 ÷ 5 = 25" }] },
      { say: { vi: "Chia tiếp cho 5 để tìm ô 5¹.", en: "Divide by 5 again to find 5¹." }, show: [{ calc: "25 ÷ 5 = 5   →   5¹ = 5" }, { cells: [1] }] },
      { say: { vi: "Chia thêm một lần nữa để tìm 5⁰. Với mọi số nguyên dương n: n⁰ = 1.", en: "Divide by 5 once more to find 5⁰. For any positive integer n: n⁰ = 1." }, show: [{ calc: "5⁰ = 5¹ ÷ 5 = 5 ÷ 5 = 1" }, { cells: [0, 1] }] }
    ]
  },
  {
    book: "8", unit: 1, sec: "1.4", at: 2, page: 25,
    title: { vi: "Nhân và chia các lũy thừa của 2", en: "Multiplying and dividing powers of 2" },
    steps: [
      { say: { vi: "Xét phép nhân 4 × 16 = 64 (câu 3).", en: "Look at the multiplication 4 × 16 = 64 (question 3)." }, show: [{ calc: "4 × 16 = 64" }] },
      { say: { vi: "Cả ba số đều viết được thành lũy thừa của 2.", en: "All three numbers can be written as powers of 2." }, show: [{ calc: "4 × 16 = 64" }, { calc: "2² × 2⁴ = 2⁶" }] },
      { say: { vi: "Đếm các thừa số 2: hai thừa số rồi bốn thừa số là sáu thừa số. Khi nhân, các số mũ cộng lại: 2 + 4 = 6.", en: "Count the 2s: two of them and then four of them make six. When you multiply, the indices add: 2 + 4 = 6." }, show: [{ calc: "2² × 2⁴ = (2 × 2) × (2 × 2 × 2 × 2) = 2⁶" }] },
      { say: { vi: "Bây giờ xét phép chia 32 ÷ 4 = 8 (câu 12, trang 26) và viết bằng lũy thừa của 2.", en: "Now look at the division 32 ÷ 4 = 8 (question 12, page 26) and write it using indices." }, show: [{ calc: "32 ÷ 4 = 8" }, { calc: "2⁵ ÷ 2² = 2³" }] },
      { say: { vi: "Khi chia, các số mũ trừ đi: 5 − 2 = 3. Chỉ làm được vậy khi cơ số giống nhau.", en: "When you divide, the indices subtract: 5 − 2 = 3. This only works when the base is the same." }, show: [{ calc: "2² × 2⁴ = 2²⁺⁴ = 2⁶" }, { calc: "2⁵ ÷ 2² = 2⁵⁻² = 2³" }] }
    ]
  }
);
