// 🧪 Lab scenes — Unit 5 Materials and cycles on Earth (Science 8). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s8", unit: 5,
  scenes: {
    "5.1": {
      caption: { en: "An oxygen atom: 8 protons and 8 neutrons in the nucleus, 8 electrons around it", vi: "Nguyên tử oxygen: 8 proton và 8 neutron ở hạt nhân, 8 electron chuyển động quanh" },
      known: [
        { icon: "🔴", en: "Protons (charge +1 each)", vi: "Proton (mỗi hạt +1)", value: "8" },
        { icon: "⚪", en: "Neutrons (no charge)", vi: "Neutron (không mang điện)", value: "8" },
        { icon: "🔵", en: "Electrons (charge −1 each)", vi: "Electron (mỗi hạt −1)", value: "8" }
      ],
      find: { icon: "❓", en: "Overall charge of the atom", vi: "Điện tích tổng của nguyên tử", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 260' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='256' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<circle cx='150' cy='132' r='98' fill='#eef4fb' stroke='#9bb7d4' stroke-dasharray='5 4'/>" +
        "<circle cx='150.0' cy='132.0' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='159.0' cy='132.0' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='154.5' cy='139.8' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='145.5' cy='139.8' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='141.0' cy='132.0' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='145.5' cy='124.2' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='154.5' cy='124.2' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='167.2' cy='137.3' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='159.8' cy='147.1' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='147.7' cy='149.9' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='136.8' cy='144.2' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='132.0' cy='132.9' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='135.7' cy='121.1' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='146.0' cy='114.4' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='158.2' cy='116.0' r='7' fill='#e05a4f' stroke='#fff' stroke-width='1'/>" +
        "<circle cx='166.6' cy='125.0' r='7' fill='#b9b9b9' stroke='#fff' stroke-width='1'/><circle cx='246.0' cy='151.5' r='8' fill='#3d7cc9'/>" +
        "<text x='246.0' y='155.5' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='204.1' cy='213.7' r='8' fill='#3d7cc9'/>" +
        "<text x='204.1' y='217.7' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='130.5' cy='228.0' r='8' fill='#3d7cc9'/>" +
        "<text x='130.5' y='232.0' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='68.3' cy='186.1' r='8' fill='#3d7cc9'/>" +
        "<text x='68.3' y='190.1' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='54.0' cy='112.5' r='8' fill='#3d7cc9'/>" +
        "<text x='54.0' y='116.5' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='95.9' cy='50.3' r='8' fill='#3d7cc9'/>" +
        "<text x='95.9' y='54.3' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='169.5' cy='36.0' r='8' fill='#3d7cc9'/>" +
        "<text x='169.5' y='40.0' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text><circle cx='231.7' cy='77.9' r='8' fill='#3d7cc9'/>" +
        "<text x='231.7' y='81.9' text-anchor='middle' fill='#fff' font-weight='700' data-vi='−'>−</text>" +
        "<path d='M172 120 L292 66' stroke='#666' stroke-width='1.5' fill='none'/>" +
        "<text x='296' y='60' font-weight='700' fill='#333' data-vi='hạt nhân: 8 proton'>nucleus: 8 protons</text>" +
        "<text x='296' y='78' fill='#333' data-vi='và 8 neutron'>and 8 neutrons</text><path d='M241 98 L292 112' stroke='#666' stroke-width='1.5' fill='none'/>" +
        "<text x='296' y='116' font-weight='700' fill='#333' data-vi='8 electron chuyển động'>8 electrons move</text>" +
        "<text x='296' y='134' fill='#333' data-vi='quanh hạt nhân'>around the nucleus</text>" +
        "<rect x='292' y='152' width='254' height='92' rx='10' fill='#fff' stroke='#ccc'/><circle cx='310' cy='172' r='7' fill='#e05a4f'/>" +
        "<text x='324' y='177' fill='#333' data-vi='proton: điện tích +1'>proton: charge +1</text><circle cx='310' cy='196' r='7' fill='#b9b9b9'/>" +
        "<text x='324' y='201' fill='#333' data-vi='neutron: không mang điện'>neutron: no charge</text><circle cx='310' cy='220' r='7' fill='#3d7cc9'/>" +
        "<text x='324' y='225' fill='#333' data-vi='electron: điện tích −1'>electron: charge −1</text>" +
        "<text x='150' y='252' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='nguyên tử oxygen: điện tích tổng = ?'>oxygen atom: overall charge = ?</text>" +
        "</svg>"
    },
    "5.2": {
      caption: { en: "From a seawater sample to its salts, then to the sodium chloride in those salts", vi: "Từ mẫu nước biển tới phần muối, rồi tới sodium chloride trong phần muối đó" },
      known: [
        { icon: "🌊", en: "Mass of the seawater sample", vi: "Khối lượng mẫu nước biển", value: "400 g" },
        { icon: "🧂", en: "Salts in seawater", vi: "Muối trong nước biển", value: "3.5%" },
        { icon: "⚪", en: "Sodium chloride in the salts", vi: "Sodium chloride trong phần muối", value: "68%" }
      ],
      find: { icon: "❓", en: "Mass of sodium chloride", vi: "Khối lượng sodium chloride", value: "? g" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<path d='M40 60 L40 190 Q40 200 50 200 L140 200 Q150 200 150 190 L150 60' fill='none' stroke='#555' stroke-width='2.5'/>" +
        "<path d='M42 95 Q65 85 95 95 T148 95 L148 190 Q148 198 140 198 L50 198 Q42 198 42 190 Z' fill='#7fb8e6' opacity='0.8'/>" +
        "<text x='95' y='145' text-anchor='middle' fill='#123' font-weight='700' data-vi='nước biển'>seawater</text>" +
        "<text x='95' y='163' text-anchor='middle' fill='#123' font-weight='700' data-vi='400 g'>400 g</text>" +
        "<text x='95' y='228' text-anchor='middle' fill='#555' data-vi='mẫu nước biển'>the sample</text>" +
        "<path d='M160 140 L222 140' stroke='#c0392b' stroke-width='3' fill='none'/><path d='M222 132 L234 140 L222 148 Z' fill='#c0392b'/>" +
        "<text x='197' y='126' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='3.5% là muối'>3.5% is salts</text>" +
        "<path d='M250 190 Q300 120 350 190 Z' fill='#f4f1ea' stroke='#999'/>" +
        "<text x='300' y='212' text-anchor='middle' fill='#333' font-weight='700' data-vi='muối'>salts</text>" +
        "<text x='300' y='228' text-anchor='middle' fill='#555' data-vi='(hỗn hợp)'>(a mixture)</text>" +
        "<path d='M360 140 L410 140' stroke='#c0392b' stroke-width='3' fill='none'/><path d='M410 132 L422 140 L410 148 Z' fill='#c0392b'/>" +
        "<text x='390' y='116' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='68% của'>68% of the</text>" +
        "<text x='390' y='130' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='phần muối'>salts</text>" +
        "<rect x='432' y='60' width='60' height='140' fill='#ddd' stroke='#888'/><rect x='432' y='104.8' width='60' height='95.2' fill='#fff' stroke='#888'/>" +
        "<text x='462' y='157' text-anchor='middle' fill='#333' font-weight='700' data-vi='NaCl'>NaCl</text>" +
        "<text x='462' y='86' text-anchor='middle' fill='#555' data-vi='muối'>other</text>" +
        "<text x='462' y='100' text-anchor='middle' fill='#555' data-vi='khác'>salts</text>" +
        "<text x='462' y='228' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='sodium chloride = ? g'>sodium chloride = ? g</text></svg>"
    },
    "5.3": {
      caption: { en: "An's class read the shade temperature at 7 a.m. on five days", vi: "Lớp của An đo nhiệt độ trong bóng râm lúc 7 giờ sáng trong năm ngày" },
      known: [
        { icon: "⏰", en: "Time of each reading", vi: "Giờ của mỗi lần đo", value: "7 a.m." },
        { icon: "🌡️", en: "Readings on days 1 to 5", vi: "Số đo ngày 1 đến ngày 5", value: "24 26 25 23 27°C" },
        { icon: "🔢", en: "Number of readings", vi: "Số lần đo", value: "5" }
      ],
      find: { icon: "📊", en: "Mean temperature of the 5 days", vi: "Nhiệt độ trung bình của 5 ngày", value: "? °C" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 270' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='266' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<line x1='70' y1='220' x2='70' y2='60' stroke='#444' stroke-width='1.5'/><line x1='70' y1='220' x2='400' y2='220' stroke='#444' stroke-width='1.5'/>" +
        "<line x1='66' y1='220' x2='70' y2='220' stroke='#444'/><text x='62' y='224' text-anchor='end' fill='#555' font-size='12' data-vi='20'>20</text>" +
        "<line x1='66' y1='188' x2='70' y2='188' stroke='#444'/><text x='62' y='192' text-anchor='end' fill='#555' font-size='12' data-vi='22'>22</text>" +
        "<line x1='66' y1='156' x2='70' y2='156' stroke='#444'/><text x='62' y='160' text-anchor='end' fill='#555' font-size='12' data-vi='24'>24</text>" +
        "<line x1='66' y1='124' x2='70' y2='124' stroke='#444'/><text x='62' y='128' text-anchor='end' fill='#555' font-size='12' data-vi='26'>26</text>" +
        "<line x1='66' y1='92' x2='70' y2='92' stroke='#444'/><text x='62' y='96' text-anchor='end' fill='#555' font-size='12' data-vi='28'>28</text>" +
        "<line x1='66' y1='60' x2='70' y2='60' stroke='#444'/><text x='62' y='64' text-anchor='end' fill='#555' font-size='12' data-vi='30'>30</text>" +
        "<text x='22' y='40' fill='#333' font-size='12' data-vi='nhiệt độ (°C)'>temperature (°C)</text>" +
        "<rect x='92' y='156' width='36' height='64' fill='#f0a04b' stroke='#c77a2a'/>" +
        "<text x='110' y='150' text-anchor='middle' fill='#333' font-weight='700' data-vi='24 °C'>24 °C</text>" +
        "<text x='110' y='238' text-anchor='middle' fill='#555' data-vi='ngày 1'>day 1</text>" +
        "<rect x='154' y='124' width='36' height='96' fill='#f0a04b' stroke='#c77a2a'/>" +
        "<text x='172' y='118' text-anchor='middle' fill='#333' font-weight='700' data-vi='26 °C'>26 °C</text>" +
        "<text x='172' y='238' text-anchor='middle' fill='#555' data-vi='ngày 2'>day 2</text>" +
        "<rect x='216' y='140' width='36' height='80' fill='#f0a04b' stroke='#c77a2a'/>" +
        "<text x='234' y='134' text-anchor='middle' fill='#333' font-weight='700' data-vi='25 °C'>25 °C</text>" +
        "<text x='234' y='238' text-anchor='middle' fill='#555' data-vi='ngày 3'>day 3</text>" +
        "<rect x='278' y='172' width='36' height='48' fill='#f0a04b' stroke='#c77a2a'/>" +
        "<text x='296' y='166' text-anchor='middle' fill='#333' font-weight='700' data-vi='23 °C'>23 °C</text>" +
        "<text x='296' y='238' text-anchor='middle' fill='#555' data-vi='ngày 4'>day 4</text>" +
        "<rect x='340' y='108' width='36' height='112' fill='#f0a04b' stroke='#c77a2a'/>" +
        "<text x='358' y='102' text-anchor='middle' fill='#333' font-weight='700' data-vi='27 °C'>27 °C</text>" +
        "<text x='358' y='238' text-anchor='middle' fill='#555' data-vi='ngày 5'>day 5</text>" +
        "<text x='235' y='258' text-anchor='middle' fill='#555' data-vi='đều đo lúc 7 giờ sáng, trong bóng râm'>all read at 7 a.m., in the shade</text>" +
        "<path d='M425 70 L545 70 L535 52 L435 52 Z' fill='#7a9a5a'/><rect x='435' y='70' width='100' height='90' fill='#fff' stroke='#888'/>" +
        "<line x1='440' y1='82' x2='530' y2='82' stroke='#ccc' stroke-width='3'/><line x1='440' y1='102' x2='530' y2='102' stroke='#ccc' stroke-width='3'/>" +
        "<line x1='440' y1='122' x2='530' y2='122' stroke='#ccc' stroke-width='3'/><line x1='440' y1='142' x2='530' y2='142' stroke='#ccc' stroke-width='3'/>" +
        "<rect x='481' y='80' width='8' height='60' rx='4' fill='#fff' stroke='#c0392b'/><rect x='483' y='100' width='4' height='40' fill='#c0392b'/>" +
        "<circle cx='485' cy='144' r='7' fill='#c0392b'/><line x1='485' y1='160' x2='485' y2='210' stroke='#8a6a3a' stroke-width='4'/>" +
        "<text x='485' y='232' text-anchor='middle' fill='#333' data-vi='nhiệt kế'>thermometer</text>" +
        "<text x='485' y='248' text-anchor='middle' fill='#333' data-vi='trong bóng râm'>in the shade</text>" +
        "<text x='485' y='40' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='trung bình = ?'>mean = ?</text></svg>"
    },
    "5.4": {
      caption: { en: "A core from a peat bog: the deeper the layer, the older it is", vi: "Lõi lấy từ đầm than bùn: lớp càng sâu càng cổ" },
      known: [
        { icon: "📏", en: "Depth of the layer", vi: "Độ sâu của lớp", value: "240 cm" },
        { icon: "⏳", en: "Age of that layer", vi: "Tuổi của lớp đó", value: "12 000 years" },
        { icon: "🟫", en: "How the peat builds up", vi: "Cách than bùn tích tụ", value: "evenly" }
      ],
      find: { icon: "❓", en: "Peat added each year", vi: "Than bùn dày thêm mỗi năm", value: "? mm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 270' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='266' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/><rect x='20' y='60' width='250' height='190' fill='#6b4a2b'/>" +
        "<rect x='20' y='60' width='250' height='31.6' fill='#8a6a44'/><rect x='20' y='91.6' width='250' height='31.6' fill='#7a5a38'/>" +
        "<rect x='20' y='123.2' width='250' height='31.6' fill='#6e4f30'/><rect x='20' y='154.8' width='250' height='31.6' fill='#5f4228'/>" +
        "<rect x='20' y='186.4' width='250' height='31.6' fill='#523820'/><rect x='20' y='218' width='250' height='31.6' fill='#47301b'/>" +
        "<path d='M20 60 Q60 48 100 58 T180 56 T270 60' fill='#7fa65a' stroke='#5e8a3a' stroke-width='2'/>" +
        "<path d='M40 56 l-6 -16 M48 56 l2 -18 M58 56 l8 -14 M200 56 l-4 -16 M210 56 l4 -18' stroke='#5e8a3a' stroke-width='2'/>" +
        "<rect x='130' y='60' width='22' height='180' fill='none' stroke='#fff' stroke-dasharray='5 4' stroke-width='2'/>" +
        "<text x='141' y='38' text-anchor='middle' fill='#333' font-weight='700' data-vi='auger'>auger</text>" +
        "<line x1='141' y1='42' x2='141' y2='58' stroke='#333' stroke-width='3'/><line x1='300' y1='60' x2='300' y2='240' stroke='#333' stroke-width='2'/>" +
        "<line x1='292' y1='60' x2='308' y2='60' stroke='#333' stroke-width='2'/><line x1='292' y1='240' x2='308' y2='240' stroke='#333' stroke-width='2'/>" +
        "<text x='316' y='64' fill='#333' data-vi='bề mặt: than bùn đang hình thành'>surface: peat forming today</text>" +
        "<text x='316' y='154' fill='#555' data-vi='than bùn tích tụ đều đặn'>peat builds up evenly</text>" +
        "<path d='M152 240 L292 240' stroke='#f5d76e' stroke-width='3'/>" +
        "<text x='316' y='236' fill='#333' font-weight='700' data-vi='lớp ở độ sâu 240 cm'>layer at 240 cm deep</text>" +
        "<text x='316' y='254' fill='#333' font-weight='700' data-vi='có tuổi 12 000 năm'>is 12 000 years old</text>" +
        "<text x='316' y='110' fill='#c0392b' font-weight='700' data-vi='dày thêm: ? mm mỗi năm'>growth: ? mm per year</text></svg>"
    },
    "5.5": {
      caption: { en: "Mai's group: three identical bottles in the Sun for 40 minutes", vi: "Nhóm của Mai: ba chai giống nhau để ngoài nắng 40 phút" },
      known: [
        { icon: "🌡️", en: "Start temperature (all three)", vi: "Nhiệt độ lúc đầu (cả ba chai)", value: "24.0 °C" },
        { icon: "🫧", en: "Extra carbon dioxide, after", vi: "Chai thêm carbon dioxide, sau", value: "33.5 °C" },
        { icon: "💧", en: "Extra water, after", vi: "Chai thêm nước, sau", value: "31.0 °C" },
        { icon: "🌬️", en: "Normal air (control), after", vi: "Không khí thường (đối chứng), sau", value: "29.5 °C" }
      ],
      find: { icon: "❓", en: "Extra rise: CO₂ bottle vs control", vi: "Chai CO₂ nóng lên hơn chai đối chứng", value: "? °C" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 270' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='266' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/><circle cx='60' cy='52' r='24' fill='#f7c948'/>" +
        "<line x1='90.0' y1='52.0' x2='100.0' y2='52.0' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='81.2' y1='73.2' x2='88.3' y2='80.3' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='60.0' y1='82.0' x2='60.0' y2='92.0' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='38.8' y1='73.2' x2='31.7' y2='80.3' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='30.0' y1='52.0' x2='20.0' y2='52.0' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='38.8' y1='30.8' x2='31.7' y2='23.7' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='60.0' y1='22.0' x2='60.0' y2='12.0' stroke='#f7c948' stroke-width='3'/>" +
        "<line x1='81.2' y1='30.8' x2='88.3' y2='23.7' stroke='#f7c948' stroke-width='3'/>" +
        "<text x='60' y='112' text-anchor='middle' fill='#555' data-vi='ngoài nắng'>in the Sun</text>" +
        "<text x='60' y='128' text-anchor='middle' fill='#555' data-vi='40 phút'>40 minutes</text>" +
        "<path d='M172 60 L172 76 Q150 86 150 104 L150 200 Q150 210 160 210 L220 210 Q230 210 230 200 L230 104 Q230 86 208 76 L208 60 Z' fill='#d9d2c3' stroke='#556' stroke-width='2' opacity='0.95'/>" +
        "<rect x='170' y='52' width='40' height='10' rx='2' fill='#c0392b'/><rect x='186' y='34' width='8' height='112' rx='4' fill='#fff' stroke='#888'/>" +
        "<rect x='188' y='66.0' width='4' height='76.0' fill='#e05a4f'/><circle cx='190' cy='148' r='7' fill='#e05a4f'/>" +
        "<text x='190' y='228' text-anchor='middle' fill='#333' font-weight='700' data-vi='thêm'>extra</text>" +
        "<text x='190' y='244' text-anchor='middle' fill='#333' font-weight='700' data-vi='carbon dioxide'>carbon dioxide</text>" +
        "<text x='190' y='262' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='sau: 33.5 °C'>after: 33.5 °C</text>" +
        "<path d='M312 60 L312 76 Q290 86 290 104 L290 200 Q290 210 300 210 L360 210 Q370 210 370 200 L370 104 Q370 86 348 76 L348 60 Z' fill='#cfe6f7' stroke='#556' stroke-width='2' opacity='0.95'/>" +
        "<rect x='310' y='52' width='40' height='10' rx='2' fill='#c0392b'/><rect x='326' y='34' width='8' height='112' rx='4' fill='#fff' stroke='#888'/>" +
        "<rect x='328' y='86.0' width='4' height='56.0' fill='#e05a4f'/><circle cx='330' cy='148' r='7' fill='#e05a4f'/>" +
        "<path d='M292 194 L368 194 L368 200 Q368 208 360 208 L300 208 Q292 208 292 200 Z' fill='#5aa0d8'/>" +
        "<text x='330' y='228' text-anchor='middle' fill='#333' font-weight='700' data-vi='thêm'>extra</text>" +
        "<text x='330' y='244' text-anchor='middle' fill='#333' font-weight='700' data-vi='nước'>water</text>" +
        "<text x='330' y='262' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='sau: 31.0 °C'>after: 31.0 °C</text>" +
        "<path d='M452 60 L452 76 Q430 86 430 104 L430 200 Q430 210 440 210 L500 210 Q510 210 510 200 L510 104 Q510 86 488 76 L488 60 Z' fill='#f2f2f2' stroke='#556' stroke-width='2' opacity='0.95'/>" +
        "<rect x='450' y='52' width='40' height='10' rx='2' fill='#c0392b'/><rect x='466' y='34' width='8' height='112' rx='4' fill='#fff' stroke='#888'/>" +
        "<rect x='468' y='98.0' width='4' height='44.0' fill='#e05a4f'/><circle cx='470' cy='148' r='7' fill='#e05a4f'/>" +
        "<text x='470' y='228' text-anchor='middle' fill='#333' font-weight='700' data-vi='không khí thường'>normal air</text>" +
        "<text x='470' y='244' text-anchor='middle' fill='#333' font-weight='700' data-vi='(đối chứng)'>(control)</text>" +
        "<text x='470' y='262' text-anchor='middle' fill='#c0392b' font-weight='700' data-vi='sau: 29.5 °C'>after: 29.5 °C</text>" +
        "<text x='380' y='22' text-anchor='middle' fill='#333' data-vi='cả ba chai lúc đầu đều 24.0 °C'>all three started at 24.0 °C</text></svg>"
    }
  }
});
