// 📖 Book figures of Unit 11 "Graphs" (Learner's Book 7, pages 225–244), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 11.1 Functions ----
  {
    book: "7", unit: 11, sec: "11.1", at: 1, page: 226,
    title: { vi: "Tuổi của Maryam và Jamal: hàm số m = j + 6", en: "The ages of Maryam and Jamal: the function m = j + 6" },
    grid: { rows: [["Jamal", 2, 11, "j"], ["Maryam", 8, 17, "j + 6"]], head: 0, side: true, hide: [[1, 1], [1, 2], [1, 3]] },
    steps: [
      { say: { vi: "Maryam hơn em trai Jamal 6 tuổi.", en: "Maryam is 6 years older than her brother Jamal." }, show: [{ calc: "Maryam = Jamal + 6" }] },
      { say: { vi: "Khi Jamal 2 tuổi thì Maryam 8 tuổi.", en: "When Jamal is 2 years old, then Maryam is 8 years old." }, show: [{ reveal: [[1, 1]] }, { calc: "2 + 6 = 8" }] },
      { say: { vi: "Khi Jamal 11 tuổi thì Maryam 17 tuổi.", en: "When Jamal is 11 years old, then Maryam is 17 years old." }, show: [{ reveal: [[1, 2]] }, { calc: "11 + 6 = 17" }] },
      { say: { vi: "Em không biết tuổi của hai bạn lúc này. Gọi tuổi Maryam là m và tuổi Jamal là j: m lớn hơn j là 6.", en: "You do not know their ages now. Say that Maryam is m years old and Jamal is j years old: m is 6 more than j." }, show: [{ reveal: [[1, 3]] }, { calc: "m = j + 6" }] },
      { say: { vi: "m và j là hai biến: chúng nhận được nhiều giá trị khác nhau. Hàm số m = j + 6 cho biết mối liên hệ giữa hai biến đó.", en: "m and j are variables: they can have different values. The function m = j + 6 shows the relationship between the two variables." }, show: [{ hl: [[0, 3], [1, 3]] }, { calc: "m = j + 6" }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.1", at: 3, page: 227,
    title: { vi: "Ví dụ mẫu 11.1: đổi tiền", en: "Worked example 11.1: exchanging money" },
    graph: { x: [0, 10], y: [0.1, 6.1], plain: true, h: 240 },
    steps: [
      { say: { vi: "a i) 1 đô la Hồng Kông (HK$1) đổi được 9 rupee Ấn Độ (₹9). Vậy HK$20 đổi được 20 lần như thế.", en: "a i) You can exchange 1 Hong Kong dollar (HK$1) for 9 Indian rupees (₹9). So HK$20 gives 20 times as much." }, show: [{ rect: { from: [1, 4.5], to: [3.6, 5.5], label: "HK$20" } }, { arrow: { from: [3.9, 5], to: [6.1, 5], label: "× 9" } }, { rect: { from: [6.4, 4.5], to: [9, 5.5], fill: "c", label: "₹180" } }, { calc: "20 × 9 = 180 Indian rupees" }] },
      { say: { vi: "a ii) Với d đô la Hồng Kông và r rupee: số rupee luôn gấp 9 lần số đô la.", en: "a ii) For d Hong Kong dollars and r Indian rupees: the number of rupees is always 9 times the number of dollars." }, show: [{ rect: { from: [1, 2.6], to: [3.6, 3.6], label: "d" } }, { arrow: { from: [3.9, 3.1], to: [6.1, 3.1], label: "× 9" } }, { rect: { from: [6.4, 2.6], to: [9, 3.6], fill: "c", label: "r" } }, { calc: "r = 9d" }] },
      { say: { vi: "b) Một hàm khác: x đô la Mỹ đổi được y rupee Ấn Độ, với y = 70x.", en: "b) Another function: you can exchange x US dollars for y Indian rupees, where y = 70x." }, show: [{ rect: { from: [1, 0.7], to: [3.6, 1.7], label: "x" } }, { arrow: { from: [3.9, 1.2], to: [6.1, 1.2], label: "× 70" } }, { rect: { from: [6.4, 0.7], to: [9, 1.7], fill: "d", label: "y" } }, { calc: "y = 70x" }] },
      { say: { vi: "Nói bằng lời, hàm này có nghĩa là: 1 đô la Mỹ (US$1) đổi được 70 rupee Ấn Độ (₹70).", en: "In words, this function means: you can exchange 1 US dollar (US$1) for 70 Indian rupees (₹70)." }, show: [{ calc: "US$1 = ₹70" }] }
    ]
  },
  // ---- 11.2 Graphs of functions ----
  {
    book: "7", unit: 11, sec: "11.2", at: 1, page: 229,
    title: { vi: "Bảng giá trị và đồ thị của y = x + 3", en: "Table of values and graph of y = x + 3" },
    table: { x: [-4, -3, -2, -1, 0, 1, 2, 3, 4], y: [-1, 0, 1, 2, 3, 4, 5, 6, 7], xName: "x", yName: "y", rule: [1, 3] },
    graph: { x: [-4.6, 4.6], y: [-2.4, 7.6] },
    steps: [
      { say: { vi: "Đây là hàm số y = x + 3. Khi x = 2 thì y = 5.", en: "Here is the function y = x + 3. When x = 2, then y = 5." }, show: [{ calc: "x = 2:  y = 2 + 3 = 5" }, { cells: [6] }] },
      { say: { vi: "Khi x = −4 thì y = −1.", en: "When x = −4, then y = −1." }, show: [{ calc: "x = −4:  y = −4 + 3 = −1" }, { cells: [0] }] },
      { say: { vi: "Ghi các giá trị của x và giá trị tương ứng của y vào một bảng.", en: "Display the values of x and the corresponding values of y in a table." }, show: [{ cells: [1, 2, 3, 4, 5, 7, 8] }] },
      { say: { vi: "Dùng các giá trị này làm toạ độ: chấm các điểm (−4, −1), (−3, 0), (−2, 1)…", en: "Use these values as coordinates: plot the points (−4, −1), (−3, 0), (−2, 1) and so on." }, show: [{ point: { at: [-4, -1], on: [1, 3], label: true, below: true } }, { point: { at: [-3, 0], on: [1, 3] } }, { point: { at: [-2, 1], on: [1, 3], label: true, left: true } }] },
      { say: { vi: "Chấm nốt các điểm còn lại.", en: "Plot the rest of the points." }, show: [{ point: { at: [-1, 2], on: [1, 3] } }, { point: { at: [0, 3], on: [1, 3] } }, { point: { at: [1, 4], on: [1, 3] } }, { point: { at: [2, 5], on: [1, 3] } }, { point: { at: [3, 6], on: [1, 3] } }, { point: { at: [4, 7], on: [1, 3] } }] },
      { say: { vi: "Các điểm nằm trên một đường thẳng. Đây là đồ thị của y = x + 3.", en: "The points are in a straight line. This is a graph of y = x + 3." }, show: [{ line: { m: 1, c: 3, label: "y = x + 3", labelAt: 2.6 } }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.2", at: 2, page: 230,
    title: { vi: "Ví dụ mẫu 11.2 (a, b): hàm số y = 0.5x", en: "Worked example 11.2 (a, b): the function y = 0.5x" },
    table: { x: [-6, -3, 0, 3, 6], y: [-3, -1.5, 0, 1.5, 3], xName: "x", yName: "y", given: [0], rule: [0.5, 0] },
    graph: { x: [-7.6, 7.6], y: [-4.5, 4.5] },
    steps: [
      { say: { vi: "a) Giá trị của y bằng một nửa giá trị của x. Đề cho sẵn một ô; tính ô tiếp theo.", en: "a) The value of y is half the value of x. One cell is given; work out the next one." }, show: [{ calc: "x = −3:  y = 0.5 × −3 = −1.5" }, { cells: [1] }] },
      { say: { vi: "Điền hết bảng giá trị.", en: "Complete the table of values." }, show: [{ cells: [2, 3, 4] }] },
      { say: { vi: "b) Chấm các điểm của bảng lên lưới toạ độ.", en: "b) Plot the points from the table on the grid." }, show: [{ point: { at: [-6, -3], on: [0.5, 0] } }, { point: { at: [-3, -1.5], on: [0.5, 0] } }, { point: { at: [0, 0], on: [0.5, 0] } }, { point: { at: [3, 1.5], on: [0.5, 0] } }, { point: { at: [6, 3], on: [0.5, 0] } }] },
      { say: { vi: "Kẻ đường thẳng đi qua các điểm: đồ thị của y = 0.5x.", en: "Draw the straight line through the points: the graph of y = 0.5x." }, show: [{ line: { m: 0.5, c: 0, label: "y = 0.5x", labelAt: 5 } }] },
      { say: { vi: "Hình vẽ chỉ là một phần của đường thẳng. Đường thẳng kéo dài mãi về cả hai phía.", en: "The diagram shows only a part of the line. The line continues forever." }, show: [{ arrow: { from: [6.6, 3.3], to: [7.5, 3.75] } }, { arrow: { from: [-6.6, -3.3], to: [-7.5, -3.75] } }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.2", at: 3, page: 230,
    title: { vi: "Ví dụ mẫu 11.2 (c): điểm có nằm trên đường thẳng không?", en: "Worked example 11.2 (c): is the point on the line?" },
    graph: { x: [-28, 25], y: [-17, 34], xStep: 6, yStep: 6, xMinor: 3, yMinor: 3 },
    steps: [
      { say: { vi: "Đường thẳng y = 0.5x kéo dài mãi, nên có thể xét cả những điểm ở rất xa.", en: "The line y = 0.5x continues forever, so you can test points that are far away." }, show: [{ line: { m: 0.5, c: 0 } }, { note: { at: [21, 15], text: "y = 0.5x" } }] },
      { say: { vi: "Thay x = −24 vào hàm số: được y = −12. Vậy điểm (−24, −12) nằm trên đường thẳng.", en: "Substitute x = −24 into the function: you get y = −12. So the point (−24, −12) is on the line." }, show: [{ point: { at: [-24, -12], on: [0.5, 0], label: true, below: true } }, { calc: "x = −24:  y = 0.5 × −24 = −12" }] },
      { say: { vi: "Thay x = 15: được y = 7.5. Điểm nằm trên đường thẳng là (15, 7.5).", en: "Substitute x = 15: you get y = 7.5. The point on the line is (15, 7.5)." }, show: [{ point: { at: [15, 7.5], on: [0.5, 0], label: true, below: true } }, { calc: "x = 15:  y = 0.5 × 15 = 7.5" }] },
      { say: { vi: "Vậy điểm (15, 30) không nằm trên đường thẳng: nó ở phía trên đường thẳng.", en: "So the point (15, 30) is not on the line: it is above the line." }, show: [{ seg: { from: [15, 7.5], to: [15, 30], dash: true } }, { point: { at: [15, 30], label: true, left: true, color: "b" } }, { calc: "30 ≠ 7.5" }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.2", at: 5, page: 231,
    title: { vi: "Ví dụ mẫu 11.3: đổi lira Thổ Nhĩ Kỳ sang yên Nhật", en: "Worked example 11.3: Turkish lira to Japanese yen" },
    graph: { x: [0, 6.6], y: [0, 108], xStep: 2, xMinor: 1, yStep: 20, yMinor: 10, xLabel: { vi: "Lira Thổ Nhĩ Kỳ", en: "Turkish lira" }, yLabel: { vi: "Yên Nhật", en: "Japanese yen" } },
    steps: [
      { say: { vi: "5 lira Thổ Nhĩ Kỳ đổi được 90 yên Nhật. a) Vậy 1 lira đổi được bao nhiêu yên?", en: "You can exchange 5 Turkish lira for 90 Japanese yen. a) How many yen for 1 lira?" }, show: [{ calc: "90 ÷ 5 = 18 Japanese yen" }] },
      { say: { vi: "b) x lira đổi được y yên: số yên gấp 18 lần số lira.", en: "b) You can exchange x Turkish lira for y Japanese yen: the number of yen is 18 times the number of lira." }, show: [{ calc: "y = 18x" }] },
      { say: { vi: "c) Đồ thị đi qua hai điểm (0, 0) và (5, 90).", en: "c) The graph goes through the points (0, 0) and (5, 90)." }, show: [{ point: { at: [0, 0], on: [18, 0] } }, { point: { at: [5, 90], on: [18, 0], label: true, left: true } }] },
      { say: { vi: "Nối hai điểm bằng một đường thẳng. Chú ý: trên đồ thị này mỗi trục có một thang chia khác nhau.", en: "Join them with a straight line. Notice that in this graph there is a different scale on each axis." }, show: [{ line: { m: 18, c: 0 } }, { note: { at: [2.9, 66], text: "y = 18x", anchor: "end" } }] }
    ]
  },
  // ---- 11.3 Lines parallel to the axes ----
  {
    book: "7", unit: 11, sec: "11.3", at: 0, page: 234,
    title: { vi: "Hình chữ nhật ABCD và tên của bốn đường thẳng", en: "The rectangle ABCD and the names of its four lines" },
    graph: { x: [-5.6, 5.6], y: [-4.6, 4.6] },
    steps: [
      { say: { vi: "Đây là một hình chữ nhật. Các đỉnh: A (4, 2), B (4, −3), C (−2, −3) và D (−2, 2).", en: "This is a rectangle. The vertices are A (4, 2), B (4, −3), C (−2, −3) and D (−2, 2)." }, show: [{ poly: { pts: [[4, 2], [4, -3], [-2, -3], [-2, 2]], fill: "f" } }, { note: { at: [4.35, 2.4], text: "A" } }, { note: { at: [4.35, -3.45], text: "B" } }, { note: { at: [-2.35, -3.45], text: "C" } }, { note: { at: [-2.35, 2.4], text: "D" } }] },
      { say: { vi: "A và B nằm trên một đường song song với trục y. Đường này đi qua 4 trên trục x: tên của nó là x = 4.", en: "A and B are on a line parallel to the y-axis. This line passes through 4 on the x-axis: its name is x = 4." }, show: [{ seg: { from: [4, -4.6], to: [4, 4.6], color: "c" } }, { note: { at: [4.2, 3.9], text: "x = 4", anchor: "start", color: "c" } }] },
      { say: { vi: "C và D cũng nằm trên một đường song song với trục y, đi qua −2 trên trục x: đó là đường x = −2.", en: "C and D are on a line parallel to the y-axis as well. It passes through −2 on the x-axis: the line x = −2." }, show: [{ seg: { from: [-2, -4.6], to: [-2, 4.6], color: "c" } }, { note: { at: [-2.2, 3.9], text: "x = −2", anchor: "end", color: "c" } }] },
      { say: { vi: "A và D nằm trên một đường song song với trục x. Đường này đi qua 2 trên trục y: tên của nó là y = 2.", en: "A and D are on a line parallel to the x-axis. This line passes through 2 on the y-axis: its name is y = 2." }, show: [{ line: { m: 0, c: 2, color: "b", label: "y = 2", labelAt: -5.5 } }] },
      { say: { vi: "B và C nằm trên một đường song song với trục x, đi qua −3 trên trục y: đó là đường y = −3.", en: "B and C are on a line parallel to the x-axis. It passes through −3 on the y-axis: the line y = −3." }, show: [{ line: { m: 0, c: -3, color: "b", label: "y = −3", labelAt: -5.5 } }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.3", at: 1, page: 235,
    title: { vi: "Ví dụ mẫu 11.4: đường thẳng qua P và Q", en: "Worked example 11.4: the line through P and Q" },
    graph: { x: [-7.6, 4.8], y: [-6.6, 2.6] },
    steps: [
      { say: { vi: "a) Chấm hai điểm P(2, −5) và Q(−6, −5) lên lưới toạ độ.", en: "a) Plot the points P(2, −5) and Q(−6, −5) on a coordinate grid." }, show: [{ point: { at: [2, -5], label: "P" } }, { point: { at: [-6, -5], label: "Q" } }] },
      { say: { vi: "b) Kẻ một đường thẳng đi qua P và Q.", en: "b) Draw a straight line that passes through P and Q." }, show: [{ line: { m: 0, c: -5 } }] },
      { say: { vi: "c) Có rất nhiều điểm khác trên đường này, ví dụ (4, −5), (0, −5) hay (−2.5, −5). Một điểm nằm trên đường khi tung độ của nó bằng −5.", en: "c) There are lots of other points on the line, for example (4, −5) or (0, −5) or (−2.5, −5). A point is on the line when the y-coordinate is −5." }, show: [{ point: { at: [4, -5], label: true, below: true, left: true, color: "b" } }, { point: { at: [0, -5], label: true, below: true, color: "b" } }, { point: { at: [-2.5, -5], label: true, below: true, left: true, color: "b" } }] },
      { say: { vi: "d) Vì thế tên của đường thẳng là y = −5.", en: "d) So the name of the line is y = −5." }, show: [{ note: { at: [-4, -4.45], text: "y = −5", big: true, color: "c" } }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.3", at: 2, page: 235,
    title: { vi: "Tên của hai trục toạ độ", en: "The names of the two axes" },
    graph: { x: [-4.5, 4.5], y: [-3.5, 3.5], h: 330 },
    steps: [
      { say: { vi: "Mọi điểm trên trục x đều có tung độ 0. Trục x có tên là y = 0.", en: "Every point on the x-axis has y-coordinate 0. The x-axis has the name y = 0." }, show: [{ seg: { from: [-4.5, 0], to: [4.5, 0], color: "b", width: 4 } }, { note: { at: [2.5, 0.45], text: "y = 0", big: true, color: "b" } }] },
      { say: { vi: "Mọi điểm trên trục y đều có hoành độ 0. Trục y có tên là x = 0.", en: "Every point on the y-axis has x-coordinate 0. The y-axis has the name x = 0." }, show: [{ seg: { from: [0, -3.5], to: [0, 3.5], color: "c", width: 4 } }, { note: { at: [0.3, 2.5], text: "x = 0", big: true, color: "c", anchor: "start" } }] },
      { say: { vi: "Dễ nhầm: trục x là đường y = 0, còn trục y là đường x = 0.", en: "Easy to mix up: the x-axis is the line y = 0 and the y-axis is the line x = 0." }, show: [{ calc: "x-axis:  y = 0" }, { calc: "y-axis:  x = 0" }] }
    ]
  },
  // ---- 11.4 Interpreting graphs ----
  {
    book: "7", unit: 11, sec: "11.4", at: 2, page: 237,
    title: { vi: "Ví dụ mẫu 11.5: giá tiền một cuộc gọi điện thoại", en: "Worked example 11.5: the cost of making a phone call" },
    table: { x: [1, 2, 3, 4, 5, 6, 7], y: [0.4, 0.8, 1.2, 1.6, 2, 2.4, 2.8], xName: "min", yName: "$", given: [5], rule: [0.4, 0] },
    graph: { x: [0, 7.6], y: [0, 3.3], xMinor: 0.5, yMinor: 0.5, xLabel: { vi: "Thời gian (phút)", en: "Time (min)" }, yLabel: { vi: "Giá ($)", en: "Cost ($)" } },
    steps: [
      { say: { vi: "Đồ thị này cho biết giá tiền của một cuộc gọi điện thoại.", en: "This graph shows the cost of making a phone call." }, show: [{ line: { m: 0.4, c: 0, from: 0, to: 7.5 } }] },
      { say: { vi: "a) Cuộc gọi 4 phút: từ 4 trên trục x dóng lên đường thẳng rồi dóng ngang sang trục y. Giá là $1.60.", en: "a) A 4 minute call: go up from 4 on the x-axis to the line, then across to the y-axis. The cost is $1.60." }, show: [{ guide: { at: [4, 1.6] } }, { point: { at: [4, 1.6], on: [0.4, 0], label: "$1.60", left: true } }, { cells: [3] }] },
      { say: { vi: "b) Đọc đồ thị theo cách đó để điền hết bảng giá trị.", en: "b) Read the graph in the same way to complete the table of values." }, show: [{ cells: [0, 1, 2, 4, 6] }] },
      { say: { vi: "c) Mỗi phút gọi thêm thì giá tăng thêm $0.4. Đồ thị là đường thẳng vì mỗi phút giá tăng một lượng như nhau. Mức giá (rate) là $0.4 mỗi phút.", en: "c) Each extra minute costs $0.4 more. The graph is a straight line because the cost increases by the same amount each minute. The rate for the call is $0.4 per minute." }, show: [{ hops: { top: "+1", bottom: "+0.4" } }, { stair: { from: [5, 2], run: 1, rise: 0.4, n: 1 } }, { calc: "$0.4 per minute" }] },
      { say: { vi: "d) Hàm số cho giá c (đô la) của cuộc gọi dài t phút.", en: "d) A function for the cost c, in dollars, of a call that lasts t minutes." }, show: [{ calc: "c = 0.4t" }] },
      { say: { vi: "e) Cuộc gọi 10 phút nằm ngoài đồ thị, nhưng hàm số vẫn tính được.", en: "e) A 10 minute call is off the graph, but the function still works." }, show: [{ calc: "t = 10:  c = 0.4 × 10 = $4" }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.4", at: 3, page: 239,
    title: { vi: "Độ dốc dương, âm và bằng 0", en: "Positive, negative and zero gradient" },
    graph: { x: [0, 30], y: [0.2, 9.4], plain: true, h: 200 },
    steps: [
      { say: { vi: "Đồ thị đi lên từ trái sang phải, như đồ thị quãng đường của người chạy: nó có độ dốc dương (positive gradient).", en: "A graph that slopes upwards from left to right, like the runner's distance graph, has a positive gradient." }, show: [{ seg: { from: [1.5, 3], to: [8.8, 3], color: "a" } }, { seg: { from: [1.5, 3], to: [1.5, 9], color: "a" } }, { seg: { from: [1.5, 3.4], to: [8.2, 8.4], color: "e", width: 3 } }, { note: { at: [5, 1.5], text: "positive gradient", color: "e" } }] },
      { say: { vi: "Đồ thị đi xuống từ trái sang phải có độ dốc âm (negative gradient).", en: "When a graph slopes downwards from left to right it has a negative gradient." }, show: [{ seg: { from: [11.5, 3], to: [18.8, 3], color: "a" } }, { seg: { from: [11.5, 3], to: [11.5, 9], color: "a" } }, { seg: { from: [11.5, 8.4], to: [18.2, 3.6], color: "b", width: 3 } }, { note: { at: [15, 1.5], text: "negative gradient", color: "b" } }] },
      { say: { vi: "Đồ thị nằm ngang có độ dốc bằng 0 (zero gradient). Ví dụ: đường thẳng y = 5.", en: "When a graph is horizontal it has zero gradient. An example is the line y = 5." }, show: [{ seg: { from: [21.5, 3], to: [28.8, 3], color: "a" } }, { seg: { from: [21.5, 3], to: [21.5, 9], color: "a" } }, { seg: { from: [21.5, 6.4], to: [28.4, 6.4], color: "d", width: 3 } }, { note: { at: [25, 7.3], text: "y = 5", color: "d" } }, { note: { at: [25, 1.5], text: "zero gradient", color: "d" } }] }
    ]
  },
  {
    book: "7", unit: 11, sec: "11.4", at: 4, page: 238,
    title: { vi: "Ví dụ mẫu 11.6: người chạy cuộc đua 5 km", en: "Worked example 11.6: a runner in a 5 kilometre race" },
    // the book prints only the curve; it is redrawn by eye through the values the book states: (5, 1.6) and (20, 5)
    graph: { x: [0, 21.5], y: [0, 5.6], xStep: 5, xMinor: 2.5, yStep: 1, yMinor: 0.5, xLabel: { vi: "Thời gian (phút)", en: "Time (min)" }, yLabel: { vi: "Quãng đường (km)", en: "Distance (km)" } },
    steps: [
      { say: { vi: "Đồ thị cho biết quãng đường một người chạy đi được trong cuộc đua 5 km.", en: "This graph shows the distance travelled by a runner in a 5 kilometre race." }, show: [{ curve: { pts: [[0, 0], [0.5, 0.3], [1, 0.55], [1.5, 0.77], [2, 0.95], [3, 1.25], [4, 1.45], [5, 1.6], [6, 1.76], [7, 1.9], [9, 2.15], [11, 2.4], [13, 2.66], [14, 2.82], [15, 3], [16, 3.22], [17, 3.52], [18, 3.9], [19, 4.4], [19.5, 4.68], [20, 5]] } }] },
      { say: { vi: "a) Cuộc đua dài 5 km: tìm 5 trên trục y, dóng ngang tới đồ thị rồi dóng xuống. Người chạy mất 20 phút.", en: "a) The race is 5 km: find 5 on the y-axis, go across to the graph, then down. The runner takes 20 minutes." }, show: [{ guide: { at: [20, 5] } }, { point: { at: [20, 5], label: "20 min", left: true } }] },
      { say: { vi: "b) Sau 5 phút: từ 5 trên trục x dóng lên đồ thị rồi dóng ngang. Người chạy đã đi được 1.6 km.", en: "b) After 5 minutes: go up from 5 on the x-axis to the graph, then across. The runner has gone 1.6 kilometres." }, show: [{ guide: { at: [5, 1.6] } }, { point: { at: [5, 1.6], label: "1.6 km", left: true } }] },
      { say: { vi: "c) Người chạy nhanh nhất ở chỗ đồ thị dốc nhất: gần lúc xuất phát và gần lúc về đích.", en: "c) The runner is going fastest when the graph is steepest. This is near the beginning and near the end of the race." }, show: [{ note: { at: [5.5, 0.55], text: "steepest: fastest", anchor: "start", color: "b" } }, { note: { at: [17.6, 4.45], text: "steepest: fastest", anchor: "end", color: "b" } }] },
      { say: { vi: "Ở giữa cuộc đua đồ thị thoải hơn: người chạy đi chậm hơn.", en: "In the middle of the race the graph is less steep: the runner is going more slowly." }, show: [{ note: { at: [11.5, 1.75], text: "less steep: slower", color: "c" } }] }
    ]
  }
);
