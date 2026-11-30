// 🔑 Key-term cards for the VOCABULARY AND GRAMMAR questions (Q23–45) of the ESL Grade 6 Final Term 1 paper (book e8).
// Tap an underlined word in a question → what it is · what it is for · an example, plus a link to the lesson idea.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it, so the collocation card
// (Q34) uses other examples, and cards use their own examples rather than the paper's.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  // ---- 🖼️ small own drawings (currentColor so they follow the theme) ----
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif' font-size='13'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'" + (more || "") + ">" + s + "</text>";
  };
  const B = " font-weight='bold'";
  const SM = " font-size='11'";
  const box = function (x, y, w, h, fill) {
    return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='6'" +
      (fill ? " fill='" + fill + "' fill-opacity='0.2'" : "") + "/>";
  };
  const ar = function (x1, x2, y) {   // horizontal arrow →
    return "<path d='M" + x1 + " " + y + " H" + (x2 - 8) + "' stroke-width='1.6'/><polygon points='" + x2 + "," + y + " " +
      (x2 - 9) + "," + (y - 4.5) + " " + (x2 - 9) + "," + (y + 4.5) + "' fill='currentColor' stroke='none'/>";
  };
  const person = function (x, y, s, fill) {   // a small stick figure; s = scale
    return "<circle cx='" + x + "' cy='" + (y - 16 * s) + "' r='" + 5 * s + "'" + (fill ? " fill='" + fill + "' fill-opacity='0.35'" : "") + "/>" +
      "<path d='M" + x + " " + (y - 11 * s) + " V" + (y + 2 * s) + " M" + (x - 7 * s) + " " + (y - 6 * s) + " H" + (x + 7 * s) +
      " M" + x + " " + (y + 2 * s) + " L" + (x - 5 * s) + " " + (y + 12 * s) + " M" + x + " " + (y + 2 * s) + " L" + (x + 5 * s) + " " + (y + 12 * s) + "'/>";
  };

  // keys in single quotes on purpose: tools/merge_glossary.js finds a card by its "id" in double quotes
  const PICS = {
    'v-dep-prep': { svg: svg(130, [["depend", "on", 20], ["listen", "to", 58], ["good", "at", 96]].map(function (r) {
        return box(40, r[2], 100, 28, "#1c7ed6") + tx(90, r[2] + 19, r[0], B) + ar(146, 186, r[2] + 14) + box(192, r[2], 70, 28, "#e8590c") + tx(227, r[2] + 19, r[1], B);
      }).join("")),
      cap: T("Mỗi động từ / tính từ có giới từ riêng của nó — học theo cặp", "Each verb or adjective has its own preposition — learn them in pairs") },
    'v-subject-pos': { svg: svg(110,
        box(14, 30, 110, 32, "#2f9e44") + tx(69, 51, "Swimming", B) + box(132, 30, 70, 32) + tx(167, 51, "keeps") + box(210, 30, 96, 32) + tx(258, 51, "you fit.") +
        tx(69, 20, "chủ ngữ (subject)", SM) + tx(167, 20, "động từ (verb)", SM) + "<path d='M69 66 V80'/>" + tx(69, 98, "ai / cái gì làm hành động?", SM)),
      cap: T("Chủ ngữ đứng trước động từ chính và có vai trò như một danh từ", "The subject comes before the main verb and works like a noun") },
    'v-linking': { svg: svg(120,
        box(10, 20, 110, 40, "#1c7ed6") + tx(65, 45, "ý 1 (idea 1)") + box(200, 20, 110, 40, "#1c7ed6") + tx(255, 45, "ý 2 (idea 2)") +
        "<ellipse cx='148' cy='40' rx='16' ry='9'/><ellipse cx='172' cy='40' rx='16' ry='9'/>" +
        tx(160, 84, "and · but · because · so · if", B) + tx(160, 104, "thêm · đối lập · nguyên nhân · kết quả · điều kiện", SM)),
      cap: T("Từ nối như mắt xích: nối hai ý và cho biết quan hệ giữa chúng", "A linking word is like a chain link: it joins two ideas and shows how they relate") },
    'v-3d-shape': { svg: svg(130,
        "<path d='M30 50 H80 V100 H30 Z M30 50 L48 34 H98 L80 50 M98 34 V84 L80 100' fill='#1c7ed6' fill-opacity='0.12'/>" +
        "<circle cx='160' cy='68' r='32' fill='#e8590c' fill-opacity='0.12'/><ellipse cx='160' cy='68' rx='32' ry='9' stroke-dasharray='3 3'/>" +
        "<path d='M270 30 L245 98 M270 30 L295 98' /><ellipse cx='270' cy='98' rx='25' ry='7' fill='#2f9e44' fill-opacity='0.12'/>" +
        tx(64, 122, "cube") + tx(160, 122, "sphere") + tx(270, 122, "cone")),
      cap: T("Ba hình khối quen thuộc: hình lập phương, hình cầu, hình nón", "Three familiar 3D shapes: a cube, a sphere and a cone") },
    'v-wish-present': { svg: svg(130,
        box(8, 14, 304, 30) + tx(160, 34, "Thực tế (fact): I live far from the sea.") +
        "<path d='M160 50 V64' /><polygon points='160,72 155,62 165,62' fill='currentColor' stroke='none'/>" +
        "<path d='M40 104 Q30 82 62 80 Q80 66 118 74 Q160 62 200 74 Q248 66 268 82 Q296 86 284 104 Q280 122 240 118 Q200 128 160 120 Q110 128 80 118 Q40 122 40 104 Z' fill='#7048e8' fill-opacity='0.12'/>" +
        tx(160, 104, "I wish I lived near the sea.", B)),
      cap: T("Điều ước trái với thực tế: động từ lùi một thì (live → lived)", "A wish that is not true now: the verb moves one tense back (live → lived)") },
    'v-word-family': { svg: svg(140,
        box(115, 10, 90, 30, "#2f9e44") + tx(160, 30, "inform (v)", B) +
        "<path d='M160 40 V58 M60 58 H260 M60 58 V72 M160 58 V72 M260 58 V72'/>" +
        box(10, 72, 100, 30, "#1c7ed6") + tx(60, 92, "information") + box(115, 72, 90, 30, "#e8590c") + tx(160, 92, "informative") + box(215, 72, 95, 30, "#7048e8") + tx(262, 92, "informed") +
        tx(60, 122, "danh từ (n)", SM) + tx(160, 122, "tính từ (adj)", SM) + tx(262, 122, "tính từ (adj)", SM)),
      cap: T("Một gốc từ, nhiều từ loại — hậu tố cho biết từ loại", "One root, many word classes — the suffix shows the class") },
    'v-air-quality': { svg: svg(130,
        "<path d='M20 92 H110 V76 Q100 62 84 62 H50 Q36 62 30 76 H20 Z' fill='currentColor' fill-opacity='0.1'/><circle cx='42' cy='94' r='8'/><circle cx='92' cy='94' r='8'/>" +
        "<path d='M16 84 Q4 74 12 62 Q4 48 18 42 Q22 30 36 34' stroke-dasharray='2 3'/>" +
        "<circle cx='16' cy='40' r='9' fill='gray' fill-opacity='0.35' stroke='none'/><circle cx='30' cy='28' r='11' fill='gray' fill-opacity='0.35' stroke='none'/>" +
        "<path d='M240 104 V70' stroke-width='3'/><circle cx='240' cy='54' r='26' fill='#2f9e44' fill-opacity='0.35'/>" +
        tx(70, 122, "khói xe → không khí bẩn", SM) + tx(240, 122, "cây xanh → không khí sạch", SM)),
      cap: T("Chất lượng không khí: khói bụi làm kém đi, cây xanh làm tốt lên", "Air quality: fumes make it worse, trees make it better") },
    'v-idiom': { svg: svg(120,
        "<path d='M40 90 L120 90 L120 60 L40 72 Z' fill='#fab005' fill-opacity='0.35'/><path d='M40 72 L120 60 L104 50 L40 64 Z' fill='#e8590c' fill-opacity='0.3'/>" +
        "<circle cx='96' cy='50' r='5' fill='#e03131' fill-opacity='0.7' stroke='none'/>" +
        tx(80, 112, "a piece of cake", B) + tx(200, 76, "=", " font-size='22'") + tx(262, 70, "rất dễ", B) + tx(262, 88, "(very easy)")),
      cap: T("Thành ngữ: nghĩa của cả cụm khác hẳn nghĩa từng chữ", "An idiom: the whole phrase means something different from its words") },
    'v-number-prefix': { svg: svg(120,
        "<circle cx='55' cy='60' r='20'/>" + "<circle cx='135' cy='60' r='16'/><circle cx='185' cy='60' r='16'/><path d='M135 60 L160 40 L185 60'/>" +
        "<circle cx='250' cy='66' r='12'/><circle cx='290' cy='66' r='12'/><circle cx='270' cy='40' r='12'/>" +
        tx(55, 104, "uni- / mono- = 1", B) + tx(160, 104, "bi- = 2", B) + tx(270, 104, "tri- = 3", B)),
      cap: T("unicycle, bicycle, tricycle: tiền tố cho biết có mấy bánh", "unicycle, bicycle, tricycle: the prefix tells you how many wheels") },
    'v-quantity': { svg: svg(130,
        "<path d='M30 40 H86 V48 Q94 52 94 62 V100 Q94 108 86 108 H30 Q22 108 22 100 V62 Q22 52 30 48 Z' fill='#e03131' fill-opacity='0.18'/><path d='M28 32 H88 V40 H28 Z'/>" +
        "<path d='M126 100 V74 Q126 50 165 50 Q204 50 204 74 V100 Z' fill='#fab005' fill-opacity='0.3'/>" +
        "<rect x='236' y='70' width='66' height='30' rx='8' fill='#1c7ed6' fill-opacity='0.2'/>" +
        tx(58, 124, "a jar of jam") + tx(165, 124, "a loaf of bread") + tx(269, 124, "a bar of soap")),
      cap: T("Từ chỉ số lượng + of + danh từ: mỗi loại hàng có từ riêng", "Quantity word + of + noun: each kind of goods has its own word") },
    'v-collocation': { svg: svg(120,
        box(20, 20, 90, 34, "#2f9e44") + tx(65, 42, "make", B) + "<path d='M110 30 q10 7 0 14'/>" + box(118, 20, 110, 34, "#2f9e44") + tx(173, 42, "a decision", B) + tx(262, 44, "✓", " font-size='22'") +
        box(20, 70, 90, 34, "#e03131") + tx(65, 92, "do", B) + box(126, 70, 110, 34, "#e03131") + tx(181, 92, "a decision", B) + tx(262, 94, "✗", " font-size='22'")),
      cap: T("Kết hợp từ như hai mảnh ghép khớp nhau: make a decision, không phải do a decision", "A collocation is like two puzzle pieces that fit: make a decision, not do a decision") },
    'v-community-project': { svg: svg(130,
        "<path d='M20 70 L50 46 L80 70 V104 H20 Z M240 70 L270 46 L300 70 V104 H240 Z' fill='#1c7ed6' fill-opacity='0.12'/>" +
        person(120, 88, 1.1, "#2f9e44") + person(160, 88, 1.1, "#e8590c") + person(200, 88, 1.1, "#7048e8") +
        "<path d='M160 40 C150 28 134 36 144 48 L160 62 L176 48 C186 36 170 28 160 40 Z' fill='#e03131' fill-opacity='0.5'/>" +
        tx(160, 124, "người dân cùng làm cho nơi mình sống", SM)),
      cap: T("Dự án cộng đồng: người dân cùng góp sức cho khu phố của mình", "A community project: people working together for their area") },
    'v-ratio': { svg: svg(120,
        person(44, 62, 1.4, "#e8590c") + tx(90, 66, ":", " font-size='28'") +
        person(140, 64, 1, "#1c7ed6") + person(180, 64, 1, "#1c7ed6") + person(220, 64, 1, "#1c7ed6") + person(260, 64, 1, "#1c7ed6") +
        tx(44, 106, "1 giáo viên", SM) + tx(200, 106, "4 học sinh", SM) + tx(160, 18, "1 : 4", B)),
      cap: T("Tỉ lệ so sánh hai số lượng, viết bằng dấu hai chấm", "A ratio compares two amounts, written with a colon") },
    'v-abstract-noun': { svg: svg(130,
        "<path d='M40 50 V104 M40 76 H90 V104 M90 50 V76 M40 50 H90' stroke-width='2'/>" +
        "<path d='M170 76 Q160 56 186 54 Q200 36 228 46 Q256 36 270 56 Q300 58 290 80 Q296 100 266 100 Q240 112 214 102 Q182 110 176 96 Q156 92 170 76 Z' fill='#7048e8' fill-opacity='0.12' stroke-dasharray='4 3'/>" +
        tx(230, 76, "happiness", B) + tx(230, 92, "honesty") + tx(65, 122, "chair: chạm được", SM) + tx(230, 122, "danh từ trừu tượng", SM)),
      cap: T("Danh từ cụ thể chạm được; danh từ trừu tượng chỉ ý tưởng, cảm xúc", "Concrete nouns can be touched; abstract nouns name ideas and feelings") },
    'v-compound-adj': { svg: svg(110,
        box(60, 14, 80, 32, "#1c7ed6") + tx(100, 35, "home", B) + tx(160, 36, "+", " font-size='18'") + box(180, 14, 80, 32, "#1c7ed6") + tx(220, 35, "made", B) +
        "<path d='M160 52 V64'/><polygon points='160,72 155,62 165,62' fill='currentColor' stroke='none'/>" +
        box(80, 74, 160, 30, "#2f9e44") + tx(160, 94, "a home-made cake", B)),
      cap: T("Tính từ ghép: hai từ nối bằng gạch ngang, đứng trước danh từ", "A compound adjective: two words joined by a hyphen, before a noun") },
    'v-second-cond': { svg: svg(120,
        box(10, 20, 140, 34, "#7048e8") + tx(80, 42, "If + past simple", B) + tx(160, 43, ",") + box(170, 20, 140, 34, "#2f9e44") + tx(240, 42, "would + verb", B) +
        tx(160, 84, "If I had wings, I would fly to school.") + tx(160, 104, "(điều không có thật ở hiện tại)", SM)),
      cap: T("Câu điều kiện loại 2: If + quá khứ đơn, would + động từ nguyên mẫu", "Second conditional: If + past simple, would + base verb") },
    'v-closest': { svg: svg(100,
        box(30, 30, 90, 36, "#1c7ed6") + tx(75, 54, "big", B) + tx(160, 58, "≈", " font-size='28'") + box(200, 30, 90, 36, "#1c7ed6") + tx(245, 54, "large", B) +
        tx(160, 90, "thay vào câu — nghĩa không đổi", SM)),
      cap: T("Gần nghĩa nhất: thay vào câu mà nghĩa vẫn giữ nguyên", "Closest in meaning: put it in the sentence and the meaning stays the same") },
    'v-opposite': { svg: svg(110,
        "<circle cx='70' cy='46' r='16' fill='#fab005' fill-opacity='0.5'/><path d='M70 18 V24 M70 68 V74 M42 46 H48 M92 46 H98 M50 26 L54 30 M86 62 L90 66 M50 66 L54 62 M86 30 L90 26'/>" +
        tx(160, 54, "↔", " font-size='28'") +
        "<path d='M250 24 V68 M231 35 L269 57 M231 57 L269 35' stroke='#1c7ed6' stroke-width='2'/>" +
        tx(70, 98, "hot", B) + tx(250, 98, "cold", B)),
      cap: T("Trái nghĩa: hai từ có nghĩa ngược chiều nhau", "Opposite in meaning: two words that point in opposite directions") }
  };

  const card = function (id, term, match, what, use, eg, links) {
    const c = { id: id, book: "e8", term: term, match: match, what: what, use: use, links: links };
    if (eg) c.eg = eg;
    return Object.assign(c, PICS[id] || {});
  };

  window.GAME_TERMS.push(
    card("v-dep-prep", T("giới từ đi kèm", "dependent preposition"), ["giới từ đi kèm", "dependent preposition"],
      T("Giới từ luôn đi sau một động từ, danh từ hay tính từ nhất định, tạo thành một cụm cố định.",
        "A preposition that always follows a particular verb, noun or adjective, making a fixed phrase."),
      T("Không dịch từng chữ từ tiếng Việt được ('phụ thuộc vào' là depend on, không phải depend in) — phải học cả cụm.",
        "You cannot translate it word by word from Vietnamese ('phụ thuộc vào' is depend on, not depend in) — learn the whole phrase."),
      T("depend on, listen to, good at, interested in, arrive in a city.", "depend on, listen to, good at, interested in, arrive in a city."),
      [X(5, "5.6"), L(8, "8.4", 7)]),

    card("v-subject-pos", T("vị trí chủ ngữ", "subject position"), ["vị trí chủ ngữ", "subject position"],
      T("Chỗ đứng trước động từ chính, cho biết ai hoặc cái gì làm hành động.", "The place before the main verb that says who or what does the action."),
      T("Ở vị trí này chỉ dùng từ có vai trò danh từ: một danh từ, một đại từ, hoặc một hành động ở dạng V-ing.",
        "Only noun-like words fit here: a noun, a pronoun, or an action in its -ing form."),
      T("'Swimming keeps you fit.' — 'Swimming' là chủ ngữ của động từ 'keeps'.", "'Swimming keeps you fit.' — 'Swimming' is the subject of the verb 'keeps'."),
      [X(5, "5.6")]),

    card("v-linking", T("từ nối", "linking word"), ["từ nối", "linking word"],
      T("Từ nối hai ý hay hai mệnh đề và cho biết quan hệ giữa chúng.", "A word that joins two ideas or clauses and shows how they are related."),
      T("Mỗi từ nối mang một quan hệ: thêm ý (and), đối lập (but, while), nguyên nhân (because), kết quả (so), điều kiện (if).",
        "Each one shows a relationship: adding (and), contrast (but, while), cause (because), result (so), condition (if)."),
      T("'It was cold, so we stayed inside.' — 'so' nối nguyên nhân với kết quả.", "'It was cold, so we stayed inside.' — 'so' joins a cause to its result."),
      [L(5, "5.1", 6), X(2, "2.6")]),

    card("v-3d-shape", T("hình khối", "3D shape"), ["hình khối", "3D shape"],
      T("Hình có ba chiều — dài, rộng và cao — như cái hộp, quả bóng, cái nón.", "A shape with three dimensions — length, width and height — like a box, a ball or a cone."),
      T("Tên hình khối giúp tả hình dạng đồ vật thật chính xác, trong văn miêu tả cũng như trong môn toán.",
        "Shape names help you describe objects exactly, in descriptive writing as well as in maths."),
      T("Con xúc xắc là hình lập phương (cube); quả bóng đá là hình cầu (sphere).", "A dice is a cube; a football is a sphere."),
      [X(6, "6.6")]),

    card("v-wish-present", T("câu ước ở hiện tại", "wish about the present"), ["câu ước ở hiện tại", "wish about the present"],
      T("Câu dùng 'I wish …' để nói điều mình muốn nhưng trái với thực tế lúc này.", "A sentence with 'I wish …' about something you want that is not true now."),
      T("Động từ sau 'wish' lùi một thì để cho thấy điều ước không có thật.", "The verb after 'wish' moves one tense back to show that the wish is not real."),
      T("Thực tế: I live far from the sea. → Ước: I wish I lived near the sea.", "Fact: I live far from the sea. → Wish: I wish I lived near the sea."),
      [X(4, "4.3")]),

    card("v-word-family", T("họ từ", "word family"), ["họ từ", "word family"],
      T("Nhóm từ cùng một gốc nhưng khác từ loại: động từ, danh từ, tính từ, trạng từ.", "A group of words with the same root but different word classes: verb, noun, adjective, adverb."),
      T("Vị trí trong câu cho biết cần từ loại nào; hậu tố cho biết một từ thuộc từ loại nào.", "The position in the sentence tells you which class you need; the suffix tells you a word's class."),
      T("inform (v) → information (n) → informative (adj).", "inform (v) → information (n) → informative (adj)."),
      [X(4, "4.5"), L(1, "1.6", 3)]),

    card("v-air-quality", T("chất lượng không khí", "air quality"), ["chất lượng không khí", "air quality"],
      T("Mức độ sạch hay bẩn của không khí ta thở.", "How clean or dirty the air we breathe is."),
      T("Khói xe, khói nhà máy làm chất lượng không khí kém đi; cây xanh và ít xe cộ hơn giúp nó tốt lên.",
        "Traffic fumes and factory smoke make air quality worse; trees and fewer vehicles make it better."),
      T("Hà Nội thường có chất lượng không khí kém vào mùa đông.", "Hanoi's air quality is often poor in winter."),
      [X(4, "4.4")]),

    card("v-idiom", T("thành ngữ", "idiom"), ["thành ngữ", "idiom"],
      T("Cụm từ cố định mà nghĩa của cả cụm khác với nghĩa của từng chữ.", "A fixed phrase whose meaning is different from the meanings of its single words."),
      T("Làm lời nói sinh động, thân mật. Phải học nghĩa cả cụm, đừng dịch từng chữ.", "It makes speech lively and informal. Learn the meaning of the whole phrase — never translate it word by word."),
      T("'a piece of cake' = rất dễ (không phải 'một miếng bánh').", "'a piece of cake' = very easy (there is no real cake)."),
      [X(5, "5.2"), L(5, "5.2", 6)]),

    card("v-number-prefix", T("tiền tố chỉ số", "number prefix"), ["tiền tố chỉ số", "number prefix"],
      T("Phần thêm vào đầu một từ để chỉ một con số.", "A beginning added to a word to show a number."),
      T("Biết tiền tố giúp đoán nghĩa từ mới: mono-/uni- = một, bi- = hai, tri- = ba.", "It helps you guess new words: mono-/uni- = one, bi- = two, tri- = three."),
      T("unicycle (xe một bánh), bicycle (xe hai bánh), tricycle (xe ba bánh).", "unicycle (one wheel), bicycle (two wheels), tricycle (three wheels)."),
      [X(4, "4.5"), L(1, "1.6", 3)]),

    card("v-quantity", T("từ chỉ số lượng", "quantity word"), ["từ chỉ số lượng", "quantity word"],
      T("Danh từ chỉ vật đựng hoặc một phần, đứng trước 'of' để đếm những thứ không đếm từng cái được.",
        "A noun for a container or a piece, used before 'of' to count things you cannot count one by one."),
      T("Mỗi loại hàng đi với từ riêng; số nhiều thì thêm -s vào từ chỉ số lượng, không thêm vào danh từ sau 'of'.",
        "Each kind of goods has its own word; for plurals add -s to the quantity word, not to the noun after 'of'."),
      T("a jar of jam, a loaf of bread, two bars of soap.", "a jar of jam, a loaf of bread, two bars of soap."),
      [X(6, "6.6")]),

    card("v-collocation", T("kết hợp từ", "collocation"), ["kết hợp từ", "collocation"],
      T("Những từ thường đi với nhau theo thói quen của người bản ngữ.", "Words that native speakers usually put together."),
      T("Thay một từ bằng từ đồng nghĩa khác sẽ nghe sai, nên phải học cả cụm.", "Swapping one word for a synonym sounds wrong, so learn the whole phrase."),
      T("make a decision (không nói 'do a decision'), do homework, heavy rain (không nói 'strong rain').",
        "make a decision (not 'do a decision'), do homework, heavy rain (not 'strong rain')."),
      [X(4, "4.4")]),

    card("v-community-project", T("dự án cộng đồng", "community project"), ["dự án cộng đồng", "community project"],
      T("Việc mà người dân trong một khu vực cùng làm để giúp nơi mình sống.", "Work that people in one area do together to help the place where they live."),
      T("Làm vườn chung, dọn rác, mở lớp học miễn phí… giúp khu phố sạch đẹp, an toàn và gắn bó hơn.",
        "Shared gardens, clean-ups and free classes make an area cleaner, safer and more friendly."),
      T("Học sinh dọn rác ven sông mỗi Chủ nhật.", "Students clean up the riverbank every Sunday."),
      [X(4, "4.4")]),

    card("v-ratio", T("tỉ lệ", "ratio"), ["tỉ lệ", "ratio"],
      T("Cách so sánh hai số lượng, thường viết bằng dấu hai chấm.", "A way of comparing two amounts, usually written with a colon."),
      T("Cho biết mỗi một phần của thứ này ứng với bao nhiêu phần của thứ kia.", "It shows how many of one thing there are for each one of another."),
      T("1 bác sĩ : 300 người dân.", "1 doctor : 300 people."),
      [X(5, "5.6")]),

    card("v-abstract-noun", T("danh từ trừu tượng", "abstract noun"), ["danh từ trừu tượng", "abstract noun"],
      T("Danh từ chỉ ý tưởng, cảm xúc hay phẩm chất — thứ không nhìn thấy, không chạm được.", "A noun for an idea, a feeling or a quality — something you cannot see or touch."),
      T("Thường tạo từ tính từ hay danh từ khác bằng hậu tố: happy → happiness, kind → kindness, friend → friendship.",
        "Often made with a suffix: happy → happiness, kind → kindness, friend → friendship."),
      T("honesty, happiness, friendship.", "honesty, happiness, friendship."),
      [X(4, "4.4"), L(1, "1.6", 3)]),

    card("v-compound-adj", T("tính từ ghép", "compound adjective"), ["tính từ ghép", "compound adjective"],
      T("Tính từ gồm hai từ nối bằng dấu gạch ngang, đứng trước danh từ.", "An adjective made of two words joined with a hyphen, placed before a noun."),
      T("Giúp nói gọn một ý dài: 'a cake that is made at home' → 'a home-made cake'.", "It says a long idea briefly: 'a cake that is made at home' → 'a home-made cake'."),
      T("a well-known singer, a hand-made bag, a ten-minute walk.", "a well-known singer, a hand-made bag, a ten-minute walk."),
      [X(4, "4.4"), L(1, "1.6", 3)]),

    card("v-second-cond", T("câu điều kiện loại 2", "second conditional"), ["câu điều kiện loại 2", "second conditional", "điều kiện loại 2"],
      T("Câu 'If …' nói về một tình huống không có thật hoặc khó xảy ra ở hiện tại, cùng kết quả tưởng tượng của nó.",
        "An 'If …' sentence about a situation that is unreal or unlikely now, with its imagined result."),
      T("Công thức: If + quá khứ đơn, would / could + động từ nguyên mẫu.", "Pattern: If + past simple, would / could + base verb."),
      T("If I had wings, I would fly to school.", "If I had wings, I would fly to school."),
      [X(4, "4.3")]),

    card("v-closest", T("gần nghĩa nhất", "closest in meaning"), ["gần nghĩa nhất", "closest in meaning"],
      T("Dạng bài chọn từ hay cụm có nghĩa giống nhất với phần gạch chân.", "A task where you choose the word or phrase whose meaning is most like the underlined part."),
      T("Đọc cả câu để hiểu nghĩa trong ngữ cảnh, rồi thử thay từng phương án vào chỗ gạch chân — câu phải giữ nguyên nghĩa.",
        "Read the whole sentence for the meaning in context, then try each option in place of the underlined part — the meaning must stay the same."),
      T("big ≈ large; begin ≈ start.", "big ≈ large; begin ≈ start."),
      [L(4, "4.5", 7)]),

    card("v-opposite", T("trái nghĩa", "opposite in meaning"), ["trái nghĩa", "opposite in meaning", "antonym"],
      T("Dạng bài chọn từ hay cụm có nghĩa ngược với phần gạch chân.", "A task where you choose the word or phrase that means the opposite of the underlined part."),
      T("Xác định phần gạch chân mang nghĩa tích cực hay tiêu cực rồi tìm phương án ngược chiều; cẩn thận bẫy là từ đồng nghĩa.",
        "Decide whether the underlined part is positive or negative, then find the option that points the other way; watch out for synonym traps."),
      T("noisy ↔ quiet; ancient ↔ modern.", "noisy ↔ quiet; ancient ↔ modern."),
      [X(4, "4.5")])
  );
})();
