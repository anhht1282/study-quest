// 📖 Book figures of Unit 14 "Position and transformation" (Learner's Book 8, pages 290–330), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 14.1 Bearings ----
  {
    book: "8", unit: 14, sec: "14.1", at: 0, page: 292,
    title: { vi: "Ví dụ mẫu 14.1: góc phương vị giữa ba thị trấn", en: "Worked example 14.1: bearings between three towns" },
    graph: { x: [-3, 4.5], y: [-3.4, 2.2], plain: true, equal: true, h: 380 },
    steps: [
      { say: { vi: "Sơ đồ có ba thị trấn A, B và C.", en: "The diagram shows three towns A, B and C." }, show: [{ point: { at: [0, 0], label: "A", left: true } }, { point: { at: [2.3, -1.93], label: "B" } }, { point: { at: [-1.5, -2.6], label: "C", left: true, below: true } }] },
      { say: { vi: "a) Góc phương vị của B từ A: vẽ mũi tên Bắc tại A rồi nối A với B.", en: "a) The bearing of B from A: draw a north arrow at A, then join A to B." }, show: [{ arrow: { from: [0, 0], to: [0, 1.7], color: "c" } }, { note: { at: [0, 1.95], text: "N", color: "c" } }, { seg: { from: [0, 0], to: [2.3, -1.93], color: "d" } }] },
      { say: { vi: "Đo góc từ hướng Bắc, quay theo chiều kim đồng hồ tới đoạn AB: 130°.", en: "Measure the angle from north, clockwise round to the line AB: 130°." }, show: [{ arc: { at: [0, 0], from: -40, to: 90, r: 20, label: "130°" } }, { calc: "B from A:  130°" }] },
      { say: { vi: "b) Từ A tới C: vẫn mũi tên Bắc tại A, quay theo chiều kim đồng hồ tới đoạn AC: 210°.", en: "b) From A to C: the same north arrow at A, clockwise round to the line AC: 210°." }, show: [{ seg: { from: [0, 0], to: [-1.5, -2.6], color: "d" } }, { arc: { at: [0, 0], from: -120, to: 90, r: 62, label: "210°" } }, { calc: "A to C:  210°" }] },
      { say: { vi: "c) B từ C: lần này mũi tên Bắc đặt tại C. Góc đo được là 80°, viết đủ ba chữ số: 080°.", en: "c) B from C: this time the north arrow goes at C. The angle is 80°, written with three figures: 080°." }, show: [{ arrow: { from: [-1.5, -2.6], to: [-1.5, -0.9], color: "c" } }, { note: { at: [-1.5, -0.65], text: "N", color: "c" } }, { seg: { from: [-1.5, -2.6], to: [2.3, -1.93], color: "d" } }, { arc: { at: [-1.5, -2.6], from: 10, to: 90, r: 26, label: "80°" } }, { calc: "B from C:  080°" }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.1", at: 4, page: 296,
    title: { vi: "Tính góc phương vị ngược lại bằng góc so le trong", en: "The bearing back again, using alternate angles" },
    graph: { x: [-1.8, 5.4], y: [-3.6, 2.2], plain: true, equal: true, h: 380 },
    steps: [
      { say: { vi: "Góc phương vị của B từ A là 127°.", en: "The bearing of B from A is 127°." }, show: [{ point: { at: [0, 0], label: "A", left: true } }, { point: { at: [2.08, -1.56], label: "B" } }, { arrow: { from: [0, 0], to: [0, 1.7], color: "c" } }, { note: { at: [0, 1.95], text: "N", color: "c" } }, { seg: { from: [0, 0], to: [2.08, -1.56], color: "d" } }, { arc: { at: [0, 0], from: -37, to: 90, r: 22, label: "127°" } }] },
      { say: { vi: "Muốn tìm góc phương vị của A từ B, vẽ mũi tên Bắc tại B và kéo dài nó xuống phía Nam.", en: "To find the bearing of A from B, draw a north arrow at B and extend it down towards the south." }, show: [{ arrow: { from: [2.08, -1.56], to: [2.08, 0.3], color: "c" } }, { note: { at: [2.08, 0.55], text: "N", color: "c" } }, { seg: { from: [2.08, -1.56], to: [2.08, -3.4], dash: true, color: "c" } }] },
      { say: { vi: "Hai đường Bắc song song, nên góc so le trong tại B cũng bằng 127°.", en: "The two north lines are parallel, so the alternate angle at B is also 127°." }, show: [{ arc: { at: [2.08, -1.56], from: 143, to: 270, r: 24, label: "127°", color: "d" } }] },
      { say: { vi: "Từ hướng Bắc tại B quay theo chiều kim đồng hồ: nửa vòng 180° rồi thêm 127° nữa.", en: "From north at B turn clockwise: half a turn, 180°, and then 127° more." }, show: [{ arc: { at: [2.08, -1.56], from: -90, to: 90, r: 36, label: "180°", color: "b" } }, { calc: "180° + 127° = 307°" }] }
    ]
  },
  // ---- 14.2 The midpoint of a line segment ----
  {
    book: "8", unit: 14, sec: "14.2", at: 0, page: 298,
    title: { vi: "Ví dụ mẫu 14.2a: trung điểm của LM và PQ", en: "Worked example 14.2a: the midpoints of LM and PQ" },
    graph: { x: [-4.5, 5.6], y: [-4.5, 4.5], equal: true },
    steps: [
      { say: { vi: "a) Đoạn LM nằm ngang: mọi điểm trên nó đều có tung độ 3.", en: "a) LM is horizontal: every point on it has a y-coordinate of 3." }, show: [{ seg: { from: [1, 3], to: [5, 3], color: "d" } }, { point: { at: [1, 3], label: "L", color: "d" } }, { point: { at: [5, 3], label: "M", color: "d" } }] },
      { say: { vi: "Chính giữa 1 và 5 là 3, nên trung điểm của LM là (3, 3).", en: "Exactly halfway between 1 and 5 is 3, so the midpoint of LM is (3, 3)." }, show: [{ mark: { at: [3, 3], label: "(3, 3)", below: true } }] },
      { say: { vi: "b) Đoạn PQ nằm chéo, đi từ P(−3, −2) tới Q(5, 2).", en: "b) PQ slopes, from P(−3, −2) to Q(5, 2)." }, show: [{ seg: { from: [-3, -2], to: [5, 2], color: "d" } }, { point: { at: [-3, -2], label: "P", left: true, color: "d" } }, { point: { at: [5, 2], label: "Q", color: "d" } }] },
      { say: { vi: "Từ P tới Q: sang ngang 8 ô và lên 4 ô.", en: "To go from P to Q: 8 squares across and 4 squares up." }, show: [{ arrow: { from: [-3, -2], to: [5, -2] } }, { note: { at: [3.5, -1.7], text: "8", color: "b" } }, { arrow: { from: [5, -2], to: [5, 2] } }, { note: { at: [5.3, -0.9], text: "4", color: "b" } }] },
      { say: { vi: "Tới trung điểm thì chỉ đi một nửa: sang ngang 4 ô và lên 2 ô. Trung điểm của PQ là (1, 0).", en: "To reach the midpoint go half of this: 4 squares across and 2 squares up. The midpoint of PQ is (1, 0)." }, show: [{ arrow: { from: [-3, -2.35], to: [1, -2.35], color: "c" } }, { note: { at: [-1, -2.85], text: "4", color: "c" } }, { arrow: { from: [1, -2.35], to: [1, 0], label: "2", color: "c" } }, { mark: { at: [1, 0] } }, { note: { at: [1.3, -0.85], text: "(1, 0)", color: "b", anchor: "start" } }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.2", at: 1, page: 301,
    title: { vi: "Ví dụ mẫu 14.2b: tính trung điểm của PQ", en: "Worked example 14.2b: calculating the midpoint of PQ" },
    graph: { x: [-9, 11.5], y: [-7.5, 7], xStep: 2, yStep: 2, equal: true },
    steps: [
      { say: { vi: "Đoạn thẳng PQ nối P(10, 4) với Q(−4, −6).", en: "The line segment PQ joins P(10, 4) and Q(−4, −6)." }, show: [{ seg: { from: [-4, -6], to: [10, 4], color: "d" } }, { point: { at: [10, 4], label: "P (10, 4)", left: true, color: "d" } }, { point: { at: [-4, -6], label: "Q (−4, −6)", left: true, color: "d" } }] },
      { say: { vi: "Cộng hai hoành độ của P và Q rồi chia cho 2.", en: "Add the x-coordinates of P and Q and divide the result by 2." }, show: [{ calc: "x:  (10 + −4) ÷ 2 = 6 ÷ 2 = 3" }] },
      { say: { vi: "Cộng hai tung độ của P và Q rồi chia cho 2.", en: "Add the y-coordinates of P and Q and divide the result by 2." }, show: [{ calc: "y:  (4 + −6) ÷ 2 = −2 ÷ 2 = −1" }] },
      { say: { vi: "Trung điểm của PQ là (3, −1): nó nằm chính giữa đoạn thẳng.", en: "The midpoint of PQ is (3, −1): it sits exactly halfway along the segment." }, show: [{ point: { at: [3, -1], color: "b" } }, { mark: { at: [3, -1], label: "(3, −1)", below: true } }, { calc: "Midpoint:  (3, −1)" }] }
    ]
  },
  // ---- 14.3 Translating 2D shapes ----
  {
    book: "8", unit: 14, sec: "14.3", at: 2, page: 305,
    title: { vi: "Ví dụ mẫu 14.3: tịnh tiến tam giác T theo vectơ", en: "Worked example 14.3: translating triangle T with vectors" },
    graph: { x: [-4.6, 4.6], y: [-4.5, 4.5], equal: true },
    steps: [
      { say: { vi: "Tam giác T nằm trên lưới toạ độ. Ta sẽ tịnh tiến nó theo bốn vectơ cột.", en: "Triangle T is on a coordinate grid. We translate it using four column vectors." }, show: [{ poly: { pts: [[-1, 0], [-1, 1], [1, 0]], fill: "c", color: "c", label: "T" } }] },
      { say: { vi: "a) Vectơ (3, 2): số trên là 3 nên sang phải 3 ô, số dưới là 2 nên lên 2 ô.", en: "a) Vector (3, 2): the top number 3 means 3 squares right, the bottom number 2 means 2 squares up." }, show: [{ arrow: { from: [1, 0], to: [4, 0], label: "3" } }, { arrow: { from: [4, 0], to: [4, 2], label: "2" } }, { poly: { pts: [[2, 2], [2, 3], [4, 2]], fill: "b", color: "b", label: "a" } }] },
      { say: { vi: "b) Vectơ (2, −1): sang phải 2 ô và xuống 1 ô.", en: "b) Vector (2, −1): 2 squares right and 1 square down." }, show: [{ arrow: { from: [-1, 0], to: [1, -1], dash: true } }, { poly: { pts: [[1, -1], [1, 0], [3, -1]], fill: "b", color: "b", label: "b" } }] },
      { say: { vi: "c) Vectơ (−3, 1): số trên âm nên sang trái 3 ô, rồi lên 1 ô.", en: "c) Vector (−3, 1): the top number is negative, so 3 squares left, then 1 square up." }, show: [{ arrow: { from: [-1, 1], to: [-4, 2], dash: true } }, { poly: { pts: [[-4, 1], [-4, 2], [-2, 1]], fill: "b", color: "b", label: "c" } }] },
      { say: { vi: "d) Vectơ (−1, −3): sang trái 1 ô và xuống 3 ô. Mọi ảnh đều bằng T, chỉ khác vị trí.", en: "d) Vector (−1, −3): 1 square left and 3 squares down. Every image is congruent to T; only the position changes." }, show: [{ arrow: { from: [-1, 0], to: [-2, -3], dash: true } }, { poly: { pts: [[-2, -3], [-2, -2], [0, -3]], fill: "b", color: "b", label: "d" } }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.3", at: 3, page: 308,
    title: { vi: "Tính toạ độ ảnh: tam giác JKL và vectơ (5, −4)", en: "Calculating the image: triangle JKL and the vector (5, −4)" },
    graph: { x: [-4.5, 4.5], y: [-4.5, 5], equal: true },
    steps: [
      { say: { vi: "Tam giác JKL có đỉnh J(−3, 4).", en: "Triangle JKL has the vertex J(−3, 4)." }, show: [{ poly: { pts: [[-3, 4], [-3, 1], [-2, 1]], fill: "c", color: "c" } }, { note: { at: [-3.35, 4.1], text: "J", color: "c" } }, { note: { at: [-3.35, 0.9], text: "K", color: "c" } }, { note: { at: [-1.65, 0.9], text: "L", color: "c" } }] },
      { say: { vi: "Tịnh tiến theo vectơ cột (5, −4): sang phải 5 ô và xuống 4 ô.", en: "Translate with the column vector (5, −4): 5 squares right and 4 squares down." }, show: [{ arrow: { from: [-3, 4], to: [2, 4] } }, { note: { at: [-1, 4.4], text: "5", color: "b" } }, { arrow: { from: [2, 4], to: [2, 0.15] } }, { note: { at: [2.5, 2.4], text: "−4", color: "b" } }] },
      { say: { vi: "Tính được luôn mà không cần đếm ô: cộng 5 vào hoành độ và cộng −4 vào tung độ.", en: "You can calculate it without counting squares: add 5 to the x-coordinate and −4 to the y-coordinate." }, show: [{ calc: "J′ = (−3 + 5, 4 + −4) = (2, 0)" }, { point: { at: [2, 0], label: "J′", color: "b" } }] },
      { say: { vi: "Cả tam giác trượt theo cùng vectơ đó, thành ảnh J′K′L′.", en: "The whole triangle slides by the same vector to give the image J′K′L′." }, show: [{ poly: { pts: [[2, 0], [2, -3], [3, -3]], fill: "b", color: "b" } }, { note: { at: [1.6, -3.1], text: "K′", color: "b" } }, { note: { at: [3.4, -3.1], text: "L′", color: "b" } }] }
    ]
  },
  // ---- 14.4 Reflecting shapes ----
  {
    book: "8", unit: 14, sec: "14.4", at: 1, page: 310,
    title: { vi: "Ví dụ mẫu 14.4a: đối xứng qua đường x = 4", en: "Worked example 14.4a: reflecting in the line x = 4" },
    graph: { x: [0, 7.6], y: [0, 7.6], equal: true },
    steps: [
      { say: { vi: "Đây là tam giác cần lấy đối xứng (vật).", en: "This is the triangle to reflect (the object)." }, show: [{ poly: { pts: [[5, 4], [7, 4], [6, 7]], fill: "c", color: "c" } }] },
      { say: { vi: "Trước hết vẽ đường gương x = 4: đường thẳng đứng đi qua 4 trên trục x.", en: "First draw the mirror line x = 4: the vertical line through 4 on the x-axis." }, show: [{ seg: { from: [4, 0], to: [4, 7.6], dash: true, color: "d" } }, { note: { at: [4.15, 1.5], text: "x = 4", color: "d", anchor: "start" } }] },
      { say: { vi: "Lấy từng đỉnh. Đỉnh (6, 7) cách gương 2 ô về bên phải, nên ảnh cách gương 2 ô về bên trái: (2, 7).", en: "Take each vertex in turn. (6, 7) is 2 squares right of the mirror, so its image is 2 squares to the left: (2, 7)." }, show: [{ arrow: { from: [6, 7], to: [2, 7] } }, { point: { at: [2, 7], color: "b" } }] },
      { say: { vi: "Đỉnh (5, 4) cách gương 1 ô, ảnh là (3, 4). Đỉnh (7, 4) cách gương 3 ô, ảnh là (1, 4).", en: "(5, 4) is 1 square from the mirror, so its image is (3, 4). (7, 4) is 3 squares away, so its image is (1, 4)." }, show: [{ arrow: { from: [5, 4], to: [3, 4] } }, { arrow: { from: [7, 3.75], to: [1, 3.75], dash: true } }, { point: { at: [3, 4], color: "b" } }, { point: { at: [1, 4], color: "b" } }] },
      { say: { vi: "Nối ba điểm vừa chấm bằng thước: đó là ảnh của tam giác.", en: "Join the three reflected points with a ruler: this is the image of the triangle." }, show: [{ poly: { pts: [[3, 4], [1, 4], [2, 7]], fill: "b", color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.4", at: 3, page: 311,
    title: { vi: "Ví dụ mẫu 14.4b: đối xứng qua đường y = 4", en: "Worked example 14.4b: reflecting in the line y = 4" },
    graph: { x: [0, 7.6], y: [0, 7.6], equal: true },
    steps: [
      { say: { vi: "Vẫn tam giác đó, nhưng đường gương bây giờ là y = 4: đường nằm ngang đi qua 4 trên trục y.", en: "The same triangle, but now the mirror line is y = 4: the horizontal line through 4 on the y-axis." }, show: [{ poly: { pts: [[5, 4], [7, 4], [6, 7]], fill: "c", color: "c" } }, { seg: { from: [0, 4], to: [7.6, 4], dash: true, color: "d" } }, { note: { at: [1.5, 4.3], text: "y = 4", color: "d" } }] },
      { say: { vi: "Đỉnh (6, 7) ở trên gương 3 ô, nên ảnh ở dưới gương 3 ô: (6, 1).", en: "(6, 7) is 3 squares above the mirror, so its image is 3 squares below: (6, 1)." }, show: [{ arrow: { from: [6, 7], to: [6, 1.1] } }, { point: { at: [6, 1], label: true, color: "b" } }] },
      { say: { vi: "Hai đỉnh (5, 4) và (7, 4) nằm ngay trên đường gương nên không dịch chuyển.", en: "The vertices (5, 4) and (7, 4) are on the mirror line, so they do not move." }, show: [{ mark: { at: [5, 4] } }, { mark: { at: [7, 4] } }] },
      { say: { vi: "Nối các điểm: ảnh là tam giác lộn ngược, chung đáy với vật.", en: "Join the points: the image is the triangle upside down, sharing its base with the object." }, show: [{ poly: { pts: [[5, 4], [7, 4], [6, 1]], fill: "b", color: "b" } }] }
    ]
  },
  // ---- 14.5 Rotating shapes ----
  {
    book: "8", unit: 14, sec: "14.5", at: 0, page: 318,
    title: { vi: "Ví dụ mẫu 14.5a: quay 90° cùng chiều kim đồng hồ quanh (−2, −1)", en: "Worked example 14.5a: rotating 90° clockwise about (−2, −1)" },
    graph: { x: [-5.5, 3.6], y: [-2.6, 4.6], equal: true },
    steps: [
      { say: { vi: "Đây là hình cần quay (vật).", en: "This is the shape to rotate (the object)." }, show: [{ poly: { pts: [[-4, 1], [-2, 1], [-2, 3], [-3, 3], [-4, 2]], fill: "c", color: "c" } }] },
      { say: { vi: "Đánh dấu tâm quay (−2, −1). Đặt đầu bút chì vào đây khi xoay giấy can.", en: "Mark the centre of rotation (−2, −1). The point of your pencil goes here when you turn the tracing paper." }, show: [{ mark: { at: [-2, -1], label: "(−2, −1)", left: true, below: true } }] },
      { say: { vi: "Góc (−2, 1) ở ngay trên tâm 2 ô. Quay 90° cùng chiều kim đồng hồ, nó sang bên phải tâm 2 ô: (0, −1).", en: "The corner (−2, 1) is 2 squares above the centre. A 90° clockwise turn takes it 2 squares to the right of the centre: (0, −1)." }, show: [{ seg: { from: [-2, -1], to: [-2, 1], dash: true } }, { seg: { from: [-2, -1], to: [0, -1], dash: true } }, { arc: { at: [-2, -1], from: 0, to: 90, r: 18 } }, { point: { at: [0, -1], color: "b" } }] },
      { say: { vi: "Cả hình quay theo một phần tư vòng: vẽ ảnh lên lưới.", en: "The whole shape makes the same quarter turn: draw the image on the grid." }, show: [{ poly: { pts: [[0, 1], [0, -1], [2, -1], [2, 0], [1, 1]], fill: "b", color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.5", at: 3, page: 318,
    title: { vi: "Ví dụ mẫu 14.5b: mô tả phép quay đưa A thành B", en: "Worked example 14.5b: describing the rotation from A to B" },
    graph: { x: [0, 6.6], y: [0, 6.6], equal: true },
    steps: [
      { say: { vi: "Hình A và hình B: phép quay nào đưa A thành B?", en: "Shapes A and B: which rotation takes A to B?" }, show: [{ poly: { pts: [[1, 5], [3, 5], [3, 3], [1, 4]], fill: "c", color: "c", label: "A" } }, { poly: { pts: [[5, 1], [3, 1], [3, 3], [5, 2]], fill: "b", color: "b", label: "B" } }] },
      { say: { vi: "B là A lộn ngược lại: đó là nửa vòng, tức phép quay 180°.", en: "B is A turned upside down: a half turn, so the rotation is 180°." }, show: [{ calc: "180°" }] },
      { say: { vi: "Nối từng đỉnh của A với đỉnh tương ứng của B.", en: "Join each vertex of A to the matching vertex of B." }, show: [{ seg: { from: [1, 5], to: [5, 1], dash: true } }, { seg: { from: [1, 4], to: [5, 2], dash: true } }, { seg: { from: [3, 5], to: [3, 1], dash: true } }] },
      { say: { vi: "Các đường nối cắt nhau tại (3, 3): đó là tâm quay. Quay 180° thì không cần nói chiều.", en: "The lines cross at (3, 3): this is the centre of rotation. For 180° you do not need to say clockwise or anticlockwise." }, show: [{ mark: { at: [3, 3], label: "(3, 3)" } }, { calc: "Rotation 180°, centre (3, 3)" }] }
    ]
  },
  // ---- 14.6 Enlarging shapes ----
  {
    book: "8", unit: 14, sec: "14.6", at: 2, page: 325,
    title: { vi: "Ví dụ mẫu 14.6a: phóng to với hệ số tỉ lệ 2", en: "Worked example 14.6a: enlarging with scale factor 2" },
    graph: { x: [0, 6], y: [0, 4], equal: true, xName: "", yName: "", h: 360 },
    steps: [
      { say: { vi: "Tam giác cần phóng to với hệ số tỉ lệ 2. Chấm đỏ là tâm phóng to.", en: "The triangle to enlarge with scale factor 2. The red dot is the centre of enlargement." }, show: [{ poly: { pts: [[2, 1], [2, 2], [3, 2]], fill: "c", color: "c" } }, { mark: { at: [1, 1] } }, { note: { at: [0.6, 1.35], text: "centre", color: "b" } }] },
      { say: { vi: "Bắt đầu từ góc gần tâm nhất: nó ở bên phải tâm 1 ô. Hệ số 2 nên ảnh ở bên phải tâm 2 ô.", en: "Start with the corner closest to the centre: it is 1 square to the right. With scale factor 2 the image is 2 squares to the right." }, show: [{ arrow: { from: [1, 0.72], to: [2, 0.72], label: "1" } }, { arrow: { from: [1, 0.3], to: [3, 0.3], label: "2" } }, { point: { at: [3, 1], color: "b" } }] },
      { say: { vi: "Vẽ nốt tam giác, nhớ gấp đôi mọi độ dài: cạnh 1 ô thành 2 ô.", en: "Complete the triangle, doubling every length: a side of 1 square becomes 2 squares." }, show: [{ poly: { pts: [[3, 1], [3, 3], [5, 3]], fill: "b", color: "b" } }] },
      { say: { vi: "Kiểm tra: các đường thẳng qua từng cặp đỉnh tương ứng đều gặp nhau tại tâm phóng to.", en: "Check: the lines through matching vertices of the object and the image all meet at the centre of enlargement." }, show: [{ seg: { from: [1, 1], to: [5, 3], dash: true } }, { seg: { from: [1, 1], to: [3, 3], dash: true } }] }
    ]
  },
  {
    book: "8", unit: 14, sec: "14.6", at: 5, page: 325,
    title: { vi: "Ví dụ mẫu 14.6b: hệ số tỉ lệ 3, tâm nằm trên hình", en: "Worked example 14.6b: scale factor 3, centre on the shape" },
    graph: { x: [0, 9.4], y: [0, 5], equal: true, xName: "", yName: "", h: 330 },
    steps: [
      { say: { vi: "Một góc của tam giác nằm đúng tại tâm phóng to, nên góc này không dịch chuyển.", en: "One corner of this triangle is on the centre of enlargement, so this corner does not move." }, show: [{ poly: { pts: [[4, 3], [7, 3], [6, 4]], fill: "c", color: "c" } }, { mark: { at: [6, 4], label: "centre", left: true } }] },
      { say: { vi: "Góc dưới bên phải cách tâm 1 ô sang phải và 1 ô xuống. Hệ số 3: ảnh cách tâm 3 ô sang phải và 3 ô xuống.", en: "The bottom right corner is 1 square right and 1 square down from the centre. Scale factor 3: the image is 3 squares right and 3 squares down." }, show: [{ arrow: { from: [6, 4], to: [9, 4], label: "3" } }, { arrow: { from: [9, 4], to: [9, 1.1], label: "3" } }, { point: { at: [9, 1], color: "b" } }] },
      { say: { vi: "Góc dưới bên trái cách tâm 2 ô sang trái và 1 ô xuống, nên ảnh cách tâm 6 ô sang trái và 3 ô xuống.", en: "The bottom left corner is 2 squares left and 1 square down, so its image is 6 squares left and 3 squares down." }, show: [{ seg: { from: [6, 4], to: [0, 1], dash: true } }, { point: { at: [0, 1], color: "b" } }] },
      { say: { vi: "Vẽ nốt tam giác: mọi độ dài đều gấp 3, đáy 3 ô thành 9 ô.", en: "Complete the triangle: every length is multiplied by 3, so the base of 3 squares becomes 9 squares." }, show: [{ poly: { pts: [[6, 4], [9, 1], [0, 1]], fill: "b", color: "b" } }] }
    ]
  }
);
