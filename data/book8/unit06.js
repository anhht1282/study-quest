window.GAME_DATA = window.GAME_DATA || { units: [] };
(function () {
  function Q(o) {
    return {
      id: o.id, type: o.type, diff: o.diff, skill: o.skill,
      source: o.source || "book", lang: o.lang || "en",
      q: o.q, svg: o.svg || null, choices: o.choices || null,
      answer: o.answer, accept: o.accept || [], tol: o.tol || 0,
      unitLabel: o.unitLabel || "", hints: o.h, explain: o.e, why: o.why || null, howto: o.howto || null
    };
  }
  function V(o) { o.source = "vn"; o.lang = "vi"; return Q(o); }

  window.GAME_DATA.units.push({
    id: 6,
    title: "Collecting data",
    titleVi: "Thu thập dữ liệu",
    strand: "Statistics and probability",
    pages: [126, 136],
    realm: "Hòn Đảo Khảo Sát",
    emoji: "📊",
    story: "Em đến Hòn Đảo Khảo Sát, nơi cư dân sắp bầu người đại diện nhưng không ai biết chính xác có bao nhiêu người sống ở mỗi làng. Em phải thiết kế phiếu hỏi và chọn mẫu thật khéo để kết quả phản ánh đúng ý kiến của cả đảo.",
    glossary: [
      { en: "discrete data", vi: "dữ liệu rời rạc", def: "Dữ liệu đếm được, chỉ nhận các giá trị riêng lẻ, ví dụ số anh chị em." },
      { en: "continuous data", vi: "dữ liệu liên tục", def: "Dữ liệu đo được, có thể nhận mọi giá trị trong một khoảng, ví dụ chiều cao, thời gian." },
      { en: "categorical data", vi: "dữ liệu phân loại", def: "Dữ liệu là nhóm hay tên gọi, ví dụ màu sắc, môn thể thao yêu thích." },
      { en: "census", vi: "tổng điều tra", def: "Thu thập dữ liệu từ mọi cá thể trong toàn bộ tổng thể." },
      { en: "population", vi: "tổng thể", def: "Toàn bộ những đối tượng mà em quan tâm trong cuộc điều tra." },
      { en: "sample", vi: "mẫu", def: "Một phần của tổng thể được chọn để khảo sát." },
      { en: "representative sample", vi: "mẫu đại diện", def: "Mẫu phản ánh đúng đặc điểm của tổng thể (có nam, nữ, các lứa tuổi...)." },
      { en: "bias", vi: "sự thiên lệch", def: "Cách chọn mẫu hay đặt câu hỏi làm kết quả nghiêng về một phía." },
      { en: "data collection sheet", vi: "phiếu thu thập dữ liệu", def: "Bảng ghi sẵn để ghi chép dữ liệu quan sát hoặc câu trả lời." }
    ],
    sections: [
      {
        id: "6.1",
        title: "Data collection",
        titleVi: "Thu thập dữ liệu",
        learn: [
          "Trước hết, quyết định cần thu thập dữ liệu nào và nó thuộc loại nào: rời rạc, liên tục hay phân loại.",
          "Có nhiều cách thu thập: phiếu hỏi tự điền, phỏng vấn trực tiếp, quan sát và ghi vào phiếu (đếm xe, bấm giờ), hoặc làm thí nghiệm.",
          "Phiếu thu thập dữ liệu phải có đủ cột cho mọi yếu tố cần so sánh (ví dụ giới tính, tuổi) và câu hỏi rõ ràng, không dẫn dắt.",
          "Nếu không thể hỏi tất cả mọi người, ta lấy mẫu; mẫu phải đại diện cho tổng thể.",
          "Luôn nêu lý do vì sao em chọn phương pháp đó."
        ],
        extend: ["Bảng hai chiều (two-way table) ghi dữ liệu theo hai đặc điểm cùng lúc, ví dụ hàng là lớp 8A/8B, cột là đi bộ/đi xe. Các ô trong một hàng cộng lại bằng ô Tổng cuối hàng; các ô trong một cột cộng lại bằng ô Tổng cuối cột; ô góc dưới bên phải là tổng tất cả.", "Điền ô trống: tìm một hàng hoặc một cột chỉ còn thiếu MỘT ô, lấy tổng trừ các ô đã biết. Điền xong ô đó sẽ mở ra hàng hay cột khác. Cuối cùng kiểm tra lại mọi hàng và mọi cột.", "Phỏng vấn (interview) hay phiếu hỏi (questionnaire)? Phỏng vấn: người hỏi giải thích được câu hỏi khó hiểu, hỏi thêm khi câu trả lời chưa rõ, và hầu như ai được hỏi cũng trả lời; nhưng tốn thời gian nên hỏi được ít người hơn. Phiếu hỏi: phát cho nhiều người cùng lúc, nhanh và rẻ, người trả lời có thể giấu tên; nhưng nhiều người không gửi lại hoặc hiểu sai câu hỏi."],
        example: {
          q: "Hiệu trưởng muốn biết học sinh có hài lòng với độ dài giờ ra chơi không. Em thu thập dữ liệu gì và bằng cách nào?",
          steps: ["Dữ liệu: ý kiến (hài lòng / không), cộng thêm khối lớp và giới tính vì ý kiến có thể khác nhau.", "Chọn mẫu: lấy ngẫu nhiên vài bạn nam và bạn nữ mỗi lớp.", "Cách thu thập: phỏng vấn ngắn hoặc phiếu hỏi; ghi vào bảng có cột khối lớp, giới tính, ý kiến."],
          prompts: ["Câu hỏi hiệu trưởng quan tâm là gì? Em cần biết thông tin nào từ mỗi bạn, và còn thông tin nào khác có thể làm ý kiến khác nhau?","Không thể hỏi hết cả trường. Em chọn một nhóm bạn thế nào để mẫu không thiên lệch?","Em sẽ hỏi bằng cách nào và ghi lại ở đâu để sau này dễ tổng hợp?"],
          answer: null,
          twist: {"q":"Hiệu trưởng cho phép khảo sát 40 học sinh ở 4 khối lớp, mỗi khối chọn số bạn bằng nhau. Mỗi khối cần chọn bao nhiêu bạn?","answer":{"type":"num","value":10}}
        },
        questions: [
          Q({ id: "6.1-01", type: "mc", diff: 1, skill: "data-type", q: "How many brothers and sisters do the members of your class have? What type of data is this?",
            choices: ["Discrete", "Continuous", "Categorical"], answer: 0,
            h: ["Câu trả lời là một số. Số đó đếm được hay đo được?", "Có thể có 2,5 anh chị em không?", "Dữ liệu đếm, chỉ nhận số nguyên, gọi là dữ liệu gì?"],
            e: "Số anh chị em là số đếm 0, 1, 2, 3, ... nên là dữ liệu rời rạc." }),
          Q({ id: "6.1-02", type: "mc", diff: 1, skill: "data-type", q: "How long do learners spend doing homework each night? What type of data is this?",
            choices: ["Discrete", "Continuous", "Categorical"], answer: 1,
            h: ["Thời gian được đếm hay được đo?", "Một bạn có thể làm bài 47,5 phút không?", "Dữ liệu đo được, có thể nhận giá trị trong một khoảng, gọi là gì?"],
            e: "Thời gian được đo và có thể nhận mọi giá trị trong khoảng nên là dữ liệu liên tục." }),
          Q({ id: "6.1-03", type: "mc", diff: 1, skill: "method-experiment", q: "When a drawing pin is dropped, is it more likely to land point up or point down? Which method and type of data are best?",
            choices: ["Do an experiment: drop it many times and tally the results; categorical data", "Give a questionnaire; continuous data", "Interview people; discrete data", "Observe cars outside; continuous data"], answer: 0,
            h: ["Em có thể hỏi ai để biết đinh ghim rơi thế nào không?", "Cách đáng tin nhất là thả đinh nhiều lần. Kết quả của mỗi lần là gì: một số hay một «hướng»?", "«Mũi lên» hoặc «mũi xuống» là dữ liệu loại nào?"],
            e: "Muốn biết xác suất rơi, ta làm thí nghiệm nhiều lần và ghi bằng bảng đếm. Kết quả «mũi lên/mũi xuống» là dữ liệu phân loại." }),
          Q({ id: "6.1-04", type: "mc", diff: 1, skill: "method-observation", q: "You want to know how many vehicles pass the school gate between 08:00 and 08:15. Which method is best?",
            choices: ["Observe and record each vehicle on a data collection sheet", "Send a questionnaire to all parents", "Interview the head teacher", "Do a census of the whole town"], answer: 0,
            h: ["Em muốn đếm xe thật sự đi qua. Hỏi người khác hay tự quan sát?", "Khi quan sát, em ghi lại bằng gì cho tiện?", "Phiếu có sẵn ô để gạch từng chiếc xe gọi là gì?"],
            e: "Đếm xe là quan sát: đứng tại cổng và ghi từng xe vào phiếu thu thập dữ liệu (bảng đếm)." }),
          Q({ id: "6.1-05", type: "mc", diff: 2, skill: "design-sheet", q: "Ahmad wants to know whether men and women at his gym have different habits and which time of day is busiest. His data collection sheet has the columns: Name | How often do you visit the gym? | Do you prefer morning or evening? What is the main problem?",
            choices: ["There is no column for gender, so he cannot compare men and women", "There are too many columns", "The sheet asks only about time of day", "The sheet should ask for people's addresses"], answer: 0,
            h: ["Ahmad muốn so sánh nhóm nào với nhóm nào?", "Để so sánh nam và nữ, phiếu phải ghi được thông tin gì của mỗi người?", "Cột nào đang thiếu trong phiếu?"],
            e: "Câu hỏi nghiên cứu cần so sánh nam và nữ, nên phiếu phải có cột giới tính. Ngoài ra nên cho các lựa chọn sẵn (mỗi tuần 1, 2, 3 lần...) thay vì câu trả lời mở." }),
          Q({ id: "6.1-06", type: "mc", diff: 2, skill: "leading-question", q: "A school wants to know whether learners think lunch break is too short. Which question is best because it is NOT biased?",
            choices: ["Everyone agrees the lunch break is far too short, don't you?", "Is the lunch break too short, about right, or too long?", "Do you hate our terrible lunch break?", "Surely you want a longer lunch break?"], answer: 1,
            h: ["Một câu hỏi tốt cho phép người trả lời chọn mọi ý kiến, hay gợi ý sẵn câu trả lời?", "Những câu có từ như «ai cũng đồng ý», «chắc chắn», «tệ hại» dẫn người trả lời theo hướng nào?", "Câu nào cho đủ ba lựa chọn trung lập?"],
            e: "Câu «too short, about right, or too long» cho đủ lựa chọn, không gợi ý. Các câu còn lại là câu hỏi dẫn dắt (thiên lệch). Lỗi hay gặp: chọn câu quen thuộc nghe «tự nhiên» mà quên rằng nó gợi ý đáp án." }),
          Q({ id: "6.1-07", type: "mc", diff: 3, skill: "unrepresentative-day", q: "A cinema manager gives a questionnaire to all customers on one Saturday night to find out how often people visit the cinema. Why is this not a good way to choose the sample?",
            choices: ["Saturday night is not typical: people who go then are probably more frequent visitors, so the sample may not represent all customers", "The sample is too large", "Questionnaires cannot be used in a cinema", "She should have asked only the staff"], answer: 0,
            h: ["Ai thường đi xem phim vào tối thứ Bảy? Có giống với khách đi vào sáng thứ Ba không?", "Nếu chỉ hỏi một đêm đặc biệt, kết quả có phản ánh các ngày khác không?", "Một mẫu tốt phải trải đều những yếu tố nào (ngày, giờ, độ tuổi)?"],
            e: "Chỉ lấy một đêm cuối tuần cho mẫu thiên lệch về những người hay đi xem phim. Nên hỏi vào nhiều ngày và giờ khác nhau, nhiều lứa tuổi." }),
          Q({ id: "6.1-08", type: "num", diff: 2, skill: "observation-percent", q: "Sofia observes 20 cars on a busy road and records the number of people in each car: 1 person in 9 cars, 2 people in 6 cars, 3 people in 3 cars and 4 people in 2 cars. What percentage of the cars carried only one person?", answer: 45, unitLabel: "%",
            h: ["Có tất cả bao nhiêu chiếc xe được quan sát?", "Có bao nhiêu chiếc chỉ chở một người?", "Viết phân số 9/20 rồi đổi ra phần trăm."],
            e: "9 ÷ 20 = 0,45 = 45%." }),
          Q({ id: "6.1-09", type: "num", diff: 2, skill: "observation-mean", q: "Using Sofia's data (1 person: 9 cars, 2 people: 6 cars, 3 people: 3 cars, 4 people: 2 cars), find the mean number of people per car.", answer: 1.9, tol: 0.01,
            h: ["Tổng số người trong các xe: nhân từng số người với số xe tương ứng rồi cộng.", "Tổng số người bằng 9 + 12 + 9 + 8 = ? Còn tổng số xe?", "Chia tổng số người cho tổng số xe."],
            e: "Tổng số người = 1×9 + 2×6 + 3×3 + 4×2 = 38. Trung bình = 38 ÷ 20 = 1,9 người/xe." }),
          Q({ id: "6.1-10", type: "mc", diff: 3, skill: "compare-books", q: "Anders thinks book X is harder to read than book Y. Which plan gives the fairest data to compare them?",
            choices: ["Choose pages at random from each book, count the number of words per sentence and letters per word in samples of the same size, then compare means", "Read the first page of X and the last page of Y and say which feels harder", "Ask his friends which book has the nicest cover", "Count the total pages in each book"], answer: 0,
            h: ["«Khó đọc» là một cảm giác. Em có thể đo nó bằng những con số nào (độ dài câu, độ dài từ)?", "Nếu chỉ lấy trang đầu của một sách và trang cuối của sách kia thì công bằng không?", "Để so sánh công bằng, hai mẫu phải có cùng kích cỡ và được chọn thế nào?"],
            e: "Dùng số đo khách quan (từ/câu, chữ cái/từ), mẫu ngẫu nhiên cùng cỡ cho cả hai sách rồi so sánh trung bình. Các cách khác không đo độ khó hoặc không công bằng." })
        ]
      },
      {
        id: "6.2",
        title: "Sampling",
        titleVi: "Chọn mẫu",
        learn: [
          "Tổng thể là tất cả những đối tượng em quan tâm (cả lớp, cả trường, mọi xe qua cổng...).",
          "Mẫu ngẫu nhiên: mọi cá thể có cơ hội được chọn như nhau, ít thiên lệch hơn «50 người đầu tiên».",
          "Nếu có nhóm khác nhau (nam/nữ, các khối), chọn số người mỗi nhóm theo tỉ lệ của nhóm đó trong tổng thể.",
          "Mẫu lớn thường chính xác hơn nhưng tốn thời gian và công sức; mẫu lớn mà chọn thiên lệch vẫn sai.",
          "Chọn mẫu rải đều theo thời gian (nhiều giờ, nhiều ngày), không chỉ một lúc."
        ],
        example: {
          q: "Trường có 600 học sinh, trong đó 240 nam. Chọn mẫu 50 học sinh giữ đúng tỉ lệ nam, nữ. Cần bao nhiêu nam?",
          steps: ["Tỉ lệ nam trong trường: 240 ÷ 600 = 0,4", "Số nam trong mẫu: 0,4 × 50 = 20", "Còn lại 30 nữ."],
          prompts: ["Muốn mẫu giữ đúng tỉ lệ, trước tiên em cần biết nam chiếm bao nhiêu phần của cả trường?","Áp dụng cùng tỉ lệ đó vào mẫu 50 bạn: số nam là bao nhiêu?","Từ số nam, em tìm số nữ trong mẫu bằng phép tính nào?"],
          answer: {"type":"num","value":20},
          twist: {"q":"Nếu mẫu tăng lên 80 học sinh (vẫn giữ đúng tỉ lệ) thì cần bao nhiêu nam?","answer":{"type":"num","value":32}}
        },
        questions: [
          Q({ id: "6.2-01", type: "mc", diff: 1, skill: "population", q: "You want to find out what learners in your school think about the homework policy. What is the population?",
            choices: ["All the learners in your school", "The 50 learners you ask", "Only the learners in your class", "The teachers"], answer: 0,
            h: ["Tổng thể là nhóm người mà em muốn biết ý kiến, chứ không phải nhóm em thực sự hỏi.", "Em muốn nói về ai: 50 bạn hay tất cả học sinh trong trường?", "Chọn nhóm lớn nhất mà kết luận của em hướng tới."],
            e: "Tổng thể là toàn bộ học sinh của trường; 50 học sinh được hỏi chỉ là mẫu." }),
          Q({ id: "6.2-02", type: "mc", diff: 1, skill: "sample-advantage", q: "A manager chooses as his sample the first 50 customers after the shop opens. What is one advantage of this method?",
            choices: ["It is quick and easy", "It is certain to be representative", "It includes people of all ages", "It avoids bias"], answer: 0,
            h: ["Em có cần chờ cả ngày để có đủ 50 người không?", "Cách chọn này có cần danh sách hay bốc thăm không?", "Vậy ưu điểm chính là gì?"],
            e: "50 khách đầu tiên rất nhanh và dễ lấy, nhưng chưa chắc đại diện." }),
          Q({ id: "6.2-03", type: "mc", diff: 1, skill: "sample-disadvantage", q: "What is a disadvantage of choosing the first 50 customers after the shop opens?",
            choices: ["They may be different from customers at other times of day, so the sample may be biased", "It takes too long", "It costs too much money", "There is no disadvantage"], answer: 0,
            h: ["Ai thường có mặt ngay khi cửa hàng mở cửa?", "Họ có giống người đến vào buổi tối không?", "Vậy mẫu có đại diện cho mọi khách hàng không?"],
            e: "Khách đến sớm có thể khác khách đến buổi chiều (tuổi, nghề nghiệp, nhu cầu), nên mẫu có thể thiên lệch." }),
          Q({ id: "6.2-04", type: "mc", diff: 2, skill: "stratified-idea", q: "The manager thinks that the opinions of men and women could be different. How should he choose his sample of 50 customers?",
            choices: ["Choose men and women in proportion to their numbers among his customers, selecting people at random from each group", "Ask only men because they shop more", "Ask the first 50 people, whoever they are", "Ask only his friends"], answer: 0,
            h: ["Nếu ý kiến nam và nữ khác nhau, mẫu có nên bỏ qua một nhóm không?", "Mỗi nhóm nên có mặt trong mẫu nhiều hay ít theo điều gì?", "Trong từng nhóm, nên chọn người cố ý hay ngẫu nhiên?"],
            e: "Để mẫu đại diện, lấy cả hai nhóm theo tỉ lệ thực tế và chọn ngẫu nhiên trong từng nhóm." }),
          Q({ id: "6.2-05", type: "num", diff: 2, skill: "proportional-sample", q: "A school has 450 learners: 150 in Year 7, 180 in Year 8 and 120 in Year 9. A sample of 30 learners is chosen in proportion to the number in each year. How many Year 8 learners are in the sample?", answer: 12,
            h: ["Year 8 chiếm bao nhiêu phần của cả trường? Viết phân số.", "Rút gọn 180/450.", "Nhân phân số đó với cỡ mẫu 30."],
            e: "180 ÷ 450 = 2/5. Số học sinh lớp 8 trong mẫu = 2/5 × 30 = 12." }),
          Q({ id: "6.2-06", howto: "Every k-th paper means she takes one paper, then the paper k places further on in the stack, and so on. Find the k that picks exactly 10 of the 250 papers and enter k.", type: "num", diff: 2, skill: "systematic-sample", q: "An examiner has marked 250 papers and wants to re-mark a sample of 10. She chooses every k-th paper from a stack, starting from a random one. What value of k gives exactly 10 papers?", answer: 25,
            h: ["Muốn lấy 10 bài từ 250 bài đều nhau, mỗi «nhóm» có bao nhiêu bài?", "Phép tính nào cho số bài mỗi nhóm?", "250 chia 10 bằng bao nhiêu?"],
            e: "250 ÷ 10 = 25, nên lấy cứ mỗi 25 bài một bài (bắt đầu từ vị trí ngẫu nhiên từ 1 đến 25)." }),
          Q({ id: "6.2-07", type: "mc", diff: 2, skill: "bias-large-sample", q: "A survey asks 1000 people leaving a football stadium: 'What is your favourite sport?' The organiser says the survey is reliable because the sample is so large. What is wrong?",
            choices: ["Football fans are not typical of the whole population, so the sample is biased however large it is", "A sample of 1000 is always too small", "People should not be asked outside", "Nothing is wrong"], answer: 0,
            h: ["Ai thường rời sân vận động? Họ thích môn nào nhiều nhất?", "Mẫu lớn mà chỉ gồm một loại người thì đại diện được cho mọi người không?", "Vậy kích cỡ mẫu hay cách chọn mẫu quan trọng hơn?"],
            e: "Mẫu lớn không chữa được thiên lệch: những người đi xem bóng đá thường thích bóng đá. Sai lầm hay gặp: nghĩ «mẫu càng lớn càng đúng»." }),
          Q({ id: "6.2-08", type: "mc", diff: 3, skill: "sample-over-time", q: "Zalika investigates how many people are in each car on a busy road. She says: 'I will start at 08:00 and observe 200 cars.' Which is the best improvement?",
            choices: ["Observe smaller groups of cars at several different times of day and on different days", "Observe 200 cars all in the evening rush hour", "Observe only cars with a driver alone", "Observe 20 cars only"], answer: 0,
            h: ["08:00 là giờ gì trên đường? Xe lúc đó chở ai?", "Để phản ánh cả ngày, em nên quan sát vào những lúc nào?", "Chọn cách rải mẫu đều theo thời gian."],
            e: "Giờ cao điểm buổi sáng có nhiều người đi làm một mình, nên mẫu thiên lệch. Quan sát ở nhiều thời điểm và nhiều ngày sẽ đại diện hơn." }),
          Q({ id: "6.2-09", type: "mc", diff: 3, skill: "why-results-differ", q: "Arun and Sofia each ask 50 parents: 'Is the amount of homework your child gets too little, about right or too much?' Their results are quite different. What is the most likely reason?",
            choices: ["They chose different samples (different parents, places or times), so the results vary", "Both surveys must contain arithmetic mistakes", "Parents never tell the truth", "The population changed during the survey"], answer: 0,
            h: ["Hai bạn hỏi cùng một câu nhưng có hỏi cùng 50 phụ huynh không?", "Nếu một bạn hỏi ở cổng trường tiểu học còn bạn kia hỏi ở cổng trường cấp ba thì sao?", "Điều gì làm cho hai mẫu khác nhau dẫn tới kết quả khác nhau?"],
            e: "Hai mẫu khác nhau (người, nơi, thời điểm) thường cho kết quả khác nhau. Vì vậy phải chọn mẫu cẩn thận và cân nhắc dùng mẫu lớn hơn." }),
          Q({ id: "6.2-10", type: "num", diff: 3, skill: "proportional-sample", q: "Class 8A has 36 learners: 15 boys and 21 girls. A teacher picks a sample of 12 learners keeping the same boy:girl ratio as the class. How many boys are in the sample?", answer: 5,
            h: ["Nam chiếm bao nhiêu phần của cả lớp? Viết phân số rồi rút gọn.", "15/36 rút gọn được thành bao nhiêu?", "Nhân phân số đó với 12."],
            e: "15 ÷ 36 = 5/12. Số nam trong mẫu = 5/12 × 12 = 5 (và 7 nữ)." })
        ]
      }
    ],
    challenge: {
      title: "Thử thách Việt Nam",
      intro: "Các cư dân đảo chỉ tin khảo sát của em nếu em chọn được mẫu đại diện và phát hiện ra mẫu thiên lệch.",
      questions: [
        V({ id: "ch-01", type: "mc", diff: 3, skill: "representative-sample", q: "Trường có 900 học sinh. Để biết môn thể thao yêu thích của học sinh toàn trường, cách chọn mẫu 50 học sinh nào là đại diện nhất?",
          choices: ["Hỏi 50 bạn trong đội tuyển bóng đá", "Chọn ngẫu nhiên từ danh sách cả trường, số bạn mỗi khối và mỗi giới tính theo đúng tỉ lệ", "Hỏi 50 bạn đến trường sớm nhất", "Hỏi 50 bạn thân của em"], answer: 1,
          h: ["Mẫu tốt phải giống tổng thể ở những đặc điểm nào (khối, giới tính)?", "Đội tuyển bóng đá, bạn đến sớm, bạn thân: nhóm nào là một nhóm đặc biệt?", "Cách nào vừa ngẫu nhiên vừa giữ đúng tỉ lệ?"],
          e: "Chọn ngẫu nhiên có phân theo khối và giới tính cho mẫu giống toàn trường. Ba cách còn lại chỉ lấy một nhóm đặc biệt nên thiên lệch." }),
        V({ id: "ch-02", type: "mc", diff: 3, skill: "biased-sample", q: "Một nhóm học sinh muốn biết có bao nhiêu phần trăm học sinh ủng hộ việc học thêm, nên phát phiếu hỏi ngay tại cổng một trung tâm học thêm. Nhận xét nào đúng?",
          choices: ["Mẫu thiên lệch vì phần lớn người ở đó đã đi học thêm, nên khó đại diện cho toàn trường", "Mẫu tốt vì đã hỏi được rất nhiều bạn", "Mẫu tốt vì ai cũng có quyền trả lời", "Mẫu thiên lệch vì phiếu hỏi quá ngắn"], answer: 0,
          h: ["Ai thường có mặt trước cổng trung tâm học thêm?", "Họ nghĩ gì về việc học thêm so với bạn không đi học thêm?", "Một mẫu chỉ gồm một nhóm có cùng quan điểm gọi là mẫu gì?"],
          e: "Những người ở cổng trung tâm đa phần đã học thêm nên có xu hướng ủng hộ; mẫu thiên lệch và không đại diện cho toàn trường." }),
        V({ id: "ch-03", type: "num", diff: 3, skill: "proportional-sample", q: "Trường có 1200 học sinh: khối 6 có 350, khối 7 có 300, khối 8 có 280, khối 9 có 270. Chọn mẫu 60 học sinh theo tỉ lệ số học sinh từng khối. Mẫu có bao nhiêu học sinh khối 7?", answer: 15,
          h: ["Khối 7 chiếm bao nhiêu phần của cả trường?", "300/1200 rút gọn bằng bao nhiêu?", "Nhân phân số đó với cỡ mẫu 60."],
          e: "300 ÷ 1200 = 1/4; 1/4 × 60 = 15 học sinh khối 7." }),
        V({ id: "ch-04", type: "mc", diff: 3, skill: "leading-question", q: "Để hỏi ý kiến về bữa ăn căng-tin, câu hỏi nào KHÔNG thiên lệch?",
          choices: ["Bạn có đồng ý rằng cơm căng-tin rất ngon không?", "Món ăn căng-tin thế nào: ngon, bình thường hay dở?", "Rõ ràng căng-tin cần thay đầu bếp, đúng không?", "Bạn có thích cơm ngon của căng-tin chúng ta không?"], answer: 1,
          h: ["Câu hỏi thiên lệch thường kèm từ ngữ khen hoặc chê sẵn. Câu nào có từ như vậy?", "Câu nào cho người trả lời đủ lựa chọn từ tích cực đến tiêu cực?", "Chọn câu có lựa chọn trung lập."],
          e: "Câu «ngon, bình thường hay dở» cho đủ lựa chọn, không gợi ý. Ba câu còn lại gợi ý câu trả lời nên thiên lệch." }),
        V({ id: "ch-05", type: "num", diff: 2, skill: "survey-mean", q: "Lớp 7A khảo sát số anh chị em ruột của 10 bạn được chọn ngẫu nhiên: 0, 1, 2, 1, 1, 3, 2, 0, 1, 2. Tính số anh chị em trung bình của một bạn.", answer: 1.3, tol: 0.01,
          h: ["Cộng tất cả 10 giá trị.", "Tổng là 13. Có bao nhiêu bạn?", "Chia tổng cho số bạn."],
          e: "0 + 1 + 2 + 1 + 1 + 3 + 2 + 0 + 1 + 2 = 13; 13 ÷ 10 = 1,3." }),
        V({ id: "ch-06", type: "mc", diff: 2, skill: "data-type-method", q: "Em muốn biết chiều cao của học sinh lớp mình. Dữ liệu thuộc loại nào và nên thu thập bằng cách nào?",
          choices: ["Dữ liệu liên tục; đo trực tiếp rồi ghi vào bảng", "Dữ liệu rời rạc; hỏi miệng cho vui", "Dữ liệu phân loại; đếm xe qua cổng", "Dữ liệu phân loại; làm phiếu hỏi màu sắc"], answer: 0,
          h: ["Chiều cao là số đếm hay số đo?", "Chiều cao có thể là 152,4 cm không?", "Dữ liệu đo được nên thu thập bằng cách nào cho chính xác?"],
          e: "Chiều cao là dữ liệu liên tục (số đo), nên cần đo trực tiếp bằng thước và ghi vào bảng." }),
        V({ id: "ch-07", type: "mc", diff: 3, skill: "sampling-variation", q: "Nhóm A khảo sát 40 bạn ngẫu nhiên và thấy 62% thích môn Toán. Nhóm B khảo sát 40 bạn ngẫu nhiên khác và thấy 48%. Kết luận nào hợp lý nhất?",
          choices: ["Hai mẫu khác nhau nên kết quả khác nhau; nên lấy mẫu lớn hơn hoặc gộp các mẫu để ước lượng tốt hơn", "Nhóm A chắc chắn tính sai", "Nhóm B chắc chắn tính sai", "Không thể khảo sát được ý kiến học sinh"], answer: 0,
          h: ["Hai nhóm có hỏi cùng 40 bạn không?", "Mỗi lần chọn ngẫu nhiên, kết quả có thể y hệt nhau không?", "Làm sao để ước lượng đáng tin hơn?"],
          e: "Kết quả của các mẫu ngẫu nhiên khác nhau thường dao động. Tăng cỡ mẫu hoặc gộp dữ liệu giúp ước lượng ổn định hơn." }),
        V({ id: "ch-08", type: "num", diff: 3, skill: "sample-size", q: "Trường có 840 học sinh. Em muốn chọn mẫu bằng 5% tổng số học sinh. Mẫu có bao nhiêu học sinh?", answer: 42,
          h: ["5% bằng phân số nào?", "5% = 5/100 = 1/20. Lấy 1/20 của 840.", "840 chia 20 bằng bao nhiêu?"],
          e: "5% của 840 = 840 × 0,05 = 42 học sinh." }),
        V({ id: "ch-09", type: "mc", diff: 3, skill: "observation-bias", q: "Bình đếm xe máy đi qua cổng trường từ 7h đến 7h15 để kết luận «đa số xe đi qua cổng là xe máy». Nhược điểm lớn nhất và cách cải tiến hợp lý là gì?",
          choices: ["Đó là giờ cao điểm đưa đón học sinh nên không đại diện; cần đếm vào nhiều khung giờ và nhiều ngày", "Cần đếm đúng 7h đến 7h30 là đủ", "Chỉ cần đếm xe ô tô", "Không có nhược điểm, vì đếm trực tiếp"], answer: 0,
          h: ["7h sáng trước cổng trường có gì đặc biệt?", "Số xe lúc đó có giống buổi trưa hay buổi tối không?", "Làm sao để quan sát phản ánh cả ngày?"],
          e: "Khung 7h là giờ cao điểm nên kết quả thiên lệch. Quan sát nhiều khung giờ, nhiều ngày sẽ đại diện hơn." }),
        V({ id: "ch-10", type: "num", diff: 3, skill: "response-rate", q: "Trường phát 150 phiếu hỏi, thu về 120 phiếu, trong đó 78 phiếu trả lời «đồng ý». Hỏi bao nhiêu phần trăm số phiếu thu về là «đồng ý»?", answer: 65, unitLabel: "%",
          h: ["Em phải so sánh 78 với số phiếu nào: 150 hay 120?", "Viết phân số 78/120.", "Đổi ra phần trăm."],
          e: "Tính trên số phiếu thu về: 78 ÷ 120 = 0,65 = 65%. (Số phiếu không thu về cũng có thể khác ý kiến, nên kết quả này vẫn có nguy cơ thiên lệch.)" })
      ]
    },
    project: null
  });
  // 🎲 number variants for spaced review (js/variants*.js)
  const GEN = {"6.1-09": "freq-mean", "6.2-05": "strat-sample"};
  window.GAME_DATA.units.filter(function (u) { return u.id === 6; }).forEach(function (u) {
    u.sections.forEach(function (s) { s.questions.forEach(function (q) { if (GEN[q.id]) q.gen = GEN[q.id]; }); });
  });
})();
