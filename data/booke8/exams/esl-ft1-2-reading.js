// 📝 ESL Grade 6 — Final Term 1 Exam (2025–2026), Section B: READING (Q12–22). Format: EXAM_GUIDE.md.
// Each notice / message and Danny's article are retold in our own words (same facts, same order, the traps kept).
// The paper's A/B/C(/D) options are shown in a small table above the choice box, which only lists the letters.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const EN = function (s) { return { type: "text", text: T(s, s) }; };          // English text of the test (same in both modes)
  const ANS = "Đáp án / Answer";
  const ABC = ["A", "B", "C"], ABCD = ["A", "B", "C", "D"];
  // the options printed on the paper, as a two-column table (letter · option)
  const OPTS = function (list) {
    return { type: "table", caption: T("Các phương án trên đề.", "The options on the paper."), head: [T("Chữ", "Letter"), T("Phương án", "Option")],
      rowHead: true, rows: list.map(function (o, i) { return ["ABCD"[i], o]; }) };
  };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "esl-ft1"; });
  if (!ex) { ex = { id: "esl-ft1", book: "e8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Tiếng Anh (ESL) lớp 6 — Thi cuối Học kì 1 (2025–2026)", "ESL Grade 6 — Final Term 1 Exam (2025–2026)");
  ex.note = T("60 câu, 60 phút. Phần Nghe không có file âm thanh: em đọc lời thoại (kể lại) rồi trả lời. Đáp án đã sửa: câu 44 = D, câu 45 = B (key gốc ghi ngược); câu 34 nhận cả 'gain' và 'win'.",
    "60 questions, 60 minutes. There is no audio for Listening: read the (retold) script, then answer. Key corrected: Q44 = D, Q45 = B (the original key swapped them); Q34 accepts both 'gain' and 'win'.");

  const RETOLD = TXT("Văn bản trên đề, kể lại bằng tiếng Anh (cùng thông tin, cùng các chi tiết dễ gây nhầm).", "The text on the paper, retold in English (same facts, same tricky details).");
  const NOTICE_ASK = function (n, vi, en) {
    return T("Câu " + n + ": " + vi + " Chọn phương án diễn đạt lại (paraphrase) đúng nội dung: A, B hoặc C.", "Q" + n + ": " + en + " Choose the option that paraphrases it correctly: A, B or C.");
  };

  ex.parts.push({ id: "read", order: 2, title: T("Phần B — Đọc (câu 12–22)", "Section B — Reading (Q12–22)"), questions: [
    // ---------------- Q12–16: short texts ----------------
    { id: "Q12", topic: T("Câu 12 — Email về lớp tiếng Nhật", "Q12 — An email about Japanese classes"),
      stim: [RETOLD, EN("From: Mr Daniels — Subject: Japanese classes"),
        EN("I'm sorry, but the date when these classes were going to start has had to change. They will now begin on 5th June rather than 30th May.")],
      items: [{ id: "a", marks: 1, stim: [OPTS(["Japanese classes run between 30th May and 5th June.", "The first Japanese class will be held on 5th June.",
          "The Japanese classes will begin earlier than expected."])],
        ask: NOTICE_ASK(12, "Email nói gì?", "What does the email say?"),
        think: [T("Email có mấy ngày tháng? Ngày nào là ngày cũ, ngày nào là ngày mới?", "How many dates are in the email? Which is the old date and which is the new one?"),
          T("'Rather than' nối hai thứ: thứ được chọn và thứ bị bỏ. Ngày nào bị bỏ?", "'Rather than' joins two things: the one chosen and the one dropped. Which date is dropped?"),
          T("Ngày mới sớm hơn hay muộn hơn ngày cũ? Phương án nào nói ngược lại?", "Is the new date earlier or later than the old one? Which option says the opposite?")],
        links: [L(2, "2.4", 1), X(2, "2.4"), L(2, "2.5", 5)],
        fields: [mc(ANS, ABC, 1)],
        answer: A("B — buổi học tiếng Nhật đầu tiên sẽ diễn ra ngày 5/6.", "B — The first Japanese class will be held on 5th June.",
          "Bài 2.4, ý 2: thông tin hiển ngôn được nói thẳng; Mở rộng 2.4: đáp án đúng diễn đạt lại. 'They will now begin on 5th June' = 'the first class will be held on 5th June' → B. A sai: 30/5 là ngày cũ đã bị bỏ, lớp không 'chạy từ 30/5 đến 5/6'. C ngược nghĩa: lớp bắt đầu MUỘN hơn dự kiến.",
          "Lesson 2.4, idea 2: explicit information is stated directly; Going further 2.4: the right option paraphrases. 'They will now begin on 5th June' = 'the first class will be held on 5th June' → B. A is wrong: 30th May is the old, dropped date — the classes don't 'run between' the two dates. C says the opposite: they start LATER than planned.") }] },

    { id: "Q13", topic: T("Câu 13 — Biển báo trong cửa hàng quần áo", "Q13 — A sign in a clothes shop"),
      stim: [RETOLD, EN("This week, the clothes in this part of the shop are on offer at half their usual price.")],
      items: [{ id: "a", marks: 1, stim: [OPTS(["There's a 50% reduction in cost of items in this part of the store.", "Some of the clothes in this part of the shop are damaged.",
          "You can buy two items for the price of one in this section."])],
        ask: NOTICE_ASK(13, "Biển báo nói gì?", "What does the sign say?"),
        think: [T("Trong cửa hàng, 'on offer' thường nói về điều gì — chất lượng hàng hay giá cả?", "In a shop, what is 'on offer' usually about — the quality of the goods or the price?"),
          T("'Half' là bao nhiêu phần trăm?", "What percentage is 'half'?"),
          T("'Mua 2 trả tiền 1' có giống 'mỗi món giảm một nửa' không? Nếu em chỉ mua MỘT món thì sao?", "Is 'two for the price of one' the same as 'each item at half price'? What if you buy only ONE item?")],
        links: [X(3, "3.1"), X(2, "2.4")],
        fields: [mc(ANS, ABC, 0)],
        answer: A("A — mọi món ở khu này được giảm 50%.", "A — There's a 50% reduction in cost of items in this part of the store.",
          "Mở rộng 3.1: 'on offer' (trong cửa hàng) = đang bán giảm giá; Mở rộng 2.4: diễn đạt lại — 'half the usual price' = '50% reduction' → A. B: biển không nói quần áo bị hỏng. C: 'mua 2 trả 1' chỉ có lợi khi mua hai món, còn biển nói MỖI món giảm nửa giá.",
          "Going further 3.1: 'on offer' (in a shop) = being sold at a lower price; Going further 2.4: paraphrase — 'half the usual price' = '50% reduction' → A. B: the sign says nothing about damage. C: 'two for one' only helps if you buy two items, but the sign halves the price of EACH item.") }] },

    { id: "Q14", topic: T("Câu 14 — Tin nhắn của Aruna gửi Nandita", "Q14 — Aruna's message to Nandita"),
      stim: [RETOLD, EN("Nandita — The place where I'm staying on holiday is in the middle of nowhere! I was in two minds about whether to come here at all, but it's wonderfully peaceful. — Aruna")],
      items: [{ id: "a", marks: 1, stim: [OPTS(["Aruna is glad she went on holiday with another person as there's little to do.",
          "Aruna says she almost came home because her holiday destination was difficult to find.",
          "Aruna is pleased about her choice of holiday location despite having doubts about it."])],
        ask: NOTICE_ASK(14, "Aruna nói gì?", "What does Aruna say?"),
        think: [T("Tin nhắn có hai thành ngữ. Mỗi thành ngữ nghĩa là gì? Đừng dịch từng chữ.", "The message has two idioms. What does each one mean? Don't translate word by word."),
          T("Chữ 'but' nối cảm xúc TRƯỚC khi đi với cảm xúc BÂY GIỜ. Cảm xúc nào đến sau cùng?", "'But' links how she felt BEFORE she came with how she feels NOW. Which feeling comes last?"),
          T("Tin nhắn có nhắc đến người đi cùng, hay chuyện suýt bỏ về nhà không?", "Does the message mention someone with her, or nearly going home?")],
        links: [X(3, "3.1"), X(1, "1.5"), L(2, "2.4", 1)],
        fields: [mc(ANS, ABC, 2)],
        answer: A("C — Aruna hài lòng với nơi mình chọn, dù trước đó còn phân vân.", "C — Aruna is pleased about her choice of holiday location despite having doubts about it.",
          "Mở rộng 3.1: 'in two minds' = phân vân, chưa quyết; 'in the middle of nowhere' = ở nơi hẻo lánh. Mở rộng 1.5: 'mặc dù… nhưng…' trong tiếng Anh chỉ dùng MỘT từ nối — ở đây 'despite' (+ danh từ / V-ing). 'I was in two minds… but it's wonderfully peaceful' = hài lòng 'despite having doubts' → C. A: không nhắc người đi cùng. B: 'hẻo lánh' không phải 'khó tìm', và cô không nói suýt về.",
          "Going further 3.1: 'in two minds' = unable to decide; 'in the middle of nowhere' = in a lonely place. Going further 1.5: English uses ONE linking word for a contrast — here 'despite' (+ noun / -ing). 'I was in two minds… but it's wonderfully peaceful' = pleased 'despite having doubts' → C. A: nobody else is mentioned. B: 'far from everything' is not 'hard to find', and she never says she nearly went home.") }] },

    { id: "Q15", topic: T("Câu 15 — Lời nhắn của Zeki để lại cho Demir", "Q15 — Zeki's note to Demir"),
      stim: [RETOLD, EN("Demir — I had toast for breakfast, and now there's only one slice of bread left. That's not enough for your sandwiches — sorry! I'll get some more on my way home from college. — Zeki")],
      items: [{ id: "a", marks: 1, stim: [OPTS(["Zeki has made Demir some sandwiches but didn't have enough bread for his toast.",
          "Zeki has used almost all of their bread but will buy some more later.",
          "Zeki has forgotten to buy more bread so there's only enough left for toast."])],
        ask: NOTICE_ASK(15, "Lời nhắn nói gì?", "What does the note say?"),
        think: [T("Ai đã ăn bánh mì nướng? Ai cần bánh mì để làm sandwich?", "Who had the toast? Who needs bread for sandwiches?"),
          T("Còn lại bao nhiêu lát bánh? Vậy phần lớn số bánh đã đi đâu?", "How many slices are left? So where did most of the bread go?"),
          T("Zeki hứa làm gì? Lời nhắn có nói Zeki 'quên' điều gì không?", "What does Zeki promise to do? Does the note say Zeki 'forgot' anything?")],
        links: [L(2, "2.4", 1), X(2, "2.4")],
        fields: [mc(ANS, ABC, 1)],
        answer: A("B — Zeki đã dùng gần hết bánh mì nhưng lát nữa sẽ mua thêm.", "B — Zeki has used almost all of their bread but will buy some more later.",
          "Bài 2.4, ý 2: thông tin hiển ngôn; Mở rộng 2.4: diễn đạt lại. 'Only one slice of bread left' = đã dùng gần hết; 'I'll get some more on my way home' = 'will buy some more later' → B. A đảo vai: Zeki không làm sandwich cho Demir. C: không có chữ nào nói Zeki quên; một lát không đủ cho sandwich, chứ không phải 'chỉ đủ để nướng'.",
          "Lesson 2.4, idea 2: explicit information; Going further 2.4: paraphrase. 'Only one slice of bread left' = almost all used; 'I'll get some more on my way home' = 'will buy some more later' → B. A swaps the roles: Zeki didn't make Demir sandwiches. C: nothing says Zeki forgot; one slice is too little for sandwiches — it is not 'only enough for toast'.") }] },

    { id: "Q16", topic: T("Câu 16 — Thông báo của Câu lạc bộ Kịch", "Q16 — A Drama Club notice"),
      stim: [RETOLD, EN("NOTICEBOARD — Drama Club: Today's session will take place in the hall rather than in the dance studio, which is being decorated. It will be at the usual time of 4 p.m.")],
      items: [{ id: "a", marks: 1, stim: [OPTS(["Today's Drama Club session has been cancelled as there are no rooms available.",
          "The time that the Drama Club starts has been changed for today's session.",
          "Someone is painting the Drama Club's usual room, so today's session is somewhere else."])],
        ask: NOTICE_ASK(16, "Thông báo nói gì?", "What does the notice say?"),
        think: [T("Buổi sinh hoạt hôm nay có bị hủy không? Tìm chữ cho thấy nó vẫn diễn ra.", "Has today's session been cancelled? Find the words that show it still happens."),
          T("Thông báo thay đổi điều gì: giờ hay địa điểm? Câu cuối nói gì về giờ?", "What does the notice change: the time or the place? What does the last sentence say about the time?"),
          T("Một căn phòng 'is being decorated' thì người ta đang làm gì trong đó?", "If a room 'is being decorated', what are people doing in it?")],
        links: [L(2, "2.4", 1), X(2, "2.4")],
        fields: [mc(ANS, ABC, 2)],
        answer: A("C — phòng quen thuộc của câu lạc bộ đang được sơn sửa, nên hôm nay sinh hoạt ở chỗ khác.", "C — Someone is painting the Drama Club's usual room, so today's session is somewhere else.",
          "Mở rộng 2.4: diễn đạt lại. 'The dance studio, which is being decorated' = có người đang sơn sửa phòng quen thuộc; 'in the hall rather than in the dance studio' = ở chỗ khác → C. A sai: buổi học không bị hủy và vẫn có phòng (hội trường). B sai: 'at the usual time of 4 p.m.' — giờ không đổi.",
          "Going further 2.4: paraphrase. 'The dance studio, which is being decorated' = someone is painting the usual room; 'in the hall rather than in the dance studio' = somewhere else → C. A is wrong: the session is not cancelled and a room (the hall) is free. B is wrong: 'at the usual time of 4 p.m.' — the time is the same.") }] },

    // ---------------- Q17–22: Danny's article ----------------
    { id: "Q17-22", topic: T("Câu 17–22 — Bài viết của Danny về khu phố (neighbourhood) của cậu", "Q17–22 — Danny's article about his neighbourhood"),
      stim: [RETOLD, EN("My neighbourhood — by Danny Hallett, aged 15"),
        EN("I really love my area! There's a shopping centre with one or two shops that I go to, and there are quite a few parks and gardens too. But what makes it such a special place to live is the way people get on with each other and help each other out. Lots of people here come from other parts of the country and from around the world, and that always gives a place a nice feel."),
        EN("My family's flat isn't in a big block like many flats are: it's one half of an old house that has been divided into two. The best thing about it is the amazing view we have of the river. There's a busy, crowded main road nearby, but it's far enough away that we can hardly hear the traffic. Our street is short and doesn't lead through to other parts of the city, so very few cars use it."),
        EN("I've just joined a charity group that raises money to improve the local park. Last year they raised enough for a brilliant cycle track! Most parks have an area with metal or wooden things that children can climb on. Ours are really old, so we're trying to raise enough money to replace them. The park looks especially good in spring and summer when the trees and flowers are out, and there's almost no litter thanks to all the rubbish bins."),
        EN("What would make the area an even better place to live, though, is if it were easier to get to, so that more people from other parts of the city came here. There's no train station, and not many buses pass through. I'm not sure why, because I'm sure people would come from all over to visit our new cinema. There are lots of popular places to eat here too, and the sports centre is one of the best in the city. I wouldn't want to live anywhere else!")],
      items: [
        { id: "q17", marks: 1, stim: [OPTS(["the wide variety of people", "the shopping centre", "the community spirit", "the number of green spaces"])],
          ask: T("Câu 17: Danny thích điều gì NHẤT ở khu phố của mình? Chọn A, B, C hoặc D.", "Q17: What does Danny like MOST about his neighbourhood? Choose A, B, C or D."),
          think: [T("Đoạn 1 nhắc đến cả bốn điều trong các phương án. Câu nào cho biết điều gì làm nơi này 'đặc biệt' nhất?", "Paragraph 1 mentions all four options. Which sentence tells you what makes the place most 'special'?"),
            T("Phân biệt ý chính với ý phụ: những thứ Danny chỉ liệt kê có phải là điều cậu thích nhất không?", "Tell main points from subsidiary ones: are the things Danny just lists what he likes most?"),
            T("Mọi người hòa thuận và giúp đỡ nhau — gộp lại bằng một cụm danh từ thì là gì?", "People getting on and helping each other — what noun phrase sums that up?")],
          links: [L(2, "2.5", 8), L(1, "1.5", 1), X(2, "2.4")],
          fields: [mc(ANS, ABCD, 2)],
          answer: A("C — tinh thần cộng đồng (the community spirit).", "C — the community spirit.",
            "Bài 2.5, ý 9: phân biệt ý chính và ý phụ. Danny nói điều 'makes it such a special place' là cách mọi người hòa thuận và giúp đỡ nhau = tinh thần cộng đồng → C. Cửa hàng, công viên, người từ khắp nơi đều được nhắc, nhưng chỉ là ý phụ.",
            "Lesson 2.5, idea 9: main points versus subsidiary points. Danny says what 'makes it such a special place' is the way people get on and help each other = community spirit → C. The shops, the parks and the mix of people are mentioned, but only as smaller points.") },
        { id: "q18", marks: 1, stim: [OPTS(["is quite noisy.", "is in a car-free area.", "is in a large block.", "is overlooking water."])],
          ask: T("Câu 18: Danny nói căn hộ của gia đình cậu… Đọc quét (scan) đoạn 2, rồi chọn A, B, C hoặc D.", "Q18: Danny says that his family's flat… Scan paragraph 2, then choose A, B, C or D."),
          think: [T("Mỗi phương án ứng với một chi tiết trong đoạn 2. Tìm từng chi tiết đó.", "Each option matches a detail in paragraph 2. Find each one."),
            T("'Hardly hear the traffic' nghĩa là ồn hay yên tĩnh? 'Very few cars' có giống 'không có chiếc xe nào' không?", "Does 'hardly hear the traffic' mean noisy or quiet? Is 'very few cars' the same as 'no cars at all'?"),
            T("Theo Danny, điều tuyệt nhất về căn hộ là gì? Phương án nào nói lại điều đó bằng từ khác?", "What is the best thing about the flat, for Danny? Which option says it in other words?")],
          links: [L(2, "2.5", 5), X(2, "2.4")],
          fields: [mc(ANS, ABCD, 3)],
          answer: A("D — căn hộ nhìn ra mặt nước (con sông).", "D — is overlooking water.",
            "Bài 2.5, ý 6: đọc quét để tìm chi tiết; Mở rộng 2.4: diễn đạt lại. 'The amazing view we have of the river' = 'overlooking water' → D. A sai: 'we can hardly hear the traffic'. B là bẫy: 'very few cars' ≠ không có xe. C sai: 'isn't in a big block'.",
            "Lesson 2.5, idea 6: scan for the detail; Going further 2.4: paraphrase. 'The amazing view we have of the river' = 'overlooking water' → D. A is wrong: 'we can hardly hear the traffic'. B is the trap: 'very few cars' is not 'no cars'. C is wrong: it 'isn't in a big block'.") },
        { id: "q19", marks: 1, stim: [OPTS(["new play equipment.", "new trees and plants.", "a new cycle track.", "new litter bins."])],
          ask: T("Câu 19: Hiện nay Danny đang tham gia quyên tiền cho… Chọn A, B, C hoặc D.", "Q19: At the moment Danny is helping to raise money for… Choose A, B, C or D."),
          think: [T("Nhóm từ thiện đã làm được gì NĂM NGOÁI, và BÂY GIỜ đang cố quyên tiền cho gì?", "What did the charity group pay for LAST YEAR, and what are they trying to raise money for NOW?"),
            T("'Metal or wooden things that children can climb on' — người ta gọi chung những thứ đó là gì?", "'Metal or wooden things that children can climb on' — what is the general name for them?"),
            T("Cây hoa và thùng rác được nhắc vì cần mua mới, hay vì đã có sẵn và đẹp?", "Are the trees, flowers and bins mentioned because they are needed, or because they are already there?")],
          links: [L(2, "2.5", 5), X(2, "2.4"), L(2, "2.4", 1)],
          fields: [mc(ANS, ABCD, 0)],
          answer: A("A — thiết bị vui chơi mới (play equipment).", "A — new play equipment.",
            "Mở rộng 2.4: phương án nhiễu thường lệch thời gian hoặc lặp từ trong bài. Đường đua xe đạp là việc của NĂM NGOÁI. Bây giờ nhóm muốn thay 'metal or wooden things that children can climb on' đã rất cũ = thiết bị vui chơi mới → A. Cây hoa đã đẹp sẵn; thùng rác đã nhiều.",
            "Going further 2.4: distractors often have the wrong time or repeat a word from the text. The cycle track was LAST YEAR. Now the group wants to replace the very old 'metal or wooden things that children can climb on' = new play equipment → A. The trees and flowers are already lovely; there are already plenty of bins.") },
        { id: "q20", marks: 1, stim: [OPTS(["a new sports centre.", "better transport links.", "more cafés and restaurants.", "a new cinema."])],
          ask: T("Câu 20: Một điều Danny muốn khu phố cải thiện là… Chọn A, B, C hoặc D.", "Q20: One improvement Danny would like to see in his area is… Choose A, B, C or D."),
          think: [T("Tìm câu nói điều gì 'would make the area an even better place'. Danny muốn thay đổi gì?", "Find the sentence about what 'would make the area an even better place'. What does Danny want to change?"),
            T("'No train station' và 'not many buses' nói về vấn đề gì?", "What problem do 'no train station' and 'not many buses' describe?"),
            T("Rạp chiếu phim, quán ăn, trung tâm thể thao — khu phố đã có hay chưa có?", "The cinema, places to eat, the sports centre — does the area already have them?")],
          links: [L(2, "2.4", 1), L(2, "2.5", 5), X(2, "2.4")],
          fields: [mc(ANS, ABCD, 1)],
          answer: A("B — giao thông kết nối tốt hơn (better transport links).", "B — better transport links.",
            "Bài 2.4, ý 2: suy ra ý từ chi tiết. 'If it were easier to get to… no train station, not many buses' = cần giao thông kết nối tốt hơn → B. Rạp phim là 'our new cinema' (đã có), quán ăn đã nhiều, trung tâm thể thao đã thuộc loại tốt nhất thành phố.",
            "Lesson 2.4, idea 2: work out the idea from the details. 'If it were easier to get to… no train station, not many buses' = better transport links → B. The cinema is 'our new cinema' (already there), there are lots of places to eat, and the sports centre is already one of the best.") },
        { id: "q21", marks: 1, stim: [OPTS(["I can't believe how many people come to my area to use all of the facilities here.",
            "I really wish we didn't live so close to a busy road, our apartment's great apart from that.",
            "There are so many shops I like in the local area, it's hard to choose one to go in first.",
            "The local park looks better at certain times of year, but I'm glad it's so clean all the time."])],
          ask: T("Câu 21: Danny sẽ viết câu nào trong nhật kí? Em phải suy luận (infer) từ bài. Chọn A, B, C hoặc D.", "Q21: What would Danny write in his diary? You have to infer it from the article. Choose A, B, C or D."),
          think: [T("Mỗi câu nhật kí nói về một phần của bài. Đối chiếu từng câu với đoạn tương ứng.", "Each diary sentence is about one part of the article. Check each against its paragraph."),
            T("Danny nói gì về số người từ nơi khác đến? Về con đường lớn? Về số cửa hàng cậu hay vào?", "What does Danny say about visitors from elsewhere? About the main road? About how many shops he goes to?"),
            T("Câu đúng phải khớp với bài ở MỌI chi tiết — chỉ một chi tiết sai là loại.", "The right sentence must match the article in EVERY detail — one wrong detail rules it out.")],
          links: [L(2, "2.4", 1), X(2, "2.4")],
          fields: [mc(ANS, ABCD, 3)],
          answer: A("D — công viên đẹp hơn vào một số mùa, nhưng lúc nào cũng sạch.", "D — The local park looks better at certain times of year, but I'm glad it's so clean all the time.",
            "Bài 2.4, ý 2: suy ra ý từ thông tin trong bài. Công viên 'looks especially good in spring and summer' = đẹp hơn vào một số thời điểm; 'almost no litter thanks to all the rubbish bins' = luôn sạch → D. A ngược: Danny muốn CÓ thêm người đến. B: con đường đủ xa để gần như không nghe thấy. C: Danny chỉ hay vào 'one or two shops'.",
            "Lesson 2.4, idea 2: infer from the information in the text. The park 'looks especially good in spring and summer' = better at certain times; 'almost no litter thanks to all the rubbish bins' = clean all the time → D. A is the opposite: Danny wants MORE visitors. B: the road is far enough away that they hardly hear it. C: he only goes to 'one or two shops'.") },
        { id: "q22", marks: 1, stim: [OPTS(["Explaining the good and bad points of living in a certain part of a city.",
            "Suggesting what other people could do to improve their own communities.",
            "Encouraging other people to move to the area where he lives.",
            "Describing his experiences of moving to an interesting new area."])],
          ask: T("Câu 22: Danny đang làm gì trong bài viết này? Đọc lướt (skim) cả bài để tìm mục đích viết (purpose). Chọn A, B, C hoặc D.",
            "Q22: What is Danny doing in this text? Skim the whole article for its purpose. Choose A, B, C or D."),
          think: [T("Đọc lướt: Danny chủ yếu khen khu phố — nhưng có đoạn nào cậu nói điều CHƯA tốt không?", "Skim: Danny mostly praises the area — but is there a paragraph where he says something is NOT so good?"),
            T("Danny có khuyên người khác cải thiện cộng đồng CỦA HỌ, hay mời họ chuyển đến ở không?", "Does Danny advise others to improve THEIR communities, or invite them to move in?"),
            T("Danny mới chuyển đến, hay đã sống ở đó? Có chi tiết nào về việc chuyển nhà không?", "Has Danny just moved there, or does he already live there? Is there any detail about moving house?")],
          links: [L(1, "1.5", 1), L(6, "6.2", 5), L(1, "1.3", 6)],
          fields: [mc(ANS, ABCD, 0)],
          answer: A("A — giải thích điểm tốt và điểm chưa tốt của việc sống ở một khu của thành phố.", "A — Explaining the good and bad points of living in a certain part of a city.",
            "Bài 1.5, ý 2: đọc lướt để nắm ý chính (gist) và quan điểm; Bài 6.2, ý 6: hỏi bài viết cho ai, để làm gì. Bài khen nhiều điểm (con người, view sông, công viên, rạp phim) và nêu một điểm chưa tốt (khó đi đến: không có ga tàu, ít xe buýt) → A. B: không khuyên người khác. C: Danny chỉ muốn khách đến CHƠI, không kêu gọi chuyển đến. D: không có chuyện chuyển nhà.",
            "Lesson 1.5, idea 2: skim for the gist and the viewpoint; Lesson 6.2, idea 6: ask who an article is for and why. The article praises many things (the people, the river view, the park, the cinema) and gives one weak point (hard to get to: no station, few buses) → A. B: he gives no advice to others. C: he wants people to VISIT, not to move in. D: nothing is said about moving house.") }
      ] }
  ] });
})();
