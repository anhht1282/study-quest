// 🔑 Key-term cards for Progression Test Maths Stage 8, Paper 2 (2011): terms not already in the other glossary files.
// Tap an underlined word in a question → what it is · what it is for · an example, plus the lesson idea.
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
  const FILL = function (op) { return " fill='currentColor' fill-opacity='" + op + "'"; };
  const card = function (id, term, match, what, use, eg, links, pic, cap) {
    return { id: id, book: "8", term: term, match: match, what: what, use: use, eg: eg, links: links, svg: pic, cap: cap };
  };

  window.GAME_TERMS.push(
    card("p11b-pie-chart", T("biểu đồ tròn", "pie chart"), ["pie chart", "biểu đồ tròn"],
      T("Một hình tròn chia thành các hình quạt; mỗi hình quạt là một nhóm, góc của nó tỉ lệ với số lượng của nhóm.", "A circle cut into sectors; each sector is one group and its angle is in proportion to that group's size."),
      T("Cho thấy mỗi nhóm chiếm phần nào của cả tổng thể. Cả hình tròn là 360°.", "Shows what part of the whole each group is. The whole circle is 360°."),
      T("4 trong 12 bạn thích mèo → góc (4 ÷ 12) × 360° = 120°.", "4 of 12 friends like cats → angle (4 ÷ 12) × 360° = 120°."), [L(16, 4, 0), L(16, 4, 1)],
      svg(130, "<circle cx='160' cy='65' r='55'/><path d='M160 65 V10 M160 65 L207.6 92.5 M160 65 L112.4 92.5'/>" +
        "<path d='M160 65 V10 A55 55 0 0 1 207.6 92.5 Z'" + FILL(0.3) + "/>" + tx(182, 50, "120°", " font-size='12'") + tx(250, 125, "360° = 100%", " font-size='12'")),
      T("Hình quạt 120° là 1/3 hình tròn", "A 120° sector is 1/3 of the circle")),
    card("p11b-bar-chart", T("biểu đồ cột", "bar chart"), ["bar chart", "biểu đồ cột"],
      T("Biểu đồ dùng các cột rời nhau; chiều cao mỗi cột là số lượng (tần số) của một nhóm.", "A chart of separate bars; the height of each bar is the number (frequency) in one group."),
      T("Để so sánh nhanh số lượng giữa các nhóm và đọc số chính xác trên trục.", "To compare amounts between groups quickly and read exact numbers off the axis."),
      T("Cột 'táo' cao tới vạch 5 nghĩa là 5 người chọn táo.", "An 'apple' bar reaching 5 means 5 people chose apple."), [L(16, 1, 0), L(16, 5, 0)],
      svg(120, "<path d='M40 100 H280 M40 100 V15'/><rect x='70' y='40' width='40' height='60'" + FILL(0.3) + "/><rect x='140' y='70' width='40' height='30'" + FILL(0.3) + "/>" +
        "<rect x='210' y='25' width='40' height='75'" + FILL(0.3) + "/>" + tx(28, 45, "4", " font-size='12'") + tx(28, 74, "2", " font-size='12'") + "<path d='M36 40 H44 M36 70 H44'/>"),
      T("Mỗi cột là một nhóm; chiều cao là số lượng", "Each bar is a group; its height is the count")),
    card("p11b-decimal-places", T("chữ số thập phân (decimal places)", "decimal places"), ["decimal places", "decimal place", "chữ số thập phân"],
      T("Các chữ số đứng SAU dấu phẩy (dấu chấm) của một số thập phân; mỗi chữ số là một hàng: phần mười, phần trăm, phần nghìn…", "The digits AFTER the decimal point; each one is a place: tenths, hundredths, thousandths…"),
      T("'Làm tròn đến 1 chữ số thập phân' nghĩa là chỉ giữ hàng phần mười, nhìn chữ số kế tiếp để làm tròn.", "'Round to 1 decimal place' means keep only the tenths, looking at the next digit to round."),
      T("6.284 có 3 chữ số thập phân; làm tròn đến 1 chữ số thập phân được 6.3.", "6.284 has 3 decimal places; rounded to 1 decimal place it is 6.3."), [L(4, 3, 4), L(3, 2, 1)],
      svg(90, tx(160, 45, "6 . 2 8 4", " font-size='26'") + "<path d='M138 58 V66 H226 V58'/>" + tx(182, 84, "3 chữ số thập phân / 3 decimal places", " font-size='12'")),
      T("Ba chữ số sau dấu chấm", "Three digits after the point")),
    card("p11b-biased", T("không cân đối (biased)", "biased"), ["biased", "không cân đối"],
      T("Một xúc xắc hay đồng xu bị lệch: các kết quả KHÔNG có cùng khả năng xảy ra.", "A dice or coin that is unfair: its outcomes are NOT equally likely."),
      T("Khi đó không dùng 1/6 hay 1/2 được; xác suất phải lấy từ thí nghiệm hoặc đề cho.", "Then you cannot use 1/6 or 1/2; the probability comes from an experiment or is given."),
      T("Xúc xắc lệch ra mặt 1 trong 40 lần thử 20 lần – gần gấp ba mức mong đợi.", "A biased dice lands on 1 in 20 out of 40 throws – about three times what you would expect."), [L(13, 2, 4), L(13, 1, 0)],
      svg(100, "<rect x='60' y='20' width='60' height='60' rx='8'/><circle cx='90' cy='50' r='6'" + FILL(1) + "/>" +
        "<rect x='200' y='20' width='60' height='60' rx='8'/><circle cx='230' cy='50' r='6'" + FILL(1) + "/><rect x='200' y='62' width='60' height='18'" + FILL(0.35) + "/>" +
        tx(90, 96, "fair", " font-size='12'") + tx(230, 96, "biased", " font-size='12'")),
      T("Xúc xắc lệch có một phía nặng hơn", "A biased dice has a heavier side")),
    card("p11b-net", T("hình khai triển (net)", "net"), ["net", "hình khai triển"],
      T("Hình phẳng gồm mọi mặt của một hình khối, nối với nhau bằng các cạnh, gấp lại thì thành hình khối đó.", "A flat shape made of all the faces of a solid, joined at edges, that folds up to make the solid."),
      T("Dùng để làm mô hình hình khối và tính diện tích toàn phần (cộng diện tích mọi mặt).", "Used to build a model of the solid and to find its surface area (add the areas of all faces)."),
      T("Hình lập phương có hình khai triển gồm 6 hình vuông, ví dụ dạng chữ thập.", "A cube's net is 6 squares, for example in a cross shape."), [L(15, 4, 0)],
      svg(130, "<path d='M130 10 H170 V50 H210 V90 H170 V130 H130 V90 H90 V50 H130 Z M130 50 H170 V90 H130 Z M210 50 H250 V90 H210'/>"),
      T("Hình khai triển của hình lập phương: 6 hình vuông", "A net of a cube: 6 squares")),
    card("p11b-tetrahedron", T("tứ diện", "tetrahedron"), ["tetrahedron", "tứ diện"],
      T("Hình chóp có đáy tam giác: 4 mặt tam giác, 4 đỉnh, 6 cạnh. Tứ diện ĐỀU có mọi mặt là tam giác đều bằng nhau.", "A pyramid on a triangle base: 4 triangular faces, 4 vertices, 6 edges. A REGULAR tetrahedron has 4 identical equilateral faces."),
      T("Hình khối đơn giản nhất có mặt phẳng; gặp khi đếm mặt, đỉnh, cạnh và vẽ hình khai triển.", "The simplest solid with flat faces; met when counting faces, vertices and edges and when drawing nets."),
      T("Kiểm tra công thức Euler: 4 + 4 = 6 + 2.", "Check Euler's formula: 4 + 4 = 6 + 2."), [L(8, 3, 4), L(8, 3, 1)],
      svg(120, "<path d='M160 10 L100 95 L170 112 L225 88 Z M160 10 L170 112'/><path d='M100 95 L225 88' stroke-dasharray='5 4'/>"),
      T("Tứ diện: 4 mặt tam giác (cạnh khuất vẽ nét đứt)", "A tetrahedron: 4 triangular faces (hidden edge dashed)")),
    card("p11b-like-terms", T("số hạng đồng dạng", "like terms"), ["like terms", "like term", "số hạng đồng dạng"],
      T("Các số hạng có CÙNG phần chữ (cùng chữ, cùng số mũ), chỉ khác hệ số.", "Terms with the SAME letter part (same letters, same powers); only the numbers in front differ."),
      T("Chỉ gộp được các số hạng đồng dạng: cộng hoặc trừ hệ số của chúng để rút gọn biểu thức.", "Only like terms can be collected: add or subtract their numbers to simplify an expression."),
      T("6p + 2q − p = 5p + 2q (6p và −p đồng dạng; 2q thì không).", "6p + 2q − p = 5p + 2q (6p and −p are like terms; 2q is not)."), [L(2, 3, 4), L(2, 1, 0)],
      svg(80, tx(160, 35, "6p + 2q − p", " font-size='22'") + "<path d='M108 44 Q150 70 192 44'/>" + tx(160, 74, "6p − p = 5p", " font-size='13'")),
      T("Gộp 6p với −p; để riêng 2q", "Collect 6p with −p; leave 2q alone")),
    card("p11b-recurring", T("số thập phân vô hạn tuần hoàn", "recurring decimal"), ["recurring decimal", "số thập phân vô hạn tuần hoàn"],
      T("Số thập phân có một chữ số hay một nhóm chữ số lặp lại mãi không dừng.", "A decimal in which one digit or a block of digits repeats for ever."),
      T("Cho biết phép chia tử cho mẫu không bao giờ hết. Mẫu (đã rút gọn) có thừa số nguyên tố khác 2 và 5 thì ra số tuần hoàn.", "Shows the division never ends. A denominator (in simplest form) with a prime factor other than 2 or 5 gives one."),
      T("1/3 = 0.333…, 5/6 = 0.8333…, còn 3/4 = 0.75 thì dừng.", "1/3 = 0.333…, 5/6 = 0.8333…, but 3/4 = 0.75 stops."), [L(7, 1, 1), L(7, 1, 3)],
      svg(80, tx(160, 45, "1/3 = 0.3333…", " font-size='24'") + "<path d='M196 52 H262' stroke-dasharray='3 3'/>" + tx(230, 72, "lặp mãi / repeats", " font-size='12'")),
      T("Chữ số 3 lặp lại mãi", "The 3 repeats for ever")),
    card("p11b-better-value", T("lợi hơn (better value)", "better value"), ["better value", "best value", "lợi hơn"],
      T("Món mua được NHIỀU hơn với cùng số tiền, hay trả ÍT hơn cho cùng một lượng.", "The item that gives MORE for the same money, or costs LESS for the same amount."),
      T("So sánh hai cỡ hàng có giá khác nhau: đưa về giá cho một đơn vị (1 g, 1 ml) rồi so.", "To compare two sizes with different prices: work out the price of one unit (1 g, 1 ml) and compare."),
      T("Gói 200 g giá 90 xu → 0,45 xu/g; gói 500 g giá 200 xu → 0,4 xu/g: gói lớn lợi hơn.", "A 200 g pack for 90 cents → 0.45 c/g; a 500 g pack for 200 cents → 0.4 c/g: the big pack is better value."), [X(12, 3), L(12, 3, 4)],
      svg(100, "<rect x='60' y='40' width='50' height='45'/><rect x='190' y='15' width='80' height='70'/>" + tx(85, 30, "200 g", " font-size='12'") + tx(230, 10, "500 g", " font-size='11'") +
        tx(85, 68, "0.45 c/g", " font-size='11'") + tx(230, 55, "0.40 c/g", " font-size='12'")),
      T("Giá cho 1 g thấp hơn thì lợi hơn", "The lower price per gram is better value"))
  );
})();
