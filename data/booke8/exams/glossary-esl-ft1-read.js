// 🔑 Key-term cards for the LISTENING and READING questions (Q1–22) of the ESL Grade 6 Final Term 1 exam (book e8).
// Tap an underlined word → what it is · what it is for · an example, plus a link to the lesson idea or "Mở rộng" box.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it; pictures and captions count.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' font-family='sans-serif' font-size='13'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'" + (more || "") + ">" + s + "</text>";
  };
  const EMO = function (x, y, e, size) { return tx(x, y, e, " font-size='" + (size || 28) + "'"); };
  const ar = function (x1, x2, y) {
    return "<path d='M" + x1 + " " + y + " H" + (x2 - 8) + "' stroke-width='1.8'/><polygon points='" + x2 + "," + y + " " +
      (x2 - 9) + "," + (y - 4.5) + " " + (x2 - 9) + "," + (y + 4.5) + "' fill='currentColor' stroke='none'/>";
  };
  const box = function (x, y, w, h) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='8'/>"; };
  const B = " font-weight='bold'";

  const PICS = {
    "esl-discount": { svg: svg(110, box(20, 22, 120, 60) + tx(80, 50, "£50", B) + tx(80, 70, "giá thường") +
        "<path d='M58 46 L102 54' stroke-width='2'/>" + ar(150, 190, 52) + box(200, 22, 100, 60) + tx(250, 50, "£40", B) + tx(250, 70, "−£10 (20% off)")),
      cap: T("Giảm giá: trả ít hơn giá thường.", "A discount: you pay less than the usual price.") },
    "esl-podcast": { svg: svg(110, EMO(70, 70, "🎧", 44) + EMO(160, 70, "📱", 40) + "<path d='M200 40 q14 15 0 30 M214 32 q22 23 0 46' stroke-width='2'/>" +
        tx(270, 60, "▶ ep. 12", B)),
      cap: T("Podcast: chương trình âm thanh tải về điện thoại để nghe.", "A podcast: an audio show you download to listen to.") },
    "esl-distractor": { svg: svg(120, box(20, 14, 280, 26) + tx(160, 32, "A ✗ — lặp từ trong bài, sai ý") + box(20, 48, 280, 26) +
        tx(160, 66, "B ✓ — cùng ý, khác từ", B) + box(20, 82, 280, 26) + tx(160, 100, "C ✗ — ý của người kia")),
      cap: T("Phương án nhiễu trông «có vẻ đúng» nhưng sai.", "Distractors look right but are wrong.") },
    "esl-countryside": { svg: svg(110, "<path d='M0 90 Q80 50 160 80 T320 70' />" + EMO(70, 70, "🌳", 34) + EMO(160, 62, "🏡", 34) + EMO(250, 70, "🐄", 30) +
        EMO(290, 30, "☀️", 22)),
      cap: T("Nông thôn: đồng ruộng, cây cối, ít nhà và ít người.", "The countryside: fields, trees, few houses and few people.") },
    "esl-business-partner": { svg: svg(110, EMO(90, 66, "🧑‍💼", 40) + EMO(230, 66, "👩‍💼", 40) + EMO(160, 62, "🤝", 32) + tx(160, 100, "shop: 50% + 50%")),
      cap: T("Hai người cùng làm chủ một công việc kinh doanh.", "Two people who own and run a business together.") },
    "esl-paraphrase": { svg: svg(110, box(10, 30, 130, 44) + tx(75, 57, "“shuts at six”") + ar(146, 178, 52) + box(184, 30, 126, 44) +
        tx(247, 57, "“closes at 6 p.m.”") + tx(160, 100, "khác từ — cùng ý")),
      cap: T("Diễn đạt lại: nói cùng một ý bằng từ khác.", "Paraphrase: the same idea in different words.") },
    "esl-rather-than": { svg: svg(110, box(30, 30, 110, 44) + tx(85, 57, "hall ✓", B) + box(180, 30, 110, 44) + tx(235, 57, "studio") +
        "<path d='M190 36 L280 68' stroke-width='2'/>" + tx(160, 100, "A rather than B = chọn A, bỏ B")),
      cap: T("«Rather than» = thay vì.", "'Rather than' = instead of.") },
    "esl-on-offer": { svg: svg(110, EMO(80, 70, "👕", 46) + "<path d='M150 30 h120 l20 25 l-20 25 h-120 z' />" + tx(215, 52, "ON OFFER", B) +
        tx(215, 70, "this week")),
      cap: T("Hàng «on offer» đang được bán rẻ hơn thường lệ.", "Goods 'on offer' cost less than usual for a while.") },
    "esl-two-minds": { svg: svg(110, EMO(160, 74, "🤔", 44) + "<circle cx='70' cy='44' r='26'/>" + tx(70, 49, "go?") + "<circle cx='250' cy='44' r='26'/>" +
        tx(250, 49, "stay?") + "<path d='M96 50 L130 62 M224 50 L190 62' stroke-dasharray='3 3'/>"),
      cap: T("Phân vân giữa hai lựa chọn, chưa quyết được.", "Torn between two choices, unable to decide.") },
    "esl-middle-of-nowhere": { svg: svg(110, "<path d='M0 88 H320' />" + EMO(160, 80, "🏠", 30) + "<path d='M10 98 Q160 70 310 98' stroke-dasharray='4 4'/>" +
        tx(40, 40, "← 50 km") + tx(280, 40, "50 km →")),
      cap: T("Một nơi hẻo lánh, rất xa làng mạc và phố xá.", "A lonely place, far from towns and other people.") },
    "esl-decorate": { svg: svg(110, box(40, 20, 140, 70) + "<path d='M40 55 H180' stroke-dasharray='5 4'/>" + EMO(230, 72, "🖌️", 40) + EMO(290, 72, "🪜", 34)),
      cap: T("Trang trí lại: sơn tường, dán giấy, làm đẹp căn phòng.", "Decorating: painting walls or putting up paper to make a room look nice.") },
    "esl-neighbourhood": { svg: svg(110, EMO(50, 70, "🏘️", 34) + EMO(110, 70, "🌳", 30) + EMO(170, 70, "🏬", 30) + EMO(230, 70, "🚲", 28) +
        EMO(285, 70, "🎬", 28) + "<path d='M10 90 H310' />"),
      cap: T("Khu phố: những con đường, nhà cửa, nơi chốn quanh nhà em.", "A neighbourhood: the streets, homes and places around where you live.") },
    "esl-community-spirit": { svg: svg(110, EMO(70, 70, "🧑", 34) + EMO(130, 70, "👵", 34) + EMO(190, 70, "👧", 34) + EMO(250, 70, "🧔", 34) +
        "<path d='M84 56 Q100 40 116 56 M144 56 Q160 40 176 56 M204 56 Q220 40 236 56' stroke-width='2'/>"),
      cap: T("Mọi người hòa thuận, quan tâm và giúp đỡ nhau.", "People get on, care about each other and help each other.") },
    "esl-play-equipment": { svg: svg(110, "<path d='M40 95 L70 25 L100 95 M70 25 H150 M120 25 V70 M150 25 L180 95' />" +
        "<path d='M210 95 V45 H250 L290 95' />" + tx(160, 108, "swings · slide · climbing frame")),
      cap: T("Thiết bị vui chơi: xích đu, cầu trượt, khung leo trèo.", "Play equipment: swings, slides and climbing frames.") },
    "esl-transport-links": { svg: svg(110, "<circle cx='40' cy='55' r='14'/>" + tx(40, 60, "A") + "<circle cx='280' cy='55' r='14'/>" + tx(280, 60, "B") +
        "<path d='M54 55 H266' stroke-dasharray='6 4'/>" + EMO(120, 46, "🚆", 24) + EMO(200, 46, "🚌", 24)),
      cap: T("Các tuyến tàu, xe buýt nối một khu với nơi khác.", "Train and bus routes that connect one place with others.") },
    "esl-scan": { svg: svg(110, box(20, 14, 180, 84) + "<path d='M34 32 H186 M34 48 H186 M34 64 H186 M34 80 H150' stroke-width='1' />" +
        "<rect x='90' y='58' width='60' height='12' fill='currentColor' fill-opacity='0.25' stroke='none'/>" + EMO(250, 70, "🔍", 40)),
      cap: T("Đọc quét: lướt mắt tìm đúng một chi tiết.", "Scanning: moving your eyes fast to find one detail.") },
    "esl-skim": { svg: svg(110, box(20, 14, 180, 84) + "<path d='M34 32 H186 M34 48 H186 M34 64 H186 M34 80 H150' stroke-width='1' />" +
        "<path d='M30 26 Q110 50 190 40 Q110 70 30 70 Q110 92 190 86' stroke-width='2' stroke-dasharray='5 4'/>" + tx(260, 60, "gist?", B)),
      cap: T("Đọc lướt: đọc nhanh cả bài để nắm ý chính.", "Skimming: reading fast to get the general idea.") },
    "esl-purpose": { svg: svg(110, EMO(60, 70, "✍️", 36) + ar(96, 140, 56) + box(146, 26, 160, 60) + tx(226, 50, "to inform?") + tx(226, 70, "to persuade? to explain?")),
      cap: T("Mục đích viết: người viết viết để làm gì.", "The writer's purpose: why the text was written.") },
    "esl-infer": { svg: svg(110, EMO(50, 64, "🌂", 30) + tx(110, 60, "+") + EMO(160, 64, "👢", 30) + ar(196, 232, 56) + EMO(270, 64, "🌧️", 34) +
        tx(160, 102, "manh mối → kết luận")),
      cap: T("Suy luận: dựa vào manh mối để hiểu điều không nói thẳng.", "Inferring: using clues to work out what is not said.") }
  };
  const card = function (id, term, match, what, use, eg, links) {
    const c = { id: id, book: "e8", term: term, match: match, what: what, use: use, links: links };
    if (eg) c.eg = eg;
    return Object.assign(c, PICS[id] || {});
  };

  window.GAME_TERMS.push(
    // ---- listening ----
    card("esl-discount", T("giảm giá", "discount"), ["discount", "giảm giá"],
      T("Một khoản được bớt khỏi giá thường, hay tính bằng phần trăm (%).", "An amount taken off the usual price, often given as a percentage (%)."),
      T("Khi nghe về giá, phân biệt ba con số: giá thường, phần được giảm và giá phải trả sau cùng.", "When you hear about prices, keep three numbers apart: the usual price, the discount and the final price."),
      T("Áo giá £50, giảm 20% → bớt £10 → em trả £40.", "A £50 jacket with a 20% discount → £10 off → you pay £40."),
      [X(1, "1.4"), L(1, "1.4", 0)]),
    card("esl-podcast", T("podcast (chương trình âm thanh)", "podcast"), ["podcast"],
      T("Một chương trình nói (như radio) đăng trên mạng, tải về điện thoại hoặc máy tính để nghe lúc nào cũng được.", "A spoken show, like radio, put online for people to download and listen to at any time."),
      T("Podcast thường chia thành nhiều tập theo một chủ đề: lịch sử, khoa học, học ngoại ngữ…", "Podcasts usually come in episodes on one topic: history, science, learning languages…"),
      T("Ở bài 1.4, em nghe một podcast về nhà thơ Đỗ Phủ (Tu Fu).", "In lesson 1.4 you listen to a podcast about the poet Tu Fu."),
      [L(1, "1.4", 0)]),
    card("esl-distractor", T("phương án nhiễu", "distractor"), ["distractor", "phương án nhiễu"],
      T("Một phương án sai trong câu trắc nghiệm, được viết để trông như đúng.", "A wrong option in a multiple-choice question, written to look right."),
      T("Phương án nhiễu hay lặp lại đúng một từ trong bài nhưng sai ý, nói ý của người kia, hoặc sai thời điểm (năm ngoái / bây giờ).", "Distractors often repeat a word from the text with the wrong meaning, give the other speaker's idea, or have the wrong time (last year / now)."),
      T("Bài nói 'the old one had a cracked screen' → phương án 'the new screen is cracked' là phương án nhiễu.", "The text says 'the old one had a cracked screen' → the option 'the new screen is cracked' is a distractor."),
      [X(2, "2.4")]),
    card("esl-countryside", T("nông thôn", "countryside"), ["countryside", "nông thôn"],
      T("Vùng đất xa thành phố, có đồng ruộng, cây cối, làng nhỏ.", "Land away from towns and cities, with fields, trees and small villages."),
      T("Khi nghe ý kiến về nông thôn, chú ý mỗi người nói nghĩ gì: yên tĩnh, tốt cho sức khỏe, hay vắng vẻ, xa cửa hàng.", "When you hear views about the countryside, note what EACH speaker thinks: peaceful, healthy, or empty and far from shops."),
      T("Many families leave the city to live in the countryside.", "Many families leave the city to live in the countryside."),
      [L(2, "2.4", 8), L(2, "2.4", 1)]),
    card("esl-business-partner", T("đối tác kinh doanh", "business partner"), ["business partner", "đối tác kinh doanh"],
      T("Người cùng sở hữu và điều hành một công việc kinh doanh với mình.", "A person who owns and runs a business together with you."),
      T("Khi bài nghe nhắc 'her new business partner', nghĩa là người đó ĐÃ có đối tác rồi.", "If a speaker says 'her new business partner', she ALREADY has one."),
      T("Two friends opened a café together — they are business partners.", "Two friends opened a café together — they are business partners."),
      [X(2, "2.4")]),
    // ---- reading ----
    card("esl-paraphrase", T("diễn đạt lại", "paraphrase"), ["paraphrase", "diễn đạt lại"],
      T("Nói lại cùng một ý bằng những từ khác.", "Saying the same idea again in different words."),
      T("Trong bài đọc, nghe trắc nghiệm, phương án đúng gần như luôn diễn đạt lại bài, hiếm khi chép nguyên từ.", "In reading and listening tests the right option almost always paraphrases the text; it rarely copies its words."),
      T("'The shop shuts at six' = 'The shop closes at 6 p.m.'", "'The shop shuts at six' = 'The shop closes at 6 p.m.'"),
      [X(2, "2.4"), X(5, "5.5")]),
    card("esl-rather-than", T("thay vì", "rather than"), ["rather than"],
      T("Cụm nối hai thứ: thứ được chọn đứng trước, thứ bị bỏ đứng sau.", "A phrase that joins two things: the one chosen comes first, the one dropped comes after."),
      T("Gặp 'A rather than B' trong thông báo: A là điều mới, B là điều cũ đã bị thay.", "In a notice, 'A rather than B' means A is the new plan and B is the old one that was changed."),
      T("'We'll walk rather than take the bus.' → chúng tôi đi bộ, không đi xe buýt.", "'We'll walk rather than take the bus.' → we walk; we don't take the bus."),
      [L(1, "1.5", 5)]),
    card("esl-on-offer", T("đang giảm giá (on offer)", "on offer"), ["on offer"],
      T("Thành ngữ trong cửa hàng: món hàng đang được bán rẻ hơn thường lệ trong một thời gian.", "A shop phrase: something is being sold more cheaply than usual for a while."),
      T("Gặp 'on offer' trên biển báo, hãy tìm xem rẻ hơn bao nhiêu và trong bao lâu.", "When a sign says 'on offer', look for how much cheaper and for how long."),
      T("'Trainers on offer this week only!'", "'Trainers on offer this week only!'"),
      [X(3, "3.1")]),
    card("esl-two-minds", T("phân vân (in two minds)", "in two minds"), ["in two minds", "two minds", "phân vân"],
      T("Thành ngữ: còn phân vân, chưa quyết được nên làm hay không.", "An idiom: not able to decide whether to do something."),
      T("Không dịch từng chữ ('hai bộ óc'): người nói đang nghĩ cả lý do nên và lý do không nên.", "Don't translate word by word ('two brains'): the speaker is weighing reasons for and against."),
      T("'I'm in two minds about joining the club — it's fun, but it's every Saturday.'", "'I'm in two minds about joining the club — it's fun, but it's every Saturday.'"),
      [X(3, "3.1")]),
    card("esl-middle-of-nowhere", T("nơi hẻo lánh (in the middle of nowhere)", "in the middle of nowhere"), ["in the middle of nowhere", "middle of nowhere"],
      T("Thành ngữ: ở một nơi rất xa làng mạc, phố xá, ít người qua lại.", "An idiom: in a place far away from towns and other people."),
      T("Câu này tả vị trí xa xôi — KHÔNG có nghĩa là nơi đó khó tìm hay không có tên.", "It describes a remote place — it does NOT mean the place is hard to find or has no name."),
      T("'Their farm is in the middle of nowhere — the nearest village is 30 km away.'", "'Their farm is in the middle of nowhere — the nearest village is 30 km away.'"),
      [X(3, "3.1")]),
    card("esl-decorate", T("trang trí lại, sơn sửa", "decorate"), ["decorate", "decorated", "decorating", "sơn sửa"],
      T("Làm đẹp một căn phòng bằng cách sơn tường hoặc dán giấy tường mới.", "To make a room look nicer by painting it or putting up new wallpaper."),
      T("'The room is being decorated' (bị động, tiếp diễn) = người ta đang sơn sửa nó lúc này, nên tạm chưa dùng được.", "'The room is being decorated' (passive, continuous) = people are painting it now, so it can't be used for a while."),
      T("We're decorating my bedroom blue this weekend.", "We're decorating my bedroom blue this weekend."),
      [L(2, "2.4", 1)]),
    card("esl-neighbourhood", T("khu phố, khu dân cư", "neighbourhood"), ["neighbourhood", "neighborhood", "khu phố"],
      T("Khu vực quanh nhà em: các con phố, hàng xóm, cửa hàng, công viên.", "The area around your home: the streets, neighbours, shops and parks."),
      T("Bài viết về khu phố thường kể điểm tốt, điểm chưa tốt và điều người viết muốn thay đổi.", "A text about a neighbourhood usually gives good points, weak points and what the writer would change."),
      T("Anh viết 'neighbourhood', Mỹ viết 'neighborhood'.", "British English writes 'neighbourhood'; American English writes 'neighborhood'."),
      [L(2, "2.5", 8), L(1, "1.5", 1)]),
    card("esl-community-spirit", T("tinh thần cộng đồng", "community spirit"), ["community spirit", "tinh thần cộng đồng"],
      T("Cảm giác mọi người trong một nơi gắn bó, hòa thuận và sẵn lòng giúp đỡ nhau.", "The feeling that people in a place belong together, get on and are happy to help each other."),
      T("Bài đọc thường không gọi tên nó mà tả việc làm: hàng xóm giúp nhau, cùng dọn dẹp, cùng tổ chức lễ hội.", "Texts often don't name it but describe it: neighbours helping, cleaning up together, holding a festival together."),
      T("After the flood, the whole village helped to rebuild the school.", "After the flood, the whole village helped to rebuild the school."),
      [L(2, "2.5", 8)]),
    card("esl-play-equipment", T("thiết bị vui chơi", "play equipment"), ["play equipment"],
      T("Những thứ ở sân chơi để trẻ em leo, trượt, đu: xích đu, cầu trượt, khung leo.", "The things in a playground that children climb, slide or swing on."),
      T("Bài đọc có thể tả chúng bằng nhiều chữ ('things children can climb on') — đó là diễn đạt lại.", "A text may describe them in many words ('things children can climb on') — that is a paraphrase."),
      T("The council put new play equipment in the park.", "The council put new play equipment in the park."),
      [X(2, "2.4")]),
    card("esl-transport-links", T("kết nối giao thông", "transport links"), ["transport links", "transport link"],
      T("Các tuyến tàu, xe buýt, đường sá nối một nơi với những nơi khác.", "The train lines, bus routes and roads that connect a place with other places."),
      T("Nơi có 'good transport links' thì đi lại dễ; không có ga tàu, ít xe buýt là 'poor transport links'.", "A place with good transport links is easy to reach; no station and few buses means poor links."),
      T("Our town has good transport links: trains every 15 minutes and three bus routes.", "Our town has good transport links: trains every 15 minutes and three bus routes."),
      [L(2, "2.4", 1), X(2, "2.4")]),
    card("esl-scan", T("đọc quét", "scan"), ["scan", "scanning", "đọc quét"],
      T("Lướt mắt thật nhanh để tìm đúng một chi tiết: tên, số, ngày, từ khóa.", "Moving your eyes quickly over a text to find one detail: a name, a number, a date, a key word."),
      T("Dùng khi câu hỏi hỏi một chi tiết: tìm từ khóa, rồi đọc kĩ câu chứa nó.", "Use it when a question asks for a detail: find the key word, then read that sentence carefully."),
      T("Tìm 'river' trong đoạn 2 để trả lời câu hỏi về căn hộ.", "Look for 'river' in paragraph 2 to answer a question about the flat."),
      [L(2, "2.5", 5)]),
    card("esl-skim", T("đọc lướt", "skim"), ["skim", "skimming", "đọc lướt"],
      T("Đọc thật nhanh cả bài để nắm ý chính (gist), không dừng ở từng chi tiết.", "Reading a whole text fast to get its gist, without stopping at details."),
      T("Dùng cho câu hỏi về cả bài: bài nói về gì, người viết nghĩ gì, viết để làm gì.", "Use it for questions about the whole text: what it is about, what the writer thinks, why it was written."),
      T("Đọc câu đầu mỗi đoạn và câu kết là cách đọc lướt nhanh.", "Reading the first sentence of each paragraph and the ending is a quick way to skim."),
      [L(1, "1.5", 1)]),
    card("esl-purpose", T("mục đích viết", "purpose"), ["purpose", "mục đích viết"],
      T("Lý do người viết viết bài: để kể, để cung cấp thông tin, để giải thích, để thuyết phục, để khuyên…", "Why the writer wrote the text: to tell a story, inform, explain, persuade, advise…"),
      T("Để tìm mục đích, hỏi: bài viết cho ai, và người đọc phải biết, nghĩ hay làm gì sau khi đọc?", "To find the purpose, ask: who is it for, and what should the reader know, think or do afterwards?"),
      T("Quảng cáo muốn thuyết phục em mua hàng; bản tin thời tiết muốn cung cấp thông tin.", "An advert wants to persuade you to buy; a weather report wants to inform you."),
      [L(1, "1.3", 6), L(6, "6.2", 5)]),
    card("esl-infer", T("suy luận", "infer"), ["infer", "inference", "suy luận"],
      T("Hiểu một điều người viết không nói thẳng, nhờ ghép các manh mối trong bài.", "Working out something the writer does not say directly, by putting clues together."),
      T("Câu hỏi kiểu 'What would X write…?' cần suy luận — nhưng mọi chi tiết vẫn phải khớp với bài.", "Questions like 'What would X write…?' need inference — but every detail must still match the text."),
      T("Áo ướt, cầm ô → có lẽ trời vừa mưa.", "A wet coat and an umbrella → it has probably just rained."),
      [L(2, "2.4", 1)])
  );
})();
