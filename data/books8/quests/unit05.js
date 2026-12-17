// 🚀 Extension quests — Science 8, Unit 5 Materials and cycles on Earth. Self-written; every fact comes from the stage's own
// `learn` / `learnDetail` / `example`. Science-thinking types: predict (Predict → Observe → Explain), odd (which one doesn't
// belong — every item can be the odd one out for its own reason), fair (design fair tests). See MATH_QUESTS_GUIDE.md § Science.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  const near = function (a, b) { return Math.abs(a - b) < 0.001; };
  window.GAME_QUESTS.push({
    unit: 5,
    sections: {
      "5.1": [
        {
          id: "5.1-x1", type: "odd",
          ask: "Cái nào khác loại? Với mỗi thứ, hãy tìm một lý do khiến chính nó khác những thứ còn lại.",
          why: "Đối chiếu khối lượng, điện tích và vị trí của từng hạt giúp em nhớ chắc mô hình nguyên tử, nền tảng của cả môn Hóa học.",
          items: ["proton", "neutron", "electron", "hạt nhân"],
          props: [
            { id: "pos", text: "mang điện tích dương", has: [0, 3] },
            { id: "none", text: "không mang điện tích", has: [1] },
            { id: "light", text: "hầu như không có khối lượng", has: [2] },
            { id: "outside", text: "chuyển động bên ngoài hạt nhân", has: [2] },
            { id: "many", text: "gồm nhiều hạt dồn sát nhau", has: [3] },
            { id: "inside", text: "là một hạt nằm trong hạt nhân", has: [0, 1] },
            { id: "ruth", text: "được Rutherford tìm ra năm 1909", has: [0] }
          ],
          sample: { item: 1, prop: "none" }
        },
        {
          id: "5.1-x2", type: "whatif", base: 0,
          ask: "Nguyên tử oxygen trong ví dụ có 8 proton, 8 neutron, 8 electron. Nếu nó MẤT 2 electron (vẫn 8 proton, 8 neutron) thì điện tích tổng là bao nhiêu?",
          why: "Dự đoán bằng con số buộc em dùng đúng dấu và độ lớn điện tích của từng loại hạt – kỹ năng dùng lại khi học về ion.",
          answer: function () { return 2; },
          reasons: [
            "Mất 2 electron (điện âm) thì điện tích dương còn thừa 2, nên điện tích tổng là +2",
            "Mất electron thì điện tích tổng âm đi, thành −2",
            "Electron hầu như không có khối lượng nên mất đi cũng không làm đổi điện tích"
          ],
          reason: 0,
          sample: { guess: "2", reason: 0 }
        },
        {
          id: "5.1-x3", type: "predict",
          ask: "Giả sử mô hình «bánh pudding mận» của Thompson là đúng: điện tích dương trải đều khắp nguyên tử, electron nằm rải rác. Khi bắn hạt nhanh vào lá vàng, điều gì SẼ xảy ra?",
          why: "Dùng một mô hình để dự đoán rồi so với kết quả thật là cách các nhà khoa học kiểm tra và thay đổi mô hình.",
          options: [
            "Gần như mọi hạt đi thẳng qua hoặc lệch rất ít; không hạt nào bật ngược lại",
            "Rất nhiều hạt bật ngược trở lại",
            "Không hạt nào xuyên qua được lá vàng"
          ],
          answer: 0,
          reasons: [
            "Điện tích dương trải mỏng khắp nguyên tử, không có chỗ nào đủ đặc để hất ngược một hạt nhanh",
            "Electron nặng nên chặn hạt lại",
            "Lá vàng là kim loại nên không hạt nào đi xuyên qua được"
          ],
          reason: 0,
          observe: "Mô hình Thompson dự đoán: hạt chỉ đi thẳng hoặc lệch chút ít. Thí nghiệm thật của Rutherford lại có khoảng 1 trên 8000 hạt bị lệch mạnh và hiếm hạt bật ngược – vì vậy mô hình phải đổi: có một hạt nhân nhỏ, đặc, mang điện dương ở tâm.",
          sample: { option: 0, reason: 0 }
        }
      ],
      "5.2": [
        {
          id: "5.2-x1", type: "many", arity: 2, ordered: true,
          labels: ["Số cara", "Khối lượng món đồ (g)"],
          ask: "Một món đồ vàng chứa đúng 9 g vàng nguyên chất. Nó có thể là vàng bao nhiêu cara (số nguyên từ 1 đến 24) và nặng bao nhiêu gam? Tìm càng nhiều cặp càng tốt.",
          why: "Đổi qua lại giữa số cara, phần trăm và khối lượng là cách tiệm vàng tính giá trị thật của một món đồ.",
          check: function (v) { return Number.isInteger(v[0]) && v[0] >= 1 && v[0] <= 24 && v[1] > 0 && near(v[0] * v[1] / 24, 9); },
          sample: { values: ["18", "12"] }
        },
        {
          id: "5.2-x2", type: "whatif", base: 9.52, unitLabel: "g",
          ask: "Ví dụ: 400 g nước biển chứa 9.52 g sodium chloride. Nếu mẫu nước biển nặng 800 g (cùng 3.5% muối, cùng 68% sodium chloride) thì chứa bao nhiêu gam sodium chloride?",
          why: "Nhận ra khi nào kết quả tỉ lệ thuận với lượng ban đầu giúp em ước tính nhanh mà không phải tính lại từ đầu.",
          answer: function () { return 19.04; },
          tol: 0.01,
          reasons: [
            "Nước biển gấp đôi thì muối gấp đôi, nên sodium chloride cũng gấp đôi",
            "Các phần trăm không đổi nên khối lượng sodium chloride không đổi",
            "Chỉ cần cộng thêm 400 g vào kết quả cũ"
          ],
          reason: 0,
          sample: { guess: "19.04", reason: 0 }
        },
        {
          id: "5.2-x3", type: "odd",
          ask: "Cái nào khác loại? Năm chất – mỗi chất đều có thể là «kẻ lạc loài» theo một lý do riêng. Tìm hết nhé.",
          why: "Phân biệt nguyên tố, hợp chất, hợp kim và hỗn hợp là chìa khóa để biết một chất có tinh khiết hay không.",
          items: ["vàng 24 cara", "vàng 18 cara", "nước biển", "kim cương không màu", "sodium chloride tinh khiết"],
          props: [
            { id: "elem", text: "là một nguyên tố tinh khiết", has: [0, 3] },
            { id: "alloy", text: "là hợp kim", has: [1] },
            { id: "liquid", text: "là chất lỏng ở nhiệt độ phòng", has: [2] },
            { id: "compound", text: "là một hợp chất tinh khiết", has: [4] },
            { id: "carbon", text: "chỉ gồm nguyên tử carbon", has: [3] },
            { id: "gold", text: "chỉ gồm nguyên tử vàng", has: [0] },
            { id: "mix", text: "chứa nhiều hơn một chất", has: [1, 2] }
          ],
          sample: { item: 3, prop: "carbon" }
        }
      ],
      "5.3": [
        {
          id: "5.3-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng về cách đo nhiệt độ không khí. Mỗi lần chỉ thay đổi MỘT điều. Em nghĩ ra được bao nhiêu thí nghiệm?",
          why: "Biết điều gì làm số đo thay đổi giúp em hiểu vì sao phải đo cùng giờ, trong bóng râm – và khi nào so sánh hai số đo là công bằng.",
          factors: [
            { id: "sun", text: "lượng nắng chiếu thẳng vào nhiệt kế" },
            { id: "time", text: "giờ đo (từ sáng sớm đến đầu giờ chiều)" },
            { id: "reader", text: "bạn nào đọc nhiệt kế (cả hai đều đọc đúng cách)" }
          ],
          outcomes: [
            { id: "reading", text: "số chỉ của nhiệt kế" }
          ],
          links: [
            { change: "sun", measure: "reading", effect: "up" },
            { change: "time", measure: "reading", effect: "up" },
            { change: "reader", measure: "reading", effect: "same" }
          ],
          sample: { change: "sun", measure: "reading", keep: ["time", "reader"], effect: "up" }
        },
        {
          id: "5.3-x2", type: "whatif", base: 25, unitLabel: "°C",
          ask: "Ví dụ: 5 ngày đo được 24, 26, 25, 23, 27 °C, trung bình 25 °C. Nếu đo thêm ngày thứ sáu được 31 °C thì nhiệt độ trung bình của 6 ngày là bao nhiêu?",
          why: "Thấy một số đo cao bất thường kéo trung bình lên thế nào giúp em đọc số liệu thống kê khí hậu cho đúng.",
          answer: function () { return 26; },
          reasons: [
            "Tổng mới là 125 + 31 = 156, chia cho 6 ngày",
            "Lấy trung bình cũ 25 cộng 31 rồi chia đôi",
            "Thêm một số đo thì trung bình không đổi"
          ],
          reason: 0,
          sample: { guess: "26", reason: 0 }
        },
        {
          id: "5.3-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn thành phần của thời tiết – tìm lý do riêng cho từng cái.",
          why: "Hiểu từng thành phần đo cái gì giúp em mô tả thời tiết chính xác và hiểu vì sao khí hậu chỉ dùng hai yếu tố chính.",
          items: ["nhiệt độ", "độ ẩm", "tầm nhìn xa", "lượng mưa"],
          props: [
            { id: "key", text: "là một trong hai yếu tố chính mô tả khí hậu", has: [0, 3] },
            { id: "vapour", text: "cho biết lượng hơi nước trong không khí", has: [1] },
            { id: "see", text: "cho biết em nhìn được bao xa", has: [2] },
            { id: "fall", text: "gồm mưa, tuyết, mưa đá rơi xuống", has: [3] },
            { id: "thermo", text: "đo bằng nhiệt kế", has: [0] },
            { id: "part", text: "là một thành phần của thời tiết", has: [0, 1, 2, 3] }
          ],
          sample: { item: 2, prop: "see" }
        }
      ],
      "5.4": [
        {
          id: "5.4-x1", type: "whatif", base: 0.2, unitLabel: "mm",
          ask: "Ví dụ: lớp than bùn sâu 240 cm có tuổi 12 000 năm, nên mỗi năm dày thêm 0.2 mm. Ở một đầm khác, lớp sâu 240 cm chỉ có tuổi 8000 năm. Mỗi năm than bùn ở đó dày thêm bao nhiêu milimét?",
          why: "So sánh tốc độ tích tụ giúp em hiểu vì sao cùng một độ sâu có thể ứng với những thời điểm khác nhau ở những nơi khác nhau.",
          answer: function () { return 0.3; },
          tol: 0.001,
          reasons: [
            "Cùng độ dày nhưng hình thành trong ít năm hơn, nên mỗi năm phải dày thêm nhiều hơn",
            "Ít năm hơn thì mỗi năm dày thêm ít hơn",
            "Tốc độ chỉ phụ thuộc độ sâu nên vẫn là 0.2 mm"
          ],
          reason: 0,
          sample: { guess: "0.3", reason: 0 }
        },
        {
          id: "5.4-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn bằng chứng về khí hậu xưa – mỗi cái khác những cái còn lại theo một cách riêng.",
          why: "Biết mỗi loại bằng chứng cho ta biết điều gì là cách các nhà khoa học ghép nhiều manh mối thành một kết luận chắc chắn.",
          items: ["tảng đá lớn ở Yosemite", "vết xước trên mặt đá", "hóa thạch sinh vật xứ lạnh", "phấn hoa trong lõi than bùn"],
          props: [
            { id: "cold", text: "cho thấy nơi đó từng lạnh hơn bây giờ", has: [0, 1, 2, 3] },
            { id: "carried", text: "là vật được sông băng mang tới rồi bỏ lại", has: [0] },
            { id: "mark", text: "là dấu vết để lại khi đá bị kéo lê qua", has: [1] },
            { id: "life", text: "là phần còn lại của sinh vật", has: [2, 3] },
            { id: "adapted", text: "là của sinh vật chỉ sống được ở nơi rất lạnh", has: [2] },
            { id: "auger", text: "được lấy ra bằng auger, theo đúng thứ tự lớp", has: [3] }
          ],
          sample: { item: 0, prop: "carried" }
        },
        {
          id: "5.4-x3", type: "predict",
          ask: "Một nhà khoa học lấy được lõi than bùn nhưng làm rơi, các đoạn lõi bị lẫn lộn thứ tự. Phấn hoa trong từng đoạn vẫn còn nguyên. Ông còn biết khí hậu đã thay đổi THEO THỨ TỰ nào không?",
          why: "Hiểu vì sao thứ tự các lớp quan trọng giúp em biết cách lấy mẫu cẩn thận trong mọi thí nghiệm theo thời gian.",
          options: ["Vẫn biết chắc thứ tự", "Không biết chắc được thứ tự", "Biết, vì đoạn có nhiều phấn hoa hơn là đoạn cổ hơn"],
          answer: 1,
          reasons: [
            "Chỉ độ sâu của từng lớp mới cho biết lớp nào cổ hơn; mất thứ tự là mất thông tin thời gian",
            "Mỗi hạt phấn hoa tự ghi lại năm nó rơi xuống",
            "Lớp càng cổ thì càng có nhiều phấn hoa"
          ],
          reason: 0,
          observe: "Ông vẫn biết mỗi đoạn ứng với kiểu khí hậu nào (nhờ phấn hoa), nhưng không biết kiểu nào đến trước. Vì thế sách nhấn mạnh: lấy lõi cẩn thận và giữ đúng thứ tự để biết phần nào cổ nhất.",
          sample: { option: 1, reason: 0 }
        }
      ],
      "5.5": [
        {
          id: "5.5-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với mô hình chai nhựa về hiệu ứng nhà kính. Mỗi lần chỉ thay đổi MỘT điều. Em nghĩ ra được bao nhiêu thí nghiệm?",
          why: "Giữ mọi thứ khác như nhau là cách duy nhất để chắc rằng chính khí trong chai, chứ không phải chỗ đặt chai, làm nhiệt độ thay đổi.",
          factors: [
            { id: "co2", text: "lượng carbon dioxide thêm vào chai" },
            { id: "water", text: "lượng nước (hơi nước) trong chai" },
            { id: "sun", text: "lượng nắng chiếu vào chai" }
          ],
          outcomes: [
            { id: "rise", text: "độ tăng nhiệt độ trong chai sau 40 phút" }
          ],
          links: [
            { change: "co2", measure: "rise", effect: "up" },
            { change: "water", measure: "rise", effect: "up" },
            { change: "sun", measure: "rise", effect: "up" }
          ],
          sample: { change: "co2", measure: "rise", keep: ["water", "sun"], effect: "up" }
        },
        {
          id: "5.5-x2", type: "predict",
          ask: "Chai thêm carbon dioxide và chai không khí thường được để qua đêm cạnh nhau trong một phòng tối, mát. Sáng hôm sau, nhiệt độ hai chai thế nào?",
          why: "Dự đoán này cho em thấy khí nhà kính không tự sinh ra nhiệt mà chỉ giữ lại nhiệt từ năng lượng Mặt Trời.",
          options: ["Chai carbon dioxide nóng hơn hẳn", "Chai carbon dioxide lạnh hơn hẳn", "Gần như bằng nhau, bằng nhiệt độ phòng"],
          answer: 2,
          reasons: [
            "Carbon dioxide tự sinh ra nhiệt nên chai luôn nóng hơn",
            "Không có năng lượng Mặt Trời chiếu vào thì không có nhiệt thêm để giữ lại; cả hai chai nguội về nhiệt độ phòng",
            "Carbon dioxide hút nhiệt nên làm chai lạnh đi"
          ],
          reason: 1,
          observe: "Hai chai gần như cùng nhiệt độ với phòng. Khí nhà kính không tạo ra nhiệt; nó chỉ giữ lại một phần nhiệt có được từ năng lượng Mặt Trời. Không có nắng thì không còn chênh lệch.",
          sample: { option: 2, reason: 1 }
        },
        {
          id: "5.5-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn chất khí trong câu chuyện của khí quyển – tìm lý do riêng cho từng khí.",
          why: "Biết mỗi khí đến từ đâu và làm gì giúp em hiểu vì sao khí quyển đã thay đổi và vì sao nay nó lại đang thay đổi.",
          items: ["carbon dioxide", "oxygen", "nitrogen", "hơi nước"],
          props: [
            { id: "early", text: "chiếm khoảng 95% khí quyển ban đầu", has: [0] },
            { id: "photo", text: "được thải ra khi quang hợp", has: [1] },
            { id: "most", text: "chiếm phần lớn nhất (78%) không khí ngày nay", has: [2] },
            { id: "rain", text: "ngưng tụ thành mưa, tạo nên các đại dương đầu tiên", has: [3] },
            { id: "gh", text: "là khí nhà kính được nêu trong bài", has: [0, 3] },
            { id: "today", text: "chiếm hơn 20% không khí ngày nay", has: [1, 2] }
          ],
          sample: { item: 3, prop: "rain" }
        }
      ]
    },
    tr: {
      en: {
        "q.5.1-x1.ask": "Which one doesn't belong? For each item, find a reason that makes that item different from the others.",
        "q.5.1-x1.why": "Comparing the mass, charge and position of each particle helps you remember the model of the atom – the base of all chemistry.",
        "q.5.1-x1.items": ["proton", "neutron", "electron", "nucleus"],
        "q.5.1-x1.props": ["has a positive charge", "has no charge", "has almost no mass", "moves around outside the nucleus", "is many particles packed together", "is a single particle inside the nucleus", "was discovered by Rutherford in 1909"],
        "q.5.1-x2.ask": "The oxygen atom in the example has 8 protons, 8 neutrons and 8 electrons. If it LOSES 2 electrons (still 8 protons and 8 neutrons), what is its overall charge?",
        "q.5.1-x2.why": "Predicting with a number makes you use the sign and size of each particle's charge correctly – a skill you will use again for ions.",
        "q.5.1-x2.reasons": [
          "Losing 2 electrons (negative) leaves 2 more positive charges, so the overall charge is +2",
          "Losing electrons makes the overall charge more negative, so it becomes −2",
          "Electrons have almost no mass, so losing them does not change the charge"
        ],
        "q.5.1-x3.ask": "Suppose Thompson's 'plum pudding' model were correct: positive charge spread evenly through the atom, with electrons scattered in it. What WOULD happen when fast particles are fired at gold foil?",
        "q.5.1-x3.why": "Using a model to make a prediction and comparing it with the real result is how scientists test models and change them.",
        "q.5.1-x3.options": [
          "Almost every particle goes straight through or is deflected only a little; none bounce back",
          "Lots of particles bounce straight back",
          "No particle can get through the gold foil"
        ],
        "q.5.1-x3.reasons": [
          "The positive charge is spread thinly through the atom, so nowhere is dense enough to throw a fast particle back",
          "The electrons are heavy, so they stop the particles",
          "Gold foil is a metal, so no particle can pass through it"
        ],
        "q.5.1-x3.observe": "Thompson's model predicts that particles go straight through or bend only a little. In Rutherford's real experiment about 1 in 8000 were deflected a lot and a rare one bounced back – so the model had to change: a small, dense, positive nucleus at the centre.",
        "q.5.2-x1.labels": ["Carat", "Mass of the item (g)"],
        "q.5.2-x1.ask": "A gold item contains exactly 9 g of pure gold. What carat could it be (a whole number from 1 to 24), and what could its mass be in grams? Find as many pairs as you can.",
        "q.5.2-x1.why": "Moving between carat, percentage and mass is how a gold shop works out what an item is really worth.",
        "q.5.2-x2.ask": "Example: 400 g of seawater contains 9.52 g of sodium chloride. If the sample is 800 g (still 3.5% salts, still 68% sodium chloride), how many grams of sodium chloride does it contain?",
        "q.5.2-x2.why": "Seeing when a result is proportional to the starting amount lets you estimate quickly without working everything out again.",
        "q.5.2-x2.reasons": [
          "Twice the seawater gives twice the salts, so twice the sodium chloride",
          "The percentages do not change, so the mass of sodium chloride does not change",
          "Just add 400 g to the old result"
        ],
        "q.5.2-x3.ask": "Which one doesn't belong? Five substances – each one can be the odd one out for its own reason. Find them all.",
        "q.5.2-x3.why": "Telling elements, compounds, alloys and mixtures apart is the key to knowing whether a substance is pure.",
        "q.5.2-x3.items": ["24 carat gold", "18 carat gold", "seawater", "colourless diamond", "pure sodium chloride"],
        "q.5.2-x3.props": ["is a pure element", "is an alloy", "is a liquid at room temperature", "is a pure compound", "is made only of carbon atoms", "is made only of gold atoms", "contains more than one substance"],
        "q.5.3-x1.ask": "Design fair tests about measuring the air temperature. Change only ONE thing each time. How many different tests can you think of?",
        "q.5.3-x1.why": "Knowing what changes a reading helps you see why you measure at the same time and in the shade – and when comparing two readings is fair.",
        "q.5.3-x1.factors": ["how much sunlight falls straight on the thermometer", "the time of the reading (from early morning to early afternoon)", "which student reads the thermometer (both read it correctly)"],
        "q.5.3-x1.outcomes": ["the thermometer reading"],
        "q.5.3-x2.ask": "Example: 5 days gave 24, 26, 25, 23 and 27 °C, a mean of 25 °C. If a sixth day gives 31 °C, what is the mean temperature of the 6 days?",
        "q.5.3-x2.why": "Seeing how one unusually high reading pulls the mean up helps you read climate statistics correctly.",
        "q.5.3-x2.reasons": [
          "The new total is 125 + 31 = 156, divided by 6 days",
          "Take the old mean 25, add 31 and halve it",
          "Adding one more reading does not change the mean"
        ],
        "q.5.3-x3.ask": "Which one doesn't belong? Four parts of the weather – find a reason of its own for each one.",
        "q.5.3-x3.why": "Knowing what each part measures helps you describe the weather precisely and see why climate uses just two key factors.",
        "q.5.3-x3.items": ["temperature", "humidity", "visibility", "precipitation"],
        "q.5.3-x3.props": ["is one of the two key factors that describe climate", "tells how much water vapour is in the air", "tells how far you can see", "includes rain, snow and hail falling", "is measured with a thermometer", "is a part of the weather"],
        "q.5.4-x1.ask": "Example: a peat layer 240 cm deep is 12 000 years old, so the peat grew 0.2 mm each year. In another bog, the layer 240 cm deep is only 8000 years old. How many millimetres did the peat there grow each year?",
        "q.5.4-x1.why": "Comparing growth rates shows you why the same depth can mean different times in different places.",
        "q.5.4-x1.reasons": [
          "The same thickness formed in fewer years, so it must have grown more each year",
          "Fewer years means it grew less each year",
          "The rate depends only on the depth, so it is still 0.2 mm"
        ],
        "q.5.4-x2.ask": "Which one doesn't belong? Four pieces of evidence about past climates – each one differs from the others in its own way.",
        "q.5.4-x2.why": "Knowing what each kind of evidence tells us is how scientists put many clues together into a strong conclusion.",
        "q.5.4-x2.items": ["a boulder in Yosemite", "scratches on a rock surface", "fossils of cold-climate living things", "pollen in a peat core"],
        "q.5.4-x2.props": ["shows that the place was once colder than now", "was carried by a glacier and left behind", "is a mark left when rocks were dragged across", "is the remains of living things", "comes from living things that could only live in very cold places", "is taken out with an auger, keeping the layers in order"],
        "q.5.4-x3.ask": "A scientist takes a peat core but drops it, and the pieces get mixed up. The pollen in each piece is still fine. Can she still tell the ORDER in which the climate changed?",
        "q.5.4-x3.why": "Seeing why the order of layers matters helps you take samples carefully in any investigation over time.",
        "q.5.4-x3.options": ["Yes, she still knows the order for sure", "No, she cannot be sure of the order", "Yes, because the piece with more pollen is older"],
        "q.5.4-x3.reasons": [
          "Only the depth of each layer shows which is older; losing the order loses the time information",
          "Each pollen grain records the year it fell",
          "Older layers always have more pollen"
        ],
        "q.5.4-x3.observe": "She still knows which climate each piece shows (from the pollen), but not which came first. That is why the book stresses taking the core carefully and keeping it in the correct order.",
        "q.5.5-x1.ask": "Design fair tests with the plastic-bottle model of the greenhouse effect. Change only ONE thing each time. How many different tests can you think of?",
        "q.5.5-x1.why": "Keeping everything else the same is the only way to be sure that the gas in the bottle – not where the bottle stands – changed the temperature.",
        "q.5.5-x1.factors": ["the amount of carbon dioxide added to the bottle", "the amount of water (water vapour) in the bottle", "the amount of sunlight falling on the bottle"],
        "q.5.5-x1.outcomes": ["the temperature rise in the bottle after 40 minutes"],
        "q.5.5-x2.ask": "A bottle with extra carbon dioxide and a bottle of normal air are left side by side overnight in a dark, cool room. What are their temperatures the next morning?",
        "q.5.5-x2.why": "This prediction shows you that greenhouse gases do not make heat themselves – they only keep in heat that came from the Sun's energy.",
        "q.5.5-x2.options": ["The carbon dioxide bottle is much warmer", "The carbon dioxide bottle is much colder", "Almost the same, at room temperature"],
        "q.5.5-x2.reasons": [
          "Carbon dioxide makes heat by itself, so its bottle is always warmer",
          "With no energy from the Sun coming in, there is no extra heat to keep in; both bottles cool to room temperature",
          "Carbon dioxide soaks up heat, so it makes the bottle colder"
        ],
        "q.5.5-x2.observe": "Both bottles are at almost the same temperature as the room. Greenhouse gases do not produce heat; they only keep in some of the heat that comes from the Sun's energy. With no sunlight, the difference disappears.",
        "q.5.5-x3.ask": "Which one doesn't belong? Four gases in the story of the atmosphere – find a reason of its own for each gas.",
        "q.5.5-x3.why": "Knowing where each gas came from and what it does helps you see why the atmosphere changed – and why it is changing again now.",
        "q.5.5-x3.items": ["carbon dioxide", "oxygen", "nitrogen", "water vapour"],
        "q.5.5-x3.props": ["made up about 95% of the early atmosphere", "is given out in photosynthesis", "is the largest part (78%) of the air today", "condensed into rain and formed the first oceans", "is a greenhouse gas named in the lesson", "makes up more than 20% of the air today"]
      },
      vi: {}
    }
  });
})();
