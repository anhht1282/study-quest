// 📖 Book figures of Unit 6 "Light" (Science Learner's Book 8, pages 190–232), redrawn and played step by step.
// Every label and number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
// The figures stop before the answers to the book's own questions.
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  var R = function (v) { return Math.round(v * 1000) / 1000; };
  // point at distance d from (x, y) in direction a degrees (anticlockwise from +x)
  var at = function (x, y, d, a) { var q = a * Math.PI / 180; return [R(x + d * Math.cos(q)), R(y + d * Math.sin(q))]; };
  var SPEC = ["#e53935", "#fb8c00", "#fdd835", "#43a047", "#1e88e5", "#3949ab", "#8e24aa"];
  // hatching on the back of a mirror lying along y from x1 to x2 (hatch below)
  var hatch = function (x1, x2, y) {
    var out = [{ seg: { from: [x1, y], to: [x2, y], color: "a", width: 2.4 } }];
    for (var x = x1 + 0.25; x <= x2; x += 0.35) out.push({ seg: { from: [R(x), y], to: [R(x - 0.2), R(y - 0.25)], color: "a", width: 0.8 } });
    return out;
  };
  var cross = function (x, y) { return [{ seg: { from: [x - 0.1, y - 0.1], to: [x + 0.1, y + 0.1], color: "a", width: 1.2 } }, { seg: { from: [x - 0.1, y + 0.1], to: [x + 0.1, y - 0.1], color: "a", width: 1.2 } }]; };
  // circle as a list of points (for outlines and intersections)
  var ring = function (cx, cy, r, n) { var p = []; for (var i = 0; i < (n || 48); i++) p.push(at(cx, cy, r, i * 360 / (n || 48))); return p; };
  var inside = function (p, c) { return Math.pow(p[0] - c[0], 2) + Math.pow(p[1] - c[1], 2) <= c[2] * c[2] + 1e-9; };
  // the region inside all the given circles [cx, cy, r], as a polygon (convex, so sort by angle)
  var meet = function (cs) {
    var pts = [];
    cs.forEach(function (c, k) { ring(c[0], c[1], c[2], 120).forEach(function (p) { if (cs.every(function (o, j) { return j === k || inside(p, o); })) pts.push(p); }); });
    var mx = 0, my = 0; pts.forEach(function (p) { mx += p[0]; my += p[1]; }); mx /= pts.length; my /= pts.length;
    return pts.sort(function (a, b) { return Math.atan2(a[1] - my, a[0] - mx) - Math.atan2(b[1] - my, b[0] - mx); });
  };

  // ---------- 6.1 Drawing ray diagrams (p. 192) ----------
  var P = [5, 1], I0 = at(5, 1, 5.2, 130), Imid = at(5, 1, 2.6, 130), Rend = at(5, 1, 5.2, 50);
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.1", at: 6, page: 192,
    title: { vi: "Vẽ sơ đồ tia phản xạ trên gương phẳng theo từng bước", en: "Drawing a ray diagram for a plane mirror, step by step" },
    graph: { x: [0, 10], y: [0, 5.6], plain: true, equal: true, h: 300 },
    steps: [
      { say: { vi: "Bước 1: vẽ gương phẳng (mặt sau có gạch chéo) và tia tới, có mũi tên chỉ hướng. Luôn dùng thước kẻ.", en: "Step 1: draw the plane mirror (hatching on the back) and the incident ray with an arrowhead. Always use a ruler." },
        show: hatch(1, 9, 1).concat([{ note: { at: [9.3, 0.6], text: "plane mirror", anchor: "end" } }, { arrow: { from: I0, to: Imid, color: "#c0392b" } }, { note: { at: [1.1, 4.2], text: "incident ray", anchor: "start" } }]) },
      { say: { vi: "Bước 2: dùng thước kéo dài tia tới cho đến khi nó gặp gương.", en: "Step 2: with the ruler, extend the incident ray until it meets the mirror." },
        show: [{ seg: { from: Imid, to: P, color: "#c0392b", width: 2 } }] },
      { say: { vi: "Bước 3: dùng thước đo góc hoặc ê ke vẽ pháp tuyến vuông góc với gương tại điểm tia tới gặp gương. Vẽ nét đứt để khỏi nhầm với tia sáng.", en: "Step 3: with a protractor or set square, draw the normal at 90° to the mirror where the ray meets it. Make it dashed so it is not mistaken for a ray." },
        show: [{ seg: { from: P, to: [5, 5.2], dash: true, color: "h" } }, { note: { at: [5, 5.45], text: "normal" } }, { arc: { at: P, from: 0, to: 90, r: 14, color: "h" } }] },
      { say: { vi: "Bước 4: đo góc giữa tia tới và pháp tuyến. Đó là góc tới, kí hiệu i. Ở đây i = 40°.", en: "Step 4: measure the angle between the incident ray and the normal. This is the angle of incidence, i. Here i = 40°." },
        show: [{ arc: { at: P, from: 90, to: 130, r: 40, label: "i", color: "a" } }, { note: { at: [2.4, 1.6], text: "angle of incidence i = 40°" } }] },
      { say: { vi: "Bước 5: ở phía bên kia pháp tuyến, đo một góc bằng góc tới – góc phản xạ r – rồi vẽ tia phản xạ đi ra khỏi gương, nhớ vẽ mũi tên.", en: "Step 5: on the other side of the normal, measure an equal angle – the angle of reflection, r – and draw the reflected ray leaving the mirror, with its arrowhead." },
        show: [{ arc: { at: P, from: 50, to: 90, r: 40, label: "r", color: "a" } }, { arrow: { from: P, to: Rend, color: "#c0392b" } }, { note: { at: [8.9, 4.2], text: "reflected ray", anchor: "end" } }, { note: { at: [7.6, 1.6], text: "angle of reflection r = 40°" } }] }
    ]
  });

  // ---------- 6.1 The car mirror (p. 191) ----------
  var C = [2.3, 1.6], M = [6.1, 4.6], E = [7.2, 4.2];
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.1", at: 4, page: 191,
    title: { vi: "Người lái ô tô nhìn thấy người đi xe đạp nhờ gương xe", en: "The driver of the car sees the cyclist by using the mirror" },
    graph: { x: [0, 10], y: [0, 7], plain: true, equal: true, h: 364 },
    steps: [
      { say: { vi: "Nhìn từ trên xuống: một chiếc ô tô đang đi lên phía trên, gương xe gắn ở bên trái.", en: "Seen from above: a car driving up the page, with a mirror on its left side." },
        show: [{ rect: { from: [6.5, 2.4], to: [8.6, 6.6], fill: "#d9534f", solid: true, color: "#8b2a27" } }, { rect: { from: [6.8, 5.2], to: [8.3, 5.9], fill: "#3b4652", solid: true, color: "#3b4652" } },
          { seg: { from: [5.75, 4.55], to: [6.45, 4.65], color: "#4aa3df", width: 4 } }, { seg: { from: [6.45, 4.65], to: [6.5, 4.65], color: "a", width: 2 } },
          { circle: { at: E, r: 0.22, fill: "#f2d2a9", solid: true, color: "#6b4a2b" } },
          { note: { at: [5.6, 5.4], text: "car mirror", anchor: "end" } }, { note: { at: [9.9, 3.8], text: "driver", anchor: "end" } }, { seg: { from: [7.45, 4.15], to: [9.1, 3.95], color: "a", width: 0.8 } }] },
      { say: { vi: "Phía sau là một người đi xe đạp. Ánh sáng Mặt Trời phản xạ từ người đi xe đạp.", en: "Behind is a cyclist. Light from the Sun is reflected from the cyclist." },
        show: [{ seg: { from: [2.3, 0.3], to: [2.3, 2.6], color: "#444", width: 3 } }, { circle: { at: C, r: 0.2, fill: "#f2a94a", solid: true, color: "#5b5fc7" } },
          { note: { at: [2.3, 0.05], text: "cyclist" } }, { circle: { at: [0.8, 6.3], r: 0.4, fill: "#f6c343", solid: true, color: "#c99a17" } }, { note: { at: [1.5, 6.6], text: "Sun", anchor: "start" } },
          { arrow: { from: [1.0, 5.9], to: [2.1, 2.0], color: "#c99a17" } }] },
      { say: { vi: "Ánh sáng đi từ người đi xe đạp đến gương: đó là tia tới trên gương.", en: "Light travels from the cyclist to the mirror: this is the incident ray on the mirror." },
        show: [{ arrow: { from: C, to: M, color: "#2e8b57" } }, { note: { at: [4.0, 2.35], text: "incident ray", color: "#2e8b57", anchor: "start" } }] },
      { say: { vi: "Gương phản xạ ánh sáng vào mắt người lái. Nhờ vậy người lái thấy được người đi xe đạp ở phía sau mà không cần quay đầu.", en: "The mirror reflects the light into the driver's eye, so the driver sees the cyclist behind without turning round." },
        show: [{ arrow: { from: M, to: [7.0, 4.27], color: "#2e8b57" } }, { note: { at: [7.55, 2.0], text: "reflected ray", color: "#2e8b57" } }, { seg: { from: [7.4, 2.2], to: [6.6, 4.35], color: "#2e8b57", width: 0.8 } }] }
    ]
  });

  // ---------- 6.1 Measuring angles of incidence and reflection (pp. 194–195) ----------
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.1", at: 9, page: 194,
    title: { vi: "Thí nghiệm đo góc tới và góc phản xạ (nhìn từ trên xuống)", en: "Measuring angles of incidence and reflection (seen from above)" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Đặt tờ giấy trắng lên bàn. Dựng gương phẳng thẳng đứng ở một cạnh giấy, giữ bằng đất nặn. Làm phòng càng tối càng tốt.", en: "Put white paper on the bench. Stand the plane mirror upright at one side of the paper, held by modelling clay. Make the room as dark as possible." },
        show: [{ rect: { from: [0.6, 0.3], to: [9.4, 4.6], fill: "#ffffff", solid: true, color: "h" } }, { rect: { from: [2.6, 4.6], to: [7.4, 4.95], fill: "#c9d6df", solid: true, color: "a" } },
          { circle: { at: [2.8, 4.6], r: 0.17, fill: "#a07850", solid: true, color: "#a07850" } }, { circle: { at: [7.2, 4.6], r: 0.17, fill: "#a07850", solid: true, color: "#a07850" } },
          { note: { at: [5, 5.3], text: "mirror" } }, { note: { at: [8.6, 5.3], text: "modelling clay" } }, { note: { at: [8.9, 0.55], text: "white paper", anchor: "end" } }] },
      { say: { vi: "Dùng bút chì đánh dấu vị trí mặt trước của gương trên giấy. Dùng thước đo góc vẽ một pháp tuyến tại mặt gương.", en: "Mark the front of the mirror on the paper with a pencil. Use the protractor to draw a normal at the mirror surface." },
        show: [{ seg: { from: [2.6, 4.58], to: [7.4, 4.58], color: "a", width: 1.5 } }, { seg: { from: [5, 4.58], to: [5, 1.2], dash: true, color: "h" } }, { note: { at: [5.2, 1.0], text: "normal", anchor: "start" } }] },
      { say: { vi: "Dùng hộp chiếu tia chiếu một tia sáng vào đúng chỗ pháp tuyến gặp mặt gương.", en: "Use the ray box to direct a ray of light onto the mirror where the normal meets the mirror surface." },
        show: [{ rect: { from: [1.2, 0.8], to: [2.0, 1.35], fill: "#555", solid: true, color: "#555" } }, { note: { at: [1.6, 0.55], text: "ray box" } },
          { arrow: { from: [2.0, 1.4], to: [5, 4.58], color: "#e0a800" } }, { arrow: { from: [5, 4.58], to: [8.0, 1.4], color: "#e0a800" } }] },
      { say: { vi: "Đánh dấu chéo bằng bút chì trên đường đi của tia tới và tia phản xạ.", en: "Make pencil crosses on the paper to mark where the incident and reflected rays are." },
        show: cross(3.0, 2.46).concat(cross(4.0, 3.52), cross(7.0, 2.46), cross(6.0, 3.52), [{ note: { at: [8.5, 3.2], text: "pencil marks" } }]) },
      { say: { vi: "Tắt hộp chiếu, bỏ gương ra, nối các dấu bằng thước để có sơ đồ tia. Đo góc tới i và góc phản xạ r rồi ghi lại.", en: "Switch the ray box off, remove the mirror and join the marks to make a ray diagram. Measure the angle of incidence i and the angle of reflection r, and record them." },
        show: [{ arc: { at: [5, 4.58], from: 227, to: 270, r: 34, label: "i", color: "a" } }, { arc: { at: [5, 4.58], from: 270, to: 313, r: 34, label: "r", color: "a" } }] },
      { say: { vi: "Lặp lại với ít nhất bốn góc tới khác, mỗi lần dùng giấy mới hoặc một chỗ khác trên tờ giấy. Kết quả ghi vào bảng hai cột có đơn vị.", en: "Repeat for at least four more angles of incidence, on new paper or a new area each time. Record the results in a two-column table with units." },
        show: [{ note: { at: [5, 5.75], text: "angle of incidence | angle of reflection  (°)" } }] }
    ]
  });

  // ---------- 6.2 Speed of light in three media (p. 198) ----------
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.2", at: 2, page: 198,
    title: { vi: "Tốc độ ánh sáng thay đổi theo môi trường", en: "How the speed of light changes with the medium" },
    grid: { rows: [["Medium", "Speed of light in km/s"], ["air", "300 000"], ["water", "225 000"], ["glass", "200 000"]], head: 1, hide: [[1, 1], [2, 1], [3, 1]] },
    graph: { x: [0, 10], y: [0, 3.4], plain: true, equal: true, h: 177 },
    steps: [
      { say: { vi: "Bảng của sách: ba môi trường ánh sáng truyền qua – không khí, nước và thuỷ tinh.", en: "The book's table: three media that light passes through – air, water and glass." },
        show: [{ note: { at: [1.3, 2.75], text: "air", anchor: "end" } }, { note: { at: [1.3, 1.75], text: "water", anchor: "end" } }, { note: { at: [1.3, 0.75], text: "glass", anchor: "end" } }] },
      { say: { vi: "Trong không khí ánh sáng đi rất nhanh: 300 000 km/s.", en: "In air light travels very fast: 300 000 km/s." },
        show: [{ reveal: [[1, 1]] }, { rect: { from: [1.5, 2.5], to: [8.5, 3.1], fill: "#9ecae1", solid: true, color: "#9ecae1" } }, { note: { at: [8.6, 2.75], text: "300 000", anchor: "start" } }] },
      { say: { vi: "Khi đi từ không khí vào nước, ánh sáng chậm lại: 225 000 km/s.", en: "When light passes from air into water it slows down: 225 000 km/s." },
        show: [{ reveal: [[2, 1]] }, { rect: { from: [1.5, 1.5], to: [6.75, 2.1], fill: "#4292c6", solid: true, color: "#4292c6" } }, { note: { at: [6.85, 1.75], text: "225 000", anchor: "start" } }] },
      { say: { vi: "Trong thuỷ tinh ánh sáng còn chậm hơn nữa: 200 000 km/s. Sự thay đổi tốc độ này có thể làm ánh sáng đổi hướng.", en: "In glass light is slower still: 200 000 km/s. This change of speed can make light change direction." },
        show: [{ reveal: [[3, 1]] }, { rect: { from: [1.5, 0.5], to: [6.167, 1.1], fill: "#2171b5", solid: true, color: "#2171b5" } }, { note: { at: [6.27, 0.75], text: "200 000", anchor: "start" } }] }
    ]
  });

  // ---------- 6.2 The roller-skate model (p. 198) ----------
  var axle = function (cx, cy, a) {
    var p = at(cx, cy, 0.55, a), q = at(cx, cy, 0.55, a + 180);
    return [{ seg: { from: p, to: q, color: "#555", width: 3 } }, { circle: { at: p, r: 0.15, fill: "#f39c12", solid: true, color: "#7a4a00" } }, { circle: { at: q, r: 0.15, fill: "#f39c12", solid: true, color: "#7a4a00" } }];
  };
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.2", at: 3, page: 198,
    title: { vi: "Mô hình giày patin: vì sao đổi tốc độ làm đổi hướng", en: "The roller-skate model: why a change of speed changes direction" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Em đi giày patin với tốc độ không đổi trên mặt cứng. Phía trước là bãi cỏ, nơi bánh xe lăn chậm hơn.", en: "You are on roller skates moving at a constant speed on a hard surface. Ahead is grass, where wheels roll more slowly." },
        show: [{ rect: { from: [0, 3], to: [10, 6], fill: "#cfcfcf", solid: true, color: "#cfcfcf" } }, { rect: { from: [0, 0], to: [10, 3], fill: "#8fd17a", solid: true, color: "#8fd17a" } },
          { note: { at: [9.8, 5.6], text: "hard surface: fast", anchor: "end" } }, { note: { at: [0.2, 0.3], text: "grass: slow", anchor: "start" } }].concat(axle(2, 5.4, 37), axle(2.9, 4.2, 37)) },
      { say: { vi: "Một bánh xe chạm cỏ trước và bị chậm lại, bánh kia vẫn chạy nhanh trên mặt cứng.", en: "One skate reaches the grass first and slows down; the other is still fast on the hard surface." },
        show: axle(3.5, 3.4, 37).concat([{ mark: { at: [3.06, 3.07], label: "slows first", left: true } }]) },
      { say: { vi: "Vì một bên chậm hơn bên kia, em bị rẽ sang hướng mới.", en: "Because one side is slower than the other, you turn onto a new direction." },
        show: axle(4.0, 2.3, -24).concat(axle(4.4, 1.2, -24), [{ seg: { from: [3.5, 3.4], to: [5.6, 0.6], dash: true, color: "h" } }, { note: { at: [6.4, 0.9], text: "straight on", color: "h" } }, { arrow: { from: [3.5, 3.4], to: [4.5, 0.75], color: "g" } }, { note: { at: [4.9, 2.2], text: "new direction", anchor: "start", color: "g" } }]) },
      { say: { vi: "Tia sáng đi từ không khí vào thuỷ tinh hay nước cũng vậy: một bên tia chậm lại trước nên tia đổi hướng. Đó là khúc xạ.", en: "A ray of light passing from air into glass or water does the same: one side of the ray slows first, so it changes direction. This is refraction." },
        show: [] }
    ]
  });

  // ---------- 6.2 Air into glass or water (p. 199) ----------
  var Q = [5, 3], A1 = at(5, 3, 3.6, 140), B1 = at(5, 3, 3.0, -60), S1 = at(5, 3, 2.6, -40);
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.2", at: 4, page: 199,
    title: { vi: "Ánh sáng đi từ không khí vào thuỷ tinh hoặc nước: lệch lại gần pháp tuyến", en: "Light passing from air into glass or water is bent towards the normal" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Mặt phân cách giữa không khí (phía trên) và thuỷ tinh hoặc nước (phía dưới).", en: "The boundary between air (above) and glass or water (below)." },
        show: [{ rect: { from: [0.3, 0.2], to: [9.7, 3], fill: "#cfe8f5", solid: true, color: "#cfe8f5" } }, { seg: { from: [0.3, 3], to: [9.7, 3], color: "a", width: 1.6 } }, { note: { at: [0.5, 3.3], text: "air", anchor: "start" } }, { note: { at: [0.5, 2.6], text: "glass or water", anchor: "start" } }] },
      { say: { vi: "Tia tới đi đến mặt phân cách. Vẽ pháp tuyến nét đứt tại điểm tới.", en: "The incident ray arrives at the boundary. Draw the normal, dashed, where it meets the surface." },
        show: [{ arrow: { from: A1, to: Q, color: "#c0392b" } }, { note: { at: [1.5, 5.6], text: "incident ray" } }, { seg: { from: [5, 0.3], to: [5, 5.7], dash: true, color: "h" } }, { note: { at: [5.5, 5.75], text: "normal", anchor: "start" } }] },
      { say: { vi: "Nếu tia cứ đi thẳng, nó sẽ theo đường chấm này.", en: "If the ray just carried on in a straight line, it would go along this dotted line." },
        show: [{ seg: { from: Q, to: S1, dash: true, color: "h" } }, { note: { at: [7.6, 1.2], text: "straight on", color: "h" } }] },
      { say: { vi: "Nhưng ánh sáng chậm lại trong thuỷ tinh hoặc nước nên bị lệch lại gần pháp tuyến: tia khúc xạ gần pháp tuyến hơn đường chấm.", en: "But light slows down in glass or water, so it is bent towards the normal: the refracted ray is closer to the normal than the dotted line." },
        show: [{ arrow: { from: Q, to: B1, color: "#c0392b" } }, { note: { at: [6.6, 0.45], text: "refracted ray", anchor: "start" } }] },
      { say: { vi: "Cả hai góc đều đo từ pháp tuyến. Khi đi từ không khí vào thuỷ tinh hoặc nước, góc tới lớn hơn góc khúc xạ.", en: "Both angles are measured from the normal. From air into glass or water, the angle of incidence is greater than the angle of refraction." },
        show: [{ arc: { at: Q, from: 90, to: 140, r: 40, label: "i", color: "a" } }, { arc: { at: Q, from: 270, to: 300, r: 40, label: "r", color: "a" } },
          { note: { at: [8.2, 5.2], text: "i: angle of incidence" } }, { note: { at: [8.2, 4.6], text: "r: angle of refraction" } }] }
    ]
  });

  // ---------- 6.2 Glass or water into air (p. 199) ----------
  var A2 = at(5, 3, 3.0, 240), B2 = at(5, 3, 3.6, 41), S2 = at(5, 3, 2.6, 60);
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.2", at: 5, page: 199,
    title: { vi: "Ánh sáng đi từ thuỷ tinh hoặc nước ra không khí: lệch ra xa pháp tuyến", en: "Light passing from glass or water into air is bent away from the normal" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Lần này tia sáng đi từ dưới lên: từ thuỷ tinh hoặc nước ra không khí.", en: "This time the ray travels upwards: from glass or water into air." },
        show: [{ rect: { from: [0.3, 0.2], to: [9.7, 3], fill: "#cfe8f5", solid: true, color: "#cfe8f5" } }, { seg: { from: [0.3, 3], to: [9.7, 3], color: "a", width: 1.6 } }, { note: { at: [0.5, 3.3], text: "air", anchor: "start" } }, { note: { at: [0.5, 2.6], text: "glass or water", anchor: "start" } },
          { arrow: { from: A2, to: Q, color: "#c0392b" } }, { note: { at: [2.4, 0.5], text: "incident ray" } }, { seg: { from: [5, 0.3], to: [5, 5.7], dash: true, color: "h" } }, { note: { at: [4.8, 5.75], text: "normal", anchor: "end" } }] },
      { say: { vi: "Nếu tia cứ đi thẳng, nó sẽ theo đường chấm.", en: "If the ray just carried on in a straight line, it would follow the dotted line." },
        show: [{ seg: { from: Q, to: S2, dash: true, color: "h" } }] },
      { say: { vi: "Ánh sáng nhanh lên khi ra không khí nên bị lệch ra xa pháp tuyến: tia khúc xạ xa pháp tuyến hơn đường chấm.", en: "Light speeds up as it passes into air, so it is bent away from the normal: the refracted ray is further from the normal than the dotted line." },
        show: [{ arrow: { from: Q, to: B2, color: "#c0392b" } }, { note: { at: [8.9, 5.6], text: "refracted ray" } }] },
      { say: { vi: "Đo cả hai góc từ pháp tuyến: khi ra không khí, góc khúc xạ lớn hơn góc tới.", en: "Measure both angles from the normal: going into air, the angle of refraction is greater than the angle of incidence." },
        show: [{ arc: { at: Q, from: 240, to: 270, r: 40, label: "i", color: "a" } }, { arc: { at: Q, from: 41, to: 90, r: 40, label: "r", color: "a" } }] }
    ]
  });

  // ---------- 6.2 Drawing accurate ray diagrams (p. 202) ----------
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.2", at: 9, page: 202,
    title: { vi: "Vẽ sơ đồ tia chính xác với khối thuỷ tinh (nhìn từ trên xuống)", en: "Drawing accurate ray diagrams with a glass block (seen from above)" },
    graph: { x: [0, 10], y: [0, 7], plain: true, equal: true, h: 364 },
    steps: [
      { say: { vi: "Đặt khối thuỷ tinh hình hộp chữ nhật lên tờ giấy trắng lớn. Dùng bút chì vẽ viền quanh khối.", en: "Put the rectangular glass block on a large sheet of white paper. Use the pencil to draw around the block." },
        show: [{ rect: { from: [3.4, 2.4], to: [9.6, 6.8], fill: "#ffffff", solid: true, color: "h" } }, { rect: { from: [5.4, 4.0], to: [8.2, 5.6], fill: "#cfe8f5", solid: true, color: "a" } },
          { note: { at: [6.8, 6.2], text: "rectangular glass block" } }, { note: { at: [9.4, 2.65], text: "large sheet of white paper", anchor: "end" } }] },
      { say: { vi: "Bật hộp chiếu tia và đặt nó sao cho tia sáng tạo một góc với mặt khối thuỷ tinh.", en: "Switch on the ray box and position it so the light ray makes an angle with the glass surface." },
        show: [{ poly: { pts: [[1.4, 0.6], [2.1, 1.3], [2.6, 0.8], [1.9, 0.1]], fill: "#666", solid: true, color: "#666" } }, { note: { at: [3.1, 0.4], text: "ray box", anchor: "start" } },
          { rect: { from: [0.2, 0.2], to: [1.1, 0.8], fill: "#dddddd", solid: true, color: "a" } }, { note: { at: [0.65, 1.1], text: "power supply" } },
          { arrow: { from: [2.4, 1.1], to: [6.0, 4.0], color: "#e0a800" } }] },
      { say: { vi: "Đánh dấu vị trí tia tới ở hai chỗ: cách khối khoảng 5 cm và tại chỗ tia gặp khối.", en: "Mark the incident ray in two places: about 5 cm from the block, and where it meets the block." },
        show: cross(4.4, 2.71).concat(cross(6.0, 4.0), [{ note: { at: [3.85, 3.05], text: "5 cm" } }]) },
      { say: { vi: "Làm tương tự với tia ló ra ở mặt bên kia, rồi tắt hộp chiếu, nhấc khối ra, nối các tia bằng thước, vẽ pháp tuyến ở cả hai mặt và đo các góc. Lặp lại với góc khác, kể cả góc tới bằng không.", en: "Do the same for the ray leaving the other side. Then switch off, lift the block, join the rays with the ruler, draw a normal at both surfaces and measure the angles. Repeat with other angles, including an angle of incidence of zero." },
        show: [{ seg: { from: [6.0, 3.0], to: [6.0, 4.6], dash: true, color: "h" } }, { note: { at: [6.2, 3.2], text: "normal", anchor: "start" } }] }
    ]
  });

  // ---------- 6.3 Dispersion by a triangular prism (p. 205) ----------
  var E3 = [3.675, 2.17], X3 = [5.25, 2.3];
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.3", at: 4, page: 205,
    title: { vi: "Lăng kính tam giác tán sắc ánh sáng trắng", en: "A triangular prism disperses white light" },
    graph: { x: [0, 10], y: [0, 4.6], plain: true, equal: true, h: 240 },
    steps: [
      { say: { vi: "Một lăng kính thuỷ tinh hình tam giác – một khối đặc giống khối Newton đã dùng năm 1666.", en: "A triangular glass prism – a solid block like the one Newton used in 1666." },
        show: [{ poly: { pts: [[3, 1], [6, 1], [4.5, 3.6]], fill: "#cfe8f5", solid: true, color: "#5f7380" } }, { note: { at: [4.5, 0.6], text: "triangular prism" } }] },
      { say: { vi: "Một tia sáng trắng chiếu vào lăng kính.", en: "A ray of white light shines onto the prism." },
        show: [{ arrow: { from: [0.3, 1.6], to: E3, color: "#888" } }, { note: { at: [1.3, 2.1], text: "white light" } }] },
      { say: { vi: "Ánh sáng bị khúc xạ khi đi vào lăng kính.", en: "The light is refracted as it enters the prism." },
        show: [{ seg: { from: E3, to: X3, color: "#bbbbbb", width: 3 } }] },
      { say: { vi: "Khi ra khỏi lăng kính, mỗi màu bị khúc xạ qua một góc hơi khác nhau, nên các màu tách ra: đó là tán sắc.", en: "As it leaves, each colour is refracted through a slightly different angle, so the colours spread out: this is dispersion." },
        show: SPEC.map(function (c, i) { return { seg: { from: X3, to: [9.3, R(2.95 - i * 0.2)], color: c, width: 2.5 } }; }).concat([{ seg: { from: [9.45, 1.4], to: [9.45, 3.2], color: "a", width: 3 } }, { note: { at: [9.45, 3.45], text: "screen" } }]) },
      { say: { vi: "Màu tím bị khúc xạ qua góc lớn nhất, màu đỏ qua góc nhỏ nhất. Dải màu từ đỏ đến tím là quang phổ.", en: "Violet light is refracted through the largest angle and red light through the smallest. The band of colours from red to violet is a spectrum." },
        show: [{ note: { at: [7.4, 3.25], text: "red: smallest angle", color: "#c62828" } }, { note: { at: [7.4, 1.1], text: "violet: largest angle", color: "#7b1fa2" } }] }
    ]
  });

  // ---------- 6.3 Seeing a rainbow (p. 206) ----------
  var bow = SPEC.map(function (c, i) { var r = 3.4 - i * 0.12, pts = []; for (var a = 15; a <= 165; a += 10) pts.push(at(7.4, 0.4, r, a)); return { curve: { pts: pts, color: c } }; });
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.3", at: 5, page: 206,
    title: { vi: "Ba điều kiện để thấy cầu vồng", en: "Three things you need to see a rainbow" },
    graph: { x: [0, 11], y: [0, 6], plain: true, equal: true, h: 284 },
    steps: [
      { say: { vi: "Một người đứng nhìn bầu trời.", en: "A person stands looking at the sky." },
        show: [{ seg: { from: [0, 0.4], to: [11, 0.4], color: "a" } }, { circle: { at: [2.6, 1.9], r: 0.22, fill: "#f2d2a9", solid: true, color: "a" } }, { seg: { from: [2.6, 1.68], to: [2.6, 0.95], color: "a", width: 2 } }, { seg: { from: [2.6, 0.95], to: [2.35, 0.4], color: "a", width: 2 } }, { seg: { from: [2.6, 0.95], to: [2.85, 0.4], color: "a", width: 2 } }] },
      { say: { vi: "Điều 1: Mặt Trời phải chiếu sáng để có ánh sáng mạnh.", en: "1: the Sun must be shining, to provide bright light." },
        show: [{ circle: { at: [0.8, 5.2], r: 0.45, fill: "#f6c343", solid: true, color: "#c99a17" } }, { note: { at: [1.5, 5.6], text: "Sun", anchor: "start" } }] },
      { say: { vi: "Điều 2: phải có mưa hoặc những giọt nước nhỏ trong không khí để tán sắc ánh sáng.", en: "2: there must be rain or small drops of water in the air, to cause dispersion of the light." },
        show: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { var x = 5.2 + (k * 1.37) % 4.6, y = 1.2 + (k * 2.11) % 3.6; return { seg: { from: [R(x), R(y)], to: [R(x - 0.08), R(y - 0.3)], color: "g" } }; }).concat([{ note: { at: [9.6, 5.5], text: "rain" } }]) },
      { say: { vi: "Điều 3: Mặt Trời phải ở sau lưng em, vì các giọt nước phản xạ ánh sáng bên trong chúng và hắt trở lại về phía em.", en: "3: the Sun must be behind you, because the water drops reflect the light inside them, back towards you." },
        show: [{ arrow: { from: [1.2, 4.9], to: [6.6, 3.4], color: "#c99a17" } }, { arrow: { from: [6.6, 3.4], to: [2.8, 2.0], color: "#e53935" } }, { note: { at: [4.0, 4.7], text: "sunlight" } }] },
      { say: { vi: "Khi có đủ ba điều kiện, em thấy cầu vồng: ánh sáng được tán sắc và phản xạ trong các giọt nước.", en: "With all three, you see a rainbow: the light is dispersed and reflected in the drops of water." },
        show: bow }
    ]
  });

  // ---------- 6.4 Adding colours of light (p. 210) ----------
  var cR = [5, 4.4, 1.65], cG = [6.1, 2.9, 1.65], cB = [3.9, 2.9, 1.65];
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.4", at: 1, page: 210,
    title: { vi: "Cộng các màu cơ bản của ánh sáng", en: "Adding the primary colours of light" },
    graph: { x: [0, 10], y: [0, 6.4], plain: true, equal: true, h: 333 },
    steps: [
      { say: { vi: "Ba chùm sáng có ba màu cơ bản chiếu lên tường. Đầu tiên: chùm đỏ.", en: "Three beams of light, each a different primary colour, shine on a wall. First, red." },
        show: [{ poly: { pts: ring(cR[0], cR[1], cR[2]), fill: "#ff0000", solid: true, color: "#ff0000" } }, { note: { at: [5, 5.3], text: "red", color: "#111111" } }] },
      { say: { vi: "Thêm chùm lục. Chỗ hai chùm chồng lên nhau: đỏ + lục = vàng.", en: "Add green. Where the beams overlap: red + green = yellow." },
        show: [{ poly: { pts: ring(cG[0], cG[1], cG[2]), fill: "#00ff00", solid: true, color: "#00ff00" } }, { poly: { pts: meet([cR, cG]), fill: "#ffff00", solid: true, color: "#ffff00" } }, { note: { at: [6.6, 2.3], text: "green", color: "#111111" } }, { note: { at: [6.05, 3.75], text: "yellow", color: "#111111" } }] },
      { say: { vi: "Thêm chùm lam. Đỏ + lam = đỏ cánh sen (magenta); lam + lục = lục lam (cyan).", en: "Add blue. Red + blue = magenta; blue + green = cyan." },
        show: [{ poly: { pts: ring(cB[0], cB[1], cB[2]), fill: "#0000ff", solid: true, color: "#0000ff" } }, { poly: { pts: meet([cR, cB]), fill: "#ff00ff", solid: true, color: "#ff00ff" } }, { poly: { pts: meet([cB, cG]), fill: "#00ffff", solid: true, color: "#00ffff" } },
          { poly: { pts: meet([cR, cG]), fill: "#ffff00", solid: true, color: "#ffff00" } }, { note: { at: [3.4, 2.3], text: "blue", color: "#111111" } }, { note: { at: [3.95, 3.75], text: "magenta", color: "#111111" } }, { note: { at: [5, 2.0], text: "cyan", color: "#111111" } }, { note: { at: [6.05, 3.75], text: "yellow", color: "#111111" } }] },
      { say: { vi: "Ở giữa, cả ba màu chồng lên nhau: đỏ + lục + lam = trắng.", en: "In the middle all three overlap: red + green + blue = white." },
        show: [{ poly: { pts: meet([cR, cG, cB]), fill: "#ffffff", solid: true, color: "#ffffff" } }, { note: { at: [5, 3.3], text: "white", color: "#111111" } }] }
    ]
  });

  // ---------- 6.4 A red filter (p. 211) ----------
  var seven = function (x1, x2, y0) { return SPEC.map(function (c, i) { return { arrow: { from: [x1, R(y0 - i * 0.4)], to: [x2, R(y0 - i * 0.4)], color: c } }; }); };
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.4", at: 4, page: 211,
    title: { vi: "Tấm lọc đỏ: chỉ ánh sáng đỏ được truyền qua", en: "A red filter: only red light is transmitted" },
    graph: { x: [0, 10], y: [0, 4.4], plain: true, equal: true, h: 229 },
    steps: [
      { say: { vi: "Ánh sáng trắng từ bóng đèn gồm bảy màu: đỏ, cam, vàng, lục, lam, chàm, tím.", en: "White light from the lamp is made of seven colours: red, orange, yellow, green, blue, indigo and violet." },
        show: seven(0.4, 3.4, 3.6).concat([{ note: { at: [1.9, 4.05], text: "white light" } }]) },
      { say: { vi: "Đặt một tấm lọc đỏ trên đường đi của ánh sáng, giống đèn đỏ của đèn giao thông.", en: "A red filter is placed in the light's path, as in a red traffic light." },
        show: [{ rect: { from: [3.45, 0.5], to: [3.75, 4.1], fill: "#e53935", solid: true, color: "#e53935" } }, { note: { at: [3.6, 0.2], text: "red filter" } }] },
      { say: { vi: "Chỉ màu đỏ được truyền qua. Sáu màu kia bị tấm lọc hấp thụ.", en: "Only red is transmitted. The other six colours are absorbed by the filter." },
        show: [{ arrow: { from: [3.75, 3.6], to: [8.2, 3.6], color: "#e53935" } }, { note: { at: [8.3, 3.6], text: "red", anchor: "start" } }, { note: { at: [6, 1.6], text: "six colours absorbed" } }] },
      { say: { vi: "Đó là sự trừ ánh sáng: ánh sáng trắng bị trừ đi sáu màu, chỉ còn lại màu đỏ.", en: "This is subtraction of light: white light has had six colours subtracted, leaving only red." },
        show: [{ calc: "white light − six colours = red" }] }
    ]
  });

  // ---------- 6.4 Two filters (p. 212) ----------
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.4", at: 6, page: 212,
    title: { vi: "Hai tấm lọc khác màu: trừ màu cho đến khi không còn gì", en: "Two different filters: subtracting colours until nothing is left" },
    graph: { x: [0, 10], y: [0, 4.4], plain: true, equal: true, h: 229 },
    steps: [
      { say: { vi: "Ánh sáng trắng (bảy màu) chiếu vào một tấm lọc lục.", en: "White light (seven colours) shines on a green filter." },
        show: seven(0.3, 2.9, 3.6).concat([{ rect: { from: [2.95, 0.5], to: [3.25, 4.1], fill: "#2e9e48", solid: true, color: "#2e9e48" } }, { note: { at: [1.6, 4.05], text: "white light" } }, { note: { at: [3.1, 0.2], text: "green filter" } }]) },
      { say: { vi: "Chỉ ánh sáng lục đi qua; các màu khác của ánh sáng trắng bị hấp thụ.", en: "Only green light gets through; the other colours of the white light are absorbed." },
        show: [{ arrow: { from: [3.25, 2.4], to: [6.35, 2.4], color: "#2e9e48" } }, { note: { at: [4.8, 3.4], text: "only green light" } }, { note: { at: [4.8, 2.95], text: "passes through" } }] },
      { say: { vi: "Ánh sáng lục ấy chiếu vào một tấm lọc đỏ.", en: "This green light then shines on a red filter." },
        show: [{ rect: { from: [6.4, 0.5], to: [6.7, 4.1], fill: "#e53935", solid: true, color: "#e53935" } }, { note: { at: [6.55, 0.2], text: "red filter" } }] },
      { say: { vi: "Không ánh sáng nào đi qua, vì lục là một trong những màu mà tấm lọc đỏ hấp thụ.", en: "No light gets through, because green is one of the colours that a red filter absorbs." },
        show: [{ note: { at: [8.3, 2.6], text: "no green light" } }, { note: { at: [8.3, 2.15], text: "passes through" } }] }
    ]
  });

  // ---------- 6.4 Red and blue cubes in coloured light (p. 214) ----------
  var cube = function (x, y, face) {
    var side = face;
    return [{ rect: { from: [x, y], to: [x + 1.1, y + 1.1], fill: face, solid: true, color: "#222222" } },
      { poly: { pts: [[x, y + 1.1], [x + 0.3, y + 1.4], [x + 1.4, y + 1.4], [x + 1.1, y + 1.1]], fill: side, solid: true, color: "#222222" } },
      { poly: { pts: [[x + 1.1, y], [x + 1.4, y + 0.3], [x + 1.4, y + 1.4], [x + 1.1, y + 1.1]], fill: side, solid: true, color: "#222222" } }];
  };
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.4", at: 8, page: 214,
    title: { vi: "Khối hộp lam và khối hộp đỏ dưới ánh sáng trắng, lam và đỏ", en: "Blue and red cubes seen in white, blue and red light" },
    graph: { x: [0, 10], y: [0, 6], plain: true, equal: true, h: 312 },
    steps: [
      { say: { vi: "Vật đỏ chỉ phản xạ ánh sáng đỏ, vật lam chỉ phản xạ ánh sáng lam; chúng hấp thụ mọi màu khác.", en: "Red objects only reflect red light, and blue objects only reflect blue light. They absorb all other colours." },
        show: [{ note: { at: [1.6, 5.75], text: "blue cube" } }, { note: { at: [3.5, 5.75], text: "red cube" } }] },
      { say: { vi: "Trong ánh sáng trắng: khối đỏ trông đỏ, khối lam trông lam.", en: "In white light the red cube appears red and the blue cube appears blue." },
        show: [{ rect: { from: [0.5, 3.8], to: [4.8, 5.5], fill: "#ffffff", solid: true, color: "h" } }].concat(cube(1, 4, "#1e6fe0"), cube(2.9, 4, "#e53935"), [{ note: { at: [5.1, 4.65], text: "in white light", anchor: "start" } }]) },
      { say: { vi: "Trong ánh sáng lam: khối đỏ trông đen – không có ánh sáng đỏ để phản xạ, còn ánh sáng lam bị hấp thụ.", en: "In blue light the red cube appears black: there is no red light for it to reflect, and the blue light is absorbed." },
        show: [{ rect: { from: [0.5, 1.9], to: [4.8, 3.6], fill: "#4aa3f0", solid: true, color: "#4aa3f0" } }].concat(cube(1, 2.1, "#1e6fe0"), cube(2.9, 2.1, "#111111"), [{ note: { at: [5.1, 2.75], text: "in blue light", anchor: "start" } }]) },
      { say: { vi: "Trong ánh sáng đỏ: khối lam trông đen vì cùng lí do – nó hấp thụ ánh sáng đỏ và không phản xạ ánh sáng nào.", en: "In red light the blue cube appears black for the same reason: it absorbs the red light and does not reflect any light." },
        show: [{ rect: { from: [0.5, 0], to: [4.8, 1.7], fill: "#ef5350", solid: true, color: "#ef5350" } }].concat(cube(1, 0.2, "#111111"), cube(2.9, 0.2, "#e53935"), [{ note: { at: [5.1, 0.85], text: "in red light", anchor: "start" } }]) }
    ]
  });

  // ---------- 6.5 Shapes of galaxies (pp. 218–219) ----------
  var arm = function (cx, cy, Rm, off) { var p = []; for (var a = 0; a <= 540; a += 20) { var r = 0.08 + Rm * a / 540, q = (a + off) * Math.PI / 180; p.push([R(cx + r * Math.cos(q)), R(cy + 0.55 * r * Math.sin(q))]); } return { curve: { pts: p, color: "#3b5bdb" } }; };
  var ell = function (cx, cy, rx, ry, rot) { var p = [], k = rot * Math.PI / 180; for (var i = 0; i < 40; i++) { var t = i * Math.PI / 20, x = rx * Math.cos(t), y = ry * Math.sin(t); p.push([R(cx + x * Math.cos(k) - y * Math.sin(k)), R(cy + x * Math.sin(k) + y * Math.cos(k))]); } return p; };
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.5", at: 3, page: 219,
    title: { vi: "Ba hình dạng thiên hà", en: "The three different shapes of galaxy" },
    graph: { x: [0, 10], y: [0, 4], plain: true, equal: true, h: 208 },
    steps: [
      { say: { vi: "a – Thiên hà xoắn ốc: có các nhánh xoáy ra từ tâm. Ngân Hà của chúng ta là thiên hà xoắn ốc.", en: "a – Spiral: arms wind out from the centre. Our Milky Way is a spiral galaxy." },
        show: [{ rect: { from: [0, 0], to: [10, 4], fill: "#e6ebf7", solid: true, color: "#e6ebf7" } }, arm(1.8, 2.2, 1.4, 0), arm(1.8, 2.2, 1.4, 180), { poly: { pts: ell(1.8, 2.2, 0.3, 0.18, 0), fill: "#f0c94d", solid: true, color: "#f0c94d" } }, { note: { at: [1.8, 0.35], text: "a  spiral" } }] },
      { say: { vi: "b – Thiên hà elip: hình bầu dục, không có nhánh. Thiên hà Lùn Đại Khuyển, gần chúng ta nhất, có dạng elip.", en: "b – Elliptical: an oval shape with no arms. The Canis Major Dwarf Galaxy, the closest known galaxy to us, is elliptical." },
        show: [{ poly: { pts: ell(5, 2.2, 1.2, 0.7, 25), fill: "#7f95d6", solid: true, color: "#7f95d6" } }, { poly: { pts: ell(5, 2.2, 0.5, 0.28, 25), fill: "#f0c94d", solid: true, color: "#f0c94d" } }, { note: { at: [5, 0.35], text: "b  elliptical" } }] },
      { say: { vi: "c – Thiên hà không đều: không có hình dạng đều đặn.", en: "c – Irregular: no regular shape at all." },
        show: [[8.0, 2.5, 0.25], [8.4, 2.1, 0.18], [7.7, 2.0, 0.2], [8.7, 2.7, 0.14], [8.2, 1.6, 0.12], [7.5, 2.6, 0.1], [8.9, 2.0, 0.1]].map(function (b) { return { circle: { at: [b[0], b[1]], r: b[2], fill: "#d9467a", solid: true, color: "#d9467a" } }; }).concat([{ note: { at: [8.2, 0.35], text: "c  irregular" } }]) }
    ]
  });

  // ---------- 6.6 The asteroid belt (p. 223) ----------
  var orbit = function (r, c) { var p = []; for (var a = 0; a <= 360; a += 10) p.push(at(0, 0, r, a)); return { curve: { pts: p, color: c } }; };
  var belt = []; for (var bN = 0; bN < 70; bN++) { var bp = at(0, 0, 3.15 + (bN * 0.137) % 0.9, bN * 41 % 360); belt.push({ circle: { at: bp, r: 0.045, fill: "#6d6d6d", solid: true, color: "#6d6d6d" } }); }
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.6", at: 2, page: 223,
    title: { vi: "Vành đai tiểu hành tinh giữa quỹ đạo Sao Hoả và Sao Mộc (không theo tỉ lệ)", en: "The asteroid belt between the orbits of Mars and Jupiter (not to scale)" },
    graph: { x: [-6, 6], y: [-5.4, 5.4], plain: true, equal: true, h: 468 },
    steps: [
      { say: { vi: "Mặt Trời ở giữa, các hành tinh gần nhất quay quanh nó. Trái Đất là hành tinh thứ ba.", en: "The Sun is in the middle with the inner planets orbiting it. Earth is the third planet." },
        show: [{ rect: { from: [-6, -5.4], to: [6, 5.4], fill: "#eef1f8", solid: true, color: "#eef1f8" } }, { circle: { at: [0, 0], r: 0.4, fill: "#ffd54f", solid: true, color: "#ffd54f" } }, { note: { at: [0, -0.75], text: "Sun" } },
          orbit(0.9, "#8899bb"), orbit(1.4, "#8899bb"), orbit(1.95, "#4fa3ff"), { circle: { at: [1.95, 0], r: 0.13, fill: "#4fa3ff", solid: true, color: "#4fa3ff" } }, { note: { at: [2.2, 0.35], text: "Earth", anchor: "start", color: "#4fa3ff" } }] },
      { say: { vi: "Tiếp theo là quỹ đạo Sao Hoả.", en: "Next comes the orbit of Mars." },
        show: [orbit(2.6, "#ff7043"), { circle: { at: [0, 2.6], r: 0.11, fill: "#ff7043", solid: true, color: "#ff7043" } }, { note: { at: [0.3, 2.3], text: "Mars", anchor: "start", color: "#ff7043" } }] },
      { say: { vi: "Xa hơn nhiều là quỹ đạo Sao Mộc, hành tinh lớn nhất.", en: "Much further out is the orbit of Jupiter, the largest planet." },
        show: [orbit(4.7, "#e0b070"), { circle: { at: [-4.7, 0], r: 0.3, fill: "#e0b070", solid: true, color: "#e0b070" } }, { note: { at: [-4.7, -0.65], text: "Jupiter", color: "#e0b070" } }] },
      { say: { vi: "Phần lớn tiểu hành tinh quay quanh Mặt Trời giữa quỹ đạo Sao Hoả và Sao Mộc: đó là vành đai tiểu hành tinh. Có hàng triệu tiểu hành tinh.", en: "Most asteroids orbit the Sun between the orbits of Mars and Jupiter: the asteroid belt. There are millions of asteroids." },
        show: belt.concat([{ note: { at: [0, 4.95], text: "asteroid belt" } }]) },
      { say: { vi: "Tiểu hành tinh lớn nhất, Ceres (tìm ra năm 1801), cũng nằm trong vành đai; nó rộng 975 km.", en: "The largest asteroid, Ceres (discovered in 1801), is in the belt too; it is 975 km across." },
        show: [{ circle: { at: [2.45, 2.45], r: 0.11, fill: "#333333", solid: true, color: "#333333" } }, { note: { at: [2.75, 2.75], text: "Ceres", anchor: "start" } }] }
    ]
  });

  // ---------- 6.6 What happened at Tunguska? (p. 226) ----------
  var trees = []; for (var tN = 0; tN < 36; tN++) { var r0 = 1.1 + (tN % 3) * 0.45, p0 = at(5, 2.6, r0, tN * 10), p1 = at(5, 2.6, r0 + 0.35, tN * 10); trees.push({ seg: { from: p0, to: p1, color: "#3b7d44", width: 2 } }); }
  var standing = []; for (var gx = 0.4; gx < 9.8; gx += 0.8) for (var gy = 0.6; gy < 5; gy += 0.7) { if (Math.pow(gx - 5, 2) + Math.pow(gy - 2.6, 2) > 2.6 * 2.6 && !(gx > 6.2 && gy > 4.2) && !(gx > 6.8 && gy < 1.0) && !(gx > 3 && gx < 7 && gy < 0.7)) standing.push({ circle: { at: [R(gx), R(gy)], r: 0.12, fill: "#3b7d44", solid: true, color: "#3b7d44" } }); }
  window.GAME_BOOKFIGS.push({
    book: "s8", unit: 6, sec: "6.6", at: 9, page: 226,
    title: { vi: "Tunguska nhìn từ trên xuống: một bằng chứng để xét các giả thuyết", en: "Tunguska seen from above: one piece of evidence for the hypotheses" },
    graph: { x: [0, 10], y: [0, 5.2], plain: true, equal: true, h: 270 },
    steps: [
      { say: { vi: "Tunguska ở miền bắc nước Nga, xa thị trấn, là một khu rừng có rất nhiều cây.", en: "Tunguska is in northern Russia, far from any towns, in a forest with many trees." },
        show: [{ rect: { from: [0, 0], to: [10, 5.2], fill: "#eef5e8", solid: true, color: "#eef5e8" } }].concat(standing, [{ note: { at: [5, 0.25], text: "forest, seen from above" } }]) },
      { say: { vi: "Sáng 30/6/1908 có một vụ nổ rất lớn ở độ cao 5–10 km trên mặt đất. Người cách hơn 800 km thấy và nghe được; rung động ghi được ở cách gần 5000 km.", en: "On the morning of 30 June 1908 a very large explosion happened 5 km to 10 km above the ground. People over 800 km away saw and heard it; vibrations were recorded almost 5000 km away." },
        show: [{ circle: { at: [5, 2.6], r: 0.25, fill: "#f39c12", solid: true, color: "#c0392b" } }, { note: { at: [8.2, 4.7], text: "explosion 5–10 km up" } }, { seg: { from: [7.2, 4.5], to: [5.25, 2.75], color: "a", width: 0.8 } }] },
      { say: { vi: "Vụ nổ làm cây đổ trên diện tích 2000 km². Mọi cây đổ đều hướng ra ngoài từ một vị trí ở giữa.", en: "The explosion flattened trees over an area of 2000 km². All the trees that fell point outwards from a central position." },
        show: trees.concat([{ note: { at: [8.6, 0.6], text: "trees point outwards" } }]) },
      { say: { vi: "Giờ đến lượt em: dùng bằng chứng này cùng các bằng chứng khác trong sách để xét xem từng giả thuyết được ủng hộ hay bị bác bỏ.", en: "Now it is your turn: use this and the book's other evidence to decide whether each hypothesis is supported or contradicted." },
        show: [] }
    ]
  });
})();
