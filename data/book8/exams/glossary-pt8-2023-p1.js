// 🔑 Key-term cards added for the Progression Test Maths Stage 8, Paper 1 (2023) – pt8-2023-p1-*.js.
// Shared cards live in glossary-math.js / glossary-math-b.js and the other paper glossaries; this file only adds the
// words that paper needs and no other glossary has. Ids start with "p23a-".
// Rule (tested): a card never contains the typed answer of a part whose text mentions it.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea }; };
  const Q = function (unit, n, idea) { return { unit: unit, sec: unit + "." + n, idea: idea, quiet: true }; };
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
    card("p23a-transformation", T("phép biến hình", "transformation"), ["transformation", "phép biến hình"],
      T("Một cách di chuyển hoặc thay đổi một hình trên lưới để được hình ảnh (image).", "A way of moving or changing a shape on a grid to give an image."),
      T("Mô tả đủ: tên loại và các số liệu đi kèm (vectơ, đường gương, tâm và góc quay…).", "Describe it fully: the type plus its details (vector, mirror line, centre and angle…)."),
      T("Trượt 3 ô sang phải là một phép tịnh tiến; lật qua trục y là một phép phản xạ.", "Sliding 3 squares right is a translation; flipping in the y-axis is a reflection."), [L(14, 3, 0), L(14, 4, 0), L(14, 5, 0)],
      svg(100, "<polygon points='40,80 80,80 40,40'" + FILL + "/><polygon points='160,80 200,80 160,40'/><path d='M90 60 H145 M138 55 L145 60 L138 65'/>" + tx(60, 96, "object", " font-size='12'") + tx(180, 96, "image", " font-size='12'")),
      T("Vật (tô đậm) và ảnh của nó sau một phép biến hình", "An object (shaded) and its image after a transformation")),
    card("p23a-rotation", T("phép quay", "rotation"), ["rotation", "rotate", "phép quay"],
      T("Phép biến hình xoay cả hình quanh một điểm cố định (tâm quay) một góc nhất định.", "A transformation that turns a whole shape about a fixed point (the centre) through a given angle."),
      T("Cần đủ: tâm quay, góc quay và chiều (cùng hay ngược chiều kim đồng hồ). Hình giữ nguyên kích thước.", "It needs: the centre, the angle and the direction (clockwise or anticlockwise). The shape keeps its size."),
      T("Quay 90° cùng chiều kim đồng hồ quanh O: (1, 0) đến (0, −1).", "90° clockwise about O: (1, 0) goes to (0, −1)."), [L(14, 5, 0), L(14, 5, 2)],
      svg(130, "<circle cx='160' cy='60' r='3' fill='currentColor'/><polygon points='160,60 220,60 220,40'" + FILL + "/><polygon points='160,60 160,120 180,120'/><path d='M200 30 A45 45 0 0 1 205 80' stroke-dasharray='4 3'/>" + tx(140, 55, "O")),
      T("Hình tô đậm quay quanh tâm O", "The shaded shape turns about the centre O")),
    card("p23a-fair-spinner", T("con quay cân đối", "fair spinner"), ["fair spinner", "con quay cân đối"],
      T("Con quay mà kim có khả năng dừng ở mọi hướng như nhau.", "A spinner whose arrow is equally likely to stop pointing in any direction."),
      T("Xác suất của một chữ = phần hình tròn mang chữ đó; quay nhiều lần thì tần suất gần với phần đó.", "The probability of a letter = the fraction of the circle it covers; after many spins the relative frequency gets close to it."),
      T("Một nửa hình tròn ghi A thì P(A) = 1/2.", "If half the circle is A, then P(A) = 1/2."), [L(13, 2, 1), L(13, 1, 2)],
      svg(110, "<circle cx='160' cy='55' r='45'/><path d='M160 10 V100'/><path d='M160 55 L190 30' stroke-width='2.5'/>" + tx(138, 60, "A") + tx(182, 75, "B")),
      T("Hai nửa bằng nhau: A và B có khả năng như nhau", "Two equal halves: A and B are equally likely")),
    card("p23a-magic-square", T("ô vuông kỳ diệu", "magic square"), ["magic square", "ô vuông kỳ diệu"],
      T("Lưới số mà mọi hàng, mọi cột và hai đường chéo có cùng một tổng.", "A grid of numbers where every row, every column and both diagonals have the same total."),
      T("Tìm tổng từ một hàng đã đủ, rồi điền dần các ô ở hàng hay cột chỉ thiếu một số.", "Find the total from a complete row, then fill the cells in rows or columns missing only one number."),
      T("Lưới 2 7 6 / 9 5 1 / 4 3 8: mọi hàng, cột, đường chéo đều có tổng 15.", "The grid 2 7 6 / 9 5 1 / 4 3 8: every row, column and diagonal adds to 15."), [X(1, 2)],
      svg(130, [[2, 7, 6], [9, 5, 1], [4, 3, 8]].map(function (r, i) { return r.map(function (v, j) { return "<rect x='" + (115 + j * 30) + "' y='" + (15 + i * 30) + "' width='30' height='30'/>" + tx(130 + j * 30, 35 + i * 30, String(v)); }).join(""); }).join("")),
      T("Mỗi hàng, cột và đường chéo có cùng tổng", "Every row, column and diagonal has the same total"))
  );
})();
