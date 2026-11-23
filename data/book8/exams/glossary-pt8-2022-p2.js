// 🔑 Key-term cards used by the 2022 Paper 2 review (pt8-2022-p2-*.js). Format: EXAM_GUIDE.md ("Key terms").
// Shared cards live in glossary-math*.js and the other glossary-pt8-*.js files; these are only the new ones this paper needs.
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const S = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" + body + "</svg>";
  };
  const tx = function (x, y, s, size) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "' text-anchor='middle'>" + s + "</text>";
  };
  const FILL = " fill='currentColor' fill-opacity='0.25'";
  const add = function (card) { card.book = "8"; window.GAME_TERMS.push(card); };

  add({ id: "p22b-function-machine", term: T("máy hàm số", "function machine"), match: ["function machine", "máy hàm số"],
    what: T("Một sơ đồ các ô nối bằng mũi tên: số đầu vào đi qua từng ô, mỗi ô làm một phép tính, cuối cùng ra số đầu ra.", "A diagram of boxes joined by arrows: the input goes through each box in turn, each box does one operation, and the output comes out at the end."),
    use: T("Giúp thấy thứ tự các phép tính của một hàm số; đi ngược máy (làm phép tính ngược) thì tìm được đầu vào.", "It shows the order of the steps of a function; going backwards (inverse operations) finds the input."),
    eg: T("Đầu vào 5 → [+ 1] → 6 → [× 3] → 18. Đây là hàm y = 3(x + 1).", "Input 5 → [+ 1] → 6 → [× 3] → 18. This is the function y = 3(x + 1)."),
    links: [L(9, 4, 1), L(9, 4, 3)],
    svg: S(320, 70, "<rect x='80' y='18' width='60' height='34'/><rect x='190' y='18' width='60' height='34'/>" + tx(30, 40, "x →") + tx(110, 40, "+ 1") +
      tx(165, 40, "→") + tx(220, 40, "× 3") + tx(290, 40, "→ y")),
    cap: T("Hai bước: cộng 1 rồi nhân 3", "Two steps: add 1, then multiply by 3") });

  add({ id: "p22b-proportion", term: T("tỉ lệ (một phần của toàn bộ)", "proportion"), match: ["proportion"],
    what: T("Tỉ lệ cho biết một phần chiếm bao nhiêu trong TOÀN BỘ, viết bằng phân số, số thập phân hay phần trăm.", "A proportion tells you how much of the WHOLE one part is, written as a fraction, a decimal or a percentage."),
    use: T("Khác với tỉ số (so một phần với phần kia): tỉ lệ so một phần với tổng cộng.", "Unlike a ratio (one part compared with another part), a proportion compares one part with the total."),
    eg: T("Lớp có 4 bạn đeo kính, 16 bạn không: tỉ lệ đeo kính là 4/20 = 1/5 = 20%.", "A class has 4 students with glasses and 16 without: the proportion with glasses is 4/20 = 1/5 = 20%."),
    links: [L(12, 3, 0), L(12, 3, 4)],
    svg: S(320, 70, "<rect x='40' y='20' width='48' height='30'" + FILL + "/><rect x='88' y='20' width='192' height='30'/>" + tx(64, 40, "4") + tx(184, 40, "16") + tx(160, 66, "4 / (4 + 16)", 12)),
    cap: T("Phần tô so với cả thanh", "The shaded part compared with the whole bar") });

  add({ id: "p22b-possibility-diagram", term: T("sơ đồ khả năng", "possibility diagram"), match: ["possibility diagram", "sơ đồ khả năng"],
    what: T("Một lưới (bảng) ghi mọi kết quả có thể khi làm hai việc cùng lúc, ví dụ gieo đồng xu và quay một con quay; mỗi ô hay mỗi chấm là một kết quả.", "A grid that shows every possible outcome of two events together, e.g. tossing a coin and spinning a spinner; each cell or dot is one outcome."),
    use: T("Đếm có hệ thống để không sót kết quả nào, rồi tính xác suất = số kết quả thuận lợi ÷ tổng số kết quả.", "It counts outcomes systematically so none are missed; then probability = favourable outcomes ÷ all outcomes."),
    eg: T("Đồng xu (S, N) và xúc xắc 1–6: lưới 2 × 6 có 12 kết quả.", "A coin (H, T) and a dice 1–6: a 2 × 6 grid with 12 outcomes."),
    links: [L(13, 1, 3)],
    svg: S(320, 100, "<path d='M70 10 V70 H260'/>" + [0, 1].map(function (r) {
      return [0, 1, 2, 3, 4, 5].map(function (c) { return "<circle cx='" + (95 + 30 * c) + "' cy='" + (55 - 30 * r) + "' r='3' fill='currentColor'/>"; }).join("");
    }).join("") + tx(58, 59, "H", 12) + tx(58, 29, "T", 12) + [1, 2, 3, 4, 5, 6].map(function (n, c) { return tx(95 + 30 * c, 88, String(n), 12); }).join("")),
    cap: T("Đồng xu × xúc xắc: 12 chấm = 12 kết quả", "Coin × dice: 12 dots = 12 outcomes") });


  add({ id: "p22b-scale-drawing", term: T("bản vẽ tỉ lệ", "scale drawing"), match: ["scale drawing", "bản vẽ tỉ lệ"],
    what: T("Hình vẽ giữ đúng hình dạng của vật thật, nhưng mọi độ dài được chia (hoặc nhân) cho cùng một số.", "A drawing with the same shape as the real object, where every length is divided (or multiplied) by the same number."),
    use: T("Dùng để vẽ vật lớn (phòng, nhà, bản đồ) lên giấy; tỉ lệ 1 : 50 nghĩa là 1 cm trên hình bằng 50 cm thật.", "Used to fit big objects (rooms, houses, maps) on paper; a scale of 1 : 50 means 1 cm on the drawing is 50 cm in real life."),
    eg: T("Bàn dài 150 cm, tỉ lệ 1 : 50 → vẽ dài 3 cm.", "A table 150 cm long at a scale of 1 : 50 → drawn 3 cm long."),
    links: [L(8, 3, 3)],
    svg: S(320, 90, "<rect x='20' y='15' width='150' height='60'/><rect x='220' y='30' width='75' height='30'" + FILL + "/>" + tx(95, 50, "thật / real") + tx(258, 80, "÷ 2", 12) + tx(195, 50, "→")),
    cap: T("Mọi cạnh chia cho cùng một số", "Every side divided by the same number") });

  add({ id: "p22b-venn", term: T("biểu đồ Venn", "Venn diagram"), match: ["Venn diagram", "biểu đồ Venn"],
    what: T("Hình vẽ dùng các vòng để chia đồ vật hay con số thành nhóm; một vòng nằm trong vòng khác nghĩa là nhóm nhỏ thuộc nhóm lớn.", "A drawing that uses rings to sort objects or numbers into sets; a ring inside another means the small set belongs to the big one."),
    use: T("Đặt mỗi thứ vào vùng NHỎ nhất đúng với nó; thứ nằm ngoài mọi vòng thì không thuộc nhóm nào.", "Put each item in the SMALLEST region that fits it; anything outside all the rings belongs to none of the sets."),
    eg: T("9 thuộc vòng \"bội của 3\" nhưng nằm ngoài vòng \"bội của 6\" ở bên trong.", "9 goes in the \"multiples of 3\" ring but outside the \"multiples of 6\" ring inside it."),
    links: [L(1, 3, 4)],
    svg: S(320, 110, "<ellipse cx='160' cy='55' rx='140' ry='48'/><ellipse cx='175' cy='65' rx='70' ry='28'/>" + tx(80, 50, "3, 9") + tx(175, 70, "6, 12")),
    cap: T("Vòng ngoài: bội của 3; vòng trong: bội của 6", "Outer ring: multiples of 3; inner ring: multiples of 6") });

  add({ id: "p22b-right-triangle", term: T("tam giác vuông", "right-angled triangle"), match: ["right-angled triangle", "tam giác vuông"],
    what: T("Tam giác có một góc bằng 90°, đánh dấu bằng một ô vuông nhỏ ở góc.", "A triangle with one angle of 90°, marked with a small square in the corner."),
    use: T("Hai cạnh tạo góc vuông thì vuông góc với nhau; hai góc còn lại cộng lại bằng 90°.", "The two sides at the right angle are perpendicular; the other two angles add up to 90°."),
    eg: T("Tam giác có các góc 90°, 30° và 60°.", "A triangle with angles 90°, 30° and 60°."),
    links: [L(5, 3, 3)],
    svg: S(320, 100, "<path d='M60 85 H260 L60 15 Z'/><path d='M60 73 H72 V85'/>" + tx(110, 78, "90°", 11)),
    cap: T("Ô vuông nhỏ đánh dấu góc 90°", "The small square marks the 90° angle") });

  add({ id: "p22b-consistent", term: T("đồng đều (ổn định)", "consistent"), match: ["consistent", "đồng đều"],
    what: T("Dữ liệu đồng đều khi các giá trị nằm gần nhau, ít trải rộng.", "Data is consistent when the values are close together, not spread out."),
    use: T("So độ đồng đều bằng khoảng biến thiên: khoảng biến thiên NHỎ hơn thì đồng đều hơn.", "Compare consistency with the range: a SMALLER range means more consistent."),
    eg: T("Điểm 7, 8, 8, 9 đồng đều hơn điểm 2, 6, 9, 10.", "Scores 7, 8, 8, 9 are more consistent than scores 2, 6, 9, 10."),
    links: [L(16, 6, 2)],
    svg: S(320, 90, "<path d='M20 30 H300 M20 70 H300'/>" + [140, 155, 165, 175].map(function (x) { return "<circle cx='" + x + "' cy='30' r='5' fill='currentColor'/>"; }).join("") +
      [40, 120, 230, 290].map(function (x) { return "<circle cx='" + x + "' cy='70' r='5' fill='currentColor'/>"; }).join("")),
    cap: T("Hàng trên gần nhau (đồng đều), hàng dưới trải rộng", "Top row close together (consistent), bottom row spread out") });


  add({ id: "p22b-revolution", term: T("vòng quay", "revolution"), match: ["revolution", "vòng quay"],
    what: T("Một vòng quay là một lần quay trọn 360°, trở về đúng vị trí ban đầu.", "One revolution is one complete turn of 360°, back to where it started."),
    use: T("Một bánh xe lăn đúng một vòng thì đi được một đoạn bằng chu vi của nó.", "When a wheel rolls through one revolution it travels a distance equal to its circumference."),
    eg: T("Bánh xe chu vi 2 m lăn 10 vòng thì đi được 20 m.", "A wheel with circumference 2 m rolling 10 revolutions travels 20 m."),
    links: [L(8, 2, 1)],
    svg: S(320, 100, "<circle cx='70' cy='50' r='30'/><circle cx='70' cy='50' r='3' fill='currentColor'/><path d='M70 50 V20'/><path d='M30 82 H290'/>" +
      "<circle cx='250' cy='50' r='30' stroke-dasharray='4 3'/><path d='M70 92 H250 M70 87 v10 M250 87 v10'/>"),
    cap: T("Lăn một vòng = đi một chu vi", "One revolution = one circumference travelled") });
})();
