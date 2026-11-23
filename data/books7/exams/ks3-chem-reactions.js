// 📝 KS3 Chemistry topic questions (Access Tuition): Chemical reactions. Format: EXAM_GUIDE.md.
// Each part is retold in our own words with thinking hints (never the answer) and links to the lesson idea
// (idea = 0-based index in section.learn) or its "Going further" box. Keys follow the official mark scheme.
// Skipped (beyond Stage 7): Q5 (balancing symbol equations, relative masses), Q6(b) (balancing, reduction),
// Q8 (blast furnace: oxidation and reduction), Q9(c) (catalysts), Q9(d) (reversible reactions).
window.GAME_EXAMS = window.GAME_EXAMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const txt = function (label, answer, accept) { return { type: "text", label: label, answer: answer, accept: accept || [] }; };
  const mc = function (label, choices, answer) { return { type: "mc", label: label, choices: choices, answer: answer }; };
  const num = function (label, answer, tol, unit) { return { type: "num", label: label, answer: answer, tol: tol || 0, unit: unit || "" }; };
  const A = function (tVi, tEn, wVi, wEn) { return { text: T(tVi, tEn), why: T(wVi, wEn) }; };
  const P = function (vi, en, kw) { return { pt: T(vi, en), kw: kw }; };
  const TXT = function (vi, en) { return { type: "text", text: T(vi, en) }; };
  const SVG = function (svg, vi, en) { return { type: "svg", svg: svg, caption: T(vi, en) }; };
  const H = function (vi, en) { return T(vi, en); };

  let ex = window.GAME_EXAMS.find(function (e) { return e.id === "ks3-chem"; });
  if (!ex) { ex = { id: "ks3-chem", book: "s7", parts: [] }; window.GAME_EXAMS.push(ex); }
  ex.title = T("KS3 Hoá học — câu hỏi theo chủ đề", "KS3 Chemistry — topic questions");
  ex.note = T("Câu hỏi luyện theo chủ đề (nguồn: Access Tuition), chọn phần hợp với chương trình lớp 7.", "Topic practice questions (source: Access Tuition), the parts that fit Stage 7.");

  const SVG0 = function (w, h) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' font-family='sans-serif'>";
  };
  const tx = function (x, y, s, anchor, size, bold) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='" + (size || 13) + "'" +
      (anchor ? " text-anchor='" + anchor + "'" : "") + (bold ? " font-weight='bold'" : "") + ">" + s + "</text>";
  };
  const ln = function (x1, y1, x2, y2) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'/>"; };

  // Q7: the paper's key for six chemicals (all names printed on the paper)
  const KEY = (function () {
    const box = function (cx, y, w, lines) {
      let s = "<rect x='" + (cx - w / 2) + "' y='" + y + "' width='" + w + "' height='" + (lines.length * 13 + 8) + "' rx='5' stroke-width='1.2'/>";
      lines.forEach(function (l, i) { s += tx(cx, y + 14 + i * 13, l, "middle", 11); });
      return s;
    };
    const fork = function (cx, y, xl, xr, y2) {
      return ln(cx, y, cx, y + 10) + ln(xl, y + 10, xr, y + 10) + ln(xl, y + 10, xl, y2) + ln(xr, y + 10, xr, y2) +
        tx(xl + 4, y + 24, "no", "start", 11, true) + tx(xr + 4, y + 24, "yes", "start", 11, true);
    };
    const leaf = function (cx, y, a, b) { return tx(cx, y, a, "middle", 11) + tx(cx, y + 13, b, "middle", 11); };
    let s = SVG0(360, 268);
    s += box(180, 4, 150, ["Is the chemical green?"]);
    s += fork(180, 25, 100, 290, 52);
    s += box(100, 52, 150, ["When dilute hydrochloric", "acid is added, does", "the chemical fizz?"]);
    s += box(290, 52, 136, ["When dilute hydrochloric", "acid is added, does", "the chemical fizz?"]);
    s += fork(100, 99, 48, 154, 132) + fork(290, 99, 250, 330, 236);
    s += box(48, 132, 94, ["Does the", "chemical dissolve", "in cold water?"]) + box(154, 132, 94, ["Does the", "chemical dissolve", "in cold water?"]);
    s += fork(48, 179, 24, 74, 236) + fork(154, 179, 124, 186, 236);
    s += leaf(24, 248, "calcium", "sulphate") + leaf(74, 248, "sodium", "sulphate") + leaf(124, 248, "calcium", "carbonate") + leaf(186, 248, "sodium", "carbonate");
    s += leaf(250, 248, "nickel", "sulphate") + leaf(330, 248, "nickel", "carbonate");
    return s + "</svg>";
  })();
  const KEY_NAMES = ["calcium sulphate", "sodium sulphate", "calcium carbonate", "sodium carbonate", "nickel sulphate", "nickel carbonate"];

  ex.parts.push({ id: "reactions", order: 7, title: T("Phản ứng hoá học", "Chemical reactions"),
    paper: T("Bỏ câu 5, câu 6(b), câu 8, câu 9(c) và 9(d): ngoài chương trình lớp 7 (cân bằng phương trình kí hiệu, khối lượng nguyên tử, oxi hoá – khử, chất xúc tác, phản ứng thuận nghịch).",
      "Skipped Q5, Q6(b), Q8, Q9(c) and Q9(d): beyond Stage 7 (balancing symbol equations, atomic masses, oxidation and reduction, catalysts, reversible reactions)."), questions: [
    // ---------------- Q1 ----------------
    { id: "RXNQ1", topic: T("Acid chứa nguyên tố nào?", "Which element do acids contain?"),
      stim: [TXT("Ngày xưa sulfuric acid được làm bằng cách đun nóng một chất tên là blue vitriol. Hai phương trình chữ:\n• blue vitriol → copper oxide + sulphur trioxide + water\n• sulphur trioxide + water → sulphuric acid",
        "Long ago sulphuric acid was made by heating a substance called blue vitriol. Two word equations:\n• blue vitriol → copper oxide + sulphur trioxide + water\n• sulphur trioxide + water → sulphuric acid")], items: [
      { id: "a", marks: 3, stimShows: true, distinct: true,
        groups: [["copper", "cu", "đồng"], ["oxygen", "o", "oxi", "ôxi"], ["sulfur", "sulphur", "s", "lưu huỳnh"], ["hydrogen", "h", "hiđro", "hidro"]],
        ask: T("(a) Kể tên ba nguyên tố có trong blue vitriol.", "(a) Name three elements contained in blue vitriol."),
        fields: [txt("1", "copper", ["Cu", "đồng", "oxygen", "O", "oxi", "sulfur", "sulphur", "S", "lưu huỳnh", "hydrogen", "H", "hiđro"]),
          txt("2", "oxygen", ["O", "oxi", "copper", "Cu", "đồng", "sulfur", "sulphur", "S", "lưu huỳnh", "hydrogen", "H", "hiđro"]),
          txt("3", "sulfur", ["sulphur", "S", "lưu huỳnh", "copper", "Cu", "đồng", "oxygen", "O", "oxi", "hydrogen", "H", "hiđro"])],
        think: [T("Khi đun, blue vitriol tách thành ba sản phẩm. Nguyên tử không tự sinh ra hay mất đi, nên mọi nguyên tố trong sản phẩm đều đến từ blue vitriol.", "When heated, blue vitriol splits into three products. Atoms are not made or lost, so every element in the products came from blue vitriol."),
          T("Tên mỗi sản phẩm cho biết nó gồm những nguyên tố nào (bài 2.6, ý 4–6). Nước cũng là hợp chất của hai nguyên tố.", "Each product's name tells you its elements (lesson 2.6, ideas 4–6). Water is a compound of two elements too.")],
        links: [X(8, "8.1"), L(2, "2.6", 3), L(2, "2.6", 5)],
        answer: A("Ba trong bốn nguyên tố: copper, oxygen, sulfur, hydrogen.", "Any three of: copper, oxygen, sulphur, hydrogen.",
          "Mở rộng 8.1: phân huỷ do nhiệt tách một chất thành chất mới, nguyên tử chỉ sắp xếp lại. Bài 2.6, ý 4–6: copper oxide → copper + oxygen; sulphur trioxide → sulphur + oxygen («tri» = ba); water = hydrogen + oxygen. Vậy blue vitriol chứa copper, sulphur, oxygen, hydrogen.",
          "Going further 8.1: thermal decomposition breaks a substance into new ones and the atoms are only rearranged. Lesson 2.6, ideas 4–6: copper oxide → copper + oxygen; sulphur trioxide → sulphur + oxygen ('tri' = three); water = hydrogen + oxygen. So blue vitriol contains copper, sulphur, oxygen and hydrogen.") },
      { id: "b1", marks: 1,
        stim: [TXT("Nhà khoa học Antoine Lavoisier làm acid bằng cách hoà tan các oxide (như sulphur oxide, nitric oxide) vào nước, được sulphuric acid và nitric acid. Ông kết luận: «Mọi acid đều chứa oxygen.» Công thức của hai acid là H₂SO₄ và HNO₃.",
          "The scientist Antoine Lavoisier made acids by dissolving oxides (such as sulphur oxide and nitric oxide) in water, giving sulphuric acid and nitric acid. He concluded: 'All acids contain oxygen.' The formulae of these two acids are H₂SO₄ and HNO₃.")],
        ask: T("(b)(i) Hai công thức này ủng hộ kết luận của Lavoisier như thế nào?", "(b)(i) How do these formulae support Lavoisier's conclusion about acids?"),
        think: [T("Đọc từng kí hiệu trong H₂SO₄ và HNO₃. Kí hiệu nào là của nguyên tố trong kết luận của ông?", "Read each symbol in H₂SO₄ and HNO₃. Which symbol belongs to the element in his conclusion?")],
        links: [L(2, "2.6", 7), L(2, "2.5", 7)],
        answer: A("Cả hai công thức đều có O — cả hai acid đều chứa oxygen.", "Both formulae contain O — both acids contain oxygen.",
          "Bài 2.6, ý 8: công thức gồm kí hiệu các nguyên tố trong hợp chất; bài 2.5, ý 8: O là kí hiệu của oxygen. Cả H₂SO₄ và HNO₃ đều có O. (Viết «có O₂» thì không được điểm.)",
          "Lesson 2.6, idea 8: a formula is made of the symbols of the elements in the compound; lesson 2.5, idea 8: O is the symbol for oxygen. Both H₂SO₄ and HNO₃ contain O. ('They contain O₂' does not score.)"),
        scheme: [P("cả hai đều chứa oxygen (O)", "they both contain oxygen (O)", ["oxygen", "o in", "oxi"])] },
      { id: "b2", marks: 1, ask: T("(b)(ii) Sau khi Lavoisier mất, người ta tìm ra hydrochloric acid, công thức HCl. Giải thích vì sao các nhà khoa học không còn đồng ý với kết luận của ông.", "(b)(ii) After Lavoisier died, hydrochloric acid was identified: its formula is HCl. Explain why scientists no longer supported his conclusion."),
        think: [T("Đọc các kí hiệu trong HCl. Nó có nguyên tố mà Lavoisier nói «mọi acid đều có» không?", "Read the symbols in HCl. Does it have the element Lavoisier said 'all acids' have?"),
          T("Một ví dụ trái ngược là đủ để bác một câu «mọi …».", "One example that does not fit is enough to break an 'all …' statement.")],
        links: [X(8, "8.1"), L(2, "2.6", 7)],
        answer: A("HCl không chứa oxygen, nên không phải mọi acid đều chứa oxygen.", "HCl does not contain oxygen, so not all acids contain oxygen.",
          "Mở rộng 8.1: khi tìm ra hydrochloric acid (HCl) không có oxygen, ý kiến «mọi acid đều chứa oxygen» bị bỏ. Bài 2.6, ý 8: HCl chỉ gồm H và Cl.",
          "Going further 8.1: when hydrochloric acid (HCl), which has no oxygen, was found, the idea that all acids contain oxygen was dropped. Lesson 2.6, idea 8: HCl is only H and Cl."),
        scheme: [P("hydrochloric acid (HCl) không có oxygen / không phải acid nào cũng có oxygen", "hydrochloric acid (HCl) has no oxygen / not all acids contain oxygen", ["no oxygen", "not contain oxygen", "doesn't contain oxygen", "does not contain", "not all", "không có oxygen", "không chứa", "không phải"])] },
      { id: "c1", marks: 1,
        stim: [TXT("Ngày nay các nhà khoa học đồng ý rằng mọi acid đều chứa hydrogen. Hai phương trình chữ:\n• zinc + sulphuric acid → zinc sulphate + hydrogen\n• magnesium + nitric acid → magnesium nitrate + hydrogen",
          "Scientists now agree that all acids contain hydrogen. Two word equations:\n• zinc + sulphuric acid → zinc sulphate + hydrogen\n• magnesium + nitric acid → magnesium nitrate + hydrogen")],
        ask: T("(c)(i) Hai phương trình này ủng hộ ý «acid chứa hydrogen» như thế nào?", "(c)(i) Explain how these equations support the idea that acids contain hydrogen."),
        think: [T("Hai phản ứng dùng hai kim loại khác nhau và hai acid khác nhau. Sản phẩm nào giống nhau ở cả hai?", "The two reactions use different metals and different acids. Which product is the same in both?"),
          T("Kim loại là nguyên tố, nên chất khí đó đến từ đâu?", "The metals are elements, so where must that gas come from?")],
        links: [X(8, "8.1"), L(8, "8.1", 9)],
        answer: A("Cả hai acid khi phản ứng với kim loại đều tạo ra hydrogen (kim loại khác nhau nhưng cùng một khí), nên hydrogen phải đến từ acid.", "Both acids give hydrogen when they react with metals (different metals, the same gas), so the hydrogen must come from the acids.",
          "Mở rộng 8.1: kim loại + acid → muối + hydrogen; kim loại phản ứng với bất kì acid nào cũng giải phóng hydrogen — hydrogen đó đến từ acid. (Chỉ nói «chúng chứa hydrogen» thì chưa đủ.)",
          "Going further 8.1: metal + acid → salt + hydrogen; a metal reacting with any acid gives off hydrogen — that hydrogen comes from the acid. ('They contain hydrogen' alone is not enough.)"),
        scheme: [P("cả hai đều tạo ra hydrogen (khác kim loại nhưng cùng một khí)", "both produce hydrogen (different metals give the same gas)", ["produce hydrogen", "make hydrogen", "give hydrogen", "same gas", "tạo ra hydrogen", "sinh ra hydrogen", "cùng một khí"])] },
      { id: "c2", marks: 1, ask: T("(c)(ii) Hoàn thành phương trình: iron + hydrochloric acid → … + …", "(c)(ii) Complete the equation: iron + hydrochloric acid → … + …"),
        think: [T("Theo đúng kiểu của hai phương trình trên: kim loại + acid → muối + một khí.", "Follow the pattern of the two equations above: metal + acid → salt + a gas."),
          T("Muối của hydrochloric acid có đuôi gì (Mở rộng 8.2)? Kim loại đứng trước.", "What ending does a salt of hydrochloric acid have (Going further 8.2)? The metal goes first.")],
        links: [X(8, "8.1"), X(8, "8.2")],
        answer: A("iron + hydrochloric acid → iron chloride + hydrogen", "iron + hydrochloric acid → iron chloride + hydrogen",
          "Mở rộng 8.1: kim loại + acid → muối + hydrogen (ví dụ zinc + hydrochloric acid → zinc chloride + hydrogen). Mở rộng 8.2: hydrochloric → chloride. Cần đủ cả hai sản phẩm; viết «iron + chloride» thì sai.",
          "Going further 8.1: metal + acid → salt + hydrogen (for example zinc + hydrochloric acid → zinc chloride + hydrogen). Going further 8.2: hydrochloric → chloride. Both products are needed; 'iron + chloride' is wrong."),
        scheme: [P("iron chloride + hydrogen (cả hai)", "iron chloride + hydrogen (both)", ["iron chloride", "fecl"])] }
    ] },
    // ---------------- Q2 ----------------
    { id: "RXNQ2", topic: T("Ba thí nghiệm trong tủ hút", "Three experiments in a fume cupboard"),
      stim: [TXT("Cô giáo làm ba thí nghiệm A, B, C trong tủ hút.\n• A: đun calcium carbonate trong ống nghiệm; calcium oxide còn lại trong ống, carbon dioxide được thu vào xi lanh. Phương trình chữ: calcium carbonate → calcium oxide + carbon dioxide.\n• B: đun mạt sắt và lưu huỳnh cùng nhau. Phương trình chữ: iron + sulphur → iron sulphide.\n• C: cho đồng nóng vào lọ khí chlorine; miếng đồng phủ một lớp chất rắn màu nâu. Phương trình chữ: copper + chlorine → … (để trống).",
        "A teacher shows three experiments A, B and C in a fume cupboard.\n• A: calcium carbonate is heated in a tube; calcium oxide forms in the tube and carbon dioxide is collected in a syringe. Word equation: calcium carbonate → calcium oxide + carbon dioxide.\n• B: iron filings and sulphur are heated together. Word equation: iron + sulphur → iron sulphide.\n• C: hot copper is added to a jar of chlorine; the copper becomes covered with a brownish solid. Word equation: copper + chlorine → … (left blank).")], items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Từ các chất trong ba thí nghiệm, nêu tên một nguyên tố kim loại.", "(a)(i) From the substances in the three experiments, name one metallic element."),
        think: [T("Nguyên tố chỉ có một loại nguyên tử — tên của nó không có hai phần như «… oxide». Trong các nguyên tố đó, cái nào là kim loại (bài 5.1)?", "An element has only one kind of atom — its name is a single word, not two parts like '… oxide'. Which of those elements is a metal (lesson 5.1)?")],
        links: [L(2, "2.5", 3), L(5, "5.1", 0), X(5, "5.1")],
        answer: A("Iron (sắt) — hoặc copper (đồng).", "Iron — or copper.",
          "Bài 2.5, ý 4: nguyên tố chỉ gồm một loại nguyên tử. Các nguyên tố trong ba thí nghiệm là iron, sulphur, copper, chlorine; iron và copper là kim loại (Mở rộng 5.1: kim loại nằm bên trái và ở giữa bảng tuần hoàn).",
          "Lesson 2.5, idea 4: an element is made of only one kind of atom. The elements in the experiments are iron, sulphur, copper and chlorine; iron and copper are metals (Going further 5.1: metals are on the left and in the middle of the Periodic Table)."),
        scheme: [P("iron hoặc copper", "iron or copper", ["iron", "copper", "calcium", "sắt", "đồng"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Nêu tên một nguyên tố phi kim.", "(a)(ii) Name one non-metallic element."),
        think: [T("Tìm các nguyên tố đứng riêng một mình ở vế trái phương trình. Cái nào không bóng, giòn hoặc là chất khí — tức là phi kim (bài 5.1)?", "Find the single elements on the left of the equations. Which of them is not shiny, is brittle or is a gas — that is, a non-metal (lesson 5.1)?")],
        links: [L(2, "2.5", 3), L(5, "5.1", 10), X(2, "2.6")],
        answer: A("Sulphur (lưu huỳnh) — hoặc chlorine.", "Sulphur — or chlorine.",
          "Bài 2.5, ý 4: nguyên tố chỉ gồm một loại nguyên tử. Sulphur (chất rắn vàng, giòn) và chlorine (khí vàng lục — Mở rộng 2.6) là phi kim; bài 5.1, ý 11: nhiều phi kim là chất khí.",
          "Lesson 2.5, idea 4: an element has only one kind of atom. Sulphur (a brittle yellow solid) and chlorine (a yellow-green gas — Going further 2.6) are non-metals; lesson 5.1, idea 11: many non-metals are gases."),
        scheme: [P("sulphur hoặc chlorine (chấp nhận oxygen, carbon)", "sulphur or chlorine (oxygen or carbon also accepted)", ["sulphur", "sulfur", "chlorine", "oxygen", "carbon", "lưu huỳnh"])] },
      { id: "a3", marks: 1, ask: T("(a)(iii) Nêu tên hai hợp chất.", "(a)(iii) Name two compounds."),
        think: [T("Hợp chất gồm hai hay nhiều nguyên tố liên kết với nhau; tên của nó thường có hai phần, phần sau có đuôi «-ide» hay «-ate».", "A compound has two or more elements bonded together; its name usually has two parts, the second ending in '-ide' or '-ate'.")],
        links: [L(2, "2.6", 0), L(2, "2.6", 3), L(2, "2.6", 4)],
        answer: A("Hai trong các chất: calcium carbonate, calcium oxide, carbon dioxide, iron sulphide (sản phẩm của thí nghiệm C cũng được chấp nhận).", "Any two of: calcium carbonate, calcium oxide, carbon dioxide, iron sulphide (the product of experiment C is also accepted).",
          "Bài 2.6, ý 1: hợp chất gồm nhiều loại nguyên tử gắn chặt với nhau; ý 4–5: hai nguyên tố → đuôi «-ide», thêm oxygen → đuôi «-ate». Các chất có tên như vậy trong ba thí nghiệm đều là hợp chất.",
          "Lesson 2.6, idea 1: a compound has different kinds of atoms joined together; ideas 4–5: two elements → '-ide', with oxygen added → '-ate'. The substances named like that in the experiments are compounds."),
        scheme: [P("hai hợp chất đúng (calcium carbonate, calcium oxide, carbon dioxide, iron sulphide, hoặc sản phẩm của C)", "two correct compounds (calcium carbonate, calcium oxide, carbon dioxide, iron sulphide, or the product of C)",
          ["calcium carbonate", "calcium oxide", "carbon dioxide", "iron sulphide", "iron sulfide", "copper chloride"])] },
      { id: "b", marks: 1, ask: T("(b) Ở thí nghiệm B, mạt sắt lúc đầu nặng 2,0 g, còn iron sulphide tạo thành nặng 2,8 g. Giải thích vì sao khối lượng tăng.", "(b) In experiment B the iron filings weighed 2.0 g at the start and the iron sulphide made weighed 2.8 g. Explain this increase in mass."),
        think: [T("Sản phẩm được tạo từ những chất phản ứng nào? Chỉ cân mỗi một chất phản ứng lúc đầu thì có đủ không?", "Which reactants is the product made from? Was only one of them weighed at the start?"),
          T("Nguyên tử không mất đi hay sinh ra (Mở rộng 8.1). Phần 0,8 g thêm vào là của chất nào?", "Atoms are not lost or made (Going further 8.1). Whose atoms are the extra 0.8 g?")],
        links: [X(8, "8.1"), L(2, "2.7", 1)],
        answer: A("Sắt đã kết hợp (phản ứng) với lưu huỳnh: các nguyên tử lưu huỳnh gắn vào sắt, nên sản phẩm nặng hơn — lưu huỳnh đã phản ứng nặng 0,8 g.", "The iron combined (reacted) with sulphur: sulphur atoms joined the iron, so the product is heavier — the sulphur that reacted weighed 0.8 g.",
          "Bài 2.7, ý 2: đun sắt với lưu huỳnh, chúng kết hợp thành iron sulphide. Mở rộng 8.1: nguyên tử chỉ sắp xếp lại, tổng khối lượng không đổi — 2,0 g sắt + 0,8 g lưu huỳnh = 2,8 g iron sulphide. (Viết «sắt trộn với lưu huỳnh» thì sai: đó là hỗn hợp, không phải phản ứng.)",
          "Lesson 2.7, idea 2: heating iron with sulphur makes them combine into iron sulphide. Going further 8.1: atoms are only rearranged, the total mass stays the same — 2.0 g iron + 0.8 g sulphur = 2.8 g iron sulphide. ('The iron mixed with sulphur' is wrong: that is a mixture, not a reaction.)"),
        scheme: [P("sắt đã kết hợp / phản ứng với lưu huỳnh (lưu huỳnh có khối lượng 0,8 g)", "the iron reacted / combined with sulphur (the sulphur had a mass of 0.8 g)", ["combined", "reacted", "joined", "gained", "0.8", "kết hợp", "phản ứng"])] },
      { id: "c", marks: 1, ask: T("(c) Hoàn thành phương trình chữ của phản ứng ở thí nghiệm C: copper + chlorine → …", "(c) Complete the word equation for experiment C: copper + chlorine → …"),
        fields: [txt("", "copper chloride", ["copper(II) chloride", "copper (II) chloride", "CuCl2"])],
        think: [T("Hai nguyên tố kết hợp thành một hợp chất. Kim loại đứng trước, tên phi kim đổi sang đuôi nào khi chỉ có hai nguyên tố (bài 2.6, ý 4)?", "Two elements join into one compound. The metal goes first; what ending does the non-metal's name take when there are only two elements (lesson 2.6, idea 4)?"),
          T("So với thí nghiệm B: iron + sulphur → iron sulphide.", "Compare with experiment B: iron + sulphur → iron sulphide.")],
        links: [L(2, "2.6", 3), L(2, "2.6", 1)],
        answer: A("copper + chlorine → copper chloride", "copper + chlorine → copper chloride",
          "Bài 2.6, ý 4: kim loại đứng trước, phi kim đổi tên; hợp chất hai nguyên tố có đuôi «-ide». Ý 2: sodium + chlorine → sodium chloride; tương tự copper + chlorine → copper chloride.",
          "Lesson 2.6, idea 4: the metal comes first and the non-metal's name changes; a compound of two elements ends in '-ide'. Idea 2: sodium + chlorine → sodium chloride; in the same way copper + chlorine → copper chloride.") }
    ] },
    // ---------------- Q3 ----------------
    { id: "RXNQ3", topic: T("Làm muối từ kim loại và oxide", "Making salts from a metal and an oxide"),
      stim: [TXT("Magnesium chloride được tạo thành khi magnesium phản ứng với một acid.", "Magnesium chloride is formed when magnesium reacts with an acid.")], items: [
      { id: "a1", marks: 2, ask: T("(a)(i) Hoàn thành phương trình chữ: magnesium + … → magnesium chloride + …", "(a)(i) Complete the word equation: magnesium + … → magnesium chloride + …"),
        think: [T("Đuôi «chloride» của muối cho biết acid nào (Mở rộng 8.2)?", "The salt's ending 'chloride' tells you which acid (Going further 8.2)?"),
          T("Kim loại + acid → muối + một chất khí cháy với tiếng «pốp».", "Metal + acid → salt + a gas that burns with a 'pop'.")],
        links: [X(8, "8.2"), X(8, "8.1"), L(8, "8.1", 9)],
        answer: A("magnesium + hydrochloric acid → magnesium chloride + hydrogen", "magnesium + hydrochloric acid → magnesium chloride + hydrogen",
          "Mở rộng 8.2: tên muối lấy đuôi từ acid — hydrochloric → chloride. Mở rộng 8.1: kim loại + acid → muối + hydrogen; bài 8.1, ý 10: magnesium với hydrochloric acid sinh khí hydrogen. (Không được viết «hydrogen chloride» hay công thức.)",
          "Going further 8.2: the salt's ending comes from the acid — hydrochloric → chloride. Going further 8.1: metal + acid → salt + hydrogen; lesson 8.1, idea 10: magnesium with hydrochloric acid gives hydrogen gas. ('Hydrogen chloride' or formulae do not score.)"),
        scheme: [P("acid: hydrochloric acid", "the acid: hydrochloric acid", ["hydrochloric"]), P("sản phẩm còn lại: hydrogen", "the other product: hydrogen", ["hydrogen", "hiđro", "hidro"])] },
      { id: "a2", marks: 1, ask: T("(a)(ii) Gợi ý vì sao trộn magnesium với acid này tạo được magnesium chloride, nhưng trộn copper với acid này thì không tạo được copper chloride.", "(a)(ii) Suggest why mixing magnesium with this acid makes magnesium chloride, but mixing copper with it does not make copper chloride."),
        think: [T("Các kim loại phản ứng với acid ở mức độ khác nhau. Mở rộng 8.1 kể magnesium và đồng phản ứng với acid loãng thế nào?", "Metals react with acids to different extents. What does Going further 8.1 say about magnesium and copper with dilute acid?")],
        links: [X(8, "8.1"), L(8, "8.1", 1)],
        answer: A("Magnesium hoạt động hoá học mạnh hơn (dễ phản ứng hơn) copper; copper kém hoạt động nên gần như không phản ứng với acid loãng.", "Magnesium is more reactive than copper; copper is too unreactive to react with the dilute acid.",
          "Mở rộng 8.1: magnesium sủi bọt mạnh với acid, còn đồng gần như không phản ứng với acid loãng. Bài 8.1, ý 2: tính chất hoá học cho biết chất dễ phản ứng đến đâu. (Ở lớp trên em sẽ học dãy hoạt động hoá học.)",
          "Going further 8.1: magnesium fizzes fast with acid, while copper hardly reacts with dilute acid. Lesson 8.1, idea 2: chemical properties tell how readily a substance reacts. (In later years you will meet the reactivity series.)"),
        scheme: [P("magnesium hoạt động mạnh hơn copper / copper kém hoạt động, không phản ứng", "magnesium is more reactive than copper / copper is less reactive and does not react", ["more reactive", "less reactive", "unreactive", "mạnh hơn", "kém hoạt động"])] },
      { id: "b", marks: 1, ask: T("(b) Copper sulphate được làm bằng cách cho copper oxide vào một acid khác. Đó là acid nào?", "(b) Copper sulphate is made by adding copper oxide to a different acid. Name the acid."),
        scheme: [P("sulphuric acid (sulfuric acid)", "sulphuric acid (sulfuric acid)", ["sulfuric", "sulphuric", "h2so4", "axit sunfuric"])],
        think: [T("Đuôi «-ate» trong tên muối cho biết acid nào? (Mở rộng 8.2 ghép mỗi acid với đuôi muối của nó.)", "Which acid does the salt's ending '-ate' come from? (Going further 8.2 pairs each acid with its salt ending.)")],
        links: [X(8, "8.2")],
        answer: A("Sulphuric acid (sulfuric acid).", "Sulphuric acid (sulfuric acid).",
          "Mở rộng 8.2: tên muối lấy đuôi từ acid — sulfuric → sulfate; và copper oxide + sulfuric acid → copper sulfate + nước.",
          "Going further 8.2: the salt's ending comes from the acid — sulphuric → sulphate; and copper oxide + sulphuric acid → copper sulphate + water.") },
      { id: "c", marks: 2, stimShows: true, ask: T("(c) Viết tên hợp chất ứng với mỗi công thức: CuSO₄ và MgCl₂.", "(c) Write the name of the compound for each formula: CuSO₄ and MgCl₂."),
        fields: [txt("CuSO₄", "copper sulfate", ["copper sulphate", "copper(II) sulfate", "copper(II) sulphate"]), txt("MgCl₂", "magnesium chloride")],
        think: [T("Đổi từng kí hiệu ra tên nguyên tố: Cu, S, O; Mg, Cl (bài 2.5).", "Turn each symbol into an element: Cu, S, O; Mg, Cl (lesson 2.5)."),
          T("Kim loại đứng trước. Hai nguyên tố → đuôi «-ide»; hai nguyên tố cùng oxygen → đuôi «-ate» (bài 2.6, ý 4–5).", "The metal goes first. Two elements → '-ide'; two elements plus oxygen → '-ate' (lesson 2.6, ideas 4–5).")],
        links: [L(2, "2.6", 3), L(2, "2.6", 4), L(2, "2.5", 7)],
        answer: A("CuSO₄: copper sulphate (copper sulfate); MgCl₂: magnesium chloride (hai chất).", "CuSO₄: copper sulphate; MgCl₂: magnesium chloride (both names).",
          "Bài 2.6, ý 4: kim loại đứng trước, hai nguyên tố có đuôi «-ide» → Mg + Cl = magnesium chloride; ý 5: hai nguyên tố cùng oxygen có đuôi «-ate» → Cu + S + O = copper sulphate.",
          "Lesson 2.6, idea 4: the metal first, two elements end in '-ide' → Mg + Cl = magnesium chloride; idea 5: two elements plus oxygen end in '-ate' → Cu + S + O = copper sulphate.") }
    ] },
    // ---------------- Q4 ----------------
    { id: "RXNQ4", topic: T("Làm phân bón ammonium nitrate", "Making the fertiliser ammonium nitrate"),
      stim: [TXT("Ammonium nitrate là phân bón dùng trong vườn, được sản xuất từ khí ammonia và nitric acid qua các giai đoạn:\n• A: ammonia và nitric acid phản ứng tạo dung dịch ammonium nitrate.\n• B: nước được tách khỏi dung dịch, được hơi nước nóng và ammonium nitrate nóng chảy.\n• C: hơi nước ngưng tụ thành nước.\n• D: thổi không khí lạnh qua ammonium nitrate nóng chảy để được ammonium nitrate rắn.",
        "Ammonium nitrate is a garden fertiliser made from ammonia gas and nitric acid in stages:\n• A: ammonia and nitric acid react to give a solution of ammonium nitrate.\n• B: water is separated from the solution to give steam and molten ammonium nitrate.\n• C: the steam condenses to form water.\n• D: cold air is bubbled through the molten ammonium nitrate to form solid ammonium nitrate.")], items: [
      { id: "a", marks: 1, ask: T("(a) Ammonia là một khí có tính kiềm. Ở giai đoạn A, một kiềm phản ứng với một acid. Kiềm có tác dụng gì với acid?", "(a) Ammonia is an alkaline gas. In stage A an alkali reacts with an acid. What effect does an alkali have on an acid?"),
        think: [T("Acid và kiềm là hai chất đối nghịch. Trộn chúng thì chúng làm gì với nhau (bài 8.2, ý 1)?", "Acids and alkalis are opposites. What do they do to each other when mixed (lesson 8.2, idea 1)?")],
        links: [{ unit: 8, sec: "8.2", idea: 0, quiet: true }, L(5, "5.5", 5)],
        answer: A("Kiềm trung hoà acid (phản ứng trung hoà).", "It neutralises it (neutralisation).",
          "Bài 8.2, ý 1: acid và kiềm triệt tiêu lẫn nhau, tạo dung dịch trung tính — đó là phản ứng trung hoà. Mở rộng 8.2: ammonia là khí có tính kiềm.",
          "Lesson 8.2, idea 1: acids and alkalis cancel each other out and make a neutral solution — neutralisation. Going further 8.2: ammonia is an alkaline gas."),
        scheme: [P("trung hoà acid", "it neutralises the acid", ["neutralis", "neutraliz", "neutral", "trung hoà", "trung hòa"])] },
      { id: "b1", marks: 1, ask: T("(b)(i) Công thức của ammonium nitrate là NH₄NO₃. Nó có bao nhiêu nguyên tố khác nhau?", "(b)(i) The formula for ammonium nitrate is NH₄NO₃. How many different elements are there in it?"),
        fields: [num("", 3)],
        think: [T("Mỗi kí hiệu bắt đầu bằng chữ in hoa là một nguyên tố. Một kí hiệu xuất hiện hai lần vẫn chỉ tính một nguyên tố.", "Each symbol starting with a capital letter is one element. A symbol that appears twice is still one element.")],
        links: [L(2, "2.6", 7), L(2, "2.5", 7)],
        answer: A("3 nguyên tố: nitrogen (N), hydrogen (H), oxygen (O).", "3 elements: nitrogen (N), hydrogen (H) and oxygen (O).",
          "Bài 2.6, ý 8: công thức gồm kí hiệu các nguyên tố. Trong NH₄NO₃ có N (hai lần), H và O — ba nguyên tố khác nhau.",
          "Lesson 2.6, idea 8: a formula is made of the elements' symbols. NH₄NO₃ has N (twice), H and O — three different elements.") },
      { id: "b2", marks: 1, ask: T("(b)(ii) Công thức NH₄NO₃ biểu diễn bao nhiêu nguyên tử?", "(b)(ii) How many atoms are represented in the formula NH₄NO₃?"),
        fields: [num("", 9)],
        think: [T("Đếm theo từng kí hiệu: số nhỏ phía dưới bên phải cho biết mấy nguyên tử; không có số là một.", "Count symbol by symbol: the small number low on the right says how many atoms; no number means one.")],
        links: [L(2, "2.6", 8)],
        answer: A("9 nguyên tử: N 1 + H 4 + N 1 + O 3 = 9.", "9 atoms: N 1 + H 4 + N 1 + O 3 = 9.",
          "Bài 2.6, ý 9: số nhỏ viết dưới bên phải kí hiệu là số nguyên tử; không có số là một. NH₄NO₃: 1 + 4 + 1 + 3 = 9.",
          "Lesson 2.6, idea 9: the small number low after a symbol is the number of atoms; no number means one. NH₄NO₃: 1 + 4 + 1 + 3 = 9.") },
      { id: "c", marks: 2, stimShows: true, ask: T("(c) Potassium nitrate cũng là phân bón, làm từ potassium hydroxide và một acid. Hoàn thành phương trình chữ (nêu tên acid): potassium hydroxide + … → potassium nitrate + …", "(c) Potassium nitrate is also a fertiliser, made from potassium hydroxide and an acid. Complete the word equation, naming the acid: potassium hydroxide + … → potassium nitrate + …"),
        fields: [txt("acid", "nitric acid", ["HNO3", "axit nitric"]), txt("sản phẩm / product", "water", ["H2O", "nước"])],
        think: [T("Đuôi «nitrate» của muối đến từ acid nào? Nhìn giai đoạn A của nhà máy.", "Which acid gives the salt ending 'nitrate'? Look at stage A of the factory."),
          T("Kiềm + acid → muối + một chất nữa luôn đi kèm (Mở rộng 8.2).", "Alkali + acid → salt + one more product that always comes with it (Going further 8.2).")],
        links: [X(8, "8.2"), L(8, "8.2", 4)],
        answer: A("potassium hydroxide + nitric acid → potassium nitrate + water", "potassium hydroxide + nitric acid → potassium nitrate + water",
          "Mở rộng 8.2: acid + kiềm luôn tạo muối và nước; nitric acid tạo muối nitrate (potassium hydroxide + nitric acid → potassium nitrate + nước). Bài 8.2, ý 5: hydrochloric acid + sodium hydroxide → sodium chloride + nước có cùng kiểu.",
          "Going further 8.2: an acid and an alkali always make a salt and water; nitric acid makes nitrates (potassium hydroxide + nitric acid → potassium nitrate + water). Lesson 8.2, idea 5: hydrochloric acid + sodium hydroxide → sodium chloride + water follows the same pattern.") }
    ] },
    // ---------------- Q6 ----------------
    { id: "RXNQ6", topic: T("Khoáng vật chứa chì và khối lượng trong phản ứng", "Lead minerals and mass in a reaction"),
      stim: [TXT("Galena là quặng chì (lead). Mỏ galena thường có cả các khoáng vật trong bảng.", "Galena is an ore of lead. Galena deposits often contain all the minerals in the table."),
        { type: "table", caption: T("Khoáng vật và công thức", "Minerals and formulae"), head: [H("khoáng vật", "mineral"), H("công thức", "formula")],
          rows: [["galena", "PbS"], ["calcite", "CaCO₃"], ["fluorite", "CaF₂"], ["zinc blende", "ZnS"]], rowHead: true }], items: [
      { id: "a", marks: 2, ask: T("(a) Viết tên hoá học của galena và fluorite.", "(a) Give the chemical names of galena and fluorite."),
        fields: [txt("galena (PbS)", "lead sulfide", ["lead sulphide", "lead(II) sulfide", "lead(II) sulphide"]), txt("fluorite (CaF₂)", "calcium fluoride")],
        think: [T("Đổi kí hiệu ra tên: Pb là kim loại mà đề nói galena là quặng của nó; S và Ca, F có trong 20 nguyên tố đầu (bài 2.5).", "Turn the symbols into names: Pb is the metal the paper says galena is an ore of; S, Ca and F are among the first 20 elements (lesson 2.5)."),
          T("Kim loại đứng trước; hợp chất chỉ có hai nguyên tố thì tên phi kim có đuôi «-ide» (bài 2.6, ý 4).", "The metal goes first; with only two elements the non-metal's name ends in '-ide' (lesson 2.6, idea 4).")],
        links: [L(2, "2.6", 3), L(2, "2.5", 7)],
        answer: A("Galena: lead sulphide (lead sulfide); fluorite: calcium fluoride (CaF₂).", "Galena: lead sulphide (PbS); fluorite: calcium fluoride (CaF₂).",
          "Bài 2.6, ý 4: kim loại đứng trước, hợp chất hai nguyên tố có đuôi «-ide». PbS = lead + sulphur → lead sulphide; CaF₂ = calcium + fluorine → calcium fluoride.",
          "Lesson 2.6, idea 4: the metal comes first and a compound of two elements ends in '-ide'. PbS = lead + sulphur → lead sulphide; CaF₂ = calcium + fluorine → calcium fluoride.") },
      { id: "c1", marks: 1,
        stim: [TXT("Có thể lấy chì từ lead oxide bằng cách đun nóng nó trong khí hydrogen: lead oxide + hydrogen → lead + water (PbO + H₂ → Pb + H₂O).", "Lead can also be obtained by heating lead oxide in hydrogen: lead oxide + hydrogen → lead + water (PbO + H₂ → Pb + H₂O).")],
        ask: T("(c)(i) 112 g lead oxide phản ứng với 1 g hydrogen, tạo ra 104 g chì. Bao nhiêu gam nước được tạo thành?", "(c)(i) 112 g of lead oxide reacted with 1 g of hydrogen to give 104 g of lead. What mass of water was formed?"),
        fields: [num("khối lượng nước / mass of water", 9, 0, "g")],
        think: [T("Tổng khối lượng các chất phản ứng bằng tổng khối lượng các sản phẩm (Mở rộng 8.1).", "The total mass of the reactants equals the total mass of the products (Going further 8.1)."),
          T("Cộng hai chất phản ứng, rồi trừ đi sản phẩm đã biết.", "Add the two reactants, then take away the product you know.")],
        links: [X(8, "8.1"), L(8, "8.1", 3)],
        answer: A("112 + 1 − 104 = 9 g nước.", "112 + 1 − 104 = 9 g of water.",
          "Mở rộng 8.1: nguyên tử chỉ sắp xếp lại nên tổng khối lượng không đổi. Chất phản ứng: 112 g + 1 g = 113 g; sản phẩm: 104 g chì + nước, nên nước = 113 − 104 = 9 g. Nhớ ghi đơn vị g.",
          "Going further 8.1: atoms are only rearranged, so the total mass stays the same. Reactants: 112 g + 1 g = 113 g; products: 104 g of lead + water, so water = 113 − 104 = 9 g. Remember the unit g.") },
      { id: "c2", marks: 1, ask: T("(c)(ii) Đun nóng mạnh trong không khí, chì tạo thành lead oxide. Từ 26 g chì, nhiều nhất thu được bao nhiêu gam lead oxide?", "(c)(ii) Heated strongly in air, lead forms lead oxide. What is the most lead oxide you could get from 26 g of lead?"),
        fields: [num("lead oxide", 28, 0, "g")],
        think: [T("Câu (c)(i) cho biết: bao nhiêu gam chì đi cùng 112 g lead oxide?", "Part (c)(i) tells you: how many grams of lead go with 112 g of lead oxide?"),
          T("26 g là một phần mấy của số gam chì đó? Lấy đúng phần ấy của 112 g.", "26 g is what fraction of that amount of lead? Take the same fraction of 112 g.")],
        links: [X(8, "8.1")],
        answer: A("104 g chì ↔ 112 g lead oxide; 26 g = 104 ÷ 4, nên lead oxide = 112 ÷ 4 = 28 g.", "104 g of lead ↔ 112 g of lead oxide; 26 g = 104 ÷ 4, so lead oxide = 112 ÷ 4 = 28 g.",
          "Mở rộng 8.1: nguyên tử không mất đi hay sinh ra, nên chì và lead oxide luôn đi theo cùng một tỉ lệ khối lượng: 104 g chì nằm trong 112 g lead oxide. 26 g là một phần tư của 104 g, nên được một phần tư của 112 g = 28 g.",
          "Going further 8.1: atoms are not lost or made, so lead and lead oxide always go in the same mass ratio: 104 g of lead is in 112 g of lead oxide. 26 g is a quarter of 104 g, so you get a quarter of 112 g = 28 g.") }
    ] },
    // ---------------- Q7 ----------------
    { id: "RXNQ7", topic: T("Dùng khóa để nhận biết hoá chất", "Using a key to identify chemicals"),
      stim: [SVG(KEY, "Khóa trên đề dùng để nhận biết sáu hoá chất.", "The paper's key for identifying six chemicals.")], stimShows: true, items: [
      { id: "a1", marks: 1, ask: T("(a)(i) Hoá chất A là bột trắng; nó sủi bọt khi cho dilute hydrochloric acid vào; nó tan trong nước lạnh. A là chất nào?", "(a)(i) Chemical A is a white powder. It fizzes when dilute hydrochloric acid is added. It dissolves in cold water. What is A?"),
        fields: [mc("", KEY_NAMES, 3)],
        think: [T("Bắt đầu ở ô trên cùng và trả lời từng câu hỏi bằng thông tin về A, đi theo nhánh «yes» hoặc «no».", "Start at the top box and answer each question with what you know about A, following the 'yes' or 'no' branch.")],
        links: [L(4, "4.4", 4), L(4, "4.4", 1)],
        answer: A("Sodium carbonate.", "Sodium carbonate.",
          "Bài 4.4, ý 5: bắt đầu từ câu trên cùng, trả lời có/không rồi đi theo đường nối. A không xanh → «no»; sủi bọt → «yes»; tan trong nước lạnh → «yes» → sodium carbonate.",
          "Lesson 4.4, idea 5: start at the top question, answer yes or no and follow the line. A is not green → 'no'; it fizzes → 'yes'; it dissolves in cold water → 'yes' → sodium carbonate.") },
      { id: "a2", marks: 1, ask: T("(a)(ii) Hoá chất B là bột màu xanh lục; nó không sủi bọt khi cho dilute hydrochloric acid vào. B là chất nào?", "(a)(ii) Chemical B is a green powder. It does not fizz when dilute hydrochloric acid is added. What is B?"),
        fields: [mc("", KEY_NAMES, 4)],
        think: [T("Câu đầu: B có xanh lục không? Đi sang nhánh đó, rồi trả lời câu về sủi bọt.", "First question: is B green? Go down that branch and answer the fizzing question.")],
        links: [L(4, "4.4", 4)],
        answer: A("Nickel sulphate.", "Nickel sulphate.",
          "Bài 4.4, ý 5: đi theo câu trả lời. B xanh lục → «yes»; không sủi bọt → «no» → nickel sulphate.",
          "Lesson 4.4, idea 5: follow the answers. B is green → 'yes'; it does not fizz → 'no' → nickel sulphate.") },
      { id: "a3", marks: 1, ask: T("(a)(iii) Hoá chất C là bột trắng; không sủi bọt khi cho dilute hydrochloric acid vào; không tan trong nước lạnh. C là chất nào?", "(a)(iii) Chemical C is a white powder. It does not fizz when dilute hydrochloric acid is added. It is insoluble in cold water. What is C?"),
        fields: [mc("", KEY_NAMES, 0)],
        think: [T("Ba câu hỏi, ba câu trả lời: xanh lục? sủi bọt? tan trong nước lạnh? Đi từng bước.", "Three questions, three answers: green? fizzes? dissolves in cold water? Go step by step.")],
        links: [L(4, "4.4", 4)],
        answer: A("Calcium sulphate.", "Calcium sulphate.",
          "Bài 4.4, ý 5: C không xanh → «no»; không sủi bọt → «no»; không tan (insoluble) → «no» → calcium sulphate.",
          "Lesson 4.4, idea 5: C is not green → 'no'; no fizzing → 'no'; insoluble → 'no' → calcium sulphate.") },
      { id: "b", marks: 2, ask: T("(b) Nickel carbonate có màu xanh lục. Chính nickel, chứ không phải phần carbonate, làm nó có màu xanh lục. Dùng thông tin trong khóa, giải thích vì sao em biết điều đó.", "(b) Nickel carbonate is green. It is the nickel that makes it green, not the carbonate. Using the key, explain how you know this."),
        think: [T("Trong khóa, những chất nào nằm ở nhánh «green: yes»? Chúng có chung phần nào trong tên?", "In the key, which chemicals are on the 'green: yes' branch? Which part of their names do they share?"),
          T("Còn các carbonate khác (calcium carbonate, sodium carbonate) nằm ở nhánh nào?", "And on which branch are the other carbonates (calcium carbonate, sodium carbonate)?")],
        links: [L(4, "4.4", 4), L(2, "2.6", 3)],
        answer: A("Cả hai hợp chất của nickel (nickel carbonate và nickel sulphate) đều xanh lục; các carbonate khác (calcium carbonate, sodium carbonate) thì không xanh (màu trắng). Vậy màu xanh đi cùng nickel.",
          "Both nickel compounds (nickel carbonate and nickel sulphate) are green; the other carbonates (calcium carbonate, sodium carbonate) are not green (they are white). So the green goes with the nickel.",
          "Bài 4.4, ý 5: đọc khóa theo từng nhánh. Nhánh «green: yes» chỉ có hai hợp chất của nickel; hai carbonate còn lại ở nhánh «no». Bài 2.6, ý 4: tên hợp chất cho biết nó gồm những nguyên tố nào — phần chung của các chất xanh là nickel.",
          "Lesson 4.4, idea 5: read the key branch by branch. The 'green: yes' branch holds only the two nickel compounds; the other two carbonates are on the 'no' branch. Lesson 2.6, idea 4: a compound's name tells which elements it is made of — what the green chemicals share is nickel."),
        scheme: [P("cả hai hợp chất nickel đều xanh (nickel sulphate cũng xanh)", "both nickel compounds are green (nickel sulphate is green too)", ["nickel sulphate", "nickel sulfate", "both nickel", "nickel compounds", "hợp chất nickel"]),
          P("các carbonate khác không xanh (calcium / sodium carbonate màu trắng)", "the other carbonates are not green (calcium / sodium carbonate are white)", ["calcium carbonate", "sodium carbonate", "white", "not green", "trắng", "không xanh"])] }
    ] },
    // ---------------- Q9 ----------------
    { id: "RXNQ9", topic: T("Muối ammonium dùng trong nông nghiệp", "Ammonium salts on the farm"),
      stim: [TXT("Các muối ammonium, như ammonium sulfate, giúp nông dân trồng trọt. (Đề có ảnh một cánh đồng rau.)", "Ammonium salts, such as ammonium sulfate, are used to help farmers grow crops. (The paper shows a photo of a field of crops.)")], items: [
      { id: "a", marks: 1, ask: T("(a) Chọn từ đúng: «Muối ammonium chứa nitrogen và được nông dân dùng làm … để bù lại nitrogen bị mất khỏi đất.»", "(a) Choose the correct word: 'Ammonium salts contain nitrogen and are used by farmers as … to replace the nitrogen lost from the soil.'"),
        fields: [mc("", [T("fertilisers (phân bón)", "fertilisers"), T("insecticides (thuốc trừ sâu bọ)", "insecticides"), T("pesticides (thuốc trừ dịch hại)", "pesticides")], 0)],
        think: [T("Nông dân muốn diệt một sinh vật nào đó, hay muốn bù lại chất dinh dưỡng mà cây cần? Từ nào trong hộp mang nghĩa đó?", "Does the farmer want to kill some living thing, or to put back a nutrient that plants need? Which word in the box means that?")],
        links: [X(8, "8.2"), L(8, "8.2", 10)],
        answer: A("Fertilisers (phân bón).", "Fertilisers.",
          "Mở rộng 8.2: các muối ammonium và nitrate chứa nitrogen nên được dùng làm phân bón giúp cây lớn. Thuốc trừ sâu bọ, trừ dịch hại thì diệt sinh vật, không bổ sung nitrogen.",
          "Going further 8.2: ammonium and nitrate salts contain nitrogen, so they are used as fertilisers to help crops grow. Insecticides and pesticides kill living things; they do not add nitrogen.") },
      { id: "b", marks: 1, ask: T("(b) Ammonia được làm bằng cách cho nitrogen phản ứng với hydrogen. Nguyên liệu nào cung cấp nitrogen?", "(b) Ammonia is made by reacting nitrogen with hydrogen. Which raw material provides the nitrogen?"),
        fields: [mc("", [T("không khí (air)", "air"), T("dầu thô (crude oil)", "crude oil"), T("nước (water)", "water")], 0)],
        think: [T("Nhớ thành phần của không khí ở bài 2.7: khí nào chiếm nhiều nhất?", "Remember what air is made of (lesson 2.7): which gas is there most of?")],
        links: [L(2, "2.7", 6), X(8, "8.2")],
        answer: A("Không khí (air).", "Air.",
          "Bài 2.7, ý 7: không khí là hỗn hợp, khoảng 78% là nitrogen. Mở rộng 8.2: nitrogen để làm phân bón lấy từ không khí. Nước chỉ gồm hydrogen và oxygen.",
          "Lesson 2.7, idea 7: air is a mixture, about 78% nitrogen. Going further 8.2: the nitrogen for fertilisers comes from the air. Water is only hydrogen and oxygen.") },
      { id: "e1", marks: 1, ask: T("(e)(i) Dung dịch ammonia trong nước có tính kiềm. Giá trị nào có thể là pH của nó: 4, 7 hay 10?", "(e)(i) A solution of ammonia in water is alkaline. Which of these could be its pH: 4, 7 or 10?"),
        fields: [mc("", ["4", "7", "10"], 2)],
        think: [T("Kiềm nằm ở phía nào của số 7 trên thang pH?", "On which side of 7 are alkalis on the pH scale?")],
        links: [X(5, "5.6"), L(5, "5.6", 7)],
        answer: A("pH 10.", "pH 10.",
          "Mở rộng 5.6: pH lớn hơn 7 là kiềm. Trong ba số, chỉ 10 lớn hơn 7; 4 là acid, 7 là trung tính.",
          "Going further 5.6: a pH above 7 is alkaline. Of the three numbers only 10 is above 7; 4 is acidic and 7 is neutral.") },
      { id: "e2", marks: 1, ask: T("(e)(ii) Ammonium sulfate được làm bằng cách cho dung dịch ammonia phản ứng với sulfuric acid. Chọn từ trong hộp (ammonium sulfate, hydrogen, sulfuric, water): «Trong phản ứng, phần hydrogen (ion H⁺) của acid kết hợp với phần hydroxide (ion OH⁻) của kiềm tạo thành …»",
          "(e)(ii) Ammonium sulfate is made by reacting ammonia solution with sulfuric acid. Use a word from the box (ammonium sulfate, hydrogen, sulfuric, water): 'During the reaction the hydrogen ions (H⁺) from the acid react with the hydroxide ions (OH⁻) from the alkali to make …'"),
        fields: [mc("", ["ammonium sulfate", "hydrogen", "sulfuric", "water"], 3)],
        think: [T("Ghép H với OH thì được công thức gì? Đó là chất quen thuộc nào?", "Put H together with OH: what formula do you get? Which everyday substance is that?"),
          T("Acid + kiềm luôn cho muối và một chất nữa (Mở rộng 8.2).", "Acid + alkali always gives a salt and one more substance (Going further 8.2).")],
        links: [X(8, "8.2"), L(8, "8.2", 4)],
        answer: A("Water (nước, H₂O).", "Water (H₂O).",
          "Mở rộng 8.2: acid và kiềm phản ứng luôn tạo ra muối và nước. H từ acid ghép với OH từ kiềm thành H₂O — nước; phần còn lại tạo muối ammonium sulfate.",
          "Going further 8.2: an acid reacting with an alkali always makes a salt and water. H from the acid joins OH from the alkali to make H₂O — water; the rest forms the salt ammonium sulfate.") }
    ] }
  ] });
})();
