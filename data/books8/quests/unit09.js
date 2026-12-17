// 🚀 Extension quests — Science 8, Unit 9 Magnetism. Self-written; every fact comes from the stage's own `learn`.
// Science-thinking types: predict (Predict → Observe → Explain), odd (which one doesn't belong — every item can be
// the odd one out for its own reason), fair (design fair tests). See MATH_QUESTS_GUIDE.md § Science.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  const isInt = Number.isInteger;
  window.GAME_QUESTS.push({
    unit: 9,
    sections: {
      "9.1": [
        {
          id: "9.1-x1", type: "predict",
          ask: "Em đặt một chiếc la bàn sát cực N của một nam châm thẳng khỏe, ngay trong lớp học. Kim la bàn sẽ nằm thế nào?",
          why: "Dự đoán trước rồi mới xem giúp em nhớ rằng kim la bàn luôn đi theo đường sức của từ trường mạnh nhất ở chỗ nó đứng.",
          options: ["Đầu Bắc của kim vẫn chỉ về phương bắc của Trái Đất", "Kim quay tròn mãi không dừng", "Đầu Bắc của kim quay ra xa cực N, đầu Nam của kim chỉ vào cực N"],
          answer: 2,
          reasons: [
            "Sát nam châm, từ trường của nó mạnh hơn nhiều; kim nằm dọc đường sức, mà đường sức đi ra từ cực N",
            "La bàn ở đâu cũng luôn chỉ về phương bắc",
            "Hai từ trường giằng co nhau nên kim không bao giờ đứng yên"
          ],
          reason: 0,
          observe: "Kim quay ngay: đầu Nam của kim chỉ vào cực N của nam châm, đầu Bắc của kim quay ra xa. Gần nam châm, kim nằm dọc đường sức của nam châm (hướng từ N ra ngoài), không còn chỉ phương bắc nữa.",
          sample: { option: 2, reason: 0 }
        },
        {
          id: "9.1-x2", type: "odd",
          ask: "Cái nào khác loại? Với mỗi thứ, hãy tìm một lý do khiến chính nó khác ba thứ còn lại.",
          why: "Xét một nhóm vật từ nhiều góc giúp em phân biệt rõ nam châm, vật liệu có từ tính và vật không có từ tính.",
          items: ["nam châm thẳng", "ghim giấy bằng thép", "đồng xu bằng đồng", "kim la bàn"],
          props: [
            { id: "pulled", text: "bị nam châm hút", has: [0, 1, 3] },
            { id: "poles", text: "có hai cực N và S", has: [0, 3] },
            { id: "metal", text: "làm bằng kim loại", has: [0, 1, 2, 3] },
            { id: "free", text: "được gắn để quay tự do, chỉ theo hướng của từ trường", has: [3] },
            { id: "onlypull", text: "bị nam châm hút nhưng không bao giờ bị nam châm đẩy", has: [1] },
            { id: "strong", text: "có từ trường đủ mạnh để kéo ghim từ cách vài xentimét", has: [0] }
          ],
          sample: { item: 2, prop: "pulled" }
        },
        {
          id: "9.1-x3", type: "whatif", base: 3.2, unitLabel: "cm",
          ask: "Nam châm A cho d = 3.0 cm, 3.4 cm và 3.2 cm, nên d trung bình là 3.2 cm. Nếu nhóm đo thêm lần thứ tư được d = 4.0 cm thì d trung bình của bốn lần đo là bao nhiêu xentimét?",
          why: "Biết một lần đo mới làm thay đổi giá trị trung bình thế nào giúp em đọc kết quả thí nghiệm một cách tỉnh táo.",
          answer: function () { return 3.4; },
          tol: 0.01,
          reasons: [
            "Lần đo mới lớn hơn trung bình cũ nên kéo trung bình lên một chút",
            "Trung bình giữ nguyên vì vẫn là nam châm đó",
            "Trung bình mới bằng đúng lần đo mới nhất"
          ],
          reason: 0,
          sample: { guess: "3.4", reason: 0 }
        }
      ],
      "9.2": [
        {
          id: "9.2-x1", type: "predict",
          ask: "Đầu Bắc (N) của kim la bàn chỉ về phía Bắc Cực của Trái Đất. Vậy cực từ nằm ở phía Bắc Cực là loại cực gì?",
          why: "Câu này buộc em dùng quy tắc 'khác tên hút nhau' cho chính Trái Đất – chỗ rất nhiều người nhầm.",
          options: ["Một cực Nam từ (S)", "Một cực Bắc từ (N)", "Không phải cực nào – chỉ là lõi sắt"],
          answer: 0,
          reasons: [
            "Nơi đó tên là 'bắc từ' nên nó phải là cực N",
            "Cực cùng tên hút nhau nên kim N bị cực N hút về",
            "Cực khác tên hút nhau, nên đầu N của kim bị một cực S hút về"
          ],
          reason: 2,
          observe: "Đó là một cực Nam từ. Đường sức quanh Trái Đất đi từ N vào S và hướng về phía bắc, nên gần cực Bắc địa lí là một cực S; 'bắc từ' chỉ là tên của nơi đó.",
          sample: { option: 0, reason: 2 }
        },
        {
          id: "9.2-x2", type: "many", arity: 2, ordered: false,
          labels: ["Số ở đầu thứ nhất", "Số ở đầu kia"],
          ask: "Số sơn trên đường băng = hướng của đầu đó so với bắc từ (độ) chia cho 10, từ 1 đến 36 (bắc từ là 36). Hãy tìm các cặp số có thể sơn ở HAI ĐẦU của cùng một đường băng. Tìm được bao nhiêu cặp?",
          why: "Hai đầu đường băng quay về hai hướng ngược nhau – tìm nhiều cặp giúp em thấy quy luật lệch 180° luôn đúng.",
          check: function (v) { return isInt(v[0]) && isInt(v[1]) && v[0] >= 1 && v[1] <= 36 && v[1] - v[0] === 18; },
          challenge: function (v) { return v[1] === 36; },
          challengeText: "⭐ Tìm đường băng có một đầu quay đúng về hướng bắc từ.",
          sample: { values: ["5", "23"] }
        },
        {
          id: "9.2-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn thứ đều liên quan tới từ trường Trái Đất – tìm cho mỗi thứ một lý do khiến chỉ nó khác.",
          why: "Nối những điều tưởng như rời rạc (một hòn đá, một chiếc kim, lõi Trái Đất, một con chim) giúp em thấy cả bài là một câu chuyện.",
          items: ["đá nam châm", "kim la bàn", "lõi Trái Đất", "chim di cư"],
          props: [
            { id: "natural", text: "có sẵn trong tự nhiên, không do con người làm ra", has: [0, 2, 3] },
            { id: "ironnickel", text: "chủ yếu là sắt, có một ít nickel", has: [2] },
            { id: "alive", text: "là sinh vật, cảm nhận từ trường để tìm đường", has: [3] },
            { id: "magnetite", text: "chứa magnetite", has: [0] },
            { id: "field", text: "có liên quan tới từ trường Trái Đất", has: [0, 1, 2, 3] },
            { id: "navigate", text: "giúp định hướng khi đi xa", has: [1, 3] }
          ],
          sample: { item: 1, prop: "natural" }
        }
      ],
      "9.3": [
        {
          id: "9.3-x1", type: "predict",
          ask: "Cửa chống cháy trong trường đang được một nam châm điện giữ mở. Chuông báo cháy bỗng kêu. Điều gì xảy ra với cửa?",
          why: "Hiểu vì sao 'tắt được' là điểm mạnh của nam châm điện giúp em giải thích nhiều thiết bị an toàn quanh mình.",
          options: ["Cửa đóng lại", "Cửa vẫn mở", "Cửa bị giữ chặt hơn ở vị trí mở"],
          answer: 0,
          reasons: [
            "Chuông báo cháy ngắt dòng điện, nam châm điện mất từ tính và thả cửa ra",
            "Nam châm điện mạnh lên khi trời nóng",
            "Nam châm điện giữ từ tính mãi như nam châm vĩnh cửu"
          ],
          reason: 0,
          observe: "Cửa đóng lại. Khi chuông báo cháy bật, dòng điện tới nam châm điện bị ngắt, lõi mất gần hết từ tính và cửa tự đóng để làm chậm đám cháy.",
          sample: { option: 0, reason: 0 }
        },
        {
          id: "9.3-x2", type: "odd",
          ask: "Cái nào khác loại? Tìm cho mỗi thiết bị một lý do khiến chỉ nó khác ba thiết bị còn lại.",
          why: "So sánh các thiết bị có nam châm giúp em thấy vì sao mỗi nơi chọn nam châm vĩnh cửu hay nam châm điện.",
          items: ["nam châm dán tủ lạnh", "nam châm điện ở bãi phế liệu", "máy MRI", "chuông điện"],
          props: [
            { id: "perm", text: "là nam châm vĩnh cửu, không tắt được", has: [0] },
            { id: "scrap", text: "nhấc sắt thép lên rồi tắt điện để thả xuống", has: [1] },
            { id: "body", text: "tạo hình ảnh bên trong cơ thể người", has: [2] },
            { id: "loop", text: "tự bật tắt liên tục vì búa làm hở mạch", has: [3] },
            { id: "uses", text: "dùng nam châm điện", has: [1, 2, 3] },
            { id: "field", text: "có từ trường khi đang hoạt động", has: [0, 1, 2, 3] },
            { id: "big", text: "là máy lớn ở bệnh viện hoặc nhà máy", has: [1, 2] }
          ],
          sample: { item: 3, prop: "loop" }
        },
        {
          id: "9.3-x3", type: "predict",
          ask: "Đầu Bắc của kim la bàn chỉ vào đầu A của một nam châm điện. Em giữ nguyên pin nhưng tháo cuộn dây ra quấn lại theo chiều ngược. Lúc này đầu Bắc của kim la bàn sẽ thế nào?",
          why: "Dự đoán điều xảy ra khi đổi chiều quấn giúp em nắm chắc hai cách đảo cực của nam châm điện.",
          options: ["Vẫn chỉ vào đầu A", "Quay ra xa đầu A (đầu Nam của kim chỉ vào A)", "Quay tròn liên tục"],
          answer: 1,
          reasons: [
            "Chỉ đảo pin mới đổi cực, quấn lại thì không",
            "Quấn lại làm nam châm điện mất hết từ tính",
            "Đổi chiều quấn làm dòng điện chạy vòng quanh lõi theo chiều ngược, nên hai cực đổi chỗ"
          ],
          reason: 2,
          observe: "Kim quay ngược lại: đầu A giờ là cực N nên đẩy đầu Bắc của kim ra và hút đầu Nam. Quấn ngược cuộn dây và đảo pin là hai cách đảo cực của nam châm điện.",
          sample: { option: 1, reason: 2 }
        }
      ],
      "9.4": [
        {
          id: "9.4-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với nam châm điện đếm ghim. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Chỉ thay đổi một yếu tố và giữ nguyên mọi yếu tố khác là cách duy nhất để biết chắc điều gì làm nam châm điện mạnh lên.",
          factors: [
            { id: "turns", text: "số vòng dây của cuộn" },
            { id: "cells", text: "số pin (cường độ dòng điện)" },
            { id: "core", text: "vật liệu lõi (đổi đinh sắt thành bút chì gỗ)" },
            { id: "wind", text: "chiều quấn cuộn dây" }
          ],
          outcomes: [
            { id: "clips", text: "số ghim nam châm điện giữ được" }
          ],
          links: [
            { change: "turns", measure: "clips", effect: "up" },
            { change: "cells", measure: "clips", effect: "up" },
            { change: "core", measure: "clips", effect: "down" },
            { change: "wind", measure: "clips", effect: "same" }
          ],
          sample: { change: "turns", measure: "clips", keep: ["cells", "core", "wind"], effect: "up" }
        },
        {
          id: "9.4-x2", type: "whatif", base: 10,
          ask: "Với 20 vòng, Mai đếm được 9, 10 và 11 ghim, trung bình 10 ghim. Nếu lần thứ ba bạn ấy đếm được 14 ghim thay vì 11 thì số ghim trung bình là bao nhiêu?",
          why: "Thấy một lần đo khác thường kéo trung bình đi thế nào giúp em hiểu vì sao phải đo lặp lại và để ý các kết quả lạ.",
          answer: function () { return 11; },
          tol: 0.01,
          reasons: [
            "Trung bình giữ nguyên vì số vòng dây không đổi",
            "Một lần đếm lớn hơn kéo trung bình lên",
            "Trung bình bằng số lớn nhất trong ba lần"
          ],
          reason: 1,
          sample: { guess: "11", reason: 1 }
        },
        {
          id: "9.4-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn lõi em có thể thử trong phần 2 – tìm cho mỗi lõi một lý do khiến chỉ nó khác.",
          why: "Biết vật liệu nào nhiễm từ và vì sao giúp em chọn đúng lõi cho từng loại nam châm điện.",
          items: ["thanh sắt non", "thanh thép", "bút chì gỗ", "thanh đồng"],
          props: [
            { id: "soft", text: "dễ nhiễm từ và cũng dễ bị khử từ", has: [0] },
            { id: "mix", text: "là hỗn hợp chứa phần lớn là sắt", has: [1] },
            { id: "wood", text: "không phải kim loại", has: [2] },
            { id: "nonmag", text: "là kim loại nhưng không có từ tính", has: [3] },
            { id: "magnetic", text: "có từ tính", has: [0, 1] },
            { id: "core", text: "có thể đặt vào trong cuộn dây để thử", has: [0, 1, 2, 3] }
          ],
          sample: { item: 2, prop: "wood" }
        }
      ]
    },
    tr: {
      en: {
        "q.9.1-x1.ask": "You put a compass right next to the N pole of a strong bar magnet, in the classroom. Which way will the compass needle lie?",
        "q.9.1-x1.why": "Predicting before you look helps you remember that a compass needle always follows the field lines of the strongest field where it is.",
        "q.9.1-x1.options": ["The needle's north end still points to the Earth's north", "The needle keeps spinning and never stops", "The needle's north end turns away from the N pole; its south end points at the N pole"],
        "q.9.1-x1.reasons": [
          "Next to the magnet its field is much stronger; the needle lies along the field lines, which come out of the N pole",
          "A compass always points north wherever it is",
          "The two fields fight each other, so the needle never stays still"
        ],
        "q.9.1-x1.observe": "The needle swings at once: its south end points at the magnet's N pole and its north end turns away. Near the magnet the needle lies along the magnet's field lines (pointing out from N), not towards the north any more.",
        "q.9.1-x2.ask": "Which one doesn't belong? For each item, find a reason that makes that item different from the other three.",
        "q.9.1-x2.why": "Looking at a group of objects from several angles helps you tell apart magnets, magnetic materials and non-magnetic things.",
        "q.9.1-x2.items": ["a bar magnet", "a steel paperclip", "a copper coin", "a compass needle"],
        "q.9.1-x2.props": ["is attracted by a magnet", "has two poles, N and S", "is made of metal", "is mounted so it turns freely and points along the field", "is attracted by a magnet but never repelled by one", "has a field strong enough to pull a clip from a few centimetres away"],
        "q.9.1-x3.ask": "Magnet A gives d = 3.0 cm, 3.4 cm and 3.2 cm, so the mean d is 3.2 cm. If the group takes a fourth reading of d = 4.0 cm, what is the mean d of the four readings, in centimetres?",
        "q.9.1-x3.why": "Knowing how a new reading changes the mean helps you read investigation results with a clear head.",
        "q.9.1-x3.reasons": [
          "The new reading is bigger than the old mean, so it pulls the mean up a little",
          "The mean stays the same because it is the same magnet",
          "The new mean is exactly the newest reading"
        ],
        "q.9.2-x1.ask": "The north (N) end of a compass needle points towards the Earth's North Pole. So what kind of magnetic pole lies near the North Pole?",
        "q.9.2-x1.why": "This makes you use the rule 'opposite poles attract' for the Earth itself – a place where very many people go wrong.",
        "q.9.2-x1.options": ["A magnetic south pole (S)", "A magnetic north pole (N)", "No pole at all – just the iron core"],
        "q.9.2-x1.reasons": [
          "The place is called 'magnetic north', so it must be an N pole",
          "Like poles attract, so the needle's N end is pulled to an N pole",
          "Opposite poles attract, so the needle's N end is pulled towards an S pole"
        ],
        "q.9.2-x1.observe": "It is a magnetic south pole. The field lines around the Earth go from N into S and point northwards, so near geographic north there is an S pole; 'magnetic north' is just the name of the place.",
        "q.9.2-x2.labels": ["Number at one end", "Number at the other end"],
        "q.9.2-x2.ask": "A runway number = the direction of that end from magnetic north (in degrees) divided by 10, from 1 to 36 (magnetic north is 36). Find pairs of numbers that could be painted at the TWO ENDS of the same runway. How many pairs can you find?",
        "q.9.2-x2.why": "The two ends of a runway face opposite ways – finding many pairs shows you that the 180° rule always works.",
        "q.9.2-x2.challengeText": "⭐ Find a runway with one end facing exactly towards magnetic north.",
        "q.9.2-x3.ask": "Which one doesn't belong? All four are linked to the Earth's magnetic field – find a reason for each that makes only it different.",
        "q.9.2-x3.why": "Linking things that seem separate (a rock, a needle, the Earth's core, a bird) shows you the whole lesson is one story.",
        "q.9.2-x3.items": ["lodestone", "a compass needle", "the Earth's core", "a migrating bird"],
        "q.9.2-x3.props": ["is naturally occurring, not made by people", "is mostly iron with a little nickel", "is a living thing that senses the field to find its way", "contains magnetite", "is linked to the Earth's magnetic field", "helps with finding the way on long journeys"],
        "q.9.3-x1.ask": "A fire door at school is held open by an electromagnet. Suddenly the fire alarm sounds. What happens to the door?",
        "q.9.3-x1.why": "Seeing why 'it can be switched off' is the strength of an electromagnet helps you explain many safety devices around you.",
        "q.9.3-x1.options": ["The door closes", "The door stays open", "The door is held open even more tightly"],
        "q.9.3-x1.reasons": [
          "The fire alarm cuts the current, so the electromagnet loses its magnetism and lets the door go",
          "An electromagnet gets stronger when it is hot",
          "An electromagnet keeps its magnetism for ever, like a permanent magnet"
        ],
        "q.9.3-x1.observe": "The door closes. When the alarm sounds, the current to the electromagnet is cut, the core loses almost all its magnetism and the door swings shut to slow the fire.",
        "q.9.3-x2.ask": "Which one doesn't belong? Find a reason for each device that makes only it different from the other three.",
        "q.9.3-x2.why": "Comparing devices with magnets shows you why each place chooses a permanent magnet or an electromagnet.",
        "q.9.3-x2.items": ["a fridge magnet", "a scrap-yard electromagnet", "an MRI scanner", "an electric bell"],
        "q.9.3-x2.props": ["is a permanent magnet that cannot be switched off", "lifts iron and steel, then is switched off to drop them", "makes pictures of the inside of the human body", "switches itself on and off again and again because the hammer breaks the circuit", "uses an electromagnet", "has a magnetic field while it is working", "is a big machine in a hospital or a factory"],
        "q.9.3-x3.ask": "The north end of a compass needle points at end A of an electromagnet. You keep the cell as it is but unwind the coil and wind it the other way round. What will the north end of the needle do now?",
        "q.9.3-x3.why": "Predicting what happens when you change the winding helps you master the two ways to reverse an electromagnet's poles.",
        "q.9.3-x3.options": ["Still point at end A", "Turn away from end A (the needle's south end points at A)", "Spin round and round"],
        "q.9.3-x3.reasons": [
          "Only swapping the cell changes the poles; rewinding does not",
          "Rewinding makes the electromagnet lose all its magnetism",
          "Winding the other way makes the current go round the core the other way, so the poles swap"
        ],
        "q.9.3-x3.observe": "The needle turns round: end A is now an N pole, so it pushes the needle's north end away and pulls its south end. Winding the coil the other way and swapping the cell are the two ways to reverse an electromagnet's poles.",
        "q.9.4-x1.ask": "Design fair tests with an electromagnet and paperclips. How many different tests can you think of?",
        "q.9.4-x1.why": "Changing just one factor and keeping every other factor the same is the only way to be sure what makes an electromagnet stronger.",
        "q.9.4-x1.factors": ["the number of turns in the coil", "the number of cells (the current)", "the core material (iron nail swapped for a wooden pencil)", "the direction the coil is wound"],
        "q.9.4-x1.outcomes": ["the number of paperclips the electromagnet holds"],
        "q.9.4-x2.ask": "With 20 turns, Mai counted 9, 10 and 11 clips, a mean of 10 clips. If her third count had been 14 clips instead of 11, what would the mean number of clips be?",
        "q.9.4-x2.why": "Seeing how one unusual reading pulls the mean helps you understand why you repeat measurements and look out for odd results.",
        "q.9.4-x2.reasons": [
          "The mean stays the same because the number of turns has not changed",
          "One bigger count pulls the mean up",
          "The mean is the biggest of the three counts"
        ],
        "q.9.4-x3.ask": "Which one doesn't belong? Four cores you could test in part 2 – find a reason for each that makes only it different.",
        "q.9.4-x3.why": "Knowing which materials can be magnetised, and why, helps you choose the right core for each kind of electromagnet.",
        "q.9.4-x3.items": ["a soft iron rod", "a steel rod", "a wooden pencil", "a copper rod"],
        "q.9.4-x3.props": ["is easily magnetised and also easily demagnetised", "is a mixture that is mostly iron", "is not a metal", "is a metal but is not magnetic", "is magnetic", "can be put inside the coil to be tested"]
      },
      vi: {}
    }
  });
})();
