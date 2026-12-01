// 🧪 Lab scenes — Unit 6 Earth physics (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 6,
  scenes: {
    "6.1": {
      caption: { en: "Minh sees the flash at once; the thunder reaches him 5 seconds later", vi: "Minh thấy tia chớp gần như ngay lập tức; 5 giây sau tiếng sấm mới tới" },
      known: [
        { icon: "⏱️", en: "Time from flash to thunder", vi: "Thời gian từ chớp tới sấm", value: "5 s" },
        { icon: "🔊", en: "Speed of sound in air", vi: "Tốc độ âm trong không khí", value: "343 m/s" }
      ],
      find: { icon: "❓", en: "Distance to the lightning", vi: "Khoảng cách tới tia sét", value: "? m" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='180' fill='#dfe6ee'/><rect x='0' y='180' width='560' height='50' fill='#8bc34a'/>" +
        "<g fill='#78909c'><circle cx='60' cy='40' r='28'/><circle cx='100' cy='30' r='32'/><circle cx='140' cy='42' r='26'/><rect x='40' y='40' width='120' height='28'/></g>" +
        "<path d='M100 68 L84 112 L102 112 L86 176 L124 102 L104 102 L118 68 Z' fill='#ffd600' stroke='#f9a825'/>" +
        "<g fill='#333'><circle cx='480' cy='128' r='10'/><path d='M480 138 L480 162 M466 148 L494 148 M480 162 L470 180 M480 162 L490 180' stroke='#333' stroke-width='4'/></g>" +
        "<text x='480' y='104' text-anchor='middle' font-weight='700' fill='#333' data-vi='Minh'>Minh</text>" +
        "<path d='M130 100 L450 100' stroke='#f9a825' stroke-width='2' stroke-dasharray='8 4'/>" +
        "<text x='290' y='92' text-anchor='middle' fill='#b8860b' data-vi='ánh sáng: tới gần như ngay'>light: arrives almost at once</text>" +
        "<g fill='none' stroke='#5b7a99' stroke-width='2'><path d='M160 120 q10 20 0 40'/><path d='M200 120 q10 20 0 40'/><path d='M240 120 q10 20 0 40'/><path d='M280 120 q10 20 0 40'/><path d='M320 120 q10 20 0 40'/><path d='M360 120 q10 20 0 40'/><path d='M400 120 q10 20 0 40'/></g>" +
        "<text x='290' y='176' text-anchor='middle' fill='#2c4a6b' data-vi='âm thanh: 343 m/s, mất 5 s'>sound: 343 m/s, takes 5 s</text>" +
        "<path d='M100 205 L480 205 M100 198 L100 212 M480 198 L480 212' stroke='#333' stroke-width='2'/>" +
        "<rect x='255' y='194' width='70' height='22' rx='4' fill='#fff'/><text x='290' y='210' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='? m'>? m</text>" +
        "</svg>"
    },
    "6.2": {
      caption: { en: "Echo sounding: the sound goes down to the sea bed and the echo comes back up", vi: "Đo độ sâu bằng tiếng vang: âm đi xuống đáy biển rồi tiếng vang dội lên" },
      known: [
        { icon: "⏱️", en: "Time for the echo to return", vi: "Thời gian tiếng vang quay về", value: "0.4 s" },
        { icon: "🌊", en: "Speed of sound in water", vi: "Tốc độ âm trong nước", value: "1500 m/s" }
      ],
      find: { icon: "❓", en: "Depth of the sea", vi: "Độ sâu của biển", value: "? m" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='60' width='560' height='150' fill='#4f9fd8'/><rect x='0' y='0' width='560' height='60' fill='#eaf5fd'/>" +
        "<path d='M0 210 Q80 196 160 210 T320 208 T480 212 L560 206 L560 250 L0 250 Z' fill='#c9a46a'/>" +
        "<path d='M180 44 L320 44 L300 66 L200 66 Z' fill='#d84315'/><rect x='240' y='18' width='30' height='26' fill='#fff' stroke='#555'/>" +
        "<path d='M235 70 L235 196' stroke='#fff' stroke-width='3'/><path d='M228 188 L235 202 L242 188 Z' fill='#fff'/>" +
        "<path d='M265 202 L265 76' stroke='#ffeb3b' stroke-width='3' stroke-dasharray='8 4'/><path d='M258 84 L265 70 L272 84 Z' fill='#ffeb3b'/>" +
        "<text x='225' y='130' text-anchor='end' font-weight='700' fill='#fff' data-vi='âm đi xuống'>sound down</text>" +
        "<text x='275' y='130' font-weight='700' fill='#fff59d' data-vi='tiếng vang đi lên'>echo up</text>" +
        "<text x='160' y='236' text-anchor='middle' font-weight='700' fill='#5d4037' data-vi='đáy biển'>sea bed</text>" +
        "<path d='M440 66 L440 204 M432 66 L448 66 M432 204 L448 204' stroke='#fff' stroke-width='2'/>" +
        "<rect x='416' y='124' width='48' height='22' rx='4' fill='#fff'/><text x='440' y='140' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='? m'>? m</text>" +
        "<text x='470' y='108' fill='#fff' data-vi='độ sâu'>depth</text>" +
        "<text x='340' y='30' fill='#333' data-vi='đi + về: 0,4 s'>down + back: 0.4 s</text>" +
        "<text x='20' y='90' fill='#fff' data-vi='âm trong nước: 1500 m/s'>sound in water: 1500 m/s</text>" +
        "</svg>"
    },
    "6.3": {
      caption: { en: "A tectonic plate creeps 4 cm a year, over a million years", vi: "Một mảng kiến tạo trượt 4 cm mỗi năm, suốt một triệu năm" },
      known: [
        { icon: "🐢", en: "Plate speed", vi: "Tốc độ mảng", value: "4 cm / year" },
        { icon: "⏳", en: "Time", vi: "Thời gian", value: "1 000 000 years" },
        { icon: "📏", en: "1 m", vi: "1 m", value: "100 cm" },
        { icon: "📏", en: "1 km", vi: "1 km", value: "1000 m" }
      ],
      find: { icon: "❓", en: "Distance moved", vi: "Quãng đường mảng đi được", value: "? km" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<rect x='20' y='60' width='520' height='40' fill='#8d6e63' stroke='#5d4037'/>" +
        "<path d='M280 60 L280 100' stroke='#3e2723' stroke-width='2' stroke-dasharray='4 3'/>" +
        "<text x='150' y='85' text-anchor='middle' font-weight='700' fill='#fff' data-vi='mảng kiến tạo (vỏ Trái Đất)'>tectonic plate (crust)</text>" +
        "<rect x='20' y='100' width='520' height='70' fill='#e57a3c'/>" +
        "<text x='280' y='132' text-anchor='middle' font-weight='700' fill='#fff' data-vi='lớp phủ: đá rắn rất nóng'>mantle: very hot solid rock</text>" +
        "<text x='280' y='152' text-anchor='middle' fill='#fff' data-vi='chảy rất chậm, như sáp mềm'>flows very slowly, like soft wax</text>" +
        "<path d='M330 80 L470 80' stroke='#ffeb3b' stroke-width='4'/><path d='M468 72 L484 80 L468 88 Z' fill='#ffeb3b'/>" +
        "<text x='410' y='50' text-anchor='middle' font-weight='700' fill='#333' data-vi='4 cm mỗi năm'>4 cm each year</text>" +
        "<path d='M40 200 L520 200' stroke='#555' stroke-width='2'/>" +
        "<g fill='#555'><circle cx='40' cy='200' r='5'/><circle cx='70' cy='200' r='5'/><circle cx='520' cy='200' r='5'/></g>" +
        "<text x='55' y='222' text-anchor='middle' font-size='12' fill='#333' data-vi='1 năm: 4 cm'>1 year: 4 cm</text>" +
        "<text x='280' y='192' text-anchor='middle' fill='#555' data-vi='… cứ mỗi năm thêm 4 cm …'>… 4 cm more every year …</text>" +
        "<text x='520' y='222' text-anchor='end' font-weight='700' fill='#c0392b' data-vi='1 000 000 năm: ? km'>1 000 000 years: ? km</text>" +
        "</svg>"
    },
    "6.4": {
      caption: { en: "A quiet volcano: no eruption for 3000 years, but there is still magma deep below it", vi: "Một núi lửa yên lặng: 3000 năm không phun, nhưng sâu bên dưới vẫn còn macma" },
      known: [
        { icon: "🌋", en: "Last eruption", vi: "Lần phun gần nhất", value: "3000 years ago" },
        { icon: "🔥", en: "Under the volcano", vi: "Bên dưới núi lửa", value: "magma below" }
      ],
      find: { icon: "❓", en: "Active, dormant or extinct?", vi: "Đang hoạt động, đang ngủ hay đã tắt?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='130' fill='#e3f2fd'/>" +
        "<path d='M90 130 L230 40 L270 40 L410 130 Z' fill='#8d6e63' stroke='#5d4037' stroke-width='2'/>" +
        "<path d='M230 40 L270 40 L262 52 L238 52 Z' fill='#5d4037'/>" +
        "<path d='M120 104 L150 90 M360 110 L330 92' stroke='#7cb342' stroke-width='6'/>" +
        "<rect x='0' y='130' width='560' height='120' fill='#a1887f'/>" +
        "<path d='M248 52 L248 180 M252 52 L252 180' stroke='#bf360c' stroke-width='3' stroke-dasharray='6 5'/>" +
        "<ellipse cx='250' cy='205' rx='110' ry='32' fill='#ff7043' stroke='#bf360c' stroke-width='2'/>" +
        "<g fill='none' stroke='#fff' stroke-width='2.5'><path d='M190 210 q20 -14 40 0'/><path d='M260 200 q20 -14 40 0'/></g>" +
        "<path d='M228 206 L236 198 L238 210 Z M298 196 L306 188 L308 200 Z' fill='#fff'/>" +
        "<text x='250' y='232' text-anchor='middle' font-weight='700' fill='#fff' data-vi='vẫn còn macma'>magma still there</text>" +
        "<rect x='420' y='40' width='130' height='50' rx='6' fill='#fff' stroke='#5d4037' stroke-width='2'/>" +
        "<text x='485' y='60' text-anchor='middle' fill='#333' data-vi='Không phun trào'>No eruption</text>" +
        "<text x='485' y='80' text-anchor='middle' font-weight='700' fill='#333' data-vi='trong 3000 năm'>for 3000 years</text>" +
        "<path d='M440 150 L540 150 L540 200 L440 200 Z' fill='#fff' stroke='#333'/>" +
        "<path d='M446 176 L462 176 L468 162 L474 190 L480 168 L486 182 L492 172 L498 176 L534 176' fill='none' stroke='#c62828' stroke-width='2'/>" +
        "<text x='490' y='218' text-anchor='middle' font-size='12' fill='#fff' data-vi='nhà khoa học đo'>scientists measure</text>" +
        "<text x='250' y='26' text-anchor='middle' font-weight='700' fill='#333' data-vi='Loại núi lửa: ?'>Kind of volcano: ?</text>" +
        "</svg>"
    },
    "6.5": {
      caption: { en: "A solar eclipse: the Moon passes between the Sun and the Earth", vi: "Nhật thực: Mặt Trăng đi vào giữa Mặt Trời và Trái Đất" },
      known: [
        { icon: "🌑", en: "Eclipse pattern repeats every", vi: "Chu kì nhật thực lặp lại sau", value: "223 lunar months" },
        { icon: "📅", en: "One lunar month", vi: "Một tháng âm lịch", value: "29.5 days" }
      ],
      find: { icon: "❓", en: "Days in 223 lunar months", vi: "Số ngày trong 223 tháng âm lịch", value: "? days" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='140' fill='#1a2340'/>" +
        "<circle cx='40' cy='70' r='50' fill='#fdd835'/>" +
        "<path d='M300 58 L448 68 L448 72 L300 82 Z' fill='#000' opacity='0.45'/>" +
        "<circle cx='300' cy='70' r='12' fill='#bdbdbd'/>" +
        "<circle cx='480' cy='70' r='34' fill='#1e88e5'/><path d='M466 50 q10 10 0 20 q14 6 6 20' fill='none' stroke='#43a047' stroke-width='6'/>" +
        "<g text-anchor='middle' font-weight='700'><text x='60' y='134' fill='#fdd835' data-vi='Mặt Trời'>Sun</text><text x='300' y='104' fill='#e0e0e0' data-vi='Mặt Trăng'>Moon</text><text x='480' y='124' fill='#90caf9' data-vi='Trái Đất'>Earth</text></g>" +
        "<text x='390' y='28' text-anchor='middle' font-size='12' fill='#e0e0e0' data-vi='bóng Mặt Trăng'>Moon’s shadow</text>" +
        "<g fill='#fff' stroke='#5b7a99'><rect x='30' y='160' width='60' height='40' rx='4'/><rect x='100' y='160' width='60' height='40' rx='4'/><rect x='170' y='160' width='60' height='40' rx='4'/><rect x='300' y='160' width='60' height='40' rx='4'/></g>" +
        "<g text-anchor='middle' font-size='12' fill='#333'><text x='60' y='178' data-vi='tháng 1'>month 1</text><text x='130' y='178' data-vi='tháng 2'>month 2</text><text x='200' y='178' data-vi='tháng 3'>month 3</text><text x='330' y='178' data-vi='tháng 223'>month 223</text>" +
        "<text x='60' y='194' data-vi='29,5 ngày'>29.5 days</text><text x='130' y='194' data-vi='29,5 ngày'>29.5 days</text><text x='200' y='194' data-vi='29,5 ngày'>29.5 days</text><text x='330' y='194' data-vi='29,5 ngày'>29.5 days</text></g>" +
        "<text x='265' y='186' text-anchor='middle' font-weight='700' fill='#333' data-vi='…'>…</text>" +
        "<text x='460' y='186' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='Tổng: ? ngày'>Total: ? days</text>" +
        "<path d='M30 214 L360 214 M30 208 L30 220 M360 208 L360 220' stroke='#333'/>" +
        "<text x='195' y='232' text-anchor='middle' font-size='12' fill='#333' data-vi='223 tháng âm lịch, rồi nhật thực lặp lại'>223 lunar months, then the eclipses repeat</text>" +
        "</svg>"
    }
  }
});
