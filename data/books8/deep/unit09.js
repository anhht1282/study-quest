// 🔎 Going deeper — Unit 9 Magnetism (Science 8). One entry per key idea of a lesson ("9.1:3" =
// idea 3 of lesson 9.1): how it works, an everyday example, a trap, a question, a moving picture. Format: MINDMAP_GUIDE.md "Going deeper"
(window.GAME_MMDEEP = window.GAME_MMDEEP || []).push({
  book: "s8", unit: 9, full: true,
  ideas: {
    // ───────────── 9.1 Magnetic fields ─────────────
    "9.1:0": {
      why: { en: "Being a metal is not enough. Only a few metals are **magnetic**: iron, steel, nickel and cobalt. Steel is mostly iron, which is why steel things are attracted too. Most other metals, and all plastics, wood and glass, are not attracted at all.",
             vi: "Là kim loại thôi thì chưa đủ. Chỉ một vài kim loại **có từ tính (magnetic)**: sắt, thép, nickel và cobalt. Thép chủ yếu là sắt, vì thế đồ bằng thép cũng bị hút. Phần lớn kim loại khác, cùng nhựa, gỗ và thủy tinh, hoàn toàn không bị hút." },
      eg: { en: "A fridge magnet sticks to the steel door of the fridge, but it falls off an aluminium window frame.",
            vi: "Nam châm dán tủ lạnh bám vào cánh tủ bằng thép, nhưng rơi khỏi khung cửa sổ bằng nhôm." },
      trap: { en: "\"Magnets attract all metals\" is wrong. A copper coin or an aluminium can is not attracted.",
              vi: "\"Nam châm hút mọi kim loại\" là sai. Đồng xu bằng đồng hay lon nhôm không bị hút." },
      ask: { q: { en: "You mix steel paperclips with brass drawing pins. How could you separate them quickly?", vi: "Em trộn lẫn ghim giấy bằng thép với đinh ghim bằng đồng thau. Làm sao tách chúng ra thật nhanh?" },
             a: { en: "Pass a magnet over the pile: the steel clips are attracted and lifted; the brass pins stay behind.", vi: "Rê nam châm qua đống ghim: ghim thép bị hút lên; đinh ghim đồng thau ở lại." } },
      anim: { kind: "sort", cap: { en: "Which things does a magnet attract?", vi: "Nam châm hút những vật nào?" },
        bins: [{ icon: "🧲", en: "Attracted", vi: "Bị hút" }, { icon: "🚫", en: "Not attracted", vi: "Không bị hút" }],
        items: [{ icon: "📎", en: "Steel paperclip", vi: "Ghim thép", bin: 0 }, { icon: "🔩", en: "Iron nail", vi: "Đinh sắt", bin: 0 },
          { icon: "🪙", en: "Nickel", vi: "Nickel", bin: 0 }, { icon: "🥫", en: "Aluminium can", vi: "Lon nhôm", bin: 1 },
          { icon: "🟠", en: "Copper wire", vi: "Dây đồng", bin: 1 }, { icon: "✏️", en: "Wooden pencil", vi: "Bút chì gỗ", bin: 1 }] }
    },
    "9.1:1": {
      why: { en: "A magnet always has two ends where its effect is strongest: the north pole and the south pole. You never get one without the other. The two poles are not the same, which is why it matters which ends of two magnets face each other.",
             vi: "Nam châm luôn có hai đầu nơi tác dụng của nó mạnh nhất: cực Bắc và cực Nam. Không bao giờ có cực này mà thiếu cực kia. Hai cực không giống nhau, vì vậy đầu nào của hai nam châm quay vào nhau là điều quan trọng." },
      eg: { en: "School bar magnets are often painted red at one end and blue or white at the other, or marked N and S.",
            vi: "Nam châm thẳng ở trường thường sơn đỏ một đầu, xanh hoặc trắng đầu kia, hoặc ghi chữ N và S." },
      trap: { en: "The colour paint is not what makes a pole. An unpainted magnet still has a north pole and a south pole.",
              vi: "Lớp sơn màu không tạo ra cực. Một nam châm không sơn vẫn có cực Bắc và cực Nam." },
      ask: { q: { en: "A magnet has no letters or paint on it. Does it still have poles?", vi: "Một nam châm không có chữ hay sơn. Nó có còn cực không?" },
             a: { en: "Yes. Every magnet has a north pole and a south pole, even if nobody has marked them.", vi: "Có. Mọi nam châm đều có cực Bắc và cực Nam, dù không ai đánh dấu." } }
    },
    "9.1:2": {
      why: { en: "A magnet can pull on things without touching them. The space around it where this pull can be noticed is its **magnetic field**. The field fades as you move away, so at some distance a paperclip is no longer pulled. The field is strongest near the poles.",
             vi: "Nam châm kéo được vật mà không cần chạm vào. Khoảng không gian quanh nó, nơi nhận ra được lực kéo này, là **từ trường (magnetic field)**. Từ trường yếu dần khi ra xa, nên tới một khoảng cách nào đó ghim không còn bị kéo. Từ trường mạnh nhất ở gần hai cực." },
      eg: { en: "Like the warmth around a cooking fire: strong close up, fainter further away, and you cannot see it, only feel what it does.",
            vi: "Giống hơi ấm quanh bếp lửa: gần thì mạnh, xa thì yếu, và em không nhìn thấy nó, chỉ cảm nhận được tác dụng của nó." },
      ask: { q: { en: "A paperclip lies 30 cm from a small magnet and does not move. Does that mean the magnet has no field?", vi: "Một chiếc ghim nằm cách nam châm nhỏ 30 cm và không dịch chuyển. Vậy nam châm không có từ trường à?" },
             a: { en: "No. The magnet has a field, but the clip is outside the area where the pull can be detected.", vi: "Không. Nam châm có từ trường, nhưng ghim nằm ngoài vùng phát hiện được lực hút." } }
    },
    "9.1:3": {
      why: { en: "You cannot see a field, so you look for what it does. A magnetic object may move towards the magnet. A **compass** is better: its needle is a tiny magnet that turns freely, so it swings round to line up with the field even where the pull is too weak to drag a paperclip.",
             vi: "Không nhìn thấy từ trường, nên ta tìm tác dụng của nó. Một vật có từ tính có thể dịch về phía nam châm. **La bàn (compass)** còn tốt hơn: kim của nó là một nam châm nhỏ quay tự do, nên nó quay theo từ trường ngay cả khi lực hút quá yếu để kéo một chiếc ghim." },
      eg: { en: "A phone compass app works inside the phone with a tiny sensor instead of a needle, but it still reads the magnetic field.",
            vi: "Ứng dụng la bàn trên điện thoại dùng một cảm biến nhỏ thay cho kim, nhưng vẫn đọc từ trường." },
      ask: { q: { en: "Why must a compass needle be free to turn?", vi: "Vì sao kim la bàn phải quay được tự do?" },
             a: { en: "So that the field can turn it into line; a stuck needle would not show the direction of the field.", vi: "Để từ trường xoay được nó cho thẳng hàng; kim bị kẹt thì không chỉ ra hướng của từ trường." } },
      anim: { kind: "chain", cap: { en: "How a compass shows a field it cannot see", vi: "La bàn cho thấy từ trường không nhìn thấy được thế nào" },
        items: [{ icon: "🧲", en: "Magnet's field", vi: "Từ trường nam châm" }, { icon: "🧭", en: "Free needle turns", vi: "Kim tự do quay" }, { icon: "➡️", en: "Points along field", vi: "Chỉ theo từ trường" }],
        arrows: [{ en: "acts on", vi: "tác dụng lên" }, { en: "lines up", vi: "thẳng hàng" }] }
    },
    "9.1:4": {
      why: { en: "**Field lines** are a drawing tool, not real strings in the air. The rules keep every drawing clear: lines join opposite poles, arrows go from N to S, and lines never touch or cross, because at any one point the field can only point one way.",
             vi: "**Đường sức từ (field lines)** là công cụ để vẽ, không phải sợi dây thật trong không khí. Các quy tắc giúp mọi hình vẽ rõ ràng: đường nối hai cực khác tên, mũi tên đi từ N sang S, và các đường không chạm hay cắt nhau, vì tại mỗi điểm từ trường chỉ hướng về một phía." },
      eg: { en: "Contour lines on a map are similar: you cannot see them on the hill, but they show its shape, and they never cross.",
            vi: "Đường đồng mức trên bản đồ cũng vậy: trên đồi không thấy chúng, nhưng chúng cho biết hình dạng đồi, và chúng không bao giờ cắt nhau." },
      trap: { en: "Arrows on field lines do not show something flowing. They show which way a compass needle's north end would point.",
              vi: "Mũi tên trên đường sức không chỉ thứ gì đang chảy. Nó cho biết đầu Bắc của kim la bàn sẽ chỉ về hướng nào." },
      ask: { q: { en: "Why would two crossing field lines make no sense?", vi: "Vì sao hai đường sức cắt nhau thì vô lí?" },
             a: { en: "At the crossing point the field would point two ways at once, but a compass there can only point one way.", vi: "Tại chỗ cắt, từ trường sẽ chỉ hai hướng cùng lúc, nhưng la bàn ở đó chỉ chỉ được một hướng." } }
    },
    "9.1:5": {
      why: { en: "The shape of the lines comes from where the poles are. A bar magnet has its poles at opposite ends, so the lines must loop all the way round its sides. A horseshoe magnet bends the poles close together, so most lines jump straight across the short gap.",
             vi: "Hình dạng các đường sức do vị trí hai cực quyết định. Nam châm thẳng có hai cực ở hai đầu xa nhau, nên đường sức phải vòng hết hai bên. Nam châm chữ U uốn hai cực lại gần nhau, nên phần lớn đường sức nhảy thẳng qua khe hẹp." },
      eg: { en: "A horseshoe magnet can pick up a heavy nail across both poles at once, where its field is packed into the small gap.",
            vi: "Nam châm chữ U nhấc được cái đinh nặng đặt ngang cả hai cực, nơi từ trường dồn vào khe hẹp." },
      ask: { q: { en: "Where between the arms of a horseshoe magnet are the lines nearly straight and parallel?", vi: "Ở chỗ nào giữa hai nhánh nam châm chữ U thì đường sức gần như thẳng và song song?" },
             a: { en: "In the gap between the two poles, going from the N pole across to the S pole.", vi: "Trong khe giữa hai cực, đi từ cực N sang cực S." } }
    },
    "9.1:6": {
      why: { en: "How close the lines are drawn shows how strong the field is. Near the poles we draw them packed tightly; far away they spread out. A stronger magnet gets more crowded lines, and its lines reach further out before they fade.",
             vi: "Đường sức vẽ sít hay thưa cho biết từ trường mạnh hay yếu. Gần hai cực ta vẽ chúng dày đặc; ở xa thì thưa ra. Nam châm mạnh hơn có đường sức dày hơn, và vươn ra xa hơn trước khi mờ đi." },
      eg: { en: "Like a crowd at a concert: people are packed close near the stage, where the music is loudest, and spread out at the back.",
            vi: "Giống đám đông ở buổi hòa nhạc: người chen sát nhau gần sân khấu, nơi nhạc to nhất, và thưa dần ở phía sau." },
      trap: { en: "Longer lines do not mean a stronger field. It is how close together they are that shows strength.",
              vi: "Đường dài hơn không có nghĩa từ trường mạnh hơn. Chính độ sít của các đường mới cho biết độ mạnh." },
      ask: { q: { en: "On a drawing, lines near point P are twice as crowded as near point Q. Where is the field stronger?", vi: "Trên hình vẽ, đường sức gần điểm P sít gấp đôi gần điểm Q. Từ trường ở đâu mạnh hơn?" },
             a: { en: "At P, because the lines there are closer together.", vi: "Ở P, vì đường sức ở đó sít nhau hơn." } }
    },
    "9.1:7": {
      why: { en: "A compass needle is itself a small magnet. In a field, its north end is pushed along the field line and its south end the other way, so it turns until it lies along the line. Move it, and it turns to follow the line at its new place.",
             vi: "Kim la bàn tự nó là một nam châm nhỏ. Trong từ trường, đầu Bắc bị đẩy theo đường sức, đầu Nam bị đẩy ngược lại, nên kim quay tới khi nằm dọc đường sức. Dời kim đi chỗ khác, nó lại quay theo đường sức ở chỗ mới." },
      eg: { en: "Put small compasses all round a bar magnet and together their needles trace the pattern of the field lines.",
            vi: "Đặt nhiều la bàn nhỏ quanh một nam châm thẳng, các kim cùng nhau vẽ ra hình đường sức." },
      trap: { en: "Near a magnet a compass does not point to the Earth's north. The magnet's field is much stronger there, so the needle follows it.",
              vi: "Gần nam châm, la bàn không chỉ về phương bắc của Trái Đất. Từ trường của nam châm ở đó mạnh hơn nhiều, nên kim chỉ theo nó." },
      ask: { q: { en: "You walk a compass all the way round a bar magnet. What does the needle do?", vi: "Em đưa la bàn đi một vòng quanh nam châm thẳng. Kim làm gì?" },
             a: { en: "It keeps turning, always lying along the field line at the spot where the compass is.", vi: "Nó liên tục quay, luôn nằm dọc đường sức tại chỗ la bàn đang đứng." } }
    },
    "9.1:8": {
      why: { en: "When two magnets are close, their fields meet. Facing opposite poles, the lines between them point the same way and join up, and the magnets pull together. Facing **like poles**, the lines in the middle point against each other, and the magnets push apart.",
             vi: "Khi hai nam châm ở gần, từ trường của chúng gặp nhau. Hai cực khác tên đối diện thì đường sức ở giữa cùng hướng và nối liền, hai nam châm kéo nhau lại. Hai **cực cùng tên (like poles)** đối diện thì đường sức ở giữa chỉ ngược nhau, hai nam châm đẩy nhau ra." },
      eg: { en: "Magnetic toy train carriages: one way round they click together, turn one carriage round and they push each other away.",
            vi: "Toa tàu đồ chơi có nam châm: quay một chiều thì dính vào nhau, xoay ngược một toa thì chúng đẩy nhau ra." },
      trap: { en: "Attraction alone does not prove both things are magnets – a magnet attracts plain iron too. Repulsion does prove it.",
              vi: "Chỉ hút nhau thì chưa chứng tỏ cả hai là nam châm – nam châm hút cả sắt thường. Đẩy nhau thì chứng tỏ được." },
      ask: { q: { en: "Bar X repels one end of a magnet. Bar Y only ever attracts. Which bar must be a magnet?", vi: "Thanh X đẩy một đầu của nam châm. Thanh Y chỉ luôn bị hút. Thanh nào chắc chắn là nam châm?" },
             a: { en: "Bar X: only two magnets can repel. Bar Y may just be iron.", vi: "Thanh X: chỉ hai nam châm mới đẩy nhau được. Thanh Y có thể chỉ là sắt." } },
      anim: { kind: "sort", cap: { en: "Which pairs of poles attract, and which repel?", vi: "Cặp cực nào hút, cặp nào đẩy?" },
        bins: [{ icon: "🤝", en: "Attract", vi: "Hút nhau" }, { icon: "↔️", en: "Repel", vi: "Đẩy nhau" }],
        items: [{ icon: "🔴", en: "N facing S", vi: "N đối diện S", bin: 0 }, { icon: "🔴", en: "N facing N", vi: "N đối diện N", bin: 1 },
          { icon: "🔵", en: "S facing S", vi: "S đối diện S", bin: 1 }, { icon: "🔵", en: "S facing N", vi: "S đối diện N", bin: 0 }] }
    },
    "9.1:9": {
      why: { en: "Each tiny bit of iron in the filings becomes a little magnet in the field, a bit like a tiny compass needle. Tapping the paper lets them jiggle and turn, so they settle along the field lines and the invisible pattern appears.",
             vi: "Mỗi hạt mạt sắt (iron filings) trở thành một nam châm nhỏ trong từ trường, giống như một kim la bàn tí hon. Gõ nhẹ tờ giấy giúp chúng rung và xoay, nên chúng nằm dọc theo đường sức và hình từ trường vô hình hiện ra." },
      eg: { en: "It is like scattering rice on a drum and tapping it: the grains shift until they settle into a pattern.",
            vi: "Giống như rải gạo lên mặt trống rồi gõ nhẹ: hạt gạo dịch chuyển tới khi xếp thành một hình." },
      trap: { en: "The paper is there for a reason: filings that touch the magnet stick to it and are very hard to get off.",
              vi: "Tờ giấy có lý do của nó: mạt sắt chạm vào nam châm sẽ dính chặt và rất khó gỡ ra." },
      anim: { kind: "chain", cap: { en: "Making the field pattern appear", vi: "Làm hiện ra hình từ trường" },
        items: [{ icon: "🧲", en: "Magnet under paper", vi: "Nam châm dưới giấy" }, { icon: "✨", en: "Sprinkle filings", vi: "Rắc mạt sắt" },
          { icon: "👆", en: "Tap gently", vi: "Gõ nhẹ" }, { icon: "〰️", en: "Pattern appears", vi: "Hình hiện ra" }] }
    },
    "9.1:10": {
      why: { en: "Measuring d turns 'how far does the field reach' into a number. Sliding the clip very slowly matters: you want the exact moment it starts to move. Doing it three times and finding the mean makes one odd reading matter less.",
             vi: "Đo d biến câu hỏi 'từ trường vươn xa tới đâu' thành một con số. Đẩy ghim thật chậm là quan trọng: cần bắt đúng lúc nó bắt đầu dịch chuyển. Đo ba lần rồi lấy trung bình giúp một lần đo lệch ít ảnh hưởng hơn." },
      eg: { en: "Like timing a race three times with a stopwatch: one slow press of the button will not spoil the mean as much.",
            vi: "Giống bấm giờ một cuộc chạy ba lần bằng đồng hồ: một lần bấm chậm sẽ không làm hỏng kết quả trung bình nhiều." },
      ask: { q: { en: "Why should the same paperclip be used for every reading?", vi: "Vì sao phải dùng cùng một chiếc ghim cho mọi lần đo?" },
             a: { en: "So the only thing that changes is the pole or magnet being tested; a different clip could be pulled differently.", vi: "Để thứ duy nhất thay đổi là cực hay nam châm đang thử; ghim khác có thể bị hút khác đi." } },
      anim: { kind: "chain", cap: { en: "One reading of d, step by step", vi: "Một lần đo d, từng bước" },
        items: [{ icon: "📎", en: "Slide clip slowly", vi: "Đẩy ghim thật chậm" }, { icon: "⚡", en: "Clip jumps", vi: "Ghim bật về" },
          { icon: "📏", en: "Read d on ruler", vi: "Đọc d trên thước" }, { icon: "🔁", en: "Repeat 3 times", vi: "Lặp lại 3 lần" }] }
    },

    // ───────────── 9.2 The Earth as a giant magnet ─────────────
    "9.2:0": {
      why: { en: "Lodestone is a rock that is already a magnet when it is dug up. Nobody magnetised it: it is **naturally occurring**. That is why people noticed magnetism thousands of years ago, long before anyone could make magnets.",
             vi: "Đá nam châm (lodestone) là loại đá đã là nam châm ngay khi được đào lên. Không ai làm nó nhiễm từ: nó **có sẵn trong tự nhiên (naturally occurring)**. Vì thế con người biết tới từ tính từ hàng nghìn năm trước, rất lâu trước khi ai đó làm ra được nam châm." },
      eg: { en: "The story says the iron nails in a shepherd's shoes stuck to the rock he walked on.",
            vi: "Chuyện kể rằng đinh sắt trên giày của một người chăn cừu dính vào tảng đá ông bước lên." },
      ask: { q: { en: "Is a fridge magnet naturally occurring? Why?", vi: "Nam châm dán tủ lạnh có sẵn trong tự nhiên không? Vì sao?" },
             a: { en: "No. It was made by people, by magnetising a magnetic material in a factory.", vi: "Không. Nó do con người làm ra, bằng cách cho vật liệu có từ tính nhiễm từ trong nhà máy." } }
    },
    "9.2:1": {
      why: { en: "A magnet that can turn freely lines up with the Earth's magnetic field. Floating a lodestone needle on water lets it turn with almost nothing stopping it, so it always settles the same way: one end north, the other south. That steady direction is what makes a compass.",
             vi: "Nam châm quay tự do sẽ thẳng hàng theo từ trường Trái Đất. Thả nổi kim đá nam châm trên nước giúp nó quay gần như không bị cản, nên nó luôn dừng cùng một hướng: một đầu bắc, đầu kia nam. Hướng không đổi đó chính là điều làm nên la bàn." },
      eg: { en: "The early compass was a lodestone spoon on a smooth base: the handle swung round to point south.",
            vi: "La bàn xưa là chiếc thìa đá nam châm trên đế nhẵn: cán thìa xoay về hướng nam." },
      trap: { en: "The needle is not pulled towards the north and does not slide there. It only turns to line up.",
              vi: "Kim không bị kéo trôi về phương bắc. Nó chỉ xoay cho thẳng hàng." },
      anim: { kind: "chain", cap: { en: "From a magnetic rock to the first compass", vi: "Từ hòn đá có từ tính tới chiếc la bàn đầu tiên" },
        items: [{ icon: "🪨", en: "Lodestone", vi: "Đá nam châm" }, { icon: "🪡", en: "Small needle", vi: "Kim nhỏ" },
          { icon: "💧", en: "Floats on water", vi: "Nổi trên nước" }, { icon: "🧭", en: "Turns to N–S", vi: "Quay về Bắc – Nam" }] }
    },
    "9.2:2": {
      why: { en: "A compass lines up with the Earth's magnetic field, and that field's pole is not at the spin axis. So the needle points to **magnetic north**, a little away from **geographic north**. The gap is small in many places but matters for long journeys.",
             vi: "La bàn thẳng hàng theo từ trường Trái Đất, mà cực của từ trường không nằm ở trục quay. Vì thế kim chỉ về **cực Bắc từ (magnetic north)**, lệch một chút so với **cực Bắc địa lí (geographic north)**. Ở nhiều nơi khoảng lệch nhỏ, nhưng quan trọng với những chuyến đi dài." },
      eg: { en: "Map makers print a small note on maps showing how far magnetic north is from true north in that area.",
            vi: "Người làm bản đồ in một ghi chú nhỏ cho biết bắc từ lệch bao nhiêu so với bắc thật ở vùng đó." },
      ask: { q: { en: "An explorer walks exactly where her compass points. Will she reach the geographic North Pole?", vi: "Một nhà thám hiểm đi đúng theo hướng la bàn chỉ. Cô ấy có tới cực Bắc địa lí không?" },
             a: { en: "No, she will reach magnetic north, which is a different place.", vi: "Không, cô ấy sẽ tới bắc từ, một nơi khác." } }
    },
    "9.2:3": {
      why: { en: "Out at sea or in a desert there may be no landmarks. A compass always gives the same direction, so you can hold a steady course and **navigate**. It needs no power or signal, which is why ships and planes still carry one beside satnav.",
             vi: "Ngoài biển hay giữa sa mạc có thể không có mốc nào. La bàn luôn cho cùng một hướng, nên em giữ được hướng đi và **định hướng (navigate)**. Nó không cần điện hay sóng, vì thế tàu và máy bay vẫn mang la bàn bên cạnh satnav." },
      eg: { en: "A fishing boat leaving Phan Thiết at night can steer by compass even when clouds hide the stars.",
            vi: "Thuyền đánh cá rời Phan Thiết ban đêm vẫn lái theo la bàn được, kể cả khi mây che hết sao." },
      trap: { en: "Satnav does not use the Earth's magnetic field. If the satnav fails, the magnetic compass still works.",
              vi: "Satnav không dùng từ trường Trái Đất. Nếu satnav hỏng, la bàn từ vẫn hoạt động." },
      ask: { q: { en: "Why does a ship keep a magnetic compass even though it has satnav?", vi: "Vì sao tàu vẫn giữ la bàn từ dù đã có satnav?" },
             a: { en: "As a back-up: the compass works without power or signals, using only the Earth's field.", vi: "Để dự phòng: la bàn hoạt động không cần điện hay tín hiệu, chỉ nhờ từ trường Trái Đất." } },
      anim: { kind: "gauge", cap: { en: "Compass directions as angles from north", vi: "Các hướng trên la bàn là góc tính từ hướng bắc" },
        min: 0, max: 360, unit: "°",
        stops: [{ icon: "⬆️", en: "North", vi: "Bắc", at: 0 }, { icon: "➡️", en: "East", vi: "Đông", at: 90 },
          { icon: "⬇️", en: "South", vi: "Nam", at: 180 }, { icon: "⬅️", en: "West", vi: "Tây", at: 270 }] }
    },
    "9.2:4": {
      why: { en: "The Earth's field is everywhere on the planet, day and night, in any weather. Some animals can sense it, so they can keep a direction on very long journeys, even over open sea where there is nothing else to follow.",
             vi: "Từ trường Trái Đất có ở khắp hành tinh, cả ngày lẫn đêm, mọi thời tiết. Một số loài động vật cảm nhận được nó, nên chúng giữ được hướng trong những chuyến đi rất dài, kể cả trên biển khơi không có gì khác để dựa vào." },
      eg: { en: "Birds that fly thousands of kilometres each year use the field to find their way.",
            vi: "Những loài chim bay hàng nghìn kilômét mỗi năm dùng từ trường để tìm đường." },
      ask: { q: { en: "Why is the Earth's field more useful to a bird at night than the Sun?", vi: "Vì sao ban đêm từ trường Trái Đất hữu ích với chim hơn Mặt Trời?" },
             a: { en: "The field is there all the time, but the Sun cannot be seen at night.", vi: "Từ trường lúc nào cũng có, còn Mặt Trời thì ban đêm không thấy." } }
    },
    "9.2:5": {
      why: { en: "A compass needle's north end is attracted to a south pole, because opposite poles attract. It points to the Arctic, so the magnetic pole up there must really be a south pole. Field lines run from N to S, so around the Earth they point northwards.",
             vi: "Đầu Bắc của kim la bàn bị hút về một cực Nam, vì cực khác tên hút nhau. Nó chỉ về Bắc Cực, nên cực từ ở đó thực ra phải là cực Nam. Đường sức đi từ N sang S, nên quanh Trái Đất chúng hướng về phía bắc." },
      eg: { en: "Picture a huge bar magnet inside the Earth, with its S end under the Arctic and its N end under Antarctica.",
            vi: "Hãy tưởng tượng một nam châm thẳng khổng lồ trong lòng Trái Đất, đầu S nằm dưới Bắc Cực, đầu N dưới Nam Cực." },
      trap: { en: "'Magnetic north' is a name for the place, not for the kind of pole. The pole there is a magnetic south pole.",
              vi: "'Bắc từ' là tên của nơi đó, không phải loại cực. Cực từ ở đó là một cực Nam từ." },
      ask: { q: { en: "Which pole of a compass needle points to the Arctic, and why?", vi: "Đầu nào của kim la bàn chỉ về Bắc Cực, và vì sao?" },
             a: { en: "Its north pole, because it is attracted to the magnetic south pole that lies there.", vi: "Đầu Bắc, vì nó bị hút về cực Nam từ nằm ở đó." } }
    },
    "9.2:6": {
      why: { en: "The geographic poles are fixed by how the Earth spins: they are where the spin axis comes out. The magnetic poles are set by the field from the core. These are two different things, so the poles are near each other but not in the same place.",
             vi: "Cực địa lí do cách Trái Đất quay quyết định: đó là nơi trục quay (spin axis) đi ra. Cực từ do từ trường từ lõi tạo nên. Đây là hai thứ khác nhau, nên các cực ở gần nhau nhưng không trùng chỗ." },
      eg: { en: "A spinning top turns around an imaginary line through its middle – that is its axis, like the Earth's.",
            vi: "Con quay xoay quanh một đường tưởng tượng đi qua giữa nó – đó là trục của nó, giống trục Trái Đất." },
      ask: { q: { en: "Which of the two north poles stays in the same place: geographic or magnetic?", vi: "Trong hai cực bắc, cực nào ở yên một chỗ: địa lí hay từ?" },
             a: { en: "Geographic north, at the spin axis. Magnetic north moves slowly.", vi: "Cực Bắc địa lí, nằm ở trục quay. Bắc từ thì dịch chuyển chậm." } }
    },
    "9.2:7": {
      why: { en: "Tiny particles stream out from the Sun. The Earth's field steers many of them towards the poles, where the field is stronger. When they hit the air high up, the sky glows with moving curtains of light.",
             vi: "Những hạt rất nhỏ liên tục bay ra từ Mặt Trời. Từ trường Trái Đất lái nhiều hạt về phía hai cực, nơi từ trường mạnh hơn. Khi chúng va vào không khí trên cao, bầu trời phát sáng thành những dải sáng chuyển động." },
      eg: { en: "People travel to the far north of Norway or Canada in winter to watch green lights dance across the night sky.",
            vi: "Người ta tới miền cực bắc Na Uy hay Canada vào mùa đông để xem những dải sáng xanh lục nhảy múa trên trời đêm." },
      ask: { q: { en: "Why are these lights seen near the poles and not over Việt Nam?", vi: "Vì sao những dải sáng này thấy được gần hai cực mà không thấy ở Việt Nam?" },
             a: { en: "The particles are led into the stronger field near the poles, so that is where the sky glows.", vi: "Các hạt được dẫn vào vùng từ trường mạnh hơn gần hai cực, nên bầu trời phát sáng ở đó." } },
      anim: { kind: "chain", cap: { en: "How lights appear in the polar sky", vi: "Ánh sáng xuất hiện trên bầu trời vùng cực thế nào" },
        items: [{ icon: "☀️", en: "Particles from Sun", vi: "Hạt từ Mặt Trời" }, { icon: "🧲", en: "Field near poles", vi: "Từ trường gần cực" }, { icon: "🌌", en: "Sky glows", vi: "Bầu trời phát sáng" }],
        arrows: [{ en: "are steered by", vi: "được lái bởi" }, { en: "makes", vi: "làm" }] }
    },
    "9.2:8": {
      why: { en: "Rock loses its magnetism when it gets very hot, and deep inside the Earth it is extremely hot. So the field cannot come from magnetic rock. The core is mostly iron with some nickel, and its heat is thought to keep the core making the field.",
             vi: "Đá mất từ tính khi bị nung rất nóng, mà sâu trong lòng Trái Đất thì cực kì nóng. Vậy từ trường không thể đến từ đá có từ tính. Lõi chủ yếu là sắt và có ít nickel; nhiệt của lõi được cho là giúp lõi liên tục tạo ra từ trường." },
      trap: { en: "The core is not a giant solid bar magnet. The bar magnet is only a picture of the shape of the field.",
              vi: "Lõi không phải một thanh nam châm đặc khổng lồ. Nam châm thẳng chỉ là hình ảnh mô tả hình dạng từ trường." },
      ask: { q: { en: "Why did scientists give up the idea that the Earth's field comes from magnetic rocks?", vi: "Vì sao các nhà khoa học bỏ ý tưởng từ trường Trái Đất đến từ đá có từ tính?" },
             a: { en: "Deep inside the Earth it is so hot that rock would lose its magnetism.", vi: "Sâu trong lòng đất nóng tới mức đá sẽ mất từ tính." } },
      anim: { kind: "zoom", cap: { en: "Travel into the Earth to where its field is made", vi: "Đi vào lòng Trái Đất, tới nơi tạo ra từ trường" },
        levels: [{ icon: "🌍", en: "Earth", vi: "Trái Đất" }, { icon: "🔥", en: "Hot inside", vi: "Lòng đất nóng" }, { icon: "🟠", en: "Core", vi: "Lõi" }, { icon: "⚙️", en: "Iron and nickel", vi: "Sắt và nickel" }] }
    },
    "9.2:9": {
      why: { en: "The field is made by moving material in the liquid outer core, and that movement changes slowly. So the magnetic poles drift, about 60 km a year for magnetic north, and every so often the field flips completely.",
             vi: "Từ trường do vật chất chuyển động trong lõi ngoài lỏng tạo ra, và chuyển động đó thay đổi chậm. Vì thế cực từ trôi dần – bắc từ khoảng 60 km mỗi năm – và thỉnh thoảng từ trường đảo chiều hoàn toàn." },
      eg: { en: "Runway numbers are angles from magnetic north divided by 10, so a runway at 230° is number 23. As north drifts, some get repainted.",
            vi: "Số đường băng là góc so với bắc từ chia cho 10, nên đường băng 230° mang số 23. Bắc từ trôi dần nên đôi khi phải sơn lại số." },
      ask: { q: { en: "Magnetic north moves about 60 km a year. Roughly how far is that in 10 years?", vi: "Bắc từ dịch khoảng 60 km mỗi năm. Trong 10 năm là khoảng bao xa?" },
             a: { en: "About 60 × 10 = 600 km.", vi: "Khoảng 60 × 10 = 600 km." } }
    },
    "9.2:10": {
      why: { en: "A bar magnet hung so it can turn freely is a big compass. The paper cradle keeps it level, and keeping other magnets and iron away makes sure only the Earth's field turns it. Testing a second spot checks the result is not caused by something nearby.",
             vi: "Nam châm thẳng treo để quay tự do là một chiếc la bàn lớn. Giá giấy giữ nó nằm ngang; để xa nam châm khác và đồ sắt giúp chỉ có từ trường Trái Đất làm nó quay. Thử ở chỗ thứ hai giúp kiểm tra kết quả không phải do vật gì gần đó gây ra." },
      eg: { en: "A steel desk leg or a phone speaker close by could pull the magnet round and spoil the reading.",
            vi: "Một chân bàn bằng thép hay chiếc loa điện thoại ở gần có thể kéo nam châm lệch đi và làm hỏng kết quả." },
      trap: { en: "A wooden clamp stand is used on purpose: a steel stand is magnetic and could affect the magnet.",
              vi: "Giá kẹp bằng gỗ được chọn có chủ ý: giá thép có từ tính và có thể ảnh hưởng tới nam châm." }
    },
    "9.2:11": {
      why: { en: "Stroking a steel needle many times, always the same way with the same pole, magnetises it. Floating it on cork lets it turn almost freely, so it becomes a simple compass. The bowl must not be magnetic, or it would pull the needle.",
             vi: "Vuốt một chiếc kim thép nhiều lần, luôn cùng một chiều và cùng một cực, làm nó nhiễm từ. Thả nó trên miếng nút bần nổi giúp nó quay gần như tự do, nên nó thành một la bàn đơn giản. Bát phải không có từ tính, nếu không bát sẽ kéo kim." },
      eg: { en: "Stuck without a compass? A sewing needle, a magnet and a leaf on a puddle can make an emergency one.",
            vi: "Lạc đường mà không có la bàn? Một cây kim khâu, một nam châm và chiếc lá trên vũng nước có thể làm được một chiếc la bàn khẩn cấp." },
      trap: { en: "Rubbing back and forth does not work well. Stroke in one direction only and lift the magnet away between strokes.",
              vi: "Chà tới chà lui không hiệu quả. Chỉ vuốt theo một chiều và nhấc nam châm ra xa giữa các lần vuốt." },
      anim: { kind: "chain", cap: { en: "Making a floating compass", vi: "Làm la bàn nổi" },
        items: [{ icon: "🪡", en: "Steel needle", vi: "Kim thép" }, { icon: "🧲", en: "Stroke one way", vi: "Vuốt một chiều" },
          { icon: "🪵", en: "Lay on floating cork", vi: "Đặt lên nút bần nổi" }, { icon: "🧭", en: "Settles N–S", vi: "Dừng theo Bắc – Nam" }] }
    },

    // ───────────── 9.3 Electromagnets ─────────────
    "9.3:0": {
      why: { en: "Iron, nickel and cobalt are the magnetic metals. Steel is a mixture that is mostly iron, so it is magnetic too, and because steel is used everywhere it is the magnetic material you meet most often.",
             vi: "Sắt, nickel và cobalt là các kim loại có từ tính. Thép là hỗn hợp chứa phần lớn là sắt, nên cũng có từ tính, và vì thép được dùng ở khắp nơi nên đó là vật liệu có từ tính em gặp nhiều nhất." },
      eg: { en: "Food cans are often made of steel: that is why a magnet sticks to a can of condensed milk.",
            vi: "Vỏ hộp thực phẩm thường làm bằng thép: vì thế nam châm dính được vào hộp sữa đặc." },
      trap: { en: "Stainless steel kitchen sinks often do not attract a magnet well. Not every steel behaves the same.",
              vi: "Bồn rửa bằng thép không gỉ thường hút nam châm rất yếu. Không phải loại thép nào cũng giống nhau." },
      ask: { q: { en: "Why is steel magnetic even though it is not a pure metal?", vi: "Vì sao thép có từ tính dù không phải kim loại nguyên chất?" },
             a: { en: "Because steel is mostly iron, and iron is magnetic.", vi: "Vì thép chủ yếu là sắt, mà sắt có từ tính." } }
    },
    "9.3:1": {
      why: { en: "A magnetic material can be turned into a magnet. Inside it, the material behaves as if it were made of countless tiny magnets. Normally they point every which way and cancel out; when the material is **magnetised**, many of them line up and their effects add together.",
             vi: "Vật liệu có từ tính có thể biến thành nam châm. Bên trong, vật liệu như được làm từ vô số nam châm tí hon. Bình thường chúng chỉ lung tung và triệt tiêu nhau; khi vật liệu bị **nhiễm từ (magnetised)**, nhiều nam châm tí hon xếp thẳng hàng và tác dụng của chúng cộng lại." },
      eg: { en: "A steel screwdriver stroked with a magnet starts picking up small screws on its own.",
            vi: "Tua vít thép được vuốt bằng nam châm sẽ tự hút được những con ốc nhỏ." },
      ask: { q: { en: "Can a copper wire be magnetised by stroking it with a magnet?", vi: "Có thể làm dây đồng nhiễm từ bằng cách vuốt nam châm không?" },
             a: { en: "No. Copper is not a magnetic material, so it cannot be turned into a magnet.", vi: "Không. Đồng không phải vật liệu có từ tính, nên không biến thành nam châm được." } },
      anim: { kind: "chain", cap: { en: "From a plain iron bar to a magnet", vi: "Từ thanh sắt thường thành nam châm" },
        items: [{ icon: "🔩", en: "Magnetic material", vi: "Vật liệu có từ tính" }, { icon: "🪄", en: "Magnetised", vi: "Nhiễm từ" }, { icon: "🧲", en: "Now a magnet", vi: "Thành nam châm" }] }
    },
    "9.3:2": {
      why: { en: "A **permanent magnet** keeps its field all the time. That is handy for a fridge door, but there is no off switch: you cannot make it let go of something just by deciding to. For that you need a magnet you can turn off.",
             vi: "**Nam châm vĩnh cửu (permanent magnet)** luôn giữ từ trường. Điều đó tiện cho cánh tủ lạnh, nhưng nó không có công tắc: em không thể bảo nó thả vật ra theo ý muốn. Muốn vậy, cần một nam châm tắt được." },
      eg: { en: "Magnetic letters on a whiteboard stay stuck for years: their field never switches off.",
            vi: "Chữ cái nam châm trên bảng trắng dính suốt nhiều năm: từ trường của chúng không bao giờ tắt." },
      trap: { en: "'Permanent' does not mean it can never weaken. It means its field is always on – you cannot switch it off.",
              vi: "'Vĩnh cửu' không có nghĩa là không bao giờ yếu đi. Nó nghĩa là từ trường luôn bật – không tắt được." },
      ask: { q: { en: "A crane lifts a steel car with a permanent magnet. What problem will the crane driver have?", vi: "Cần cẩu nhấc một chiếc xe thép bằng nam châm vĩnh cửu. Người lái cẩu sẽ gặp rắc rối gì?" },
             a: { en: "The car cannot be dropped where it is wanted, because the magnet's field cannot be switched off.", vi: "Không thả được xe xuống chỗ cần, vì không tắt được từ trường của nam châm." } }
    },
    "9.3:3": {
      why: { en: "An electric current in a wire makes a magnetic field around the wire. Wind the wire into a coil round a magnetic core and the field magnetises the core, making a much stronger **electromagnet**. Stop the current and the field goes too.",
             vi: "Dòng điện trong dây dẫn tạo ra từ trường quanh dây. Quấn dây thành cuộn quanh một lõi có từ tính thì từ trường làm lõi nhiễm từ, tạo ra một **nam châm điện (electromagnet)** mạnh hơn nhiều. Ngắt dòng điện thì từ trường cũng mất." },
      eg: { en: "The locks on many building doors are electromagnets: switched on, the door holds shut; switched off, it opens.",
            vi: "Khóa từ ở nhiều tòa nhà là nam châm điện: bật điện thì cửa giữ chặt; ngắt điện thì cửa mở." },
      ask: { q: { en: "What is the big difference between an electromagnet and a permanent magnet?", vi: "Khác biệt lớn giữa nam châm điện và nam châm vĩnh cửu là gì?" },
             a: { en: "An electromagnet can be switched on and off with the current; a permanent magnet is always on.", vi: "Nam châm điện bật tắt được theo dòng điện; nam châm vĩnh cửu thì luôn bật." } }
    },
    "9.3:4": {
      why: { en: "The **coil** carries the current and makes the field; the iron **core** inside becomes magnetised and makes the field much stronger. When the current stops, an iron core loses almost all its magnetism, so the electromagnet lets go.",
             vi: "**Cuộn dây (coil)** mang dòng điện và tạo ra từ trường; **lõi (core)** sắt bên trong bị nhiễm từ và làm từ trường mạnh lên nhiều. Khi dòng điện ngừng, lõi sắt mất gần hết từ tính, nên nam châm điện thả vật ra." },
      eg: { en: "A big iron nail wound with wire and joined to one cell will pick up a few paperclips.",
            vi: "Một chiếc đinh sắt lớn quấn dây và nối với một pin sẽ hút được vài chiếc ghim." },
      trap: { en: "The core is not what carries the current. The current flows only in the wire; the core just gets magnetised.",
              vi: "Lõi không phải thứ mang dòng điện. Dòng điện chỉ chạy trong dây; lõi chỉ bị nhiễm từ." },
      anim: { kind: "circuit", cells: 1, lamps: 0, sw: "auto", part: { icon: "🧲", en: "Coil on iron core", vi: "Cuộn dây, lõi sắt" },
        cap: { en: "Switch closed: current flows in the coil and the core becomes a magnet", vi: "Đóng công tắc: dòng điện chạy trong cuộn dây và lõi thành nam châm" } }
    },
    "9.3:5": {
      why: { en: "An electromagnet's field has the same shape as a bar magnet's, with a north pole at one end and a south pole at the other. So the same tests work: a compass needle's north end points to the south pole, and a known pole is repelled by a like pole.",
             vi: "Từ trường của nam châm điện có hình giống của nam châm thẳng, một đầu cực Bắc, một đầu cực Nam. Vì vậy dùng được cùng các cách thử: đầu Bắc của kim la bàn chỉ vào cực Nam, và một cực đã biết bị cực cùng tên đẩy." },
      eg: { en: "Hold a magnet's N pole near one end of a switched-on coil: if they push apart, that end is also N.",
            vi: "Đưa cực N của nam châm lại gần một đầu cuộn dây đang có điện: nếu chúng đẩy nhau, đầu đó cũng là N." },
      ask: { q: { en: "The S pole of a bar magnet is attracted to end A of an electromagnet. Is that enough to say end A is N?", vi: "Cực S của nam châm thẳng bị hút về đầu A của nam châm điện. Như vậy đủ để nói đầu A là N chưa?" },
             a: { en: "Not quite: attraction also happens with plain iron. Check that the N pole of the bar magnet is repelled by end A.", vi: "Chưa hẳn: sắt thường cũng bị hút. Hãy kiểm tra xem cực N của nam châm thẳng có bị đầu A đẩy không." } }
    },
    "9.3:6": {
      why: { en: "Which end is north depends on which way the current goes round the coil. Wind the coil the other way, or swap the connections to the cell, and the current goes round the other way, so the poles swap. Doing both swaps them back.",
             vi: "Đầu nào là cực Bắc phụ thuộc vào chiều dòng điện chạy vòng quanh cuộn dây. Quấn cuộn dây theo chiều ngược lại, hoặc đảo hai đầu nối vào pin, thì dòng điện chạy vòng ngược lại, nên hai cực đổi chỗ. Làm cả hai thì cực trở lại như cũ." },
      eg: { en: "It is like a ceiling fan: turn the switch the other way and the same fan spins the other way.",
            vi: "Giống quạt trần: gạt công tắc chiều ngược lại thì cùng cái quạt quay ngược chiều." },
      trap: { en: "Reversing the current does not make the electromagnet weaker; it is just as strong, with the poles swapped.",
              vi: "Đảo chiều dòng điện không làm nam châm điện yếu đi; nó vẫn mạnh như vậy, chỉ đổi chỗ hai cực." },
      ask: { q: { en: "You swap the cell round and also rewind the coil the other way. What happens to the poles?", vi: "Em đảo pin và quấn lại cuộn dây theo chiều ngược. Hai cực thế nào?" },
             a: { en: "They end up the same as at the start: the two swaps cancel out.", vi: "Chúng trở về như lúc đầu: hai lần đảo triệt tiêu nhau." } }
    },
    "9.3:7": {
      why: { en: "Electromagnets are chosen when something must hold, then let go at the right moment. A fire door held by an electromagnet is wired to the alarm: when the alarm sounds, the current is cut and the door swings shut to slow the fire.",
             vi: "Người ta chọn nam châm điện khi cần giữ chặt rồi thả ra đúng lúc. Cửa chống cháy được giữ bằng nam châm điện nối với chuông báo cháy: khi chuông kêu, dòng điện bị ngắt và cửa tự đóng lại để làm chậm đám cháy." },
      eg: { en: "In a hospital, an MRI scanner uses huge electromagnets to make pictures of the inside of the body.",
            vi: "Trong bệnh viện, máy MRI dùng nam châm điện cực lớn để chụp hình bên trong cơ thể." },
      ask: { q: { en: "Why is a permanent magnet no good for holding a fire door open?", vi: "Vì sao nam châm vĩnh cửu không dùng được để giữ cửa chống cháy mở?" },
             a: { en: "It could not be switched off, so the door would stay open during a fire.", vi: "Nó không tắt được, nên cửa sẽ vẫn mở khi có cháy." } },
      anim: { kind: "chain", cap: { en: "What happens to a fire door when the alarm sounds", vi: "Điều gì xảy ra với cửa chống cháy khi chuông báo cháy kêu" },
        items: [{ icon: "🚨", en: "Alarm sounds", vi: "Chuông báo cháy kêu" }, { icon: "🔌", en: "Current cut", vi: "Ngắt dòng điện" },
          { icon: "🧲", en: "Magnet off", vi: "Nam châm tắt" }, { icon: "🚪", en: "Door closes", vi: "Cửa đóng lại" }] }
    },
    "9.3:8": {
      why: { en: "In a scrap yard the metals are all mixed up. A big electromagnet on a crane picks up only iron and steel. It carries them to a new pile and is switched off to drop them. Copper, aluminium and zinc are left behind to be collected separately.",
             vi: "Ở bãi phế liệu kim loại lẫn lộn với nhau. Nam châm điện lớn trên cần cẩu chỉ nhấc sắt và thép. Nó mang chúng sang đống mới rồi tắt điện để thả xuống. Đồng, nhôm và kẽm ở lại để thu gom riêng." },
      eg: { en: "Recycling plants use the same trick to pull steel cans out of a stream of aluminium cans.",
            vi: "Nhà máy tái chế cũng dùng cách đó để tách lon thép ra khỏi dòng lon nhôm." },
      trap: { en: "The magnet does not lift 'all heavy metal'. A big copper pipe stays on the ground however heavy it is.",
              vi: "Nam châm không nhấc 'mọi kim loại nặng'. Ống đồng to cũng nằm yên dưới đất dù nặng bao nhiêu." },
      ask: { q: { en: "How does the crane put the iron down where it is wanted?", vi: "Cần cẩu thả sắt xuống đúng chỗ cần bằng cách nào?" },
             a: { en: "The driver switches off the current; the electromagnet loses its magnetism and drops the iron.", vi: "Người lái ngắt dòng điện; nam châm điện mất từ tính và thả sắt xuống." } },
      anim: { kind: "sort", cap: { en: "What the scrap-yard electromagnet lifts", vi: "Nam châm điện ở bãi phế liệu nhấc những gì" },
        bins: [{ icon: "🧲", en: "Lifted", vi: "Được nhấc lên" }, { icon: "⬇️", en: "Left behind", vi: "Ở lại" }],
        items: [{ icon: "🚗", en: "Steel car body", vi: "Thân xe bằng thép" }, { icon: "🔩", en: "Iron bolts", vi: "Bu lông sắt" }, { icon: "🟠", en: "Copper pipe", vi: "Ống đồng" },
          { icon: "🥫", en: "Aluminium cans", vi: "Lon nhôm" }, { icon: "🔘", en: "Zinc sheet", vi: "Tấm kẽm" }, { icon: "🛢️", en: "Steel drum", vi: "Thùng thép" }].map(function (x) { x.bin = /Copper|Aluminium|Zinc/.test(x.en) ? 1 : 0; return x; }) }
    },
    "9.3:9": {
      why: { en: "Many machines need a pull that turns on and off by itself, many times. In an electric bell the electromagnet pulls the hammer onto the bell; that movement breaks the circuit, the magnet switches off and the hammer springs back, which closes the circuit again – over and over.",
             vi: "Nhiều máy cần một lực kéo tự bật tắt nhiều lần. Trong chuông điện, nam châm điện kéo búa gõ vào chuông; chuyển động đó làm hở mạch, nam châm tắt và búa bật trở lại, làm mạch kín lại – cứ thế lặp đi lặp lại." },
      eg: { en: "A toaster holds the basket down with an electromagnet; when the timer cuts the current, the toast pops up.",
            vi: "Máy nướng bánh mì giữ giỏ bánh bằng nam châm điện; khi bộ hẹn giờ ngắt điện, bánh bật lên." },
      ask: { q: { en: "In an electric bell, what makes the hammer move back off the bell?", vi: "Trong chuông điện, điều gì làm búa rời khỏi chuông?" },
             a: { en: "The hammer's movement breaks the circuit, so the electromagnet switches off and stops pulling.", vi: "Chuyển động của búa làm hở mạch, nên nam châm điện tắt và thôi kéo." } },
      anim: { kind: "cycle", cap: { en: "The loop inside an electric bell", vi: "Vòng lặp bên trong chuông điện" },
        items: [{ icon: "⚡", en: "Circuit closed", vi: "Mạch kín" }, { icon: "🧲", en: "Magnet pulls hammer", vi: "Nam châm kéo búa" },
          { icon: "🔔", en: "Hammer hits bell", vi: "Búa gõ chuông" }, { icon: "✂️", en: "Circuit breaks", vi: "Mạch hở" }, { icon: "↩️", en: "Hammer springs back", vi: "Búa bật lại" }] }
    },
    "9.3:10": {
      why: { en: "Winding the wire tightly and along most of the nail puts as many turns as possible round the core, which gives a stronger magnet. Switching on only for short times saves the cell, which runs down quickly because the coil lets a large current through.",
             vi: "Quấn dây thật chặt và phủ gần hết chiều dài đinh giúp có nhiều vòng nhất quanh lõi, cho nam châm mạnh hơn. Chỉ bật điện thật ngắn giúp tiết kiệm pin, vì cuộn dây để dòng điện lớn chạy qua nên pin hết rất nhanh." },
      eg: { en: "A loose, messy coil with gaps is like a weak handshake: the grip is there, but it is not firm.",
            vi: "Cuộn dây quấn lỏng, lộn xộn, có khe hở giống cái bắt tay hờ: vẫn có lực nắm nhưng không chắc." },
      trap: { en: "Leaving the electromagnet switched on does not make it 'charge up' stronger. It just drains the cell and warms the wire.",
              vi: "Để nam châm điện bật lâu không làm nó 'nạp' mạnh hơn. Chỉ làm pin nhanh hết và dây nóng lên." }
    },

    // ───────────── 9.4 Investigating electromagnets ─────────────
    "9.4:0": {
      why: { en: "Take away any one of the three and there is no useful electromagnet. No current: no field. No coil: the wire's field is far weaker and spread out. No magnetic core: the coil's field is not made stronger by a magnetised core.",
             vi: "Bỏ đi một trong ba thứ thì không còn nam châm điện dùng được. Không có dòng điện: không có từ trường. Không có cuộn dây: từ trường của dây yếu hơn nhiều và tản ra. Không có lõi có từ tính: từ trường của cuộn dây không được lõi nhiễm từ làm mạnh thêm." },
      eg: { en: "Like a recipe for bánh chưng: leaf, rice and filling – leave one out and it is not bánh chưng any more.",
            vi: "Giống công thức bánh chưng: lá, gạo và nhân – thiếu một thứ là không còn là bánh chưng." },
      ask: { q: { en: "A coil on an iron nail is joined to a flat cell. Why does it pick up no clips?", vi: "Cuộn dây trên đinh sắt nối với một pin đã hết. Vì sao nó không hút được ghim?" },
             a: { en: "A flat cell gives no current, and without a current there is no magnetic field.", vi: "Pin hết thì không có dòng điện, mà không có dòng điện thì không có từ trường." } }
    },
    "9.4:1": {
      why: { en: "Each of the three things can be changed, so each one is a **factor**, or variable, that might change the strength. To find out what one factor does, you change only that one and keep the other two the same – that is a fair test.",
             vi: "Mỗi thứ trong ba thứ đều thay đổi được, nên mỗi thứ là một **yếu tố (factor)**, hay biến số, có thể làm độ mạnh thay đổi. Muốn biết một yếu tố làm gì, em chỉ đổi yếu tố đó và giữ nguyên hai yếu tố kia – đó là phép thử công bằng." },
      eg: { en: "To see if fertiliser helps rice grow, you give it to one tray only and keep water and light the same for both.",
            vi: "Muốn biết phân bón có giúp lúa lớn không, em chỉ bón cho một khay và giữ nước, ánh sáng như nhau cho cả hai." },
      trap: { en: "Changing two factors at once tells you nothing clear: you cannot tell which one made the difference.",
              vi: "Đổi hai yếu tố cùng lúc thì không kết luận được gì rõ: không biết yếu tố nào gây ra khác biệt." },
      ask: { q: { en: "Name the three factors that affect the strength of an electromagnet.", vi: "Kể tên ba yếu tố ảnh hưởng tới độ mạnh của nam châm điện." },
             a: { en: "The number of turns in the coil, the core material and the current in the coil.", vi: "Số vòng dây của cuộn, vật liệu làm lõi và cường độ dòng điện trong cuộn dây." } }
    },
    "9.4:2": {
      why: { en: "Each turn of wire adds its own bit of magnetic field around the core. More turns means more of these add together, so the core is magnetised more strongly and more paperclips can be held – as long as the current and core stay the same.",
             vi: "Mỗi vòng dây góp thêm một phần từ trường quanh lõi. Càng nhiều vòng thì càng nhiều phần cộng lại, nên lõi nhiễm từ mạnh hơn và giữ được nhiều ghim hơn – miễn là dòng điện và lõi giữ nguyên." },
      eg: { en: "Like adding more people to a tug-of-war team: each one adds a pull, so the team pulls harder.",
            vi: "Giống thêm người vào đội kéo co: mỗi người góp thêm một lực, nên cả đội kéo mạnh hơn." },
      ask: { q: { en: "Coil A has 15 turns and coil B has 25 turns, with the same nail and current. Which holds more clips?", vi: "Cuộn A có 15 vòng, cuộn B có 25 vòng, cùng đinh và cùng dòng điện. Cuộn nào giữ nhiều ghim hơn?" },
             a: { en: "Coil B, because it has more turns.", vi: "Cuộn B, vì nó có nhiều vòng hơn." } },
      anim: { kind: "bars", cap: { en: "More turns, more clips held (a picture, not measured values)", vi: "Nhiều vòng hơn, giữ nhiều ghim hơn (hình minh họa, không phải số đo)" },
        bars: [{ icon: "🌀", en: "5 turns", vi: "5 vòng", value: 1 }, { icon: "🌀", en: "15 turns", vi: "15 vòng", value: 3 }, { icon: "🌀", en: "25 turns", vi: "25 vòng", value: 5 }] }
    },
    "9.4:3": {
      why: { en: "The field of the coil comes from the current. A bigger current makes a stronger field, so the core is magnetised more and the electromagnet holds more. Adding cells is the easy way to raise the current, keeping turns and core the same.",
             vi: "Từ trường của cuộn dây đến từ dòng điện. Dòng điện lớn hơn tạo từ trường mạnh hơn, nên lõi nhiễm từ nhiều hơn và nam châm điện giữ được nhiều hơn. Thêm pin là cách dễ để tăng dòng điện, giữ nguyên số vòng và lõi." },
      trap: { en: "A bigger current also heats the wire more. If the coil gets hot, switch off and tell your teacher.",
              vi: "Dòng điện lớn hơn cũng làm dây nóng hơn. Nếu cuộn dây nóng lên, tắt điện và báo giáo viên." },
      ask: { q: { en: "How can you check that adding a cell really increased the current?", vi: "Làm sao kiểm tra việc thêm pin đã thật sự làm dòng điện tăng?" },
             a: { en: "Put an ammeter in the circuit and compare its readings with one cell and with two.", vi: "Mắc ampe kế vào mạch và so số chỉ khi có một pin với khi có hai pin." } },
      anim: { kind: "circuit", cells: 3, lamps: 0, sw: "closed", part: { icon: "🧲", en: "Electromagnet", vi: "Nam châm điện" },
        cap: { en: "More cells push a bigger current round the coil", vi: "Nhiều pin hơn đẩy dòng điện lớn hơn chạy quanh cuộn dây" } }
    },
    "9.4:4": {
      why: { en: "The core is made into a magnet by the coil, so it must be a magnetic material. Iron and some steels are magnetised strongly, so they make the strongest electromagnets. A core of wood, paper or plastic is not magnetised at all.",
             vi: "Lõi được cuộn dây làm nhiễm từ, nên phải là vật liệu có từ tính. Sắt và một số loại thép nhiễm từ mạnh, nên cho nam châm điện mạnh nhất. Lõi bằng gỗ, giấy hay nhựa thì hoàn toàn không nhiễm từ." },
      eg: { en: "Swap the iron nail for a wooden pencil of the same size and the coil holds far fewer clips.",
            vi: "Thay đinh sắt bằng bút chì gỗ cùng cỡ thì cuộn dây giữ được ít ghim hơn hẳn." },
      ask: { q: { en: "Why should the different cores in a test all be the same width?", vi: "Vì sao các lõi khác nhau trong thí nghiệm nên có cùng độ to?" },
             a: { en: "So the same coil fits every core and the number of turns stays the same – only the material changes.", vi: "Để cùng một cuộn dây vừa mọi lõi và số vòng giữ nguyên – chỉ có vật liệu thay đổi." } },
      anim: { kind: "sort", cap: { en: "Which cores make a strong electromagnet?", vi: "Lõi nào cho nam châm điện mạnh?" },
        bins: [{ icon: "💪", en: "Strong core", vi: "Lõi mạnh" }, { icon: "🚫", en: "Not magnetised", vi: "Không nhiễm từ" }],
        items: [{ icon: "🔩", en: "Iron nail", vi: "Đinh sắt" }, { icon: "🧈", en: "Soft iron rod", vi: "Thanh sắt non" }, { icon: "✏️", en: "Wooden pencil", vi: "Bút chì gỗ" },
          { icon: "📜", en: "Paper roll", vi: "Cuộn giấy" }, { icon: "🖊️", en: "Plastic pen", vi: "Bút nhựa" }].map(function (x) { x.bin = /iron/i.test(x.en) ? 0 : 1; return x; }) }
    },
    "9.4:5": {
      why: { en: "A good electromagnet core must switch on and off quickly. **Soft iron** gets magnetised easily when the current flows and is **demagnetised** easily – loses its magnetism – when it stops. A core that stayed magnetised would keep holding things after switching off.",
             vi: "Lõi nam châm điện tốt phải bật tắt nhanh. **Sắt non (soft iron)** dễ nhiễm từ khi có dòng điện và dễ **bị khử từ (demagnetised)** – mất từ tính – khi ngắt điện. Lõi mà cứ giữ từ tính thì sẽ còn giữ vật sau khi đã tắt điện." },
      trap: { en: "'Soft' here has nothing to do with being squashy. Soft iron is as hard as any iron; it is 'soft' magnetically.",
              vi: "'Non' ở đây không liên quan tới mềm nhũn. Sắt non cứng như sắt thường; nó chỉ 'non' về mặt từ tính." },
      ask: { q: { en: "Why would a scrap-yard crane be a problem if its core stayed magnetised after switching off?", vi: "Nếu lõi vẫn còn từ tính sau khi tắt điện thì cần cẩu ở bãi phế liệu gặp rắc rối gì?" },
             a: { en: "It would not drop the iron and steel when the driver switched off.", vi: "Nó sẽ không thả sắt thép xuống khi người lái tắt điện." } },
      anim: { kind: "cycle", cap: { en: "Soft iron switches on and off with the current", vi: "Sắt non bật tắt theo dòng điện" },
        items: [{ icon: "⚡", en: "Current on", vi: "Có dòng điện" }, { icon: "🧲", en: "Magnetised", vi: "Nhiễm từ" }, { icon: "🔌", en: "Current off", vi: "Ngắt dòng điện" }, { icon: "💤", en: "Demagnetised", vi: "Bị khử từ" }] }
    },
    "9.4:6": {
      why: { en: "There is no simple limit to how strong an electromagnet can be: more current and clever design give more strength. The record magnet from 2019 was 4500 times stronger than a school bar magnet, but it needed a huge amount of electricity.",
             vi: "Không có giới hạn đơn giản cho độ mạnh của nam châm điện: dòng điện lớn hơn và thiết kế khéo hơn cho độ mạnh lớn hơn. Nam châm kỉ lục năm 2019 mạnh gấp 4500 lần nam châm thẳng ở trường, nhưng cần một lượng điện khổng lồ." },
      eg: { en: "It used more electricity than three million lamps – more than all the lights in a big city district.",
            vi: "Nó dùng nhiều điện hơn ba triệu bóng đèn – hơn cả đèn của một quận lớn trong thành phố." },
      ask: { q: { en: "Why are such strong electromagnets not used in a school lab?", vi: "Vì sao không dùng nam châm điện mạnh như vậy trong phòng thí nghiệm ở trường?" },
             a: { en: "They need an enormous amount of electricity, and a school only needs small, safe magnets.", vi: "Chúng cần lượng điện khổng lồ, còn ở trường chỉ cần nam châm nhỏ và an toàn." } },
      anim: { kind: "bars", cap: { en: "The 2019 record magnet against a school bar magnet", vi: "Nam châm kỉ lục 2019 so với nam châm thẳng ở trường" },
        bars: [{ icon: "🧲", en: "School bar magnet", vi: "Nam châm ở trường", value: 1 }, { icon: "🏆", en: "Record, 2019", vi: "Kỉ lục 2019", value: 4500 }], unit: "×" }
    },
    "9.4:7": {
      why: { en: "Strength is the force the electromagnet exerts on a magnetic material. Counting how many paperclips it lifts and holds turns that force into a number you can compare, as long as you always use the same kind and size of clip.",
             vi: "Độ mạnh là lực nam châm điện tác dụng lên vật liệu có từ tính. Đếm số ghim nó nhấc và giữ được biến lực đó thành con số để so sánh, miễn là luôn dùng cùng loại, cùng cỡ ghim." },
      eg: { en: "It is like testing a shopping bag by how many bottles of water it can carry before it tears.",
            vi: "Giống thử độ bền một chiếc túi bằng cách xem nó mang được bao nhiêu chai nước trước khi rách." },
      trap: { en: "Mixing big and small clips spoils the count: ten small clips are not as heavy as ten big ones.",
              vi: "Trộn ghim to và ghim nhỏ làm hỏng phép đếm: mười ghim nhỏ không nặng bằng mười ghim to." },
      anim: { kind: "chain", cap: { en: "Turning strength into a number", vi: "Biến độ mạnh thành con số" },
        items: [{ icon: "⚡", en: "Switch on", vi: "Bật điện" }, { icon: "📎", en: "Lift clips", vi: "Nhấc ghim" }, { icon: "🔢", en: "Count clips held", vi: "Đếm ghim giữ được" }, { icon: "⚖️", en: "Compare", vi: "So sánh" }] }
    },
    "9.4:8": {
      why: { en: "Adding 5 turns at a time and counting the clips each time shows how strength changes with turns. Repeating the whole test shows whether the results can be trusted; if two runs disagree, a third one helps decide.",
             vi: "Mỗi lần thêm 5 vòng và đếm ghim cho thấy độ mạnh thay đổi theo số vòng thế nào. Làm lại cả thí nghiệm cho biết kết quả có đáng tin không; nếu hai lần khác nhau, lần thứ ba giúp quyết định." },
      eg: { en: "A safety cut-out is like the circuit breaker in your home: it trips if the current gets too big.",
            vi: "Bộ ngắt an toàn giống cầu dao tự động (aptomat) trong nhà em: nó nhảy khi dòng điện quá lớn." },
      ask: { q: { en: "In part 1, what must stay the same each time you add 5 more turns?", vi: "Ở phần 1, điều gì phải giữ nguyên mỗi lần em quấn thêm 5 vòng?" },
             a: { en: "The current (same cells or setting), the core (the iron nail) and the kind of paperclip.", vi: "Dòng điện (cùng số pin hay mức nguồn), lõi (đinh sắt) và loại ghim." } }
    },
    "9.4:9": {
      why: { en: "In part 2 the core material is the only thing changed. The coil keeps the same number of turns and the same current, so any change in the number of clips must come from the core.",
             vi: "Ở phần 2, vật liệu lõi là thứ duy nhất được thay đổi. Cuộn dây giữ cùng số vòng và cùng dòng điện, nên mọi thay đổi về số ghim phải do lõi gây ra." },
      trap: { en: "Rewinding the coil for each core would risk a different number of turns. Same-width cores avoid that.",
              vi: "Quấn lại cuộn dây cho mỗi lõi dễ làm sai số vòng. Dùng lõi cùng độ to sẽ tránh được điều đó." },
      ask: { q: { en: "Lan tests an iron core with 3 cells and a pencil core with 2 cells. What is wrong?", vi: "Lan thử lõi sắt với 3 pin và lõi bút chì với 2 pin. Sai ở đâu?" },
             a: { en: "She changed two factors, the core and the current, so the test is not fair.", vi: "Bạn ấy đổi hai yếu tố – lõi và dòng điện – nên phép thử không công bằng." } }
    }
  }
});
