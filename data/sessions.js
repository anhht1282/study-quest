// 📅 "Today's session" (js/view-session.js): the ideas of a lesson, one per screen, each with a quick check.
// Trial: Science 8, lesson 1.1 only. Texts are pairs [English, Vietnamese]. Per idea: fig = the lesson's figure with this
// "at", or svg = a picture of its own; more = the learnDetail groups behind "Find out more"; choices[i] = { t: text, no: why it is wrong }, the right one has no "no".
// A check never repeats a practice question of the lesson nor gives the answer to an exercise of the book.
(function () {
  // Pictures drawn for a phone (340 units wide, letters of 15 or more), used where the lesson's own figure has small labels.
  const svg = function (hh, label, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 340 " + hh + "' role='img' aria-label='" + label + "' font-family='sans-serif' font-size='15' font-weight='700' text-anchor='middle'>" + body + "</svg>";
  };
  const T = function (x, y, s, extra) { return "<text x='" + x + "' y='" + y + "' fill='currentColor' " + (extra || "") + ">" + s + "</text>"; };
  const box = function (x, fill, a, b) {
    return "<rect x='" + x + "' y='62' width='88' height='62' rx='12' fill='" + fill + "' stroke='#1f2a44' stroke-width='1.5'/>" +
      "<text x='" + (x + 44) + "' y='" + (b ? 89 : 98) + "' fill='#1f2a44'>" + a + "</text>" + (b ? "<text x='" + (x + 44) + "' y='108' fill='#1f2a44'>" + b + "</text>" : "");
  };
  const arrow = function (x1, x2, y, col) {
    const d = x2 > x1 ? -9 : 9;
    return "<path d='M" + x1 + " " + y + "H" + (x2 + d) + "' stroke='" + col + "' stroke-width='5'/><path d='M" + x2 + " " + y + "l" + d + " -8v16z' fill='" + col + "'/>";
  };
  const FLOW = svg(186, "Oxygen goes from the lungs to every cell, carbon dioxide comes back",
    T(170, 24, "oxygen") + arrow(48, 292, 42, "#2f80d0") + box(4, "#f7c6cc", "lungs") + box(126, "#f2a3a3", "blood") + box(248, "#bfe3bf", "every", "cell") +
    arrow(292, 48, 144, "#7b8494") + T(170, 174, "carbon dioxide"));
  let rings = "";
  for (let y = 30; y <= 156; y += 21) rings += "<rect x='62' y='" + y + "' width='76' height='11' rx='5.5' fill='#fffdf0' stroke='#a68a4f' stroke-width='1.5'/>";
  const TUBE = svg(220, "The rings of cartilage keep the trachea open",
    "<rect x='66' y='16' width='68' height='166' rx='6' fill='#ee9aa3' stroke='#b3485a' stroke-width='1.5'/>" + rings +
    "<path d='M140 78H172' stroke='currentColor' stroke-width='1.5'/>" + T(178, 74, "rings of", "text-anchor='start'") + T(178, 93, "cartilage", "text-anchor='start'") +
    "<ellipse cx='246' cy='152' rx='42' ry='30' fill='#fffdf0' stroke='#a68a4f' stroke-width='2'/><ellipse cx='246' cy='152' rx='28' ry='18' fill='#5b2d35'/>" +
    T(100, 208, "trachea") + T(246, 208, "inside: open"));
  const half = function (x, gap) {
    return "<ellipse cx='" + x + "' cy='78' rx='74' ry='62' fill='#ee9aa3' stroke='#b3485a' stroke-width='2'/><ellipse cx='" + x + "' cy='78' rx='54' ry='46' fill='#4a262d'/>" +
      [-1, 1].map(function (k) { return "<path d='M" + (x + k * 2) + " 34L" + (x + k * (2 + gap)) + " 121L" + (x + k * (13 + gap)) + " 119Z' fill='#ffd7c9' stroke='#a8322d' stroke-width='1.5'/>"; }).join("");
  };
  const CORDS = svg(206, "The vocal cords from above: open when you breathe, close together and vibrating when you hum",
    half(84, 24) + half(256, 2) +
    "<path d='M234 62q-7 7 0 14t0 14t0 14M278 62q7 7 0 14t0 14t0 14' fill='none' stroke='#ffc53d' stroke-width='3'/>" +
    T(84, 164, "breathing") + T(256, 164, "humming") + T(84, 186, "vocal cords open", "font-weight='400' font-size='14.5'") + T(256, 186, "vocal cords vibrate", "font-weight='400' font-size='14.5'"));

window.GAME_SESSIONS = {
  "s8/1.1": {
    minutes: 15,
    ideas: [
      {
        fig: 0, more: [0],
        text: ["**Respiration** is a series of chemical reactions. It happens inside every living cell, all the time.",
          "**Hô hấp tế bào** là một chuỗi phản ứng hóa học. Nó diễn ra bên trong mọi tế bào sống, vào mọi lúc."],
        q: ["You are fast asleep. Are the muscle cells in your legs respiring?", "Em đang ngủ say. Các tế bào cơ ở chân em có đang hô hấp không?"],
        choices: [
          { t: ["No, only when I run", "Không, chỉ khi em chạy"], no: ["Running makes them respire faster, but they never stop.", "Khi chạy, chúng hô hấp nhanh hơn, nhưng không lúc nào ngừng."] },
          { t: ["Yes, every living cell respires all the time", "Có, mọi tế bào sống luôn hô hấp"] },
          { t: ["No, only lung cells respire", "Không, chỉ tế bào phổi hô hấp"], no: ["That is breathing. Respiration happens in every cell.", "Đó là sự thở. Hô hấp tế bào diễn ra ở mọi tế bào."] }
        ]
      },
      {
        svg: FLOW, more: [1, 2],
        text: ["Our cells use oxygen and give out carbon dioxide: this is **aerobic respiration**. The blood brings oxygen from the lungs and takes carbon dioxide back.",
          "Tế bào dùng oxygen và thải ra carbon dioxide: đó là **hô hấp hiếu khí**. Máu mang oxygen từ phổi đến và đưa carbon dioxide trở về phổi."],
        q: ["Blood is just leaving the lungs. What has it picked up there?", "Máu vừa rời khỏi phổi. Ở đó nó đã nhận thêm chất gì?"],
        choices: [
          { t: ["Oxygen", "Oxygen"] },
          { t: ["Carbon dioxide", "Carbon dioxide"], no: ["The blood drops carbon dioxide off in the lungs, and we breathe it out.", "Máu trả carbon dioxide lại ở phổi, rồi ta thở nó ra ngoài."] },
          { t: ["Food", "Thức ăn"], no: ["Food does not come in through the lungs.", "Thức ăn không đi vào cơ thể qua phổi."] }
        ]
      },
      {
        svg: TUBE, more: [3, 5],
        text: ["The organs that take in oxygen make up the **respiratory system**. Air goes down the **trachea** (windpipe). Strong rings of **cartilage** keep it open.",
          "Các cơ quan lấy oxygen vào tạo nên **hệ hô hấp**. Không khí đi xuống **khí quản**. Các vòng **sụn** chắc giữ cho khí quản luôn mở."],
        q: ["A vacuum cleaner hose has stiff rings too. Which part of the body is most like it?", "Ống máy hút bụi cũng có các vòng cứng. Bộ phận nào của cơ thể giống nó nhất?"],
        choices: [
          { t: ["An air sac", "Túi khí"], no: ["An air sac is a tiny bag, not a tube with rings.", "Túi khí là một chiếc túi li ti, không phải ống có vòng."] },
          { t: ["The nose", "Mũi"], no: ["The nose is only the way in. The rings are further down.", "Mũi chỉ là lối vào. Các vòng nằm ở phía dưới."] },
          { t: ["The trachea", "Khí quản"] }
        ]
      },
      {
        fig: 7, more: [6, 7],
        text: ["The trachea branches into two **bronchi**, one for each lung. They divide into many small **bronchioles**, which end in tiny **air sacs**.",
          "Khí quản chia thành hai **phế quản**, mỗi phổi một nhánh. Phế quản chia thành nhiều **tiểu phế quản** nhỏ, tận cùng là các **túi khí** li ti."],
        q: ["Think of an upside-down tree. The trachea is the trunk. What are the thinnest twigs?", "Hãy hình dung một cái cây lộn ngược. Khí quản là thân cây. Những cành mảnh nhất là gì?"],
        choices: [
          { t: ["The bronchi", "Các phế quản"], no: ["The bronchi are the two thick branches next to the trunk.", "Phế quản là hai nhánh to ngay sát thân cây."] },
          { t: ["The bronchioles", "Các tiểu phế quản"] },
          { t: ["The rings of cartilage", "Các vòng sụn"], no: ["The rings hold the trunk open. They are not branches.", "Các vòng giữ cho thân luôn mở. Chúng không phải là cành."] }
        ]
      },
      {
        svg: CORDS, more: [9],
        text: ["The **larynx** (voicebox) is at the top of the trachea. It contains the **vocal cords**. When they vibrate, they make a sound.",
          "**Thanh quản** (hộp thanh âm) nằm ở đầu trên của khí quản. Bên trong có **dây thanh âm**. Khi rung, chúng tạo ra âm thanh."],
        q: ["A guitar string makes a sound in the same way as the vocal cords. How?", "Dây đàn guitar tạo ra âm thanh giống như dây thanh âm. Bằng cách nào?"],
        choices: [
          { t: ["It vibrates", "Nó rung"] },
          { t: ["It gets warm", "Nó nóng lên"], no: ["Warming does not make the sound. Touch a ringing string: what do you feel?", "Nóng lên không tạo ra âm thanh. Chạm vào dây đàn đang ngân, em thấy gì?"] },
          { t: ["It fills with air", "Nó chứa đầy không khí"], no: ["A string has no space for air. Think about how it moves.", "Dây đàn không có chỗ chứa không khí. Hãy nghĩ xem nó chuyển động thế nào."] }
        ]
      }
    ]
  }
};
})();
