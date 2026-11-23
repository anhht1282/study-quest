// 🔑 Shared key-term cards used by several Maths 8 papers (2018 P2, 2024 P1, 2025 P2).
// Kept here, not in one paper's glossary, so no paper "owns" a word another paper also needs.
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

  window.GAME_TERMS.push(
    card("ratio", T("tỉ số", "ratio"), ["ratio", "tỉ số"],
      T("Tỉ số a : b cho biết hai lượng cùng loại so với nhau thế nào, theo từng phần.", "A ratio a : b compares two amounts of the same kind, part for part."),
      T("Rút gọn bằng cách chia mọi số cho cùng một số; chia một lượng theo tỉ số thì cộng số phần trước.", "Simplify by dividing every number by the same number; to share an amount, add up the parts first."),
      T("Cứ 1 cốc nước cam pha với 4 cốc nước: tỉ số 1 : 4.", "1 cup of juice to 4 cups of water: ratio 1 : 4."), [L(12, 1, 0), L(12, 2, 0)],
      svg(70, "<rect x='30' y='20' width='40' height='30'" + FILL + "/>" +
        [90, 140, 190, 240].map(function (x) { return "<rect x='" + x + "' y='20' width='40' height='30'/>"; }).join("") + tx(160, 66, "1 : 4")),
      T("1 phần tô đậm so với 4 phần để trắng", "1 shaded part to 4 white parts")),
    card("hcf", T("ước chung lớn nhất (ƯCLN)", "highest common factor (HCF)"), ["HCF", "highest common factor", "ƯCLN", "ước chung lớn nhất"],
      T("Số lớn nhất chia hết cho mọi số trong nhóm.", "The biggest number that divides exactly into every number in the group."),
      T("Dùng để rút gọn phân số, rút gọn tỉ số và đặt nhân tử chung.", "Use it to simplify fractions and ratios, and to factorise."),
      T("Ước của 8: 1, 2, 4, 8; ước của 6: 1, 2, 3, 6 → ƯCLN là 2.", "Factors of 8: 1, 2, 4, 8; factors of 6: 1, 2, 3, 6 → the HCF is 2."), [L(1, 1, 3), L(2, 4, 1)],
      svg(80, "<circle cx='125' cy='40' r='34'/><circle cx='195' cy='40' r='34'/>" + tx(105, 45, "4 8") + tx(160, 38, "1") + tx(160, 56, "2") + tx(215, 45, "3 6") +
        tx(70, 78, "8", " font-size='12'") + tx(250, 78, "6", " font-size='12'")),
      T("Phần chung của hai vòng là ước chung; số lớn nhất ở đó là ƯCLN", "The overlap holds the common factors; the biggest one there is the HCF")),
    card("factorise", T("phân tích thành nhân tử", "factorise"), ["factorise", "factorisation", "nhân tử"],
      T("Viết một biểu thức thành tích, bằng cách đặt ƯCLN của các số hạng ra ngoài ngoặc.", "Write an expression as a product by taking the HCF of the terms outside a bracket."),
      T("Là phép ngược của mở ngoặc; nhân lại để kiểm tra.", "It is the reverse of expanding; multiply back out to check."),
      T("2a + 2b = 2(a + b).", "2a + 2b = 2(a + b)."), [L(2, 4, 0), L(2, 4, 1)],
      svg(70, tx(80, 40, "2a + 2b", " font-size='18'") + "<path d='M135 35 h40 m-8 -6 l8 6 l-8 6'/>" + tx(235, 40, "2(a + b)", " font-size='18'")),
      T("Đặt số chung 2 ra ngoài ngoặc", "Take the common 2 outside the bracket")),
    card("circumference", T("chu vi đường tròn", "circumference"), ["circumference", "chu vi đường tròn"],
      T("Độ dài cả vòng quanh một đường tròn.", "The distance all the way round a circle."),
      T("Chu vi = π × đường kính (C = πd), hay 2 × π × bán kính.", "Circumference = π × diameter (C = πd), or 2 × π × radius."),
      T("Bánh xe đường kính 1 m lăn đúng một vòng thì đi được khoảng 3,14 m.", "A wheel 1 m across rolls about 3.14 m in one turn."), [L(8, 2, 0)],
      svg(90, "<circle cx='90' cy='45' r='35' stroke-width='3'/><path d='M55 45 H125' stroke-dasharray='4 3'/>" + tx(90, 40, "d", " font-size='12'") +
        tx(215, 50, "C = πd")),
      T("Đường đậm là chu vi; nét đứt là đường kính", "The thick line is the circumference; the dashed line is a diameter")),
    card("translation", T("phép tịnh tiến", "translation"), ["translation", "tịnh tiến"],
      T("Trượt cả hình theo cùng một hướng và cùng một quãng; hình không xoay, không đổi cỡ.", "Sliding a whole shape the same distance in the same direction; it does not turn or change size."),
      T("Mô tả bằng số ô sang phải/trái và lên/xuống (hay một vectơ cột).", "Describe it by squares right/left and up/down (or a column vector)."),
      T("Dời 3 ô sang phải và 1 ô lên trên.", "Move 3 squares right and 1 square up."), [L(14, 3, 0)],
      svg(90, "<polygon points='30,80 70,80 30,50'" + FILL + "/><polygon points='150,60 190,60 150,30'/>" +
        "<path d='M75 70 L140 50 m-9 -2 l9 2 l-6 7' stroke-dasharray='4 3'/>"),
      T("Hình tô đậm trượt tới vị trí mới, giữ nguyên hướng", "The shaded shape slides to a new place, still facing the same way")),
    card("vertically-opposite", T("góc đối đỉnh", "vertically opposite angles"), ["vertically opposite", "đối đỉnh"],
      T("Hai góc đối diện nhau ở chỗ hai đường thẳng cắt nhau (hình chữ X).", "The two angles facing each other where two straight lines cross (an X shape)."),
      T("Chúng luôn bằng nhau.", "They are always equal."),
      T("Trong chữ X, góc trên và góc dưới bằng nhau.", "In an X, the top and bottom angles are equal."), [L(5, 1, 0)],
      svg(90, "<path d='M90 10 L230 80 M90 80 L230 10'/><path d='M145 30 q15 8 30 0' stroke-width='3'/><path d='M145 60 q15 -8 30 0' stroke-width='3'/>"),
      T("Hai góc tô đậm là đối đỉnh", "The two marked angles are vertically opposite"))
  );
  // Corresponding and alternate angles already have cards in glossary-pt8-2024-p1.js.
})();
