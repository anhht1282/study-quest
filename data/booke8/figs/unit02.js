// 📖 Book figures of Unit 2 "'Grandmother's Song'" (Learner's Book English 8, pages 38–63), rebuilt and played step by step.
// Rules, terms and teaching examples come from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 2.1 Life in the village ----
  {
    book: "e8", unit: 2, sec: "2.1", at: 2, page: 39,
    title: { vi: "Mở đầu câu: giới từ + địa điểm", en: "Sentence openings: preposition + location" },
    grid: { rows: [["Sentence opening", "Preposition", "Location"], ["1", "in", "Mexico"], ["2", "on", "rocks"], ["3", "through", "hills"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Bối cảnh (setting) là nơi câu chuyện diễn ra. Nhà văn thường chọn những từ ngữ riêng để mở đầu câu, giúp người đọc liên kết các ý trong văn bản.", en: "The setting is the location where a story takes place. Writers often choose specific words for their sentence openings, to help the reader make links within the text." }, show: [] },
      { say: { vi: "Trong đoạn đầu của Đoạn trích 1, có ba chỗ mở đầu câu nêu một địa điểm: 'Mexico', 'rocks' và 'hills'.", en: "In the first paragraph of Extract 1, three sentence openings include a location: 'Mexico', 'rocks' and 'hills'." }, show: [{ reveal: [[1, 2], [2, 2], [3, 2]] }, { hl: [[1, 2], [2, 2], [3, 2]] }] },
      { say: { vi: "Mỗi địa điểm đi sau một giới từ (preposition): 'in', 'on', 'through'. Giới từ đứng trước danh từ hoặc đại từ để chỉ nơi chốn, phương hướng, thời gian.", en: "Each location follows a preposition: 'in', 'on', 'through'. A preposition is used before a noun or pronoun to show place, direction or time." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1]] }, { hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "Các giới từ này cho thấy mối liên hệ giữa địa điểm và cảnh vật hay muông thú ở đó. Chúng dẫn mắt người đọc đi qua khung cảnh.", en: "These prepositions show the link between the location and the scenery or animals in it. They guide the reader's eye across the setting." }, show: [{ calc: "preposition + location  →  scenery or animals" }] },
      { say: { vi: "Giờ hãy xem đoạn thứ hai. Đầu mỗi câu, nhà văn lặp lại đại từ (pronoun) 'they', theo sau là một động từ như 'planted' hay 'gathered'. Hãy tìm và liệt kê các cụm này. Kiểu lặp đó tạo hiệu quả gì?", en: "Now look at the second paragraph. At the start of each sentence the writer repeats the pronoun 'they', followed by a verb such as 'planted' or 'gathered'. Find and list these phrases. What is the effect of the pattern?" }, show: [{ calc: "They + planted …" }, { calc: "They + gathered …" }, { calc: "They + ?" }] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.1", at: 6, page: 40,
    title: { vi: "Language focus: một hình ảnh so sánh, nhiều cách hiểu", en: "Language focus: one simile, several meanings" },
    grid: { rows: [["Simile", "a man is 'like the sun hidden by a cloud'"], ["Meaning 1", "the man looks miserable but is actually happy"], ["Meaning 2", "the man brings a positive attitude to bad situations"], ["Meaning 3", "the man's positive attitude is spoilt by the world he lives in"]], head: 0, side: true, hide: [[1, 1], [2, 1], [3, 1]] },
    steps: [
      { say: { vi: "Tả theo nghĩa đen (literal) là tả thẳng, dùng nghĩa gốc của từ. Ngôn ngữ hình tượng như so sánh (simile) và ẩn dụ (metaphor) mở ra nhiều tầng nghĩa hơn. Sách lấy ví dụ một người đàn ông được tả bằng hình ảnh so sánh này.", en: "A literal description is straightforward: it uses the direct meaning of words. Figurative language, such as simile and metaphor, opens up different meanings. The book's example is a man described with this simile." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Cách hiểu thứ nhất: mặt trời vẫn ở đó sau đám mây. Người đàn ông trông khổ sở nhưng thật ra đang vui.", en: "First meaning: the sun is still there behind the cloud. The man looks miserable but is actually happy." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Cách hiểu thứ hai: ông là mặt trời, còn đám mây là hoàn cảnh khó khăn. Ông mang thái độ tích cực đến những tình huống xấu.", en: "Second meaning: he is the sun, and the cloud is a difficult situation. He brings a positive attitude to bad situations." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Cách hiểu thứ ba: đám mây che mất mặt trời. Thái độ tích cực của ông bị thế giới xung quanh làm hỏng.", en: "Third meaning: the cloud covers the sun. His positive attitude is spoilt by the world he lives in." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Vậy chọn cách hiểu nào? Luôn đọc hình ảnh trong ngữ cảnh của những gì em đã biết về nhân vật và câu chuyện. Hãy tự hỏi hai câu này.", en: "So which meaning do you choose? Always read the image in the context of what you already know about the character and the story. Ask yourself these two questions." }, show: [{ calc: "What does it say about the character's attitudes?" }, { calc: "How are these attitudes shown elsewhere in the story?" }] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.1", at: 7, page: 41,
    title: { vi: "Bài mẫu: giải thích một hình ảnh so sánh", en: "The model paragraph: explaining a simile" },
    grid: { rows: [["Move", "In the model paragraph"], ["1  Technique", "The writer uses a simile …"], ["2  Quotation", "'like an ancient tree'"], ["3  What it shows", "grandmother's strength: old trees are usually very large"], ["4  Second idea", "big roots: many life experiences; she is trustworthy"], ["5  One word", "'ancient' also shows her wisdom"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Sách đưa ra một đoạn văn mẫu của học sinh, giải thích hình ảnh so sánh tả người bà. Hãy xem đoạn mẫu được xây dựng qua năm bước.", en: "The book gives a learner's paragraph explaining the simile that describes grandmother. Watch how the model is built in five moves." }, show: [] },
      { say: { vi: "Đầu tiên, gọi tên kỹ thuật, rồi trích đúng những từ quan trọng trong dấu nháy.", en: "First name the technique, then quote the key words inside quotation marks." }, show: [{ reveal: [[1, 1], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Tiếp theo, nói rõ hình ảnh cho thấy điều gì, và nêu lý do: cây cổ thụ thường rất to, nên nó gợi sức mạnh của bà.", en: "Next say what the image shows, and give a reason: old trees are usually very large, so the simile shows grandmother's strength." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Đừng dừng ở một ý. Bài mẫu nghĩ thêm về rễ cây: rễ lớn gợi rằng bà có nhiều trải nghiệm sống, đáng tin cậy và khó gục ngã.", en: "Do not stop at one idea. The model also thinks about the roots: big roots suggest she has many life experiences, is trustworthy and is unlikely to break easily." }, show: [{ reveal: [[4, 1]] }, { hl: [[4, 0]] }] },
      { say: { vi: "Cuối cùng, nhìn kỹ một từ. Từ 'ancient' cho thấy sự khôn ngoan: bà đã học được nhiều điều và có thể giúp cháu.", en: "Finally, look closely at a single word. 'Ancient' shows wisdom: she has learnt many things and can use them to help her granddaughter." }, show: [{ reveal: [[5, 1]] }, { hl: [[5, 0]] }] },
      { say: { vi: "Đến lượt em: dùng năm bước này để giải thích hình ảnh so sánh cô cháu với hoa của cây jacaranda ở đầu Đoạn trích 2.", en: "Your turn: use these five moves to explain the simile at the start of Extract 2, which compares granddaughter to the blossoms of a jacaranda tree." }, show: [{ hl: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0]] }] }
    ]
  },
  // ---- 2.2 Making progress ----
  {
    book: "e8", unit: 2, sec: "2.2", at: 3, page: 44,
    title: { vi: "Bảng cốt truyện của Đoạn trích 3", en: "The plot table for Extract 3" },
    grid: { rows: [["Para.", "What happens", "What it shows"], ["1", "Granddaughter returns; grandmother hugs her, sings to her, tells her she knows she is scared.", "Grandmother cares deeply for the girl; understands her. Granddaughter still has to get over her feelings of fear."], ["2", "?", "?"], ["3", "?", "?"], ["4", "?", "?"], ["5", "?", "?"]], head: 1, side: true, hide: [[1, 1], [1, 2]] },
    steps: [
      { say: { vi: "Mọi câu chuyện đều có cốt truyện (plot): một chuỗi sự kiện nối với nhau, cho thấy nhân vật và hoàn cảnh thay đổi ra sao. Bảng này có một hàng cho mỗi đoạn của Đoạn trích 3.", en: "All stories have a plot: a series of connected events that show how characters and situations change. This table has one row for each paragraph of Extract 3." }, show: [] },
      { say: { vi: "Cột thứ hai chỉ ghi sự kiện: điều gì xảy ra trong đoạn. Sách làm mẫu đoạn 1.", en: "The second column records only the events: what happens in the paragraph. The book completes paragraph 1 for you." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Cột thứ ba đi xa hơn: các sự kiện ấy cho thấy gì về nhân vật. Ở đây ta biết điều gì đó về cả hai bà cháu.", en: "The third column goes further: what those events reveal about the characters. Here we learn something about both grandmother and granddaughter." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 2]] }] },
      { say: { vi: "Giờ hãy chép bảng và điền các đoạn 2 đến 5. Với mỗi đoạn: điều gì xảy ra, và nó cho thấy gì về nhân vật?", en: "Now copy the table and complete paragraphs 2 to 5. For each one: what happens, and what does it show about the characters?" }, show: [{ hl: [[2, 1], [2, 2], [3, 1], [3, 2], [4, 1], [4, 2], [5, 1], [5, 2]] }] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.2", at: 5, page: 44,
    title: { vi: "Lời nói trực tiếp hé lộ tính cách nhân vật", en: "Direct speech reveals character" },
    grid: { rows: [["'That's progress!'", "she", "declared."], ["direct speech, inside speech marks", "who speaks", "how she says it"]], head: 0, hide: [[1, 0], [1, 1], [1, 2]] },
    steps: [
      { say: { vi: "Đây là một câu ngắn trong Đoạn trích 3, khi bà nghe cháu kể chuyện đã chỉ đường cho đám trẻ.", en: "This is a short sentence from Extract 3, when grandmother hears how her granddaughter showed the children the way." }, show: [] },
      { say: { vi: "Lời nói trực tiếp (direct speech) là chính xác những từ một người nói ra, được đánh dấu bằng dấu ngoặc kép (speech marks).", en: "Direct speech is the exact words a person says, marked by speech marks." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0]] }] },
      { say: { vi: "Phần còn lại của câu cho biết ai nói và nói như thế nào.", en: "The rest of the sentence tells us who speaks and how she says it." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[0, 1], [0, 2]] }] },
      { say: { vi: "Giọng của bà rất riêng, và lời của bà giúp hé lộ tính cách. Hãy đọc lại lời nói trực tiếp của bà trong Đoạn trích 3 và chú ý ba điều này. Em biết thêm gì về tính cách của bà?", en: "Grandmother's voice is very distinctive, and her words help to reveal her character. Read her direct speech in Extract 3 again and look for these three things. What do you learn about her character?" }, show: [{ calc: "the words she uses to refer to her granddaughter" }, { calc: "repeated words" }, { calc: "phrases that are similar to one another" }] }
    ]
  },
  // ---- 2.3 Growing up ----
  {
    book: "e8", unit: 2, sec: "2.3", at: 5, page: 48,
    title: { vi: "Language focus: động từ tường thuật", en: "Language focus: reporting verbs" },
    grid: { rows: [["Speech", "Reporting verb", "Speaker"], ["'Leave me alone,'", "he begged.", "weak or weary"], ["'Leave me alone!'", "he yelled.", "angry"], ["'Can I ask you to give me ten minutes alone?'", "he whispered.", "upset, or speaking in a low, threatening way"]], head: 1, hide: [[1, 2], [2, 2], [3, 2]] },
    steps: [
      { say: { vi: "Động từ tường thuật (reporting verb) diễn tả hành động nói. Chọn nó cẩn thận sẽ cho thấy thái độ và cảm xúc của nhân vật. Ví dụ, 'bellowed' gợi một người tự tin hoặc đang giận dữ.", en: "A reporting verb conveys the action of speaking. Choosing it carefully shows a character's attitude and feelings. For example, 'bellowed' may suggest a confident personality or an angry mood." }, show: [{ hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "'Begged': người nói có vẻ yếu ớt hoặc mệt mỏi.", en: "'Begged': the speaker seems weak or weary." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Vẫn những từ ấy, nhưng với 'yelled' và dấu chấm than thì người nói đang giận.", en: "The same words, but with 'yelled' and an exclamation mark the speaker is angry." }, show: [{ reveal: [[2, 2]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "'Whispered' có thể gợi hai cảm xúc khá khác nhau: người nói đang buồn, hoặc đang nói nhỏ với giọng đe doạ.", en: "'Whispered' could suggest two quite different feelings: the speaker may be upset, or he may be speaking in a low, threatening way." }, show: [{ reveal: [[3, 2]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Giờ hãy tìm bốn động từ tường thuật này trong Đoạn trích 5. Mỗi động từ gợi điều gì về người bán hàng và về người bà?", en: "Now find these four reporting verbs in Extract 5. What does each one suggest about the merchant and about grandmother?" }, show: [{ calc: "snarled   muttered   remarked   sang" }] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.3", at: 8, page: 49,
    title: { vi: "Hoạt động 4: nghĩa và hiệu quả của ngôn ngữ hình tượng", en: "Activity 4: the meaning and effect of figurative language" },
    grid: { rows: [["Example", "'… sensed a strange pride pour through her body.'"], ["Technique", "personification: the feeling of pride is compared to a liquid"], ["Key word", "'pour' suggests a large, fast-moving quantity"], ["Effect", "shows how much granddaughter has developed: positive emotions now move freely and quickly through her"]], head: 0, side: true, hide: [[1, 1], [2, 1], [3, 1]] },
    steps: [
      { say: { vi: "Bảng trong sách có hai cột: ví dụ về ngôn ngữ hình tượng, rồi nghĩa và hiệu quả của nó. Sách làm mẫu ví dụ đầu tiên, lấy từ đầu Đoạn trích 6.", en: "The book's table has two columns: an example of figurative language, then its meaning and effect. The book completes the first example, from the start of Extract 6." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Câu trả lời mẫu bắt đầu bằng việc gọi tên kỹ thuật và nói rõ hai thứ được đem so sánh.", en: "The model answer begins by naming the technique and saying which two things are compared." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0]] }] },
      { say: { vi: "Sau đó nó tập trung vào một từ, 'pour', và giải thích từ này gợi ra điều gì.", en: "Then it focuses on one word, 'pour', and explains what that word suggests." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Cuối cùng là hiệu quả đối với người đọc: ta thấy cô cháu đã thay đổi nhiều thế nào, từ một cô bé rụt rè.", en: "Last comes the effect on the reader: we see how much granddaughter has changed from a hesitant girl." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Giờ hãy chép bảng và làm tương tự với hai ví dụ còn lại trong sách: kỹ thuật, từ quan trọng, hiệu quả.", en: "Now copy the table and do the same for the other two examples in the book: technique, key word, effect." }, show: [{ calc: "technique  →  key word  →  effect" }] }
    ]
  },
  // ---- 2.4 Climbing the mountains alone ----
  {
    book: "e8", unit: 2, sec: "2.4", at: 1, page: 51,
    title: { vi: "Key words: thông tin hiển ngôn và hàm ẩn", en: "Key words: explicit and implicit information" },
    grid: { rows: [["Information", "What it is", "In Extract 7"], ["explicit", "ideas and details that a writer states directly", "We are told that grandmother has become old and weak."], ["implicit", "ideas and details that readers have to work out for themselves from the text", "'grandmother's body was cold': we work out that she has died."]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2]] },
    steps: [
      { say: { vi: "Nhà văn không nói hết mọi điều. Có thông tin được nói thẳng, có thông tin người đọc phải tự suy ra.", en: "Writers do not tell us everything. Some information is stated; some the reader has to work out." }, show: [] },
      { say: { vi: "Thông tin hiển ngôn (explicit information) là những ý và chi tiết mà nhà văn nói thẳng ra.", en: "Explicit information is the ideas and details that a writer states directly." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0]] }] },
      { say: { vi: "Ví dụ trong Đoạn trích 7: ngay câu đầu, ta được cho biết bà đã già và yếu hơn. Không cần đoán gì cả.", en: "An example in Extract 7: the very first sentence tells us directly that grandmother has become old and weak. Nothing has to be guessed." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 2]] }] },
      { say: { vi: "Thông tin hàm ẩn (implicit information) là những ý và chi tiết người đọc phải tự suy ra từ văn bản.", en: "Implicit information is the ideas and details that readers have to work out for themselves from the text." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Cuối Đoạn trích 7, nhà văn không hề viết rằng bà đã mất. Ta suy ra điều đó từ các chi tiết được đưa ra.", en: "At the end of Extract 7, the writer never writes that grandmother has died. We work it out from the details we are given." }, show: [{ reveal: [[2, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Khi đọc tiếp, hãy tự hỏi: điều gì được nói thẳng, và điều gì mình phải tự suy ra? Vì sao nhà văn để người đọc tự suy ra?", en: "As you read on, ask yourself: what is stated, and what do I have to work out? Why might a writer leave something for the reader to work out?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.4", at: 9, page: 54,
    title: { vi: "Hoạt động 6: lập dàn ý bài cảm nhận cá nhân", en: "Activity 6: planning a personal response" },
    grid: { rows: [["Personal response", "150 words"], ["could include", "what you enjoyed about the story"], ["could include", "how you reacted to what happened in the story"], ["could include", "the main point the writer was making about family life"], ["language", "formal standard English"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1]] },
    steps: [
      { say: { vi: "Bài cảm nhận cá nhân (personal response) giải thích quan điểm và ý kiến của chính em về câu chuyện. Sách gợi ý ba nội dung có thể đưa vào.", en: "A personal response explains your own views and opinions about the story. The book suggests three things it could include." }, show: [] },
      { say: { vi: "Hãy bắt đầu bằng điều em thích ở câu chuyện.", en: "Start with what you enjoyed about the story." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Rồi kể em đã phản ứng thế nào trước những gì xảy ra, và nêu ý chính mà nhà văn muốn nói về cuộc sống gia đình.", en: "Then say how you reacted to what happened, and what main point the writer was making about family life." }, show: [{ reveal: [[2, 1], [3, 1]] }, { hl: [[2, 1], [3, 1]] }] },
      { say: { vi: "Writing tip: trước khi viết, hãy nghĩ xem mình viết cho ai và vì sao. Điều đó quyết định ngôn ngữ nên trang trọng đến mức nào.", en: "Writing tip: before you write, think about who you are writing for and why. This decides how formal your language should be." }, show: [{ calc: "Who am I writing for?" }, { calc: "Why am I writing?" }, { calc: "→  How formal should my language be?" }] },
      { say: { vi: "Đây là một chủ đề nghiêm túc và thầy cô sẽ đọc bài, nên hãy dùng tiếng Anh chuẩn, trang trọng. Giờ em hãy viết bài cảm nhận của mình.", en: "This is a serious topic and your teacher will read it, so use formal standard English. Now write your own response." }, show: [{ reveal: [[4, 1]] }, { hl: [[4, 0], [4, 1]] }] }
    ]
  },
  // ---- 2.5 Celebrating grandparents ----
  {
    book: "e8", unit: 2, sec: "2.5", at: 4, page: 56,
    title: { vi: "Các chủ đề của 'Grandmother's Song'", en: "The themes of 'Grandmother's Song'" },
    grid: { rows: [["Theme", "In the story"], ["the power of touch", "the importance of human contact"], ["human growth", "a very fearful girl develops into a confident woman, with grandmother's encouragement"], ["the cycle of life", "one generation helps another; people are born, learn things and pass them on"], ["memory", "even when people die, they live on in our memories"], ["the wisdom of older people", "grandmother is a wise woman who knows exactly how to help"]], head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Một cách hiểu truyện là xét các chủ đề (theme) của nó. Chủ đề là vấn đề chính của một câu chuyện, cuốn sách, bộ phim hay bài thơ.", en: "One way to interpret a story is to consider its themes. A theme is the main subject of a story, book, film or poem." }, show: [] },
      { say: { vi: "Chủ đề then chốt ở đây là tầm quan trọng của sự tiếp xúc giữa người với người. Nhà văn gọi đó là 'the power of touch'.", en: "A key theme here is the importance of human contact. The writer calls it 'the power of touch'." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0]] }] },
      { say: { vi: "Sự trưởng thành của con người: cô cháu thay đổi từ đầu đến cuối truyện, nhờ sự khích lệ của bà.", en: "Human growth: the granddaughter changes from the start of the story to the end, with her grandmother's encouragement." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Vòng đời: cuộc sống có những khuôn mẫu lặp lại. Thế hệ này giúp thế hệ kia, rồi truyền lại những gì mình học được.", en: "The cycle of life: life has repeating patterns. One generation helps another, then passes on what it has learnt." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Hai chủ đề nữa: ký ức và sự khôn ngoan của người già. Câu chuyện đưa ra một cái nhìn rất tích cực về người lớn tuổi.", en: "Two more themes: memory, and the wisdom of older people. The story gives a very positive view of older people." }, show: [{ reveal: [[4, 1], [5, 1]] }, { hl: [[4, 0], [5, 0]] }] },
      { say: { vi: "Giờ hãy tìm một trích dẫn trong truyện cho mỗi chủ đề. Reading tip: dùng kỹ năng đọc quét (scan), tức đọc nhanh và tìm các từ khoá liên quan đến điều em cần.", en: "Now find a quotation from the story for each theme. Reading tip: scan the text. Read it quickly and search for key words connected to what you are trying to find." }, show: [{ calc: "scan  =  look through a text quickly to find particular details" }] }
    ]
  },
  {
    book: "e8", unit: 2, sec: "2.5", at: 9, page: 57,
    title: { vi: "Hoạt động 6: lập kế hoạch viết về một người thân lớn tuổi", en: "Activity 6: planning an account of an older relative" },
    grid: { rows: [["Stage", "What to do"], ["1  Notes", "plan what you want to say: a spider diagram, bullet points or a table"], ["2  Structure", "decide what order you will reveal the information in"], ["3  Layout", "choose features such as subheadings and pictures"], ["4  Language", "use standard English and formal language"], ["5  Writing", "write fluently in clear handwriting"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Nhiệm vụ: viết 200 từ kể một cách tích cực về một người thân lớn tuổi, cho những người lớn khác trong gia đình đọc. Sách đưa ra năm giai đoạn.", en: "The task: write a positive account of an older relative in 200 words, aimed at other adults in your family. The book sets out five stages." }, show: [] },
      { say: { vi: "Bắt đầu bằng việc ghi chú và lên kế hoạch điều em muốn nói. Sau đó quyết định thứ tự tiết lộ thông tin.", en: "Start by making notes and planning what you want to say. Then decide the order in which you will reveal the information." }, show: [{ reveal: [[1, 1], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Chọn cách trình bày phù hợp. Bài tiểu sử về người ông ở trang 57 dùng tiêu đề phụ cho mỗi phần.", en: "Choose suitable layout features. The biography of the grandfather on page 57 uses a subheading for each part." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Người đọc là người lớn, nên hãy dùng tiếng Anh chuẩn và ngôn ngữ trang trọng. Viết trôi chảy (fluently), nghĩa là mượt mà và dễ dàng, với chữ viết rõ ràng.", en: "Your readers are adults, so use standard English and formal language. Write fluently, which means smoothly and easily, in clear handwriting." }, show: [{ reveal: [[4, 1], [5, 1]] }, { hl: [[4, 0], [5, 0]] }] },
      { say: { vi: "Viết nháp xong, hãy đọc lại và tự hỏi ba câu này, rồi sửa bài cho tốt hơn.", en: "When you have drafted your text, read it through and ask these three questions. Then edit your work to improve it." }, show: [{ calc: "Is my structure clear and effective?" }, { calc: "Standard English, and the right level of formality?" }, { calc: "Are my grammar and punctuation accurate?" }] }
    ]
  },
  // ---- 2.6 Comparing texts ----
  {
    book: "e8", unit: 2, sec: "2.6", at: 6, page: 61,
    title: { vi: "Các quy ước của truyện dân gian", en: "The conventions of folk tales" },
    grid: { rows: [["About", "Convention of folk tales"], ["plot", "a simple storyline containing repeated events"], ["plot", "a journey"], ["plot", "a challenge or difficulty for the main character"], ["plot", "a happy ending"], ["setting", "a simple setting (often unnamed)"], ["characters", "characters who are either good or bad"], ["language", "simple words and phrases"], ["ideas", "themes about goodness, understanding and kindness"], ["ideas", "a lesson about life and/or human behaviour"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1]] },
    steps: [
      { say: { vi: "Thể loại (genre) là một kiểu văn bản, như phiêu lưu, hài, trinh thám hay khoa học viễn tưởng. Mỗi thể loại có quy ước (conventions) riêng: những 'luật' chung về cách dùng cốt truyện, nhân vật và ngôn ngữ.", en: "A genre is a particular type of text, such as adventure, comedy, crime or science fiction. Each genre has its conventions: the common 'rules' about how plot, characters and language are used." }, show: [] },
      { say: { vi: "'Grandmother's Song' thuộc thể loại truyện dân gian (folk tale). Sách liệt kê chín quy ước; ở đây chúng được xếp thành nhóm. Bốn quy ước đầu nói về cốt truyện.", en: "'Grandmother's Song' belongs to the genre of folk tales. The book lists nine conventions; here they are sorted into groups. Four of them are about the plot." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1]] }, { hl: [[1, 0], [2, 0], [3, 0], [4, 0]] }] },
      { say: { vi: "Bối cảnh đơn giản và thường không có tên. Nhân vật thì hoặc tốt hoặc xấu.", en: "The setting is simple and often unnamed. The characters are either good or bad." }, show: [{ reveal: [[5, 1], [6, 1]] }, { hl: [[5, 0], [6, 0]] }] },
      { say: { vi: "Ngôn ngữ đơn giản. Chủ đề xoay quanh lòng tốt, sự thấu hiểu và sự tử tế, và câu chuyện dạy một bài học về cuộc sống hoặc cách con người cư xử.", en: "The language is simple. The themes are about goodness, understanding and kindness, and the tale teaches a lesson about life or human behaviour." }, show: [{ reveal: [[7, 1], [8, 1], [9, 1]] }, { hl: [[7, 0], [8, 0], [9, 0]] }] },
      { say: { vi: "Em tìm được những quy ước nào trong số này ở 'Grandmother's Song'? Hãy đi lần lượt từng hàng và nêu dẫn chứng từ truyện.", en: "Which of these conventions can you find in 'Grandmother's Song'? Go down the list row by row and give evidence from the story." }, show: [] }
    ]
  }
);
