// 🔑 Key-term cards for the BIOLOGY questions (B1–B12) of the Science 7 exam papers.
// Tap an underlined word in a question → what it is · what it is for · an example, plus a link to the lesson idea.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it — so some cards
// describe a part without naming it and send the child to the lesson instead.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  // ---- 🖼️ pictures: F = a lesson figure (section.figures[n], shown with its real photo if any); own drawings below ----
  // Rule (tested): picture labels and captions count too — e.g. no "chloroplast" on plant-cell, no fungi/bacteria
  // or carbon dioxide on decomposer/respiration, because those are typed answers of parts that use these words.
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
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
  const B = " font-weight='bold'";
  const EMO = function (x, y, e, size) { return tx(x, y, e, " font-size='" + (size || 26) + "'"); };
  const ticks = function (x1, x2, step, y, len) {
    let d = "";
    for (let x = x1; x <= x2; x += step) d += "M" + x + " " + y + " v" + len + " ";
    return "<path d='" + d + "'/>";
  };
  const leaf = function (cx, fill, holes) {
    const ring = function (x, y, r) { return " M" + (x - r) + " " + y + " a" + r + " " + r + " 0 1 0 " + 2 * r + " 0 a" + r + " " + r + " 0 1 0 " + -2 * r + " 0 Z"; };
    return "<path fill-rule='evenodd' fill='" + fill + "' fill-opacity='0.4' d='M" + (cx - 32) + " 72 Q" + (cx - 26) + " 34 " + (cx + 32) + " 40 Q" +
      (cx + 26) + " 86 " + (cx - 32) + " 72 Z" + (holes || []).map(function (h) { return ring(cx + h[0], h[1], h[2]); }).join("") + "'/>" +
      "<path d='M" + (cx - 32) + " 72 L" + (cx + 26) + " 46' stroke-width='1'/>";
  };

  const SVG_RESPIRATION = svg(160,
    tx(40, 52, "thức ăn") + tx(40, 67, "(food)") + ar(75, 112, 58) + tx(40, 108, "oxygen") + ar(75, 112, 104) +
    "<ellipse cx='165' cy='82' rx='52' ry='48' fill='currentColor' fill-opacity='0.08'/>" + tx(165, 62, "tế bào (cell)") +
    "<ellipse cx='165' cy='96' rx='22' ry='11' fill='#e8590c' fill-opacity='0.35'/>" +
    "<path d='M148 96 q4 -7 8 0 t8 0 t8 0 t8 0' stroke-width='1'/>" + tx(165, 124, "ti thể") +
    ar(220, 254, 82) + "<polygon points='284,38 272,62 283,62 277,82 296,54 285,54 292,38' fill='#fab005' fill-opacity='0.85'/>" +
    tx(284, 102, "năng lượng") + tx(284, 117, "(energy)") + tx(160, 152, "→ để vận động, lớn lên, giữ ấm"));

  const SVG_VERTEBRATE = svg(150,
    "<polygon points='26,62 6,44 6,80' fill='#1c7ed6' fill-opacity='0.25'/>" +
    "<ellipse cx='80' cy='62' rx='58' ry='24' fill='#1c7ed6' fill-opacity='0.2'/>" +
    "<circle cx='120' cy='56' r='3' fill='currentColor' stroke='none'/>" +
    "<path d='M34 64 H124' stroke-width='2.5'/>" + ticks(38, 118, 8, 59, 10) +
    "<path d='M80 28 V57' stroke-dasharray='3 2' stroke-width='1'/>" + tx(80, 22, "xương sống (backbone)") +
    "<path d='M160 10 V140' stroke-dasharray='4 3' stroke-width='1'/>" +
    "<path d='M184 62 q12 -14 24 0 t24 0 t24 0 t24 0 t24 0' stroke='#c2255c' stroke-opacity='0.55' stroke-width='10' stroke-linecap='round'/>" +
    tx(80, 108, "cá (fish)", B) + tx(80, 124, "CÓ xương sống") + tx(80, 140, "= vertebrate") +
    tx(240, 108, "giun đất (earthworm)", B) + tx(240, 124, "KHÔNG có xương sống") + tx(240, 140, "= invertebrate"));

  const VCLASS = [["🐟", "cá (fish)", "vảy, thở bằng mang, có vây", "#1c7ed6"],
    ["🐸", "lưỡng cư (amphibians)", "da ẩm, trơn; đẻ trứng trong nước", "#2e9d4a"],
    ["🦎", "bò sát (reptiles)", "vảy khô; trứng có vỏ dai", "#e8590c"],
    ["🐦", "chim (birds)", "lông vũ, cánh, mỏ; trứng vỏ cứng", "#fab005"],
    ["🐄", "thú (mammals)", "có lông mao; nuôi con bằng sữa", "#c2255c"]];
  const SVG_VCLASS = svg(212, tx(160, 18, "Động vật có xương sống: 5 lớp", B) + VCLASS.map(function (r, i) {
    const y = 28 + i * 36;
    return "<rect x='6' y='" + y + "' width='308' height='33' rx='6' fill='" + r[3] + "' fill-opacity='0.18' stroke-width='1'/>" +
      EMO(28, y + 25, r[0], 20) + "<text x='50' y='" + (y + 21) + "' fill='currentColor' stroke='none' font-weight='bold'>" + r[1] + "</text>";
  }).join(""));   // names only: the features of each class are what B9's key asks the learner to use

  const SVG_DECOMPOSER = svg(172,
    leaf(50, "#a0522d") + ar(90, 120, 62) +
    leaf(160, "#a0522d", [[2, 56, 6], [14, 62, 4], [-12, 66, 5]]) +
    "<g fill='currentColor' stroke='none'><circle cx='154' cy='48' r='2'/><circle cx='170' cy='50' r='2'/><circle cx='180' cy='64' r='2'/>" +
    "<circle cx='166' cy='70' r='2'/><circle cx='142' cy='72' r='2'/><circle cx='150' cy='60' r='2'/><circle cx='186' cy='52' r='2'/></g>" +
    ar(200, 230, 62) +
    "<path d='M232 84 H312' stroke-width='2'/><g fill='#a0522d' fill-opacity='0.6' stroke='none'><circle cx='245' cy='90' r='3'/>" +
    "<circle cx='258' cy='94' r='2'/><circle cx='282' cy='91' r='3'/><circle cx='298' cy='95' r='2'/><circle cx='270' cy='97' r='2.5'/></g>" +
    "<path d='M272 84 V54' stroke='#2e9d4a' stroke-width='2'/>" +
    "<path d='M272 66 q-14 -10 -18 -2 q8 8 18 2 Z M272 58 q14 -12 18 -4 q-8 8 -18 4 Z' fill='#2e9d4a' fill-opacity='0.5' stroke='#2e9d4a'/>" +
    tx(50, 112, "lá chết") + tx(50, 127, "(dead leaf)") + tx(160, 112, "bị ăn dần,") + tx(160, 127, "vỡ vụn") +
    tx(272, 112, "chất dinh dưỡng") + tx(272, 127, "về đất → cây lớn") +
    "<circle cx='34' cy='154' r='2.5' fill='currentColor' stroke='none'/>" +
    "<text x='44' y='158' fill='currentColor' stroke='none'>= sinh vật phân giải (phóng to)</text>");

  const CHAIN = [["🌾", "lúa", "sản xuất", "producer"], ["🐀", "chuột", "bậc 1", "primary"],
    ["🐍", "rắn", "bậc 2", "secondary"], ["🦉", "cú", "bậc 3", "tertiary"]];
  const SVG_PRIMARY = svg(150, tx(160, 13, "→ = “bị ăn bởi” (is eaten by)") +
    "<rect x='82' y='20' width='76' height='102' rx='8' fill='#fab005' fill-opacity='0.22' stroke-width='1.2'/>" +
    CHAIN.map(function (c, i) {
      const x = 40 + i * 80;
      return EMO(x, 54, c[0], 28) + tx(x, 78, c[1], B) + tx(x, 100, c[2], B) + tx(x, 116, c[3], " font-size='12'") +
        (i < 3 ? ar(x + 20, x + 60, 44) : "");
    }).join("") +
    "<path d='M86 124 V130 H314 V124' stroke-width='1'/>" + tx(200, 145, "sinh vật tiêu thụ (consumers)"));

  const SVG_PLANKTON = svg(160,
    "<rect x='0' y='30' width='320' height='130' fill='#1c7ed6' fill-opacity='0.08' stroke='none'/>" +
    "<path d='M0 30 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0' stroke='#1c7ed6'/>" +
    "<circle cx='20' cy='14' r='8' fill='#fab005' fill-opacity='0.85' stroke='none'/>" +
    "<circle cx='50' cy='80' r='34' stroke-width='2'/>" +
    "<g fill='#2e9d4a' fill-opacity='0.5' stroke='#2e9d4a' stroke-width='1'><circle cx='36' cy='66' r='5'/><circle cx='46' cy='66' r='5'/>" +
    "<circle cx='56' cy='66' r='5'/><ellipse cx='62' cy='88' rx='10' ry='4'/><ellipse cx='36' cy='92' rx='4' ry='7'/>" +
    "<circle cx='50' cy='100' r='4'/><circle cx='68' cy='72' r='3'/></g>" +
    tx(50, 132, "sinh vật phù du") + tx(50, 147, "(phóng to)") +
    ar(90, 118, 80) + EMO(140, 90, "🦐") + ar(160, 190, 80) + EMO(212, 90, "🐟") + ar(232, 262, 80) + EMO(284, 90, "🦈") +
    tx(140, 132, "tôm nhỏ") + tx(212, 132, "cá nhỏ") + tx(284, 132, "cá mập") +
    tx(140, 147, "shrimp", " font-size='12'") + tx(212, 147, "small fish", " font-size='12'") + tx(284, 147, "shark", " font-size='12'"));

  const SVG_RAINFOREST = svg(170,
    "<g fill='currentColor' fill-opacity='0.15' stroke='none'><circle cx='50' cy='22' r='12'/><circle cx='66' cy='16' r='14'/><circle cx='82' cy='22' r='12'/></g>" +
    "<path d='M50 38 l-3 8 M62 38 l-3 8 M74 38 l-3 8 M86 38 l-3 8' stroke='#1c7ed6'/>" +
    "<circle cx='292' cy='22' r='11' fill='#fab005' fill-opacity='0.85' stroke='none'/>" +
    "<path d='M292 4 v-3 M310 22 h3 M274 22 h-3 M305 9 l2 -2 M279 9 l-2 -2' stroke='#fab005'/>" +
    tx(176, 26, "nóng + mưa quanh năm", B) +
    "<path d='M0 152 H320' stroke-width='2'/>" +
    "<path d='M60 152 V76 M135 152 V92 M205 152 V92 M268 152 V92 M100 152 V128 M236 152 V128' stroke='#8b5a2b' stroke-width='3'/>" +
    "<g fill='#2e9d4a' fill-opacity='0.4' stroke='#2e9d4a'><circle cx='60' cy='68' r='20'/>" +
    "<ellipse cx='135' cy='86' rx='36' ry='18'/><ellipse cx='205' cy='84' rx='36' ry='19'/><ellipse cx='268' cy='86' rx='34' ry='18'/>" +
    "<circle cx='100' cy='124' r='12'/><circle cx='236' cy='124' r='12'/></g>" +
    EMO(210, 84, "🦜", 18) + EMO(150, 112, "🦥", 18) + EMO(290, 148, "🐆", 22) + EMO(60, 74, "🦅", 16));

  const PICS = {
    "plant-cell": { fig: [F(1, "1.1", 0), F(1, "1.4", 0)] },
    "animal-cell": { fig: [F(1, "1.2", 5), F(1, "1.2", 1)] },
    "palisade-cell": { fig: [F(1, "1.3", 6), F(1, "1.4", 2)] },
    "root-hair-cell": { fig: [F(1, "1.3", 5)] },
    "chloroplast": { fig: [F(1, "1.3", 6), F(1, "1.1", 2)] },
    "cell-wall": { fig: [F(1, "1.1", 1), F(1, "1.4", 0)] },
    "cell-membrane": { fig: [F(1, "1.1", 1), F(1, "1.2", 1)] },
    "cytoplasm": { fig: [F(1, "1.2", 1), F(1, "1.2", 5)] },
    "nucleus": { fig: [F(1, "1.2", 5), F(1, "1.2", 1)] },
    "vacuole": { fig: [F(1, "1.1", 2), F(1, "1.3", 5)] },
    "organelle": { fig: [F(1, "1.2", 1)] },
    "photosynthesis": { fig: [F(7, "7.2", 0), F(1, "1.3", 6)] },
    "microscope": { fig: [F(1, "1.1", 4), F(1, "1.1", 6)] },
    "function": { fig: [F(1, "1.3", 0), F(1, "1.3", 1)] },
    "organism": { fig: [F(1, "1.4", 4), F(4, "4.1", 2)] },
    "life-characteristics": { fig: [F(4, "4.1", 0), F(4, "4.1", 3)] },
    "respiration": { svg: SVG_RESPIRATION,
      cap: T("Trong mỗi tế bào, thức ăn và oxygen cho ra năng lượng; ti thể là nơi năng lượng được giải phóng",
        "In every cell, food and oxygen give energy; mitochondria are where the energy is released") },
    "virus": { fig: [F(4, "4.2", 2), F(4, "4.2", 0)] },
    "replicate": { fig: [F(4, "4.2", 5)] },
    "living-cell": { fig: [F(4, "4.2", 4)] },
    "protein": { fig: [F(4, "4.2", 1)] },
    "species": { fig: [F(4, "4.3", 0), F(4, "4.3", 2)] },
    "vertebrate": { svg: SVG_VERTEBRATE,
      cap: T("Cá có xương sống bên trong cơ thể; giun đất thì không", "A fish has a backbone inside its body; an earthworm does not") },
    "vertebrate-class": { svg: SVG_VCLASS,
      cap: T("Năm lớp động vật có xương sống — đặc điểm của từng lớp có trong Mở rộng 4.4", "The five classes of vertebrates — the features of each are in Going further 4.4") },
    "classification-key": { fig: [F(4, "4.4", 0), F(4, "4.4", 3)] },
    "decomposer": { svg: SVG_DECOMPOSER,
      cap: T("Sinh vật phân giải ăn lá chết, làm nó vỡ vụn và trả chất dinh dưỡng về đất cho cây",
        "Decomposers feed on a dead leaf, break it down and return its nutrients to the soil for plants") },
    "food-chain": { fig: [F(7, "7.2", 3)] },
    "food-web": { fig: [F(7, "7.2", 4)] },
    "herbivore": { fig: [F(7, "7.2", 3), F(7, "7.2", 2)] },
    "primary-consumer": { svg: SVG_PRIMARY,
      cap: T("Trong lúa → chuột → rắn → cú, chuột là sinh vật tiêu thụ bậc 1: nó ăn thẳng sinh vật sản xuất",
        "In rice → rat → snake → owl, the rat is the primary consumer: it eats the producer directly") },
    "plankton": { svg: SVG_PLANKTON,
      cap: T("Sinh vật phù du giống tảo tự tạo thức ăn từ ánh sáng, nên đứng đầu chuỗi thức ăn ở biển",
        "Plant-like plankton make food from light, so they start ocean food chains") },
    "rainforest": { svg: SVG_RAINFOREST,
      cap: T("Rừng mưa: nóng và mưa nhiều quanh năm; rất nhiều loài sống ở các tầng cây khác nhau",
        "A rainforest: hot and rainy all year; a huge number of species live at different levels of the trees") }
  };

  const card = function (id, term, match, what, use, eg, links) {
    const c = { id: id, book: "s7", term: term, match: match, what: what, use: use, links: links };
    if (eg) c.eg = eg;
    return Object.assign(c, PICS[id] || {});
  };

  window.GAME_TERMS.push(
    // ---- cells (unit 1) ----
    card("plant-cell", T("tế bào thực vật", "plant cell"), ["plant cell", "tế bào thực vật"],
      T("Đơn vị nhỏ nhất cấu tạo nên cơ thể cây. Lá, thân, rễ đều được xây từ hàng triệu tế bào như vậy.",
        "The smallest building block of a plant. Leaves, stems and roots are all built from millions of these cells."),
      T("Tế bào thực vật có đủ các phần mà mọi tế bào đều có, cộng thêm vài phần riêng giúp cây đứng vững và tự làm thức ăn.",
        "A plant cell has the parts every cell has, plus a few extra parts that help a plant stay firm and make its own food."),
      T("Trên hình vẽ, tế bào thực vật thường có dạng gần hình chữ nhật, viền ngoài dày. Bài 1.2 dạy cách phân biệt nó với tế bào động vật.",
        "In a diagram a plant cell usually looks like a box with a thick outline. Lesson 1.2 shows how to tell it from an animal cell."),
      [L(1, "1.2", 7), L(1, "1.1", 0)]),

    card("animal-cell", T("tế bào động vật", "animal cell"), ["animal cell", "tế bào động vật"],
      T("Đơn vị nhỏ nhất cấu tạo nên cơ thể động vật — cả cơ thể em nữa.",
        "The smallest building block of an animal's body — your body too."),
      T("Nó có màng tế bào, tế bào chất và nhân, giống tế bào thực vật; nhưng thiếu vài phần mà chỉ tế bào thực vật mới có (xem bài 1.2).",
        "It has a cell membrane, cytoplasm and a nucleus, like a plant cell, but it lacks some parts that only plant cells have (see lesson 1.2)."),
      T("Tế bào má lấy bằng tăm bông, nhuộm xanh methylen rồi soi kính hiển vi: hình dạng tròn méo, không đều.",
        "Cheek cells collected with a cotton bud and stained with methylene blue: under the microscope they have uneven, roundish shapes."),
      [L(1, "1.2", 1), L(1, "1.2", 2)]),

    card("palisade-cell", T("tế bào mô giậu", "palisade cell"), ["palisade cell", "tế bào mô giậu"],
      T("Một loại tế bào chuyên hoá của thực vật, hình cột dài, xếp sát nhau ngay dưới mặt trên của lá.",
        "A specialised plant cell, shaped like a tall column, packed side by side just under the top surface of a leaf."),
      T("Chức năng của nó là làm thức ăn cho cây bằng quang hợp. Nằm gần mặt trên nên nó nhận được nhiều ánh sáng nhất.",
        "Its function is to make food for the plant by photosynthesis. Being near the top of the leaf, it gets the most light."),
      T("Trên hình, nó là tế bào dài đứng thẳng, chứa rất nhiều hạt nhỏ màu xanh lá.",
        "In a diagram it is a tall upright cell crowded with many small green bodies."),
      [L(1, "1.3", 10), L(1, "1.3", 1)]),

    card("root-hair-cell", T("tế bào lông hút", "root hair cell"), ["root hair cell", "tế bào lông hút"],
      T("Một loại tế bào chuyên hoá ở mặt ngoài của rễ cây, có một phần kéo dài ra như sợi lông mảnh.",
        "A specialised cell on the outside of a plant's root, with a long thin part sticking out like a hair."),
      T("Sợi lông dài giúp tế bào chạm vào nhiều đất hơn, nhờ vậy hút nước và muối khoáng tốt hơn.",
        "The long hair lets the cell touch more soil, so it can take in water and mineral salts better."),
      T("Trên hình, nó giống một tế bào có \"cái đuôi\" dài thò vào giữa các hạt đất.",
        "In a diagram it looks like a cell with a long \"tail\" reaching out between soil particles."),
      [L(1, "1.3", 9), X(1, "1.3")]),

    card("chloroplast", T("lục lạp", "chloroplast"), ["chloroplast", "lục lạp"],
      T("Một bào quan nhỏ màu xanh lá, chỉ có ở một số tế bào thực vật. Màu xanh là do chất diệp lục bên trong.",
        "A small green organelle found only in some plant cells. Its green colour comes from chlorophyll inside it."),
      T("Đây là nơi cây dùng năng lượng ánh sáng để tự làm ra thức ăn — tức là quang hợp.",
        "This is where the plant uses light energy to make its own food — that is, photosynthesis."),
      T("Trên hình tế bào, đó là những hạt nhỏ hình bầu dục tô màu xanh lá. Tế bào ở chỗ tối (rễ, củ hành) không có chúng.",
        "In a cell diagram they are the small oval bodies coloured green. Cells kept in the dark (roots, onion bulbs) do not have them."),
      [L(1, "1.1", 5), X(1, "1.1")]),

    card("cell-wall", T("thành tế bào", "cell wall"), ["cell wall", "thành tế bào"],
      T("Lớp vỏ cứng, dày ở phía ngoài cùng của tế bào thực vật, bao quanh màng tế bào.",
        "The stiff, thick layer on the very outside of a plant cell, around the cell membrane."),
      T("Nó giữ cho tế bào có hình dạng cố định và nâng đỡ cây. Tế bào động vật không có nó nên hình dạng hay thay đổi.",
        "It keeps the cell in shape and supports the plant. Animal cells do not have one, so their shape changes easily."),
      T("Trên hình, đó là đường viền ngoài cùng, dày nhất. Hooke đã nhìn thấy thành tế bào khi soi lát bần.",
        "In a diagram it is the outermost, thickest outline. Hooke saw cell walls when he looked at a slice of cork."),
      [L(1, "1.1", 1), X(1, "1.2")]),

    card("cell-membrane", T("màng tế bào", "cell membrane"), ["cell membrane", "màng tế bào"],
      T("Lớp màng rất mỏng bao quanh tế bào chất. Mọi tế bào, thực vật hay động vật, đều có.",
        "A very thin layer around the cytoplasm. Every cell, plant or animal, has one."),
      T("Nó kiểm soát chất nào được đi vào và đi ra khỏi tế bào.",
        "It controls what goes into and out of the cell."),
      T("Ở tế bào động vật, đó là đường viền ngoài cùng; ở tế bào thực vật, đó là đường mảnh nằm ngay bên trong lớp vỏ dày.",
        "In an animal cell it is the outer outline; in a plant cell it is the thin line just inside the thick outer layer."),
      [L(1, "1.1", 2)]),

    card("cytoplasm", T("tế bào chất", "cytoplasm"), ["cytoplasm", "tế bào chất"],
      T("Chất giống thạch lấp đầy bên trong tế bào; các bào quan nằm trong đó.",
        "The jelly-like material that fills the inside of a cell; the organelles sit in it."),
      T("Nhiều phản ứng hoá học giữ cho tế bào sống diễn ra trong tế bào chất.",
        "Many of the chemical reactions that keep the cell alive happen in the cytoplasm."),
      T("Trên hình, đó là vùng nền (thường tô chấm hoặc màu nhạt) bao quanh nhân.",
        "In a diagram it is the background area (often dotted or lightly shaded) around the nucleus."),
      [L(1, "1.1", 3)]),

    card("nucleus", T("nhân tế bào", "nucleus"), ["nucleus", "nuclei", "nhân tế bào"],
      T("Một khối tròn, sẫm màu bên trong tế bào. Số nhiều tiếng Anh: nuclei.",
        "A round, dark body inside the cell. Plural: nuclei."),
      T("Nhân điều khiển mọi hoạt động của tế bào — giống như \"bộ não\" của tế bào.",
        "The nucleus controls everything the cell does — like the cell's \"brain\"."),
      T("Khi nhuộm xanh methylen, nhân bắt màu đậm nên nổi rõ trên nền tế bào chất.",
        "Methylene blue stains the nucleus darkly, so it stands out from the cytoplasm."),
      [L(1, "1.1", 3), X(1, "1.2")]),

    card("vacuole", T("không bào", "vacuole"), ["vacuole", "sap vacuole", "không bào"],
      T("Một khoang lớn ở giữa tế bào thực vật, chứa đầy dịch tế bào (nước có hoà tan đường, muối).",
        "A large space in the middle of a plant cell, filled with cell sap (water with sugars and salts dissolved in it)."),
      T("Khi không bào đầy dịch, nó ép ra ngoài giúp tế bào căng, cây đứng thẳng. Thiếu nước, cây héo.",
        "When it is full of sap it pushes outwards, keeping the cell firm and the plant upright. Without water the plant wilts."),
      T("Trên hình tế bào thực vật, đó là khoảng trống to nhất ở chính giữa.",
        "In a plant cell diagram it is the biggest empty-looking space in the middle."),
      [L(1, "1.1", 4)]),

    card("organelle", T("bào quan", "organelle"), ["organelle", "bào quan"],
      T("Một \"bộ phận\" nhỏ bên trong tế bào, mỗi bộ phận làm một việc riêng — giống các cơ quan trong cơ thể.",
        "A small \"part\" inside a cell that does its own job — like the organs inside a body."),
      T("Nhờ chia việc cho các bào quan, tế bào làm được nhiều việc cùng lúc: điều khiển, giải phóng năng lượng, làm thức ăn…",
        "Sharing the work between organelles lets a cell do many jobs at once: controlling, releasing energy, making food…"),
      T("Nhân (điều khiển tế bào) và ti thể (giải phóng năng lượng từ thức ăn) là hai bào quan có cả ở tế bào động vật.",
        "The nucleus (controls the cell) and mitochondria (release energy from food) are two organelles found in animal cells too."),
      [L(1, "1.1", 3), L(1, "1.1", 5)]),

    card("photosynthesis", T("quang hợp", "photosynthesis"), ["photosynthesis", "quang hợp"],
      T("Quá trình cây dùng năng lượng ánh sáng Mặt Trời để tự làm ra thức ăn.",
        "The process in which a plant uses energy from sunlight to make its own food."),
      T("Đó là cách cây \"ăn\" (dinh dưỡng). Thức ăn cây làm ra cũng là điểm bắt đầu của mọi chuỗi thức ăn.",
        "It is how a plant feeds (nutrition). The food plants make is also where every food chain begins."),
      T("Lá cây ngoài nắng làm được thức ăn; để cây trong tủ tối lâu ngày thì cây yếu dần.",
        "A leaf in sunlight can make food; a plant left in a dark cupboard for days grows weak."),
      [L(1, "1.3", 10), L(4, "4.1", 2), L(7, "7.2", 2)]),

    card("microscope", T("kính hiển vi", "microscope"), ["microscope", "kính hiển vi"],
      T("Dụng cụ có thấu kính phóng to vật rất nhỏ để ta nhìn thấy, ví dụ tế bào.",
        "An instrument with lenses that makes very small things, such as cells, look big enough to see."),
      T("Không có kính hiển vi thì không ai thấy được tế bào. Virus còn nhỏ hơn nữa, phải dùng kính hiển vi điện tử.",
        "Without a microscope nobody could see cells. Viruses are even smaller and need an electron microscope."),
      T("Thị kính 10× với vật kính 40× cho ảnh phóng to 10 × 40 = 400 lần.",
        "A 10× eyepiece with a 40× objective makes the image 10 × 40 = 400 times bigger."),
      [L(1, "1.1", 7), L(4, "4.2", 1)]),

    card("function", T("chức năng", "function"), ["function", "chức năng"],
      T("Công việc mà một bộ phận hay một loại tế bào làm, vai trò của nó.",
        "The job that a part or a kind of cell does — its role."),
      T("Hỏi \"chức năng là gì?\" nghĩa là hỏi \"nó làm việc gì cho tế bào / cho cơ thể?\". Hãy trả lời cụ thể bằng một động từ.",
        "\"What is its function?\" means \"what job does it do for the cell or the body?\". Answer with a precise action word."),
      T("Chức năng của tế bào hồng cầu là mang oxygen đi khắp cơ thể.",
        "The function of a red blood cell is to carry oxygen around the body."),
      [L(1, "1.3", 0), L(1, "1.3", 1)]),

    // ---- living things, viruses, species, classification (unit 4) ----
    card("organism", T("sinh vật", "organism"), ["organism", "living organism", "sinh vật"],
      T("Một vật sống bất kì: cây, con vật, con người, kể cả những sinh vật nhỏ xíu chỉ thấy được qua kính hiển vi.",
        "Any living thing: a plant, an animal, a person, even tiny living things you can only see through a microscope."),
      T("Mọi sinh vật đều có đủ bảy đặc trưng sống; nhờ đó ta phân biệt vật sống với vật không sống (như ô tô).",
        "Every organism shows the seven characteristics of life; that is how we tell living things from non-living things (like a car)."),
      T("Con hổ, cây lúa và chính em đều là sinh vật; hòn đá thì không.",
        "A tiger, a rice plant and you are all organisms; a stone is not."),
      [L(4, "4.1", 1), L(1, "1.1", 0)]),

    card("life-characteristics", T("đặc trưng của sinh vật", "characteristics of living things"),
      ["characteristic", "đặc trưng của sinh vật", "đặc trưng"],
      T("Bảy dấu hiệu mà mọi vật sống đều có, nhớ bằng chữ MRS GREN: vận động, hô hấp, cảm ứng, sinh trưởng, sinh sản, bài tiết, dinh dưỡng.",
        "The seven signs that all living things show, remembered as MRS GREN: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."),
      T("Một vật phải có đủ cả bảy đặc trưng mới là sinh vật. Ô tô chạy được, \"ăn\" xăng nhưng không lớn lên và không sinh sản.",
        "Something must show all seven to be alive. A car moves and \"feeds\" on fuel, but it does not grow or reproduce."),
      T("Cây cũng vận động, chỉ là chậm: ngọn cây hướng về phía ánh sáng, lá cây trinh nữ cụp lại khi bị chạm.",
        "Plants move too, just slowly: shoots turn towards light, and mimosa leaves fold up when touched."),
      [L(4, "4.1", 1), X(4, "4.1")]),

    card("respiration", T("hô hấp", "respiration"), ["respiration", "respire", "hô hấp"],
      T("Quá trình xảy ra bên trong mọi tế bào sống: thức ăn bị phân giải để giải phóng năng lượng.",
        "A process inside every living cell: food is broken down to release energy."),
      T("Năng lượng đó giúp sinh vật vận động, lớn lên và giữ ấm. Hô hấp KHÔNG chỉ là \"thở\" — cây không thở nhưng vẫn hô hấp cả ngày lẫn đêm.",
        "That energy lets organisms move, grow and keep warm. Respiration is NOT just breathing — plants do not breathe, yet they respire day and night."),
      T("Ti thể là bào quan nơi năng lượng được giải phóng từ thức ăn. Đống ủ phân ấm lên vì sinh vật trong đó hô hấp.",
        "Mitochondria are the organelles where energy is released from food. A compost heap gets warm because the organisms in it respire."),
      [L(4, "4.1", 8), L(1, "1.1", 5)]),

    card("virus", T("virus", "virus"), ["virus"],
      T("Một mầm bệnh cực kì nhỏ, nhỏ hơn tế bào của em hàng trăm lần. Nó có lớp vỏ protein, bên trong là RNA mang \"lời chỉ dẫn\".",
        "An extremely tiny germ, hundreds of times smaller than one of your cells. It has a protein coat with RNA \"instructions\" inside."),
      T("Virus không có màng tế bào hay tế bào chất. Nó chỉ tạo ra virus mới được khi chui vào trong một tế bào sống.",
        "A virus has no cell membrane or cytoplasm. It can only make new viruses once it gets inside a living cell."),
      T("Virus cúm H3N2, virus SARS-CoV-2 (gây Covid-19), virus sốt xuất huyết do muỗi vằn truyền.",
        "The H3N2 flu virus, SARS-CoV-2 (which causes Covid-19), the dengue virus spread by mosquitoes."),
      [L(4, "4.2", 0), L(4, "4.2", 2)]),

    card("replicate", T("nhân lên (replicate)", "replicate"), ["replicate", "replication", "nhân lên", "sự nhân lên"],
      T("Tạo ra bản sao của chính mình, rất nhiều lần. Danh từ: replication — sự nhân lên.",
        "To make copies of itself, again and again. The noun is replication."),
      T("Virus buộc tế bào sống sao chép RNA của nó và lắp ráp thành rất nhiều virus mới; vì thế bệnh lan nhanh trong cơ thể.",
        "A virus forces a living cell to copy its RNA and build many new viruses; that is why an infection spreads quickly in the body."),
      T("Một virus cúm vào tế bào đường thở có thể tạo ra hàng nghìn virus mới.",
        "One flu virus inside a cell of your airways can lead to thousands of new viruses."),
      [L(4, "4.2", 8), L(4, "4.2", 6)]),

    card("living-cell", T("tế bào sống", "living cell"), ["living cell", "tế bào sống"],
      T("Một tế bào đang sống, đang làm mọi việc của nó (lấy chất, hô hấp, phân chia…) — ví dụ tế bào trong cơ thể người, động vật hay cây.",
        "A cell that is alive and doing its jobs (taking in materials, respiring, dividing…) — for example a cell in a person, an animal or a plant."),
      T("Virus không tự làm gì được; nó phải mượn \"máy móc\" của một tế bào sống mới tạo được virus mới.",
        "A virus cannot do anything on its own; it must use the \"machinery\" of a living cell to make new viruses."),
      null,
      [L(4, "4.2", 6)]),

    card("protein", T("protein", "protein"), ["protein"],
      T("Một loại chất do sinh vật tạo ra; có nhiều trong thịt, cá, trứng, đậu và cũng là vật liệu xây nên cơ thể.",
        "A kind of substance made by living things; found in meat, eggs and beans, and used to build the body."),
      T("Lớp vỏ ngoài của virus được làm bằng protein, có những \"cái gai\" nhỏ giúp virus bám vào tế bào.",
        "The outside coat of a virus is made of protein, with little pegs that help it stick to a cell."),
      null,
      [L(4, "4.2", 3)]),

    card("species", T("loài", "species"), ["species", "biological species concept", "khái niệm loài", "loài"],
      T("Một nhóm sinh vật có thể giao phối với nhau và sinh ra con hữu thụ — con cũng sinh sản tiếp được. Số nhiều tiếng Anh vẫn là species.",
        "A group of organisms that can breed together and produce fertile offspring — young that can breed too. The plural is also species."),
      T("Nhà khoa học dùng định nghĩa này khi \"trông giống nhau\" chưa đủ để kết luận hai sinh vật có cùng loài hay không.",
        "Scientists use this test when \"looking alike\" is not enough to decide whether two organisms are the same kind."),
      T("Mọi giống chó là một loài vì chó con sinh sản được. Sư tử và hổ có thể sinh ra sư hổ (liger), nhưng sư hổ bất thụ → sư tử và hổ là hai loài.",
        "All dog breeds are one species: their puppies are fertile. A lion and a tiger can produce a liger, but ligers are infertile → lions and tigers are two species."),
      [L(4, "4.3", 8), L(4, "4.3", 7), X(4, "4.3")]),

    card("vertebrate", T("động vật có xương sống", "vertebrate"), ["vertebrate", "động vật có xương sống"],
      T("Động vật có xương sống lưng (cột sống) bên trong cơ thể.",
        "An animal with a backbone inside its body."),
      T("Các nhà sinh học chia động vật thành nhóm có xương sống và nhóm không có xương sống (như giun, cua, côn trùng) để dễ phân loại.",
        "Biologists split animals into those with a backbone and those without (like worms, crabs and insects) to sort them more easily."),
      T("Ếch, rắn, chim sẻ, con mèo đều có xương sống; con giun đất thì không.",
        "A frog, a snake, a sparrow and a cat all have a backbone; an earthworm does not."),
      [X(4, "4.4"), L(4, "4.4", 9)]),

    card("vertebrate-class", T("lớp động vật có xương sống", "class of vertebrates"),
      ["class of vertebrates", "lớp động vật có xương sống"],
      T("Động vật có xương sống được chia thành 5 lớp (class): cá, lưỡng cư, bò sát, chim và thú.",
        "Vertebrates are divided into 5 classes: fish, amphibians, reptiles, birds and mammals."),
      T("Mỗi lớp có những đặc điểm nhận dạng riêng — da, vảy, lông, cánh, chân… Biết đặc điểm là xếp được con vật vào đúng lớp.",
        "Each class has its own features — skin, scales, feathers, fur, wings, legs… Knowing the features lets you put an animal in the right class."),
      T("Mục Mở rộng bài 4.4 có bảng đặc điểm của cả 5 lớp — so với các câu trả lời có/không em đi qua trong khoá.",
        "The Going further box of lesson 4.4 lists the features of all 5 classes — compare them with the yes/no answers you met in the key."),
      [X(4, "4.4"), L(4, "4.4", 9)]),

    card("classification-key", T("khoá phân loại", "key (identification key)"),
      ["khoá phân loại", "khóa phân loại", "paper's key", "follow the key", "dichotomous key"],
      T("Một chuỗi câu hỏi có/không về đặc điểm của sinh vật; mỗi câu trả lời dẫn em tới câu hỏi tiếp theo, cuối cùng ra tên sinh vật.",
        "A set of yes/no questions about an organism's features; each answer leads to the next question until you reach its name."),
      T("Dùng để nhận dạng (gọi tên) hoặc phân loại sinh vật. Khoá \"phân đôi\" (dichotomous) vì mỗi bước chia nhóm làm hai.",
        "It is used to identify or classify organisms. It is called dichotomous because each step splits the group into two."),
      T("Cách dùng: chọn một sinh vật, bắt đầu từ ô trên cùng, trả lời có/không rồi đi theo đường nối tới ô tiếp theo.",
        "How to use it: choose one organism, start at the top box, answer yes or no and follow the line to the next box."),
      [L(4, "4.4", 1), L(4, "4.4", 4), L(4, "4.4", 2)]),

    // ---- ecology (unit 7) ----
    card("decomposer", T("sinh vật phân giải", "decomposer"), ["decomposer", "sinh vật phân giải"],
      T("Sinh vật làm cho xác sinh vật và chất thải bị phân huỷ (thối rữa). Phần lớn chúng rất nhỏ, chỉ thấy qua kính hiển vi.",
        "An organism that makes dead things and waste decay (rot). Most are tiny and can only be seen with a microscope."),
      T("Không có chúng, xác chết và phân sẽ chất đống khắp nơi. Chúng trả chất dinh dưỡng về đất cho cây dùng lại.",
        "Without them, dead bodies and dung would pile up everywhere. They return nutrients to the soil for plants to use again."),
      T("Quả táo để lâu bị thối, khúc gỗ mục trong rừng, đống ủ rác vườn thành phân bón — đều là việc của sinh vật phân giải.",
        "An old apple going rotten, a log crumbling in a forest, garden waste turning into compost — all the work of decomposers."),
      [L(7, "7.3", 2), L(7, "7.4", 3), X(7, "7.4")]),

    card("food-chain", T("chuỗi thức ăn", "food chain"), ["food chain", "chuỗi thức ăn"],
      T("Một dãy sinh vật nối với nhau bằng mũi tên, cho biết con nào bị con nào ăn.",
        "A line of organisms joined by arrows, showing which one is eaten by which."),
      T("Nó cho thấy năng lượng trong thức ăn được chuyển từ sinh vật này sang sinh vật khác. Luôn bắt đầu bằng sinh vật sản xuất (thường là cây).",
        "It shows how the energy in food passes from one organism to the next. It always starts with a producer (usually a plant)."),
      T("Ruộng lúa: lúa → chuột → rắn → cú. Đọc mũi tên là \"bị ăn bởi\".",
        "A rice field: rice → rat → snake → owl. Read each arrow as \"is eaten by\"."),
      [L(7, "7.2", 3), L(7, "7.2", 4), X(7, "7.2")]),

    card("food-web", T("lưới thức ăn", "food web"), ["food web", "lưới thức ăn"],
      T("Nhiều chuỗi thức ăn trong cùng một nơi nối vào nhau, vì một con vật thường ăn nhiều thứ và bị nhiều con khác ăn.",
        "Many food chains from one place joined together, because an animal often eats several things and is eaten by several others."),
      T("Nó cho thấy các sinh vật phụ thuộc vào nhau thế nào. Mỗi mũi tên vẫn đi từ con bị ăn tới con ăn nó.",
        "It shows how organisms depend on each other. Every arrow still points from the one that is eaten to the one that eats it."),
      T("Thêm một con vật vào lưới: vẽ mũi tên TỪ thức ăn của nó TỚI nó, và TỪ nó TỚI con ăn nó.",
        "To add an animal to a web: draw arrows FROM its food TO it, and FROM it TO whatever eats it."),
      [L(7, "7.2", 8), X(7, "7.2")]),

    card("herbivore", T("động vật ăn thực vật", "herbivore"), ["herbivore", "động vật ăn thực vật"],
      T("Động vật chỉ ăn thực vật (cây, lá, quả, hạt, tảo…).",
        "An animal that eats only plants (or plant-like things such as algae)."),
      T("Trong chuỗi thức ăn, nó đứng ngay sau sinh vật sản xuất: nó ăn trực tiếp sinh vật sản xuất và không ăn con vật nào khác.",
        "In a food chain it comes right after the producer: it eats the producer directly and eats no other animal."),
      T("Con dê ăn cỏ, con chuột ăn lúa, heo vòi ăn quả — đều là động vật ăn thực vật.",
        "A goat eating grass, a rat eating rice, a tapir eating fruit — all herbivores."),
      [L(7, "7.2", 6), L(7, "7.2", 4)]),

    card("primary-consumer", T("sinh vật tiêu thụ bậc 1", "primary consumer"),
      ["primary consumer", "sinh vật tiêu thụ bậc 1", "sinh vật tiêu thụ"],
      T("Sinh vật tiêu thụ (consumer) phải ăn sinh vật khác để có thức ăn. Bậc 1 (primary) là con ăn trực tiếp sinh vật sản xuất.",
        "A consumer must eat other organisms for food. A primary consumer is one that eats the producer directly."),
      T("Biết bậc giúp đọc chuỗi và lưới thức ăn: bậc 1 ăn sinh vật sản xuất, bậc 2 ăn bậc 1, bậc 3 ăn bậc 2.",
        "Levels help you read food chains and webs: primary consumers eat producers, secondary eat primary, tertiary eat secondary."),
      T("Trong lúa → chuột → rắn → cú, chuột là sinh vật tiêu thụ bậc 1. Cách đếm: tìm mọi mũi tên đi ra từ sinh vật sản xuất.",
        "In rice → rat → snake → owl, the rat is the primary consumer. To count them, find every arrow leaving the producer."),
      [L(7, "7.2", 5), X(7, "7.2")]),

    card("plankton", T("sinh vật phù du (plankton)", "plankton"), ["plankton", "sinh vật phù du"],
      T("Những sinh vật rất nhỏ trôi nổi trong nước biển, nước hồ. Nhiều loại giống tảo, có thể quang hợp.",
        "Very small organisms that drift in seas and lakes. Many are plant-like algae that can photosynthesise."),
      T("Plankton giống tảo là sinh vật sản xuất của biển: chúng làm ra thức ăn từ ánh sáng, nên thường đứng đầu chuỗi thức ăn ở biển.",
        "Plant-like plankton are the producers of the sea: they make food from light, so they usually start ocean food chains."),
      T("Một giọt nước biển dưới kính hiển vi có thể chứa hàng trăm sinh vật phù du.",
        "One drop of sea water under a microscope can hold hundreds of plankton."),
      [X(7, "7.2"), L(7, "7.2", 4)]),

    card("rainforest", T("rừng mưa nhiệt đới (Amazon)", "rainforest (Amazon)"),
      ["amazon rainforest", "rainforest", "rừng amazon"],
      T("Rừng rậm ở nơi nóng và mưa nhiều quanh năm. Rừng Amazon ở Nam Mỹ là rừng mưa lớn nhất thế giới.",
        "A thick forest in places that are hot and rainy all year. The Amazon in South America is the largest rainforest in the world."),
      T("Rừng mưa là nhà của rất nhiều loài cây và con vật, nên có những lưới thức ăn rất phức tạp.",
        "Rainforests are home to a huge number of species, so they have very complicated food webs."),
      T("Báo đốm, heo vòi, con lười, vẹt đuôi dài và đại bàng harpy đều sống ở rừng Amazon.",
        "Jaguars, tapirs, sloths, macaws and harpy eagles all live in the Amazon rainforest."),
      [L(4, "4.5", 10), L(7, "7.2", 0)])
  );
})();
