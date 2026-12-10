// 📖 Book figures of Unit 16 "Interpreting results" (Learner's Book 7, pages 337–378), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 16.1 Two-way tables ----
  {
    book: "7", unit: 16, sec: "16.1", at: 4, page: 340,
    title: { vi: "Bảng tần số: số tin nhắn 30 người gửi trong một ngày", en: "A frequency table: text messages sent by 30 people in one day" },
    grid: { rows: [["Number of text messages sent", "Frequency"], ["0–9", 8], ["10–19", 12], ["20–29", 7], ["30–39", 3]], head: 1 },
    steps: [
      { say: { vi: "Bảng tần số này cho biết số tin nhắn mà 30 người gửi trong một ngày.", en: "This frequency table shows the number of text messages sent by 30 people in one day." }, show: [] },
      { say: { vi: "Mỗi hàng là một nhóm. Ví dụ: 12 người gửi từ 10 đến 19 tin nhắn.", en: "Each row is one group. For example, 12 people sent from 10 to 19 text messages." }, show: [{ hl: [[2, 0], [2, 1]] }] },
      { say: { vi: "Cộng các tần số thì được tổng số người.", en: "Add the frequencies to get the total number of people." }, show: [{ hl: [[1, 1], [2, 1], [3, 1], [4, 1]] }, { calc: "8 + 12 + 7 + 3 = 30" }] },
      { say: { vi: "Bảng kiểu này chỉ cho thấy một loại thông tin. Muốn cho thấy nhiều hơn, ta dùng bảng hai chiều.", en: "This type of table shows one piece of information. To show more than one, you can use a two-way table." }, show: [] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.1", at: 1, page: 340,
    title: { vi: "Ví dụ mẫu 16.1: bảng hai chiều của đội khúc côn cầu", en: "Worked example 16.1: the hockey team's two-way table" },
    grid: { rows: [["", "Win", "Draw", "Lose", "Total"], ["Home games", 7, 3, 2, 12], ["Away games", 3, 4, 5, 12], ["Total", 10, 7, 7, 24]], head: 1, side: true },
    steps: [
      { say: { vi: "Bảng hai chiều ghi kết quả các trận của một đội khúc côn cầu trong một mùa: hàng là sân nhà hay sân khách, cột là thắng, hoà hay thua.", en: "The two-way table shows the results of a hockey team's games in one season: the rows are home or away, the columns are win, draw or lose." }, show: [] },
      { say: { vi: "a) Đội thua mấy trận sân nhà? Tìm ô nơi hàng “Home games” gặp cột “Lose”.", en: "a) How many home games did the team lose? Find where the ‘Home games’ row and the ‘Lose’ column meet." }, show: [{ hl: [[1, 0], [0, 3], [1, 3]] }, { calc: "a  2" }] },
      { say: { vi: "b) Đội thắng mấy trận sân khách? Hàng “Away games” gặp cột “Win”.", en: "b) How many away games did the team win? The ‘Away games’ row meets the ‘Win’ column." }, show: [{ hl: [[2, 0], [0, 1], [2, 1]] }, { calc: "b  3" }] },
      { say: { vi: "c) Đội hoà tất cả mấy trận? Hàng “Total” gặp cột “Draw”.", en: "c) How many games did the team draw altogether? The ‘Total’ row meets the ‘Draw’ column." }, show: [{ hl: [[3, 0], [0, 2], [3, 2]] }, { calc: "c  7" }] },
      { say: { vi: "d) Cả mùa đội đá bao nhiêu trận? Hàng “Total” gặp cột “Total”.", en: "d) What is the total number of games played? The ‘Total’ row meets the ‘Total’ column." }, show: [{ hl: [[3, 0], [0, 4], [3, 4]] }, { calc: "d  24" }] }
    ]
  },
  // ---- 16.2 Dual and compound bar charts ----
  {
    book: "7", unit: 16, sec: "16.2", at: 0, page: 345,
    title: { vi: "Biểu đồ cột kép và Ví dụ mẫu 16.2a", en: "The dual bar chart and Worked example 16.2a" },
    graph: { x: [0, 12.5], y: [-1.5, 10.8], xStep: 100, xMinor: 1, yStep: 2, yMinor: 1, xName: "", yName: "", h: 390, xLabel: { vi: "Tên học sinh", en: "Student name" }, yLabel: { vi: "Số đĩa CD và DVD", en: "Number of CDs and DVDs" } },
    steps: [
      { say: { vi: "Biểu đồ cho biết ba bạn có bao nhiêu đĩa CD và DVD. Cột xanh là CD: Amber 8, Wenkai 9, Karl 2.", en: "The chart shows how many CDs and DVDs three students have. The blue bars are CDs: Amber 8, Wenkai 9, Karl 2." }, show: [{ rect: { from: [1, 0], to: [2, 8], fill: "g", solid: true, color: "g" } }, { rect: { from: [4, 0], to: [5, 9], fill: "g", solid: true, color: "g" } }, { rect: { from: [7, 0], to: [8, 2], fill: "g", solid: true, color: "g" } }, { note: { at: [2, -0.8], text: "Amber" } }, { note: { at: [5, -0.8], text: "Wenkai" } }, { note: { at: [8, -0.8], text: "Karl" } }, { rect: { from: [10.2, 7.6], to: [10.7, 8.2], fill: "g", solid: true, color: "g" } }, { note: { at: [10.95, 7.9], text: "CD", anchor: "start" } }] },
      { say: { vi: "Biểu đồ cột kép đặt nhóm số liệu thứ hai ngay bên cạnh. Cột đỏ là DVD: Amber 2, Wenkai 5, Karl 7.", en: "A dual bar chart has the second set of data side by side. The red bars are DVDs: Amber 2, Wenkai 5, Karl 7." }, show: [{ rect: { from: [2, 0], to: [3, 2], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [5, 0], to: [6, 5], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [8, 0], to: [9, 7], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [10.2, 8.6], to: [10.7, 9.2], fill: "#d9483b", solid: true, color: "#d9483b" } }, { note: { at: [10.95, 8.9], text: "DVD", anchor: "start" } }] },
      { say: { vi: "a i) Ai có nhiều DVD nhất? DVD là các cột đỏ, và cột đỏ của Karl cao nhất.", en: "a i) Who has the most DVDs? DVDs are the red bars, and Karl has the tallest red bar." }, show: [{ mark: { at: [8.5, 7], label: "Karl" } }, { calc: "a i  Karl" }] },
      { say: { vi: "a ii) Amber có nhiều CD hơn DVD bao nhiêu? Cột xanh của Amber lên tới 8, cột đỏ lên tới 2. Lấy hiệu.", en: "a ii) How many more CDs than DVDs does Amber have? Her blue bar goes to 8 and her red bar goes to 2. Work out the difference." }, show: [{ guide: { at: [1, 8] } }, { guide: { at: [2, 2] } }, { calc: "Number of CDs = 8" }, { calc: "Number of DVDs = 2" }, { calc: "8 − 2 = 6" }, { calc: "She has 6 more" }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.2", at: 1, page: 345,
    title: { vi: "Biểu đồ cột chồng và Ví dụ mẫu 16.2b", en: "The compound bar chart and Worked example 16.2b" },
    graph: { x: [0, 12.5], y: [-1.9, 15.5], xStep: 100, xMinor: 1, yStep: 2, yMinor: 1, xName: "", yName: "", h: 400, xLabel: { vi: "Tên học sinh", en: "Student name" }, yLabel: { vi: "Số đĩa CD và DVD", en: "Number of CDs and DVDs" } },
    steps: [
      { say: { vi: "Vẫn số liệu đó. Bắt đầu bằng phần CD màu xanh: Amber 8, Wenkai 9, Karl 2.", en: "The same data. Start with the blue CD parts: Amber 8, Wenkai 9, Karl 2." }, show: [{ rect: { from: [1, 0], to: [3, 8], fill: "g", solid: true, color: "g" } }, { rect: { from: [4, 0], to: [6, 9], fill: "g", solid: true, color: "g" } }, { rect: { from: [7, 0], to: [9, 2], fill: "g", solid: true, color: "g" } }, { note: { at: [2, -1.1], text: "Amber" } }, { note: { at: [5, -1.1], text: "Wenkai" } }, { note: { at: [8, -1.1], text: "Karl" } }, { rect: { from: [10.2, 10.6], to: [10.7, 11.4], fill: "g", solid: true, color: "g" } }, { note: { at: [10.95, 11], text: "CD", anchor: "start" } }] },
      { say: { vi: "Biểu đồ cột chồng gộp các nhóm số liệu vào một cột: phần DVD màu đỏ xếp lên trên phần CD.", en: "A compound bar chart combines the sets of data into one bar: the red DVD part goes on top of the CD part." }, show: [{ rect: { from: [1, 8], to: [3, 10], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [4, 9], to: [6, 14], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [7, 2], to: [9, 9], fill: "#d9483b", solid: true, color: "#d9483b" } }, { rect: { from: [10.2, 12], to: [10.7, 12.8], fill: "#d9483b", solid: true, color: "#d9483b" } }, { note: { at: [10.95, 12.4], text: "DVD", anchor: "start" } }] },
      { say: { vi: "b i) Ai có tổng số CD và DVD nhiều nhất? Wenkai có cột gộp cao nhất.", en: "b i) Who has the most CDs and DVDs in total? Wenkai has the tallest combined bar." }, show: [{ mark: { at: [5, 14], label: "Wenkai" } }, { calc: "b i  Wenkai" }] },
      { say: { vi: "b ii) Karl có tất cả bao nhiêu CD và DVD? Đỉnh cột gộp của Karl ở mức 9.", en: "b ii) How many CDs and DVDs does Karl have in total? The height of Karl's combined bar is at 9." }, show: [{ guide: { at: [7, 9] } }, { calc: "b ii  9" }] }
    ]
  },
  // ---- 16.3 Pie charts and waffle diagrams ----
  {
    book: "7", unit: 16, sec: "16.3", at: 1, page: 353,
    title: { vi: "Ví dụ mẫu 16.3a: vẽ biểu đồ tròn", en: "Worked example 16.3a: drawing a pie chart" },
    grid: { rows: [["Type of holiday", "Number of people"], ["activity", 32], ["beach", 27], ["city break", 24], ["other", 7]], head: 1 },
    graph: { x: [-1.5, 1.5], y: [-1.3, 1.5], plain: true, equal: true, h: 330 },
    steps: [
      { say: { vi: "Hỏi 90 người về kiểu kì nghỉ năm ngoái. Trước hết tính số độ ứng với mỗi người: cả hình tròn 360° chia cho 90 người.", en: "Ninety people were asked what type of holiday they had. First work out the number of degrees per person: the whole circle, 360°, shared between 90 people." }, show: [{ calc: "360° ÷ 90 people = 4° per person" }] },
      { say: { vi: "Rồi tính số độ của từng hình quạt: số người × 4°.", en: "Now work out the number of degrees for each sector: number of people × 4°." }, show: [{ calc: "Activity:  32 × 4° = 128°" }, { calc: "Beach:  27 × 4° = 108°" }, { calc: "City break:  24 × 4° = 96°" }, { calc: "Other:  7 × 4° = 28°" }] },
      { say: { vi: "Kiểm tra: tổng tất cả các hình quạt phải là 360°.", en: "Check that the total of all the sectors is 360°." }, show: [{ calc: "128° + 108° + 96° + 28° = 360° ✓" }] },
      { say: { vi: "Vẽ biểu đồ tròn, dùng thước đo góc để đo chính xác từng hình quạt. Ghi tiêu đề và nhãn cho mỗi hình quạt.", en: "Draw the pie chart, using a protractor to measure each sector accurately. Give it a title and label each sector." }, show: [{ note: { at: [0, 1.36], text: "Type of holiday" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -38, to: 90, fill: "#f08a24" } }, { note: { at: [0.72, 0.36], text: "activity" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -146, to: -38, fill: "#e0509a" } }, { note: { at: [0, -0.8], text: "beach" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -242, to: -146, fill: "#e8c600" } }, { note: { at: [-0.75, 0.32], text: "city break" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -270, to: -242, fill: "g" } }, { note: { at: [-0.21, 0.84], text: "other" } }, { note: { at: [0.36, 0.14], text: "128°", color: "b" } }, { note: { at: [-0.01, -0.4], text: "108°", color: "b" } }, { note: { at: [-0.36, 0.02], text: "96°", color: "b" } }, { note: { at: [-0.12, 0.5], text: "28°", color: "b" } }] },
      { say: { vi: "ii) Bao nhiêu phần trăm số người đi nghỉ ở biển? 27 trong 90 người. Hình quạt 108° cũng đúng bằng 30% của cả vòng tròn.", en: "ii) What percentage went on a beach holiday? 27 out of the 90 people. The 108° beach sector is also 30% of a full circle." }, show: [{ hl: [[2, 0], [2, 1]] }, { calc: "27/90 × 100 = 30%" }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.3", at: 2, page: 353,
    title: { vi: "Ví dụ mẫu 16.3b: đọc biểu đồ tròn", en: "Worked example 16.3b: reading a pie chart" },
    graph: { x: [-1.5, 1.5], y: [-1.3, 1.5], plain: true, equal: true, h: 330 },
    steps: [
      { say: { vi: "Biểu đồ tròn cho biết 90 người đã đi nghỉ ở đâu. Góc của “Other countries” không được ghi.", en: "The pie chart shows where the 90 people went on holiday. The angle for ‘Other countries’ is not given." }, show: [{ note: { at: [0, 1.36], text: "Holiday destination" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: 60, to: 90, fill: "#f08a24" } }, { note: { at: [0.22, 0.84], text: "Spain" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -73, to: 60, fill: "#e0509a" } }, { note: { at: [0.76, -0.09], text: "USA" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -145, to: -73, fill: "#e8c600" } }, { note: { at: [-0.26, -0.78], text: "Greece" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -190, to: -145, fill: "g" } }, { note: { at: [-0.76, -0.22], text: "Thailand" } }, { arc: { at: [0, 0], r: 1.15, units: true, from: -270, to: -190, fill: "e" } }, { note: { at: [-0.52, 0.66], text: "Other countries" } }, { note: { at: [0.13, 0.5], text: "30°", color: "b" } }, { note: { at: [0.33, -0.04], text: "133°", color: "b" } }, { note: { at: [-0.13, -0.38], text: "72°", color: "b" } }, { note: { at: [-0.37, -0.08], text: "45°", color: "b" } }] },
      { say: { vi: "i) Phân số số người đi Tây Ban Nha: 30° trong 360°. Rút gọn phân số.", en: "i) The fraction that went to Spain: 30° out of 360°. Cancel the fraction to its simplest form." }, show: [{ calc: "30/360 = 1/12" }] },
      { say: { vi: "ii) Phần trăm đi Hy Lạp: 72° trong 360°. Rút gọn rồi đổi phân số ra phần trăm.", en: "ii) The percentage that went to Greece: 72° out of 360°. Cancel the fraction, then change it to a percentage." }, show: [{ calc: "72/360 = 1/5" }, { calc: "1/5 = 2/10 = 20%" }] },
      { say: { vi: "iii) Bao nhiêu người đi các nước khác? Cộng số độ của bốn nước đã biết, rồi lấy 360° trừ đi.", en: "iii) How many people went to other countries? Add the degrees shown for the four countries, then subtract the total from 360°." }, show: [{ calc: "30 + 133 + 72 + 45 = 280°" }, { calc: "360 − 280 = 80°" }, { note: { at: [-0.3, 0.3], text: "80°", color: "b" } }] },
      { say: { vi: "80° trong 360° là phần của các nước khác. Rút gọn, rồi nhân phân số với 90 để ra số người.", en: "80° out of 360° is for other countries. Cancel the fraction, then multiply it by 90 to get the number of people." }, show: [{ calc: "80/360 = 2/9" }, { calc: "2/9 × 90 = 20 people" }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.3", at: 3, page: 356,
    title: { vi: "Biểu đồ ô vuông: màu xe trong bãi đỗ xe của trường", en: "A waffle diagram: the colours of the cars in a school's staff car park" },
    graph: { x: [-0.3, 8.3], y: [-0.3, 3.3], plain: true, equal: true, h: 230 },
    steps: [
      { say: { vi: "Biểu đồ ô vuông cho biết màu của các xe trong bãi đỗ xe giáo viên. Mỗi ô vuông là một chiếc xe.", en: "The waffle diagram shows the colours of the cars in a school's staff car park. Each square is one car." }, show: [{ rect: { from: [0, 2], to: [1, 3], fill: "#e8262d", solid: true, color: "a" } }, { rect: { from: [0, 1], to: [1, 2], fill: "#e8262d", solid: true, color: "a" } }, { rect: { from: [0, 0], to: [1, 1], fill: "#e8262d", solid: true, color: "a" } }, { rect: { from: [1, 2], to: [2, 3], fill: "#7fb0e6", solid: true, color: "a" } }, { rect: { from: [2, 2], to: [3, 3], fill: "#7fb0e6", solid: true, color: "a" } }, { rect: { from: [1, 1], to: [2, 2], fill: "#7fb0e6", solid: true, color: "a" } }, { rect: { from: [2, 1], to: [3, 2], fill: "#7fb0e6", solid: true, color: "a" } }, { rect: { from: [1, 0], to: [2, 1], fill: "#7fb0e6", solid: true, color: "a" } }, { rect: { from: [3, 2], to: [4, 3], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [4, 2], to: [5, 3], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [5, 2], to: [6, 3], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [3, 1], to: [4, 2], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [4, 1], to: [5, 2], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [2, 0], to: [3, 1], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [3, 0], to: [4, 1], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [4, 0], to: [5, 1], fill: "#a9c8a4", solid: true, color: "a" } }, { rect: { from: [5, 1], to: [6, 2], fill: "#f5b915", solid: true, color: "a" } }, { rect: { from: [6, 2], to: [7, 3], color: "a" } }, { rect: { from: [7, 2], to: [8, 3], color: "a" } }, { rect: { from: [6, 1], to: [7, 2], color: "a" } }, { rect: { from: [7, 1], to: [8, 2], color: "a" } }, { rect: { from: [5, 0], to: [6, 1], color: "a" } }, { rect: { from: [6, 0], to: [7, 1], color: "a" } }, { rect: { from: [7, 0], to: [8, 1], color: "a" } }] },
      { say: { vi: "Sách đã điền sẵn dòng đầu của bảng: có 3 ô màu đỏ, nên có 3 xe đỏ.", en: "The book fills in the first row of the table: there are 3 red squares, so there are 3 red cars." }, show: [{ poly: { pts: [[0, 0], [1, 0], [1, 3], [0, 3]], color: "a" } }, { note: { at: [0.5, 1.5], text: "3", big: true } }, { calc: "red:  3 cars" }] },
      { say: { vi: "Đến lượt em: đếm số ô xanh dương, xanh lá, vàng và trắng để điền nốt bảng. Sau đó em có thể vẽ biểu đồ tròn từ bảng.", en: "Your turn: count the blue, green, yellow and white squares to complete the table. Then you can draw a pie chart from the table." }, show: [{ calc: "blue: ?    green: ?    yellow: ?    white: ?" }] }
    ]
  },
  // ---- 16.4 Infographics ----
  {
    book: "7", unit: 16, sec: "16.4", at: 0, page: 358,
    title: { vi: "Một đồ hoạ thông tin: người lớn đi bộ mỗi ngày", en: "An infographic: adults that go for a walk every day" },
    graph: { x: [0, 8], y: [0, 5], plain: true, equal: true, h: 250 },
    steps: [
      { say: { vi: "Đồ hoạ thông tin (infographic) trình bày thông tin hoặc số liệu bằng hình ảnh, nhanh và rõ.", en: "An infographic is a visual representation of information or data. It shows information quickly and clearly." }, show: [{ note: { at: [4, 4.5], text: "Percentage of adults that go for a walk every day" } }, { rect: { from: [1, 0.4], to: [4, 3.8], fill: "e", color: "e" } }, { rect: { from: [4, 0.4], to: [7, 3.8], fill: "g", color: "g" } }, { note: { at: [2.5, 2.1], text: "54% of women", big: true } }, { note: { at: [5.5, 2.1], text: "45% of men", big: true } }] },
      { say: { vi: "Nhìn là thấy ngay: hơn một nửa (50%) phụ nữ đi bộ mỗi ngày.", en: "You see it at once: over a half (50%) of women go for a walk every day." }, show: [{ calc: "54% > 50%" }] },
      { say: { vi: "Còn nam giới thì chưa tới một nửa đi bộ mỗi ngày.", en: "Less than a half of men go for a walk every day." }, show: [{ calc: "45% < 50%" }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.4", at: 2, page: 358,
    title: { vi: "Ví dụ mẫu 16.4: tuổi của người lớn trong một ngôi làng", en: "Worked example 16.4: the ages of the adults living in a village" },
    graph: { x: [0, 12], y: [0, 5.4], plain: true, equal: true, h: 250 },
    steps: [
      { say: { vi: "Đồ hoạ thông tin này có hai biểu đồ: bên trái là tỉ lệ nam và nữ, bên phải là phần trăm theo nhóm tuổi.", en: "This infographic has two charts: on the left the percentages of men and women, on the right the percentages in each age group." }, show: [{ poly: { pts: [[2.6, 4.2], [2.4, 4.19], [2.2, 4.15], [2.01, 4.08], [1.83, 3.99], [1.66, 3.87], [1.51, 3.73], [1.38, 3.58], [1.28, 3.41], [1.19, 3.22], [1.14, 3.03], [1.11, 2.83], [1.1, 2.63], [1.13, 2.43], [1.18, 2.23], [1.25, 2.04], [1.35, 1.87], [1.48, 1.71], [1.62, 1.56], [1.78, 1.44], [1.96, 1.34], [2.15, 1.27], [2.34, 1.22], [2.54, 1.2], [2.75, 1.21], [2.95, 1.24], [3.14, 1.3], [3.32, 1.39], [3.08, 1.82], [2.96, 1.77], [2.83, 1.73], [2.7, 1.7], [2.56, 1.7], [2.43, 1.71], [2.3, 1.75], [2.17, 1.8], [2.05, 1.86], [1.95, 1.94], [1.85, 2.04], [1.77, 2.14], [1.7, 2.26], [1.65, 2.39], [1.62, 2.52], [1.6, 2.65], [1.6, 2.79], [1.62, 2.92], [1.66, 3.05], [1.72, 3.17], [1.79, 3.29], [1.88, 3.39], [1.98, 3.48], [2.09, 3.56], [2.21, 3.62], [2.33, 3.66], [2.47, 3.69], [2.6, 3.7]], fill: "f", solid: true, color: "f" } }, { poly: { pts: [[3.32, 1.39], [3.5, 1.5], [3.66, 1.63], [3.79, 1.79], [3.91, 1.96], [4, 2.15], [4.06, 2.35], [4.09, 2.56], [4.1, 2.76], [4.08, 2.97], [4.02, 3.17], [3.94, 3.37], [3.84, 3.55], [3.71, 3.71], [3.56, 3.85], [3.39, 3.97], [3.21, 4.07], [3.01, 4.14], [2.81, 4.19], [2.6, 4.2], [2.6, 3.7], [2.74, 3.69], [2.87, 3.66], [3, 3.61], [3.13, 3.55], [3.24, 3.47], [3.34, 3.37], [3.43, 3.26], [3.5, 3.14], [3.55, 3.02], [3.58, 2.88], [3.6, 2.74], [3.6, 2.6], [3.57, 2.47], [3.53, 2.33], [3.47, 2.21], [3.4, 2.09], [3.3, 1.99], [3.2, 1.9], [3.08, 1.82]], fill: "g", solid: true, color: "g" } }, { note: { at: [0.15, 4.9], text: "58% women", color: "b", anchor: "start" } }, { note: { at: [5.3, 0.5], text: "42% men", color: "g", anchor: "end" } }, { rect: { from: [5.8, 4.3], to: [11.38, 4.9], fill: "f", solid: true, color: "f" } }, { rect: { from: [5.8, 3.2], to: [9.4, 3.8], fill: "g", solid: true, color: "g" } }, { rect: { from: [5.8, 2.1], to: [9.94, 2.7], fill: "g", solid: true, color: "g" } }, { rect: { from: [5.8, 1], to: [10.48, 1.6], fill: "g", solid: true, color: "g" } }, { note: { at: [6, 4.6], text: "18–34", anchor: "start" } }, { note: { at: [6, 3.5], text: "35–44", anchor: "start" } }, { note: { at: [6, 2.4], text: "45–54", anchor: "start" } }, { note: { at: [6, 1.3], text: "55+", anchor: "start" } }, { note: { at: [11.25, 4.6], text: "31%", anchor: "end" } }, { note: { at: [9.27, 3.5], text: "20%", anchor: "end" } }, { note: { at: [9.81, 2.4], text: "23%", anchor: "end" } }, { note: { at: [10.35, 1.3], text: "26%", anchor: "end" } }] },
      { say: { vi: "a) Bao nhiêu phần trăm người lớn là nữ? Biểu đồ bên trái: 58% là nữ và 42% là nam.", en: "a) What percentage of the adults are women? The chart on the left: 58% are women and 42% are men." }, show: [{ calc: "a  58%" }] },
      { say: { vi: "b) Bao nhiêu phần trăm từ 55 tuổi trở lên? Thanh dưới cùng của biểu đồ tuổi: 26%.", en: "b) What percentage are 55 years old or older? The bottom bar of the age chart: 26%." }, show: [{ rect: { from: [5.7, 0.9], to: [10.58, 1.7], color: "#d9483b" } }, { calc: "b  26%" }] },
      { say: { vi: "c) Nhóm tuổi nào có phần trăm cao nhất? Thanh dài nhất, được tô vàng: nhóm 18–34, là 31%.", en: "c) Which age group has the highest percentage? The longest bar, highlighted in yellow: 18–34 years old, with 31%." }, show: [{ rect: { from: [5.7, 4.2], to: [11.48, 5], color: "#d9483b" } }, { calc: "c  18–34 years old" }] },
      { say: { vi: "d) Làng có 650 người lớn. Bao nhiêu người từ 35 đến 44 tuổi? Nhóm này là 20%: tìm 10% của 650 trước, rồi nhân 2.", en: "d) There are 650 adults in the village. How many are 35–44 years old? That group is 20%: first find 10% of 650, then multiply by 2." }, show: [{ rect: { from: [5.7, 3.1], to: [9.5, 3.9], color: "#d9483b" } }, { calc: "10% = 65" }, { calc: "20% = 2 × 65" }, { calc: "= 130" }] }
    ]
  },
  // ---- 16.5 Representing data ----
  {
    book: "7", unit: 16, sec: "16.5", at: 4, page: 364,
    title: { vi: "Chọn loại sơ đồ, đồ thị hay biểu đồ nào?", en: "Which type of diagram, graph or chart?" },
    grid: { rows: [["Type", "Use it when you want to …"], ["Venn or Carroll diagram", "sort data into groups"], ["bar chart", "compare discrete data"], ["dual bar chart", "compare two sets of discrete data"], ["compound bar chart", "see the parts and the totals"], ["frequency diagram", "compare continuous data"], ["line graph", "see change over time"], ["scatter graph", "compare two sets of data points"], ["pie chart", "compare parts with the whole"], ["infographic", "show information quickly"]], head: 1, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1]] },
    steps: [
      { say: { vi: "Khi biểu diễn dữ liệu, em phải quyết định loại sơ đồ nào là tốt nhất. Bảng của sách (trang 364–365) giúp em chọn.", en: "When you represent data, you must decide which type of diagram is best to use. The book's table (pages 364–365) helps you decide." }, show: [] },
      { say: { vi: "Sơ đồ Venn hoặc Carroll: để xếp dữ liệu hay đồ vật vào các nhóm có đặc điểm chung.", en: "A Venn or Carroll diagram: to sort data or objects into groups that have some common features." }, show: [{ reveal: [[1, 1]] }] },
      { say: { vi: "Ba loại biểu đồ cột: cột đơn so sánh dữ liệu rời rạc, cột kép so sánh hai nhóm dữ liệu rời rạc, cột chồng gộp nhiều đại lượng vào một cột để xem từng phần và tổng.", en: "Three bar charts: a bar chart compares discrete data, a dual bar chart compares two sets of discrete data, a compound bar chart combines quantities into one bar to show individual amounts and totals." }, show: [{ reveal: [[2, 1], [3, 1], [4, 1]] }] },
      { say: { vi: "Biểu đồ tần số so sánh dữ liệu liên tục. Đồ thị đường cho thấy dữ liệu thay đổi theo thời gian. Đồ thị phân tán so sánh hai tập điểm dữ liệu.", en: "A frequency diagram compares continuous data. A line graph shows how data changes over time. A scatter graph compares two sets of data points." }, show: [{ reveal: [[5, 1], [6, 1], [7, 1]] }] },
      { say: { vi: "Biểu đồ tròn so sánh tỉ lệ của từng phần với cả tổng. Đồ hoạ thông tin đưa thông tin nhanh, dễ hiểu. Chọn xong, hãy luôn giải thích lí do.", en: "A pie chart compares the proportion of each sector with the whole amount. An infographic shows information in a quick, easy way. Always justify your choice." }, show: [{ reveal: [[8, 1], [9, 1]] }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.5", at: 0, page: 366,
    title: { vi: "Ví dụ mẫu 16.5: chọn loại biểu đồ tốt nhất", en: "Worked example 16.5: choosing the best diagram" },
    graph: { x: [0, 15], y: [0, 5.2], plain: true, equal: true, h: 230 },
    steps: [
      { say: { vi: "a) Độ dày tuyết ở khu trượt tuyết vào cuối mỗi tuần: dùng đồ thị đường, vì nó cho thấy độ dày thay đổi theo thời gian. (Hình vẽ chỉ là phác hoạ, sách không cho số liệu.)", en: "a) The depth of snow at a ski resort at the end of every week: a line graph, because you can see how the depth changes over time. (The sketches are only shapes; the book gives no data.)" }, show: [{ note: { at: [2.5, 4.85], text: "a  line graph" } }, { poly: { pts: [[0.5, 4.4], [0.5, 0.9], [4.5, 0.9]], open: true, color: "a" } }, { curve: { pts: [[0.9, 1.6], [1.5, 2.6], [2.1, 3.4], [2.7, 3], [3.3, 3.9], [3.9, 2.4], [4.3, 1.7]], color: "c" } }, { note: { at: [2.5, 0.45], text: "time", color: "h" } }] },
      { say: { vi: "b) Điểm kiểm tra toán và khoa học của 20 học sinh: dùng đồ thị phân tán. Mỗi học sinh là một điểm, và ta xem hai loại điểm có liên hệ (tương quan) không.", en: "b) The maths and science test scores of 20 students: a scatter graph. You plot one point for each student and see if there is any connection (correlation)." }, show: [{ note: { at: [7.5, 4.85], text: "b  scatter graph" } }, { poly: { pts: [[5.5, 4.4], [5.5, 0.9], [9.5, 0.9]], open: true, color: "a" } }, { point: { at: [6.2, 1.6], color: "d" } }, { point: { at: [6.6, 2.1], color: "d" } }, { point: { at: [7, 1.9], color: "d" } }, { point: { at: [7.4, 2.6], color: "d" } }, { point: { at: [7.8, 2.5], color: "d" } }, { point: { at: [8.2, 3.2], color: "d" } }, { point: { at: [8.6, 3], color: "d" } }, { point: { at: [9, 3.7], color: "d" } }, { note: { at: [7.5, 0.45], text: "maths score", color: "h" } }] },
      { say: { vi: "c) Số huy chương vàng, bạc, đồng của hai nước tại Thế vận hội: dùng biểu đồ cột kép. Hai cột của hai nước đứng cạnh nhau nên dễ so sánh chiều cao.", en: "c) The gold, silver and bronze medals won by two countries at the Olympic Games: a dual bar chart. The bars for each country are side by side, so you can easily compare their heights." }, show: [{ note: { at: [12.5, 4.85], text: "c  dual bar chart" } }, { poly: { pts: [[10.3, 4.4], [10.3, 0.9], [14.9, 0.9]], open: true, color: "a" } }, { rect: { from: [10.6, 0.9], to: [11, 3.6], fill: "g", solid: true, color: "g" } }, { rect: { from: [11, 0.9], to: [11.4, 2.8], fill: "f", solid: true, color: "f" } }, { rect: { from: [12.2, 0.9], to: [12.6, 2.4], fill: "g", solid: true, color: "g" } }, { rect: { from: [12.6, 0.9], to: [13, 3.2], fill: "f", solid: true, color: "f" } }, { rect: { from: [13.8, 0.9], to: [14.2, 3], fill: "g", solid: true, color: "g" } }, { rect: { from: [14.2, 0.9], to: [14.6, 2], fill: "f", solid: true, color: "f" } }, { note: { at: [11, 0.45], text: "gold", color: "h" } }, { note: { at: [12.6, 0.45], text: "silver", color: "h" } }, { note: { at: [14.2, 0.45], text: "bronze", color: "h" } }] }
    ]
  },
  // ---- 16.6 Using statistics ----
  {
    book: "7", unit: 16, sec: "16.6", at: 0, page: 371,
    title: { vi: "Ví dụ mẫu 16.6a: mốt, trung vị và trung bình của tuổi cầu thủ", en: "Worked example 16.6a: the mode, median and mean age of the players" },
    grid: { rows: [[16, 17, 18, 18, 19, 20], [20, 21, 21, 32, 41, ""]], head: 0 },
    steps: [
      { say: { vi: "Đây là tuổi của 11 cầu thủ trong một đội bóng đá, đã xếp theo thứ tự tăng dần.", en: "Here are the ages, in years, of the 11 players in a football team, already in order of increasing size." }, show: [] },
      { say: { vi: "Mốt là giá trị xuất hiện nhiều nhất. Ở đây có ba số cùng xuất hiện nhiều nhất, mỗi số hai lần.", en: "The mode is the most common value. Here three numbers appear the most often, occurring two times each." }, show: [{ hl: [[0, 2], [0, 3], [0, 5], [1, 0], [1, 1], [1, 2]] }, { calc: "Mode = 18, 20 and 21 years old" }] },
      { say: { vi: "Trung vị là giá trị ở giữa. Có 11 cầu thủ nên số ở giữa là số thứ 6: 20 tuổi.", en: "The median is the middle value. There are 11 players, so the middle one is the 6th: 20 years old." }, show: [{ hl: [[0, 5]] }, { calc: "Median = 20 years old" }] },
      { say: { vi: "Trung bình là tổng tất cả các giá trị chia cho số giá trị. Tổng các tuổi là 243.", en: "The mean is the sum of all the values divided by the number of values. The total of all the ages is 243." }, show: [{ calc: "16 + 17 + 18 + 18 + 19 + 20 + 20 + 21 + 21 + 32 + 41 = 243" }] },
      { say: { vi: "Có 11 cầu thủ, nên chia 243 cho 11.", en: "There are 11 players, so divide 243 by 11." }, show: [{ calc: "243 ÷ 11 = 22.1" }, { calc: "Mean = 22.1 years old" }] }
    ]
  },
  {
    book: "7", unit: 16, sec: "16.6", at: 2, page: 371,
    title: { vi: "Ví dụ mẫu 16.6b–d: số trung bình nào tốt nhất, và khoảng biến thiên", en: "Worked example 16.6b–d: the best average, and the range" },
    grid: { rows: [[16, 17, 18, 18, 19, 20], [20, 21, 21, 32, 41, ""]], head: 0 },
    steps: [
      { say: { vi: "b) Số trung bình nào đại diện tốt nhất? Mốt không phải lựa chọn tốt vì có tới ba mốt.", en: "b) Which average best represents the data? The mode is not a good choice because there are three of them." }, show: [{ hl: [[0, 2], [0, 3], [0, 5], [1, 0], [1, 1], [1, 2]] }, { calc: "Mode = 18, 20 and 21" }] },
      { say: { vi: "Trung bình 22.1 bị hai cầu thủ lớn tuổi hơn hẳn kéo lên: chỉ hai người lớn hơn trung bình, còn chín người trẻ hơn.", en: "The mean, 22.1, is affected by the two much older members of the team: only two players are older than the mean, but nine are younger." }, show: [{ hl: [[1, 3], [1, 4]] }, { calc: "Mean = 22.1" }] },
      { say: { vi: "Trung vị 20 nằm ở giữa dữ liệu, nên trong trường hợp này trung vị là số trung bình tốt nhất.", en: "The median, 20, is in the middle of the data, so the median is the best average to use in this case." }, show: [{ hl: [[0, 5]] }, { calc: "Median = 20   (the best average here)" }] },
      { say: { vi: "c) Khoảng biến thiên = giá trị lớn nhất − giá trị nhỏ nhất. Người lớn tuổi nhất 41, người trẻ nhất 16.", en: "c) Range = largest value − smallest value. The oldest player is 41 and the youngest is 16." }, show: [{ hl: [[0, 0], [1, 4]] }, { calc: "41 − 16 = 25" }, { calc: "Range = 25 years" }] },
      { say: { vi: "d) Một đội khác có khoảng biến thiên 14 năm. 25 > 14, nên tuổi của đội thứ nhất phân tán hơn: đội thứ nhất có tuổi biến động nhiều hơn.", en: "d) A different team has a range of 14 years. 25 > 14, so the ages of the first team are more spread out: the first team has more variation in ages." }, show: [{ calc: "Range for first team = 25, range for second team = 14" }, { calc: "25 > 14" }] }
    ]
  }
);
