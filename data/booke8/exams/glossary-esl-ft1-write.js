// 🔑 Key-term cards for the ERROR CORRECTION + WRITING questions (Q46–60) of the ESL Grade 6 Final Term 1 exam.
// Tap an underlined word in a question → what it is · what it is for · an example, plus a link to the lesson box.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it — the typed answers
// here are whole sentences, so the examples below use other sentences.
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
  const ar = function (x1, x2, y) { // horizontal arrow →
    return "<path d='M" + x1 + " " + y + " H" + (x2 - 8) + "' stroke-width='1.8'/><polygon points='" + x2 + "," + y + " " +
      (x2 - 9) + "," + (y - 4.5) + " " + (x2 - 9) + "," + (y + 4.5) + "' fill='currentColor' stroke='none'/>";
  };
  const box = function (x, y, w, h, more) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='6'" + (more || "") + "/>"; };
  const B = " font-weight='bold'";
  const SOFT = " fill='currentColor' fill-opacity='0.12'";
  const CROSS = function (x, y) { return "<path d='M" + (x - 7) + " " + (y - 7) + " l14 14 M" + (x + 7) + " " + (y - 7) + " l-14 14' stroke='#e03131' stroke-width='2.2'/>"; };
  const TICK = function (x, y) { return "<path d='M" + (x - 7) + " " + y + " l5 6 l10 -12' stroke='#2f9e44' stroke-width='2.4'/>"; };

  // a bunch of grapes ✓ next to a jar of honey ✓
  const SVG_QTY = svg(130,
    [[60, 30], [74, 30], [88, 30], [67, 44], [81, 44], [74, 58]].map(function (p) { return "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='8'" + SOFT + "/>"; }).join("") +
    "<path d='M74 22 V8 M74 12 q10 -8 18 -2'/>" + tx(74, 92, "a bunch of", B) + tx(74, 108, "grapes / flowers / keys") +
    box(200, 26, 52, 46, SOFT) + box(196, 16, 60, 12) + tx(226, 56, "honey") + tx(226, 92, "a jar of", B) + tx(226, 108, "honey / jam"));

  // the main noun decides the verb; the middle part is crossed out
  const SVG_AGREE = svg(120,
    box(8, 20, 70, 30, SOFT) + tx(43, 40, "The days", B) + box(86, 20, 150, 30, " stroke-dasharray='4 3'") +
    tx(161, 40, "on which shops open") + "<path d='M90 48 L232 22' stroke='#e03131'/>" + box(244, 20, 66, 30, SOFT) + tx(277, 40, "are", B) +
    "<path d='M43 54 Q160 100 277 54' stroke-width='1.2'/>" + tx(160, 96, "danh từ chính ↔ động từ (main noun ↔ verb)"));

  // an action that comes back to the doer
  const SVG_SELF = svg(120,
    "<circle cx='60' cy='30' r='12'/><path d='M60 42 V76 M60 52 L40 64 M60 52 L80 64 M60 76 L46 100 M60 76 L74 100'/>" +
    "<path d='M86 40 C150 0 170 90 92 70' stroke-width='1.8'/><polygon points='90,70 100,64 99,76' fill='currentColor' stroke='none'/>" +
    tx(230, 40, "-self (1 người / one)", B) + tx(230, 64, "-selves (nhiều / many)", B) + tx(230, 92, "yourself · themselves"));

  // -ing word working as a noun (subject)
  const SVG_GERUND = svg(110,
    box(10, 22, 96, 34, SOFT) + tx(58, 44, "Swimming", B) + ar(110, 150, 39) + box(154, 22, 156, 34) + tx(232, 44, "keeps him fit.") +
    tx(58, 80, "chủ ngữ = danh từ") + tx(58, 96, "(subject = noun)") + tx(232, 80, "động từ số ít") + tx(232, 96, "(singular verb)"));

  // two ways to get somewhere: one chosen, one left out
  const SVG_INSTEAD = svg(120,
    "<circle cx='40' cy='60' r='10' fill='currentColor' fill-opacity='0.3'/>" + "<path d='M52 54 Q120 20 190 30' stroke-width='1.8'/><path d='M52 66 Q120 100 190 90' stroke-dasharray='5 4'/>" +
    tx(250, 34, "by bike") + TICK(300, 30) + tx(250, 94, "by bus") + CROSS(300, 90) +
    tx(160, 64, "instead of + V-ing", B));

  // a thought cloud for a wish
  const SVG_WISH = svg(120,
    "<circle cx='40' cy='88' r='12'/><circle cx='70' cy='72' r='5'/><circle cx='86' cy='60' r='7'/>" +
    "<path d='M110 52 C96 20 140 8 160 22 C176 4 226 6 232 26 C262 22 280 52 254 64 C262 90 216 98 200 84 C180 100 130 96 128 76 C100 80 96 58 110 52 Z'" + SOFT + "/>" +
    tx(186, 46, "wish / If only", B) + tx(186, 66, "+ quá khứ (past)") + tx(186, 112, "(điều trái với hiện tại · not true now)"));

  // a planet and stars
  const SVG_WORLD = svg(120,
    "<circle cx='80' cy='60' r='30'" + SOFT + "/><ellipse cx='80' cy='60' rx='50' ry='12' transform='rotate(-15 80 60)'/>" +
    [[170, 30], [200, 70], [240, 36], [276, 80], [150, 96]].map(function (p) {
      return "<path d='M" + p[0] + " " + (p[1] - 8) + " L" + (p[0] + 2.5) + " " + (p[1] - 2) + " L" + (p[0] + 8) + " " + p[1] + " L" + (p[0] + 2.5) + " " + (p[1] + 2) + " L" + p[0] + " " + (p[1] + 8) + " L" + (p[0] - 2.5) + " " + (p[1] + 2) + " L" + (p[0] - 8) + " " + p[1] + " L" + (p[0] - 2.5) + " " + (p[1] - 2) + " Z' fill='currentColor' stroke='none'/>";
    }).join("") + tx(230, 112, "= tuyệt vời (amazing)", B));

  // two opposite ideas joined by one word
  const SVG_ALTHOUGH = svg(110,
    box(8, 24, 120, 34, SOFT) + tx(68, 46, "It was cold") + "<path d='M132 41 H186' stroke-width='1.8' stroke-dasharray='2 3'/>" + tx(159, 34, "although", B) +
    box(190, 24, 122, 34, SOFT) + tx(251, 46, "we swam") + tx(160, 86, "một liên từ thôi — không thêm 'but'") + tx(160, 102, "(one conjunction only — no 'but')"));

  // a person noun followed by preposition + whom
  const SVG_WHOM = svg(110,
    "<circle cx='30' cy='34' r='10'/><path d='M30 44 V70 M30 52 L16 62 M30 52 L44 62'/>" + box(56, 22, 90, 32, SOFT) + tx(101, 43, "the friend", B) +
    box(152, 22, 160, 32) + tx(232, 43, "with whom I travel") + tx(170, 84, "giới từ + whom (người) / which (vật)") + tx(170, 100, "preposition + whom (people) / which (things)"));

  // unless = if … not
  const SVG_UNLESS = svg(100,
    box(10, 20, 110, 36, SOFT) + tx(65, 43, "unless", B) + tx(150, 43, "=", " font-size='20'") + box(178, 20, 132, 36, SOFT) + tx(244, 43, "if … not", B) +
    tx(160, 84, "sau unless: câu khẳng định (positive clause)"));

  const cards = [
    { id: "ftw-quantity-noun", term: T("danh từ chỉ lượng / vật chứa", "quantity noun"),
      match: ["quantity noun", "danh từ chỉ lượng"],
      what: T("Danh từ đứng trước 'of' để đếm thứ không đếm từng cái được, hoặc đựng nhiều cái: a bottle of…, a bag of…, a loaf of…", "A noun before 'of' that measures or holds something: a bottle of…, a bag of…, a loaf of…"),
      use: T("Mỗi đồ vật đi với một danh từ hợp với hình dạng hoặc vật đựng của nó; chọn sai là lỗi dùng từ.", "Each thing goes with a noun that suits its shape or container; the wrong one is a word-choice error."),
      eg: T("a bunch of grapes (chùm) · a jar of honey (lọ) · a carton of milk (hộp giấy) · a loaf of bread (ổ).", "a bunch of grapes · a jar of honey · a carton of milk · a loaf of bread."),
      links: [X(7, "7.1")], svg: SVG_QTY, cap: T("Chùm nho và lọ mật ong: mỗi thứ một danh từ chỉ lượng riêng.", "Grapes come in a bunch, honey in a jar: each thing has its own quantity noun.") },
    { id: "ftw-agreement", term: T("hòa hợp chủ ngữ – động từ", "subject–verb agreement"),
      match: ["verb agreement", "hòa hợp chủ ngữ"],
      what: T("Động từ phải hợp số với danh từ chính của chủ ngữ: số ít đi động từ số ít, số nhiều đi động từ số nhiều.", "The verb must match the main noun of the subject: singular with singular, plural with plural."),
      use: T("Khi giữa chủ ngữ và động từ có cụm giới từ hay mệnh đề dài, gạch bỏ phần giữa rồi kiểm tra lại.", "When a phrase or long clause sits between them, cross out the middle part and check again."),
      eg: T("The keys on the table are mine. · Each of the boys has a bike.", "The keys on the table are mine. · Each of the boys has a bike."),
      links: [X(7, "7.6")], svg: SVG_AGREE, cap: T("Bỏ phần ở giữa: danh từ chính quyết định động từ.", "Skip the middle: the main noun decides the verb.") },
    { id: "ftw-reflexive", term: T("đại từ phản thân", "reflexive pronoun"),
      match: ["reflexive pronoun", "đại từ phản thân"],
      what: T("Đại từ chỉ chính người làm hành động: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.", "A pronoun that points back to the doer: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves."),
      use: T("Dùng khi người làm và người nhận là một; số ít đuôi -self, số nhiều đuôi -selves.", "Use it when the doer and the receiver are the same; singular ends in -self, plural in -selves."),
      eg: T("She taught herself to draw. · Help yourselves to some cake! (Cứ tự nhiên lấy bánh.)", "She taught herself to draw. · Help yourselves to some cake!"),
      links: [X(7, "7.2")], svg: SVG_SELF, cap: T("Hành động quay lại chính người làm.", "The action comes back to the doer.") },
    { id: "ftw-gerund", term: T("danh động từ", "gerund"),
      match: ["gerund", "danh động từ"],
      what: T("Động từ thêm -ing nhưng làm việc của một danh từ: làm chủ ngữ, tân ngữ, hoặc đứng sau giới từ.", "A verb + -ing that does a noun's job: a subject, an object, or the word after a preposition."),
      use: T("Chủ ngữ là danh động từ thì động từ chia số ít; sau giới từ (without, before, by…) luôn dùng V-ing.", "A gerund subject takes a singular verb; after a preposition (without, before, by…) always use -ing."),
      eg: T("Cooking for friends makes me happy. · He left without saying goodbye.", "Cooking for friends makes me happy. · He left without saying goodbye."),
      links: [X(9, "9.4"), X(8, "8.4")], svg: SVG_GERUND, cap: T("Từ -ing làm chủ ngữ như một danh từ.", "An -ing word as the subject, like a noun.") },
    { id: "ftw-instead-of", term: T("instead of (thay vì)", "instead of"),
      match: ["instead of"],
      what: T("Cụm giới từ nghĩa là 'thay vì': chọn việc này, bỏ việc kia.", "A preposition meaning 'in place of': you choose one thing and not the other."),
      use: T("Vì là giới từ nên theo sau là danh từ hoặc V-ing, không phải động từ nguyên mẫu.", "As a preposition it is followed by a noun or an -ing form, never a bare verb."),
      eg: T("She drank water instead of cola. · We played chess instead of watching TV.", "She drank water instead of cola. · We played chess instead of watching TV."),
      links: [X(8, "8.4")], svg: SVG_INSTEAD, cap: T("Chọn một cách, bỏ cách kia.", "One way is chosen, the other is left out.") },
    { id: "ftw-wish", term: T("câu ước (wish / if only)", "wish / if only"),
      match: ["if only", "I wish", "câu ước"],
      what: T("Cách nói mong điều khác với thực tế; 'If only…' mạnh hơn 'I wish…'.", "A way to want things to be different from reality; 'If only…' is stronger than 'I wish…'."),
      use: T("Ước cho hiện tại: lùi động từ về quá khứ đơn ('were' cho mọi ngôi); tiếc chuyện đã qua: quá khứ hoàn thành.", "Present wish: move the verb back to the past simple ('were' for every person); a regret about the past: past perfect."),
      eg: T("I wish it were the weekend. · If only we had a garden!", "I wish it were the weekend. · If only we had a garden!"),
      links: [X(8, "8.2")], svg: SVG_WISH, cap: T("Bong bóng điều ước: điều em mong khác với hiện tại.", "A wish bubble: something you want to be different from now.") },
    { id: "ftw-out-of-this-world", term: T("out of this world (thành ngữ)", "out of this world"),
      match: ["out of this world"],
      what: T("Thành ngữ khen ngợi: tuyệt vời, ngon / đẹp không tưởng.", "An idiom of praise: amazing, extremely good."),
      use: T("Dùng tả món ăn, cảnh đẹp, buổi diễn…; cụm cố định, luôn là 'this world'.", "Use it for food, views, shows…; it is fixed — always 'this world'."),
      eg: T("Her chocolate cake is out of this world!", "Her chocolate cake is out of this world!"),
      links: [X(9, "9.5")], svg: SVG_WORLD, cap: T("Hay đến mức 'không thuộc về thế giới này'.", "So good it seems to come from another world.") },
    { id: "ftw-although", term: T("although (mặc dù)", "although"),
      match: ["although"],
      what: T("Liên từ phụ thuộc nối hai ý trái ngược nhau.", "A subordinating conjunction that joins two opposite ideas."),
      use: T("Mệnh đề có 'although' có thể đứng đầu hoặc cuối câu; KHÔNG dùng thêm 'but'.", "The although-clause can come first or last; never add 'but'."),
      eg: T("Although it was cold, we swam in the sea. (✗ Although…, but…)", "Although it was cold, we swam in the sea. (✗ Although…, but…)"),
      links: [L(5, "5.1", 6), X(5, "5.1")], svg: SVG_ALTHOUGH, cap: T("Một từ nối hai ý trái ngược.", "One word joins two opposite ideas.") },
    { id: "ftw-whom", term: T("whom (mệnh đề quan hệ)", "whom (relative clause)"),
      match: ["whom", "relative clause", "mệnh đề quan hệ"],
      what: T("Đại từ quan hệ chỉ người, dùng làm tân ngữ — nhất là ngay sau giới từ (with whom, to whom).", "A relative pronoun for people used as an object — especially right after a preposition (with whom, to whom)."),
      use: T("Sau giới từ: whom cho người, which cho vật; không dùng 'who' hay 'that' ngay sau giới từ.", "After a preposition: whom for people, which for things; never 'who' or 'that' straight after it."),
      eg: T("The boy to whom I lent my pen is new. · The town in which I grew up is small.", "The boy to whom I lent my pen is new. · The town in which I grew up is small."),
      links: [X(9, "9.3")], svg: SVG_WHOM, cap: T("Giới từ + whom mở mệnh đề nói về người.", "Preposition + whom opens a clause about a person.") },
    { id: "ftw-unless", term: T("unless (trừ khi)", "unless"),
      match: ["unless"],
      what: T("Liên từ nghĩa là 'if… not' (trừ khi, nếu không).", "A conjunction that means 'if… not'."),
      use: T("Mệnh đề sau unless ở dạng khẳng định; dùng được với câu điều kiện loại 1 và loại 2.", "The clause after unless is positive; it works with real and unreal (second) conditionals."),
      eg: T("Unless you water the plant, it will die. (= If you don't water it…)", "Unless you water the plant, it will die. (= If you don't water it…)"),
      links: [X(8, "8.3")], svg: SVG_UNLESS, cap: T("unless chứa sẵn nghĩa phủ định.", "unless already carries the 'not'.") }
  ];
  cards.forEach(function (c) { c.book = "e8"; window.GAME_TERMS.push(c); });
})();
