// 📖 Book figures of Unit 3 "Forces and energy" (Science Learner's Book 8, pages 68–125), redrawn and played step by step.
// Every label and number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 3.1 Forces and motion ----
  {
    book: "s8", unit: 3, sec: "3.1", at: 1, page: 69,
    title: { vi: "Hòn đá nằm yên: những lực nào đang tác dụng?", en: "A rock that is not moving: which forces act on it?" },
    graph: { x: [0, 12], y: [0, 7], plain: true, equal: true, h: 303 },
    steps: [
      { say: { vi: "Hòn đá nằm yên trên mặt đất. Nó không chuyển động, nhưng vẫn có lực tác dụng lên nó.", en: "A rock lies still on the ground. It is not moving, but forces still act on it." },
        show: [{ rect: { from: [1, 2.2], to: [11, 2.5], fill: "b", solid: true, color: "b" } }, { poly: { pts: [[4.6, 2.5], [4.3, 3.4], [4.8, 4.3], [6, 4.6], [7.1, 4.2], [7.5, 3.2], [7.2, 2.5]], fill: "h", solid: true, color: "a" } }, { note: { at: [7.8, 4.4], text: "rock", anchor: "start" } }, { note: { at: [10.8, 1.8], text: "ground", anchor: "end" } }] },
      { say: { vi: "Lực hấp dẫn kéo hòn đá về phía tâm Trái Đất. Lực này là trọng lượng (weight).", en: "Gravity pulls the rock towards the centre of the Earth. This force is its weight." },
        show: [{ circle: { at: [6, 3.5], r: 0.08, fill: "a", solid: true, color: "a" } }, { arrow: { from: [6, 3.5], to: [6, 0.4] } }, { note: { at: [6.3, 0.7], text: "weight", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Mặt đất đẩy hòn đá lên. Đó là lực tiếp xúc (contact force). Hai mũi tên dài bằng nhau, chỉ ngược chiều: hai lực cân bằng (balanced).", en: "The ground pushes up on the rock: the contact force. The two arrows are the same length and point opposite ways: the forces are balanced." },
        show: [{ arrow: { from: [6, 3.5], to: [6, 6.6] } }, { note: { at: [6.3, 6.3], text: "contact force", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Giờ gió thổi đẩy hòn đá từ một bên. Ma sát giữa đá và mặt đất đẩy ngược lại bằng đúng như thế, nên đá không trượt.", en: "Now the wind pushes the rock from one side. Friction between the rock and the ground pushes back just as hard, so the rock does not slide." },
        show: [{ arrow: { from: [6, 3.5], to: [3.4, 3.5] } }, { note: { at: [3.2, 3.8], text: "wind", anchor: "end", color: "#d9483b" } }, { arrow: { from: [6, 3.5], to: [8.6, 3.5] } }, { note: { at: [8.8, 3.8], text: "friction", anchor: "start", color: "#d9483b" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.1", at: 4, page: 70,
    title: { vi: "Bắt đầu chuyển động: lực ngang không còn cân bằng", en: "Starting to move: the sideways forces are no longer balanced" },
    graph: { x: [0, 12], y: [0, 7], plain: true, equal: true, h: 303 },
    steps: [
      { say: { vi: "Lại là hòn đá trên mặt đất, với trọng lượng và lực tiếp xúc cân bằng nhau.", en: "The same rock on the ground, with its weight and the contact force balanced." },
        show: [{ rect: { from: [1, 2.2], to: [11, 2.5], fill: "b", solid: true, color: "b" } }, { poly: { pts: [[6.6, 2.5], [6.3, 3.4], [6.8, 4.3], [8, 4.6], [9.1, 4.2], [9.5, 3.2], [9.2, 2.5]], fill: "h", solid: true, color: "a" } }, { circle: { at: [8, 3.5], r: 0.08, fill: "a", solid: true, color: "a" } }, { arrow: { from: [8, 3.5], to: [8, 0.4] } }, { arrow: { from: [8, 3.5], to: [8, 6.6] } }, { note: { at: [8.3, 0.7], text: "weight", anchor: "start", color: "#d9483b" } }, { note: { at: [8.3, 6.3], text: "contact force", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Một chiếc xe lớn đẩy hòn đá mạnh hơn gió rất nhiều. Mũi tên lực đẩy rất dài.", en: "A large vehicle pushes the rock much harder than the wind could. The push arrow is long." },
        show: [{ arrow: { from: [8, 3.5], to: [2.4, 3.5] } }, { note: { at: [2.4, 4.6], text: "push from large vehicle", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Ma sát vẫn đẩy ngược lại, nhưng nhỏ hơn lực đẩy: mũi tên ma sát ngắn hơn.", en: "Friction still pushes back, but it is smaller than the push: the friction arrow is shorter." },
        show: [{ arrow: { from: [8, 3.5], to: [10.2, 3.5] } }, { note: { at: [10.3, 3.9], text: "friction", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Các lực ngang không cân bằng: hòn đá bắt đầu chuyển động theo hướng lực lớn hơn. Lực lên – xuống vẫn cân bằng nên đá không bay lên hay lún xuống.", en: "The sideways forces are unbalanced: the rock starts to move the way of the larger force. Up and down are still balanced, so it does not rise or sink." },
        show: [{ arrow: { from: [5, 1.4], to: [2, 1.4], color: "e", width: 3 } }, { note: { at: [5.2, 1.25], text: "starts to move", anchor: "start", color: "e" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.1", at: 5, page: 70,
    title: { vi: "Chiếc dù: từ lực không cân bằng đến lực cân bằng", en: "A parachute: from unbalanced to balanced forces" },
    graph: { x: [0, 12], y: [0, 9.2], plain: true, equal: true, h: 398 },
    steps: [
      { say: { vi: "Một vật đang rơi nhanh thì chiếc dù mở ra.", en: "An object is falling fast when its parachute opens." },
        show: [{ poly: { pts: [[1.4, 5.6], [1.8, 6.6], [3, 7], [4.2, 6.6], [4.6, 5.6]], fill: "f", solid: true, color: "f" } }, { seg: { from: [1.4, 5.6], to: [3, 3.2], color: "h", width: 1 } }, { seg: { from: [4.6, 5.6], to: [3, 3.2], color: "h", width: 1 } }, { circle: { at: [3, 3], r: 0.25, fill: "c", solid: true, color: "c" } }, { note: { at: [3, 0.3], text: "parachute first opens" } }] },
      { say: { vi: "Lúc vừa mở, lực cản của không khí (air resistance) lớn hơn trọng lượng: mũi tên hướng lên dài hơn.", en: "Just after it opens, air resistance is larger than the weight: the upward arrow is longer." },
        show: [{ arrow: { from: [3, 7], to: [3, 9] } }, { arrow: { from: [3, 2.75], to: [3, 1.5] } }, { note: { at: [3.2, 8.7], text: "air resistance", anchor: "start", color: "#d9483b" } }, { note: { at: [3.2, 1.8], text: "weight", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Hai lực không cân bằng (unbalanced) và lực lớn hơn hướng lên, nên vật chậm lại (slow down).", en: "The forces are unbalanced and the larger force points up, so the object slows down." },
        show: [{ calc: "air resistance > weight  →  slows down" }] },
      { say: { vi: "Khi vật chậm lại, lực cản của không khí giảm dần cho đến khi bằng trọng lượng.", en: "As the object slows, air resistance gets smaller until it is equal to the weight." },
        show: [{ poly: { pts: [[7.4, 5.6], [7.8, 6.6], [9, 7], [10.2, 6.6], [10.6, 5.6]], fill: "f", solid: true, color: "f" } }, { seg: { from: [7.4, 5.6], to: [9, 3.2], color: "h", width: 1 } }, { seg: { from: [10.6, 5.6], to: [9, 3.2], color: "h", width: 1 } }, { circle: { at: [9, 3], r: 0.25, fill: "c", solid: true, color: "c" } }, { arrow: { from: [9, 7], to: [9, 7.9] } }, { arrow: { from: [9, 2.75], to: [9, 1.85] } }, { note: { at: [9.2, 7.6], text: "air resistance", anchor: "start", color: "#d9483b" } }, { note: { at: [9.2, 2.1], text: "weight", anchor: "start", color: "#d9483b" } }, { note: { at: [9, 0.3], text: "later" } }] },
      { say: { vi: "Hai lực lại cân bằng, nên vật rơi với tốc độ không đổi.", en: "The forces are balanced again, so the object falls at a constant speed." },
        show: [{ calc: "air resistance = weight  →  constant speed" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.1", at: 9, page: 72,
    title: { vi: "Bảng tóm tắt: độ lớn, hướng của lực và sự thay đổi chuyển động", en: "Summary table: size and direction of forces, and the change in movement" },
    grid: { rows: [["Size of forces", "Direction of forces", "Balanced or unbalanced", "Change in movement"], ["Equal", "Opposite", "Balanced", "None"], ["Equal", "Not opposite", "Unbalanced", "Change of direction"], ["Not equal", "Opposite", "Unbalanced", "Increase or decrease speed"], ["Not equal", "Not opposite", "Unbalanced", "Increase or decrease speed and change of direction"]], head: 1, side: false, hide: [[1, 2], [1, 3], [2, 2], [2, 3], [3, 2], [3, 3], [4, 2], [4, 3]] },
    steps: [
      { say: { vi: "Hai lực được mô tả bằng độ lớn (bằng nhau hay không) và hướng (ngược nhau hay không).", en: "Two forces are described by their size (equal or not) and their direction (opposite or not)." }, show: [] },
      { say: { vi: "Bằng nhau và ngược hướng: lực cân bằng, chuyển động không thay đổi.", en: "Equal and opposite: the forces are balanced and the movement does not change." }, show: [{ reveal: [[1, 2], [1, 3]] }, { hl: [[1, 2], [1, 3]] }] },
      { say: { vi: "Bằng nhau nhưng không ngược hướng: không cân bằng, vật đổi hướng.", en: "Equal but not opposite: unbalanced, and the object changes direction." }, show: [{ reveal: [[2, 2], [2, 3]] }, { hl: [[2, 2], [2, 3]] }] },
      { say: { vi: "Không bằng nhau nhưng ngược hướng: không cân bằng, vật nhanh lên hoặc chậm lại.", en: "Not equal but opposite: unbalanced, and the object speeds up or slows down." }, show: [{ reveal: [[3, 2], [3, 3]] }, { hl: [[3, 2], [3, 3]] }] },
      { say: { vi: "Không bằng nhau và không ngược hướng: tốc độ và hướng đều thay đổi.", en: "Not equal and not opposite: both the speed and the direction change." }, show: [{ reveal: [[4, 2], [4, 3]] }, { hl: [[4, 2], [4, 3]] }] }
    ]
  },
  // ---- 3.2 Speed ----
  {
    book: "s8", unit: 3, sec: "3.2", at: 3, page: 78,
    title: { vi: "Tính tốc độ: xe buýt đi 100 m trong 20 s", en: "Calculating speed: a bus travels 100 m in 20 s" },
    graph: { x: [0, 22], y: [0, 6], plain: true, h: 200 },
    steps: [
      { say: { vi: "Xe buýt đi được quãng đường 100 m trong thời gian 20 s.", en: "A bus travels a distance of 100 m in a time of 20 s." },
        show: [{ seg: { from: [1, 2], to: [21, 2], color: "a", width: 2 } }, { note: { at: [1, 1.2], text: "0 m" } }, { note: { at: [21, 1.2], text: "100 m" } }, { rect: { from: [0.4, 3.6], to: [3.2, 4.8], fill: "f", solid: true, color: "a" } }, { note: { at: [1.8, 5.3], text: "bus" } }] },
      { say: { vi: "Mỗi 1 s xe đi được bao nhiêu mét? Chia 100 m thành 20 phần bằng nhau, mỗi phần ứng với 1 s.", en: "How many metres does it travel in each 1 s? Split the 100 m into 20 equal parts, one for each second." },
        show: [{ seg: { from: [2, 1.8], to: [2, 2.2], color: "a" } }, { seg: { from: [3, 1.8], to: [3, 2.2], color: "a" } }, { seg: { from: [4, 1.8], to: [4, 2.2], color: "a" } }, { seg: { from: [5, 1.8], to: [5, 2.2], color: "a" } }, { seg: { from: [6, 1.8], to: [6, 2.2], color: "a" } }, { seg: { from: [7, 1.8], to: [7, 2.2], color: "a" } }, { seg: { from: [8, 1.8], to: [8, 2.2], color: "a" } }, { seg: { from: [9, 1.8], to: [9, 2.2], color: "a" } }, { seg: { from: [10, 1.8], to: [10, 2.2], color: "a" } }, { seg: { from: [11, 1.8], to: [11, 2.2], color: "a" } }, { seg: { from: [12, 1.8], to: [12, 2.2], color: "a" } }, { seg: { from: [13, 1.8], to: [13, 2.2], color: "a" } }, { seg: { from: [14, 1.8], to: [14, 2.2], color: "a" } }, { seg: { from: [15, 1.8], to: [15, 2.2], color: "a" } }, { seg: { from: [16, 1.8], to: [16, 2.2], color: "a" } }, { seg: { from: [17, 1.8], to: [17, 2.2], color: "a" } }, { seg: { from: [18, 1.8], to: [18, 2.2], color: "a" } }, { seg: { from: [19, 1.8], to: [19, 2.2], color: "a" } }, { seg: { from: [20, 1.8], to: [20, 2.2], color: "a" } }, { arrow: { from: [1, 2.4], to: [2, 2.4], color: "c", bend: 40 } }, { note: { at: [1.5, 3.2], text: "1 s", color: "c" } }] },
      { say: { vi: "Số mét đi được mỗi giây = tổng quãng đường : tổng thời gian. Đó chính là tốc độ.", en: "Metres travelled in each second = total distance travelled ÷ total time. That is the speed." },
        show: [{ calc: "speed = total distance travelled / total time" }] },
      { say: { vi: "Thay số: 100 m : 20 s = 5 m/s. Mỗi giây xe buýt đi được 5 m.", en: "Put in the numbers: 100 m ÷ 20 s = 5 m/s. The bus goes 5 m in each second." },
        show: [{ calc: "speed = 100 m / 20 s = 5 m/s" }, { note: { at: [11, 3.2], text: "5 m in each second", color: "c" } }] },
      { say: { vi: "Viết gọn: tốc độ = quãng đường : thời gian.", en: "In short: speed = distance ÷ time." },
        show: [{ calc: "speed = distance / time" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.2", at: 5, page: 79,
    title: { vi: "Tam giác công thức và hai ví dụ mẫu", en: "The formula triangle and two worked examples" },
    graph: { x: [0, 15], y: [0, 5], plain: true, equal: true, h: 173 },
    steps: [
      { say: { vi: "Tam giác công thức: quãng đường ở trên, tốc độ và thời gian ở dưới.", en: "The formula triangle: distance on top, speed and time underneath." },
        show: [{ poly: { pts: [[2, 4.6], [3.7, 1.8], [0.3, 1.8]], fill: "g", color: "g" } }, { seg: { from: [1.13, 3], to: [2.87, 3], color: "a", width: 1.5 } }, { seg: { from: [2, 3], to: [2, 1.8], color: "a", width: 1.5 } }, { note: { at: [2, 3.45], text: "distance" } }, { note: { at: [1.25, 2.2], text: "speed" } }, { note: { at: [2.75, 2.2], text: "time" } }, { note: { at: [2, 1.2], text: "formula triangle" } }] },
      { say: { vi: "Che quãng đường: còn lại tốc độ × thời gian. Ví dụ: Marcus đạp xe 4 m/s trong 60 s.", en: "Cover distance: speed × time is left. Example: Marcus cycles at 4 m/s for 60 s." },
        show: [{ poly: { pts: [[5.7, 4.6], [7.4, 1.8], [4, 1.8]], fill: "g", color: "g" } }, { seg: { from: [4.83, 3], to: [6.57, 3], color: "a", width: 1.5 } }, { seg: { from: [5.7, 3], to: [5.7, 1.8], color: "a", width: 1.5 } }, { rect: { from: [5.1, 3.2], to: [6.3, 3.9], fill: "b", solid: true, color: "b" } }, { note: { at: [4.95, 2.2], text: "speed" } }, { note: { at: [6.45, 2.2], text: "time" } }, { calc: "distance = speed × time = 4 × 60 = 240 m" }] },
      { say: { vi: "Che thời gian: còn lại quãng đường : tốc độ. Ví dụ: ô tô của Sofia chạy 35 m/s trên quãng đường 2100 m.", en: "Cover time: distance ÷ speed is left. Example: Sofia's car travels at 35 m/s over 2100 m." },
        show: [{ poly: { pts: [[9.4, 4.6], [11.1, 1.8], [7.7, 1.8]], fill: "g", color: "g" } }, { seg: { from: [8.53, 3], to: [10.27, 3], color: "a", width: 1.5 } }, { seg: { from: [9.4, 3], to: [9.4, 1.8], color: "a", width: 1.5 } }, { note: { at: [9.4, 3.45], text: "distance" } }, { note: { at: [8.65, 2.2], text: "speed" } }, { rect: { from: [9.55, 1.95], to: [10.75, 2.65], fill: "b", solid: true, color: "b" } }, { calc: "time = distance / speed = 2100 / 35 = 60 s" }] },
      { say: { vi: "Che tốc độ: còn lại quãng đường : thời gian – chính là phương trình tốc độ.", en: "Cover speed: distance ÷ time is left – the speed equation itself." },
        show: [{ poly: { pts: [[13.1, 4.6], [14.8, 1.8], [11.4, 1.8]], fill: "g", color: "g" } }, { seg: { from: [12.23, 3], to: [13.97, 3], color: "a", width: 1.5 } }, { seg: { from: [13.1, 3], to: [13.1, 1.8], color: "a", width: 1.5 } }, { note: { at: [13.1, 3.45], text: "distance" } }, { rect: { from: [11.75, 1.95], to: [12.95, 2.65], fill: "b", solid: true, color: "b" } }, { note: { at: [13.85, 2.2], text: "time" } }, { calc: "speed = distance / time" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.2", at: 6, page: 80,
    title: { vi: "Đơn vị khác: máy bay đi 2500 km trong 5 giờ", en: "Other units: an aeroplane travels 2500 km in 5 hours" },
    graph: { x: [0, 12], y: [0, 4], plain: true, equal: true, h: 175 },
    steps: [
      { say: { vi: "Quãng đường tính bằng km, thời gian tính bằng giờ.", en: "The distance is in km and the time is in hours." },
        show: [{ seg: { from: [1, 1.5], to: [11, 1.5], color: "a", width: 2 } }, { note: { at: [1, 0.8], text: "0 km" } }, { note: { at: [11, 0.8], text: "2500 km" } }, { note: { at: [6, 2.2], text: "5 hours" } }] },
      { say: { vi: "Chia km cho giờ thì được tốc độ theo km/h.", en: "Dividing km by hours gives a speed in km/h." },
        show: [{ calc: "speed = distance / time = 2500 km / 5 hours = 500 km/h" }] },
      { say: { vi: "Nếu đề không nói khác, hãy dùng m, s và m/s; luôn ghi các bước làm và đơn vị.", en: "Unless told otherwise, use m, s and m/s; always show the steps and the unit." },
        show: [{ note: { at: [6, 3.3], text: "show the steps + give the unit", color: "c" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.2", at: 8, page: 81,
    title: { vi: "Hoạt động 3.2.1: bảng tốc độ điển hình", en: "Activity 3.2.1: the table of typical speeds" },
    grid: { rows: [["Method of travel", "Typical speed in m/s"], ["walking", 2], ["cycling", 7], ["horse riding", 10], ["bus", 12], ["small motorcycle", 20], ["car", 30], ["train", 35], ["aeroplane", 200]], head: 1, side: false, hide: [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1]] },
    steps: [
      { say: { vi: "Bảng trong sách cho tốc độ điển hình của các cách đi lại, theo m/s.", en: "The book's table gives typical speeds for different ways of travelling, in m/s." }, show: [] },
      { say: { vi: "Đi bộ 2 m/s, đạp xe 7 m/s, cưỡi ngựa 10 m/s.", en: "Walking 2 m/s, cycling 7 m/s, horse riding 10 m/s." }, show: [{ reveal: [[1, 1], [2, 1], [3, 1]] }, { hl: [[1, 1], [2, 1], [3, 1]] }] },
      { say: { vi: "Xe buýt 12 m/s, xe máy nhỏ 20 m/s, ô tô 30 m/s.", en: "Bus 12 m/s, small motorcycle 20 m/s, car 30 m/s." }, show: [{ reveal: [[4, 1], [5, 1], [6, 1]] }, { hl: [[4, 1], [5, 1], [6, 1]] }] },
      { say: { vi: "Tàu hỏa 35 m/s, máy bay 200 m/s.", en: "Train 35 m/s, aeroplane 200 m/s." }, show: [{ reveal: [[7, 1], [8, 1]] }, { hl: [[7, 1], [8, 1]] }] },
      { say: { vi: "Cách dùng bảng: thời gian = quãng đường : tốc độ. Ví dụ đi bộ 600 m: 600 : 2 = 300 s, tức 5 phút. Giờ em hãy thử với quãng đường quanh nhà mình.", en: "How to use it: time = distance ÷ speed. Walking 600 m takes 600 ÷ 2 = 300 s, which is 5 minutes. Now try distances near your home." }, show: [{ hl: [[1, 0], [1, 1]] }] }
    ]
  },
  // ---- 3.3 Describing movement ----
  {
    book: "s8", unit: 3, sec: "3.3", at: 2, page: 85,
    title: { vi: "Đồ thị phác họa: ô tô đi từ A đến C rồi quay về", en: "A sketch graph: a car goes from A to C and back" },
    graph: { x: [0, 10], y: [0, 6], plain: true, h: 300 },
    steps: [
      { say: { vi: "Trục đứng là khoảng cách tới A, trục ngang là thời gian. Đây là đồ thị phác họa nên không cần số.", en: "Up the side: distance from A. Along the bottom: time. It is a sketch, so no numbers are needed." },
        show: [{ arrow: { from: [1.6, 0.6], to: [9.9, 0.6], color: "a" } }, { arrow: { from: [1.6, 0.6], to: [1.6, 5.9], color: "a" } }, { note: { at: [5.6, 0.15], text: "Time" } }, { note: { at: [0.75, 3.4], text: "Distance" } }, { note: { at: [0.75, 3.0], text: "from A" } }, { note: { at: [1.5, 0.6], text: "A", anchor: "end" } }] },
      { say: { vi: "Đoạn 1: xe rời A với tốc độ không đổi, mỗi giây đi xa thêm một lượng như nhau: đường thẳng dốc lên.", en: "Part 1: the car leaves A at a constant speed, the same distance each second: a straight line sloping upwards." },
        show: [{ rect: { from: [1.6, 0.6], to: [4, 5.3], fill: "g" } }, { curve: { pts: [[1.6, 0.6], [4, 2.6]], color: "a" } }, { note: { at: [3.8, 2.9], text: "B", anchor: "end" } }, { note: { at: [2.8, 5.6], text: "1" } }] },
      { say: { vi: "Đoạn 2: xe đứng yên ở B. Khoảng cách không đổi mà thời gian vẫn trôi: đoạn thẳng nằm ngang.", en: "Part 2: the car is stationary at B. The distance stays the same while time passes: a horizontal line." },
        show: [{ rect: { from: [4, 0.6], to: [6.2, 5.3], fill: "f" } }, { curve: { pts: [[4, 2.6], [6.2, 2.6]], color: "a" } }, { note: { at: [5.1, 5.6], text: "2" } }] },
      { say: { vi: "Đoạn 3: xe chạy tiếp đến C nhanh hơn đoạn 1: đường dốc lên dốc hơn.", en: "Part 3: the car drives on to C, faster than in part 1: a steeper upward line." },
        show: [{ rect: { from: [6.2, 0.6], to: [7.3, 5.3], fill: "e" } }, { curve: { pts: [[6.2, 2.6], [7.3, 5]], color: "a" } }, { note: { at: [7.1, 4.9], text: "C", anchor: "end" } }, { note: { at: [6.75, 5.6], text: "3" } }] },
      { say: { vi: "Đoạn 4: xe quay về A với tốc độ không đổi. Khoảng cách tới A giảm dần: đường thẳng dốc xuống.", en: "Part 4: the car returns to A at a constant speed. The distance from A gets smaller: a straight downward line." },
        show: [{ rect: { from: [7.3, 0.6], to: [9.3, 5.3], fill: "b" } }, { curve: { pts: [[7.3, 5], [9.3, 0.6]], color: "a" } }, { note: { at: [9.45, 0.9], text: "A", anchor: "start" } }, { note: { at: [8.3, 5.6], text: "4" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.3", at: 7, page: 86,
    title: { vi: "Ví dụ mẫu: chuyến tàu giữa hai ga P và R", en: "Worked example: a train journey between stations P and R" },
    graph: { x: [0, 500], y: [0, 2500], xStep: 100, yStep: 500, xMinor: 20, yMinor: 100, xLabel: { vi: "Thời gian (s)", en: "Time in s" }, xName: "", yName: "" },
    steps: [
      { say: { vi: "Ga P và ga R cách nhau 2000 m. Tàu rời ga P lúc 0 s.", en: "Stations P and R are 2000 m apart. The train leaves station P at time 0." },
        show: [{ note: { at: [10, 2380], text: "Distance from P in m", anchor: "start" } }, { point: { at: [0, 0], color: "b" } }, { note: { at: [30, 150], text: "leaving P", anchor: "start", color: "b" } }] },
      { say: { vi: "Tàu đi từ P đến R hết 200 s.", en: "The train takes 200 s to travel from P to R." },
        show: [{ curve: { pts: [[0, 0], [200, 2000]], color: "b" } }, { point: { at: [200, 2000], label: "arriving at R", left: true, color: "b" } }] },
      { say: { vi: "Tàu đỗ ở R 140 s: đoạn nằm ngang từ 200 s đến 340 s.", en: "It stops at R for 140 s: a horizontal line from 200 s to 340 s." },
        show: [{ curve: { pts: [[200, 2000], [340, 2000]], color: "b" } }, { point: { at: [340, 2000], label: "leaving R", color: "b" } }] },
      { say: { vi: "Tàu quay về P hết 100 s, tới P lúc 440 s.", en: "It travels back to P in 100 s, arriving at 440 s." },
        show: [{ curve: { pts: [[340, 2000], [440, 0]], color: "b" } }, { point: { at: [440, 0], label: "arriving at P", left: true, color: "b" } }] },
      { say: { vi: "Lượt đi: đọc quãng đường 2000 m và thời gian 200 s trên đồ thị.", en: "Way out: read 2000 m and 200 s from the graph." },
        show: [{ guide: { at: [200, 2000] } }, { calc: "speed = distance / time = 2000 / 200 = 10 m/s" }] },
      { say: { vi: "Lượt về: thời gian là 440 − 340 = 100 s. Đường dốc hơn nghĩa là nhanh hơn.", en: "Way back: the time is 440 − 340 = 100 s. The steeper line means a higher speed." },
        show: [{ calc: "time = 440 − 340 = 100 s;  speed = 2000 / 100 = 20 m/s" }] }
    ]
  },
  // ---- 3.4 Turning forces ----
  {
    book: "s8", unit: 3, sec: "3.4", at: 3, page: 92,
    title: { vi: "Moment lực phụ thuộc vào gì?", en: "What does the moment of a force depend on?" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 217 },
    steps: [
      { say: { vi: "Một đòn bẩy quay quanh điểm tựa (pivot).", en: "A lever turns about a pivot." },
        show: [{ rect: { from: [1, 2.6], to: [11, 2.9], fill: "c", solid: true, color: "c" } }, { poly: { pts: [[1.2, 2.6], [0.7, 1.6], [1.7, 1.6]], fill: "h", solid: true, color: "a" } }, { note: { at: [1.2, 1.1], text: "pivot" } }, { note: { at: [6, 3.3], text: "lever" } }] },
      { say: { vi: "Lực tác dụng gần điểm tựa: tác dụng làm quay nhỏ.", en: "A force acting near the pivot: a small turning effect." },
        show: [{ arrow: { from: [3.5, 4.6], to: [3.5, 2.95] } }, { note: { at: [3.7, 4.4], text: "force", anchor: "start", color: "#d9483b" } }, { seg: { from: [1.2, 2.2], to: [3.5, 2.2], color: "a", width: 1 } }, { note: { at: [2.35, 1.75], text: "distance" } }] },
      { say: { vi: "Cùng lực đó nhưng đặt xa điểm tựa hơn: moment lớn hơn.", en: "The same force further from the pivot: a bigger moment." },
        show: [{ arrow: { from: [10, 4.6], to: [10, 2.95], color: "b", width: 3 } }, { seg: { from: [1.2, 0.6], to: [10, 0.6], color: "b", width: 1 } }, { note: { at: [6, 0.15], text: "greater distance", color: "b" } }] },
      { say: { vi: "Lực càng lớn, hoặc khoảng cách tới điểm tựa càng lớn, thì moment càng lớn.", en: "A bigger force, or a greater distance from the pivot, gives a bigger moment." },
        show: [{ calc: "moment = force × distance   (unit: N m)" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.4", at: 5, page: 93,
    title: { vi: "Ví dụ mẫu: moment khi kéo cửa và khi cầm quả nặng", en: "Worked examples: the moment on a door and on an arm" },
    graph: { x: [0, 12], y: [0, 6], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Nhìn từ trên xuống: cánh cửa quay quanh bản lề – đó là điểm tựa.", en: "Seen from above: a door turns about its hinges – the pivot." },
        show: [{ rect: { from: [0.6, 4.4], to: [5.4, 4.7], fill: "f", solid: true, color: "a" } }, { circle: { at: [0.6, 4.55], r: 0.15, fill: "a", solid: true, color: "a" } }, { note: { at: [0.6, 5.1], text: "hinges (pivot)", anchor: "start" } }, { note: { at: [3, 3.95], text: "door" } }] },
      { say: { vi: "Cần lực kéo 35 N ở tay nắm, cách bản lề 0.8 m.", en: "A pull of 35 N is needed at the handle, 0.8 m from the hinges." },
        show: [{ arrow: { from: [5.1, 4.55], to: [5.1, 2.6] } }, { note: { at: [5.3, 3.1], text: "35 N", anchor: "start", color: "#d9483b" } }, { seg: { from: [0.6, 5.6], to: [5.1, 5.6], color: "a", width: 1 } }, { note: { at: [2.85, 5.75], text: "0.8 m" } }] },
      { say: { vi: "moment = lực × khoảng cách.", en: "moment = force × distance." },
        show: [{ calc: "moment = 35 × 0.8 = 28 N m" }] },
      { say: { vi: "Cánh tay: khuỷu tay là điểm tựa; quả nặng 20 N ở cách khuỷu tay 0.25 m.", en: "The arm: the elbow is the pivot; a 20 N weight is held 0.25 m from the elbow." },
        show: [{ rect: { from: [6.6, 1.6], to: [11, 2.1], fill: "g", color: "g" } }, { rect: { from: [6.4, 1.6], to: [7, 4.8], fill: "g", color: "g" } }, { circle: { at: [6.7, 1.85], r: 0.12, fill: "a", solid: true, color: "a" } }, { note: { at: [6.7, 1], text: "pivot" } }, { circle: { at: [10.8, 2.3], r: 0.3, fill: "h", solid: true, color: "a" } }, { arrow: { from: [10.8, 1.9], to: [10.8, 0.6] } }, { note: { at: [11, 0.7], text: "20 N", anchor: "start", color: "#d9483b" } }, { seg: { from: [6.7, 2.7], to: [10.8, 2.7], color: "a", width: 1 } }, { note: { at: [8.75, 2.95], text: "0.25 m" } }] },
      { say: { vi: "moment = 20 × 0.25. Nhớ viết đơn vị N m.", en: "moment = 20 × 0.25. Remember the unit N m." },
        show: [{ calc: "moment = 20 × 0.25 = 5 N m" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.4", at: 6, page: 94,
    title: { vi: "Ví dụ mẫu: bập bênh cân bằng", en: "Worked example: balancing a seesaw" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 217 },
    steps: [
      { say: { vi: "Bập bênh là một đòn bẩy quay quanh điểm tựa ở giữa.", en: "A seesaw is a lever that turns about a pivot in the middle." },
        show: [{ rect: { from: [0.5, 2], to: [11.5, 2.3], fill: "g", solid: true, color: "g" } }, { poly: { pts: [[6, 2], [5.5, 1], [6.5, 1]], fill: "h", solid: true, color: "a" } }, { note: { at: [6, 0.5], text: "pivot" } }] },
      { say: { vi: "Marcus nặng 600 N, ngồi cách điểm tựa 2 m. Moment của bạn ấy là 600 × 2 = 1200 N m.", en: "Marcus weighs 600 N and sits 2 m from the pivot. His moment is 600 × 2 = 1200 N m." },
        show: [{ circle: { at: [1, 2.9], r: 0.45, fill: "f", solid: true, color: "f" } }, { note: { at: [1, 3.8], text: "Marcus" } }, { arrow: { from: [1, 2], to: [1, 0.8] } }, { note: { at: [1.2, 0.9], text: "600 N", anchor: "start", color: "#d9483b" } }, { seg: { from: [1, 4.5], to: [6, 4.5], color: "a", width: 1 } }, { note: { at: [3.5, 4.7], text: "2 m" } }, { calc: "Marcus: moment = 600 × 2 = 1200 N m" }] },
      { say: { vi: "Arun nặng 800 N ngồi ở phía bên kia. Để cân bằng, moment bên Arun cũng phải là 1200 N m.", en: "Arun weighs 800 N and sits on the other side. To balance, his moment must also be 1200 N m." },
        show: [{ circle: { at: [9.75, 2.95], r: 0.5, fill: "e", solid: true, color: "e" } }, { note: { at: [9.75, 3.9], text: "Arun" } }, { arrow: { from: [9.75, 2], to: [9.75, 0.6] } }, { note: { at: [9.95, 0.7], text: "800 N", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Từ moment = lực × khoảng cách suy ra khoảng cách = moment : lực.", en: "From moment = force × distance: distance = moment ÷ force." },
        show: [{ calc: "distance = 1200 / 800 = 1.5 m" }, { seg: { from: [6, 4.5], to: [9.75, 4.5], color: "b", width: 1 } }, { note: { at: [7.9, 4.7], text: "1.5 m", color: "b" } }] }
    ]
  },
  // ---- 3.5 Pressure between solids ----
  {
    book: "s8", unit: 3, sec: "3.5", at: 1, page: 100,
    title: { vi: "Cùng một lực: dao sắc và dao cùn", en: "The same force: a sharp knife and a blunt knife" },
    graph: { x: [0, 12], y: [0, 6], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Hai con dao ấn xuống đất nặn với cùng một lực.", en: "Two knives push down on modelling clay with the same force." },
        show: [{ rect: { from: [0.5, 0.4], to: [5.5, 1.6], fill: "f", color: "f" } }, { rect: { from: [6.5, 0.4], to: [11.5, 1.6], fill: "f", color: "f" } }, { note: { at: [3, 0.85], text: "clay" } }, { note: { at: [9, 0.85], text: "clay" } }, { arrow: { from: [3, 5.8], to: [3, 4.6] } }, { arrow: { from: [9, 5.8], to: [9, 4.6] } }, { note: { at: [3.2, 5.4], text: "force", anchor: "start", color: "#d9483b" } }, { note: { at: [9.2, 5.4], text: "same force", anchor: "start", color: "#d9483b" } }] },
      { say: { vi: "Dao sắc: lưỡi rất mỏng nên diện tích bề mặt tiếp xúc với đất nhỏ.", en: "The sharp knife: a very thin edge, so a small surface area touches the clay." },
        show: [{ poly: { pts: [[2.6, 4.5], [3.4, 4.5], [3.05, 1.6], [2.95, 1.6]], fill: "h", solid: true, color: "a" } }, { note: { at: [3, 2.1], text: "sharp", anchor: "end" } }] },
      { say: { vi: "Dao cùn: lưỡi dày nên diện tích tiếp xúc lớn.", en: "The blunt knife: a thick edge, so a large contact area." },
        show: [{ poly: { pts: [[8.4, 4.5], [9.6, 4.5], [9.5, 1.6], [8.5, 1.6]], fill: "h", solid: true, color: "a" } }, { note: { at: [8.4, 2.1], text: "blunt", anchor: "end" } }] },
      { say: { vi: "Cùng lực trên diện tích nhỏ hơn thì áp suất lớn hơn: dao sắc cắt vào đất dễ dàng.", en: "The same force on a smaller area gives a bigger pressure: the sharp knife cuts in easily." },
        show: [{ calc: "pressure = force / area" }, { note: { at: [3.6, 2], text: "high pressure", anchor: "start", color: "b" } }, { note: { at: [9.8, 2], text: "low pressure", anchor: "start", color: "g" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.5", at: 7, page: 102,
    title: { vi: "Ví dụ mẫu: áp suất của con voi và của lốp xe đạp", en: "Worked examples: the pressure of an elephant and of a bicycle tyre" },
    graph: { x: [0, 12], y: [0, 6], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Con voi đứng trên bốn chân. Trọng lượng 50 000 N, tổng diện tích bốn bàn chân 0.4 m².", en: "An elephant stands on four feet. Its weight is 50 000 N and the four feet have a total area of 0.4 m²." },
        show: [{ rect: { from: [0.8, 3], to: [4.6, 4.8], fill: "h", solid: true, color: "a" } }, { rect: { from: [1, 2], to: [1.5, 3], fill: "h", solid: true, color: "a" } }, { rect: { from: [1.8, 2], to: [2.3, 3], fill: "h", solid: true, color: "a" } }, { rect: { from: [3.1, 2], to: [3.6, 3], fill: "h", solid: true, color: "a" } }, { rect: { from: [3.9, 2], to: [4.4, 3], fill: "h", solid: true, color: "a" } }, { arrow: { from: [2.7, 3.9], to: [2.7, 1.2] } }, { note: { at: [2.9, 1.4], text: "50 000 N", anchor: "start", color: "#d9483b" } }, { note: { at: [2.7, 5.3], text: "four feet: 0.4 m²" } }] },
      { say: { vi: "Áp suất = lực : diện tích. Diện tích tính bằng m² nên đơn vị là N/m².", en: "pressure = force ÷ area. The area is in m², so the unit is N/m²." },
        show: [{ calc: "pressure = 50 000 / 0.4 = 125 000 N/m²" }] },
      { say: { vi: "Xe đạp và người nặng tổng cộng 1000 N, chia đều cho hai lốp.", en: "A bicycle and its rider weigh 1000 N in total, shared equally by the two tyres." },
        show: [{ circle: { at: [7.4, 2], r: 1, fill: "a", color: "a" } }, { circle: { at: [10.4, 2], r: 1, fill: "a", color: "a" } }, { seg: { from: [7.4, 2], to: [8.9, 3.4], color: "a", width: 2 } }, { seg: { from: [8.9, 3.4], to: [10.4, 2], color: "a", width: 2 } }, { arrow: { from: [7.4, 1], to: [7.4, 0.2] } }, { arrow: { from: [10.4, 1], to: [10.4, 0.2] } }, { note: { at: [8.9, 5.3], text: "total weight 1000 N" } }, { calc: "weight on each tyre = 1000 / 2 = 500 N" }] },
      { say: { vi: "Mỗi lốp chạm đất 5 cm². Diện tích tính bằng cm² nên đơn vị là N/cm².", en: "Each tyre touches the ground over 5 cm². The area is in cm², so the unit is N/cm²." },
        show: [{ note: { at: [8.9, 0.15], text: "5 cm² each" } }, { calc: "pressure = 500 / 5 = 100 N/cm²" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.5", at: 8, page: 103,
    title: { vi: "Ví dụ mẫu: búa đóng đinh cần lực bao nhiêu?", en: "Worked example: what force must the hammer give?" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 217 },
    steps: [
      { say: { vi: "Búa đẩy chiếc đinh vào gỗ. Mũi đinh có diện tích 1.5 mm².", en: "A hammer pushes a nail into wood. The point of the nail has an area of 1.5 mm²." },
        show: [{ rect: { from: [0.5, 0.3], to: [11.5, 1.5], fill: "f", color: "f" } }, { note: { at: [10.8, 0.75], text: "wood", anchor: "end" } }, { rect: { from: [2.85, 1.5], to: [3.15, 3.6], fill: "h", solid: true, color: "a" } }, { rect: { from: [2.4, 3.6], to: [3.6, 3.8], fill: "h", solid: true, color: "a" } }, { rect: { from: [1.8, 4], to: [4.2, 4.8], fill: "a", solid: true, color: "a" } }, { note: { at: [3.4, 1.8], text: "point: 1.5 mm²", anchor: "start" } }] },
      { say: { vi: "Đinh chỉ đi vào gỗ khi áp suất đạt 50 N/mm².", en: "The nail only goes into the wood with a pressure of 50 N/mm²." },
        show: [{ note: { at: [7.5, 3.6], text: "pressure needed: 50 N/mm²" } }] },
      { say: { vi: "Từ áp suất = lực : diện tích, suy ra lực = áp suất × diện tích.", en: "From pressure = force ÷ area: force = pressure × area." },
        show: [{ calc: "force = pressure × area = 50 × 1.5 = 75 N" }, { arrow: { from: [4.7, 4.9], to: [4.7, 3.9] } }, { note: { at: [4.9, 4.3], text: "75 N", anchor: "start", color: "#d9483b" } }] }
    ]
  },
  // ---- 3.6 Pressure in liquids and gases ----
  {
    book: "s8", unit: 3, sec: "3.6", at: 1, page: 107,
    title: { vi: "Vì sao áp suất trong chất lỏng tăng theo độ sâu?", en: "Why does pressure in a liquid increase with depth?" },
    graph: { x: [0, 12], y: [0, 7], plain: true, equal: true, h: 303 },
    steps: [
      { say: { vi: "Một bể nước. Xét hai điểm: A gần mặt nước, B ở sâu hơn.", en: "A tank of water. Look at two places: A near the surface and B deeper down." },
        show: [{ rect: { from: [1, 0.5], to: [7, 6.2], fill: "g", color: "g" } }, { note: { at: [7.2, 6.2], text: "surface", anchor: "start" } }, { circle: { at: [4, 5], r: 0.15, fill: "a", solid: true, color: "a" } }, { note: { at: [4.3, 5], text: "A", anchor: "start" } }, { circle: { at: [4, 1.5], r: 0.15, fill: "a", solid: true, color: "a" } }, { note: { at: [4.3, 1.5], text: "B", anchor: "start" } }] },
      { say: { vi: "Phía trên A chỉ có một cột nước thấp; trọng lượng của nó đè lên A nhỏ.", en: "Above A there is only a short column of water; its weight pushing on A is small." },
        show: [{ rect: { from: [3.5, 5.1], to: [4.5, 6.2], fill: "c", color: "c" } }, { arrow: { from: [5.2, 6], to: [5.2, 5.2], color: "c" } }, { note: { at: [7.2, 5.3], text: "less water above", anchor: "start", color: "c" } }] },
      { say: { vi: "Phía trên B có nhiều nước hơn. Trọng lượng (do lực hấp dẫn) của lượng nước đó đẩy lên các hạt, nên lực lên chúng lớn hơn.", en: "Above B there is much more water. Its weight, caused by gravity, pushes on the particles, so the force on them is bigger." },
        show: [{ rect: { from: [1.4, 1.6], to: [2.4, 6.2], fill: "b", color: "b" } }, { arrow: { from: [2.9, 6], to: [2.9, 1.7], color: "b", width: 3 } }, { note: { at: [7.2, 2.2], text: "more water above", anchor: "start", color: "b" } }] },
      { say: { vi: "Các hạt chất lỏng chuyển động hỗn loạn theo mọi hướng, nên tại B áp suất như nhau theo mọi hướng.", en: "The particles of a liquid move randomly in all directions, so at B the pressure is the same in every direction." },
        show: [{ arrow: { from: [4, 1.5], to: [5.2, 1.5] } }, { arrow: { from: [4, 1.5], to: [2.8, 1.5] } }, { arrow: { from: [4, 1.5], to: [4, 2.7] } }, { arrow: { from: [4, 1.5], to: [4, 0.6] } }, { note: { at: [7.2, 1], text: "equal in all directions", anchor: "start" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.6", at: 3, page: 108,
    title: { vi: "Thổi bóng bay: hạt khí va chạm với thành bóng", en: "Blowing up a balloon: gas particles collide with the wall" },
    graph: { x: [0, 12], y: [0, 6], plain: true, equal: true, h: 260 },
    steps: [
      { say: { vi: "Lúc đầu, bóng chứa ít không khí; miệng bóng hở nên áp suất trong bằng áp suất ngoài.", en: "At first the balloon holds a little air; it is open, so the pressure inside equals the pressure outside." },
        show: [{ circle: { at: [3, 3], r: 1.3, fill: "e", color: "e" } }, { circle: { at: [2.6, 3.4], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.4, 2.6], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.2, 3.6], r: 0.12, fill: "g", solid: true, color: "g" } }, { note: { at: [3, 1.2], text: "a few particles" } }] },
      { say: { vi: "Thổi vào là thêm hạt khí. Các hạt chuyển động hỗn loạn và va chạm với thành bình chứa – ở đây là quả bóng.", en: "Blowing adds gas particles. They move randomly and collide with the walls of the container – here, the balloon." },
        show: [{ circle: { at: [8.5, 3], r: 2.4, fill: "e", color: "e" } }, { circle: { at: [7.6, 4], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [9.3, 4.2], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [8.2, 2.2], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [9.6, 2.5], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [7.2, 2.8], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [8.8, 3.3], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [10.2, 3.4], r: 0.12, fill: "g", solid: true, color: "g" } }, { circle: { at: [8, 1.3], r: 0.12, fill: "g", solid: true, color: "g" } }, { arrow: { from: [5, 3], to: [5.8, 3], color: "a" } }] },
      { say: { vi: "Mỗi lần va chạm, hạt tác dụng một lực nhỏ lên thành bóng.", en: "Each collision pushes on the wall with a small force." },
        show: [{ arrow: { from: [10.2, 3.4], to: [10.85, 3.4], color: "b" } }, { arrow: { from: [9.3, 4.2], to: [9.8, 4.9], color: "b" } }, { arrow: { from: [7.2, 2.8], to: [6.2, 2.7], color: "b" } }, { note: { at: [8.5, 5.7], text: "collisions with the wall", color: "b" } }] },
      { say: { vi: "Nhiều hạt hơn thì nhiều va chạm hơn, lực lên thành lớn hơn. Lực tác dụng lên một diện tích chính là áp suất – áp suất tăng và đẩy thành bóng ra ngoài.", en: "More particles mean more collisions and a bigger force on the wall. Force on an area is pressure – the pressure rises and pushes the wall outwards." },
        show: [{ calc: "more particles → more collisions → more force on the area → higher pressure" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.6", at: 6, page: 109,
    title: { vi: "Áp suất khí quyển thay đổi theo độ cao", en: "How atmospheric pressure changes with altitude" },
    graph: { x: [0, 12], y: [0, 7], plain: true, equal: true, h: 303 },
    steps: [
      { say: { vi: "Khí quyển – không khí – cao khoảng 400 km trên mực nước biển.", en: "The atmosphere – the air – reaches about 400 km above sea level." },
        show: [{ rect: { from: [0.5, 0.3], to: [11.5, 0.8], fill: "g", solid: true, color: "g" } }, { note: { at: [11.3, 0.05], text: "sea level", anchor: "end" } }, { rect: { from: [0.5, 0.8], to: [7, 6.6], fill: "g" } }, { note: { at: [7.2, 6.4], text: "about 400 km", anchor: "start" } }, { arrow: { from: [0.3, 0.8], to: [0.3, 6.6], color: "a" } }, { note: { at: [0.5, 3.8], text: "altitude", anchor: "start" } }] },
      { say: { vi: "Ở mực nước biển, phía trên ta có cả lớp khí quyển dày nhất: áp suất khí quyển lớn nhất, khoảng 100 000 N/m².", en: "At sea level the whole depth of the atmosphere is above us: atmospheric pressure is highest, about 100 000 N/m²." },
        show: [{ circle: { at: [2, 1.1], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [2.5, 1.3], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [3, 1.05], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [3.5, 1.35], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [4, 1.1], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [4.5, 1.3], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [5, 1.05], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [5.5, 1.35], r: 0.1, fill: "a", solid: true, color: "a" } }, { note: { at: [7.2, 1.2], text: "about 100 000 N/m²", anchor: "start", color: "b" } }] },
      { say: { vi: "Lên cao, mỗi 1 m³ không khí có ít hạt hơn: nồng độ hạt khí giảm.", en: "Higher up, each 1 m³ of air holds fewer particles: the concentration of gas particles falls." },
        show: [{ circle: { at: [2.5, 3.5], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [4, 3.8], r: 0.1, fill: "a", solid: true, color: "a" } }, { circle: { at: [5.5, 3.4], r: 0.1, fill: "a", solid: true, color: "a" } }, { note: { at: [7.2, 3.6], text: "fewer particles in 1 m³", anchor: "start" } }] },
      { say: { vi: "Và trọng lượng của không khí phía trên cũng nhỏ hơn. Vì vậy áp suất khí quyển giảm khi độ cao tăng.", en: "And the weight of the air above is smaller too. So atmospheric pressure falls as altitude increases." },
        show: [{ arrow: { from: [11.7, 1.6], to: [11.7, 5.4], color: "b" } }, { note: { at: [11.5, 5.75], text: "pressure falls", anchor: "end", color: "b" } }] }
    ]
  },
  // ---- 3.7 Particles on the move ----
  {
    book: "s8", unit: 3, sec: "3.7", at: 2, page: 115,
    title: { vi: "Hai chất khí khuếch tán qua van", en: "How two gases diffuse through a tap" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 217 },
    steps: [
      { say: { vi: "Hai bình nối với nhau qua một van đang đóng. Khí xanh ở bên trái, khí đỏ ở bên phải.", en: "Two flasks are joined by a closed tap. The blue gas is on the left and the red gas on the right." },
        show: [{ circle: { at: [3, 2.8], r: 2 } }, { circle: { at: [9, 2.8], r: 2 } }, { rect: { from: [5, 2.6], to: [7, 3], fill: "h" } }, { rect: { from: [5.8, 2.2], to: [6.2, 3.4], fill: "h", solid: true, color: "a" } }, { note: { at: [6, 4], text: "tap" } },
          { circle: { at: [2.2, 3.6], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.4, 3.9], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [2, 2.4], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.2, 2.8], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [4, 2.2], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [2.8, 1.5], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.9, 3.3], r: 0.15, fill: "g", solid: true, color: "g" } }, { circle: { at: [1.6, 3], r: 0.15, fill: "g", solid: true, color: "g" } },
          { circle: { at: [8.2, 3.6], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [9.4, 3.9], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [8, 2.4], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [9.2, 2.8], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [10, 2.2], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [8.8, 1.5], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [9.9, 3.3], r: 0.15, fill: "b", solid: true, color: "b" } }, { circle: { at: [7.6, 3], r: 0.15, fill: "b", solid: true, color: "b" } }] },
      { say: { vi: "Lúc này nồng độ khí xanh cao ở bên trái và bằng 0 ở bên phải; khí đỏ thì ngược lại.", en: "Now the blue gas has a high concentration on the left and zero on the right; the red gas is the other way round." },
        show: [{ note: { at: [3, 0.25], text: "blue: high | red: zero" } }, { note: { at: [9, 0.25], text: "blue: zero | red: high" } }] },
      { say: { vi: "Mở van. Các hạt chuyển động hỗn loạn, nên một số hạt của mỗi khí ngẫu nhiên đi qua chỗ van mở.", en: "The tap is opened. The particles move randomly, so some particles of each gas happen to pass through the open tap." },
        show: [{ rect: { from: [5.8, 2.2], to: [6.2, 3.4], fill: "h", color: "h" } }, { note: { at: [6, 1.5], text: "tap open" } }, { arrow: { from: [4.6, 2.65], to: [7.4, 2.65], color: "g" } }, { arrow: { from: [7.4, 2.95], to: [4.6, 2.95], color: "b" } }] },
      { say: { vi: "Mỗi khí đi từ nơi nồng độ cao sang nơi nồng độ thấp. Sau một thời gian, nồng độ mỗi khí ở hai bên bằng nhau và khuếch tán dừng lại – nhưng từng hạt vẫn tiếp tục chuyển động.", en: "Each gas moves from high to low concentration. After a while each gas has equal concentrations on both sides and diffusion stops – but every particle keeps moving." },
        show: [{ calc: "diffusion: higher concentration → lower concentration, until they are equal" }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.7", at: 5, page: 116,
    title: { vi: "Mực xanh khuếch tán trong nước", en: "Blue ink diffusing through water" },
    graph: { x: [0, 12], y: [0, 4.4], plain: true, equal: true, h: 191 },
    steps: [
      { say: { vi: "Nhỏ một ít mực xanh vào cốc nước. Lúc đầu mực tập trung một chỗ: nồng độ ở đó rất cao.", en: "A little blue ink is added to a glass of water. At first it stays in one place: the concentration there is very high." },
        show: [{ rect: { from: [0.5, 0.6], to: [2.5, 3.6], fill: "g", color: "g" } }, { circle: { at: [1.5, 3], r: 0.3, fill: "g", solid: true, color: "g" } }, { note: { at: [1.5, 0.15], text: "start" } }] },
      { say: { vi: "Các hạt chuyển động hỗn loạn nên mực lan dần từ nơi nồng độ cao sang nơi nồng độ thấp.", en: "The particles move at random, so the ink spreads from high to low concentration." },
        show: [{ rect: { from: [3.5, 0.6], to: [5.5, 3.6], fill: "g", color: "g" } }, { circle: { at: [4.5, 2.7], r: 0.7, fill: "g", solid: true, color: "g" } }, { rect: { from: [6.5, 0.6], to: [8.5, 3.6], fill: "g", color: "g" } }, { rect: { from: [6.6, 1.2], to: [8.4, 3.5], fill: "g", color: "g" } }, { arrow: { from: [2.7, 2.1], to: [3.3, 2.1], color: "a" } }, { arrow: { from: [5.7, 2.1], to: [6.3, 2.1], color: "a" } }] },
      { say: { vi: "Cuối cùng mực khuếch tán đều khắp nước: nồng độ như nhau ở mọi chỗ.", en: "In the end the ink has diffused evenly through the water: the same concentration everywhere." },
        show: [{ rect: { from: [9.5, 0.6], to: [11.5, 3.6], fill: "g", solid: true, color: "g" } }, { arrow: { from: [8.7, 2.1], to: [9.3, 2.1], color: "a" } }, { note: { at: [10.5, 0.15], text: "evenly spread" } }] }
    ]
  },
  {
    book: "s8", unit: 3, sec: "3.7", at: 6, page: 116,
    title: { vi: "Tốc độ khuếch tán: trà trong nước nóng và nước lạnh", en: "Speed of diffusion: tea in hot water and in cold water" },
    graph: { x: [0, 12], y: [0, 5], plain: true, equal: true, h: 217 },
    steps: [
      { say: { vi: "Hai cốc nước giống nhau, mỗi cốc một túi trà: một cốc nước lạnh, một cốc nước nóng.", en: "Two identical cups, each with a tea bag: one of cold water, one of hot water." },
        show: [{ rect: { from: [1, 0.6], to: [4.5, 4], fill: "c", color: "c" } }, { rect: { from: [7.5, 0.6], to: [11, 4], fill: "b", color: "b" } }, { note: { at: [2.75, 0.15], text: "cold water" } }, { note: { at: [9.25, 0.15], text: "hot water" } }, { rect: { from: [2.4, 2.8], to: [3.1, 3.6], fill: "f", solid: true, color: "f" } }, { rect: { from: [8.9, 2.8], to: [9.6, 3.6], fill: "f", solid: true, color: "f" } }] },
      { say: { vi: "Trong nước nóng, các hạt chuyển động nhanh hơn nên trà lan ra nhanh hơn.", en: "In hot water the particles move faster, so the tea spreads out faster." },
        show: [{ circle: { at: [2.75, 3.1], r: 0.7, fill: "f", color: "f" } }, { rect: { from: [7.6, 0.7], to: [10.9, 3.9], fill: "f", color: "f" } }] },
      { say: { vi: "Tốc độ khuếch tán phụ thuộc chênh lệch nồng độ và nhiệt độ: chênh lệch càng lớn, nhiệt độ càng cao thì khuếch tán càng nhanh.", en: "The speed of diffusion depends on the difference in concentration and on the temperature: a bigger difference or a higher temperature means faster diffusion." },
        show: [{ calc: "higher temperature → faster particles → faster diffusion" }] }
    ]
  }
);
