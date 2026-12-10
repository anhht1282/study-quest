// 📖 Book figures of Unit 14 "Position and transformation" (Learner's Book 7, pages 278–309), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 14.1 Maps and plans ----
  {
    book: "7", unit: 14, sec: "14.1", at: 1, page: 281,
    title: { vi: "Ví dụ mẫu 14.1a: tỉ lệ 1 cm ứng với 5 m", en: "Worked example 14.1a: a scale of 1 cm represents 5 m" },
    graph: { x: [0, 12], y: [0, 6], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Razaan vẽ mặt trước một toà nhà theo tỉ lệ: 1 cm trên bản vẽ ứng với 5 m ngoài thực tế.", en: "Razaan makes a scale drawing of the front of a building: 1 cm on the drawing represents 5 m in real life." }, show: [{ rect: { from: [1, 2], to: [4, 4], fill: "c", color: "c", label: "drawing", above: true } }, { rect: { from: [7, 1], to: [11.5, 5], fill: "d", color: "d", label: "real life", above: true } }, { calc: "1 cm represents 5 m" }] },
      { say: { vi: "Từ bản vẽ ra thực tế thì nhân với 5. Từ thực tế về bản vẽ thì chia cho 5.", en: "From the drawing to real life, multiply by 5. From real life to the drawing, divide by 5." }, show: [{ arrow: { from: [4.2, 4.5], to: [6.8, 4.5], bend: 22, label: "× 5" } }, { arrow: { from: [6.8, 1.5], to: [4.2, 1.5], bend: 22, label: "÷ 5", color: "g" } }] },
      { say: { vi: "i) Trên bản vẽ toà nhà dài 12 cm. Nhân với 5 và nhớ ghi đơn vị mét.", en: "i) On the drawing the building is 12 cm long. Multiply by 5 and remember the units, metres." }, show: [{ note: { at: [2.5, 3.4], text: "12 cm", color: "b" } }, { note: { at: [9.25, 3.6], text: "60 m", color: "b" } }, { calc: "12 × 5 = 60 m" }] },
      { say: { vi: "ii) Ngoài thực tế toà nhà cao 120 m. Chia cho 5 và ghi đơn vị xăng-ti-mét.", en: "ii) In real life the building is 120 m tall. Divide by 5 and give the units, centimetres." }, show: [{ note: { at: [9.25, 2.4], text: "120 m", color: "g" } }, { note: { at: [2.5, 2.6], text: "24 cm", color: "g" } }, { calc: "120 ÷ 5 = 24 cm" }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.1", at: 2, page: 281,
    title: { vi: "Ví dụ mẫu 14.1b: bản đồ tỉ lệ 1 : 50 000", en: "Worked example 14.1b: a map with a scale of 1 : 50 000" },
    graph: { x: [0, 12], y: [0, 8.5], plain: true, equal: true, h: 370 },
    steps: [
      { say: { vi: "i) Trên bản đồ hai làng cách nhau 8 cm. Nhân với 50 000 để được khoảng cách thật, tính bằng cm.", en: "i) On the map two villages are 8 cm apart. Multiply by 50 000 to get the real-life distance in centimetres." }, show: [{ note: { at: [2, 8.15], text: "i  map → real life", color: "c" } }, { rect: { from: [0.4, 6.9], to: [3.6, 7.8], fill: "c", color: "c", label: "8 cm" } }, { arrow: { from: [2, 6.8], to: [2, 5.8] } }, { note: { at: [2.3, 6.3], text: "× 50 000", color: "b", anchor: "start" } }, { rect: { from: [0.4, 4.8], to: [3.6, 5.7], fill: "c", color: "c", label: "400 000 cm" } }, { calc: "8 cm × 50 000 = 400 000 cm" }] },
      { say: { vi: "Đổi xăng-ti-mét sang mét: chia cho 100.", en: "Change centimetres to metres: divide by 100." }, show: [{ arrow: { from: [2, 4.7], to: [2, 3.7] } }, { note: { at: [2.3, 4.2], text: "÷ 100", color: "b", anchor: "start" } }, { rect: { from: [0.4, 2.7], to: [3.6, 3.6], fill: "c", color: "c", label: "4000 m" } }, { calc: "400 000 cm ÷ 100 = 4000 m" }] },
      { say: { vi: "Đổi mét sang ki-lô-mét: chia cho 1000. Hai làng cách nhau 4 km.", en: "Change metres to kilometres: divide by 1000. The villages are 4 km apart." }, show: [{ arrow: { from: [2, 2.6], to: [2, 1.6] } }, { note: { at: [2.3, 2.1], text: "÷ 1000", color: "b", anchor: "start" } }, { rect: { from: [0.4, 0.6], to: [3.6, 1.5], fill: "c", color: "c", label: "4 km" } }, { calc: "4000 m ÷ 1000 = 4 km" }] },
      { say: { vi: "ii) Hai thị trấn cách nhau 18 km ngoài thực tế. Lần này đi ngược lại: đổi km sang m, rồi m sang cm.", en: "ii) Two towns are 18 km apart in real life. This time go the other way: change km to m, then m to cm." }, show: [{ note: { at: [8.4, 8.15], text: "ii  real life → map", color: "d" } }, { rect: { from: [6.6, 6.9], to: [10.2, 7.8], fill: "d", color: "d", label: "18 km" } }, { arrow: { from: [8.4, 6.8], to: [8.4, 5.8] } }, { note: { at: [8.7, 6.3], text: "× 1000", color: "b", anchor: "start" } }, { rect: { from: [6.6, 4.8], to: [10.2, 5.7], fill: "d", color: "d", label: "18 000 m" } }, { arrow: { from: [8.4, 4.7], to: [8.4, 3.7] } }, { note: { at: [8.7, 4.2], text: "× 100", color: "b", anchor: "start" } }, { rect: { from: [6.6, 2.7], to: [10.2, 3.6], fill: "d", color: "d", label: "1 800 000 cm" } }, { calc: "18 km × 1000 = 18 000 m" }, { calc: "18 000 m × 100 = 1 800 000 cm" }] },
      { say: { vi: "Cuối cùng chia cho 50 000 để được khoảng cách trên bản đồ: 36 cm.", en: "Finally divide by 50 000 to get the distance on the map: 36 cm." }, show: [{ arrow: { from: [8.4, 2.6], to: [8.4, 1.6] } }, { note: { at: [8.7, 2.1], text: "÷ 50 000", color: "b", anchor: "start" } }, { rect: { from: [6.6, 0.6], to: [10.2, 1.5], fill: "d", color: "d", label: "36 cm" } }, { calc: "1 800 000 ÷ 50 000 = 36 cm" }] }
    ]
  },
  // ---- 14.2 The distance between two points ----
  {
    book: "7", unit: 14, sec: "14.2", at: 0, page: 285,
    title: { vi: "Khoảng cách giữa A(1, 2) và B(4, 2)", en: "The distance between A(1, 2) and B(4, 2)" },
    graph: { x: [0, 5.6], y: [0, 3.6], equal: true, h: 320 },
    steps: [
      { say: { vi: "Lưới toạ độ có hai điểm A(1, 2) và B(4, 2).", en: "The coordinate grid shows the two points A(1, 2) and B(4, 2)." }, show: [{ point: { at: [1, 2], label: "A", color: "d" } }, { point: { at: [4, 2], label: "B", color: "d" } }] },
      { say: { vi: "Tung độ của cả hai điểm đều là 2, nên A và B nằm trên cùng một đường nằm ngang.", en: "The y-coordinate of both points is 2, so A and B lie on the same horizontal line." }, show: [{ seg: { from: [0, 2], to: [5.6, 2], dash: true, color: "c" } }] },
      { say: { vi: "Đếm trên lưới: từ A tới B là 3 đơn vị.", en: "Count on the grid: from A to B is 3 units." }, show: [{ arrow: { from: [1, 1.6], to: [4, 1.6], label: "3 units" } }] },
      { say: { vi: "Không cần đếm: lấy hiệu hai hoành độ, 4 − 1 = 3 đơn vị.", en: "No need to count: find the difference between the x-coordinates, 4 − 1 = 3 units." }, show: [{ calc: "x-coordinate of A is 1, x-coordinate of B is 4" }, { calc: "4 − 1 = 3 units" }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.2", at: 1, page: 286,
    title: { vi: "Ví dụ mẫu 14.2: khoảng cách CD và EF", en: "Worked example 14.2: the distances CD and EF" },
    graph: { x: [0, 10.5], y: [0, 8.5], equal: true },
    steps: [
      { say: { vi: "a) C(9, 3) và D(5, 3) có cùng tung độ, nên nằm trên cùng một đường nằm ngang. (Sách tính mà không vẽ lưới; hình này chỉ để kiểm tra.)", en: "a) C(9, 3) and D(5, 3) have the same y-coordinate, so they lie on the same horizontal line. (The book works without a grid; this sketch is only a check.)" }, show: [{ point: { at: [9, 3], label: "C", color: "d" } }, { point: { at: [5, 3], label: "D", left: true, color: "d" } }, { seg: { from: [5, 3], to: [9, 3], color: "d" } }] },
      { say: { vi: "Khoảng cách là hiệu hai hoành độ: 9 − 5 = 4 đơn vị.", en: "The distance is the difference between the x-coordinates: 9 − 5 = 4 units." }, show: [{ arrow: { from: [5, 2.2], to: [9, 2.2], label: "4" } }, { calc: "a  9 − 5 = 4 units" }] },
      { say: { vi: "b) E(2, 4) và F(2, 7) có cùng hoành độ, nên nằm trên cùng một đường thẳng đứng.", en: "b) E(2, 4) and F(2, 7) have the same x-coordinate, so they lie on the same vertical line." }, show: [{ point: { at: [2, 4], label: "E", left: true, below: true, color: "c" } }, { point: { at: [2, 7], label: "F", left: true, color: "c" } }, { seg: { from: [2, 4], to: [2, 7], color: "c" } }] },
      { say: { vi: "Khoảng cách là hiệu hai tung độ: 7 − 4 = 3 đơn vị.", en: "The distance is the difference between the y-coordinates: 7 − 4 = 3 units." }, show: [{ arrow: { from: [2.5, 4], to: [2.5, 7] } }, { note: { at: [2.9, 5.5], text: "3", color: "b" } }, { calc: "b  7 − 4 = 3 units" }] }
    ]
  },
  // ---- 14.3 Translating 2D shapes ----
  {
    book: "7", unit: 14, sec: "14.3", at: 0, page: 290,
    title: { vi: "Tịnh tiến tam giác ABC: sang phải 3 ô, lên 2 ô", en: "Translating triangle ABC 3 squares right and 2 squares up" },
    graph: { x: [0, 8.5], y: [0, 6.5], equal: true },
    steps: [
      { say: { vi: "Tam giác ABC có các đỉnh A(1, 1), B(2, 3) và C(4, 1). Đây là vật.", en: "Triangle ABC has the vertices A(1, 1), B(2, 3) and C(4, 1). It is the object." }, show: [{ poly: { pts: [[1, 1], [2, 3], [4, 1]], fill: "f", color: "b" } }, { note: { at: [0.7, 1.3], text: "A" } }, { note: { at: [1.7, 3.2], text: "B" } }, { note: { at: [4.3, 1.3], text: "C" } }] },
      { say: { vi: "Tịnh tiến sang phải 3 ô và lên 2 ô. Xem đỉnh A: nó đi tới A′(4, 3). Đọc A′ là “A dash”.", en: "Translate it 3 squares right and 2 squares up. Follow vertex A: it moves to A′(4, 3). You say “A dash”." }, show: [{ arrow: { from: [1, 1], to: [4, 1], label: "3", color: "b" } }, { arrow: { from: [4, 1], to: [4, 2.9], color: "g" } }, { note: { at: [4.3, 2], text: "2", color: "g" } }, { point: { at: [4, 3], color: "b" } }] },
      { say: { vi: "Mọi đỉnh đều trượt như nhau. Tam giác A′B′C′ là ảnh của tam giác ABC.", en: "Every vertex slides the same way. Triangle A′B′C′ is the image of triangle ABC." }, show: [{ poly: { pts: [[4, 3], [5, 5], [7, 3]], fill: "f", color: "b" } }, { note: { at: [3.65, 3.3], text: "A′" } }, { note: { at: [4.7, 5.25], text: "B′" } }, { note: { at: [7.35, 3.3], text: "C′" } }] },
      { say: { vi: "Không cần vẽ lưới: cộng 3 vào mọi hoành độ và cộng 2 vào mọi tung độ.", en: "Without a grid: add 3 to all the x-coordinates and add 2 to all the y-coordinates." }, show: [{ calc: "A (1, 1)  → +3, +2 →  A′ (4, 3)" }, { calc: "B (2, 3)  → +3, +2 →  B′ (5, 5)" }, { calc: "C (4, 1)  → +3, +2 →  C′ (7, 3)" }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.3", at: 1, page: 291,
    title: { vi: "Ví dụ mẫu 14.3: tịnh tiến hình vuông ABCD", en: "Worked example 14.3: translating the square ABCD" },
    grid: { rows: [["Vertex", "A", "B", "C", "D"], ["Object", "(2, 1)", "(5, 2)", "(4, 5)", "(1, 4)"], ["Image", "(4, 0)", "(7, 1)", "(6, 4)", "(3, 3)"]], head: 1, side: true, hide: [[2, 1], [2, 2], [2, 3], [2, 4]] },
    graph: { x: [0, 8], y: [-1, 6], equal: true },
    steps: [
      { say: { vi: "Hình vuông ABCD có các đỉnh A(2, 1), B(5, 2), C(4, 5) và D(1, 4).", en: "The square ABCD has vertices at A(2, 1), B(5, 2), C(4, 5) and D(1, 4)." }, show: [{ poly: { pts: [[2, 1], [5, 2], [4, 5], [1, 4]], fill: "c", color: "c" } }, { note: { at: [1.8, 0.65], text: "A", color: "c" } }, { note: { at: [5.3, 2.2], text: "B", color: "c" } }, { note: { at: [4.1, 5.35], text: "C", color: "c" } }, { note: { at: [0.7, 4.1], text: "D", color: "c" } }] },
      { say: { vi: "Tịnh tiến sang phải 2 ô và xuống 1 ô: cộng 2 vào mọi hoành độ và trừ 1 ở mọi tung độ.", en: "It is translated 2 squares right and 1 square down: add 2 to all the x-coordinates and subtract 1 from all the y-coordinates." }, show: [{ calc: "x: + 2      y: − 1" }] },
      { say: { vi: "Đỉnh A(2, 1): 2 + 2 = 4 và 1 − 1 = 0, nên A′ là (4, 0).", en: "Vertex A(2, 1): 2 + 2 = 4 and 1 − 1 = 0, so A′ is (4, 0)." }, show: [{ arrow: { from: [2, 1], to: [4, 1] } }, { arrow: { from: [4, 1], to: [4, 0.1], color: "g" } }, { point: { at: [4, 0], color: "b" } }, { reveal: [[2, 1]] }, { hl: [[1, 1], [2, 1]] }, { calc: "A′ = (2 + 2, 1 − 1) = (4, 0)" }] },
      { say: { vi: "Làm như vậy với B, C và D.", en: "Do the same for B, C and D." }, show: [{ point: { at: [7, 1], color: "b" } }, { point: { at: [6, 4], color: "b" } }, { point: { at: [3, 3], color: "b" } }, { reveal: [[2, 2], [2, 3], [2, 4]] }, { calc: "B′ = (5 + 2, 2 − 1) = (7, 1)" }, { calc: "C′ = (4 + 2, 5 − 1) = (6, 4)" }, { calc: "D′ = (1 + 2, 4 − 1) = (3, 3)" }] },
      { say: { vi: "Nối bốn điểm: ảnh A′B′C′D′ vẫn là hình vuông đó, chỉ đổi vị trí.", en: "Join the four points: the image A′B′C′D′ is the same square in a new position." }, show: [{ poly: { pts: [[4, 0], [7, 1], [6, 4], [3, 3]], fill: "b", color: "b" } }, { note: { at: [4.3, -0.4], text: "A′", color: "b" } }, { note: { at: [7.35, 1.2], text: "B′", color: "b" } }, { note: { at: [6.3, 4.3], text: "C′", color: "b" } }, { note: { at: [2.75, 2.65], text: "D′", color: "b" } }] }
    ]
  },
  // ---- 14.4 Reflecting shapes ----
  {
    book: "7", unit: 14, sec: "14.4", at: 0, page: 294,
    title: { vi: "Tam giác A đối xứng qua trục x thành tam giác B", en: "Triangle A is reflected in the x-axis to give triangle B" },
    graph: { x: [-3.6, 3.6], y: [-3.6, 3.6], equal: true },
    steps: [
      { say: { vi: "Tam giác A là vật.", en: "Triangle A is the object." }, show: [{ poly: { pts: [[1, 1], [2, 1], [2, 3]], fill: "e", color: "e" } }, { note: { at: [1.7, 1.55], text: "A", color: "e" } }, { note: { at: [2.2, 2.3], text: "object", anchor: "start" } }] },
      { say: { vi: "Lấy đối xứng qua trục x. Trục x là trục nằm ngang: nó là đường gương.", en: "Reflect it in the x-axis. The x-axis is the horizontal axis: it is the mirror line." }, show: [{ seg: { from: [-3.6, 0], to: [3.6, 0], color: "d", width: 3 } }, { note: { at: [-2, 0.35], text: "mirror line", color: "d" } }] },
      { say: { vi: "Mỗi đỉnh sang phía bên kia gương, cách gương đúng bằng lúc đầu: đỉnh (1, 1) ở trên 1 ô nên ảnh ở dưới 1 ô, còn đỉnh (2, 3) ở trên 3 ô nên ảnh ở dưới 3 ô.", en: "Each vertex goes to the other side of the mirror, the same distance away: (1, 1) is 1 square above, so its image is 1 square below; (2, 3) is 3 squares above, so its image is 3 squares below." }, show: [{ arrow: { from: [1, 1], to: [1, -0.9], dash: true } }, { point: { at: [2, -3], color: "b" } }, { point: { at: [1, -1], color: "b" } }, { point: { at: [2, -1], color: "b" } }] },
      { say: { vi: "Nối các điểm: ảnh của tam giác A là tam giác B. Hai tam giác A và B bằng nhau.", en: "Join the points: the image of triangle A is triangle B. Triangles A and B are congruent." }, show: [{ poly: { pts: [[1, -1], [2, -1], [2, -3]], fill: "e", color: "e" } }, { note: { at: [1.7, -1.55], text: "B", color: "e" } }, { note: { at: [2.2, -2.3], text: "image", anchor: "start" } }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.4", at: 1, page: 294,
    title: { vi: "Ví dụ mẫu 14.4: đối xứng qua trục y", en: "Worked example 14.4: a reflection in the y-axis" },
    graph: { x: [-4.6, 4.6], y: [-2.6, 3.8], equal: true, h: 380 },
    steps: [
      { say: { vi: "Đây là tam giác cần lấy đối xứng qua trục y.", en: "This is the triangle to reflect in the y-axis." }, show: [{ poly: { pts: [[1, 1], [2, 3], [4, 2]], fill: "f", color: "b" } }, { note: { at: [3.6, 3], text: "object" } }] },
      { say: { vi: "Trục y là trục thẳng đứng. Đó là đường gương.", en: "The y-axis is the vertical axis. This is the mirror line." }, show: [{ seg: { from: [0, -2.6], to: [0, 3.8], color: "d", width: 3 } }] },
      { say: { vi: "Lấy từng đỉnh một. Đỉnh (2, 3) cách gương 2 ô, nên ảnh ở bên kia, cũng cách gương 2 ô: (−2, 3).", en: "Take each vertex, one at a time. (2, 3) is 2 squares from the mirror, so its image is 2 squares away on the other side: (−2, 3)." }, show: [{ arrow: { from: [2, 3], to: [-1.9, 3], color: "#d6336c" } }, { point: { at: [-2, 3], color: "b" } }] },
      { say: { vi: "Đỉnh (4, 2) sang (−4, 2) và đỉnh (1, 1) sang (−1, 1).", en: "(4, 2) goes to (−4, 2) and (1, 1) goes to (−1, 1)." }, show: [{ arrow: { from: [4, 2], to: [-3.9, 2], color: "#d6336c" } }, { arrow: { from: [1, 1], to: [-0.9, 1], color: "#d6336c" } }, { point: { at: [-4, 2], color: "b" } }, { point: { at: [-1, 1], color: "b" } }] },
      { say: { vi: "Dùng thước nối ba điểm vừa chấm: đó là ảnh.", en: "Use a ruler to join the three reflected vertices: this is the image." }, show: [{ poly: { pts: [[-1, 1], [-2, 3], [-4, 2]], fill: "f", color: "b" } }, { note: { at: [-3.6, 3], text: "image" } }] }
    ]
  },
  // ---- 14.5 Rotating shapes ----
  {
    book: "7", unit: 14, sec: "14.5", at: 0, page: 300,
    title: { vi: "Ví dụ mẫu 14.5a: quay 90° cùng chiều kim đồng hồ quanh C", en: "Worked example 14.5a: a rotation of 90° clockwise about C" },
    graph: { x: [0, 6], y: [0, 6], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Hình cần quay 90° cùng chiều kim đồng hồ quanh tâm quay C.", en: "The shape to rotate 90° clockwise about the centre of rotation, marked C." }, show: [{ poly: { pts: [[0, 0], [6, 0], [6, 1], [0, 1], [0, 2], [6, 2], [6, 3], [0, 3], [0, 4], [6, 4], [6, 5], [0, 5], [0, 6], [6, 6]], open: true, color: "#cfe8f0" } }, { poly: { pts: [[0, 0], [0, 6], [1, 6], [1, 0], [2, 0], [2, 6], [3, 6], [3, 0], [4, 0], [4, 6], [5, 6], [5, 0], [6, 0], [6, 6]], open: true, color: "#cfe8f0" } }, { poly: { pts: [[2, 5], [5, 5], [5, 4], [3, 4], [3, 3], [2, 3]], fill: "d", color: "d" } }, { point: { at: [3, 3], label: "C", below: true } }] },
      { say: { vi: "Đồ hình lên giấy can, rồi đặt đầu bút chì vào tâm quay C.", en: "Trace the shape onto tracing paper, then put the point of your pencil on the centre of rotation, C." }, show: [{ mark: { at: [3, 3] } }] },
      { say: { vi: "Xoay giấy can 90° cùng chiều kim đồng hồ. Cạnh đi lên từ C bây giờ nằm sang phải C.", en: "Turn the tracing paper 90° clockwise. The side going up from C now goes to the right of C." }, show: [{ seg: { from: [3, 3], to: [3, 4], width: 3.5 } }, { seg: { from: [3, 3], to: [4, 3], width: 3.5 } }, { arc: { at: [3, 3], from: 0, to: 90, r: 20 } }] },
      { say: { vi: "Ghi lại vị trí của ảnh rồi vẽ ảnh lên lưới.", en: "Make a note of where the image is, then draw the image onto the grid." }, show: [{ poly: { pts: [[5, 4], [5, 1], [4, 1], [4, 3], [3, 3], [3, 4]], fill: "f", color: "b" } }] },
      { say: { vi: "Vật và ảnh luôn bằng nhau: phép quay chỉ đổi vị trí của hình.", en: "The object and the image are always congruent: a rotation only changes the position." }, show: [{ note: { at: [2.5, 5.4], text: "object", color: "d" } }, { note: { at: [4.5, 0.6], text: "image", color: "b" } }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.5", at: 2, page: 300,
    title: { vi: "Ví dụ mẫu 14.5b: quay 180° quanh tâm (4, 3)", en: "Worked example 14.5b: a rotation of 180° about the centre (4, 3)" },
    graph: { x: [0, 8.5], y: [0, 5.6], equal: true, h: 380 },
    steps: [
      { say: { vi: "Hình cần quay 180° quanh tâm quay (4, 3).", en: "The shape to rotate 180° about the centre of rotation at (4, 3)." }, show: [{ poly: { pts: [[1, 3], [3, 3], [2, 5], [1, 5]], fill: "c", color: "c" } }, { note: { at: [3.2, 4.2], text: "object", color: "c", anchor: "start" } }] },
      { say: { vi: "Đồ hình lên giấy can và đặt đầu bút chì vào điểm (4, 3).", en: "Trace the shape onto tracing paper and put the point of your pencil on (4, 3)." }, show: [{ point: { at: [4, 3] } }, { mark: { at: [4, 3], label: "(4, 3)" } }] },
      { say: { vi: "Xoay giấy can 180°, tức nửa vòng. Góc (3, 3) ở bên trái tâm 1 ô sẽ sang bên phải tâm 1 ô: (5, 3).", en: "Turn the tracing paper 180°, a half turn. The corner (3, 3), 1 square left of the centre, ends 1 square right of it: (5, 3)." }, show: [{ seg: { from: [3, 3], to: [5, 3], dash: true } }, { point: { at: [5, 3], color: "b" } }] },
      { say: { vi: "Góc (1, 5) đi qua tâm sang phía đối diện, cách tâm đúng bằng lúc đầu: (7, 1).", en: "The corner (1, 5) goes through the centre to the opposite side, the same distance away: (7, 1)." }, show: [{ seg: { from: [1, 5], to: [7, 1], dash: true } }, { point: { at: [7, 1], color: "b" } }] },
      { say: { vi: "Vẽ ảnh lên lưới. Quay 180° thì cùng chiều hay ngược chiều kim đồng hồ đều cho cùng một ảnh.", en: "Draw the image onto the grid. For 180°, clockwise and anticlockwise give the same image." }, show: [{ poly: { pts: [[7, 3], [5, 3], [6, 1], [7, 1]], fill: "f", color: "b" } }, { note: { at: [7.2, 2], text: "image", color: "b", anchor: "start" } }] }
    ]
  },
  // ---- 14.6 Enlarging shapes ----
  {
    book: "7", unit: 14, sec: "14.6", at: 0, page: 304,
    title: { vi: "Phóng to hình chữ nhật với hệ số tỉ lệ 2", en: "Enlarging a rectangle with scale factor 2" },
    graph: { x: [0, 14.5], y: [-0.6, 9.6], plain: true, equal: true, h: 380 },
    steps: [
      { say: { vi: "Vật là hình chữ nhật rộng 3 cm, cao 4 cm.", en: "The object is a rectangle 3 cm wide and 4 cm high." }, show: [{ rect: { from: [1, 0.8], to: [4, 4.8], fill: "g", color: "g", label: "object", above: true } }, { note: { at: [2.5, 0.3], text: "3 cm" } }, { note: { at: [4.25, 2.8], text: "4 cm", anchor: "start" } }] },
      { say: { vi: "Ảnh là hình phóng to của vật: rộng 6 cm, cao 8 cm.", en: "The image is an enlargement of the object: 6 cm wide and 8 cm high." }, show: [{ rect: { from: [6.5, 0.8], to: [12.5, 8.8], fill: "g", color: "g", label: "image", above: true } }, { note: { at: [9.5, 0.3], text: "6 cm" } }, { note: { at: [12.75, 4.8], text: "8 cm", anchor: "start" } }] },
      { say: { vi: "Mọi độ dài trên ảnh đều dài gấp đôi độ dài tương ứng trên vật. Ta nói hệ số tỉ lệ là 2.", en: "Every length on the image is twice the corresponding length on the object. You say that the scale factor is 2." }, show: [{ calc: "3 cm × 2 = 6 cm" }, { calc: "4 cm × 2 = 8 cm" }, { calc: "scale factor 2" }] },
      { say: { vi: "Tỉ lệ các cạnh giữ nguyên và mọi góc không đổi, nên vật và ảnh là hai hình đồng dạng.", en: "The proportions are the same and all the angles stay the same size, so the object and its image are similar shapes." }, show: [{ arc: { at: [1, 0.8], from: 0, to: 90, r: 16 } }, { arc: { at: [6.5, 0.8], from: 0, to: 90, r: 16 } }, { calc: "similar shapes" }] }
    ]
  },
  {
    book: "7", unit: 14, sec: "14.6", at: 2, page: 304,
    title: { vi: "Ví dụ mẫu 14.6: phóng to tam giác với hệ số tỉ lệ 3", en: "Worked example 14.6: enlarging a triangle with scale factor 3" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 250 },
    steps: [
      { say: { vi: "Tam giác cần phóng to với hệ số tỉ lệ 3.", en: "The triangle to enlarge with scale factor 3." }, show: [{ poly: { pts: [[0, 0], [12, 0], [12, 1], [0, 1], [0, 2], [12, 2], [12, 3], [0, 3], [0, 4], [12, 4], [12, 5], [0, 5]], open: true, color: "#cfe8f0" } }, { poly: { pts: [[0, 0], [0, 5], [1, 5], [1, 0], [2, 0], [2, 5], [3, 5], [3, 0], [4, 0], [4, 5], [5, 5], [5, 0], [6, 0], [6, 5], [7, 5], [7, 0], [8, 0], [8, 5], [9, 5], [9, 0], [10, 0], [10, 5], [11, 5], [11, 0], [12, 0], [12, 5]], open: true, color: "#cfe8f0" } }, { poly: { pts: [[1, 4], [1, 3], [3, 3]], fill: "d", color: "d" } }] },
      { say: { vi: "Chiều cao của tam giác là 1 ô, nên chiều cao của ảnh là 3 × 1 = 3 ô.", en: "The height of the triangle is 1 square, so the height of the image is 3 × 1 = 3 squares." }, show: [{ seg: { from: [4, 4], to: [4, 1], color: "a", width: 2.6 } }, { note: { at: [4.35, 2.6], text: "3", color: "b" } }, { calc: "height:  3 × 1 = 3 squares" }] },
      { say: { vi: "Đáy của tam giác là 2 ô, nên đáy của ảnh là 3 × 2 = 6 ô.", en: "The base of the triangle is 2 squares, so the base of the image is 3 × 2 = 6 squares." }, show: [{ seg: { from: [4, 1], to: [10, 1], color: "a", width: 2.6 } }, { note: { at: [7, 0.6], text: "6", color: "b" } }, { calc: "base:  3 × 2 = 6 squares" }] },
      { say: { vi: "Vẽ cạnh thứ ba để hoàn thành tam giác. Đó là ảnh.", en: "Draw the third side to complete the triangle. This is the image." }, show: [{ poly: { pts: [[4, 4], [4, 1], [10, 1]], fill: "f", color: "b" } }] }
    ]
  }
);
