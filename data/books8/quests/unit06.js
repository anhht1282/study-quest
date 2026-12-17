// 🚀 Extension quests — Science 8, Unit 6 Light. Self-written; every fact comes from the stage's own `learn`.
// Science-thinking types: predict (Predict → Observe → Explain), odd (which one doesn't belong — every item can be
// the odd one out for its own reason), fair (design fair tests), plus whatif. See MATH_QUESTS_GUIDE.md § Science.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  window.GAME_QUESTS.push({
    unit: 6,
    sections: {
      "6.1": [
        {
          id: "6.1-x1", type: "whatif", base: 124, unitLabel: "°",
          ask: "Trong ví dụ, tia tới tạo với mặt gương góc 28° và góc giữa tia tới và tia phản xạ là 124°. Nếu tia tới tạo với mặt gương góc 40° thì góc giữa tia tới và tia phản xạ là bao nhiêu độ?",
          why: "Dự đoán trước bằng con số giúp em kiểm tra mình có thật sự dùng góc đo từ pháp tuyến hay không.",
          answer: function () { return 100; },
          tol: 0.5,
          reasons: [
            "Tia càng nghiêng sát mặt gương thì góc giữa hai tia càng lớn, nên góc với gương tăng thì góc giữa hai tia cũng tăng",
            "Góc tới = 90° − 40° = 50°, góc phản xạ cũng 50°, nên góc giữa hai tia = 50° + 50°",
            "Góc giữa hai tia luôn bằng 124°, vì định luật phản xạ không đổi"
          ],
          reason: 1,
          sample: { guess: "100", reason: 1 }
        },
        {
          id: "6.1-x2", type: "predict",
          ask: "Lan chiếu tia sáng vào gương phẳng với góc tới 30°, rồi xoay hộp chiếu để góc tới thành 50°. Góc phản xạ sẽ thế nào?",
          why: "Cam kết một dự đoán trước khi đo giúp em nhớ lâu rằng định luật phản xạ đúng với mọi góc.",
          options: ["Vẫn là 30°", "Trở thành 40°", "Trở thành 50°"],
          answer: 2,
          reasons: [
            "Gương chỉ phản xạ được theo một góc cố định",
            "Góc phản xạ luôn bằng góc tới, dù góc tới là bao nhiêu",
            "Góc phản xạ là trung bình của góc cũ và góc mới"
          ],
          reason: 1,
          observe: "Góc phản xạ đo được là 50°. Định luật phản xạ luôn đúng: đổi góc tới bao nhiêu thì góc phản xạ đổi theo bấy nhiêu.",
          sample: { option: 2, reason: 1 }
        },
        {
          id: "6.1-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn thứ trên một sơ đồ tia phản xạ — tìm cho mỗi thứ một lý do khiến chỉ nó khác.",
          why: "Biết rõ vai trò của từng đường trên sơ đồ tia là bước đầu để vẽ và đọc sơ đồ cho đúng.",
          items: ["tia tới", "tia phản xạ", "pháp tuyến", "gương phẳng"],
          props: [
            { id: "dash", text: "thường được vẽ bằng nét đứt", has: [2] },
            { id: "surf", text: "là bề mặt hắt ánh sáng trở lại", has: [3] },
            { id: "in", text: "đi từ nguồn sáng đến gương", has: [0] },
            { id: "out", text: "đi từ gương ra, ví dụ tới mắt", has: [1] },
            { id: "arrow", text: "là đường đi thật của ánh sáng, có mũi tên chỉ hướng", has: [0, 1] }
          ],
          sample: { item: 2, prop: "dash" }
        }
      ],
      "6.2": [
        {
          id: "6.2-x1", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với khối thuỷ tinh và hộp chiếu tia. Mỗi lần chỉ TĂNG một yếu tố. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Chỉ thay đổi một điều và giữ nguyên mọi điều khác là cách nhà khoa học biết chắc điều gì ảnh hưởng tới góc khúc xạ.",
          factors: [
            { id: "angle", text: "góc tới ở mặt tia đi vào khối" },
            { id: "dist", text: "khoảng cách từ hộp chiếu đến khối thuỷ tinh" },
            { id: "thick", text: "độ dày của khối thuỷ tinh" }
          ],
          outcomes: [
            { id: "refr", text: "góc khúc xạ ở mặt tia đi vào khối" }
          ],
          links: [
            { change: "angle", measure: "refr", effect: "up" },
            { change: "dist", measure: "refr", effect: "same" },
            { change: "thick", measure: "refr", effect: "same" }
          ],
          sample: { change: "angle", measure: "refr", keep: ["dist", "thick"], effect: "up" }
        },
        {
          id: "6.2-x2", type: "predict",
          ask: "Mai chiếu một tia sáng xiên từ không khí vào khối thuỷ tinh. Bên trong khối, so với tia tới, tia sáng sẽ thế nào?",
          why: "Dự đoán dựa vào tốc độ giúp em hiểu VÌ SAO tia lệch, thay vì học thuộc hướng lệch.",
          options: ["Lệch lại gần pháp tuyến", "Lệch ra xa pháp tuyến", "Đi thẳng, không đổi hướng"],
          answer: 0,
          reasons: [
            "Ánh sáng chậm lại khi vào thuỷ tinh, nên bị lệch lại gần pháp tuyến",
            "Ánh sáng nhanh lên khi vào thuỷ tinh, nên bị lệch ra xa pháp tuyến",
            "Thuỷ tinh trong suốt nên ánh sáng đi qua mà không bị ảnh hưởng"
          ],
          reason: 0,
          observe: "Tia sáng trong thuỷ tinh gần pháp tuyến hơn tia tới: góc khúc xạ nhỏ hơn góc tới. Ánh sáng đi trong thuỷ tinh chỉ 200 000 km/s, chậm hơn 300 000 km/s trong không khí.",
          sample: { option: 0, reason: 0 }
        },
        {
          id: "6.2-x3", type: "whatif", base: 150000, unitLabel: "km",
          ask: "Trong ví dụ, sau 2 giây ánh sáng trong không khí đi xa hơn trong nước 150 000 km. Nếu thời gian là 3 giây thì chênh lệch là bao nhiêu km?",
          why: "Dự đoán bằng con số giúp em thấy chênh lệch tốc độ cộng dồn theo từng giây.",
          answer: function () { return 225000; },
          tol: 1,
          reasons: [
            "Mỗi giây ánh sáng trong không khí đi xa hơn 75 000 km, nên 3 giây chênh 3 lần 75 000 km",
            "Chênh lệch luôn là 150 000 km, không phụ thuộc thời gian",
            "Thêm 1 giây thì chênh lệch tăng gấp đôi"
          ],
          reason: 0,
          sample: { guess: "225000", reason: 0 }
        }
      ],
      "6.3": [
        {
          id: "6.3-x1", type: "predict",
          ask: "Buổi chiều nắng, trời đang mưa ở phía trước mặt Mặt Trời. Em đứng QUAY MẶT về phía Mặt Trời và nhìn vào màn mưa. Em có thấy cầu vồng không?",
          why: "Hiểu đường đi của ánh sáng trong giọt nước giúp em biết nhìn về đâu để tìm cầu vồng.",
          options: ["Có, cầu vồng rất rõ", "Không thấy cầu vồng", "Chỉ thấy màu đỏ"],
          answer: 1,
          reasons: [
            "Có mưa và có nắng là đủ, hướng nhìn không quan trọng",
            "Giọt nước phản xạ ánh sáng bên trong rồi hắt ra phía Mặt Trời chiếu tới, nên Mặt Trời phải ở sau lưng em",
            "Màu đỏ lệch ít nhất nên chỉ nó tới được mắt"
          ],
          reason: 1,
          observe: "Không thấy cầu vồng. Ánh sáng phản xạ bên trong giọt nước rồi quay ra về phía Mặt Trời; muốn thấy cầu vồng, em phải quay lưng về phía Mặt Trời.",
          sample: { option: 1, reason: 1 }
        },
        {
          id: "6.3-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn màu của quang phổ — tìm cho mỗi màu một lý do khiến chỉ nó khác.",
          why: "So sánh các màu theo nhiều cách giúp em nhớ thứ tự quang phổ và màu nào lệch nhiều, lệch ít.",
          items: ["đỏ", "lục", "chàm", "tím"],
          props: [
            { id: "least", text: "bị lăng kính khúc xạ qua góc nhỏ nhất", has: [0] },
            { id: "most", text: "bị lăng kính khúc xạ qua góc lớn nhất", has: [3] },
            { id: "g", text: "là chữ G đứng riêng trong «ROY G BIV»", has: [1] },
            { id: "between", text: "nằm giữa lam và tím trong quang phổ", has: [2] },
            { id: "seven", text: "là một trong bảy màu của quang phổ", has: [0, 1, 2, 3] },
            { id: "end", text: "nằm ở một đầu của quang phổ", has: [0, 3] }
          ],
          sample: { item: 0, prop: "least" }
        }
      ],
      "6.4": [
        {
          id: "6.4-x1", type: "predict",
          ask: "Một đèn sân khấu có bóng trắng và tấm lọc lam chiếu vào một quả bóng TRẮNG. Quả bóng trông màu gì?",
          why: "Lần theo ánh sáng qua từng bước (tấm lọc, rồi vật) là cách giải mọi câu hỏi về màu của vật.",
          options: ["Trắng", "Đen", "Lam"],
          answer: 2,
          reasons: [
            "Vật trắng luôn trông trắng dưới mọi ánh sáng",
            "Tấm lọc lam hấp thụ hết ánh sáng nên quả bóng không nhận được gì",
            "Chỉ ánh sáng lam qua được tấm lọc; vật trắng phản xạ mọi màu chiếu tới nên phản xạ lam"
          ],
          reason: 2,
          observe: "Quả bóng trông lam. Vật trắng phản xạ mọi màu chiếu tới nó, nhưng chỉ có ánh sáng lam chiếu tới, nên chỉ lam phản xạ vào mắt.",
          sample: { option: 2, reason: 2 }
        },
        {
          id: "6.4-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn màu ánh sáng — tìm cho mỗi màu một lý do khiến chỉ nó khác. Có màu có tới hai lý do!",
          why: "Phân biệt màu cơ bản với màu tạo ra khi cộng hai màu là chìa khoá để hiểu màn hình và đèn sân khấu.",
          items: ["vàng", "lục lam", "đỏ cánh sen", "đỏ"],
          props: [
            { id: "prim", text: "là một màu cơ bản của ánh sáng", has: [3] },
            { id: "rg", text: "tạo ra khi cộng ánh sáng đỏ và lục", has: [0] },
            { id: "bg", text: "tạo ra khi cộng ánh sáng lam và lục", has: [1] },
            { id: "rb", text: "tạo ra khi cộng ánh sáng đỏ và lam", has: [2] },
            { id: "two", text: "tạo ra được bằng cách cộng hai màu cơ bản", has: [0, 1, 2] },
            { id: "green", text: "có chứa ánh sáng lục", has: [0, 1] }
          ],
          sample: { item: 3, prop: "prim" }
        }
      ],
      "6.5": [
        {
          id: "6.5-x1", type: "whatif", base: 24000, unitLabel: "",
          ask: "Trong ví dụ: 200 hạt nặng 0.8 g, cả bình 96 g, ước tính được 24 000 hạt. Nếu cát trong bình lớn nặng 120 g (mẫu vẫn như cũ) thì ước tính là bao nhiêu hạt?",
          why: "Dự đoán trước giúp em thấy ước tính tỉ lệ thuận với lượng cát cần đếm.",
          answer: function () { return 30000; },
          tol: 1,
          reasons: [
            "Cát nhiều hơn nhưng mẫu vẫn vậy nên ước tính không đổi",
            "Bình lớn nặng gấp 120 ÷ 0.8 = 150 lần mẫu, nên có khoảng 200 × 150 hạt",
            "Thêm 24 g cát thì thêm 24 hạt"
          ],
          reason: 1,
          sample: { guess: "30000", reason: 1 }
        },
        {
          id: "6.5-x2", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng cho phép ước tính số hạt trong bình lớn. Mỗi lần chỉ TĂNG một yếu tố. Có bao nhiêu thí nghiệm khác nhau?",
          why: "Biết điều gì làm thay đổi kết quả ước tính, điều gì không, giúp em tin vào cách các nhà khoa học ước tính số sao.",
          factors: [
            { id: "jar", text: "lượng cát trong bình lớn" },
            { id: "grain", text: "cỡ của mỗi hạt (cát mịn hay sỏi to)" },
            { id: "sample", text: "số hạt đếm trong mẫu (cân cả mẫu đó)" }
          ],
          outcomes: [
            { id: "est", text: "số hạt ước tính trong bình lớn" }
          ],
          links: [
            { change: "jar", measure: "est", effect: "up" },
            { change: "grain", measure: "est", effect: "down" },
            { change: "sample", measure: "est", effect: "same" }
          ],
          sample: { change: "sample", measure: "est", keep: ["jar", "grain"], effect: "same" }
        },
        {
          id: "6.5-x3", type: "odd",
          ask: "Cái nào khác loại? Tìm cho mỗi thứ một lý do khiến chỉ nó khác ba thứ còn lại.",
          why: "Xếp các vật thể trong không gian theo nhiều cách giúp em nhớ thiên hà là gì và có những hình dạng nào.",
          items: ["Ngân Hà", "thiên hà Lùn Đại Khuyển", "một thiên hà không đều", "Hệ Mặt Trời"],
          props: [
            { id: "gal", text: "là một thiên hà", has: [0, 1, 2] },
            { id: "spiral", text: "có dạng xoắn ốc", has: [0] },
            { id: "ellip", text: "có dạng elip", has: [1] },
            { id: "noshape", text: "không có hình dạng đều đặn", has: [2] },
            { id: "grav", text: "được lực hấp dẫn giữ lại với nhau", has: [0, 1, 2, 3] },
            { id: "inside", text: "có chứa Trái Đất", has: [0, 3] }
          ],
          sample: { item: 3, prop: "gal" }
        }
      ],
      "6.6": [
        {
          id: "6.6-x1", type: "predict",
          ask: "Một tiểu hành tinh như Itokawa – ghép từ nhiều khối đá được lực hấp dẫn yếu giữ lại – bay qua rất gần một hành tinh. Điều gì có thể xảy ra?",
          why: "Hiểu vì sao lực hấp dẫn yếu làm tiểu hành tinh dễ đổi dạng giúp em giải thích vì sao chúng có hình củ khoai tây.",
          options: ["Không có gì thay đổi", "Nó trở thành một hành tinh", "Hình dạng của nó có thể thay đổi"],
          answer: 2,
          reasons: [
            "Lực thuỷ triều của hành tinh có thể kéo các khối đá, vì lực hấp dẫn giữ chúng rất yếu",
            "Đá trong không gian rất cứng nên không gì làm nó đổi dạng",
            "Tiểu hành tinh hút thêm đá từ hành tinh để lớn lên"
          ],
          reason: 0,
          observe: "Hình dạng của nó có thể thay đổi: khi đi gần một vật lớn như hành tinh, lực thuỷ triều kéo các khối đá vốn chỉ được giữ bởi lực hấp dẫn rất yếu.",
          sample: { option: 2, reason: 0 }
        },
        {
          id: "6.6-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn vật thể trong Hệ Mặt Trời — tìm cho mỗi thứ một lý do khiến chỉ nó khác.",
          why: "So sánh tiểu hành tinh với nhau và với hành tinh giúp em thấy kích thước quyết định hình dạng.",
          items: ["Ceres", "Itokawa", "một tiểu hành tinh nhỏ quay nhanh", "Sao Mộc"],
          props: [
            { id: "largest", text: "là tiểu hành tinh lớn nhất", has: [0] },
            { id: "sample", text: "được tàu vũ trụ lấy mẫu bề mặt năm 2005", has: [1] },
            { id: "single", text: "chỉ là một khối đá duy nhất", has: [2] },
            { id: "planet", text: "là một hành tinh", has: [3] },
            { id: "sun", text: "quay quanh Mặt Trời", has: [0, 1, 2, 3] },
            { id: "round", text: "có hình tròn", has: [0, 3] }
          ],
          sample: { item: 1, prop: "sample" }
        },
        {
          id: "6.6-x3", type: "whatif", base: 144, unitLabel: "cm",
          ask: "Trong ví dụ, Ceres (975 km) là viên bi 1 cm thì mô hình Sao Mộc (140 000 km) rộng khoảng 144 cm. Nếu mô hình Ceres rộng 2 cm thì mô hình Sao Mộc rộng bao nhiêu cm (làm tròn đến cm)?",
          why: "Dự đoán trước giúp em hiểu: cùng tỉ lệ thì mô hình này to gấp đôi thì mô hình kia cũng to gấp đôi.",
          answer: function () { return 287; },
          tol: 1,
          reasons: [
            "Sao Mộc vẫn lớn gấp khoảng 143.6 lần Ceres, nên mô hình rộng khoảng 143.6 × 2 cm",
            "Mô hình Sao Mộc chỉ rộng thêm 1 cm, vì Ceres rộng thêm 1 cm",
            "Kích thước thật không đổi nên mô hình Sao Mộc vẫn 144 cm"
          ],
          reason: 0,
          sample: { guess: "287", reason: 0 }
        }
      ]
    },
    tr: {
      en: {
        "q.6.1-x1.ask": "In the example, the incident ray makes 28° with the mirror surface and the angle between the incident and reflected rays is 124°. If the incident ray makes 40° with the mirror surface, what is the angle between the incident and reflected rays, in degrees?",
        "q.6.1-x1.why": "Predicting a number first checks whether you really measure angles from the normal.",
        "q.6.1-x1.reasons": [
          "The closer the ray is to the mirror, the bigger the angle between the rays, so a bigger angle with the mirror gives a bigger angle between the rays",
          "Angle of incidence = 90° − 40° = 50°, angle of reflection is also 50°, so the angle between the rays = 50° + 50°",
          "The angle between the rays is always 124°, because the law of reflection does not change"
        ],
        "q.6.1-x2.ask": "Lan shines a ray at a plane mirror with an angle of incidence of 30°, then turns the ray box so the angle of incidence becomes 50°. What happens to the angle of reflection?",
        "q.6.1-x2.why": "Committing to a prediction before measuring helps you remember that the law of reflection works for every angle.",
        "q.6.1-x2.options": ["It stays 30°", "It becomes 40°", "It becomes 50°"],
        "q.6.1-x2.reasons": [
          "A mirror can only reflect at one fixed angle",
          "The angle of reflection always equals the angle of incidence, whatever it is",
          "The angle of reflection is the average of the old and new angles"
        ],
        "q.6.1-x2.observe": "The angle of reflection measured is 50°. The law of reflection always holds: change the angle of incidence and the angle of reflection changes by the same amount.",
        "q.6.1-x3.ask": "Which one doesn't belong? Four things on a reflection ray diagram — find a reason for each that makes only it different.",
        "q.6.1-x3.why": "Knowing the job of each line on a ray diagram is the first step to drawing and reading diagrams correctly.",
        "q.6.1-x3.items": ["incident ray", "reflected ray", "normal", "plane mirror"],
        "q.6.1-x3.props": ["is usually drawn as a dashed line", "is the surface that bounces light back", "goes from the light source to the mirror", "goes away from the mirror, for example to an eye", "is a real path of light, with an arrow for its direction"],

        "q.6.2-x1.ask": "Design fair tests with a glass block and a ray box. Each time, INCREASE only one factor. How many different tests can you think of?",
        "q.6.2-x1.why": "Changing only one thing and keeping everything else the same is how scientists know for sure what affects the angle of refraction.",
        "q.6.2-x1.factors": ["the angle of incidence where the ray enters the block", "the distance from the ray box to the glass block", "the thickness of the glass block"],
        "q.6.2-x1.outcomes": ["the angle of refraction where the ray enters the block"],
        "q.6.2-x2.ask": "Mai shines a ray at a slant from air into a glass block. Inside the block, compared with the incident ray, what does the ray do?",
        "q.6.2-x2.why": "Predicting from the speeds helps you understand WHY the ray bends, instead of just learning which way.",
        "q.6.2-x2.options": ["It bends towards the normal", "It bends away from the normal", "It goes straight on, no change of direction"],
        "q.6.2-x2.reasons": [
          "Light slows down entering glass, so it bends towards the normal",
          "Light speeds up entering glass, so it bends away from the normal",
          "Glass is transparent, so light passes through without being affected"
        ],
        "q.6.2-x2.observe": "The ray in the glass is closer to the normal than the incident ray: the angle of refraction is smaller than the angle of incidence. Light in glass travels at only 200 000 km/s, slower than 300 000 km/s in air.",
        "q.6.2-x3.ask": "In the example, after 2 seconds light in air has gone 150 000 km further than light in water. If the time is 3 seconds, what is the difference in km?",
        "q.6.2-x3.why": "Predicting a number helps you see that the difference in speed adds up second by second.",
        "q.6.2-x3.reasons": [
          "Each second light in air goes 75 000 km further, so in 3 seconds the difference is 3 times 75 000 km",
          "The difference is always 150 000 km, whatever the time",
          "One more second doubles the difference"
        ],

        "q.6.3-x1.ask": "On a sunny afternoon, it is raining in the direction of the Sun. You stand FACING the Sun and look at the rain. Do you see a rainbow?",
        "q.6.3-x1.why": "Understanding the path of light in a raindrop tells you where to look for a rainbow.",
        "q.6.3-x1.options": ["Yes, a very clear rainbow", "No rainbow", "Only the red colour"],
        "q.6.3-x1.reasons": [
          "Rain and sunshine are enough; the direction you look does not matter",
          "The drops reflect light inside them and send it back towards where the sunlight came from, so the Sun must be behind you",
          "Red bends least, so only red reaches your eyes"
        ],
        "q.6.3-x1.observe": "No rainbow. Light reflects inside each drop and comes back out towards the Sun; to see a rainbow you must have your back to the Sun.",
        "q.6.3-x2.ask": "Which one doesn't belong? Four colours of the spectrum — find a reason for each that makes only it different.",
        "q.6.3-x2.why": "Comparing the colours in several ways helps you remember the order of the spectrum and which colours bend most and least.",
        "q.6.3-x2.items": ["red", "green", "indigo", "violet"],
        "q.6.3-x2.props": ["is refracted through the smallest angle by a prism", "is refracted through the largest angle by a prism", "is the G standing alone in 'ROY G BIV'", "lies between blue and violet in the spectrum", "is one of the seven colours of the spectrum", "is at one end of the spectrum"],

        "q.6.4-x1.ask": "A stage light with a white lamp and a blue filter shines on a WHITE ball. What colour does the ball look?",
        "q.6.4-x1.why": "Following the light step by step (filter, then object) is how you solve every question about the colour of objects.",
        "q.6.4-x1.options": ["White", "Black", "Blue"],
        "q.6.4-x1.reasons": [
          "A white object always looks white in any light",
          "The blue filter absorbs all the light, so the ball receives nothing",
          "Only blue light gets through the filter; a white object reflects every colour that reaches it, so it reflects blue"
        ],
        "q.6.4-x1.observe": "The ball looks blue. A white object reflects all the colours that reach it, but only blue light reaches it, so only blue is reflected into your eyes.",
        "q.6.4-x2.ask": "Which one doesn't belong? Four colours of light — find a reason for each that makes only it different. One colour has two reasons!",
        "q.6.4-x2.why": "Telling primary colours from the colours made by adding two of them is the key to understanding screens and stage lights.",
        "q.6.4-x2.items": ["yellow", "cyan", "magenta", "red"],
        "q.6.4-x2.props": ["is a primary colour of light", "is made by adding red and green light", "is made by adding blue and green light", "is made by adding red and blue light", "can be made by adding two primary colours", "contains green light"],

        "q.6.5-x1.ask": "In the example: 200 grains have a mass of 0.8 g, all the sand is 96 g, and the estimate is 24 000 grains. If the sand in the large container is 120 g (same sample), what is the estimate in grains?",
        "q.6.5-x1.why": "Predicting first helps you see that the estimate grows in proportion to the amount of sand.",
        "q.6.5-x1.reasons": [
          "There is more sand but the sample is the same, so the estimate does not change",
          "The large container is 120 ÷ 0.8 = 150 times the sample, so it has about 200 × 150 grains",
          "24 g more sand means 24 more grains"
        ],
        "q.6.5-x2.ask": "Design fair tests for estimating the number of grains in the large container. Each time, INCREASE only one factor. How many different tests are there?",
        "q.6.5-x2.why": "Knowing what changes an estimate and what does not helps you trust the way scientists estimate numbers of stars.",
        "q.6.5-x2.factors": ["the amount of sand in the large container", "the size of each grain (fine sand or coarse gravel)", "the number of grains counted in the sample (weighing that sample)"],
        "q.6.5-x2.outcomes": ["the estimated number of grains in the large container"],
        "q.6.5-x3.ask": "Which one doesn't belong? Find a reason for each that makes only it different from the other three.",
        "q.6.5-x3.why": "Sorting objects in space in several ways helps you remember what a galaxy is and what shapes galaxies have.",
        "q.6.5-x3.items": ["the Milky Way", "the Canis Major Dwarf Galaxy", "an irregular galaxy", "the Solar System"],
        "q.6.5-x3.props": ["is a galaxy", "has a spiral shape", "has an elliptical shape", "has no regular shape", "is held together by gravity", "contains the Earth"],

        "q.6.6-x1.ask": "An asteroid like Itokawa – made of many rock pieces held together by weak gravity – passes very close to a planet. What could happen?",
        "q.6.6-x1.why": "Understanding why weak gravity lets asteroids change shape helps you explain their potato shapes.",
        "q.6.6-x1.options": ["Nothing changes", "It becomes a planet", "Its shape may change"],
        "q.6.6-x1.reasons": [
          "The planet's tidal forces can pull on the rock pieces, because the gravity holding them is very weak",
          "Space rock is very hard, so nothing can change its shape",
          "The asteroid pulls extra rock off the planet and grows"
        ],
        "q.6.6-x1.observe": "Its shape may change: near a big object such as a planet, tidal forces pull on the rock pieces, which are held only by very weak gravity.",
        "q.6.6-x2.ask": "Which one doesn't belong? Four objects in the Solar System — find a reason for each that makes only it different.",
        "q.6.6-x2.why": "Comparing asteroids with each other and with a planet shows you that size decides shape.",
        "q.6.6-x2.items": ["Ceres", "Itokawa", "a small, fast-spinning asteroid", "Jupiter"],
        "q.6.6-x2.props": ["is the largest asteroid", "had a surface sample taken by a spacecraft in 2005", "is just one single rock", "is a planet", "orbits the Sun", "is round"],
        "q.6.6-x3.ask": "In the example, with Ceres (975 km) as a 1 cm ball, a model of Jupiter (140 000 km) is about 144 cm wide. If the Ceres model is 2 cm wide, how wide is the Jupiter model in cm (to the nearest cm)?",
        "q.6.6-x3.why": "Predicting first helps you see that on the same scale, if one model is twice as big, so is the other.",
        "q.6.6-x3.reasons": [
          "Jupiter is still about 143.6 times as wide as Ceres, so the model is about 143.6 × 2 cm",
          "The Jupiter model is only 1 cm wider, because the Ceres model is 1 cm wider",
          "The real sizes have not changed, so the Jupiter model is still 144 cm"
        ]
      },
      vi: {}
    }
  });
})();
