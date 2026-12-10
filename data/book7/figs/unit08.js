// 📖 Book figures of Unit 8 "Shapes and symmetry" (Learner's Book 7, pages 164–189), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 8.1 Identifying the symmetry of 2D shapes ----
  {
    book: "7", unit: 8, sec: "8.1", at: 0, page: 166,
    title: { vi: "Hình chữ nhật: hai trục đối xứng và đối xứng quay bậc 2", en: "A rectangle: two lines of symmetry and rotational symmetry of order 2" },
    graph: { x: [-6, 6], y: [-2.6, 2.6], plain: true, equal: true, h: 240 },
    steps: [
      { say: { vi: "Một hình phẳng có thể có đối xứng trục và có thể có đối xứng quay. Hãy xét hình chữ nhật này.", en: "A 2D shape might have line symmetry and it might have rotational symmetry. Look at this rectangle." }, show: [{ rect: { from: [-5, -1], to: [-1, 1], fill: "b" } }] },
      { say: { vi: "Gấp theo đường nét đứt thẳng đứng: nửa này chồng khít lên nửa kia. Đó là một trục đối xứng thẳng đứng.", en: "Fold along the vertical dashed line: one half fits exactly on top of the other half. It is a vertical line of symmetry." }, show: [{ seg: { from: [-3, -1.75], to: [-3, 1.75], dash: true, color: "d" } }, { note: { at: [-3, 2.15], text: "vertical line of symmetry", color: "d" } }] },
      { say: { vi: "Gấp theo đường nằm ngang cũng khít. Hình chữ nhật có hai trục đối xứng.", en: "Folding along the horizontal line works too. This rectangle has two lines of symmetry." }, show: [{ seg: { from: [-5.7, 0], to: [-0.3, 0], dash: true, color: "c" } }, { note: { at: [-3, -2.2], text: "horizontal line of symmetry", color: "c" } }, { calc: "2 lines of symmetry" }] },
      { say: { vi: "Quay hình quanh tâm. Trong một vòng quay đầy đủ, hình trông y như cũ 2 lần (sau 180° và sau 360°): đối xứng quay bậc 2.", en: "Turn the rectangle about its centre. In one full turn it looks the same 2 times (after 180° and after 360°): rotational symmetry of order 2." }, show: [{ rect: { from: [1.4, -1], to: [5.4, 1], fill: "b" } }, { point: { at: [3.4, 0], color: "a" } }, { arrow: { from: [2.2, 1.45], to: [4.6, 1.45], bend: 20, color: "e" } }, { arrow: { from: [4.6, -1.45], to: [2.2, -1.45], bend: 20, color: "e" } }, { calc: "Rotational symmetry of order 2" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.1", at: 1, page: 167,
    title: { vi: "Ví dụ mẫu 8.1a: vòng tròn có vạch chéo", en: "Worked example 8.1a: the ring with a diagonal bar" },
    graph: { x: [-6, 6], y: [-2.8, 2.8], plain: true, equal: true, h: 258 },
    steps: [
      { say: { vi: "Với hình này, cần tìm số trục đối xứng và bậc đối xứng quay.", en: "For this shape, find the number of lines of symmetry and the order of rotational symmetry." }, show: [{ circle: { at: [0, 0], r: 2, fill: "d", solid: true, color: "d" } }, { circle: { at: [0, 0], r: 1.4, fill: "#ffffff", solid: true, color: "d" } }, { poly: { pts: [[-1.4, 1.004], [1.004, -1.4], [1.4, -1.004], [-1.004, 1.4]], fill: "d", solid: true, color: "d" } }] },
      { say: { vi: "Gấp dọc theo vạch chéo: hai nửa chồng khít. Đây là một trục đối xứng chéo.", en: "Fold along the bar: the two halves match. This is a diagonal line of symmetry." }, show: [{ seg: { from: [-1.945, 1.945], to: [1.945, -1.945], dash: true } }] },
      { say: { vi: "Gấp theo đường chéo vuông góc với vạch cũng khít. Hình có hai trục đối xứng, đều là đường chéo.", en: "Folding along the other diagonal, across the bar, also works. The shape has two diagonal lines of symmetry." }, show: [{ seg: { from: [-1.945, -1.945], to: [1.945, 1.945], dash: true } }, { calc: "i)  two lines of symmetry" }] },
      { say: { vi: "Trong một vòng quay đầy đủ, hình trông y như cũ hai lần: một lần sau khi quay 180° và một lần nữa sau 360°.", en: "In one full turn the shape looks exactly the same twice: once after rotating through 180° and once again after 360°." }, show: [{ arrow: { from: [1.2, 2.25], to: [-1.2, 2.25], bend: -16, color: "e" } }, { arrow: { from: [-1.2, -2.25], to: [1.2, -2.25], bend: -16, color: "e" } }, { calc: "ii)  order 2 rotational symmetry" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.1", at: 3, page: 167,
    title: { vi: "Ví dụ mẫu 8.1b: hình bình hành", en: "Worked example 8.1b: the parallelogram" },
    graph: { x: [-6, 6], y: [-2.2, 2.2], plain: true, equal: true, h: 206 },
    steps: [
      { say: { vi: "Hình bình hành này có bao nhiêu trục đối xứng và đối xứng quay bậc mấy?", en: "How many lines of symmetry does this parallelogram have, and what is its order of rotational symmetry?" }, show: [{ poly: { pts: [[-2.3, -0.7], [1.3, -0.7], [2.3, 0.7], [-1.3, 0.7]], fill: "g" } }] },
      { say: { vi: "Thử gấp theo các đường này: không lần nào hai nửa chồng khít lên nhau. Không vẽ được trục đối xứng nào.", en: "Try folding along these lines: the two halves never fit on top of each other. It is not possible to draw any lines of symmetry." }, show: [{ seg: { from: [0, -1.5], to: [0, 1.5], dash: true, color: "h" } }, { seg: { from: [-3.1, 0], to: [3.1, 0], dash: true, color: "h" } }, { seg: { from: [-2.731, -0.831], to: [2.731, 0.831], dash: true, color: "h" } }, { calc: "i)  no lines of symmetry" }] },
      { say: { vi: "Quay hình 180° quanh tâm: góc tô đậm chuyển sang góc đối diện và hình trông y như cũ.", en: "Rotate it through 180° about its centre: the marked corner moves to the opposite corner and the shape looks exactly the same." }, show: [{ point: { at: [0, 0], color: "a" } }, { point: { at: [-2.3, -0.7], color: "b" } }, { point: { at: [2.3, 0.7], color: "b" } }, { arrow: { from: [1.1, 1.15], to: [-1.1, 1.15], bend: -16, color: "e" } }, { arrow: { from: [-1.1, -1.15], to: [1.1, -1.15], bend: -16, color: "e" } }, { note: { at: [4.3, 0.1], text: "180°", color: "e" } }] },
      { say: { vi: "Sau 360° hình lại trông y như cũ. Trong một vòng quay, điều đó xảy ra hai lần: đối xứng quay bậc 2.", en: "After 360° it looks the same once again. That is twice in one full turn: rotational symmetry of order 2." }, show: [{ calc: "ii)  order 2 rotational symmetry" }] }
    ]
  },
  // ---- 8.2 Circles and polygons ----
  {
    book: "7", unit: 8, sec: "8.2", at: 0, page: 171,
    title: { vi: "Các phần của đường tròn em đã biết", en: "The parts of a circle you already know" },
    graph: { x: [-6, 6], y: [-2.9, 2.9], plain: true, equal: true, h: 265 },
    steps: [
      { say: { vi: "Đường bao quanh hình tròn gọi là circumference (đường tròn, cũng là chu vi).", en: "The edge all the way round a circle is called the circumference." }, show: [{ circle: { at: [0, 0], r: 2, fill: "e", color: "e" } }, { note: { at: [3.1, 1.95], text: "circumference", anchor: "start" } }, { arrow: { from: [3, 1.85], to: [1.593, 1.337], color: "a" } }] },
      { say: { vi: "Điểm chính giữa là tâm (centre).", en: "The point in the middle is the centre." }, show: [{ point: { at: [0, 0], color: "b" } }, { note: { at: [3.1, -2.05], text: "centre", anchor: "start" } }, { arrow: { from: [3, -1.95], to: [0.16, -0.12], color: "a" } }] },
      { say: { vi: "Bán kính (radius) nối tâm với một điểm trên đường tròn.", en: "A radius joins the centre to a point on the circumference." }, show: [{ seg: { from: [0, 0], to: [0.845, 1.813], color: "a" } }, { note: { at: [-3.1, 1.95], text: "radius", anchor: "end" } }, { arrow: { from: [-3, 1.85], to: [0.3, 0.98], color: "a" } }] },
      { say: { vi: "Đường kính (diameter) đi từ bên này sang bên kia đường tròn và qua tâm.", en: "A diameter goes from one side of the circle to the other, through the centre." }, show: [{ seg: { from: [-2, 0], to: [2, 0], color: "g" } }, { note: { at: [-3.1, -2.05], text: "diameter", anchor: "end" } }, { arrow: { from: [-3, -1.95], to: [-1.1, -0.1], color: "a" } }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.2", at: 1, page: 171,
    title: { vi: "Hai phần mới: dây cung và tiếp tuyến", en: "Two more parts of a circle: chord and tangent" },
    graph: { x: [-6, 6], y: [-3, 2.8], plain: true, equal: true, h: 265 },
    steps: [
      { say: { vi: "Đường tròn còn hai phần nữa em cần biết.", en: "There are two other parts of a circle that you must know." }, show: [{ circle: { at: [0, 0], r: 2, fill: "e", color: "e" } }] },
      { say: { vi: "Dây cung (chord) là đoạn thẳng bắt đầu và kết thúc trên đường tròn.", en: "A chord is a straight line that starts and finishes on the circumference of the circle." }, show: [{ seg: { from: [-1.992, -0.174], to: [1.06, 1.696], color: "a" } }, { point: { at: [-1.992, -0.174], color: "a" } }, { point: { at: [1.06, 1.696], color: "a" } }, { note: { at: [-3.1, 2.05], text: "chord", anchor: "end" } }, { arrow: { from: [-3, 1.95], to: [-0.586, 0.861], color: "a" } }] },
      { say: { vi: "Nếu dây cung đi qua tâm thì nó được gọi là đường kính.", en: "If the chord passes through the centre of the circle, it is called the diameter." }, show: [{ seg: { from: [-2, 0], to: [2, 0], dash: true, color: "b" } }, { point: { at: [0, 0], color: "b" } }, { note: { at: [2.3, 0], text: "diameter", anchor: "start", color: "b" } }] },
      { say: { vi: "Tiếp tuyến (tangent) là đường thẳng chỉ chạm đường tròn tại đúng một điểm.", en: "A tangent to a circle is a straight line that touches the circumference at only one point." }, show: [{ seg: { from: [-2.406, -1.205], to: [1.318, -2.665], color: "g" } }, { point: { at: [-0.73, -1.862], color: "g" } }, { note: { at: [-3.3, -2.45], text: "tangent", anchor: "end" } }, { arrow: { from: [-3.2, -2.35], to: [-1.808, -1.599], color: "a" } }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.2", at: 2, page: 171,
    title: { vi: "Ví dụ mẫu 8.2: đường nào là tiếp tuyến, đường nào là dây cung?", en: "Worked example 8.2: which lines are tangents and which are chords?" },
    graph: { x: [-6, 6], y: [-3, 2.9], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Hình vẽ có sáu đường thẳng A đến F. Cần viết ra chữ cái của các tiếp tuyến và của các dây cung.", en: "The diagram has six lines, A to F. Write down the letters of the tangents and the letters of the chords." }, show: [{ circle: { at: [0, 0], r: 2, fill: "f", color: "f" } }, { seg: { from: [-2.333, 0.495], to: [-0.778, 2.051], color: "a" } }, { seg: { from: [2.542, 1.24], to: [1.435, -1.975], color: "a" } }, { seg: { from: [0.637, -2.417], to: [-2.606, -1.101], color: "a" } }, { seg: { from: [-1.286, 1.532], to: [-1.638, -1.147], color: "a" } }, { seg: { from: [-0.845, 1.813], to: [0.484, -1.941], color: "a" } }, { seg: { from: [-1, -1.732], to: [1.985, 0.244], color: "a" } }, { note: { at: [-0.55, 2.42], text: "A" } }, { note: { at: [-1.08, 0.6], text: "B" } }, { note: { at: [-0.05, 0.6], text: "C" } }, { note: { at: [2.68, 0.5], text: "D" } }, { note: { at: [-0.5, -0.88], text: "E" } }, { note: { at: [0.98, -2.62], text: "F" } }] },
      { say: { vi: "A, D và F chỉ chạm đường tròn tại một điểm, nên chúng là tiếp tuyến.", en: "A, D and F touch the circumference of the circle at only one point, so they are tangents to the circle." }, show: [{ seg: { from: [-2.333, 0.495], to: [-0.778, 2.051], color: "b", width: 3 } }, { seg: { from: [2.542, 1.24], to: [1.435, -1.975], color: "b", width: 3 } }, { seg: { from: [0.637, -2.417], to: [-2.606, -1.101], color: "b", width: 3 } }, { point: { at: [-1.414, 1.414], color: "b" } }, { point: { at: [1.891, -0.651], color: "b" } }, { point: { at: [-0.752, -1.853], color: "b" } }, { calc: "a)  tangents: A, D, F" }] },
      { say: { vi: "B, C và E bắt đầu và kết thúc trên đường tròn, nên chúng là dây cung.", en: "B, C and E start and finish on the circumference of the circle, so they are chords of the circle." }, show: [{ seg: { from: [-1.286, 1.532], to: [-1.638, -1.147], color: "c", width: 3 } }, { seg: { from: [-0.845, 1.813], to: [0.484, -1.941], color: "c", width: 3 } }, { seg: { from: [-1, -1.732], to: [1.985, 0.244], color: "c", width: 3 } }, { point: { at: [-1.286, 1.532], color: "c" } }, { point: { at: [-1.638, -1.147], color: "c" } }, { point: { at: [-0.845, 1.813], color: "c" } }, { point: { at: [0.484, -1.941], color: "c" } }, { point: { at: [-1, -1.732], color: "c" } }, { point: { at: [1.985, 0.244], color: "c" } }, { calc: "b)  chords: B, C, E" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.2", at: 4, page: 172,
    title: { vi: "Ví dụ mẫu 8.3: bát giác đều và các tính chất", en: "Worked example 8.3: a regular octagon and its properties" },
    graph: { x: [-6, 6], y: [-2.75, 2.75], plain: true, equal: true, h: 255 },
    steps: [
      { say: { vi: "a) Phác một bát giác đều: đa giác có 8 cạnh.", en: "a) Sketch a regular octagon: a polygon with 8 sides." }, show: [{ poly: { pts: [[1.94, 0.804], [0.804, 1.94], [-0.804, 1.94], [-1.94, 0.804], [-1.94, -0.804], [-0.804, -1.94], [0.804, -1.94], [1.94, -0.804]], fill: "e" } }] },
      { say: { vi: "b) Tám cạnh dài bằng nhau.", en: "b) It has eight sides the same length." }, show: [{ seg: { from: [1.259, 1.259], to: [1.485, 1.485], color: "b" } }, { seg: { from: [0, 1.78], to: [0, 2.1], color: "b" } }, { seg: { from: [-1.259, 1.259], to: [-1.485, 1.485], color: "b" } }, { seg: { from: [-1.78, 0], to: [-2.1, 0], color: "b" } }, { seg: { from: [-1.259, -1.259], to: [-1.485, -1.485], color: "b" } }, { seg: { from: [0, -1.78], to: [0, -2.1], color: "b" } }, { seg: { from: [1.259, -1.259], to: [1.485, -1.485], color: "b" } }, { seg: { from: [1.78, 0], to: [2.1, 0], color: "b" } }, { calc: "eight sides the same length" }] },
      { say: { vi: "Tám góc bằng nhau.", en: "It has eight angles the same size." }, show: [{ arc: { at: [1.94, 0.804], from: 135, to: 270, r: 11, color: "d" } }, { arc: { at: [0.804, 1.94], from: 180, to: 315, r: 11, color: "d" } }, { arc: { at: [-0.804, 1.94], from: 225, to: 360, r: 11, color: "d" } }, { arc: { at: [-1.94, 0.804], from: 270, to: 405, r: 11, color: "d" } }, { arc: { at: [-1.94, -0.804], from: 315, to: 450, r: 11, color: "d" } }, { arc: { at: [-0.804, -1.94], from: 0, to: 135, r: 11, color: "d" } }, { arc: { at: [0.804, -1.94], from: 45, to: 180, r: 11, color: "d" } }, { arc: { at: [1.94, -0.804], from: 90, to: 225, r: 11, color: "d" } }, { calc: "eight angles the same size" }] },
      { say: { vi: "Tám trục đối xứng: 4 trục đi qua hai đỉnh đối nhau và 4 trục đi qua trung điểm hai cạnh đối nhau.", en: "It has eight lines of symmetry: 4 through opposite vertices and 4 through the midpoints of opposite sides." }, show: [{ seg: { from: [-2.31, -0.957], to: [2.31, 0.957], dash: true } }, { seg: { from: [-0.957, -2.31], to: [0.957, 2.31], dash: true } }, { seg: { from: [0.957, -2.31], to: [-0.957, 2.31], dash: true } }, { seg: { from: [2.31, -0.957], to: [-2.31, 0.957], dash: true } }, { seg: { from: [-2.5, 0], to: [2.5, 0], dash: true, color: "g" } }, { seg: { from: [-1.768, -1.768], to: [1.768, 1.768], dash: true, color: "g" } }, { seg: { from: [0, -2.5], to: [0, 2.5], dash: true, color: "g" } }, { seg: { from: [1.768, -1.768], to: [-1.768, 1.768], dash: true, color: "g" } }, { calc: "eight lines of symmetry" }] },
      { say: { vi: "Trong một vòng quay, hình trùng khít với chính nó 8 lần: đối xứng quay bậc 8.", en: "In one full turn it fits onto itself 8 times: rotational symmetry of order 8." }, show: [{ calc: "rotational symmetry of order 8" }] }
    ]
  },
  // ---- 8.3 Recognising congruent shapes ----
  {
    book: "7", unit: 8, sec: "8.3", at: 0, page: 177,
    title: { vi: "Ví dụ mẫu 8.4a: hình nào bằng hình A?", en: "Worked example 8.4a: which shapes are congruent to shape A?" },
    graph: { x: [0, 12.6], y: [-0.2, 5.5], plain: true, equal: true, h: 250 },
    steps: [
      { say: { vi: "Hai hình bằng nhau (congruent) khi giống hệt nhau về hình dạng và kích thước. Hình nào ở đây bằng hình A?", en: "Congruent shapes are identical in shape and size. Which of these shapes are congruent to shape A?" }, show: [{ poly: { pts: [[0.9, 4], [1.9, 4], [1.9, 3.7], [2.5, 4.3], [1.9, 4.9], [1.9, 4.6], [0.9, 4.6]], fill: "f" } }, { poly: { pts: [[4, 4], [4.5, 4], [4.5, 3.7], [5.1, 4.3], [4.5, 4.9], [4.5, 4.6], [4, 4.6]], fill: "f" } }, { poly: { pts: [[6.6, 4], [7.6, 4], [7.6, 3.7], [8.2, 4.3], [7.6, 4.9], [7.6, 4.6], [6.6, 4.6]], fill: "f" } }, { poly: { pts: [[9.4, 4], [11.4, 4], [11.4, 3.7], [12, 4.3], [11.4, 4.9], [11.4, 4.6], [9.4, 4.6]], fill: "f" } }, { poly: { pts: [[2.5, 1.7], [1.5, 1.7], [1.5, 2], [0.9, 1.4], [1.5, 0.8], [1.5, 1.1], [2.5, 1.1]], fill: "f" } }, { poly: { pts: [[4, 1.1], [4.7, 1.1], [4.7, 0.8], [5.6, 1.4], [4.7, 2], [4.7, 1.7], [4, 1.7]], fill: "f" } }, { poly: { pts: [[7.7, 0.6], [7.7, 1.6], [8, 1.6], [7.4, 2.2], [6.8, 1.6], [7.1, 1.6], [7.1, 0.6]], fill: "f" } }, { poly: { pts: [[10.18, 2.2], [10.18, 1.2], [9.82, 1.2], [10.6, 0.6], [11.38, 1.2], [11.02, 1.2], [11.02, 2.2]], fill: "f" } }, { note: { at: [0.5, 4.3], text: "A" } }, { note: { at: [3.6, 4.3], text: "B" } }, { note: { at: [6.2, 4.3], text: "C" } }, { note: { at: [9, 4.3], text: "D" } }, { note: { at: [0.5, 1.4], text: "E" } }, { note: { at: [3.6, 1.4], text: "F" } }, { note: { at: [6.6, 1.4], text: "G" } }, { note: { at: [9.4, 1.4], text: "H" } }] },
      { say: { vi: "C giống hệt A về hình dạng và kích thước: C bằng A.", en: "C is identical to A in shape and size: C is congruent to A." }, show: [{ poly: { pts: [[0.9, 4], [1.9, 4], [1.9, 3.7], [2.5, 4.3], [1.9, 4.9], [1.9, 4.6], [0.9, 4.6]], fill: "e", solid: true } }, { poly: { pts: [[6.6, 4], [7.6, 4], [7.6, 3.7], [8.2, 4.3], [7.6, 4.9], [7.6, 4.6], [6.6, 4.6]], fill: "e", solid: true } }] },
      { say: { vi: "E và G chỉ về hướng khác với A, nhưng vẫn giống hệt về hình dạng và kích thước, nên cũng bằng A.", en: "E and G are pointing in different directions to A, but they are still identical in shape and size, so they are congruent to A." }, show: [{ poly: { pts: [[2.5, 1.7], [1.5, 1.7], [1.5, 2], [0.9, 1.4], [1.5, 0.8], [1.5, 1.1], [2.5, 1.1]], fill: "e", solid: true } }, { poly: { pts: [[7.7, 0.6], [7.7, 1.6], [8, 1.6], [7.4, 2.2], [6.8, 1.6], [7.1, 1.6], [7.1, 0.6]], fill: "e", solid: true } }] },
      { say: { vi: "B ngắn hơn A, D dài hơn A, F có đầu mũi tên dài hơn, H rộng hơn: chúng không bằng A.", en: "B is shorter than A, D is longer than A, F has a longer arrow head and H is wider: they are not congruent to A." }, show: [{ poly: { pts: [[4, 4], [4.5, 4], [4.5, 3.7], [5.1, 4.3], [4.5, 4.9], [4.5, 4.6], [4, 4.6]], fill: "h" } }, { poly: { pts: [[9.4, 4], [11.4, 4], [11.4, 3.7], [12, 4.3], [11.4, 4.9], [11.4, 4.6], [9.4, 4.6]], fill: "h" } }, { poly: { pts: [[4, 1.1], [4.7, 1.1], [4.7, 0.8], [5.6, 1.4], [4.7, 2], [4.7, 1.7], [4, 1.7]], fill: "h" } }, { poly: { pts: [[10.18, 2.2], [10.18, 1.2], [9.82, 1.2], [10.6, 0.6], [11.38, 1.2], [11.02, 1.2], [11.02, 2.2]], fill: "h" } }, { calc: "Congruent to A:  C, E and G" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.3", at: 1, page: 177,
    title: { vi: "Hai tam giác bằng nhau LMN và XYZ: cạnh và góc tương ứng", en: "Congruent triangles LMN and XYZ: corresponding sides and angles" },
    graph: { x: [-0.8, 11.6], y: [-0.9, 3.4], plain: true, equal: true, h: 195 },
    steps: [
      { say: { vi: "Hai tam giác vuông LMN và XYZ giống hệt nhau về hình dạng và kích thước: chúng bằng nhau (congruent).", en: "The right-angled triangles LMN and XYZ are identical in shape and size: they are congruent." }, show: [{ poly: { pts: [[0.5, 0], [4.5, 0], [0.5, 2.4]], fill: "e" } }, { poly: { pts: [[6.5, 0], [10.5, 0], [6.5, 2.4]], fill: "e" } }, { arc: { at: [0.5, 0], from: 0, to: 90, r: 11, color: "a" } }, { arc: { at: [6.5, 0], from: 0, to: 90, r: 11, color: "a" } }, { note: { at: [0.5, 2.8], text: "L" } }, { note: { at: [0.15, -0.35], text: "M" } }, { note: { at: [4.8, -0.35], text: "N" } }, { note: { at: [6.5, 2.8], text: "X" } }, { note: { at: [6.15, -0.35], text: "Y" } }, { note: { at: [10.8, -0.35], text: "Z" } }] },
      { say: { vi: "Cạnh LM dài bằng cạnh XY. LM và XY là hai cạnh tương ứng.", en: "The side LM is equal in length to the side XY. LM and XY are corresponding sides." }, show: [{ seg: { from: [0.5, 0], to: [0.5, 2.4], color: "b", width: 3 } }, { seg: { from: [6.5, 0], to: [6.5, 2.4], color: "b", width: 3 } }, { calc: "LM = XY" }] },
      { say: { vi: "Góc MLN bằng góc YXZ. Chữ cái ở giữa cho biết đỉnh của góc. Đây là hai góc tương ứng.", en: "Angle MLN is equal in size to angle YXZ. The middle letter tells you the vertex. They are corresponding angles." }, show: [{ arc: { at: [0.5, 2.4], from: 270, to: 329.04, r: 24, color: "d" } }, { arc: { at: [6.5, 2.4], from: 270, to: 329.04, r: 24, color: "d" } }, { calc: "∠MLN = ∠YXZ" }] },
      { say: { vi: "Trong hai hình bằng nhau, các cạnh tương ứng bằng nhau và các góc tương ứng bằng nhau.", en: "In congruent shapes, corresponding sides are equal and corresponding angles are equal." }, show: [{ seg: { from: [0.5, 0], to: [4.5, 0], color: "c", width: 3 } }, { seg: { from: [6.5, 0], to: [10.5, 0], color: "c", width: 3 } }, { seg: { from: [0.5, 2.4], to: [4.5, 0], color: "g", width: 3 } }, { seg: { from: [6.5, 2.4], to: [10.5, 0], color: "g", width: 3 } }, { calc: "LM = XY,   MN = YZ,   LN = XZ" }, { calc: "∠MLN = ∠YXZ,   ∠LNM = ∠XZY,   ∠NML = ∠ZYX" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.3", at: 1, page: 177,
    title: { vi: "Ví dụ mẫu 8.4b: hai tam giác bằng nhau ABC và JKL", en: "Worked example 8.4b: the congruent triangles ABC and JKL" },
    graph: { x: [-1.6, 12.5], y: [-0.3, 10.3], plain: true, equal: true, h: 406 },
    steps: [
      { say: { vi: "Hai tam giác này bằng nhau. Cần tìm độ dài BC và JL, rồi tìm số đo góc BAC và góc KLJ.", en: "These two triangles are congruent. Find the lengths of BC and JL, then the sizes of ∠BAC and ∠KLJ." }, show: [{ poly: { pts: [[0, 5.9], [10.9, 5.9], [3.606, 9.506]], fill: "g" } }, { poly: { pts: [[0, 0.6], [10.9, 0.6], [7.294, 4.206]], fill: "g" } }, { note: { at: [3.606, 9.906], text: "A" } }, { note: { at: [-0.45, 5.9], text: "B" } }, { note: { at: [11.35, 5.9], text: "C" } }, { note: { at: [7.294, 4.606], text: "J" } }, { note: { at: [-0.45, 0.6], text: "K" } }, { note: { at: [11.35, 0.6], text: "L" } }, { note: { at: [1.503, 7.953], text: "5.1 cm", anchor: "end" } }, { note: { at: [7.553, 8.003], text: "8.2 cm", anchor: "start" } }, { arc: { at: [0, 5.9], from: 0, to: 45, r: 30, label: "45°", color: "a" } }, { arc: { at: [0, 0.6], from: 0, to: 26.309, r: 52, label: "27°", color: "a" } }, { arc: { at: [7.294, 4.206], from: 206.309, to: 315, r: 20, label: "108°", color: "a" } }, { note: { at: [5.45, 0.15], text: "10.9 cm" } }] },
      { say: { vi: "Hai tam giác bằng nhau nhưng đặt theo hướng khác nhau. BC và LK là hai cạnh tương ứng, nên BC = LK.", en: "The triangles are congruent but in a different orientation. BC and LK are corresponding sides, so BC = LK." }, show: [{ seg: { from: [0, 5.9], to: [10.9, 5.9], color: "b", width: 3 } }, { seg: { from: [0, 0.6], to: [10.9, 0.6], color: "b", width: 3 } }, { note: { at: [5.45, 5.45], text: "10.9 cm", color: "b" } }, { calc: "BC = LK = 10.9 cm" }] },
      { say: { vi: "JL và AB là hai cạnh tương ứng, nên JL = AB.", en: "JL and AB are corresponding sides, so JL = AB." }, show: [{ seg: { from: [7.294, 4.206], to: [10.9, 0.6], color: "c", width: 3 } }, { seg: { from: [3.606, 9.506], to: [0, 5.9], color: "c", width: 3 } }, { note: { at: [9.397, 2.653], text: "5.1 cm", anchor: "start", color: "c" } }, { calc: "JL = AB = 5.1 cm" }] },
      { say: { vi: "Góc BAC và góc LJK là hai góc tương ứng, nên góc BAC = 108°.", en: "∠BAC and ∠LJK are corresponding angles, so ∠BAC = ∠LJK." }, show: [{ arc: { at: [3.606, 9.506], from: 225, to: 333.691, r: 20, label: "108°", color: "d" } }, { calc: "∠BAC = ∠LJK = 108°" }] },
      { say: { vi: "Góc KLJ và góc CBA là hai góc tương ứng, nên góc KLJ = 45°.", en: "∠KLJ and ∠CBA are corresponding angles, so ∠KLJ = ∠CBA." }, show: [{ arc: { at: [10.9, 0.6], from: 135, to: 180, r: 30, label: "45°", color: "d" } }, { calc: "∠KLJ = ∠CBA = 45°" }] }
    ]
  },
  // ---- 8.4 3D shapes ----
  {
    book: "7", unit: 8, sec: "8.4", at: 1, page: 182,
    title: { vi: "Tính chất của hình hộp chữ nhật", en: "The properties of a cuboid" },
    graph: { x: [-3.4, 9], y: [-0.7, 3.3], plain: true, equal: true, h: 182 },
    steps: [
      { say: { vi: "Em phải nhận ra và mô tả được tính chất của một hình khối. Ví dụ: hình hộp chữ nhật (cuboid).", en: "You must be able to identify and describe the properties of a 3D shape. For example, a cuboid." }, show: [{ poly: { pts: [[0, 0], [4.2, 0], [4.2, 1.8], [0, 1.8]], fill: "g" } }, { poly: { pts: [[0, 1.8], [4.2, 1.8], [5.6, 2.6], [1.4, 2.6]], fill: "g" } }, { poly: { pts: [[4.2, 0], [5.6, 0.8], [5.6, 2.6], [4.2, 1.8]], fill: "g" } }] },
      { say: { vi: "Mặt là các phần phẳng. Tính cả ba mặt bị che ở phía sau, bên trái và bên dưới, hình hộp có sáu mặt.", en: "The faces are the flat surfaces. Counting the three hidden ones at the back, on the left and underneath, a cuboid has six faces." }, show: [{ seg: { from: [0, 0], to: [1.4, 0.8], dash: true, color: "g" } }, { seg: { from: [1.4, 0.8], to: [5.6, 0.8], dash: true, color: "g" } }, { seg: { from: [1.4, 0.8], to: [1.4, 2.6], dash: true, color: "g" } }, { calc: "six faces" }] },
      { say: { vi: "Đỉnh (vertices) là các góc của hình: 4 ở phía trước và 4 ở phía sau.", en: "The vertices are the corners of the shape: 4 at the front and 4 at the back." }, show: [{ point: { at: [0, 0], color: "b" } }, { point: { at: [4.2, 0], color: "b" } }, { point: { at: [4.2, 1.8], color: "b" } }, { point: { at: [0, 1.8], color: "b" } }, { point: { at: [1.4, 0.8], color: "d" } }, { point: { at: [5.6, 0.8], color: "d" } }, { point: { at: [5.6, 2.6], color: "d" } }, { point: { at: [1.4, 2.6], color: "d" } }, { calc: "eight vertices" }] },
      { say: { vi: "Cạnh (edges) là nơi hai mặt gặp nhau: 4 cạnh ở mặt trước, 4 cạnh ở mặt sau và 4 cạnh nối trước với sau.", en: "The edges are where two faces meet: 4 round the front, 4 round the back and 4 joining the front to the back." }, show: [{ calc: "twelve edges" }] },
      { say: { vi: "Mọi góc của hình hộp chữ nhật đều là góc vuông.", en: "All the angles of a cuboid are right angles." }, show: [{ arc: { at: [0, 0], from: 0, to: 90, r: 10, color: "a" } }, { arc: { at: [4.2, 0], from: 90, to: 180, r: 10, color: "a" } }, { arc: { at: [4.2, 1.8], from: 180, to: 270, r: 10, color: "a" } }, { arc: { at: [0, 1.8], from: 270, to: 360, r: 10, color: "a" } }, { calc: "six faces,  eight vertices,  twelve edges,  all angles are right angles" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.4", at: 2, page: 183,
    title: { vi: "Ví dụ mẫu 8.5a: tôi là hình gì?", en: "Worked example 8.5a: what shape am I?" },
    graph: { x: [-6, 6], y: [-1.9, 2.6], plain: true, equal: true, h: 210 },
    steps: [
      { say: { vi: "\"Tôi có tám mặt. Hai mặt là hai lục giác đều bằng nhau.\" Hai lục giác này phải là mặt trước và mặt sau.", en: "\"I have eight faces. Two of my faces are congruent regular hexagons.\" These two hexagons must be the front and the back of the shape." }, show: [{ poly: { pts: [[0.55, 0.62], [-0.2, 1.919], [-1.7, 1.919], [-2.45, 0.62], [-1.7, -0.679], [-0.2, -0.679]], dash: true, color: "g" } }, { poly: { pts: [[1.5, 0], [0.75, 1.299], [-0.75, 1.299], [-1.5, 0], [-0.75, -1.299], [0.75, -1.299]], fill: "g" } }] },
      { say: { vi: "\"Sáu mặt còn lại là các hình chữ nhật bằng nhau.\" Chúng nối mặt trước với mặt sau.", en: "\"Six of my faces are congruent rectangles.\" They must join the front face to the back face." }, show: [{ poly: { pts: [[0.75, 1.299], [-0.75, 1.299], [-1.7, 1.919], [-0.2, 1.919]], fill: "g" } }, { poly: { pts: [[-0.75, 1.299], [-1.5, 0], [-2.45, 0.62], [-1.7, 1.919]], fill: "g" } }, { poly: { pts: [[-1.5, 0], [-0.75, -1.299], [-1.7, -0.679], [-2.45, 0.62]], fill: "g" } }, { seg: { from: [1.5, 0], to: [0.55, 0.62], dash: true, color: "g" } }, { seg: { from: [0.75, -1.299], to: [-0.2, -0.679], dash: true, color: "g" } }, { calc: "2 + 6 = 8 faces" }] },
      { say: { vi: "Lục giác có sáu cạnh, nên có 6 đỉnh ở phía trước và 6 đỉnh ở phía sau.", en: "A hexagon has six sides, so there are six vertices at the front of the prism and six at the back." }, show: [{ point: { at: [1.5, 0], color: "b" } }, { point: { at: [0.75, 1.299], color: "b" } }, { point: { at: [-0.75, 1.299], color: "b" } }, { point: { at: [-1.5, 0], color: "b" } }, { point: { at: [-0.75, -1.299], color: "b" } }, { point: { at: [0.75, -1.299], color: "b" } }, { point: { at: [0.55, 0.62], color: "d" } }, { point: { at: [-0.2, 1.919], color: "d" } }, { point: { at: [-1.7, 1.919], color: "d" } }, { point: { at: [-2.45, 0.62], color: "d" } }, { point: { at: [-1.7, -0.679], color: "d" } }, { point: { at: [-0.2, -0.679], color: "d" } }, { calc: "6 + 6 = 12 vertices" }] },
      { say: { vi: "Có 6 cạnh ở mặt trước, 6 cạnh ở mặt sau và 6 cạnh nối trước với sau.", en: "There are six edges at the front, six edges at the back and six edges joining the front to the back." }, show: [{ calc: "6 + 6 + 6 = 18 edges" }] },
      { say: { vi: "Hình có hai đáy lục giác và các mặt bên chữ nhật là hình lăng trụ lục giác.", en: "A shape with two hexagon ends joined by rectangles is a hexagonal prism." }, show: [{ calc: "hexagonal prism" }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.4", at: 2, page: 185,
    title: { vi: "Bảng của Marcus về các hình lăng trụ (Bài tập 8.4, câu 5)", en: "Marcus's table of prisms (Exercise 8.4, question 5)" },
    grid: { rows: [["Shape (sides)", "Faces", "Vertices", "Edges"], ["triangle (3)", 5, 6, 9], ["rectangle (4)", 6, 8, 12], ["pentagon (5)", 7, 10, 15], ["hexagon", "", "", ""], ["heptagon", "", "", ""], ["octagon", "", "", ""]], head: 1, side: true, hide: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [2, 3], [3, 1], [3, 2], [3, 3]] },
    steps: [
      { say: { vi: "Marcus ghi số mặt, đỉnh, cạnh của các lăng trụ. Lăng trụ tam giác: hình ban đầu là tam giác có 3 cạnh; lăng trụ có 5 mặt, 6 đỉnh, 9 cạnh.", en: "Marcus records the faces, vertices and edges of prisms. A triangular prism: the original shape, a triangle, has 3 sides; the prism has 5 faces, 6 vertices and 9 edges." }, show: [{ reveal: [[1, 1], [1, 2], [1, 3]] }, { hl: [[1, 1], [1, 2], [1, 3]] }] },
      { say: { vi: "Lăng trụ chữ nhật (hình hộp chữ nhật): hình chữ nhật có 4 cạnh; lăng trụ có 6 mặt, 8 đỉnh, 12 cạnh.", en: "A rectangular prism (a cuboid): a rectangle has 4 sides; the prism has 6 faces, 8 vertices and 12 edges." }, show: [{ reveal: [[2, 1], [2, 2], [2, 3]] }, { hl: [[2, 1], [2, 2], [2, 3]] }] },
      { say: { vi: "Lăng trụ ngũ giác: ngũ giác có 5 cạnh; lăng trụ có 7 mặt, 10 đỉnh, 15 cạnh.", en: "A pentagonal prism: a pentagon has 5 sides; the prism has 7 faces, 10 vertices and 15 edges." }, show: [{ reveal: [[3, 1], [3, 2], [3, 3]] }, { hl: [[3, 1], [3, 2], [3, 3]] }] },
      { say: { vi: "Đến lượt em: so sánh số cạnh của hình ban đầu với số mặt, số đỉnh và số cạnh của lăng trụ. Em nhận thấy gì? Hãy điền ba hàng còn lại.", en: "Your turn: compare the number of sides of the original shape with the faces, vertices and edges of the prism. What do you notice? Complete the last three rows." }, show: [{ hl: [[4, 1], [4, 2], [4, 3], [5, 1], [5, 2], [5, 3], [6, 1], [6, 2], [6, 3]] }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.4", at: 4, page: 183,
    title: { vi: "Hình trụ nhìn từ trên, từ trước và từ bên", en: "The top view, front view and side view of a cylinder" },
    graph: { x: [0, 13], y: [-0.4, 4.3], plain: true, equal: true, h: 205 },
    steps: [
      { say: { vi: "Em cần hình dung và vẽ được một hình khối khi nhìn từ các hướng khác nhau. Hãy nhìn hình trụ này.", en: "You must be able to visualise and draw what a 3D shape looks like from different directions. Look at this cylinder." }, show: [{ poly: { pts: [[0.7, 0.75], [0.737, 0.672], [0.847, 0.6], [1.022, 0.538], [1.25, 0.49], [1.515, 0.46], [1.8, 0.45], [2.085, 0.46], [2.35, 0.49], [2.578, 0.538], [2.753, 0.6], [2.863, 0.672], [2.9, 0.75], [2.9, 3.55], [2.863, 3.628], [2.753, 3.7], [2.578, 3.762], [2.35, 3.81], [2.085, 3.84], [1.8, 3.85], [1.515, 3.84], [1.25, 3.81], [1.022, 3.762], [0.847, 3.7], [0.737, 3.628], [0.7, 3.55]], fill: "b", color: "b" } }, { curve: { pts: [[0.7, 3.55], [0.737, 3.472], [0.847, 3.4], [1.022, 3.338], [1.25, 3.29], [1.515, 3.26], [1.8, 3.25], [2.085, 3.26], [2.35, 3.29], [2.578, 3.338], [2.753, 3.4], [2.863, 3.472], [2.9, 3.55]], color: "b" } }] },
      { say: { vi: "Top view là hình nhìn từ trên xuống: từ trên, em thấy một hình tròn.", en: "The top view is the view from above the shape: from above you will see a circle." }, show: [{ circle: { at: [5.2, 2.15], r: 1.1, fill: "b", color: "b" } }, { note: { at: [5.2, 0.1], text: "top view" } }] },
      { say: { vi: "Front view là hình nhìn từ phía trước: em thấy một hình chữ nhật.", en: "The front view is the view from the front of the shape: you will see a rectangle." }, show: [{ rect: { from: [7.2, 0.7], to: [9.4, 3.6], fill: "b", color: "b" } }, { note: { at: [8.3, 0.1], text: "front view" } }] },
      { say: { vi: "Side view là hình nhìn từ bên cạnh: cũng là một hình chữ nhật. Top view còn gọi là plan, front view và side view còn gọi là elevation.", en: "The side view is the view from the side of the shape: a rectangle again. The top view can also be called the plan, and the side and front views the elevations." }, show: [{ rect: { from: [10.4, 0.7], to: [12.6, 3.6], fill: "b", color: "b" } }, { note: { at: [11.5, 0.1], text: "side view" } }] }
    ]
  },
  {
    book: "7", unit: 8, sec: "8.4", at: 4, page: 184,
    title: { vi: "Ví dụ mẫu 8.5b: ba hình chiếu của lăng trụ lục giác", en: "Worked example 8.5b: the three views of the hexagonal prism" },
    graph: { x: [0, 13], y: [-0.3, 3.7], plain: true, equal: true, h: 178 },
    steps: [
      { say: { vi: "Nhìn từ trên: thấy trọn một mặt chữ nhật ở giữa và hai mặt chữ nhật hai bên. Hai mặt bên trông hẹp hơn vì chúng nằm nghiêng.", en: "Top view: you see one complete rectangle in the middle and the rectangles on either side of it. They look smaller because they are at an angle to the top one." }, show: [{ rect: { from: [0.6, 1], to: [3.2, 3.2], fill: "g", color: "g" } }, { rect: { from: [1.25, 1], to: [2.55, 3.2], fill: "g", color: "g" } }, { note: { at: [1.9, 0.2], text: "top view" } }] },
      { say: { vi: "Nhìn từ phía trước: thấy một hình lục giác.", en: "Front view: looking at the front of the shape you will see a hexagon." }, show: [{ poly: { pts: [[7.7, 2.1], [7.05, 3.226], [5.75, 3.226], [5.1, 2.1], [5.75, 0.974], [7.05, 0.974]], fill: "g", color: "g" } }, { note: { at: [6.4, 0.2], text: "front view" } }] },
      { say: { vi: "Nhìn từ bên cạnh: thấy hai hình chữ nhật. Chúng trông nhỏ hơn kích thước thật vì nằm nghiêng so với phương thẳng đứng.", en: "Side view: you will see two rectangles. They look smaller than their actual size because they are at an angle to the vertical." }, show: [{ rect: { from: [9.8, 0.974], to: [12, 3.226], fill: "g", color: "g" } }, { seg: { from: [9.8, 2.1], to: [12, 2.1], color: "g" } }, { note: { at: [10.9, 0.2], text: "side view" } }] }
    ]
  }
);
