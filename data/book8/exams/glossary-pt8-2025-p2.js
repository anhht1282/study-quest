// 🔑 Key-term cards for Progression Test Maths Stage 8, Paper 2 (2025): terms not already in glossary-math.js.
// Tap an underlined word in a question → what it is · what it is for · an example, plus the lesson idea.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' font-family='sans-serif' font-size='14'>" + body + "</svg>";
  };
  const tx = function (x, y, s, more) {
    return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'" + (more || "") + ">" + s + "</text>";
  };
  const FILL = " fill='currentColor' fill-opacity='0.25'";
  const card = function (id, term, match, what, use, eg, links, pic, cap) {
    return { id: id, book: "8", term: term, match: match, what: what, use: use, eg: eg, links: links, svg: pic, cap: cap };
  };
  // a row of small people; the first k are shaded (a sample taken from a population)
  const people = function (n, k, x0, y0, gap) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = x0 + (i % 10) * gap;
      const y = y0 + Math.floor(i / 10) * 26;
      s += "<circle cx='" + x + "' cy='" + y + "' r='5'" + (i < k ? FILL : "") + "/><path d='M" + x + " " + (y + 5) + " v10'/>";
    }
    return s;
  };

  window.GAME_TERMS.push(
    card("p25-sample", T("mẫu (chọn mẫu)", "sample"), ["sample", "chọn mẫu"],
      T("Một nhóm nhỏ được chọn ra từ tổng thể (tất cả những người hay vật em quan tâm) để hỏi hoặc đo.", "A smaller group picked from the population (everyone or everything you care about) to ask or measure."),
      T("Khi không thể hỏi hết mọi người; mẫu phải đủ lớn và đại diện cho tổng thể.", "Used when you cannot ask everyone; a sample should be big enough and represent the population."),
      T("Hỏi 30 trong 600 học sinh của trường về món ăn yêu thích.", "Asking 30 of the 600 students in a school about their favourite food."), [L(6, 2, 0), L(6, 1, 3)],
      svg(90, people(20, 4, 40, 20, 26) + tx(160, 82, "4 người tô = mẫu / 4 shaded = sample", " font-size='12'")),
      T("Tổng thể 20 người, mẫu 4 người", "A population of 20, a sample of 4")),
    card("p25-mean", T("số trung bình (mean)", "mean"), ["mean", "số trung bình"],
      T("Cộng tất cả các giá trị rồi chia cho số giá trị.", "Add up all the values, then divide by how many values there are."),
      T("Cho một con số đại diện cho cả nhóm dữ liệu.", "Gives one number that stands for the whole set of data."),
      T("Điểm 4, 6, 8: số trung bình = (4 + 6 + 8) ÷ 3 = 6.", "Scores 4, 6, 8: mean = (4 + 6 + 8) ÷ 3 = 6."), [L(16, 6, 0)],
      svg(100, "<rect x='60' y='50' width='40' height='40'" + FILL + "/><rect x='140' y='30' width='40' height='60'" + FILL + "/><rect x='220' y='10' width='40' height='80'" + FILL + "/>" +
        "<path d='M40 40 H280' stroke-dasharray='5 4'/>" + tx(300, 44, "6")),
      T("Chia đều 4, 6, 8 thì mỗi cột cao 6", "Share out 4, 6, 8 evenly and each bar is 6")),
    card("p25-sig-fig", T("chữ số có nghĩa", "significant figure"), ["significant figure", "chữ số có nghĩa"],
      T("Các chữ số tính từ chữ số khác 0 đầu tiên bên trái; số 0 đứng đầu không tính.", "The digits counted from the first non-zero digit on the left; leading zeros do not count."),
      T("Dùng để làm tròn một số đến độ chính xác hợp lý.", "Used to round a number to a sensible accuracy."),
      T("4286 ≈ 4300 (2 chữ số có nghĩa); 0.0519 ≈ 0.052.", "4286 ≈ 4300 (2 significant figures); 0.0519 ≈ 0.052."), [L(3, 2, 0), L(3, 2, 1)],
      svg(80, tx(160, 35, "0 . 0 <tspan text-decoration='underline'>5</tspan> <tspan text-decoration='underline'>1</tspan> 9", " font-size='24'") + tx(160, 68, "5 = chữ số có nghĩa thứ 1, 1 = thứ 2")),
      T("Hai số 0 đầu không phải chữ số có nghĩa", "The two leading zeros are not significant")),
    card("p25-inequality", T("bất đẳng thức", "inequality"), ["inequality", "inequalities", "bất đẳng thức"],
      T("Câu so sánh dùng <, >, ≤ hoặc ≥ thay cho dấu bằng.", "A statement that compares with <, >, ≤ or ≥ instead of an equals sign."),
      T("Mô tả cả một khoảng giá trị; giải giống phương trình bằng cách làm cùng một việc ở hai vế.", "Describes a whole range of values; solve it like an equation by doing the same to both sides."),
      T("x + 3 > 10 nghĩa là x > 7.", "x + 3 > 10 means x > 7."), [L(2, 6, 0), L(2, 6, 4)],
      svg(70, "<path d='M20 40 H300'/>" + [60, 100, 140, 180, 220, 260].map(function (x, i) { return "<path d='M" + x + " 35 v10'/>" + tx(x, 62, String(5 + i), " font-size='12'"); }).join("") +
        "<circle cx='140' cy='40' r='6'/><path d='M146 40 H295' stroke-width='4'/>" + tx(160, 20, "x > 7")),
      T("Vòng rỗng ở 7: không lấy 7", "An open circle at 7: 7 itself is not included")),
    card("p25-vertex", T("đỉnh (của hình khối)", "vertex"), ["vertex", "vertices"],
      T("Điểm góc nơi các cạnh gặp nhau; số nhiều là vertices.", "A corner point where edges meet; the plural is vertices."),
      T("Đếm mặt, đỉnh, cạnh để mô tả hình khối; tọa độ của các đỉnh xác định một hình.", "Count faces, vertices and edges to describe a solid; the coordinates of its vertices fix a shape."),
      T("Hình lập phương có 8 đỉnh.", "A cube has 8 vertices."), [L(8, 3, 0), L(8, 3, 1)],
      svg(110, "<rect x='60' y='40' width='60' height='60'/><path d='M60 40 L90 15 H150 L120 40 M150 15 V75 L120 100'/>" +
        [[60, 40], [120, 40], [60, 100], [120, 100], [90, 15], [150, 15], [150, 75]].map(function (p) { return "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='4' fill='currentColor'/>"; }).join("") +
        tx(240, 60, "• = vertex (đỉnh)")),
      T("Các chấm là đỉnh của hình lập phương", "The dots are the cube's vertices")),
    card("p25-enlargement", T("phép phóng to", "enlargement"), ["enlargement", "enlarged", "phóng to"],
      T("Biến hình nhân MỌI độ dài với cùng một hệ số tỉ lệ; hình giữ nguyên dạng và góc.", "A change that multiplies EVERY length by the same scale factor; the shape and angles stay the same."),
      T("Hệ số tỉ lệ = độ dài ảnh ÷ độ dài tương ứng của vật.", "Scale factor = image length ÷ matching object length."),
      T("Tam giác cạnh 2 cm phóng to hệ số 5 thành cạnh 10 cm.", "A 2 cm side enlarged by scale factor 5 becomes 10 cm."), [L(14, 6, 0), L(14, 6, 4)],
      svg(100, "<polygon points='30,85 70,85 30,55'" + FILL + "/><polygon points='140,85 260,85 140,-5' transform='translate(0,10)'/>" + tx(50, 100, "×1") + tx(200, 100, "×3")),
      T("Mọi cạnh của hình lớn gấp 3 lần", "Every side of the big shape is 3 times as long")),
    card("p25-parallel", T("song song", "parallel"), ["parallel", "song song"],
      T("Hai đường thẳng luôn cách nhau một khoảng như nhau, không bao giờ cắt nhau.", "Two lines that stay the same distance apart and never meet."),
      T("Trên hình được đánh dấu bằng mũi tên giống nhau; trong đồ thị y = mx + c, chúng có cùng hệ số góc m.", "Marked with matching arrows on diagrams; as graphs y = mx + c they have the same gradient m."),
      T("Hai đường ray tàu hỏa.", "The two rails of a railway track."), [L(5, 1, 1), L(11, 3, 3)],
      svg(80, "<path d='M20 25 H300 M20 60 H300 M150 20 l10 5 l-10 5 M150 55 l10 5 l-10 5'/>"),
      T("Mũi tên giống nhau: hai đường song song", "Matching arrows: the lines are parallel")),
    card("p25-prism", T("lăng trụ", "prism"), ["prism", "lăng trụ"],
      T("Hình khối có mặt cắt ngang giống hệt nhau suốt chiều dài.", "A solid with the same cross-section all along its length."),
      T("Thể tích = diện tích mặt cắt × chiều dài.", "Volume = area of the cross-section × length."),
      T("Thanh sô-cô-la hình tam giác là lăng trụ tam giác.", "A triangular chocolate bar is a triangular prism."), [L(15, 3, 0), L(15, 3, 1)],
      svg(110, "<polygon points='30,95 90,95 60,45'" + FILL + "/><path d='M60 45 L240 20 L270 70 H90 M240 20 L210 70' />" +
        "<path d='M30 95 L210 70' stroke-dasharray='5 4'/>" + tx(60, 82, "A", " font-size='12'") + tx(200, 100, "V = A × length")),
      T("Mặt cắt tam giác (tô) giữ nguyên suốt chiều dài", "The shaded triangle cross-section stays the same all along")),
    card("p25-integer", T("số nguyên (integer)", "integer"), ["integer"],
      T("Số không có phần thập phân hay phân số: …, −2, −1, 0, 1, 2, …", "A number with no decimal or fraction part: …, −2, −1, 0, 1, 2, …"),
      T("Dùng khi đề hỏi 'số nguyên' hoặc khi phân loại các tập số.", "Used when a question asks for a whole number or when sorting number sets."),
      T("−7 và 12 là số nguyên; 4.5 thì không.", "−7 and 12 are integers; 4.5 is not."), [L(1, 3, 4)],
      svg(60, "<path d='M20 30 H300'/>" + [-3, -2, -1, 0, 1, 2, 3].map(function (n, i) { return "<circle cx='" + (60 + i * 33) + "' cy='30' r='4' fill='currentColor'/>" + tx(60 + i * 33, 52, String(n).replace("-", "−"), " font-size='12'"); }).join("")),
      T("Các số nguyên trên trục số", "Integers on a number line")),
    card("p25-rational", T("số hữu tỉ", "rational number"), ["rational number", "số hữu tỉ"],
      T("Số viết được dưới dạng phân số a/b của hai số nguyên (b ≠ 0). Mọi số nguyên và mọi số thập phân hữu hạn đều là số hữu tỉ.", "A number that can be written as a fraction a/b of two integers (b ≠ 0). Every integer and every terminating decimal is rational."),
      T("Là vòng lớn nhất khi xếp các tập số trong biểu đồ Venn.", "It is the biggest ring when number sets are sorted in a Venn diagram."),
      T("0.7 = 7/10 và −4 = −4/1 đều là số hữu tỉ.", "0.7 = 7/10 and −4 = −4/1 are both rational."), [L(1, 3, 4), L(7, 1, 4)],
      svg(90, "<ellipse cx='160' cy='45' rx='140' ry='40'/>" + tx(160, 30, "a / b") + tx(90, 60, "0.7") + tx(160, 65, "−4") + tx(230, 60, "1/3")),
      T("Mọi số viết được thành phân số", "Every number that can be written as a fraction")),
    card("p25-natural", T("số tự nhiên", "natural number"), ["natural number", "số tự nhiên"],
      T("Các số đếm 0, 1, 2, 3, … (không âm, không có phần thập phân).", "The counting numbers 0, 1, 2, 3, … (not negative, no decimal part)."),
      T("Là tập nhỏ nhất nằm bên trong tập số nguyên.", "It is the smallest set, inside the integers."),
      T("Số người trong lớp là một số tự nhiên.", "The number of people in a class is a natural number."), [L(1, 3, 4)],
      svg(60, "<path d='M20 30 H300'/>" + [0, 1, 2, 3, 4, 5].map(function (n, i) { return "<circle cx='" + (60 + i * 40) + "' cy='30' r='4' fill='currentColor'/>" + tx(60 + i * 40, 52, String(n), " font-size='12'"); }).join("")),
      T("0, 1, 2, 3, … trên trục số", "0, 1, 2, 3, … on a number line")),
    card("p25-vector", T("vectơ cột", "column vector"), ["column vector", "vector", "vectơ cột", "vectơ"],
      T("Hai số xếp chồng trong ngoặc: số trên là số bước ngang, số dưới là số bước dọc – mô tả một lần trượt hình.", "Two numbers stacked in a bracket: the top is the steps across, the bottom the steps up or down – it describes a slide."),
      T("Số âm: sang trái hoặc xuống. Hình không xoay, không đổi cỡ.", "Negative means left or down. The shape does not turn or change size."),
      T("Vectơ (3, 1): sang phải 3, lên 1.", "Vector (3, 1): 3 right, 1 up."), [L(14, 3, 0), L(14, 3, 2)],
      svg(100, "<polygon points='30,80 70,80 30,50'" + FILL + "/><polygon points='150,50 190,50 150,20'/><path d='M70 80 L190 50' stroke-dasharray='5 4'/>" + tx(260, 55, "(3, 1)")),
      T("Mọi điểm dịch cùng một vectơ", "Every point moves by the same vector")),
    card("p25-lcm", T("bội chung nhỏ nhất (BCNN)", "lowest common multiple (LCM)"), ["lowest common multiple", "lcm", "bội chung nhỏ nhất", "bcnn"],
      T("Số nhỏ nhất (lớn hơn 0) chia hết cho tất cả các số đã cho.", "The smallest number (above 0) that all the given numbers divide into."),
      T("Từ thừa số nguyên tố: lấy MỌI thừa số với số mũ LỚN hơn.", "From prime factors: take EVERY prime with the BIGGER power."),
      T("12 = 2² × 3 và 18 = 2 × 3², nên BCNN = 2² × 3² = 36.", "12 = 2² × 3 and 18 = 2 × 3², so the LCM = 2² × 3² = 36."), [L(1, 1, 3)],
      svg(100, "<circle cx='120' cy='50' r='42'" + FILL + "/><circle cx='200' cy='50' r='42'" + FILL + "/>" + tx(100, 55, "2") + tx(160, 45, "2") + tx(160, 65, "3") + tx(220, 55, "3") + tx(160, 98, "2 × 2 × 3 × 3", " font-size='12'")),
      T("Nhân mọi số trong cả hai vòng", "Multiply everything in both circles")),
    card("p25-radius", T("bán kính", "radius"), ["radius", "bán kính"],
      T("Đoạn từ tâm đến đường tròn; đường kính dài gấp đôi bán kính (d = 2r).", "The distance from the centre to the circle; the diameter is twice the radius (d = 2r)."),
      T("C = 2πr = πd. Một vòng lăn của bánh xe đi được đúng một chu vi.", "C = 2πr = πd. One roll of a wheel covers exactly one circumference."),
      T("r = 10 cm thì C = 2 × π × 10 ≈ 62.8 cm.", "r = 10 cm gives C = 2 × π × 10 ≈ 62.8 cm."), [L(8, 2, 1)],
      svg(100, "<circle cx='80' cy='50' r='40'/><path d='M80 50 H120'/><circle cx='80' cy='50' r='2' fill='currentColor'/>" + tx(100, 44, "r", " font-size='12'") +
        "<path d='M160 90 H300' stroke-dasharray='5 4'/>" + tx(230, 80, "1 vòng = 2πr")),
      T("Lăn một vòng thì đi được 2πr", "One full roll moves 2πr")),
    card("p25-area", T("diện tích", "area"), ["area", "diện tích"],
      T("Độ lớn của phần mặt phẳng bên trong một hình, đo bằng cm², m², …", "How much flat surface a shape covers, measured in cm², m², …"),
      T("Hình phức tạp: chia thành hình chữ nhật và tam giác rồi cộng lại.", "For a tricky shape: split it into rectangles and triangles, then add."),
      T("Tam giác đáy 6 m, cao 4 m: ½ × 6 × 4 = 12 m².", "A triangle with base 6 m and height 4 m: ½ × 6 × 4 = 12 m²."), [L(15, 3, 2), L(15, 2, 0)],
      svg(100, "<path d='M30 20 H170 V80 H30 Z'" + FILL + "/><path d='M190 80 H290 L190 20 Z'" + FILL + "/>" + tx(100, 55, "dài × rộng") + tx(220, 72, "½ × b × h", " font-size='12'")),
      T("Diện tích hình chữ nhật và tam giác", "Area of a rectangle and of a triangle"))
  );
})();
