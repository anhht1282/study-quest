// 🔑 Key-term cards used by the 2018 Paper 2 review (pt8-2018-p2-*.js). Format: EXAM_GUIDE.md ("Key terms").
// Shared cards live in glossary-math.js; these are only the new ones this paper needs.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
  const S = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" + body + "</svg>";
  };
  const tx = function (x, y, s, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "' text-anchor='middle'>" + s + "</text>";
  };
  const add = function (card) { card.book = "8"; window.GAME_TERMS.push(card); };

  add({ id: "simplest-form", term: T("dạng tối giản", "simplest form"), match: ["simplest form", "dạng tối giản"],
    what: T("Một tỉ số (hay phân số) ở dạng tối giản khi không còn số nào khác 1 chia hết được mọi số trong đó.", "A ratio (or fraction) is in its simplest form when no number other than 1 divides all of its numbers."),
    use: T("Rút gọn bằng cách chia MỌI số trong tỉ số cho cùng một số, giống rút gọn phân số.", "Simplify it by dividing EVERY number in the ratio by the same number, like simplifying a fraction."),
    eg: T("Xi măng : cát = 5 : 20 = 1 : 4.", "Cement : sand = 5 : 20 = 1 : 4."),
    links: [L(12, 1, 0), L(12, 1, 2)],
    svg: S(200, 70, "<rect x='20' y='20' width='30' height='30' fill='currentColor' fill-opacity='0.5'/><rect x='55' y='20' width='30' height='30' fill='currentColor' fill-opacity='0.5'/><rect x='90' y='20' width='30' height='30' fill='currentColor' fill-opacity='0.5'/><rect x='140' y='20' width='30' height='30'/>" + tx(100, 66, "3 : 1", 12)),
    cap: T("3 ô tô màu so với 1 ô trắng: tỉ số 3 : 1", "3 shaded squares to 1 white: ratio 3 : 1") });

  add({ id: "combination", term: T("cách kết hợp", "combination"), match: ["combination", "cách kết hợp"],
    what: T("Một cách kết hợp là một lựa chọn gồm một thứ từ nhóm này VÀ một thứ từ nhóm kia, ví dụ một áo và một quần.", "A combination is one choice made of one thing from this group AND one thing from that group, like one shirt with one pair of trousers."),
    use: T("Liệt kê có thứ tự: giữ nguyên một lựa chọn đầu, đổi lần lượt lựa chọn sau, để không thiếu và không lặp.", "List them in order: keep the first choice fixed and change the second one each time, so nothing is missed or repeated."),
    eg: T("2 áo × 2 quần = 4 cách: A1, A2, B1, B2.", "2 shirts × 2 trousers = 4 ways: A1, A2, B1, B2."),
    links: [L(13, 1, 3)],
    svg: S(200, 90, tx(30, 30, "A") + tx(30, 70, "B") + "<line x1='42' y1='26' x2='150' y2='18'/><line x1='42' y1='26' x2='150' y2='40'/><line x1='42' y1='66' x2='150' y2='58'/><line x1='42' y1='66' x2='150' y2='80'/>" + tx(165, 22, "1", 12) + tx(165, 44, "2", 12) + tx(165, 62, "1", 12) + tx(165, 84, "2", 12)),
    cap: T("Sơ đồ cây: mỗi nhánh là một cách kết hợp", "A tree diagram: each branch is one combination") });

  add({ id: "distance-time-graph", term: T("đồ thị quãng đường-thời gian", "distance-time graph"), match: ["distance-time graph", "đồ thị quãng đường-thời gian"],
    what: T("Đồ thị có thời gian ở trục ngang và quãng đường đã đi ở trục dọc.", "A graph with time across and distance travelled up."),
    use: T("Đường càng dốc thì đi càng nhanh; đoạn nằm ngang là đứng yên; hai đường cắt nhau là lúc hai người ở cùng một chỗ.", "The steeper the line, the faster the movement; a flat part means stopped; where two lines cross, the two people are at the same place."),
    links: [L(11, 4, 1), L(11, 4, 2)],
    svg: S(200, 110, "<path d='M30 95 H185 M30 95 V10'/><polyline points='30,95 80,55 120,55 175,20' stroke-width='2'/>" + tx(100, 48, "stop", 11) + tx(108, 108, "time", 11)),
    cap: T("Đi, dừng (đoạn ngang), rồi đi tiếp nhanh hơn", "Moving, stopped (flat part), then moving faster") });

  add({ id: "formula", term: T("công thức", "formula"), match: ["formula", "formulae", "công thức"],
    what: T("Công thức là một quy tắc có dấu bằng, cho biết cách tính một đại lượng từ các đại lượng khác.", "A formula is a rule with an equals sign that tells you how to work out one quantity from others."),
    use: T("Khi có phần cố định và phần thay đổi: tổng = giá mỗi đơn vị × số đơn vị + phần cố định. Thay số vào để tính.", "With a fixed part and a changing part: total = price per unit × number of units + fixed part. Substitute numbers to use it."),
    eg: T("Thuê phòng: phí đặt $15 cộng $40 mỗi giờ → c = 40n + 15.", "Hiring a room: $15 booking fee plus $40 per hour → c = 40n + 15."),
    links: [L(2, 2, 2), L(11, 1, 0)],
    svg: S(200, 60, tx(100, 36, "c = 40n + 15", 18)),
    cap: T("Ví dụ một công thức có phần cố định 15", "A formula with a fixed part of 15") });

  add({ id: "conversion-graph", term: T("đồ thị quy đổi", "conversion graph"), match: ["conversion graph", "đồ thị quy đổi"],
    what: T("Đồ thị đường thẳng đi qua gốc, dùng để đổi giữa hai đơn vị (tiền tệ, dặm – km…).", "A straight-line graph through 0 used to change between two units (currencies, miles and km…)."),
    use: T("Từ giá trị trên một trục, đi tới đường thẳng rồi đọc trục kia. Số quá lớn thì nhân một kết quả đã đọc lên.", "From a value on one axis, go to the line and read the other axis. For a value off the graph, scale up a reading you already have."),
    links: [L(11, 4, 0)],
    svg: S(200, 110, "<path d='M30 95 H185 M30 95 V10'/><line x1='30' y1='95' x2='180' y2='20' stroke-width='2'/><path d='M30 57 H106 V95' stroke-dasharray='4 3'/>"),
    cap: T("Đọc đồ thị: đi ngang tới đường rồi đi xuống", "Reading it: across to the line, then down") });

  add({ id: "triangle-area", term: T("diện tích tam giác", "area of a triangle"), match: ["area of a triangle", "diện tích tam giác"],
    what: T("Diện tích tam giác bằng một nửa hình chữ nhật có cùng đáy và cùng chiều cao.", "A triangle's area is half of the rectangle with the same base and height."),
    use: T("A = ½ × đáy × chiều cao, với chiều cao đo VUÔNG GÓC với đáy (kể cả khi tam giác nghiêng).", "A = ½ × base × height, with the height measured at RIGHT ANGLES to the base (even when the triangle leans)."),
    links: [L(15, 3, 2)],
    svg: S(200, 100, "<rect x='30' y='15' width='140' height='70' stroke-opacity='0.4'/><polygon points='30,85 170,85 120,15' fill='currentColor' fill-opacity='0.25'/><line x1='120' y1='15' x2='120' y2='85' stroke-dasharray='4 3'/>" + tx(100, 98, "base", 11)),
    cap: T("Tam giác chiếm nửa hình chữ nhật cùng đáy, cùng chiều cao", "The triangle fills half of the rectangle with the same base and height") });

  add({ id: "mean-mark", term: T("trung bình cộng (mean)", "mean"), match: ["mean mark", "trung bình cộng"],
    what: T("Trung bình cộng là tổng tất cả các giá trị chia cho số giá trị.", "The mean is the total of all the values divided by how many values there are."),
    use: T("Với bảng tần số: nhân mỗi giá trị với tần số, cộng lại, rồi chia cho tổng tần số.", "From a frequency table: multiply each value by its frequency, add them up, then divide by the total frequency."),
    eg: T("Điểm 2, 4, 6: (2 + 4 + 6) ÷ 3 = 4.", "Marks 2, 4, 6: (2 + 4 + 6) ÷ 3 = 4."),
    links: [L(16, 6, 0), L(16, 6, 4)],
    svg: S(200, 90, "<rect x='40' y='50' width='25' height='30'/><rect x='80' y='30' width='25' height='50'/><rect x='120' y='10' width='25' height='70'/><line x1='30' y1='40' x2='160' y2='40' stroke-dasharray='5 3'/>" + tx(180, 44, "mean", 11)),
    cap: T("Trung bình: san đều các cột cho bằng nhau", "The mean: levelling the bars out evenly") });

  add({ id: "mapping", term: T("ánh xạ (mapping)", "mapping"), match: ["mapping", "ánh xạ"],
    what: T("Sơ đồ ánh xạ nối mỗi số đầu vào với số đầu ra của nó bằng một mũi tên, theo một quy tắc.", "A mapping diagram joins each input number to its output with an arrow, following a rule."),
    use: T("Tìm quy tắc từ vài cặp số, kiểm tra với cặp khác, rồi viết x → (biểu thức theo x).", "Find the rule from a few pairs, check it with another pair, then write x → (an expression in x)."),
    eg: T("Quy tắc 'cộng 4': 1 → 5, 2 → 6, viết x → x + 4.", "Rule 'add 4': 1 → 5, 2 → 6, written x → x + 4."),
    links: [L(9, 4, 1), L(9, 4, 2)],
    svg: S(200, 100, "<ellipse cx='40' cy='50' rx='25' ry='42'/><ellipse cx='160' cy='50' rx='25' ry='42'/>" + tx(40, 35, "1") + tx(40, 70, "2") + tx(160, 35, "5") + tx(160, 70, "6") +
      "<line x1='65' y1='31' x2='130' y2='31'/><line x1='65' y1='66' x2='130' y2='66'/><polygon points='130,27 138,31 130,35' fill='currentColor'/><polygon points='130,62 138,66 130,70' fill='currentColor'/>"),
    cap: T("Quy tắc 'cộng 4': mỗi mũi tên đi từ đầu vào tới đầu ra", "Rule 'add 4': each arrow goes from an input to its output") });

  add({ id: "term-to-term-rule", term: T("quy luật từ số hạng này sang số hạng kế", "term-to-term rule"), match: ["term-to-term rule", "quy luật từ số hạng này sang số hạng kế"],
    what: T("Quy luật cho biết làm gì với một số hạng để được số hạng ngay sau nó.", "The rule that tells you what to do to one term to get the next term."),
    use: T("Đi xuôi: áp dụng quy luật. Đi ngược: làm phép tính ngược, theo thứ tự ngược lại.", "Forwards: apply the rule. Backwards: use the inverse operations in the reverse order."),
    eg: T("Quy luật 'nhân 2 rồi cộng 1': 1, 3, 7, 15, …", "Rule 'multiply by 2 then add 1': 1, 3, 7, 15, …"),
    links: [L(9, 1, 0), L(9, 1, 3)],
    svg: S(220, 60, tx(30, 40, "1") + tx(90, 40, "3") + tx(150, 40, "7") + tx(205, 40, "15") + "<path d='M38 30 Q60 10 82 30 M98 30 Q120 10 142 30 M158 30 Q178 10 196 30'/>" + tx(110, 56, "× 2, + 1", 11)),
    cap: T("Mỗi bước dùng cùng một quy luật", "Every step uses the same rule") });

  add({ id: "circle-area", term: T("diện tích hình tròn", "area of a circle"), match: ["area of a circle", "diện tích hình tròn"],
    what: T("Phần mặt phẳng nằm bên trong đường tròn, đo bằng đơn vị vuông (cm², mm²).", "The flat space inside a circle, measured in square units (cm², mm²)."),
    use: T("A = πr², với r là bán kính (một nửa đường kính). Khác với chu vi là độ dài đường bao quanh.", "A = πr², where r is the radius (half the diameter). It is different from the circumference, which is the length round the edge."),
    eg: T("r = 10 cm: A = π × 100 ≈ 314 cm².", "r = 10 cm: A = π × 100 ≈ 314 cm²."),
    links: [X(8, 2)],
    svg: S(160, 110, "<circle cx='80' cy='55' r='45' fill='currentColor' fill-opacity='0.2'/><line x1='80' y1='55' x2='125' y2='55'/>" + tx(102, 50, "r", 13)),
    cap: T("Phần tô là diện tích; r là bán kính", "The shaded part is the area; r is the radius") });

  add({ id: "direct-proportion", term: T("tỉ lệ thuận", "direct proportion"), match: ["directly proportional", "direct proportion", "tỉ lệ thuận"],
    what: T("Hai đại lượng tỉ lệ thuận khi một cái gấp lên bao nhiêu lần thì cái kia cũng gấp lên bấy nhiêu lần.", "Two amounts are in direct proportion when doubling (or tripling…) one doubles (or triples…) the other."),
    use: T("Tìm lượng cho MỘT đơn vị (một người, một cái), rồi nhân với số đơn vị cần.", "Find the amount for ONE (one person, one item), then multiply by how many you need."),
    eg: T("3 bút giá $6 → 1 bút $2 → 5 bút $10.", "3 pens cost $6 → 1 pen $2 → 5 pens $10."),
    links: [L(12, 2, 1), L(12, 3, 1)],
    svg: S(200, 70, tx(40, 30, "3 → $6", 12) + tx(100, 30, "1 → $2", 12) + tx(160, 30, "5 → $10", 12) + "<path d='M62 40 H78 M122 40 H138'/>" + tx(100, 60, "÷ 3, × 5", 11)),
    cap: T("Đi qua một đơn vị: chia rồi nhân", "Go through one: divide, then multiply") });

  add({ id: "surface-area", term: T("diện tích toàn phần", "surface area"), match: ["surface area", "diện tích toàn phần"],
    what: T("Tổng diện tích của tất cả các mặt bên ngoài một hình khối.", "The total area of all the outside faces of a 3D shape."),
    use: T("Kể ra từng mặt (hình khai triển giúp không bỏ sót), tính diện tích mỗi mặt rồi cộng lại. Đơn vị vuông.", "List every face (a net helps you miss none), find each face's area, then add. Square units."),
    eg: T("Hình lập phương cạnh 2 cm: 6 mặt × 4 cm² = 24 cm².", "A 2 cm cube: 6 faces × 4 cm² = 24 cm²."),
    links: [L(15, 4, 0)],
    svg: S(200, 130, "<rect x='70' y='10' width='30' height='30'/><rect x='10' y='40' width='30' height='30'/><rect x='40' y='40' width='30' height='30'/><rect x='70' y='40' width='30' height='30'/><rect x='100' y='40' width='30' height='30'/><rect x='70' y='70' width='30' height='30'/>"),
    cap: T("Hình khai triển: 6 mặt của một hình lập phương", "A net: the 6 faces of a cube") });

  add({ id: "equilateral-triangle", term: T("tam giác đều", "equilateral triangle"), match: ["equilateral triangle", "tam giác đều"],
    what: T("Tam giác có ba cạnh bằng nhau; ba góc cũng bằng nhau (mỗi góc 60°).", "A triangle with three equal sides; its three angles are equal too (60° each)."),
    use: T("Dựng bằng compa: mở compa bằng cạnh đã cho, vẽ cung từ hai đầu; giao điểm là đỉnh thứ ba.", "Construct it with compasses: open them to the given side, draw arcs from both ends; the crossing is the third corner."),
    links: [L(5, 3, 2)],
    svg: S(180, 120, "<polygon points='40,100 140,100 90,13.4'/><path d='M60 30 Q90 0 120 30' stroke-opacity='0.4'/>" + tx(90, 116, "60°  60°  60°", 11)),
    cap: T("Ba cạnh bằng nhau, cung compa cắt nhau ở đỉnh", "Three equal sides; the compass arcs cross at the top corner") });

  add({ id: "probability", term: T("xác suất", "probability"), match: ["probability", "xác suất"],
    what: T("Xác suất cho biết một việc dễ xảy ra đến mức nào, từ 0 (không thể) đến 1 (chắc chắn).", "Probability says how likely something is, from 0 (impossible) to 1 (certain)."),
    use: T("Kết quả đồng khả năng: số cách thuận lợi ÷ tổng số cách. Xác suất của mọi kết quả cộng lại bằng 1.", "For equally likely outcomes: favourable ways ÷ all ways. The probabilities of all the outcomes add up to 1."),
    eg: T("Túi có 1 hạt đỏ và 4 hạt trắng: P(đỏ) = 1/5.", "A bag with 1 red and 4 white beads: P(red) = 1/5."),
    links: [L(13, 1, 0), L(13, 1, 2)],
    svg: S(220, 50, "<line x1='20' y1='25' x2='200' y2='25'/><line x1='20' y1='18' x2='20' y2='32'/><line x1='110' y1='18' x2='110' y2='32'/><line x1='200' y1='18' x2='200' y2='32'/>" + tx(20, 46, "0", 12) + tx(110, 46, "1/2", 12) + tx(200, 46, "1", 12)),
    cap: T("Thang xác suất từ 0 đến 1", "The probability scale from 0 to 1") });
})();
