// 📖 Book figures of Unit 15 "Distance, area and volume" (Learner's Book 8, pages 331–351), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 15.1 Converting between miles and kilometres ----
  {
    book: "8", unit: 15, sec: "15.1", at: 0, page: 332,
    title: { vi: "Một dặm và một ki-lô-mét", en: "One mile and one kilometre" },
    graph: { x: [-0.5, 10.8], y: [0.2, 2.8], plain: true, h: 170 },
    steps: [
      { say: { vi: "Đường màu xanh biểu diễn quãng đường 1 dặm.", en: "The teal line represents a distance of 1 mile." }, show: [{ seg: { from: [0, 2], to: [8, 2], color: "c" } }, { note: { at: [8.25, 2], text: "1 mile", color: "c", anchor: "start" } }] },
      { say: { vi: "Chia đường đó thành 8 phần bằng nhau.", en: "Divide that line into 8 equal parts." }, show: [{ seg: { from: [0, 1.7], to: [0, 2.3], dash: true, color: "c" } }, { seg: { from: [1, 1.7], to: [1, 2.3], dash: true, color: "c" } }, { seg: { from: [2, 1.7], to: [2, 2.3], dash: true, color: "c" } }, { seg: { from: [3, 1.7], to: [3, 2.3], dash: true, color: "c" } }, { seg: { from: [4, 1.7], to: [4, 2.3], dash: true, color: "c" } }, { seg: { from: [5, 1.7], to: [5, 2.3], dash: true, color: "c" } }, { seg: { from: [6, 1.7], to: [6, 2.3], dash: true, color: "c" } }, { seg: { from: [7, 1.7], to: [7, 2.3], dash: true, color: "c" } }, { seg: { from: [8, 1.7], to: [8, 2.3], dash: true, color: "c" } }] },
      { say: { vi: "Đường màu đỏ là 1 ki-lô-mét: nó chỉ dài bằng 5 phần. Ki-lô-mét ngắn hơn dặm.", en: "The red line is 1 kilometre: it is only 5 of the parts long. A kilometre is shorter than a mile." }, show: [{ seg: { from: [0, 1], to: [5, 1] } }, { note: { at: [5.25, 1], text: "1 km", color: "b", anchor: "start" } }, { calc: "1 km ≈ 5/8 mile" }] },
      { say: { vi: "Vì vậy đổi km sang dặm thì nhân với 5/8, đổi dặm sang km thì nhân với 8/5.", en: "So to convert kilometres to miles multiply by 5/8, and to convert miles to kilometres multiply by 8/5." }, show: [{ calc: "km → miles:  × 5/8" }, { calc: "miles → km:  × 8/5" }] }
    ]
  },
  {
    book: "8", unit: 15, sec: "15.1", at: 1, page: 332,
    title: { vi: "Ví dụ mẫu 15.1: đổi giữa dặm và ki-lô-mét", en: "Worked example 15.1: converting between miles and kilometres" },
    steps: [
      { say: { vi: "a) 20 dặm hay 20 km lớn hơn? 1 dặm dài hơn 1 km, nên 20 dặm lớn hơn 20 km.", en: "a) Which is greater, 20 miles or 20 km? 1 mile is greater than 1 km, so 20 miles is greater than 20 km." }, show: [{ calc: "20 miles > 20 km" }] },
      { say: { vi: "b) Đổi 72 km sang dặm: nhân với 5/8, tức là chia cho 8 trước rồi nhân với 5.", en: "b) Convert 72 km into miles: multiply by 5/8, so first divide by 8, then multiply by 5." }, show: [{ calc: "72 ÷ 8 = 9" }, { calc: "9 × 5 = 45 miles" }] },
      { say: { vi: "c) Đổi 50 dặm sang km: nhân với 8/5, tức là chia cho 5 trước rồi nhân với 8.", en: "c) Convert 50 miles into kilometres: multiply by 8/5, so first divide by 5, then multiply by 8." }, show: [{ calc: "50 ÷ 5 = 10" }, { calc: "10 × 8 = 80 km" }] },
      { say: { vi: "d) 200 km hay 120 dặm xa hơn? Đổi 200 km sang dặm để hai số cùng đơn vị.", en: "d) Which is further, 200 km or 120 miles? Convert 200 km into miles so the units are the same." }, show: [{ calc: "200 ÷ 8 = 25" }, { calc: "25 × 5 = 125 miles" }] },
      { say: { vi: "125 dặm lớn hơn 120 dặm, nên 200 km xa hơn.", en: "125 miles is greater than 120 miles, so 200 km is further." }, show: [{ calc: "125 > 120   →   200 is further" }] }
    ]
  },
  // ---- 15.2 The area of a parallelogram and a trapezium ----
  {
    book: "8", unit: 15, sec: "15.2", at: 1, page: 336,
    title: { vi: "Cắt ghép hình bình hành thành hình chữ nhật", en: "Turning a parallelogram into a rectangle" },
    graph: { x: [-0.6, 6.4], y: [-1.1, 2.6], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Nhìn hình bình hành này.", en: "Look at this parallelogram." }, show: [{ poly: { pts: [[0, 0], [4, 0], [5.2, 2], [1.2, 2]], fill: "c", color: "c" } }] },
      { say: { vi: "Tưởng tượng cắt một tam giác ở đầu bên trái.", en: "Imagine you cut off a triangle from the left end." }, show: [{ seg: { from: [1.2, 0], to: [1.2, 2], dash: true } }, { note: { at: [1.45, 1], text: "h", color: "b" } }] },
      { say: { vi: "Chuyển tam giác đó sang đầu bên phải.", en: "Move that triangle to the right end." }, show: [{ arrow: { from: [0.6, -0.15], to: [4.6, -0.15], bend: -40 } }, { poly: { pts: [[4, 0], [5.2, 0], [5.2, 2]], fill: "b", color: "b" } }] },
      { say: { vi: "Ta được một hình chữ nhật có cùng đáy và cùng chiều cao vuông góc, nên diện tích bằng nhau.", en: "You have made a rectangle with the same base and the same perpendicular height, so the areas are equal." }, show: [{ rect: { from: [1.2, 0], to: [5.2, 2], color: "d" } }, { note: { at: [3.2, 0.25], text: "b", color: "d" } }, { calc: "Area = base × height" }, { calc: "A = bh" }] }
    ]
  },
  {
    book: "8", unit: 15, sec: "15.2", at: 3, page: 336,
    title: { vi: "Hai hình thang ghép thành hình bình hành", en: "Two trapezia make a parallelogram" },
    graph: { x: [-0.5, 8.7], y: [-1.15, 2.2], plain: true, equal: true, h: 230 },
    steps: [
      { say: { vi: "Hình thang có hai cạnh song song dài a và b, chiều cao vuông góc là h.", en: "This trapezium has parallel sides of lengths a and b, and perpendicular height h." }, show: [{ poly: { pts: [[0, 0], [5, 0], [3.2, 1.3], [0.7, 1.3]], fill: "c", color: "c" } }, { note: { at: [1.95, 1.6], text: "a", color: "c" } }, { note: { at: [2.5, -0.3], text: "b", color: "c" } }, { seg: { from: [1.5, 0], to: [1.5, 1.3], dash: true } }, { note: { at: [1.75, 0.6], text: "h", color: "b" } }] },
      { say: { vi: "Lấy thêm một hình thang giống hệt, xoay ngược lại rồi ghép vào: được một hình bình hành.", en: "Take a second identical trapezium, turn it round and fit it on: together they make a parallelogram." }, show: [{ poly: { pts: [[5, 0], [7.5, 0], [8.2, 1.3], [3.2, 1.3]], fill: "b", color: "b" } }] },
      { say: { vi: "Hình bình hành này có đáy (a + b) và chiều cao h.", en: "This parallelogram has a base length of (a + b) and a height h." }, show: [{ seg: { from: [0, -0.6], to: [7.5, -0.6], color: "d" } }, { note: { at: [3.75, -0.95], text: "a + b", color: "d" } }, { calc: "(a + b) × h" }] },
      { say: { vi: "Một hình thang bằng nửa hình bình hành, nên diện tích hình thang là một nửa.", en: "One trapezium is half of the parallelogram, so its area is half as much." }, show: [{ calc: "A = ½ × (a + b) × h" }] }
    ]
  },
  {
    book: "8", unit: 15, sec: "15.2", at: 2, page: 337,
    title: { vi: "Ví dụ mẫu 15.2: diện tích hình bình hành và hình thang", en: "Worked example 15.2: the area of a parallelogram and a trapezium" },
    graph: { x: [-0.5, 13.5], y: [-1.1, 3.5], plain: true, equal: true, h: 200 },
    steps: [
      { say: { vi: "a) Hình bình hành có đáy 7 cm và chiều cao 5 cm.", en: "a) The parallelogram has base 7 cm and height 5 cm." }, show: [{ poly: { pts: [[0, 0], [3.5, 0], [4.5, 2.5], [1, 2.5]], fill: "b", color: "b" } }, { seg: { from: [1.5, 0], to: [1.5, 2.5], dash: true } }, { note: { at: [2.4, 1.25], text: "5 cm", color: "b" } }, { note: { at: [1.75, -0.55], text: "7 cm", color: "b" } }] },
      { say: { vi: "Viết công thức, thay b và h vào rồi tính. Nhớ ghi đơn vị cm².", en: "Write the formula, substitute b and h, then work it out. Remember the units, cm²." }, show: [{ calc: "A = bh = 7 × 5" }, { calc: "= 35 cm²" }] },
      { say: { vi: "b) Hình thang có hai cạnh song song 12 mm và 18 mm, chiều cao 8 mm.", en: "b) The trapezium has parallel sides 12 mm and 18 mm, and height 8 mm." }, show: [{ poly: { pts: [[7, 0], [12.4, 0], [11.5, 2.4], [7.9, 2.4]], fill: "c", color: "c" } }, { seg: { from: [9.2, 0], to: [9.2, 2.4], dash: true } }, { note: { at: [10.2, 1.2], text: "8 mm", color: "c" } }, { note: { at: [9.7, 2.9], text: "12 mm", color: "c" } }, { note: { at: [9.7, -0.55], text: "18 mm", color: "c" } }] },
      { say: { vi: "Viết công thức rồi thay a, b và h.", en: "Write the formula, then substitute the values of a, b and h." }, show: [{ calc: "A = ½ × (a + b) × h" }, { calc: "= ½ × (12 + 18) × 8" }] },
      { say: { vi: "Tính 12 + 18 = 30 trước, rồi lấy một nửa của 30 là 15.", en: "Work out 12 + 18 = 30 first, then half of 30 is 15." }, show: [{ calc: "= ½ × 30 × 8" }, { calc: "= 15 × 8" }] },
      { say: { vi: "Cuối cùng 15 × 8 = 120. Đơn vị là mm².", en: "Finally 15 × 8 = 120. The units are mm²." }, show: [{ calc: "= 120 mm²" }] }
    ]
  },
  // ---- 15.3 Calculating the volume of triangular prisms ----
  {
    book: "8", unit: 15, sec: "15.3", at: 1, page: 341,
    title: { vi: "Lăng trụ và mặt cắt ngang", en: "Prisms and their cross-section" },
    graph: { x: [-0.7, 9], y: [-0.7, 3.5], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Hình hộp chữ nhật là một lăng trụ: suốt chiều dài l nó có cùng một hình 2D.", en: "A cuboid is a prism: it has the same 2D shape all the way along its length l." }, show: [{ poly: { pts: [[0, 0], [1.2, 0], [1.2, 2], [0, 2]], color: "c" } }, { poly: { pts: [[0, 2], [2.2, 3.1], [3.4, 3.1], [1.2, 2]], color: "c" } }, { poly: { pts: [[1.2, 0], [3.4, 1.1], [3.4, 3.1], [1.2, 2]], color: "c" } }, { poly: { pts: [[0, 0], [2.2, 1.1], [3.4, 1.1]], open: true, dash: true, color: "c" } }, { seg: { from: [2.2, 1.1], to: [2.2, 3.1], dash: true, color: "c" } }, { note: { at: [0.6, -0.3], text: "b", color: "c" } }, { note: { at: [-0.25, 1], text: "h", color: "c" } }, { note: { at: [2.55, 0.3], text: "l", color: "c" } }] },
      { say: { vi: "Hình 2D đó gọi là mặt cắt ngang. Ở đây nó là hình chữ nhật có diện tích b × h.", en: "That 2D shape is called the cross-section. Here it is a rectangle with area b × h." }, show: [{ rect: { from: [0, 0], to: [1.2, 2], fill: "b", solid: true, color: "b" } }, { calc: "b × h" }] },
      { say: { vi: "Nhân diện tích này với chiều dài l thì được thể tích hình hộp.", en: "Multiply this area by the length l to get the volume of the cuboid." }, show: [{ calc: "b × h × l" }] },
      { say: { vi: "Lăng trụ tam giác cũng vậy, chỉ khác là mặt cắt ngang của nó là một tam giác.", en: "A triangular prism works the same way, but its cross-section is a triangle." }, show: [{ poly: { pts: [[5, 0], [6.2, 0], [5, 2]], fill: "b", color: "b" } }, { poly: { pts: [[5, 2], [7.2, 3.1], [8.4, 1.1], [6.2, 0]], open: true, color: "c" } }, { poly: { pts: [[5, 0], [7.2, 1.1], [8.4, 1.1]], open: true, dash: true, color: "c" } }, { seg: { from: [7.2, 1.1], to: [7.2, 3.1], dash: true, color: "c" } }, { note: { at: [5.6, -0.3], text: "b", color: "c" } }, { note: { at: [4.75, 1], text: "h", color: "c" } }, { note: { at: [7.55, 0.3], text: "l", color: "c" } }] },
      { say: { vi: "Công thức chung cho mọi lăng trụ: thể tích = diện tích mặt cắt ngang × chiều dài.", en: "The formula for any prism: volume = area of cross-section × length." }, show: [{ calc: "= area of cross-section × length" }] }
    ]
  },
  {
    book: "8", unit: 15, sec: "15.3", at: 2, page: 342,
    title: { vi: "Ví dụ mẫu 15.3: thể tích lăng trụ tam giác", en: "Worked example 15.3: the volume of a triangular prism" },
    graph: { x: [-1.4, 6.4], y: [-0.8, 4.2], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Lăng trụ tam giác: tam giác có đáy 4 cm, chiều cao 6 cm; lăng trụ dài 15 cm.", en: "A triangular prism: the triangle has base 4 cm and height 6 cm; the prism is 15 cm long." }, show: [{ poly: { pts: [[0, 0], [1.6, 0], [0, 2.4]], fill: "b", color: "b" } }, { poly: { pts: [[0, 2.4], [3.6, 3.9], [5.2, 1.5], [1.6, 0]], open: true, color: "c" } }, { poly: { pts: [[0, 0], [3.6, 1.5], [5.2, 1.5]], open: true, dash: true, color: "c" } }, { seg: { from: [3.6, 1.5], to: [3.6, 3.9], dash: true, color: "c" } }, { note: { at: [-0.6, 1.2], text: "6 cm", color: "b" } }, { note: { at: [0.8, -0.4], text: "4 cm", color: "b" } }, { note: { at: [3.95, 0.45], text: "15 cm", color: "c" } }] },
      { say: { vi: "Trước hết tính diện tích mặt cắt ngang hình tam giác.", en: "First, work out the area of the triangular cross-section." }, show: [{ calc: "area = ½ × b × h" }, { calc: "= ½ × 4 × 6" }] },
      { say: { vi: "Các độ dài đều tính bằng cm nên diện tích tính bằng cm².", en: "The lengths are all in cm, so the area is in cm²." }, show: [{ calc: "= 12 cm²" }] },
      { say: { vi: "Rồi nhân diện tích mặt cắt ngang với chiều dài.", en: "Then multiply the area of the cross-section by the length." }, show: [{ calc: "volume = area × length" }, { calc: "= 12 × 15" }] },
      { say: { vi: "Diện tích tính bằng cm², chiều dài bằng cm, nên thể tích tính bằng cm³.", en: "The area is in cm² and the length is in cm, so the volume is in cm³." }, show: [{ calc: "= 180 cm³" }] }
    ]
  },
  // ---- 15.4 Calculating the surface area of triangular prisms and pyramids ----
  {
    book: "8", unit: 15, sec: "15.4", at: 0, page: 347,
    title: { vi: "Ví dụ mẫu 15.4a: hình khai triển của lăng trụ tam giác", en: "Worked example 15.4a: the net of a triangular prism" },
    graph: { x: [-1, 18.6], y: [-0.8, 16.8], plain: true, equal: true, h: 430 },
    steps: [
      { say: { vi: "Lăng trụ có đáy là hình chữ nhật A, kích thước 8 cm × 6 cm.", en: "The prism has a rectangular base A, measuring 8 cm by 6 cm." }, show: [{ rect: { from: [5, 4], to: [11, 12], fill: "c", color: "c", label: "A" } }, { note: { at: [8, 5], text: "6 cm", color: "c" } }, { note: { at: [17.3, 8], text: "8 cm", color: "c" } }, { seg: { from: [16.4, 4], to: [16.4, 12], color: "c" } }] },
      { say: { vi: "Hai mặt bên B và C cũng là hình chữ nhật, mỗi mặt 8 cm × 5 cm.", en: "It has two more rectangular faces, B and C, each measuring 8 cm by 5 cm." }, show: [{ rect: { from: [0, 4], to: [5, 12], fill: "d", color: "d", label: "B" } }, { rect: { from: [11, 4], to: [16, 12], fill: "d", color: "d", label: "C" } }, { note: { at: [2.5, 3.2], text: "5 cm", color: "d" } }, { note: { at: [13.5, 3.2], text: "5 cm", color: "d" } }] },
      { say: { vi: "Hai mặt tam giác D và E có đáy 6 cm và chiều cao vuông góc 4 cm.", en: "It has two triangular faces, D and E, each with base 6 cm and perpendicular height 4 cm." }, show: [{ poly: { pts: [[5, 12], [11, 12], [8, 16]], fill: "b", color: "b" } }, { poly: { pts: [[5, 4], [11, 4], [8, 0]], fill: "b", color: "b" } }, { seg: { from: [8, 12], to: [8, 16], dash: true } }, { note: { at: [9.3, 13], text: "4 cm", color: "b" } }, { note: { at: [7.1, 13], text: "D", color: "b" } }, { note: { at: [8, 2.6], text: "E", color: "b" } }] },
      { say: { vi: "Đủ 5 mặt: 3 hình chữ nhật và 2 tam giác. Gấp lại theo các cạnh chung sẽ được lăng trụ.", en: "That is all 5 faces: 3 rectangles and 2 triangles. Folding along the shared edges makes the prism." }, show: [] }
    ]
  },
  {
    book: "8", unit: 15, sec: "15.4", at: 2, page: 347,
    title: { vi: "Ví dụ mẫu 15.4b: diện tích toàn phần của lăng trụ", en: "Worked example 15.4b: the surface area of the prism" },
    graph: { x: [-1, 18.6], y: [-0.8, 16.8], plain: true, equal: true, h: 330 },
    steps: [
      { say: { vi: "Dùng hình khai triển để tính diện tích từng mặt. Mặt A là hình chữ nhật 8 cm × 6 cm.", en: "Use the net to find the area of each face. Face A is a rectangle 8 cm by 6 cm." }, show: [{ rect: { from: [5, 4], to: [11, 12], fill: "c", color: "c", label: "A" } }, { rect: { from: [0, 4], to: [5, 12], color: "d", label: "B" } }, { rect: { from: [11, 4], to: [16, 12], color: "d", label: "C" } }, { poly: { pts: [[5, 12], [11, 12], [8, 16]], color: "b", label: "D" } }, { poly: { pts: [[5, 4], [11, 4], [8, 0]], color: "b", label: "E" } }, { calc: "A = l × w = 8 × 6 = 48 cm²" }] },
      { say: { vi: "Mặt B là hình chữ nhật 8 cm × 5 cm. Mặt C có diện tích bằng B.", en: "Face B is a rectangle 8 cm by 5 cm. C has the same area as B." }, show: [{ rect: { from: [0, 4], to: [5, 12], fill: "d", color: "d" } }, { rect: { from: [11, 4], to: [16, 12], fill: "d", color: "d" } }, { calc: "B = l × w = 8 × 5 = 40 cm²" }] },
      { say: { vi: "Mặt D là tam giác đáy 6 cm, cao 4 cm. Mặt E có diện tích bằng D.", en: "Face D is a triangle with base 6 cm and height 4 cm. E has the same area as D." }, show: [{ poly: { pts: [[5, 12], [11, 12], [8, 16]], fill: "b", color: "b" } }, { poly: { pts: [[5, 4], [11, 4], [8, 0]], fill: "b", color: "b" } }, { calc: "D = ½ bh = ½ × 6 × 4 = 12 cm²" }] },
      { say: { vi: "Cộng tất cả lại. Nhớ có hai mặt 40 cm² và hai mặt 12 cm².", en: "Add the areas together. Remember there are two faces of 40 cm² and two of 12 cm²." }, show: [{ calc: "48 + 40 × 2 + 12 × 2" }, { calc: "= 48 + 80 + 24" }] },
      { say: { vi: "Diện tích toàn phần của lăng trụ là 152 cm².", en: "The surface area of the prism is 152 cm²." }, show: [{ calc: "= 152 cm²" }] }
    ]
  }
);
