// 🚀 Extension quests — Science 8, Unit 8 Chemical reactions. Self-written; every fact comes from the stage's own
// `learn` / `learnDetail` / `example`. Science-thinking types: odd, fair, predict (+ whatif with the example's own
// numbers). See MATH_QUESTS_GUIDE.md § Science. Decimals use a point, as in the book.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  window.GAME_QUESTS.push({
    unit: 8,
    sections: {
      "8.1": [
        {
          id: "8.1-x1", type: "odd",
          ask: "Cái nào khác loại? Bốn phản ứng tỏa nhiệt — tìm cho mỗi phản ứng một lý do khiến chỉ nó khác ba phản ứng còn lại.",
          why: "So sánh chất phản ứng và sản phẩm của nhiều phản ứng tỏa nhiệt giúp em nhận ra phản ứng nào là phản ứng oxi hóa.",
          items: ["than (carbon) cháy", "dải magnesium cháy", "hydrogen cháy trong chai «tên lửa»", "potassium thả vào nước"],
          props: [
            { id: "co2", text: "sản phẩm là carbon dioxide", has: [0] },
            { id: "white", text: "sản phẩm là bột trắng magnesium oxide", has: [1] },
            { id: "water", text: "sản phẩm duy nhất là nước", has: [2] },
            { id: "hydrox", text: "một sản phẩm là hydroxide của kim loại", has: [3] },
            { id: "oxy", text: "chất phản ứng kết hợp với khí oxygen", has: [0, 1, 2] },
            { id: "exo", text: "giải phóng nhiệt năng ra môi trường", has: [0, 1, 2, 3] },
            { id: "metal", text: "có một kim loại trong số chất phản ứng", has: [1, 3] }
          ],
          sample: { item: 3, prop: "hydrox" }
        },
        {
          id: "8.1-x2", type: "predict",
          ask: "Chai nhựa chứa hỗn hợp hydrogen và không khí treo trên sợi dây, nhưng máy tạo tia lửa bị hỏng nên không có tia lửa. Chờ năm phút, điều gì xảy ra?",
          why: "Hiểu vì sao phản ứng cần một chút năng lượng để bắt đầu giúp em giải thích tam giác lửa và cách dập lửa.",
          options: ["Chai tự lao đi sau vài phút", "Hầu như không có gì xảy ra", "Chai nóng dần lên rồi nổ"],
          answer: 1,
          reasons: [
            "Hydrogen và oxygen tự phản ứng dần dần khi để lâu",
            "Phản ứng cần năng lượng (nhiệt từ tia lửa) để bắt đầu; thiếu cạnh «nhiệt» của tam giác lửa",
            "Hydrogen nhẹ nên sẽ đẩy chai bay lên"
          ],
          reason: 1,
          observe: "Không có gì xảy ra: nhiên liệu (hydrogen) và oxygen đều có, nhưng thiếu nhiệt để khởi động phản ứng. Tia lửa nóng chỉ cung cấp năng lượng ban đầu; sau đó chính phản ứng giải phóng rất nhiều năng lượng.",
          sample: { option: 1, reason: 1 }
        },
        {
          id: "8.1-x3", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với magnesium và hydrochloric acid loãng trong ống nghiệm, đo độ tăng nhiệt độ. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Biết thay đổi gì, giữ nguyên gì và đo gì là cốt lõi của việc lập kế hoạch và thí nghiệm thăm dò trong chặng này.",
          factors: [
            { id: "len", text: "chiều dài dải magnesium (dài gấp đôi)" },
            { id: "metal", text: "loại kim loại (mạt sắt thay cho magnesium)" },
            { id: "vol", text: "thể tích acid (luôn 10 cm³)" },
            { id: "tube", text: "loại ống nghiệm" }
          ],
          outcomes: [
            { id: "rise", text: "độ tăng nhiệt độ (°C)" }
          ],
          links: [
            { change: "len", measure: "rise", effect: "up" },
            { change: "metal", measure: "rise", effect: "down" }
          ],
          sample: { change: "len", measure: "rise", keep: ["metal", "vol", "tube"], effect: "up" }
        }
      ],
      "8.2": [
        {
          id: "8.2-x1", type: "predict",
          ask: "Em trộn bột citric acid khô với bột sodium hydrogencarbonate khô trong một cốc khô, không có nước, rồi cắm nhiệt kế vào. Điều gì xảy ra?",
          why: "Hiểu vì sao kẹo sherbet chỉ sủi bọt và mát khi vào miệng giúp em biết điều kiện để các chất gặp nhau và phản ứng.",
          options: ["Sủi bọt mạnh và lạnh đi", "Nóng lên rõ rệt", "Hầu như không có gì thay đổi"],
          answer: 2,
          reasons: [
            "Hai chất rắn khô khó gặp nhau; cần nước để hòa tan chúng thì mới phản ứng",
            "Acid luôn phản ứng ngay khi chạm vào bất kì chất nào",
            "Phản ứng thu nhiệt nào cũng xảy ra tự nhiên ở nhiệt độ phòng"
          ],
          reason: 0,
          observe: "Hầu như không có gì xảy ra. Khi nhỏ nước vào (hoặc khi gặp nước bọt), hai chất tan ra, phản ứng, sủi bọt carbon dioxide và lấy nhiệt từ môi trường nên nhiệt độ giảm.",
          sample: { option: 2, reason: 0 }
        },
        {
          id: "8.2-x2", type: "odd",
          ask: "Cái nào khác loại? Năm sự biến đổi — tìm cho mỗi cái một lý do khiến chỉ nó khác những cái còn lại.",
          why: "Phân biệt phản ứng với quá trình, tỏa nhiệt với thu nhiệt là kỹ năng chính của chặng này.",
          items: ["nước đá tan", "potassium chloride tan trong nước", "citric acid + sodium hydrogencarbonate", "calcium oxide + nước trong lon tự làm nóng", "cốc nước sôi nguội dần"],
          props: [
            { id: "state", text: "là sự chuyển thể (rắn → lỏng)", has: [0] },
            { id: "soln", text: "tạo ra một dung dịch, không có chất mới", has: [1] },
            { id: "endor", text: "là phản ứng hóa học thu nhiệt", has: [2] },
            { id: "exor", text: "là phản ứng hóa học tỏa nhiệt", has: [3] },
            { id: "cool", text: "nóng sẵn rồi tỏa nhiệt ra, không có chất mới", has: [4] },
            { id: "exo", text: "làm môi trường xung quanh ấm lên", has: [3, 4] },
            { id: "new", text: "tạo ra chất mới", has: [2, 3] }
          ],
          sample: { item: 0, prop: "state" }
        },
        {
          id: "8.2-x3", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng: hòa tan potassium chloride vào nước trong cốc xốp và đo nhiệt độ giảm bao nhiêu. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Lập kế hoạch đúng giúp em so sánh các quá trình thu nhiệt một cách đáng tin, như trong thí nghiệm «Thu nhiệt hay tỏa nhiệt?».",
          factors: [
            { id: "spat", text: "số thìa potassium chloride (6 thìa thay vì 3)" },
            { id: "vol", text: "thể tích nước (50 cm³ thay vì 25 cm³)" },
            { id: "stir", text: "khuấy bằng đũa đến khi tan hết" },
            { id: "cup", text: "loại cốc (luôn cốc xốp)" }
          ],
          outcomes: [
            { id: "fall", text: "nhiệt độ giảm bao nhiêu (°C)" }
          ],
          links: [
            { change: "spat", measure: "fall", effect: "up" },
            { change: "vol", measure: "fall", effect: "down" }
          ],
          sample: { change: "spat", measure: "fall", keep: ["vol", "stir", "cup"], effect: "up" }
        }
      ],
      "8.3": [
        {
          id: "8.3-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với đinh sắt mới cùng loại, để hai tuần rồi xem lượng gỉ. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Bỏ đi từng điều kiện một là cách các nhà khoa học tìm ra gỉ sắt cần những gì, và chọn cách chống gỉ.",
          factors: [
            { id: "water", text: "bỏ hết nước (không khí khô)" },
            { id: "air", text: "ngăn không khí (nước đun sôi, phủ dầu)" },
            { id: "paint", text: "sơn kín chiếc đinh" },
            { id: "nail", text: "dùng đinh mới cùng một loại" }
          ],
          outcomes: [
            { id: "rust", text: "lượng gỉ sau hai tuần" }
          ],
          links: [
            { change: "water", measure: "rust", effect: "down" },
            { change: "air", measure: "rust", effect: "down" },
            { change: "paint", measure: "rust", effect: "down" }
          ],
          sample: { change: "paint", measure: "rust", keep: ["water", "air", "nail"], effect: "down" }
        },
        {
          id: "8.3-x2", type: "predict",
          ask: "Thầy giáo gắp một mẩu calcium ra khỏi lọ dầu, cắt đôi cho thấy mặt cắt sáng bóng, rồi để mẩu đó trên tấm lót trong không khí 10 phút. Mặt cắt sẽ thế nào?",
          why: "Hiểu vì sao mặt cắt xỉn đi giúp em giải thích vì sao các kim loại rất hoạt động phải ngâm trong dầu.",
          options: ["Vẫn sáng bóng như lúc mới cắt", "Xỉn màu đi", "Chảy lỏng ra"],
          answer: 1,
          reasons: [
            "Kim loại phản ứng với oxygen trong không khí, phủ một lớp oxide",
            "Bụi trong không khí bám lên làm bẩn mặt cắt",
            "Dầu còn dính trên mặt cắt khô đi và đổi màu"
          ],
          reason: 0,
          observe: "Mặt cắt nhanh chóng xỉn đi: calcium phản ứng với oxygen trong không khí, tạo lớp oxide của kim loại phủ lên bề mặt. Vì thế các kim loại này được ngâm trong dầu.",
          sample: { option: 1, reason: 0 }
        },
        {
          id: "8.3-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn kim loại — tìm cho mỗi kim loại một lý do khiến chỉ nó khác ba kim loại còn lại.",
          why: "So sánh cách các kim loại phản ứng với oxygen là bước đầu để xếp chúng theo khả năng phản ứng.",
          items: ["vàng", "sodium", "sắt (iron)", "magnesium"],
          props: [
            { id: "inert", text: "trơ: không phản ứng với oxygen", has: [0] },
            { id: "oil", text: "phải ngâm trong dầu", has: [1] },
            { id: "rust", text: "bị gỉ trong không khí ẩm", has: [2] },
            { id: "flare", text: "cháy sáng trắng chói khi nung trong lửa Bunsen", has: [3] },
            { id: "ox", text: "phản ứng với oxygen tạo oxide kim loại", has: [1, 2, 3] },
            { id: "metal", text: "là kim loại", has: [0, 1, 2, 3] }
          ],
          sample: { item: 0, prop: "inert" }
        }
      ],
      "8.4": [
        {
          id: "8.4-x1", type: "whatif", base: 24, unitLabel: "×",
          ask: "Ở ví dụ, calcium tạo 36 cm³ khí trong 2 phút, magnesium tạo 1.5 cm³ khí trong 2 phút: calcium nhanh gấp 24 lần. Nếu cho magnesium vào nước nóng và nó tạo 4.5 cm³ khí trong 2 phút (calcium vẫn như cũ), calcium nhanh gấp bao nhiêu lần?",
          why: "Dự đoán bằng con số giúp em hiểu tốc độ tạo khí là cách so sánh khả năng phản ứng, và nước nóng giúp kim loại phản ứng nhanh hơn.",
          answer: function () { return 8; },
          tol: 0.01,
          reasons: [
            "Vẫn 24 lần, vì vẫn là hai kim loại ấy",
            "Magnesium nhanh gấp 3 lần trước, calcium không đổi, nên tỉ số giảm còn 24 ÷ 3",
            "Nước nóng làm tỉ số tăng gấp 3 thành 72"
          ],
          reason: 1,
          sample: { guess: "8", reason: 1 }
        },
        {
          id: "8.4-x2", type: "predict",
          ask: "Một mẩu magnesium cũ, xỉn màu thả vào nước lạnh hầu như không thấy bọt khí. Bạn em lấy một mẩu giống hệt, chà sạch bằng giấy nhám rồi thả vào nước lạnh như thế. Điều gì xảy ra?",
          why: "Hiểu vai trò của lớp oxide giúp em làm thí nghiệm kim loại với nước đúng cách và tin vào kết quả.",
          options: ["Y hệt mẩu cũ, không có gì khác", "Có bọt khí nhiều hơn mẩu cũ", "Mẩu magnesium tan biến ngay lập tức"],
          answer: 1,
          reasons: [
            "Giấy nhám làm magnesium nóng lên",
            "Chà sạch lớp oxide nên magnesium tiếp xúc trực tiếp với nước",
            "Giấy nhám để lại bụi acid trên kim loại"
          ],
          reason: 1,
          observe: "Mẩu đã chà sạch cho nhiều bọt khí hơn (dù magnesium vẫn phản ứng chậm với nước lạnh). Lớp oxide do phản ứng với không khí đã che kim loại khỏi nước; giấy nhám bỏ lớp này đi.",
          sample: { option: 1, reason: 1 }
        },
        {
          id: "8.4-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn kim loại với nước — tìm cho mỗi kim loại một lý do khiến chỉ nó khác ba kim loại còn lại.",
          why: "Biết mỗi kim loại phản ứng với nước ra sao giúp em sắp xếp chúng theo khả năng phản ứng ở chặng sau.",
          items: ["sodium", "calcium", "magnesium", "vàng"],
          props: [
            { id: "vig", text: "phản ứng với nước quá mãnh liệt nên không làm trong lớp", has: [0] },
            { id: "funnel", text: "đặt ở đáy cốc nước, úp phễu lên để thu khí", has: [1] },
            { id: "steam", text: "phản ứng với hơi nước nóng nhanh hơn với nước", has: [2] },
            { id: "none", text: "hoàn toàn không phản ứng với nước", has: [3] },
            { id: "h2", text: "tạo ra khí hydrogen với nước hoặc hơi nước", has: [0, 1, 2] },
            { id: "oil", text: "phải ngâm trong dầu", has: [0, 1] }
          ],
          sample: { item: 3, prop: "none" }
        }
      ],
      "8.5": [
        {
          id: "8.5-x1", type: "odd",
          ask: "Cái nào khác loại? Bốn chất trong phản ứng magnesium + hydrochloric acid loãng — tìm cho mỗi chất một lý do khiến chỉ nó khác.",
          why: "Gọi đúng vai trò của từng chất (chất phản ứng, sản phẩm, muối, khí) giúp em viết phương trình chữ cho mọi kim loại với acid.",
          items: ["magnesium chloride", "hydrogen", "hydrochloric acid", "magnesium"],
          props: [
            { id: "salt", text: "là một muối", has: [0] },
            { id: "gas", text: "là chất khí, thoát ra thành bọt", has: [1] },
            { id: "acid", text: "là acid", has: [2] },
            { id: "metal", text: "là kim loại", has: [3] },
            { id: "prod", text: "là sản phẩm", has: [0, 1] },
            { id: "reac", text: "là chất phản ứng", has: [2, 3] }
          ],
          sample: { item: 0, prop: "salt" }
        },
        {
          id: "8.5-x2", type: "whatif", base: 8, unitLabel: "°C",
          ask: "Ở ví dụ, độ tăng trung bình là 8.0 °C (Lan 7.5 °C, Hà 8.5 °C; lần dùng 20 cm³ acid bị loại). Lan làm lại thêm một lần với 0.2 g bột zinc và 10 cm³ acid: 20.0 °C → 28.9 °C. Độ tăng trung bình mới là bao nhiêu?",
          why: "Biết kết quả nào được gộp và tính trung bình đúng giúp kết luận về khả năng phản ứng của kim loại đáng tin hơn.",
          answer: function () { return 8.3; },
          tol: 0.01,
          reasons: [
            "Gộp cả bốn lần, kể cả lần dùng 20 cm³ acid",
            "Lần mới cùng điều kiện nên được gộp: cộng ba độ tăng rồi chia 3",
            "Chỉ lấy lần mới nhất vì nó chính xác nhất"
          ],
          reason: 1,
          sample: { guess: "8.3", reason: 1 }
        },
        {
          id: "8.5-x3", type: "predict",
          ask: "Zinc phản ứng với hydrochloric acid loãng. Sau phản ứng, muối nào có trong ống nghiệm?",
          why: "Biết cách gọi tên muối giúp em viết phương trình chữ cho bất kì kim loại nào với acid.",
          options: ["Zinc oxide", "Sodium chloride (muối ăn)", "Zinc chloride"],
          answer: 2,
          reasons: [
            "Kim loại phản ứng với chất nào cũng tạo ra oxide",
            "Tên muối gồm tên kim loại và phần «chloride» lấy từ hydrochloric acid",
            "Trong hóa học, «muối» luôn là muối ăn"
          ],
          reason: 1,
          observe: "Muối tạo thành là zinc chloride: zinc + hydrochloric acid → zinc chloride + hydrogen. Theo quy luật kim loại + acid → muối + hydrogen.",
          sample: { option: 2, reason: 1 }
        }
      ]
    },
    tr: {
      en: {
        "q.8.1-x1.ask": "Odd one out! Four exothermic reactions — find a reason for each one that makes only it different from the other three.",
        "q.8.1-x1.why": "Comparing the reactants and products of several exothermic reactions helps you spot which ones are oxidation reactions.",
        "q.8.1-x1.items": ["charcoal (carbon) burning", "magnesium ribbon burning", "hydrogen burning in the ‘rocket’ bottle", "potassium put in water"],
        "q.8.1-x1.props": ["the product is carbon dioxide", "the product is a white powder, magnesium oxide", "the only product is water", "one product is a metal hydroxide", "the reactant combines with oxygen gas", "gives out thermal energy to the surroundings", "a metal is one of the reactants"],
        "q.8.1-x2.ask": "A plastic bottle holding hydrogen and air hangs on a string, but the spark generator is broken, so there is no spark. You wait five minutes. What happens?",
        "q.8.1-x2.why": "Seeing that a reaction needs a little energy to get started helps you explain the fire triangle and how fires are put out.",
        "q.8.1-x2.options": ["The bottle shoots off by itself after a few minutes", "Almost nothing happens", "The bottle slowly gets hot and then explodes"],
        "q.8.1-x2.reasons": [
          "Hydrogen and oxygen slowly react by themselves if left long enough",
          "The reaction needs energy (heat from the spark) to start; the ‘heat’ side of the fire triangle is missing",
          "Hydrogen is light, so it will lift the bottle"
        ],
        "q.8.1-x2.observe": "Nothing happens: the fuel (hydrogen) and the oxygen are both there, but there is no heat to start the reaction. The hot spark only gives the starting energy; after that the reaction itself releases a lot of energy.",
        "q.8.1-x3.ask": "Design fair tests with magnesium and dilute hydrochloric acid in a test tube, measuring the temperature rise. How many different tests can you think of?",
        "q.8.1-x3.why": "Knowing what to change, what to keep the same and what to measure is the heart of planning and preliminary work in this topic.",
        "q.8.1-x3.factors": ["length of magnesium ribbon (twice as long)", "type of metal (iron filings instead of magnesium)", "volume of acid (always 10 cm³)", "type of test tube"],
        "q.8.1-x3.outcomes": ["temperature rise (°C)"],
        "q.8.2-x1.ask": "You mix dry citric acid powder with dry sodium hydrogencarbonate powder in a dry beaker, with no water, and put a thermometer in. What happens?",
        "q.8.2-x1.why": "Understanding why sherbet only fizzes and feels cool in your mouth shows you what substances need in order to meet and react.",
        "q.8.2-x1.options": ["It fizzes strongly and gets cold", "It gets clearly warmer", "Almost nothing changes"],
        "q.8.2-x1.reasons": [
          "Two dry solids hardly meet; they need water to dissolve them before they can react",
          "An acid always reacts as soon as it touches any substance",
          "Every endothermic reaction happens by itself at room temperature"
        ],
        "q.8.2-x1.observe": "Almost nothing happens. When water is added (or saliva in your mouth), the two substances dissolve, react, fizz with carbon dioxide and take heat from the surroundings, so the temperature falls.",
        "q.8.2-x2.ask": "Odd one out! Five changes — find a reason for each one that makes only it different from the others.",
        "q.8.2-x2.why": "Telling reactions from processes, and exothermic from endothermic, is the main skill of this topic.",
        "q.8.2-x2.items": ["ice melting", "potassium chloride dissolving in water", "citric acid + sodium hydrogencarbonate", "calcium oxide + water in a self-heating can", "a beaker of boiled water cooling down"],
        "q.8.2-x2.props": ["is a change of state (solid → liquid)", "makes a solution, no new substance", "is an endothermic chemical reaction", "is an exothermic chemical reaction", "is already hot and gives heat out, no new substance", "makes the surroundings warmer", "makes new substances"],
        "q.8.2-x3.ask": "Design fair tests: dissolve potassium chloride in water in a polystyrene cup and measure how far the temperature falls. How many different tests can you think of?",
        "q.8.2-x3.why": "Good planning lets you compare endothermic processes reliably, as in the ‘Endothermic or exothermic?’ experiment.",
        "q.8.2-x3.factors": ["number of spatulas of potassium chloride (6 instead of 3)", "volume of water (50 cm³ instead of 25 cm³)", "stirring with a rod until it all dissolves", "type of cup (always polystyrene)"],
        "q.8.2-x3.outcomes": ["how far the temperature falls (°C)"],
        "q.8.3-x1.ask": "Design fair tests with new iron nails of the same type, left for two weeks, then look at how much rust forms. How many different tests can you think of?",
        "q.8.3-x1.why": "Taking away one condition at a time is how scientists found what rusting needs, and how to choose a way to stop it.",
        "q.8.3-x1.factors": ["remove all water (dry air)", "keep air out (boiled water, oil layer)", "paint the nail all over", "use new nails of one type"],
        "q.8.3-x1.outcomes": ["amount of rust after two weeks"],
        "q.8.3-x2.ask": "The teacher takes a piece of calcium out of its oil, cuts it to show a shiny surface, then leaves it on a mat in the air for 10 minutes. What will the cut surface look like?",
        "q.8.3-x2.why": "Explaining why the cut surface goes dull tells you why very reactive metals must be stored under oil.",
        "q.8.3-x2.options": ["Still as shiny as when it was cut", "Dull", "Melted into a liquid"],
        "q.8.3-x2.reasons": [
          "The metal reacts with oxygen in the air and gets a coat of oxide",
          "Dust from the air settles and makes it dirty",
          "The oil left on the surface dries and changes colour"
        ],
        "q.8.3-x2.observe": "The cut surface soon goes dull: calcium reacts with oxygen in the air, and a layer of the metal oxide covers the surface. That is why these metals are kept under oil.",
        "q.8.3-x3.ask": "Odd one out! Four metals — find a reason for each one that makes only it different from the other three.",
        "q.8.3-x3.why": "Comparing how metals react with oxygen is the first step to putting them in order of reactivity.",
        "q.8.3-x3.items": ["gold", "sodium", "iron", "magnesium"],
        "q.8.3-x3.props": ["inert: does not react with oxygen", "must be kept under oil", "rusts in damp air", "burns with a dazzling white light in a Bunsen flame", "reacts with oxygen to make a metal oxide", "is a metal"],
        "q.8.4-x1.ask": "In the example, calcium makes 36 cm³ of gas in 2 minutes and magnesium makes 1.5 cm³ in 2 minutes: calcium is 24 times faster. If magnesium is put in hot water and makes 4.5 cm³ of gas in 2 minutes (calcium stays the same), how many times faster is calcium now?",
        "q.8.4-x1.why": "Predicting with numbers shows you that the rate of gas production compares reactivity, and that hot water helps a metal react faster.",
        "q.8.4-x1.reasons": [
          "Still 24 times, because they are the same two metals",
          "Magnesium is now 3 times faster and calcium has not changed, so the ratio drops to 24 ÷ 3",
          "Hot water makes the ratio 3 times bigger, so 72"
        ],
        "q.8.4-x2.ask": "An old, dull piece of magnesium in cold water gives almost no bubbles. Your friend takes an identical piece, rubs it clean with sandpaper and puts it in the same cold water. What happens?",
        "q.8.4-x2.why": "Understanding the oxide layer helps you do metal-and-water experiments properly and trust the results.",
        "q.8.4-x2.options": ["Exactly the same as the old piece", "More bubbles than the old piece", "The magnesium disappears at once"],
        "q.8.4-x2.reasons": [
          "Sandpaper makes the magnesium hot",
          "Rubbing removes the oxide layer, so the magnesium touches the water directly",
          "Sandpaper leaves acid dust on the metal"
        ],
        "q.8.4-x2.observe": "The cleaned piece gives more bubbles (though magnesium still reacts only slowly with cold water). The oxide layer from the air was shielding the metal from the water; the sandpaper removed it.",
        "q.8.4-x3.ask": "Odd one out! Four metals and water — find a reason for each one that makes only it different from the other three.",
        "q.8.4-x3.why": "Knowing how each metal behaves with water helps you put them in order of reactivity in the next topic.",
        "q.8.4-x3.items": ["sodium", "calcium", "magnesium", "gold"],
        "q.8.4-x3.props": ["reacts too vigorously with water to try in class", "is put at the bottom of a beaker of water under an upturned funnel to collect the gas", "reacts faster with steam than with water", "does not react with water at all", "makes hydrogen gas with water or steam", "must be kept under oil"],
        "q.8.5-x1.ask": "Odd one out! Four substances in the reaction of magnesium with dilute hydrochloric acid — find a reason for each that makes only it different.",
        "q.8.5-x1.why": "Naming the job of each substance (reactant, product, salt, gas) helps you write word equations for any metal with any acid.",
        "q.8.5-x1.items": ["magnesium chloride", "hydrogen", "hydrochloric acid", "magnesium"],
        "q.8.5-x1.props": ["is a salt", "is a gas that escapes as bubbles", "is an acid", "is a metal", "is a product", "is a reactant"],
        "q.8.5-x2.ask": "In the example the mean rise is 8.0 °C (Lan 7.5 °C, Ha 8.5 °C; the run with 20 cm³ of acid is left out). Lan does one more run with 0.2 g of zinc powder and 10 cm³ of acid: 20.0 °C → 28.9 °C. What is the new mean rise?",
        "q.8.5-x2.why": "Knowing which results may be combined, and averaging them properly, makes conclusions about metal reactivity more reliable.",
        "q.8.5-x2.reasons": [
          "Combine all four runs, including the one with 20 cm³ of acid",
          "The new run has the same conditions, so it is included: add the three rises and divide by 3",
          "Use only the newest run because it is the most accurate"
        ],
        "q.8.5-x3.ask": "Zinc reacts with dilute hydrochloric acid. Which salt is in the test tube afterwards?",
        "q.8.5-x3.why": "Knowing how salts are named lets you write the word equation for any metal with an acid.",
        "q.8.5-x3.options": ["Zinc oxide", "Sodium chloride (table salt)", "Zinc chloride"],
        "q.8.5-x3.reasons": [
          "A metal makes an oxide whatever it reacts with",
          "The salt's name is the metal's name plus ‘chloride’, which comes from hydrochloric acid",
          "In chemistry a ‘salt’ is always table salt"
        ],
        "q.8.5-x3.observe": "The salt formed is zinc chloride: zinc + hydrochloric acid → zinc chloride + hydrogen. It follows the pattern metal + acid → salt + hydrogen."
      },
      vi: {}
    }
  });
})();
