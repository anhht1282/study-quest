// 🧠 Concept map — Unit 2 Properties of materials (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 2, full: true,
  // Only pure class activities (getting started, card game, reflection) or "the book asks" lines with no new fact
  skip: [
    "2.1:0.1",
    "2.2:0.1", "2.2:2.2", "2.2:6.3", "2.2:7.1", "2.2:9.3",
    "2.3:0.0", "2.3:1.2", "2.3:3.1", "2.3:4.0", "2.3:6.3", "2.3:7.1", "2.3:7.2",
    "2.4:0.1", "2.4:5.0", "2.4:6.3", "2.4:8", "2.4:10.3"
  ],
  // 🖼️ how a group of ideas is drawn on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    solvsol: { fig: "2.1:1", steps: [1, 3] },
    ptheory: { fig: "2.1:3", steps: [0, 1, 2] },
    dvm: { fig: "2.1:6", steps: [0, 1, 2] },
    massinv: { fig: "2.1:7", wide: true, steps: [null, 0, 1, 2, 3, null] },
    conc: { fig: "2.2:0" },
    dye: { fig: "2.2:2", wide: true, steps: [null, 0, 1, 2, 3] },
    solbty: { fig: "2.2:7", wide: true, steps: [0, null, 2, null, null] },
    ratio: { fig: "2.2:9", steps: [0, 1, 3] },
    solgraph: { fig: "2.2:10", wide: true, steps: [1, 2, 3, 0] },
    three: { fig: "2.3:3" },
    axes: { fig: "2.3:4", steps: [0, 1] },
    part2: { fig: "2.3:7", wide: true, steps: [null, 3] },
    inkinv: { fig: "2.4:4", wide: true, steps: [null, 1, 2, 4, null, null] },
    health: { fig: "2.4:7", steps: [null, 1, 0] },
    leaf: { fig: "2.4:9", wide: true, steps: [null, 0, 1, 3, 4, 4] },
    chrom: { extra: [{ type: "venn", icon: "⚖️", en: "Pure dye or mixture?", vi: "Phẩm màu tinh khiết hay hỗn hợp?", fig: "2.4:6",
      a: { en: "Only pure dyes", vi: "Chỉ phẩm màu tinh khiết" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only mixed dyes", vi: "Chỉ phẩm màu hỗn hợp" },
      onlyA: "puredye", shared: "dyeboth", onlyB: "mixdye",
      none: { en: "Nothing here", vi: "Không có gì ở đây" },
      take: ["dyes"] }] }
  },
  root: { vi: "Tính chất của vật liệu", en: "Properties of materials", icon: "🧂",
    note: { vi: "Sự hòa tan, dung dịch và độ tan, lập kế hoạch thí nghiệm, và sắc ký giấy để tách các chất đã hòa tan.",
            en: "Dissolving, solutions and solubility, planning an investigation, and paper chromatography to separate dissolved substances." },
    n: [
    // ───────────── 2.1 Dissolving ─────────────
    { id: "dis", vi: "Sự hòa tan", en: "Dissolving", icon: "🥄", sec: "2.1", src: "2.1:0",
      note: { vi: "Đường cho vào nước đang **hòa tan (dissolving)**; kết quả là một **dung dịch (solution)**. Đây là **sự hòa tan**.",
              en: "Sugar put into water is **dissolving**, and the result is a **solution**." }, n: [
      { vi: "Mục tiêu bài học", en: "Lesson aims", icon: "🎯", src: "2.1:0.0", lead: { en: "aims to", vi: "nhằm" },
        note: { vi: "Dùng đúng thuật ngữ về sự hòa tan, tìm hiểu tính chất của dung dịch, tập đo khối lượng và thể tích.",
                en: "Use the words about dissolving correctly, find out about solutions, and practise measuring mass and volume." } },
      { id: "lump", vi: "Viên đường trong nước", en: "Sugar lump in water", icon: "🍬", src: ["2.1:0.2", "2.1:0.3"], lead: { en: "starts with", vi: "bắt đầu với" },
        note: { vi: "Viên đường dường như biến mất dần; cuối cùng chỉ còn một dung dịch không màu.",
                en: "The lump seems to vanish bit by bit; in the end only a colourless solution is left." } },
      { id: "solvsol", vi: "Chất tan và dung môi", en: "Solute and solvent", icon: "⚗️", src: "2.1:1",
        lead: { en: "names", vi: "gọi tên" },
        note: { vi: "Chất bị hòa tan là **chất tan (solute)**; chất lỏng nó tan vào là **dung môi (solvent)**.",
                en: "The substance that dissolves is the **solute**; the substance it dissolves into is the **solvent**." }, n: [
        { vi: "Nước đường", en: "Sugar water", icon: "🥤", src: "2.1:1.0", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Đường là chất tan, nước là dung môi.", en: "Sugar is the solute; water is the solvent." } },
        { vi: "Ba giai đoạn", en: "Three stages", icon: "⏩", src: "2.1:1.1", lead: { en: "goes through", vi: "trải qua" },
          note: { vi: "Thả viên đường vào nước → đường bắt đầu tan → tan hết thì được dung dịch không màu.",
                  en: "Cube put in water → the sugar starts to dissolve → when all of it has dissolved you have a colourless solution." } }
      ] },
      { id: "mixt", vi: "Dung dịch là hỗn hợp", en: "A solution is a mixture", icon: "🔀", src: "2.1:2", lead: { en: "is", vi: "là" },
        note: { vi: "Đường không mất đi: các hạt của nó chỉ phân tán xen giữa các hạt nước.",
                en: "The sugar has not gone: its particles have spread out among the water particles." }, n: [
        { vi: "Đường + nước", en: "Sugar + water", icon: "➕", src: "2.1:2.0", lead: { en: "is made of", vi: "được tạo từ" },
          note: { vi: "Dung dịch không màu này là hỗn hợp của đường và nước.", en: "This colourless solution is a mixture of sugar and water." } },
        { vi: "Đường vẫn còn đó", en: "The sugar is still there", icon: "👀", src: "2.1:2.1", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Đường chỉ trông như biến mất; thật ra nó vẫn ở trong nước.", en: "The sugar only seems to disappear; it is really still in the water." } }
      ] },
      { id: "ptheory", vi: "Giải thích bằng thuyết hạt", en: "Particle theory", icon: "⚛️", src: "2.1:3", lead: { en: "is explained by", vi: "giải thích bằng" },
        note: { vi: "Các hạt nước va vào tinh thể đường và tách dần từng hạt đường ra.",
                en: "Water particles bump into the sugar crystal and pull the sugar particles away one by one." }, n: [
        { vi: "Tinh thể: hạt xếp khít", en: "Crystal: packed particles", icon: "🧊", src: "2.1:3.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Ta nhìn thấy tinh thể đường vì nó gồm rất nhiều nhóm hạt dao động, xếp khít nhau.",
                  en: "You can see the sugar crystal because it is lots of groups of vibrating particles packed tightly together." } },
        { vi: "Hạt nước va vào", en: "Water particles bump in", icon: "💥", src: "2.1:3.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Hạt nước dao động, trượt qua nhau và va vào hạt đường; chuyển động này tách hạt đường ra và trộn với nước.",
                  en: "Water particles vibrate, slide past each other and hit the sugar particles; this movement separates them and mixes them in." } },
        { vi: "Tách rời, quá nhỏ để thấy", en: "Separate, too small to see", icon: "🔍", src: "2.1:3.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Mọi hạt đường đã tách rời, không còn thành nhóm, nên quá nhỏ để nhìn thấy.",
                  en: "Every sugar particle is apart, no longer in groups, so they are too small to be seen." } }
      ] },
      { id: "transp", vi: "Trong suốt", en: "Transparent", icon: "🪟", src: "2.1:4", lead: { en: "is always", vi: "luôn" },
        note: { vi: "Mọi dung dịch đều **trong suốt (transparent)**; trong suốt không có nghĩa là không màu.",
                en: "Every solution is **transparent**; transparent does not mean colourless." }, n: [
        { vi: "Nhìn xuyên qua được", en: "You can see through it", icon: "👓", src: "2.1:4.0", lead: { en: "means", vi: "nghĩa là" },
          note: { vi: "Trong suốt là nhìn xuyên qua được.", en: "Transparent means you can see through it." } },
        { vi: "Copper sulfate màu xanh", en: "Blue copper sulfate", icon: "🔷", src: "2.1:4.1", lead: { en: "can be coloured", vi: "có thể có màu" },
          note: { vi: "Dung dịch copper sulfate màu xanh lam nhưng vẫn nhìn xuyên qua được – vẫn trong suốt.",
                  en: "Copper sulfate solution is blue, but you can still see through it – it is still transparent." } },
        { id: "opaque", vi: "Sữa đục", en: "Milk is opaque", icon: "🥛", src: "2.1:5", lead: { en: "≠", vi: "≠" },
          note: { vi: "Sữa **đục (opaque)**: không nhìn xuyên qua được, nên sữa không phải là dung dịch.",
                  en: "Milk is **opaque**: you cannot see through it, so milk is not a solution." }, n: [
          { vi: "Không trong suốt", en: "Not transparent", icon: "🚫", src: "2.1:5.0", lead: { en: "is", vi: "là" },
            note: { vi: "Một chất lỏng như sữa không trong suốt.", en: "A liquid such as milk is not transparent." } },
          { vi: "Không phải dung dịch", en: "Not a solution", icon: "❌", src: "2.1:5.1", lead: { en: "so is", vi: "nên là" },
            note: { vi: "Vì sữa đục nên ta biết nó không phải là dung dịch.", en: "Because milk is opaque, you can tell it is not a solution." } }
        ] }
      ] },
      { id: "dvm", vi: "Hòa tan ≠ nóng chảy", en: "Dissolving ≠ melting", icon: "🧈", src: "2.1:6", lead: { en: "≠", vi: "≠" },
        note: { vi: "Hòa tan cần hai chất (chất tan và dung môi); nóng chảy chỉ cần một chất.",
                en: "Dissolving needs two substances (a solute and a solvent); melting needs only one." }, n: [
        { vi: "Dễ nhầm", en: "Easy to confuse", icon: "⚠️", src: "2.1:6.0", lead: { en: "is", vi: "là" },
          note: { vi: "Rất nhiều người nhầm nóng chảy với hòa tan.", en: "Melting and dissolving are very easy to mix up." } },
        { vi: "Ví dụ hòa tan", en: "Dissolving examples", icon: "☕", src: "2.1:6.1", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Đường trong trà đen; cà phê hòa tan trong nước nóng; sơn móng tay trong nước rửa sơn móng tay.",
                  en: "Sugar in black tea; instant coffee in hot water; nail polish in nail polish remover." } },
        { vi: "Ví dụ nóng chảy", en: "Melting examples", icon: "🍦", src: "2.1:6.2", lead: { en: "differs from", vi: "khác với" },
          note: { vi: "Bơ trong chảo rán; kem vào ngày nóng; sáp nến khi nến cháy.",
                  en: "Butter in a frying pan; ice cream on a warm day; candle wax as the candle burns." } }
      ] },
      { id: "massinv", vi: "Thí nghiệm khối lượng", en: "Dissolving and mass", icon: "⚖️", src: "2.1:7", lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Cân muối, cân cốc nước, rồi cân cốc dung dịch sau khi muối tan hết.",
                en: "Weigh the salt, weigh the beaker of water, then weigh the beaker of solution once the salt has dissolved." }, n: [
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "2.1:7.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Cân điện tử (top pan balance), giấy lọc, muối, đũa khuấy, cốc nước.", en: "Top pan balance, filter paper, salt, stirring rod, beaker of water." } },
        { vi: "Cân giấy lọc", en: "Weigh the filter paper", icon: "📄", src: "2.1:7.1", lead: { en: "→ step 1", vi: "→ bước 1" },
          note: { vi: "Đặt giấy lọc lên cân, đọc và ghi khối lượng.", en: "Put the filter paper on the balance; read and record its mass." } },
        { vi: "Cân 20–25 g muối", en: "Weigh 20–25 g of salt", icon: "🧂", src: "2.1:7.2", lead: { en: "→ steps 2–3", vi: "→ bước 2–3" },
          note: { vi: "Thêm khoảng 20–25 g muối (chất tan), ghi khối lượng muối, rồi lấy giấy và muối ra.",
                  en: "Add about 20–25 g of salt (the solute), record its mass, then take the paper and salt off." } },
        { vi: "Cân cốc nước", en: "Weigh beaker of water", icon: "🥛", src: "2.1:7.3", lead: { en: "→ step 4", vi: "→ bước 4" },
          note: { vi: "Đặt cốc có ít nhất 100 cm³ nước (dung môi) lên cân và ghi khối lượng.",
                  en: "Put a beaker with at least 100 cm³ of water (the solvent) on the balance and record the mass." } },
        { vi: "Hòa tan rồi cân lại", en: "Dissolve, weigh again", icon: "🔁", src: "2.1:7.4", lead: { en: "→ step 5", vi: "→ bước 5" },
          note: { vi: "Cho muối vào nước, khuấy đến khi tan hết, rồi cân cốc cùng dung dịch muối.",
                  en: "Tip the salt into the water, stir until it has all dissolved, then weigh the beaker and salt solution." } },
        { id: "cons", vi: "Khối lượng bảo toàn", en: "Mass is conserved", icon: "♻️", src: "2.1:8", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Khối lượng chất tan + khối lượng dung môi = khối lượng dung dịch: khối lượng **được bảo toàn (conserved)**.",
                  en: "Mass of solute + mass of solvent = mass of solution: mass is **conserved**." }, n: [
          { vi: "Hạt muối vẫn ở đó", en: "Salt particles stay", icon: "🧂", src: "2.1:8.0", lead: { en: "because", vi: "vì" },
            note: { vi: "Muối tan không biến mất: các hạt muối vẫn ở trong nước.", en: "Dissolved salt has not disappeared: its particles are still in the water." } },
          { vi: "Đúng với mọi dung dịch", en: "True for any solution", icon: "🌐", src: "2.1:8.1", lead: { en: "holds for", vi: "đúng cho" },
            note: { vi: "Khối lượng dung dịch luôn bằng tổng khối lượng chất tan và dung môi.", en: "The mass of a solution always equals the solute mass plus the solvent mass." } },
          { vi: "Không mất khối lượng", en: "No mass is lost", icon: "🟰", src: "2.1:8.2", lead: { en: "=", vi: "=" },
            note: { vi: "Không có chút khối lượng nào bị mất đi.", en: "None of the mass has been lost." } }
        ] }
      ] }
    ] },
    // ───────────── 2.2 Solutions and solubility ─────────────
    { id: "solsec", vi: "Dung dịch và độ tan", en: "Solutions and solubility", icon: "🧪", sec: "2.2", src: "2.2:0",
      note: { vi: "Dung dịch **đậm đặc (concentrated)** có nhiều hạt chất tan hơn dung dịch **loãng (dilute)**.",
              en: "A **concentrated** solution has more solute particles dissolved than a **dilute** one." }, n: [
      { vi: "Mục tiêu bài học", en: "Lesson aims", icon: "🎯", src: "2.2:0.0", lead: { en: "aims to", vi: "nhằm" },
        note: { vi: "Pha dung dịch có nồng độ khác nhau, so sánh số hạt chất tan, tìm hiểu và so sánh độ tan.",
                en: "Make solutions of different concentrations, compare the solute particles, and investigate and compare solubility." } },
      { id: "conc", vi: "Đậm đặc và loãng", en: "Concentrated and dilute", icon: "🔬", src: ["2.2:0.2", "2.2:0.3"], lead: { en: "compares", vi: "so sánh" },
        note: { vi: "Dung dịch tạo thành khi chất tan hòa tan trong dung môi. Dung dịch đường đậm đặc có rất nhiều hạt đường; dung dịch loãng có ít hơn.",
                en: "A solution forms when a solute dissolves in a solvent. A concentrated sugar solution has lots of sugar particles; a dilute one has fewer." } },
      { id: "dye", vi: "Pha loãng phẩm màu", en: "Diluting food dye", icon: "🎨", src: ["2.2:1", "2.2:2"], lead: { en: "is shown by", vi: "thấy qua" },
        note: { vi: "Thêm nước vào phẩm màu đậm đặc để được năm dung dịch A–E, cùng 10 cm³ nhưng ngày càng loãng.",
                en: "Add water to concentrated dye to make five solutions A–E, each 10 cm³ but more and more dilute." }, n: [
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "2.2:1.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Kính bảo hộ, ống nghiệm, giá ống nghiệm, pipette, hai ống đong 10 cm³, phẩm màu đậm đặc, cốc nước.",
                  en: "Safety glasses, test tubes and rack, pipette, two 10 cm³ measuring cylinders, concentrated dye, beaker of water." } },
        { vi: "Dung dịch A: 10 cm³", en: "Solution A: 10 cm³ dye", icon: "🅰️", src: "2.2:1.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Đong 10 cm³ phẩm màu đậm đặc; gần đủ thì dùng pipette thêm bớt từng giọt cho chính xác.",
                  en: "Measure 10 cm³ of concentrated dye; near the mark, use the pipette drop by drop to be accurate." } },
        { vi: "Dung dịch B: 8 + 2", en: "Solution B: 8 + 2", icon: "🅱️", src: "2.2:1.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "8 cm³ phẩm màu đậm đặc thêm 2 cm³ nước.", en: "8 cm³ of concentrated dye plus 2 cm³ of water." } },
        { vi: "C, D, E theo bảng", en: "C, D and E from the table", icon: "📋", src: "2.2:2.0", lead: { en: "→ next", vi: "→ tiếp" },
          note: { vi: "Phẩm màu 6, 4, 2 cm³ với nước 4, 6, 8 cm³; xếp các ống theo thứ tự A–E.",
                  en: "Dye 6, 4 and 2 cm³ with water 4, 6 and 8 cm³; stand the tubes in order A–E." } },
        { vi: "Quan sát kĩ", en: "Look carefully", icon: "👁️", src: "2.2:2.1", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Nhìn kĩ năm dung dịch vừa pha.", en: "Look closely at the five solutions you made." } }
      ] },
      { id: "solub", vi: "Tan được hay không tan", en: "Soluble or insoluble", icon: "🧂", src: "2.2:3", lead: { en: "sorts into", vi: "chia thành" },
        note: { vi: "Chất rắn hòa tan được trong dung môi là chất **tan được (soluble)**; chất không hòa tan là chất **không tan (insoluble)**.",
                en: "A solid that dissolves in a solvent is **soluble**; one that will not dissolve is **insoluble**." }, n: [
        { vi: "Muối ăn và đường", en: "Salt and sugar", icon: "🍚", src: "2.2:3.0", lead: { en: "are soluble:", vi: "tan được:" },
          note: { vi: "Sodium chloride (muối ăn) và đường tan được trong nước.", en: "Sodium chloride (common salt) and sugar are soluble in water." } },
        { id: "iron", vi: "Mạt sắt", en: "Iron filings", icon: "🧲", src: "2.2:3.1", lead: { en: "are insoluble:", vi: "không tan:" },
          note: { vi: "Mạt sắt không tan trong nước.", en: "Iron filings do not dissolve in water." } }
      ] },
      { id: "sat", vi: "Dung dịch bão hòa", en: "Saturated solution", icon: "🛑", src: "2.2:4", lead: { en: "can become", vi: "có thể thành" },
        note: { vi: "Cứ thêm chất rắn tan được đến khi không tan thêm được nữa: dung dịch đã **bão hòa (saturated)**.",
                en: "Keep adding a soluble solid until no more will dissolve: the solution is **saturated**." }, n: [
        { vi: "Không tan thêm được", en: "No more dissolves", icon: "✋", src: "2.2:4.0", lead: { en: "→ when", vi: "→ khi" },
          note: { vi: "Đến một lúc, chất rắn thêm vào không hòa tan thêm được.", en: "There comes a point where the extra solid will not dissolve." } },
        { vi: "Đã bão hòa", en: "Now saturated", icon: "🔒", src: "2.2:4.1", lead: { en: "→ then", vi: "→ lúc đó" },
          note: { vi: "Lúc đó em đã pha được dung dịch bão hòa.", en: "You have then made a saturated solution." } }
      ] },
      { id: "solbty", vi: "Độ tan", en: "Solubility", icon: "📊", src: ["2.2:5", "2.2:7"], lead: { en: "is measured as", vi: "được đo bằng" },
        note: { vi: "**Độ tan (solubility)**: lượng chất tan hòa tan được trong một lượng dung môi đã biết, ví dụ 100 g nước ở 20 °C.",
                en: "**Solubility**: how much solute dissolves in a known amount of solvent, for example 100 g of water at 20 °C." }, n: [
        { vi: "Chất này tan hơn chất kia", en: "Some dissolve more", icon: "⚖️", src: "2.2:5.0", lead: { en: "differs:", vi: "khác nhau:" },
          note: { vi: "Một số chất tan được lại tan nhiều hơn những chất khác.", en: "Some soluble substances are more soluble than others." } },
        { vi: "Muối ăn và lead chloride", en: "Salt and lead chloride", icon: "🆚", src: "2.2:5.1", lead: { en: "compares", vi: "so sánh" },
          note: { vi: "100 cm³ nước hòa tan được rất nhiều sodium chloride nhưng chỉ chút xíu lead chloride.",
                  en: "100 cm³ of water dissolves lots of sodium chloride but only a tiny amount of lead chloride." } },
        { vi: "Bảng độ tan ở 20 °C", en: "Solubility table at 20 °C", icon: "📋", src: "2.2:7.0", lead: { en: "is listed in", vi: "ghi trong" },
          note: { vi: "Gam chất tan trong 100 g nước: sodium chloride 36; copper sulfate 32; calcium chloride 74; potassium chlorate 7; lead chloride 1.",
                  en: "Grams per 100 g of water: sodium chloride 36; copper sulfate 32; calcium chloride 74; potassium chlorate 7; lead chloride 1." } },
        { id: "solbinv", vi: "Đếm thìa chất tan", en: "Counting spatulas", icon: "🥄", src: "2.2:6", lead: { en: "is compared by", vi: "so sánh bằng" },
          note: { vi: "Thí nghiệm «Độ tan trong nước»: đếm số thìa mỗi chất tan được trong cùng một thể tích nước.",
                  en: "Investigation 'Solubility in water': count how many spatulas of each solute dissolve in the same volume of water." }, n: [
          { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "2.2:6.0", lead: { en: "uses", vi: "dùng" },
            note: { vi: "Ống nghiệm, giá, kính bảo hộ, ống đong, thìa; sodium chloride, potassium sulfate, đường; nước ở nhiệt độ phòng.",
                    en: "Test tubes, rack, safety glasses, measuring cylinder, spatula; sodium chloride, potassium sulfate, sugar; water at room temperature." } },
          { vi: "Cùng thể tích nước", en: "Same volume of water", icon: "🧪", src: "2.2:6.1", lead: { en: "→ step 1", vi: "→ bước 1" },
            note: { vi: "Cho cùng một thể tích nước đã đong vào nhiều ống, mỗi chất tan một ống.", en: "Put the same measured volume of water in several tubes, one for each solute." } },
          { vi: "Thêm từng thìa, đếm", en: "Add one at a time, count", icon: "🔢", src: "2.2:6.2", lead: { en: "→ steps 2–4", vi: "→ bước 2–4" },
            note: { vi: "Thêm từng thìa, lắc hoặc khuấy, đếm đến khi không tan thêm; làm với các chất khác; ghi vào bảng.",
                    en: "Add a spatula at a time, shaking or stirring; count until no more dissolves; repeat for each solute; record in a table." } }
        ] },
        { id: "ratio", vi: "Ví dụ mẫu: tỉ lệ", en: "Worked example: in proportion", icon: "✖️", src: "2.2:9", lead: { en: "scales by", vi: "tính theo" },
          note: { vi: "Lượng chất tan tỉ lệ với lượng nước: tính cho 1 g nước rồi nhân lên.", en: "The mass that dissolves is in proportion to the mass of water: work it out for 1 g, then multiply." }, n: [
          { vi: "204 g đường / 100 g nước", en: "204 g sugar per 100 g", icon: "🍬", src: "2.2:9.0", lead: { en: "starts from", vi: "bắt đầu từ" },
            note: { vi: "Ở 20 °C, 204 g đường tan trong 100 g nước.", en: "At 20 °C, 204 g of sugar dissolves in 100 g of water." } },
          { vi: "Gấp đôi nước, gấp đôi đường", en: "Double water, double sugar", icon: "✌️", src: "2.2:9.1", lead: { en: "→ a)", vi: "→ a)" },
            note: { vi: "200 g nước gấp đôi 100 g nên hòa tan gấp đôi: 204 × 2 = 408 g.", en: "200 g of water is twice 100 g, so twice as much dissolves: 204 × 2 = 408 g." } },
          { vi: "Qua 1 g nước", en: "Through 1 g of water", icon: "1️⃣", src: "2.2:9.2", lead: { en: "→ b)", vi: "→ b)" },
            note: { vi: "1 g nước: 204 ÷ 100 = 2.04 g; 50 g nước: 2.04 × 50 = 102 g.", en: "1 g of water: 204 ÷ 100 = 2.04 g; 50 g of water: 2.04 × 50 = 102 g." } }
        ] }
      ] },
      { id: "tempsol", vi: "Nhiệt độ và độ tan", en: "Temperature and solubility", icon: "🌡️", src: "2.2:8", lead: { en: "rises with", vi: "tăng theo" },
        note: { vi: "Với hầu hết chất tan, nhiệt độ càng cao thì độ tan càng lớn.", en: "For most solutes, the higher the temperature, the greater the solubility." }, n: [
        { vi: "Tan nhanh hơn khi nóng", en: "Faster in hot water", icon: "♨️", src: "2.2:8.0", lead: { en: "dissolves", vi: "hòa tan" },
          note: { vi: "Hầu hết chất tan hòa tan nhanh và dễ hơn trong nước nóng so với nước lạnh.", en: "Most solutes dissolve more quickly and easily in hot water than in cold." } },
        { vi: "Hạt nhiều năng lượng hơn", en: "Particles have more energy", icon: "⚡", src: "2.2:8.1", lead: { en: "because", vi: "vì" },
          note: { vi: "Hạt càng nhiều năng lượng thì càng dao động và chuyển động mạnh.", en: "The more energy particles have, the more they vibrate and move." } },
        { vi: "Tan nhiều hơn khi nóng", en: "More dissolves when hot", icon: "📈", src: "2.2:8.2", lead: { en: "so", vi: "nên" },
          note: { vi: "Cùng thể tích, nước nóng hòa tan được khối lượng chất tan lớn hơn nước lạnh.", en: "Hot water dissolves a greater mass of solute than the same volume of cold water." } },
        { vi: "Đường: 204 g → 362 g", en: "Sugar: 204 g → 362 g", icon: "🍬", src: "2.2:8.3", lead: { en: "for example", vi: "ví dụ" },
          note: { vi: "100 g nước hòa tan 204 g đường ở 20 °C nhưng 362 g ở 80 °C.", en: "100 g of water dissolves 204 g of sugar at 20 °C but 362 g at 80 °C." } },
        { id: "solgraph", vi: "Đồ thị độ tan 3 muối", en: "Solubility graph: 3 salts", icon: "📉", src: "2.2:10", lead: { en: "is drawn as", vi: "được vẽ thành" },
          note: { vi: "Bảng và đồ thị độ tan của ba muối từ 0 °C đến 80 °C.", en: "A table and a graph of how soluble three salts are from 0 °C to 80 °C." }, n: [
          { vi: "Potassium nitrate", en: "Potassium nitrate", icon: "🔴", src: "2.2:10.0", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Ở 0, 10, …, 80 °C: 14, 21, 32, 45, 63, 84, 108, 136, 168 g trong 100 g nước.", en: "At 0, 10, …, 80 °C: 14, 21, 32, 45, 63, 84, 108, 136, 168 g per 100 g of water." } },
          { vi: "Sodium nitrate", en: "Sodium nitrate", icon: "🟢", src: "2.2:10.1", lead: { en: "+", vi: "+" },
            note: { vi: "73, 81, 88, 96, 105, 114, 124, 134, 148 g trong 100 g nước.", en: "73, 81, 88, 96, 105, 114, 124, 134, 148 g per 100 g of water." } },
          { vi: "Copper sulfate", en: "Copper sulfate", icon: "🔵", src: "2.2:10.2", lead: { en: "and", vi: "và" },
            note: { vi: "13, 15, 17, 20, 30, 35, 40, 47, 56 g trong 100 g nước.", en: "13, 15, 17, 20, 30, 35, 40, 47, 56 g per 100 g of water." } },
          { vi: "Các trục đồ thị", en: "The graph's axes", icon: "📐", src: "2.2:10.3", lead: { en: "is read on", vi: "đọc trên" },
            note: { vi: "Trục ngang: nhiệt độ (°C). Trục đứng: khối lượng muối tan trong 100 g nước (g).", en: "Horizontal axis: temperature (°C). Vertical axis: mass of salt dissolved in 100 g of water (g)." } }
        ] }
      ] },
      { id: "othsolv", vi: "Dung môi khác", en: "Other solvents", icon: "🧴", src: "2.2:11", lead: { en: "is not only", vi: "không chỉ là" },
        note: { vi: "Nước không phải dung môi duy nhất: chất không tan trong nước có thể tan trong dung môi khác.",
                en: "Water is not the only solvent: something insoluble in water may dissolve in another solvent." }, n: [
        { vi: "Sơn dầu → methanol", en: "Oil paint → methanol", icon: "🖌️", src: "2.2:11.0", lead: { en: "like", vi: "như" },
          note: { vi: "Một số sơn dầu không tan trong nước; rửa cọ cần dung môi như methanol (methylated spirits).",
                  en: "Some oil paints are insoluble in water; brushes are cleaned with a solvent such as methanol (methylated spirits)." } },
        { vi: "Sơn móng tay → propanone", en: "Nail polish → propanone", icon: "💅", src: "2.2:11.1", lead: { en: "such as", vi: "chẳng hạn" },
          note: { vi: "Sơn móng tay tan trong nước rửa sơn móng tay, thường chứa dung môi propanone (acetone).",
                  en: "Nail polish dissolves in nail polish remover, which usually contains the solvent propanone (acetone)." } }
      ] }
    ] },
    // ───────────── 2.3 Planning a solubility investigation ─────────────
    { id: "planning", vi: "Lập kế hoạch thí nghiệm", en: "Planning an investigation", icon: "📝", sec: "2.3", src: "2.3:0",
      note: { vi: "Lập kế hoạch một thí nghiệm có tính đến mọi biến, rồi tiến hành nó.", en: "Plan an investigation that thinks about every variable, then carry it out." }, n: [
      { id: "vars", vi: "Các biến", en: "Variables", icon: "🎛️", src: "2.3:1", lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "Mọi yếu tố có thể ảnh hưởng đến kết quả gọi là **các biến (variables)**.", en: "Everything that could affect the results is a **variable**; together they are the **variables**." }, n: [
        { vi: "Nhiệt độ và muối", en: "Temperature and salt", icon: "🌡️", src: "2.3:1.0", lead: { en: "is about", vi: "nói về" },
          note: { vi: "Một nhóm bạn bàn cách tìm hiểu nhiệt độ ảnh hưởng thế nào đến lượng muối tan trong nước.",
                  en: "A group plans how to find out how temperature affects the amount of salt that dissolves in water." } },
        { vi: "Ý kiến của nhóm", en: "The group's ideas", icon: "💬", src: "2.3:1.1", lead: { en: "lists", vi: "nêu" },
          note: { vi: "Muối tan nhanh hơn trong nước nóng; thể tích nước có ảnh hưởng; đếm số thìa muối; chỉ thay đổi nhiệt độ nước.",
                  en: "Salt dissolves faster in hot water; the volume of water matters; count the spatulas of salt; change only the water temperature." } }
      ] },
      { id: "plan", vi: "Kế hoạch của nhóm", en: "The group's plan", icon: "🗒️", src: "2.3:2", lead: { en: "leads to", vi: "dẫn đến" },
        note: { vi: "Đếm số thìa muối tan trong 50 cm³ nước ở các nhiệt độ từ 20 °C đến 80 °C.", en: "Count the spatulas of salt that dissolve in 50 cm³ of water at temperatures from 20 °C to 80 °C." }, n: [
        { vi: "Sodium chloride, làm lại", en: "Sodium chloride, repeated", icon: "🔁", src: "2.3:2.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Muối là sodium chloride; làm lại ở nhiều nhiệt độ.", en: "The salt is sodium chloride; the test is repeated at different temperatures." } },
        { vi: "Đổi nhiệt độ, đếm thìa", en: "Change temp, count spatulas", icon: "🔢", src: "2.3:2.1", lead: { en: "changes", vi: "thay đổi" },
          note: { vi: "Các bạn thay đổi nhiệt độ nước; số thìa muối tan phụ thuộc vào nhiệt độ đó.",
                  en: "They change the water temperature; the number of spatulas that dissolve depends on it." } },
        { vi: "Giữ nguyên thể tích nước", en: "Same volume of water", icon: "📏", src: "2.3:2.2", lead: { en: "keeps", vi: "giữ" },
          note: { vi: "Thể tích nước được giữ nguyên để phép thử công bằng.", en: "The volume of water is kept the same so the test is fair." } }
      ] },
      { id: "three", vi: "Ba loại biến", en: "Three kinds of variable", icon: "🔺", src: "2.3:3", lead: { en: "are sorted into", vi: "chia thành" },
        note: { vi: "Biến em đổi, biến em đo, và các biến em giữ nguyên.", en: "The variable you change, the one you measure, and the ones you keep the same." }, n: [
        { id: "indep", vi: "Biến độc lập", en: "Independent variable", icon: "🎚️", lead: { en: "you change the", vi: "em đổi" },
          note: { vi: "**Biến độc lập (independent variable)**: biến em chủ động thay đổi.", en: "**Independent variable**: the one you choose to change." } },
        { id: "dep", vi: "Biến phụ thuộc", en: "Dependent variable", icon: "📏", lead: { en: "you measure the", vi: "em đo" },
          note: { vi: "**Biến phụ thuộc (dependent variable)**: biến em đo; nó phụ thuộc vào biến độc lập.", en: "**Dependent variable**: the one you measure; it depends on the independent variable." } },
        { id: "ctrl", vi: "Biến kiểm soát", en: "Control variables", icon: "🔒", lead: { en: "you keep the", vi: "em giữ" },
          note: { vi: "**Biến kiểm soát (control variables)**: các biến giữ nguyên để phép thử công bằng.", en: "**Control variables**: the ones you keep the same so the test is fair." } },
        { vi: "Trong tranh của sách", en: "In the book's pictures", icon: "🖼️", src: "2.3:3.0", lead: { en: "is shown by", vi: "thể hiện qua" },
          note: { vi: "Thể tích nước giữ nguyên (ống đong); nhiệt độ được đổi (nhiệt kế); số thìa muối được đo.",
                  en: "Volume of water kept the same (measuring cylinder); temperature changed (thermometer); spatulas of salt measured." } }
      ] },
      { id: "axes", vi: "Biến nào trên trục nào", en: "Which axis for which", icon: "📈", src: "2.3:4", lead: { en: "are plotted on", vi: "được vẽ trên" },
        note: { vi: "Biến độc lập luôn ở trục ngang; biến phụ thuộc luôn ở trục đứng.", en: "The independent variable always goes along the horizontal axis; the dependent variable goes up the vertical axis." }, n: [
        { vi: "Trục ngang: biến độc lập", en: "Across: independent", icon: "↔️", lead: { en: "puts across", vi: "đặt ngang" },
          note: { vi: "Giá trị em chọn trước nằm dọc trục ngang.", en: "The values you chose go along the bottom." } },
        { vi: "Trục đứng: biến phụ thuộc", en: "Up: dependent", icon: "↕️", lead: { en: "puts up", vi: "đặt dọc" },
          note: { vi: "Kết quả em đo được đi lên theo trục đứng.", en: "The results you measured go up the side." } }
      ] },
      { id: "part1", vi: "Phần 1: lập kế hoạch", en: "Part 1: planning", icon: "🧭", src: "2.3:5", lead: { en: "→ first", vi: "→ đầu tiên" },
        note: { vi: "Chọn thể tích nước, cách đổi và giữ nhiệt độ, **khoảng giá trị (range)** và **bước nhảy (interval)** của nhiệt độ.",
                en: "Choose the volume of water, how to change and hold the temperature, and the **range** and **interval** of temperatures." }, n: [
        { vi: "Đề tài", en: "The question", icon: "❓", src: "2.3:5.0", lead: { en: "asks", vi: "hỏi" },
          note: { vi: "Nhiệt độ nước ảnh hưởng thế nào đến lượng sodium chloride tan được; làm theo nhóm 2–3 bạn.",
                  en: "How does water temperature affect how much sodium chloride dissolves? Work in a group of two or three." } },
        { vi: "Cần xem xét", en: "Things to consider", icon: "✅", src: "2.3:5.1", lead: { en: "considers", vi: "xem xét" },
          note: { vi: "Các biến, đánh giá rủi ro, dụng cụ và phương pháp.", en: "The variables, risk assessments, equipment and method." } },
        { id: "range", vi: "Khoảng giá trị", en: "Range", icon: "↔️", src: "2.3:5.2", lead: { en: "chooses a", vi: "chọn" },
          note: { vi: "**Khoảng giá trị (range)**: từ nhiệt độ thấp nhất đến cao nhất – phải làm được trong thực tế.",
                  en: "**Range**: from the lowest to the highest temperature – it must be practical." } },
        { id: "intv", vi: "Bước nhảy", en: "Interval", icon: "🪜", src: "2.3:5.2", lead: { en: "and an", vi: "và" },
          note: { vi: "**Bước nhảy (interval)**: khoảng cách giữa hai giá trị liền nhau, ví dụ mỗi 10 °C hay mỗi 5 °C.",
                  en: "**Interval**: the gap between one value and the next, for example every 10 °C or every 5 °C." } }
      ] },
      { id: "fullplan", vi: "Một kế hoạch đầy đủ", en: "A full plan", icon: "📑", src: "2.3:6", lead: { en: "→ then", vi: "→ rồi" },
        note: { vi: "Kế hoạch còn cần: an toàn, dụng cụ, phương pháp từng bước và bảng kết quả.", en: "The plan also needs safety, equipment, a step-by-step method and a results table." }, n: [
        { vi: "An toàn, dụng cụ, cách làm", en: "Safety, kit, method", icon: "🥽", src: "2.3:6.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Làm gì để an toàn; cần dụng cụ gì; dùng phương pháp nào.", en: "How to stay safe, what equipment you need and which method to use." } },
        { vi: "Bảng kết quả", en: "Results table", icon: "📋", src: "2.3:6.1", lead: { en: "prepares", vi: "chuẩn bị" },
          note: { vi: "Mấy cột, tiêu đề và đơn vị gì, đo mấy lần, có lặp lại phép thử không.", en: "How many columns, which headings and units, how many readings, and whether to repeat tests." } },
        { vi: "Hỏi giáo viên trước", en: "Check with the teacher", icon: "👩‍🏫", src: "2.3:6.2", lead: { en: "is checked by", vi: "được duyệt bởi" },
          note: { vi: "Trao đổi với giáo viên, sửa nếu cần, rồi viết đầy đủ phương pháp từng bước trước khi làm.",
                  en: "Talk it over with your teacher, change it if needed, and write the full step-by-step method before you start." } }
      ] },
      { id: "part2", vi: "Phần 2: tiến hành", en: "Part 2: carrying it out", icon: "🔬", src: "2.3:7", lead: { en: "→ finally", vi: "→ cuối cùng" },
        note: { vi: "Làm theo kế hoạch, vẽ đồ thị và giải thích kết quả.", en: "Carry out your plan, plot a graph and explain the results." }, n: [
        { vi: "Làm theo từng bước", en: "Follow your method", icon: "👣", src: "2.3:7.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Lấy dụng cụ đã chọn và làm theo phương pháp từng bước của mình.", en: "Collect the equipment you chose and follow your own step-by-step method." } },
        { vi: "Vẽ đồ thị, giải thích", en: "Plot and explain", icon: "📈", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Vẽ đồ thị phù hợp và giải thích điều em tìm ra.", en: "Plot a suitable graph and explain what you found out." } }
      ] }
    ] },
    // ───────────── 2.4 Paper chromatography ─────────────
    { id: "chrom", vi: "Sắc ký giấy", en: "Paper chromatography", icon: "🌈", sec: "2.4", src: "2.4:0",
      note: { vi: "Mực đen là hỗn hợp nhiều mực màu; có thể tách chúng bằng **sắc ký giấy (paper chromatography)**.",
              en: "Black ink is a mixture of coloured inks; they can be separated by **paper chromatography**." }, n: [
      { id: "cgram", vi: "Sắc ký đồ", en: "Chromatogram", icon: "🖼️", src: "2.4:1", lead: { en: "makes a", vi: "tạo ra" },
        note: { vi: "Nước thấm lên giấy làm các màu tách nhau ra; hình thu được là **sắc ký đồ (chromatogram)**.",
                en: "Water soaks up the paper and the colours separate; the picture you get is a **chromatogram**." }, n: [
        { vi: "Mục tiêu bài học", en: "Lesson aims", icon: "🎯", src: "2.4:0.0", lead: { en: "aims to", vi: "nhằm" },
          note: { vi: "Dùng sắc ký giấy tách các chất đã hòa tan, đọc sắc ký đồ, dùng ngôn ngữ khoa học chính xác.",
                  en: "Separate dissolved substances by paper chromatography, read chromatograms, and use scientific words accurately." } },
        { vi: "Mực đen: nhiều màu", en: "Black ink: many colours", icon: "🖊️", src: "2.4:0.2", lead: { en: "separates", vi: "tách" },
          note: { vi: "Mực đen trông như một màu nhưng thật ra là hỗn hợp nhiều mực màu.", en: "Black ink looks like one colour but is really a mixture of coloured inks." } },
        { vi: "Giấy đặc biệt", en: "Special paper", icon: "📃", src: "2.4:0.3", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Một loại giấy đặc biệt, gần giống giấy lọc.", en: "A special paper, rather like filter paper." } },
        { vi: "Chấm mực, nước thấm lên", en: "Ink spot, water rises", icon: "💧", src: "2.4:1.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Một chấm mực đen nhỏ trên giấy; nước trong cốc thấm dần lên giấy.", en: "A small spot of black ink sits on the paper; water in the beaker soaks up into it." } },
        { vi: "Các màu tách ra", en: "Colours separate", icon: "🌈", src: "2.4:1.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Khi nước đi lên, các mực màu tạo nên mực đen tách khỏi nhau.", en: "As the water climbs, the coloured inks that make up the black ink move apart." } }
      ] },
      { id: "whysep", vi: "Vì sao màu tách ra", en: "Why colours separate", icon: "🤔", src: "2.4:2", lead: { en: "works because", vi: "được vì" },
        note: { vi: "Các mực có độ tan khác nhau: mực càng dễ tan thì bị kéo đi càng xa.", en: "The inks have different solubilities: the more soluble an ink, the further it is carried." }, n: [
        { vi: "Nước là dung môi", en: "Water is the solvent", icon: "💧", src: "2.4:2.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Nước hòa tan các mực màu và mang hạt mực theo khi đi lên.", en: "Water dissolves the coloured inks and carries their particles up with it." } },
        { vi: "Mỗi màu một quãng", en: "Each its own distance", icon: "📏", src: "2.4:2.1", lead: { en: "so", vi: "nên" },
          note: { vi: "Mỗi loại hạt mực đi một quãng khác nhau rồi bị để lại trên giấy, vì độ tan không như nhau.",
                  en: "Each kind of ink particle travels a different distance before it is left on the paper, as their solubilities differ." } },
        { vi: "Bút xanh lá, đen, đỏ", en: "Green, black, red pens", icon: "🖍️", src: "2.4:2.2", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Ảnh trong sách: các mực màu tạo nên mực của ba chiếc bút.", en: "Book photo: the coloured inks inside three pens." } },
        { id: "perm", vi: "Mực permanent", en: "Permanent ink", icon: "🖋️", src: "2.4:3", lead: { en: "but not for", vi: "nhưng không với" },
          note: { vi: "Mực bút dạ **permanent** không tan trong nước, nên cần dung môi khác.", en: "**Permanent** marker ink is not soluble in water, so it needs a different solvent." }, n: [
          { vi: "Không tan trong nước", en: "Not soluble in water", icon: "🚱", src: "2.4:3.0", lead: { en: "is", vi: "là" },
            note: { vi: "Mực của bút dạ permanent không tan trong nước.", en: "The ink in permanent marker pens does not dissolve in water." } },
          { vi: "Dùng cồn", en: "Use alcohol", icon: "🍶", src: "2.4:3.1", lead: { en: "needs", vi: "cần" },
            note: { vi: "Muốn tách màu của loại mực này phải dùng dung môi khác, như cồn.", en: "To separate these colours you need another solvent, such as alcohol." } }
        ] }
      ] },
      { id: "inkinv", vi: "Tách màu trong mực", en: "Separating ink colours", icon: "🧪", src: "2.4:4", lead: { en: "is done by", vi: "được làm bằng" },
        note: { vi: "Vạch bút chì, chấm mực thật nhỏ, treo giấy vào cốc nước.", en: "A pencil line, a tiny ink spot, and the paper hung in a beaker of water." }, n: [
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "2.4:4.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Giấy sắc ký (hoặc giấy lọc), cốc, nước, bút chì, thước, đũa thủy tinh hoặc que, mực hoặc bút, pipette.",
                  en: "Chromatography (or filter) paper, beaker, water, pencil, ruler, glass rod or spill, ink or pens, pipette." } },
        { vi: "Vạch chì, chấm mực", en: "Pencil line, ink spot", icon: "✏️", src: "2.4:4.1", lead: { en: "→ steps 1–3", vi: "→ bước 1–3" },
          note: { vi: "Kẻ vạch bút chì cách đầu dải giấy khoảng 1 cm; chấm mực thật nhỏ trên vạch; để khô rồi chấm thêm.",
                  en: "Pencil line about 1 cm from the end; a very small ink spot on it; let it dry, then add a little more." } },
        { vi: "Treo giấy vào nước", en: "Hang it in water", icon: "🪝", src: "2.4:4.2", lead: { en: "→ steps 4–5", vi: "→ bước 4–5" },
          note: { vi: "Nước sâu khoảng 2 cm; đầu giấy vừa chạm nước, chấm mực ở trên mặt nước.", en: "Water about 2 cm deep; the end of the paper just dips in, with the spot above the water." } },
        { vi: "Lấy ra trước khi tới đỉnh", en: "Remove before the top", icon: "⏱️", src: "2.4:4.3", lead: { en: "→ steps 6–8", vi: "→ bước 6–8" },
          note: { vi: "Theo dõi nước lên; lấy giấy ra trước khi nước tới đỉnh (giấy ướt dễ rách); để khô và dán vào vở.",
                  en: "Watch the water rise; take the paper out before it reaches the top (wet paper tears); dry it and stick it in." } },
        { vi: "Thử chất lỏng khác", en: "Try other liquids", icon: "🍭", src: "2.4:4.4", lead: { en: "can test", vi: "có thể thử" },
          note: { vi: "Mực, phẩm màu từ kẹo hay siro trái cây, cả bút dạ permanent.", en: "Inks, food dyes from sweets or fruit syrup, even permanent markers." } },
        { id: "side", vi: "Chấm cạnh nhau", en: "Side by side", icon: "↔️", src: "2.4:5", lead: { en: "compares", vi: "so sánh" },
          note: { vi: "Chấm nhiều chất cạnh nhau trên một tờ giấy lớn và chạy dung môi cùng lúc.", en: "Spot several substances side by side on one big sheet and run the solvent through them all at once." }, n: [
          { vi: "Bể sắc ký lớn", en: "Large tank", icon: "🗄️", src: "2.4:5.1", lead: { en: "uses a", vi: "dùng" },
            note: { vi: "Nhà khoa học đặt tờ giấy lớn có nhiều mẫu trong một bể sắc ký lớn.", en: "A scientist stands a large sheet with many samples in a big chromatography tank." } },
          { vi: "Nhiều bút dạ", en: "Many felt-tip pens", icon: "🖍️", src: "2.4:5.2", lead: { en: "shows", vi: "cho thấy" },
            note: { vi: "Ảnh: sắc ký đồ các màu trong nhiều bút dạ khác nhau.", en: "Photo: a chromatogram of the colours in many different felt-tip pens." } }
        ] }
      ] },
      { id: "dyes", vi: "Phẩm màu thực phẩm", en: "Food dyes", icon: "🍬", src: "2.4:6", lead: { en: "tests", vi: "kiểm tra" },
        note: { vi: "Có phẩm màu là chất tinh khiết (một chất), có loại là hỗn hợp; cần biết để tránh chất gây hại.",
                en: "Some food dyes are pure (one substance), others are mixtures; we need to know in case any are harmful." }, n: [
        { id: "puredye", vi: "Phẩm màu tinh khiết", en: "Pure dye", icon: "🟡", src: "2.4:6.1", lead: { en: "can be a", vi: "có thể là" },
          note: { vi: "Chỉ chứa một chất.", en: "It contains only one substance." }, n: [
          { vi: "Một chất", en: "One substance", icon: "1️⃣", lead: { en: "has", vi: "có" },
            note: { vi: "Phẩm màu tinh khiết là một chất duy nhất.", en: "A pure dye is a single substance." } },
          { vi: "Một vết", en: "One spot", icon: "🔴", lead: { en: "gives", vi: "cho" },
            note: { vi: "Trên sắc ký đồ nó chỉ cho một vết màu.", en: "On a chromatogram it gives just one spot." } }
        ] },
        { id: "dyeboth", vi: "Điểm chung", en: "What both share", icon: "🤝", src: ["2.4:6.0", "2.4:6.2"], lead: { en: "+", vi: "+" },
          note: { vi: "Phẩm màu nào cũng được nghiên cứu bằng sắc ký và kiểm tra độ an toàn.", en: "Every dye is studied by chromatography and checked for safety." }, n: [
          { vi: "Nghiên cứu bằng sắc ký", en: "Studied by chromatography", icon: "🔬", src: "2.4:6.0", lead: { en: "is", vi: "được" },
            note: { vi: "Nhà khoa học dùng sắc ký để nghiên cứu phẩm màu trong thực phẩm.", en: "Scientists use chromatography to study the dyes in food." } },
          { vi: "Kiểm tra có hại không", en: "Checked for harm", icon: "⚠️", src: "2.4:6.2", lead: { en: "is also", vi: "cũng được" },
            note: { vi: "Cần biết chính xác chất nào có trong thực phẩm, vì có chất có thể độc hoặc gây dị ứng.",
                    en: "We must know exactly what is in processed food, as a substance could be toxic or cause allergies." } }
        ] },
        { id: "mixdye", vi: "Phẩm màu hỗn hợp", en: "Mixed dye", icon: "🟤", src: "2.4:6.1", lead: { en: "or a", vi: "hoặc là" },
          note: { vi: "Chứa hỗn hợp nhiều chất.", en: "It contains a mixture of substances." }, n: [
          { vi: "Nhiều chất", en: "Several substances", icon: "🔢", lead: { en: "has", vi: "có" },
            note: { vi: "Phẩm màu hỗn hợp gồm từ hai chất trở lên.", en: "A mixed dye is made of two or more substances." } },
          { vi: "Nhiều vết", en: "Several spots", icon: "🌈", lead: { en: "gives", vi: "cho" },
            note: { vi: "Trên sắc ký đồ nó cho nhiều vết ở các độ cao khác nhau.", en: "On a chromatogram it gives several spots at different heights." } }
        ] }
      ] },
      { id: "health", vi: "Kiểm tra an toàn", en: "Public health checks", icon: "🩺", src: "2.4:7", lead: { en: "is used for", vi: "được dùng để" },
        note: { vi: "Nhà khoa học y tế so sánh sắc ký đồ của sản phẩm với sắc ký đồ của các phẩm màu được phép.",
                en: "Public health scientists compare a product's chromatogram with those of the permitted colourings." }, n: [
        { vi: "Thuốc nhuộm tóc, mực bút", en: "Hair dye and pen ink", icon: "💇", src: "2.4:7.0", lead: { en: "also checks", vi: "cũng kiểm tra" },
          note: { vi: "Họ cũng kiểm tra phẩm màu trong thuốc nhuộm tóc hay mực bút.", en: "They also check the colourings in products such as hair dye and pen ink." } },
        { vi: "So với phẩm màu được phép", en: "Compare with permitted", icon: "🆚", src: "2.4:7.1", lead: { en: "works by", vi: "làm bằng cách" },
          note: { vi: "Chạy dung dịch sản phẩm cạnh các phẩm màu được phép rồi so sánh các vết.", en: "Run a solution of the product beside the permitted colourings and compare the spots." } },
        { vi: "Ví dụ «Sunny Red»", en: "Example: 'Sunny Red'", icon: "💄", src: "2.4:7.2", lead: { en: "is seen in", vi: "thấy ở" },
          note: { vi: "Thuốc nhuộm tóc «Sunny Red» cho bốn chất A, B, C, D trên sắc ký đồ.", en: "A hair dye called 'Sunny Red' shows four substances A, B, C and D." } }
      ] },
      { id: "leaf", vi: "Màu xanh của lá", en: "The green in leaves", icon: "🍃", src: "2.4:9", lead: { en: "also tests", vi: "còn thử" },
        note: { vi: "Màu xanh của lá có tinh khiết không? Dùng ethanol làm dung môi; điểm xa nhất nó lên tới là **tuyến dung môi (solvent front)**.",
                en: "Is the green colour in leaves pure? Ethanol is the solvent; the furthest point it reaches is the **solvent front**." }, n: [
        { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "2.4:9.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Rau chân vịt (spinach), chày và cối, ethanol, pipette, giấy sắc ký, cốc, bút chì, đũa thủy tinh.",
                  en: "Spinach, pestle and mortar, ethanol, pipette, chromatography paper, beaker, pencil, glass rod." } },
        { vi: "An toàn với ethanol", en: "Safety with ethanol", icon: "🔥", src: "2.4:9.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Làm ở phòng thoáng khí, không có nguồn nhiệt ở gần.", en: "Work in a well-ventilated room with no heat sources near you." } },
        { vi: "Giã lá, kẻ vạch", en: "Crush leaves, draw line", icon: "🥣", src: "2.4:9.2", lead: { en: "→ steps 1–2", vi: "→ bước 1–2" },
          note: { vi: "Giã rau với vài giọt ethanol, để 10 phút cho sắc tố tan; kẻ vạch chì và dấu chéo cách đầu giấy 1 cm.",
                  en: "Crush spinach with a few drops of ethanol, leave 10 minutes for the pigment to dissolve; pencil line and cross 1 cm from the end." } },
        { vi: "Chấm dịch, treo giấy", en: "Spot it, hang it", icon: "💚", src: "2.4:9.3", lead: { en: "→ steps 3–4", vi: "→ bước 3–4" },
          note: { vi: "Chấm dịch xanh lên dấu chéo, để khô rồi chấm thêm; treo giấy trong cốc ethanol, vạch chì ngay trên mặt ethanol.",
                  en: "Spot green liquid on the cross, dry, add more; hang the paper in a beaker of ethanol with the line just above it." } },
        { vi: "Lấy ra, để khô", en: "Take out, let dry", icon: "⏱️", src: "2.4:9.4", lead: { en: "→ step 5", vi: "→ bước 5" },
          note: { vi: "Lấy giấy ra trước khi ethanol lên tới đỉnh, để sắc ký đồ khô rồi dán vào vở.", en: "Remove the paper before the ethanol reaches the top; let the chromatogram dry and stick it in." } },
        { vi: "Tuyến dung môi", en: "Solvent front", icon: "🏁", lead: { en: "marks the", vi: "đánh dấu" },
          note: { vi: "**Tuyến dung môi (solvent front)**: điểm xa nhất dung môi lên tới trên giấy.", en: "**Solvent front**: the furthest point the solvent reaches on the paper." } }
      ] },
      { id: "project", vi: "Công thức bí mật", en: "The secret formula", icon: "🕵️", src: "2.4:10", lead: { en: "solves", vi: "giải" },
        note: { vi: "Dự án: dùng sắc ký tìm chiếc bút đã viết mẩu giấy giả mạo.", en: "Project: use chromatography to find the pen that wrote a fake note." }, n: [
        { vi: "Thuốc của giáo sư Sneeze", en: "Professor Sneeze's medicine", icon: "💊", src: "2.4:10.0", lead: { en: "begins with", vi: "bắt đầu từ" },
          note: { vi: "Giáo sư Sneeze chế ra thuốc phòng ho và cảm lạnh; có kẻ muốn đánh cắp công thức.", en: "Professor Sneeze made a medicine against coughs and colds; someone wants to steal the formula." } },
        { vi: "Mẩu giấy giả", en: "The fake note", icon: "✉️", src: "2.4:10.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Mẩu giấy ký tên giáo sư Clean mời ông lúc 11 giờ, nhưng bà không gửi; khi ông về, công thức đã mất.",
                  en: "A note signed by Professor Clean invites him at 11.00 am, but she never sent it; when he returns, the formula is gone." } },
        { vi: "So mực với 4 bút", en: "Match ink to 4 pens", icon: "🖊️", src: "2.4:10.2", lead: { en: "→ task", vi: "→ nhiệm vụ" },
          note: { vi: "Mực trên giấy đã hòa tan trong nước; làm sắc ký đồ và so với bút A, B, C, D của bốn người bị nghi.",
                  en: "The note's ink is dissolved in water; make a chromatogram and compare it with pens A, B, C and D of four suspects." } }
      ] }
    ] }
  ] },
  links: [
    { a: "ptheory", b: "tempsol", vi: "giải thích", en: "explains" },
    { a: "dvm", b: "solvsol", vi: "cần cả hai", en: "needs both" },
    { a: "solbinv", b: "plan", vi: "cùng cách với", en: "same method as" },
    { a: "tempsol", b: "part1", vi: "được thử lại ở", en: "is tested in" },
    { a: "solgraph", b: "axes", vi: "theo quy tắc", en: "follows the rule" },
    { a: "ctrl", b: "solbinv", vi: "làm công bằng", en: "keeps fair" },
    { a: "whysep", b: "solbty", vi: "phụ thuộc vào", en: "depends on" },
    { a: "perm", b: "othsolv", vi: "cần", en: "needs one of" },
    { a: "leaf", b: "othsolv", vi: "dùng một trong", en: "uses one of" },
    { a: "mixdye", b: "mixt", vi: "cũng là", en: "is also a" }
  ]
});
