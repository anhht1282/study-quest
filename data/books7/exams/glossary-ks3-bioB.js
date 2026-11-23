// 🔑 Key-term cards for the KS3 Biology parts "Microorganisms" (MICQ…) and "Food chains and webs" (FWQ…).
// Rule (tested): a card never contains the typed answer of a part whose text mentions it — the vaccine card does not
// name what white blood cells make (MICQ8(a)(ii) asks for it).
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const svg = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none'" +
      " stroke-width='1.5' font-family='sans-serif' font-size='13'>" + body + "</svg>";
  };
  const tx = function (x, y, s) { return "<text x='" + x + "' y='" + y + "' text-anchor='middle' fill='currentColor' stroke='none'>" + s + "</text>"; };
  const ar = function (x1, x2, y) {
    return "<path d='M" + x1 + " " + y + " H" + (x2 - 8) + "' stroke-width='1.8'/><polygon points='" + x2 + "," + y + " " + (x2 - 9) + "," + (y - 4.5) + " " + (x2 - 9) + "," + (y + 4.5) + "' fill='currentColor' stroke='none'/>";
  };

  window.GAME_TERMS.push({ id: "vaccine", book: "s7",
    term: T("vaccine (tiêm chủng)", "vaccine (vaccination)"),
    match: ["vaccine", "vaccinate", "vaccinated", "vaccinating", "vaccination", "tiêm chủng"],
    what: T("Một loại thuốc «dạy trước» cơ thể cách chống một bệnh, trước khi em gặp mầm bệnh thật. Trong đó là vi sinh vật đã chết hoặc bị làm yếu, một phần của chúng, hay một chút chất độc của chúng.",
      "A medicine that trains the body to fight one disease before you ever meet the real germ. It holds dead or weakened microorganisms, a part of them, or a tiny amount of their poison."),
    use: T("Bạch cầu học cách nhận ra mầm bệnh đó. Sau này nếu mầm bệnh thật vào cơ thể, nó bị tiêu diệt rất nhanh trước khi gây bệnh — người đó đã miễn dịch.",
      "White blood cells learn to recognise that germ. If the real germ gets in later, it is destroyed very fast, before it causes the disease — the person is immune."),
    eg: T("Chương trình Tiêm chủng mở rộng ở Việt Nam tiêm vaccine phòng sởi, bại liệt, viêm gan B cho trẻ em.", "Vietnam's national immunisation programme vaccinates children against measles, polio and hepatitis B."),
    links: [X(7, "7.1"), X(4, "4.2")],
    svg: svg(110, "<path d='M30 60 H120 M40 50 V70 M120 50 V70' stroke-width='2'/><rect x='50' y='52' width='60' height='16' fill='currentColor' fill-opacity='0.2'/><path d='M120 60 H150' stroke-width='1.2'/>" +
      tx(80, 92, "vaccine") + ar(160, 200, 60) +
      "<path d='M260 22 L292 34 V60 Q292 86 260 98 Q228 86 228 60 V34 Z' fill='currentColor' fill-opacity='0.15'/>" + tx(260, 64, "✓")),
    cap: T("Tiêm vaccine trước → cơ thể đã sẵn sàng chống bệnh (miễn dịch).", "Vaccinate first → the body is ready to fight the disease (immune).") });

  window.GAME_TERMS.push({ id: "antibiotic", book: "s7",
    term: T("thuốc kháng sinh", "antibiotic"),
    match: ["antibiotic", "thuốc kháng sinh", "kháng sinh"],
    what: T("Thuốc giết vi khuẩn (hoặc ngăn chúng sinh sản) trong cơ thể.", "A medicine that kills bacteria (or stops them reproducing) inside the body."),
    use: T("Chữa bệnh do vi khuẩn. Kháng sinh không có tác dụng với virus, nên không chữa được cúm hay cảm lạnh. Phải uống đủ ngày bác sĩ dặn.",
      "It cures diseases caused by bacteria. It does not work on viruses, so it cannot cure flu or colds. Take it for as many days as the doctor says."),
    eg: T("Một số vi khuẩn như MRSA đã «kháng thuốc»: kháng sinh thường không còn giết được chúng.", "Some bacteria, such as MRSA, have become resistant: ordinary antibiotics no longer kill them."),
    links: [X(4, "4.2")],
    svg: svg(100, "<rect x='40' y='36' width='70' height='28' rx='14' fill='currentColor' fill-opacity='0.15'/><path d='M75 36 V64'/>" + tx(75, 88, "kháng sinh") +
      ar(124, 170, 50) + "<ellipse cx='230' cy='50' rx='26' ry='12' fill='currentColor' fill-opacity='0.2'/><path d='M200 24 L260 76 M260 24 L200 76' stroke-width='2.4'/>" + tx(230, 92, "vi khuẩn / bacteria")),
    cap: T("Kháng sinh giết vi khuẩn — nhưng không giết virus.", "Antibiotics kill bacteria — but not viruses.") });

  window.GAME_TERMS.push({ id: "petri-dish", book: "s7",
    term: T("đĩa Petri", "Petri dish"),
    match: ["Petri dish", "đĩa Petri"],
    what: T("Một đĩa tròn, nông, bằng nhựa hoặc thuỷ tinh, có nắp, chứa một lớp thạch (agar) làm thức ăn cho vi sinh vật.", "A shallow round dish of plastic or glass with a lid, holding a layer of jelly (agar) that microorganisms can feed on."),
    use: T("Dùng để nuôi vi sinh vật an toàn và quan sát khuẩn lạc. Đĩa và thạch phải vô trùng; đậy nắp, dán băng dính và không mở ra.",
      "Used to grow microorganisms safely and see their colonies. The dish and jelly must be sterile; the lid is closed, taped and kept shut."),
    links: [L(7, "7.1", 6), L(7, "7.1", 8)],
    fig: [F(7, "7.1", 5)] });

  window.GAME_TERMS.push({ id: "pyramid-of-numbers", book: "s7",
    term: T("tháp số lượng", "pyramid of numbers"),
    match: ["pyramid of numbers", "pyramids of numbers", "tháp số lượng"],
    what: T("Một hình vẽ chuỗi thức ăn bằng các thanh ngang xếp chồng: mỗi thanh là một bậc, độ rộng cho biết có bao nhiêu sinh vật.", "A drawing of a food chain as stacked horizontal bars: each bar is one stage and its width shows how many organisms there are."),
    use: T("Sinh vật sản xuất ở dưới cùng. Nhìn tháp, em thấy ngay bậc nào đông, bậc nào ít — kể cả những tháp có hình lạ.", "The producer goes at the bottom. One look shows which stages have many organisms and which few — even for oddly shaped pyramids."),
    eg: T("Cỏ → thỏ → cáo: thanh cỏ rất rộng, thanh thỏ hẹp hơn, thanh cáo hẹp nhất.", "Grass → rabbits → foxes: a very wide grass bar, a narrower rabbit bar, the narrowest fox bar."),
    links: [X(7, "7.2")],
    svg: svg(110, "<rect x='60' y='76' width='200' height='18' fill='currentColor' fill-opacity='0.15'/><rect x='120' y='58' width='80' height='18' fill='currentColor' fill-opacity='0.15'/><rect x='148' y='40' width='24' height='18' fill='currentColor' fill-opacity='0.15'/>" +
      tx(160, 90, "cỏ / grass") + tx(258, 72, "thỏ / rabbits") + tx(220, 54, "cáo / foxes")),
    cap: T("Mỗi thanh một bậc; thanh càng rộng, sinh vật càng nhiều.", "One bar per stage; the wider the bar, the more organisms.") });
})();
