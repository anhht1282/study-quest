// 🚀 Extension quests — Science 8, Unit 7 Diet and growth. Self-written; every fact comes from the stage's own
// `learn` / `learnDetail` / `example`. Types: odd, whatif, predict, fair. See MATH_QUESTS_GUIDE.md § Khoa học.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  window.GAME_QUESTS.push({
    unit: 7,
    sections: {
      "7.1": [
        {
          id: "7.1-x1", type: "odd",
          ask: "Cái nào khác loại? Năm chất trong thức ăn — với mỗi chất, hãy tìm một lý do khiến chỉ nó khác bốn chất còn lại.",
          why: "Gắn mỗi chất dinh dưỡng với việc riêng của nó là nền để chặng sau em xây một chế độ ăn cân bằng.",
          items: ["protein", "tinh bột", "chất béo", "vitamin D", "sắt"],
          props: [
            { id: "build", text: "dùng để tạo tế bào mới, giúp cơ thể lớn lên và tự sửa chữa", has: [0] },
            { id: "glucose", text: "bị cơ thể phân giải thành glucose", has: [1] },
            { id: "solid", text: "ở nhiệt độ thường là chất rắn và dùng để làm màng tế bào", has: [2] },
            { id: "sun", text: "phần lớn được tạo ra ở da khi có nắng chiếu", has: [3] },
            { id: "mineral", text: "là một chất khoáng", has: [4] },
            { id: "energy", text: "là nguồn năng lượng chính hằng ngày của cơ thể", has: [1, 2] },
            { id: "small", text: "chỉ cần một lượng nhỏ", has: [3, 4] }
          ],
          sample: { item: 3, prop: "sun" }
        },
        {
          id: "7.1-x2", type: "whatif", base: 27, unitLabel: "kg",
          ask: "Bạn học sinh nặng 45 kg có khoảng 27 kg nước (gần 60% khối lượng cơ thể). Hai năm sau bạn ấy nặng 55 kg. Khi đó trong cơ thể bạn ấy có khoảng bao nhiêu kg nước?",
          why: "Đổi một số rồi dự đoán giúp em thấy tỉ lệ phần trăm giữ nguyên, còn khối lượng nước thay đổi theo cơ thể.",
          answer: function () { return 33; },
          tol: 0.01,
          reasons: [
            "Nước vẫn chiếm gần 60% khối lượng cơ thể, nên lượng nước tăng theo: 0.6 × 55",
            "Lượng nước trong cơ thể không đổi, vẫn là 27 kg",
            "Cả 10 kg tăng thêm đều là nước, nên có 37 kg nước"
          ],
          reason: 0,
          sample: { guess: "33", reason: 0 }
        },
        {
          id: "7.1-x3", type: "predict",
          ask: "Một bạn sống ở nơi rất ít nắng, gần như cả ngày ở trong nhà, nhưng uống nhiều sữa. Em dự đoán xương của bạn ấy sẽ thế nào?",
          why: "Dự đoán rồi đối chiếu giúp em nhớ rằng calcium và vitamin D phải đi cùng nhau thì xương mới chắc.",
          options: [
            "Xương chắc khỏe, vì sữa có rất nhiều calcium",
            "Xương có thể lớn không bình thường, dù ăn đủ calcium",
            "Không ảnh hưởng gì, vì vitamin D chỉ có trong cá"
          ],
          answer: 1,
          reasons: [
            "Chỉ cần đủ calcium là xương chắc, không cần gì thêm",
            "Da không được nắng chiếu thì tạo ít vitamin D, nên cơ thể hấp thụ calcium kém",
            "Sữa thay được hoàn toàn cho ánh nắng"
          ],
          reason: 1,
          observe: "Phần lớn vitamin D được tạo ở da khi có nắng, và rất ít thức ăn chứa nó. Thiếu vitamin D, cơ thể không hấp thụ tốt calcium từ sữa; ở trẻ em, xương có thể không lớn bình thường – bệnh còi xương.",
          sample: { option: 1, reason: 1 }
        }
      ],
      "7.2": [
        {
          id: "7.2-x1", type: "fair",
          ask: "Thiết kế phép so sánh công bằng: điều gì làm một người dùng nhiều năng lượng hơn mỗi ngày? Em nghĩ ra được bao nhiêu phép so sánh khác nhau?",
          why: "Thay đổi một yếu tố và giữ nguyên các yếu tố khác giúp em biết chắc vì sao mỗi người cần một chế độ ăn khác nhau.",
          factors: [
            { id: "active", text: "mức vận động mỗi ngày (chơi thể thao, đi bộ, chạy)" },
            { id: "tall", text: "chiều cao của người đó" },
            { id: "grow", text: "người đó đang lớn nhanh hay đã thôi lớn" }
          ],
          outcomes: [
            { id: "energy", text: "năng lượng người đó dùng mỗi ngày" },
            { id: "carb", text: "lượng carbohydrate người đó cần ăn" }
          ],
          links: [
            { change: "active", measure: "energy", effect: "up" },
            { change: "active", measure: "carb", effect: "up" },
            { change: "tall", measure: "energy", effect: "up" },
            { change: "grow", measure: "energy", effect: "up" }
          ],
          sample: { change: "active", measure: "energy", keep: ["tall", "grow"], effect: "up" }
        },
        {
          id: "7.2-x2", type: "whatif", base: 1.5, unitLabel: "MJ",
          ask: "Nam dùng khoảng 11.0 MJ mỗi ngày và hôm nay ăn sáng 2.5 MJ, trưa 3.8 MJ, tối 3.2 MJ (thiếu 1.5 MJ). Nếu hôm nay Nam bỏ bữa sáng (vẫn dùng 11.0 MJ) thì Nam thiếu bao nhiêu MJ?",
          why: "Dự đoán trước khi tính giúp em hiểu vì sao bỏ bữa khiến cơ thể phải lấy năng lượng từ kho dự trữ.",
          answer: function () { return 4.0; },
          tol: 0.01,
          reasons: [
            "Ăn vào ít hơn đúng 2.5 MJ mà năng lượng dùng không đổi, nên phần thiếu tăng thêm 2.5 MJ",
            "Phần thiếu không đổi, vì năng lượng dùng vẫn là 11.0 MJ",
            "Bỏ bữa thì cơ thể dùng ít năng lượng đi, nên phần thiếu nhỏ lại"
          ],
          reason: 0,
          sample: { guess: "4", reason: 0 }
        },
        {
          id: "7.2-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn nhóm thức ăn trong tháp thực phẩm — với mỗi nhóm, hãy tìm một lý do khiến chỉ nó khác ba nhóm còn lại.",
          why: "Biết mỗi nhóm nằm ở đâu trong tháp và cho chất gì giúp em tự chọn bữa ăn cân bằng hằng ngày.",
          items: ["cơm, bánh mì, mì ống", "trái cây và rau tươi", "thịt, cá, trứng, đậu", "đồ ngọt và đồ chiên rán"],
          props: [
            { id: "base", text: "nằm ở đáy tháp, cho tinh bột và chất xơ", has: [0] },
            { id: "vit", text: "là nguồn chính của vitamin và chất khoáng trong bốn nhóm", has: [1] },
            { id: "prot", text: "là nguồn protein chính trong bốn nhóm", has: [2] },
            { id: "top", text: "nằm ở đỉnh tháp, chỉ nên ăn rất ít", has: [3] },
            { id: "fibre", text: "là nhóm cho nhiều chất xơ", has: [0, 1] },
            { id: "eat", text: "có thể có mặt trong một bữa ăn", has: [0, 1, 2, 3] }
          ],
          sample: { item: 3, prop: "top" }
        }
      ],
      "7.3": [
        {
          id: "7.3-x1", type: "whatif", base: 10,
          ask: "Từ 1 tế bào, mỗi lần mọi tế bào đều chia đôi; cần ít nhất 10 lần phân chia để có hơn 1000 tế bào. Vậy cần ít nhất bao nhiêu lần phân chia để có hơn 4000 tế bào?",
          why: "Dự đoán với số lớn hơn giúp em cảm nhận sức mạnh của việc gấp đôi: số tế bào tăng rất nhanh mà số lần phân chia tăng rất ít.",
          answer: function () { return 12; },
          tol: 0.01,
          reasons: [
            "4000 gấp 4 lần 1000, mà mỗi lần phân chia đã gấp đôi số tế bào, nên chỉ cần thêm 2 lần",
            "Số tế bào gấp 4 thì số lần phân chia cũng phải gấp 4",
            "Thêm 3000 tế bào thì phải thêm rất nhiều lần phân chia, mỗi lần thêm 1 tế bào"
          ],
          reason: 0,
          sample: { guess: "12", reason: 0 }
        },
        {
          id: "7.3-x2", type: "predict",
          ask: "Hai bạn cùng tuổi, cùng tập luyện như nhau chạy lên năm tầng cầu thang. Một bạn vừa hút thuốc lá xong, bạn kia không hút. Em dự đoán điều gì?",
          why: "Đoán trước rồi đối chiếu giúp em nối khói thuốc lá với máu, oxygen và hô hấp tế bào mà em đã học.",
          options: [
            "Bạn hút thuốc chạy khỏe hơn, vì nicotine làm tỉnh táo",
            "Hai bạn mệt như nhau",
            "Bạn hút thuốc mệt nhanh hơn, thở dốc hơn"
          ],
          answer: 2,
          reasons: [
            "Khói thuốc chỉ gây hại sau nhiều năm, không ảnh hưởng ngay",
            "Carbon monoxide kết hợp với hemoglobin, nên máu chở ít oxygen hơn và cơ hô hấp không đủ",
            "Tỉnh táo hơn thì cơ có nhiều năng lượng hơn"
          ],
          reason: 1,
          observe: "Carbon monoxide trong khói chiếm chỗ của oxygen trên hemoglobin, nên máu mang ít oxygen đến cơ. Cơ không hô hấp đủ để giải phóng năng lượng, nên người hút mệt nhanh hơn. Cảm giác tỉnh táo do nicotine không giúp gì cho cơ.",
          sample: { option: 2, reason: 1 }
        },
        {
          id: "7.3-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn chất độc trong khói thuốc lá — với mỗi chất, hãy tìm một lý do khiến chỉ nó khác ba chất còn lại.",
          why: "Biết rõ mỗi chất gây hại thế nào giúp em giải thích được vì sao hút thuốc hại tim, phổi và máu.",
          items: ["nicotine", "hắc ín", "carbon monoxide", "hạt bụi mịn"],
          props: [
            { id: "addict", text: "gây nghiện nên người hút rất khó bỏ", has: [0] },
            { id: "cancer", text: "là hỗn hợp sẫm màu, dính, có chất gây ung thư", has: [1] },
            { id: "gas", text: "là một khí độc kết hợp với hemoglobin", has: [2] },
            { id: "alveoli", text: "là những hạt rất nhỏ làm vỡ thành phế nang", has: [3] },
            { id: "oxygen", text: "làm cơ thể nhận ít oxygen hơn", has: [2, 3] },
            { id: "smoke", text: "có trong khói thuốc lá", has: [0, 1, 2, 3] }
          ],
          sample: { item: 2, prop: "gas" }
        }
      ],
      "7.4": [
        {
          id: "7.4-x1", type: "odd",
          ask: "Cái nào khác loại? Bốn khớp của cánh tay — với mỗi khớp, hãy tìm một lý do khiến chỉ nó khác ba khớp còn lại.",
          why: "Biết khớp nào cử động ra sao là nền để em hiểu cơ kéo xương ở khớp như thế nào.",
          items: ["khớp vai", "khớp khuỷu", "khớp ngón tay", "khớp cổ tay"],
          props: [
            { id: "ball", text: "là khớp cầu, cho xương quay cả vòng tròn", has: [0] },
            { id: "elbow", text: "nối xương cánh tay với xương quay và xương trụ", has: [1] },
            { id: "finger", text: "nằm giữa các xương ngón tay", has: [2] },
            { id: "wrist", text: "nằm giữa nhiều xương cổ tay nhỏ", has: [3] },
            { id: "hinge", text: "là khớp bản lề, chỉ cử động qua lại theo một hướng", has: [1, 2] },
            { id: "arm", text: "là nơi hai xương gặp nhau", has: [0, 1, 2, 3] }
          ],
          sample: { item: 0, prop: "ball" }
        },
        {
          id: "7.4-x2", type: "whatif", base: 160, unitLabel: "N",
          ask: "Cầm túi 20 N cách khuỷu 32 cm, cơ hai đầu gắn cách khuỷu 4 cm phải kéo 160 N. Nếu em kéo túi lại gần, chỉ còn cách khuỷu 16 cm (mọi thứ khác giữ nguyên), cơ hai đầu phải kéo bao nhiêu niutơn?",
          why: "Dự đoán trước khi tính giúp em thấy moment lực (bài 3.4) quyết định cơ phải làm việc nặng đến đâu.",
          answer: function () { return 80; },
          tol: 0.01,
          reasons: [
            "Khoảng cách của túi giảm một nửa nên moment của túi giảm một nửa, lực cơ cũng giảm một nửa",
            "Túi vẫn nặng 20 N nên lực cơ không đổi",
            "Lực cơ luôn bằng trọng lượng túi, tức 20 N"
          ],
          reason: 0,
          sample: { guess: "80", reason: 0 }
        },
        {
          id: "7.4-x3", type: "predict",
          ask: "Gân nối cơ ba đầu với xương bị đứt, còn cơ hai đầu vẫn bình thường. Em dự đoán người đó sẽ gặp khó khăn với cử động nào?",
          why: "Dự đoán rồi đối chiếu giúp em nhớ vì sao cơ phải làm việc theo cặp đối kháng.",
          options: [
            "Không gập được khuỷu tay",
            "Không cử động gì khác thường, vì cơ hai đầu làm thay được",
            "Không dùng sức cơ để duỗi thẳng tay được"
          ],
          answer: 2,
          reasons: [
            "Cơ hai đầu có thể đẩy cẳng tay thẳng ra",
            "Cơ ba đầu là cơ dùng để gập tay",
            "Cơ chỉ kéo được; muốn duỗi tay phải có cơ ba đầu kéo xương trụ qua gân"
          ],
          reason: 2,
          observe: "Gập tay vẫn được nhờ cơ hai đầu. Nhưng cơ hai đầu chỉ kéo, không đẩy được; khi gân của cơ ba đầu đứt, lực kéo không truyền tới xương, nên không có cơ nào kéo tay duỗi thẳng ra.",
          sample: { option: 2, reason: 2 }
        }
      ]
    },
    tr: {
      en: {
        "q.7.1-x1.ask": "Which one doesn't belong? Five substances in food — for each one, find a reason that makes only it different from the other four.",
        "q.7.1-x1.why": "Linking each nutrient to its own job is the base for building a balanced diet in the next stage.",
        "q.7.1-x1.items": ["protein", "starch", "fat", "vitamin D", "iron"],
        "q.7.1-x1.props": [
          "is used to make new cells, helping the body grow and repair itself",
          "is broken down by the body into glucose",
          "is solid at normal temperatures and is used to make cell membranes",
          "is mostly made in the skin when sunlight falls on it",
          "is a mineral",
          "is one of the body's main everyday energy sources",
          "is needed only in a small amount"
        ],
        "q.7.1-x2.ask": "A 45 kg learner has about 27 kg of water (almost 60% of body mass). Two years later the learner has a mass of 55 kg. About how many kg of water are in the body then?",
        "q.7.1-x2.why": "Changing one number and predicting shows you that the percentage stays the same while the mass of water changes with the body.",
        "q.7.1-x2.reasons": [
          "Water is still almost 60% of body mass, so the water goes up too: 0.6 × 55",
          "The water in the body does not change: it is still 27 kg",
          "All 10 kg gained is water, so there are 37 kg of water"
        ],
        "q.7.1-x3.ask": "A learner lives somewhere with very little sunshine and stays indoors almost all day, but drinks plenty of milk. What do you predict will happen to the learner's bones?",
        "q.7.1-x3.why": "Predicting and then checking helps you remember that calcium and vitamin D must work together for strong bones.",
        "q.7.1-x3.options": [
          "Strong bones, because milk has lots of calcium",
          "The bones may not grow properly, even with enough calcium",
          "No effect, because vitamin D only comes from fish"
        ],
        "q.7.1-x3.reasons": [
          "Enough calcium is all bones need, nothing else",
          "Skin without sunlight makes little vitamin D, so the body absorbs calcium poorly",
          "Milk can fully replace sunlight"
        ],
        "q.7.1-x3.observe": "Most vitamin D is made in the skin in sunlight, and very few foods contain it. Without vitamin D the body cannot absorb the calcium from milk well; in children the bones may not grow normally – rickets.",
        "q.7.2-x1.ask": "Design a fair comparison: what makes a person use more energy each day? How many different comparisons can you think of?",
        "q.7.2-x1.why": "Changing one factor and keeping the others the same shows you for certain why different people need different diets.",
        "q.7.2-x1.factors": [
          "how active the person is each day (sport, walking, running)",
          "how tall the person is",
          "whether the person is growing fast or has stopped growing"
        ],
        "q.7.2-x1.outcomes": ["the energy the person uses each day", "the amount of carbohydrate the person needs to eat"],
        "q.7.2-x2.ask": "Nam uses about 11.0 MJ a day; today he ate breakfast 2.5 MJ, lunch 3.8 MJ and dinner 3.2 MJ (1.5 MJ short). If Nam skips breakfast today (and still uses 11.0 MJ), how many MJ short is he?",
        "q.7.2-x2.why": "Predicting before you calculate helps you see why skipping a meal makes the body take energy from its stores.",
        "q.7.2-x2.reasons": [
          "He eats exactly 2.5 MJ less while the energy used stays the same, so the shortfall grows by 2.5 MJ",
          "The shortfall does not change, because the energy used is still 11.0 MJ",
          "Skipping a meal makes the body use less energy, so the shortfall gets smaller"
        ],
        "q.7.2-x3.ask": "Which one doesn't belong? Four food groups of the food triangle — for each group, find a reason that makes only it different from the other three.",
        "q.7.2-x3.why": "Knowing where each group sits in the triangle and what it gives helps you choose a balanced meal every day.",
        "q.7.2-x3.items": ["rice, bread, pasta", "fresh fruit and vegetables", "meat, fish, eggs, beans", "sweets and fried food"],
        "q.7.2-x3.props": [
          "is at the base of the triangle, giving starch and fibre",
          "is the main source of vitamins and minerals of the four groups",
          "is the main source of protein of the four groups",
          "is at the top of the triangle: eat only a little",
          "is a group that gives plenty of fibre",
          "can be part of a meal"
        ],
        "q.7.3-x1.ask": "Starting from 1 cell, every cell divides into two each time; at least 10 divisions are needed to get more than 1000 cells. So how many divisions are needed, at least, to get more than 4000 cells?",
        "q.7.3-x1.why": "Predicting with a bigger number lets you feel the power of doubling: the cells increase very fast while the number of divisions grows very little.",
        "q.7.3-x1.reasons": [
          "4000 is 4 times 1000, and each division already doubles the cells, so only 2 more divisions are needed",
          "4 times as many cells needs 4 times as many divisions",
          "3000 more cells needs a great many more divisions, one more cell each time"
        ],
        "q.7.3-x2.ask": "Two learners of the same age who train the same amount run up five flights of stairs. One has just smoked a cigarette; the other does not smoke. What do you predict?",
        "q.7.3-x2.why": "Predicting and then checking helps you link tobacco smoke to the blood, oxygen and respiration you have learned about.",
        "q.7.3-x2.options": [
          "The smoker runs better, because nicotine makes you alert",
          "Both get equally tired",
          "The smoker gets tired faster and is more out of breath"
        ],
        "q.7.3-x2.reasons": [
          "Smoke only does harm after many years, with no effect straight away",
          "Carbon monoxide combines with haemoglobin, so the blood carries less oxygen and the muscles cannot respire enough",
          "Feeling more alert gives the muscles more energy"
        ],
        "q.7.3-x2.observe": "Carbon monoxide in the smoke takes oxygen's place on haemoglobin, so the blood brings less oxygen to the muscles. They cannot respire enough to release energy, so the smoker tires faster. Feeling alert from nicotine does not help the muscles.",
        "q.7.3-x3.ask": "Which one doesn't belong? Four harmful substances in tobacco smoke — for each one, find a reason that makes only it different from the other three.",
        "q.7.3-x3.why": "Knowing exactly how each substance does harm helps you explain why smoking damages the heart, lungs and blood.",
        "q.7.3-x3.items": ["nicotine", "tar", "carbon monoxide", "particulates"],
        "q.7.3-x3.props": [
          "is addictive, so smokers find it very hard to stop",
          "is a dark, sticky mixture containing chemicals that cause cancer",
          "is a poisonous gas that combines with haemoglobin",
          "is made of tiny bits that break down the walls of the alveoli",
          "makes the body get less oxygen",
          "is found in tobacco smoke"
        ],
        "q.7.4-x1.ask": "Which one doesn't belong? Four joints of the arm — for each joint, find a reason that makes only it different from the other three.",
        "q.7.4-x1.why": "Knowing how each joint moves is the base for understanding how muscles pull bones at joints.",
        "q.7.4-x1.items": ["shoulder joint", "elbow joint", "finger joint", "wrist joint"],
        "q.7.4-x1.props": [
          "is a ball-and-socket joint, letting the bone move in a complete circle",
          "joins the humerus to the radius and ulna",
          "lies between the bones of a finger",
          "lies between many small wrist bones",
          "is a hinge joint, moving back and forth in one direction only",
          "is a place where two bones meet"
        ],
        "q.7.4-x2.ask": "Holding a 20 N bag 32 cm from the elbow, the biceps, attached 4 cm from the elbow, must pull with 160 N. If you pull the bag closer so it is only 16 cm from the elbow (everything else the same), how many newtons must the biceps pull with?",
        "q.7.4-x2.why": "Predicting before you calculate shows you that moments (topic 3.4) decide how hard a muscle has to work.",
        "q.7.4-x2.reasons": [
          "The bag's distance is halved, so its moment is halved, and the muscle force is halved too",
          "The bag still weighs 20 N, so the muscle force does not change",
          "The muscle force always equals the weight of the bag, 20 N"
        ],
        "q.7.4-x3.ask": "The tendon joining the triceps to the bone is torn, but the biceps is fine. Which movement do you predict the person will have trouble with?",
        "q.7.4-x3.why": "Predicting and then checking helps you remember why muscles have to work in antagonistic pairs.",
        "q.7.4-x3.options": [
          "Bending the elbow",
          "Nothing unusual, because the biceps can do the job instead",
          "Using muscle force to straighten the arm"
        ],
        "q.7.4-x3.reasons": [
          "The biceps can push the forearm straight",
          "The triceps is the muscle used to bend the arm",
          "Muscles can only pull; straightening the arm needs the triceps pulling the ulna through its tendon"
        ],
        "q.7.4-x3.observe": "Bending still works thanks to the biceps. But the biceps can only pull, not push; with the triceps tendon torn, its pull no longer reaches the bone, so no muscle can pull the arm straight."
      },
      vi: {}
    }
  });
})();
