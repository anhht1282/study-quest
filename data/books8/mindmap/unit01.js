// 🧠 Concept map — Unit 1 Respiration (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 1, full: true,
  // Only pure class activities (practicals to watch, group work, self-assessment, projects) or the book's own questions
  skip: [
    "1.1:3.3", "1.1:4.1", "1.1:8",
    "1.2:0.1", "1.2:7.1", "1.2:7.2", "1.2:9.1", "1.2:9.2", "1.2:10.0", "1.2:11.0",
    "1.3:3.0", "1.3:10.2", "1.3:10.3",
    "1.4:0.1", "1.4:5.2", "1.4:9.3", "1.4:10.1", "1.4:11.1", "1.4:11.2", "1.4:11.3",
    "1.5:0.3", "1.5:3.2", "1.5:3.3", "1.5:8.3", "1.5:11.2"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    // 1.1: the path of air drawn part by part on the book's diagram
    path: { fig: "1.1:4", steps: [0, 1, 2, 2, 3] },
    diag: { fig: "1.1:4", steps: [4, 4, 3] },
    // 1.2: one air sac, the agar model, the limewater kit
    alveoli: { fig: "1.2:2", steps: [1, 4, 0] },
    diff: { fig: "1.2:2", steps: [3, 3, null, 4, null] },
    agar: { fig: "1.2:8", steps: [0, 2, 3, 4, 3] },
    lime: { fig: "1.2:10", steps: [1, 2, 3, null, 2, null] },
    // 1.3: measuring one breath, breathing in and out step by step, the model, then the sorting game
    bottle: { fig: "1.3:1", steps: [0, null, 0, 1, 3, null, null] },
    inhale: { fig: "1.3:6", steps: [1, 2, 3, 4] },
    exhale: { fig: "1.3:8", steps: [1, 1, 2, 3, 4] },
    model: { fig: "1.3:10" },
    s13: { extra: [{ type: "venn", icon: "⚖️", en: "Breathing in or breathing out?", vi: "Hít vào hay thở ra?", fig: "1.3:6",
      a: { en: "Only breathing in", vi: "Chỉ khi hít vào" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only breathing out", vi: "Chỉ khi thở ra" },
      onlyA: "inhale", shared: "bothbr", onlyB: "exhale",
      none: { en: "Nothing here", vi: "Không có gì ở đây" },
      take: ["bothbr"] }] },
    // 1.4: inside a mitochondrion, the pea flasks
    mito: { fig: "1.4:5", steps: [5, 3, null] },
    seeds: { fig: "1.4:9", steps: [null, 3, 4, 4] },
    // 1.5: blood under the microscope, the red cell's parts, then the sorting game
    plasma: { fig: "1.5:1", steps: [0, null, null] },
    rbc: { fig: "1.5:5", steps: [2, 3, 1, 0, null, null] },
    wbc: { fig: "1.5:1", steps: [2, 2, null, null, null, null] },
    s15: { extra: [{ type: "venn", icon: "⚖️", en: "Red cell or white cell?", vi: "Hồng cầu hay bạch cầu?", fig: "1.5:1",
      a: { en: "Only red blood cells", vi: "Chỉ hồng cầu" }, both: { en: "Both", vi: "Cả hai" }, b: { en: "Only white blood cells", vi: "Chỉ bạch cầu" },
      onlyA: "rbc", shared: "bothc", onlyB: "wbc",
      none: { en: "Nothing here", vi: "Không có gì ở đây" },
      take: ["bothc"] }] }
  },
  root: { vi: "Hô hấp", en: "Respiration", icon: "🫁",
    note: { vi: "Mọi tế bào sống đều **hô hấp (respire)**; hệ hô hấp và máu đưa oxygen đến tế bào và mang carbon dioxide đi.",
            en: "Every living cell **respires**; the respiratory system and the blood bring it oxygen and take carbon dioxide away." },
    n: [
    // ───────────── 1.1 The human respiratory system ─────────────
    { id: "s11", vi: "Hệ hô hấp ở người", en: "Human respiratory system", icon: "🫁", sec: "1.1",
      note: { vi: "Các cơ quan lấy oxygen từ không khí và thải carbon dioxide hợp thành **hệ hô hấp (respiratory system)**.",
              en: "The organs that take oxygen out of the air and get rid of carbon dioxide make up the **respiratory system**." }, n: [
      { id: "resp", vi: "Hô hấp tế bào", en: "Respiration", icon: "⚗️", src: ["1.1:0", "1.1:0.0", "1.1:0.1"], lead: { en: "serves", vi: "phục vụ" },
        note: { vi: "**Hô hấp tế bào (respiration)** là chuỗi phản ứng hóa học diễn ra trong từng tế bào sống; mọi sinh vật đều hô hấp.",
                en: "**Respiration** is a series of chemical reactions inside every living cell. All living things respire." }, n: [
        { id: "aerobic", vi: "Hô hấp hiếu khí", en: "Aerobic respiration", icon: "💨", src: "1.1:1", lead: { en: "is usually", vi: "thường là" },
          note: { vi: "**Hô hấp hiếu khí (aerobic respiration)** là kiểu hô hấp thường diễn ra trong tế bào của ta.",
                  en: "**Aerobic respiration** is the kind of respiration that usually happens in our cells." }, n: [
          { vi: "Oxygen", en: "Oxygen", icon: "🫧", src: "1.1:1.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "Hô hấp hiếu khí cần oxygen.", en: "Aerobic respiration needs oxygen." } },
          { vi: "Carbon dioxide", en: "Carbon dioxide", icon: "♻️", src: "1.1:1.1", lead: { en: "gives out", vi: "thải ra" },
            note: { vi: "Carbon dioxide là chất thải tế bào tạo ra trong quá trình này.", en: "Carbon dioxide is the waste product the cells make." } }
        ] }
      ] },
      { id: "bloodrun", vi: "Máu chở khí", en: "Blood carries the gases", icon: "🩸", src: "1.1:2", lead: { en: "works with", vi: "phối hợp với" },
        note: { vi: "Máu nhận oxygen ở phổi, đưa đến mọi tế bào, rồi mang carbon dioxide về phổi.",
                en: "The blood picks up oxygen in the lungs, takes it to every cell and carries carbon dioxide back to the lungs." }, n: [
        { vi: "Không khí vào phổi", en: "Air into the lungs", icon: "🌬️", src: "1.1:2.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Không khí quanh ta có oxygen; khi thở, ta đưa không khí vào phổi.", en: "The air around you contains oxygen; when you breathe, air goes into your lungs." } },
        { vi: "Oxygen vào máu", en: "Oxygen into the blood", icon: "➡️", src: "1.1:2.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Một phần oxygen trong không khí đi vào máu.", en: "Some of the oxygen from the air goes into the blood." } },
        { vi: "Oxygen đến mọi tế bào", en: "Oxygen to every cell", icon: "🧫", src: "1.1:2.2", lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Máu đưa oxygen đến từng tế bào để tế bào dùng cho hô hấp.", en: "The blood delivers oxygen to every cell, which uses it for respiration." } },
        { vi: "Carbon dioxide về phổi", en: "Carbon dioxide back", icon: "↩️", src: "1.1:2.3", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Máu nhận carbon dioxide từ tế bào và đưa nó về phổi.", en: "The blood collects waste carbon dioxide from the cells and takes it back to the lungs." } }
      ] },
      { id: "diag", vi: "Sơ đồ hệ hô hấp", en: "The labelled diagram", icon: "🗺️", src: ["1.1:3", "1.1:3.1"], lead: { en: "is drawn in", vi: "được vẽ trong" },
        note: { vi: "Nhãn: lối vào mũi, lối vào miệng, thanh quản, khí quản, vòng sụn, phổi, phế quản, tiểu phế quản, túi khí, xương sườn, cơ liên sườn, cơ hoành.",
                en: "Labels: entrance to nose, entrance to mouth, larynx, trachea, rings of cartilage, lung, bronchus, bronchiole, air sacs, rib, intercostal muscles, diaphragm." }, n: [
        { vi: "Phổi nằm trong lồng ngực", en: "Lungs sit in the chest", icon: "🫀", src: "1.1:3.0", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Trong mô hình cơ thể người, hai lá phổi nằm trong lồng ngực, cạnh các cơ quan khác.", en: "In a model of the human body the two lungs sit in the chest, next to other organs." } },
        { id: "ribs", vi: "Sườn, cơ liên sườn, cơ hoành", en: "Ribs and diaphragm", icon: "🦴", src: "1.1:3.1", lead: { en: "also labels", vi: "còn ghi" },
          note: { vi: "Xương sườn, **cơ liên sườn (intercostal muscles)** giữa các xương sườn và **cơ hoành (diaphragm)** bên dưới phổi.",
                  en: "The rib bones, the **intercostal muscles** between the ribs, and the **diaphragm** below the lungs." } },
        { vi: "Khoảng trắng = ống khí", en: "White spaces = air tubes", icon: "⬜", src: "1.1:3.2", lead: { en: "has", vi: "có" },
          note: { vi: "Các khoảng trắng là những “ống” (phế quản, tiểu phế quản) mà không khí đi qua khi vào và ra khỏi phổi.",
                  en: "The white spaces are the 'tubes' (bronchi and bronchioles) that air moves through into and out of the lungs." } }
      ] },
      { id: "path", vi: "Đường đi của không khí", en: "The path of air", icon: "🛣️", src: "1.1:4", lead: { en: "guides", vi: "dẫn" },
        note: { vi: "Không khí vào qua mũi hoặc miệng, rồi đi xuống **khí quản (trachea)**, còn gọi là **ống khí (windpipe)**.",
                en: "Air enters through the nose or mouth and goes down the **trachea**, also called the **windpipe**." }, n: [
        { id: "nose", vi: "Mũi hoặc miệng", en: "Nose or mouth", icon: "👃", src: "1.1:4.0", lead: { en: "→ in through", vi: "→ vào qua" },
          note: { vi: "Cả mũi và miệng đều thông với khí quản.", en: "Both the nose and the mouth connect to the trachea." } },
        { id: "trachea", vi: "Khí quản (ống khí)", en: "Trachea (windpipe)", icon: "🌀", src: "1.1:5", lead: { en: "→ down the", vi: "→ xuống" },
          note: { vi: "Khí quản có các vòng **sụn (cartilage)** chắc, giữ cho ống luôn mở, không bị xẹp.",
                  en: "The trachea has strong rings of **cartilage** that keep it open so it does not collapse." }, n: [
          { id: "cart", vi: "Vòng sụn", en: "Rings of cartilage", icon: "💍", src: "1.1:5.0", lead: { en: "is held open by", vi: "được giữ mở nhờ" },
            note: { vi: "Nhờ các vòng sụn, không khí luôn có thể đi vào và ra khỏi cơ thể.", en: "Thanks to the cartilage rings, air can always move into and out of the body." } },
          { vi: "Sờ thấy ở trước cổ", en: "Felt on your neck", icon: "☝️", src: "1.1:5.1", lead: { en: "can be", vi: "có thể được" },
            note: { vi: "Đặt ngón tay lên phía trước cổ và vuốt xuống: em sờ thấy các vòng sụn của khí quản.", en: "Put your fingers on the front of your neck and move them down: you can feel the cartilage rings." } }
        ] },
        { id: "bronchi", vi: "Các phế quản", en: "Two bronchi", icon: "🌿", src: ["1.1:6", "1.1:6.0", "1.1:6.1"], lead: { en: "→ splits into", vi: "→ chia thành" },
          note: { vi: "Khí quản chia thành hai **phế quản (bronchi)**, số ít **bronchus**; mỗi phế quản có sụn nâng đỡ và đưa khí sâu vào một lá phổi.",
                  en: "The trachea divides into two **bronchi** (one **bronchus** each), held open by cartilage, carrying air deep into each lung." } },
        { id: "bronchiole", vi: "Tiểu phế quản", en: "Bronchioles", icon: "🌳", src: ["1.1:7", "1.1:7.0"], lead: { en: "→ branch into", vi: "→ tỏa thành" },
          note: { vi: "Mỗi phế quản chia thành nhiều **tiểu phế quản (bronchiole)** nhỏ hơn; nhờ phân nhánh, khí đi được sâu hơn vào phổi.",
                  en: "Each bronchus divides into many smaller **bronchioles**; the branching lets air reach deeper into the lungs." } },
        { id: "airsac", vi: "Túi khí", en: "Air sacs", icon: "🫧", src: "1.1:7.1", lead: { en: "→ end in", vi: "→ tận cùng là" },
          note: { vi: "Tiểu phế quản tận cùng là các **túi khí (air sacs)** nhỏ li ti; ở đó oxygen vào máu, carbon dioxide ra (bài 1.2).",
                  en: "Bronchioles end in tiny **air sacs**, where oxygen goes into the blood and carbon dioxide comes out (Topic 1.2)." } }
      ] },
      { id: "larynx", vi: "Thanh quản", en: "Larynx (voicebox)", icon: "🎤", src: "1.1:9", lead: { en: "also contains", vi: "còn có" },
        note: { vi: "**Thanh quản (larynx)**, còn gọi là **hộp thanh âm (voicebox)**, chứa dây thanh âm.",
                en: "The **larynx**, also called the **voicebox**, contains the vocal cords." }, n: [
        { vi: "Dây thanh âm", en: "Vocal cords", icon: "🎸", src: "1.1:9.1", lead: { en: "holds", vi: "chứa" },
          note: { vi: "**Dây thanh âm (vocal cords)** là dải cơ căng ngang thanh quản, giống dây đàn guitar; dây rung thì phát ra âm.",
                  en: "The **vocal cords** are bands of muscle stretched across the larynx, like guitar strings; when they vibrate they make a sound." } },
        { vi: "Ngậm môi và ngân", en: "Hum with lips shut", icon: "🎶", src: "1.1:9.0", lead: { en: "buzzes when you", vi: "rung khi em" },
          note: { vi: "Đặt đầu ngón tay lên thanh quản, ngậm môi và ngân to: em cảm thấy thanh quản rung.", en: "Fingertips on your larynx, lips together, hum loudly: you can feel it vibrating." } },
        { vi: "Giọng cao, giọng trầm", en: "High and low hums", icon: "🎚️", src: "1.1:9.2", lead: { en: "changes for", vi: "thay đổi theo" },
          note: { vi: "Ngân cao rồi ngân thật trầm: em cảm nhận thanh quản thay đổi theo từng âm.", en: "Hum high, then really deep: you can feel the larynx change with each sound." } }
      ] }
    ] },

    // ───────────── 1.2 Gas exchange ─────────────
    { id: "s12", vi: "Trao đổi khí", en: "Gas exchange", icon: "🔄", sec: "1.2",
      note: { vi: "**Trao đổi khí (gas exchange)** diễn ra ở các túi khí của phổi.", en: "**Gas exchange** happens in the air sacs of the lungs." }, n: [
      { id: "alveoli", vi: "Phế nang", en: "Alveoli", icon: "🫧", src: ["1.2:0", "1.2:0.0"], lead: { en: "happens in", vi: "diễn ra ở" },
        note: { vi: "Qua kính hiển vi, phổi gần như toàn là lỗ: đó là các túi khí, còn gọi là **phế nang (alveoli)**.",
                en: "Through a microscope the lungs are mostly holes: these are the air sacs, also called **alveoli**." }, n: [
        { id: "cap", vi: "Mao mạch", en: "Capillaries", icon: "🕸️", src: ["1.2:1", "1.2:1.0"], lead: { en: "are wrapped in", vi: "được quấn bởi" },
          note: { vi: "Quấn quanh túi khí là rất nhiều **mao mạch (capillaries)** nhỏ li ti; ảnh hiển vi không thấy chúng, sơ đồ thì vẽ ra.",
                  en: "Lots of tiny blood vessels called **capillaries** wrap round the air sacs; the photo cannot show them, but the diagram does." } },
        { vi: "Sơ đồ một túi khí", en: "Diagram of an air sac", icon: "📐", src: "1.2:1.1", lead: { en: "are shown in", vi: "được vẽ trong" },
          note: { vi: "Sơ đồ: không khí vào và ra; máu từ tim tới và chảy về tim; trong mao mạch có hồng cầu và huyết tương.",
                  en: "Diagram: air moving in and out; blood from the heart and back to the heart; red blood cells and plasma in the capillary." } },
        { id: "thin", vi: "Chỉ hai tế bào mỏng", en: "Only two thin cells", icon: "📄", src: ["1.2:2", "1.2:2.0", "1.2:2.1"], lead: { en: "have walls of", vi: "có thành gồm" },
          note: { vi: "Thành túi khí và thành mao mạch ép sát, mỗi thành một lớp tế bào mỏng: giữa không khí và máu chỉ có hai tế bào.",
                  en: "The air sac wall and the capillary wall are pressed together, each one thin cell thick: only two cells between air and blood." } }
      ] },
      { id: "gasx", vi: "O₂ vào, CO₂ ra", en: "Oxygen in, CO₂ out", icon: "🔁", src: ["1.2:3", "1.2:3.0"], lead: { en: "means", vi: "nghĩa là" },
        note: { vi: "Trong túi khí, oxygen từ không khí đi vào máu, carbon dioxide từ máu đi ra không khí.",
                en: "In the air sacs oxygen goes from the air into the blood, and carbon dioxide goes from the blood into the air." } },
      { id: "diff", vi: "Sự khuếch tán", en: "Diffusion", icon: "🌫️", src: "1.2:5", lead: { en: "works by", vi: "nhờ" },
        note: { vi: "**Sự khuếch tán (diffusion)**: các hạt đi từ nơi có nhiều hạt sang nơi có ít hạt, ở đây là qua các tế bào mỏng.",
                en: "**Diffusion**: particles move from where there are many of them to where there are fewer, here through the thin cells." }, n: [
        { vi: "Máu đến: ít oxygen", en: "Blood arrives low in O₂", icon: "🩸", src: ["1.2:4", "1.2:4.0", "1.2:4.1"], lead: { en: "happens because", vi: "xảy ra vì" },
          note: { vi: "Máu đến từ tim, trước đó đi qua các cơ quan; tế bào ở đó hô hấp, dùng oxygen và tạo carbon dioxide.",
                  en: "The blood comes from the heart, after passing the organs; their cells respire, using oxygen and making carbon dioxide." } },
        { vi: "Khí trong túi: nhiều O₂", en: "Air in the sac: rich in O₂", icon: "🌬️", src: "1.2:4.2", lead: { en: "while", vi: "trong khi" },
          note: { vi: "Không khí trong túi khí đến từ bên ngoài, nơi có nhiều oxygen và chỉ ít carbon dioxide.",
                  en: "The air in the sac came from outside, where there is a lot of oxygen and only a little carbon dioxide." } },
        { vi: "Hạt khí chuyển động tự do", en: "Gas particles move freely", icon: "💨", src: ["1.2:5.0", "1.2:5.1"], lead: { en: "is easy since", vi: "dễ vì" },
          note: { vi: "Oxygen là chất khí nên các hạt chuyển động tự do, dễ dàng đi từ không khí qua tế bào mỏng vào máu.",
                  en: "Oxygen is a gas, so its particles move freely and easily pass from the air, through the thin cells, into the blood." } },
        { id: "co2out", vi: "CO₂ đi chiều ngược lại", en: "CO₂ goes the other way", icon: "↩️", src: ["1.2:7", "1.2:7.0"], lead: { en: "also moves", vi: "cũng đưa" },
          note: { vi: "Máu trong mao mạch có nhiều carbon dioxide, khí trong túi khí có ít: carbon dioxide khuếch tán từ máu ra túi khí.",
                  en: "Capillary blood has a lot of carbon dioxide, the air sac only a little: it diffuses from the blood into the air." } },
        { vi: "Gặp lại ở bài 3.7", en: "More in Topic 3.7", icon: "🔭", src: "1.2:5.2", lead: { en: "is studied in", vi: "được học ở" },
          note: { vi: "Em sẽ học thêm về khuếch tán ở bài 3.7.", en: "You will learn more about diffusion in Topic 3.7." } }
      ] },
      { id: "hb", vi: "Hemoglobin", en: "Haemoglobin", icon: "🔴", src: ["1.2:6", "1.2:6.0", "1.2:6.1"], lead: { en: "hands O₂ to", vi: "trao O₂ cho" },
        note: { vi: "Vào máu, oxygen hòa tan (bài 2.1), đi vào hồng cầu và kết hợp với **hemoglobin (haemoglobin)**; phần sau học ở bài sau.",
                en: "In the blood the oxygen dissolves (Topic 2.1), goes into red blood cells and combines with **haemoglobin**; more in a later topic." } },
      { id: "agar", vi: "Mô hình thạch agar", en: "Agar jelly model", icon: "🧫", src: ["1.2:8", "1.2:8.0"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Thạch agar đại diện cho phổi, chất lỏng màu đại diện cho oxygen: giúp nghĩ vì sao túi khí phải rất nhỏ.",
                en: "Agar jelly stands for the lungs and a coloured liquid for oxygen: it helps you think about why air sacs are so small." }, n: [
        { vi: "Đĩa thạch, ống khoan, màu", en: "Dishes, borers and dye", icon: "🧰", src: "1.2:8.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Hai đĩa Petri đầy thạch agar, hai ống khoan nút chai (10 mm và 5 mm), thuốc nhuộm màu, ống nhỏ giọt.",
                  en: "Two Petri dishes full of agar jelly, two cork-borers (10 mm and 5 mm), coloured dye and a dropper pipette." } },
        { vi: "8 lỗ to, 32 lỗ nhỏ", en: "8 big holes, 32 small", icon: "🕳️", src: "1.2:8.2", lead: { en: "→ first cut", vi: "→ đầu tiên khoan" },
          note: { vi: "Ống khoan lớn: 8 lỗ cách đều ở một đĩa; ống khoan nhỏ: 32 lỗ cách đều ở đĩa kia.",
                  en: "Large borer: 8 evenly spaced holes in one dish; small borer: 32 evenly spaced holes in the other." } },
        { vi: "Nhỏ màu đầy các lỗ", en: "Fill every hole with dye", icon: "💧", src: "1.2:8.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Nhỏ cùng một lượng thuốc nhuộm vào mọi lỗ, không để dính lên mặt thạch.",
                  en: "Put the same quantity of dye in every hole, without getting dye on the jelly." } },
        { vi: "Chờ 15 phút", en: "Wait 15 minutes", icon: "⏱️", src: "1.2:8.4", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Dự đoán trước, để ít nhất 15 phút (lâu hơn nếu chậm), rồi ghi lại quan sát.",
                  en: "Predict first, leave for at least 15 minutes (longer if slow), then record what you see." } },
        { id: "analogy", vi: "Phép tương tự", en: "An analogy", icon: "🪞", src: ["1.2:9", "1.2:9.0"], lead: { en: "is", vi: "là" },
          note: { vi: "**Phép tương tự (analogy)**: lỗ thạch ứng với túi khí, thuốc nhuộm ứng với oxygen; tổng thể tích 32 lỗ nhỏ bằng 8 lỗ to.",
                  en: "An **analogy**: the holes stand for air sacs, the dye for oxygen; the 32 small holes hold the same total volume as the 8 big ones." } }
      ] },
      { id: "lime", vi: "Thử bằng nước vôi trong", en: "Limewater test", icon: "🧪", src: "1.2:10", lead: { en: "is compared by", vi: "được so sánh nhờ" },
        note: { vi: "Dùng **nước vôi trong (limewater)** để so sánh carbon dioxide trong **khí hít vào (inspired air)** và **khí thở ra (expired air)**.",
                en: "Use **limewater** to compare the carbon dioxide in **inspired air** and **expired air**." }, n: [
        { vi: "Ống, nút, ống nghiệm", en: "Tubing, bungs, test tubes", icon: "🧰", src: "1.2:10.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Ống cao su, ống thủy tinh, hai nút cao su, hai ống nghiệm và nước vôi trong.",
                  en: "Rubber tubing, glass tubing, two rubber bungs, two test tubes and limewater." } },
        { vi: "Đầu ngậm sạch, riêng", en: "Clean mouthpiece, not shared", icon: "🧼", src: "1.2:10.2", lead: { en: "stays safe with", vi: "an toàn nhờ" },
          note: { vi: "Ống cao su phải thật sạch; không dùng chung đầu ngậm, không đặt nó lên mặt bàn sau khi dùng.",
                  en: "The tubing must be perfectly clean; never share the mouthpiece or put it on the bench afterwards." } },
        { vi: "Ống vào A khác vào B", en: "Tubes into A and B differ", icon: "🔍", src: "1.2:11.1", lead: { en: "→ look first", vi: "→ quan sát trước" },
          note: { vi: "Lần theo ống thủy tinh từ ống cao su vào ống nghiệm A và B: hai nhánh không giống nhau.",
                  en: "Follow the glass tubing from the rubber tube into test tubes A and B: the two branches are not the same." } },
        { vi: "Đoán ống nào sủi bọt", en: "Predict the bubbles", icon: "🤔", src: "1.2:11.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Đoán ống nào sủi bọt khi thổi nhẹ, rồi thử; đoán khi hút nhẹ, rồi thử.",
                  en: "Predict which tube bubbles when you blow gently, then try; predict for sucking gently, then try." } },
        { id: "breathe", vi: "Hít vào, thở ra nhẹ", en: "Breathe gently in and out", icon: "😮‍💨", src: ["1.2:11", "1.2:11.3"], lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Hít vào và thở ra nhẹ qua ống: một ống sủi bọt khi thở ra, ống kia khi hít vào. Đừng hút mạnh: không để nước vôi vào miệng.",
                  en: "Breathe gently in and out through the tube: one tube bubbles as you breathe out, the other as you breathe in. Never suck hard." } },
        { vi: "Ống nào hóa đục?", en: "Which tube goes cloudy?", icon: "🌫️", src: "1.2:11.4", lead: { en: "→ until", vi: "→ cho đến khi" },
          note: { vi: "Tiếp tục đến khi nước vôi ở một ống hóa đục; ghi lại đó là ống nào, rồi tự đánh giá cách làm.",
                  en: "Carry on until the limewater in one tube goes cloudy; note which one, then judge how well you worked." } }
      ] }
    ] },

    // ───────────── 1.3 Breathing ─────────────
    { id: "s13", vi: "Sự thở", en: "Breathing", icon: "🌬️", sec: "1.3",
      note: { vi: "**Sự thở (breathing)** là các chuyển động đưa không khí vào và ra khỏi phổi.", en: "**Breathing** is the movements that move air into and out of the lungs." }, n: [
      { id: "bottle", vi: "Đo một hơi thở ra", en: "Measuring one breath", icon: "🍶", src: "1.3:0", lead: { en: "can be measured", vi: "đo được bằng" },
        note: { vi: "Đo thể tích không khí đẩy ra khỏi phổi trong một hơi bằng dụng cụ rất đơn giản.",
                en: "Measure the volume of air you push out of your lungs in one breath with very simple apparatus." }, n: [
        { vi: "Chai, ống đong, ống mềm", en: "Bottle, cylinder, tubing", icon: "🧰", src: "1.3:0.0", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Chai nhựa lớn có nắp, ống đong, ống mềm, bút dạ, nước và một chậu lớn.",
                  en: "A large plastic bottle with its cap, a measuring cylinder, tubing, a marker pen, water and a large bowl." } },
        { vi: "Dụng cụ sạch, sàn khô", en: "Clean kit, dry floor", icon: "⚠️", src: ["1.3:0.1", "1.3:0.2"], lead: { en: "is safe with", vi: "an toàn khi" },
          note: { vi: "Chai, ống sạch, nước uống được; không dùng chung đầu ống; nước có thể đổ ra sàn – coi chừng trượt ngã.",
                  en: "Clean bottle and tubing, drinkable water, no sharing the tube; water may spill on the floor – take care not to slip." } },
        { vi: "Vạch thang đo trên chai", en: "Mark a volume scale", icon: "📏", src: ["1.3:1", "1.3:1.0", "1.3:1.1"], lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Dùng ống đong vạch thang đo từ đáy lên miệng chai, rồi đổ đầy nước và đậy nắp.",
                  en: "Use the measuring cylinder to mark a scale from the base to the neck, then fill the bottle with water and cap it." } },
        { vi: "Úp chai vào chậu nước", en: "Bottle upside down", icon: "🔃", src: "1.3:1.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Chậu đầy nước một nửa; úp ngược chai, mở nắp thật cẩn thận – nước vẫn ở lại trong chai.",
                  en: "Half-fill the bowl, turn the bottle upside down in it and take off the cap carefully – the water stays in the bottle." } },
        { id: "blow", vi: "Thở hết vào chai", en: "Breathe out into it", icon: "😤", src: ["1.3:2", "1.3:2.0"], lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Luồn ống dưới mặt nước, hít sâu rồi thở ra hết sức: khí thở ra đẩy nước ra, em đọc thể tích trên thang đo.",
                  en: "Tube under the water, deep breath, breathe out as much as you can: the air pushes water out and you read the volume." } },
        { vi: "Lặp lại, lấy trung bình", en: "Repeat and take a mean", icon: "➗", src: ["1.3:2.1", "1.3:2.2"], lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Làm thêm hai lần, dùng ba kết quả để tính trung bình; thay ống sạch cho bạn sau, ghi mọi kết quả vào bảng.",
                  en: "Do it twice more and use three results for a mean; give the next person a clean tube; record all results in a table." } },
        { id: "hyp", vi: "Kiểm tra giả thuyết", en: "Test a hypothesis", icon: "🎺", src: ["1.3:3", "1.3:3.1", "1.3:3.2"], lead: { en: "leads to", vi: "dẫn tới" },
          note: { vi: "Thể tích thở ra có liên quan kích thước cơ thể, hay việc chơi nhạc cụ hơi? Ví dụ: “Người chơi trombone thở ra nhiều hơn người chơi violin.”",
                  en: "Is the volume linked to body size, or to playing a wind instrument? E.g. 'Trombone players breathe out more air than violin players.'" } }
      ] },
      { id: "breath", vi: "Cảm nhận sự thở", en: "Notice your breathing", icon: "🧘", src: ["1.3:4", "1.3:4.0", "1.3:4.1"], lead: { en: "starts with", vi: "bắt đầu bằng" },
        note: { vi: "Ngồi yên, đặt tay dưới xương sườn và hít sâu: em thấy xương sườn đi lên và có gì đó chuyển động vào trong.",
                en: "Sit still, hand just below your ribs, breathe in deeply: you feel the ribs go up and something move inside." } },
      { id: "parts", vi: "Sườn, cơ và cơ hoành", en: "Ribs, muscles, diaphragm", icon: "🦴", src: ["1.3:5", "1.3:5.0"], lead: { en: "uses", vi: "dùng" },
        note: { vi: "Sự thở dùng xương sườn, cơ liên sườn và cơ hoành – tìm chúng trên sơ đồ ở bài 1.1.",
                en: "Breathing uses the ribs, the intercostal muscles and the diaphragm – find them on the diagram in Topic 1.1." }, n: [
        { id: "pv", vi: "Thể tích giảm, áp suất tăng", en: "Less volume, more pressure", icon: "🗜️", src: "1.3:5.1", lead: { en: "works because", vi: "hoạt động vì" },
          note: { vi: "Không khí là chất khí: thể tích bình chứa giảm thì áp suất của khí tăng (học thêm ở bài 3.6).",
                  en: "Air is a gas: when the volume of its container decreases, its pressure increases (more in Topic 3.6)." } }
      ] },
      { id: "inhale", vi: "Hít vào", en: "Breathing in", icon: "📥", lead: { en: "pulls air in by", vi: "kéo khí vào nhờ" },
        note: { vi: "Khi hít vào, cơ co lại làm lồng ngực to ra, áp suất giảm và không khí đi vào phổi.",
                en: "When you breathe in, muscles contract, the chest gets bigger, the pressure falls and air moves into the lungs." }, n: [
        { vi: "Cơ liên sườn co", en: "Intercostals contract", icon: "💪", src: ["1.3:6", "1.3:6.0"], lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Cơ liên sườn **co (contract)** – ngắn lại – kéo xương sườn lên trên và ra ngoài.",
                  en: "The intercostal muscles **contract** – get shorter – and pull the ribs upwards and outwards." } },
        { vi: "Cơ hoành hạ xuống", en: "Diaphragm pulled down", icon: "⬇️", src: "1.3:6.1", lead: { en: "→ at once", vi: "→ cùng lúc" },
          note: { vi: "Cơ ở cơ hoành co, kéo cơ hoành xuống, phẳng hơn.", en: "The diaphragm muscles contract and pull the diaphragm down, flatter." } },
        { id: "volup", vi: "Thể tích ngực tăng", en: "Chest volume increases", icon: "🎈", src: ["1.3:7", "1.3:7.0"], lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Hai chuyển động làm thêm không gian trong khoang ngực; áp suất trong ngực và phổi giảm.",
                  en: "The two movements make more space in the chest cavity; the pressure in the chest and lungs decreases." } },
        { vi: "Không khí vào phổi", en: "Air flows into the lungs", icon: "🌬️", src: "1.3:7.1", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Không khí đi xuống theo khí quản để lấp chỗ trống thêm ra.", en: "Air moves down the trachea to fill the extra space." } }
      ] },
      { id: "bothbr", vi: "Lúc nào cũng vậy", en: "Every breath", icon: "🔁", src: "1.3:5", lead: { en: "relies on", vi: "dựa vào" },
        note: { vi: "Khi hít vào hay thở ra đều dùng cùng các bộ phận, và không khí luôn đi theo sự thay đổi áp suất.",
                en: "Breathing in and breathing out use the same parts, and the air always follows the change in pressure." }, n: [
        { vi: "Cơ làm sườn chuyển động", en: "Muscles move the ribs", icon: "🦴", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Cơ liên sườn làm xương sườn chuyển động; cơ hoành đổi hình dạng.", en: "The intercostal muscles move the ribs; the diaphragm changes shape." } },
        { vi: "Thể tích ngực thay đổi", en: "Chest volume changes", icon: "📦", lead: { en: "needs", vi: "cần" },
          note: { vi: "Mỗi lần thở, thể tích lồng ngực thay đổi.", en: "With every breath the volume of the chest changes." } },
        { vi: "Áp suất đẩy khí đi", en: "Pressure moves the air", icon: "🗜️", lead: { en: "then", vi: "rồi" },
          note: { vi: "Áp suất thay đổi làm không khí đi vào hoặc bị ép ra khỏi phổi.", en: "The change in pressure makes air move in or squeezes it out of the lungs." } }
      ] },
      { id: "exhale", vi: "Thở ra", en: "Breathing out", icon: "📤", lead: { en: "pushes out by", vi: "đẩy khí ra nhờ" },
        note: { vi: "Khi thở ra, cơ giãn ra làm lồng ngực nhỏ lại, áp suất tăng và không khí bị ép ra khỏi phổi.",
                en: "When you breathe out, muscles relax, the chest gets smaller, the pressure rises and air is squeezed out." }, n: [
        { vi: "Cơ liên sườn giãn", en: "Intercostals relax", icon: "😌", src: ["1.3:8", "1.3:8.0"], lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Cơ liên sườn **giãn (relax)** – trở lại độ dài bình thường.", en: "The intercostal muscles **relax** – return to their normal length." } },
        { vi: "Xương sườn hạ xuống", en: "Ribs drop down", icon: "⤵️", src: "1.3:8.1", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Xương sườn hạ về vị trí tự nhiên của chúng.", en: "The ribs drop back to their natural position." } },
        { vi: "Cơ hoành vòm lại", en: "Diaphragm domes again", icon: "⛰️", src: "1.3:8", lead: { en: "→ at once", vi: "→ cùng lúc" },
          note: { vi: "Cơ hoành giãn và trở lại hình vòm.", en: "The diaphragm relaxes and becomes domed again." } },
        { id: "voldown", vi: "Thể tích ngực giảm", en: "Chest volume decreases", icon: "📉", src: ["1.3:9", "1.3:9.0"], lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Hai chuyển động làm bớt không gian trong khoang ngực.", en: "The two movements leave less space in the chest cavity." } },
        { vi: "Khí bị ép ra ngoài", en: "Air squeezed out", icon: "💨", src: "1.3:9.1", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Thể tích giảm thì áp suất tăng, nên không khí bị ép ra khỏi phổi.", en: "Less volume means more pressure, so air is squeezed out of the lungs." } }
      ] },
      { id: "model", vi: "Mô hình ống tiêm, bóng bay", en: "Syringe-and-balloon model", icon: "🎈", src: ["1.3:10", "1.3:10.0", "1.3:10.1"], lead: { en: "is shown by", vi: "mô phỏng bằng" },
        note: { vi: "Nút cao su có lỗ, ống tiêm đã cắt đầu và bóng bay; kéo pít-tông ra từ từ, rồi đẩy vào, ghi lại mỗi lần điều xảy ra.",
                en: "A bung with a hole, a syringe with its end cut off, a balloon; pull the plunger out slowly, then push it in, recording what happens." } }
    ] },

    // ───────────── 1.4 Respiration ─────────────
    { id: "s14", vi: "Hô hấp trong tế bào", en: "Respiration in cells", icon: "🔋", sec: "1.4",
      note: { vi: "Hô hấp giải phóng năng lượng từ **glucose** trong **ti thể (mitochondria)**.", en: "Respiration releases energy from **glucose** inside the **mitochondria**." }, n: [
      { id: "need", vi: "Cơ thể cần năng lượng", en: "The body needs energy", icon: "⚡", src: ["1.4:0", "1.4:0.0"], lead: { en: "supplies", vi: "cung cấp" },
        note: { vi: "Để di chuyển, để gửi xung điện dọc các nơ-ron khi suy nghĩ, và để giữ ấm khi trời lạnh.",
                en: "To move, to send electrical impulses along neurones when we think, and to keep warm in the cold." } },
      { id: "food", vi: "Từ thức ăn đến tế bào", en: "From food to cells", icon: "🍚", lead: { en: "gets fuel from", vi: "nhận nhiên liệu" },
        note: { vi: "Mọi năng lượng của ta đến từ thức ăn.", en: "All our energy comes from food." }, n: [
        { vi: "Thức ăn có carbohydrate", en: "Carbohydrate foods", icon: "🍞", src: ["1.4:1", "1.4:1.0"], lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Carbohydrate (cơm, bánh mì, khoai) đặc biệt tốt để cung cấp năng lượng.", en: "Carbohydrates (rice, bread, potatoes) are especially good for giving energy." } },
        { id: "glucose", vi: "Đường glucose", en: "Glucose", icon: "🍬", src: "1.4:2", lead: { en: "→ digested to", vi: "→ tiêu hóa thành" },
          note: { vi: "Hệ tiêu hóa phân giải carbohydrate thành một loại đường gọi là **glucose**.", en: "The digestive system breaks carbohydrates down into a sugar called **glucose**." } },
        { vi: "Glucose vào máu", en: "Into the blood", icon: "🩸", src: "1.4:2.0", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Glucose đi vào máu.", en: "The glucose goes into the blood." } },
        { vi: "Đến mọi tế bào", en: "To every cell", icon: "🧫", src: "1.4:2.1", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Máu đưa glucose đến mọi tế bào; tế bào dùng nó để lấy năng lượng cần thiết.", en: "The blood takes glucose to every cell, and the cells use it for the energy they need." } }
      ] },
      { id: "store", vi: "Năng lượng khóa trong glucose", en: "Energy locked in glucose", icon: "🔒", src: ["1.4:3", "1.4:3.0", "1.4:3.1"], lead: { en: "unlocks", vi: "mở khóa" },
        note: { vi: "Glucose là kho năng lượng; năng lượng phải được giải phóng, chuyển hóa hoặc truyền đi thì mới làm được việc.",
                en: "Glucose is an energy store; the energy must be released, then changed or transferred, before it can make things happen." } },
      { id: "mito", vi: "Ti thể", en: "Mitochondria", icon: "🔋", src: ["1.4:4", "1.4:4.0"], lead: { en: "happens in", vi: "diễn ra trong" },
        note: { vi: "**Ti thể (mitochondria)**: cấu trúc rất nhỏ trong tế bào, giải phóng năng lượng từ glucose; hầu hết tế bào có rất nhiều ti thể.",
                en: "**Mitochondria** are tiny structures in cells that release energy from glucose; most cells contain lots of them." }, n: [
        { id: "eq", vi: "Phương trình chữ", en: "The word equation", icon: "📝", src: ["1.4:5", "1.4:5.0", "1.4:5.1"], lead: { en: "carry out", vi: "thực hiện" },
          note: { vi: "Hô hấp hiếu khí (dùng oxygen từ không khí): glucose + oxygen → carbon dioxide + water; một phần năng lượng của glucose được giải phóng.",
                  en: "Aerobic respiration (using oxygen from the air): glucose + oxygen → carbon dioxide + water; some of the energy in glucose is released." } },
        { vi: "Từng chút một", en: "A little at a time", icon: "🪙", src: ["1.4:6", "1.4:6.0"], lead: { en: "release energy", vi: "nhả năng lượng" },
          note: { vi: "Năng lượng được giải phóng có kiểm soát: không phải tất cả cùng lúc mà từng chút, vừa đủ nhu cầu của tế bào.",
                  en: "The energy is released in a controlled way: not all at once, but a little at a time, as the cell needs it." } },
        { id: "heat", vi: "Một phần thành nhiệt", en: "Some becomes heat", icon: "🌡️", src: ["1.4:7", "1.4:7.0", "1.4:7.1"], lead: { en: "also give", vi: "cũng tỏa ra" },
          note: { vi: "Mỗi lần năng lượng được truyền hay chuyển hóa, một phần thành nhiệt: tế bào đang hô hấp ấm hơn xung quanh một chút.",
                  en: "Each time energy is transferred or changed, some becomes heat, so respiring cells are a little warmer than their surroundings." } }
      ] },
      { id: "seeds", vi: "Hạt cũng hô hấp", en: "Seeds respire too", icon: "🌱", src: ["1.4:8", "1.4:8.0"], lead: { en: "happens even in", vi: "xảy ra cả ở" },
        note: { vi: "Mọi sinh vật cần năng lượng nên đều hô hấp, kể cả hạt; hạt nảy mầm cần rất nhiều năng lượng nên hô hấp nhanh.",
                en: "All living things need energy, so all respire – even seeds; germinating seeds need a lot of energy and respire fast." }, n: [
        { vi: "Ngâm đậu một giờ", en: "Soak peas for an hour", icon: "🫛", src: "1.4:8.1", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Ngâm hạt đậu Hà Lan trong nước khoảng một giờ để chúng bắt đầu nảy mầm.", en: "Soak peas in water for about an hour so they start to germinate." } },
        { vi: "Hai bình giống hệt nhau", en: "Two identical flasks", icon: "🧪", src: ["1.4:8.2", "1.4:9", "1.4:9.0"], lead: { en: "→ then set up", vi: "→ rồi lắp" },
          note: { vi: "Hai bình, nhiệt kế, nút bông gòn, vỏ cách nhiệt; chỉ khác nhau: một bình đậu chết, một bình cùng số đậu sống nảy mầm.",
                  en: "Two flasks, thermometers, cotton-wool plugs, insulation; the only difference: dead peas in one, the same number of live germinating peas in the other." } },
        { vi: "Đo nhiệt độ đều đặn", en: "Measure regularly", icon: "🌡️", src: "1.4:9.1", lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Đo nhiệt độ mỗi bình, ghi vào bảng; đo đều đặn, ví dụ mỗi giờ trong ngày học.", en: "Read each temperature and record it in a table; keep reading regularly, e.g. every hour of the school day." } },
        { vi: "Vẽ đồ thị đường", en: "Draw a line graph", icon: "📈", src: "1.4:9.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Trục ngang: thời gian (giờ), trục dọc: nhiệt độ (°C); đậu sống dấu ×, đậu chết dấu chấm khoanh tròn; nối điểm bằng thước.",
                  en: "Time (hours) across, temperature (°C) up; live peas as ×, dead peas as circled dots; join points with ruled lines." } }
      ] },
      { id: "thermo", vi: "Ảnh nhiệt", en: "Thermogram", icon: "🌈", src: ["1.4:10", "1.4:10.0"], lead: { en: "shows up in", vi: "hiện lên trong" },
        note: { vi: "Ảnh nhiệt dùng màu sắc để cho biết nhiệt độ của các vật; ví dụ ảnh một người làm việc với máy tính, thang màu 20.3 °C – 40.3 °C.",
                en: "A thermogram uses colours to show how hot things are, e.g. a woman working at a computer, colour scale 20.3 °C to 40.3 °C." } },
      { id: "notsame", vi: "Hô hấp ≠ sự thở", en: "Respiration ≠ breathing", icon: "⚠️", src: ["1.4:11", "1.4:11.0"], lead: { en: "is not", vi: "không phải là" },
        note: { vi: "Nhiều người nghĩ “hô hấp” và “thở” là một, nhưng không phải: hãy tìm cách giải thích sự khác nhau cho người khác.",
                en: "Many people think respiration and breathing are the same thing; they are not – find a way to explain the difference." } }
    ] },

    // ───────────── 1.5 Blood ─────────────
    { id: "s15", vi: "Máu", en: "Blood", icon: "🩸", sec: "1.5",
      note: { vi: "Máu gồm **huyết tương (blood plasma)**, hồng cầu và bạch cầu, chuyển động trong mạch máu.", en: "Blood is **blood plasma** with red and white blood cells, moving inside blood vessels." }, n: [
      { id: "carry", vi: "Phục vụ hô hấp", en: "Serves respiration", icon: "🚚", src: ["1.5:0", "1.5:0.0"], lead: { en: "supplies", vi: "cung cấp" },
        note: { vi: "Tế bào cần glucose và oxygen cho hô hấp; carbon dioxide và nước tạo ra phải được mang đi – máu làm việc đó.",
                en: "Cells need glucose and oxygen for respiration, and the carbon dioxide and water made must be taken away – blood does this." }, n: [
        { vi: "Trong mạch máu", en: "Inside blood vessels", icon: "🛤️", src: "1.5:0.1", lead: { en: "flows", vi: "chảy" },
          note: { vi: "Máu chuyển động khắp cơ thể bên trong các mạch máu.", en: "Blood moves all round the body inside blood vessels." } },
        { vi: "Tim bơm liên tục", en: "The heart keeps pumping", icon: "❤️", src: "1.5:0.2", lead: { en: "keeps moving as", vi: "luôn chảy vì" },
          note: { vi: "Tim bơm liên tục để máu luôn chuyển động.", en: "The heart pumps all the time to keep the blood moving." } }
      ] },
      { id: "plasma", vi: "Huyết tương", en: "Blood plasma", icon: "💧", src: ["1.5:1", "1.5:1.0", "1.5:1.1"], lead: { en: "is mostly", vi: "phần lớn là" },
        note: { vi: "Qua kính hiển vi: **huyết tương (blood plasma)** là chất lỏng vàng rất nhạt, hoàn toàn không đỏ; các tế bào nổi trong đó.",
                en: "Under a microscope: **blood plasma** is a very pale yellow liquid, not red at all, with cells floating in it." }, n: [
        { vi: "Chủ yếu là nước", en: "Mostly water", icon: "🚰", src: "1.5:4", lead: { en: "is", vi: "là" },
          note: { vi: "Huyết tương chủ yếu là nước; nó chở tế bào máu và nhiều chất hòa tan đi khắp cơ thể.", en: "Plasma is mostly water; it carries the blood cells and many dissolved substances round the body." } },
        { id: "glupl", vi: "Glucose hòa tan", en: "Dissolved glucose", icon: "🍬", src: "1.5:4.0", lead: { en: "carries", vi: "chở" },
          note: { vi: "Glucose hòa tan trong huyết tương được chở từ hệ tiêu hóa đến mọi tế bào.", en: "Glucose dissolved in plasma is carried from the digestive system to every cell." } },
        { id: "co2pl", vi: "Carbon dioxide về phổi", en: "Carbon dioxide to lungs", icon: "♻️", src: ["1.5:4.1", "1.5:4.2"], lead: { en: "takes away", vi: "mang đi" },
          note: { vi: "Carbon dioxide từ tế bào hòa tan vào huyết tương, được đưa đến phổi, khuếch tán ra và được thở ra.",
                  en: "Carbon dioxide from the cells dissolves in plasma, is taken to the lungs, diffuses out and is breathed out." } }
      ] },
      { id: "rbc", vi: "Hồng cầu", en: "Red blood cells", icon: "🔴", src: ["1.5:2", "1.5:2.0", "1.5:2.1"], lead: { en: "is red from", vi: "đỏ nhờ" },
        note: { vi: "Máu đỏ vì có rất nhiều **hồng cầu (red blood cells)**: người lớn có ít nhất 20 nghìn tỉ, mỗi 1 cm³ máu khoảng 5 triệu.",
                en: "Blood is red because it holds huge numbers of **red blood cells**: at least 20 trillion in an adult, about 5 million in each 1 cm³." }, n: [
        { vi: "Không có nhân", en: "No nucleus", icon: "🚫", src: ["1.5:3.1", "1.5:8.0"], lead: { en: "has no", vi: "không có" },
          note: { vi: "Hồng cầu không có nhân; các nhà khoa học cho rằng nhờ vậy có thêm chỗ chứa hemoglobin.", en: "Red cells have no nucleus; scientists think this leaves more room for haemoglobin." } },
        { vi: "Không có ti thể", en: "No mitochondria", icon: "⛔", src: "1.5:8.1", lead: { en: "lacks", vi: "thiếu" },
          note: { vi: "Không có ti thể, hồng cầu không tự dùng oxygen mà đem giao cho tế bào khác.", en: "With no mitochondria, a red cell does not use the oxygen itself – it delivers it to other cells." } },
        { id: "hbr", vi: "Đầy hemoglobin", en: "Full of haemoglobin", icon: "🟥", src: ["1.5:5", "1.5:5.0", "1.5:5.1", "1.5:5.2"], lead: { en: "is packed with", vi: "chứa đầy" },
          note: { vi: "Tế bào chất đầy sắc tố đỏ hemoglobin mang oxygen – chính nó làm máu đỏ; tế bào có màng, không nhân, không ti thể.",
                  en: "The cytoplasm is full of the red pigment haemoglobin, which carries oxygen and makes blood red; a membrane, no nucleus, no mitochondria." } },
        { id: "rbcsmall", vi: "Nhỏ, lọt mao mạch", en: "Small, fits capillaries", icon: "🤏", src: ["1.5:8", "1.5:8.2"], lead: { en: "is", vi: "có kích thước" },
          note: { vi: "Hồng cầu nhỏ hơn hầu hết tế bào khác nên lọt qua mao mạch rất nhỏ, đến thật gần phế nang và tế bào đang hô hấp.",
                  en: "Red cells are smaller than most body cells, so they squeeze through tiny capillaries, close to the alveoli and respiring cells." } },
        { id: "oxyhb", vi: "Oxyhemoglobin", en: "Oxyhaemoglobin", icon: "✨", src: ["1.5:6", "1.5:6.0"], lead: { en: "forms", vi: "tạo thành" },
          note: { vi: "Ở phổi, oxygen khuếch tán vào máu rồi vào hồng cầu, kết hợp với hemoglobin tạo **oxyhemoglobin (oxyhaemoglobin)** đỏ tươi.",
                  en: "In the lungs oxygen diffuses into the blood, then into red cells, and combines with haemoglobin to form bright red **oxyhaemoglobin**." } },
        { id: "unload", vi: "Nhả oxygen cho tế bào", en: "Gives O₂ to body cells", icon: "📦", src: ["1.5:7", "1.5:7.0", "1.5:7.1"], lead: { en: "unloads", vi: "nhả" },
          note: { vi: "Đi khắp cơ thể, oxyhemoglobin nhả oxygen cho tế bào đang hô hấp; máu ít oxygen trở về phổi lấy thêm.",
                  en: "Round the body, oxyhaemoglobin gives up oxygen to respiring cells; blood low in oxygen returns to the lungs for more." } }
      ] },
      { id: "bothc", vi: "Cả hai loại tế bào", en: "Both kinds of cell", icon: "🔬", src: "1.5:1", lead: { en: "carries", vi: "chở" },
        note: { vi: "Hồng cầu và bạch cầu đều là tế bào máu nổi trong huyết tương.", en: "Red and white blood cells are both blood cells floating in the plasma." }, n: [
        { vi: "Nổi trong huyết tương", en: "Float in plasma", icon: "🛟", lead: { en: "both", vi: "đều" },
          note: { vi: "Cả hai loại đều nổi trong huyết tương và được chở đi khắp cơ thể.", en: "Both kinds float in the plasma and are carried round the body." } },
        { vi: "Thấy qua kính hiển vi", en: "Seen with a microscope", icon: "🔬", lead: { en: "can be", vi: "có thể được" },
          note: { vi: "Cả hai đều nhìn thấy được qua kính hiển vi khi soi máu.", en: "Both can be seen when you look at blood through a microscope." } }
      ] },
      { id: "wbc", vi: "Bạch cầu", en: "White blood cells", icon: "⚪", src: ["1.5:3", "1.5:3.0"], lead: { en: "is guarded by", vi: "được bảo vệ bởi" },
        note: { vi: "**Bạch cầu (white blood cells)** ít hơn nhiều; ảnh được nhuộm nên chúng không trắng, vùng tím đậm là nhân.",
                en: "**White blood cells** are far fewer; the photo is stained, so they are not white – the dark purple part is the nucleus." }, n: [
        { vi: "Luôn có nhân", en: "Always a nucleus", icon: "🟣", src: "1.5:9.0", lead: { en: "has", vi: "có" },
          note: { vi: "Dễ phân biệt: bạch cầu luôn có nhân, hồng cầu thì không.", en: "Easy to tell apart: white cells always have a nucleus, red cells do not." } },
        { vi: "Có loại to hơn hồng cầu", en: "Some bigger than red cells", icon: "📏", src: "1.5:9.1", lead: { en: "can be", vi: "có thể" },
          note: { vi: "Một số loại bạch cầu – không phải tất cả – to hơn hồng cầu.", en: "Some kinds of white cell – but not all – are bigger than red cells." } },
        { id: "pathg", vi: "Mầm bệnh", en: "Pathogens", icon: "🦠", src: "1.5:9", lead: { en: "protects us from", vi: "bảo vệ ta khỏi" },
          note: { vi: "Vi khuẩn, virus gây bệnh khi vào cơ thể gọi là **mầm bệnh (pathogens)**.", en: "Bacteria and viruses that cause disease in the body are called **pathogens**." } },
        { id: "engulf", vi: "Bao lấy và tiêu hóa", en: "Engulf and digest", icon: "🫳", src: ["1.5:10", "1.5:10.0"], lead: { en: "can", vi: "có thể" },
          note: { vi: "Một số bạch cầu đổi hình dạng, vươn “ngón tay” tế bào chất bao lấy mầm bệnh, rồi tiết chất giết và tiêu hóa nó.",
                  en: "Some white cells change shape, reach out 'fingers' of cytoplasm round a pathogen, then make chemicals that kill and digest it." } },
        { id: "antib", vi: "Kháng thể", en: "Antibodies", icon: "🧷", src: ["1.5:11", "1.5:11.0", "1.5:11.1"], lead: { en: "make", vi: "tiết ra" },
          note: { vi: "**Kháng thể (antibodies)** (hình chữ Y) bám vào mầm bệnh, giết hoặc dính chùm chúng để bạch cầu khác bắt; mỗi mầm bệnh một loại.",
                  en: "**Antibodies** (Y shapes) stick to pathogens, killing them or clumping them for other white cells to catch; each pathogen needs its own kind." } },
        { vi: "Virus dại", en: "Rabies virus", icon: "🐕", src: "1.5:11.3", lead: { en: "is too slow for", vi: "có thể không kịp" },
          note: { vi: "Virus dại là mầm bệnh mà bạch cầu không kịp tiêu diệt; nếu không điều trị, hầu hết người nhiễm tử vong. Dự án: tìm hiểu và trình bày.",
                  en: "Rabies is a pathogen white cells cannot destroy in time; untreated, most infected people die. Project: research it and present." } }
      ] }
    ] }
  ] },
  links: [
    { a: "aerobic", b: "mito", vi: "diễn ra trong", en: "happens in" },
    { a: "airsac", b: "alveoli", vi: "còn gọi là", en: "are also called" },
    { a: "hb", b: "rbc", vi: "nằm trong", en: "is found in" },
    { a: "co2pl", b: "co2out", vi: "rồi khuếch tán", en: "then diffuses" },
    { a: "ribs", b: "parts", vi: "dùng khi thở", en: "are used in" },
    { a: "lime", b: "eq", vi: "phát hiện CO₂ của", en: "detects CO₂ of" },
    { a: "breath", b: "resp", vi: "≠ không phải", en: "≠ is not" },
    { a: "rbcsmall", b: "cap", vi: "lọt qua", en: "squeeze through" },
    { a: "glucose", b: "glupl", vi: "được chở dạng", en: "travels as" },
    { a: "bloodrun", b: "oxyhb", vi: "nhờ", en: "relies on" },
    { a: "heat", b: "thermo", vi: "hiện trên", en: "shows up on" },
    { a: "trachea", b: "inhale", vi: "dẫn khí khi", en: "carries air in" }
  ]
});
