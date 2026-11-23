// 🔑 Key-term cards for Progression Test Maths Stage 8, Paper 2 (2023): terms not already in the other glossary files.
// Tap an underlined word in a question → what it is · what it is for · an example, plus the lesson idea.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' font-family='sans-serif' font-size='13'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'" + (more || "") + ">" + s + "</text>";
  };
  const FILL = " fill='currentColor' fill-opacity='0.3'";
  const card = function (id, term, match, what, use, eg, links, pic, cap) {
    return { id: id, book: "8", term: term, match: match, what: what, use: use, eg: eg, links: links, svg: pic, cap: cap };
  };
  const cross = function (x, y) { return "<path d='M" + (x - 4) + " " + (y - 4) + " l8 8 m0 -8 l-8 8' stroke-width='1.2'/>"; };

  window.GAME_TERMS.push(
    card("p23b-obtuse", T("góc tù", "obtuse angle"), ["obtuse angle", "obtuse", "góc tù"],
      T("Góc lớn hơn một góc vuông (90°) nhưng nhỏ hơn một góc bẹt (180°).", "An angle bigger than a right angle (90°) but smaller than a straight angle (180°)."),
      T("Giúp gọi tên và ước lượng góc trước khi đo: thấy góc «mở rộng» hơn góc vuông là biết nó tù.", "Helps you name and estimate an angle before measuring: wider than a right angle means obtuse."),
      T("Góc 135° là góc tù; góc 45° là góc nhọn; góc 90° là góc vuông.", "135° is obtuse; 45° is acute; 90° is a right angle."), [X(5, 1), L(5, 1, 0)],
      svg(110, "<path d='M120 90 H250 M120 90 L60 30'/><path d='M150 90 A30 30 0 0 0 99 69' stroke-width='1'/>" + tx(150, 58, "135°") +
        "<path d='M120 90 V40' stroke-dasharray='4 3' stroke-width='1'/>" + tx(205, 80, "> 90°, < 180°", " font-size='12'")),
      T("Góc tù mở rộng hơn góc vuông (đường nét đứt)", "An obtuse angle opens wider than a right angle (dashed line)")),
    card("p23b-time-series", T("biểu đồ theo thời gian", "time-series graph"), ["time-series graph", "time series graph", "biểu đồ theo thời gian"],
      T("Đồ thị đường có trục ngang là thời gian (ngày, tháng, năm); các số đo ở những thời điểm liên tiếp được chấm rồi nối theo thứ tự.",
        "A line graph with time (days, months, years) along the horizontal axis; measurements at one time after another are plotted and joined in order."),
      T("Cho thấy xu hướng theo thời gian: phần lớn đi lên, phần lớn đi xuống, hay lên xuống theo mùa; so sánh hai đường ở cùng một thời điểm.",
        "Shows the trend over time – mostly upwards, mostly downwards, or up and down with the seasons – and lets you compare two lines at the same time."),
      T("Nhiệt độ trung bình mỗi tháng ở Hà Nội trong một năm.", "The mean temperature in Hà Nội for each month of one year."), [L(16, 2, 0), L(16, 2, 1)],
      svg(110, "<path d='M40 90 H290 M40 90 V15'/><polyline points='60,70 100,62 140,40 180,48 220,30 260,36' stroke-width='2'/>" +
        tx(165, 106, "thời gian / time →", " font-size='12'")),
      T("Mỗi chấm là một lần đo; đường nối giúp nhìn xu hướng", "Each point is one measurement; the joining line shows the trend")),
    card("p23b-cube", T("hình lập phương", "cube"), ["cube", "hình lập phương"],
      T("Hình hộp chữ nhật đặc biệt có 6 mặt là hình vuông bằng nhau; mọi cạnh dài bằng nhau.", "A special cuboid whose 6 faces are equal squares; all its edges have the same length."),
      T("Thể tích = cạnh × cạnh × cạnh = cạnh³; biết thể tích thì lấy căn bậc ba để tìm cạnh.", "Volume = edge × edge × edge = edge³; knowing the volume, take the cube root to find the edge."),
      T("Cạnh 3 cm: thể tích 3³ = 27 cm³; diện tích toàn phần 6 × 9 = 54 cm².", "Edge 3 cm: volume 3³ = 27 cm³; surface area 6 × 9 = 54 cm²."), [L(1, 3, 2), L(8, 3, 0)],
      svg(120, "<path d='M110 100 h70 v-70 h-70 z M110 30 l25 -20 h70 l-25 20 M205 10 v70 l-25 20'/>" + tx(145, 116, "a") + tx(98, 70, "a") + tx(232, 50, "V = a³")),
      T("Ba cạnh dài bằng nhau: thể tích a × a × a", "Three equal edges: volume a × a × a")),
    card("p23b-compound-bar", T("biểu đồ cột chồng", "compound bar chart"), ["compound bar chart", "biểu đồ cột chồng"],
      T("Biểu đồ cột mà mỗi cột được chia thành các phần đặt chồng lên nhau; đỉnh cột là tổng của mọi phần.", "A bar chart where each bar is split into parts stacked on top of each other; the top of the bar is the total of all the parts."),
      T("So sánh cả từng phần lẫn tổng; luôn cần chú thích (key) để biết phần nào là nhóm nào.", "Compares both the parts and the totals; it always needs a key to show which part is which group."),
      T("Cột «Lớp 8A»: 12 bạn đi bộ (dưới) và 9 bạn đi xe (chồng lên), đỉnh cột ở 21.", "Bar \"Class 8A\": 12 walk (bottom) and 9 cycle (stacked on top), so the bar ends at 21."), [L(16, 5, 0), L(16, 5, 4)],
      svg(120, "<path d='M50 100 H280 M50 100 V10'/><rect x='80' y='60' width='40' height='40'/><rect x='80' y='30' width='40' height='30'" + FILL + "/>" +
        "<rect x='170' y='50' width='40' height='50'/><rect x='170' y='35' width='40' height='15'" + FILL + "/>" +
        "<rect x='235' y='20' width='12' height='10'/>" + tx(262, 29, "A", " font-size='11'") + "<rect x='235' y='38' width='12' height='10'" + FILL + "/>" + tx(262, 47, "B", " font-size='11'")),
      T("Phần B đặt chồng lên phần A; ô bên phải là chú thích", "Part B sits on top of part A; the boxes on the right are the key")),
    card("p23b-questionnaire", T("phiếu hỏi", "questionnaire"), ["questionnaire", "phiếu hỏi"],
      T("Một tờ gồm các câu hỏi in sẵn mà người được hỏi tự đọc và tự điền câu trả lời.", "A form of printed questions that people read and answer by themselves."),
      T("Thu thập ý kiến của nhiều người cùng lúc; nhưng không giải thích được câu hỏi và có người không nộp lại.", "Collects answers from many people at once; but nobody is there to explain a question, and some forms never come back."),
      T("Phát phiếu «Em thích môn thể thao nào?» cho cả lớp.", "Handing out \"Which sport do you like best?\" forms to a class."), [L(6, 1, 1), L(6, 1, 4)],
      svg(110, "<rect x='110' y='8' width='100' height='96'/>" + [28, 52, 76].map(function (y) { return "<rect x='122' y='" + (y - 8) + "' width='10' height='10'/><path d='M142 " + (y - 3) + " H198' stroke-width='1'/>"; }).join("") +
        "<path d='M124 23 l3 4 l6 -8' stroke-width='1.5'/>"),
      T("Phiếu có câu hỏi và ô để đánh dấu", "A form with questions and tick boxes")),
    card("p23b-perimeter", T("chu vi (của đa giác)", "perimeter"), ["perimeter", "chu vi"],
      T("Tổng độ dài đường bao quanh một hình. Với đường tròn, chu vi có tên riêng là circumference.", "The total length all the way round the edge of a shape. For a circle it has its own name, circumference."),
      T("Đo hàng rào, viền, khung; hình vuông có chu vi = 4 × cạnh.", "Measures fences, borders and frames; a square's perimeter = 4 × its side."),
      T("Hình chữ nhật 5 cm × 3 cm: chu vi 5 + 3 + 5 + 3 = 16 cm.", "A 5 cm by 3 cm rectangle: perimeter 5 + 3 + 5 + 3 = 16 cm."), [L(8, 2, 4), L(8, 2, 3)],
      svg(100, "<rect x='80' y='20' width='160' height='60' stroke-width='2.5' stroke-dasharray='8 4'/>" + tx(160, 15, "5 cm", " font-size='12'") + tx(255, 55, "3 cm", " font-size='12'") +
        tx(160, 56, "5 + 3 + 5 + 3", " font-size='12'")),
      T("Chu vi: đi một vòng quanh mép hình", "Perimeter: once all the way round the edge")),
    card("p23b-cross-section", T("mặt cắt (ngang)", "cross-section"), ["cross-section", "cross section", "mặt cắt", "mặt cắt ngang"],
      T("Hình phẳng em thấy khi cắt thẳng qua một khối, vuông góc với chiều dài của nó.", "The flat shape you see when you cut straight across a solid, at right angles to its length."),
      T("Lăng trụ có mặt cắt giống nhau suốt chiều dài, nên thể tích = diện tích mặt cắt × chiều dài.", "A prism has the same cross-section all along, so volume = cross-section area × length."),
      T("Thanh sô-cô-la hình lăng trụ tam giác: mặt cắt là một tam giác.", "A triangular chocolate bar: its cross-section is a triangle."), [L(15, 3, 0), L(15, 3, 1)],
      svg(110, "<path d='M60 90 L100 30 L140 90 Z' stroke-width='2'" + FILL + "/><path d='M100 30 L250 20 L290 80 L140 90 M250 20 L210 80 L60 90' stroke-width='1.2'/>" +
        "<path d='M210 80 L290 80' stroke-dasharray='4 3' stroke-width='1'/>"),
      T("Tam giác tô màu là mặt cắt của lăng trụ", "The shaded triangle is the prism's cross-section")),
    card("p23b-random", T("ngẫu nhiên", "random"), ["at random", "random", "ngẫu nhiên"],
      T("Chọn mà không định trước: mỗi người hay mỗi vật đều có cơ hội được chọn như nhau.", "Choosing without deciding in advance: every person or item has the same chance of being picked."),
      T("Làm mẫu công bằng (ít thiên lệch) và là cơ sở để tính xác suất.", "Makes a sample fair (less biased) and is the basis for working out probabilities."),
      T("Bốc tên trong mũ mà không nhìn; nhắm mắt lấy một quả bóng trong túi.", "Drawing names from a hat without looking; taking a ball from a bag with your eyes shut."), [L(6, 2, 1), L(13, 1, 2)],
      svg(110, "<path d='M110 40 Q160 20 210 40 L195 100 H125 Z'/>" + tx(140, 75, "An", " font-size='11'") + tx(178, 88, "Bình", " font-size='11'") + tx(160, 62, "Chi", " font-size='11'") +
        "<path d='M230 15 q-20 10 -35 35' stroke-width='1'/><path d='M195 50 l2 -9 l6 6 z' fill='currentColor'/>"),
      T("Mỗi tên trong mũ có cơ hội được bốc như nhau", "Every name in the hat has the same chance of being drawn"))
  );
})();
