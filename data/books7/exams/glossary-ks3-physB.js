// 🔑 Key-term cards for the KS3 Physics packs Space, Energy transfer and Forces (ks3-phys-space/energy/forces.js).
// Tap a word in a question → what it is · what it is for · an example → the lesson idea that teaches it.
// Rule (tests/exam.test.js): a card never contains the typed answer of a part where its word appears.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const C = function (vi, en) { return { vi: vi, en: en }; };
  const add = function (o) { o.book = "s7"; window.GAME_TERMS.push(o); };
  const S = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' font-family='sans-serif'>" + body + "</svg>";
  };
  const tx = function (x, y, s, anchor) { return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='12' text-anchor='" + (anchor || "middle") + "'>" + s + "</text>"; };
  const ar = function (x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1), r = function (v) { return Math.round(v * 10) / 10; };
    const p = function (d) { return r(x2 - 8 * Math.cos(a + d)) + "," + r(y2 - 8 * Math.sin(a + d)); };
    return "<path d='M" + x1 + "," + y1 + " L" + x2 + "," + y2 + "'/><path d='M" + p(0.4) + " L" + x2 + "," + y2 + " L" + p(-0.4) + " Z' fill='currentColor'/>";
  };

  add({ id: "weight", term: C("trọng lượng", "weight"), match: ["weight", "trọng lượng"],
    what: C("Trọng lượng là lực hấp dẫn kéo một vật về phía tâm Trái Đất (hay tâm hành tinh mà vật đang ở). Nó là một lực nên đo bằng newton (N).",
      "Weight is the force of gravity pulling an object towards the centre of the Earth (or of the planet it is on). It is a force, so it is measured in newtons (N)."),
    use: C("Trên Trái Đất mỗi kilôgam nặng khoảng 10 N: W = m × 10. Lên hành tinh có lực hấp dẫn yếu hơn thì trọng lượng nhỏ đi, dù vật vẫn y nguyên.",
      "On Earth each kilogram weighs about 10 N: W = m × 10. On a planet with weaker gravity the weight is smaller, even though the object is just the same."),
    eg: C("Một bạn 40 kg nặng khoảng 400 N trên Trái Đất.", "A 40 kg pupil weighs about 400 N on Earth."),
    links: [L(3, "3.1", 3), L(3, "3.1", 7), L(3, "3.1", 8)], fig: [F(3, "3.1", 5)] });

  add({ id: "mass", term: C("khối lượng", "mass"), match: ["mass", "khối lượng"],
    what: C("Khối lượng là lượng chất có trong một vật, đo bằng kilôgam (kg).", "Mass is the quantity of matter in an object, measured in kilograms (kg)."),
    use: C("Khối lượng không đổi dù vật ở đâu – trên Trái Đất, trên Mặt Trăng hay ngoài không gian. Vật có khối lượng càng lớn thì gây ra lực hấp dẫn càng mạnh.",
      "Mass stays the same wherever the object is – on Earth, on the Moon or in space. The more mass an object has, the stronger the gravity it causes."),
    eg: C("Một túi gạo 5 kg vẫn là 5 kg khi mang lên Mặt Trăng.", "A 5 kg bag of rice is still 5 kg on the Moon."),
    links: [L(3, "3.1", 6), L(3, "3.1", 8)], fig: [F(3, "3.1", 5)] });

  add({ id: "kinetic-energy", term: C("động năng", "kinetic energy"), match: ["kinetic energy", "động năng"],
    what: C("Động năng là năng lượng một vật có vì nó đang chuyển động.", "Kinetic energy is the energy an object has because it is moving."),
    use: C("Vật càng nhanh thì động năng càng lớn. Khi vật dừng lại, động năng của nó đã được chuyển sang dạng khác.",
      "The faster an object moves, the more kinetic energy it has. When it stops, its kinetic energy has been changed into other forms."),
    eg: C("Một chiếc xe đạp đang lao xuống dốc, một quả bóng đang bay.", "A bicycle rolling downhill, a ball flying through the air."),
    links: [L(3, "3.5", 2), L(3, "3.5", 9)], fig: [F(3, "3.5", 1)] });

  add({ id: "gravitational-potential-energy", term: C("thế năng hấp dẫn", "gravitational potential energy"), match: ["gravitational potential energy", "thế năng hấp dẫn"],
    what: C("Thế năng hấp dẫn là năng lượng một vật dự trữ vì nó ở trên cao.", "Gravitational potential energy is the energy an object stores because it is high up."),
    use: C("Đưa vật lên càng cao thì nó dự trữ càng nhiều. Khi vật rơi, thế năng hấp dẫn chuyển thành động năng.",
      "The higher you lift something, the more it stores. When the object falls, this energy changes into kinetic energy."),
    eg: C("Nước trong hồ thủy điện trên núi; quyển sách đặt trên giá cao.", "Water in a mountain hydro-electric lake; a book on a high shelf."),
    links: [L(3, "3.5", 5), L(3, "3.6", 7)], fig: [F(3, "3.6", 1)] });

  add({ id: "thermal-insulation", term: C("cách nhiệt", "insulation"), match: ["insulation", "cách nhiệt"],
    what: C("Cách nhiệt là dùng một lớp vật liệu để làm chậm sự truyền nhiệt năng từ chỗ nóng sang chỗ lạnh hơn.",
      "Insulation is a layer of material that slows down thermal energy moving from a warm place to a colder one."),
    use: C("Nó giữ cho vật nóng lâu nguội, giữ ấm cho người và cho nhà, và giúp tiết kiệm năng lượng.",
      "It keeps hot things hot for longer, keeps people and houses warm, and saves energy."),
    eg: C("Bình giữ nhiệt, áo phao mùa đông, lớp bông xốp dưới mái nhà.", "A vacuum flask, a padded winter jacket, a thick layer of wool under a roof."),
    links: [X(3, "3.7"), L(3, "3.5", 4)],
    svg: S(130, "<rect x='110' y='30' width='100' height='80' rx='10'/><rect x='96' y='18' width='128' height='104' rx='18' stroke-dasharray='4 3'/><path d='M140,70 q6,-12 0,-24 M160,70 q6,-12 0,-24 M180,70 q6,-12 0,-24' stroke-width='1'/>" +
      ar(232, 70, 286, 70) + tx(290, 60, "ít nhiệt", "start") + tx(290, 76, "thoát ra", "start")),
    cap: C("Lớp bọc (nét đứt) làm chậm nhiệt thoát ra khỏi cốc nước nóng.", "A wrapping layer (dashed) slows the heat escaping from a hot drink.") });

  add({ id: "artificial-satellite", term: C("vệ tinh nhân tạo", "satellite"), match: ["artificial satellite", "satellite", "vệ tinh nhân tạo", "vệ tinh"],
    what: C("Vệ tinh là vật quay quanh một hành tinh. Mặt Trăng là vệ tinh tự nhiên của Trái Đất; vệ tinh nhân tạo là máy do con người phóng lên.",
      "A satellite is an object that orbits a planet. The Moon is the Earth's natural satellite; an artificial satellite is a machine people launch."),
    use: C("Lực hấp dẫn của Trái Đất giữ vệ tinh trên quỹ đạo. Vệ tinh nhân tạo phục vụ truyền tin, quan sát Trái Đất và nhìn ra vũ trụ.",
      "The Earth's gravity keeps a satellite in orbit. Artificial satellites carry messages, watch the Earth and look out into space."),
    eg: C("Trạm Vũ trụ Quốc tế bay quanh Trái Đất ở độ cao khoảng 400 km.", "The International Space Station orbits the Earth about 400 km up."),
    links: [X(3, "3.3"), L(3, "3.3", 2)],
    svg: S(130, "<circle cx='120' cy='65' r='30' fill='currentColor' fill-opacity='0.2'/><circle cx='120' cy='65' r='55' stroke-dasharray='5 4'/>" +
      "<rect x='168' y='30' width='12' height='8' fill='currentColor'/><path d='M158,34 h8 M182,34 h8' stroke-width='3'/>" + tx(120, 70, "Earth") + tx(250, 40, "satellite", "start")),
    cap: C("Một vệ tinh đi trên quỹ đạo quanh Trái Đất.", "A satellite on its orbit around the Earth.") });

  add({ id: "comet", term: C("sao chổi", "comet"), match: ["comet", "sao chổi"],
    what: C("Sao chổi là một khối băng và bụi đi trên một quỹ đạo rất dẹt quanh Mặt Trời.", "A comet is a lump of ice and dust that travels round the Sun on a very stretched orbit."),
    use: C("Khi lại gần Mặt Trời nó chạy rất nhanh và có «đuôi» sáng; khi ở xa thì chạy rất chậm. Nó quay lại sau những khoảng thời gian đều nhau.",
      "Near the Sun it moves very fast and grows a bright 'tail'; far away it moves very slowly. It comes back after equal stretches of time."),
    eg: C("Sao chổi Halley được nhìn thấy từ Trái Đất vài lần trong một đời người.", "Halley's comet can be seen from Earth now and then, a few times in a long lifetime."),
    links: [X(3, "3.3")],
    svg: S(120, "<ellipse cx='170' cy='60' rx='140' ry='38' stroke-dasharray='5 4'/><circle cx='48' cy='60' r='9' fill='currentColor' fill-opacity='0.3'/>" +
      "<circle cx='60' cy='86' r='4' fill='currentColor'/><path d='M60,86 L40,100 M60,86 L44,104' stroke-width='1'/>" + tx(48, 40, "Sun")),
    cap: C("Quỹ đạo dẹt của một sao chổi; đuôi của nó luôn hướng ra xa Mặt Trời.", "A comet's stretched orbit; its tail always points away from the Sun.") });

  add({ id: "balanced-forces", term: C("lực cân bằng", "balanced forces"), match: ["balanced forces", "balanced", "lực cân bằng", "cân bằng"],
    what: C("Các lực cân bằng khi chúng bằng nhau về độ lớn và ngược chiều nhau, nên chúng triệt tiêu nhau.",
      "Forces are balanced when they are equal in size and opposite in direction, so they cancel each other out."),
    use: C("Lực cân bằng thì vật đứng yên vẫn đứng yên, vật đang đi vẫn đi đều. Lực không cân bằng thì vật bắt đầu chuyển động, nhanh lên hoặc chậm lại.",
      "With balanced forces a still object stays still and a moving one keeps the same speed. Unbalanced forces make an object start to move, speed up or slow down."),
    eg: C("Hai đội kéo co kéo mạnh như nhau: sợi dây đứng yên.", "Two tug-of-war teams pulling equally hard: the rope stays still."),
    links: [X(3, "3.1"), L(3, "3.1", 4)],
    svg: S(110, "<rect x='120' y='40' width='80' height='34' fill='currentColor' fill-opacity='0.2'/>" + ar(120, 57, 50, 57) + ar(200, 57, 270, 57) + tx(70, 48, "10 N") + tx(250, 48, "10 N") + tx(160, 98, "= 0")),
    cap: C("Hai lực 10 N ngược chiều: cân bằng, khối hộp đứng yên.", "Two opposite 10 N forces: balanced, the box stays still.") });

  add({ id: "solar-eclipse", term: C("nhật thực", "solar eclipse"), match: ["solar eclipse", "nhật thực"],
    what: C("Nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, che ánh sáng Mặt Trời.",
      "A solar eclipse happens when the Moon moves between the Sun and the Earth and blocks the sunlight."),
    use: C("Bóng của Mặt Trăng rơi lên một vùng nhỏ của Trái Đất. Không bao giờ được nhìn thẳng vào Mặt Trời, kể cả khi có nhật thực.",
      "The Moon's shadow falls on a small part of the Earth. Never look straight at the Sun, even during an eclipse."),
    eg: C("Nhật thực chỉ có thể xảy ra quanh ngày mùng 1 âm lịch.", "A solar eclipse can only happen around the first day of the lunar month."),
    links: [L(6, "6.5", 3), L(6, "6.5", 4)], fig: [F(6, "6.5", 1)] });
})();
