// 🧠 Concept map — Unit 7 Diet and growth (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 7, full: true,
  // Only pure class activities (posters, lists with a partner, discussions), warm-up questions, the book's own
  // questions and end-of-lesson summaries
  skip: [
    "7.1:3.2", "7.1:3.3", "7.1:8.4", "7.1:10.3", "7.1:11.4",
    "7.2:0.0", "7.2:5.2", "7.2:7.4", "7.2:10",
    "7.3:0.0", "7.3:2.3", "7.3:5.0", "7.3:11",
    "7.4:0.0", "7.4:0.1", "7.4:3.2", "7.4:4.3", "7.4:7.4", "7.4:8.4", "7.4:11.4", "7.4:11.5"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    nut: { extra: [{ type: "group", icon: "🍽️", en: "What does each food on the plate give?", vi: "Mỗi món trên đĩa cho em chất gì?", fig: "7.1:0",
      of: ["carb", "prot", "fat"], steps: [1, 2, 3], take: ["carb", "prot", "fat"] }] },
    iod: { fig: "7.1:5", steps: [4, 0, 3] },
    iron: { fig: "7.1:10", steps: [3, null] },
    ebal: { fig: "7.2:5", steps: [null, 1] },
    fibre: { fig: "7.2:6", steps: [2, 3, null, null] },
    ftri: { fig: "7.2:8", steps: [0, 1, 2, 3] },
    gth: { fig: "7.3:0", steps: [0, 2, 4, null, null] },
    grow: { extra: [{ type: "venn", icon: "⚖️", en: "Growth or development?", vi: "Lớn lên hay phát triển?", fig: "7.3:4",
      a: { en: "Only growth", vi: "Chỉ sự lớn lên" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only development", vi: "Chỉ sự phát triển" },
      onlyA: "gth", shared: "stages", onlyB: "devel",
      none: { en: "Nothing here", vi: "Không có gì ở đây" },
      take: ["devel", "stages"] }] },
    co: { fig: "7.3:9", steps: [2, 3] },
    joints: { fig: "7.4:3", steps: [1, 2] },
    bend: { fig: "7.4:8", steps: [1, 3] },
    anta: { fig: "7.4:10", steps: [0, 2] },
    model: { fig: "7.4:11", steps: [1, 4] }
  },
  root: { vi: "Chế độ ăn và sinh trưởng", en: "Diet and growth", icon: "🍱",
    note: { vi: "Thức ăn cho cơ thể **chất dinh dưỡng (nutrients)** để sống, lớn lên và vận động.",
            en: "Food gives the body the **nutrients** it needs to live, grow and move." },
    n: [
    // ───────────── 7.1 Nutrients ─────────────
    { id: "nut", vi: "Chất dinh dưỡng", en: "Nutrients", icon: "🧺", sec: "7.1",
      note: { vi: "Sáu nhóm **chất dinh dưỡng (nutrients)**: carbohydrate, protein, chất béo, vitamin, chất khoáng và nước.",
              en: "Six kinds of **nutrients**: carbohydrates, protein, fats, vitamins, minerals and water." }, n: [
      { id: "carb", vi: "Carbohydrate", en: "Carbohydrates", icon: "🍚", src: ["7.1:0", "7.1:0.1"], lead: { en: "include", vi: "gồm" },
        note: { vi: "Cơm giàu **tinh bột (starch)**; tinh bột là một loại **carbohydrate (chất bột đường)**.",
                en: "Rice is rich in **starch**, and starch is one kind of **carbohydrate**." }, n: [
        { vi: "Năng lượng từ thức ăn", en: "Energy from food", icon: "🔋", src: "7.1:0.0", lead: { en: "give", vi: "cho" },
          note: { vi: "Sống và hoạt động đều cần năng lượng, và ta lấy năng lượng đó từ thức ăn.",
                  en: "Living and moving both need energy, and we get that energy from what we eat." } },
        { id: "glu", vi: "Glucose", en: "Glucose", icon: "🍬", src: "7.1:0.2", lead: { en: "break down to", vi: "phân giải thành" },
          note: { vi: "Sau bữa ăn, cơ thể cắt tinh bột thành một loại đường nhỏ: **glucose**.",
                  en: "After a meal, the body splits starch into a small sugar called **glucose**." }, n: [
          { vi: "Nhiên liệu hô hấp", en: "Fuel for respiration", icon: "🔥", src: "7.1:0.3", lead: { en: "is", vi: "là" },
            note: { vi: "Tế bào dùng glucose trong **hô hấp tế bào** để giải phóng năng lượng.",
                    en: "Cells use glucose in **respiration** to release energy." } }
        ] }
      ] },
      { id: "prot", vi: "Protein", en: "Protein", icon: "🍗", src: "7.1:1", lead: { en: "include", vi: "gồm cả" },
        note: { vi: "**Protein (chất đạm)** dùng để tạo tế bào mới.", en: "**Protein** is used to build new cells." }, n: [
        { vi: "Thịt gà, các loại đậu", en: "Chicken and beans", icon: "🫘", src: "7.1:1.0", lead: { en: "is found in", vi: "có trong" },
          note: { vi: "Thịt gà và đậu là những món nhiều protein.", en: "Chicken and beans are foods rich in protein." } },
        { vi: "Lớn lên và tự sửa chữa", en: "Growth and repair", icon: "🩹", src: "7.1:1.1", lead: { en: "is needed for", vi: "cần cho" },
          note: { vi: "Tế bào mới giúp cơ thể lớn lên và vá lại chỗ bị tổn thương.",
                  en: "New cells let the body grow and mend places that are damaged." } },
        { vi: "Hemoglobin, kháng thể", en: "Haemoglobin, antibodies", icon: "🩸", src: "7.1:1.2", lead: { en: "also makes", vi: "còn tạo ra" },
          note: { vi: "Cơ thể cũng dùng protein để làm **hemoglobin (haemoglobin)** và **kháng thể (antibodies)**.",
                  en: "The body also uses protein to make **haemoglobin** and **antibodies**." } }
      ] },
      { id: "fat", vi: "Chất béo và dầu", en: "Fats and oils", icon: "🥑", src: "7.1:2", lead: { en: "include", vi: "có cả" },
        note: { vi: "**Chất béo (fat)** và **dầu (oil)** là hai chất rất giống nhau.", en: "**Fat** and **oil** are two very similar substances." }, n: [
        { vi: "Quả bơ", en: "Avocado", icon: "🥑", src: "7.1:2.0", lead: { en: "is found in", vi: "có trong" },
          note: { vi: "Quả bơ là một nguồn chất béo và dầu.", en: "Avocados are one source of fats and oils." } },
        { vi: "Béo rắn, dầu lỏng", en: "Fat solid, oil liquid", icon: "🧈", src: "7.1:2.1", lead: { en: "at room temp is", vi: "ở nhiệt độ phòng" },
          note: { vi: "Ở nhiệt độ bình thường chất béo là chất rắn, còn dầu là chất lỏng.",
                  en: "At normal temperatures fat is a solid, while oil is a liquid." } },
        { vi: "Năng lượng, màng tế bào", en: "Energy, cell membranes", icon: "🫧", src: "7.1:2.2", lead: { en: "give", vi: "cho" },
          note: { vi: "Chất béo và dầu cho năng lượng, và là nguyên liệu làm **màng tế bào**.",
                  en: "Fats and oils give energy, and they are the material for **cell membranes**." } }
      ] },
      { id: "nutri", vi: "Thế nào là chất dinh dưỡng", en: "What a nutrient is", icon: "🧺", src: "7.1:3", lead: { en: "=", vi: "=" },
        note: { vi: "Protein, carbohydrate, chất béo… đều là **chất dinh dưỡng (nutrients)**.",
                en: "Protein, carbohydrate, fat… are all **nutrients**." }, n: [
        { vi: "Chất cần để khỏe", en: "Substances for health", icon: "💚", src: "7.1:3.0", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Chất dinh dưỡng: những chất trong thức ăn mà cơ thể cần để khỏe mạnh.",
                  en: "A nutrient is a substance in food that your body needs to stay healthy." } },
        { vi: "Nguồn thức ăn tốt", en: "Good food sources", icon: "🛒", src: "7.1:3.1", lead: { en: "come from", vi: "lấy từ" },
          note: { vi: "Protein: thịt, cá, trứng, đậu. Tinh bột: ngô, khoai, bánh mì, mì ống, gạo. Chất béo: bơ, kem, phô mai.",
                  en: "Protein: meat, fish, eggs, beans. Starch: maize, sweet potato, bread, pasta, potato, rice. Fat: butter, cream, cheese." } },
        { id: "water", vi: "Nước", en: "Water", icon: "💧", src: ["7.1:11", "7.1:11.0"], lead: { en: "+", vi: "+" },
          note: { vi: "Nước là chất dinh dưỡng thứ sáu; ngày nào cũng phải uống.",
                  en: "Water is the sixth nutrient; you must take it in every day." }, n: [
          { vi: "Gần 60% khối lượng", en: "Almost 60% of body mass", icon: "⚖️", src: "7.1:11.1", lead: { en: "makes up", vi: "chiếm" },
            note: { vi: "Tế bào và máu chứa rất nhiều nước: gần 60% khối lượng cơ thể là nước.",
                    en: "Cells and blood hold lots of water: almost 60% of body mass is water." } },
          { vi: "Hòa tan để phản ứng", en: "Dissolves for reactions", icon: "⚗️", src: "7.1:11.2", lead: { en: "lets things", vi: "giúp các chất" },
            note: { vi: "Các chất hòa tan trong nước của tế bào nên phản ứng được với nhau, giữ ta sống.",
                    en: "Substances dissolved in cell water can react together, and these reactions keep us alive." } },
          { vi: "Máu chảy dễ", en: "Blood that flows", icon: "🩸", src: "7.1:11.3", lead: { en: "makes", vi: "làm" },
            note: { vi: "Nước giúp máu chảy dễ để chở các chất đi khắp cơ thể.",
                    en: "Water lets blood flow easily, carrying substances all round the body." } }
        ] }
      ] },
      { id: "store", vi: "Kho năng lượng", en: "Energy stores", icon: "🏦", src: ["7.1:4", "7.1:4.0"], lead: { en: "are kept in", vi: "được cất trong" },
        note: { vi: "Ta không ăn liên tục nhưng luôn cần năng lượng, nên cơ thể cất năng lượng dự trữ. Khi hết carbohydrate và chất béo, cơ thể dùng đến protein.",
                en: "We do not eat all the time but always need energy, so the body keeps stores. When carbohydrate and fat run out it can use protein." }, n: [
        { vi: "Gan và cơ", en: "Liver and muscles", icon: "⏱️", src: "7.1:4.1", lead: { en: "short term in", vi: "ngắn hạn ở" },
          note: { vi: "Một ít carbohydrate được cất trong tế bào, nhất là ở gan và cơ: kho ngắn hạn.",
                  en: "A little carbohydrate is stored in cells, mainly in the liver and muscles: a short-term store." } },
        { id: "fatst", vi: "Mỡ dưới da", en: "Fat under the skin", icon: "🧥", src: "7.1:4.2", lead: { en: "long term in", vi: "dài hạn ở" },
          note: { vi: "Chất béo được cất trong các tế bào đặc biệt dưới da và quanh một số cơ quan.",
                  en: "Fat is stored in special cells under the skin and around some organs." }, n: [
          { vi: "Giữ nhiệt", en: "Insulation", icon: "🦭", src: "7.1:4.3", lead: { en: "also gives", vi: "còn giúp" },
            note: { vi: "Lớp mỡ giúp bớt mất nhiệt; hải cẩu ở xứ lạnh có lớp mỡ dày dưới da.",
                    en: "A fat layer cuts heat loss; seals in cold places have thick fat under the skin." } }
        ] }
      ] },
      { id: "iod", vi: "Thử tinh bột", en: "Starch test", icon: "🧪", src: "7.1:5", lead: { en: "is shown by", vi: "được nhận ra nhờ" },
        note: { vi: "Nhỏ dung dịch **iodine** lên mẩu thức ăn để biết có tinh bột hay không.",
                en: "Drop **iodine solution** on a piece of food to find out if it contains starch." }, n: [
        { vi: "Nâu cam → xanh đen", en: "Orange-brown → blue-black", icon: "🎨", src: "7.1:5.0", lead: { en: "turns", vi: "chuyển" },
          note: { vi: "Iodine màu nâu cam; gặp tinh bột nó thành màu xanh đen rất đậm.",
                  en: "Iodine solution is orange-brown; with starch it becomes a very dark blue-black." } },
        { vi: "Dụng cụ", en: "Apparatus", icon: "🧰", src: "7.1:5.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Sáu loại thức ăn để riêng trên đĩa, một **đĩa sứ trắng (white tile)**, lọ iodine có ống nhỏ giọt.",
                  en: "Six foods kept apart on plates, a **white tile**, and iodine solution with a dropper." } },
        { vi: "Các bước làm", en: "Method", icon: "📋", src: ["7.1:5.2", "7.1:5.3", "7.1:5.4"], lead: { en: "follows", vi: "làm theo" },
          note: { vi: "Chọn thức ăn từ thực vật và động vật; kẻ bảng 3 cột; đặt một mẩu lên đĩa, nhỏ iodine, ghi màu; rửa đĩa rồi làm tiếp món khác; điền cột kết luận.",
                  en: "Choose plant and animal foods; draw a 3-column table; put a piece on the tile, add iodine, record the colour; wash the tile, repeat; fill in the conclusion column." } }
      ] },
      { id: "vit", vi: "Vitamin", en: "Vitamins", icon: "💊", src: "7.1:6", lead: { en: "include", vi: "có cả" },
        note: { vi: "**Vitamin (vitamins)** chỉ cần ít, nhưng thiếu thì sinh bệnh. Mỗi loại mang tên một chữ cái.",
                en: "**Vitamins** are needed in small amounts, but too little makes you ill. Each kind is named by a letter." }, n: [
        { vi: "Lượng nhỏ", en: "Small amounts", icon: "🤏", src: "7.1:6.0", lead: { en: "are needed in", vi: "cần với" },
          note: { vi: "Chỉ cần một lượng nhỏ, nhưng không ăn đủ thì có thể bị bệnh.",
                  en: "Only a small amount is needed, but without enough you can become ill." } },
        { id: "vita", vi: "Vitamin A", en: "Vitamin A", icon: "🥕", src: "7.1:6.1", lead: { en: "include", vi: "gồm" },
          note: { vi: "**Vitamin A** giúp mắt làm việc tốt; thiếu nó có thể không nhìn thấy gì khi trời tối.",
                  en: "**Vitamin A** keeps the eyes working well; without it a person may see nothing at night." }, n: [
          { vi: "Bạch cầu chống bệnh", en: "White cells fight disease", icon: "🛡️", src: "7.1:6.2", lead: { en: "helps", vi: "giúp" },
            note: { vi: "Vitamin A giúp bạch cầu chống lại **mầm bệnh (pathogens)**.",
                    en: "Vitamin A helps white blood cells fight **pathogens**." } },
          { vi: "Cà rốt, rau xanh, cá", en: "Carrots, greens, fish", icon: "🥬", src: "7.1:6.3", lead: { en: "is found in", vi: "có trong" },
            note: { vi: "Rau xanh, cà rốt, bí đỏ, trái cây, phô mai và một số loại cá.",
                    en: "Green vegetables, carrots, squash, fruit, dairy foods such as cheese, and some fish." } }
        ] },
        { id: "vitc", vi: "Vitamin C", en: "Vitamin C", icon: "🍊", src: ["7.1:7", "7.1:7.0"], lead: { en: "+", vi: "+" },
          note: { vi: "**Vitamin C** giữ da chắc và mau lành, mạch máu và xương khỏe.",
                  en: "**Vitamin C** keeps skin strong and quick to heal, and blood vessels and bones healthy." }, n: [
          { vi: "Bệnh scorbut", en: "Scurvy", icon: "⛵", src: ["7.1:7.1", "7.1:7.3"], lead: { en: "lack causes", vi: "thiếu gây" },
            note: { vi: "**Scorbut (scurvy)**: mệt yếu, lợi sưng và chảy máu. Thủy thủ đi biển dài ngày xưa hay mắc vì thiếu rau quả tươi.",
                    en: "**Scurvy**: weakness, swollen and bleeding gums. Sailors on long voyages long ago often got it, with no fresh fruit or vegetables." } },
          { vi: "Cam quýt, rau quả tươi", en: "Citrus, fresh produce", icon: "🍋", src: "7.1:7.2", lead: { en: "is found in", vi: "có trong" },
            note: { vi: "Rau quả tươi, nhất là cam quýt; khoai tây và quả mọng cũng tốt.",
                    en: "Fresh fruit and vegetables, especially citrus fruit; potatoes and coloured berries are good too." } }
        ] },
        { id: "vitd", vi: "Vitamin D", en: "Vitamin D", icon: "☀️", src: ["7.1:8", "7.1:8.0"], lead: { en: "and", vi: "và" },
          note: { vi: "**Vitamin D** giúp cơ thể hấp thụ calcium từ thức ăn, nên xương và răng chắc.",
                  en: "**Vitamin D** helps the body absorb calcium from food, so bones and teeth are strong." }, n: [
          { vi: "Da dưới nắng", en: "Skin in sunlight", icon: "🌞", src: "7.1:8.1", lead: { en: "is made by", vi: "được tạo ở" },
            note: { vi: "Ít thức ăn có vitamin D (cá béo là nguồn tốt nhất); phần lớn được tạo ở da khi nắng chiếu.",
                    en: "Few foods contain it (oily fish is the best); most is made in the skin when sunlight falls on it." } },
          { vi: "Bệnh còi xương", en: "Rickets", icon: "🦴", src: ["7.1:8.2", "7.1:8.3"], lead: { en: "lack causes", vi: "thiếu gây" },
            note: { vi: "Ít ra nắng hoặc sống xa xích đạo dễ thiếu vitamin D; trẻ em thiếu thì xương lớn không bình thường: **còi xương (rickets)**.",
                    en: "Little sun, or living far from the equator, can mean too little vitamin D; children's bones then grow wrongly: **rickets**." } }
        ] }
      ] },
      { id: "min", vi: "Chất khoáng", en: "Minerals", icon: "🪨", src: ["7.1:9", "7.1:9.0"], lead: { en: "include", vi: "gồm cả" },
        note: { vi: "Cần nhiều loại **chất khoáng (minerals)**; hai loại quan trọng nhất là calcium và sắt.",
                en: "We need many **minerals**; the two most important are calcium and iron." }, n: [
        { id: "ca", vi: "Calcium", en: "Calcium", icon: "🥛", src: ["7.1:9.1", "7.1:9.2"], lead: { en: "include", vi: "gồm" },
          note: { vi: "Xương và răng chứa calcium. Nguồn tốt: sữa và chế phẩm từ sữa, các loại hạt, hạnh nhân.",
                  en: "Bones and teeth contain calcium. Good sources: dairy foods, seeds and some nuts such as almonds." } },
        { id: "iron", vi: "Sắt", en: "Iron", icon: "🥩", src: ["7.1:10", "7.1:10.0"], lead: { en: "+", vi: "+" },
          note: { vi: "Sắt dùng để tạo hemoglobin; thiếu sắt thì máu chở được ít oxygen hơn.",
                  en: "Iron is used to make haemoglobin; with too little, the blood carries less oxygen." }, n: [
          { vi: "Bệnh thiếu máu", en: "Anaemia", icon: "😴", src: "7.1:10.1", lead: { en: "lack causes", vi: "thiếu gây" },
            note: { vi: "**Bệnh thiếu máu (anaemia)** làm người bệnh rất mệt mỏi.", en: "**Anaemia** makes a person feel very tired." } },
          { vi: "Thịt đỏ, rau xanh đậm", en: "Red meat, dark greens", icon: "🥬", src: "7.1:10.2", lead: { en: "is found in", vi: "có trong" },
            note: { vi: "Thịt (nhất là thịt đỏ), rau xanh đậm, nhiều loại cá, hải sản có vỏ, một số loại hạt.",
                    en: "Meat (especially red meat), dark green vegetables, many fish, shellfish and some seeds." } }
        ] }
      ] }
    ] },

    // ───────────── 7.2 A balanced diet ─────────────
    { id: "bal", vi: "Chế độ ăn cân bằng", en: "A balanced diet", icon: "⚖️", sec: "7.2", src: "7.2:0",
      note: { vi: "**Chế độ ăn cân bằng (balanced diet)**: đủ mọi loại chất dinh dưỡng và đúng lượng năng lượng.",
              en: "A **balanced diet** gives every kind of nutrient and the right amount of energy." }, n: [
      { vi: "Chế độ ăn = món ăn mỗi ngày", en: "Diet = food each day", icon: "🍽️", src: "7.2:0.1", lead: { en: "starts from", vi: "bắt đầu từ" },
        note: { vi: "**Chế độ ăn (diet)** là thức ăn em ăn hằng ngày; nó nên có một ít mọi loại chất dinh dưỡng.",
                en: "Your **diet** is the food you eat each day; it should have some of every nutrient." } },
      { vi: "Đủ chất, đủ năng lượng", en: "All nutrients, right energy", icon: "✅", src: "7.2:0.2", lead: { en: "gives", vi: "cho" },
        note: { vi: "Đủ mọi chất dinh dưỡng và vừa đúng năng lượng: đó là chế độ ăn cân bằng.",
                en: "Every nutrient, and just the right energy: that is what makes a diet balanced." } },
      { id: "ebal", vi: "Năng lượng vào ≈ ra", en: "Energy in ≈ energy out", icon: "🔁", src: ["7.2:1", "7.2:1.0"], lead: { en: "keeps", vi: "giữ" },
        note: { vi: "Mỗi ngày, năng lượng trong thức ăn nên xấp xỉ năng lượng em dùng hết.",
                en: "Each day the energy in your food should be about the same as the energy you use." }, n: [
        { vi: "Chủ yếu carb và béo", en: "Mostly carbs and fat", icon: "🍞", src: "7.2:1.1", lead: { en: "comes from", vi: "đến từ" },
          note: { vi: "Phần lớn năng lượng đến từ carbohydrate và chất béo.", en: "Most of the energy comes from carbohydrates and fat." } },
        { vi: "Megajoule (MJ)", en: "Megajoules (MJ)", icon: "📏", src: ["7.2:5", "7.2:5.1"], lead: { en: "is measured in", vi: "đo bằng" },
          note: { vi: "Nhu cầu năng lượng mỗi ngày tính bằng **megajoule (MJ)**; 1 MJ = 1 000 000 J.",
                  en: "Daily energy needs are given in **megajoules (MJ)**; 1 MJ = 1 000 000 J." }, n: [
          { vi: "Biểu đồ nhu cầu", en: "Chart of daily needs", icon: "📊", src: "7.2:5.0", lead: { en: "is shown by", vi: "thể hiện bằng" },
            note: { vi: "Sách có biểu đồ cột: số MJ mỗi ngày của em bé 3 tháng, trẻ 8 tuổi, nam và nữ 15 tuổi, nam và nữ 50 tuổi.",
                    en: "The book has a bar chart of MJ per day for a 3-month baby, an 8-year-old, boys and girls of 15, and men and women of 50." } }
        ] }
      ] },
      { vi: "Năng lượng dùng", en: "Energy used", icon: "🏃", src: "7.2:2", lead: { en: "depends on", vi: "tùy theo" },
        note: { vi: "Mỗi người dùng một lượng năng lượng khác nhau.", en: "Different people use different amounts of energy." }, n: [
        { vi: "Người năng động", en: "Active people", icon: "⚽", src: "7.2:2.0", lead: { en: "is higher for", vi: "cao hơn ở" },
          note: { vi: "Chơi thể thao, đi bộ, chạy nhiều thì dùng nhiều năng lượng; ít di chuyển thì dùng ít.",
                  en: "Lots of sport, walking or running uses more energy; moving little uses less." } },
        { vi: "Gen", en: "Genes", icon: "🧬", src: "7.2:2.1", lead: { en: "is set by", vi: "do" },
          note: { vi: "Gen làm cơ thể vài người dùng năng lượng nhanh hơn, dù làm cùng việc.",
                  en: "Some people's genes make their bodies use energy faster, even doing the same thing." } },
        { vi: "Đang lớn nhanh", en: "Growing fast", icon: "📈", src: "7.2:2.2", lead: { en: "rises when", vi: "tăng khi" },
          note: { vi: "Lớn nhanh cần thêm năng lượng cho tế bào phân chia.", en: "Fast growth needs extra energy for cells to divide." } },
        { vi: "Người cao", en: "Tall people", icon: "📐", src: "7.2:2.3", lead: { en: "is bigger for", vi: "lớn hơn ở" },
          note: { vi: "Người cao tốn nhiều năng lượng hơn để di chuyển cơ thể.", en: "A tall person uses more energy to move their body around." } }
      ] },
      { vi: "Nhu cầu khác nhau", en: "Different needs", icon: "👥", src: ["7.2:3", "7.2:3.0"], lead: { en: "depends on", vi: "phụ thuộc" },
        note: { vi: "Ai cũng cần nhiều vitamin và chất khoáng, nhưng lượng protein và carbohydrate thì mỗi người một khác.",
                en: "Everyone needs plenty of vitamins and minerals, but people need different amounts of protein and carbohydrate." }, n: [
        { vi: "Người trẻ đang lớn", en: "Growing young people", icon: "🧑", src: ["7.2:3.1", "7.2:3.2"], lead: { en: "are high for", vi: "cao ở" },
          note: { vi: "Cần nhiều protein để tạo tế bào mới, đủ carbohydrate nếu vận động nhiều, và một ít chất béo cho màng tế bào mới.",
                  en: "Plenty of protein for new cells, enough carbohydrate if very active, and some fat for new cell membranes." } },
        { vi: "Người ngồi nhiều", en: "People who sit a lot", icon: "🪑", src: ["7.2:4", "7.2:4.0"], lead: { en: "are low for", vi: "thấp ở" },
          note: { vi: "Ít vận động thì dùng ít năng lượng, nên cần ít carbohydrate và chất béo hơn.",
                  en: "Moving little uses less energy, so less carbohydrate and fat is needed." } },
        { id: "preg", vi: "Phụ nữ mang thai", en: "Pregnant women", icon: "🤰", src: ["7.2:4.1", "7.2:4.2"], lead: { en: "are special for", vi: "đặc biệt ở" },
          note: { vi: "Nhiều protein cho tế bào của em bé, nhiều sắt để tạo hemoglobin, nhiều calcium để xây xương em bé.",
                  en: "Lots of protein for the baby's cells, iron to make haemoglobin, and calcium to build the baby's bones." } }
      ] },
      { id: "fibre", vi: "Chất xơ", en: "Fibre", icon: "🌾", src: ["7.2:6", "7.2:6.0"], lead: { en: "also needs", vi: "còn cần" },
        note: { vi: "Ngoài sáu chất dinh dưỡng, em cần ăn nhiều **chất xơ (fibre)**.", en: "As well as the six nutrients, you need plenty of **fibre**." }, n: [
        { vi: "Không tiêu hóa được", en: "Not digested", icon: "🚫", src: ["7.2:6.1", "7.2:6.2"], lead: { en: "is", vi: "thì" },
          note: { vi: "Chất xơ không vào máu hay tế bào; nó đi hết ống tiêu hóa rồi ra ngoài theo phân. Vì thế nó không phải chất dinh dưỡng.",
                  en: "Fibre never enters the blood or cells; it passes through the gut and leaves in the faeces. So it is not a nutrient." } },
        { vi: "Táo bón", en: "Constipation", icon: "🚽", src: ["7.2:7", "7.2:7.0", "7.2:7.1"], lead: { en: "prevents", vi: "phòng" },
          note: { vi: "Chất xơ giữ hệ tiêu hóa khỏe, tránh **táo bón (constipation)**: phân bị ứ lại thay vì được thải ra.",
                  en: "Fibre keeps the gut healthy and prevents **constipation**, when faeces stay inside instead of leaving." } },
        { vi: "Cellulose", en: "Cellulose", icon: "🧱", src: "7.2:7.2", lead: { en: "is mostly", vi: "chủ yếu là" },
          note: { vi: "Thành tế bào thực vật làm bằng cellulose, nên thức ăn thực vật cho nhiều chất xơ.",
                  en: "Plant cell walls are made of cellulose, so plant foods give plenty of fibre." } },
        { vi: "Ngũ cốc, rau quả", en: "Cereals, fruit, vegetables", icon: "🥦", src: "7.2:7.3", lead: { en: "comes from", vi: "có trong" },
          note: { vi: "Ngũ cốc, hạt, trái cây, rau tươi: nhiều chất xơ, lại thường nhiều vitamin và chất khoáng.",
                  en: "Cereals, seeds, fruit and fresh vegetables: lots of fibre, and often vitamins and minerals too." } }
      ] },
      { id: "ftri", vi: "Tháp thực phẩm", en: "Food triangle", icon: "🔺", src: ["7.2:8", "7.2:8.0"], lead: { en: "is shown by", vi: "thể hiện ở" },
        note: { vi: "Nghĩ theo nhóm thực phẩm thì dễ hơn; phần càng rộng thì càng nên ăn nhiều.",
                en: "Thinking in food groups is easier; the wider the part, the more of your diet it should be." }, n: [
        { vi: "Cơm, bánh mì, mì ống", en: "Rice, bread, pasta", icon: "🍚", src: "7.2:8.1", lead: { en: "→ base", vi: "→ đáy" },
          note: { vi: "Phần lớn nhất: tinh bột và chất xơ, tốt nhất là ngũ cốc nguyên hạt.", en: "The biggest part: starch and fibre, best as wholegrain." } },
        { vi: "Trái cây và rau", en: "Fruit and vegetables", icon: "🍎", src: "7.2:8.2", lead: { en: "→ next", vi: "→ tầng hai" },
          note: { vi: "Nhiều rau quả tươi: chất khoáng, vitamin và chất xơ.", en: "Plenty of fresh fruit and vegetables: minerals, vitamins and fibre." } },
        { vi: "Thịt, cá, trứng, đậu, sữa", en: "Meat, fish, eggs, beans, milk", icon: "🥚", src: "7.2:8.3", lead: { en: "→ above", vi: "→ tầng ba" },
          note: { vi: "Khá nhiều nhóm này để có protein.", en: "A fair amount of these for protein." } },
        { vi: "Đồ ngọt, đồ chiên", en: "Sweets and fried food", icon: "🍩", src: "7.2:8.4", lead: { en: "→ top", vi: "→ đỉnh" },
          note: { vi: "Phần nhỏ nhất: đừng ăn quá nhiều.", en: "The smallest part: do not eat too much." } }
      ] },
      { vi: "Đừng ăn quá nhiều", en: "Not too much", icon: "⚠️", src: ["7.2:9", "7.2:9.0"], lead: { en: "warns", vi: "cảnh báo" },
        note: { vi: "Cần mọi chất dinh dưỡng, nhưng vài thứ không nên ăn quá nhiều.", en: "We need every nutrient, but some things should not be eaten in large amounts." }, n: [
        { vi: "Sâu răng, tiểu đường", en: "Tooth decay, diabetes", icon: "🦷", src: "7.2:9.1", lead: { en: "sugar causes", vi: "đường gây" },
          note: { vi: "Quá nhiều đường làm sâu răng và tăng nguy cơ **tiểu đường (diabetes)**.", en: "Too much sugar decays teeth and raises the risk of **diabetes**." } },
        { vi: "Tăng cân", en: "Weight gain", icon: "⚖️", src: "7.2:9.2", lead: { en: "excess fat adds", vi: "dư béo gây" },
          note: { vi: "Quá nhiều chất béo, dầu, carbohydrate làm tăng cân, đè nặng lên khớp, tim và cơ quan khác.",
                  en: "Too much fat, oil or carbohydrate adds weight, straining the joints, heart and other organs." } },
        { id: "heart", vi: "Bệnh tim", en: "Heart disease", icon: "❤️", src: "7.2:9.3", lead: { en: "animal fat risks", vi: "mỡ động vật gây" },
          note: { vi: "Ăn nhiều mỡ động vật làm tăng nguy cơ bệnh tim.", en: "Lots of animal fat raises the risk of heart disease." } }
      ] }
    ] },

    // ───────────── 7.3 Growth, development and health ─────────────
    { id: "grow", vi: "Sinh trưởng và sức khỏe", en: "Growth and health", icon: "🌱", sec: "7.3",
      note: { vi: "Lớn lên, **sự phát triển (development)**, tập thể dục và tác hại của thuốc lá.",
              en: "Growing, **development**, exercise and the harm done by smoking." }, n: [
      { id: "gth", vi: "Lớn lên", en: "Growth", icon: "📈", src: "7.3:0", lead: { en: "starts with", vi: "bắt đầu bằng" },
        note: { vi: "Lớn lên là tế bào phân chia, tế bào mới lớn ra rồi lại phân chia.", en: "Growth is cells dividing, the new cells growing, then dividing again." }, n: [
        { vi: "Một tế bào", en: "One single cell", icon: "🥚", src: "7.3:0.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Mỗi người khởi đầu là một tế bào; tế bào này chia thành hai.", en: "Every person begins as one cell, which divides into two." } },
        { vi: "Lớn ra rồi chia", en: "Grow, then divide", icon: "➗", src: "7.3:0.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Mỗi tế bào mới lớn lên rồi lại chia đôi, lặp đi lặp lại.", en: "Each new cell grows, then divides again, over and over." } },
        { vi: "Phôi", en: "Embryo", icon: "⚪", src: "7.3:0.3", lead: { en: "→ forms", vi: "→ tạo" },
          note: { vi: "Lúc đầu các tế bào giống nhau, tạo thành một khối cầu nhỏ: **phôi (embryo)**.", en: "At first the cells are all alike and form a small ball: the **embryo**." } },
        { vi: "Em bé trong bụng mẹ", en: "Baby inside the mother", icon: "👶", src: ["7.3:1", "7.3:1.0", "7.3:1.1"], lead: { en: "→ becomes", vi: "→ thành" },
          note: { vi: "Phôi lớn lên trong cơ thể mẹ; lúc chào đời em bé là một con người thu nhỏ.", en: "The embryo grows inside the mother; at birth the baby is a small human." } },
        { vi: "Lớn đến 18–20 tuổi", en: "Growing until 18–20", icon: "🧑", src: "7.3:1.2", lead: { en: "→ keeps going", vi: "→ tiếp tục" },
          note: { vi: "Sau khi sinh, cơ thể tiếp tục lớn đến khoảng 18–20 tuổi.", en: "After birth the body keeps growing until about 18–20 years old." } }
      ] },
      { id: "gneed", vi: "Lớn lên cần gì", en: "What growth needs", icon: "🍗", src: "7.3:2", lead: { en: "needs", vi: "cần" },
        note: { vi: "Người đang lớn cần đủ protein và năng lượng.", en: "Growing people need enough protein and energy." }, n: [
        { vi: "Protein trong tế bào", en: "Protein in cells", icon: "🧱", src: "7.3:2.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Tế bào chứa rất nhiều protein.", en: "Cells contain a lot of protein." } },
        { vi: "Năng lượng để chia", en: "Energy to divide", icon: "⚡", src: "7.3:2.1", lead: { en: "+", vi: "+" },
          note: { vi: "Tế bào cần năng lượng để phân chia.", en: "Cells need energy in order to divide." } },
        { vi: "Mẹ mang thai, trẻ nhỏ", en: "Pregnant women, children", icon: "🤰", src: "7.3:2.2", lead: { en: "matters most for", vi: "quan trọng với" },
          note: { vi: "Họ cần nhiều protein cùng đủ năng lượng cho tế bào phân chia.", en: "They need lots of protein, plus enough energy for cells to divide." } }
      ] },
      { id: "devel", vi: "Sự phát triển", en: "Development", icon: "🧒", src: ["7.3:3", "7.3:3.3"], lead: { en: "≠", vi: "≠" },
        note: { vi: "**Sự phát triển (development)**: những thay đổi từ một tế bào thành người lớn, không chỉ là to ra.",
                en: "**Development**: the changes from one cell to an adult, not just getting bigger." }, n: [
        { vi: "Mô và cơ quan", en: "Tissues and organs", icon: "🫀", src: "7.3:3.0", lead: { en: "forms", vi: "tạo ra" },
          note: { vi: "Khi phôi thành em bé, mọi mô và cơ quan được hình thành.", en: "As the embryo becomes a baby, all the tissues and organs form." } },
        { vi: "Biết đi, biết chạy", en: "Walking and running", icon: "🚶", src: "7.3:3.1", lead: { en: "allows", vi: "giúp" },
          note: { vi: "Cơ chân và xương chắc lên nên trẻ đi rồi chạy được.", en: "Leg muscles and bones get stronger, so a child can walk and then run." } },
        { vi: "Não học nói", en: "Brain learns to talk", icon: "🗣️", src: "7.3:3.2", lead: { en: "trains", vi: "rèn" },
          note: { vi: "Não phát triển khi trẻ học nói và chơi đồ chơi.", en: "The brain develops as a child learns to talk and play with toys." } }
      ] },
      { id: "stages", vi: "Các giai đoạn", en: "Life stages", icon: "🪜", src: ["7.3:4", "7.3:4.1"], lead: { en: "passes through", vi: "trải qua" },
        note: { vi: "Sơ sinh → tập đi → trẻ em → vị thành niên → trưởng thành (0 đến 20 tuổi).", en: "Baby → toddler → child → adolescent → adult (0 to 20 years)." }, n: [
        { vi: "Tốc độ khác nhau", en: "Different rates", icon: "🐢", src: "7.3:4.0", lead: { en: "go at", vi: "diễn ra với" },
          note: { vi: "Mỗi người lớn và phát triển nhanh chậm khác nhau, theo cách hơi khác nhau.", en: "Each person grows and develops at their own speed, in slightly different ways." } },
        { vi: "Không ranh giới rõ", en: "No sharp borders", icon: "🌫️", src: "7.3:4.2", lead: { en: "have", vi: "có" },
          note: { vi: "Giai đoạn này chuyển dần sang giai đoạn sau.", en: "One stage slowly merges into the next." } }
      ] },
      { id: "ex", vi: "Tập thể dục", en: "Exercise", icon: "🏃", src: ["7.3:5", "7.3:5.1"], lead: { en: "is helped by", vi: "nhờ" },
        note: { vi: "Như chế độ ăn, các lựa chọn lối sống khác cũng ảnh hưởng sức khỏe; tập thể dục đều đặn là một lựa chọn tốt.",
                en: "Like diet, other lifestyle choices affect health; regular exercise is a good one." }, n: [
        { id: "exuse", vi: "Ít tích mỡ", en: "Less fat stored", icon: "🔥", src: "7.3:5.2", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Tập luyện dùng bớt năng lượng trong thức ăn, nên không tích quá nhiều mỡ.", en: "Exercise uses some of the food's energy, so not too much is stored as fat." } },
        { vi: "Tim và cơ khỏe", en: "Strong heart and muscles", icon: "💪", src: "7.3:5.3", lead: { en: "builds", vi: "làm" },
          note: { vi: "Tim và cơ phải làm việc nặng nên khỏe lên.", en: "The heart and muscles work hard, so they get stronger." } },
        { vi: "Tinh thần vui", en: "A happier mood", icon: "😊", src: "7.3:5.3", lead: { en: "lifts", vi: "nâng" },
          note: { vi: "Tập thể dục giúp người ta vui vẻ, lạc quan hơn.", en: "Exercise helps people feel happier and more positive." } }
      ] },
      { id: "smoke", vi: "Hút thuốc lá", en: "Smoking", icon: "🚬", src: ["7.3:6", "7.3:6.0", "7.3:6.2"], lead: { en: "is harmed by", vi: "bị hại bởi" },
        note: { vi: "Hút thuốc hại sức khỏe người hút; khói thuốc chứa nhiều chất độc hại.", en: "Smoking harms the smoker's health; the smoke holds many harmful substances." }, n: [
        { vi: "Người xung quanh", en: "People nearby", icon: "👨‍👩‍👧", src: "7.3:6.1", lead: { en: "also harms", vi: "hại cả" },
          note: { vi: "Người vô tình hít phải khói cũng bị hại.", en: "People who breathe in the smoke without choosing to are harmed too." } },
        { id: "nic", vi: "Nicotine", en: "Nicotine", icon: "🔗", src: "7.3:7", lead: { en: "contains", vi: "chứa" },
          note: { vi: "**Nicotine** có trong khói thuốc; nó có thể làm người ta tỉnh táo.", en: "**Nicotine** is in tobacco smoke; it can make people feel alert." }, n: [
          { vi: "Gây nghiện", en: "Addictive", icon: "⛓️", src: ["7.3:7.0", "7.3:7.1"], lead: { en: "is", vi: "thì" },
            note: { vi: "Đã quen thì rất khó sống thiếu nó, nên bỏ thuốc rất khó.", en: "Once used to it, people find it very hard to do without, so quitting is hard." } },
          { vi: "Mạch máu hẹp", en: "Narrow blood vessels", icon: "🫀", src: "7.3:7.2", lead: { en: "causes", vi: "gây" },
            note: { vi: "Mạch máu hỏng và hẹp lại, máu khó đi qua; người hút dễ mắc bệnh tim hơn.", en: "Vessels are damaged and narrowed, so blood flows less easily; smokers get heart disease more often." } }
        ] },
        { vi: "Hắc ín", en: "Tar", icon: "🛢️", src: ["7.3:8", "7.3:8.0"], lead: { en: "leaves", vi: "để lại" },
          note: { vi: "**Hắc ín (tar)**: hỗn hợp chất sẫm màu, dính.", en: "**Tar**: a mixture of dark, sticky substances." }, n: [
          { vi: "Ung thư", en: "Cancer", icon: "⚠️", src: ["7.3:8.1", "7.3:8.2", "7.3:8.3"], lead: { en: "can cause", vi: "có thể gây" },
            note: { vi: "Vài chất trong hắc ín gây ung thư: tế bào chia mất kiểm soát và lan ra. Hút thuốc làm tăng nguy cơ nhiều loại ung thư, có ung thư phổi.",
                    en: "Some tar chemicals cause cancer: cells divide out of control and spread. Smoking raises the risk of many cancers, including lung cancer." } }
        ] },
        { id: "co", vi: "Carbon monoxide", en: "Carbon monoxide", icon: "☠️", src: ["7.3:9", "7.3:9.0"], lead: { en: "gives off", vi: "thải ra" },
          note: { vi: "**Carbon monoxide (CO)** là một khí độc.", en: "**Carbon monoxide** is a poisonous gas." }, n: [
          { id: "cohb", vi: "Bám vào hemoglobin", en: "Grabs haemoglobin", icon: "🩸", src: ["7.3:9.1", "7.3:9.2"], lead: { en: "acts as it", vi: "tác động khi" },
            note: { vi: "CO gắn vào hemoglobin trong hồng cầu, nên hemoglobin không chở oxygen được nữa.",
                    en: "CO joins onto haemoglobin in red blood cells, so the haemoglobin can no longer carry oxygen." } },
          { vi: "Thiếu oxygen, thiếu sức", en: "Less oxygen, less energy", icon: "🪫", src: "7.3:9.3", lead: { en: "leads to", vi: "dẫn đến" },
            note: { vi: "Tế bào không đủ oxygen để hô hấp, nên thiếu năng lượng.", en: "Cells get too little oxygen for respiration, so they lack energy." } }
        ] },
        { id: "part", vi: "Hạt bụi mịn", en: "Particulates", icon: "🌫️", src: ["7.3:10", "7.3:10.0"], lead: { en: "spreads", vi: "phát tán" },
          note: { vi: "**Hạt bụi mịn (particulates)**: hạt carbon và chất khác rất nhỏ trong khói.", en: "**Particulates**: tiny bits of carbon and other substances in smoke." }, n: [
          { vi: "Vỡ thành phế nang", en: "Broken alveoli walls", icon: "🫁", src: ["7.3:10.1", "7.3:10.2"], lead: { en: "cause", vi: "gây" },
            note: { vi: "Chúng kẹt trong phổi, làm vỡ thành phế nang: thay vì hàng triệu túi nhỏ là những khoảng trống lớn.",
                    en: "They get stuck in the lungs and break the alveoli walls: big spaces instead of millions of tiny air sacs." } },
          { vi: "Ít oxygen vào máu", en: "Less oxygen into blood", icon: "📉", src: "7.3:10.3", lead: { en: "leads to", vi: "dẫn đến" },
            note: { vi: "Phổi khó đưa đủ oxygen vào máu.", en: "It is hard for the lungs to get enough oxygen into the blood." } }
        ] }
      ] }
    ] },

    // ───────────── 7.4 Moving the body ─────────────
    { id: "move", vi: "Vận động cơ thể", en: "Moving the body", icon: "🦴", sec: "7.4",
      note: { vi: "Xương, khớp, cơ và gân cùng làm cơ thể chuyển động.", en: "Bones, joints, muscles and tendons work together to move the body." }, n: [
      { vi: "Bộ xương", en: "Skeleton", icon: "💀", src: ["7.4:0", "7.4:0.2"], lead: { en: "is held up by", vi: "được nâng bởi" },
        note: { vi: "Cơ thể động vật được nâng đỡ bởi **bộ xương (skeleton)**.", en: "An animal's body is supported by a **skeleton**." }, n: [
        { vi: "Bộ xương ngoài", en: "Exoskeleton", icon: "🐞", src: "7.4:0.3", lead: { en: "≠", vi: "≠" },
          note: { vi: "Côn trùng và chân khớp khác có **bộ xương ngoài (exoskeleton)**, nằm bên ngoài cơ thể.",
                  en: "Insects and other arthropods have an **exoskeleton** on the outside of the body." } },
        { id: "bones", vi: "Bộ xương người", en: "Our inner skeleton", icon: "🦴", src: "7.4:1", lead: { en: "in humans is", vi: "ở người là" },
          note: { vi: "Bộ xương người nằm bên trong cơ thể và làm bằng xương.", en: "The human skeleton is inside the body and made of bone." }, n: [
          { vi: "Tên các xương", en: "Bones named", icon: "🏷️", src: "7.4:1.0", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Không cần nhớ hết. Hình ghi: cranium, vertebral column, clavicle, scapula, sternum, rib, humerus, ulna, radius, carpals, pelvic girdle, femur, tibia, fibula.",
                    en: "No need to learn them all. The diagram shows: cranium, vertebral column, clavicle, scapula, sternum, rib, humerus, ulna, radius, carpals, pelvic girdle, femur, tibia, fibula." } },
          { vi: "Cứng, nhiều calcium", en: "Hard, full of calcium", icon: "🥛", src: "7.4:1.1", lead: { en: "is", vi: "thì" },
            note: { vi: "Xương cứng và chắc vì chứa nhiều calcium; thiếu calcium thì xương có thể phát triển không bình thường.",
                    en: "Bone is hard and strong because it holds a lot of calcium; with too little, bones may not develop properly." } },
          { vi: "Tế bào sống", en: "Living cells", icon: "🧫", src: "7.4:1.2", lead: { en: "contains", vi: "chứa" },
            note: { vi: "Xương có tế bào sống, nên cần cả protein để xương chắc khỏe.", en: "Bone has living cells, so protein is needed too for strong bones." } }
        ] }
      ] },
      { id: "joints", vi: "Khớp", en: "Joints", icon: "🔗", src: ["7.4:2", "7.4:2.0", "7.4:2.1", "7.4:2.2"], lead: { en: "bends only at", vi: "chỉ gập ở" },
        note: { vi: "Xương không uốn cong được; chỉ cử động ở nơi hai xương gặp nhau: **khớp (joints)**.",
                en: "Bones cannot bend; movement happens only where two bones meet: the **joints**." }, n: [
        { vi: "Khớp bản lề", en: "Hinge joints", icon: "🚪", src: ["7.4:3", "7.4:3.0"], lead: { en: "can be", vi: "có thể là" },
          note: { vi: "**Khớp bản lề (hinge joints)**: xương đi qua đi lại theo một hướng, như cánh cửa mở và đóng.",
                  en: "**Hinge joints**: the bone moves back and forth in one direction, like a door opening and closing." } },
        { vi: "Khớp cầu", en: "Ball-and-socket joints", icon: "⚽", src: "7.4:3.1", lead: { en: "or can be", vi: "hoặc là" },
          note: { vi: "**Khớp cầu (ball-and-socket joints)**: đầu tròn của một xương nằm trong hõm như cái chén của xương kia, quay được cả vòng.",
                  en: "**Ball-and-socket joints**: a round end of one bone sits in a cup-shaped hollow of the other, so it can turn in a full circle." } }
      ] },
      { vi: "Xương và khớp tay", en: "Arm bones and joints", icon: "💪", src: ["7.4:4", "7.4:4.0"], lead: { en: "includes", vi: "gồm" },
        note: { vi: "Cánh tay có khớp vai, khớp khuỷu, khớp cổ tay và các khớp ngón tay.", en: "The arm has the shoulder, elbow and wrist joints, and all the finger joints." }, n: [
        { vi: "Vai: khớp cầu", en: "Shoulder: ball-and-socket", icon: "🔄", src: ["7.4:4.1", "7.4:4.2"], lead: { en: "turns at", vi: "xoay ở" },
          note: { vi: "Xương cánh tay nối với xương bả vai bằng một khớp cầu ở vai.", en: "The humerus meets the scapula at a ball-and-socket joint in the shoulder." } },
        { vi: "Khuỷu: khớp bản lề", en: "Elbow: hinge", icon: "↩️", src: ["7.4:4.1", "7.4:4.2"], lead: { en: "bends at", vi: "gập ở" },
          note: { vi: "Khuỷu tay là khớp bản lề giữa xương cánh tay và hai xương cẳng tay.", en: "The elbow is a hinge joint between the humerus and the two forearm bones." } },
        { vi: "Cánh tay, quay, trụ", en: "Humerus, radius, ulna", icon: "🦴", src: ["7.4:4.1", "7.4:4.2"], lead: { en: "is built from", vi: "làm từ" },
          note: { vi: "Xương cánh tay (humerus) ở trên; xương quay (radius) và xương trụ (ulna) ở cẳng tay.", en: "The humerus is in the upper arm; the radius and ulna are in the forearm." } },
        { vi: "Cổ tay và ngón tay", en: "Wrist and fingers", icon: "✋", src: "7.4:4.2", lead: { en: "ends in", vi: "kết thúc ở" },
          note: { vi: "Nhiều xương cổ tay có khớp giữa chúng; xương bàn tay, xương ngón tay với các khớp bản lề.", en: "Many wrist bones with joints between them; hand bones, and finger bones with hinge joints." } }
      ] },
      { id: "mus", vi: "Cơ", en: "Muscles", icon: "💪", src: ["7.4:5", "7.4:5.0"], lead: { en: "is moved by", vi: "được cử động nhờ" },
        note: { vi: "Xương và khớp không tự cử động: **cơ (muscles)** làm xương chuyển động ở khớp.", en: "Bones and joints cannot move by themselves: **muscles** move the bones at the joints." }, n: [
        { vi: "Sự co cơ", en: "Contraction", icon: "↔️", src: "7.4:5.1", lead: { en: "work by", vi: "hoạt động nhờ" },
          note: { vi: "Tế bào cơ tự làm mình ngắn lại: **sự co cơ (contraction)**.", en: "Muscle cells can make themselves shorter: this is **contraction**." } },
        { id: "musen", vi: "Năng lượng từ glucose", en: "Energy from glucose", icon: "🔋", src: ["7.4:5.2", "7.4:5.3"], lead: { en: "use", vi: "dùng" },
          note: { vi: "Co cơ cần năng lượng từ hô hấp glucose; co càng nhiều càng tốn glucose.", en: "Contraction needs energy from respiring glucose; the more a muscle contracts, the more glucose it uses." } },
        { vi: "Chỉ kéo, không đẩy", en: "Pull, never push", icon: "🧲", src: ["7.4:9", "7.4:9.0", "7.4:9.3"], lead: { en: "can only", vi: "chỉ có thể" },
          note: { vi: "Cơ tạo lực khi ngắn lại, không tạo lực khi dài ra. Cơ chỉ làm hai việc: co hoặc dãn.", en: "A muscle makes a force as it shortens, not as it lengthens. It can only contract or relax." } }
      ] },
      { id: "ten", vi: "Gân", en: "Tendons", icon: "🪢", src: ["7.4:6", "7.4:6.0", "7.4:6.1"], lead: { en: "is pulled via", vi: "được kéo qua" },
        note: { vi: "Cơ co tạo lực kéo mạnh; nhiều cơ gắn vào xương bằng **gân (tendons)** dai, chắc.", en: "A contracting muscle pulls hard; many muscles are fixed to bones by tough **tendons**." }, n: [
        { vi: "Cơ → gân → xương", en: "Muscle → tendon → bone", icon: "➡️", src: "7.4:6.2", lead: { en: "pass on the pull", vi: "truyền lực kéo" },
          note: { vi: "Cơ co kéo gân, gân kéo xương, xương chuyển động ở khớp.", en: "The muscle pulls the tendon, the tendon pulls the bone, and the bone moves at the joint." } }
      ] },
      { vi: "Hai cơ cánh tay", en: "Biceps and triceps", icon: "🏋️", src: ["7.4:7", "7.4:7.0"], lead: { en: "uses", vi: "dùng" },
        note: { vi: "Hai cơ chính làm cử động cẳng tay ở khớp khuỷu.", en: "The two main muscles that move the forearm at the elbow." }, n: [
        { id: "bic", vi: "Cơ hai đầu", en: "Biceps", icon: "💪", src: ["7.4:7.1", "7.4:7.2"], lead: { en: "has at the front", vi: "phía trước có" },
          note: { vi: "**Cơ hai đầu (biceps)**: lớn nhất; «bi-» là hai, vì có hai gân gắn vào xương bả vai. Một hay hai cơ đều viết biceps.",
                  en: "The **biceps** is the biggest; 'bi-' means two, for its two tendons on the scapula. One biceps, two biceps." } },
        { id: "tri", vi: "Cơ ba đầu", en: "Triceps", icon: "🦾", src: "7.4:7.3", lead: { en: "has at the back", vi: "phía sau có" },
          note: { vi: "**Cơ ba đầu (triceps)**: cơ dài hơn, mảnh hơn ở mặt sau cánh tay trên.", en: "The **triceps** is the longer, thinner muscle at the back of the upper arm." } }
      ] },
      { id: "anta", vi: "Cặp cơ đối kháng", en: "Antagonistic muscles", icon: "🤼", src: ["7.4:10", "7.4:10.0", "7.4:10.1", "7.4:10.2"], lead: { en: "works by", vi: "làm việc nhờ" },
        note: { vi: "**Cặp cơ đối kháng (antagonistic muscles)**: một cơ co thì cơ kia dãn, kéo xương theo hai hướng ngược nhau.",
                en: "**Antagonistic muscles**: as one contracts the other relaxes, and they pull the bone in opposite directions." }, n: [
        { id: "bend", vi: "Gập tay", en: "Bending the arm", icon: "💪", src: ["7.4:8", "7.4:8.3"], lead: { en: "→ to bend", vi: "→ để gập" },
          note: { vi: "Cơ hai đầu co, cơ ba đầu dãn; xương quay bị kéo lên.", en: "The biceps contracts, the triceps relaxes; the radius is pulled up." }, n: [
          { vi: "Xung thần kinh", en: "Nerve impulse", icon: "⚡", src: "7.4:8.0", lead: { en: "starts with", vi: "bắt đầu bằng" },
            note: { vi: "Não gửi một xung điện dọc theo **nơron (neurone)** đến cơ hai đầu.", en: "The brain sends an electrical impulse along a **neurone** to the biceps." } },
          { vi: "Bả vai kéo xương quay", en: "Scapula pulls radius", icon: "🔧", src: ["7.4:8.1", "7.4:8.2"], lead: { en: "then shortens", vi: "rồi ngắn lại" },
            note: { vi: "Tế bào cơ co, cả bắp cơ ngắn lại; cơ gắn bả vai và xương quay nên hai xương bị kéo lại gần, khuỷu gập.",
                    en: "The muscle cells contract and the whole biceps shortens; it is fixed to the scapula and radius, so these are pulled closer and the elbow bends." } }
        ] },
        { vi: "Duỗi tay", en: "Straightening the arm", icon: "🤚", src: ["7.4:9.1", "7.4:9.2"], lead: { en: "→ to straighten", vi: "→ để duỗi" },
          note: { vi: "Cơ hai đầu không đẩy được; cơ ba đầu co, kéo xương trụ xuống, cơ hai đầu dãn.", en: "The biceps cannot push; the triceps contracts and pulls the ulna down while the biceps relaxes." } }
      ] },
      { id: "model", vi: "Mô hình cánh tay", en: "Model arm", icon: "🔩", src: ["7.4:11", "7.4:11.0"], lead: { en: "is tested with", vi: "được thử bằng" },
        note: { vi: "Tìm xem lực của «cơ hai đầu» đổi thế nào khi nó gắn ở chỗ khác nhau trên «xương quay». Cánh tay là một đòn bẩy (bài 3.4).",
                en: "Find how the 'biceps' force changes when it is fixed at different places on the 'radius'. The arm is a lever (topic 3.4)." }, n: [
        { vi: "Dụng cụ", en: "Apparatus", icon: "🧰", src: "7.4:11.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "«Xương cánh tay» gắn chặt; «xương quay» nối bằng chốt quay, có móc cách nhau 10 cm (móc 1 gần khuỷu); quả nặng ở đầu; lực kế.",
                  en: "A fixed 'humerus'; a 'radius' joined by a free pivot, with hooks 10 cm apart (hook 1 nearest the elbow); masses at the end; a forcemeter." } },
        { vi: "Cách làm", en: "Method", icon: "📋", src: ["7.4:11.2", "7.4:11.3"], lead: { en: "follows", vi: "làm theo" },
          note: { vi: "Treo quả nặng; kéo lực kế thẳng đứng ở móc 1 đến khi «xương quay» vuông góc, ghi số chỉ; làm lại với móc 2, 3, 4; thêm quả nặng rồi lặp lại.",
                  en: "Hang the masses; pull the forcemeter straight up at hook 1 until the 'radius' is at right angles, record it; repeat at hooks 2, 3, 4; add masses and repeat." } }
      ] }
    ] },

    // ───────────── ⚠️ Common mistakes ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️",
      note: { vi: "Ba chỗ hay nhầm trong chương này.", en: "Three things that are easy to mix up in this unit." }, n: [
      { vi: "Thức ăn ≠ chất dinh dưỡng", en: "Food ≠ nutrient", icon: "🍱", lead: { en: "warns", vi: "lưu ý" },
        note: { vi: "Một món ăn (cơm, cá) chứa nhiều chất dinh dưỡng khác nhau; chất dinh dưỡng là các chất bên trong món ăn.",
                en: "One food (rice, fish) holds several different nutrients; nutrients are the substances inside the food." } },
      { vi: "Lớn lên ≠ phát triển", en: "Growth ≠ development", icon: "📏", lead: { en: "reminds", vi: "nhắc" },
        note: { vi: "Lớn lên là to ra nhờ tế bào phân chia; phát triển là thêm mô, cơ quan và kĩ năng mới.",
                en: "Growth is getting bigger as cells divide; development is gaining new tissues, organs and skills." } },
      { vi: "Cơ dãn ≠ cơ đẩy", en: "Relaxing ≠ pushing", icon: "🙅", lead: { en: "corrects", vi: "sửa" },
        note: { vi: "Cơ dãn không đẩy xương đi đâu cả; xương quay về chỗ cũ là do cơ kia co lại kéo.",
                en: "A relaxing muscle does not push the bone; the bone moves back because the other muscle contracts and pulls it." } }
    ] }
  ] },
  links: [
    { a: "fibre", b: "nutri", vi: "≠", en: "≠" },
    { a: "glu", b: "musen", vi: "cung cấp", en: "fuels" },
    { a: "vitd", b: "ca", vi: "giúp hấp thụ", en: "helps absorb" },
    { a: "ca", b: "bones", vi: "làm chắc", en: "hardens" },
    { a: "cohb", b: "iron", vi: "chặn Hb nhờ", en: "blocks Hb made by" },
    { a: "prot", b: "gneed", vi: "xây tế bào cho", en: "builds cells for" },
    { a: "ebal", b: "store", vi: "thiếu thì lấy", en: "shortfall uses" },
    { a: "exuse", b: "fatst", vi: "làm giảm", en: "shrinks" },
    { a: "fat", b: "heart", vi: "quá nhiều gây", en: "too much risks" },
    { a: "nic", b: "heart", vi: "cũng tăng", en: "also raises" },
    { a: "preg", b: "gneed", vi: "cần nhiều", en: "needs plenty" },
    { a: "model", b: "bic", vi: "mô phỏng", en: "models the" },
    { a: "iod", b: "carb", vi: "nhận ra", en: "detects" }
  ]
});
