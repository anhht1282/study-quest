// 🧪 Lab scenes — Unit 7 Microorganisms in the environment (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 7,
  scenes: {
    "7.1": {
      caption: { en: "One bacterial cell on agar jelly, dividing into 2 every 20 minutes", vi: "Một tế bào vi khuẩn trên thạch agar, cứ 20 phút lại phân chia thành 2" },
      known: [
        { icon: "🦠", en: "Cells at the start", vi: "Số tế bào lúc đầu", value: "1" },
        { icon: "⏱️", en: "Each cell divides into 2 every", vi: "Mỗi tế bào phân chia thành 2 sau mỗi", value: "20 min" },
        { icon: "⌛", en: "Total time", vi: "Tổng thời gian", value: "3 hours" },
        { icon: "💚", en: "Cells that die", vi: "Số tế bào bị chết", value: "none" }
      ],
      find: { icon: "❓", en: "Cells after 3 hours", vi: "Số tế bào sau 3 giờ", value: "? cells" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 230' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='226' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<text x='115' y='42' text-anchor='middle' font-weight='700' fill='#333' data-vi='Đĩa Petri có thạch agar'>Petri dish with agar jelly</text>" +
        "<ellipse cx='115' cy='122' rx='95' ry='56' fill='#e4ebf0' stroke='#7b8a96' stroke-width='2'/>" +
        "<ellipse cx='115' cy='122' rx='84' ry='47' fill='#f3dc8e' stroke='#c7a84a'/>" +
        "<rect x='107' y='118' width='16' height='8' rx='4' fill='#2f8a4e'/>" +
        "<line x1='115' y1='128' x2='115' y2='192' stroke='#555'/>" +
        "<text x='115' y='208' text-anchor='middle' fill='#333' data-vi='1 tế bào vi khuẩn'>1 bacterial cell</text>" +
        "<text x='395' y='42' text-anchor='middle' font-weight='700' fill='#333' data-vi='Mỗi tế bào phân chia thành 2 sau mỗi 20 phút'>Each cell divides into 2 every 20 min</text>" +
        "<g fill='#2f8a4e'><rect x='262' y='96' width='16' height='8' rx='4'/>" +
        "<rect x='343' y='88' width='16' height='8' rx='4'/><rect x='343' y='104' width='16' height='8' rx='4'/>" +
        "<rect x='425' y='86' width='16' height='8' rx='4'/><rect x='445' y='86' width='16' height='8' rx='4'/><rect x='425' y='106' width='16' height='8' rx='4'/><rect x='445' y='106' width='16' height='8' rx='4'/></g>" +
        "<g stroke='#555' stroke-width='2' fill='#555'><line x1='288' y1='100' x2='326' y2='100'/><path d='M332 100 L324 95 L324 105 Z'/>" +
        "<line x1='369' y1='100' x2='407' y2='100'/><path d='M413 100 L405 95 L405 105 Z'/>" +
        "<line x1='470' y1='100' x2='500' y2='100'/><path d='M506 100 L498 95 L498 105 Z'/></g>" +
        "<text x='525' y='105' font-weight='700' fill='#555' data-vi='…'>…</text>" +
        "<g fill='#555' text-anchor='middle'><text x='307' y='88' data-vi='20 phút'>20 min</text><text x='388' y='88' data-vi='20 phút'>20 min</text><text x='485' y='88' data-vi='20 phút'>20 min</text>" +
        "<text x='270' y='140' data-vi='0 phút'>0 min</text><text x='351' y='140' data-vi='20 phút'>20 min</text><text x='443' y='140' data-vi='40 phút'>40 min</text></g>" +
        "<rect x='270' y='168' width='250' height='36' rx='10' fill='#fdebd6' stroke='#e07b1f'/>" +
        "<text x='395' y='191' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Sau 3 giờ: ? tế bào'>After 3 hours: ? cells</text>" +
        "</svg>"
    },
    "7.2": {
      caption: { en: "A rice-field food web: each arrow means 'is eaten by'", vi: "Lưới thức ăn ở cánh đồng lúa: mỗi mũi tên nghĩa là 'bị ăn bởi'" },
      known: [
        { icon: "🌾", en: "Organisms in the food web", vi: "Số sinh vật trong lưới thức ăn", value: "8" },
        { icon: "➡️", en: "Arrows in the food web", vi: "Số mũi tên trong lưới thức ăn", value: "10" },
        { icon: "🌱", en: "A chain starts at", vi: "Mỗi chuỗi bắt đầu ở", value: "a producer" },
        { icon: "🦉", en: "A chain ends at an animal that", vi: "Mỗi chuỗi kết thúc ở con vật mà", value: "nothing eats" }
      ],
      find: { icon: "❓", en: "Food chains in the web", vi: "Số chuỗi thức ăn trong lưới", value: "? chains" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 280' font-family='sans-serif' font-size='13'>" +
        "<defs><marker id='lab72a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0 L10 5 L0 10 Z' fill='#555'/></marker></defs>" +
        "<rect x='2' y='2' width='556' height='276' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<g stroke='#555' stroke-width='2' marker-end='url(#lab72a)'>" +
        "<line x1='178' y1='241' x2='243' y2='216'/><line x1='378' y1='239' x2='323' y2='216'/><line x1='138' y1='236' x2='97' y2='181'/>" +
        "<line x1='327' y1='184' x2='427' y2='146'/><line x1='339' y1='200' x2='435' y2='200'/><line x1='466' y1='184' x2='459' y2='151'/>" +
        "<line x1='427' y1='127' x2='302' y2='94'/><line x1='109' y1='155' x2='238' y2='99'/><line x1='86' y1='149' x2='89' y2='51'/><line x1='238' y1='76' x2='114' y2='42'/></g>" +
        "<g stroke-width='2'><rect x='125' y='239' width='50' height='26' rx='8' fill='#d7f0c8' stroke='#4c9a3a'/><rect x='381' y='239' width='58' height='26' rx='8' fill='#d7f0c8' stroke='#4c9a3a'/>" +
        "<rect x='234' y='187' width='103' height='26' rx='8' fill='#fff3c4' stroke='#c9a227'/><rect x='64' y='152' width='43' height='26' rx='8' fill='#fff3c4' stroke='#c9a227'/>" +
        "<rect x='438' y='187' width='65' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/><rect x='430' y='122' width='50' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/>" +
        "<rect x='241' y='72' width='58' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/><rect x='69' y='22' width='43' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/></g>" +
        "<g text-anchor='middle' fill='#333' font-weight='700'><text x='150' y='257' data-vi='lúa'>rice</text><text x='410' y='257' data-vi='cỏ'>grass</text>" +
        "<text x='285' y='205' data-vi='châu chấu'>grasshopper</text><text x='85' y='170' data-vi='chuột'>rat</text><text x='470' y='205' data-vi='nhện'>spider</text>" +
        "<text x='455' y='140' data-vi='ếch'>frog</text><text x='270' y='90' data-vi='rắn'>snake</text><text x='90' y='40' data-vi='cú'>owl</text></g>" +
        "<text x='540' y='30' text-anchor='end' fill='#555' data-vi='Mũi tên = bị ăn bởi'>arrow = is eaten by</text>" +
        "<rect x='392' y='45' width='12' height='12' rx='3' fill='#d7f0c8' stroke='#4c9a3a'/><text x='410' y='56' fill='#555' data-vi='sinh vật sản xuất'>producer</text>" +
        "<rect x='392' y='66' width='12' height='12' rx='3' fill='#fff3c4' stroke='#c9a227'/><text x='410' y='77' fill='#555' data-vi='động vật ăn thực vật'>herbivore</text>" +
        "<rect x='392' y='87' width='12' height='12' rx='3' fill='#fde0cf' stroke='#d0743c'/><text x='410' y='98' fill='#555' data-vi='động vật ăn thịt'>carnivore</text>" +
        "</svg>"
    },
    "7.3": {
      caption: { en: "Two damp slices of bread, one warm and one in the fridge, checked for mould", vi: "Hai lát bánh mì ẩm, một lát để ấm và một lát trong tủ lạnh, theo dõi nấm mốc" },
      known: [
        { icon: "🍞", en: "Slice A kept at", vi: "Lát A để ở", value: "25 °C" },
        { icon: "❄️", en: "Slice B kept in a fridge at", vi: "Lát B để trong tủ lạnh ở", value: "5 °C" },
        { icon: "💧", en: "Both equally damp, 30 min in air", vi: "Ẩm như nhau, 30 phút ngoài không khí" },
        { icon: "📋", en: "% covered with mould, measured on days", vi: "% bề mặt có mốc, đo vào các ngày", value: "0, 2, 4, 6" }
      ],
      find: { icon: "❓", en: "How much more mould on A (day 6)", vi: "Mốc trên A hơn B bao nhiêu (ngày 6)", value: "? %" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<text x='90' y='82' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='25 °C'>25 °C</text>" +
        "<path d='M40 205 L40 125 Q40 95 70 95 L110 95 Q140 95 140 125 L140 205 Z' fill='#e0a95a' stroke='#9a6a2a' stroke-width='2'/>" +
        "<path d='M48 198 L48 127 Q48 103 72 103 L108 103 Q132 103 132 127 L132 198 Z' fill='#f7e2b5'/>" +
        "<text x='90' y='226' text-anchor='middle' font-weight='700' fill='#333' data-vi='Lát A'>Slice A</text>" +
        "<rect x='155' y='62' width='120' height='175' rx='8' fill='#dcefff' stroke='#6a9cc9' stroke-width='2'/>" +
        "<text x='215' y='82' text-anchor='middle' font-weight='700' fill='#2b6aa3' data-vi='Tủ lạnh 5 °C'>Fridge 5 °C</text>" +
        "<path d='M165 205 L165 125 Q165 95 195 95 L235 95 Q265 95 265 125 L265 205 Z' fill='#e0a95a' stroke='#9a6a2a' stroke-width='2'/>" +
        "<path d='M173 198 L173 127 Q173 103 197 103 L233 103 Q257 103 257 127 L257 198 Z' fill='#f7e2b5'/>" +
        "<text x='215' y='226' text-anchor='middle' font-weight='700' fill='#333' data-vi='Lát B'>Slice B</text>" +
        "<text x='418' y='40' text-anchor='middle' font-weight='700' fill='#333' data-vi='% bề mặt có mốc'>% of surface covered with mould</text>" +
        "<g stroke='#8a8a8a' fill='none'><rect x='290' y='55' width='255' height='105' fill='#fff'/><line x1='290' y1='90' x2='545' y2='90'/><line x1='290' y1='125' x2='545' y2='125'/>" +
        "<line x1='390' y1='55' x2='390' y2='160'/><line x1='429' y1='55' x2='429' y2='160'/><line x1='468' y1='55' x2='468' y2='160'/><line x1='507' y1='55' x2='507' y2='160'/></g>" +
        "<rect x='507' y='55' width='38' height='105' fill='none' stroke='#e07b1f' stroke-width='3'/>" +
        "<g fill='#333' text-anchor='middle'><text x='340' y='77' font-weight='700' data-vi='Ngày'>Day</text><text x='410' y='77' font-weight='700' data-vi='0'>0</text><text x='449' y='77' font-weight='700' data-vi='2'>2</text><text x='488' y='77' font-weight='700' data-vi='4'>4</text><text x='526' y='77' font-weight='700' data-vi='6'>6</text>" +
        "<text x='340' y='112' data-vi='A (25 °C)'>A (25 °C)</text><text x='410' y='112' data-vi='0'>0</text><text x='449' y='112' data-vi='10'>10</text><text x='488' y='112' data-vi='35'>35</text><text x='526' y='112' data-vi='70'>70</text>" +
        "<text x='340' y='147' data-vi='B (5 °C)'>B (5 °C)</text><text x='410' y='147' data-vi='0'>0</text><text x='449' y='147' data-vi='0'>0</text><text x='488' y='147' data-vi='2'>2</text><text x='526' y='147' data-vi='5'>5</text></g>" +
        "<rect x='300' y='180' width='235' height='36' rx='10' fill='#fdebd6' stroke='#e07b1f'/>" +
        "<text x='418' y='203' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Ngày 6: A hơn B ? %'>Day 6: A is ? % more than B</text>" +
        "</svg>"
    },
    "7.4": {
      caption: { en: "A garden food web, with decomposers added at the side", vi: "Lưới thức ăn trong vườn, có thêm sinh vật phân giải ở bên cạnh" },
      known: [
        { icon: "🐛", en: "leaves → caterpillar → bird", vi: "lá cây → sâu → chim" },
        { icon: "🐌", en: "leaves → snail → bird", vi: "lá cây → ốc sên → chim" },
        { icon: "🐸", en: "snail → frog", vi: "ốc sên → ếch" },
        { icon: "🍄", en: "Decomposers get an arrow from", vi: "Sinh vật phân giải nhận mũi tên từ", value: "every organism" }
      ],
      find: { icon: "❓", en: "Arrows in the whole web", vi: "Số mũi tên trong cả lưới", value: "? arrows" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<defs><marker id='lab74a' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0 L10 5 L0 10 Z' fill='#555'/></marker>" +
        "<marker id='lab74b' viewBox='0 0 10 10' refX='9' refY='5' markerWidth='7' markerHeight='7' orient='auto'><path d='M0 0 L10 5 L0 10 Z' fill='#8a5a2b'/></marker></defs>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<g stroke='#555' stroke-width='2' marker-end='url(#lab74a)'><line x1='125' y1='199' x2='75' y2='144'/><line x1='60' y1='112' x2='60' y2='56'/><line x1='155' y1='199' x2='205' y2='144'/><line x1='191' y1='112' x2='88' y2='55'/><line x1='222' y1='112' x2='228' y2='56'/></g>" +
        "<g stroke-width='2'><rect x='108' y='202' width='65' height='26' rx='8' fill='#d7f0c8' stroke='#4c9a3a'/>" +
        "<rect x='9' y='115' width='103' height='26' rx='8' fill='#fff3c4' stroke='#c9a227'/><rect x='191' y='115' width='58' height='26' rx='8' fill='#fff3c4' stroke='#c9a227'/>" +
        "<rect x='35' y='27' width='50' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/><rect x='205' y='27' width='50' height='26' rx='8' fill='#fde0cf' stroke='#d0743c'/></g>" +
        "<g text-anchor='middle' fill='#333' font-weight='700'><text x='140' y='220' data-vi='lá cây'>leaves</text><text x='60' y='133' data-vi='sâu'>caterpillar</text>" +
        "<text x='220' y='133' data-vi='ốc sên'>snail</text><text x='60' y='45' data-vi='chim'>bird</text><text x='230' y='45' data-vi='ếch'>frog</text></g>" +
        "<rect x='275' y='20' width='4' height='215' rx='2' fill='#c9b48a'/>" +
        "<path d='M290 128 L380 128' stroke='#8a5a2b' stroke-width='3' stroke-dasharray='8 5' marker-end='url(#lab74b)'/>" +
        "<text x='335' y='105' text-anchor='middle' fill='#8a5a2b' data-vi='từ mọi'>from every</text><text x='335' y='120' text-anchor='middle' fill='#8a5a2b' data-vi='sinh vật'>organism</text>" +
        "<rect x='388' y='95' width='160' height='66' rx='12' fill='#efe3d3' stroke='#8a5a2b' stroke-width='2'/>" +
        "<text x='468' y='122' text-anchor='middle' font-weight='700' fill='#5a3a1a' data-vi='Sinh vật phân giải'>Decomposers</text>" +
        "<text x='468' y='143' text-anchor='middle' fill='#5a3a1a' data-vi='(vi khuẩn, nấm)'>(bacteria, fungi)</text>" +
        "<text x='335' y='160' text-anchor='middle' fill='#8a5a2b' data-vi='xác chết, chất thải'>dead remains,</text><text x='335' y='175' text-anchor='middle' fill='#8a5a2b' data-vi='và chất thải'>waste</text>" +
        "<rect x='300' y='196' width='245' height='36' rx='10' fill='#fdebd6' stroke='#e07b1f'/>" +
        "<text x='422' y='219' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Tổng số mũi tên: ?'>Arrows altogether: ?</text>" +
        "</svg>"
    }
  }
});
