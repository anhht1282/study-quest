// 🧠 Concept map — Unit 4 Grouping and identifying organisms (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 4, full: true,
  // Only pure class activities (getting-started chats, partner lists, discussions, peer talk, photos for notebooks),
  // questions with no new fact, and "by the end you should…" lines
  skip: [
    "4.1:0.0", "4.1:0.1", "4.1:1.2", "4.1:2.2", "4.1:9.4",
    "4.2:5.2", "4.2:6.2", "4.2:11.1", "4.2:11.2",
    "4.3:1.1", "4.3:1.2", "4.3:9.2",
    "4.4:0.1", "4.4:8.1", "4.4:8.2", "4.4:8.3",
    "4.5:0.1", "4.5:4.1", "4.5:6.2", "4.5:8.2", "4.5:8.3"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    life: { extra: [{ type: "group", icon: "7️⃣", en: "The seven characteristics, one by one", vi: "Bảy đặc trưng, từng cái một", fig: "4.1:1",
      of: ["nut", "growth", "move", "sens", "exc", "repro", "resp"], steps: [0, 1, 1, 2, 3, 3, 4], take: ["energy", "growth", "move", "sens", "repro"] }] },
    car: { fig: "4.1:9", steps: [0, 2, 3, 4] },
    parts: { fig: "4.2:4", steps: [0, 2, null] },
    rep: { fig: "4.2:8", steps: [1, 2, 3, 4, null] },
    test: { fig: "4.3:5", steps: [0, 1] },
    cross: { fig: "4.3:7", steps: [0, 1] },
    tree: { fig: "4.4:4", steps: [0, 1, 4] },
    pair: { fig: "4.4:6", wide: true, steps: [0, 0, 3, 4] },
    learners: { fig: "4.5:4", steps: [1, 2, 3, null, null] },
    male: { fig: "4.5:5" }
  },
  root: { vi: "Phân loại sinh vật", en: "Grouping organisms", icon: "🔎",
    note: { vi: "Sinh vật có gì chung, virus có sống không, loài là gì, và cách dùng, viết **khóa (key)** để gọi tên sinh vật.",
            en: "What living things share, whether viruses are alive, what a species is, and how to use and write **keys**." },
    n: [
    // ───────────── 4.1 Characteristics of living organisms ─────────────
    { id: "life", vi: "Đặc trưng sự sống", en: "Living organisms", icon: "🌱", sec: "4.1",
      note: { vi: "Vật sống gọi là **sinh vật (organism)**. Mọi sinh vật có 7 đặc trưng làm chúng khác vật không sống.",
              en: "Living things are called **organisms**. All organisms share 7 characteristics that make them different from non-living things." }, n: [
      { id: "seven", vi: "Bảy đặc trưng", en: "Seven characteristics", icon: "7️⃣", src: ["4.1:1", "4.1:1.0"], lead: { en: "share", vi: "có chung" },
        note: { vi: "Dinh dưỡng, sinh trưởng, vận động, cảm ứng, bài tiết, sinh sản, hô hấp.",
                en: "Nutrition, growth, movement, sensitivity, excretion, reproduction, respiration." }, n: [
        { vi: "Gia đình gấu Bắc Cực", en: "A polar bear family", icon: "🐻‍❄️", src: "4.1:1.1", lead: { en: "are all shown by", vi: "đều thấy ở" },
          note: { vi: "Sách minh hoạ cả bảy đặc trưng trên một bức ảnh gia đình gấu Bắc Cực bên một cái cây.",
                  en: "The book shows all seven on one photo of a polar bear family next to a tree." } },
        { vi: "Cây: không thở, không tim", en: "Plants: no breath, no heart", icon: "🌳", src: "4.1:0", lead: { en: "fit even", vi: "đúng cả với" },
          note: { vi: "Ở người, xem còn thở, còn tim đập. Nhưng cây không thở, không có tim mà vẫn sống: hãy xét bảy đặc trưng.",
                  en: "For a person you can check breathing or a heartbeat. But plants do not breathe or have hearts, yet they are alive: use the seven characteristics." } }
      ] },
      { id: "energy", vi: "Thức ăn và năng lượng", en: "Food and energy", icon: "🔋", lead: { en: "use", vi: "sử dụng" },
        note: { vi: "Sinh vật lấy thức ăn, phân giải nó để lấy năng lượng và thải bỏ chất thải.",
                en: "Organisms take in food, break it down for energy and get rid of the waste." }, n: [
        { id: "nut", vi: "Dinh dưỡng", en: "Nutrition", icon: "🍽️", src: "4.1:2", lead: { en: "come in by", vi: "được lấy vào nhờ" },
          note: { vi: "**Dinh dưỡng (nutrition)**: sinh vật lấy thức ăn vào cơ thể.", en: "**Nutrition**: organisms take in food." }, n: [
          { vi: "Quang hợp", en: "Photosynthesis", icon: "🌿", src: "4.1:2.0", lead: { en: "in plants uses", vi: "ở cây nhờ" },
            note: { vi: "Thực vật lấy dinh dưỡng bằng **quang hợp (photosynthesis)**.", en: "Plants feed by **photosynthesis**." } },
          { vi: "Ăn thịt", en: "Eating meat", icon: "🥩", src: "4.1:2.1", lead: { en: "in bears means", vi: "ở gấu là" },
            note: { vi: "Gấu lấy dinh dưỡng bằng cách ăn thịt.", en: "Bears get their nutrition by eating meat." } }
        ] },
        { id: "resp", vi: "Hô hấp", en: "Respiration", icon: "🔥", src: "4.1:8", lead: { en: "is released by", vi: "giải phóng nhờ" },
          note: { vi: "**Hô hấp (respiration)**: thức ăn được phân giải bên trong tế bào để cung cấp năng lượng.",
                  en: "**Respiration**: food is broken down inside cells to provide energy." }, n: [
          { vi: "Một phần thức ăn", en: "Some of the food eaten", icon: "🍞", src: "4.1:8.0", lead: { en: "breaks down", vi: "phân giải" },
            note: { vi: "Mọi sinh vật phân giải một phần thức ăn ăn vào để lấy năng lượng.", en: "All organisms break down some of the food they eat to provide energy." } },
          { vi: "Bên trong tế bào", en: "Inside cells", icon: "🧫", src: "4.1:8.1", lead: { en: "happens", vi: "diễn ra" },
            note: { vi: "Quá trình này xảy ra bên trong tế bào và được gọi là hô hấp.", en: "This happens inside cells, in a process called respiration." } }
        ] },
        { id: "exc", vi: "Bài tiết", en: "Excretion", icon: "🚽", src: "4.1:6", lead: { en: "leave waste for", vi: "để lại chất thải" },
          note: { vi: "**Bài tiết (excretion)**: sinh vật thải bỏ chất thải, ví dụ carbon dioxide.",
                  en: "**Excretion**: organisms get rid of waste materials, such as carbon dioxide." }, n: [
          { vi: "Mọi sinh vật", en: "All organisms", icon: "✅", src: "4.1:6.0", lead: { en: "is done by", vi: "có ở" },
            note: { vi: "Mọi sinh vật đều bài tiết các chất thải.", en: "All living organisms excrete waste substances." } },
          { vi: "CO₂ khi thở ra", en: "CO₂ breathed out", icon: "💨", src: "4.1:6.1", lead: { en: "removes", vi: "thải ra" },
            note: { vi: "Động vật thải carbon dioxide khi thở ra.", en: "Animals excrete carbon dioxide when they breathe out." } }
        ] }
      ] },
      { id: "growth", vi: "Sinh trưởng", en: "Growth", icon: "📏", src: "4.1:3", lead: { en: "get bigger by", vi: "lớn lên nhờ" },
        note: { vi: "**Sinh trưởng (growth)**: mọi sinh vật đều lớn lên.", en: "**Growth**: all living organisms grow." }, n: [
        { vi: "Cây non và con non", en: "Young plants and animals", icon: "🌱", src: "4.1:3.0", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Cây non và con non to dần lên: đó là sinh trưởng.", en: "Young plants and animals get bigger: this is growth." } },
        { vi: "Gấu con và cái cây", en: "Bear cubs and the tree", icon: "🐻", src: "4.1:3.1", lead: { en: "is shown by", vi: "thể hiện qua" },
          note: { vi: "Trong ảnh, gấu con và cái cây đều đang lớn.", en: "In the photo, the bear cubs and the tree are both growing." } }
      ] },
      { id: "move", vi: "Vận động", en: "Movement", icon: "🏃", src: "4.1:4", lead: { en: "change shape by", vi: "đổi dáng nhờ" },
        note: { vi: "**Vận động (movement)**: sinh vật cử động, thay đổi hình dạng và vị trí cơ thể.",
                en: "**Movement**: organisms can move, changing the shape and position of their bodies." }, n: [
        { vi: "Hình dạng và vị trí", en: "Shape and position", icon: "🔄", src: "4.1:4.0", lead: { en: "changes", vi: "thay đổi" },
          note: { vi: "Hầu hết sinh vật có thể thay đổi hình dạng và vị trí cơ thể.", en: "Most living organisms can change the shape and position of their bodies." } },
        { vi: "Gấu mẹ và gấu con", en: "Mother bear and cubs", icon: "🐾", src: "4.1:4.1", lead: { en: "is shown by", vi: "thể hiện qua" },
          note: { vi: "Trong ảnh, gấu mẹ và gấu con có thể di chuyển.", en: "In the photo, the mother bear and the cubs can move." } }
      ] },
      { id: "sens", vi: "Cảm ứng", en: "Sensitivity", icon: "👂", src: "4.1:5", lead: { en: "sense changes by", vi: "nhận biết nhờ" },
        note: { vi: "**Cảm ứng (sensitivity)**: sinh vật nhận biết được những thay đổi quanh chúng.",
                en: "**Sensitivity**: organisms are sensitive to changes going on around them." }, n: [
        { vi: "Môi trường quanh mình", en: "Their surroundings", icon: "🌍", src: "4.1:5.0", lead: { en: "notices", vi: "cảm nhận" },
          note: { vi: "Gấu Bắc Cực cảm nhận được những điều trong môi trường quanh nó.", en: "Polar bears can sense things in their environment." } },
        { vi: "Mùi thịt", en: "The smell of meat", icon: "👃", src: "4.1:5.1", lead: { en: "lets bears sense", vi: "giúp gấu ngửi" },
          note: { vi: "Ví dụ: bằng mũi, gấu ngửi thấy mùi thịt.", en: "For example, with their nose bears can sense the smell of meat." } }
      ] },
      { id: "repro", vi: "Sinh sản", en: "Reproduction", icon: "🐣", src: "4.1:7", lead: { en: "make young by", vi: "sinh con nhờ" },
        note: { vi: "**Sinh sản (reproduction)**: sinh vật sinh ra con non cùng loại với mình.",
                en: "**Reproduction**: organisms produce young of the same kind." }, n: [
        { vi: "Sinh vật cùng loại", en: "The same kind", icon: "👶", src: "4.1:7.0", lead: { en: "makes more of", vi: "tạo thêm" },
          note: { vi: "Sinh vật sinh sản để tạo thêm những sinh vật cùng loại.", en: "Organisms reproduce to make more of the same kind of organism." } },
        { vi: "Gấu mẹ sinh gấu con", en: "Mother bear's cubs", icon: "🐻", src: "4.1:7.1", lead: { en: "is shown by", vi: "thể hiện qua" },
          note: { vi: "Trong ảnh, gấu mẹ đã sinh ra các gấu con.", en: "In the photo, the mother bear has produced the cubs." } }
      ] },
      { id: "car", vi: "Ô tô có sống?", en: "Is a car alive?", icon: "🚗", src: "4.1:9", lead: { en: "are unlike", vi: "khác với" },
        note: { vi: "Hoạt động 4.1.1: so sánh ô tô với sinh vật, tìm điểm giống và điểm khác.",
                en: "Activity 4.1.1: compare a car with living organisms – the similarities and the differences." }, n: [
        { vi: "Nhiên liệu và oxygen", en: "Fuel and oxygen", icon: "⛽", src: "4.1:9.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Ô tô dùng nhiên liệu và oxygen.", en: "Cars use fuel and oxygen." }, n: [
          { vi: "Năng lượng để chạy", en: "Energy to move", icon: "⚡", src: "4.1:9.1", lead: { en: "provide", vi: "cung cấp" },
            note: { vi: "Trong động cơ, nhiên liệu và oxygen cung cấp năng lượng làm xe chuyển động.",
                    en: "Inside the engine, the fuel and oxygen provide energy to make the car move." } }
        ] },
        { id: "exhaust", vi: "Khí thải có CO₂", en: "Exhaust with CO₂", icon: "💨", src: "4.1:9.2", lead: { en: "gives off", vi: "thải ra" },
          note: { vi: "Động cơ tạo khí thải, trong đó có carbon dioxide, thoát ra ở ống xả.",
                  en: "The engine produces waste gases, including carbon dioxide, given off in the exhaust." } },
        { id: "carsens", vi: "Cảm biến ánh sáng", en: "Light sensors", icon: "💡", src: "4.1:9.3", lead: { en: "may have", vi: "có thể có" },
          note: { vi: "Một số xe có cảm biến: nhận ra khi trời tối và tự bật đèn.", en: "Some cars have sensors: they sense when it is dark and turn the lights on automatically." } },
        { vi: "Lớn lên hay sinh con", en: "Growth or young", icon: "✖️", lead: { en: "never shows", vi: "không bao giờ có" },
          note: { vi: "Ô tô không bao giờ lớn lên hay sinh ra ô tô con: nó không phải sinh vật.",
                  en: "A car never grows and never produces young cars: it is not an organism." } }
      ] }
    ] },

    // ───────────── 4.2 Viruses ─────────────
    { id: "virus", vi: "Virus", en: "Viruses", icon: "🦠", sec: "4.2", src: "4.2:0",
      note: { vi: "**Virus (viruses)** rất, rất nhỏ: nhỏ hơn nhiều so với một tế bào của em.",
              en: "**Viruses** are very, very small – much smaller than one of your cells." }, n: [
      { id: "tiny", vi: "Nhỏ hơn một tế bào", en: "Smaller than a cell", icon: "🤏", src: "4.2:0.2", lead: { en: "are much", vi: "nhỏ đến mức" },
        note: { vi: "Gần như không thể hình dung nổi virus nhỏ đến mức nào.", en: "It is almost impossible to imagine just how small a virus is." }, n: [
        { vi: "Kính hiển vi ở trường", en: "A school microscope", icon: "🔬", src: "4.2:0.0", lead: { en: "are invisible in", vi: "không thấy qua" },
          note: { vi: "Kính hiển vi em dùng ở trường không nhìn thấy được virus.", en: "You cannot see a virus with the kind of microscope you use in school." } },
        { id: "em", vi: "Kính hiển vi điện tử", en: "Electron microscope", icon: "🔭", src: ["4.2:1", "4.2:0.1"], lead: { en: "are seen with", vi: "chỉ thấy qua" },
          note: { vi: "Phải dùng **kính hiển vi điện tử (electron microscope)**: ảnh chụp cho thấy virus to gấp 100 000 lần thật.",
                  en: "You need an **electron microscope**: its photos show viruses 100 000 times bigger than they really are." }, n: [
          { vi: "Nhà khoa học ở Jakarta", en: "A scientist in Jakarta", icon: "👩‍🔬", src: "4.2:1.0", lead: { en: "is used by", vi: "được dùng bởi" },
            note: { vi: "Ảnh trong sách: một nhà khoa học ở Jakarta (Indonesia) đang dùng kính hiển vi điện tử.",
                    en: "Photo in the book: a scientist in Jakarta, Indonesia, using an electron microscope." } },
          { vi: "Hình trên màn hình", en: "A picture on a screen", icon: "🖥️", src: "4.2:1.1", lead: { en: "makes", vi: "tạo ra" },
            note: { vi: "Kính là khối máy màu xám; nó tạo ra hình ảnh trên màn hình trước mặt nhà khoa học.",
                    en: "The microscope is the grey object; it produces a picture on the screen in front of the scientist." } }
        ] }
      ] },
      { id: "notcell", vi: "Không cấu tạo tế bào", en: "Not made of cells", icon: "🚫", src: "4.2:2", lead: { en: "are", vi: "thì" },
        note: { vi: "Virus không có cấu tạo tế bào.", en: "Viruses are not made of cells." }, n: [
        { vi: "Màng tế bào, tế bào chất", en: "Membrane or cytoplasm", icon: "🫥", src: "4.2:2.1", lead: { en: "have no", vi: "không có" },
          note: { vi: "Virus không có bộ phận nào của tế bào như màng tế bào và tế bào chất.",
                  en: "A virus has none of the cell parts such as a cell membrane and cytoplasm." } }
      ] },
      { id: "parts", vi: "Các phần của virus", en: "Parts of a virus", icon: "🧩", lead: { en: "are built from", vi: "gồm các phần" },
        note: { vi: "Vỏ protein có gai ở ngoài, sợi RNA ở trong.", en: "A protein coat with pegs outside, RNA threads inside." }, n: [
        { id: "coat", vi: "Vỏ protein", en: "Protein coat", icon: "🛡️", src: ["4.2:3", "4.2:3.0", "4.2:2.0"], lead: { en: "have outside", vi: "bên ngoài có" },
          note: { vi: "Lớp vỏ ngoài làm bằng **protein**; trong ảnh nó là lớp màu xanh lam – lục.",
                  en: "The outer coat is made of **protein**; in the photo it is the blue-green outer layer." }, n: [
          { id: "pegs", vi: "Các gai nhỏ", en: "Little pegs", icon: "📍", src: ["4.2:3.1", "4.2:7.2"], lead: { en: "carries", vi: "mang" },
            note: { vi: "Gai nhỏ trên vỏ giúp virus bám vào một tế bào rồi chui vào bên trong.",
                    en: "Little pegs on the coat help the virus stick onto a cell and then get inside it." } }
        ] },
        { id: "rna", vi: "Sợi RNA", en: "RNA threads", icon: "🧬", src: ["4.2:4", "4.2:4.0"], lead: { en: "have inside", vi: "bên trong có" },
          note: { vi: "Bên trong vỏ là **RNA**; trong ảnh, phần màu cam bên trong chứa RNA.",
                  en: "Inside the coat is **RNA**; in the photo, the orange part inside contains RNA." }, n: [
          { vi: "Chỉ dẫn mã hoá", en: "Coded instructions", icon: "📜", src: "4.2:4.1", lead: { en: "hold", vi: "chứa" },
            note: { vi: "RNA gồm những sợi nhỏ mang bộ chỉ dẫn mã hoá để làm ra thêm virus.",
                    en: "The RNA is made of little threads with a set of coded instructions for making more viruses." } }
        ] },
        { vi: "Mô hình virus", en: "A virus model", icon: "🧸", src: ["4.2:5", "4.2:5.0", "4.2:5.1"], lead: { en: "are modelled in", vi: "mô phỏng bằng" },
          note: { vi: "Dùng đất nặn, mẩu giấy, đinh ghim: làm vỏ protein, vài sợi RNA bên trong và vài cái gai trên vỏ.",
                  en: "Use modelling clay, torn paper and push pins: make a protein coat, RNA threads inside and pegs on the coat." } }
      ] },
      { id: "rep", vi: "Sự nhân lên", en: "Replication", icon: "🔁", src: "4.2:8", lead: { en: "multiply by", vi: "nhân lên nhờ" },
        note: { vi: "**Sự nhân lên (replication)**: virus buộc tế bào sao chép RNA của nó để tạo rất nhiều virus mới.",
                en: "**Replication**: the virus forces the cell to copy its RNA and make many new viruses." }, n: [
        { vi: "Một tế bào sống", en: "A living cell", icon: "🏠", src: "4.2:6", lead: { en: "needs", vi: "cần" },
          note: { vi: "Tự mình virus không làm được gì; nó phải vào trong một tế bào sống mới tạo được bản sao.",
                  en: "Viruses cannot do anything on their own; they must get inside a living cell to make copies of themselves." } },
        { vi: "Virus vỡ ra", en: "The virus bursts open", icon: "💥", src: "4.2:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Vào trong tế bào, mỗi virus vỡ ra.", en: "Inside the cell, each virus bursts open." } },
        { vi: "Tế bào chép RNA", en: "The cell copies the RNA", icon: "📠", src: "4.2:8.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Virus buộc tế bào sao chép chỉ dẫn trên RNA của nó và làm ra nhiều virus mới.",
                  en: "The virus forces the cell to copy the instructions on its RNA and make many new viruses." } },
        { vi: "Tế bào chết, virus thoát", en: "Cell dies, viruses escape", icon: "☠️", src: "4.2:8.2", lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Tế bào chết; virus mới thoát ra, sẵn sàng lây sang các tế bào khác.",
                  en: "This kills the cell; the new viruses burst out of the dying cell, ready to infect more cells." } },
        { vi: "Con vật bị ốm", en: "The animal feels ill", icon: "🤒", src: "4.2:8.3", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Vì vậy con vật có tế bào bị nhiễm sẽ thấy ốm.", en: "This makes the animal whose cells are infected feel ill." } }
      ] },
      { id: "kinds", vi: "Hàng nghìn loại", en: "Thousands of kinds", icon: "🔢", src: "4.2:9.2", lead: { en: "come in", vi: "có tới" },
        note: { vi: "Virus cúm chỉ là một trong hàng nghìn loại virus mà ta biết.", en: "Flu viruses are just one of thousands of different kinds of virus we know about." }, n: [
        { id: "flu", vi: "Virus cúm H3N2", en: "Flu virus H3N2", icon: "🤧", src: ["4.2:7.0", "4.2:9", "4.2:9.0"], lead: { en: "include", vi: "gồm" },
          note: { vi: "Virus **cúm (influenza)** H3N2 (màu nâu trong ảnh) gây một kiểu cúm rất khó chịu và nguy hiểm.",
                  en: "H3N2 **influenza** viruses (brown in the photo) cause a very unpleasant and dangerous kind of flu." }, n: [
          { vi: "Chim, người, loài thú", en: "Birds, humans, mammals", icon: "🐦", src: "4.2:7", lead: { en: "invades cells of", vi: "xâm nhập tế bào" },
            note: { vi: "H3N2 xâm nhập tế bào của chim, người và các loài thú khác.", en: "H3N2 invades the cells of birds, humans and other mammals." } },
          { vi: "Đường mũi", en: "Through the nose", icon: "👃", src: "4.2:7.1", lead: { en: "enters the body", vi: "vào cơ thể qua" },
            note: { vi: "Virus vào cơ thể qua mũi khi ta hít vào.", en: "The viruses get into your body by going up your nose when you breathe in." } },
          { vi: "Một triệu người chết, 1968–69", en: "A million deaths, 1968–69", icon: "⚰️", src: "4.2:9.1", lead: { en: "caused", vi: "đã gây ra" },
            note: { vi: "Năm 1968–1969, virus này làm chết khoảng một triệu người.", en: "In 1968–1969 these viruses killed approximately one million people." } }
        ] },
        { id: "covid", vi: "SARS-CoV-2", en: "SARS-CoV-2", icon: "😷", src: ["4.2:10", "4.2:10.1"], lead: { en: "added in 2019", vi: "thêm năm 2019" },
          note: { vi: "Virus mới năm 2019, gây **Covid-19** (bệnh do virus corona 2019), lan khắp thế giới; giống virus gây cúm, cảm lạnh.",
                  en: "A new virus in 2019 that causes **Covid-19** ('coronavirus disease 2019') and spread worldwide; similar to flu and cold viruses." }, n: [
          { vi: "Một loài thú hoang", en: "A wild animal", icon: "🦇", src: "4.2:10.0", lead: { en: "likely came from", vi: "có lẽ đến từ" },
            note: { vi: "Chưa biết chính xác nó từ đâu; nhà khoa học cho rằng nó hình thành ở thú hoang rồi lây sang người.",
                    en: "Nobody knows exactly where it came from; scientists think it developed in a wild animal, then spread to humans." } },
          { vi: "Gai protein", en: "Spike proteins", icon: "🔴", src: "4.2:10.3", lead: { en: "attaches with", vi: "bám nhờ" },
            note: { vi: "Phần màu đỏ bên ngoài là **gai protein (spike proteins)**: giúp virus bám vào tế bào và chui vào trong.",
                    en: "The red bits outside are **spike proteins**: they help the virus attach to cells and get inside." } },
          { vi: "Từ nhẹ đến nguy hiểm", en: "Mild to deadly illness", icon: "🌡️", src: "4.2:10.2", lead: { en: "causes", vi: "gây bệnh" },
            note: { vi: "Nhiều người nhiễm mà không ốm hoặc chỉ nhẹ; ở một số người lại gây bệnh nguy hiểm, thậm chí tử vong.",
                    en: "Many people have no or mild symptoms; in some it causes dangerous illness and even death." } },
          { vi: "Vaccine và thuốc", en: "Vaccines and drugs", icon: "💉", src: "4.2:10.4", lead: { en: "is fought with", vi: "được chống bằng" },
            note: { vi: "Nhà khoa học sẽ làm việc nhiều năm để tìm cách phòng bệnh, gồm tiêm vaccine, và thuốc chữa Covid-19.",
                    en: "Scientists will work for many years on prevention, including vaccination, and on drugs to treat Covid-19." } }
        ] },
        { vi: "Một kiểu tế bào riêng", en: "One kind of cell each", icon: "🎯", src: "4.2:9.3", lead: { en: "each infect", vi: "mỗi loại nhiễm" },
          note: { vi: "Mỗi loại virus nhiễm một kiểu tế bào riêng; có loại nhiễm tế bào thực vật.",
                  en: "Each kind of virus infects a particular kind of cell; some viruses infect plant cells." } }
      ] },
      { id: "alive", vi: "Sống hay không?", en: "Alive or not?", icon: "❓", src: ["4.2:11", "4.2:11.0"], lead: { en: "are debated as", vi: "gây tranh luận:" },
        note: { vi: "Hoạt động 4.2.1: một số nhà khoa học coi virus là sinh vật sống, số khác cho rằng không.",
                en: "Activity 4.2.1: some scientists consider viruses living organisms; others think they are not." }, n: [
        { id: "nolife", vi: "Không ăn, không lớn, không đi", en: "Don't feed, grow or move", icon: "🛑", src: ["4.2:6.0", "4.2:6.1"], lead: { en: "no, because they", vi: "không, vì chúng" },
          note: { vi: "Virus không hô hấp, không ăn, không bài tiết, không lớn; không có cảm ứng và không di chuyển.",
                  en: "Viruses do not respire, feed, excrete or grow; they are not sensitive and cannot move." } },
        { vi: "Tự sao chép trong tế bào", en: "Copy themselves in cells", icon: "📑", lead: { en: "yes, since they", vi: "có, vì chúng" },
          note: { vi: "Ở bên trong một tế bào sống, virus tạo ra được rất nhiều bản sao của mình.",
                  en: "Inside a living cell, a virus can make many copies of itself." } }
      ] }
    ] },

    // ───────────── 4.3 What is a species? ─────────────
    { id: "spe", vi: "Loài", en: "Species", icon: "🐘", sec: "4.3", src: ["4.3:0", "4.3:0.0"],
      note: { vi: "Nhà khoa học xếp sinh vật thành từng loại; mỗi loại sinh vật là một **loài (species)**.",
              en: "Scientists group organisms into different kinds; each kind of organism is a **species**." }, n: [
      { id: "birds", vi: "Hai con chim giống nhau", en: "Two similar birds", icon: "🐦", src: ["4.3:0.1", "4.3:0.2"], lead: { en: "pose a puzzle:", vi: "đặt câu đố:" },
        note: { vi: "Hai con chim trong vườn trông khá giống nhưng không hoàn toàn như nhau: cùng loài hay hai loài?",
                en: "Two birds in your garden look quite similar but not exactly the same: one species or two?" } },
      { id: "eleph", vi: "Voi Ấn Độ ≠ voi châu Phi", en: "Indian ≠ African elephant", icon: "🐘", src: ["4.3:1", "4.3:1.0"], lead: { en: "include", vi: "gồm có" },
        note: { vi: "Hoạt động 4.3.1: hai con voi trong ảnh thuộc hai loài khác nhau; tìm điểm giống và khác nhìn thấy được.",
                en: "Activity 4.3.1: the two elephants belong to two different species; find the similarities and differences you can see." } },
      { id: "look", vi: "Trông giống nhau", en: "Look similar to each other", icon: "👀", src: ["4.3:9", "4.3:9.0"], lead: { en: "usually", vi: "thường" },
        note: { vi: "Sinh vật cùng loài thường trông giống (similar) nhau; chúng trông khác (different) sinh vật loài khác.",
                en: "Organisms of one species usually look similar to one another; they look different from other species." } },
      { id: "var", vi: "Biến dị", en: "Variation", icon: "🎨", src: ["4.3:2", "4.3:2.2"], lead: { en: "show", vi: "có" },
        note: { vi: "Cùng loài có chung đặc điểm nhưng không **giống hệt nhau (identical)**: khác biệt giữa các cá thể là **biến dị (variation)**.",
                en: "Members of a species share characteristics but are not all **identical**: differences between individuals are **variation**." }, n: [
        { vi: "Không giống hệt nhau", en: "Not all identical", icon: "👯", src: "4.3:2", lead: { en: "=", vi: "=" },
          note: { vi: "Biến dị nghĩa là các cá thể cùng loài không giống hệt nhau.", en: "Variation means members of a species are not all identical." } },
        { vi: "Ngà thẳng hơn", en: "Straighter tusks", icon: "🦷", src: "4.3:2.0", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Có con voi Ấn Độ có ngà thẳng hơn những con khác.", en: "Some Indian elephants have straighter tusks than others." } },
        { vi: "Đốm hồng trên da", en: "Pink skin markings", icon: "🩷", src: "4.3:2.1", lead: { en: "shows in", vi: "hiện ở" },
          note: { vi: "Các đốm hồng trên da voi nằm ở những chỗ khác nhau.", en: "Their pink skin markings are in different places." } },
        { vi: "Khó phân biệt loài", en: "Hard to tell species", icon: "🤔", src: "4.3:3.0", lead: { en: "can make it", vi: "có thể khiến" },
          note: { vi: "Do biến dị, đôi khi khó quyết định hai sinh vật có cùng loài không.",
                  en: "Because of variation, it can be difficult to decide whether two organisms belong to the same species." } }
      ] },
      { id: "test", vi: "Thử sinh sản", en: "Breeding test", icon: "💞", src: ["4.3:3", "4.3:3.1", "4.3:10.4"], lead: { en: "are confirmed by", vi: "xác nhận bằng" },
        note: { vi: "Để chắc chắn, nhà khoa học tìm hiểu xem hai sinh vật có sinh sản được với nhau không.",
                en: "To be sure, scientists find out whether the organisms can reproduce with one another." }, n: [
        { id: "own", vi: "Chỉ với cùng loài", en: "Only with own species", icon: "🐘", src: ["4.3:4", "4.3:4.0"], lead: { en: "finds breeding", vi: "thấy sinh sản" },
          note: { vi: "Mỗi loài chỉ sinh sản với cùng loài: voi Ấn Độ chỉ với voi Ấn Độ, không với voi châu Phi.",
                  en: "Each species reproduces only with its own: Indian elephants only with Indian elephants, not African ones." } },
        { id: "offs", vi: "Con sinh ra", en: "Offspring", icon: "👶", lead: { en: "looks at the", vi: "xét" },
          note: { vi: "**Con (offspring)**: con non do bố mẹ sinh ra.", en: "**Offspring**: the children (young) of the parents." }, n: [
          { vi: "Loài của bố mẹ", en: "The parents' species", icon: "👪", src: "4.3:4.1", lead: { en: "belong to", vi: "thuộc" },
            note: { vi: "Con thuộc cùng loài với bố mẹ chúng.", en: "Offspring belong to the same species as their parents." } },
          { id: "fert", vi: "Hữu thụ", en: "Fertile", icon: "✅", src: ["4.3:5", "4.3:5.0"], lead: { en: "must be", vi: "phải" },
            note: { vi: "**Hữu thụ (fertile)**: lớn lên, con cũng sinh ra con của chúng được.",
                    en: "**Fertile**: the offspring can also produce offspring of their own." } }
        ] }
      ] },
      { id: "cross", vi: "Lai khác loài", en: "Breeding across species", icon: "🔀", src: ["4.3:6", "4.3:6.0"], lead: { en: "rarely allow", vi: "hiếm khi có" },
        note: { vi: "Sinh vật khác loài thường không sinh sản với nhau; rất hiếm khi có.",
                en: "Organisms of different species cannot usually reproduce together; very rarely they do." }, n: [
        { vi: "Chung chuồng ở vườn thú", en: "A shared zoo enclosure", icon: "🏛️", src: "4.3:6.1", lead: { en: "happens in", vi: "xảy ra ở" },
          note: { vi: "Đôi khi xảy ra trong vườn thú, khi hai con vật khác loài bị nhốt chung một chuồng.",
                  en: "This sometimes happens in a zoo, when two animals of different species share an enclosure." } },
        { id: "liger", vi: "Sư hổ", en: "Liger", icon: "🦁", src: ["4.3:7", "4.3:7.0", "4.3:7.1"], lead: { en: "can produce a", vi: "có thể tạo ra" },
          note: { vi: "Sư tử đực + hổ cái ở vườn thú (khi không có bạn cùng loài) → sư hổ: con vật khỏe mạnh.",
                  en: "Male lion + female tiger in a zoo (only with no mate of their own species) → ligers: healthy animals." }, n: [
          { id: "infert", vi: "Bất thụ", en: "Infertile", icon: "❌", src: ["4.3:7.2", "4.3:8.1"], lead: { en: "is", vi: "thì" },
            note: { vi: "Sư hổ không thể sinh sản, không thể có con: chúng **bất thụ (infertile)**.",
                    en: "Ligers cannot reproduce or have offspring: they are **infertile**." } },
          { vi: "Sư tử, hổ: hai loài", en: "Lions, tigers: two species", icon: "🐯", src: "4.3:9.1", lead: { en: "→ so", vi: "→ vậy" },
            note: { vi: "Dù đôi khi sinh được sư hổ, sư tử và hổ vẫn là hai loài vì sư hổ bất thụ.",
                    en: "Even though they sometimes produce ligers, lions and tigers are two species because ligers are infertile." } }
        ] }
      ] },
      { id: "def", vi: "Sinh sản + con hữu thụ", en: "Breed + fertile young", icon: "📖", src: ["4.3:8", "4.3:8.0"], lead: { en: "=", vi: "=" },
        note: { vi: "Loài là nhóm sinh vật sinh sản được với nhau để tạo ra con hữu thụ. Hai điều kiện: sinh sản được, và con hữu thụ.",
                en: "A species is a group of organisms that can reproduce together to produce fertile offspring. Two conditions: they breed, and the young are fertile." } },
      { id: "spec", vi: "So sánh mẫu vật", en: "Comparing specimens", icon: "🔍", src: ["4.3:10", "4.3:10.0", "4.3:10.1"], lead: { en: "are studied as", vi: "nghiên cứu qua" },
        note: { vi: "**Mẫu vật (specimen)**: vật mẫu của sinh vật. Lấy mẫu vật của hai loài giống nhau, quan sát thật kĩ.",
                en: "**Specimens** are samples of organisms. Take specimens of two similar species and look very carefully." }, n: [
        { vi: "5 điểm giống, 2 điểm khác", en: "5 similarities, 2 differences", icon: "📝", src: "4.3:10.3", lead: { en: "lists", vi: "liệt kê" },
          note: { vi: "Ghi ra năm điểm giống, và ít nhất hai điểm khác giữa hai loài.", en: "Write down five similarities and at least two differences between the two species." } },
        { vi: "Rửa tay sau đó", en: "Washing hands after", icon: "🧼", src: "4.3:10.2", lead: { en: "needs", vi: "cần" },
          note: { vi: "An toàn: nếu cầm sinh vật sống, phải rửa tay cẩn thận sau đó.", en: "Safety: if you handle live organisms, wash your hands carefully afterwards." } }
      ] }
    ] },

    // ───────────── 4.4 Using keys ─────────────
    { id: "keys", vi: "Dùng khóa", en: "Using keys", icon: "🗝️", sec: "4.4", src: "4.4:0",
      note: { vi: "Nhà sinh học thường muốn nhận biết (gọi tên) sinh vật tìm được; xem hình không phải lúc nào cũng được.",
              en: "Biologists often want to identify an organism they have found; looking for pictures does not always work." }, n: [
      { id: "find", vi: "Gọi tên côn trùng lạ", en: "Naming a new insect", icon: "🐞", src: "4.4:0.0", lead: { en: "help with", vi: "giúp" },
        note: { vi: "Khởi động: em tìm thấy một con côn trùng chưa từng thấy và muốn biết tên nó.",
                en: "Getting started: you have found an insect you have never seen before and want to know its name." }, n: [
        { vi: "Hình trong sách, internet", en: "Pictures in books or online", icon: "📚", src: "4.4:0.2", lead: { en: "can start with", vi: "bắt đầu bằng" },
          note: { vi: "Xem hình trong sách tham khảo hoặc trên internet: có thể tìm được hình kèm tên sinh vật.",
                  en: "Look at pictures in a reference book or online: you may find a picture with the organism's name." } }
      ] },
      { id: "key", vi: "Chuỗi câu hỏi", en: "A chain of questions", icon: "❔", src: "4.4:1", lead: { en: "follow", vi: "đi theo" },
        note: { vi: "**Khóa phân loại (key)**: một bộ câu hỏi về sinh vật.", en: "A **key** is a set of questions about the organism." }, n: [
        { vi: "Câu hỏi tiếp theo", en: "The next question", icon: "➡️", src: "4.4:1.0", lead: { en: "answer leads to", vi: "đáp án dẫn tới" },
          note: { vi: "Câu trả lời cho mỗi câu hỏi đưa em tới một câu hỏi khác.", en: "The answer to each question takes you to another question." } },
        { vi: "Tên sinh vật", en: "The organism's name", icon: "🏷️", src: "4.4:1.1", lead: { en: "ends at", vi: "kết thúc ở" },
          note: { vi: "Làm lần lượt qua các câu hỏi cho đến khi tới tên của sinh vật.", en: "Work through all the questions until you arrive at the name of the organism." } }
      ] },
      { id: "dich", vi: "Lưỡng phân", en: "Dichotomous", icon: "✌️", lead: { en: "are often", vi: "thường là" },
        note: { vi: "Khóa trong sách là khóa **lưỡng phân (dichotomous)**.", en: "The key in the book is a **dichotomous** key." }, n: [
        { vi: "Chia làm hai nhánh", en: "Branching into two", icon: "🌿", src: "4.4:2", lead: { en: "=", vi: "=" },
          note: { vi: "Lưỡng phân nghĩa là “chia làm hai nhánh”.", en: "Dichotomous means 'branching into two'." } },
        { vi: "Hai lựa chọn mỗi bước", en: "Two choices each step", icon: "⚖️", src: "4.4:2.0", lead: { en: "gives", vi: "cho" },
          note: { vi: "Mỗi câu hỏi chỉ có hai lựa chọn, nên mỗi bước chia làm hai nhánh.", en: "Each question has only two choices, so each step branches into two." } },
        { vi: "Cả con vật thật", en: "The whole animal", icon: "🐛", src: "4.4:2.1", lead: { en: "assumes you see", vi: "giả sử em thấy" },
          note: { vi: "Khi dùng khóa, hãy hình dung em có cả con vật thật để quan sát, không chỉ tấm hình.",
                  en: "When using a key, imagine you have the whole animal to look at, not just a picture." } }
      ] },
      { id: "tree", vi: "Khóa sơ đồ", en: "Diagram key", icon: "🌳", lead: { en: "can be drawn as", vi: "có thể vẽ thành" },
        note: { vi: "Khóa vẽ thành sơ đồ, có đường nối và câu trả lời có/không.", en: "A key drawn as a diagram, with lines and yes/no answers." }, n: [
        { vi: "Năm con vật nhỏ", en: "Five small animals", icon: "🐾", src: "4.4:3", lead: { en: "identifies", vi: "nhận biết" },
          note: { vi: "Ví dụ trong sách: cua, giun đất, chuồn chuồn, sên, ruồi nhà.", en: "The book's example: crab, earthworm, dragonfly, slug, housefly." } },
        { vi: "Có chân không?", en: "Does it have legs?", icon: "🦵", src: "4.4:3.0", lead: { en: "asks first", vi: "hỏi đầu tiên" },
          note: { vi: "Câu hỏi đầu tiên của khóa: Có chân không?", en: "The first question of the key: Does it have legs?" }, n: [
          { vi: "Có chân: cua, chuồn, ruồi", en: "Legs: crab, dragonfly, fly", icon: "🦀", src: "4.4:3.1", lead: { en: "→ yes", vi: "→ có" },
            note: { vi: "Hơn sáu chân? có → cua. Không → Có bốn cánh? có → chuồn chuồn, không → ruồi nhà.",
                    en: "More than six legs? yes → crab. If not → Four wings? yes → dragonfly, no → housefly." } },
          { vi: "Không chân: giun, sên", en: "No legs: earthworm, slug", icon: "🐌", src: "4.4:3.2", lead: { en: "→ no", vi: "→ không" },
            note: { vi: "Thân có gồm các đốt vòng không? có → giun đất, không → sên.", en: "Is its body made up of rings? yes → earthworm, no → slug." } }
        ] },
        { id: "howto", vi: "Cách dùng khóa", en: "How to use it", icon: "👣", src: "4.4:4", lead: { en: "is used by", vi: "dùng bằng cách" },
          note: { vi: "Chọn một sinh vật, bắt đầu từ câu trên cùng, trả lời có/không rồi đi theo đường nối.",
                  en: "Choose one organism, start at the top, answer yes or no and follow the line." }, n: [
          { vi: "Chọn một sinh vật", en: "Choose one organism", icon: "☝️", src: "4.4:4.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Chọn một sinh vật em muốn nhận biết.", en: "Choose one organism you want to identify." } },
          { vi: "Trả lời có hay không", en: "Answer yes or no", icon: "✔️", src: "4.4:4.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Bắt đầu ở đầu khóa, trả lời câu hỏi thứ nhất – có hay không?", en: "Starting at the top of the key, answer the first question – yes or no?" } },
          { vi: "Theo đường nối tới tên", en: "Follow the line to the name", icon: "〰️", src: "4.4:4.2", lead: { en: "→ until", vi: "→ cho đến" },
            note: { vi: "Đi theo đường nối tới câu tiếp theo; cứ tiếp tục cho đến khi tới tên sinh vật.",
                    en: "Follow the line to the next question; keep going until you arrive at the organism's name." } }
        ] }
      ] },
      { id: "pair", vi: "Cặp nhận định", en: "Paired statements", icon: "📋", src: ["4.4:5", "4.4:5.0"], lead: { en: "can also be", vi: "cũng có thể là" },
        note: { vi: "Cùng khóa đó viết kiểu khác: thay cho câu hỏi là một cặp nhận định để chọn một.",
                en: "The same key set out differently: instead of a question, a pair of statements to choose from." }, n: [
        { vi: "Số, không phải mũi tên", en: "Numbers, not arrows", icon: "🔢", src: "4.4:5.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Thay cho mũi tên, một con số cho biết đi tới cặp nhận định nào tiếp theo.",
                  en: "Instead of arrows, a number tells you which pair of statements to go to next." } },
        { vi: "Bốn cặp, 1a đến 4b", en: "Four pairs, 1a to 4b", icon: "🗂️", src: "4.4:6", lead: { en: "has", vi: "có" },
          note: { vi: "Khóa kiểu cặp nhận định cho năm con vật có bốn cặp, từ 1a/1b đến 4a/4b.",
                  en: "The statement key for the five animals has four pairs, 1a/1b to 4a/4b." }, n: [
          { vi: "1: có chân hay không", en: "1: legs or no legs", icon: "🦵", src: "4.4:6.0", lead: { en: "starts with", vi: "bắt đầu bằng" },
            note: { vi: "1a có chân → đi tới 2; 1b không có chân → đi tới 3.", en: "1a it has legs → go to 2; 1b it does not have legs → go to 3." } },
          { vi: "2: sáu chân, hay cua", en: "2: six legs, or crab", icon: "🦀", src: "4.4:6.1", lead: { en: "→ with legs", vi: "→ có chân" },
            note: { vi: "2a có đúng sáu chân → đi tới 4; 2b có hơn sáu chân → cua.", en: "2a it has exactly six legs → go to 4; 2b it has more than six legs → crab." } },
          { vi: "3: đốt vòng? giun hay sên", en: "3: rings? worm or slug", icon: "🪱", src: "4.4:6.2", lead: { en: "→ no legs", vi: "→ không chân" },
            note: { vi: "3a thân gồm các đốt vòng → giun đất; 3b không → sên.", en: "3a its body is made up of rings → earthworm; 3b it is not → slug." } },
          { vi: "4: bốn cánh hay hai cánh", en: "4: four wings or two", icon: "🪰", src: "4.4:6.3", lead: { en: "→ six legs", vi: "→ sáu chân" },
            note: { vi: "4a có bốn cánh → chuồn chuồn; 4b có hai cánh → ruồi nhà.", en: "4a it has four wings → dragonfly; 4b it has two wings → housefly." } }
        ] },
        { vi: "Chuồn chuồn: 1a, 2a, 4a", en: "Dragonfly: 1a, 2a, 4a", icon: "🦋", src: "4.4:6", lead: { en: "guide a", vi: "dẫn" },
          note: { vi: "Chuồn chuồn đi qua các bước 1a → 2a → 4a.", en: "The dragonfly goes through steps 1a → 2a → 4a." } },
        { vi: "Giun đất: 1b, 3a", en: "Earthworm: 1b, 3a", icon: "🪱", src: "4.4:6.4", lead: { en: "also guide an", vi: "cũng dẫn" },
          note: { vi: "Giun đất: 1b (không chân) → 3a (thân có đốt vòng). Khóa lưỡng phân vì mỗi bước chỉ có hai lựa chọn.",
                  en: "Earthworm: 1b (no legs) → 3a (body made of rings). It is dichotomous because each step has only two choices." } }
      ] },
      { id: "fish", vi: "Nhận biết cá", en: "Identifying fish", icon: "🐠", src: ["4.4:7", "4.4:7.0"], lead: { en: "are practised on", vi: "luyện tập với" },
        note: { vi: "Thực hành: dùng khóa sơ đồ để nhận biết bốn loài cá A, B, C, D trong ảnh.",
                en: "Practical: use a diagram key to identify four species of fish A, B, C, D in photos." }, n: [
        { vi: "Sọc? Sọc đứng? Vây gai?", en: "Stripes? Vertical? Spines?", icon: "❓", src: "4.4:7.1", lead: { en: "asks", vi: "hỏi" },
          note: { vi: "Có sọc? không → cá mập sừng. Sọc đứng? không → cá ngựa vằn. Vây có gai? có → cá rồng, không → cá hề.",
                  en: "Stripes? no → horn shark. Vertical stripes? no → zebra fish. Spiny fins? yes → dragon fish, no → clown fish." } },
        { vi: "Từng con một, từ cá A", en: "One fish at a time, from A", icon: "☝️", src: ["4.4:7.2", "4.4:7.3"], lead: { en: "takes", vi: "xét" },
          note: { vi: "Mỗi lần một con, bắt đầu với cá A; đi từ đầu khóa tới tên cá, rồi làm tương tự với cá B…",
                  en: "One fish at a time, starting with A; work from the top to the fish's name, then do the same for B…" } },
        { vi: "Khóa cá kiểu cặp", en: "Statement key for fish", icon: "📝", src: ["4.4:8", "4.4:8.0"], lead: { en: "is rewritten as", vi: "viết lại thành" },
          note: { vi: "Viết lại theo kiểu cặp nhận định: 1a cá có sọc → đi tới 2; 1b không sọc → cá mập sừng. Kiểu nào dễ dùng hơn?",
                  en: "Rewrite as pairs: 1a the fish has stripes → go to 2; 1b no stripes → horn shark. Which style is easier to use?" } }
      ] },
      { id: "classes", vi: "Xếp lớp động vật", en: "Classifying animals", icon: "🦀", src: "4.4:9", lead: { en: "also help in", vi: "còn giúp" },
        note: { vi: "Khóa còn dùng để xếp sinh vật vào nhóm (classify), ví dụ xếp động vật vào lớp theo số chân.",
                en: "Keys can also classify organisms into groups, for example animals into classes by their legs." }, n: [
        { vi: "Côn trùng: 3 đôi chân", en: "Insects: 3 pairs of legs", icon: "🐜", src: "4.4:9.0", lead: { en: "sorts out first", vi: "tách ra trước" },
          note: { vi: "1a có ba đôi chân → lớp côn trùng (insects); 1b hơn ba đôi chân → đi tới 2.",
                  en: "1a has three pairs of legs → class insects; 1b has more than three pairs → go to 2." } },
        { vi: "Nhiều chân: đôi chân mỗi đốt", en: "Myriapods: legs per ring", icon: "🐛", src: "4.4:9.1", lead: { en: "→ next", vi: "→ tiếp" },
          note: { vi: "2a thân nhiều đốt, mỗi đốt một đôi chân → lớp nhiều chân (myriapods); 2b → đi tới 3.",
                  en: "2a body has many segments (rings), a pair of legs on each → class myriapods; 2b → go to 3." } },
        { vi: "Hình nhện: tám chân", en: "Arachnids: eight legs", icon: "🕷️", src: "4.4:9.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "3a có tám chân → lớp hình nhện (arachnids).", en: "3a has eight legs → class arachnids." } },
        { vi: "Giáp xác: hơn tám chân", en: "Crustacea: more than eight", icon: "🦞", src: "4.4:9.2", lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "3b có hơn tám chân → lớp giáp xác (crustacea).", en: "3b has more than eight legs → class crustacea." } }
      ] }
    ] },

    // ───────────── 4.5 Writing keys ─────────────
    { id: "write", vi: "Viết khóa", en: "Writing keys", icon: "✍️", sec: "4.5",
      note: { vi: "Tự viết khóa để người khác nhận biết sinh vật, rồi nhờ người dùng góp ý để sửa.",
              en: "Write your own key so others can identify organisms, then improve it with users' feedback." }, n: [
      { id: "goodq", vi: "Câu hỏi tốt", en: "Good key questions", icon: "✅", src: ["4.5:0", "4.5:0.0"], lead: { en: "need", vi: "cần" },
        note: { vi: "Bốn câu hỏi cho khóa cây: Cây cao? Hoa từ năm cánh? Lá xanh đậm? Mặt trên lá sẫm hơn mặt dưới? Hai câu không tốt.",
                en: "Four questions for a plant key: Tall? Five or more petals? Dark green leaves? Upper leaf surface darker? Two are not good." }, n: [
        { vi: "Mơ hồ: cao? xanh đậm?", en: "Vague: tall? dark green?", icon: "🌫️", src: "4.5:0.2", lead: { en: "avoid", vi: "tránh" },
          note: { vi: "“Cây có cao không?”, “Lá xanh đậm?”: mỗi người hiểu một khác, nên khó chọn.",
                  en: "'Is the plant tall?', 'Dark green leaves?': people judge these differently, so they are hard to choose between." } },
        { vi: "Rõ: số cánh, hai mặt lá", en: "Clear: petals, leaf sides", icon: "🌸", lead: { en: "prefer", vi: "ưu tiên" },
          note: { vi: "Đếm số cánh hoa, so hai mặt lá: ai kiểm tra cũng ra cùng một câu trả lời.",
                  en: "Counting petals or comparing two leaf surfaces: everyone who checks gets the same answer." } }
      ] },
      { id: "learners", vi: "Khóa cho bốn bạn", en: "Key to four learners", icon: "🧒", src: ["4.5:1", "4.5:1.0", "4.5:1.1"], lead: { en: "start with", vi: "bắt đầu với" },
        note: { vi: "Xây dựng khóa giúp người khác nhận ra bốn bạn trong ảnh: Deidre, Ben, Ari và Elsa.",
                en: "Construct a key to help someone identify four learners in photos: Deidre, Ben, Ari and Elsa." }, n: [
        { id: "split", vi: "Chia cả nhóm làm hai", en: "Split everyone in two", icon: "✂️", src: ["4.5:2", "4.5:2.0", "4.5:2.1"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Bước 1: chia các bạn thành hai nhóm, ví dụ nam và nữ. Câu đầu: “Bạn này có phải nữ không?”",
                  en: "Step 1: split the learners into two groups, e.g. male and female. First question: 'Is the learner female?'" } },
        { vi: "Chia một nhóm làm hai", en: "Split one group again", icon: "💇", src: ["4.5:3", "4.5:3.0", "4.5:3.1"], lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Bước 2: chỉ xét một nhóm, ví dụ các bạn nữ, và chia làm hai, ví dụ theo màu tóc.",
                  en: "Step 2: look at just one group, e.g. the female learners, and split it in two, e.g. by hair colour." } },
        { vi: "Lặp lại đến từng bạn", en: "Repeat until each is named", icon: "🔁", src: ["4.5:4", "4.5:4.0"], lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Bước 3: lặp lại bước 2 cho đến khi nhận biết được lần lượt từng bạn.", en: "Step 3: repeat Step 2 until you can identify each learner in turn." } },
        { id: "male", vi: "Sơ đồ: “Bạn là nam?”", en: "Diagram: 'Is it male?'", icon: "🌳", src: ["4.5:5", "4.5:5.0", "4.5:5.1"], lead: { en: "is drawn as", vi: "vẽ thành" },
          note: { vi: "Hoàn thành khóa: Có → Ben và Ari, Không → Deidre và Elsa; em viết câu hỏi còn trống ở mỗi nhánh.",
                  en: "Complete the key: Yes → Ben and Ari, No → Deidre and Elsa; you write the missing question on each branch." } },
        { vi: "Cặp nhận định 1a, 1b…", en: "Statements 1a, 1b…", icon: "📋", src: ["4.5:5.2", "4.5:5.3"], lead: { en: "is rewritten as", vi: "viết lại thành" },
          note: { vi: "Viết lại khóa theo kiểu cặp nhận định; dùng lại các cặp đặc điểm cũ hoặc thử những cặp khác.",
                  en: "Rewrite the key as pairs of statements; use the same pairs of features, or challenge yourself with different ones." } }
      ] },
      { id: "criteria", vi: "Một khóa tốt", en: "A good key", icon: "🏅", src: "4.5:6.1", lead: { en: "aim for", vi: "hướng tới" },
        note: { vi: "Bốn tiêu chí của một khóa tốt, dùng khi đánh giá khóa của bạn.", en: "Four marks of a good key, used to assess a partner's key." }, n: [
        { vi: "Cặp nhận định", en: "Pairs of statements", icon: "📋", lead: { en: "is made of", vi: "gồm" },
          note: { vi: "Khóa gồm các cặp nhận định để chọn.", en: "The key is made up of pairs of statements to choose from." } },
        { vi: "Dễ chọn mỗi lần", en: "Easy choices every time", icon: "👌", lead: { en: "gives", vi: "cho" },
          note: { vi: "Mỗi lần đều dễ chọn giữa hai nhận định.", en: "It is easy to choose between the statements each time." } },
        { vi: "Tối đa ba cặp", en: "Three pairs at most", icon: "3️⃣", lead: { en: "needs only", vi: "chỉ cần" },
          note: { vi: "Không quá ba cặp nhận định cho bốn bạn.", en: "No more than three pairs of statements for four learners." } },
        { vi: "Nhận ra đủ bốn bạn", en: "Name all four learners", icon: "🎯", lead: { en: "lets someone", vi: "giúp người khác" },
          note: { vi: "Khóa dùng được: người khác nhận ra đủ bốn bạn.", en: "The key works: someone can use it to identify the four learners." } },
        { vi: "Chấm điểm 0, 1, 2", en: "Peer marks of 0, 1 or 2", icon: "⭐", src: ["4.5:6", "4.5:6.0"], lead: { en: "is checked by", vi: "được chấm bằng" },
          note: { vi: "Đổi khóa với bạn: 2 điểm nếu rất tốt, 1 điểm nếu khá tốt, 0 điểm nếu rất kém hoặc không làm.",
                  en: "Swap keys with a partner: 2 marks if really well done, 1 if quite well, 0 if very badly or not at all." } }
      ] },
      { id: "cats", vi: "Khóa bốn loài mèo", en: "Key to four cats", icon: "🐆", src: "4.5:7", lead: { en: "practise on", vi: "luyện với" },
        note: { vi: "Thực hành: viết khóa nhận biết bốn loài mèo trong ảnh.", en: "Practical: write a key to identify four species of cat in photos." }, n: [
        { vi: "Mèo Pallas, báo, linh miêu, hổ", en: "Pallas, leopard, lynx, tiger", icon: "🐯", src: "4.5:7.0", lead: { en: "separates", vi: "phân biệt" },
          note: { vi: "Mèo Pallas (Pallas's cat), báo hoa mai (leopard), linh miêu (lynx), hổ (tiger).",
                  en: "Pallas's cat, leopard, lynx and tiger." } },
        { vi: "Kiểu khóa nào cũng được", en: "Either style of key", icon: "🔀", src: "4.5:7.1", lead: { en: "may use", vi: "có thể dùng" },
          note: { vi: "Dùng khóa sơ đồ hay khóa cặp nhận định đều được.", en: "You can use either a diagram key or paired statements." } },
        { id: "feedback", vi: "Góp ý của bạn", en: "A partner's feedback", icon: "💬", src: "4.5:8", lead: { en: "is improved by", vi: "được sửa nhờ" },
          note: { vi: "Đổi khóa với bạn, nhờ dùng thử, xin góp ý rồi sửa khóa cho dùng tốt hơn.",
                  en: "Swap keys with a partner, ask them to try it, ask for suggestions and change your key so it works better." }, n: [
          { vi: "Bạn dùng thử", en: "The partner tries it", icon: "🧪", src: "4.5:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Bạn thử dùng khóa: nó có dùng được không?", en: "Your partner tries out the key: does it work?" } },
          { vi: "Sửa theo gợi ý", en: "Change it using ideas", icon: "🔧", src: "4.5:8.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Xin bạn gợi ý, rồi dùng ý đó để sửa khóa cho dùng tốt hơn.", en: "Ask for suggestions and use their ideas to change your key so it works better." } }
        ] }
      ] },
      { id: "proj", vi: "Dự án về loài", en: "Species project", icon: "🌴", src: ["4.5:9", "4.5:9.0", "4.5:9.1"], lead: { en: "end with", vi: "kết thúc bằng" },
        note: { vi: "Nhà sinh học đôi khi bất đồng hai loại sinh vật cùng loài hay khác loài; điều này ảnh hưởng tới việc cứu sinh vật, bảo vệ môi trường sống.",
                en: "Biologists sometimes disagree whether two kinds are one species or two; this affects saving organisms or protecting habitats." }, n: [
        { id: "forest", vi: "200 hay 100 loài chim?", en: "200 or 100 bird species?", icon: "🐦", src: ["4.5:10", "4.5:10.1", "4.5:10.3"], lead: { en: "asks", vi: "hỏi" },
          note: { vi: "Một khu rừng mưa nhỏ: nhà sinh học này nói có 200 loài chim; người khác nói 100 “loài” trong đó không phải loài khác nhau.",
                  en: "A small rainforest: some biologists say 200 bird species live there; others say 100 of these 'species' are not different species." }, n: [
          { vi: "Trang trại, nhà máy cà phê", en: "Coffee farms and a factory", icon: "☕", src: "4.5:10.0", lead: { en: "is threatened by", vi: "bị đe doạ bởi" },
            note: { vi: "Nông dân muốn trồng cà phê; người buôn muốn xây nhà máy chế biến, đóng gói hạt cà phê.",
                    en: "Farmers want to plant coffee; traders want a factory to process and pack coffee beans." } },
          { vi: "Tuyệt chủng nếu chặt rừng", en: "Extinction if cut down", icon: "🪓", src: "4.5:10.2", lead: { en: "could lead to", vi: "có thể dẫn tới" },
            note: { vi: "Nếu chặt rừng, một số loài chim có thể bị tuyệt chủng.", en: "If the forest is cut down, some of these species may become extinct." } }
        ] },
        { id: "play", vi: "Một vở kịch ngắn", en: "A short play", icon: "🎭", src: ["4.5:9.2", "4.5:11"], lead: { en: "is shown in", vi: "thể hiện qua" },
          note: { vi: "Cả nhóm lên kế hoạch và diễn một cảnh ngắn với những người có quan điểm khác nhau.",
                  en: "The group plans and acts a short scene with people who have different viewpoints." }, n: [
          { vi: "Nhà sinh học 1 và 2", en: "Biologist 1 and 2", icon: "🧑‍🔬", src: ["4.5:11.0", "4.5:11.1"], lead: { en: "features", vi: "có vai" },
            note: { vi: "Người 1: chắc chắn có ít nhất 200 loài. Người 2: nhiều “loài” không phải loài khác nhau, nhưng có ít nhất 100.",
                    en: "Biologist 1: at least 200 species here. Biologist 2: many are not different species, but there are at least 100." } },
          { vi: "Người buôn và nông dân", en: "Trader and farmer", icon: "💰", src: "4.5:11.2", lead: { en: "adds", vi: "thêm vai" },
            note: { vi: "Người buôn: nhà máy sẽ thuê nhiều người. Nông dân: trồng cà phê kiếm được nhiều tiền.",
                    en: "Trader: a packing factory can employ many people. Farmer: coffee trees can make a lot of money." } },
          { vi: "Trẻ em, nhà bảo tồn", en: "Children, conservationists", icon: "🧒", src: "4.5:11.3", lead: { en: "may include", vi: "có thể thêm" },
            note: { vi: "Có thể thêm trẻ em thích chơi trong rừng, hoặc người của một tổ chức bảo tồn quốc tế.",
                    en: "You could add children who play in the forest, or someone from an international conservation organisation." } }
        ] }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { id: "tresp", vi: "Hô hấp ≠ thở", en: "Respiration ≠ breathing", icon: "🫁", lead: { en: "confuse", vi: "nhầm lẫn" },
        note: { vi: "Hô hấp là phân giải thức ăn trong tế bào; cây không thở bằng phổi mà vẫn hô hấp.",
                en: "Respiration is breaking down food in cells; plants do not breathe with lungs, yet they respire." } },
      { vi: "Virus không phải tế bào", en: "A virus is not a cell", icon: "🦠", lead: { en: "forget that", vi: "quên rằng" },
        note: { vi: "Virus không có màng tế bào, không có tế bào chất: nó không phải một tế bào rất nhỏ.",
                en: "A virus has no cell membrane and no cytoplasm: it is not a very small cell." } },
      { vi: "Con phải hữu thụ", en: "Young must be fertile", icon: "🐣", lead: { en: "overlook that", vi: "bỏ qua rằng" },
        note: { vi: "Sinh được con chưa đủ: con phải hữu thụ mới là cùng loài. Sư hổ thì không.",
                en: "Breeding is not enough: the young must be fertile for one species. Ligers are not." } }
    ] }
  ] },
  links: [
    { a: "exhaust", b: "exc", vi: "giống", en: "is like" },
    { a: "carsens", b: "sens", vi: "giống như", en: "works like" },
    { a: "nolife", b: "seven", vi: "thiếu phần lớn", en: "lacks most of" },
    { a: "rep", b: "rna", vi: "sao chép", en: "copies" },
    { a: "rep", b: "repro", vi: "≠", en: "≠" },
    { a: "flu", b: "pegs", vi: "bám vào tế bào nhờ", en: "sticks on with" },
    { a: "def", b: "repro", vi: "dựa trên", en: "is based on" },
    { a: "infert", b: "fert", vi: "≠", en: "≠" },
    { a: "tree", b: "pair", vi: "viết lại thành", en: "rewritten as" },
    { a: "split", b: "dich", vi: "chia đôi như", en: "splits in two like" },
    { a: "cats", b: "pair", vi: "có thể dùng", en: "can use" },
    { a: "proj", b: "spe", vi: "tranh cãi về", en: "argues about" },
    { a: "tresp", b: "resp", vi: "giải thích", en: "explains" }
  ]
});
