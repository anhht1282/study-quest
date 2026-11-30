// 🔑 Key-term cards added for the Progression Test 2025 Paper 2 (prog2025-p2a.js, prog2025-p2b.js).
// Format: EXAM_GUIDE.md ("Key terms"). A card must not contain the typed answer of a part it appears in (tested).
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const card = function (o) { window.GAME_TERMS.push(Object.assign({}, o, { book: "s7" })); };

  // Trophic levels drawn as four stacked steps of one food chain, numbered from the producer (no sizes, no amounts).
  const LEVELS = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 150' role='img' aria-label='trophic levels' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif' font-size='13'>" +
    [[1, "grass / cỏ"], [2, "rabbit / thỏ"], [3, "fox / cáo"], [4, "eagle / đại bàng"]].map(function (r, i) {
      const y = 118 - i * 34;
      return "<rect x='20' y='" + y + "' width='34' height='24' rx='4' fill='currentColor' fill-opacity='" + (0.12 + i * 0.1) + "'/>" +
        "<text x='37' y='" + (y + 17) + "' fill='currentColor' stroke='none' text-anchor='middle' font-weight='bold'>" + r[0] + "</text>" +
        "<text x='66' y='" + (y + 17) + "' fill='currentColor' stroke='none'>" + r[1] + "</text>" +
        (i < 3 ? "<path d='M37," + (y - 2) + " V" + (y - 8) + " M33," + (y - 5) + " L37," + (y - 10) + " L41," + (y - 5) + "'/>" : "");
    }).join("") + "</svg>";

  card({ id: "tissue", term: T("mô", "tissue"), match: ["tissue"],
    what: T("Mô là một nhóm nhiều tế bào giống nhau cùng làm chung một việc.", "A tissue is a group of similar cells that work together to do one job."),
    use: T("Nhiều loại mô khác nhau ghép lại thành một cơ quan, như lá hay tim.", "Several different tissues together make up an organ, such as a leaf or the heart."),
    eg: T("Biểu bì vảy hành (ở cây); biểu mô có lông lót đường dẫn khí (ở người).", "Onion epidermis (in a plant); ciliated epithelium lining the air tubes (in people)."),
    links: [L(1, "1.4", 1), L(1, "1.4", 8)], fig: [F(1, "1.4", 0)] });
  card({ id: "organ", term: T("cơ quan", "organ"), match: ["organ", "cơ quan"],
    what: T("Cơ quan là một bộ phận của cơ thể, gồm vài loại mô khác nhau cùng làm việc.", "An organ is a part of a body made of several different kinds of tissue working together."),
    use: T("Mỗi cơ quan có một nhiệm vụ; nhiều cơ quan cùng làm một việc tạo thành hệ cơ quan.", "Each organ has a job; organs that work on the same job make an organ system."),
    eg: T("Ở cây: rễ, thân, lá, hoa. Ở người: tim, phổi, dạ dày.", "In plants: root, stem, leaf, flower. In people: heart, lungs, stomach."),
    links: [L(1, "1.4", 4), L(1, "1.4", 5)], fig: [F(1, "1.4", 4)] });
  card({ id: "tectonic-plate", term: T("mảng kiến tạo", "tectonic plate"), match: ["tectonic plate", "mảng kiến tạo"],
    what: T("Vỏ Trái Đất không liền một khối mà vỡ thành nhiều mảng lớn gọi là mảng kiến tạo.", "The Earth's crust is not one piece: it is broken into large pieces called tectonic plates."),
    use: T("Các mảng trôi rất chậm; ở chỗ hai mảng gặp nhau thường có núi lửa và động đất.", "The plates drift very slowly; where two plates meet there are often volcanoes and earthquakes."),
    eg: T("Việt Nam nằm trên mảng Á – Âu.", "Viet Nam lies on the Eurasian plate."),
    links: [L(6, "6.3", 9), L(6, "6.4", 0)], fig: [F(6, "6.3", 4)] });
  card({ id: "lunar-eclipse", term: T("nguyệt thực", "lunar eclipse"), match: ["lunar eclipse", "nguyệt thực"],
    what: T("Nguyệt thực là lúc Mặt Trăng tối đi vì đi vào bóng của Trái Đất.", "A lunar eclipse is when the Moon goes dark because it moves into the Earth's shadow."),
    use: T("Nó chỉ xảy ra khi Mặt Trời, Trái Đất và Mặt Trăng thẳng hàng, vào đêm trăng tròn.", "It only happens when the Sun, the Earth and the Moon are in a straight line, at full Moon."),
    eg: T("Khi nguyệt thực toàn phần, Mặt Trăng thường có màu đỏ đồng («trăng máu»).", "In a total lunar eclipse the Moon often looks coppery red (a 'blood moon')."),
    links: [L(6, "6.5", 6), L(6, "6.5", 7)], fig: [F(6, "6.5", 3)] });
  card({ id: "trophic-level", term: T("bậc dinh dưỡng", "trophic level"), match: ["trophic level", "bậc dinh dưỡng"],
    what: T("Bậc dinh dưỡng là vị trí của sinh vật trong chuỗi thức ăn, đếm từ sinh vật sản xuất (bậc 1).", "A trophic level is an organism's place in a food chain, counted from the producer (level 1)."),
    use: T("Đánh số các bậc giúp so sánh năng lượng được truyền từ bậc này sang bậc sau.", "Numbering the levels helps you compare the energy passed from one level to the next."),
    eg: T("Cỏ (bậc 1) → thỏ (bậc 2) → cáo (bậc 3) → đại bàng (bậc 4).", "Grass (level 1) → rabbit (level 2) → fox (level 3) → eagle (level 4)."),
    links: [X(7, "7.2"), L(7, "7.2", 4)], svg: LEVELS,
    cap: T("Bốn bậc dinh dưỡng của một chuỗi thức ăn, đánh số từ sinh vật sản xuất.", "Four trophic levels of one food chain, numbered from the producer.") });
  card({ id: "variable", term: T("biến (biến số)", "variable"), match: ["variable", "control variable", "biến kiểm soát", "biến số"],
    what: T("Biến là bất cứ thứ gì có thể thay đổi trong một thí nghiệm.", "A variable is anything that can change in an experiment."),
    use: T("Biến em thay đổi, biến em đo, và các biến kiểm soát phải giữ nguyên để phép thử công bằng.", "There is the variable you change, the one you measure, and the control variables you keep the same for a fair test."),
    eg: T("Thử xem bột nào nở nhiều nhất: đổi loại bột, đo số thìa, giữ nguyên lượng acid.", "Testing which powder works best: change the powder, measure the spatulas, keep the amount of acid the same."),
    links: [L(8, "8.3", 4), X(8, "8.3")], fig: [F(8, "8.3", 2)] });
})();
