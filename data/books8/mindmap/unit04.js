// 🧠 Concept map — Unit 4 Ecosystems (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
// The book's own questions are not answered here (they stay in `skip` or only appear as "the book asks").
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 4, full: true,
  // Only pure class activities (discussions, posters, self-assessment, the project) or the book's questions with no new fact
  skip: [
    "4.1:0.1", "4.1:0.2", "4.1:5.0", "4.1:5.1", "4.1:5.2", "4.1:8.3", "4.1:9.4", "4.1:10.4", "4.1:11",
    "4.2:0.0", "4.2:0.1", "4.2:7", "4.2:11.2", "4.2:11.3",
    "4.3:0.0", "4.3:0.1", "4.3:7.2", "4.3:8", "4.3:9.1", "4.3:10",
    "4.4:0.0", "4.4:0.1", "4.4:6.3", "4.4:9.2", "4.4:9.3", "4.4:10.0", "4.4:10.1"
  ],
  // Boards (MINDMAP_GUIDE.md "Boards"): a box shows the book figure (data/books8/figs/unit04.js) beside its ideas;
  // `steps` = the figure step that draws each child. The extra pictures (data/books8/pics/unit04.js) are lesson figures.
  views: {
    env: { fig: "4.1:6", steps: [0, 1, 2, 3, 4] },
    web: { fig: "4.1:8", steps: [0, 1, 3] },
    hab: { fig: "4.1:10", steps: [0, 1, 2, 3] },
    mang: { fig: "4.2:2", steps: [0, 1, 2] },
    ice: { fig: "4.2:4", steps: [3, 3, 3, 1] },
    kit: { fig: "4.2:9", steps: [0, 1, 2, 3] },
    nz: { fig: "4.3:1", wide: true, steps: [0, 0] },
    stoat: { fig: "4.3:5", steps: [1, 2, 1] },
    game: { fig: "4.4:6", steps: [0, 0, 1, 2, 2] },
    data: { fig: "4.4:9", wide: true, steps: [0, 1, 2, 3, 4] }
  },
  root: { vi: "Hệ sinh thái", en: "Ecosystems", icon: "🌍",
    note: { vi: "Sinh vật sống cùng nhau và cùng với phần không sống quanh chúng: một mạng lưới tương tác gọi là **hệ sinh thái (ecosystem)**.",
            en: "Organisms live together and with the non-living things around them: a network of interactions called an **ecosystem**." },
    n: [
    // ───────────── 4.1 The Sonoran Desert ─────────────
    { id: "desert", vi: "Sa mạc Sonoran", en: "The Sonoran Desert", icon: "🌵", sec: "4.1", src: ["4.1:0", "4.1:0.0"],
      note: { vi: "Sa mạc là nơi rất khó sống. **Cây xương rồng (cacti)** (số ít: cactus) là thực vật thích nghi để sống ở sa mạc.",
              en: "A desert is a hard place to live. **Cacti** (one is a cactus) are plants that are adapted to life in a desert." }, n: [
      { id: "adapt", vi: "Đặc điểm thích nghi", en: "Adaptations", icon: "🛠️", src: ["4.1:1", "4.1:1.0"], lead: { en: "needs", vi: "đòi hỏi" },
        note: { vi: "Sa mạc Sonoran (Arizona, Mỹ) rất ít mưa, nên sinh vật cần **đặc điểm thích nghi (adaptations)** để sống với rất ít nước.",
                en: "The Sonoran Desert (Arizona, USA) gets little rain, so its organisms need **adaptations** to survive with very little water." }, n: [
        { id: "sag", vi: "Xương rồng saguaro", en: "Saguaro cactus", icon: "🌵", src: "4.1:1.1", lead: { en: "are seen in", vi: "thấy ở" },
          note: { vi: "Cây xương rồng cao trong ảnh là saguaro: lớn rất chậm, có cây đã hơn 100 tuổi.",
                  en: "The tall cacti in the photo are saguaros: they grow very slowly, and some are more than 100 years old." } },
        { id: "roots", vi: "Rễ rộng, nông", en: "Wide, shallow roots", icon: "🌱", src: "4.1:1.2", lead: { en: "include", vi: "gồm có" },
          note: { vi: "Rễ saguaro lan rộng ngay dưới mặt đất, sẵn sàng hút bất kì cơn mưa nào rơi xuống.",
                  en: "Saguaro roots spread out widely just under the soil, ready to absorb any rain that falls." } }
      ] },
      { id: "homes", vi: "Tổ giữa xương rồng", en: "Homes among cacti", icon: "🪺", src: "4.1:2", lead: { en: "gives", vi: "cho" },
        note: { vi: "Nhiều động vật sống giữa các cây xương rồng: chim làm tổ trong thân hoặc giữa gai.",
                en: "Many animals live among the cacti: birds nest inside cactus stems or among the spines." }, n: [
        { vi: "Chim gõ kiến Gila", en: "Gila woodpecker", icon: "🐦", src: "4.1:2.0", lead: { en: "hold nests of", vi: "chứa tổ của" },
          note: { vi: "Chim gõ kiến Gila khoét lỗ trong thân xương rồng để làm tổ; các loài chim khác cũng ghé vào những lỗ này.",
                  en: "Gila woodpeckers make holes in the cacti for their nests; other birds visit these holes too." } },
        { id: "wren", vi: "Chim hồng tước xương rồng", en: "Cactus wren", icon: "🐤", src: "4.1:2.1", lead: { en: "hold nests of", vi: "chứa tổ của" },
          note: { vi: "Chim hồng tước xương rồng hay làm tổ trong một loài xương rồng khác: cholla 'gấu bông'.",
                  en: "Cactus wrens often nest in a different kind of cactus: the teddy bear cholla." }, n: [
          { id: "spiky", vi: "Gai bảo vệ tổ", en: "Spines guard the nest", icon: "🛡️", src: "4.1:2.2", lead: { en: "is kept safe by", vi: "an toàn nhờ" },
            note: { vi: "Cholla nhiều gai đến mức rất ít con vật dám lại gần, nên trứng và chim non an toàn trước kẻ săn mồi.",
                    en: "The cholla is so spiky that very few animals go near it, so the eggs and chicks are safe from predators." } }
        ] }
      ] },
      { id: "daynight", vi: "Ngày nóng, đêm mát", en: "Hot day, cool night", icon: "🌗", src: "4.1:3", lead: { en: "changes from", vi: "đổi từ" },
        note: { vi: "Ngày nóng, nhiều con vật nghỉ trong bóng râm hoặc trong hang; đêm mát hơn, chuột kangaroo mới ra kiếm ăn.",
                en: "On hot days many animals rest in the shade or in burrows; at night, when it is cooler, kangaroo rats come out to feed." }, n: [
        { vi: "Bóng râm và hang", en: "Shade and burrows", icon: "🕳️", src: "4.1:3.0", lead: { en: "→ by day", vi: "→ ban ngày" },
          note: { vi: "Thằn lằn, rùa cạn và các con vật khác nghỉ dưới bóng cây hoặc đào hang vào đất, nơi mát hơn.",
                  en: "Lizards, tortoises and other animals rest in the shade of plants, or burrow into the cooler soil." } },
        { id: "krat", vi: "Chuột kangaroo kiếm ăn", en: "Kangaroo rats feed", icon: "🐀", src: "4.1:3.1", lead: { en: "→ at night", vi: "→ ban đêm" },
          note: { vi: "Đêm xuống, nhiệt độ giảm, chuột kangaroo ra kiếm ăn nhưng luôn cảnh giác với rắn đuôi chuông và chó sói đồng cỏ (coyote).",
                  en: "At night the temperature falls and kangaroo rats come out to feed, watching out for rattlesnakes and coyotes." } }
      ] },
      { id: "bloom", vi: "Sa mạc nở hoa", en: "The desert flowers", icon: "🌸", src: ["4.1:4", "4.1:4.0"], lead: { en: "after rain", vi: "sau mưa thì" },
        note: { vi: "Thường mỗi năm có ít nhất một trận mưa lớn; khi mưa đến, sa mạc đổi khác hẳn và nhiều cây ra hoa rất nhanh.",
                en: "It usually rains heavily at least once a year; then the desert is transformed and many plants quickly flower." }, n: [
        { id: "poll", vi: "Thụ phấn", en: "Pollinating", icon: "🐝", src: "4.1:4.1", lead: { en: "lets insects", vi: "cho côn trùng" },
          note: { vi: "Côn trùng ăn **mật hoa (nectar)** và **hạt phấn (pollen)**, nhờ đó **thụ phấn (pollinating)** giúp cây sinh sản.",
                  en: "Insects feed on **nectar** and **pollen**, and help the plants reproduce by **pollinating** them." } },
        { vi: "Dơi ở hoa cây thùa", en: "Bats at agave flowers", icon: "🦇", src: "4.1:4.2", lead: { en: "feeds", vi: "nuôi" },
          note: { vi: "Ban đêm, dơi hút mật hoa của cây thùa (agave).", en: "At night, bats feed on nectar from the flowers of agave plants." } },
        { vi: "Kiến cất hạt", en: "Ants store seeds", icon: "🐜", src: "4.1:4.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Hạt rơi xuống được kiến tha về tổ làm kho thức ăn; nhiều tháng hay nhiều năm sau, hạt không bị ăn có thể nảy mầm.",
                  en: "Fallen seeds are carried by ants to their nests as food; months or years later some uneaten seeds may grow into new plants." } }
      ] },
      { id: "interact", vi: "Tương tác", en: "Interact", icon: "🤝", src: "4.1:5", lead: { en: "all", vi: "mọi loài đều" },
        note: { vi: "Các loài phụ thuộc vào nhau: chúng **tương tác (interact)** – hoạt động của sinh vật này ảnh hưởng tới sinh vật khác.",
                en: "The species depend on each other: they **interact** – what one organism does affects another." }, n: [
        { vi: "Chỗ làm tổ", en: "Places to nest", icon: "🪹", src: "4.1:9.0", lead: { en: "by giving", vi: "bằng cách cho" },
          note: { vi: "Cây có thể là nơi làm tổ cho một số động vật.", en: "Plants may give some animals a place to make their nests." } },
        { vi: "Rễ giữ đất", en: "Roots hold the soil", icon: "🪨", src: "4.1:9.1", lead: { en: "by making", vi: "bằng cách giúp" },
          note: { vi: "Rễ cây giữ đất lại để đất không bị nước mưa cuốn trôi.", en: "Plant roots hold the soil together, so it does not wash away when it rains." } },
        { vi: "Thụ phấn, phát tán hạt", en: "Pollinating, spreading seeds", icon: "🌼", src: "4.1:9.2", lead: { en: "by helping in", vi: "bằng cách giúp" },
          note: { vi: "Động vật giúp cây sinh sản bằng cách thụ phấn cho hoa hoặc phát tán hạt.", en: "Animals help plants reproduce by pollinating their flowers or spreading their seeds." } }
      ] },
      { id: "env", vi: "Phần không sống", en: "The non-living parts", icon: "🌡️", src: "4.1:6", lead: { en: "also needs", vi: "còn cần" },
        note: { vi: "Sinh vật còn tương tác với phần không sống của **môi trường (environment)**: ánh sáng, nhiệt độ, đất, nước, không khí.",
                en: "Organisms also interact with the non-living parts of their **environment**: light, temperature, soil, water and air." }, n: [
        { vi: "Ánh sáng", en: "Light", icon: "☀️", src: "4.1:6.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Nắng gắt giúp cây quang hợp, tạo ra thức ăn cho các sinh vật khác.", en: "Bright sunlight lets plants photosynthesise, making food that other organisms can eat." } },
        { id: "temp", vi: "Nhiệt độ", en: "Temperature", icon: "🌡️", src: "4.1:6.1", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Ngày rất nóng, đêm lạnh hơn nhiều. Một số loài **hoạt động về đêm (nocturnal)** để tránh quá nóng và mất nước; nhện tarantula đào hang trú ban ngày.",
                  en: "Very hot by day, much cooler at night. Some animals are **nocturnal**, to avoid overheating or drying out; tarantulas shelter in burrows by day." } },
        { vi: "Đất và đá", en: "Soil and rocks", icon: "🪨", src: "4.1:6.2", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Đất và đá cho cây chất khoáng, và cho chim làm tổ dưới đất vật liệu làm tổ.", en: "Soil and rocks give plants minerals, and give ground-nesting birds material to build with." } },
        { vi: "Nước", en: "Water", icon: "💧", src: "4.1:6.3", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Nước giữ cho tế bào sống; mưa giúp sinh vật hoạt động mạnh hơn và sinh sản.", en: "Water keeps cells alive; rain lets organisms become more active and reproduce." } },
        { vi: "Không khí", en: "Air", icon: "🌬️", src: "4.1:6.4", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Không khí cho cây carbon dioxide để quang hợp, và cho mọi sinh vật oxygen để hô hấp.", en: "Air gives plants carbon dioxide for photosynthesis, and all organisms oxygen for respiration." } }
      ] },
      { id: "eco", vi: "Hệ sinh thái", en: "Ecosystem", icon: "🌍", src: "4.1:7", lead: { en: "together make an", vi: "cùng tạo nên" },
        note: { vi: "**Hệ sinh thái (ecosystem)**: mạng lưới tương tác giữa tất cả sinh vật và các yếu tố không sống quanh chúng.",
                en: "An **ecosystem** is a network of interactions between all the living organisms and the non-living things around them." }, n: [
        { vi: "Tương tác hai chiều", en: "Interactions go both ways", icon: "🔁", src: "4.1:7.0", lead: { en: "has", vi: "có" },
          note: { vi: "Sinh vật cũng làm thay đổi môi trường: phân của chuột kangaroo trở thành một phần của đất.", en: "Organisms change their environment too: kangaroo rat droppings become part of the soil." } },
        { vi: "Khí đổi thành phần không khí", en: "Gases change the air", icon: "💨", src: "4.1:7.1", lead: { en: "shows how", vi: "cho thấy" },
          note: { vi: "Khí mà sinh vật lấy vào và thải ra làm thay đổi thành phần của không khí.", en: "The gases organisms take in and give out change what the air is made of." } },
        { vi: "Mọi thứ với mọi thứ", en: "Everything with everything", icon: "🕸️", src: "4.1:7.2", lead: { en: "links", vi: "nối" },
          note: { vi: "Mọi thứ trong sa mạc tương tác với mọi thứ khác; tất cả các tương tác đó tạo nên hệ sinh thái sa mạc.", en: "Everything in the desert interacts with everything else; all these interactions make up the desert ecosystem." } },
        { id: "web", vi: "Lưới thức ăn", en: "Food web", icon: "🦅", src: "4.1:8", lead: { en: "includes a", vi: "gồm một" },
          note: { vi: "Một phần tương tác là **lưới thức ăn (food web)**: thực vật là sinh vật sản xuất; năng lượng truyền đi khi động vật ăn cây và ăn nhau.",
                  en: "Some interactions are a **food web**: plants are the producers; energy passes on as animals eat plants and each other." }, n: [
          { id: "prod", vi: "Ánh sáng → thức ăn", en: "Sunlight → food", icon: "🌞", src: "4.1:8.0", lead: { en: "starts with", vi: "bắt đầu từ" },
            note: { vi: "Thực vật dùng năng lượng của ánh sáng Mặt Trời để tạo thức ăn.", en: "Plants use energy in sunlight to make food." } },
          { vi: "Năng lượng truyền đi", en: "Energy passed on", icon: "⚡", src: "4.1:8.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Khi động vật ăn cây sa mạc và ăn lẫn nhau, năng lượng được truyền qua lưới thức ăn.", en: "As animals eat the desert plants and each other, the energy is passed through the food web." } },
          { vi: "Lưới trong sách", en: "The book's desert web", icon: "📖", src: "4.1:8.2", lead: { en: "is drawn in", vi: "được vẽ trong" },
            note: { vi: "Gồm xương rồng lê gai, cây brittlebrush, châu chấu, chuột kangaroo, thằn lằn cổ khoang, rắn đuôi chuông và diều hâu đuôi đỏ.",
                    en: "It has prickly pear cactus, brittlebrush, grasshopper, kangaroo rat, collared lizard, rattlesnake and red-tailed hawk." } }
        ] },
        { id: "ecol", vi: "Sinh thái học", en: "Ecology", icon: "🔭", src: ["4.1:9", "4.1:9.3"], lead: { en: "is studied in", vi: "được học trong" },
          note: { vi: "Ngành nghiên cứu hệ sinh thái là **sinh thái học (ecology)**. Tương tác rất phức tạp: không nhà sinh thái học nào dám nói đã tìm ra hết.",
                  en: "The study of ecosystems is **ecology**. Interactions are so complicated that no ecologist would claim to have found them all." } }
      ] },
      { id: "hab", vi: "Môi trường sống", en: "Habitat", icon: "🏠", src: "4.1:10", lead: { en: "has many a", vi: "có nhiều" },
        note: { vi: "Nơi một sinh vật sống tự nhiên là **môi trường sống (habitat)** của nó; sa mạc có rất nhiều môi trường sống khác nhau.",
                en: "The place where an organism naturally lives is its **habitat**; a desert has many different habitats." }, n: [
        { vi: "Saguaro: sa mạc trống", en: "Saguaro: open desert", icon: "🌵", src: "4.1:10.0", lead: { en: "of", vi: "của" },
          note: { vi: "Saguaro sống ở vùng sa mạc trống trải.", en: "The habitat of a saguaro cactus is the open desert." } },
        { vi: "Gõ kiến: cây, trời, đất", en: "Woodpecker: cactus, air, soil", icon: "🐦", src: "4.1:10.1", lead: { en: "of", vi: "của" },
          note: { vi: "Chim gõ kiến Gila: cây saguaro (làm tổ) cùng không trung và mặt đất sa mạc (kiếm ăn).", en: "Gila woodpecker: a saguaro (where it nests) and the air and open ground (where it finds food)." } },
        { vi: "Kiến, mối, bọ cánh cứng", en: "Ants, termites, beetles", icon: "🐜", src: "4.1:10.2", lead: { en: "of", vi: "của" },
          note: { vi: "Kiến: dưới đá, trong đất, trên mặt đất. Mối: ở gốc thân saguaro. Bọ hút nhựa (sap beetle): trong hoa saguaro.",
                  en: "Desert ants: under rocks, in and on the soil. Termites: at the base of saguaro stems. Sap beetles: inside saguaro flowers." } },
        { vi: "Chuột kangaroo: hang", en: "Kangaroo rat: a burrow", icon: "🐀", src: "4.1:10.3", lead: { en: "of", vi: "của" },
          note: { vi: "Chuột kangaroo sống trong hang và ra ngoài tìm thức ăn vào ban đêm.", en: "Kangaroo rats live in burrows and come out to look for food at night." } }
      ] }
    ] },

    // ───────────── 4.2 Different ecosystems ─────────────
    { id: "many", vi: "Các hệ sinh thái khác", en: "Different ecosystems", icon: "🗺️", sec: "4.2", src: ["4.2:0", "4.2:0.2"],
      note: { vi: "Sonoran chỉ là một trong rất nhiều hệ sinh thái trên Trái Đất. Bài có thêm ba ví dụ: rừng ngập mặn, băng biển Bắc Cực, ruộng lúa nước.",
              en: "The Sonoran Desert is only one of Earth's many ecosystems. Three more examples: a mangrove forest, Arctic sea ice and a rice paddy." }, n: [
      { id: "mang", vi: "Rừng ngập mặn", en: "Mangrove forest", icon: "🌳", src: "4.2:1", lead: { en: "includes", vi: "gồm" },
        note: { vi: "Cây đước mọc với rễ ngâm trong nước biển, tạo thành rừng dọc bờ biển nhiều nước nhiệt đới.", en: "Mangroves are trees that grow with their roots in sea water, making forests along many tropical coasts." }, n: [
        { vi: "Cá con giữa rễ", en: "Young fish among roots", icon: "🐟", src: "4.2:1.0", lead: { en: "shelters", vi: "che chở" },
          note: { vi: "Cá con sống giữa các rễ đước, an toàn trước những con cá lớn có thể ăn chúng.", en: "Young fish live among the mangrove roots, safe from larger fish that might eat them." } },
        { vi: "Cá thòi lòi", en: "Mudskippers", icon: "🐠", src: "4.2:1.1", lead: { en: "feeds", vi: "nuôi" },
          note: { vi: "Cá thòi lòi bò lên bùn khi thủy triều rút, ăn bất cứ thứ gì tìm được.", en: "Mudskippers climb onto the mud when the tide is out and eat whatever they can find." } },
        { id: "decay", vi: "Lá rụng bị phân hủy", en: "Fallen leaves decay", icon: "🍂", src: ["4.2:2", "4.2:2.0"], lead: { en: "drops leaves", vi: "rụng lá rồi" },
          note: { vi: "Lá đước rụng xuống bùn bị vi khuẩn phân hủy; đó là khởi đầu của một chuỗi thức ăn.", en: "Mangrove leaves that fall onto the mud are decomposed by bacteria; this starts a food chain." }, n: [
          { vi: "Tôm, cua ăn lá", en: "Prawns and crabs eat them", icon: "🦀", src: "4.2:2.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Tôm và cua ăn những chiếc lá đã bị phân hủy một phần.", en: "Prawns and crabs eat the partly decomposed leaves." } },
          { vi: "Khỉ ăn cua", en: "Crab-eating macaques", icon: "🐒", src: "4.2:2.2", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Khỉ ăn cua leo qua các cây và bắt cua trên rễ cây và trên bùn.", en: "Crab-eating macaques, a kind of monkey, climb through the trees and catch crabs on the roots and mud." } }
        ] }
      ] },
      { id: "ice", vi: "Băng biển Bắc Cực", en: "Arctic sea ice", icon: "🧊", src: "4.2:3", lead: { en: "includes", vi: "gồm" },
        note: { vi: "Mùa đông lạnh đến mức một phần nước biển đóng băng; hải cẩu, gấu Bắc Cực và cáo Bắc Cực sống quanh băng.", en: "In winter it is so cold that some sea water freezes; seals, polar bears and Arctic foxes live around the ice." }, n: [
        { vi: "Hải cẩu", en: "Seals", icon: "🦭", src: "4.2:3.0", lead: { en: "is home to", vi: "là nhà của" },
          note: { vi: "Hải cẩu săn cá dưới nước nhưng phải ngoi lên mặt nước để thở không khí.", en: "Seals hunt fish under water but must come up to the surface to breathe air." } },
        { vi: "Gấu Bắc Cực", en: "Polar bears", icon: "🐻‍❄️", src: "4.2:3.1", lead: { en: "is home to", vi: "là nhà của" },
          note: { vi: "Gấu Bắc Cực đi tuần trên băng tìm hải cẩu để ăn; gấu bơi giỏi, đi được từ tảng băng này sang tảng khác.", en: "Polar bears patrol the ice looking for seals to eat; they swim well and move from one ice floe to another." } },
        { vi: "Cáo Bắc Cực", en: "Arctic foxes", icon: "🦊", src: "4.2:3.2", lead: { en: "is home to", vi: "là nhà của" },
          note: { vi: "Cáo Bắc Cực cũng tìm thức ăn trên băng.", en: "Arctic foxes also look for food on the ice." } },
        { id: "icealgae", vi: "Tảo dưới băng", en: "Algae under the ice", icon: "🟢", src: ["4.2:4", "4.2:4.0"], lead: { en: "lets light reach", vi: "cho ánh sáng tới" },
          note: { vi: "Đủ ánh sáng xuyên qua băng cho tảo đơn bào nhỏ li ti mọc ở mặt dưới tảng băng – nền móng của chuỗi thức ăn dưới băng.",
                  en: "Enough light passes through the ice for tiny single-celled algae to grow under the ice floes – the start of the food chain there." }, n: [
          { vi: "Sinh vật giống tôm → cá", en: "Shrimp-like animals → fish", icon: "🦐", src: "4.2:4.1", lead: { en: "→ feed", vi: "→ nuôi" },
            note: { vi: "Những sinh vật nhỏ giống tôm ăn tảo; cá ăn các sinh vật giống tôm đó.", en: "Tiny shrimp-like organisms eat the algae; fish eat the shrimp-like organisms." } }
        ] }
      ] },
      { id: "paddy", vi: "Ruộng lúa nước", en: "Rice paddy", icon: "🌾", src: "4.2:5", lead: { en: "includes", vi: "gồm" },
        note: { vi: "Không phải hệ sinh thái nào cũng tự nhiên: ruộng lúa do con người canh tác (ví dụ ở Malaysia) và có lúc được cho ngập nước.",
                en: "Not all ecosystems are natural: a rice paddy is farmed by people (for example in Malaysia) and is flooded at some times of year." }, n: [
        { vi: "Tảo ở nước nông", en: "Algae in shallow water", icon: "🟢", src: "4.2:5.0", lead: { en: "grows", vi: "có" },
          note: { vi: "Tảo mọc trong lớp nước nông và trên bùn ở rìa vùng ngập.", en: "Algae grow in the shallow water and on the mud at the edges of the flooded areas." } },
        { vi: "Cá, ếch, chuồn chuồn", en: "Fish, frogs, dragonflies", icon: "🐸", src: "4.2:5.1", lead: { en: "is visited by", vi: "có" },
          note: { vi: "Cá bơi vào ruộng ngập từ kênh dẫn nước; ếch và chuồn chuồn sinh sản trong nước.", en: "Fish swim into the flooded paddies from the canals; frogs and dragonflies breed in the water." } },
        { vi: "Nóng nhanh, nguội nhanh", en: "Warms fast, cools fast", icon: "🌡️", src: "4.2:6", lead: { en: "has water that", vi: "có nước" },
          note: { vi: "Nước ruộng nông nên ban ngày nóng lên nhanh, ban đêm nguội nhanh.", en: "The water is shallow, so it heats up quickly by day and cools quickly at night." } },
        { id: "fert", vi: "Phân bón", en: "Fertiliser", icon: "🧪", src: "4.2:6.0", lead: { en: "is given", vi: "được bón" },
          note: { vi: "Phân bón làm cả lúa lẫn tảo mọc nhanh hơn, nên có thêm thức ăn cho động vật.", en: "Fertiliser makes the rice and also the algae grow faster, giving more food for the animals." } },
        { vi: "Chim kiếm ăn", en: "Birds feeding", icon: "🐦", src: "4.2:6.1", lead: { en: "feeds", vi: "nuôi" },
          note: { vi: "Nhiều loài chim kiếm ăn trong và quanh ruộng lúa.", en: "Many birds feed in and around the paddy fields." } }
      ] },
      { id: "study", vi: "Khảo sát gần trường", en: "Survey near school", icon: "🔍", src: "4.2:8", lead: { en: "invites a", vi: "mời em" },
        note: { vi: "Suy nghĩ như nhà khoa học: tìm hiểu một hệ sinh thái gần trường – khu vườn, góc sân chơi, một nhóm cây hay một cái ao.",
                en: "Think like a scientist: study an ecosystem near your school – a garden, part of the playing field, a group of trees or a pond." }, n: [
        { vi: "An toàn ngoài trời", en: "Safety outdoors", icon: "🦺", src: "4.2:8.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Làm việc ngoài trời: ở cùng khu vực với cả lớp và luôn đi cùng một bạn.", en: "You work outside: stay in the same area as the class and always stay with a partner." } },
        { id: "kit", vi: "Dụng cụ tìm sinh vật", en: "Apparatus to find organisms", icon: "🧰", src: ["4.2:9", "4.2:8.1"], lead: { en: "uses", vi: "dùng" },
          note: { vi: "Chọn dụng cụ hợp với hệ sinh thái em khảo sát (hình trong sách không theo tỉ lệ).", en: "Choose the apparatus that suits the ecosystem you study (the book's drawings are not to scale)." }, n: [
          { id: "pit", vi: "Bẫy hố", en: "Pitfall trap", icon: "🥤", src: "4.2:9.0", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Cốc nhựa chôn ngang mặt đất; con vật bò trên mặt đất (như bọ cánh cứng) rơi vào. Kiểm tra thường xuyên, kẻo chỉ còn một con bọ ăn thịt béo múp!",
                    en: "A plastic cup set into the ground; small animals running over it, such as beetles, fall in. Check it often, or only one fat carnivorous beetle may be left!" } },
          { vi: "Vợt quét", en: "Sweep net", icon: "🥅", src: "4.2:9.1", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Túi lưới lớn trên cán dài, quét qua cỏ cao để bắt côn trùng, hoặc dùng ở ao, suối nhỏ.", en: "A large net on a long pole, swept through long grass to catch insects, or used in a pond or stream." } },
          { vi: "Tấm vải dưới cành", en: "Sheet under a branch", icon: "☂️", src: "4.2:9.2", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Gõ nhẹ cành thấp bằng que khi bạn căng tấm vải bên dưới; dùng ô lộn ngược cũng được.", en: "Gently tap a low branch with a stick while friends hold a sheet below; an upside-down umbrella works too." } },
          { vi: "Kính lúp, máy ảnh, khóa", en: "Lens, camera, keys", icon: "🔎", src: "4.2:9.3", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Kính lúp xem sinh vật rất nhỏ; máy ảnh chụp con chưa biết tên để định loại sau; sách và khóa định loại giúp gọi tên.",
                    en: "A hand lens for tiny organisms; a camera for ones you cannot name yet; books and identification keys help to name them." } }
        ] },
        { vi: "Chăm sóc, thả lại", en: "Take care, put back", icon: "🤲", src: "4.2:10", lead: { en: "promises to", vi: "hứa" },
          note: { vi: "Nếu bắt động vật: chăm sóc cẩn thận, không mang khỏi môi trường sống, thả lại đúng chỗ đã bắt.", en: "If you catch animals: look after them, never take them from their habitat, and release them exactly where you found them." } },
        { id: "survey", vi: "Các bước khảo sát", en: "Survey steps", icon: "📋", src: "4.2:11", lead: { en: "follows", vi: "làm theo" },
          note: { vi: "Quan sát vào nhiều thời điểm (cả ban đêm nếu được), rồi vẽ sơ đồ tương tác giữa sinh vật với nhau và với môi trường.",
                  en: "Visit at different times of day (even at night if you can), then draw the interactions between organisms and with the environment." }, n: [
          { vi: "Mô tả khu vực", en: "Describe the area", icon: "✏️", src: "4.2:10.0", lead: { en: "→ step 1", vi: "→ bước 1" },
            note: { vi: "Rộng bao nhiêu, có những cây gì, nắng hay râm, ẩm hay khô – mô tả hoặc vẽ lại.", en: "How big it is, what plants grow there, sunny or shady, damp or dry – describe or draw it." } },
          { vi: "Tìm các môi trường sống", en: "Find the habitats", icon: "🏠", src: "4.2:10.1", lead: { en: "→ step 2", vi: "→ bước 2" },
            note: { vi: "Ở khu vườn: dưới đá, trong đất, trên mặt đất, trên lá, trong hoa, trên thân cây, trong không khí.", en: "In a garden: under stones, in the soil, on the soil, on leaves, in flowers, on tree trunks, in the air." } },
          { vi: "Liệt kê sinh vật", en: "List the organisms", icon: "📝", src: "4.2:10.2", lead: { en: "→ step 3", vi: "→ bước 3" },
            note: { vi: "Tìm sinh vật ở từng môi trường sống; chưa biết tên thì chụp hoặc vẽ; có thể gặp cả nấm. Con vật đang làm gì?", en: "Look in each habitat and list what you find; photograph or draw any you cannot name; fungi count too. What are the animals doing?" } },
          { vi: "So sánh các thời điểm", en: "Compare different times", icon: "🕘", src: "4.2:11.0", lead: { en: "→ step 4", vi: "→ bước 4" },
            note: { vi: "Hệ sinh thái thay đổi thế nào giữa các thời điểm trong ngày?", en: "How does the ecosystem change at different times of day?" } },
          { vi: "Vẽ sơ đồ tương tác", en: "Draw the interactions", icon: "🕸️", src: "4.2:11.1", lead: { en: "→ step 5", vi: "→ bước 5" },
            note: { vi: "Gợi ý: côn trùng ghé hoa? con nào đang ăn? con nào trốn kẻ săn mồi hay nắng dưới cây? có hang? có sinh vật phân giải?",
                    en: "Ideas: insects at flowers? animals eating? anything hiding from predators or the Sun under a plant? burrows? decomposers?" } }
        ] }
      ] }
    ] },

    // ───────────── 4.3 Intruders in an ecosystem ─────────────
    { id: "intruders", vi: "Kẻ xâm nhập", en: "Intruders in an ecosystem", icon: "🐀", sec: "4.3", src: ["4.3:0", "4.3:0.2"],
      note: { vi: "Khi một loài mới bất ngờ đến hệ sinh thái, nó chen vào mạng lưới tương tác và ảnh hưởng tới các loài đã sống ở đó.",
              en: "When a new species suddenly arrives in an ecosystem, it fits into the network of interactions and affects the species already there." }, n: [
      { id: "nz", vi: "New Zealand tách biệt", en: "Separated New Zealand", icon: "🏝️", src: "4.3:1", lead: { en: "is told by", vi: "kể qua" },
        note: { vi: "New Zealand tách khỏi mọi vùng đất khác khoảng 66 triệu năm trước.", en: "New Zealand became separated from all other land about 66 million years ago." }, n: [
        { vi: "Đảo ở Thái Bình Dương", en: "In the Pacific Ocean", icon: "🌊", src: "4.3:1.0", lead: { en: "lies", vi: "nằm" },
          note: { vi: "New Zealand là một quốc gia ở Thái Bình Dương.", en: "New Zealand is a country in the Pacific Ocean." } },
        { vi: "Loài khác hẳn nơi khác", en: "Species unlike elsewhere", icon: "🦜", src: "4.3:1.1", lead: { en: "so it has", vi: "nên có" },
          note: { vi: "Vì bị tách biệt, các loài hình thành ở đây khác với các loài ở mọi nơi khác trên Trái Đất.", en: "Because it was cut off, the species that developed there were different from those anywhere else on Earth." } }
      ] },
      { id: "native", vi: "Loài bản địa", en: "Native species", icon: "🥝", src: "4.3:2", lead: { en: "has its own", vi: "có riêng" },
        note: { vi: "Trước khi có người, New Zealand không có thú săn mồi; nhiều **loài bản địa (native species)** chim làm tổ ngay trên mặt đất.",
                en: "Before humans came there were no predatory mammals; many **native species** of bird nested on the ground." }, n: [
        { vi: "Trứng, chim non an toàn", en: "Eggs and chicks safe", icon: "🥚", src: "4.3:2.0", lead: { en: "kept their", vi: "giữ được" },
          note: { vi: "Không có kẻ săn mồi ăn trứng, nên trứng và chim non được an toàn.", en: "There were no predators to eat the eggs, so eggs and young birds were safe." } },
        { vi: "Kiwi không biết bay", en: "Kiwis cannot fly", icon: "🥝", src: "4.3:2.1", lead: { en: "include", vi: "gồm" },
          note: { vi: "Ngay cả chim trưởng thành của vài loài bản địa, như chim kiwi, cũng không biết bay.", en: "Even the adults of several native birds, such as the kiwi, cannot fly." } }
      ] },
      { id: "humans", vi: "Con người đến", en: "Humans arrive", icon: "⛵", src: "4.3:3", lead: { en: "then saw", vi: "rồi đón" },
        note: { vi: "Con người đến, mang theo những loài không thuộc về New Zealand – như chuột đi lậu trên thuyền.", en: "People arrived, bringing species that did not belong in New Zealand – such as rats hiding on their boats." }, n: [
        { vi: "Khoảng 700 năm trước", en: "About 700 years ago", icon: "⏳", src: "4.3:3.0", lead: { en: "probably", vi: "có lẽ" },
          note: { vi: "Không ai biết chính xác lúc nào, nhưng có lẽ khoảng 700 năm trước.", en: "Nobody knows exactly when, but it was probably about 700 years ago." } },
        { id: "rats", vi: "Chuột ăn trứng", en: "Rats eat eggs", icon: "🐀", src: "4.3:3.1", lead: { en: "brought", vi: "mang theo" },
          note: { vi: "Nay chuột sống ở hầu khắp đất nước; chúng ăn trứng chim và chim non không thể tự vệ.", en: "Rats now live in most of the country; they eat birds' eggs and defenceless young birds." } }
      ] },
      { id: "intro", vi: "Các loài được đưa vào", en: "Species brought in", icon: "🚢", src: "4.3:4", lead: { en: "then got", vi: "rồi có thêm" },
        note: { vi: "Sau đó người ta đưa thêm nhiều loài vào: cừu, thỏ, rồi chồn ecmin (stoat) để kiểm soát thỏ.", en: "Since then other species have been introduced: sheep, rabbits, and then stoats to control the rabbits." }, n: [
        { vi: "Cừu lấy len, thịt", en: "Sheep for wool, meat", icon: "🐑", src: "4.3:4.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Nông dân mang cừu đến để lấy len và thịt.", en: "Farmers brought sheep for their wool and meat." } },
        { vi: "Thỏ trốn thoát", en: "Rabbits escape", icon: "🐇", src: "4.3:4.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Thỏ mang theo trên thuyền buồm làm thức ăn, nhưng trốn thoát và ăn cỏ ở đồng cỏ nuôi cừu.", en: "Rabbits came on sailing ships as food, but escaped and ate the grass in the sheep pastures." } },
        { vi: "Chồn ecmin để trị thỏ", en: "Stoats to control rabbits", icon: "🦦", src: "4.3:4.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Vì thế người ta đưa chồn ecmin từ châu Âu sang để kiểm soát thỏ.", en: "So people brought stoats from Europe to control the rabbits." } }
      ] },
      { id: "stoat", vi: "Chồn ecmin", en: "Stoats", icon: "🦦", src: "4.3:5", lead: { en: "then spread", vi: "rồi lan ra" },
        note: { vi: "Chồn ecmin lan khắp New Zealand: săn mồi dữ, sinh sản nhanh, và đã làm vài loài chim bản địa **tuyệt chủng (extinct)**.",
                en: "Stoats spread all over New Zealand: fierce hunters that breed fast, they have made several native birds **extinct**." }, n: [
        { vi: "Giết chim to hơn mình", en: "Kill birds bigger than them", icon: "💪", src: "4.3:5.0", lead: { en: "can", vi: "có thể" },
          note: { vi: "Chồn ecmin giết và ăn được những con chim lớn hơn chúng nhiều.", en: "Stoats can kill and eat birds much larger than themselves." } },
        { vi: "Cú cười, chim hét NZ", en: "Laughing owl, NZ thrush", icon: "🪦", src: "4.3:5.1", lead: { en: "wiped out", vi: "đã xóa sổ" },
          note: { vi: "Những loài đã tuyệt chủng gồm cú cười (laughing owl) và chim hét New Zealand (New Zealand thrush).", en: "Extinct species include the laughing owl and the New Zealand thrush." } },
        { id: "kiwi60", vi: "Gần 60% kiwi non", en: "Almost 60% of kiwi chicks", icon: "🐣", src: "4.3:5.2", lead: { en: "eat", vi: "ăn" },
          note: { vi: "Chồn ecmin ăn gần 60% số chim kiwi non.", en: "Stoats eat almost 60% of kiwi chicks." } }
      ] },
      { id: "erad", vi: "Diệt trừ hay kiểm soát", en: "Eradicate or control", icon: "🪤", src: "4.3:6", lead: { en: "are hard to", vi: "khó bị" },
        note: { vi: "Người New Zealand cố **diệt trừ tận gốc (eradicate)** chồn ecmin nhưng rất khó; điều làm được tốt nhất là kiểm soát số lượng.",
                en: "People in New Zealand try to **eradicate** stoats, but it is very difficult; the best they can do is control their numbers." }, n: [
        { vi: "Loại bỏ hoàn toàn", en: "Get rid of completely", icon: "🚫", src: "4.3:6.0", lead: { en: "=", vi: "=" },
          note: { vi: "Diệt trừ tận gốc nghĩa là loại bỏ hoàn toàn một loài khỏi một vùng.", en: "To eradicate means to get rid of a species completely from an area." } }
      ] },
      { id: "inv", vi: "Loài ngoại lai xâm hại", en: "Invasive species", icon: "⚠️", src: "4.3:7", lead: { en: "are", vi: "là" },
        note: { vi: "Ước tính 53 loài chim bản địa ở New Zealand đã tuyệt chủng từ khi có người – chủ yếu do **loài ngoại lai xâm hại (invasive species)**.",
                en: "Scientists think 53 native bird species in New Zealand have died out since humans came – mostly because of **invasive species**." }, n: [
        { vi: "Một phần do săn bắt", en: "Partly hunting", icon: "🏹", src: "4.3:7.0", lead: { en: "+", vi: "+" },
          note: { vi: "Một phần nguyên nhân là con người săn bắt và giết chim.", en: "Part of the cause was people hunting and killing the birds." } },
        { vi: "Phần lớn do loài xâm hại", en: "Mostly invasive species", icon: "🐾", src: "4.3:7.1", lead: { en: "caused by", vi: "do" },
          note: { vi: "Nhưng phần lớn là do các loài xâm hại được đưa đến.", en: "But most were caused by introduced invasive species." } }
      ] },
      { id: "buffel", vi: "Cỏ buffelgrass", en: "Buffelgrass", icon: "🌾", src: "4.3:9", lead: { en: "also include", vi: "còn có" },
        note: { vi: "Buffelgrass gốc ở châu Phi, châu Á, Trung Đông; trồng ở Arizona những năm 1930 làm thức ăn cho gia súc, nay lan nhanh ở Sonoran.",
                en: "Buffelgrass is native to Africa, Asia and the Middle East; planted in Arizona in the 1930s as cattle food, it now spreads fast in the Sonoran." }, n: [
        { vi: "Đám dày, hút nước", en: "Dense patches take water", icon: "💧", src: "4.3:9.0", lead: { en: "grows in", vi: "mọc thành" },
          note: { vi: "Buffelgrass mọc thành đám dày, lấy nước và chất dinh dưỡng từ đất.", en: "Buffelgrass grows in dense patches and takes water and nutrients from the soil." } }
      ] }
    ] },

    // ───────────── 4.4 Bioaccumulation ─────────────
    { id: "bio", vi: "Tích lũy sinh học", en: "Bioaccumulation", icon: "🦅", sec: "4.4",
      note: { vi: "Theo chân một chất độc khó phân hủy – DDT – đi dọc chuỗi thức ăn, từ côn trùng và tảo tới chim ăn thịt.",
              en: "Follow a poison that does not break down – DDT – along food chains, from insects and algae up to birds of prey." }, n: [
      { id: "decomp", vi: "Sinh vật phân giải", en: "Decomposers", icon: "🍄", src: "4.4:0", lead: { en: "recalls", vi: "nhắc lại" },
        note: { vi: "Bài mở đầu bằng việc nhớ lại **sinh vật phân giải (decomposer)** đã học ở lớp 7, rồi mới theo dõi DDT trong chuỗi thức ăn.",
                en: "The lesson starts by recalling **decomposers** from Stage 7, then follows DDT through a food chain." } },
      { id: "ddt", vi: "DDT, thuốc diệt côn trùng", en: "DDT, an insecticide", icon: "🧴", src: "4.4:1", lead: { en: "begins with", vi: "bắt đầu từ" },
        note: { vi: "DDT là **thuốc diệt côn trùng (insecticide)** – chất giết côn trùng, được sản xuất từ những năm 1940.",
                en: "DDT is an **insecticide** – a chemical that kills insects. It was first made in the 1940s." }, n: [
        { vi: "Côn trùng truyền bệnh", en: "Insects that carry disease", icon: "🦟", src: "4.4:1.0", lead: { en: "killed", vi: "diệt" },
          note: { vi: "Muỗi truyền bệnh sốt rét và bọ chét truyền bệnh sốt phát ban (typhus).", en: "Mosquitoes that transmit malaria and fleas that transmit typhus." } },
        { vi: "Sâu hại mùa màng", en: "Insects that eat crops", icon: "🌽", src: "4.4:1.1", lead: { en: "also killed", vi: "còn diệt" },
          note: { vi: "DDT cũng được dùng để diệt côn trùng ăn hại mùa màng.", en: "DDT was also used to kill insects that eat crops." } },
        { vi: "Phun cả lên người", en: "Sprayed on people too", icon: "🏖️", src: "4.4:1.2", lead: { en: "was even", vi: "thậm chí được" },
          note: { vi: "Khi đó không ai nghĩ DDT hại sinh vật khác: ảnh những năm 1940 cho thấy bãi biển được phun DDT, cả người trên đó cũng bị phun.",
                  en: "Nobody then thought DDT could harm anything but insects: a 1940s photo shows a beach sprayed with DDT, people included." } },
        { id: "carson", vi: "Mùa xuân im lặng, 1962", en: "Silent Spring, 1962", icon: "📖", src: "4.4:2", lead: { en: "was exposed in", vi: "bị vạch trần qua" },
          note: { vi: "Dần dần người ta thấy DDT hại cả động vật không ai muốn giết; năm 1962 sách 'Silent Spring' của Rachel Carson kể DDT giết cả chim.",
                  en: "Slowly people saw DDT harming animals nobody meant to kill; in 1962 Rachel Carson's book Silent Spring described it killing birds." }, n: [
          { vi: "Diệt côn trùng rất tốt", en: "Very good at killing insects", icon: "✅", src: "4.4:2.0", lead: { en: "agrees DDT is", vi: "thừa nhận DDT" },
            note: { vi: "DDT diệt côn trùng rất hiệu quả.", en: "DDT is very good at killing insects." } },
          { vi: "Rachel Carson", en: "Rachel Carson", icon: "✍️", src: "4.4:2.1", lead: { en: "was written by", vi: "do ai viết" },
            note: { vi: "Rachel Carson là một nhà văn người Mỹ.", en: "Rachel Carson was an American author." } },
          { vi: "Mọi người nhận ra", en: "People realised", icon: "💡", src: "4.4:2.2", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Sách làm nhiều người thấy một số thuốc diệt côn trùng, kể cả DDT, rất hại môi trường; nay các nhà khoa học hiểu nó hại hệ sinh thái thế nào.",
                    en: "It made many people see that some insecticides, DDT included, harm the environment; scientists now understand how." } }
        ] }
      ] },
      { id: "persist", vi: "Bền vững", en: "Persistent", icon: "⏳", src: "4.4:3", lead: { en: "is", vi: "là chất" },
        note: { vi: "DDT là chất **bền vững (persistent)**: không bị phân hủy, ở lại nhiều năm trong môi trường, sinh vật phân giải cũng không phân hủy được.",
                en: "DDT is a **persistent** chemical: it does not break down, stays in the environment for years and decomposers cannot break it down." }, n: [
        { vi: "Gió mang đi rất xa", en: "Blown very far", icon: "🌬️", src: "4.4:3.0", lead: { en: "so it is", vi: "nên bị" },
          note: { vi: "Khi phun, một phần DDT bay lên cao và có thể bị gió mang đi rất xa nơi đã dùng.", en: "When sprayed, some DDT is carried high into the air and blown very far from where it was used." } },
        { id: "stays", vi: "Ở lại suốt đời", en: "Stays for life", icon: "♾️", src: "4.4:3.1", lead: { en: "so it", vi: "nên nó" },
          note: { vi: "Vào cơ thể một con vật, DDT ở lại suốt đời con vật – không bao giờ bị phân hủy.", en: "Once in an animal's body, DDT stays there for its whole life – it never breaks down." } }
      ] },
      { id: "toxic", vi: "Độc", en: "Toxic", icon: "☠️", src: "4.4:4", lead: { en: "is", vi: "là chất" },
        note: { vi: "DDT **độc (toxic)** với nhiều loài động vật: ví dụ nó làm vỏ trứng chim rất mỏng và dễ vỡ.",
                en: "DDT is **toxic** (poisonous) to many animals: for example, it makes birds' eggshells very thin and easy to break." }, n: [
        { vi: "DDT trong chim mẹ", en: "DDT in the mother bird", icon: "🐦", src: "4.4:4.1", lead: { en: "→ starts with", vi: "→ bắt đầu từ" },
          note: { vi: "Con cò quăm mẹ có DDT trong cơ thể khi đẻ trứng.", en: "The female ibis had DDT in her body when she laid the eggs." } },
        { vi: "Trứng cò quăm không nở", en: "Ibis eggs that never hatched", icon: "🥚", src: "4.4:4.0", lead: { en: "→ leads to", vi: "→ dẫn tới" },
          note: { vi: "Một bức ảnh cũ trong sách chụp trứng cò quăm (ibis) không nở được.", en: "An old photograph in the book shows ibis eggs that did not hatch." } }
      ] },
      { id: "game", vi: "Trò chơi thẻ màu", en: "Token game model", icon: "🎲", src: ["4.4:5", "4.4:6"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Suy nghĩ như nhà khoa học: mô phỏng chuỗi côn trùng → chim nhỏ → đại bàng bằng thẻ màu, rồi so sánh số thẻ đỏ ở mỗi bậc.",
                en: "Think like a scientist: model the chain insects → small birds → eagle with coloured tokens, then compare the red tokens at each level." }, n: [
        { vi: "Người và thẻ cần có", en: "People and tokens needed", icon: "🧰", src: ["4.4:5.0", "4.4:5.1"], lead: { en: "needs", vi: "cần" },
          note: { vi: "Ít nhất 25 người (30 càng tốt), 200 thẻ xanh, vàng, đỏ, đồng hồ bấm giờ, túi nhỏ; thẻ vai: 1 đại bàng, ~8 chim nhỏ, ~21 côn trùng.",
                  en: "At least 25 people (30 is better), 200 blue, yellow and red tokens, a stopwatch, small bags; role cards: 1 eagle, ~8 small birds, ~21 insects." } },
        { vi: "Rải thẻ, nhận vai", en: "Spread tokens, take roles", icon: "🎴", src: "4.4:5.2", lead: { en: "→ steps 1–4", vi: "→ bước 1–4" },
          note: { vi: "Đánh dấu khu đủ rộng để chạy (ví dụ 25 m × 25 m), rải thẻ ngẫu nhiên, mỗi người bốc một thẻ vai và đứng ở mép khu.",
                  en: "Mark out an area to run in (e.g. 25 m by 25 m), spread the tokens randomly, everyone draws a role card and stands at the edge." } },
        { vi: "Côn trùng nhặt thẻ", en: "Insects pick up tokens", icon: "🐛", src: "4.4:5.3", lead: { en: "→ steps 5–6", vi: "→ bước 5–6" },
          note: { vi: "'Bắt đầu!': côn trùng nhặt thẻ, mỗi lần một thẻ; sau 15–20 giây 'Dừng!', đếm thẻ từng màu và ghi lại.",
                  en: "'Go!': the insects pick up tokens one at a time; after 15–20 seconds, 'Stop!' – they count each colour and it is recorded." } },
        { vi: "Chim nhỏ ăn côn trùng", en: "Small birds eat insects", icon: "🐦", src: ["4.4:6.0", "4.4:6.1"], lead: { en: "→ steps 7–8", vi: "→ bước 7–8" },
          note: { vi: "Chim nhỏ chạm vai côn trùng để 'ăn', nhận hết thẻ của nó, mỗi lần một con; sau 15–20 giây dừng, côn trùng ra ngoài, chim đếm thẻ.",
                  en: "Small birds tap an insect to 'eat' it and take all its tokens, one insect at a time; after 15–20 s they stop, insects leave, birds count." } },
        { vi: "Đại bàng ăn chim nhỏ", en: "The eagle eats small birds", icon: "🦅", src: "4.4:6.2", lead: { en: "→ steps 9–10", vi: "→ bước 9–10" },
          note: { vi: "Lặp lại, lần này đại bàng 'ăn' chim nhỏ; về lớp ghi mọi kết quả lên bảng.", en: "Repeat, but now the eagle 'eats' the small birds; back in class, write all the results on the board." } }
      ] },
      { id: "bioacc", vi: "Tích lũy sinh học", en: "Bioaccumulation", icon: "📥", src: "4.4:7", lead: { en: "shows", vi: "cho thấy" },
        note: { vi: "DDT trong mọi con tảo một con tôm ăn suốt đời **tích tụ (accumulates)** trong cơ thể nó: đó là **tích lũy sinh học (bioaccumulation)**.",
                en: "All the DDT in all the algae a shrimp eats in its life **accumulates** (builds up) in its body: this is **bioaccumulation**." }, n: [
        { vi: "Phun DDT xuống nước", en: "DDT sprayed onto water", icon: "💦", src: "4.4:7.0", lead: { en: "is pictured as", vi: "được hình dung" },
          note: { vi: "Tảo hấp thụ một ít DDT; tôm ăn tảo, cá ăn tôm, chim cốc (chim ăn cá) ăn cá.", en: "Tiny algae take up some DDT; shrimps eat the algae, fish eat the shrimps, cormorants (fish-eating birds) eat the fish." } },
        { vi: "Sống lâu hơn, nhiều hơn", en: "Longer life, more DDT", icon: "⌛", src: "4.4:7.1", lead: { en: "grows with", vi: "tăng theo" },
          note: { vi: "Sinh vật sống càng lâu và ăn vào càng nhiều DDT thì trong cơ thể càng nhiều DDT.", en: "The longer an organism lives and the more DDT it takes in, the more DDT is in its body." } }
      ] },
      { id: "biomag", vi: "Khuếch đại sinh học", en: "Biomagnification", icon: "🔺", src: "4.4:9", lead: { en: "shows", vi: "cho thấy" },
        note: { vi: "Nồng độ DDT trong cơ thể động vật tăng dần khi đi lên chuỗi thức ăn: gọi là **khuếch đại sinh học (biomagnification)**.",
                en: "The concentration of DDT in animals' bodies increases as you go up the food chain: this is **biomagnification**." }, n: [
        { vi: "Dồn tiếp lên trên", en: "Keeps building up", icon: "⬆️", src: ["4.4:8", "4.4:8.0", "4.4:8.1"], lead: { en: "happens as DDT", vi: "xảy ra khi DDT" },
          note: { vi: "DDT trong mọi con tôm một con cá ăn dồn vào con cá; DDT trong mọi con cá một con chim cốc ăn suốt đời dồn vào chim cốc.",
                  en: "The DDT in all the shrimps a fish eats builds up in the fish; the DDT in all the fish a cormorant eats in its life builds up in the cormorant." } },
        { id: "ppm", vi: "Phần triệu (ppm)", en: "Parts per million (ppm)", icon: "⚖️", src: "4.4:9.0", lead: { en: "is measured in", vi: "được đo bằng" },
          note: { vi: "Nồng độ tính bằng ppm: số gam DDT trong một triệu gam sinh vật.", en: "Concentration in ppm: the number of grams of DDT in one million grams of the organisms." } },
        { id: "data", vi: "Số liệu trong sách", en: "The book's data", icon: "📊", src: "4.4:9.1", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "DDT phun xuống nước để diệt bọ gậy muỗi; nồng độ đo được ở từng bậc của chuỗi thức ăn dưới nước.", en: "DDT was sprayed onto water to kill mosquito larvae; its concentration was measured at each level of the food chain." }, n: [
          { vi: "Nước: 0.00005 ppm", en: "Water: 0.00005 ppm", icon: "💧", lead: { en: "→ start", vi: "→ khởi đầu" },
            note: { vi: "Nước chứa rất ít DDT: 0.00005 ppm.", en: "The water held very little DDT: 0.00005 ppm." } },
          { vi: "Sinh vật nguyên sinh: 0.04", en: "Protoctists: 0.04 ppm", icon: "🦠", lead: { en: "→ absorbed by", vi: "→ hấp thụ vào" },
            note: { vi: "Sinh vật nguyên sinh đơn bào (protoctist) hấp thụ DDT: 0.04 ppm.", en: "Single-celled protoctists that absorb DDT: 0.04 ppm." } },
          { vi: "Tôm: 0.16 ppm", en: "Shrimps: 0.16 ppm", icon: "🦐", lead: { en: "→ eaten by", vi: "→ bị ăn bởi" },
            note: { vi: "Tôm ăn rất nhiều sinh vật nguyên sinh: 0.16 ppm.", en: "Shrimps, which eat many protoctists: 0.16 ppm." } },
          { vi: "Cá tuế: 0.50 ppm", en: "Minnows: 0.50 ppm", icon: "🐟", lead: { en: "→ eaten by", vi: "→ bị ăn bởi" },
            note: { vi: "Cá tuế (minnow) ăn tôm: 0.50 ppm.", en: "Minnows, which eat shrimps: 0.50 ppm." } },
          { vi: "Chim cốc: 26.40 ppm", en: "Cormorants: 26.40 ppm", icon: "🐦‍⬛", lead: { en: "→ eaten by", vi: "→ bị ăn bởi" },
            note: { vi: "Chim cốc ăn cá tuế: 26.40 ppm – cao nhất chuỗi.", en: "Cormorants, which eat minnows: 26.40 ppm – the highest in the chain." } }
        ] }
      ] },
      { id: "biodeg", vi: "Phân hủy sinh học được", en: "Biodegradable", icon: "🍂", src: "4.4:10", lead: { en: "≠", vi: "≠" },
        note: { vi: "Một số thuốc diệt côn trùng **phân hủy sinh học được (biodegradable)**: vi sinh vật trong môi trường hoặc trong cơ thể động vật phân hủy được chúng.",
                en: "Some insecticides are **biodegradable**: microorganisms in the environment or inside an animal's body can break them down." } }
    ] }
  ] },
  links: [
    { a: "icealgae", b: "prod", vi: "cũng tạo thức ăn", en: "also make food" },
    { a: "decay", b: "decomp", vi: "là việc của", en: "is the work of" },
    { a: "inv", b: "eco", vi: "chen vào", en: "breaks into an" },
    { a: "inv", b: "native", vi: "đe dọa", en: "threaten" },
    { a: "env", b: "eco", vi: "là một phần của", en: "is part of an" },
    { a: "krat", b: "temp", vi: "tránh nóng nhờ", en: "dodges the heat" },
    { a: "survey", b: "hab", vi: "tìm ra các", en: "finds each" },
    { a: "game", b: "web", vi: "mô phỏng", en: "models a" },
    { a: "persist", b: "bioacc", vi: "dẫn đến", en: "leads to" },
    { a: "bioacc", b: "biomag", vi: "≠", en: "≠" },
    { a: "fert", b: "web", vi: "thêm thức ăn cho", en: "adds food to" }
  ]
});
