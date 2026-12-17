// 🧠 Concept map — Unit 3 Forces and energy (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 3, full: true,
  // Only pure class activities (discussion openers, equipment lists, sorting/display tasks, self-assessment)
  // or lists of the book's own practice questions
  skip: [
    "3.1:0.0", "3.1:9.3", "3.1:10", "3.1:11.0", "3.1:11.4",
    "3.2:0.0", "3.2:7.3", "3.2:8.0", "3.2:8.2", "3.2:9.0", "3.2:10.2",
    "3.3:0.0", "3.3:7.3", "3.3:8", "3.3:9.0", "3.3:10.2",
    "3.4:0.0", "3.4:6.4", "3.4:7", "3.4:8.0", "3.4:9.3",
    "3.5:0.0", "3.5:8.2", "3.5:9.0", "3.5:10.1", "3.5:10.2",
    "3.6:0.0", "3.6:8.3", "3.6:9.0", "3.6:10.0", "3.6:10.2",
    "3.7:0.0", "3.7:6.3", "3.7:7", "3.7:8.0", "3.7:8.3", "3.7:9.2"
  ],
  // 🖼️ boxes shown beside the book figure of their idea (data/books8/figs). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    still: { fig: "3.1:1", steps: [1, 2, 2, 3] }, start: { fig: "3.1:4", steps: [0] }, para: { fig: "3.1:5", steps: [4] },
    sum4: { fig: "3.1:9", wide: true },
    spdf: { fig: "3.2:3", steps: [3, null] }, tri: { fig: "3.2:5", steps: [1, 2] }, kmh: { fig: "3.2:6", steps: [2] }, typ: { fig: "3.2:8", wide: true },
    trip: { fig: "3.3:2", steps: [1, 2, 3, 4] }, calcgr: { fig: "3.3:7", steps: [4] },
    mom: { fig: "3.4:3", steps: [3, 2, null, null] }, momex: { fig: "3.4:5", steps: [2, 4] }, seesaw: { fig: "3.4:6", steps: [2, 3] },
    pr: { fig: "3.5:1", steps: [null, 1] }, presex: { fig: "3.5:7", steps: [1, 3] }, fpa: { fig: "3.5:8", steps: [2] },
    ps: { extra: [{ type: "venn", icon: "⚖️", en: "Large area or small area?", vi: "Diện tích lớn hay diện tích nhỏ?", fig: "3.5:1",
      a: { en: "Large area: less pressure", vi: "Diện tích lớn: áp suất nhỏ" }, both: { en: "Both: pressure = force ÷ area", vi: "Cả hai: áp suất = lực : diện tích" },
      b: { en: "Small area: more pressure", vi: "Diện tích nhỏ: áp suất lớn" },
      onlyA: "large", shared: "preq", onlyB: "small",
      none: { en: "Nothing here", vi: "Không có gì ở đây" },
      take: ["large", "small"] }] },
    depth: { fig: "3.6:1", steps: [2] }, coll: { fig: "3.6:3", steps: [1, 3, null] }, atm: { fig: "3.6:6", steps: [0, 2, 1, null] },
    flasks: { fig: "3.7:2", steps: [0, 2, 3] }, dliq: { fig: "3.7:5" }, dspeed: { fig: "3.7:6", steps: [2, 1] }
  },
  root: { vi: "Lực và năng lượng", en: "Forces and energy", icon: "⚙️",
    note: { vi: "Lực làm vật bắt đầu chuyển động, dừng lại, đổi hướng, quay hoặc ép lên bề mặt; các hạt chuyển động tạo ra áp suất và sự khuếch tán.",
            en: "Forces start, stop, turn and steer objects, and press on surfaces; moving particles cause pressure and diffusion." },
    n: [
    // ───────────── 3.1 Forces and motion ─────────────
    { id: "fm", vi: "Lực và chuyển động", en: "Forces and motion", icon: "🏃", sec: "3.1",
      note: { vi: "Lực cân bằng không làm thay đổi chuyển động; lực không cân bằng làm vật nhanh lên, chậm lại hoặc đổi hướng.",
              en: "Balanced forces cause no change in movement; unbalanced forces make an object speed up, slow down or change direction." }, n: [
      { id: "still", vi: "Lực lên vật đứng yên", en: "Forces on a still object", icon: "🪨", src: ["3.1:0", "3.1:0.1"], lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "Vật không chuyển động vẫn có thể chịu **lực (forces)** – đẩy, kéo hoặc xoắn. Nghĩ rằng vật đứng yên thì không có lực là sai.",
                en: "An object that is not moving can still have **forces** acting on it – pushes, pulls or twists. 'No movement means no forces' is wrong." }, n: [
        { id: "wt", vi: "Trọng lượng", en: "Weight", icon: "⬇️", src: ["3.1:1", "3.1:1.0"], lead: { en: "is pulled by", vi: "bị kéo bởi" },
          note: { vi: "Lực hấp dẫn kéo hòn đá về phía tâm Trái Đất; lực này là **trọng lượng (weight)** của nó.",
                  en: "Gravity pulls the rock towards the centre of the Earth; this force is its **weight**." } },
        { vi: "Lực đỡ (lực tiếp xúc)", en: "Contact force", icon: "⬆️", src: "3.1:1.1", lead: { en: "is pushed up by", vi: "được đẩy lên bởi" },
          note: { vi: "Mặt đất đẩy hòn đá lên – đó là **lực tiếp xúc (contact force)**, nên hòn đá không rơi về tâm Trái Đất.",
                  en: "The ground pushes up on the rock – the **contact force** – so the rock does not move towards the centre of the Earth." } },
        { id: "bal", vi: "Lực cân bằng", en: "Balanced forces", icon: "⚖️", src: ["3.1:1.2", "3.1:9.0"], lead: { en: "so they are", vi: "nên chúng là" },
          note: { vi: "Hai lực **cân bằng (balanced)**: bằng nhau về độ lớn và **ngược (opposite)** **hướng (direction)**. Lực cân bằng không làm thay đổi chuyển động.",
                  en: "Two forces are **balanced** when they are equal in size and **opposite** in **direction**. Balanced forces cause no change in movement." } },
        { vi: "Gió và ma sát", en: "Wind and friction", icon: "🌬️", src: ["3.1:2", "3.1:2.0", "3.1:2.1"], lead: { en: "can also feel", vi: "còn có thể chịu" },
          note: { vi: "Có thể có hơn hai lực: gió đẩy hòn đá sang ngang, nhưng ma sát giữa đá và mặt đất cân bằng lực đẩy đó, nên đá không trượt.",
                  en: "There can be more than two forces: the wind pushes the rock sideways, but friction between the rock and the ground balances it, so it does not slide." } }
      ] },
      { vi: "Sơ đồ lực", en: "Force diagrams", icon: "➡️", src: ["3.1:3", "3.1:3.0"], lead: { en: "are drawn in", vi: "được vẽ bằng" },
        note: { vi: "Trong sơ đồ lực, mỗi mũi tên cho biết độ lớn và hướng của một lực.",
                en: "In a force diagram each arrow shows the size and the direction of one force." }, n: [
        { vi: "Độ dài mũi tên", en: "Arrow length", icon: "📏", src: "3.1:3.1", lead: { en: "show size by", vi: "cho độ lớn qua" },
          note: { vi: "Mũi tên càng dài thì lực càng lớn.", en: "The longer the arrow, the bigger the force." } },
        { vi: "Vẽ lực cân bằng", en: "Drawing balanced forces", icon: "↔️", src: "3.1:3.2", lead: { en: "have a rule for", vi: "có quy tắc khi" },
          note: { vi: "Vẽ hai mũi tên dài bằng nhau và chỉ theo hai hướng ngược nhau.",
                  en: "Make the two arrows the same length and point them in opposite directions." } }
      ] },
      { id: "unb", vi: "Lực không cân bằng", en: "Unbalanced forces", icon: "💥", src: ["3.1:9", "3.1:9.1"], lead: { en: "can become", vi: "có thể trở thành" },
        note: { vi: "Lực **không cân bằng (unbalanced)**: không bằng nhau về độ lớn và/hoặc không ngược hướng. Chúng làm thay đổi chuyển động.",
                en: "Forces are **unbalanced** when they are not equal in size and/or not opposite in direction. They change the movement." }, n: [
        { id: "start", vi: "Bắt đầu chuyển động", en: "Starting to move", icon: "🚜", src: ["3.1:4", "3.1:4.0", "3.1:4.1"], lead: { en: "make a rock", vi: "làm hòn đá" },
          note: { vi: "Một chiếc xe lớn đẩy mạnh hơn ma sát: các lực theo phương ngang không cân bằng, đá bắt đầu chuyển động theo hướng của lực lớn hơn.",
                  en: "A large vehicle pushes harder than friction: the sideways forces are unbalanced and the rock starts to move in the direction of the larger force." }, n: [
          { vi: "Lên – xuống vẫn cân bằng", en: "Up and down still balanced", icon: "↕️", src: "3.1:4.2", lead: { en: "while", vi: "trong khi" },
            note: { vi: "Hòn đá không bay lên hay lún xuống vì các lực theo phương thẳng đứng vẫn cân bằng.",
                    en: "The rock does not move up or down because the up and down forces are still balanced." } }
        ] },
        { id: "para", vi: "Chậm lại: cái dù", en: "Slowing down: parachute", icon: "🪂", src: ["3.1:5", "3.1:5.0", "3.1:5.1", "3.1:5.2"], lead: { en: "make objects", vi: "làm vật" },
          note: { vi: "Khi dù bung ra, sức cản không khí lớn hơn trọng lượng; lực không cân bằng này làm vật **chậm lại (slow down)**.",
                  en: "When the parachute opens, air resistance is larger than the weight; this unbalanced force makes the object **slow down**." }, n: [
          { id: "termv", vi: "Rơi với tốc độ không đổi", en: "Falling at constant speed", icon: "🎈", src: ["3.1:6", "3.1:6.0", "3.1:6.1"], lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Vật chậm dần thì sức cản không khí giảm dần. Khi sức cản bằng trọng lượng, các lực cân bằng lại và vật rơi với tốc độ không đổi.",
                    en: "As the object slows, air resistance decreases. When it equals the weight, the forces are balanced again and the object falls at a constant speed." } }
        ] },
        { vi: "Đổi hướng: quả bóng", en: "Changing direction: a ball", icon: "🎾", src: ["3.1:7", "3.1:7.0", "3.1:7.1"], lead: { en: "make a ball", vi: "làm quả bóng" },
          note: { vi: "Bóng tennis đẩy vào vợt; lực đánh của vợt phải lớn hơn lực của bóng thì bóng mới **đổi hướng (change direction)** bay ngược lại.",
                  en: "The tennis ball pushes on the racket; the hitting force must be larger than the ball's force to make the ball **change direction** and fly back." } },
        { vi: "Chuyển động tròn", en: "Moving in a circle", icon: "🪐", src: ["3.1:8", "3.1:8.0", "3.1:8.1", "3.1:8.2"], lead: { en: "keep a planet", vi: "giữ hành tinh" },
          note: { vi: "Đi theo vòng tròn thì hướng luôn thay đổi, nên cần một lực không cân bằng liên tục – như lực hấp dẫn của Mặt Trời luôn hướng về Mặt Trời.",
                  en: "In a circle the direction is always changing, so a constant unbalanced force is needed – like the Sun's gravity, always towards the Sun." } }
      ] },
      { id: "sum4", vi: "Bảng tóm tắt bốn trường hợp", en: "The four-case summary", icon: "📋", src: "3.1:9.2", lead: { en: "is summed up in", vi: "được tóm trong" },
        note: { vi: "Bằng + ngược hướng → không đổi. Bằng + không ngược → đổi hướng. Không bằng + ngược → nhanh lên/chậm lại. Không bằng + không ngược → đổi cả tốc độ và hướng.",
                en: "Equal + opposite → no change. Equal + not opposite → direction changes. Not equal + opposite → speeds up or slows down. Not equal + not opposite → both change." } },
      { vi: "Thí nghiệm hai lực kế", en: "Two-forcemeter test", icon: "🧪", src: ["3.1:11", "3.1:11.1"], lead: { en: "are tested with", vi: "được thử bằng" },
        note: { vi: "Hai lực kế nối bằng sợi dây; dán băng màu lên dây và một mẩu trên bàn thẳng hàng để thấy dây có dịch chuyển không.",
                en: "Two forcemeters joined by a string; coloured tape on the string lines up with tape on the desk, so you can see if the string moves." }, n: [
        { vi: "Kéo bằng nhau", en: "Equal pulls", icon: "🤝", src: "3.1:11.2", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Mỗi người kéo căng dây với lực bằng nhau (ví dụ 4 N), rồi cả hai cùng tăng lực (ví dụ 8 N).",
                  en: "Each person pulls the string tight with an equal force (for example 4 N), then both increase it (for example 8 N)." } },
        { vi: "Kéo lệch nhau", en: "Unequal pulls", icon: "↪️", src: "3.1:11.3", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Một người giảm lực 1 N, rồi làm chênh lệch lớn hơn (2 N hoặc 3 N), vừa làm vừa quan sát sợi dây.",
                  en: "One person lowers the force by 1 N, then makes the difference bigger (2 N or 3 N), while watching the string." } }
      ] }
    ] },
    // ───────────── 3.2 Speed ─────────────
    { id: "spd", vi: "Tốc độ", en: "Speed", icon: "⏱️", sec: "3.2",
      note: { vi: "**Tốc độ (speed)** cho biết vật đi được bao xa trong mỗi giây.", en: "**Speed** tells you how far an object travels in each second." }, n: [
      { vi: "Nhiều đơn vị tốc độ", en: "Many units of speed", icon: "🚢", src: ["3.2:0", "3.2:0.1"], lead: { en: "has", vi: "có" },
        note: { vi: "Tàu thủy dùng hải lý/giờ (knot), máy bay dùng số Mach, đường bộ dùng km/h hoặc dặm/giờ – mỗi nơi, mỗi thứ một kiểu.",
                en: "Ships use knots, aeroplanes use Mach numbers, roads use kilometres or miles per hour – different places and things use different units." } },
      { id: "ms", vi: "Mét trên giây (m/s)", en: "Metres per second (m/s)", icon: "📐", src: ["3.2:1", "3.2:1.0", "3.2:1.1"], lead: { en: "is measured in", vi: "được đo bằng" },
        note: { vi: "Để khỏi nhầm, nhà khoa học dùng đơn vị chuẩn – giống nhau ở mọi nước: **mét trên giây (metres per second)**, viết **m/s**.",
                en: "To avoid confusion scientists use a standard unit, the same in all countries: **metres per second**, written **m/s**." }, n: [
        { vi: "«Trên» = trong mỗi", en: "'Per' = in each", icon: "🔁", src: ["3.2:2", "3.2:2.0", "3.2:2.1"], lead: { en: "means", vi: "có nghĩa" },
          note: { vi: "**Trên (per)** nghĩa là «trong mỗi»: m/s là số **mét (metres)** đi được trong mỗi **giây (second)**.",
                  en: "**Per** means 'in each': m/s is the number of **metres** travelled in each **second**." }, n: [
          { vi: "Ngựa chạy 15 m/s", en: "A horse at 15 m/s", icon: "🐎", src: "3.2:2.2", lead: { en: "is shown by", vi: "thấy qua" },
            note: { vi: "Con ngựa chạy 15 m/s đi được 15 m trong mỗi giây.", en: "A horse running at 15 m/s covers 15 m in each second." } }
        ] }
      ] },
      { id: "spdf", vi: "Công thức tốc độ", en: "The speed equation", icon: "🧮", src: ["3.2:3", "3.2:3.0", "3.2:3.1", "3.2:3.3"], lead: { en: "is found by", vi: "được tìm bằng" },
        note: { vi: "Muốn **tính (calculate)** tốc độ, tìm số mét đi được trong mỗi giây: tốc độ = quãng đường ÷ thời gian.",
                en: "To **calculate** speed, find the metres travelled in each second: speed = distance ÷ time." }, n: [
        { vi: "Xe buýt: 100 m trong 20 s", en: "Bus: 100 m in 20 s", icon: "🚌", src: "3.2:3.2", lead: { en: "works out", vi: "tính ra" },
          note: { vi: "Tốc độ = 100 ÷ 20 = 5 m/s.", en: "Speed = 100 ÷ 20 = 5 m/s." } },
        { id: "tri", vi: "Tam giác công thức", en: "Formula triangle", icon: "🔺", src: ["3.2:5", "3.2:5.0"], lead: { en: "turns round in a", vi: "đổi chiều nhờ" },
          note: { vi: "Quãng đường ở đỉnh, tốc độ và thời gian ở dưới. Che đại lượng cần tìm, phần còn lại là phép tính.",
                  en: "Distance on top, speed and time below. Cover the quantity you want; what is left is the calculation." }, n: [
          { vi: "Tìm quãng đường", en: "Finding distance", icon: "🚲", src: "3.2:5.1", lead: { en: "gives", vi: "cho" },
            note: { vi: "Quãng đường = tốc độ × thời gian. Marcus đạp 4 m/s trong 60 s: 4 × 60 = 240 m.",
                    en: "Distance = speed × time. Marcus cycles at 4 m/s for 60 s: 4 × 60 = 240 m." } },
          { vi: "Tìm thời gian", en: "Finding time", icon: "🚗", src: "3.2:5.2", lead: { en: "also gives", vi: "còn cho" },
            note: { vi: "Thời gian = quãng đường ÷ tốc độ. Ô tô 35 m/s đi 2100 m: 2100 ÷ 35 = 60 s.",
                    en: "Time = distance ÷ speed. A car at 35 m/s travels 2100 m: 2100 ÷ 35 = 60 s." } }
        ] }
      ] },
      { vi: "Tốc độ trung bình", en: "Average speed", icon: "📊", src: ["3.2:4", "3.2:4.0", "3.2:4.1"], lead: { en: "is often an", vi: "thường là" },
        note: { vi: "Trên một hành trình, tốc độ hiếm khi **không đổi (constant)**, nên ta nói **tốc độ trung bình (average speed)** – tính đúng như tốc độ.",
                en: "On a journey speed is rarely **constant** (not changing), so we use **average speed** – calculated in exactly the same way." } },
      { id: "kmh", vi: "Đơn vị khác: km/h", en: "Other units: km/h", icon: "✈️", src: ["3.2:6", "3.2:6.0", "3.2:6.1"], lead: { en: "can also be in", vi: "còn đo bằng" },
        note: { vi: "Lấy km chia cho giờ được km/h. Máy bay bay 2500 km trong 5 giờ: 2500 ÷ 5 = 500 km/h.",
                en: "Distance in km ÷ time in hours gives km/h. An aeroplane flies 2500 km in 5 hours: 2500 ÷ 5 = 500 km/h." }, n: [
        { vi: "Mặc định: m, s và m/s", en: "Default: m, s and m/s", icon: "✅", src: ["3.2:6.2", "3.2:6.3"], lead: { en: "but normally", vi: "nhưng thường" },
          note: { vi: "Nếu đề không nói khác, dùng mét, giây và m/s. Luôn ghi các bước tính và đơn vị đúng.",
                  en: "Unless told otherwise, use metres, seconds and m/s. Always show your working and the correct unit." } }
      ] },
      { vi: "Tốc độ ánh sáng", en: "The speed of light", icon: "💡", src: ["3.2:7", "3.2:7.0", "3.2:7.1"], lead: { en: "has a limit:", vi: "có giới hạn:" },
        note: { vi: "Khoảng 1 000 000 000 km/h – được cho là lớn nhất từ những năm 1930. Einstein tính ra, các nhà khoa học khác làm thí nghiệm xác nhận.",
                en: "About 1 000 000 000 km/h – thought to be the highest possible speed since the 1930s. Einstein's calculations predicted it; experiments confirmed it." }, n: [
        { vi: "Hợp tác và bình duyệt", en: "Teamwork and peer review", icon: "🤝", src: "3.2:7.2", lead: { en: "was checked by", vi: "được kiểm bởi" },
          note: { vi: "Khoa học tiến lên nhờ làm việc theo nhóm và **bình duyệt (peer review)** – kiểm tra công trình của nhau.",
                  en: "Science moves forward through collaboration (working in groups) and **peer review** (checking each other's work)." } }
      ] },
      { id: "typ", vi: "Tốc độ điển hình", en: "Typical speeds", icon: "🚶", src: ["3.2:8", "3.2:8.1"], lead: { en: "is compared in", vi: "được so trong" },
        note: { vi: "Đi bộ 2 m/s, xe đạp 7, cưỡi ngựa 10, xe buýt 12, xe máy nhỏ 20, ô tô 30, tàu hỏa 35, máy bay 200 m/s. Dùng để tính thời gian đi.",
                en: "Walking 2 m/s, cycling 7, horse riding 10, bus 12, small motorcycle 20, car 30, train 35, aeroplane 200 m/s. Used to work out journey times." } },
      { vi: "Thí nghiệm dốc nghiêng", en: "Ramp investigation", icon: "🎾", src: "3.2:9", lead: { en: "is measured on a", vi: "được đo trên" },
        note: { vi: "Đo tốc độ quả bóng tennis lăn xuống dốc từ nhiều độ cao khác nhau.",
                en: "Measure the speed of a tennis ball rolling off a ramp from different heights." }, n: [
        { vi: "Bấm giờ quãng 1 m", en: "Timing over 1 m", icon: "⏱️", src: ["3.2:9.1", "3.2:9.2", "3.2:9.3"], lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Dán băng cách chân dốc 1 m; đo độ cao điểm thả; bấm giờ bóng đi giữa hai băng, làm 3 lần lấy trung bình, lặp với nhiều độ cao.",
                  en: "Tape 1 m from the ramp's end; measure the release height; time the ball between the tapes three times and average; repeat for several heights." } },
        { vi: "Bảng và đồ thị", en: "Table and graph", icon: "📈", src: ["3.2:10", "3.2:10.0", "3.2:10.1"], lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Ghi bảng có cột tốc độ (đơn vị ở đầu cột); vẽ đồ thị đường: độ cao trên trục ngang, tốc độ trên trục đứng.",
                  en: "Record a table with a speed column (unit in the header); plot a line graph: height on the horizontal axis, speed on the vertical axis." } }
      ] }
    ] },
    // ───────────── 3.3 Describing movement ─────────────
    { id: "dm", vi: "Mô tả chuyển động", en: "Describing movement", icon: "📈", sec: "3.3",
      note: { vi: "Đồ thị cho thấy cả hành trình: lúc đi, lúc dừng, nhanh hay chậm, đi xa hay quay về.",
              en: "A graph shows a whole journey: moving or stopped, fast or slow, going away or coming back." }, n: [
      { id: "dtg", vi: "Đồ thị quãng đường – thời gian", en: "Distance/time graph", icon: "📉", src: ["3.3:0", "3.3:0.1", "3.3:0.2"], lead: { en: "is drawn as a", vi: "được vẽ thành" },
        note: { vi: "Quãng đường ở trục đứng, thời gian ở trục ngang: đó là **đồ thị quãng đường – thời gian (distance/time graph)**.",
                en: "Distance on the vertical axis and time on the horizontal axis: a **distance/time graph**. Graphs show how two variables are related." }, n: [
        { vi: "Đồ thị hơn lời nói", en: "Better than words", icon: "👀", src: ["3.3:1", "3.3:1.0", "3.3:1.1", "3.3:1.2"], lead: { en: "is", vi: "thì" },
          note: { vi: "Dễ thấy xu hướng; đọc được quãng đường hay thời gian ở bất kì lúc nào; tính được tốc độ; nhìn thấy cả hành trình.",
                  en: "Trends are easy to see; any distance or time can be read; speed can be calculated; the whole journey is visible." } },
        { vi: "Đồ thị phác họa", en: "Sketch graph", icon: "✏️", src: ["3.3:6", "3.3:6.0", "3.3:6.1"], lead: { en: "can be a", vi: "có thể là" },
          note: { vi: "Đồ thị **phác họa (sketch)** chỉ cho thấy hình dạng; không cần ghi số trên các trục.",
                  en: "A **sketch** graph shows only the shape; you do not need numbers on the axes." } }
      ] },
      { id: "trip", vi: "Hành trình ô tô A→B→C→A", en: "A car's trip A→B→C→A", icon: "🚗", src: "3.3:2.0", lead: { en: "is read from", vi: "được đọc qua" },
        note: { vi: "Ô tô đi từ A tới B, dừng lại, đi tiếp tới C rồi quay về A: bốn đoạn, bốn hình dạng đường.",
                en: "A car goes from A to B, stops, goes on to C and returns to A: four parts, four line shapes." }, n: [
        { id: "upline", vi: "Dốc lên: đi xa dần", en: "Sloping up: moving away", icon: "↗️", src: ["3.3:2", "3.3:2.1", "3.3:2.2"], lead: { en: "→ part 1", vi: "→ đoạn 1" },
          note: { vi: "Tốc độ không đổi: mỗi giây đi thêm một quãng như nhau, khoảng cách tới A tăng đều → đường thẳng dốc lên.",
                  en: "At constant speed the car covers the same distance each second, so its distance from A grows steadily → a straight line sloping up." } },
        { id: "stat", vi: "Nằm ngang: đứng yên", en: "Flat: stationary", icon: "⏸️", src: ["3.3:3", "3.3:3.0", "3.3:3.1"], lead: { en: "→ part 2", vi: "→ đoạn 2" },
          note: { vi: "Xe dừng ở B: **đứng yên (stationary, at rest)**, tốc độ bằng 0. Khoảng cách không đổi mà thời gian vẫn trôi → đường nằm ngang.",
                  en: "The car stops at B: it is **stationary** or **at rest**, speed zero. Distance stays the same while time passes → a horizontal line." } },
        { vi: "Dốc hơn: nhanh hơn", en: "Steeper: faster", icon: "⏫", src: ["3.3:4", "3.3:4.0", "3.3:4.1"], lead: { en: "→ part 3", vi: "→ đoạn 3" },
          note: { vi: "Từ B tới C xe chạy nhanh hơn: mỗi giây đi xa hơn, nên đường thẳng dốc hơn.",
                  en: "From B to C the car goes faster: a greater distance each second, so a steeper straight line." } },
        { vi: "Dốc xuống: quay về", en: "Sloping down: coming back", icon: "↘️", src: ["3.3:5", "3.3:5.0", "3.3:5.1"], lead: { en: "→ part 4", vi: "→ đoạn 4" },
          note: { vi: "Từ C về A, khoảng cách tới điểm xuất phát giảm dần → đường thẳng dốc xuống.",
                  en: "From C back to A the distance from the start decreases → a straight line sloping down." } }
      ] },
      { id: "calcgr", vi: "Tính tốc độ từ đồ thị", en: "Speed from a graph", icon: "🧮", src: ["3.3:7", "3.3:7.0"], lead: { en: "is used to find", vi: "dùng để tìm" },
        note: { vi: "Khi trục có số: đọc quãng đường ở trục đứng, thời gian ở trục ngang, rồi tốc độ = quãng đường ÷ thời gian.",
                en: "When the axes have values: read the distance on the vertical axis and the time on the horizontal axis, then speed = distance ÷ time." }, n: [
        { vi: "Tàu hỏa giữa P và R", en: "A train between P and R", icon: "🚆", src: ["3.3:7.1", "3.3:7.2"], lead: { en: "is worked in", vi: "được tính ở" },
          note: { vi: "P cách R 2000 m. Đi: 200 s → 2000 ÷ 200 = 10 m/s. Dừng 140 s. Về: 440 − 340 = 100 s → 2000 ÷ 100 = 20 m/s.",
                  en: "P to R is 2000 m. Going: 200 s → 2000 ÷ 200 = 10 m/s. Stop for 140 s. Back: 440 − 340 = 100 s → 2000 ÷ 100 = 20 m/s." } }
      ] },
      { vi: "Đo đi bộ và chạy", en: "Walking and running test", icon: "🏃", src: ["3.3:9", "3.3:9.1", "3.3:10"], lead: { en: "is measured in a", vi: "được đo qua" },
        note: { vi: "Tìm tốc độ đi bộ trung bình và tốc độ chạy trung bình (m/s) của một bạn trong nhóm, ở chỗ chạy an toàn.",
                en: "Find the average walking speed and the average running speed (m/s) of someone in the group, in a space where it is safe to run." }, n: [
        { vi: "Biện pháp an toàn", en: "Safety precautions", icon: "🦺", src: "3.3:9.2", lead: { en: "plans", vi: "lên kế hoạch" },
          note: { vi: "Bước 1: lên kế hoạch đo gì, đo thế nào. Bước 2: liệt kê **biện pháp an toàn (safety precautions)** cho người chạy. Bước 3: đo an toàn, ghi kết quả.",
                  en: "Step 1: plan what to measure and how. Step 2: list the **safety precautions** for the runner. Step 3: measure safely and record the results." } },
        { vi: "Hai đường trên một đồ thị", en: "Two lines on one graph", icon: "📈", src: ["3.3:10.0", "3.3:10.1"], lead: { en: "ends with", vi: "kết thúc bằng" },
          note: { vi: "Tính hai tốc độ trung bình (m/s), rồi vẽ cả hai đường trên một đồ thị quãng đường – thời gian, ghi chú rõ.",
                  en: "Calculate both average speeds in m/s, then draw both lines on one distance/time graph, clearly labelled." } }
      ] }
    ] },
    // ───────────── 3.4 Turning forces ─────────────
    { id: "tf", vi: "Lực làm quay", en: "Turning forces", icon: "🔧", sec: "3.4",
      note: { vi: "Lực có thể làm vật quay quanh một điểm; tác dụng quay đó gọi là moment lực.",
              en: "A force can make an object turn around a point; that turning effect is called a moment." }, n: [
      { vi: "Lực làm vật quay", en: "Forces that turn things", icon: "🚪", src: ["3.4:0", "3.4:0.1", "3.4:0.2"], lead: { en: "make things", vi: "làm vật" },
        note: { vi: "Ấn tay nắm cửa thì nó **quay (turn)**; đạp bàn đạp thì tay đòn quay; kéo cánh cửa thì cửa quay về phía em.",
                en: "Push down a door handle and it **turns**; push a pedal and the crank turns; pull a door and it turns towards you." } },
      { id: "lev", vi: "Đòn bẩy và điểm tựa", en: "Lever and pivot", icon: "🏗️", src: ["3.4:1", "3.4:1.0", "3.4:1.1"], lead: { en: "act on a", vi: "tác dụng lên" },
        note: { vi: "Vật quay gọi là **đòn bẩy (lever)**; điểm mà nó quay quanh là **điểm tựa (pivot)**.",
                en: "The object that turns is a **lever**; the point it turns around is the **pivot**." }, n: [
        { vi: "Xe đạp: tay đòn, trục", en: "Bicycle: crank and axle", icon: "🚲", src: "3.4:1.2", lead: { en: "is found on a", vi: "có ở" },
          note: { vi: "Tay đòn bàn đạp là đòn bẩy, trục giữa là điểm tựa.", en: "The crank is the lever and the axle is the pivot." } },
        { vi: "Cánh tay và khuỷu tay", en: "Arm and elbow", icon: "💪", src: "3.4:1.2", lead: { en: "and in your", vi: "và ở" },
          note: { vi: "Khi gập tay, cẳng tay là đòn bẩy, khuỷu tay là điểm tựa.", en: "When you bend your arm, the arm is the lever and the elbow is the pivot." } }
      ] },
      { id: "mom", vi: "Moment lực", en: "Moment", icon: "🔄", src: ["3.4:2", "3.4:2.0"], lead: { en: "have a", vi: "có" },
        note: { vi: "**Moment lực (moment)** của một lực là tác dụng làm quay của lực đó.", en: "The **moment** of a force is its turning effect." }, n: [
        { vi: "Lực lớn hơn", en: "A bigger force", icon: "🏋️", src: "3.4:2.1", lead: { en: "grows with", vi: "tăng theo" },
          note: { vi: "Lực càng lớn thì moment càng lớn.", en: "The bigger the force, the bigger the moment." } },
        { vi: "Xa điểm tựa hơn", en: "Further from the pivot", icon: "📏", src: "3.4:2.2", lead: { en: "also grows when", vi: "còn tăng khi" },
          note: { vi: "Chỗ đặt lực càng xa điểm tựa thì moment càng lớn.", en: "The further the force acts from the pivot, the bigger the moment." } },
        { id: "momeq", vi: "Moment = lực × khoảng cách", en: "Moment = force × distance", icon: "✖️", src: ["3.4:3", "3.4:3.0", "3.4:3.1"], lead: { en: "is calculated by", vi: "được tính bằng" },
          note: { vi: "Khoảng cách tính từ điểm tựa tới chỗ lực tác dụng.", en: "The distance is measured from the pivot to where the force acts." } },
        { id: "nm", vi: "Niutơn mét (N m)", en: "Newton metres (N m)", icon: "📐", src: ["3.4:4", "3.4:4.0", "3.4:4.1", "3.4:3.2"], lead: { en: "is measured in", vi: "được đo bằng" },
          note: { vi: "Lực đo bằng niutơn, khoảng cách bằng mét, nên moment đo bằng **niutơn mét (newton metres)**, viết N m: N hoa, m thường.",
                  en: "Force is in newtons and distance in metres, so a moment is in **newton metres**, written N m: capital N, small m." } }
      ] },
      { id: "momex", vi: "Ví dụ: cửa và cánh tay", en: "Examples: door and arm", icon: "📝", src: "3.4:5", lead: { en: "is worked out in", vi: "được tính ở" },
        note: { vi: "Hai ví dụ trong sách cho thấy cách nhân lực với khoảng cách tới điểm tựa.",
                en: "Two book examples show how to multiply the force by its distance from the pivot." }, n: [
        { vi: "Kéo cửa với 35 N", en: "A door pulled with 35 N", icon: "🚪", src: "3.4:5.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Tay nắm cách bản lề (điểm tựa) 0.8 m: moment = 35 × 0.8 = 28 N m.", en: "The handle is 0.8 m from the hinges (the pivot): moment = 35 × 0.8 = 28 N m." } },
        { vi: "Tay cầm vật 20 N", en: "A hand holding 20 N", icon: "✋", src: "3.4:5.1", lead: { en: "also includes", vi: "còn gồm" },
          note: { vi: "Vật cách khuỷu tay 0.25 m: moment = 20 × 0.25 = 5 N m.", en: "The weight is 0.25 m from the elbow: moment = 20 × 0.25 = 5 N m." } }
      ] },
      { id: "seesaw", vi: "Bập bênh cân bằng", en: "A balanced seesaw", icon: "⚖️", src: ["3.4:6", "3.4:6.0", "3.4:6.1"], lead: { en: "balance on a", vi: "cân bằng ở" },
        note: { vi: "Bập bênh là một đòn bẩy. Nó cân bằng khi moment hai bên điểm tựa bằng nhau và ngược chiều.",
                en: "A seesaw is a lever. It balances when the moments on the two sides of the pivot are equal and opposite." }, n: [
        { vi: "Marcus và Arun", en: "Marcus and Arun", icon: "👦", src: "3.4:6.2", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Marcus 600 N ngồi cách 2 m: 1200 N m. Arun 800 N phải ngồi cách 1200 ÷ 800 = 1.5 m.",
                  en: "Marcus, 600 N, sits 2 m away: 1200 N m. Arun, 800 N, must sit 1200 ÷ 800 = 1.5 m away." } },
        { vi: "Khoảng cách = moment ÷ lực", en: "Distance = moment ÷ force", icon: "➗", src: "3.4:6.3", lead: { en: "is solved by", vi: "được giải bằng" },
          note: { vi: "Biết moment và lực thì tìm được khoảng cách tới điểm tựa.", en: "Knowing the moment and the force, you can find the distance from the pivot." } }
      ] },
      { vi: "Thí nghiệm thước mét", en: "Metre rule investigation", icon: "🧪", src: "3.4:8", lead: { en: "is tested on a", vi: "được thử bằng" },
        note: { vi: "Lực cần để kéo thước mét xuống thay đổi thế nào khi lực kế ở gần hay xa điểm tựa?",
                en: "How does the force needed to pull a metre rule down change with the forcemeter's distance from the pivot?" }, n: [
        { vi: "Lắp dụng cụ", en: "Setting up", icon: "🔩", src: "3.4:8.1", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Một đầu thước treo bằng vòng dây (điểm tựa); dây chun dán gần điểm tựa; lực kế móc vào vòng khác; thước đứng đo độ dịch; kẹp chữ G giữ giá.",
                  en: "One end hangs from a string loop (the pivot); an elastic band near the pivot; the forcemeter hooks on another loop; an upright ruler; a G-clamp holds the stand." } },
        { vi: "Dự đoán trước", en: "Predicting first", icon: "🤔", src: "3.4:8.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Dự đoán lực cần kéo sẽ thay đổi thế nào khi khoảng cách tới điểm tựa giảm.",
                  en: "Predict how the force needed will change as the distance from the pivot decreases." } },
        { vi: "Đo lực ở từng khoảng cách", en: "Force at each distance", icon: "📏", src: ["3.4:9", "3.4:9.0", "3.4:9.1"], lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Bắt đầu ở xa điểm tựa nhất; mỗi lần kéo thước xuống cùng một đoạn, ghi lực, rồi dời lực kế lại gần điểm tựa hơn.",
                  en: "Start as far from the pivot as possible; each time pull the rule down the same amount, record the force, then move closer to the pivot." } },
        { vi: "Bảng và đồ thị", en: "Table and graph", icon: "📈", src: "3.4:9.2", lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Đổi khoảng cách ra mét, xếp tăng dần; khoảng cách trên trục x, lực trên trục y.",
                  en: "Convert distances to metres in increasing order; distance on the x-axis, force on the y-axis." } }
      ] }
    ] },
    // ───────────── 3.5 Pressure between solids ─────────────
    { id: "ps", vi: "Áp suất giữa chất rắn", en: "Pressure between solids", icon: "🔪", sec: "3.5",
      note: { vi: "Cùng một lực, ép lên diện tích nhỏ thì áp suất lớn, trải trên diện tích lớn thì áp suất nhỏ.",
              en: "The same force on a small area gives a big pressure; spread over a large area it gives a small pressure." }, n: [
      { id: "pr", vi: "Áp suất", en: "Pressure", icon: "👇", src: ["3.5:0", "3.5:0.1", "3.5:0.2"], lead: { en: "is about", vi: "nói về" },
        note: { vi: "Dao cắt đất nặn vì lực ấn xuống gây ra **áp suất (pressure)** lên đất. Áp suất là tác dụng đè ép của một lực.",
                en: "A knife cuts modelling clay because the downward force causes **pressure** on it. Pressure is the pushing effect of a force." }, n: [
        { vi: "Ấn mạnh hơn", en: "Pushing harder", icon: "💪", src: "3.5:1.0", lead: { en: "rises by", vi: "tăng khi" },
          note: { vi: "Lực tác dụng lên dao tăng thì áp suất tăng.", en: "As the force on the knife increases, the pressure increases." } },
        { vi: "Dao sắc: ít diện tích", en: "Sharp knife: less area", icon: "🔪", src: ["3.5:1", "3.5:1.1"], lead: { en: "also rises by", vi: "còn tăng nhờ" },
          note: { vi: "Dao **sắc (sharp)** có ít **diện tích bề mặt (surface area)** tiếp xúc với đất; diện tích giảm thì áp suất tăng.",
                  en: "A **sharp** knife has less **surface area** touching the clay; as the area decreases, the pressure increases." } }
      ] },
      { id: "preq", vi: "Áp suất = lực ÷ diện tích", en: "Pressure = force ÷ area", icon: "➗", src: ["3.5:2", "3.5:2.0", "3.5:2.1"], lead: { en: "is calculated by", vi: "được tính bằng" },
        note: { vi: "Áp suất bằng lực chia cho diện tích bị ép.", en: "Pressure is the force divided by the area it acts on." }, n: [
        { id: "nm2", vi: "Đơn vị N/m²", en: "Unit: N/m²", icon: "📐", src: ["3.5:3", "3.5:3.0"], lead: { en: "is measured in", vi: "được đo bằng" },
          note: { vi: "Lực tính bằng niutơn, diện tích bằng mét vuông → **niutơn trên mét vuông (newtons per metre squared)**, N/m².",
                  en: "Force in newtons, area in metres squared → **newtons per metre squared**, N/m²." }, n: [
          { vi: "N/cm² và N/mm²", en: "N/cm² and N/mm²", icon: "🔬", src: ["3.5:3.1", "3.5:3.2"], lead: { en: "or smaller:", vi: "hoặc nhỏ hơn:" },
            note: { vi: "Diện tích tính bằng cm² thì áp suất là N/cm²; bằng mm² thì là N/mm².", en: "With the area in cm² the pressure is in N/cm²; in mm² it is in N/mm²." } }
        ] },
        { id: "presex", vi: "Ví dụ: voi và xe đạp", en: "Examples: elephant, bicycle", icon: "🐘", src: "3.5:7", lead: { en: "is worked in", vi: "được tính ở" },
          note: { vi: "Hai ví dụ của sách: một với mét vuông, một với xăng-ti-mét vuông.", en: "Two book examples: one in square metres, one in square centimetres." }, n: [
          { vi: "Voi trên 0.4 m²", en: "An elephant on 0.4 m²", icon: "🐘", src: "3.5:7.0", lead: { en: "includes", vi: "gồm" },
            note: { vi: "50 000 N trên 4 chân, tổng 0.4 m²: 50 000 ÷ 0.4 = 125 000 N/m².", en: "50 000 N on four feet with 0.4 m² in total: 50 000 ÷ 0.4 = 125 000 N/m²." } },
          { vi: "Lốp xe đạp trên 5 cm²", en: "A bicycle tyre on 5 cm²", icon: "🚲", src: "3.5:7.1", lead: { en: "also includes", vi: "còn gồm" },
            note: { vi: "Xe và người 1000 N chia đều hai lốp: 500 N mỗi lốp; 500 ÷ 5 = 100 N/cm².", en: "Bicycle and rider, 1000 N, shared by two tyres: 500 N each; 500 ÷ 5 = 100 N/cm²." } }
        ] },
        { id: "fpa", vi: "Lực = áp suất × diện tích", en: "Force = pressure × area", icon: "🔨", src: ["3.5:8", "3.5:8.0"], lead: { en: "rearranges to", vi: "đổi thành" },
          note: { vi: "Từ áp suất = lực ÷ diện tích suy ra lực = áp suất × diện tích.", en: "From pressure = force ÷ area: force = pressure × area." }, n: [
          { vi: "Đóng đinh: 75 N", en: "Hammering a nail", icon: "📌", src: "3.5:8.1", lead: { en: "is used for", vi: "dùng khi" },
            note: { vi: "Mũi đinh 1.5 mm², cần 50 N/mm² để vào gỗ: lực búa = 50 × 1.5 = 75 N.", en: "A nail point of 1.5 mm² needs 50 N/mm² to enter wood: hammer force = 50 × 1.5 = 75 N." } }
        ] }
      ] },
      { id: "large", vi: "Diện tích lớn: áp suất nhỏ", en: "Large area: less pressure", icon: "🐫", src: ["3.5:4", "3.5:4.0"], lead: { en: "is lowered by a", vi: "giảm nhờ" },
        note: { vi: "Có thứ cần diện tích lớn để giảm áp suất, có thứ cần diện tích nhỏ để tăng áp suất.",
                en: "Some things have large areas to decrease pressure; others have small areas to increase it." }, n: [
        { id: "camel", vi: "Chân lạc đà", en: "A camel's feet", icon: "🐫", src: "3.5:4.1", lead: { en: "is used by", vi: "có ở" },
          note: { vi: "Chân lạc đà to: trọng lượng trải trên diện tích lớn, áp suất lên cát giảm nên nó không lún.",
                  en: "A camel has large feet: its weight is spread over a large area, so the pressure on the sand is lower and it does not sink." } },
        { vi: "Giường đinh", en: "A bed of nails", icon: "🛏️", src: ["3.5:5", "3.5:5.0", "3.5:5.1"], lead: { en: "is shared on a", vi: "chia đều ở" },
          note: { vi: "Mỗi đinh có **mũi nhọn (point)**, nhưng trọng lượng chia cho hàng trăm đinh, nên áp suất của mỗi đinh rất nhỏ.",
                  en: "Each nail has a sharp **point**, but the weight is shared by hundreds of nails, so the pressure from each one is very small." } }
      ] },
      { id: "small", vi: "Diện tích nhỏ: áp suất lớn", en: "Small area: more pressure", icon: "📍", src: "3.5:6", lead: { en: "is raised by a", vi: "tăng nhờ" },
        note: { vi: "Mũi nhọn và lưỡi sắc có diện tích tiếp xúc rất nhỏ nên tạo áp suất lớn.",
                en: "Sharp points and sharp edges touch only a tiny area, so they make a big pressure." }, n: [
        { vi: "Cái ghim", en: "A pin", icon: "📍", src: ["3.5:6.0", "3.5:6.1"], lead: { en: "is used by", vi: "có ở" },
          note: { vi: "Mũi ghim diện tích nhỏ → áp suất lớn, cắm dễ vào gỗ hay bìa. Đầu kia rộng → áp suất nhỏ, không đâm vào ngón tay.",
                  en: "The point's small area → big pressure, so it goes easily into wood or card. The wide head → small pressure, so it does not go into your finger." } },
        { vi: "Lưỡi kéo sắc", en: "Sharp scissor blades", icon: "✂️", src: "3.5:6.2", lead: { en: "is also used by", vi: "còn có ở" },
          note: { vi: "Cạnh cắt của mỗi lưỡi kéo rất mảnh, diện tích nhỏ làm tăng áp suất nên cắt dễ hơn.",
                  en: "The cutting edge of each blade has a small area, which increases the pressure and makes cutting easier." } }
      ] },
      { vi: "Đo áp suất bàn chân", en: "Foot pressure test", icon: "🦶", src: ["3.5:9", "3.5:10"], lead: { en: "is measured in a", vi: "được đo qua" },
        note: { vi: "Tìm áp suất một người tác dụng lên sàn bằng cân sức khỏe và giấy kẻ ô vuông.",
                en: "Find the pressure a person puts on the floor, using bathroom scales and squared paper." }, n: [
        { vi: "Trọng lượng = khối lượng × 10", en: "Weight = mass × 10 N/kg", icon: "⚖️", src: "3.5:9.1", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Cân khối lượng (kg), đổi ra trọng lượng: trọng lượng (N) = khối lượng (kg) × 10 N/kg.", en: "Weigh the mass in kg and change it to weight: weight (N) = mass (kg) × 10 N/kg." } },
        { vi: "Vẽ viền bàn chân", en: "Drawing round a foot", icon: "✏️", src: "3.5:9.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Đặt một bàn chân (đi giày cũng được) lên giấy kẻ ô và vẽ viền quanh.", en: "Put one foot (shoes on is fine) on the squared paper and draw round it." } },
        { vi: "Đếm ô tìm diện tích", en: "Counting squares for area", icon: "🔲", src: "3.5:10.0", lead: { en: "→ next", vi: "→ tiếp theo" },
          note: { vi: "Từ đường viền tính diện tích một bàn chân (cm²), rồi của cả hai bàn chân.", en: "Use the outline to find the area of one foot in cm², then of both feet." } }
      ] }
    ] },
    // ───────────── 3.6 Pressure in liquids and gases ─────────────
    { id: "plg", vi: "Áp suất chất lỏng và khí", en: "Pressure in liquids and gases", icon: "🌊", sec: "3.6",
      note: { vi: "Áp suất trong chất lỏng và chất khí tăng theo độ sâu và đến từ chuyển động của các hạt.",
              en: "Pressure in liquids and gases increases with depth and comes from the moving particles." }, n: [
      { vi: "Bức tường đập nước", en: "A dam wall", icon: "🏞️", src: ["3.6:0", "3.6:0.1", "3.6:0.2", "3.6:0.3"], lead: { en: "is seen at a", vi: "thấy ở" },
        note: { vi: "Nước phun ra ở chỗ thấp mạnh hơn chỗ cao vì áp suất tăng theo độ sâu; tường đập làm dày hơn ở chân, nơi áp suất lớn nhất.",
                en: "Water spurts out harder lower down because pressure increases with depth; the wall is wider at the bottom, where the pressure is greatest." } },
      { id: "depth", vi: "Độ sâu", en: "Depth", icon: "⬇️", src: ["3.6:1", "3.6:1.0"], lead: { en: "increases with", vi: "tăng theo" },
        note: { vi: "Áp suất trong chất lỏng tăng theo **độ sâu (depth)**.", en: "The pressure in a liquid increases with **depth**." }, n: [
        { vi: "Chất lỏng đè ở phía trên", en: "The weight of liquid above", icon: "🏋️", src: ["3.6:1.1", "3.6:1.2"], lead: { en: "because of", vi: "là do" },
          note: { vi: "Càng xuống sâu càng có nhiều chất lỏng ở trên; trọng lượng của nó đè lên các hạt bên dưới, nên lực lên chúng tăng.",
                  en: "Deeper down there is more liquid above; its weight, caused by gravity, pushes on the particles below, so the force on them increases." } }
      ] },
      { id: "liqp", vi: "Như nhau mọi hướng", en: "Equal in all directions", icon: "✳️", src: ["3.6:2", "3.6:2.0", "3.6:2.1"], lead: { en: "in liquids acts", vi: "trong chất lỏng" },
        note: { vi: "Các hạt chất lỏng chuyển động hỗn loạn theo mọi hướng, nên áp suất trong chất lỏng như nhau theo mọi hướng.",
                en: "Liquid particles move randomly in all directions, so the pressure in a liquid is equal in all directions." } },
      { id: "coll", vi: "Hạt khí va chạm thành bình", en: "Gas particles colliding", icon: "🎈", src: ["3.6:3", "3.6:3.2", "3.6:3.3"], lead: { en: "in gases is from", vi: "trong khí do" },
        note: { vi: "Hạt khí chuyển động hỗn loạn và **va chạm (collide)** với thành **bình chứa (container)**; mỗi cú va chạm là một lực nhỏ trên một diện tích → áp suất.",
                en: "Gas particles move randomly and **collide** with the walls of the **container**; each collision is a small force on an area → pressure." }, n: [
        { vi: "Thổi bóng bay", en: "Blowing up a balloon", icon: "🎈", src: ["3.6:3.0", "3.6:3.1"], lead: { en: "is seen when", vi: "thấy khi" },
          note: { vi: "Bóng chưa thổi hở một đầu nên áp suất trong bằng ngoài. Thổi vào là thêm hạt khí vào trong bóng.",
                  en: "Before blowing, the balloon is open, so the pressure inside equals the pressure outside. Blowing adds more gas particles." } },
        { vi: "Thêm hạt: thêm va chạm", en: "More particles, more hits", icon: "➕", src: ["3.6:4", "3.6:4.0"], lead: { en: "grows with", vi: "tăng khi có" },
          note: { vi: "Càng nhiều hạt thì càng nhiều va chạm với thành, lực càng lớn: áp suất bên trong tăng và đẩy thành bóng ra ngoài.",
                  en: "More particles mean more collisions with the walls and a bigger force: the pressure inside grows and pushes the walls outwards." }, n: [
          { vi: "Bơm lốp xe", en: "Pumping up a tyre", icon: "🛞", src: ["3.6:4.1", "3.6:4.2"], lead: { en: "is used in", vi: "dùng khi" },
            note: { vi: "Lốp xẹp: áp suất thấp, không đỡ nổi xe. Bơm thêm khí: nhiều va chạm hơn đẩy lốp căng ra và đỡ được trọng lượng xe.",
                    en: "A flat tyre has low pressure and cannot support the vehicle. Pump in air: more collisions push the tyre outwards and support the weight." } }
        ] },
        { id: "hot", vi: "Khí nóng lên: áp suất tăng", en: "Hotter gas: more pressure", icon: "🔥", src: ["3.6:8", "3.6:8.0"], lead: { en: "rises when", vi: "tăng khi" },
          note: { vi: "Khí nóng lên thì hạt chạy nhanh hơn; hạt nhanh hơn va chạm mạnh hơn, nên áp suất tăng.",
                  en: "When a gas gets hotter its particles speed up; faster particles hit harder, so the pressure increases." }, n: [
          { vi: "Nồi áp suất", en: "A pressure cooker", icon: "🍲", src: ["3.6:8.1", "3.6:8.2"], lead: { en: "is used in", vi: "dùng trong" },
            note: { vi: "Nắp kín: nước sôi mà hơi không thoát ra, áp suất và nhiệt độ trong nồi tăng. Quả nặng và van xả hơi khi đủ áp suất.",
                    en: "A sealed lid: when the water boils the steam cannot escape, so pressure and temperature rise. A weight and valves let steam out at the set pressure." } }
        ] }
      ] },
      { id: "atm", vi: "Áp suất khí quyển", en: "Atmospheric pressure", icon: "🌍", src: ["3.6:6", "3.6:6.0"], lead: { en: "in air is", vi: "của không khí là" },
        note: { vi: "**Áp suất khí quyển (atmospheric pressure)** lớn nhất ở mực nước biển – nơi lớp khí quyển dày nhất – và giảm khi lên cao.",
                en: "**Atmospheric pressure** is highest at sea level, where the atmosphere is deepest, and falls as you go higher." }, n: [
        { vi: "Độ cao so với mực nước biển", en: "Altitude above sea level", icon: "⛰️", src: ["3.6:5", "3.6:5.0", "3.6:5.1", "3.6:5.2"], lead: { en: "depends on", vi: "phụ thuộc" },
          note: { vi: "Áp suất trong khí cũng tăng theo độ sâu. **Độ cao (altitude)** là chiều cao so với **mực nước biển (sea level)**; khí quyển cao khoảng 400 km.",
                  en: "Pressure in a gas also increases with depth. **Altitude** is height above **sea level**; the atmosphere reaches about 400 km up." } },
        { id: "high", vi: "Càng cao càng ít hạt", en: "Higher up: fewer particles", icon: "🏔️", src: "3.6:6.1", lead: { en: "falls because of", vi: "giảm vì" },
          note: { vi: "Lên cao, số hạt khí trong 1 m³ giảm (nồng độ hạt giảm) và trọng lượng không khí phía trên cũng giảm.",
                  en: "Going higher, there are fewer gas particles in 1 m³ (the concentration falls) and less weight of air above you." } },
        { vi: "Khoảng 100 000 N/m²", en: "About 100 000 N/m²", icon: "🐘", src: "3.6:6.2", lead: { en: "at sea level is", vi: "ở mực biển là" },
          note: { vi: "Như trọng lượng hai con voi lớn trên mỗi 1 m²! Ta không nhận ra vì luôn sống trong nó.",
                  en: "Like the weight of two large elephants on every 1 m²! We do not notice because we live in it all the time." } },
        { vi: "Hộp kim loại bị ép bẹp", en: "A crushed metal can", icon: "🥫", src: ["3.6:7", "3.6:7.0", "3.6:7.1", "3.6:7.2"], lead: { en: "can crush", vi: "có thể ép bẹp" },
          note: { vi: "Rút hết khí trong hộp: áp suất trong gần bằng 0, áp suất ngoài không đổi, nên không khí bên ngoài ép bẹp hộp.",
                  en: "Pump the air out of the can: the pressure inside is close to zero, the outside pressure is unchanged, so the air outside crushes it." } }
      ] },
      { vi: "Thí nghiệm với chai nhựa", en: "Bottle investigations", icon: "🧴", src: ["3.6:9", "3.6:10"], lead: { en: "is shown by", vi: "thấy qua" },
        note: { vi: "Hai thí nghiệm đơn giản với chai nhựa: áp suất theo độ sâu, và ảnh hưởng của nhiệt độ.",
                en: "Two simple plastic-bottle tests: pressure and depth, and the effect of temperature." }, n: [
        { vi: "Ba lỗ ở ba độ cao", en: "Three holes, three heights", icon: "💧", src: ["3.6:9.1", "3.6:9.2"], lead: { en: "→ part 1", vi: "→ phần 1" },
          note: { vi: "Ba lỗ nhỏ bằng nhau ở ba độ cao, dán băng kín; dự đoán, đổ đầy nước (không đậy nắp) trong khay, bóc băng và quan sát.",
                  en: "Three equal small holes at different heights, covered with tape; predict, fill the bottle (no lid) in a tray, pull off the tape and watch." } },
        { vi: "Chai ấm rồi chai lạnh", en: "Warm bottle, then cold", icon: "🧊", src: "3.6:10.1", lead: { en: "→ part 2", vi: "→ phần 2" },
          note: { vi: "Để chai mở nắp ở chỗ ấm 5–10 phút, vặn chặt nắp tại đó (không bóp), rồi đặt vào chỗ lạnh 15–20 phút và quan sát.",
                  en: "Leave the open bottle somewhere warm for 5–10 minutes, screw the lid on there without squeezing, then put it somewhere cold for 15–20 minutes and observe." } }
      ] }
    ] },
    // ───────────── 3.7 Particles on the move ─────────────
    { id: "pm", vi: "Hạt chuyển động", en: "Particles on the move", icon: "💨", sec: "3.7",
      note: { vi: "Các hạt luôn chuyển động hỗn loạn nên tự lan ra – đó là sự khuếch tán.", en: "Particles are always moving randomly, so they spread out by themselves – this is diffusion." }, n: [
      { id: "rand", vi: "Chuyển động hỗn loạn", en: "Random movement", icon: "🎲", src: ["3.7:0", "3.7:0.1", "3.7:0.2"], lead: { en: "move by", vi: "chuyển động" },
        note: { vi: "Hạt khí chuyển động hỗn loạn: cả tốc độ và hướng đều ngẫu nhiên. Trộn hai khí, mỗi khí đều lan ra đầy bình.",
                en: "Gas particles move randomly: both their speed and direction are random. Mix two gases and each spreads to fill the container." } },
      { id: "diff", vi: "Khuếch tán", en: "Diffusion", icon: "🌫️", src: ["3.7:1", "3.7:1.0", "3.7:1.1"], lead: { en: "spread by", vi: "lan ra nhờ" },
        note: { vi: "**Khuếch tán (diffusion)**: chuyển động hỗn loạn chung của các hạt từ nơi nồng độ cao tới nơi nồng độ thấp.",
                en: "**Diffusion** is the overall random movement of particles from an area of higher concentration to an area of lower concentration." }, n: [
        { id: "conc", vi: "Nồng độ", en: "Concentration", icon: "🔢", src: "3.7:1.2", lead: { en: "depends on", vi: "phụ thuộc" },
          note: { vi: "**Nồng độ (concentration)** là số hạt trong một thể tích nhất định.", en: "**Concentration** is the number of particles in a particular volume." } },
        { id: "flasks", vi: "Hai bình nối bằng van", en: "Two flasks and a tap", icon: "⚗️", src: "3.7:2", lead: { en: "is shown with", vi: "thấy qua" },
          note: { vi: "Hai bình khí nối bằng một van: mở van, các khí khuếch tán đến khi nồng độ hai bên bằng nhau.",
                  en: "Two flasks of gas joined by a tap: open the tap and the gases diffuse until the concentrations on both sides are equal." }, n: [
          { vi: "Van đóng", en: "Tap closed", icon: "🔒", src: "3.7:2.0", lead: { en: "→ stage 1", vi: "→ giai đoạn 1" },
            note: { vi: "Hạt xanh đậm đặc bên trái, bên phải không có; hạt đỏ thì ngược lại.", en: "Blue particles are at high concentration on the left and zero on the right; red the other way round." } },
          { vi: "Van mở: bắt đầu lan", en: "Tap open: spreading", icon: "🔓", src: ["3.7:2.1", "3.7:2.2"], lead: { en: "→ stage 2", vi: "→ giai đoạn 2" },
            note: { vi: "Một số hạt mỗi loại ngẫu nhiên đi qua van. Khí xanh còn khá đậm bên trái, loãng bên phải; khí đỏ ngược lại.",
                    en: "At random, some particles of each gas pass through the tap. Blue is still quite high on the left and low on the right; red the opposite." } },
          { id: "eq", vi: "Nồng độ bằng nhau", en: "Equal concentrations", icon: "🟰", src: ["3.7:3", "3.7:3.0"], lead: { en: "→ stage 3", vi: "→ giai đoạn 3" },
            note: { vi: "Sau một thời gian, mỗi khí có nồng độ bằng nhau ở hai bên: khuếch tán đã xong.", en: "After some time each gas has an equal concentration on both sides: diffusion is complete." } }
        ] },
        { vi: "Hạt không bao giờ dừng", en: "Particles never stop", icon: "♾️", src: "3.7:3.1", lead: { en: "stops, but", vi: "dừng, nhưng" },
          note: { vi: "Khuếch tán dừng khi nồng độ bằng nhau, nhưng từng hạt vẫn tiếp tục chuyển động.", en: "Diffusion stops when the concentrations are equal, but the individual particles keep moving." } }
      ] },
      { vi: "Ngửi mùi thức ăn", en: "Smelling food cooking", icon: "🍳", src: ["3.7:4", "3.7:4.0", "3.7:4.1", "3.7:4.2"], lead: { en: "explains", vi: "giải thích" },
        note: { vi: "Nấu nóng, một số hạt thức ăn thành khí và khuếch tán vào không khí. Càng gần, nồng độ càng cao, mùi càng đậm – nhiều con vật dựa vào đó tìm mồi.",
                en: "Heated food gives off gas particles that diffuse through the air. Closer to the food the concentration is higher, so the smell is stronger – animals use this to find food." } },
      { id: "dliq", vi: "Khuếch tán trong chất lỏng", en: "Diffusion in liquids", icon: "💧", src: ["3.7:5", "3.7:5.0", "3.7:5.1"], lead: { en: "also happens in", vi: "còn xảy ra:" },
        note: { vi: "Hạt chất lỏng cũng chuyển động hỗn loạn: mực xanh nhỏ vào nước lan từ chỗ đậm tới chỗ loãng cho đến khi đều khắp.",
                en: "Liquid particles also move randomly: blue ink in water spreads from high to low concentration until it is evenly mixed." } },
      { id: "dspeed", vi: "Tốc độ khuếch tán", en: "Speed of diffusion", icon: "⚡", src: "3.7:6", lead: { en: "has a", vi: "có" },
        note: { vi: "Khuếch tán nhanh hay chậm phụ thuộc vào chênh lệch nồng độ và nhiệt độ.", en: "How fast diffusion happens depends on the difference in concentration and on the temperature." }, n: [
        { vi: "Chênh lệch nồng độ lớn", en: "A bigger difference", icon: "📶", src: "3.7:6.0", lead: { en: "rises with", vi: "tăng khi có" },
          note: { vi: "Chênh lệch nồng độ càng lớn thì khuếch tán càng nhanh.", en: "The bigger the difference in concentration, the faster the diffusion." } },
        { id: "tdiff", vi: "Nhiệt độ cao hơn", en: "A higher temperature", icon: "🌡️", src: ["3.7:6.1", "3.7:6.2"], lead: { en: "and with", vi: "và khi có" },
          note: { vi: "Nhiệt độ cao làm hạt chạy nhanh hơn nên lan ra nhanh hơn: trà khuếch tán trong nước nóng nhanh hơn trong nước lạnh.",
                  en: "A higher temperature makes particles move faster, so they spread out faster: tea diffuses faster in hot water than in cold." } }
      ] },
      { vi: "Thí nghiệm mực và nhiệt độ", en: "Ink and temperature test", icon: "🧪", src: ["3.7:8", "3.7:8.1", "3.7:8.2"], lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Các cốc giống nhau, nước cùng thể tích nhưng khác nhiệt độ; nhỏ nhẹ một ít mực xuống đáy và bấm giờ đến khi mực lan đều.",
                en: "Identical beakers with equal volumes of water at different temperatures; gently add a little ink to the bottom and time until it has fully spread." } },
      { id: "proj", vi: "Dự án: làm chiếc cân", en: "Project: making a balance", icon: "⚖️", src: "3.7:9", lead: { en: "ends with", vi: "kết thúc bằng" },
        note: { vi: "Cuối chương: làm một chiếc cân dùng moment lực để tìm trọng lượng của các vật.", en: "End of the unit: make a balance that uses moments to find the weights of objects." }, n: [
        { vi: "Cân thời xưa", en: "The earliest balances", icon: "🏺", src: ["3.7:9.0", "3.7:9.1"], lead: { en: "began with", vi: "bắt đầu từ" },
          note: { vi: "Vật cần cân một bên, quả cân đã biết bên kia; hai bên cách điểm tựa bằng nhau nên moment bằng nhau khi hai trọng lượng bằng nhau.",
                  en: "The unknown weight on one side, known weights on the other; the distances from the pivot are equal, so the moments are equal when the weights are equal." } },
        { vi: "Trọng lượng ≠ khối lượng", en: "Weight ≠ mass", icon: "⚠️", src: "3.7:9.3", lead: { en: "needs care:", vi: "cần nhớ:" },
          note: { vi: "Trọng lượng là một lực; đừng nhầm với khối lượng. Moment phụ thuộc vào khoảng cách tới điểm tựa.",
                  en: "Weight is a force; do not confuse it with mass. A moment depends on the distance from the pivot." } }
      ] }
    ] }
  ] },
  links: [
    { a: "unb", b: "spd", vi: "làm thay đổi", en: "change the" },
    { a: "termv", b: "upline", vi: "vẽ thành", en: "is drawn as" },
    { a: "stat", b: "bal", vi: "được giữ bởi", en: "is kept by" },
    { a: "calcgr", b: "spdf", vi: "dùng", en: "uses" },
    { a: "nm", b: "nm2", vi: "≠", en: "≠" },
    { a: "momeq", b: "preq", vi: "so sánh với", en: "compare with" },
    { a: "wt", b: "camel", vi: "được trải ra nhờ", en: "is spread out by" },
    { a: "seesaw", b: "proj", vi: "là ý tưởng của", en: "is the idea of" },
    { a: "liqp", b: "rand", vi: "là do", en: "comes from" },
    { a: "hot", b: "tdiff", vi: "cùng lý do với", en: "same cause as" },
    { a: "high", b: "conc", vi: "nghĩa là thấp hơn", en: "means lower" },
    { a: "coll", b: "pr", vi: "tạo ra", en: "makes" }
  ]
});
