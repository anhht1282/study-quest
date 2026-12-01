// 🧪 Lab scenes — Unit 8 Chemical reactions (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 8,
  scenes: {
    "8.1": {
      caption: { en: "A piece of zinc in hydrochloric acid gives off bubbles of gas", vi: "Mẩu kẽm trong hydrochloric acid sủi bọt khí" },
      known: [
        { icon: "🔩", en: "Metal", vi: "Kim loại", value: "zinc" },
        { icon: "🧪", en: "Acid: hydrochloric acid", vi: "Acid: hydrochloric acid" },
        { icon: "🫧", en: "What Lan sees", vi: "Điều Lan quan sát được", value: "bubbles of gas" }
      ],
      find: { icon: "❓", en: "Word equation and the gas", vi: "Phương trình chữ và tên khí", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='236' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='30' y='222' width='100' height='8' fill='#8a8a8a'/><rect x='56' y='20' width='6' height='204' fill='#8a8a8a'/><rect x='60' y='45' width='60' height='8' fill='#8a8a8a'/>" +
        "<path d='M122 90 L122 190 Q122 213 145 213 Q168 213 168 190 L168 90 Z' fill='#cfe8ff'/>" +
        "<path d='M120 30 L120 190 Q120 215 145 215 Q170 215 170 190 L170 30' fill='none' stroke='#555' stroke-width='2.5'/>" +
        "<path d='M133 196 L150 190 L160 201 L146 207 Z' fill='#9aa3ab' stroke='#5d666e'/>" +
        "<g fill='#fff' stroke='#5b8fc7'><circle cx='142' cy='178' r='4'/><circle cx='152' cy='160' r='3'/><circle cx='138' cy='145' r='5'/><circle cx='155' cy='128' r='4'/><circle cx='141' cy='110' r='3'/><circle cx='150' cy='97' r='4'/><circle cx='145' cy='72' r='3'/><circle cx='138' cy='52' r='2.5'/></g>" +
        "<g stroke='#555'><line x1='162' y1='60' x2='200' y2='60'/><line x1='162' y1='130' x2='200' y2='130'/><line x1='158' y1='200' x2='200' y2='200'/></g>" +
        "<g fill='#333'><text x='205' y='64' data-vi='bọt khí: khí gì?'>bubbles of gas: ?</text>" +
        "<text x='205' y='134' data-vi='hydrochloric acid'>hydrochloric acid</text>" +
        "<text x='205' y='204' data-vi='kẽm (zinc)'>zinc</text></g>" +
        "<rect x='345' y='60' width='200' height='110' rx='12' fill='#fff' stroke='#8a8a8a' stroke-width='1.5'/>" +
        "<text x='445' y='84' text-anchor='middle' font-weight='700' fill='#333' data-vi='Phương trình chữ'>Word equation</text>" +
        "<text x='445' y='112' text-anchor='middle' fill='#333' data-vi='zinc + hydrochloric acid'>zinc + hydrochloric acid</text>" +
        "<text x='445' y='142' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='→ ? + ?'>→ ? + ?</text>" +
        "</svg>"
    },
    "8.2": {
      caption: { en: "A burette of acid drips into sodium hydroxide with universal indicator", vi: "Buret chứa acid nhỏ giọt vào sodium hydroxide có chất chỉ thị vạn năng" },
      known: [
        { icon: "🧪", en: "Burette reading at the start", vi: "Số đọc buret lúc đầu", value: "4.0 cm³" },
        { icon: "🟢", en: "Burette reading when just green", vi: "Số đọc khi vừa chuyển xanh lá", value: "29.5 cm³" },
        { icon: "⚗️", en: "Flask: sodium hydroxide + indicator", vi: "Bình: sodium hydroxide + chất chỉ thị" }
      ],
      find: { icon: "❓", en: "Volume of acid used", vi: "Thể tích acid đã dùng", value: "? cm³" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 300' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='296' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<rect x='30' y='286' width='120' height='8' fill='#8a8a8a'/><rect x='56' y='20' width='6' height='268' fill='#8a8a8a'/><rect x='60' y='80' width='52' height='6' fill='#8a8a8a'/>" +
        "<rect x='110' y='52' width='22' height='150' fill='#e8f3ff'/>" +
        "<rect x='110' y='20' width='22' height='182' fill='none' stroke='#555' stroke-width='2'/>" +
        "<g stroke='#777'><line x1='110' y1='40' x2='120' y2='40'/><line x1='110' y1='70' x2='118' y2='70'/><line x1='110' y1='100' x2='118' y2='100'/><line x1='110' y1='130' x2='118' y2='130'/><line x1='110' y1='160' x2='118' y2='160'/><line x1='110' y1='190' x2='118' y2='190'/></g>" +
        "<text x='104' y='44' text-anchor='end' fill='#333' data-vi='0'>0</text><text x='104' y='194' text-anchor='end' fill='#333' data-vi='50'>50</text>" +
        "<rect x='112' y='202' width='18' height='10' fill='#555'/><rect x='104' y='205' width='34' height='5' fill='#d0743c'/><path d='M117 212 L125 212 L122 226 L120 226 Z' fill='#555'/>" +
        "<path d='M121 232 Q118 237 121 240 Q124 237 121 232 Z' fill='#7fb3e6'/>" +
        "<path d='M108 246 L108 258 L72 290 L170 290 L134 258 L134 246' fill='none' stroke='#555' stroke-width='2'/>" +
        "<path d='M86 278 L156 278 L169 289 L73 289 Z' fill='#8f6bd1'/>" +
        "<g fill='#333'><text x='178' y='266' data-vi='sodium hydroxide'>sodium hydroxide</text><text x='178' y='282' data-vi='+ chất chỉ thị vạn năng'>+ universal indicator</text>" +
        "<text x='138' y='120' data-vi='acid'>acid</text></g>" +
        "<g stroke='#aaa' stroke-dasharray='4 4'><line x1='132' y1='50' x2='300' y2='60'/><line x1='132' y1='160' x2='430' y2='200'/></g>" +
        "<rect x='300' y='40' width='80' height='160' fill='#fff' stroke='#555' stroke-width='2'/><path d='M301 114 Q340 126 379 114 L379 199 L301 199 Z' fill='#cfe8ff'/>" +
        "<path d='M301 114 Q340 126 379 114' fill='none' stroke='#2b6aa3' stroke-width='2'/>" +
        "<g stroke='#555'><line x1='300' y1='80' x2='325' y2='80'/><line x1='300' y1='120' x2='325' y2='120'/><line x1='300' y1='160' x2='325' y2='160'/>" +
        "<line x1='300' y1='88' x2='312' y2='88'/><line x1='300' y1='96' x2='312' y2='96'/><line x1='300' y1='104' x2='312' y2='104'/><line x1='300' y1='112' x2='312' y2='112'/>" +
        "<line x1='300' y1='128' x2='312' y2='128'/><line x1='300' y1='136' x2='312' y2='136'/><line x1='300' y1='144' x2='312' y2='144'/><line x1='300' y1='152' x2='312' y2='152'/></g>" +
        "<g fill='#333' font-weight='700'><text x='330' y='85' data-vi='3'>3</text><text x='330' y='125' data-vi='4'>4</text><text x='330' y='165' data-vi='5'>5</text></g>" +
        "<rect x='430' y='40' width='80' height='160' fill='#fff' stroke='#555' stroke-width='2'/><path d='M431 134 Q470 146 509 134 L509 199 L431 199 Z' fill='#cfe8ff'/>" +
        "<path d='M431 134 Q470 146 509 134' fill='none' stroke='#2b6aa3' stroke-width='2'/>" +
        "<g stroke='#555'><line x1='430' y1='80' x2='455' y2='80'/><line x1='430' y1='120' x2='455' y2='120'/><line x1='430' y1='160' x2='455' y2='160'/>" +
        "<line x1='430' y1='88' x2='442' y2='88'/><line x1='430' y1='96' x2='442' y2='96'/><line x1='430' y1='104' x2='442' y2='104'/><line x1='430' y1='112' x2='442' y2='112'/>" +
        "<line x1='430' y1='128' x2='442' y2='128'/><line x1='430' y1='136' x2='442' y2='136'/><line x1='430' y1='144' x2='442' y2='144'/><line x1='430' y1='152' x2='442' y2='152'/></g>" +
        "<g fill='#333' font-weight='700'><text x='460' y='85' data-vi='28'>28</text><text x='460' y='125' data-vi='29'>29</text><text x='460' y='165' data-vi='30'>30</text></g>" +
        "<g text-anchor='middle' fill='#333'><text x='340' y='30' font-weight='700' data-vi='Lúc đầu'>Start</text><text x='470' y='30' font-weight='700' data-vi='Khi vừa xanh lá'>Just green</text>" +
        "<text x='340' y='220' data-vi='4,0 cm³'>4.0 cm³</text><text x='470' y='220' data-vi='29,5 cm³'>29.5 cm³</text></g>" +
        "<rect x='300' y='240' width='210' height='34' rx='10' fill='#fdebd6' stroke='#e07b1f'/>" +
        "<text x='405' y='262' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Acid đã dùng: ? cm³'>Acid used: ? cm³</text>" +
        "</svg>"
    },
    "8.3": {
      caption: { en: "Spatulas of powder P needed to neutralise 20 cm³ of acid, four trials", vi: "Số thìa bột P cần để trung hoà 20 cm³ acid, làm 4 lần" },
      known: [
        { icon: "🧪", en: "Acid in each trial", vi: "Lượng acid mỗi lần", value: "20 cm³" },
        { icon: "🥄", en: "Spatulas of P, trials 1–4", vi: "Số thìa bột P, lần 1–4", value: "12, 11, 19, 13" }
      ],
      find: { icon: "❓", en: "Anomalous result, then a sensible mean", vi: "Kết quả bất thường, trung bình hợp lý", value: "? spatulas" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<path d='M45 140 L55 140 L55 205 Q55 212 62 212 L118 212 Q125 212 125 205 L125 140 L135 140' fill='none' stroke='#555' stroke-width='2.5'/>" +
        "<path d='M57 165 L123 165 L123 205 Q123 210 118 210 L62 210 Q57 210 57 205 Z' fill='#ffd6d6'/>" +
        "<text x='90' y='232' text-anchor='middle' fill='#333' data-vi='20 cm³ acid'>20 cm³ acid</text>" +
        "<line x1='140' y1='70' x2='98' y2='112' stroke='#8a8a8a' stroke-width='5' stroke-linecap='round'/><ellipse cx='92' cy='118' rx='14' ry='7' fill='#eeeeee' stroke='#8a8a8a' stroke-width='2'/>" +
        "<g fill='#bfbfbf'><circle cx='90' cy='145' r='2'/><circle cx='95' cy='155' r='2'/><circle cx='88' cy='133' r='2'/></g>" +
        "<text x='150' y='68' fill='#333' data-vi='bột P'>powder P</text>" +
        "<text x='385' y='24' text-anchor='middle' font-weight='700' fill='#333' data-vi='Số thìa cần để trung hoà'>Spatulas needed to neutralise</text>" +
        "<g stroke='#ddd'><line x1='230' y1='160' x2='540' y2='160'/><line x1='230' y1='120' x2='540' y2='120'/><line x1='230' y1='80' x2='540' y2='80'/><line x1='230' y1='40' x2='540' y2='40'/></g>" +
        "<g stroke='#555' stroke-width='2'><line x1='230' y1='36' x2='230' y2='200'/><line x1='230' y1='200' x2='540' y2='200'/></g>" +
        "<g fill='#555' text-anchor='end'><text x='224' y='204' data-vi='0'>0</text><text x='224' y='164' data-vi='5'>5</text><text x='224' y='124' data-vi='10'>10</text><text x='224' y='84' data-vi='15'>15</text><text x='224' y='44' data-vi='20'>20</text></g>" +
        "<g fill='#6aa5d8'><rect x='258' y='104' width='44' height='96'/><rect x='328' y='112' width='44' height='88'/><rect x='398' y='48' width='44' height='152'/><rect x='468' y='96' width='44' height='104'/></g>" +
        "<g text-anchor='middle' font-weight='700' fill='#333'><text x='280' y='98' data-vi='12'>12</text><text x='350' y='106' data-vi='11'>11</text><text x='420' y='42' data-vi='19'>19</text><text x='490' y='90' data-vi='13'>13</text></g>" +
        "<g text-anchor='middle' fill='#333'><text x='280' y='218' data-vi='Lần 1'>Trial 1</text><text x='350' y='218' data-vi='Lần 2'>Trial 2</text><text x='420' y='218' data-vi='Lần 3'>Trial 3</text><text x='490' y='218' data-vi='Lần 4'>Trial 4</text></g>" +
        "<text x='385' y='240' text-anchor='middle' font-weight='700' fill='#b3560c' data-vi='Kết quả nào bất thường? Trung bình = ?'>Which result is anomalous? Mean = ?</text>" +
        "</svg>"
    },
    "8.4": {
      caption: { en: "Three unlabelled tubes of gas and the result of each gas test", vi: "Ba ống khí mất nhãn và kết quả phép thử khí của từng ống" },
      known: [
        { icon: "🏷️", en: "Gases: oxygen, hydrogen, carbon dioxide", vi: "Khí: oxygen, hydrogen, carbon dioxide" },
        { icon: "🥛", en: "Tube 1: limewater", vi: "Ống 1: nước vôi trong", value: "turns cloudy" },
        { icon: "🔥", en: "Tube 2: glowing splint", vi: "Ống 2: que đóm còn tàn đỏ", value: "relights" },
        { icon: "💥", en: "Tube 3: lighted splint", vi: "Ống 3: que đóm đang cháy", value: "squeaky pop" }
      ],
      find: { icon: "❓", en: "Gas in tube 2", vi: "Khí trong ống 2", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<rect x='2' y='2' width='556' height='246' rx='12' fill='#fbfaf5' stroke='#e2ddcc'/>" +
        "<g fill='#eef6ff' stroke='#555' stroke-width='2'><path d='M60 75 L60 160 Q60 178 75 178 Q90 178 90 160 L90 75 Z'/><path d='M265 75 L265 160 Q265 178 280 178 Q295 178 295 160 L295 75 Z'/><path d='M450 75 L450 160 Q450 178 465 178 Q480 178 480 160 L480 75 Z'/></g>" +
        "<rect x='57' y='62' width='36' height='14' rx='3' fill='#7a4a2a'/>" +
        "<path d='M75 62 L75 45 L150 45 L150 160' fill='none' stroke='#777' stroke-width='3'/>" +
        "<path d='M125 120 L125 175 Q125 182 132 182 L168 182 Q175 182 175 175 L175 120' fill='none' stroke='#555' stroke-width='2'/>" +
        "<rect x='127' y='135' width='46' height='45' rx='4' fill='#e3e3e3'/><g fill='#fff'><circle cx='138' cy='150' r='4'/><circle cx='160' cy='160' r='5'/><circle cx='145' cy='170' r='3'/></g>" +
        "<text x='150' y='112' text-anchor='middle' fill='#555' data-vi='nước vôi trong'>limewater</text>" +
        "<line x1='325' y1='25' x2='283' y2='70' stroke='#a0703a' stroke-width='5' stroke-linecap='round'/><circle cx='283' cy='70' r='5' fill='#ff7a1a'/>" +
        "<path d='M283 68 Q270 52 283 36 Q296 52 283 68 Z' fill='#ffb21a' stroke='#e0661a'/>" +
        "<line x1='510' y1='25' x2='470' y2='62' stroke='#a0703a' stroke-width='5' stroke-linecap='round'/>" +
        "<path d='M468 64 Q458 50 470 38 Q480 52 468 64 Z' fill='#ffb21a' stroke='#e0661a'/>" +
        "<text x='500' y='75' font-weight='700' fill='#c0392b' font-size='16' data-vi='PỐP!'>POP!</text>" +
        "<g text-anchor='middle' font-weight='700' fill='#333'><text x='75' y='203' data-vi='Ống 1'>Tube 1</text><text x='280' y='203' data-vi='Ống 2: khí ?'>Tube 2: gas ?</text><text x='465' y='203' data-vi='Ống 3'>Tube 3</text></g>" +
        "<g text-anchor='middle' fill='#555'><text x='100' y='225' data-vi='nước vôi trong vẩn đục'>limewater turns cloudy</text><text x='280' y='225' data-vi='que đóm tàn đỏ bùng cháy'>glowing splint relights</text><text x='465' y='225' data-vi='que đóm cháy: tiếng pốp'>lighted splint: squeaky pop</text></g>" +
        "</svg>"
    }
  }
});
