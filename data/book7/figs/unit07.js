// 📖 Book figures of Unit 7 "Fractions" (Learner's Book 7, pages 136–162), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 7.1 Ordering fractions ----
  {
    book: "7", unit: 7, sec: "7.1", at: 3, page: 138,
    title: { vi: "Số thập phân kéo dài mãi và dấu chấm tuần hoàn", en: "Decimals that go on forever and the recurring dots" },
    graph: { x: [0, 20], y: [0, 6], plain: true, h: 190 },
    steps: [
      { say: { vi: "Đổi 1/7 ra số thập phân thì phép chia không dừng lại. Ba dấu chấm ở cuối cho biết số còn kéo dài mãi.", en: "Change 1/7 to a decimal and the division never stops. The three dots at the end show that it goes on forever." }, show: [{ calc: "1/7 = 1 ÷ 7 = 0.1428…" }, { note: { at: [8.6, 4.9], text: "1/7 =", big: true, anchor: "end" } }, { note: { at: [8.95, 4.9], text: "0.1428…", big: true, anchor: "start" } }] },
      { say: { vi: "Với 2/3, chữ số 6 lặp lại mãi: đây là số thập phân vô hạn tuần hoàn.", en: "For 2/3 the digit 6 repeats again and again: this is a recurring decimal." }, show: [{ calc: "2/3 = 0.6666…" }] },
      { say: { vi: "Viết gọn: đặt một dấu chấm trên chữ số 6 để nói rằng 6 lặp lại mãi.", en: "Write it in short: one dot above the 6 shows that the 6 is recurring." }, show: [{ calc: "2/3 = 0.6666…" }, { note: { at: [8.6, 2.9], text: "2/3 =", big: true, anchor: "end" } }, { note: { at: [9.2, 2.9], text: "0", big: true } }, { note: { at: [9.6, 2.9], text: ".", big: true } }, { note: { at: [10.05, 2.9], text: "6", big: true } }, { note: { at: [10.05, 3.35], text: "•", color: "b" } }] },
      { say: { vi: "Với 21/37, cả nhóm 567 lặp lại.", en: "For 21/37 the whole group 567 repeats." }, show: [{ calc: "21/37 = 0.567567567…" }] },
      { say: { vi: "Đặt dấu chấm trên chữ số đầu (5) và chữ số cuối (7) của nhóm lặp.", en: "Put a dot above the first digit (5) and the last digit (7) of the repeating group." }, show: [{ calc: "21/37 = 0.567567567…" }, { note: { at: [8.6, 0.9], text: "21/37 =", big: true, anchor: "end" } }, { note: { at: [9.2, 0.9], text: "0", big: true } }, { note: { at: [9.6, 0.9], text: ".", big: true } }, { note: { at: [10.05, 0.9], text: "5", big: true } }, { note: { at: [10.6, 0.9], text: "6", big: true } }, { note: { at: [11.15, 0.9], text: "7", big: true } }, { note: { at: [10.05, 1.35], text: "•", color: "b" } }, { note: { at: [11.15, 1.35], text: "•", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.1", at: 2, page: 139,
    title: { vi: "Ví dụ mẫu 7.1a: xếp 3/2, 2/3 và 8/5 từ bé đến lớn", en: "Worked example 7.1a: order 3/2, 2/3 and 8/5" },
    steps: [
      { say: { vi: "Trước hết đổi các phân số lớn hơn 1 thành hỗn số.", en: "First, write the improper fractions as mixed numbers." }, show: [{ calc: "3/2 = 1 1/2" }, { calc: "8/5 = 1 3/5" }] },
      { say: { vi: "2/3 nhỏ hơn 1, còn hai số kia đều lớn hơn 1, nên viết 2/3 trước.", en: "2/3 is smaller than 1 and the other two are bigger than 1, so write 2/3 first." }, show: [{ calc: "2/3,  … ,  …" }] },
      { say: { vi: "So sánh hai hỗn số còn lại: quy đồng mẫu số 10.", en: "Compare the other two by writing them with a common denominator of 10." }, show: [{ calc: "1 1/2 = 1 5/10" }, { calc: "1 3/5 = 1 6/10" }] },
      { say: { vi: "1 5/10 nhỏ hơn 1 6/10, nên 1 1/2 nhỏ hơn 1 3/5.", en: "1 5/10 is less than 1 6/10, so 1 1/2 is less than 1 3/5." }, show: [{ calc: "1 5/10 < 1 6/10" }, { calc: "2/3,  1 1/2,  1 3/5" }] },
      { say: { vi: "Cuối cùng viết câu trả lời bằng các phân số của đề bài.", en: "Finally, write the answer using the fractions given in the question." }, show: [{ calc: "2/3,  3/2,  8/5" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.1", at: 3, page: 139,
    title: { vi: "Ví dụ mẫu 7.1b: 2 6/11 hay 23/9 lớn hơn?", en: "Worked example 7.1b: which is larger, 2 6/11 or 23/9?" },
    graph: { x: [0, 20], y: [0, 4], plain: true, h: 130 },
    steps: [
      { say: { vi: "Đổi phân số lớn hơn 1 thành hỗn số. Hai phần nguyên đều là 2, nên chỉ cần so sánh 6/11 và 5/9.", en: "Write the improper fraction as a mixed number. Both whole-number parts are 2, so compare the fractional parts 6/11 and 5/9." }, show: [{ calc: "23/9 = 2 5/9" }, { calc: "Compare 6/11 and 5/9" }] },
      { say: { vi: "Chia 6 cho 11 để đổi 6/11 ra số thập phân: hai chữ số 5 và 4 lặp lại.", en: "Use division to write 6/11 as a decimal: the digits 5 and 4 repeat." }, show: [{ calc: "6/11 = 6 ÷ 11 = 0.5454…" }, { note: { at: [8.6, 2.9], text: "6/11 =", big: true, anchor: "end" } }, { note: { at: [9.2, 2.9], text: "0", big: true } }, { note: { at: [9.6, 2.9], text: ".", big: true } }, { note: { at: [10.05, 2.9], text: "5", big: true } }, { note: { at: [10.6, 2.9], text: "4", big: true } }, { note: { at: [10.05, 3.42], text: "•", color: "b" } }, { note: { at: [10.6, 3.42], text: "•", color: "b" } }] },
      { say: { vi: "Chia 5 cho 9 để đổi 5/9 ra số thập phân: chữ số 5 lặp lại.", en: "Use division to write 5/9 as a decimal: the digit 5 repeats." }, show: [{ calc: "5/9 = 5 ÷ 9 = 0.555…" }, { note: { at: [8.6, 0.9], text: "5/9 =", big: true, anchor: "end" } }, { note: { at: [9.2, 0.9], text: "0", big: true } }, { note: { at: [9.6, 0.9], text: ".", big: true } }, { note: { at: [10.05, 0.9], text: "5", big: true } }, { note: { at: [10.05, 1.42], text: "•", color: "b" } }] },
      { say: { vi: "2.55… lớn hơn 2.54…, nên 2 5/9 lớn hơn 2 6/11.", en: "2.55… is greater than 2.54…, so 2 5/9 is larger than 2 6/11." }, show: [{ calc: "2.55… > 2.54…" }, { calc: "2 5/9 > 2 6/11" }] },
      { say: { vi: "Viết câu trả lời bằng các phân số của đề bài.", en: "Write the answer using the fractions given in the question." }, show: [{ calc: "23/9 > 2 6/11" }] }
    ]
  },
  // ---- 7.2 Adding mixed numbers ----
  {
    book: "7", unit: 7, sec: "7.2", at: 0, page: 143,
    title: { vi: "Ví dụ mẫu 7.2a: 3 1/7 + 5 3/7", en: "Worked example 7.2a: 3 1/7 + 5 3/7" },
    steps: [
      { say: { vi: "Bước 1: cộng các phần nguyên. Kết quả này cũng là ước lượng: đáp số hơn 8 một chút.", en: "Step 1: add the whole-number parts. This is also your estimate: the answer is just over 8." }, show: [{ calc: "① 3 + 5 = 8" }] },
      { say: { vi: "Bước 2: cộng các phần phân số. Hai phân số đã cùng mẫu 7.", en: "Step 2: add the fractional parts. They already have a common denominator of 7." }, show: [{ calc: "② 1/7 + 3/7 = 4/7" }] },
      { say: { vi: "4/7 nhỏ hơn 1 và đã tối giản, nên giữ nguyên.", en: "4/7 is a proper fraction and is already in its simplest form, so leave it." }, show: [{ calc: "② 1/7 + 3/7 = 4/7" }] },
      { say: { vi: "Bước 3: cộng hai kết quả lại.", en: "Step 3: add the two parts together to get the final answer." }, show: [{ calc: "③ 8 + 4/7 = 8 4/7" }, { calc: "3 1/7 + 5 3/7 = 8 4/7" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.2", at: 1, page: 143,
    title: { vi: "Ví dụ mẫu 7.2b: 2 1/4 + 3 5/6", en: "Worked example 7.2b: 2 1/4 + 3 5/6" },
    steps: [
      { say: { vi: "Bước 1: cộng các phần nguyên được 5. Vì 5/6 gần bằng 1 nên ước lượng đáp số khoảng 6.", en: "Step 1: add the whole-number parts to give 5. 5/6 is close to 1, so the estimate is around 6." }, show: [{ calc: "① 2 + 3 = 5" }] },
      { say: { vi: "Bước 2: cộng các phần phân số. Mẫu 4 và 6 khác nhau nên quy đồng mẫu số 12.", en: "Step 2: add the fractional parts. The denominators 4 and 6 are different, so use a common denominator of 12." }, show: [{ calc: "② 1/4 + 5/6 = 3/12 + 10/12 = 13/12" }] },
      { say: { vi: "13/12 đã tối giản nhưng lớn hơn 1, nên đổi thành hỗn số.", en: "13/12 is in its simplest form but it is improper, so write it as a mixed number." }, show: [{ calc: "13/12 = 1 1/12" }] },
      { say: { vi: "Bước 3: cộng hai kết quả lại. 6 1/12 gần với ước lượng 6.", en: "Step 3: add the two parts together. 6 1/12 is close to the estimate of 6." }, show: [{ calc: "③ 5 + 1 1/12 = 6 1/12" }, { calc: "2 1/4 + 3 5/6 = 6 1/12" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.2", at: 0, page: 145,
    title: { vi: "Kim tự tháp hỗn số (Bài tập 7.2, câu 7)", en: "The mixed-number pyramid (Exercise 7.2, question 7)" },
    graph: { x: [0, 16], y: [0, 9.4], plain: true, h: 300 },
    steps: [
      { say: { vi: "Hàng dưới cùng của kim tự tháp có bốn hỗn số.", en: "The bottom row of the pyramid has four mixed numbers." }, show: [{ rect: { from: [0, 0.4], to: [4, 2.4], fill: "f", label: "1 1/4" } }, { rect: { from: [4, 0.4], to: [8, 2.4], fill: "f", label: "3 2/3" } }, { rect: { from: [8, 0.4], to: [12, 2.4], fill: "f", label: "2 5/6" } }, { rect: { from: [12, 0.4], to: [16, 2.4], fill: "f", label: "4 4/9" } }] },
      { say: { vi: "Các hàng trên còn trống. Số ở mỗi ô bằng tổng hai hỗn số ở hai ô ngay bên dưới nó.", en: "The rows above are empty. The number in each block is the sum of the mixed numbers in the two blocks below it." }, show: [{ rect: { from: [2, 2.4], to: [6, 4.4], fill: "f" } }, { rect: { from: [6, 2.4], to: [10, 4.4], fill: "f" } }, { rect: { from: [10, 2.4], to: [14, 4.4], fill: "f" } }, { rect: { from: [4, 4.4], to: [8, 6.4], fill: "f" } }, { rect: { from: [8, 4.4], to: [12, 6.4], fill: "f" } }, { rect: { from: [6, 6.4], to: [10, 8.4], fill: "f" } }] },
      { say: { vi: "Sách làm sẵn một ô: cộng phần nguyên 1 + 3 = 4, rồi cộng phần phân số với mẫu số chung 12.", en: "The book shows one addition: add the whole numbers 1 + 3 = 4, then add the fractions with a common denominator of 12." }, show: [{ arrow: { from: [2.6, 2.3], to: [3.5, 2.9], color: "b" } }, { arrow: { from: [5.4, 2.3], to: [4.5, 2.9], color: "b" } }, { calc: "1 + 3 = 4" }, { calc: "1/4 + 2/3 = 3/12 + 8/12 = 11/12" }] },
      { say: { vi: "Vậy ô này là 4 11/12.", en: "So this block is 4 11/12." }, show: [{ note: { at: [4, 3.4], text: "4 11/12", color: "b" } }, { calc: "1 1/4 + 3 2/3 = 4 11/12" }] },
      { say: { vi: "Đến lượt em: điền các ô còn lại, từ dưới lên đến ô trên cùng.", en: "Now it is your turn: fill in the other blocks, working up to the top one." }, show: [{ note: { at: [8, 3.4], text: "?" } }, { note: { at: [12, 3.4], text: "?" } }, { note: { at: [6, 5.4], text: "?" } }, { note: { at: [10, 5.4], text: "?" } }, { note: { at: [8, 7.4], text: "?" } }] }
    ]
  },
  // ---- 7.3 Multiplying fractions ----
  {
    book: "7", unit: 7, sec: "7.3", at: 0, page: 147,
    title: { vi: "Một nửa của một phần ba: 1/2 × 1/3", en: "A half of a third: 1/2 × 1/3" },
    graph: { x: [0, 12], y: [0, 4.4], plain: true, h: 170 },
    steps: [
      { say: { vi: "Hình chữ nhật được chia thành 3 phần bằng nhau. 1/3 hình chữ nhật được tô màu xanh.", en: "The rectangle is cut into 3 equal parts. 1/3 of the rectangle is blue." }, show: [{ rect: { from: [3, 1.6], to: [9, 2.8] } }, { rect: { from: [3, 1.6], to: [5, 2.8], fill: "g" } }, { seg: { from: [5, 1.6], to: [5, 2.8], color: "g" } }, { seg: { from: [7, 1.6], to: [7, 2.8], color: "g" } }, { seg: { from: [3, 3.2], to: [5, 3.2], color: "a" } }, { seg: { from: [3, 3.05], to: [3, 3.35], color: "a" } }, { seg: { from: [5, 3.05], to: [5, 3.35], color: "a" } }, { note: { at: [4, 3.75], text: "1/3" } }] },
      { say: { vi: "Chia đôi mỗi phần bằng nét đứt. Bây giờ hình chữ nhật có 6 phần bằng nhau.", en: "Cut each part in half with a dashed line. Now the rectangle has 6 equal parts." }, show: [{ seg: { from: [4, 1.6], to: [4, 2.8], dash: true, color: "g" } }, { seg: { from: [6, 1.6], to: [6, 2.8], dash: true, color: "g" } }, { seg: { from: [8, 1.6], to: [8, 2.8], dash: true, color: "g" } }] },
      { say: { vi: "Một nửa của phần màu xanh là 1 trong 6 phần: 1/2 của 1/3 bằng 1/6.", en: "Half of the blue part is 1 of the 6 parts: 1/2 of 1/3 is 1/6." }, show: [{ rect: { from: [3, 1.6], to: [4, 2.8], fill: "g", solid: true } }, { seg: { from: [3, 1.2], to: [4, 1.2] } }, { seg: { from: [3, 1.05], to: [3, 1.35] } }, { seg: { from: [4, 1.05], to: [4, 1.35] } }, { note: { at: [3.5, 0.6], text: "1/6", color: "b" } }, { calc: "1/2 of 1/3 = 1/6" }] },
      { say: { vi: "\"Của\" nghĩa là nhân: nhân tử với tử, nhân mẫu với mẫu.", en: "\"Of\" means multiply: multiply the numerators together and multiply the denominators together." }, show: [{ calc: "1/2 × 1/3 = (1 × 1) / (2 × 3) = 1/6" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.3", at: 1, page: 148,
    title: { vi: "Ví dụ mẫu 7.3: nhân hai phân số", en: "Worked example 7.3: multiplying two fractions" },
    steps: [
      { say: { vi: "a) Tính 2/5 × 7/8: nhân tử với tử, nhân mẫu với mẫu.", en: "a) Work out 2/5 × 7/8: multiply the numerators together and multiply the denominators together." }, show: [{ calc: "a)  2/5 × 7/8 = (2 × 7) / (5 × 8) = 14/40" }] },
      { say: { vi: "14 và 40 đều chia hết cho 2, nên rút gọn về dạng tối giản.", en: "Both 14 and 40 can be divided by 2, so cancel the answer to its simplest form." }, show: [{ calc: "14/40 = 7/20" }] },
      { say: { vi: "b) 4/5 số hội viên câu lạc bộ bơi là trẻ em, 1/3 số trẻ em là con trai. Cần tìm 1/3 của 4/5.", en: "b) 4/5 of the swimming club members are children and 1/3 of the children are boys. You need 1/3 of 4/5." }, show: [{ calc: "b)  1/3 of 4/5" }] },
      { say: { vi: "Tìm phân số của một phân số bằng phép nhân: 4/15 số hội viên là con trai.", en: "Find a fraction of a fraction by multiplying: 4/15 of the members are boys." }, show: [{ calc: "1/3 × 4/5 = 4/15" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.3", at: 4, page: 150,
    title: { vi: "Cách của Samara: ước lượng 3/4 × 1/6 trước khi tính", en: "Samara's method: estimate 3/4 × 1/6 before working it out" },
    steps: [
      { say: { vi: "Ước lượng: 3/4 lớn hơn 1/2 nhưng nhỏ hơn 1.", en: "Estimate: 3/4 is greater than 1/2 but less than 1." }, show: [{ calc: "1/2 < 3/4 < 1" }] },
      { say: { vi: "Tính với 1/2 và với 1 thay cho 3/4.", en: "Work it out with 1/2 and with 1 in place of 3/4." }, show: [{ calc: "1/2 of 1/6 = 1/12" }, { calc: "1 × 1/6 = 1/6" }] },
      { say: { vi: "Vậy đáp số phải lớn hơn 1/12 nhưng nhỏ hơn 1/6.", en: "So the answer must be greater than 1/12 but smaller than 1/6." }, show: [{ calc: "1/12 < 3/4 × 1/6 < 1/6" }] },
      { say: { vi: "Tính chính xác: nhân tử với tử, mẫu với mẫu, rồi rút gọn.", en: "Accurate answer: multiply numerators and denominators, then cancel." }, show: [{ calc: "3/4 × 1/6 = (3 × 1) / (4 × 6) = 3/24 = 1/8" }] },
      { say: { vi: "1/8 lớn hơn 1/12 và nhỏ hơn 1/6: khớp với ước lượng.", en: "1/8 is greater than 1/12 but smaller than 1/6: it agrees with the estimate." }, show: [{ calc: "1/12 < 1/8 < 1/6  ✓" }] }
    ]
  },
  // ---- 7.4 Dividing fractions ----
  {
    book: "7", unit: 7, sec: "7.4", at: 0, page: 152,
    title: { vi: "2/3 ÷ 1/6: có bao nhiêu phần sáu trong 2/3?", en: "2/3 ÷ 1/6: how many sixths are there in 2/3?" },
    graph: { x: [0, 12], y: [0, 4.4], plain: true, h: 170 },
    steps: [
      { say: { vi: "2/3 hình chữ nhật được tô màu vàng.", en: "2/3 of the rectangle is yellow." }, show: [{ rect: { from: [3, 1.6], to: [9, 2.8] } }, { rect: { from: [3, 1.6], to: [7, 2.8], fill: "f" } }, { seg: { from: [5, 1.6], to: [5, 2.8], color: "g" } }, { seg: { from: [7, 1.6], to: [7, 2.8], color: "g" } }, { seg: { from: [3, 3.2], to: [7, 3.2], color: "a" } }, { seg: { from: [3, 3.05], to: [3, 3.35], color: "a" } }, { seg: { from: [7, 3.05], to: [7, 3.35], color: "a" } }, { note: { at: [5, 3.75], text: "2/3" } }] },
      { say: { vi: "Nét đứt chia mỗi phần ba làm đôi. Mỗi phần nhỏ là 1/6 hình chữ nhật.", en: "The dashed lines cut each third in half. Each small part is 1/6 of the rectangle." }, show: [{ seg: { from: [4, 1.6], to: [4, 2.8], dash: true, color: "g" } }, { seg: { from: [6, 1.6], to: [6, 2.8], dash: true, color: "g" } }, { seg: { from: [8, 1.6], to: [8, 2.8], dash: true, color: "g" } }, { seg: { from: [3, 1.2], to: [4, 1.2] } }, { seg: { from: [3, 1.05], to: [3, 1.35] } }, { seg: { from: [4, 1.05], to: [4, 1.35] } }, { note: { at: [3.5, 0.6], text: "1/6", color: "b" } }] },
      { say: { vi: "2/3 ÷ 1/6 hỏi: có bao nhiêu phần 1/6 trong 2/3? Đếm các phần nhỏ màu vàng: 4.", en: "2/3 ÷ 1/6 asks: how many 1/6 are there in 2/3? Count the small yellow parts: 4." }, show: [{ note: { at: [3.5, 2.2], text: "1" } }, { note: { at: [4.5, 2.2], text: "2" } }, { note: { at: [5.5, 2.2], text: "3" } }, { note: { at: [6.5, 2.2], text: "4" } }, { calc: "2/3 ÷ 1/6 = 4" }] },
      { say: { vi: "Phép tính: lật ngược phân số thứ hai rồi nhân.", en: "The calculation: turn the second fraction upside down, then multiply." }, show: [{ calc: "2/3 ÷ 1/6 = 2/3 × 6/1" }, { calc: "= (2 × 6) / (3 × 1) = 12/3 = 4" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.4", at: 1, page: 152,
    title: { vi: "Ví dụ mẫu 7.4: 2/5 ÷ 3/10", en: "Worked example 7.4: 2/5 ÷ 3/10" },
    steps: [
      { say: { vi: "Lật ngược phân số thứ hai: 3/10 thành 10/3, và phép chia thành phép nhân.", en: "Turn the second fraction upside down: 3/10 becomes 10/3 and the division becomes a multiplication." }, show: [{ calc: "2/5 ÷ 3/10 = 2/5 × 10/3" }] },
      { say: { vi: "Nhân tử với tử, nhân mẫu với mẫu.", en: "Multiply the numerators together and multiply the denominators together." }, show: [{ calc: "(2 × 10) / (5 × 3) = 20/15" }] },
      { say: { vi: "20 và 15 đều chia hết cho 5, nên rút gọn.", en: "Both 20 and 15 can be divided by 5, so cancel the fraction to its simplest form." }, show: [{ calc: "20/15 = 4/3" }] },
      { say: { vi: "4/3 lớn hơn 1, nên viết đáp số thành hỗn số.", en: "4/3 is an improper fraction, so write the answer as a mixed number." }, show: [{ calc: "4/3 = 1 1/3" }, { calc: "2/5 ÷ 3/10 = 1 1/3" }] }
    ]
  },
  // ---- 7.5 Making fraction calculations easier ----
  {
    book: "7", unit: 7, sec: "7.5", at: 0, page: 156,
    title: { vi: "Ví dụ mẫu 7.5a: 1/4 × 600 bằng cách chia đôi hai lần", en: "Worked example 7.5a: 1/4 × 600 by halving twice" },
    graph: { x: [0, 12], y: [0, 5.6], plain: true, h: 190 },
    steps: [
      { say: { vi: "Dùng ước số: 4 = 2 × 2, nên 1/4 = 1/2 × 1/2. Tìm 1/4 của một số là chia đôi rồi chia đôi lần nữa.", en: "Use factors: 4 = 2 × 2, so 1/4 = 1/2 × 1/2. Finding 1/4 of a number is halving it and then halving it again." }, show: [{ calc: "1/4 = 1/2 × 1/2" }, { rect: { from: [1, 3.8], to: [11, 5], fill: "c", label: "600" } }] },
      { say: { vi: "Chia đôi lần thứ nhất: 1/2 của 600 là 300.", en: "Halve once: 1/2 of 600 is 300." }, show: [{ calc: "600 ÷ 2 = 300" }, { rect: { from: [1, 2.1], to: [6, 3.3], fill: "c", label: "300" } }, { rect: { from: [6, 2.1], to: [11, 3.3] } }] },
      { say: { vi: "Chia đôi lần thứ hai: 1/2 của 300 là 150.", en: "Halve again: 1/2 of 300 is 150." }, show: [{ calc: "300 ÷ 2 = 150" }, { rect: { from: [1, 0.4], to: [3.5, 1.6], fill: "b", label: "150" } }, { rect: { from: [3.5, 0.4], to: [11, 1.6] } }] },
      { say: { vi: "Vậy 1/4 × 600 = 150.", en: "So 1/4 × 600 = 150." }, show: [{ calc: "1/4 × 600 = 150" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.5", at: 1, page: 156,
    title: { vi: "Ví dụ mẫu 7.5b: 3/5 × 120 bằng phân số bằng nhau", en: "Worked example 7.5b: 3/5 × 120 with an equivalent fraction" },
    steps: [
      { say: { vi: "Đổi 3/5 thành 6/10, vì chia cho 10 dễ hơn chia cho 5.", en: "Change 3/5 to 6/10, because dividing by 10 is easier than dividing by 5." }, show: [{ calc: "3/5 = 6/10" }] },
      { say: { vi: "Tìm 1/10 của 120 bằng cách chia 120 cho 10.", en: "Work out 1/10 of 120 by dividing 120 by 10." }, show: [{ calc: "120 ÷ 10 = 12" }] },
      { say: { vi: "Tìm 6/10 của 120: nhân 1/10 (là 12) với 6.", en: "Work out 6/10 of 120: multiply 1/10, which is 12, by 6." }, show: [{ calc: "12 × 6 = 72" }] },
      { say: { vi: "Vậy 3/5 × 120 = 72.", en: "So 3/5 × 120 = 72." }, show: [{ calc: "3/5 × 120 = 72" }] }
    ]
  },
  {
    book: "7", unit: 7, sec: "7.5", at: 3, page: 157,
    title: { vi: "Ví dụ mẫu 7.5c: 7/8 × 4/5 bằng thừa số chung", en: "Worked example 7.5c: 7/8 × 4/5 with a common factor" },
    steps: [
      { say: { vi: "Nhân tử với tử, mẫu với mẫu như thường lệ, nhưng chưa tính ra.", en: "Multiply the numerators and the denominators as usual, but do not work them out yet." }, show: [{ calc: "7/8 × 4/5 = (7 × 4) / (8 × 5)" }] },
      { say: { vi: "Thay 8 bằng 4 × 2, vì trên tử có số 4.", en: "Replace 8 with 4 × 2, because there is a 4 in the numerator." }, show: [{ calc: "= (7 × 4) / (4 × 2 × 5)" }] },
      { say: { vi: "Đổi chỗ các thừa số để × 4 đứng cuối: 2 × 5 = 10.", en: "Rearrange the numerator and denominator to get × 4 at the end: 2 × 5 = 10." }, show: [{ calc: "= (7 × 4) / (2 × 5 × 4) = (7 × 4) / (10 × 4)" }] },
      { say: { vi: "Tách thành 7/10 nhân với 4/4.", en: "Split it into 7/10 multiplied by 4/4." }, show: [{ calc: "= 7/10 × 4/4" }] },
      { say: { vi: "4/4 = 1, nên nhân 7/10 với 1 vẫn được 7/10.", en: "4/4 = 1, so multiply 7/10 by 1 to get 7/10." }, show: [{ calc: "7/8 × 4/5 = 7/10 × 1 = 7/10" }] }
    ]
  }
);
