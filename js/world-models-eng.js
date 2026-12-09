// 🧊 Concept models of Cambridge Lower Secondary English Stage 8 (book "e8"): which unit shows which model,
// and the words beside it. The models themselves: js/world3d/models-eng.js. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};
MQ.worldModels = MQ.worldModels || { of: {}, info: {} };
(function (M) {
  const of = {
    "e8": {
      1: "en-tone-shift",
      2: "en-plot-steps",
      3: "en-dig-clues",
      4: "en-net-timeline",
      5: "en-camera-shots",
      6: "en-monster-shadow",
      7: "en-tension-signs",
      8: "en-three-caskets",
      9: "en-ending-sunrise"
    }
  };
  Object.keys(of).forEach(function (b) { M.of[b] = Object.assign(M.of[b] || {}, of[b]); });
  Object.assign(M.info, {
    "en-tone-shift": {
      title: { vi: "Giọng điệu đổi chiều", en: "Tone: from calm to danger" },
      text: {
        vi: "Giọng điệu (tone) là cảm giác mà đoạn văn hay bài thơ gợi ra. Người viết sắp xếp chi tiết để tạo giọng điệu rồi đổi nó: cảnh núi đang yên bình bỗng trở nên nguy hiểm, sau đó lại lắng xuống.",
        en: "Tone is the feeling a text gives the reader. A writer arranges the details to create a tone and then change it: a calm mountain scene suddenly turns dangerous, then settles again."
      },
      watch: {
        vi: "Nhìn cột hạt bên phải sáng dần từ xanh lên đỏ khi mây đen che mặt trời, đại bàng lao xuống và chú báo nép sau bụi cây.",
        en: "Watch the beads on the right light up from blue to red as the cloud hides the sun, the eagle dives and the leopard slips behind the bush."
      }
    },
    "en-plot-steps": {
      title: { vi: "Cốt truyện: mỗi sự kiện một bậc", en: "Plot: one event, one step" },
      text: {
        vi: "Cốt truyện (plot) là chuỗi sự kiện nối tiếp nhau, và mỗi sự kiện làm nhân vật thay đổi một chút. Nhờ lời hát của bà, cô cháu nhút nhát can đảm hơn sau từng bước.",
        en: "A plot is a chain of events, and each event changes the character a little. With her grandmother's song, the timid granddaughter grows braver at every step."
      },
      watch: {
        vi: "Trước mỗi bậc, một nốt nhạc bay từ bà sang cháu; hãy xem cô bé lớn dần, trái tim to dần và từng ngọn đèn bật sáng.",
        en: "Before each step a note flies from the grandmother to the girl; see her grow, her heart get bigger and the lamps switch on one by one."
      }
    },
    "en-dig-clues": {
      title: { vi: "Đào tìm ý ngầm", en: "Digging for implied meaning" },
      text: {
        vi: "Người viết không nói hết mọi điều. Muốn hiểu ý ngầm (implied meaning), em phải “đào” xuống dưới bề mặt câu chữ, nhặt từng manh mối rồi ghép chúng lại.",
        en: "Writers do not say everything outright. To find the implied meaning you dig below the surface of the words, pick up the clues one by one and put them together."
      },
      watch: {
        vi: "Theo chiếc đèn thả xuống hố: mỗi dấu “?” biến thành một manh mối sáng, và khi đủ ba manh mối thì chiếc rương mở ra một ý tưởng.",
        en: "Follow the lamp down the shaft: each “?” turns into a glowing clue, and after all three the chest opens on an idea."
      }
    },
    "en-net-timeline": {
      title: { vi: "Kể theo trình tự thời gian", en: "Told in time order" },
      text: {
        vi: "Một văn bản thông tin thường đi theo trình tự thời gian: mỗi mốc thêm một lớp mới vào câu chuyện. Internet cũng lớn lên như vậy: từ vài máy tính lớn, thêm nhiều nơi nối vào, rồi mạng toàn cầu, rồi tới từng ngôi nhà.",
        en: "An information text often follows time order: each milestone adds a new layer to the story. The internet grew the same way: a few big computers, more places joining, the World Wide Web, then every home."
      },
      watch: {
        vi: "Theo chiếc vòng trượt trên dòng thời gian: mỗi lần nó chạm mốc 1, 2, 3, 4 thì mạng lưới lớn thêm một tầng và các tin nhắn bắt đầu chạy.",
        en: "Follow the ring sliding along the timeline: each time it reaches 1, 2, 3 and 4 the network gains a layer and messages start to travel."
      }
    },
    "en-camera-shots": {
      title: { vi: "Kể chuyện bằng cảnh quay", en: "Telling a story in camera shots" },
      text: {
        vi: "Kịch bản phim kể chuyện bằng hình ảnh, nên người viết chọn từng cảnh quay: cảnh toàn để giới thiệu nơi chốn, cận cảnh để thấy nhân vật, rồi máy quay bám theo hành động của người hùng.",
        en: "A film script tells its story in pictures, so the writer chooses each shot: a wide establishing shot for the place, a close-up for the character, then the camera follows the hero's action."
      },
      watch: {
        vi: "Nhìn khung vàng: cảnh 1 ôm trọn ngôi trường, cảnh 2 thu nhỏ quanh bạn học sinh, cảnh 3 đuổi theo bạn ấy khi bạn khoác áo choàng và bay lên.",
        en: "Watch the yellow frame: shot 1 holds the whole school, shot 2 closes in on the pupil, shot 3 chases the pupil who puts on a cape and flies."
      }
    },
    "en-monster-shadow": {
      title: { vi: "Tin đồn và sự thật", en: "Rumour and fact" },
      text: {
        vi: "Quái vật lớn lên trong bóng tối và trong lời đồn, khi ta thiếu thông tin. Người đọc giỏi biết tách sự thật khỏi tin đồn: càng có nhiều bằng chứng thì “quái vật” càng nhỏ lại.",
        en: "Monsters grow in the dark and in rumours, when information is missing. A good reader separates fact from rumour: the more evidence there is, the smaller the “monster” becomes."
      },
      watch: {
        vi: "Khi bạn nhỏ mang đèn lại gần, từng dấu “?” biến mất và cái bóng khổng lồ co lại thành bóng của một chú cún.",
        en: "As the child brings the lantern closer, the “?” marks vanish one by one and the huge shadow shrinks into the shadow of a puppy."
      }
    },
    "en-tension-signs": {
      title: { vi: "Dấu hiệu tạo căng thẳng", en: "Signs that build tension" },
      text: {
        vi: "Nhà văn tạo căng thẳng bằng cách thả từng dấu hiệu nhỏ: sự im lặng khác thường, một mùi lạ, một tiếng rỉ rả. Người đọc thấy nguy hiểm đang đến trước khi nó thật sự xảy ra.",
        en: "A writer builds tension by dropping small signs one at a time: an unusual silence, a strange smell, a hissing sound. The reader feels danger coming before it actually arrives."
      },
      watch: {
        vi: "Mỗi dấu hiệu hiện ra thì đường căng thẳng phía sau nhích lên một nấc, cho tới khi đèn chuyển đỏ và khói bốc lên từ ống vỡ.",
        en: "With each sign the tension line at the back climbs one step, until the lamp turns red and smoke rises from the broken pipe."
      }
    },
    "en-three-caskets": {
      title: { vi: "Ba chiếc tráp, một lựa chọn", en: "Three caskets, one choice" },
      text: {
        vi: "Trước một ngã rẽ, hãy cân nhắc từng lựa chọn và lý do của nó. Thứ lấp lánh nhất chưa chắc đã đúng: khi đọc, em hãy tìm xem vì sao nhân vật chọn như vậy và điều gì nằm sau vẻ bề ngoài.",
        en: "At a fork in the road, weigh each choice and the reason for it. The shiniest option is not always the right one: when you read, look for why a character chooses and what lies behind appearances."
      },
      watch: {
        vi: "Người lữ khách lần lượt nghĩ về tráp vàng, tráp bạc, tráp chì: xem tráp nào mở ra dấu ✗, tráp nào mở ra dấu ✓, và bạn ấy đi theo con đường nào.",
        en: "The traveller thinks about the gold, the silver and the lead casket in turn: see which open on ✗, which opens on ✓, and which path the traveller takes."
      }
    },
    "en-ending-sunrise": {
      title: { vi: "Kết thúc cũng là khởi đầu", en: "An ending is also a beginning" },
      text: {
        vi: "Một kết thúc hay khép lại câu chuyện nhưng cũng mở ra điều mới: lời tạm biệt hôm nay là chương đầu của ngày mai. Hình ảnh con thuyền nhỏ dần là một ẩn dụ cho việc lớn lên và rời nhà.",
        en: "A good ending closes the story and opens something new: today's goodbye is the first chapter of tomorrow. The boat growing smaller is a metaphor for growing up and leaving home."
      },
      watch: {
        vi: "Mặt trời lặn khi con thuyền rời bến, trang sách cuối lật sang, rồi mặt trời mới mọc lên ngay trước mũi thuyền.",
        en: "The sun sets as the boat leaves the pier, the last page turns, and then a new sun rises right ahead of the boat."
      }
    }
  });
})(MQ.worldModels);
