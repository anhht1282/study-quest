// 🚀 Extension quests — Science 8, Unit 3 Forces and energy. Self-written; every fact comes from the stage's own `learn`.
// Science-thinking types: predict (Predict → Observe → Explain), odd (which one doesn't belong — every item can be
// the odd one out for its own reason), fair (design fair tests); plus whatif and many for the calculations.
// See MATH_QUESTS_GUIDE.md § Science. Decimals are written with a point, as in the book.
window.GAME_QUESTS = window.GAME_QUESTS || [];
(function () {
  const isInt = Number.isInteger;
  const ROUND2 = 0.005 + 1e-9;               // "rounded to at least 2 decimal places"
  window.GAME_QUESTS.push({
    unit: 3,
    sections: {
      "3.1": [
        {
          id: "3.1-x1", type: "predict",
          ask: "Một người nhảy dù đang rơi rất nhanh thì bung dù. Ngay sau đó và một lúc sau, chuyển động của người ấy thế nào?",
          why: "Dự đoán trước rồi mới xem kết quả giúp em phát hiện chỗ mình còn nghĩ sai về lực không cân bằng.",
          options: ["Bị kéo ngược lên trời một lúc", "Chậm dần, rồi rơi đều với tốc độ nhỏ hơn", "Dừng lại giữa không trung, rồi rơi chậm dần"],
          answer: 1,
          reasons: [
            "Sức cản không khí lớn hơn trọng lượng nên người chậm lại; chậm lại thì sức cản giảm tới khi bằng trọng lượng",
            "Dù tạo lực hướng lên nên người phải đi lên",
            "Khi bung dù, trọng lượng của người nhỏ đi"
          ],
          reason: 0,
          observe: "Người nhảy dù chậm dần chứ không bay lên. Khi sức cản không khí giảm tới bằng trọng lượng, các lực cân bằng và người rơi đều với tốc độ nhỏ, an toàn để tiếp đất.",
          sample: { option: 1, reason: 0 }
        },
        {
          id: "3.1-x2", type: "odd",
          ask: "Cái nào khác loại? Với mỗi tình huống, hãy tìm một lý do khiến chính nó khác ba tình huống còn lại.",
          why: "Xét cùng một nhóm tình huống theo nhiều cách giúp em nhớ chắc: lực cân bằng hay không cân bằng thì chuyển động ra sao.",
          items: ["quyển sách nằm yên trên bàn", "xe máy đang phanh", "Trái Đất quay quanh Mặt Trời", "người nhảy dù rơi với tốc độ không đổi"],
          props: [
            { id: "bal", text: "các lực tác dụng lên nó cân bằng", has: [0, 3] },
            { id: "unb", text: "có lực không cân bằng tác dụng lên nó", has: [1, 2] },
            { id: "still", text: "không chuyển động", has: [0] },
            { id: "slow", text: "tốc độ đang giảm", has: [1] },
            { id: "turn", text: "hướng chuyển động luôn thay đổi", has: [2] },
            { id: "line", text: "đang chuyển động đều theo một đường thẳng", has: [3] }
          ],
          sample: { item: 1, prop: "slow" }
        },
        {
          id: "3.1-x3", type: "whatif", base: 40, unitLabel: "N",
          ask: "Ở ví dụ, bạn đẩy xe hàng 120 N, ma sát 80 N nên lực không cân bằng là 40 N. Nếu bạn đẩy 200 N và ma sát vẫn là 80 N, lực không cân bằng là bao nhiêu niutơn?",
          why: "Tính lực không cân bằng là bước đầu để biết vật sẽ nhanh lên mạnh hay yếu.",
          answer: function () { return 200 - 80; },
          tol: 0.01,
          reasons: [
            "Lấy lực lớn trừ lực nhỏ: 200 − 80, theo hướng lực đẩy",
            "Cộng mọi lực lại: 200 + 80",
            "Vẫn 40 N vì ma sát luôn tăng theo lực đẩy"
          ],
          reason: 0,
          sample: { guess: "120", reason: 0 }
        }
      ],
      "3.2": [
        {
          id: "3.2-x1", type: "whatif", base: 1200, unitLabel: "s",
          ask: "Ở ví dụ, Mai đi bộ 2.4 km với tốc độ 2 m/s hết 1200 s. Nếu nhà Mai cách trường 3.6 km (vẫn đi 2 m/s) thì Mai đi hết bao nhiêu giây?",
          why: "Đoán bằng con số trước khi tính giúp em cảm nhận: cùng tốc độ thì quãng đường dài hơn bao nhiêu lần, thời gian dài hơn bấy nhiêu lần.",
          answer: function () { return 3600 / 2; },
          tol: 0.01,
          reasons: [
            "Quãng đường gấp 1.5 lần nên thời gian cũng gấp 1.5 lần: 3600 ÷ 2",
            "Tốc độ không đổi nên thời gian cũng không đổi",
            "Lấy 3.6 ÷ 2 mà không cần đổi ra mét"
          ],
          reason: 0,
          sample: { guess: "1800", reason: 0 }
        },
        {
          id: "3.2-x2", type: "many", arity: 2, ordered: true,
          labels: ["Tốc độ (m/s)", "Thời gian (s)"],
          ask: "Một vật chuyển động đều và đi được đúng 120 m. Tìm các cặp (tốc độ, thời gian) có thể – tốc độ từ đi bộ tới máy bay (không quá 200 m/s). Nếu thời gian không chia hết, làm tròn đến ít nhất 2 chữ số sau dấu thập phân.",
          why: "Thấy nhiều cặp tốc độ – thời gian cho cùng một quãng đường giúp em hiểu: đi nhanh gấp đôi thì chỉ mất một nửa thời gian.",
          check: function (v) { return v[0] > 0 && v[0] <= 200 && v[1] > 0 && Math.abs(v[1] - 120 / v[0]) <= ROUND2; },
          canon: function (v) { return [v[0], 120 / v[0]]; },
          challenge: function (v) { return !isInt(v[0]); },
          challengeText: "Tốc độ là một số thập phân (không phải số nguyên).",
          sample: { values: ["4", "30"] }
        },
        {
          id: "3.2-x3", type: "predict",
          ask: "Lan đạp xe 6 km trong 30 phút, rồi dừng nghỉ 30 phút. Tốc độ trung bình của cả chuyến (60 phút) so với tốc độ lúc Lan đạp thế nào?",
          why: "Biết thời gian dừng cũng được tính giúp em không bị nhầm khi tính tốc độ trung bình của hành trình thật.",
          options: ["Bằng nhau", "Bằng một nửa", "Gấp đôi"],
          answer: 1,
          reasons: [
            "Thời gian nghỉ vẫn tính vào tổng thời gian, nên cùng 6 km mà tổng thời gian gấp đôi",
            "Lúc nghỉ không đi nên không tính thời gian đó",
            "Tốc độ trung bình là tốc độ lớn nhất trong chuyến đi"
          ],
          reason: 0,
          observe: "Lúc đạp: 6 km trong 0.5 giờ = 12 km/h. Cả chuyến: 6 km trong 1 giờ = 6 km/h – chỉ bằng một nửa, vì tổng thời gian tính cả lúc dừng.",
          sample: { option: 1, reason: 0 }
        }
      ],
      "3.3": [
        {
          id: "3.3-x1", type: "predict",
          ask: "Em đứng ở cổng trường 5 phút để chờ bạn. Trên đồ thị quãng đường – thời gian của em, đoạn 5 phút đó trông thế nào?",
          why: "Đọc được hình dạng đồ thị là kỹ năng em dùng để mô tả mọi hành trình mà không cần nhiều lời.",
          options: ["Đường thẳng dốc lên", "Đường nằm ngang", "Đường thẳng đứng"],
          answer: 1,
          reasons: [
            "Khoảng cách tới điểm xuất phát không đổi nhưng thời gian vẫn trôi",
            "Đứng yên thì thời gian như dừng lại nên đường thẳng đứng",
            "Đứng yên thì quãng đường quay về 0"
          ],
          reason: 0,
          observe: "Đường nằm ngang: em đứng yên (tốc độ bằng 0), khoảng cách không đổi trong khi thời gian vẫn tăng.",
          sample: { option: 1, reason: 0 }
        },
        {
          id: "3.3-x2", type: "odd",
          ask: "Cái nào khác loại? Bốn đoạn thẳng trên một đồ thị quãng đường – thời gian. Tìm cho mỗi đoạn một lý do khiến chỉ nó khác.",
          why: "So sánh các đoạn đồ thị giúp em đọc nhanh: đi xa hay quay về, nhanh hay chậm, đi hay dừng.",
          items: ["đường dốc lên thoai thoải", "đường dốc lên rất dốc", "đường nằm ngang", "đường dốc xuống"],
          props: [
            { id: "away", text: "vật đang đi xa dần điểm xuất phát", has: [0, 1] },
            { id: "steady", text: "vật có tốc độ không đổi trong cả đoạn", has: [0, 1, 2, 3] },
            { id: "slow", text: "đi xa dần nhưng chậm hơn đoạn dốc nhiều", has: [0] },
            { id: "fast", text: "đi xa dần, mỗi giây được nhiều mét hơn đoạn thoai thoải", has: [1] },
            { id: "moving", text: "vật đang chuyển động", has: [0, 1, 3] },
            { id: "back", text: "khoảng cách tới điểm xuất phát đang giảm", has: [3] }
          ],
          sample: { item: 2, prop: "moving" }
        },
        {
          id: "3.3-x3", type: "whatif", base: 6, unitLabel: "m/s",
          ask: "Ở ví dụ, người đi xe đạp đi 1500 m trong 250 s (có 50 s dừng lại) nên tốc độ trung bình là 6 m/s. Nếu không dừng lại (vẫn đi các đoạn như cũ, chỉ bỏ 50 s dừng), tốc độ trung bình là bao nhiêu?",
          why: "Thấy thời gian dừng kéo tốc độ trung bình xuống thế nào giúp em đọc đồ thị và tính toán chính xác hơn.",
          answer: function () { return 1500 / (250 - 50); },
          tol: 0.01,
          reasons: [
            "Tổng thời gian còn 250 − 50 = 200 s, nên 1500 ÷ 200",
            "Lúc dừng không ảnh hưởng đến tốc độ trung bình, vẫn là 6 m/s",
            "Chỉ tính đoạn đầu: 600 ÷ 100"
          ],
          reason: 0,
          sample: { guess: "7.5", reason: 0 }
        }
      ],
      "3.4": [
        {
          id: "3.4-x1", type: "many", arity: 2, ordered: true,
          labels: ["Trọng lượng (N)", "Khoảng cách (m)"],
          ask: "Vy nặng 360 N ngồi cách điểm tựa của bập bênh 1.5 m. Một người ngồi phía bên kia, cách điểm tựa không quá 3 m. Tìm các cặp (trọng lượng là số nguyên niutơn, khoảng cách) làm bập bênh cân bằng. Nếu khoảng cách không chia hết, làm tròn đến ít nhất 2 chữ số sau dấu thập phân.",
          why: "Tìm nhiều cách cân bằng cùng một moment giúp em thấy rõ: nặng hơn thì phải ngồi gần điểm tựa hơn.",
          check: function (v) { return isInt(v[0]) && v[0] > 0 && v[1] > 0 && v[1] <= 3 && Math.abs(v[1] - 540 / v[0]) <= ROUND2 && 540 / v[0] <= 3; },
          canon: function (v) { return [v[0], 540 / v[0]]; },
          challenge: function (v) { return v[0] > 600; },
          challengeText: "Người bên kia nặng hơn 600 N.",
          sample: { values: ["270", "2"] }
        },
        {
          id: "3.4-x2", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với một cánh cửa và lực kế để tìm điều gì làm moment lực lớn hơn. Em nghĩ ra được bao nhiêu thí nghiệm khác nhau?",
          why: "Chỉ thay đổi một điều và giữ nguyên mọi điều khác là cách nhà khoa học biết chắc nguyên nhân của một kết quả.",
          factors: [
            { id: "force", text: "độ lớn lực kéo" },
            { id: "dist", text: "khoảng cách từ bản lề tới chỗ kéo" },
            { id: "colour", text: "màu sơn của cánh cửa" }
          ],
          outcomes: [
            { id: "moment", text: "moment lực (tác dụng làm quay cánh cửa)" }
          ],
          links: [
            { change: "force", measure: "moment", effect: "up" },
            { change: "dist", measure: "moment", effect: "up" },
            { change: "colour", measure: "moment", effect: "same" }
          ],
          sample: { change: "dist", measure: "moment", keep: ["force", "colour"], effect: "up" }
        },
        {
          id: "3.4-x3", type: "predict",
          ask: "Vy (360 N) và em trai (450 N) ngồi ở hai đầu bập bênh, CÙNG cách điểm tựa 1.5 m. Bập bênh sẽ thế nào?",
          why: "Dự đoán bằng moment, không phải bằng cảm giác, là cách em giải mọi bài về đòn bẩy.",
          options: ["Nghiêng về phía Vy", "Cân bằng", "Nghiêng về phía em trai"],
          answer: 2,
          reasons: [
            "Cùng khoảng cách, trọng lượng lớn hơn tạo moment lớn hơn",
            "Cùng khoảng cách thì bập bênh luôn cân bằng",
            "Người nhẹ hơn dễ nảy lên nên phía Vy chìm xuống"
          ],
          reason: 0,
          observe: "Phía em trai chìm xuống: moment của em trai là 450 × 1.5 = 675 N m, lớn hơn moment của Vy 360 × 1.5 = 540 N m.",
          sample: { option: 2, reason: 0 }
        }
      ],
      "3.5": [
        {
          id: "3.5-x1", type: "odd",
          ask: "Cái nào khác loại? Năm thứ liên quan đến áp suất – tìm cho mỗi thứ một lý do khiến chỉ nó khác.",
          why: "Phân loại theo nhiều cách giúp em nhớ: lúc nào cần diện tích lớn, lúc nào cần diện tích nhỏ.",
          items: ["chân lạc đà", "mũi đinh", "giường đinh", "lưỡi dao sắc", "đầu ghim"],
          props: [
            { id: "large", text: "dùng diện tích lớn để giảm áp suất", has: [0, 2, 4] },
            { id: "small", text: "dùng diện tích nhỏ để tăng áp suất", has: [1, 3] },
            { id: "animal", text: "là một bộ phận của cơ thể con vật", has: [0] },
            { id: "many", text: "chia trọng lượng cho hàng trăm mũi nhọn", has: [2] },
            { id: "edge", text: "có một cạnh dài và mảnh để cắt", has: [3] },
            { id: "thumb", text: "là chỗ ngón tay cái ấn vào", has: [4] },
            { id: "hammer", text: "được búa đóng vào gỗ", has: [1] }
          ],
          sample: { item: 4, prop: "thumb" }
        },
        {
          id: "3.5-x2", type: "whatif", base: 1.2, unitLabel: "N/mm²",
          ask: "Ở ví dụ, người nặng 600 N nằm trên 1000 chiếc đinh (mỗi mũi 0.5 mm²) chịu áp suất 1.2 N/mm². Nếu chỉ còn 500 chiếc đinh như thế, áp suất là bao nhiêu N/mm²?",
          why: "Đoán áp suất khi diện tích thay đổi giúp em hiểu vì sao giường đinh cần thật nhiều đinh.",
          answer: function () { return 600 / (500 * 0.5); },
          tol: 0.01,
          reasons: [
            "Tổng diện tích chỉ còn một nửa nên áp suất gấp đôi",
            "Ít đinh hơn thì người nhẹ hơn nên áp suất giảm",
            "Số đinh không ảnh hưởng vì mỗi mũi đinh vẫn 0.5 mm²"
          ],
          reason: 0,
          sample: { guess: "2.4", reason: 0 }
        },
        {
          id: "3.5-x3", type: "fair",
          ask: "Em đặt một khối gỗ lên khay cát. Thiết kế thí nghiệm công bằng để tìm điều gì làm áp suất của khối lên cát thay đổi. Em nghĩ ra được bao nhiêu thí nghiệm?",
          why: "Tách riêng tác dụng của lực và của diện tích là chìa khóa để hiểu công thức áp suất = lực ÷ diện tích.",
          factors: [
            { id: "weight", text: "trọng lượng đặt lên khối" },
            { id: "area", text: "diện tích mặt khối chạm cát" },
            { id: "colour", text: "màu sơn của khối" }
          ],
          outcomes: [
            { id: "pressure", text: "áp suất của khối lên mặt cát" }
          ],
          links: [
            { change: "weight", measure: "pressure", effect: "up" },
            { change: "area", measure: "pressure", effect: "down" },
            { change: "colour", measure: "pressure", effect: "same" }
          ],
          sample: { change: "area", measure: "pressure", keep: ["weight", "colour"], effect: "down" }
        }
      ],
      "3.6": [
        {
          id: "3.6-x1", type: "predict",
          ask: "Em lặn từ độ sâu 1 m xuống đáy bể bơi sâu 3 m. Tai em cảm thấy thế nào?",
          why: "Hiểu vì sao áp suất tăng theo độ sâu giúp em giải thích những điều gặp khi bơi lặn.",
          options: ["Bị ép ít hơn", "Như cũ", "Bị ép nhiều hơn"],
          answer: 2,
          reasons: [
            "Sâu hơn thì có nhiều nước phía trên hơn, trọng lượng nước đè xuống lớn hơn",
            "Áp suất chất lỏng như nhau theo mọi hướng nên ở độ sâu nào cũng như nhau",
            "Nước dưới đáy lạnh hơn nên nhẹ hơn"
          ],
          reason: 0,
          observe: "Tai bị ép nhiều hơn ở đáy bể. «Như nhau theo mọi hướng» là ở CÙNG một độ sâu; xuống sâu hơn thì áp suất lớn hơn.",
          sample: { option: 2, reason: 0 }
        },
        {
          id: "3.6-x2", type: "odd",
          ask: "Cái nào khác loại? Tìm cho mỗi thứ một lý do khiến chỉ nó khác ba thứ còn lại.",
          why: "Nhìn bốn trường hợp áp suất theo nhiều góc giúp em nhớ áp suất thay đổi do độ sâu, số hạt hay nhiệt độ.",
          items: ["không khí trong lốp xe", "nước sau tường đập", "không khí trên đỉnh núi", "hơi nước trong nồi áp suất"],
          props: [
            { id: "gas", text: "là chất khí", has: [0, 2, 3] },
            { id: "move", text: "áp suất do các hạt chuyển động hỗn loạn gây ra", has: [0, 1, 2, 3] },
            { id: "low", text: "áp suất thấp hơn so với ở mực nước biển", has: [2] },
            { id: "hot", text: "áp suất tăng vì được đun nóng", has: [3] },
            { id: "pump", text: "áp suất tăng vì được bơm thêm hạt khí", has: [0] },
            { id: "depth", text: "áp suất lớn nhất ở chỗ sâu nhất nên tường làm dày ở chân", has: [1] }
          ],
          sample: { item: 3, prop: "hot" }
        },
        {
          id: "3.6-x3", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với khí trong một bình kín để tìm điều gì làm áp suất khí thay đổi. Em nghĩ ra được bao nhiêu thí nghiệm?",
          why: "Biết đúng hai thứ làm áp suất khí tăng giúp em hiểu lốp xe, bóng bay và nồi áp suất.",
          factors: [
            { id: "number", text: "số hạt khí trong bình" },
            { id: "temp", text: "nhiệt độ của khí" },
            { id: "colour", text: "màu của bình" }
          ],
          outcomes: [
            { id: "pressure", text: "áp suất khí trong bình" }
          ],
          links: [
            { change: "number", measure: "pressure", effect: "up" },
            { change: "temp", measure: "pressure", effect: "up" },
            { change: "colour", measure: "pressure", effect: "same" }
          ],
          sample: { change: "temp", measure: "pressure", keep: ["number", "colour"], effect: "up" }
        }
      ],
      "3.7": [
        {
          id: "3.7-x1", type: "predict",
          ask: "Em nhỏ nhẹ một giọt mực xuống đáy cốc nước rồi để yên, không khuấy. Một ngày sau, cốc nước thế nào?",
          why: "Dự đoán trước giúp em thấy: các hạt tự chuyển động, không cần ai khuấy.",
          options: ["Mực vẫn đọng thành giọt dưới đáy", "Màu mực lan đều khắp cốc", "Mực nổi hết lên mặt nước"],
          answer: 1,
          reasons: [
            "Hạt chuyển động hỗn loạn nên mực khuếch tán cho tới khi nồng độ đều khắp cốc",
            "Không khuấy thì không có gì làm mực di chuyển",
            "Mực nhẹ hơn nước nên nổi lên"
          ],
          reason: 0,
          observe: "Màu mực lan đều khắp cốc. Hạt mực và hạt nước luôn chuyển động hỗn loạn, nên mực đi từ chỗ nồng độ cao tới chỗ nồng độ thấp – đó là khuếch tán.",
          sample: { option: 1, reason: 0 }
        },
        {
          id: "3.7-x2", type: "fair",
          ask: "Thiết kế thí nghiệm công bằng với mực và cốc nước để tìm điều gì làm khuếch tán nhanh hơn. Em nghĩ ra được bao nhiêu thí nghiệm?",
          why: "Đây chính là cách nhà khoa học tìm ra hai yếu tố làm khuếch tán nhanh hơn.",
          factors: [
            { id: "temp", text: "nhiệt độ của nước" },
            { id: "diff", text: "chênh lệch nồng độ (mực đậm đặc hay pha loãng)" },
            { id: "colour", text: "màu của mực (xanh hay đỏ)" }
          ],
          outcomes: [
            { id: "speed", text: "tốc độ khuếch tán của mực" }
          ],
          links: [
            { change: "temp", measure: "speed", effect: "up" },
            { change: "diff", measure: "speed", effect: "up" },
            { change: "colour", measure: "speed", effect: "same" }
          ],
          sample: { change: "diff", measure: "speed", keep: ["temp", "colour"], effect: "up" }
        },
        {
          id: "3.7-x3", type: "odd",
          ask: "Cái nào khác loại? Bốn ví dụ về khuếch tán – tìm cho mỗi ví dụ một lý do khiến chỉ nó khác.",
          why: "Nhận ra khuếch tán ở nhiều nơi khác nhau giúp em giải thích được những điều quen thuộc hằng ngày.",
          items: ["mùi phở lan ra từ quán", "giọt mực lan trong cốc nước", "trà lan màu trong nước nóng", "hai khí trộn vào nhau khi mở van"],
          props: [
            { id: "liquid", text: "xảy ra trong chất lỏng", has: [1, 2] },
            { id: "gas", text: "xảy ra trong chất khí", has: [0, 3] },
            { id: "random", text: "do các hạt chuyển động hỗn loạn", has: [0, 1, 2, 3] },
            { id: "hot", text: "nhanh hơn nhờ nhiệt độ cao", has: [2] },
            { id: "nose", text: "nhận ra được bằng mũi", has: [0] },
            { id: "both", text: "hai chất cùng khuếch tán theo hai chiều ngược nhau", has: [3] },
            { id: "pipette", text: "được thả vào bằng ống nhỏ giọt", has: [1] }
          ],
          sample: { item: 0, prop: "nose" }
        }
      ]
    },
    tr: {
      en: {
        "q.3.1-x1.ask": "A skydiver is falling very fast and then opens the parachute. What happens to the skydiver's movement just after, and a while later?",
        "q.3.1-x1.why": "Predicting before you look helps you catch what you still misunderstand about unbalanced forces.",
        "q.3.1-x1.options": ["Pulled back up into the sky for a moment", "Slows down, then falls steadily at a lower speed", "Stops in mid-air, then falls more and more slowly"],
        "q.3.1-x1.reasons": [
          "Air resistance is bigger than the weight, so the skydiver slows; as they slow, air resistance falls until it equals the weight",
          "The parachute makes an upward force, so the skydiver must go up",
          "When the parachute opens, the skydiver's weight gets smaller"
        ],
        "q.3.1-x1.observe": "The skydiver slows down but does not go up. When air resistance has fallen to equal the weight, the forces are balanced and the skydiver falls at a steady, low speed – safe for landing.",
        "q.3.1-x2.ask": "Which one doesn't belong? For each situation, find a reason that makes that one different from the other three.",
        "q.3.1-x2.why": "Looking at one group of situations in several ways fixes the rule: what balanced and unbalanced forces do to movement.",
        "q.3.1-x2.items": ["a book lying still on a desk", "a motorbike braking", "the Earth going round the Sun", "a skydiver falling at a constant speed"],
        "q.3.1-x2.props": ["the forces on it are balanced", "an unbalanced force acts on it", "it is not moving", "its speed is decreasing", "its direction of movement keeps changing", "it is moving steadily in a straight line"],
        "q.3.1-x3.ask": "In the example a pupil pushes a trolley with 120 N against 80 N of friction, so the unbalanced force is 40 N. If the pupil pushes with 200 N and friction is still 80 N, what is the unbalanced force in newtons?",
        "q.3.1-x3.why": "Working out the unbalanced force is the first step to knowing how strongly an object will speed up.",
        "q.3.1-x3.reasons": [
          "Take the smaller force from the larger one: 200 − 80, in the direction of the push",
          "Add all the forces: 200 + 80",
          "Still 40 N, because friction always grows with the push"
        ],
        "q.3.2-x1.ask": "In the example Mai walks 2.4 km at 2 m/s, which takes 1200 s. If Mai lived 3.6 km from school (still walking at 2 m/s), how many seconds would the walk take?",
        "q.3.2-x1.why": "Guessing a number before calculating builds the feel: at the same speed, a distance so many times longer takes so many times longer.",
        "q.3.2-x1.reasons": [
          "The distance is 1.5 times as long, so the time is 1.5 times as long: 3600 ÷ 2",
          "The speed has not changed, so the time does not change",
          "Work out 3.6 ÷ 2 without changing to metres"
        ],
        "q.3.2-x2.labels": ["Speed (m/s)", "Time (s)"],
        "q.3.2-x2.ask": "An object moves at a steady speed and covers exactly 120 m. Find possible (speed, time) pairs – any speed from walking to an aeroplane (no more than 200 m/s). If the time does not divide exactly, round to at least 2 decimal places.",
        "q.3.2-x2.why": "Seeing many speed–time pairs for one distance shows you that going twice as fast takes only half the time.",
        "q.3.2-x2.challengeText": "The speed is a decimal (not a whole number).",
        "q.3.2-x3.ask": "Lan cycles 6 km in 30 minutes, then stops to rest for 30 minutes. How does the average speed for the whole trip (60 minutes) compare with her speed while cycling?",
        "q.3.2-x3.why": "Knowing that stopped time counts too stops you making mistakes with the average speed of real journeys.",
        "q.3.2-x3.options": ["The same", "Half as much", "Twice as much"],
        "q.3.2-x3.reasons": [
          "The rest still counts in the total time, so the same 6 km takes twice as long",
          "She is not moving while resting, so that time is not counted",
          "Average speed is the highest speed on the trip"
        ],
        "q.3.2-x3.observe": "Cycling: 6 km in 0.5 hours = 12 km/h. The whole trip: 6 km in 1 hour = 6 km/h – only half, because the total time includes the stop.",
        "q.3.3-x1.ask": "You stand at the school gate for 5 minutes waiting for a friend. On your distance/time graph, what does those 5 minutes look like?",
        "q.3.3-x1.why": "Reading the shape of a graph is the skill you use to describe any journey without many words.",
        "q.3.3-x1.options": ["A straight line sloping up", "A horizontal line", "A vertical line"],
        "q.3.3-x1.reasons": [
          "The distance from the start does not change, but time keeps passing",
          "Standing still is like time stopping, so the line is vertical",
          "Standing still makes the distance go back to 0"
        ],
        "q.3.3-x1.observe": "A horizontal line: you are stationary (speed zero); the distance stays the same while the time increases.",
        "q.3.3-x2.ask": "Which one doesn't belong? Four straight parts of a distance/time graph. Find, for each part, a reason that makes only it different.",
        "q.3.3-x2.why": "Comparing parts of a graph helps you read it fast: going away or coming back, fast or slow, moving or stopped.",
        "q.3.3-x2.items": ["a gently sloping line going up", "a steep line going up", "a horizontal line", "a line sloping down"],
        "q.3.3-x2.props": ["the object is getting further from the start", "the object has a constant speed for the whole part", "moving away, but more slowly than the steep part", "moving away, covering more metres each second than the gentle part", "the object is moving", "the distance from the start is decreasing"],
        "q.3.3-x3.ask": "In the example the cyclist covers 1500 m in 250 s (including a 50 s stop), so the average speed is 6 m/s. If there had been no stop (the same parts of the ride, just without the 50 s stop), what would the average speed be?",
        "q.3.3-x3.why": "Seeing how a stop pulls the average speed down helps you read graphs and calculate more accurately.",
        "q.3.3-x3.reasons": [
          "The total time is now 250 − 50 = 200 s, so 1500 ÷ 200",
          "Stopping does not affect the average speed, so it is still 6 m/s",
          "Use only the first part: 600 ÷ 100"
        ],
        "q.3.4-x1.labels": ["Weight (N)", "Distance (m)"],
        "q.3.4-x1.ask": "Vy weighs 360 N and sits 1.5 m from the pivot of a seesaw. Someone sits on the other side, no more than 3 m from the pivot. Find (weight in whole newtons, distance) pairs that make the seesaw balance. If the distance does not divide exactly, round to at least 2 decimal places.",
        "q.3.4-x1.why": "Finding many ways to balance the same moment shows you clearly: the heavier person must sit closer to the pivot.",
        "q.3.4-x1.challengeText": "The person on the other side weighs more than 600 N.",
        "q.3.4-x2.ask": "Design fair tests with a door and a forcemeter to find what makes the moment bigger. How many different tests can you think of?",
        "q.3.4-x2.why": "Changing one thing and keeping everything else the same is how scientists know for sure what causes a result.",
        "q.3.4-x2.factors": ["the size of the pull", "the distance from the hinges to where you pull", "the colour of the door's paint"],
        "q.3.4-x2.outcomes": ["the moment (the turning effect on the door)"],
        "q.3.4-x3.ask": "Vy (360 N) and her brother (450 N) sit at the two ends of a seesaw, BOTH 1.5 m from the pivot. What will the seesaw do?",
        "q.3.4-x3.why": "Predicting with moments, not with a feeling, is how you solve every lever problem.",
        "q.3.4-x3.options": ["Tip down on Vy's side", "Balance", "Tip down on her brother's side"],
        "q.3.4-x3.reasons": [
          "At the same distance, the bigger weight makes the bigger moment",
          "At the same distance a seesaw always balances",
          "The lighter person bounces up more easily, so Vy's side goes down"
        ],
        "q.3.4-x3.observe": "Her brother's side goes down: his moment is 450 × 1.5 = 675 N m, bigger than Vy's 360 × 1.5 = 540 N m.",
        "q.3.5-x1.ask": "Which one doesn't belong? Five things to do with pressure – find, for each one, a reason that makes only it different.",
        "q.3.5-x1.why": "Sorting in several ways helps you remember when a large area is needed and when a small one is.",
        "q.3.5-x1.items": ["a camel's feet", "the point of a nail", "a bed of nails", "a sharp knife blade", "the head of a pin"],
        "q.3.5-x1.props": ["uses a large area to decrease pressure", "uses a small area to increase pressure", "is part of an animal's body", "shares the weight between hundreds of sharp points", "has a long, thin edge for cutting", "is where your thumb presses", "is hammered into wood"],
        "q.3.5-x2.ask": "In the example a person weighing 600 N lies on 1000 nails (each point 0.5 mm²) and feels a pressure of 1.2 N/mm². If there were only 500 of these nails, what would the pressure be in N/mm²?",
        "q.3.5-x2.why": "Predicting the pressure when the area changes helps you see why a bed of nails needs so many nails.",
        "q.3.5-x2.reasons": [
          "The total area is halved, so the pressure doubles",
          "Fewer nails make the person lighter, so the pressure falls",
          "The number of nails does not matter, because each point is still 0.5 mm²"
        ],
        "q.3.5-x3.ask": "You put a wooden block on a tray of sand. Design fair tests to find what changes the pressure of the block on the sand. How many tests can you think of?",
        "q.3.5-x3.why": "Separating the effect of the force from the effect of the area is the key to the equation pressure = force ÷ area.",
        "q.3.5-x3.factors": ["the weight put on the block", "the area of the block's face touching the sand", "the colour of the block's paint"],
        "q.3.5-x3.outcomes": ["the pressure of the block on the sand"],
        "q.3.6-x1.ask": "You dive from 1 m deep down to the bottom of a pool 3 m deep. How do your ears feel?",
        "q.3.6-x1.why": "Understanding why pressure increases with depth helps you explain what you notice when swimming and diving.",
        "q.3.6-x1.options": ["Less squeezed", "The same", "More squeezed"],
        "q.3.6-x1.reasons": [
          "Deeper down there is more water above, so a bigger weight of water presses down",
          "Pressure in a liquid is equal in all directions, so it is the same at every depth",
          "The water at the bottom is colder, so it is lighter"
        ],
        "q.3.6-x1.observe": "Your ears are squeezed more at the bottom. 'Equal in all directions' is true at the SAME depth; deeper down the pressure is bigger.",
        "q.3.6-x2.ask": "Which one doesn't belong? Find, for each one, a reason that makes it different from the other three.",
        "q.3.6-x2.why": "Looking at four pressure cases in several ways helps you remember that pressure changes with depth, number of particles or temperature.",
        "q.3.6-x2.items": ["the air in a tyre", "the water behind a dam wall", "the air on a mountain top", "the steam in a pressure cooker"],
        "q.3.6-x2.props": ["is a gas", "its pressure comes from particles moving randomly", "its pressure is lower than at sea level", "its pressure rises because it is heated", "its pressure rises because more gas particles are pumped in", "its pressure is greatest at the deepest point, so the wall is thick at the bottom"],
        "q.3.6-x3.ask": "Design fair tests with the gas in a closed container to find what changes the gas pressure. How many tests can you think of?",
        "q.3.6-x3.why": "Knowing the two things that raise gas pressure helps you understand tyres, balloons and pressure cookers.",
        "q.3.6-x3.factors": ["the number of gas particles in the container", "the temperature of the gas", "the colour of the container"],
        "q.3.6-x3.outcomes": ["the gas pressure in the container"],
        "q.3.7-x1.ask": "You gently put one drop of ink at the bottom of a glass of water and leave it still, without stirring. What does the glass look like a day later?",
        "q.3.7-x1.why": "Predicting first helps you see that particles move by themselves – nobody needs to stir them.",
        "q.3.7-x1.options": ["The ink is still a drop at the bottom", "The ink colour has spread evenly through the glass", "All the ink has floated to the top"],
        "q.3.7-x1.reasons": [
          "Particles move randomly, so the ink diffuses until its concentration is the same everywhere",
          "Without stirring, nothing makes the ink move",
          "Ink is lighter than water, so it floats up"
        ],
        "q.3.7-x1.observe": "The ink colour spreads evenly through the glass. Ink and water particles are always moving randomly, so the ink moves from high to low concentration – that is diffusion.",
        "q.3.7-x2.ask": "Design fair tests with ink and glasses of water to find what makes diffusion faster. How many tests can you think of?",
        "q.3.7-x2.why": "This is exactly how scientists found the two factors that speed up diffusion.",
        "q.3.7-x2.factors": ["the temperature of the water", "the difference in concentration (strong or diluted ink)", "the colour of the ink (blue or red)"],
        "q.3.7-x2.outcomes": ["the speed of diffusion of the ink"],
        "q.3.7-x3.ask": "Which one doesn't belong? Four examples of diffusion – find, for each one, a reason that makes only it different.",
        "q.3.7-x3.why": "Spotting diffusion in many places helps you explain everyday things.",
        "q.3.7-x3.items": ["the smell of phở spreading from a stall", "a drop of ink spreading in a glass of water", "tea colouring hot water", "two gases mixing when a tap is opened"],
        "q.3.7-x3.props": ["happens in a liquid", "happens in a gas", "is caused by particles moving randomly", "is faster because of a high temperature", "can be noticed with your nose", "two substances diffuse in opposite directions at once", "is added with a dropper pipette"]
      },
      vi: {}
    }
  });
})();
