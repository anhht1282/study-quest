// 🧠 Concept map — Unit 7 Microorganisms in the environment (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 7, full: true,
  // Only pure class activities (drawing, discussing, card games, self-assessment, debate project) or questions with no new fact
  skip: [
    "7.1:0.2", "7.1:6.3", "7.1:9.2", "7.1:10.3",
    "7.2:0.2", "7.2:7.1", "7.2:9.3", "7.2:10", "7.2:11.0", "7.2:11.1", "7.2:11.2",
    "7.3:0.2", "7.3:5.0", "7.3:5.2", "7.3:6.0", "7.3:6.1", "7.3:9.2", "7.3:10.3", "7.3:11.3",
    "7.4:0.1", "7.4:4.3", "7.4:6.2", "7.4:7.1", "7.4:7.2", "7.4:8.3"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    colony: { fig: "7.1:5", steps: [0, 2, 3] },
    airsteps: { fig: "7.1:8", steps: [0, 1, 2, 3] },
    chain: { fig: "7.2:3", steps: [2, 2, 4, 3, 3] },
    web: { fig: "7.2:9", steps: [1, 4, 3, null] },
    dec: { fig: "7.3:4", steps: [3, 0, 2, null] },
    breadsteps: { fig: "7.3:8", steps: [0, 1, 2, 3, 4] },
    nutr: { fig: "7.4:3", steps: [2, 3, 4] },
    arrows: { fig: "7.4:6", steps: [3, 2] },
    ban: { fig: "7.4:10", steps: [1, 4] }
  },
  root: { vi: "Vi sinh vật & môi trường", en: "Microbes in the environment", icon: "🦠",
    note: { vi: "Vi sinh vật có ở khắp nơi và có vai trò lớn trong chuỗi, lưới thức ăn và sự phân huỷ.",
            en: "Microorganisms are everywhere and play a big part in food chains, food webs and decay." },
    n: [
    // ───────────── 7.1 Microorganisms ─────────────
    { id: "micro", vi: "Vi sinh vật", en: "Microorganisms", icon: "🔬", sec: "7.1", src: ["7.1:0", "7.1:1", "7.1:1.0"],
      note: { vi: "**Vi sinh vật (microorganism)**: sinh vật nhỏ đến mức chỉ nhìn rõ qua kính hiển vi. Gồm **vi khuẩn (bacteria)**, **nấm (fungi)** cực nhỏ, **động vật nguyên sinh (protozoa)**, **tảo (algae)**.",
              en: "A **microorganism** is a living organism so small you can only see it clearly with a microscope. Kinds: **bacteria**, microscopic **fungi**, **protozoa**, **algae**." }, n: [
      { vi: "Tế bào", en: "Cells", icon: "🧫", src: "7.1:0.0", lead: { en: "are made of", vi: "được tạo từ" },
        note: { vi: "Giống mọi sinh vật, vi sinh vật được cấu tạo từ tế bào.", en: "Like all living organisms, microorganisms are made of cells." }, n: [
        { vi: "Chỉ một: đơn bào", en: "Just one: single-celled", icon: "1️⃣", src: "7.1:0.1", lead: { en: "often number", vi: "thường chỉ có" },
          note: { vi: "Nhiều vi sinh vật chỉ có một tế bào: chúng là sinh vật **đơn bào (single-celled)**.",
                  en: "Many microorganisms are made of only one cell: they are **single-celled**." } }
      ] },
        { id: "bact", vi: "Vi khuẩn", en: "Bacteria", icon: "🦠", src: "7.1:2", lead: { en: "include", vi: "gồm có" },
          note: { vi: "**Vi khuẩn (bacteria)** có ở khắp nơi; mỗi con chỉ là một tế bào, nhỏ hơn tế bào động, thực vật rất nhiều.",
                  en: "**Bacteria** are everywhere; each one is just one cell, much smaller than animal or plant cells." }, n: [
          { vi: "Một con: bacterium", en: "One: a bacterium", icon: "🔹", src: "7.1:2.0", lead: { en: "one is called", vi: "một con gọi là" },
            note: { vi: "“Bacteria” là số nhiều; một con vi khuẩn là “bacterium”.", en: "'Bacteria' is plural; one of them is a 'bacterium'." } },
          { vi: "Khoảng 1000 con mỗi mm", en: "About 1000 per mm", icon: "📏", src: "7.1:2.1", lead: { en: "line up", vi: "xếp nối được" },
            note: { vi: "Khoảng 1000 vi khuẩn (loại trong ảnh) xếp nối đuôi vừa khoảng giữa hai vạch milimét: 1 mm.",
                    en: "About 1000 of the bacteria in the book, lined up end to end, fit between two millimetre marks: 1 mm." } },
          { vi: "Phần lớn vô hại", en: "Mostly harmless", icon: "😊", src: "7.1:2.2", lead: { en: "are", vi: "phần lớn" },
            note: { vi: "Phần lớn vi khuẩn vô hại; chỉ một số ít loại làm ta bị ốm.", en: "Most bacteria are harmless; only a few kinds can make you ill." }, n: [
            { vi: "Vi khuẩn đường ruột", en: "Gut bacteria", icon: "🫃", src: "7.1:2.3", lead: { en: "include", vi: "gồm cả" },
              note: { vi: "Vi khuẩn sống trong hệ tiêu hoá của ta hoàn toàn vô hại.", en: "The bacteria that live in our digestive systems are completely harmless." } }
          ] }
        ] },
        { id: "fungi", vi: "Nấm", en: "Fungi", icon: "🍄", src: "7.1:3", lead: { en: "also include", vi: "còn có" },
          note: { vi: "**Nấm (fungi)** không phải lúc nào cũng là vi sinh vật: **nấm mũ (mushroom)** và **nấm độc (toadstool)** to, dễ thấy.",
                  en: "**Fungi** are not always microorganisms: **mushrooms** and **toadstools** are large and easy to see." }, n: [
          { vi: "Một cái: fungus", en: "One: a fungus", icon: "🔸", src: "7.1:3.0", lead: { en: "one is called", vi: "một cái gọi là" },
            note: { vi: "“Fungi” là số nhiều, số ít là “fungus”.", en: "'Fungi' is plural; the singular is 'fungus'." } },
          { vi: "Loại cực nhỏ", en: "The microscopic ones", icon: "🔎", src: "7.1:1.1", lead: { en: "count only as", vi: "chỉ tính" },
            note: { vi: "Chữ “cực nhỏ” (microscopic) quan trọng: chỉ những nấm rất nhỏ mới là vi sinh vật.",
                    en: "The word 'microscopic' matters: only very small fungi are microorganisms." } },
          { vi: "Nấm mũ, nấm độc", en: "Mushrooms, toadstools", icon: "🍄", src: "7.1:3.1", lead: { en: "can grow big as", vi: "có thể to như" },
            note: { vi: "**Nấm mũ** và **nấm độc** chỉ là một phần cơ thể nấm, và chỉ mọc vào một số thời điểm trong năm.",
                    en: "**Mushrooms** and **toadstools** are only part of the fungus's body, and only grow at certain times of year." } },
          { vi: "Đám sợi rất mảnh", en: "A tangle of thin threads", icon: "🧵", src: "7.1:3.2", lead: { en: "mostly are", vi: "phần lớn là" },
            note: { vi: "Phần lớn thời gian nấm chỉ là đám sợi rất mảnh, thường mọc dưới đất hoặc trong khúc gỗ chết.",
                    en: "Most of the time a fungus is just a tangle of very thin threads, often under the ground or inside a dead log." }, n: [
            { vi: "Kính hiển vi để thấy", en: "A microscope to be seen", icon: "🔬", src: "7.1:3.3", lead: { en: "need", vi: "cần" },
              note: { vi: "Các sợi mảnh đến mức khó thấy nếu không dùng kính hiển vi.", en: "The threads are so thin that they are difficult to see without a microscope." } }
          ] },
          { id: "yeast", vi: "Nấm men", en: "Yeast", icon: "🍇", src: "7.1:4", lead: { en: "include", vi: "gồm có" },
            note: { vi: "Có loại nấm chỉ gồm tế bào đơn lẻ nên chắc chắn là vi sinh vật, ví dụ **nấm men (yeast)**.",
                    en: "Some fungi are made only of single cells, so they are definitely microorganisms – for example **yeast**." }, n: [
            { vi: "Tế bào đơn, không sợi", en: "Single cells, not threads", icon: "⚪", src: "7.1:4.0", lead: { en: "is made of", vi: "gồm" },
              note: { vi: "Nấm men gồm tế bào đơn lẻ chứ không phải sợi, và không tạo ra nấm mũ hay nấm độc.",
                      en: "Yeast is made of single cells, not threads, and never produces mushrooms or toadstools." } },
            { vi: "Lớp bột trắng trên nho", en: "White powder on grapes", icon: "🍇", src: "7.1:4.1", lead: { en: "forms", vi: "tạo thành" },
              note: { vi: "Lớp “bột” trắng trên quả nho là hàng triệu tế bào nấm men; chúng ăn đường trong quả nho.",
                      en: "The white 'powder' on grapes is millions of yeast cells; they feed on the sugar in the grapes." } },
            { vi: "Nảy chồi", en: "Budding", icon: "🌱", src: "7.1:4.2", lead: { en: "reproduces by", vi: "sinh sản bằng" },
              note: { vi: "Qua kính hiển vi thấy chồi nhỏ mọc ra từ một số tế bào: đó là cách nấm men sinh sản.",
                      en: "Through a microscope you see little buds growing out of some cells: this is how yeast reproduces." } }
          ] }
        ] },
      { vi: "Virus, còn nhỏ hơn", en: "Viruses, even smaller", icon: "🧬", src: "7.1:4.3", lead: { en: "≠", vi: "≠" },
        note: { vi: "Virus còn nhỏ hơn vi khuẩn, nhưng thường không được gọi là vi sinh vật (sách hỏi vì sao).",
                en: "Viruses are even smaller than bacteria, but they are not usually called microorganisms (the book asks why)." } },
      { id: "colony", vi: "Khuẩn lạc", en: "Colony", icon: "🔵", src: "7.1:5", lead: { en: "grow into a", vi: "lớn thành" },
        note: { vi: "Một tế bào vi khuẩn hay nấm phân chia nhiều lần tạo thành **khuẩn lạc (colony)**, đủ lớn để nhìn bằng mắt thường.",
                en: "One cell of a bacterium or fungus divides again and again to make a **colony**, big enough to see with your eyes." }, n: [
        { vi: "Một vi sinh vật vô hình", en: "One unseen microbe", icon: "🫥", src: "7.1:5.0", lead: { en: "starts from", vi: "bắt đầu từ" },
          note: { vi: "Một vi sinh vật riêng lẻ quá nhỏ, không thấy được nếu không có kính hiển vi.", en: "A single microorganism is too small to see without a microscope." } },
        { vi: "Phân chia lặp đi lặp lại", en: "Dividing again and again", icon: "➗", src: "7.1:5.1", lead: { en: "grows by", vi: "lớn lên nhờ" },
          note: { vi: "Được để phát triển, tế bào đó phân chia lặp đi lặp lại thành rất nhiều tế bào.", en: "Left to grow, that cell divides again and again into a collection of many cells." } },
        { vi: "Thấy bằng mắt thường", en: "Seen without a microscope", icon: "👀", src: "7.1:5.2", lead: { en: "is big enough", vi: "đủ lớn để" },
          note: { vi: "Tập hợp tế bào này là khuẩn lạc; nó đủ lớn để thấy mà không cần kính hiển vi.", en: "This collection of cells is a colony; it is big enough to see without a microscope." } }
      ] },
      { id: "petri", vi: "Đĩa Petri", en: "Petri dish", icon: "🧫", src: ["7.1:6", "7.1:6.0"], lead: { en: "are grown in a", vi: "được nuôi trong" },
        note: { vi: "Nuôi vi sinh vật an toàn trong phòng thí nghiệm, trong **đĩa Petri (Petri dish)** có **thạch agar (agar jelly)**.",
                en: "Microorganisms are grown safely in the laboratory, in a **Petri dish** containing **agar jelly**." }, n: [
        { id: "agar", vi: "Thạch agar", en: "Agar jelly", icon: "🍮", src: "7.1:6.1", lead: { en: "holds", vi: "chứa" },
          note: { vi: "**Thạch agar**: loại thạch đặc biệt trong đĩa Petri, chứa chất dinh dưỡng cho vi sinh vật.",
                  en: "**Agar jelly**: a special jelly in the Petri dish; it contains nutrients for the microorganisms." } },
        { vi: "Vô trùng: hết vật sống", en: "Sterile: nothing alive", icon: "🧼", src: "7.1:6.2", lead: { en: "must be", vi: "phải được" },
          note: { vi: "**Vô trùng (sterile)**: mọi sinh vật sống có trên đĩa và thạch đều đã bị giết.",
                  en: "**Sterile** means that any living organisms on the dish and jelly have been killed." } }
      ] },
      { vi: "Nuôi vi sinh vật từ không khí", en: "Growing microbes from air", icon: "🌬️", src: ["7.1:7", "7.1:7.0"], lead: { en: "float in", vi: "trôi nổi trong" },
        note: { vi: "Vi sinh vật nhỏ đến mức trôi nổi trong không khí. Thí nghiệm dùng thạch agar để nuôi vi khuẩn và nấm từ không khí.",
                en: "Microorganisms are so small they float in the air. The experiment uses agar jelly to grow bacteria and fungi from the air." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "7.1:7.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Đĩa Petri vô trùng có thạch agar vô trùng, băng dính, bút viết được lên nhựa.",
                  en: "A sterile Petri dish with sterile agar jelly, sticky tape, a pen that writes on plastic." } },
        { vi: "Lưu ý an toàn", en: "Safety rules", icon: "⚠️", lead: { en: "follows", vi: "tuân theo" },
          note: { vi: "Hai lưu ý an toàn trước khi làm.", en: "Two safety rules before you start." }, n: [
          { vi: "Thở, nói trên mặt thạch", en: "Breathing over the jelly", icon: "😮‍💨", src: "7.1:7.2", lead: { en: "forbid", vi: "cấm" },
            note: { vi: "Không thở hay nói ngay trên mặt thạch – không muốn nuôi vi khuẩn từ hơi thở.",
                    en: "Do not breathe or talk over the jelly – you do not want to grow bacteria from your breath." } },
          { vi: "Nắp đậy sau bước 2", en: "The lid on after step 2", icon: "🔒", src: "7.1:7.3", lead: { en: "keep", vi: "giữ" },
            note: { vi: "Vi sinh vật nuôi được rất khó có hại, nhưng giữ nắp để không chạm vào hay hít phải chúng.",
                    en: "The microbes are very unlikely to be harmful, but keep the lid on so you cannot touch them or breathe them in." } }
        ] },
        { id: "airsteps", vi: "Các bước làm", en: "Steps to follow", icon: "📋", src: "7.1:8", lead: { en: "is done in", vi: "làm theo" },
          note: { vi: "Mở nắp, đậy và dán nắp, lật úp đĩa, ghi tên, để vài ngày.", en: "Open the lid, put it back and tape it, turn the dish over, label it, leave it a few days." }, n: [
          { vi: "Mở nắp 5–10 phút", en: "Lid off for 5–10 minutes", icon: "🔓", src: "7.1:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Mở nắp khoảng 5–10 phút cho vi sinh vật trong không khí rơi lên thạch.", en: "Leave the dish open for about 5–10 minutes so microbes in the air get onto the jelly." } },
          { vi: "Đậy, dán băng dính", en: "Lid back on, taped", icon: "🩹", src: "7.1:8.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Đậy nắp lại, dùng băng dính dán chặt nắp vào đĩa.", en: "Put the lid back and fasten it onto the dish with sticky tape." } },
          { vi: "Lật úp đĩa", en: "Dish upside down", icon: "🔄", src: "7.1:8.2", lead: { en: "→ third", vi: "→ thứ ba" },
            note: { vi: "Lật úp để giọt nước đọng không tạo vũng trên thạch – vũng nước có thể làm vi sinh vật chết đuối.",
                    en: "Turn it over so water droplets do not make puddles on the jelly – puddles might drown the microbes." } },
          { vi: "Ghi tên, để vài ngày", en: "Label, leave a few days", icon: "🏷️", src: "7.1:8.3", lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Ghi tên và ngày lên đáy đĩa; để đĩa nơi an toàn vài ngày, không mở nắp.", en: "Write your name and the date on the bottom; leave it somewhere safe for a few days, lid on." } }
        ] },
        { vi: "Khuẩn lạc sau vài ngày", en: "Colonies after a few days", icon: "🔍", src: ["7.1:9", "7.1:9.0"], lead: { en: "→ shows", vi: "→ cho thấy" },
          note: { vi: "Sau vài ngày thấy khuẩn lạc vi khuẩn và nấm trên thạch; mỗi khuẩn lạc bắt đầu từ một vi sinh vật.",
                  en: "After a few days you see colonies of bacteria and fungi on the jelly; each colony began as one microorganism." }, n: [
          { vi: "Mép nhẵn", en: "Smooth edges", icon: "⚪", src: "7.1:9.1", lead: { en: "of bacteria have", vi: "vi khuẩn có" },
            note: { vi: "Khuẩn lạc vi khuẩn thường có mép nhẵn.", en: "Colonies of bacteria usually have smooth edges." } },
          { vi: "Xù lông, mép xù xì", en: "Furry, rough edges", icon: "🟤", src: "7.1:9.1", lead: { en: "of fungi have", vi: "của nấm có" },
            note: { vi: "Khuẩn lạc nấm thường xù như lông hoặc có mép xù xì.", en: "Colonies of fungi are usually furry or have rough edges." } }
        ] }
      ] },
      { vi: "Nước ao", en: "Pond water", icon: "💧", src: ["7.1:10", "7.1:10.0"], lead: { en: "live in", vi: "sống trong" },
        note: { vi: "Soi nước ao qua kính hiển vi thấy nhiều sinh vật nhỏ: tảo (giống thực vật) và động vật nguyên sinh (giống động vật).",
                en: "Pond water under a microscope has many tiny organisms: algae (plant-like) and protozoa (animal-like)." }, n: [
        { id: "algae", vi: "Tảo", en: "Algae", icon: "🌿", src: "7.1:10.1", lead: { en: "has plant-like", vi: "có loại như cây" },
          note: { vi: "**Tảo (algae)**: sinh vật nhỏ giống thực vật (số ít: alga).", en: "**Algae** are tiny plant-like organisms (singular: alga)." } },
        { id: "proto", vi: "Động vật nguyên sinh", en: "Protozoa", icon: "🦐", src: "7.1:10.1", lead: { en: "has animal-like", vi: "có loại như thú" },
          note: { vi: "**Động vật nguyên sinh (protozoa)**: sinh vật giống động vật (số ít: protozoan).", en: "**Protozoa** are animal-like organisms (singular: protozoan)." } },
        { vi: "Vi sinh vật đa bào", en: "Microbes with many cells", icon: "🔗", src: "7.1:10.2", lead: { en: "also holds", vi: "còn có" },
          note: { vi: "Một số vi sinh vật trong giọt nước ao không phải đơn bào; sách hỏi tế bào của chúng sắp xếp thế nào.",
                  en: "Some microorganisms in a drop of pond water are not single-celled; the book asks how their cells are arranged." } }
      ] }
    ] },

    // ───────────── 7.2 Food chains and webs ─────────────
    { id: "food", vi: "Chuỗi và lưới thức ăn", en: "Food chains and webs", icon: "🕸️", sec: "7.2", src: ["7.2:1", "7.2:1.0", "7.2:1.2"],
      note: { vi: "Vi sinh vật có vai trò quan trọng trong môi trường, kể cả trong **chuỗi thức ăn (food chains)** và **lưới thức ăn (food webs)**.",
              en: "Microorganisms have important roles in the environment, including in **food chains** and **food webs**." }, n: [
      { vi: "Sinh thái học", en: "Ecology", icon: "🌍", src: "7.2:0", lead: { en: "are studied in", vi: "được học trong" },
        note: { vi: "**Sinh thái học (ecology)** nghiên cứu sinh vật trong môi trường sống; các sinh vật sống cùng nhau ảnh hưởng lẫn nhau.",
                en: "**Ecology** is the study of organisms in their environment; organisms that live together affect one another." }, n: [
        { vi: "Loài này ăn loài kia", en: "One animal eats another", icon: "🐅", src: "7.2:0.0", lead: { en: "looks at how", vi: "xét xem" },
          note: { vi: "Ví dụ: một loài động vật có thể ăn một loài động vật khác.", en: "For example, one species of animal may eat another animal." } },
        { vi: "Cây che chở con vật", en: "A plant shelters an animal", icon: "🌳", src: "7.2:0.1", lead: { en: "also sees how", vi: "cũng xét" },
          note: { vi: "Ví dụ: một cây có thể là chỗ trú ẩn cho một con vật.", en: "For example, a plant may provide shelter for an animal." } }
      ] },
      { id: "sun", vi: "Năng lượng Mặt Trời", en: "Energy from the Sun", icon: "☀️", src: ["7.2:2", "7.2:1.1"], lead: { en: "pass on", vi: "truyền" },
        note: { vi: "Chuỗi, lưới thức ăn tả năng lượng (dưới dạng thức ăn) truyền đi. Năng lượng bắt đầu từ Mặt Trời: cây dùng ánh sáng để tự tạo thức ăn.",
                en: "Chains and webs show energy, as food, being passed on. It begins in the Sun: plants use energy from sunlight to make their own food." }, n: [
        { vi: "Thức ăn ta ăn", en: "The food we eat", icon: "🍗", src: "7.2:2.0", lead: { en: "reaches us in", vi: "tới ta qua" },
          note: { vi: "Arun ăn trưa gà và cơm; bữa ăn cho bạn nhiều năng lượng. Thức ăn cho ta năng lượng.",
                  en: "Arun has chicken and rice for lunch; it gives him a lot of energy. Food gives you energy." } },
        { vi: "Ánh sáng mặt trời", en: "Sunlight", icon: "🌞", src: "7.2:2.1", lead: { en: "reaches Earth in", vi: "tới Trái Đất qua" },
          note: { vi: "Năng lượng từ Mặt Trời tới Trái Đất qua ánh sáng mặt trời.", en: "Energy from the Sun reaches the Earth in sunlight." } },
        { vi: "Rễ, thân, quả và lá", en: "Roots, stems, fruits, leaves", icon: "🥕", src: "7.2:2.2", lead: { en: "is stored in", vi: "được trữ trong" },
          note: { vi: "Một phần năng lượng ánh sáng đi vào thức ăn cây dự trữ trong rễ, thân, quả và lá.",
                  en: "Some of the energy from sunlight goes into the food the plant stores in its roots, stems, fruits and leaves." } }
      ] },
      { id: "chain", vi: "Chuỗi thức ăn", en: "Food chain", icon: "➡️", src: ["7.2:3", "7.2:3.1"], lead: { en: "include a", vi: "gồm" },
        note: { vi: "**Chuỗi thức ăn (food chain)** cho thấy năng lượng đi từ Mặt Trời vào cây lúa, rồi vào cơ thể Arun.",
                en: "A **food chain** shows how energy passes from the Sun into the rice and then into Arun's body." }, n: [
        { vi: "Sự truyền năng lượng", en: "Energy transfer", icon: "🔁", src: ["7.2:3", "7.2:3.0"], lead: { en: "shows", vi: "thể hiện" },
          note: { vi: "Con vật (như Arun) ăn một phần của cây là ăn thức ăn cây tạo ra: đó là sự truyền năng lượng.",
                  en: "An animal (such as Arun) eating part of a plant eats the food the plant made: this is energy transfer." } },
        { id: "arrow", vi: "Mũi tên = năng lượng", en: "Arrows = energy flow", icon: "↗️", src: "7.2:3.2", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Mũi tên chỉ năng lượng truyền từ Mặt Trời tới cây, tới hạt gạo, rồi tới Arun.",
                  en: "The arrows show energy passing from the Sun to the plant, then to the rice, then to Arun." } },
        { vi: "Gà ăn lúa mì → Arun", en: "Wheat → chicken → Arun", icon: "🐔", src: "7.2:7.0", lead: { en: "can also be", vi: "cũng có thể là" },
          note: { vi: "Con gà Arun ăn đã ăn lúa mì: Mặt Trời → lúa mì → gà → Arun.", en: "The chicken Arun ate had eaten wheat: Sun → wheat → chicken → Arun." } },
        { id: "prod", vi: "Sinh vật sản xuất", en: "Producer", icon: "🌾", src: "7.2:4", lead: { en: "starts with a", vi: "bắt đầu bằng" },
          note: { vi: "Sinh vật đầu tiên của chuỗi là **sinh vật sản xuất (producer)**.", en: "The first organism in a food chain is a **producer**." }, n: [
          { vi: "Thức ăn từ ánh sáng", en: "Food from sunlight", icon: "🌞", src: "7.2:4.0", lead: { en: "makes", vi: "tạo ra" },
            note: { vi: "Thực vật dùng năng lượng từ Mặt Trời để sản xuất thức ăn.", en: "Plants use energy from the Sun to produce food." } },
          { vi: "Một cây xanh", en: "A plant", icon: "🌱", src: "7.2:4.1", lead: { en: "is always", vi: "luôn là" },
            note: { vi: "Vì vậy chuỗi thức ăn luôn bắt đầu bằng một thực vật.", en: "So a food chain always begins with a plant." } }
        ] },
        { id: "cons", vi: "Sinh vật tiêu thụ", en: "Consumers", icon: "🍽️", src: "7.2:5", lead: { en: "goes on with", vi: "tiếp theo là" },
          note: { vi: "Mọi sinh vật còn lại là **sinh vật tiêu thụ (consumers)**; động vật luôn là sinh vật tiêu thụ.",
                  en: "All the other organisms are **consumers**; animals are always consumers." }, n: [
          { vi: "Thức ăn có sẵn", en: "Ready-made food", icon: "🥗", src: ["7.2:5.0", "7.2:5.1"], lead: { en: "eat", vi: "ăn" },
            note: { vi: "Động vật phải ăn thức ăn có sẵn để có năng lượng: chúng tiêu thụ thực vật hoặc động vật khác.",
                    en: "Animals have to eat ready-made food for energy: they consume plants or other animals." } },
          { id: "herb", vi: "Động vật ăn thực vật", en: "Herbivores", icon: "🦓", src: ["7.2:6", "7.2:6.0"], lead: { en: "that eat plants", vi: "ăn thực vật là" },
            note: { vi: "**Động vật ăn thực vật (herbivores)** chỉ tiêu thụ thực vật.", en: "**Herbivores** consume only plants." } },
          { vi: "Động vật ăn thịt", en: "Carnivores", icon: "🐆", src: ["7.2:6", "7.2:6.1"], lead: { en: "that eat animals", vi: "ăn động vật là" },
            note: { vi: "**Động vật ăn thịt (carnivores)** tiêu thụ động vật khác.", en: "**Carnivores** consume other animals." } },
          { vi: "Kẻ săn mồi, con mồi", en: "Predators and prey", icon: "🦅", src: "7.2:7", lead: { en: "that hunt are", vi: "đi săn là" },
            note: { vi: "**Kẻ săn mồi (predators)** bắt, giết và ăn động vật khác; con bị ăn là **con mồi (prey)** của chúng.",
                    en: "**Predators** catch, kill and eat other animals; the animals they eat are their **prey**." } }
        ] }
      ] },
      { id: "web", vi: "Lưới thức ăn", en: "Food web", icon: "🕸️", src: ["7.2:8", "7.2:8.1"], lead: { en: "link up into a", vi: "nối thành" },
        note: { vi: "**Lưới thức ăn (food web)**: sơ đồ cho thấy sinh vật của nhiều chuỗi nối nhau thế nào qua cách ăn.",
                en: "A **food web** is a diagram showing how the organisms of several chains are connected by their feeding habits." }, n: [
        { vi: "Hai chuỗi ở châu Phi", en: "Two African chains", icon: "🌍", src: "7.2:8.0", lead: { en: "joins", vi: "nối" },
          note: { vi: "Hai chuỗi thức ăn ở đồng cỏ châu Phi.", en: "Two food chains on the African plains." }, n: [
          { vi: "Keo → linh dương → báo săn", en: "Acacia → springbok → cheetah", icon: "🌳", src: "7.2:8.0", lead: { en: "one is", vi: "một là" },
            note: { vi: "Cây keo → linh dương → báo săn.", en: "Acacia tree → springbok → cheetah." } },
          { vi: "Cỏ → mối → … → báo hoa mai", en: "Grass → termite → … → leopard", icon: "🐜", src: "7.2:8.0", lead: { en: "another is", vi: "chuỗi kia là" },
            note: { vi: "Cỏ → mối → lợn đất → báo hoa mai.", en: "Grass → termite → aardvark → leopard." } }
        ] },
        { vi: "Ngón tay lần theo", en: "A finger along the arrows", icon: "☝️", src: "7.2:8.2", lead: { en: "is traced by", vi: "lần theo bằng" },
          note: { vi: "Đặt ngón tay lên cây keo, chuyển tới linh dương, rồi báo săn: em lần theo đường đi của năng lượng dọc một chuỗi.",
                  en: "Finger on the acacia, then the springbok, then the cheetah: you trace the path of energy along a food chain." } },
        { vi: "Lưới đồng cỏ châu Phi", en: "African plains web", icon: "🦓", src: "7.2:9", lead: { en: "is drawn for the", vi: "được vẽ cho" },
          note: { vi: "Lưới thức ăn ở đồng cỏ châu Phi nối 9 sinh vật bằng 13 mũi tên.", en: "The food web of the African plains links 9 organisms with 13 arrows." }, n: [
          { vi: "Cây keo và cỏ ở đáy", en: "Acacia and grass at the base", icon: "🌾", src: "7.2:9.0", lead: { en: "rests on", vi: "dựa trên" },
            note: { vi: "Ở đáy lưới là cây keo và cỏ – hai sinh vật sản xuất.", en: "At the bottom of the web are acacia and grass – the two producers." } },
          { vi: "Linh dương, ngựa vằn, mối", en: "Springbok, zebra, termite", icon: "🦌", src: "7.2:9.0", lead: { en: "has grazers", vi: "có loài ăn cỏ" },
            note: { vi: "Ăn cỏ: linh dương, ngựa vằn, mối; linh dương còn ăn cây keo.", en: "Eating grass: springbok, zebra, termite; springbok also eat acacia." } },
          { vi: "Báo săn, báo hoa mai, linh cẩu", en: "Cheetah, leopard, hyena", icon: "🐆", src: "7.2:9.1", lead: { en: "has hunters", vi: "có kẻ săn mồi" },
            note: { vi: "Linh dương bị linh cẩu, báo hoa mai, báo săn ăn; ngựa vằn bị báo hoa mai và báo săn ăn.",
                    en: "Springbok are eaten by hyenas, leopards and cheetahs; zebras by leopards and cheetahs." } },
          { vi: "Mối → lợn đất → báo", en: "Termite → aardvark → cats", icon: "🐜", src: "7.2:9.2", lead: { en: "also links", vi: "còn nối" },
            note: { vi: "Mối bị lợn đất ăn; lợn đất bị báo hoa mai và báo săn ăn; linh cẩu bị báo hoa mai ăn.",
                    en: "Termites are eaten by aardvarks; aardvarks by leopards and cheetahs; hyenas by leopards." } }
        ] },
        { vi: "Mô hình ai ăn ai", en: "A model of who eats whom", icon: "🧩", src: "7.2:11", lead: { en: "is a", vi: "là một" },
          note: { vi: "Chuỗi và lưới thức ăn là một mô hình (model) về việc sinh vật sống cùng nơi phụ thuộc nhau về thức ăn.",
                  en: "Food chains and webs are a model of how organisms in one place depend on each other for food." } }
      ] }
    ] },

    // ───────────── 7.3 Microorganisms and decay ─────────────
    { id: "decay", vi: "Vi sinh vật và phân huỷ", en: "Microorganisms and decay", icon: "🍎", sec: "7.3", src: "7.3:0",
      note: { vi: "Chuỗi và lưới thức ăn ở bài trước chưa có vi sinh vật, nhưng vi sinh vật có ở khắp nơi.",
              en: "The food chains and webs in the previous topic had no microorganisms, but microorganisms are everywhere." }, n: [
      { vi: "Không khí, đất, nước, da", en: "Air, soil, water, skin", icon: "🌍", src: "7.3:0.0", lead: { en: "are found in", vi: "có ở" },
        note: { vi: "Vi sinh vật sống trong không khí, trong đất, trong nước, trên da và bên trong cơ thể ta.",
                en: "Microorganisms live in the air, in the soil, in water, on our skin and inside our bodies." } },
      { id: "mould", vi: "Mốc", en: "Mould", icon: "🟢", src: ["7.3:1", "7.3:0.1"], lead: { en: "grow as", vi: "mọc thành" },
        note: { vi: "Quả táo trong ảnh có vi sinh vật mọc trên mặt. Mỗi đốm là hàng triệu tế bào nấm cực nhỏ: loại nấm này gọi là **mốc (mould)**.",
                en: "The apple in the book has microbes growing on it. Each spot is millions of microscopic fungus cells: this fungus is **mould**." }, n: [
        { vi: "Quả táo bị mốc", en: "A mouldy apple", icon: "🍏", src: "7.3:1.0", lead: { en: "makes", vi: "làm ra" },
          note: { vi: "Quả táo này bị mốc (mouldy).", en: "The apple is mouldy." } },
        { vi: "Đốm là khuẩn lạc nấm", en: "Spots: fungus colonies", icon: "🔵", src: "7.3:1.1", lead: { en: "forms", vi: "tạo thành" },
          note: { vi: "Các đốm trên quả táo là những khuẩn lạc nấm.", en: "The spots on the apple are colonies of fungi." } }
      ] },
      { id: "dec", vi: "Sự phân huỷ", en: "Decay", icon: "🍂", src: ["7.3:2", "7.3:2.0"], lead: { en: "cause", vi: "gây ra" },
        note: { vi: "Vi sinh vật làm vật bị **phân huỷ (decay)**: chúng đã làm thay đổi quả táo.",
                en: "Microorganisms make things **decay**: they have changed the apple." }, n: [
        { id: "decomp", vi: "Sinh vật phân giải", en: "Decomposers", icon: "♻️", src: "7.3:2", lead: { en: "is caused by", vi: "do ... gây ra" },
          note: { vi: "Sinh vật làm vật phân huỷ là **sinh vật phân giải (decomposers)**.", en: "Organisms that make things decay are **decomposers**." }, n: [
          { vi: "Vi khuẩn và nấm cực nhỏ", en: "Bacteria and tiny fungi", icon: "🦠", src: "7.3:2.1", lead: { en: "include", vi: "gồm" },
            note: { vi: "Nhiều loại vi sinh vật là sinh vật phân giải, gồm một số vi khuẩn và nấm cực nhỏ.",
                    en: "Many kinds of microorganism are decomposers, including some bacteria and microscopic fungi." } }
        ] },
        { id: "org", vi: "Chất hữu cơ", en: "Organic matter", icon: "🍞", src: ["7.3:3", "7.3:3.1"], lead: { en: "breaks down", vi: "phân huỷ" },
          note: { vi: "**Chất hữu cơ (organic matter)**: mọi chất do sinh vật tạo ra – thực vật hoặc động vật.",
                  en: "**Organic matter**: any substance made by a living organism – a plant or an animal." }, n: [
          { vi: "Quả táo (từ cây)", en: "Apples (from plants)", icon: "🍎", src: "7.3:3.0", lead: { en: "includes", vi: "gồm cả" },
            note: { vi: "Quả táo đến từ cây – một sinh vật sống – nên là chất hữu cơ.", en: "Apples come from plants, which are living organisms, so apples are organic matter." } },
          { vi: "Bánh mì, da, gỗ, quả", en: "Bread, leather, wood, fruit", icon: "🪵", src: ["7.3:5", "7.3:5.1"], lead: { en: "is found in", vi: "có trong" },
            note: { vi: "Hoạt động 7.3.1 hỏi vi sinh vật phân huỷ được gì: bánh mì, da thuộc, gỗ, quả là chất hữu cơ.",
                    en: "Activity 7.3.1 asks what microbes can decay: bread, leather, wood and fruit are organic matter." } },
          { vi: "Nước, đá", en: "Water, rock", icon: "🪨", src: "7.3:5.1", lead: { en: "≠", vi: "≠" },
            note: { vi: "Nước và đá không do sinh vật tạo ra nên không phải chất hữu cơ.", en: "Water and rock are not made by living things, so they are not organic matter." } }
        ] },
        { id: "rot", vi: "Thối rữa: nâu, mềm", en: "Rot: brown and soft", icon: "🤢", src: ["7.3:4", "7.3:4.1"], lead: { en: "makes apples", vi: "làm táo" },
          note: { vi: "Một số vi sinh vật phân huỷ chất hữu cơ khi ăn nó, làm quả táo **thối rữa (rot)**: đó là nguyên nhân táo bị phân huỷ.",
                  en: "Some microbes break down organic matter as they feed on it, making the apple **rot**: this is what made it decay." }, n: [
          { vi: "Từ giòn, tươi", en: "Crisp and fresh before", icon: "✨", src: "7.3:4.0", lead: { en: "comes from", vi: "đến từ" },
            note: { vi: "Nấm cực nhỏ đã phân huỷ quả táo giòn, tươi, làm nó nâu và mềm.", en: "The microscopic fungi broke down the crisp, fresh apple and made it brown and soft." } }
        ] },
        { vi: "Có ích hoặc không", en: "Useful or not useful", icon: "⚖️", src: "7.3:6", lead: { en: "can be", vi: "có thể" },
          note: { vi: "Phân huỷ do vi sinh vật có thể có ích hoặc không có ích.", en: "Decay by microorganisms can be useful or not useful." } }
      ] },
      { id: "bread", vi: "Nhiệt độ và bánh mì", en: "Temperature and bread", icon: "🌡️", src: "7.3:7", lead: { en: "is tested with", vi: "được thử với" },
        note: { vi: "Điều tra ảnh hưởng của nhiệt độ tới sự phân huỷ bánh mì.", en: "Investigating how temperature affects the decay of bread." }, n: [
        { vi: "Thu kết quả cẩn thận", en: "Careful results", icon: "🎯", src: "7.3:7.0", lead: { en: "trains", vi: "rèn" },
          note: { vi: "Giúp em luyện thu thập kết quả cẩn thận và dùng chúng để rút ra kết luận.", en: "It gives practice in carefully collecting results and using them to make a conclusion." } },
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "7.3:7.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "2 miếng bánh mì giống nhau, 2 đĩa giấy, 2 túi ni lông hoặc màng bọc trong suốt, 1 ống nhỏ giọt.",
                  en: "2 similar pieces of bread, 2 paper plates, 2 plastic bags or clear food wrap, a dropper pipette." } },
        { id: "breadsteps", vi: "Các bước làm", en: "Steps to follow", icon: "📋", src: "7.3:8", lead: { en: "follows", vi: "làm theo" },
          note: { vi: "Hai miếng bánh, nhỏ nước, để ngoài không khí, bọc lại, một chỗ ấm – một trong tủ lạnh.",
                  en: "Two pieces of bread, add water, leave in the air, cover, one warm – one in a refrigerator." }, n: [
          { vi: "Hai miếng giống nhau", en: "Two similar pieces", icon: "🍞", src: "7.3:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Đặt hai miếng bánh mì giống nhau lên hai đĩa giấy.", en: "Put two similar pieces of bread onto two paper plates." } },
          { vi: "Ít nước mỗi miếng", en: "A little water on each", icon: "💧", src: "7.3:8.1", lead: { en: "→ second", vi: "→ thứ hai" },
            note: { vi: "Nhỏ một ít nước vào cả hai miếng; đừng để quá ướt.", en: "Add a little water to both pieces; do not get them too wet." } },
          { vi: "30 phút ngoài không khí", en: "30 minutes in air, covered", icon: "⏱️", src: "7.3:8.2", lead: { en: "→ third", vi: "→ thứ ba" },
            note: { vi: "Để bánh ngoài không khí khoảng 30 phút, rồi bọc mỗi đĩa bằng túi ni lông hoặc màng bọc.",
                    en: "Leave the bread open to the air for about 30 minutes, then cover each plate with a bag or food wrap." } },
          { vi: "Chỗ ấm và tủ lạnh", en: "Warm place and fridge", icon: "🧊", src: "7.3:8.3", lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Đặt một đĩa ở chỗ ấm, đĩa kia trong tủ lạnh.", en: "Put one plate in a warm place and the other in a refrigerator." } },
          { vi: "Ghi lại mỗi ngày", en: "A record every day", icon: "📝", src: ["7.3:8.3", "7.3:10.1"], lead: { en: "→ finally", vi: "→ cuối cùng" },
            note: { vi: "Ghi hình dạng mỗi miếng bánh mỗi ngày, trong vài ngày, viết hoặc vẽ rõ để người khác hiểu được.",
                    en: "Record each piece's appearance every day for several days, written or drawn clearly so others understand." } }
        ] },
        { vi: "Mảng mốc xanh lam", en: "Patches of blue mould", icon: "🔵", src: ["7.3:9", "7.3:9.0"], lead: { en: "grows", vi: "mọc ra" },
          note: { vi: "Mốc bánh mì thấy rõ thành mảng; bánh trong ảnh có vài mảng mốc xanh lam.", en: "Bread mould shows up as patches; the bread in the photo has several patches of blue mould." }, n: [
          { vi: "Sợi rất nhỏ", en: "Tiny threads", icon: "🧵", src: "7.3:9.1", lead: { en: "is made of", vi: "gồm" },
            note: { vi: "Nhìn qua kính hiển vi, mốc bánh mì gồm những sợi rất nhỏ.", en: "Through a microscope, bread mould is made of tiny threads." } }
        ] },
        { vi: "Cùng lượng nước", en: "The same water for each", icon: "⚖️", src: "7.3:10.0", lead: { en: "is fair with", vi: "công bằng khi" },
          note: { vi: "Cẩn thận nhỏ cùng một lượng nước vào mỗi miếng bánh.", en: "Be careful to add the same amount of water to each piece of bread." } },
        { vi: "Kết luận từ kết quả thật", en: "A conclusion from results", icon: "✅", src: ["7.3:10", "7.3:10.2"], lead: { en: "ends with", vi: "kết thúc bằng" },
          note: { vi: "Kết luận phải rút ra từ kết quả thật, không từ điều mình nghĩ lẽ ra sẽ xảy ra.",
                  en: "Your conclusion must come from your actual results, not from what you thought should happen." } }
      ] },
      { vi: "Độ ẩm và bánh mì", en: "Moisture and bread", icon: "💦", src: "7.3:11", lead: { en: "plan a test on", vi: "lập kế hoạch thử" },
        note: { vi: "Tự lập kế hoạch thí nghiệm kiểm tra giả thuyết về ảnh hưởng của độ ẩm (nước) tới sự phân huỷ.",
                en: "Plan your own experiment to test a hypothesis about how moisture (water) affects decay." }, n: [
        { vi: "Bánh ẩm phân huỷ nhanh hơn", en: "Moist bread decays faster", icon: "💡", src: "7.3:11.0", lead: { en: "tests that", vi: "kiểm tra rằng" },
          note: { vi: "Giả thuyết: “Bánh mì ẩm phân huỷ nhanh hơn bánh mì khô.” Có thể dùng ý tưởng từ thí nghiệm nhiệt độ.",
                  en: "Hypothesis: 'Moist bread decays more quickly than dry bread.' Use ideas from the temperature investigation." } },
        { vi: "Biến thay đổi", en: "The variable you change", icon: "🔧", src: "7.3:11.1", lead: { en: "changes", vi: "thay đổi" },
          note: { vi: "Biến em sẽ thay đổi, và cách thay đổi.", en: "The variable you will change, and how." } },
        { vi: "Biến quan sát, đo", en: "The variable you measure", icon: "📏", src: "7.3:11.1", lead: { en: "observes", vi: "quan sát" },
          note: { vi: "Biến em sẽ quan sát hoặc đo, và cách làm.", en: "The variable you will observe or measure, and how." } },
        { vi: "Biến giữ nguyên", en: "Variables kept the same", icon: "🔒", src: "7.3:11.2", lead: { en: "controls", vi: "giữ nguyên" },
          note: { vi: "Các biến em sẽ giữ nguyên.", en: "The variables you will keep the same." } },
        { vi: "Kết quả dự đoán", en: "Predicted results", icon: "🔮", src: "7.3:11.2", lead: { en: "predicts", vi: "dự đoán" },
          note: { vi: "Kết quả em dự đoán sẽ thu được nếu giả thuyết đúng.", en: "The results you predict if the hypothesis is correct." } }
      ] }
    ] },

    // ───────────── 7.4 Microorganisms in food webs ─────────────
    { id: "mfw", vi: "Vi sinh vật trong lưới thức ăn", en: "Microorganisms in food webs", icon: "🔄", sec: "7.4",
      note: { vi: "Sinh vật phân giải trả chất dinh dưỡng về đất và nhận năng lượng từ xác, chất thải.",
              en: "Decomposers return nutrients to the soil and get energy from dead bodies and waste." }, n: [
      { vi: "Phân huỷ: hại hay lợi", en: "Decay: harm or help", icon: "⚖️", src: "7.4:0", lead: { en: "bring", vi: "mang lại" },
        note: { vi: "Phân huỷ có thể có hại: vi sinh vật làm táo thối đã làm hỏng thức ăn; nhưng phần lớn thời gian, phân huỷ là có ích.",
                en: "Decay can be harmful: microbes that rot an apple spoil the food; but most of the time decay is useful." }, n: [
        { vi: "Quả táo thối", en: "A rotten apple", icon: "🍎", src: "7.4:0.0", lead: { en: "harms with", vi: "có hại khi tạo" },
          note: { vi: "Không ai muốn ăn một quả táo thối.", en: "No-one would want to eat a rotten apple." } }
      ] },
      { id: "dec2", vi: "Sinh vật phân giải", en: "Decomposers at work", icon: "♻️", src: ["7.4:1", "7.4:1.1"], lead: { en: "work as", vi: "làm việc như" },
        note: { vi: "Nấm và vi khuẩn là sinh vật phân giải quan trọng nhất; hầu như mọi sinh vật phân giải đều là vi sinh vật.",
                en: "Fungi and bacteria are the most important decomposers; almost all decomposers are microorganisms." }, n: [
        { id: "waste", vi: "Xác và chất thải", en: "Dead bodies and waste", icon: "💀", src: "7.4:1.0", lead: { en: "break down", vi: "phân huỷ" },
          note: { vi: "Vi sinh vật phân huỷ (decompose) xác chết và chất thải của động vật.", en: "Microorganisms decompose dead bodies and animal waste." } },
        { vi: "Nấm trên phân voi", en: "Fungus on elephant dung", icon: "🐘", src: "7.4:1.2", lead: { en: "are pictured as", vi: "có ảnh là" },
          note: { vi: "Ảnh trong sách: một loại nấm là sinh vật phân giải đang phân huỷ phân voi.", en: "The book's photo: a fungus is a decomposer breaking down elephant dung." } },
        { vi: "Đống phân và xác", en: "Heaps of dung and bodies", icon: "🗑️", src: ["7.4:2", "7.4:2.0"], lead: { en: "if missing →", vi: "nếu thiếu →" },
          note: { vi: "Không có sinh vật phân giải, xác thực vật, xác động vật và **phân động vật (dung)** cứ thế tích tụ khắp nơi.",
                  en: "Without decomposers, dead plants, dead animals and animal **dung** would just build up everywhere." }, n: [
          { vi: "Bọ hung lăn viên phân", en: "A dung beetle's ball", icon: "🪲", src: "7.4:2.1", lead: { en: "are shown by", vi: "được minh hoạ" },
            note: { vi: "Ảnh mở đầu bài là một con bọ hung đang lăn một viên phân.", en: "The opening photo of the topic shows a dung beetle rolling a ball of dung." } }
        ] },
        { id: "nutr", vi: "Chất dinh dưỡng", en: "Nutrients", icon: "🌱", src: ["7.4:3", "7.4:3.0"], lead: { en: "return", vi: "trả lại" },
          note: { vi: "**Chất dinh dưỡng (nutrients)**: chất sinh vật dùng để có năng lượng hoặc lớn lên. Xác và chất thải chứa chúng.",
                  en: "**Nutrients**: substances organisms use for energy or to grow. Dead bodies and waste contain them." }, n: [
          { vi: "Đất", en: "The soil", icon: "🟫", src: "7.4:3.1", lead: { en: "go back to", vi: "trở về" },
            note: { vi: "Khi vi sinh vật phân huỷ chất hữu cơ, chúng trả chất dinh dưỡng về đất.", en: "When microbes decay organic matter, they return the nutrients to the soil." } },
          { vi: "Cây lớn lên", en: "Plants to grow", icon: "🌿", src: "7.4:3.1", lead: { en: "help", vi: "giúp" },
            note: { vi: "Cây dùng chất dinh dưỡng để lớn – rất có lợi cho cây.", en: "Plants use the nutrients to help them grow – really helpful for the plants." } },
          { vi: "Thêm thức ăn cho động vật", en: "More food for animals", icon: "🐄", src: "7.4:3.2", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Điều này cũng giúp động vật, vì có nhiều cây hơn để ăn.", en: "This also helps animals, because there are more plants to eat." } }
        ] },
        { vi: "Năng lượng từ xác", en: "Energy from the dead", icon: "⚡", src: ["7.4:5", "7.4:5.0", "7.4:5.1"], lead: { en: "get", vi: "lấy" },
          note: { vi: "Sinh vật phân giải ăn hầu như mọi sinh vật sau khi chết và chất thải: năng lượng truyền sang chúng.",
                  en: "Decomposers feed on almost every organism after it dies, and on waste: energy is transferred to them." } },
        { id: "arrows", vi: "Mũi tên tới phân giải", en: "Arrows to decomposers", icon: "↘️", src: "7.4:6", lead: { en: "join a web by", vi: "vào lưới bằng" },
          note: { vi: "Có thể thêm sinh vật phân giải vào chuỗi, lưới thức ăn bằng mũi tên từ mọi sinh vật tới chúng.",
                  en: "Decomposers can be added to a food chain or web with arrows from every organism to them." }, n: [
          { vi: "Thường bỏ vì rối", en: "Usually left out: messy", icon: "🌀", src: "7.4:6.0", lead: { en: "are often", vi: "thường bị" },
            note: { vi: "Phải vẽ mũi tên từ mọi sinh vật tới sinh vật phân giải nên sơ đồ trông rất rối.",
                    en: "You must draw an arrow from every organism to the decomposers, so it looks very complicated." } },
          { vi: "Chuối, dơi, vẹt, trăn", en: "Banana, bat, parrot, python", icon: "🍌", src: "7.4:6.1", lead: { en: "are drawn in", vi: "được vẽ ở" },
            note: { vi: "Chuối → dơi ăn quả, chuối → vẹt, dơi → trăn, vẹt → trăn; cả bốn có mũi tên tới vi sinh vật.",
                    en: "Banana → fruit bat, banana → parrot, bat → python, parrot → python; all four have arrows to microbes." } }
        ] },
        { id: "toad", vi: "Khúc gỗ có nấm độc", en: "A log with toadstools", icon: "🪵", src: ["7.4:7", "7.4:7.0"], lead: { en: "work hidden in", vi: "ẩn trong" },
          note: { vi: "Hoạt động 7.4.2: nấm độc trên khúc gỗ dễ thấy nên không phải vi sinh vật; phần nấm bên trong gỗ đang phân huỷ gỗ.",
                  en: "Activity 7.4.2: the toadstools on the log are easy to see, so not microbes; the part inside the log is breaking it down." }, n: [
          { vi: "Nấm độc: không phải VSV", en: "Toadstool: not a microbe", icon: "🍄", src: "7.4:7.0", lead: { en: "shows a", vi: "lộ ra" },
            note: { vi: "Nấm độc nhìn thấy dễ dàng không cần kính hiển vi, nên không phải vi sinh vật.", en: "The toadstools are easy to see without a microscope, so they are not microorganisms." } },
          { vi: "Phần nấm trong gỗ", en: "Fungus inside the wood", icon: "🧵", src: "7.4:7.0", lead: { en: "hides", vi: "giấu" },
            note: { vi: "Phần nấm không nhìn thấy nằm bên trong khúc gỗ, đang phân huỷ nó.", en: "The part of the fungus you cannot see is inside the log, breaking it down." } }
        ] }
      ] },
      { vi: "Quả để phân huỷ", en: "Fruit left to decay", icon: "🍋", src: "7.4:4", lead: { en: "are watched on", vi: "quan sát trên" },
        note: { vi: "Hoạt động 7.4.1: quan sát một quả để ở chỗ ấm bị phân huỷ dần.", en: "Activity 7.4.1: watch a piece of fruit decay in a warm place." }, n: [
        { vi: "Chanh hoặc dâu tây", en: "A lemon or strawberry", icon: "🍓", src: "7.4:4.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Cần một quả (chanh, dâu tây), một đĩa, một bút để ghi lên đĩa.", en: "You need a piece of fruit (such as a lemon or strawberry), a plate, a pen to write on it." } },
        { vi: "Không đậy, chỗ ấm", en: "Uncovered, somewhere warm", icon: "🌡️", src: "7.4:4.1", lead: { en: "is left", vi: "được để" },
          note: { vi: "Ghi tên lên đĩa, đặt quả lên, không đậy; để trong phòng thí nghiệm hoặc chỗ ấm khác.",
                  en: "Write your name on the dish, put the fruit on it uncovered; leave it in the lab or another warm place." } },
        { vi: "Xem 2–3 ngày một lần", en: "A look every 2–3 days", icon: "📷", src: "7.4:4.2", lead: { en: "gets", vi: "được xem" },
          note: { vi: "Cứ 2–3 ngày quan sát quả một lần; chụp ảnh hoặc vẽ lại.", en: "Look at the fruit every two or three days; take photographs or make drawings." } }
      ] },
      { id: "malaria", vi: "Sốt rét", en: "Malaria", icon: "🦟", src: "7.4:8", lead: { en: "can cause", vi: "có thể gây" },
        note: { vi: "Phần lớn vi sinh vật vô hại, nhưng bệnh sốt rét do một động vật nguyên sinh cực nhỏ gây ra và lây qua muỗi.",
                en: "Most microorganisms are harmless, but malaria is caused by a microscopic protozoan and spread by mosquitoes." }, n: [
        { id: "proto2", vi: "Động vật nguyên sinh nhỏ", en: "A tiny protozoan", icon: "🦐", src: "7.4:8", lead: { en: "is caused by", vi: "gây bởi" },
          note: { vi: "Tác nhân gây sốt rét là một động vật nguyên sinh cực nhỏ.", en: "The cause of malaria is a microscopic protozoan." } },
        { id: "mosq", vi: "Muỗi", en: "Mosquitoes", icon: "🦟", src: "7.4:8.0", lead: { en: "is spread by", vi: "lây qua" },
          note: { vi: "Vi sinh vật gây sốt rét do muỗi truyền đi.", en: "The microorganism that causes malaria is spread by mosquitoes." } },
        { vi: "216 triệu ca năm 2016", en: "216 million cases in 2016", icon: "📊", src: "7.4:11.0", lead: { en: "struck", vi: "đã gây ra" },
          note: { vi: "2015: 212 triệu ca, 429 000 người chết; 2016: 216 triệu ca, 445 000 người chết. Hơn 2/3 người chết là trẻ dưới 5 tuổi.",
                  en: "2015: 212 million cases, 429 000 deaths; 2016: 216 million cases, 445 000 deaths. Over two-thirds who die are children under 5." } },
        { vi: "Nước nhiệt đới", en: "Tropical countries", icon: "🌴", src: "7.4:11.1", lead: { en: "occurs in", vi: "xảy ra ở" },
          note: { vi: "Sốt rét có ở nơi có loại muỗi truyền bệnh – chỉ ở nước nhiệt đới hoặc cận nhiệt đới.",
                  en: "Malaria occurs where the mosquitoes that carry it live – only in tropical or subtropical countries." }, n: [
          { vi: "Trái Đất nóng lên", en: "A warming Earth", icon: "🔥", src: "7.4:11.1", lead: { en: "may spread with", vi: "có thể lan do" },
            note: { vi: "Nhiệt độ trung bình Trái Đất tăng có thể giúp muỗi lan tới vùng mới.", en: "The Earth's mean temperature is rising, which may let these mosquitoes move into new areas." } }
        ] },
        { vi: "Cách chống khác", en: "Other ways to fight it", icon: "🛡️", src: ["7.4:11", "7.4:11.2"], lead: { en: "is fought by", vi: "được chống bằng" },
          note: { vi: "Ngoài DDT còn các cách kiểm soát sốt rét khác.", en: "Apart from DDT there are other ways of controlling malaria." }, n: [
          { vi: "Hoá chất khác, đắt hơn", en: "Other, costlier sprays", icon: "💰", src: "7.4:11.2", lead: { en: "include", vi: "gồm" },
            note: { vi: "Hoá chất diệt muỗi khác – phần lớn đắt hơn DDT nhiều.", en: "Other chemicals to kill mosquitoes – most are much more expensive than DDT." } },
          { vi: "Ngủ trong màn", en: "Sleeping under a bed net", icon: "🛏️", src: "7.4:11.2", lead: { en: "+", vi: "+" },
            note: { vi: "Ngủ trong màn giảm nguy cơ bị muỗi đốt.", en: "Sleeping under a bed net reduces the risk of bites." } },
          { vi: "Vắc xin 4 mũi", en: "A four-dose vaccine", icon: "💉", src: "7.4:11.2", lead: { en: "+ partly", vi: "+ một phần" },
            note: { vi: "Vắc xin tốt nhất hiện có cần 4 mũi tiêm và chỉ giảm một nửa nguy cơ.", en: "The best vaccine so far needs four injections and only halves the risk." } }
        ] }
      ] },
      { id: "ddt", vi: "DDT diệt muỗi", en: "DDT against mosquitoes", icon: "☠️", src: "7.4:8.0", lead: { en: "are attacked by", vi: "bị tấn công bằng" },
        note: { vi: "Ở một số nước, hoá chất **DDT** được dùng để diệt muỗi truyền sốt rét; nhưng DDT còn hại các động vật khác.",
                en: "In some countries the chemical **DDT** is used to kill the mosquitoes that spread malaria; but it also harms other animals." }, n: [
        { vi: "Ít ca sốt rét hơn", en: "Fewer malaria cases", icon: "📉", src: "7.4:8.0", lead: { en: "leads to", vi: "dẫn tới" },
          note: { vi: "Diệt muỗi bằng DDT làm giảm số ca sốt rét.", en: "Killing mosquitoes with DDT reduces malaria cases." } },
        { vi: "Phun tồn lưu trong nhà", en: "Indoor wall spraying", icon: "🏠", src: "7.4:10.2", lead: { en: "is used by", vi: "được dùng qua" },
          note: { vi: "Ở nhiều nước có sốt rét, DDT được phun trong nhà, bám vào tường và diệt muỗi tới 6 tháng; cần ít DDT hơn nhiều so với phun ngoài trời.",
                  en: "In many malaria countries DDT is sprayed inside houses; it sticks to walls and kills mosquitoes for up to 6 months, using far less DDT." } },
        { id: "ddtchain", vi: "Theo chuỗi thức ăn", en: "Along food chains", icon: "🔗", src: "7.4:9", lead: { en: "passes", vi: "đi" },
          note: { vi: "DDT không bị phân huỷ hết trong cơ thể con vật, nên đi theo chuỗi thức ăn và gây hại cho động vật.",
                  en: "DDT does not break down completely in an animal's body, so it passes along food chains and harms animals." }, n: [
          { vi: "Con mồi chứa DDT", en: "Prey that holds DDT", icon: "🐟", src: "7.4:9.0", lead: { en: "is eaten with", vi: "bị ăn cùng" },
            note: { vi: "Khi con vật ăn con vật khác có DDT trong cơ thể, nó ăn luôn cả DDT.", en: "When an animal eats another animal with DDT in its body, it eats the DDT too." } },
          { vi: "Con vật di chuyển", en: "Animals that move", icon: "🦆", src: "7.4:9.0", lead: { en: "travels with", vi: "đi cùng" },
            note: { vi: "Con vật di chuyển thì mang DDT theo.", en: "If an animal moves, it takes the DDT with it." } },
          { vi: "Hải âu ở đảo Midway", en: "Albatrosses on Midway", icon: "🏝️", src: "7.4:9.1", lead: { en: "even reaches", vi: "tới cả" },
            note: { vi: "Đảo Midway cách mọi vùng dùng DDT hàng nghìn dặm, nhưng vẫn thấy DDT trong chim hải âu chân đen ở đó.",
                    en: "Midway Atoll is thousands of miles from where DDT is used, yet DDT was found in its black-footed albatrosses." } }
        ] },
        { vi: "Động vật hoang dã", en: "Wildlife", icon: "🐸", src: "7.4:9.2", lead: { en: "poisons", vi: "gây độc cho" },
          note: { vi: "DDT rất độc với cá, khá độc với ếch và lưỡng cư khác; chưa chắc nó độc với người đến mức nào.",
                  en: "DDT is very poisonous to fish, quite poisonous to frogs and other amphibians; we are not sure how poisonous it is to humans." }, n: [
          { id: "eggs", vi: "Trứng chim săn mồi", en: "Eggs of birds of prey", icon: "🥚", src: ["7.4:10", "7.4:10.0"], lead: { en: "thins shells of", vi: "làm mỏng vỏ" },
            note: { vi: "DDT làm vỏ trứng chim săn mồi rất mỏng: trứng vỡ trước khi chim non nở. Ở Mỹ, số đại bàng đầu trắng giảm khi dùng DDT.",
                    en: "DDT makes the egg shells of birds of prey very thin: eggs break before hatching. US bald eagle numbers fell when DDT was used." } }
        ] },
        { id: "ban", vi: "Lệnh cấm ở Mỹ, 1972", en: "US ban in 1972", icon: "🚫", src: ["7.4:10", "7.4:10.0"], lead: { en: "was hit by a", vi: "bị" },
          note: { vi: "DDT bị cấm ở Mỹ năm 1972; sau đó số chim non tăng trở lại.", en: "DDT was banned in the USA in 1972; after that, numbers of young birds rose again." }, n: [
          { vi: "Chim non giảm: 1,26 → 0,46", en: "Chicks fell: 1.26 → 0.46", icon: "📉", src: "7.4:10.1", lead: { en: "← before it", vi: "← trước đó" },
            note: { vi: "Đồ thị: số chim non trung bình mỗi khu sinh sản giảm từ khoảng 1,26 (1966) xuống thấp nhất khoảng 0,46 (1974).",
                    en: "The graph: average young per breeding area fell from about 1.26 (1966) to a lowest of about 0.46 (1974)." } },
          { vi: "Chim non tăng: 1,12 (1981)", en: "Chicks rose: 1.12 (1981)", icon: "📈", src: "7.4:10.1", lead: { en: "→ after it", vi: "→ sau đó" },
            note: { vi: "Sau đó số chim non tăng lên khoảng 1,12 (năm 1981).", en: "Then the number of young rose to about 1.12 (1981)." } }
        ] },
        { vi: "Chất bền: hơn 150 năm", en: "Persistent: 150+ years", icon: "⏳", src: "7.4:11.3", lead: { en: "is", vi: "là" },
          note: { vi: "DDT là chất bền (persistent): vào hồ hay sông, sau 150 năm vẫn còn hơn một nửa.", en: "DDT is persistent: if it gets into a lake or river, over half is still there 150 years later." } },
        { vi: "Cấm ở 34 nước", en: "Banned in 34 countries", icon: "🌐", src: "7.4:11.3", lead: { en: "is outlawed:", vi: "bị cấm:" },
          note: { vi: "DDT bị cấm hoàn toàn ở 34 nước.", en: "DDT is completely banned in 34 countries." }, n: [
          { vi: "Ấn Độ, nhiều nước châu Phi", en: "India, many African lands", icon: "🌍", src: "7.4:11.3", lead: { en: "yet is used in", vi: "vẫn dùng ở" },
            note: { vi: "Nhiều nước, gồm Ấn Độ và nhiều nước châu Phi, vẫn dùng DDT.", en: "Many countries, including India and many African countries, still use DDT." } }
        ] },
        { vi: "Tranh luận WHO – WWF", en: "WHO vs WWF debate", icon: "🗣️", lead: { en: "divides", vi: "gây tranh cãi" },
          note: { vi: "Hai tổ chức có ý kiến trái ngược về DDT.", en: "Two organisations disagree about DDT." }, n: [
          { vi: "Dùng tiếp để cứu người", en: "Keep it to save lives", icon: "🏥", src: "7.4:8.1", lead: { en: "WHO says", vi: "WHO nói" },
            note: { vi: "WHO: cần tiếp tục dùng DDT tới khi có cách thay thế tốt hơn, để cứu hàng nghìn mạng người.",
                    en: "WHO: carry on using DDT until better alternatives are found, to save thousands of human lives." } },
          { vi: "Ngừng để bảo vệ thiên nhiên", en: "Stop it to save nature", icon: "🐼", src: "7.4:8.2", lead: { en: "WWF says", vi: "WWF nói" },
            note: { vi: "WWF: cần ngừng dùng DDT càng sớm càng tốt, để bảo vệ môi trường.", en: "WWF: stop using DDT as soon as possible, to protect the environment." } }
        ] }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { vi: "Mũi tên chỉ tới kẻ ăn", en: "Arrows point to the eater", icon: "➡️", lead: { en: "forget that", vi: "quên rằng" },
        note: { vi: "Mũi tên chỉ hướng năng lượng: từ sinh vật bị ăn tới sinh vật ăn nó.", en: "The arrow shows the energy flow: from the thing eaten to the thing that eats it." } },
      { vi: "Phân giải với sản xuất", en: "Decomposer with producer", icon: "♻️", lead: { en: "confuse", vi: "nhầm lẫn" },
        note: { vi: "Sinh vật phân giải không tự tạo thức ăn; chúng ăn xác và chất thải.", en: "Decomposers do not make their own food; they feed on dead bodies and waste." } },
      { vi: "Nấm to không phải VSV", en: "Big fungi aren't microbes", icon: "🍄", lead: { en: "overlook that", vi: "bỏ qua rằng" },
        note: { vi: "Nấm mũ, nấm độc thấy bằng mắt thường nên không phải vi sinh vật; chỉ nấm cực nhỏ mới là.", en: "Mushrooms and toadstools are easy to see, so they are not microorganisms; only microscopic fungi are." } }
    ] }
  ] },
  links: [
    { a: "mould", b: "fungi", vi: "là một loại", en: "is a kind of" },
    { a: "mould", b: "colony", vi: "mọc thành", en: "grows as" },
    { a: "petri", b: "colony", vi: "nuôi được", en: "grows" },
    { a: "bact", b: "decomp", vi: "một số là", en: "some are" },
    { a: "sun", b: "prod", vi: "cho năng lượng", en: "gives energy to" },
    { a: "decomp", b: "dec2", vi: "=", en: "=" },
    { a: "waste", b: "org", vi: "là", en: "is" },
    { a: "nutr", b: "prod", vi: "giúp lớn lên", en: "help grow" },
    { a: "agar", b: "nutr", vi: "chứa", en: "contains" },
    { a: "toad", b: "fungi", vi: "là", en: "is" },
    { a: "proto2", b: "proto", vi: "là một", en: "is one of the" },
    { a: "ddtchain", b: "chain", vi: "đi theo", en: "moves along" },
    { a: "arrows", b: "arrow", vi: "cũng chỉ", en: "also show" }
  ]
});
