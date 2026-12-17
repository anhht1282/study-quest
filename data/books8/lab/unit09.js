// 🧪 Lab scenes — Unit 9 Magnetism (Science 8). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s8", unit: 9,
  scenes: {
    "9.1": {
      caption: { en: "Two magnets on a smooth bench: a paperclip is slid slowly towards a pole until it jumps", vi: "Hai nam châm trên mặt bàn nhẵn: đẩy ghim thật chậm về phía một cực tới khi ghim bật về" },
      known: [
        { icon: "🧲", en: "Magnet A: three readings of d", vi: "Nam châm A: ba lần đo d", value: "3.0, 3.4, 3.2 cm" },
        { icon: "🧲", en: "Magnet B: three readings of d", vi: "Nam châm B: ba lần đo d", value: "5.0, 4.6, 4.8 cm" },
        { icon: "📎", en: "d = distance when the clip moves", vi: "d = khoảng cách lúc ghim bị hút", value: "cm" }
      ],
      find: { icon: "❓", en: "How much bigger the larger mean d is", vi: "d trung bình lớn hơn nhiều bao nhiêu", value: "? cm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 260' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='256' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        // row A
        "<text x='40' y='34' font-weight='700' fill='#333' data-vi='Nam châm A'>Magnet A</text>" +
        "<rect x='40' y='60' width='55' height='30' fill='#2b6aa3'/><rect x='95' y='60' width='55' height='30' fill='#c0392b'/>" +
        "<text x='67' y='80' text-anchor='middle' fill='#fff' font-weight='700' data-vi='S'>S</text><text x='122' y='80' text-anchor='middle' fill='#fff' font-weight='700' data-vi='N'>N</text>" +
        "<path d='M232 69 h26 a5 5 0 0 1 0 10 h-22 a4 4 0 0 1 0 -8 h18' fill='none' stroke='#555' stroke-width='2'/>" +
        "<path d='M150 50 H230 M150 45 V55 M230 45 V55' stroke='#b3560c' stroke-width='2'/>" +
        "<text x='190' y='42' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='d'>d</text>" +
        "<rect x='40' y='96' width='300' height='16' fill='#f3e2b3' stroke='#b9a36a'/>" +
        "<path d='M60 96v6M80 96v6M100 96v6M120 96v6M140 96v6M160 96v6M180 96v6M200 96v6M220 96v6M240 96v6M260 96v6M280 96v6M300 96v6M320 96v6' stroke='#8a7a4a'/>" +
        "<text x='350' y='80' fill='#333' data-vi='d = 3.0; 3.4; 3.2 cm'>d = 3.0, 3.4, 3.2 cm</text>" +
        // row B
        "<text x='40' y='144' font-weight='700' fill='#333' data-vi='Nam châm B'>Magnet B</text>" +
        "<rect x='40' y='170' width='55' height='30' fill='#2b6aa3'/><rect x='95' y='170' width='55' height='30' fill='#c0392b'/>" +
        "<text x='67' y='190' text-anchor='middle' fill='#fff' font-weight='700' data-vi='S'>S</text><text x='122' y='190' text-anchor='middle' fill='#fff' font-weight='700' data-vi='N'>N</text>" +
        "<path d='M272 179 h26 a5 5 0 0 1 0 10 h-22 a4 4 0 0 1 0 -8 h18' fill='none' stroke='#555' stroke-width='2'/>" +
        "<path d='M150 160 H270 M150 155 V165 M270 155 V165' stroke='#b3560c' stroke-width='2'/>" +
        "<text x='210' y='152' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='d'>d</text>" +
        "<rect x='40' y='206' width='300' height='16' fill='#f3e2b3' stroke='#b9a36a'/>" +
        "<path d='M60 206v6M80 206v6M100 206v6M120 206v6M140 206v6M160 206v6M180 206v6M200 206v6M220 206v6M240 206v6M260 206v6M280 206v6M300 206v6M320 206v6' stroke='#8a7a4a'/>" +
        "<text x='350' y='190' fill='#333' data-vi='d = 5.0; 4.6; 4.8 cm'>d = 5.0, 4.6, 4.8 cm</text>" +
        "<text x='247' y='93' text-anchor='middle' fill='#555' font-size='12' data-vi='ghim giấy'>paperclip</text>" +
        "<text x='280' y='246' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Chênh lệch d trung bình = ? cm'>Difference in mean d = ? cm</text>" +
        "</svg>"
    },
    "9.2": {
      caption: { en: "A runway seen from above, with its direction measured clockwise from magnetic north", vi: "Đường băng nhìn từ trên cao, hướng đo theo chiều kim đồng hồ từ bắc từ" },
      known: [
        { icon: "🧭", en: "Runway number rule", vi: "Quy tắc đánh số đường băng", value: "direction ÷ 10" },
        { icon: "✈️", en: "One end points (from magnetic north)", vi: "Một đầu hướng (so với bắc từ)", value: "110°" },
        { icon: "↔️", en: "The other end faces the opposite way", vi: "Đầu kia quay về hướng ngược lại", value: "opposite" }
      ],
      find: { icon: "❓", en: "Number painted at the other end", vi: "Số sơn ở đầu kia", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 280' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='276' rx='12' fill='#eef3e6' stroke='#cdd8bb'/>" +
        "<circle cx='200' cy='150' r='105' fill='#fff' stroke='#7a8a6a' stroke-width='2'/>" +
        "<g transform='rotate(20 200 150)'><rect x='85' y='137' width='230' height='26' rx='3' fill='#55595e'/>" +
        "<path d='M95 150 H305' stroke='#fff' stroke-width='2' stroke-dasharray='10 8'/></g>" +
        "<path d='M200 150 V40' stroke='#c0392b' stroke-width='3'/><path d='M192 52 L200 36 L208 52Z' fill='#c0392b'/>" +
        "<text x='200' y='28' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='Bắc từ'>Magnetic north</text>" +
        "<text x='316' y='155' fill='#7a8a6a' font-weight='700' data-vi='Đông'>E</text><text x='200' y='272' text-anchor='middle' fill='#7a8a6a' font-weight='700' data-vi='Nam'>S</text><text x='76' y='155' text-anchor='end' fill='#7a8a6a' font-weight='700' data-vi='Tây'>W</text>" +
        "<path d='M200 150 L325 195' stroke='#1f6fb2' stroke-width='3'/><path d='M311 199 L330 197 L316 184Z' fill='#1f6fb2'/>" +
        "<path d='M200 150 L75 105' stroke='#b3560c' stroke-width='3' stroke-dasharray='6 4'/><path d='M89 101 L70 103 L84 116Z' fill='#b3560c'/>" +
        "<path d='M200 90 A60 60 0 0 1 256.4 170.5' fill='none' stroke='#1f6fb2' stroke-width='2'/>" +
        "<text x='250' y='110' font-weight='700' fill='#1f6fb2' data-vi='110°'>110°</text>" +
        "<text x='338' y='212' font-weight='700' fill='#1f6fb2' data-vi='đầu này: 110°'>this end: 110°</text>" +
        "<text x='22' y='92' font-weight='700' fill='#b3560c' data-vi='đầu kia: ?'>other end: ?</text>" +
        "<rect x='360' y='50' width='185' height='80' rx='10' fill='#fff' stroke='#9aa88a'/>" +
        "<text x='452' y='74' text-anchor='middle' fill='#333' data-vi='Số đường băng ='>Runway number =</text>" +
        "<text x='452' y='94' text-anchor='middle' fill='#333' data-vi='hướng (độ) ÷ 10'>direction (degrees) ÷ 10</text>" +
        "<text x='452' y='117' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Số ở đầu kia = ?'>Other end number = ?</text>" +
        "</svg>"
    },
    "9.3": {
      caption: { en: "An's electromagnet: a coil on an iron nail, joined to a cell, with a compass near the pointed end", vi: "Nam châm điện của An: cuộn dây trên đinh sắt, nối với pin, la bàn đặt gần đầu nhọn" },
      known: [
        { icon: "🧭", en: "Compass needle's north end points at", vi: "Đầu Bắc của kim la bàn chỉ vào", value: "pointed end" },
        { icon: "🔋", en: "Then the connections to the cell are", vi: "Sau đó hai đầu nối vào pin được", value: "reversed" }
      ],
      find: { icon: "❓", en: "Pole at the pointed end after reversing", vi: "Cực ở đầu nhọn sau khi đảo pin", value: "? pole" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 260' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='256' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='60' y='88' width='10' height='44' rx='2' fill='#8e9499'/><rect x='70' y='102' width='270' height='16' fill='#a7adb2'/><path d='M340 102 L380 110 L340 118Z' fill='#a7adb2'/>" +
        "<g fill='none' stroke='#c46a1f' stroke-width='3'><path d='M110 96 q6 14 0 28 M124 96 q6 14 0 28 M138 96 q6 14 0 28 M152 96 q6 14 0 28 M166 96 q6 14 0 28 M180 96 q6 14 0 28 M194 96 q6 14 0 28 M208 96 q6 14 0 28 M222 96 q6 14 0 28 M236 96 q6 14 0 28 M250 96 q6 14 0 28 M264 96 q6 14 0 28 M278 96 q6 14 0 28 M292 96 q6 14 0 28'/>" +
        "<path d='M110 124 V200 H245 M292 124 V200 H265'/></g>" +
        "<path d='M245 184 V216' stroke='#333' stroke-width='3'/><path d='M265 192 V208' stroke='#333' stroke-width='6'/>" +
        "<text x='255' y='236' text-anchor='middle' fill='#333' data-vi='pin'>cell</text>" +
        "<text x='200' y='80' text-anchor='middle' fill='#c46a1f' font-weight='700' data-vi='cuộn dây'>coil</text>" +
        "<text x='76' y='158' text-anchor='middle' fill='#555' data-vi='đinh sắt'>iron nail</text>" +
        "<text x='372' y='90' text-anchor='middle' fill='#555' data-vi='đầu nhọn'>pointed end</text>" +
        "<circle cx='465' cy='110' r='36' fill='#fff' stroke='#555' stroke-width='2'/>" +
        "<path d='M435 110 L465 102 L465 118Z' fill='#c0392b'/><path d='M495 110 L465 102 L465 118Z' fill='#b8bec4'/><circle cx='465' cy='110' r='3' fill='#333'/>" +
        "<text x='445' y='96' font-weight='700' fill='#c0392b' font-size='12' data-vi='N'>N</text>" +
        "<text x='465' y='164' text-anchor='middle' fill='#333' data-vi='la bàn'>compass</text>" +
        "<rect x='340' y='190' width='205' height='50' rx='10' fill='#fff' stroke='#8a8a8a'/>" +
        "<text x='442' y='211' text-anchor='middle' fill='#333' data-vi='Sau đó: đảo hai đầu nối pin'>Then: cell connections reversed</text>" +
        "<text x='442' y='231' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Đầu nhọn = cực ?'>Pointed end = ? pole</text>" +
        "</svg>"
    },
    "9.4": {
      caption: { en: "Mai's electromagnet holding paperclips, and her counts for three numbers of turns", vi: "Nam châm điện của Mai giữ ghim, và số ghim bạn ấy đếm với ba số vòng dây" },
      known: [
        { icon: "🌀", en: "10 turns: clips held (3 trials)", vi: "10 vòng: số ghim (3 lần)", value: "4, 5, 6" },
        { icon: "🌀", en: "20 turns: clips held (3 trials)", vi: "20 vòng: số ghim (3 lần)", value: "9, 10, 11" },
        { icon: "🌀", en: "30 turns: clips held (3 trials)", vi: "30 vòng: số ghim (3 lần)", value: "14, 16, 15" },
        { icon: "📈", en: "The trend continues", vi: "Xu hướng giữ nguyên", value: "same trend" }
      ],
      find: { icon: "❓", en: "Clips held with 40 turns", vi: "Số ghim giữ được với 40 vòng", value: "? clips" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 260' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='256' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='88' y='28' width='44' height='10' rx='2' fill='#8e9499'/><rect x='102' y='38' width='16' height='112' fill='#a7adb2'/><path d='M102 150 L110 166 L118 150Z' fill='#a7adb2'/>" +
        "<g fill='none' stroke='#c46a1f' stroke-width='3'><path d='M96 56 q14 6 28 0 M96 68 q14 6 28 0 M96 80 q14 6 28 0 M96 92 q14 6 28 0 M96 104 q14 6 28 0 M96 116 q14 6 28 0 M96 128 q14 6 28 0'/>" +
        "<path d='M96 56 H50 V230 H66 M124 128 H170 V230 H90'/></g>" +
        "<path d='M66 216 V244' stroke='#333' stroke-width='3'/><path d='M76 222 V238' stroke='#333' stroke-width='6'/><path d='M84 216 V244' stroke='#333' stroke-width='3'/>" +
        "<g fill='none' stroke='#555' stroke-width='2'><path d='M104 168 v18 a4 4 0 0 0 8 0 v-14'/><path d='M100 192 v18 a4 4 0 0 0 8 0 v-14'/><path d='M114 190 v18 a4 4 0 0 0 8 0 v-14'/></g>" +
        "<text x='140' y='24' fill='#c46a1f' font-weight='700' data-vi='cuộn dây'>coil</text>" +
        "<text x='132' y='200' fill='#555' data-vi='ghim'>clips</text>" +
        "<g fill='#333'><rect x='240' y='30' width='300' height='190' rx='8' fill='#fff' stroke='#b9b4a4'/>" +
        "<rect x='240' y='30' width='300' height='34' rx='8' fill='#e9e4d2'/>" +
        "<text x='300' y='52' text-anchor='middle' font-weight='700' data-vi='Số vòng'>Turns</text>" +
        "<text x='440' y='52' text-anchor='middle' font-weight='700' data-vi='Số ghim (3 lần)'>Clips held (3 trials)</text>" +
        "<path d='M360 30 V220 M240 102 H540 M240 140 H540 M240 178 H540' stroke='#d6d1c0'/>" +
        "<text x='300' y='88' text-anchor='middle' data-vi='10'>10</text><text x='440' y='88' text-anchor='middle' data-vi='4; 5; 6'>4, 5, 6</text>" +
        "<text x='300' y='126' text-anchor='middle' data-vi='20'>20</text><text x='440' y='126' text-anchor='middle' data-vi='9; 10; 11'>9, 10, 11</text>" +
        "<text x='300' y='164' text-anchor='middle' data-vi='30'>30</text><text x='440' y='164' text-anchor='middle' data-vi='14; 16; 15'>14, 16, 15</text>" +
        "<text x='300' y='204' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='40'>40</text><text x='440' y='204' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='?'>?</text></g>" +
        "</svg>"
    }
  }
});
