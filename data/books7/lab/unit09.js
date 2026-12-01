// 🧪 Lab scenes — Unit 9 Electricity (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 9,
  scenes: {
    "9.1": {
      caption: { en: "Four identical lamps in series, joined by long wires; Minh makes a prediction", vi: "Bốn đèn giống nhau mắc nối tiếp bằng dây dài; Minh đưa ra một dự đoán" },
      known: [
        { icon: "💡", en: "Identical lamps in series", vi: "Số đèn giống nhau mắc nối tiếp", value: "4" },
        { icon: "📏", en: "Connecting wires", vi: "Dây nối", value: "several metres" },
        { icon: "➖", en: "Lamp 1 is", vi: "Đèn 1 ở", value: "near − terminal" },
        { icon: "➕", en: "Lamp 4 is", vi: "Đèn 4 ở", value: "near + terminal" },
        { icon: "🗣️", en: "Minh: lamp 1 lights first, then 2, 3, 4", vi: "Minh: đèn 1 sáng trước, rồi 2, 3, 4" }
      ],
      find: { icon: "❓", en: "Is Minh's prediction correct?", vi: "Dự đoán của Minh có đúng không?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 255' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='251' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<path d='M268 50 L80 50 L80 210 L480 210 L480 50 L292 50' fill='none' stroke='#333' stroke-width='2.5'/>" +
        "<line x1='270' y1='32' x2='270' y2='68' stroke='#333' stroke-width='2.5'/><line x1='290' y1='40' x2='290' y2='60' stroke='#333' stroke-width='6'/>" +
        "<text x='262' y='28' text-anchor='middle' font-weight='700' fill='#c0392b' font-size='16' data-vi='+'>+</text><text x='298' y='34' text-anchor='middle' font-weight='700' fill='#2b6aa3' font-size='16' data-vi='−'>−</text>" +
        "<text x='280' y='88' text-anchor='middle' fill='#555' data-vi='nguồn điện'>power supply</text>" +
        "<g fill='#fff' stroke='#333' stroke-width='2.5'><circle cx='390' cy='50' r='15'/><circle cx='480' cy='130' r='15'/><circle cx='280' cy='210' r='15'/><circle cx='80' cy='130' r='15'/></g>" +
        "<g stroke='#333' stroke-width='2'><path d='M379 39 L401 61 M401 39 L379 61'/><path d='M469 119 L491 141 M491 119 L469 141'/><path d='M269 199 L291 221 M291 199 L269 221'/><path d='M69 119 L91 141 M91 119 L69 141'/></g>" +
        "<g font-weight='700' fill='#333'><text x='390' y='88' text-anchor='middle' data-vi='đèn 1'>lamp 1</text><text x='502' y='135' data-vi='đèn 2'>lamp 2</text>" +
        "<text x='280' y='244' text-anchor='middle' data-vi='đèn 3'>lamp 3</text><text x='58' y='135' text-anchor='end' data-vi='đèn 4'>lamp 4</text></g>" +
        "<rect x='130' y='110' width='300' height='62' rx='14' fill='#fff' stroke='#8a8a8a' stroke-width='1.5'/><path d='M260 172 L250 190 L280 172' fill='#fff' stroke='#8a8a8a' stroke-width='1.5'/>" +
        "<text x='280' y='136' text-anchor='middle' fill='#333' data-vi='Minh: «Đèn 1 sáng trước,'>Minh: \"Lamp 1 lights first,</text>" +
        "<text x='280' y='158' text-anchor='middle' fill='#333' data-vi='rồi lần lượt đèn 2, 3, 4.» Đúng không?'>then lamps 2, 3 and 4.\" Correct?</text>" +
        "</svg>"
    },
    "9.3": {
      caption: { en: "A pointer ammeter: scale 0 to 5 A with 5 small spaces between numbers", vi: "Ampe kế kim: thang đo 0 đến 5 A, giữa hai số có 5 khoảng chia nhỏ" },
      known: [
        { icon: "📏", en: "Numbers on the scale", vi: "Các số trên thang đo", value: "0 to 5 A" },
        { icon: "➗", en: "Small spaces between two numbers", vi: "Số khoảng chia nhỏ giữa hai số", value: "5" },
        { icon: "👉", en: "Pointer: small mark after 3", vi: "Kim: vạch nhỏ sau số 3", value: "3rd" }
      ],
      find: { icon: "❓", en: "Ammeter reading", vi: "Số chỉ của ampe kế", value: "? A" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='110' y='22' width='340' height='216' rx='18' fill='#e9e9e9' stroke='#666' stroke-width='2'/>" +
        "<path d='M125 160 L125 40 L435 40 L435 160 Z' fill='#fff'/>" +
        "<path d='M139 153.7 A150 150 0 0 1 421 153.7' fill='none' stroke='#333' stroke-width='2'/>" +
        "<g stroke='#333'><line x1='139.0' y1='153.7' x2='156.0' y2='159.9' stroke-width='3'/><line x1='144.7' y1='140.2' x2='153.7' y2='144.5'/><line x1='151.7' y1='127.3' x2='160.2' y2='132.5'/><line x1='159.9' y1='115.1' x2='167.9' y2='121.1'/><line x1='169.2' y1='103.9' x2='176.6' y2='110.6'/>" +
        "<line x1='179.6' y1='93.5' x2='191.7' y2='106.9' stroke-width='3'/><line x1='191.0' y1='84.3' x2='196.9' y2='92.3'/><line x1='203.2' y1='76.2' x2='208.3' y2='84.7'/><line x1='216.1' y1='69.3' x2='220.4' y2='78.3'/><line x1='229.7' y1='63.7' x2='233.0' y2='73.1'/>" +
        "<line x1='243.7' y1='59.5' x2='248.1' y2='76.9' stroke-width='3'/><line x1='258.1' y1='56.6' x2='259.5' y2='66.5'/><line x1='272.7' y1='55.2' x2='273.2' y2='65.2'/><line x1='287.3' y1='55.2' x2='286.8' y2='65.2'/><line x1='301.9' y1='56.6' x2='300.5' y2='66.5'/>" +
        "<line x1='316.3' y1='59.5' x2='311.9' y2='76.9' stroke-width='3'/><line x1='330.3' y1='63.7' x2='327.0' y2='73.1'/><line x1='343.9' y1='69.3' x2='339.6' y2='78.3'/><line x1='356.8' y1='76.2' x2='351.7' y2='84.7'/><line x1='369.0' y1='84.3' x2='363.1' y2='92.3'/>" +
        "<line x1='380.4' y1='93.5' x2='368.3' y2='106.9' stroke-width='3'/><line x1='390.8' y1='103.9' x2='383.4' y2='110.6'/><line x1='400.1' y1='115.1' x2='392.1' y2='121.1'/><line x1='408.3' y1='127.3' x2='399.8' y2='132.5'/><line x1='415.3' y1='140.2' x2='406.3' y2='144.5'/>" +
        "<line x1='421.0' y1='153.7' x2='404.0' y2='159.9' stroke-width='3'/></g>" +
        "<g text-anchor='middle' font-weight='700' fill='#333' font-size='15'><text x='171' y='170' data-vi='0'>0</text><text x='202' y='124' data-vi='1'>1</text><text x='252' y='97' data-vi='2'>2</text><text x='308' y='97' data-vi='3'>3</text><text x='358' y='124' data-vi='4'>4</text><text x='389' y='170' data-vi='5'>5</text></g>" +
        "<line x1='280' y1='205' x2='353.7' y2='81.3' stroke='#d0312d' stroke-width='3' stroke-linecap='round'/><circle cx='280' cy='205' r='8' fill='#333'/>" +
        "<text x='240' y='195' text-anchor='middle' font-weight='700' fill='#333' font-size='20' data-vi='A'>A</text>" +
        "<text x='470' y='70' fill='#d0312d' font-weight='700' data-vi='kim'>pointer</text><line x1='466' y1='66' x2='362' y2='80' stroke='#d0312d' stroke-dasharray='3 3'/>" +
        "<text x='280' y='229' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Số chỉ = ? A'>Reading = ? A</text>" +
        "</svg>"
    },
    "9.4": {
      caption: { en: "A tester circuit with crocodile clips, and Lan's results for five objects", vi: "Mạch kiểm tra có kẹp cá sấu và kết quả của Lan với năm vật" },
      known: [
        { icon: "🔩", en: "Iron nail", vi: "Đinh sắt", value: "lamp on" },
        { icon: "📏", en: "Plastic ruler", vi: "Thước nhựa", value: "lamp off" },
        { icon: "✏️", en: "Pencil lead (graphite)", vi: "Ruột bút chì (than chì)", value: "lamp dim" },
        { icon: "🚗", en: "Painted car door", vi: "Cửa xe ô tô đã sơn", value: "lamp off" },
        { icon: "🧵", en: "Copper wire", vi: "Dây đồng", value: "lamp on" }
      ],
      find: { icon: "❓", en: "Objects that let current pass", vi: "Số vật cho dòng điện đi qua", value: "? objects" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<path d='M118 60 L30 60 L30 200 L95 200 M165 200 L230 200 L230 60 L142 60' fill='none' stroke='#333' stroke-width='2.5'/>" +
        "<line x1='120' y1='42' x2='120' y2='78' stroke='#333' stroke-width='2.5'/><line x1='140' y1='50' x2='140' y2='70' stroke='#333' stroke-width='6'/>" +
        "<text x='130' y='34' text-anchor='middle' fill='#555' data-vi='pin'>cell</text>" +
        "<circle cx='30' cy='130' r='15' fill='#fff' stroke='#333' stroke-width='2.5'/><path d='M19 119 L41 141 M41 119 L19 141' stroke='#333' stroke-width='2'/>" +
        "<text x='54' y='135' fill='#555' data-vi='đèn'>lamp</text>" +
        "<path d='M93 200 L110 192 L110 208 Z' fill='#d0312d'/><path d='M167 200 L150 192 L150 208 Z' fill='#333'/>" +
        "<rect x='110' y='193' width='40' height='14' rx='4' fill='#c9c9c9' stroke='#777'/>" +
        "<text x='130' y='230' text-anchor='middle' fill='#333' data-vi='vật cần thử'>test object</text>" +
        "<text x='72' y='186' text-anchor='middle' fill='#555' data-vi='kẹp'>clip</text><text x='188' y='186' text-anchor='middle' fill='#555' data-vi='kẹp'>clip</text>" +
        "<g stroke='#8a8a8a' fill='none'><rect x='260' y='25' width='285' height='200' fill='#fff'/><line x1='260' y1='55' x2='545' y2='55'/><line x1='260' y1='89' x2='545' y2='89'/><line x1='260' y1='123' x2='545' y2='123'/><line x1='260' y1='157' x2='545' y2='157'/><line x1='260' y1='191' x2='545' y2='191'/><line x1='450' y1='25' x2='450' y2='225'/></g>" +
        "<g fill='#333'><text x='270' y='45' font-weight='700' data-vi='Vật'>Object</text><text x='462' y='45' font-weight='700' data-vi='Đèn'>Lamp</text>" +
        "<text x='270' y='77' data-vi='đinh sắt'>iron nail</text><text x='270' y='111' data-vi='thước nhựa'>plastic ruler</text><text x='270' y='145' data-vi='ruột bút chì (than chì)'>pencil lead (graphite)</text><text x='270' y='179' data-vi='cửa xe đã sơn'>painted car door</text><text x='270' y='213' data-vi='dây đồng'>copper wire</text>" +
        "<text x='482' y='77' data-vi='sáng'>on</text><text x='482' y='111' data-vi='tắt'>off</text><text x='482' y='145' data-vi='mờ'>dim</text><text x='482' y='179' data-vi='tắt'>off</text><text x='482' y='213' data-vi='sáng'>on</text></g>" +
        "<g stroke='#777'><circle cx='468' cy='72' r='7' fill='#ffd21a'/><circle cx='468' cy='106' r='7' fill='#c4c4c4'/><circle cx='468' cy='140' r='7' fill='#fff0a8'/><circle cx='468' cy='174' r='7' fill='#c4c4c4'/><circle cx='468' cy='208' r='7' fill='#ffd21a'/></g>" +
        "</svg>"
    },
    "9.5": {
      caption: { en: "From 1 cell and 1 lamp to 3 cells and 2 identical lamps, all in series", vi: "Từ 1 pin và 1 đèn sang 3 pin và 2 đèn giống hệt, đều nối tiếp" },
      known: [
        { icon: "🔋", en: "First circuit", vi: "Mạch lúc đầu", value: "1 cell, 1 lamp" },
        { icon: "📟", en: "First ammeter reading", vi: "Số chỉ ampe kế lúc đầu", value: "1.2 A" },
        { icon: "🔋", en: "Ha's circuit (series)", vi: "Mạch của Hà (nối tiếp)", value: "3 cells, 2 lamps" }
      ],
      find: { icon: "❓", en: "Ha's ammeter reading", vi: "Số chỉ ampe kế của Hà", value: "? A" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 220' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='216' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<text x='140' y='30' text-anchor='middle' font-weight='700' fill='#333' data-vi='Lúc đầu: 1 pin, 1 đèn'>Before: 1 cell, 1 lamp</text>" +
        "<path d='M128 70 L40 70 L40 180 L240 180 L240 70 L152 70' fill='none' stroke='#333' stroke-width='2.5'/>" +
        "<line x1='130' y1='52' x2='130' y2='88' stroke='#333' stroke-width='2.5'/><line x1='150' y1='60' x2='150' y2='80' stroke='#333' stroke-width='6'/>" +
        "<circle cx='140' cy='180' r='15' fill='#fff' stroke='#333' stroke-width='2.5'/><path d='M129 169 L151 191 M151 169 L129 191' stroke='#333' stroke-width='2'/>" +
        "<circle cx='40' cy='125' r='16' fill='#fff' stroke='#333' stroke-width='2.5'/><text x='40' y='131' text-anchor='middle' font-weight='700' fill='#333' font-size='15' data-vi='A'>A</text>" +
        "<rect x='66' y='110' width='60' height='28' rx='6' fill='#e8f3ff' stroke='#2b6aa3'/><text x='96' y='129' text-anchor='middle' font-weight='700' fill='#2b6aa3' data-vi='1,2 A'>1.2 A</text>" +
        "<path d='M258 125 L282 125' stroke='#888' stroke-width='3'/><path d='M290 125 L280 118 L280 132 Z' fill='#888'/>" +
        "<text x='420' y='30' text-anchor='middle' font-weight='700' fill='#333' data-vi='Mạch của Hà: 3 pin, 2 đèn'>Ha: 3 cells, 2 lamps</text>" +
        "<path d='M378 70 L310 70 L310 180 L530 180 L530 70 L442 70 M392 70 L404 70 M416 70 L428 70' fill='none' stroke='#333' stroke-width='2.5'/>" +
        "<g stroke='#333'><line x1='380' y1='52' x2='380' y2='88' stroke-width='2.5'/><line x1='390' y1='60' x2='390' y2='80' stroke-width='6'/>" +
        "<line x1='406' y1='52' x2='406' y2='88' stroke-width='2.5'/><line x1='416' y1='60' x2='416' y2='80' stroke-width='6'/>" +
        "<line x1='430' y1='52' x2='430' y2='88' stroke-width='2.5'/><line x1='440' y1='60' x2='440' y2='80' stroke-width='6'/></g>" +
        "<g fill='#fff' stroke='#333' stroke-width='2.5'><circle cx='390' cy='180' r='15'/><circle cx='470' cy='180' r='15'/></g>" +
        "<path d='M379 169 L401 191 M401 169 L379 191 M459 169 L481 191 M481 169 L459 191' stroke='#333' stroke-width='2'/>" +
        "<circle cx='310' cy='125' r='16' fill='#fff' stroke='#333' stroke-width='2.5'/><text x='310' y='131' text-anchor='middle' font-weight='700' fill='#333' font-size='15' data-vi='A'>A</text>" +
        "<rect x='336' y='110' width='60' height='28' rx='6' fill='#fdebd6' stroke='#e07b1f'/><text x='366' y='129' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='? A'>? A</text>" +
        "</svg>"
    }
  }
});
