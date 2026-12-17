// 📖 Book figures of Unit 4 "Ecosystems" (Science Learner's Book 8, pages 126–151), redrawn and played step by step.
// Every label, name and number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  // a named box (centre x, y; width w) drawn as a rectangle with its name in the middle
  function node(n, fill) {
    return [{ rect: { from: [n[0] - n[2] / 2, n[1] - 0.3], to: [n[0] + n[2] / 2, n[1] + 0.3], fill: fill || "f", color: "a" } }, { note: { at: [n[0], n[1]], text: n[3] } }];
  }
  // an arrow from box a to box b, cut at the two box edges
  function link(a, b, color) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const cut = function (n) { return Math.min(dx ? (n[2] / 2 + 0.05) / Math.abs(dx) : 9, dy ? 0.38 / Math.abs(dy) : 9); };
    const s0 = cut(a), s1 = 1 - cut(b);
    const r = function (v) { return Math.round(v * 100) / 100; };
    return { arrow: { from: [r(a[0] + dx * s0), r(a[1] + dy * s0)], to: [r(a[0] + dx * s1), r(a[1] + dy * s1)], color: color || "b" } };
  }

  // ---- 4.1 The Sonoran Desert: the food web (page 130) ----
  const hawk = [5.3, 6.6, 2.9, "red-tailed hawk"], snake = [2.2, 5.0, 2.3, "rattlesnake"], lizard = [8.5, 4.6, 2.8, "collared lizard"],
    rat = [2.1, 2.8, 2.5, "kangaroo rat"], hopper = [8.6, 2.6, 2.4, "grasshopper"], pear = [4.2, 0.7, 3.6, "prickly pear cactus"], brush = [8.5, 0.7, 2.6, "brittlebrush"];
  window.GAME_BOOKFIGS.push(
    {
      book: "s8", unit: 4, sec: "4.1", at: 8, page: 130,
      title: { vi: "Lưới thức ăn ở Sa mạc Sonoran", en: "A food web in the Sonoran Desert" },
      graph: { x: [0, 10.6], y: [0, 7.2], plain: true, equal: true, h: 362 },
      steps: [
        { say: { en: "This is the book's food web from the Sonoran Desert. It starts at the bottom with two plants: prickly pear cactus and brittlebrush. Plants use the energy in sunlight to make food.", vi: "Đây là lưới thức ăn ở Sa mạc Sonoran trong sách. Nó bắt đầu ở dưới cùng với hai loài cây: xương rồng lê gai và cây brittlebrush. Thực vật dùng năng lượng ánh sáng Mặt Trời để tạo thức ăn." },
          show: node(pear, "e").concat(node(brush, "e")) },
        { say: { en: "Kangaroo rats and grasshoppers come next. Arrows go from both plants to the kangaroo rat, and from both plants to the grasshopper.", vi: "Tiếp theo là chuột kangaroo và châu chấu. Mũi tên đi từ cả hai cây đến chuột kangaroo, và từ cả hai cây đến châu chấu." },
          show: node(rat).concat(node(hopper), [link(pear, rat), link(brush, rat), link(pear, hopper), link(brush, hopper)]) },
        { say: { en: "An arrow goes from the grasshopper to the collared lizard. Arrows go from the kangaroo rat and from the collared lizard to the rattlesnake.", vi: "Một mũi tên đi từ châu chấu đến thằn lằn cổ khoang. Các mũi tên đi từ chuột kangaroo và từ thằn lằn cổ khoang đến rắn đuôi chuông." },
          show: node(lizard).concat(node(snake), [link(hopper, lizard), link(rat, snake), link(lizard, snake)]) },
        { say: { en: "At the top is the red-tailed hawk. Arrows reach it from the rattlesnake, the collared lizard and – by the long curved arrow – the kangaroo rat.", vi: "Trên cùng là diều hâu đuôi đỏ. Các mũi tên đến nó từ rắn đuôi chuông, thằn lằn cổ khoang và – theo mũi tên cong dài – chuột kangaroo." },
          show: node(hawk).concat([link(snake, hawk), link(lizard, hawk),
            { curve: { pts: [[0.9, 3.12], [0.45, 4.4], [0.7, 5.9], [1.9, 6.55], [3.5, 6.65]], color: "b" } }, { arrow: { from: [3.3, 6.65], to: [3.83, 6.62], color: "b" } }]) },
        { say: { en: "Now you try, as the book asks: which two organisms are the producers? Why could the web not exist without them? And what do the arrows stand for?", vi: "Đến lượt em, như sách hỏi: hai sinh vật nào là sinh vật sản xuất? Vì sao lưới không thể tồn tại nếu thiếu chúng? Và các mũi tên biểu thị điều gì?" }, show: [] }
      ]
    },

    // ---- 4.1 Non-living things in the desert (pages 129–130) ----
    {
      book: "s8", unit: 4, sec: "4.1", at: 6, page: 129,
      title: { vi: "Các yếu tố không sống ở sa mạc", en: "Non-living things in the desert" },
      grid: { rows: [["Non-living factor", "How it affects desert organisms"],
        ["Light", "Bright sunlight lets plants photosynthesise and make food."],
        ["Temperature", "Very hot by day, much cooler at night; nocturnal animals and burrows."],
        ["Soil", "Minerals for plants; building material for ground-nesting birds."],
        ["Water", "Keeps cells alive; rain lets organisms become active and reproduce."],
        ["Air", "Carbon dioxide for photosynthesis; oxygen for respiration."]],
        head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]] },
      steps: [
        { say: { en: "Organisms in the Sonoran Desert also interact with the non-living parts of their environment. The book lists five. First, light: bright sunlight lets the plants photosynthesise, making food that other organisms eat.", vi: "Sinh vật ở Sa mạc Sonoran còn tương tác với các phần không sống của môi trường. Sách nêu năm yếu tố. Thứ nhất, ánh sáng: nắng gắt giúp cây quang hợp, tạo thức ăn cho các sinh vật khác." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0], [1, 1]] }] },
        { say: { en: "Temperature: very hot in the day, much lower at night. Nocturnal animals avoid overheating and drying out, and a tarantula shelters in a cool burrow by day.", vi: "Nhiệt độ: ban ngày rất nóng, ban đêm thấp hơn nhiều. Động vật hoạt động về đêm tránh được quá nóng và mất nước, còn nhện tarantula trú ban ngày trong hang mát." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
        { say: { en: "Soil: rocks and soil give plants minerals to grow, and give ground-nesting birds material to build with.", vi: "Đất: đá và đất cho cây chất khoáng để lớn, và cho chim làm tổ trên mặt đất vật liệu để xây tổ." }, show: [{ reveal: [[3, 1]] }, { hl: [[3, 0], [3, 1]] }] },
        { say: { en: "Water: every organism needs water to keep its cells alive. When rain comes, organisms become more active and reproduce.", vi: "Nước: mọi sinh vật cần nước để giữ tế bào sống. Khi mưa đến, sinh vật hoạt động mạnh hơn và sinh sản." }, show: [{ reveal: [[4, 1]] }, { hl: [[4, 0], [4, 1]] }] },
        { say: { en: "Air: carbon dioxide for photosynthesis, oxygen for respiration. And it works both ways – kangaroo rat droppings become part of the soil, and organisms' gases change the air.", vi: "Không khí: carbon dioxide cho quang hợp, oxygen cho hô hấp. Và tác động đi cả hai chiều – phân chuột kangaroo thành một phần của đất, còn khí do sinh vật trao đổi làm thay đổi không khí." }, show: [{ reveal: [[5, 1]] }, { hl: [[5, 0], [5, 1]] }] }
      ]
    },

    // ---- 4.1 Habitats in a desert ecosystem (page 131) ----
    {
      book: "s8", unit: 4, sec: "4.1", at: 10, page: 131,
      title: { vi: "Các môi trường sống trong hệ sinh thái sa mạc", en: "Habitats in a desert ecosystem" },
      grid: { rows: [["Organism", "Its habitat"],
        ["saguaro cactus", "the open desert"],
        ["Gila woodpecker", "a saguaro cactus (nest); the air and ground of the open desert (food)"],
        ["desert ant", "underneath the rocks and soil, and on the soil surface"],
        ["termites", "the base of the saguaro stems"],
        ["sap beetles", "inside the saguaro flowers"],
        ["kangaroo rat", "burrows; out at night to look for food"]],
        head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1]] },
      steps: [
        { say: { en: "A habitat is the place where an organism naturally lives. One desert holds many different habitats. The saguaro cactus lives in the open desert.", vi: "Môi trường sống là nơi một sinh vật sống trong tự nhiên. Một sa mạc có rất nhiều môi trường sống. Xương rồng saguaro sống ở vùng sa mạc trống trải." }, show: [{ reveal: [[1, 1]] }, { hl: [[1, 0], [1, 1]] }] },
        { say: { en: "A Gila woodpecker uses two places: a saguaro cactus, where it nests, and the air and ground of the open desert, where it collects food.", vi: "Chim gõ kiến Gila dùng hai nơi: cây saguaro, nơi làm tổ, và không trung cùng mặt đất sa mạc, nơi kiếm ăn." }, show: [{ reveal: [[2, 1]] }, { hl: [[2, 0], [2, 1]] }] },
        { say: { en: "Desert ants live under rocks and soil and on the soil surface. Termites live at the base of saguaro stems.", vi: "Kiến sa mạc sống dưới đá, trong đất và trên mặt đất. Mối sống ở gốc thân saguaro." }, show: [{ reveal: [[3, 1], [4, 1]] }, { hl: [[3, 0], [3, 1], [4, 0], [4, 1]] }] },
        { say: { en: "Sap beetles live inside saguaro flowers, and kangaroo rats live in burrows and come out at night for food. Now you try, as the book asks: how is an ecosystem different from a habitat?", vi: "Bọ hút nhựa sống trong hoa saguaro, còn chuột kangaroo sống trong hang và ra ngoài kiếm ăn ban đêm. Đến lượt em, như sách hỏi: hệ sinh thái khác môi trường sống thế nào?" }, show: [{ reveal: [[5, 1], [6, 1]] }, { hl: [[5, 0], [5, 1], [6, 0], [6, 1]] }] }
      ]
    },

    // ---- 4.2 Mangrove forest (page 134) ----
    {
      book: "s8", unit: 4, sec: "4.2", at: 2, page: 134,
      title: { vi: "Rừng ngập mặn: từ lá rụng đến khỉ ăn cua", en: "Mangrove forest: from fallen leaves to crab-eating macaques" },
      graph: { x: [0, 10.6], y: [0, 5.6], plain: true, equal: true, h: 288 },
      steps: [
        { say: { en: "Mangroves are trees that grow with their roots in sea water, along the coasts of many tropical countries. Young fish live among the roots, safe from larger fish.", vi: "Cây ngập mặn mọc với rễ ngâm trong nước biển, dọc bờ biển nhiều nước nhiệt đới. Cá con sống giữa các rễ, an toàn trước cá lớn." },
          show: [{ rect: { from: [0, 0], to: [6.2, 1.6], fill: "g" } }, { poly: { pts: [[0, 0], [10.6, 0], [10.6, 1.9], [6.8, 1.9], [6.2, 0.3], [0, 0.3]], fill: "b" } },
            { rect: { from: [2.85, 1.6], to: [3.15, 3.6], fill: "b", solid: true, color: "b" } }, { circle: { at: [3, 4.35], r: 1.1, fill: "e", solid: true, color: "e" } },
            { curve: { pts: [[3, 2.2], [2.3, 1.2], [1.8, 0.3]], color: "b" } }, { curve: { pts: [[3, 2.2], [3.7, 1.2], [4.2, 0.3]], color: "b" } }, { curve: { pts: [[3, 2.0], [2.8, 1.0], [2.6, 0.3]], color: "b" } },
            { note: { at: [4.3, 4.6], text: "mangrove tree", anchor: "start" } },
            { circle: { at: [1.2, 0.9], r: 0.15, fill: "f", solid: true, color: "f" } }, { circle: { at: [4.9, 1.1], r: 0.15, fill: "f", solid: true, color: "f" } },
            { note: { at: [5.2, 1.45], text: "young fish" } }] },
        { say: { en: "When the tide is out, mudskippers climb onto the mud and feed on whatever they find. Mangrove leaves fall onto the mud.", vi: "Khi thuỷ triều rút, cá thòi lòi bò lên bùn và ăn bất cứ thứ gì tìm được. Lá đước rụng xuống bùn." },
          show: [{ circle: { at: [7.1, 2.1], r: 0.18, fill: "h", solid: true, color: "h" } }, { note: { at: [7.0, 2.6], text: "mudskipper" } },
            { circle: { at: [9.0, 2.05], r: 0.12, fill: "e", solid: true, color: "e" } }, { circle: { at: [9.35, 2.05], r: 0.12, fill: "e", solid: true, color: "e" } }, { note: { at: [9.3, 2.6], text: "fallen leaves" } }] },
        { say: { en: "Bacteria decompose the leaves. Prawns and crabs eat the partly decomposed leaves.", vi: "Vi khuẩn phân huỷ lá. Tôm và cua ăn những chiếc lá đã phân huỷ một phần." },
          show: [{ arrow: { from: [9.2, 2.95], to: [9.2, 3.55], color: "b" } }, { note: { at: [9.0, 3.85], text: "prawns and crabs" } }, { note: { at: [8.7, 1.35], text: "decomposed by bacteria", color: "a" } }] },
        { say: { en: "Crab-eating macaques – a kind of monkey – climb through the trees and catch crabs on the roots and the mud.", vi: "Khỉ ăn cua – một loài khỉ – leo qua các cây và bắt cua trên rễ cây và trên bùn." },
          show: [{ arrow: { from: [9.2, 4.15], to: [9.2, 4.75], color: "b" } }, { note: { at: [8.9, 5.1], text: "crab-eating macaques" } }] }
      ]
    },

    // ---- 4.2 Sea ice in the Arctic Ocean (page 134) ----
    {
      book: "s8", unit: 4, sec: "4.2", at: 4, page: 134,
      title: { vi: "Trên và dưới băng biển Bắc Cực", en: "Above and below the Arctic sea ice" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 306 },
      steps: [
        { say: { en: "In the Arctic winter it is so cold that some of the sea water freezes into floating sheets of ice, called ice floes.", vi: "Mùa đông ở Bắc Cực lạnh đến mức một phần nước biển đóng băng thành những tảng băng nổi, gọi là tảng băng trôi." },
          show: [{ rect: { from: [0, 0], to: [10.6, 3.6], fill: "g" } }, { poly: { pts: [[1.2, 3.6], [1.6, 4.0], [7.4, 4.0], [7.8, 3.6], [7.4, 3.25], [1.6, 3.25]], fill: "#ffffff", solid: true, color: "g" } },
            { note: { at: [4.5, 3.65], text: "sea ice (ice floe)" } }] },
        { say: { en: "Enough light passes through the ice for tiny algae – single-celled plants – to grow on the underside of the ice floes.", vi: "Đủ ánh sáng xuyên qua băng để tảo nhỏ li ti – thực vật đơn bào – mọc ở mặt dưới các tảng băng." },
          show: [{ circle: { at: [0.6, 5.5], r: 0.35, fill: "f", solid: true, color: "f" } }, { arrow: { from: [1.0, 5.1], to: [2.2, 3.35], color: "f" } },
            { seg: { from: [1.7, 3.18], to: [7.3, 3.18], color: "e", width: 5 } }, { note: { at: [4.5, 2.8], text: "algae" } }] },
        { say: { en: "Tiny shrimp-like organisms eat the algae, and fish eat the shrimp-like organisms.", vi: "Những sinh vật nhỏ giống tôm ăn tảo, và cá ăn các sinh vật giống tôm đó." },
          show: [{ arrow: { from: [4.5, 2.5], to: [4.5, 2.0] } }, { note: { at: [4.5, 1.7], text: "shrimp-like organisms" } },
            { arrow: { from: [4.5, 1.4], to: [4.5, 0.9] } }, { note: { at: [4.5, 0.6], text: "fish" } }] },
        { say: { en: "Seals hunt fish in the water but must come up to breathe air. Polar bears patrol the ice for seals, swimming from one floe to another. Arctic foxes also look for food on the ice.", vi: "Hải cẩu săn cá dưới nước nhưng phải ngoi lên để thở. Gấu Bắc Cực tuần tra trên băng tìm hải cẩu, bơi từ tảng này sang tảng khác. Cáo Bắc Cực cũng tìm thức ăn trên băng." },
          show: [{ arrow: { from: [5.2, 0.6], to: [8.6, 1.9] } }, { note: { at: [9.0, 2.2], text: "seals" } },
            { arrow: { from: [9.0, 2.55], to: [7.6, 4.1] } }, { note: { at: [6.4, 4.4], text: "polar bears" } },
            { note: { at: [3.0, 4.4], text: "Arctic foxes" } }] }
      ]
    },

    // ---- 4.2 Equipment for investigating a local ecosystem (page 136) ----
    {
      book: "s8", unit: 4, sec: "4.2", at: 9, page: 136,
      title: { vi: "Dụng cụ tìm sinh vật trong hệ sinh thái gần trường", en: "Equipment for finding organisms near your school" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 306 },
      steps: [
        { say: { en: "A pitfall trap is a plastic cup set into the ground. Small animals that crawl or run over the surface, such as beetles, fall in and cannot get out. Check it often!", vi: "Bẫy hố là cốc nhựa chôn ngang mặt đất. Con vật nhỏ bò hoặc chạy trên mặt đất, như bọ cánh cứng, rơi vào và không ra được. Nhớ kiểm tra thường xuyên!" },
          show: [{ rect: { from: [0.3, 3.4], to: [3.1, 5.0], fill: "b" } }, { poly: { pts: [[1.1, 5.0], [2.3, 5.0], [2.1, 3.7], [1.3, 3.7]], fill: "#ffffff", solid: true, color: "a" } },
            { circle: { at: [1.7, 4.0], r: 0.15, fill: "a", solid: true, color: "a" } }, { note: { at: [1.7, 3.0], text: "pitfall trap" } }] },
        { say: { en: "A sweep net has a large net on a long pole. Sweep it through long grass to catch insects, or use it in a pond or small stream.", vi: "Vợt quét có túi lưới lớn ở đầu cán dài. Quét nó qua cỏ cao để bắt côn trùng, hoặc dùng ở ao, suối nhỏ." },
          show: [{ seg: { from: [4.0, 3.4], to: [5.4, 4.5], color: "b", width: 3 } }, { circle: { at: [5.8, 4.8], r: 0.45, fill: "#ffffff", solid: true, color: "a" } }, { note: { at: [5.3, 3.0], text: "sweep net" } }] },
        { say: { en: "For insects in the lower branches of trees, gently hit a branch with a stick while friends hold a large sheet underneath – or use an upside-down umbrella.", vi: "Với côn trùng trên cành thấp, gõ nhẹ cành bằng que trong khi bạn giữ một tấm vải lớn bên dưới – hoặc dùng ô lật ngược." },
          show: [{ poly: { pts: [[7.3, 3.5], [10.2, 3.5], [9.8, 5.0], [7.7, 5.0]], fill: "#ffffff", solid: true, color: "a" } }, { seg: { from: [8.4, 5.4], to: [9.9, 4.4], color: "b", width: 3 } }, { note: { at: [8.8, 3.0], text: "sheet and stick" } }] },
        { say: { en: "A hand lens helps you look at very small organisms. A camera records organisms you cannot name yet. Books and quick identification keys help you identify what you find.", vi: "Kính lúp giúp quan sát sinh vật rất nhỏ. Máy ảnh ghi lại những loài em chưa biết tên. Sách và khoá định loại nhanh giúp em nhận biết sinh vật tìm được." },
          show: [{ circle: { at: [1.5, 1.4], r: 0.55, fill: "g" } }, { seg: { from: [1.9, 1.0], to: [2.5, 0.4], color: "a", width: 4 } }, { note: { at: [1.7, 0.2], text: "hand lens" } },
            { rect: { from: [4.9, 0.6], to: [5.7, 2.0], fill: "h" } }, { note: { at: [5.3, 0.2], text: "camera" } },
            { poly: { pts: [[7.6, 0.7], [8.8, 0.6], [10.0, 0.7], [10.0, 1.9], [8.8, 1.8], [7.6, 1.9]], fill: "f" } }, { seg: { from: [8.8, 0.6], to: [8.8, 1.8], color: "a", width: 1.5 } }, { note: { at: [8.8, 0.2], text: "books and keys" } }] }
      ]
    },

    // ---- 4.3 New Zealand timeline (page 140) ----
    {
      book: "s8", unit: 4, sec: "4.3", at: 1, page: 140,
      title: { vi: "New Zealand: từ khi tách ra đến hôm nay", en: "New Zealand: from separation to today" },
      graph: { x: [0, 10.6], y: [0, 4.4], plain: true, equal: true, h: 232 },
      steps: [
        { say: { en: "About 66 million years ago New Zealand became separated from all other land. Its species developed differently from those elsewhere on Earth. The line is not to scale.", vi: "Khoảng 66 triệu năm trước, New Zealand tách khỏi mọi vùng đất khác. Các loài ở đây phát triển khác với nơi khác trên Trái Đất. Trục thời gian không theo tỉ lệ." },
          show: [{ arrow: { from: [0.3, 2.2], to: [10.4, 2.2], color: "a" } }, { circle: { at: [0.9, 2.2], r: 0.12, fill: "b", solid: true, color: "b" } },
            { note: { at: [0.4, 3.5], text: "about 66 million years ago", anchor: "start" } }, { note: { at: [0.4, 3.0], text: "New Zealand separates", anchor: "start" } },
            { note: { at: [10.4, 4.2], text: "(not to scale)", anchor: "end", color: "h" } }] },
        { say: { en: "There were no predatory mammals. Many native birds nested on the ground, and their eggs and chicks were safe. Adults of some, like the kiwi, cannot even fly.", vi: "Không có thú săn mồi. Nhiều loài chim bản địa làm tổ trên mặt đất, trứng và chim non vẫn an toàn. Chim trưởng thành của vài loài, như kiwi, còn không biết bay." },
          show: [{ seg: { from: [1.1, 2.45], to: [3.6, 2.45], color: "e", width: 6 } }, { note: { at: [2.4, 1.8], text: "no predatory mammals", color: "e" } }] },
        { say: { en: "People probably arrived about 700 years ago. Rats stowed away on their boats and now eat birds' eggs and chicks. Later came sheep, rabbits and then stoats.", vi: "Con người có lẽ đến khoảng 700 năm trước. Chuột trốn theo thuyền của họ và nay ăn trứng, chim non. Sau đó là cừu, thỏ rồi chồn ecmin." },
          show: [{ circle: { at: [4.6, 2.2], r: 0.12, fill: "b", solid: true, color: "b" } }, { note: { at: [5.0, 1.25], text: "about 700 years ago" } }, { note: { at: [5.0, 0.8], text: "people arrive with rats" } },
            { circle: { at: [7.0, 2.2], r: 0.12, fill: "b", solid: true, color: "b" } }, { note: { at: [7.0, 3.5], text: "later" } }, { note: { at: [7.0, 3.0], text: "sheep, rabbits, stoats" } }] },
        { say: { en: "Today: scientists think 53 species of native bird have become extinct since humans arrived – partly from hunting, but mostly because of introduced invasive species.", vi: "Ngày nay: các nhà khoa học cho rằng 53 loài chim bản địa đã tuyệt chủng kể từ khi con người đến – một phần do săn bắt, nhưng chủ yếu do các loài ngoại lai xâm hại." },
          show: [{ circle: { at: [9.6, 2.2], r: 0.12, fill: "b", solid: true, color: "b" } }, { note: { at: [10.3, 1.25], text: "today:", anchor: "end" } }, { note: { at: [10.3, 0.8], text: "53 bird species extinct", anchor: "end", color: "b" } }] }
      ]
    },

    // ---- 4.3 Stoats and kiwi chicks (page 140) ----
    {
      book: "s8", unit: 4, sec: "4.3", at: 5, page: 140,
      title: { vi: "Chồn ecmin ăn gần 60% số chim kiwi non", en: "Stoats eat almost 60% of kiwi chicks" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 306 },
      steps: (function () {
        const all = [], eaten = [];
        for (let i = 0; i < 100; i++) {
          const at = [0.6 + (i % 10) * 0.5, 0.6 + Math.floor(i / 10) * 0.5];
          all.push({ circle: { at: at, r: 0.18, fill: "f", color: "f" } });
          if (i < 60) eaten.push({ circle: { at: at, r: 0.18, fill: "b", solid: true, color: "b" } });
        }
        return [
          { say: { en: "Stoats were brought from Europe to control rabbits. They spread all over New Zealand, hunt fiercely and breed rapidly. Imagine 100 kiwi chicks – one circle each.", vi: "Chồn ecmin được đưa từ châu Âu sang để trị thỏ. Chúng lan khắp New Zealand, săn mồi dữ và sinh sản nhanh. Hãy tưởng tượng 100 chim kiwi non – mỗi vòng tròn là một con." },
            show: all.concat([{ note: { at: [8.0, 5.2], text: "100 kiwi chicks" } }]) },
          { say: { en: "Stoats eat almost 60% of kiwi chicks: that is close to 60 out of every 100. They can kill birds much larger than themselves.", vi: "Chồn ecmin ăn gần 60% số chim kiwi non: khoảng 60 trên mỗi 100 con. Chúng giết được cả những con chim lớn hơn chúng nhiều." },
            show: eaten.concat([{ note: { at: [8.0, 2.2], text: "almost 60%", big: true, color: "b" } }, { note: { at: [8.0, 1.6], text: "eaten by stoats", color: "b" } }]) },
          { say: { en: "Stoats have already made several native birds extinct, such as the laughing owl and the New Zealand thrush. Now you try, as the book asks: why is it so hard to eradicate a species once it has settled in?", vi: "Chồn ecmin đã làm vài loài chim bản địa tuyệt chủng, như cú cười và chim hét New Zealand. Đến lượt em, như sách hỏi: vì sao rất khó diệt trừ tận gốc một loài khi nó đã định cư?" },
            show: [{ note: { at: [8.0, 4.2], text: "laughing owl: extinct" } }, { note: { at: [8.0, 3.7], text: "NZ thrush: extinct" } }] }
        ];
      })()
    },

    // ---- 4.3 Check your progress: winged and purple loosestrife (pages 150–151) ----
    {
      book: "s8", unit: 4, sec: "4.3", at: 9, page: 150,
      title: { vi: "Cây loosestrife có cánh và loosestrife tím: một thí nghiệm", en: "Winged and purple loosestrife: an experiment" },
      graph: { x: [0, 10.6], y: [0, 4.4], plain: true, equal: true, h: 232 },
      grid: { rows: [["Arrangement of plants", "Mean insect visits in 15 minutes", "Mean number of seeds"],
        ["winged alone", 35, 80], ["winged and purple", 26, 58]],
        head: 1, side: true, hide: [[1, 1], [1, 2], [2, 1], [2, 2]] },
      steps: (function () {
        const left = [], right = [];
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
          left.push({ circle: { at: [0.9 + c * 0.7, 0.8 + r * 0.7], r: 0.25, fill: "#ffffff", solid: true, color: "a" } });
          const purple = (r + c) % 2 === 1;
          right.push({ circle: { at: [4.6 + c * 0.7, 0.8 + r * 0.7], r: 0.25, fill: purple ? "a" : "#ffffff", solid: true, color: "a" } });
        }
        return [
          { say: { en: "Winged loosestrife grows in North America. Purple loosestrife normally lives in Europe and Asia; in North America it is an introduced species. Insects pollinate both. Scientists tested the hypothesis: when purple loosestrife is present, fewer winged loosestrife flowers are pollinated.", vi: "Cây loosestrife có cánh mọc ở Bắc Mỹ. Loosestrife tím vốn sống ở châu Âu và châu Á; ở Bắc Mỹ nó là loài được đưa vào. Côn trùng thụ phấn cho cả hai. Các nhà khoa học kiểm tra giả thuyết: khi có loosestrife tím, ít hoa loosestrife có cánh được thụ phấn hơn." },
            show: [] },
          { say: { en: "They grew both plants in pots, then set the pots out in a field in two patterns: winged loosestrife alone, and winged loosestrife mixed with purple loosestrife.", vi: "Họ trồng cả hai loài trong chậu, rồi đặt chậu ra cánh đồng theo hai kiểu: chỉ có loosestrife có cánh, và loosestrife có cánh xen với loosestrife tím." },
            show: left.concat(right, [{ circle: { at: [8.2, 3.3], r: 0.25, fill: "#ffffff", solid: true, color: "a" } }, { note: { at: [8.6, 3.3], text: "winged", anchor: "start" } },
              { circle: { at: [8.2, 2.5], r: 0.25, fill: "a", solid: true, color: "a" } }, { note: { at: [8.6, 2.5], text: "purple", anchor: "start" } }, { note: { at: [8.2, 4.0], text: "Key:", anchor: "start" } }]) },
          { say: { en: "They counted the insects visiting each winged loosestrife plant over 15 minutes, and later the seeds each plant made. Here are the book's means.", vi: "Họ đếm số côn trùng ghé mỗi cây loosestrife có cánh trong 15 phút, và sau đó số hạt mỗi cây tạo ra. Đây là các giá trị trung bình trong sách." },
            show: [{ reveal: [[1, 1], [1, 2], [2, 1], [2, 2]] }] },
          { say: { en: "Now you try, as the book asks: why did the scientists use two patterns? How did purple loosestrife affect insect visits? Do the results support the hypothesis?", vi: "Đến lượt em, như sách hỏi: vì sao các nhà khoa học dùng hai kiểu sắp xếp? Loosestrife tím ảnh hưởng thế nào đến số lần côn trùng ghé thăm? Kết quả có ủng hộ giả thuyết không?" },
            show: [{ hl: [[1, 1], [2, 1]] }] }
        ];
      })()
    },

    // ---- 4.4 Modelling DDT in a food chain (pages 144–145) ----
    {
      book: "s8", unit: 4, sec: "4.4", at: 6, page: 144,
      title: { vi: "Mô hình hoá DDT trong chuỗi thức ăn bằng thẻ màu", en: "Modelling DDT in a food chain with tokens" },
      grid: { rows: [["", "insects", "small birds", "eagle"], ["cards in the bag", "about 21", "about 8", "1"], ["what they feed on", "tokens on the ground", "'insects'", "'small birds'"], ["red tokens each", "…", "…", "…"]],
        head: 1, side: true, hide: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3]] },
      steps: [
        { say: { en: "You need at least 25 people and at least 200 blue, yellow and red tokens, spread over a marked-out area. Everyone draws a card: about 21 insects, about 8 small birds and one eagle.", vi: "Cần ít nhất 25 người và ít nhất 200 thẻ xanh, vàng, đỏ rải trên một khu đất đã đánh dấu. Mỗi người bốc một thẻ vai: khoảng 21 côn trùng, khoảng 8 chim nhỏ và một đại bàng." },
          show: [{ reveal: [[1, 1], [1, 2], [1, 3]] }, { hl: [[1, 1], [1, 2], [1, 3]] }] },
        { say: { en: "On 'Go!' the insects feed by picking up tokens, one at a time, for 15 or 20 seconds. Then each insect counts its tokens of each colour.", vi: "Khi hô 'Bắt đầu!', côn trùng 'ăn' bằng cách nhặt từng thẻ một trong 15 hoặc 20 giây. Rồi mỗi côn trùng đếm số thẻ từng màu." },
          show: [{ reveal: [[2, 1]] }, { hl: [[2, 1]] }] },
        { say: { en: "Next, each small bird eats an insect by tapping its shoulder, and the insect tips all its tokens into the bird's bag. Last, the eagle feeds on the small birds the same way.", vi: "Tiếp theo, mỗi chim nhỏ 'ăn' một côn trùng bằng cách chạm vai, và côn trùng đổ hết thẻ vào túi chim. Cuối cùng, đại bàng 'ăn' chim nhỏ theo cách tương tự." },
          show: [{ reveal: [[2, 2], [2, 3]] }, { hl: [[2, 2], [2, 3]] }] },
        { say: { en: "The red tokens stand for DDT. Now you try with your class's results: fill in the mean number of red tokens for each step of the chain, and explain the pattern.", vi: "Thẻ đỏ đại diện cho DDT. Đến lượt em với kết quả của lớp: điền số thẻ đỏ trung bình ở mỗi bậc của chuỗi, và giải thích quy luật." },
          show: [{ hl: [[3, 1], [3, 2], [3, 3]] }] }
      ]
    },

    // ---- 4.4 DDT concentration along a food chain (page 146) ----
    {
      book: "s8", unit: 4, sec: "4.4", at: 9, page: 146,
      title: { vi: "Nồng độ DDT dọc một chuỗi thức ăn dưới nước", en: "The concentration of DDT along a water food chain" },
      graph: { x: [0, 10.6], y: [0, 6.4], plain: true, equal: true, h: 325 },
      steps: [
        { say: { en: "DDT is sprayed onto water to kill mosquito larvae. Concentrations are in parts per million (ppm): grams of DDT in one million grams. In the water there is only 0.00005 ppm.", vi: "DDT được phun xuống nước để diệt bọ gậy (ấu trùng muỗi). Nồng độ tính bằng phần triệu (ppm): số gam DDT trong một triệu gam. Trong nước chỉ có 0.00005 ppm." },
          show: [{ rect: { from: [0, 0], to: [10.6, 4.6], fill: "g" } }, { arrow: { from: [0.6, 6.1], to: [1.8, 4.3], color: "b" } },
            { note: { at: [0.9, 6.0], text: "DDT is sprayed onto water", anchor: "start" } },
            { note: { at: [2.2, 3.9], text: "water" } }, { note: { at: [2.2, 3.45], text: "0.00005 ppm" } }] },
        { say: { en: "Tiny single-celled protoctists absorb DDT: 0.04 ppm.", vi: "Sinh vật nguyên sinh đơn bào nhỏ li ti hấp thụ DDT: 0.04 ppm." },
          show: [{ arrow: { from: [2.4, 3.1], to: [3.1, 1.6], color: "b" } }, { circle: { at: [3.4, 1.2], r: 0.08, fill: "#ffffff", solid: true, color: "a" } }, { circle: { at: [3.7, 1.35], r: 0.08, fill: "#ffffff", solid: true, color: "a" } }, { circle: { at: [3.55, 1.05], r: 0.08, fill: "#ffffff", solid: true, color: "a" } },
            { note: { at: [3.6, 0.65], text: "protoctists" } }, { note: { at: [3.6, 0.2], text: "0.04 ppm" } }] },
        { say: { en: "Shrimps eat a large quantity of protoctists: 0.16 ppm.", vi: "Tôm ăn một lượng lớn sinh vật nguyên sinh: 0.16 ppm." },
          show: [{ arrow: { from: [4.4, 1.2], to: [6.0, 1.2], color: "b" } }, { note: { at: [6.8, 1.25], text: "shrimps" } }, { note: { at: [6.8, 0.65], text: "0.16 ppm" } }] },
        { say: { en: "Minnows eat shrimps: 0.50 ppm.", vi: "Cá tuế ăn tôm: 0.50 ppm." },
          show: [{ arrow: { from: [7.3, 1.7], to: [8.4, 2.7], color: "b" } }, { note: { at: [9.0, 3.4], text: "minnows" } }, { note: { at: [9.0, 2.95], text: "0.50 ppm" } }] },
        { say: { en: "Cormorants eat minnows: 26.40 ppm. The concentration rises at every step up the chain – biomagnification. Now you try, as the book asks: how many times greater is it in a cormorant than in a minnow?", vi: "Chim cốc ăn cá tuế: 26.40 ppm. Nồng độ tăng ở mỗi bậc đi lên của chuỗi – khuếch đại sinh học. Đến lượt em, như sách hỏi: nồng độ trong chim cốc lớn gấp bao nhiêu lần trong cá tuế?" },
          show: [{ curve: { pts: [[9.3, 3.8], [9.4, 4.9], [8.6, 5.6], [7.4, 5.7]], color: "b" } }, { arrow: { from: [7.7, 5.7], to: [7.2, 5.68], color: "b" } },
            { note: { at: [6.0, 5.9], text: "cormorants" } }, { note: { at: [6.0, 5.4], text: "26.40 ppm", color: "b" } }] }
      ]
    }
  );
})();
