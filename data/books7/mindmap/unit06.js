// 🧠 Concept map — Unit 6 Earth physics (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 6, full: true,
  // Only pure class activities (equipment lists, group set-up, discussion, self-assessment) or questions with no new fact
  skip: [
    "6.1:10.0", "6.1:10.3", "6.1:11.0",
    "6.2:7.2", "6.2:9.1", "6.2:10.0", "6.2:11.2", "6.2:11.3",
    "6.3:0.2", "6.3:11.0",
    "6.4:0.2", "6.4:11.0", "6.4:11.3",
    "6.5:0.1", "6.5:6.3", "6.5:8.0", "6.5:9.4", "6.5:10.2", "6.5:11.2"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    wave: { fig: "6.1:3", steps: [2, 4, null, null] },
    vac: { fig: "6.1:9" },
    bat: { fig: "6.2:3" },
    calc: { fig: "6.2:8", steps: [3, 4, null] },
    earth: { extra: [{ type: "group", icon: "🌐", en: "Inside the Earth", vi: "Bên trong Trái Đất", fig: "6.3:3",
      of: ["crust", "mantle", "core"], steps: [1, 2, 4], take: ["crust", "mantle", "core"] }] },
    elems: { fig: "6.3:4", steps: [4, 3] },
    kinds: { fig: "6.4:2", steps: [1, 3, 5] },
    vparts: { fig: "6.4:7", steps: [2, 1, 1, 3, 2, 1] },
    solar: { fig: "6.5:3", steps: [2, 3, 5, null, null] },
    lunar: { fig: "6.5:6", steps: [4, 3] }
  },
  root: { vi: "Vật lí Trái Đất", en: "Earth physics", icon: "🌍",
    note: { vi: "Âm thanh, bên trong Trái Đất, núi lửa – động đất, và nhật thực – nguyệt thực.",
            en: "Sound, inside the Earth, volcanoes and earthquakes, and eclipses." },
    n: [
    // ───────────── 6.1 Sound waves ─────────────
    { id: "snd", vi: "Sóng âm", en: "Sound waves", icon: "🔊", sec: "6.1",
      note: { vi: "Âm do vật dao động tạo ra và truyền tới tai thành **sóng âm (sound wave)**.",
              en: "Sound is made by vibrating things and travels to our ears as a **sound wave**." }, n: [
      { id: "vib", vi: "Dao động", en: "Vibrations", icon: "🥁", src: "6.1:0", lead: { en: "start with", vi: "bắt đầu từ" },
        note: { vi: "Vật dao động (vibrate) thì phát ra âm: dao động là chuyển động **tiến – lùi (backwards and forwards)** rất nhanh.",
                en: "Vibrating things make sound: a vibration is a very fast **backwards and forwards** movement." }, n: [
        { vi: "Mặt trống bị gõ", en: "A drum being hit", icon: "🪘", src: "6.1:0.0", lead: { en: "shake", vi: "làm rung" },
          note: { vi: "Gõ trống làm trống dao động; khi trống dao động, trống phát ra âm.", en: "Hitting a drum makes it vibrate; while it vibrates, it makes a sound." } },
        { vi: "Dây thanh quản", en: "Your vocal cords", icon: "🗣️", src: "6.1:0.1", lead: { en: "happen in", vi: "có ở" },
          note: { vi: "Đặt tay lên cổ khi nói sẽ thấy rung: dao động đến từ **dây thanh quản (vocal cords)**, nơi tạo ra tiếng nói.",
                  en: "Put your hand on your throat as you speak and feel it shake: the vibrations come from your **vocal cords**." } },
        { vi: "Hạt nảy trên nón loa", en: "Beads bouncing on a speaker", icon: "🔈", src: "6.1:0.2", lead: { en: "are shown by", vi: "thấy rõ qua" },
          note: { vi: "Thả hạt nhựa nhỏ vào nón giấy của loa: chúng nảy lên – chứng tỏ nón loa đang dao động.",
                  en: "Put small plastic beads in a loudspeaker's paper cone: they bounce – the cone is vibrating." } },
        { vi: "Đàn guitar, côn trùng vo ve", en: "Guitars, buzzing insects", icon: "🎸", src: "6.1:0.3", lead: { en: "explain", vi: "giải thích" },
          note: { vi: "Sách hỏi: cần gì để đàn guitar phát ra âm; tiếng vo ve của côn trùng do đâu? Đều do một thứ đang dao động.",
                  en: "The book asks what makes a guitar sound and why some insects buzz as they fly. In each case something vibrates." } }
      ] },
      { vi: "Âm khác nhau", en: "Different sounds", icon: "🎚️", src: ["6.1:1", "6.1:1.0"], lead: { en: "come as", vi: "có nhiều kiểu" },
        note: { vi: "Không phải âm nào cũng giống nhau: âm khác nhau về **độ to (loudness)** và **độ cao (pitch)**.",
                en: "Not all sounds are the same: they differ in **loudness** and **pitch**." }, n: [
        { id: "loud", vi: "Độ to", en: "Loudness", icon: "📢", lead: { en: "differ in", vi: "khác nhau về" },
          note: { vi: "**Độ to (loudness)**: âm to hay nhỏ.", en: "**Loudness**: how loud or quiet a sound is." }, n: [
          { vi: "Gõ mạnh hơn", en: "Hitting harder", icon: "💥", src: "6.1:1.1", lead: { en: "rises by", vi: "tăng khi" },
            note: { vi: "Gõ trống mạnh hơn → trống dao động nhiều hơn → âm to hơn.", en: "Hit a drum harder → it vibrates more → a louder sound." } },
          { vi: "Gảy dây đàn mạnh hơn", en: "Plucking a string harder", icon: "🎸", src: "6.1:1.3", lead: { en: "also rises by", vi: "cũng tăng khi" },
            note: { vi: "Sách hỏi: Zara làm sao để tiếng đàn to hơn? Gảy mạnh hơn làm dây dao động nhiều hơn.",
                    en: "The book asks how Zara can make her guitar louder. Plucking harder makes the string vibrate more." } }
        ] },
        { id: "pitch", vi: "Độ cao", en: "Pitch", icon: "🎵", lead: { en: "also differ in", vi: "cũng khác về" },
          note: { vi: "**Độ cao (pitch)**: âm trầm hay bổng.", en: "**Pitch**: how low or high a sound is." }, n: [
          { vi: "Tiếng sấm", en: "Thunder", icon: "⛈️", src: "6.1:1.2", lead: { en: "is low in", vi: "trầm ở" },
            note: { vi: "Tiếng sấm có độ cao thấp (trầm).", en: "Thunder has a low pitch." } },
          { vi: "Em bé khóc", en: "A baby crying", icon: "👶", src: "6.1:1.2", lead: { en: "is high in", vi: "bổng ở" },
            note: { vi: "Tiếng em bé khóc có độ cao cao (bổng).", en: "A baby's cry has a high pitch." } }
        ] }
      ] },
      { id: "wave", vi: "Từ nguồn âm tới tai", en: "From source to ear", icon: "〰️", src: ["6.1:2", "6.1:2.2"], lead: { en: "travel", vi: "truyền" },
        note: { vi: "Âm truyền từ vật dao động tới tai ta gọi là **sóng âm (sound wave)**. Hình: nón loa dao động tạo sóng âm tới tai.",
                en: "Sound travelling from a vibrating object to our ears is a **sound wave**. Picture: a vibrating speaker cone sends waves to an ear." }, n: [
        { vi: "Cú đẩy không khí", en: "A push on the air", icon: "👉", src: ["6.1:2.0", "6.1:2.1"], lead: { en: "begins with", vi: "bắt đầu bằng" },
          note: { vi: "Vật dao động chuyển động tiến – lùi; mỗi lần tiến về trước, nó đẩy lớp không khí phía trước đi tới.",
                  en: "A vibrating object moves backwards and forwards; each time it moves forward it pushes the air in front of it." } },
        { id: "part", vi: "Hạt không khí", en: "Air particles", icon: "⚪", src: ["6.1:3", "6.1:3.0"], lead: { en: "passes along", vi: "đi qua các" },
          note: { vi: "Các **hạt (particles)** không khí bị làm cho dao động tiến – lùi cùng nhịp với vật dao động.",
                  en: "Air **particles** are made to vibrate backwards and forwards in time with the vibrating object." }, n: [
          { vi: "Dao động sang hạt kế bên", en: "The vibration to neighbours", icon: "🔗", src: "6.1:3.1", lead: { en: "pass on", vi: "truyền" },
            note: { vi: "Hạt ngay trước vật dao động làm các hạt phía trước nữa dao động theo – như vậy tạo thành sóng âm.",
                    en: "The particles next to the object make the particles further on vibrate too – that is the sound wave." } },
          { vi: "Cùng phương với sóng", en: "Along the wave's direction", icon: "↔️", src: "6.1:3.2", lead: { en: "vibrate", vi: "dao động" },
            note: { vi: "Hạt dao động tiến – lùi theo cùng phương với hướng truyền của sóng âm (ví dụ Sofia xem ti vi).",
                    en: "Particles vibrate backwards and forwards in the same direction the sound wave travels (Sofia's TV example)." } }
        ] },
        { id: "spd", vi: "Tốc độ 343 m/s", en: "Speed: 343 m/s", icon: "🏃", src: ["6.1:4", "6.1:4.0", "6.1:4.1"], lead: { en: "moves at", vi: "đi với" },
          note: { vi: "**Tốc độ truyền âm (speed of sound)** trong không khí khoảng 343 m/s: mỗi giây âm đi được khoảng 343 m.",
                  en: "The **speed of sound** in air is about 343 m/s: each second, sound travels about 343 metres." } },
        { id: "energy", vi: "Năng lượng âm", en: "Sound energy", icon: "⚡", src: ["6.1:5", "6.1:5.0", "6.1:5.1"], lead: { en: "carries", vi: "mang" },
          note: { vi: "Âm là một cách truyền năng lượng (chủ đề 3.5). Dao động của hạt truyền sang vật khác, làm vật đó dao động.",
                  en: "Sound is a way energy is transferred (topic 3.5). The particles' vibrations pass to other objects and make them vibrate." }, n: [
          { vi: "Cốc thuỷ tinh vỡ", en: "A glass breaking", icon: "🥂", src: ["6.1:5.2", "6.1:6.2"], lead: { en: "can cause", vi: "có thể gây" },
            note: { vi: "Âm có độ cao nhất định làm cốc dao động đến vỡ, ngay cả khi âm không to lắm.",
                    en: "A sound of a certain pitch can make a glass vibrate until it breaks, even if it is not very loud." } },
          { vi: "Đồ vật rung khi sấm", en: "Things shaking in thunder", icon: "🖼️", src: "6.1:5.3", lead: { en: "explains", vi: "giải thích" },
            note: { vi: "Sách hỏi: sấm làm đồ trong phòng rung – vì dao động của âm truyền sang chúng.",
                    en: "The book asks why thunder makes things in a room shake: the sound's vibrations pass to them." } }
        ] }
      ] },
      { id: "ears", vi: "Tai của em", en: "Your ears", icon: "👂", src: "6.1:6", lead: { en: "reach", vi: "tới" },
        note: { vi: "Âm rất to có thể làm hỏng tai; dao động rất nhỏ có thể quá nhỏ để tai phát hiện.",
                en: "Very loud sounds can damage ears; very small vibrations may be too small for ears to detect." }, n: [
        { vi: "Âm rất to", en: "Very loud sounds", icon: "✈️", src: "6.1:6.0", lead: { en: "are harmed by", vi: "bị hại bởi" },
          note: { vi: "Dao động của âm rất to gây hại cho tai: người làm việc gần máy bay phải đeo dụng cụ bảo vệ tai.",
                  en: "The vibrations of very loud sounds can harm ears: people working near aircraft wear ear protectors." } },
        { vi: "Lông vũ rơi, ruồi bò", en: "A falling feather, a fly", icon: "🪶", src: ["6.1:6.1", "6.1:6.3"], lead: { en: "cannot detect", vi: "không nghe được" },
          note: { vi: "Lông vũ rơi hay ruồi bò trên kính vẫn tạo dao động, nhưng quá nhỏ để tai phát hiện.",
                  en: "A feather landing, or a fly walking on glass, still makes vibrations, but they are too small for ears to detect." } }
      ] },
      { id: "med", vi: "Môi trường", en: "Medium", icon: "🧱", src: ["6.1:8", "6.1:8.0", "6.1:7"], lead: { en: "need a", vi: "cần một" },
        note: { vi: "**Môi trường (medium)**: chất mà sóng âm truyền qua – chất rắn, lỏng hoặc khí.",
                en: "A **medium** is the substance a sound wave travels through – a solid, a liquid or a gas." }, n: [
        { vi: "Mọi thứ có hạt", en: "Anything with particles", icon: "⚛️", src: ["6.1:7.0", "6.1:7.3"], lead: { en: "is", vi: "là" },
          note: { vi: "Sóng âm truyền bằng cách làm hạt dao động tiến – lùi, nên truyền qua mọi thứ có hạt, theo cùng một cách.",
                  en: "A sound wave travels by making particles vibrate backwards and forwards, so it goes through anything with particles, the same way." } },
        { vi: "Mặt bàn được gõ", en: "A desk you tap on", icon: "🪵", src: "6.1:7.1", lead: { en: "can be a solid:", vi: "có thể là rắn:" },
          note: { vi: "Gõ nhẹ lên bàn, bạn áp tai lên mặt bàn: âm truyền qua chất rắn rất dễ dàng.",
                  en: "Tap a desk while a friend listens with an ear on the desk: sound vibrations travel easily through a solid." } },
        { vi: "Nước biển", en: "Sea water", icon: "🐋", src: "6.1:7.2", lead: { en: "can be liquid:", vi: "có thể là lỏng:" },
          note: { vi: "Âm truyền qua chất lỏng: cá voi và cá heo giao tiếp bằng âm dưới nước.",
                  en: "Sound travels through liquids: whales and dolphins communicate with sound underwater." } },
        { vi: "Không khí", en: "Air", icon: "💨", src: "6.1:7.1", lead: { en: "can be a gas:", vi: "có thể là khí:" },
          note: { vi: "Tiếng gõ bàn tới bạn lần đầu qua không khí – một chất khí.", en: "The first time, the tapping reaches your friend through the air – a gas." } },
        { vi: "Một dao động: nghe được", en: "A vibration: you hear it", icon: "👂", src: "6.1:8.1", lead: { en: "+", vi: "+" },
          note: { vi: "Muốn nghe được âm cần: (1) một dao động tạo ra âm; (2) một môi trường có hạt để sóng âm truyền qua.",
                  en: "To hear a sound you need: (1) a vibration to make the sound; (2) a medium with particles for the wave to travel through." } }
      ] },
      { id: "vac", vi: "Chân không", en: "A vacuum", icon: "🚀", src: ["6.1:9", "6.1:9.0"], lead: { en: "cannot cross", vi: "không qua được" },
        note: { vi: "Chân không (vacuum) không có hạt nào (chủ đề 3.3), nên không có gì dao động để tạo sóng âm.",
                en: "A vacuum has no particles (topic 3.3), so nothing can vibrate to make a sound wave." }, n: [
        { vi: "Vũ trụ", en: "Space", icon: "☀️", src: "6.1:9.1", lead: { en: "is found in", vi: "có ở" },
          note: { vi: "Vũ trụ là chân không. Nếu âm truyền được, ta sẽ nghe Mặt Trời: một tiếng ù cao, thỉnh thoảng trầm và to hơn.",
                  en: "Space is a vacuum. If sound could cross it we would hear the Sun: a high hum with some lower, louder sounds." } },
        { vi: "Chuông trong bình hút khí", en: "A bell in a bell jar", icon: "🔔", src: "6.1:9.2", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Chuông điện trong bình: nghe tiếng. Hút hết không khí ra: vẫn thấy chuông rung nhưng không nghe tiếng.",
                  en: "An electric bell in a jar: you hear it. Pump the air out: you still see it shaking but hear nothing." } },
        { vi: "Tiếng nổ trong phim vũ trụ", en: "Bangs in space films", icon: "🎬", src: "6.1:9.3", lead: { en: "rules out", vi: "bác bỏ" },
          note: { vi: "Sách hỏi: trên Mặt Trăng (không có khí quyển) có nghe tiếng búa không? Có nghe tiếng nổ trong vũ trụ như phim không?",
                  en: "The book asks: on the Moon (no atmosphere) could you hear a hammer? Could you hear explosions in space, like in films?" } }
      ] },
      { id: "slinky", vi: "Mô hình lò xo", en: "Slinky spring model", icon: "🌀", src: "6.1:10", lead: { en: "are modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Mô hình sóng âm bằng lò xo slinky: sóng chạy dọc lò xo.", en: "A model of a sound wave with a slinky spring: the wave runs along the spring." }, n: [
        { vi: "Dấu phấn = hạt", en: "Chalk marks for particles", icon: "🖍️", src: "6.1:10.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Trải lò xo trên mặt phẳng nhẵn; đánh dấu vài chỗ bằng phấn – mỗi dấu là một hạt.",
                  en: "Lay the spring on a smooth flat surface; mark a few places with chalk – each mark stands for a particle." } },
        { vi: "Đẩy – kéo một đầu", en: "Push and pull one end", icon: "🤲", src: "6.1:10.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Một người giữ yên một đầu; người kia đẩy – kéo đầu còn lại tiến – lùi để tạo sóng.",
                  en: "One person holds one end still; the other pushes and pulls the other end backwards and forwards to make a wave." } }
      ] },
      { id: "tel", vi: "Điện thoại dây", en: "String telephone", icon: "🥤", src: "6.1:11", lead: { en: "are tested with", vi: "thử bằng" },
        note: { vi: "Thí nghiệm: âm có cần dao động để truyền qua sợi dây không, và làm sao cho công bằng.",
                en: "Investigation: does sound need vibrations to travel along a string, and how to make it fair." }, n: [
        { vi: "Hai cốc nối bằng dây", en: "Two cups joined by string", icon: "🧵", src: "6.1:11.1", lead: { en: "is built from", vi: "làm từ" },
          note: { vi: "Luồn dây qua lỗ ở đáy hai cốc, miệng cốc quay ra xa nhau; thắt nút bên trong mỗi cốc.",
                  en: "Thread the string through a hole in each cup's base, open ends facing away; knot it inside each cup." } },
        { vi: "Dây căng, nói thật nhỏ", en: "Tight string, quiet voice", icon: "🤫", src: "6.1:11.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Kéo căng dây; một người nói nhỏ vào cốc, người kia áp cốc lên tai và nghe qua sợi dây.",
                  en: "Pull the string tight; one person speaks quietly into a cup, the other holds the other cup to their ear." } },
        { vi: "Dây chùng, dây bị nắm", en: "Slack or gripped string", icon: "✊", src: "6.1:11.3", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Để dây chùng rồi nói lại; kéo căng, người thứ ba nắm chặt dây ở giữa rồi ở chỗ khác, nói cùng câu, cùng độ to.",
                  en: "Let the string go slack and speak again; then pull it tight while a third person grips it in the middle and elsewhere." } },
        { vi: "Phép thử công bằng", en: "A fair test", icon: "⚖️", src: "6.1:11.4", lead: { en: "must be", vi: "phải là" },
          note: { vi: "Rất khó nói cùng độ to mỗi lần: đề xuất cải tiến để có **phép thử công bằng (fair test)**.",
                  en: "It is hard to speak equally loudly each time: suggest improvements to make it a **fair test**." } }
      ] }
    ] },

    // ───────────── 6.2 Reflections of sound ─────────────
    { id: "refl", vi: "Phản xạ âm", en: "Reflections of sound", icon: "🪃", sec: "6.2",
      note: { vi: "Sóng âm có thể **bị phản xạ (reflected)** trên bề mặt và quay trở lại.", en: "Sound waves can be **reflected** off a surface and come back." }, n: [
      { id: "prop", vi: "Tính chất của mọi sóng", en: "A property of all waves", icon: "🌊", src: "6.2:0", lead: { en: "are", vi: "là" },
        note: { vi: "Một **tính chất (property)** của mọi sóng là có thể **bị phản xạ (reflected)**, nên sóng âm cũng bị phản xạ.",
                en: "A **property** of all waves is that they can be **reflected**, so sound waves are reflected too." }, n: [
        { vi: "Như bóng nảy khỏi tường", en: "Like a ball off a wall", icon: "⚽", src: "6.2:0.0", lead: { en: "works", vi: "giống" },
          note: { vi: "Ném bóng vào tường, bóng nảy lại: sóng bị phản xạ cũng hành xử như vậy.", en: "Throw a ball at a wall and it bounces back: a reflected wave behaves the same way." } },
        { vi: "Trọng lực", en: "Gravity", icon: "🍎", src: "6.2:0.1", lead: { en: "ignores", vi: "không chịu" },
          note: { vi: "Điểm khác duy nhất với quả bóng: sóng không chịu ảnh hưởng của trọng lực.", en: "The only difference from a ball: waves are not affected by gravity." } },
        { vi: "Âm dội lại từ tường", en: "Sound back off a wall", icon: "🧱", src: "6.2:0.2", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Sóng âm truyền tới một bức tường sẽ đập vào tường và quay trở lại.", en: "A sound wave travelling towards a wall hits it and comes back." } }
      ] },
      { id: "good", vi: "Bề mặt lớn, nhẵn, phẳng", en: "Big, smooth, flat surfaces", icon: "🪟", src: "6.2:1", lead: { en: "work best off", vi: "tốt nhất trên" },
        note: { vi: "Sóng âm phản xạ tốt nhất trên các bề mặt lớn, nhẵn và phẳng.", en: "Sound waves reflect best off large, smooth, flat surfaces." }, n: [
        { vi: "Kính, gạch men, kim loại", en: "Glass, tiles, metal", icon: "🔲", src: "6.2:1.0", lead: { en: "include", vi: "gồm" },
          note: { vi: "Kính, gạch men, kim loại phẳng và bê tông nhẵn phản xạ âm tốt.", en: "Glass, tiles, flat metal and smooth concrete reflect sound well." } },
        { vi: "Phòng trống tường phẳng", en: "An empty flat-walled room", icon: "🏠", src: "6.2:1.1", lead: { en: "are found in", vi: "có trong" },
          note: { vi: "Một căn phòng trống với tường phẳng cho phản xạ âm tốt.", en: "An empty room with flat walls reflects sound well." } },
        { vi: "Rèm mềm, thảm dày", en: "Soft curtains, thick carpet", icon: "🧶", src: "6.2:1.2", lead: { en: "beat", vi: "hơn hẳn" },
          note: { vi: "Sách hỏi: cùng diện tích, rèm mềm, cửa kính, thảm dày hay chăn len cho tiếng vang tốt nhất? Cửa kính – vật mềm phản xạ kém.",
                  en: "The book asks which gives the best echo: soft curtain, glass door, thick carpet or wool blanket? The glass door – soft things reflect badly." } }
      ] },
      { id: "echo", vi: "Tiếng vang", en: "Echo", icon: "👏", src: "6.2:2", lead: { en: "are heard as", vi: "nghe thành" },
        note: { vi: "Âm phản xạ gọi là **tiếng vang (echo)**.", en: "A reflected sound is called an **echo**." }, n: [
        { vi: "Vỗ tay giữa hai tường", en: "Clapping between walls", icon: "🙌", src: ["6.2:2.0", "6.2:2.2"], lead: { en: "is made by", vi: "tạo ra khi" },
          note: { vi: "Vỗ tay giữa hai tường phẳng: sóng âm lan ra mọi hướng, gặp tường thì phản xạ trở lại.",
                  en: "Clap between two flat walls: the sound waves spread out in all directions and reflect back off the walls." } },
        { vi: "Tác động lên âm", en: "Effect on the sound", icon: "🔁", src: "6.2:2.1", lead: { en: "has an", vi: "gây ra" },
          note: { vi: "**Tác động lên âm (effect on the sound)**: âm bị thay đổi – tiếng vỗ tay kéo dài hơn bình thường rồi tắt dần.",
                  en: "An **effect on the sound** means the sound is changed: the clap seems to last longer than usual, then fades." } },
        { vi: "Âm cao hơn hay to hơn", en: "A higher or louder sound", icon: "🚫", src: "6.2:2.3", lead: { en: "≠", vi: "≠" },
          note: { vi: "Sách hỏi: điều gì tạo ra tiếng vang? Âm bị phản xạ – không phải cao độ tăng, giảm hay âm to hơn.",
                  en: "The book asks what makes an echo: the sound is reflected – not a rise or fall in pitch, nor a louder sound." } }
      ] },
      { id: "use", vi: "Tiếng vang có ích", en: "Useful echoes", icon: "✅", src: "6.2:3", lead: { en: "give", vi: "cho ta" },
        note: { vi: "Tiếng vang có ích cho động vật và con người.", en: "Echoes are useful to animals and to people." }, n: [
        { id: "bat", vi: "Dơi tìm côn trùng", en: "Bats finding insects", icon: "🦇", src: ["6.2:3.0", "6.2:3.2"], lead: { en: "help", vi: "giúp" },
          note: { vi: "Dơi phát âm; âm phản xạ trên côn trùng thành tiếng vang (hình: sóng đi nét mảnh, tiếng vang nét đậm).",
                  en: "A bat makes a sound; it reflects off an insect as an echo (picture: outgoing waves thin, the echo thick)." }, n: [
          { vi: "Thời gian và hướng", en: "Time and direction", icon: "🧭", src: "6.2:3.1", lead: { en: "use the echo's", vi: "dùng của vang" },
            note: { vi: "Dơi biết côn trùng ở đâu nhờ thời gian tiếng vang tới và hướng tiếng vang đến.",
                    en: "The bat knows where the insect is from the time the echo takes and the direction it comes from." } }
        ] },
        { id: "ship", vi: "Tàu đo độ sâu", en: "Ships measuring depth", icon: "🚢", src: ["6.2:4", "6.2:4.0"], lead: { en: "let", vi: "giúp cho" },
          note: { vi: "Âm phát ra từ đáy tàu, truyền qua nước và phản xạ trên nền đất rắn ở đáy biển.",
                  en: "A sound from the bottom of a ship travels through the water and reflects off the solid sea bed." }, n: [
          { vi: "Thời gian vang quay về", en: "The echo's return time", icon: "⏱️", src: "6.2:4.1", lead: { en: "use", vi: "dùng" },
            note: { vi: "Tiếng vang quay về tàu; thời gian nó quay về được dùng để tính độ sâu.", en: "The echo returns to the ship; the time it takes is used to work out the depth." } }
        ] },
        { vi: "Ảnh em bé trong bụng mẹ", en: "Images of unborn babies", icon: "🤰", src: "6.2:4.2", lead: { en: "make", vi: "tạo ra" },
          note: { vi: "Âm truyền vào cơ thể người mẹ rồi dội ra ngoài, tạo hình ảnh em bé trong bụng.",
                  en: "Sound sent into the mother's body bounces back out and is used to make an image of the baby." } }
      ] },
      { id: "twice", vi: "Gấp đôi khoảng cách", en: "Twice the distance", icon: "📏", src: ["6.2:5", "6.2:5.0"], lead: { en: "travel", vi: "đi quãng đường" },
        note: { vi: "Âm đi từ vật phát âm tới bề mặt phản xạ rồi quay về: quãng đường gấp đôi khoảng cách.",
                en: "Sound goes from the source to the reflecting surface and back: twice the distance between them." }, n: [
        { vi: "Hình dơi và tàu", en: "The bat and ship pictures", icon: "🖼️", src: "6.2:5.1", lead: { en: "is shown in", vi: "thấy trong" },
          note: { vi: "Thấy rõ trong hình dơi – côn trùng và hình tàu đo độ sâu.", en: "You can see this in the bat and insect picture and the ship picture." } },
        { id: "calc", vi: "Bài toán tàu cá", en: "The fishing boat sum", icon: "🧮", src: ["6.2:8", "6.2:8.0"], lead: { en: "is used in", vi: "dùng trong" },
          note: { vi: "Quãng đường = tốc độ × thời gian (học kĩ ở Stage 8).", en: "Distance = speed × time (studied fully in Stage 8)." }, n: [
          { vi: "Âm trong nước 1500 m/s", en: "Sound in water: 1500 m/s", icon: "🐟", src: "6.2:8.1", lead: { en: "uses a speed", vi: "dùng tốc độ" },
            note: { vi: "Tàu cá phát âm xuống đàn cá, âm phản xạ trở lại tàu. Tốc độ âm trong nước là 1500 m/s.",
                    en: "A fishing boat sends sound down to a shoal of fish; it reflects back. Sound travels at 1500 m/s in water." } },
          { vi: "Đi và về hết 0,2 s", en: "There and back in 0.2 s", icon: "⏱️", src: "6.2:8.2", lead: { en: "takes", vi: "mất" },
            note: { vi: "Âm đi từ tàu tới đàn cá rồi quay về tàu mất 0,2 giây.", en: "Sound takes 0.2 seconds to go from the boat to the fish and back." } },
          { vi: "Đàn cá cách 150 m", en: "Fish 150 m away", icon: "🎯", src: "6.2:8.3", lead: { en: "→ gives", vi: "→ ra" },
            note: { vi: "1500 × 0,2 = 300 m là đường đi và về, nên đàn cá cách tàu 300 : 2 = 150 m.",
                    en: "1500 × 0.2 = 300 m is there and back, so the fish are 300 ÷ 2 = 150 m from the boat." } }
        ] }
      ] },
      { id: "unw", vi: "Tiếng vang không mong muốn", en: "Unwanted echoes", icon: "🎙️", src: "6.2:6", lead: { en: "can be", vi: "có thể là" },
        note: { vi: "Đôi khi tiếng vang là **không mong muốn (unwanted)**, ví dụ khi thu âm nhạc.", en: "Sometimes echoes are **unwanted**, for example when recording music." }, n: [
        { vi: "Bản thu âm nhạc", en: "Music recordings", icon: "🎼", src: "6.2:6.0", lead: { en: "spoil", vi: "làm hỏng" },
          note: { vi: "Tiếng vang làm một nốt chơi một lần bị lặp lại, làm hỏng bản thu.", en: "An echo makes a note played once repeat, which spoils the recording." } },
        { vi: "Tường lớn, phẳng", en: "Big flat walls", icon: "⬜", src: "6.2:6.1", lead: { en: "come from", vi: "đến từ" },
          note: { vi: "Phòng có tường lớn, phẳng cho nhiều tiếng vang.", en: "A room with large flat walls gives a lot of echoes." } },
        { vi: "Khối hình trên tường", en: "Shaped blocks on walls", icon: "🧊", src: "6.2:6.2", lead: { en: "are stopped by", vi: "bị chặn bởi" },
          note: { vi: "Tường phòng thu được gắn các khối hình để ngăn tiếng vang; khi đó thu nhạc không bị ảnh hưởng.",
                  en: "Studio walls are changed with shaped blocks to stop echoes, so music can be recorded without them." } },
        { vi: "Rèm dày, mềm", en: "Thick soft curtains", icon: "🪟", src: "6.2:7.3", lead: { en: "are cut by", vi: "giảm nhờ" },
          note: { vi: "Sách hỏi: Zara tập trống trong phòng trống nên phủ gì lên tường? Rèm dày, mềm – không phải gỗ, kim loại bóng hay gương phẳng.",
                  en: "The book asks what Zara should hang on the walls to stop echoes: thick soft curtains – not flat wood, shiny metal or mirrors." } },
        { id: "theatre", vi: "Nhà hát", en: "Theatres", icon: "🎭", src: ["6.2:7", "6.2:7.0"], lead: { en: "are kept out of", vi: "được tránh ở" },
          note: { vi: "Nhà hát được thiết kế để ngăn tiếng vang: nếu có tiếng vang, giọng nói trên sân khấu sẽ không rõ.",
                  en: "Theatres are designed to stop echoes: with echoes, voices on the stage would not be clear." }, n: [
          { vi: "Bề mặt phẳng, lớn", en: "Big flat surfaces", icon: "🚫", src: "6.2:7.1", lead: { en: "avoid", vi: "tránh" },
            note: { vi: "Nhà hát thường không có những bề mặt phẳng, lớn gây ra tiếng vang.", en: "Theatres usually have no large flat surfaces that could cause echoes." } }
        ] }
      ] },
      { id: "loc", vi: "Mô hình định vị tiếng vang", en: "Echo location model", icon: "🔦", src: ["6.2:9", "6.2:9.0"], lead: { en: "are modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Dơi, cá heo dùng **định vị bằng tiếng vang (echo location)** để tìm thức ăn. Mô hình: ánh sáng thay cho âm.",
                en: "Bats and dolphins use **echo location** to find food. In the model, light stands for the sound." }, n: [
        { vi: "Gương giấu dưới bìa", en: "A mirror hidden under card", icon: "🪞", src: "6.2:9.2", lead: { en: "hides", vi: "giấu" },
          note: { vi: "Bạn A dựng gương trên bàn mà bạn B không thấy, rồi đặt tấm bìa che lên trên.",
                  en: "Partner A stands a mirror on the table without B seeing, and covers it with card." } },
        { vi: "Tìm gương bằng đèn", en: "Finding it with a torch", icon: "🔍", src: "6.2:9.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Bạn B nhìn từ trên xuống, dùng đèn tìm vị trí và hướng của gương càng chính xác càng tốt.",
                  en: "Partner B looks from above and uses the torch to find where the mirror is and which way it faces." } },
        { vi: "Gương là con mồi", en: "The mirror as the prey", icon: "🦟", src: "6.2:9.4", lead: { en: "pictures", vi: "coi như" },
          note: { vi: "Sách hỏi: gương đại diện cho gì (con mồi phản xạ âm); nêu điểm mạnh và hạn chế của mô hình.",
                  en: "The book asks what the mirror stands for (the prey that reflects the sound) and the model's strengths and limitations." } }
      ] },
      { id: "tube", vi: "Thí nghiệm hai ống", en: "Two-tube experiment", icon: "🧪", src: ["6.2:10", "6.2:11"], lead: { en: "are tested by", vi: "thử bằng" },
        note: { vi: "Thí nghiệm “Âm phản xạ như thế nào?” với hai ống hướng vào một bề mặt phản xạ.",
                en: "Investigation 'How does sound reflect?' with two tubes pointing at a reflecting surface." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "6.2:10.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "2 ống, điện thoại, giấy lớn, tấm nhựa cứng/kim loại/gạch men, miếng gỗ làm vách ngăn, vật liệu mềm (xốp).",
                  en: "2 tubes, a mobile phone, a big sheet of paper, a hard plastic/metal/tile surface, a wooden screen, a soft material (foam)." } },
        { vi: "Điện thoại trong ống 1", en: "Phone in tube 1", icon: "📱", src: "6.2:10.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Điện thoại phát âm nhỏ trong một ống; đầu kia gần bề mặt phản xạ; đánh dấu vị trí ống trên giấy.",
                  en: "The phone plays a quiet sound into one tube; its other end is near the surface; mark the tube's place on the paper." } },
        { vi: "Ống 2 gần bề mặt", en: "Tube 2 near the surface", icon: "📐", src: "6.2:10.3", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Đặt ống thứ hai với một đầu gần bề mặt phản xạ và gần ống kia.", en: "Place the second tube with one end near the surface and near the first tube." } },
        { vi: "Xoay tới chỗ to nhất", en: "Turn to the loudest point", icon: "🔊", src: "6.2:11.0", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "Áp tai vào ống 2, xoay ống tới khi âm nghe to nhất; đánh dấu vị trí.", en: "Listen at tube 2 and turn it until the sound is loudest; mark its position." } },
        { vi: "Lặp lại, đổi bề mặt", en: "Repeat, change the surface", icon: "🔄", src: "6.2:11.1", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Lặp lại với ống 1 ở vị trí khác; nếu có thời gian, thay bề mặt phản xạ.", en: "Repeat with tube 1 in another position; if there is time, change the reflecting surface." } }
      ] }
    ] },

    // ───────────── 6.3 The structure of the Earth ─────────────
    { id: "earth", vi: "Cấu tạo Trái Đất", en: "Structure of the Earth", icon: "🌐", sec: "6.3",
      note: { vi: "Từ ngoài vào trong: **vỏ Trái Đất (crust)** → **lớp manti (mantle)** → **lõi (core)**.",
              en: "From the outside in: **crust** → **mantle** → **core**." }, n: [
      { id: "age", vi: "Tuổi 4500 triệu năm", en: "An age of 4500 million years", icon: "⏳", src: "6.3:0", lead: { en: "has", vi: "có" },
        note: { vi: "Nhà khoa học tính ra Trái Đất khoảng 4500 triệu năm tuổi và tìm ra bên trong nó có gì.",
                en: "Scientists worked out that the Earth is about 4500 million years old, and found out what is inside it." }, n: [
        { vi: "4,5 tỉ năm", en: "4.5 billion years", icon: "🔢", src: "6.3:0.0", lead: { en: "=", vi: "=" },
          note: { vi: "4500 triệu năm tức là 4,5 tỉ năm.", en: "4500 million years is 4.5 billion years." } },
        { vi: "Ý cũ: vài nghìn năm", en: "Old idea: a few thousand", icon: "📜", src: "6.3:0.1", lead: { en: "≠", vi: "≠" },
          note: { vi: "Trước đây người ta nghĩ Trái Đất chỉ vài nghìn năm tuổi và chưa từng thay đổi.",
                  en: "People used to think the Earth was only a few thousand years old and had never changed." } }
      ] },
      { id: "crust", vi: "Vỏ Trái Đất", en: "Crust", icon: "🪨", src: "6.3:1", lead: { en: "is wrapped in", vi: "được bọc bởi" },
        note: { vi: "**Vỏ Trái Đất (crust)**: lớp ngoài cùng của Trái Đất.", en: "The **crust** is the Earth's outer layer." }, n: [
        { vi: "Đá rắn", en: "Solid rock", icon: "🧱", src: "6.3:1.0", lead: { en: "is made of", vi: "làm bằng" },
          note: { vi: "Vỏ là lớp đá rắn (solid rock) bao bọc bên ngoài Trái Đất.", en: "The crust is a layer of solid rock around the outside of the Earth." } },
        { id: "elems", vi: "Kim loại và phi kim", en: "Metals and non-metals", icon: "⚗️", src: ["6.3:1.1", "6.3:4"], lead: { en: "contains", vi: "chứa" },
          note: { vi: "Đá trong vỏ chứa cả kim loại và phi kim; biểu đồ tròn cho tỉ lệ gần đúng của các nguyên tố phổ biến nhất.",
                  en: "Rocks in the crust contain metals and non-metals; a pie chart shows roughly how much of the commonest elements there is." }, n: [
          { vi: "O, Si, Al, Fe, Ca…", en: "O, Si, Al, Fe, Ca…", icon: "🥧", src: "6.3:4.0", lead: { en: "are listed as", vi: "được liệt kê" },
            note: { vi: "Biểu đồ: oxygen (O), silicon (Si), aluminium (Al), sắt (Fe), calcium (Ca) và các nguyên tố khác.",
                    en: "The chart: oxygen (O), silicon (Si), aluminium (Al), iron (Fe), calcium (Ca) and other elements." } },
          { vi: "Oxygen gần một nửa", en: "Oxygen: nearly half", icon: "🫧", src: ["6.3:4.1", "6.3:4.2"], lead: { en: "are mostly", vi: "nhiều nhất là" },
            note: { vi: "Nhiều nhất là oxygen (gần một nửa), rồi silicon. Sách hỏi phi kim và kim loại nhiều nhất: oxygen và aluminium.",
                    en: "Most is oxygen (nearly half), then silicon. The book asks for the commonest non-metal and metal: oxygen and aluminium." } }
        ] }
      ] },
      { id: "mantle", vi: "Lớp manti", en: "Mantle", icon: "🔥", src: "6.3:2", lead: { en: "has below that", vi: "có bên dưới" },
        note: { vi: "**Lớp manti (mantle)**: đá rất nóng nằm dưới vỏ, chuyển động rất chậm. **Magma** từ đây đi lên.",
                en: "The **mantle**: very hot rock under the crust that moves very slowly. **Magma** rises from here." }, n: [
        { vi: "Ngay dưới vỏ", en: "Just under the crust", icon: "⬇️", src: "6.3:2.0", lead: { en: "lies", vi: "nằm" },
          note: { vi: "Lớp manti nằm ngay dưới vỏ Trái Đất.", en: "The mantle lies just under the crust." } },
        { vi: "Đá nóng, chảy rất chậm", en: "Hot rock, flowing slowly", icon: "🐌", src: "6.3:2.1", lead: { en: "is", vi: "là" },
          note: { vi: "Lớp manti là đá rất nóng có thể chảy, nhưng chảy rất chậm.", en: "The mantle is very hot rock that can flow, but only very slowly." } }
      ] },
      { id: "core", vi: "Lõi", en: "Core", icon: "⚙️", src: "6.3:3", lead: { en: "has at centre", vi: "có ở tâm" },
        note: { vi: "**Lõi (core)** ở tâm Trái Đất, bằng kim loại: lõi ngoài **nóng chảy (molten)**, lõi trong rắn.",
                en: "The **core** is at the centre of the Earth and is metal: the outer core is **molten**, the inner core is solid." }, n: [
        { vi: "Sắt và niken", en: "Iron and nickel", icon: "🔩", src: "6.3:3.2", lead: { en: "is made of", vi: "làm bằng" },
          note: { vi: "Sách hỏi phần nào là tâm Trái Đất và có kim loại nào: lõi, chủ yếu là sắt và niken.",
                  en: "The book asks which part is the centre and which metals it has: the core, mostly iron and nickel." } },
        { vi: "Lõi ngoài nóng chảy", en: "A molten outer core", icon: "🌡️", src: "6.3:3.0", lead: { en: "has outside", vi: "ngoài là" },
          note: { vi: "Lõi ngoài (outer core): kim loại nóng chảy, chủ yếu là sắt và niken.", en: "The outer core: molten metal, mostly iron and nickel." } },
        { vi: "Lõi trong rắn", en: "A solid inner core", icon: "⚫", src: "6.3:3.1", lead: { en: "has inside", vi: "trong là" },
          note: { vi: "Lõi trong (inner core): kim loại rắn, chủ yếu là sắt và niken.", en: "The inner core: solid metal, mostly iron and nickel." } }
      ] },
      { id: "weg", vi: "Trôi dạt lục địa", en: "Continental drift", icon: "🧭", src: "6.3:5", lead: { en: "changes by", vi: "thay đổi do" },
        note: { vi: "**Trôi dạt lục địa (continental drift)**: ý tưởng Alfred Wegener đưa ra năm 1912.",
                en: "**Continental drift**: the idea Alfred Wegener put forward in 1912." }, n: [
        { vi: "Alfred Wegener, 1912", en: "Alfred Wegener, 1912", icon: "👨‍🔬", src: "6.3:5.0", lead: { en: "was proposed by", vi: "do … đề xuất" },
          note: { vi: "Alfred Wegener là một nhà khoa học người Đức.", en: "Alfred Wegener was a German scientist." } },
        { vi: "Một lục địa lớn", en: "One big continent", icon: "🟫", src: "6.3:5.1", lead: { en: "began as", vi: "bắt đầu là" },
          note: { vi: "Ông cho rằng hàng triệu năm trước, toàn bộ đất liền là một lục địa lớn.", en: "He said that millions of years ago all the land was one big continent." } },
        { vi: "Vỡ ra, trôi xa nhau", en: "Breaking up, drifting apart", icon: "↔️", src: "6.3:5.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Qua hàng triệu năm, đất liền vỡ ra và trôi dạt xa nhau.", en: "Over millions of years the land broke up and drifted apart." } },
        { id: "evid", vi: "Ba bằng chứng", en: "Three pieces of evidence", icon: "🧩", src: "6.3:6", lead: { en: "is backed by", vi: "dựa trên" },
          note: { vi: "Wegener có ba bằng chứng: hình dạng, loại đá và hoá thạch khớp nhau.", en: "Wegener had three pieces of evidence: matching shapes, rocks and fossils." }, n: [
          { vi: "Hình dạng khớp nhau", en: "Shapes that fit", icon: "🧩", src: "6.3:6.0", lead: { en: "uses", vi: "dùng" },
            note: { vi: "Hình dạng các lục địa khớp với nhau như các mảnh ghép.", en: "The continents' shapes fit together like jigsaw pieces." } },
          { vi: "Loại đá khớp nhau", en: "Matching rock types", icon: "🪨", src: "6.3:6.1", lead: { en: "adds", vi: "thêm" },
            note: { vi: "Loại đá trên các lục địa khác nhau khớp nhau ở chỗ ghép.", en: "Rock types on different continents match where they fit together." } },
          { vi: "Hoá thạch khớp nhau", en: "Matching fossils", icon: "🦴", src: "6.3:6.2", lead: { en: "also adds", vi: "thêm nữa" },
            note: { vi: "Hoá thạch trên các lục địa khác nhau cũng khớp nhau ở chỗ ghép.", en: "Fossils on different continents also match where they fit together." } }
        ] },
        { vi: "Nguyên nhân, nên bị nghi ngờ", en: "A cause, so it was doubted", icon: "❓", src: ["6.3:7", "6.3:7.0", "6.3:7.1"], lead: { en: "lacked", vi: "thiếu" },
          note: { vi: "Wegener không giải thích được lục địa trôi dạt như thế nào, nên không phải ai cũng tin ông.",
                  en: "Wegener could not explain how continental drift happens, so not everyone believed him." } },
        { id: "maps", vi: "Bản đồ 225 triệu năm", en: "Maps over 225 million years", icon: "🗺️", src: "6.3:8", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Các bản đồ cho thấy lục địa trôi dạt xa nhau trong 225 triệu năm.", en: "Maps show the continents drifting apart over 225 million years." }, n: [
          { vi: "Pangea, một lục địa", en: "Pangea, one continent", icon: "🟤", src: "6.3:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "225 triệu năm trước: một lục địa duy nhất tên là Pangea.", en: "225 million years ago: a single continent called Pangea." } },
          { vi: "Laurasia và Gondwana", en: "Laurasia and Gondwana", icon: "🌗", src: "6.3:8.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "150 triệu năm trước: Laurasia (phía bắc) và Gondwana (phía nam).", en: "150 million years ago: Laurasia (north) and Gondwana (south)." } },
          { vi: "Các lục địa tách dần", en: "Continents moving apart", icon: "🌍", src: "6.3:8.2", lead: { en: "→ later", vi: "→ sau đó" },
            note: { vi: "100 triệu năm trước: đã thấy Bắc Mỹ, Nam Mỹ, châu Phi, châu Âu, châu Á, Ấn Độ, Úc, Nam Cực tách xa nhau.",
                    en: "100 million years ago: North and South America, Africa, Europe, Asia, India, Australia and Antarctica moving apart." } },
          { vi: "Bản đồ thế giới ngày nay", en: "Today's world map", icon: "🗺️", src: "6.3:8.3", lead: { en: "→ now", vi: "→ ngày nay" },
            note: { vi: "Ngày nay các lục địa nằm ở vị trí như trên bản đồ thế giới.", en: "Today the continents are where they are on a world map." } }
        ] }
      ] },
      { id: "plates", vi: "Mảng kiến tạo", en: "Tectonic plates", icon: "🧱", src: "6.3:9", lead: { en: "has a crust of", vi: "có vỏ gồm" },
        note: { vi: "Ngày nay ta biết vỏ Trái Đất gồm những **mảng kiến tạo (tectonic plates)** lớn.",
                en: "We now know the crust is made of large **tectonic plates**." }, n: [
        { vi: "Đại dương hoặc lục địa", en: "Oceanic or continental", icon: "🌊", src: "6.3:9.0", lead: { en: "are either", vi: "hoặc là" },
          note: { vi: "Mảng dưới đại dương: mảng đại dương (oceanic); mảng tạo thành lục địa: mảng lục địa (continental).",
                  en: "Plates under the oceans are oceanic plates; plates that form continents are continental plates." } },
        { vi: "Đường đỏ trên bản đồ", en: "Red lines on the map", icon: "🟥", src: "6.3:9.1", lead: { en: "are edged by", vi: "có rìa là" },
          note: { vi: "Trên bản đồ, đường màu đỏ là rìa (ranh giới) của các mảng kiến tạo.", en: "On the map, red lines mark the edges (boundaries) of the plates." } },
        { vi: "Thái Bình Dương, Nazca…", en: "Pacific, African, Nazca…", icon: "🏷️", src: ["6.3:9.2", "6.3:9.3"], lead: { en: "include", vi: "gồm" },
          note: { vi: "Một số mảng: Thái Bình Dương, Bắc Mỹ, Nam Mỹ, Á – Âu, châu Phi, Ấn Độ – Úc, Nam Cực, Nazca, Cocos, Caribe, Ả Rập… Em sống trên mảng nào?",
                  en: "Some plates: Pacific, North American, South American, Eurasian, African, Indo-Australian, Antarctic, Nazca, Cocos, Caribbean, Arabian… Which one are you on?" } },
        { vi: "Khoảng 4 cm mỗi năm", en: "About 4 cm a year", icon: "💅", src: ["6.3:10", "6.3:10.0", "6.3:10.1"], lead: { en: "drift", vi: "trôi" },
          note: { vi: "Các mảng trôi chậm trên lớp bên dưới – đó là cách lục địa trôi dạt: khoảng 4 cm mỗi năm, như móng tay dài ra.",
                  en: "The plates move slowly over the layer below – that is how continents drift: about 4 cm a year, like your nails grow." } }
      ] },
      { id: "poly", vi: "Mô hình polystyrene", en: "Polystyrene model", icon: "🍲", src: ["6.3:11", "6.3:11.2"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Thả mẩu polystyrene lên nước trong đĩa, chờ đứng yên, đun nóng từ từ và quan sát chúng trôi.",
                en: "Float polystyrene pieces on water in a dish, wait until still, heat gently and watch them drift." }, n: [
        { vi: "Cẩn thận: đĩa nóng", en: "Care: a hot dish", icon: "🧤", src: "6.3:11.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "An toàn: cẩn thận khi đun nước vì đĩa có thể rất nóng.", en: "Safety: take care when heating the water – the dish can get very hot." } },
        { vi: "Polystyrene = các mảng", en: "Polystyrene as plates", icon: "🧩", src: "6.3:11.3", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Sách hỏi: polystyrene, nguồn nhiệt và nước đại diện cho gì (mảng, nhiệt trong Trái Đất, lớp manti); nêu điểm mạnh, điểm yếu.",
                  en: "The book asks what the polystyrene, heat and water stand for (plates, the Earth's heat, the mantle) and the model's strengths and weaknesses." } }
      ] }
    ] },

    // ───────────── 6.4 Changes in the Earth ─────────────
    { id: "change", vi: "Biến đổi Trái Đất", en: "Changes in the Earth", icon: "🌋", sec: "6.4",
      note: { vi: "Các mảng luôn chuyển động nên Trái Đất luôn biến đổi: núi uốn nếp, núi lửa, động đất.",
              en: "The plates are always moving, so the Earth keeps changing: fold mountains, volcanoes, earthquakes." }, n: [
      { id: "pb", vi: "Ranh giới mảng", en: "Plate boundaries", icon: "🧷", src: "6.4:0", lead: { en: "happen at", vi: "xảy ra ở" },
        note: { vi: "Nơi các mảng gặp nhau là **ranh giới mảng (plate boundaries)**; **biến đổi địa chất (geological change)** xảy ra ở đó.",
                en: "Where plates meet are **plate boundaries**; **geological change** happens there because the plates are always moving." }, n: [
        { vi: "Hàng triệu năm", en: "Millions of years", icon: "🐢", src: "6.4:0.0", lead: { en: "change slowly in", vi: "đổi chậm trong" },
          note: { vi: "Có những biến đổi địa chất rất chậm – xảy ra trong hàng triệu năm.", en: "Some geological change is very slow – it takes millions of years." } },
        { vi: "Đột ngột, dữ dội", en: "Suddenly and violently", icon: "⚡", src: "6.4:0.1", lead: { en: "can also change", vi: "cũng có thể đổi" },
          note: { vi: "Có những biến đổi địa chất rất đột ngột và dữ dội.", en: "Some geological change is very sudden and violent." } },
        { id: "ring", vi: "Vành đai lửa Thái Bình Dương", en: "Pacific Ring of Fire", icon: "⭕", src: ["6.4:1", "6.4:1.0", "6.4:1.1"], lead: { en: "form the", vi: "tạo nên" },
          note: { vi: "Quanh rìa Thái Bình Dương có nhiều ranh giới mảng, nhiều núi lửa phun trào và động đất.",
                  en: "Around the edge of the Pacific there are many plate boundaries, with many volcanic eruptions and earthquakes." }, n: [
          { vi: "Núi lửa dọc ranh giới", en: "Volcanoes along the edges", icon: "🔺", src: "6.4:1.2", lead: { en: "is dotted with", vi: "dày đặc" },
            note: { vi: "Trên bản đồ, núi lửa (tam giác) nằm dày dọc ranh giới các mảng Thái Bình Dương, Á – Âu, Nazca, Nam Mỹ…",
                    en: "On the map, volcanoes (triangles) crowd along the edges of the Pacific, Eurasian, Nazca, South American… plates." } }
        ] }
      ] },
      { id: "kinds", vi: "Ba kiểu ranh giới", en: "Three kinds of boundary", icon: "🔀", src: ["6.4:2", "6.4:2.0", "6.4:2.1"], lead: { en: "depend on", vi: "tuỳ vào" },
        note: { vi: "Mảng xô vào nhau, tách xa nhau hoặc trượt qua nhau. Các mảng di chuyển theo nhiều cách khác nhau.",
                en: "Plates move together, move apart or slide past each other. Plates move in different ways." }, n: [
        { id: "tog", vi: "Hai mảng xô vào nhau", en: "Plates moving together", icon: "💥", src: "6.4:3", lead: { en: "can push", vi: "có thể đẩy" },
          note: { vi: "Khi hai mảng xô vào nhau, một mảng có thể trượt xuống dưới mảng kia.", en: "When plates move together, one plate can slide under the other." }, n: [
          { vi: "Sự hút chìm", en: "Subduction", icon: "⤵️", src: "6.4:3.1", lead: { en: "can cause", vi: "có thể gây" },
            note: { vi: "**Sự hút chìm (subduction)**: mảng dưới đại dương chìm xuống dưới mảng mang lục địa.",
                    en: "**Subduction**: the plate under the ocean sinks under the plate carrying a continent." } },
          { vi: "Đá vỏ thành manti", en: "Crust rock joining mantle", icon: "🔥", src: "6.4:3.0", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Đá của vỏ nóng chảy khi đi vào lớp manti và trở thành một phần của lớp manti.", en: "The crust's rock melts as it goes into the mantle and becomes part of it." } }
        ] },
        { id: "apart", vi: "Hai mảng tách xa nhau", en: "Plates moving apart", icon: "↔️", src: "6.4:4", lead: { en: "can pull", vi: "có thể kéo" },
          note: { vi: "Mảng tách xa nhau: vỏ nứt ra, **dung nham (lava)** phun lên, tạo thành **núi lửa (volcano)**.",
                  en: "Plates moving apart: the crust cracks, **lava** comes up and a **volcano** forms." }, n: [
          { vi: "Vỏ mỏng, nứt ra", en: "Thin crust cracking", icon: "💔", src: "6.4:4.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Các mảng trôi xa nhau, vỡ và nứt ra khi trở nên quá mỏng.", en: "As the plates drift apart they break and crack when they get too thin." } },
          { vi: "Dung nham thành vỏ mới", en: "Lava making new crust", icon: "🟧", src: "6.4:4.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Dung nham (đá lỏng) phun lên từ lớp manti và đông cứng lại, tạo vỏ mới với đá mới.",
                    en: "Lava (liquid rock) comes up from the mantle and hardens, making new crust with new rock." } },
          { vi: "Một núi lửa", en: "A volcano", icon: "🌋", src: "6.4:4.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
            note: { vi: "Điều này tạo ra một núi lửa.", en: "This makes a volcano." } }
        ] },
        { id: "slide", vi: "Hai mảng trượt qua nhau", en: "Plates sliding past", icon: "↕️", src: "6.4:5", lead: { en: "can slide", vi: "có thể trượt" },
          note: { vi: "Ma sát làm mảng dính lại, áp suất tích tụ rồi gây chuyển động dữ dội – **động đất (earthquake)**.",
                  en: "Friction makes the plates stick, pressure builds up and then causes a violent movement – an **earthquake**." }, n: [
          { vi: "Ma sát rất lớn", en: "Huge friction", icon: "🪵", src: "6.4:5.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Các mảng rất lớn và nặng nên giữa chúng có ma sát rất lớn.", en: "The plates are huge and heavy, so there is a lot of friction between them." } },
          { vi: "Mảng dính vào nhau", en: "Plates sticking", icon: "🧲", src: "6.4:5.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Qua nhiều năm, ma sát làm các mảng dính lại với nhau.", en: "Over many years, friction makes the plates stick together." } },
          { vi: "Áp suất bung ra", en: "Pressure released", icon: "📳", src: "6.4:5.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
            note: { vi: "Luôn có lực tác dụng nên áp suất tích tụ; cuối cùng gây chuyển động dữ dội – động đất.",
                    en: "Forces always act on the plates, so pressure builds; in the end it causes a violent movement – an earthquake." } }
        ] }
      ] },
      { id: "fold", vi: "Núi uốn nếp", en: "Fold mountains", icon: "⛰️", src: ["6.4:6", "6.4:6.0"], lead: { en: "build", vi: "dựng nên" },
        note: { vi: "Mảng xô vào nhau ép đá nhăn và uốn nếp lên: **núi uốn nếp (fold mountains)**, dưới biển hoặc trên đất liền.",
                en: "Plates pushing together crumple and fold rock upwards: **fold mountains**, under the ocean or on land." }, n: [
        { vi: "Lớp đá bị nén gấp", en: "Squashed rock layers", icon: "🪗", src: "6.4:6.3", lead: { en: "are made of", vi: "gồm" },
          note: { vi: "Sách hỏi giải thích: các lớp đá bị nén bởi chuyển động của các mảng nên bị đẩy thành nếp gấp.",
                  en: "The book asks you to explain: rock layers squashed by moving plates are pushed into folds." } },
        { vi: "Himalaya, Rocky", en: "Himalayas, Rockies", icon: "🏔️", src: "6.4:6.1", lead: { en: "include young", vi: "trẻ gồm" },
          note: { vi: "Núi uốn nếp trẻ nhất: 10–25 triệu năm tuổi, như Himalaya (châu Á) và Rocky (Bắc Mỹ).",
                  en: "The youngest fold mountains are 10–25 million years old, like the Himalayas (Asia) and the Rockies (North America)." } },
        { vi: "Dãy Ural", en: "The Urals", icon: "🗻", src: "6.4:6.2", lead: { en: "include old", vi: "già gồm" },
          note: { vi: "Núi uốn nếp già nhất hơn 200 triệu năm tuổi, như dãy Ural (Nga). Cả ba đều hình thành khi các mảng xô vào nhau.",
                  en: "The oldest are over 200 million years old, like the Urals (Russia). All three formed when plates pushed together." } }
      ] },
      { id: "volc", vi: "Núi lửa", en: "Volcanoes", icon: "🌋", src: "6.4:7", lead: { en: "make", vi: "tạo ra" },
        note: { vi: "**Núi lửa (volcano)** thường hình thành ở ranh giới mảng khi magma từ lớp manti đi lên qua vết nứt của vỏ.",
                en: "A **volcano** usually forms at a plate boundary when magma from the mantle rises through cracks in the crust." }, n: [
        { id: "magma", vi: "Magma", en: "Magma", icon: "🔴", src: "6.4:7.1", lead: { en: "are fed by", vi: "được cấp bởi" },
          note: { vi: "**Magma**: tên của đá lỏng khi còn ở dưới lòng đất.", en: "**Magma** is the name for liquid rock while it is underground." }, n: [
          { vi: "Dung nham và tro", en: "Lava and ash", icon: "🟠", src: "6.4:7.0", lead: { en: "≠", vi: "≠" },
            note: { vi: "Lên tới mặt đất, magma phun trào thành dòng **dung nham (lava)** và lớp tro: dung nham là đá lỏng trên mặt đất.",
                    en: "At the surface magma erupts as **lava** flows and ash: lava is liquid rock above the ground." } }
        ] },
        { vi: "Lớn hơn sau mỗi lần phun", en: "Bigger after each eruption", icon: "📈", src: "6.4:7.2", lead: { en: "grow", vi: "lớn lên" },
          note: { vi: "Dung nham và tro nguội đi, đông cứng thành đá mới – nên mỗi lần phun, núi lửa lại lớn hơn.",
                  en: "Lava and ash cool and harden into new rock – so a volcano gets bigger with each eruption." } },
        { id: "vparts", vi: "Các bộ phận núi lửa", en: "Parts of a volcano", icon: "🏷️", src: "6.4:7.3", lead: { en: "have", vi: "có" },
          note: { vi: "Sơ đồ ghi sáu bộ phận của núi lửa.", en: "The diagram labels six parts of a volcano." }, n: [
          { vi: "Đám mây tro", en: "Ash cloud", icon: "☁️", src: "6.4:7.3", lead: { en: "throw up an", vi: "phun lên" },
            note: { vi: "**Đám mây tro (ash cloud)** bốc lên trên miệng núi lửa.", en: "The **ash cloud** rises above the volcano." } },
          { vi: "Miệng núi lửa", en: "Crater", icon: "🕳️", src: "6.4:7.3", lead: { en: "open in a", vi: "mở ra ở" },
            note: { vi: "**Miệng núi lửa (crater)** ở đỉnh.", en: "The **crater** at the top." } },
          { vi: "Ống phun chính", en: "Main vent", icon: "⬆️", src: "6.4:7.3", lead: { en: "rise up a", vi: "dâng qua" },
            note: { vi: "**Ống phun chính (main vent)**: đường magma đi lên.", en: "The **main vent**: the way magma comes up." } },
          { vi: "Ống phun phụ", en: "Secondary vent", icon: "↗️", src: "6.4:7.3", lead: { en: "branch into a", vi: "rẽ ra" },
            note: { vi: "**Ống phun phụ (secondary vent)** rẽ nhánh từ ống chính.", en: "A **secondary vent** branches off the main vent." } },
          { vi: "Dòng dung nham", en: "Lava flow", icon: "🟧", src: "6.4:7.3", lead: { en: "pour out a", vi: "tuôn ra" },
            note: { vi: "**Dòng dung nham (lava flow)** chảy xuống sườn núi.", en: "A **lava flow** runs down the side." } },
          { vi: "Lớp tro và dung nham", en: "Ash and lava layers", icon: "🥞", src: "6.4:7.3", lead: { en: "are built of", vi: "được xây từ" },
            note: { vi: "Núi được xây từ các lớp tro và dung nham.", en: "The mountain is built of layers of ash and lava." } }
        ] },
        { id: "viol", vi: "Phun trào dữ dội", en: "Violent eruptions", icon: "💣", src: ["6.4:8", "6.4:8.0"], lead: { en: "can have", vi: "có thể có" },
          note: { vi: "Magma rất đặc, chứa khí hoà tan → áp suất tăng → phun trào dữ dội: khí và đá phụt lên qua miệng núi lửa.",
                  en: "Very thick magma with dissolved gas → pressure builds → a violent eruption: gas and rock shoot out of the crater." }, n: [
          { vi: "Lở tuyết, động đất, sóng thần", en: "Avalanches, quakes, tsunamis", icon: "🌊", src: "6.4:8.1", lead: { en: "can trigger", vi: "có thể gây" },
            note: { vi: "Phun trào dữ dội có thể gây lở tuyết, động đất – và sóng thần nếu núi lửa gần biển.",
                    en: "Violent eruptions can cause avalanches, earthquakes – and tsunamis if the volcano is near the sea." } },
          { vi: "Anak Krakatau", en: "Anak Krakatau", icon: "🇮🇩", src: "6.4:8.2", lead: { en: "struck at", vi: "xảy ra ở" },
            note: { vi: "Vụ phun trào ở Anak Krakatau (Indonesia) thổi bay một phần núi xuống biển, gây sóng thần.",
                    en: "An eruption of Anak Krakatau (Indonesia) blew part of the mountain into the sea, causing a tsunami." } }
        ] },
        { id: "status", vi: "Từ hoạt động tới đã tắt", en: "From active to extinct", icon: "💤", src: "6.4:9", lead: { en: "are rated", vi: "được xếp" },
          note: { vi: "Núi lửa có thể đang hoạt động, không hoạt động hay ngủ, hoặc đã tắt.", en: "Volcanoes can be active, inactive or dormant, or extinct." }, n: [
          { vi: "Đang hoạt động", en: "Active", icon: "🔥", src: "6.4:9.0", lead: { en: "runs from", vi: "bắt đầu từ" },
            note: { vi: "Núi lửa **đang hoạt động (active)** có thể phun trào bất cứ lúc nào.", en: "An **active** volcano could erupt at any time." } },
          { vi: "Không hoạt động, ngủ", en: "Inactive or dormant", icon: "😴", src: "6.4:9.1", lead: { en: "→ through", vi: "→ qua" },
            note: { vi: "Núi lửa **không hoạt động (inactive)** hay **ngủ (dormant)**: đã rất lâu không phun trào.",
                    en: "An **inactive** or **dormant** volcano has not erupted for a very long time." } },
          { vi: "Đã tắt", en: "Extinct", icon: "🪦", src: "6.4:9.2", lead: { en: "→ to", vi: "→ tới" },
            note: { vi: "Núi lửa **đã tắt (extinct)** sẽ không phun trào nữa.", en: "An **extinct** volcano will not erupt again." } }
        ] }
      ] },
      { id: "quake", vi: "Động đất", en: "Earthquakes", icon: "📳", src: ["6.4:10", "6.4:10.0"], lead: { en: "can be", vi: "có thể là" },
        note: { vi: "**Động đất (earthquake)**: có trận phá hỏng đường sá, nhà cửa; có trận nhẹ đến mức chỉ máy đo mới ghi nhận.",
                en: "**Earthquakes**: some wreck roads and buildings; some are so slight only scientific instruments record them." }, n: [
        { id: "mag", vi: "Độ lớn", en: "Magnitude", icon: "📊", src: ["6.4:10.1", "6.4:10.3"], lead: { en: "are sized by", vi: "đo bằng" },
          note: { vi: "**Độ lớn (magnitude)**: từ mô tả độ mạnh của động đất.", en: "**Magnitude** is the word for how strong an earthquake is." }, n: [
          { vi: "Kích thước đứt gãy", en: "Size of the faults", icon: "⚡", src: "6.4:10.1", lead: { en: "depends on", vi: "tuỳ vào" },
            note: { vi: "Độ lớn phụ thuộc kích thước các **đứt gãy (faults)** ở ranh giới mảng.", en: "Magnitude depends on the size of the **faults** at the plate boundary." } },
          { vi: "Đá dịch chuyển bao xa", en: "How far the rock moves", icon: "📏", src: "6.4:10.2", lead: { en: "and on", vi: "và vào" },
            note: { vi: "…và đá dịch chuyển bao xa: trận lớn nhất, đá dịch hàng chục mét chỉ trong vài giây.",
                    en: "…and how far the rock moves: in the biggest earthquakes rock can move tens of metres in a few seconds." } }
        ] }
      ] },
      { id: "cmod", vi: "Mô hình mảng gặp nhau", en: "Models of plates meeting", icon: "🍫", src: "6.4:11", lead: { en: "are modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Dùng vải, giấy, đất nặn và thanh sô-cô-la để mô hình hoá chỗ các mảng gặp nhau.",
                en: "Use cloth, paper, modelling clay and chocolate bars to model where tectonic plates meet." }, n: [
        { vi: "A: vải, B: giấy", en: "A: cloth, B: paper", icon: "📄", src: "6.4:11.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "A: đẩy hai tay trên tấm vải vào nhau. B: đẩy hai tờ giấy vào nhau – một tờ có trượt lên tờ kia hay tạo núi không?",
                  en: "A: push two hands together on a cloth. B: push two sheets of paper together – does one slide over the other, or make mountains?" } },
        { vi: "C: đất nặn, D: sô-cô-la", en: "C: clay, D: chocolate", icon: "🍫", src: "6.4:11.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "C: đẩy hai miếng đất nặn phẳng vào nhau. D: đẩy hai thanh sô-cô-la nhân mềm vào nhau. Chuyện gì xảy ra?",
                  en: "C: push two flat pieces of modelling clay together. D: push two soft-centred chocolate bars together. What happens?" } }
      ] }
    ] },

    // ───────────── 6.5 Solar and lunar eclipses ─────────────
    { id: "ecl", vi: "Nhật thực, nguyệt thực", en: "Solar and lunar eclipses", icon: "🌘", sec: "6.5",
      note: { vi: "Thực xảy ra khi Mặt Trời, Trái Đất và Mặt Trăng thẳng hàng và một thiên thể chặn ánh sáng.",
              en: "An eclipse happens when the Sun, Earth and Moon line up and one of them blocks the light." }, n: [
      { id: "shadow", vi: "Bóng tối", en: "Shadows", icon: "🌑", src: "6.5:1", lead: { en: "start with", vi: "bắt đầu từ" },
        note: { vi: "Khi một vật không trong suốt đi qua trước nguồn sáng, một **bóng tối (shadow)** được tạo thành.",
                en: "When an opaque object passes in front of a light source, a **shadow** forms." }, n: [
        { id: "opq", vi: "Vật không trong suốt", en: "An opaque object", icon: "✈️", src: ["6.5:0", "6.5:0.0"], lead: { en: "are cast by", vi: "do … tạo ra" },
          note: { vi: "Vật **không trong suốt (opaque)** không cho ánh sáng đi qua, ví dụ máy bay bằng kim loại.",
                  en: "An **opaque** object does not let light through – for example a metal aeroplane." } },
        { vi: "Tia sáng đi thẳng", en: "Light in straight rays", icon: "➡️", src: ["6.5:2", "6.5:2.0"], lead: { en: "form because of", vi: "hình thành do" },
          note: { vi: "Ánh sáng đi thẳng thành **tia sáng (rays)**; tia tới máy bay bị chặn, không tới được mặt đất phía sau.",
                  en: "Light travels in straight lines called **rays**; rays hitting the plane are blocked and cannot reach the ground behind." } },
        { vi: "Tối hơn cỏ được chiếu", en: "Darker than sunlit grass", icon: "🌿", src: ["6.5:1.0", "6.5:1.1"], lead: { en: "look", vi: "trông" },
          note: { vi: "Bóng máy bay tối vì ánh sáng bị chặn; cỏ xung quanh sáng hơn vì ánh sáng Mặt Trời chiếu tới.",
                  en: "The plane's shadow looks dark because sunlight is blocked; the grass around is brighter because sunlight reaches it." } },
        { vi: "Tối rồi sáng lại", en: "Dark, then light again", icon: "🌤️", src: "6.5:2.1", lead: { en: "make it go", vi: "làm trời" },
          note: { vi: "Đứng trên cỏ khi bóng máy bay đi qua: trời như tối lại; bóng đi rồi, trời sáng trở lại.",
                  en: "Stand on the grass as the plane's shadow passes: it seems to get dark, then light again when it has gone." } }
      ] },
      { id: "solar", vi: "Nhật thực", en: "Solar eclipse", icon: "☀️", src: "6.5:3", lead: { en: "can be a", vi: "có thể là" },
        note: { vi: "**Nhật thực (solar eclipse)** xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất.",
                en: "A **solar eclipse** happens when the Moon comes between the Sun and the Earth." }, n: [
        { vi: "Mặt Trăng chặn tia sáng", en: "The Moon blocking rays", icon: "🌑", src: "6.5:3.0", lead: { en: "happens by", vi: "xảy ra do" },
          note: { vi: "Mặt Trăng làm bằng đá nên không trong suốt; nó chặn các tia sáng từ Mặt Trời.",
                  en: "The Moon is made of rock, so it is opaque; it blocks the rays of light from the Sun." } },
        { vi: "Bóng Mặt Trăng trên Trái Đất", en: "Moon's shadow on the Earth", icon: "🌍", src: ["6.5:3.1", "6.5:3.2"], lead: { en: "casts the", vi: "in" },
          note: { vi: "Bóng Mặt Trăng in lên Trái Đất; ảnh từ vũ trụ: người ở vùng tối thấy nhật thực.",
                  en: "The Moon's shadow falls on the Earth; a photo from space shows it – people in the dark patch see the eclipse." } },
        { vi: "Toàn phần hay một phần", en: "Total or partial", icon: "🌗", src: "6.5:4", lead: { en: "can look", vi: "có thể là" },
          note: { vi: "Giữa bóng Mặt Trăng: nhật thực **toàn phần (total)**; xa giữa bóng: nhật thực **một phần (partial)**.",
                  en: "In the middle of the Moon's shadow: a **total** eclipse; away from the middle: a **partial** eclipse." }, n: [
          { vi: "Giữa bóng: che hết", en: "Middle: Sun fully hidden", icon: "⚫", src: "6.5:4.0", lead: { en: "is total in", vi: "toàn phần ở" },
            note: { vi: "Ở giữa bóng, mọi tia sáng từ Mặt Trời đều bị chặn: Mặt Trời bị che hết.", en: "In the middle of the shadow all the Sun's rays are blocked: the Sun is completely covered." } },
          { vi: "Xa giữa bóng: che một phần", en: "Further out: partly hidden", icon: "🌘", src: "6.5:4.1", lead: { en: "is partial in", vi: "một phần ở" },
            note: { vi: "Xa giữa bóng, một số tia sáng vẫn tới Trái Đất: Mặt Trời chỉ bị che một phần.", en: "Away from the middle some rays still reach the Earth: the Sun is only partly covered." } },
          { vi: "Lưỡi liềm, che hết, lộ lại", en: "Crescent, gone, back", icon: "📸", src: "6.5:4.2", lead: { en: "is captured as", vi: "được chụp là" },
            note: { vi: "Ảnh chụp liên tiếp: Mặt Trời bị che dần thành lưỡi liềm, bị che hết, rồi lộ ra lại.",
                    en: "A series of photos: the Sun is covered bit by bit to a crescent, completely hidden, then uncovered again." } }
        ] },
        { id: "safe", vi: "Không nhìn thẳng Mặt Trời", en: "Never look at the Sun", icon: "🕶️", src: ["6.5:5", "6.5:5.0"], lead: { en: "warns", vi: "nhắc" },
          note: { vi: "Không bao giờ nhìn thẳng vào Mặt Trời, kể cả khi có nhật thực: ánh sáng rất mạnh, có thể hỏng mắt vĩnh viễn.",
                  en: "Never look straight at the Sun, even during an eclipse: the light is so strong it can damage your eyes forever." } },
        { vi: "Chỉ vào ban ngày", en: "Only in the daytime", icon: "🌞", src: "6.5:5.1", lead: { en: "is seen", vi: "chỉ thấy" },
          note: { vi: "Sách hỏi vì sao nhật thực chỉ thấy ban ngày: Mặt Trời phải đang ở trên bầu trời.",
                  en: "The book asks why a solar eclipse is only seen in the daytime: the Sun must be in the sky." } }
      ] },
      { id: "lunar", vi: "Nguyệt thực", en: "Lunar eclipse", icon: "🌕", src: ["6.5:6", "6.5:6.0"], lead: { en: "or a", vi: "hoặc là" },
        note: { vi: "**Nguyệt thực (lunar eclipse)**: Trái Đất đi vào giữa Mặt Trời và Mặt Trăng; bóng Trái Đất in lên Mặt Trăng.",
                en: "A **lunar eclipse**: the Earth comes between the Sun and the Moon; the Earth's shadow falls on the Moon." }, n: [
        { vi: "Toàn phần hay một phần", en: "Total or partial", icon: "🌗", src: "6.5:6.1", lead: { en: "can be", vi: "có thể" },
          note: { vi: "Mặt Trăng ở giữa vùng bóng: nguyệt thực toàn phần; ở rìa vùng bóng: nguyệt thực một phần.",
                  en: "Moon in the middle of the shadow: a total lunar eclipse; at the edge: a partial one." } },
        { vi: "Bóng lướt qua Mặt Trăng", en: "Shadow crossing the Moon", icon: "📸", src: "6.5:6.2", lead: { en: "shows as", vi: "hiện thành" },
          note: { vi: "Ba ảnh chụp liên tiếp cho thấy bóng Trái Đất lướt qua Mặt Trăng.", en: "Three photos in a row show the Earth's shadow moving across the Moon." } }
      ] },
      { id: "orbit", vi: "Quỹ đạo nghiêng", en: "A tilted orbit", icon: "📐", src: ["6.5:7", "6.5:7.1"], lead: { en: "are rare due to", vi: "hiếm vì" },
        note: { vi: "Quỹ đạo Mặt Trăng hơi nghiêng, không cùng mặt phẳng với quỹ đạo Trái Đất quanh Mặt Trời.",
                en: "The Moon's orbit is tilted slightly, not in the same plane as the Earth's orbit round the Sun." }, n: [
        { vi: "Khoảng một tháng", en: "About a month", icon: "📅", src: "6.5:7.0", lead: { en: "lasts", vi: "kéo dài" },
          note: { vi: "Mặt Trăng quay quanh Trái Đất khoảng một tháng, nên ta tưởng tháng nào cũng có thực.",
                  en: "The Moon goes round the Earth in about a month, so you might expect eclipses every month." } },
        { vi: "Ba thiên thể thẳng hàng", en: "Sun, Earth, Moon in line", icon: "📏", src: "6.5:7.2", lead: { en: "seldom gives", vi: "ít khi cho" },
          note: { vi: "Chỉ khi Mặt Trời, Trái Đất và Mặt Trăng nằm trên một đường thẳng mới có thực.", en: "Eclipses only happen when the Sun, Earth and Moon are in a straight line." } }
      ] },
      { id: "lamp", vi: "Mô hình đèn và bóng", en: "Lamp and balls model", icon: "💡", src: ["6.5:8", "6.5:8.2", "6.5:9"], lead: { en: "are modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Đèn = Mặt Trời, bóng đá = Trái Đất, bóng tennis = Mặt Trăng; làm ở chỗ tối, tắt đèn, đóng rèm.",
                en: "Lamp = Sun, football = Earth, tennis ball = Moon; work somewhere dark with lights off and curtains closed." }, n: [
        { vi: "Đèn nóng: đừng chạm", en: "Hot lamp: do not touch", icon: "🔥", src: "6.5:8.1", lead: { en: "warns", vi: "nhắc" },
          note: { vi: "An toàn: không chạm vào đèn vì đèn sẽ nóng.", en: "Safety: do not touch the lamp – it gets hot." } },
        { vi: "Bóng đá trên cốc", en: "Football on a cup", icon: "⚽", src: "6.5:9.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Dán dây vào bóng tennis; đặt bóng đá lên cốc để nâng lên và không lăn.", en: "Tape string to the tennis ball; rest the football on a cup to lift it and stop it rolling." } },
        { vi: "Ngày một nửa, đêm nửa kia", en: "Day on one side, night", icon: "🌓", src: "6.5:9.1", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Đặt đèn cách bóng đá khoảng 50 cm, bật đèn: phía được chiếu là ngày, phía tối là đêm.",
                  en: "Put the lamp about 50 cm from the football and switch on: the lit side is day, the dark side is night." } },
        { vi: "Bóng tennis ở giữa", en: "Tennis ball in between", icon: "🎾", src: "6.5:9.2", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "Đưa bóng tennis vào giữa đèn và bóng đá: bóng của nó in lên bóng đá – nhật thực (toàn phần ở giữa, một phần ở rìa).",
                  en: "Hang the tennis ball between lamp and football: its shadow falls on the football – a solar eclipse (total in the middle, partial at the edge)." } },
        { vi: "Bóng tennis ở phía sau", en: "Tennis ball behind", icon: "🌕", src: "6.5:9.3", lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Chuyển bóng tennis ra sau bóng đá, vào trong bóng của bóng đá: nguyệt thực.", en: "Move the tennis ball behind the football, into its shadow: a lunar eclipse." } }
      ] },
      { id: "pred", vi: "Dự đoán thực", en: "Eclipse predictions", icon: "🔭", src: "6.5:10.0", lead: { en: "are foretold in", vi: "được báo trước" },
        note: { vi: "Dự đoán sớm nhất được biết về thời điểm xảy ra thực.", en: "The earliest known predictions of when eclipses happen." }, n: [
        { vi: "Nhà thiên văn 3000 năm trước", en: "Astronomers 3000 years ago", icon: "🏺", src: "6.5:10", lead: { en: "began with", vi: "bắt đầu từ" },
          note: { vi: "Các nhà thiên văn Trung Đông khoảng 3000 năm trước đã dự đoán được nhật thực.",
                  en: "Astronomers in the Middle East about 3000 years ago predicted solar eclipses." }, n: [
          { vi: "Lặp lại sau 223 tháng", en: "Repeats every 223 months", icon: "🔁", src: "6.5:10.1", lead: { en: "spotted", vi: "nhận ra" },
            note: { vi: "Nhật thực lặp lại sau mỗi 223 tháng âm lịch; một tháng âm lịch là 29,5 ngày: 223 × 29,5 = 6578,5 ngày.",
                    en: "Solar eclipses repeat every 223 lunar months; a lunar month is 29.5 days: 223 × 29.5 = 6578.5 days." } }
        ] },
        { vi: "Nhà khoa học ngày nay", en: "Scientists today", icon: "💻", src: "6.5:11", lead: { en: "→ now by", vi: "→ nay do" },
          note: { vi: "Ngày nay nhà khoa học tính được thực trong tương lai và cả trong quá khứ.", en: "Today scientists can work out eclipses in the future and in the past." }, n: [
          { vi: "Tới ngày 17/4/3009", en: "Up to 17 April 3009", icon: "📆", src: "6.5:11.0", lead: { en: "reach", vi: "tính tới" },
            note: { vi: "Họ cho rằng dự đoán chính xác đến ngày 17/4/3009; càng xa trong tương lai, dự đoán càng kém chính xác.",
                    en: "They think their predictions are accurate up to 17 April 3009; the further ahead, the less accurate a prediction is." } },
          { vi: "Trận chiến năm 585 TCN", en: "A battle in 585 BCE", icon: "⚔️", src: "6.5:11.1", lead: { en: "dated", vi: "xác định ngày" },
            note: { vi: "Người xưa ghi có nhật thực trong một trận chiến ở Hy Lạp; nhà khoa học tính ra ngày 28/5/585 TCN.",
                    en: "People recorded an eclipse during a battle in Greece; scientists worked out the date: 28 May 585 BCE." } }
        ] }
      ] }
    ] }
  ] },
  links: [
    { a: "echo", b: "wave", vi: "phản xạ của", en: "reflection of" },
    { a: "ship", b: "med", vi: "dùng nước làm", en: "uses water as" },
    { a: "loc", b: "bat", vi: "mô phỏng", en: "models" },
    { a: "calc", b: "spd", vi: "dùng tốc độ như", en: "uses a speed, like" },
    { a: "crust", b: "plates", vi: "gồm các", en: "is made of" },
    { a: "weg", b: "plates", vi: "giải thích bởi", en: "explained by" },
    { a: "plates", b: "pb", vi: "gặp nhau ở", en: "meet at" },
    { a: "tog", b: "mantle", vi: "đá chìm vào", en: "sinks rock into" },
    { a: "tog", b: "fold", vi: "tạo ra", en: "makes" },
    { a: "apart", b: "volc", vi: "tạo ra", en: "makes" },
    { a: "slide", b: "quake", vi: "gây ra", en: "causes" },
    { a: "mantle", b: "magma", vi: "đẩy lên", en: "sends up" },
    { a: "opq", b: "solar", vi: "Mặt Trăng là một", en: "the Moon is one in" },
    { a: "solar", b: "lunar", vi: "≠", en: "≠" }
  ]
});
