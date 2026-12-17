// 🔎 Going deeper — Unit 8 Chemical reactions (Science 8). One entry per key idea of a lesson ("8.1:3" =
// idea 3 of lesson 8.1): how it works, an everyday example, a trap, a question, a moving picture. Format: MINDMAP_GUIDE.md "Going deeper"
(window.GAME_MMDEEP = window.GAME_MMDEEP || []).push({
  book: "s8", unit: 8, full: true,
  ideas: {
    // ───────────── 8.1 Exothermic reactions ─────────────
    "8.1:0": {
      why: { en: "In a chemical reaction the atoms are not destroyed and no new atoms appear. They only let go of their old partners and join up in a new way. When charcoal burns, carbon atoms from the charcoal join with oxygen atoms from the air, and the new particles are carbon dioxide, a gas that floats away.",
             vi: "Trong phản ứng hóa học, nguyên tử không mất đi và cũng không tự sinh ra. Chúng chỉ rời bạn cũ và nối với nhau theo cách mới. Khi than cháy, nguyên tử carbon trong than nối với nguyên tử oxygen trong không khí, tạo ra hạt mới là **carbon dioxide** – một chất khí bay đi." },
      eg: { en: "A charcoal grill for grilled pork (bún chả) slowly gets smaller as it burns: the solid carbon leaves as an invisible gas.",
            vi: "Bếp than nướng chả cho bún chả cứ nhỏ dần khi cháy: carbon rắn biến thành khí vô hình bay đi." },
      trap: { en: "The charcoal does not just ‘disappear’ or turn into energy. Its carbon atoms are still there, now inside carbon dioxide particles in the air.",
              vi: "Than không ‘biến mất’ hay ‘biến thành năng lượng’. Các nguyên tử carbon vẫn còn, giờ nằm trong các hạt carbon dioxide trong không khí." },
      anim: { kind: "react", cap: { en: "Carbon and oxygen join in a new way and give out heat and light", vi: "Carbon và oxygen nối với nhau theo cách mới, tỏa nhiệt và phát sáng" },
        in: [{ icon: "⚫", en: "carbon", vi: "carbon" }, { icon: "💨", en: "oxygen", vi: "oxygen" }], out: [{ icon: "☁️", en: "carbon dioxide", vi: "carbon dioxide" }],
        signs: ["heat", "light"] }
    },
    "8.1:1": {
      why: { en: "A **fuel** is a store of chemical energy. Nothing happens while it sits in a bag or a tank. To burn, it needs oxygen, and it needs some heat to get started. Take away any one side of the fire triangle and the burning stops.",
             vi: "**Nhiên liệu (fuel)** là kho năng lượng hóa học. Để yên trong bao hay trong bình thì không có gì xảy ra. Muốn cháy, nó cần oxygen và cần một ít nhiệt để bắt đầu. Bỏ đi một cạnh bất kì của tam giác lửa thì lửa tắt." },
      eg: { en: "A gas cooker: the gas (fuel) and the air (oxygen) are there all the time, but nothing burns until the spark from the knob gives the heat.",
            vi: "Bếp ga: ga (nhiên liệu) và không khí (oxygen) lúc nào cũng có, nhưng chỉ cháy khi núm vặn đánh ra tia lửa cung cấp nhiệt." },
      trap: { en: "Oxygen is not a fuel. The fuel is the substance that burns; oxygen is what it combines with.",
              vi: "Oxygen không phải nhiên liệu. Nhiên liệu là chất bị cháy; oxygen là chất mà nhiên liệu kết hợp cùng." },
      ask: { q: { en: "You put a glass jar over a burning candle. Which side of the fire triangle have you taken away?", vi: "Em úp một lọ thủy tinh lên ngọn nến đang cháy. Em đã bỏ đi cạnh nào của tam giác lửa?" },
             a: { en: "Oxygen. The flame soon uses up the oxygen inside the jar and no more can get in, so the candle goes out.", vi: "Oxygen. Ngọn lửa nhanh chóng dùng hết oxygen trong lọ và không có thêm oxygen vào được, nên nến tắt." } }
    },
    "8.1:2": {
      why: { en: "Energy is never used up; it changes form. In a burning fuel, chemical energy becomes thermal energy, light and sound. These spread out into the air, the walls and everything nearby. Once spread thinly, the energy is hard to collect again: we say it **dissipates**.",
             vi: "Năng lượng không bao giờ mất đi; nó chỉ đổi dạng. Khi nhiên liệu cháy, năng lượng hóa học thành nhiệt năng, quang năng và năng lượng âm thanh. Chúng lan ra không khí, tường và mọi vật xung quanh. Khi đã lan mỏng thì rất khó gom lại: ta nói năng lượng **tiêu tán (dissipate)**." },
      eg: { en: "After cooking on a coal stove, the whole kitchen is warmer. The energy from the coal is now spread through the room.",
            vi: "Nấu xong bằng bếp than, cả gian bếp ấm hơn. Năng lượng của than giờ đã lan khắp phòng." },
      trap: { en: "‘Dissipated’ does not mean ‘destroyed’. The energy still exists, just spread out so much that it is no longer useful.",
              vi: "‘Tiêu tán’ không có nghĩa là ‘bị phá hủy’. Năng lượng vẫn còn, chỉ là lan ra quá mỏng nên không dùng được nữa." },
      anim: { kind: "chain", cap: { en: "Where the energy of a burning fuel goes", vi: "Năng lượng của nhiên liệu đang cháy đi đâu" }, token: "⚡",
        items: [{ icon: "🔋", en: "chemical energy", vi: "năng lượng hóa học" }, { icon: "🔥", en: "heat, light, sound", vi: "nhiệt, sáng, âm thanh" }, { icon: "🌍", en: "spread in surroundings", vi: "lan ra xung quanh" }],
        arrows: [{ en: "burning", vi: "cháy" }, { en: "dissipates", vi: "tiêu tán" }] }
    },
    "8.1:3": {
      why: { en: "**Combustion** is simply the scientific name for burning. Whatever the fuel, the same thing happens: its atoms join with oxygen atoms in new ways, and the chemical energy that was stored comes out as thermal energy, so the temperature goes up.",
             vi: "**Sự đốt cháy (combustion)** chỉ là tên khoa học của sự cháy. Dù nhiên liệu là gì, điều xảy ra đều giống nhau: nguyên tử của nó nối với nguyên tử oxygen theo cách mới, năng lượng hóa học dự trữ thoát ra thành nhiệt năng nên nhiệt độ tăng lên." },
      eg: { en: "The engine of a motorbike is a ‘combustion engine’: petrol burns inside it many times every second.",
            vi: "Động cơ xe máy là ‘động cơ đốt trong’: xăng cháy bên trong nó nhiều lần mỗi giây." },
      ask: { q: { en: "Is a candle flame an example of combustion? How do you know?", vi: "Ngọn nến cháy có phải là sự đốt cháy không? Vì sao em biết?" },
             a: { en: "Yes. The wax (the fuel) combines with oxygen from the air and gives out heat and light.", vi: "Có. Sáp nến (nhiên liệu) kết hợp với oxygen trong không khí, tỏa nhiệt và phát sáng." } }
    },
    "8.1:4": {
      why: { en: "‘Exo’ means ‘out’ and ‘thermic’ is about heat. In an **exothermic reaction** the products hold less chemical energy than the reactants did; the difference leaves as thermal energy. That heat warms the surroundings, so a thermometer placed there shows the temperature rising.",
             vi: "‘Exo’ nghĩa là ‘ra ngoài’, ‘thermic’ là về nhiệt. Trong **phản ứng tỏa nhiệt (exothermic reaction)**, sản phẩm chứa ít năng lượng hóa học hơn chất phản ứng; phần chênh lệch thoát ra thành nhiệt năng. Nhiệt đó làm môi trường ấm lên, nên nhiệt kế đặt ở đó chỉ nhiệt độ tăng." },
      eg: { en: "A bonfire at a camp: you can feel the heat on your face from metres away.",
            vi: "Đống lửa trại: đứng cách vài mét em vẫn thấy nóng mặt." },
      trap: { en: "Not every exothermic reaction has a flame. Metals in acid, or respiration in your cells, give out heat without any fire.",
              vi: "Không phải phản ứng tỏa nhiệt nào cũng có lửa. Kim loại trong acid hay hô hấp trong tế bào đều tỏa nhiệt mà không có ngọn lửa." }
    },
    "8.1:5": {
      why: { en: "Hydrogen and oxygen are both gases. When a spark starts them reacting, they rearrange into water very fast and release a lot of energy at once. The hot gas expands suddenly, pushes the stopper out and, as it rushes out of the neck, pushes the bottle the other way.",
             vi: "Hydrogen và oxygen đều là chất khí. Khi tia lửa khởi động phản ứng, chúng sắp xếp lại thành nước rất nhanh và giải phóng nhiều năng lượng cùng lúc. Khí nóng giãn nở đột ngột, đẩy bật nút chai, và khi phụt ra khỏi cổ chai thì đẩy chai lao về phía ngược lại." },
      eg: { en: "Some real space rockets burn hydrogen with oxygen; the only product is water, which leaves as a huge cloud of steam.",
            vi: "Một số tên lửa vũ trụ thật đốt hydrogen với oxygen; sản phẩm duy nhất là nước, thoát ra thành đám mây hơi nước khổng lồ." },
      trap: { en: "The spark is not where the energy comes from. It only starts the reaction; the energy comes from the hydrogen and oxygen themselves.",
              vi: "Năng lượng không đến từ tia lửa. Tia lửa chỉ khởi động phản ứng; năng lượng đến từ chính hydrogen và oxygen." },
      anim: { kind: "react", cap: { en: "A spark starts it; hydrogen and oxygen become water with a bang", vi: "Tia lửa khởi động; hydrogen và oxygen thành nước kèm tiếng nổ" },
        in: [{ icon: "🎈", en: "hydrogen", vi: "hydrogen" }, { icon: "💨", en: "oxygen", vi: "oxygen" }], out: [{ icon: "💧", en: "water", vi: "nước" }],
        arrow: { en: "spark", vi: "tia lửa" }, signs: ["sound", "heat", "light"] }
    },
    "8.1:6": {
      why: { en: "Burning is one kind of a bigger family. Any reaction where a substance combines with oxygen is an **oxidation reaction**, and the new substance made is an **oxide**. Burning is a fast oxidation; some oxidations, such as rusting, are very slow and give no flame.",
             vi: "Sự cháy chỉ là một thành viên của một gia đình lớn. Mọi phản ứng mà một chất kết hợp với oxygen đều là **phản ứng oxi hóa (oxidation reaction)**, và chất mới tạo ra là **oxide**. Sự cháy là oxi hóa nhanh; có những phản ứng oxi hóa rất chậm, như gỉ sắt, không có lửa." },
      eg: { en: "Magnesium ribbon burns with a blinding white light and leaves a white powder: magnesium oxide.",
            vi: "Dải magnesium cháy với ánh sáng trắng chói lóa và để lại bột trắng: magnesium oxide." },
      trap: { en: "The white powder is not ‘ash’ left from the metal. It is a new compound made of magnesium and oxygen together.",
              vi: "Bột trắng không phải ‘tro’ còn sót của kim loại. Đó là hợp chất mới gồm magnesium và oxygen kết hợp với nhau." },
      anim: { kind: "react", cap: { en: "Magnesium combines with oxygen: an oxidation reaction", vi: "Magnesium kết hợp với oxygen: một phản ứng oxi hóa" },
        in: [{ icon: "🪶", en: "magnesium", vi: "magnesium" }, { icon: "💨", en: "oxygen", vi: "oxygen" }], out: [{ icon: "⚪", en: "magnesium oxide", vi: "magnesium oxide" }],
        signs: ["light", "heat"] }
    },
    "8.1:7": {
      why: { en: "Heat comes out whenever the products store less chemical energy than the reactants, with or without a flame. When potassium meets water, the bonds inside the water particles break and the atoms rearrange into new products; the spare energy leaves as heat and dissipates.",
             vi: "Nhiệt thoát ra mỗi khi sản phẩm dự trữ ít năng lượng hóa học hơn chất phản ứng, dù có lửa hay không. Khi potassium gặp nước, liên kết trong hạt nước bị phá vỡ và nguyên tử sắp xếp lại thành sản phẩm mới; phần năng lượng dư thoát ra thành nhiệt và tiêu tán." },
      eg: { en: "Hold a test tube while a strip of magnesium fizzes in dilute acid: the glass soon feels warm in your hand.",
            vi: "Cầm ống nghiệm khi dải magnesium sủi bọt trong acid loãng: chẳng mấy chốc thủy tinh ấm lên trong tay em." },
      ask: { q: { en: "Zinc fizzes in dilute acid and the tube gets warm. Is this reaction exothermic? Give your evidence.", vi: "Zinc sủi bọt trong acid loãng và ống nghiệm ấm lên. Phản ứng này có tỏa nhiệt không? Nêu bằng chứng." },
             a: { en: "Yes: the temperature of the surroundings (the tube and acid) rises, so thermal energy is being given out.", vi: "Có: nhiệt độ môi trường (ống nghiệm và acid) tăng lên, nghĩa là nhiệt năng đang được tỏa ra." } },
      anim: { kind: "react", cap: { en: "No flame, but still exothermic: potassium and water", vi: "Không có lửa nhưng vẫn tỏa nhiệt: potassium và nước" },
        in: [{ icon: "🟣", en: "potassium", vi: "potassium" }, { icon: "💧", en: "water", vi: "nước" }],
        out: [{ icon: "🧴", en: "potassium hydroxide", vi: "potassium hydroxide" }, { icon: "🎈", en: "hydrogen", vi: "hydrogen" }],
        signs: ["heat", "gas"] }
    },
    "8.1:8": {
      why: { en: "A thermometer tells you how hot the acid is, not how much heat the reaction made. To see what the reaction did, you need two readings: one before and one after. Everything else must match too: the same volume of acid and identical pieces of metal.",
             vi: "Nhiệt kế cho biết acid nóng bao nhiêu, chứ không cho biết phản ứng tạo ra bao nhiêu nhiệt. Muốn biết phản ứng đã làm gì, em cần hai số đo: trước và sau. Mọi thứ khác cũng phải giống nhau: cùng thể tích acid, những mẩu kim loại giống hệt nhau." },
      eg: { en: "Two cups of tea: one starts at 70 °C, one at 80 °C. A higher reading later does not tell you which one was heated more.",
            vi: "Hai tách trà: một tách bắt đầu ở 70 °C, một tách ở 80 °C. Số đo cao hơn lúc sau không cho biết tách nào được đun thêm nhiều hơn." },
      trap: { en: "Reading only the end temperature can fool you. Always work out the change: end temperature minus start temperature.",
              vi: "Chỉ đọc nhiệt độ cuối dễ bị nhầm. Luôn tính độ thay đổi: nhiệt độ cuối trừ nhiệt độ đầu." },
      ask: { q: { en: "A tube of acid starts at 19.5 °C and ends at 31.0 °C. What is the temperature rise?", vi: "Ống acid lúc đầu 19.5 °C, lúc cuối 31.0 °C. Nhiệt độ tăng bao nhiêu?" },
             a: { en: "31.0 − 19.5 = 11.5 °C.", vi: "31.0 − 19.5 = 11.5 °C." } }
    },
    "8.1:9": {
      why: { en: "**Preliminary work** is a quick trial before the real investigation. It shows whether your plan works at all: is the temperature change big enough to measure? How much magnesium do you need? It also shows you where heat escapes, so you can improve the method before you collect real results.",
             vi: "**Thí nghiệm thăm dò (preliminary work)** là làm thử nhanh trước khi khảo sát thật. Nó cho thấy kế hoạch có chạy được không: thay đổi nhiệt độ có đủ lớn để đo không? Cần bao nhiêu magnesium? Nó còn chỉ ra chỗ nhiệt thoát ra, để em cải tiến cách làm trước khi lấy số liệu thật." },
      eg: { en: "Before cooking rice for the whole family, you might try a small pot first to find the right amount of water.",
            vi: "Trước khi nấu cơm cho cả nhà, em có thể thử nấu một nồi nhỏ để tìm lượng nước vừa đủ." },
      trap: { en: "Preliminary results are for planning, not for your conclusion. Do not mix them into the final results table.",
              vi: "Kết quả thăm dò dùng để lập kế hoạch, không dùng để kết luận. Đừng trộn chúng vào bảng kết quả cuối cùng." },
      anim: { kind: "chain", cap: { en: "Where preliminary work fits in an investigation", vi: "Thí nghiệm thăm dò nằm ở đâu trong một khảo sát" }, token: "🔍",
        items: [{ icon: "❓", en: "question", vi: "câu hỏi" }, { icon: "🧪", en: "quick trial", vi: "làm thử" }, { icon: "📝", en: "better plan", vi: "kế hoạch tốt hơn" }, { icon: "📊", en: "real results", vi: "kết quả thật" }] }
    },
    // ───────────── 8.2 Endothermic reactions ─────────────
    "8.2:1": {
      why: { en: "An **endothermic reaction** works the other way round from burning. The products store more chemical energy than the reactants did, so the reaction must take that energy from somewhere: from the liquid, the container and your hand. They lose thermal energy, so their temperature falls.",
             vi: "**Phản ứng thu nhiệt (endothermic reaction)** ngược với sự cháy. Sản phẩm dự trữ nhiều năng lượng hóa học hơn chất phản ứng, nên phản ứng phải lấy năng lượng từ đâu đó: từ chất lỏng, từ cốc và từ tay em. Chúng mất nhiệt năng nên nhiệt độ giảm." },
      eg: { en: "If you touch the tube while the reaction runs, it feels cool, because the reaction is taking heat from your fingers too.",
            vi: "Chạm vào ống nghiệm khi phản ứng đang xảy ra, em thấy mát, vì phản ứng đang lấy cả nhiệt từ ngón tay em." },
      trap: { en: "The reaction does not ‘make cold’. Cold is not a thing that is produced; heat is taken away.",
              vi: "Phản ứng không ‘tạo ra lạnh’. Lạnh không phải thứ được sinh ra; đó là nhiệt bị lấy đi." },
      anim: { kind: "chain", cap: { en: "Thermal energy flows into the reaction and is stored in bonds", vi: "Nhiệt năng đi vào phản ứng và được cất trong liên kết" }, token: "🌡️",
        items: [{ icon: "🌍", en: "surroundings", vi: "môi trường" }, { icon: "⚗️", en: "reacting substances", vi: "các chất phản ứng" }, { icon: "🔗", en: "energy in bonds", vi: "năng lượng ở liên kết" }],
        arrows: [{ en: "heat in", vi: "nhiệt vào" }, { en: "stored", vi: "cất giữ" }] }
    },
    "8.2:2": {
      why: { en: "To decide whether heat goes in or out, compare the temperature before and after the substances are mixed. Stirring spreads the change evenly so the thermometer reads the whole liquid. Using the rod and not the thermometer keeps the thin glass bulb safe.",
             vi: "Muốn biết nhiệt đi vào hay đi ra, hãy so nhiệt độ trước và sau khi trộn các chất. Khuấy giúp sự thay đổi lan đều để nhiệt kế đo được cả khối chất lỏng. Khuấy bằng đũa chứ không bằng nhiệt kế để bầu thủy tinh mỏng không bị vỡ." },
      eg: { en: "When you test bath water you swirl it first; otherwise one spot may feel hot and another cold.",
            vi: "Khi thử nước tắm, em khuấy nước trước; nếu không, chỗ này có thể nóng còn chỗ kia lại nguội." },
      ask: { q: { en: "Why must you write down the temperature before adding the powder, not only after?", vi: "Vì sao phải ghi nhiệt độ trước khi thêm bột, chứ không chỉ sau đó?" },
             a: { en: "Without the start reading you cannot tell whether the temperature went up or down, or by how much.", vi: "Không có số đo ban đầu thì không biết nhiệt độ tăng hay giảm, và thay đổi bao nhiêu." } }
    },
    "8.2:3": {
      why: { en: "This is a real chemical reaction: three new substances form, and one of them, carbon dioxide, is a gas, which is why it fizzes. While the atoms rearrange, the reaction takes in thermal energy from its surroundings and stores it in the new chemical bonds, so the tube feels cooler.",
             vi: "Đây là phản ứng hóa học thật: có ba chất mới tạo thành, một trong số đó là carbon dioxide – chất khí, nên mới sủi bọt. Trong lúc nguyên tử sắp xếp lại, phản ứng lấy nhiệt năng từ môi trường và cất vào liên kết hóa học mới, nên ống nghiệm sờ thấy mát hơn." },
      eg: { en: "A fizzy vitamin C tablet dropped in water uses the same pair of substances.",
            vi: "Viên vitamin C sủi thả vào nước cũng dùng đúng cặp chất này." },
      trap: { en: "Bubbles do not always mean heat. Here gas is made but the temperature falls: fizzing and warming are different signs.",
              vi: "Có bọt khí không có nghĩa là có tỏa nhiệt. Ở đây có khí tạo ra mà nhiệt độ lại giảm: sủi bọt và nóng lên là hai dấu hiệu khác nhau." },
      anim: { kind: "react", cap: { en: "New substances form and the tube gets colder", vi: "Chất mới tạo thành và ống nghiệm lạnh đi" },
        in: [{ icon: "🥄", en: "sodium bicarbonate", vi: "sodium bicarbonate" }, { icon: "🍋", en: "citric acid", vi: "citric acid" }],
        out: [{ icon: "🧂", en: "sodium citrate", vi: "sodium citrate" }, { icon: "💧", en: "water", vi: "nước" }, { icon: "🫧", en: "carbon dioxide", vi: "carbon dioxide" }],
        signs: ["cold", "gas"] }
    },
    "8.2:4": {
      why: { en: "In the packet the two powders are dry, so they cannot react. Your saliva is mostly water: it dissolves both powders and lets their particles meet. The reaction then takes thermal energy from the nearest surroundings, which happen to be your tongue and mouth.",
             vi: "Trong gói, hai loại bột đều khô nên không phản ứng được. Nước bọt chủ yếu là nước: nó hòa tan cả hai loại bột, giúp các hạt gặp nhau. Phản ứng khi đó lấy nhiệt năng từ môi trường gần nhất, chính là lưỡi và khoang miệng của em." },
      eg: { en: "Many reactions need a liquid to happen: dry baking powder in a tin stays the same for months.",
            vi: "Nhiều phản ứng cần chất lỏng mới xảy ra: bột nở khô trong hộp để hàng tháng vẫn y nguyên." },
      ask: { q: { en: "Why does sherbet not react while it is still in the packet?", vi: "Vì sao sherbet không phản ứng khi còn nằm trong gói?" },
             a: { en: "Both substances are dry solids; they need water (saliva) to dissolve so their particles can meet and react.", vi: "Cả hai chất đều là chất rắn khô; chúng cần nước (nước bọt) để tan ra, các hạt mới gặp nhau và phản ứng." } }
    },
    "8.2:5": {
      why: { en: "A change can take in heat without being a reaction. When potassium chloride dissolves, no new substance is made: the solid just spreads out among the water particles. Pulling the solid apart takes energy, and it comes from the water, so the beaker gets cold. That is an **endothermic process**.",
             vi: "Một sự biến đổi có thể thu nhiệt mà không phải phản ứng. Khi potassium chloride tan, không có chất mới: chất rắn chỉ phân tán vào giữa các hạt nước. Tách chất rắn ra cần năng lượng, và năng lượng đó lấy từ nước, nên cốc lạnh đi. Đó là **quá trình thu nhiệt (endothermic process)**." },
      eg: { en: "If you evaporate the water from the solution, you get the same potassium chloride back. Nothing new was made.",
            vi: "Nếu làm bay hơi nước khỏi dung dịch, em thu lại đúng potassium chloride ban đầu. Không có chất nào mới." },
      trap: { en: "A temperature change alone does not prove a reaction. Ask: was a new substance made? If not, it is a process.",
              vi: "Chỉ thay đổi nhiệt độ thì chưa chứng minh có phản ứng. Hãy hỏi: có chất mới không? Nếu không, đó là quá trình." },
      anim: { kind: "sort", cap: { en: "Reaction or process? Look for a new substance", vi: "Phản ứng hay quá trình? Hãy tìm chất mới" },
        bins: [{ icon: "✨", en: "Reaction", vi: "Phản ứng" }, { icon: "🔄", en: "Process", vi: "Quá trình" }],
        items: [{ icon: "🧂", en: "KCl dissolving", vi: "KCl hòa tan", bin: 1 }, { icon: "🫧", en: "Mg in acid", vi: "Mg trong acid", bin: 0 }, { icon: "🧊", en: "ice melting", vi: "đá tan", bin: 1 },
          { icon: "🍋", en: "sherbet fizzing", vi: "sherbet sủi bọt", bin: 0 }, { icon: "☕", en: "self-heating can", vi: "lon tự làm nóng", bin: 0 }, { icon: "🩹", en: "two-part ice pack", vi: "túi chườm hai ngăn", bin: 1 }] }
    },
    "8.2:6": {
      why: { en: "In ice, strong forces hold each particle in its place; it can only vibrate. Heat from the surroundings makes the particles vibrate harder and harder. In the end they have enough energy to break out of their fixed places and slide past each other. The energy was taken in, so melting is endothermic.",
             vi: "Trong nước đá, lực mạnh giữ mỗi hạt tại chỗ; hạt chỉ dao động được. Nhiệt từ môi trường làm các hạt dao động ngày càng mạnh. Cuối cùng chúng đủ năng lượng để thoát khỏi vị trí cố định và trượt qua nhau. Năng lượng đã được lấy vào, nên sự nóng chảy là thu nhiệt." },
      eg: { en: "Ice in a glass of iced tea (trà đá) cools the tea: the ice takes heat from the tea to melt.",
            vi: "Đá trong cốc trà đá làm trà mát: đá lấy nhiệt từ trà để tan." },
      trap: { en: "Melting ice is not a reaction: liquid water and ice are the same substance, only in a different state.",
              vi: "Đá tan không phải phản ứng: nước lỏng và nước đá là cùng một chất, chỉ khác thể." },
      anim: { kind: "particles", cap: { en: "Taking in energy, the particles break free of their rows", vi: "Nhận năng lượng, các hạt thoát khỏi hàng lối" },
        boxes: [{ state: "solid", to: "liquid", en: "Ice", vi: "Nước đá", then: { en: "Liquid water", vi: "Nước lỏng" } }] }
    },
    "8.2:7": {
      why: { en: "The two words just say which way the heat moves. Exothermic: from the change out to the surroundings, so they warm up. Endothermic: from the surroundings into the change, so they cool down. The rule is the same for reactions (new substances) and processes (no new substances).",
             vi: "Hai từ này chỉ cho biết nhiệt đi theo chiều nào. Tỏa nhiệt: từ sự biến đổi ra môi trường, nên môi trường nóng lên. Thu nhiệt: từ môi trường vào sự biến đổi, nên môi trường lạnh đi. Quy tắc này đúng cho cả phản ứng (có chất mới) và quá trình (không có chất mới)." },
      eg: { en: "A pot of boiled soup left on the table cools down: heat goes out into the kitchen.",
            vi: "Nồi canh vừa sôi để trên bàn nguội dần: nhiệt đi ra gian bếp." },
      trap: { en: "Judge from the surroundings, not the substance: if the surroundings get warmer, the change is exothermic.",
              vi: "Hãy xét môi trường xung quanh: nếu môi trường ấm lên thì sự biến đổi là tỏa nhiệt." },
      anim: { kind: "sort", cap: { en: "Does heat go out to the surroundings or come in?", vi: "Nhiệt đi ra môi trường hay đi vào?" },
        bins: [{ icon: "♨️", en: "Exothermic (out)", vi: "Tỏa nhiệt (ra)" }, { icon: "❄️", en: "Endothermic (in)", vi: "Thu nhiệt (vào)" }],
        items: [{ icon: "🔥", en: "charcoal burning", vi: "than cháy", bin: 0 }, { icon: "🧊", en: "ice melting", vi: "đá tan", bin: 1 }, { icon: "🥣", en: "hot soup cooling", vi: "canh nóng nguội", bin: 0 },
          { icon: "🍬", en: "sherbet in mouth", vi: "sherbet ở miệng", bin: 1 }, { icon: "🫧", en: "Mg in acid", vi: "Mg trong acid", bin: 0 }, { icon: "🧂", en: "KCl dissolving", vi: "KCl hòa tan", bin: 1 }] }
    },
    "8.2:8": {
      why: { en: "Testing many changes with the same method lets you compare them fairly. An insulated cup lets less heat leak in or out, so the temperature change you read is closer to what the change really did. Cleaning the thermometer and rod stops one test spoiling the next.",
             vi: "Thử nhiều sự biến đổi bằng cùng một cách giúp so sánh công bằng. Cốc cách nhiệt cho ít nhiệt thoát ra hoặc lọt vào hơn, nên độ thay đổi nhiệt độ đọc được gần với thực tế hơn. Rửa nhiệt kế và đũa để lần thử trước không làm hỏng lần sau." },
      eg: { en: "A thermos flask keeps tea hot for hours for the same reason the polystyrene cup works.",
            vi: "Phích nước giữ trà nóng hàng giờ cũng theo cùng lí do cốc xốp có tác dụng." },
      ask: { q: { en: "In one test the temperature goes from 22.0 °C to 30.5 °C. Exothermic or endothermic, and by how much did it change?", vi: "Trong một lần thử, nhiệt độ đi từ 22.0 °C lên 30.5 °C. Tỏa nhiệt hay thu nhiệt, và thay đổi bao nhiêu?" },
             a: { en: "Exothermic: the temperature rose by 30.5 − 22.0 = 8.5 °C.", vi: "Tỏa nhiệt: nhiệt độ tăng 30.5 − 22.0 = 8.5 °C." } },
      anim: { kind: "chain", cap: { en: "The same steps for every test", vi: "Mọi lần thử đều theo cùng các bước" }, token: "🌡️",
        items: [{ icon: "🥤", en: "first substance", vi: "chất thứ nhất" }, { icon: "🌡️", en: "start temperature", vi: "nhiệt độ đầu" }, { icon: "🥄", en: "add, stir, wait", vi: "thêm, khuấy, chờ" }, { icon: "📋", en: "end temperature", vi: "nhiệt độ cuối" }] }
    },
    "8.2:9": {
      why: { en: "The can keeps two reactants apart until you need the heat. Pressing the button breaks the foil, the calcium oxide and water mix and react, and the thermal energy they give out passes through the metal wall into the drink. Once the reactants are used up, the can cannot heat again.",
             vi: "Lon giữ hai chất phản ứng tách riêng cho đến khi cần nhiệt. Nhấn nút làm rách lá ngăn, calcium oxide và nước trộn vào nhau và phản ứng, nhiệt năng tỏa ra truyền qua thành kim loại vào đồ uống. Khi chất phản ứng đã hết, lon không làm nóng lại được." },
      eg: { en: "Self-heating ‘hot pot’ meal boxes sold in Vietnam work in a similar way: add water to the heating pack under the food.",
            vi: "Lẩu tự sôi bán ở Việt Nam hoạt động tương tự: đổ nước vào gói sinh nhiệt dưới khay thức ăn." },
      trap: { en: "The heat does not come from a battery or from the can itself. It comes from a chemical reaction.",
              vi: "Nhiệt không đến từ pin hay từ vỏ lon. Nó đến từ một phản ứng hóa học." },
      anim: { kind: "react", cap: { en: "Inside the base of the can: an exothermic reaction", vi: "Bên trong đáy lon: một phản ứng tỏa nhiệt" },
        in: [{ icon: "⚪", en: "calcium oxide", vi: "calcium oxide" }, { icon: "💧", en: "water", vi: "nước" }], out: [{ icon: "🧱", en: "calcium hydroxide", vi: "calcium hydroxide" }],
        signs: ["heat"] }
    },
    "8.2:10": {
      why: { en: "An ice pack cools an injury because melting takes in heat. Heat flows from the warm skin into the pack, and the ice uses it to melt. The two-part pack does not need a freezer: when ammonium nitrate dissolves in water it takes in heat from around it, an endothermic process.",
             vi: "Túi chườm làm mát chỗ đau vì sự nóng chảy thu nhiệt. Nhiệt đi từ da ấm vào túi, đá dùng nhiệt đó để tan. Túi hai ngăn không cần tủ đông: khi ammonium nitrate tan trong nước, nó lấy nhiệt từ xung quanh – một quá trình thu nhiệt." },
      eg: { en: "Football first-aid kits often carry the squeeze-type packs, because there is no freezer on the pitch.",
            vi: "Túi sơ cứu ở sân bóng thường có loại túi bóp, vì trên sân không có tủ đông." },
      ask: { q: { en: "Is the two-part ice pack using a reaction or a process? Explain.", vi: "Túi chườm hai ngăn dùng phản ứng hay quá trình? Giải thích." },
             a: { en: "A process: the ammonium nitrate only dissolves in the water; no new substance is made.", vi: "Quá trình: ammonium nitrate chỉ tan trong nước; không có chất mới tạo ra." } }
    },
    // ───────────── 8.3 Reactions of metals with oxygen ─────────────
    "8.3:1": {
      why: { en: "Air is about one-fifth oxygen, so heating a metal in air is an easy test of how it reacts with oxygen. The flame gives the energy to start the reaction. Using small pieces, tongs and a heatproof mat keeps the test safe, and testing each metal the same way makes the results comparable.",
             vi: "Không khí có khoảng một phần năm là oxygen, nên nung kim loại trong không khí là cách dễ để thử nó phản ứng với oxygen ra sao. Ngọn lửa cung cấp năng lượng khởi động. Dùng mẩu nhỏ, kẹp gắp và tấm lót chịu nhiệt để an toàn, và thử mọi kim loại cùng một cách để so sánh được kết quả." },
      eg: { en: "A blacksmith heating iron in the forge sees a dark coat form on the glowing metal: the iron is reacting with oxygen.",
            vi: "Thợ rèn nung sắt trong lò thấy một lớp màu sẫm phủ trên thanh sắt đỏ rực: sắt đang phản ứng với oxygen." },
      trap: { en: "Glowing red in a flame is not by itself a sign of reaction: any hot metal glows. Look for a new substance on the surface.",
              vi: "Đỏ rực trong lửa chưa phải dấu hiệu phản ứng: kim loại nào nóng cũng đỏ lên. Hãy tìm chất mới trên bề mặt." }
    },
    "8.3:2": {
      why: { en: "Metals do not all react at the same speed. A **reactive** metal reacts quickly and strongly; a less reactive one reacts slowly or only when very hot. Watching how fast and how fiercely each metal reacts with oxygen lets you put them in order.",
             vi: "Các kim loại không phản ứng nhanh như nhau. Kim loại **hoạt động hóa học mạnh (reactive)** phản ứng nhanh và mãnh liệt; kim loại kém hoạt động phản ứng chậm hoặc chỉ khi rất nóng. Quan sát mỗi kim loại phản ứng với oxygen nhanh và mạnh đến đâu giúp em xếp chúng theo thứ tự." },
      eg: { en: "Magnesium flares up in seconds in a flame, while an iron nail in the same flame only slowly changes colour.",
            vi: "Magnesium bùng sáng chỉ sau vài giây trong lửa, còn chiếc đinh sắt trong cùng ngọn lửa chỉ đổi màu từ từ." },
      ask: { q: { en: "Metal X burns with a bright flame at once; metal Y only gets a dull coat after long heating. Which is more reactive?", vi: "Kim loại X cháy sáng ngay; kim loại Y chỉ có một lớp xỉn sau khi nung lâu. Kim loại nào hoạt động mạnh hơn?" },
             a: { en: "Metal X, because it reacts with oxygen faster and more strongly.", vi: "Kim loại X, vì nó phản ứng với oxygen nhanh và mạnh hơn." } },
      anim: { kind: "sort", cap: { en: "Fast or slow with oxygen? A picture of the idea, not measured results", vi: "Phản ứng nhanh hay chậm với oxygen? Hình minh họa ý, không phải số liệu đo" },
        bins: [{ icon: "⚡", en: "Very fast", vi: "Rất nhanh" }, { icon: "🐢", en: "Slow", vi: "Chậm" }],
        items: [{ icon: "🟣", en: "potassium", vi: "potassium", bin: 0 }, { icon: "🔩", en: "iron", vi: "iron", bin: 1 }, { icon: "🧈", en: "sodium", vi: "sodium", bin: 0 },
          { icon: "🥈", en: "silver", vi: "bạc", bin: 1 }, { icon: "⚪", en: "calcium", vi: "calcium", bin: 0 }] }
    },
    "8.3:3": {
      why: { en: "Sodium, potassium and calcium are so reactive that oxygen and water vapour in ordinary air attack them at room temperature. A fresh cut surface shines for a moment, then a coat of metal oxide forms and it looks dull. Storing them under oil keeps air and water vapour away; the oxide coat also shields the metal below.",
             vi: "Sodium, potassium và calcium hoạt động mạnh đến mức oxygen và hơi nước trong không khí bình thường tấn công chúng ngay ở nhiệt độ phòng. Mặt cắt mới sáng lên trong chốc lát rồi bị phủ một lớp oxide kim loại và xỉn đi. Ngâm trong dầu giúp **ngăn cản (prevent)** không khí và hơi nước; lớp oxide cũng che chắn kim loại bên dưới." },
      eg: { en: "In the school lab these metals come in small jars of oil, and only the teacher takes a piece out with tongs.",
            vi: "Trong phòng thí nghiệm, các kim loại này đựng trong lọ nhỏ ngâm dầu, và chỉ thầy cô mới gắp một mẩu ra bằng kẹp." },
      trap: { en: "The oil is not a fuel and it does not react with the metal. It is just a barrier that keeps air and water out.",
              vi: "Dầu không phải nhiên liệu và không phản ứng với kim loại. Nó chỉ là lớp rào chắn ngăn không khí và nước." },
      anim: { kind: "chain", cap: { en: "Why a freshly cut surface goes dull", vi: "Vì sao mặt cắt mới lại xỉn đi" }, token: "💨",
        items: [{ icon: "🔪", en: "shiny cut surface", vi: "mặt cắt sáng bóng" }, { icon: "💨", en: "oxygen from the air", vi: "oxygen trong không khí" }, { icon: "🌑", en: "dull oxide coat", vi: "lớp oxide xỉn màu" }],
        arrows: [{ en: "meets", vi: "gặp" }, { en: "forms", vi: "tạo thành" }] }
    },
    "8.3:4": {
      why: { en: "Whatever the metal, the pattern is the same: the metal combines with oxygen and the product is the oxide of that metal. So once you know the metal, you can name the product: magnesium gives magnesium oxide, iron gives iron oxide. This is an oxidation reaction.",
             vi: "Dù là kim loại nào, quy luật cũng giống nhau: kim loại kết hợp với oxygen và sản phẩm là oxide của chính kim loại đó. Vì vậy biết tên kim loại là gọi được tên sản phẩm: magnesium cho magnesium oxide, iron cho iron oxide. Đây là phản ứng oxi hóa." },
      eg: { en: "Copper roofs on old buildings slowly change colour over many years as substances form on the copper surface.",
            vi: "Mái đồng của những tòa nhà cổ đổi màu dần qua nhiều năm khi các chất mới hình thành trên bề mặt đồng." },
      ask: { q: { en: "Name the product when zinc is heated in air and reacts with oxygen.", vi: "Gọi tên sản phẩm khi zinc được nung trong không khí và phản ứng với oxygen." },
             a: { en: "Zinc oxide (metal + oxygen → metal oxide).", vi: "Zinc oxide (kim loại + oxygen → oxide kim loại)." } },
      anim: { kind: "react", cap: { en: "One pattern for every metal that reacts with oxygen", vi: "Một quy luật cho mọi kim loại phản ứng với oxygen" },
        in: [{ icon: "🔩", en: "metal", vi: "kim loại" }, { icon: "💨", en: "oxygen", vi: "oxygen" }], out: [{ icon: "🧱", en: "metal oxide", vi: "oxide kim loại" }],
        arrow: { en: "oxidation", vi: "oxi hóa" } }
    },
    "8.3:5": {
      why: { en: "Gold is at the other end from sodium: it does not react with oxygen at all, even when heated, so we call it **inert**. That is why gold stays bright for thousands of years. Silver is close to it: it reacts only very slowly, so a silver object dulls gradually instead of crumbling.",
             vi: "Vàng ở đầu kia so với sodium: nó hoàn toàn không phản ứng với oxygen, kể cả khi nung, nên ta gọi là **trơ (inert)**. Vì thế vàng sáng bóng hàng nghìn năm. Bạc gần giống vàng: chỉ phản ứng rất chậm, nên đồ bạc xỉn đi từ từ chứ không bị mục." },
      eg: { en: "Gold jewellery from ancient tombs still shines today, while iron objects buried with it have rusted away.",
            vi: "Trang sức vàng trong các ngôi mộ cổ đến nay vẫn sáng, còn đồ sắt chôn cùng thì đã gỉ mục." },
      trap: { en: "‘Inert’ does not mean ‘not a metal’. Gold is still a shiny metal that conducts electricity; it just does not react.",
              vi: "‘Trơ’ không có nghĩa là ‘không phải kim loại’. Vàng vẫn là kim loại sáng bóng, dẫn điện; chỉ là nó không phản ứng." },
      anim: { kind: "sort", cap: { en: "Which metals react with oxygen, and which are inert?", vi: "Kim loại nào phản ứng với oxygen, kim loại nào trơ?" },
        bins: [{ icon: "🔥", en: "Reacts with oxygen", vi: "Phản ứng với oxygen" }, { icon: "😴", en: "Inert", vi: "Trơ" }],
        items: [{ icon: "🪶", en: "magnesium", vi: "magnesium", bin: 0 }, { icon: "🥇", en: "gold", vi: "vàng", bin: 1 }, { icon: "🔩", en: "iron", vi: "iron", bin: 0 }, { icon: "🧈", en: "sodium", vi: "sodium", bin: 0 }] }
    },
    "8.3:6": {
      why: { en: "Rusting is a slow oxidation of iron. Over days and weeks, iron atoms on the surface combine with oxygen from damp air to make iron oxide, the orange-brown flaky solid we call rust. Unlike the oxide on aluminium, rust is crumbly, so it falls off and fresh iron underneath keeps rusting.",
             vi: "Gỉ sắt là sự oxi hóa chậm của sắt. Qua nhiều ngày, nhiều tuần, nguyên tử sắt trên bề mặt kết hợp với oxygen trong không khí ẩm thành iron oxide – chất rắn màu nâu cam, bở vụn mà ta gọi là gỉ. Khác lớp oxide trên nhôm, gỉ bở nên bong ra, phần sắt mới bên dưới lại tiếp tục **bị gỉ (rusts)**." },
      eg: { en: "A bicycle left out in the rainy season gets orange-brown spots on its chain and spokes.",
            vi: "Chiếc xe đạp để ngoài trời mùa mưa bị nổi những đốm nâu cam ở xích và nan hoa." },
      trap: { en: "Rust is not dirt stuck on the iron. It is the iron itself, changed into a new substance, iron oxide.",
              vi: "Gỉ không phải bụi bẩn bám trên sắt. Đó chính là sắt đã biến thành chất mới, iron oxide." },
      anim: { kind: "react", cap: { en: "Slow oxidation: iron turns into orange-brown rust", vi: "Oxi hóa chậm: sắt biến thành gỉ nâu cam" },
        in: [{ icon: "🔩", en: "iron", vi: "iron" }, { icon: "💨", en: "oxygen", vi: "oxygen" }], out: [{ icon: "🟫", en: "iron oxide (rust)", vi: "iron oxide (gỉ)" }],
        arrow: { en: "water needed", vi: "cần nước" }, signs: ["colour"] }
    },
    "8.3:7": {
      why: { en: "Iron is used for bridges and buildings because it is strong. Rust is weak and crumbly, so every bit of iron that rusts is strength lost. Rusting needs water as well as oxygen: water does not appear in the word equation, but without it the reaction does not happen. Because iron is not very reactive, the damage builds up slowly over years.",
             vi: "Sắt được dùng làm cầu, làm nhà vì nó bền chắc. Gỉ thì yếu và bở, nên mỗi phần sắt bị gỉ là một phần độ bền mất đi. Gỉ cần cả nước lẫn oxygen: nước không có trong phương trình chữ, nhưng thiếu nước thì phản ứng không xảy ra. Vì sắt không hoạt động mạnh, hư hại tích lại chậm qua nhiều năm – cho đến lúc công trình có thể **sụp đổ (collapses)**." },
      eg: { en: "Old iron balconies and railings in humid coastal towns are checked and repainted often for safety.",
            vi: "Ban công và lan can sắt cũ ở các thị trấn ven biển ẩm ướt phải được kiểm tra và sơn lại thường xuyên cho an toàn." },
      ask: { q: { en: "An iron key is kept in a sealed jar of perfectly dry air for a year. Will it rust? Why?", vi: "Một chiếc chìa khóa sắt để trong lọ kín chứa không khí hoàn toàn khô suốt một năm. Nó có bị gỉ không? Vì sao?" },
             a: { en: "No (or hardly at all): there is oxygen but no water, and rusting needs both.", vi: "Không (hoặc hầu như không): có oxygen nhưng không có nước, mà gỉ cần cả hai." } }
    },
    "8.3:8": {
      why: { en: "Each tube removes one possible cause and keeps the others. If a nail does not rust when something is missing, that thing must be needed for rusting. Using new nails of the same type in every tube makes sure that only the conditions differ, not the nails.",
             vi: "Mỗi ống loại bỏ một nguyên nhân có thể và giữ nguyên những thứ khác. Nếu đinh không gỉ khi thiếu một thứ nào đó, thì thứ đó cần cho sự gỉ. Dùng đinh mới cùng loại ở mọi ống để chỉ có điều kiện là khác nhau, không phải chiếc đinh." },
      eg: { en: "A doctor finding what causes an allergy removes one food at a time and watches what changes.",
            vi: "Bác sĩ tìm nguyên nhân dị ứng bằng cách bỏ từng món ăn một rồi xem điều gì thay đổi." },
      trap: { en: "Boiled water with oil on top is not completely free of air, which is why a little rust can still appear there.",
              vi: "Nước đun sôi phủ dầu không hoàn toàn hết không khí, vì thế vẫn có thể thấy gỉ một chút." },
      anim: { kind: "sort", cap: { en: "The four tubes after a few weeks, as the book reports", vi: "Bốn ống nghiệm sau vài tuần, theo kết quả trong sách" },
        bins: [{ icon: "🟫", en: "Rust", vi: "Có gỉ" }, { icon: "✨", en: "No rust", vi: "Không gỉ" }],
        items: [{ icon: "1️⃣", en: "moist air", vi: "không khí ẩm", bin: 0 }, { icon: "2️⃣", en: "water and air", vi: "nước và không khí", bin: 0 },
          { icon: "3️⃣", en: "dry air", vi: "không khí khô", bin: 1 }, { icon: "4️⃣", en: "boiled water, oil", vi: "nước sôi, dầu", bin: 0 }] }
    },
    "8.3:9": {
      why: { en: "Rusting needs oxygen (and water) to reach the iron, so the simplest protection is a barrier. Paint covers the surface. Galvanising covers it with a layer of zinc. While the coating is unbroken, the oxygen in the air cannot reach the iron, so it cannot rust.",
             vi: "Gỉ chỉ xảy ra khi oxygen (và nước) chạm tới sắt, nên cách bảo vệ đơn giản nhất là một lớp rào chắn. Sơn phủ kín bề mặt. Mạ kẽm phủ lên sắt một lớp zinc. Khi lớp phủ còn nguyên, oxygen trong không khí không chạm được tới sắt, nên sắt không gỉ." },
      eg: { en: "Corrugated roofs (tôn) on many Vietnamese houses are galvanised steel: the zinc layer keeps them from rusting in the rain.",
            vi: "Tấm tôn lợp mái nhiều nhà ở Việt Nam là thép mạ kẽm: lớp kẽm giúp chúng không gỉ dưới mưa." },
      trap: { en: "A scratch matters: once paint is chipped, air and water reach the iron there and rust can start under the paint.",
              vi: "Vết xước rất quan trọng: khi sơn bị tróc, không khí và nước chạm tới sắt ở đó và gỉ có thể bắt đầu ngay dưới lớp sơn." },
      anim: { kind: "chain", cap: { en: "A coating keeps oxygen away from the iron", vi: "Lớp phủ giữ oxygen tránh xa sắt" }, token: "💨",
        items: [{ icon: "💨", en: "oxygen in air", vi: "oxygen trong không khí" }, { icon: "🎨", en: "paint or zinc layer", vi: "lớp sơn hoặc kẽm" }, { icon: "🔩", en: "iron stays safe", vi: "sắt được an toàn" }],
        arrows: [{ en: "blocked by", vi: "bị chặn bởi" }, { en: "protects", vi: "bảo vệ" }] }
    },
    // ───────────── 8.4 Reactions of metals with water ─────────────
    "8.4:1": {
      why: { en: "Many metals left in air already wear a thin coat of oxide. That coat sits between the metal and the water, so a reaction can be hidden or slowed. Rubbing with **sandpaper** removes it and lets fresh metal touch the water. Waiting, and trying hot water, gives slow reactions a chance to show.",
             vi: "Nhiều kim loại để ngoài không khí đã có sẵn một lớp oxide mỏng. Lớp này nằm giữa kim loại và nước, nên phản ứng có thể bị che khuất hoặc chậm lại. Chà bằng **giấy nhám (sandpaper)** sẽ bỏ lớp này, cho kim loại mới chạm vào nước. Chờ lâu hơn và thử nước nóng cho các phản ứng chậm cơ hội lộ ra." },
      eg: { en: "Before soldering, an electrician scrapes the wire until it is bright, for the same reason.",
            vi: "Trước khi hàn, thợ điện cạo đầu dây cho sáng bóng, cũng vì lí do đó." },
      trap: { en: "No bubbles in the first seconds does not prove ‘no reaction’. Some metals react so slowly you must wait or warm the water.",
              vi: "Không thấy bọt trong vài giây đầu chưa chứng minh ‘không phản ứng’. Có kim loại phản ứng rất chậm, phải chờ hoặc dùng nước ấm." },
      anim: { kind: "chain", cap: { en: "Clean the metal so it really meets the water", vi: "Làm sạch kim loại để nó thật sự gặp nước" }, token: "🧽",
        items: [{ icon: "🌫️", en: "metal with oxide", vi: "kim loại có oxide" }, { icon: "🧽", en: "rub with sandpaper", vi: "chà giấy nhám" }, { icon: "✨", en: "clean metal", vi: "kim loại sạch" }, { icon: "💧", en: "into water", vi: "thả vào nước" }] }
    },
    "8.4:2": {
      why: { en: "**Reactivity** means how readily a metal reacts. In water you can judge it by what you see: how many bubbles, how fast, how hot, and whether cold water is enough or hot water or steam is needed. Listing the metals from the most to the least reactive turns all those observations into one clear order.",
             vi: "**Khả năng phản ứng (reactivity)** là mức độ dễ phản ứng của kim loại. Trong nước, em đánh giá qua những gì nhìn thấy: bao nhiêu bọt khí, nhanh hay chậm, nóng đến đâu, và nước lạnh đã đủ chưa hay phải dùng nước nóng, hơi nước. Xếp kim loại từ mạnh nhất đến yếu nhất biến mọi quan sát đó thành một thứ tự rõ ràng." },
      eg: { en: "Ranking runners in a race: you watch who finishes first, not who looks strongest at the start.",
            vi: "Xếp hạng người chạy trong cuộc đua: em xem ai về đích trước, chứ không xem ai trông khỏe nhất lúc xuất phát." },
      ask: { q: { en: "Metal P fizzes quickly in cold water; metal Q only fizzes slowly in hot water. Which is higher in the order?", vi: "Kim loại P sủi bọt nhanh trong nước lạnh; kim loại Q chỉ sủi bọt chậm trong nước nóng. Kim loại nào đứng trên trong thứ tự?" },
             a: { en: "P: it reacts faster and needs less help (cold water is enough), so it is more reactive.", vi: "P: nó phản ứng nhanh hơn và không cần trợ giúp (nước lạnh là đủ), nên hoạt động mạnh hơn." } }
    },
    "8.4:3": {
      why: { en: "Sodium and potassium react with water so fast that the heat cannot escape quickly enough. With potassium, the reaction gets hot enough to set fire to the hydrogen it is making. That is far too dangerous for a class, and it is why these metals live under oil, away from even the water vapour in the air.",
             vi: "Sodium và potassium phản ứng với nước nhanh đến mức nhiệt không kịp thoát ra. Với potassium, phản ứng nóng đến mức làm cháy chính khí hydrogen nó đang tạo ra. Điều đó quá nguy hiểm cho lớp học, và đó là lí do các kim loại này được ngâm trong dầu, tránh cả hơi nước trong không khí." },
      eg: { en: "Teachers show these reactions only in a tiny piece, behind a safety screen, or on a video.",
            vi: "Thầy cô chỉ cho xem các phản ứng này với mẩu rất nhỏ, sau tấm chắn an toàn, hoặc qua video." },
      trap: { en: "The flame is not the metal burning in water. It is the hydrogen gas catching fire because of the heat.",
              vi: "Ngọn lửa không phải kim loại cháy trong nước. Đó là khí hydrogen bốc cháy vì nhiệt độ cao." },
      anim: { kind: "react", cap: { en: "So much heat that the hydrogen catches fire", vi: "Nhiệt nhiều đến mức hydrogen bốc cháy" },
        in: [{ icon: "🟣", en: "potassium", vi: "potassium" }, { icon: "💧", en: "water", vi: "nước" }],
        out: [{ icon: "🧴", en: "potassium hydroxide", vi: "potassium hydroxide" }, { icon: "🔥", en: "hydrogen (burning)", vi: "hydrogen (cháy)" }],
        signs: ["heat", "gas", "light"] }
    },
    "8.4:4": {
      why: { en: "Every metal that reacts with water follows one pattern. The metal takes the place of some of the hydrogen in the water: a **metal hydroxide** forms, and the hydrogen is set free as a gas. So the bubbles you see are hydrogen, whatever the metal.",
             vi: "Mọi kim loại phản ứng với nước đều theo một quy luật. Kim loại thế chỗ một phần hydrogen trong nước: tạo ra **hydroxide kim loại (metal hydroxide)**, còn hydrogen được giải phóng thành khí. Vì vậy bọt khí em thấy là hydrogen, dù kim loại là gì." },
      eg: { en: "Potassium in water: potassium + water → potassium hydroxide + hydrogen.",
            vi: "Potassium trong nước: potassium + water → potassium hydroxide + hydrogen." },
      trap: { en: "With water the product is a hydroxide, but with oxygen it is an oxide. Check what the metal reacted with.",
              vi: "Với nước, sản phẩm là hydroxide; với oxygen, sản phẩm là oxide. Hãy xem kim loại đã phản ứng với chất gì." },
      anim: { kind: "react", cap: { en: "One pattern for metals reacting with water", vi: "Một quy luật cho kim loại phản ứng với nước" },
        in: [{ icon: "🔩", en: "metal", vi: "kim loại" }, { icon: "💧", en: "water", vi: "nước" }], out: [{ icon: "🧴", en: "metal hydroxide", vi: "hydroxide kim loại" }, { icon: "🎈", en: "hydrogen", vi: "hydrogen" }],
        signs: ["gas"] }
    },
    "8.4:5": {
      why: { en: "Calcium and magnesium react gently enough to watch safely. The upturned funnel catches the gas as it rises from the metal and guides it into a test tube full of water. Gas collects at the top and pushes the water down and out, so you can see, and measure, how much gas was made.",
             vi: "Calcium và magnesium phản ứng đủ nhẹ nhàng để quan sát an toàn. Phễu úp ngược hứng khí bay lên từ kim loại và dẫn vào ống nghiệm đầy nước. Khí tụ ở đỉnh ống, đẩy nước xuống và ra ngoài, nên em thấy được – và đo được – lượng khí đã tạo ra." },
      eg: { en: "An upside-down glass pushed into a basin traps air at the top in the same way.",
            vi: "Úp ngược một chiếc cốc ấn xuống chậu nước, không khí cũng bị giữ lại ở đáy cốc theo cách tương tự." },
      trap: { en: "The water level going down in the tube does not mean water is being used up. Gas is taking its place.",
              vi: "Mực nước trong ống hạ xuống không có nghĩa là nước bị dùng hết. Khí đang chiếm chỗ của nước." },
      anim: { kind: "chain", cap: { en: "Collecting the gas by pushing water out of a tube", vi: "Thu khí bằng cách đẩy nước ra khỏi ống" }, token: "🫧",
        items: [{ icon: "⚪", en: "calcium in water", vi: "calcium trong nước" }, { icon: "🔻", en: "upturned funnel", vi: "phễu úp ngược" }, { icon: "🧪", en: "gas fills the tube", vi: "khí đầy ống" }],
        arrows: [{ en: "bubbles rise", vi: "bọt bay lên" }, { en: "water out", vi: "nước ra" }] }
    },
    "8.4:6": {
      why: { en: "Steam is water as a very hot gas. Some metals, such as magnesium, react only very slowly with liquid water but react strongly with steam. Note the product changes too: with steam magnesium makes magnesium oxide and hydrogen. The hydrogen escapes from the tube and can be lit.",
             vi: "Steam là nước ở thể khí rất nóng. Một số kim loại như magnesium phản ứng rất chậm với nước lỏng nhưng phản ứng mạnh với hơi nước nóng. Để ý sản phẩm cũng khác: với steam, magnesium tạo ra magnesium oxide và hydrogen. Hydrogen thoát ra khỏi ống và đốt cháy được." },
      eg: { en: "In the experiment the wet ceramic wool is heated now and then, so it keeps making steam that flows over the hot ribbon.",
            vi: "Trong thí nghiệm, bông gốm ướt thỉnh thoảng được hơ nóng để liên tục tạo hơi nước chạy qua dải magnesium đang nóng." },
      ask: { q: { en: "What are the two products when magnesium reacts with steam?", vi: "Hai sản phẩm khi magnesium phản ứng với hơi nước nóng là gì?" },
             a: { en: "Magnesium oxide and hydrogen.", vi: "Magnesium oxide và hydrogen." } },
      anim: { kind: "react", cap: { en: "Magnesium with steam gives an oxide, not a hydroxide", vi: "Magnesium với hơi nước nóng tạo oxide, không phải hydroxide" },
        in: [{ icon: "🪶", en: "magnesium", vi: "magnesium" }, { icon: "♨️", en: "steam", vi: "hơi nước nóng" }], out: [{ icon: "⚪", en: "magnesium oxide", vi: "magnesium oxide" }, { icon: "🎈", en: "hydrogen", vi: "hydrogen" }],
        arrow: { en: "heat", vi: "đun nóng" }, signs: ["gas", "light"] }
    },
    "8.4:7": {
      why: { en: "Chemists add state symbols to show the form of a substance: (g) means gas. Steam and water vapour are both water as a gas, but they are not the same thing in everyday use: steam comes from boiling water and is very hot, while water vapour is the water spread through the air around us at ordinary temperatures.",
             vi: "Các nhà hóa học thêm kí hiệu trạng thái để cho biết chất ở dạng nào: (g) là thể khí. Steam và water vapour đều là nước ở thể khí nhưng khác nhau khi dùng hằng ngày: steam sinh ra khi đun sôi nước và rất nóng, còn water vapour là hơi nước lẫn trong không khí xung quanh ở nhiệt độ bình thường." },
      eg: { en: "The jet from a boiling kettle is steam; the dampness in the air on a nồm day is water vapour.",
            vi: "Luồng phụt ra từ ấm nước sôi là steam; độ ẩm trong không khí những ngày nồm là water vapour." },
      trap: { en: "The white cloud above a kettle is not steam itself: it is tiny drops of liquid water. Real steam is invisible.",
              vi: "Đám mây trắng phía trên ấm nước không phải bản thân steam: đó là các giọt nước lỏng li ti. Steam thật thì không nhìn thấy." }
    },
    // ───────────── 8.5 Reactions of metals with dilute acids ─────────────
    "8.5:1": {
      why: { en: "When magnesium meets dilute hydrochloric acid, it fizzes because hydrogen gas forms, and the tube warms because the reaction is exothermic. The other product, magnesium chloride, stays dissolved in the liquid. Chemists call it a **salt**: a compound made when a metal takes the place of hydrogen in an acid.",
             vi: "Khi magnesium gặp hydrochloric acid loãng, nó sủi bọt vì khí hydrogen tạo thành, và ống nghiệm ấm lên vì phản ứng tỏa nhiệt. Sản phẩm còn lại, magnesium chloride, tan trong chất lỏng. Các nhà hóa học gọi đó là **muối (salt)**: hợp chất tạo ra khi kim loại thế chỗ hydrogen trong acid." },
      eg: { en: "If you let the liquid evaporate afterwards, white crystals of magnesium chloride are left behind.",
            vi: "Nếu sau đó để chất lỏng bay hơi, sẽ còn lại các tinh thể trắng magnesium chloride." },
      trap: { en: "A ‘salt’ in chemistry is not only kitchen salt. Magnesium chloride is a salt even though you would never cook with it.",
              vi: "‘Muối’ trong hóa học không chỉ là muối ăn. Magnesium chloride là một muối dù em chẳng bao giờ nấu ăn bằng nó." },
      anim: { kind: "react", cap: { en: "Fizzing and warming: a salt and hydrogen form", vi: "Sủi bọt và nóng lên: tạo ra muối và hydrogen" },
        in: [{ icon: "🪶", en: "magnesium", vi: "magnesium" }, { icon: "🧪", en: "hydrochloric acid", vi: "hydrochloric acid" }], out: [{ icon: "🧂", en: "magnesium chloride", vi: "magnesium chloride" }, { icon: "🎈", en: "hydrogen", vi: "hydrogen" }],
        signs: ["gas", "heat"] }
    },
    "8.5:2": {
      why: { en: "Metals that react with acids all follow one pattern: metal + acid → salt + hydrogen. The name of the salt comes from both parents: the first word is the metal, the second comes from the acid. Hydrochloric acid gives chlorides, so zinc with hydrochloric acid gives zinc chloride.",
             vi: "Các kim loại phản ứng với acid đều theo một quy luật: kim loại + acid → muối + hydrogen. Tên muối lấy từ cả hai ‘bố mẹ’: từ đầu là tên kim loại, từ sau đến từ acid. Hydrochloric acid cho muối chloride, nên zinc với hydrochloric acid cho zinc chloride." },
      eg: { en: "Iron with dilute hydrochloric acid: iron + hydrochloric acid → iron chloride + hydrogen.",
            vi: "Sắt với hydrochloric acid loãng: iron + hydrochloric acid → iron chloride + hydrogen." },
      ask: { q: { en: "Calcium reacts with dilute hydrochloric acid. Name the salt that forms.", vi: "Calcium phản ứng với hydrochloric acid loãng. Gọi tên muối tạo thành." },
             a: { en: "Calcium chloride (the metal's name, then ‘chloride’ from hydrochloric acid).", vi: "Calcium chloride (tên kim loại, sau đó là ‘chloride’ từ hydrochloric acid)." } },
      anim: { kind: "react", cap: { en: "One pattern for metals with acids", vi: "Một quy luật cho kim loại với acid" },
        in: [{ icon: "🔩", en: "metal", vi: "kim loại" }, { icon: "🧪", en: "acid", vi: "acid" }], out: [{ icon: "🧂", en: "salt", vi: "muối" }, { icon: "🎈", en: "hydrogen", vi: "hydrogen" }],
        signs: ["gas"] }
    },
    "8.5:3": {
      why: { en: "**Reagents** are the chemicals you use to make a reaction happen. Choosing them is part of science, not only following a list: a reagent that is too strong, or a metal that is too reactive, can make a test dangerous; one that does nothing gives you no results. The same goes for equipment and protection.",
             vi: "**Thuốc thử (reagents)** là các hóa chất em dùng để tạo ra phản ứng. Chọn chúng là một phần của khoa học, không chỉ là làm theo danh sách: thuốc thử quá mạnh hay kim loại quá hoạt động có thể làm phép thử nguy hiểm; chất không phản ứng gì thì chẳng cho kết quả. Dụng cụ và đồ bảo hộ cũng vậy." },
      eg: { en: "A cook chooses the right pan and the right heat for each dish; a scientist chooses the right reagents for each test.",
            vi: "Người nấu chọn đúng chảo và đúng lửa cho mỗi món; nhà khoa học chọn đúng thuốc thử cho mỗi phép thử." },
      trap: { en: "More protection is not always the answer. A good plan first removes the danger, for example by choosing a safer reagent.",
              vi: "Thêm đồ bảo hộ không phải lúc nào cũng là cách giải quyết. Kế hoạch tốt trước hết loại bỏ mối nguy, ví dụ chọn thuốc thử an toàn hơn." }
    },
    "8.5:4": {
      why: { en: "Before you start, you decide three kinds of thing: what you will change (the metal), what you will keep the same (the acid, its volume, the size of the pieces), and what you will observe or measure to judge reactivity. A results table and a safety plan written beforehand make the practical calm and fair.",
             vi: "Trước khi làm, em quyết định ba loại việc: thay đổi gì (kim loại), giữ nguyên gì (loại acid, thể tích acid, kích thước mẩu kim loại), và quan sát, đo gì để đánh giá khả năng phản ứng. Bảng kết quả và kế hoạch an toàn viết sẵn giúp buổi thực hành bình tĩnh và công bằng." },
      eg: { en: "Planning a trip: choose where to go, what stays fixed (budget, date), and how you will know it went well.",
            vi: "Lập kế hoạch đi chơi: chọn nơi đến, giữ cố định những gì (kinh phí, ngày đi), và biết thế nào là chuyến đi thành công." },
      ask: { q: { en: "Name one clue you could watch to decide which metal is most reactive in acid.", vi: "Nêu một dấu hiệu em có thể quan sát để biết kim loại nào hoạt động mạnh nhất trong acid." },
             a: { en: "For example: how fast the bubbles form, or how much the temperature rises in the same time.", vi: "Ví dụ: bọt khí tạo ra nhanh đến đâu, hoặc nhiệt độ tăng bao nhiêu trong cùng một khoảng thời gian." } },
      anim: { kind: "chain", cap: { en: "From plan to results", vi: "Từ kế hoạch đến kết quả" }, token: "📝",
        items: [{ icon: "📝", en: "write the plan", vi: "viết kế hoạch" }, { icon: "👩‍🏫", en: "teacher checks", vi: "giáo viên kiểm tra" }, { icon: "🧪", en: "carry out tests", vi: "tiến hành thử" }, { icon: "📋", en: "record results", vi: "ghi kết quả" }] }
    },
    "8.5:5": {
      why: { en: "Working methodically means doing every test the same way and writing results down straight away. Then differences between the tubes come from the metals, not from mistakes. Comparing the amount of bubbling in tubes side by side is a quick way to see which metal reacts most.",
             vi: "Làm có phương pháp nghĩa là mọi lần thử đều làm giống nhau và ghi kết quả ngay. Khi đó sự khác nhau giữa các ống đến từ kim loại, chứ không phải từ sai sót. So lượng bọt khí trong các ống đặt cạnh nhau là cách nhanh để thấy kim loại nào phản ứng mạnh nhất." },
      eg: { en: "Testing five phone chargers fairly: use the same phone, the same starting battery and the same time for each.",
            vi: "Thử năm cục sạc điện thoại công bằng: dùng cùng điện thoại, cùng mức pin ban đầu, cùng thời gian cho mỗi cục." },
      trap: { en: "Writing results from memory at the end often mixes tubes up. Record each observation as soon as you see it.",
              vi: "Đợi cuối buổi mới ghi theo trí nhớ thì dễ lẫn các ống. Hãy ghi mỗi quan sát ngay khi thấy." }
    },
    "8.5:6": {
      why: { en: "One investigation gives part of the picture. Putting the oxygen, water and acid results together, and checking them against other groups, gives an order you can trust. Metals you could not test safely can still be fitted in from what is known about them, such as how they behave in air.",
             vi: "Một cuộc khảo sát chỉ cho một phần bức tranh. Gộp kết quả với oxygen, nước và acid, rồi đối chiếu với các nhóm khác, sẽ cho thứ tự đáng tin. Những kim loại không thử được an toàn vẫn có thể xếp vào nhờ những gì đã biết về chúng, chẳng hạn cách chúng biến đổi trong không khí." },
      eg: { en: "A league table becomes fairer when it uses all the matches of the season, not just one game.",
            vi: "Bảng xếp hạng bóng đá công bằng hơn khi dùng mọi trận trong mùa giải, không chỉ một trận." },
      ask: { q: { en: "Why is a class order more trustworthy than the order from one group?", vi: "Vì sao thứ tự của cả lớp đáng tin hơn thứ tự của một nhóm?" },
             a: { en: "Many repeats make one group's mistakes easy to spot, so the agreed order is more reliable.", vi: "Nhiều lần lặp lại giúp dễ phát hiện sai sót của một nhóm, nên thứ tự thống nhất đáng tin cậy hơn." } }
    },
    "8.5:7": {
      why: { en: "A risk assessment asks: what could go wrong, how likely is it, and how bad would it be? You already do this without noticing when you cross a road. In a laboratory the hazards are new to you, such as acids, flames and glass, so the rules write down the safe habits for you.",
             vi: "Đánh giá rủi ro là tự hỏi: điều gì có thể xảy ra, khả năng bao nhiêu, và hậu quả nặng đến đâu? Em vẫn làm việc này mà không để ý mỗi khi qua đường. Trong phòng thí nghiệm, mối nguy còn mới với em – acid, lửa, đồ thủy tinh – nên các quy định ghi sẵn những thói quen an toàn." },
      eg: { en: "Tying back long hair near a Bunsen burner is like wearing a helmet on a motorbike: a small habit that prevents a big accident.",
            vi: "Buộc gọn tóc dài khi đứng gần đèn Bunsen cũng như đội mũ bảo hiểm khi đi xe máy: một thói quen nhỏ ngăn tai nạn lớn." },
      trap: { en: "‘Nothing has gone wrong so far’ does not make an action safe. A risk is about what could happen, not what has happened.",
              vi: "‘Từ trước tới giờ chưa sao’ không làm một việc trở nên an toàn. Rủi ro là điều có thể xảy ra, không phải điều đã xảy ra." },
      anim: { kind: "sort", cap: { en: "Safe habit or unsafe action in the lab?", vi: "Thói quen an toàn hay hành động nguy hiểm trong phòng thí nghiệm?" },
        bins: [{ icon: "✅", en: "Safe", vi: "An toàn" }, { icon: "⛔", en: "Unsafe", vi: "Nguy hiểm" }],
        items: [{ icon: "🥽", en: "safety glasses on", vi: "đeo kính bảo hộ", bin: 0 }, { icon: "🍔", en: "eat in the lab", vi: "ăn trong phòng TN", bin: 1 }, { icon: "🏃", en: "run in the lab", vi: "chạy giữa các bàn", bin: 1 },
          { icon: "💇", en: "tie long hair back", vi: "buộc gọn tóc dài", bin: 0 }, { icon: "👅", en: "taste a chemical", vi: "nếm hóa chất", bin: 1 }, { icon: "🧤", en: "use tongs", vi: "dùng kẹp gắp", bin: 0 }] }
    }
  }
});
