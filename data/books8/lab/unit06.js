// 🧪 Lab scenes — Unit 6 Light (Science 8). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s8", unit: 6,
  scenes: {
    "6.1": {
      caption: { en: "A ray hits a plane mirror at 28° to the mirror surface", vi: "Một tia sáng chiếu tới gương phẳng, tạo với mặt gương góc 28°" },
      known: [
        { icon: "📐", en: "Angle between ray and mirror", vi: "Góc giữa tia tới và mặt gương", value: "28°" },
        { icon: "⚖️", en: "Law of reflection", vi: "Định luật phản xạ", value: "r = i" }
      ],
      find: { icon: "❓", en: "Angle between incident and reflected ray", vi: "Góc giữa tia tới và tia phản xạ", value: "? °" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='70' y='200' width='420' height='10' fill='#b9d7ea' stroke='#4a7a99'/>" +
        "<g stroke='#7a8f9c' stroke-width='1.5'><path d='M80 210 l-10 12 M110 210 l-10 12 M140 210 l-10 12 M170 210 l-10 12 M200 210 l-10 12 M230 210 l-10 12 M260 210 l-10 12 M290 210 l-10 12 M320 210 l-10 12 M350 210 l-10 12 M380 210 l-10 12 M410 210 l-10 12 M440 210 l-10 12 M470 210 l-10 12'/></g>" +
        "<line x1='280' y1='200' x2='280' y2='42' stroke='#555' stroke-width='2' stroke-dasharray='7 5'/>" +
        "<line x1='103' y1='106' x2='280' y2='200' stroke='#e6a700' stroke-width='3.5'/>" +
        "<line x1='280' y1='200' x2='457' y2='106' stroke='#e6a700' stroke-width='3.5'/>" +
        "<path d='M196 155 L184 141 L201 146 Z' fill='#e6a700'/><path d='M380 146 L397 141 L385 155 Z' fill='#e6a700'/>" +
        "<path d='M230 200 A50 50 0 0 1 236 177' fill='none' stroke='#c0392b' stroke-width='2.5'/>" +
        "<path d='M245 181 A40 40 0 0 1 315 181' fill='none' stroke='#2b6aa3' stroke-width='2.5'/>" +
        "<text x='196' y='194' font-weight='700' fill='#c0392b' data-vi='28°'>28°</text>" +
        "<circle cx='280' cy='143' r='12' fill='#fbfaf5' stroke='#2b6aa3' stroke-width='1.5'/><text x='280' y='150' text-anchor='middle' font-weight='700' font-size='18' fill='#2b6aa3' data-vi='?'>?</text>" +
        "<text x='130' y='92' fill='#8a5a00' font-weight='700' data-vi='tia tới'>incident ray</text>" +
        "<text x='430' y='92' text-anchor='middle' fill='#8a5a00' font-weight='700' data-vi='tia phản xạ'>reflected ray</text>" +
        "<text x='290' y='52' fill='#444' data-vi='pháp tuyến'>normal</text>" +
        "<text x='488' y='238' text-anchor='end' fill='#2f5d78' font-weight='700' data-vi='gương phẳng'>plane mirror</text>" +
        "</svg>"
    },
    "6.2": {
      caption: { en: "Two light rays start together: one in air, one in water. Where are they after 2 s?", vi: "Hai tia sáng xuất phát cùng lúc: một trong không khí, một trong nước. Sau 2 s chúng ở đâu?" },
      known: [
        { icon: "💨", en: "Speed of light in air", vi: "Tốc độ ánh sáng trong không khí", value: "300 000 km/s" },
        { icon: "💧", en: "Speed of light in water", vi: "Tốc độ ánh sáng trong nước", value: "225 000 km/s" },
        { icon: "⏱️", en: "Time", vi: "Thời gian", value: "2 s" }
      ],
      find: { icon: "❓", en: "Difference in distance travelled", vi: "Chênh lệch quãng đường đi được", value: "? km" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='100' y='50' width='420' height='54' rx='8' fill='#eef6fb' stroke='#b7d3e4'/>" +
        "<rect x='100' y='130' width='420' height='54' rx='8' fill='#cfe6f7' stroke='#6fa8d0'/>" +
        "<text x='20' y='82' font-weight='700' fill='#4a6b80' data-vi='không khí'>air</text>" +
        "<text x='20' y='162' font-weight='700' fill='#1f5f8b' data-vi='nước'>water</text>" +
        "<line x1='110' y1='40' x2='110' y2='196' stroke='#555' stroke-width='2'/>" +
        "<text x='110' y='214' text-anchor='middle' fill='#555' data-vi='xuất phát'>start</text>" +
        "<line x1='110' y1='77' x2='480' y2='77' stroke='#f2b705' stroke-width='5'/><circle cx='484' cy='77' r='8' fill='#ffd54a' stroke='#c99700'/>" +
        "<line x1='110' y1='157' x2='388' y2='157' stroke='#f2b705' stroke-width='5'/><circle cx='392' cy='157' r='8' fill='#ffd54a' stroke='#c99700'/>" +
        "<text x='300' y='70' text-anchor='middle' fill='#333' data-vi='300 000 km/s'>300 000 km/s</text>" +
        "<text x='250' y='150' text-anchor='middle' fill='#333' data-vi='225 000 km/s'>225 000 km/s</text>" +
        "<line x1='392' y1='196' x2='392' y2='222' stroke='#c0392b' stroke-width='2'/><line x1='484' y1='196' x2='484' y2='222' stroke='#c0392b' stroke-width='2'/>" +
        "<line x1='392' y1='212' x2='484' y2='212' stroke='#c0392b' stroke-width='2'/>" +
        "<text x='438' y='240' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='chênh lệch = ? km'>difference = ? km</text>" +
        "<circle cx='225' cy='222' r='13' fill='#fff' stroke='#555' stroke-width='2'/><line x1='225' y1='222' x2='225' y2='213' stroke='#555' stroke-width='2'/><line x1='225' y1='222' x2='232' y2='222' stroke='#555' stroke-width='2'/>" +
        "<text x='246' y='227' fill='#333' font-weight='700' data-vi='sau 2 s'>after 2 s</text>" +
        "</svg>"
    },
    "6.3": {
      caption: { en: "White light through a prism: red and violet leave in slightly different directions (angles drawn larger)", vi: "Ánh sáng trắng qua lăng kính: đỏ và tím đi ra theo hướng hơi khác nhau (góc vẽ to hơn thật)" },
      known: [
        { icon: "🔴", en: "Red light turned through", vi: "Ánh sáng đỏ bị lệch", value: "38.0°" },
        { icon: "🟣", en: "Violet light turned through", vi: "Ánh sáng tím bị lệch", value: "39.5°" }
      ],
      find: { icon: "❓", en: "Angle between red and violet rays", vi: "Góc giữa tia đỏ và tia tím", value: "? °" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#20232b' stroke='#555'/>" +
        "<polygon points='230,50 150,200 310,200' fill='#bfe3f2' fill-opacity='0.55' stroke='#e8f6fc' stroke-width='2'/>" +
        "<line x1='30' y1='150' x2='190' y2='125' stroke='#ffffff' stroke-width='4'/>" +
        "<line x1='190' y1='125' x2='520' y2='73' stroke='#cfd3da' stroke-width='1.5' stroke-dasharray='6 5'/>" +
        "<path d='M190 125 L270 128' stroke='#f5f5f5' stroke-width='3'/>" +
        "<line x1='270' y1='128' x2='530' y2='176' stroke='#ff3b30' stroke-width='3.5'/>" +
        "<line x1='270' y1='128' x2='520' y2='206' stroke='#a259ff' stroke-width='3.5'/>" +
        "<polygon points='128,135 112,132 115,143' fill='#ffffff'/>" +
        "<text x='40' y='176' fill='#ffffff' font-weight='700' data-vi='ánh sáng trắng'>white light</text>" +
        "<text x='230' y='226' text-anchor='middle' fill='#bfe3f2' font-weight='700' data-vi='lăng kính'>prism</text>" +
        "<text x='372' y='116' fill='#cfd3da' data-vi='hướng ban đầu'>original direction</text>" +
        "<text x='468' y='158' fill='#ff6b61' font-weight='700' data-vi='đỏ: 38.0°'>red: 38.0°</text>" +
        "<text x='392' y='222' fill='#c49bff' font-weight='700' data-vi='tím: 39.5°'>violet: 39.5°</text>" +
        "<path d='M500 172 A40 40 0 0 1 494 196' fill='none' stroke='#ffd54a' stroke-width='2.5'/>" +
        "<text x='512' y='196' font-weight='700' font-size='18' fill='#ffd54a' data-vi='?'>?</text>" +
        "</svg>"
    },
    "6.4": {
      caption: { en: "A stage light: a white lamp behind a green filter, shining on a red ball", vi: "Đèn sân khấu: bóng trắng sau tấm lọc lục, chiếu vào một quả bóng đỏ" },
      known: [
        { icon: "💡", en: "Lamp", vi: "Bóng đèn", value: "white" },
        { icon: "🟩", en: "Filter", vi: "Tấm lọc", value: "green" },
        { icon: "⚽", en: "Ball (in white light)", vi: "Quả bóng (dưới ánh sáng trắng)", value: "red" }
      ],
      find: { icon: "❓", en: "Colour the ball looks now", vi: "Màu quả bóng trông lúc này", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#2a2d36' stroke='#555'/>" +
        "<rect x='2' y='196' width='556' height='52' rx='0' fill='#5b4636'/>" +
        "<rect x='30' y='70' width='90' height='70' rx='10' fill='#111' stroke='#888' stroke-width='2'/>" +
        "<circle cx='92' cy='105' r='20' fill='#fffbe6' stroke='#ffe58a' stroke-width='3'/>" +
        "<rect x='124' y='62' width='14' height='86' rx='3' fill='#2ecc71' fill-opacity='0.85' stroke='#a8f0c6'/>" +
        "<polygon points='138,72 138,138 360,178 360,112' fill='#2ecc71' fill-opacity='0.28'/>" +
        "<circle cx='380' cy='160' r='34' fill='#d93a2f' stroke='#ff8a80' stroke-width='2' stroke-dasharray='5 4'/>" +
        "<text x='75' y='162' text-anchor='middle' fill='#fffbe6' font-weight='700' data-vi='bóng trắng'>white lamp</text>" +
        "<text x='131' y='50' text-anchor='middle' fill='#7ee2a8' font-weight='700' data-vi='tấm lọc lục'>green filter</text>" +
        "<text x='380' y='225' text-anchor='middle' fill='#ffb3ab' font-weight='700' data-vi='quả bóng đỏ'>red ball</text>" +
        "<ellipse cx='500' cy='120' rx='26' ry='15' fill='#fff' stroke='#ccc' stroke-width='2'/><circle cx='492' cy='120' r='8' fill='#3a6ea5'/><circle cx='492' cy='120' r='3.5' fill='#111'/>" +
        "<line x1='414' y1='152' x2='470' y2='128' stroke='#aaa' stroke-width='2' stroke-dasharray='5 5'/>" +
        "<rect x='400' y='22' width='146' height='54' rx='12' fill='#fff' stroke='#bbb'/>" +
        "<text x='473' y='45' text-anchor='middle' fill='#333' font-weight='700' data-vi='Quả bóng trông'>What colour</text>" +
        "<text x='473' y='65' text-anchor='middle' fill='#333' font-weight='700' data-vi='màu gì?'>does it look?</text>" +
        "</svg>"
    },
    "6.5": {
      caption: { en: "A counted sample of sand, and all the sand in the large container, on a balance", vi: "Mẫu cát đã đếm và toàn bộ cát trong bình lớn, đặt lên cân" },
      known: [
        { icon: "🔢", en: "Grains counted (G)", vi: "Số hạt đã đếm (G)", value: "200" },
        { icon: "⚖️", en: "Mass of counted grains (S)", vi: "Khối lượng các hạt đã đếm (S)", value: "0.8 g" },
        { icon: "🏺", en: "Mass of all the sand (L)", vi: "Khối lượng toàn bộ cát (L)", value: "96 g" }
      ],
      find: { icon: "❓", en: "Grains in the large container", vi: "Số hạt trong bình lớn", value: "? grains" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='2' y='200' width='556' height='48' fill='#d9c3a0'/>" +
        "<rect x='60' y='176' width='150' height='26' rx='5' fill='#e9ecef' stroke='#777'/><rect x='95' y='182' width='80' height='15' rx='3' fill='#16301f'/>" +
        "<text x='135' y='194' text-anchor='middle' fill='#7dff9b' font-weight='700' font-size='13' data-vi='0.8 g'>0.8 g</text>" +
        "<path d='M105 176 L112 130 L158 130 L165 176 Z' fill='#eaf4fb' stroke='#8aaabb' stroke-width='2'/>" +
        "<path d='M110 176 L114 158 L156 158 L160 176 Z' fill='#d8b26e'/>" +
        "<g fill='#a8823e'><circle cx='122' cy='166' r='2'/><circle cx='132' cy='170' r='2'/><circle cx='142' cy='164' r='2'/><circle cx='150' cy='170' r='2'/><circle cx='128' cy='161' r='2'/></g>" +
        "<text x='135' y='110' text-anchor='middle' fill='#333' font-weight='700' data-vi='200 hạt đã đếm'>200 grains counted</text>" +
        "<rect x='320' y='176' width='180' height='26' rx='5' fill='#e9ecef' stroke='#777'/><rect x='370' y='182' width='80' height='15' rx='3' fill='#16301f'/>" +
        "<text x='410' y='194' text-anchor='middle' fill='#7dff9b' font-weight='700' font-size='13' data-vi='96 g'>96 g</text>" +
        "<path d='M345 176 L355 70 L465 70 L475 176 Z' fill='#eaf4fb' stroke='#8aaabb' stroke-width='2'/>" +
        "<path d='M349 176 L358 100 L462 100 L471 176 Z' fill='#d8b26e'/>" +
        "<text x='410' y='56' text-anchor='middle' fill='#333' font-weight='700' data-vi='bình lớn: ? hạt'>large container: ? grains</text>" +
        "<text x='270' y='140' text-anchor='middle' font-size='26' fill='#b3560c' data-vi='→'>→</text>" +
        "<text x='135' y='228' text-anchor='middle' fill='#4a3b26' data-vi='mẫu (S)'>sample (S)</text>" +
        "<text x='410' y='228' text-anchor='middle' fill='#4a3b26' data-vi='toàn bộ cát (L)'>all the sand (L)</text>" +
        "</svg>"
    },
    "6.6": {
      caption: { en: "A scale model: Ceres becomes a 1 cm ball. How wide is Jupiter on the same scale?", vi: "Mô hình tỉ lệ: Ceres thành viên bi 1 cm. Theo cùng tỉ lệ, Sao Mộc rộng bao nhiêu?" },
      known: [
        { icon: "🟤", en: "Real diameter of Ceres", vi: "Đường kính thật của Ceres", value: "975 km" },
        { icon: "🔘", en: "Width of the Ceres model", vi: "Bề rộng mô hình Ceres", value: "1 cm" },
        { icon: "🟠", en: "Real diameter of Jupiter", vi: "Đường kính thật của Sao Mộc", value: "140 000 km" }
      ],
      find: { icon: "❓", en: "Width of the Jupiter model", vi: "Bề rộng mô hình Sao Mộc", value: "? cm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='14'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#14182a' stroke='#444'/>" +
        "<g fill='#fff' opacity='0.7'><circle cx='40' cy='30' r='1.5'/><circle cx='120' cy='60' r='1'/><circle cx='210' cy='24' r='1.5'/><circle cx='70' cy='200' r='1'/><circle cx='160' cy='228' r='1.5'/><circle cx='530' cy='40' r='1'/></g>" +
        "<circle cx='110' cy='125' r='5' fill='#9c8b7a' stroke='#d6c7b6'/>" +
        "<text x='110' y='100' text-anchor='middle' fill='#e8dccd' font-weight='700' data-vi='mô hình Ceres'>Ceres model</text>" +
        "<text x='110' y='152' text-anchor='middle' fill='#e8dccd' data-vi='1 cm (thật: 975 km)'>1 cm (real: 975 km)</text>" +
        
        "<circle cx='420' cy='120' r='100' fill='#d9a066' stroke='#f3c89a' stroke-width='2'/>" +
        "<path d='M332 90 Q420 80 508 90 M326 116 Q420 108 514 116 M330 146 Q420 138 510 146' fill='none' stroke='#b9773e' stroke-width='6' opacity='0.6'/>" +
        "<ellipse cx='455' cy='162' rx='16' ry='9' fill='#b5533c' opacity='0.8'/>" +
        "<line x1='320' y1='236' x2='520' y2='236' stroke='#ffd54a' stroke-width='2'/><line x1='320' y1='228' x2='320' y2='244' stroke='#ffd54a' stroke-width='2'/><line x1='520' y1='228' x2='520' y2='244' stroke='#ffd54a' stroke-width='2'/>" +
        "<rect x='360' y='225' width='120' height='20' rx='5' fill='#14182a'/>" +
        "<text x='420' y='240' text-anchor='middle' fill='#ffd54a' font-weight='700' data-vi='? cm'>? cm</text>" +
        "<text x='420' y='60' text-anchor='middle' fill='#3b2410' font-weight='700' data-vi='mô hình Sao Mộc'>Jupiter model</text>" +
        "<text x='420' y='192' text-anchor='middle' fill='#3b2410' data-vi='thật: 140 000 km'>real: 140 000 km</text>" +
        "</svg>"
    }
  }
});
