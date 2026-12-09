// 📖 Book figures of Unit 5 "Angles and constructions" (Learner's Book 8, pages 105–125), redrawn and played step by step.
// Every number comes from the page named in "page"; coordinates are computed so that the drawn angles have the stated sizes. Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 5.1 Parallel lines ----
  {
    book: "8", unit: 5, sec: "5.1", at: 0, page: 106,
    title: { vi: "Góc đối đỉnh", en: "Vertically opposite angles" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Hai đường thẳng cắt nhau tạo thành bốn góc.", en: "Two straight lines cross and make four angles." }, show: [{ curve: { pts: [[0.6, 3.94], [9.4, 2.06]] } }, { curve: { pts: [[2.32, 0.59], [7.68, 5.41]] } }] },
      { say: { vi: "Góc a và góc c nằm đối nhau qua đỉnh: chúng là hai góc đối đỉnh và bằng nhau.", en: "Angles a and c face each other across the point: they are vertically opposite angles, and they are equal." }, show: [{ arc: { at: [5, 3], from: 42, to: 168, r: 40, fill: "c", color: "c", label: "a" } }, { arc: { at: [5, 3], from: 222, to: 348, r: 40, fill: "c", color: "c", label: "c" } }] },
      { say: { vi: "Góc b và góc d cũng là hai góc đối đỉnh nên cũng bằng nhau.", en: "Angles b and d are also vertically opposite angles, so they are equal too." }, show: [{ arc: { at: [5, 3], from: -12, to: 42, r: 40, fill: "b", color: "b", label: "b" } }, { arc: { at: [5, 3], from: 168, to: 222, r: 40, fill: "b", color: "b", label: "d" } }] },
      { say: { vi: "Góc a và góc b không bằng nhau (trừ khi cùng bằng 90°). Chúng nằm trên một đường thẳng nên cộng lại bằng 180°.", en: "Angles a and b are not equal (unless they are both 90°). They lie on a straight line, so they add up to 180°." }, show: [{ seg: { from: [0.6, 3.94], to: [9.4, 2.06] } }, { calc: "a + b = 180°" }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.1", at: 1, page: 107,
    title: { vi: "Góc đồng vị (chữ F)", en: "Corresponding angles (the letter F)" },
    graph: { x: [0, 10], y: [0.4, 7.6], plain: true, equal: true, h: 390 },
    steps: [
      { say: { vi: "Các mũi tên cho biết hai đường thẳng này song song.", en: "The arrows show that these two lines are parallel." }, show: [{ curve: { pts: [[0.62, 6.63], [8.32, 3.83]] } }, { curve: { pts: [[2.03, 3.98], [9.73, 1.18]] } }, { arrow: { from: [6.82, 4.37], to: [7.29, 4.2], color: "c" } }, { arrow: { from: [8.23, 1.72], to: [8.7, 1.55], color: "c" } }] },
      { say: { vi: "Đường thẳng thứ ba cắt cả hai gọi là cát tuyến. Ở mỗi giao điểm có bốn góc.", en: "A third line crossing them is called a transversal. Four angles are formed at each crossing." }, show: [{ curve: { pts: [[3.15, 6.99], [6.26, 1.16]] } }, { note: { at: [3.46, 5.87], text: "a" } }, { note: { at: [4.36, 5.82], text: "b" } }, { note: { at: [3.64, 4.98], text: "d" } }, { note: { at: [4.54, 4.93], text: "c" } }, { note: { at: [4.87, 3.22], text: "e" } }, { note: { at: [5.77, 3.17], text: "f" } }, { note: { at: [5.05, 2.33], text: "h" } }, { note: { at: [5.95, 2.28], text: "g" } }] },
      { say: { vi: "Góc a và góc e ở cùng một vị trí tại hai giao điểm: chúng là hai góc đồng vị.", en: "Angles a and e are in the same position at the two crossings: they are corresponding angles." }, show: [{ arc: { at: [4, 5.4], from: 118, to: 160, r: 46, fill: "c", color: "c" } }, { arc: { at: [5.41, 2.75], from: 118, to: 160, r: 46, fill: "c", color: "c" } }] },
      { say: { vi: "d và h, b và f, c và g cũng là các cặp góc đồng vị. Hai góc đồng vị thì bằng nhau.", en: "d and h, b and f, c and g are also corresponding angles. Corresponding angles are equal." }, show: [{ arc: { at: [4, 5.4], from: 160, to: 298, r: 46, fill: "d", color: "d" } }, { arc: { at: [5.41, 2.75], from: 160, to: 298, r: 46, fill: "d", color: "d" } }, { arc: { at: [4, 5.4], from: -20, to: 118, r: 46, fill: "b", color: "b" } }, { arc: { at: [5.41, 2.75], from: -20, to: 118, r: 46, fill: "b", color: "b" } }, { arc: { at: [4, 5.4], from: 298, to: 340, r: 46, fill: "a", color: "a" } }, { arc: { at: [5.41, 2.75], from: 298, to: 340, r: 46, fill: "a", color: "a" } }] },
      { say: { vi: "Mẹo nhớ: hai góc đồng vị nằm trong một hình chữ F, như b và f ở đây.", en: "To help you remember: corresponding angles sit inside a letter F, like b and f here." }, show: [{ seg: { from: [3.3, 6.72], to: [5.41, 2.75] } }, { seg: { from: [4, 5.4], to: [6.26, 4.58] } }, { seg: { from: [5.41, 2.75], to: [7.67, 1.93] } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.1", at: 2, page: 107,
    title: { vi: "Góc so le trong (chữ Z)", en: "Alternate angles (the letter Z)" },
    graph: { x: [0, 10], y: [0.4, 7.6], plain: true, equal: true, h: 390 },
    steps: [
      { say: { vi: "Vẫn hình ấy: hai đường thẳng song song và một cát tuyến.", en: "The same diagram: two parallel lines and a transversal." }, show: [{ curve: { pts: [[0.62, 6.63], [8.32, 3.83]] } }, { curve: { pts: [[2.03, 3.98], [9.73, 1.18]] } }, { arrow: { from: [6.82, 4.37], to: [7.29, 4.2], color: "c" } }, { arrow: { from: [8.23, 1.72], to: [8.7, 1.55], color: "c" } }, { curve: { pts: [[3.15, 6.99], [6.26, 1.16]] } }, { note: { at: [3.46, 5.87], text: "a" } }, { note: { at: [4.36, 5.82], text: "b" } }, { note: { at: [3.64, 4.98], text: "d" } }, { note: { at: [4.54, 4.93], text: "c" } }, { note: { at: [4.87, 3.22], text: "e" } }, { note: { at: [5.77, 3.17], text: "f" } }, { note: { at: [5.05, 2.33], text: "h" } }, { note: { at: [5.95, 2.28], text: "g" } }] },
      { say: { vi: "Góc d và góc f nằm giữa hai đường song song, ở hai phía của cát tuyến: chúng là hai góc so le trong.", en: "Angles d and f are between the parallel lines, on opposite sides of the transversal: they are alternate angles." }, show: [{ arc: { at: [4, 5.4], from: 160, to: 298, r: 46, fill: "b", color: "b" } }, { arc: { at: [5.41, 2.75], from: -20, to: 118, r: 46, fill: "b", color: "b" } }] },
      { say: { vi: "Góc c và góc e cũng là hai góc so le trong.", en: "Angles c and e are also alternate angles." }, show: [{ arc: { at: [4, 5.4], from: 298, to: 340, r: 46, fill: "c", color: "c" } }, { arc: { at: [5.41, 2.75], from: 118, to: 160, r: 46, fill: "c", color: "c" } }] },
      { say: { vi: "Hai góc so le trong thì bằng nhau: d = f và c = e.", en: "Alternate angles are equal: d = f and c = e." }, show: [{ calc: "d = f      c = e" }] },
      { say: { vi: "Mẹo nhớ: hai góc so le trong nằm trong một hình chữ Z, như d và f ở đây. Chúng luôn ở giữa hai đường song song.", en: "To help you remember: alternate angles sit inside a letter Z, like d and f here. They are always between the parallel lines." }, show: [{ seg: { from: [1.74, 6.22], to: [4, 5.4] } }, { seg: { from: [4, 5.4], to: [5.41, 2.75] } }, { seg: { from: [5.41, 2.75], to: [7.67, 1.93] } }] }
    ]
  },
  // ---- 5.2 The exterior angle of a triangle ----
  {
    book: "8", unit: 5, sec: "5.2", at: 0, page: 111,
    title: { vi: "Góc ngoài của tam giác", en: "The exterior angle of a triangle" },
    graph: { x: [0, 10], y: [0, 5.2], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Đây là tam giác ABC.", en: "Here is a triangle ABC." }, show: [{ poly: { pts: [[2.14, 4.02], [1.5, 1], [5.5, 1]] } }, { note: { at: [2.05, 4.4], text: "A" } }, { note: { at: [1.25, 0.65], text: "B" } }, { note: { at: [5.5, 0.6], text: "C" } }] },
      { say: { vi: "Kéo dài cạnh BC đến X.", en: "The side BC is extended to X." }, show: [{ seg: { from: [5.5, 1], to: [8.6, 1] } }, { note: { at: [8.6, 0.6], text: "X" } }] },
      { say: { vi: "Góc ACX gọi là góc ngoài của tam giác tại đỉnh C.", en: "Angle ACX is called the exterior angle of the triangle at C." }, show: [{ arc: { at: [5.5, 1], from: 0, to: 138, r: 34, fill: "b", color: "b" } }] },
      { say: { vi: "Hai góc tại A và B là hai góc trong không kề với nó (đối diện với C).", en: "The angles marked at A and B are the interior angles opposite C." }, show: [{ arc: { at: [2.14, 4.02], from: 258, to: 318, r: 34, fill: "c", color: "c" } }, { arc: { at: [1.5, 1], from: 0, to: 78, r: 34, fill: "c", color: "c" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.2", at: 2, page: 112,
    title: { vi: "Ví dụ mẫu 5.2: tìm x và y", en: "Worked example 5.2: work out x and y" },
    graph: { x: [0, 9], y: [0.2, 6], plain: true, equal: true, h: 350 },
    steps: [
      { say: { vi: "Hình của đề bài: A, D, C thẳng hàng; biết các góc 40°, 45° và 105°.", en: "The diagram of the question: A, D and C are on a straight line; the angles 40°, 45° and 105° are known." }, show: [{ curve: { pts: [[0.39, 0.71], [8.21, 3.87]] } }, { poly: { pts: [[1.6, 1.2], [4.22, 5.23], [6.73, 3.27]], open: true } }, { curve: { pts: [[4.22, 5.23], [4.57, 2.4]] } }, { note: { at: [1.85, 0.85], text: "A" } }, { note: { at: [4.22, 5.55], text: "B" } }, { note: { at: [6.95, 2.95], text: "C" } }, { note: { at: [4.8, 2.05], text: "D" } }, { arc: { at: [4.22, 5.23], from: 237, to: 277, r: 42, label: "40°" } }, { arc: { at: [4.22, 5.23], from: 277, to: 322, r: 42, label: "45°" } }, { arc: { at: [4.57, 2.4], from: 97, to: 202, r: 20, label: "105°" } }, { arc: { at: [1.6, 1.2], from: 57, to: 202, r: 18, label: "x°" } }, { arc: { at: [6.73, 3.27], from: 22, to: 142, r: 18, label: "y°" } }] },
      { say: { vi: "x là góc ngoài của tam giác ABD nên bằng tổng hai góc trong không kề với nó.", en: "x is an exterior angle of triangle ABD, so it is the sum of the two interior opposite angles." }, show: [{ poly: { pts: [[1.6, 1.2], [4.22, 5.23], [4.57, 2.4]], fill: "c", color: "c" } }, { calc: "x = 40 + 105 = 145°" }] },
      { say: { vi: "y là góc ngoài của tam giác BCD. Cần biết góc BDC trước.", en: "y is an exterior angle of triangle BCD. We need angle BDC first." }, show: [{ poly: { pts: [[4.22, 5.23], [6.73, 3.27], [4.57, 2.4]], fill: "b", color: "b" } }] },
      { say: { vi: "Các góc trên một đường thẳng có tổng 180° nên góc BDC = 180° − 105° = 75°.", en: "Angles on a straight line add up to 180°, so angle BDC = 180° − 105° = 75°." }, show: [{ arc: { at: [4.57, 2.4], from: 22, to: 97, r: 34, fill: "b", color: "b", label: "75°" } }, { calc: "BDC = 180° − 105° = 75°" }] },
      { say: { vi: "Vậy y bằng tổng hai góc trong không kề với nó của tam giác BCD.", en: "So y is the sum of the two interior opposite angles of triangle BCD." }, show: [{ calc: "y = 75 + 45 = 120°" }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.2", at: 3, page: 111,
    title: { vi: "Vì sao góc ngoài bằng tổng hai góc trong không kề?", en: "Why the exterior angle equals the sum of the two interior opposite angles" },
    graph: { x: [0, 10], y: [0, 5.2], plain: true, equal: true, h: 290 },
    steps: [
      { say: { vi: "Tam giác ABC có ba góc a, b, c; góc ngoài tại C là d.", en: "Triangle ABC has angles a, b and c; the exterior angle at C is d." }, show: [{ poly: { pts: [[2.14, 4.02], [1.5, 1], [5.5, 1]] } }, { curve: { pts: [[5.5, 1], [8.6, 1]] } }, { note: { at: [2.05, 4.4], text: "A" } }, { note: { at: [1.25, 0.65], text: "B" } }, { note: { at: [5.5, 0.6], text: "C" } }, { note: { at: [8.6, 0.6], text: "X" } }, { arc: { at: [2.14, 4.02], from: 258, to: 318, r: 38, fill: "c", color: "c", label: "a" } }, { arc: { at: [1.5, 1], from: 0, to: 78, r: 38, fill: "c", color: "c", label: "b" } }, { arc: { at: [5.5, 1], from: 138, to: 180, r: 46, fill: "d", color: "d", label: "c" } }, { arc: { at: [5.5, 1], from: 0, to: 138, r: 38, fill: "b", color: "b", label: "d" } }] },
      { say: { vi: "Tổng ba góc của tam giác bằng 180°, nên a + b = 180° − c.", en: "The sum of the angles in a triangle is 180°, so a + b = 180° − c." }, show: [{ calc: "a + b + c = 180°" }, { calc: "a + b = 180° − c" }] },
      { say: { vi: "d và c nằm trên một đường thẳng nên cũng có tổng 180°, do đó d = 180° − c.", en: "d and c are angles on a straight line, so they also add up to 180°: d = 180° − c." }, show: [{ seg: { from: [1.5, 1], to: [8.6, 1] } }, { calc: "d + c = 180°" }, { calc: "d = 180° − c" }] },
      { say: { vi: "So sánh hai kết quả: góc ngoài của tam giác bằng tổng hai góc trong không kề với nó. Điều này đúng với mọi tam giác.", en: "Compare the two results: the exterior angle of a triangle equals the sum of the two interior opposite angles. This is true for any triangle." }, show: [{ calc: "d = a + b" }] }
    ]
  },
  // ---- 5.3 Constructions ----
  {
    book: "8", unit: 5, sec: "5.3", at: 0, page: 116,
    title: { vi: "Dựng tam giác ASA: 60°, 8 cm, 50°", en: "Constructing an ASA triangle: 60°, 8 cm, 50°" },
    graph: { x: [-1, 9.4], y: [-1.1, 7.4], plain: true, equal: true, h: 430 },
    steps: [
      { say: { vi: "Biết hai góc và cạnh xen giữa (ASA). Bước 1: vẽ cạnh AB dài 8 cm.", en: "Two angles and the side between them are known (ASA). Step 1: draw the side AB, 8 cm long." }, show: [{ curve: { pts: [[0, 0], [8, 0]] } }, { note: { at: [-0.35, -0.35], text: "A" } }, { note: { at: [8.35, -0.35], text: "B" } }, { note: { at: [4, -0.5], text: "8 cm" } }] },
      { say: { vi: "Vẽ góc 60° tại đầu A.", en: "Draw an angle of 60° at the end A." }, show: [{ seg: { from: [0, 0], to: [3.9, 6.75] } }, { arc: { at: [0, 0], from: 0, to: 60, r: 28, label: "60°" } }] },
      { say: { vi: "Bước 2: vẽ góc 50° tại đầu B.", en: "Step 2: draw the angle of 50° at the other end, B." }, show: [{ seg: { from: [8, 0], to: [2.6, 6.43] } }, { arc: { at: [8, 0], from: 130, to: 180, r: 28, label: "50°" } }] },
      { say: { vi: "Chỗ hai đường cắt nhau là đỉnh thứ ba C.", en: "Where the two lines cross is the third vertex, C." }, show: [{ mark: { at: [3.26, 5.65], label: "C" } }] },
      { say: { vi: "Tam giác ABC đã dựng xong.", en: "The triangle ABC is complete." }, show: [{ poly: { pts: [[0, 0], [8, 0], [3.26, 5.65]], fill: "c" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.3", at: 1, page: 116,
    title: { vi: "Dựng tam giác SAS: 10 cm, 42°, 12 cm", en: "Constructing an SAS triangle: 10 cm, 42°, 12 cm" },
    graph: { x: [-1, 13.4], y: [-1.6, 8.2], plain: true, equal: true, h: 360 },
    steps: [
      { say: { vi: "Biết hai cạnh và góc xen giữa (SAS). Bước 1: vẽ góc 42° trước.", en: "Two sides and the angle between them are known (SAS). Step 1: draw the angle of 42° first." }, show: [{ curve: { pts: [[0, 0], [13.2, 0]] } }, { curve: { pts: [[0, 0], [8.32, 7.49]] } }, { arc: { at: [0, 0], from: 0, to: 42, r: 34, label: "42°" } }, { note: { at: [-0.45, -0.4], text: "A" } }] },
      { say: { vi: "Bước 2: mở compa 12 cm, đặt mũi nhọn ở A và vẽ một cung để đánh dấu B.", en: "Step 2: open the compasses to 12 cm, put the point on A and draw an arc to mark B." }, show: [{ curve: { pts: [[11.95, -1.05], [11.99, -0.52], [12, 0], [11.99, 0.52], [11.95, 1.05]], color: "d" } }, { note: { at: [12.55, -0.6], text: "B" } }, { note: { at: [6, -0.65], text: "12 cm" } }] },
      { say: { vi: "Đánh dấu C theo cách tương tự với compa mở 10 cm.", en: "Mark C in a similar way with the compasses open to 10 cm." }, show: [{ curve: { pts: [[7.99, 6.02], [7.72, 6.36], [7.43, 6.69], [7.13, 7.01], [6.82, 7.31]], color: "d" } }, { note: { at: [6.6, 6.5], text: "C" } }, { note: { at: [2.9, 3.75], text: "10 cm" } }] },
      { say: { vi: "Vẽ cạnh BC. Tam giác đã dựng xong.", en: "Draw the side BC. The triangle is complete." }, show: [{ poly: { pts: [[0, 0], [12, 0], [7.43, 6.69]], fill: "c" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.3", at: 2, page: 117,
    title: { vi: "Dựng tam giác SSS: 5 cm, 4.5 cm, 4 cm", en: "Constructing an SSS triangle: 5 cm, 4.5 cm, 4 cm" },
    graph: { x: [-0.7, 5.7], y: [-0.7, 4.4], plain: true, equal: true, h: 420 },
    steps: [
      { say: { vi: "Biết ba cạnh, không biết góc nào (SSS). Bước 1: vẽ một cạnh, AB = 5 cm.", en: "Three sides are known but no angles (SSS). Step 1: draw one side, AB = 5 cm." }, show: [{ curve: { pts: [[0, 0], [5, 0]] } }, { note: { at: [-0.25, -0.25], text: "A" } }, { note: { at: [5.25, -0.25], text: "B" } }, { note: { at: [2.5, -0.3], text: "5 cm" } }] },
      { say: { vi: "Mở compa bằng cạnh thứ hai, 4.5 cm. Đặt mũi nhọn ở A và vẽ một cung.", en: "Open the compasses to the length of a second side, 4.5 cm. Put the point on A and draw an arc." }, show: [{ curve: { pts: [[3.64, 2.65], [3.5, 2.83], [3.34, 3.01], [3.18, 3.18], [3.01, 3.34], [2.83, 3.5], [2.65, 3.64], [2.45, 3.77], [2.25, 3.9], [2.04, 4.01]], color: "d" } }, { arrow: { from: [0, 0], to: [2.2, 3.85], dash: true, color: "d", label: "4.5 cm" } }] },
      { say: { vi: "Bước 2: mở compa bằng cạnh còn lại, 4 cm. Đặt mũi nhọn ở B và vẽ cung thứ hai.", en: "Step 2: open the compasses to the length of the other side, 4 cm. Put the point on B and draw another arc." }, show: [{ curve: { pts: [[3.76, 3.8], [3.57, 3.73], [3.37, 3.65], [3.18, 3.56], [3, 3.46], [2.82, 3.35], [2.65, 3.24], [2.48, 3.11], [2.32, 2.97], [2.17, 2.83]], color: "b" } }, { arrow: { from: [5, 0], to: [3.7, 3.72], dash: true, color: "b", label: "4 cm" } }] },
      { say: { vi: "Chỗ hai cung cắt nhau là đỉnh thứ ba C.", en: "Where the arcs cross is the third vertex, C." }, show: [{ mark: { at: [2.93, 3.42] } }, { note: { at: [2.93, 3.98], text: "C", color: "b" } }] },
      { say: { vi: "Vẽ hai cạnh còn lại AC và BC.", en: "Draw the other two sides, AC and BC." }, show: [{ poly: { pts: [[0, 0], [5, 0], [2.93, 3.42]], fill: "c" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.3", at: 3, page: 118,
    title: { vi: "Dựng tam giác vuông RHS: cạnh 7 cm, cạnh huyền 9 cm", en: "Constructing an RHS triangle: side 7 cm, hypotenuse 9 cm" },
    graph: { x: [-1.3, 8.3], y: [-1, 7.1], plain: true, equal: true, h: 440 },
    steps: [
      { say: { vi: "Biết một góc vuông, cạnh huyền và một cạnh khác (RHS). Bước 1: vẽ cạnh AB = 7 cm.", en: "A right angle, the hypotenuse and one other side are known (RHS). Step 1: draw the side AB = 7 cm." }, show: [{ curve: { pts: [[0, 0], [7, 0]] } }, { note: { at: [-0.35, -0.4], text: "A" } }, { note: { at: [7.35, -0.4], text: "B" } }, { note: { at: [3.5, -0.45], text: "7 cm" } }] },
      { say: { vi: "Vẽ góc vuông tại đầu A.", en: "Draw a right angle at the end A." }, show: [{ curve: { pts: [[0, 0], [0, 6.8]] } }, { arc: { at: [0, 0], from: 0, to: 90, r: 22 } }] },
      { say: { vi: "Bước 2: mở compa bằng cạnh huyền 9 cm, đặt mũi nhọn ở B và vẽ một cung cắt đường vuông góc tại C.", en: "Step 2: open the compasses to the hypotenuse, 9 cm, put the point on B and draw an arc that crosses the upright line at C." }, show: [{ curve: { pts: [[0.98, 6.69], [0.72, 6.45], [0.47, 6.2], [0.23, 5.93], [0.01, 5.66], [-0.21, 5.38], [-0.42, 5.1], [-0.61, 4.8], [-0.79, 4.5]], color: "d" } }, { mark: { at: [0, 5.66], label: "C", left: true } }] },
      { say: { vi: "Vẽ cạnh thứ ba BC: đó là cạnh huyền, cạnh đối diện với góc vuông.", en: "Draw the third side BC: it is the hypotenuse, the side opposite the right angle." }, show: [{ poly: { pts: [[0, 0], [7, 0], [0, 5.66]], fill: "c" } }, { note: { at: [3.85, 3.2], text: "9 cm", anchor: "start" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.3", at: 4, page: 118,
    title: { vi: "Dựng đường trung trực của đoạn thẳng AB", en: "Constructing the perpendicular bisector of a line segment AB" },
    graph: { x: [-1.6, 5.6], y: [-3.7, 3.7], plain: true, equal: true, h: 440 },
    steps: [
      { say: { vi: "Vẽ đoạn thẳng AB. Mở compa gần bằng độ dài đoạn thẳng (không cần đo chính xác).", en: "Draw the line segment AB. Open the compasses to about the same length as the line (you do not need to measure this exactly)." }, show: [{ curve: { pts: [[0, 0], [4, 0]] } }, { note: { at: [-0.3, 0], text: "A" } }, { note: { at: [4.3, 0], text: "B" } }] },
      { say: { vi: "Bước 1: đặt mũi nhọn ở A, vẽ hai cung ở hai phía của đoạn thẳng.", en: "Step 1: with the point on A, draw arcs on both sides of the line." }, show: [{ curve: { pts: [[2.49, 2.32], [2.33, 2.47], [2.17, 2.62], [2, 2.75], [1.82, 2.87], [1.63, 2.98], [1.44, 3.08]], color: "d" } }, { curve: { pts: [[1.44, -3.08], [1.63, -2.98], [1.82, -2.87], [2, -2.75], [2.17, -2.62], [2.33, -2.47], [2.49, -2.32]], color: "d" } }] },
      { say: { vi: "Bước 2: làm y như thế ở đầu B. Không thay đổi độ mở của compa.", en: "Step 2: do the same thing at the other end, B. Do not change the angle between the arms of the compasses." }, show: [{ curve: { pts: [[2.56, 3.08], [2.37, 2.98], [2.18, 2.87], [2, 2.75], [1.83, 2.62], [1.67, 2.47], [1.51, 2.32]], color: "b" } }, { curve: { pts: [[1.51, -2.32], [1.67, -2.47], [1.83, -2.62], [2, -2.75], [2.18, -2.87], [2.37, -2.98], [2.56, -3.08]], color: "b" } }] },
      { say: { vi: "Kẻ đường thẳng qua hai chỗ các cung cắt nhau.", en: "Draw a line through the two points where the arcs cross." }, show: [{ seg: { from: [2, -3.5], to: [2, 3.5] } }] },
      { say: { vi: "Đó là đường trung trực của AB: nó đi qua trung điểm của AB và vuông góc với AB.", en: "This is the perpendicular bisector of AB: it goes through the mid-point of AB and is perpendicular to it." }, show: [{ arc: { at: [2, 0], from: 0, to: 90, r: 20 } }, { point: { at: [2, 0], color: "b" } }] }
    ]
  },
  {
    book: "8", unit: 5, sec: "5.3", at: 4, page: 119,
    title: { vi: "Dựng tia phân giác của một góc", en: "Constructing the bisector of an angle" },
    graph: { x: [-0.5, 5.5], y: [-0.7, 4.6], plain: true, equal: true, h: 420 },
    steps: [
      { say: { vi: "Cho một góc. Tia phân giác là đường chia góc thành hai phần bằng nhau.", en: "Here is an angle. Its bisector is a line that divides the angle into two equal parts." }, show: [{ curve: { pts: [[0, 0], [5.2, 0]] } }, { curve: { pts: [[0, 0], [1.72, 4.27]] } }] },
      { say: { vi: "Bước 1: mở compa vài xăng-ti-mét (không cần đo). Đặt mũi nhọn ở đỉnh góc, vẽ hai cung cắt hai cạnh của góc.", en: "Step 1: open the compasses to a few centimetres (no need to measure). Put the point on the angle and draw arcs that cross each of the lines." }, show: [{ curve: { pts: [[2.37, -0.38], [2.39, -0.19], [2.4, 0], [2.39, 0.19], [2.37, 0.38]], color: "d" } }, { curve: { pts: [[1.24, 2.06], [1.07, 2.15], [0.9, 2.23], [0.72, 2.29], [0.54, 2.34]], color: "d" } }] },
      { say: { vi: "Bước 2: đặt mũi nhọn lần lượt ở hai chỗ cắt ấy và vẽ hai cung ở giữa hai cạnh. Không thay đổi độ mở của compa.", en: "Step 2: put the compass point on each of the crosses and draw an arc between the two lines. Do not change the angle between the arms of the compasses." }, show: [{ point: { at: [2.4, 0], color: "d" } }, { point: { at: [0.9, 2.23], color: "d" } }, { curve: { pts: [[3.51, 1.9], [3.35, 1.99], [3.18, 2.06], [3, 2.12], [2.82, 2.16], [2.64, 2.19]], color: "b" } }, { curve: { pts: [[3.02, 1.64], [3.06, 1.82], [3.09, 2], [3.1, 2.18], [3.1, 2.37], [3.08, 2.55]], color: "b" } }] },
      { say: { vi: "Kẻ đường thẳng từ đỉnh góc qua chỗ hai cung cắt nhau.", en: "Draw a line through the angle and the last cross." }, show: [{ seg: { from: [0, 0], to: [4.15, 2.8] } }] },
      { say: { vi: "Đó là tia phân giác của góc: hai góc được đánh dấu bằng nhau. Đừng tẩy các nét dựng.", en: "This is the bisector of the angle: the two marked angles are equal. Do not rub out your construction lines." }, show: [{ arc: { at: [0, 0], from: 0, to: 34, r: 44, fill: "c", color: "c" } }, { arc: { at: [0, 0], from: 34, to: 68, r: 44, fill: "c", color: "c" } }] }
    ]
  }
);
