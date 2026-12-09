// 📖 Book figures of Unit 6 "Collecting data" (Learner's Book 8, pages 126–136), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 6.1 Data collection ----
  {
    book: "8", unit: 6, sec: "6.1", at: 1, page: 128,
    title: { vi: "Ví dụ mẫu 6.1: khảo sát về tiết học và giờ nghỉ trưa", en: "Worked example 6.1: a survey about lessons and the lunch break" },
    grid: { rows: [["№", "Girls", "Boys"], ["1", "", ""], ["2", "", ""], ["3", "✓", "✓"], ["4", "", ""], ["5", "", ""], ["6", "✓", "✓"], ["7", "", ""]], head: 1, side: true, hide: [[3, 1], [6, 1], [3, 2], [6, 2]] },
    steps: [
      { say: { vi: "Hiệu trưởng muốn biết học sinh có hài lòng với độ dài tiết học và giờ nghỉ trưa không. a) Cần thu thập ý kiến về hai điều đó.", en: "The head teacher wants to know whether learners are happy with the length of lessons and of the lunch break. a) You need to collect opinions about both." }, show: [{ calc: "opinions:" }, { calc: "lessons" }, { calc: "lunch break" }] },
      { say: { vi: "Ý kiến của nam và nữ, của học sinh nhỏ và lớn có thể khác nhau, nên cần ghi cả tuổi và giới tính.", en: "Opinions may differ between boys and girls and between younger and older learners, so also collect age and gender." }, show: [{ calc: "+ age" }, { calc: "+ gender" }] },
      { say: { vi: "b) Chọn mẫu: từ sổ điểm danh của mỗi lớp chọn ngẫu nhiên 2 bạn nữ, chẳng hạn bạn thứ ba và bạn thứ sáu.", en: "b) Choosing the sample: from each tutor group's register choose 2 girls at random, for example the third and the sixth girl." }, show: [{ reveal: [[3, 1], [6, 1]] }] },
      { say: { vi: "Và 2 bạn nam: bạn thứ ba và bạn thứ sáu trong sổ. Mẫu ngẫu nhiên dễ đại diện cho cả trường hơn.", en: "And 2 boys: the third and the sixth boy in the register. A random sample is more likely to be representative." }, show: [{ reveal: [[3, 2], [6, 2]] }, { calc: "2 girls + 2 boys" }] },
      { say: { vi: "c) Phỏng vấn từng bạn là tốt nhất vì ai cũng trả lời. Nếu mất quá nhiều thời gian thì dùng phiếu hỏi.", en: "c) Individual interviews would be best because you get an answer from everyone. If that takes too long, use a questionnaire." }, show: [{ calc: "interview   →   questionnaire" }] }
    ]
  },
  {
    book: "8", unit: 6, sec: "6.1", at: 2, page: 129,
    title: { vi: "Phiếu thu thập dữ liệu của Ahmad có gì chưa ổn?", en: "What is wrong with Ahmad's data collection sheet?" },
    grid: { rows: [["Name", "How often?", "Morning or evening?"], [" ", " ", " "], [" ", " ", " "]], head: 1 },
    steps: [
      { say: { vi: "Đây là phiếu Ahmad dùng khi phỏng vấn mọi người ở phòng tập (Bài 2, Exercise 6.1). Anh có ba câu hỏi cần trả lời.", en: "This is the sheet Ahmad uses when he interviews people at the gym (Question 2, Exercise 6.1). He has three questions to answer." }, show: [] },
      { say: { vi: "Câu hỏi 1: mọi người có đến phòng tập hằng tuần không? Cột thứ hai ghi điều đó.", en: "Question 1: do people visit the gym every week? The second column records that." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Câu hỏi 2: mọi người có đến vào một buổi nhất định trong ngày không? Cột thứ ba ghi buổi sáng hay buổi tối.", en: "Question 2: do people come at a particular time of day? The third column records morning or evening." }, show: [{ hl: [[0, 2]] }] },
      { say: { vi: "Câu hỏi 3: thói quen của nam và nữ có khác nhau không? Em hãy tìm xem cột nào ghi điều đó, và cột Name có cần không. Mỗi điều cần so sánh phải có một cột.", en: "Question 3: is there a difference between the habits of men and women? Look for the column that records it, and ask whether the Name column is needed. Everything you want to compare needs its own column." }, show: [{ hl: [[0, 0]] }] }
    ]
  },
  {
    book: "8", unit: 6, sec: "6.1", at: 3, page: 127,
    title: { vi: "Tổng điều tra dân số Mỹ năm 2010", en: "The 2010 census in the USA" },
    grid: { rows: [["State", "Representatives"], ["CA", 55], ["TX", 38], ["NY", 29], ["FL", 29], ["WY", 3]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Tổng điều tra dân số là cách thu thập dữ liệu từ TẤT CẢ mọi người: mọi hộ gia đình phải trả lời phiếu hỏi. Năm 2010 phiếu chỉ có 10 câu.", en: "A census collects data from EVERYONE: every household must fill in the questionnaire. In 2010 it had only 10 questions." }, show: [{ calc: "308 745 538 people" }] },
      { say: { vi: "Hạ viện Mỹ có 435 đại biểu.", en: "There are 435 representatives in the House of Representatives." }, show: [{ calc: "308 745 538 people" }, { calc: "435 representatives" }] },
      { say: { vi: "Tức là cứ khoảng 710 000 người thì có một đại biểu.", en: "This means there is one representative for roughly every 710 000 people." }, show: [{ calc: "308 745 538 ÷ 435 ≈ 710 000" }] },
      { say: { vi: "Bản đồ trong sách ghi số đại biểu của từng bang. California (CA) nhiều nhất vì có đông dân nhất.", en: "The map in the book shows the number for each state. California (CA) has the most, because more people live there than in any other state." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] }, { hl: [[1, 1]] }] }
    ]
  },
  // ---- 6.2 Sampling ----
  {
    book: "8", unit: 6, sec: "6.2", at: 2, page: 133,
    title: { vi: "Ví dụ mẫu 6.2: chọn mẫu 100 khách tham quan cung điện", en: "Worked example 6.2: a sample of 100 visitors to a palace" },
    grid: { rows: [["Age band", "Men", "Women"], ["1", "✓", "✓"], ["2", "✓", "✓"], ["3", "✓", "✓"], ["4", "✓", "✓"], ["5", "✓", "✓"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2]] },
    steps: [
      { say: { vi: "Em cần hỏi ý kiến một mẫu 100 khách về chuyến tham quan, và phải làm trong một ngày.", en: "You want to ask a sample of 100 visitors what they think of the visit, and the survey must be done on one day." }, show: [{ calc: "sample = 100" }] },
      { say: { vi: "a) Hai yếu tố có thể ảnh hưởng đến ý kiến của một người: tuổi và giới tính.", en: "a) Two factors that might affect a person's opinion: age and gender." }, show: [{ hl: [[0, 0], [0, 1], [0, 2]] }] },
      { say: { vi: "b) Chọn khoảng năm nhóm tuổi. Hỏi những người đang đi vào xem họ thuộc nhóm tuổi nào.", en: "b) Choose about five different age bands. Ask people arriving which age band they are in." }, show: [{ hl: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]] }] },
      { say: { vi: "Bảo đảm hỏi số nam và số nữ bằng nhau, và chọn người vào nhiều thời điểm khác nhau trong ngày.", en: "Make sure you speak to an equal number of men and women, and select people at several different times during the day." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2]] }] },
      { say: { vi: "Ưu điểm: mẫu gồm đủ loại người. Nếu chỉ hỏi hầu hết người lớn tuổi hoặc hầu hết nam thì câu trả lời không đại diện cho mọi khách.", en: "An advantage: the sample includes a range of people. If you spoke to mostly older people or mostly men, the answers would not represent all the visitors." }, show: [{ calc: "✔ representative" }] },
      { say: { vi: "Nhược điểm: lâu hơn so với việc hỏi 100 người đầu tiên em gặp, và có thể phải hỏi hơn 100 người mới đủ mọi nhóm tuổi.", en: "A disadvantage: it takes longer than simply asking the first 100 people you see, and you might need to speak to more than 100 people to cover all the age bands." }, show: [{ calc: "✔ representative" }, { calc: "✘ takes longer" }] }
    ]
  },
  {
    book: "8", unit: 6, sec: "6.2", at: 4, page: 133,
    title: { vi: "Hai cách chọn mẫu 50 khách hàng", en: "Two ways to choose a sample of 50 customers" },
    graph: { x: [0, 10], y: [0, 4.2], plain: true, h: 240 },
    steps: [
      { say: { vi: "Bài 1, Exercise 6.2: người quản lí muốn chọn mẫu 50 khách hàng. Cách a: lấy 50 khách đầu tiên sau khi cửa hàng mở cửa.", en: "Question 1, Exercise 6.2: a manager wants a sample of 50 customers. Method a: the first 50 customers in the shop after it opens." }, show: [{ note: { at: [0.4, 3.3], text: "a", big: true } }, { arrow: { from: [0.9, 3], to: [9.7, 3], color: "#55607a" } }, { rect: { from: [1, 3], to: [2.6, 3.7], fill: "b", solid: true, color: "b", label: "50", above: true } }] },
      { say: { vi: "Cách b: chọn ngẫu nhiên 10 khách.", en: "Method b: 10 customers chosen at random." }, show: [{ note: { at: [0.4, 1.3], text: "b", big: true } }, { arrow: { from: [0.9, 1], to: [9.7, 1], color: "#55607a" } }, { rect: { from: [1, 1], to: [1.7, 1.5], fill: "c", solid: true, color: "c", label: "10", above: true } }] },
      { say: { vi: "Cứ 2 giờ lại chọn ngẫu nhiên thêm 10 khách…", en: "Every 2 hours another 10 customers are chosen at random…" }, show: [{ rect: { from: [3, 1], to: [3.7, 1.5], fill: "c", solid: true, color: "c", label: "10", above: true } }, { rect: { from: [5, 1], to: [5.7, 1.5], fill: "c", solid: true, color: "c", label: "10", above: true } }, { arrow: { from: [1.35, 0.9], to: [3.35, 0.9], bend: -22, label: "2 h" } }, { arrow: { from: [3.35, 0.9], to: [5.35, 0.9], bend: -22, label: "2 h" } }] },
      { say: { vi: "…cho đến khi đủ 50 khách.", en: "…until 50 have been chosen." }, show: [{ rect: { from: [7, 1], to: [7.7, 1.5], fill: "c", solid: true, color: "c", label: "10", above: true } }, { rect: { from: [9, 1], to: [9.7, 1.5], fill: "c", solid: true, color: "c", label: "10", above: true } }, { arrow: { from: [5.35, 0.9], to: [7.35, 0.9], bend: -22, label: "2 h" } }, { arrow: { from: [7.35, 0.9], to: [9.35, 0.9], bend: -22, label: "2 h" } }, { calc: "5 × 10 = 50" }] },
      { say: { vi: "Cả hai mẫu đều có 50 khách, nhưng mẫu b trải ra suốt cả ngày. Em hãy nghĩ một ưu điểm và một nhược điểm của mỗi cách.", en: "Both samples have 50 customers, but sample b is spread through the day. Think of one advantage and one disadvantage of each method." }, show: [{ calc: "a:  50" }, { calc: "b:  10 + 10 + 10 + 10 + 10 = 50" }] }
    ]
  }
);
