// 🚀 Extension quests — Science 8, Unit 1 Respiration. Self-written; every fact comes from the stage's own learn /
// learnDetail / example. Science-thinking types: odd, fair, predict (see MATH_QUESTS_GUIDE.md § Khoa học).
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  const isInt = Number.isInteger;
  window.GAME_QUESTS.push({
    unit: 1,
    sections: {
      "1.1": [
        {
          id: "1.1-x1", type: "odd",
          ask: "Cái nào khác loại? Năm bộ phận trên đường đi của không khí — với mỗi bộ phận, hãy tìm một lý do khiến chỉ nó khác các bộ phận còn lại.",
          why: "Gắn mỗi bộ phận với đặc điểm riêng của nó giúp em đọc đúng sơ đồ hệ hô hấp, kể cả khi sơ đồ trong bài kiểm tra vẽ khác sách.",
          items: ["thanh quản", "khí quản", "phế quản", "tiểu phế quản", "túi khí"],
          props: [
            { id: "voice", text: "chứa dây thanh âm, rung lên thì phát ra âm thanh", has: [0] },
            { id: "one", text: "chỉ có một ống duy nhất, nối mũi và miệng với hai lá phổi", has: [1] },
            { id: "two", text: "có đúng hai cái, mỗi cái đi vào một lá phổi", has: [2] },
            { id: "many", text: "là những ống nhỏ phân nhánh rất nhiều, tận cùng là túi khí", has: [3] },
            { id: "end", text: "là chỗ tận cùng, nơi oxygen đi vào máu", has: [4] },
            { id: "tube", text: "là một ống dẫn không khí", has: [1, 2, 3] },
            { id: "air", text: "là nơi không khí đi qua hoặc đi tới khi em hít vào", has: [0, 1, 2, 3, 4] }
          ],
          sample: { item: 4, prop: "end" }
        },
        {
          id: "1.1-x2", type: "predict",
          ask: "Em đặt đầu ngón tay lên thanh quản, ngậm môi và ngân một âm trầm, rồi chuyển sang ngân một âm thật cao. Em dự đoán ngón tay sẽ cảm thấy gì?",
          why: "Tự cảm nhận dây thanh âm thay đổi giúp em hiểu thanh quản không chỉ là ống dẫn khí, và chuẩn bị cho phần âm thanh ở môn Vật lí.",
          options: ["Thanh quản đứng yên hoàn toàn", "Thanh quản rung và có thay đổi khi đổi âm", "Chỉ thấy rung ở môi, không phải ở cổ"],
          answer: 1,
          reasons: [
            "Âm thanh do dây thanh âm trong thanh quản rung tạo ra, và chúng thay đổi theo từng âm",
            "Âm thanh phát ra từ miệng nên cổ không liên quan",
            "Khi ngậm môi thì không khí không đi qua thanh quản"
          ],
          reason: 0,
          observe: "Ngón tay cảm thấy thanh quản rung khi ngân, và thanh quản thay đổi khi em đổi từ âm trầm sang âm cao: dây thanh âm rung để tạo ra âm thanh.",
          sample: { option: 1, reason: 0 }
        }
      ],
      "1.2": [
        {
          id: "1.2-x1", type: "whatif", base: 48, unitLabel: "cm²",
          ask: "Ví dụ: khối thạch cạnh 2 cm cắt thành 8 khối cạnh 1 cm thì tổng diện tích bề mặt là 48 cm². Nếu thay bằng khối thạch cạnh 3 cm cắt thành các khối nhỏ cạnh 1 cm thì tổng diện tích bề mặt các khối nhỏ là bao nhiêu cm²?",
          why: "Tính diện tích bề mặt khi chia nhỏ một khối giúp em thấy vì sao rất nhiều túi khí nhỏ lại khác xa vài túi khí lớn.",
          answer: function () { return 27 * 6 * 1 * 1; },
          reasons: [
            "Khối cạnh 3 cm cắt được 3 × 3 × 3 = 27 khối nhỏ, mỗi khối có 6 cm² bề mặt",
            "Cạnh tăng từ 2 cm lên 3 cm, tức gấp 1.5 lần, nên diện tích cũng chỉ gấp 1.5 lần: 48 × 1.5",
            "Khối nhỏ vẫn cạnh 1 cm như cũ nên tổng diện tích vẫn là 48 cm²"
          ],
          reason: 0,
          sample: { guess: "162", reason: 0 }
        },
        {
          id: "1.2-x2", type: "many", arity: 2, ordered: true,
          labels: ["Cạnh a (cm)", "Số khối N"],
          ask: "Tìm một bộ N khối lập phương bằng nhau, cạnh a cm, có tổng diện tích bề mặt đúng bằng 48 cm² (N là số nguyên dương, a là số nguyên hoặc số thập phân đơn giản). Tìm càng nhiều bộ khác nhau càng tốt!",
          why: "Thấy cùng một diện tích bề mặt có thể là vài khối to hoặc rất nhiều khối nhỏ giúp em suy nghĩ về kích thước và số lượng túi khí trong phổi.",
          check: function (v) { return v[0] > 0 && isInt(v[1]) && v[1] > 0 && Math.abs(6 * v[0] * v[0] * v[1] - 48) < 1e-6; },
          challenge: function (v) { return v[1] >= 100; },
          challengeText: "Bộ có từ 100 khối nhỏ trở lên.",
          sample: { values: ["1", "8"] }
        },
        {
          id: "1.2-x3", type: "predict",
          ask: "Giả sử thành túi khí và thành mao mạch dày lên, mỗi thành gồm nhiều lớp tế bào thay vì một lớp. Em dự đoán oxygen sẽ đi vào máu thế nào?",
          why: "Hiểu vì sao giữa không khí và máu chỉ có hai tế bào mỏng giúp em giải thích cấu tạo của phổi bằng chính sự khuếch tán.",
          options: ["Nhanh hơn", "Chậm hơn", "Không thay đổi"],
          answer: 1,
          reasons: [
            "Đường đi của các hạt oxygen từ không khí vào máu dài hơn, nên khuếch tán qua mất nhiều thời gian hơn",
            "Thành dày có nhiều tế bào hơn nên hút oxygen vào mạnh hơn",
            "Oxygen là chất khí nên đi qua mọi thứ với cùng một tốc độ"
          ],
          reason: 0,
          observe: "Oxygen vào máu chậm hơn: các hạt oxygen phải đi một quãng dài hơn. Vì thế thành túi khí và mao mạch đều chỉ gồm một lớp tế bào rất mỏng, ép sát nhau.",
          sample: { option: 1, reason: 0 }
        }
      ],
      "1.3": [
        {
          id: "1.3-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với chai úp ngược trong chậu nước (đo thể tích khí thở ra). Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Biết yếu tố nào thật sự làm đổi số đọc trên chai giúp em lập kế hoạch kiểm tra một giả thuyết về sự thở một cách đáng tin cậy.",
          factors: [
            { id: "breath", text: "lượng khí em thở ra vào chai" },
            { id: "bowl", text: "kích thước cái chậu (chai vẫn như cũ)" },
            { id: "colour", text: "màu của ống mềm" }
          ],
          outcomes: [
            { id: "read", text: "thể tích đọc trên thang đo của chai" },
            { id: "level", text: "mực nước trong chậu dâng lên bao nhiêu" }
          ],
          links: [
            { change: "breath", measure: "read", effect: "up" },
            { change: "breath", measure: "level", effect: "up" },
            { change: "bowl", measure: "read", effect: "same" },
            { change: "colour", measure: "read", effect: "same" }
          ],
          sample: { change: "bowl", measure: "read", keep: ["breath", "colour"], effect: "same" }
        },
        {
          id: "1.3-x2", type: "whatif", base: 2.5, unitLabel: "L", tol: 0.01,
          ask: "Ví dụ: Lan đo được 2.4 L, 2.6 L và 2.5 L, trung bình là 2.5 L. Nếu lần đo thứ hai là 3.2 L thay vì 2.6 L (hai lần kia giữ nguyên) thì trung bình là bao nhiêu lít?",
          why: "Thấy một kết quả thay đổi kéo trung bình đi bao nhiêu giúp em nhận ra kết quả bất thường và hiểu vì sao cần đo lặp lại.",
          answer: function () { return (2.4 + 3.2 + 2.5) / 3; },
          reasons: [
            "Tổng tăng thêm 3.2 − 2.6 = 0.6 L, chia đều cho 3 lần đo nên trung bình tăng 0.2 L",
            "Một lần đo tăng 0.6 L thì trung bình cũng tăng đúng 0.6 L",
            "Trung bình không đổi vì chỉ có một lần đo thay đổi"
          ],
          reason: 0,
          sample: { guess: "2.7", reason: 0 }
        },
        {
          id: "1.3-x3", type: "predict",
          ask: "Ngay lúc em đang hít vào (cơ liên sườn co, cơ hoành hạ xuống), áp suất không khí trong phổi so với không khí bên ngoài cơ thể thế nào?",
          why: "Nắm chắc mối liên hệ thể tích – áp suất giúp em giải thích sự thở và sau này là áp suất chất khí ở bài 3.6.",
          options: ["Cao hơn bên ngoài", "Bằng bên ngoài", "Thấp hơn bên ngoài"],
          answer: 2,
          reasons: [
            "Lồng ngực to ra nên khí trong phổi có thêm chỗ, áp suất giảm xuống thấp hơn bên ngoài và không khí tràn vào",
            "Phổi tự hút không khí vào nên áp suất trong phổi phải cao hơn",
            "Mũi và miệng luôn mở nên áp suất trong và ngoài lúc nào cũng bằng nhau"
          ],
          reason: 0,
          observe: "Áp suất trong phổi thấp hơn bên ngoài: thể tích lồng ngực tăng thì áp suất giảm, nên không khí đi xuống khí quản vào phổi.",
          sample: { option: 2, reason: 0 }
        }
      ],
      "1.4": [
        {
          id: "1.4-x1", type: "odd",
          ask: "Cái nào khác loại? Bốn thứ trong bài hô hấp — với mỗi thứ, hãy tìm một lý do khiến chỉ nó khác ba thứ còn lại.",
          why: "So sánh các tế bào và hạt theo việc chúng làm giúp em nhớ rằng mọi vật sống đều hô hấp, còn vật đã chết thì không.",
          items: ["tế bào cơ", "nơ-ron", "hạt đậu đang nảy mầm", "hạt đậu đã chết"],
          props: [
            { id: "move", text: "co lại để làm cơ thể chuyển động", has: [0] },
            { id: "impulse", text: "gửi xung điện khi em suy nghĩ", has: [1] },
            { id: "grow", text: "đang tạo rễ và chồi, cần rất nhiều năng lượng", has: [2] },
            { id: "dead", text: "không hô hấp được nữa", has: [3] },
            { id: "plant", text: "là một phần của cây", has: [2, 3] },
            { id: "human", text: "là tế bào trong cơ thể người", has: [0, 1] }
          ],
          sample: { item: 3, prop: "dead" }
        },
        {
          id: "1.4-x2", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với hai bình cách nhiệt chứa hạt đậu. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Chỉ thay đổi một yếu tố và giữ nguyên các yếu tố khác là cách duy nhất để chắc chắn nhiệt thêm vào là do hô hấp của hạt.",
          factors: [
            { id: "alive", text: "hạt còn sống (đang nảy mầm) hay đã chết" },
            { id: "count", text: "số hạt đậu sống trong bình" },
            { id: "wrap", text: "có quấn vật liệu cách nhiệt quanh bình hay không" }
          ],
          outcomes: [
            { id: "rise", text: "nhiệt độ trong bình tăng thêm bao nhiêu sau vài giờ" }
          ],
          links: [
            { change: "alive", measure: "rise", effect: "up" },
            { change: "count", measure: "rise", effect: "up" },
            { change: "wrap", measure: "rise", effect: "up" }
          ],
          sample: { change: "alive", measure: "rise", keep: ["count", "wrap"], effect: "up" }
        },
        {
          id: "1.4-x3", type: "predict",
          ask: "Em đặt một nắm hạt đậu đang nảy mầm vào lọ kín, treo bên trong một cốc nhỏ đựng nước vôi trong (hạt không chạm nước vôi). Để một ngày. Em dự đoán nước vôi trong sẽ thế nào?",
          why: "Nối thí nghiệm nước vôi trong ở bài 1.2 với hô hấp của hạt giúp em thấy hô hấp ở thực vật cũng tạo ra carbon dioxide như ở người.",
          options: ["Vẫn trong suốt", "Hóa đục", "Chuyển sang màu xanh"],
          answer: 1,
          reasons: [
            "Hạt sống hô hấp: dùng oxygen và thải ra carbon dioxide, làm nước vôi trong hóa đục",
            "Hạt không có phổi nên không thải ra khí gì",
            "Cây chỉ thải ra oxygen, nên nước vôi trong không đổi"
          ],
          reason: 0,
          observe: "Nước vôi trong hóa đục: hạt đang nảy mầm hô hấp nhanh, theo phương trình glucose + oxygen → carbon dioxide + water, và carbon dioxide làm nước vôi trong đục.",
          sample: { option: 1, reason: 0 }
        }
      ],
      "1.5": [
        {
          id: "1.5-x1", type: "whatif", base: 180,
          ask: "Ví dụ: một vùng ảnh có 360 hồng cầu và 2 bạch cầu, nên hồng cầu nhiều gấp 180 lần. Nếu vùng đó có 360 hồng cầu và 4 bạch cầu thì hồng cầu nhiều gấp bao nhiêu lần bạch cầu?",
          why: "Hiểu một tỉ lệ thay đổi thế nào khi số nhỏ thay đổi giúp em đọc kết quả đếm tế bào và biết vì sao nên đếm nhiều vùng.",
          answer: function () { return 360 / 4; },
          reasons: [
            "Số bạch cầu gấp đôi trong khi số hồng cầu giữ nguyên, nên tỉ lệ giảm còn một nửa",
            "Có thêm bạch cầu thì tỉ lệ cũng tăng gấp đôi",
            "Số hồng cầu không đổi nên tỉ lệ vẫn như cũ"
          ],
          reason: 0,
          sample: { guess: "90", reason: 0 }
        },
        {
          id: "1.5-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn thành phần trong máu — với mỗi thành phần, hãy tìm một lý do khiến chỉ nó khác ba thành phần còn lại.",
          why: "Phân biệt rõ từng thành phần của máu giúp em giải thích máu vừa chở chất cho hô hấp vừa bảo vệ cơ thể khỏi mầm bệnh.",
          items: ["hồng cầu", "bạch cầu", "huyết tương", "kháng thể"],
          props: [
            { id: "hb", text: "chứa đầy hemoglobin màu đỏ", has: [0] },
            { id: "nuc", text: "là tế bào luôn có nhân", has: [1] },
            { id: "liquid", text: "là chất lỏng, chủ yếu là nước", has: [2] },
            { id: "y", text: "có hình chữ Y, bám vào mầm bệnh", has: [3] },
            { id: "cell", text: "là một tế bào", has: [0, 1] },
            { id: "blood", text: "có trong máu", has: [0, 1, 2, 3] }
          ],
          sample: { item: 2, prop: "liquid" }
        },
        {
          id: "1.5-x3", type: "predict",
          ask: "Kháng thể vừa làm nhiều mầm bệnh dính chùm lại với nhau. Em dự đoán điều gì xảy ra tiếp theo?",
          why: "Theo dõi từng bước bạch cầu chống mầm bệnh giúp em hiểu hai cách bảo vệ cơ thể phối hợp với nhau thế nào.",
          options: ["Mầm bệnh sinh sôi nhanh hơn", "Các bạch cầu khác dễ dàng bắt và giết chúng", "Mầm bệnh biến thành hồng cầu"],
          answer: 1,
          reasons: [
            "Bị dính chùm, mầm bệnh không di chuyển được nên bạch cầu khác bắt chúng dễ hơn",
            "Dính vào nhau giúp mầm bệnh khỏe hơn và chống lại bạch cầu",
            "Kháng thể biến mầm bệnh thành tế bào của cơ thể"
          ],
          reason: 0,
          observe: "Mầm bệnh bị dính chùm không di chuyển được, nên các bạch cầu khác dễ dàng bắt và giết chúng.",
          sample: { option: 1, reason: 0 }
        }
      ]
    },
    tr: {
      en: {
        "q.1.1-x1.ask": "Which one doesn't belong? Five parts on the path of air — for each part, find a reason that makes only that part different from the others.",
        "q.1.1-x1.why": "Linking each part to its own feature helps you read the respiratory system diagram correctly, even when a test draws it differently from the book.",
        "q.1.1-x1.items": ["larynx", "trachea", "bronchus", "bronchiole", "air sac"],
        "q.1.1-x1.props": ["contains the vocal cords, which make a sound when they vibrate", "is one single tube joining the nose and mouth to both lungs", "there are exactly two of them, each going into one lung", "is a small tube that branches many times and ends in air sacs", "is the very end, where oxygen goes into the blood", "is a tube that carries air", "is somewhere air passes through or reaches when you breathe in"],
        "q.1.1-x2.ask": "You hold your fingertips on your larynx, keep your lips together and hum a low note, then change to a very high note. What do you predict your fingers will feel?",
        "q.1.1-x2.why": "Feeling the vocal cords change helps you understand that the larynx is more than an air tube, and gets you ready for sound in Physics.",
        "q.1.1-x2.options": ["The larynx stays completely still", "The larynx vibrates and changes when the note changes", "Only the lips vibrate, not the neck"],
        "q.1.1-x2.reasons": [
          "Sound is made by the vocal cords in the larynx vibrating, and they change for each note",
          "Sound comes out of the mouth, so the neck has nothing to do with it",
          "With the lips closed, no air passes through the larynx"
        ],
        "q.1.1-x2.observe": "Your fingers feel the larynx vibrate as you hum, and it changes as you go from a low note to a high one: the vocal cords vibrate to make the sound.",
        "q.1.2-x1.ask": "Example: a 2 cm cube of jelly cut into 8 cubes with 1 cm sides has a total surface area of 48 cm². If instead a 3 cm cube of jelly is cut into small cubes with 1 cm sides, what is the total surface area of the small cubes in cm²?",
        "q.1.2-x1.why": "Working out the surface area when a block is cut up helps you see why lots of small air sacs are so different from a few big ones.",
        "q.1.2-x1.reasons": [
          "A 3 cm cube cuts into 3 × 3 × 3 = 27 small cubes, each with 6 cm² of surface",
          "The side goes from 2 cm to 3 cm, 1.5 times bigger, so the area is also only 1.5 times bigger: 48 × 1.5",
          "The small cubes still have 1 cm sides, so the total area is still 48 cm²"
        ],
        "q.1.2-x2.labels": ["Side a (cm)", "Number of cubes N"],
        "q.1.2-x2.ask": "Find a set of N equal cubes with sides of a cm whose total surface area is exactly 48 cm² (N a positive whole number, a a whole number or a simple decimal). Find as many different sets as you can!",
        "q.1.2-x2.why": "Seeing that the same surface area can be a few big cubes or very many small ones helps you think about the size and number of air sacs in the lungs.",
        "q.1.2-x2.challengeText": "A set with 100 or more small cubes.",
        "q.1.2-x3.ask": "Suppose the walls of the air sac and the capillary became thicker, each made of many layers of cells instead of one. What do you predict will happen to oxygen getting into the blood?",
        "q.1.2-x3.why": "Understanding why there are only two thin cells between the air and the blood lets you explain the structure of the lungs using diffusion itself.",
        "q.1.2-x3.options": ["It gets in faster", "It gets in more slowly", "Nothing changes"],
        "q.1.2-x3.reasons": [
          "The oxygen particles have a longer path from the air to the blood, so diffusing across takes more time",
          "A thick wall has more cells, so it pulls oxygen in more strongly",
          "Oxygen is a gas, so it passes through anything at the same speed"
        ],
        "q.1.2-x3.observe": "Oxygen gets into the blood more slowly: the oxygen particles must travel further. That is why the air sac wall and the capillary wall are each only one very thin layer of cells, pressed together.",
        "q.1.3-x1.ask": "Design fair tests with the bottle upside down in a bowl of water (measuring the volume of air you breathe out). How many different tests can you think of?",
        "q.1.3-x1.why": "Knowing which factors really change the reading on the bottle helps you plan a reliable test of a hypothesis about breathing.",
        "q.1.3-x1.factors": ["how much air you breathe out into the bottle", "the size of the bowl (same bottle)", "the colour of the tubing"],
        "q.1.3-x1.outcomes": ["the volume read on the bottle's scale", "how much the water level in the bowl rises"],
        "q.1.3-x2.ask": "Example: Lan measured 2.4 L, 2.6 L and 2.5 L, a mean of 2.5 L. If her second reading had been 3.2 L instead of 2.6 L (the other two the same), what would the mean be in litres?",
        "q.1.3-x2.why": "Seeing how far one changed result pulls the mean helps you spot unusual results and understand why measurements are repeated.",
        "q.1.3-x2.reasons": [
          "The total goes up by 3.2 − 2.6 = 0.6 L, shared over 3 results, so the mean goes up by 0.2 L",
          "One reading goes up by 0.6 L, so the mean also goes up by exactly 0.6 L",
          "The mean stays the same because only one reading changed"
        ],
        "q.1.3-x3.ask": "Just as you are breathing in (intercostal muscles contracting, diaphragm moving down), how does the air pressure inside your lungs compare with the air outside your body?",
        "q.1.3-x3.why": "Being sure about the link between volume and pressure helps you explain breathing, and later gas pressure in Topic 3.6.",
        "q.1.3-x3.options": ["Higher than outside", "The same as outside", "Lower than outside"],
        "q.1.3-x3.reasons": [
          "The chest gets bigger, so the air in the lungs has more room; its pressure drops below the outside pressure and air rushes in",
          "The lungs suck air in by themselves, so the pressure inside must be higher",
          "The nose and mouth are always open, so the pressure inside and outside is always equal"
        ],
        "q.1.3-x3.observe": "The pressure in the lungs is lower than outside: when the volume of the chest increases the pressure decreases, so air moves down the trachea into the lungs.",
        "q.1.4-x1.ask": "Which one doesn't belong? Four things from the respiration lesson — for each one, find a reason that makes only it different from the other three.",
        "q.1.4-x1.why": "Comparing cells and seeds by the work they do helps you remember that every living thing respires, and dead things do not.",
        "q.1.4-x1.items": ["a muscle cell", "a neurone", "a germinating pea", "a dead pea"],
        "q.1.4-x1.props": ["contracts to make the body move", "sends electrical impulses when you think", "is growing a root and a shoot and needs a lot of energy", "can no longer respire", "is part of a plant", "is a cell in the human body"],
        "q.1.4-x2.ask": "Design fair tests with two insulated flasks of peas. How many different tests can you think of?",
        "q.1.4-x2.why": "Changing only one factor and keeping the others the same is the only way to be sure the extra heat comes from respiration in the seeds.",
        "q.1.4-x2.factors": ["whether the seeds are alive (germinating) or dead", "the number of live peas in the flask", "whether the flask is wrapped in insulating material"],
        "q.1.4-x2.outcomes": ["how much the temperature in the flask rises after a few hours"],
        "q.1.4-x3.ask": "You put a handful of germinating peas in a sealed jar, with a small cup of limewater hanging inside (the peas do not touch the limewater). You leave it for a day. What do you predict will happen to the limewater?",
        "q.1.4-x3.why": "Linking the limewater test from Topic 1.2 to respiration in seeds shows you that respiration in plants makes carbon dioxide, just as it does in people.",
        "q.1.4-x3.options": ["It stays clear", "It goes cloudy", "It turns blue"],
        "q.1.4-x3.reasons": [
          "The live seeds respire: they use oxygen and give out carbon dioxide, which turns the limewater cloudy",
          "Seeds have no lungs, so they do not give out any gas",
          "Plants only give out oxygen, so the limewater does not change"
        ],
        "q.1.4-x3.observe": "The limewater goes cloudy: germinating seeds respire quickly, following glucose + oxygen → carbon dioxide + water, and carbon dioxide turns limewater cloudy.",
        "q.1.5-x1.ask": "Example: one area of a photo has 360 red blood cells and 2 white blood cells, so there are 180 times more red cells. If the area had 360 red blood cells and 4 white blood cells, how many times more red cells than white cells would there be?",
        "q.1.5-x1.why": "Understanding how a ratio changes when the smaller number changes helps you read cell counts and see why you should count several areas.",
        "q.1.5-x1.reasons": [
          "The number of white cells doubles while the red cells stay the same, so the ratio halves",
          "With more white cells, the ratio also doubles",
          "The number of red cells has not changed, so the ratio stays the same"
        ],
        "q.1.5-x2.ask": "Which one doesn't belong? Four parts of the blood — for each one, find a reason that makes only it different from the other three.",
        "q.1.5-x2.why": "Telling the parts of the blood apart helps you explain how blood both carries what respiration needs and protects the body from pathogens.",
        "q.1.5-x2.items": ["red blood cell", "white blood cell", "plasma", "antibody"],
        "q.1.5-x2.props": ["is packed with red haemoglobin", "is a cell that always has a nucleus", "is a liquid, mostly water", "is Y-shaped and sticks to pathogens", "is a cell", "is found in the blood"],
        "q.1.5-x3.ask": "Antibodies have just clumped many pathogens together. What do you predict happens next?",
        "q.1.5-x3.why": "Following each step of how white cells fight pathogens helps you understand how the body's two ways of defence work together.",
        "q.1.5-x3.options": ["The pathogens multiply faster", "Other white blood cells can easily catch and kill them", "The pathogens turn into red blood cells"],
        "q.1.5-x3.reasons": [
          "Clumped together, the pathogens cannot move, so other white cells catch them more easily",
          "Sticking together makes the pathogens stronger against white cells",
          "Antibodies turn pathogens into the body's own cells"
        ],
        "q.1.5-x3.observe": "Clumped pathogens cannot move, so other white blood cells can easily catch and kill them."
      },
      vi: {}
    }
  });
})();
