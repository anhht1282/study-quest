// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 2 (2024) – pt8-2024-p2-*.js.
// Shared cards live in glossary-math.js / glossary-math-b.js / glossary-pt8-*.js; this file only adds the words that
// paper needs and no other glossary had when it was written. Ids start with "p24b-".
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const X = function (unit, n) { return { unit: unit, sec: unit + "." + n, focus: "extend" }; };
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

  window.GAME_TERMS.push(
    card("p24b-expand", T("mở ngoặc", "expand"), ["expand", "expanding", "mở ngoặc"],
      T("Nhân số hạng đứng ngoài với MỌI số hạng trong ngoặc để bỏ dấu ngoặc.", "Multiply the term outside by EVERY term inside to remove the brackets."),
      T("Dùng trước khi gộp số hạng đồng dạng hoặc giải phương trình có ngoặc.", "Used before collecting like terms or solving an equation with brackets."),
      T("3(a + 2) = 3a + 6 ; 2a(a − 1) = 2a² − 2a.", "3(a + 2) = 3a + 6 ; 2a(a − 1) = 2a² − 2a."), [L(2, 3, 0), L(2, 3, 1)],
      svg(80, tx(160, 50, "3(a + 2) = 3a + 6", " font-size='20'") + "<path d='M70 30 Q95 8 120 30 M70 30 Q120 0 160 30'/>"),
      T("Mũi tên: 3 nhân với từng số hạng trong ngoặc", "Arrows: 3 multiplies each term in the bracket")),
    card("p24b-compound-shape", T("hình ghép", "compound shape"), ["compound shape", "hình ghép"],
      T("Hình được ghép từ vài hình đơn giản như hình chữ nhật và tam giác.", "A shape made by joining simple shapes such as rectangles and triangles."),
      T("Tính diện tích: chia thành các hình đơn giản, tính từng hình rồi cộng lại.", "For its area: split it into simple shapes, find each area, then add."),
      T("Hình chữ L là hai hình chữ nhật ghép lại.", "An L shape is two rectangles put together."), [L(15, 2, 0), L(15, 2, 2)],
      svg(100, "<path d='M90 10 H150 V50 H230 V90 H90 Z'" + FILL + "/><path d='M150 50 V90' stroke-dasharray='5 4'/>"),
      T("Nét đứt chia hình chữ L thành hai hình chữ nhật", "The dashed line splits the L shape into two rectangles")),
    card("p24b-pyramid", T("hình chóp", "pyramid"), ["pyramid", "hình chóp"],
      T("Hình khối có một mặt đáy là đa giác, các mặt bên là tam giác gặp nhau tại một đỉnh.", "A solid with a polygon base and triangular faces that meet at one top vertex."),
      T("Hình chóp đáy vuông có 5 mặt: 1 hình vuông và 4 tam giác.", "A square-based pyramid has 5 faces: 1 square and 4 triangles."),
      T("Kim tự tháp Ai Cập có dạng hình chóp đáy vuông.", "The Egyptian pyramids are square-based pyramids."), [L(15, 4, 3), L(8, 3, 4)],
      svg(110, "<path d='M100 90 L220 90 L250 70 L160 10 Z M100 90 L160 10 L220 90 M160 10 L250 70'/><path d='M100 90 L130 70 L250 70 M130 70 L160 10' stroke-dasharray='4 3'/>"),
      T("Hình chóp đáy vuông", "A square-based pyramid")),
    card("p24b-experimental-probability", T("xác suất thực nghiệm", "experimental probability"), ["experimental probability", "xác suất thực nghiệm"],
      T("Xác suất tính từ một thí nghiệm: số lần biến cố xảy ra chia cho tổng số lần thử.", "A probability found from an experiment: the number of times an event happens divided by the number of trials."),
      T("Thử càng nhiều lần, nó càng gần xác suất lý thuyết.", "The more trials, the closer it gets to the theoretical probability."),
      T("Tung đồng xu 50 lần, được 27 lần ngửa: xác suất thực nghiệm 27/50.", "Throw a coin 50 times and get 27 heads: experimental probability 27/50."), [L(13, 2, 0), L(13, 2, 3)],
      svg(90, "<rect x='40' y='20' width='240' height='50'/>" + tx(160, 42, "số lần xảy ra / times it happened", " font-size='12'") + "<path d='M60 50 H260'/>" + tx(160, 65, "số lần thử / trials", " font-size='12'")),
      T("Phân số: số lần xảy ra trên số lần thử", "The fraction: times it happened over trials")),
    card("p24b-sample-space", T("bảng không gian mẫu", "sample space diagram"), ["sample space diagram", "sample space", "không gian mẫu"],
      T("Bảng liệt kê MỌI kết quả có thể khi làm hai việc cùng lúc, ví dụ tung đồng xu và gieo xúc xắc.", "A table listing EVERY possible outcome when two things happen together, e.g. a coin and a dice."),
      T("Đếm ô thuận lợi chia cho tổng số ô để tìm xác suất.", "Count the successful cells and divide by the number of cells to get a probability."),
      T("Đồng xu (H, T) và xúc xắc 1–6 cho bảng 2 × 6 = 12 ô.", "A coin (H, T) and a dice 1–6 give a 2 × 6 = 12-cell table."), [L(13, 1, 3)],
      svg(100, "<path d='M60 10 H280 V90 H60 Z M60 35 H280 M60 62 H280 M100 10 V90 M130 10 V90 M160 10 V90 M190 10 V90 M220 10 V90 M250 10 V90'/>" +
        tx(80, 28, "+") + tx(80, 54, "H") + tx(80, 82, "T") + [1, 2, 3, 4, 5, 6].map(function (n, i) { return tx(115 + 30 * i, 28, String(n)); }).join("")),
      T("Mỗi ô là một kết quả", "Each cell is one outcome")),
    card("p24b-outcome", T("kết quả, biến cố", "outcome"), ["outcome", "biến cố"],
      T("Một điều có thể xảy ra khi làm một phép thử, ví dụ tung xúc xắc ra mặt 5.", "Something that can happen in a trial, e.g. rolling a 5 on a dice."),
      T("Xác suất so sánh khả năng xảy ra của các kết quả; hai kết quả loại trừ nhau không thể xảy ra cùng lúc.", "Probability compares how likely outcomes are; two mutually exclusive outcomes cannot happen together."),
      T("Tung đồng xu có hai kết quả: sấp hoặc ngửa – không thể cả hai.", "Throwing a coin has two outcomes: heads or tails – never both."), [L(13, 1, 0), X(13, 1)],
      svg(90, "<circle cx='100' cy='45' r='30'/><circle cx='220' cy='45' r='30'/>" + tx(100, 50, "H") + tx(220, 50, "T")),
      T("Hai mặt của đồng xu: hai kết quả khác nhau", "The two sides of a coin: two different outcomes")),
    card("p24b-views", T("hình chiếu (đứng, cạnh, bằng)", "front, side and plan view"), ["plan view", "front view", "side view", "hình chiếu bằng", "hình chiếu đứng", "hình chiếu cạnh"],
      T("Hình vẽ phẳng khi nhìn một hình khối từ phía trước (hình chiếu đứng), từ bên (hình chiếu cạnh) hoặc từ trên xuống (hình chiếu bằng).", "Flat drawings of a solid seen from the front (front view), from the side (side view) or from above (plan view)."),
      T("Ghép ba hình chiếu để biết mọi kích thước của hình khối.", "Put the three views together to find every measurement of the solid."),
      T("Hình hộp 4 × 3 × 2: hình chiếu bằng là hình chữ nhật 4 × 3.", "For a 4 by 3 by 2 box the plan view is a 4 by 3 rectangle."), [L(8, 3, 2)],
      svg(110, "<path d='M30 50 H110 V100 H30 Z M30 50 L60 20 H140 L110 50 M140 20 V70 L110 100'/><path d='M150 60 l20 0 m-6 -4 l6 4 l-6 4'/>" +
        "<rect x='185' y='50' width='80' height='50'/>" + tx(225, 40, "front", " font-size='12'")),
      T("Nhìn thẳng từ phía trước được hình chiếu đứng", "Looking straight at the front gives the front view")),
    card("p24b-interview", T("phỏng vấn", "interview"), ["interview", "phỏng vấn"],
      T("Người hỏi hỏi trực tiếp từng người và ghi lại câu trả lời.", "The researcher asks each person face to face and writes down the answers."),
      T("Giải thích được câu hỏi khó hiểu và hầu như luôn có câu trả lời, nhưng tốn thời gian.", "Questions can be explained and there is nearly always a response, but it takes time."),
      T("Phóng viên hỏi người đi đường và ghi chép.", "A reporter asks people in the street and takes notes."), [L(6, 1, 1), X(6, 1)],
      svg(100, "<circle cx='100' cy='35' r='15'/><path d='M80 90 Q100 55 120 90'/><circle cx='220' cy='35' r='15'/><path d='M200 90 Q220 55 240 90'/>" +
        "<path d='M125 20 H170 V40 H140 L132 48 V40 H125 Z'/>" + tx(147, 35, "?")),
      T("Hai người nói chuyện trực tiếp", "Two people talking face to face"))
  );
})();
