// 📖 Book figures of Unit 16 "Interpreting and discussing results" (Learner's Book 8, pages 353–387), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 16.1 Interpreting and drawing frequency diagrams ----
  {
    book: "8", unit: 16, sec: "16.1", at: 2, page: 356,
    title: { vi: "Ví dụ mẫu 16.1a: đọc biểu đồ tần số", en: "Worked example 16.1a: reading a frequency diagram" },
    graph: { x: [0, 9], y: [-1.3, 10.6], xStep: 100, xMinor: 1, yStep: 2, yMinor: 1, xName: "", yName: "", xLabel: { vi: "Số miếng trái cây", en: "Number of pieces of fruit" }, yLabel: { vi: "Tần số", en: "Frequency" } },
    steps: [
      { say: { vi: "Biểu đồ cho biết học sinh lớp 8T ăn bao nhiêu miếng trái cây trong một tuần. Dữ liệu rời rạc nên các cột cách đều nhau.", en: "The diagram shows how many pieces of fruit the students in class 8T ate in one week. The data is discrete, so there are equal gaps between the bars." }, show: [{ rect: { from: [1, 0], to: [2, 7], fill: "c", solid: true, color: "c" } }, { rect: { from: [3, 0], to: [4, 6], fill: "c", solid: true, color: "c" } }, { rect: { from: [5, 0], to: [6, 9], fill: "c", solid: true, color: "c" } }, { rect: { from: [7, 0], to: [8, 4], fill: "c", solid: true, color: "c" } }, { note: { at: [1.5, -0.7], text: "0–3" } }, { note: { at: [3.5, -0.7], text: "4–7" } }, { note: { at: [5.5, -0.7], text: "8–11" } }, { note: { at: [7.5, -0.7], text: "12–15" } }] },
      { say: { vi: "i) Bao nhiêu bạn ăn 4–7 miếng? Cột 4–7 cao tới 6 trên trục tần số: 6 học sinh.", en: "i) How many students ate 4–7 pieces? The bar for 4–7 has a height of 6 on the frequency axis: 6 students." }, show: [{ guide: { at: [3, 6] } }, { calc: "6" }] },
      { say: { vi: "ii) Nhóm 8–11 nhiều hơn nhóm 12–15 bao nhiêu bạn? Tần số là 9 và 4, lấy hiệu.", en: "ii) How many more ate 8–11 pieces than 12–15? The frequencies are 9 and 4; subtract to find the difference." }, show: [{ guide: { at: [5, 9] } }, { guide: { at: [7, 4] } }, { calc: "9 − 4 = 5" }] },
      { say: { vi: "iii) Lớp 8T có bao nhiêu học sinh? Cộng tần số của tất cả các nhóm.", en: "iii) How many students are there in class 8T? Add together the frequencies for all the groups." }, show: [{ calc: "7 + 6 + 9 + 4 = 26" }] }
    ]
  },
  {
    book: "8", unit: 16, sec: "16.1", at: 1, page: 356,
    title: { vi: "Ví dụ mẫu 16.1b: vẽ biểu đồ tần số cho dữ liệu liên tục", en: "Worked example 16.1b: drawing a frequency diagram for continuous data" },
    grid: { rows: [["Mass, m (kg)", "Frequency"], ["60 < m ≤ 70", 3], ["70 < m ≤ 80", 8], ["80 < m ≤ 90", 6], ["90 < m ≤ 100", 4]], head: 1 },
    graph: { x: [45, 112], y: [0, 9], xStep: 10, yStep: 2, yMinor: 1, xName: "", yName: "", h: 360, xLabel: { vi: "Khối lượng (kg)", en: "Mass (kg)" }, yLabel: { vi: "Tần số", en: "Frequency" } },
    steps: [
      { say: { vi: "Bảng tần số cho biết khối lượng của 20 giáo viên, gom thành các nhóm rộng 10 kg.", en: "The frequency table shows the masses of 20 teachers, grouped in classes 10 kg wide." }, show: [] },
      { say: { vi: "Nhóm 60 < m ≤ 70 có tần số 3: vẽ cột từ 60 đến 70, cao 3.", en: "The class 60 < m ≤ 70 has frequency 3: draw a bar from 60 to 70 with height 3." }, show: [{ hl: [[1, 0], [1, 1]] }, { rect: { from: [60, 0], to: [70, 3], fill: "c", solid: true, color: "a" } }] },
      { say: { vi: "Vẽ tiếp các cột cao 8, 6 và 4. Mọi cột rộng bằng nhau; dữ liệu liên tục nên giữa các cột không có khoảng trống.", en: "Draw the bars of height 8, 6 and 4. All bars are the same width and, as the data is continuous, there are no gaps between them." }, show: [{ rect: { from: [70, 0], to: [80, 8], fill: "c", solid: true, color: "a" } }, { rect: { from: [80, 0], to: [90, 6], fill: "c", solid: true, color: "a" } }, { rect: { from: [90, 0], to: [100, 4], fill: "c", solid: true, color: "a" } }] },
      { say: { vi: "Hai trục có thang chia hợp lý và có nhãn. Đừng quên tiêu đề: khối lượng của 20 giáo viên.", en: "Both axes have sensible scales and are labelled. Do not forget the title: mass of 20 teachers." }, show: [{ note: { at: [96, 8.4], text: "3 + 8 + 6 + 4 = 20" } }] }
    ]
  },
  // ---- 16.2 Time series graphs ----
  {
    book: "8", unit: 16, sec: "16.2", at: 0, page: 361,
    title: { vi: "Ví dụ mẫu 16.2: giá trị của một chiếc ô tô", en: "Worked example 16.2: the value of a car" },
    grid: { rows: [["Age (years)", 0, 1, 2, 3, 4], ["Value ($)", "25 000", "20 000", "17 000", "14 900", "13 400"]], head: 0, side: true },
    graph: { x: [0, 4.5], y: [0, 31000], yStep: 5000, yMinor: 2500, xMinor: 0.5, xName: "", yName: "$", h: 380, xLabel: { vi: "Tuổi xe (năm)", en: "Age of car (years)" } },
    steps: [
      { say: { vi: "a) Thời gian (tuổi xe) nằm trên trục ngang, giá trị nằm trên trục đứng. Chấm chính xác từng điểm của bảng.", en: "a) Time (the age of the car) goes on the horizontal axis and the value on the vertical axis. Plot each point of the table accurately." }, show: [{ point: { at: [0, 25000], color: "d" } }, { point: { at: [1, 20000], color: "d" } }, { point: { at: [2, 17000], color: "d" } }, { point: { at: [3, 14900], color: "d" } }, { point: { at: [4, 13400], color: "d" } }] },
      { say: { vi: "Nối các điểm bằng các đoạn thẳng: đó là biểu đồ theo thời gian.", en: "Join the points with straight lines: this is the time series graph." }, show: [{ curve: { pts: [[0, 25000], [1, 20000], [2, 17000], [3, 14900], [4, 13400]], color: "d" } }] },
      { say: { vi: "b) Năm nào xe mất giá nhiều nhất? Đoạn dốc nhất là năm đầu tiên: mất $5000.", en: "b) During which year did the car lose the most value? The steepest part is the first year: a loss of $5000." }, show: [{ hl: [[1, 1], [1, 2]] }, { calc: "25 000 − 20 000 = 5000" }] },
      { say: { vi: "c) Xu hướng: giá trị xe giảm mỗi năm, nhưng mức giảm mỗi năm ít hơn năm trước.", en: "c) The trend: the value of the car decreases every year, but the loss each year is less than in the year before." }, show: [{ calc: "20 000 − 17 000 = 3000" }, { calc: "14 900 − 13 400 = 1500" }] },
      { say: { vi: "d) Sau 2½ năm: từ 2½ trên trục ngang dóng lên tới đường, rồi dóng ngang sang trục đứng: khoảng $16 000.", en: "d) After 2½ years: read up from 2½ on the horizontal axis to the line, then across to the vertical axis: about $16 000." }, show: [{ guide: { at: [2.5, 15950] } }, { point: { at: [2.5, 15950], label: "≈ $16 000", color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 16, sec: "16.2", at: 1, page: 354,
    title: { vi: "Số hộp ngũ cốc bán được theo từng kệ", en: "Boxes of breakfast cereal sold from each shelf" },
    graph: { x: [0, 8.2], y: [-9, 72], xStep: 100, xMinor: 1, yStep: 10, xName: "", yName: "", yLabel: { vi: "Số hộp bán được", en: "Number of boxes sold" } },
    steps: [
      { say: { vi: "Trục ngang là các tháng từ tháng 1 (Jan) đến tháng 6 (Jun). Đây là số hộp bán được từ kệ trên cùng.", en: "The horizontal axis shows the months from January to June. These are the boxes sold from the top shelf." }, show: [{ note: { at: [1, -5], text: "Jan" } }, { note: { at: [2, -5], text: "Feb" } }, { note: { at: [3, -5], text: "Mar" } }, { note: { at: [4, -5], text: "Apr" } }, { note: { at: [5, -5], text: "May" } }, { note: { at: [6, -5], text: "Jun" } }, { curve: { pts: [[1, 30], [2, 33], [3, 28], [4, 23], [5, 44], [6, 22]], color: "c" } }, { note: { at: [6.15, 23], text: "top", color: "c", anchor: "start" } }] },
      { say: { vi: "Thêm kệ giữa: tháng nào đường này cũng nằm cao nhất.", en: "Add the middle shelf: its line is the highest in every month." }, show: [{ curve: { pts: [[1, 32], [2, 52], [3, 46], [4, 40], [5, 65], [6, 51]], color: "d" } }, { note: { at: [6.15, 52], text: "middle", color: "d", anchor: "start" } }] },
      { say: { vi: "Thêm kệ dưới cùng. Có tháng nó rất gần với kệ trên.", en: "Add the bottom shelf. In some months it is quite close to the top shelf." }, show: [{ curve: { pts: [[1, 26], [2, 10], [3, 20], [4, 35], [5, 24], [6, 14]], color: "b" } }, { note: { at: [6.15, 13], text: "bottom", color: "b", anchor: "start" } }] },
      { say: { vi: "Nhìn xu hướng: kệ giữa và kệ trên cùng đều vọt lên vào tháng 5. Cửa hàng biết nên đặt hàng ở kệ nào và tháng nào cần nhập thêm.", en: "Look at the trends: the middle and top shelves both jump in May. The store can see where to place items and when to order extra stock." }, show: [{ mark: { at: [5, 65], label: "65" } }, { mark: { at: [5, 44], label: "44" } }] }
    ]
  },
  // ---- 16.3 Stem-and-leaf diagrams ----
  {
    book: "8", unit: 16, sec: "16.3", at: 0, page: 366,
    title: { vi: "Biểu đồ thân–lá: thân, lá và khoá", en: "A stem-and-leaf diagram: stem, leaves and key" },
    grid: { rows: [["Stem", "Leaves"], ["2", "3  4  7  8"], ["3", "0  6  7  7  8"], ["4", "1  9  9"]], head: 1, side: true },
    steps: [
      { say: { vi: "Biểu đồ thân–lá trình bày dữ liệu theo thứ tự từ nhỏ đến lớn.", en: "A stem-and-leaf diagram shows data in order of size, from smallest to largest." }, show: [] },
      { say: { vi: "Cột bên trái là thân: ở đây là chữ số hàng chục.", en: "The left column is the stem: here it is the tens digit." }, show: [{ hl: [[1, 0], [2, 0], [3, 0]] }] },
      { say: { vi: "Bên phải là các lá: chữ số hàng đơn vị. Hàng đầu tiên đọc là 23, 24, 27, 28.", en: "On the right are the leaves: the units digits. The first row reads 23, 24, 27, 28." }, show: [{ hl: [[1, 1]] }, { calc: "23, 24, 27, 28" }] },
      { say: { vi: "Luôn viết khoá để giải thích các số.", en: "Always write a key to explain the numbers." }, show: [{ calc: "Key:  2 | 3  means  23 cm" }] }
    ]
  },
  {
    book: "8", unit: 16, sec: "16.3", at: 1, page: 366,
    title: { vi: "Ví dụ mẫu 16.3: nhiệt độ ở 20 thành phố", en: "Worked example 16.3: temperatures in 20 cities" },
    grid: { rows: [["Stem", "Unordered", "Ordered"], ["0", "9  6  8", "6  8  9"], ["1", "9  7  6  4  6  8", "4  6  6  7  8  9"], ["2", "6  1  9  7  5  1", "1  1  5  6  7  9"], ["3", "5  2  0  2  2", "0  2  2  2  5"]], head: 1, side: true, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [4, 2]] },
    steps: [
      { say: { vi: "Nhiệt độ (°C) ở 20 thành phố trong một ngày. Thân là chữ số hàng chục: 0, 1, 2 và 3.", en: "The temperatures (°C) in 20 cities on one day. The stems are the tens digits: 0, 1, 2 and 3." }, show: [{ calc: "9  19  26  35  6  17  32  21  30  16" }, { calc: "14  16  18  29  27  8  25  32  21  32" }] },
      { say: { vi: "a) Viết lá theo thứ tự trong bảng số liệu: 9 có thân 0 và lá 9; 19 có thân 1 và lá 9; 26 có thân 2 và lá 6…", en: "a) Write in the leaves, taking the numbers in turn: 9 has stem 0 and leaf 9; 19 has stem 1 and leaf 9; 26 has stem 2 and leaf 6…" }, show: [{ reveal: [[1, 1], [2, 1], [3, 1], [4, 1]] }, { calc: "9  19  26  35  6  17  32  21  30  16" }, { calc: "14  16  18  29  27  8  25  32  21  32" }] },
      { say: { vi: "Viết lại, xếp lá trên mỗi hàng từ nhỏ đến lớn: đó là biểu đồ thân–lá có thứ tự.", en: "Rewrite it with the leaves of each row in order, from smallest to biggest: this is the ordered stem-and-leaf diagram." }, show: [{ reveal: [[1, 2], [2, 2], [3, 2], [4, 2]] }, { calc: "Key:  1 | 9  means  19 °C" }] },
      { say: { vi: "b) Trên 28 °C có 29, 30, 32, 32, 32 và 35: 6 thành phố.", en: "b) Over 28 °C there are 29, 30, 32, 32, 32 and 35: 6 cities." }, show: [{ hl: [[3, 2], [4, 2]] }, { calc: "29, 30, 32, 32, 32, 35   →   6" }] },
      { say: { vi: "c) Mốt là 32 °C vì xuất hiện nhiều nhất. Có 20 giá trị nên trung vị là trung bình của giá trị thứ 10 và 11: cả hai đều là 21.", en: "c) The mode is 32 °C, the value that appears most often. There are 20 values, so the median is the average of the 10th and 11th: both are 21." }, show: [{ hl: [[3, 2]] }, { calc: "mode = 32 °C" }, { calc: "median = 21 °C" }] },
      { say: { vi: "Khoảng biến thiên: lấy nhiệt độ cao nhất 35 °C trừ nhiệt độ thấp nhất 6 °C.", en: "The range: subtract the lowest temperature, 6 °C, from the highest, 35 °C." }, show: [{ hl: [[1, 2], [4, 2]] }, { calc: "35 − 6 = 29 °C" }] }
    ]
  },
  // ---- 16.4 Pie charts ----
  {
    book: "8", unit: 16, sec: "16.4", at: 3, page: 370,
    title: { vi: "Ví dụ mẫu 16.4: giáo viên nam và nữ ở hai trường", en: "Worked example 16.4: male and female teachers in two schools" },
    graph: { x: [0, 10], y: [-0.7, 5.6], plain: true, equal: true, h: 310 },
    steps: [
      { say: { vi: "Trường Oak có 20 giáo viên. Hình quạt nam 108°, hình quạt nữ 252°.", en: "Oak School has 20 teachers. The male sector is 108° and the female sector is 252°." }, show: [{ arc: { at: [2.4, 2.5], r: 2.1, units: true, from: -18, to: 90, fill: "c", color: "c", label: "108°" } }, { arc: { at: [2.4, 2.5], r: 2.1, units: true, from: 90, to: 342, fill: "d", color: "d", label: "252°" } }, { note: { at: [2.4, 5.1], text: "Oak · 20" } }, { note: { at: [3.6, -0.3], text: "male", color: "c" } }, { note: { at: [6.4, -0.3], text: "female", color: "d" } }] },
      { say: { vi: "Trường Elm có 45 giáo viên. Hình quạt nam 216°, hình quạt nữ 144°.", en: "Elm School has 45 teachers. The male sector is 216° and the female sector is 144°." }, show: [{ arc: { at: [7.6, 2.5], r: 2.1, units: true, from: -126, to: 90, fill: "c", color: "c", label: "216°" } }, { arc: { at: [7.6, 2.5], r: 2.1, units: true, from: 90, to: 234, fill: "d", color: "d", label: "144°" } }, { note: { at: [7.6, 5.1], text: "Elm · 45" } }] },
      { say: { vi: "a) Trường nào có tỉ lệ giáo viên nữ lớn hơn? Hình quạt nữ của Oak lớn hơn của Elm, nên là trường Oak.", en: "a) Which school has the greater proportion of female teachers? Oak's female sector is larger than Elm's, so it is Oak School." }, show: [{ calc: "252° > 144°" }] },
      { say: { vi: "b) Tính số giáo viên nữ. Oak: viết phân số, rút gọn rồi nhân với tổng số giáo viên.", en: "b) Work out the number of female teachers. Oak: write the fraction, simplify it and multiply by the number of teachers." }, show: [{ calc: "Oak:  252/360 × 20 = 7/10 × 20 = 14" }] },
      { say: { vi: "Làm tương tự với trường Elm.", en: "Do the same for Elm School." }, show: [{ calc: "Elm:  144/360 × 45 = 2/5 × 45 = 18" }] },
      { say: { vi: "Tỉ lệ nữ ở Oak lớn hơn, nhưng số giáo viên nữ ở Elm lại nhiều hơn: biểu đồ tròn chỉ cho tỉ lệ, không cho số lượng.", en: "The proportion is greater in Oak, but there are more female teachers in Elm: a pie chart shows proportions, not actual amounts." }, show: [{ calc: "18 > 14" }] }
    ]
  },
  // ---- 16.5 Representing data ----
  {
    book: "8", unit: 16, sec: "16.5", at: 0, page: 354,
    title: { vi: "Từ bảng số liệu đến biểu đồ cột", en: "From a table to a bar chart" },
    grid: { rows: [["", "Jan", "Feb", "Mar", "Apr", "May", "Jun"], ["Top shelf", 30, 33, 28, 23, 44, 22], ["Middle shelf", 32, 52, 46, 40, 65, 51], ["Bottom shelf", 26, 10, 20, 35, 24, 14], ["Total", 88, 95, 94, 98, 133, 87]], head: 1, side: true, hide: [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6]] },
    graph: { x: [-19, 145], y: [0.2, 6.8], xStep: 20, yStep: 100, yMinor: 1, xName: "", yName: "", h: 330, xLabel: { vi: "Số hộp bán được", en: "Number of boxes sold" } },
    steps: [
      { say: { vi: "Bảng cho biết số hộp ngũ cốc bán được mỗi tháng theo từng kệ. Nhiều số quá nên khó thấy điều gì nổi bật.", en: "The table shows the boxes of cereal sold each month from each shelf. There is a lot of information, and it is hard to see what stands out." }, show: [{ note: { at: [-10, 1], text: "Jan" } }, { note: { at: [-10, 2], text: "Feb" } }, { note: { at: [-10, 3], text: "Mar" } }, { note: { at: [-10, 4], text: "Apr" } }, { note: { at: [-10, 5], text: "May" } }, { note: { at: [-10, 6], text: "Jun" } }] },
      { say: { vi: "Cộng ba kệ của tháng 1 để được tổng số hộp bán trong tháng.", en: "Add the three shelves for January to get the total sales for the month." }, show: [{ hl: [[1, 1], [2, 1], [3, 1]] }, { reveal: [[4, 1]] }, { calc: "30 + 32 + 26 = 88" }, { rect: { from: [0, 0.8], to: [88, 1.2], fill: "c", solid: true, color: "c" } }] },
      { say: { vi: "Làm tương tự cho các tháng còn lại và vẽ mỗi tổng thành một cột.", en: "Do the same for the other months and draw each total as a bar." }, show: [{ reveal: [[4, 2], [4, 3], [4, 4], [4, 5], [4, 6]] }, { rect: { from: [0, 1.8], to: [95, 2.2], fill: "c", solid: true, color: "c" } }, { rect: { from: [0, 2.8], to: [94, 3.2], fill: "c", solid: true, color: "c" } }, { rect: { from: [0, 3.8], to: [98, 4.2], fill: "c", solid: true, color: "c" } }, { rect: { from: [0, 4.8], to: [133, 5.2], fill: "c", solid: true, color: "c" } }, { rect: { from: [0, 5.8], to: [87, 6.2], fill: "c", solid: true, color: "c" } }] },
      { say: { vi: "Nhìn biểu đồ là thấy ngay: tháng 5 bán nhiều hơn hẳn, các tháng khác gần bằng nhau.", en: "The bar chart makes it easy to see: May had the largest sales by quite a long way, and the other months were very similar." }, show: [{ hl: [[4, 5]] }, { note: { at: [139, 5.45], text: "133", color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 16, sec: "16.5", at: 2, page: 377,
    title: { vi: "Ví dụ mẫu 16.5: chọn loại biểu đồ phù hợp", en: "Worked example 16.5: choosing the best diagram" },
    grid: { rows: [["Data", "Best to use"], ["a) The value of gold every Monday morning", "Time series graph"], ["b) Ingredients in 100 ml of two salad dressings", "Compound bar chart"], ["c) The ages of the people on a bus", "Stem-and-leaf diagram"]], head: 1, hide: [[1, 1], [2, 1], [3, 1]] },
    steps: [
      { say: { vi: "Với mỗi bộ dữ liệu, hãy nghĩ xem loại biểu đồ nào phù hợp nhất và vì sao.", en: "For each set of data, think about which type of diagram is best and why." }, show: [] },
      { say: { vi: "a) Giá vàng thay đổi theo thời gian: biểu đồ theo thời gian cho thấy nó thay đổi thế nào.", en: "a) The value of gold changes over time: a time series graph shows how it changes." }, show: [{ reveal: [[1, 1]] }] },
      { say: { vi: "b) Biểu đồ cột chồng gộp các thành phần vào một cột cho mỗi loại, nên dễ so sánh lượng từng thành phần.", en: "b) A compound bar chart combines the ingredients into one bar for each dressing, so the amounts are easy to compare." }, show: [{ reveal: [[2, 1]] }] },
      { say: { vi: "c) Biểu đồ thân–lá gom các tuổi thành nhóm mà vẫn nhìn thấy từng giá trị chính xác.", en: "c) A stem-and-leaf diagram groups the ages but still lets you see the exact values." }, show: [{ reveal: [[3, 1]] }] }
    ]
  },
  // ---- 16.6 Using statistics ----
  {
    book: "8", unit: 16, sec: "16.6", at: 2, page: 381,
    title: { vi: "Ví dụ mẫu 16.6: so sánh khối lượng của nam và nữ", en: "Worked example 16.6: comparing the masses of men and women" },
    graph: { x: [41, 89], y: [0, 3.2], plain: true, h: 210 },
    steps: [
      { say: { vi: "Khối lượng (kg) của 8 nam và 6 nữ ở một câu lạc bộ sức khoẻ, chấm trên một trục số.", en: "The masses (kg) of eight men and six women at a health club, marked on a number line." }, show: [{ seg: { from: [45, 0.6], to: [85, 0.6], color: "#8a93a6" } }, { note: { at: [50, 0.25], text: "50" } }, { note: { at: [60, 0.25], text: "60" } }, { note: { at: [70, 0.25], text: "70" } }, { note: { at: [80, 0.25], text: "80" } }, { point: { at: [65, 2.4], color: "c" } }, { point: { at: [79, 2.4], color: "c" } }, { point: { at: [68, 2.4], color: "c" } }, { point: { at: [72, 2.4], color: "c" } }, { point: { at: [77, 2.4], color: "c" } }, { point: { at: [77, 2.65], color: "c" } }, { point: { at: [81, 2.4], color: "c" } }, { point: { at: [67, 2.4], color: "c" } }, { point: { at: [68, 1.3], color: "d" } }, { point: { at: [52, 1.3], color: "d" } }, { point: { at: [47, 1.3], color: "d" } }, { point: { at: [49, 1.3], color: "d" } }, { point: { at: [50, 1.3], color: "d" } }, { point: { at: [58, 1.3], color: "d" } }, { note: { at: [86, 2.4], text: "men", color: "c" } }, { note: { at: [77, 1.3], text: "women", color: "d" } }, { calc: "Men:  65, 79, 68, 72, 77, 77, 81, 67" }, { calc: "Women:  68, 52, 47, 49, 50, 58" }] },
      { say: { vi: "Trung bình của nam: cộng 8 giá trị rồi chia cho 8.", en: "The mean for the men: add the 8 values and divide by 8." }, show: [{ calc: "65 + 79 + 68 + 72 + 77 + 77 + 81 + 67 = 586" }, { calc: "586 ÷ 8 = 73.25 kg" }, { seg: { from: [73.25, 2.1], to: [73.25, 2.9], dash: true, color: "c" } }] },
      { say: { vi: "Trung bình của nữ: cộng 6 giá trị rồi chia cho 6.", en: "The mean for the women: add the 6 values and divide by 6." }, show: [{ calc: "68 + 52 + 47 + 49 + 50 + 58 = 324" }, { calc: "324 ÷ 6 = 54 kg" }, { seg: { from: [54, 1], to: [54, 1.8], dash: true, color: "d" } }] },
      { say: { vi: "So sánh hai số trung bình: tính trung bình thì nam nặng hơn nữ 19.25 kg.", en: "Compare the means: on average, the men are 19.25 kg heavier than the women." }, show: [{ calc: "73.25 − 54 = 19.25 kg" }] },
      { say: { vi: "Khoảng biến thiên = giá trị lớn nhất trừ giá trị nhỏ nhất.", en: "The range is the largest value minus the smallest value." }, show: [{ seg: { from: [65, 2.05], to: [81, 2.05], color: "c" } }, { seg: { from: [47, 0.95], to: [68, 0.95], color: "d" } }, { calc: "Men:  81 − 65 = 16 kg" }, { calc: "Women:  68 − 47 = 21 kg" }] },
      { say: { vi: "21 kg lớn hơn 16 kg: khối lượng của nữ phân tán hơn, của nam đồng đều hơn.", en: "21 kg is greater than 16 kg: the women's masses are more varied than the men's." }, show: [{ calc: "21 > 16" }] }
    ]
  }
);
