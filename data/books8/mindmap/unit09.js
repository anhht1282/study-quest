// 🧠 Concept map — Unit 9 Magnetism (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 9, full: true,
  // Only equipment lists, the book's own questions, the plan-your-own task and the group project
  skip: [
    "9.1:9.0", "9.1:9.3", "9.1:10.4",
    "9.2:10.0", "9.2:11.3",
    "9.3:10.0", "9.3:10.4",
    "9.4:8.0", "9.4:9.2", "9.4:10", "9.4:11"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    field: { fig: "9.1:2", steps: [3, 4] },
    lines: { fig: "9.1:4", steps: [2, 3, null, 4] },
    cneed: { fig: "9.1:7" },
    force: { fig: "9.1:8", steps: [2, 4] },
    dtest: { fig: "9.1:10", steps: [2, 5, null] },
    ebar: { fig: "9.2:5", steps: [2] },
    flip: { fig: "9.2:9", steps: [3] },
    build: { fig: "9.3:4", steps: [1, 0, 2, 3, 2] },
    make3: { fig: "9.3:10", steps: [1, 4, null] },
    factors: { fig: "9.4:1", steps: [1, 2, 3] }
  },
  root: { vi: "Từ học", en: "Magnetism", icon: "🧲",
    note: { vi: "Nam châm, từ trường quanh nó, Trái Đất như một nam châm khổng lồ, và nam châm điện bật tắt được.",
            en: "Magnets, the fields around them, the Earth as a giant magnet, and electromagnets you can switch on and off." },
    n: [
    // ───────────── 9.1 Magnetic fields ─────────────
    { id: "f91", vi: "Từ trường", en: "Magnetic fields", icon: "🌀", sec: "9.1",
      note: { vi: "Quanh mỗi nam châm có một **từ trường (magnetic field)**; ta biểu diễn nó bằng đường sức từ.",
              en: "Every magnet has a **magnetic field** around it; we show it with field lines." }, n: [
      { id: "mag", vi: "Nam châm", en: "Magnet", icon: "🧲", src: ["9.1:0", "9.1:0.0"], lead: { en: "surround a", vi: "bao quanh" },
        note: { vi: "**Nam châm (magnet)** là vật hút được các vật liệu **có từ tính (magnetic)**.",
                en: "A **magnet** is an object that attracts **magnetic** materials." }, n: [
        { id: "mmat", vi: "Vật liệu có từ tính", en: "Magnetic materials", icon: "🔩", src: "9.1:0.1", lead: { en: "attracts", vi: "hút" },
          note: { vi: "Chỉ bốn kim loại: sắt, thép, nickel và cobalt.", en: "Only four metals: iron, steel, nickel and cobalt." } },
        { vi: "Ghim giấy bằng thép", en: "Steel paperclips", icon: "📎", src: "9.1:0.2", lead: { en: "picks up", vi: "nhấc được" },
          note: { vi: "Ghim làm bằng thép nên bị hút; ghim bám nhiều nhất ở hai đầu thanh nam châm.",
                  en: "Paperclips are steel, so they are attracted; most of them cling to the two ends of a bar magnet." } },
        { id: "poles", vi: "Hai cực N và S", en: "Two poles, N and S", icon: "🔴", src: ["9.1:1", "9.1:1.0"], lead: { en: "has", vi: "có" },
          note: { vi: "Mỗi nam châm có cực Bắc (N, north) và cực Nam (S, south); trên sơ đồ ghi bằng chữ N và S.",
                  en: "Every magnet has a north pole (N) and a south pole (S); diagrams label them N and S." } }
      ] },
      { id: "field", vi: "Vùng tác dụng của nam châm", en: "Area where a magnet acts", icon: "🌐", src: ["9.1:2", "9.1:2.1"], lead: { en: "are the", vi: "là" },
        note: { vi: "**Từ trường (magnetic field)**: vùng quanh nam châm, nơi phát hiện được tác dụng của nó. Ghim trong vùng này bị hút, ngoài vùng thì không.",
                en: "A **magnetic field** is the area around a magnet where its effects can be detected. A clip inside it is attracted; outside, it is not." }, n: [
        { vi: "Ghim gần thì bị hút", en: "Near clip pulled, far not", icon: "📏", src: "9.1:2.0", lead: { en: "is shown by", vi: "thấy được qua" },
          note: { vi: "Ghim ở gần một cực thì bị hút; dịch ghim ra xa dần thì đến lúc nó thôi bị hút.",
                  en: "A clip near a pole is pulled in; move it further away and at some point it is no longer attracted." } },
        { vi: "Mạnh nhất ở hai cực", en: "Strongest at the poles", icon: "💪", src: "9.1:2.2", lead: { en: "is", vi: "thì" },
          note: { vi: "Mọi nam châm đều có từ trường; từ trường mạnh nhất ở hai cực.", en: "Every magnet has a field around it, and the field is strongest at the poles." } }
      ] },
      { id: "detect", vi: "Hai cách phát hiện", en: "Two ways to detect it", icon: "🔍", src: "9.1:3", lead: { en: "are found in", vi: "được tìm theo" },
        note: { vi: "Cách 1: xem một vật có từ tính có bị hút dịch chuyển không. Cách 2: dùng **la bàn (compass)**.",
                en: "Way 1: see whether a magnetic object moves because it is attracted. Way 2: use a **compass**." }, n: [
        { id: "comp", vi: "La bàn", en: "Compass", icon: "🧭", src: ["9.1:3.0", "9.1:3.1"], lead: { en: "uses a", vi: "dùng" },
          note: { vi: "La bàn có một kim đã nhiễm từ quay tự do; kim quay và chỉ theo hướng của từ trường.",
                  en: "A compass has a magnetised needle that turns freely; it turns to point in the direction of the field." }, n: [
          { vi: "Ứng dụng la bàn", en: "Compass app", icon: "📱", src: "9.1:3.2", lead: { en: "is also in a", vi: "cũng có trong" },
            note: { vi: "Một số thiết bị di động như điện thoại có ứng dụng la bàn.", en: "Some mobile devices, such as phones, have a compass app." } }
        ] }
      ] },
      { id: "lines", vi: "Đường sức từ", en: "Magnetic field lines", icon: "〰️", src: "9.1:4", lead: { en: "are drawn as", vi: "được vẽ bằng" },
        note: { vi: "Vẽ **đường sức từ (magnetic field lines)** quanh nam châm để biểu diễn từ trường.",
                en: "**Magnetic field lines** are drawn around a magnet to show its field." }, n: [
        { vi: "Bốn quy tắc vẽ", en: "Four drawing rules", icon: "📐", src: ["9.1:4.0", "9.1:4.1", "9.1:4.2", "9.1:4.3"], lead: { en: "follow", vi: "tuân theo" },
          note: { vi: "1. Nối hai cực khác tên. 2. Mũi tên chỉ từ N → S. 3. Các đường không chạm nhau. 4. Các đường không cắt nhau.",
                  en: "1. Join opposite poles. 2. Arrows point from N → S. 3. Lines never touch. 4. Lines never cross." } },
        { id: "bar", vi: "Quanh nam châm thẳng", en: "Around a bar magnet", icon: "🟥", src: ["9.1:5", "9.1:5.0"], lead: { en: "take a shape", vi: "có hình dạng" },
          note: { vi: "Đường sức đi ra từ N, vòng quanh hai bên rồi vào S; ở hai đầu có đường đi thẳng ra xa.",
                  en: "Lines leave N, loop round both sides and enter S; at each end some lines go straight out." } },
        { vi: "Quanh nam châm chữ U", en: "Around a horseshoe magnet", icon: "🧲", src: "9.1:5.1", lead: { en: "differ", vi: "khác đi" },
          note: { vi: "Giữa hai cực, đường sức gần như thẳng, song song, đi từ N sang S; phía ngoài thì cong vòng.",
                  en: "Between the poles the lines are almost straight and parallel, from N to S; outside they curve round." } },
        { id: "close", vi: "Càng sít càng mạnh", en: "Closer lines, stronger field", icon: "📈", src: ["9.1:6", "9.1:6.0"], lead: { en: "show strength", vi: "cho biết độ mạnh" },
          note: { vi: "Đường sức càng sít nhau thì từ trường càng mạnh; chỗ sít nhất là chỗ mạnh nhất.",
                  en: "The closer together the lines, the stronger the field; where they are closest, it is strongest." }, n: [
          { vi: "Nam châm mạnh hơn", en: "A stronger magnet", icon: "💪", src: "9.1:6.1", lead: { en: "is seen in", vi: "thấy ở" },
            note: { vi: "Nam châm mạnh hơn có đường sức sít nhau hơn và lan ra xa hơn.",
                    en: "A stronger magnet has field lines that are closer together and spread further out." } }
        ] }
      ] },
      { id: "cneed", vi: "Kim la bàn theo đường sức", en: "Needle follows field lines", icon: "🧭", src: ["9.1:7", "9.1:7.0", "9.1:7.1"], lead: { en: "turn a", vi: "làm quay" },
        note: { vi: "Đặt trong từ trường, kim la bàn chỉ dọc theo đường sức tại chỗ đó, như năm la bàn nhỏ quanh một nam châm thẳng.",
                en: "In a field, a compass needle lines up with the field line where it is, like five small compasses round a bar magnet." } },
      { id: "force", vi: "Hút và đẩy", en: "Attract and repel", icon: "↔️", src: ["9.1:8", "9.1:8.0"], lead: { en: "cause", vi: "gây ra" },
        note: { vi: "Cực khác tên hút nhau; cực cùng tên đẩy nhau. N–N đẩy, S–S đẩy, N–S hút. Lý do: từ trường của mỗi nam châm.",
                en: "Opposite poles attract; like poles repel. N–N repel, S–S repel, N–S attract. The reason: each magnet's field." }, n: [
        { id: "opp", vi: "Cực khác tên N–S", en: "Opposite poles N–S", icon: "🤝", src: "9.1:8.1", lead: { en: "pulls", vi: "kéo" },
          note: { vi: "Giữa hai cực khác tên, các đường sức đều cùng một hướng – hai nam châm hút nhau.",
                  en: "Between opposite poles the field lines all point the same way – the magnets attract." } },
        { id: "like", vi: "Cực cùng tên", en: "Like poles N–N or S–S", icon: "🙅", src: "9.1:8.2", lead: { en: "pushes", vi: "đẩy" },
          note: { vi: "Khi **các cực cùng tên (like poles)** đối diện, đường sức ở giữa chỉ ngược hướng nhau – hai nam châm đẩy nhau ra xa.",
                  en: "When **like poles** face each other, the lines in the middle point opposite ways – the magnets push apart." } }
      ] },
      { id: "filings", vi: "Mạt sắt", en: "Iron filings", icon: "✨", src: "9.1:9", lead: { en: "are shown by", vi: "hiện ra nhờ" },
        note: { vi: "Hoạt động 9.1.1: mạt sắt (iron filings) tự xếp theo hình từ trường của nam châm.",
                en: "Activity 9.1.1: iron filings line up to show the pattern of a magnet's field." }, n: [
        { vi: "Cẩn thận với mạt sắt", en: "Care with filings", icon: "⚠️", src: "9.1:9.1", lead: { en: "need", vi: "cần" },
          note: { vi: "Mạt sắt sắc, có thể đâm vào da; đừng để chúng dính vào nam châm vì rất khó gỡ.",
                  en: "Filings are sharp and can get into skin; keep them off the magnet, as they are very hard to remove." } },
        { vi: "Bìa, giấy, rắc, gõ nhẹ", en: "Card, paper, sprinkle, tap", icon: "🪄", src: "9.1:9.2", lead: { en: "→ steps", vi: "→ các bước" },
          note: { vi: "Đặt nam châm vào lỗ trên tấm bìa, phủ giấy lên, rắc mạt sắt mỏng đều rồi gõ nhẹ tờ giấy.",
                  en: "Set the magnet in a hole in a card, lay paper on top, sprinkle filings thinly and evenly, then tap the paper." } },
        { vi: "Dọn dẹp, thử hai nam châm", en: "Tidy up, try two magnets", icon: "🧹", src: "9.1:9.4", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Nhấc giấy thẳng lên, uốn thành máng đổ mạt sắt về hộp. Mở rộng: đặt hai cực cùng tên, rồi khác tên đối diện.",
                  en: "Lift the paper straight up and fold it into a chute to pour the filings back. Extension: face like poles, then opposite poles." } }
      ] },
      { id: "dtest", vi: "Đo khoảng cách d", en: "Measuring distance d", icon: "📏", src: ["9.1:10", "9.1:10.1"], lead: { en: "are measured by", vi: "được đo bằng" },
        note: { vi: "Đẩy ghim thật chậm về phía một cực; d là khoảng cách lúc ghim bắt đầu bị hút. Đo ba lần.",
                en: "Slide a clip very slowly towards a pole; d is the distance when the clip starts to be attracted. Measure three times." }, n: [
        { vi: "Bàn nhẵn, thước, ghim", en: "Smooth bench, ruler, clip", icon: "📐", src: "9.1:10.0", lead: { en: "uses a", vi: "dùng" },
          note: { vi: "Làm theo cặp hoặc nhóm ba; đặt nam châm, thước và ghim trên mặt nhẵn; ghi cực nào hướng về ghim.",
                  en: "Work in pairs or threes; lay the magnet, ruler and clip on a smooth surface; note which pole faces the clip." } },
        { vi: "Lặp lại với cực kia", en: "Repeat with the other pole", icon: "🔁", src: "9.1:10.2", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Xoay nam châm cho cực kia hướng về ghim và làm lại; còn thời gian thì thử nam châm khác.",
                  en: "Turn the magnet so the other pole faces the clip and repeat; if there is time, try other magnets." } },
        { vi: "Cực không ghi chữ", en: "Poles not labelled", icon: "❔", src: "9.1:10.3", lead: { en: "may have", vi: "có thể gặp" },
          note: { vi: "Nếu nam châm không ghi N, S, sách để em tự nghĩ cách nhận ra cực nào là cực nào.",
                  en: "If the magnet has no N and S marks, the book asks you to think of your own way to tell the poles apart." } }
      ] }
    ] },

    // ───────────── 9.2 The Earth as a giant magnet ─────────────
    { id: "earth", vi: "Trái Đất – nam châm khổng lồ", en: "Earth as a giant magnet", icon: "🌍", sec: "9.2",
      note: { vi: "Trái Đất có từ trường giống một nam châm thẳng khổng lồ; la bàn dựa vào nó để chỉ hướng.",
              en: "The Earth has a field like a giant bar magnet; a compass uses it to show direction." }, n: [
      { id: "lode", vi: "Đá nam châm", en: "Lodestone", icon: "🪨", src: ["9.2:0", "9.2:0.0"], lead: { en: "was found in", vi: "được thấy ở" },
        note: { vi: "Chuyện kể khoảng 4000 năm trước, đinh giày của người chăn cừu Magnes dính vào đá nam châm (lodestone), chứa magnetite.",
                en: "The story goes that about 4000 years ago the shoe nails of a shepherd, Magnes, stuck to lodestone, a rock containing magnetite." }, n: [
        { vi: "Có sẵn trong tự nhiên", en: "Naturally occurring", icon: "🌿", src: "9.2:0.1", lead: { en: "is", vi: "là" },
          note: { vi: "Magnetite là nam châm **có sẵn trong tự nhiên (naturally occurring)**: không do con người làm ra.",
                  en: "Magnetite is a **naturally occurring** magnet: it is not made by people." } },
        { vi: "Người Hy Lạp và Trung Quốc", en: "Greeks and Chinese", icon: "📜", src: "9.2:0.2", lead: { en: "was studied by", vi: "được nghiên cứu" },
          note: { vi: "Cả người Hy Lạp và người Trung Quốc đều bắt đầu tìm hiểu các tính chất từ.",
                  en: "Both the Greeks and the Chinese began to study magnetic properties." } },
        { id: "first", vi: "La bàn đầu tiên", en: "The first compass", icon: "🥄", src: ["9.2:1", "9.2:1.0", "9.2:1.1"], lead: { en: "led to", vi: "dẫn tới" },
          note: { vi: "Người Trung Quốc thả nổi một kim đá nam châm: nó luôn quay về cùng một hướng, một đầu chỉ bắc, đầu kia chỉ nam.",
                  en: "The Chinese floated a lodestone needle: it always turned the same way, one end north and the other south." }, n: [
          { vi: "Thìa đá nam châm", en: "Lodestone spoon", icon: "🥄", src: "9.2:1.2", lead: { en: "was shaped as a", vi: "có dạng" },
            note: { vi: "La bàn đầu tiên (khoảng năm 200 trước Công nguyên): chiếc thìa đá nam châm đặt trên đế khắc các hướng.",
                    en: "The first compasses (about 200 BCE) were a lodestone spoon on a base marked with directions." } }
        ] }
      ] },
      { id: "mnorth", vi: "Cực Bắc từ", en: "Magnetic north", icon: "🧭", src: ["9.2:2", "9.2:2.0"], lead: { en: "draws needles to", vi: "kéo kim chỉ về" },
        note: { vi: "Kim la bàn chỉ về **cực Bắc từ (magnetic north)**, ở gần nhưng không trùng cực Bắc địa lí.",
                en: "A compass needle points to **magnetic north**, close to but not exactly at geographic north." }, n: [
        { id: "gnorth", vi: "Cực Bắc địa lí", en: "Geographic north", icon: "🌐", src: ["9.2:6", "9.2:6.0", "9.2:6.1"], lead: { en: "≠", vi: "≠" },
          note: { vi: "**Cực Bắc địa lí (geographic north)** là nơi trục quay đi qua – trục là đường tưởng tượng Trái Đất quay quanh. Bắc từ là cực từ gần nó.",
                  en: "**Geographic north** is where the spin axis, the imaginary line the Earth spins around, passes. Magnetic north is the pole near it." } },
        { vi: "Dịch chuyển chậm", en: "Moves slowly", icon: "🐢", src: "9.2:2.1", lead: { en: "is", vi: "thì" },
          note: { vi: "Cực Bắc từ dịch chuyển rất chậm; hiện nay nó ở Bắc Băng Dương, phía bắc Alaska.",
                  en: "Magnetic north moves very slowly; today it is in the Arctic Ocean, north of Alaska." } }
      ] },
      { id: "nav", vi: "Định hướng", en: "Navigation", icon: "⛵", src: ["9.2:3", "9.2:3.0"], lead: { en: "helps with", vi: "giúp" },
        note: { vi: "La bàn giúp **định hướng (navigate)** trên biển, trên sa mạc: em luôn biết mình đang quay mặt về hướng nào.",
                en: "A compass helps people **navigate** at sea or in deserts: you always know which way you are facing." }, n: [
        { vi: "Tàu và máy bay", en: "Ships and planes", icon: "🚢", src: ["9.2:3.1", "9.2:3.2"], lead: { en: "still guides", vi: "vẫn dẫn đường" },
          note: { vi: "Dù có satnav, tàu và máy bay vẫn dùng la bàn từ (satnav không dùng từ trường). Trên tàu, la bàn hình cái bát ở buồng lái.",
                  en: "Even with satnav, ships and planes still use magnetic compasses (satnav does not use the field). On a ship it is a bowl on the bridge." } },
        { id: "birds", vi: "Chim di cư", en: "Migrating birds", icon: "🐦", src: ["9.2:4", "9.2:4.0"], lead: { en: "also guides", vi: "cũng dẫn đường" },
          note: { vi: "Một số loài động vật, ví dụ chim bay rất xa, dùng từ trường Trái Đất để tìm đường.",
                  en: "Some animals, such as birds that fly very long distances, use the Earth's field to find their way." } }
      ] },
      { id: "ebar", vi: "Giống nam châm thẳng", en: "Like a bar magnet", icon: "🧲", src: ["9.2:5", "9.2:5.0"], lead: { en: "has a field", vi: "có từ trường" },
        note: { vi: "Từ trường Trái Đất giống từ trường của một nam châm thẳng; đường sức hướng về phía cực Bắc.",
                en: "The Earth's field is like a bar magnet's; the field lines point towards the North Pole." }, n: [
        { id: "ssouth", vi: "Cực Nam từ ở phía bắc", en: "A south pole in the north", icon: "🔵", src: "9.2:5.1", lead: { en: "has", vi: "có" },
          note: { vi: "Đường sức đi từ N vào S, nên gần cực Bắc địa lí thực ra là một cực Nam từ (magnetic south pole).",
                  en: "Field lines go from N into S, so near geographic north there is really a magnetic south pole." } }
      ] },
      { id: "aurora", vi: "Ánh sáng trên trời đêm", en: "Lights in the night sky", icon: "🌌", src: ["9.2:7", "9.2:7.0"], lead: { en: "causes", vi: "gây ra" },
        note: { vi: "Hạt từ Mặt Trời đi vào vùng từ trường mạnh hơn gần hai cực và làm bầu trời phát sáng.",
                en: "Particles from the Sun enter the stronger field near the poles and make the sky glow." } },
      { id: "core", vi: "Sinh ra từ lõi", en: "Made in the core", icon: "🔥", src: "9.2:8", lead: { en: "comes from", vi: "đến từ" },
        note: { vi: "Từ trường Trái Đất bắt nguồn từ lõi chứ không phải từ đá có từ tính.",
                en: "The Earth's field comes from its core, not from magnetic rocks." }, n: [
        { vi: "Ý cũ: đá có từ tính", en: "Old idea: magnetic rock", icon: "🪨", src: ["9.2:8.0", "9.2:8.1"], lead: { en: "replaced an", vi: "thay cho" },
          note: { vi: "Xưa người ta nghĩ Trái Đất gần như toàn đá có từ tính; nay biết nhiệt độ rất cao trong lòng đất làm đá mất từ tính.",
                  en: "People once thought the Earth was nearly all magnetic rock; now we know the great heat deep inside makes rock lose its magnetism." } },
        { id: "fe", vi: "Lõi sắt và nickel", en: "Iron and nickel core", icon: "⚙️", src: "9.2:8.2", lead: { en: "is mostly", vi: "chủ yếu là" },
          note: { vi: "Lõi chủ yếu là sắt, có ít nickel; nhiệt trong lõi được cho là làm lõi liên tục tạo ra từ trường – lý do chính xác vẫn đang tìm hiểu.",
                  en: "The core is mostly iron with some nickel; its heat is thought to keep making the field – the exact reason is still being studied." } }
      ] },
      { id: "flip", vi: "Từ trường đảo chiều", en: "Field reversals", icon: "🔄", src: ["9.2:9", "9.2:9.0", "9.2:9.1"], lead: { en: "goes through", vi: "trải qua" },
        note: { vi: "Lần đảo chiều gần nhất khoảng 500 000 năm trước. Cực Bắc từ dịch khoảng 60 km mỗi năm, có thể do lõi ngoài lỏng chuyển động.",
                en: "The last reversal was about 500 000 years ago. Magnetic north moves about 60 km a year, perhaps because the liquid outer core moves." }, n: [
        { vi: "Số đường băng", en: "Runway numbers", icon: "✈️", src: "9.2:9.2", lead: { en: "changes", vi: "làm đổi" },
          note: { vi: "Đường băng được đánh số theo góc so với bắc từ (số 23 = 230°); bắc từ dịch chuyển nên đôi khi phải đổi số.",
                  en: "Runways are numbered by their angle from magnetic north (23 = 230°); as magnetic north moves, numbers sometimes change." } }
      ] },
      { id: "mkcomp", vi: "Tự làm la bàn", en: "Make your own compass", icon: "🧪", src: ["9.2:10", "9.2:11"], lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Thí nghiệm hai phần: một nam châm treo tự do, rồi một chiếc kim nhiễm từ thả nổi.",
                en: "A two-part investigation: a freely hanging magnet, then a magnetised needle that floats." }, n: [
        { vi: "Treo nam châm thẳng", en: "Hang a bar magnet", icon: "🪢", src: ["9.2:10.1", "9.2:10.2"], lead: { en: "→ part 1", vi: "→ phần 1" },
          note: { vi: "Treo nam châm nằm ngang bằng dây nhẹ, xa nam châm và vật sắt lớn; ghi hướng nó dừng, rồi thử ở chỗ khác.",
                  en: "Hang the magnet level on light thread, away from other magnets and big iron objects; record where it stops, then try another spot." } },
        { id: "needle", vi: "Kim nổi trên nước", en: "Floating needle", icon: "🪡", src: ["9.2:11.0", "9.2:11.1", "9.2:11.2"], lead: { en: "→ part 2", vi: "→ phần 2" },
          note: { vi: "Vuốt một cực nam châm dọc kim nhiều lần theo một chiều; đặt kim lên miếng xốp nổi trong bát nước không có từ tính; ghi hướng.",
                  en: "Stroke one pole of a magnet along a needle many times, one way; lay it on cork floating in a non-magnetic bowl of water; record its direction." } }
      ] }
    ] },

    // ───────────── 9.3 Electromagnets ─────────────
    { id: "em3", vi: "Nam châm điện", en: "Electromagnets", icon: "🔌", sec: "9.3",
      note: { vi: "**Nam châm điện (electromagnet)**: dùng dòng điện để làm vật liệu có từ tính nhiễm từ; bật tắt được.",
              en: "An **electromagnet** uses an electric current to magnetise a magnetic material; it can be switched on and off." }, n: [
      { id: "mmat3", vi: "Vật liệu có từ tính", en: "Magnetic materials", icon: "🔩", src: ["9.3:0", "9.3:0.0", "9.3:0.1"], lead: { en: "start from", vi: "bắt đầu từ" },
        note: { vi: "Vật liệu bị nam châm hút: sắt, nickel, cobalt và thép (thép là hỗn hợp chứa phần lớn là sắt).",
                en: "Materials attracted to a magnet: iron, nickel, cobalt and steel (steel is a mixture that is mostly iron)." }, n: [
        { id: "magd", vi: "Nhiễm từ", en: "Magnetised", icon: "🪄", src: ["9.3:1", "9.3:1.0"], lead: { en: "can be", vi: "có thể bị" },
          note: { vi: "Bị **nhiễm từ (magnetised)** là biến thành nam châm; mọi nam châm em dùng đều làm ra theo cách đó.",
                  en: "To be **magnetised** is to be turned into a magnet; every magnet you have used was made this way." } }
      ] },
      { id: "perm", vi: "Nam châm vĩnh cửu", en: "Permanent magnet", icon: "🧲", src: ["9.3:2", "9.3:2.0"], lead: { en: "≠", vi: "≠" },
        note: { vi: "**Nam châm vĩnh cửu (permanent magnet)** lúc nào cũng có từ trường; không thể tắt rồi bật lại.",
                en: "A **permanent magnet** always has its field; you cannot switch it off and on again." } },
      { id: "build", vi: "Cuộn dây + lõi + dòng điện", en: "Coil + core + current", icon: "🧩", src: ["9.3:3", "9.3:3.0", "9.3:4"], lead: { en: "is built from", vi: "được làm từ" },
        note: { vi: "Dây dẫn quấn thành cuộn quanh một lõi có từ tính như sắt; cho dòng điện chạy qua thì lõi nhiễm từ.",
                en: "Wire wrapped into a coil around a core of magnetic material such as iron; a current through it magnetises the core." }, n: [
        { id: "coil", vi: "Cuộn dây", en: "Coil", icon: "🌀", src: "9.3:4.0", lead: { en: "has a", vi: "có" },
          note: { vi: "**Cuộn dây (coil)**: phần dây được quấn quanh lõi.", en: "The **coil** is the wire that is wrapped round." } },
        { id: "core3", vi: "Lõi", en: "Core", icon: "🔩", src: "9.3:4.0", lead: { en: "+", vi: "+" },
          note: { vi: "**Lõi (core)**: vật liệu có từ tính nằm giữa cuộn dây, ví dụ sắt.", en: "The **core** is the magnetic material in the middle of the coil, such as iron." } },
        { vi: "Có dòng điện: nhiễm từ", en: "Current on: magnetised", icon: "⚡", src: "9.3:4.1", lead: { en: "→ switch on", vi: "→ bật điện" },
          note: { vi: "Khi có dòng điện chạy qua cuộn dây, lõi bị nhiễm từ.", en: "When a current flows in the coil, the core is magnetised." } },
        { vi: "Ngắt điện: gần hết từ", en: "Current off: almost none", icon: "💤", src: "9.3:4.2", lead: { en: "→ switch off", vi: "→ ngắt điện" },
          note: { vi: "Ngắt dòng điện thì lõi mất gần hết từ tính.", en: "When the current is switched off, the core loses almost all its magnetism." } },
        { vi: "Đinh sắt và pin", en: "Iron nail and a cell", icon: "🔋", src: "9.3:4.3", lead: { en: "is simplest as", vi: "đơn giản nhất là" },
          note: { vi: "Loại đơn giản nhất: đinh sắt làm lõi, quấn cuộn dây, hai đầu dây nối với một pin (cell).",
                  en: "The simplest kind: an iron nail as the core, a coil round it, the two wire ends joined to a cell." } }
      ] },
      { id: "epoles", vi: "Hai cực", en: "Two poles", icon: "🧭", src: "9.3:5", lead: { en: "has", vi: "có" },
        note: { vi: "Nam châm điện có hai cực như nam châm thẳng; tìm cực bằng la bàn hoặc nam châm thẳng đã biết cực.",
                en: "An electromagnet has two poles like a bar magnet; find them with a compass or a bar magnet with known poles." }, n: [
        { vi: "Thử bằng la bàn", en: "Test with a compass", icon: "🧭", src: "9.3:5.0", lead: { en: "are found by", vi: "tìm được bằng" },
          note: { vi: "La bàn chỉ dọc theo đường sức nên chỉ về phía cực Nam.", en: "A compass points along the field lines, so it points towards the south pole." } },
        { vi: "Thử bằng nam châm thẳng", en: "Test with a bar magnet", icon: "🧲", src: "9.3:5.1", lead: { en: "are checked by", vi: "kiểm tra bằng" },
          note: { vi: "Khác tên hút, cùng tên đẩy: đưa một cực đã biết lại gần là biết cực của nam châm điện.",
                  en: "Opposites attract, likes repel: bring a known pole near and you can tell the electromagnet's pole." } },
        { id: "rev", vi: "Đảo cực", en: "Reversing the poles", icon: "🔁", src: ["9.3:6", "9.3:6.0", "9.3:6.1"], lead: { en: "can swap by", vi: "đảo được nhờ" },
          note: { vi: "Hai cách: quấn cuộn dây theo chiều ngược lại, hoặc đảo hai đầu nối vào pin (nguồn điện).",
                  en: "Two ways: wind the coil the other way round, or swap the connections to the cell (power supply)." } }
      ] },
      { id: "uses", vi: "Ứng dụng", en: "Uses", icon: "🏭", src: "9.3:7", lead: { en: "are used in", vi: "được dùng trong" },
        note: { vi: "Dùng nam châm điện ở những nơi cần bật tắt từ trường – nam châm vĩnh cửu không làm được.",
                en: "Electromagnets are used where the field must switch on and off – a permanent magnet cannot do that." }, n: [
        { vi: "Cửa chống cháy", en: "Fire doors", icon: "🚪", src: "9.3:7.0", lead: { en: "hold open", vi: "giữ mở" },
          note: { vi: "Nam châm điện nối với chuông báo cháy giữ cửa mở; khi báo cháy, nam châm tắt và cửa đóng lại.",
                  en: "An electromagnet linked to the fire alarm holds the door open; when the alarm sounds, it switches off and the door closes." } },
        { vi: "Máy MRI", en: "MRI scanner", icon: "🏥", src: "9.3:7.1", lead: { en: "power an", vi: "chạy" },
          note: { vi: "Máy MRI (chụp cộng hưởng từ) dùng nam châm điện rất mạnh để tạo hình ảnh bên trong cơ thể.",
                  en: "An MRI (magnetic resonance imaging) scanner uses very strong electromagnets to make pictures of the inside of the body." } },
        { id: "scrap", vi: "Phân loại sắt vụn", en: "Sorting scrap metal", icon: "♻️", src: ["9.3:8", "9.3:8.0", "9.3:8.1"], lead: { en: "sort", vi: "phân loại" },
          note: { vi: "Hút sắt, thép; bỏ lại đồng, nhôm, kẽm (không có từ tính). Nhấc lên, chuyển đi, tắt điện để thả xuống.",
                  en: "They lift iron and steel and leave copper, aluminium and zinc (not magnetic). Lift, move, then switch off to drop." } },
        { vi: "Máy nướng bánh mì", en: "Toaster", icon: "🍞", src: ["9.3:9", "9.3:9.0"], lead: { en: "pop up a", vi: "làm bật" },
          note: { vi: "Nam châm điện giữ giỏ bánh khi ấn xuống; bộ hẹn giờ tắt nó và giỏ bật lên cùng bánh đã nướng.",
                  en: "An electromagnet holds the bread basket down; a timer switches it off and the basket pops up with the toast." } },
        { vi: "Chuông điện", en: "Electric bell", icon: "🔔", src: "9.3:9.1", lead: { en: "ring an", vi: "làm kêu" },
          note: { vi: "Nam châm kéo búa gõ chuông, chuyển động đó làm hở mạch, búa bật ra, mạch kín lại… lặp lại tới khi tắt nguồn.",
                  en: "The magnet pulls the hammer onto the bell, which breaks the circuit, the hammer springs back, the circuit closes… until switched off." } },
        { vi: "Động cơ điện", en: "Electric motor", icon: "⚙️", src: "9.3:9.2", lead: { en: "turn an", vi: "làm quay" },
          note: { vi: "Động cơ điện dùng nam châm điện để chuyển năng lượng điện thành động năng (kinetic energy).",
                  en: "A motor uses electromagnets to change electrical energy into kinetic energy." } }
      ] },
      { id: "make3", vi: "Tự làm nam châm điện", en: "Make an electromagnet", icon: "🛠️", src: "9.3:10", lead: { en: "are made in", vi: "được làm trong" },
        note: { vi: "Hoạt động 9.3.1: đinh sắt, dây bọc nhựa, pin và công tắc.", en: "Activity 9.3.1: an iron nail, plastic-coated wire, a cell and a switch." }, n: [
        { vi: "Quấn chặt quanh đinh", en: "Wind tightly round nail", icon: "🌀", src: "9.3:10.1", lead: { en: "→ first", vi: "→ trước tiên" },
          note: { vi: "Quấn dây thật chặt, phủ càng nhiều chiều dài đinh càng tốt; chừa hai đầu dây để nối pin.",
                  en: "Wind the wire tightly along as much of the nail as you can; leave enough wire at each end to reach the cell." } },
        { vi: "Nối mạch, thử ghim", en: "Connect, test with clips", icon: "📎", src: "9.3:10.2", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Nối cuộn dây với pin và công tắc; thử xem đầu nhọn của đinh có hút được ghim không.",
                  en: "Join the coil to the cell and switch; see whether the pointed end of the nail picks up paperclips." } },
        { vi: "Chỉ bật thật ngắn", en: "Switch on only briefly", icon: "⏱️", src: "9.3:10.3", lead: { en: "→ always", vi: "→ luôn nhớ" },
          note: { vi: "Bật trong thời gian ngắn nhất có thể, nếu không pin sẽ nhanh hết.", en: "Keep it on for as short a time as you can, or the cell runs down quickly." } }
      ] }
    ] },

    // ───────────── 9.4 Investigating electromagnets ─────────────
    { id: "inv", vi: "Tìm hiểu nam châm điện", en: "Investigating electromagnets", icon: "🔬", sec: "9.4",
      note: { vi: "Tìm xem điều gì làm nam châm điện mạnh hơn, và đo độ mạnh bằng cách đếm ghim.",
              en: "Find out what makes an electromagnet stronger, and measure its strength by counting paperclips." }, n: [
      { id: "three", vi: "Ba thứ cần có", en: "Three things needed", icon: "🧩", src: ["9.4:0", "9.4:0.0"], lead: { en: "starts from", vi: "bắt đầu từ" },
        note: { vi: "Một cuộn dây, một lõi có từ tính trong cuộn dây, và dòng điện chạy trong cuộn dây.",
                en: "A coil of wire, a magnetic core inside the coil, and an electric current in the coil." } },
      { id: "factors", vi: "Các yếu tố độ mạnh", en: "Factors of strength", icon: "🎛️", src: ["9.4:1", "9.4:1.0", "9.4:1.1"], lead: { en: "tests", vi: "thử" },
        note: { vi: "Ba thứ đó cho **các yếu tố (factors)** – hay biến số (variable): số vòng dây, vật liệu lõi, cường độ dòng điện.",
                en: "The three things give three **factors** – another word for variables: number of turns, core material, current." }, n: [
        { id: "turns", vi: "Nhiều vòng dây hơn", en: "More turns in the coil", icon: "🌀", src: ["9.4:2", "9.4:2.0"], lead: { en: "grows with", vi: "tăng theo" },
          note: { vi: "Càng nhiều vòng dây, nam châm càng mạnh. Thử: 15 vòng lên 20 vòng, giữ nguyên dòng điện và lõi.",
                  en: "More turns, stronger magnet. To test: go from 15 to 20 turns, keeping the current and core the same." } },
        { id: "curr", vi: "Dòng điện lớn hơn", en: "A bigger current", icon: "⚡", src: ["9.4:3", "9.4:3.0"], lead: { en: "rises with", vi: "tăng khi có" },
          note: { vi: "Dòng điện càng lớn, nam châm càng mạnh. Thử: thêm pin, giữ nguyên số vòng và lõi.",
                  en: "A bigger current, a stronger magnet. To test: add cells, keeping the turns and core the same." } },
        { id: "corem", vi: "Vật liệu làm lõi", en: "Core material", icon: "🔩", src: ["9.4:4", "9.4:4.0"], lead: { en: "depends on", vi: "phụ thuộc" },
          note: { vi: "Sắt và một số loại thép cho nam châm mạnh nhất. Thử: lõi sắt non thay lõi thép, giữ nguyên số vòng và dòng điện.",
                  en: "Iron and some steels make the strongest. To test: a soft iron core instead of steel, keeping turns and current the same." }, n: [
          { id: "soft", vi: "Sắt non", en: "Soft iron", icon: "🧈", src: ["9.4:5", "9.4:5.0", "9.4:5.1"], lead: { en: "is often", vi: "thường là" },
            note: { vi: "**Sắt non (soft iron)** dễ nhiễm từ và dễ **bị khử từ (demagnetised)** – mất từ tính. 'Non' nói về từ tính, không phải độ cứng.",
                    en: "**Soft iron** is easily magnetised and easily **demagnetised** (loses its magnetism). 'Soft' is about magnetism, not hardness." } }
        ] }
      ] },
      { id: "measure", vi: "Đo độ mạnh", en: "Measuring strength", icon: "⚖️", src: ["9.4:7", "9.4:7.0"], lead: { en: "is measured by", vi: "được đo bằng" },
        note: { vi: "Độ mạnh = lực tác dụng lên vật liệu có từ tính; cách dễ nhất: đếm số ghim nó nhấc và giữ được.",
                en: "Strength = the force on a magnetic material; the easiest way is to count how many paperclips it lifts and holds." } },
      { id: "record", vi: "Kỉ lục năm 2019", en: "Record magnet, 2019", icon: "🏆", src: ["9.4:6", "9.4:6.0", "9.4:6.1"], lead: { en: "reached a", vi: "đạt tới" },
        note: { vi: "Năm 2019: nam châm điện mạnh gấp 4500 lần nam châm thẳng ở trường, dùng điện nhiều hơn ba triệu bóng đèn.",
                en: "In 2019: an electromagnet 4500 times stronger than a school bar magnet, using more electricity than three million lamps." } },
      { id: "invest", vi: "Thí nghiệm", en: "The investigation", icon: "🧪", src: "9.4:8", lead: { en: "is tested in", vi: "được thử trong" },
        note: { vi: "Mỗi phần đổi một yếu tố, giữ nguyên các yếu tố khác, rồi đếm ghim.",
                en: "Each part changes one factor, keeps the others the same, then counts paperclips." }, n: [
        { vi: "Phần 1: số vòng dây", en: "Part 1: number of turns", icon: "🌀", src: "9.4:8.3", lead: { en: "→ part 1", vi: "→ phần 1" },
          note: { vi: "Đinh sắt làm lõi, bắt đầu 5 vòng; bật điện, đếm ghim; tắt, quấn thêm 5 vòng, đếm lại… tới khi hết chỗ quấn.",
                  en: "Iron nail core, start with 5 turns; switch on, count clips; switch off, add 5 more turns, count again… until no more fit." } },
        { vi: "Phần 2: vật liệu lõi", en: "Part 2: core material", icon: "✏️", src: ["9.4:9", "9.4:9.0", "9.4:9.1"], lead: { en: "→ part 2", vi: "→ phần 2" },
          note: { vi: "Giữ số vòng tối đa; thử lõi sắt rồi các lõi khác cùng đường kính (khỏi quấn lại); lặp lại mỗi phép đo.",
                  en: "Keep the most turns; test the iron core, then other cores of the same width (no rewinding); repeat each reading." } },
        { vi: "Nguồn d.c. có ngắt an toàn", en: "d.c. supply with cut-out", icon: "🔋", src: "9.4:8.1", lead: { en: "uses a", vi: "dùng" },
          note: { vi: "d.c.: dòng điện chạy một chiều như từ pin; bộ ngắt an toàn ngăn dòng điện quá lớn.",
                  en: "d.c. means current flowing one way, as from a cell; a safety cut-out stops the current getting too big." } },
        { vi: "Dây nóng thì tắt ngay", en: "Hot wire: switch off", icon: "🔥", src: "9.4:8.2", lead: { en: "needs care:", vi: "cần chú ý:" },
          note: { vi: "Chỉ bật thật ngắn để pin không nhanh hết; nếu dây trong cuộn nóng lên, tắt ngay và báo giáo viên.",
                  en: "Switch on only briefly so the cells last; if the coil wire gets hot, switch off at once and tell your teacher." } },
        { vi: "Lặp lại, bảng, đồ thị", en: "Repeat, table, line graph", icon: "📊", src: "9.4:8.4", lead: { en: "ends with", vi: "kết thúc bằng" },
          note: { vi: "Làm lại cả thí nghiệm (lần ba nếu kết quả khác); ghi bảng, tính số ghim trung bình, vẽ đồ thị đường, mô tả xu hướng.",
                  en: "Repeat the whole test (a third time if results differ); record a table, find the mean clips, draw a line graph, describe the trend." } }
      ] }
    ] },

    // ───────────── ⚠️ Common mistakes ─────────────
    { id: "traps", vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️",
      note: { vi: "Những chỗ học sinh hay hiểu sai trong chương này.", en: "Places where learners often go wrong in this unit." }, n: [
      { vi: "Không phải kim loại nào", en: "Not every metal", icon: "🥫", lead: { en: "≠", vi: "≠" },
        note: { vi: "Chỉ sắt, thép, nickel, cobalt có từ tính; đồng, nhôm, kẽm thì không – dù đều là kim loại.",
                en: "Only iron, steel, nickel and cobalt are magnetic; copper, aluminium and zinc are not – though they are metals." } },
      { vi: "Hút chưa chắc là nam châm", en: "Attracting ≠ a magnet", icon: "🤔", lead: { en: "includes", vi: "gồm" },
        note: { vi: "Một thanh sắt cũng hút nam châm. Chỉ có **đẩy** mới chứng tỏ cả hai vật đều là nam châm.",
                en: "A plain iron bar is attracted too. Only **repelling** proves that both objects are magnets." } },
      { vi: "Sắt non không mềm", en: "Soft iron is not soft", icon: "🧱", lead: { en: "warns:", vi: "lưu ý:" },
        note: { vi: "'Non' (soft) nói về việc dễ nhiễm từ và dễ mất từ, không phải sắt mềm như đất nặn.",
                en: "'Soft' means easy to magnetise and easy to demagnetise, not soft like modelling clay." } }
    ] }
  ] },
  links: [
    { a: "mmat", b: "mmat3", vi: "cùng nhóm với", en: "same group as" },
    { a: "comp", b: "nav", vi: "giúp", en: "makes possible" },
    { a: "bar", b: "ebar", vi: "cùng hình với", en: "same shape as" },
    { a: "opp", b: "ssouth", vi: "giải thích", en: "explains" },
    { a: "comp", b: "epoles", vi: "tìm ra", en: "finds" },
    { a: "magd", b: "needle", vi: "dùng trong", en: "is used in" },
    { a: "coil", b: "turns", vi: "được thử ở", en: "is tested in" },
    { a: "core3", b: "corem", vi: "được chọn ở", en: "is chosen by" },
    { a: "perm", b: "soft", vi: "≠", en: "≠" },
    { a: "fe", b: "mmat", vi: "là", en: "are" },
    { a: "scrap", b: "mmat", vi: "nhặt ra", en: "picks out" },
    { a: "dtest", b: "measure", vi: "so sánh với", en: "compare with" },
    { a: "close", b: "aurora", vi: "giải thích", en: "explains" }
  ]
});
