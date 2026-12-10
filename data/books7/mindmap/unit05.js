// 🧠 Concept map — Unit 5 Properties of materials (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 5, full: true,
  // Only pure class activities (starters, research projects, card games, charts, peer/self review) or questions with no new fact
  skip: [
    "5.1:0.3", "5.1:1.3", "5.1:11.4",
    "5.2:0.3", "5.2:1.1", "5.2:1.2", "5.2:5.1", "5.2:5.2", "5.2:6",
    "5.3:0.2", "5.3:5.3", "5.3:5.4", "5.3:9.3", "5.3:11.4",
    "5.4:0.2", "5.4:4.1", "5.4:7.3", "5.4:7.4", "5.4:8.2", "5.4:8.4",
    "5.5:0.3", "5.5:2.2", "5.5:9",
    "5.6:0.2", "5.6:1.2", "5.6:3.3", "5.6:5.4", "5.6:7.3", "5.6:9"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    bend: { fig: "5.1:2", steps: [1, 2, null] },
    ins: { fig: "5.1:9", steps: [3, null] },
    circ: { fig: "5.2:4", steps: [1, 2, 3] },
    pure: { fig: "5.3:3" },
    why: { fig: "5.3:4", steps: [1, 2, 3, null] },
    brass: { fig: "5.3:10", steps: [2, null, 0, 1, null] },
    dist: { fig: "5.4:3", steps: [1, 2, 3, 4, null, null] },
    filt: { fig: "5.4:6", steps: [0, 1, null, 2] },
    evsalt: { fig: "5.4:6", steps: [3, 3, 4] },
    dil: { fig: "5.5:2" },
    rules: { fig: "5.5:6", wide: true, steps: [1, 2, 3, 4] },
    cab: { fig: "5.6:1", steps: [2, 2, 2, null, null] },
    ph: { fig: "5.6:7", steps: [2, 1, 3, 4] }
  },
  root: { vi: "Tính chất vật liệu", en: "Properties of materials", icon: "🧱",
    note: { vi: "Tính chất của vật liệu quyết định công dụng, cách tách hỗn hợp và cách dùng hóa chất an toàn.",
            en: "A material's properties decide its uses, how to separate mixtures and how to handle chemicals safely." },
    n: [
    // ───────────── 5.1 Metals and non-metals ─────────────
    { id: "mnm", vi: "Kim loại và phi kim", en: "Metals and non-metals", icon: "⚙️", sec: "5.1",
      note: { vi: "Kim loại và phi kim có tính chất gần như ngược nhau.", en: "Metals and non-metals have almost opposite properties." }, n: [
      { vi: "Vật liệu", en: "Materials", icon: "📦", src: "5.1:0", lead: { en: "are both", vi: "đều là" },
        note: { vi: "**Vật liệu (materials)**: các chất dùng để làm ra đồ vật. Kim loại là vật liệu rất hữu ích.",
                en: "**Materials** are the substances objects are made from. Metals are very useful materials." }, n: [
        { vi: "Nhiều kim loại, nhiều việc", en: "Many metals, many jobs", icon: "🔀", src: "5.1:0.0", lead: { en: "include", vi: "gồm" },
          note: { vi: "Có rất nhiều kim loại khác nhau, mỗi loại dùng cho những việc khác nhau.", en: "There are many different metals, used to do different jobs." } }
      ] },
      { id: "met", vi: "Kim loại", en: "Metals", icon: "🔩", lead: { en: "include strong", vi: "gồm loại bền là" },
        note: { vi: "Kim loại: bền, sáng bóng, kêu vang, dễ dát mỏng, dễ kéo sợi, dẫn nhiệt và điện tốt.",
                en: "Metals: strong, shiny, sonorous, malleable, ductile, good conductors of heat and electricity." }, n: [
        { vi: "Bền và dai", en: "Strong and tough", icon: "💪", src: "5.1:0.1", lead: { en: "are", vi: "thì" },
          note: { vi: "**Bền và dai (strong and tough)**: không vỡ vụn khi rơi, không dễ nứt, chịu vật nặng mà không gãy.",
                  en: "**Strong and tough**: they do not shatter when dropped, do not crack easily and hold large weights without breaking." }, n: [
          { vi: "Cầu bằng sắt", en: "Iron bridges", icon: "🌉", src: "5.1:0.2", lead: { en: "so are used for", vi: "nên dùng làm" },
            note: { vi: "Sắt được dùng làm cầu vì sắt bền.", en: "Iron is used for bridges because it is strong." } }
        ] },
        { vi: "Sáng bóng", en: "Shiny", icon: "✨", src: "5.1:1", lead: { en: "look", vi: "trông" },
          note: { vi: "Kim loại **sáng bóng (shiny)** khi mới cắt hoặc đánh bóng.", en: "Metals are **shiny** when freshly cut or polished." }, n: [
          { vi: "Trang sức bằng vàng", en: "Gold jewellery", icon: "💍", src: "5.1:1.0", lead: { en: "is chosen for", vi: "được chọn làm" },
            note: { vi: "Vàng được dùng làm trang sức vì sáng bóng.", en: "Gold is used for jewellery because it is shiny." } },
          { vi: "Xỉn dần theo thời gian", en: "Dull after a while", icon: "🌫️", src: "5.1:6.1", lead: { en: "turns", vi: "trở nên" },
            note: { vi: "Cần nhớ: bề mặt phần lớn kim loại xỉn dần sau một thời gian.", en: "Remember: the surface of most metals becomes dull after a while." } }
        ] },
        { vi: "Kêu vang", en: "Sonorous", icon: "🔔", src: "5.1:1.1", lead: { en: "sound", vi: "nghe" },
          note: { vi: "**Kêu vang (sonorous)**: phát ra tiếng ngân như chuông khi bị gõ.", en: "**Sonorous**: making a ringing sound like a bell when hit." }, n: [
          { vi: "Chũm chọe", en: "Cymbals", icon: "🥁", src: "5.1:1.2", lead: { en: "rings out in", vi: "vang lên ở" },
            note: { vi: "Chũm chọe kêu vang khi đánh vào nhau.", en: "Cymbals make a ringing sound when hit." } },
          { id: "ring", vi: "Chai, cốc cũng kêu", en: "Bottles and cups too", icon: "🍾", src: "5.1:6.3", lead: { en: "is shared by", vi: "cũng có ở" },
            note: { vi: "Chai, cốc cũng kêu khi gõ dù không làm bằng kim loại.", en: "Bottles and cups also ring when hit, but they are not made of metal." } }
        ] },
        { id: "bend", vi: "Uốn thành hình", en: "Bent into shape", icon: "🌀", src: ["5.1:2", "5.1:2.0"], lead: { en: "can be", vi: "có thể được" },
          note: { vi: "Kim loại uốn cong được để tạo hình: chúng **dễ dát mỏng (malleable)** và **dễ kéo sợi (ductile)**.",
                  en: "Metals can be bent to shape them: they are **malleable** and **ductile**." }, n: [
          { id: "mall", vi: "Dễ dát mỏng", en: "Malleable", icon: "🔨", src: "5.1:2.1", lead: { en: "by hammer, is", vi: "bằng búa, là" },
            note: { vi: "Dùng búa đập thành hình được, vd sắt: thợ rèn đập sắt nóng trên đe.", en: "Can be hammered into shape, e.g. iron: a blacksmith hammers hot iron on an anvil." } },
          { vi: "Dễ kéo sợi", en: "Ductile", icon: "🧵", src: "5.1:2.2", lead: { en: "into wire, is", vi: "thành dây, là" },
            note: { vi: "Kéo dài thành sợi dây được, vd đồng.", en: "Can be drawn out into wires, e.g. copper." } },
          { vi: "Cục to: khó thử", en: "Big lumps: hard to test", icon: "🪨", src: "5.1:6.2", lead: { en: "is hard in", vi: "khó thấy ở" },
            note: { vi: "Cục kim loại to rất khó thử xem có uốn cong được không.", en: "Big lumps of metal are hard to test for flexibility." } }
        ] },
        { vi: "Nhiệt độ nóng chảy cao", en: "High melting points", icon: "🔥", src: ["5.1:3", "5.1:3.0"], lead: { en: "mostly have", vi: "phần lớn có" },
          note: { vi: "Phần lớn kim loại nóng chảy và sôi ở nhiệt độ cao: cần rất nhiều nhiệt để nấu chảy.",
                  en: "Most metals have high melting and boiling points: a lot of heat is needed to melt them." }, n: [
          { vi: "Thủy ngân lỏng", en: "Liquid mercury", icon: "💧", src: "5.1:3.1", lead: { en: "is broken by", vi: "ngoại lệ là" },
            note: { vi: "Thủy ngân là kim loại duy nhất ở thể lỏng ở nhiệt độ phòng.", en: "Mercury is the only metal that is liquid at room temperature." } }
        ] },
        { id: "condh", vi: "Nhiệt", en: "Heat", icon: "🌡️", src: ["5.1:4", "5.1:4.0"], lead: { en: "conduct", vi: "dẫn" },
          note: { vi: "Kim loại **dẫn (conduct)** nhiệt tốt: khi chạm vào, kim loại dẫn nhiệt ra khỏi tay nên ta thấy lạnh.",
                  en: "Metals **conduct** heat well: when you touch them they conduct heat away from your hand, so they feel cold." }, n: [
          { vi: "Chảo thép nấu ăn", en: "Steel cooking pans", icon: "🍳", src: "5.1:4.1", lead: { en: "passes through", vi: "truyền qua" },
            note: { vi: "Thép dẫn nhiệt tốt nên rất có ích để làm chảo nấu ăn.", en: "Steel conducts heat well, which is useful for cooking pans." } }
        ] },
        { id: "conde", vi: "Điện", en: "Electricity", icon: "⚡", src: "5.1:6", lead: { en: "let through", vi: "cho đi qua" },
          note: { vi: "Kim loại dẫn điện tốt: dòng điện chạy qua được kim loại.", en: "Metals are good conductors of electricity: a current can flow through them." }, n: [
          { id: "wire", vi: "Dây điện bằng đồng", en: "Copper wiring", icon: "🔌", src: "5.1:6.0", lead: { en: "flows in", vi: "chạy trong" },
            note: { vi: "Đồng làm dây điện vì dẫn điện tốt và mềm dẻo (flexible).", en: "Copper is used for wiring because it conducts electricity well and is flexible." } }
        ] },
        { id: "mag", vi: "Có từ tính", en: "Magnetic", icon: "🧲", src: ["5.1:5", "5.1:5.1"], lead: { en: "are sometimes", vi: "đôi khi" },
          note: { vi: "Chỉ một số kim loại **có từ tính (magnetic)**: sắt, thép, niken và coban – không phải mọi kim loại.",
                  en: "Only some metals are **magnetic**: iron, steel, nickel and cobalt – not all of them." }, n: [
          { vi: "Bị nam châm hút", en: "Pulled by a magnet", icon: "📍", src: "5.1:5.0", lead: { en: "means", vi: "nghĩa là" },
            note: { vi: "Nam châm hút vật làm bằng kim loại có từ tính, vd đinh thép.", en: "A magnet attracts objects made of magnetic metals, such as steel nails." } }
        ] }
      ] },
      { id: "non", vi: "Phi kim", en: "Non-metals", icon: "💨", lead: { en: "include dull", vi: "gồm loại xỉn là" },
        note: { vi: "Phi kim: xỉn, giòn, dẫn kém, nhiều chất là khí; các phi kim rất khác nhau.",
                en: "Non-metals: dull, brittle, poor conductors, many are gases; they vary a lot." }, n: [
        { vi: "Xỉn màu", en: "Dull", icon: "🌑", src: "5.1:8", lead: { en: "look", vi: "trông" },
          note: { vi: "Gần như mọi phi kim đều xỉn màu.", en: "Almost all non-metals look dull." }, n: [
          { vi: "Phản xạ ánh sáng kém", en: "Poor light reflection", icon: "🔦", src: "5.1:8.1", lead: { en: "because of", vi: "vì" },
            note: { vi: "Phi kim phản xạ ánh sáng kém và bề mặt không nhẵn như kim loại.", en: "They do not reflect light well and their surface is not as smooth as a metal's." } }
        ] },
        { vi: "Giòn", en: "Brittle", icon: "💔", src: "5.1:8", lead: { en: "if solid, are", vi: "nếu rắn thì" },
          note: { vi: "Phi kim ở thể rắn thì **giòn (brittle)**.", en: "Non-metals that are solids are **brittle**." }, n: [
          { vi: "Vỡ vụn khi rơi", en: "Shatter when dropped", icon: "💥", src: "5.1:8.2", lead: { en: "so they", vi: "nên" },
            note: { vi: "Phi kim rắn bị rơi có thể **vỡ vụn (shatter)**.", en: "If you drop a solid non-metal it may **shatter**." } }
        ] },
        { id: "ins", vi: "Chất cách điện, cách nhiệt", en: "Insulators", icon: "🧤", src: ["5.1:9", "5.1:9.2"], lead: { en: "are mostly", vi: "phần lớn là" },
          note: { vi: "**Chất cách điện, cách nhiệt (insulators)**: chất không dẫn nhiệt hoặc không dẫn điện.",
                  en: "**Insulators** are substances that do not conduct heat or electricity." }, n: [
          { vi: "Tay cầm chảo", en: "Pan handles", icon: "🍳", src: "5.1:9.0", lead: { en: "make", vi: "làm" },
            note: { vi: "Phi kim dẫn nhiệt kém nên một số được dùng làm tay cầm chảo.", en: "Non-metals do not conduct heat well, so some make handles for cooking pans." } },
          { vi: "Vỏ phích cắm, dây cáp", en: "Plug and cable covers", icon: "🔌", src: "5.1:9.1", lead: { en: "form", vi: "tạo thành" },
            note: { vi: "Phi kim không dẫn điện nên được dùng làm vỏ bọc phích cắm và dây cáp.", en: "Non-metals do not conduct electricity, so some cover electric plugs and cables." } }
        ] },
        { vi: "Thường là chất khí", en: "Often gases", icon: "🎈", src: ["5.1:10", "5.1:10.0"], lead: { en: "are", vi: "là" },
          note: { vi: "Nhiều (không phải mọi) phi kim là chất khí.", en: "Many (not all) non-metals are gases." }, n: [
          { vi: "Nóng chảy ở nhiệt độ thấp", en: "Low melting points", icon: "❄️", src: "5.1:10.2", lead: { en: "or else have", vi: "nếu không thì có" },
            note: { vi: "Phi kim không phải chất khí có nhiệt độ nóng chảy và sôi thấp.", en: "Non-metals that are not gases have low melting and boiling points." } }
        ] },
        { vi: "Bền như kim loại", en: "Hardwearing like metals", icon: "🛡️", src: ["5.1:10", "5.1:10.1"], lead: { en: "≠", vi: "≠" },
          note: { vi: "Phi kim không bền chắc và không chịu mài mòn (hardwearing) tốt bằng kim loại.", en: "Non-metals are not as strong or hardwearing as metals." } },
        { vi: "Phản ứng hóa học", en: "Chemical reactions", icon: "⚗️", src: "5.1:8.0", lead: { en: "are useful by", vi: "có ích nhờ" },
          note: { vi: "Phi kim thường có ích nhờ phản ứng hóa học với chất khác; các phi kim rất khác nhau.",
                  en: "Non-metals are often useful because of their chemical reactions with other substances; they vary a lot." } },
        { id: "nuse", vi: "Công dụng riêng", en: "Their own uses", icon: "🧰", src: "5.1:11", lead: { en: "each have", vi: "mỗi chất có" },
          note: { vi: "Mỗi phi kim có công dụng riêng nhờ tính chất của nó.", en: "Each non-metal has its own uses because of its properties." }, n: [
          { vi: "Cao su cứng", en: "Hard rubber", icon: "🛞", src: "5.1:11.0", lead: { en: "sulfur makes", vi: "lưu huỳnh tạo" },
            note: { vi: "Lưu huỳnh được thêm vào cao su để cao su cứng hơn.", en: "Sulfur is added to rubber to make it hard." } },
          { vi: "Thở dễ ở bệnh viện", en: "Breathing in hospital", icon: "🏥", src: "5.1:11.1", lead: { en: "oxygen helps", vi: "oxi giúp" },
            note: { vi: "Oxi tinh khiết dùng ở bệnh viện cho người khó thở.", en: "Pure oxygen is used in hospitals for people with breathing difficulties." } },
          { vi: "Bóng bay", en: "Party balloons", icon: "🎈", src: "5.1:11.1", lead: { en: "helium fills", vi: "heli bơm vào" },
            note: { vi: "Heli được bơm vào bóng bay.", en: "Helium is used to fill balloons." } },
          { vi: "Bể bơi sạch", en: "Clean swimming pools", icon: "🏊", src: "5.1:11.2", lead: { en: "chlorine keeps", vi: "clo giữ cho" },
            note: { vi: "Clo diệt vi khuẩn: hòa tan trong nước rồi cho vào bể bơi.", en: "Chlorine kills bacteria: it is dissolved in water and added to swimming pools." } },
          { vi: "Nước sạch, chữa khó tiêu", en: "Pure water, indigestion", icon: "⚫", src: "5.1:11.3", lead: { en: "carbon treats", vi: "carbon xử lí" },
            note: { vi: "Carbon dùng để lọc sạch nước và chữa khó tiêu.", en: "Carbon is used to purify water and to treat indigestion." } },
          { vi: "Chip máy tính", en: "Computer chips", icon: "💻", src: "5.1:11.3", lead: { en: "silicon makes", vi: "silicon làm" },
            note: { vi: "Silicon dùng làm chip máy tính.", en: "Silicon is used to make computer chips." } }
        ] }
      ] },
      { vi: "Đồ vật và kim loại của nó", en: "Objects and their metals", icon: "🔧", src: ["5.1:7", "5.1:7.0", "5.1:7.1", "5.1:7.2", "5.1:7.3"], lead: { en: "are matched in", vi: "được ghép trong" },
        note: { vi: "Thực hành: tả dây điện, kéo, búa; gọi tên kim loại và tính chất hữu ích. Vd: dây điện | đồng | dẫn điện, dễ kéo sợi.",
                en: "Practical: describe a wire, scissors, a hammer; name the metal and the useful property. E.g. wire | copper | conducts, ductile." } }
    ] },

    // ───────────── 5.2 Comparing metals and non-metals ─────────────
    { id: "cmp", vi: "So sánh kim loại, phi kim", en: "Comparing the two", icon: "⚖️", sec: "5.2", src: "5.2:0",
      note: { vi: "Kim loại và phi kim có tính chất khác nhau, nên dùng tính chất để xếp nhóm.", en: "Metals and non-metals have different properties, so properties can sort them." }, n: [
      { vi: "Hồ sơ kim loại", en: "Metal profile", icon: "🔩", src: ["5.2:0.0", "5.2:0.1"], lead: { en: "lists a", vi: "liệt kê" },
        note: { vi: "Kim loại: phần lớn rắn ở nhiệt độ phòng, sáng bóng, không vỡ vụn, dẫn nhiệt và điện; dễ dát mỏng, dễ kéo sợi, kêu vang.",
                en: "Metals: most are solid at room temperature, shiny, do not shatter, conduct heat and electricity; malleable, ductile, sonorous." } },
      { vi: "Hồ sơ phi kim", en: "Non-metal profile", icon: "💨", src: "5.2:0.2", lead: { en: "contrasts a", vi: "đối chiếu" },
        note: { vi: "Phi kim: nhiều chất là khí ở nhiệt độ phòng, xỉn, giòn, dẫn nhiệt kém, phần lớn không dẫn điện.",
                en: "Non-metals: many are gases at room temperature, dull, brittle, poor heat conductors, most do not conduct electricity." } },
      { vi: "Xếp nhóm theo dấu hiệu", en: "Sorting by clues", icon: "🗂️", src: ["5.2:1", "5.2:1.0"], lead: { en: "is done by", vi: "thực hiện bằng" },
        note: { vi: "Vật liệu xỉn, giòn, không dẫn điện: mọi dấu hiệu đều chỉ ra phi kim.", en: "A dull, brittle material that does not conduct: every clue points to a non-metal." } },
      { id: "exam", vi: "Quan sát kĩ và thử", en: "Examine and test", icon: "🔍", src: ["5.2:2", "5.2:2.0"], lead: { en: "is practised by", vi: "được luyện bằng" },
        note: { vi: "Thực hành: **quan sát kĩ (examine)** và thử từng vật liệu để **phân biệt (distinguish)** kim loại với phi kim.",
                en: "Practical: **examine** each material and test it to **distinguish** metals from non-metals." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "5.2:2.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Vật liệu cần thử, dây điện, bóng đèn, pin, kẹp cá sấu.", en: "Materials to test, electrical wires, a lamp, a cell (battery), crocodile clips." } },
        { vi: "Câu hỏi cho mỗi vật liệu", en: "Questions for each one", icon: "❓", src: "5.2:3", lead: { en: "asks", vi: "đặt ra" },
          note: { vi: "Với mỗi vật liệu, hãy đặt một loạt câu hỏi.", en: "Ask a number of questions about each material." }, n: [
          { vi: "Bóng hay xỉn?", en: "Shiny or dull?", icon: "👀", src: "5.2:3.0", lead: { en: "look at", vi: "nhìn xem" },
            note: { vi: "Trông thế nào – sáng bóng hay xỉn?", en: "What does it look like – shiny or dull?" } },
          { vi: "Kêu? Giòn? Uốn được?", en: "Rings? Brittle? Bends?", icon: "🔨", src: "5.2:3.1", lead: { en: "hit and bend", vi: "gõ và uốn" },
            note: { vi: "Gõ có kêu vang không? Có giòn không? Uốn cong được không?", en: "Does it ring when hit? Is it brittle? Can you bend it?" } },
          { vi: "Nóng/lạnh? Dẫn điện?", en: "Hot or cold? Conducts?", icon: "✋", src: "5.2:3.2", lead: { en: "feel and test", vi: "sờ và thử" },
            note: { vi: "Sờ thấy nóng hay lạnh? Có dẫn điện không?", en: "Does it feel hot or cold? Does it conduct electricity?" } }
        ] },
        { id: "circ", vi: "Mạch thử dẫn điện", en: "Conduction circuit", icon: "💡", src: "5.2:4", lead: { en: "uses a", vi: "dùng" },
          note: { vi: "Mạch gồm pin, bóng đèn, dây điện và kẹp cá sấu.", en: "A circuit of a cell, a lamp, wires and crocodile clips." }, n: [
          { vi: "Chạm hai kẹp trước", en: "Clips touched first", icon: "🔗", src: "5.2:4.1", lead: { en: "is checked by", vi: "được thử bằng" },
            note: { vi: "Trước khi thử: chạm hai kẹp vào nhau (chưa có vật liệu) để chắc bóng đèn hoạt động.", en: "Before starting, touch the clips together (no material) to check the lamp works." } },
          { vi: "Tiếp xúc tốt", en: "Good contact", icon: "🤝", src: "5.2:4.2", lead: { en: "needs", vi: "cần" },
            note: { vi: "Kẹp cá sấu phải **tiếp xúc (contact)** tốt với vật liệu.", en: "There must be good **contact** between the clips and the material." } },
          { vi: "Đèn sáng = dẫn điện", en: "Lamp lights = conducts", icon: "💡", src: "5.2:4.0", lead: { en: "shows", vi: "cho thấy" },
            note: { vi: "Kẹp vật liệu giữa hai kẹp; đèn sáng là vật liệu dẫn điện.", en: "Clip the material between the clips; if the lamp lights, it conducts." } }
        ] },
        { vi: "Bảng kết quả", en: "Results table", icon: "📋", src: ["5.2:5", "5.2:5.0"], lead: { en: "ends with a", vi: "kết thúc bằng" },
          note: { vi: "Ghi kết quả các phép thử, rồi quyết định mỗi vật liệu là kim loại hay phi kim.", en: "Record each material's tests, then decide whether it is a metal or a non-metal." } }
      ] },
      { vi: "So sánh thật sự", en: "A real comparison", icon: "📝", src: ["5.2:7", "5.2:7.0", "5.2:7.1"], lead: { en: "is written as", vi: "được viết thành" },
        note: { vi: "Không chỉ hai danh sách. Dùng 'whereas', 'compared with'…: “Kim loại sáng bóng, trong khi phi kim xỉn màu.”",
                en: "Not just two lists. Use 'whereas', 'compared with'…: “Metals have shiny surfaces whereas non-metals have dull surfaces.”" } }
    ] },

    // ───────────── 5.3 Metal mixtures ─────────────
    { id: "alloy", vi: "Hợp kim", en: "Alloys: metal mixtures", icon: "🔗", sec: "5.3", src: "5.3:0",
      note: { vi: "**Hợp kim (alloy)**: hỗn hợp kim loại; tính chất khác với các kim loại tạo nên nó.",
              en: "An **alloy** is a metal mixture; its properties differ from those of the metals in it." }, n: [
      { vi: "Nấu chảy kim loại cùng nhau", en: "Melting metals together", icon: "🫕", src: "5.3:0.0", lead: { en: "form by", vi: "tạo ra bằng" },
        note: { vi: "Hợp kim làm bằng cách trộn các kim loại khác nhau rồi nấu chảy.", en: "Alloys are made by mixing different metals and melting them." } },
      { vi: "Nguyên tử trộn, không liên kết", en: "Atoms mixed, not bonded", icon: "⚪", src: "5.3:0.1", lead: { en: "are made of", vi: "gồm" },
        note: { vi: "Nguyên tử các kim loại trộn lẫn nhưng không liên kết với nhau.", en: "The atoms of the different metals mix but do not bond together." } },
      { id: "pure", vi: "Kim loại nguyên chất", en: "Pure metal in rows", icon: "🧱", src: ["5.3:3", "5.3:3.0"], lead: { en: "≠", vi: "≠" },
        note: { vi: "Kim loại nguyên chất: nguyên tử cùng cỡ, xếp hàng đều, các lớp trượt dễ. Cách xếp hạt tạo nên khác biệt.",
                en: "Pure metal: same-sized atoms in regular rows; layers slide easily. The particle arrangement makes the difference." }, n: [
        { id: "slide", vi: "Lớp trượt: dát mỏng", en: "Layers slide: malleable", icon: "🔨", src: "5.3:3.1", lead: { en: "hammered, shows", vi: "bị đập, cho thấy" },
          note: { vi: "Bị búa đập (một lực), các lớp nguyên tử trượt lên nhau: tính dễ dát mỏng.", en: "Hit with a hammer (a force), the layers of atoms slide over each other: malleable." } },
        { vi: "Lớp trượt: kéo sợi", en: "Layers slide: ductile", icon: "🧵", src: "5.3:3.2", lead: { en: "stretched, shows", vi: "bị kéo, cho thấy" },
          note: { vi: "Bị kéo dãn, các lớp cũng trượt: tính dễ kéo sợi (từ ở bài 5.1).", en: "Stretched out, the layers slide too: ductile (a word from 5.1)." } }
      ] },
      { id: "why", vi: "Nguyên tử khác cỡ", en: "Different-sized atoms", icon: "🧩", src: "5.3:4", lead: { en: "contain", vi: "chứa" },
        note: { vi: "Trong hợp kim, nguyên tử khác cỡ **phá vỡ (disrupts)** trật tự đều.", en: "In an alloy a different-sized atom **disrupts** the regular pattern." }, n: [
        { vi: "Hàng nguyên tử đều", en: "The regular rows", icon: "🔀", src: "5.3:4", lead: { en: "disrupt", vi: "phá vỡ" },
          note: { vi: "Nguyên tử to hoặc nhỏ hơn làm rối các hàng đều.", en: "A bigger or smaller atom upsets the regular rows." } },
        { vi: "Các lớp bị kẹt", en: "Layers stuck in place", icon: "📌", src: "5.3:4.0", lead: { en: "so leave", vi: "nên làm" },
          note: { vi: "Nguyên tử không thể trượt qua nhau dễ dàng nữa – các lớp kẹt lại.", en: "The atoms can no longer slip past each other easily – the layers get stuck." } },
        { vi: "Hợp kim cứng, bền hơn", en: "A harder, stronger alloy", icon: "💪", src: "5.3:4.1", lead: { en: "→", vi: "→" },
          note: { vi: "Vì vậy hợp kim cứng và bền hơn nhiều so với kim loại ban đầu.", en: "So the alloy is a lot harder and stronger than the original metal." } },
        { vi: "Mô hình bè bong bóng", en: "Bubble raft model", icon: "🫧", src: ["5.3:5", "5.3:5.0"], lead: { en: "are shown by", vi: "được mô tả bằng" },
          note: { vi: "Thực hành: đĩa Petri chứa nước rửa bát pha loãng và một xi lanh.", en: "Practical: a Petri dish of diluted washing-up liquid and a syringe." }, n: [
          { vi: "Bong bóng nhỏ cùng cỡ", en: "Equal small bubbles", icon: "⚪", src: "5.3:5.1", lead: { en: "starts with", vi: "bắt đầu bằng" },
            note: { vi: "Ấn đều tay tạo hàng bong bóng cùng cỡ = nguyên tử một kim loại, xếp khít nhau.", en: "Push steadily to make rows of equal bubbles = atoms of one metal, close-packed." } },
          { vi: "Một bong bóng to", en: "One big bubble", icon: "🔵", src: "5.3:5.2", lead: { en: "+", vi: "+" },
            note: { vi: "Bơm một bong bóng to vào giữa = nguyên tử kim loại khác: mô hình hợp kim.", en: "Inject one larger bubble in the middle = an atom of another metal: a model alloy." } }
        ] }
      ] },
      { id: "bronze", vi: "Đồng thanh", en: "Bronze", icon: "🔔", src: "5.3:1", lead: { en: "copper + tin =", vi: "đồng + thiếc =" },
        note: { vi: "**Đồng thanh (bronze)**: hợp kim của đồng và thiếc.", en: "**Bronze** is an alloy of copper and tin." }, n: [
        { vi: "Cứng hơn đồng và thiếc", en: "Harder than both", icon: "💪", src: "5.3:1", lead: { en: "is", vi: "thì" },
          note: { vi: "Đồng thanh cứng hơn cả đồng và thiếc.", en: "Bronze is harder than either copper or tin." } },
        { vi: "Tượng nghìn năm tuổi", en: "Ancient statues", icon: "🗿", src: ["5.3:1.0", "5.3:1.1"], lead: { en: "was cast into", vi: "được đúc thành" },
          note: { vi: "Người xưa đã nấu đồng thanh: đầu tượng ở Iraq hơn 4000 năm trước, tượng Hy Lạp khoảng 2500 năm trước.",
                  en: "People made bronze long ago: a head from what is now Iraq over 4000 years ago, a Greek statue about 2500 years ago." } },
        { vi: "Thiếc: kim loại trắng mềm", en: "Tin: soft white metal", icon: "🥫", src: "5.3:11.1", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Thiếc: trắng, nóng chảy ở 232 °C, mềm, dẻo, dẫn điện kém hơn đồng, khó bị ăn mòn – tráng hộp thực phẩm.",
                  en: "Tin: white, melts at 232 °C, soft, ductile, conducts less well than copper, does not corrode readily – coats food cans." } },
        { vi: "Nhiều dạng đồng thanh", en: "Many forms of bronze", icon: "🔀", src: ["5.3:11", "5.3:11.0"], lead: { en: "comes in", vi: "có" },
          note: { vi: "Lượng đồng, thiếc khác nhau (đôi khi thêm mangan, phốt pho, nhôm, silicon) cho các dạng khác nhau, mỗi dạng nóng chảy riêng.",
                  en: "Different amounts of copper and tin (sometimes manganese, phosphorus, aluminium, silicon) give forms with their own melting points." } },
        { vi: "Nóng chảy 860–1150 °C", en: "Melts at 860–1150 °C", icon: "🌡️", src: "5.3:11.2", lead: { en: "melts over", vi: "nóng chảy trong" },
          note: { vi: "Nâu đỏ, kém sáng hơn đồng thau; kém dẻo hơn đồng, cứng, giòn; dẫn điện tốt; chống ăn mòn.",
                  en: "Reddish brown, less bright than brass; less ductile than copper, hard, brittle; conducts electricity well; resists corrosion." } },
        { vi: "Chuông, tượng, tàu thuyền", en: "Bells, statues, ships", icon: "⚓", src: "5.3:11.3", lead: { en: "is used for", vi: "được dùng làm" },
          note: { vi: "Tượng, chuông, chũm chọe, phụ kiện tàu (phần dưới nước), đầu nối điện.", en: "Sculptures, bells, cymbals, ship fittings (parts under water), electrical connectors." } }
      ] },
      { id: "steel", vi: "Thép", en: "Steel", icon: "🏗️", src: "5.3:2", lead: { en: "iron + carbon =", vi: "sắt + carbon =" },
        note: { vi: "**Thép (steel)**: hợp kim đặc biệt vì có một phi kim – sắt trộn với carbon.", en: "**Steel** is an unusual alloy because it contains a non-metal: iron mixed with carbon." }, n: [
        { vi: "Cứng hơn sắt nguyên chất", en: "Harder than pure iron", icon: "💪", src: "5.3:2.0", lead: { en: "is much", vi: "thì" },
          note: { vi: "Sắt nguyên chất không đủ cứng; trộn thành thép thì cứng hơn nhiều.", en: "Pure iron is not hard enough; mixed into steel it is much harder." } },
        { vi: "Dao thìa không gỉ", en: "Stainless cutlery", icon: "🍴", src: "5.3:2.1", lead: { en: "+ Cr, Ni →", vi: "+ Cr, Ni →" },
          note: { vi: "Thêm crom và niken: thép không gỉ, dùng làm dao, thìa, dĩa.", en: "Adding chromium and nickel: steel that does not rust, used for cutlery." } }
      ] },
      { id: "brass", vi: "Đồng thau", en: "Brass", icon: "🎺", src: "5.3:10", lead: { en: "copper + zinc =", vi: "đồng + kẽm =" },
        note: { vi: "Đồng thau (brass): hợp kim của đồng và kẽm.", en: "Brass is an alloy of copper and zinc." }, n: [
        { vi: "Nóng chảy trong khoảng", en: "Melts over a range", icon: "🌡️", src: ["5.3:10", "5.3:10.4"], lead: { en: "melts", vi: "nóng chảy" },
          note: { vi: "Đồng, kẽm có một nhiệt độ nóng chảy; đồng thau thì không, vì phụ thuộc tỉ lệ đồng và kẽm.",
                  en: "Copper and zinc each have one melting point; brass has none, as it depends on the proportions of copper and zinc." } },
        { vi: "Nhiều loại đồng thau", en: "Many types of brass", icon: "🔀", src: "5.3:10.0", lead: { en: "comes in", vi: "có" },
          note: { vi: "Lượng đồng, kẽm khác nhau; đôi khi thêm chì, nhôm, mangan hoặc silicon.", en: "Different amounts of copper and zinc; sometimes lead, aluminium, manganese or silicon." } },
        { id: "cu", vi: "Đồng: kim loại nâu đỏ", en: "Copper: reddish-brown", icon: "🟤", src: "5.3:10.1", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Đồng: mềm, nóng chảy ở 1085 °C, rất dẻo, dẫn nhiệt và điện tốt – làm dây điện, ống sưởi.",
                  en: "Copper: soft, melts at 1085 °C, very ductile and malleable, good conductor – wiring, central heating pipes." } },
        { vi: "Kẽm: kim loại xám bạc", en: "Zinc: silvery-grey", icon: "🩶", src: "5.3:10.2", lead: { en: "also holds", vi: "cũng có" },
          note: { vi: "Kẽm: mềm, nóng chảy ở 419,5 °C, kém dẻo và dẫn kém hơn đồng – phủ lên sắt để chống gỉ.",
                  en: "Zinc: soft, melts at 419.5 °C, less ductile and conductive than copper – a thin layer on iron stops rusting." } },
        { vi: "Nhạc cụ, ống nước", en: "Instruments, plumbing", icon: "🎷", src: "5.3:10.3", lead: { en: "is used for", vi: "được dùng làm" },
          note: { vi: "Vàng óng, vàng đỏ hoặc bạc; nóng chảy ở 900–1000 °C; chống ăn mòn – làm nhạc cụ, ống nước.",
                  en: "Golden yellow, reddish gold or silver; melts at 900–1000 °C; resists corrosion – musical instruments, plumbing." } }
      ] },
      { id: "uses", vi: "Hợp kim trong đời sống", en: "Alloys at work", icon: "🛠️", lead: { en: "are put to", vi: "được dùng vào" },
        note: { vi: "Kim loại nguyên chất thường quá mềm hoặc yếu, nên đồ vật dùng hợp kim.", en: "Pure metals are often too soft or weak, so objects use alloys." }, n: [
        { vi: "Tiền xu", en: "Coins", icon: "🪙", src: ["5.3:6", "5.3:6.0"], lead: { en: "mint", vi: "đúc" },
          note: { vi: "Tiền xu làm bằng hợp kim: kim loại nguyên chất quá mềm, không chịu nổi mài mòn.", en: "Coins are alloys: pure metals are too soft for all the wear coins get." }, n: [
          { vi: "Xu màu bạc", en: "Silver-coloured coins", icon: "⚪", src: "5.3:6.1", lead: { en: "include", vi: "gồm" },
            note: { vi: "Không làm bằng bạc (quá mềm, quá đắt) mà bằng hợp kim đồng và niken.", en: "Not silver (too soft, too expensive) but alloys of copper and nickel." } },
          { vi: "Xu màu đồng", en: "Copper-coloured coins", icon: "🟠", src: "5.3:6.2", lead: { en: "also include", vi: "còn gồm" },
            note: { vi: "Chứa đồng, kẽm và thiếc.", en: "They contain copper, zinc and tin." } },
          { vi: "Bền mà vẫn dát được", en: "Hardwearing yet malleable", icon: "🔨", src: "5.3:6.3", lead: { en: "must be", vi: "phải" },
            note: { vi: "Xu phải chịu mài mòn tốt nhưng đủ dễ dát mỏng để dập hoa văn phức tạp.", en: "Coins must be hardwearing yet malleable enough to stamp complex patterns." } }
        ] },
        { vi: "Trang sức vàng", en: "Gold jewellery", icon: "💍", src: "5.3:7", lead: { en: "harden", vi: "làm cứng" },
          note: { vi: "Phần lớn trang sức vàng là hợp kim vàng và đồng.", en: "Most gold jewellery is an alloy of gold and copper." }, n: [
          { vi: "Vàng nguyên chất mềm", en: "Soft pure gold", icon: "🧈", src: "5.3:7.0", lead: { en: "avoids", vi: "tránh" },
            note: { vi: "Nhẫn cưới vàng nguyên chất sẽ mòn dần, nên cần vật liệu bền hơn.", en: "A pure gold wedding ring would wear away, so something stronger is needed." } },
          { vi: "24 carat = toàn vàng", en: "24 carat: all gold", icon: "🥇", src: "5.3:7.1", lead: { en: "is graded from", vi: "được tính từ" },
            note: { vi: "Vàng nguyên chất là 24 carat: 24 phần trên 24 phần là vàng.", en: "Pure gold is 24 carat: 24 parts out of 24 are gold." } },
          { vi: "18 carat: 18/24 là vàng", en: "18 carat: 18 of 24 gold", icon: "🥈", src: "5.3:7.2", lead: { en: "is often", vi: "thường là" },
            note: { vi: "Vàng 18 carat: 18 phần vàng, 6 phần kim loại khác như đồng, bạc, kẽm.", en: "18 carat: 18 parts gold, 6 parts other metals such as copper, silver or zinc." } }
        ] },
        { vi: "Máy bay", en: "Aeroplanes", icon: "✈️", src: "5.3:8", lead: { en: "lift", vi: "nâng" },
          note: { vi: "Máy bay làm chủ yếu bằng duralumin, không phải nhôm nguyên chất.", en: "Planes are made mainly of duralumin, not pure aluminium." }, n: [
          { vi: "Nhẹ mà rất bền", en: "Light but very strong", icon: "🪶", src: "5.3:8.0", lead: { en: "must be", vi: "phải" },
            note: { vi: "Kim loại làm máy bay phải nhẹ nhưng rất bền.", en: "Metal for planes must be light but very strong." } },
          { vi: "Nhôm nguyên chất yếu", en: "Weak pure aluminium", icon: "🚫", src: "5.3:8.1", lead: { en: "cannot use", vi: "không dùng" },
            note: { vi: "Nhôm nguyên chất không đủ bền: cánh sẽ gãy vì lực rất lớn khi bay.", en: "Pure aluminium is not strong enough: the wings would fall off under the stress of flight." } },
          { vi: "Duralumin, bền gấp 5", en: "Duralumin, 5× stronger", icon: "🛩️", src: "5.3:8.2", lead: { en: "use", vi: "dùng" },
            note: { vi: "Thêm magie và đồng vào nhôm: duralumin, bền gấp khoảng năm lần.", en: "Adding magnesium and copper to aluminium: duralumin, about five times stronger." } }
        ] },
        { vi: "Khớp nhân tạo", en: "Artificial joints", icon: "🦴", src: "5.3:9", lead: { en: "replace", vi: "thay" },
          note: { vi: "Khớp nhân tạo và gọng kính dùng các hợp kim hiện đại.", en: "Artificial joints and glasses frames use modern alloys." }, n: [
          { vi: "Khớp mòn, viêm khớp", en: "Worn, arthritic joints", icon: "🤕", src: "5.3:9.0", lead: { en: "help", vi: "giúp" },
            note: { vi: "Khớp chịu nhiều hao mòn; đôi khi bị viêm khớp (arthritis), rất đau và gây tàn tật.", en: "Joints take a lot of wear; sometimes arthritis attacks them, a painful, crippling disease." } },
          { vi: "Hợp kim titan", en: "Titanium alloys", icon: "🦿", src: "5.3:9.1", lead: { en: "are made of", vi: "làm bằng" },
            note: { vi: "Khớp thay thế làm bằng nhựa và hợp kim, thường là hợp kim titan (ảnh: khớp háng titan).", en: "Replacement joints are made of plastic and alloys, often of titanium (photo: a titanium hip joint)." } }
        ] },
        { vi: "Gọng kính Nitinol", en: "Nitinol glasses frames", icon: "👓", src: "5.3:9.2", lead: { en: "spring back in", vi: "bật lại ở" },
          note: { vi: "Một số gọng kính làm bằng hợp kim nhớ hình (shape memory alloy) Nitinol, gồm niken và titan.",
                  en: "Some glasses frames are made of a shape memory alloy, Nitinol, of nickel and titanium." } }
      ] }
    ] },

    // ───────────── 5.4 Separating mixtures ─────────────
    { id: "sep", vi: "Tách hỗn hợp", en: "Separating mixtures", icon: "🧪", sec: "5.4", src: "5.4:0",
      note: { vi: "Các chất trong hỗn hợp không kết hợp hóa học, nên tách được nhờ chúng khác nhau về tính chất.",
              en: "Substances in a mixture are not chemically combined, so they can be separated by their different properties." }, n: [
      { vi: "Tính chất khác nhau", en: "Different properties", icon: "🔍", src: "5.4:0", lead: { en: "relies on", vi: "dựa vào" },
        note: { vi: "Tách hỗn hợp dựa vào chỗ các chất khác nhau về tính chất.", en: "Separating uses the differences between the substances' properties." }, n: [
        { id: "magsep", vi: "Sắt và lưu huỳnh", en: "Iron and sulfur", icon: "🧲", src: ["5.4:0.0", "5.4:0.1"], lead: { en: "parted", vi: "đã tách" },
          note: { vi: "Bài 2.7: sắt có từ tính, lưu huỳnh không → nam châm tách mạt sắt khỏi lưu huỳnh.", en: "Topic 2.7: iron is magnetic, sulfur is not → a magnet separates the iron filings from sulfur." } }
      ] },
      { id: "evap", vi: "Bay hơi", en: "Evaporation", icon: "☀️", src: "5.4:1", lead: { en: "keeps solids by", vi: "giữ chất rắn nhờ" },
        note: { vi: "Hỗn hợp đồng sulfate và nước: để nước bay hơi, đồng sulfate ở lại.", en: "Copper sulfate and water: let the water evaporate and the copper sulfate is left." }, n: [
        { vi: "Bát bay hơi", en: "Evaporating dish", icon: "🥣", src: "5.4:1.0", lead: { en: "happens in an", vi: "diễn ra trong" },
          note: { vi: "Bát bay hơi (evaporating dish) chứa hỗn hợp nước và đồng sulfate.", en: "The evaporating dish holds the mixture of water and copper sulfate." } },
        { vi: "Đồng sulfate ở lại", en: "Copper sulfate left", icon: "💎", src: "5.4:1.1", lead: { en: "leaves", vi: "để lại" },
          note: { vi: "Để ở phòng ấm: nước bay hơi hết, đồng sulfate ở lại trong bát.", en: "In a warm room the water evaporates, leaving the copper sulfate in the dish." } }
      ] },
      { id: "dist", vi: "Ống sinh hàn", en: "Condenser", icon: "🌡️", src: ["5.4:2", "5.4:2.0"], lead: { en: "cools steam in a", vi: "làm lạnh hơi ở" },
        note: { vi: "Hỗn hợp phẩm màu và nước được tách bằng **ống sinh hàn (condenser)**, dụng cụ tách hỗn hợp hai chất lỏng.",
                en: "Food dye and water are separated with a **condenser**, apparatus for separating mixtures of two liquids." }, n: [
        { vi: "Đun sôi ở 100 °C", en: "Boil it at 100 °C", icon: "🔥", src: "5.4:2.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Đun hỗn hợp đến sôi: nước lỏng thành khí (nhiệt kế ở cổ bình chỉ 100 °C).", en: "Heat the mixture to boiling: liquid water becomes a gas (the thermometer in the neck reads 100 °C)." } },
        { vi: "Hơi nước vào ống", en: "Steam into the tube", icon: "💨", src: "5.4:2.2", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Nước ở thể khí khi đun sôi gọi là hơi nước (steam); nó đi theo ống vào ống sinh hàn.", en: "Water gas from boiling is called steam; it travels along the tube into the condenser." } },
        { vi: "Nước lạnh làm nguội", en: "Cooled by cold water", icon: "❄️", src: ["5.4:3", "5.4:3.0"], lead: { en: "→ next", vi: "→ sau đó" },
          note: { vi: "Nước lạnh chảy quanh ống (vào đầu dưới, ra đầu trên) làm hơi nước ngưng tụ.", en: "Cold water circulating outside (in at the lower end, out at the upper end) makes the steam condense." } },
        { vi: "Nước tinh khiết vào cốc", en: "Pure water in a beaker", icon: "🥛", src: "5.4:3.1", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Hơi nước thành nước lỏng tinh khiết, chảy xuống cốc.", en: "The steam condenses into pure liquid water, which runs down into the beaker." } },
        { vi: "Phẩm màu ở lại", en: "Dye left behind", icon: "🎨", src: "5.4:3.2", lead: { en: "leaves", vi: "để lại" },
          note: { vi: "Phẩm màu ở lại trong bình được đun nóng.", en: "The food dye remains in the heated container." } },
        { vi: "Nhiệt độ sôi khác nhau", en: "Different boiling points", icon: "♨️", src: ["5.4:4", "5.4:4.0"], lead: { en: "works by", vi: "hoạt động nhờ" },
          note: { vi: "Tách được vì nước và phẩm màu có nhiệt độ sôi khác nhau.", en: "It works because water and food dye have different boiling points." } }
      ] },
      { vi: "Nước có cát và muối", en: "Sandy, salty water", icon: "🏖️", src: "5.4:5", lead: { en: "is practised on", vi: "được luyện với" },
        note: { vi: "Thực hành tách nước có cát và muối: lọc rồi làm bay hơi.", en: "Practical: separate sandy, salty water by filtering, then evaporating." }, n: [
        { vi: "Bộ lọc", en: "Filtering kit", icon: "🧰", src: "5.4:5.0", lead: { en: "needs a", vi: "cần" },
          note: { vi: "Cốc hỗn hợp, **phễu lọc (filter funnel)**, **giấy lọc (filter paper)**, **bình tam giác (conical flask)**.",
                  en: "A beaker of the mixture, a **filter funnel**, **filter paper** and a **conical flask**." } },
        { vi: "Bộ đun", en: "Heating kit", icon: "🔥", src: "5.4:5.1", lead: { en: "also needs a", vi: "cũng cần" },
          note: { vi: "Bát bay hơi, kiềng ba chân, tam giác sứ, đèn Bunsen, kẹp và kính bảo hộ.", en: "Evaporating dish, tripod, clay pipe triangle, Bunsen burner, tongs and safety glasses." } },
        { id: "filt", vi: "Lọc lấy cát", en: "Filtering out sand", icon: "☕", src: "5.4:6", lead: { en: "→ steps 1–3", vi: "→ bước 1–3" },
          note: { vi: "Lọc hỗn hợp qua giấy lọc: cát ở lại trên giấy.", en: "Filter the mixture through filter paper: the sand stays on the paper." }, n: [
          { vi: "Giấy vào phễu, phễu vào bình", en: "Paper in funnel, on flask", icon: "📄", src: "5.4:6.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Đặt giấy lọc vào phễu lọc; đặt phễu lên bình tam giác.", en: "Put the filter paper in the filter funnel; place the funnel in the conical flask." } },
          { vi: "Rót thật từ từ", en: "Pour slowly", icon: "🫗", src: "5.4:6.1", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Rót từ từ để hỗn hợp không chảy xuống phía ngoài giấy lọc.", en: "Pour slowly so the mixture does not run down the outside of the paper." } },
          { vi: "Chạm vào giấy ướt", en: "Touching the wet paper", icon: "🚫", src: "5.4:6.2", lead: { en: "avoids", vi: "tránh" },
            note: { vi: "Không động vào giấy lọc ướt vì rất dễ rách.", en: "Do not disturb the wet filter paper: it tears easily." } },
          { vi: "Phơi khô cát", en: "Dry the sand", icon: "🌞", src: "5.4:6.3", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Lọc xong, để giấy lọc có cát ở chỗ ấm cho khô.", en: "When all is filtered, leave the paper with the sand in a warm place to dry." } }
        ] },
        { id: "evsalt", vi: "Làm bay hơi lấy muối", en: "Evaporating for salt", icon: "🧂", src: "5.4:7", lead: { en: "→ steps 4–5", vi: "→ bước 4–5" },
          note: { vi: "Làm bay hơi chất lỏng trong để thu muối.", en: "Evaporate the clear liquid to get the salt." }, n: [
          { vi: "Nước lọc vào bát, đeo kính", en: "Liquid in dish, goggles on", icon: "🥽", src: "5.4:7.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Cho nước lọc trong từ bình tam giác vào bát bay hơi; đeo kính bảo hộ.", en: "Put the clear liquid from the flask into an evaporating basin; wear safety glasses." } },
          { vi: "Đun nhẹ đến khi bắn", en: "Heat gently till it spits", icon: "🔥", src: "5.4:7.1", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Đun nhẹ; khi chất lỏng bắt đầu bắn (spit) thì lấy ra khỏi nguồn nhiệt.", en: "Heat gently; when the liquid starts to spit, take it off the heat." } },
          { vi: "Để chỗ ấm bay hơi", en: "Leave it warm to dry", icon: "🌞", src: "5.4:7.2", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Để chất lỏng ở chỗ ấm cho bay hơi hết, còn lại muối.", en: "Leave the liquid in a warm place to evaporate, leaving the salt." } }
        ] }
      ] },
      { vi: "Carbon và muối", en: "Carbon and salt", icon: "⚫", src: ["5.4:8", "5.4:8.0"], lead: { en: "is planned for", vi: "được lập cho" },
        note: { vi: "Thực hành: tách bột carbon đen khỏi muối ăn – hỗn hợp hai chất rắn.", en: "Practical: separate powdered black carbon from table salt – a mixture of two solids." }, n: [
        { vi: "Tính chất có ích", en: "Useful properties", icon: "💡", src: "5.4:8.1", lead: { en: "starts from", vi: "bắt đầu từ" },
          note: { vi: "Nghĩ xem tính chất nào của bột carbon và muối giúp tách chúng.", en: "Think which properties of carbon powder and table salt could help." } },
        { vi: "Kiểm tra an toàn", en: "A safety check", icon: "✅", src: "5.4:8.3", lead: { en: "runs only after", vi: "chỉ làm sau" },
          note: { vi: "Chỉ làm theo kế hoạch sau khi đã được kiểm tra an toàn.", en: "Carry out the plan only once it has been checked for safety." } }
      ] }
    ] },

    // ───────────── 5.5 Acids and alkalis ─────────────
    { id: "ak", vi: "Acid và kiềm", en: "Acids and alkalis", icon: "⚗️", sec: "5.5",
      note: { vi: "Acid và kiềm là hai chất đối nghịch về hóa học; nhiều acid, kiềm nguy hiểm.", en: "Acids and alkalis are chemical opposites; many are dangerous." }, n: [
      { id: "ac", vi: "Acid chua", en: "Sour acids", icon: "🍋", src: "5.5:0", lead: { en: "include", vi: "gồm" },
        note: { vi: "Nhiều thứ chứa **acid**; thực phẩm chứa acid có vị chua, gắt.", en: "Many things contain **acid**; foods with acid taste sour, sharp and tangy." }, n: [
        { vi: "Citric acid trong chanh", en: "Citric acid in lemons", icon: "🍋", src: "5.5:0.0", lead: { en: "include weak", vi: "gồm loại yếu" },
          note: { vi: "Chanh có vị chua vì chứa citric acid – một acid yếu.", en: "Lemons and limes taste sour because they contain citric acid – a weak acid." } },
        { vi: "Thực phẩm từ trái cây", en: "Fruity foods", icon: "🍅", src: "5.5:0.1", lead: { en: "are found in", vi: "có trong" },
          note: { vi: "Giấm, nước cam, nước chanh, sốt cà chua, nước cola… đều chứa acid.", en: "Vinegar, orange juice, lemon drink, tomato ketchup, cola… all contain acids." } },
        { vi: "Acid trong phòng thí nghiệm", en: "Laboratory acids", icon: "🧪", src: "5.5:0.2", lead: { en: "include lab", vi: "gồm loại ở PTN" },
          note: { vi: "Hydrochloric acid, sulfuric acid và nitric acid.", en: "Hydrochloric acid, sulfuric acid and nitric acid." } },
        { id: "corr", vi: "Ăn mòn", en: "Corrosive", icon: "🔥", src: ["5.5:1", "5.5:1.1"], lead: { en: "if strong, are", vi: "nếu mạnh thì" },
          note: { vi: "Acid mạnh **ăn mòn (corrosive)**: hòa tan da, gây bỏng hóa chất.", en: "Strong acids are **corrosive**: they dissolve skin and cause a chemical burn." }, n: [
          { vi: "Nhãn cảnh báo", en: "A warning label", icon: "🏷️", src: "5.5:1.0", lead: { en: "is marked by", vi: "được ghi bằng" },
            note: { vi: "Chai acid mạnh có nhãn cảnh báo nguy hiểm.", en: "Bottles of strong acid have a hazard warning label." } },
          { vi: "Bảo vệ mắt", en: "Eye protection", icon: "🥽", src: "5.5:1.2", lead: { en: "demands", vi: "đòi hỏi" },
            note: { vi: "Luôn bảo vệ mắt khi dùng acid.", en: "Always use eye protection when using acids." } }
        ] },
        { id: "dil", vi: "Loãng nhưng có hại", en: "Dilute but harmful", icon: "💧", src: ["5.5:2", "5.5:2.0"], lead: { en: "if diluted, are", vi: "nếu loãng thì" },
          note: { vi: "Pha loãng bớt nguy hiểm nhưng vẫn **có hại (harmful)**: **gây kích ứng (irritate)** da và mắt; chai vẫn có nhãn.",
                  en: "Diluted is less dangerous but still **harmful**: it can **irritate** skin and eyes; bottles still have labels." }, n: [
          { vi: "Rửa thật nhiều nước", en: "Wash with lots of water", icon: "🚿", src: "5.5:2.1", lead: { en: "if spilt, need", vi: "nếu đổ, cần" },
            note: { vi: "Đổ acid: rửa chỗ đó bằng thật nhiều nước – nước pha loãng acid.", en: "If you spill acid, wash with lots of water – the water dilutes the acid." } }
        ] }
      ] },
      { id: "alk", vi: "Kiềm như xà phòng", en: "Soapy alkalis", icon: "🧼", src: "5.5:3", lead: { en: "also include", vi: "còn gồm" },
        note: { vi: "Nhiều chất tẩy rửa chứa **kiềm (alkalis)**.", en: "Many cleaning products contain **alkalis**." }, n: [
        { vi: "Sodium hydroxide", en: "Sodium hydroxide", icon: "⚠️", src: "5.5:3.0", lead: { en: "include strong", vi: "gồm loại mạnh" },
          note: { vi: "Hợp chất của natri, hydro và oxi; là một kiềm mạnh.", en: "A compound of sodium, hydrogen and oxygen; a strong alkali." } },
        { vi: "Xà phòng, kem đánh răng", en: "Soap, toothpaste, bleach", icon: "🪥", src: "5.5:3.1", lead: { en: "are found in", vi: "có trong" },
          note: { vi: "Baking soda, soda giặt, kem đánh răng, xà phòng, nước tẩy, chất tẩy rửa.", en: "Bicarbonate of soda, washing soda, toothpaste, soap, bleach, cleaners." } },
        { vi: "Kiềm trong phòng thí nghiệm", en: "Laboratory alkalis", icon: "🧪", src: "5.5:3.2", lead: { en: "include lab", vi: "gồm loại ở PTN" },
          note: { vi: "Sodium hydroxide, potassium hydroxide và calcium hydroxide.", en: "Sodium hydroxide, potassium hydroxide and calcium hydroxide." } },
        { vi: "Cũng ăn mòn", en: "Corrosive too", icon: "🔥", src: "5.5:4", lead: { en: "if strong, are", vi: "nếu mạnh thì" },
          note: { vi: "Kiềm mạnh nguy hiểm, có tính ăn mòn; pha loãng bằng nước thì bớt nguy hiểm.", en: "Strong alkalis are dangerous and corrosive; diluting with water makes them less dangerous." }, n: [
          { vi: "Da trơn, bỏng hóa chất", en: "Soapy skin, a burn", icon: "🖐️", src: "5.5:4.0", lead: { en: "cause", vi: "gây" },
            note: { vi: "Kiềm mạnh hòa tan da: da trơn như xà phòng, em bị bỏng hóa chất.", en: "Strong alkali dissolves skin: it feels soapy and you get a chemical burn." } },
          { vi: "Mắt: đeo kính", en: "Eyes: wear goggles", icon: "🥽", src: "5.5:4.1", lead: { en: "harm", vi: "hại" },
            note: { vi: "Kiềm vào mắt rất có hại – luôn đeo kính bảo vệ.", en: "Alkalis are harmful in your eyes – always wear eye protection." } },
          { vi: "Nhãn ăn mòn", en: "A corrosive label", icon: "🏷️", src: "5.5:4.2", lead: { en: "carry", vi: "mang" },
            note: { vi: "Ảnh: chai sodium hydroxide đặc có nhãn ăn mòn.", en: "Photo: a bottle of strong sodium hydroxide with a corrosive label." } }
        ] }
      ] },
      { id: "opp", vi: "Đối nghịch hóa học", en: "Chemical opposites", icon: "☯️", src: "5.5:5", lead: { en: "are", vi: "là" },
        note: { vi: "Acid và kiềm là hai chất đối nghịch về hóa học.", en: "Acids and alkalis are chemical opposites." }, n: [
        { vi: "Trộn lẫn với nhau", en: "Mixed together", icon: "🔄", src: "5.5:5.0", lead: { en: "cancel out when", vi: "triệt tiêu khi" },
          note: { vi: "Acid và kiềm triệt tiêu nhau khi được trộn với nhau.", en: "Acids and alkalis cancel each other out when mixed." } },
        { vi: "Tính acid hay kiềm", en: "Acidity or alkalinity", icon: "🧬", src: "5.5:5.1", lead: { en: "differ by", vi: "khác nhau ở" },
          note: { vi: "Tính acid hay kiềm của một chất là một tính chất hóa học của nó.", en: "The acidity or alkalinity of a substance is one of its chemical properties." } }
      ] },
      { id: "rules", vi: "Bốn việc an toàn", en: "Four safety rules", icon: "🦺", src: "5.5:6", lead: { en: "need", vi: "cần" },
        note: { vi: "Bốn việc cần làm khi dùng hóa chất như acid và kiềm.", en: "Four things to do when you handle chemicals such as acids and alkalis." }, n: [
        { vi: "Đứng khi làm", en: "Stand up to work", icon: "🧍", src: "5.5:6.0", lead: { en: "→ first", vi: "→ một" },
          note: { vi: "Đứng làm, để nếu đổ thì hóa chất không đổ vào người.", en: "Stand up, so a spill does not go on to you." } },
        { vi: "Đeo kính bảo hộ", en: "Wear safety glasses", icon: "🥽", src: "5.5:6.1", lead: { en: "→ second", vi: "→ hai" },
          note: { vi: "Đeo kính để không có gì bắn vào mắt.", en: "Wear safety glasses so nothing gets into your eyes." } },
        { vi: "Nắp úp ngược", en: "Top upside down", icon: "🔃", src: "5.5:6.2", lead: { en: "→ third", vi: "→ ba" },
          note: { vi: "Đặt nắp úp ngược trên bàn: acid không dính ra bàn, bụi không lọt vào acid.", en: "Put the top upside down: no acid on the bench, no dirt in the acid." } },
        { vi: "Đậy nắp ngay", en: "Close it straight away", icon: "🔒", src: "5.5:6.3", lead: { en: "→ fourth", vi: "→ bốn" },
          note: { vi: "Đậy nắp ngay khi xong: tránh đổ và tránh đậy nhầm nắp chai khác.", en: "Replace the top at once: it prevents spills and putting the wrong top on." } }
      ] },
      { id: "sym", vi: "Kí hiệu cảnh báo", en: "Hazard symbols", icon: "☣️", src: ["5.5:7", "5.5:7.0", "5.5:8", "5.5:8.3"], lead: { en: "carry", vi: "mang" },
        note: { vi: "Chai hóa chất nguy hiểm có kí hiệu cảnh báo. Khi dùng: xem kí hiệu và nghe hướng dẫn an toàn.",
                en: "Hazardous chemicals carry hazard symbols. When using them, check the symbols and listen to safety advice." }, n: [
        { vi: "Nổ khi gặp lửa, nhiệt", en: "Explodes near flame, heat", icon: "💣", src: "5.5:7.1", lead: { en: "explosive =", vi: "dễ nổ =" },
          note: { vi: "**Dễ nổ (explosive)**: chất có thể nổ khi gặp lửa hoặc nhiệt.", en: "**Explosive**: a substance that can explode in contact with a flame or heat." } },
        { id: "flam", vi: "Dễ bắt lửa", en: "Catches fire easily", icon: "🔥", src: "5.5:7.2", lead: { en: "flammable =", vi: "dễ cháy =" },
          note: { vi: "**Dễ cháy (flammable)**: chất có thể bắt lửa dễ dàng.", en: "**Flammable**: a substance that can catch fire easily." } },
        { vi: "Tỏa rất nhiều nhiệt", en: "Gives off lots of heat", icon: "♨️", src: "5.5:7.2", lead: { en: "oxidising =", vi: "oxi hóa =" },
          note: { vi: "**Oxi hóa (oxidising)**: chất tỏa ra rất nhiều nhiệt khi tiếp xúc với chất khác.", en: "**Oxidising**: a substance that gives off a lot of heat in contact with other substances." } },
        { id: "symc", vi: "Phá hủy mô sống", en: "Destroys living tissue", icon: "🫱", src: "5.5:7.3", lead: { en: "corrosive =", vi: "ăn mòn =" },
          note: { vi: "**Ăn mòn (corrosive)**: chất có thể phá hủy mô sống, gây bỏng.", en: "**Corrosive**: a substance that can destroy living tissue and cause burns." } },
        { vi: "Có thể gây ngộ độc", en: "Can poison you", icon: "☠️", src: "5.5:8.0", lead: { en: "toxic =", vi: "độc =" },
          note: { vi: "**Độc (toxic)**: chất có thể gây ngộ độc cho em.", en: "**Toxic**: a substance that can poison you." } },
        { vi: "Hại sinh vật", en: "Harms living things", icon: "🐟", src: "5.5:8.1", lead: { en: "environment =", vi: "hại môi trường =" },
          note: { vi: "Nguy hại cho môi trường: chất có thể giết hoặc làm hại sinh vật trong môi trường.", en: "Hazardous to the environment: it can kill or damage living things in the environment." } },
        { vi: "Kích ứng da, mắt", en: "Irritates skin and eyes", icon: "😣", src: "5.5:8.2", lead: { en: "health hazard =", vi: "hại sức khỏe =" },
          note: { vi: "Nguy hại sức khỏe: chất gây hại như kích ứng da và mắt.", en: "Health hazard: a substance that can cause harm such as irritating skin and eyes." } },
        { vi: "Bệnh nặng", en: "Serious health problems", icon: "🚑", src: "5.5:8.2", lead: { en: "serious harm =", vi: "hại nặng =" },
          note: { vi: "Nguy hại nghiêm trọng: chất gây vấn đề nghiêm trọng cho sức khỏe.", en: "Serious health hazard: a substance that can cause a serious problem to your health." } }
      ] }
    ] },

    // ───────────── 5.6 Indicators and the pH scale ─────────────
    { id: "ind", vi: "Chất chỉ thị và pH", en: "Indicators and pH", icon: "🌈", sec: "5.6", src: "5.6:0",
      note: { vi: "Nước, acid và kiềm có thể trông giống hệt nhau; vài giọt **chất chỉ thị (indicator)** giúp phân biệt.",
              en: "Water, acid and alkali can look exactly the same; a few drops of an **indicator** tell them apart." }, n: [
      { vi: "Ba cốc trông giống nhau", en: "Three look-alike beakers", icon: "🥛", src: "5.6:0.0", lead: { en: "tell apart", vi: "phân biệt" },
        note: { vi: "Ba cốc như nhau: một nước, một acid, một kiềm.", en: "Three containers look the same: one water, one acid, one alkali." } },
      { vi: "Màu khác trong acid, kiềm", en: "Colour for acid ≠ alkali", icon: "🎨", src: "5.6:0.1", lead: { en: "change", vi: "đổi" },
        note: { vi: "Chất chỉ thị đổi sang một màu trong acid và màu khác trong kiềm.", en: "An indicator turns one colour in an acid and a different colour in an alkali." } },
      { id: "cab", vi: "Nước bắp cải tím", en: "Red cabbage juice", icon: "🥬", src: ["5.6:1", "5.6:1.0"], lead: { en: "include homemade", vi: "gồm loại tự làm" },
        note: { vi: "Nhỏ vào ba cốc: hydrochloric acid hóa đỏ, nước xanh lam, sodium hydroxide hóa vàng.",
                en: "Added to the beakers: hydrochloric acid turns red, water is blue, sodium hydroxide turns yellow." }, n: [
        { vi: "Đỏ trong acid", en: "Red in acid", icon: "🔴", src: "5.6:1", lead: { en: "turns", vi: "hóa" },
          note: { vi: "Nước bắp cải tím hóa đỏ trong acid.", en: "Red cabbage juice turns red in acids." } },
        { vi: "Xanh lam trong nước", en: "Blue in water", icon: "🔵", src: "5.6:1", lead: { en: "stays", vi: "giữ màu" },
          note: { vi: "Trong nước, nó có màu xanh lam.", en: "In water it is blue." } },
        { vi: "Vàng trong kiềm", en: "Yellow in alkali", icon: "🟡", src: "5.6:1", lead: { en: "goes", vi: "chuyển" },
          note: { vi: "Trong kiềm, nó hóa vàng.", en: "In alkalis it turns yellow." } },
        { vi: "Quả mọng, hoa, củ dền", en: "Berries, flowers, beetroot", icon: "🫐", src: "5.6:1.1", lead: { en: "is like dyes in", vi: "giống chất màu ở" },
          note: { vi: "Chất chỉ thị làm được từ quả mọng, hoa, phần cây màu sặc sỡ: bắp cải tím, lý chua đen, củ dền.",
                  en: "Indicators can be made from berries, flowers and bright plant parts: red cabbage, blackcurrant, beetroot." } },
        { vi: "Tự làm chất chỉ thị", en: "Making your own", icon: "🥣", src: ["5.6:4", "5.6:5"], lead: { en: "is made by", vi: "được làm bằng" },
          note: { vi: "Thực hành: tự làm dung dịch chỉ thị từ cây rồi dùng nó thử các chất lỏng.", en: "Practical: make an indicator solution from a plant, then use it to test liquids." }, n: [
          { vi: "Dụng cụ: chày cối…", en: "Kit: pestle, mortar…", icon: "🧰", src: "5.6:4.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "Bắp cải tím/củ dền, dao, thớt, chày cối, 2 ống nhỏ giọt, ống nghiệm và giá, kính bảo hộ, hóa chất, ethanol.",
                    en: "Red cabbage/beetroot, knife, board, pestle and mortar, 2 pipettes, test tubes and rack, safety glasses, chemicals, ethanol." } },
          { id: "eth", vi: "Ethanol dễ cháy", en: "Flammable ethanol", icon: "⚠️", src: "5.6:4.1", lead: { en: "warns of", vi: "cảnh báo" },
            note: { vi: "Làm cẩn thận, đọc mọi nhãn cảnh báo; ethanol dễ cháy.", en: "Be careful and read every hazard label; ethanol is flammable." } },
          { vi: "Cắt nhỏ và nghiền", en: "Cut up and crush", icon: "🔪", src: "5.6:5.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Cắt nhỏ nguyên liệu, cho một ít vào cối và nghiền.", en: "Cut up the plant material; put some in the mortar and crush it." } },
          { vi: "Thêm ethanol, nghiền tiếp", en: "Add ethanol, crush", icon: "💧", src: "5.6:5.1", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Dùng ống nhỏ giọt thêm ít ethanol, nghiền đến khi màu tiết ra.", en: "Add a little ethanol with a pipette; crush until the colour comes out." } },
          { vi: "Chuyển vào ống nghiệm", en: "Into a test tube", icon: "🧪", src: "5.6:5.2", lead: { en: "→ next", vi: "→ sau đó" },
            note: { vi: "Dùng ống nhỏ giọt khác chuyển chất lỏng sang ống nghiệm.", en: "Use a different pipette to move some liquid into a test tube." } },
          { vi: "Thử chất lỏng, lập bảng", en: "Test liquids, make a table", icon: "📋", src: "5.6:5.3", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Thử chất lỏng hằng ngày và hóa chất; lập bảng chất đã thử và màu thấy được.", en: "Test everyday liquids and lab chemicals; tabulate each one and its colour." } }
        ] }
      ] },
      { id: "lit", vi: "Quỳ", en: "Litmus", icon: "🟣", src: ["5.6:2", "5.6:3"], lead: { en: "include common", vi: "gồm loại quen là" },
        note: { vi: "**Quỳ (litmus)**: chất chỉ thị rất phổ biến. Bảng của sách cho màu quỳ trong năm chất.",
                en: "**Litmus** is a very common indicator. The book's table gives its colour in five substances." }, n: [
        { vi: "Giấy quỳ", en: "Litmus paper", icon: "📄", src: "5.6:2.0", lead: { en: "soaks", vi: "ngấm vào" },
          note: { vi: "Quỳ là thuốc nhuộm; giấy quỳ là giấy thấm ngâm trong dung dịch quỳ.", en: "Litmus is a dye; litmus paper is absorbent paper soaked in litmus solution." } },
        { vi: "Đỏ trong acid", en: "Red in acid", icon: "🔴", src: "5.6:3.0", lead: { en: "turns", vi: "hóa" },
          note: { vi: "Hydrochloric acid: đỏ; nước chanh: đỏ – đều là acid.", en: "Hydrochloric acid: red; lemon juice: red – both acids." } },
        { vi: "Xanh lam trong kiềm", en: "Blue in alkali", icon: "🔵", src: "5.6:3.1", lead: { en: "goes", vi: "chuyển" },
          note: { vi: "Sodium hydroxide, calcium hydroxide: xanh lam – kiềm.", en: "Sodium hydroxide and calcium hydroxide: blue – alkalis." } },
        { id: "neut", vi: "Tím khi trung tính", en: "Purple when neutral", icon: "🟣", src: ["5.6:2.1", "5.6:2.2", "5.6:3.2"], lead: { en: "stays", vi: "giữ màu" },
          note: { vi: "Chất **trung tính (neutral)**: không acid, không kiềm. Quỳ tím trong nước, vì nước trung tính.",
                  en: "A **neutral** substance is neither acid nor alkali. Litmus stays purple in water, as water is neutral." } }
      ] },
      { id: "uni", vi: "Chất chỉ thị vạn năng", en: "Universal indicator", icon: "🎨", src: ["5.6:6", "5.6:6.1"], lead: { en: "go further with", vi: "đi xa hơn với" },
        note: { vi: "**Chất chỉ thị vạn năng (universal indicator)**: hỗn hợp nhiều chỉ thị, cho biết acid hay kiềm mạnh đến mức nào.",
                en: "**Universal indicator** is a mixture of indicators, so it shows how acidic or alkaline a substance is." }, n: [
        { vi: "Chỉ thị đơn giản", en: "Simple indicators", icon: "📉", src: "5.6:6.0", lead: { en: "says more than", vi: "cho biết hơn" },
          note: { vi: "Quỳ và chỉ thị đơn giản chỉ cho biết chất là acid hay kiềm.", en: "Litmus and simple indicators only show if a substance is acid or alkali." } },
        { vi: "Đỏ, vàng, lục, lam, tím", en: "Red to purple colours", icon: "🌈", src: "5.6:6.2", lead: { en: "turns", vi: "đổi thành" },
          note: { vi: "Acid mạnh đỏ; acid yếu vàng; trung tính xanh lục; kiềm yếu xanh lam; kiềm mạnh tím.",
                  en: "Strong acid red; weak acid yellow; neutral green; weak alkali blue; strong alkali purple." } },
        { vi: "Dải giấy chỉ thị", en: "Indicator paper strips", icon: "🎞️", src: "5.6:6.3", lead: { en: "comes as", vi: "có dạng" },
          note: { vi: "Dải giấy ngâm dung dịch chỉ thị vạn năng, phơi khô rồi nhúng vào chất lỏng.", en: "Paper strips soaked in universal indicator, dried, then dipped into liquids." } },
        { vi: "Một tính chất hóa học", en: "A chemical property", icon: "🧬", src: "5.6:6.4", lead: { en: "measures", vi: "đo" },
          note: { vi: "Độ acid hay kiềm của một chất là một tính chất hóa học của nó.", en: "How acidic or alkaline a substance is, is one of its chemical properties." } },
        { vi: "Đo pH các chất", en: "Measuring pH", icon: "🔬", src: "5.6:8", lead: { en: "is used in", vi: "được dùng khi" },
          note: { vi: "Thực hành: đo pH các chất lỏng bằng chất chỉ thị vạn năng.", en: "Practical: measure the pH of different liquids with universal indicator." }, n: [
          { vi: "Giấy chỉ thị, ống nghiệm", en: "Papers, tubes, glasses", icon: "🧰", src: "5.6:8.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "Giấy chỉ thị vạn năng, các chất lỏng, ống nghiệm và giá, kính bảo hộ.", en: "Universal indicator papers, liquids, test tubes and a rack, safety glasses." } },
          { vi: "Đọc nhãn, tránh đổ", en: "Read labels, no spills", icon: "⚠️", src: "5.6:8.1", lead: { en: "stays safe if", vi: "an toàn nếu" },
            note: { vi: "Đọc nhãn cảnh báo, cẩn thận không đổ lên da, biết phải làm gì nếu đổ.", en: "Read hazard labels, don't spill on your skin, know what to do if you spill." } },
          { vi: "Thử rồi ghi màu, pH", en: "Test, record colour, pH", icon: "📝", src: "5.6:8.2", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Đeo kính; rót ít chất lỏng vào ống sạch; thử bằng chỉ thị vạn năng; ghi màu và pH.", en: "Goggles on; pour a little liquid into a clean tube; test with universal indicator; record colour and pH." } },
          { vi: "Ghi loại chất lỏng", en: "Name each liquid's type", icon: "🏷️", src: "5.6:8.3", lead: { en: "→ finally", vi: "→ cuối cùng" },
            note: { vi: "Ghi acid mạnh/yếu, trung tính, kiềm mạnh/yếu.", en: "Record strongly or weakly acidic, neutral, strongly or weakly alkaline." } },
          { vi: "Nước chanh pH 2, xà phòng 9", en: "Lemon pH 2, soap pH 9", icon: "🍋", src: "5.6:8.4", lead: { en: "finds", vi: "thấy" },
            note: { vi: "Bảng mẫu: nước chanh pH 2 – acid mạnh; nước muối xanh lục; xà phòng pH 9 – kiềm yếu; nước soda vàng, pH 4.",
                    en: "Sample table: lemon juice pH 2 – strong acid; salt water green; soap solution pH 9 – weak alkali; soda water yellow, pH 4." } }
        ] }
      ] },
      { id: "ph", vi: "Thang pH", en: "pH scale", icon: "📏", src: ["5.6:7", "5.6:7.0"], lead: { en: "measure on the", vi: "đo trên" },
        note: { vi: "Độ mạnh của acid, kiềm đo trên **thang pH (pH scale)** từ 0 đến 14; chỉ thị vạn năng cho biết pH.",
                en: "The strength of acids and alkalis is measured on the **pH scale**, 0 to 14; universal indicator shows the pH." }, n: [
        { id: "nph", vi: "Trung tính: pH 7", en: "Neutral at pH 7", icon: "🟢", src: "5.6:7.1", lead: { en: "centres on", vi: "lấy mốc" },
          note: { vi: "pH 7 là trung tính.", en: "pH 7 is neutral." } },
        { vi: "Acid: dưới 7", en: "Acids below 7", icon: "⬇️", src: "5.6:7.1", lead: { en: "puts", vi: "xếp" },
          note: { vi: "pH càng nhỏ, chất càng acid.", en: "The lower the pH, the more acidic." } },
        { vi: "Kiềm: trên 7", en: "Alkalis above 7", icon: "⬆️", src: "5.6:7.1", lead: { en: "places", vi: "đặt" },
          note: { vi: "pH càng lớn, chất càng kiềm.", en: "The higher the pH, the more alkaline." } },
        { vi: "Acid mạnh 1 đến kiềm mạnh 13", en: "Strong acid 1 to alkali 13", icon: "📊", src: "5.6:7.2", lead: { en: "ranges from", vi: "trải từ" },
          note: { vi: "Ví dụ: acid mạnh pH 1, acid yếu pH 4, trung tính pH 7, kiềm yếu pH 10, kiềm mạnh pH 13.",
                  en: "Examples: strong acid pH 1, weak acid pH 4, neutral pH 7, weak alkali pH 10, strong alkali pH 13." } }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { vi: "Mọi kim loại đều có từ tính", en: "All metals are magnetic", icon: "🧲", lead: { en: "wrongly say", vi: "nói sai rằng" },
        note: { vi: "Sai: nam châm chỉ hút sắt, thép, niken, coban.", en: "Wrong: a magnet attracts only iron, steel, nickel and cobalt." } },
      { id: "tcold", vi: "Kim loại lạnh hơn", en: "Metal is colder", icon: "🥶", lead: { en: "wrongly think", vi: "nghĩ nhầm rằng" },
        note: { vi: "Kim loại không lạnh hơn: nó dẫn nhiệt ra khỏi tay nên ta thấy lạnh.", en: "Metal is not colder: it conducts heat away from your hand, so it feels cold." } },
      { vi: "Kiềm thì an toàn", en: "Alkalis are safe", icon: "🧼", lead: { en: "overlook that", vi: "bỏ qua rằng" },
        note: { vi: "Sai: kiềm mạnh cũng ăn mòn, hòa tan da như acid mạnh.", en: "Wrong: strong alkalis are corrosive too and dissolve skin like strong acids." } },
      { vi: "pH cao là acid", en: "High pH means acid", icon: "📏", lead: { en: "misread", vi: "đọc nhầm" },
        note: { vi: "Ngược lại: pH dưới 7 là acid, trên 7 là kiềm.", en: "The other way round: below pH 7 is acid, above 7 is alkali." } }
    ] }
  ] },
  links: [
    { a: "ins", b: "condh", vi: "≠", en: "≠" },
    { a: "circ", b: "conde", vi: "kiểm tra", en: "tests" },
    { a: "tcold", b: "condh", vi: "do", en: "is due to" },
    { a: "slide", b: "mall", vi: "giải thích", en: "explains" },
    { a: "steel", b: "non", vi: "chứa một", en: "contains a" },
    { a: "magsep", b: "mag", vi: "dựa vào", en: "relies on" },
    { a: "evsalt", b: "evap", vi: "dùng lại", en: "uses again" },
    { a: "corr", b: "symc", vi: "có kí hiệu", en: "is marked as" },
    { a: "eth", b: "flam", vi: "là", en: "is" },
    { a: "cab", b: "lit", vi: "giống như", en: "works like" },
    { a: "uni", b: "ph", vi: "cho biết", en: "shows" },
    { a: "neut", b: "nph", vi: "=", en: "=" },
    { a: "opp", b: "ph", vi: "đo trên", en: "measured on" },
    { a: "wire", b: "cu", vi: "làm từ", en: "is made of" }
  ]
});
