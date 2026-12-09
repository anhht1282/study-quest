// 📖 Book figures of Unit 8 "Shapes and symmetry" (Learner's Book 8, pages 171–197), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 8.1 Quadrilaterals and polygons ----
  {
    book: "8", unit: 8, sec: "8.1", at: 0, page: 175,
    title: { vi: "Ví dụ mẫu 8.1a: bát giác đều", en: "Worked example 8.1a: a regular octagon" },
    graph: { x: [-3.2, 3.2], y: [-2.6, 2.6], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Bát giác đều có 8 cạnh dài bằng nhau.", en: "A regular octagon has 8 sides, all the same length." }, show: [{ poly: { pts: [[1.848, 0.765], [0.765, 1.848], [-0.765, 1.848], [-1.848, 0.765], [-1.848, -0.765], [-0.765, -1.848], [0.765, -1.848], [1.848, -0.765]], fill: "c" } }] },
      { say: { vi: "Kẻ các trục đối xứng đi qua hai đỉnh đối nhau: có 4 đường.", en: "Draw the lines of symmetry through opposite vertices: there are 4." }, show: [{ seg: { from: [-2.217, -0.918], to: [2.217, 0.918], dash: true } }, { seg: { from: [-0.918, -2.217], to: [0.918, 2.217], dash: true } }, { seg: { from: [0.918, -2.217], to: [-0.918, 2.217], dash: true } }, { seg: { from: [2.217, -0.918], to: [-2.217, 0.918], dash: true } }] },
      { say: { vi: "Kẻ tiếp các trục đi qua trung điểm hai cạnh đối nhau: thêm 4 đường. Tất cả có 8 trục đối xứng.", en: "Now the lines through the midpoints of opposite sides: 4 more. That makes 8 lines of symmetry." }, show: [{ seg: { from: [-2.4, 0], to: [2.4, 0], dash: true, color: "d" } }, { seg: { from: [-1.697, -1.697], to: [1.697, 1.697], dash: true, color: "d" } }, { seg: { from: [0, -2.4], to: [0, 2.4], dash: true, color: "d" } }, { seg: { from: [1.697, -1.697], to: [-1.697, 1.697], dash: true, color: "d" } }, { calc: "4 + 4 = 8" }] },
      { say: { vi: "Quay quanh tâm 45° thì hình trùng khít với chính nó. Trong một vòng quay, điều đó xảy ra 8 lần: đối xứng quay bậc 8.", en: "Turn it 45° about the centre and it fits onto itself. In one complete turn this happens 8 times: rotational symmetry of order 8." }, show: [{ point: { at: [1.848, 0.765], color: "b" } }, { point: { at: [0.765, 1.848], color: "b" } }, { arrow: { from: [2.02, 0.9], to: [0.9, 2.02], bend: -16, color: "b" } }, { note: { at: [2.15, 2.1], text: "45°", color: "b" } }, { calc: "360° ÷ 8 = 45°" }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.1", at: 2, page: 175,
    title: { vi: "Ví dụ mẫu 8.1b: tính chất của hình bình hành", en: "Worked example 8.1b: properties of a parallelogram" },
    graph: { x: [0, 12], y: [0, 2.5], plain: true, equal: true, h: 140 },
    steps: [
      { say: { vi: "Phác một hình bình hành.", en: "Sketch a parallelogram." }, show: [{ poly: { pts: [[0.3, 0.5], [2.9, 0.5], [3.7, 2], [1.1, 2]], fill: "b" } }] },
      { say: { vi: "Hai cặp cạnh bằng nhau: các cạnh có cùng số vạch thì dài bằng nhau.", en: "Two pairs of sides the same length: sides with the same number of dashes are equal." }, show: [{ seg: { from: [1.6, 0.36], to: [1.6, 0.64] } }, { seg: { from: [2.4, 1.86], to: [2.4, 2.14] } }, { seg: { from: [0.53, 1.18], to: [0.81, 1.18] } }, { seg: { from: [0.6, 1.32], to: [0.88, 1.32] } }, { seg: { from: [3.13, 1.18], to: [3.41, 1.18] } }, { seg: { from: [3.2, 1.32], to: [3.48, 1.32] } }] },
      { say: { vi: "Hai cặp cạnh song song: các cạnh có cùng kiểu mũi tên thì song song với nhau.", en: "Two pairs of parallel sides: sides with the same arrows are parallel." }, show: [{ poly: { pts: [[4.3, 0.5], [6.9, 0.5], [7.7, 2], [5.1, 2]], fill: "b" } }, { arrow: { from: [5.3, 0.5], to: [5.7, 0.5], color: "c" } }, { arrow: { from: [5.5, 0.5], to: [5.9, 0.5], color: "c" } }, { arrow: { from: [6.1, 2], to: [6.5, 2], color: "c" } }, { arrow: { from: [6.3, 2], to: [6.7, 2], color: "c" } }, { arrow: { from: [4.62, 1.1], to: [4.78, 1.4], color: "d" } }, { arrow: { from: [7.22, 1.1], to: [7.38, 1.4], color: "d" } }] },
      { say: { vi: "Các góc đối bằng nhau: hai góc nhọn bằng nhau, hai góc tù bằng nhau.", en: "Opposite angles are equal: the two acute angles are equal and the two obtuse angles are equal." }, show: [{ poly: { pts: [[8.3, 0.5], [10.9, 0.5], [11.7, 2], [9.1, 2]], fill: "b" } }, { arc: { at: [8.3, 0.5], from: 0, to: 61.93, r: 16 } }, { arc: { at: [11.7, 2], from: 180, to: 241.93, r: 16 } }, { arc: { at: [10.9, 0.5], from: 61.93, to: 180, r: 11, color: "d" } }, { arc: { at: [9.1, 2], from: 241.93, to: 360, r: 11, color: "d" } }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.1", at: 4, page: 180,
    title: { vi: "Sơ đồ thứ bậc của các tứ giác", en: "The hierarchy of quadrilaterals" },
    graph: { x: [0, 11.4], y: [-0.3, 10.5], plain: true, equal: true, h: 430 },
    steps: [
      { say: { vi: "Trên cùng là tứ giác bất kì. Trong sơ đồ, hình nằm dưới là trường hợp đặc biệt của hình nằm trên nó.", en: "At the top is any quadrilateral. In the diagram, a shape below another is a special case of the one above it." }, show: [{ poly: { pts: [[5.4, 9.3], [6.6, 9.3], [6.4, 10.2], [5.5, 10.1]], fill: "c" } }, { note: { at: [6, 8.85], text: "Quadrilateral" } }] },
      { say: { vi: "Hình diều và hình thang đều là những tứ giác đặc biệt.", en: "A kite and a trapezium are both special quadrilaterals." }, show: [{ arrow: { from: [5, 8.6], to: [3.7, 7.95], color: "c" } }, { arrow: { from: [7, 8.6], to: [7.8, 7.95], color: "c" } }, { poly: { pts: [[3.2, 7.9], [3.65, 7.5], [3.2, 6.7], [2.75, 7.5]], fill: "d" } }, { note: { at: [3.2, 6.3], text: "Kite" } }, { poly: { pts: [[7.4, 6.9], [8.6, 6.9], [8.3, 7.7], [7.4, 7.7]], fill: "b" } }, { note: { at: [8, 6.45], text: "Trapezium" } }] },
      { say: { vi: "Hình bình hành và hình thang cân là những hình thang đặc biệt.", en: "A parallelogram and an isosceles trapezium are special trapezia." }, show: [{ arrow: { from: [7.3, 6.2], to: [6.2, 5.6], color: "c" } }, { arrow: { from: [8.7, 6.2], to: [9.3, 5.6], color: "c" } }, { poly: { pts: [[4.9, 4.6], [6, 4.6], [6.3, 5.4], [5.2, 5.4]], fill: "c" } }, { note: { at: [5.6, 4.15], text: "Parallelogram" } }, { poly: { pts: [[8.7, 4.6], [10.1, 4.6], [9.75, 5.4], [9.05, 5.4]], fill: "c" } }, { note: { at: [9.4, 4.15], text: "Isosceles trapezium" } }] },
      { say: { vi: "Hình thoi vừa là hình diều đặc biệt, vừa là hình bình hành đặc biệt. Hình chữ nhật vừa là hình bình hành, vừa là hình thang cân đặc biệt.", en: "A rhombus is both a special kite and a special parallelogram. A rectangle is both a special parallelogram and a special isosceles trapezium." }, show: [{ arrow: { from: [3.22, 6], to: [3.38, 3.45], color: "c" } }, { arrow: { from: [4.9, 3.9], to: [4.1, 3.3], color: "c" } }, { arrow: { from: [6.3, 3.9], to: [7, 3.45], color: "c" } }, { arrow: { from: [9, 3.85], to: [8.2, 3.25], color: "c" } }, { poly: { pts: [[2.65, 2.9], [3.4, 3.3], [4.15, 2.9], [3.4, 2.5]], fill: "b" } }, { note: { at: [3.4, 2.05], text: "Rhombus" } }, { poly: { pts: [[6.75, 2.5], [8.05, 2.5], [8.05, 3.3], [6.75, 3.3]], fill: "d" } }, { note: { at: [7.4, 2.05], text: "Rectangle" } }] },
      { say: { vi: "Dưới cùng là hình vuông: hình vuông là hình chữ nhật đặc biệt, nhưng hình chữ nhật không phải là hình vuông.", en: "At the bottom is the square: a square is a special rectangle, but a rectangle is not a square." }, show: [{ arrow: { from: [4.1, 1.8], to: [4.85, 1.35], color: "c" } }, { arrow: { from: [6.9, 1.8], to: [5.95, 1.35], color: "c" } }, { poly: { pts: [[4.95, 0.55], [5.85, 0.55], [5.85, 1.45], [4.95, 1.45]], fill: "c" } }, { note: { at: [5.4, 0.1], text: "Square" } }] }
    ]
  },
  // ---- 8.2 The circumference of a circle ----
  {
    book: "8", unit: 8, sec: "8.2", at: 0, page: 181,
    title: { vi: "Chu vi chia cho đường kính của bốn đường tròn", en: "Circumference ÷ diameter for four circles" },
    grid: { rows: [["Circle", "Circumference (cm)", "Diameter (cm)", "Circumference ÷ diameter"], ["A", 9.1, 2.9, 3.14], ["B", 19.8, 6.3, 3.14], ["C", 25.1, 8, 3.14], ["D", 37.1, 11.8, 3.14]], head: 1, side: true, hide: [[1, 3], [2, 3], [3, 3], [4, 3]] },
    steps: [
      { say: { vi: "Bảng ghi chu vi và đường kính đo được của bốn đường tròn. Với đường tròn A, lấy chu vi chia cho đường kính, làm tròn đến 2 chữ số thập phân.", en: "The table shows the measured circumference and diameter of four circles. For circle A, divide the circumference by the diameter, correct to 2 decimal places." }, show: [{ hl: [[1, 1], [1, 2]] }, { calc: "A:  9.1 ÷ 2.9 = 3.137… ≈ 3.14" }, { reveal: [[1, 3]] }] },
      { say: { vi: "Làm tương tự với đường tròn B.", en: "Do the same for circle B." }, show: [{ hl: [[2, 1], [2, 2]] }, { calc: "B:  19.8 ÷ 6.3 = 3.142… ≈ 3.14" }, { reveal: [[2, 3]] }] },
      { say: { vi: "Và với đường tròn C, D.", en: "And for circles C and D." }, show: [{ hl: [[3, 1], [3, 2], [4, 1], [4, 2]] }, { calc: "C:  25.1 ÷ 8 = 3.137… ≈ 3.14" }, { calc: "D:  37.1 ÷ 11.8 = 3.144… ≈ 3.14" }, { reveal: [[3, 3], [4, 3]] }] },
      { say: { vi: "Đường tròn to hay nhỏ thì kết quả vẫn là 3.14. Số 3.14… này có tên riêng là pi, kí hiệu π.", en: "Large or small, every circle gives 3.14. This number 3.14… has a special name, pi, written π." }, show: [{ hl: [[1, 3], [2, 3], [3, 3], [4, 3]] }, { calc: "π = 3.141 592 653 589…" }] },
      { say: { vi: "Chu vi ÷ đường kính = π, nên chu vi = π × đường kính.", en: "Circumference ÷ diameter = π, so circumference = π × diameter." }, show: [{ calc: "C ÷ d = π" }, { calc: "C = πd" }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.2", at: 1, page: 182,
    title: { vi: "Ví dụ mẫu 8.2: tính chu vi đường tròn", en: "Worked example 8.2: the circumference of a circle" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 235 },
    steps: [
      { say: { vi: "a) Đường tròn có đường kính 3 cm. Viết công thức sẽ dùng.", en: "a) A circle with diameter 3 cm. Write the formula you are going to use." }, show: [{ circle: { at: [3, 2.8], r: 1.8, fill: "c" } }, { seg: { from: [1.2, 2.8], to: [4.8, 2.8], color: "b" } }, { note: { at: [3, 3.15], text: "d = 3 cm", color: "b" } }, { note: { at: [0.9, 4.5], text: "a)" } }, { calc: "C = πd" }] },
      { say: { vi: "Thay π = 3.14 và d = 3 vào công thức rồi tính.", en: "Substitute π = 3.14 and d = 3 into the formula and work it out." }, show: [{ calc: "C = πd" }, { calc: "= 3.14 × 3" }, { calc: "= 9.42" }] },
      { say: { vi: "Làm tròn đến 1 chữ số thập phân và nhớ ghi đơn vị cm.", en: "Round to 1 decimal place and remember to write the units, cm." }, show: [{ calc: "C = 9.42 ≈ 9.4 cm" }, { note: { at: [3, 0.45], text: "C = 9.4 cm", color: "b" } }] },
      { say: { vi: "b) Đường tròn có bán kính 4 m. Đề cho bán kính, nên tính đường kính trước.", en: "b) A circle with radius 4 m. You are given the radius, so work out the diameter first." }, show: [{ circle: { at: [9, 2.8], r: 1.8, fill: "c" } }, { point: { at: [9, 2.8] } }, { seg: { from: [9, 2.8], to: [10.8, 2.8], color: "d" } }, { note: { at: [9.9, 3.15], text: "r = 4 m", color: "d" } }, { seg: { from: [7.2, 2.8], to: [9, 2.8], dash: true, color: "d" } }, { note: { at: [6.9, 4.5], text: "b)" } }, { calc: "d = 2 × r = 2 × 4 = 8 m" }] },
      { say: { vi: "Rồi dùng công thức với d = 8, làm tròn đến 1 chữ số thập phân, đơn vị m.", en: "Then use the formula with d = 8, round to 1 decimal place, units m." }, show: [{ calc: "C = πd = 3.14 × 8" }, { calc: "= 25.12 ≈ 25.1 m" }, { note: { at: [9, 0.45], text: "C = 25.1 m", color: "d" } }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.2", at: 4, page: 185,
    title: { vi: "Chu vi của hình bán nguyệt đường kính 16 cm", en: "The perimeter of a semicircle of diameter 16 cm" },
    graph: { x: [0, 10], y: [0, 4.3], plain: true, equal: true, h: 225 },
    steps: [
      { say: { vi: "Đây là một hình bán nguyệt có đường kính 16 cm.", en: "This is a semicircle with diameter 16 cm." }, show: [{ arc: { at: [5, 1.2], r: 2.6, units: true, from: 0, to: 180, fill: "c", color: "c" } }, { arrow: { from: [5, 0.6], to: [2.4, 0.6], color: "a" } }, { arrow: { from: [5, 0.6], to: [7.6, 0.6], color: "a" } }, { note: { at: [5, 0.25], text: "16 cm" } }] },
      { say: { vi: "Đường bao quanh gồm hai phần: phần cong là nửa chu vi đường tròn, phần thẳng là đường kính.", en: "The edge is in two parts: the curved part is half of the circumference, the straight part is the diameter." }, show: [{ arc: { at: [5, 1.2], r: 2.6, units: true, from: 0, to: 180, color: "b", label: "πd ÷ 2" } }, { seg: { from: [2.4, 1.2], to: [7.6, 1.2], color: "d" } }, { note: { at: [5, 1.5], text: "d", color: "d" } }, { calc: "P = πd/2 + d" }] },
      { say: { vi: "Thay d = 16 vào công thức.", en: "Substitute d = 16 into the formula." }, show: [{ calc: "P = πd/2 + d" }, { calc: "= (π × 16)/2 + 16" }] },
      { say: { vi: "Tính phần cong bằng nút π trên máy tính: π × 16 ÷ 2 = 25.13.", en: "Work out the curved part with the π button on a calculator: π × 16 ÷ 2 = 25.13." }, show: [{ calc: "= 25.13 + 16" }] },
      { say: { vi: "Cộng thêm cạnh thẳng. Đừng quên cạnh thẳng!", en: "Add the straight edge. Do not forget the straight edge!" }, show: [{ calc: "P = 25.13 + 16 = 41.13 cm" }] }
    ]
  },
  // ---- 8.3 3D shapes ----
  {
    book: "8", unit: 8, sec: "8.3", at: 0, page: 187,
    title: { vi: "Ví dụ mẫu 8.3a: mặt, đỉnh, cạnh của hình hộp chữ nhật", en: "Worked example 8.3a: faces, vertices and edges of a cuboid" },
    graph: { x: [-2.2, 10.4], y: [-1.1, 3.6], plain: true, equal: true, h: 215 },
    steps: [
      { say: { vi: "Hình hộp chữ nhật dài 35 cm, cao 10 cm, rộng 15 cm.", en: "The cuboid is 35 cm long, 10 cm high and 15 cm wide." }, show: [{ poly: { pts: [[0, 0], [7, 0], [7, 2], [0, 2]], fill: "c" } }, { poly: { pts: [[0, 2], [7, 2], [8.6, 3], [1.6, 3]], fill: "c" } }, { poly: { pts: [[7, 0], [8.6, 1], [8.6, 3], [7, 2]], fill: "c" } }, { note: { at: [3.5, -0.5], text: "35 cm" } }, { note: { at: [-0.3, 1], text: "10 cm", anchor: "end" } }, { note: { at: [8.1, 0.25], text: "15 cm", anchor: "start" } }] },
      { say: { vi: "Mặt là các phần phẳng. Tính cả ba mặt bị che ở phía sau, bên trái và bên dưới: 6 mặt.", en: "The faces are the flat surfaces. Count the three hidden ones too, at the back, on the left and underneath: 6 faces." }, show: [{ seg: { from: [0, 0], to: [1.6, 1], dash: true, color: "c" } }, { seg: { from: [1.6, 1], to: [8.6, 1], dash: true, color: "c" } }, { seg: { from: [1.6, 1], to: [1.6, 3], dash: true, color: "c" } }, { calc: "3 + 3 = 6" }] },
      { say: { vi: "Đỉnh là các góc: 4 đỉnh phía trước và 4 đỉnh phía sau, tất cả 8 đỉnh.", en: "The vertices are the corners: 4 at the front and 4 at the back, 8 vertices." }, show: [{ point: { at: [0, 0], color: "b" } }, { point: { at: [7, 0], color: "b" } }, { point: { at: [7, 2], color: "b" } }, { point: { at: [0, 2], color: "b" } }, { point: { at: [1.6, 1], color: "d" } }, { point: { at: [8.6, 1], color: "d" } }, { point: { at: [8.6, 3], color: "d" } }, { point: { at: [1.6, 3], color: "d" } }, { calc: "4 + 4 = 8" }] },
      { say: { vi: "Cạnh là nơi hai mặt gặp nhau: 4 cạnh mặt trước, 4 cạnh mặt sau và 4 cạnh nối trước với sau, tất cả 12 cạnh.", en: "The edges are where two faces meet: 4 round the front, 4 round the back and 4 joining front to back, 12 edges." }, show: [{ calc: "4 + 4 + 4 = 12" }] },
      { say: { vi: "Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh.", en: "A cuboid has 6 faces, 8 vertices and 12 edges." }, show: [{ calc: "6 faces,  8 vertices,  12 edges" }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.3", at: 2, page: 186,
    title: { vi: "Nhìn từ trên, từ trước và từ bên", en: "Top view, front view and side view" },
    graph: { x: [0, 10.5], y: [-1.3, 5.3], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Một hình khối có thể nhìn từ ba hướng.", en: "You can look at a 3D shape from three directions." }, show: [{ poly: { pts: [[2, 0.5], [6, 0.5], [6, 2.5], [2, 2.5]] } }, { poly: { pts: [[2, 2.5], [6, 2.5], [7.4, 3.4], [3.4, 3.4]] } }, { poly: { pts: [[6, 0.5], [7.4, 1.4], [7.4, 3.4], [6, 2.5]] } }] },
      { say: { vi: "Nhìn từ trên xuống: hình chiếu bằng (top view, còn gọi là plan view).", en: "Looking from above: the top view, sometimes called the plan view." }, show: [{ poly: { pts: [[2, 2.5], [6, 2.5], [7.4, 3.4], [3.4, 3.4]], fill: "b", color: "b" } }, { arrow: { from: [4.7, 4.7], to: [4.7, 3.05], color: "b" } }, { note: { at: [4.7, 5], text: "Top", color: "b" } }] },
      { say: { vi: "Nhìn từ phía trước: hình chiếu đứng (front view, còn gọi là front elevation).", en: "Looking from the front: the front view, sometimes called the front elevation." }, show: [{ poly: { pts: [[2, 0.5], [6, 0.5], [6, 2.5], [2, 2.5]], fill: "c", color: "c" } }, { arrow: { from: [3.1, -0.6], to: [3.7, 1.1], color: "c" } }, { note: { at: [3, -0.95], text: "Front", color: "c" } }] },
      { say: { vi: "Nhìn từ bên cạnh: hình chiếu cạnh (side view, còn gọi là side elevation).", en: "Looking from the side: the side view, sometimes called the side elevation." }, show: [{ poly: { pts: [[6, 0.5], [7.4, 1.4], [7.4, 3.4], [6, 2.5]], fill: "d", color: "d" } }, { arrow: { from: [9.1, 2.1], to: [6.9, 2.0], color: "d" } }, { note: { at: [9.25, 2.1], text: "Side", color: "d", anchor: "start" } }] }
    ]
  },
  {
    book: "8", unit: 8, sec: "8.3", at: 3, page: 187,
    title: { vi: "Ví dụ mẫu 8.3b: vẽ ba hình chiếu theo tỉ lệ 1 : 5", en: "Worked example 8.3b: the three views at a scale of 1 : 5" },
    graph: { x: [-1.6, 13], y: [-1.1, 7.7], plain: true, equal: true, h: 330 },
    steps: [
      { say: { vi: "Tỉ lệ 1 : 5 nghĩa là 1 cm trên hình vẽ ứng với 5 cm ngoài thực tế. Chia mỗi kích thước 35 cm, 10 cm, 15 cm cho 5.", en: "A scale of 1 : 5 means 1 cm on the drawing represents 5 cm in real life. Divide each of 35 cm, 10 cm and 15 cm by 5." }, show: [{ calc: "Length:  35 ÷ 5 = 7 cm" }, { calc: "Height:  10 ÷ 5 = 2 cm" }, { calc: "Width:  15 ÷ 5 = 3 cm" }, { note: { at: [9.6, 6.3], text: "1 : 5" , big: true } }] },
      { say: { vi: "Hình chiếu bằng (nhìn từ trên): thấy chiều dài và chiều rộng, hình chữ nhật 7 cm × 3 cm.", en: "Top view: you see the length and the width, a rectangle 7 cm by 3 cm." }, show: [{ rect: { from: [0, 4], to: [7, 7], fill: "b", label: "Top view" } }, { note: { at: [3.5, 7.35], text: "7 cm" } }, { note: { at: [-0.25, 5.5], text: "3 cm", anchor: "end" } }, { calc: "Top view:  7 cm × 3 cm" }] },
      { say: { vi: "Hình chiếu đứng (nhìn từ trước): thấy chiều dài và chiều cao, hình chữ nhật 7 cm × 2 cm.", en: "Front view: you see the length and the height, a rectangle 7 cm by 2 cm." }, show: [{ rect: { from: [0, 0.6], to: [7, 2.6], fill: "c", label: "Front view" } }, { note: { at: [3.5, 0.15], text: "7 cm" } }, { note: { at: [-0.25, 1.6], text: "2 cm", anchor: "end" } }, { calc: "Front view:  7 cm × 2 cm" }] },
      { say: { vi: "Hình chiếu cạnh (nhìn từ bên): thấy chiều rộng và chiều cao, hình chữ nhật 3 cm × 2 cm.", en: "Side view: you see the width and the height, a rectangle 3 cm by 2 cm." }, show: [{ rect: { from: [8.4, 0.6], to: [11.4, 2.6], fill: "d", label: "Side view" } }, { note: { at: [9.9, 0.15], text: "3 cm" } }, { note: { at: [11.65, 1.6], text: "2 cm", anchor: "start" } }, { calc: "Side view:  3 cm × 2 cm" }] }
    ]
  }
);
