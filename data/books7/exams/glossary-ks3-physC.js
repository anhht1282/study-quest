// 🔑 Key-term cards for the KS3 Electricity pack (ks3-phys-electricity.js). Format: EXAM_GUIDE.md ("Key terms").
// A card must not contain the typed answer of a part it appears in (tested): no circuit-type names, no energy forms, no states.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const svg = function (w, h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w + " " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' stroke-linecap='round' font-family='sans-serif'>" + body + "</svg>";
  };
  const ln = function (x1, y1, x2, y2, more) { return "<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "'" + (more || "") + "/>"; };
  const dot = function (x, y) { return "<circle cx='" + x + "' cy='" + y + "' r='2.4' fill='currentColor' stroke='none'/>"; };
  const tx = function (x, y, s) { return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='13' text-anchor='middle'>" + s + "</text>"; };
  const lampAt = function (x, y) { return "<circle cx='" + x + "' cy='" + y + "' r='10'/>" + ln(x - 7, y - 7, x + 7, y + 7) + ln(x - 7, y + 7, x + 7, y - 7); };

  window.GAME_TERMS.push(
    { id: "switch", book: "s7", term: T("công tắc", "switch"), match: ["switch", "công tắc"],
      what: T("Công tắc là linh kiện dùng để mở hoặc đóng một chỗ trên mạch điện.", "A switch is a component that opens or closes a gap in a circuit."),
      use: T("Công tắc đóng: mạch kín, dòng điện chạy. Công tắc mở: có chỗ hở, dòng điện ngừng.", "Closed switch: the circuit is complete and current flows. Open switch: there is a gap and the current stops."),
      eg: T("Trên sơ đồ, công tắc mở là một đoạn dây nghiêng nhấc lên khỏi chấm nối.", "In a diagram an open switch is a short line tilted up away from a contact."),
      links: [L(9, "9.2", 5)],
      svg: svg(200, 50, ln(10, 30, 70, 30) + dot(70, 30) + ln(70, 30, 120, 12) + dot(126, 30) + ln(126, 30, 190, 30)),
      cap: T("Kí hiệu công tắc đang mở", "The symbol of an open switch") },
    { id: "two-way-switch", book: "s7", term: T("công tắc hai chiều", "two-way switch"), match: ["two-way switch", "công tắc hai chiều"],
      what: T("Công tắc hai chiều có một chân chung và hai chân ra; nó nối chân chung với chân này hoặc chân kia, không bao giờ cả hai.", "A two-way switch has one common contact and two outlets; it joins the common contact to one outlet or the other, never both."),
      use: T("Dùng để chọn đường cho dòng điện, ví dụ bật tắt đèn cầu thang từ cả chân lẫn đầu cầu thang.", "It chooses which path the current takes, e.g. switching a staircase light from the bottom and the top."),
      links: [X(9, "9.2")],
      svg: svg(200, 60, ln(10, 30, 80, 30) + dot(80, 30) + ln(80, 30, 128, 14) + "<circle cx='132' cy='14' r='2.4'/><circle cx='132' cy='46' r='2.4'/>" + ln(135, 14, 190, 14) + ln(135, 46, 190, 46)),
      cap: T("Kí hiệu công tắc hai chiều: lưỡi đang chạm chân ra phía trên", "Two-way switch symbol: the blade touches the upper outlet") },
    { id: "parallel-circuit", book: "s7", term: T("mạch song song", "parallel circuit"), match: ["parallel circuit", "parallel", "mạch song song", "song song"],
      what: T("Mạch song song có nhiều nhánh; mỗi nhánh là một đường riêng đi từ pin qua linh kiện rồi về pin.", "A parallel circuit has several branches; each branch is its own path from the cell through a component and back."),
      use: T("Một nhánh bị hở thì các nhánh khác vẫn hoạt động. Đèn trong nhà được nối kiểu này.", "If one branch is broken, the other branches still work. Lights at home are wired this way."),
      links: [X(9, "9.5")],
      svg: svg(200, 110, ln(30, 15, 92, 15) + ln(92, 4, 92, 26) + ln(100, 9, 100, 21, " stroke-width='3'") + ln(100, 15, 170, 15) + ln(30, 15, 30, 95) + ln(170, 15, 170, 95) +
        ln(30, 55, 90, 55) + lampAt(100, 55) + ln(110, 55, 170, 55) + ln(30, 95, 90, 95) + lampAt(100, 95) + ln(110, 95, 170, 95) + dot(30, 55) + dot(170, 55)),
      cap: T("Hai bóng đèn, mỗi bóng trên một nhánh riêng", "Two lamps, each on its own branch") },
    { id: "ammeter", book: "s7", term: T("ampe kế", "ammeter"), match: ["ammeter", "ampe kế"],
      what: T("Ampe kế là dụng cụ đo dòng điện, đơn vị ampe (A).", "An ammeter is a meter that measures current, in amps (A)."),
      use: T("Ampe kế luôn được mắc ngay trên đường mà dòng điện cần đo chạy qua.", "An ammeter is always placed right on the path whose current you want to measure."),
      eg: T("Trên sơ đồ: một vòng tròn có chữ A.", "In a diagram: a circle with the letter A."),
      links: [L(9, "9.3", 1), L(9, "9.3", 5)],
      svg: svg(200, 50, ln(10, 25, 88, 25) + "<circle cx='100' cy='25' r='12'/>" + tx(100, 30, "A") + ln(112, 25, 190, 25)),
      cap: T("Kí hiệu ampe kế", "The ammeter symbol") },
    { id: "motor", book: "s7", term: T("động cơ điện", "motor"), match: ["motor", "động cơ"],
      what: T("Động cơ điện là linh kiện biến năng lượng điện thành chuyển động quay.", "An electric motor is a component that turns electrical energy into turning movement."),
      use: T("Động cơ làm quay cánh quạt, bánh xe đồ chơi, máy giặt.", "Motors turn fan blades, toy car wheels and washing machines."),
      eg: T("Trên sơ đồ: một vòng tròn có chữ M.", "In a diagram: a circle with the letter M."),
      links: [X(9, "9.2"), X(9, "9.5")],
      svg: svg(200, 50, ln(10, 25, 88, 25) + "<circle cx='100' cy='25' r='12'/>" + tx(100, 30, "M") + ln(112, 25, 190, 25)),
      cap: T("Kí hiệu động cơ điện", "The motor symbol") }
  );
})();
