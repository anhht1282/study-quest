// 🔑 Key terms for the Stage 8 Paper 2 specimen paper (2020): words a learner may not know, with a picture each.
// Format: EXAM_GUIDE.md ("Key terms"). Ids start with "p20b-"; each form belongs to one card only.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const S = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" + body + "</svg>";
  };
  const t = function (x, y, s, size, anchor) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "' text-anchor='" + (anchor || "middle") + "'>" + s + "</text>";
  };
  const add = function (card) { card.book = "8"; window.GAME_TERMS.push(card); };


  add({ id: "p20b-coefficient", term: T("hệ số", "coefficient"), match: ["coefficient", "hệ số"],
    what: T("Số đứng ngay trước một chữ cái và nhân với chữ đó.", "The number written in front of a letter, multiplying it."),
    use: T("Cho biết chữ được lấy bao nhiêu lần; trong số hạng tổng quát của dãy, hệ số của n là mức tăng mỗi bước.", "It tells you how many lots of the letter there are; in an nth term the coefficient of n is the step of the sequence."),
    eg: T("Trong 7y − 2, hệ số của y là 7. Trong −4a, hệ số là −4.", "In 7y − 2 the coefficient of y is 7. In −4a it is −4."),
    links: [L(2, 1, 0)], svg: S(200, 60, t(100, 30, "7y − 2", 20) + "<path d='M76 38 v10' stroke-width='1'/>" + t(76, 58, "7", 11)),
    cap: T("7 đứng trước y", "7 stands in front of y") });

  add({ id: "p20b-constant", term: T("hằng số", "constant"), match: ["constant", "hằng số"],
    what: T("Một số đứng riêng, không đi kèm chữ cái nào, nên giá trị của nó không đổi.", "A number on its own, with no letter, so its value never changes."),
    use: T("Phân biệt phần cố định với phần thay đổi theo biến.", "It separates the fixed part from the part that changes with the variable."),
    eg: T("Trong 7y − 2, hằng số là −2: dù y bằng mấy, nó vẫn là −2.", "In 7y − 2 the constant is −2: whatever y is, it stays −2."),
    links: [L(2, 1, 0)], svg: S(200, 60, t(100, 30, "7y − 2", 20) + "<path d='M128 38 v10' stroke-width='1'/>" + t(128, 58, "−2", 11)),
    cap: T("−2 không có chữ đi kèm", "−2 has no letter with it") });

  add({ id: "p20b-variable", term: T("biến số", "variable"), match: ["variable", "biến số"],
    what: T("Chữ cái thay cho một số có thể nhận nhiều giá trị khác nhau.", "A letter standing for a number that can take different values."),
    use: T("Dùng để viết biểu thức, công thức, phương trình cho mọi trường hợp cùng lúc.", "It lets you write expressions, formulae and equations for every case at once."),
    eg: T("Trong 7y − 2, y là biến số: y = 1 cho 5, y = 2 cho 12.", "In 7y − 2, y is the variable: y = 1 gives 5, y = 2 gives 12."),
    links: [L(2, 1, 0)], svg: S(200, 60, t(100, 30, "7y − 2", 20) + "<path d='M92 38 v10' stroke-width='1'/>" + t(92, 58, "y", 11)),
    cap: T("y có thể thay bằng nhiều số", "y can be replaced by many numbers") });

  add({ id: "p20b-term", term: T("số hạng", "term"), match: ["term", "số hạng"],
    what: T("Một phần của biểu thức, ngăn cách bởi dấu + hoặc −. Trong dãy số, mỗi số của dãy cũng gọi là một số hạng.", "One part of an expression, separated by + or − signs. In a sequence each number is also called a term."),
    use: T("Mở ngoặc, gộp số hạng đồng dạng, hay tìm số hạng thứ n đều cần nhận ra số hạng.", "You need to spot terms to expand brackets, collect like terms or find the nth term."),
    eg: T("7y − 2 có hai số hạng: 7y và −2. Dãy 4, 7, 10 có số hạng thứ hai là 7.", "7y − 2 has two terms: 7y and −2. In 4, 7, 10 the second term is 7."),
    links: [L(2, 1, 0), L(9, 3, 1)], svg: S(200, 60, t(100, 30, "7y − 2", 20) + "<rect x='62' y='10' width='40' height='28' rx='6' stroke-width='1'/><rect x='112' y='10' width='32' height='28' rx='6' stroke-width='1'/>"),
    cap: T("Mỗi khung là một số hạng", "Each box is one term") });

  add({ id: "p20b-multiplier", term: T("hệ số nhân", "multiplier"), match: ["multiplier", "hệ số nhân"],
    what: T("Một số nhân thẳng với giá trị cũ để ra giá trị mới sau khi tăng hay giảm theo phần trăm.", "A single number you multiply the old value by to get the new value after a percentage change."),
    use: T("Tăng p% thì nhân (1 + p/100), giảm p% thì nhân (1 − p/100) – chỉ một phép tính.", "An increase of p% is × (1 + p/100), a decrease of p% is × (1 − p/100) – one step only."),
    eg: T("Giảm 20%: nhân 0.8, nên $50 thành $40. Tăng 15%: nhân 1.15.", "A 20% decrease: × 0.8, so $50 becomes $40. A 15% increase: × 1.15."),
    links: [L(10, 2, 0), L(10, 2, 1)], svg: S(220, 50, t(40, 30, "$50", 15) + "<path d='M62 26 h86 M142 21 l6 5 -6 5'/>" + t(105, 20, "× 0.8", 13) + t(180, 30, "$40", 15)),
    cap: T("Giảm 20% bằng một phép nhân", "A 20% decrease in one multiplication") });

  add({ id: "p20b-percentage-change", term: T("phần trăm thay đổi", "percentage change"),
    match: ["percentage change", "percentage decrease", "phần trăm thay đổi", "phần trăm giảm"],
    what: T("Mức thay đổi so với giá trị CŨ, viết dưới dạng phần trăm (tăng hoặc giảm).", "How much something changes compared with its OLD value, written as a percentage (an increase or a decrease)."),
    use: T("Phần trăm thay đổi = (mới − cũ) ÷ cũ × 100%. Biết phần trăm giảm thì tìm được giá mới.", "Percentage change = (new − old) ÷ old × 100%. Knowing a percentage decrease lets you find the new value."),
    eg: T("Từ 40 lên 50: thay đổi 10, 10 ÷ 40 × 100 = 25%.", "From 40 to 50: a change of 10, 10 ÷ 40 × 100 = 25%."),
    links: [L(10, 1, 0), L(10, 1, 1)], svg: S(220, 70, "<rect x='30' y='30' width='60' height='30'/><rect x='130' y='15' width='60' height='45'/>" + t(60, 50, "40", 13) + t(160, 42, "50", 13) + t(110, 12, "+25%", 12)),
    cap: T("So với giá trị cũ (40)", "Compared with the old value (40)") });


  add({ id: "p20b-consecutive", term: T("liên tiếp", "consecutive"), match: ["consecutive", "liên tiếp"],
    what: T("Đứng ngay sau nhau, không bỏ qua cái nào ở giữa.", "Coming straight after each other, with none skipped in between."),
    use: T("«Hai năm liên tiếp» là một năm và năm ngay sau nó; «ba số nguyên liên tiếp» như 7, 8, 9.", "'Two consecutive years' are one year and the very next year; 'three consecutive whole numbers' are like 7, 8, 9."),
    eg: T("1998 và 1999 là hai năm liên tiếp; 1998 và 2000 thì không.", "1998 and 1999 are consecutive years; 1998 and 2000 are not."),
    links: [L(16, 2, 0), L(16, 2, 3)], svg: S(200, 50, t(40, 30, "7", 18) + t(100, 30, "8", 18) + t(160, 30, "9", 18) + "<path d='M50 24 h38 M84 20 l4 4 -4 4 M110 24 h38 M144 20 l4 4 -4 4' stroke-width='1'/>"),
    cap: T("Mỗi số ngay sau số trước", "Each one comes straight after the last") });

  add({ id: "p20b-reflection", term: T("phép phản xạ (lật qua gương)", "reflection"),
    match: ["reflect", "reflection", "phản xạ", "mirror line", "đường gương", "line of reflection", "reflected", "phép phản xạ", "lấy đối xứng"],
    what: T("Phép biến hình lật một hình qua một đường thẳng gọi là đường gương, như ảnh trong gương.", "A transformation that flips a shape over a straight line called the mirror line, like an image in a mirror."),
    use: T("Mỗi điểm và ảnh của nó cách đều đường gương, đoạn nối chúng vuông góc với đường gương.", "Each point and its image are the same distance from the mirror line, and the line joining them is perpendicular to it."),
    eg: T("Lật qua đường nằm ngang y = 1: điểm (2, 4) thành (2, −2).", "Reflect in the horizontal line y = 1: the point (2, 4) goes to (2, −2)."),
    links: [L(14, 4, 0), L(14, 4, 1)], svg: S(200, 110, "<path d='M10 55 H190' stroke-dasharray='5 4'/><polygon points='70,15 110,15 90,45'/><polygon points='70,95 110,95 90,65'/>" + t(176, 50, "mirror", 10)),
    cap: T("Hình và ảnh cách đều đường gương", "Shape and image are the same distance from the mirror line") });


  add({ id: "p20b-trapezium", term: T("hình thang", "trapezium"), match: ["trapezium", "trapezia", "hình thang"],
    what: T("Tứ giác có đúng một cặp cạnh song song.", "A quadrilateral with exactly one pair of parallel sides."),
    use: T("Diện tích = ½ × (tổng hai cạnh song song) × chiều cao vuông góc giữa chúng.", "Area = ½ × (sum of the parallel sides) × the perpendicular height between them."),
    eg: T("Hai cạnh song song 4 cm và 6 cm, cao 3 cm: ½ × 10 × 3 = 15 cm².", "Parallel sides 4 cm and 6 cm, height 3 cm: ½ × 10 × 3 = 15 cm²."),
    links: [L(15, 2, 2), L(8, 1, 1)], svg: S(200, 90, "<polygon points='20,75 60,20 140,20 180,75'/><path d='M60 20 V75' stroke-dasharray='4 3' stroke-width='1'/>" + t(100, 14, "a", 12) + t(100, 88, "b", 12) + t(68, 52, "h", 12, "start")),
    cap: T("a và b song song, h là chiều cao", "a and b are parallel, h is the height") });

  add({ id: "p20b-fair", term: T("cân đối (công bằng)", "fair"), match: ["fair", "cân đối"],
    what: T("Xúc xắc hay đồng xu cân đối thì mọi kết quả có khả năng như nhau.", "A fair dice or coin makes every outcome equally likely."),
    use: T("So kết quả thí nghiệm với số lần kỳ vọng: lệch quá xa thì có thể không cân đối.", "Compare an experiment's results with the expected number: a result very far away suggests it may not be fair."),
    eg: T("Xúc xắc cân đối gieo 120 lần: kỳ vọng mỗi mặt khoảng 20 lần.", "A fair dice rolled 120 times: each face is expected about 20 times."),
    links: [L(13, 2, 1), L(13, 2, 4)], svg: S(120, 80, "<rect x='30' y='15' width='60' height='60' rx='8'/><circle cx='45' cy='30' r='4' fill='currentColor'/><circle cx='60' cy='45' r='4' fill='currentColor'/><circle cx='75' cy='60' r='4' fill='currentColor'/>"),
    cap: T("Mỗi mặt có xác suất 1/6", "Each face has probability 1/6") });


  add({ id: "p20b-scatter-graph", term: T("đồ thị phân tán", "scatter graph"), match: ["scatter graph", "scatter diagram", "đồ thị phân tán"],
    what: T("Đồ thị biểu diễn HAI số đo của mỗi đối tượng bằng một dấu ×.", "A graph that shows TWO measurements for each person or thing as one cross."),
    use: T("Nhìn hình dạng các dấu để thấy hai số đo có liên hệ (tương quan) hay không.", "The pattern of the crosses shows whether the two measurements are related (correlated)."),
    eg: T("Chiều cao (ngang) và cỡ giày (đứng) của mỗi bạn: các dấu đi lên – tương quan dương.", "Height (across) and shoe size (up) for each learner: the crosses go up – positive correlation."),
    links: [L(16, 5, 0), X(16, 5)], svg: S(200, 100, "<path d='M20 90 H190 M20 90 V8'/>" +
      [[40, 75], [60, 68], [80, 60], [100, 52], [120, 47], [140, 36], [165, 28]].map(function (p) { return "<path d='M" + (p[0] - 4) + " " + (p[1] - 4) + " l8 8 m-8 0 l8 -8' stroke-width='1.2'/>"; }).join("")),
    cap: T("Mỗi dấu × là một cặp số đo", "Each cross is one pair of measurements") });

  add({ id: "p20b-line-of-best-fit", term: T("đường thẳng khớp nhất", "line of best fit"), match: ["line of best fit", "lines of best fit", "đường thẳng khớp nhất"],
    what: T("Đường thẳng kẻ bằng thước trên đồ thị phân tán, đi theo xu hướng của đám điểm.", "A ruled straight line on a scatter graph that follows the trend of the points."),
    use: T("Cho thấy xu hướng và giúp ước lượng một số đo khi biết số đo kia.", "It shows the trend and helps estimate one measurement from the other."),
    eg: T("Số điểm nằm hai bên đường gần bằng nhau.", "About the same number of points lie on each side of the line."),
    links: [X(16, 5)], svg: S(200, 100, "<path d='M20 90 H190 M20 90 V8'/>" + "<path d='M30 80 L180 20' stroke-width='1.8'/>" +
      [[45, 66], [70, 70], [95, 52], [118, 58], [140, 36], [165, 34]].map(function (p) { return "<path d='M" + (p[0] - 4) + " " + (p[1] - 4) + " l8 8 m-8 0 l8 -8' stroke-width='1.2'/>"; }).join("")),
    cap: T("Đường đi giữa đám điểm", "The line runs through the middle of the points") });

  add({ id: "p20b-origin", term: T("gốc tọa độ", "origin"), match: ["origin", "gốc tọa độ"],
    what: T("Điểm (0, 0), nơi trục x và trục y cắt nhau.", "The point (0, 0), where the x-axis and the y-axis cross."),
    use: T("Là điểm mốc để đọc mọi tọa độ trên lưới.", "It is the starting point for reading every coordinate on the grid."),
    eg: T("Đồ thị y = 3x đi qua gốc tọa độ vì x = 0 cho y = 0.", "The graph of y = 3x goes through the origin because x = 0 gives y = 0."),
    links: [X(16, 5), L(11, 3, 2)], svg: S(160, 110, "<path d='M10 70 H150 M60 100 V8'/><circle cx='60' cy='70' r='4' fill='currentColor'/>" + t(76, 86, "(0, 0)", 11, "start")),
    cap: T("Hai trục cắt nhau ở gốc tọa độ", "The axes cross at the origin") });

})();
