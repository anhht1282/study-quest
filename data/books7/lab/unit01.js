// 🧪 Lab scenes — Unit 1 Cells (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 1,
  scenes: {
    "1.1": {
      caption: { en: "Onion cells under a microscope: 10× eyepiece, 40× objective, image 120 mm long", vi: "Tế bào hành dưới kính hiển vi: thị kính 10×, vật kính 40×, ảnh dài 120 mm" },
      known: [
        { icon: "👁️", en: "Eyepiece lens", vi: "Thị kính", value: "10×" },
        { icon: "🔍", en: "Objective lens", vi: "Vật kính", value: "40×" },
        { icon: "📏", en: "Length of the cell image", vi: "Chiều dài ảnh tế bào", value: "120 mm" }
      ],
      find: { icon: "🧅", en: "Real length of the cell", vi: "Chiều dài thật của tế bào", value: "? mm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 242' font-family='sans-serif' font-size='13'>" +
        "<rect x='30' y='205' width='120' height='16' rx='4' fill='#5b6b7a'/>" +
        "<rect x='112' y='60' width='18' height='147' rx='6' fill='#7a8a99'/>" +
        "<rect x='84' y='78' width='30' height='12' fill='#7a8a99'/>" +
        "<rect x='60' y='42' width='26' height='112' fill='#9aaab8' stroke='#5b6b7a'/>" +
        "<rect x='55' y='22' width='36' height='22' rx='3' fill='#f2b134' stroke='#a8761a'/>" +
        "<rect x='64' y='154' width='18' height='22' fill='#f2b134' stroke='#a8761a'/>" +
        "<rect x='30' y='182' width='110' height='8' fill='#333'/>" +
        "<rect x='45' y='176' width='60' height='6' fill='#cfe3f2' stroke='#5b7a99'/>" +
        "<line x1='92' y1='33' x2='150' y2='33' stroke='#555'/><text x='154' y='37' fill='#333' data-vi='thị kính 10×'>eyepiece 10×</text>" +
        "<line x1='84' y1='165' x2='150' y2='140' stroke='#555'/><text x='154' y='144' fill='#333' data-vi='vật kính 40×'>objective 40×</text>" +
        "<text x='40' y='238' fill='#333' font-size='12' data-vi='lát vảy hành'>onion cells on a slide</text>" +
        "<text x='420' y='20' text-anchor='middle' font-weight='700' fill='#333' data-vi='Nhìn qua thị kính'>View through the eyepiece</text>" +
        "<circle cx='420' cy='115' r='85' fill='#fffbe6' stroke='#333' stroke-width='3'/>" +
        "<g fill='#fbe9c8' stroke='#c9a46a'><rect x='360' y='60' width='70' height='28'/><rect x='430' y='60' width='50' height='28'/></g>" +
        "<rect x='360' y='95' width='120' height='30' fill='#f9d9a8' stroke='#b5651d' stroke-width='2'/>" +
        "<circle cx='392' cy='110' r='6' fill='#8a5a9b'/>" +
        "<line x1='360' y1='137' x2='480' y2='137' stroke='#c0392b' stroke-width='2'/>" +
        "<line x1='360' y1='131' x2='360' y2='143' stroke='#c0392b' stroke-width='2'/><line x1='480' y1='131' x2='480' y2='143' stroke='#c0392b' stroke-width='2'/>" +
        "<text x='420' y='158' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='ảnh: 120 mm'>image: 120 mm</text>" +
        "<text x='420' y='226' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='tế bào thật dài: ? mm'>real cell: ? mm long</text>" +
        "</svg>"
    },
    "1.2": {
      caption: { en: "Minh's cell: what he can see, and what is missing", vi: "Tế bào Minh quan sát: những gì thấy được và những gì không có" },
      known: [
        { icon: "🟢", en: "Membrane, cytoplasm, nucleus", vi: "Màng, tế bào chất, nhân", value: "seen ✓" },
        { icon: "🔷", en: "Shape", vi: "Hình dạng", value: "irregular" },
        { icon: "🧱", en: "Cell wall", vi: "Thành tế bào", value: "none ✗" },
        { icon: "🍀", en: "Chloroplasts", vi: "Lục lạp", value: "none ✗" },
        { icon: "💧", en: "Large vacuole", vi: "Không bào lớn", value: "none ✗" }
      ],
      find: { icon: "❓", en: "Animal cell or plant cell?", vi: "Tế bào động vật hay thực vật?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<text x='130' y='20' text-anchor='middle' font-weight='700' fill='#333' data-vi='Tế bào Minh thấy'>Minh's cell</text>" +
        "<path d='M40 120 C40 60 120 40 170 70 C220 95 230 150 190 185 C150 215 70 200 50 170 C35 150 40 135 40 120 Z' fill='#ffe3d6' stroke='#c0504d' stroke-width='3'/>" +
        "<circle cx='125' cy='125' r='20' fill='#9b6bb3'/>" +
        "<text x='125' y='165' text-anchor='middle' fill='#5a2d82' data-vi='nhân'>nucleus</text>" +
        "<text x='95' y='95' text-anchor='middle' fill='#a0522d' data-vi='tế bào chất'>cytoplasm</text>" +
        "<line x1='175' y1='72' x2='196' y2='45' stroke='#555'/><text x='200' y='42' fill='#c0504d' data-vi='màng tế bào'>cell membrane</text>" +
        "<text x='130' y='228' text-anchor='middle' fill='#555' data-vi='hình dạng không đều'>irregular shape</text>" +
        "<rect x='300' y='30' width='240' height='182' rx='8' fill='#f6f8fb' stroke='#9aa8b8'/>" +
        "<text x='420' y='50' text-anchor='middle' font-weight='700' fill='#333' data-vi='Dấu hiệu quan sát'>Clues under the microscope</text>" +
        "<g font-weight='700'>" +
        "<text x='318' y='78' fill='#2e7d32' data-vi='✓ màng tế bào'>✓ cell membrane</text>" +
        "<text x='318' y='104' fill='#2e7d32' data-vi='✓ tế bào chất'>✓ cytoplasm</text>" +
        "<text x='318' y='130' fill='#2e7d32' data-vi='✓ nhân'>✓ nucleus</text>" +
        "<text x='318' y='156' fill='#c0392b' data-vi='✗ thành tế bào'>✗ cell wall</text>" +
        "<text x='318' y='182' fill='#c0392b' data-vi='✗ lục lạp'>✗ chloroplasts</text>" +
        "<text x='318' y='206' fill='#c0392b' data-vi='✗ không bào lớn'>✗ large vacuole</text></g>" +
        "<text x='420' y='232' text-anchor='middle' font-weight='700' fill='#2a5d9f' data-vi='Động vật hay thực vật?'>Animal or plant?</text>" +
        "</svg>"
    },
    "1.3": {
      caption: { en: "Water goes from the soil into the sap vacuole of a root hair cell", vi: "Nước đi từ đất vào không bào của tế bào lông hút" },
      known: [
        { icon: "🪨", en: "Water starts in", vi: "Nước bắt đầu ở", value: "the soil" },
        { icon: "💧", en: "Water ends in", vi: "Nước kết thúc ở", value: "sap vacuole" },
        { icon: "🌱", en: "Cell", vi: "Tế bào", value: "root hair cell" }
      ],
      find: { icon: "❓", en: "Second part the water passes", vi: "Bộ phận thứ hai nước đi qua", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='250' y='40' width='300' height='160' rx='10' fill='#efe0c8'/>" +
        "<g fill='#c49a6c'><circle cx='380' cy='80' r='13'/><circle cx='420' cy='155' r='14'/><circle cx='505' cy='88' r='12'/><circle cx='520' cy='150' r='13'/><circle cx='340' cy='158' r='12'/><circle cx='455' cy='70' r='11'/></g>" +
        "<g fill='#4a90d9'><circle cx='410' cy='85' r='4'/><circle cx='470' cy='150' r='4'/><circle cx='495' cy='120' r='4'/><circle cx='365' cy='150' r='4'/></g>" +
        "<path d='M40 70 H240 V100 H460 A15 15 0 0 1 460 130 H240 V160 H40 Z' fill='#fdf3d0' stroke='#8a5a2b' stroke-width='6'/>" +
        "<path d='M47 77 H233 V107 H460 A8 8 0 0 1 460 123 H233 V153 H47 Z' fill='none' stroke='#2e7d32' stroke-width='2'/>" +
        "<rect x='70' y='90' width='150' height='50' rx='20' fill='#b9dcf5' stroke='#4a78c8' stroke-width='2'/>" +
        "<circle cx='300' cy='115' r='6' fill='#8a5a9b'/>" +
        "<text x='145' y='120' text-anchor='middle' font-weight='700' fill='#1f4e8c' data-vi='không bào (đích)'>sap vacuole (end)</text>" +
        "<text x='40' y='22' font-weight='700' fill='#333' data-vi='Tế bào lông hút'>Root hair cell</text>" +
        "<line x1='88' y1='67' x2='80' y2='45' stroke='#8a5a2b' stroke-width='2'/><text x='60' y='40' fill='#8a5a2b' data-vi='lớp thứ 1'>1st layer</text>" +
        "<line x1='170' y1='79' x2='190' y2='45' stroke='#2e7d32' stroke-width='2'/><text x='160' y='40' font-weight='700' fill='#2e7d32' data-vi='lớp thứ 2 = ?'>2nd layer = ?</text>" +
        "<line x1='535' y1='60' x2='485' y2='108' stroke='#1f6fd1' stroke-width='3'/><polygon points='478,115 482,100 494,108' fill='#1f6fd1'/>" +
        "<text x='500' y='32' font-weight='700' fill='#1f6fd1' data-vi='nước'>water</text>" +
        "<text x='400' y='190' fill='#7a5230' data-vi='đất'>soil</text>" +
        "<text x='140' y='185' text-anchor='middle' fill='#7a5230' data-vi='tế bào chất'>cytoplasm</text>" +
        "</svg>"
    },
    "1.4": {
      caption: { en: "Five levels of organisation, jumbled: put them in order from smallest to largest", vi: "Năm cấp độ tổ chức bị xáo trộn: xếp từ nhỏ đến lớn" },
      known: [
        { icon: "🔄", en: "Digestive system", vi: "Hệ tiêu hoá" },
        { icon: "🦠", en: "Smooth muscle cell", vi: "Tế bào cơ trơn" },
        { icon: "🫃", en: "Stomach", vi: "Dạ dày" },
        { icon: "🧍", en: "Human body", vi: "Cơ thể người" },
        { icon: "🧵", en: "Smooth muscle tissue", vi: "Mô cơ trơn" }
      ],
      find: { icon: "🔢", en: "Position of the stomach", vi: "Vị trí của dạ dày", value: "? of 5" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 245' font-family='sans-serif' font-size='13'>" +
        "<text x='120' y='16' text-anchor='middle' font-weight='700' fill='#333' data-vi='Danh sách xáo trộn'>Jumbled list</text>" +
        "<g fill='#eaf3fb' stroke='#5b7a99'><rect x='20' y='26' width='200' height='32' rx='8'/><rect x='20' y='66' width='200' height='32' rx='8'/><rect x='20' y='146' width='200' height='32' rx='8'/><rect x='20' y='186' width='200' height='32' rx='8'/></g>" +
        "<rect x='20' y='106' width='200' height='32' rx='8' fill='#ffe08a' stroke='#c99a06' stroke-width='2'/>" +
        "<g fill='#333' text-anchor='middle'>" +
        "<text x='120' y='47' data-vi='hệ tiêu hoá'>digestive system</text>" +
        "<text x='120' y='87' data-vi='tế bào cơ trơn'>smooth muscle cell</text>" +
        "<text x='120' y='127' font-weight='700' data-vi='dạ dày'>stomach</text>" +
        "<text x='120' y='167' data-vi='cơ thể người'>human body</text>" +
        "<text x='120' y='207' data-vi='mô cơ trơn'>smooth muscle tissue</text></g>" +
        "<line x1='228' y1='122' x2='272' y2='122' stroke='#555' stroke-width='2'/><polygon points='272,116 284,122 272,128' fill='#555'/>" +
        "<text x='417' y='30' text-anchor='middle' font-weight='700' fill='#333' data-vi='Dạ dày ở bậc nào?'>Which step is the stomach?</text>" +
        "<g fill='#cfe3c8' stroke='#4f7a42'><rect x='290' y='185' width='46' height='30'/><rect x='342' y='155' width='46' height='60'/><rect x='394' y='125' width='46' height='90'/><rect x='446' y='95' width='46' height='120'/><rect x='498' y='65' width='46' height='150'/></g>" +
        "<g fill='#2f4f27' font-weight='700' text-anchor='middle'><text x='313' y='205' data-vi='1'>1</text><text x='365' y='175' data-vi='2'>2</text><text x='417' y='145' data-vi='3'>3</text><text x='469' y='115' data-vi='4'>4</text><text x='521' y='85' data-vi='5'>5</text></g>" +
        "<text x='417' y='236' text-anchor='middle' fill='#555' data-vi='nhỏ nhất → lớn nhất'>smallest → largest</text>" +
        "</svg>"
    }
  }
});
