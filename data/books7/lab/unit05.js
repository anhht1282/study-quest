// 🧪 Lab scenes — Unit 5 Properties of materials (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 5,
  scenes: {
    "5.2": {
      caption: { en: "Three tests on substance X: hit it, melt it, put it in a circuit", vi: "Ba phép thử với chất X: gõ búa, nung chảy, lắp vào mạch điện" },
      known: [
        { icon: "🟡", en: "Appearance", vi: "Vẻ ngoài", value: "dull yellow" },
        { icon: "🔨", en: "Hit with a hammer", vi: "Gõ bằng búa", value: "shatters" },
        { icon: "🌡️", en: "Melting point", vi: "Nhiệt độ nóng chảy", value: "115 °C" },
        { icon: "💡", en: "Lamp in the circuit", vi: "Bóng đèn trong mạch", value: "does not light" }
      ],
      find: { icon: "❓", en: "Metal or non-metal?", vi: "Kim loại hay phi kim?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<g text-anchor='middle' font-weight='700' fill='#333'><text x='95' y='22' data-vi='1 Gõ búa'>1 Hammer</text><text x='275' y='22' data-vi='2 Nung chảy'>2 Melt</text><text x='450' y='22' data-vi='3 Mạch điện'>3 Circuit</text></g>" +
        "<rect x='40' y='50' width='70' height='26' rx='4' fill='#7a7a7a' transform='rotate(-20 75 63)'/><rect x='96' y='60' width='10' height='70' fill='#a0703c' transform='rotate(-20 75 63)'/>" +
        "<g fill='#e8d44d' stroke='#b39b1a'><path d='M60 170 l14 -12 l12 10 l-6 12 Z'/><path d='M92 172 l10 -14 l14 8 l-8 10 Z'/><path d='M120 178 l6 -10 l10 6 l-4 8 Z'/><path d='M40 182 l8 -8 l8 6 l-6 6 Z'/></g>" +
        "<text x='95' y='210' text-anchor='middle' fill='#333' data-vi='X vỡ vụn'>X shatters</text>" +
        "<text x='95' y='228' text-anchor='middle' font-size='12' fill='#777' data-vi='chất rắn vàng, xỉn'>dull yellow solid</text>" +
        "<path d='M230 60 L230 150 Q230 170 250 170 L300 170 Q320 170 320 150 L320 60' fill='#eaf3fb' stroke='#5b7a99' stroke-width='2'/>" +
        "<rect x='232' y='130' width='86' height='38' fill='#f2d64b'/>" +
        "<rect x='297' y='40' width='8' height='110' rx='4' fill='#fff' stroke='#555'/><rect x='299' y='90' width='4' height='58' fill='#e64a3c'/><circle cx='301' cy='152' r='7' fill='#e64a3c'/>" +
        "<text x='275' y='200' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='nóng chảy ở 115 °C'>melts at 115 °C</text>" +
        "<path d='M240 185 l8 -10 l8 10 Z M262 185 l8 -10 l8 10 Z M284 185 l8 -10 l8 10 Z' fill='#f39c12'/>" +
        "<path d='M390 70 L510 70 L510 190 L390 190 Z' fill='none' stroke='#333' stroke-width='2'/>" +
        "<rect x='385' y='110' width='10' height='40' fill='#fff'/><path d='M380 118 L400 118 M386 142 L394 142' stroke='#333' stroke-width='3'/>" +
        "<text x='370' y='136' text-anchor='end' font-size='12' fill='#333' data-vi='pin'>cell</text>" +
        "<circle cx='450' cy='70' r='14' fill='#ddd' stroke='#333' stroke-width='2'/><path d='M440 60 L460 80 M460 60 L440 80' stroke='#333'/>" +
        "<text x='450' y='48' text-anchor='middle' font-size='12' fill='#333' data-vi='bóng đèn: tắt'>lamp: off</text>" +
        "<rect x='428' y='180' width='44' height='20' fill='#e8d44d' stroke='#b39b1a'/>" +
        "<text x='450' y='218' text-anchor='middle' fill='#333' data-vi='X trong mạch'>X in the gap</text>" +
        "</svg>"
    },
    "5.3": {
      caption: { en: "A 14 carat gold ring: out of every 24 parts, 14 parts are gold", vi: "Nhẫn vàng 14 carat: cứ 24 phần thì có 14 phần là vàng" },
      known: [
        { icon: "💍", en: "Mass of the ring", vi: "Khối lượng nhẫn", value: "6 g" },
        { icon: "🏷️", en: "Ring", vi: "Nhẫn", value: "14 carat" },
        { icon: "🥇", en: "Pure gold", vi: "Vàng nguyên chất", value: "24 carat" }
      ],
      find: { icon: "❓", en: "Mass of pure gold in the ring", vi: "Khối lượng vàng nguyên chất trong nhẫn", value: "? g" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='30' y='130' width='140' height='40' rx='6' fill='#cfd8dc' stroke='#78909c' stroke-width='2'/>" +
        "<rect x='60' y='140' width='80' height='22' fill='#263238'/><text x='100' y='156' text-anchor='middle' fill='#7fff7f' font-weight='700' data-vi='6 g'>6 g</text>" +
        "<ellipse cx='100' cy='95' rx='36' ry='26' fill='none' stroke='#d4a017' stroke-width='10'/>" +
        "<ellipse cx='100' cy='95' rx='36' ry='26' fill='none' stroke='#f5d76e' stroke-width='3'/>" +
        "<text x='100' y='195' text-anchor='middle' fill='#333' data-vi='Nhẫn 14 carat'>14 carat ring</text>" +
        "<text x='370' y='40' text-anchor='middle' font-weight='700' fill='#333' data-vi='24 phần của nhẫn'>24 parts of the ring</text>" +
        "<g stroke='#fff' stroke-width='1'><g fill='#e0b000'>" +
        "<rect x='200' y='60' width='14' height='50'/><rect x='214' y='60' width='14' height='50'/><rect x='228' y='60' width='14' height='50'/><rect x='242' y='60' width='14' height='50'/><rect x='256' y='60' width='14' height='50'/><rect x='270' y='60' width='14' height='50'/><rect x='284' y='60' width='14' height='50'/><rect x='298' y='60' width='14' height='50'/><rect x='312' y='60' width='14' height='50'/><rect x='326' y='60' width='14' height='50'/><rect x='340' y='60' width='14' height='50'/><rect x='354' y='60' width='14' height='50'/><rect x='368' y='60' width='14' height='50'/><rect x='382' y='60' width='14' height='50'/></g>" +
        "<g fill='#b87333'><rect x='396' y='60' width='14' height='50'/><rect x='410' y='60' width='14' height='50'/><rect x='424' y='60' width='14' height='50'/><rect x='438' y='60' width='14' height='50'/><rect x='452' y='60' width='14' height='50'/><rect x='466' y='60' width='14' height='50'/><rect x='480' y='60' width='14' height='50'/><rect x='494' y='60' width='14' height='50'/><rect x='508' y='60' width='14' height='50'/><rect x='522' y='60' width='14' height='50'/></g></g>" +
        "<path d='M200 122 L396 122 M200 116 L200 128 M396 116 L396 128' stroke='#a07800' stroke-width='2'/>" +
        "<text x='298' y='142' text-anchor='middle' font-weight='700' fill='#a07800' data-vi='14 phần vàng'>14 parts gold</text>" +
        "<path d='M396 122 L536 122 M536 116 L536 128' stroke='#8a5a2a' stroke-width='2'/>" +
        "<text x='466' y='142' text-anchor='middle' fill='#8a5a2a' data-vi='kim loại khác'>other metals</text>" +
        "<text x='370' y='185' text-anchor='middle' fill='#333' data-vi='Vàng nguyên chất = 24 carat = 24 phần vàng'>Pure gold = 24 carat = all 24 parts gold</text>" +
        "<text x='370' y='210' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='Vàng trong nhẫn: ? g'>Gold in the ring: ? g</text>" +
        "</svg>"
    },
    "5.4": {
      caption: { en: "Zara separates 200 g of sand, salt and water: filter, then evaporate", vi: "Zara tách 200 g hỗn hợp cát, muối, nước: lọc rồi cô cạn" },
      known: [
        { icon: "🥣", en: "Mixture", vi: "Hỗn hợp", value: "200 g" },
        { icon: "🏖️", en: "Dry sand on the filter paper", vi: "Cát khô trên giấy lọc", value: "30 g" },
        { icon: "🧂", en: "Salt after evaporating", vi: "Muối sau khi cô cạn", value: "12 g" }
      ],
      find: { icon: "❓", en: "Mass of water that evaporated", vi: "Khối lượng nước đã bay hơi", value: "? g" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<g text-anchor='middle' font-weight='700' fill='#333'><text x='80' y='22' data-vi='Hỗn hợp'>Mixture</text><text x='270' y='22' data-vi='1 Lọc'>1 Filter</text><text x='460' y='22' data-vi='2 Cô cạn'>2 Evaporate</text></g>" +
        "<path d='M40 60 L40 170 L120 170 L120 60' fill='none' stroke='#5b7a99' stroke-width='2'/>" +
        "<rect x='42' y='90' width='76' height='78' fill='#bfe1f5'/><g fill='#d9b36c'><circle cx='55' cy='160' r='4'/><circle cx='70' cy='162' r='4'/><circle cx='88' cy='160' r='4'/><circle cx='104' cy='162' r='4'/><circle cx='62' cy='150' r='4'/><circle cx='96' cy='150' r='4'/></g>" +
        "<text x='80' y='192' text-anchor='middle' font-weight='700' fill='#333' data-vi='200 g'>200 g</text>" +
        "<text x='80' y='210' text-anchor='middle' font-size='12' fill='#666' data-vi='cát + muối + nước'>sand + salt + water</text>" +
        "<path d='M140 110 L180 110' stroke='#e67e22' stroke-width='3'/><path d='M180 103 L192 110 L180 117 Z' fill='#e67e22'/>" +
        "<path d='M220 50 L320 50 L278 110 L278 140 L262 140 L262 110 Z' fill='#f4f4f4' stroke='#555' stroke-width='2'/>" +
        "<path d='M228 54 L312 54 L270 108 Z' fill='#d9b36c' stroke='#a8834a'/>" +
        "<text x='330' y='80' font-weight='700' fill='#8a6a3a' data-vi='cát 30 g'>sand 30 g</text>" +
        "<path d='M240 150 L240 210 L300 210 L300 150' fill='none' stroke='#5b7a99' stroke-width='2'/><rect x='242' y='180' width='56' height='28' fill='#bfe1f5'/>" +
        "<text x='270' y='232' text-anchor='middle' font-size='12' fill='#333' data-vi='nước lọc (nước + muối)'>filtrate (water + salt)</text>" +
        "<path d='M410 110 Q460 150 510 110 Z' fill='#f4f4f4' stroke='#555' stroke-width='2'/>" +
        "<g fill='#fff' stroke='#999'><rect x='450' y='118' width='6' height='6'/><rect x='462' y='120' width='6' height='6'/><rect x='474' y='116' width='6' height='6'/></g>" +
        "<text x='405' y='128' text-anchor='end' font-weight='700' fill='#555' data-vi='muối 12 g'>salt 12 g</text>" +
        "<path d='M420 150 L500 150 M430 150 L420 210 M490 150 L500 210' stroke='#555' stroke-width='2'/>" +
        "<path d='M450 200 Q460 170 470 200 Z' fill='#3b82f6'/><rect x='454' y='200' width='12' height='12' fill='#888'/>" +
        "<g fill='none' stroke='#9bbbd4' stroke-width='2'><path d='M440 95 q6 -10 0 -20 q-6 -10 0 -20'/><path d='M462 95 q6 -10 0 -20 q-6 -10 0 -20'/><path d='M484 95 q6 -10 0 -20 q-6 -10 0 -20'/></g>" +
        "<text x='462' y='46' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='nước ? g'>water ? g</text>" +
        "</svg>"
    },
    "5.6": {
      caption: { en: "Tomato juice tested with two indicators: litmus paper and universal indicator", vi: "Thử nước ép cà chua bằng hai chất chỉ thị: giấy quỳ và chất chỉ thị vạn năng" },
      known: [
        { icon: "📄", en: "Litmus paper", vi: "Giấy quỳ", value: "turns red" },
        { icon: "🧪", en: "Universal indicator", vi: "Chất chỉ thị vạn năng", value: "turns yellow" }
      ],
      find: { icon: "❓", en: "Acid or alkali, strong or weak, pH", vi: "Acid hay kiềm, mạnh hay yếu, pH", value: "pH ?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<path d='M40 50 L50 160 L100 160 L110 50 Z' fill='#d84315' stroke='#333' stroke-width='2'/><rect x='42' y='50' width='66' height='10' fill='#c9a27a'/>" +
        "<text x='75' y='182' text-anchor='middle' font-weight='700' fill='#333' data-vi='nước ép cà chua'>tomato juice</text>" +
        "<rect x='160' y='50' width='26' height='100' fill='#5b8fd6' stroke='#333'/><rect x='160' y='100' width='26' height='50' fill='#e53935' stroke='#333'/>" +
        "<text x='173' y='172' text-anchor='middle' fill='#333' data-vi='giấy quỳ'>litmus</text>" +
        "<text x='173' y='188' text-anchor='middle' font-weight='700' fill='#c62828' data-vi='→ đỏ'>→ red</text>" +
        "<path d='M245 40 L245 150 Q245 166 260 166 Q275 166 275 150 L275 40' fill='#fff' stroke='#555' stroke-width='2'/><rect x='247' y='90' width='26' height='62' fill='#fdd835'/><path d='M247 150 Q260 164 273 150 L273 152 Z' fill='#fdd835'/>" +
        "<text x='260' y='188' text-anchor='middle' fill='#333' data-vi='chỉ thị vạn năng'>universal indicator</text>" +
        "<text x='260' y='204' text-anchor='middle' font-weight='700' fill='#b8860b' data-vi='→ vàng'>→ yellow</text>" +
        "<text x='435' y='40' text-anchor='middle' font-weight='700' fill='#333' data-vi='Bảng màu chỉ thị vạn năng'>Universal indicator colours</text>" +
        "<g stroke='#fff'><rect x='330' y='60' width='30' height='40' fill='#d32f2f'/><rect x='360' y='60' width='30' height='40' fill='#f57c00'/><rect x='390' y='60' width='30' height='40' fill='#fdd835'/><rect x='420' y='60' width='30' height='40' fill='#7cb342'/><rect x='450' y='60' width='30' height='40' fill='#1e88e5'/><rect x='480' y='60' width='30' height='40' fill='#3949ab'/><rect x='510' y='60' width='30' height='40' fill='#7b1fa2'/></g>" +
        "<path d='M435 100 L435 112' stroke='#333' stroke-width='2'/><text x='435' y='126' text-anchor='middle' fill='#333' data-vi='7 trung tính'>7 neutral</text>" +
        "<path d='M425 145 L335 145' stroke='#d32f2f' stroke-width='3'/><path d='M335 139 L325 145 L335 151 Z' fill='#d32f2f'/>" +
        "<text x='380' y='165' text-anchor='middle' fill='#c62828' data-vi='acid (pH dưới 7)'>acid (pH below 7)</text>" +
        "<path d='M445 185 L535 185' stroke='#7b1fa2' stroke-width='3'/><path d='M535 179 L545 185 L535 191 Z' fill='#7b1fa2'/>" +
        "<text x='490' y='205' text-anchor='middle' fill='#6a1b9a' data-vi='kiềm (pH trên 7)'>alkali (pH above 7)</text>" +
        "<text x='345' y='225' fill='#555' font-size='12' data-vi='càng xa 7, càng mạnh'>the further from 7, the stronger</text>" +
        "</svg>"
    }
  }
});
