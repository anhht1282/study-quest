// 📖 Book figures of Unit 15 "Shapes, area and volume" (Learner's Book 7, pages 310–336), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 15.1 Converting between units for area ----
  {
    book: "7", unit: 15, sec: "15.1", at: 1, page: 312,
    title: { vi: "Hệ số đổi: 1 cm² = 100 mm² và 1 m² = 10 000 cm²", en: "Conversion factors: 1 cm² = 100 mm² and 1 m² = 10 000 cm²" },
    graph: { x: [-1, 21], y: [-2.6, 11.6], plain: true, equal: true, h: 340 },
    steps: [
      { say: { vi: "Hình vuông cạnh 1 cm có diện tích 1 xăng-ti-mét vuông (1 cm²).", en: "A square with a side length of 1 cm has an area of 1 square centimetre (1 cm²)." }, show: [{ rect: { from: [0, 0], to: [10, 10], fill: "f", color: "b" } }, { note: { at: [5, 10.8], text: "Area = 1 cm²", color: "b" } }] },
      { say: { vi: "Chia nó thành các ô vuông cạnh 1 mm. Mỗi cạnh dài 1 cm = 10 mm, nên có 10 ô theo mỗi chiều.", en: "Divide it into squares with side length 1 mm. Each side is 1 cm = 10 mm, so there are 10 small squares each way." }, show: [{ poly: { pts: [[0, 0], [10, 0], [10, 1], [0, 1], [0, 2], [10, 2], [10, 3], [0, 3], [0, 4], [10, 4], [10, 5], [0, 5], [0, 6], [10, 6], [10, 7], [0, 7], [0, 8], [10, 8], [10, 9], [0, 9], [0, 10], [10, 10]], open: true, color: "b" } }, { poly: { pts: [[0, 0], [0, 10], [1, 10], [1, 0], [2, 0], [2, 10], [3, 10], [3, 0], [4, 0], [4, 10], [5, 10], [5, 0], [6, 0], [6, 10], [7, 10], [7, 0], [8, 0], [8, 10], [9, 10], [9, 0], [10, 0], [10, 10]], open: true, color: "b" } }, { note: { at: [5, -1], text: "1 cm = 10 mm" } }, { note: { at: [10.4, 5], text: "10 mm", anchor: "start" } }] },
      { say: { vi: "Đếm được 10 × 10 = 100 ô vuông nhỏ. Vậy 1 cm² = 100 mm².", en: "You get 10 × 10 = 100 of these smaller squares. This shows that 1 cm² = 100 mm²." }, show: [{ calc: "10 × 10 = 100" }, { calc: "1 cm² = 100 mm²" }] },
      { say: { vi: "Làm tương tự với hình vuông cạnh 1 m, diện tích 1 m². Mỗi cạnh dài 1 m = 100 cm. (Hình không đúng tỉ lệ.)", en: "Do the same with the square with a side length of 1 m and area 1 m². Each side is 1 m = 100 cm. (Not to scale.)" }, show: [{ rect: { from: [13, 0], to: [20.5, 7.5], fill: "e", color: "e" } }, { note: { at: [16.75, 8.3], text: "Area = 1 m²", color: "e" } }, { note: { at: [16.75, -1], text: "1 m = 100 cm" } }, { note: { at: [16.75, -2.1], text: "Not to scale", color: "h" } }] },
      { say: { vi: "Chia thành các ô vuông cạnh 1 cm thì được 100 × 100 = 10 000 ô. Vậy 1 m² = 10 000 cm².", en: "Dividing it into squares with side length 1 cm gives 100 × 100 = 10 000 squares. This shows that 1 m² = 10 000 cm²." }, show: [{ calc: "100 × 100 = 10 000" }, { calc: "1 m² = 10 000 cm²" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.1", at: 3, page: 313,
    title: { vi: "Ví dụ mẫu 15.1: chọn đơn vị và đổi cm² sang mm²", en: "Worked example 15.1: choosing units and changing cm² to mm²" },
    steps: [
      { say: { vi: "a) Đo diện tích sân bóng đá bằng đơn vị nào? Chiều dài sân đo bằng mét, nên diện tích đo bằng mét vuông.", en: "a) Which units for the area of a football pitch? You measure its length in metres, so its area is in square metres." }, show: [{ calc: "a  square metres, m²" }] },
      { say: { vi: "b) Một hình có diện tích 5 cm². Đổi sang mm² thì dùng hệ số đổi 1 cm² = 100 mm².", en: "b) A shape has an area of 5 cm². To change to mm², use the conversion factor 1 cm² = 100 mm²." }, show: [{ calc: "1 cm² = 100 mm²" }] },
      { say: { vi: "5 cm² thì gấp năm lần như thế: nhân với 100.", en: "5 cm² is five times as much: multiply by 100." }, show: [{ calc: "1 cm² = 100 mm²" }, { calc: "b  5 × 100 = 500 mm²" }] }
    ]
  },
  // ---- 15.2 Using hectares ----
  {
    book: "7", unit: 15, sec: "15.2", at: 0, page: 316,
    title: { vi: "Một héc-ta: thửa ruộng vuông cạnh 100 m", en: "One hectare: a square field of side 100 metres" },
    graph: { x: [-2, 13], y: [-1.6, 11.4], plain: true, equal: true, h: 320 },
    steps: [
      { say: { vi: "Héc-ta dùng để đo diện tích đất. Một héc-ta là diện tích của thửa ruộng hình vuông cạnh 100 m.", en: "You use hectares to measure areas of land. A hectare is the area of a square field of side 100 metres." }, show: [{ rect: { from: [0, 0], to: [10, 10], fill: "e", color: "e" } }, { note: { at: [5, -0.8], text: "100 m" } }, { note: { at: [10.4, 5], text: "100 m", anchor: "start" } }, { note: { at: [5, 10.7], text: "1 hectare (ha)", color: "e" } }] },
      { say: { vi: "Diện tích hình vuông này là 100 × 100 = 10 000 m². Em cần thuộc phép đổi này.", en: "The area of this square is 100 × 100 = 10 000 m². You need to know this conversion." }, show: [{ calc: "100 × 100 = 10 000" }, { calc: "1 hectare (ha) = 10 000 m²" }] },
      { say: { vi: "Để dễ hình dung: một sân bóng đá rộng khoảng nửa héc-ta.", en: "To picture it: a football pitch is about half a hectare." }, show: [{ poly: { pts: [[0, 0], [10, 0], [10, 5], [0, 5]], fill: "e", color: "e", dash: true, label: "football pitch ≈ half a hectare" } }, { calc: "1 hectare (ha) = 10 000 m²" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.2", at: 2, page: 316,
    title: { vi: "Ví dụ mẫu 15.2: đổi giữa héc-ta và m²", en: "Worked example 15.2: converting between hectares and m²" },
    graph: { x: [0, 12], y: [0, 7], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "a i) Đổi 2.4 ha sang m²: nhân số héc-ta với 10 000.", en: "a i) Change 2.4 ha to m²: multiply the number of hectares by 10 000." }, show: [{ rect: { from: [1.5, 5], to: [4, 6.3], fill: "e", color: "e", label: "ha" } }, { rect: { from: [8, 5], to: [10.5, 6.3], fill: "c", color: "c", label: "m²" } }, { arrow: { from: [4.2, 6], to: [7.8, 6], bend: 18, label: "× 10 000" } }, { calc: "2.4 × 10 000 = 24 000" }, { calc: "2.4 ha = 24 000 m²" }] },
      { say: { vi: "a ii) Đổi 125 000 m² sang héc-ta: chia số mét vuông cho 10 000.", en: "a ii) Change 125 000 m² to hectares: divide the number of square metres by 10 000." }, show: [{ arrow: { from: [7.8, 5.3], to: [4.2, 5.3], bend: 18, label: "÷ 10 000", color: "g" } }, { calc: "125 000 ÷ 10 000 = 12.5" }, { calc: "125 000 m² = 12.5 ha" }] },
      { say: { vi: "b) Mảnh đất hình chữ nhật 850 m × 1.4 km. Trước hết tính diện tích bằng m², nên đổi 1.4 km sang mét.", en: "b) A rectangular piece of land measures 850 m by 1.4 km. First find the area in square metres, so start by changing 1.4 km to metres." }, show: [{ rect: { from: [3, 0.9], to: [9, 3.5], fill: "f", color: "b" } }, { note: { at: [6, 0.45], text: "1.4 km" } }, { note: { at: [9.25, 2.2], text: "850 m", anchor: "start" } }, { calc: "1.4 km = 1400 m" }] },
      { say: { vi: "Rồi tính diện tích mảnh đất. Kết quả này tính bằng mét vuông.", en: "Then work out the area of the land. This answer is in square metres." }, show: [{ note: { at: [6, 2.2], text: "1 190 000 m²", color: "b" } }, { calc: "Area = 850 × 1400" }, { calc: "= 1 190 000 m²" }] },
      { say: { vi: "Chia cho 10 000 để đổi mét vuông sang héc-ta.", en: "Divide by 10 000 to convert square metres to hectares." }, show: [{ calc: "1 190 000 ÷ 10 000 = 119 ha" }] }
    ]
  },
  // ---- 15.3 The area of a triangle ----
  {
    book: "7", unit: 15, sec: "15.3", at: 0, page: 319,
    title: { vi: "Tam giác bằng nửa hình chữ nhật bao quanh nó", en: "A triangle is half of the rectangle that surrounds it" },
    graph: { x: [-0.3, 12.3], y: [-0.8, 3], plain: true, equal: true, h: 190 },
    steps: [
      { say: { vi: "Vẽ hình chữ nhật bao quanh tam giác. Ở đây đường chéo cắt hình chữ nhật thành hai nửa bằng nhau: tam giác là một nửa.", en: "Draw the rectangle that surrounds the triangle. Here the diagonal cuts the rectangle into two equal halves: the triangle is one half." }, show: [{ poly: { pts: [[0, 0], [3, 0], [3, 2], [0, 2]], fill: "e", color: "h", dash: true } }, { poly: { pts: [[0, 0], [0, 2], [3, 0]], fill: "e", solid: true, color: "e" } }, { note: { at: [1.5, 2.5], text: "surrounding rectangle" } }] },
      { say: { vi: "Tam giác này có đỉnh ở giữa. Đường kẻ từ đỉnh xuống đáy chia hình thành hai hình chữ nhật, mỗi hình bị một cạnh của tam giác cắt đôi.", en: "This triangle has its top vertex in the middle. The line from the vertex down to the base makes two rectangles, and a side of the triangle cuts each one in half." }, show: [{ poly: { pts: [[4, 0], [7.4, 0], [7.4, 2], [4, 2]], fill: "e", color: "h", dash: true } }, { poly: { pts: [[4, 0], [5.7, 2], [7.4, 0]], fill: "e", solid: true, color: "e" } }, { seg: { from: [5.7, 0], to: [5.7, 2], color: "a", width: 1.6 } }] },
      { say: { vi: "Đỉnh lệch sang một bên cũng vậy: tam giác luôn bằng nửa hình chữ nhật bao quanh nó.", en: "It is the same when the vertex is to one side: the triangle is always half of the surrounding rectangle." }, show: [{ poly: { pts: [[8.4, 0], [12, 0], [12, 2], [8.4, 2]], fill: "e", color: "h", dash: true } }, { poly: { pts: [[8.4, 0], [8.9, 2], [12, 0]], fill: "e", solid: true, color: "e" } }, { seg: { from: [8.9, 0], to: [8.9, 2], color: "a", width: 1.6 } }] },
      { say: { vi: "Diện tích hình chữ nhật là đáy nhân chiều cao, nên diện tích tam giác là một nửa của đáy nhân chiều cao. Chiều cao phải vuông góc với đáy.", en: "The area of a rectangle is the base multiplied by the height, so the area of a triangle is a half of the base multiplied by the height. The height must be at right angles to the base." }, show: [{ note: { at: [10.2, -0.4], text: "base" } }, { note: { at: [9.1, 0.8], text: "height", anchor: "start" } }, { arc: { at: [8.9, 0], from: 0, to: 90, r: 11, color: "a" } }, { calc: "Area = ½ × base × height" }, { calc: "A = ½bh" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.3", at: 1, page: 319,
    title: { vi: "Ví dụ mẫu 15.3a: diện tích tam giác", en: "Worked example 15.3a: the area of a triangle" },
    graph: { x: [-2.2, 9], y: [-1.4, 6.6], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Tam giác có đáy 8 cm và chiều cao 6 cm. Chiều cao vuông góc với đáy.", en: "The triangle has base 8 cm and height 6 cm. The height is at right angles to the base." }, show: [{ poly: { pts: [[0, 0], [8, 0], [0, 6]], fill: "g", color: "g" } }, { arc: { at: [0, 0], from: 0, to: 90, r: 14, color: "a" } }, { note: { at: [-0.3, 3], text: "6 cm", anchor: "end" } }, { note: { at: [4, -0.7], text: "8 cm" } }] },
      { say: { vi: "Viết công thức, rồi thay giá trị của b và h vào.", en: "Write down the formula. Then substitute the values for b and h." }, show: [{ calc: "A = ½bh = ½ × 8 × 6" }] },
      { say: { vi: "Tính kết quả. Nhớ ghi đơn vị cm².", en: "Work out the answer. Remember to include the units, cm²." }, show: [{ calc: "A = ½bh = ½ × 8 × 6" }, { calc: "= 24 cm²" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.3", at: 3, page: 320,
    title: { vi: "Ví dụ mẫu 15.3b: diện tích hình ghép", en: "Worked example 15.3b: the area of a compound shape" },
    graph: { x: [-1.5, 8.5], y: [-1.4, 7.6], plain: true, equal: true, h: 330 },
    steps: [
      { say: { vi: "Hình ghép này rộng 5 cm; phần dưới cao 3 cm, phần trên cao 4 cm.", en: "This compound shape is 5 cm wide; the lower part is 3 cm high and the upper part is 4 cm high." }, show: [{ poly: { pts: [[0, 0], [5, 0], [5, 3], [3.7, 7], [0, 3]], fill: "d", color: "d" } }, { seg: { from: [5.6, 3], to: [5.6, 7], color: "a", width: 1.4 } }, { seg: { from: [5.6, 0], to: [5.6, 3], color: "a", width: 1.4 } }, { seg: { from: [5.45, 3], to: [5.75, 3], color: "a", width: 1.4 } }, { note: { at: [5.9, 5], text: "4 cm", anchor: "start" } }, { note: { at: [5.9, 1.5], text: "3 cm", anchor: "start" } }, { note: { at: [2.5, -0.7], text: "5 cm" } }] },
      { say: { vi: "Chia hình ghép thành một hình chữ nhật (hình ①) và một tam giác (hình ②).", en: "Divide the compound shape into a rectangle (shape ①) and a triangle (shape ②)." }, show: [{ seg: { from: [0, 3], to: [5, 3], dash: true } }, { note: { at: [2.5, 1.5], text: "①", big: true } }, { note: { at: [2.9, 4.3], text: "②", big: true } }] },
      { say: { vi: "Dùng A = b × h cho hình chữ nhật.", en: "Use A = b × h to work out the area of the rectangle." }, show: [{ rect: { from: [0, 0], to: [5, 3], fill: "d", color: "d" } }, { calc: "Area ① = 5 × 3 = 15 cm²" }] },
      { say: { vi: "Dùng A = ½bh cho tam giác: đáy 5 cm, chiều cao 4 cm.", en: "Use A = ½bh to work out the area of the triangle: base 5 cm, height 4 cm." }, show: [{ poly: { pts: [[0, 3], [5, 3], [3.7, 7]], fill: "f", color: "b" } }, { calc: "Area ② = ½ × 5 × 4 = 10 cm²" }] },
      { say: { vi: "Cộng diện tích hình ① và hình ② để được diện tích cả hình.", en: "Add the areas of shapes ① and ② to give the total area." }, show: [{ calc: "Area ① = 15 cm²" }, { calc: "Area ② = 10 cm²" }, { calc: "Total = 15 + 10 = 25 cm²" }] }
    ]
  },
  // ---- 15.4 Calculating the volume of cubes and cuboids ----
  {
    book: "7", unit: 15, sec: "15.4", at: 0, page: 324,
    title: { vi: "Chia hình hộp chữ nhật 4 cm × 3 cm × 2 cm thành các khối 1 cm³", en: "Dividing a 4 cm by 3 cm by 2 cm cuboid into centimetre cubes" },
    graph: { x: [-1.6, 7], y: [-1.1, 3.7], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Hình hộp chữ nhật này dài 4 cm, rộng 3 cm và cao 2 cm.", en: "This cuboid is 4 cm long, 3 cm wide and 2 cm high." }, show: [{ poly: { pts: [[0, 0], [4, 0], [4, 2], [0, 2]], fill: "e", color: "e" } }, { poly: { pts: [[0, 2], [1.5, 3.2], [5.5, 3.2], [4, 2]], fill: "e", color: "e" } }, { poly: { pts: [[4, 0], [5.5, 1.2], [5.5, 3.2], [4, 2]], fill: "e", color: "e" } }, { note: { at: [2, -0.5], text: "4 cm" } }, { note: { at: [-0.25, 1], text: "2 cm", anchor: "end" } }, { note: { at: [5.1, 0.35], text: "3 cm", anchor: "start" } }] },
      { say: { vi: "Chia nó thành các khối lập phương cạnh 1 cm. Mỗi khối có thể tích 1 cm³.", en: "Divide it into centimetre cubes. Each one has a volume of 1 cubic centimetre (1 cm³)." }, show: [{ poly: { pts: [[1, 0], [1, 2], [2.5, 3.2]], open: true, color: "e" } }, { poly: { pts: [[2, 0], [2, 2], [3.5, 3.2]], open: true, color: "e" } }, { poly: { pts: [[3, 0], [3, 2], [4.5, 3.2]], open: true, color: "e" } }, { poly: { pts: [[0, 1], [4, 1], [5.5, 2.2]], open: true, color: "e" } }, { poly: { pts: [[0.5, 2.4], [4.5, 2.4], [4.5, 0.4]], open: true, color: "e" } }, { poly: { pts: [[1, 2.8], [5, 2.8], [5, 0.8]], open: true, color: "e" } }] },
      { say: { vi: "Nhìn lớp trên: có 4 × 3 = 12 khối trong mỗi lớp.", en: "Look at the top layer: there are 4 × 3 = 12 cubes in each layer." }, show: [{ poly: { pts: [[0, 2], [1.5, 3.2], [5.5, 3.2], [4, 2]], fill: "f", solid: true, color: "b" } }, { poly: { pts: [[1, 2], [2.5, 3.2]], open: true, color: "b" } }, { poly: { pts: [[2, 2], [3.5, 3.2]], open: true, color: "b" } }, { poly: { pts: [[3, 2], [4.5, 3.2]], open: true, color: "b" } }, { poly: { pts: [[0.5, 2.4], [4.5, 2.4]], open: true, color: "b" } }, { poly: { pts: [[1, 2.8], [5, 2.8]], open: true, color: "b" } }, { calc: "12 cubes in each layer" }] },
      { say: { vi: "Có hai lớp, nên tổng cộng 24 khối. Thể tích hình hộp là 24 cm³.", en: "There are two layers, so the total number of centimetre cubes is 24. The volume of the cuboid is 24 cm³." }, show: [{ calc: "2 layers of 12 cubes = 24 cubes" }, { calc: "Volume = 24 cm³" }] },
      { say: { vi: "Tính nhanh bằng công thức: thể tích = dài × rộng × cao.", en: "The formula gives it directly: volume = length × width × height." }, show: [{ calc: "Volume = length × width × height" }, { calc: "V = l × w × h" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.4", at: 1, page: 325,
    title: { vi: "Ví dụ mẫu 15.4a: thể tích hình hộp chữ nhật", en: "Worked example 15.4a: the volume of a cuboid" },
    graph: { x: [-1, 12.5], y: [-1.4, 5.4], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Hình hộp chữ nhật dài 8 cm, rộng 5 cm và cao 3 cm.", en: "The cuboid is 8 cm long, 5 cm wide and 3 cm high." }, show: [{ poly: { pts: [[0, 0], [8, 0], [8, 3], [0, 3]], fill: "f", color: "b" } }, { poly: { pts: [[0, 3], [2.25, 4.75], [10.25, 4.75], [8, 3]], fill: "f", color: "b" } }, { poly: { pts: [[8, 0], [10.25, 1.75], [10.25, 4.75], [8, 3]], fill: "f", color: "b" } }, { note: { at: [4, -0.7], text: "8 cm" } }, { note: { at: [9.6, 0.5], text: "5 cm", anchor: "start" } }, { note: { at: [10.6, 3.3], text: "3 cm", anchor: "start" } }] },
      { say: { vi: "Dùng công thức thể tích = dài × rộng × cao.", en: "Use the formula volume = length × width × height." }, show: [{ calc: "V = 8 × 5 × 3" }] },
      { say: { vi: "Mọi độ dài đều tính bằng cm, nên kết quả tính bằng cm³.", en: "All the lengths are in cm, so the answer is in cm³." }, show: [{ calc: "V = 8 × 5 × 3" }, { calc: "= 120 cm³" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.4", at: 2, page: 325,
    title: { vi: "Ví dụ mẫu 15.4b: thể tích hình ghép từ khối lập phương và hình hộp", en: "Worked example 15.4b: a compound shape made from a cube and a cuboid" },
    graph: { x: [-3, 14], y: [-1.8, 12.8], plain: true, equal: true, h: 400 },
    steps: [
      { say: { vi: "Hình ghép gồm một khối lập phương cạnh 4 m đặt trên một hình hộp chữ nhật dài 9 m, rộng 4 m, cao 7 m.", en: "The compound shape is a cube of side 4 m on top of a cuboid 9 m long, 4 m wide and 7 m high." }, show: [{ poly: { pts: [[0, 0], [9, 0], [9, 7], [4, 7], [4, 11], [0, 11]], fill: "f", color: "b" } }, { poly: { pts: [[0, 11], [1.6, 12.2], [5.6, 12.2], [4, 11]], fill: "f", color: "b" } }, { poly: { pts: [[4, 7], [5.6, 8.2], [5.6, 12.2], [4, 11]], fill: "f", color: "b" } }, { poly: { pts: [[4, 7], [5.6, 8.2], [10.6, 8.2], [9, 7]], fill: "f", color: "b" } }, { poly: { pts: [[9, 0], [10.6, 1.2], [10.6, 8.2], [9, 7]], fill: "f", color: "b" } }, { seg: { from: [0, 7], to: [4, 7], dash: true } }, { note: { at: [-0.4, 9], text: "4 m", anchor: "end" } }, { note: { at: [-0.4, 3.5], text: "7 m", anchor: "end" } }, { note: { at: [4.5, -0.9], text: "9 m" } }, { note: { at: [10.3, 0.2], text: "4 m", anchor: "start" } }] },
      { say: { vi: "Tính thể tích khối lập phương bằng V = l × w × h: ba cạnh đều là 4 m.", en: "Work out the volume of the cube with V = l × w × h: all three sides are 4 m." }, show: [{ rect: { from: [0, 7], to: [4, 11], fill: "c", solid: true, color: "c" } }, { calc: "Cube:  V = 4 × 4 × 4" }, { calc: "= 64 m³" }] },
      { say: { vi: "Tính thể tích hình hộp chữ nhật bằng V = l × w × h.", en: "Work out the volume of the cuboid with V = l × w × h." }, show: [{ rect: { from: [0, 0], to: [9, 7], fill: "d", solid: true, color: "d" } }, { calc: "Cuboid:  V = 9 × 4 × 7" }, { calc: "= 252 m³" }] },
      { say: { vi: "Thể tích cả hình là tổng thể tích khối lập phương và hình hộp. Mọi độ dài tính bằng mét nên kết quả tính bằng m³.", en: "The volume of the shape is the total volume of the cube and the cuboid. All the lengths are in metres, so the answer is in m³." }, show: [{ calc: "Total = 64 + 252" }, { calc: "= 316 m³" }] }
    ]
  },
  // ---- 15.5 Calculating the surface area of cubes and cuboids ----
  {
    book: "7", unit: 15, sec: "15.5", at: 1, page: 330,
    title: { vi: "Diện tích bề mặt của khối lập phương cạnh 2 cm", en: "The surface area of a cube of side 2 cm" },
    graph: { x: [-1.5, 4.5], y: [-0.9, 3.1], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Khối lập phương này có sáu mặt. Mỗi cạnh dài 2 cm.", en: "This cube has six faces. Every edge is 2 cm long." }, show: [{ poly: { pts: [[0, 0], [2, 0], [2, 2], [0, 2]], fill: "f", color: "b" } }, { poly: { pts: [[0, 2], [0.8, 2.6], [2.8, 2.6], [2, 2]], fill: "f", color: "b" } }, { poly: { pts: [[2, 0], [2.8, 0.6], [2.8, 2.6], [2, 2]], fill: "f", color: "b" } }, { note: { at: [1, -0.45], text: "2 cm" } }, { note: { at: [-0.25, 1], text: "2 cm", anchor: "end" } }, { note: { at: [2.75, 0.1], text: "2 cm", anchor: "start" } }] },
      { say: { vi: "Mỗi mặt là một hình vuông cạnh 2 cm. Tính diện tích một mặt.", en: "Each face is a square of side 2 cm. Work out the area of one face." }, show: [{ rect: { from: [0, 0], to: [2, 2], fill: "f", solid: true, color: "b" } }, { calc: "The area of one face = 2 × 2" }, { calc: "= 4 cm²" }] },
      { say: { vi: "Diện tích bề mặt là tổng diện tích cả sáu mặt: 6 lần diện tích một mặt. Đơn vị là đơn vị vuông.", en: "The surface area is the total area of all six faces: 6 times the area of one face. The units are square units." }, show: [{ calc: "The surface area of the cube = 6 × 4" }, { calc: "= 24 cm²" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.5", at: 3, page: 330,
    title: { vi: "Hình khai triển của hình hộp chữ nhật", en: "A net of a cuboid" },
    graph: { x: [-0.5, 23], y: [-0.6, 7.6], plain: true, equal: true, h: 215 },
    steps: [
      { say: { vi: "Đây là hình khai triển của một hình hộp chữ nhật: sáu hình chữ nhật nối liền nhau.", en: "This is a net of a cuboid: six rectangles joined together." }, show: [{ rect: { from: [0, 2], to: [4, 5], fill: "#d9483b", solid: true, color: "a" } }, { rect: { from: [0, 5], to: [4, 7], fill: "g", solid: true, color: "a" } }, { rect: { from: [0, 0], to: [4, 2], fill: "g", solid: true, color: "a" } }, { rect: { from: [4, 2], to: [6, 5], fill: "e", solid: true, color: "a" } }, { rect: { from: [6, 2], to: [10, 5], fill: "#d9483b", solid: true, color: "a" } }, { rect: { from: [10, 2], to: [12, 5], fill: "e", solid: true, color: "a" } }] },
      { say: { vi: "Gấp nó lại thì được hình hộp này: hai mặt xanh dương, hai mặt đỏ và hai mặt xanh lá.", en: "It can be folded up to make this cuboid: two blue faces, two red faces and two green faces." }, show: [{ poly: { pts: [[14, 2.4], [18, 2.4], [18, 4.4], [14, 4.4]], fill: "g", solid: true, color: "a" } }, { poly: { pts: [[14, 4.4], [15.35, 5.45], [19.35, 5.45], [18, 4.4]], fill: "#d9483b", solid: true, color: "a" } }, { poly: { pts: [[18, 2.4], [19.35, 3.45], [19.35, 5.45], [18, 4.4]], fill: "e", solid: true, color: "a" } }, { note: { at: [16, 1.7], text: "length (l)" } }, { note: { at: [19, 2.5], text: "width (w)", anchor: "start" } }, { note: { at: [19.7, 4.5], text: "height (h)", anchor: "start" } }] },
      { say: { vi: "Mỗi màu là một cặp mặt bằng nhau. Viết diện tích một mặt của từng màu.", en: "Each colour is a pair of equal faces. Write the area of one face of each colour." }, show: [{ calc: "Area of one red face = length × width" }, { calc: "Area of one blue face = length × height" }, { calc: "Area of one green face = width × height" }] },
      { say: { vi: "Mỗi màu có hai mặt, nên nhân diện tích mỗi mặt với 2 rồi cộng tất cả lại: đó là diện tích bề mặt.", en: "There are two faces of each colour, so multiply the area of each face by 2 before adding them all together: that is the surface area." }, show: [{ calc: "2 × red + 2 × blue + 2 × green" }] }
    ]
  },
  {
    book: "7", unit: 15, sec: "15.5", at: 2, page: 331,
    title: { vi: "Ví dụ mẫu 15.5: diện tích bề mặt của hình hộp chữ nhật", en: "Worked example 15.5: the surface area of a cuboid" },
    graph: { x: [-1, 12.5], y: [-1.4, 5.4], plain: true, equal: true, h: 280 },
    steps: [
      { say: { vi: "Hình hộp chữ nhật dài 8 cm, rộng 5 cm và cao 3 cm.", en: "The cuboid is 8 cm long, 5 cm wide and 3 cm high." }, show: [{ poly: { pts: [[0, 0], [8, 0], [8, 3], [0, 3]], fill: "e", color: "e" } }, { poly: { pts: [[0, 3], [2.25, 4.75], [10.25, 4.75], [8, 3]], fill: "e", color: "e" } }, { poly: { pts: [[8, 0], [10.25, 1.75], [10.25, 4.75], [8, 3]], fill: "e", color: "e" } }, { note: { at: [4, -0.7], text: "8 cm" } }, { note: { at: [9.6, 0.5], text: "5 cm", anchor: "start" } }, { note: { at: [10.6, 3.3], text: "3 cm", anchor: "start" } }] },
      { say: { vi: "Mặt trên: diện tích = dài × rộng.", en: "The top face: area = length × width." }, show: [{ poly: { pts: [[0, 3], [2.25, 4.75], [10.25, 4.75], [8, 3]], fill: "f", solid: true, color: "b" } }, { calc: "Area of top face = 8 × 5 = 40 cm²" }] },
      { say: { vi: "Mặt trước: diện tích = dài × cao.", en: "The front face: area = length × height." }, show: [{ poly: { pts: [[0, 0], [8, 0], [8, 3], [0, 3]], fill: "g", solid: true, color: "g" } }, { calc: "Area of front face = 8 × 3 = 24 cm²" }] },
      { say: { vi: "Mặt bên: diện tích = rộng × cao.", en: "The side face: area = width × height." }, show: [{ poly: { pts: [[8, 0], [10.25, 1.75], [10.25, 4.75], [8, 3]], fill: "d", solid: true, color: "d" } }, { calc: "Area of side face = 5 × 3 = 15 cm²" }] },
      { say: { vi: "Mỗi mặt có một mặt đối diện bằng nó: nhân mỗi diện tích với 2, rồi cộng lại. Nhớ ghi đơn vị.", en: "Each face has an equal opposite face: multiply the area of each face by 2, then add the areas. Remember the units." }, show: [{ calc: "Surface area = 2 × 40 + 2 × 24 + 2 × 15" }, { calc: "= 80 + 48 + 30" }, { calc: "= 158 cm²" }] }
    ]
  }
);
