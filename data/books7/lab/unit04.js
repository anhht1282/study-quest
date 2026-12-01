// 🧪 Lab scenes — Unit 4 Classification (Science 7). Format: LAB_GUIDE.md
(window.GAME_LAB = window.GAME_LAB || []).push({
  book: "s7", unit: 4,
  scenes: {
    "4.2": {
      caption: { en: "A flu virus, 0.0001 mm wide, photographed with an electron microscope at × 100 000", vi: "Virus cúm rộng 0,0001 mm, chụp bằng kính hiển vi điện tử, phóng đại 100 000 lần" },
      known: [
        { icon: "🦠", en: "Real width of the virus", vi: "Bề rộng thật của virus", value: "0.0001 mm" },
        { icon: "🔬", en: "Magnification", vi: "Độ phóng đại", value: "× 100 000" }
      ],
      find: { icon: "❓", en: "Width of the virus in the photo", vi: "Bề rộng virus trong ảnh", value: "? mm" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<text x='90' y='24' text-anchor='middle' font-weight='700' fill='#333' data-vi='Virus thật'>Real virus</text>" +
        "<circle cx='90' cy='110' r='4' fill='#c0392b'/>" +
        "<circle cx='90' cy='110' r='26' fill='none' stroke='#888' stroke-dasharray='4 3'/>" +
        "<text x='90' y='160' text-anchor='middle' fill='#333' data-vi='rộng 0,0001 mm'>0.0001 mm wide</text>" +
        "<text x='90' y='178' text-anchor='middle' fill='#777' font-size='12' data-vi='(quá nhỏ để nhìn thấy)'>(far too small to see)</text>" +
        "<rect x='160' y='80' width='70' height='60' rx='8' fill='#5b7a99'/>" +
        "<rect x='183' y='60' width='24' height='22' fill='#7f9bb5'/>" +
        "<text x='195' y='160' text-anchor='middle' font-size='12' fill='#333' data-vi='kính hiển vi'>electron</text>" +
        "<text x='195' y='175' text-anchor='middle' font-size='12' fill='#333' data-vi='điện tử'>microscope</text>" +
        "<path d='M240 110 L300 110' stroke='#e67e22' stroke-width='4'/><path d='M300 100 L316 110 L300 120 Z' fill='#e67e22'/>" +
        "<text x='278' y='96' text-anchor='middle' font-weight='700' fill='#e67e22' data-vi='× 100 000'>× 100 000</text>" +
        "<rect x='330' y='26' width='210' height='184' rx='4' fill='#f4f4f4' stroke='#555' stroke-width='2'/>" +
        "<text x='435' y='52' text-anchor='middle' font-weight='700' fill='#333' data-vi='Ảnh chụp'>Photograph</text>" +
        "<circle cx='435' cy='118' r='38' fill='#e8a29a' stroke='#c0392b' stroke-width='3'/>" +
        "<g stroke='#c0392b' stroke-width='3'><line x1='435' y1='80' x2='435' y2='70'/><line x1='435' y1='156' x2='435' y2='166'/><line x1='397' y1='118' x2='387' y2='118'/><line x1='473' y1='118' x2='483' y2='118'/><line x1='408' y1='91' x2='401' y2='84'/><line x1='462' y1='145' x2='469' y2='152'/><line x1='462' y1='91' x2='469' y2='84'/><line x1='408' y1='145' x2='401' y2='152'/></g>" +
        "<path d='M397 182 L473 182 M397 176 L397 188 M473 176 L473 188' stroke='#333' stroke-width='2'/>" +
        "<text x='435' y='202' text-anchor='middle' font-weight='700' fill='#c0392b' data-vi='? mm'>? mm</text>" +
        "</svg>"
    },
    "4.3": {
      caption: { en: "Two kinds of frog in one marsh: who pairs with whom, and what the lab cross shows", vi: "Hai loại ếch trong cùng đầm lầy: con nào ghép cặp với con nào, và phép lai trong phòng thí nghiệm" },
      known: [
        { icon: "🐸", en: "P–P pairs laying eggs", vi: "Cặp P–P đẻ trứng", value: "35" },
        { icon: "🐸", en: "Q–Q pairs laying eggs", vi: "Cặp Q–Q đẻ trứng", value: "28" },
        { icon: "🚫", en: "P–Q pairs in the wild", vi: "Cặp P–Q ngoài tự nhiên", value: "0" },
        { icon: "🧪", en: "Adult P–Q hybrids", vi: "Ếch lai P–Q trưởng thành", value: "lay no eggs" }
      ],
      find: { icon: "❓", en: "Same species or different species?", vi: "Cùng loài hay khác loài?", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 250' font-family='sans-serif' font-size='13'>" +
        "<text x='140' y='22' text-anchor='middle' font-weight='700' fill='#333' data-vi='Đầm lầy: các cặp đẻ trứng'>In the marsh: pairs laying eggs</text>" +
        "<line x1='40' y1='200' x2='250' y2='200' stroke='#555' stroke-width='2'/>" +
        "<rect x='55' y='60' width='50' height='140' fill='#4caf50'/>" +
        "<rect x='125' y='88' width='50' height='112' fill='#a0703c'/>" +
        "<rect x='195' y='198' width='50' height='2' fill='#888'/>" +
        "<g font-weight='700' text-anchor='middle'><text x='80' y='52' fill='#2e7d32' data-vi='35'>35</text><text x='150' y='80' fill='#7a4e22' data-vi='28'>28</text><text x='220' y='190' fill='#c0392b' data-vi='0'>0</text></g>" +
        "<g text-anchor='middle' fill='#333'><text x='80' y='218' data-vi='P–P'>P–P</text><text x='150' y='218' data-vi='Q–Q'>Q–Q</text><text x='220' y='218' data-vi='P–Q'>P–Q</text></g>" +
        "<circle cx='60' cy='238' r='6' fill='#4caf50'/><text x='70' y='242' font-size='12' fill='#333' data-vi='P: lưng xanh'>P: green back</text>" +
        "<circle cx='170' cy='238' r='6' fill='#a0703c'/><text x='180' y='242' font-size='12' fill='#333' data-vi='Q: lưng nâu'>Q: brown back</text>" +
        "<rect x='285' y='30' width='260' height='200' rx='8' fill='#f3f0fa' stroke='#7e57c2' stroke-width='2'/>" +
        "<text x='415' y='52' text-anchor='middle' font-weight='700' fill='#4a2f8a' data-vi='Trong phòng thí nghiệm'>In the laboratory</text>" +
        "<ellipse cx='335' cy='85' rx='22' ry='14' fill='#4caf50'/><text x='335' y='89' text-anchor='middle' fill='#fff' font-weight='700' data-vi='P'>P</text>" +
        "<text x='415' y='90' text-anchor='middle' font-weight='700' fill='#333' data-vi='×'>×</text>" +
        "<ellipse cx='495' cy='85' rx='22' ry='14' fill='#a0703c'/><text x='495' y='89' text-anchor='middle' fill='#fff' font-weight='700' data-vi='Q'>Q</text>" +
        "<path d='M415 102 L415 120' stroke='#555' stroke-width='2'/>" +
        "<g fill='#dfe8d0' stroke='#888'><circle cx='400' cy='132' r='6'/><circle cx='415' cy='132' r='6'/><circle cx='430' cy='132' r='6'/></g>" +
        "<text x='445' y='136' font-size='12' fill='#333' data-vi='trứng nở'>eggs hatch</text>" +
        "<path d='M415 144 L415 160' stroke='#555' stroke-width='2'/>" +
        "<ellipse cx='415' cy='178' rx='22' ry='14' fill='#7a8f4a'/><text x='445' y='182' font-size='12' fill='#333' data-vi='ếch lai lớn lên'>hybrid grows up</text>" +
        "<g fill='#dfe8d0' stroke='#888'><circle cx='345' cy='210' r='6'/><circle cx='360' cy='210' r='6'/></g>" +
        "<path d='M335 200 L370 220 M370 200 L335 220' stroke='#c0392b' stroke-width='3'/>" +
        "<text x='382' y='214' font-size='12' fill='#c0392b' font-weight='700' data-vi='không đẻ được trứng'>cannot lay eggs</text>" +
        "</svg>"
    },
    "4.4": {
      caption: { en: "The leaf to name, and the leaf key: follow the questions from 1", vi: "Chiếc lá cần gọi tên và khóa lá cây: đi theo các câu hỏi từ câu 1" },
      known: [
        { icon: "🍃", en: "Leaf", vi: "Lá", value: "one blade" },
        { icon: "📏", en: "Length : width", vi: "Dài : rộng", value: "3 : 1" },
        { icon: "✋", en: "Surface", vi: "Mặt lá", value: "hairy, dull" }
      ],
      find: { icon: "❓", en: "Name of the plant", vi: "Tên cây", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 270' font-family='sans-serif' font-size='12'>" +
        "<text x='80' y='22' text-anchor='middle' font-weight='700' font-size='13' fill='#333' data-vi='Chiếc lá'>The leaf</text>" +
        "<path d='M80 40 C120 80 120 170 80 220 C40 170 40 80 80 40 Z' fill='#9cc47a' stroke='#5a7f3a' stroke-width='2'/>" +
        "<path d='M80 40 L80 240' stroke='#5a7f3a' stroke-width='2'/>" +
        "<g stroke='#5a7f3a' stroke-width='1'><path d='M66 90 l-4 -3 M94 90 l4 -3 M62 120 l-4 -3 M98 120 l4 -3 M62 150 l-4 -3 M98 150 l4 -3 M66 180 l-4 -3 M94 180 l4 -3'/></g>" +
        "<path d='M128 40 L128 220 M122 40 L134 40 M122 220 L134 220' stroke='#333'/>" +
        "<text x='136' y='134' fill='#333' data-vi='dài 3'>3 long</text>" +
        "<path d='M50 236 L110 236' stroke='#333'/><text x='116' y='240' fill='#333' data-vi='rộng 1'>1 wide</text>" +
        "<text x='18' y='262' fill='#5a7f3a' data-vi='có lông, không bóng'>hairy, dull</text>" +
        "<g fill='#fff8e1' stroke='#e0a800'><rect x='290' y='18' width='170' height='30' rx='6'/><rect x='190' y='86' width='150' height='30' rx='6'/><rect x='370' y='86' width='180' height='30' rx='6'/><rect x='370' y='164' width='180' height='30' rx='6'/></g>" +
        "<g fill='#333'><text x='375' y='38' text-anchor='middle' data-vi='1 Nhiều lá chét hay một phiến?'>1 Leaflets or one blade?</text>" +
        "<text x='265' y='106' text-anchor='middle' data-vi='2 Cụp lại khi chạm?'>2 Fold up when touched?</text>" +
        "<text x='460' y='106' text-anchor='middle' data-vi='3 Dài ít nhất gấp đôi rộng?'>3 At least 2 × as long?</text>" +
        "<text x='460' y='184' text-anchor='middle' data-vi='4 Bóng hay có lông, xỉn?'>4 Shiny or hairy, dull?</text></g>" +
        "<path d='M330 48 L270 86 M420 48 L460 86 M230 116 L215 150 M300 116 L315 150 M420 116 L400 150 M490 116 L470 164 M420 194 L410 225 M500 194 L510 225' stroke='#888' stroke-width='1.5' fill='none'/>" +
        "<g fill='#666' font-size='12'><text x='255' y='68' text-anchor='end' data-vi='a lá chét'>a leaflets</text><text x='452' y='68' data-vi='b một phiến'>b one blade</text></g>" +
        "<g font-weight='700' fill='#2e7d32' text-anchor='middle'><text x='205' y='166' data-vi='a cây trinh nữ'>a mimosa</text><text x='325' y='166' data-vi='b cây me'>b tamarind</text>" +
        "<text x='392' y='166' data-vi='b sen'>b lotus</text><text x='488' y='158' font-weight='400' fill='#666' data-vi='a → 4'>a → 4</text>" +
        "<text x='405' y='242' data-vi='a xoài'>a mango</text><text x='515' y='242' data-vi='b ổi'>b guava</text></g>" +
        "</svg>"
    },
    "4.5": {
      caption: { en: "Four fruits to tell apart; each key question splits a group into two", vi: "Bốn loại quả cần phân biệt; mỗi câu hỏi của khóa chia một nhóm thành hai" },
      known: [
        { icon: "🍎", en: "Fruits to identify", vi: "Số loại quả cần nhận biết", value: "4" },
        { icon: "🔀", en: "Answers to each question", vi: "Số câu trả lời mỗi câu hỏi", value: "2 (yes / no)" }
      ],
      find: { icon: "❓", en: "Smallest number of questions", vi: "Số câu hỏi ít nhất", value: "?" },
      svg: "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 560 240' font-family='sans-serif' font-size='13'>" +
        "<circle cx='75' cy='90' r='34' fill='#d63a3a'/>" +
        "<g stroke='#2e7d32' stroke-width='3'><path d='M75 52 l0 -10 M75 128 l0 10 M37 90 l-10 0 M113 90 l10 0 M48 63 l-7 -7 M102 117 l7 7 M102 63 l7 -7 M48 117 l-7 7 M60 55 l-4 -9 M90 125 l4 9 M90 55 l4 -9 M60 125 l-4 9'/></g>" +
        "<ellipse cx='210' cy='90' rx='34' ry='42' fill='#e84a8a'/>" +
        "<g fill='#6dbb3c'><path d='M190 60 l-12 -10 l18 2 Z'/><path d='M230 70 l14 -8 l-6 16 Z'/><path d='M185 105 l-14 2 l12 -12 Z'/><path d='M232 112 l14 6 l-16 2 Z'/><path d='M210 48 l0 -14 l8 14 Z'/></g>" +
        "<ellipse cx='345' cy='90' rx='30' ry='42' fill='#f2b632' transform='rotate(20 345 90)'/>" +
        "<circle cx='470' cy='100' r='16' fill='#c9a46a' stroke='#8a6a3a'/>" +
        "<g fill='#333' text-anchor='middle'><text x='75' y='162' font-weight='700' data-vi='chôm chôm'>rambutan</text><text x='210' y='162' font-weight='700' data-vi='thanh long'>dragon fruit</text>" +
        "<text x='345' y='162' font-weight='700' data-vi='xoài'>mango</text><text x='470' y='162' font-weight='700' data-vi='nhãn'>longan</text></g>" +
        "<g fill='#666' font-size='12' text-anchor='middle'><text x='75' y='178' data-vi='lông mềm'>soft hairs</text><text x='210' y='178' data-vi='vảy nhọn'>pointed scales</text>" +
        "<text x='345' y='178' data-vi='vỏ trơn, to'>smooth, large</text><text x='470' y='178' data-vi='vỏ trơn, nhỏ'>smooth, small</text></g>" +
        "<rect x='105' y='198' width='350' height='32' rx='8' fill='#eaf3fb' stroke='#5b7a99'/>" +
        "<text x='280' y='219' text-anchor='middle' fill='#333' data-vi='Mỗi câu hỏi: Có → nhóm 1 | Không → nhóm 2'>Each question: Yes → group 1 | No → group 2</text>" +
        "</svg>"
    }
  }
});
