// 📝 ESL Grade 6 — Final Term 1 Exam (2025–2026), part 4: error correction (Q46–50) and Writing (Q51–60).
// Format: EXAM_GUIDE.md. Each question is retold in our own words with thinking hints (never the answer) and
// links to the lesson idea (idea = 0-based index in section.learn) or its "Mở rộng / Going further" box.
// Typed sentences (Q54–60): the checker ignores case and spaces but NOT punctuation, so `say()` adds the forms
// without the final full stop and with a curly apostrophe (phones type ’), plus the other correct wordings.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const ABCD = ["A", "B", "C", "D"];
  const KEY = T("Đáp án", "Answer");
  const SENT = T("Câu của em", "Your sentence");
  // every correct wording ± final full stop, with ' or ’
  const say = function (answer, others) {
    const out = [];
    [answer].concat(others || []).forEach(function (s) {
      [s, s.replace(/'/g, "’")].forEach(function (x) {
        [x, x.replace(/\.$/, "")].forEach(function (y) { if (y !== answer && out.indexOf(y) < 0) out.push(y); });
      });
    });
    return { type: "text", label: SENT, answer: answer, accept: out };
  };
  // the four printed options of a sentence-choice question, as a table
  const OPTS = function (rows) {
    return { type: "table", caption: T("Bốn câu trên đề", "The four sentences on the paper"), head: [T("Phương án", "Option"), T("Câu", "Sentence")],
      rows: rows.map(function (r, i) { return [ABCD[i], r]; }), rowHead: true };
  };
  const ERR = T("Phần gạch chân nào cần sửa?", "Which underlined part needs correcting?");

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "esl-ft1"; });
  if (!ex) { ex = { id: "esl-ft1", book: "e8", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("Tiếng Anh (ESL) lớp 6 — Thi cuối Học kì 1 (2025–2026)", "ESL Grade 6 — Final Term 1 Exam (2025–2026)");
  ex.note = T("60 câu, 60 phút. Phần Nghe không có file âm thanh: em đọc lời thoại (kể lại) rồi trả lời. Đáp án đã sửa: câu 44 = D, câu 45 = B (key gốc ghi ngược); câu 34 nhận cả 'gain' và 'win'.", "60 questions, 60 minutes. There is no audio for Listening: read the (retold) script, then answer. Key corrected: Q44 = D, Q45 = B (the original key swapped them); Q34 accepts both 'gain' and 'win'.");

  ex.parts.push({ id: "write", order: 4, title: T("Sửa lỗi sai và Viết (câu 46–60)", "Error correction and Writing (Q46–60)"), questions: [
    // ---------------- Q46–50: find the underlined mistake ----------------
    { id: "Q46", topic: T("Sửa lỗi: danh từ chỉ lượng (quantity noun)", "Error correction: quantity nouns"),
      stim: [TXT("Câu trên đề: 'My mum always gets a big jar of bananas when she goes to the supermarket.' Bốn phần gạch chân: A jar · B always · C the · D goes.",
        "The sentence: 'My mum always gets a big jar of bananas when she goes to the supermarket.' Underlined: A jar · B always · C the · D goes.")],
      items: [{ id: "a", marks: 1, ask: ERR,
        fields: [mc(KEY, ABCD, 0)],
        think: [T("Kiểm tra từng phần: 'always' có đứng đúng chỗ trước động từ thường không? 'goes' có hợp với chủ ngữ 'she' không?", "Check each part: is 'always' in the right place before the main verb? Does 'goes' agree with 'she'?"),
          T("Chuối được bán thế nào: từng quả rời đựng trong một vật có nắp, hay nhiều quả dính chung một cuống?", "How are bananas sold: loose inside a container with a lid, or many fruits joined on one stem?")],
        links: [X(7, "7.1")],
        answer: A("A — 'jar' sai, sửa thành 'bunch': My mum always gets a big bunch of bananas when she goes to the supermarket.",
          "A — 'jar' is wrong; correct it to 'bunch': My mum always gets a big bunch of bananas when she goes to the supermarket.",
          "Mở rộng 7.1: danh từ chỉ lượng phải hợp với đồ vật — a bunch of bananas / grapes (nải, chùm), a jar of honey / jam (lọ). Chuối mọc thành nải nên không nói 'a jar of bananas'. Các phần khác đúng: 'always' đứng trước động từ thường, 'the supermarket' đúng mạo từ, 'she goes' đúng ngôi ba số ít.",
          "Going further 7.1: a quantity noun must suit the thing — a bunch of bananas / grapes, a jar of honey / jam. Bananas grow in bunches, so 'a jar of bananas' is wrong. The other parts are right: 'always' comes before the main verb, 'the supermarket' has the right article, 'she goes' agrees with the subject.") }] },

    { id: "Q47", topic: T("Sửa lỗi: hòa hợp chủ ngữ – động từ (subject–verb agreement)", "Error correction: subject–verb agreement"),
      stim: [TXT("Câu trên đề: 'The only days on which the design museums are open is Tuesday and Saturday.' Bốn phương án: A which · B is · C are · D on.",
        "The sentence: 'The only days on which the design museums are open is Tuesday and Saturday.' Options: A which · B is · C are · D on.")],
      items: [{ id: "a", marks: 1, ask: ERR,
        fields: [mc(KEY, ABCD, 1)],
        think: [T("Động từ chính của câu có chủ ngữ là gì? Thử gạch bỏ mệnh đề 'on which… open' ở giữa rồi đọc lại.", "What is the subject of the main verb? Cross out the clause 'on which… open' in the middle and read again."),
          T("Danh từ chính 'days' là số ít hay số nhiều? Động từ chính đã hợp với nó chưa? Còn 'are' bên trong mệnh đề thì hợp với chủ ngữ nào?", "Is the main noun 'days' singular or plural? Does the main verb agree with it? And which subject does the 'are' inside the clause go with?")],
        links: [X(7, "7.6"), X(9, "9.3")],
        answer: A("B — 'is' sai, sửa thành 'are': The only days on which the design museums are open are Tuesday and Saturday.",
          "B — 'is' is wrong; correct it to 'are': The only days on which the design museums are open are Tuesday and Saturday.",
          "Mở rộng 7.6: động từ chia theo danh từ chính của chủ ngữ, kể cả khi ở giữa có cả một mệnh đề. Bỏ mệnh đề 'on which the design museums are open' (giới từ + which, Mở rộng 9.3) thì còn 'The only days … is' → days số nhiều nên phải là 'are'. 'are' trong mệnh đề (C) đúng vì chủ ngữ của nó là 'museums'.",
          "Going further 7.6: the verb agrees with the main noun of the subject, even with a whole clause in between. Remove the clause 'on which the design museums are open' (preposition + which, Going further 9.3) and you get 'The only days … is' → days is plural, so it must be 'are'. The 'are' inside the clause (C) is right because its subject is 'museums'.") }] },

    { id: "Q48", topic: T("Sửa lỗi: đại từ phản thân (reflexive pronoun)", "Error correction: reflexive pronouns"),
      stim: [TXT("Câu trên đề: 'I was hungry, so I went to the kitchen and helped myselves to a sandwich.' Bốn phần gạch chân: A hungry · B went · C myselves · D to.",
        "The sentence: 'I was hungry, so I went to the kitchen and helped myselves to a sandwich.' Underlined: A hungry · B went · C myselves · D to.")],
      items: [{ id: "a", marks: 1, ask: ERR,
        fields: [mc(KEY, ABCD, 2)],
        think: [T("Ai tự lấy bánh: một người hay nhiều người?", "Who took the sandwich: one person or more?"),
          T("Đuôi -self và -selves khác nhau thế nào? Cụm 'help … to something' (tự lấy) có cần 'to' không?", "How do the endings -self and -selves differ? Does 'help … to something' (take freely) need 'to'?")],
        links: [X(7, "7.2")],
        answer: A("C — 'myselves' không có, sửa thành 'myself': I was hungry, so I went to the kitchen and helped myself to a sandwich.",
          "C — 'myselves' does not exist; correct it to 'myself': I was hungry, so I went to the kitchen and helped myself to a sandwich.",
          "Mở rộng 7.2: đại từ phản thân số ít đuôi -self, số nhiều đuôi -selves; không có 'myselves'. Chủ ngữ 'I' là một người → myself. 'help yourself / myself to something' = tự lấy, nên 'to' (D) đúng.",
          "Going further 7.2: singular reflexive pronouns end in -self, plural ones in -selves; 'myselves' does not exist. The subject 'I' is one person → myself. 'help yourself / myself to something' = take it freely, so 'to' (D) is right.") }] },

    { id: "Q49", topic: T("Sửa lỗi: giới từ + V-ing (gerund)", "Error correction: preposition + gerund"),
      stim: [TXT("Câu trên đề: 'You can't do well in the exam without take time to revise all the lessons carefully.' Bốn phần gạch chân: A can't · B take · C to revise · D carefully.",
        "The sentence: 'You can't do well in the exam without take time to revise all the lessons carefully.' Underlined: A can't · B take · C to revise · D carefully.")],
      items: [{ id: "a", marks: 1, ask: ERR,
        fields: [mc(KEY, ABCD, 1)],
        think: [T("'without' thuộc từ loại nào? Sau loại từ đó, động từ phải ở dạng gì?", "What part of speech is 'without'? What form must a verb take after it?"),
          T("Mẫu 'take time to do something' (dành thời gian làm gì): phần 'to revise' có đúng mẫu đó không?", "The pattern is 'take time to do something': does 'to revise' fit it?")],
        links: [X(8, "8.4"), L(8, "8.4", 7)],
        answer: A("B — 'take' sai, sửa thành 'taking': You can't do well in the exam without taking time to revise all the lessons carefully.",
          "B — 'take' is wrong; correct it to 'taking': You can't do well in the exam without taking time to revise all the lessons carefully.",
          "Mở rộng 8.4: sau giới từ (without, instead of, before…) động từ ở dạng V-ing. Bài 8.4, ý 8: cụm giới từ là giới từ + danh từ — V-ing chính là dạng 'danh từ' của động từ. Vì vậy without take → without taking; 'take time to revise' đúng mẫu nên C không sai.",
          "Going further 8.4: after a preposition (without, instead of, before…) a verb takes the -ing form. Lesson 8.4, idea 8: a prepositional phrase is a preposition + a noun — the -ing form is the 'noun' form of a verb. So without take → without taking; 'take time to revise' is the right pattern, so C is fine.") }] },

    { id: "Q50", topic: T("Sửa lỗi: danh động từ (gerund) làm chủ ngữ", "Error correction: a gerund as the subject"),
      stim: [TXT("Câu trên đề: 'You don't need a lot of skills – just know a few words makes a difference.' Bốn phần gạch chân: A a · B skills · C words · D know.",
        "The sentence: 'You don't need a lot of skills – just know a few words makes a difference.' Underlined: A a · B skills · C words · D know.")],
      items: [{ id: "a", marks: 1, ask: ERR,
        fields: [mc(KEY, ABCD, 3)],
        think: [T("Động từ 'makes' có chủ ngữ là gì? Cụm nào đứng ngay trước nó?", "What is the subject of 'makes'? Which phrase comes just before it?"),
          T("Một động từ nguyên mẫu trần có làm chủ ngữ được không? Dạng nào của động từ dùng được như danh từ?", "Can a bare verb be a subject? Which verb form can work like a noun?")],
        links: [X(9, "9.4"), L(9, "9.4", 6)],
        answer: A("D — 'know' sai, sửa thành 'knowing': You don't need a lot of skills – just knowing a few words makes a difference.",
          "D — 'know' is wrong; correct it to 'knowing': You don't need a lot of skills – just knowing a few words makes a difference.",
          "Mở rộng 9.4: từ V-ing có thể là danh động từ, dùng như danh từ để làm chủ ngữ, và đi với động từ số ít (makes). Bài 9.4, ý 7 dạy hiện tại phân từ (V-ing trong thì tiếp diễn / đầu câu); ở đây cùng hình thức V-ing nhưng làm chủ ngữ. 'know a few words' không làm chủ ngữ được → knowing.",
          "Going further 9.4: an -ing word can be a gerund, used like a noun as the subject, with a singular verb (makes). Lesson 9.4, idea 7 teaches the present participle (-ing in continuous tenses / at the start); here the same -ing form is the subject. 'know a few words' cannot be a subject → knowing.") }] },

    // ---------------- Q51–53: the best-written sentence ----------------
    { id: "Q51", topic: T("Viết câu: câu ước với 'If only'", "Sentence building: a wish with 'If only'"),
      stim: [TXT("Từ gợi ý: If only / she / accept / invitation / .", "Prompt words: If only / she / accept / invitation / ."),
        OPTS(["If only she has accepted her invitation.", "If only she accepts your invitation.", "If only she accepted my invitation.", "If only did she accept his invitation."])],
      items: [{ id: "a", marks: 1, ask: T("Chọn câu viết đúng nhất từ các từ gợi ý.", "Choose the best sentence made from the prompt words."),
        fields: [mc(KEY, ABCD, 2)],
        think: [T("Sau 'If only' (giống 'I wish'), khi ước điều trái với hiện tại, động từ lùi về thì nào?", "After 'If only' (like 'I wish'), for a wish against the present, which tense does the verb move back to?"),
          T("Sau 'If only' là chủ ngữ rồi đến động từ, hay đảo trợ động từ lên trước như câu hỏi?", "After 'If only', does the subject come first, or is an auxiliary moved in front as in a question?")],
        links: [X(8, "8.2")],
        answer: A("C — If only she accepted my invitation.", "C — If only she accepted my invitation.",
          "Mở rộng 8.2: ước cho hiện tại: If only / wish + S + quá khứ đơn. A dùng hiện tại hoàn thành, B dùng hiện tại đơn, D đảo trợ động từ (sau If only không đảo). C dùng quá khứ đơn 'accepted', trật tự S + V, và 'my invitation' hợp lí (người nói là người mời).",
          "Going further 8.2: a present wish is If only / wish + subject + past simple. A uses the present perfect, B the present simple, D moves the auxiliary forward (no inversion after If only). C has the past simple 'accepted', subject + verb order, and 'my invitation' makes sense (the speaker is the one inviting).") }] },

    { id: "Q52", topic: T("Viết câu: điều kiện loại 2 (second conditional) — lời khuyên", "Sentence building: second conditional advice"),
      stim: [TXT("Từ gợi ý: If / I / you / I / not / spend / much / time / play / video games / .", "Prompt words: If / I / you / I / not / spend / much / time / play / video games / ."),
        OPTS(["If I had been you, I would spend much time to playing video games.", "If I am you, I can not spend to much time play video games.", "If I was you, I won't spend so much time to play video games.", "If I were you, I would not spend too much time playing video games."])],
      items: [{ id: "a", marks: 1, ask: T("Chọn câu viết đúng nhất từ các từ gợi ý.", "Choose the best sentence made from the prompt words."),
        fields: [mc(KEY, ABCD, 3)],
        think: [T("'Nếu tôi là bạn…' là chuyện có thật hay giả định? Vậy là câu điều kiện loại mấy, mệnh đề If dùng thì nào?", "'If I … you' — is it real or imagined? So which conditional is it, and which tense goes in the if-clause?"),
          T("Ở mệnh đề If, 'be' dùng dạng nào cho mọi ngôi? Mệnh đề chính dùng would + gì?", "In the if-clause, which form of 'be' works for every person? What follows would in the main clause?"),
          T("'spend time' đi với 'to + động từ' hay 'V-ing'? Khuyên bớt chơi thì 'much' hay 'too much' hợp nghĩa hơn?", "Does 'spend time' take 'to + verb' or '-ing'? To advise playing less, is 'much' or 'too much' the better meaning?")],
        links: [X(8, "8.3"), X(8, "8.4")],
        answer: A("D — If I were you, I would not spend too much time playing video games.", "D — If I were you, I would not spend too much time playing video games.",
          "Mở rộng 8.3: lời khuyên dùng loại 2 'If I were you, I would…'. Mở rộng 8.4: spend time + V-ing. D đúng cả ba: were / would not spend / playing. A dùng 'had been' (loại 3) và 'to playing'; B sai 'am', 'can not', 'to much', 'play'; C sai 'won't' và 'to play'.",
          "Going further 8.3: advice uses the second conditional 'If I were you, I would…'. Going further 8.4: spend time + -ing. D gets all three right: were / would not spend / playing. A uses 'had been' (third conditional) and 'to playing'; B has 'am', 'can not', 'to much', 'play'; C has 'won't' and 'to play'.") }] },

    { id: "Q53", topic: T("Viết câu: thành ngữ 'out of this world'", "Sentence building: the idiom 'out of this world'"),
      stim: [TXT("Từ gợi ý: The view / top / of / mountain / out of / world / .", "Prompt words: The view / top / of / mountain / out of / world / ."),
        OPTS(["The view from the top of the mountain was out of this world.", "The view from top of mountain is out of the world.", "The view on the top at the mountain were out of that world.", "The view to the top of which mountain was out of this world."])],
      items: [{ id: "a", marks: 1, ask: T("Chọn câu viết đúng nhất từ các từ gợi ý.", "Choose the best sentence made from the prompt words."),
        fields: [mc(KEY, ABCD, 0)],
        think: [T("Thành ngữ khen ngợi với 'out of … world': từ ở giữa là cố định hay đổi được?", "The praising idiom with 'out of … world': is the word in the middle fixed or free?"),
          T("Ngắm cảnh TỪ đâu: from, on hay to? 'top' và 'mountain' có cần mạo từ không?", "You enjoy a view FROM somewhere: from, on or to? Do 'top' and 'mountain' need an article?"),
          T("'The view' số ít hay số nhiều — vậy động từ là gì?", "Is 'the view' singular or plural — so which verb?")],
        links: [X(9, "9.5"), X(7, "7.6")],
        answer: A("A — The view from the top of the mountain was out of this world.", "A — The view from the top of the mountain was out of this world.",
          "Mở rộng 9.5: 'out of this world' = tuyệt vời, luôn là 'this world'; tả cảnh: 'the view from the top of the …'. A đúng. B thiếu 'the' và dùng 'the world'; C sai 'on… at', 'were' (chủ ngữ 'The view' số ít — Mở rộng 7.6) và 'that world'; D 'to the top of which mountain' không thành câu có nghĩa.",
          "Going further 9.5: 'out of this world' = amazing, always 'this world'; for a view: 'the view from the top of the …'. A is right. B drops 'the' and says 'the world'; C has 'on… at', 'were' (the subject 'The view' is singular — Going further 7.6) and 'that world'; D 'to the top of which mountain' makes no sense.") }] },

    // ---------------- Q54–57: rewrite with the given word ----------------
    { id: "Q54", topic: T("Viết lại câu với ALTHOUGH", "Rewrite with ALTHOUGH"),
      items: [{ id: "a", marks: 1,
        ask: T("Viết lại câu, giữ nguyên nghĩa, dùng ALTHOUGH: 'It rained heavily, but the community event went on.' Câu mới bắt đầu bằng 'The community event…'. Gõ cả câu.",
          "Rewrite the sentence with ALTHOUGH, keeping the meaning: 'It rained heavily, but the community event went on.' Start with 'The community event…'. Type the whole sentence."),
        fields: [say("The community event went on although it rained heavily.", ["The community event went on, although it rained heavily.",
          "The community event still went on although it rained heavily.", "The community event still went on, although it rained heavily.",
          "The community event went on although it was raining heavily.", "The community event went on, although it was raining heavily."])],
        think: [T("Câu mới bắt đầu bằng sự việc nào? Vậy mệnh đề nào sẽ đứng sau 'although'?", "Which event starts the new sentence? So which clause goes after 'although'?"),
          T("Đã có 'although' rồi thì còn giữ 'but' được không?", "Once you use 'although', can you keep 'but'?")],
        links: [L(5, "5.1", 6), X(5, "5.1"), X(8, "8.3")],
        answer: A("The community event went on although it rained heavily.", "The community event went on although it rained heavily.",
          "Bài 5.1, ý 7: liên từ phụ thuộc mở một mệnh đề phụ; Mở rộng 5.1 và 8.3: không dùng 'Although… but…' — chỉ một liên từ. Câu mới bắt đầu bằng 'The community event went on', nên ý tương phản 'it rained heavily' đứng sau although, và bỏ 'but'.",
          "Lesson 5.1, idea 7: a subordinating conjunction opens a subordinate clause; Going further 5.1 and 8.3: never 'Although… but…' — use only one conjunction. The new sentence starts with 'The community event went on', so the contrasting idea 'it rained heavily' follows although, and 'but' goes.") }] },

    { id: "Q55", topic: T("Viết lại câu với HELPS: danh động từ (gerund) làm chủ ngữ", "Rewrite with HELPS: a gerund as the subject"),
      items: [{ id: "a", marks: 1,
        ask: T("Nối hai câu thành một, dùng HELPS: 'She reads many academic articles. She improves her comprehension skills.' Câu mới bắt đầu bằng 'Reading…'. Gõ cả câu.",
          "Join the two sentences with HELPS: 'She reads many academic articles. She improves her comprehension skills.' Start with 'Reading…'. Type the whole sentence."),
        fields: [say("Reading many academic articles helps her improve her comprehension skills.", ["Reading many academic articles helps her to improve her comprehension skills.",
          "Reading many academic articles helps improve her comprehension skills.", "Reading many academic articles helps to improve her comprehension skills."])],
        think: [T("'Reading many academic articles' đóng vai trò gì trong câu mới? Vậy 'help' chia thế nào?", "What job does 'Reading many academic articles' do in the new sentence? So what form of 'help'?"),
          T("Mẫu 'help + ai + (to) làm gì': sau 'helps her', động từ ở dạng nào?", "The pattern is 'help + somebody + (to) do': after 'helps her', which verb form?")],
        links: [X(9, "9.4"), X(8, "8.4")],
        answer: A("Reading many academic articles helps her improve her comprehension skills. (Cũng đúng: helps her to improve…)",
          "Reading many academic articles helps her improve her comprehension skills. (Also right: helps her to improve…)",
          "Mở rộng 9.4: danh động từ làm chủ ngữ, động từ chia số ít; mẫu V-ing… helps (sb) (to) V. Mở rộng 8.4: help + sb + (to) V nguyên mẫu. 'Reading many academic articles' là chủ ngữ → helps; sau 'helps her' dùng improve hoặc to improve.",
          "Going further 9.4: a gerund subject takes a singular verb; pattern -ing… helps (somebody) (to) do. Going further 8.4: help + somebody + (to) + bare infinitive. 'Reading many academic articles' is the subject → helps; after 'helps her' use improve or to improve.") }] },

    { id: "Q56", topic: T("Viết lại câu với INSTEAD OF", "Rewrite with INSTEAD OF"),
      items: [{ id: "a", marks: 1,
        ask: T("Nối hai câu, dùng INSTEAD OF: 'I'd really like to walk to school. I don't like coming by car.' Câu mới bắt đầu bằng 'I'd really like…'. Gõ cả câu.",
          "Join the two sentences with INSTEAD OF: 'I'd really like to walk to school. I don't like coming by car.' Start with 'I'd really like…'. Type the whole sentence."),
        fields: [say("I'd really like to walk to school instead of coming by car.", ["I would really like to walk to school instead of coming by car.",
          "I'd really like to walk to school instead of coming to school by car.", "I would really like to walk to school instead of coming to school by car.",
          "I'd really like to walk to school instead of going by car.", "I would really like to walk to school instead of going by car.",
          "I'd really like to walk to school instead of going to school by car.", "I would really like to walk to school instead of going to school by car."])],
        think: [T("'instead of' kết thúc bằng một giới từ. Sau giới từ, động từ ở dạng nào?", "'instead of' ends with a preposition. After a preposition, which verb form?"),
          T("Phần nào của câu thứ hai là điều người nói KHÔNG muốn? Đặt nó sau 'instead of'.", "Which part of the second sentence is what the speaker does NOT want? Put it after 'instead of'.")],
        links: [X(8, "8.4")],
        answer: A("I'd really like to walk to school instead of coming by car.", "I'd really like to walk to school instead of coming by car.",
          "Mở rộng 8.4: sau giới từ (without, instead of…) dùng V-ing. Điều người nói thích (walk to school) giữ sau 'I'd really like to'; điều không thích (coming by car) đặt sau 'instead of' ở dạng V-ing.",
          "Going further 8.4: after a preposition (without, instead of…) use the -ing form. What the speaker wants (walk to school) stays after 'I'd really like to'; what they don't like (coming by car) goes after 'instead of' in the -ing form.") }] },

    { id: "Q57", topic: T("Viết lại câu: điều kiện loại 2 (second conditional)", "Rewrite as a second conditional"),
      items: [{ id: "a", marks: 1,
        ask: T("Viết lại bằng câu điều kiện loại 2 (IF): 'The local government doesn't listen to residents, so the traffic problem can't be solved.' Câu mới bắt đầu bằng 'The traffic problem…'. Gõ cả câu.",
          "Rewrite as a second conditional with IF: 'The local government doesn't listen to residents, so the traffic problem can't be solved.' Start with 'The traffic problem…'. Type the whole sentence."),
        fields: [say("The traffic problem could be solved if the local government listened to residents.", ["The traffic problem would be solved if the local government listened to residents.",
          "The traffic problem could be solved if the local government listened to the residents.", "The traffic problem would be solved if the local government listened to the residents.",
          "If the local government listened to residents, the traffic problem could be solved.", "If the local government listened to residents the traffic problem could be solved.",
          "If the local government listened to the residents, the traffic problem could be solved.", "If the local government listened to residents, the traffic problem would be solved.",
          "If the local government listened to the residents, the traffic problem would be solved."])],
        think: [T("Câu gốc kể hai sự thật phủ định. Câu loại 2 tưởng tượng điều ngược lại — khẳng định hay phủ định?", "The original states two negative facts. A second conditional imagines the opposite — positive or negative?"),
          T("Mệnh đề If dùng thì gì? 'can't be solved' đổi thành dạng nào với could / would (vẫn giữ bị động)?", "Which tense goes in the if-clause? What does 'can't be solved' become with could / would (still passive)?"),
          T("Câu mới bắt đầu bằng 'The traffic problem' — vậy mệnh đề If đứng ở đâu?", "The new sentence starts with 'The traffic problem' — so where does the if-clause go?")],
        links: [X(8, "8.3"), L(7, "7.6", 7)],
        answer: A("The traffic problem could be solved if the local government listened to residents.", "The traffic problem could be solved if the local government listened to residents.",
          "Mở rộng 8.3: loại 2 = If + quá khứ đơn, S + would / could + V; biến sự thật thành loại 2 thì đổi phủ định → khẳng định. doesn't listen → listened; can't be solved → could be solved (giữ bị động be + V3, Bài 7.6, ý 8).",
          "Going further 8.3: second conditional = If + past simple, subject + would / could + verb; turning a fact into one swaps negative → positive. doesn't listen → listened; can't be solved → could be solved (still passive, be + past participle, Lesson 7.6, idea 8).") }] },

    // ---------------- Q58–60: put the words in order ----------------
    { id: "Q58", topic: T("Sắp xếp câu: mệnh đề quan hệ với 'whom'", "Word order: a relative clause with 'whom'"),
      items: [{ id: "a", marks: 1,
        ask: T("Sắp xếp các cụm thành câu có nghĩa: awards / collaborating / whom / The architect / with / she is / has won / a lot of. Gõ cả câu.",
          "Put the chunks in order to make a sentence: awards / collaborating / whom / The architect / with / she is / has won / a lot of. Type the whole sentence."),
        fields: [say("The architect with whom she is collaborating has won a lot of awards.", ["The architect with whom she's collaborating has won a lot of awards."])],
        think: [T("Cụm nào viết hoa — đó là phần mở đầu câu. Chủ ngữ chính là ai?", "Which chunk has a capital letter — that starts the sentence. Who is the main subject?"),
          T("'with' và 'whom' đứng cạnh nhau ở đâu: ngay sau danh từ chỉ người để mở mệnh đề quan hệ?", "Where do 'with' and 'whom' go together: right after the person noun, to open the relative clause?"),
          T("Động từ chính 'has won' cần tân ngữ nào? Mệnh đề quan hệ kết thúc ở đâu?", "What object does the main verb 'has won' need? Where does the relative clause end?")],
        links: [X(9, "9.3")],
        answer: A("The architect with whom she is collaborating has won a lot of awards.", "The architect with whom she is collaborating has won a lot of awards.",
          "Mở rộng 9.3: giới từ + whom mở mệnh đề quan hệ cho người ('the stranger with whom she spoke'). Chủ ngữ 'The architect' + mệnh đề 'with whom she is collaborating' (collaborate with somebody) + động từ chính 'has won a lot of awards'.",
          "Going further 9.3: preposition + whom opens a relative clause about a person ('the stranger with whom she spoke'). Subject 'The architect' + clause 'with whom she is collaborating' (collaborate with somebody) + main verb 'has won a lot of awards'.") }] },

    { id: "Q59", topic: T("Sắp xếp câu: UNLESS trong câu điều kiện loại 2", "Word order: UNLESS in a second conditional"),
      items: [{ id: "a", marks: 1,
        ask: T("Sắp xếp các cụm thành câu có nghĩa: win the trust of people / treated them fairly / would never / unless she / Lisa. Gõ cả câu.",
          "Put the chunks in order to make a sentence: win the trust of people / treated them fairly / would never / unless she / Lisa. Type the whole sentence."),
        fields: [say("Lisa would never win the trust of people unless she treated them fairly.", ["Unless she treated them fairly, Lisa would never win the trust of people.",
          "Unless she treated them fairly Lisa would never win the trust of people."])],
        think: [T("Ai là chủ ngữ? Sau 'would never' cần một động từ nguyên mẫu — cụm nào bắt đầu bằng động từ nguyên mẫu?", "Who is the subject? 'would never' needs a bare verb next — which chunk starts with one?"),
          T("'unless she' phải ghép với cụm nào để thành một mệnh đề đầy đủ? 'them' chỉ ai?", "Which chunk completes 'unless she' as a full clause? Who does 'them' refer to?")],
        links: [X(8, "8.3")],
        answer: A("Lisa would never win the trust of people unless she treated them fairly.", "Lisa would never win the trust of people unless she treated them fairly.",
          "Mở rộng 8.3: unless = if… not; mệnh đề sau unless ở dạng khẳng định; dùng được với loại 2 (would + V … unless + quá khứ đơn). Lisa would never + win the trust of people; unless she + treated them fairly ('them' = people). Đảo mệnh đề unless lên đầu (có dấu phẩy) cũng đúng.",
          "Going further 8.3: unless = if… not; the clause after unless is positive; it works in the second conditional (would + verb … unless + past simple). Lisa would never + win the trust of people; unless she + treated them fairly ('them' = people). Putting the unless-clause first (with a comma) is also right.") }] },

    { id: "Q60", topic: T("Sắp xếp câu: câu ước với 'I wish'", "Word order: a wish with 'I wish'"),
      items: [{ id: "a", marks: 1,
        ask: T("Sắp xếp các cụm thành câu có nghĩa: more active / our community / the environment / in helping / I wish / were. Gõ cả câu.",
          "Put the chunks in order to make a sentence: more active / our community / the environment / in helping / I wish / were. Type the whole sentence."),
        fields: [say("I wish our community were more active in helping the environment.")],
        think: [T("Câu ước bắt đầu bằng cụm nào? Ngay sau nó là chủ ngữ của điều ước.", "Which chunk starts a wish? The subject of the wish comes right after it."),
          T("'active in' đi với dạng nào của động từ? Cụm nào khép lại câu?", "Which verb form follows 'active in'? Which chunk ends the sentence?")],
        links: [X(8, "8.2"), X(8, "8.4")],
        answer: A("I wish our community were more active in helping the environment.", "I wish our community were more active in helping the environment.",
          "Mở rộng 8.2: I wish + S + quá khứ đơn, 'were' cho mọi ngôi → I wish our community were…; Mở rộng 8.4: sau giới từ 'in' dùng V-ing → in helping the environment.",
          "Going further 8.2: I wish + subject + past simple, 'were' for every person → I wish our community were…; Going further 8.4: after the preposition 'in' use -ing → in helping the environment.") }] }
  ] });
})();
