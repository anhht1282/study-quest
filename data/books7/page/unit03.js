// 📖 Book pages — Unit 3 Forces and energy (Science 7). Format: BOOKPAGE_GUIDE.md
// Our own wording of Learner's Book pages 70–117; diagrams drawn for this game after the book's labelled diagrams.
(function () {
  // ---------- small SVG helpers (plain shapes; every label is <text data-vi>) ----------
  var INK = "stroke=\"currentColor\"";
  function svg(vb, body) {
    return "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"" + vb + "\" font-family=\"sans-serif\" font-size=\"10\">" + body + "</svg>";
  }
  // a label: text at (x,y); a = start | middle | end
  function tx(x, y, en, vi, a, extra) {
    return "<text x=\"" + x + "\" y=\"" + y + "\" text-anchor=\"" + (a || "start") + "\" fill=\"currentColor\"" + (extra || "") + " data-vi=\"" + vi + "\">" + en + "</text>";
  }
  // leader line from a part (x1,y1) to a label at (x2,y2); a = start | end | above | below
  function lab(x1, y1, x2, y2, en, vi, a) {
    var x = x2, y = y2 + 3.5, anchor = a || "start";
    if (anchor === "start") x = x2 + 3;
    if (anchor === "end") x = x2 - 3;
    if (anchor === "above") { anchor = "middle"; y = y2 - 3; }
    if (anchor === "below") { anchor = "middle"; y = y2 + 11; }
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" " + INK + " stroke-width=\"0.7\"/>" + tx(x, y, en, vi, anchor);
  }
  // an arrow from (x1,y1) to (x2,y2) with a head at the end
  function arrow(x1, y1, x2, y2, col, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 6 + (w || 1.4);
    var p1 = [x2 - L * Math.cos(a - 0.45), y2 - L * Math.sin(a - 0.45)], p2 = [x2 - L * Math.cos(a + 0.45), y2 - L * Math.sin(a + 0.45)];
    var c = col || "currentColor";
    return "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"" + c + "\" stroke-width=\"" + (w || 1.4) + "\"/>" +
      "<path d=\"M" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " L" + x2 + " " + y2 + " L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + " Z\" fill=\"" + c + "\"/>";
  }
  function circ(cx, cy, r, fill, extra) {
    return "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"" + r + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.7\"" + (extra || "") + "/>";
  }
  function rect(x, y, w, h, fill, extra) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"" + h + "\" fill=\"" + fill + "\" " + INK + " stroke-width=\"0.7\"" + (extra || "") + "/>";
  }
  var RED = "#d9443a", BLUE = "#3a78c2", SEA = "#6fa8dc", LAND = "#8bbf4a", SUN = "#f5b82e", GREY = "#c9c9c9", WOOD = "#d8b27a";
  function earth(cx, cy, r) {
    return circ(cx, cy, r, SEA) +
      "<path d=\"M" + (cx - r * 0.5) + " " + (cy - r * 0.55) + " q" + r * 0.3 + " " + (-r * 0.2) + " " + r * 0.5 + " " + r * 0.1 + " q" + (-r * 0.1) + " " + r * 0.4 + " " + (-r * 0.35) + " " + r * 0.6 + " z\" fill=\"" + LAND + "\"/>" +
      "<path d=\"M" + (cx + r * 0.15) + " " + (cy - r * 0.2) + " q" + r * 0.4 + " " + (-r * 0.1) + " " + r * 0.45 + " " + r * 0.35 + " q" + (-r * 0.15) + " " + r * 0.45 + " " + (-r * 0.4) + " " + r * 0.4 + " z\" fill=\"" + LAND + "\"/>";
  }

  var S = {};

  // ======================= 3.1 Gravity, weight and mass =======================
  var figEarthPull = (function () {
    var s = earth(110, 100, 55);
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6, c = Math.cos(a), d = Math.sin(a);
      s += arrow((110 + 88 * c).toFixed(1), (100 + 88 * d).toFixed(1), (110 + 62 * c).toFixed(1), (100 + 62 * d).toFixed(1), RED, 1.3);
    }
    s += circ(110, 100, 2, "currentColor");
    return svg("0 0 300 205", s +
      lab(110, 100, 210, 150, "centre of the Earth", "tâm Trái Đất") +
      lab(186, 100, 210, 70, "force of gravity", "lực hấp dẫn") +
      tx(210, 84, "(every arrow points", "(mọi mũi tên đều chỉ") + tx(210, 96, "to the centre)", "vào tâm)") +
      tx(110, 200, "South Pole: the pull is still towards the centre", "Nam Cực: lực kéo vẫn hướng vào tâm", "middle"));
  })();

  var figFarther = svg("0 0 300 110",
    earth(40, 55, 32) +
    "<path d=\"M110 45 h14 l6 10 l-6 10 h-14 z\" fill=\"" + GREY + "\" " + INK + " stroke-width=\"0.7\"/>" +
    "<path d=\"M190 47 h11 l5 8 l-5 8 h-11 z\" fill=\"" + GREY + "\" " + INK + " stroke-width=\"0.7\"/>" +
    "<path d=\"M262 49 h8 l4 6 l-4 6 h-8 z\" fill=\"" + GREY + "\" " + INK + " stroke-width=\"0.7\"/>" +
    arrow(110, 55, 80, 55, RED, 2.6) + arrow(190, 55, 175, 55, RED, 1.8) + arrow(262, 55, 254, 55, RED, 1.1) +
    tx(117, 85, "close: strong pull", "gần: lực kéo mạnh", "middle") +
    tx(196, 85, "further: weaker", "xa hơn: yếu hơn", "middle") +
    tx(266, 85, "far: very weak", "rất xa: rất yếu", "middle") +
    tx(40, 102, "Earth", "Trái Đất", "middle"));

  var figContact = svg("0 0 320 160",
    // left: box resting on a desk
    rect(20, 112, 120, 8, WOOD) + rect(55, 72, 50, 40, "#f0dcb4") +
    arrow(80, 92, 80, 140, RED, 2) + arrow(72, 112, 72, 60, BLUE, 2) +
    tx(86, 138, "W = 5 N", "W = 5 N") + tx(66, 58, "C = 5 N", "C = 5 N", "end") +
    tx(80, 20, "C equals W: the book stays still", "C bằng W: cuốn sách đứng yên", "middle") +
    lab(100, 116, 128, 100, "desk", "mặt bàn") +
    // right: a wheel sinking into sand
    "<rect x=\"180\" y=\"105\" width=\"130\" height=\"30\" fill=\"#f3d9a0\"/>" +
    circ(245, 100, 20, "#555") + circ(245, 100, 8, GREY) +
    arrow(255, 90, 255, 145, RED, 2.6) + arrow(235, 118, 235, 98, BLUE, 1.4) +
    tx(261, 145, "W", "W") + tx(231, 128, "C", "C", "end") +
    tx(245, 20, "C smaller than W:", "C nhỏ hơn W:", "middle") + tx(245, 32, "the wheel sinks", "bánh xe lún xuống", "middle") +
    lab(300, 120, 300, 62, "soft sand", "cát mềm", "above") +
    tx(160, 157, "W = weight (down)   C = contact force (up)", "W = trọng lượng (hướng xuống)   C = lực tiếp xúc (hướng lên)", "middle", " font-size=\"8\""));

  var figTriangle = svg("0 0 240 140",
    "<path d=\"M70 12 L130 122 L10 122 Z\" fill=\"#fff6d6\" " + INK + " stroke-width=\"1\"/>" +
    "<line x1=\"40\" y1=\"67\" x2=\"100\" y2=\"67\" " + INK + " stroke-width=\"1\"/>" +
    tx(70, 55, "W", "W", "middle", " font-size=\"16\" font-style=\"italic\"") +
    tx(70, 102, "m × 10", "m × 10", "middle", " font-size=\"14\" font-style=\"italic\"") +
    tx(145, 40, "Find W: cover W", "Tìm W: che W", "start") + tx(145, 52, "→ W = m × 10", "→ W = m × 10", "start") +
    tx(145, 80, "Find m: cover m", "Tìm m: che m", "start") + tx(145, 92, "→ m = W ÷ 10", "→ m = W ÷ 10", "start") +
    tx(145, 120, "W in N, m in kg", "W tính bằng N, m bằng kg", "start"));

  var figPlanets = (function () {
    var d = [["Moon", "Mặt Trăng", 1.6], ["Mercury", "Sao Thuỷ", 3.7], ["Venus", "Sao Kim", 8.9], ["Earth", "Trái Đất", 10], ["Mars", "Sao Hoả", 3.7],
      ["Jupiter", "Sao Mộc", 25], ["Saturn", "Sao Thổ", 10], ["Uranus", "Sao Thiên Vương", 8.7], ["Neptune", "Sao Hải Vương", 11]];
    var s = "<line x1=\"80\" y1=\"8\" x2=\"80\" y2=\"" + (14 + d.length * 17) + "\" " + INK + " stroke-width=\"0.8\"/>";
    d.forEach(function (p, i) {
      var y = 12 + i * 17, w = p[2] * 8;
      s += "<rect x=\"80\" y=\"" + y + "\" width=\"" + w + "\" height=\"12\" fill=\"" + (p[0] === "Earth" ? BLUE : SUN) + "\"/>" +
        tx(76, y + 9, p[0], p[1], "end") + tx(84 + w, y + 9, p[2] + " N/kg", String(p[2]).replace(".", ",") + " N/kg");
    });
    return svg("0 0 330 175", s + tx(80, 172, "strength of gravity (N on each 1 kg)", "cường độ hấp dẫn (số N trên mỗi 1 kg)", "start", " font-size=\"9\""));
  })();

  var figForceMeter = svg("0 0 300 200",
    rect(20, 186, 150, 8, GREY) + rect(40, 20, 6, 166, GREY) + rect(40, 20, 100, 6, GREY) +
    "<line x1=\"120\" y1=\"26\" x2=\"120\" y2=\"36\" " + INK + "/>" +
    rect(113, 36, 14, 64, "#fbfbfb") +
    "<path d=\"M117 44 l6 3 l-6 3 l6 3 l-6 3 l6 3 l-6 3 l6 3\" fill=\"none\" " + INK + " stroke-width=\"0.7\"/>" +
    "<line x1=\"120\" y1=\"100\" x2=\"120\" y2=\"120\" " + INK + "/>" +
    rect(108, 120, 24, 7, "#888") + rect(108, 127, 24, 7, "#888") + rect(108, 134, 24, 7, "#888") +
    lab(43, 150, 70, 160, "clamp stand", "giá kẹp") +
    lab(127, 60, 160, 55, "force meter (reads N)", "lực kế (đọc số N)") +
    lab(132, 130, 160, 130, "masses on a hanger (kg)", "quả nặng trên móc treo (kg)") +
    tx(160, 150, "spring stretches", "lò xo dãn ra", "start", " font-size=\"9\"") +
    tx(160, 161, "as masses are added", "khi thêm quả nặng", "start", " font-size=\"9\""));

  S["3.1"] = {
    skip: [],
    defs: {
      "Earth": { en: "the planet we live on; a huge object with a very large mass", vi: "hành tinh chúng ta sống; một vật khổng lồ có khối lượng rất lớn" },
      "mass": { en: "how much matter (stuff) an object contains; measured in kilograms, kg", vi: "lượng chất mà một vật chứa; đo bằng kilôgam, kg" },
      "gravity": { en: "the pull that every object with mass has on other objects; big masses pull strongly", vi: "lực kéo mà mọi vật có khối lượng tác dụng lên vật khác; vật càng nặng kéo càng mạnh" },
      "acts towards the centre": { en: "points straight at the middle of the object causing the gravity", vi: "hướng thẳng vào điểm chính giữa của vật gây ra lực hấp dẫn" },
      "force of gravity": { en: "the pull of gravity on an object, shown by an arrow towards the centre of the Earth", vi: "lực kéo của lực hấp dẫn lên một vật, vẽ bằng mũi tên hướng về tâm Trái Đất" },
      "weight": { en: "the force of gravity pulling on an object; measured in newtons, N", vi: "lực hấp dẫn kéo lên một vật; đo bằng niutơn, N" },
      "newtons": { en: "the unit of force, written N; an apple weighs about 1 N", vi: "đơn vị đo lực, kí hiệu N; một quả táo nặng khoảng 1 N" },
      "contact force": { en: "the push from a surface that holds an object up; it acts upwards", vi: "lực đẩy của một bề mặt đỡ vật lên; nó hướng lên trên" },
      "quantity": { en: "an amount: how much there is of something", vi: "một lượng: có bao nhiêu của một thứ gì đó" },
      "kilograms": { en: "the unit of mass, written kg; 1 kg = 1000 g", vi: "đơn vị đo khối lượng, kí hiệu kg; 1 kg = 1000 g" },
      "formula triangle": { en: "a triangle holding an equation; cover what you want to find and the rest shows how to work it out", vi: "tam giác chứa một công thức; che đại lượng cần tìm, phần còn lại cho biết cách tính" },
      "accurate": { en: "close to the true value", vi: "gần với giá trị thật" }
    },
    blocks: [
      { h: { en: "Gravity", vi: "Lực hấp dẫn" } },
      { key: { en: "Everything with mass causes ==gravity==; the bigger the mass, the stronger the pull.",
               vi: "Mọi vật có khối lượng đều gây ra ==lực hấp dẫn==; khối lượng càng lớn, lực kéo càng mạnh." }, ideas: [0] },
      { pts: [
        { en: "Drop something and it falls to the ground: something is pulling it down.",
          vi: "Thả một vật, nó rơi xuống đất: có thứ gì đó đang kéo nó xuống." },
        { en: "The **Earth** is a huge object with a very large **mass**, so it causes strong **gravity**.",
          vi: "**Trái Đất (Earth)** là một vật khổng lồ có **khối lượng (mass)** rất lớn, nên gây ra **lực hấp dẫn (gravity)** mạnh." },
        { en: "Small objects such as pens and pencils cause gravity too, but ==so weak that we never notice it==.",
          vi: "Vật nhỏ như bút mực, bút chì cũng gây ra lực hấp dẫn, nhưng ==yếu đến mức ta không bao giờ nhận thấy==." }
      ], ideas: [0] },
      { pts: [
        { en: "The gravity of any object ==**acts towards the centre**== of that object.",
          vi: "Lực hấp dẫn của mọi vật đều ==**hướng vào tâm (acts towards the centre)**== của vật đó." },
        { en: "Think of the Earth as a giant ball: all round it, the **force of gravity** points to its centre.",
          vi: "Hãy nghĩ Trái Đất là một quả cầu khổng lồ: ở mọi phía, **lực hấp dẫn (force of gravity)** đều chỉ vào tâm của nó." },
        { en: "So a dropped object falls along a line towards the centre of the Earth – wherever you are.",
          vi: "Vì vậy vật bị thả rơi theo đường thẳng hướng về tâm Trái Đất – dù em ở bất cứ đâu." }
      ], ideas: [1] },
      { fig: { svg: figEarthPull, caption: { en: "The Earth's gravity points to its centre from every side", vi: "Lực hấp dẫn của Trái Đất hướng vào tâm từ mọi phía" } } },
      { pts: [
        { en: "The further you go from a big object like the Earth, ==the weaker its gravity==.",
          vi: "Càng ra xa một vật lớn như Trái Đất, ==lực hấp dẫn của nó càng yếu==." },
        { en: "In a spacecraft flying away from the Earth, the Earth's pull on you would get smaller and smaller.",
          vi: "Ngồi trên con tàu bay ra xa Trái Đất, lực kéo của Trái Đất lên em sẽ nhỏ dần." },
        { en: "So the force of gravity depends on two things: the mass causing it and how far away it is.",
          vi: "Vậy lực hấp dẫn phụ thuộc hai điều: khối lượng của vật gây ra nó và khoảng cách tới vật đó." }
      ], ideas: [2] },
      { fig: { svg: figFarther, caption: { en: "Further from the Earth, the pull on a spacecraft gets smaller", vi: "Càng xa Trái Đất, lực kéo lên con tàu càng nhỏ" } } },
      { q: [
        { en: "Draw a circle for the Earth and add arrows to show which way the force of gravity acts.",
          vi: "Vẽ một hình tròn làm Trái Đất và thêm các mũi tên cho thấy hướng của lực hấp dẫn." },
        { en: "Use your drawing to explain why people at the South Pole do not fall off the Earth. Discuss with a partner.",
          vi: "Dùng hình vẽ để giải thích vì sao người ở Nam Cực không bị rơi khỏi Trái Đất. Thảo luận với bạn." },
        { en: "A ball is dropped at four places A, B, C and D around the Earth (above, right, below, left). Draw the direction each ball falls.",
          vi: "Một quả bóng được thả ở bốn chỗ A, B, C, D quanh Trái Đất (trên, phải, dưới, trái). Vẽ hướng rơi của từng quả." },
        { en: "Some people think the Moon has no gravity. Are they right? Use the fact that the Moon has a large mass to explain.",
          vi: "Có người nghĩ Mặt Trăng không có lực hấp dẫn. Họ đúng không? Dựa vào việc Mặt Trăng có khối lượng lớn để giải thích." }
      ] },

      { h: { en: "Weight", vi: "Trọng lượng" } },
      { key: { en: "==Weight is the force of gravity on an object==, measured in newtons (N).",
               vi: "==Trọng lượng là lực hấp dẫn tác dụng lên một vật==, đo bằng niutơn (N)." }, ideas: [3] },
      { pts: [
        { en: "The pull of gravity on an object is called its **weight**.",
          vi: "Lực hấp dẫn kéo một vật được gọi là **trọng lượng (weight)** của vật." },
        { en: "Heavy things are hard to lift because gravity pulls them towards the Earth's centre: lifting means pulling against gravity.",
          vi: "Vật nặng khó nhấc vì lực hấp dẫn kéo chúng về tâm Trái Đất: nhấc lên tức là kéo ngược lực hấp dẫn." },
        { en: "Weight is a force, so its unit is the newton: we measure it in **newtons**, N.",
          vi: "Trọng lượng là một lực, nên đơn vị của nó là niutơn: ta đo bằng **niutơn (newtons)**, N." },
        { en: "An apple weighs about ==1 N==: the Earth pulls it with 1 N, so you push up with 1 N to hold it.",
          vi: "Một quả táo nặng khoảng ==1 N==: Trái Đất kéo nó với lực 1 N, nên em phải đỡ lên với lực 1 N để cầm nó." },
        { en: "A weightlifter's bar bends under the heavy weights: you can see the effect of the force.",
          vi: "Thanh tạ của vận động viên cử tạ bị cong dưới các quả tạ nặng: em nhìn thấy tác dụng của lực." }
      ], ideas: [3] },

      { h: { en: "The contact force", vi: "Lực tiếp xúc" } },
      { key: { en: "A surface pushes up on an object with a **contact force**; ==on a still surface it equals the weight==.",
               vi: "Bề mặt đẩy vật lên bằng một **lực tiếp xúc (contact force)**; ==trên bề mặt đứng yên, lực này bằng trọng lượng==." }, ideas: [4] },
      { pts: [
        { en: "A book of weight 5 N lies on a desk. Gravity still pulls it down with 5 N – so why does it not fall through?",
          vi: "Cuốn sách nặng 5 N nằm trên bàn. Lực hấp dẫn vẫn kéo nó xuống với 5 N – vậy sao nó không rơi xuyên qua bàn?" },
        { en: "Because the desk pushes back up on the book with an equal force of 5 N.",
          vi: "Vì mặt bàn đẩy ngược lên cuốn sách với một lực bằng đúng 5 N." },
        { en: "The contact force pushes upwards from any surface that holds an object up.",
          vi: "Lực tiếp xúc đẩy lên từ bất kì bề mặt nào đang đỡ một vật." },
        { en: "Standing or sitting: your weight pulls you down and an equal contact force pushes you up.",
          vi: "Khi đứng hay ngồi trên ghế: trọng lượng kéo em xuống và một lực tiếp xúc bằng nó đẩy em lên." }
      ], ideas: [4] },
      { p: { en: "Sometimes the weight is bigger than the contact force the surface can give. Then ==the surface breaks, or the object sinks into it== – like a heavy car whose wheels sink into soft sand.",
             vi: "Đôi khi trọng lượng lớn hơn lực tiếp xúc mà bề mặt có thể tạo ra. Khi đó ==bề mặt bị vỡ, hoặc vật lún vào bề mặt== – như chiếc ô tô nặng bị lún bánh trong cát mềm." }, ideas: [5] },
      { fig: { svg: figContact, caption: { en: "Weight W down, contact force C up", vi: "Trọng lượng W hướng xuống, lực tiếp xúc C hướng lên" }, wide: true } },
      { q: [
        { en: "Think of other cases where an object's weight is bigger than the contact force. Discuss in pairs.",
          vi: "Hãy nghĩ thêm những trường hợp trọng lượng của vật lớn hơn lực tiếp xúc. Thảo luận theo cặp." },
        { en: "Copy a drawing of a box on a desk. Add an arrow W for the box's weight and an arrow C for the contact force from the desk.",
          vi: "Vẽ lại hình cái hộp trên bàn. Thêm mũi tên W cho trọng lượng của hộp và mũi tên C cho lực tiếp xúc từ mặt bàn." },
        { en: "A large rock of weight 8000 N rests on the ground. How big is the contact force from the ground?",
          vi: "Một tảng đá lớn nặng 8000 N nằm trên mặt đất. Lực tiếp xúc từ mặt đất lớn bao nhiêu?" },
        { en: "An elephant of weight 40 000 N stands on four feet. Work out the contact force on each foot.",
          vi: "Một con voi nặng 40 000 N đứng trên bốn chân. Tính lực tiếp xúc lên mỗi bàn chân." },
        { en: "A car drives into soft mud. Each wheel needs 24 000 N of support, but at first the mud gives only 2000 N. Why do the wheels sink? The mud pushes harder the deeper they go – what stops the sinking?",
          vi: "Một ô tô đi vào bùn mềm. Mỗi bánh cần lực đỡ 24 000 N, nhưng lúc đầu bùn chỉ đỡ 2000 N. Vì sao bánh xe lún? Bùn đẩy mạnh hơn khi bánh lún sâu hơn – điều gì làm bánh ngừng lún?" }
      ] },

      { h: { en: "Weight and mass", vi: "Trọng lượng và khối lượng" } },
      { key: { en: "Weight is a force in N; ==mass is the amount of matter, in kg==. On Earth W = m × 10.",
               vi: "Trọng lượng là một lực, tính bằng N; ==khối lượng là lượng chất, tính bằng kg==. Trên Trái Đất W = m × 10." }, ideas: [6, 7] },
      { pts: [
        { en: "Mass is the **quantity** of matter in an object. It is measured in **kilograms**, kg.",
          vi: "Khối lượng là **lượng (quantity)** chất có trong một vật. Nó được đo bằng **kilôgam (kilograms)**, kg." },
        { en: "People often mix them up: 'My bag weighs 10 kg' talks about weight but gives a mass.",
          vi: "Người ta hay nhầm hai đại lượng: “Trọng lượng cặp của tôi là 10 kg” nói về trọng lượng nhưng lại cho số đo khối lượng." },
        { en: "The correct sentence is: 'The ==mass== of my bag is 10 kg.'",
          vi: "Câu đúng là: “==Khối lượng== cặp của tôi là 10 kg.”" }
      ], ideas: [6] },
      { pts: [
        { en: "On Earth, gravity pulls with 10 N on every 1 kg of mass.",
          vi: "Trên Trái Đất, lực hấp dẫn kéo 10 N lên mỗi 1 kg khối lượng." },
        { en: "Equation: weight (N) = mass (kg) × 10 (N/kg), or ==W = m × 10==.",
          vi: "Phương trình: trọng lượng (N) = khối lượng (kg) × 10 (N/kg), hay ==W = m × 10==." },
        { en: "10 N on each kg is the strength of gravity: say '10 newtons per kilogram', write 10 N/kg.",
          vi: "10 N trên mỗi kg là cường độ hấp dẫn: đọc là “10 niutơn trên kilôgam”, viết 10 N/kg." },
        { en: "With a **formula triangle**, cover what you want to find; the uncovered part shows the sum to do.",
          vi: "Với **tam giác công thức (formula triangle)**, che đại lượng cần tìm; phần không bị che cho biết phép tính phải làm." },
        { en: "To find the mass, cover m: W/10 is left, so divide the weight by 10. Remember m must be in kg.",
          vi: "Để tìm khối lượng, che m: còn lại W/10, nên chia trọng lượng cho 10. Nhớ rằng m phải tính bằng kg." }
      ], ideas: [7] },
      { fig: { svg: figTriangle, caption: { en: "The formula triangle for W = m × 10", vi: "Tam giác công thức của W = m × 10" } } },
      { pts: [
        { en: "Example: a person of mass 45 kg weighs 45 × 10 = 450 N.",
          vi: "Ví dụ: người có khối lượng 45 kg thì nặng 45 × 10 = 450 N." },
        { en: "Example: a games console weighing 28 N has a mass of 28 ÷ 10 = 2.8 kg.",
          vi: "Ví dụ: máy chơi game nặng 28 N có khối lượng 28 ÷ 10 = 2,8 kg." }
      ], ideas: [7] },
      { pts: [
        { en: "The strength of gravity is not 10 N/kg everywhere in the Solar System.",
          vi: "Cường độ hấp dẫn không phải ở đâu trong Hệ Mặt Trời cũng là 10 N/kg." },
        { en: "Moon 1.6, Mercury 3.7, Venus 8.9, Earth 10, Mars 3.7, Jupiter 25, Saturn 10, Uranus 8.7, Neptune 11 (N/kg).",
          vi: "Mặt Trăng 1,6; Sao Thuỷ 3,7; Sao Kim 8,9; Trái Đất 10; Sao Hoả 3,7; Sao Mộc 25; Sao Thổ 10; Sao Thiên Vương 8,7; Sao Hải Vương 11 (N/kg)." },
        { en: "==Weight changes when the strength of gravity changes==: use the same equation with that place's number instead of 10.",
          vi: "==Trọng lượng thay đổi khi cường độ hấp dẫn thay đổi==: dùng cùng phương trình nhưng thay số 10 bằng con số của nơi đó." },
        { en: "==The mass of an object does not change== – it has the same amount of matter everywhere.",
          vi: "==Khối lượng của vật không thay đổi== – ở đâu nó cũng có cùng một lượng chất." }
      ], ideas: [8] },
      { fig: { svg: figPlanets, caption: { en: "Strength of gravity around the Solar System", vi: "Cường độ hấp dẫn ở các nơi trong Hệ Mặt Trời" } } },
      { q: [
        { en: "The strength of gravity on Earth is 10 N/kg. a) Work out the weight of an adult of mass 75 kg. b) Work out the mass of a car of weight 8500 N.",
          vi: "Cường độ hấp dẫn trên Trái Đất là 10 N/kg. a) Tính trọng lượng của người lớn có khối lượng 75 kg. b) Tính khối lượng của ô tô nặng 8500 N." },
        { en: "Use the planet values: where would your weight be greatest? On which planet would you weigh the same as on Earth? What does 25 kg weigh on Mars? How does your mass on Mercury compare with your mass on Earth?",
          vi: "Dùng số liệu các hành tinh: ở đâu trọng lượng của em lớn nhất? Hành tinh nào em nặng bằng trên Trái Đất? 25 kg nặng bao nhiêu trên Sao Hoả? Khối lượng của em trên Sao Thuỷ so với trên Trái Đất thế nào?" },
        { en: "Bathroom scales show your mass in kg. Is it your mass or your weight that makes them work? Discuss with a partner.",
          vi: "Cân sức khoẻ hiện khối lượng của em bằng kg. Khối lượng hay trọng lượng của em làm cân hoạt động? Thảo luận với bạn." },
        { en: "In 1969 a spacecraft took people from the Earth to the Moon and back. Why was a bigger force needed to leave the Earth than to leave the Moon? (Its mass was the same both ways.)",
          vi: "Năm 1969, một tàu vũ trụ đưa người từ Trái Đất lên Mặt Trăng rồi về. Vì sao rời Trái Đất cần lực lớn hơn rời Mặt Trăng? (Khối lượng tàu như nhau ở cả hai chuyến.)" }
      ] },

      { h: { en: "Activity: Mass or weight?", vi: "Hoạt động: Khối lượng hay trọng lượng?" } },
      { key: { en: "Sort sentences that start '…' into a mass column and a weight column.",
               vi: "Xếp các câu bắt đầu bằng “…” vào cột khối lượng hoặc cột trọng lượng." }, ideas: [9] },
      { pts: [
        { en: "In pairs, draw a table with two columns, 'mass' and 'weight'; each sentence must start with one of the two words.",
          vi: "Theo cặp, kẻ bảng hai cột “khối lượng” và “trọng lượng”; mỗi câu phải bắt đầu bằng một trong hai từ đó." },
        { en: "Weight: changes with a planet's gravity; is measured in N; gets smaller further from Earth; is the force needed to lift an object.",
          vi: "Trọng lượng: đổi theo lực hấp dẫn của hành tinh; đo bằng N; nhỏ đi khi ra xa Trái Đất; là lực cần để nhấc vật lên." },
        { en: "Weight also equals the contact force on a level surface that is not moving.",
          vi: "Trọng lượng còn bằng lực tiếp xúc trên một mặt phẳng nằm ngang đứng yên." },
        { en: "Mass: is measured in kg (or g); is not affected by gravity; is the quantity of matter; makes a planet have gravity.",
          vi: "Khối lượng: đo bằng kg (hoặc g); không bị lực hấp dẫn ảnh hưởng; là lượng chất; làm hành tinh có lực hấp dẫn." },
        { en: "Then think: how did you decide, did your strategy work, and would you change it next time?",
          vi: "Sau đó tự hỏi: em đã quyết định thế nào, cách làm có hiệu quả không, lần sau em có đổi cách không?" }
      ], ideas: [9] },

      { h: { en: "Think like a scientist: Linking weight and mass", vi: "Tư duy như nhà khoa học: Liên hệ trọng lượng và khối lượng" } },
      { key: { en: "Hang masses on a force meter, measure their weights and graph weight against mass.",
               vi: "Treo quả nặng vào lực kế, đo trọng lượng của chúng và vẽ đồ thị trọng lượng theo khối lượng." }, ideas: [10] },
      { fig: { svg: figForceMeter, photo: {"src": "img/s7/p3-forcemeter.webp", "w": 800, "h": 1117, "by": "Желуденко Павло", "lic": "CC BY 4.0", "page": "https://commons.wikimedia.org/wiki/File:Демонстраційний_динамометр.jpg", "labels": [{"en": "hang it from here", "vi": "treo lên giá ở đây", "at": [53, 8], "to": [78, 10]}, {"en": "scale in newtons (N)", "vi": "thang chia niutơn (N)", "at": [51, 29], "to": [24, 12]}, {"en": "pointer: 0 N", "vi": "kim chỉ: 0 N", "at": [50.5, 62], "to": [76, 84]}, {"en": "hook: hang masses here", "vi": "móc: treo quả nặng vào", "at": [46, 91], "to": [27, 84]}]}, caption: { en: "Finding the weight of masses with a force meter", vi: "Đo trọng lượng các quả nặng bằng lực kế" } } },
      { pts: [
        { en: "You need: a force meter, a clamp stand, a mass hanger and masses.",
          vi: "Cần: lực kế, giá kẹp, móc treo quả nặng và các quả nặng." },
        { en: "1. Hang the force meter from the clamp stand. Leave room below: the spring will stretch.",
          vi: "1. Treo lực kế vào giá kẹp. Để khoảng trống bên dưới: lò xo sẽ dãn ra." },
        { en: "2–3. Hook on the mass hanger, record its mass in kg, then carefully read its weight in N.",
          vi: "2–3. Móc móc treo vào, ghi khối lượng bằng kg, rồi đọc cẩn thận trọng lượng bằng N." },
        { en: "4–5. Add one mass at a time and record the weight each time. Put units in the column headings, not in the table.",
          vi: "4–5. Thêm từng quả nặng một và ghi trọng lượng mỗi lần. Ghi đơn vị ở tiêu đề cột, không ghi trong bảng." },
        { en: "6. Read as **accurate**ly as you can: being accurate means ==being close to the true value==.",
          vi: "6. Đọc càng **chính xác (accurate)** càng tốt: chính xác nghĩa là ==gần với giá trị thật==." },
        { en: "Safety: do not drop any masses or knock the clamp stand over.",
          vi: "An toàn: đừng làm rơi quả nặng hay làm đổ giá kẹp." }
      ], ideas: [10] },
      { pts: [
        { en: "8. Draw a line graph: mass in kg on the horizontal axis, weight in N on the vertical axis.",
          vi: "8. Vẽ đồ thị đường: khối lượng (kg) trên trục ngang, trọng lượng (N) trên trục đứng." },
        { en: "Your graph should show: ==the bigger the mass, the bigger the weight==; double the mass and the weight doubles.",
          vi: "Đồ thị cho thấy: ==khối lượng càng lớn, trọng lượng càng lớn==; khối lượng gấp đôi thì trọng lượng gấp đôi." },
        { en: "Gravity at the Earth's surface really varies a little, from 9.7639 to 9.8337 N/kg; 10 N/kg is close enough for easy sums.",
          vi: "Thật ra lực hấp dẫn ở mặt đất thay đổi chút ít, từ 9,7639 đến 9,8337 N/kg; dùng 10 N/kg đủ gần đúng và dễ tính." },
        { en: "Self-check: did you work safely, read accurately, keep recording real results, and draw a clear graph?",
          vi: "Tự đánh giá: em có làm an toàn, đọc số chính xác, vẫn ghi kết quả thật, và vẽ đồ thị rõ ràng không?" }
      ], ideas: [11] },
      { q: [
        { en: "Complete: 'As the mass gets bigger, the weight gets …' and 'When the mass doubles, the weight …'.",
          vi: "Hoàn thành: “Khi khối lượng tăng, trọng lượng …” và “Khi khối lượng gấp đôi, trọng lượng …”." },
        { en: "Is the weight of 1.0 kg exactly 10 N, as W = m × 10 says? If not, what did you measure?",
          vi: "Trọng lượng của 1,0 kg có đúng bằng 10 N như W = m × 10 không? Nếu không, em đo được bao nhiêu?" },
        { en: "Gravity at the Earth's surface is between 9.7639 and 9.8337 N/kg. Why can you still use 10 N/kg?",
          vi: "Lực hấp dẫn ở mặt đất nằm trong khoảng 9,7639 đến 9,8337 N/kg. Vì sao em vẫn có thể dùng 10 N/kg?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "⚖️", tag: { en: "Your life", vi: "Đời sống" },
        q: { en: "Do bathroom scales measure mass or weight?", vi: "Cân sức khoẻ đo khối lượng hay trọng lượng?" },
        a: { en: "They show kg, but ==your weight pressing on a spring or sensor== makes them work. Vietnamese books also use P = 10 × m for weight.",
             vi: "Cân hiện số kg, nhưng chính trọng lượng của em đè lên lò xo hoặc cảm biến làm cân hoạt động. SGK Việt Nam cũng dùng P = 10 × m để tính trọng lượng." } },
      { src: 1, icon: "🌙", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "Does the Earth's gravity reach the Moon?", vi: "Lực hấp dẫn của Trái Đất có tới được Mặt Trăng không?" },
        a: { en: "Yes. About 384 000 km away it is ==about 3600 times weaker== than at the surface – still strong enough to keep the Moon in orbit.",
             vi: "Có. Ở cách khoảng 384 000 km, nó yếu đi khoảng 3600 lần so với ở mặt đất – nhưng vẫn đủ giữ Mặt Trăng quay quanh Trái Đất." } },
      { src: 2, icon: "🧑‍🚀", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "Why do astronauts float if gravity is still there?", vi: "Vì sao nhà du hành lơ lửng dù vẫn có lực hấp dẫn?" },
        a: { en: "On the space station, 400 km up, gravity is still about 90% of the surface value. The station and the people are ==falling around the Earth together==, so they look weightless.",
             vi: "Trên trạm vũ trụ cao 400 km, lực hấp dẫn vẫn bằng khoảng 90% ở mặt đất. Trạm và người đang cùng rơi quanh Trái Đất, nên họ trông như không trọng lượng." } },
      { src: 3, icon: "🐘", tag: { en: "Answers", vi: "Đáp án" },
        q: { en: "What are the answers to the book's force sums?", vi: "Đáp án các bài tính lực trong sách là gì?" },
        a: { en: "Rock: 8000 N up. Each elephant foot: 40 000 ÷ 4 = 10 000 N. 75 kg adult: 750 N. 8500 N car: 850 kg. 25 kg on Mars: 92.5 N. Mass on Mercury: the same as on Earth.",
             vi: "Tảng đá: 8000 N hướng lên. Mỗi chân voi: 40 000 ÷ 4 = 10 000 N. Người 75 kg: 750 N. Ô tô 8500 N: 850 kg. 25 kg trên Sao Hoả: 92,5 N. Khối lượng trên Sao Thuỷ: như trên Trái Đất." } },
      { src: 4, icon: "🧲", tag: { en: "Forces", vi: "Lực" },
        q: { en: "Can gravity ever push things apart?", vi: "Lực hấp dẫn có bao giờ đẩy các vật ra xa nhau không?" },
        a: { en: "Never – it is always an ==attraction between two masses==. At the same distance, doubling one mass doubles the pull.",
             vi: "Không bao giờ – nó luôn là lực hút giữa hai vật có khối lượng. Cùng khoảng cách, nhân đôi khối lượng một vật thì lực hút gấp đôi." } },
      { src: 5, icon: "✈️", tag: { en: "Forces", vi: "Lực" },
        q: { en: "Why does a plane fly level at a steady speed?", vi: "Vì sao máy bay bay ngang với tốc độ đều?" },
        a: { en: "Its forces are ==balanced==: lift equals weight, and engine thrust equals air resistance. If one force were bigger, the plane would speed up, slow down or change direction.",
             vi: "Các lực tác dụng lên nó cân bằng: lực nâng bằng trọng lượng, lực đẩy động cơ bằng lực cản không khí. Nếu một lực lớn hơn, máy bay sẽ nhanh lên, chậm lại hoặc đổi hướng." } }
    ]
  };

  // ======================= 3.2 Formation of the Solar System =======================
  var figOrbits = (function () {
    var p = [["Mercury", "Sao Thuỷ", 30, 3], ["Venus", "Sao Kim", 45, 4], ["Earth", "Trái Đất", 62, 4.5], ["Mars", "Sao Hoả", 80, 3.5],
      ["Jupiter", "Sao Mộc", 102, 10], ["Saturn", "Sao Thổ", 122, 8], ["Uranus", "Sao Thiên Vương", 140, 6], ["Neptune", "Sao Hải Vương", 156, 6]];
    var s = circ(170, 75, 14, SUN), ang = [0.3, 2.2, 3.4, 5.6, 2.9, 0.9, 0.1, 4.5];
    p.forEach(function (q, i) {
      var rx = q[2], ry = q[2] * 0.38, a = ang[i], x = 170 + rx * Math.cos(a), y = 75 + ry * Math.sin(a);
      s += "<ellipse cx=\"170\" cy=\"75\" rx=\"" + rx + "\" ry=\"" + ry.toFixed(1) + "\" fill=\"none\" " + INK + " stroke-width=\"0.5\"/>" +
        circ(x.toFixed(1), y.toFixed(1), q[3], i === 2 ? SEA : (i > 3 ? "#e8c58a" : "#bbb")) +
        tx(x.toFixed(1), (y + q[3] + 9).toFixed(1), q[0], q[1], "middle", " font-size=\"8\"");
    });
    s += arrow(300, 92, 318, 70, RED, 1.2) + arrow(40, 58, 22, 80, RED, 1.2);
    return svg("0 0 340 150", s + tx(170, 60, "Sun", "Mặt Trời", "middle", " font-size=\"8\"") +
      tx(170, 145, "all orbits go the same way round the Sun", "mọi quỹ đạo đều đi cùng một chiều quanh Mặt Trời", "middle"));
  })();

  var figPlane = svg("0 0 320 90",
    "<line x1=\"10\" y1=\"45\" x2=\"310\" y2=\"45\" " + INK + " stroke-width=\"0.6\" stroke-dasharray=\"4 3\"/>" +
    circ(40, 45, 16, SUN) + circ(75, 45, 2.5, "#bbb") + circ(92, 45, 3.5, "#bbb") + circ(110, 45, 4, SEA) + circ(128, 45, 3, "#bbb") +
    circ(165, 45, 10, "#e8c58a") + circ(208, 45, 8, "#e8c58a") + "<ellipse cx=\"208\" cy=\"45\" rx=\"15\" ry=\"3\" fill=\"none\" " + INK + " stroke-width=\"0.7\"/>" +
    circ(250, 45, 6, "#9fd3e0") + circ(285, 45, 6, "#7aa6e0") +
    tx(160, 15, "seen from the side, every planet lies in one flat plane", "nhìn ngang, mọi hành tinh nằm trên một mặt phẳng", "middle") +
    lab(300, 45, 290, 72, "the same plane", "cùng một mặt phẳng", "end"));

  var figStages = (function () {
    var s = "";
    // 1 nebula
    for (var i = 0; i < 40; i++) s += "<circle cx=\"" + (45 + 22 * Math.sin(i * 2.4) * Math.sqrt(i / 40)).toFixed(1) + "\" cy=\"" + (52 + 20 * Math.cos(i * 2.4) * Math.sqrt(i / 40)).toFixed(1) + "\" r=\"1.3\" fill=\"#8a7fb8\"/>";
    // 2 particles clump
    s += circ(115, 52, 6, "#a89a7a");
    for (var k = 0; k < 14; k++) { var a = k * 0.45; s += "<circle cx=\"" + (115 + 20 * Math.cos(a)).toFixed(1) + "\" cy=\"" + (52 + 14 * Math.sin(a)).toFixed(1) + "\" r=\"1.3\" fill=\"#8a7fb8\"/>" + arrow((115 + 18 * Math.cos(a)).toFixed(1), (52 + 12.6 * Math.sin(a)).toFixed(1), (115 + 10 * Math.cos(a)).toFixed(1), (52 + 7 * Math.sin(a)).toFixed(1), "#888", 0.5); }
    // 3 hot centre + disc
    s += "<ellipse cx=\"195\" cy=\"52\" rx=\"32\" ry=\"9\" fill=\"#e9e1c8\" " + INK + " stroke-width=\"0.5\"/>" + circ(195, 52, 9, SUN);
    // 4 star + planets
    s += circ(270, 52, 10, SUN) + "<ellipse cx=\"270\" cy=\"52\" rx=\"30\" ry=\"10\" fill=\"none\" " + INK + " stroke-width=\"0.5\"/>" + circ(300, 52, 3, SEA) + circ(250, 60, 2.5, "#bbb");
    s += arrow(76, 52, 92, 52, "currentColor", 1) + arrow(140, 52, 156, 52, "currentColor", 1) + arrow(230, 52, 236, 52, "currentColor", 1);
    return svg("0 0 320 105", s +
      tx(45, 95, "1 nebula", "1 tinh vân", "middle") + tx(115, 95, "2 dust sticks", "2 bụi dính lại", "middle") +
      tx(195, 95, "3 ball grows, hot", "3 quả cầu lớn, nóng", "middle") + tx(272, 95, "4 star + planets", "4 sao + hành tinh", "middle") +
      tx(160, 14, "millions of years", "hàng triệu năm", "middle", " font-style=\"italic\""));
  })();

  var figLoop = svg("0 0 300 110",
    rect(10, 40, 80, 30, "#eaf3fb") + rect(110, 40, 80, 30, "#fff1d6") + rect(210, 40, 80, 30, "#e9f6e1") +
    tx(50, 52, "dust and gas", "bụi và khí", "middle") + tx(50, 63, "stick together", "dính vào nhau", "middle") +
    tx(150, 52, "mass", "khối lượng", "middle") + tx(150, 63, "increases", "tăng lên", "middle") +
    tx(250, 52, "gravity gets", "lực hấp dẫn", "middle") + tx(250, 63, "stronger", "mạnh hơn", "middle") +
    arrow(90, 55, 108, 55) + arrow(190, 55, 208, 55) +
    "<path d=\"M250 72 Q250 100 150 100 Q50 100 50 74\" fill=\"none\" " + INK + " stroke-width=\"1.2\"/>" + arrow(50, 80, 50, 72) +
    tx(150, 96, "pulls in more dust and gas", "hút thêm bụi và khí", "middle") +
    tx(150, 22, "the ball keeps growing", "quả cầu cứ lớn dần", "middle", " font-weight=\"bold\""));

  S["3.2"] = {
    skip: [9],                // Activity 'Solar System story board': a group drawing task with self-assessment
    defs: {
      "formed": { en: "made, or came into being", vi: "được tạo ra, hay ra đời" },
      "observe": { en: "to watch something happening", vi: "theo dõi, nhìn một điều gì đó đang diễn ra" },
      "evidence": { en: "facts from observations or experiments that show whether an idea is right", vi: "những sự thật từ quan sát hay thí nghiệm cho thấy một ý tưởng đúng hay sai" },
      "orbit": { en: "the path an object follows around another, e.g. a planet around the Sun", vi: "đường đi của một vật quanh một vật khác, ví dụ hành tinh quanh Mặt Trời" },
      "spin": { en: "to turn round and round on an axis", vi: "xoay tròn quanh một trục" },
      "axis": { en: "the imaginary line through the middle of an object that it spins around (more than one: axes)", vi: "đường tưởng tượng qua giữa vật mà vật quay quanh nó (số nhiều: axes)" },
      "plane": { en: "a flat surface; objects in the same plane could all sit on one flat sheet", vi: "một mặt phẳng; các vật cùng mặt phẳng có thể cùng đặt trên một tấm phẳng" },
      "nebula": { en: "a huge cloud of dust and gas in space, where stars can form", vi: "đám mây bụi và khí khổng lồ trong vũ trụ, nơi sao có thể hình thành" },
      "model": { en: "a way of showing something that is hard to observe directly, e.g. a computer program", vi: "cách thể hiện một thứ khó quan sát trực tiếp, ví dụ một chương trình máy tính" },
      "support": { en: "to agree with an idea, giving reasons to think it is right", vi: "phù hợp với một ý tưởng, cho lí do để tin nó đúng" },
      "contradict": { en: "to go against an idea; the opposite of support", vi: "đi ngược lại một ý tưởng; trái nghĩa với ủng hộ" }
    },
    blocks: [
      { h: { en: "Where did the Solar System come from?", vi: "Hệ Mặt Trời từ đâu mà có?" } },
      { key: { en: "Nobody saw the Solar System form, so scientists ==use evidence== to work out what happened.",
               vi: "Không ai thấy Hệ Mặt Trời hình thành, nên nhà khoa học ==dùng bằng chứng== để suy ra điều đã xảy ra." }, ideas: [0, 1] },
      { pts: [
        { en: "When the Solar System **formed**, there were no people to **observe** it – to watch it happening.",
          vi: "Khi Hệ Mặt Trời **hình thành (formed)**, chưa có ai để **quan sát (observe)** – tức là nhìn nó diễn ra." },
        { en: "So how can we know? Scientists can tackle a problem like this in two ways.",
          vi: "Vậy làm sao biết được? Nhà khoa học có thể giải bài toán như thế theo hai cách." }
      ], ideas: [0] },
      { pts: [
        { en: "Way 1: find **evidence** – facts from observations or experiments – that supports a theory, then explain it.",
          vi: "Cách 1: tìm **bằng chứng (evidence)** – sự thật từ quan sát hoặc thí nghiệm – ủng hộ một lí thuyết, rồi giải thích nó." },
        { en: "Way 2: think of a ==testable idea, called a hypothesis==, then look for evidence that supports it.",
          vi: "Cách 2: nghĩ ra một ==ý tưởng có thể kiểm tra, gọi là giả thuyết (hypothesis)==, rồi tìm bằng chứng ủng hộ nó." }
      ], ideas: [1] },

      { h: { en: "Facts about the Solar System", vi: "Những sự thật về Hệ Mặt Trời" } },
      { key: { en: "The planets ==all go round the Sun the same way, in one flat plane==.",
               vi: "Các hành tinh ==đều quay quanh Mặt Trời cùng một chiều, trong một mặt phẳng==." }, ideas: [2, 3] },
      { fig: { svg: figOrbits, caption: { en: "The Solar System (not to scale)", vi: "Hệ Mặt Trời (không theo tỉ lệ)" }, wide: true } },
      { pts: [
        { en: "Every planet follows a path, or **orbit**, around the Sun – all in the same direction.",
          vi: "Mỗi hành tinh đi theo một đường, gọi là **quỹ đạo (orbit)**, quanh Mặt Trời – tất cả cùng một chiều." },
        { en: "The Sun and the planets **spin** on their axes (one: **axis**) the same way – except Venus and Uranus.",
          vi: "Mặt Trời và các hành tinh **tự quay (spin)** quanh trục (số ít: **trục (axis)**) cùng một chiều – trừ Sao Kim và Sao Thiên Vương." },
        { en: "Most moons orbit their planet in the same direction that the planets go round the Sun.",
          vi: "Hầu hết các mặt trăng quay quanh hành tinh của chúng cùng chiều với chiều các hành tinh quay quanh Mặt Trời." },
        { en: "That spin direction is ==the same as the direction of the orbits== (again except Venus and Uranus).",
          vi: "Chiều tự quay đó ==trùng với chiều chuyển động trên quỹ đạo== (cũng trừ Sao Kim và Sao Thiên Vương)." }
      ], ideas: [2] },
      { pts: [
        { en: "All the planets orbit in the same **plane**: they could all sit on one flat surface, like things on a desk.",
          vi: "Mọi hành tinh quay trong cùng một **mặt phẳng (plane)**: chúng có thể cùng nằm trên một mặt phẳng, như đồ vật trên bàn." },
        { en: "So ==the Solar System looks flat==. Scientists use facts like these as evidence.",
          vi: "Vì vậy ==Hệ Mặt Trời trông dẹt==. Nhà khoa học dùng những sự thật như thế làm bằng chứng." }
      ], ideas: [3] },
      { fig: { svg: figPlane, caption: { en: "Side view: one flat plane", vi: "Nhìn ngang: một mặt phẳng" } } },

      { h: { en: "Watching the birth of stars", vi: "Quan sát sao ra đời" } },
      { key: { en: "Far away in space, ==new stars are forming in clouds of dust and gas==.",
               vi: "Ở rất xa trong vũ trụ, ==các ngôi sao mới đang hình thành trong những đám mây bụi và khí==." }, ideas: [4] },
      { pts: [
        { en: "A cloud of dust and gas in space is called a **nebula**.",
          vi: "Một đám mây bụi và khí trong vũ trụ được gọi là **tinh vân (nebula)**." },
        { en: "In the Orion Nebula, stars are being born: young stars can be seen inside the cloud.",
          vi: "Trong Tinh vân Lạp Hộ (Orion), các ngôi sao đang ra đời: có thể thấy những sao trẻ bên trong đám mây." },
        { en: "Some young stars have a flat disc of dust around them.",
          vi: "Một số sao trẻ có một đĩa bụi dẹt bao quanh." },
        { en: "Scientists think our own Solar System formed in the same way.",
          vi: "Nhà khoa học cho rằng Hệ Mặt Trời của chúng ta cũng hình thành như vậy." }
      ], ideas: [4] },

      { h: { en: "Using models", vi: "Dùng mô hình" } },
      { key: { en: "We cannot make a star in an experiment, so scientists ==test ideas with computer models==.",
               vi: "Ta không thể tạo ra một ngôi sao trong thí nghiệm, nên nhà khoa học ==kiểm tra ý tưởng bằng mô hình máy tính==." }, ideas: [5] },
      { pts: [
        { en: "A **model** is a way of showing something that is hard to observe directly.",
          vi: "**Mô hình (model)** là cách thể hiện một thứ khó quan sát trực tiếp." },
        { en: "Scientists put many known laws of physics into a computer program.",
          vi: "Nhà khoa học đưa nhiều định luật vật lí đã biết vào một chương trình máy tính." },
        { en: "Starting from a cloud of dust and gas, the computer predicts what will happen.",
          vi: "Bắt đầu từ một đám mây bụi và khí, máy tính dự đoán điều sẽ xảy ra." },
        { en: "Its prediction: ==a star forms, with planets around it==.",
          vi: "Kết quả dự đoán: ==một ngôi sao hình thành, có các hành tinh quanh nó==." }
      ], ideas: [5] },

      { h: { en: "How do stars and planets form out of dust and gas?", vi: "Sao và hành tinh hình thành từ bụi và khí thế nào?" } },
      { key: { en: "Gravity pulls dust and gas together; ==more mass gives stronger gravity, which pulls in still more==.",
               vi: "Lực hấp dẫn kéo bụi và khí lại với nhau; ==khối lượng lớn hơn cho lực hấp dẫn mạnh hơn, hút thêm nhiều nữa==." }, ideas: [6] },
      { pts: [
        { en: "As you saw in 3.1, any object causes gravity – even each tiny bit of dust and gas has its own weak gravity.",
          vi: "Như ở bài 3.1, vật nào cũng gây ra lực hấp dẫn – ngay cả từng hạt bụi, khí nhỏ xíu cũng có lực hấp dẫn yếu của riêng nó." },
        { en: "The particles pull on each other very weakly and stick together, so their total mass grows.",
          vi: "Các hạt hút nhau rất yếu và dính vào nhau, nên tổng khối lượng của chúng tăng." },
        { en: "Bigger mass means stronger gravity, so they attract more dust and gas with a bigger force.",
          vi: "Khối lượng lớn hơn thì lực hấp dẫn mạnh hơn, nên chúng hút thêm bụi và khí với lực lớn hơn." },
        { en: "A small ball forms, and little by little it gets bigger.",
          vi: "Một quả cầu nhỏ hình thành, rồi lớn dần lên từng chút một." }
      ], ideas: [6] },
      { fig: { svg: figLoop, caption: { en: "Why the ball keeps growing", vi: "Vì sao quả cầu cứ lớn dần" } } },
      { pts: [
        { en: "If the ball grows past a certain size, it gets ==hot enough to become a star==. If not, it becomes a planet.",
          vi: "Nếu quả cầu lớn quá một kích thước nhất định, nó ==đủ nóng để trở thành ngôi sao==. Nếu không, nó thành hành tinh." },
        { en: "Scientists think Jupiter nearly grew big enough to be a star.",
          vi: "Nhà khoa học cho rằng Sao Mộc suýt nữa đủ lớn để thành một ngôi sao." },
        { en: "Forming a star or a planet takes millions of years.",
          vi: "Để hình thành một ngôi sao hay hành tinh cần hàng triệu năm." },
        { en: "4.6 billion years ago our Solar System may have looked like a disc of dust and gas around a bright centre.",
          vi: "4,6 tỉ năm trước, Hệ Mặt Trời có thể trông như một đĩa bụi và khí quanh một tâm sáng rực." }
      ], ideas: [7] },
      { fig: { svg: figStages, caption: { en: "From a nebula to a star with planets", vi: "Từ tinh vân đến ngôi sao có các hành tinh" }, wide: true } },
      { pts: [
        { en: "Most facts about the Solar System **support** – agree with – this hypothesis.",
          vi: "Hầu hết sự thật về Hệ Mặt Trời **ủng hộ (support)** – phù hợp với – giả thuyết này." },
        { en: "But Venus spins the opposite way to the other planets, which seems to **contradict** it.",
          vi: "Nhưng Sao Kim tự quay ngược chiều các hành tinh khác, điều này có vẻ **mâu thuẫn (contradict)** với nó." },
        { en: "==Contradict is the opposite of support==: it means to go against something.",
          vi: "==Mâu thuẫn là trái nghĩa của ủng hộ==: nghĩa là đi ngược lại một điều gì đó." }
      ], ideas: [8] },
      { q: [
        { en: "Choose from 'different directions', 'the same direction', 'opposite directions', 'random directions' to finish: 'All the planets orbit the Sun in …'.",
          vi: "Chọn trong “các chiều khác nhau”, “cùng một chiều”, “ngược chiều nhau”, “chiều ngẫu nhiên” để hoàn thành: “Mọi hành tinh quay quanh Mặt Trời theo …”." },
        { en: "All the planets orbit the Sun in the same plane. Explain what 'the same plane' means.",
          vi: "Mọi hành tinh quay quanh Mặt Trời trong cùng một mặt phẳng. Giải thích “cùng một mặt phẳng” nghĩa là gì." },
        { en: "What is a cloud of dust and gas in space called: a planet, a star, a nebula or a moon?",
          vi: "Đám mây bụi và khí trong vũ trụ gọi là gì: hành tinh, ngôi sao, tinh vân hay mặt trăng?" },
        { en: "Name the force that can pull particles of dust and gas together in space.",
          vi: "Nêu tên lực có thể kéo các hạt bụi và khí lại với nhau trong vũ trụ." }
      ] },

      { h: { en: "Think like a scientist: Using models", vi: "Tư duy như nhà khoa học: Dùng mô hình" } },
      { key: { en: "A model can speed up millions of years, but it is not real, so it ==has limitations==.",
               vi: "Mô hình có thể rút ngắn hàng triệu năm, nhưng nó không phải thật, nên ==có những hạn chế==." }, ideas: [10] },
      { pts: [
        { en: "Scientists use computers to model how the Solar System formed.",
          vi: "Nhà khoa học dùng máy tính để mô phỏng Hệ Mặt Trời đã hình thành thế nào." },
        { en: "One reason: a star and planets take millions of years to form from dust and gas – ==a model speeds this up==.",
          vi: "Một lí do: sao và hành tinh cần hàng triệu năm để hình thành từ bụi và khí – ==mô hình làm việc này nhanh hơn==." },
        { en: "Models are not real, so they may not be accurate: this is a limitation of the model.",
          vi: "Mô hình không phải thật, nên có thể không chính xác: đó là một hạn chế của mô hình." },
        { en: "The hypothesis is not proven: most, but not all, of the evidence supports it.",
          vi: "Giả thuyết chưa được chứng minh: hầu hết, nhưng không phải tất cả, bằng chứng ủng hộ nó." }
      ], ideas: [10] },
      { q: [
        { en: "Suggest one other reason for using a model like this.",
          vi: "Hãy nêu thêm một lí do để dùng mô hình như thế này." },
        { en: "Models are not real, so they may not be accurate. Which word describes this: an error, a mistake, a limitation or a strength?",
          vi: "Mô hình không phải thật nên có thể không chính xác. Từ nào mô tả điều này: một lỗi, một sai sót, một hạn chế hay một điểm mạnh?" },
        { en: "Give two facts about the Solar System that seem to contradict the hypothesis, and explain why.",
          vi: "Nêu hai sự thật về Hệ Mặt Trời có vẻ mâu thuẫn với giả thuyết, và giải thích vì sao." },
        { en: "Which two describe the hypothesis: it is proven correct; most but not all evidence supports it; its model has limitations; experiments can fully test it?",
          vi: "Hai câu nào mô tả giả thuyết: đã được chứng minh đúng; hầu hết nhưng không phải mọi bằng chứng ủng hộ nó; mô hình của nó có hạn chế; thí nghiệm có thể kiểm tra trọn vẹn nó?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "☀️", tag: { en: "Record", vi: "Kỉ lục" },
        q: { en: "How much of the Solar System's mass is the Sun?", vi: "Mặt Trời chiếm bao nhiêu khối lượng Hệ Mặt Trời?" },
        a: { en: "About ==99.8%==. All the planets, moons and asteroids together make up only about 0.2%.",
             vi: "Khoảng 99,8%. Tất cả hành tinh, mặt trăng và tiểu hành tinh cộng lại chỉ khoảng 0,2%." } },
      { src: 1, icon: "🪐", tag: { en: "Planets", vi: "Hành tinh" },
        q: { en: "Could Jupiter ever become a star?", vi: "Sao Mộc có thể thành một ngôi sao không?" },
        a: { en: "Not as it is: it would need ==about 80 times more mass== to get hot enough to shine as a real star.",
             vi: "Không, với khối lượng hiện nay: nó cần nặng hơn khoảng 80 lần mới đủ nóng để thành một ngôi sao thật." } },
      { src: 2, icon: "📡", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "Have we seen planets being born?", vi: "Ta đã thấy hành tinh ra đời chưa?" },
        a: { en: "Nearly! The ALMA radio telescope in Chile has pictured dusty discs round young stars with ==dark rings – probably where planets are forming==.",
             vi: "Gần như rồi! Kính thiên văn vô tuyến ALMA ở Chile đã chụp những đĩa bụi quanh sao trẻ có các vành tối – có lẽ là nơi hành tinh đang hình thành." } },
      { src: 3, icon: "🔭", tag: { en: "Sky watch", vi: "Ngắm trời" },
        q: { en: "Can you see a nebula from Vietnam?", vi: "Ở Việt Nam có nhìn thấy tinh vân không?" },
        a: { en: "Yes: on winter evenings, binoculars show the Orion Nebula as a faint smudge ==just below the three stars in a row== of Orion.",
             vi: "Có: vào tối mùa đông, ống nhòm cho thấy Tinh vân Lạp Hộ là một vệt mờ ngay dưới ba ngôi sao thẳng hàng của chòm Lạp Hộ." } },
      { src: 4, icon: "🌌", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "What is a galaxy?", vi: "Thiên hà là gì?" },
        a: { en: "A huge group of ==billions of stars, with gas and dust (nebulae)==, all held together by gravity.",
             vi: "Một tập hợp khổng lồ gồm hàng tỉ ngôi sao cùng khí và bụi (các tinh vân), được lực hấp dẫn giữ lại với nhau." } },
      { src: 5, icon: "🌀", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "Where is our Sun in the universe?", vi: "Mặt Trời của ta ở đâu trong vũ trụ?" },
        a: { en: "It is one star in the Milky Way, a spiral galaxy. The Sun plus the planets, moons, asteroids and comets that orbit it make up the Solar System.",
             vi: "Nó là một ngôi sao trong Ngân Hà, một thiên hà xoắn ốc. Mặt Trời cùng các hành tinh, mặt trăng, tiểu hành tinh và sao chổi quay quanh nó tạo thành Hệ Mặt Trời." } },
      { src: 6, icon: "🪨", tag: { en: "Evidence", vi: "Bằng chứng" },
        q: { en: "Why is there a belt of rocks between Mars and Jupiter?", vi: "Vì sao có một vành đá giữa Sao Hoả và Sao Mộc?" },
        a: { en: "The asteroid belt is countless rocky pieces that ==never joined into a planet==. That fits the nebula idea: not all the dust and rock stuck together.",
             vi: "Vành đai tiểu hành tinh gồm vô số mảnh đá chưa bao giờ kết thành hành tinh. Điều này phù hợp giả thuyết tinh vân: không phải mọi bụi, đá đều dính lại." } },
      { src: 7, icon: "⚖️", tag: { en: "Evidence", vi: "Bằng chứng" },
        q: { en: "How sure are we about how the Solar System formed?", vi: "Ta chắc chắn đến đâu về cách Hệ Mặt Trời hình thành?" },
        a: { en: "For it: same orbit direction, one plane, asteroids still there. Against: nobody saw it, no experiment can test it directly, and Venus spins backwards.",
             vi: "Ủng hộ: cùng chiều quỹ đạo, cùng mặt phẳng, tiểu hành tinh vẫn còn. Chưa chắc: không ai thấy, không thí nghiệm nào kiểm tra trực tiếp được, và Sao Kim tự quay ngược." } },
      { src: 8, icon: "🥶", tag: { en: "History", vi: "Lịch sử" },
        q: { en: "Why is Pluto no longer a planet?", vi: "Vì sao Sao Diêm Vương không còn là hành tinh?" },
        a: { en: "Called the ninth planet from 1930, it became a ==dwarf planet in 2006==: it orbits the Sun and has moons (Charon is the largest), but it is far smaller and its orbit tilts out of the planets' plane.",
             vi: "Được gọi là hành tinh thứ chín từ 1930, năm 2006 nó thành hành tinh lùn: nó quay quanh Mặt Trời và có mặt trăng (lớn nhất là Charon), nhưng nhỏ hơn nhiều và quỹ đạo nghiêng khỏi mặt phẳng của các hành tinh." } },
      { src: 9, icon: "✨", tag: { en: "Stars", vi: "Ngôi sao" },
        q: { en: "Are the stars at night other suns?", vi: "Các ngôi sao ban đêm có phải là những mặt trời khác?" },
        a: { en: "Yes – very far away. Some are many times bigger than our Sun but look like tiny dots because they are ==so much further away==.",
             vi: "Đúng – ở rất xa. Có sao lớn hơn Mặt Trời nhiều lần nhưng trông như chấm nhỏ vì chúng ở xa hơn rất nhiều." } },
      { src: 10, icon: "🍊", tag: { en: "Models", vi: "Mô hình" },
        q: { en: "What can a fruit model of the Solar System not show?", vi: "Mô hình Hệ Mặt Trời bằng hoa quả không thể hiện được gì?" },
        a: { en: "It shows the planets' order and rough sizes (Jupiter largest, Mercury smallest). But ==distances are not to scale==, there is no Sun (109 times wider than Earth), no movement and no rock or gas.",
             vi: "Nó cho thấy thứ tự và kích thước gần đúng (Sao Mộc lớn nhất, Sao Thuỷ nhỏ nhất). Nhưng khoảng cách không theo tỉ lệ, không có Mặt Trời (rộng gấp 109 lần Trái Đất), không chuyển động, không cho biết đá hay khí." } }
    ]
  };

  // ======================= 3.3 Movement in space =======================
  var figOrbitForce = svg("0 0 320 190",
    "<circle cx=\"120\" cy=\"100\" r=\"80\" fill=\"none\" " + INK + " stroke-width=\"0.8\"/>" +
    circ(120, 100, 12, SUN) + circ(176, 43, 6, SEA) +
    arrow(176, 43, 150, 70, RED, 1.8) + arrow(176, 43, 200, 20, BLUE, 1.4) +
    "<line x1=\"200\" y1=\"20\" x2=\"236\" y2=\"-16\" stroke=\"" + BLUE + "\" stroke-width=\"0.8\" stroke-dasharray=\"3 3\"/>" +
    lab(120, 100, 120, 128, "Sun", "Mặt Trời", "below") +
    lab(182, 43, 205, 50, "planet", "hành tinh") +
    lab(158, 62, 200, 85, "pull of the Sun's gravity", "lực hút của Mặt Trời") +
    tx(204, 16, "direction of orbit", "hướng chuyển động", "start") +
    tx(140, 185, "without the pull it would fly off in a straight line (dashes)", "không có lực hút, nó sẽ bay thẳng (nét đứt)", "middle", " font-size=\"8\""));

  var figSpeeds = (function () {
    var d = [["Mercury", "Sao Thuỷ", 48], ["Venus", "Sao Kim", 35], ["Earth", "Trái Đất", 30], ["Mars", "Sao Hoả", 24], ["Jupiter", "Sao Mộc", 13], ["Saturn", "Sao Thổ", 10], ["Uranus", "Sao Thiên Vương", 7], ["Neptune", "Sao Hải Vương", 5]];
    var s = "<line x1=\"30\" y1=\"130\" x2=\"320\" y2=\"130\" " + INK + " stroke-width=\"0.8\"/><line x1=\"30\" y1=\"130\" x2=\"30\" y2=\"10\" " + INK + " stroke-width=\"0.8\"/>";
    d.forEach(function (p, i) {
      var x = 40 + i * 35, h = p[2] * 2.3;
      s += "<rect x=\"" + x + "\" y=\"" + (130 - h) + "\" width=\"22\" height=\"" + h + "\" fill=\"" + (i === 2 ? BLUE : SUN) + "\"/>" +
        tx(x + 11, 126 - h, String(p[2]), String(p[2]), "middle", " font-size=\"8\"") +
        tx(x + 11, 141, p[0], p[1], "middle", " font-size=\"7\"");
    });
    return svg("0 0 330 165", s + tx(10, 70, "km/s", "km/s", "middle", " font-size=\"8\"") +
      tx(175, 160, "planets in order from the Sun → slower and slower", "các hành tinh theo thứ tự xa dần Mặt Trời → chậm dần", "middle", " font-size=\"8\""));
  })();

  var figAirRes = svg("0 0 300 150",
    // on Earth: plane moving with air resistance
    "<path d=\"M40 50 L120 50 L132 44 L132 56 L120 56 L40 56 Z\" fill=\"" + GREY + "\" " + INK + " stroke-width=\"0.7\"/>" +
    arrow(135, 50, 170, 50, BLUE, 2) + arrow(38, 53, 8, 53, RED, 2) +
    tx(172, 47, "movement", "chuyển động") + tx(40, 38, "air resistance", "lực cản không khí", "start") +
    "<circle cx=\"145\" cy=\"30\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"155\" cy=\"62\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"165\" cy=\"34\" r=\"1.2\" fill=\"currentColor\"/><circle cx=\"150\" cy=\"72\" r=\"1.2\" fill=\"currentColor\"/>" +
    tx(150, 18, "On Earth: air particles push back", "Trên Trái Đất: hạt không khí cản lại", "middle", " font-weight=\"bold\"") +
    // in space: probe with only gravity
    "<line x1=\"10\" y1=\"92\" x2=\"290\" y2=\"92\" " + INK + " stroke-width=\"0.4\" stroke-dasharray=\"3 3\"/>" +
    rect(100, 112, 24, 14, GREY) + "<rect x=\"70\" y=\"116\" width=\"28\" height=\"6\" fill=\"#5b7fb5\"/><rect x=\"126\" y=\"116\" width=\"28\" height=\"6\" fill=\"#5b7fb5\"/>" +
    arrow(158, 119, 200, 119, BLUE, 2) + tx(202, 122, "keeps its speed", "giữ nguyên tốc độ") +
    tx(150, 106, "In space (a vacuum): no air resistance", "Trong vũ trụ (chân không): không có lực cản không khí", "middle", " font-weight=\"bold\"") +
    tx(150, 143, "only gravity acts on the planets", "chỉ có lực hấp dẫn tác dụng lên các hành tinh", "middle"));

  S["3.3"] = {
    skip: [],
    defs: {
      "circular": { en: "in the shape of a circle", vi: "có hình tròn" },
      "speed": { en: "how far something moves in a certain time, e.g. in km/h or km/s", vi: "quãng đường vật đi được trong một khoảng thời gian, ví dụ km/h hay km/s" },
      "air resistance": { en: "a force from air particles that slows a moving object; it acts against the movement", vi: "lực do các hạt không khí gây ra làm vật chuyển động chậm lại; nó ngược chiều chuyển động" },
      "vacuum": { en: "a space with no particles in it, not even air", vi: "khoảng không không có hạt nào, kể cả không khí" }
    },
    blocks: [
      { h: { en: "The Sun", vi: "Mặt Trời" } },
      { key: { en: "The Sun has ==the largest mass in the Solar System==, so it has the strongest gravity.",
               vi: "Mặt Trời có ==khối lượng lớn nhất Hệ Mặt Trời==, nên có lực hấp dẫn mạnh nhất." }, ideas: [0] },
      { pts: [
        { en: "Remember from 3.1: more mass means more gravity.",
          vi: "Nhớ lại bài 3.1: khối lượng càng lớn thì lực hấp dẫn càng lớn." },
        { en: "The Sun's mass is many times the Earth's – more than all the other planets put together!",
          vi: "Khối lượng Mặt Trời gấp nhiều lần Trái Đất – lớn hơn tất cả các hành tinh khác cộng lại!" },
        { en: "Safety: photos of the Sun are taken from spacecraft with special cameras. ==Never look straight at the Sun== or try to photograph it.",
          vi: "An toàn: ảnh Mặt Trời được chụp từ tàu vũ trụ bằng máy ảnh đặc biệt. ==Không bao giờ nhìn thẳng vào Mặt Trời== hay tự chụp nó." }
      ], ideas: [0] },

      { h: { en: "The Sun's gravity", vi: "Lực hấp dẫn của Mặt Trời" } },
      { key: { en: "The Sun's gravity ==holds every planet in its orbit==, even far-away Neptune.",
               vi: "Lực hấp dẫn của Mặt Trời ==giữ mọi hành tinh trên quỹ đạo==, kể cả Sao Hải Vương ở rất xa." }, ideas: [1] },
      { pts: [
        { en: "The Sun's gravity is 27 times stronger than the Earth's.",
          vi: "Lực hấp dẫn của Mặt Trời mạnh gấp 27 lần của Trái Đất." },
        { en: "It gets weaker the further you are from the Sun.",
          vi: "Nó yếu dần khi càng ra xa Mặt Trời." },
        { en: "Neptune is 30 times further from the Sun than Earth, and about 17 times Earth's mass – yet the Sun still holds it in orbit.",
          vi: "Sao Hải Vương xa Mặt Trời gấp 30 lần Trái Đất và nặng khoảng 17 lần Trái Đất – vậy mà Mặt Trời vẫn giữ được nó trên quỹ đạo." }
      ], ideas: [1] },

      { h: { en: "Orbits of planets", vi: "Quỹ đạo của các hành tinh" } },
      { key: { en: "A pull ==always towards the Sun== keeps turning each planet, so it goes round in an orbit.",
               vi: "Một lực kéo ==luôn hướng về Mặt Trời== làm mỗi hành tinh đổi hướng liên tục, nên nó đi vòng trên quỹ đạo." }, ideas: [2] },
      { pts: [
        { en: "The planets' orbits, Earth's too, are almost **circular** – shaped like a circle.",
          vi: "Quỹ đạo các hành tinh, kể cả Trái Đất, gần như **tròn (circular)** – có hình tròn." },
        { en: "To keep anything moving in a circle, a force must keep making it turn.",
          vi: "Muốn một vật cứ chuyển động theo đường tròn, phải có một lực liên tục làm nó đổi hướng." },
        { en: "For a planet, that force is the Sun's gravity, which always pulls towards the Sun.",
          vi: "Với hành tinh, lực đó là lực hấp dẫn của Mặt Trời, luôn kéo về phía Mặt Trời." },
        { en: "Without this pull, the planet would ==fly off in a straight line into space==!",
          vi: "Nếu không có lực kéo này, hành tinh sẽ ==bay thẳng ra ngoài vũ trụ==!" }
      ], ideas: [2] },
      { fig: { svg: figOrbitForce, caption: { en: "The Sun's gravity keeps a planet in orbit (not to scale)", vi: "Lực hấp dẫn của Mặt Trời giữ hành tinh trên quỹ đạo (không theo tỉ lệ)" } } },
      { pts: [
        { en: "Mercury, the closest planet, gets the strongest pull from the Sun.",
          vi: "Sao Thuỷ, hành tinh gần nhất, bị Mặt Trời kéo mạnh nhất." },
        { en: "So it orbits with the highest **speed**: on average 170 000 km/h!",
          vi: "Vì vậy nó chuyển động với **tốc độ (speed)** lớn nhất: trung bình 170 000 km/h!" },
        { en: "The Earth goes round the Sun at about 100 000 km/h. ==Closer to the Sun means faster==.",
          vi: "Trái Đất quay quanh Mặt Trời với khoảng 100 000 km/h. ==Càng gần Mặt Trời càng nhanh==." }
      ], ideas: [3] },

      { h: { en: "Speed in space", vi: "Tốc độ trong vũ trụ" } },
      { key: { en: "On Earth air resistance slows things down; ==space is a vacuum, so nothing slows the planets==.",
               vi: "Trên Trái Đất lực cản không khí làm vật chậm lại; ==vũ trụ là chân không nên không gì làm các hành tinh chậm lại==." }, ideas: [5, 6, 7] },
      { pts: [
        { en: "On Earth, every moving object has forces that slow it down. **Air resistance** is one of them.",
          vi: "Trên Trái Đất, mọi vật chuyển động đều chịu lực làm nó chậm lại. **Lực cản không khí (air resistance)** là một lực như vậy." },
        { en: "It happens because a moving object has to push against air particles. It ==acts opposite to the movement==.",
          vi: "Nó xuất hiện vì vật chuyển động phải đẩy các hạt không khí. Nó ==ngược chiều chuyển động==." },
        { en: "The faster an object moves, the bigger the air resistance on it.",
          vi: "Vật chuyển động càng nhanh, lực cản không khí lên nó càng lớn." },
        { en: "A plane that has landed changes the shape of its wings to make extra air resistance and slow down faster.",
          vi: "Máy bay vừa hạ cánh đổi hình dạng cánh để tạo thêm lực cản không khí và giảm tốc nhanh hơn." }
      ], ideas: [5] },
      { pts: [
        { en: "There is no air in space – only very, very few particles.",
          vi: "Trong vũ trụ không có không khí – chỉ có rất, rất ít hạt." },
        { en: "A space with no particles is a **vacuum**.",
          vi: "Khoảng không không có hạt nào là **chân không (vacuum)**." },
        { en: "The Juno probe would meet lots of air resistance on Earth. In space it passed Jupiter (July 2016) as the fastest object people had ever made.",
          vi: "Tàu Juno sẽ chịu nhiều lực cản không khí nếu ở Trái Đất. Trong vũ trụ, nó bay qua Sao Mộc (7/2016) và thành vật nhanh nhất con người từng chế tạo." },
        { en: "That speed would be impossible on Earth because of air resistance.",
          vi: "Tốc độ đó không thể đạt được trên Trái Đất vì lực cản không khí." }
      ], ideas: [6] },
      { pts: [
        { en: "The Earth and the other planets also move through a vacuum, with no air resistance to slow them.",
          vi: "Trái Đất và các hành tinh khác cũng chuyển động trong chân không, không có lực cản không khí làm chậm." },
        { en: "==The only force acting on the planets is gravity==.",
          vi: "==Lực duy nhất tác dụng lên các hành tinh là lực hấp dẫn==." }
      ], ideas: [7] },
      { fig: { svg: figAirRes, caption: { en: "Air resistance on Earth; none in space", vi: "Lực cản không khí trên Trái Đất; trong vũ trụ thì không có" }, wide: true } },
      { q: [
        { en: "In which direction does the Sun's gravity pull on a planet?",
          vi: "Lực hấp dẫn của Mặt Trời kéo hành tinh theo hướng nào?" },
        { en: "Comets and asteroids orbit the Sun too. Suggest what keeps them in orbit.",
          vi: "Sao chổi và tiểu hành tinh cũng quay quanh Mặt Trời. Điều gì giữ chúng trên quỹ đạo?" },
        { en: "The Sun has the strongest gravity in the Solar System. Which object might have the second strongest? Discuss in pairs.",
          vi: "Mặt Trời có lực hấp dẫn mạnh nhất Hệ Mặt Trời. Vật nào có thể mạnh thứ hai? Thảo luận theo cặp." },
        { en: "What word describes a space with no particles in it?",
          vi: "Từ nào mô tả một khoảng không không có hạt nào?" },
        { en: "Voyager 1, launched in 1977, is now outside the Solar System and moving very fast. Why could it not move that fast on Earth?",
          vi: "Voyager 1 phóng năm 1977, nay đã ra khỏi Hệ Mặt Trời và đang bay rất nhanh. Vì sao nó không thể bay nhanh như thế trên Trái Đất?" },
        { en: "Which forces act on the Earth as it orbits the Sun: gravity only; air resistance only; gravity and air resistance; or gravity, air resistance and friction?",
          vi: "Lực nào tác dụng lên Trái Đất khi nó quay quanh Mặt Trời: chỉ lực hấp dẫn; chỉ lực cản không khí; lực hấp dẫn và lực cản không khí; hay lực hấp dẫn, lực cản không khí và ma sát?" },
        { en: "Orbits are not perfect circles, so a planet's distance from the Sun changes a little. Suggest how its speed changes with that distance.",
          vi: "Quỹ đạo không tròn hoàn hảo nên khoảng cách từ hành tinh tới Mặt Trời thay đổi chút ít. Hãy dự đoán tốc độ thay đổi thế nào theo khoảng cách đó." }
      ] },

      { h: { en: "Activity: Planet speeds", vi: "Hoạt động: Tốc độ các hành tinh" } },
      { key: { en: "Graph the orbit speeds: ==the further from the Sun, the slower the planet==.",
               vi: "Vẽ đồ thị tốc độ trên quỹ đạo: ==càng xa Mặt Trời, hành tinh càng chậm==." }, ideas: [4] },
      { pts: [
        { en: "Average orbit speeds in km/s (they are so fast!): Mercury 48, Venus 35, Earth 30, Mars 24.",
          vi: "Tốc độ trung bình trên quỹ đạo, tính bằng km/s (vì rất nhanh!): Sao Thuỷ 48, Sao Kim 35, Trái Đất 30, Sao Hoả 24." },
        { en: "Jupiter 13, Saturn 10, Uranus 7, Neptune 5.",
          vi: "Sao Mộc 13, Sao Thổ 10, Sao Thiên Vương 7, Sao Hải Vương 5." },
        { en: "Draw a bar graph: planets in order from Mercury along the bottom, bars evenly spaced and not touching.",
          vi: "Vẽ biểu đồ cột: các hành tinh theo thứ tự từ Sao Thuỷ trên trục ngang, các cột cách đều và không chạm nhau." },
        { en: "Draw every line with a pencil and ruler, and check each bar is the right height.",
          vi: "Kẻ mọi đường bằng bút chì và thước, kiểm tra mỗi cột đúng chiều cao." }
      ], ideas: [4] },
      { fig: { svg: figSpeeds, caption: { en: "Average orbit speed of each planet", vi: "Tốc độ trung bình trên quỹ đạo của từng hành tinh" }, wide: true } },
      { q: [
        { en: "Complete: 'As the distance from the Sun increases, the orbit speed of the planets …'.",
          vi: "Hoàn thành: “Khi khoảng cách tới Mặt Trời tăng, tốc độ trên quỹ đạo của các hành tinh …”." },
        { en: "What are the advantages of showing this in a graph rather than a table?",
          vi: "Thể hiện số liệu này bằng đồ thị thay vì bảng có lợi gì?" },
        { en: "Explain the reason for the trend in your graph.",
          vi: "Giải thích lí do của xu hướng trên đồ thị." },
        { en: "Why is a bar graph used for this, not a line graph?",
          vi: "Vì sao dùng biểu đồ cột cho số liệu này mà không dùng đồ thị đường?" }
      ] },

      { h: { en: "Think like a scientist: Discovering planets", vi: "Tư duy như nhà khoa học: Khám phá hành tinh" } },
      { key: { en: "Uranus did not move as predicted – and that clue ==led scientists to Neptune==.",
               vi: "Sao Thiên Vương không chuyển động như dự đoán – và manh mối đó ==dẫn nhà khoa học tới Sao Hải Vương==." }, ideas: [8, 9] },
      { pts: [
        { en: "Uranus was discovered in 1781 and was thought to be the planet furthest from the Sun.",
          vi: "Sao Thiên Vương được phát hiện năm 1781 và từng được coi là hành tinh xa Mặt Trời nhất." },
        { en: "In 1821 the French scientist Alexis Bouvard calculated where Uranus would be at different times.",
          vi: "Năm 1821, nhà khoa học Pháp Alexis Bouvard tính toán vị trí của Sao Thiên Vương ở các thời điểm khác nhau." },
        { en: "But the real orbit was different: at regular times Uranus moved further from the Sun. These observations were recorded.",
          vi: "Nhưng quỹ đạo thật lại khác: đều đặn theo chu kì, Sao Thiên Vương lùi xa Mặt Trời hơn. Các quan sát này được ghi lại." }
      ], ideas: [8] },
      { pts: [
        { en: "Scientists thought ==another source of gravity was pulling Uranus outwards==.",
          vi: "Nhà khoa học cho rằng ==một nguồn hấp dẫn khác đang kéo Sao Thiên Vương ra xa==." },
        { en: "They used Uranus's orbit to predict where this unknown planet would be.",
          vi: "Họ dùng quỹ đạo của Sao Thiên Vương để dự đoán vị trí của hành tinh chưa biết đó." },
        { en: "In 1846 they found it, very close to the predicted place, and named it Neptune.",
          vi: "Năm 1846 họ tìm thấy nó, rất gần vị trí đã dự đoán, và đặt tên là Sao Hải Vương." }
      ], ideas: [9] },
      { q: [
        { en: "Which one word best describes Bouvard's calculations: observations, predictions, conclusions or measurements?",
          vi: "Từ nào mô tả đúng nhất các phép tính của Bouvard: quan sát, dự đoán, kết luận hay phép đo?" },
        { en: "Uranus was seen moving further from the Sun at regular times. Which word best describes these results: observations, predictions, conclusions or secondary information?",
          vi: "Người ta thấy Sao Thiên Vương lùi xa Mặt Trời đều đặn. Từ nào mô tả đúng nhất các kết quả này: quan sát, dự đoán, kết luận hay thông tin thứ cấp?" },
        { en: "'Another source of gravity was pulling Uranus further from the Sun.' Is this an observation, a conclusion, a measurement or secondary information?",
          vi: "“Một nguồn hấp dẫn khác kéo Sao Thiên Vương ra xa Mặt Trời.” Đây là quan sát, kết luận, phép đo hay thông tin thứ cấp?" },
        { en: "Complete with words such as contradicted, supported, observations, results: 'Uranus moving further from the Sun … the original prediction.' 'Scientists found Neptune using careful …'.",
          vi: "Hoàn thành bằng các từ như mâu thuẫn, ủng hộ, quan sát, kết quả: “Việc Sao Thiên Vương lùi xa Mặt Trời … dự đoán ban đầu.” “Nhà khoa học tìm ra Sao Hải Vương nhờ những … cẩn thận.”" }
      ] }
    ],
    extend: [
      { src: 0, icon: "☄️", tag: { en: "Space", vi: "Vũ trụ" },
        q: { en: "Do comets keep the same speed all the way round?", vi: "Sao chổi có giữ nguyên tốc độ suốt vòng quay không?" },
        a: { en: "No. Their orbits are very stretched: ==very fast near the Sun, very slow far away== – closer means faster.",
             vi: "Không. Quỹ đạo của chúng rất dẹt: rất nhanh khi gần Mặt Trời, rất chậm khi ở xa – càng gần càng nhanh." } },
      { src: 1, icon: "🗓️", tag: { en: "Planets", vi: "Hành tinh" },
        q: { en: "How long is a year on Neptune?", vi: "Một năm trên Sao Hải Vương dài bao lâu?" },
        a: { en: "About ==165 Earth years==: Neptune moves slowly and has a very long way to go round the Sun.",
             vi: "Khoảng 165 năm Trái Đất: Sao Hải Vương đi chậm và phải đi một quãng rất dài quanh Mặt Trời." } },
      { src: 2, icon: "🚀", tag: { en: "Record", vi: "Kỉ lục" },
        q: { en: "Is Juno still the fastest thing people have made?", vi: "Juno có còn là vật nhanh nhất con người làm ra?" },
        a: { en: "No. In 2024 the Parker Solar Probe, flying close to the Sun, reached ==almost 690 000 km/h==.",
             vi: "Không. Năm 2024, tàu Parker Solar Probe bay sát Mặt Trời đã đạt gần 690 000 km/h." } },
      { src: 3, icon: "🧮", tag: { en: "Maths", vi: "Toán" },
        q: { en: "Do 48 km/s and 170 000 km/h really match?", vi: "48 km/s và 170 000 km/h có thật sự khớp nhau?" },
        a: { en: "Yes: an hour has 3600 s, so ==48 × 3600 ≈ 173 000 km/h== – about the book's figure for Mercury.",
             vi: "Có: một giờ có 3600 s, nên 48 × 3600 ≈ 173 000 km/h – gần đúng con số của Sao Thuỷ trong sách." } },
      { src: 4, icon: "⚽", tag: { en: "Maths", vi: "Toán" },
        q: { en: "How do you work out average speed?", vi: "Tính tốc độ trung bình thế nào?" },
        a: { en: "==Average speed = distance ÷ time==, often in m/s. A ball rolling 6 m in 4 s goes 6 ÷ 4 = 1.5 m/s.",
             vi: "Tốc độ trung bình = quãng đường ÷ thời gian, thường tính bằng m/s. Bóng lăn 6 m trong 4 s có tốc độ 6 ÷ 4 = 1,5 m/s." } },
      { src: 5, icon: "⏱️", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
        q: { en: "How do you measure speed in the lab?", vi: "Đo tốc độ trong phòng thí nghiệm thế nào?" },
        a: { en: "Distance with a metre rule or tape measure, time with a stopwatch. Start from the same line each time, ==repeat and take the mean==.",
             vi: "Đo quãng đường bằng thước mét hoặc thước dây, thời gian bằng đồng hồ bấm giây. Mỗi lần xuất phát từ cùng một vạch, lặp lại và lấy trung bình." } },
      { src: 6, icon: "❓", tag: { en: "Lab tip", vi: "Mẹo thí nghiệm" },
        q: { en: "What if one result does not fit the pattern?", vi: "Nếu một kết quả không theo quy luật thì sao?" },
        a: { en: "It is an ==anomalous result==: the data do not fully support the conclusion yet, so repeat that measurement first.",
             vi: "Đó là kết quả bất thường: dữ liệu chưa ủng hộ hoàn toàn kết luận, nên hãy đo lại kết quả đó trước." } },
      { src: 7, icon: "🪶", tag: { en: "History", vi: "Lịch sử" },
        q: { en: "Do a hammer and a feather fall together?", vi: "Búa và lông chim có rơi cùng lúc không?" },
        a: { en: "In air the feather is slower: air resistance is almost its whole weight. In a vacuum only gravity acts – in 1971 David Scott dropped both on the Moon and ==they landed together==.",
             vi: "Trong không khí lông chim chậm hơn: lực cản gần bằng trọng lượng của nó. Trong chân không chỉ có lực hấp dẫn – năm 1971 David Scott thả cả hai trên Mặt Trăng và chúng chạm đất cùng lúc." } },
      { src: 8, icon: "🛰️", tag: { en: "Technology", vi: "Công nghệ" },
        q: { en: "What keeps man-made satellites up there?", vi: "Điều gì giữ vệ tinh nhân tạo trên cao?" },
        a: { en: "==Earth's gravity==, just as it holds the Moon. Satellites carry phone, TV and internet signals, forecast weather, run GPS and watch the Earth. We see them because they reflect sunlight.",
             vi: "Lực hấp dẫn của Trái Đất, như nó giữ Mặt Trăng. Vệ tinh truyền tín hiệu điện thoại, truyền hình, internet, dự báo thời tiết, định vị GPS và quan sát Trái Đất. Ta thấy chúng vì chúng phản xạ ánh nắng." } }
    ]
  };

  // ======================= 3.4 Tides =======================
  var figTideRange = svg("0 0 300 130",
    "<path d=\"M10 115 L180 115 L290 40 L290 125 L10 125 Z\" fill=\"#e6d3a8\" " + INK + " stroke-width=\"0.7\"/>" +
    "<path d=\"M10 45 L262 45\" stroke=\"" + BLUE + "\" stroke-width=\"1.5\"/><path d=\"M10 80 L212 80\" stroke=\"" + BLUE + "\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>" +
    "<rect x=\"10\" y=\"45\" width=\"170\" height=\"70\" fill=\"" + SEA + "\" opacity=\"0.25\"/>" +
    arrow(60, 60, 60, 113, "currentColor", 0.9) + arrow(60, 100, 60, 47, "currentColor", 0.9) +
    tx(64, 100, "depth at high tide", "độ sâu lúc triều cao") +
    arrow(225, 47, 225, 78, RED, 1) + arrow(225, 78, 225, 47, RED, 1) +
    tx(220, 66, "tidal range", "biên độ thuỷ triều", "end", " font-weight=\"bold\"") +
    tx(14, 40, "high tide", "triều cao") + tx(130, 76, "low tide", "triều thấp") +
    tx(110, 125, "ocean bottom", "đáy biển", "middle", " font-size=\"8\""));

  var figTideGraph = (function () {
    var d = "M30 70";
    for (var x = 0; x <= 260; x += 4) d += " L" + (30 + x) + " " + (70 - 40 * Math.cos(x / 260 * 4 * Math.PI)).toFixed(1);
    return svg("0 0 310 140",
      "<line x1=\"30\" y1=\"118\" x2=\"300\" y2=\"118\" " + INK + " stroke-width=\"0.8\"/><line x1=\"30\" y1=\"118\" x2=\"30\" y2=\"20\" " + INK + " stroke-width=\"0.8\"/>" +
      "<path d=\"" + d.replace("M30 70 L30", "M30") + "\" fill=\"none\" stroke=\"" + BLUE + "\" stroke-width=\"1.6\"/>" +
      tx(30, 132, "0", "0", "middle") + tx(95, 132, "6", "6", "middle") + tx(160, 132, "12", "12", "middle") + tx(225, 132, "18", "18", "middle") + tx(290, 132, "24 h", "24 giờ", "middle") +
      tx(30, 26, "high", "cao", "start", " font-size=\"8\"") + tx(97, 116, "low", "thấp", "middle", " font-size=\"8\"") + tx(160, 26, "high", "cao", "middle", " font-size=\"8\"") +
      tx(12, 70, "depth", "độ sâu", "middle", " transform=\"rotate(-90 12 70)\"") +
      tx(165, 12, "high tides 12 h apart; high → low takes 6 h", "triều cao cách nhau 12 giờ; cao → thấp mất 6 giờ", "middle", " font-size=\"9\""));
  })();

  var figBulge = svg("0 0 300 170",
    "<ellipse cx=\"110\" cy=\"85\" rx=\"72\" ry=\"56\" fill=\"" + SEA + "\" opacity=\"0.45\" " + INK + " stroke-width=\"0.6\"/>" +
    earth(110, 85, 50) +
    "<path d=\"M80 45 A40 40 0 0 0 72 115\" fill=\"none\" " + INK + " stroke-width=\"1\"/>" + arrow(76, 108, 70, 116, "currentColor", 1) +
    circ(262, 85, 14, "#bbb") + arrow(186, 85, 225, 85, RED, 1.8) +
    lab(182, 85, 200, 60, "high tide", "triều cao", "above") +
    lab(38, 85, 26, 60, "high tide", "triều cao", "above") +
    lab(110, 29, 140, 14, "low tide", "triều thấp") +
    lab(110, 141, 140, 158, "low tide", "triều thấp") +
    tx(262, 112, "Moon", "Mặt Trăng", "middle") +
    tx(205, 100, "pull of the Moon", "lực hút của Mặt Trăng", "middle", " font-size=\"8\"") +
    tx(58, 80, "Earth spins", "Trái Đất tự quay", "start", " font-size=\"8\""));

  var figInLine = svg("0 0 320 120",
    "<ellipse cx=\"90\" cy=\"60\" rx=\"52\" ry=\"36\" fill=\"" + SEA + "\" opacity=\"0.5\" " + INK + " stroke-width=\"0.6\"/>" + earth(90, 60, 30) +
    circ(170, 60, 9, "#bbb") + circ(275, 60, 38, SUN) + circ(18, 60, 9, "#bbb", " stroke-dasharray=\"2 2\"") +
    arrow(142, 60, 160, 60, RED, 1.6) +
    tx(275, 63, "Sun", "Mặt Trời", "middle") + tx(170, 82, "Moon", "Mặt Trăng", "middle") + tx(18, 82, "or here", "hoặc ở đây", "middle", " font-size=\"8\"") +
    tx(160, 112, "Sun, Moon and Earth in line: bigger bulges, greater tidal range", "Mặt Trời, Mặt Trăng, Trái Đất thẳng hàng: nước dâng cao hơn, biên độ lớn hơn", "middle", " font-size=\"8\"") +
    tx(200, 20, "pull from the Moon and the Sun together", "lực kéo của cả Mặt Trăng và Mặt Trời", "middle", " font-size=\"8\""));

  S["3.4"] = {
    skip: [],
    defs: {
      "depth": { en: "the distance from the surface of the water down to the bottom", vi: "khoảng cách từ mặt nước xuống tới đáy" },
      "tide": { en: "the rise and fall of the ocean's depth during the day", vi: "sự dâng lên và rút xuống của độ sâu đại dương trong ngày" },
      "tidal range": { en: "the difference in water depth between high tide and low tide", vi: "hiệu độ sâu của nước giữa lúc triều cao và triều thấp" },
      "earth tide": { en: "the small rise and fall of the land itself caused by tidal forces, about 30 cm", vi: "sự dâng lên, hạ xuống nhẹ của chính mặt đất do lực thuỷ triều, khoảng 30 cm" },
      "tidal force": { en: "the pull of the Moon's (and Sun's) gravity that causes tides", vi: "lực kéo của lực hấp dẫn Mặt Trăng (và Mặt Trời) gây ra thuỷ triều" },
      "harbour": { en: "a place where boats and ships load and unload passengers and cargo", vi: "nơi tàu thuyền đón trả khách và bốc dỡ hàng hoá" },
      "coastal": { en: "on the land close to the sea or ocean", vi: "thuộc vùng đất sát biển hoặc đại dương" },
      "volcano": { en: "an opening in the ground where melted rock, gas and ash can burst out", vi: "chỗ mở trên mặt đất nơi đá nóng chảy, khí và tro có thể phun ra" },
      "earthquake": { en: "a sudden shaking of the ground", vi: "sự rung lắc đột ngột của mặt đất" },
      "force of attraction": { en: "a force that pulls two things towards each other", vi: "lực kéo hai vật lại gần nhau" }
    },
    blocks: [
      { h: { en: "What are tides?", vi: "Thuỷ triều là gì?" } },
      { key: { en: "A ==tide is the rise and fall of the ocean's depth== during the day.",
               vi: "==Thuỷ triều là sự dâng lên, rút xuống của độ sâu đại dương== trong ngày." }, ideas: [0] },
      { pts: [
        { en: "In some places, the **depth** of the ocean changes by several metres in a day.",
          vi: "Ở một số nơi, **độ sâu (depth)** của đại dương thay đổi vài mét trong một ngày." },
        { en: "Depth is the distance from the water's surface down to the ocean floor.",
          vi: "Độ sâu là khoảng cách từ mặt nước xuống đáy đại dương." },
        { en: "This change in depth is called a **tide**.",
          vi: "Sự thay đổi độ sâu này gọi là **thuỷ triều (tide)**." },
        { en: "Photos of one harbour six hours apart: at high tide the boat floats; at low tide it sits on the mud.",
          vi: "Hai ảnh cùng một bến chụp cách nhau sáu giờ: lúc triều cao con thuyền nổi; lúc triều thấp nó nằm trên bùn." }
      ], ideas: [0] },
      { pts: [
        { en: "The **tidal range** is the difference in depth between high tide and low tide.",
          vi: "**Biên độ thuỷ triều (tidal range)** là hiệu độ sâu giữa triều cao và triều thấp." },
        { en: "The world's largest tidal range is ==16.3 m, in the Bay of Fundy, Canada==.",
          vi: "Biên độ thuỷ triều lớn nhất thế giới là ==16,3 m, ở vịnh Fundy, Canada==." },
        { en: "Some of the smallest are in the Caribbean and Mediterranean seas.",
          vi: "Một số nơi có biên độ nhỏ nhất là biển Caribe và Địa Trung Hải." },
        { en: "Even the land rises and falls a little during the day: this is the **earth tide**, with a range of about 30 cm.",
          vi: "Ngay cả mặt đất cũng dâng lên, hạ xuống chút ít trong ngày: đó là **thuỷ triều đất (earth tide)**, biên độ khoảng 30 cm." }
      ], ideas: [1] },
      { fig: { svg: figTideRange, caption: { en: "High tide, low tide and the tidal range", vi: "Triều cao, triều thấp và biên độ thuỷ triều" } } },
      { pts: [
        { en: "High tides come ==about 12 hours apart==; low tides are also about 12 hours apart.",
          vi: "Triều cao lặp lại ==cách nhau khoảng 12 giờ==; triều thấp cũng cách nhau khoảng 12 giờ." },
        { en: "From a high tide to the next low tide takes six hours.",
          vi: "Từ triều cao đến lần triều thấp tiếp theo mất sáu giờ." }
      ], ideas: [2] },
      { fig: { svg: figTideGraph, caption: { en: "Water depth through one day", vi: "Độ sâu của nước trong một ngày" } } },

      { h: { en: "What causes tides?", vi: "Nguyên nhân gây ra thuỷ triều" } },
      { key: { en: "==The Moon's gravity pulls the ocean water==, making it bulge on the near side and the far side of the Earth.",
               vi: "==Lực hấp dẫn của Mặt Trăng kéo nước đại dương==, làm nước dâng ở phía gần và phía xa của Trái Đất." }, ideas: [3, 4] },
      { pts: [
        { en: "The Moon orbits the Earth, held by the Earth's gravity – but the Moon has gravity too, and it pulls on the Earth.",
          vi: "Mặt Trăng quay quanh Trái Đất nhờ lực hấp dẫn của Trái Đất – nhưng Mặt Trăng cũng có lực hấp dẫn, và nó kéo Trái Đất." },
        { en: "Ocean water moves easily, so the Moon's gravity pulls the water more easily than the land.",
          vi: "Nước đại dương dễ di chuyển, nên lực hấp dẫn của Mặt Trăng kéo nước dễ hơn kéo đất liền." },
        { en: "This pull from the Moon's gravity is called a **tidal force**.",
          vi: "Lực kéo này từ lực hấp dẫn của Mặt Trăng gọi là **lực thuỷ triều (tidal force)**." }
      ], ideas: [3] },
      { fig: { svg: figBulge, caption: { en: "Seen from above the North Pole; the blue band is the ocean depth (not to scale)", vi: "Nhìn từ trên cực Bắc; dải xanh là độ sâu đại dương (không theo tỉ lệ)" } } },
      { pts: [
        { en: "The side of the Earth nearer the Moon has a high tide – and so does ==the side furthest away==.",
          vi: "Phía Trái Đất gần Mặt Trăng có triều cao – và ==phía xa nhất== cũng vậy." },
        { en: "The Earth takes 24 hours to spin once on its axis.",
          vi: "Trái Đất mất 24 giờ để tự quay một vòng quanh trục." },
        { en: "So 12 hours later, the side that faced the Moon is the side furthest away – and has high tide again.",
          vi: "Vì vậy 12 giờ sau, phía từng hướng về Mặt Trăng trở thành phía xa nhất – và lại có triều cao." },
        { en: "That is why ==high tides are 12 hours apart==.",
          vi: "Đó là lí do ==hai lần triều cao cách nhau 12 giờ==." }
      ], ideas: [4] },
      { pts: [
        { en: "The Sun also makes a tidal force on the Earth, but a weaker one, because it is further away than the Moon.",
          vi: "Mặt Trời cũng tạo lực thuỷ triều lên Trái Đất, nhưng yếu hơn, vì nó ở xa hơn Mặt Trăng." },
        { en: "When the Sun and the Moon are ==in line with the Earth==, their pulls add up: a bigger tidal force and a greater tidal range.",
          vi: "Khi Mặt Trời và Mặt Trăng ==thẳng hàng với Trái Đất==, lực kéo cộng lại: lực thuỷ triều lớn hơn và biên độ lớn hơn." }
      ], ideas: [5] },
      { fig: { svg: figInLine, caption: { en: "Larger tidal forces when the Earth, Moon and Sun are in line (not to scale)", vi: "Lực thuỷ triều lớn hơn khi Trái Đất, Mặt Trăng và Mặt Trời thẳng hàng (không theo tỉ lệ)" }, wide: true } },

      { h: { en: "Effects of tides", vi: "Ảnh hưởng của thuỷ triều" } },
      { key: { en: "Tides matter for ==boats, coasts, food chains, electricity – and even volcanoes==.",
               vi: "Thuỷ triều ảnh hưởng tới ==tàu thuyền, bờ biển, chuỗi thức ăn, điện năng – và cả núi lửa==." }, ideas: [6, 7, 8] },
      { pts: [
        { en: "A **harbour** is where boats and ships load and unload passengers and cargo.",
          vi: "**Bến cảng (harbour)** là nơi tàu thuyền đón trả khách và bốc dỡ hàng hoá." },
        { en: "Some harbours can only be used at certain times: if the water is too shallow, boats cannot move safely.",
          vi: "Một số bến chỉ dùng được vào những giờ nhất định: nếu nước quá nông, tàu thuyền không thể di chuyển an toàn." },
        { en: "**Coastal** areas – land close to the ocean – flood more easily at high tide in strong winds.",
          vi: "Vùng **ven biển (coastal)** – đất liền sát đại dương – dễ bị ngập hơn khi triều cao gặp gió mạnh." },
        { en: "Water rushing in and out of some coastal areas can be dangerous for small boats.",
          vi: "Nước chảy ra vào mạnh ở một số vùng ven biển có thể nguy hiểm cho thuyền nhỏ." }
      ], ideas: [6] },
      { pts: [
        { en: "In some places tides affect food chains, ours included.",
          vi: "Ở một số nơi, thuỷ triều ảnh hưởng tới chuỗi thức ăn, kể cả chuỗi thức ăn của con người." },
        { en: "At low tide, birds can eat shellfish that are no longer under water; some fish follow the tides to find food.",
          vi: "Lúc triều thấp, chim ăn được những loài sò ốc không còn ngập nước; một số loài cá di chuyển theo thuỷ triều để kiếm ăn." },
        { en: "Moving tidal water can be used to ==generate electricity==.",
          vi: "Dòng nước triều có thể được dùng để ==phát điện==." }
      ], ideas: [7] },
      { pts: [
        { en: "**Volcano** eruptions have been linked with earth tides.",
          vi: "Các vụ phun trào **núi lửa (volcano)** được cho là có liên quan tới thuỷ triều đất." },
        { en: "Studying earth tides may help scientists predict when a volcano will become dangerous.",
          vi: "Nghiên cứu thuỷ triều đất có thể giúp nhà khoa học dự đoán khi nào núi lửa trở nên nguy hiểm." },
        { en: "**Earthquakes** may also be linked with earth tides.",
          vi: "**Động đất (earthquake)** cũng có thể liên quan tới thuỷ triều đất." }
      ], ideas: [8] },
      { q: [
        { en: "What causes the gravity behind tides on Earth: the Sun only, the Moon only, the Sun and Moon, or the Sun, Moon and other stars?",
          vi: "Lực hấp dẫn gây ra thuỷ triều trên Trái Đất đến từ đâu: chỉ Mặt Trời, chỉ Mặt Trăng, Mặt Trời và Mặt Trăng, hay Mặt Trời, Mặt Trăng và các sao khác?" },
        { en: "What is the pull of gravity that causes tides called: high tide, low tide, tidal range or tidal force?",
          vi: "Lực hấp dẫn gây ra thuỷ triều gọi là gì: triều cao, triều thấp, biên độ thuỷ triều hay lực thuỷ triều?" },
        { en: "State the time between: a) two high tides; b) two low tides; c) a high tide and the next low tide.",
          vi: "Nêu khoảng thời gian giữa: a) hai lần triều cao; b) hai lần triều thấp; c) triều cao và lần triều thấp kế tiếp." },
        { en: "Explain why some harbours cannot be used at low tide.",
          vi: "Giải thích vì sao một số bến cảng không dùng được lúc triều thấp." },
        { en: "Explain why the largest tidal ranges happen at a full moon or a new moon.",
          vi: "Giải thích vì sao biên độ thuỷ triều lớn nhất xảy ra vào lúc trăng tròn hoặc trăng non." },
        { en: "You know the average water depth at a place on the Pacific coast and its largest tidal range. Work out the greatest depth of water there.",
          vi: "Biết độ sâu trung bình của nước ở một nơi trên bờ Thái Bình Dương và biên độ thuỷ triều lớn nhất ở đó. Tính độ sâu lớn nhất của nước ở nơi đó." }
      ] },

      { h: { en: "Activity: Investigating tides", vi: "Hoạt động: Tìm hiểu thuỷ triều" } },
      { key: { en: "A paper model of the Earth, Moon and Sun shows ==why there are two high tides a day==.",
               vi: "Mô hình giấy Trái Đất, Mặt Trăng, Mặt Trời cho thấy ==vì sao mỗi ngày có hai lần triều cao==." }, ideas: [9, 10] },
      { pts: [
        { en: "In groups, cut out a small, medium and large circle: the Moon, the Earth and the Sun.",
          vi: "Theo nhóm, cắt ba hình tròn nhỏ, vừa và lớn: Mặt Trăng, Trái Đất và Mặt Trời." },
        { en: "Cut two thin crescents that fit round the Earth (set 1) and two thicker ones (set 2). They stand for the ocean depth.",
          vi: "Cắt hai hình lưỡi liềm mỏng ôm quanh Trái Đất (bộ 1) và hai hình dày hơn (bộ 2). Chúng biểu diễn độ sâu đại dương." },
        { en: "Part 1: Earth and Moon on a desk (not to scale), set 1 on each side of the Earth, ==deepest parts in line with the Moon==.",
          vi: "Phần 1: đặt Trái Đất và Mặt Trăng trên bàn (không theo tỉ lệ), bộ 1 ở hai bên Trái Đất, ==chỗ sâu nhất thẳng hàng với Mặt Trăng==." }
      ], ideas: [9] },
      { pts: [
        { en: "Part 2: mark a point on the coast near the equator. Turn only the Earth slowly, anticlockwise; count its high and low tides.",
          vi: "Phần 2: đánh dấu một điểm trên bờ biển gần xích đạo. Chỉ xoay Trái Đất thật chậm, ngược chiều kim đồng hồ; đếm số lần triều cao, triều thấp." },
        { en: "One turn takes 24 hours, so two high tides in a turn are 12 hours apart.",
          vi: "Một vòng quay mất 24 giờ, nên hai lần triều cao trong một vòng cách nhau 12 giờ." },
        { en: "The Moon orbits the same way the Earth spins and takes 27 days to go round, so tides do not come at the same time each day.",
          vi: "Mặt Trăng quay quanh Trái Đất cùng chiều Trái Đất tự quay và mất 27 ngày một vòng, nên thuỷ triều không đến cùng giờ mỗi ngày." },
        { en: "Part 3: put the Earth, Moon and Sun in line and use the thicker set 2 – the Sun's pull adds to the Moon's.",
          vi: "Phần 3: xếp Trái Đất, Mặt Trăng và Mặt Trời thẳng hàng và dùng bộ 2 dày hơn – lực kéo của Mặt Trời cộng thêm vào của Mặt Trăng." }
      ], ideas: [10] },
      { q: [
        { en: "Why are the deepest parts of the oceans in line with the Moon?",
          vi: "Vì sao chỗ sâu nhất của đại dương thẳng hàng với Mặt Trăng?" },
        { en: "How many high tides and how many low tides does your point get in one full turn?",
          vi: "Điểm em chọn có bao nhiêu lần triều cao và bao nhiêu lần triều thấp trong một vòng quay?" },
        { en: "The Earth takes 24 hours to turn once. Use the model to explain why high tides, and low tides, are 12 hours apart.",
          vi: "Trái Đất quay một vòng mất 24 giờ. Dùng mô hình giải thích vì sao triều cao, và triều thấp, cách nhau 12 giờ." },
        { en: "Will high tide come at exactly the same time each day? Try to work out how much earlier or later it will be.",
          vi: "Triều cao có đến đúng cùng giờ mỗi ngày không? Thử tính xem nó sớm hơn hay muộn hơn bao nhiêu." },
        { en: "Why is set 2 better than set 1 here? Name the Moon's phase with the Moon between Earth and Sun, then on the far side of the Earth.",
          vi: "Vì sao ở đây bộ 2 tốt hơn bộ 1? Nêu tên pha Mặt Trăng khi Mặt Trăng nằm giữa Trái Đất và Mặt Trời, rồi khi ở phía bên kia Trái Đất." },
        { en: "When do the highest tides happen, in terms of how the Moon looks? How many happen each lunar month (one orbit of the Moon)?",
          vi: "Triều cao nhất xảy ra khi Mặt Trăng trông thế nào? Mỗi tháng âm lịch (một vòng quay của Mặt Trăng) có mấy lần như vậy?" }
      ] },

      { h: { en: "Think like a scientist: Discovering the causes of tides", vi: "Tư duy như nhà khoa học: Tìm ra nguyên nhân thuỷ triều" } },
      { key: { en: "People guessed the Moon caused tides long ago, but ==only Newton's gravity explained it== (1687).",
               vi: "Từ lâu người ta đoán Mặt Trăng gây ra thuỷ triều, nhưng ==chỉ thuyết hấp dẫn của Newton mới giải thích được== (1687)." }, ideas: [11] },
      { pts: [
        { en: "330 BCE: a Greek sailor saw the water depth rise to a maximum twice a day and thought the Moon caused it.",
          vi: "Năm 330 TCN: một thuỷ thủ Hi Lạp thấy nước dâng cao nhất hai lần mỗi ngày và cho rằng Mặt Trăng gây ra điều đó." },
        { en: "Around 1600: a German scientist suggested a **force of attraction** between the Moon and water, and said it was magnetic.",
          vi: "Khoảng năm 1600: một nhà khoa học Đức đề xuất có một **lực hút (force of attraction)** giữa Mặt Trăng và nước, và cho rằng đó là lực từ." },
        { en: "We now know this attraction is ==not magnetic==. Without the idea of gravity, few believed the Moon or Sun could move the oceans.",
          vi: "Nay ta biết lực hút này ==không phải lực từ==. Khi chưa có khái niệm lực hấp dẫn, ít ai tin Mặt Trăng hay Mặt Trời làm biển dâng được." },
        { en: "1687: Newton used his ideas about gravity to calculate the tidal forces, with no experiments needed.",
          vi: "Năm 1687: Newton dùng ý tưởng về lực hấp dẫn để tính lực thuỷ triều, không cần làm thí nghiệm." },
        { en: "His results were accurate enough that people accepted: gravity from the Moon and the Sun causes the tides.",
          vi: "Kết quả của ông đủ chính xác để mọi người chấp nhận: lực hấp dẫn của Mặt Trăng và Mặt Trời gây ra thuỷ triều." }
      ], ideas: [11] },
      { q: [
        { en: "Choose from a conclusion, an observation, a prediction, a measurement, an explanation, a model: the sailor noticed the depth changed (…); he thought the Moon caused it (…); without gravity he could not give … for the tides.",
          vi: "Chọn trong kết luận, quan sát, dự đoán, phép đo, lời giải thích, mô hình: thuỷ thủ thấy độ sâu thay đổi (…); ông nghĩ Mặt Trăng gây ra (…); chưa biết lực hấp dẫn nên ông không thể đưa ra … cho thuỷ triều." },
        { en: "Describe what could be done to show there is no magnetic force between the Moon and ocean water.",
          vi: "Mô tả việc có thể làm để chứng tỏ không có lực từ giữa Mặt Trăng và nước biển." },
        { en: "Which two explain why people accepted Newton's ideas: he did fair-test experiments; he gave evidence for a hypothesis; he observed when others had not; his predictions proved accurate?",
          vi: "Hai câu nào giải thích vì sao người ta chấp nhận ý tưởng của Newton: ông làm thí nghiệm kiểm chứng công bằng; ông đưa bằng chứng cho một giả thuyết; ông quan sát khi người khác chưa làm; các dự đoán của ông tỏ ra chính xác?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "🌊", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "Does every beach in Vietnam get two high tides a day?", vi: "Mọi bãi biển Việt Nam đều có hai lần triều cao mỗi ngày?" },
        a: { en: "No. Vũng Tàu usually has 2 high tides a day (range up to 3–4 m), but Hòn Dáu in Hải Phòng mostly has ==just 1 a day== (a diurnal tide), about 3–4 m at spring tide.",
             vi: "Không. Vũng Tàu thường có 2 lần nước lớn mỗi ngày (biên độ tới 3–4 m), còn Hòn Dáu (Hải Phòng) chủ yếu chỉ 1 lần mỗi ngày (nhật triều), khoảng 3–4 m lúc triều cường." } },
      { src: 1, icon: "⏰", tag: { en: "Moon", vi: "Mặt Trăng" },
        q: { en: "Why is high tide later every day?", vi: "Vì sao mỗi ngày triều cao lại đến muộn hơn?" },
        a: { en: "The Moon moves on along its orbit, so the Earth has to turn a bit further to catch up: high tide is ==about 50 minutes later== each day.",
             vi: "Mặt Trăng đi tiếp trên quỹ đạo, nên Trái Đất phải quay thêm một chút để “đuổi kịp”: triều cao muộn hơn khoảng 50 phút mỗi ngày." } },
      { src: 2, icon: "🎣", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "How do fishermen know when the big tides come?", vi: "Ngư dân biết khi nào có con nước lớn bằng cách nào?" },
        a: { en: "They use the lunar calendar: spring tides come around ==the full moon and the first day of the lunar month==, when the Sun, Earth and Moon are nearly in line.",
             vi: "Họ xem lịch âm: triều cường thường rơi vào quanh rằm và mùng một, khi Mặt Trời, Trái Đất, Mặt Trăng gần thẳng hàng." } },
      { src: 3, icon: "⚡", tag: { en: "Energy", vi: "Năng lượng" },
        q: { en: "Where are the biggest tidal power stations?", vi: "Nhà máy điện thuỷ triều lớn nhất ở đâu?" },
        a: { en: "Two of the largest in the world are ==Sihwa in South Korea and La Rance in France==.",
             vi: "Hai trong số lớn nhất thế giới là Sihwa (Hàn Quốc) và La Rance (Pháp)." } },
      { src: 4, icon: "🌗", tag: { en: "Moon", vi: "Mặt Trăng" },
        q: { en: "Are high tides exactly 12 hours apart?", vi: "Triều cao có cách nhau đúng 12 giờ không?" },
        a: { en: "Not quite – about ==12 h 25 min==, because the Moon moves along its orbit while the Earth spins. The bulges always face the Moon and the opposite side.",
             vi: "Không hẳn – khoảng 12 giờ 25 phút, vì Mặt Trăng di chuyển trên quỹ đạo trong lúc Trái Đất quay. Chỗ nước dâng luôn hướng về Mặt Trăng và phía đối diện." } },
      { src: 5, icon: "📐", tag: { en: "Moon", vi: "Mặt Trăng" },
        q: { en: "What are spring tides and neap tides?", vi: "Triều cường và triều kém là gì?" },
        a: { en: "Spring tides, the highest, come when the Sun, Moon and Earth are in line. Neap tides, the smallest range, come when the Sun and Moon pull ==at right angles==.",
             vi: "Triều cường, cao nhất, xảy ra khi Mặt Trời, Mặt Trăng, Trái Đất thẳng hàng. Triều kém, biên độ nhỏ nhất, xảy ra khi Mặt Trời và Mặt Trăng kéo vuông góc nhau." } }
    ]
  };

  // ======================= 3.5 Energy =======================
  var figBus = svg("-70 0 480 180",
    "<path d=\"M60 150 L290 70 L290 160 L60 160 Z\" fill=\"#cfcfcf\"/>" +
    "<g transform=\"rotate(-19 170 110)\">" +
    rect(95, 80, 150, 42, "#f4e2a6", " rx=\"6\"") +
    [105, 128, 151, 174, 197].map(function (x) { return "<rect x=\"" + x + "\" y=\"86\" width=\"18\" height=\"14\" fill=\"#cfe3f3\"/>"; }).join("") +
    "<rect x=\"222\" y=\"86\" width=\"18\" height=\"22\" fill=\"#cfe3f3\"/>" + circ(245, 108, 3, "#ffe680") +
    circ(125, 124, 10, "#444") + circ(215, 124, 10, "#444") + rect(90, 108, 10, 10, "#b55") + "</g>" +
    lab(150, 95, 150, 22, "chemical – carries fuel", "hoá năng – xe chở nhiên liệu", "above") +
    lab(225, 70, 255, 30, "kinetic – the bus is moving", "động năng – xe đang chạy") +
    lab(252, 90, 290, 72, "electrical – lights", "điện năng – đèn") +
    lab(96, 126, 62, 106, "thermal – hot engine", "nhiệt năng – động cơ nóng", "end") +
    lab(96, 132, 62, 126, "sound – engine noise", "âm thanh – tiếng động cơ", "end") +
    lab(222, 115, 250, 150, "gravitational potential – going uphill", "thế năng hấp dẫn – xe lên dốc", "below") +
    lab(132, 142, 110, 162, "elastic – squeezed tyres", "đàn hồi – lốp bị nén", "end"));

  var figStoreTransfer = svg("0 0 300 140",
    rect(10, 20, 130, 112, "#eaf3fb") + rect(160, 20, 130, 112, "#fff1d6") +
    tx(75, 14, "STORES", "DỰ TRỮ", "middle", " font-weight=\"bold\"") + tx(225, 14, "TRANSFERS", "TRUYỀN ĐI", "middle", " font-weight=\"bold\"") +
    tx(20, 40, "kinetic", "động năng") + tx(20, 58, "chemical", "hoá năng") + tx(20, 76, "elastic potential", "thế năng đàn hồi") + tx(20, 94, "gravitational potential", "thế năng hấp dẫn", "start", " font-size=\"9\"") +
    tx(170, 40, "electrical", "điện năng") + tx(170, 58, "sound", "âm thanh") + tx(170, 76, "light", "ánh sáng") +
    "<rect x=\"95\" y=\"104\" width=\"110\" height=\"20\" rx=\"4\" fill=\"#f6d2c8\" " + INK + " stroke-width=\"0.7\"/>" +
    tx(150, 118, "thermal: both", "nhiệt năng: cả hai", "middle", " font-weight=\"bold\""));

  var figLasting = svg("0 0 300 120",
    tx(75, 14, "lasts a long time", "tồn tại lâu", "middle", " font-weight=\"bold\"") + tx(225, 14, "lasts a short time", "tồn tại ngắn", "middle", " font-weight=\"bold\"") +
    "<line x1=\"150\" y1=\"5\" x2=\"150\" y2=\"115\" " + INK + " stroke-width=\"0.6\" stroke-dasharray=\"3 3\"/>" +
    // rice sack
    "<path d=\"M20 95 Q18 60 35 55 L55 55 Q72 60 70 95 Z\" fill=\"#e8d9b0\" " + INK + " stroke-width=\"0.7\"/>" + tx(45, 110, "rice (chemical)", "gạo (hoá năng)", "middle", " font-size=\"8\"") +
    // water tank on legs
    rect(92, 40, 36, 26, SEA) + "<path d=\"M96 66 L92 98 M124 66 L128 98\" " + INK + " stroke-width=\"1\"/>" +
    tx(110, 110, "lifted water", "nước trên cao", "middle", " font-size=\"8\"") + tx(110, 34, "(grav. potential)", "(thế năng hấp dẫn)", "middle", " font-size=\"7\"") +
    // hot cup
    rect(175, 60, 26, 30, "#f6d2c8") + "<path d=\"M180 55 q4 -8 0 -14 M190 55 q4 -8 0 -14\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1\"/>" +
    tx(188, 110, "hot drink cools", "đồ uống nguội đi", "middle", " font-size=\"8\"") +
    // bouncing ball
    "<path d=\"M230 90 Q245 40 258 90 Q268 60 278 90 Q284 78 290 90\" fill=\"none\" " + INK + " stroke-width=\"0.7\" stroke-dasharray=\"2 2\"/>" + circ(230, 86, 4, "#c8e05a") +
    tx(260, 110, "ball stops", "bóng dừng lại", "middle", " font-size=\"8\""));

  S["3.5"] = {
    skip: [],
    defs: {
      "energy": { en: "what is needed to make anything happen; it is stored, and changed or transferred to do something", vi: "thứ cần để mọi việc xảy ra; nó được dự trữ, rồi chuyển hoá hoặc truyền đi để làm việc" },
      "transferred": { en: "moved from one place or object to another", vi: "được chuyển từ nơi này hoặc vật này sang nơi khác, vật khác" },
      "stored": { en: "kept, ready to be used later", vi: "được cất giữ, sẵn sàng dùng sau" },
      "joule": { en: "the unit of energy, written J", vi: "đơn vị đo năng lượng, kí hiệu J" },
      "kinetic": { en: "kinetic energy: the energy stored in a moving object", vi: "động năng: năng lượng có ở vật đang chuyển động" },
      "chemical": { en: "chemical energy: energy stored in food, batteries and fuels", vi: "hoá năng: năng lượng dự trữ trong thức ăn, pin và nhiên liệu" },
      "fuel": { en: "a substance burned to release energy, e.g. wood, oil or coal", vi: "chất được đốt để giải phóng năng lượng, ví dụ gỗ, dầu, than" },
      "thermal": { en: "thermal energy: heat energy, stored in hot objects and transferred to colder ones", vi: "nhiệt năng: năng lượng nhiệt, có trong vật nóng và truyền sang vật lạnh hơn" },
      "elastic potential": { en: "energy stored in something stretched or squeezed out of its usual shape", vi: "năng lượng dự trữ trong vật bị kéo dãn hoặc bị nén biến dạng" },
      "gravitational potential": { en: "energy stored in an object lifted up, away from a source of gravity", vi: "năng lượng dự trữ trong vật được nâng lên cao, xa nguồn hấp dẫn" },
      "electrical": { en: "electrical energy: energy transferred by a current flowing in a circuit", vi: "điện năng: năng lượng được truyền nhờ dòng điện chạy trong mạch" },
      "sound": { en: "sound energy: energy transferred from vibrating objects", vi: "năng lượng âm: năng lượng truyền đi từ vật đang dao động" },
      "light": { en: "light energy: energy you can see, given out by luminous objects", vi: "năng lượng ánh sáng: năng lượng nhìn thấy được, phát ra từ vật tự phát sáng" },
      "luminous": { en: "giving out its own light, like the Sun or a lamp", vi: "tự phát ra ánh sáng, như Mặt Trời hay bóng đèn" }
    },
    blocks: [
      { h: { en: "What is energy?", vi: "Năng lượng là gì?" } },
      { key: { en: "==Energy must be changed or transferred to do something==; it can also be stored.",
               vi: "==Năng lượng phải được chuyển hoá hoặc truyền đi mới làm được việc==; nó cũng có thể được dự trữ." }, ideas: [0] },
      { pts: [
        { en: "**Energy** has to be changed or **transferred** in order to make something happen.",
          vi: "**Năng lượng (energy)** phải được chuyển hoá hoặc **truyền đi (transferred)** thì mới làm được việc." },
        { en: "Energy can be **stored** or transferred in many different ways – e.g. kinetic energy is the energy of movement.",
          vi: "Năng lượng có thể được **dự trữ (stored)** hoặc truyền đi theo nhiều cách – ví dụ động năng là năng lượng của chuyển động." },
        { en: "Energy is measured in **joules**, J.",
          vi: "Năng lượng được đo bằng **jun (joule)**, kí hiệu J." },
        { en: "The book compares the joules needed to climb one floor of stairs, to run each metre, and to boil 1 litre of cold water.",
          vi: "Sách so sánh số jun cần để leo cầu thang một tầng, để chạy mỗi mét, và để đun sôi 1 lít nước lạnh." }
      ], ideas: [0, 1] },

      { h: { en: "Energy stores and transfers", vi: "Dự trữ và truyền năng lượng" } },
      { key: { en: "Some energy is ==stored== (kinetic, chemical, elastic, gravitational); some is ==transferred== (electrical, sound, light).",
               vi: "Có dạng năng lượng ==dự trữ== (động năng, hoá năng, đàn hồi, hấp dẫn); có dạng ==truyền đi== (điện, âm, ánh sáng)." }, ideas: [0, 2] },
      { pts: [
        { en: "Energy is being stored or transferred all around you, all the time.",
          vi: "Quanh em, năng lượng luôn được dự trữ hoặc truyền đi mọi lúc." },
        { en: "**Kinetic** energy is stored because an object is moving – relay runners have it as they sprint. A store.",
          vi: "**Động năng (kinetic)** có được vì vật đang chuyển động – các vận động viên tiếp sức có nó khi chạy. Là dự trữ." },
        { en: "**Chemical** energy is stored in food, batteries and **fuels** like wood, oil and coal. A store.",
          vi: "**Hoá năng (chemical)** dự trữ trong thức ăn, pin và **nhiên liệu (fuel)** như gỗ, dầu, than. Là dự trữ." }
      ], ideas: [2, 3] },
      { pts: [
        { en: "**Thermal** energy is heat stored in hot objects and passed to colder ones: ==both a store and a transfer==.",
          vi: "**Nhiệt năng (thermal)** là nhiệt có trong vật nóng và truyền sang vật lạnh hơn: ==vừa là dự trữ vừa là truyền==." }
      ], ideas: [4] },
      { pts: [
        { en: "**Elastic potential** energy is stored when something is stretched or squeezed out of shape. A store.",
          vi: "**Thế năng đàn hồi (elastic potential)** được dự trữ khi vật bị kéo dãn hoặc bị nén biến dạng. Là dự trữ." },
        { en: "**Gravitational potential** energy is stored when an object is lifted away from a source of gravity. A store.",
          vi: "**Thế năng hấp dẫn (gravitational potential)** được dự trữ khi vật được nâng lên xa nguồn hấp dẫn. Là dự trữ." }
      ], ideas: [5] },
      { pts: [
        { en: "**Electrical** energy is transferred by current flowing round a circuit. A transfer.",
          vi: "**Điện năng (electrical)** được truyền nhờ dòng điện chạy trong mạch. Là truyền." },
        { en: "**Sound** energy is transferred from vibrating objects. A transfer.",
          vi: "**Năng lượng âm (sound)** truyền đi từ vật đang dao động. Là truyền." },
        { en: "**Light** energy is energy you can see, from **luminous** objects – things that give out their own light. A transfer.",
          vi: "**Năng lượng ánh sáng (light)** là năng lượng nhìn thấy được, từ vật **tự phát sáng (luminous)**. Là truyền." }
      ], ideas: [6] },
      { fig: { svg: figStoreTransfer, caption: { en: "Store or transfer? Thermal energy is both", vi: "Dự trữ hay truyền đi? Nhiệt năng là cả hai" } } },
      { p: { en: "One object can have ==many types of energy at the same time==. A bus driving uphill has chemical, kinetic, thermal, sound, electrical, gravitational potential and elastic energy.",
             vi: "Một vật có thể có ==nhiều dạng năng lượng cùng lúc==. Chiếc xe buýt lên dốc có hoá năng, động năng, nhiệt năng, năng lượng âm, điện năng, thế năng hấp dẫn và năng lượng đàn hồi." }, ideas: [7] },
      { fig: { svg: figBus, photo: {"src": "img/s7/p3-bus.webp", "w": 736, "h": 491, "by": "Martin Addison", "lic": "CC BY-SA 2.0", "page": "https://commons.wikimedia.org/wiki/File:Climbing_Station_Road_-_geograph.org.uk_-_3263571.jpg", "labels": [{"en": "kinetic – moving", "vi": "động năng – xe đang chạy", "at": [30, 50], "to": [22, 10]}, {"en": "electrical – lights", "vi": "điện năng – đèn", "at": [79.5, 71.5], "to": [76, 85]}, {"en": "elastic – squeezed tyres", "vi": "đàn hồi – lốp bị nén", "at": [34.5, 82], "to": [28, 91]}]}, caption: { en: "This bus has many types of energy", vi: "Chiếc xe buýt này có nhiều dạng năng lượng" }, wide: true } },
      { q: [
        { en: "How will you learn the different energy stores and transfers? Can you think of a trick to help you remember them?",
          vi: "Em sẽ học các dạng dự trữ và truyền năng lượng thế nào? Em có nghĩ ra mẹo nào giúp nhớ chúng không?" }
      ] },

      { h: { en: "Storing energy", vi: "Dự trữ năng lượng" } },
      { key: { en: "Chemical and gravitational stores ==last a long time==; thermal and kinetic stores ==do not==.",
               vi: "Kho hoá năng và thế năng hấp dẫn ==tồn tại lâu==; kho nhiệt năng và động năng thì ==không==." }, ideas: [8, 9] },
      { pts: [
        { en: "Some ways of storing energy are easier than others.",
          vi: "Có những cách dự trữ năng lượng dễ hơn các cách khác." },
        { en: "Uncooked rice keeps for a long time: it is a store of chemical energy.",
          vi: "Gạo chưa nấu giữ được rất lâu: đó là một kho hoá năng." },
        { en: "Coal and crude oil are chemical stores that formed ==millions of years ago== – some stores last a very long time.",
          vi: "Than đá và dầu thô là kho hoá năng hình thành từ ==hàng triệu năm trước== – có kho năng lượng tồn tại rất lâu." },
        { en: "A battery stores chemical energy too: chemical energy is quite easy to store.",
          vi: "Pin cũng dự trữ hoá năng: hoá năng khá dễ dự trữ." },
        { en: "Gravitational potential energy is easy to store as well: water pumped up into a high tank stores it.",
          vi: "Thế năng hấp dẫn cũng dễ dự trữ: nước được bơm lên bồn trên cao dự trữ dạng năng lượng này." }
      ], ideas: [8] },
      { pts: [
        { en: "Some stores last only a short time.",
          vi: "Có những kho năng lượng chỉ tồn tại thời gian ngắn." },
        { en: "Thermal energy: hot objects ==cool down in the end==, losing their store of heat.",
          vi: "Nhiệt năng: vật nóng ==rồi cũng nguội đi==, mất dần kho nhiệt của nó." },
        { en: "Kinetic energy is harder to store than chemical or gravitational potential energy.",
          vi: "Động năng khó dự trữ hơn hoá năng hay thế năng hấp dẫn." },
        { en: "A bouncing tennis ball has kinetic energy while it moves, but sooner or later it stops.",
          vi: "Quả bóng tennis nảy có động năng khi còn chuyển động, nhưng sớm muộn nó cũng dừng lại." }
      ], ideas: [9] },
      { fig: { svg: figLasting, caption: { en: "Long-lasting and short-lived energy stores", vi: "Kho năng lượng tồn tại lâu và tồn tại ngắn" } } },
      { pts: [
        { en: "Activity: in pairs or groups, cut out magazine pictures showing energy stores and transfers.",
          vi: "Hoạt động: theo cặp hoặc nhóm, cắt ảnh trong tạp chí thể hiện các dạng dự trữ và truyền năng lượng." },
        { en: "Stick them on a big poster and label every store and transfer clearly; then swap posters and assess each other's.",
          vi: "Dán lên một tấm áp phích lớn và ghi rõ từng dạng dự trữ, truyền năng lượng; sau đó đổi áp phích để nhận xét cho nhau." }
      ], ideas: [10] },
      { q: [
        { en: "A battery is joined to a lamp by wires. Which energy is stored in the battery, and which is transferred in the wires?",
          vi: "Một cục pin nối với bóng đèn bằng dây dẫn. Năng lượng nào được dự trữ trong pin, năng lượng nào được truyền trong dây?" },
        { en: "Name the energy store (there may be more than one) in: food; petrol; a falling rock; a book lifted onto a shelf.",
          vi: "Nêu dạng năng lượng dự trữ (có thể nhiều hơn một) trong: thức ăn; xăng; hòn đá đang rơi; quyển sách được đặt lên giá." },
        { en: "Name two energy stores that last a long time, and one (not thermal) that does not.",
          vi: "Nêu hai kho năng lượng tồn tại lâu, và một kho (không phải nhiệt năng) không tồn tại lâu." },
        { en: "Describe an example showing that thermal energy cannot be stored for long.",
          vi: "Mô tả một ví dụ cho thấy nhiệt năng không thể dự trữ lâu." },
        { en: "The world's population is growing and many countries are developing fast. How does this affect the energy used in the world? Give examples of stores and transfers, and discuss with a partner.",
          vi: "Dân số thế giới đang tăng và nhiều nước phát triển nhanh. Điều này ảnh hưởng thế nào tới lượng năng lượng thế giới dùng? Nêu ví dụ về các dạng dự trữ và truyền năng lượng, rồi thảo luận với bạn." }
      ] }
    ],
    extend: [
      { src: 0, icon: "🏷️", tag: { en: "Food", vi: "Thực phẩm" },
        q: { en: "What do kJ and kcal on food labels mean?", vi: "kJ và kcal trên bao bì thực phẩm nghĩa là gì?" },
        a: { en: "1 kilojoule (kJ) = ==1000 J==. Labels give food energy in kJ or kcal; 1 kcal is about 4.2 kJ.",
             vi: "1 kilojun (kJ) = 1000 J. Bao bì ghi năng lượng thức ăn bằng kJ hoặc kcal; 1 kcal khoảng 4,2 kJ." } },
      { src: 1, icon: "🏞️", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "Where does Vietnam keep giant energy stores?", vi: "Việt Nam có những kho năng lượng khổng lồ ở đâu?" },
        a: { en: "The Hòa Bình and Sơn La hydroelectric lakes hold water high up: huge ==stores of gravitational potential energy==, turned into electricity when needed.",
             vi: "Hồ thuỷ điện Hoà Bình, Sơn La giữ nước trên cao: những kho thế năng hấp dẫn khổng lồ, được đổi thành điện khi cần." } },
      { src: 2, icon: "🔋", tag: { en: "Your life", vi: "Đời sống" },
        q: { en: "What happens to energy when you charge your phone?", vi: "Năng lượng đi đâu khi em sạc điện thoại?" },
        a: { en: "Electrical energy is ==stored as chemical energy== in the battery. When you use the phone, it changes back to electrical energy.",
             vi: "Điện năng được cất thành hoá năng trong pin. Khi dùng máy, hoá năng lại đổi thành điện năng." } },
      { src: 3, icon: "📘", tag: { en: "Words", vi: "Từ ngữ" },
        q: { en: "What do Vietnamese textbooks call these energies?", vi: "SGK Việt Nam gọi các dạng năng lượng này là gì?" },
        a: { en: "Chemical energy is 'năng lượng hoá học (hoá năng)' and thermal energy is 'năng lượng nhiệt (nhiệt năng)'.",
             vi: "Chemical energy là năng lượng hoá học (hoá năng), thermal energy là năng lượng nhiệt (nhiệt năng)." } }
    ]
  };

  // ======================= 3.6 Changes in energy =======================
  // an energy-diagram box: [x, y, w, en, vi, fill]
  function ebox(x, y, w, en, vi, fill) {
    return "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"22\" rx=\"3\" fill=\"" + (fill || "#fff") + "\" " + INK + " stroke-width=\"0.8\"/>" +
      tx(x + w / 2, y + 15, en, vi, "middle");
  }
  var C_CHEM = "#f3e1f7", C_HEAT = "#fde0d6", C_KIN = "#e2f0d9", C_GPE = "#dbe9f8", C_ELEC = "#fff3c4", C_SL = "#eeeeee";

  var figChain = svg("0 0 340 120",
    tx(170, 14, "a natural-gas power station", "nhà máy điện khí thiên nhiên", "middle", " font-weight=\"bold\"") +
    ebox(5, 25, 70, "chemical", "hoá năng", C_CHEM) + ebox(92, 25, 70, "thermal", "nhiệt năng", C_HEAT) + ebox(179, 25, 70, "kinetic", "động năng", C_KIN) + ebox(266, 25, 70, "electrical", "điện năng", C_ELEC) +
    arrow(75, 36, 90, 36) + arrow(162, 36, 177, 36) + arrow(249, 36, 264, 36) +
    tx(83, 62, "burning", "đốt cháy", "middle", " font-size=\"8\"") + tx(170, 62, "generators spin", "máy phát quay", "middle", " font-size=\"8\"") + tx(257, 62, "to homes", "tới nhà dân", "middle", " font-size=\"8\"") +
    tx(170, 86, "walking up stairs", "đi lên cầu thang", "middle", " font-weight=\"bold\"") +
    ebox(30, 94, 80, "chemical (food)", "hoá năng (thức ăn)", C_CHEM) + ebox(130, 94, 70, "kinetic", "động năng", C_KIN) + ebox(220, 94, 110, "gravitational potential", "thế năng hấp dẫn", C_GPE) +
    arrow(110, 105, 128, 105) + arrow(200, 105, 218, 105));

  var figDiagrams = svg("0 0 320 150",
    ebox(10, 10, 80, "chemical", "hoá năng", C_CHEM) + arrow(90, 21, 130, 21) + ebox(132, 10, 80, "thermal", "nhiệt năng", C_HEAT) +
    tx(220, 25, "wood fire", "bếp củi") +
    ebox(10, 64, 80, "electrical", "điện năng", C_ELEC) + arrow(90, 75, 130, 52) + arrow(90, 75, 130, 98) +
    ebox(132, 42, 80, "sound", "âm thanh", C_SL) + ebox(132, 88, 80, "light", "ánh sáng", C_SL) +
    tx(220, 79, "television", "ti vi") +
    ebox(10, 122, 120, "gravitational potential", "thế năng hấp dẫn", C_GPE) + arrow(130, 133, 160, 133) + ebox(162, 122, 70, "kinetic", "động năng", C_KIN) +
    tx(240, 137, "falling book", "sách rơi"));

  var figCandle = svg("-30 0 310 192",
    rect(20, 172, 200, 8, "#999") +
    "<path d=\"M70 172 L85 112 M170 172 L155 112\" " + INK + " stroke-width=\"1.4\"/>" + rect(78, 108, 84, 4, "#bbb") +
    "<path d=\"M95 60 L95 108 L145 108 L145 60\" fill=\"#eef6fb\" " + INK + " stroke-width=\"0.9\"/>" + "<rect x=\"95.5\" y=\"80\" width=\"49\" height=\"27.5\" fill=\"#f3cf5a\" opacity=\"0.8\"/>" +
    "<line x1=\"132\" y1=\"30\" x2=\"132\" y2=\"100\" stroke=\"#c33\" stroke-width=\"2\"/>" + "<line x1=\"108\" y1=\"40\" x2=\"112\" y2=\"104\" stroke=\"#8a6d3b\" stroke-width=\"1.6\"/>" +
    rect(112, 148, 16, 24, "#fff") + "<path d=\"M120 148 q-5 -10 0 -20 q5 10 0 20\" fill=\"#f5a623\"/>" +
    rect(190, 150, 34, 22, "#ddd", " rx=\"3\"") +
    lab(132, 34, 170, 24, "thermometer", "nhiệt kế") +
    lab(110, 46, 60, 30, "stirring rod", "đũa khuấy", "end") +
    lab(145, 90, 175, 70, "cooking oil in a beaker", "dầu ăn trong cốc") +
    lab(160, 110, 200, 100, "tripod and gauze", "kiềng và lưới") +
    lab(112, 160, 60, 150, "candle", "nến", "end") +
    lab(207, 150, 230, 135, "timer", "đồng hồ bấm giờ") +
    lab(60, 176, 60, 186, "heat-proof mat", "tấm lót chịu nhiệt", "end"));

  S["3.6"] = {
    skip: [],
    defs: {
      "change": { en: "to turn energy from one type into another, e.g. chemical energy into thermal energy", vi: "biến năng lượng từ dạng này sang dạng khác, ví dụ hoá năng thành nhiệt năng" },
      "process": { en: "something that goes on and changes or transfers energy, e.g. burning", vi: "một việc diễn ra làm năng lượng chuyển hoá hoặc truyền đi, ví dụ sự đốt cháy" },
      "event": { en: "something that happens and changes energy, e.g. a book falling off a shelf", vi: "một điều xảy ra làm năng lượng chuyển hoá, ví dụ quyển sách rơi khỏi giá" }
    },
    blocks: [
      { h: { en: "How does energy change?", vi: "Năng lượng chuyển hoá thế nào?" } },
      { key: { en: "Stored energy does nothing; ==to do something, energy must be changed or transferred==.",
               vi: "Năng lượng dự trữ không làm gì cả; ==muốn làm việc, năng lượng phải được chuyển hoá hoặc truyền đi==." }, ideas: [0] },
      { pts: [
        { en: "From 3.5: energy has to be **changed** or transferred in order to do something.",
          vi: "Từ bài 3.5: năng lượng phải được **chuyển hoá (changed)** hoặc truyền đi thì mới làm được việc." },
        { en: "Before that happens, the energy is stored – and ==while it is stored it is not doing anything==.",
          vi: "Trước khi điều đó xảy ra, năng lượng được dự trữ – và ==khi đang dự trữ, nó không làm gì cả==." }
      ], ideas: [0] },
      { pts: [
        { en: "A pot cooks on a wood fire. The wood is the fuel – a store of chemical energy.",
          vi: "Một nồi thức ăn được nấu trên bếp củi. Củi là nhiên liệu – một kho hoá năng." },
        { en: "Burning the wood changes ==chemical energy into thermal energy== (heat).",
          vi: "Đốt củi chuyển ==hoá năng thành nhiệt năng== (nhiệt)." },
        { en: "The thermal energy is then transferred to the pot and the food inside it.",
          vi: "Nhiệt năng sau đó truyền sang nồi và thức ăn bên trong." }
      ], ideas: [1] },
      { pts: [
        { en: "People walking upstairs change chemical energy from their food into kinetic energy to move.",
          vi: "Người đi lên cầu thang chuyển hoá năng từ thức ăn thành động năng để di chuyển." },
        { en: "Moving takes them higher, so kinetic energy changes into gravitational potential energy.",
          vi: "Chuyển động đưa họ lên cao hơn, nên động năng chuyển thành thế năng hấp dẫn." }
      ], ideas: [2] },
      { pts: [
        { en: "A power station burns natural gas: its chemical energy changes into thermal energy.",
          vi: "Nhà máy điện đốt khí thiên nhiên: hoá năng của khí chuyển thành nhiệt năng." },
        { en: "The thermal energy becomes kinetic energy in huge spinning generators, which change it into electrical energy.",
          vi: "Nhiệt năng thành động năng trong các máy phát điện khổng lồ đang quay, rồi máy phát đổi nó thành điện năng." },
        { en: "The electrical energy is transferred along wires to homes and buildings.",
          vi: "Điện năng được truyền theo dây dẫn tới nhà ở và các toà nhà." }
      ], ideas: [3] },
      { fig: { svg: figChain, caption: { en: "Two chains of energy changes", vi: "Hai chuỗi chuyển hoá năng lượng" }, wide: true } },
      { pts: [
        { en: "Energy changes are not always helpful.",
          vi: "Chuyển hoá năng lượng không phải lúc nào cũng có lợi." },
        { en: "Typhoons, hurricanes, earthquakes and tsunamis show that ==energy changes can be very dangerous==.",
          vi: "Bão, cuồng phong, động đất và sóng thần cho thấy ==chuyển hoá năng lượng có thể rất nguy hiểm==." },
        { en: "Strong wind can transfer energy in a damaging way, knocking down trees and power poles.",
          vi: "Gió mạnh có thể truyền năng lượng gây tàn phá, quật đổ cây cối và cột điện." }
      ], ideas: [4] },

      { pts: [
        { en: "In every example, ==a **process** or an **event**== changes or transfers the energy.",
          vi: "Trong mọi ví dụ, một **quá trình (process)** hoặc một **sự kiện (event)** làm năng lượng chuyển hoá hay truyền đi." },
        { en: "Burning is a process: it changes the chemical energy in a fuel into thermal energy.",
          vi: "Đốt cháy là một quá trình: nó chuyển hoá năng trong nhiên liệu thành nhiệt năng." }
      ], ideas: [5] },
      { pts: [
        { en: "Draw each type of energy in a box and each process as an arrow between the boxes.",
          vi: "Vẽ mỗi dạng năng lượng trong một ô và mỗi quá trình là một mũi tên nối các ô." },
        { en: "Wood fire: chemical → thermal.",
          vi: "Bếp củi: hoá năng → nhiệt năng." },
        { en: "A television: electrical → sound and light (one box, two arrows).",
          vi: "Ti vi: điện năng → âm thanh và ánh sáng (một ô, hai mũi tên)." }
      ], ideas: [6] },
      { pts: [
        { en: "A book falling off a shelf is an event. On the shelf it stores gravitational potential energy.",
          vi: "Quyển sách rơi khỏi giá là một sự kiện. Khi nằm trên giá, nó dự trữ thế năng hấp dẫn." },
        { en: "As it falls, that energy changes into kinetic energy: gravitational potential → kinetic.",
          vi: "Khi rơi, năng lượng đó chuyển thành động năng: thế năng hấp dẫn → động năng." }
      ], ideas: [7] },
      { fig: { svg: figDiagrams, caption: { en: "Energy diagrams: boxes for energy, arrows for changes", vi: "Sơ đồ năng lượng: ô là dạng năng lượng, mũi tên là sự chuyển hoá" } } },
      { pts: [
        { en: "These are ==useful energy changes==: the energy changes in the way we want.",
          vi: "Đây là những ==chuyển hoá năng lượng có ích==: năng lượng chuyển hoá theo cách ta muốn." },
        { en: "Some energy changes are not useful – more about that in 3.7.",
          vi: "Có những chuyển hoá năng lượng không có ích – sẽ học thêm ở bài 3.7." },
        { en: "We write a useful change like this: a candle changes chemical to light.",
          vi: "Ta viết một chuyển hoá có ích như sau: ngọn nến chuyển hoá năng thành ánh sáng." }
      ], ideas: [8] },
      { q: [
        { en: "Complete: 'When something happens, energy is … or …'.",
          vi: "Hoàn thành: “Khi có điều gì xảy ra, năng lượng được … hoặc …”." },
        { en: "A candle's useful change is 'chemical to light'. Write the useful change in an electric lamp, a bus and a radio.",
          vi: "Chuyển hoá có ích của ngọn nến là “hoá năng thành ánh sáng”. Viết chuyển hoá có ích của đèn điện, xe buýt và đài radio." },
        { en: "Draw energy diagrams for: a petrol motorcycle; a wood fire for cooking; a bird flying higher; a ball rolling down a hill.",
          vi: "Vẽ sơ đồ năng lượng cho: xe máy chạy xăng; bếp củi nấu ăn; con chim bay lên cao hơn; quả bóng lăn xuống dốc." }
      ] },

      { h: { en: "Activity: Freezing water", vi: "Hoạt động: Nước đóng băng" } },
      { key: { en: "When water freezes, ==thermal energy is transferred out of the water== into the cold freezer.",
               vi: "Khi nước đóng băng, ==nhiệt năng truyền ra khỏi nước== sang ngăn đá lạnh." }, ideas: [9] },
      { pts: [
        { en: "In groups: water put in a freezer turns into ice. Its temperature goes down.",
          vi: "Theo nhóm: nước để trong ngăn đá biến thành đá. Nhiệt độ của nó giảm xuống." },
        { en: "You can tell without a thermometer or touching it: the water becomes solid ice.",
          vi: "Không cần nhiệt kế hay chạm tay vẫn biết: nước trở thành đá rắn." },
        { en: "Discuss where the energy comes from and where it goes; ask your teacher to check your answers.",
          vi: "Thảo luận năng lượng đến từ đâu và đi đâu; nhờ giáo viên kiểm tra câu trả lời." },
        { en: "Then make a leaflet, poster or presentation that explains the energy change clearly and correctly.",
          vi: "Sau đó làm tờ rơi, áp phích hoặc bài trình bày giải thích rõ ràng, đúng về sự chuyển hoá năng lượng." }
      ], ideas: [9] },
      { q: [
        { en: "What happens to the water's temperature in the freezer? How can you tell, without a thermometer or touching it?",
          vi: "Nhiệt độ của nước trong ngăn đá thay đổi thế nào? Làm sao biết mà không cần nhiệt kế hay chạm vào?" },
        { en: "How is energy transferred when water freezes? Where does it come from, and where does it go?",
          vi: "Năng lượng được truyền thế nào khi nước đóng băng? Nó đến từ đâu và đi đâu?" }
      ] },

      { h: { en: "Think like a scientist: Candle energy", vi: "Tư duy như nhà khoa học: Năng lượng của nến" } },
      { key: { en: "A burning candle ==changes chemical energy into thermal energy== that heats cooking oil.",
               vi: "Ngọn nến cháy ==chuyển hoá năng thành nhiệt năng== làm nóng dầu ăn." }, ideas: [10] },
      { fig: { svg: figCandle, caption: { en: "Heating cooking oil with a candle", vi: "Đun dầu ăn bằng nến" } } },
      { pts: [
        { en: "You need: candle, safety glasses, glass beaker or metal can, tripod and gauze, thermometer, timer, heat-proof mat, stirring rod, cooking oil, matches.",
          vi: "Cần: nến, kính bảo hộ, cốc thuỷ tinh hoặc lon kim loại, kiềng và lưới, nhiệt kế, đồng hồ bấm giờ, tấm lót chịu nhiệt, đũa khuấy, dầu ăn, diêm." },
        { en: "1. Measure and write down the oil's starting temperature.",
          vi: "1. Đo và ghi nhiệt độ ban đầu của dầu ăn." },
        { en: "2. Light the candle, put it under the beaker and start timing.",
          vi: "2. Thắp nến, đặt dưới cốc và bắt đầu tính giờ." },
        { en: "3. Stir the oil often with the stirring rod – ==never stir with the thermometer==!",
          vi: "3. Khuấy dầu đều đặn bằng đũa khuấy – ==không bao giờ khuấy bằng nhiệt kế==!" },
        { en: "4. Every minute, record the time and the temperature.",
          vi: "4. Mỗi phút, ghi lại thời gian và nhiệt độ." },
        { en: "5–6. Stop when the oil is 10 °C warmer than at the start, then carefully blow out the candle.",
          vi: "5–6. Dừng khi dầu nóng hơn lúc đầu 10 °C, rồi cẩn thận thổi tắt nến." }
      ], ideas: [10] },
      { pts: [
        { en: "7–8. Make a results table, then a line graph with the oil's temperature on the vertical axis.",
          vi: "7–8. Lập bảng kết quả, rồi vẽ đồ thị đường với nhiệt độ của dầu trên trục đứng." },
        { en: "==Not all the thermal energy goes into the oil==: other things nearby get heated too.",
          vi: "==Không phải mọi nhiệt năng đều truyền vào dầu==: các vật khác gần đó cũng bị nóng lên." },
        { en: "Self-check: worked safely, recorded on time, read the thermometer accurately, units in headings, graph shows the trend.",
          vi: "Tự đánh giá: làm an toàn, ghi đúng giờ, đọc nhiệt kế chính xác, có đơn vị ở tiêu đề, đồ thị thể hiện xu hướng." }
      ], ideas: [11] },
      { q: [
        { en: "Why should you not stir with the thermometer?",
          vi: "Vì sao không được khuấy bằng nhiệt kế?" },
        { en: "Where did the energy to heat the oil come from? What happened to the candle?",
          vi: "Năng lượng làm nóng dầu đến từ đâu? Ngọn nến đã thay đổi thế nào?" },
        { en: "Not all the thermal energy reaches the oil. List two other things that get heated.",
          vi: "Không phải mọi nhiệt năng đều tới được dầu. Kể hai thứ khác cũng bị nóng lên." },
        { en: "Suggest changes that would get more of the thermal energy into the oil.",
          vi: "Đề xuất thay đổi để truyền được nhiều nhiệt năng hơn vào dầu." },
        { en: "Why is a line graph better than a bar chart for these results?",
          vi: "Vì sao đồ thị đường tốt hơn biểu đồ cột cho các kết quả này?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "🏭", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "Where does Vietnam's electricity come from?", vi: "Điện ở Việt Nam đến từ đâu?" },
        a: { en: "Coal stations (chemical → thermal → kinetic → electrical), hydropower (gravitational potential of water → kinetic → electrical) and ==more and more wind and solar==.",
             vi: "Nhiệt điện than (hoá năng → nhiệt → động năng → điện), thuỷ điện (thế năng hấp dẫn của nước → động năng → điện) và ngày càng nhiều điện gió, điện mặt trời." } },
      { src: 1, icon: "🔆", tag: { en: "Technology", vi: "Công nghệ" },
        q: { en: "Do solar panels need a spinning generator?", vi: "Pin mặt trời có cần máy phát quay không?" },
        a: { en: "No – solar cells change ==light energy straight into electrical energy==.",
             vi: "Không – pin mặt trời đổi trực tiếp năng lượng ánh sáng thành điện năng." } },
      { src: 2, icon: "🌀", tag: { en: "Vietnam", vi: "Việt Nam" },
        q: { en: "How much energy can a typhoon carry?", vi: "Một cơn bão mang bao nhiêu năng lượng?" },
        a: { en: "A huge amount. In September 2024, Typhoon Yagi's ==wind kinetic energy== knocked down many trees and power poles in northern Vietnam.",
             vi: "Cực lớn. Tháng 9/2024, động năng của gió bão Yagi quật đổ hàng loạt cây xanh và cột điện ở miền Bắc." } },
      { src: 3, icon: "🧊", tag: { en: "Your home", vi: "Trong nhà" },
        q: { en: "Why is the back of a fridge warm?", vi: "Vì sao phía sau tủ lạnh lại ấm?" },
        a: { en: "Freezing water gives its thermal energy to the cold air inside. The fridge then ==gives that heat out at the back==.",
             vi: "Nước đông đá nhường nhiệt năng cho không khí lạnh bên trong. Tủ lạnh sau đó thải nhiệt đó ra phía sau tủ." } },
      { src: 4, icon: "🌀", tag: { en: "Toys", vi: "Đồ chơi" },
        q: { en: "Why does a squashed spring jump up?", vi: "Vì sao lò xo bị nén lại bật lên?" },
        a: { en: "Elastic potential → kinetic → gravitational potential. At the top it stops for a moment: most gravitational, least kinetic. ==Squash it more and it jumps higher==.",
             vi: "Thế năng đàn hồi → động năng → thế năng hấp dẫn. Ở điểm cao nhất nó dừng một chút: thế năng hấp dẫn lớn nhất, động năng nhỏ nhất. Nén càng nhiều, bật càng cao." } }
    ]
  };

  // ======================= 3.7 Where does energy go? =======================
  var figSankey = svg("0 0 340 140",
    "<path d=\"M10 30 L150 30 L150 110 L10 110 Z\" fill=\"" + C_CHEM + "\" " + INK + " stroke-width=\"0.6\"/>" +
    "<path d=\"M150 30 L260 30 L260 50 L150 50 Z\" fill=\"" + C_KIN + "\" " + INK + " stroke-width=\"0.6\"/>" + arrow(260, 40, 285, 40, "#6a9a4a", 3) +
    "<path d=\"M150 50 L150 110 Q200 110 210 130 L240 130 Q225 85 170 50 Z\" fill=\"" + C_HEAT + "\" " + INK + " stroke-width=\"0.6\"/>" +
    tx(80, 66, "chemical energy", "hoá năng", "middle") + tx(80, 80, "in petrol: 100%", "trong xăng: 100%", "middle") +
    tx(205, 24, "useful kinetic 25% (¼)", "động năng có ích 25% (¼)", "middle", " font-weight=\"bold\"") +
    tx(250, 100, "wasted 75% (¾):", "hao phí 75% (¾):", "start") + tx(250, 112, "thermal + sound,", "nhiệt + âm thanh,", "start") + tx(250, 124, "dissipated", "bị tiêu tán", "start"));

  var figLamps = svg("0 0 300 120",
    tx(10, 26, "lamp A", "đèn A") + "<rect x=\"60\" y=\"14\" width=\"30\" height=\"16\" fill=\"#ffe680\"/><rect x=\"90\" y=\"14\" width=\"170\" height=\"16\" fill=\"" + C_HEAT + "\"/>" +
    tx(75, 45, "15% light", "15% ánh sáng", "middle", " font-size=\"8\"") + tx(175, 45, "85% wasted as heat", "85% hao phí thành nhiệt", "middle", " font-size=\"8\"") +
    tx(10, 76, "lamp B", "đèn B") + "<rect x=\"60\" y=\"64\" width=\"100\" height=\"16\" fill=\"#ffe680\"/><rect x=\"160\" y=\"64\" width=\"100\" height=\"16\" fill=\"" + C_HEAT + "\"/>" +
    tx(110, 95, "50% light", "50% ánh sáng", "middle", " font-size=\"8\"") + tx(210, 95, "50% wasted as heat", "50% hao phí thành nhiệt", "middle", " font-size=\"8\"") +
    tx(150, 115, "same brightness, very different waste", "sáng như nhau, hao phí rất khác nhau", "middle", " font-style=\"italic\""));

  var figPotFire = svg("0 0 390 172",
    "<path d=\"M60 150 L120 120 L180 150 Z\" fill=\"#d9822b\"/><path d=\"M85 150 L120 105 L155 150 Z\" fill=\"#f5b82e\"/>" +
    "<ellipse cx=\"50\" cy=\"152\" rx=\"18\" ry=\"10\" fill=\"#aaa\" " + INK + " stroke-width=\"0.6\"/><ellipse cx=\"190\" cy=\"152\" rx=\"18\" ry=\"10\" fill=\"#aaa\" " + INK + " stroke-width=\"0.6\"/>" +
    rect(85, 60, 70, 45, "#9aa3ad", " rx=\"5\"") + "<rect x=\"89\" y=\"64\" width=\"62\" height=\"14\" fill=\"" + SEA + "\"/>" +
    "<path d=\"M105 55 q-6 -10 0 -20 q6 -10 0 -20 M130 55 q-6 -10 0 -20 q6 -10 0 -20\" fill=\"none\" stroke=\"#999\" stroke-width=\"1.2\"/>" +
    lab(120, 72, 200, 72, "useful: heats the water", "có ích: làm nóng nước") +
    lab(132, 25, 200, 22, "wasted: escapes in the steam", "hao phí: thoát theo hơi nước") +
    lab(155, 92, 200, 96, "wasted: heats the metal pot", "hao phí: làm nóng nồi kim loại") +
    lab(160, 118, 200, 118, "wasted: heats the air, gives light", "hao phí: làm nóng không khí, phát sáng") +
    lab(205, 152, 210, 142, "wasted: heats the rocks", "hao phí: làm nóng đá") +
    tx(70, 168, "chemical (wood) → thermal by burning", "hoá năng (củi) → nhiệt năng nhờ đốt cháy", "middle", " font-size=\"8\""));

  var figTempGraphs = (function () {
    function panel(dx, dy, n, path) {
      return "<g transform=\"translate(" + dx + "," + dy + ")\">" +
        "<line x1=\"20\" y1=\"55\" x2=\"120\" y2=\"55\" " + INK + " stroke-width=\"0.8\"/><line x1=\"20\" y1=\"55\" x2=\"20\" y2=\"5\" " + INK + " stroke-width=\"0.8\"/>" +
        "<path d=\"" + path + "\" fill=\"none\" stroke=\"" + RED + "\" stroke-width=\"1.4\"/>" +
        tx(10, 12, String(n), String(n), "middle", " font-weight=\"bold\"") +
        tx(70, 66, "distance", "khoảng cách", "middle", " font-size=\"8\"") + tx(16, 32, "temp", "nhiệt độ", "end", " font-size=\"7\"") + "</g>";
    }
    return svg("0 0 300 160",
      panel(0, 5, 1, "M20 8 L115 55") + panel(150, 5, 2, "M20 15 L118 15") +
      panel(0, 85, 3, "M22 8 Q30 52 115 54") + panel(150, 85, 4, "M20 8 Q100 8 112 55"));
  })();

  var figJoule = svg("-50 0 345 190",
    rect(20, 168, 180, 12, "#b55", "") +
    rect(40, 30, 8, 138, GREY) + rect(40, 30, 150, 6, GREY) +
    rect(70, 110, 70, 58, "#eef6fb") + "<rect x=\"71\" y=\"122\" width=\"68\" height=\"45\" fill=\"" + SEA + "\" opacity=\"0.5\"/>" +
    rect(101, 40, 8, 70, "#8a6d3b") + rect(88, 130, 34, 18, "#555") +
    "<line x1=\"80\" y1=\"75\" x2=\"80\" y2=\"155\" stroke=\"#c33\" stroke-width=\"1.6\"/>" +
    "<line x1=\"109\" y1=\"55\" x2=\"225\" y2=\"55\" " + INK + " stroke-width=\"0.8\"/>" + circ(232, 62, 9, "#ccc") + circ(232, 62, 2.5, "#333") +
    "<line x1=\"241\" y1=\"62\" x2=\"241\" y2=\"120\" " + INK + " stroke-width=\"0.8\"/>" + rect(230, 120, 22, 10, "#777") +
    rect(262, 60, 6, 120, "#eee") + arrow(255, 130, 255, 160, RED, 1.2) +
    lab(170, 55, 175, 68, "string", "sợi dây", "below") +
    lab(232, 53, 260, 45, "pulley", "ròng rọc") +
    lab(252, 125, 272, 120, "mass", "quả nặng") +
    lab(268, 160, 278, 175, "ruler", "thước", "below") +
    lab(80, 100, 22, 95, "thermometer", "nhiệt kế", "end") +
    lab(75, 140, 22, 128, "water", "nước", "end") +
    lab(90, 145, 22, 150, "paddle", "cánh khuấy", "end") +
    lab(105, 80, 150, 85, "wood turns", "trục gỗ quay"));

  S["3.7"] = {
    skip: [],
    defs: {
      "useful": { en: "doing the job we want, e.g. the light from a lamp", vi: "làm đúng việc ta muốn, ví dụ ánh sáng của đèn" },
      "wasted energy": { en: "energy that is changed into a form we do not want, e.g. heat from a lamp", vi: "năng lượng bị chuyển thành dạng ta không muốn, ví dụ nhiệt của bóng đèn" },
      "dissipated": { en: "spread out into the surroundings, where it is no longer any use", vi: "bị toả ra môi trường xung quanh, nơi nó không còn dùng được nữa" },
      "recovered": { en: "gathered back so it can be used again", vi: "được gom lại để dùng lại" }
    },
    blocks: [
      { h: { en: "Useful and wasted energy", vi: "Năng lượng có ích và năng lượng hao phí" } },
      { key: { en: "Whenever energy is changed or transferred, ==part is useful and part is wasted==.",
               vi: "Mỗi khi năng lượng chuyển hoá hay truyền đi, ==một phần có ích và một phần bị hao phí==." }, ideas: [0] },
      { pts: [
        { en: "Every time you use energy to make something happen, it is transferred or changed.",
          vi: "Mỗi lần em dùng năng lượng để làm việc gì, năng lượng được truyền đi hoặc chuyển hoá." },
        { en: "Some of it is **useful**, but some of it is wasted.",
          vi: "Một phần là **có ích (useful)**, nhưng một phần bị hao phí." },
        { en: "Think about burning wood to cook, walking upstairs, cycling on a flat road: where does the energy come from, and what useful energy does it become?",
          vi: "Hãy nghĩ về đốt củi nấu ăn, đi lên cầu thang, đạp xe trên đường bằng: năng lượng đến từ đâu, và nó thành năng lượng có ích nào?" }
      ], ideas: [0] },
      { pts: [
        { en: "A motorcycle engine uses the chemical energy stored in petrol.",
          vi: "Động cơ xe máy dùng hoá năng dự trữ trong xăng." },
        { en: "It changes some into useful kinetic energy that moves the motorcycle and rider.",
          vi: "Nó đổi một phần thành động năng có ích làm xe và người lái chuyển động." },
        { en: "But some chemical energy also becomes thermal energy and sound energy.",
          vi: "Nhưng một phần hoá năng cũng thành nhiệt năng và năng lượng âm." }
      ], ideas: [1] },
      { pts: [
        { en: "Only about ¼, or ==25%==, of the fuel's chemical energy moves the motorcycle.",
          vi: "Chỉ khoảng ¼, tức ==25%==, hoá năng của nhiên liệu làm xe chuyển động." },
        { en: "The other ¾, or 75%, is **wasted energy**.",
          vi: "¾ còn lại, tức 75%, là **năng lượng hao phí (wasted energy)**." }
      ], ideas: [2] },
      { fig: { svg: figSankey, caption: { en: "Where a motorcycle's energy goes (band widths match the percentages)", vi: "Năng lượng của xe máy đi đâu (độ rộng dải tỉ lệ với phần trăm)" }, wide: true } },
      { pts: [
        { en: "Wasted energy is **dissipated**: it spreads out where there is no use for it.",
          vi: "Năng lượng hao phí bị **tiêu tán (dissipated)**: nó lan ra nơi không dùng được." },
        { en: "It ==cannot be **recovered**==: you cannot gather heat or sound back into one place to store, change or transfer again.",
          vi: "Nó ==không thể **thu hồi (recovered)**==: không thể gom nhiệt hay âm thanh về một chỗ để dự trữ, chuyển hoá hay truyền đi lần nữa." }
      ], ideas: [3] },
      { pts: [
        { en: "Two lamps, A and B, are equally bright. Both change electrical energy into light.",
          vi: "Hai bóng đèn A và B sáng như nhau. Cả hai đều đổi điện năng thành ánh sáng." },
        { en: "Lamp A turns only about 15% of the electrical energy into light; ==85% is dissipated as heat==.",
          vi: "Đèn A chỉ đổi khoảng 15% điện năng thành ánh sáng; ==85% tiêu tán thành nhiệt==." },
        { en: "Lamp B turns about 50% into light; the other 50% is dissipated as heat.",
          vi: "Đèn B đổi khoảng 50% thành ánh sáng; 50% còn lại tiêu tán thành nhiệt." }
      ], ideas: [4] },
      { fig: { svg: figLamps, caption: { en: "Two equally bright lamps", vi: "Hai bóng đèn sáng như nhau" } } },
      { pts: [
        { en: "Every time energy is changed or transferred, ==some thermal energy is wasted== and dissipated.",
          vi: "Mỗi lần năng lượng chuyển hoá hay truyền đi, ==luôn có một phần nhiệt năng hao phí== và tiêu tán." },
        { en: "This happens even when heat is what you want to make.",
          vi: "Điều này xảy ra ngay cả khi thứ ta muốn tạo ra chính là nhiệt." }
      ], ideas: [5] },
      { pts: [
        { en: "Heating water on a wood fire: burning changes the wood's chemical energy into thermal energy, which heats the water.",
          vi: "Đun nước trên bếp củi: đốt cháy đổi hoá năng của củi thành nhiệt năng, làm nóng nước." },
        { en: "But heat also warms the rocks, the metal pot and the air; some escapes in the steam, and the fire gives out light.",
          vi: "Nhưng nhiệt cũng làm nóng đá, nồi kim loại và không khí; một phần thoát theo hơi nước, và lửa còn phát ra ánh sáng." },
        { en: "All of this is wasted energy, dissipated and lost for good.",
          vi: "Tất cả đều là năng lượng hao phí, bị tiêu tán và mất hẳn." },
        { en: "Whatever uses an energy change or transfer, ==some energy is always dissipated==.",
          vi: "Bất cứ thứ gì dùng sự chuyển hoá hay truyền năng lượng, ==luôn có một phần năng lượng bị tiêu tán==." }
      ], ideas: [6] },
      { fig: { svg: figPotFire, caption: { en: "Heating water on a fire: one useful part, many wasted parts", vi: "Đun nước trên lửa: một phần có ích, nhiều phần hao phí" } } },
      { pts: [
        { en: "Dissipated energy spreads out and becomes less useful.",
          vi: "Năng lượng tiêu tán lan ra và kém hữu ích hơn." },
        { en: "Moving away from a hot object you feel less heat: the temperature falls as the distance grows.",
          vi: "Đi xa khỏi vật nóng, em thấy bớt nóng: nhiệt độ giảm khi khoảng cách tăng." }
      ], ideas: [7] },
      { fig: { svg: figTempGraphs, caption: { en: "Which graph shows temperature against distance from a hot object?", vi: "Đồ thị nào biểu diễn nhiệt độ theo khoảng cách tới vật nóng?" } } },
      { q: [
        { en: "Which describes dissipated energy: spreads out and becomes less useful; becomes more useful; can be used later; is not useful but can be stored?",
          vi: "Câu nào mô tả năng lượng tiêu tán: lan ra và kém hữu ích hơn; trở nên hữu ích hơn; dùng được sau này; không có ích nhưng dự trữ được?" },
        { en: "Which of these can be dissipated: chemical, thermal, light, sound, elastic? Choose all that are correct.",
          vi: "Dạng nào có thể bị tiêu tán: hoá năng, nhiệt năng, ánh sáng, âm thanh, đàn hồi? Chọn tất cả câu đúng." },
        { en: "List the energy changes as useful or wasted for: electricity in a lamp; petrol in a car engine; electricity in a motor.",
          vi: "Liệt kê các chuyển hoá năng lượng, ghi rõ có ích hay hao phí, khi: dùng điện cho đèn; dùng xăng cho động cơ ô tô; dùng điện cho động cơ điện." },
        { en: "Which of the four graphs shows how temperature changes as you move away from a hot object? Explain how you chose.",
          vi: "Đồ thị nào trong bốn đồ thị cho thấy nhiệt độ thay đổi khi em đi xa vật nóng? Giải thích vì sao em chọn." }
      ] },

      { h: { en: "Activity: Ripple tanks", vi: "Hoạt động: Khay tạo sóng" } },
      { key: { en: "A wave in a tray runs back and forth ==until its energy has dissipated==.",
               vi: "Sóng trong khay chạy qua lại ==cho tới khi năng lượng của nó tiêu tán hết==." }, ideas: [8] },
      { pts: [
        { en: "In groups you need a waterproof tray about 40 cm × 20 cm × 5 cm, water and a ruler.",
          vi: "Theo nhóm, cần một khay không thấm nước khoảng 40 cm × 20 cm × 5 cm, nước và thước kẻ." },
        { en: "Fill to about 1 cm deep. Lift a short edge a little and drop it: a wave starts there and moves to the other end.",
          vi: "Đổ nước sâu khoảng 1 cm. Nâng nhẹ một cạnh ngắn rồi thả: sóng bắt đầu ở đó và chạy về đầu kia." },
        { en: "Count how many times it crosses the tray before it fades. Try other depths, and dropping a long edge.",
          vi: "Đếm số lần sóng chạy qua khay trước khi tắt. Thử độ sâu khác, và thử thả cạnh dài." },
        { en: "The moving wave stores kinetic energy; as it travels, ==its energy dissipates==.",
          vi: "Sóng chuyển động mang động năng; khi lan đi, ==năng lượng của nó tiêu tán dần==." }
      ], ideas: [8] },
      { q: [
        { en: "State one variable to keep the same when you change the wave's direction.",
          vi: "Nêu một biến phải giữ nguyên khi em đổi hướng của sóng." },
        { en: "Which way – along or across the tray – does the wave travel the longest total distance?",
          vi: "Theo chiều nào – dọc hay ngang khay – sóng đi được tổng quãng đường dài nhất?" },
        { en: "Name the energy stored by the wave as it moves. Then finish: 'As the wave travels, the energy in the wave …' (stays the same / dissipates / increases / goes slower).",
          vi: "Nêu dạng năng lượng mà sóng mang khi chuyển động. Rồi hoàn thành: “Khi sóng lan đi, năng lượng của sóng …” (giữ nguyên / tiêu tán / tăng lên / chậm lại)." }
      ] },

      { h: { en: "Think like a scientist: Energy dissipation", vi: "Tư duy như nhà khoa học: Sự tiêu tán năng lượng" } },
      { key: { en: "A cup of hot tea cools down as its ==thermal energy dissipates== into the surroundings.",
               vi: "Cốc trà nóng nguội dần vì ==nhiệt năng của nó tiêu tán== ra xung quanh." }, ideas: [9, 10] },
      { pts: [
        { en: "You need: very hot tea in a cup, a thermometer, a plastic spoon, a timer or clock with a second hand.",
          vi: "Cần: một cốc trà rất nóng, nhiệt kế, thìa nhựa, đồng hồ bấm giờ hoặc đồng hồ có kim giây." },
        { en: "Safety: ==take care not to scald yourself== with the hot tea.",
          vi: "An toàn: ==cẩn thận kẻo bị bỏng== vì trà nóng." },
        { en: "As a class, take turns to measure the temperature every minute. Stir first – with the spoon, not the thermometer.",
          vi: "Cả lớp lần lượt đo nhiệt độ mỗi phút. Khuấy trước khi đo – bằng thìa, không bằng nhiệt kế." },
        { en: "Record each time and temperature where the whole class can see.",
          vi: "Ghi thời gian và nhiệt độ ở nơi cả lớp cùng nhìn thấy." }
      ], ideas: [9] },
      { pts: [
        { en: "On your own, plot a line graph: time along the bottom, temperature up the side. Draw a smooth line.",
          vi: "Tự mình vẽ đồ thị đường: thời gian trên trục ngang, nhiệt độ trên trục đứng. Vẽ đường cong trơn." },
        { en: "The hotter the tea, the more thermal energy it holds – so ==a falling temperature means thermal energy is leaving==.",
          vi: "Trà càng nóng thì chứa càng nhiều nhiệt năng – nên ==nhiệt độ giảm nghĩa là nhiệt năng đang thoát ra==." }
      ], ideas: [10] },
      { q: [
        { en: "Describe the pattern in your graph, using the words 'temperature' and 'time'.",
          vi: "Mô tả quy luật trên đồ thị, dùng các từ “nhiệt độ” và “thời gian”." },
        { en: "Why should you stir the tea before measuring?",
          vi: "Vì sao phải khuấy trà trước khi đo?" },
        { en: "What do the results show about the thermal energy over time? Where could it have gone?",
          vi: "Kết quả cho thấy gì về nhiệt năng theo thời gian? Nó có thể đã đi đâu?" },
        { en: "How could you make the tea cool faster without adding anything, or slower without reheating it or adding hot tea?",
          vi: "Làm sao để trà nguội nhanh hơn mà không cho thêm gì vào, hoặc nguội chậm hơn mà không đun lại hay thêm trà nóng?" },
        { en: "Will the tea keep cooling, or stop cooling? Explain.",
          vi: "Trà sẽ cứ nguội mãi hay sẽ ngừng nguội? Giải thích." }
      ] },

      { h: { en: "Project: Discoveries about energy", vi: "Dự án: Những khám phá về năng lượng" } },
      { key: { en: "In 1845 ==Joule's falling mass warmed water==, showing that energy can be changed.",
               vi: "Năm 1845, ==quả nặng rơi của Joule làm nước ấm lên==, cho thấy năng lượng có thể chuyển hoá." }, ideas: [11] },
      { pts: [
        { en: "James Prescott Joule, born in 1818, wanted to know how things worked and where the energy to make things happen came from.",
          vi: "James Prescott Joule, sinh năm 1818, muốn biết mọi thứ hoạt động thế nào và năng lượng làm mọi việc xảy ra đến từ đâu." },
        { en: "In his 1845 machine, a falling mass pulled a string over a pulley; the string turned a piece of wood.",
          vi: "Trong cỗ máy năm 1845 của ông, quả nặng rơi kéo sợi dây vắt qua ròng rọc; sợi dây làm quay một trục gỗ." },
        { en: "The wood turned a paddle in water – and ==the water's temperature went up==.",
          vi: "Trục gỗ làm cánh khuấy quay trong nước – và ==nhiệt độ của nước tăng lên==." },
        { en: "His ideas challenged what people believed about energy, so at first they were not accepted.",
          vi: "Ý tưởng của ông thách thức những gì người ta tin về năng lượng, nên lúc đầu không được chấp nhận." },
        { en: "Task: present how the machine works using gravitational potential, kinetic, thermal, mass, weight, gravity and height.",
          vi: "Nhiệm vụ: trình bày cách cỗ máy hoạt động, dùng các từ thế năng hấp dẫn, động năng, nhiệt năng, khối lượng, trọng lượng, lực hấp dẫn và độ cao." }
      ], ideas: [11] },
      { fig: { svg: figJoule, photo: {"src": "img/s7/p3-joule.webp", "w": 632, "h": 956, "by": "Gaius Cornelius", "lic": "Public domain", "page": "https://commons.wikimedia.org/wiki/File:Joule's_heat_apparatus.JPG", "labels": [{"en": "wood turns", "vi": "trục gỗ quay", "at": [38, 28], "to": [68, 24]}, {"en": "string", "vi": "sợi dây", "at": [40, 41], "to": [68, 38]}, {"en": "paddle", "vi": "cánh khuấy", "at": [26, 82], "to": [14, 62]}, {"en": "can for the water", "vi": "bình đựng nước", "at": [76, 72], "to": [74, 50]}]}, caption: { en: "Joule's machine (1845)", vi: "Cỗ máy của Joule (1845)" } } },
      { q: [
        { en: "Was all the energy changed the way Joule wanted? If not, where did the wasted energy go?",
          vi: "Có phải mọi năng lượng đều chuyển hoá theo đúng ý Joule? Nếu không, năng lượng hao phí đã đi đâu?" },
        { en: "Why were the old ideas about energy finally rejected and Joule's ideas accepted?",
          vi: "Vì sao những ý tưởng cũ về năng lượng cuối cùng bị bác bỏ và ý tưởng của Joule được chấp nhận?" }
      ] }
    ],
    extend: [
      { src: 0, icon: "♻️", tag: { en: "Big idea", vi: "Ý lớn" },
        q: { en: "Does wasted energy disappear?", vi: "Năng lượng hao phí có biến mất không?" },
        a: { en: "No – energy ==cannot be created or destroyed==, only changed. So useful + wasted always add up to 100% (25% + 75%, 15% + 85%).",
             vi: "Không – năng lượng không tự sinh ra cũng không tự mất đi, chỉ chuyển dạng. Vì vậy có ích + hao phí luôn bằng 100% (25% + 75%, 15% + 85%)." } },
      { src: 1, icon: "🍵", tag: { en: "Your life", vi: "Đời sống" },
        q: { en: "Does hot tea cool at the same rate all the time?", vi: "Trà nóng có nguội đều đặn mãi không?" },
        a: { en: "No: fast at first, then slower, and it ==stops cooling at room temperature==.",
             vi: "Không: lúc đầu nguội nhanh, rồi chậm dần, và thôi nguội khi bằng nhiệt độ phòng." } },
      { src: 2, icon: "💡", tag: { en: "Save energy", vi: "Tiết kiệm" },
        q: { en: "Which lamps waste the least energy today?", vi: "Ngày nay loại đèn nào hao phí ít nhất?" },
        a: { en: "Lamp B in the book is a compact fluorescent lamp. ==LED lamps turn even more electricity into light==, so they save the most.",
             vi: "Đèn B trong sách là đèn compact. Đèn LED đổi được nhiều điện năng thành ánh sáng hơn nữa, nên tiết kiệm nhất." } },
      { src: 3, icon: "📊", tag: { en: "Maths", vi: "Toán" },
        q: { en: "How do we say how good a machine is with energy?", vi: "Làm sao đánh giá máy dùng năng lượng tốt đến đâu?" },
        a: { en: "With efficiency = useful energy ÷ total energy × 100%. The motorcycle is about ==25% efficient==. The joule is named after James Prescott Joule.",
             vi: "Bằng hiệu suất = năng lượng có ích ÷ năng lượng toàn phần × 100%. Xe máy có hiệu suất khoảng 25%. Đơn vị jun được đặt theo tên James Prescott Joule." } },
      { src: 4, icon: "🧥", tag: { en: "Your home", vi: "Trong nhà" },
        q: { en: "How do we slow down heat escaping?", vi: "Làm sao làm chậm nhiệt thoát ra?" },
        a: { en: "With insulators: warm coats, roof insulation, double glazing. A better insulator round a hot cup means a smaller temperature drop. ==Insulate where most heat escapes==.",
             vi: "Bằng vật liệu cách nhiệt: áo ấm, lớp cách nhiệt mái nhà, kính hai lớp. Bọc cốc nóng bằng vật cách nhiệt tốt hơn thì nhiệt độ giảm ít hơn. Cách nhiệt chỗ thoát nhiệt nhiều nhất." } },
      { src: 5, icon: "🧮", tag: { en: "Maths", vi: "Toán" },
        q: { en: "How do you work out a percentage decrease?", vi: "Tính phần trăm giảm thế nào?" },
        a: { en: "(start − end) ÷ start × 100. Water cooling from 80 °C to 60 °C: (80 − 60) ÷ 80 × 100 = ==25%==.",
             vi: "(đầu − cuối) ÷ đầu × 100. Nước nguội từ 80 °C xuống 60 °C: (80 − 60) ÷ 80 × 100 = 25%." } }
    ]
  };

  // ==END-SECTIONS==

  (window.GAME_PAGE = window.GAME_PAGE || []).push({ book: "s7", unit: 3, sections: S });
})();
