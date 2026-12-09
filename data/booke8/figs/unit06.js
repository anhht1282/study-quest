// 📖 Book figures of Unit 6 "Monsters" (English Learner's Book 8, pages 148–173), rebuilt and played step by step.
// Rules and example sentences come from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 6.1 A modern monster ----
  {
    book: "e8", unit: 6, sec: "6.1", at: 4, page: 150,
    title: { vi: "Reading tip: tìm ý chính trong một văn bản", en: "Reading tip: finding the main points in a text" },
    graph: { x: [0, 10.6], y: [0, 6.2], plain: true, equal: true, h: 316 },
    steps: [
      { say: { vi: "Khi tìm ý chính, luôn giữ yêu cầu của đề bài trong đầu: em đang tìm thông tin gì?", en: "When you look for the main points, always keep the task focus in mind: what information are you looking for?" }, show: [{ rect: { from: [2, 5.2], to: [8.6, 6], fill: "c", color: "c" } }, { note: { at: [5.3, 5.6], text: "1  Keep the task focus in mind." } }] },
      { say: { vi: "Đọc lướt (scan) từng đoạn một.", en: "Scan each paragraph in turn." }, show: [{ arrow: { from: [5.3, 5.15], to: [5.3, 4.75], color: "a" } }, { rect: { from: [2, 3.9], to: [8.6, 4.7], fill: "c", color: "c" } }, { note: { at: [5.3, 4.3], text: "2  Scan each paragraph." } }] },
      { say: { vi: "Trong mỗi đoạn, tách ý chính ra khỏi những ý kém quan trọng hơn.", en: "In each paragraph, distinguish the main point from those that are less important." }, show: [{ arrow: { from: [5.3, 3.85], to: [5.3, 3.45], color: "a" } }, { rect: { from: [2, 2.2], to: [8.6, 3.4], fill: "f", color: "f" } }, { note: { at: [5.3, 3], text: "3  Distinguish the main point" } }, { note: { at: [5.3, 2.6], text: "from the less important ones." } }] },
      { say: { vi: "Nếu được, gạch chân hoặc tô sáng các ý chính. Hoặc ghi lại từng ý bằng một danh sách hay một bảng.", en: "Underline or highlight the main points if possible. Alternatively, make notes of each point using a list or a table." }, show: [{ arrow: { from: [5.3, 2.15], to: [5.3, 1.65], color: "a" } }, { rect: { from: [2, 0.4], to: [8.6, 1.6], fill: "b", color: "b" } }, { note: { at: [5.3, 1.2], text: "4  Underline or highlight them," } }, { note: { at: [5.3, 0.8], text: "or make notes in a list or a table." } }] },
      { say: { vi: "Đến lượt em: dùng cách này với Extract 1. Liệt kê những thông tin chính về ngoại hình và hành vi của Chupacabra trong các lần được nhìn thấy khác nhau.", en: "Now you try: use this method on Extract 1. List the main pieces of information about the appearance and behaviour of Chupacabra in the different sightings." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.1", at: 8, page: 151,
    title: { vi: "Ngôn ngữ biểu cảm: từ câu bình thường đến câu kịch tính", en: "Emotive language: from a plain sentence to a dramatic one" },
    grid: { rows: [["The creature", "used its claws to attack", "the sheep."], ["The menacing creature", "slashed at", "the terrified sheep with its razor-sharp claws."], ["adjective: menacing", "strong verb: slashed", "adjectives: terrified, razor-sharp"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]] },
    steps: [
      { say: { vi: "Ngôn ngữ biểu cảm (emotive language) là những từ ngữ nhằm tạo phản ứng cảm xúc ở người đọc, ví dụ sốc, giận dữ hay kinh hãi. Câu thứ nhất của sách tả hành động một cách bình thường.", en: "Emotive language means words and phrases intended to produce an emotional response in readers, for example shock, anger or terror. The book's first sentence describes the action in a straightforward way." }, show: [{ hl: [[0, 0], [0, 1], [0, 2]] }] },
      { say: { vi: "Câu thứ hai kể cùng sự việc đó, nhưng kịch tính hơn nhiều.", en: "The second sentence tells the same event, but it is much more dramatic." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2]] }, { hl: [[1, 0], [1, 1], [1, 2]] }] },
      { say: { vi: "Động từ đã đổi: 'used its claws to attack' thành động từ mạnh 'slashed at'.", en: "The verb has changed: 'used its claws to attack' becomes the strong verb 'slashed at'." }, show: [{ reveal: [[2, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Các tính từ mạnh được thêm vào: con vật thì 'menacing', con cừu thì 'terrified', móng vuốt thì 'razor-sharp'.", en: "Strong adjectives have been added: the creature is 'menacing', the sheep is 'terrified' and the claws are 'razor-sharp'." }, show: [{ reveal: [[2, 0], [2, 2]] }, { hl: [[1, 0], [1, 2]] }] },
      { say: { vi: "Những lựa chọn này kéo người đọc vào cảnh tượng, khiến họ cảm thấy nỗi kinh hoàng và sợ hãi. Đến lượt em: lời kể của nhân chứng ở Chile dùng ngôn ngữ biểu cảm. Những từ ngữ của người nói tác động thế nào đến người đọc?", en: "These choices draw the reader into the scene and make them feel the horror and fear. Now you try: the eyewitness account from Chile is written in emotive language. What is the overall impact on the reader of the words the speaker uses?" }, show: [] }
    ]
  },
  // ---- 6.2 Fear of monsters ----
  {
    book: "e8", unit: 6, sec: "6.2", at: 7, page: 155,
    title: { vi: "Từ ghi chú đến tờ rơi: chọn lọc, sắp xếp, tạo cấu trúc", en: "From notes to a leaflet: choose, order, structure" },
    graph: { x: [0, 10.6], y: [0, 5.4], plain: true, equal: true, h: 277 },
    steps: [
      { say: { vi: "Em có các ghi chú từ việc tìm hiểu và một bài báo. Em dùng được thông tin trong đó, nhưng phải viết lại cho phù hợp.", en: "You have the notes from your research and the article. You can use this information, but you will need to rewrite it in a suitable way." }, show: [{ rect: { from: [0.2, 3.9], to: [3, 5.1], fill: "f", color: "f" } }, { note: { at: [1.6, 4.7], text: "your notes" } }, { note: { at: [1.6, 4.3], text: "+ the article" } }] },
      { say: { vi: "Một số thông tin có thể không hữu ích cho người đọc hoặc mục đích của em. Hãy đọc hết và xác định phần nào hữu ích nhất cho người đọc: những phụ huynh đang lo lắng cho con.", en: "Some of the information may not be useful for your audience or purpose. Read it all through and work out which bits will be most useful for your audience: parents who may be concerned about their children." }, show: [{ arrow: { from: [3.05, 4.5], to: [3.65, 4.5], color: "a" } }, { rect: { from: [3.7, 3.9], to: [6.9, 5.1], fill: "c", color: "c" } }, { note: { at: [5.3, 4.7], text: "most useful for" } }, { note: { at: [5.3, 4.3], text: "your audience?" } }] },
      { say: { vi: "Rồi lên cấu trúc cho tờ rơi: nghĩ xem nội dung nên theo thứ tự nào.", en: "Then plan a structure for your leaflet: think about the order of your content." }, show: [{ arrow: { from: [6.95, 4.5], to: [7.55, 4.5], color: "a" } }, { rect: { from: [7.6, 3.9], to: [10.4, 5.1], fill: "d", color: "d" } }, { note: { at: [9, 4.5], text: "plan the order" } }] },
      { say: { vi: "Phần lớn tờ rơi lời khuyên mở đầu bằng thông tin chung, rồi mới chuyển sang lời khuyên cụ thể.", en: "Most advice leaflets start by giving general information before moving on to specific advice." }, show: [{ note: { at: [5.3, 3], text: "a leaflet, from start to end", color: "h" } }, { rect: { from: [1, 1.5], to: [4.9, 2.5], fill: "g", color: "g" } }, { note: { at: [2.95, 2], text: "general information" } }, { arrow: { from: [4.95, 2], to: [5.65, 2] } }, { rect: { from: [5.7, 1.5], to: [9.6, 2.5], fill: "e", color: "e" } }, { note: { at: [7.65, 2], text: "specific advice" } }] },
      { say: { vi: "Chia thông tin thành các phần riêng, mỗi phần có tiêu đề phụ (subheading): cách này giúp người đọc. Đến lượt em: đọc lại các ghi chú ở Hoạt động 4. Ghi chú nào hữu ích nhất cho phụ huynh?", en: "Break the information into separate sections using subheadings: this will help your reader. Now you try: read through the notes in Activity 4. Which will be most useful for parents?" }, show: [{ note: { at: [5.3, 0.8], text: "separate sections, each with a subheading" } }] }
    ]
  },
  // ---- 6.3 The giant ----
  {
    book: "e8", unit: 6, sec: "6.3", at: 1, page: 156,
    title: { vi: "Đặc điểm của truyện ngụ ngôn", en: "The features of a fable" },
    grid: { rows: [["Form", "a short prose text"], ["Style", "simple"], ["Purpose", "to entertain, but also to teach a moral lesson"], ["Readers", "children, but the deeper ideas appeal to older readers too"], ["Characters", "usually only two or three; they may be named for what they are (King, Wolf)"], ["Fantasy", "monsters or talking animals"], ["Ending", "usually happy; it reveals the moral message"]], head: 0, side: true, hide: [[0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] },
    steps: [
      { say: { vi: "Truyện ngụ ngôn (fable) là một truyện ngắn nhằm dạy một bài học đạo đức. Truyện ngụ ngôn thường có một số hoặc tất cả các đặc điểm sau. Trước hết: đó là văn xuôi ngắn, viết theo lối giản dị.", en: "A fable is a short story designed to teach a moral lesson. Fables often contain some or all of these features. First: they are short prose texts, written in a simple style." }, show: [{ reveal: [[0, 1], [1, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Truyện được viết để giải trí, nhưng cũng chứa một bài học đạo đức.", en: "They are written to entertain, but they also contain a moral lesson." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Truyện viết cho trẻ em, nhưng những ý sâu xa trong đó cũng hấp dẫn người đọc lớn tuổi hơn.", en: "They are written for children, but the deeper ideas in them appeal to older readers too." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Thường chỉ có hai hoặc ba nhân vật. Nhân vật có thể được gọi theo chính con người hay con vật đó, như King hoặc Wolf. Truyện có yếu tố kì ảo, như quái vật hay con vật biết nói (trang 157).", en: "There are usually only two or three characters. They may be named for what they are, for example King or Wolf. Fables contain fantasy elements, such as monsters or talking animals (page 157)." }, show: [{ reveal: [[4, 1], [5, 1]] }, { hl: [[4, 1], [5, 1]] }] },
      { say: { vi: "Truyện thường kết thúc có hậu, và phần kết hé lộ thông điệp đạo đức. Lưu ý: thể loại chỉ là cách phân loại lỏng, nên đừng mong truyện nào cũng có đủ mọi đặc điểm.", en: "The story usually has a happy ending, and the ending reveals the moral message. Remember that genres are loose classifications, so do not expect every single feature to appear in a story." }, show: [{ reveal: [[6, 1]] }, { hl: [[6, 1]] }] },
      { say: { vi: "Đến lượt em: đọc Extract 1 của 'The Selfish Giant'. Đến lúc này em nhận ra những đặc điểm nào của truyện ngụ ngôn?", en: "Now you try: read Extract 1 of 'The Selfish Giant'. Which features of fables can you identify so far?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.3", at: 5, page: 158,
    title: { vi: "Hai thuật ngữ về nhân vật: antagonist và eponymous character", en: "Two words for a character: antagonist and eponymous character" },
    grid: { rows: [["Key word", "What it means"], ["antagonist", "a character who creates problems in a story; a 'bad' character who stands in the way of the hero"], ["eponymous character", "the character whose name is in the title of the story"]], head: 1, hide: [[1, 1], [2, 1]] },
    steps: [
      { say: { vi: "Có hai thuật ngữ để nói về vai trò của một nhân vật trong truyện.", en: "Here are two terms for the part a character plays in a story." }, show: [{ hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Nhân vật phản diện (antagonist) là nhân vật gây ra rắc rối trong truyện: một nhân vật 'xấu' cản đường người hùng.", en: "An antagonist is a character who creates problems in a story: a 'bad' character who stands in the way of the hero." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Eponymous character là nhân vật có tên nằm trong nhan đề của truyện.", en: "The eponymous character is the character whose name is in the title of the story." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Trong 'The Selfish Giant', cả hai đều là một nhân vật: Người Khổng Lồ, một hình tượng quái vật.", en: "In 'The Selfish Giant', both are the same character: the Giant, a monster figure." }, show: [{ hl: [[1, 0], [2, 0]] }, { calc: "in 'The Selfish Giant':  antagonist = eponymous character = the Giant" }] },
      { say: { vi: "Đến lượt em: viết một đoạn văn giải thích cách dùng từ, lời thoại và lời tả của người kể chuyện khắc hoạ nhân vật này như thế nào.", en: "Now you try: write a paragraph explaining how word choice, dialogue and the narrator's descriptions are used to present this character." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.3", at: 9, page: 159,
    title: { vi: "Từ nối chỉ thời gian giúp người đọc theo dõi câu chuyện", en: "Time connectives help the reader follow the story" },
    grid: { rows: [["Then", "the Spring came"], ["time connective", "the event that happens next"]], head: 0, hide: [[1, 0], [1, 1]] },
    steps: [
      { say: { vi: "Người đọc nhỏ tuổi cần hiểu điều gì đang xảy ra trong cốt truyện và xảy ra khi nào. Từ nối chỉ thời gian (time connective) là từ hoặc cụm từ cho thấy các sự kiện được sắp xếp và nối với nhau theo thời gian.", en: "Young readers need to understand what is happening in the plot and when it happens. A time connective is a word or phrase used to show how events in a story are sequenced and linked by time." }, show: [{ calc: "time connectives:  then · next · before · after" }] },
      { say: { vi: "Extract 2 mở đầu bằng những từ này. Từ đầu tiên là một từ nối chỉ thời gian.", en: "Extract 2 opens with these words. The first word is a time connective." }, show: [{ reveal: [[1, 0]] }, { hl: [[0, 0], [1, 0]] }] },
      { say: { vi: "Nó nối sự kiện mới với những gì đã xảy ra trước đó: Người Khổng Lồ xây bức tường, rồi mùa xuân đến.", en: "It links the new event to what happened before: the Giant built his wall, and then the Spring came." }, show: [{ reveal: [[1, 1]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Đến lượt em: xem cách mở đầu các câu trong Extract 2. Bao nhiêu câu mở đầu có từ nối chỉ thời gian hoặc một danh từ? Chúng giúp người đọc liên kết các sự việc trong truyện như thế nào?", en: "Now you try: look at the sentence openings in Extract 2. How many contain a time connective or a noun? How do they help the reader make connections in the story?" }, show: [] }
    ]
  },
  // ---- 6.4 The little boy ----
  {
    book: "e8", unit: 6, sec: "6.4", at: 3, page: 161,
    title: { vi: "Hành trình tự khám phá của một nhân vật", en: "A character's journey of self-discovery" },
    graph: { x: [0, 10.6], y: [0, 4.8], plain: true, equal: true, h: 248 },
    steps: [
      { say: { vi: "Truyện thường đưa nhân vật vào một hành trình tự khám phá (journey of self-discovery). Hành trình bắt đầu từ con người của nhân vật lúc đầu truyện.", en: "Stories often take characters on a journey of self-discovery. The journey begins with the character as they are at the start of the story." }, show: [{ rect: { from: [0.3, 0.4], to: [3.3, 1.5], fill: "h", color: "h" } }, { note: { at: [1.8, 1.15], text: "the character" } }, { note: { at: [1.8, 0.75], text: "at the start" } }] },
      { say: { vi: "Trên hành trình đó, nhân vật học được một điều quan trọng.", en: "On the journey, the character learns something important." }, show: [{ arrow: { from: [3.35, 0.95], to: [5.1, 1.75], color: "a" } }, { rect: { from: [3.8, 1.8], to: [6.8, 2.9], fill: "f", color: "f" } }, { note: { at: [5.3, 2.55], text: "learns something" } }, { note: { at: [5.3, 2.15], text: "important" } }] },
      { say: { vi: "Nhờ điều đó, nhân vật thay đổi theo hướng tốt hơn.", en: "Because of it, the character changes for the better." }, show: [{ arrow: { from: [6.85, 2.35], to: [8.6, 3.15], color: "a" } }, { rect: { from: [7.3, 3.2], to: [10.3, 4.3], fill: "e", color: "e" } }, { note: { at: [8.8, 3.95], text: "changes" } }, { note: { at: [8.8, 3.55], text: "for the better" } }] },
      { say: { vi: "Nhà văn cho thấy sự thay đổi này qua cách chọn từ. Ví dụ của sách: 'the Giant's heart melted'. Động từ quá khứ 'melted' được dùng theo nghĩa bóng: nó gợi ra sự thay đổi trong cảm xúc của Người Khổng Lồ.", en: "The writer shows this change through language choices. The book's example: 'the Giant's heart melted'. The past tense verb 'melted' is used figuratively: it suggests a change in the state of the Giant's feelings." }, show: [{ note: { at: [2.9, 4.3], text: "'the Giant's heart melted'", big: true, color: "b" } }, { note: { at: [2.9, 3.8], text: "figurative verb: his feelings change", color: "b" } }] },
      { say: { vi: "Đến lượt em: đọc lại truyện đến đoạn này, rồi viết một đoạn văn nhận xét những lựa chọn từ ngữ khác cho thấy sự phát triển của Người Khổng Lồ. Hãy dùng trích dẫn.", en: "Now you try: reread the story so far, then write a paragraph commenting on any other language choices that show the Giant's development. Use quotations." }, show: [] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.4", at: 6, page: 163,
    title: { vi: "Ba cách hiểu khác nhau về 'The Selfish Giant'", en: "Three different interpretations of 'The Selfish Giant'" },
    grid: { rows: [["Reader", "This is a story about …"], ["1", "people cooperating and accepting each other: the whole world needs to work together"], ["2", "adults' responsibilities: a duty to make the world a better place for future generations"], ["3", "the purpose of life: to become the best and wisest human you can be"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1]] },
    steps: [
      { say: { vi: "Người đọc phản ứng với truyện theo nhiều cách. Ở mức đơn giản, em nói mình thích truyện hay không. Ở mức kĩ hơn, em bàn về những cách hiểu (interpretation) khác nhau trước khi quyết định mình nghĩ gì. Sách đưa ra ý kiến của ba người đọc.", en: "Readers react to stories in various ways. On a simple level, you say whether you enjoyed a story or not. On a more detailed level, you discuss different interpretations before deciding what you think. The book gives three readers' views." }, show: [{ hl: [[1, 0], [2, 0], [3, 0]] }] },
      { say: { vi: "Người đọc thứ nhất: truyện nói về việc con người hợp tác và chấp nhận nhau.", en: "The first reader: the story is about people cooperating and accepting each other." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Người đọc thứ hai: truyện nhắc người lớn rằng họ có trách nhiệm với các thế hệ sau.", en: "The second reader: the story reminds adults that they have responsibilities to future generations." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Người đọc thứ ba: truyện gợi ý về mục đích của cuộc sống.", en: "The third reader: the story suggests what the purpose of life is." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 1]] }] },
      { say: { vi: "Đến lượt em: theo nhóm, bàn về ba ý kiến này. Tìm dẫn chứng trong truyện để ủng hộ hoặc phản bác từng ý kiến.", en: "Now you try: in groups, discuss these views. Find evidence in the text to support or challenge each one." }, show: [] }
    ]
  },
  // ---- 6.5 A smaller monster ----
  {
    book: "e8", unit: 6, sec: "6.5", at: 8, page: 167,
    title: { vi: "Lập bảng kế hoạch để so sánh hai bài thơ", en: "A planning table for comparing two poems" },
    grid: { rows: [["Poem", "Scorpions", "Human attitudes and reactions"], ["'The Scorpion'", "threatening and aggressive; enjoys causing pain; turns up unexpectedly; causes a sense of fear", "?"], ["'Shadow of the Scorpion'", "?", "mysterious and frightening; different characters show different reactions; the ending suggests a long-lasting attitude"]], head: 1, hide: [[1, 1], [1, 2], [2, 1], [2, 2]] },
    steps: [
      { say: { vi: "Đề bài yêu cầu nhận xét hai điều: bọ cạp được trình bày thế nào trong cả hai bài thơ, và các nhà thơ trình bày thái độ, phản ứng của con người ra sao. Vì vậy bảng kế hoạch có hai cột, và mỗi bài thơ một hàng.", en: "The task asks you to comment on two things: how scorpions are presented in both poems, and how the poets present human attitudes and reactions. So the planning table has two columns, and one row for each poem." }, show: [{ hl: [[0, 1], [0, 2]] }] },
      { say: { vi: "Với 'The Scorpion', sách đã ghi sẵn ý về con bọ cạp.", en: "For 'The Scorpion', the book has already made notes about the scorpion." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 1]] }] },
      { say: { vi: "Với 'Shadow of the Scorpion', sách đã ghi sẵn ý về thái độ và phản ứng của con người.", en: "For 'Shadow of the Scorpion', the book has already made notes about human attitudes and reactions." }, show: [{ reveal: [[2, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Còn hai ô để trống. Đến lượt em: chép bảng vào vở và điền hai ô đó. Rồi dùng bảng đã hoàn chỉnh để viết bài so sánh khoảng 200 từ.", en: "Two cells are left empty. Now you try: copy the table into your notebook and complete those two cells. Then use your completed table to write your comparison of about 200 words." }, show: [{ reveal: [[1, 2], [2, 1]] }, { hl: [[1, 2], [2, 1]] }] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.5", at: 9, page: 167,
    title: { vi: "Writing tip: hai cách cấu trúc một bài so sánh", en: "Writing tip: two ways to structure a comparison" },
    graph: { x: [0, 10.6], y: [0, 4.2], plain: true, equal: true, h: 219 },
    steps: [
      { say: { vi: "Một bài so sánh có thể được cấu trúc theo hai cách. Cách 1: dành nửa bài viết kĩ về một văn bản.", en: "A comparison can be structured in two ways. Way 1: spend half of your response on one text in detail." }, show: [{ note: { at: [0.2, 3.2], text: "Way 1", anchor: "start", big: true } }, { rect: { from: [1.9, 2.7], to: [6.1, 3.7], fill: "c", color: "c" } }, { note: { at: [4, 3.2], text: "text 1 in detail" } }] },
      { say: { vi: "Sau đó mới so sánh nó với văn bản thứ hai.", en: "Then compare it to the second text." }, show: [{ rect: { from: [6.1, 2.7], to: [10.3, 3.7], fill: "f", color: "f" } }, { note: { at: [8.2, 3.2], text: "text 2, compared to it" } }] },
      { say: { vi: "Cách 2: xen kẽ đều đặn giữa hai văn bản, so sánh từng điểm một.", en: "Way 2: regularly alternate between the two texts." }, show: [{ note: { at: [0.2, 1.3], text: "Way 2", anchor: "start", big: true } }, { rect: { from: [1.9, 0.8], to: [3.3, 1.8], fill: "c", color: "c" } }, { note: { at: [2.6, 1.3], text: "text 1" } }, { rect: { from: [3.3, 0.8], to: [4.7, 1.8], fill: "f", color: "f" } }, { note: { at: [4, 1.3], text: "text 2" } }, { rect: { from: [4.7, 0.8], to: [6.1, 1.8], fill: "c", color: "c" } }, { note: { at: [5.4, 1.3], text: "text 1" } }, { rect: { from: [6.1, 0.8], to: [7.5, 1.8], fill: "f", color: "f" } }, { note: { at: [6.8, 1.3], text: "text 2" } }, { rect: { from: [7.5, 0.8], to: [8.9, 1.8], fill: "c", color: "c" } }, { note: { at: [8.2, 1.3], text: "text 1" } }, { rect: { from: [8.9, 0.8], to: [10.3, 1.8], fill: "f", color: "f" } }, { note: { at: [9.6, 1.3], text: "text 2" } }] },
      { say: { vi: "Dù chọn cách nào, hãy chắc rằng cách đó cho phép em phát triển các ý một cách chi tiết. Đến lượt em: em sẽ chọn cách nào để so sánh 'The Scorpion' với 'Shadow of the Scorpion'?", en: "Whichever way you choose, make sure it allows you to develop your points in detail. Now you try: which way will you choose to compare 'The Scorpion' and 'Shadow of the Scorpion'?" }, show: [] }
    ]
  },
  // ---- 6.6 Monster below ground ----
  {
    book: "e8", unit: 6, sec: "6.6", at: 4, page: 170,
    title: { vi: "Ẩn dụ mở rộng: người đàn ông như một con rắn", en: "An extended metaphor: the man as a snake" },
    grid: { rows: [["Words from the book's example", "The snake idea"], ["He slithered into the room", "how a snake moves"], ["His narrow, beady eyes", "a snake's eyes"], ["trying to catch sight of his prey", "a snake hunts"], ["he coiled himself on a chair", "a snake's body"], ["waiting to strike", "a snake attacks"]], head: 1, hide: [[1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1], [5, 0], [5, 1]] },
    steps: [
      { say: { vi: "Một ẩn dụ đơn giản có thể so sánh một nhân vật ranh mãnh với con rắn. Ẩn dụ mở rộng (extended metaphor) là phép so sánh được dùng và phát triển xuyên suốt một bài viết: nó trở thành trung tâm của cả đoạn miêu tả.", en: "A simple metaphor might compare a sly character to a snake. An extended metaphor is a comparison that is used and developed throughout a piece of writing: it becomes central to the whole description." }, show: [{ calc: "simple metaphor:  a sly character  =  a snake" }] },
      { say: { vi: "Trong ví dụ của sách, người đàn ông di chuyển như rắn và có đôi mắt như mắt rắn.", en: "In the book's example, the man moves like a snake and has eyes like a snake's." }, show: [{ reveal: [[1, 0], [1, 1], [2, 0], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Hắn săn 'con mồi' rồi cuộn mình trên ghế.", en: "He hunts for his 'prey' and then coils himself on a chair." }, show: [{ reveal: [[3, 0], [3, 1], [4, 0], [4, 1]] }, { hl: [[3, 0], [4, 0]] }] },
      { say: { vi: "Cuối cùng hắn chờ để mổ. Các đặc điểm của rắn được dùng nhiều lần: mỗi lần thêm một lớp, tạo nên một bức tranh kịch tính và nhấn mạnh bản chất ranh mãnh, đáng sợ của người đàn ông.", en: "At the end he waits to strike. The features of a snake are used several times: each one adds a layer, building up a dramatic picture and emphasising the man's sly, threatening nature." }, show: [{ reveal: [[5, 0], [5, 1]] }, { hl: [[5, 0]] }] },
      { say: { vi: "Đến lượt em: đọc lại bài báo về fatberg và ghi lại những chỗ fatberg được trình bày như quái vật. Ẩn dụ mở rộng này tạo hiệu quả gì?", en: "Now you try: read the fatberg article again and note down how the fatbergs are presented as monsters. What is the effect of this extended metaphor?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 6, sec: "6.6", at: 8, page: 171,
    title: { vi: "Lên kế hoạch cho bài kể dùng ẩn dụ mở rộng", en: "Planning an account that uses an extended metaphor" },
    graph: { x: [0, 10.6], y: [0, 4.8], plain: true, equal: true, h: 248 },
    steps: [
      { say: { vi: "Bắt đầu bằng việc chọn một ẩn dụ mà em có thể mở rộng. Em có thể dùng ý tưởng về quái vật hoặc một ý tưởng khác của riêng em.", en: "Start by deciding on a metaphor that you can extend. You could use the idea of a monster or another idea of your own." }, show: [{ rect: { from: [3.3, 3.6], to: [7.3, 4.5], fill: "b", color: "b" } }, { note: { at: [5.3, 4.05], text: "your extended metaphor" } }] },
      { say: { vi: "Khi viết nháp, hãy chọn những từ truyền tải được cảnh tượng, âm thanh và cảm giác trong lòng cống.", en: "As you draft your writing, choose words that convey the sights, sounds and feelings of the sewer." }, show: [{ arrow: { from: [4.2, 3.55], to: [2.2, 2.65], color: "a" } }, { arrow: { from: [5.3, 3.55], to: [5.3, 2.65], color: "a" } }, { arrow: { from: [6.4, 3.55], to: [8.4, 2.65], color: "a" } }, { rect: { from: [0.9, 1.8], to: [3.3, 2.6], fill: "c", color: "c" } }, { note: { at: [2.1, 2.2], text: "sights" } }, { rect: { from: [4.1, 1.8], to: [6.5, 2.6], fill: "f", color: "f" } }, { note: { at: [5.3, 2.2], text: "sounds" } }, { rect: { from: [7.3, 1.8], to: [9.7, 2.6], fill: "d", color: "d" } }, { note: { at: [8.5, 2.2], text: "feelings" } }] },
      { say: { vi: "Thay đổi kiểu câu để tạo hiệu quả, và dùng mọi cách em biết để viết đúng chính tả.", en: "Vary your sentences for effect, and use any strategies you know to spell words correctly." }, show: [{ note: { at: [5.3, 0.9], text: "vary your sentences for effect" } }] },
      { say: { vi: "Đến lượt em: viết từ góc nhìn của một người công nhân, tả lại lần đầu xuống lòng đất để đối mặt với một fatberg. Bài viết cần gợi được chút kinh hãi cùng với cảnh tượng và âm thanh của trải nghiệm đó.", en: "Now you try: writing from the point of view of a worker, describe going underground for the first time to confront a fatberg. Capture a mild sense of horror as well as the sights and sounds of the experience." }, show: [] }
    ]
  }
);
