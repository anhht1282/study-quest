// 🧊 Concept models · Maths units 9–16 (Stage 7 and Stage 8): which unit shows which model, and the words
// beside it. The models themselves: js/world3d/models-math-b.js. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};
MQ.worldModels = MQ.worldModels || { of: {}, info: {} };
(function (M) {
  const of = {
    "7": { 9: "mb-sequence", 10: "mb-percent-grid", 11: "mb-graph-plot", 12: "mb-ratio-share", 13: "mb-probability", 14: "mb-transform", 15: "mb-triangle-cuboid", 16: "mb-charts" },
    "8": { 9: "mb-function-machine", 10: "mb-percent-change", 11: "mb-gradient", 12: "mb-proportion", 13: "mb-probability", 14: "mb-bearing", 15: "mb-parallelogram-prism", 16: "mb-time-series" }
  };
  Object.keys(of).forEach(function (b) { M.of[b] = Object.assign(M.of[b] || {}, of[b]); });
  Object.assign(M.info, {
    "mb-sequence": {
      title: { vi: "Dãy số lớn dần: 2n + 1", en: "A growing pattern: 2n + 1" },
      text: {
        vi: "Mỗi hình có nhiều hơn hình trước 2 khối, nên quy tắc từ số hạng này sang số hạng sau là “cộng 2”. Hình thứ n có 2n + 1 khối: đó là số hạng thứ n.",
        en: "Each pattern has 2 more blocks than the one before, so the term-to-term rule is “add 2”. Pattern number n has 2n + 1 blocks: that is the nth term."
      },
      watch: {
        vi: "Nhìn hai khối vàng rơi thêm vào mỗi hình và các con số 3, 5, 7, 9 lần lượt hiện ra.",
        en: "Watch two gold blocks drop onto each pattern as the numbers 3, 5, 7, 9 appear."
      }
    },
    "mb-function-machine": {
      title: { vi: "Máy hàm số: ×2 rồi +1", en: "Function machine: ×2 then +1" },
      text: {
        vi: "Máy hàm số nhận một số x, làm lần lượt từng phép tính rồi cho ra y. Ở đây máy nhân đôi rồi cộng 1, nên y = 2x + 1.",
        en: "A function machine takes an input x, does each operation in order and gives an output y. This one doubles and then adds 1, so y = 2x + 1."
      },
      watch: {
        vi: "Đếm số hạt đi vào và số hạt đi ra sau mỗi máy: 1 → 3, 2 → 5, 3 → 7.",
        en: "Count the beads going in and coming out of each machine: 1 → 3, 2 → 5, 3 → 7."
      }
    },
    "mb-percent-grid": {
      title: { vi: "Phân số, số thập phân, phần trăm", en: "Fractions, decimals, percentages" },
      text: {
        vi: "Phần trăm nghĩa là “trên 100”. Bảng có 100 ô: tô 25 ô là 25%, cũng chính là ¼ và 0,25. Cùng một lượng, ba cách viết.",
        en: "Per cent means “out of 100”. On a grid of 100 squares, 25 coloured squares are 25%, which is also ¼ and 0.25. One amount, three ways to write it."
      },
      watch: {
        vi: "Xem các ô vàng nổi lên theo từng cột 10 ô, và chú ý 7% chỉ là 7 ô nhỏ: 0,07 chứ không phải 0,7.",
        en: "Watch the gold squares rise column by column, and notice that 7% is only 7 small squares: 0.07, not 0.7."
      }
    },
    "mb-percent-change": {
      title: { vi: "Tăng, giảm phần trăm bằng hệ số nhân", en: "Percentage change with a multiplier" },
      text: {
        vi: "Tăng 20% nghĩa là có 100% + 20% = 120% lượng ban đầu, nên nhân với 1,2. Giảm 20% còn lại 80%, nên nhân với 0,8.",
        en: "A 20% increase gives 100% + 20% = 120% of the original, so multiply by 1.2. A 20% decrease leaves 80%, so multiply by 0.8."
      },
      watch: {
        vi: "Cột bên trái luôn là 100%. So cột bên phải với vạch sáng khi thêm hai tầng, rồi khi bớt hai tầng.",
        en: "The left tower is always 100%. Compare the right tower with the glowing level when two slabs are added, then taken away."
      }
    },
    "mb-graph-plot": {
      title: { vi: "Vẽ đồ thị y = x + 1", en: "Plotting y = x + 1" },
      text: {
        vi: "Mỗi cặp (x, y) trong bảng giá trị là một điểm. Các điểm của y = x + 1 nằm thẳng hàng. Đường y = 3 song song với trục x, đường x = 2 song song với trục y.",
        en: "Each pair (x, y) in the table of values is one point. The points of y = x + 1 lie on a straight line. The line y = 3 is parallel to the x-axis, and x = 2 is parallel to the y-axis."
      },
      watch: {
        vi: "Xem từng điểm bay từ bảng lên lưới: sang phải 1 ô thì lên cao thêm 1 ô, rồi đường thẳng vàng nối tất cả lại.",
        en: "Watch each point fly from the table onto the grid: one step right, one step higher, then the gold line joins them all."
      }
    },
    "mb-gradient": {
      title: { vi: "Hệ số góc và tung độ gốc", en: "Gradient and intercept" },
      text: {
        vi: "Trong y = mx + c, m là hệ số góc (độ dốc): sang phải 1 đơn vị thì đường thẳng lên m đơn vị. c là tung độ gốc: nơi đường thẳng cắt trục y.",
        en: "In y = mx + c, m is the gradient: for every 1 unit across, the line goes up m units. c is the y-intercept: where the line crosses the y-axis."
      },
      watch: {
        vi: "Nhìn bậc thang: bước ngang luôn là 1, bước đứng màu đỏ là m. Khi m âm, đường thẳng dốc xuống. Sau đó c thay đổi và cả đường trượt lên xuống.",
        en: "Look at the staircase: each step across is 1, the red step up is m. When m is negative the line slopes down. Then c changes and the whole line slides up and down."
      }
    },
    "mb-ratio-share": {
      title: { vi: "Chia 15 theo tỉ lệ 2 : 3", en: "Sharing 15 in the ratio 2 : 3" },
      text: {
        vi: "Tỉ lệ 2 : 3 có tất cả 2 + 3 = 5 phần bằng nhau. 15 ÷ 5 = 3 nên mỗi phần là 3: bên xanh được 2 × 3 = 6, bên cam được 3 × 3 = 9.",
        en: "The ratio 2 : 3 has 2 + 3 = 5 equal parts. 15 ÷ 5 = 3, so each part is 3: blue gets 2 × 3 = 6 and orange gets 3 × 3 = 9."
      },
      watch: {
        vi: "Mỗi lượt chia, bên xanh nhận 2 viên và bên cam nhận 3 viên, cho đến khi hết 15 viên.",
        en: "In every round blue gets 2 gems and orange gets 3, until all 15 are shared out."
      }
    },
    "mb-proportion": {
      title: { vi: "Tỉ lệ thuận: 1 hộp ↔ 3 đồng xu", en: "Direct proportion: 1 box ↔ 3 coins" },
      text: {
        vi: "Hai đại lượng tỉ lệ thuận khi cái này gấp đôi thì cái kia cũng gấp đôi. Tỉ lệ luôn là 1 : 3, nên số đồng xu = 3 × số hộp.",
        en: "Two quantities are in direct proportion when doubling one doubles the other. The ratio is always 1 : 3, so coins = 3 × boxes."
      },
      watch: {
        vi: "So chồng hộp xanh với chồng xu vàng ở mỗi cột, rồi xem đỉnh các chồng xu nằm trên cùng một đường thẳng.",
        en: "Compare the blue boxes with the gold coins in each column, then see the tops of the coin stacks lie on one straight line."
      }
    },
    "mb-probability": {
      title: { vi: "Xác suất thực nghiệm và lí thuyết", en: "Experimental and theoretical probability" },
      text: {
        vi: "Vòng quay có 4 phần bằng nhau nên xác suất lí thuyết của mỗi màu là ¼. Xác suất thực nghiệm = số lần xảy ra ÷ số lần thử; thử càng nhiều lần thì nó càng gần ¼.",
        en: "The spinner has 4 equal sectors, so the theoretical probability of each colour is ¼. Experimental probability = times it happened ÷ number of trials; the more trials, the closer it gets to ¼."
      },
      watch: {
        vi: "Sau 4 lần quay các cột rất lệch nhau; đến 100 lần thì chúng gần chạm vạch ¼. Viên đỏ trên thang 0–1 cũng trượt dần về ¼.",
        en: "After 4 spins the columns are very uneven; by 100 spins they nearly touch the ¼ level. The red marker on the 0–1 scale also drifts towards ¼."
      }
    },
    "mb-transform": {
      title: { vi: "Bốn phép biến hình", en: "Four transformations" },
      text: {
        vi: "Tịnh tiến: trượt hình đi. Đối xứng trục: lật hình qua đường gương. Quay: xoay hình quanh một tâm. Ba phép này giữ nguyên kích thước; phép phóng to ×2 làm mọi cạnh dài gấp đôi.",
        en: "Translation slides the shape. Reflection flips it over a mirror line. Rotation turns it about a centre. These three keep the size; an enlargement ×2 makes every side twice as long."
      },
      watch: {
        vi: "Hình mờ là vật ban đầu, hình hồng là ảnh. Nhìn điểm vàng: tâm quay, rồi tâm phóng to với các tia đi qua các đỉnh.",
        en: "The pale shape is the object, the pink one is the image. Look for the gold dot: the centre of rotation, then the centre of enlargement with rays through the corners."
      }
    },
    "mb-bearing": {
      title: { vi: "Góc phương vị", en: "Bearings" },
      text: {
        vi: "Góc phương vị cho biết hướng đi: bắt đầu từ hướng Bắc, quay theo chiều kim đồng hồ, và luôn viết bằng ba chữ số, ví dụ 060°.",
        en: "A bearing gives a direction: start facing north, turn clockwise, and always write three figures, for example 060°."
      },
      watch: {
        vi: "Mũi tên xanh chỉ hướng Bắc. Mũi tên đỏ quay theo chiều kim đồng hồ đến 060°, 135° rồi 250°, để lại một cung sáng.",
        en: "The blue arrow points north. The red arrow sweeps clockwise to 060°, 135° and then 250°, leaving a glowing arc."
      }
    },
    "mb-triangle-cuboid": {
      title: { vi: "Diện tích tam giác, thể tích hình hộp", en: "Triangle area and cuboid volume" },
      text: {
        vi: "Hai tam giác bằng nhau ghép thành một hình chữ nhật, nên diện tích tam giác = ½ × đáy × chiều cao. Thể tích hình hộp chữ nhật = dài × rộng × cao: số khối lập phương đơn vị xếp đầy nó.",
        en: "Two equal triangles make a rectangle, so the area of a triangle = ½ × base × height. The volume of a cuboid = length × width × height: the number of unit cubes that fill it."
      },
      watch: {
        vi: "Tam giác vàng xoay nửa vòng để ghép thành hình chữ nhật. Sau đó đếm từng tầng 12 khối: 12, 24, 36.",
        en: "The gold triangle makes a half turn to complete the rectangle. Then count the layers of 12 cubes: 12, 24, 36."
      }
    },
    "mb-parallelogram-prism": {
      title: { vi: "Hình bình hành và lăng trụ tam giác", en: "Parallelogram and triangular prism" },
      text: {
        vi: "Cắt một tam giác ở đầu hình bình hành rồi ghép sang đầu kia sẽ được hình chữ nhật, nên diện tích = đáy × chiều cao. Thể tích lăng trụ = diện tích mặt cắt × chiều dài.",
        en: "Cut a triangle off one end of a parallelogram and move it to the other end to get a rectangle, so area = base × height. The volume of a prism = area of cross-section × length."
      },
      watch: {
        vi: "Miếng vàng trượt sang phải mà diện tích không đổi. Sau đó mặt tam giác A quét dọc theo chiều dài L để tạo thành lăng trụ.",
        en: "The gold piece slides to the right and the area stays the same. Then the triangle A sweeps along the length L to build the prism."
      }
    },
    "mb-charts": {
      title: { vi: "Cùng dữ liệu: biểu đồ cột và tròn", en: "Same data: bar chart and pie chart" },
      text: {
        vi: "20 câu trả lời có thể vẽ thành biểu đồ cột (so sánh số lượng) hoặc biểu đồ tròn (so sánh phần của tổng thể). Mỗi câu trả lời chiếm 360° ÷ 20 = 18° của hình tròn.",
        en: "The same 20 answers can be shown as a bar chart (to compare amounts) or a pie chart (to compare shares of the whole). Each answer takes 360° ÷ 20 = 18° of the circle."
      },
      watch: {
        vi: "Mỗi khối trong cột nháy lên khi miếng 18° của nó xuất hiện trong hình tròn: cột cao 8 khối thành hình quạt 144°.",
        en: "Each block in a bar flashes as its 18° slice appears in the pie: the bar of 8 blocks becomes a 144° sector."
      }
    },
    "mb-time-series": {
      title: { vi: "Biểu đồ chuỗi thời gian", en: "Time series graph" },
      text: {
        vi: "Biểu đồ chuỗi thời gian vẽ các số đo theo thứ tự thời gian rồi nối các điểm lại, giúp ta thấy xu hướng: tăng, giảm hay lên xuống thất thường.",
        en: "A time series graph plots readings in time order and joins the points, so you can see the trend: rising, falling or going up and down."
      },
      watch: {
        vi: "Hai đường được vẽ dần từ trái sang phải. Có lúc lên xuống nhẹ, nhưng nhìn tổng thể đường cam đi lên còn đường xanh đi xuống.",
        en: "The two lines are drawn from left to right. There are small ups and downs, but overall the orange line rises and the teal line falls."
      }
    }
  });
})(MQ.worldModels);
