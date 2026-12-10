// 🧠 Concept map — Unit 8 Changes to materials (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 8, full: true,
  // Only pure class activities (group work, sharing, self-assessment, research) or questions with no new fact
  skip: [
    "8.1:2.2", "8.1:6.3", "8.1:7.3", "8.1:11.3", "8.1:11.4",
    "8.2:0.2", "8.2:5.3", "8.2:6.4", "8.2:8.3", "8.2:9.3", "8.2:10.2", "8.2:11.3",
    "8.3:2", "8.3:6", "8.3:8.1", "8.3:8.2",
    "8.4:4.3", "8.4:5.2"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    rp: { fig: "8.1:3", steps: [2, 3, 3, 2, null, null, null] },
    burn: { fig: "8.1:6", steps: [null, null, 2, 3] },
    collect: { fig: "8.1:10" },
    bur: { fig: "8.2:3", steps: [0, 0, 2, 4, 3] },
    salt: { fig: "8.2:4", steps: [1] },
    rainbow: { fig: "8.2:6", steps: [null, 0, 1, 2, 4, 3] },
    powder: { fig: "8.3:8", wide: true, steps: [0, 0, 0, 3] },
    mean: { fig: "8.3:9", wide: true, steps: [3, 4, 4, 5] },
    h2: { fig: "8.4:1" },
    co2: { fig: "8.4:4", steps: [4, 3] },
    o2: { fig: "8.4:5", steps: [3, 1] },
    ppt: { fig: "8.4:10", steps: [2, 3] }
  },
  root: { vi: "Biến đổi chất", en: "Changes to materials", icon: "⚗️",
    note: { vi: "Chất có thể biến đổi vật lí, hoặc phản ứng hoá học tạo ra chất mới.", en: "Materials can change physically, or react to make new substances." },
    n: [
    // ───────────── 8.1 Simple chemical reactions ─────────────
    { id: "rx", vi: "Phản ứng hoá học đơn giản", en: "Simple chemical reactions", icon: "💥", sec: "8.1",
      note: { vi: "Khi chất mới được tạo thành là đã xảy ra **phản ứng hoá học (chemical reaction)**.", en: "When a new substance is made, a **chemical reaction** has happened." }, n: [
      { vi: "Tính chất của chất", en: "Properties of a substance", icon: "📋", lead: { en: "depend on", vi: "dựa trên" },
        note: { vi: "Mỗi chất có tính chất vật lí và tính chất hoá học.", en: "Every substance has physical properties and chemical properties." }, n: [
        { id: "phys", vi: "Tính chất vật lí", en: "Physical properties", icon: "📏", src: "8.1:0", lead: { en: "include", vi: "gồm" },
          note: { vi: "**Tính chất vật lí (physical properties)**: màu, thể, nhiệt độ sôi và nóng chảy, nặng hay nhẹ.",
                  en: "**Physical properties**: colour, state, boiling and melting points, heavy or light." }, n: [
          { vi: "Sắt: rắn, xám, nặng", en: "Iron: grey, heavy solid", icon: "🔩", src: "8.1:0.0", lead: { en: "for iron are", vi: "của sắt là" },
            note: { vi: "Sắt là chất rắn màu xám, nặng, nóng chảy ở 1538 °C.", en: "Iron is a grey, heavy solid that melts at 1538 °C." } },
          { vi: "Acid HCl: lỏng, không màu", en: "HCl acid: colourless liquid", icon: "🧴", src: "8.1:0.1", lead: { en: "for HCl is", vi: "của HCl là" },
            note: { vi: "Một tính chất vật lí của hydrochloric acid: là chất lỏng không màu.", en: "One physical property of hydrochloric acid: it is a colourless liquid." } }
        ] },
        { id: "chem", vi: "Tính chất hoá học", en: "Chemical properties", icon: "🧪", src: ["8.1:1", "8.1:1.0"], lead: { en: "+", vi: "+" },
          note: { vi: "**Tính chất hoá học (chemical properties)**: acid hay kiềm, **phản ứng (reacts)** thế nào với nước, acid, kim loại, và dễ hay khó.",
                  en: "**Chemical properties**: acid or alkali, how it **reacts** with water, acids or metals, and how easily." }, n: [
          { vi: "Sắt + lưu huỳnh, oxygen", en: "Iron + sulfur or oxygen", icon: "🔩", src: ["8.1:1.1", "8.1:1.2"], lead: { en: "for iron are", vi: "của sắt là" },
            note: { vi: "Đun nóng, sắt **kết hợp (combines)** với lưu huỳnh → iron sulfide. Sắt + oxygen → iron oxide, tức gỉ sắt (rust).",
                    en: "When heated, iron **combines** with sulfur → iron sulfide. Iron + oxygen → iron oxide, which is rust." } },
          { vi: "Acid HCl: pH 2", en: "HCl acid: pH 2", icon: "🔴", src: "8.1:1.3", lead: { en: "for HCl is", vi: "của HCl là" },
            note: { vi: "Một tính chất hoá học của hydrochloric acid: có pH bằng 2.", en: "One chemical property of hydrochloric acid: its pH is 2." } }
        ] }
      ] },
      { id: "physch", vi: "Biến đổi vật lí", en: "Physical change", icon: "🧊", src: "8.1:2", lead: { en: "≠", vi: "≠" },
        note: { vi: "Biến đổi vật lí không tạo ra chất mới; **biến đổi hoá học (chemical change)** thì tạo ra chất mới.",
                en: "A physical change makes no new substance; a **chemical change** does." }, n: [
        { vi: "Nước đông đặc: vẫn là nước", en: "Water freezing: still water", icon: "💧", src: "8.1:2.0", lead: { en: "happens when", vi: "xảy ra khi" },
          note: { vi: "Nước lỏng đông đặc chỉ đổi thể; sau đó vẫn là nước.", en: "Liquid water freezing only changes state; afterwards it is still water." } }
      ] },
      { id: "rp", vi: "Tạo thành chất mới", en: "New substances formed", icon: "✨", src: "8.1:3", lead: { en: "=", vi: "=" },
        note: { vi: "**Chất phản ứng (reactants)** biến thành **sản phẩm (products)**: đó là **phản ứng hoá học (chemical reaction)**.",
                en: "**Reactants** turn into **products**: that is a **chemical reaction**." }, n: [
        { vi: "Nguyên tử liên kết", en: "Atoms joining and bonding", icon: "🔗", src: "8.1:3.0", lead: { en: "happen as", vi: "xảy ra khi" },
          note: { vi: "Trong sắt + lưu huỳnh → iron sulfide, nguyên tử sắt kết hợp và liên kết với nguyên tử lưu huỳnh.",
                  en: "In iron + sulfur → iron sulfide, iron atoms combine and bond with sulfur atoms." } },
        { vi: "Chất phản ứng", en: "Reactants", icon: "🧱", src: "8.1:3.1", lead: { en: "start from", vi: "bắt đầu từ" },
          note: { vi: "**Chất phản ứng (reactants)**: các chất phản ứng với nhau – ở đây là sắt và lưu huỳnh.", en: "**Reactants**: the substances that react together – here iron and sulfur." } },
        { vi: "Sản phẩm", en: "Products", icon: "🎁", src: "8.1:3.2", lead: { en: "end as", vi: "kết thúc là" },
          note: { vi: "**Sản phẩm (products)**: các chất mới tạo ra; phản ứng này chỉ có một sản phẩm là iron sulfide.", en: "**Products**: the new substances made; this reaction has only one product, iron sulfide." } },
        { id: "fes", vi: "Hợp chất iron sulfide", en: "The compound iron sulfide", icon: "🟡", src: "8.1:2.1", lead: { en: "include", vi: "gồm" },
          note: { vi: "Đun nóng sắt với lưu huỳnh tạo ra một chất mới – **hợp chất (compound)** iron sulfide.", en: "Heating iron with sulfur makes a new substance – the **compound** iron sulfide." } },
        { vi: "Tách một chất ra", en: "Splitting one substance", icon: "✂️", src: ["8.1:4", "8.1:4.0"], lead: { en: "can come from", vi: "có thể do" },
          note: { vi: "Có phản ứng tách một chất thành chất mới: nước → oxygen + hydrogen.", en: "Some reactions split a substance into new ones: water → oxygen + hydrogen." } },
        { vi: "Trong cây và cơ thể em", en: "In plants and your body", icon: "🌳", src: ["8.1:4.1", "8.1:4.2"], lead: { en: "form everywhere", vi: "có ở khắp nơi" },
          note: { vi: "Phản ứng xảy ra khi cây lớn lên và phân huỷ, và trong cơ thể em, ví dụ khi tiêu hoá thức ăn.",
                  en: "Reactions happen when plants grow and decay, and in your body, for example when you digest food." } },
        { vi: "Tính chất khác hẳn", en: "Very different properties", icon: "🔀", src: "8.1:7", lead: { en: "have", vi: "có" },
          note: { vi: "Sản phẩm có tính chất khác hẳn các chất phản ứng: magnesium + oxygen → magnesium oxide.",
                  en: "Products have very different properties from the reactants: magnesium + oxygen → magnesium oxide." }, n: [
          { vi: "Magnesium: rắn, sáng bóng", en: "Magnesium: shiny solid", icon: "🪙", src: "8.1:7.0", lead: { en: "unlike", vi: "khác với" },
            note: { vi: "Magnesium: nguyên tố, rắn, mềm, sáng bóng, dễ dát mỏng, dẫn điện, nóng chảy 651 °C.", en: "Magnesium: an element, solid, soft, shiny, malleable, conducts electricity, melts at 651 °C." } },
          { vi: "Oxygen: khí không màu", en: "Oxygen: colourless gas", icon: "💨", src: "8.1:7.1", lead: { en: "and unlike", vi: "và khác với" },
            note: { vi: "Oxygen: nguyên tố, khí, không màu, không mùi, không dẫn điện, nóng chảy −214 °C.", en: "Oxygen: an element, gas, colourless, no smell, does not conduct, melts at −214 °C." } },
          { id: "mgoprop", vi: "Magnesium oxide: bột trắng", en: "Magnesium oxide: white powder", icon: "⚪", src: "8.1:7.2", lead: { en: "belong to", vi: "thuộc về" },
            note: { vi: "Magnesium oxide: hợp chất, rắn, màu trắng, dạng bột, không dẫn điện, nóng chảy 2800 °C.", en: "Magnesium oxide: a compound, solid, white, powdery, does not conduct, melts at 2800 °C." } }
        ] }
      ] },
      { id: "burn", vi: "Sự cháy", en: "Burning", icon: "🔥", src: "8.1:5", lead: { en: "include", vi: "gồm" },
        note: { vi: "**Sự cháy (burning)** là phản ứng hoá học: chất cháy phản ứng với oxygen trong không khí.", en: "**Burning** is a chemical reaction: the burning substance reacts with oxygen in the air." }, n: [
        { vi: "Tro chứa oxide", en: "Ash containing oxides", icon: "🪨", src: "8.1:5.0", lead: { en: "can leave", vi: "có thể để lại" },
          note: { vi: "Đôi khi cháy xong còn lại tro; tro chứa các chất mới là các oxide.", en: "Sometimes ash is left after burning; it contains new substances, oxides." } },
        { id: "cdo", vi: "Khí carbon dioxide", en: "Carbon dioxide gas", icon: "☁️", src: "8.1:5.1", lead: { en: "turns carbon to", vi: "đổi carbon thành" },
          note: { vi: "Than củi là carbon; carbon cháy kết hợp với oxygen trong không khí tạo khí carbon dioxide.", en: "Charcoal is carbon; burning carbon combines with oxygen in the air to make carbon dioxide gas." } },
        { id: "mgo", vi: "Bột magnesium oxide", en: "Magnesium oxide powder", icon: "⚪", src: ["8.1:5.2", "8.1:5.3"], lead: { en: "turns Mg into", vi: "biến Mg thành" },
          note: { vi: "Magnesium + oxygen → magnesium oxide (bột trắng). Cháy tạo magnesium oxide là một tính chất hoá học của magnesium.",
                  en: "Magnesium + oxygen → magnesium oxide (a white powder). Burning to make it is a chemical property of magnesium." } },
        { id: "mgburn", vi: "Đốt dải magnesium", en: "Burning magnesium ribbon", icon: "🎇", src: "8.1:6", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Thí nghiệm: đốt dải magnesium tạo ra một sản phẩm mới, magnesium oxide.", en: "Experiment: burning magnesium ribbon makes a new product, magnesium oxide." }, n: [
          { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "8.1:6.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "Kính bảo hộ, đèn Bunsen, tấm lót chịu nhiệt, kẹp (tongs), một mẩu dải magnesium.", en: "Eye protection, Bunsen burner, heatproof mat, tongs, a piece of magnesium ribbon." } },
          { vi: "Kính bảo hộ, không nhìn lửa", en: "Goggles, don't stare", icon: "🥽", src: "8.1:6.1", lead: { en: "is kept safe by", vi: "an toàn nhờ" },
            note: { vi: "Đeo kính bảo hộ; không nhìn thẳng vào magnesium đang cháy vì ánh sáng rất chói hại mắt.", en: "Wear eye protection; do not look straight at the burning magnesium – the bright light can hurt your eyes." } },
          { vi: "Cầm kẹp xa người", en: "Tongs at arm's length", icon: "🦾", src: "8.1:6.2", lead: { en: "is done with", vi: "làm với" },
            note: { vi: "Đèn trên tấm lót; kẹp magnesium, cầm kẹp xa người, đưa vào lửa; bắt lửa thì lấy ra.", en: "Burner on the mat; hold the magnesium in tongs at arm's length in the flame; take it out once it catches fire." } },
          { vi: "Kim loại khác trong lửa", en: "Other metals in a flame", icon: "🔥", src: "8.1:6.4", lead: { en: "compares with", vi: "so sánh với" },
            note: { vi: "Không phải kim loại nào cũng như magnesium: thử hơ đồng, kẽm hoặc sắt trong lửa và ghi kết quả.", en: "Not all metals behave like magnesium: try copper, zinc or iron in the flame and record the results." } }
        ] }
      ] },
      { id: "metals", vi: "Kim loại + nước hoặc acid", en: "Metals + water or acid", icon: "🧫", src: "8.1:11", lead: { en: "are tested with", vi: "được thử với" },
        note: { vi: "Thí nghiệm: cho kim loại phản ứng với nước và với acid để tìm hiểu tính chất hoá học của chúng.", en: "Investigation: react metals with water and with acid to find out their chemical properties." }, n: [
        { id: "kwater", vi: "Potassium trong nước", en: "Potassium in water", icon: "💦", src: "8.1:8", lead: { en: "include", vi: "gồm" },
          note: { vi: "Có chất phản ứng rất mạnh với nước, có chất không phản ứng. Potassium phản ứng rất mạnh.", en: "Some substances react very strongly with water, some do not react. Potassium reacts very strongly." }, n: [
          { vi: "Mềm, cắt bằng dao", en: "Soft, cut with a knife", icon: "🔪", src: "8.1:8.0", lead: { en: "is", vi: "là" },
            note: { vi: "Potassium rất mềm, cắt được bằng dao – đó là tính chất vật lí.", en: "Potassium is very soft and can be cut with a knife – a physical property." } },
          { vi: "Ngâm trong dầu", en: "Kept under oil", icon: "🛢️", src: "8.1:8.1", lead: { en: "must be", vi: "phải được" },
            note: { vi: "Phản ứng mạnh đến mức phải ngâm trong dầu để không phản ứng với hơi nước trong không khí – tính chất hoá học.", en: "It reacts so strongly it is kept in oil, away from water vapour in the air – a chemical property." } },
          { vi: "Hydrogen bốc cháy", en: "Hydrogen that catches fire", icon: "🔥", src: "8.1:8.2", lead: { en: "gives off", vi: "giải phóng" },
            note: { vi: "Mẩu nhỏ thả vào chậu nước: hydrogen thoát ra, toả nhiều nhiệt đến mức khí bốc cháy.", en: "A tiny piece in a large bowl of water: hydrogen is given off, so hot that the gas catches fire." } },
          { vi: "Chỉ giáo viên làm", en: "Teacher demo only", icon: "🛡️", src: "8.1:8.3", lead: { en: "is shown as", vi: "chỉ làm như" },
            note: { vi: "Học sinh không tự làm; giáo viên làm mẫu phải đeo kính bảo hộ, có tấm chắn trước chậu.", en: "Students must not do it; a teacher demo needs eye protection and a safety screen in front of the bowl." } }
        ] },
        { id: "acidmetal", vi: "Magnesium trong acid", en: "Magnesium in acid", icon: "🫧", src: ["8.1:9", "8.1:9.0"], lead: { en: "fizz as in", vi: "sủi bọt như" },
          note: { vi: "Bỏ magnesium vào hydrochloric acid: có bọt khí – magnesium đã phản ứng tạo chất mới.", en: "Put magnesium in hydrochloric acid: bubbles – the magnesium has reacted to make new substances." }, n: [
          { vi: "Magnesium chloride + hydrogen", en: "Magnesium chloride + hydrogen", icon: "➡️", src: "8.1:9.1", lead: { en: "makes", vi: "tạo ra" },
            note: { vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen: một tính chất hoá học của magnesium.", en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen: a chemical property of magnesium." } },
          { vi: "Có khí, chưa biết khí gì", en: "A gas, but not which", icon: "❓", src: "8.1:9.2", lead: { en: "shows bubbles of", vi: "có bọt của" },
            note: { vi: "Bọt khí cho biết có chất khí tạo ra, nhưng không cho biết đó là khí gì.", en: "Bubbles tell you a gas is made, but not which gas it is." } }
        ] },
        { id: "h2test", vi: "Thử khí hydrogen", en: "Hydrogen test", icon: "🎈", src: "8.1:10", lead: { en: "check gas with", vi: "thử khí bằng" },
          note: { vi: "Que đóm đang cháy: hydrogen cháy với tiếng nổ «pốp» nhỏ.", en: "A lighted splint: hydrogen burns with a small 'pop'." }, n: [
          { vi: "Que đóm cháy ở miệng ống", en: "Lit splint at the mouth", icon: "🕯️", src: "8.1:10.0", lead: { en: "uses", vi: "dùng" },
            note: { vi: "Châm que đóm (splint) rồi đưa vào miệng ống nghiệm.", en: "Light a splint and hold it at the mouth of the test tube." } },
          { vi: "Bịt ống đến phút cuối", en: "Thumb on until the end", icon: "👍", src: "8.1:10.1", lead: { en: "needs", vi: "cần" },
            note: { vi: "Bịt ngón tay ở miệng ống đến phút cuối: hydrogen nhẹ hơn không khí nên sẽ bay mất.", en: "Keep a thumb over the tube until the last moment: hydrogen is lighter than air and escapes." } },
          { vi: "Hydrogen + oxygen → nước", en: "Hydrogen + oxygen → water", icon: "💥", src: "8.1:10.2", lead: { en: "pops as", vi: "nổ «pốp» khi" },
            note: { vi: "Tiếng «pốp» là lúc hydrogen phản ứng với oxygen trong không khí tạo thành nước.", en: "The 'pop' is hydrogen reacting with oxygen in the air to make water." } },
          { id: "collect", vi: "Thu khí qua nước", en: "Collecting gas over water", icon: "🧪", src: "8.1:10.3", lead: { en: "gets more by", vi: "thu thêm bằng" },
            note: { vi: "Acid qua phễu thistle vào bình nón chứa kim loại; khí theo ống dẫn sang ống đong úp ngược trong chậu nước.", en: "Acid goes through a thistle funnel onto the metal in a flask; gas runs along a tube into an upside-down cylinder in water." } }
        ] },
        { vi: "Dụng cụ và an toàn", en: "Equipment and safety", icon: "🧰", src: "8.1:11.0", lead: { en: "need", vi: "cần" },
          note: { vi: "Kính bảo hộ, ống nghiệm, giá, nước, hydrochloric acid, mẩu magnesium, sắt, đồng, kẽm. Chú ý nhãn cảnh báo.", en: "Eye protection, test tubes, rack, water, hydrochloric acid, small pieces of magnesium, iron, copper, zinc. Read hazard labels." } },
        { vi: "Phần 1: với nước", en: "Part 1: with water", icon: "1️⃣", src: "8.1:11.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Mỗi kim loại một ống; thêm nước đến nửa ống; ghi quan sát vào bảng.", en: "One metal per tube; add water to half full; record what you see in a table." } },
        { vi: "Phần 2: với acid", en: "Part 2: with acid", icon: "2️⃣", src: "8.1:11.2", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Mỗi kim loại một ống; thêm hydrochloric acid đến nửa ống; có bọt thì thử hydrogen; ghi vào bảng.", en: "One metal per tube; add hydrochloric acid to half full; if it bubbles, test for hydrogen; record it." } }
      ] }
    ] },

    // ───────────── 8.2 Neutralisation ─────────────
    { id: "neutb", vi: "Phản ứng trung hoà", en: "Neutralisation", icon: "⚖️", sec: "8.2", src: "8.2:0",
      note: { vi: "Acid và kiềm triệt tiêu nhau tạo dung dịch trung tính: **phản ứng trung hoà (neutralisation)**.", en: "Acids and alkalis cancel each other out, making a neutral solution: **neutralisation**." }, n: [
      { id: "neutral", vi: "Dung dịch trung tính, pH 7", en: "A neutral solution, pH 7", icon: "🟢", src: "8.2:0.1", lead: { en: "gives", vi: "cho ra" },
        note: { vi: "Tính trung tính (neutrality) cũng là một tính chất hoá học của chất.", en: "Being neutral (neutrality) is also a chemical property of a substance." } },
      { id: "bur", vi: "Buret", en: "Burette", icon: "💧", src: "8.2:2", lead: { en: "is done with", vi: "làm bằng" },
        note: { vi: "Dùng **buret (burette)** để trung hoà kiềm thật chính xác.", en: "Use a **burette** to neutralise an alkali exactly." }, n: [
        { vi: "Ống dài có vạch và khoá", en: "Long scaled tube with tap", icon: "📏", src: "8.2:2.0", lead: { en: "is a", vi: "là một" },
          note: { vi: "Ống dài có vạch chia: 0 cm³ ở trên, 50 cm³ ở dưới; có khoá ở đầu dưới.", en: "A long tube with a scale: 0 cm³ at the top, 50 cm³ at the bottom; a tap at the lower end." } },
        { vi: "Kiềm + chỉ thị trong bình nón", en: "Alkali + indicator in a flask", icon: "⚗️", src: "8.2:2.1", lead: { en: "drips into", vi: "nhỏ vào" },
          note: { vi: "Nhỏ chất chỉ thị vạn năng vào kiềm trong bình nón (conical flask) dưới buret.", en: "Universal indicator is added to the alkali in a conical flask under the burette." } },
        { vi: "Từ từ, lắc sau mỗi lần", en: "Slowly, swirling each time", icon: "🌀", src: "8.2:2.2", lead: { en: "adds acid", vi: "thêm acid" },
          note: { vi: "Thêm acid từ từ và lắc bình sau mỗi lần thêm.", en: "Acid is added slowly, and the flask is swirled after each addition." } },
        { id: "just", vi: "Lượng acid vừa đủ", en: "Just enough acid", icon: "🎯", src: "8.2:1", lead: { en: "measures", vi: "đong" },
          note: { vi: "Lượng acid phải vừa đủ: quá nhiều thì có tính acid, quá ít thì vẫn có tính kiềm.", en: "The amount of acid must be just right: too much makes it acidic, too little leaves it alkaline." }, n: [
          { vi: "Quá nhiều: hoá acid", en: "Too much: liquid turns acidic", icon: "⬆️", src: "8.2:1.0", lead: { en: "is not", vi: "không phải" },
            note: { vi: "Thêm quá nhiều acid vào kiềm → chất lỏng có tính acid.", en: "Too much acid added to an alkali → an acidic liquid." } },
          { vi: "Quá ít: vẫn là kiềm", en: "Too little: still alkaline", icon: "⬇️", src: "8.2:1.1", lead: { en: "nor", vi: "cũng không" },
            note: { vi: "Thêm quá ít acid → chất lỏng vẫn có tính kiềm.", en: "Too little acid → the liquid is still alkaline." } },
          { vi: "Vài giọt một lần", en: "A few drops at a time", icon: "💧", src: "8.2:1.2", lead: { en: "is found with", vi: "tìm được nhờ" },
            note: { vi: "Thêm acid thật chậm, vài giọt một lần, sẽ dễ biết lúc dung dịch vừa trung tính.", en: "Adding acid very slowly, a few drops at a time, makes it easy to tell exactly when it is neutral." } }
        ] },
        { id: "ph", vi: "pH giảm 13 → 7 → 6", en: "pH falling 13 → 7 → 6", icon: "📉", src: "8.2:3", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Khi thêm acid từ buret, pH trong bình giảm dần từ khoảng 13 xuống 7 rồi khoảng 6.", en: "As acid is added from the burette, the pH in the flask falls from about 13 to 7, then about 6." }, n: [
          { vi: "pH 13: kiềm mạnh", en: "pH 13: strongly alkaline", icon: "🟣", src: "8.2:3.0", lead: { en: "→ at 0 cm³", vi: "→ ở 0 cm³" },
            note: { vi: "Hình 1: chưa thêm acid, pH khoảng 13; thêm acid thì pH thấp dần.", en: "Picture 1: no acid added yet, pH about 13; adding acid lowers it." } },
          { vi: "pH 7: đã trung hoà", en: "pH 7: neutralised", icon: "🟢", src: "8.2:3.1", lead: { en: "→ at 25 cm³", vi: "→ ở 25 cm³" },
            note: { vi: "Hình 2: 25 cm³ acid, pH 7 – trung tính; acid đã phản ứng và **trung hoà (neutralised)** kiềm.", en: "Picture 2: 25 cm³ of acid, pH 7 – neutral; the acid has reacted with the alkali and **neutralised** it." } },
          { vi: "pH 6: acid yếu", en: "pH 6: weakly acidic", icon: "🟡", src: "8.2:3.2", lead: { en: "→ at 28 cm³", vi: "→ ở 28 cm³" },
            note: { vi: "Hình 3: thêm chút nữa (28 cm³), pH khoảng 6 – chất lỏng có tính acid yếu.", en: "Picture 3: a little more (28 cm³), pH about 6 – the liquid is weakly acidic." } }
        ] }
      ] },
      { id: "salt", vi: "Sodium chloride + nước", en: "Sodium chloride + water", icon: "🧂", src: ["8.2:4", "8.2:4.0", "8.2:4.2", "8.2:0.0"], lead: { en: "makes", vi: "tạo ra" },
        note: { vi: "Trung hoà là một biến đổi hoá học: có phản ứng và chất mới được tạo thành – sodium chloride và nước.", en: "Neutralisation is a chemical change: a reaction happens and new substances form – sodium chloride and water." }, n: [
        { vi: "Acid HCl + sodium hydroxide", en: "HCl acid + sodium hydroxide", icon: "🧪", src: "8.2:4.1", lead: { en: "comes from", vi: "sinh ra từ" },
          note: { vi: "Chất phản ứng: hydrochloric acid và sodium hydroxide (một kiềm).", en: "The reactants: hydrochloric acid and sodium hydroxide (an alkali)." } }
      ] },
      { id: "rainbow", vi: "Cầu vồng trung hoà", en: "Neutralisation rainbow", icon: "🌈", src: ["8.2:5", "8.2:6"], lead: { en: "is shown by", vi: "thấy qua" },
        note: { vi: "Sau vài ngày, ống nghiệm có các dải màu chất chỉ thị vạn năng: acid mạnh ở trên, kiềm mạnh ở dưới.", en: "After a few days the tube shows bands of universal indicator colour: strong acid at the top, strong alkali at the bottom." }, n: [
        { vi: "Dụng cụ, kính bảo hộ", en: "Equipment and goggles", icon: "🧰", src: "8.2:5.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Ống nghiệm, giá kẹp, tinh thể washing soda, nước, chất chỉ thị vạn năng, hydrochloric acid. Đeo kính bảo hộ.", en: "Test tube, clamp stand, washing soda crystal, water, universal indicator, hydrochloric acid. Wear eye protection." } },
        { vi: "Soda, nước, chất chỉ thị", en: "Soda, water, indicator", icon: "1️⃣", src: "8.2:5.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Kẹp ống vào giá; một tinh thể washing soda ở đáy; nước đến 2/3 ống; vài giọt chất chỉ thị.", en: "Clamp the tube; one washing soda crystal at the bottom; water to two-thirds full; a few drops of indicator." } },
        { vi: "Acid ở trên, để yên", en: "Acid on top, left alone", icon: "⏳", src: "8.2:5.2", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Cẩn thận rót ít acid lên trên, không lắc; để yên ống vài ngày.", en: "Carefully pour a little acid on top, do not shake; leave the tube for a few days." } },
        { vi: "Đỏ rồi vàng: acid", en: "Red, then yellow: acid", icon: "🔴", src: "8.2:6.0", lead: { en: "→ at the top", vi: "→ trên cùng" },
          note: { vi: "Trên cùng đỏ – acid mạnh. Acid đi xuống, hoà với nhiều nước hơn nên vàng – acid yếu hơn.", en: "Red at the top – strongly acidic. The acid moves down into more water, so yellow – less acidic." } },
        { vi: "Ở giữa: trung hoà", en: "Middle: neutralised", icon: "🟢", src: "8.2:6.1", lead: { en: "→ in the middle", vi: "→ ở giữa" },
          note: { vi: "Ở giữa, acid và dung dịch washing soda gặp nhau, phản ứng và trung hoà lẫn nhau.", en: "In the middle the acid and washing soda solution mix, react and neutralise each other." } },
        { vi: "Tím rồi xanh: kiềm", en: "Purple, then blue: alkali", icon: "🟣", src: ["8.2:6.2", "8.2:6.3"], lead: { en: "→ at the bottom", vi: "→ dưới đáy" },
          note: { vi: "Đáy tím/xanh đậm – washing soda là kiềm mạnh. Lên cao, hoà nhiều nước hơn nên xanh nhạt – kiềm yếu hơn.", en: "Purple or dark blue at the bottom – washing soda is a strong alkali. Higher up it mixes with more water: paler blue, weaker." } }
      ] },
      { id: "stom", vi: "Dạ dày", en: "Stomach", icon: "🍽️", src: "8.2:7", lead: { en: "soothes the", vi: "làm dịu" },
        note: { vi: "Dạ dày tiết acid để **tiêu hoá (digest)** thức ăn; quá nhiều acid gây **chứng khó tiêu (indigestion)**.", en: "The stomach makes acid to **digest** food; too much acid causes **indigestion**." }, n: [
        { vi: "Acid HCl để tiêu hoá", en: "HCl acid to digest food", icon: "🧪", src: "8.2:7.0", lead: { en: "makes", vi: "tiết ra" },
          note: { vi: "Dạ dày tiết hydrochloric acid, tạo điều kiện thích hợp để tiêu hoá thức ăn.", en: "The stomach makes hydrochloric acid, giving the right conditions to digest food." } },
        { vi: "Khó tiêu: thừa acid", en: "Indigestion: too much acid", icon: "😣", src: "8.2:7.1", lead: { en: "can suffer", vi: "có thể bị" },
          note: { vi: "Dạ dày tiết quá nhiều acid thì bị khó tiêu, có thể rất khó chịu.", en: "Too much stomach acid gives indigestion, which can be very uncomfortable." } },
        { vi: "Thuốc kháng acid là kiềm", en: "Antacids are alkalis", icon: "💊", src: "8.2:7.2", lead: { en: "is helped by", vi: "được chữa bằng" },
          note: { vi: "Mọi thuốc chữa khó tiêu đều là kiềm và trung hoà acid; gọi là thuốc kháng acid (antacids).", en: "All indigestion remedies are alkalis that neutralise acid; they are called antacids." } }
      ] },
      { id: "teeth", vi: "Răng", en: "Teeth", icon: "🦷", src: "8.2:8", lead: { en: "protects", vi: "bảo vệ" },
        note: { vi: "Kem đánh răng chứa kiềm, trung hoà acid do **vi khuẩn (bacteria)** trong miệng tạo ra.", en: "Toothpaste contains alkali that neutralises the acid made by **bacteria** in the mouth." }, n: [
        { vi: "Hàng triệu vi khuẩn", en: "Millions of bacteria", icon: "🦠", src: "8.2:8.0", lead: { en: "host", vi: "có" },
          note: { vi: "Miệng có hàng triệu vi khuẩn; chúng ăn mẩu thức ăn dính trên răng.", en: "Your mouth has millions of bacteria; they feed on bits of food left on your teeth." } },
        { vi: "Acid gây sâu răng", en: "Acid causing decay", icon: "🕳️", src: "8.2:8.1", lead: { en: "are harmed by", vi: "bị hại bởi" },
          note: { vi: "Khi ăn, vi khuẩn tạo acid làm hỏng răng, làm răng bị **sâu (decay)**.", en: "As they feed, bacteria make acid that damages teeth and causes **decay**." } },
        { vi: "Kem đánh răng có kiềm", en: "Alkaline toothpaste", icon: "🪥", src: "8.2:8.2", lead: { en: "are saved by", vi: "được cứu nhờ" },
          note: { vi: "Kem đánh răng chứa kiềm nên giúp trung hoà acid đó.", en: "Toothpaste contains alkali, so it helps neutralise that acid." } }
      ] },
      { id: "rain", vi: "Hồ bị mưa acid", en: "Lakes with acid rain", icon: "🌧️", src: "8.2:9", lead: { en: "rescues", vi: "cứu" },
        note: { vi: "Mưa acid làm đổi pH của hồ, sông, ao; một số nước thả kiềm xuống hồ để trung hoà.", en: "Acid rain changes the pH of lakes, rivers and ponds; some countries add alkali to lakes to neutralise it." }, n: [
        { vi: "Hoá chất độc trong không khí", en: "Harmful chemicals in air", icon: "🏭", src: "8.2:9.0", lead: { en: "get acid from", vi: "nhiễm acid từ" },
          note: { vi: "Ở một số nơi, không khí có hoá chất độc hại làm nước mưa có tính acid.", en: "In some places, harmful chemicals in the air make the rain acidic." } },
        { vi: "Cây bị hại, pH thay đổi", en: "Harmed plants, changed pH", icon: "🥀", src: "8.2:9.1", lead: { en: "suffer", vi: "chịu" },
          note: { vi: "Mưa acid làm hại cây cối và làm thay đổi pH của hồ, sông, ao.", en: "Acid rain harms plants and changes the pH of lakes, rivers and ponds." } },
        { vi: "Thả kiềm xuống hồ", en: "Alkali added to the lake", icon: "🐟", src: "8.2:9.2", lead: { en: "are fixed by", vi: "được cứu bằng" },
          note: { vi: "Sinh vật trong hồ không sống được trong môi trường acid, nên có nước thả kiềm để trung hoà.", en: "Lake plants and animals cannot live in acid, so some countries add alkali to neutralise it." } }
      ] },
      { id: "soil", vi: "Đất chua", en: "Acid soil", icon: "🌾", src: "8.2:10", lead: { en: "improves", vi: "cải tạo" },
        note: { vi: "Đất quá chua thì cây mọc kém; nông dân rải vôi (lime) để trung hoà acid.", en: "Very acidic soil grows poor crops; farmers spread lime to neutralise the acid." }, n: [
        { vi: "Cây mọc kém", en: "Plants growing poorly", icon: "🥀", src: "8.2:10.0", lead: { en: "leads to", vi: "dẫn tới" },
          note: { vi: "Ở một số vùng, đất có tính acid rất mạnh và cây không mọc tốt.", en: "In some areas the soil is very acidic and plants do not grow well." } },
        { vi: "Nông dân rải vôi", en: "Lime spread by farmers", icon: "🚜", src: "8.2:10.1", lead: { en: "is fixed with", vi: "được khử bằng" },
          note: { vi: "Rải vôi lên đất để trung hoà acid, nhờ đó cây mọc tốt hơn.", en: "Lime spread on the soil neutralises the acid, so plants grow better." } },
        { vi: "Thử pH của đất", en: "Testing soil pH", icon: "🌱", src: "8.2:11", lead: { en: "is checked by", vi: "được kiểm bằng" },
          note: { vi: "Thí nghiệm: lọc lấy **dịch lọc (filtrate)** rồi nhỏ chất chỉ thị vạn năng.", en: "Experiment: filter to get a **filtrate**, then add universal indicator." }, n: [
          { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "8.2:11.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "2 ống nghiệm, cốc nước, phễu lọc, giấy lọc, chất chỉ thị vạn năng, mẫu đất.", en: "2 test tubes, a beaker of water, filter funnel, filter paper, universal indicator, a soil sample." } },
          { vi: "Đất + nước, lắc, lọc", en: "Soil + water, shake, filter", icon: "🫗", src: "8.2:11.1", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Cho đất vào ống, thêm nước, lắc, rồi lọc hỗn hợp.", en: "Put the soil in a tube, add water, shake, then filter the mixture." } },
          { vi: "Chỉ thị vào dịch lọc", en: "Indicator in the filtrate", icon: "🎨", src: "8.2:11.2", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Nhỏ chất chỉ thị vào **dịch lọc (filtrate)** – chất lỏng chảy qua giấy lọc; ghi kết quả.", en: "Add indicator to the **filtrate** – the liquid that passes through the filter paper; record it." } }
        ] }
      ] }
    ] },

    // ───────────── 8.3 Investigating acids and alkalis ─────────────
    { id: "inv", vi: "Khảo sát acid và kiềm", en: "Investigating acids, alkalis", icon: "🔎", sec: "8.3",
      note: { vi: "Đặt câu hỏi kiểm chứng được, lập kế hoạch, rồi xem bằng chứng một cách có phê phán.", en: "Write a testable question, plan the investigation, then look at the evidence critically." }, n: [
      { id: "q", vi: "Câu hỏi khoa học", en: "Scientific questions", icon: "❓", src: "8.3:0", lead: { en: "start with", vi: "bắt đầu từ" },
        note: { vi: "Nhà khoa học hỏi về trung hoà, ví dụ: thuốc chữa khó tiêu nào là **thuốc chữa (remedy)** tốt nhất?", en: "Scientists ask about neutralisation, e.g. which indigestion **remedy** is best?" }, n: [
        { vi: "Thuốc chữa: cách chữa trị", en: "Remedy: a cure", icon: "💊", src: "8.3:0.0", lead: { en: "ask about a", vi: "hỏi về một" },
          note: { vi: "**Thuốc chữa (remedy)** là cách chữa trị một bệnh hay một vết thương.", en: "A **remedy** is a cure for an illness or injury." } },
        { vi: "Ba câu hỏi ví dụ", en: "Three example questions", icon: "📝", src: "8.3:0.1", lead: { en: "include", vi: "gồm" },
          note: { vi: "Cần bao nhiêu vôi cho hồ bị acid? Thuốc khó tiêu nào tốt nhất? Bao nhiêu kem đánh răng trung hoà acid trong miệng?",
                  en: "How much lime neutralises an acid lake? Which indigestion remedy is best? How much toothpaste neutralises acid in the mouth?" } }
      ] },
      { id: "testq", vi: "Câu hỏi kiểm chứng được", en: "Testable questions", icon: "✅", src: "8.3:1", lead: { en: "need", vi: "cần" },
        note: { vi: "Câu hỏi phải chính xác, viết sao cho có thể kiểm chứng (test) bằng thí nghiệm.", en: "A question must be precise, written so it can be tested by an experiment." }, n: [
        { vi: "«Thuốc nào tốt nhất?»", en: "'Which remedy is best?'", icon: "🤷", src: "8.3:1.0", lead: { en: "≠", vi: "≠" },
          note: { vi: "Chưa chính xác: «tốt nhất» là ngon nhất, rẻ nhất, hiệu quả nhất hay đáng tiền nhất?", en: "Not precise: does 'best' mean tastiest, cheapest, most effective or best value?" } },
        { vi: "«Dùng ít bột nhất»", en: "'Least powder to neutralise'", icon: "🥄", src: "8.3:1.1", lead: { en: "is like", vi: "giống như" },
          note: { vi: "Hỏi: «Bột chữa khó tiêu nào trung hoà được acid mà dùng ít bột nhất?»", en: "Ask: 'Which indigestion powder neutralises the acid using the least powder?'" } }
      ] },
      { id: "model", vi: "Dùng mô hình", en: "Using a model", icon: "🥤", src: "8.3:3", lead: { en: "may need", vi: "có thể cần" },
        note: { vi: "Lập kế hoạch là thiết kế thí nghiệm; đôi khi phải dùng mô hình (model) thay cho vật thật.", en: "Planning means designing an experiment; sometimes you must use a model instead of the real thing." }, n: [
        { vi: "Acid dạ dày của chính em", en: "Your own stomach acid", icon: "🚫", src: "8.3:3.0", lead: { en: "replaces", vi: "thay cho" },
          note: { vi: "Khảo sát bột chữa khó tiêu: không thể dùng acid trong dạ dày của chính em.", en: "Testing indigestion powders: you cannot use the acid in your own stomach." } },
        { vi: "Một cốc acid", en: "A beaker of acid", icon: "🥛", src: "8.3:3.1", lead: { en: "can be", vi: "có thể là" },
          note: { vi: "Dùng một mô hình thay thế, ví dụ một cốc acid.", en: "Use a model instead, such as a beaker of acid." } }
      ] },
      { id: "plan", vi: "Lập kế hoạch", en: "Planning the experiment", icon: "📝", src: ["8.3:4", "8.3:5"], lead: { en: "is set up by", vi: "được lập bằng" },
        note: { vi: "Có rất nhiều điều phải nghĩ tới: biến, an toàn, cách biết acid đã trung hoà, cách ghi kết quả.", en: "There is a lot to think about: variables, safety, how to tell the acid is neutralised, how to record results." }, n: [
        { id: "vars", vi: "Biến", en: "Variables", icon: "🎛️", lead: { en: "lists", vi: "liệt kê" },
          note: { vi: "**Biến (variables)**: những thứ có thể thay đổi trong khảo sát.", en: "**Variables**: the things that can change in an investigation." }, n: [
          { vi: "Đổi gì, giữ nguyên gì", en: "What to change or keep", icon: "🔒", src: "8.3:4.2", lead: { en: "split into", vi: "chia thành" },
            note: { vi: "Trong khảo sát mình sẽ thay đổi cái gì và giữ nguyên cái gì?", en: "What will you change in the investigation, and what will you keep the same?" } }
        ] },
        { vi: "Thí nghiệm công bằng", en: "A fair test", icon: "⚖️", src: "8.3:4.0", lead: { en: "aims at", vi: "hướng tới" },
          note: { vi: "Làm sao để thí nghiệm công bằng (fair test)?", en: "How will you make it a fair test?" } },
        { vi: "Đo gì, an toàn, dụng cụ", en: "Measuring, safety, kit", icon: "🧰", src: "8.3:4.1", lead: { en: "decides", vi: "quyết định" },
          note: { vi: "Mình sẽ đo gì? Làm gì để an toàn? Cần dụng cụ gì?", en: "What will you measure? What will you do to stay safe? What equipment do you need?" } },
        { vi: "Biết acid đã trung hoà", en: "Telling it is neutralised", icon: "🟢", src: ["8.3:5.0", "8.3:5.1"], lead: { en: "asks about", vi: "hỏi về" },
          note: { vi: "Làm sao biết bột đã trung hoà acid? Sẽ thấy điều gì xảy ra?", en: "How will you know the powder has neutralised the acid? What will you see happen?" } },
        { vi: "Cách làm và ghi kết quả", en: "Method and results record", icon: "📊", src: "8.3:5.2", lead: { en: "writes down", vi: "ghi ra" },
          note: { vi: "Sẽ tiến hành khảo sát thế nào, và ghi kết quả ra sao?", en: "How will you carry out the investigation, and how will you record the results?" } }
      ] },
      { id: "powder", vi: "Thử bột của Marcus, Arun", en: "Marcus and Arun's test", icon: "🥄", src: "8.3:7", lead: { en: "is shown in", vi: "thấy rõ ở" },
        note: { vi: "Marcus và Arun khảo sát xem bột chữa khó tiêu nào trung hoà acid tốt nhất.", en: "Marcus and Arun investigate which indigestion powder neutralises acid best." }, n: [
        { vi: "20 cm³ acid pH 1", en: "20 cm³ of pH 1 acid", icon: "🧪", src: "8.3:7.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "20 cm³ hydrochloric acid vào mỗi cốc trong ba cốc; pH 1, giống acid mạnh trong dạ dày.", en: "20 cm³ of hydrochloric acid in each of three beakers; pH 1, like the strong acid in the stomach." } },
        { vi: "Chất chỉ thị vạn năng", en: "Universal indicator", icon: "🎨", src: "8.3:7.1", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Nhỏ vài giọt chất chỉ thị vạn năng vào mỗi cốc.", en: "A few drops of universal indicator in each beaker." } },
        { vi: "Từng thìa đến khi xanh lá", en: "Spatulas until green", icon: "🟢", src: "8.3:7.2", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "Thêm bột từng thìa (spatula) cho đến khi acid trung hoà, chất chỉ thị chuyển xanh lá.", en: "Add powder one spatula at a time until the acid is neutralised and the indicator turns green." } },
        { vi: "Bột A, B, C: đếm số thìa", en: "Powders A, B, C counted", icon: "🔢", src: "8.3:7.3", lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Làm như vậy với từng bột A, B, C và ghi số thìa đã dùng.", en: "Do the same for each powder A, B and C and record the number of spatulas." } }
      ] },
      { id: "results", vi: "Kết quả và bằng chứng", en: "Results and evidence", icon: "📊", lead: { en: "gives", vi: "cho" },
        note: { vi: "Kết quả một lần có thể đánh lừa; làm lại và tính trung bình.", en: "One set of results can mislead; repeat and find the mean." }, n: [
        { vi: "Lần đầu: B có vẻ tốt nhất", en: "One try: B looks best", icon: "1️⃣", src: ["8.3:8", "8.3:8.0"], lead: { en: "→ first", vi: "→ lần đầu" },
          note: { vi: "Lần đầu: A cần 10 thìa, B cần 6 thìa, C cần 24 thìa.", en: "First results: A needed 10 spatulas, B 6 spatulas, C 24 spatulas." } },
        { id: "mean", vi: "Ba lần và trung bình", en: "Three tries and a mean", icon: "🔁", src: "8.3:9", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Làm lại thêm hai lần: ba kết quả mỗi bột và giá trị trung bình (mean). Giờ A là tốt nhất.", en: "Two more tries: three results per powder and a mean. Now A is the best." }, n: [
          { vi: "Bột A: trung bình 10", en: "Powder A: mean 10", icon: "🅰️", src: "8.3:9.0", lead: { en: "for A is", vi: "của A là" },
            note: { vi: "Bột A: 10, 9, 11 thìa – trung bình 10.", en: "Powder A: 10, 9, 11 spatulas – mean 10." } },
          { vi: "Bột B: trung bình 13", en: "Powder B: mean 13", icon: "🅱️", src: "8.3:9.1", lead: { en: "for B is", vi: "của B là" },
            note: { vi: "Bột B: 6, 17, 16 thìa – trung bình 13.", en: "Powder B: 6, 17, 16 spatulas – mean 13." } },
          { vi: "Bột C: trung bình 24", en: "Powder C: mean 24", icon: "©️", src: "8.3:9.2", lead: { en: "for C is", vi: "của C là" },
            note: { vi: "Bột C: 24, 23, 25 thìa – trung bình 24.", en: "Powder C: 24, 23, 25 spatulas – mean 24." } },
          { vi: "Số 6 của B trông «sai»", en: "B's 6 looks wrong", icon: "⚠️", src: "8.3:9.3", lead: { en: "has an odd one", vi: "có một số lạ" },
            note: { vi: "Sách hỏi: kết quả nào trông «sai» (6 thìa của B), vì sao có thể như vậy, nên làm gì, có tính vào trung bình không?",
                    en: "The book asks: which result looks wrong (B's 6), why it might happen, what to do, and should it count in the mean?" } }
        ] },
        { vi: "Xem bằng chứng có phê phán", en: "Judging evidence critically", icon: "🧐", src: ["8.3:10", "8.3:10.0", "8.3:10.1", "8.3:10.2"], lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Ba bộ kết quả cho thấy: phải đặt câu hỏi về bằng chứng, kể cả bằng chứng của người khác.", en: "The three sets of results show you must question evidence, including evidence from other people's investigations." } }
      ] }
    ] },

    // ───────────── 8.4 Detecting chemical reactions ─────────────
    { id: "det", vi: "Nhận biết phản ứng", en: "Detecting chemical reactions", icon: "🔍", sec: "8.4", src: ["8.4:0", "8.4:0.0"],
      note: { vi: "Sản phẩm mới được tạo từ chất phản ứng; một số dấu hiệu cho biết phản ứng có thể đã xảy ra.", en: "New products form from reactants; some clues show that a reaction might have taken place." }, n: [
      { id: "gas", vi: "Có khí thoát ra", en: "A gas given off", icon: "💨", src: "8.4:0.1", lead: { en: "are shown by", vi: "thấy qua" },
        note: { vi: "Một trong những dấu hiệu hữu ích nhất. Sách xét ba phản ứng sinh khí.", en: "One of the most useful clues. The book looks at three reactions that give off a gas." }, n: [
        { id: "h2", vi: "Hydrogen", en: "Hydrogen", icon: "🎈", src: ["8.4:1", "8.4:1.1"], lead: { en: "from Mg+acid is", vi: "từ Mg+acid là" },
          note: { vi: "Phản ứng 1: magnesium + hydrochloric acid → magnesium chloride + hydrogen.", en: "Reaction 1: magnesium + hydrochloric acid → magnesium chloride + hydrogen." }, n: [
          { vi: "Que đóm cháy: «pốp»", en: "Lit splint: 'pop'", icon: "🕯️", src: "8.4:1.0", lead: { en: "is tested by", vi: "được thử bằng" },
            note: { vi: "Em đã thấy phản ứng này và học cách thử hydrogen ở bài 8.1.", en: "You saw this reaction and learned the hydrogen test in topic 8.1." } }
        ] },
        { id: "co2", vi: "Carbon dioxide", en: "Carbon dioxide", icon: "🥛", src: ["8.4:2", "8.4:2.0"], lead: { en: "from vinegar is", vi: "từ giấm là" },
          note: { vi: "Phản ứng 2: bột nở (baking powder) + giấm (vinegar) sinh khí carbon dioxide.", en: "Reaction 2: baking powder + vinegar gives off carbon dioxide." }, n: [
          { id: "limecl", vi: "Nước vôi trong vẩn đục", en: "Limewater going cloudy", icon: "☁️", src: ["8.4:2.1", "8.4:2.2"], lead: { en: "is tested by", vi: "được thử bằng" },
            note: { vi: "Nước vôi trong (limewater) gặp carbon dioxide thì hoá **vẩn đục (cloudy)**.", en: "When limewater meets carbon dioxide it turns **cloudy**." } },
          { vi: "Calcium carbonate + acid", en: "Calcium carbonate + acid", icon: "🧪", src: ["8.4:4", "8.4:4.0", "8.4:4.1", "8.4:4.2"], lead: { en: "is made from", vi: "được tạo từ" },
            note: { vi: "Tự làm: nước vôi trong nửa ống; acid vào calcium carbonate; đậy nút có ống dẫn nhúng vào nước vôi. Đeo kính.",
                    en: "Do it: limewater half way up one tube; acid on calcium carbonate in another; bung with a delivery tube into the limewater. Goggles." } }
        ] },
        { id: "o2", vi: "Oxygen", en: "Oxygen", icon: "🍎", src: ["8.4:3", "8.4:3.0"], lead: { en: "from H₂O₂ is", vi: "từ H₂O₂ là" },
          note: { vi: "Phản ứng 3: miếng táo trong hydrogen peroxide sủi bọt; khí là oxygen.", en: "Reaction 3: apple in hydrogen peroxide fizzes; the gas is oxygen." }, n: [
          { id: "glow", vi: "Que đóm còn tàn đỏ", en: "A glowing splint", icon: "🕯️", src: ["8.4:3.1", "8.4:3.2"], lead: { en: "relights", vi: "làm bùng cháy" },
            note: { vi: "Đặt que đóm **còn tàn đỏ (glowing)** ở miệng ống; nếu là oxygen, que bùng cháy lại (relight).", en: "Put a **glowing** splint at the mouth of the tube; if the gas is oxygen, it relights." } },
          { vi: "H₂O₂ + manganese dioxide", en: "H₂O₂ + manganese dioxide", icon: "🧪", src: ["8.4:5", "8.4:5.0", "8.4:5.1"], lead: { en: "is made from", vi: "được tạo từ" },
            note: { vi: "Tự làm: hydrogen peroxide nửa ống, thêm một thìa manganese dioxide, đặt que đóm còn tàn đỏ ở cổ ống.", en: "Do it: hydrogen peroxide half way up a tube, a spatula of manganese dioxide, a glowing splint in the neck." } }
        ] }
      ] },
      { id: "gone", vi: "Chất phản ứng «biến mất»", en: "A reactant disappearing", icon: "🫥", src: "8.4:6", lead: { en: "spot", vi: "nhận ra" },
        note: { vi: "Chất phản ứng «biến mất» vì bị dùng hết trong phản ứng.", en: "A reactant 'disappears' because it is used up in the reaction." }, n: [
        { vi: "Dải magnesium trong acid", en: "Magnesium ribbon in acid", icon: "🎗️", src: "8.4:6.0", lead: { en: "happens to", vi: "xảy ra với" },
          note: { vi: "Magnesium phản ứng với acid: hydrogen tạo ra và dải magnesium «biến mất».", en: "Magnesium reacting with acid: hydrogen forms and the ribbon 'disappears'." } },
        { vi: "Mg kết hợp với chlorine", en: "Mg joining with chlorine", icon: "🔗", src: "8.4:6.1", lead: { en: "is due to", vi: "là do" },
          note: { vi: "Magnesium bị dùng hết: kết hợp với chlorine của hydrochloric acid tạo magnesium chloride.", en: "The magnesium is used up: it combines with chlorine from the acid to make magnesium chloride." } }
      ] },
      { id: "colour", vi: "Đổi màu", en: "A colour change", icon: "🎨", src: ["8.4:7", "8.4:7.0"], lead: { en: "notice", vi: "để ý" },
        note: { vi: "Đun nhẹ copper oxide màu đen với sulfuric acid tạo dung dịch copper sulfate màu xanh lam.", en: "Warming black copper oxide with sulfuric acid makes a blue solution of copper sulfate." }, n: [
        { vi: "Copper oxide đen", en: "Black copper oxide", icon: "⚫", src: "8.4:7.1", lead: { en: "starts as", vi: "bắt đầu là" },
          note: { vi: "copper oxide (đen) + sulfuric acid → …", en: "copper oxide (black) + sulfuric acid → …" } },
        { vi: "Copper sulfate xanh + nước", en: "Blue copper sulfate + water", icon: "🔵", src: "8.4:7.1", lead: { en: "→", vi: "→" },
          note: { vi: "… → copper sulfate (xanh lam) + nước.", en: "… → copper sulfate (blue) + water." } },
        { vi: "Không đun sôi: khói độc", en: "No boiling: harmful fumes", icon: "☠️", src: "8.4:7.2", lead: { en: "is safe with", vi: "an toàn khi" },
          note: { vi: "Làm trong phòng thí nghiệm: không đun sôi dung dịch xanh lam vì sinh khói độc hại.", en: "In the lab: do not boil the blue solution – it gives off harmful fumes." } }
      ] },
      { id: "heat", vi: "Toả nhiệt", en: "Heat given out", icon: "🌡️", src: "8.4:8", lead: { en: "feel", vi: "cảm nhận" },
        note: { vi: "Phản ứng toả nhiệt cũng là một dấu hiệu.", en: "A reaction producing heat is another clue." }, n: [
        { vi: "Potassium + nước", en: "Potassium + water", icon: "🔥", src: ["8.4:8.0", "8.4:8.1"], lead: { en: "is huge in", vi: "rất lớn ở" },
          note: { vi: "Hydrogen thoát ra, toả nhiệt đến mức khí bốc cháy. Chỉ giáo viên được làm.", en: "Hydrogen is given off, so hot it catches fire. Only a teacher may do this." } },
        { vi: "Kẽm + acid HCl", en: "Zinc + hydrochloric acid", icon: "♨️", src: "8.4:8.2", lead: { en: "warms tube in", vi: "làm ấm ống ở" },
          note: { vi: "Kẽm trong hydrochloric acid: hydrogen thoát ra và ống nghiệm nóng lên khi cầm.", en: "Zinc in hydrochloric acid: hydrogen is given off and the tube feels warm." } }
      ] },
      { id: "phc", vi: "pH thay đổi", en: "A change in pH", icon: "📊", src: ["8.4:9", "8.4:9.0"], lead: { en: "measure", vi: "đo" },
        note: { vi: "Trung hoà một kiềm thì pH thay đổi; phản ứng này là phản ứng trung hoà.", en: "When you neutralise an alkali the pH changes; this reaction is neutralisation." }, n: [
        { vi: "NaOH + acid HCl", en: "Sodium hydroxide + HCl", icon: "🧂", src: ["8.4:9.1", "8.4:9.2"], lead: { en: "happens in", vi: "xảy ra trong" },
          note: { vi: "sodium hydroxide + hydrochloric acid → sodium chloride + nước (acid từ buret vào bình).", en: "sodium hydroxide + hydrochloric acid → sodium chloride + water (acid from a burette into the flask)." } }
      ] },
      { id: "ppt", vi: "Tạo kết tủa", en: "A precipitate forming", icon: "🌫️", src: ["8.4:10", "8.4:10.0"], lead: { en: "see", vi: "thấy" },
        note: { vi: "**Kết tủa (precipitate)**: chất rắn sinh ra khi trộn hai dung dịch.", en: "**Precipitate**: a solid made when two solutions are mixed." }, n: [
        { vi: "Silver chloride", en: "Silver chloride", icon: "⚪", src: "8.4:10.1", lead: { en: "can be", vi: "có thể là" },
          note: { vi: "silver nitrate + calcium chloride → silver chloride (kết tủa) + calcium nitrate.", en: "silver nitrate + calcium chloride → silver chloride (the precipitate) + calcium nitrate." } },
        { id: "limew", vi: "Calcium carbonate", en: "Calcium carbonate", icon: "☁️", src: ["8.4:10.2", "8.4:10.3"], lead: { en: "in limewater is", vi: "ở nước vôi là" },
          note: { vi: "Nước vôi trong là calcium hydroxide: + carbon dioxide → kết tủa calcium carbonate + nước. Khí vào lỏng tạo chất rắn.",
                  en: "Limewater is calcium hydroxide: + carbon dioxide → a calcium carbonate precipitate + water. A gas into a liquid makes a solid." } }
      ] },
      { id: "expts", vi: "Thí nghiệm A–H", en: "Experiments A–H", icon: "🧾", src: "8.4:11", lead: { en: "are practised in", vi: "luyện qua" },
        note: { vi: "Làm một loạt thí nghiệm; dựa vào dấu hiệu để quyết định có phản ứng hoá học không, bằng chứng là gì.", en: "Do a series of experiments; use the clues to decide if a chemical reaction happened, and give the evidence." }, n: [
        { vi: "Đánh giá rủi ro, kính", en: "Risk assessment, goggles", icon: "🥽", src: "8.4:11.0", lead: { en: "start with", vi: "bắt đầu bằng" },
          note: { vi: "Trước mỗi phản ứng phải đánh giá rủi ro (risk assessment); thí nghiệm nào cũng đeo kính bảo hộ.", en: "Before any reaction do a risk assessment; wear eye protection for every experiment." } },
        { vi: "A: copper oxide; B: kẽm", en: "A: copper oxide; B: zinc", icon: "🅰️", src: "8.4:11.1", lead: { en: "→ A and B", vi: "→ A và B" },
          note: { vi: "A: copper oxide đen vào 150 cm³ sulfuric acid loãng, khuấy. B: mẩu kẽm vào acid HCl loãng; cầm ống xem.", en: "A: black copper oxide into 150 cm³ dilute sulfuric acid, stir. B: zinc in dilute HCl; hold the tube and notice." } },
        { vi: "C: thổi vào nước vôi; D", en: "C: breath; D: chocolate", icon: "🍫", src: "8.4:11.2", lead: { en: "→ C and D", vi: "→ C và D" },
          note: { vi: "C: dùng ống hút thổi nhẹ vào nước vôi trong. D: mẩu sô-cô-la trong ống nghiệm đặt vào cốc nước nóng.", en: "C: gently blow through a straw into limewater. D: chocolate in a test tube stood in hot water." } },
        { vi: "E: copper sulfate; F: buret", en: "E: copper sulfate; F: burette", icon: "🔥", src: "8.4:11.3", lead: { en: "→ E and F", vi: "→ E và F" },
          note: { vi: "E: đun nhẹ copper sulfate trong bát sứ đến khi bắn tóe, tắt lửa. F: acid từ buret vào NaOH có chỉ thị đến khi xanh lá.", en: "E: heat copper sulfate in an evaporating basin until it spits, then stop. F: acid from a burette into NaOH + indicator until green." } },
        { vi: "G: giấm; H: silver nitrate", en: "G: vinegar; H: silver nitrate", icon: "🫧", src: "8.4:11.4", lead: { en: "→ G and H", vi: "→ G và H" },
          note: { vi: "G: bột nở + giấm. H: silver nitrate nửa ống, thêm từ từ calcium chloride. Mỗi thí nghiệm: thấy gì, có phản ứng không?", en: "G: baking powder + vinegar. H: silver nitrate, then calcium chloride slowly. Each one: what happened, was it a reaction?" } }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { vi: "Nóng chảy với phản ứng", en: "Melting with a reaction", icon: "🧊", lead: { en: "confuse", vi: "nhầm lẫn" },
        note: { vi: "Nóng chảy, đông đặc chỉ đổi thể, không tạo chất mới – đó không phải phản ứng hoá học.", en: "Melting and freezing only change state; nothing new is made – it is not a chemical reaction." } },
      { vi: "Bọt khí không nói tên khí", en: "Bubbles don't name the gas", icon: "🫧", lead: { en: "forget that", vi: "quên rằng" },
        note: { vi: "Thấy bọt khí chưa biết là khí gì: phải làm phép thử khí.", en: "Bubbles do not tell you which gas: you must do a gas test." } },
      { vi: "Que đang cháy, que tàn đỏ", en: "Lit and glowing splints", icon: "🕯️", lead: { en: "mix up", vi: "lẫn lộn" },
        note: { vi: "Hydrogen: que đóm đang cháy, nổ «pốp». Oxygen: que đóm còn tàn đỏ bùng cháy lại.", en: "Hydrogen: a lit splint, 'pop'. Oxygen: a glowing splint relights." } },
      { vi: "Thừa acid không trung tính", en: "Extra acid is not neutral", icon: "🔴", lead: { en: "overlook that", vi: "bỏ qua rằng" },
        note: { vi: "Thêm quá nhiều acid thì dung dịch có tính acid (pH < 7), không còn trung tính.", en: "Too much acid leaves the liquid acidic (pH < 7), not neutral." } }
    ] }
  ] },
  links: [
    { a: "mgburn", b: "mgo", vi: "tạo ra", en: "makes" },
    { a: "mgo", b: "mgoprop", vi: "=", en: "=" },
    { a: "acidmetal", b: "gone", vi: "cho thấy", en: "shows" },
    { a: "h2test", b: "h2", vi: "nhận ra", en: "identifies" },
    { a: "h2test", b: "glow", vi: "≠", en: "≠" },
    { a: "kwater", b: "heat", vi: "toả rất nhiều", en: "gives out lots of" },
    { a: "salt", b: "phc", vi: "cùng phản ứng", en: "same reaction as" },
    { a: "phc", b: "bur", vi: "dùng", en: "uses" },
    { a: "limecl", b: "limew", vi: "là do", en: "is caused by" },
    { a: "cdo", b: "limecl", vi: "gây ra", en: "causes" },
    { a: "model", b: "stom", vi: "thay cho", en: "stands in for" },
    { a: "q", b: "rain", vi: "hỏi về", en: "asks about" },
    { a: "powder", b: "neutral", vi: "dừng ở", en: "stops at" }
  ]
});
