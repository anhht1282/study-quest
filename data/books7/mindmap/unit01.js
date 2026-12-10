// 🧠 Concept map — Unit 1 Cells (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 1, full: true,
  // Only pure class activities (models, card cut-outs, tables, peer marking, projects) or questions with no new fact
  skip: [
    "1.1:6.1", "1.1:6.2",
    "1.2:1.2", "1.2:2.2", "1.2:7.0", "1.2:7.1", "1.2:7.2", "1.2:8", "1.2:9",
    "1.3:0.2", "1.3:7.3", "1.3:8", "1.3:11",
    "1.4:1.1", "1.4:7.2", "1.4:9.1", "1.4:9.2"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    plant: { extra: [{ type: "group", icon: "🌿", en: "Inside a plant cell", vi: "Bên trong tế bào thực vật", fig: "1.1:5",
      of: ["wall", "mem", "cyto", "nuc", "vac", "chl", "mito"], steps: [0, 1, 2, 2, 3, 4, 5], take: ["common", "wall", "vac", "chl"] }] },
    micro: { fig: "1.1:7", steps: [1, 5, 2, 3, 4] },
    onion: { fig: "1.1:8", steps: [null, 0, 1, 3, 4, null] },
    animal: { extra: [{ type: "venn", icon: "⚖️", en: "Plant cell or animal cell?", vi: "Tế bào thực vật hay động vật?", fig: "1.2:2",
      a: { en: "Only plant cells", vi: "Chỉ tế bào thực vật" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only animal cells", vi: "Chỉ tế bào động vật" },
      onlyA: "nowall", shared: "same",
      none: { en: "Nothing extra: no cell wall, no chloroplasts, no large sap vacuole", vi: "Không có gì thêm: không thành tế bào, không lục lạp, không không bào lớn" },
      take: ["same", "nowall"] }] },
    cheek: { fig: "1.2:4" },
    neu: { fig: "1.3:5" }, cil: { fig: "1.3:7" }, rh: { fig: "1.3:9" },
    levels: { extra: [{ type: "ladder", icon: "🪜", en: "From cell to organism", vi: "Từ tế bào đến sinh vật",
      ladder: ["cellsin", "tis", "org", "sys", "orgm"], take: ["cellsin", "tis", "org", "sys", "orgm"] }] },
    leaf: { fig: "1.4:6" },
    history: { fig: "1.4:11", wide: true }
  },
  root: { vi: "Tế bào", en: "Cells", icon: "🔬",
    note: { vi: "Mọi sinh vật đều gồm **tế bào (cell)**.", en: "All living things are made of **cells**." },
    n: [
    // ───────────── 1.1 Plant cells ─────────────
    { id: "plant", vi: "Tế bào thực vật", en: "Plant cells", icon: "🌿", sec: "1.1", src: "1.1:0",
      note: { vi: "Mọi sinh vật đều được cấu tạo từ **tế bào (cell)**.", en: "All living organisms are made of **cells**." }, n: [
      { vi: "Những “chiếc hộp” nhỏ", en: "Tiny 'boxes'", icon: "📦", src: "1.1:0.0", lead: { en: "look like", vi: "trông như" },
        note: { vi: "Nhìn một phần của cây qua kính hiển vi: nó gồm rất nhiều “chiếc hộp” nhỏ – đó là tế bào.",
                en: "Look at part of a plant through a microscope: it is made of a huge number of tiny 'boxes' – the cells." }, n: [
        { vi: "Mắt thường không thấy", en: "Too small to see by eye", icon: "🙈", src: "1.1:0.1", lead: { en: "are", vi: "nhỏ đến mức" },
          note: { vi: "Tế bào nhỏ đến mức mắt thường không nhìn thấy.", en: "Cells are so small that you cannot see them with your eyes alone." }, n: [
          { vi: "Kính hiển vi phóng to", en: "A microscope to magnify", icon: "🔎", src: "1.1:0.2", lead: { en: "so we use", vi: "nên dùng" },
            note: { vi: "Kính hiển vi **phóng to (magnifies)** hình ảnh: tế bào trông lớn hơn nhiều so với thật.",
                    en: "The microscope **magnifies** the view: cells look much bigger than they really are." } }
        ] }
      ] },
      { id: "common", vi: "Mọi tế bào", en: "All cells", icon: "🤝", lead: { en: "share parts with", vi: "giống như" },
        note: { vi: "Tế bào thực vật và động vật đều có 4 bộ phận này.", en: "Plant and animal cells both have these 4 parts." }, n: [
        { id: "mem", vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.1:2", lead: { en: "are wrapped in", vi: "được bọc bởi" },
          note: { vi: "**Màng tế bào (cell membrane)** kiểm soát các chất đi vào và đi ra khỏi tế bào.",
                  en: "The **cell membrane** controls what goes into and out of the cell." }, n: [
          { vi: "Mọi tế bào", en: "Every cell", icon: "✅", src: "1.1:2.0", lead: { en: "is found in", vi: "có ở" },
            note: { vi: "Mọi tế bào đều có màng tế bào.", en: "All cells have a cell membrane." } },
          { vi: "Mỏng, mềm", en: "Thin and flexible", icon: "🫧", src: "1.1:2.1", lead: { en: "is", vi: "rất" },
            note: { vi: "Rất mỏng và mềm, giống lớp vỏ của bong bóng xà phòng.", en: "Very thin and flexible, like the skin of a soap bubble." } },
          { vi: "Sát trong thành tế bào", en: "Just inside the wall", icon: "📐", src: "1.1:2.2", lead: { en: "lies", vi: "nằm" },
            note: { vi: "Ở tế bào thực vật, màng nằm sát mặt trong của thành tế bào.", en: "In a plant cell it lies along the inner edge of the cell wall." } }
        ] },
        { id: "cyto", vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.1:3", lead: { en: "are filled with", vi: "chứa đầy" },
          note: { vi: "**Tế bào chất (cytoplasm)** giữ cho tế bào sống.", en: "**Cytoplasm** keeps the cell alive." }, n: [
          { vi: "Thạch trong", en: "Clear jelly", icon: "🍮", src: "1.1:3.0", lead: { en: "is like", vi: "giống như" },
            note: { vi: "Mọi tế bào đều có tế bào chất; nó giống thạch trong.", en: "All cells have cytoplasm; it is like clear jelly." } },
          { vi: "Phản ứng hoá học", en: "Chemical reactions", icon: "⚗️", src: "1.1:3.1", lead: { en: "hosts", vi: "là nơi diễn ra" },
            note: { vi: "Các phản ứng hoá học trong tế bào chất giữ cho tế bào sống.", en: "Chemical reactions inside the cytoplasm keep the cell alive." } }
        ] },
        { id: "nuc", vi: "Nhân", en: "Nucleus", icon: "🧠", src: ["1.1:3", "1.1:3.2"], lead: { en: "are run by", vi: "được chỉ huy bởi" },
          note: { vi: "**Nhân (nucleus)** điều khiển tế bào. Hầu hết tế bào đều có nhân.",
                  en: "The **nucleus** controls the cell. Most cells have a nucleus." } },
        { id: "mito", vi: "Ti thể", en: "Mitochondria", icon: "🔋", src: ["1.1:5", "1.1:5.2"], lead: { en: "get energy via", vi: "lấy năng lượng ở" },
          note: { vi: "**Ti thể (mitochondria)** giải phóng năng lượng từ thức ăn. Mọi tế bào thực vật đều có (số ít: **mitochondrion**).",
                  en: "**Mitochondria** release energy from food. All plant cells have them (singular: **mitochondrion**)." }, n: [
          { vi: "Năng lượng từ thức ăn", en: "Energy from food", icon: "⚡", lead: { en: "release", vi: "giải phóng" },
            note: { vi: "Ti thể giải phóng năng lượng từ thức ăn cho tế bào dùng.", en: "Mitochondria release energy from food for the cell to use." } }
        ] }
      ] },
      { id: "wall", vi: "Thành tế bào", en: "Cell wall", icon: "🧱", src: "1.1:1", lead: { en: "keep shape with", vi: "giữ hình nhờ" },
        note: { vi: "**Thành tế bào (cell wall)** giữ cho tế bào thực vật đúng hình dạng. Tế bào động vật không có.",
                en: "The **cell wall** keeps a plant cell in shape. Animal cells do not have one." }, n: [
        { vi: "Mọi tế bào thực vật", en: "Every plant cell", icon: "✅", src: "1.1:1.0", lead: { en: "is found in", vi: "có ở" },
          note: { vi: "Mọi tế bào thực vật đều có thành tế bào.", en: "Every plant cell has a cell wall." } },
        { vi: "Chắc, cứng", en: "Strong and stiff", icon: "💪", src: "1.1:1.1", lead: { en: "is", vi: "rất" },
          note: { vi: "Thành tế bào chắc và cứng.", en: "The cell wall is strong and stiff." } },
        { vi: "Cellulose", en: "Cellulose", icon: "🪵", src: "1.1:1.2", lead: { en: "is made of", vi: "làm bằng" },
          note: { vi: "Thành tế bào thực vật làm bằng chất **cellulose**.", en: "Plant cell walls are made of **cellulose**." } }
      ] },
      { id: "vac", vi: "Không bào", en: "Sap vacuole", icon: "💧", src: "1.1:4", lead: { en: "store sap in", vi: "chứa dịch trong" },
        note: { vi: "**Không bào (sap vacuole)**: một khoang lớn chứa dịch tế bào. Tế bào động vật không có.",
                en: "The **sap vacuole** is a large space filled with cell sap. Animal cells do not have one." }, n: [
        { vi: "Khoang chứa chất lỏng", en: "A fluid-filled space", icon: "🫙", src: "1.1:4.0", lead: { en: "=", vi: "=" },
          note: { vi: "Không bào là một khoang chứa đầy chất lỏng.", en: "The vacuole is a fluid-filled space." } },
        { vi: "Dịch tế bào", en: "Cell sap", icon: "🍬", src: "1.1:4.1", lead: { en: "holds", vi: "chứa" },
          note: { vi: "**Dịch tế bào (cell sap)**: dung dịch đường và chất khác hoà tan trong nước.",
                  en: "**Cell sap**: a solution of sugars and other substances dissolved in water." } }
      ] },
      { id: "chl", vi: "Lục lạp", en: "Chloroplast", icon: "🟢", src: "1.1:5", lead: { en: "make food in", vi: "tạo thức ăn ở" },
        note: { vi: "**Lục lạp (chloroplast)** là nơi cây tạo ra thức ăn. Tế bào động vật không có.",
                en: "**Chloroplasts** are where the plant makes food. Animal cells do not have them." }, n: [
        { vi: "Tế bào nhận nắng", en: "Sunlit plant cells", icon: "☀️", src: "1.1:5.0", lead: { en: "is found in", vi: "có ở" },
          note: { vi: "Tế bào thực vật ở nơi có ánh nắng thường có lục lạp.", en: "Plant cells in the sunlight often contain chloroplasts." } },
        { vi: "Diệp lục xanh", en: "Green chlorophyll", icon: "💚", src: "1.1:5.1", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Lục lạp màu xanh vì chứa chất màu xanh **diệp lục (chlorophyll)**.",
                  en: "Chloroplasts look green because they contain a green substance, **chlorophyll**." } }
      ] },
      { id: "micro", vi: "Kính hiển vi", en: "Microscope", icon: "🔬", src: "1.1:7", lead: { en: "are seen with", vi: "soi bằng" },
        note: { vi: "Nhà khoa học dùng **kính hiển vi (microscope)** để nhìn vật rất nhỏ.", en: "Scientists use a **microscope** to see very small things." }, n: [
        { vi: "Thị kính", en: "Eyepiece", icon: "👁️", src: "1.1:7.0", lead: { en: "is viewed via", vi: "nhìn qua" },
          note: { vi: "**Thị kính (eyepiece)**: chỗ mắt nhìn vào.", en: "The **eyepiece**: where you look in." } },
        { vi: "Ốc chỉnh thô, tinh", en: "Focussing knobs", icon: "🎛️", src: "1.1:7.0", lead: { en: "is focused with", vi: "chỉnh rõ bằng" },
          note: { vi: "**Ốc chỉnh thô và ốc chỉnh tinh (coarse and fine focussing knobs)**.", en: "**Coarse and fine focussing knobs**." } },
        { vi: "Ba vật kính", en: "Three objective lenses", icon: "🔭", src: "1.1:7.1", lead: { en: "magnifies with", vi: "phóng to bằng" },
          note: { vi: "Ba **vật kính (objective lens)**: nhỏ, vừa và lớn.", en: "Three **objective lenses**: low, medium and high power." } },
        { vi: "Bàn kính", en: "Stage", icon: "🟫", src: "1.1:7.2", lead: { en: "holds slides on", vi: "đặt tiêu bản lên" },
          note: { vi: "**Bàn kính (stage)** giữ tiêu bản.", en: "The **stage** holds the slide." } },
        { vi: "Gương", en: "Mirror", icon: "🪞", src: "1.1:7.2", lead: { en: "has underneath", vi: "có ở dưới" },
          note: { vi: "**Gương (mirror)** ở bên dưới bàn kính.", en: "The **mirror** is underneath the stage." } }
      ] },
      { id: "onion", vi: "Làm tiêu bản vảy hành", en: "Making an onion slide", icon: "🧅", src: "1.1:8", lead: { en: "are studied by", vi: "quan sát qua" },
        note: { vi: "Làm tiêu bản biểu bì vảy hành để xem tế bào thực vật.", en: "Make a slide of onion epidermis to look at plant cells." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "1.1:8.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Kính hiển vi, lam kính, **lamen (cover slip)**, miếng vảy hành, kẹp, dao nhỏ sắc, ống nhỏ giọt, nước.",
                  en: "Microscope, slide, **cover slip**, piece of onion bulb, forceps, small sharp knife, dropper pipette, water." } },
        { vi: "Cắt miếng 1 cm vuông", en: "Cut a 1 cm square", icon: "🔪", src: "1.1:8.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Cắt một miếng hành khoảng 1 cm vuông.", en: "Cut out a piece of onion about 1 cm square." } },
        { vi: "Nhỏ nước lên lam kính", en: "Water drop on the slide", icon: "💧", src: "1.1:8.2", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Nhỏ một giọt nước vào giữa lam kính sạch.", en: "Put a small drop of water in the middle of a clean slide." } },
        { vi: "Bóc lớp mỏng, trải phẳng", en: "Peel, spread flat", icon: "🩹", src: "1.1:8.3", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "Cẩn thận bóc lớp mỏng mặt trong miếng hành, đặt vào giọt nước, trải phẳng.",
                  en: "Carefully peel the thin layer from the inside of the onion, push it into the drop, spread it flat." } },
        { vi: "Hạ lamen", en: "Lower the cover slip", icon: "🫧", src: "1.1:8.4", lead: { en: "→ fourth", vi: "→ thứ tư" },
          note: { vi: "Hạ lamen nhẹ nhàng, tránh bọt khí – lamen rất dễ vỡ.", en: "Lower the cover slip gently, without trapping air bubbles – cover slips break easily." } },
        { vi: "Soi và vẽ tế bào hành", en: "Looking at the onion slide", icon: "👀", src: "1.1:9", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Đặt tiêu bản lên kính hiển vi, chỉnh cho rõ rồi vẽ tế bào.", en: "Put the slide on the microscope, focus it and draw the cells." }, n: [
          { vi: "Vật kính nhỏ nhất", en: "Smallest lens first", icon: "1️⃣", src: "1.1:9.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Xoay cho vật kính nhỏ nhất nằm trên lỗ của bàn kính.", en: "Turn the lenses until the smallest one is over the hole in the stage." } },
          { vi: "Miếng hành trên lỗ", en: "Onion over the hole", icon: "🎯", src: "1.1:9.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Đặt lam kính lên bàn kính, miếng hành nằm trên lỗ.", en: "Put the slide on the stage with the onion over the hole." } },
          { vi: "Chỉnh rõ: đưa vật kính xa", en: "Focus: move lens away", icon: "🎛️", src: "1.1:9.2", lead: { en: "→ third", vi: "→ thứ ba" },
            note: { vi: "Nhìn qua thị kính, vặn ốc từ từ đưa vật kính ra xa lam kính; dừng khi thấy rõ.",
                    en: "Look down the eyepiece, slowly turn the knob to move the lens away from the slide; stop when in focus." } },
          { vi: "Vẽ: tế bào không xanh", en: "Draw: cells not green", icon: "✏️", src: "1.1:9.3", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Vẽ vài tế bào. Sách hỏi vì sao không xanh: vảy hành không có lục lạp.",
                    en: "Draw some cells. The book asks why they are not green: onion scale cells have no chloroplasts." } }
        ] }
      ] },
      { vi: "Làm mô hình tế bào", en: "Making a cell model", icon: "🧸", src: ["1.1:6", "1.1:6.0"], lead: { en: "are modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Làm mô hình tế bào thực vật (hộp, túi nước, đậu/nho, màng bọc, đất nặn…) rồi đánh giá điểm mạnh và **hạn chế (limitations)**.",
                en: "Build a plant cell model (boxes, bags of water, peas/grapes, food wrap, modelling material…) and judge its strengths and **limitations**." } }
    ] },

    // ───────────── 1.2 Animal cells ─────────────
    { id: "animal", vi: "Tế bào động vật", en: "Animal cells", icon: "🐾", sec: "1.2", src: "1.2:0",
      note: { vi: "Mọi động vật đều gồm tế bào – cơ thể em cũng vậy.", en: "All animals are made of cells – and so is your body." }, n: [
      { vi: "Cơ thể em", en: "Your body", icon: "🧍", lead: { en: "make up", vi: "tạo nên" },
        note: { vi: "Cơ thể em được tạo nên từ tế bào.", en: "Your body is made of cells." }, n: [
        { vi: "Một động vật: chính em!", en: "An animal: you!", icon: "🐒", src: "1.2:0.0", lead: { en: "is the body of", vi: "là cơ thể của" },
          note: { vi: "Em là một động vật, nên cơ thể em gồm tế bào.", en: "You are an animal, so your body is made of cells." } },
        { vi: "Vô số tế bào, chưa ai đếm", en: "Too many cells to count", icon: "❓", src: "1.2:0.1", lead: { en: "has", vi: "có" },
          note: { vi: "Không ai biết chính xác một người có bao nhiêu tế bào.", en: "No one knows exactly how many cells there are in a person." }, n: [
          { vi: "Khoảng 100 nghìn tỉ tế bào", en: "About 100 trillion cells", icon: "🔢", src: "1.2:0.2", lead: { en: "are estimated at", vi: "ước tính khoảng" },
            note: { vi: "Một ước tính: khoảng 100 nghìn tỉ tế bào = 100 000 000 000 000.", en: "One estimate: about 100 trillion cells = 100 000 000 000 000." } }
        ] }
      ] },
      { id: "same", vi: "Tế bào giống thực vật", en: "A cell like a plant cell", icon: "🤝", src: ["1.2:1", "1.2:1.1"], lead: { en: "each is", vi: "mỗi cái là" },
        note: { vi: "Giống tế bào thực vật: có màng tế bào, tế bào chất, nhân (và ti thể). Tế bào thực vật cũng có đủ các bộ phận này.",
                en: "Like plant cells: a cell membrane, cytoplasm, a nucleus (and mitochondria). Plant cells have all of these too." }, n: [
        { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.2:1.0", lead: { en: "is wrapped in", vi: "được bọc bởi" },
          note: { vi: "Nhãn trên sơ đồ tế bào động vật: **màng tế bào (cell membrane)**.", en: "Labelled on the animal cell diagram: **cell membrane**." } },
        { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.2:1.0", lead: { en: "is filled with", vi: "chứa đầy" },
          note: { vi: "Nhãn trên sơ đồ: **tế bào chất (cytoplasm)**.", en: "Labelled on the diagram: **cytoplasm**." } },
        { vi: "Ti thể", en: "Mitochondrion", icon: "🔋", src: "1.2:1.0", lead: { en: "gets energy via", vi: "lấy năng lượng ở" },
          note: { vi: "Nhãn trên sơ đồ: **ti thể (mitochondrion)**.", en: "Labelled on the diagram: **mitochondrion**." } },
        { vi: "Nhân", en: "Nucleus", icon: "🧠", src: "1.2:1.0", lead: { en: "is run by", vi: "được chỉ huy bởi" },
          note: { vi: "Nhãn trên sơ đồ: **nhân (nucleus)**.", en: "Labelled on the diagram: **nucleus**." } }
      ] },
      { id: "nowall", vi: "Bộ phận chỉ thực vật có", en: "Plant-only parts", icon: "🚫", src: ["1.2:2", "1.2:2.0"], lead: { en: "lack the", vi: "thiếu các" },
        note: { vi: "So hai sơ đồ: tế bào động vật thiếu ba bộ phận của tế bào thực vật.", en: "Compare the diagrams: the animal cell lacks three plant cell parts." }, n: [
        { vi: "Thành tế bào", en: "Cell wall", icon: "🧱", src: "1.2:2.0", lead: { en: "include a stiff", vi: "gồm lớp cứng là" },
          note: { vi: "Tế bào động vật không có **thành tế bào (cell wall)**.", en: "An animal cell has no **cell wall**." } },
        { vi: "Lục lạp", en: "Chloroplasts", icon: "🟢", src: "1.2:2.0", lead: { en: "include green", vi: "gồm phần xanh là" },
          note: { vi: "Tế bào động vật không có **lục lạp (chloroplast)**.", en: "An animal cell has no **chloroplasts**." } },
        { vi: "Không bào lớn", en: "Large sap vacuole", icon: "💧", src: "1.2:2.0", lead: { en: "include a", vi: "gồm một" },
          note: { vi: "Không có **không bào (sap vacuole)** lớn chứa dịch tế bào.", en: "No large **sap vacuole** with cell sap." } }
      ] },
      { id: "tell", vi: "Tìm 3 bộ phận của thực vật", en: "Looking for 3 plant parts", icon: "⚖️", src: ["1.2:2.1", "1.2:7"], lead: { en: "are told by", vi: "được nhận ra nhờ" },
        note: { vi: "Tìm xem hình có thành tế bào, lục lạp, không bào lớn không. Có → tế bào thực vật; không → tế bào động vật.",
                en: "Look for a cell wall, chloroplasts, a large vacuole. There → a plant cell; not there → an animal cell." } },
      { id: "cheek", vi: "Soi tế bào má", en: "Looking at cheek cells", icon: "🧪", src: ["1.2:3", "1.2:3.0"], lead: { en: "are seen by", vi: "quan sát qua" },
        note: { vi: "Thí nghiệm: soi tế bào má (tế bào động vật) qua kính hiển vi – luyện dùng dụng cụ an toàn.",
                en: "Experiment: look at cheek cells (animal cells) through a microscope – practice using equipment safely." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "1.2:3.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Kính hiển vi, lam kính, lamen, **tăm bông (cotton bud)**, **xanh methylen (methylene blue)**, ống nhỏ giọt.",
                  en: "Microscope, slide, cover slip, **cotton bud**, **methylene blue**, dropper pipette." } },
        { vi: "Làm tiêu bản", en: "Making the slide", icon: "🧫", src: "1.2:4", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Lấy tế bào má bằng tăm bông rồi **nhuộm (stain)** bằng xanh methylen.", en: "Collect cheek cells with a cotton bud, then **stain** them with methylene blue." }, n: [
          { vi: "Quệt mặt trong má", en: "Rub inside the cheek", icon: "👄", src: "1.2:4.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Quệt thật nhẹ tăm bông dọc mặt trong má để lấy tế bào bong ra.", en: "Very gently rub the cotton bud inside your cheek to collect loose cells." } },
          { vi: "Quệt lên lam kính", en: "Rub it on the slide", icon: "🪟", src: "1.2:4.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Quệt lên lam kính sạch – chưa thấy tế bào vì quá nhỏ.", en: "Rub it on a clean slide – you cannot see the cells yet, they are so small." } },
          { vi: "Nhuộm xanh", en: "Stain the cells blue", icon: "🔵", src: "1.2:4.2", lead: { en: "→ third", vi: "→ thứ ba" },
            note: { vi: "Nhỏ một giọt xanh methylen: thuốc nhuộm làm tế bào xanh, dễ nhìn hơn.", en: "Add a drop of methylene blue: a dye that stains the cells blue, easier to see." } },
          { vi: "Hạ lamen", en: "Lower the cover slip", icon: "🫧", src: "1.2:4.3", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Cẩn thận hạ lamen lên giọt thuốc nhuộm.", en: "Carefully lower a cover slip over the drop of stain." } }
        ] },
        { vi: "Đặt lên kính hiển vi", en: "Setting up the microscope", icon: "🔬", src: "1.2:5", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Nhìn từ bên cạnh khi hạ vật kính xuống sát lam kính.", en: "Watch from the side while lowering the lens close to the slide." }, n: [
          { vi: "Vật kính nhỏ nhất", en: "Smallest lens in place", icon: "1️⃣", src: "1.2:5.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Xoay vật kính nhỏ nhất vào vị trí trên bàn kính.", en: "Put the smallest objective lens over the stage." } },
          { vi: "Mẫu nằm trên lỗ", en: "Sample over the hole", icon: "🎯", src: "1.2:5.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Đặt lam kính lên bàn kính, phần cần xem nằm trên lỗ.", en: "Put the slide on the stage, the part to look at over the hole." } },
          { vi: "Nhìn bên cạnh, hạ vật kính", en: "Watch from side, lower", icon: "👀", src: "1.2:5.2", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Nhìn từ bên cạnh, vặn ốc cho vật kính sát lam kính.", en: "Looking from the side, turn the knob until the lens is close to the slide." } }
        ] },
        { vi: "Chỉnh rõ và vẽ", en: "Focusing and drawing", icon: "✏️", src: "1.2:6", lead: { en: "→ finally", vi: "→ sau cùng" },
          note: { vi: "Chỉnh rõ, đổi vật kính lớn hơn, rồi vẽ và ghi chú.", en: "Focus, change to a larger lens, then draw and label." }, n: [
          { vi: "Nâng vật kính lên", en: "Move the lens up", icon: "⬆️", src: "1.2:6.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Nhìn qua thị kính, vặn ốc từ từ nâng vật kính lên; dừng khi thấy tế bào.", en: "Look down the eyepiece, slowly move the lens upwards; stop when you see cells." } },
          { vi: "Đổi vật kính lớn hơn", en: "Change to a larger lens", icon: "🔎", src: "1.2:6.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Xoay vật kính lớn hơn vào: tế bào được phóng to hơn.", en: "Turn a larger lens over the stage: a more magnified view." } },
          { vi: "Vẽ và ghi chú", en: "Draw and label cells", icon: "🏷️", src: "1.2:6.2", lead: { en: "→ last", vi: "→ cuối cùng" },
            note: { vi: "Vẽ một hoặc hai tế bào và ghi chú thích.", en: "Draw one or two cells and label your drawing." } }
        ] }
      ] }
    ] },

    // ───────────── 1.3 Specialised cells ─────────────
    { id: "spec", vi: "Tế bào chuyên hoá", en: "Specialised cells", icon: "🧩", sec: "1.3",
      note: { vi: "Mỗi loại tế bào có cấu tạo hợp với công việc của nó.", en: "Each kind of cell has a structure that suits its job." }, n: [
      { vi: "Chức năng = công việc", en: "Function = a cell's job", icon: "🎯", src: ["1.3:0", "1.3:0.0", "1.3:0.1"], lead: { en: "each have a", vi: "mỗi loại có" },
        note: { vi: "Cơ thể có nhiều loại tế bào khác nhau; mỗi loại có một **chức năng (function)** – công việc hay vai trò của nó.",
                en: "Your body has many different kinds of cell; each has a particular **function** – the job it does, or the role it plays." } },
      { vi: "Thích nghi với chức năng", en: "Adapted to their function", icon: "🛠️", src: ["1.3:1", "1.3:1.0", "1.3:1.1"], lead: { en: "are", vi: "là" },
        note: { vi: "Tế bào **chuyên hoá (specialised)** có cấu tạo giúp làm thật tốt chức năng; ta nói nó **thích nghi (adapted)** với chức năng đó.",
                en: "A **specialised** cell has a structure that helps it do its function really well; we say it is **adapted** to that function." } },
      { vi: "Năm loại trong sách", en: "Five kinds in the book", icon: "📋", src: "1.3:1.2", lead: { en: "include", vi: "gồm" },
        note: { vi: "Người: hồng cầu, tế bào thần kinh, tế bào có lông. Thực vật: tế bào lông hút, tế bào mô giậu.",
                en: "Humans: red blood cell, neurone, ciliated cell. Plants: root hair cell, palisade cell." } },
      { id: "rbc", vi: "Hồng cầu", en: "Red blood cell", icon: "🩸", src: "1.3:2", lead: { en: "in blood are", vi: "trong máu là" },
        note: { vi: "**Hồng cầu (red blood cell)**: nhỏ, chứa hemoglobin, chở oxygen.", en: "**Red blood cell**: small, full of haemoglobin, carries oxygen." }, n: [
        { vi: "Oxygen tới mọi phần cơ thể", en: "Oxygen to all the body", icon: "🎯", src: "1.3:2.2", lead: { en: "carries", vi: "chở" },
          note: { vi: "Hồng cầu đưa oxygen tới mọi phần của cơ thể.", en: "Red blood cells deliver oxygen to every part of the body." } },
        { vi: "Mao mạch rất nhỏ", en: "Tiny capillaries", icon: "🤏", src: ["1.3:2.0", "1.3:2.1"], lead: { en: "fits through", vi: "lọt qua" },
          note: { vi: "Nhỏ hơn hầu hết tế bào khác, nên đi qua được các **mao mạch (capillary)** rất nhỏ.",
                  en: "Smaller than most other body cells, so they get through tiny blood **capillaries**." } },
        { id: "hb", vi: "Hemoglobin", en: "Haemoglobin", icon: "🔴", src: ["1.3:3", "1.3:3.1"], lead: { en: "contains", vi: "chứa" },
          note: { vi: "Tế bào chất chứa **sắc tố (pigment)** đỏ **hemoglobin (haemoglobin)**, mang oxygen đi khắp cơ thể.",
                  en: "The cytoplasm holds a red **pigment**, **haemoglobin**, which carries oxygen around the body." }, n: [
          { vi: "Sắc tố đỏ (chất màu)", en: "Red pigment (a colour)", icon: "🎨", src: "1.3:3.0", lead: { en: "is a", vi: "là một" },
            note: { vi: "**Sắc tố (pigment)** nghĩa là chất màu.", en: "A **pigment** is a colour." } }
        ] },
        { vi: "Nhân → thêm chỗ", en: "Nucleus, so more room", icon: "🚫", src: "1.3:3.2", lead: { en: "has no", vi: "không có" },
          note: { vi: "Hồng cầu không có nhân – có thêm chỗ chứa hemoglobin.", en: "The cell has no nucleus – this leaves more space for haemoglobin." } },
        { vi: "Tế bào gồm hai phần", en: "A cell with two parts", icon: "🏷️", src: "1.3:2.3", lead: { en: "is drawn as", vi: "được vẽ là" },
          note: { vi: "Sơ đồ hồng cầu chỉ ghi hai bộ phận.", en: "The red blood cell diagram labels only two parts." }, n: [
          { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.3:2.3", lead: { en: "is wrapped in", vi: "được bọc bởi" },
            note: { vi: "Lớp ngoài của hồng cầu: **màng tế bào**.", en: "The outside of the red blood cell: **cell membrane**." } },
          { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.3:2.3", lead: { en: "is filled with", vi: "chứa đầy" },
            note: { vi: "Bên trong: **tế bào chất**, chứa hemoglobin.", en: "Inside: **cytoplasm**, holding the haemoglobin." } }
        ] }
      ] },
      { id: "neu", vi: "Tế bào thần kinh", en: "Neurone", icon: "⚡", src: "1.3:4", lead: { en: "in nerves are", vi: "ở thần kinh là" },
        note: { vi: "**Tế bào thần kinh (neurone)** truyền tín hiệu điện từ phần này sang phần khác của cơ thể.",
                en: "**Neurones** carry electrical signals from one part of the body to another." }, n: [
        { vi: "Liên lạc trong cơ thể", en: "Body parts communicate", icon: "📡", src: "1.3:4.0", lead: { en: "lets", vi: "giúp" },
          note: { vi: "Nhờ tế bào thần kinh, các phần của cơ thể liên lạc được với nhau.", en: "Neurones help all the parts of the body communicate with each other." }, n: [
          { vi: "Não báo tới cơ", en: "Brain signals to muscles", icon: "💪", src: "1.3:4.1", lead: { en: "includes", vi: "gồm cả" },
            note: { vi: "Ví dụ: truyền tín hiệu từ não đến cơ để làm cơ cử động.", en: "For example, they carry signals from the brain to muscles to make them move." } }
        ] },
        { id: "axon", vi: "Sợi trục", en: "Axon", icon: "➖", src: ["1.3:5", "1.3:5.0", "1.3:4.2"], lead: { en: "has a long", vi: "có sợi dài là" },
          note: { vi: "**Sợi trục (axon)**: sợi tế bào chất rất dài; tín hiệu điện truyền dọc theo nó rất nhanh.",
                  en: "The **axon** is a very long strand of cytoplasm; electrical signals travel along it very quickly." } },
        { vi: "Sợi nhánh", en: "Dendrites", icon: "🌿", src: ["1.3:5", "1.3:5.1", "1.3:5.2", "1.3:4.2"], lead: { en: "has short", vi: "có sợi ngắn là" },
          note: { vi: "**Sợi nhánh (dendrite)**: sợi tế bào chất ngắn, thu nhận tín hiệu điện từ các tế bào thần kinh khác ở gần.",
                  en: "**Dendrites** are short strands of cytoplasm that collect electrical signals from other nearby nerve cells." } },
        { vi: "Tế bào có bộ phận chung", en: "A cell with the usual parts", icon: "🏷️", src: "1.3:4.2", lead: { en: "is also", vi: "cũng là" },
          note: { vi: "Sơ đồ ghi: nhân, tế bào chất, màng tế bào, sợi nhánh, sợi trục.", en: "The diagram labels: nucleus, cytoplasm, cell membrane, dendrite, axon." }, n: [
          { vi: "Nhân", en: "Nucleus", icon: "🧠", src: "1.3:4.2", lead: { en: "is run by", vi: "được chỉ huy bởi" }, note: { vi: "**Nhân** ở thân tế bào.", en: "The **nucleus**, in the cell body." } },
          { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.3:4.2", lead: { en: "is filled with", vi: "chứa đầy" }, note: { vi: "**Tế bào chất** kéo dài thành các sợi.", en: "**Cytoplasm**, drawn out into the strands." } },
          { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.3:4.2", lead: { en: "is wrapped in", vi: "được bọc bởi" }, note: { vi: "**Màng tế bào** bao quanh cả tế bào.", en: "The **cell membrane** around the whole cell." } }
        ] }
      ] },
      { id: "cil", vi: "Tế bào có lông", en: "Ciliated cell", icon: "🧹", src: "1.3:6", lead: { en: "in airways are", vi: "ở đường thở là" },
        note: { vi: "**Tế bào có lông (ciliated cell)** có sợi nhỏ ở một cạnh gọi là **lông rung (cilia)**, chuyển động được.",
                en: "A **ciliated cell** has tiny threads along one edge, called **cilia**, which can move." }, n: [
        { vi: "Ống dẫn từ miệng xuống phổi", en: "Tubes from mouth to lungs", icon: "🫁", src: "1.3:6.1", lead: { en: "lines", vi: "lót" },
          note: { vi: "Có ở lớp lót các ống dẫn từ miệng xuống phổi.", en: "Found in the lining of the tubes from your mouth to your lungs." } },
        { id: "cilia", vi: "Lông rung", en: "Cilia", icon: "〰️", src: ["1.3:6.0", "1.3:6.2"], lead: { en: "has", vi: "có" },
          note: { vi: "Như những sợi lông tí hon chỉ thấy dưới kính hiển vi; chúng chuyển động được.", en: "Like microscopic hairs; they can move." }, n: [
          { vi: "Chất nhầy lên phía miệng", en: "Mucus up to the mouth", icon: "🧹", src: "1.3:7.2", lead: { en: "sweep", vi: "quét" },
            note: { vi: "Lông rung quét chất nhầy lên phía sau miệng, rồi em nuốt nó.", en: "The cilia sweep the mucus up to the back of your mouth, and you swallow it." } }
        ] },
        { id: "mucus", vi: "Chất nhầy", en: "Mucus", icon: "🟢", src: ["1.3:7", "1.3:7.0"], lead: { en: "works with", vi: "phối hợp với" },
          note: { vi: "**Chất nhầy (mucus)**: chất dính do các tế bào khác trong lớp lót tạo ra.", en: "**Mucus**: a sticky substance made by other cells in the lining." }, n: [
          { vi: "Bụi và vi khuẩn", en: "Dust and bacteria", icon: "🦠", src: "1.3:7.1", lead: { en: "traps", vi: "giữ lại" },
            note: { vi: "Khi hít vào, chất nhầy giữ bụi và vi khuẩn, không cho vào phổi.", en: "When you breathe in, mucus traps dust and bacteria, stopping them reaching your lungs." } }
        ] },
        { vi: "Tế bào có bộ phận chung", en: "A cell with the usual parts", icon: "🏷️", src: "1.3:6.2", lead: { en: "is also", vi: "cũng là" },
          note: { vi: "Sơ đồ ghi: lông rung, màng tế bào, nhân, tế bào chất.", en: "The diagram labels: cilia, cell membrane, nucleus, cytoplasm." }, n: [
          { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.3:6.2", lead: { en: "is wrapped in", vi: "được bọc bởi" }, note: { vi: "**Màng tế bào** bao quanh tế bào.", en: "The **cell membrane** around the cell." } },
          { vi: "Nhân", en: "Nucleus", icon: "🧠", src: "1.3:6.2", lead: { en: "is run by", vi: "được chỉ huy bởi" }, note: { vi: "Tế bào có lông có **nhân**.", en: "A ciliated cell has a **nucleus**." } },
          { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.3:6.2", lead: { en: "is filled with", vi: "chứa đầy" }, note: { vi: "**Tế bào chất** bên trong.", en: "**Cytoplasm** inside." } }
        ] }
      ] },
      { id: "rh", vi: "Tế bào lông hút", en: "Root hair cell", icon: "🌱", src: "1.3:9", lead: { en: "in roots are", vi: "ở rễ cây là" },
        note: { vi: "**Tế bào lông hút (root hair cell)** ở mặt ngoài rễ.", en: "**Root hair cells** are on the outside of roots." }, n: [
        { vi: "Nước từ đất", en: "Water from the soil", icon: "🎯", src: ["1.3:9", "1.3:9.0"], lead: { en: "absorbs", vi: "hút" },
          note: { vi: "Chức năng: **hấp thụ (absorb)** nước từ đất. Hấp thụ = thấm hút vào.", en: "Function: to **absorb** water from the soil. Absorb means soak up." } },
        { vi: "Phần dài, mảnh", en: "Long thin extension", icon: "📏", src: "1.3:9.1", lead: { en: "has a", vi: "có một" },
          note: { vi: "Mỗi tế bào có một phần kéo dài, mảnh giúp nước dễ đi từ đất vào tế bào.", en: "A long, thin extension lets water move easily from the soil into the cell." } },
        { vi: "Lục lạp", en: "Chloroplasts", icon: "🌑", src: "1.3:9.3", lead: { en: "has no", vi: "không có" },
          note: { vi: "Sách hỏi vì sao: tế bào ở dưới đất, không nhận ánh sáng (lục lạp có ở tế bào nhận nắng).",
                  en: "The book asks why: the cells are underground, with no light (chloroplasts are in sunlit cells)." } },
        { vi: "Qua 4 phần vào không bào", en: "Through 4 parts to vacuole", icon: "➡️", src: "1.3:9.3", lead: { en: "moves water", vi: "đưa nước" },
          note: { vi: "Từ đất: thành tế bào → màng tế bào → tế bào chất → không bào.", en: "From the soil: cell wall → cell membrane → cytoplasm → sap vacuole." } },
        { vi: "Tế bào thực vật, 5 phần", en: "A plant cell with 5 parts", icon: "🏷️", src: "1.3:9.2", lead: { en: "is drawn as", vi: "được vẽ là" },
          note: { vi: "Sơ đồ ghi năm bộ phận.", en: "The diagram labels five parts." }, n: [
          { vi: "Thành tế bào", en: "Cell wall", icon: "🧱", src: "1.3:9.2", lead: { en: "is boxed in by", vi: "được bao bởi" }, note: { vi: "**Thành tế bào** ở ngoài cùng.", en: "The **cell wall**, outermost." } },
          { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.3:9.2", lead: { en: "is wrapped in", vi: "được bọc bởi" }, note: { vi: "**Màng tế bào** sát trong thành.", en: "The **cell membrane**, inside the wall." } },
          { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.3:9.2", lead: { en: "is filled with", vi: "chứa đầy" }, note: { vi: "**Tế bào chất**.", en: "**Cytoplasm**." } },
          { vi: "Nhân", en: "Nucleus", icon: "🧠", src: "1.3:9.2", lead: { en: "is run by", vi: "được chỉ huy bởi" }, note: { vi: "**Nhân**.", en: "**Nucleus**." } },
          { vi: "Không bào lớn", en: "Large vacuole", icon: "💧", src: "1.3:9.2", lead: { en: "stores sap in", vi: "chứa dịch ở" }, note: { vi: "**Không bào** lớn chứa dịch tế bào.", en: "A large **vacuole** with cell sap." } }
        ] }
      ] },
      { id: "pal", vi: "Tế bào mô giậu", en: "Palisade cell", icon: "☀️", src: "1.3:10", lead: { en: "in leaves are", vi: "ở lá cây là" },
        note: { vi: "**Tế bào mô giậu (palisade cell)** ở lá.", en: "**Palisade cells** are in leaves." }, n: [
        { vi: "Thức ăn nhờ quang hợp", en: "Food by photosynthesis", icon: "🎯", src: "1.3:10", lead: { en: "makes", vi: "tạo ra" },
          note: { vi: "Chức năng: tạo thức ăn bằng quang hợp (photosynthesis).", en: "Function: to make food by photosynthesis." } },
        { vi: "Lục lạp", en: "Chloroplasts", icon: "🟢", src: "1.3:10.0", lead: { en: "has lots of", vi: "có rất nhiều" },
          note: { vi: "Có rất nhiều lục lạp chứa diệp lục.", en: "Palisade cells have a lot of chloroplasts containing chlorophyll." }, n: [
          { vi: "Diệp lục hấp thụ ánh sáng", en: "Chlorophyll to absorb light", icon: "🌞", src: "1.3:10.1", lead: { en: "contain", vi: "chứa" },
            note: { vi: "Diệp lục hấp thụ năng lượng ánh sáng mặt trời, giúp cây tạo thức ăn.", en: "Chlorophyll absorbs energy from sunlight, used to help the plant make food." } }
        ] },
        { vi: "Tế bào thực vật, 6 phần", en: "A plant cell with 6 parts", icon: "🏷️", src: "1.3:10.2", lead: { en: "is drawn as", vi: "được vẽ là" },
          note: { vi: "Sơ đồ ghi sáu bộ phận.", en: "The diagram labels six parts." }, n: [
          { vi: "Thành tế bào", en: "Cell wall", icon: "🧱", src: "1.3:10.2", lead: { en: "is boxed in by", vi: "được bao bởi" }, note: { vi: "**Thành tế bào**.", en: "**Cell wall**." } },
          { vi: "Màng tế bào", en: "Cell membrane", icon: "🚪", src: "1.3:10.2", lead: { en: "is wrapped in", vi: "được bọc bởi" }, note: { vi: "**Màng tế bào**.", en: "**Cell membrane**." } },
          { vi: "Ti thể", en: "Mitochondrion", icon: "🔋", src: "1.3:10.2", lead: { en: "gets energy via", vi: "lấy năng lượng ở" }, note: { vi: "**Ti thể**.", en: "**Mitochondrion**." } },
          { vi: "Tế bào chất", en: "Cytoplasm", icon: "🟡", src: "1.3:10.2", lead: { en: "is filled with", vi: "chứa đầy" }, note: { vi: "**Tế bào chất**.", en: "**Cytoplasm**." } },
          { vi: "Lục lạp", en: "Chloroplast", icon: "🟢", src: "1.3:10.2", lead: { en: "makes food in", vi: "tạo thức ăn ở" }, note: { vi: "**Lục lạp**, rất nhiều.", en: "**Chloroplasts**, lots of them." } },
          { vi: "Nhân", en: "Nucleus", icon: "🧠", src: "1.3:10.2", lead: { en: "is run by", vi: "được chỉ huy bởi" }, note: { vi: "**Nhân**.", en: "**Nucleus**." } }
        ] }
      ] }
    ] },

    // ───────────── 1.4 Cells, tissues and organs ─────────────
    { id: "levels", vi: "Tế bào, mô và cơ quan", en: "Cells, tissues and organs", icon: "🪜", sec: "1.4", src: "1.4:8",
      note: { vi: "Từ nhỏ đến lớn: tế bào → mô → cơ quan → hệ cơ quan → sinh vật.", en: "From small to large: cell → tissue → organ → organ system → organism." }, n: [
      { id: "cellsin", vi: "Tế bào trong sinh vật", en: "Cells in a living thing", icon: "🧬", lead: { en: "start with", vi: "bắt đầu từ" }, n: [
        { vi: "Nhiều loại tế bào", en: "Many kinds of cell", icon: "🔀", src: "1.4:0.0", lead: { en: "come in", vi: "gồm" },
          note: { vi: "Một động vật hay một cây có nhiều loại tế bào khác nhau.", en: "There are many different kinds of cell in an animal or a plant." } },
        { vi: "Chuyên hoá một việc", en: "Specialised for one job", icon: "🧩", src: "1.4:0.1", lead: { en: "mostly are", vi: "phần lớn được" },
          note: { vi: "Phần lớn chuyên hoá để làm một hoạt động riêng.", en: "Most are specialised to carry out a particular activity." } },
        { vi: "Cùng loại xếp thành nhóm", en: "Same kinds group together", icon: "👥", src: "1.4:0.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Thường nhiều tế bào cùng loại xếp thành nhóm.", en: "Usually, many cells of the same kind are grouped together." } }
      ] },
      { id: "tis", vi: "Mô", en: "Tissue", icon: "🧵", src: ["1.4:1", "1.4:1.0", "1.4:8.0"], lead: { en: "cells form", vi: "tế bào tạo nên" },
        note: { vi: "**Mô (tissue)**: nhóm tế bào giống nhau cùng phối hợp làm một chức năng. Sách cho một ví dụ ở cây, một ở động vật.",
                en: "**Tissue**: a group of similar cells working together for one function. The book gives a plant and an animal example." }, n: [
        { vi: "Tế bào giống nhau cùng làm", en: "Similar cells working together", icon: "🤝", lead: { en: "is made of", vi: "được làm từ" },
          note: { vi: "Một mô gồm nhiều tế bào giống nhau cùng làm một chức năng.", en: "A tissue is many similar cells doing one function together." } },
        { id: "oep", vi: "Biểu bì vảy hành", en: "Onion epidermis", icon: "🧅", src: ["1.4:2", "1.4:2.0"], lead: { en: "in plants is", vi: "ở thực vật là" },
          note: { vi: "**Biểu bì vảy hành (onion epidermis)**: mô thực vật phủ bề mặt các lớp vảy bên trong củ hành.",
                  en: "**Onion epidermis**: a plant tissue covering the surface of the layers inside an onion." }, n: [
          { vi: "Tế bào xếp sát nhau", en: "Cells packed together", icon: "🧱", src: "1.4:2.1", lead: { en: "is made of", vi: "gồm" },
            note: { vi: "Tế bào giống nhau xếp sát, mỗi tế bào có thành tế bào và một nhân.", en: "Similar cells packed together, each with a cell wall and a nucleus." } },
          { vi: "Lớp em đã bóc", en: "The layer you peeled", icon: "🩹", src: "1.4:2.2", lead: { en: "=", vi: "=" },
            note: { vi: "Chính là lớp mỏng em bóc để làm tiêu bản ở bài 1.1.", en: "The thin layer you peeled to make a slide in topic 1.1." } }
        ] },
        { id: "cep", vi: "Biểu mô có lông", en: "Ciliated epithelium", icon: "🫁", src: "1.4:3", lead: { en: "in animals is", vi: "ở động vật là" },
          note: { vi: "**Biểu mô có lông (ciliated epithelium)**: mô động vật lót các ống dẫn xuống phổi.",
                  en: "**Ciliated epithelium**: an animal tissue lining the tubes down to the lungs." }, n: [
          { vi: "Nhiều tế bào có lông", en: "Many ciliated cells", icon: "👥", src: "1.4:3.0", lead: { en: "is made of", vi: "gồm" },
            note: { vi: "Nhiều tế bào có lông xếp cạnh nhau; sơ đồ ghi nhân và lông rung.", en: "Many ciliated cells side by side; the diagram labels the nucleus and the cilia." } },
          { vi: "Lông rung vẫy như cỏ", en: "Cilia that wave like grass", icon: "🌾", src: "1.4:3.1", lead: { en: "has", vi: "có" },
            note: { vi: "Các lông rung cùng vẫy một lúc, như cỏ lay trong gió.", en: "The cilia all wave together, like grass in the wind." } },
          { vi: "Phổi sạch sẽ", en: "The lungs clean", icon: "🎯", src: "1.4:3.2", lead: { en: "keeps", vi: "giữ cho" },
            note: { vi: "Sách hỏi chức năng: như tế bào có lông – quét chất nhầy chứa bụi, vi khuẩn ra khỏi đường xuống phổi.",
                    en: "The book asks its function: like a ciliated cell – sweep mucus with dust and bacteria away from the lungs." } }
        ] }
      ] },
      { id: "org", vi: "Cơ quan", en: "Organ", icon: "🫀", src: ["1.4:4", "1.4:5", "1.4:8.1"], lead: { en: "tissues form", vi: "mô tạo nên" },
        note: { vi: "**Cơ quan (organ)**: một bộ phận của cơ thể, gồm nhiều loại mô khác nhau cùng phối hợp.",
                en: "**Organ**: a part of the body made of several different kinds of tissue working together." }, n: [
        { vi: "Nhiều loại mô", en: "Several kinds of tissue", icon: "🧵", lead: { en: "is made of", vi: "được làm từ" },
          note: { vi: "Một cơ quan gồm nhiều loại mô khác nhau cùng phối hợp.", en: "An organ is several different kinds of tissue working together." } },
        { vi: "Não, tim, cơ, dạ dày…", en: "Brain, heart, muscles…", icon: "🧍", src: ["1.4:4.0", "1.4:4.2"], lead: { en: "in humans is", vi: "ở người là" },
          note: { vi: "Cơ quan của người: não, tim, cơ; cả dạ dày, ruột và phổi.", en: "Human organs: brain, heart, muscles; also stomach, intestine and lungs." } },
        { vi: "Lá, rễ, hoa", en: "Leaves, roots, flowers", icon: "🌻", src: "1.4:4.1", lead: { en: "in plants is", vi: "ở cây là" },
          note: { vi: "Cơ quan của cây: lá, rễ và hoa.", en: "Plant organs: leaves, roots and flowers." } },
        { vi: "Nhiều loại tế bào", en: "Many kinds of cell", icon: "🔀", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Một cơ quan chứa nhiều loại tế bào khác nhau.", en: "An organ contains many different kinds of cell." }, n: [
          { id: "brainorg", vi: "Tế bào thần kinh và loại khác", en: "Neurones and other cells", icon: "🧠", src: "1.4:5.0", lead: { en: "in the brain are", vi: "trong não là" },
            note: { vi: "Não chứa tế bào thần kinh và cả nhiều loại tế bào khác.", en: "Your brain contains neurones and several other kinds of cell." } },
          { id: "rootorg", vi: "Tế bào lông hút và loại khác", en: "Root hair cells and others", icon: "🥕", src: "1.4:5.1", lead: { en: "in a root are", vi: "trong rễ là" },
            note: { vi: "Rễ cây chứa tế bào lông hút và cả nhiều loại tế bào khác.", en: "A plant root contains root hair cells and several other kinds of cell." } }
        ] },
        { id: "leaf", vi: "Lá có bốn lớp mô", en: "Leaf with four tissue layers", icon: "🍃", src: ["1.4:6", "1.4:6.0"], lead: { en: "is seen in a", vi: "thấy rõ ở" },
          note: { vi: "Lá là một cơ quan của cây; cắt ngang thấy bốn lớp mô khác nhau.", en: "A leaf is a plant organ; cut open, it shows four different tissue layers." }, n: [
          { vi: "Biểu bì trên", en: "Upper epidermis", icon: "⬆️", src: "1.4:6.1", lead: { en: "has on top", vi: "có trên cùng" },
            note: { vi: "Trên cùng: **biểu bì trên (upper epidermis)**.", en: "At the top: the **upper epidermis**." } },
          { id: "pall", vi: "Lớp mô giậu", en: "Palisade layer", icon: "☀️", src: "1.4:6.2", lead: { en: "→ just below", vi: "→ ngay dưới" },
            note: { vi: "Ngay dưới: **lớp mô giậu (palisade layer)**.", en: "Just below: the **palisade layer**." } },
          { vi: "Lớp mô xốp", en: "Spongy layer", icon: "🧽", src: "1.4:6.2", lead: { en: "→ then", vi: "→ tiếp theo" },
            note: { vi: "Tiếp theo: **lớp mô xốp (spongy layer)**.", en: "Then the **spongy layer**." } },
          { vi: "Biểu bì dưới", en: "Lower epidermis", icon: "⬇️", src: "1.4:6.3", lead: { en: "has at bottom", vi: "có dưới cùng" },
            note: { vi: "Dưới cùng: **biểu bì dưới (lower epidermis)**.", en: "At the bottom: the **lower epidermis**." } }
        ] }
      ] },
      { id: "sys", vi: "Hệ cơ quan", en: "Organ system", icon: "⚙️", src: ["1.4:7", "1.4:7.0", "1.4:8.2"], lead: { en: "organs form", vi: "cơ quan tạo nên" },
        note: { vi: "Các cơ quan cũng làm việc cùng nhau: **hệ cơ quan (organ system)** là nhóm cơ quan cùng làm một chức năng.",
                en: "Organs work together too: an **organ system** is a set of organs that carry out the same function." }, n: [
        { vi: "Hệ trong cơ thể người", en: "Human body systems", icon: "🫁", src: "1.4:7.1", lead: { en: "includes", vi: "gồm có" },
          note: { vi: "Ví dụ: hệ tiêu hoá, hệ tuần hoàn, hệ hô hấp, hệ xương.", en: "For example: digestive, circulatory, respiratory and skeletal systems." } }
      ] },
      { id: "orgm", vi: "Sinh vật", en: "Organism", icon: "🧍", src: ["1.4:0", "1.4:8.3"], lead: { en: "systems form", vi: "các hệ tạo nên" },
        note: { vi: "**Sinh vật (organism)**: vật sống (động vật, thực vật); có thể gồm nhiều hệ cơ quan, cơ quan và mô.",
                en: "**Organism**: a living thing (animal or plant); it may contain many organ systems, organs and tissues." } },
      { id: "history", vi: "200 năm khám phá", en: "200 years of discovery", icon: "📜", lead: { en: "were found over", vi: "được tìm ra qua" },
        note: { vi: "Các nhà khoa học mất hơn 200 năm để hiểu tế bào.", en: "It took scientists over 200 years to understand cells." }, n: [
        { vi: "Khoa học tiến từng bước", en: "Science grows step by step", icon: "📈", src: ["1.4:9", "1.4:9.0"], lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Mỗi phát hiện gợi câu hỏi mới; các nhà khoa học dần tìm ra mọi vật sống đều gồm tế bào.",
                  en: "Each discovery raises new questions; scientists gradually found that all living things are made of cells." } },
        { vi: "Kính hiển vi đầu, 1625–1670", en: "Early microscopes, 1625–1670", icon: "🔭", src: "1.4:10", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Kính hiển vi ra đời, những tế bào đầu tiên được nhìn thấy.", en: "The microscope is invented and the first cells are seen." }, n: [
          { vi: "Kính hiển vi của Galileo", en: "Galileo's microscope", icon: "🔭", src: "1.4:10.0", lead: { en: "began in 1625", vi: "bắt đầu năm 1625" },
            note: { vi: "Galileo Galilei chế tạo kính hiển vi đầu tiên (theo sách).", en: "Galileo Galilei builds the first microscope (as the book states)." } },
          { id: "hooke", vi: "Hooke đặt tên “cells”", en: "Hooke names 'cells'", icon: "🪵", src: ["1.4:10.1", "1.4:10.3"], lead: { en: "→ 1665", vi: "→ năm 1665" },
            note: { vi: "Robert Hooke soi miếng bần (vỏ cây), thấy các ngăn nhỏ và gọi là “cells”. Ảnh trong sách: loại kính ông dùng.",
                    en: "Robert Hooke looks at cork (tree bark), sees little compartments and calls them cells. The book's photo shows his type of microscope." } },
          { vi: "Leeuwenhoek thấy tế bào sống", en: "Leeuwenhoek sees live cells", icon: "💧", src: "1.4:10.2", lead: { en: "→ 1670", vi: "→ năm 1670" },
            note: { vi: "Anton van Leeuwenhoek cải tiến kính, thấy tế bào sống trong giọt nước ao.", en: "Anton van Leeuwenhoek improves the microscope and sees living cells in pond water." } }
        ] },
        { vi: "Ý tưởng về tế bào, 1833–1855", en: "Ideas about cells, 1833–1855", icon: "📜", src: "1.4:11", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Từ nhân tế bào đến ý tưởng mọi sinh vật đều gồm tế bào.", en: "From the nucleus to the idea that all living things are made of cells." }, n: [
          { id: "brown", vi: "Brown tìm ra nhân", en: "Brown finds the nucleus", icon: "🔵", src: "1.4:11.0", lead: { en: "began in 1833", vi: "bắt đầu năm 1833" },
            note: { vi: "Robert Brown phát hiện nhân trong tế bào thực vật.", en: "Robert Brown discovers the nucleus in plant cells." } },
          { vi: "Schleiden và Schwann", en: "Schleiden and Schwann", icon: "🌿", src: "1.4:11.1", lead: { en: "→ 1838", vi: "→ năm 1838" },
            note: { vi: "Schleiden: mọi mô thực vật đều gồm tế bào; Schwann: động vật cũng vậy.", en: "Schleiden: all plant tissues are made of cells; Schwann: so are animals." } },
          { vi: "Braun: đơn vị của sự sống", en: "Braun: basic unit of life", icon: "🧱", src: "1.4:11.2", lead: { en: "→ 1845", vi: "→ năm 1845" },
            note: { vi: "Carl Heinrich Braun: tế bào là đơn vị cơ bản của mọi sự sống.", en: "Carl Heinrich Braun: cells are the basic unit of all life." } },
          { vi: "Virchow: tế bào từ tế bào", en: "Virchow: cells from cells", icon: "♻️", src: "1.4:11.3", lead: { en: "→ 1855", vi: "→ năm 1855" },
            note: { vi: "Rudolf Virchow: mọi tế bào chỉ sinh ra từ tế bào khác.", en: "Rudolf Virchow: all cells only arise from other cells." } }
        ] }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { vi: "Thực vật CŨNG có ti thể", en: "Plants DO have mitochondria", icon: "🔋", lead: { en: "forget that", vi: "quên rằng" },
        note: { vi: "Ti thể có ở cả hai loại tế bào.", en: "Both kinds of cell have mitochondria." } },
      { vi: "Mô với cơ quan", en: "Tissue with organ", icon: "🧵", lead: { en: "confuse", vi: "nhầm lẫn" },
        note: { vi: "Mô ≠ cơ quan. Mô = một loại tế bào; cơ quan = nhiều loại mô.", en: "Tissue ≠ organ. Tissue = one kind of cell; organ = several tissues." } },
      { vi: "Không nhân vẫn là tế bào", en: "No nucleus, still a cell", icon: "🩸", lead: { en: "overlook that", vi: "bỏ qua rằng" },
        note: { vi: "Hồng cầu không có nhân nhưng vẫn là tế bào.", en: "A red blood cell has no nucleus but is still a cell." } }
    ] }
  ] },
  links: [
    { a: "animal", b: "common", vi: "có chung bộ phận", en: "share parts with" },
    { a: "wall", b: "mem", vi: "≠", en: "≠" },
    { a: "chl", b: "pal", vi: "rất nhiều ở", en: "packed in" },
    { a: "rh", b: "chl", vi: "không có", en: "has none" },
    { a: "rbc", b: "nuc", vi: "không có", en: "has no" },
    { a: "cil", b: "cep", vi: "tạo thành", en: "make up" },
    { a: "onion", b: "oep", vi: "quan sát", en: "looks at" },
    { a: "pal", b: "pall", vi: "tạo thành", en: "make up" },
    { a: "neu", b: "brainorg", vi: "là một trong", en: "is one of" },
    { a: "cheek", b: "micro", vi: "dùng", en: "uses" },
    { a: "brown", b: "nuc", vi: "phát hiện", en: "discovered" },
    { a: "tis", b: "org", vi: "nhiều loại tạo", en: "several make" },
    { a: "org", b: "sys", vi: "nhóm lại", en: "group into" },
    { a: "sys", b: "orgm", vi: "tạo nên", en: "make up" }
  ]
});
