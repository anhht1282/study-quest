// 🚀 Extension quests — Science 8, Unit 4 Ecosystems. Self-written; every fact comes from the stage's own
// `learn` / `learnDetail` / `example`. Science-thinking types: odd, fair, predict (+ whatif with the worked examples'
// own numbers). See MATH_QUESTS_GUIDE.md § Science. The book's own questions are not answered here.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  window.GAME_QUESTS.push({
    unit: 4,
    sections: {
      "4.1": [
        {
          id: "4.1-x1", type: "odd",
          ask: "Cái nào khác loại? Năm sinh vật ở Sa mạc Sonoran — mỗi sinh vật đều có thể là \"kẻ lạc loài\" theo một lý do riêng. Tìm hết nhé.",
          why: "So sánh các sinh vật theo nhiều cách (ăn gì, sống ở đâu, hoạt động lúc nào) chính là cách nhà sinh thái học nhìn ra các tương tác trong một hệ sinh thái.",
          items: ["xương rồng saguaro", "chuột kangaroo", "chim gõ kiến Gila", "dơi", "kiến sa mạc"],
          props: [
            { id: "producer", text: "tự tạo thức ăn nhờ năng lượng ánh sáng Mặt Trời", has: [0] },
            { id: "animal", text: "là động vật", has: [1, 2, 3, 4] },
            { id: "rat", text: "ra khỏi hang kiếm ăn ban đêm, luôn cảnh giác với rắn đuôi chuông", has: [1] },
            { id: "hole", text: "khoét lỗ trong thân xương rồng để làm tổ", has: [2] },
            { id: "agave", text: "hút mật hoa cây thùa (agave) vào ban đêm", has: [3] },
            { id: "seeds", text: "tha hạt rơi về tổ làm kho thức ăn", has: [4] },
            { id: "night", text: "hoạt động vào ban đêm", has: [1, 3] },
            { id: "fly", text: "bay được", has: [2, 3] }
          ],
          sample: { item: 3, prop: "agave" }
        },
        {
          id: "4.1-x2", type: "predict",
          ask: "Ở Sa mạc Sonoran thường có ít nhất một trận mưa lớn mỗi năm. Giả sử có một năm hoàn toàn không có trận mưa lớn nào. Số hạt mà đàn kiến sa mạc tha về tổ trong năm đó sẽ thế nào so với năm có mưa?",
          why: "Lần theo một chuỗi tương tác (mưa → hoa → thụ phấn → hạt → kiến) giúp em thấy vì sao một thay đổi ở phần không sống lại lan tới cả các loài động vật.",
          options: ["Nhiều hơn", "Gần như bằng nhau", "Ít hơn"],
          answer: 2,
          reasons: [
            "Kiến tự làm ra hạt trong tổ, nên không cần mưa",
            "Khô hạn làm cây cố sinh thật nhiều hạt hơn để sống sót",
            "Không mưa thì ít cây ra hoa, ít hoa được thụ phấn nên ít hạt được tạo ra"
          ],
          reason: 2,
          observe: "Mưa làm sa mạc nở hoa; côn trùng ăn mật hoa và thụ phấn cho hoa, nhờ đó cây tạo hạt. Năm không có mưa lớn, ít cây ra hoa nên có ít hạt rơi xuống, và kiến tha về tổ được ít hạt hơn.",
          sample: { option: 2, reason: 2 }
        },
        {
          id: "4.1-x3", type: "fair",
          ask: "Ở sa mạc, nơi nào mát hơn? Em mang nhiệt kế ra một bãi cát nắng để tìm hiểu. Hãy thiết kế các thí nghiệm công bằng — em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Đây là cách kiểm chứng vì sao động vật sa mạc nghỉ trong bóng râm, đào hang hay hoạt động về đêm – và là luyện tập giữ nguyên mọi yếu tố khác khi chỉ thay đổi một yếu tố.",
          factors: [
            { id: "depth", text: "độ sâu đặt nhiệt kế dưới mặt cát" },
            { id: "shade", text: "mức che bóng trên chỗ đo" },
            { id: "time", text: "thời điểm đo, từ giữa trưa dần về nửa đêm" },
            { id: "who", text: "bạn nào đọc nhiệt kế" }
          ],
          outcomes: [
            { id: "temp", text: "nhiệt độ đọc được trên nhiệt kế" }
          ],
          links: [
            { change: "depth", measure: "temp", effect: "down" },
            { change: "shade", measure: "temp", effect: "down" },
            { change: "time", measure: "temp", effect: "down" },
            { change: "who", measure: "temp", effect: "same" }
          ],
          sample: { change: "depth", measure: "temp", keep: ["shade", "time", "who"], effect: "down" }
        }
      ],
      "4.2": [
        {
          id: "4.2-x1", type: "fair",
          ask: "Khảo sát bọ cánh cứng trong vườn trường bằng bẫy hố. Hãy thiết kế các thí nghiệm công bằng để xem điều gì ảnh hưởng tới kết quả — em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Biết yếu tố nào làm thay đổi số con bắt được giúp em so sánh hai môi trường sống một cách công bằng, như trong ví dụ của chặng này.",
          factors: [
            { id: "traps", text: "số bẫy hố đặt trong khu vực" },
            { id: "nights", text: "số đêm để bẫy" },
            { id: "gap", text: "số ngày giữa hai lần kiểm tra bẫy" },
            { id: "label", text: "màu bút dùng ghi tên lên cốc" }
          ],
          outcomes: [
            { id: "total", text: "tổng số bọ cánh cứng bắt được" },
            { id: "kinds", text: "số loại con vật còn thấy trong bẫy khi kiểm tra" }
          ],
          links: [
            { change: "traps", measure: "total", effect: "up" },
            { change: "nights", measure: "total", effect: "up" },
            { change: "gap", measure: "kinds", effect: "down" },
            { change: "label", measure: "total", effect: "same" }
          ],
          sample: { change: "traps", measure: "total", keep: ["nights", "gap", "label"], effect: "up" }
        },
        {
          id: "4.2-x2", type: "predict",
          ask: "Một mùa đông, băng biển Bắc Cực dày hơn hẳn và bị phủ lớp tuyết dày, nên rất ít ánh sáng lọt xuống mặt dưới tảng băng. Số cá sống dưới băng khi đó sẽ ra sao?",
          why: "Lần ngược chuỗi thức ăn về tận sinh vật sản xuất giúp em dự đoán tác động của một thay đổi ở môi trường không sống.",
          options: ["Nhiều cá hơn", "Ít cá hơn", "Không đổi"],
          answer: 1,
          reasons: [
            "Băng dày che chở cá khỏi hải cẩu, nên cá sẽ nhiều lên",
            "Tảo cần ánh sáng để tạo thức ăn; ít tảo thì ít sinh vật giống tôm, nên cá có ít thức ăn hơn",
            "Cá không ăn tảo nên ánh sáng chẳng liên quan gì tới cá"
          ],
          reason: 1,
          observe: "Tảo dưới băng là sinh vật sản xuất mở đầu chuỗi: tảo → sinh vật giống tôm → cá. Ít ánh sáng thì ít tảo mọc, sinh vật giống tôm thiếu thức ăn, và cá cũng thiếu thức ăn theo. Cá không ăn tảo trực tiếp nhưng vẫn phụ thuộc vào tảo.",
          sample: { option: 1, reason: 1 }
        },
        {
          id: "4.2-x3", type: "whatif", base: 10,
          ask: "Trong ví dụ, bẫy dưới tán cây bắt được 8, 10, 12 con trong 3 đêm (trung bình 10 con mỗi đêm). Nếu nhóm để thêm đêm thứ tư và đếm được 14 con, trung bình của 4 đêm là bao nhiêu?",
          why: "Biết một số liệu mới làm số trung bình thay đổi thế nào giúp em hiểu vì sao lặp lại nhiều lần đo cho kết quả đáng tin hơn.",
          answer: function () { return 11; },
          tol: 0.01,
          reasons: [
            "Trung bình bằng số đếm của đêm mới nhất, tức 14",
            "Chỉ thêm một đêm nên trung bình không đổi, vẫn là 10",
            "Tổng mới là 8 + 10 + 12 + 14 = 44, chia cho 4 đêm"
          ],
          reason: 2,
          sample: { guess: "11", reason: 2 }
        }
      ],
      "4.3": [
        {
          id: "4.3-x1", type: "odd",
          ask: "Cái nào khác loại? Năm loài trong câu chuyện New Zealand — tìm cho mỗi loài một lý do khiến chỉ nó khác.",
          why: "Nhìn mỗi loài từ nhiều phía (bản địa hay được đưa vào, vì sao đến, gây ra gì) giúp em hiểu loài xâm hại làm thay đổi một hệ sinh thái như thế nào.",
          items: ["chim kiwi", "chuột", "chồn ecmin", "thỏ", "cú cười"],
          props: [
            { id: "nofly", text: "chim trưởng thành vẫn không biết bay", has: [0] },
            { id: "stow", text: "đi lậu trên thuyền, không ai cố ý mang đến", has: [1] },
            { id: "control", text: "được đưa từ châu Âu sang để kiểm soát thỏ", has: [2] },
            { id: "pasture", text: "trốn thoát rồi ăn cỏ ở đồng cỏ nuôi cừu", has: [3] },
            { id: "extinct", text: "đã tuyệt chủng", has: [4] },
            { id: "native", text: "là loài bản địa của New Zealand", has: [0, 4] },
            { id: "brought", text: "đến New Zealand cùng con người", has: [1, 2, 3] }
          ],
          sample: { item: 2, prop: "control" }
        },
        {
          id: "4.3-x2", type: "whatif", base: 108,
          ask: "Trong ví dụ: 240 kiwi non, chồn ecmin ăn 60%; đặt bẫy thì giảm còn 15%, cứu thêm 108 con mỗi năm. Nếu bẫy tốt hơn nữa, chỉ còn 5% kiwi non bị ăn, thì mỗi năm cứu thêm được bao nhiêu con so với khi chưa đặt bẫy?",
          why: "Tính bằng phần trăm cho thấy mỗi bước cải thiện việc kiểm soát loài xâm hại cứu được bao nhiêu chim non – con số thật đằng sau các nỗ lực bảo tồn.",
          answer: function () { return 132; },
          tol: 0.01,
          reasons: [
            "Tỉ lệ giảm thêm 10 điểm phần trăm nên chỉ cứu thêm 10 con: 108 + 10",
            "Tỉ lệ bị ăn giảm từ 60% xuống 5%, tức 55% của 240 con: 0.55 × 240",
            "Tỉ lệ còn một phần ba nên số con được cứu gấp ba: 3 × 108"
          ],
          reason: 1,
          sample: { guess: "132", reason: 1 }
        },
        {
          id: "4.3-x3", type: "predict",
          ask: "Các nhà bảo tồn thả chim kiwi lên một hòn đảo nhỏ đã được dọn sạch chuột và chồn ecmin. So với một khu rừng trên đất liền vẫn còn chồn ecmin, tỉ lệ kiwi non sống sót trên đảo sẽ thế nào?",
          why: "Dự đoán này nối hai ý của bài: vì sao chim bản địa từng an toàn khi làm tổ trên mặt đất, và vì sao kẻ săn mồi được đưa vào lại gây hại lớn đến vậy.",
          options: ["Cao hơn", "Thấp hơn", "Như nhau"],
          answer: 0,
          reasons: [
            "Không có kẻ săn mồi ăn trứng và chim non, giống New Zealand trước khi có người đến",
            "Kiwi cần có kẻ săn mồi xung quanh thì mới khỏe mạnh",
            "Đảo nhỏ nên chim non nào cũng sẽ chết đói"
          ],
          reason: 0,
          observe: "Trên đảo không có chuột và chồn ecmin nên trứng và kiwi non được an toàn, giống như New Zealand trước khi có người đến. Trên đất liền, chồn ecmin vẫn ăn gần 60% số kiwi non.",
          sample: { option: 0, reason: 0 }
        }
      ],
      "4.4": [
        {
          id: "4.4-x1", type: "predict",
          ask: "Hai con cò cùng bắt cá ở một hồ có DDT. Cò A mới 2 tuổi, cò B đã 10 tuổi. Con nào có nhiều DDT trong cơ thể hơn?",
          why: "Dự đoán này giúp em nắm chắc tích lũy sinh học: sự tích tụ diễn ra trong MỘT sinh vật theo thời gian.",
          options: ["Cò A", "Cò B", "Như nhau"],
          answer: 1,
          reasons: [
            "Chim già phân hủy được DDT tốt hơn chim non",
            "DDT không bị phân hủy; cò B đã ăn cá lâu hơn nên DDT tích tụ trong cơ thể nhiều hơn",
            "DDT ra khỏi cơ thể sau vài tuần nên hai con có lượng như nhau"
          ],
          reason: 1,
          observe: "DDT là chất bền vững: vào cơ thể con vật thì ở lại suốt đời. Cò B đã ăn cá có DDT trong 10 năm, nên DDT tích tụ trong cơ thể nó nhiều hơn cò A.",
          sample: { option: 1, reason: 1 }
        },
        {
          id: "4.4-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn thứ trong các hệ sinh thái của chương này — tìm cho mỗi thứ một lý do khiến chỉ nó khác ba thứ còn lại.",
          why: "Phân biệt chất bị phân hủy được với chất bền vững, sinh vật sản xuất với động vật cuối chuỗi, là nền tảng để hiểu DDT đi qua chuỗi thức ăn thế nào.",
          items: ["DDT", "lá đước rụng", "tảo", "chim cốc"],
          props: [
            { id: "persist", text: "bền vững: sinh vật phân giải không phân hủy được", has: [0] },
            { id: "made", text: "là hóa chất do con người sản xuất", has: [0] },
            { id: "crab", text: "bị vi khuẩn phân hủy rồi làm thức ăn cho tôm, cua", has: [1] },
            { id: "producer", text: "là sinh vật sản xuất, hấp thụ một ít DDT từ nước", has: [2] },
            { id: "top", text: "có nồng độ DDT cao nhất trong chuỗi thức ăn dưới nước của sách", has: [3] },
            { id: "alive", text: "là sinh vật đang sống", has: [2, 3] },
            { id: "plant", text: "đến từ thực vật hoặc giống thực vật", has: [1, 2] }
          ],
          sample: { item: 0, prop: "persist" }
        },
        {
          id: "4.4-x3", type: "fair",
          ask: "Dùng trò chơi thẻ màu (côn trùng → chim nhỏ → đại bàng) để kiểm tra điều gì ảnh hưởng tới số thẻ đỏ của đại bàng cuối trò chơi. Em thiết kế được bao nhiêu thí nghiệm công bằng?",
          why: "Thay đổi từng yếu tố của một mô hình, giữ nguyên các yếu tố khác, giúp em biết mô hình phản ứng thế nào – một cách để đánh giá mô hình đó.",
          factors: [
            { id: "red", text: "số thẻ đỏ trong 200 thẻ rải ra" },
            { id: "time", text: "số giây côn trùng được nhặt thẻ" },
            { id: "bag", text: "màu túi của đại bàng" }
          ],
          outcomes: [
            { id: "eagle", text: "số thẻ đỏ của đại bàng cuối trò chơi" }
          ],
          links: [
            { change: "red", measure: "eagle", effect: "up" },
            { change: "time", measure: "eagle", effect: "up" },
            { change: "bag", measure: "eagle", effect: "same" }
          ],
          sample: { change: "red", measure: "eagle", keep: ["time", "bag"], effect: "up" }
        }
      ]
    },
    tr: {
      en: {
        "q.4.1-x1.ask": "Which one doesn't belong? Five organisms of the Sonoran Desert — each one can be the odd one out for its own reason. Find them all.",
        "q.4.1-x1.why": "Comparing organisms in several ways (what they eat, where they live, when they are active) is exactly how an ecologist spots the interactions in an ecosystem.",
        "q.4.1-x1.items": ["saguaro cactus", "kangaroo rat", "Gila woodpecker", "bat", "desert ant"],
        "q.4.1-x1.props": ["makes its own food using energy from sunlight", "is an animal", "comes out of its burrow to feed at night, watching out for rattlesnakes", "makes holes in cactus stems for its nest", "feeds on nectar from agave flowers at night", "carries fallen seeds to its nest as a food store", "is active at night", "can fly"],
        "q.4.1-x2.ask": "In the Sonoran Desert it usually rains heavily at least once a year. Imagine one year with no heavy rain at all. Compared with a rainy year, how many seeds will the desert ants carry to their nests that year?",
        "q.4.1-x2.why": "Following a chain of interactions (rain → flowers → pollinating → seeds → ants) shows why a change in a non-living part reaches all the way to the animals.",
        "q.4.1-x2.options": ["More", "About the same", "Fewer"],
        "q.4.1-x2.reasons": [
          "Ants make the seeds themselves in their nests, so they do not need rain",
          "Dry weather makes plants produce many more seeds to survive",
          "Without rain few plants flower, so few flowers are pollinated and few seeds are made"
        ],
        "q.4.1-x2.observe": "Rain makes the desert flower; insects feed on nectar and pollinate the flowers, so the plants make seeds. In a year with no heavy rain few plants flower, so fewer seeds fall and the ants carry fewer seeds to their nests.",
        "q.4.1-x3.ask": "Where is it cooler in a desert? You take thermometers to a sunny patch of sand to find out. Design fair tests — how many different tests can you think of?",
        "q.4.1-x3.why": "This is how you could check why desert animals rest in the shade, dig burrows or are nocturnal – and it is practice at keeping every other factor the same while you change just one.",
        "q.4.1-x3.factors": ["how deep the thermometer is under the sand", "how much shade there is over the spot", "the time of the reading, from midday towards midnight", "which friend reads the thermometer"],
        "q.4.1-x3.outcomes": ["the temperature read on the thermometer"],
        "q.4.2-x1.ask": "You survey beetles in the school garden with pitfall traps. Design fair tests to find out what affects the results — how many different tests can you think of?",
        "q.4.2-x1.why": "Knowing which factors change the number of animals caught helps you compare two habitats fairly, as in this stage's worked example.",
        "q.4.2-x1.factors": ["the number of pitfall traps in the area", "the number of nights the traps are left", "the number of days between checks of the traps", "the colour of the pen used to label the cups"],
        "q.4.2-x1.outcomes": ["the total number of beetles caught", "the number of kinds of animal still found in a trap when it is checked"],
        "q.4.2-x2.ask": "One winter the Arctic sea ice is much thicker and covered with deep snow, so very little light reaches the underside of the floes. What happens to the number of fish living under the ice?",
        "q.4.2-x2.why": "Tracing a food chain back to its producer helps you predict the effect of a change in the non-living environment.",
        "q.4.2-x2.options": ["More fish", "Fewer fish", "No change"],
        "q.4.2-x2.reasons": [
          "Thick ice protects the fish from seals, so there will be more fish",
          "Algae need light to make food; fewer algae means fewer shrimp-like animals, so the fish have less food",
          "Fish do not eat algae, so light has nothing to do with fish"
        ],
        "q.4.2-x2.observe": "The algae under the ice are the producers at the start of the chain: algae → shrimp-like animals → fish. With less light fewer algae grow, the shrimp-like animals go short of food, and so do the fish. Fish do not eat algae directly, but they still depend on them.",
        "q.4.2-x3.ask": "In the worked example the trap under the trees caught 8, 10 and 12 beetles in 3 nights (a mean of 10 per night). If the group leaves it a fourth night and counts 14 beetles, what is the mean for the 4 nights?",
        "q.4.2-x3.why": "Seeing how one new result changes a mean helps you understand why repeating measurements gives more reliable results.",
        "q.4.2-x3.reasons": [
          "The mean is the count of the newest night, so 14",
          "Only one night was added, so the mean stays at 10",
          "The new total is 8 + 10 + 12 + 14 = 44, divided by 4 nights"
        ],
        "q.4.3-x1.ask": "Which one doesn't belong? Five species from the New Zealand story — find a reason for each that makes only it different.",
        "q.4.3-x1.why": "Looking at each species from several sides (native or introduced, why it came, what it caused) helps you understand how invasive species change an ecosystem.",
        "q.4.3-x1.items": ["kiwi", "rat", "stoat", "rabbit", "laughing owl"],
        "q.4.3-x1.props": ["cannot fly, even as an adult bird", "stowed away on boats; nobody brought it on purpose", "was brought from Europe to control rabbits", "escaped and ate the grass in the sheep pastures", "is extinct", "is a native species of New Zealand", "came to New Zealand with people"],
        "q.4.3-x2.ask": "In the worked example: 240 kiwi chicks, stoats eat 60%; with traps this falls to 15%, saving 108 more chicks a year. If even better traps meant only 5% of the chicks were eaten, how many more chicks a year would be saved compared with no traps?",
        "q.4.3-x2.why": "Working with percentages shows how many chicks each improvement in controlling an invasive species saves – the real numbers behind conservation work.",
        "q.4.3-x2.reasons": [
          "The rate falls by 10 more percentage points, so only 10 more chicks are saved: 108 + 10",
          "The eaten rate falls from 60% to 5%, which is 55% of 240 chicks: 0.55 × 240",
          "The rate is now a third, so three times as many are saved: 3 × 108"
        ],
        "q.4.3-x3.ask": "Conservationists release kiwis onto a small island that has been cleared of rats and stoats. Compared with a mainland forest that still has stoats, how will the survival of kiwi chicks on the island compare?",
        "q.4.3-x3.why": "This prediction links two ideas of the lesson: why native birds were once safe nesting on the ground, and why introduced predators did so much harm.",
        "q.4.3-x3.options": ["Higher", "Lower", "The same"],
        "q.4.3-x3.reasons": [
          "There are no predators to eat the eggs and chicks, as in New Zealand before people arrived",
          "Kiwis need predators around them to stay healthy",
          "The island is small, so every chick will starve"
        ],
        "q.4.3-x3.observe": "With no rats or stoats on the island, the eggs and kiwi chicks are safe, as in New Zealand before people arrived. On the mainland, stoats still eat almost 60% of kiwi chicks.",
        "q.4.4-x1.ask": "Two herons catch fish in the same lake, which contains DDT. Heron A is 2 years old; heron B is 10 years old. Which one has more DDT in its body?",
        "q.4.4-x1.why": "This prediction fixes the idea of bioaccumulation: the build-up happens inside ONE organism over time.",
        "q.4.4-x1.options": ["Heron A", "Heron B", "The same"],
        "q.4.4-x1.reasons": [
          "Older birds can break down DDT better than young birds",
          "DDT does not break down; heron B has been eating fish for longer, so more DDT has built up in its body",
          "DDT leaves the body after a few weeks, so both have the same amount"
        ],
        "q.4.4-x1.observe": "DDT is persistent: once in an animal's body it stays for life. Heron B has eaten fish containing DDT for 10 years, so more DDT has built up in its body than in heron A.",
        "q.4.4-x2.ask": "Which one doesn't belong? Four things from the ecosystems in this unit — find a reason for each that makes only it different from the other three.",
        "q.4.4-x2.why": "Telling substances that break down from persistent ones, and producers from animals at the end of a chain, is the basis for understanding how DDT moves along a food chain.",
        "q.4.4-x2.items": ["DDT", "a fallen mangrove leaf", "algae", "a cormorant"],
        "q.4.4-x2.props": ["is persistent: decomposers cannot break it down", "is a chemical made by people", "is broken down by bacteria and then eaten by prawns and crabs", "is a producer that takes in a little DDT from the water", "has the highest DDT concentration in the book's water food chain", "is a living organism", "comes from a plant or is plant-like"],
        "q.4.4-x3.ask": "Use the token game (insects → small birds → eagle) to test what affects how many red tokens the eagle has at the end. How many fair tests can you design?",
        "q.4.4-x3.why": "Changing one factor of a model at a time, keeping the others the same, shows you how the model behaves – one way to judge how good the model is.",
        "q.4.4-x3.factors": ["the number of red tokens among the 200 tokens spread out", "the number of seconds the insects may pick up tokens", "the colour of the eagle's bag"],
        "q.4.4-x3.outcomes": ["the number of red tokens the eagle has at the end of the game"]
      },
      vi: {}
    }
  });
})();
