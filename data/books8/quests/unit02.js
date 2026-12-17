// 🚀 Extension quests — Science 8, Unit 2 Properties of materials. Self-written; every fact comes from the
// stage's own learn / learnDetail / example. Science-thinking types: predict, odd, fair (MATH_QUESTS_GUIDE.md § Khoa học).
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  const near = function (a, b) { return Math.abs(a - b) < 1e-9; };
  const isInt = Number.isInteger;
  window.GAME_QUESTS.push({
    unit: 2,
    sections: {
      "2.1": [
        {
          id: "2.1-x1", type: "odd",
          ask: "Cái nào khác loại? Bốn chất lỏng trong phòng thí nghiệm — với mỗi chất, hãy tìm một lý do khiến chỉ nó khác ba chất còn lại.",
          why: "Xét từng chất lỏng theo nhiều tính chất (trong suốt, màu, cách tạo ra) giúp em nhận ra đâu là dung dịch thật sự.",
          items: ["nước muối", "sữa", "dung dịch copper sulfate", "nước đường"],
          props: [
            { id: "massinv", text: "là dung dịch dùng trong thí nghiệm «Hòa tan và khối lượng»", has: [0] },
            { id: "opaque", text: "đục, không nhìn xuyên qua được", has: [1] },
            { id: "blue", text: "có màu xanh lam nhưng vẫn trong suốt", has: [2] },
            { id: "sweet", text: "có vị ngọt", has: [3] },
            { id: "colourless", text: "không màu", has: [0, 3] },
            { id: "solution", text: "là một dung dịch", has: [0, 2, 3] }
          ],
          sample: { item: 1, prop: "opaque" }
        },
        {
          id: "2.1-x2", type: "whatif", base: 187.4, unitLabel: "g",
          ask: "Trong ví dụ mẫu, cốc + nước nặng 162.4 g, thêm 25.0 g muối thì cân chỉ 187.4 g. Nếu thay vào đó cho 40.0 g muối và khuấy đến khi tan hết, cân sẽ chỉ bao nhiêu gam?",
          why: "Dùng định luật bảo toàn khối lượng cho một số liệu mới là cách kiểm tra em hiểu thật, không chỉ nhớ đáp số.",
          answer: function () { return 202.4; },
          tol: 0.01,
          reasons: [
            "Khối lượng được bảo toàn: số chỉ = (cốc + nước) + khối lượng muối",
            "Muối tan thì biến mất nên cân vẫn chỉ 162.4 g",
            "Dung dịch bão hòa nên chỉ 25.0 g muối được tính vào khối lượng"
          ],
          reason: 0,
          sample: { guess: "202.4", reason: 0 }
        },
        {
          id: "2.1-x3", type: "predict",
          ask: "Cho vài tinh thể copper sulfate màu xanh vào một cốc nước và khuấy đến khi tan hết. Em dự đoán chất lỏng trong cốc trông thế nào?",
          why: "Phân biệt «trong suốt» với «không màu» giúp em nhận ra dung dịch đúng cách, kể cả dung dịch có màu.",
          options: ["Xanh lam và vẫn nhìn xuyên qua được", "Xanh lam và đục như sữa", "Không màu, vì chất tan đã biến mất"],
          answer: 0,
          reasons: [
            "Các hạt đã tan quá nhỏ để chặn ánh sáng, nên dung dịch trong suốt dù có màu",
            "Chất có màu khi tan luôn làm nước đục",
            "Hòa tan làm mất màu của chất tan"
          ],
          reason: 0,
          observe: "Được một dung dịch màu xanh lam mà vẫn nhìn xuyên qua được: mọi dung dịch đều trong suốt, nhưng trong suốt không có nghĩa là không màu.",
          sample: { option: 0, reason: 0 }
        }
      ],
      "2.2": [
        {
          id: "2.2-x1", type: "whatif", base: 30, unitLabel: "g",
          ask: "Ví dụ mẫu: ở 60 °C, 100 g nước hòa tan tối đa 40 g copper sulfate, nên 75 g nước hòa tan tối đa 30 g. Nếu dùng 150 g nước, vẫn ở 60 °C, thì hòa tan tối đa bao nhiêu gam?",
          why: "Nhận ra quan hệ tỉ lệ (gấp đôi nước thì gấp đôi chất tan) giúp em tính nhanh mà không cần làm lại từ đầu.",
          answer: function () { return 60; },
          tol: 0.01,
          reasons: [
            "150 g gấp đôi 75 g, cùng nhiệt độ nên hòa tan gấp đôi",
            "Độ tan là 40 g nên dù bao nhiêu nước cũng chỉ tan 40 g",
            "Nhiều nước hơn làm dung dịch loãng nên tan ít hơn"
          ],
          reason: 0,
          sample: { guess: "60", reason: 0 }
        },
        {
          id: "2.2-x2", type: "many", arity: 2, ordered: true,
          labels: ["nước (g)", "muối (g)"],
          ask: "Một cốc rỗng nặng 50 g. Em cho vào cốc nước và sodium chloride sao cho cân chỉ đúng 200 g, và toàn bộ muối tan hết ở 20 °C (độ tan 36 g trong 100 g nước). Tìm khối lượng nước và khối lượng muối. Tìm được bao nhiêu cách?",
          why: "Bài này nối hai ý của chương: khối lượng được bảo toàn khi hòa tan, và lượng chất tan có giới hạn (dung dịch bão hòa).",
          check: function (v) {
            const w = v[0], s = v[1];
            return w > 0 && s > 0 && near(50 + w + s, 200) && s <= 0.36 * w + 1e-9;
          },
          challenge: function (v) { return v[0] === 111 && v[1] === 39; },
          challengeText: "Thử thách ⭐: cả hai là số nguyên gam, và lượng muối nhiều nhất có thể.",
          sample: { values: ["140", "10"] }
        },
        {
          id: "2.2-x3", type: "predict",
          ask: "Một dung dịch đường bão hòa ở 80 °C được để nguội dần về 20 °C. Em dự đoán thấy gì trong cốc?",
          why: "Dùng số liệu độ tan ở hai nhiệt độ để dự đoán là cách em biến một bảng số thành hiểu biết về thế giới thật.",
          options: ["Không có gì thay đổi", "Dung dịch tự loãng ra", "Tinh thể đường xuất hiện"],
          answer: 2,
          reasons: [
            "Nước lạnh giữ được ít đường hơn nước nóng, nên phần đường dư tách ra",
            "Đường đã tan thì không bao giờ tách ra lại được",
            "Khi nguội, các hạt đường co nhỏ lại nên càng tan nhiều hơn"
          ],
          reason: 0,
          observe: "Tinh thể đường xuất hiện. 100 g nước giữ được 362 g đường ở 80 °C nhưng chỉ 204 g ở 20 °C, nên khi nguội có tới 158 g đường (cho mỗi 100 g nước) tách ra thành tinh thể.",
          sample: { option: 2, reason: 0 }
        }
      ],
      "2.3": [
        {
          id: "2.3-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với đường và nước. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Chỉ thay đổi biến độc lập, đo biến phụ thuộc và giữ nguyên mọi biến kiểm soát là cốt lõi của mọi kế hoạch thí nghiệm.",
          factors: [
            { id: "temp", text: "nhiệt độ nước" },
            { id: "vol", text: "thể tích nước" },
            { id: "stir", text: "khuấy hay để yên" }
          ],
          outcomes: [
            { id: "time", text: "thời gian để một thìa đường tan hết" },
            { id: "most", text: "khối lượng đường tan được đến khi bão hòa" }
          ],
          links: [
            { change: "temp", measure: "time", effect: "down" },
            { change: "temp", measure: "most", effect: "up" },
            { change: "vol", measure: "most", effect: "up" },
            { change: "stir", measure: "time", effect: "down" },
            { change: "stir", measure: "most", effect: "same" }
          ],
          sample: { change: "stir", measure: "most", keep: ["temp", "vol"], effect: "same" }
        },
        {
          id: "2.3-x2", type: "odd",
          ask: "Lan tìm hiểu: tốc độ khuấy ảnh hưởng thế nào đến thời gian đường tan hết. Cái nào khác loại? Tìm cho mỗi biến một lý do khiến chỉ nó khác ba biến còn lại.",
          why: "Gọi đúng tên từng loại biến trong một kế hoạch lạ là kỹ năng em cần cho mọi thí nghiệm tự thiết kế.",
          items: ["tốc độ khuấy", "thời gian đường tan hết", "nhiệt độ nước", "khối lượng đường"],
          props: [
            { id: "indep", text: "là biến độc lập: Lan chủ động thay đổi nó", has: [0] },
            { id: "dep", text: "là biến phụ thuộc: Lan đo nó và ghi kết quả", has: [1] },
            { id: "thermo", text: "được giữ nguyên nhờ đo bằng nhiệt kế", has: [2] },
            { id: "balance", text: "được giữ nguyên nhờ cân bằng cân", has: [3] },
            { id: "control", text: "là biến kiểm soát", has: [2, 3] }
          ],
          sample: { item: 1, prop: "dep" }
        },
        {
          id: "2.3-x3", type: "many", arity: 3, ordered: true,
          labels: ["thấp nhất (°C)", "cao nhất (°C)", "bước nhảy (°C)"],
          ask: "Lập kế hoạch nhiệt độ: chọn nhiệt độ thấp nhất, cao nhất (khoảng giá trị nằm trong 20–80 °C) và bước nhảy sao cho em thử đúng 6 nhiệt độ. Các số đều là số nguyên. Tìm được bao nhiêu cách?",
          why: "Chọn khoảng giá trị và bước nhảy hợp lý quyết định đồ thị kết quả có đủ điểm để thấy rõ quy luật hay không.",
          check: function (v) {
            const lo = v[0], hi = v[1], step = v[2];
            return [lo, hi, step].every(isInt) && lo >= 20 && hi <= 80 && step > 0 && lo < hi && hi - lo === 5 * step;
          },
          sample: { values: ["20", "70", "10"] }
        }
      ],
      "2.4": [
        {
          id: "2.4-x1", type: "predict",
          ask: "Chấm một chấm mực bút dạ permanent lên vạch bút chì của dải giấy sắc ký rồi treo vào cốc nước. Em dự đoán điều gì xảy ra với chấm mực?",
          why: "Dự đoán được khi nào sắc ký với nước không dùng được giúp em biết phải chọn dung môi khác.",
          options: ["Các màu tách ra như mực thường", "Chấm mực gần như đứng yên tại chỗ", "Chấm mực tan hết vào nước trong cốc"],
          answer: 1,
          reasons: [
            "Mực permanent không tan trong nước nên nước không mang nó đi",
            "Nước mang mọi loại mực đi lên như nhau",
            "Mực permanent là chất tinh khiết nên không di chuyển"
          ],
          reason: 0,
          observe: "Chấm mực hầu như không di chuyển: mực permanent không tan trong nước. Phải dùng dung môi khác, như cồn, thì các màu mới tách ra.",
          sample: { option: 1, reason: 0 }
        },
        {
          id: "2.4-x2", type: "odd",
          ask: "Bốn phẩm màu chạy trên cùng một tờ giấy sắc ký. Cái nào khác loại? Với mỗi phẩm màu, hãy tìm một lý do khiến chỉ nó khác ba phẩm còn lại.",
          why: "Đọc sắc ký đồ — đếm vết, so độ cao, tìm vết trùng — là cách nhà khoa học biết một màu gồm những chất nào.",
          items: ["phẩm đỏ: 1 vết ở 2.0 cm", "phẩm cam: 2 vết ở 2.0 cm và 4.5 cm", "phẩm vàng: 1 vết ở 4.5 cm", "phẩm nâu: 3 vết ở 2.0 cm, 4.5 cm và 6.0 cm"],
          props: [
            { id: "least", text: "là chất tinh khiết kém tan nhất (đi ngắn nhất)", has: [0] },
            { id: "redyel", text: "là hỗn hợp của đúng hai phẩm khác trên tờ giấy", has: [1] },
            { id: "purefar", text: "là chất tinh khiết đi xa hơn phẩm đỏ", has: [2] },
            { id: "unique", text: "chứa một chất không có trong phẩm nào khác", has: [3] },
            { id: "mixture", text: "là hỗn hợp", has: [1, 3] },
            { id: "has20", text: "có một vết ở 2.0 cm", has: [0, 1, 3] }
          ],
          sample: { item: 3, prop: "unique" }
        },
        {
          id: "2.4-x3", type: "whatif", base: 1,
          ask: "Ví dụ mẫu: màu nâu cho vết ở 1.8, 3.6 và 5.9 cm; các phẩm được phép cho vết đỏ 1.8 cm, vàng 3.6 cm, xanh lam 7.0 cm — có 1 chất không được phép. Nếu thay vào đó là một màu tím cho bốn vết ở 1.8, 3.6, 4.4 và 5.9 cm (cùng tờ giấy, cùng phẩm được phép), thì có bao nhiêu chất không được phép?",
          why: "So từng vết với mẫu chuẩn, thay vì chỉ đếm vết, là cách kiểm tra an toàn thực phẩm thật sự hoạt động.",
          answer: function () { return 2; },
          tol: 0.01,
          reasons: [
            "Chỉ vết 4.4 cm và 5.9 cm không trùng độ cao với phẩm được phép nào",
            "Màu tím có 4 vết nên cả 4 chất đều không được phép",
            "Chỉ vết cao nhất mới có thể là chất không được phép"
          ],
          reason: 0,
          sample: { guess: "2", reason: 0 }
        }
      ]
    },
    tr: {
      en: {
        "q.2.1-x1.ask": "Which one doesn't belong? Four liquids in the lab — for each one, find a reason that makes only it different from the other three.",
        "q.2.1-x1.why": "Looking at each liquid by several properties (transparent, colour, how it was made) helps you spot which ones are really solutions.",
        "q.2.1-x1.items": ["salt water", "milk", "copper sulfate solution", "sugar water"],
        "q.2.1-x1.props": ["is the solution made in the 'Dissolving and mass' investigation", "is opaque: you cannot see through it", "is blue but still transparent", "tastes sweet", "is colourless", "is a solution"],
        "q.2.1-x2.ask": "In the worked example, beaker + water was 162.4 g and adding 25.0 g of salt made the balance read 187.4 g. If you add 40.0 g of salt instead and stir until it has all dissolved, what will the balance read in grams?",
        "q.2.1-x2.why": "Using conservation of mass with new numbers checks that you really understand it, not just remember an answer.",
        "q.2.1-x2.reasons": [
          "Mass is conserved: reading = (beaker + water) + mass of salt",
          "Dissolved salt disappears, so the balance still reads 162.4 g",
          "The solution is saturated, so only 25.0 g of salt counts in the mass"
        ],
        "q.2.1-x3.ask": "A few blue copper sulfate crystals are put in a beaker of water and stirred until they have all dissolved. What do you predict the liquid will look like?",
        "q.2.1-x3.why": "Telling 'transparent' apart from 'colourless' lets you recognise a solution correctly, even a coloured one.",
        "q.2.1-x3.options": ["Blue, and you can still see through it", "Blue and cloudy like milk", "Colourless, because the solute has disappeared"],
        "q.2.1-x3.reasons": [
          "Dissolved particles are too small to block light, so the solution is transparent even though it is coloured",
          "A coloured substance always makes water cloudy when it dissolves",
          "Dissolving takes away the colour of the solute"
        ],
        "q.2.1-x3.observe": "You get a blue solution that you can still see through: every solution is transparent, but transparent does not mean colourless.",

        "q.2.2-x1.ask": "Worked example: at 60 °C, 100 g of water dissolves at most 40 g of copper sulfate, so 75 g of water dissolves at most 30 g. If you use 150 g of water, still at 60 °C, what is the greatest mass that dissolves?",
        "q.2.2-x1.why": "Seeing the proportion (twice the water, twice the solute) lets you work it out quickly without starting again.",
        "q.2.2-x1.reasons": [
          "150 g is twice 75 g and the temperature is the same, so twice as much dissolves",
          "The solubility is 40 g, so only 40 g dissolves however much water there is",
          "More water makes the solution dilute, so less dissolves"
        ],
        "q.2.2-x2.ask": "An empty beaker has a mass of 50 g. You put water and sodium chloride in it so the balance reads exactly 200 g, and all the salt dissolves at 20 °C (solubility 36 g per 100 g of water). Find the mass of water and the mass of salt. How many ways can you find?",
        "q.2.2-x2.why": "This joins two ideas of the unit: mass is conserved when something dissolves, and there is a limit to how much solute dissolves (a saturated solution).",
        "q.2.2-x2.labels": ["water (g)", "salt (g)"],
        "q.2.2-x2.challengeText": "Challenge ⭐: both are whole numbers of grams, and there is as much salt as possible.",
        "q.2.2-x3.ask": "A saturated sugar solution at 80 °C is left to cool slowly to 20 °C. What do you predict you will see in the beaker?",
        "q.2.2-x3.why": "Using solubility data at two temperatures to predict turns a table of numbers into an understanding of the real world.",
        "q.2.2-x3.options": ["Nothing changes", "The solution becomes dilute by itself", "Sugar crystals appear"],
        "q.2.2-x3.reasons": [
          "Cold water can hold less sugar than hot water, so the extra sugar comes out",
          "Sugar that has dissolved can never come out again",
          "As it cools the sugar particles shrink, so even more dissolves"
        ],
        "q.2.2-x3.observe": "Sugar crystals appear. 100 g of water holds 362 g of sugar at 80 °C but only 204 g at 20 °C, so on cooling up to 158 g of sugar (for each 100 g of water) comes out as crystals.",

        "q.2.3-x1.ask": "Design fair tests with sugar and water. How many different tests can you think of?",
        "q.2.3-x1.why": "Changing only the independent variable, measuring the dependent variable and keeping every control variable the same is the heart of every plan.",
        "q.2.3-x1.factors": ["water temperature", "volume of water", "stirring or leaving it still"],
        "q.2.3-x1.outcomes": ["time for a spatula of sugar to dissolve", "mass of sugar that dissolves before it is saturated"],
        "q.2.3-x2.ask": "Lan investigates how stirring speed affects the time sugar takes to dissolve. Which one doesn't belong? For each variable, find a reason that makes only it different from the other three.",
        "q.2.3-x2.why": "Naming each kind of variable in an unfamiliar plan is a skill you need for every investigation you design yourself.",
        "q.2.3-x2.items": ["stirring speed", "time for the sugar to dissolve", "water temperature", "mass of sugar"],
        "q.2.3-x2.props": ["is the independent variable: Lan changes it on purpose", "is the dependent variable: Lan measures it and records the results", "is kept the same by measuring it with a thermometer", "is kept the same by weighing it on a balance", "is a control variable"],
        "q.2.3-x3.ask": "Plan the temperatures: choose the lowest and highest temperature (the range must be within 20–80 °C) and an interval so that you test exactly 6 temperatures. All numbers are whole numbers. How many ways can you find?",
        "q.2.3-x3.why": "A sensible range and interval decide whether your results graph has enough points to show the pattern clearly.",
        "q.2.3-x3.labels": ["lowest (°C)", "highest (°C)", "interval (°C)"],

        "q.2.4-x1.ask": "A spot of permanent marker ink is put on the pencil line of a chromatography strip, and the strip is hung in a beaker of water. What do you predict happens to the ink spot?",
        "q.2.4-x1.why": "Predicting when chromatography with water will not work tells you when to choose a different solvent.",
        "q.2.4-x1.options": ["The colours separate like ordinary ink", "The ink spot stays more or less where it is", "The ink spot all dissolves into the water in the beaker"],
        "q.2.4-x1.reasons": [
          "Permanent ink is not soluble in water, so the water does not carry it",
          "Water carries every kind of ink up the paper in the same way",
          "Permanent ink is a pure substance, so it does not move"
        ],
        "q.2.4-x1.observe": "The ink spot hardly moves: permanent ink is not soluble in water. A different solvent, such as alcohol, is needed before the colours separate.",
        "q.2.4-x2.ask": "Four food dyes are run on the same sheet of chromatography paper. Which one doesn't belong? For each dye, find a reason that makes only it different from the other three.",
        "q.2.4-x2.why": "Reading a chromatogram — counting spots, comparing heights, finding matching spots — is how scientists find out which substances a colour contains.",
        "q.2.4-x2.items": ["red dye: 1 spot at 2.0 cm", "orange dye: 2 spots at 2.0 cm and 4.5 cm", "yellow dye: 1 spot at 4.5 cm", "brown dye: 3 spots at 2.0 cm, 4.5 cm and 6.0 cm"],
        "q.2.4-x2.props": ["is the least soluble pure substance (travels the shortest distance)", "is a mixture of exactly two other dyes on the sheet", "is a pure substance that travels further than the red dye", "contains a substance that is in no other dye", "is a mixture", "has a spot at 2.0 cm"],
        "q.2.4-x3.ask": "Worked example: the brown gave spots at 1.8, 3.6 and 5.9 cm; the permitted dyes gave red 1.8 cm, yellow 3.6 cm, blue 7.0 cm — 1 substance was not permitted. If instead a purple colouring gives four spots at 1.8, 3.6, 4.4 and 5.9 cm (same sheet, same permitted dyes), how many substances are not permitted?",
        "q.2.4-x3.why": "Matching every spot with a standard, not just counting spots, is how real food safety checks work.",
        "q.2.4-x3.reasons": [
          "Only the 4.4 cm and 5.9 cm spots match the height of no permitted dye",
          "The purple has 4 spots, so all 4 substances are not permitted",
          "Only the highest spot can be a substance that is not permitted"
        ]
      },
      vi: {}
    }
  });
})();
