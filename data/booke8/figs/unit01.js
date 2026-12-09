// 📖 Book figures of Unit 1 "Nature and humans" (Learner's Book English 8, pages 8–37), rebuilt and played step by step.
// Rules, terms and teaching examples come from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 1.1 The leopard ----
  {
    book: "e8", unit: 1, sec: "1.1", at: 3, page: 10,
    title: { vi: "Language focus: động từ thì quá khứ và thì hiện tại", en: "Language focus: past tense and present tense verbs" },
    grid: { rows: [["Amir", "blasted", "the football", "over the wall."], ["subject", "verb: past tense", "object", "where"], ["Amir", "blasts", "the football", "over the wall."], ["subject", "verb: present tense", "object", "where"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [1, 3], [2, 0], [2, 1], [2, 2], [2, 3], [3, 0], [3, 1], [3, 2], [3, 3]] },
    steps: [
      { say: { vi: "Đây là câu ví dụ thứ nhất trong khung Language focus. Hãy đọc và tìm động từ.", en: "This is the first example sentence in the Language focus box. Read it and find the verb." }, show: [] },
      { say: { vi: "Động từ là 'blasted'. Đuôi -ed cho biết đây là thì quá khứ (past tense): cú sút đã xảy ra rồi.", en: "The verb is 'blasted'. The ending -ed shows it is in the past tense: the kick has already happened." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2], [1, 3]] }, { hl: [[0, 1], [1, 1]] }] },
      { say: { vi: "Động từ thì quá khứ nhìn lại khoảnh khắc ấy từ một thời điểm về sau. Ta quan sát Amir từ xa, và hành động như 'đứng yên'.", en: "A past tense verb looks back at the moment from a later time. We watch Amir from a distance, and the action seems to 'stand still'." }, show: [{ hl: [[0, 1]] }, { calc: "blasted  →  looking back, at a distance" }] },
      { say: { vi: "Bây giờ sách chỉ đổi một từ: 'blasted' thành 'blasts'. Mọi từ khác giữ nguyên.", en: "Now the book changes just one word: 'blasted' becomes 'blasts'. Everything else stays the same." }, show: [{ reveal: [[2, 0], [2, 1], [2, 2], [2, 3]] }, { hl: [[0, 1], [2, 1]] }] },
      { say: { vi: "'Blasts' là động từ thì hiện tại (present tense). Hành động có vẻ tức thì, gần như ta đang có mặt ở đó. Điều này tạo sự hồi hộp và kéo người đọc vào câu chuyện.", en: "'Blasts' is a present tense verb. The action seems immediate, almost as if we are there when it happens. This can create excitement and draw the reader into the story." }, show: [{ reveal: [[3, 0], [3, 1], [3, 2], [3, 3]] }, { hl: [[2, 1], [3, 1]] }, { calc: "blasts  →  immediate, as if we are there" }] },
      { say: { vi: "Đoạn trích 1 dùng các động từ thì hiện tại như 'rises', 'spots' và 'walk'. Theo em, thì hiện tại tạo hiệu quả gì ở đó?", en: "Extract 1 uses present tense verbs such as 'rises', 'spots' and 'walk'. What effect does the present tense have there?" }, show: [{ calc: "rises   spots   walk  →  ?" }] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.1", at: 5, page: 12,
    title: { vi: "Hoạt động 4: xây dựng nhân vật, cấu trúc và ngôn ngữ", en: "Activity 4: characterisation, structure and language" },
    grid: { rows: [["Feature in the story", "Kind of feature"], ["the leopard is seen as a victim figure", "characterisation"], ["the men are seen as villain figures", "characterisation"], ["the link between the narrator and the leopard", "structure"], ["vocabulary to show the beauty of the leopard", "language"], ["powerful verbs: what happens to the leopard, how the narrator reacts", "language"]], head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
    steps: [
      { say: { vi: "Hoạt động 4 liệt kê năm đặc điểm của câu chuyện. Một 'figure' là kiểu nhân vật dễ nhận ra, ví dụ người hùng (hero), kẻ phản diện (villain) hay nạn nhân (victim).", en: "Activity 4 lists five features of the story. A 'figure' is a recognisable type of character, such as a hero, a villain or a victim." }, show: [] },
      { say: { vi: "Hai đặc điểm đầu nói về cách tác giả cho thấy bản chất của nhân vật: đó là xây dựng nhân vật (characterisation).", en: "The first two features are about how the writer shows what the characters are like: this is characterisation." }, show: [{ reveal: [[1, 1], [2, 1]] }, { hl: [[1, 0], [2, 0]] }] },
      { say: { vi: "Đặc điểm thứ ba nói về cách văn bản được sắp xếp và tổ chức: đó là cấu trúc (structure).", en: "The third feature is about the way the text is ordered and organised: this is structure." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Hai đặc điểm cuối nói về từ ngữ mà tác giả lựa chọn: đó là ngôn ngữ (language).", en: "The last two features are about the words the writer chooses: this is language." }, show: [{ reveal: [[4, 1], [5, 1]] }, { hl: [[4, 0], [5, 0]] }] },
      { say: { vi: "Mẹo đọc: gọi tên kỹ thuật thật ngắn gọn, rồi tập trung bình luận về hiệu quả của nó. Với mỗi đặc điểm, em hãy tìm một ví dụ trong đoạn trích: nó tác động thế nào đến người đọc?", en: "Reading tip: name the technique briefly, then spend your comments on its effect. For each feature, find an example in the extract: what effect does it have on the reader?" }, show: [{ calc: "1  identify the technique briefly" }, { calc: "2  focus on its effect on the reader" }] }
    ]
  },
  // ---- 1.2 The mysterious figure ----
  {
    book: "e8", unit: 1, sec: "1.2", at: 4, page: 15,
    title: { vi: "Từ văn xuôi sang kịch bản kịch truyền thanh", en: "From prose to an audio drama script" },
    grid: { rows: [["Prose", "'Get back,'", "I say to Praveen."], ["", "dialogue", "the narrator tells us who speaks, and to whom"], ["Script", "RUBY:", "Get back, Praveen!"], ["", "character name", "dialogue, with the name added"]], head: 0, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Trong văn xuôi (prose) có người kể chuyện. Đây là câu mở đầu của Đoạn trích 3.", en: "In prose, a narrator tells the story. These are the opening words of Extract 3." }, show: [] },
      { say: { vi: "Phần trong dấu nháy là lời thoại (dialogue). Phần còn lại là lời người kể chuyện, Ruby, cho biết ai đang nói và nói với ai.", en: "The words inside the speech marks are dialogue. The rest is the narrator, Ruby, telling us who is speaking and who she is speaking to." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[0, 2]] }] },
      { say: { vi: "Kịch bản (script) không có người kể chuyện. Tên nhân vật đang nói được viết ở bên lề.", en: "A drama script has no narrator. The name of the character who speaks is written at the side." }, show: [{ reveal: [[2, 1], [3, 1]] }, { hl: [[2, 1]] }] },
      { say: { vi: "Người nghe không nhìn thấy Ruby đang nói với ai, nên tên 'Praveen' được đưa vào ngay trong lời thoại.", en: "Listeners cannot see who Ruby is talking to, so the name 'Praveen' is added into the dialogue itself." }, show: [{ reveal: [[2, 2], [3, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Kịch truyền thanh (audio drama) chỉ được nghe, không được nhìn. Em sẽ thể hiện cuộc đối đầu, suy nghĩ của Ruby về con báo và bóng người ở cuối đoạn như thế nào? Sách gợi ý hai cách.", en: "An audio drama is heard, not seen. How will you show the confrontation, Ruby's thoughts about the leopard and the shadowy figure at the end? The book suggests two ways." }, show: [{ calc: "add more dialogue" }, { calc: "use sound effects" }] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.2", at: 5, page: 15,
    title: { vi: "Writing tip: cách trình bày một kịch bản", en: "Writing tip: how a script is set out" },
    grid: { rows: [["In a script", "How it is set out"], ["character names", "at the side"], ["tone of voice", "in brackets"], ["sound effects", "in the body of the script"], ["stage directions", "in the body of the script"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1]] },
    steps: [
      { say: { vi: "Kịch bản được trình bày theo những cách riêng. Hãy xem bốn thứ em cần viết ra và vị trí của từng thứ.", en: "Scripts are set out in specific ways. Here are four things you need to write, and where each one goes." }, show: [] },
      { say: { vi: "Tên nhân vật viết ở bên lề, để diễn viên biết lời nào là của mình.", en: "Character names are written at the side, so each actor can see which words are theirs." }, show: [{ reveal: [[1, 1]] }, { calc: "RUBY:  Get back, Praveen!" }] },
      { say: { vi: "Giọng điệu (tone of voice) đặt trong ngoặc đơn, ngay trước lời nói. Từ 'whispering' ở đây là ví dụ thêm vào, không có trong sách.", en: "The tone of voice is shown in brackets, just before the words. The word 'whispering' is an added example here, not from the book." }, show: [{ reveal: [[2, 1]] }, { calc: "RUBY:  (whispering)  Get back, Praveen!" }] },
      { say: { vi: "Hiệu ứng âm thanh và chỉ dẫn sân khấu (stage directions) viết ngay trong thân kịch bản. Chỉ dẫn sân khấu giải thích điều đang xảy ra hoặc cho diễn viên biết cách di chuyển và nói.", en: "Sound effects and stage directions go in the body of the script. Stage directions explain what is happening or tell the actors how to move and speak." }, show: [{ reveal: [[3, 1], [4, 1]] }, { hl: [[3, 0], [4, 0]] }] },
      { say: { vi: "Giờ hãy viết lại Đoạn trích 3 thành kịch bản kịch truyền thanh. Người nghe chỉ dựa vào kịch bản của em có theo dõi được diễn biến không?", en: "Now rewrite Extract 3 as an audio drama script. Could a listening audience follow the action from your script alone?" }, show: [] }
    ]
  },
  // ---- 1.3 The wildness of eagles ----
  {
    book: "e8", unit: 1, sec: "1.3", at: 2, page: 19,
    title: { vi: "Key words: so sánh, nhân hoá và điệp âm đầu", en: "Key words: simile, personification and alliteration" },
    grid: { rows: [["Technique", "What it is", "Example"], ["simile", "one thing is compared to something else using 'as' or 'like'", "The cheetah runs like the wind."], ["personification", "an object is described as if it has human characteristics", "The wind whispers through the trees."], ["alliteration", "the same sound at the beginning of several close-together words", "a silent, slithering snake"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Ngôn ngữ hình tượng (figurative language) là từ ngữ không dùng theo nghĩa cơ bản mà theo nghĩa giàu tưởng tượng hơn, để tạo hiệu quả đặc biệt. Nhà thơ thường dùng nó để tả thiên nhiên.", en: "Figurative language is words used not with their basic meaning but with a more imaginative meaning, to create a special effect. Poets often use it to present the natural world." }, show: [] },
      { say: { vi: "So sánh (simile): đem một vật so với vật khác bằng từ 'as' hoặc 'like'. Ví dụ ở đây là ví dụ thêm vào, không lấy từ bài thơ.", en: "A simile compares one thing to something else using the words 'as' or 'like'. The examples here are added ones; they are not from the poem." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 2]] }] },
      { say: { vi: "Nhân hoá (personification): tả một vật như thể nó có đặc điểm của con người. Gió không thể thì thầm; chỉ con người mới thì thầm.", en: "Personification describes an object as if it has human characteristics. The wind cannot really whisper; people whisper." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Điệp âm đầu (alliteration) là kỹ thuật dựa trên âm thanh: cùng một âm, thường là phụ âm, đứng đầu nhiều từ gần nhau.", en: "Alliteration is a sound-based technique: the same sound, especially a consonant, begins several words that are close together." }, show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 2]] }] },
      { say: { vi: "Bây giờ hãy đọc lại bài 'The Eagle'. Tennyson dùng những kỹ thuật nào trong số này? Hãy nêu ví dụ từ bài thơ và nói rõ tác động của chúng đến người đọc.", en: "Now read 'The Eagle' again. Which of these techniques does Tennyson use? Give examples from the poem and say what impact they have on the reader." }, show: [{ hl: [[1, 0], [2, 0], [3, 0]] }] }
    ]
  },
  // ---- 1.4 The poetry of Tu Fu ----
  {
    book: "e8", unit: 1, sec: "1.4", at: 3, page: 24,
    title: { vi: "Language focus: dòng dừng hẳn, vắt dòng và ngắt nhịp giữa dòng", en: "Language focus: end-stopped lines, enjambment and caesura" },
    grid: { rows: [["Term", "Punctuation", "Effect"], ["end-stopped", "at the end of the line", "the reader pauses"], ["enjambment", "none at the end: the line continues on to the line below", "a sense of movement, or the sound of a monologue"], ["caesura", "in the middle of the line", "a pause inside the line"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Trong thơ, độ dài của dòng và cách đặt dấu câu tạo ra những hiệu quả khác nhau. Có ba thuật ngữ cần nhớ.", en: "In poetry, the length of the lines and the way they are punctuated create different effects. There are three terms to learn." }, show: [] },
      { say: { vi: "Dòng dừng hẳn (end-stopped): cuối dòng có dấu câu, nên người đọc dừng lại ở đó.", en: "An end-stopped line has a punctuation mark at the end, so the reader pauses there." }, show: [{ reveal: [[1, 1], [1, 2]] }, { hl: [[1, 0]] }] },
      { say: { vi: "Vắt dòng (enjambment): cuối dòng không có dấu câu, câu thơ chạy tiếp xuống dòng dưới. Nó gợi sự chuyển động, hoặc làm bài thơ nghe như một lời độc thoại.", en: "With enjambment there is no punctuation at the end: the line runs on to the line below. It suggests movement, or makes the poem sound like a monologue." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Ngắt nhịp giữa dòng (caesura): dấu câu nằm ở giữa dòng, báo hiệu một chỗ ngừng.", en: "A caesura is punctuation in the middle of a line. It signals a pause." }, show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Khi đọc to một bài thơ, hãy ngừng ở chỗ dừng hẳn và chỗ ngắt nhịp, và đọc liền hơi ở chỗ vắt dòng.", en: "When you read a poem aloud, pause at the end-stops and the caesuras, and keep your voice moving across the enjambment." }, show: [{ hl: [[1, 2], [2, 2], [3, 2]] }] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.4", at: 4, page: 24,
    title: { vi: "Ví dụ trong sách: năm dòng đầu bài 'Loneliness'", en: "The book's example: the first five lines of 'Loneliness'" },
    graph: { x: [0, 10], y: [0.5, 5.9], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Mỗi thanh ngang là một dòng trong năm dòng thơ của ví dụ. Hãy mở sách trang 24 và đặt các dòng thơ cạnh hình này.", en: "Each bar stands for one of the five lines of the example. Open the book at page 24 and read the lines beside this picture." }, show: [{ note: { at: [0.35, 5.2], text: "1", color: "h" } }, { seg: { from: [0.8, 5.2], to: [3.4, 5.2], color: "a", width: 5 } }, { note: { at: [0.35, 4.2], text: "2", color: "h" } }, { seg: { from: [0.8, 4.2], to: [5.0, 4.2], color: "a", width: 5 } }, { note: { at: [0.35, 3.2], text: "3", color: "h" } }, { seg: { from: [0.8, 3.2], to: [3.3, 3.2], color: "a", width: 5 } }, { seg: { from: [3.8, 3.2], to: [5.0, 3.2], color: "a", width: 5 } }, { note: { at: [0.35, 2.2], text: "4", color: "h" } }, { seg: { from: [0.8, 2.2], to: [3.0, 2.2], color: "a", width: 5 } }, { note: { at: [0.35, 1.2], text: "5", color: "h" } }, { seg: { from: [0.8, 1.2], to: [5.4, 1.2], color: "a", width: 5 } }] },
      { say: { vi: "Dòng 1 và dòng 2 kết thúc bằng dấu chấm: chúng là dòng dừng hẳn. Người đọc dừng lại và chú ý vào các con chim. Cảm giác tĩnh lặng xuất hiện, như thể diều hâu và mòng biển đang chờ đợi.", en: "Lines 1 and 2 each end with a full stop: they are end-stopped. The reader pauses and focuses on the birds. This creates stillness, as if the hawk and the gulls are waiting." }, show: [{ circle: { at: [3.62, 5.1], r: 0.08, fill: "b", solid: true, color: "b" } }, { circle: { at: [5.22, 4.1], r: 0.08, fill: "b", solid: true, color: "b" } }, { note: { at: [7.9, 5.2], text: "end-stopped", color: "b" } }, { note: { at: [7.9, 4.2], text: "end-stopped", color: "b" } }] },
      { say: { vi: "Ba dòng tiếp theo là một câu duy nhất trải trên ba dòng. Dấu phẩy sau 'wind' ở dòng 3 tạo ra một chỗ ngắt nhịp giữa dòng (caesura).", en: "The next three lines are one sentence split over three lines. The comma after 'wind' in line 3 creates a caesura." }, show: [{ circle: { at: [3.55, 3.12], r: 0.08, fill: "d", solid: true, color: "d" } }, { seg: { from: [3.6, 3.1], to: [3.47, 2.9], color: "d", width: 3 } }, { note: { at: [3.55, 3.62], text: "caesura", color: "d" } }, { calc: "Soaring with the wind, it is easy" }] },
      { say: { vi: "Cuối dòng 3 và dòng 4 không có dấu câu: câu thơ chạy tiếp xuống dòng dưới. Đó là vắt dòng (enjambment), gợi chuyển động của loài chim khi chúng bay lượn, lao xuống và chộp mồi.", en: "Lines 3 and 4 have no punctuation at the end: the sentence runs on to the next line. This is enjambment, and it suggests the movement of the birds as they soar, drop and seize." }, show: [{ arrow: { from: [5.3, 3.2], to: [5.3, 2.45], color: "c" } }, { arrow: { from: [3.3, 2.2], to: [3.3, 1.45], color: "c" } }, { note: { at: [7.9, 3.2], text: "enjambment", color: "c" } }, { note: { at: [7.9, 2.2], text: "enjambment", color: "c" } }] },
      { say: { vi: "Câu thơ kết thúc bằng dấu chấm ở cuối dòng 5. Hãy để ý: cách chọn dấu câu gắn liền với ý của bài thơ, lúc tĩnh lặng rồi lúc chuyển động.", en: "The sentence ends with a full stop at the end of line 5. Notice how the punctuation choices are tied to the ideas in the poem: first stillness, then movement." }, show: [{ circle: { at: [5.62, 1.1], r: 0.08, fill: "b", solid: true, color: "b" } }, { note: { at: [7.9, 1.2], text: "full stop", color: "b" } }] },
      { say: { vi: "Bây giờ hãy đọc to bài 'Visitors'. Chỗ ngừng và chỗ vắt dòng rơi vào đâu trong các dòng? Chúng cho thấy gì về tính cách và cảm xúc của người kể?", en: "Now read 'Visitors' aloud. Where in the lines do the pauses and the enjambment fall? What do they show about the narrator's personality and feelings?" }, show: [] }
    ]
  },
  // ---- 1.5 Destroying the planet ----
  {
    book: "e8", unit: 1, sec: "1.5", at: 5, page: 30,
    title: { vi: "Từ nối giúp tổ chức một lập luận", en: "Connectives structure an argument" },
    grid: { rows: [["Connective", "Purpose"], ["Although …", "introduces a contrasting idea"], ["However, …", "?"], ["… therefore, …", "?"], ["Hence, …", "?"]], head: 1, side: true, hide: [[1, 1]] },
    steps: [
      { say: { vi: "Từ nối (connective) là từ hoặc cụm từ liên kết hai mệnh đề hoặc hai câu. Đây là bốn từ nối trong bài báo thứ nhất.", en: "A connective is a word or phrase that links two clauses or sentences together. These four are from the first article." }, show: [] },
      { say: { vi: "Từ nối giúp sắp xếp và tạo trình tự cho lập luận. Trong bài báo thứ nhất, chúng làm ba việc.", en: "Connectives help to structure and sequence an argument. In the first article they do three jobs." }, show: [{ calc: "introduce a new part of the argument" }, { calc: "show contrast" }, { calc: "conclude a point" }] },
      { say: { vi: "Sách làm mẫu hàng đầu tiên: 'Although it's likely that …' mở ra một ý tương phản với điều sắp được nói.", en: "The book completes the first row for you: 'Although it's likely that …' introduces an idea that contrasts with what comes next." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0], [1, 1]] }] },
      { say: { vi: "Đến lượt em. Hãy tìm ba từ nối còn lại trong bài báo, đọc cả câu chứa chúng, rồi quyết định mục đích của từng từ.", en: "Now it is your turn. Find the other three connectives in the article, read the whole sentence around each one, and decide what its purpose is." }, show: [{ hl: [[2, 1], [3, 1], [4, 1]] }, { calc: "introduce?   contrast?   conclude?" }] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.5", at: 7, page: 30,
    title: { vi: "Language focus: ngôn ngữ trang trọng và thân mật", en: "Language focus: formal and informal language" },
    grid: { rows: [["", "Formal", "Informal"], ["Used for", "more 'serious' texts and situations", "talking to the reader in a friendly way"], ["Words", "complex words: specialist terms, more elevated synonyms", "simpler vocabulary and contractions"], ["Punctuation", "colons and semi-colons", "exclamation marks and dashes"], ["Sentences", "complex sentence structures", "simple and compound sentences"]], head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2], [3, 1], [3, 2], [4, 1], [4, 2]] },
    steps: [
      { say: { vi: "Kiểu ngôn ngữ người viết dùng phụ thuộc vào người đọc (audience) và mục đích (purpose) của văn bản.", en: "The type of language a writer uses is linked to the audience and the purpose of the text." }, show: [] },
      { say: { vi: "Một hiệu trưởng viết thư cho phụ huynh về nội quy sẽ dùng ngôn ngữ trang trọng. Một bài khuyến khích trẻ em đi xe đạp sẽ nhẹ nhàng, dễ đọc, thân thiện.", en: "A headteacher writing to parents about school rules uses formal language. A text encouraging children to start cycling is light-hearted, easy to read and friendly." }, show: [{ reveal: [[1, 1], [1, 2]] }] },
      { say: { vi: "Từ ngữ: văn trang trọng dùng từ khó như thuật ngữ chuyên môn. Văn thân mật dùng từ đơn giản và dạng rút gọn (contraction) như 'it's' hay 'we're'.", en: "Words: formal writing uses complex words such as specialist terms. Informal writing uses simpler vocabulary and contractions such as 'it's' or 'we're'." }, show: [{ reveal: [[2, 1], [2, 2]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Dấu câu: dấu hai chấm và dấu chấm phẩy thuộc về văn trang trọng; dấu chấm than và dấu gạch ngang thuộc về văn thân mật.", en: "Punctuation: colons and semi-colons belong to formal writing; exclamation marks and dashes belong to informal writing." }, show: [{ reveal: [[3, 1], [3, 2]] }, { hl: [[3, 0]] }] },
      { say: { vi: "Câu: văn trang trọng dùng cấu trúc câu phức. Văn thân mật dùng câu đơn (một mệnh đề chính) và câu ghép (hai mệnh đề chính nối bằng 'and', 'but', 'or').", en: "Sentences: formal writing uses complex sentence structures. Informal writing uses simple sentences (one main clause) and compound sentences (two main clauses joined by 'and', 'but' or 'or')." }, show: [{ reveal: [[4, 1], [4, 2]] }, { hl: [[4, 0]] }] },
      { say: { vi: "Hãy nhìn lại hai bài về biến đổi khí hậu. Bài nào trang trọng hơn? Em tìm được những đặc điểm nào trong bảng này ở mỗi bài?", en: "Look back at the two texts about climate change. Which one is more formal? Which features from this table can you find in each?" }, show: [] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.5", at: 8, page: 31,
    title: { vi: "Hai ví dụ về mua điện thoại: trang trọng và thân mật", en: "Two examples about buying a phone: formal and informal" },
    grid: { rows: [["When considering which phone to purchase", ",", "research is paramount."], ["subordinate clause", "comma", "main clause"], ["So – a new phone?! Exciting.", "Want to compare the latest handsets?", "Here it goes …"], ["dash, ?! and a minor sentence", "question", "ellipsis"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Ví dụ thứ nhất hướng tới người lớn tuổi chưa quen với công nghệ. Hãy đọc câu này.", en: "The first example is aimed at older adults who are unfamiliar with technology. Read the sentence." }, show: [] },
      { say: { vi: "Đây là một câu phức (complex sentence): một mệnh đề chính và một mệnh đề phụ (subordinate clause). Mệnh đề phụ không thể đứng một mình thành câu; dấu phẩy tách nó khỏi mệnh đề chính.", en: "It is a complex sentence: one main clause and a subordinate clause. The subordinate clause cannot form a sentence alone; a comma separates it from the main clause." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2]] }, { hl: [[0, 0], [0, 1]] }] },
      { say: { vi: "Câu còn dùng từ khó 'paramount' (nghĩa là quan trọng hơn hết). Hiệu quả chung: lời khuyên nghe chuyên nghiệp và đáng tin.", en: "It also uses the complex word 'paramount' (it means more important than anything else). The overall effect is of professional, trustworthy advice." }, show: [{ hl: [[0, 2]] }, { calc: "paramount  →  a complex word" }] },
      { say: { vi: "Ví dụ thứ hai viết cho thiếu niên và người trẻ đã quen với công nghệ. Cùng chủ đề, nhưng nghe khác hẳn.", en: "The second example is written for teenagers and young adults who are familiar with technology. The topic is the same, but it sounds very different." }, show: [{ reveal: [[2, 0], [2, 1], [2, 2]] }] },
      { say: { vi: "Dấu hỏi, dấu chấm than và dấu chấm lửng (ellipsis) được dùng một cách tinh nghịch. Các câu là câu đơn hoặc câu đặc biệt (minor sentence), tức câu không có động từ chính, như 'Exciting.'", en: "Question marks, exclamations and ellipsis are used in a playful way. The sentences are simple or minor sentences: a minor sentence has no main verb, like 'Exciting.'" }, show: [{ reveal: [[3, 0], [3, 1], [3, 2]] }, { hl: [[2, 0], [2, 2]] }] },
      { say: { vi: "Hiệu quả chung: vui vẻ, thân thiện, thu hút đúng người đọc. Giờ hãy xem trích dẫn A và B ở Hoạt động 4: câu nào trang trọng hơn, và dựa vào đâu em biết?", en: "The overall effect is light-hearted and friendly, to engage the intended audience. Now look at quotations A and B in Activity 4: which is more formal, and how can you tell?" }, show: [{ calc: "choice of words" }, { calc: "use of punctuation" }, { calc: "sentence types" }] }
    ]
  },
  // ---- 1.6 Tsunami ----
  {
    book: "e8", unit: 1, sec: "1.6", at: 4, page: 34,
    title: { vi: "Language focus: ba cách đoán nghĩa từ 'trepidation'", en: "Language focus: three ways to work out 'trepidation'" },
    grid: { rows: [["Strategy", "Look at …", "'trepidation'"], ["context", "the words around it and the overall topic", "the street sounds scary → 'a feeling of fear'"], ["morphology", "the shape of the word: root word, prefix, suffix", "suffix -ation = a state or quality → a type of feeling"], ["etymology", "the origins of the word", "from the Latin word trepido, 'to shake'"]], head: 1, side: true, hide: [[1, 2], [2, 2], [3, 2]] },
    steps: [
      { say: { vi: "Có nhiều cách đoán nghĩa một từ lạ. Sách thử cả ba cách với từ 'trepidation' trong câu này.", en: "There are several ways of working out the meaning of an unfamiliar word. The book tries all three on the word 'trepidation' in this sentence." }, show: [{ calc: "He stared down the dark, lonely street in trepidation." }] },
      { say: { vi: "Ngữ cảnh (context): nhìn các từ xung quanh. Con phố 'dark' và 'lonely' nghe đáng sợ, nên có thể đoán từ này nghĩa là một cảm giác sợ hãi.", en: "Context: look at the words around it. A 'dark, lonely street' sounds scary, so you might guess the word means something like 'a feeling of fear'." }, show: [{ reveal: [[1, 2]] }, { hl: [[1, 0]] }, { calc: "He stared down the dark, lonely street in trepidation." }] },
      { say: { vi: "Hình thái học (morphology): nhìn hình dạng của từ. Hậu tố (suffix) '-ation' chỉ một trạng thái hoặc tính chất, nên từ này có lẽ là một loại cảm xúc.", en: "Morphology: look at the shape of the word. The suffix '-ation' refers to a state or quality, so the word is probably a type of feeling." }, show: [{ reveal: [[2, 2]] }, { hl: [[2, 0]] }, { calc: "trepid + ation" }] },
      { say: { vi: "Từ nguyên (etymology): tra nguồn gốc của từ. Nó bắt nguồn từ một từ Latin có nghĩa là 'run rẩy'.", en: "Etymology: look up the origins of the word. It comes from a Latin word meaning 'to shake'." }, show: [{ reveal: [[3, 2]] }, { hl: [[3, 0]] }, { calc: "trepido  =  'to shake'" }] },
      { say: { vi: "Đôi khi kết hợp nhiều cách sẽ hiệu quả hơn. Giờ hãy dùng các cách này cho những từ gạch chân trong bài báo, rồi lập bảng chú giải (glossary).", en: "Sometimes a combination of methods helps most. Now use these strategies on the underlined words in the article and make a glossary." }, show: [{ calc: "context + morphology + etymology" }] }
    ]
  },
  {
    book: "e8", unit: 1, sec: "1.6", at: 8, page: 35,
    title: { vi: "Hoạt động 5: sắp xếp lại mệnh đề để đổi điểm nhấn", en: "Activity 5: rearranging clauses to change the emphasis" },
    grid: { rows: [["I was at home …", "when the house started to shake", "at 7.55pm."], ["main clause", "subordinate clause", "time"], ["When the house started to shake,", "I was at home …", "It was 7.55pm."], ["subordinate clause first", "main clause", "time: a new sentence"]], head: 0, hide: [[1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2], [3, 0], [3, 1], [3, 2]] },
    steps: [
      { say: { vi: "Mệnh đề (clause) là một nhóm từ có chứa động từ. Câu đầu tiên của bài báo (ở đây đã rút ngắn) bắt đầu bằng thông tin về ngôi nhà và gia đình của người kể.", en: "A clause is a group of words that contains a verb. The first sentence of the article (shortened here) begins with information about the narrator's home and family." }, show: [] },
      { say: { vi: "Mệnh đề chính đứng trước. Trận động đất chỉ xuất hiện sau đó, trong mệnh đề phụ bắt đầu bằng 'when'.", en: "The main clause comes first. The earthquake only arrives afterwards, in the subordinate clause that begins with 'when'." }, show: [{ reveal: [[1, 0], [1, 1], [1, 2]] }, { hl: [[0, 0]] }] },
      { say: { vi: "Sách trình bày cùng thông tin đó theo thứ tự khác: mệnh đề 'when' được đưa lên đầu câu.", en: "The book presents the same information in a different order: the 'when' clause moves to the front of the sentence." }, show: [{ reveal: [[2, 0], [2, 1], [2, 2]] }, { hl: [[2, 0]] }] },
      { say: { vi: "Bây giờ ngôi nhà rung lên trước tiên, còn giờ giấc đứng riêng thành một câu ngắn ở cuối.", en: "Now the shaking house comes first, and the time stands alone in a short sentence at the end." }, show: [{ reveal: [[3, 0], [3, 1], [3, 2]] }, { hl: [[2, 2]] }] },
      { say: { vi: "Việc sắp xếp lại các mệnh đề tạo ra hiệu quả gì? Điểm nhấn có thay đổi không? Mở bài trở nên kịch tính hơn hay kém đi? Hãy thảo luận với bạn.", en: "What effect is created by reordering the clauses? Does it change the emphasis? Does it make the opening more or less dramatic? Discuss your thoughts with a partner." }, show: [{ hl: [[0, 0], [2, 0]] }] }
    ]
  }
);
