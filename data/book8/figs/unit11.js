// 📖 Book figures of Unit 11 "Graphs" (Learner's Book 8, pages 235–255), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 11.1 Functions ----
  {
    book: "8", unit: 11, sec: "11.1", at: 1, page: 236,
    title: { vi: "Thuê hội trường: từ lời văn thành hàm số", en: "Hiring a hall: from words to a function" },
    steps: [
      { say: { vi: "Chi phí gồm hai phần: phí đặt chỗ $15 và $40 cho mỗi giờ.", en: "The cost is in two parts: a booking fee of $15 and a charge of $40 per hour." }, show: [{ calc: "$15  +  $40 × (hours)" }] },
      { say: { vi: "Thuê 3 giờ: nhân tiền mỗi giờ với số giờ.", en: "For 3 hours: multiply the charge per hour by the number of hours." }, show: [{ calc: "$40 × 3 = $120" }] },
      { say: { vi: "Rồi cộng thêm phí đặt chỗ.", en: "Then add the booking fee." }, show: [{ calc: "$40 × 3 + $15 = $135" }] },
      { say: { vi: "Thuê n giờ hết $c thì c = 40n + 15. Hàm này tính được chi phí cho số giờ bất kỳ.", en: "For n hours costing $c: c = 40n + 15. This function works out the cost for any number of hours." }, show: [{ calc: "c = 40n + 15" }] }
    ]
  },
  // ---- 11.2 Plotting graphs ----
  {
    book: "8", unit: 11, sec: "11.2", at: 0, page: 240,
    title: { vi: "Bảng giá trị và đồ thị của y = 2x − 1", en: "Table of values and graph of y = 2x − 1" },
    table: { x: [-2, -1, 0, 1, 2, 3, 4], y: [-5, -3, -1, 1, 3, 5, 7], xName: "x", yName: "y = 2x − 1", rule: [2, -1] },
    graph: { x: [-3, 5], y: [-6, 8] },
    steps: [
      { say: { vi: "Thay x = 3 vào hàm để tìm y.", en: "Substitute x = 3 into the function to find y." }, show: [{ calc: "x = 3:  y = 2 × 3 − 1 = 5" }, { cells: [5] }] },
      { say: { vi: "Thay x = −2: chú ý dấu âm.", en: "Substitute x = −2: mind the negative sign." }, show: [{ calc: "x = −2:  y = 2 × −2 − 1 = −4 − 1 = −5" }, { cells: [0] }] },
      { say: { vi: "Làm tương tự để điền hết bảng giá trị.", en: "Carry on in the same way to complete the table of values." }, show: [{ cells: [1, 2, 3, 4, 6] }] },
      { say: { vi: "Mỗi cột của bảng cho một toạ độ: (−2, −5), (−1, −3), (0, −1)…", en: "Each column of the table gives coordinates: (−2, −5), (−1, −3), (0, −1)…" }, show: [{ point: { at: [-2, -5], on: [2, -1], label: true, left: true } }, { point: { at: [-1, -3], on: [2, -1], label: true, left: true } }, { point: { at: [0, -1], on: [2, -1], label: true, left: true } }] },
      { say: { vi: "Chấm nốt các điểm còn lại lên lưới.", en: "Plot the rest of the points on the grid." }, show: [{ point: { at: [1, 1], on: [2, -1] } }, { point: { at: [2, 3], on: [2, -1] } }, { point: { at: [3, 5], on: [2, -1] } }, { point: { at: [4, 7], on: [2, -1] } }] },
      { say: { vi: "Kẻ một đường thẳng đi qua tất cả các điểm: đó là đồ thị của y = 2x − 1.", en: "Draw a straight line through all the points: this is the graph of y = 2x − 1." }, show: [{ line: { m: 2, c: -1, label: "y = 2x − 1", labelAt: 3.5 } }] }
    ]
  },
  {
    book: "8", unit: 11, sec: "11.2", at: 1, page: 236,
    title: { vi: "Lưới toạ độ Descartes", en: "The Cartesian grid" },
    graph: { x: [-3.5, 4.5], y: [-3.5, 3.5] },
    steps: [
      { say: { vi: "Điểm (4, 2): sang phải 4, lên 2.", en: "The point (4, 2): 4 across to the right, 2 up." }, show: [{ guide: { at: [4, 2] } }, { point: { at: [4, 2], label: true } }] },
      { say: { vi: "Điểm (−2, 3): sang trái 2, lên 3.", en: "The point (−2, 3): 2 across to the left, 3 up." }, show: [{ guide: { at: [-2, 3] } }, { point: { at: [-2, 3], label: true, left: true } }] },
      { say: { vi: "Điểm (1, −3): sang phải 1, xuống 3.", en: "The point (1, −3): 1 across to the right, 3 down." }, show: [{ guide: { at: [1, -3] } }, { point: { at: [1, -3], label: true, below: true } }] },
      { say: { vi: "Phương trình chứa x và y ứng với một đường trên lưới. Đây là đường y = x.", en: "An equation in x and y corresponds to a line on the grid. This is the line y = x." }, show: [{ line: { m: 1, c: 0, label: "y = x", labelAt: 3 } }] },
      { say: { vi: "Còn đây là đường y = −2: mọi điểm trên đường đều có tung độ −2.", en: "And this is the line y = −2: every point on it has y-coordinate −2." }, show: [{ line: { m: 0, c: -2, label: "y = −2", labelAt: 2.6, color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 11, sec: "11.2", at: 2, page: 241,
    title: { vi: "Ví dụ mẫu 11.2: y = 8x + 4", en: "Worked example 11.2: y = 8x + 4" },
    table: { x: [-2, -1, 0, 1, 2, 3], y: [-12, -4, 4, 12, 20, 28], xName: "x", yName: "y = 8x + 4", given: [2], rule: [8, 4] },
    graph: { x: [-2.5, 3.5], y: [-20, 32], yStep: 10, yMinor: 2, xMinor: 0.5 },
    steps: [
      { say: { vi: "Đề cho sẵn một ô. Tính ô đầu tiên: thay x = −2.", en: "One cell is given. Work out the first cell: substitute x = −2." }, show: [{ calc: "x = −2:  y = 8 × −2 + 4 = −16 + 4 = −12" }, { cells: [0] }] },
      { say: { vi: "Điền hết bảng: mỗi lần x tăng 1 thì y tăng 8.", en: "Complete the table: each time x goes up by 1, y goes up by 8." }, show: [{ cells: [1, 3, 4, 5] }] },
      { say: { vi: "y chạy từ −12 đến 28, nên chọn thang trục y chia theo 10 để vẽ được mọi điểm.", en: "y runs from −12 to 28, so choose a y-scale in tens so that you can plot all the points." }, show: [{ point: { at: [-2, -12], on: [8, 4] } }, { point: { at: [3, 28], on: [8, 4] } }] },
      { say: { vi: "Chấm các điểm còn lại.", en: "Plot the other points." }, show: [{ point: { at: [-1, -4], on: [8, 4] } }, { point: { at: [0, 4], on: [8, 4] } }, { point: { at: [1, 12], on: [8, 4] } }, { point: { at: [2, 20], on: [8, 4] } }] },
      { say: { vi: "Nối các điểm bằng một đường thẳng: đồ thị của y = 8x + 4.", en: "Join the points with a straight line: the graph of y = 8x + 4." }, show: [{ line: { m: 8, c: 4, label: "y = 8x + 4", labelAt: 2.5 } }] }
    ]
  },
  // ---- 11.3 Gradient and intercept ----
  {
    book: "8", unit: 11, sec: "11.3", at: 1, page: 246,
    title: { vi: "Hệ số góc và tung độ gốc của y = 6x − 2", en: "Gradient and y-intercept of y = 6x − 2" },
    table: { x: [-3, -2, -1, 0, 1, 2, 3], y: [-20, -14, -8, -2, 4, 10, 16], xName: "x", yName: "y", given: [0, 1, 2, 3, 4, 5, 6], rule: [6, -2] },
    graph: { x: [-3.4, 3.6], y: [-22, 22], yStep: 5, yMinor: 1, xMinor: 0.5 },
    steps: [
      { say: { vi: "Đây là bảng giá trị và đồ thị của hàm bậc nhất y = 6x − 2. Đó là phương trình của đường thẳng.", en: "Here is a table of values and a graph for the linear function y = 6x − 2. This is the equation of the line." }, show: [{ point: { at: [-3, -20], on: [6, -2] } }, { point: { at: [-2, -14], on: [6, -2] } }, { point: { at: [-1, -8], on: [6, -2] } }, { point: { at: [0, -2], on: [6, -2] } }, { point: { at: [1, 4], on: [6, -2] } }, { point: { at: [2, 10], on: [6, -2] } }, { point: { at: [3, 16], on: [6, -2] } }, { line: { m: 6, c: -2, label: "y = 6x − 2", labelAt: 2.5 } }] },
      { say: { vi: "Đồ thị cắt trục y tại (0, −2). Số −2 là tung độ gốc (y-intercept).", en: "The graph crosses the y-axis at (0, −2). −2 is the y-intercept of this graph." }, show: [{ mark: { at: [0, -2], label: "(0, −2)", left: true, below: true } }] },
      { say: { vi: "Trong bảng: mỗi lần x tăng 1 thì y tăng 6.", en: "In the table: each time x increases by 1, y increases by 6." }, show: [{ hops: { top: "+1", bottom: "+6" } }] },
      { say: { vi: "Trên đồ thị cũng vậy: sang phải 1 thì lên 6, như những bậc thang.", en: "The graph shows the same: 1 across, then 6 up, like a staircase." }, show: [{ hops: { top: "+1", bottom: "+6" } }, { stair: { from: [-3, -20], run: 1, rise: 6, n: 6 } }] },
      { say: { vi: "Số 6 là hệ số góc (gradient) của đồ thị. Trong y = mx + c: m = 6, c = −2.", en: "6 is the gradient of this graph. In y = mx + c: m = 6, c = −2." }, show: [{ hops: { top: "+1", bottom: "+6" } }, { calc: "y = 6x − 2   →   m = 6,  c = −2" }] }
    ]
  },
  // ---- 11.4 Interpreting graphs ----
  {
    book: "8", unit: 11, sec: "11.4", at: 0, page: 235,
    title: { vi: "Nhiệt độ của nước đang nguội", en: "The temperature of some water" },
    graph: { x: [0, 8.5], y: [0, 42], yStep: 10, yMinor: 2, xLabel: { vi: "Thời gian (phút)", en: "Time (minutes)" }, yLabel: { vi: "Nhiệt độ (°C)", en: "Temperature (°C)" } },
    steps: [
      { say: { vi: "Đồ thị cho biết nhiệt độ của nước theo thời gian: y = −2x + 30.", en: "The graph shows the temperature of some water over time: y = −2x + 30." }, show: [{ line: { m: -2, c: 30, label: "y = −2x + 30", labelAt: 6.3 } }] },
      { say: { vi: "Lúc bắt đầu (x = 0) nước ở 30 °C.", en: "At the start (x = 0) the water is at 30 °C." }, show: [{ point: { at: [0, 30], on: [-2, 30] } }, { mark: { at: [0, 30], label: "30 °C" } }] },
      { say: { vi: "Đường đi xuống khi thời gian tăng: nước đang nguội, mỗi phút giảm 2 °C.", en: "The line goes down as time goes on: the water is cooling, by 2 °C every minute." }, show: [{ stair: { from: [2, 26], run: 1, rise: -2, n: 1 } }] },
      { say: { vi: "Nguội 10 °C là từ 30 °C xuống 20 °C. Từ 20 trên trục y, đi ngang tới đường rồi dóng xuống trục x: 5 phút.", en: "Cooling by 10 °C means from 30 °C to 20 °C. From 20 on the y-axis go across to the line, then down to the x-axis: 5 minutes." }, show: [{ guide: { at: [5, 20] } }, { point: { at: [5, 20], on: [-2, 30], label: true } }] }
    ]
  },
  {
    book: "8", unit: 11, sec: "11.4", at: 2, page: 251,
    title: { vi: "Ví dụ mẫu 11.4: giá cước hai taxi", en: "Worked example 11.4: the fares of two taxis" },
    graph: { x: [0, 9], y: [0, 42], yStep: 5, yMinor: 1, xLabel: { vi: "Quãng đường (km)", en: "Distance (km)" }, yLabel: { vi: "Giá ($)", en: "Cost ($)" } },
    steps: [
      { say: { vi: "Đồ thị cho biết giá cước của hai taxi. Mỗi taxi có phí cố định và giá mỗi km.", en: "The graph shows the fares charged by two taxis. Each has a fixed charge and a charge per kilometre." }, show: [{ line: { m: 2, c: 12, label: "Taxi A", labelAt: 8.9, color: "c" } }, { line: { m: 4, c: 4, label: "Taxi B", labelAt: 8.9, color: "b" } }] },
      { say: { vi: "a) Đi 7 km: tìm tung độ trên mỗi đường khi x = 7. Taxi A $26, taxi B $32.", en: "a) A journey of 7 km: find the y-coordinate on each line when x = 7. Taxi A $26, taxi B $32." }, show: [{ guide: { at: [7, 26] } }, { guide: { at: [7, 32] } }, { point: { at: [7, 26], on: [2, 12], label: "26", color: "c", below: true } }, { point: { at: [7, 32], on: [4, 4], label: "32", color: "b", left: true } }] },
      { say: { vi: "b) Phí cố định là tung độ gốc của mỗi đường: A $12, B $4.", en: "b) The fixed charge is the y-intercept of each line: $12 for A, $4 for B." }, show: [{ mark: { at: [0, 12], label: "12" } }, { mark: { at: [0, 4], label: "4" } }] },
      { say: { vi: "c) Giá mỗi km là hệ số góc của mỗi đường: A lên $2 mỗi km, B lên $4 mỗi km.", en: "c) The charge per kilometre is the gradient of each line: A goes up $2 per km, B goes up $4 per km." }, show: [{ stair: { from: [1, 14], run: 1, rise: 2, n: 1 } }, { stair: { from: [5, 24], run: 1, rise: 4, n: 1 } }] },
      { say: { vi: "d) Hai đường cắt nhau tại x = 4: đi 4 km thì hai taxi cùng giá $20.", en: "d) The two lines cross at x = 4: a 4 km journey costs the same, $20, in either taxi." }, show: [{ guide: { at: [4, 20] } }, { mark: { at: [4, 20], label: "(4, 20)", left: true } }] }
    ]
  },
  // ---- 11.3 again: the plant-growth graph printed on page 245 ----
  {
    book: "8", unit: 11, sec: "11.3", at: 4, page: 245,
    title: { vi: "Cây lớn lên: ba đường y = 10 + x, y = 10 + 2x, y = 10 + 5x", en: "Growing plants: the three lines y = 10 + x, y = 10 + 2x, y = 10 + 5x" },
    graph: { x: [0, 6.9], y: [0, 43], yStep: 5, yMinor: 1, xLabel: { vi: "Tuần", en: "Weeks" }, yLabel: { vi: "Chiều cao (cm)", en: "Height (cm)" } },
    steps: [
      { say: { vi: "Một cây lúc đầu cao 10 cm, mỗi tuần cao thêm 2 cm. Sau x tuần cây cao y cm: y = 10 + 2x.", en: "A plant is initially 10 cm high. It grows 2 cm a week. After x weeks the height is y cm: y = 10 + 2x." }, show: [{ calc: "y = 10 + 2x" }] },
      { say: { vi: "Trên đồ thị của sách, đó là đường B.", en: "On the graph in the book, this is line B." }, show: [{ line: { m: 2, c: 10, from: 0, to: 6, label: "y = 10 + 2x", labelAt: 5.9 } }, { note: { at: [6.12, 22], text: "B", anchor: "start" } }] },
      { say: { vi: "Đường cắt trục y tại 10: đó là chiều cao lúc ban đầu (x = 0). Trong y = mx + c thì c = 10.", en: "The line meets the y-axis at 10: that is the height at the start (x = 0). In y = mx + c, c = 10." }, show: [{ mark: { at: [0, 10], label: "10 cm", below: true } }] },
      { say: { vi: "Mỗi tuần (sang phải 1) cây cao thêm 2 cm (lên 2). Hệ số góc m = 2 chính là mức lớn lên mỗi tuần.", en: "Each week (1 across) the plant grows 2 cm (2 up). The gradient m = 2 is the growth per week." }, show: [{ stair: { from: [3, 16], run: 1, rise: 2, n: 1 } }] },
      { say: { vi: "Đường A và C là hai cây khác, cũng bắt đầu từ 10 cm. Đường càng dốc thì cây lớn càng nhanh. Em hãy đọc từ phương trình xem mỗi cây cao thêm bao nhiêu mỗi tuần.", en: "Lines A and C are two other plants that also start at 10 cm. The steeper the line, the faster the plant grows. Read from each equation how much that plant grows every week." }, show: [{ line: { m: 1, c: 10, from: 0, to: 6, color: "c" } }, { note: { at: [6.12, 16], text: "A", anchor: "start", color: "c" } }, { note: { at: [4.7, 11.4], text: "y = 10 + x", color: "c" } }, { line: { m: 5, c: 10, from: 0, to: 6, label: "y = 10 + 5x", labelAt: 4.6, color: "b" } }, { note: { at: [6.12, 40], text: "C", anchor: "start", color: "b" } }] }
    ]
  }
);
