// 🧪 Lab scenes — Unit 3 Forces and energy (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 3,
  scenes: {
    "3.1": {
      caption: { en: "An astronaut of mass 70 kg standing on the Moon (gravity 1.6 N/kg)", vi: "Phi hành gia khối lượng 70 kg đứng trên Mặt Trăng (lực hấp dẫn 1,6 N/kg)" },
      known: [
        { icon: "🧑‍🚀", en: "Mass of astronaut (with suit)", vi: "Khối lượng phi hành gia (kể cả đồ)", value: "70 kg" },
        { icon: "🌙", en: "Strength of gravity on the Moon", vi: "Lực hấp dẫn trên Mặt Trăng", value: "1.6 N/kg" }
      ],
      find: { icon: "⚖️", en: "Weight on the Moon", vi: "Trọng lượng trên Mặt Trăng", value: "? N" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='230' fill='#1d2440'/>" +
        "<g fill='#ffffff'><circle cx='40' cy='30' r='1.5'/><circle cx='260' cy='20' r='1.5'/><circle cx='330' cy='60' r='1.5'/><circle cx='520' cy='120' r='1.5'/><circle cx='200' cy='70' r='1.5'/></g>" +
        "<circle cx='480' cy='45' r='22' fill='#4a90d9'/><path d='M468 35 C476 30 486 40 480 48 C474 54 466 46 468 35 Z' fill='#4f9a45'/>" +
        "<text x='480' y='86' text-anchor='middle' fill='#cfd8e3' font-size='12' data-vi='Trái Đất ở xa'>Earth, far away</text>" +
        "<path d='M0 185 C120 175 260 190 560 180 L560 230 L0 230 Z' fill='#b9bcc2'/>" +
        "<g fill='#9a9ea6'><ellipse cx='70' cy='205' rx='22' ry='6'/><ellipse cx='420' cy='210' rx='30' ry='7'/></g>" +
        "<circle cx='150' cy='80' r='20' fill='#ffffff' stroke='#555' stroke-width='2'/><rect x='140' y='72' width='22' height='14' rx='5' fill='#f2b134'/>" +
        "<rect x='130' y='100' width='40' height='48' rx='8' fill='#f2f2f2' stroke='#555' stroke-width='2'/>" +
        "<rect x='112' y='104' width='14' height='38' rx='6' fill='#f2f2f2' stroke='#555'/><rect x='174' y='104' width='14' height='38' rx='6' fill='#f2f2f2' stroke='#555'/>" +
        "<rect x='134' y='148' width='14' height='34' rx='5' fill='#f2f2f2' stroke='#555'/><rect x='152' y='148' width='14' height='34' rx='5' fill='#f2f2f2' stroke='#555'/>" +
        "<line x1='150' y1='125' x2='150' y2='205' stroke='#ff7a59' stroke-width='4'/><polygon points='142,203 150,218 158,203' fill='#ff7a59'/>" +
        "<text x='164' y='214' font-weight='700' fill='#8b1a10' data-vi='trọng lượng = ? N'>weight = ? N</text>" +
        "<text x='215' y='115' font-weight='700' fill='#ffffff' data-vi='khối lượng = 70 kg (kể cả đồ)'>mass = 70 kg (with suit)</text>" +
        "<text x='215' y='140' font-weight='700' fill='#f7c948' data-vi='hấp dẫn Mặt Trăng: 1,6 N/kg'>Moon gravity: 1.6 N/kg</text>" +
        "<text x='20' y='24' font-weight='700' fill='#ffffff' data-vi='Trên Mặt Trăng'>On the Moon</text>" +
        "</svg>"
    },
    "3.3": {
      caption: { en: "The Earth moving along its orbit around the Sun at about 30 km/s", vi: "Trái Đất chuyển động trên quỹ đạo quanh Mặt Trời với tốc độ khoảng 30 km/s" },
      known: [
        { icon: "🌍", en: "Orbit speed of the Earth", vi: "Tốc độ quỹ đạo của Trái Đất", value: "30 km/s" },
        { icon: "⏱️", en: "Time", vi: "Thời gian", value: "1 hour" }
      ],
      find: { icon: "📏", en: "Distance travelled in 1 hour", vi: "Quãng đường đi trong 1 giờ", value: "? km" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 235' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='235' fill='#1d2440'/>" +
        "<ellipse cx='200' cy='120' rx='150' ry='90' fill='none' stroke='#8fa3c0' stroke-width='2' stroke-dasharray='6 6'/>" +
        "<circle cx='200' cy='120' r='28' fill='#f7c948'/>" +
        "<text x='200' y='168' text-anchor='middle' fill='#f7c948' data-vi='Mặt Trời'>Sun</text>" +
        "<text x='200' y='228' text-anchor='middle' fill='#8fa3c0' data-vi='quỹ đạo'>orbit</text>" +
        "<path d='M350 120 A150 90 0 0 0 341 89' fill='none' stroke='#ff9f43' stroke-width='6'/>" +
        "<circle cx='350' cy='120' r='12' fill='#4a90d9'/>" +
        "<text x='350' y='150' text-anchor='middle' fill='#ffffff' data-vi='Trái Đất'>Earth</text>" +
        "<line x1='350' y1='106' x2='350' y2='58' stroke='#ffffff' stroke-width='3'/><polygon points='343,60 350,46 357,60' fill='#ffffff'/>" +
        "<text x='340' y='44' text-anchor='end' font-weight='700' fill='#ffffff' data-vi='30 km/s'>30 km/s</text>" +
        "<text x='366' y='95' font-weight='700' fill='#ff9f43' data-vi='quãng đường trong'>distance in</text>" +
        "<text x='366' y='111' font-weight='700' fill='#ff9f43' data-vi='1 giờ = ? km'>1 hour = ? km</text>" +
        "<circle cx='490' cy='175' r='28' fill='#ffffff' stroke='#8fa3c0' stroke-width='3'/>" +
        "<line x1='490' y1='175' x2='490' y2='155' stroke='#333' stroke-width='3'/><line x1='490' y1='175' x2='504' y2='175' stroke='#333' stroke-width='2'/>" +
        "<text x='490' y='224' text-anchor='middle' fill='#ffffff' data-vi='1 giờ'>1 hour</text>" +
        "</svg>"
    },
    "3.4": {
      caption: { en: "A harbour wall: the water level goes up and down with the tides", vi: "Tường bến cảng: mực nước lên xuống theo thủy triều" },
      known: [
        { icon: "🌊", en: "Average depth of water", vi: "Độ sâu trung bình của nước", value: "6 m" },
        { icon: "↕️", en: "Tidal range", vi: "Biên độ thủy triều", value: "3 m" }
      ],
      find: { icon: "📏", en: "Maximum depth of water", vi: "Độ sâu lớn nhất của nước", value: "? m" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 232' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='232' fill='#eef6fd'/>" +
        "<rect x='50' y='90' width='510' height='120' fill='#7fb3e6'/>" +
        "<rect x='0' y='210' width='560' height='22' fill='#c9a27a'/>" +
        "<rect x='20' y='30' width='30' height='180' fill='#9aa0a8' stroke='#6b7078'/>" +
        "<g stroke-width='2' stroke-dasharray='8 5'><line x1='50' y1='60' x2='560' y2='60' stroke='#1f4e8c'/><line x1='50' y1='120' x2='560' y2='120' stroke='#0d3a66'/></g>" +
        "<line x1='50' y1='90' x2='560' y2='90' stroke='#1f6fd1' stroke-width='2'/>" +
        "<text x='58' y='54' font-weight='700' fill='#1f4e8c' data-vi='triều cao'>high tide</text>" +
        "<text x='58' y='84' fill='#1f4e8c' data-vi='mực trung bình'>average level</text>" +
        "<text x='58' y='137' font-weight='700' fill='#0d3a66' data-vi='triều thấp'>low tide</text>" +
        "<line x1='200' y1='208' x2='200' y2='100' stroke='#ffffff' stroke-width='3'/><polygon points='194,102 200,90 206,102' fill='#ffffff'/>" +
        "<text x='208' y='170' font-weight='700' fill='#ffffff' data-vi='độ sâu trung bình'>average depth</text><text x='208' y='186' font-weight='700' fill='#ffffff' data-vi='6 m'>6 m</text>" +
        "<line x1='330' y1='208' x2='330' y2='70' stroke='#c0392b' stroke-width='3'/><polygon points='324,72 330,60 336,72' fill='#c0392b'/>" +
        "<text x='338' y='170' font-weight='700' fill='#8b1a10' data-vi='độ sâu lớn nhất'>maximum depth</text><text x='338' y='186' font-weight='700' fill='#8b1a10' data-vi='= ? m'>= ? m</text>" +
        "<g stroke='#333' stroke-width='2'><line x1='440' y1='60' x2='440' y2='120'/><line x1='433' y1='60' x2='447' y2='60'/><line x1='433' y1='120' x2='447' y2='120'/></g>" +
        "<text x='452' y='104' font-weight='700' fill='#333' data-vi='biên độ 3 m'>range 3 m</text>" +
        "<path d='M500 80 L552 80 L544 90 L508 90 Z' fill='#c0504d'/><line x1='526' y1='80' x2='526' y2='62' stroke='#555' stroke-width='2'/><polygon points='527,62 527,78 540,78' fill='#ffffff'/>" +
        "<text x='280' y='24' text-anchor='middle' font-weight='700' fill='#333' data-vi='Bến cảng'>Harbour</text>" +
        "</svg>"
    },
    "3.6": {
      caption: { en: "Mai's group heats cooking oil with a candle and reads the temperature every minute", vi: "Nhóm Mai đun dầu ăn bằng nến và đọc nhiệt độ mỗi phút" },
      known: [
        { icon: "🌡️", en: "Starting temperature", vi: "Nhiệt độ ban đầu", value: "22 °C" },
        { icon: "⏱️", en: "Readings", vi: "Số đo", value: "every 1 min" },
        { icon: "🔥", en: "Rise we look for", vi: "Mức tăng cần tìm", value: "+10 °C" }
      ],
      find: { icon: "⏳", en: "Time for a 10 °C rise", vi: "Thời gian để tăng 10 °C", value: "? min" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='60' y='80' width='80' height='70' fill='#ffffff' stroke='#5b7a99' stroke-width='2'/><rect x='62' y='108' width='76' height='40' fill='#f4d35e'/>" +
        "<line x1='115' y1='55' x2='115' y2='138' stroke='#888' stroke-width='4'/><circle cx='115' cy='140' r='5' fill='#e64a3c'/>" +
        "<g stroke='#555' stroke-width='3'><line x1='45' y1='152' x2='155' y2='152'/><line x1='55' y1='152' x2='45' y2='215'/><line x1='145' y1='152' x2='155' y2='215'/></g>" +
        "<rect x='92' y='185' width='16' height='30' fill='#fdf6e3' stroke='#c9a46a'/><line x1='100' y1='185' x2='100' y2='178' stroke='#333'/>" +
        "<path d='M100 178 C93 170 97 162 100 156 C103 162 107 170 100 178 Z' fill='#f39c12'/>" +
        "<text x='125' y='60' fill='#555' data-vi='nhiệt kế'>thermometer</text>" +
        "<text x='150' y='128' fill='#555' data-vi='dầu ăn'>cooking oil</text>" +
        "<text x='100' y='228' text-anchor='middle' fill='#555' data-vi='nến'>candle</text>" +
        "<text x='395' y='30' text-anchor='middle' font-weight='700' fill='#333' data-vi='Kết quả của nhóm Mai'>Mai's results</text>" +
        "<g fill='#ffffff' stroke='#5b7a99'><rect x='240' y='44' width='310' height='30'/><rect x='240' y='74' width='310' height='30'/></g>" +
        "<rect x='240' y='44' width='110' height='60' fill='#eaf3fb' stroke='#5b7a99'/>" +
        "<g stroke='#5b7a99'><line x1='390' y1='44' x2='390' y2='104'/><line x1='430' y1='44' x2='430' y2='104'/><line x1='470' y1='44' x2='470' y2='104'/><line x1='510' y1='44' x2='510' y2='104'/></g>" +
        "<text x='248' y='64' font-weight='700' fill='#333' data-vi='Thời gian (phút)'>Time (min)</text><text x='248' y='94' font-weight='700' fill='#333' data-vi='Nhiệt độ (°C)'>Temp (°C)</text>" +
        "<g fill='#333' text-anchor='middle'><text x='370' y='64' data-vi='0'>0</text><text x='410' y='64' data-vi='1'>1</text><text x='450' y='64' data-vi='2'>2</text><text x='490' y='64' data-vi='3'>3</text><text x='530' y='64' data-vi='4'>4</text>" +
        "<text x='370' y='94' data-vi='22'>22</text><text x='410' y='94' data-vi='24,5'>24.5</text><text x='450' y='94' data-vi='27'>27</text><text x='490' y='94' data-vi='29,5'>29.5</text><text x='530' y='94' data-vi='32'>32</text></g>" +
        "<text x='395' y='145' text-anchor='middle' fill='#333' data-vi='bắt đầu 22 °C, cần tăng thêm 10 °C'>start 22 °C, needs to rise by 10 °C</text>" +
        "<text x='395' y='172' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='Sau ? phút'>After ? minutes</text>" +
        "</svg>"
    },
    "3.7": {
      caption: { en: "Energy flow in a filament lamp: 60 J in, only 15% comes out as light", vi: "Dòng năng lượng của bóng đèn sợi đốt: vào 60 J, chỉ 15% thành ánh sáng" },
      known: [
        { icon: "⚡", en: "Electrical energy supplied", vi: "Điện năng cung cấp", value: "60 J" },
        { icon: "💡", en: "Changed into light", vi: "Chuyển thành ánh sáng", value: "15%" }
      ],
      find: { icon: "🔥", en: "Wasted as thermal energy", vi: "Hao phí thành nhiệt năng", value: "? J" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 235' font-family='sans-serif' font-size='13'>" +
        "<circle cx='55' cy='40' r='18' fill='#ffe066' stroke='#a8761a' stroke-width='2'/><rect x='47' y='57' width='16' height='12' fill='#9aa0a8'/>" +
        "<path d='M49 44 L53 34 L57 44 L61 34' fill='none' stroke='#a8761a' stroke-width='2'/>" +
        "<text x='84' y='45' font-weight='700' fill='#333' data-vi='Bóng đèn sợi đốt'>Filament lamp</text>" +
        "<rect x='30' y='90' width='230' height='60' fill='#7aa6e0'/>" +
        "<text x='145' y='118' text-anchor='middle' font-weight='700' fill='#0d2a50' data-vi='điện năng vào'>electrical energy in</text>" +
        "<text x='145' y='136' text-anchor='middle' font-weight='700' fill='#0d2a50' data-vi='60 J'>60 J</text>" +
        "<path d='M260 90 C340 90 340 40 420 40 L520 40 L520 49 L420 49 C350 49 350 99 260 99 Z' fill='#f7c948'/>" +
        "<polygon points='520,34 540,44.5 520,55' fill='#f7c948'/>" +
        "<text x='430' y='28' font-weight='700' fill='#a8761a' data-vi='ánh sáng 15%'>light 15%</text>" +
        "<path d='M260 99 C340 99 340 150 420 150 L520 150 L520 201 L420 201 C330 201 330 150 260 150 Z' fill='#e8743b'/>" +
        "<polygon points='520,140 545,175.5 520,211' fill='#e8743b'/>" +
        "<text x='400' y='226' text-anchor='middle' font-weight='700' fill='#b3471b' data-vi='nhiệt năng hao phí = ? J'>thermal energy wasted = ? J</text>" +
        "</svg>"
    }
  }
});
