// 🔑 Key-term cards for the KS3 Biology topic packs "Cells", "Classification" and "Classification and keys"
// (ks3-bio-cells.js, ks3-bio-classification.js, ks3-bio-keys.js). Format: EXAM_GUIDE.md. Rule (tests/exam.test.js):
// a card never contains the typed answer of a part where its word appears — so no card here names a sperm's tail,
// the word for animals with a backbone, or the animal names typed in those parts.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const C = function (vi, en) { return { vi: vi, en: en }; };
  const T = function (o) { o.book = "s7"; window.GAME_TERMS.push(o); };

  const S = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'>" + body + "</svg>";
  };
  const SH = " fill='currentColor' fill-opacity='0.18'";
  const DOT = " fill='currentColor' stroke='none'";
  const sperm = function (x, y) {
    return "<ellipse cx='" + x + "' cy='" + y + "' rx='13' ry='8'/><circle cx='" + (x + 2) + "' cy='" + y + "' r='5'" + DOT + "/>" +
      "<path d='M" + (x + 13) + "," + y + " L" + (x + 26) + "," + y + " C" + (x + 50) + "," + (y - 10) + " " + (x + 70) + "," + (y + 12) + " " + (x + 95) + "," + y + " S" + (x + 130) + "," + (y - 8) + " " + (x + 150) + "," + (y + 4) + "'/>";
  };
  const egg = function (x, y, r) {
    let s = "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='currentColor' fill-opacity='0.08'/>";
    for (let i = 0; i < 36; i++) { const a = i * 2.4, d = (i * 7 % 10) / 10 * (r - 6); s += "<circle cx='" + Math.round(x + d * Math.cos(a)) + "' cy='" + Math.round(y + d * Math.sin(a)) + "' r='0.9'" + DOT + "/>"; }
    return s + "<circle cx='" + x + "' cy='" + y + "' r='" + Math.round(r / 7) + "'" + DOT + "/>";
  };

  T({ id: "sperm-cell", term: C("tinh trùng", "sperm cell"), match: ["sperm", "sperm cell", "tinh trùng"],
    what: C("Tế bào sinh sản của con đực: rất nhỏ, tự bơi được, mang thông tin di truyền của bố.", "The male reproductive cell: very small, able to swim, carrying the father's genetic information."),
    use: C("Nó phải bơi tới gặp trứng; khi hai tế bào kết hợp, một sinh vật mới bắt đầu.", "It has to swim to meet an egg; when the two cells join, a new organism begins."),
    eg: C("Đầu thuôn gọn giúp nó bơi nhanh – một tế bào chuyên hoá như hồng cầu hay tế bào lông hút.", "Its streamlined head helps it swim fast – a specialised cell like a red blood cell or a root hair cell."),
    links: [X(1, "1.3")],
    svg: S(200, 40, sperm(20, 20)), cap: C("Một tinh trùng (vẽ phóng to rất nhiều lần).", "A sperm cell (drawn many times bigger).") });

  T({ id: "egg-cell", term: C("tế bào trứng", "egg cell (ovum)"), match: ["egg cell", "ovum", "ova", "tế bào trứng"],
    what: C("Tế bào sinh sản của con cái: to, tròn, không tự di chuyển, mang thông tin di truyền của mẹ.", "The female reproductive cell: large and round, it cannot move by itself and carries the mother's genetic information."),
    use: C("Nhiều tế bào chất trong trứng là kho thức ăn cho sinh vật mới lúc đầu.", "Its plentiful cytoplasm is a food store for the new organism at the start."),
    eg: C("Trứng người to hơn tinh trùng rất nhiều lần, vẫn chỉ là một tế bào.", "A human egg is many times bigger than a sperm, but it is still just one cell."),
    links: [X(1, "1.3")],
    svg: S(120, 110, egg(60, 55, 48)), cap: C("Một tế bào trứng: màng, tế bào chất và nhân.", "An egg cell: membrane, cytoplasm and nucleus.") });

  T({ id: "fertilisation", term: C("sự thụ tinh", "fertilisation"), match: ["fertilisation", "fertilization", "sự thụ tinh", "thụ tinh"],
    what: C("Lúc một tinh trùng kết hợp với một trứng thành một tế bào mới.", "The moment a sperm joins with an egg to make one new cell."),
    use: C("Tế bào mới mang thông tin từ cả bố lẫn mẹ, nên con giống cả hai.", "The new cell carries information from both parents, so the young look like both."),
    eg: C("Ếch thụ tinh trong nước; người và các loài thú thụ tinh trong cơ thể mẹ.", "Frogs' eggs are fertilised in water; in humans and other mammals it happens inside the mother."),
    links: [X(1, "1.3")],
    svg: S(240, 110, egg(70, 55, 48) + sperm(112, 55)), cap: C("Một tinh trùng chạm vào trứng.", "A sperm reaching an egg.") });

  T({ id: "mammal", term: C("thú (động vật có vú)", "mammal"), match: ["mammal", "động vật có vú", "lớp thú"],
    what: C("Con vật có lông mao hoặc tóc và nuôi con bằng sữa mẹ.", "An animal with fur or hair that feeds its young on its mother's milk."),
    use: C("Hầu hết thú đẻ con: con non lớn lên trong cơ thể mẹ. Mọi loài thú thở bằng phổi, kể cả loài sống ở biển.", "Most mammals give birth to live young that grow inside the mother. All mammals breathe air with lungs, even those in the sea."),
    eg: C("Người, chó, dơi và cá voi đều là thú.", "Humans, dogs, bats and whales are all mammals."),
    links: [X(4, "4.4")],
    svg: S(220, 110, "<ellipse cx='90' cy='60' rx='60' ry='26'" + SH + "/><circle cx='160' cy='44' r='18'" + SH + "/><path d='M150,30 l4,-12 l8,10 M166,30 l6,-10 l4,12'/>" +
      "<path d='M60,84 l-4,20 M84,86 l0,20 M112,86 l2,20 M136,82 l4,20'/><path d='M30,56 q-20,-10 -18,-30'/>" +
      "<ellipse cx='96' cy='96' rx='16' ry='8'" + SH + "/><circle cx='80' cy='92' r='6'" + SH + "/>"),
    cap: C("Một con thú mẹ có lông, con non đang bú sữa.", "A furry mother mammal with her young drinking milk.") });

  T({ id: "invertebrate", term: C("động vật không xương sống", "invertebrate"), match: ["invertebrate", "động vật không xương sống"],
    what: C("Con vật không có bộ xương sống bên trong cơ thể.", "An animal with no backbone inside its body."),
    use: C("Phần lớn các loài động vật trên Trái Đất thuộc nhóm này; người ta chia tiếp chúng theo số chân, vỏ, cánh…", "Most kinds of animal on Earth are in this group; they are sorted further by legs, shells, wings…"),
    eg: C("Ốc sên, nhện, cua và giun đều thuộc nhóm này.", "Snails, spiders, crabs and worms all belong to this group."),
    links: [X(4, "4.4")],
    svg: S(240, 100, "<path d='M20,86 L120,86 C130,86 130,74 120,72 L36,72 Z'" + SH + "/><circle cx='66' cy='52' r='24'/><path d='M66,52 m-5,0 a5,5 0 1,1 10,0 a10,10 0 1,1 -20,0 a15,15 0 1,1 30,0'/>" +
      "<path d='M120,72 l10,-18 M116,72 l4,-20'/>" +
      "<ellipse cx='190' cy='56' rx='14' ry='22'" + SH + "/><circle cx='190' cy='28' r='6'" + SH + "/>" +
      "<path d='M178,46 l-14,-6 M178,56 l-16,0 M178,66 l-14,8 M202,46 l14,-6 M202,56 l16,0 M202,66 l14,8 M186,23 l-6,-12 M194,23 l6,-12'/>"),
    cap: C("Một con ốc và một con bọ: không có xương sống bên trong.", "A snail and a beetle: no backbone inside.") });
})();
