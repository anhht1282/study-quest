// 📖 Book figures of Unit 5 "Angles and constructions" (Learner's Book 7, pages 102–123), redrawn and played step by step.
// Every number comes from the page named in "page"; coordinates are computed so that the drawn angles have the stated sizes. Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 5.1 A sum of 360° ----
  {
    book: "7", unit: 5, sec: "5.1", at: 0, page: 103,
    title: { vi: "Các góc quanh một điểm: tổng bằng 360°", en: "Angles around a point: a sum of 360°" },
    graph: { x: [0, 10], y: [0.4, 5.8], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Bốn đường thẳng gặp nhau tại một điểm, tạo thành bốn góc quanh điểm đó.", en: "Four lines meet at a point and make four angles around it." }, show: [{ curve: { pts: [[5, 3], [3.16, 4.84]] } }, { curve: { pts: [[5, 3], [5.36, 5.57]] } }, { curve: { pts: [[5, 3], [7.36, 1.9]] } }, { curve: { pts: [[5, 3], [2.56, 2.11]] } }] },
      { say: { vi: "Hai góc đầu tiên trong hình của sách: 65° và 53°.", en: "The first two angles of the book's diagram: 65° and 53°." }, show: [{ arc: { at: [5, 3], from: 135, to: 200, r: 46, fill: "c", color: "c" } }, { note: { at: [4.41, 3.13], text: "65°" } }, { arc: { at: [5, 3], from: 82, to: 135, r: 58, fill: "f", color: "f" } }, { note: { at: [4.75, 3.74], text: "53°" } }] },
      { say: { vi: "Hai góc còn lại: 107° và 135°.", en: "The other two angles: 107° and 135°." }, show: [{ arc: { at: [5, 3], from: -25, to: 82, r: 38, fill: "b", color: "b" } }, { note: { at: [5.4, 3.22], text: "107°" } }, { arc: { at: [5, 3], from: 200, to: 335, r: 38, fill: "d", color: "d" } }, { note: { at: [4.98, 2.54], text: "135°" } }] },
      { say: { vi: "Bốn góc ghép lại thành đúng một vòng quay. Một vòng quay là 360°, nên tổng các góc quanh một điểm là 360°.", en: "Together the four angles make one whole turn. A whole turn is 360°, so the sum of the angles around a point is 360°." }, show: [{ calc: "65° + 53° + 107° + 135° = 360°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.1", at: 1, page: 103,
    title: { vi: "Các góc trên một đường thẳng: tổng bằng 180°", en: "Angles on a straight line: a sum of 180°" },
    graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Một đường thẳng, và hai đường khác gặp nó tại cùng một điểm.", en: "A straight line, and two more lines that meet it at the same point." }, show: [{ curve: { pts: [[0.79, 0.31], [9.21, 2.89]] } }, { curve: { pts: [[5, 1.6], [2.44, 2.96]] } }, { curve: { pts: [[5, 1.6], [5.5, 4.46]] } }] },
      { say: { vi: "Ở một phía của đường thẳng có ba góc: 45°, 72° và 63°.", en: "On one side of the straight line there are three angles: 45°, 72° and 63°." }, show: [{ arc: { at: [5, 1.6], from: 152, to: 197, r: 58, fill: "c", color: "c" } }, { note: { at: [4, 1.7], text: "45°" } }, { arc: { at: [5, 1.6], from: 80, to: 152, r: 50, fill: "f", color: "f" } }, { note: { at: [4.69, 2.23], text: "72°" } }, { arc: { at: [5, 1.6], from: 17, to: 80, r: 50, fill: "b", color: "b" } }, { note: { at: [5.48, 2.14], text: "63°" } }] },
      { say: { vi: "Ba góc ghép lại thành nửa vòng quay, nên tổng các góc trên một đường thẳng là 180°.", en: "Together they make half a turn, so the sum of the angles on a straight line is 180°." }, show: [{ seg: { from: [0.79, 0.31], to: [9.21, 2.89] } }, { calc: "45° + 72° + 63° = 180°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.1", at: 2, page: 104,
    title: { vi: "Vì sao tổng các góc của tứ giác bằng 360°", en: "Why the angles of a quadrilateral add up to 360°" },
    graph: { x: [0, 10], y: [0, 5], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Tứ giác có bốn cạnh thẳng và bốn góc.", en: "A quadrilateral has four straight sides and four angles." }, show: [{ poly: { pts: [[2, 3.35], [4.25, 4.35], [7.95, 1.93], [2, 0.6]] } }, { arc: { at: [2, 3.35], from: -90, to: 23.96, r: 22, color: "h" } }, { arc: { at: [4.25, 4.35], from: -156.04, to: -33.19, r: 22, color: "h" } }, { arc: { at: [7.95, 1.93], from: 146.81, to: 192.6, r: 22, color: "h" } }, { arc: { at: [2, 0.6], from: 12.6, to: 90, r: 22, color: "h" } }] },
      { say: { vi: "Vẽ một đoạn thẳng chia tứ giác thành hai tam giác.", en: "Draw a straight line to divide the quadrilateral into two triangles." }, show: [{ seg: { from: [4.25, 4.35], to: [2, 0.6], dash: true } }, { poly: { pts: [[2, 3.35], [4.25, 4.35], [2, 0.6]], fill: "c", color: "c" } }, { poly: { pts: [[4.25, 4.35], [7.95, 1.93], [2, 0.6]], fill: "f", color: "f" } }] },
      { say: { vi: "Sáu góc của hai tam giác ghép thành bốn góc của tứ giác. Tổng các góc của mỗi tam giác là 180°.", en: "The six angles of the two triangles make the angles of the quadrilateral. The sum of the angles of each triangle is 180°." }, show: [{ note: { at: [2.75, 2.75], text: "180°" } }, { note: { at: [4.9, 2.3], text: "180°" } }] },
      { say: { vi: "Vậy tổng các góc của tứ giác là 2 × 180° = 360°. Điều này đúng với mọi tứ giác.", en: "So the sum of the angles of the quadrilateral is 2 × 180° = 360°. This result is true for any quadrilateral." }, show: [{ calc: "2 × 180° = 360°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.1", at: 3, page: 104,
    title: { vi: "Ví dụ mẫu 5.1: ba góc quanh một điểm", en: "Worked example 5.1: three angles around a point" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Ba góc quanh một điểm: 142°, 77° và góc a chưa biết.", en: "Three angles around a point: 142°, 77° and the unknown angle a." }, show: [{ curve: { pts: [[4.5, 3], [1.13, 2.59]] } }, { curve: { pts: [[4.5, 3], [6.76, 5.26]] } }, { curve: { pts: [[4.5, 3], [7.21, 1.3]] } }, { arc: { at: [4.5, 3], from: 45, to: 187, r: 38, fill: "c", color: "c" } }, { note: { at: [4.3, 3.41], text: "142°" } }, { arc: { at: [4.5, 3], from: -32, to: 45, r: 46, fill: "f", color: "f" } }, { note: { at: [5.1, 3.07], text: "77°" } }, { arc: { at: [4.5, 3], from: 187, to: 328, r: 38, fill: "b", color: "b" } }, { note: { at: [4.4, 2.55], text: "a" } }] },
      { say: { vi: "Trước hết cộng hai góc đã biết.", en: "First add the two angles you know." }, show: [{ calc: "142° + 77° = 219°" }] },
      { say: { vi: "Tổng ba góc là 360°, nên lấy 360° trừ đi 219°.", en: "The sum of the three angles is 360°, so subtract 219° from 360°." }, show: [{ calc: "142° + 77° = 219°" }, { calc: "a = 360° − 219° = 141°" }, { note: { at: [4.4, 1.2], text: "a = 141°", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.1", at: 3, page: 105,
    title: { vi: "Ví dụ mẫu 5.2: góc thứ tư của tứ giác", en: "Worked example 5.2: the fourth angle of a quadrilateral" },
    steps: [
      { say: { vi: "Ba góc của một tứ giác đều bằng 85°. Tính tổng của ba góc đó.", en: "Three of the angles of a quadrilateral are each equal to 85°. Work out the sum of those three angles." }, show: [{ calc: "3 × 85° = 255°" }] },
      { say: { vi: "Cả bốn góc cộng lại bằng 360°.", en: "All four angles add up to 360°." }, show: [{ calc: "3 × 85° = 255°" }, { calc: "255° + fourth angle = 360°" }] },
      { say: { vi: "Lấy 360° trừ đi 255° để được góc thứ tư.", en: "Subtract 255° from 360° to get the fourth angle." }, show: [{ calc: "3 × 85° = 255°" }, { calc: "360° − 255° = 105°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.1", at: 4, page: 105,
    title: { vi: "Ví dụ mẫu 5.3: các góc của hình cánh diều", en: "Worked example 5.3: the angles of a kite" },
    graph: { x: [0, 10], y: [0.4, 6.2], plain: true, equal: true, h: 310 },
    steps: [
      { say: { vi: "Hình này là hình cánh diều. Biết hai góc 135° và 80°, cần tìm góc a và góc b.", en: "This shape is a kite. Two angles are 135° and 80°; find the missing angles a and b." }, show: [{ poly: { pts: [[5, 5.3], [7.12, 4.42], [5, 1.09], [2.88, 4.42]] } }, { seg: { from: [3.99, 4.73], to: [3.89, 4.99], color: "a" } }, { seg: { from: [6.11, 4.99], to: [6.01, 4.73], color: "a" } }, { seg: { from: [4.03, 2.89], to: [3.79, 2.73], color: "a" } }, { seg: { from: [4.09, 2.78], to: [3.85, 2.62], color: "a" } }, { seg: { from: [6.21, 2.73], to: [5.97, 2.89], color: "a" } }, { seg: { from: [6.15, 2.62], to: [5.91, 2.78], color: "a" } }, { arc: { at: [5, 5.3], from: 202.5, to: 337.5, r: 34, fill: "c", color: "c" } }, { note: { at: [5, 4.94], text: "135°" } }, { arc: { at: [2.88, 4.42], from: 302.5, to: 382.5, r: 34, fill: "f", color: "f" } }, { note: { at: [3.28, 4.29], text: "80°" } }, { arc: { at: [7.12, 4.42], from: 157.5, to: 237.5, r: 34, fill: "b", color: "b" } }, { note: { at: [6.72, 4.29], text: "a" } }, { arc: { at: [5, 1.09], from: 57.5, to: 122.5, r: 44, fill: "d", color: "d" } }, { note: { at: [5, 1.69], text: "b" } }] },
      { say: { vi: "Hình cánh diều có một trục đối xứng thẳng đứng, nên góc a bằng góc 80° ở bên kia.", en: "There is a vertical line of symmetry, so angle a is equal to the 80° angle on the other side." }, show: [{ seg: { from: [5, 6.1], to: [5, 5.42], dash: true } }, { seg: { from: [5, 4.6], to: [5, 2], dash: true } }, { seg: { from: [5, 1.05], to: [5, 0.5], dash: true } }, { note: { at: [8.3, 4.42], text: "a = 80°", color: "b" } }, { calc: "a = 80°" }] },
      { say: { vi: "Bốn góc cộng lại bằng 360°. Cộng ba góc đã biết.", en: "The four angles add up to 360°. Add the three angles you know." }, show: [{ calc: "135° + 80° + 80° = 295°" }] },
      { say: { vi: "Lấy 360° trừ đi 295° để được góc b.", en: "Subtract 295° from 360° to get angle b." }, show: [{ calc: "135° + 80° + 80° = 295°" }, { calc: "b = 360° − 295° = 65°" }, { note: { at: [6.5, 1.2], text: "b = 65°", color: "d" } }] }
    ]
  },
  // ---- 5.2 Intersecting lines ----
  {
    book: "7", unit: 5, sec: "5.2", at: 0, page: 109,
    title: { vi: "Hai đường thẳng cắt nhau: các góc đối đỉnh bằng nhau", en: "Intersecting lines: opposite angles are equal" },
    graph: { x: [0, 10], y: [0, 5.2], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Hai đường thẳng cắt nhau tại một điểm và tạo thành bốn góc a, b, c, d.", en: "Two lines intersect at a point and make four angles a, b, c and d." }, show: [{ curve: { pts: [[0.84, 2.02], [9.16, 3.18]] } }, { curve: { pts: [[1.88, 4.4], [8.12, 0.8]] } }, { note: { at: [3.92, 2.81], text: "a" } }, { note: { at: [5.11, 3.19], text: "b" } }, { note: { at: [6.08, 2.39], text: "c" } }, { note: { at: [4.89, 2.01], text: "d" } }] },
      { say: { vi: "Góc a và góc c nằm đối nhau qua giao điểm: chúng là hai góc đối đỉnh và bằng nhau.", en: "Angles a and c face each other across the point: they are opposite angles, and they are equal." }, show: [{ arc: { at: [5, 2.6], from: 150, to: 188, r: 76, fill: "c", color: "c" } }, { arc: { at: [5, 2.6], from: -30, to: 8, r: 76, fill: "c", color: "c" } }] },
      { say: { vi: "Góc b và góc d cũng là hai góc đối đỉnh, nên cũng bằng nhau.", en: "Angles b and d are also opposite angles, so they are equal too." }, show: [{ arc: { at: [5, 2.6], from: 8, to: 150, r: 46, fill: "b", color: "b" } }, { arc: { at: [5, 2.6], from: 188, to: 330, r: 46, fill: "b", color: "b" } }] },
      { say: { vi: "Khi hai đường thẳng cắt nhau, các góc đối đỉnh bằng nhau.", en: "When two lines intersect, opposite angles are equal." }, show: [{ calc: "a = c,   b = d" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.2", at: 1, page: 110,
    title: { vi: "Ví dụ mẫu 5.4: tìm các góc p, q và r", en: "Worked example 5.4: work out angles p, q and r" },
    graph: { x: [0, 10], y: [0, 5.4], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Hai đường thẳng cắt nhau. Một góc bằng 53°; cần tìm p, q và r.", en: "Two lines intersect. One angle is 53°; work out p, q and r." }, show: [{ curve: { pts: [[1.26, 0.79], [8.74, 4.61]] } }, { curve: { pts: [[1.23, 4.54], [8.77, 0.86]] } }, { arc: { at: [5, 2.7], from: 154, to: 207, r: 62, fill: "f", color: "f" } }, { note: { at: [4.18, 2.69], text: "53°" } }, { note: { at: [4.99, 3.3], text: "p" } }, { note: { at: [6, 2.71], text: "q" } }, { note: { at: [5.01, 2.1], text: "r" } }] },
      { say: { vi: "53° và p là hai góc trên một đường thẳng, nên tổng của chúng là 180°.", en: "53° and p are angles on a straight line, so their sum is 180°." }, show: [{ seg: { from: [1.26, 0.79], to: [8.74, 4.61] } }, { arc: { at: [5, 2.7], from: 27, to: 154, r: 40, fill: "c", color: "c" } }, { calc: "p = 180° − 53° = 127°" }] },
      { say: { vi: "53° và q là hai góc đối đỉnh, nên bằng nhau.", en: "53° and q are opposite angles, so they are equal." }, show: [{ arc: { at: [5, 2.7], from: -26, to: 27, r: 62, fill: "f", color: "f" } }, { calc: "p = 180° − 53° = 127°" }, { calc: "q = 53°" }] },
      { say: { vi: "p và r là hai góc đối đỉnh, nên bằng nhau.", en: "p and r are opposite angles, so they are equal." }, show: [{ arc: { at: [5, 2.7], from: 207, to: 334, r: 40, fill: "c", color: "c" } }, { calc: "p = 180° − 53° = 127°" }, { calc: "q = 53°" }, { calc: "r = 127°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.2", at: 2, page: 110,
    title: { vi: "Đường vuông góc, đường song song và cát tuyến", en: "Perpendicular lines, parallel lines and a transversal" },
    graph: { x: [0, 10], y: [0.4, 6], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Hai đường thẳng này cắt nhau và góc giữa chúng là góc vuông: chúng vuông góc với nhau.", en: "These two lines intersect and the angle between them is a right angle: they are perpendicular lines." }, show: [{ curve: { pts: [[0.36, 2.76], [3.64, 3.64]] } }, { curve: { pts: [[2.44, 1.56], [1.56, 4.84]] } }, { arc: { at: [2, 3.2], from: 15, to: 105, r: 18 } }, { note: { at: [2, 0.9], text: "perpendicular" } }] },
      { say: { vi: "AB và CD là hai đường thẳng không cắt nhau: chúng song song. Các mũi tên cho biết hai đường song song.", en: "AB and CD are two lines that do not intersect: they are parallel. The arrows show that the lines are parallel." }, show: [{ curve: { pts: [[4.7, 5.14], [8.5, 3.36]] } }, { curve: { pts: [[4.4, 3.14], [8.2, 1.36]] } }, { arrow: { from: [7.69, 3.74], to: [8.1, 3.55], color: "c" } }, { arrow: { from: [7.39, 1.74], to: [7.8, 1.55], color: "c" } }, { note: { at: [4.43, 5.27], text: "A" } }, { note: { at: [8.77, 3.23], text: "B" } }, { note: { at: [4.13, 3.27], text: "C" } }, { note: { at: [8.47, 1.23], text: "D" } }] },
      { say: { vi: "Đường thẳng EF cắt cả hai đường song song. Đường như vậy gọi là cát tuyến.", en: "The line EF crosses the parallel lines. This line is called a transversal." }, show: [{ seg: { from: [4.38, 1.51], to: [8.44, 4.92] } }, { note: { at: [4.15, 1.32], text: "E" } }, { note: { at: [8.67, 5.11], text: "F" } }, { note: { at: [8.9, 5.6], text: "transversal", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.2", at: 3, page: 110,
    title: { vi: "Cát tuyến cắt hai đường song song: chỉ có hai cỡ góc", en: "A transversal across parallel lines: only two sizes of angle" },
    graph: { x: [0, 10], y: [0, 6.4], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Hai đường thẳng song song và một cát tuyến cắt cả hai.", en: "Two parallel lines and a transversal that crosses both." }, show: [{ curve: { pts: [[1.18, 3.27], [7.19, 5.46]] } }, { curve: { pts: [[2.85, 1.28], [8.86, 3.47]] } }, { arrow: { from: [6.35, 5.16], to: [6.77, 5.31], color: "a" } }, { arrow: { from: [8.02, 3.17], to: [8.44, 3.32], color: "a" } }, { curve: { pts: [[2.97, 5.53], [6.63, 1.16]] } }] },
      { say: { vi: "Ở giao điểm phía trên có bốn góc: 70°, 110°, 70° và 110°.", en: "At the top crossing there are four angles: 70°, 110°, 70° and 110°." }, show: [{ arc: { at: [4, 4.3], from: 130, to: 200, r: 44, fill: "f", color: "f" } }, { note: { at: [3.4, 4.46], text: "70°" } }, { arc: { at: [4, 4.3], from: 20, to: 130, r: 44, fill: "c", color: "c" } }, { note: { at: [4.13, 4.8], text: "110°" } }, { arc: { at: [4, 4.3], from: -50, to: 20, r: 44, fill: "f", color: "f" } }, { note: { at: [4.6, 4.14], text: "70°" } }, { arc: { at: [4, 4.3], from: 200, to: 310, r: 44, fill: "c", color: "c" } }, { note: { at: [3.87, 3.8], text: "110°" } }] },
      { say: { vi: "Bốn góc ở giao điểm phía dưới giống hệt bốn góc ở phía trên.", en: "The four angles at the bottom are the same as the four angles at the top." }, show: [{ arc: { at: [5.67, 2.31], from: 130, to: 200, r: 44, fill: "f", color: "f" } }, { note: { at: [5.07, 2.47], text: "70°" } }, { arc: { at: [5.67, 2.31], from: 20, to: 130, r: 44, fill: "c", color: "c" } }, { note: { at: [5.8, 2.81], text: "110°" } }, { arc: { at: [5.67, 2.31], from: -50, to: 20, r: 44, fill: "f", color: "f" } }, { note: { at: [6.27, 2.15], text: "70°" } }, { arc: { at: [5.67, 2.31], from: 200, to: 310, r: 44, fill: "c", color: "c" } }, { note: { at: [5.54, 1.81], text: "110°" } }] },
      { say: { vi: "Cả hình chỉ có hai cỡ góc khác nhau. Một góc 70° và một góc 110° ghép thành đường thẳng; bốn góc quanh mỗi điểm cộng lại bằng 360°.", en: "There are only two different sizes of angle. A 70° angle and a 110° angle make a straight line; the four angles around each point add up to 360°." }, show: [{ calc: "70° + 110° = 180°" }, { calc: "70° + 110° + 70° + 110° = 360°" }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.2", at: 3, page: 111,
    title: { vi: "Ví dụ mẫu 5.5: các góc a, b, c và d", en: "Worked example 5.5: the unknown angles a, b, c and d" },
    graph: { x: [0, 10], y: [0.2, 6.6], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Hai đường thẳng song song và một cát tuyến. Một góc bằng 82°; cần tìm a, b, c và d.", en: "Two parallel lines and a transversal. One angle is 82°; work out a, b, c and d." }, show: [{ curve: { pts: [[4.4, 0.73], [2.73, 5.86]] } }, { curve: { pts: [[7.35, 1.25], [5.68, 6.38]] } }, { arrow: { from: [2.98, 5.1], to: [2.84, 5.53], color: "a" } }, { arrow: { from: [5.93, 5.62], to: [5.79, 6.05], color: "a" } }, { curve: { pts: [[1.04, 2.75], [8.92, 4.14]] } }, { arc: { at: [3.6, 3.2], from: 108, to: 190, r: 40, fill: "f", color: "f" } }, { note: { at: [3.17, 3.46], text: "82°" } }, { note: { at: [3.86, 3.63], text: "a" } }, { note: { at: [4.03, 2.94], text: "d" } }, { note: { at: [6.81, 4.15], text: "b" } }, { note: { at: [6.29, 3.29], text: "c" } }] },
      { say: { vi: "82° và a là hai góc trên một đường thẳng, nên tổng của chúng là 180°.", en: "82° and a are angles on a straight line. The sum is 180°." }, show: [{ arc: { at: [3.6, 3.2], from: 10, to: 108, r: 40, fill: "c", color: "c" } }, { calc: "a = 180° − 82° = 98°" }] },
      { say: { vi: "82° và d là hai góc đối đỉnh. Chúng bằng nhau.", en: "82° and d are opposite angles. They are equal." }, show: [{ arc: { at: [3.6, 3.2], from: -72, to: 10, r: 40, fill: "f", color: "f" } }, { calc: "a = 98°,   d = 82°" }] },
      { say: { vi: "So sánh các góc ở hai giao điểm: a và b ở cùng một vị trí nên bằng nhau.", en: "Compare the angles at the two crossings: a and b are in the same position. They are equal." }, show: [{ arc: { at: [6.55, 3.72], from: 10, to: 108, r: 40, fill: "c", color: "c" } }, { calc: "a = 98°,   d = 82°" }, { calc: "b = 98°" }] },
      { say: { vi: "c và b là hai góc đối đỉnh. Chúng bằng nhau.", en: "c and b are opposite angles. They are equal." }, show: [{ arc: { at: [6.55, 3.72], from: 190, to: 288, r: 40, fill: "c", color: "c" } }, { calc: "a = 98°,   d = 82°" }, { calc: "b = 98°,   c = 98°" }] }
    ]
  },
  // ---- 5.3 Drawing lines and quadrilaterals ----
  {
    book: "7", unit: 5, sec: "5.3", at: 0, page: 115,
    title: { vi: "Vẽ đường vuông góc tại A bằng ê-ke", en: "Drawing a perpendicular line at A with a set square" },
    graph: { x: [0, 10], y: [0.6, 6], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Đây là một đường thẳng và điểm A nằm trên nó.", en: "Here is a line, with the point A on it." }, show: [{ curve: { pts: [[1.01, 1.48], [6.88, 5.29]] } }, { circle: { at: [5.2, 4.2], r: 0.07, fill: "a", solid: true } }, { note: { at: [5.3, 4.69], text: "A" } }] },
      { say: { vi: "Đặt một cạnh góc vuông của ê-ke lên đường thẳng, sao cho góc vuông nằm ở A.", en: "Put one edge of the set square on the line, with its right angle at A." }, show: [{ poly: { pts: [[5.2, 4.2], [2.18, 2.24], [6.62, 2.02]], fill: "g", color: "g" } }, { note: { at: [4.7, 2.75], text: "set square", color: "g" } }] },
      { say: { vi: "Vẽ dọc theo cạnh kia của ê-ke.", en: "Draw along the other edge of the set square." }, show: [{ seg: { from: [4.71, 4.95], to: [7.16, 1.18] } }] },
      { say: { vi: "Đường mới tạo với đường ban đầu một góc vuông: hai đường vuông góc với nhau.", en: "The new line makes a right angle with the first line: the lines are perpendicular." }, show: [{ arc: { at: [5.2, 4.2], from: -57, to: 33, r: 20 } }, { note: { at: [7.9, 2.2], text: "perpendicular", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.3", at: 1, page: 116,
    title: { vi: "Vẽ đường song song cách 5 cm", en: "Drawing a parallel line 5 cm away" },
    graph: { x: [0, 10], y: [0, 7], plain: true, equal: true, h: 370 },
    steps: [
      { say: { vi: "Đây là một đường thẳng. Ta muốn vẽ đường thứ hai song song với nó và cách nó 5 cm.", en: "Here is a line. You want a second line that is parallel to it, 5 cm apart." }, show: [{ curve: { pts: [[1, 6], [9, 6]] } }] },
      { say: { vi: "Dùng ê-ke hoặc thước đo góc vẽ một đường vuông góc với nó.", en: "Draw a perpendicular line with a set square or a protractor." }, show: [{ curve: { pts: [[5, 6.7], [5, 0.3]] } }, { arc: { at: [5, 6], from: 270, to: 360, r: 16 } }] },
      { say: { vi: "Đo 5 cm dọc theo đường vuông góc.", en: "Measure 5 cm along the perpendicular line." }, show: [{ arrow: { from: [4.5, 5.9], to: [4.5, 1.1] } }, { arrow: { from: [4.5, 1.1], to: [4.5, 5.9] } }, { note: { at: [3.8, 3.5], text: "5 cm", color: "b" } }] },
      { say: { vi: "Tại điểm đó vẽ một đường vuông góc với đường vừa vẽ. Đường này song song với đường ban đầu.", en: "At that point draw a line perpendicular to the one you drew. This line is parallel to the first line." }, show: [{ seg: { from: [1, 1], to: [9, 1] } }, { arc: { at: [5, 1], from: 0, to: 90, r: 16 } }, { arrow: { from: [7.2, 6], to: [7.7, 6], color: "c" } }, { arrow: { from: [7.2, 1], to: [7.7, 1], color: "c" } }, { note: { at: [7.5, 0.5], text: "parallel", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.3", at: 2, page: 118,
    title: { vi: "Ví dụ mẫu 5.6: vẽ chính xác một tứ giác", en: "Worked example 5.6: an accurate drawing of a quadrilateral" },
    graph: { x: [-3.2, 8.4], y: [-2.8, 6.6], plain: true, equal: true, h: 420 },
    steps: [
      { say: { vi: "Hình phác thảo cho biết AD = 4 cm, AB = 3 cm, DC = 6 cm, góc A = 130° và góc D = 110°. Vẽ một cạnh đã biết độ dài, ví dụ AD.", en: "The sketch gives AD = 4 cm, AB = 3 cm, DC = 6 cm, angle A = 130° and angle D = 110°. Draw a line whose length you know, for example AD." }, show: [{ curve: { pts: [[0, 4], [0, 0]] } }, { note: { at: [-0.35, 4.1], text: "A" } }, { note: { at: [-0.35, -0.2], text: "D" } }, { note: { at: [-0.75, 2], text: "4 cm" } }] },
      { say: { vi: "Đặt thước đo góc tại đỉnh A. Vẽ một đường tạo góc 130°, đo 3 cm rồi đánh dấu điểm cuối là B.", en: "Place the protractor at vertex A. Draw a line at an angle of 130°, measure 3 cm and label the end point B." }, show: [{ arc: { at: [0, 4], from: 270, to: 400, r: 52, fill: "c", color: "c" } }, { note: { at: [0.6, 3.72], text: "130°" } }, { curve: { pts: [[0, 4], [2.3, 5.93]] } }, { note: { at: [2.57, 6.15], text: "B" } }, { note: { at: [0.6, 5.3], text: "3 cm" } }] },
      { say: { vi: "Đặt thước đo góc tại D. Vẽ một đường tạo góc 110°, đo 6 cm rồi đánh dấu điểm cuối là C.", en: "Now put the protractor at D. Draw a line at an angle of 110°, measure 6 cm and label the end point C." }, show: [{ arc: { at: [0, 0], from: -20, to: 90, r: 52, fill: "f", color: "f" } }, { note: { at: [0.54, 0.38], text: "110°" } }, { curve: { pts: [[0, 0], [5.64, -2.05]] } }, { note: { at: [5.97, -2.17], text: "C" } }, { note: { at: [2.5, -1.5], text: "6 cm" } }] },
      { say: { vi: "Nối hai điểm B và C.", en: "Now join points B and C." }, show: [{ seg: { from: [2.3, 5.93], to: [5.64, -2.05] } }] },
      { say: { vi: "Ta không cần biết góc B, góc C hay độ dài BC: ba cạnh và hai góc là đủ để vẽ tứ giác.", en: "You did not need to know the angles at B and C or the length of BC: three sides and two angles were enough." }, show: [{ poly: { pts: [[0, 4], [2.3, 5.93], [5.64, -2.05], [0, 0]], fill: "g", color: "a" } }] }
    ]
  },
  {
    book: "7", unit: 5, sec: "5.3", at: 3, page: 121,
    title: { vi: "Cần ít nhất bao nhiêu số đo để vẽ một tứ giác?", en: "How many measurements do you need to draw a quadrilateral?" },
    graph: { x: [-2, 12.4], y: [-1.4, 9], plain: true, equal: true, h: 375 },
    steps: [
      { say: { vi: "Câu 8 trong sách cho một tứ giác với đủ bốn cạnh: 6 cm, 8 cm, 10.5 cm và 7.5 cm.", en: "Question 8 in the book gives a quadrilateral with all four sides: 6 cm, 8 cm, 10.5 cm and 7.5 cm." }, show: [{ poly: { pts: [[0, 0], [10.5, 0], [9.11, 7.88], [3.17, 6.8]] } }, { note: { at: [6.1, 8], text: "6 cm" } }, { note: { at: [10.75, 4], text: "8 cm", anchor: "start" } }, { note: { at: [5.25, -0.6], text: "10.5 cm" } }, { note: { at: [1.2, 3.8], text: "7.5 cm", anchor: "end" } }] },
      { say: { vi: "Sách cũng cho cả bốn góc: 125°, một góc vuông, 80° và 65°.", en: "It also gives all four angles: 125°, a right angle, 80° and 65°." }, show: [{ arc: { at: [3.17, 6.8], from: 245, to: 370.3, r: 44, fill: "c", color: "c" } }, { note: { at: [3.6, 6.25], text: "125°" } }, { curve: { pts: [[8.62, 7.79], [8.71, 7.3], [9.2, 7.39]], color: "b" } }, { arc: { at: [10.5, 0], from: 100, to: 180, r: 34, fill: "f", color: "f" } }, { note: { at: [9.5, 0.84], text: "80°" } }, { arc: { at: [0, 0], from: 0, to: 65, r: 38, fill: "d", color: "d" } }, { note: { at: [1.23, 0.77], text: "65°" } }] },
      { say: { vi: "Ở Ví dụ mẫu 5.6, ba cạnh và hai góc là đủ. Vậy ở đây có cần dùng hết các số đo không? Cần ít nhất bao nhiêu số đo để vẽ chính xác tứ giác này?", en: "In Worked example 5.6, three sides and two angles were enough. So did you need all this information? What is the least number of measurements you need to draw this quadrilateral accurately?" }, show: [] }
    ]
  }
);
