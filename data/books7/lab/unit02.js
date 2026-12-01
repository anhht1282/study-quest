// 🧪 Lab scenes — Unit 2 Materials and their structure (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 2,
  scenes: {
    "2.1": {
      caption: { en: "Two tests on material X: does it flow? can it be compressed?", vi: "Hai thử nghiệm với vật liệu X: có chảy được không? có nén được không?" },
      known: [
        { icon: "🌊", en: "X can flow", vi: "X chảy được", value: "yes ✓" },
        { icon: "🗜️", en: "X can be compressed", vi: "X nén được", value: "no ✗" }
      ],
      find: { icon: "❓", en: "State of X", vi: "Thể của X", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<text x='95' y='20' text-anchor='middle' font-weight='700' fill='#2e7d32' data-vi='Thử 1: X chảy được ✓'>Test 1: X flows ✓</text>" +
        "<g transform='rotate(40 60 70)'><rect x='35' y='40' width='45' height='55' fill='#ffffff' stroke='#5b7a99' stroke-width='2'/><rect x='37' y='70' width='41' height='23' fill='#9b6bd6'/></g>" +
        "<path d='M84 60 C100 70 112 80 118 98' fill='none' stroke='#9b6bd6' stroke-width='5'/>" +
        "<rect x='100' y='85' width='50' height='40' fill='#ffffff' stroke='#5b7a99' stroke-width='2'/><rect x='102' y='108' width='46' height='15' fill='#9b6bd6'/>" +
        "<text x='290' y='20' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='Thử 2: X không nén được ✗'>Test 2: X cannot be compressed ✗</text>" +
        "<rect x='196' y='78' width='10' height='14' fill='#c0392b'/>" +
        "<rect x='206' y='70' width='120' height='30' fill='#ffffff' stroke='#5b7a99' stroke-width='2'/>" +
        "<rect x='208' y='72' width='78' height='26' fill='#9b6bd6'/>" +
        "<rect x='286' y='72' width='7' height='26' fill='#555'/><line x1='293' y1='85' x2='360' y2='85' stroke='#555' stroke-width='4'/><line x1='360' y1='70' x2='360' y2='100' stroke='#555' stroke-width='5'/>" +
        "<line x1='410' y1='85' x2='372' y2='85' stroke='#c0392b' stroke-width='3'/><polygon points='374,79 362,85 374,91' fill='#c0392b'/>" +
        "<text x='388' y='72' fill='#c0392b' data-vi='đẩy'>push</text>" +
        "<text x='245' y='120' text-anchor='middle' fill='#555' font-size='12' data-vi='đầu bịt kín, chứa X'>sealed syringe of X</text>" +
        "<text x='280' y='150' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='X là thể nào trong ba thể này?'>X is one of these. Which one?</text>" +
        "<g fill='#f6f8fb' stroke='#9aa8b8'><rect x='30' y='160' width='150' height='60' rx='6'/><rect x='205' y='160' width='150' height='60' rx='6'/><rect x='380' y='160' width='150' height='60' rx='6'/></g>" +
        "<g fill='#e67e22'><circle cx='70' cy='175' r='7'/><circle cx='86' cy='175' r='7'/><circle cx='102' cy='175' r='7'/><circle cx='118' cy='175' r='7'/><circle cx='134' cy='175' r='7'/><circle cx='70' cy='191' r='7'/><circle cx='86' cy='191' r='7'/><circle cx='102' cy='191' r='7'/><circle cx='118' cy='191' r='7'/><circle cx='134' cy='191' r='7'/><circle cx='70' cy='207' r='7'/><circle cx='86' cy='207' r='7'/><circle cx='102' cy='207' r='7'/><circle cx='118' cy='207' r='7'/><circle cx='134' cy='207' r='7'/></g>" +
        "<g fill='#4a78c8'><circle cx='225' cy='208' r='7'/><circle cx='240' cy='200' r='7'/><circle cx='257' cy='209' r='7'/><circle cx='272' cy='199' r='7'/><circle cx='289' cy='208' r='7'/><circle cx='305' cy='199' r='7'/><circle cx='322' cy='208' r='7'/><circle cx='337' cy='200' r='7'/><circle cx='232' cy='186' r='7'/><circle cx='262' cy='186' r='7'/><circle cx='297' cy='185' r='7'/><circle cx='328' cy='186' r='7'/></g>" +
        "<g fill='#2e9e6a'><circle cx='400' cy='175' r='7'/><circle cx='455' cy='200' r='7'/><circle cx='505' cy='172' r='7'/><circle cx='425' cy='208' r='7'/><circle cx='490' cy='207' r='7'/></g>" +
        "<g fill='#333' text-anchor='middle'><text x='105' y='236' data-vi='rắn'>solid</text><text x='280' y='236' data-vi='lỏng'>liquid</text><text x='455' y='236' data-vi='khí'>gas</text></g>" +
        "</svg>"
    },
    "2.2": {
      caption: { en: "Heating water: the temperature read every minute for 4 minutes", vi: "Đun nước: đọc nhiệt độ mỗi phút trong 4 phút" },
      known: [
        { icon: "⏱️", en: "Readings", vi: "Số đo", value: "every 1 min" },
        { icon: "🌡️", en: "Temperature at 0 min", vi: "Nhiệt độ lúc 0 phút", value: "20 °C" },
        { icon: "🔥", en: "Temperature at 4 min", vi: "Nhiệt độ lúc 4 phút", value: "68 °C" }
      ],
      find: { icon: "📈", en: "Average rise each minute", vi: "Mức tăng trung bình mỗi phút", value: "? °C/min" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 235' font-family='sans-serif' font-size='13'>" +
        "<text x='185' y='22' text-anchor='middle' font-weight='700' fill='#333' data-vi='Kết quả khi đun nước'>Results when heating water</text>" +
        "<g fill='#ffffff' stroke='#5b7a99'><rect x='20' y='32' width='330' height='28'/><rect x='20' y='60' width='330' height='28'/></g>" +
        "<rect x='20' y='32' width='110' height='56' fill='#eaf3fb' stroke='#5b7a99'/>" +
        "<g stroke='#5b7a99'><line x1='174' y1='32' x2='174' y2='88'/><line x1='218' y1='32' x2='218' y2='88'/><line x1='262' y1='32' x2='262' y2='88'/><line x1='306' y1='32' x2='306' y2='88'/></g>" +
        "<text x='28' y='51' font-weight='700' fill='#333' data-vi='Thời gian (phút)'>Time (min)</text><text x='28' y='79' font-weight='700' fill='#333' data-vi='Nhiệt độ (°C)'>Temp (°C)</text>" +
        "<g fill='#333' text-anchor='middle'><text x='152' y='51' data-vi='0'>0</text><text x='196' y='51' data-vi='1'>1</text><text x='240' y='51' data-vi='2'>2</text><text x='284' y='51' data-vi='3'>3</text><text x='328' y='51' data-vi='4'>4</text>" +
        "<text x='152' y='79' data-vi='20'>20</text><text x='196' y='79' data-vi='32'>32</text><text x='240' y='79' data-vi='44'>44</text><text x='284' y='79' data-vi='56'>56</text><text x='328' y='79' data-vi='68'>68</text></g>" +
        "<rect x='90' y='120' width='80' height='70' fill='#ffffff' stroke='#5b7a99' stroke-width='2'/><rect x='92' y='145' width='76' height='43' fill='#9cc9ef'/>" +
        "<line x1='145' y1='100' x2='145' y2='178' stroke='#888' stroke-width='4'/><circle cx='145' cy='180' r='5' fill='#e64a3c'/>" +
        "<path d='M115 222 C108 210 120 200 130 192 C140 200 152 210 145 222 Z' fill='#f39c12'/>" +
        "<text x='180' y='112' fill='#555' data-vi='nhiệt kế'>thermometer</text><text x='180' y='170' fill='#555' data-vi='nước'>water</text><text x='158' y='222' fill='#555' data-vi='đun nóng'>heat</text>" +
        "<text x='290' y='160' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='mỗi phút tăng ? °C'>each minute: +? °C</text>" +
        "<line x1='395' y1='200' x2='545' y2='200' stroke='#333'/><line x1='395' y1='200' x2='395' y2='40' stroke='#333'/>" +
        "<g stroke='#e1e6ec'><line x1='395' y1='160' x2='545' y2='160'/><line x1='395' y1='120' x2='545' y2='120'/><line x1='395' y1='80' x2='545' y2='80'/></g>" +
        "<g fill='#555' font-size='12' text-anchor='end'><text x='390' y='164' data-vi='20'>20</text><text x='390' y='124' data-vi='40'>40</text><text x='390' y='84' data-vi='60'>60</text><text x='390' y='40' data-vi='°C'>°C</text></g>" +
        "<g fill='#555' font-size='12' text-anchor='middle'><text x='395' y='215' data-vi='0'>0</text><text x='430' y='215' data-vi='1'>1</text><text x='465' y='215' data-vi='2'>2</text><text x='500' y='215' data-vi='3'>3</text><text x='535' y='215' data-vi='4'>4</text><text x='470' y='231' data-vi='thời gian (phút)'>time (min)</text></g>" +
        "<polyline points='395,160 430,136 465,112 500,88 535,64' fill='none' stroke='#e64a3c' stroke-width='2'/>" +
        "<g fill='#e64a3c'><circle cx='395' cy='160' r='4'/><circle cx='430' cy='136' r='4'/><circle cx='465' cy='112' r='4'/><circle cx='500' cy='88' r='4'/><circle cx='535' cy='64' r='4'/></g>" +
        "</svg>"
    },
    "2.4": {
      caption: { en: "Where 1000 mm of rain goes in a year: three paths", vi: "1000 mm mưa trong một năm đi đâu: ba con đường" },
      known: [
        { icon: "🌧️", en: "Rain each year", vi: "Lượng mưa mỗi năm", value: "1000 mm" },
        { icon: "☁️", en: "Evaporation + transpiration", vi: "Bay hơi + thoát hơi nước", value: "40%" },
        { icon: "🏞️", en: "Surface run-off", vi: "Dòng chảy mặt", value: "25%" }
      ],
      find: { icon: "💧", en: "Water that becomes groundwater", vi: "Lượng nước thành nước ngầm", value: "? mm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='0' y='0' width='560' height='150' fill='#eef6fd'/>" +
        "<circle cx='515' cy='40' r='22' fill='#f7c948'/>" +
        "<g fill='#c3ccd8'><ellipse cx='80' cy='50' rx='38' ry='20'/><ellipse cx='120' cy='42' rx='34' ry='24'/><ellipse cx='150' cy='55' rx='30' ry='17'/></g>" +
        "<text x='115' y='18' text-anchor='middle' font-weight='700' fill='#1f4e8c' data-vi='mưa: 1000 mm mỗi năm'>rain: 1000 mm a year</text>" +
        "<g stroke='#4a78c8' stroke-width='2' stroke-dasharray='6 6'><line x1='75' y1='75' x2='70' y2='140'/><line x1='100' y1='75' x2='95' y2='140'/><line x1='125' y1='75' x2='120' y2='140'/><line x1='150' y1='75' x2='145' y2='140'/></g>" +
        "<rect x='226' y='112' width='8' height='38' fill='#8a5a2b'/><circle cx='230' cy='100' r='20' fill='#4f9a45'/>" +
        "<line x1='275' y1='140' x2='275' y2='60' stroke='#7a8a99' stroke-width='4'/><polygon points='268,62 275,48 282,62' fill='#7a8a99'/>" +
        "<text x='285' y='80' fill='#333' data-vi='bay hơi +'>evaporation +</text><text x='285' y='96' fill='#333' data-vi='thoát hơi nước: 40%'>transpiration: 40%</text>" +
        "<rect x='0' y='150' width='560' height='12' fill='#6dbb5a'/>" +
        "<rect x='0' y='162' width='560' height='40' fill='#c9a27a'/>" +
        "<rect x='0' y='202' width='560' height='28' fill='#7fb3e6'/>" +
        "<ellipse cx='500' cy='155' rx='55' ry='9' fill='#4a90d9'/>" +
        "<line x1='300' y1='143' x2='435' y2='143' stroke='#1f6fd1' stroke-width='4'/><polygon points='433,136 447,143 433,150' fill='#1f6fd1'/>" +
        "<text x='370' y='133' text-anchor='middle' fill='#333' data-vi='dòng chảy mặt: 25%'>run-off: 25%</text>" +
        "<text x='500' y='182' text-anchor='middle' fill='#333' data-vi='sông'>river</text>" +
        "<line x1='110' y1='160' x2='110' y2='196' stroke='#1f6fd1' stroke-width='4'/><polygon points='103,194 110,208 117,194' fill='#1f6fd1'/>" +
        "<text x='125' y='186' font-weight='700' fill='#4a2e12' data-vi='thấm xuống: ? mm'>soaks in: ? mm</text>" +
        "<text x='280' y='221' text-anchor='middle' font-weight='700' fill='#0d3a66' data-vi='nước ngầm'>groundwater</text>" +
        "</svg>"
    },
    "2.5": {
      caption: { en: "The top three rows of the Periodic Table: find the box for the riddle", vi: "Ba hàng đầu của bảng tuần hoàn: tìm ô của câu đố" },
      known: [
        { icon: "➡️", en: "Period (row)", vi: "Chu kì (hàng)", value: "period 3" },
        { icon: "⬇️", en: "Group (column)", vi: "Nhóm (cột)", value: "same as O" }
      ],
      find: { icon: "❓", en: "Which element am I?", vi: "Tôi là nguyên tố nào?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='370' y='36' width='52' height='128' fill='#ffe9a8'/>" +
        "<rect x='106' y='122' width='424' height='44' fill='#d6e8fb'/>" +
        "<text x='396' y='26' text-anchor='middle' font-weight='700' fill='#a8761a' data-vi='nhóm của oxygen ↓'>group of oxygen ↓</text>" +
        "<g fill='#ffffff' stroke='#5b7a99'><rect x='110' y='40' width='48' height='36'/><rect x='474' y='40' width='48' height='36'/>" +
        "<rect x='110' y='82' width='48' height='36'/><rect x='162' y='82' width='48' height='36'/><rect x='214' y='82' width='48' height='36'/><rect x='266' y='82' width='48' height='36'/><rect x='318' y='82' width='48' height='36'/><rect x='370' y='82' width='48' height='36'/><rect x='422' y='82' width='48' height='36'/><rect x='474' y='82' width='48' height='36'/>" +
        "<rect x='110' y='126' width='48' height='36'/><rect x='162' y='126' width='48' height='36'/><rect x='214' y='126' width='48' height='36'/><rect x='266' y='126' width='48' height='36'/><rect x='318' y='126' width='48' height='36'/><rect x='422' y='126' width='48' height='36'/><rect x='474' y='126' width='48' height='36'/></g>" +
        "<rect x='370' y='126' width='48' height='36' fill='#ffd2cc' stroke='#c0392b' stroke-width='3'/>" +
        "<g font-size='15' font-weight='700' fill='#333' text-anchor='middle'><text x='134' y='63' data-vi='H'>H</text><text x='498' y='63' data-vi='He'>He</text>" +
        "<text x='134' y='105' data-vi='Li'>Li</text><text x='186' y='105' data-vi='Be'>Be</text><text x='238' y='105' data-vi='B'>B</text><text x='290' y='105' data-vi='C'>C</text><text x='342' y='105' data-vi='N'>N</text><text x='394' y='105' fill='#c0392b' data-vi='O'>O</text><text x='446' y='105' data-vi='F'>F</text><text x='498' y='105' data-vi='Ne'>Ne</text>" +
        "<text x='394' y='150' fill='#c0392b' data-vi='?'>?</text></g>" +
        "<g fill='#555' text-anchor='end'><text x='100' y='63' data-vi='chu kì 1'>period 1</text><text x='100' y='105' data-vi='chu kì 2'>period 2</text><text x='100' y='149' font-weight='700' fill='#1f4e8c' data-vi='chu kì 3 →'>period 3 →</text></g>" +
        "<text x='280' y='196' text-anchor='middle' fill='#333' data-vi='«Tôi ở chu kì 3, cùng nhóm với oxygen.»'>'I am in period 3, in the same group as oxygen.'</text>" +
        "<text x='280' y='218' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='Tôi là ai?'>Who am I?</text>" +
        "</svg>"
    },
    "2.6": {
      caption: { en: "Reading the formula of calcium carbonate, CaCO₃", vi: "Đọc công thức của calcium carbonate, CaCO₃" },
      known: [
        { icon: "🧪", en: "Formula", vi: "Công thức", value: "CaCO₃" },
        { icon: "🔤", en: "Elements in it", vi: "Các nguyên tố", value: "Ca, C, O" }
      ],
      find: { icon: "⚛️", en: "Total atoms in one particle", vi: "Tổng số nguyên tử trong một hạt", value: "? atoms" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 235' font-family='sans-serif' font-size='13'>" +
        "<text x='280' y='26' text-anchor='middle' font-weight='700' fill='#333' data-vi='Một hạt calcium carbonate'>One particle of calcium carbonate</text>" +
        "<rect x='160' y='50' width='240' height='90' rx='12' fill='#f6f8fb' stroke='#9aa8b8'/>" +
        "<g font-size='64' font-weight='700'><text x='180' y='120' fill='#2e7d32' data-vi='Ca'>Ca</text><text x='256' y='120' fill='#333' data-vi='C'>C</text><text x='304' y='120' fill='#c0392b' data-vi='O'>O</text></g>" +
        "<text x='356' y='134' font-size='34' font-weight='700' fill='#c0392b' data-vi='3'>3</text>" +
        "<g stroke='#777'><line x1='216' y1='140' x2='120' y2='175'/><line x1='278' y1='140' x2='240' y2='175'/><line x1='330' y1='140' x2='360' y2='175'/><line x1='366' y1='138' x2='470' y2='175'/></g>" +
        "<g text-anchor='middle'><text x='120' y='192' fill='#2e7d32' data-vi='calcium'>calcium</text><text x='240' y='192' fill='#333' data-vi='carbon'>carbon</text><text x='360' y='192' fill='#c0392b' data-vi='oxygen'>oxygen</text><text x='470' y='192' fill='#c0392b' data-vi='chỉ số 3'>small number 3</text></g>" +
        "<text x='280' y='224' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='Tổng số nguyên tử = ?'>Total atoms = ?</text>" +
        "</svg>"
    },
    "2.7": {
      caption: { en: "The air in a classroom: 200 m³, about 21% of it oxygen", vi: "Không khí trong phòng học: 200 m³, khoảng 21% là oxygen" },
      known: [
        { icon: "🏫", en: "Air in the room", vi: "Không khí trong phòng", value: "200 m³" },
        { icon: "🔴", en: "Oxygen in air", vi: "Oxygen trong không khí", value: "21%" }
      ],
      find: { icon: "❓", en: "Volume of oxygen", vi: "Thể tích oxygen", value: "? m³" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='20' y='30' width='250' height='170' rx='6' fill='#eaf3fb' stroke='#5b7a99' stroke-width='2'/>" +
        "<rect x='40' y='150' width='60' height='50' fill='#d9b38c' stroke='#8a6a4a'/>" +
        "<rect x='190' y='60' width='60' height='40' fill='#ffffff' stroke='#5b7a99'/>" +
        "<g fill='#e64a3c'><circle cx='70' cy='70' r='5'/><circle cx='150' cy='120' r='5'/><circle cx='210' cy='150' r='5'/><circle cx='120' cy='60' r='5'/></g>" +
        "<g fill='#4a78c8'><circle cx='95' cy='95' r='5'/><circle cx='130' cy='90' r='5'/><circle cx='170' cy='80' r='5'/><circle cx='60' cy='120' r='5'/><circle cx='110' cy='130' r='5'/><circle cx='175' cy='130' r='5'/><circle cx='230' cy='125' r='5'/><circle cx='140' cy='165' r='5'/><circle cx='90' cy='165' r='5'/><circle cx='240' cy='175' r='5'/><circle cx='200' cy='110' r='5'/><circle cx='160' cy='175' r='5'/><circle cx='80' cy='45' r='5'/><circle cx='230' cy='45' r='5'/></g>" +
        "<text x='145' y='22' text-anchor='middle' font-weight='700' fill='#333' data-vi='Phòng học: 200 m³ không khí'>Classroom: 200 m³ of air</text>" +
        "<circle cx='400' cy='115' r='80' fill='#4a78c8'/>" +
        "<path d='M400 115 L400 35 A80 80 0 0 1 478.3 98.3 Z' fill='#e64a3c'/>" +
        "<path d='M400 115 L478.3 98.3 A80 80 0 0 1 479.9 108.6 Z' fill='#bbbbbb'/>" +
        "<line x1='440' y1='60' x2='470' y2='42' stroke='#555'/><text x='474' y='40' font-weight='700' fill='#c0392b' data-vi='oxygen 21%'>oxygen 21%</text>" +
        "<text x='370' y='150' font-weight='700' fill='#fff' data-vi='nitrogen 78%'>nitrogen 78%</text>" +
        "<line x1='481' y1='104' x2='492' y2='120' stroke='#555'/>" +
        "<text x='490' y='132' fill='#333' data-vi='khí khác 1%'>others 1%</text>" +
        "<g fill='#333'><circle cx='300' cy='215' r='5' fill='#e64a3c'/><text x='310' y='219' data-vi='oxygen'>oxygen</text>" +
        "<circle cx='380' cy='215' r='5' fill='#4a78c8'/><text x='390' y='219' data-vi='nitrogen'>nitrogen</text></g>" +
        "</svg>"
    }
  }
});
