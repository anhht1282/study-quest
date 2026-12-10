// 📖 Book figures of Unit 6 "Collecting data" (Learner's Book 7, pages 124–135), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 6.1 Conducting an investigation ----
  {
    book: "7", unit: 6, sec: "6.1", at: 1, page: 125,
    title: { vi: "Ba câu hỏi thống kê, ba loại dữ liệu", en: "Three statistical questions, three types of data" },
    grid: { rows: [["Data", "Type of data", "Values"], ["number of brothers", "discrete", "only 0, 1, 2, …"], ["mass of a baby", "continuous", "any value"], ["a sport you watch", "categorical", "words"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Sách nêu ba câu hỏi thống kê: lớp em mỗi bạn có mấy anh em trai, em bé sơ sinh nặng trung bình bao nhiêu, các bạn thích xem môn thể thao nào. Mỗi câu cần một loại dữ liệu khác nhau.", en: "The book asks three statistical questions: how many brothers learners have, the average mass of a newborn baby, and what sports learners like to watch. Each one needs a different type of data." }, show: [] },
      { say: { vi: "Số anh em trai chỉ có thể là 0, 1, 2, … Đó là dữ liệu rời rạc: chỉ nhận những giá trị riêng lẻ.", en: "The number of brothers can be only 0, 1, 2, … This is discrete data: it can take particular values only." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Khối lượng của em bé là một số đo, có thể nhận mọi giá trị. Đó là dữ liệu liên tục, giống như độ dài và thời gian.", en: "The mass of a baby is a measurement, a number that can take any value. This is continuous data, like lengths and times." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Môn thể thao em xem là chữ, không phải số. Đó là dữ liệu phân loại.", en: "A sport you watch is a word, not a number. This is categorical data." }, show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 1]] }] }
    ]
  },
  {
    book: "7", unit: 6, sec: "6.1", at: 4, page: 126,
    title: { vi: "Ví dụ mẫu 6.1: thu thập dữ liệu để kiểm tra dự đoán", en: "Worked example 6.1: collecting data to test predictions" },
    grid: { rows: [["Prediction", "Method", "Type of data"], ["a  50 m run", "time each one", "continuous"], ["b  glasses", "observe, interview", "categorical"], ["c  plants", "experiment", "continuous"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Ba dự đoán của sách: a) nữ 11 tuổi chạy 50 mét nhanh hơn nam 11 tuổi; b) phần lớn giáo viên trong trường đeo kính; c) cây ngoài nắng mọc cao hơn cây trong bóng râm.", en: "The book's three predictions: a) 11-year-old girls can run 50 metres faster than 11-year-old boys; b) most teachers in my school wear glasses; c) plants in the sun grow taller than plants in the shade." }, show: [] },
      { say: { vi: "a) Chọn một số bạn nữ và bạn nam chạy 50 mét rồi bấm giờ từng bạn. Thời gian là dữ liệu liên tục.", en: "a) Choose some girls and boys to run 50 metres and time each one. Times are continuous data." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 1], [1, 2]] }] },
      { say: { vi: "b) Quan sát từng giáo viên; cũng có thể phỏng vấn để hỏi xem thầy cô có đeo kính khi lái xe hay đọc sách không. Đây là dữ liệu phân loại.", en: "b) Observe each teacher; you can also interview them to ask if they wear glasses for driving or reading. This is categorical data." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 1], [2, 2]] }] },
      { say: { vi: "c) Làm thí nghiệm: gieo một số hạt ngoài nắng và một số hạt cùng loại trong bóng râm, rồi đo chiều cao từng cây. Chiều cao là dữ liệu liên tục.", en: "c) Do an experiment: plant some seeds in the sun and some of the same seeds in the shade, then measure the height of each plant. Heights are continuous data." }, show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 1], [3, 2]] }] }
    ]
  },
  {
    book: "7", unit: 6, sec: "6.1", at: 4, page: 127,
    title: { vi: "Một câu hỏi trong bảng hỏi của khách sạn", en: "A question from a hotel questionnaire" },
    grid: { rows: [["Score", 1, 2, 3, 4, 5], ["Frequency", 2, 4, 9, 17, 21]], head: 0, side: true, hide: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] },
    steps: [
      { say: { vi: "Câu 4 trong sách: khách ở khách sạn nhận được câu hỏi này và khoanh một số từ 1 đến 5.", en: "Question 4 in the book: people who stayed at a hotel are given this question and circle one number from 1 to 5." }, show: [{ calc: "How clean was your room? Circle one number.   1  2  3  4  5" }] },
      { say: { vi: "Bảng tần số ghi lại câu trả lời: mỗi điểm số được bao nhiêu người chọn.", en: "The frequency table records the replies: how many people chose each score." }, show: [{ reveal: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] }] },
      { say: { vi: "Đến lượt em: câu hỏi còn thiếu điều gì? Có bao nhiêu người trả lời? Điểm số nào là mốt?", en: "Your turn: what is missing from the question? How many people replied? What was the modal score?" }, show: [{ hl: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5]] }] }
    ]
  },
  // ---- 6.2 Taking a sample ----
  {
    book: "7", unit: 6, sec: "6.2", at: 1, page: 131,
    title: { vi: "Mẫu của Sofia: sinh nhật theo mùa", en: "Sofia's sample: birthdays in each season" },
    grid: { rows: [["Season", "Frequency"], ["Spring", 200], ["Summer", 170], ["Autumn", 230], ["Winter", 220]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1]] },
    steps: [
      { say: { vi: "Câu 2 trong sách: Sofia dự đoán rằng sinh nhật vào mùa thu nhiều hơn các mùa khác.", en: "Question 2 in the book: Sofia predicts that birthdays in autumn are more common than birthdays in other seasons." }, show: [{ hl: [[3, 0]] }] },
      { say: { vi: "Tổng thể là tất cả những người trẻ tuổi: không thể hỏi hết được. Vì vậy Sofia dùng các bạn học sinh trong trường mình làm mẫu.", en: "The population is all young people: she cannot ask them all. So Sofia uses the learners in her school as a sample." }, show: [] },
      { say: { vi: "Bạn ghi kết quả vào một bảng tần số theo bốn mùa.", en: "She displays her results in a frequency table for the four seasons." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1]] }] },
      { say: { vi: "Đến lượt em: cỡ mẫu là bao nhiêu? Em nói gì về dự đoán của Sofia?", en: "Your turn: what is the size of the sample? What can you say about Sofia's prediction?" }, show: [{ hl: [[1, 1], [2, 1], [3, 1], [4, 1]] }] }
    ]
  },
  {
    book: "7", unit: 6, sec: "6.2", at: 2, page: 130,
    title: { vi: "Ví dụ mẫu 6.2: Arun chọn mẫu như thế nào", en: "Worked example 6.2: how Arun can take a sample" },
    grid: { rows: [["a  Population", "all the learners in the school"], ["b  Why a sample?", "the whole school would take a long time"], ["c  Choosing", "40 names from a hat"], ["", "names from each class list"], ["", "one or two whole classes"], ["d  Data", "the time; boy or girl"], ["e  Analyse", "compare the two averages"]], head: 0, side: true, hide: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] },
    steps: [
      { say: { vi: "Arun dự đoán: nam nín thở được lâu hơn nữ. a) Tổng thể của cuộc khảo sát là tất cả học sinh trong trường.", en: "Arun predicts: boys can hold their breath longer than girls. a) The population in this investigation is all the learners in the school." }, show: [{ reveal: [[0, 1]] }, { hl: [[0, 1]] }] },
      { say: { vi: "b) Kiểm tra cả trường thì mất nhiều thời gian và có thể không làm nổi, nên Arun chọn một mẫu.", en: "b) Testing the whole school would take a long time and may not be practical, so Arun selects a sample." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "c) Có nhiều cách chọn mẫu: bỏ tên vào mũ rồi bốc 40 bạn; chọn tên từ danh sách của mỗi lớp; hoặc chọn một, hai lớp và kiểm tra tất cả các bạn trong đó.", en: "c) There are different ways to choose: put names in a hat and select 40 learners; choose names from the list of learners in each class; or select one or two classes and test all the learners." }, show: [{ reveal: [[2, 1], [3, 1], [4, 1]] }, { hl: [[2, 1], [3, 1], [4, 1]] }] },
      { say: { vi: "d) Arun cho từng bạn nín thở và bấm giờ. Bạn cũng phải ghi lại mỗi bạn là nam hay nữ.", en: "d) Arun must ask each learner to hold their breath and time it. He must also record whether each learner is a boy or a girl." }, show: [{ reveal: [[5, 1]] }, { hl: [[5, 1]] }] },
      { say: { vi: "e) Phân tích riêng dữ liệu của nam và của nữ: vẽ biểu đồ, tính trung bình của mỗi nhóm rồi so sánh hai số trung bình.", en: "e) Analyse the boys' data and the girls' data separately: draw a chart, find an average for each group, then compare the averages." }, show: [{ reveal: [[6, 1]] }, { hl: [[6, 1]] }] }
    ]
  },
  {
    book: "7", unit: 6, sec: "6.2", at: 4, page: 132,
    title: { vi: "Xúc xắc của Suki: 20, 100 rồi 500 lần ném", en: "Suki's dice: 20, 100 and then 500 throws" },
    grid: { rows: [["Score", 1, 2, 3, 4, 5, 6], ["20 throws", 4, 3, 1, 4, 5, 3], ["100 throws", 17, 19, 16, 14, 11, 23], ["500 throws", 93, 92, 83, 74, 48, 110]], head: 1, side: true, hide: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6]] },
    steps: [
      { say: { vi: "Câu 5 trong sách: Suki dự đoán con xúc xắc của mình không cân đối. Để kiểm tra, bạn ném nó 20 lần.", en: "Question 5 in the book: Suki predicts that her dice is not fair. To test her prediction she throws the dice 20 times." }, show: [{ reveal: [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6]] }] },
      { say: { vi: "Rồi Suki quyết định ném 100 lần. Đây là kết quả (trang 133).", en: "Then Suki decides to throw the dice 100 times. Here are the results (page 133)." }, show: [{ reveal: [[2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6]] }] },
      { say: { vi: "Suki ném tiếp cho đến 500 lần.", en: "Suki goes on to throw the dice 500 times." }, show: [{ reveal: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6]] }] },
      { say: { vi: "Đến lượt em: sau mỗi bảng, em nói gì về dự đoán của Suki? Ném nhiều lần hơn thì có lợi gì không?", en: "Your turn: after each table, what can you say about Suki's prediction? Is there any benefit in Suki doing more trials?" }, show: [{ hl: [[3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6]] }] }
    ]
  }
);
