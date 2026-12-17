// 🧠 Concept map — Unit 8 Chemical reactions (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 8, full: true,
  // Only pure class activities (starters, posters, sharing, checking a plan) or questions with no new fact
  skip: [
    "8.1:0.2", "8.1:4.1", "8.1:8.3", "8.1:8.4", "8.1:9.4",
    "8.2:0", "8.2:4.2", "8.2:6.4", "8.2:10.3",
    "8.3:0", "8.3:1.4",
    "8.4:0", "8.4:2.0", "8.4:2.1", "8.4:4.1", "8.4:5.3", "8.4:7.3",
    "8.5:0", "8.5:2.1", "8.5:4.3", "8.5:5.2", "8.5:6.3", "8.5:6.4", "8.5:7.2", "8.5:7.3"
  ],
  root: { vi: "Phản ứng hóa học", en: "Chemical reactions", icon: "⚗️",
    note: { vi: "Phản ứng hóa học có thể tỏa nhiệt hoặc thu nhiệt; kim loại phản ứng với oxygen, nước và acid ở những mức độ khác nhau.",
            en: "Chemical reactions can give out or take in heat; metals react with oxygen, water and acids to different degrees." },
    n: [
    // ───────────── 8.1 Exothermic reactions ─────────────
    { id: "s81", vi: "Phản ứng tỏa nhiệt", en: "Exothermic reactions", icon: "🔥", sec: "8.1",
      note: { vi: "Phản ứng giải phóng nhiệt năng ra môi trường: sự cháy, kim loại với nước hoặc acid.",
              en: "Reactions that give out thermal energy to the surroundings: burning, metals with water or acid." }, n: [
      { id: "charc", vi: "Than cháy", en: "Burning charcoal", icon: "🪵", src: "8.1:0", lead: { en: "starts with", vi: "bắt đầu với" },
        note: { vi: "Khi than (carbon) cháy, carbon kết hợp với oxygen tạo ra carbon dioxide.",
                en: "When charcoal (carbon) burns, the carbon joins with oxygen and makes carbon dioxide." }, n: [
        { vi: "Phương trình chữ", en: "Word equation", icon: "📝", src: "8.1:0.0", lead: { en: "=", vi: "=" },
          note: { vi: "carbon + oxygen → carbon dioxide", en: "carbon + oxygen → carbon dioxide" } },
        { vi: "Mô hình hạt", en: "Particle model", icon: "⚛️", src: "8.1:0.1", lead: { en: "is shown by", vi: "được vẽ bằng" },
          note: { vi: "Nguyên tử carbon và oxygen nối với nhau theo cách mới, tạo thành hạt carbon dioxide.",
                  en: "Carbon and oxygen atoms join in a new way to make a particle of carbon dioxide." } }
      ] },
      { id: "fuel", vi: "Nhiên liệu", en: "Fuel", icon: "⛽", src: "8.1:1", lead: { en: "burns as", vi: "cháy là" },
        note: { vi: "Sự cháy là phản ứng hóa học: một chất kết hợp với oxygen. Chất đó là **nhiên liệu (fuel)**.",
                en: "Burning is a chemical reaction in which a substance combines with oxygen. That substance is a **fuel**." }, n: [
        { vi: "Kho năng lượng hóa học", en: "Store of chemical energy", icon: "🔋", src: ["8.1:1.0", "8.1:1.1"], lead: { en: "is a", vi: "là" },
          note: { vi: "Cháy là phản ứng hóa học kèm thay đổi năng lượng. Nhiên liệu: than củi, gỗ, than đá, khí thiên nhiên, dầu.",
                  en: "Burning is a reaction with energy changes. Fuels: charcoal, wood, coal, natural gas and oil." } },
        { vi: "Tam giác lửa", en: "Fire triangle", icon: "🔺", src: "8.1:1.2", lead: { en: "needs", vi: "cần" },
          note: { vi: "Lửa cần đủ ba thứ: oxygen, nhiên liệu và nhiệt.", en: "A fire needs all three: oxygen, fuel and heat." } },
        { id: "comb", vi: "Sự đốt cháy", en: "Combustion", icon: "🔥", src: "8.1:3", lead: { en: "is also called", vi: "còn gọi là" },
          note: { vi: "**Sự đốt cháy (combustion)** là tên khác của sự cháy.", en: "**Combustion** is another word for burning." }, n: [
          { vi: "Nguyên tử nối lại", en: "Atoms join anew", icon: "🔗", src: "8.1:3.0", lead: { en: "→ first", vi: "→ trước hết" },
            note: { vi: "Nguyên tử carbon và oxygen liên kết với nhau theo cách mới.", en: "Carbon and oxygen atoms bond together in new ways." } },
          { vi: "Nhiệt độ tăng", en: "Temperature rises", icon: "🌡️", src: "8.1:3.1", lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Năng lượng hóa học chuyển thành nhiệt năng nên nhiệt độ tăng lên.", en: "Chemical energy becomes thermal energy, so the temperature goes up." } }
        ] }
      ] },
      { vi: "Năng lượng tiêu tán", en: "Energy dissipates", icon: "💨", src: "8.1:2", lead: { en: "releases", vi: "giải phóng" },
        note: { vi: "Nhiên liệu cháy: năng lượng hóa học → nhiệt năng, quang năng, năng lượng âm thanh, rồi **tiêu tán (dissipate)** ra xung quanh.",
                en: "A burning fuel turns chemical energy into thermal, light and sound energy, which **dissipate** into the surroundings." }, n: [
        { vi: "Tiêu tán = lan ra", en: "Dissipate = spread out", icon: "↔️", src: "8.1:2.0", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Tiêu tán là lan tỏa ra môi trường xung quanh.", en: "To dissipate is to spread out into the surroundings." } },
        { vi: "Than hồng", en: "Glowing charcoal", icon: "🟠", src: "8.1:2.1", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Ảnh: than đang cháy vừa phát sáng vừa tỏa nhiệt.", en: "Photo: burning charcoal giving out both light and heat." } }
      ] },
      { id: "exo", vi: "Phản ứng tỏa nhiệt", en: "Exothermic reaction", icon: "♨️", src: "8.1:4", lead: { en: "is an", vi: "là một" },
        note: { vi: "**Phản ứng tỏa nhiệt (exothermic reaction)**: phản ứng hóa học giải phóng nhiệt năng.",
                en: "An **exothermic reaction** is a chemical reaction that gives out thermal energy." }, n: [
        { vi: "Sự cháy là một ví dụ", en: "Burning is one", icon: "🔥", src: "8.1:4.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Mọi sự cháy đều là phản ứng tỏa nhiệt.", en: "Every kind of burning is an exothermic reaction." } }
      ] },
      { id: "rocket", vi: "Tên lửa hydrogen", en: "Hydrogen rocket", icon: "🚀", src: "8.1:5", lead: { en: "powers a", vi: "đẩy" },
        note: { vi: "Hydrogen cháy trong oxygen tạo ra nước và tỏa đủ năng lượng để đẩy chai nhựa lao đi như tên lửa.",
                en: "Hydrogen burns in oxygen to make water and gives out enough energy to send a plastic bottle off like a rocket." }, n: [
        { id: "h2eq", vi: "Phương trình chữ", en: "Word equation", icon: "📝", src: "8.1:5.0", lead: { en: "=", vi: "=" },
          note: { vi: "hydrogen + oxygen → water. Hydrogen làm được nhiên liệu cho tên lửa mô hình.",
                  en: "hydrogen + oxygen → water. Hydrogen can fuel a model rocket." } },
        { vi: "Bốn dạng năng lượng", en: "Four energy forms", icon: "⚡", src: "8.1:5.1", lead: { en: "turns into", vi: "chuyển thành" },
          note: { vi: "Nguyên tử sắp xếp lại; năng lượng hóa học → động năng, nhiệt năng, năng lượng âm thanh, quang năng.",
                  en: "As the atoms rearrange, chemical energy → kinetic, thermal, sound and light energy." } },
        { vi: "Chai treo trên dây", en: "Bottle on a string", icon: "🧴", src: ["8.1:5.2", "8.1:5.3"], lead: { en: "is tested with", vi: "thử bằng" },
          note: { vi: "Chai chứa hydrogen + không khí treo trên dây căng ngang phòng; nút có hai dây điện, tia lửa cho năng lượng khởi động.",
                  en: "A bottle of hydrogen and air hangs on a string across the room; a spark from two wires in the stopper starts it." } },
        { vi: "Nút bật, chai lao đi", en: "Stopper pops, bottle flies", icon: "💥", src: "8.1:5.4", lead: { en: "→ result", vi: "→ kết quả" },
          note: { vi: "Năng lượng lớn làm nút bật ra, chai vút dọc sợi dây. Ảnh: tàu vũ trụ đang phóng.",
                  en: "So much energy is released that the stopper pops and the bottle shoots along the string. Photo: a rocket lifting off." } }
      ] },
      { id: "oxi", vi: "Phản ứng oxi hóa", en: "Oxidation reaction", icon: "🅾️", src: "8.1:6", lead: { en: "is also an", vi: "cũng là" },
        note: { vi: "Mọi phản ứng của một chất với oxygen là **phản ứng oxi hóa (oxidation reaction)**, ví dụ magnesium cháy.",
                en: "Any reaction of a substance with oxygen is an **oxidation reaction**, for example burning magnesium." }, n: [
        { vi: "Chất khác cháy", en: "Other substances burning", icon: "🕯️", src: "8.1:6.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Các chất khác cháy trong không khí cũng tỏa nhiệt.", en: "Other substances burning in air are exothermic too." } },
        { vi: "Magnesium cháy", en: "Burning magnesium", icon: "✨", src: "8.1:6.1", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "Tỏa nhiệt và ánh sáng: magnesium + oxygen → magnesium oxide.", en: "Gives out heat and light: magnesium + oxygen → magnesium oxide." } },
        { vi: "Tạo ra oxide", en: "Makes an oxide", icon: "🧱", src: "8.1:6.2", lead: { en: "makes", vi: "tạo ra" },
          note: { vi: "Chất cháy kết hợp với oxygen thành chất mới gọi là oxide.", en: "A burning substance combines with oxygen to form a new substance, an oxide." } },
        { vi: "Kính bảo hộ, kẹp", en: "Goggles and tongs", icon: "🥽", src: "8.1:6.3", lead: { en: "needs", vi: "cần" },
          note: { vi: "Ảnh: bạn đeo kính bảo hộ, dùng kẹp giữ dải magnesium đang cháy trên đèn Bunsen.",
                  en: "Photo: a learner in safety goggles holds burning magnesium ribbon in tongs over a Bunsen burner." } }
      ] },
      { id: "mwa", vi: "Kim loại + nước, acid", en: "Metals with water, acid", icon: "💧", src: "8.1:7", lead: { en: "also includes", vi: "còn gồm" },
        note: { vi: "Không chỉ sự cháy: kim loại phản ứng với nước hoặc acid cũng tỏa nhiệt.",
                en: "Not only burning: metals reacting with water or acid are exothermic too." }, n: [
        { vi: "Potassium + nước", en: "Potassium + water", icon: "🟣", src: "8.1:7.0", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "potassium + water → potassium hydroxide + hydrogen", en: "potassium + water → potassium hydroxide + hydrogen" } },
        { vi: "Liên kết bị phá vỡ", en: "Bonds break", icon: "✂️", src: "8.1:7.1", lead: { en: "→ inside", vi: "→ bên trong" },
          note: { vi: "Liên kết giữa oxygen và hydrogen trong hạt nước bị phá vỡ; nguyên tử sắp xếp lại thành sản phẩm.",
                  en: "The bonds between oxygen and hydrogen in water particles break; the atoms rearrange into the products." } },
        { vi: "Nhiệt tiêu tán", en: "Heat dissipates", icon: "🌡️", src: "8.1:7.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Năng lượng hóa học → nhiệt năng, tiêu tán ra môi trường.", en: "Chemical energy → thermal energy, which dissipates into the environment." } },
        { id: "mgac1", vi: "Magnesium + acid", en: "Magnesium + acid", icon: "🧪", src: "8.1:7.3", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "Ống nghiệm nóng lên: magnesium + hydrochloric acid → magnesium chloride + hydrogen.",
                  en: "The tube gets hot: magnesium + hydrochloric acid → magnesium chloride + hydrogen." } }
      ] },
      { vi: "Đo nhiệt tỏa ra", en: "Measuring the heat", icon: "📏", lead: { en: "is studied by", vi: "được khảo sát" },
        note: { vi: "Đo nhiệt độ trước và sau phản ứng để thấy nhiệt được tỏa ra.", en: "Measure the temperature before and after a reaction to see heat given out." }, n: [
        { id: "rise", vi: "Đo độ tăng nhiệt độ", en: "Measuring a rise", icon: "🌡️", src: "8.1:8", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Sofia và Marcus đo nhiệt độ acid trước và sau khi cho cùng một mẩu magnesium vào.",
                  en: "Sofia and Marcus measure the acid's temperature before and after adding the same piece of magnesium." }, n: [
          { vi: "Cách làm", en: "Method", icon: "🧪", src: ["8.1:8.0", "8.1:8.1"], lead: { en: "uses", vi: "dùng" },
            note: { vi: "10 cm³ hydrochloric acid loãng, đo nhiệt độ; thả mẩu magnesium giống hệt; phản ứng dừng thì đo lại.",
                    en: "10 cm³ of dilute hydrochloric acid, take its temperature; add an identical piece of magnesium; measure again when it stops." } },
          { vi: "Kết quả hai bạn", en: "Their results", icon: "📋", src: "8.1:8.2", lead: { en: "gives", vi: "cho" },
            note: { vi: "Sofia: đầu 18 °C, cuối 42 °C. Marcus: đầu 21 °C, cuối 45 °C.", en: "Sofia: start 18 °C, end 42 °C. Marcus: start 21 °C, end 45 °C." } }
        ] },
        { vi: "Thí nghiệm thăm dò", en: "Preliminary work", icon: "🔍", src: "8.1:9", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Lập kế hoạch khảo sát acid và magnesium, bắt đầu bằng **thí nghiệm thăm dò (preliminary work)**.",
                  en: "Plan an investigation into acid and magnesium, starting with **preliminary work**." }, n: [
          { vi: "Câu hỏi và thử trước", en: "Question and a trial", icon: "❓", src: ["8.1:9.0", "8.1:9.1"], lead: { en: "→ first", vi: "→ trước hết" },
            note: { vi: "Chọn câu hỏi khoa học, viết kế hoạch; làm thử phản ứng để tập đo sự thay đổi nhiệt độ và lập danh sách dụng cụ.",
                    en: "Choose a scientific question and write a plan; try the reaction to practise measuring the change, and list the equipment." } },
          { vi: "Thay đổi bao nhiêu?", en: "How big a change?", icon: "📐", src: "8.1:9.2", lead: { en: "→ finds", vi: "→ tìm ra" },
            note: { vi: "Tìm xem biến số (ví dụ chiều dài dải magnesium) phải đổi bao nhiêu mới đo được sự thay đổi nhiệt độ.",
                    en: "Find how much the variable (e.g. length of magnesium ribbon) must change to give a temperature change you can measure." } },
          { vi: "Hao phí nhiệt", en: "Heat loss", icon: "🧯", src: "8.1:9.3", lead: { en: "→ watch for", vi: "→ chú ý" },
            note: { vi: "Nhiệt tiêu tán ra môi trường nên phải nghĩ cách giảm hao phí; quyết định cách ghi, trình bày kết quả và đánh giá rủi ro.",
                    en: "Heat dissipates, so think how to reduce the loss; decide how to record and present results, and assess the risks." } }
        ] }
      ] }
    ] },
    // ───────────── 8.2 Endothermic reactions ─────────────
    { id: "s82", vi: "Phản ứng thu nhiệt", en: "Endothermic reactions", icon: "🧊", sec: "8.2",
      note: { vi: "Phản ứng và quá trình lấy nhiệt năng từ môi trường, làm xung quanh lạnh đi.",
              en: "Reactions and processes that take in thermal energy, so the surroundings get colder." }, n: [
      { id: "endo", vi: "Phản ứng thu nhiệt", en: "Endothermic reaction", icon: "❄️", src: "8.2:1", lead: { en: "is an", vi: "là" },
        note: { vi: "**Phản ứng thu nhiệt (endothermic reaction)** lấy nhiệt năng từ môi trường, dự trữ thành năng lượng hóa học trong liên kết.",
                en: "An **endothermic reaction** takes in thermal energy from the surroundings and stores it as chemical energy in bonds." }, n: [
        { vi: "Hấp thụ nhiệt", en: "Absorbs heat", icon: "⬇️", src: "8.2:1.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Phản ứng hút nhiệt năng từ môi trường xung quanh.", en: "The reaction absorbs thermal energy from around it." } },
        { vi: "Cất vào liên kết", en: "Stored in bonds", icon: "🔗", src: "8.2:1.1", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Năng lượng đó thành năng lượng hóa học trong các liên kết.", en: "That energy becomes chemical energy in the bonds." } },
        { vi: "Nhiệt độ giảm", en: "Temperature falls", icon: "📉", src: "8.2:1.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Nhiệt độ lúc cuối thấp hơn lúc đầu.", en: "The end temperature is lower than the start temperature." } }
      ] },
      { id: "citt", vi: "Thử với citric acid", en: "Citric acid test", icon: "🍋", src: "8.2:2", lead: { en: "is shown by", vi: "thấy qua" },
        note: { vi: "Cho sodium hydrogencarbonate vào nước chanh hoặc citric acid, đo nhiệt độ trước và sau.",
                en: "Add sodium hydrogencarbonate to lemon juice or citric acid; measure the temperature before and after." }, n: [
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "8.2:2.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Ống nghiệm, giá, đũa khuấy, nhiệt kế, thìa xúc, nước chanh/citric acid, sodium hydrogencarbonate, kính bảo hộ.",
                  en: "Test tube and rack, stirring rod, thermometer, spatula, lemon juice or citric acid, sodium hydrogencarbonate, safety glasses." } },
        { vi: "Nửa ống, đo nhiệt độ", en: "Half fill, measure", icon: "🌡️", src: "8.2:2.1", lead: { en: "→ step 1–2", vi: "→ bước 1–2" },
          note: { vi: "Cho acid vào khoảng nửa ống nghiệm, đo và ghi nhiệt độ.", en: "Fill the tube about halfway with the acid; measure and record the temperature." } },
        { vi: "Ba thìa, khuấy", en: "Three spatulas, stir", icon: "🥄", src: "8.2:2.2", lead: { en: "→ step 3", vi: "→ bước 3" },
          note: { vi: "Thêm ba thìa sodium hydrogencarbonate và khuấy bằng đũa, không khuấy bằng nhiệt kế.",
                  en: "Add three spatulas of sodium hydrogencarbonate and stir with the rod, never with the thermometer." } },
        { vi: "Đo lại", en: "Measure again", icon: "📋", src: "8.2:2.3", lead: { en: "→ step 4", vi: "→ bước 4" },
          note: { vi: "Đo, ghi nhiệt độ, so sánh với lúc đầu: nhiệt được tỏa ra hay lấy vào?",
                  en: "Measure and record, then compare with the start: was heat given out or taken in?" } }
      ] },
      { vi: "Phản ứng sủi bọt", en: "The fizzy reaction", icon: "🫧", src: "8.2:3", lead: { en: "e.g.", vi: "ví dụ" },
        note: { vi: "sodium hydrogencarbonate + citric acid → sodium citrate + water + carbon dioxide; ống nghiệm mát đi.",
                en: "sodium hydrogencarbonate + citric acid → sodium citrate + water + carbon dioxide; the tube feels cooler." }, n: [
        { vi: "Phương trình chữ", en: "Word equation", icon: "📝", src: "8.2:3.0", lead: { en: "=", vi: "=" },
          note: { vi: "Phương trình chữ trên mô tả phản ứng của hai chất này.", en: "The word equation above describes the reaction of these two substances." } },
        { vi: "Nhiệt vào liên kết", en: "Heat into bonds", icon: "🔗", src: "8.2:3.1", lead: { en: "takes", vi: "lấy" },
          note: { vi: "Nhiệt năng lấy từ môi trường được dự trữ trong liên kết hóa học.", en: "Thermal energy from the surroundings is stored in chemical bonds." } },
        { vi: "Ống nghiệm mát hơn", en: "Tube feels cooler", icon: "🧊", src: "8.2:3.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Môi trường quanh phản ứng giảm nhiệt độ nên tay thấy ống mát.", en: "The surroundings drop in temperature, so the tube feels cool." } },
        { vi: "Kẹo sherbet", en: "Sherbet sweets", icon: "🍬", src: "8.2:4", lead: { en: "happens in", vi: "xảy ra trong" },
          note: { vi: "Phản ứng này xảy ra ngay trong miệng: mát và sủi bọt.", en: "This reaction happens in your mouth: cool and fizzy." }, n: [
          { vi: "Bột acid + bột nở", en: "Dry acid + bicarbonate", icon: "🥄", src: "8.2:4.0", lead: { en: "is made of", vi: "gồm" },
            note: { vi: "Sherbet là hỗn hợp citric acid khô và sodium hydrogencarbonate.", en: "Sherbet is a mix of dry citric acid and sodium hydrogencarbonate." } },
          { vi: "Miệng là môi trường", en: "Mouth = surroundings", icon: "👅", src: "8.2:4.1", lead: { en: "feels cool in", vi: "mát trong" },
            note: { vi: "Hai chất tan trong nước bọt và phản ứng; miệng là ‘môi trường xung quanh’ nên thấy mát.",
                    en: "Both dissolve in saliva and react; your mouth is the ‘surroundings’, so it feels cool." } }
        ] }
      ] },
      { id: "endp", vi: "Quá trình thu nhiệt", en: "Endothermic process", icon: "🥶", src: "8.2:5", lead: { en: "≠", vi: "≠" },
        note: { vi: "Potassium chloride tan làm cốc lạnh nhưng không tạo chất mới: đó là **quá trình thu nhiệt (endothermic process)**.",
                en: "Potassium chloride dissolving makes the beaker cold but no new substance forms: an **endothermic process**." }, n: [
        { vi: "Cốc lạnh đi", en: "Beaker gets cold", icon: "🥛", src: "8.2:5.0", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Khoảng 25 cm³ nước, khuấy vào ba thìa potassium chloride: cốc lạnh đi.", en: "Stir three spatulas of potassium chloride into about 25 cm³ of water: the beaker gets cold." } },
        { vi: "Không có chất mới", en: "No new substance", icon: "🚫", src: "8.2:5.1", lead: { en: "has", vi: "có" },
          note: { vi: "Không có phản ứng: chất rắn chỉ tan thành dung dịch potassium chloride.", en: "No reaction: the solid just dissolves into potassium chloride solution." } },
        { vi: "Chất tan, dung môi", en: "Solute and solvent", icon: "🧂", src: "8.2:5.2", lead: { en: "has", vi: "có" },
          note: { vi: "Potassium chloride là chất tan (solute), nước là dung môi (solvent).", en: "Potassium chloride is the solute; water is the solvent." } },
        { vi: "Nhiệt bị lấy đi", en: "Heat taken in", icon: "⬇️", src: "8.2:5.3", lead: { en: "→ because", vi: "→ vì" },
          note: { vi: "Khi tan, chất lấy nhiệt năng từ môi trường nên cốc lạnh. Hình: thìa, nhiệt kế, đũa thủy tinh, cốc nước.",
                  en: "Dissolving takes thermal energy from the surroundings, so the beaker is cold. Diagram: spatula, thermometer, glass rod, beaker." } }
      ] },
      { id: "ice", vi: "Nước đá tan", en: "Ice melting", icon: "🧊", src: "8.2:6", lead: { en: "also includes", vi: "còn gồm" },
        note: { vi: "Nước đá tan là quá trình thu nhiệt: các hạt nhận năng lượng, dao động mạnh hơn rồi rời vị trí cố định.",
                en: "Ice melting is an endothermic process: particles take in energy, vibrate more and break free of fixed positions." }, n: [
        { vi: "Rắn → lỏng", en: "Solid → liquid", icon: "💧", src: "8.2:6.0", lead: { en: "is", vi: "là" },
          note: { vi: "Nước đá thành nước lỏng, nhiệt năng được lấy từ môi trường.", en: "Ice turns to liquid water while thermal energy is taken in." } },
        { vi: "Hạt xếp hàng", en: "Particles in rows", icon: "🟦", src: "8.2:6.1", lead: { en: "→ at first", vi: "→ lúc đầu" },
          note: { vi: "Trong nước đá, hạt xếp hàng, chỉ dao động tại chỗ; lực giữa các hạt mạnh.", en: "In ice, particles sit in rows and only vibrate in place; the forces between them are strong." } },
        { vi: "Dao động mạnh hơn", en: "Vibrate more", icon: "〰️", src: "8.2:6.2", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Hấp thụ nhiệt năng, hạt dao động ngày càng mạnh, đá bắt đầu tan.", en: "Taking in thermal energy, the particles vibrate harder and the ice starts to melt." } },
        { vi: "Trượt qua nhau", en: "Slide past each other", icon: "🌊", src: "8.2:6.3", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Đủ năng lượng, hạt thắng lực giữ và trượt qua nhau: nước đã ở thể lỏng.", en: "With enough energy they overcome the forces and slide past each other: now it is liquid." } }
      ] },
      { id: "cmp", vi: "Tỏa ra hay lấy vào", en: "Out or in?", icon: "🔄", src: "8.2:7", lead: { en: "compares", vi: "so sánh" },
        note: { vi: "Tỏa nhiệt: giải phóng nhiệt năng. Thu nhiệt: lấy nhiệt năng vào. Áp dụng cho cả phản ứng và quá trình.",
                en: "Exothermic gives thermal energy out; endothermic takes it in. This is true for reactions and for processes." }, n: [
        { id: "vex", vi: "Tỏa nhiệt", en: "Exothermic", icon: "🔥", lead: { en: "gives out", vi: "tỏa ra" },
          note: { vi: "**Tỏa nhiệt (exothermic)**: nhiệt năng đi từ phản ứng hay quá trình ra môi trường xung quanh.", en: "**Exothermic**: thermal energy goes out from the reaction or process into the surroundings." }, n: [
            { vi: "Nước sôi nguội đi", en: "Hot water cooling", icon: "♨️", src: "8.2:7.0", lead: { en: "out, e.g.", vi: "tỏa, ví dụ" },
              note: { vi: "Cốc nước sôi nguội dần, nhiệt tỏa ra xung quanh: quá trình tỏa nhiệt.", en: "A beaker of boiling water cools, giving heat to the surroundings: an exothermic process." } },
            { vi: "Nhiên liệu cháy", en: "Burning fuels", icon: "🔥", lead: { en: "includes", vi: "gồm" },
              note: { vi: "Sự cháy luôn tỏa nhiệt: than, gas, hydrogen, magnesium cháy đều nóng lên.", en: "Burning always gives out heat: charcoal, gas, hydrogen and magnesium all get hot as they burn." } },
            { vi: "Lon tự làm nóng", en: "Self-heating can", icon: "☕", lead: { en: "is used in", vi: "dùng trong" },
              note: { vi: "Calcium oxide phản ứng với nước, tỏa nhiệt làm nóng đồ uống.", en: "Calcium oxide reacts with water and the heat given out warms the drink." } }
          ] },
        { id: "vboth", vi: "Cả hai", en: "Both", icon: "⚖️", lead: { en: "share", vi: "có chung" },
          note: { vi: "Điểm giống nhau của thay đổi tỏa nhiệt và thu nhiệt.", en: "What exothermic and endothermic changes have in common." }, n: [
            { vi: "Phản ứng hoặc quá trình", en: "Reaction or process", icon: "🔀", lead: { en: "can be a", vi: "có thể là" },
              note: { vi: "Có thể là **phản ứng** (tạo chất mới) hoặc **quá trình** (không tạo chất mới, như tan, nóng chảy).", en: "It can be a **reaction** (a new substance forms) or a **process** (no new substance, like dissolving or melting)." } },
            { vi: "Nhiệt kế cho biết", en: "Thermometer shows it", icon: "🌡️", lead: { en: "is found with", vi: "nhận ra bằng" },
              note: { vi: "Đo nhiệt độ trước và sau: tăng là tỏa nhiệt, giảm là thu nhiệt.", en: "Measure the temperature before and after: a rise means exothermic, a fall means endothermic." } },
            { vi: "Nhiệt năng di chuyển", en: "Thermal energy moves", icon: "↔️", lead: { en: "has", vi: "có" },
              note: { vi: "Cả hai đều có nhiệt năng truyền giữa phản ứng và môi trường; chỉ khác chiều.", en: "Both move thermal energy between the change and the surroundings; only the direction differs." } }
          ] },
        { id: "vin", vi: "Thu nhiệt", en: "Endothermic", icon: "🧊", lead: { en: "takes in", vi: "lấy vào" },
          note: { vi: "**Thu nhiệt (endothermic)**: nhiệt năng đi từ môi trường xung quanh vào phản ứng hay quá trình.", en: "**Endothermic**: thermal energy goes in from the surroundings to the reaction or process." }, n: [
            { vi: "Đá đang tan", en: "Ice melting in a beaker", icon: "🧊", src: "8.2:7.1", lead: { en: "in, e.g.", vi: "thu, ví dụ" },
              note: { vi: "Cốc đá đang tan, nhiệt từ xung quanh đi vào: quá trình thu nhiệt.", en: "A beaker of melting ice takes heat in from around it: an endothermic process." } },
            { vi: "Kẹo sherbet sủi bọt", en: "Sherbet fizz", icon: "🍬", lead: { en: "includes", vi: "gồm" },
              note: { vi: "Acid và sodium hydrogencarbonate phản ứng trong miệng, lấy nhiệt vào nên thấy mát.", en: "Acid and sodium hydrogencarbonate react in the mouth and take in heat, so it feels cool." } },
            { vi: "Túi chườm lạnh", en: "Cold pack", icon: "🧊", lead: { en: "is used in", vi: "dùng trong" },
              note: { vi: "Ammonium nitrate tan trong nước, lấy nhiệt vào làm túi lạnh đi.", en: "Ammonium nitrate dissolves in water and takes in heat, so the pack gets cold." } }
          ] }
      ] },
      { id: "tests", vi: "Thu hay tỏa nhiệt?", en: "Endo or exo? tests", icon: "🔬", src: "8.2:8", lead: { en: "is tested by", vi: "thử bằng" },
        note: { vi: "Thử nhiều phản ứng và quá trình, đo nhiệt độ trước và sau mỗi lần.", en: "Try many reactions and processes and measure the temperature before and after each." }, n: [
        { vi: "Cốc xốp và nhiệt kế", en: "Insulated cup, thermometer", icon: "🥤", src: "8.2:8.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Cốc thủy tinh hoặc cốc xốp cách nhiệt, đũa khuấy, nhiệt kế (không để khuấy), hóa chất, kính bảo hộ.",
                  en: "Beakers or insulated polystyrene cups, a stirring rod, a thermometer (not for stirring), chemicals, safety glasses." } },
        { vi: "Chín phép thử", en: "Nine changes to try", icon: "🧪", src: "8.2:8.1", lead: { en: "tries", vi: "thử" },
          note: { vi: "Ví dụ: acid + sodium hydroxide, potassium chloride + nước, đá tan, ammonium nitrate + nước, đun nước, magnesium + acid…",
                  en: "E.g. acid + sodium hydroxide, potassium chloride + water, ice melting, ammonium nitrate + water, boiling water, magnesium + acid…" } },
        { vi: "Đánh giá rủi ro", en: "Risk assessment", icon: "⚠️", src: "8.2:8.2", lead: { en: "needs", vi: "cần" },
          note: { vi: "Đánh giá rủi ro từng phép thử; đổi cách làm với quá trình chỉ có một chất.", en: "Assess the risk of each test; adapt the method for changes with only one substance." } },
        { vi: "Các bước", en: "The steps", icon: "🔢", src: "8.2:8.3", lead: { en: "follows", vi: "theo" },
          note: { vi: "Kẻ bảng; cho chất thứ nhất, đo nhiệt độ; thêm chất kia, khuấy; chờ; đo lại; rửa nhiệt kế và đũa.",
                  en: "Draw a table; add the first substance and measure; add the other and stir; wait; measure again; rinse thermometer and rod." } },
        { vi: "Phân loại kết quả", en: "Sort each result", icon: "🗂️", src: "8.2:8.4", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Mỗi lần thử: thu hay tỏa nhiệt? phản ứng hay quá trình?", en: "For each test: endothermic or exothermic? A reaction or a process?" } }
      ] },
      { vi: "Ứng dụng", en: "Uses", icon: "🛠️", lead: { en: "is used in", vi: "được dùng ở" },
        note: { vi: "Phản ứng tỏa nhiệt làm nóng đồ ăn; quá trình thu nhiệt làm mát chỗ bị thương.", en: "Exothermic reactions warm food; endothermic processes cool injuries." }, n: [
        { id: "can", vi: "Lon tự làm nóng", en: "Self-heating can", icon: "☕", src: "8.2:9", lead: { en: "warms a", vi: "làm nóng" },
          note: { vi: "Lon tự làm nóng dùng phản ứng tỏa nhiệt của calcium oxide với nước.", en: "A self-heating can uses the exothermic reaction of calcium oxide with water." }, n: [
          { vi: "Hai ngăn dưới đáy", en: "Two compartments", icon: "🥫", src: "8.2:9.0", lead: { en: "has", vi: "có" },
            note: { vi: "Đáy lon có ngăn nhỏ chia đôi bằng lá kim loại mỏng: một bên calcium oxide, một bên nước.",
                    en: "The base has a small compartment split by foil: calcium oxide on one side, water on the other." } },
          { vi: "Nhấn nút, trộn", en: "Press, mix, heat", icon: "👆", src: "8.2:9.1", lead: { en: "→ works by", vi: "→ hoạt động" },
            note: { vi: "Nhấn nút làm rách lá ngăn, hai chất phản ứng, nhiệt sang cà phê: calcium oxide + water → calcium hydroxide.",
                    en: "A button breaks the foil, the two react and heat passes to the coffee: calcium oxide + water → calcium hydroxide." } },
          { vi: "Khi nào hữu ích", en: "When it helps", icon: "🏕️", src: "8.2:9.2", lead: { en: "helps", vi: "giúp" },
            note: { vi: "Nơi xa xôi, lúc khẩn cấp mất điện, khi cắm trại.", en: "In remote places, in an emergency with no power, when camping." } },
          { vi: "Nhược điểm", en: "Drawbacks", icon: "💸", src: "8.2:9.3", lead: { en: "has", vi: "có" },
            note: { vi: "Đắt vì các ngăn phải bịt kín để đồ ăn không nhiễm bẩn; đôi khi nóng không đều.",
                    en: "Costly, because the parts must be sealed so the food is not contaminated; heating can be uneven." } }
        ] },
        { id: "ipack", vi: "Túi chườm lạnh", en: "Ice packs", icon: "🩹", src: "8.2:10", lead: { en: "cools with", vi: "làm mát bằng" },
          note: { vi: "Túi chườm lạnh dùng quá trình thu nhiệt để làm mát chỗ bị thương.", en: "Ice packs use an endothermic process to cool an injury." }, n: [
          { vi: "Túi đá trong tủ đông", en: "Frozen pack", icon: "🧊", src: "8.2:10.0", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Đặt lên chỗ đau, nhiệt đi vào túi, đá tan: quá trình (không có chất mới).", en: "On an injury, heat flows into the pack and the ice melts: a process, no new substance." } },
          { vi: "Đỡ sưng, dùng lại", en: "Less swelling, reusable", icon: "♻️", src: "8.2:10.1", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Chỗ đau được làm mát nên đỡ sưng; dùng xong cất lại tủ đông.", en: "Cooling stops the swelling; afterwards the pack goes back in the freezer." } },
          { vi: "Túi hai ngăn", en: "Two-part pack", icon: "👊", src: "8.2:10.2", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Ammonium nitrate và nước; ấn vỡ ngăn, chất tan và lạnh đi – không cần tủ lạnh.",
                    en: "Ammonium nitrate and water; squeeze to break the inner part, it dissolves and gets cold – no fridge needed." } }
        ] }
      ] }
    ] },
    // ───────────── 8.3 Reactions of metals with oxygen ─────────────
    { id: "s83", vi: "Kim loại + oxygen", en: "Metals with oxygen", icon: "🌬️", sec: "8.3",
      note: { vi: "Nhiều kim loại phản ứng với oxygen tạo oxide; tốc độ phản ứng cho biết kim loại hoạt động mạnh hay yếu.",
              en: "Many metals react with oxygen to make oxides; how fast they react shows how reactive they are." }, n: [
      { vi: "Nung kim loại", en: "Heating metals", icon: "🔥", src: "8.3:1", lead: { en: "is tested by", vi: "thử bằng" },
        note: { vi: "Nung các kim loại trong không khí để xem chúng phản ứng với oxygen ra sao.", en: "Heat metals in air to see how they react with oxygen." }, n: [
        { vi: "Không khí có oxygen", en: "Air has oxygen", icon: "🌬️", src: "8.3:1.0", lead: { en: "→ because", vi: "→ vì" },
          note: { vi: "Lớp 7 đã học tính chất kim loại; không khí chứa oxygen nên một số kim loại sẽ phản ứng.",
                  en: "Stage 7 covered metal properties; air contains oxygen, so some metals will react." } },
        { vi: "An toàn trước", en: "Safety first", icon: "⚠️", src: "8.3:1.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Đọc kĩ hướng dẫn, chọn biện pháp an toàn, thảo luận nhóm và cả lớp trước khi làm.", en: "Read the instructions, choose safety precautions and discuss them before starting." } },
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "8.3:1.2", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Kính bảo hộ, đèn Bunsen, tấm lót chịu nhiệt, kẹp gắp; magnesium, zinc, iron, copper.",
                  en: "Safety glasses, Bunsen burner, heatproof mat, tongs; magnesium, zinc, iron, copper." } },
        { vi: "Các bước", en: "The steps", icon: "🔢", src: "8.3:1.3", lead: { en: "follows", vi: "theo" },
          note: { vi: "Kẹp một mẩu kim loại, nung trong lửa, ghi quan sát vào bảng, giải thích; lặp lại với kim loại khác.",
                  en: "Hold a piece in tongs, heat it in the flame, record and explain what happens; repeat for each metal." } }
      ] },
      { id: "react", vi: "Hoạt động mạnh", en: "Reactive", icon: "⚡", src: "8.3:2", lead: { en: "shows which is", vi: "cho biết" },
        note: { vi: "Nhiều kim loại phản ứng với oxygen khi đủ nóng; kim loại phản ứng nhanh hơn thì **hoạt động hóa học mạnh hơn (reactive)**.",
                en: "Many metals react with oxygen when hot enough; one that reacts faster is more **reactive**." }, n: [
        { vi: "Quan sát kĩ", en: "Watch closely", icon: "👀", src: "8.3:2.0", lead: { en: "is found by", vi: "biết nhờ" },
          note: { vi: "Quan sát kĩ phản ứng với oxygen cho biết kim loại nào mạnh hơn.", en: "Watching the reactions with oxygen closely tells you which metal is more reactive." } },
        { vi: "Magnesium > iron", en: "Magnesium > iron", icon: "🏁", src: "8.3:2.1", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "Magnesium phản ứng nhanh hơn iron nên hoạt động mạnh hơn.", en: "Magnesium reacts faster than iron, so it is more reactive." } },
        { vi: "Là phản ứng oxi hóa", en: "An oxidation reaction", icon: "🅾️", src: "8.3:2.2", lead: { en: "is", vi: "là" },
          note: { vi: "Kim loại + oxygen là một phản ứng oxi hóa.", en: "A metal reacting with oxygen is an oxidation reaction." } }
      ] },
      { id: "oil", vi: "Ngâm trong dầu", en: "Kept under oil", icon: "🛢️", src: "8.3:3", lead: { en: "are so fast", vi: "nhanh đến mức" },
        note: { vi: "Sodium, potassium, calcium phản ứng với oxygen rất nhanh dù không đun, nên ngâm trong dầu để **ngăn cản (prevent)** phản ứng.",
                en: "Sodium, potassium and calcium react with oxygen fast even unheated, so they are kept under oil to **prevent** reaction." }, n: [
        { vi: "Bề mặt xỉn", en: "Dull outside", icon: "🌑", src: "8.3:3.0", lead: { en: "look", vi: "trông" },
          note: { vi: "Mẩu lấy từ lọ ra trông xỉn màu.", en: "Pieces taken out of their jar look dull." } },
        { vi: "Mặt cắt sáng rồi xỉn", en: "Shiny cut goes dull", icon: "🔪", src: "8.3:3.1", lead: { en: "→ when cut", vi: "→ khi cắt" },
          note: { vi: "Mặt cắt sáng bóng nhưng nhanh xỉn: kim loại phản ứng với oxygen, phủ lớp oxide.", en: "A fresh cut shines, then soon dulls: the metal reacts with oxygen and gets an oxide coat." } },
        { vi: "Dầu và lớp oxide", en: "Oil and oxide layer", icon: "🛡️", src: "8.3:3.2", lead: { en: "are protected by", vi: "được bảo vệ" },
          note: { vi: "Dầu ngăn hơi nước trong không khí; lớp oxide che phần kim loại bên dưới.", en: "Oil keeps out water vapour; the oxide layer shields the metal underneath." } },
        { vi: "Cắt sodium", en: "Cutting sodium", icon: "🧤", src: "8.3:3.3", lead: { en: "is handled by", vi: "được xử lí" },
          note: { vi: "Ảnh: nhà khoa học đeo găng tay cắt sodium bằng dao mổ.", en: "Photo: a scientist in gloves cuts sodium with a scalpel." } }
      ] },
      { id: "moxide", vi: "Oxide kim loại", en: "Metal oxide", icon: "🧱", src: "8.3:4", lead: { en: "makes", vi: "tạo ra" },
        note: { vi: "Phương trình chữ chung: metal + oxygen → metal oxide.", en: "General word equation: metal + oxygen → metal oxide." }, n: [
        { vi: "Luôn ra oxide", en: "Always an oxide", icon: "✅", src: "8.3:4.0", lead: { en: "=", vi: "=" },
          note: { vi: "Kim loại nào phản ứng với oxygen cũng tạo ra oxide của chính nó.", en: "Every metal that reacts with oxygen makes its own oxide." } },
        { vi: "Kết hợp với oxygen", en: "Combines with oxygen", icon: "🤝", src: "8.3:4.1", lead: { en: "is", vi: "là" },
          note: { vi: "Đó là phản ứng oxi hóa: kim loại kết hợp với oxygen.", en: "It is an oxidation reaction: the metal combines with oxygen." } }
      ] },
      { id: "inert", vi: "Vàng trơ", en: "Inert gold", icon: "🥇", src: "8.3:5", lead: { en: "≠", vi: "≠" },
        note: { vi: "Vàng không phản ứng với oxygen – vàng **trơ (inert)**; bạc phản ứng rất chậm với không khí.",
                en: "Gold does not react with oxygen – it is **inert**; silver reacts very slowly with air." }, n: [
        { vi: "Trơ = không phản ứng", en: "Inert = unreactive", icon: "😴", src: "8.3:5.0", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Kim loại như vàng nói chung không phản ứng, ta gọi là trơ.", en: "Metals such as gold generally do not react; we call them inert." } },
        { vi: "Bạc đen dần", en: "Silver turns black", icon: "🥈", src: "8.3:5.1", lead: { en: "≠", vi: "≠" },
          note: { vi: "Đồ bạc không lau chùi đen dần theo thời gian (sách nói do silver oxide).", en: "Uncleaned silver slowly turns black (the book says silver oxide forms)." } }
      ] },
      { id: "rust", vi: "Sắt bị gỉ", en: "Iron rusts", icon: "🟫", src: "8.3:6", lead: { en: "includes slow", vi: "gồm loại chậm" },
        note: { vi: "Sắt trong không khí ẩm **bị gỉ (rusts)**: iron + oxygen → iron oxide, chất rắn nâu cam gọi là gỉ.",
                en: "Iron in damp air **rusts**: iron + oxygen → iron oxide, an orange-brown solid called rust." }, n: [
        { vi: "Gỉ = iron oxide", en: "Rust = iron oxide", icon: "🟠", src: "8.3:6.0", lead: { en: "=", vi: "=" },
          note: { vi: "Gỉ là iron oxide, chất rắn màu nâu cam.", en: "Rust is iron oxide, an orange-brown solid." } },
        { vi: "Mới và cũ", en: "New and old iron", icon: "🔧", src: "8.3:6.1", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Ảnh: cờ lê, đai ốc, bu lông mới sáng bóng; tấm sắt chuồng trại cũ đã gỉ.", en: "Photos: a shiny new spanner, nuts and bolts; the rusted iron sheets of an old barn." } },
        { vi: "Gỉ có hại", en: "Rust is harmful", icon: "🏚️", src: "8.3:7", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Sắt mất tính chất cũ; dầm gỉ có thể làm công trình **sụp đổ (collapses)**. Gỉ cần cả nước và oxygen.",
                  en: "Iron loses its properties; a rusted girder can mean a building **collapses**. Rusting needs water and oxygen." }, n: [
          { vi: "Mất tính chất", en: "Loses its properties", icon: "📉", src: "8.3:7.0", lead: { en: "→ first", vi: "→ trước hết" },
            note: { vi: "Phản ứng không có ích: sắt biến đổi, không còn tính chất như cũ.", en: "Not a useful reaction: the iron changes and loses its old properties." } },
          { vi: "Nhà sụp đổ", en: "Buildings collapse", icon: "🏗️", src: "8.3:7.1", lead: { en: "→ can cause", vi: "→ có thể gây" },
            note: { vi: "Dầm sắt chắc chắn gỉ và rã ra, cả tòa nhà có thể sụp đổ.", en: "A strong iron girder can rust and fall apart, and a whole building can collapse." } },
          { vi: "Cần nước + oxygen", en: "Needs water + oxygen", icon: "💧", src: "8.3:7.2", lead: { en: "needs", vi: "cần" },
            note: { vi: "Nước không có trong phương trình nhưng phải có thì phản ứng mới xảy ra.", en: "Water is not in the equation, but the reaction only happens when it is there." } },
          { vi: "Rất chậm", en: "Very slow", icon: "🐢", src: "8.3:7.3", lead: { en: "is", vi: "diễn ra" },
            note: { vi: "Gỉ diễn ra rất lâu: sắt không hoạt động mạnh với oxygen.", en: "Rusting takes a long time: iron is not very reactive with oxygen." } }
        ] }
      ] },
      { id: "nails", vi: "Thí nghiệm đinh gỉ", en: "Rusting nails test", icon: "📌", src: "8.3:8", lead: { en: "is tested by", vi: "thử bằng" },
        note: { vi: "Bốn ống nghiệm, mỗi ống một đinh sắt mới, điều kiện khác nhau, để tìm nguyên nhân gây gỉ.",
                en: "Four test tubes, each with a new iron nail in different conditions, to find what causes rusting." }, n: [
        { vi: "Ống 1: không khí ẩm", en: "Tube 1: moist air", icon: "1️⃣", src: "8.3:8.0", lead: { en: "has", vi: "có" },
          note: { vi: "Chỉ có đinh, để hở với không khí.", en: "Just the nail, open to the air." } },
        { vi: "Ống 2: nước + không khí", en: "Tube 2: water and air", icon: "2️⃣", src: "8.3:8.1", lead: { en: "has", vi: "có" },
          note: { vi: "Đinh ngập một nửa trong nước, ống để hở.", en: "The nail half in water, tube left open." } },
        { vi: "Ống 3: không khí khô", en: "Tube 3: dry air", icon: "3️⃣", src: "8.3:8.2", lead: { en: "has", vi: "có" },
          note: { vi: "Calcium chloride ở đáy hút hơi nước làm không khí khô; ống đậy nút.", en: "Calcium chloride at the bottom soaks up water, so the air is dry; stoppered." } },
        { vi: "Ống 4: nước sôi + dầu", en: "Tube 4: boiled water, oil", icon: "4️⃣", src: "8.3:8.3", lead: { en: "has", vi: "có" },
          note: { vi: "Nước đun sôi để đuổi khí hòa tan, lớp dầu ngăn không khí; ống đậy nút.", en: "Boiled water to drive out dissolved air, an oil layer to keep air out; stoppered." } },
        { vi: "Kết quả sau vài tuần", en: "Results after weeks", icon: "📋", src: "8.3:8.4", lead: { en: "→ shows", vi: "→ cho thấy" },
          note: { vi: "Ống 1: gỉ; ống 2: gỉ rất nhiều; ống 3: không gỉ; ống 4: gỉ một chút.", en: "Tube 1: rusty; tube 2: very rusty; tube 3: no rust; tube 4: a little rust." } }
      ] },
      { vi: "Bảo vệ sắt", en: "Protecting iron", icon: "🛡️", src: "8.3:9", lead: { en: "is stopped by", vi: "ngăn bằng" },
        note: { vi: "Sơn hoặc mạ kẽm để oxygen không chạm được vào sắt.", en: "Paint or galvanise iron so oxygen cannot reach it." }, n: [
        { vi: "Sơn", en: "Paint", icon: "🎨", src: "8.3:9.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Lớp sơn ngăn oxygen trong không khí (ảnh: cổng sắt sơn).", en: "Paint keeps the oxygen in air away (photo: a painted iron gate)." } },
        { id: "galv", vi: "Mạ kẽm", en: "Galvanising", icon: "⚙️", src: "8.3:9.1", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Phủ một lớp kẽm (zinc) lên sắt để oxygen không tới được sắt (ảnh: hàng rào mạ kẽm).", en: "A layer of zinc covers the iron so oxygen cannot reach it (photo: a galvanised fence)." } },
        { vi: "Vì sao cần chống gỉ", en: "Why reduce rusting", icon: "🚢", src: "8.3:9.2", lead: { en: "matters for", vi: "quan trọng vì" },
          note: { vi: "Câu hỏi suy ngẫm về việc giảm gỉ sắt. Ảnh: xác tàu sắt gỉ nặng.", en: "A reflection on why we must reduce rusting. Photo: a badly rusted iron shipwreck." } }
      ] }
    ] },
    // ───────────── 8.4 Reactions of metals with water ─────────────
    { id: "s84", vi: "Kim loại + nước", en: "Metals with water", icon: "💧", sec: "8.4",
      note: { vi: "Một số kim loại phản ứng với nước tạo hydroxide và hydrogen; một số chỉ phản ứng với hơi nước nóng; vàng không phản ứng.",
              en: "Some metals react with water to make a hydroxide and hydrogen; some only with steam; gold not at all." }, n: [
      { vi: "Thả kim loại vào nước", en: "Metals in water", icon: "🧪", src: "8.4:1", lead: { en: "is tested by", vi: "thử bằng" },
        note: { vi: "Thả các kim loại vào nước; trước đó đánh sạch lớp oxide bằng **giấy nhám (sandpaper)**.",
                en: "Put metals in water; first rub the oxide layer off with **sandpaper**." }, n: [
        { vi: "Lớp oxide che", en: "Oxide layer hides it", icon: "🌫️", src: "8.4:1.0", lead: { en: "→ problem", vi: "→ vấn đề" },
          note: { vi: "Lớp oxide do phản ứng với không khí có thể làm khó thấy kim loại phản ứng với nước.", en: "An oxide layer from the air can make it hard to see a metal react with water." } },
        { vi: "Giấy nhám làm sạch", en: "Sandpaper cleans", icon: "🧽", src: "8.4:1.1", lead: { en: "→ fix", vi: "→ cách xử lí" },
          note: { vi: "Giấy nhám đánh sạch bề mặt để kim loại chạm thẳng vào nước.", en: "Sandpaper cleans the surface so the metal touches the water directly." } },
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "8.4:1.2", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Ống nghiệm, giá, giấy nhám, kẹp; magnesium, zinc, iron, copper.", en: "Test tubes, rack, sandpaper, forceps; magnesium, zinc, iron, copper." } },
        { vi: "Các bước", en: "The steps", icon: "🔢", src: "8.4:1.3", lead: { en: "follows", vi: "theo" },
          note: { vi: "Đánh sạch, thả vào nước, ghi và giải thích; chờ một lúc, không thấy gì thì thử nước nóng; lặp lại.",
                  en: "Clean it, put it in water, record and explain; wait, and try hot water if nothing happens; repeat." } }
      ] },
      { id: "order", vi: "Xếp theo mức hoạt động", en: "Order of reactivity", icon: "🪜", src: "8.4:2", lead: { en: "→ gives", vi: "→ cho ra" },
        note: { vi: "Dùng kết quả để xếp kim loại theo **khả năng phản ứng (reactivity)**, mạnh nhất trước.",
                en: "Use the results to list the metals in order of **reactivity**, most reactive first." } },
      { id: "vig", vi: "Quá mãnh liệt", en: "Too vigorous", icon: "💥", src: "8.4:3", lead: { en: "≠ in class", vi: "≠ ở lớp" },
        note: { vi: "Sodium và potassium phản ứng với nước quá mãnh liệt để thử trong lớp; chúng được ngâm trong dầu.",
                en: "Sodium and potassium react too violently with water to test in class; they are kept under oil." }, n: [
        { vi: "Ngâm dầu", en: "Stored under oil", icon: "🛢️", src: "8.4:3.0", lead: { en: "are", vi: "được" },
          note: { vi: "Dầu ngăn chúng phản ứng với hơi nước trong không khí.", en: "Oil stops them reacting with water vapour in the air." } },
        { vi: "Sodium trong nước", en: "Sodium in water", icon: "🌀", src: "8.4:3.1", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "Ảnh: sodium phản ứng mãnh liệt với nước.", en: "Photo: sodium reacting violently with water." } },
        { vi: "Hydrogen bốc cháy", en: "Hydrogen catches fire", icon: "🔥", src: "8.4:3.2", lead: { en: "→ with potassium", vi: "→ với potassium" },
          note: { vi: "Potassium tỏa nhiều nhiệt đến mức hydrogen sinh ra bốc cháy.", en: "Potassium gives out so much heat that the hydrogen made catches fire." } }
      ] },
      { id: "hydrox", vi: "Hydroxide kim loại", en: "Metal hydroxide", icon: "🫧", src: "8.4:4", lead: { en: "makes", vi: "tạo ra" },
        note: { vi: "metal + water → metal hydroxide + hydrogen", en: "metal + water → metal hydroxide + hydrogen" }, n: [
        { vi: "Na, K với nước", en: "Na and K with water", icon: "🧪", src: "8.4:4.0", lead: { en: "e.g.", vi: "ví dụ" },
          note: { vi: "Sodium và potassium phản ứng với nước tạo hydrogen và hydroxide của kim loại.", en: "Sodium and potassium react with water to give hydrogen and the metal hydroxide." } }
      ] },
      { id: "cagas", vi: "Thu khí", en: "Collecting the gas", icon: "🫙", src: "8.4:5", lead: { en: "is slower for", vi: "chậm hơn với" },
        note: { vi: "Calcium và magnesium phản ứng với nước kém mãnh liệt hơn; khí được thu bằng cách đẩy nước.",
                en: "Calcium and magnesium react less vigorously with water; the gas is collected by pushing water out." }, n: [
        { vi: "Calcium dưới đáy", en: "Calcium at the bottom", icon: "⚪", src: "8.4:5.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Đặt mẩu calcium ở đáy cốc, đổ nước ngập.", en: "Put a piece of calcium in a beaker and cover it with water." } },
        { vi: "Phễu úp ngược", en: "Upside-down funnel", icon: "🔻", src: "8.4:5.1", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Úp ngược một phễu lọc lên trên mẩu kim loại.", en: "Turn a filter funnel upside down over the metal." } },
        { vi: "Đẩy nước ra", en: "Displacing water", icon: "🧪", src: "8.4:5.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Khí đi lên ống nghiệm úp, đẩy nước ra ngoài.", en: "The gas rises into an upturned test tube and pushes the water out." } }
      ] },
      { id: "steam", vi: "Hơi nước nóng", en: "Steam", icon: "♨️", src: "8.4:6", lead: { en: "≠ water for", vi: "≠ nước với" },
        note: { vi: "Một số kim loại không phản ứng với nước lại phản ứng với hơi nước nóng (steam); magnesium với steam nhanh hơn với nước.",
                en: "Some metals that ignore water react with steam; magnesium reacts faster with steam than with water." }, n: [
        { vi: "Bông gốm tẩm nước", en: "Wet ceramic wool", icon: "🔥", src: "8.4:6.0", lead: { en: "is made with", vi: "tạo bằng" },
          note: { vi: "Nung dải magnesium trong ống; thỉnh thoảng hơ lửa vào bông gốm tẩm nước để tạo hơi nước.", en: "Magnesium ribbon is heated in a tube; now and then the flame heats wet ceramic wool to make steam." } },
        { vi: "Oxide + hydrogen", en: "Oxide + hydrogen", icon: "🧱", src: "8.4:6.1", lead: { en: "makes", vi: "tạo ra" },
          note: { vi: "Magnesium + nước thể khí tạo magnesium oxide và hydrogen; hydrogen thoát ra đốt được.", en: "Magnesium with water gas makes magnesium oxide and hydrogen; the hydrogen can be burnt." } },
        { vi: "Phương trình chữ", en: "Word equation", icon: "📝", src: "8.4:6.2", lead: { en: "=", vi: "=" },
          note: { vi: "magnesium + water (g) → magnesium oxide + hydrogen", en: "magnesium + water (g) → magnesium oxide + hydrogen" } }
      ] },
      { vi: "(g) là thể khí", en: "(g) means gas", icon: "🔤", src: "8.4:7", lead: { en: "is written", vi: "được viết" },
        note: { vi: "(g) chỉ nước ở thể khí. Steam: tạo khi đun sôi, rất nóng; water vapour: hạt nước trong không khí, nguội hơn.",
                en: "(g) shows water as a gas. Steam comes from boiling and is very hot; water vapour is water in air at lower temperatures." }, n: [
        { vi: "Ở đây là steam", en: "Here it is steam", icon: "♨️", src: "8.4:7.0", lead: { en: "=", vi: "=" },
          note: { vi: "(g) sau chữ ‘water’ cho biết nước ở thể khí – ở đây là steam.", en: "The (g) after ‘water’ means a gas – here, steam." } },
        { vi: "Steam ≠ water vapour", en: "Steam ≠ water vapour", icon: "🌫️", src: "8.4:7.1", lead: { en: "≠", vi: "≠" },
          note: { vi: "Steam rất nóng, tạo khi đun sôi; water vapour có trong không khí ở nhiệt độ thấp hơn.", en: "Steam is very hot, made by boiling; water vapour is in the air at lower temperatures." } },
        { id: "goldw", vi: "Vàng không phản ứng", en: "Gold: no reaction", icon: "🥇", src: "8.4:7.2", lead: { en: "≠", vi: "≠" },
          note: { vi: "Một số kim loại như vàng hoàn toàn không phản ứng với nước.", en: "Some metals, such as gold, do not react with water at all." } }
      ] }
    ] },
    // ───────────── 8.5 Reactions of metals with dilute acids ─────────────
    { id: "s85", vi: "Kim loại + acid loãng", en: "Metals with dilute acids", icon: "🧪", sec: "8.5",
      note: { vi: "Kim loại phản ứng với acid loãng tạo muối và hydrogen; dùng phản ứng này để xếp các kim loại.",
              en: "Metals react with dilute acids to make a salt and hydrogen; these reactions help put metals in order." }, n: [
      { id: "mgacid", vi: "Magnesium + acid", en: "Magnesium + acid", icon: "🫧", src: "8.5:1", lead: { en: "starts with", vi: "bắt đầu với" },
        note: { vi: "Magnesium + hydrochloric acid loãng → magnesium chloride + hydrogen; magnesium chloride là một **muối (salt)**.",
                en: "Magnesium + dilute hydrochloric acid → magnesium chloride + hydrogen; magnesium chloride is a **salt**." }, n: [
        { vi: "Phương trình chữ", en: "Word equation", icon: "📝", src: "8.5:1.0", lead: { en: "=", vi: "=" },
          note: { vi: "magnesium + hydrochloric acid → magnesium chloride + hydrogen", en: "magnesium + hydrochloric acid → magnesium chloride + hydrogen" } },
        { vi: "Đã gặp ở 8.1", en: "Met in Topic 8.1", icon: "🔁", src: "8.5:1.1", lead: { en: "is", vi: "là" },
          note: { vi: "Phản ứng này đã gặp ở chủ đề 8.1: tỏa nhiệt.", en: "This is the reaction from Topic 8.1: it is exothermic." } }
      ] },
      { id: "macid", vi: "Kim loại + acid", en: "Metal + acid", icon: "⚗️", src: "8.5:2", lead: { en: "follows", vi: "theo" },
        note: { vi: "metal + acid → salt + hydrogen (kim loại + acid → muối + hydrogen)", en: "metal + acid → salt + hydrogen" }, n: [
        { vi: "Muối và khí hydrogen", en: "Salt and hydrogen gas", icon: "🧂", src: "8.5:2.0", lead: { en: "makes", vi: "tạo ra" },
          note: { vi: "Sản phẩm luôn là một muối và khí hydrogen.", en: "The products are always a salt and hydrogen gas." } }
      ] },
      { vi: "Chọn thuốc thử", en: "Choosing reagents", icon: "🧴", src: "8.5:3", lead: { en: "needs", vi: "cần" },
        note: { vi: "Sofia và Marcus điều tra kim loại với acid: phải chọn đúng dụng cụ và **thuốc thử (reagents)**.",
                en: "Sofia and Marcus investigate metals with acids: they must pick the right equipment and **reagents**." }, n: [
        { vi: "Dụng cụ trong hình", en: "Equipment shown", icon: "🧰", src: "8.5:3.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Cốc, nhiệt kế, ống nghiệm trên giá, cân điện tử, hai ống đong cỡ khác nhau.", en: "Beakers, a thermometer, test tubes in a rack, an electronic balance, two measuring cylinders." } },
        { vi: "Bốn chai acid", en: "Four acid bottles", icon: "🍾", src: "8.5:3.1", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Sulfuric acid đặc, hydrochloric acid đặc, sulfuric acid loãng, hydrochloric acid loãng.", en: "Concentrated sulfuric, concentrated hydrochloric, dilute sulfuric and dilute hydrochloric acid." } },
        { vi: "Đồ bảo hộ", en: "Protective items", icon: "🥽", src: "8.5:3.2", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Tấm chắn an toàn, găng tay, kính bảo hộ, tấm che mặt.", en: "A safety screen, gloves, safety glasses and a face protector." } },
        { vi: "Bảy kim loại", en: "Seven metals", icon: "🔩", src: "8.5:3.3", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Sodium, potassium, magnesium, calcium, zinc, copper, iron – dạng khối, mạt hoặc bột.", en: "Sodium, potassium, magnesium, calcium, zinc, copper, iron – as blocks, filings or powder." } }
      ] },
      { vi: "Phần 1: lập kế hoạch", en: "Part 1: planning", icon: "📝", src: "8.5:4", lead: { en: "→ first", vi: "→ trước hết" },
        note: { vi: "Quyết định thay đổi gì, giữ nguyên gì, đo khả năng phản ứng thế nào và giữ an toàn ra sao.",
                en: "Decide what to change, what to keep the same, how to measure reactivity and how to stay safe." }, n: [
        { vi: "Loại bớt đồ không hợp", en: "Leave out wrong items", icon: "❌", src: "8.5:4.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Chọn thứ cần dùng trong hình; có những thứ không phù hợp.", en: "Choose what is needed from the picture; some items are not suitable." } },
        { vi: "Câu hỏi của nhóm", en: "Group questions", icon: "💬", src: "8.5:4.1", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Thay đổi gì, giữ gì, đo thế nào, quyết định kim loại mạnh nhất, yếu nhất ra sao, dùng dụng cụ gì.",
                  en: "What to change and keep, how to measure, how to decide the most and least reactive, which equipment." } },
        { vi: "Bảng kết quả", en: "Results table", icon: "📋", src: "8.5:4.2", lead: { en: "→ write", vi: "→ viết" },
          note: { vi: "Kế hoạch có bảng kết quả và dấu hiệu cần quan sát; đưa giáo viên xem.", en: "The plan has a results table and signs to look for; show it to the teacher." } }
      ] },
      { vi: "Phần 2: tiến hành", en: "Part 2: doing it", icon: "🔬", src: "8.5:5", lead: { en: "→ then", vi: "→ sau đó" },
        note: { vi: "Tìm thứ tự khả năng phản ứng của các kim loại được phát; làm có phương pháp, ghi chép chính xác.",
                en: "Find the reactivity order of the metals you have; work methodically and keep accurate records." }, n: [
        { vi: "Làm theo kế hoạch", en: "Follow the plan", icon: "✅", src: "8.5:5.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Làm sau khi giáo viên kiểm tra; chọn dụng cụ phù hợp.", en: "Start once the teacher has checked it; choose suitable equipment." } },
        { vi: "Năm ống A–E", en: "Five tubes A–E", icon: "🫧", src: "8.5:5.1", lead: { en: "→ compare", vi: "→ so sánh" },
          note: { vi: "Hình: năm ống nghiệm với lượng bọt khí khác nhau.", en: "Picture: five test tubes with different amounts of bubbles." } }
      ] },
      { id: "list", vi: "Bảng xếp hạng", en: "Reactivity list", icon: "🏆", src: "8.5:6", lead: { en: "→ finally", vi: "→ cuối cùng" },
        note: { vi: "Xếp các kim loại theo khả năng phản ứng, mạnh nhất ở trên cùng.", en: "Put the metals in order of reactivity, most reactive at the top." }, n: [
        { vi: "Giấy nhớ", en: "Sticky notes", icon: "🗒️", src: "8.5:6.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Mỗi kim loại một tờ giấy nhớ, dán theo thứ tự dựa vào kết quả.", en: "One sticky note per metal, stuck in order using your results." } },
        { vi: "Cả lớp thống nhất", en: "Class agrees", icon: "🤝", src: "8.5:6.1", lead: { en: "→ check", vi: "→ kiểm tra" },
          note: { vi: "So với nhóm khác, thống nhất một thứ tự; xem có khớp với kết quả với oxygen và nước không.", en: "Compare groups and agree one order; does it match the oxygen and water results?" } },
        { vi: "Thêm kim loại chưa dùng", en: "Add unused metals", icon: "➕", src: "8.5:6.2", lead: { en: "→ add", vi: "→ thêm" },
          note: { vi: "Thêm sodium, vàng, bạc, calcium, potassium vào danh sách.", en: "Fit sodium, gold, silver, calcium and potassium into the list." } }
      ] },
      { vi: "An toàn hóa chất", en: "Working safely", icon: "🦺", src: "8.5:7", lead: { en: "needs", vi: "cần" },
        note: { vi: "Dự án: tìm những việc làm nguy hiểm trong phòng thí nghiệm và hướng dẫn các bạn mới.",
                en: "Project: spot unsafe actions in a laboratory and guide new learners." }, n: [
        { vi: "Đánh giá rủi ro hằng ngày", en: "Everyday risk checks", icon: "🚸", src: "8.5:7.0", lead: { en: "is like", vi: "giống" },
          note: { vi: "Qua đường, pha đồ uống nóng, đánh đầu bóng, nấu ăn, cắt rau: em vẫn tự đánh giá rủi ro.", en: "Crossing a road, a hot drink, heading a ball, cooking, cutting vegetables: you assess risk all the time." } },
        { vi: "Quy định phòng thí nghiệm", en: "Lab rules", icon: "📜", src: "8.5:7.1", lead: { en: "follows", vi: "theo" },
          note: { vi: "Phòng thí nghiệm có nhiều mối nguy và quy định giữ an toàn; tranh vẽ nhiều việc làm sai.", en: "A lab has many hazards and safety rules; the picture shows many unsafe actions." } }
      ] }
    ] }
  ] },
  views: {
    charc: { fig: "8.1:0", steps: [2, 1] },
    fuel: { fig: "8.1:1", steps: [0, 2, 3] },
    rocket: { fig: "8.1:5:1", steps: [0, 3, 1, 3] },
    h2eq: { fig: "8.1:5" },
    oxi: { fig: "8.1:6", steps: [2, 0, 1, null] },
    mwa: { fig: "8.1:7", steps: [0, 1, 3, null] },
    mgac1: { fig: "8.1:7:1" },
    rise: { fig: "8.1:8", steps: [1, 2] },
    citt: { fig: "8.2:3", steps: [0, 0, 1, 3] },
    ice: { fig: "8.2:6", steps: [2, 0, 1, 2] },
    s82: { extra: [{ type: "venn", icon: "⚖️", en: "Exothermic or endothermic?", vi: "Tỏa nhiệt hay thu nhiệt?", fig: "8.2:7",
      a: { en: "Only exothermic", vi: "Chỉ tỏa nhiệt" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only endothermic", vi: "Chỉ thu nhiệt" },
      onlyA: "vex", shared: "vboth", onlyB: "vin", none: { en: "Nothing here", vi: "Không có gì ở đây" }, take: ["cmp"] }] },
    can: { fig: "8.2:9", steps: [1, 2, 3, null] },
    nails: { fig: "8.3:8", steps: [0, 1, 2, 3, 4] },
    cagas: { fig: "8.4:5", steps: [0, 1, 3] },
    steam: { fig: "8.4:6", steps: [0, 2, 2] },
    macid: { fig: "8.5:2", steps: [3] }
  },
  links: [
    { a: "exo", b: "endo", vi: "ngược với", en: "is the opposite of" },
    { a: "endp", b: "endo", vi: "≠ không chất mới", en: "≠ no new substance" },
    { a: "rust", b: "oxi", vi: "là một", en: "is a slow" },
    { a: "moxide", b: "oxi", vi: "tạo bởi", en: "is made by" },
    { a: "mgacid", b: "mwa", vi: "đã gặp ở", en: "was met in" },
    { a: "macid", b: "rocket", vi: "tạo nhiên liệu cho", en: "makes the fuel of" },
    { a: "vig", b: "oil", vi: "là lí do", en: "is why we use" },
    { a: "goldw", b: "inert", vi: "vì vàng", en: "because gold is" },
    { a: "react", b: "order", vi: "được xếp trong", en: "is ranked in" },
    { a: "order", b: "list", vi: "được kiểm tra ở", en: "is checked in" },
    { a: "ice", b: "ipack", vi: "được dùng trong", en: "is used in" },
    { a: "rise", b: "tests", vi: "cùng cách đo", en: "same method as" },
    { a: "mwa", b: "hydrox", vi: "tạo ra", en: "makes a" }
  ]
});
