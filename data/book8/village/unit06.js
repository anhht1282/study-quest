// 🏮 The village of Maths 8, unit 6. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/6.1": {
    film: null,
    guess: {
      q: ["A teacher asks 100 learners: \"Do you wash your hands before lunch?\" 95 say yes. The next day she quietly stands near the taps and counts. What will she probably see?", "Cô giáo hỏi 100 bạn: \"Em có rửa tay trước bữa trưa không?\" 95 bạn nói có. Hôm sau cô lặng lẽ đứng gần vòi nước và đếm. Cô có thể sẽ thấy gì?"],
      choices: [
        { t: ["About 95, because everybody knows what they do", "Khoảng 95 bạn, vì ai cũng biết rõ mình làm gì"] },
        { t: ["More than 95, because some forgot to say yes", "Hơn 95 bạn, vì có bạn quên nói"] },
        { t: ["Fewer than 95", "Ít hơn 95 bạn"], ok: true }
      ],
      after: ["People often give the answer that sounds good, even without wanting to lie. To find out what people think, ask them. To find out what they really do, it is often better to watch and count.", "Người ta hay chọn câu trả lời nghe cho đẹp, dù không cố ý nói dối. Muốn biết mọi người nghĩ gì thì hỏi. Muốn biết họ thật sự làm gì thì quan sát và đếm thường tốt hơn."]
    },
    recall: {
      q: ["You have a question about your school and you need data. What do you plan before you start?", "Em có một câu hỏi về trường mình và cần dữ liệu. Em lên kế hoạch những gì trước khi bắt đầu?"],
      parts: [["which type of data", "type", "kind", "discrete", "continuous", "categor", "loại", "rời rạc", "liên tục"], ["how to collect it", "method", "questionnaire", "interview", "observ", "watch", "experiment", "quan sát", "phỏng vấn", "phiếu hỏi", "thí nghiệm"], ["a sheet with all the columns", "column", "sheet", "table", " cột", "bảng"], ["whom to ask", "sample", "everyone", "everybody", "mẫu", "tất cả mọi người"]],
      model: ["I decide which data I need and what type it is. I choose a method: a questionnaire, an interview, an experiment, or just watching and counting. I make a sheet with a column for everything I want to compare. If I cannot ask everyone, I take a sample.", "Em quyết định cần dữ liệu nào, thuộc loại gì. Em chọn cách làm: phiếu hỏi, phỏng vấn, thí nghiệm, hay quan sát và đếm. Em kẻ bảng có đủ cột cho mọi thứ cần so sánh. Nếu không hỏi được tất cả mọi người, em lấy mẫu."]
    },
    riddle: {
      q: ["London, 1854: many people in one part of the city suddenly become ill. Most doctors blame bad air. How does Dr John Snow find the real cause with simple questions and a map?", "London, năm 1854: nhiều người ở một khu phố bỗng đổ bệnh. Phần lớn bác sĩ đổ lỗi cho không khí bẩn. Bác sĩ John Snow tìm ra nguyên nhân thật chỉ nhờ vài câu hỏi và một tấm bản đồ. Bằng cách nào?"],
      a: ["He found out where the ill people lived and where they got their water, and he marked the homes on a map. Most of them were close to one water pump, in Broad Street. The illness was in the water, not in the air! The handle of the pump was taken away. Good data can solve a mystery.", "Ông tìm hiểu người bệnh sống ở đâu, lấy nước ở đâu, rồi đánh dấu các ngôi nhà lên bản đồ. Phần lớn đều gần một máy bơm nước ở phố Broad. Bệnh nằm trong nước, không phải trong không khí! Người ta liền tháo tay bơm đi. Dữ liệu tốt có thể phá được cả một vụ bí ẩn."]
    },
    teach: {
      says: [
        { t: ["The time you need to run 100 m is continuous data.", "Thời gian em chạy 100 m là dữ liệu liên tục."] },
        { t: ["My shoe size is 38.5. It has a decimal point, so shoe sizes are continuous data.", "Cỡ giày của tớ là 38.5. Có dấu chấm thập phân, nên cỡ giày là dữ liệu liên tục."], bad: true },
        { t: ["Favourite colours are categorical data.", "Màu yêu thích là dữ liệu phân loại."] }
      ],
      why: {
        q: ["But only whole numbers are discrete. 38.5 is not a whole number!", "Nhưng chỉ số nguyên mới là rời rạc. 38.5 đâu phải số nguyên!"],
        choices: [
          { t: ["My shop has 38, 38.5 and 39, but nothing in between. Continuous data can have any value in between.", "Cửa hàng có cỡ 38, 38.5 và 39, ở giữa không còn cỡ nào. Dữ liệu liên tục thì nhận được mọi giá trị ở giữa."], ok: true },
          { t: ["A shoe size is a name, not a number", "Cỡ giày là một cái tên, không phải số"], no: ["A name? But 39 is bigger than 38.5, and the shoe is longer too!", "Tên gọi á? Nhưng 39 lớn hơn 38.5, và giày cũng dài hơn mà!"] },
          { t: ["Shoe sizes are always whole numbers", "Cỡ giày luôn là số nguyên"], no: ["Always? Look at my box: 38.5!", "Luôn luôn á? Nhìn hộp giày của tớ này: 38.5!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I know if numbers are discrete or continuous?", "Giảng lại cho tớ nhé: làm sao biết dữ liệu số là rời rạc hay liên tục?"],
        start: "Do not look at the decimal point. Ask yourself…",
        parts: [["discrete: only certain values", "certain", "fixed", "separate", "gaps", "nhất định", "tách rời"], ["continuous: any value in between", "any value", "every value", "between", "ở giữa", "mọi giá trị"], ["an example that we measure", "measur", "length", "height", "time", "mass", "chiều", "thời gian", "độ dài", "khối lượng"]],
        model: ["Discrete data has only certain values, like shoe sizes. Continuous data can have any value in between, like the length of my foot when I measure it.", "Dữ liệu rời rạc chỉ nhận một số giá trị nhất định, như cỡ giày. Dữ liệu liên tục nhận được mọi giá trị ở giữa, như độ dài bàn chân khi tớ đem ra đo."]
      }
    }
  },
  "8/6.2": {
    film: null,
    guess: {
      q: ["You cook soup for 4 people. One spoon is enough to taste if it is salty. Now you cook a giant pot for 400 people. What do you need?", "Em nấu canh cho 4 người. Nếm một thìa là biết mặn hay nhạt. Giờ em nấu một nồi khổng lồ cho 400 người. Em cần nếm bao nhiêu?"],
      choices: [
        { t: ["100 spoons, because the pot is 100 times as big", "100 thìa, vì nồi to gấp 100 lần"] },
        { t: ["One spoon again, if you stir the pot well first", "Vẫn một thìa, nếu trước đó khuấy thật đều"], ok: true },
        { t: ["One spoon from the top, no stirring needed", "Một thìa ở trên mặt, không cần khuấy"] }
      ],
      after: ["After good stirring, every drop has the same chance to be in your spoon, so the spoon is like the whole pot. Without stirring, all the salt may be at the bottom. How you choose a sample can matter more than how big the pot is.", "Khi khuấy đều, giọt canh nào cũng có cơ hội vào thìa như nhau, nên thìa canh giống cả nồi. Không khuấy thì muối có thể nằm hết dưới đáy. Cách chọn mẫu có khi quan trọng hơn chuyện nồi to hay nhỏ."]
    },
    recall: {
      q: ["You cannot ask the whole school. What makes the group you ask a good one?", "Em không thể hỏi cả trường. Nhóm em chọn để hỏi phải thế nào mới tốt?"],
      parts: [["chosen at random", "random", "equal chance", "same chance", "ngẫu nhiên", "cơ hội"], ["groups in the right proportion", "proportion", "ratio", "percentage", "tỉ lệ"], ["big enough", "big", "large", "đủ lớn", "đủ đông"], ["at different times and places", "different times", "different days", "different places", "several", "nhiều lúc", "nhiều ngày", "nhiều nơi", "nhiều giờ"]],
      model: ["I choose people at random, so everyone has an equal chance. Boys and girls, or the different years, are in the same proportion as in the whole school. The sample is big enough, and I ask at different times, not only once.", "Em chọn ngẫu nhiên để ai cũng có cơ hội như nhau. Nam và nữ, hay các khối lớp, giữ đúng tỉ lệ như trong cả trường. Mẫu phải đủ lớn, và em hỏi vào nhiều lúc khác nhau, không chỉ một lần."]
    },
    riddle: {
      q: ["In the Second World War, people counted the bullet holes in the planes that came back: many in the wings, few in the engines. Where did the mathematician Abraham Wald want stronger metal?", "Trong Thế chiến thứ hai, người ta đếm vết đạn trên những máy bay trở về: cánh có nhiều, động cơ có ít. Nhà toán học Abraham Wald muốn gia cố thêm thép ở đâu?"],
      a: ["On the engines, where there were few holes! The planes that were hit there did not come back, so nobody could count their holes. The sample had only the lucky planes. Always ask: who is missing from my sample?", "Ở động cơ, chính chỗ có ít vết đạn! Những máy bay trúng đạn ở đó đã không trở về, nên không ai đếm được. Mẫu chỉ gồm những chiếc may mắn. Hãy luôn tự hỏi: ai đang vắng mặt trong mẫu của mình?"]
    },
    teach: {
      says: [
        { t: ["A population can be all the apples on a farm, not only people.", "Tổng thể có thể là tất cả quả táo trong một trang trại, không chỉ là người."] },
        { t: ["A sample can be very big and still be biased.", "Một mẫu có thể rất lớn mà vẫn thiên lệch."] },
        { t: ["I walk around and ask anyone I like, with no plan. So my sample is random.", "Tớ đi một vòng, thích ai thì hỏi, không có kế hoạch gì. Vậy mẫu của tớ là ngẫu nhiên."], bad: true }
      ],
      why: {
        q: ["But I had no plan at all! No plan means random, doesn't it?", "Nhưng tớ có định trước gì đâu! Không định trước thì là ngẫu nhiên chứ?"],
        choices: [
          { t: ["A random sample needs more than 100 people", "Mẫu ngẫu nhiên phải có hơn 100 người"], no: ["If I pull 5 names out of a hat, every name had the same chance. And it is only 5!", "Tớ rút 5 cái tên trong mũ thì tên nào cũng có cơ hội như nhau. Mà mới có 5 người!"] },
          { t: ["You pick friends and smiling faces without noticing. A shy learner in the library has no chance.", "Bạn vô tình chọn bạn thân và những ai hay cười. Một bạn nhút nhát ngồi trong thư viện thì không có cơ hội nào."], ok: true },
          { t: ["Random means that you must ask everybody", "Ngẫu nhiên nghĩa là phải hỏi tất cả mọi người"], no: ["If I ask everybody, I have the whole population. Then why do I need a sample?", "Hỏi tất cả thì tớ có cả tổng thể rồi. Vậy còn cần mẫu làm gì nữa?"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I make a sample that is really random?", "Giảng lại cho tớ nhé: làm sao chọn được một mẫu thật sự ngẫu nhiên?"],
        start: "First, write down everybody who…",
        parts: [["a list of everybody", "list", "names", "give everyone a number", "danh sách", "đánh số", "ghi tên"], ["luck decides, not me", " hat", "generator", "computer", "dice", "luck", "bốc thăm", "rút thăm", "máy tính", "may rủi"], ["the same chance for everybody", "chance", "cơ hội"]],
        model: ["I make a list of everybody and put the names in a hat, or let a computer choose. I do not choose myself. Then everybody has the same chance.", "Tớ lập danh sách tất cả mọi người, rồi bốc thăm hoặc để máy tính chọn. Tớ không tự chọn nữa. Như vậy ai cũng có cơ hội như nhau."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/6"] = {
  parts: [
    { sec: "6.1", name: ["ways to collect data", "cách thu thập dữ liệu"], words: ["questionnaire", "interview", "observ", "experiment", "fair question", "column", "continuous", "discrete", "categorical", "phiếu hỏi", "phỏng vấn", "quan sát", "thí nghiệm", "câu hỏi công bằng", "liên tục", "rời rạc", "phân loại"], ask: ["Will you ask, watch or test? What will you write down?", "Em sẽ hỏi, nhìn hay làm thử? Em ghi lại những gì?"] },
    { sec: "6.2", name: ["choosing a sample", "chọn mẫu"], words: ["sample", "random", "population", "biased", "mẫu", "ngẫu nhiên", "tổng thể", "thiên lệch"], ask: ["Who gives you the data, and who is left out?", "Ai cho em dữ liệu, và ai bị bỏ sót?"] }
  ],
  tasks: [
    {
      id: "library", icon: "📚",
      q: ["The school library is almost always empty, and the head teacher asks you to find out why. Plan the whole investigation, from the first idea to the last answer.", "Thư viện trường lúc nào cũng gần như vắng tanh, và thầy hiệu trưởng nhờ em tìm hiểu vì sao. Hãy lên kế hoạch cho cả cuộc điều tra, từ ý tưởng đầu tiên đến câu trả lời cuối cùng."],
      start: "First I want to know…",
      model: ["First I observe the library at different times and count the visitors. But that does not tell me why, so I also write a short questionnaire. If I give it only to people in the library, my sample is biased, because the learners who never come are missing. So I choose names at random from every year, in proportion. When an answer is not clear, I interview that person.", "Trước tiên em quan sát thư viện vào nhiều giờ khác nhau và đếm số người. Nhưng như vậy chưa biết vì sao, nên em viết thêm một phiếu hỏi ngắn. Nếu chỉ phát cho người ngồi trong thư viện thì mẫu bị thiên lệch, vì thiếu những bạn không bao giờ đến. Vì vậy em chọn tên ngẫu nhiên ở mọi khối, theo đúng tỉ lệ. Câu trả lời nào chưa rõ thì em phỏng vấn thêm."]
    },
    {
      id: "advert", icon: "📣",
      q: ["An advert says: \"9 out of 10 children love our new snack!\" What do you want to know before you believe it?", "Một quảng cáo nói: \"Cứ 10 trẻ em thì 9 em mê món ăn vặt mới của chúng tôi!\" Em muốn biết những gì trước khi tin?"],
      start: "I want to ask who…",
      model: ["I want to know who was asked. If the sample was only 10 children, or children who were already buying the snack, it is biased. A random sample would be better. I also want to see the question on the questionnaire, because \"Don't you love it?\" pushes people to say yes. A fair experiment would let children taste two snacks without seeing the names, so that nobody can guess.", "Em muốn biết họ đã hỏi ai. Nếu mẫu chỉ có 10 em, hoặc toàn những em đang mua món đó, thì nó bị thiên lệch. Mẫu ngẫu nhiên sẽ tốt hơn. Em cũng muốn xem câu hỏi trong phiếu hỏi, vì câu \"Em mê món này đúng không?\" ép người ta nói có. Một thí nghiệm công bằng là cho các em nếm hai món mà không thấy tên, rồi mới chọn."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["What do you really want to know about your school, your street or your family? Plan how to find out: which data, how you collect it, and from whom. Say why.", "Em thật sự tò mò điều gì về trường, khu phố hay gia đình mình? Lên kế hoạch tìm hiểu: cần dữ liệu nào, thu thập bằng cách nào, từ những ai. Nói rõ vì sao."],
      start: "I have always wondered…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
