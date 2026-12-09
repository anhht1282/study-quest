// 📖 Book figures of Unit 5 "Heroes" (English Learner's Book 8, pages 120–147), rebuilt and played step by step.
// Rules and example sentences come from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 5.1 Defining heroes ----
  {
    book: "e8", unit: 5, sec: "5.1", at: 6, page: 124,
    title: { vi: "Liên từ kết hợp: xây dựng lập luận", en: "Coordinating conjunctions: building up an argument" },
    grid: { rows: [["Real heroes are always thinking about other people", "and", "they never do things for fame."], ["main clause", "coordinating conjunction", "main clause"]], head: 0, hide: [[1, 0], [1, 1], [1, 2]] },
    steps: [
      { say: { vi: "Liên từ là những từ nhỏ giúp tạo cấu trúc cho câu. Các liên từ kết hợp (coordinating conjunction) 'and', 'but', 'or' được dùng trong câu ghép. Đây là câu ví dụ của sách.", en: "Conjunctions are useful words that help to structure sentences. The coordinating conjunctions 'and', 'but' and 'or' are used in compound sentences. Here is the book's example." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Trước 'and' là một mệnh đề chính (main clause): tự nó đã có nghĩa trọn vẹn.", en: "Before 'and' there is a main clause: it makes sense on its own." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0]] }] },
      { say: { vi: "Sau 'and' là một mệnh đề chính thứ hai. Nó cũng có thể đứng riêng thành một câu.", en: "After 'and' there is a second main clause. It could also stand alone as a sentence." }, show: [{ reveal: [[1, 2]] }, { hl: [[0, 2]] }] },
      { say: { vi: "'And' là liên từ kết hợp nối hai mệnh đề. Trong văn nghị luận, nó nối các phần của lập luận lại, nhờ đó lập luận được xây dần lên.", en: "'And' is the coordinating conjunction that joins them. In an argument text, it joins parts of the argument together, so the argument builds up." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1], [1, 1]] }, { calc: "main clause + and / but / or + main clause" }] },
      { say: { vi: "Đến lượt em: tìm một liên từ kết hợp trong bài 'The age of false heroes'. Nó nối hai phần nào của lập luận?", en: "Now you try: find a coordinating conjunction in 'The age of false heroes'. Which two parts of the argument does it join?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.1", at: 6, page: 124,
    title: { vi: "Liên từ phụ thuộc: nêu một ý rồi bác bỏ nó", en: "Subordinating conjunctions: set up a view, then say it is wrong" },
    grid: { rows: [["People often think celebrities are good people,", "although", "there are many times when celebrities misbehave."], ["main clause", "subordinating conjunction", "subordinate clause"], ["Although", "celebrities can distract us for an hour,", "they contribute nothing to society."], ["subordinating conjunction", "subordinate clause", "main clause"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Một số liên từ phụ thuộc (subordinating conjunction) như 'although', 'while', 'despite' dùng để mở đầu một ý trái ngược. Trong ví dụ này, 'although' đứng giữa câu.", en: "Some subordinating conjunctions, such as 'although', 'while' and 'despite', are used to introduce a contradiction. In this example, 'although' is in the middle of the sentence." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Phần đầu là mệnh đề chính. Nó nêu ra một quan điểm: người nổi tiếng là người tốt.", en: "The first part is the main clause. It sets up a point of view: celebrities are good people." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0]] }] },
      { say: { vi: "'Although' nối một mệnh đề phụ (subordinate clause) vào mệnh đề chính. Mệnh đề phụ này cho thấy quan điểm vừa nêu là sai.", en: "'Although' joins a subordinate clause to the main clause. This clause suggests that the first view is wrong." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[0, 1], [0, 2]] }] },
      { say: { vi: "Liên từ phụ thuộc có thể đứng ở những vị trí khác nhau trong câu. Ở câu này 'Although' đứng đầu, nên mệnh đề phụ đi trước.", en: "A subordinating conjunction can be used in different positions in a sentence. Here 'Although' comes first, so the subordinate clause is at the start." }, show: [{ reveal: [[2, 0], [2, 1], [2, 2], [3, 0], [3, 1]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Mệnh đề chính đứng cuối câu. Nó nêu ý kiến thật của người viết: người nổi tiếng không đóng góp gì cho xã hội.", en: "The main clause comes last. It gives the writer's real opinion: celebrities contribute nothing to society." }, show: [{ reveal: [[3, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Đến lượt em: trong bài phản biện của em (Hoạt động 5), hãy dùng 'although' hoặc 'while' để nêu quan điểm của phía bên kia rồi đáp lại nó.", en: "Now you try: in your counter-argument (Activity 5), use 'although' or 'while' to set up the other side's view and then answer it." }, show: [] }
    ]
  },
  // ---- 5.2 Looking for Charlie ----
  {
    book: "e8", unit: 5, sec: "5.2", at: 5, page: 127,
    title: { vi: "Kết hợp các kĩ thuật để tạo hiệu quả tổng thể", en: "Combining techniques to create an overall impact" },
    graph: { x: [0, 10.6], y: [0, 5.2], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Nhà văn thường kết hợp nhiều đặc điểm để tạo hiệu quả. Có ba nhóm kĩ thuật cùng phối hợp với nhau.", en: "Writers often combine features to create effects. Three kinds of technique work together." }, show: [{ rect: { from: [0.2, 4], to: [3.5, 4.9], fill: "c", color: "c" } }, { note: { at: [1.85, 4.45], text: "figurative language" } }, { rect: { from: [3.75, 4], to: [6.85, 4.9], fill: "f", color: "f" } }, { note: { at: [5.3, 4.45], text: "punctuation choices" } }, { rect: { from: [7.1, 4], to: [10.4, 4.9], fill: "d", color: "d" } }, { note: { at: [8.75, 4.45], text: "sentence types" } }] },
      { say: { vi: "Cùng nhau, chúng tạo ra một tác động tổng thể (overall impact) lên người đọc.", en: "Together they create one overall impact on the reader." }, show: [{ arrow: { from: [1.85, 3.95], to: [4.3, 2.85], color: "a" } }, { arrow: { from: [5.3, 3.95], to: [5.3, 2.85], color: "a" } }, { arrow: { from: [8.75, 3.95], to: [6.3, 2.85], color: "a" } }, { rect: { from: [3.6, 1.9], to: [7, 2.8], fill: "b", color: "b" } }, { note: { at: [5.3, 2.35], text: "overall impact", big: true } }] },
      { say: { vi: "Ở Hoạt động 2, sách yêu cầu em xem xét năm điều trong đoạn 3 của Extract 1.", en: "In Activity 2, the book asks you to look at five things in paragraph 3 of Extract 1." }, show: [{ note: { at: [5.3, 1.15], text: "paragraph 3:" } }, { note: { at: [5.3, 0.7], text: "simile  ·  ellipsis  ·  lists  ·  commas  ·  sentence types" } }] },
      { say: { vi: "Đến lượt em: giải thích từng kĩ thuật làm gì, rồi nêu hiệu quả tổng thể mà sự kết hợp này tạo ra.", en: "Now you try: explain what each technique does, then explain the overall effect that the combination creates." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.2", at: 7, page: 129,
    title: { vi: "Writing tip: lồng trích dẫn vào câu văn của em", en: "Writing tip: embed quotations in your writing" },
    grid: { rows: [["Your point", "Tokyo at night confuses Adam."], ["Short, relevant quotation", "'suddenly felt completely disorientated'"], ["Embedded quotation", "In the neon streets, Adam 'suddenly felt completely disorientated'."]], head: 0, hide: [[1, 0], [1, 1], [2, 0], [2, 1]] },
    steps: [
      { say: { vi: "Khi dùng trích dẫn, hãy lồng (embed) nó vào bài viết. Bắt đầu từ ý em muốn nêu. Đây là một ý về Extract 1.", en: "When you use quotations, embed them in your writing. Start with the point you want to make. Here is a point about Extract 1." }, show: [{ hl: [[0, 1]] }] },
      { say: { vi: "Chọn một trích dẫn ngắn và đúng trọng tâm. Vài từ là đủ: đừng chép cả câu dài.", en: "Choose a short, relevant quotation. A few words are enough: do not copy long sentences." }, show: [{ reveal: [[1, 0], [1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Bây giờ đưa trích dẫn vào trong câu của chính em, đặt trong dấu ngoặc kép.", en: "Now include the quotation inside your own sentence, in quotation marks." }, show: [{ reveal: [[2, 0], [2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Kiểm tra: đọc to cả câu. Câu phải đúng ngữ pháp, như thể những từ được trích là lời của em.", en: "Check: read the whole sentence aloud. It must be grammatically correct, as if the quoted words were your own." }, show: [{ hl: [[2, 1]] }] },
      { say: { vi: "Đến lượt em: ở Hoạt động 5, hãy dùng một trích dẫn lồng ghép để chứng minh ý kiến của em về Adam.", en: "Now you try: in Activity 5, support your opinion of Adam with one embedded quotation." }, show: [] }
    ]
  },
  // ---- 5.3 Danger? ----
  {
    book: "e8", unit: 5, sec: "5.3", at: 1, page: 129,
    title: { vi: "Từ đệm và từ đánh dấu diễn ngôn", en: "Fillers and discourse markers" },
    grid: { rows: [["Key word", "What it is", "Examples"], ["filler", "a non-word or a phrase used to fill pauses in speech", "'er', 'um', 'you know'"], ["discourse marker", "a word used to separate speech into sections", "'right', 'so'"]], head: 1, hide: [[1, 1], [1, 2], [2, 1], [2, 2]] },
    steps: [
      { say: { vi: "Khi người ta nói chuyện ngoài đời, lời nói hiếm khi trôi chảy. Hai đặc điểm của lời nói thật có tên riêng.", en: "When people speak to each other in real life, it is rarely fluent. Two features of real speech have their own names." }, show: [{ hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Từ đệm (filler) lấp chỗ ngừng khi ta đang nghĩ. Nó có thể là một tiếng không phải từ, như 'er' hay 'um', hoặc một cụm từ như 'you know'.", en: "A filler fills a pause while the speaker thinks. It can be a non-word, such as 'er' or 'um', or a phrase such as 'you know'." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 1], [1, 2]] }] },
      { say: { vi: "Từ đánh dấu diễn ngôn (discourse marker) chia lời nói thành từng phần, ví dụ 'right' hoặc 'so'.", en: "A discourse marker separates speech into sections, for example 'right' or 'so'." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 1], [2, 2]] }] },
      { say: { vi: "Đến lượt em: cùng bạn nói chuyện về một thành phố cả hai đã đến hoặc muốn đến. Hãy chú ý cách mình nói. Có ai dùng từ đệm hay từ đánh dấu diễn ngôn không?", en: "Now you try: with a partner, talk about a city you have both visited or would like to visit. Focus on how you are speaking. Did either of you use fillers or discourse markers?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.3", at: 3, page: 130,
    title: { vi: "Chính tả mô phỏng âm: từ lời người đàn ông sang tiếng Anh chuẩn", en: "Phonetic spelling: from the man's speech to standard English" },
    grid: { rows: [["Chor,", "wa'choo", "wan?"], ["Sure,", "what do you", "want?"]], head: 0, hide: [[1, 0], [1, 1], [1, 2]] },
    steps: [
      { say: { vi: "Nhà văn dùng chính tả mô phỏng âm (phonetic spelling): viết từ đúng như cách nó được phát âm. Nhờ đó ta nghe được cách người đàn ông nói. Hãy đọc to dòng này.", en: "The writer uses phonetic spelling: spelling words as they sound. It shows the way the man pronounces words and phrases. Say this line out loud." }, show: [{ hl: [[0, 0], [0, 1], [0, 2]] }] },
      { say: { vi: "'Chor' là cách người đàn ông nói từ 'Sure'.", en: "'Chor' is the way the man says 'Sure'." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0], [1, 0]] }] },
      { say: { vi: "'wa'choo' là ba từ nói dính vào nhau: 'what do you'.", en: "'wa'choo' is three words run together: 'what do you'." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "'wan' là 'want' bị mất chữ cái cuối. Bỏ bớt chữ cái trong từ gọi là lược âm (elision).", en: "'wan' is 'want' without its last letter. Missing out letters from words is called elision." }, show: [{ reveal: [[1, 2]] }, { hl: [[0, 2], [1, 2]] }, { calc: "standard English:  Sure, what do you want?" }] },
      { say: { vi: "Đến lượt em: chuyển những câu thoại khác của người đàn ông sang tiếng Anh chuẩn. Để dễ hơn, hãy bắt đầu bằng cách đọc to các từ.", en: "Now you try: translate the man's other lines into standard English. To help you, start by saying the words out loud." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.3", at: 6, page: 132,
    title: { vi: "Cấu trúc 'căng thẳng rồi giải toả'", en: "The 'tension-and-release' structure" },
    graph: { x: [0, 10.6], y: [0, 5.4], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Nhà văn dựng Extract 4 theo ba giai đoạn. Thứ nhất: tạo ra căng thẳng (tension).", en: "The writer structures Extract 4 in three stages. First: creating tension." }, show: [{ seg: { from: [0.6, 0.8], to: [10.2, 0.8], color: "h", width: 1.5 } }, { note: { at: [5.4, 0.4], text: "the extract, from beginning to end", color: "h" } }, { curve: { pts: [[0.8, 1.1], [1.6, 1.3], [2.6, 1.8]], color: "b" } }, { note: { at: [1.6, 2.3], text: "1  create tension", color: "b" } }] },
      { say: { vi: "Thứ hai: đẩy căng thẳng lên, cao dần và cao dần.", en: "Second: building the tension, higher and higher." }, show: [{ curve: { pts: [[2.6, 1.8], [4, 2.5], [5.4, 3.4], [6.6, 4.2], [7.4, 4.5]], color: "b" } }, { note: { at: [4.2, 3.7], text: "2  build it", color: "b" } }] },
      { say: { vi: "Thứ ba: giải toả căng thẳng đó.", en: "Third: releasing that tension." }, show: [{ curve: { pts: [[7.4, 4.5], [8, 3.6], [8.6, 2.2], [9.3, 1.4], [10, 1.2]], color: "c" } }, { note: { at: [8.7, 3.8], text: "3  release it", anchor: "start", color: "c" } }] },
      { say: { vi: "Đây là cấu trúc 'tension-and-release'. Đến lượt em: tìm những dòng mà căng thẳng được đẩy lên và những dòng mà nó được giải toả. Cấu trúc này tác động thế nào đến người đọc?", en: "This is a 'tension-and-release' structure. Now you try: identify the lines where the tension is built up and the lines where it is released. What effect does this structure have on the reader?" }, show: [{ note: { at: [3.4, 4.95], text: "tension-and-release", big: true } }] }
    ]
  },
  // ---- 5.4 Young heroes ----
  {
    book: "e8", unit: 5, sec: "5.4", at: 7, page: 136,
    title: { vi: "Văn bản lời khuyên: câu mệnh lệnh", en: "Advice texts: imperative sentences" },
    grid: { rows: [["Give", "young carers extra time to do their homework."], ["imperative verb", "what the reader should do"]], head: 0, hide: [[1, 0], [1, 1]] },
    steps: [
      { say: { vi: "Người ta đọc văn bản lời khuyên vì muốn được chỉ dẫn cách làm một việc. Vì vậy lời khuyên phải đơn giản, rõ ràng. Hãy xem ví dụ của sách.", en: "People read advice texts because they want guidance on how to do something. So the advice must be written simply and clearly. Look at the book's example." }, show: [] },
      { say: { vi: "Câu bắt đầu ngay bằng động từ 'Give', không có chủ ngữ như 'you' đứng trước. Đây là động từ ở thể mệnh lệnh (imperative verb).", en: "The sentence starts with the verb 'Give'. There is no subject such as 'you' before it. This is an imperative verb." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0], [1, 0]] }] },
      { say: { vi: "Phần còn lại của câu nói chính xác phải làm gì. Câu mệnh lệnh đưa ra chỉ dẫn rõ ràng, không để người đọc phải phân vân.", en: "The rest of the sentence says exactly what to do. An imperative sentence gives a clear instruction and leaves no room for doubt." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Đến lượt em: đọc lại bài 'Supporting young carers' và tìm các động từ mệnh lệnh mở đầu những lời khuyên.", en: "Now you try: look again at 'Supporting young carers' and find the imperative verbs that begin pieces of advice." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.4", at: 7, page: 137,
    title: { vi: "Văn bản lời khuyên: động từ khuyết thiếu cho biết mức độ cần thiết", en: "Advice texts: modal verbs show how necessary something is" },
    grid: { rows: [["Example from the book", "Modal verb", "What it tells the reader"], ["You must help a young carer cope with school.", "must", "The advice has to be followed."], ["Teachers should be aware that young carers may get tired easily.", "should", "Less forceful: a reminder."], ["… young carers may get tired easily.", "may", "A possibility, not a certainty."]], head: 1, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Người đọc lời khuyên còn cần biết điều gì là bắt buộc, điều gì chỉ là nên làm. Động từ khuyết thiếu (modal verb) cho biết điều đó. Có chín động từ khuyết thiếu.", en: "Readers of advice also need to know whether something is essential or just preferable. Modal verbs are useful for this. There are nine of them." }, show: [{ calc: "can · may · must · shall · will · could · might · should · would" }] },
      { say: { vi: "'Must' cho thấy rõ lời khuyên này phải được làm theo.", en: "'Must' makes it clear that the advice has to be followed." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 1], [1, 2]] }] },
      { say: { vi: "'Should' nhẹ hơn, như thể người viết chỉ nhắc nhở người đọc.", en: "'Should' is less forceful, as if the writer is simply reminding the reader." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 1], [2, 2]] }] },
      { say: { vi: "Cũng trong câu đó, 'may' cho thấy việc người chăm sóc trẻ dễ mệt là một khả năng, không phải điều chắc chắn.", en: "In the same sentence, 'may' shows that it is a possibility, not a certainty, that young carers tire easily." }, show: [{ reveal: [[3, 0], [3, 1], [3, 2]] }, { hl: [[3, 1], [3, 2]] }] },
      { say: { vi: "Đến lượt em: trong văn bản lời khuyên cho người chăm sóc trẻ (Hoạt động 5), lời khuyên nào là bắt buộc và lời khuyên nào chỉ là nên làm? Hãy chọn động từ khuyết thiếu cho phù hợp.", en: "Now you try: in your advice text for young carers (Activity 5), which advice is essential and which is just preferable? Choose your modal verbs to match." }, show: [] }
    ]
  },
  // ---- 5.5 Superheroes ----
  {
    book: "e8", unit: 5, sec: "5.5", at: 8, page: 142,
    title: { vi: "Bản phác thảo nhân vật và cốt truyện: mẫu 'Enviros'", en: "An outline of characters and plot: the 'Enviros' model" },
    grid: { rows: [["An outline tells us …", "In the 'Enviros' outline"], ["who the hero is", "Chun-hei, a bored schoolgirl in a small town"], ["where her power comes from", "a special gemstone, given to her as a baby"], ["her superpowers", "predicting disaster, speed, strength, flying"], ["the supervillain", "Ron Punch, a corporation boss, known as Arco"], ["the supervillain's plan", "to sell the world's resources, then destroy Earth"]], head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Trước khi viết kịch bản, người viết đưa ra một bản phác thảo (outline) về nhân vật và cốt truyện, để hãng phim biết câu chuyện nói về điều gì. Bản phác thảo 'Enviros' mở đầu bằng người hùng trong cuộc sống thường ngày.", en: "Before scriptwriters begin writing, they provide an outline of the characters and plot, so that film companies know what the story will be about. The 'Enviros' outline starts with the hero in her ordinary life." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0], [1, 1]] }] },
      { say: { vi: "Tiếp theo, nó cho biết sức mạnh của cô đến từ đâu.", en: "Next, it explains where her power comes from." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Rồi nó liệt kê các siêu năng lực. Kĩ năng chính của cô là dự đoán thảm hoạ.", en: "Then it lists her superpowers. Her main skill is predicting disaster." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0], [3, 1]] }] },
      { say: { vi: "Cuối cùng là thử thách lớn nhất: tên siêu phản diện (supervillain) và kế hoạch của hắn.", en: "Last comes her biggest challenge: the supervillain and his plan." }, show: [{ reveal: [[4, 1], [5, 1]] }, { hl: [[4, 0], [4, 1], [5, 0], [5, 1]] }] },
      { say: { vi: "Đến lượt em: dùng ví dụ này làm mẫu, viết bản phác thảo ý tưởng của em cho câu chuyện về 'Jewel' hoặc 'Chakra'.", en: "Now you try: using this example as a model, write an outline of your ideas for a story about 'Jewel' or 'Chakra'." }, show: [] }
    ]
  },
  // ---- 5.6 Scripting stories ----
  {
    book: "e8", unit: 5, sec: "5.6", at: 2, page: 143,
    title: { vi: "Bốn kiểu cảnh quay trong kịch bản 'Enviros'", en: "Four kinds of shot in the 'Enviros' film script" },
    graph: { x: [0, 10.6], y: [0, 6.4], plain: true, equal: true, h: 326 },
    steps: [
      { say: { vi: "Phim là một hình thức rất thiên về hình ảnh: câu chuyện được kể bằng những gì máy quay cho thấy. Vì vậy kịch bản phim gọi tên từng kiểu cảnh quay. Establishing shot là hình ảnh đầu tiên của một chuỗi cảnh, cho người xem biết cảnh diễn ra ở đâu. Trong 'Enviros', đó là bên ngoài một ngôi trường lớn.", en: "Film is a very visual format: the story is told by the images that the camera shows. So a film script names each kind of shot. An establishing shot is the first image in a sequence. It shows the viewer where the scene is taking place. In 'Enviros', it is the outside of a large school." }, show: [{ rect: { from: [0.4, 3.8], to: [5, 6.2], color: "a" } }, { seg: { from: [0.7, 4.1], to: [4.7, 4.1], color: "h", width: 1.5 } }, { rect: { from: [1.6, 4.1], to: [3.8, 5.2], fill: "f", color: "a" } }, { poly: { pts: [[1.4, 5.2], [2.7, 5.9], [4, 5.2]], fill: "b", color: "a" } }, { rect: { from: [2.5, 4.1], to: [2.9, 4.7], fill: "a", solid: true, color: "a" } }, { rect: { from: [1.85, 4.5], to: [2.2, 4.85], fill: "#ffffff", solid: true, color: "a" } }, { rect: { from: [3.2, 4.5], to: [3.55, 4.85], fill: "#ffffff", solid: true, color: "a" } }, { note: { at: [2.7, 3.45], text: "establishing shot" } }] },
      { say: { vi: "Close-up shot là hình ảnh tập trung thật gần vào một phần nhỏ của cảnh. Trong kịch bản: Chun-hei ngồi sau bàn, trông mệt mỏi.", en: "A close-up shot is an image focusing closely on a small part of a scene. In the script: Chun-hei sitting behind a desk, looking tired." }, show: [{ rect: { from: [5.6, 3.8], to: [10.2, 6.2], color: "a" } }, { circle: { at: [7.9, 5], r: 0.95, fill: "f", color: "a" } }, { circle: { at: [7.55, 5.2], r: 0.09, fill: "a", solid: true, color: "a" } }, { circle: { at: [8.25, 5.2], r: 0.09, fill: "a", solid: true, color: "a" } }, { seg: { from: [7.65, 4.55], to: [8.15, 4.55], color: "a", width: 2 } }, { note: { at: [7.9, 3.45], text: "close-up shot" } }] },
      { say: { vi: "Interior shot là hình ảnh cho thấy bên trong một toà nhà. Trong kịch bản (trang 144): nhà thể chất vắng người.", en: "An interior shot is an image showing the inside of a building. In the script (page 144): the empty sports hall." }, show: [{ rect: { from: [0.4, 0.8], to: [5, 3.2], color: "a" } }, { rect: { from: [1.5, 1.5], to: [3.9, 2.6], fill: "g", color: "h" } }, { seg: { from: [0.4, 0.8], to: [1.5, 1.5], color: "h", width: 1.5 } }, { seg: { from: [5, 0.8], to: [3.9, 1.5], color: "h", width: 1.5 } }, { seg: { from: [0.4, 3.2], to: [1.5, 2.6], color: "h", width: 1.5 } }, { seg: { from: [5, 3.2], to: [3.9, 2.6], color: "h", width: 1.5 } }, { note: { at: [2.7, 0.45], text: "interior shot" } }] },
      { say: { vi: "Exterior shot là hình ảnh cho thấy bên ngoài một toà nhà. Trong kịch bản: ngôi trường nhìn từ trên cao.", en: "An exterior shot is an image showing the outside of a building. In the script: the school from above." }, show: [{ rect: { from: [5.6, 0.8], to: [10.2, 3.2], color: "a" } }, { seg: { from: [5.9, 1.1], to: [9.9, 1.1], color: "h", width: 1.5 } }, { rect: { from: [6.5, 1.1], to: [8.3, 2.2], fill: "f", color: "a" } }, { rect: { from: [8.3, 1.1], to: [9.3, 1.8], fill: "f", color: "a" } }, { circle: { at: [9.5, 2.75], r: 0.22, fill: "f", solid: true, color: "f" } }, { note: { at: [7.9, 0.45], text: "exterior shot" } }] },
      { say: { vi: "Đến lượt em: tìm bốn thuật ngữ này trong kịch bản (trang 143–144). Vì sao người viết dùng từ vựng điện ảnh, và nó tạo hiệu quả gì?", en: "Now you try: find these four terms in the script (pages 143–144). Why does the writer use film-making vocabulary, and what effect does it have?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 5, sec: "5.6", at: 7, page: 146,
    title: { vi: "Lên kế hoạch cho một cảnh phim bằng storyboard", en: "Planning a film scene with a storyboard" },
    graph: { x: [0, 10.6], y: [0, 3.6], plain: true, equal: true, h: 190 },
    steps: [
      { say: { vi: "Trước khi viết kịch bản, hãy lên kế hoạch cho câu chuyện. Một cách là vẽ storyboard: một chuỗi hình vẽ cho thấy thứ tự dự định của các sự kiện trong truyện.", en: "Before you draft your script, plan the story. One way is to draw a storyboard: a series of drawings showing the planned order of events in a story." }, show: [{ rect: { from: [0.3, 1.3], to: [2.5, 3.1], color: "a" } }, { rect: { from: [2.9, 1.3], to: [5.1, 3.1], color: "a" } }, { rect: { from: [5.5, 1.3], to: [7.7, 3.1], color: "a" } }, { rect: { from: [8.1, 1.3], to: [10.3, 3.1], color: "a" } }, { arrow: { from: [2.52, 2.2], to: [2.88, 2.2] } }, { arrow: { from: [5.12, 2.2], to: [5.48, 2.2] } }, { arrow: { from: [7.72, 2.2], to: [8.08, 2.2] } }] },
      { say: { vi: "Mỗi ô cho thấy một thời điểm then chốt của cốt truyện: một trong những 'khối' lớn của câu chuyện.", en: "Each box in your storyboard should show a key moment in the plot: one of the big 'blocks' of the story." }, show: [{ note: { at: [1.4, 0.9], text: "key moment 1" } }, { note: { at: [4, 0.9], text: "key moment 2" } }, { note: { at: [6.6, 0.9], text: "key moment 3" } }, { note: { at: [9.2, 0.9], text: "key moment 4" } }] },
      { say: { vi: "Em không cần dành nhiều thời gian cho việc này. Vài nét phác nhanh là đủ: đây chỉ là cách nhanh để hình dung ý tưởng của em.", en: "You do not have to spend a lot of time on this. A quick sketch is enough: it is just a quick way of visualising your ideas." }, show: [{ circle: { at: [1.4, 2.65], r: 0.18, color: "b" } }, { seg: { from: [1.4, 2.47], to: [1.4, 1.95], color: "b", width: 2 } }, { seg: { from: [1.4, 1.95], to: [1.15, 1.5], color: "b", width: 2 } }, { seg: { from: [1.4, 1.95], to: [1.65, 1.5], color: "b", width: 2 } }, { seg: { from: [1.1, 2.3], to: [1.7, 2.3], color: "b", width: 2 } }] },
      { say: { vi: "Cách thứ hai là viết một danh sách gạch đầu dòng các sự kiện chính. Sau đó mới viết nháp kịch bản, với phần mô tả rõ ràng và chi tiết.", en: "The other way to plan is to write a bullet-point list of the main events. Then draft your script, making sure the descriptions are clear and detailed." }, show: [{ calc: "plan:  a storyboard  or  a bullet-point list of the main events" }, { calc: "then:  draft your script (150 words)" }] },
      { say: { vi: "Đến lượt em: chọn một thời điểm then chốt trong phim về 'Jewel' hoặc 'Chakra', ví dụ lúc quá khứ của nhân vật được hé lộ, hoặc một trận đấu kịch tính với siêu phản diện. Hãy lên kế hoạch rồi viết cảnh đó.", en: "Now you try: choose a key moment in a film about 'Jewel' or 'Chakra', such as the point when the character's backstory is revealed, or a dramatic battle with a supervillain. Plan it, then write the scene." }, show: [] }
    ]
  }
);
