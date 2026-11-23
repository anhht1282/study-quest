// 📝 KS3 Biology topic questions (Access Tuition) — part 2: Classification. Format: EXAM_GUIDE.md.
// Retold in our own words with thinking hints (never the answer), links to the lesson idea (0-based index in
// section.learn) or its "Going further" box, and the official mark scheme as model answers / scheme points.
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-bio"; });
  if (!ex) { ex = { id: "ks3-bio", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Sinh học — câu hỏi theo chủ đề", "KS3 Biology — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const TICK = [T("đánh dấu ✓", "tick ✓"), T("để trống", "leave empty")];
  const GROUPS5 = [T("cá (fish)", "fish"), T("lưỡng cư (amphibians)", "amphibians"), T("bò sát (reptiles)", "reptiles"), T("chim (birds)", "birds"), T("thú (mammals)", "mammals")];

  // ---- Redrawn paper material (line drawings, currentColor so they follow the theme) ----
  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const thin = " stroke-width='0.9'";
  const lab = function (x1, y1, x2, y2, s, anchor) {
    return ln(x1, y1, x2, y2, thin) + tx(anchor === "end" ? x1 - 3 : x1 + 3, y1 + 4, s, anchor || "start", 12);
  };
  const SH = " fill='currentColor' fill-opacity='0.18'";
  const DOT = " fill='currentColor' stroke='none'";
  const arrow = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1), r = function (v) { return Math.round(v * 10) / 10; };
    return ln(x1, y1, x2, y2) + "<path d='M" + r(x2 - 8 * Math.cos(a - 0.4)) + "," + r(y2 - 8 * Math.sin(a - 0.4)) + " L" + x2 + "," + y2 + " L" +
      r(x2 - 8 * Math.cos(a + 0.4)) + "," + r(y2 - 8 * Math.sin(a + 0.4)) + "' fill='currentColor'/>";
  };

  // Q3: an otter swimming — long smooth body, small ears, short legs with webbed feet, long thick tail
  const Q3_OTTER = (function () {
    let s = SVG0(340, 110);
    s += "<path d='M40,52 C44,36 70,30 96,38 C140,30 200,34 236,46 C270,52 300,50 330,46 C300,60 270,66 236,64 C200,74 140,74 100,68 C76,72 48,68 40,52 Z'" + SH + "/>";
    s += "<circle cx='58' cy='46' r='2.4'" + DOT + "/><path d='M74,36 q4,-8 8,0'/><circle cx='42' cy='54' r='2'" + DOT + "/>";
    s += ln(44, 56, 30, 52, thin) + ln(44, 58, 30, 60, thin);
    [[96, 70, 86, 90], [210, 70, 228, 92]].forEach(function (l) {
      s += ln(l[0], l[1], l[2], l[3], " stroke-width='3'");
      // a webbed foot: three toes spread like a fan with skin between them
      const x = l[2], y = l[3];
      s += "<path d='M" + x + "," + y + " L" + (x - 13) + "," + (y + 11) + " Q" + (x - 6) + "," + (y + 10) + " " + x + "," + (y + 15) +
        " Q" + (x + 6) + "," + (y + 10) + " " + (x + 13) + "," + (y + 11) + " Z'" + SH + "/>";
      s += ln(x, y, x - 13, y + 11, thin) + ln(x, y, x, y + 15, thin) + ln(x, y, x + 13, y + 11, thin);
    });
    return s + "</svg>";
  })();
  // Q3(e): the food-web frame: four empty boxes and 'otters' already filled in
  const Q3_WEB = (function () {
    let s = SVG0(360, 150);
    const box = function (x, y, l) { return "<rect x='" + x + "' y='" + y + "' width='62' height='34' stroke-width='1.2'/>" + tx(x + 31, y + 22, l, "middle", 12, !!l); };
    s += box(4, 58, "1") + box(98, 58, "2") + box(196, 8, "3") + box(196, 108, "4") + box(292, 58, "otters");
    s += arrow(66, 75, 96, 75) + arrow(160, 66, 194, 32) + arrow(160, 84, 194, 118) + arrow(258, 32, 292, 64) + arrow(258, 118, 292, 86);
    return s + "</svg>";
  })();

  // Q4: body temperature of a cat and a lizard at three room temperatures
  const Q4_GRAPH = (function () {
    let s = SVG0(340, 220);
    const X0 = 70, Y0 = 180, kx = 8, ky = 3.8;
    const px = function (v) { return X0 + v * kx; }, py = function (v) { return Math.round((Y0 - v * ky) * 10) / 10; };
    s += arrow(X0, Y0, X0 + 270, Y0) + arrow(X0, Y0, X0, 14);
    [0, 10, 20, 30].forEach(function (v) { s += ln(px(v), Y0, px(v), Y0 + 5) + tx(px(v), Y0 + 18, v, "middle", 11); });
    [0, 10, 20, 30, 40].forEach(function (v) { s += ln(X0 - 5, py(v), X0, py(v)) + tx(X0 - 8, py(v) + 4, v, "end", 11); });
    s += ln(px(10), py(38), px(30), py(38)) + [10, 20, 30].map(function (v) { return "<circle cx='" + px(v) + "' cy='" + py(38) + "' r='2.5'" + DOT + "/>"; }).join("");
    s += ln(px(10), py(10), px(30), py(28)) + [[10, 10], [20, 19], [30, 28]].map(function (p) { return "<circle cx='" + px(p[0]) + "' cy='" + py(p[1]) + "' r='2.5'" + DOT + "/>"; }).join("");
    s += tx(px(20), py(38) - 8, "cat", "middle", 12, true) + tx(px(14), py(10) + 16, "lizard", "middle", 12, true);
    s += tx(X0 + 130, Y0 + 36, "room temperature in °C", "middle", 11);
    s += "<text x='18' y='100' fill='currentColor' stroke='none' font-size='11' text-anchor='middle' transform='rotate(-90 18 100)'>body temperature in °C</text>";
    return s + "</svg>";
  })();

  // Q5: a head louse (20 × actual size): small head with antennae and eyes, segmented body, six legs ending in hooks
  const Q5_LOUSE = (function () {
    let s = SVG0(320, 220);
    s += "<ellipse cx='160' cy='40' rx='16' ry='14'" + SH + "/>";
    s += "<path d='M148,30 q-14,-12 -22,-10 M172,30 q14,-12 22,-10'/>";
    s += "<circle cx='147' cy='40' r='2.5'" + DOT + "/><circle cx='173' cy='40' r='2.5'" + DOT + "/>";
    s += "<ellipse cx='160' cy='74' rx='22' ry='18'" + SH + "/>";
    s += "<ellipse cx='160' cy='140' rx='36' ry='52'" + SH + "/>";
    for (let y = 104; y <= 178; y += 12) s += ln(130, y, 190, y, thin);
    [[62, -1], [74, -1], [86, -1], [62, 1], [74, 1], [86, 1]].forEach(function (l) {
      const x0 = 160 + l[1] * 20, x1 = 160 + l[1] * 48, y1 = l[0] + (l[0] - 74) * 0.6 + 4;
      s += "<path d='M" + x0 + "," + l[0] + " L" + x1 + "," + y1 + " L" + (x1 + l[1] * 8) + "," + (y1 - 6) + " q" + (l[1] * 4) + ",-6 " + (-l[1] * 2) + ",-8'/>";
    });
    s += lab(96, 30, 145, 39, "eye", "end") + lab(224, 18, 192, 20, "antenna") + lab(240, 70, 218, 70, "claw") + lab(84, 150, 124, 150, "abdomen", "end");
    s += tx(310, 214, "20 × actual size", "end", 10);
    return s + "</svg>";
  })();

  // Q6: four animals A–D from different groups
  const Q6_ANIMALS = (function () {
    let s = SVG0(360, 260);
    // A: an insect with two wings, six legs, antennae
    s += "<circle cx='90' cy='30' r='7'" + SH + "/><ellipse cx='90' cy='50' rx='9' ry='12'" + SH + "/><ellipse cx='90' cy='82' rx='8' ry='20'" + SH + "/>";
    s += "<path d='M86,24 q-8,-14 -18,-14 M94,24 q8,-14 18,-14'/>";
    s += "<ellipse cx='60' cy='60' rx='30' ry='9' transform='rotate(20 60 60)'/><ellipse cx='120' cy='60' rx='30' ry='9' transform='rotate(-20 120 60)'/>";
    [44, 50, 56].forEach(function (y, i) { s += "<path d='M82," + y + " l-18," + (6 + i * 6) + " l-6,10 M98," + y + " l18," + (6 + i * 6) + " l6,10'/>"; });
    s += tx(90, 124, "A", "middle", 14, true);
    // B: a frog sitting, facing right: rounded body, big folded back leg, front leg, bulging eye, wide mouth
    s += "<path d='M200,96 C196,70 226,48 262,50 C286,52 304,62 306,74 C306,84 292,88 280,88 C268,100 236,104 200,96 Z'" + SH + "/>";
    s += "<path d='M296,78 L306,76'/><circle cx='286' cy='56' r='7'/><circle cx='287' cy='56' r='2.5'" + DOT + "/>";
    s += "<path d='M214,92 C200,70 240,64 246,86 C250,98 236,104 222,104 L196,110 L214,112' stroke-width='1.6'" + SH + "/>";
    s += "<path d='M276,88 L280,108 L270,112 M280,108 L290,112'/>";
    [[236, 64], [250, 74], [268, 66], [224, 80]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='3'" + DOT + "/>"; });
    s += tx(260, 124, "B", "middle", 14, true);
    // C: a snail — spiral shell on a long soft foot with tentacles
    s += "<path d='M20,232 L150,232 C160,232 162,220 150,218 L40,218 Z'" + SH + "/>";
    s += "<circle cx='80' cy='190' r='30'/><path d='M80,190 m-6,0 a6,6 0 1,1 12,0 a12,12 0 1,1 -24,0 a18,18 0 1,1 36,0'/>";
    s += "<path d='M150,220 l12,-22 M146,220 l6,-24'/><circle cx='162' cy='197' r='2'" + DOT + "/>";
    s += tx(90, 254, "C", "middle", 14, true);
    // D: a snake, coiled and patterned
    s += "<path d='M200,232 C190,200 240,186 260,206 C280,226 320,224 320,196 C320,170 290,160 270,172' stroke-width='9' stroke-opacity='0.35'/>";
    s += "<path d='M200,232 C190,200 240,186 260,206 C280,226 320,224 320,196 C320,170 290,160 270,172'/>";
    s += "<ellipse cx='264' cy='176' rx='10' ry='7'" + SH + "/><circle cx='260' cy='173' r='1.6'" + DOT + "/><path d='M254,180 l-8,3 l3,-4'/>";
    s += tx(270, 254, "D", "middle", 14, true);
    return s + "</svg>";
  })();

  ex.parts.push({ id: "classification", order: 2, title: T("Phân loại sinh vật", "Classification"),
    paper: T("Bỏ câu 4(a) phần giải thích thân nhiệt (chỉ giữ phần đọc đồ thị), câu 9 (dinh dưỡng trong sữa, máu, kháng thể) và 10(d) (theo dõi cá voi bằng vệ tinh): ngoài chương trình lớp 7.",
      "Skipped the body-temperature theory behind 4(a) (only the graph reading is kept), question 9 (nutrients in milk, blood, antibodies) and 10(d) (satellite tracking of whales): beyond Stage 7."),
    questions: [
    // ---------------- Q1 ----------------
    { id: "CLSQ1", topic: T("Tám con vật: có xương sống hay không? (vertebrate)", "Eight animals: vertebrate or not?"), stimShows: true,
      stim: [TXT("Đề vẽ tám con vật, mỗi con có ghi tên: sparrow (chim sẻ), cat (mèo), dragonfly (chuồn chuồn), housefly (ruồi nhà), lizard (thằn lằn), squirrel (sóc), snake (rắn), hawk (diều hâu).",
        "The paper shows drawings of eight animals, each with its name: sparrow, cat, dragonfly, housefly, lizard, squirrel, snake, hawk.")], items: [
      { id: "a", marks: 2, distinct: true, ask: T("(a) Hai con vật nào không có xương sống?", "(a) Which two animals do not have a backbone?"),
        groups: [["dragonfly", "dragonflies", "chuồn chuồn", "con chuồn chuồn"], ["housefly", "houseflies", "fly", "ruồi", "ruồi nhà", "con ruồi"]],
        fields: [txt(T("con vật 1", "animal 1"), "dragonfly", ["dragonflies", "chuồn chuồn", "con chuồn chuồn", "housefly", "houseflies", "fly", "ruồi", "ruồi nhà", "con ruồi"]),
          txt(T("con vật 2", "animal 2"), "housefly", ["houseflies", "fly", "ruồi", "ruồi nhà", "con ruồi", "dragonfly", "dragonflies", "chuồn chuồn", "con chuồn chuồn"])],
        think: [T("Con vật có xương sống có bộ xương bên trong. Con nào trong tám con có sáu chân, cánh mỏng và vỏ cứng bên ngoài?", "Animals with a backbone have a skeleton inside. Which of the eight have six legs, thin see-through wings and a hard outer case?"),
          T("Đọc ý về động vật không xương sống ở Mở rộng 4.4.", "Read the point about invertebrates in Going further 4.4.")],
        links: [X(4, "4.4"), L(4, "4.4", 9)],
        answer: A("Chuồn chuồn (dragonfly) và ruồi nhà (housefly).", "The dragonfly and the housefly.",
          "Mở rộng 4.4: động vật không có xương sống là động vật không xương sống; côn trùng có 6 chân, cơ thể 3 phần, nhiều loài có cánh. Chuồn chuồn và ruồi nhà là côn trùng; sáu con còn lại thuộc các lớp có xương sống (chim, thú, bò sát).",
          "Going further 4.4: animals without a backbone are invertebrates; insects have 6 legs, a body in 3 parts and often wings. The dragonfly and housefly are insects; the other six belong to vertebrate classes (birds, mammals, reptiles).") },
      { id: "b", marks: 1, distinct: true, ask: T("(b) Kể tên hai con thú (mammals) trong hình.", "(b) Name two mammals in the drawings."),
        groups: [["cat", "cats", "mèo", "con mèo"], ["squirrel", "squirrels", "sóc", "con sóc"]],
        fields: [txt(T("con 1", "animal 1"), "cat", ["cats", "mèo", "con mèo", "squirrel", "squirrels", "sóc", "con sóc"]),
          txt(T("con 2", "animal 2"), "squirrel", ["squirrels", "sóc", "con sóc", "cat", "cats", "mèo", "con mèo"])],
        think: [T("Thú có lông mao và nuôi con bằng sữa (Mở rộng 4.4). Con nào trong tám con có bộ lông mềm, rậm chứ không phải lông vũ hay vảy?", "Mammals have fur and feed their young on milk (Going further 4.4). Which of the eight are furry, not feathered or scaly?")],
        links: [X(4, "4.4")],
        answer: A("Mèo (cat) và sóc (squirrel).", "The cat and the squirrel.",
          "Mở rộng 4.4: thú có lông mao hoặc tóc và nuôi con bằng sữa. Mèo và sóc có lông mao; chim sẻ, diều hâu có lông vũ; thằn lằn, rắn có vảy.",
          "Going further 4.4: mammals have fur or hair and feed their young on milk. The cat and the squirrel have fur; the sparrow and hawk have feathers; the lizard and snake have scales.") },
      { id: "c1", marks: 1, distinct: true, ask: T("(c)(i) Kể tên hai con bò sát (reptiles) trong hình.", "(c)(i) Name two reptiles in the drawings."),
        groups: [["lizard", "lizards", "thằn lằn", "con thằn lằn"], ["snake", "snakes", "rắn", "con rắn"]],
        fields: [txt(T("con 1", "animal 1"), "lizard", ["lizards", "thằn lằn", "con thằn lằn", "snake", "snakes", "rắn", "con rắn"]),
          txt(T("con 2", "animal 2"), "snake", ["snakes", "rắn", "con rắn", "lizard", "lizards", "thằn lằn", "con thằn lằn"])],
        think: [T("Bò sát có da khô phủ vảy (Mở rộng 4.4). Có một loài bò sát không có chân – em có nhận ra không?", "Reptiles have dry, scaly skin (Going further 4.4). One kind of reptile has no legs at all – can you spot it?")],
        links: [X(4, "4.4")],
        answer: A("Thằn lằn (lizard) và rắn (snake).", "The lizard and the snake.",
          "Mở rộng 4.4: bò sát (ví dụ thằn lằn) có da khô phủ vảy, đa số có chân – riêng rắn là bò sát không có chân. Cả hai con trong hình đều có da vảy.",
          "Going further 4.4: reptiles (e.g. lizards) have dry, scaly skin and most have legs – snakes are reptiles without legs. Both animals in the drawings have scaly skin.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Nhìn hình, nêu một đặc điểm mà mọi con bò sát đều có.", "(c)(ii) From the drawings, give one feature that all reptiles have."),
        think: [T("Đặc điểm phải chỉ riêng bò sát mới có – «có đuôi» hay «có mắt» thì nhiều con khác cũng có.", "It must be special to reptiles – 'a tail' or 'eyes' are shared by many other animals."),
          T("Nhìn kĩ bề mặt da của hai con trong hình.", "Look closely at the surface of the skin of both animals.")],
        links: [X(4, "4.4")],
        answer: A("Da khô phủ vảy (cũng đúng: đẻ trứng vỏ dai).", "Dry, scaly skin (also right: they lay eggs with leathery shells).",
          "Mở rộng 4.4: bò sát có da khô, có vảy và đẻ trứng có vỏ dai. Trong hình nhìn thấy được lớp vảy trên da cả thằn lằn và rắn. («Máu lạnh», «có đuôi» không đủ điểm vì không phải riêng bò sát.)",
          "Going further 4.4: reptiles have dry, scaly skin and lay eggs with leathery shells. In the drawings you can see the scales on both the lizard and the snake. ('Cold-blooded' or 'a tail' are not enough – other animals share them.)"),
        scheme: [P("có vảy / da vảy khô", "(dry) scales / scaly skin", ["scale", "scaly", "leathery", "vảy", "vẩy", "vỏ dai"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "CLSQ2", topic: T("Dấu vết một con vật cổ trong đá", "Remains of an ancient animal in a rock"),
      stim: [TXT("Đề vẽ phần còn lại của một sinh vật tìm thấy trong đá: thấy bộ xương, hai cánh có in dấu những chiếc lông dài, đầu có hàm giống mỏ, chân có ngón và một đuôi xương dài cũng có lông dọc hai bên.",
        "The paper shows the remains of an animal found in a rock: you can see a skeleton, two wings with prints of long feathers, a head with a beak-like jaw, clawed feet and a long bony tail with feathers along it.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Một số nhà khoa học cho rằng con vật này là chim. Nêu một đặc điểm của nó gợi ý điều đó.", "(a)(i) Some scientists think the animal was a bird. Give one feature that suggests this."),
        think: [T("Mở rộng 4.4: lớp chim có ba đặc điểm dễ thấy. Con vật trong đá có cái nào?", "Going further 4.4: birds have three easy-to-see features. Which does the animal in the rock show?"),
          T("«Nó bay được» chưa đủ: em không thấy nó bay, em chỉ thấy dấu vết của nó.", "'It could fly' is not enough: you cannot see it fly, only its remains.")],
        links: [X(4, "4.4")],
        answer: A("Nó có lông vũ (cũng đúng: có cánh, có mỏ, xương rỗng/mảnh).", "It has feathers (also right: wings, a beak, thin or hollow bones).",
          "Mở rộng 4.4: chim có lông vũ, cánh và mỏ. Dấu vết trong đá cho thấy cánh với dấu lông dài – đặc điểm của chim.",
          "Going further 4.4: birds have feathers, wings and a beak. The remains show wings with the prints of long feathers – features of a bird."),
        scheme: [P("lông vũ / cánh / mỏ / xương rỗng", "feathers / wings / beak / hollow bones", ["feather", "wing", "beak", "hollow", "lông vũ", "lông", "cánh", "mỏ", "xương rỗng"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Một số nhà khoa học khác cho rằng nó là bò sát. Da bò sát được phủ bởi gì?", "(a)(ii) Other scientists think it was a reptile. What are reptile skins covered with?"),
        think: [T("Sờ vào da một con thằn lằn hay con rắn, em sẽ thấy những mảnh nhỏ cứng xếp chồng lên nhau. Chúng gọi là gì?", "If you touch a lizard or a snake you feel small hard plates overlapping. What are they called?")],
        links: [X(4, "4.4")],
        answer: A("Vảy.", "Scales.", "Mở rộng 4.4: bò sát (ví dụ thằn lằn) có da khô, phủ vảy.", "Going further 4.4: reptiles (e.g. lizards) have dry, scaly skin."),
        scheme: [P("vảy", "scales", ["scale", "scaly", "vảy", "vẩy"])] },
      { id: "b", marks: 1, stim: [TXT("Con vật sống cách đây hàng triệu năm. Từ phần còn lại, các nhà khoa học vẽ hình con vật khi còn sống: một con vật đứng hai chân, phủ lông vũ, có cánh, đuôi dài và hàm có răng.",
          "The animal lived millions of years ago. From the remains, scientists drew what they think it looked like alive: a two-legged animal covered in feathers, with wings, a long tail and a jaw with teeth.")],
        ask: T("(b) Vì sao các nhà khoa học không thể chắc chắn con vật trông đúng như hình vẽ, với bằng chứng (evidence) họ có?", "(b) Why can scientists not be certain the animal looked like their drawing, with the evidence they have?"),
        think: [T("Trong đá còn lại những phần nào của con vật? Phần nào thì không bao giờ còn (da, thịt, màu sắc)?", "Which parts of the animal are left in the rock? Which parts never last (skin, flesh, colours)?"),
          T("Có thể đi xem một con như thế còn sống ngày nay không?", "Can anyone go and look at a living one today?")],
        links: [X(4, "4.4"), L(4, "4.5", 9)],
        answer: A("Chỉ còn lại xương và dấu in của lông – thịt, da, màu sắc không còn; con vật đã tuyệt chủng nên không ai nhìn thấy nó còn sống. (Chỉ có ít bằng chứng.)",
          "Only the bones and prints of feathers are left – the flesh, skin and colours are gone; the animal is extinct, so nobody has seen a live one. (There is not enough evidence.)",
          "Mở rộng 4.4: màu sắc và phần mềm hiếm khi còn lại, nên hình vẽ con vật lúc sống chỉ là phỏng đoán. Bài 4.5, ý 10: các nhà sinh học đôi khi bất đồng về cách xếp loại sinh vật – ở đây bằng chứng còn quá ít, nên có người cho là chim, có người cho là bò sát. («Họ không biết màu nó» chưa đủ điểm.)",
          "Going further 4.4: colours and soft parts are rarely kept, so a drawing of the living animal is partly a guess. Lesson 4.5, idea 10: biologists sometimes disagree about how to classify organisms – here there is so little evidence that some say bird and some say reptile. ('They don't know its colour' is not enough.)"),
        scheme: [P("chỉ còn xương / dấu in; thịt, da không còn / không đủ bằng chứng / đã tuyệt chủng, không ai thấy nó sống", "only bones / prints are left; no flesh or skin / not enough evidence / it is extinct, nobody has seen one",
          ["only", "bone", "imprint", "flesh", "skin", "evidence", "proof", "extinct", "no animals like", "chỉ còn", "xương", "thịt", "da", "bằng chứng", "tuyệt chủng"])] },
      { id: "c", marks: 1, ask: T("(c) Phần còn lại của sinh vật được tìm thấy trong đá gọi là gì?", "(c) What is the name for the remains of living things found in rocks?"),
        fields: [txt(T("tên", "name"), "fossils", ["fossil", "hoá thạch", "hóa thạch", "các hoá thạch", "các hóa thạch"])],
        think: [T("Từ này có ở ý cuối của Mở rộng 4.4, và Wegener cũng dùng chúng làm bằng chứng ở bài 6.3.", "The word is in the last point of Going further 4.4, and Wegener also used them as evidence in lesson 6.3.")],
        links: [X(4, "4.4")],
        answer: A("Hoá thạch (fossils).", "Fossils.",
          "Mở rộng 4.4: hoá thạch là phần còn lại hoặc dấu vết của sinh vật sống từ rất lâu, được giữ lại trong đá.",
          "Going further 4.4: fossils are the remains or traces of organisms that lived long ago, kept in rock.") },
      { id: "d", marks: 1, ask: T("(d) Đá mácma có thể hình thành từ dung nham núi lửa, và trong đá đó không có phần còn lại của sinh vật. Vì sao dung nham phá huỷ chúng?", "(d) Igneous rock can form from lava from volcanoes, and no remains of living things are found in it. Why does lava destroy them?"),
        think: [T("Dung nham phun ra từ núi lửa (bài 6.4, ý 5) là đá đã bị nóng chảy. Một xác con vật gặp thứ đó sẽ ra sao?", "Lava erupts from volcanoes (lesson 6.4, idea 5) and is melted rock. What would happen to a dead animal it touched?"),
          T("«Chúng bị phá huỷ» là nhắc lại câu hỏi – hãy nói vì sao.", "'They are destroyed' just repeats the question – say why.")],
        links: [L(6, "6.4", 4), X(6, "6.3"), X(4, "4.4")],
        answer: A("Vì dung nham rất nóng – xác sinh vật bị cháy (hoặc nóng chảy) hết.", "Because lava is very hot – the remains burn (or melt).",
          "Bài 6.4, ý 5: dung nham phun ra từ núi lửa; Mở rộng 6.3: đá magma không có hoá thạch vì đá nóng chảy quá nóng, đốt cháy, phá huỷ mọi xác sinh vật; Mở rộng 4.4 cũng nói: dung nham quá nóng nên đốt cháy mọi xác, vì vậy hoá thạch nằm trong đá trầm tích chứ không trong đá từ dung nham.",
          "Lesson 6.4, idea 5: lava erupts from volcanoes; Going further 6.3: igneous rock has no fossils because melted rock is so hot that it burns and destroys any remains; Going further 4.4 says the same: lava burns any remains, so fossils are found in sedimentary rock, not in rock made from lava."),
        scheme: [P("rất nóng – xác bị cháy / nóng chảy", "it is (too) hot – the remains burn / melt", ["hot", "heat", "burn", "melt", "nóng", "cháy", "nhiệt"])] }
    ] },
    // ---------------- Q3 ----------------
    { id: "CLSQ3", topic: T("Một loài thú sống ven sông (otter)", "A river mammal: the otter"),
      stim: [SVG(Q3_OTTER, "Một con otter (rái cá) đang bơi, vẽ lại theo đề.", "An otter swimming, redrawn from the paper.")], items: [
      { id: "a", marks: 1, ask: T("(a) Nêu một đặc điểm chỉ thú (mammals) mới có.", "(a) Give one feature that only mammals have."),
        think: [T("Mở rộng 4.4 nêu hai đặc điểm của thú. Chim cũng giữ ấm cơ thể, cũng chăm con – vậy điều gì chỉ thú mới có?", "Going further 4.4 gives two features of mammals. Birds also keep warm and look after their young – so what do only mammals have?")],
        links: [X(4, "4.4")],
        answer: A("Có lông mao (cũng đúng: nuôi con bằng sữa; đẻ con; có tai ngoài).", "Fur or hair (also right: they feed their young on milk; give birth to live young; external ears).",
          "Mở rộng 4.4: thú có lông mao hoặc tóc, nuôi con bằng sữa, đẻ con và có tai ngoài. («Máu nóng» chưa đủ vì chim cũng vậy; «nuôi con» thôi cũng chưa đủ – phải nói «bằng sữa».)",
          "Going further 4.4: mammals have fur or hair, feed their young on milk, give birth to live young and have ears on the outside. ('Warm-blooded' is not enough – birds are too; 'feed their young' needs 'on milk'.)"),
        scheme: [P("lông mao / tóc / nuôi con bằng sữa / đẻ con / tai ngoài", "fur / hair / milk for the young / live young / external ears",
          ["fur", "hair", "whisker", "milk", "nipple", "live young", "external ear", "lông mao", "tóc", "sữa", "đẻ con", "tai ngoài"])] },
      { id: "b", marks: 1, ask: T("(b) Otter sống ven sông. Nhìn hình, nêu một đặc điểm giúp nó bơi giỏi.", "(b) Otters live by rivers. Using the picture, give one way the otter is suited for swimming."),
        think: [T("Nhìn dáng thân, bàn chân và đuôi. Cái nào giúp nước trượt qua dễ, cái nào giúp đẩy nước?", "Look at the body shape, the feet and the tail. Which lets water slip past, which pushes the water?"),
          T("Nói đủ ý: «đuôi» thôi chưa đủ – đuôi thế nào?", "Be precise: 'a tail' is not enough – what kind of tail?")],
        links: [X(4, "4.1")],
        answer: A("Chân có màng (cũng đúng: thân thuôn dài, trơn; đuôi dài khoẻ; tai nhỏ; lông ngắn).", "Webbed feet (also right: a long, smooth streamlined body; a long powerful tail; small ears; short fur).",
          "Mở rộng 4.1: động vật bơi giỏi thường có thân thuôn (khí động), chi dạng mái chèo và chân có màng. Hình otter cho thấy thân dài trơn, chân có màng và đuôi dài khoẻ.",
          "Going further 4.1: good swimmers often have a streamlined body, paddle-shaped limbs and webbed feet. The otter in the picture has a long smooth body, webbed feet and a long powerful tail."),
        scheme: [P("chân có màng / thân thuôn / đuôi khoẻ / tai nhỏ / lông ngắn", "webbed feet / streamlined body / powerful tail / small ears / short fur",
          ["web", "streamline", "smooth", "long and thin", "powerful", "small ear", "short fur", "màng", "thuôn", "trơn", "đuôi khoẻ", "đuôi khỏe", "tai nhỏ", "lông ngắn"])] },
      { id: "c1", marks: 1, ask: T("(c)(i) Otter con được sinh ra trong một cái hang dưới đất. Điều này giúp otter con sống sót như thế nào?", "(c)(i) Otter cubs are born in a burrow under the ground. How does this help the cubs survive?"),
        think: [T("Otter con mới sinh còn yếu. Ở ngoài trời, chúng có thể gặp những nguy hiểm gì?", "New-born cubs are weak. What dangers could they meet out in the open?"),
          T("«Để bảo vệ» chưa đủ – bảo vệ khỏi cái gì?", "'For protection' is not enough – protection from what?")],
        links: [X(4, "4.1"), L(7, "7.2", 7)],
        answer: A("Hang che chở otter con khỏi kẻ săn mồi và khỏi thời tiết lạnh (giữ ấm cho chúng).", "The burrow protects the cubs from predators and from the weather / cold (keeps them warm).",
          "Mở rộng 4.1: sinh vật thích nghi với nơi nó sống; bài 7.2, ý 8: kẻ săn mồi bắt và ăn con vật khác. Hang dưới đất giấu otter con khỏi kẻ săn mồi và giữ ấm cho chúng.",
          "Going further 4.1: organisms are adapted to where they live; lesson 7.2, idea 8: predators catch and eat other animals. The burrow hides the cubs from predators and keeps them warm."),
        scheme: [P("tránh kẻ săn mồi / thời tiết, giữ ấm", "protection from predators / the weather / keeps them warm",
          ["predator", "weather", "cold", "warm", "săn mồi", "thời tiết", "lạnh", "ấm"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Vì sao hang phải cao hơn mực nước sông?", "(c)(ii) Why must the burrow be above the level of the water in the river?"),
        think: [T("Nếu nước tràn vào hang thì otter con – chưa biết bơi – sẽ ra sao? Chúng thở bằng gì?", "If water got into the burrow, what would happen to cubs that cannot swim yet? What do they breathe?")],
        links: [X(4, "4.4"), L(4, "4.1", 8)],
        answer: A("Để nước không tràn vào hang làm otter con chết đuối – otter thở bằng phổi, hít không khí. (Cũng đúng: để hang không bị sập.)",
          "So that water cannot flood the burrow and drown the cubs – otters breathe air with lungs. (Also right: so the burrow does not cave in.)",
          "Mở rộng 4.4: cá thở bằng mang dưới nước; thú như otter thì không có mang – chúng hít không khí bằng phổi. Bài 4.1, ý 9: mọi sinh vật cần hô hấp. Nếu hang ngập nước, otter con không thở được và chết đuối. («Để khỏi bị ướt» chưa đủ.)",
          "Going further 4.4: fish breathe with gills under water; mammals such as otters have no gills – they breathe air with lungs. Lesson 4.1, idea 9: every organism must respire. If the burrow flooded, the cubs could not breathe and would drown. ('So they don't get wet' is not enough.)"),
        scheme: [P("để otter con không chết đuối / thở được / hang không ngập, không sập", "so the cubs do not drown / can breathe / the burrow does not flood or collapse",
          ["drown", "breathe", "air", "flood", "fill with water", "collapse", "cave in", "cannot swim", "đuối", "thở", "không khí", "ngập", "sập"])] },
      { id: "d", marks: 1, ask: T("(d) Otter bắt cá và chim để ăn. Từ nào mô tả otter? Chọn một.", "(d) Otters catch fish and birds for food. Which word describes an otter? Choose one."),
        fields: [mc("", [T("động vật ăn thực vật (herbivore)", "herbivore"), T("kẻ săn mồi (predator)", "predator"), T("con mồi (prey)", "prey"), T("sinh vật sản xuất (producer)", "producer")], 1)],
        think: [T("Otter tự đi bắt, giết và ăn con vật khác. Bài 7.2, ý 8 gọi những con vật như vậy là gì?", "The otter catches, kills and eats other animals. What does lesson 7.2, idea 8 call such animals?")],
        links: [L(7, "7.2", 7), L(7, "7.2", 6)],
        answer: A("Kẻ săn mồi (predator).", "Predator.",
          "Bài 7.2, ý 8: động vật bắt, giết và ăn con vật khác là kẻ săn mồi; những con bị ăn là con mồi. Otter bắt cá và chim, nên nó là kẻ săn mồi (không phải động vật ăn thực vật hay sinh vật sản xuất).",
          "Lesson 7.2, idea 8: animals that catch, kill and eat other animals are predators; the animals they eat are their prey. The otter catches fish and birds, so it is a predator (not a herbivore or a producer).") },
      { id: "e", marks: 2, stim: [TXT("Thông tin: côn trùng ăn thực vật; chim và cá ăn côn trùng; otter ăn cá và chim.", "Information: insects eat plants; birds and fish eat insects; otters eat fish and birds."),
          SVG(Q3_WEB, "Khung lưới thức ăn trên đề: bốn ô trống (đánh số 1–4 ở đây) và ô «otters» đã điền.", "The food-web frame on the paper: four empty boxes (numbered 1–4 here) and the box 'otters' already filled in.")],
        ask: T("(e) Điền bốn ô trống của lưới thức ăn theo thông tin trên.", "(e) Complete the food web using the information."),
        think: [T("Mũi tên trong lưới thức ăn chỉ theo hướng «bị ăn bởi». Sinh vật nào không ăn ai trong danh sách – nó phải đứng đầu?", "Arrows in a food web mean 'is eaten by'. Which living thing in the list eats nothing else – it must come first?"),
          T("Hai ô 3 và 4 cùng nhận mũi tên từ ô 2 và cùng chỉ tới otter. Hai sinh vật nào cùng ăn một thứ và cùng bị otter ăn?", "Boxes 3 and 4 both get an arrow from box 2 and both point to the otters. Which two eat the same thing and are both eaten by otters?")],
        links: [L(7, "7.2", 8), L(7, "7.2", 4), X(7, "7.2")],
        answer: A("Ô 1: thực vật (plants) → ô 2: côn trùng (insects) → ô 3 và 4: cá (fish) và chim (birds) (hai ô này đổi chỗ được) → otters.",
          "Box 1: plants → box 2: insects → boxes 3 and 4: fish and birds (either way round) → otters.",
          "Bài 7.2, ý 5: sinh vật đầu tiên là sinh vật sản xuất – thực vật; ý 9: nhiều chuỗi nối lại thành lưới. Mở rộng 7.2: mũi tên nghĩa là «bị ăn bởi». Vậy thực vật → côn trùng → cá / chim → otters.",
          "Lesson 7.2, idea 5: the first organism is a producer – the plants; idea 9: chains linked together make a web. Going further 7.2: an arrow means 'is eaten by'. So plants → insects → fish / birds → otters."),
        scheme: [P("ô 1 thực vật và ô 2 côn trùng", "box 1 plants and box 2 insects", ["plant", "insect", "thực vật", "cây", "côn trùng"]),
          P("ô 3 và 4 là cá và chim (thứ tự nào cũng được)", "boxes 3 and 4 are fish and birds (either order)", ["fish", "bird", "cá", "chim"])] },
      { id: "f", marks: 1, ask: T("(f) Những năm 1960, số otter ở Anh giảm. Để tăng số lượng, các nhà khoa học thả otter theo từng cặp (một đực, một cái). Vì sao?", "(f) In the 1960s the number of otters in England fell. To increase it, scientists released otters in pairs (one male and one female). Why?"),
        think: [T("Muốn có thêm otter mới thì cần quá trình sống nào ở bài 4.1? Quá trình đó cần những ai?", "To get new otters, which life process from lesson 4.1 is needed? Who does it need?")],
        links: [L(4, "4.1", 7), L(4, "4.3", 4)],
        answer: A("Để chúng giao phối và sinh sản, đẻ ra otter con.", "So that they can mate and reproduce (breed) to have young.",
          "Bài 4.1, ý 8: sinh vật sinh ra con cùng loại; bài 4.3, ý 5: mỗi loài chỉ sinh sản với con cùng loài, cần một đực và một cái. («Để tăng số lượng» là nhắc lại đề; «để bảo vệ nhau» không đúng.)",
          "Lesson 4.1, idea 8: organisms produce young of the same kind; lesson 4.3, idea 5: a species breeds only with its own kind, needing a male and a female. ('To increase otter numbers' repeats the question; 'to protect each other' is wrong.)"),
        scheme: [P("để sinh sản / giao phối / đẻ con", "so they reproduce / mate / breed / have babies", ["reproduce", "breed", "mate", "babies", "young", "offspring", "sinh sản", "giao phối", "đẻ", "con non", "sinh con"])] }
    ] },
    // ---------------- Q4 ----------------
    { id: "CLSQ4", topic: T("Thân nhiệt của mèo và thằn lằn; năm lớp động vật có xương sống", "Body temperature of a cat and a lizard; the five vertebrate groups"),
      stim: [TXT("Một bác sĩ thú y đo thân nhiệt của một con mèo và một con thằn lằn ở các nhiệt độ phòng khác nhau, rồi vẽ đồ thị.", "A vet measured the body temperatures of a cat and a lizard at different room temperatures and drew two graphs."),
        SVG(Q4_GRAPH, "Đồ thị thân nhiệt theo nhiệt độ phòng (vẽ lại theo đề).", "Body temperature against room temperature (redrawn from the paper).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Khi nhiệt độ phòng tăng, thân nhiệt của thằn lằn thay đổi thế nào?", "(a)(i) As the room temperature rises, what happens to the lizard's body temperature?"),
        fields: [mc("", [T("tăng lên", "it goes up"), T("giữ nguyên", "it stays the same"), T("giảm xuống", "it goes down")], 0)],
        think: [T("Tìm đường có nhãn «lizard». Đi từ trái sang phải (phòng ấm dần): đường đi lên, nằm ngang hay đi xuống?", "Find the line labelled 'lizard'. Going left to right (the room getting warmer): does it rise, stay level or fall?")],
        links: [L(4, "4.1", 5)],
        answer: A("Thân nhiệt thằn lằn tăng lên (khoảng 10 °C → 28 °C).", "It goes up (from about 10 °C to 28 °C).",
          "Bài 4.1, ý 6: sinh vật nhạy cảm với thay đổi xung quanh. Đọc đồ thị: đường thằn lằn đi lên khi nhiệt độ phòng tăng – thân nhiệt của nó đi theo nhiệt độ môi trường.",
          "Lesson 4.1, idea 6: organisms are sensitive to changes around them. Reading the graph: the lizard line rises as the room warms – its body temperature follows its surroundings.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Thân nhiệt của mèo thay đổi thế nào?", "(a)(ii) What happens to the cat's body temperature?"),
        fields: [mc("", [T("tăng lên", "it goes up"), T("giữ nguyên", "it stays the same"), T("giảm xuống", "it goes down")], 1)],
        think: [T("Tìm đường có nhãn «cat». Ba chấm có cùng độ cao không?", "Find the line labelled 'cat'. Are its three dots at the same height?")],
        links: [L(4, "4.1", 5)],
        answer: A("Thân nhiệt mèo giữ nguyên (khoảng 38 °C).", "It stays the same (about 38 °C).",
          "Đọc đồ thị: đường của mèo nằm ngang ở khoảng 38 °C ở cả ba nhiệt độ phòng – mèo (thú) giữ thân nhiệt ổn định dù môi trường thay đổi.",
          "Reading the graph: the cat's line is level at about 38 °C at all three room temperatures – the cat (a mammal) keeps its body temperature steady whatever the room does.") },
      { id: "b1", marks: 1, stimShows: true, stim: [TXT("Đề vẽ bốn con vật thuộc bốn nhóm khác nhau, có ghi tên: lizard (reptile), trout (fish), frog (amphibian), pigeon (bird), và con mèo (cat, mammal).",
          "The paper shows animals from different groups, each named: lizard (reptile), trout (fish), frog (amphibian), pigeon (bird) and the cat (mammal).")],
        ask: T("(b)(i) Bộ lông mèo giữ một lớp không khí ấm sát cơ thể. Trong các con vật ở hình, con nào khác cũng làm được như vậy?", "(b)(i) The cat's fur traps warm air next to its body. Which other animal in the drawings can also trap warm air next to its body?"),
        fields: [txt(T("con vật", "animal"), "pigeon", ["pigeons", "bird", "birds", "a bird", "chim", "chim bồ câu", "bồ câu", "con chim"])],
        think: [T("Không khí chỉ bị giữ lại giữa những sợi mềm, xốp phủ kín cơ thể. Ngoài lông mao, còn loại lông nào như thế (Mở rộng 4.4)?", "Air is only trapped between soft, fluffy coverings over the body. Apart from fur, what other covering is like that (Going further 4.4)?"),
          T("Vảy và da trần thì không giữ được không khí.", "Scales and bare skin cannot trap air.")],
        links: [X(4, "4.4")],
        answer: A("Chim bồ câu (pigeon) – lông vũ của nó giữ không khí ấm.", "The pigeon (bird) – its feathers trap warm air.",
          "Mở rộng 4.4: chim có lông vũ; thú có lông mao. Lông vũ cũng xốp như lông mao nên giữ được lớp không khí ấm; thằn lằn (vảy khô), cá (vảy) và ếch (da ẩm trơn) thì không.",
          "Going further 4.4: birds have feathers; mammals have fur. Feathers are fluffy like fur, so they trap warm air; the lizard (dry scales), trout (scales) and frog (moist smooth skin) cannot.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Mèo là thú, cơ thể phủ lông mao. Nêu một điều khác về mèo cho thấy nó là thú.", "(b)(ii) The cat is a mammal with fur. Give one other fact about cats which shows they are mammals."),
        think: [T("Mèo con ra đời thế nào – nở từ trứng hay được đẻ ra? Mèo mẹ cho con ăn gì?", "How are kittens born – from eggs or born alive? What does the mother cat feed them on?"),
          T("«Máu nóng» không được tính – lớp khác cũng có.", "'Warm-blooded' is not accepted – another class shares it.")],
        links: [X(4, "4.4")],
        answer: A("Mèo đẻ con (không đẻ trứng) và nuôi con bằng sữa. (Cũng đúng: có tuyến sữa, có tai ngoài.)", "Cats give birth to live young and feed them on milk. (Also right: mammary glands, ears on the outside.)",
          "Mở rộng 4.4: hầu hết thú đẻ con – con non lớn lên trong cơ thể mẹ – và nuôi con bằng sữa; thú còn có tai ngoài.",
          "Going further 4.4: most mammals give birth to live young, which grow inside the mother, and feed them on milk; mammals also have ears on the outside."),
        scheme: [P("đẻ con / nuôi con bằng sữa / có tuyến sữa / tai ngoài", "live young / milk / mammary glands / external ears",
          ["live young", "give birth", "do not lay eggs", "milk", "mammary", "teat", "ears on the outside", "external ear", "đẻ con", "sữa", "tuyến sữa", "tai ngoài"])] },
      { id: "c1", marks: 2, ask: T("(c)(i) Năm lớp động vật có xương sống: cá, lưỡng cư, bò sát, chim, thú. Hai lớp nào có cơ thể phủ vảy? Với mỗi lớp, chọn đánh dấu hoặc để trống.", "(c)(i) The five vertebrate groups are fish, amphibians, reptiles, birds and mammals. Which two have bodies covered with scales? For each group choose tick or leave empty."),
        fields: GROUPS5.map(function (g, i) { return mc(g, TICK, i === 0 || i === 2 ? 0 : 1); }),
        think: [T("Đọc lần lượt mô tả từng lớp ở Mở rộng 4.4: lớp nào được nói là có vảy?", "Read each group's description in Going further 4.4: which ones are said to have scales?"),
          T("Lưỡng cư có da ẩm, trơn, không vảy.", "Amphibians have moist, smooth skin without scales.")],
        links: [X(4, "4.4")],
        answer: A("Cá và bò sát (đánh dấu hai ô này, ba ô còn lại để trống).", "Fish and reptiles (tick these two, leave the other three empty).",
          "Mở rộng 4.4: cá có vảy, vây, thở bằng mang; bò sát có da khô phủ vảy. Lưỡng cư da ẩm trơn, chim có lông vũ, thú có lông mao.",
          "Going further 4.4: fish have scales, fins and gills; reptiles have dry, scaly skin. Amphibians have moist smooth skin, birds have feathers, mammals have fur.") },
      { id: "c2", marks: 2, ask: T("(c)(ii) Hai lớp nào đẻ trứng trong nước? Với mỗi lớp, chọn đánh dấu hoặc để trống.", "(c)(ii) Which two groups lay eggs in water? For each group choose tick or leave empty."),
        fields: GROUPS5.map(function (g, i) { return mc(g, TICK, i === 0 || i === 1 ? 0 : 1); }),
        think: [T("Trứng không có vỏ cứng sẽ khô nếu ở trên cạn. Lớp nào đẻ loại trứng mềm đó?", "Eggs without a hard shell dry out on land. Which groups lay such soft eggs?"),
          T("Lớp nào đẻ trứng có vỏ trên cạn? Lớp nào đẻ con?", "Which groups lay shelled eggs on land? Which give birth to live young?")],
        links: [X(4, "4.4")],
        answer: A("Cá và lưỡng cư (đánh dấu hai ô này, ba ô còn lại để trống).", "Fish and amphibians (tick these two, leave the other three empty).",
          "Mở rộng 4.4: cá và lưỡng cư đẻ trứng không có vỏ cứng trong nước; bò sát và chim đẻ trứng có vỏ trên cạn; hầu hết thú đẻ con.",
          "Going further 4.4: fish and amphibians lay eggs without hard shells in water; reptiles and birds lay shelled eggs on land; most mammals give birth to live young.") }
    ] },
    // ---------------- Q5 ----------------
    { id: "CLSQ5", topic: T("Chấy và bọ chét — côn trùng sống bám", "Head lice and cat fleas — insects that live on animals"),
      stim: [TXT("Chấy (head lice) là côn trùng – những sinh vật nhỏ bám vào tóc người.", "Head lice are insects – small organisms which cling onto a person's hair.")], items: [
      { id: "a", marks: 1, stimShows: true, stim: [SVG(Q5_LOUSE, "Con chấy, phóng to 20 lần (vẽ lại theo đề, nhãn như trên đề).", "A head louse, 20 × actual size (redrawn from the paper, labels as printed).")],
        ask: T("(a) Con chấy dùng phần nào (có nhãn trên hình) để bám vào sợi tóc?", "(a) Which labelled part does the head louse use to cling onto a hair?"),
        fields: [txt(T("phần", "part"), "claw", ["claws", "the claw", "its claws", "vuốt", "móng vuốt"])],
        think: [T("Đọc bốn nhãn. Phần nào ở đầu mỗi chân, có hình cái móc cong?", "Read the four labels. Which part is at the end of each leg, shaped like a curved hook?")],
        links: [X(4, "4.1"), L(1, "1.3", 1)],
        answer: A("Vuốt (claw).", "The claw.",
          "Mở rộng 4.1: mỗi sinh vật thích nghi với nơi nó sống. Chấy sống trên tóc, nên cuối mỗi chân có vuốt cong như cái móc để quặp chặt sợi tóc.",
          "Going further 4.1: every organism is adapted to where it lives. A louse lives on hair, so each leg ends in a curved hook-like claw that grips the hair.") },
      { id: "b1", marks: 1, stim: [TXT("Chấy đẻ trứng và dán trứng vào sợi tóc; mỗi trứng có một lớp vỏ bao quanh (hình: một vỏ còn trứng bên trong, một vỏ đã rỗng, cả hai dính trên sợi tóc).",
          "Head lice lay eggs and stick them to hairs; each egg has an egg case around it (drawing: one case with an egg inside, one empty case, both stuck on a hair).")],
        ask: T("(b)(i) Vì sao vỏ trứng phải dính chặt vào tóc?", "(b)(i) Why must the egg cases be stuck firmly to the hairs?"),
        think: [T("Người ta làm gì với tóc mỗi ngày (chải, gội)? Nếu trứng bám lỏng thì sao?", "What do people do to their hair every day (comb, wash)? What if the eggs were loose?")],
        links: [X(4, "4.1")],
        answer: A("Để trứng không bị chải hay gội trôi đi (không rơi khỏi tóc).", "So they are not combed or washed off (they do not fall off the hair).",
          "Mở rộng 4.1: sinh vật thích nghi với nơi nó sống. Tóc luôn bị chải và gội; trứng dính chặt nên ở lại trên đầu cho tới khi nở.",
          "Going further 4.1: organisms are adapted to where they live. Hair is combed and washed all the time; a firmly stuck egg stays on the head until it hatches."),
        scheme: [P("để không bị chải / gội trôi, không rơi ra", "so they are not combed / washed off, do not fall off",
          ["comb", "wash", "fall", "removed", "chải", "gội", "rơi", "trôi"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Dầu gội đặc biệt diệt chấy sau khi chúng nở. Vì sao khó diệt chấy khi chúng chưa nở?", "(b)(ii) Special shampoos kill head lice after they hatch. Why is it difficult to kill them before they hatch?"),
        think: [T("Trước khi nở, chấy con nằm ở đâu? Thuốc gội có chạm được vào nó không?", "Before hatching, where is the young louse? Can the shampoo reach it?")],
        links: [X(4, "4.1")],
        answer: A("Vì vỏ trứng bảo vệ chúng – dầu gội không chạm tới chấy con ở bên trong.", "Because the egg case protects them – the shampoo cannot reach the louse inside.",
          "Mở rộng 4.1: sinh vật có cách thích nghi để sống sót. Lớp vỏ trứng bao kín chấy con, nên thuốc không thấm vào được cho tới khi nó nở ra.",
          "Going further 4.1: organisms have adaptations that help them survive. The egg case encloses the young louse, so the shampoo cannot get in until it hatches."),
        scheme: [P("vỏ trứng bảo vệ / dầu gội không chạm tới", "the egg case protects them / the shampoo does not touch them",
          ["case", "shell", "protect", "inside", "does not touch", "can't reach", "cannot reach", "vỏ", "bảo vệ", "bên trong", "không chạm"])] },
      { id: "c", marks: 3, stim: [TXT("Bọ chét mèo là côn trùng sống trên da mèo và hút máu mèo. Hình phóng to 20 lần cho thấy chân dài, thân hẹp (dẹt hai bên) và miệng nhọn.",
          "Cat fleas are insects that live on a cat's skin and suck its blood. The drawing (20 × actual size) shows long legs, a narrow body and a pointed mouth.")],
        ask: T("(c) Nối mỗi đặc điểm của bọ chét với cách nó giúp bọ chét sống sót.", "(c) Match each fact about the cat flea to the way it helps the flea survive."),
        fields: [mc(T("Nó có chân dài.", "It has long legs."), [T("để hút được máu mèo", "so that it can suck a cat's blood"), T("để nhảy từ con mèo này sang con khác", "so that it can jump from one cat to another"), T("để di chuyển dễ dàng qua lông mèo", "so that it can move easily through a cat's fur"), T("để giữ ấm", "so that it can keep warm")], 1),
          mc(T("Nó có thân hẹp.", "It has a narrow body."), [T("để hút được máu mèo", "so that it can suck a cat's blood"), T("để nhảy từ con mèo này sang con khác", "so that it can jump from one cat to another"), T("để di chuyển dễ dàng qua lông mèo", "so that it can move easily through a cat's fur"), T("để giữ ấm", "so that it can keep warm")], 2),
          mc(T("Nó có miệng nhọn.", "It has a pointed mouth."), [T("để hút được máu mèo", "so that it can suck a cat's blood"), T("để nhảy từ con mèo này sang con khác", "so that it can jump from one cat to another"), T("để di chuyển dễ dàng qua lông mèo", "so that it can move easily through a cat's fur"), T("để giữ ấm", "so that it can keep warm")], 0)],
        think: [T("Với mỗi đặc điểm, hỏi: bộ phận này dùng để làm gì? Chân dài giỏi việc gì? Miệng nhọn đâm vào được gì?", "For each fact ask: what is this part good for? What are long legs good at? What can a pointed mouth pierce?"),
          T("Lông mèo mọc dày như một khu rừng nhỏ – hình dạng thân nào len qua dễ nhất?", "Cat fur is like a thick little forest – which body shape slips through most easily?")],
        links: [X(4, "4.1"), L(1, "1.3", 1)],
        answer: A("Chân dài → để nhảy từ mèo này sang mèo khác. Thân hẹp → để di chuyển dễ dàng qua lông mèo. Miệng nhọn → để hút máu mèo. (Không dùng «để giữ ấm».)",
          "Long legs → to jump from one cat to another. Narrow body → to move easily through a cat's fur. Pointed mouth → to suck a cat's blood. ('To keep warm' is not used.)",
          "Mở rộng 4.1: mỗi sinh vật thích nghi với nơi nó sống; bài 1.3, ý 2: cấu tạo phù hợp với chức năng. Mỗi bộ phận của bọ chét hợp với một việc: chân dài để bật nhảy xa, thân hẹp để len qua lông, miệng nhọn để đâm qua da hút máu.",
          "Going further 4.1: every organism is adapted to where it lives; lesson 1.3, idea 2: structure suits function. Each part of the flea suits one job: long legs to jump far, a narrow body to slip through fur, a pointed mouth to pierce skin and suck blood.") },
      { id: "d", marks: 1, ask: T("(d) Nhiều côn trùng có một bộ phận cơ thể mà bọ chét mèo không có. Đó là bộ phận nào?", "(d) Many insects have parts of the body which cat fleas do not have. What are these parts called?"),
        fields: [txt(T("bộ phận", "part"), "wings", ["wing", "cánh", "đôi cánh", "các cánh"])],
        think: [T("Nhớ lại ruồi, bướm, chuồn chuồn. Chúng di chuyển trong không khí bằng gì? Bọ chét thì chỉ biết nhảy.", "Think of a fly, a butterfly, a dragonfly. What do they use to travel through the air? A flea can only jump.")],
        links: [X(4, "4.4")],
        answer: A("Cánh (wings).", "Wings.",
          "Mở rộng 4.4: côn trùng có 6 chân, cơ thể 3 phần, nhiều loài có cánh (ví dụ ruồi, bướm). Bọ chét là côn trùng nhưng không có cánh – nó nhảy bằng chân dài.",
          "Going further 4.4: insects have 6 legs and a body in 3 parts, and many have wings (e.g. fly, butterfly). The flea is an insect without wings – it jumps with its long legs.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "CLSQ6", topic: T("Bốn con vật thuộc bốn nhóm khác nhau", "Four animals from four different groups"),
      stim: [TXT("Mỗi con vật trong hình thuộc một nhóm khác nhau. Danh sách nhóm: amphibians (lưỡng cư), crustaceans (giáp xác), insects (côn trùng), mammals (thú), molluscs (thân mềm), reptiles (bò sát).",
        "Each animal in the drawings belongs to a different group. The list: amphibians, crustaceans, insects, mammals, molluscs, reptiles."),
        SVG(Q6_ANIMALS, "Bốn con vật A–D (vẽ lại theo đề).", "Four animals A–D (redrawn from the paper).")], items: [
      { id: "a", marks: 4, ask: T("(a) Chọn nhóm cho từng con vật A, B, C, D.", "(a) Choose the group each animal A, B, C and D belongs to."),
        fields: ["A", "B", "C", "D"].map(function (l, i) {
          return mc(l, [T("lưỡng cư (amphibians)", "amphibians"), T("giáp xác (crustaceans)", "crustaceans"), T("côn trùng (insects)", "insects"), T("thú (mammals)", "mammals"), T("thân mềm (molluscs)", "molluscs"), T("bò sát (reptiles)", "reptiles")], [2, 0, 4, 5][i]);
        }),
        think: [T("Đếm chân và nhìn lớp phủ cơ thể của từng con: sáu chân và cánh? da ẩm trơn? thân mềm có vỏ xoắn? da vảy, không chân?", "Count the legs and look at the body covering: six legs and wings? moist smooth skin? a soft body with a coiled shell? scaly skin and no legs?"),
          T("Dùng Mở rộng 4.4: các lớp có xương sống và các nhóm không xương sống.", "Use Going further 4.4: the vertebrate classes and the invertebrate groups.")],
        links: [X(4, "4.4"), L(4, "4.4", 9)],
        answer: A("A: côn trùng (insects). B: lưỡng cư (amphibians). C: thân mềm (molluscs). D: bò sát (reptiles).", "A: insects. B: amphibians. C: molluscs. D: reptiles.",
          "Mở rộng 4.4: côn trùng có 6 chân, 3 phần, có cánh (A); lưỡng cư như ếch có da ẩm trơn (B); thân mềm có thân mềm, thường có vỏ như ốc (C); rắn là bò sát không chân, da vảy (D). Bài 4.4, ý 10: khoá có thể dùng để xếp động vật vào nhóm.",
          "Going further 4.4: insects have 6 legs, 3 body parts and wings (A); amphibians such as frogs have moist smooth skin (B); molluscs have a soft body, often with a shell, like a snail (C); a snake is a legless reptile with scaly skin (D). Lesson 4.4, idea 10: keys can sort animals into groups.") },
      { id: "b", marks: 2, distinct: true, ask: T("(b) Những con nào trong hình là động vật không xương sống (invertebrates)? Ghi chữ cái.", "(b) Which of the animals drawn are invertebrates? Give the letters."),
        fields: [txt(T("chữ 1", "letter 1"), "A", ["C"]), txt(T("chữ 2", "letter 2"), "C", ["A"])],
        think: [T("Lưỡng cư, bò sát, chim, cá, thú đều có xương sống. Hai con nào không thuộc các lớp đó?", "Amphibians, reptiles, birds, fish and mammals all have a backbone. Which two animals are not in those classes?")],
        links: [X(4, "4.4")],
        answer: A("A và C (côn trùng và ốc).", "A and C (the insect and the snail).",
          "Mở rộng 4.4: động vật có xương sống gồm 5 lớp (cá, lưỡng cư, bò sát, chim, thú); côn trùng và thân mềm là động vật không xương sống. Vậy A và C.",
          "Going further 4.4: vertebrates form 5 classes (fish, amphibians, reptiles, birds, mammals); insects and molluscs are invertebrates. So A and C.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "CLSQ7", topic: T("Chuỗi thức ăn thời khủng long", "A food chain from the age of dinosaurs"), stimShows: true,
      stim: [TXT("Đề vẽ một chuỗi thức ăn sống trên Trái Đất hàng triệu năm trước: cây dương xỉ thân gỗ (tree ferns) → Triceratops → Tyrannosaurus rex. Danh sách từ: herbivore (động vật ăn thực vật), predator (kẻ săn mồi), prey (con mồi), producer (sinh vật sản xuất).",
        "The paper shows a food chain from millions of years ago: tree ferns → Triceratops → Tyrannosaurus rex. Word list: herbivore, predator, prey, producer.")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Từ nào trong danh sách mô tả cây dương xỉ thân gỗ?", "(a)(i) Which word in the list describes the tree fern?"),
        fields: [mc("", ["herbivore", "predator", "prey", "producer"], 3)],
        think: [T("Cây đứng đầu chuỗi và tự tạo thức ăn từ ánh sáng Mặt Trời. Bài 7.2, ý 5 gọi sinh vật đầu chuỗi là gì?", "The plant starts the chain and makes its own food from sunlight. What does lesson 7.2, idea 5 call the first organism?")],
        links: [L(7, "7.2", 4), L(7, "7.2", 2)],
        answer: A("Sinh vật sản xuất (producer).", "Producer.",
          "Bài 7.2, ý 3 và 5: thực vật dùng năng lượng ánh sáng để tự làm thức ăn; sinh vật đầu tiên của chuỗi thức ăn là sinh vật sản xuất.",
          "Lesson 7.2, ideas 3 and 5: plants use energy from sunlight to make their own food; the first organism in a food chain is a producer.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Cho một từ trong danh sách mô tả Tyrannosaurus rex.", "(a)(ii) Give one word from the list that describes Tyrannosaurus rex."),
        fields: [mc("", ["herbivore", "predator", "prey", "producer"], 1)],
        think: [T("T. rex đứng cuối chuỗi: nó bắt và ăn con vật nào? Bài 7.2, ý 8.", "T. rex is at the end of the chain: what does it catch and eat? Lesson 7.2, idea 8.")],
        links: [L(7, "7.2", 7)],
        answer: A("Kẻ săn mồi (predator).", "Predator.",
          "Bài 7.2, ý 8: động vật bắt, giết và ăn con vật khác là kẻ săn mồi. T. rex ăn Triceratops, và không có gì trong chuỗi ăn nó.",
          "Lesson 7.2, idea 8: animals that catch, kill and eat other animals are predators. T. rex eats Triceratops, and nothing in the chain eats it.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Cho một từ trong danh sách mô tả Triceratops.", "(a)(iii) Give one word from the list that describes Triceratops."),
        fields: [txt(T("từ", "word"), "prey", ["herbivore", "herbivores", "con mồi", "động vật ăn thực vật", "động vật ăn cỏ"])],
        think: [T("Triceratops ăn gì (mũi tên tới nó từ đâu)? Và con gì ăn nó (mũi tên từ nó đi đâu)?", "What does Triceratops eat (where does its arrow come from)? And what eats it (where does its arrow go)?"),
          T("Có hai từ đúng – em chỉ cần một.", "Two words fit – you need only one.")],
        links: [L(7, "7.2", 6), L(7, "7.2", 7)],
        answer: A("Con mồi (prey) – hoặc động vật ăn thực vật (herbivore).", "Prey – or herbivore.",
          "Bài 7.2, ý 7: sinh vật tiêu thụ chỉ ăn thực vật là động vật ăn thực vật; ý 8: con vật bị kẻ săn mồi ăn là con mồi. Triceratops ăn dương xỉ và bị T. rex ăn, nên cả hai từ đều đúng.",
          "Lesson 7.2, idea 7: consumers that eat only plants are herbivores; idea 8: animals eaten by predators are their prey. Triceratops eats tree ferns and is eaten by T. rex, so both words fit.") },
      { id: "b", marks: 1, ask: T("(b) Có giả thuyết rằng khoảng 65 triệu năm trước, một tảng đá lớn từ vũ trụ đâm vào Trái Đất; một lớp bụi dày ở lại trong không khí rất lâu, che ánh sáng Mặt Trời, làm dương xỉ giảm đi. Điều đó ảnh hưởng thế nào tới Triceratops?", "(b) Some scientists think a large rock from space hit the Earth about 65 million years ago; thick dust stayed in the air for a long time and blocked the sunlight, so tree ferns decreased. Give one way this would affect Triceratops."),
        think: [T("Không có ánh sáng thì cây không tạo được thức ăn. Triceratops lấy năng lượng từ đâu?", "Without light, plants cannot make food. Where does Triceratops get its energy from?")],
        links: [L(7, "7.2", 11), L(7, "7.2", 3)],
        answer: A("Triceratops có ít thức ăn hơn, nên số lượng của chúng giảm (nhiều con chết đói).", "Triceratops would have less food, so their numbers would decrease (many would die).",
          "Bài 7.2, ý 4: năng lượng truyền từ cây sang con vật ăn cây; ý 12: các sinh vật trong chuỗi thức ăn phụ thuộc vào nhau. Dương xỉ giảm → Triceratops thiếu thức ăn → số lượng giảm.",
          "Lesson 7.2, idea 4: energy passes from a plant to the animal that eats it; idea 12: organisms in a food chain depend on each other. Fewer tree ferns → less food for Triceratops → their numbers fall."),
        scheme: [P("ít thức ăn hơn → số lượng giảm / chết", "less food → numbers decrease / they die", ["less food", "no food", "food", "decrease", "die", "starve", "thức ăn", "giảm", "chết", "đói"])] },
      { id: "c", marks: 1, ask: T("(c) T. rex có lớp vảy dày phủ khắp cơ thể. Nó thuộc nhóm nào? Chọn một.", "(c) Tyrannosaurus rex had thick scales covering its body. Which group did it belong to? Choose one."),
        fields: [mc("", [T("lưỡng cư (amphibians)", "amphibians"), T("cá (fish)", "fish"), T("bò sát (reptiles)", "reptiles"), T("thú (mammals)", "mammals")], 2)],
        think: [T("Sống trên cạn, da khô phủ vảy: lớp nào ở Mở rộng 4.4 khớp với mô tả đó?", "Lives on land, dry scaly skin: which class in Going further 4.4 matches?")],
        links: [X(4, "4.4")],
        answer: A("Bò sát (reptiles).", "Reptiles.",
          "Mở rộng 4.4: bò sát có da khô phủ vảy và sống trên cạn; cá cũng có vảy nhưng sống dưới nước và có vây, mang. T. rex sống trên cạn với vảy dày → bò sát.",
          "Going further 4.4: reptiles have dry, scaly skin and live on land; fish have scales too but live in water with fins and gills. T. rex lived on land with thick scales → reptile.") }
    ] },
    // ---------------- Q8 ----------------
    { id: "CLSQ8", topic: T("Sáu sinh vật sống một phần hay cả đời trong nước", "Six living things that spend time in water"), stimShows: true,
      stim: [{ type: "table", caption: T("Sáu hình trên đề (có tên và chữ cái)", "The six drawings on the paper (names and letters)"),
        head: [T("chữ", "letter"), T("sinh vật", "living thing")],
        rows: [["A", T("nòng nọc (tadpole)", "tadpole")], ["B", T("cá hồi suối (trout)", "trout")], ["C", T("vịt (duck)", "duck")],
          ["D", T("cá sấu (crocodile)", "crocodile")], ["E", T("chuột nước (water vole)", "water vole")], ["F", T("ếch (frog)", "frog")]] }], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Ghi chữ cái của một sinh vật dùng mang để lấy oxygen.", "(a)(i) Give the letter of one living thing that uses gills to take in oxygen."),
        fields: [txt(T("chữ cái", "letter"), "B", ["A"])],
        think: [T("Mang dùng để thở dưới nước. Sinh vật nào sống trong nước suốt (hoặc suốt giai đoạn còn nhỏ)?", "Gills are for breathing under water. Which living thing spends all its time in water (or all its young stage)?")],
        links: [X(4, "4.4")],
        answer: A("B (cá hồi suối) – cũng đúng: A (nòng nọc).", "B (the trout) – A (the tadpole) is also right.",
          "Mở rộng 4.4: cá thở bằng mang. Nòng nọc – con non của ếch – sống hoàn toàn trong nước và cũng thở bằng mang.",
          "Going further 4.4: fish breathe with gills. A tadpole – the young of a frog – lives only in water and also uses gills.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Ghi chữ cái của một sinh vật có cơ thể phủ vảy.", "(a)(ii) Give the letter of one living thing that is covered in scales."),
        fields: [txt(T("chữ cái", "letter"), "D", ["B"])],
        think: [T("Mở rộng 4.4: hai lớp nào có vảy? Tìm một đại diện của chúng trong bảng.", "Going further 4.4: which two classes have scales? Find one of them in the table.")],
        links: [X(4, "4.4")],
        answer: A("D (cá sấu) – cũng đúng: B (cá hồi suối).", "D (the crocodile) – B (the trout) is also right.",
          "Mở rộng 4.4: cá có vảy; bò sát có da khô phủ vảy. Cá sấu là bò sát, cá hồi suối là cá.",
          "Going further 4.4: fish have scales; reptiles have dry scaly skin. The crocodile is a reptile and the trout is a fish.") },
      { id: "b", marks: 1, stim: [TXT("Danh sách từ: lungs (phổi), legs (chân), eyes (mắt), backbones (xương sống).", "Word list: lungs, legs, eyes, backbones.")],
        ask: T("(b) Chọn một từ trong danh sách điền vào chỗ trống: «Cá hồi, vịt, cá sấu, chuột nước và ếch đều được gọi là vertebrates vì chúng có …»", "(b) Use a word from the list to fill the gap: 'The trout, duck, crocodile, water vole and frog are all called vertebrates because they have …'"),
        fields: [txt(T("từ", "word"), "backbones", ["backbone", "a backbone", "xương sống", "cột sống", "spine"])],
        think: [T("Cá hồi không có phổi, cá không có chân – nên «lungs» và «legs» không đúng với cả năm con.", "The trout has no lungs and fish have no legs – so 'lungs' and 'legs' are not true for all five."),
          T("«Vertebra» là một đốt của bộ phận nào trong lưng?", "A 'vertebra' is one small bone of which part of the back?")],
        links: [X(4, "4.4")],
        answer: A("Backbones (xương sống).", "Backbones.",
          "Mở rộng 4.4: vertebrates là những động vật có bộ xương sống chạy dọc lưng; chúng chia thành 5 lớp. Mắt thì động vật không xương sống cũng có, nên «eyes» không phải lí do.",
          "Going further 4.4: vertebrates are animals with a backbone; they form 5 classes. Invertebrates have eyes too, so 'eyes' is not the reason.") },
      { id: "c", marks: 1, ask: T("(c) Cá hồi sống suốt đời trong nước. Nêu một đặc điểm giúp nó di chuyển trong nước.", "(c) The trout spends all its time in water. Give one way it is suited for moving in water."),
        think: [T("Nhìn dáng thân cá: nước trượt qua nó dễ hay khó? Bộ phận nào đẩy và lái?", "Look at a fish's shape: does water slip past it easily? Which parts push and steer?"),
          T("«Có mang» không được tính: mang để thở, không để bơi.", "'Gills' do not count: they are for breathing, not moving.")],
        links: [X(4, "4.1"), X(4, "4.4")],
        answer: A("Thân thuôn (khí động), trơn – cũng đúng: có vây; đuôi giúp bơi.", "It is streamlined and smooth – also right: it has fins; its tail helps it swim.",
          "Mở rộng 4.1: động vật bơi giỏi thường có thân thuôn và vây; Mở rộng 4.4: cá có vây và vảy (vảy làm thân trơn).",
          "Going further 4.1: good swimmers often have a streamlined body and fins; Going further 4.4: fish have fins and scales (the scales make it smooth)."),
        scheme: [P("thân thuôn / trơn / có vây / đuôi giúp bơi", "streamlined / smooth / fins / the tail helps it swim",
          ["streamline", "smooth", "fin", "narrow", "thin", "tail helps", "thuôn", "trơn", "vây", "đuôi giúp"])] },
      { id: "d", marks: 2, ask: T("(d) Nối mỗi con vật với nhóm của nó.", "(d) Match each animal to the group it belongs to."),
        fields: [mc(T("ếch (frog)", "frog"), [T("bò sát (reptiles)", "reptiles"), T("thú (mammals)", "mammals"), T("lưỡng cư (amphibians)", "amphibians")], 2),
          mc(T("cá sấu (crocodile)", "crocodile"), [T("bò sát (reptiles)", "reptiles"), T("thú (mammals)", "mammals"), T("lưỡng cư (amphibians)", "amphibians")], 0),
          mc(T("chuột nước (water vole)", "water vole"), [T("bò sát (reptiles)", "reptiles"), T("thú (mammals)", "mammals"), T("lưỡng cư (amphibians)", "amphibians")], 1)],
        think: [T("Với mỗi con, nhìn lớp phủ cơ thể: da ẩm trơn? da vảy khô? lông mao?", "For each animal look at its body covering: moist smooth skin? dry scales? fur?")],
        links: [X(4, "4.4")],
        answer: A("Ếch → lưỡng cư. Cá sấu → bò sát. Chuột nước → thú.", "Frog → amphibians. Crocodile → reptiles. Water vole → mammals.",
          "Mở rộng 4.4: lưỡng cư (như ếch) có da ẩm trơn không vảy; bò sát có da khô phủ vảy; thú có lông mao và nuôi con bằng sữa.",
          "Going further 4.4: amphibians (like frogs) have moist smooth skin without scales; reptiles have dry scaly skin; mammals have fur and feed their young on milk.") }
    ] },
    // ---------------- Q10 ----------------
    { id: "CLSQ10", topic: T("Cá và cá voi xanh", "A fish and the blue whale"), items: [
      { id: "a", marks: 2, stim: [TXT("Hình vẽ một con cá: thân thuôn dài, phủ vảy, có các vây và đuôi dẹt.", "The drawing shows a fish: a long streamlined body covered in scales, with fins and a flat tail.")],
        ask: T("(a) Nêu hai đặc điểm giúp cá bơi giỏi.", "(a) Describe two ways in which a fish is suited to swimming."),
        think: [T("Một đặc điểm về dáng thân, một đặc điểm về bộ phận dùng để đẩy hoặc lái.", "One about the body shape, one about the parts used to push or steer."),
          T("Nói rõ: «dài» thôi chưa đủ – «thuôn», «trơn» mới là ý giúp bơi.", "Be precise: 'long' alone is not enough – 'streamlined' or 'smooth' is what helps.")],
        links: [X(4, "4.1"), X(4, "4.4")],
        answer: A("1. Thân thuôn, trơn (nước trượt qua dễ). 2. Có vây để giữ thăng bằng và lái (cũng đúng: đuôi khoẻ, dẹt để đẩy nước; có mang để thở dưới nước).",
          "1. A smooth, streamlined body (water slips past). 2. Fins to balance and steer (also right: a powerful flat tail to push; gills).",
          "Mở rộng 4.1: động vật bơi giỏi thường có thân thuôn, vây hoặc chi dạng mái chèo; Mở rộng 4.4: cá có vảy, vây, thở bằng mang.",
          "Going further 4.1: good swimmers often have a streamlined body and fins or paddle-shaped limbs; Going further 4.4: fish have scales and fins and breathe with gills."),
        scheme: [P("thân thuôn / trơn", "streamlined / smooth body", ["streamline", "smooth", "slimy", "long and thin", "thuôn", "trơn"]),
          P("có vây / đuôi khoẻ, dẹt / có mang", "fins / powerful flat tail / gills", ["fin", "tail", "gill", "vây", "đuôi", "mang"])] },
      { id: "b", marks: 1, stim: [TXT("Hình vẽ một con cá voi xanh. Ngày xưa người ta nghĩ cá voi xanh là cá; nay ta biết nó là thú.", "The drawing shows a blue whale. Long ago people thought it was a fish; now we know it is a mammal.")],
        ask: T("(b) Nêu một điểm thú khác cá.", "(b) Give one way mammals are different from fish."),
        think: [T("So sánh cách thở, cách sinh con và cách nuôi con của hai lớp ở Mở rộng 4.4.", "Compare how the two classes breathe, have young and feed young (Going further 4.4)."),
          T("«Có vây chèo» hay «to hơn» không phải điểm khác của cả lớp.", "'Flippers' or 'bigger' are not differences between the whole classes.")],
        links: [X(4, "4.4")],
        answer: A("Thú thở bằng phổi (hít không khí), còn cá thở bằng mang. (Cũng đúng: thú đẻ con, nuôi con bằng sữa, có lông mao, máu nóng.)",
          "Mammals breathe air with lungs; fish use gills. (Also right: mammals give birth to live young, feed them on milk, have hair, are warm-blooded.)",
          "Mở rộng 4.4: cá có vảy, vây, thở bằng mang; thú có lông mao, nuôi con bằng sữa, đẻ con. Cá voi phải ngoi lên mặt nước để thở không khí.",
          "Going further 4.4: fish have scales and fins and breathe with gills; mammals have hair, feed their young on milk and give birth to live young. A whale must come up to breathe air."),
        scheme: [P("thở bằng phổi / đẻ con / nuôi con bằng sữa / có lông mao / máu nóng", "lungs / live young / milk / hair / warm-blooded",
          ["lung", "breathe air", "no gills", "live young", "give birth", "do not lay eggs", "milk", "mammary", "hair", "fur", "warm", "no scales", "phổi", "không khí", "đẻ con", "sữa", "lông", "máu nóng"])] },
      { id: "c", marks: 1, stim: [TXT("Một trăm năm trước có 350 000 con cá voi xanh; nay chỉ còn khoảng 10 000 con.", "A hundred years ago there were 350 000 blue whales; now there are only about 10 000.")],
        ask: T("(c) Gợi ý một lí do khiến số cá voi xanh giảm.", "(c) Suggest why the blue whale population has decreased."),
        think: [T("Số lượng giảm khi số con chết nhiều hơn số con sinh ra. Điều gì có thể giết cá voi?", "Numbers fall when more die than are born. What could be killing whales?"),
          T("Nghĩ tới con người, nguồn thức ăn và môi trường biển. («Biến đổi khí hậu» chung chung không được tính.)", "Think of people, food and the sea. ('Climate change' on its own is not accepted.)")],
        links: [X(4, "4.5"), L(7, "7.4", 9)],
        answer: A("Con người săn bắt cá voi (cũng đúng: ô nhiễm như dầu tràn; bệnh; thiếu thức ăn).", "Hunting / whaling by people (also right: pollution such as oil spills; disease; less food).",
          "Mở rộng 4.5: Sách Đỏ liệt kê các loài bị đe doạ – nhận biết đúng loài là bước đầu để bảo vệ; bài 7.4, ý 10: chất độc như DDT đi theo chuỗi thức ăn và làm hại động vật. Khi bị săn hoặc bị ô nhiễm giết nhiều hơn số con sinh ra, số lượng giảm.",
          "Going further 4.5: Red Data Books list threatened species – identifying a species is the first step to protecting it; lesson 7.4, idea 10: poisons like DDT pass along food chains and harm animals. When hunting or pollution kills more whales than are born, numbers fall."),
        scheme: [P("bị săn bắt / ô nhiễm / bệnh / thiếu thức ăn", "hunting / whaling / pollution / disease / less food",
          ["hunt", "whaling", "kill", "pollution", "oil", "disease", "food", "săn", "giết", "ô nhiễm", "dầu", "bệnh", "thức ăn"])] }
    ] }
  ] });
})();
