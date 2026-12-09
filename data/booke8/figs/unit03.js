// 📖 Book figures of Unit 3 "Strange islands" (English Learner's Book 8, pages 64–90), rebuilt and played step by step.
// Rules, terms and teaching examples come from the page named in "page"; captions are our own words. Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 3.1 The mystery of Oak Island ----
  {
    book: "e8", unit: 3, sec: "3.1", at: 4, page: 66,
    title: { vi: "Bốn biện pháp tu từ gợi ý nghĩa", en: "Four language techniques that imply meaning" },
    grid: { rows: [["Technique", "What the writer does"], ["oxymoron", "combines two contradictory ideas"], ["simile", "compares one thing with another, using ‘like’ or ‘as’"], ["personification", "gives a thing the actions or feelings of a person"], ["hyperbole", "makes an exaggerated statement"]], head: 1, side: true, hide: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]] },
    steps: [
      { say: { vi: "Ngay cả trong văn bản phi hư cấu, người viết vẫn dùng biện pháp tu từ để gợi ý nghĩa. Đoạn đầu của bài báo về đảo Oak dùng bốn biện pháp.", en: "Even in non-fiction writing, writers use language techniques to imply meaning. The first paragraph of the Oak Island article uses four of them." }, show: [] },
      { say: { vi: "Nghịch hợp (oxymoron) ghép hai ý trái ngược nhau. Bài báo gọi hòn đảo là ‘an open secret’: bí mật thì phải giấu kín, còn ‘open’ lại là ai cũng biết.", en: "An oxymoron combines two contradictory ideas. The article calls the island ‘an open secret’: a secret is hidden, but ‘open’ means that everyone knows." }, show: [{ reveal: [[1, 0], [1, 1]] }, { hl: [[1, 0], [1, 1]] }, { calc: "an open secret:   open  ↔  secret" }] },
      { say: { vi: "So sánh (simile) đặt hai sự vật cạnh nhau bằng ‘like’ hoặc ‘as’. Nhân hóa (personification) cho sự vật hành động hay cảm xúc của con người.", en: "A simile compares one thing with another, using ‘like’ or ‘as’. Personification gives a thing the actions or feelings of a person." }, show: [{ reveal: [[2, 0], [2, 1], [3, 0], [3, 1]] }, { hl: [[2, 0], [3, 0]] }] },
      { say: { vi: "Sách làm mẫu phần nhận xét cho phép nhân hóa: có thể hiểu theo hai cách — hòn đảo là nơi hấp dẫn, hoặc là nơi nguy hiểm, giăng bẫy người săn kho báu.", en: "The book completes the comment for the personification as a model. It can be interpreted in two ways: the island is an attractive place, or it is a dangerous place that traps treasure hunters." }, show: [{ hl: [[3, 0], [3, 1]] }, { calc: "one technique  →  two possible meanings" }] },
      { say: { vi: "Nói quá (hyperbole) là lời phóng đại: nói nhiều hơn, lớn hơn sự thật để gây ấn tượng.", en: "Hyperbole is exaggeration: the writer says more than is really true, to make a strong impression." }, show: [{ reveal: [[4, 0], [4, 1]] }, { hl: [[4, 0], [4, 1]] }] },
      { say: { vi: "Đến lượt em (bài tập 3): tìm từng biện pháp trong đoạn đầu của bài báo và nêu cách hiểu của em. Mỗi biện pháp ngụ ý gì về hòn đảo?", en: "Your turn (Activity 3): find each technique in the first paragraph of the article and suggest how it could be interpreted. What does each one imply about the island?" }, show: [{ hl: [[1, 0], [2, 0], [3, 0], [4, 0]] }] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.1", at: 6, page: 67,
    title: { vi: "Giọng văn thân mật được tạo ra thế nào", en: "How the writer creates an informal tone" },
    grid: { rows: [["Feature", "Kind of choice"], ["single-word sentences", "sentence type"], ["dashes", "punctuation"], ["exclamation marks", "punctuation"], ["non-standard English", "word forms"]], head: 1, side: true, hide: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]] },
    steps: [
      { say: { vi: "Bài báo thứ hai về anh em Lagina viết cho bạn đọc trẻ. Giọng văn của nó thân mật (informal). Giọng ấy đến từ những lựa chọn của người viết.", en: "The second article about the Lagina brothers is written for young readers. Its tone is informal. This tone comes from the choices the writer makes." }, show: [] },
      { say: { vi: "Lựa chọn về kiểu câu và dấu câu: câu chỉ có một từ, dấu gạch ngang và dấu chấm than.", en: "Choices of sentence type and punctuation: single-word sentences, dashes and exclamation marks." }, show: [{ reveal: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1]] }, { hl: [[1, 0], [2, 0], [3, 0]] }] },
      { say: { vi: "Người viết còn dùng tiếng Anh phi chuẩn (non-standard English): từ ngữ và mẫu ngữ pháp nằm ngoài dạng quy ước của tiếng Anh.", en: "The writer also uses non-standard English: words and grammatical patterns that fall outside the conventional forms of English." }, show: [{ reveal: [[4, 0], [4, 1]] }, { hl: [[4, 0], [4, 1]] }] },
      { say: { vi: "Ví dụ: bỏ chữ ‘g’ cuối từ, để nghe giống một tên cướp biển hơn — đúng với hình mẫu rập khuôn (stereotype) về cướp biển.", en: "For example, the final ‘g’ is dropped, to sound more like a pirate. This fits the stereotype of a pirate: a familiar but simplified character type." }, show: [{ hl: [[4, 0]] }, { calc: "standard English:   finding treasure" }, { calc: "the article:   findin’ treasure" }] },
      { say: { vi: "Đến lượt em (bài tập 5): theo cặp, liệt kê thêm các đặc điểm thân mật — dạng rút gọn, từ bị bỏ chữ cuối, từ cố ý viết sai. Chúng làm bài báo vui hơn không? Đáng tin hơn hay kém đi?", en: "Your turn (Activity 5): in pairs, list more informal features: contractions, words with the final letter missing and deliberate misspellings. Do they make the article fun? Is it more or less believable?" }, show: [{ hl: [[1, 0], [2, 0], [3, 0], [4, 0]] }] }
    ]
  },
  // ---- 3.2 Strange islands ----
  {
    book: "e8", unit: 3, sec: "3.2", at: 3, page: 69,
    title: { vi: "‘Odd Islands Around the Globe’: khuôn mẫu của mỗi mục", en: "‘Odd Islands Around the Globe’: the pattern of each entry" },
    grid: { rows: [["Part of the entry", "What it gives the reader"], ["heading", "the name of the island"], ["Where?", "the country"], ["What’s there?", "a short, lively description"], ["Strangeness rating", "a score out of 5 and a short comment"]], head: 1, side: true, hide: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]] },
    steps: [
      { say: { vi: "Bài báo tả bốn hòn đảo. Đảo nào cũng được trình bày theo cùng một khuôn mẫu, nên người đọc dễ tìm và dễ so sánh thông tin.", en: "The article describes four islands. Every island is set out in the same pattern, so the reader can find and compare the information easily." }, show: [] },
      { say: { vi: "Mỗi mục mở đầu bằng tiêu đề là tên hòn đảo, rồi đến tiêu đề phụ ‘Where?’ cho biết đất nước.", en: "Each entry begins with a heading, the name of the island. Then the subheading ‘Where?’ gives the country." }, show: [{ reveal: [[1, 0], [1, 1], [2, 0], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "‘What’s there?’ là phần dài nhất: một đoạn miêu tả ngắn, sinh động về hòn đảo.", en: "‘What’s there?’ is the longest part: a short, lively description of the island." }, show: [{ reveal: [[3, 0], [3, 1]] }, { hl: [[3, 0], [3, 1]] }] },
      { say: { vi: "Cuối mỗi mục là ‘Strangeness rating’: một điểm số trên 5 kèm một lời bình ngắn. Đây là điểm của đảo Skorpios.", en: "Each entry ends with a ‘Strangeness rating’: a score out of 5 and a short comment. This is the rating for Skorpios." }, show: [{ reveal: [[4, 0], [4, 1]] }, { hl: [[4, 0], [4, 1]] }, { calc: "Strangeness rating: 1/5 – Sounds like the perfect holiday!" }] },
      { say: { vi: "Mẹo viết (trang 72): khi phải viết theo một định dạng, hãy xác định các đặc điểm cấu trúc như tiêu đề và tiêu đề phụ, rồi đếm số từ ở mỗi phần để làm chuẩn. Giờ hãy viết 100 từ về đảo Sable theo đúng khuôn này.", en: "Writing tip (page 72): when you write in a particular format, identify the structural features, such as headings and subheadings, and count the words in each section as a guide. Now write 100 words about Sable Island in this pattern." }, show: [{ hl: [[1, 0], [2, 0], [3, 0], [4, 0]] }] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.2", at: 6, page: 71,
    title: { vi: "Trọng tâm ngôn ngữ: một câu, bốn cách chấm câu", en: "Language focus: one sentence, four ways to punctuate it" },
    grid: { rows: [["Sentence", "Punctuation and tone"], ["I went for a walk, even though it was getting late, and found myself lost in a maze of streets.", "commas: formal, calm, explanatory"], ["I went for a walk (even though it was getting late) and found myself lost in a maze of streets.", "brackets: still formal, like an aside"], ["I went for a walk – even though it was getting late – and found myself lost in a maze of streets.", "dashes: less formal, more conversational"], ["I went for a walk – even though it was getting late – and found myself lost in a maze of streets!", "dashes and an exclamation mark: more dramatic"]], head: 1, hide: [[1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]] },
    steps: [
      { say: { vi: "Dấu câu không chỉ sắp xếp thông tin trong câu; nó còn cho thấy mức độ trang trọng và sắc thái nghĩa. Ở câu này, thông tin thêm ‘even though it was getting late’ nằm giữa hai dấu phẩy.", en: "Punctuation does not only organise the information in a sentence; it also shows levels of formality and shades of meaning. In this sentence, the extra information ‘even though it was getting late’ sits between two commas." }, show: [{ hl: [[1, 0]] }] },
      { say: { vi: "Hai dấu phẩy làm câu có vẻ trang trọng, với giọng điềm tĩnh, mang tính giải thích.", en: "The commas give the sentence a formal feel and a calm, explanatory tone." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Đổi dấu phẩy thành ngoặc đơn: câu vẫn trang trọng, nhưng nghe như một lời nói thêm (aside), như thể người kể kéo người đọc vào suy nghĩ của mình.", en: "Change the commas to brackets: the sentence still feels formal, but it now sounds like an aside, as if the narrator is involving the reader in their thoughts a little more." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Dùng dấu gạch ngang: câu bớt trang trọng, giống lời nói hơn, như người kể đang giải thích một cách thoải mái (có khi rất nhanh).", en: "Use dashes: the sentence is less formal and more conversational. It is closer to spoken English, as if the narrator is casually (maybe quickly) explaining the situation." }, show: [{ reveal: [[3, 0], [3, 1]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Thêm dấu chấm than ở cuối: câu nghe kịch tính hơn. Dấu chấm than gợi cảm xúc dâng cao, như thể người kể đang sợ hoặc phấn khích.", en: "Add an exclamation mark at the end: the sentence sounds more dramatic. The exclamation mark suggests heightened emotion, as if the narrator is scared or excited." }, show: [{ reveal: [[4, 0], [4, 1]] }, { hl: [[4, 1]] }] },
      { say: { vi: "So sánh hàng đầu và hàng cuối: lời vẫn thế mà nghĩa đã khác. Đến lượt em (bài tập 3): dấu câu đa dạng trong đoạn ‘Island of the Dolls’ tạo tác dụng chung gì với người đọc?", en: "Compare the first and the last row: the words are the same, but the meaning feels different. Your turn (Activity 3): what is the overall effect on the reader of the range of punctuation in ‘Island of the Dolls’?" }, show: [{ hl: [[1, 0], [4, 0]] }] }
    ]
  },
  // ---- 3.3 Treasure Island: Meeting Ben Gunn ----
  {
    book: "e8", unit: 3, sec: "3.3", at: 5, page: 75,
    title: { vi: "Giọng của Ben Gunn: tiếng Anh phi chuẩn", en: "Ben Gunn’s voice: non-standard English" },
    grid: { rows: [["Ben Gunn says", "I", "were", "in Flint’s ship"], ["Standard English", "I", "was", "in Flint’s ship"]], head: 0, side: true, hide: [[1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Người viết dùng những đặc điểm riêng để giọng của lão cướp biển già trở nên thú vị. Đây là một câu trong lời thoại trực tiếp của Ben ở Extract 2.", en: "The writer uses particular features to make the old pirate’s voice interesting. Here is a line from Ben’s direct speech in Extract 2." }, show: [] },
      { say: { vi: "Hãy nhìn động từ. Với chủ ngữ ‘I’, tiếng Anh chuẩn dùng ‘was’. Ben lại nói ‘were’.", en: "Look at the verb. With the subject ‘I’, standard English uses ‘was’. Ben says ‘were’." }, show: [{ hl: [[0, 2]] }] },
      { say: { vi: "Đặt câu chuẩn bên dưới để so sánh. Cách nói của Ben là tiếng Anh phi chuẩn (non-standard English). Nó cho ta nghe thấy một con người cụ thể, không giống ai.", en: "Put the standard sentence underneath to compare. Ben’s form is non-standard English. It lets us hear a particular person, unlike anyone else." }, show: [{ reveal: [[1, 1], [1, 2], [1, 3]] }, { hl: [[0, 2], [1, 2]] }] },
      { say: { vi: "Sách yêu cầu em xem ba khía cạnh trong lời thoại của Ben. Theo cặp, tìm ví dụ cho từng khía cạnh ở Extract 2 và bàn về tác dụng của chúng (bài tập 4).", en: "The book asks you to look at three aspects of Ben’s dialogue. In pairs, find examples of each one in Extract 2 and discuss their effect (Activity 4)." }, show: [{ calc: "1   the way he refers to himself" }, { calc: "2   non-standard English" }, { calc: "3   the use of contractions" }] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.3", at: 6, page: 75,
    title: { vi: "Lập dàn ý bài độc thoại của Ben Gunn", en: "Planning a monologue as Ben Gunn" },
    grid: { rows: [["Your monologue", "What to plan"], ["What it is", "a story or speech given by one character"], ["Speaker and listener", "you are Ben Gunn, talking to Jim"], ["Detail 1", "how you felt"], ["Detail 2", "what you did for food and shelter"], ["Detail 3", "what you thought would happen in the weeks ahead"], ["Voice", "Ben’s tone, language features and vocabulary"]], head: 1, side: true, hide: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1], [6, 0], [6, 1]] },
    steps: [
      { say: { vi: "Độc thoại (monologue) là một câu chuyện hoặc bài nói do một nhân vật duy nhất trình bày.", en: "A monologue is a story or speech given by one character." }, show: [{ reveal: [[1, 0], [1, 1]] }, { hl: [[1, 0], [1, 1]] }] },
      { say: { vi: "Trong bài tập 5, em là Ben Gunn và đang nói với Jim. Em kể về ngày và đêm đầu tiên một mình trên đảo.", en: "In Activity 5 you are Ben Gunn and you are talking to Jim. You tell him how you spent your first day and night alone on the island." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Sách yêu cầu ba chi tiết: em cảm thấy thế nào, em làm gì để có thức ăn và chỗ trú, và em nghĩ điều gì sẽ xảy ra trong những tuần sắp tới.", en: "The task asks for three details: how you felt, what you did for food and shelter, and what you thought would happen in the weeks ahead." }, show: [{ reveal: [[3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]] }, { hl: [[3, 0], [4, 0], [5, 0]] }] },
      { say: { vi: "Hãy bắt đúng giọng của Ben: dùng cùng giọng điệu, đặc điểm ngôn ngữ và vốn từ mà người viết dành cho nhân vật này.", en: "Capture Ben’s voice: use the same tone, language features and vocabulary as the writer uses for this character." }, show: [{ reveal: [[6, 0], [6, 1]] }, { hl: [[6, 0], [6, 1]] }] },
      { say: { vi: "Viết xong, hãy đọc lại và tự đánh giá: em bắt giọng của Ben tốt đến đâu? Chính tả và dấu câu đã chính xác chưa?", en: "When you have finished, reread your monologue and assess it yourself: how well have you captured Ben’s voice? Are spellings and punctuation accurate?" }, show: [{ hl: [[3, 1], [4, 1], [5, 1], [6, 1]] }] }
    ]
  },
  // ---- 3.4 Treasure Island: The play ----
  {
    book: "e8", unit: 3, sec: "3.4", at: 3, page: 77,
    title: { vi: "Cách trình bày một kịch bản", en: "How a play script is set out" },
    grid: { rows: [["", "(Stage directions go in brackets, in italics.)"], ["JIM:", "I need to get off this island. It’s not normal."], ["BEN:", "(The next speaker starts on a new line.)"]], head: 0, side: true, hide: [[0, 1], [2, 0], [2, 1]] },
    steps: [
      { say: { vi: "Kịch bản được trình bày khác với tiểu thuyết. Tên nhân vật đứng ở lề để cho biết ai đang nói.", en: "A play script is set out differently from a novel. The character’s name is put in the margin to show who is speaking." }, show: [{ hl: [[1, 0]] }] },
      { say: { vi: "Sau tên nhân vật chỉ có lời nhân vật nói: không có dấu ngoặc kép, không có ‘he said’.", en: "After the name come only the words the character says: there are no speech marks and no ‘he said’." }, show: [{ hl: [[1, 1]] }] },
      { say: { vi: "Mỗi người nói bắt đầu ở một dòng mới.", en: "Each speaker is set on a new line." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Chỉ dẫn sân khấu (stage directions) cho biết nơi chốn, âm thanh và cử động. Trong kịch bản của sách, chúng in nghiêng và đặt trong ngoặc đơn.", en: "Stage directions tell us about the place, the sounds and the movements. In the book’s script they are printed in italics, inside brackets." }, show: [{ reveal: [[0, 1]] }, { hl: [[0, 1]] }] },
      { say: { vi: "Đến lượt em (bài tập 3): viết kịch bản 150 từ cho Extract 3 theo đúng cách trình bày này, và nhớ dùng câu hỏi, câu ngắn và câu cảm thán.", en: "Your turn (Activity 3): write a 150-word script of Extract 3 with this layout, and include questions, short sentences and exclamations." }, show: [{ calc: "questions  ·  short sentences  ·  exclamations" }] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.4", at: 6, page: 80,
    title: { vi: "Trọng tâm ngôn ngữ: cùng một câu thoại, ba giọng nói", en: "Language focus: the same line in three tones of voice" },
    grid: { rows: [["The line in the script", "It suggests she is…"], ["BETH: (aggressively) Who’s there?", "angry or possibly afraid"], ["BETH: (very quietly) Who’s there?", "calm or perhaps frightened"], ["BETH: (annoyed) Who’s there?", "irritated"]], head: 1, hide: [[1, 1], [2, 0], [2, 1], [3, 0], [3, 1]] },
    steps: [
      { say: { vi: "Trong kịch bản, câu chuyện được kể chủ yếu qua lời thoại. Nhà viết kịch hay dùng câu hỏi, câu ngắn, và những cụm từ, câu hỏi, câu cảm thán lặp lại. Đây là một câu thoại ngắn — một câu hỏi — có kèm một chỉ dẫn trong ngoặc đơn.", en: "In a drama script the story is told mainly through dialogue. Playwrights often use questions, short sentences, and repeated phrases, questions and exclamations. Here is one short line, a question, with a direction in brackets." }, show: [{ hl: [[1, 0]] }] },
      { say: { vi: "Người viết còn chỉ ra diễn viên nên dùng giọng nào. Với ‘(aggressively)’, câu thoại gợi rằng Beth đang giận, hoặc có thể đang sợ.", en: "Writers also indicate the tone of voice an actor should use. With ‘(aggressively)’, the line suggests Beth is angry or possibly afraid." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Vẫn câu ấy với ‘(very quietly)’: giờ Beth có vẻ bình tĩnh, hoặc có lẽ đang hoảng sợ.", en: "The same line with ‘(very quietly)’: now Beth seems calm or perhaps frightened." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Với ‘(annoyed)’, câu thoại gợi rằng cô ấy đang bực bội.", en: "With ‘(annoyed)’, the line suggests she is irritated." }, show: [{ reveal: [[3, 0], [3, 1]] }, { hl: [[3, 0], [3, 1]] }] },
      { say: { vi: "Lời Beth nói không đổi; chỉ có chỉ dẫn giọng nói thay đổi, và cảm xúc của nhân vật đổi theo. Hãy thử đọc to câu thoại theo cả ba cách, rồi dùng chỉ dẫn như vậy trong kịch bản của em.", en: "The words Beth says do not change; only the direction changes, and the character’s feelings change with it. Try saying the line aloud in all three ways, then use directions like these in your own script." }, show: [{ hl: [[1, 0], [2, 0], [3, 0]] }] }
    ]
  },
  // ---- 3.5 Singing sand ----
  {
    book: "e8", unit: 3, sec: "3.5", at: 2, page: 82,
    title: { vi: "Nhan đề và thể loại giúp ta dự đoán", en: "The title and genre help readers to predict" },
    graph: { x: [0, 52], y: [0, 33], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Trước khi đọc, nhan đề và thể loại của truyện đã cho em những manh mối đầu tiên.", en: "Before you start reading, the title and the genre of a story already give you clues." }, show: [{ rect: { from: [6, 26], to: [22, 31], fill: "c", color: "c", label: "the title" } }, { rect: { from: [30, 26], to: [46, 31], fill: "c", color: "c", label: "the genre" } }] },
      { say: { vi: "Từ những manh mối ấy, người đọc đoán trước truyện có thể nói về điều gì. Hình thành kì vọng là một phần quan trọng của việc đọc.", en: "From these clues, readers anticipate what the story might be about. Establishing expectations is a key part of the reading process." }, show: [{ arrow: { from: [14, 26], to: [21, 20.4], color: "a" } }, { arrow: { from: [38, 26], to: [31, 20.4], color: "a" } }, { rect: { from: [13, 15], to: [39, 20], fill: "f", color: "f", label: "the reader’s expectations" } }] },
      { say: { vi: "Sau đó người viết lựa chọn. Có truyện đáp ứng đúng những kì vọng này.", en: "Then the writer makes a choice. In some stories, writers fulfil these expectations." }, show: [{ arrow: { from: [21, 15], to: [13, 8.4], color: "a" } }, { rect: { from: [1, 3], to: [23, 8], fill: "e", color: "e", label: "the writer fulfils them" } }] },
      { say: { vi: "Có truyện lại thêm những bước ngoặt bất ngờ (twist) để làm người đọc ngạc nhiên.", en: "In other stories, writers add unexpected twists to surprise their readers." }, show: [{ arrow: { from: [31, 15], to: [39, 8.4], color: "a" } }, { rect: { from: [26, 3], to: [51, 8], fill: "b", color: "b", label: "the writer adds unexpected twists" } }] },
      { say: { vi: "‘The Lost Island of Tamarind’ có yếu tố của ba thể loại. Giả tưởng (fantasy) là truyện giàu tưởng tượng, thường đặt ở nơi kì lạ với nhân vật khác thường. Dùng tất cả thông tin này để viết dự đoán của em: chuyện gì sẽ xảy ra và truyện có thể kết thúc thế nào?", en: "‘The Lost Island of Tamarind’ contains elements of three genres. Fantasy means imaginative stories, often set in strange places with unusual characters. Use all this information to write your predictions: what will happen, and how might the story end?" }, show: [{ calc: "fantasy  +  adventure  +  mystery" }] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.5", at: 7, page: 85,
    title: { vi: "Câu ghép-phức: hai mệnh đề chính và một mệnh đề phụ", en: "A compound-complex sentence: two main clauses and a subordinate clause" },
    grid: { rows: [["Although Maya was tired,", "she continued staring into the pool until she nearly fell asleep and", "then she saw the strange shell."], ["subordinate clause", "main clause 1", "main clause 2"]], head: 0, hide: [[1, 0], [1, 1], [1, 2]] },
    steps: [
      { say: { vi: "Câu ghép-phức (compound-complex sentence) gồm hai mệnh đề chính và một mệnh đề phụ. Đây là câu ví dụ của sách, cắt thành ba phần như sách tô màu.", en: "A compound-complex sentence contains two main clauses and a subordinate clause. This is the book’s example, cut into the three parts that the book colours." }, show: [] },
      { say: { vi: "‘Although Maya was tired’ không thể đứng một mình thành câu: đó là mệnh đề phụ (subordinate clause).", en: "‘Although Maya was tired’ cannot stand alone as a sentence: it is the subordinate clause." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0], [1, 0]] }] },
      { say: { vi: "Phần giữa là mệnh đề chính 1. Nó kết thúc bằng ‘and’ — từ nối mệnh đề chính thứ hai vào.", en: "The middle part is main clause 1. It ends with ‘and’, the word that joins on the second main clause." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "‘then she saw the strange shell’ là mệnh đề chính 2. Tự nó có thể là một câu hoàn chỉnh.", en: "‘then she saw the strange shell’ is main clause 2. It could be a complete sentence on its own." }, show: [{ reveal: [[1, 2]] }, { hl: [[0, 2], [1, 2]] }] },
      { say: { vi: "Mẹo viết: hãy bắt đầu bằng một câu ghép (hai mệnh đề chính), rồi mới thêm mệnh đề phụ.", en: "Writing tip: start by creating a compound sentence (the two main clauses), then add the subordinate clause afterwards." }, show: [{ hl: [[0, 1], [0, 2]] }, { calc: "1   compound sentence:  main clause 1 + main clause 2" }, { calc: "2   add the subordinate clause" }] },
      { say: { vi: "Đến lượt em (bài tập 5): viết một câu ghép-phức tả Maya khám phá bãi biển.", en: "Your turn (Activity 5): write a compound-complex sentence to describe Maya exploring the beach." }, show: [{ hl: [[1, 0], [1, 1], [1, 2]] }] }
    ]
  },
  // ---- 3.6 Helix ----
  {
    book: "e8", unit: 3, sec: "3.6", at: 1, page: 86,
    title: { vi: "Trọng tâm ngôn ngữ: chiến lược viết đúng chính tả", en: "Language focus: strategies for spelling a difficult word" },
    grid: { rows: [["prefix", "root word", "suffix"], ["un-", "identify", "-able"]], head: 1, hide: [[1, 0], [1, 2]] },
    steps: [
      { say: { vi: "Có hai chiến lược để viết đúng một từ lạ. Một là đánh vần theo âm (sounding out): đọc to từng chữ cái hoặc âm tiết. Hai là dùng hiểu biết về từ gốc và cấu tạo từ (morphology). Hãy bắt đầu từ một từ gốc em đã biết viết: ‘identify’.", en: "Two strategies help you to spell an unfamiliar word. One is sounding out: saying the letters or syllables aloud. The other is using your knowledge of root words and word patterns (morphology). Start from a root word you can already spell: ‘identify’." }, show: [{ hl: [[1, 1]] }] },
      { say: { vi: "Thêm tiền tố ‘un-’ không làm thay đổi phần đầu của từ gốc.", en: "Adding the prefix ‘un-’ does not alter the start of the root word." }, show: [{ reveal: [[1, 0]] }, { hl: [[1, 0]] }, { calc: "un-  +  identify" }] },
      { say: { vi: "Khi thêm hậu tố ‘-able’ vào từ tận cùng bằng ‘-y’, chữ ‘y’ cuối không còn nữa: ở từ này ta viết ‘i’ trước ‘-able’.", en: "When the suffix ‘-able’ is added to a word ending in ‘-y’, the final ‘y’ is dropped: in this word you write ‘i’ before ‘-able’." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 2]] }, { calc: "identify + able  →  identifiable" }] },
      { say: { vi: "Ghép các phần lại: biết viết ‘identify’ là em suy ra được cách viết ‘unidentifiable’.", en: "Put the parts together: if you can spell ‘identify’, you can work out how to spell ‘unidentifiable’." }, show: [{ hl: [[1, 0], [1, 1], [1, 2]] }, { calc: "unidentifiable" }] },
      { say: { vi: "Phần lớn trường hợp em sẽ kết hợp các chiến lược. Với ‘frustrated’: đánh vần theo âm năm chữ cái đầu, rồi dùng hiểu biết về những từ khác có hậu tố ‘-ed’ để viết nốt.", en: "Most of the time you will combine strategies. For ‘frustrated’: sound out the first five letters, then use your knowledge of other words with the suffix ‘-ed’ to complete the word." }, show: [{ calc: "f-r-u-s-t   (sound it out)" }, { calc: "frust + rated   (ends in -ed)  →  frustrated" }] },
      { say: { vi: "Đến lượt em (bài tập 1): theo cặp, chọn năm từ khó trong Extract 2 của bài 3.5 để bạn viết chính tả, rồi đổi vai.", en: "Your turn (Activity 1): in pairs, choose five challenging words from Extract 2 in Session 3.5 for your partner to spell, then swap roles." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 3, sec: "3.6", at: 3, page: 87,
    title: { vi: "Trạng từ thêm chi tiết cho động từ", en: "An adverb adds detail to a verb" },
    grid: { rows: [["‘We’re going to find our parents,’", "Maya", "said", "coolly."], ["direct speech", "subject", "verb", "adverb"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Trạng từ (adverb) là từ thêm chi tiết hoặc thông tin cho động từ. Đây là một câu trong Extract 3.", en: "An adverb is a word that adds detail or information to a verb. Here is a sentence from Extract 3." }, show: [] },
      { say: { vi: "Động từ ‘said’ chỉ cho ta biết Maya đã nói.", en: "The verb ‘said’ tells us only that Maya spoke." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2]] }, { hl: [[0, 2], [1, 2]] }] },
      { say: { vi: "Trạng từ ‘coolly’ cho biết cô nói như thế nào. Qua đó người viết truyền đạt cảm xúc và thái độ của nhân vật.", en: "The adverb ‘coolly’ tells us how she said it. In this way the writer conveys the character’s feelings and attitude." }, show: [{ reveal: [[1, 3]] }, { hl: [[0, 3], [1, 3]] }] },
      { say: { vi: "Trong trích đoạn có ba trạng từ được gạch chân. Mỗi từ cho thấy thái độ của Maya với Helix đã thay đổi thế nào. Phần lớn trạng từ tận cùng bằng ‘-ly’.", en: "Three adverbs are underlined in the extract. Each one reveals how Maya’s attitude towards Helix has changed. Most adverbs end in ‘-ly’." }, show: [{ calc: "abruptly  →  coolly  →  angrily" }] },
      { say: { vi: "Đến lượt em (bài tập 2a): gợi ý ba trạng từ có thể điền vào chỗ trống.", en: "Your turn (Activity 2a): suggest three adverbs that could fit into the gap." }, show: [{ calc: "‘Get away from me!’ shouted Amir __________." }] }
    ]
  }
);
