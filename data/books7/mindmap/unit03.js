// 🧠 Concept map — Unit 3 Forces and energy (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
// 7 sections → 7 branches, no room for a "Common mistakes" branch: the traps (⚠️) sit inside their sections.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 3, full: true,
  // Only pure class activities (sorting cards, storyboards, posters, models, self-assessment) or questions with no new fact
  skip: [
    "3.1:1.2", "3.1:1.3", "3.1:5.1", "3.1:5.2", "3.1:8.3", "3.1:8.4", "3.1:9", "3.1:11.1", "3.1:11.3",
    "3.2:8.1", "3.2:8.2", "3.2:9",
    "3.3:3.2", "3.3:4.1", "3.3:4.2", "3.3:7.1", "3.3:7.2", "3.3:8.3", "3.3:9.3",
    "3.4:8.3", "3.4:9", "3.4:10.0", "3.4:10.1", "3.4:10.3",
    "3.5:7.2", "3.5:10",
    "3.6:8.1", "3.6:8.3", "3.6:9", "3.6:11.1", "3.6:11.3",
    "3.7:0.1", "3.7:7.0", "3.7:7.1", "3.7:8.3", "3.7:10.2", "3.7:10.3", "3.7:11.3"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    contact: { fig: "3.1:4", steps: [0, 2, 3] },
    wm10: { fig: "3.1:7", steps: [0, 1, 2, 4] },
    clues: { fig: "3.2:2", steps: [3, 4, null, null] },
    clump: { fig: "3.2:6", steps: [1, 2, 3] },
    orbit: { fig: "3.3:2", steps: [2, 3, 4] },
    speed: { fig: "3.3:4", wide: true, steps: [1, 2, 4] },
    tforce: { fig: "3.4:4", steps: [1, 2, 3, null] },
    suntide: { fig: "3.4:5", wide: true, steps: [4] },
    energy: { extra: [{ type: "group", icon: "🔋", en: "Energy: store or transfer?", vi: "Năng lượng: dự trữ hay truyền đi?", fig: "3.5:6",
      of: ["kin", "chem", "elastic", "gpe", "elec", "sound", "light", "thermal"], steps: [1, 1, 2, 2, 3, 3, 3, 4], take: ["stores", "transfers"] }] },
    bus: { fig: "3.5:7", steps: [3, 5] },
    plant: { fig: "3.6:3", steps: [3, 4] },
    book: { fig: "3.6:7" },
    moto: { fig: "3.7:2", steps: [0, 1, 2] },
    wfire: { fig: "3.7:6", steps: [3, 4] }
  },
  root: { vi: "Lực và năng lượng", en: "Forces and energy", icon: "🚀",
    note: { vi: "Lực hấp dẫn giữ ta trên mặt đất, giữ hành tinh trên quỹ đạo và gây thủy triều; năng lượng được dự trữ, truyền đi và chuyển hóa.",
            en: "Gravity keeps us on the ground, planets in orbit and causes tides; energy is stored, transferred and changed." },
    n: [
    // ───────────── 3.1 Gravity, weight and mass ─────────────
    { id: "grav", vi: "Hấp dẫn, trọng lượng", en: "Gravity, weight and mass", icon: "🌍", sec: "3.1",
      note: { vi: "Lực hấp dẫn kéo mọi vật; trọng lượng là lực đó, khối lượng là lượng chất.", en: "Gravity pulls on everything; weight is that pull, mass is the amount of matter." }, n: [
      { id: "gravity", vi: "Lực hấp dẫn", en: "Gravity", icon: "🍎", src: "3.1:0", lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "Mọi vật đều gây **lực hấp dẫn (gravity)**; vật có **khối lượng (mass)** lớn như **Trái Đất (Earth)** gây lực hấp dẫn mạnh.",
                en: "Every object causes **gravity**; objects with a large **mass**, such as the **Earth**, cause strong gravity." }, n: [
        { vi: "Vật đang rơi", en: "Falling objects", icon: "⬇️", src: "3.1:0.0", lead: { en: "pulls down", vi: "kéo xuống" },
          note: { vi: "Thả một vật, nó rơi xuống đất – có thứ gì đó kéo nó xuống.", en: "Drop an object and it falls to the ground – something pulls it down." } },
        { vi: "Trái Đất khối lượng lớn", en: "The Earth's huge mass", icon: "🌍", src: "3.1:0.1", lead: { en: "is strong from", vi: "mạnh nhờ" },
          note: { vi: "Trái Đất có khối lượng rất lớn nên gây lực hấp dẫn mạnh.", en: "The Earth has a very large mass, so it causes strong forces of gravity." } },
        { vi: "Bút mực, bút chì", en: "Pens and pencils", icon: "✏️", src: "3.1:0.2", lead: { en: "is weak from", vi: "rất yếu ở" },
          note: { vi: "Vật nhỏ cũng gây lực hấp dẫn nhưng quá yếu, ta không thấy vật khác bị hút về chúng.",
                  en: "Small objects cause gravity too, but so weak that we never notice things being attracted to them." } },
        { vi: "Cả Mặt Trăng", en: "The Moon, too", icon: "🌙", src: "3.1:0.3", lead: { en: "also exists on", vi: "vẫn có trên" },
          note: { vi: "⚠️ Có người nghĩ Mặt Trăng không có lực hấp dẫn – sai: Mặt Trăng có khối lượng nên có lực hấp dẫn (yếu hơn).",
                  en: "⚠️ Some think there is no gravity on the Moon – wrong: the Moon has mass, so it has gravity (weaker)." } },
        { id: "centre", vi: "Tâm của vật", en: "The centre", icon: "🎯", src: ["3.1:1", "3.1:1.0"], lead: { en: "acts towards", vi: "hướng vào" },
          note: { vi: "**Lực hấp dẫn (force of gravity)** **hướng vào tâm (acts towards the centre)** của vật – ở mọi chỗ quanh Trái Đất.",
                  en: "The **force of gravity** **acts towards the centre** of the object – at every place around the Earth." }, n: [
          { vi: "Rơi thẳng về tâm", en: "A straight fall", icon: "📍", src: "3.1:1.1", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Thả một vật, nó rơi theo đường thẳng chỉ về tâm Trái Đất.", en: "A dropped object falls in a line pointing to the centre of the Earth." } }
        ] },
        { id: "dist", vi: "Càng xa càng yếu", en: "Weaker further away", icon: "📉", src: "3.1:2", lead: { en: "gets", vi: "trở nên" },
          note: { vi: "Càng ra xa một vật lớn như Trái Đất, lực hấp dẫn của nó càng yếu.", en: "The further you go from a large object such as the Earth, the weaker its gravity." }, n: [
          { vi: "Tàu vũ trụ rời Trái Đất", en: "A spacecraft leaving Earth", icon: "🚀", src: "3.1:2.0", lead: { en: "is felt by", vi: "thấy rõ ở" },
            note: { vi: "Bay ra xa Trái Đất, lực hấp dẫn của Trái Đất lên em nhỏ dần.", en: "Travelling away from Earth, the Earth's pull on you gets smaller." } }
        ] },
        { vi: "Khối lượng và khoảng cách", en: "Mass and distance", icon: "⚖️", src: "3.1:2.1", lead: { en: "depends on", vi: "phụ thuộc" },
          note: { vi: "Lực hấp dẫn phụ thuộc khối lượng của vật gây ra nó và khoảng cách tới vật đó.", en: "Gravity depends on the mass of the object causing it and how far away it is." } }
      ] },
      { id: "weight", vi: "Trọng lượng", en: "Weight", icon: "🏋️", src: "3.1:3", lead: { en: "on objects =", vi: "lên vật =" },
        note: { vi: "**Trọng lượng (weight)** là lực hấp dẫn tác dụng lên vật, đo bằng **niutơn (newtons)**, N.",
                en: "**Weight** is the force of gravity on an object, measured in **newtons**, N." }, n: [
        { vi: "Niutơn (N)", en: "Newtons (N)", icon: "📏", src: "3.1:3.1", lead: { en: "is measured in", vi: "đo bằng" },
          note: { vi: "Trọng lượng là một lực; đơn vị là niutơn (N).", en: "Weight is a force, and its unit is the newton (N)." } },
        { vi: "Nâng vật nặng", en: "Lifting heavy things", icon: "📦", src: "3.1:3.0", lead: { en: "makes hard", vi: "làm khó" },
          note: { vi: "Nâng vật nặng khó vì lực hấp dẫn kéo nó về tâm Trái Đất; nâng là kéo ngược lực hấp dẫn.",
                  en: "Lifting is hard because gravity pulls the object to the Earth's centre; lifting means pulling against gravity." } },
        { vi: "Quả táo, khoảng 1 N", en: "An apple, about 1 N", icon: "🍏", src: "3.1:3.2", lead: { en: "≈ 1 N for", vi: "≈ 1 N với" },
          note: { vi: "Trái Đất kéo quả táo với lực 1 N, nên cần lực 1 N để giữ nó.", en: "The Earth pulls an apple with 1 N, so you need 1 N to hold it." } },
        { vi: "Thanh tạ bị cong", en: "A weightlifter's bar", icon: "🏋️", src: "3.1:3.3", lead: { en: "can bend", vi: "làm cong" },
          note: { vi: "Lực hấp dẫn làm cong thanh tạ – thấy được tác dụng của lực.", en: "Gravity bends the bar – you can see the effect of the force." } },
        { id: "contact", vi: "Lực tiếp xúc", en: "Contact force", icon: "🪑", src: ["3.1:4", "3.1:4.1"], lead: { en: "is balanced by", vi: "cân bằng bởi" },
          note: { vi: "Mặt bàn đẩy ngược lên vật một **lực tiếp xúc (contact force)** bằng trọng lượng, nên vật nằm yên.",
                  en: "The desk pushes back up with a **contact force** equal to the weight, so the object rests." }, n: [
          { vi: "Sách 5 N trên bàn", en: "A 5 N book on a desk", icon: "📕", src: "3.1:4.0", lead: { en: "holds up", vi: "đỡ" },
            note: { vi: "Sách 5 N vẫn bị kéo xuống 5 N nhưng không lún qua bàn: bàn đẩy lên 5 N.", en: "A 5 N book is still pulled down by 5 N but does not sink through: the desk pushes up 5 N." } },
          { vi: "Hướng lên từ mặt đỡ", en: "Upwards from a surface", icon: "⬆️", src: "3.1:4.2", lead: { en: "pushes", vi: "đẩy" },
            note: { vi: "Lực tiếp xúc hướng lên từ mọi mặt đỡ một vật.", en: "The contact force acts upwards from any surface that supports an object." } },
          { vi: "Trọng lượng, khi đứng yên", en: "Weight, when still", icon: "🟰", src: "3.1:4.3", lead: { en: "=", vi: "=" },
            note: { vi: "Mặt đỡ không chuyển động thì lực tiếp xúc luôn bằng trọng lượng (khi em đứng hay ngồi ghế).",
                    en: "When the surface is not moving, the contact force always equals the weight (standing, or sitting on a chair)." } }
        ] },
        { vi: "Lún hoặc gãy", en: "Sinking or breaking", icon: "🕳️", src: "3.1:5", lead: { en: "can cause", vi: "có thể gây" },
          note: { vi: "Trọng lượng lớn hơn lực tiếp xúc thì mặt đỡ gãy hoặc vật lún xuống.", en: "If the weight is larger than the contact force, the surface breaks or the object sinks into it." }, n: [
          { vi: "Xe lún trong cát", en: "A car in sand", icon: "🚗", src: "3.1:5.0", lead: { en: "is seen in", vi: "thấy ở" },
            note: { vi: "Trọng lượng xe lớn hơn lực tiếp xúc của cát nên bánh xe lún.", en: "The car's weight is greater than the contact force from the sand, so the wheels sink." } },
          { vi: "Bùn sâu đẩy mạnh hơn", en: "Deeper mud pushes more", icon: "🟤", src: "3.1:5.3", lead: { en: "stops when", vi: "dừng khi" },
            note: { vi: "Mỗi bánh cần đỡ 24 000 N, bùn lúc đầu chỉ đẩy 2000 N; càng sâu bùn đẩy càng mạnh, tới khi bằng thì hết lún.",
                    en: "Each wheel needs 24 000 N; the mud first gives 2000 N. Its push grows with depth until it matches, then sinking stops." } }
        ] }
      ] },
      { id: "mass", vi: "Khối lượng", en: "Mass", icon: "🧺", src: ["3.1:6", "3.1:6.0"], lead: { en: "counts matter as", vi: "đo lượng chất" },
        note: { vi: "**Khối lượng (mass)** là **lượng (quantity)** chất trong vật, đo bằng **kilôgam (kilograms)**, kg. Trọng lượng đo bằng N.",
                en: "**Mass** is the **quantity** of matter in an object, measured in **kilograms**, kg. Weight is measured in N." }, n: [
        { vi: "Kilôgam (kg)", en: "Kilograms (kg)", icon: "🧮", src: "3.1:6.0", lead: { en: "is measured in", vi: "đo bằng" },
          note: { vi: "Khối lượng đo bằng kg; trọng lượng đo bằng N.", en: "Mass is measured in kg; weight in N." } },
        { vi: "“Túi nặng 10 kg” ✗", en: "'My bag weighs 10 kg' ✗", icon: "⚠️", src: ["3.1:6.1", "3.1:6.2"], lead: { en: "is confused in", vi: "bị nhầm trong" },
          note: { vi: "⚠️ Câu này sai: nói trọng lượng mà cho khối lượng. Đúng là: “Khối lượng túi của tôi là 10 kg”.",
                  en: "⚠️ Wrong: it talks about weight but gives a mass. Correct: 'The mass of my bag is 10 kg'." } }
      ] },
      { id: "wm10", vi: "W = m × 10", en: "W = m × 10", icon: "🔺", src: ["3.1:7", "3.1:7.0"], lead: { en: "are linked by", vi: "liên hệ qua" },
        note: { vi: "Trọng lượng (N) = khối lượng (kg) × 10 (N/kg). Có thể dùng **tam giác công thức (formula triangle)**.",
                en: "Weight (N) = mass (kg) × 10 (N/kg). You can use a **formula triangle**." }, n: [
        { vi: "10 N/kg trên Trái Đất", en: "10 N/kg on Earth", icon: "🌍", src: "3.1:7.2", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Lực hấp dẫn lên 1 kg cho biết độ mạnh của hấp dẫn: trên Trái Đất là 10 N, viết 10 N/kg.",
                  en: "The pull on 1 kg is the strength of gravity: on Earth 10 N, said '10 newtons per kilogram', written 10 N/kg." } },
        { vi: "Tam giác công thức", en: "Formula triangle", icon: "🔺", src: "3.1:7.1", lead: { en: "is solved by", vi: "giải bằng" },
          note: { vi: "Che phần cần tìm, tính phần còn lại. Tìm m: che m, còn W/10 – chia trọng lượng cho 10.",
                  en: "Cover the part you want, calculate the rest. To find m, cover m: W/10 – divide the weight by 10." } },
        { vi: "45 kg → 450 N", en: "45 kg gives 450 N", icon: "🧑", src: "3.1:7.3", lead: { en: "gives", vi: "cho ra" },
          note: { vi: "Người 45 kg nặng 45 × 10 = 450 N; máy chơi game 28 N có khối lượng 28 ÷ 10 = 2,8 kg.",
                  en: "A 45 kg person weighs 45 × 10 = 450 N; a 28 N games console has a mass of 28 ÷ 10 = 2.8 kg." } },
        { vi: "m tính bằng kg", en: "Mass in kg", icon: "⚠️", src: "3.1:7.4", lead: { en: "needs", vi: "cần" },
          note: { vi: "⚠️ Nhớ: m phải đổi ra kg.", en: "⚠️ Remember: m must be in kg." } }
      ] },
      { id: "planets31", vi: "Khắp Hệ Mặt Trời", en: "Around the Solar System", icon: "🪐", src: "3.1:8", lead: { en: "vary", vi: "thay đổi" },
        note: { vi: "Độ mạnh của hấp dẫn khác nhau trong Hệ Mặt Trời: trọng lượng đổi, khối lượng không đổi.",
                en: "The strength of gravity differs around the Solar System: weight changes, mass does not." }, n: [
        { vi: "Bảng độ mạnh (N/kg)", en: "Gravity strengths (N/kg)", icon: "📋", src: "3.1:8.0", lead: { en: "is listed in", vi: "ghi trong" },
          note: { vi: "Mặt Trăng 1,6; Thủy tinh 3,7; Kim tinh 8,9; Trái Đất 10; Hỏa tinh 3,7; Mộc tinh 25; Thổ tinh 10; Thiên Vương 8,7; Hải Vương 11.",
                  en: "Moon 1.6; Mercury 3.7; Venus 8.9; Earth 10; Mars 3.7; Jupiter 25; Saturn 10; Uranus 8.7; Neptune 11." } },
        { vi: "Trọng lượng của em", en: "Your weight", icon: "🔄", src: "3.1:8.1", lead: { en: "changes", vi: "làm đổi" },
          note: { vi: "Tính trọng lượng ở nơi khác: vẫn công thức đó, thay 10 bằng độ mạnh của hấp dẫn ở đó.",
                  en: "For your weight elsewhere, use the same equation but change the 10 to the strength of gravity there." } },
        { vi: "Khối lượng của em", en: "Your mass", icon: "🧺", src: "3.1:8.2", lead: { en: "never changes", vi: "không đổi" },
          note: { vi: "Khối lượng của vật không thay đổi ở bất cứ đâu.", en: "The mass of an object does not change anywhere." } }
      ] },
      { id: "fmeter", vi: "Đo bằng lực kế", en: "Force meter experiment", icon: "🧪", src: "3.1:10", lead: { en: "are measured in", vi: "được đo trong" },
        note: { vi: "Thí nghiệm: dùng lực kế đo trọng lượng của các khối lượng khác nhau.", en: "Experiment: use a force meter to measure the weights of different masses." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "3.1:10.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Lực kế, giá kẹp, móc treo quả nặng và các quả nặng.", en: "Force meter, clamp stand, mass hanger and masses." } },
        { vi: "Treo lực kế lên giá", en: "Hang the force meter", icon: "🪝", src: "3.1:10.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Treo lực kế lên giá kẹp, chừa đủ chỗ vì lò xo sẽ giãn.", en: "Hang the force meter from the clamp stand, leaving room because the spring will extend." } },
        { vi: "Móc quả nặng, đọc N", en: "Hook on, read the N", icon: "👀", src: "3.1:10.2", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Móc móc treo vào lực kế, ghi khối lượng (kg), đọc cẩn thận trọng lượng (N).", en: "Hook the hanger on, record the mass in kg, carefully read the weight in N." } },
        { vi: "Thêm từng quả, ghi bảng", en: "Add masses, record", icon: "📝", src: "3.1:10.3", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "Thêm từng quả, đo và ghi mỗi lần; đơn vị ghi ở tiêu đề cột, không ghi trong bảng.",
                  en: "Add one mass at a time and record each weight; units go in the column headings, not in the table." } },
        { vi: "Đo thật chính xác", en: "Measure accurately", icon: "🎯", src: "3.1:10.4", lead: { en: "→ fourth", vi: "→ thứ tư" },
          note: { vi: "**Chính xác (accurate)** = gần giá trị thật. An toàn: đừng làm rơi quả nặng hay đổ giá.",
                  en: "**Accurate** means close to the true value. Safety: do not drop masses or knock the stand over." } },
        { vi: "Đồ thị khối lượng–trọng lượng", en: "Mass–weight graph", icon: "📈", src: ["3.1:11", "3.1:11.0"], lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Vẽ đồ thị đường: khối lượng (kg) trục ngang, trọng lượng (N) trục đứng; so với W = m × 10.",
                  en: "Draw a line graph: mass (kg) across, weight (N) up; compare it with W = m × 10." }, n: [
          { vi: "Thực tế 9,76–9,83 N/kg", en: "Real value 9.76–9.83 N/kg", icon: "🔍", src: "3.1:11.2", lead: { en: "is checked with", vi: "đối chiếu với" },
            note: { vi: "Độ mạnh hấp dẫn ở mặt đất thật ra 9,7639–9,8337 N/kg; dùng 10 vẫn đủ gần.",
                    en: "Gravity at the Earth's surface is really 9.7639–9.8337 N/kg; 10 is close enough to use." } }
        ] }
      ] }
    ] },

    // ───────────── 3.2 Formation of the Solar System ─────────────
    { id: "form", vi: "Hệ Mặt Trời ra đời", en: "Formation of the Solar System", icon: "🌌", sec: "3.2",
      note: { vi: "Hệ Mặt Trời **hình thành (formed)** từ một đám bụi và khí; các nhà khoa học dựa vào bằng chứng và mô hình.",
              en: "The Solar System **formed** from a cloud of dust and gas; scientists rely on evidence and models." }, n: [
      { vi: "Không ai quan sát", en: "Nobody to observe it", icon: "🙈", src: "3.2:0", lead: { en: "had", vi: "đã có" },
        note: { vi: "Khi Hệ Mặt Trời hình thành, không có ai để **quan sát (observe)**.", en: "When the Solar System formed, there was nobody to **observe** it." }, n: [
        { vi: "Quan sát = theo dõi", en: "Observe = watch", icon: "👀", src: "3.2:0.0", lead: { en: "=", vi: "=" },
          note: { vi: "Quan sát nghĩa là nhìn xem một việc đang diễn ra.", en: "Observe means to watch something happening." } }
      ] },
      { id: "ways", vi: "Hai cách tìm hiểu", en: "Two ways to find out", icon: "🧭", src: ["3.2:1", "3.2:0.1"], lead: { en: "is studied in", vi: "được tìm hiểu" },
        note: { vi: "Nhà khoa học tìm **bằng chứng (evidence)**, hoặc nghĩ ra một giả thuyết có thể kiểm tra rồi tìm bằng chứng.",
                en: "Scientists look for **evidence**, or think of a testable hypothesis and then look for evidence." }, n: [
        { vi: "Tìm bằng chứng trước", en: "Evidence first", icon: "🔎", src: "3.2:1.0", lead: { en: "→ way 1", vi: "→ cách 1" },
          note: { vi: "Tìm bằng chứng (dữ kiện từ quan sát, thí nghiệm) ủng hộ lý thuyết rồi giải thích.",
                  en: "Look for evidence – facts from observations or experiments – to support a theory, then explain it." } },
        { vi: "Giả thuyết trước", en: "Hypothesis first", icon: "💭", src: "3.2:1.1", lead: { en: "→ way 2", vi: "→ cách 2" },
          note: { vi: "Nghĩ ra một lý thuyết kiểm tra được (giả thuyết) rồi tìm bằng chứng ủng hộ.", en: "Think of a testable theory, a hypothesis, then look for evidence to support it." } }
      ] },
      { id: "clues", vi: "Manh mối hôm nay", en: "Clues we see today", icon: "🧩", src: ["3.2:2", "3.2:3.1"], lead: { en: "left", vi: "để lại" },
        note: { vi: "Các hành tinh chuyển động theo **quỹ đạo (orbit)** cùng chiều, phần lớn **tự quay (spin)** quanh **trục (axis)** cùng chiều – đó là bằng chứng.",
                en: "Planets **orbit** the same way and most **spin** on their **axis** the same way – scientists use these facts as evidence." }, n: [
        { vi: "Quỹ đạo cùng chiều", en: "Orbits, all one way", icon: "🔁", src: "3.2:2.0", lead: { en: "include", vi: "gồm" },
          note: { vi: "Mọi hành tinh đi trên đường (quỹ đạo) quanh Mặt Trời cùng một chiều.", en: "All the planets follow a path (orbit) around the Sun in the same direction." } },
        { vi: "Tự quay cùng chiều", en: "Spins, the same way", icon: "🌀", src: ["3.2:2.1", "3.2:2.3"], lead: { en: "also show", vi: "còn cho thấy" },
          note: { vi: "Mặt Trời và các hành tinh tự quay quanh trục cùng chiều – cũng là chiều quay quanh Mặt Trời.",
                  en: "The Sun and planets spin on their axes the same way – the same direction as the orbits." }, n: [
          { id: "venus", vi: "Kim tinh, Thiên Vương tinh", en: "Venus and Uranus", icon: "🔃", src: "3.2:2.1", lead: { en: "is broken by", vi: "trừ" },
            note: { vi: "Hai ngoại lệ: Kim tinh và Thiên Vương tinh tự quay theo chiều khác.", en: "Two exceptions: Venus and Uranus spin a different way." } }
        ] },
        { vi: "Mặt Trăng quay cùng chiều", en: "Moons orbiting that way", icon: "🌙", src: "3.2:2.2", lead: { en: "add", vi: "thêm" },
          note: { vi: "Phần lớn mặt trăng quay quanh hành tinh cùng chiều hành tinh quay quanh Mặt Trời.", en: "Most moons orbit their planets the same way the planets go around the Sun." } },
        { vi: "Cùng một mặt phẳng", en: "One flat plane", icon: "📀", src: "3.2:3", lead: { en: "reveal", vi: "cho thấy" },
          note: { vi: "Mọi hành tinh quay quanh Mặt Trời trên cùng **mặt phẳng (plane)**, nên Hệ Mặt Trời trông dẹt.",
                  en: "All planets orbit the Sun in the same **plane**, so the Solar System looks flat." }, n: [
          { vi: "Như đồ vật trên bàn", en: "Like things on a desk", icon: "🗂️", src: "3.2:3.0", lead: { en: "is like", vi: "giống như" },
            note: { vi: "Các vật cùng mặt phẳng đặt được trên cùng một mặt phẳng, như đồ vật trên bàn.", en: "Objects in one plane could all sit on one flat surface, like things on a desk." } }
        ] }
      ] },
      { id: "nebula", vi: "Tinh vân", en: "Nebula", icon: "☁️", src: ["3.2:4", "3.2:4.0"], lead: { en: "began as a", vi: "bắt đầu từ" },
        note: { vi: "**Tinh vân (nebula)**: đám mây bụi và khí trong vũ trụ, nơi các ngôi sao đang hình thành.",
                en: "A **nebula** is a cloud of dust and gas in space where stars are forming." }, n: [
        { vi: "Sao trẻ ở Orion", en: "Young stars in Orion", icon: "✨", src: "3.2:4.1", lead: { en: "is seen with", vi: "thấy có" },
          note: { vi: "Ảnh Tinh vân Orion: các ngôi sao đang ra đời, thấy được sao trẻ trong đám mây.", en: "The Orion Nebula: stars are being born; you can see young stars in the cloud." } },
        { vi: "Đĩa bụi quanh sao trẻ", en: "Dust discs round stars", icon: "💿", src: "3.2:4.2", lead: { en: "leaves", vi: "để lại" },
          note: { vi: "Một số sao trẻ có đĩa bụi dẹt bao quanh.", en: "Some young stars can be seen with a flat disc of dust around them." } },
        { vi: "Hệ Mặt Trời của ta", en: "Our Solar System too", icon: "☀️", src: "3.2:4.3", lead: { en: "probably made", vi: "có lẽ tạo ra" },
          note: { vi: "Các nhà khoa học nghĩ Hệ Mặt Trời của ta hình thành theo cách này.", en: "Scientists think our Solar System was formed this way." } }
      ] },
      { id: "clump", vi: "Bụi khí kết lại", en: "Dust and gas clumping", icon: "🌀", src: ["3.2:6", "3.2:6.0"], lead: { en: "grew by", vi: "lớn dần nhờ" },
        note: { vi: "Như bài 3.1: mọi hạt bụi và khí đều có lực hấp dẫn yếu, nên chúng hút nhau và dính lại.",
                en: "As in 3.1, every particle of dust and gas has its own weak gravity, so they pull on each other and stick." }, n: [
        { vi: "Hút nhau, dính lại", en: "Weak pulls, sticking", icon: "🧲", src: "3.2:6.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Các hạt hút nhau bằng lực rất yếu; dính lại thì tổng khối lượng tăng.", en: "Particles pull each other with very weak forces; as they stick, their total mass increases." } },
        { vi: "Nặng hơn, hút mạnh hơn", en: "More mass, more pull", icon: "⏫", src: "3.2:6.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Khối lượng tăng thì hấp dẫn mạnh hơn, hút thêm bụi và khí với lực mạnh hơn.", en: "More mass means stronger gravity, attracting more dust and gas with a stronger force." } },
        { vi: "Quả cầu lớn dần", en: "A growing ball", icon: "⚪", src: "3.2:6.3", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Hình thành một quả cầu nhỏ, rồi nó lớn dần.", en: "A small ball starts to form and gradually gets bigger." } }
      ] },
      { id: "starplanet", vi: "Sao hay hành tinh", en: "A star or a planet", icon: "⭐", src: "3.2:7", lead: { en: "ended as", vi: "kết thúc là" },
        note: { vi: "Quả cầu lớn quá một cỡ nhất định thì đủ nóng để thành sao; nếu không thì thành hành tinh.",
                en: "If the ball grows beyond a certain size it gets hot enough to become a star; otherwise it becomes a planet." }, n: [
        { vi: "Mộc tinh suýt thành sao", en: "Jupiter, nearly a star", icon: "🪐", src: "3.2:7.0", lead: { en: "nearly made", vi: "suýt tạo ra" },
          note: { vi: "Các nhà khoa học nghĩ Mộc tinh gần đạt tới cỡ của một ngôi sao.", en: "Scientists think Jupiter almost reached the size to be a star." } },
        { vi: "Hàng triệu năm", en: "Millions of years", icon: "⏳", src: "3.2:7.1", lead: { en: "takes", vi: "mất" },
          note: { vi: "Hình thành một ngôi sao hay hành tinh mất hàng triệu năm.", en: "It takes millions of years to form a star or a planet." } },
        { vi: "Đĩa sáng, 4,6 tỉ năm trước", en: "A disc, 4.6 billion yrs ago", icon: "💫", src: "3.2:7.2", lead: { en: "looked like", vi: "trông như" },
          note: { vi: "Hình trong sách: Hệ Mặt Trời 4,6 tỉ năm trước có lẽ là đĩa bụi khí quanh một tâm sáng.",
                  en: "Our Solar System 4.6 billion years ago may have looked like a disc of dust and gas around a bright centre." } }
      ] },
      { id: "model", vi: "Mô hình máy tính", en: "Computer model", icon: "💻", src: ["3.2:5", "3.2:5.0", "3.2:10", "3.2:10.0"], lead: { en: "is tested by a", vi: "kiểm tra bằng" },
        note: { vi: "Không thể xem sao hình thành trong thí nghiệm, nên dùng **mô hình (model)**: cách biểu diễn điều khó quan sát trực tiếp.",
                en: "Stars cannot be watched forming in an experiment, so scientists use a **model**: a way to show what is hard to observe." }, n: [
        { vi: "Các định luật vật lý", en: "Laws of physics", icon: "📐", src: "3.2:5.1", lead: { en: "is fed", vi: "được nạp" },
          note: { vi: "Nạp nhiều định luật vật lý đã biết vào một chương trình máy tính.", en: "Many known laws of physics are put into a computer program." } },
        { vi: "Một ngôi sao và hành tinh", en: "A star with planets", icon: "🔮", src: ["3.2:5.2", "3.2:5.3"], lead: { en: "predicts", vi: "dự đoán" },
          note: { vi: "Bắt đầu từ đám bụi khí, máy tính dự đoán: một ngôi sao hình thành, quanh nó là các hành tinh.",
                  en: "Starting with a dust and gas cloud, the computer predicts a star will form, surrounded by planets." } },
        { vi: "Triệu năm, chạy thật nhanh", en: "Millions of years, fast", icon: "⏩", src: "3.2:10.1", lead: { en: "speeds up", vi: "tăng tốc" },
          note: { vi: "Một lý do dùng mô hình: sao và hành tinh mất hàng triệu năm để hình thành – mô hình làm nhanh hơn.",
                  en: "One reason for a model: stars and planets take millions of years to form – a model speeds it up." } },
        { vi: "Hạn chế: không phải thật", en: "Limitation: not real", icon: "⚠️", src: "3.2:10.2", lead: { en: "has a", vi: "có một" },
          note: { vi: "Mô hình không phải thật nên có thể không chính xác – đó là một **hạn chế (limitation)**.", en: "Models are not real, so may not be accurate – this is a **limitation**." } }
      ] },
      { id: "hyp", vi: "Giả thuyết", en: "The hypothesis", icon: "💭", src: ["3.2:8", "3.2:10.3"], lead: { en: "is explained by", vi: "được giải thích" },
        note: { vi: "Phần lớn dữ kiện **ủng hộ (support)** giả thuyết; vài điều có vẻ **mâu thuẫn (contradict)**. Mô hình có hạn chế.",
                en: "Most facts **support** the hypothesis; a few seem to **contradict** it. The model used has limitations." }, n: [
        { vi: "Phần lớn dữ kiện", en: "Most of the facts", icon: "👍", src: "3.2:8", lead: { en: "is supported by", vi: "được ủng hộ bởi" },
          note: { vi: "Quỹ đạo cùng chiều, cùng mặt phẳng, sao hình thành trong tinh vân – đều ủng hộ.", en: "Same-way orbits, one plane, stars forming in nebulae – all support it." } },
        { vi: "Kim tinh quay ngược", en: "Venus spinning backwards", icon: "👎", src: ["3.2:8", "3.2:8.0"], lead: { en: "is contradicted", vi: "bị phản bác" },
          note: { vi: "Kim tinh quay ngược chiều có vẻ mâu thuẫn. Mâu thuẫn là ngược với ủng hộ – đi ngược lại.",
                  en: "Venus spinning the other way seems to contradict it. Contradict is the opposite of support – to go against." } },
        { vi: "Chứng minh chắc chắn", en: "Proven for sure", icon: "❌", src: "3.2:10.3", lead: { en: "is not", vi: "chưa được" },
          note: { vi: "Giả thuyết: phần lớn, không phải tất cả, bằng chứng ủng hộ; không thể kiểm tra hết bằng thí nghiệm.",
                  en: "The hypothesis: most but not all evidence supports it; it cannot be fully tested by experiments." } }
      ] }
    ] },

    // ───────────── 3.3 Movement in space ─────────────
    { id: "space", vi: "Chuyển động trong vũ trụ", en: "Movement in space", icon: "🛰️", sec: "3.3",
      note: { vi: "Lực hấp dẫn của Mặt Trời giữ các hành tinh trên quỹ đạo; trong chân không không có lực cản.",
              en: "The Sun's gravity keeps planets in orbit; in a vacuum there is nothing to slow them down." }, n: [
      { id: "sun", vi: "Mặt Trời", en: "The Sun", icon: "☀️", src: "3.3:0", lead: { en: "is ruled by", vi: "do ... chi phối" },
        note: { vi: "Mặt Trời là vật có khối lượng lớn nhất Hệ Mặt Trời, nên có lực hấp dẫn mạnh nhất.",
                en: "The Sun has the largest mass in the Solar System, so it has the strongest gravity." }, n: [
        { vi: "Khối lượng lớn nhất", en: "The largest mass", icon: "🏆", src: ["3.3:0.0", "3.3:0.1"], lead: { en: "has", vi: "có" },
          note: { vi: "Lớn hơn Trái Đất nhiều lần, hơn cả tổng các hành tinh cộng lại. Vật càng nặng, hấp dẫn càng mạnh.",
                  en: "Many times the Earth's mass – more than all the other planets added together. More mass, more gravity." } },
        { id: "sunpull", vi: "Hấp dẫn mạnh nhất", en: "The strongest gravity", icon: "🧲", src: ["3.3:1", "3.3:1.0"], lead: { en: "→ so has", vi: "→ nên có" },
          note: { vi: "Mạnh gấp 27 lần hấp dẫn Trái Đất; giữ mọi hành tinh trên quỹ đạo và yếu dần khi ra xa.",
                  en: "27 times stronger than the Earth's; it holds all the planets in orbit and gets weaker further away." }, n: [
          { vi: "Cả Hải Vương tinh xa xôi", en: "Even far-off Neptune", icon: "🔵", src: ["3.3:1.1", "3.3:1.2"], lead: { en: "still holds", vi: "vẫn giữ" },
            note: { vi: "Hải Vương xa gấp 30 lần Trái Đất, nặng gấp 17 lần Trái Đất, vẫn bị giữ trên quỹ đạo.",
                    en: "Neptune is 30 times further than Earth and 17 times its mass, yet it is still held in orbit." } }
        ] },
        { vi: "Nhìn thẳng vào", en: "Looked at directly", icon: "🕶️", src: "3.3:0.2", lead: { en: "must never be", vi: "không bao giờ" },
          note: { vi: "⚠️ An toàn: không bao giờ nhìn thẳng hay tự chụp Mặt Trời; ảnh trong sách chụp từ tàu vũ trụ bằng máy đặc biệt.",
                  en: "⚠️ Safety: never look directly at the Sun or photograph it yourself; the book's photo came from a spacecraft." } }
      ] },
      { id: "orbit", vi: "Quỹ đạo gần tròn", en: "Almost circular orbits", icon: "⭕", src: ["3.3:2", "3.3:2.0"], lead: { en: "follows", vi: "theo" },
        note: { vi: "Quỹ đạo các hành tinh gần **tròn (circular)** – có hình tròn.", en: "The planets' orbits are almost **circular** – in the shape of a circle." }, n: [
        { vi: "Một lực làm rẽ", en: "A force to turn", icon: "↩️", src: "3.3:2.1", lead: { en: "needs", vi: "cần" },
          note: { vi: "Muốn vật chuyển động tròn phải có lực làm nó rẽ.", en: "To keep any object moving in a circle, a force must make it turn." } },
        { vi: "Lực kéo về Mặt Trời", en: "A pull towards the Sun", icon: "🎯", src: "3.3:2.2", lead: { en: "gets it from", vi: "có nhờ" },
          note: { vi: "Lực hấp dẫn của Mặt Trời lên hành tinh luôn hướng về Mặt Trời.", en: "The Sun's gravity on a planet always acts towards the Sun." } },
        { vi: "Bay thẳng ra vũ trụ", en: "A straight line away", icon: "➡️", src: "3.3:2.3", lead: { en: "without it, →", vi: "không có, →" },
          note: { vi: "Không có lực đó, hành tinh sẽ bay thẳng ra vũ trụ!", en: "Without that force, the planet would travel off in a straight line into space!" } }
      ] },
      { id: "speed", vi: "Tốc độ quỹ đạo", en: "Orbit speed", icon: "🏎️", src: "3.3:3", lead: { en: "differs in", vi: "khác nhau ở" },
        note: { vi: "Thủy tinh gần Mặt Trời nhất, bị kéo mạnh nhất, nên có **tốc độ (speed)** lớn nhất.",
                en: "Mercury is closest to the Sun, has the strongest pull and orbits with the highest **speed**." }, n: [
        { vi: "Thủy tinh: 170 000 km/h", en: "Mercury: 170 000 km/h", icon: "🥇", src: "3.3:3.0", lead: { en: "peaks at", vi: "cao nhất ở" },
          note: { vi: "Tốc độ trung bình của Thủy tinh quanh Mặt Trời là 170 000 km/h.", en: "Mercury's average speed around the Sun is 170 000 km/h." } },
        { vi: "Trái Đất: 100 000 km/h", en: "Earth: 100 000 km/h", icon: "🌍", src: "3.3:3.1", lead: { en: "is lower for", vi: "thấp hơn ở" },
          note: { vi: "Tốc độ trung bình của Trái Đất khoảng 100 000 km/h.", en: "The Earth's average speed is about 100 000 km/h." } },
        { vi: "Thủy 48 → Hải Vương 5 km/s", en: "Mercury 48 → Neptune 5 km/s", icon: "📊", src: ["3.3:4", "3.3:4.0"], lead: { en: "falls outwards", vi: "giảm dần ra xa" },
          note: { vi: "km/s: Thủy 48, Kim 35, Trái Đất 30, Hỏa 24, Mộc 13, Thổ 10, Thiên Vương 7, Hải Vương 5 (vẽ biểu đồ cột).",
                  en: "In km/s: Mercury 48, Venus 35, Earth 30, Mars 24, Jupiter 13, Saturn 10, Uranus 7, Neptune 5 (drawn as a bar graph)." } }
      ] },
      { id: "airres", vi: "Lực cản không khí", en: "Air resistance", icon: "🪂", src: ["3.3:5", "3.3:5.0"], lead: { en: "on Earth meets", vi: "trên mặt đất gặp" },
        note: { vi: "Trên Trái Đất mọi vật chuyển động đều bị lực làm chậm; **lực cản không khí (air resistance)** là một lực như vậy.",
                en: "On Earth, all moving objects have forces slowing them down; **air resistance** is one of them." }, n: [
        { vi: "Hạt không khí", en: "Air particles", icon: "💨", src: "3.3:5.1", lead: { en: "comes from", vi: "do" },
          note: { vi: "Vật phải đẩy các hạt không khí; lực cản ngược chiều chuyển động.", en: "The object has to push against air particles; the force acts opposite to the movement." } },
        { vi: "Chạy nhanh, cản nhiều", en: "More at higher speed", icon: "📈", src: "3.3:5.2", lead: { en: "grows", vi: "tăng" },
          note: { vi: "Vật càng nhanh, lực cản không khí càng lớn.", en: "The faster an object moves, the greater the air resistance." } },
        { vi: "Cánh máy bay khi hạ cánh", en: "Landing plane wings", icon: "✈️", src: "3.3:5.3", lead: { en: "is used by", vi: "được dùng ở" },
          note: { vi: "Máy bay vừa hạ cánh đổi hình dạng cánh để tăng lực cản, dừng nhanh hơn.", en: "A landed aeroplane changes its wing shape for extra air resistance, to slow down faster." } }
      ] },
      { id: "vac", vi: "Chân không", en: "Vacuum", icon: "🕳️", src: ["3.3:6", "3.3:6.0"], lead: { en: "in space is a", vi: "ngoài vũ trụ là" },
        note: { vi: "Vũ trụ không có không khí, rất rất ít hạt: khoảng không không có hạt là **chân không (vacuum)**.",
                en: "Space has no air and very, very few particles: a space with no particles is a **vacuum**." }, n: [
        { vi: "Juno: nhanh kỷ lục", en: "Juno's record speed", icon: "🛰️", src: ["3.3:6.1", "3.3:6.2", "3.3:6.3"], lead: { en: "allows", vi: "cho phép" },
          note: { vi: "Không lực cản, tàu Juno đạt tốc độ rất cao khi qua Mộc tinh (7/2016) – vật nhanh nhất con người làm ra; trên Trái Đất không thể.",
                  en: "With no air resistance, Juno got very fast passing Jupiter (July 2016) – the fastest human-made object; impossible on Earth." } },
        { vi: "Chỉ còn lực hấp dẫn", en: "Only gravity on planets", icon: "🪐", src: ["3.3:7", "3.3:7.0"], lead: { en: "leaves", vi: "chỉ để lại" },
          note: { vi: "Các hành tinh chuyển động trong chân không, không có lực cản làm chậm; lực duy nhất là hấp dẫn.",
                  en: "Planets move in a vacuum with no air resistance to slow them; the only force on them is gravity." } }
      ] },
      { id: "nep", vi: "Tìm ra Hải Vương tinh", en: "Finding Neptune", icon: "🔭", src: ["3.3:8", "3.3:9"], lead: { en: "led to", vi: "dẫn tới" },
        note: { vi: "Quỹ đạo Thiên Vương lệch so với tính toán → dự đoán → tìm ra Hải Vương năm 1846.",
                en: "Uranus's orbit did not match the calculations → a prediction → Neptune found in 1846." }, n: [
        { vi: "Thiên Vương tinh được tìm", en: "Uranus discovered", icon: "🪐", src: "3.3:8.0", lead: { en: "→ 1781", vi: "→ năm 1781" },
          note: { vi: "Thiên Vương tìm ra năm 1781, từng được cho là hành tinh xa nhất.", en: "Uranus was discovered in 1781 and thought to be the most distant planet." } },
        { vi: "Bouvard tính quỹ đạo", en: "Bouvard's calculations", icon: "🧮", src: "3.3:8.1", lead: { en: "→ 1821", vi: "→ năm 1821" },
          note: { vi: "Năm 1821 nhà khoa học Pháp Alexis Bouvard tính vị trí của Thiên Vương ở các thời điểm.", en: "In 1821 the French scientist Alexis Bouvard calculated where Uranus would be at different times." } },
        { vi: "Thiên Vương lệch ra xa", en: "Uranus drifting outwards", icon: "↗️", src: "3.3:8.2", lead: { en: "→ but", vi: "→ nhưng" },
          note: { vi: "Quỹ đạo thật khác tính toán: đều đặn lệch xa Mặt Trời hơn; kết quả được ghi lại.", en: "The real orbit was different: Uranus moved further from the Sun at regular times; this was recorded." } },
        { vi: "Một nguồn hấp dẫn khác", en: "Another source of gravity", icon: "❓", src: ["3.3:9.0", "3.3:9.1"], lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Nghĩ có nguồn hấp dẫn khác kéo Thiên Vương; dùng số liệu quỹ đạo để dự đoán vị trí hành tinh mới.",
                  en: "Another source of gravity was pulling Uranus; its orbit data were used to predict where that planet was." } },
        { vi: "Hải Vương tinh", en: "Neptune found", icon: "🔵", src: "3.3:9.2", lead: { en: "→ 1846", vi: "→ năm 1846" },
          note: { vi: "Năm 1846 tìm thấy hành tinh, đặt tên Hải Vương – rất gần chỗ đã dự đoán.", en: "In 1846 they found the planet, Neptune, very close to where they predicted." } }
      ] }
    ] },

    // ───────────── 3.4 Tides ─────────────
    { id: "tides", vi: "Thủy triều", en: "Tides", icon: "🌊", sec: "3.4", src: "3.4:0",
      note: { vi: "Ở một số nơi **độ sâu (depth)** của biển thay đổi vài mét trong ngày: đó là **thủy triều (tide)**.",
              en: "In some places the ocean's **depth** changes by several metres a day; this change is a **tide**." }, n: [
      { vi: "Độ sâu của biển", en: "The ocean depth", icon: "📏", lead: { en: "change", vi: "làm thay đổi" },
        note: { vi: "Thủy triều làm mặt nước lên xuống vài mét.", en: "Tides move the water up and down by several metres." }, n: [
        { vi: "Mặt nước tới đáy", en: "Surface to sea bed", icon: "↕️", src: "3.4:0.0", lead: { en: "=", vi: "=" },
          note: { vi: "Độ sâu là khoảng cách từ mặt nước tới đáy biển.", en: "Depth is the distance from the water surface to the bottom of the ocean." } },
        { vi: "Thuyền nổi rồi mắc cạn", en: "A boat floating, then not", icon: "⛵", src: "3.4:0.1", lead: { en: "is shown by", vi: "thấy qua" },
          note: { vi: "Hai ảnh cách nhau 6 giờ: triều cao thuyền nổi, triều thấp thuyền nằm trên bùn.", en: "Two photos 6 hours apart: at high tide the boat floats, at low tide it sits on the mud." } }
      ] },
      { id: "range", vi: "Biên độ thủy triều", en: "Tidal range", icon: "📐", src: "3.4:1", lead: { en: "have a", vi: "có" },
        note: { vi: "**Biên độ thủy triều (tidal range)**: chênh lệch độ sâu giữa triều cao và triều thấp.",
                en: "The **tidal range** is the difference in depth between high and low tide." }, n: [
        { vi: "Vịnh Fundy: 16,3 m", en: "Bay of Fundy: 16.3 m", icon: "🇨🇦", src: "3.4:1.0", lead: { en: "is largest in", vi: "lớn nhất ở" },
          note: { vi: "Biên độ lớn nhất thế giới: 16,3 m, ở vịnh Fundy, Canada.", en: "The largest tidal range in the world: 16.3 m, in the Bay of Fundy, Canada." } },
        { vi: "Caribe, Địa Trung Hải", en: "Caribbean, Mediterranean", icon: "🏝️", src: "3.4:1.1", lead: { en: "is tiny in", vi: "rất nhỏ ở" },
          note: { vi: "Một số biên độ nhỏ nhất ở biển Caribe và Địa Trung Hải.", en: "Some of the smallest tidal ranges are in the Caribbean and Mediterranean seas." } }
      ] },
      { id: "etide", vi: "Thủy triều đất", en: "Earth tide", icon: "🌋", src: ["3.4:1", "3.4:1.2"], lead: { en: "move land in", vi: "làm đất nâng" },
        note: { vi: "Thủy triều làm cả mặt đất nâng hạ trong ngày: **thủy triều đất (earth tide)**, biên độ khoảng 30 cm.",
                en: "Tides make the land rise and fall through the day too: the **earth tide**, with a range of about 30 cm." }, n: [
        { vi: "Núi lửa phun", en: "Volcano eruptions", icon: "🌋", src: ["3.4:8", "3.4:8.0", "3.4:8.1"], lead: { en: "is linked with", vi: "liên quan tới" },
          note: { vi: "**Núi lửa (volcano)** phun đã được liên hệ với thủy triều đất; nghiên cứu nó có thể dự báo núi lửa nguy hiểm.",
                  en: "**Volcano** eruptions have been linked with earth tides; studying them may predict when a volcano turns dangerous." } },
        { vi: "Động đất", en: "Earthquakes", icon: "🫨", src: "3.4:8.2", lead: { en: "may also trigger", vi: "có thể gây" },
          note: { vi: "**Động đất (earthquake)** cũng có thể liên quan tới thủy triều đất.", en: "**Earthquakes** may also be linked with earth tides." } }
      ] },
      { vi: "Nhịp thủy triều", en: "Tide timing", icon: "⏰", src: "3.4:2", lead: { en: "follow a", vi: "theo một" },
        note: { vi: "Triều cao cách nhau khoảng 12 giờ; từ triều cao tới triều thấp mất 6 giờ.", en: "High tides are about 12 hours apart; high tide to low tide takes 6 hours." }, n: [
        { vi: "Triều cao cách 12 giờ", en: "High tides 12 h apart", icon: "🕛", src: "3.4:2.0", lead: { en: "spaces", vi: "giãn cách" },
          note: { vi: "Hai lần triều cao cách khoảng 12 giờ; hai lần triều thấp cũng vậy.", en: "High tides are about 12 hours apart; low tides are too." } },
        { vi: "Cao xuống thấp: 6 giờ", en: "High to low in 6 h", icon: "🕕", src: "3.4:2.1", lead: { en: "takes", vi: "mất" },
          note: { vi: "Từ triều cao tới triều thấp kế tiếp là 6 giờ.", en: "From high tide to the next low tide is six hours." } },
        { vi: "Mỗi ngày muộn hơn chút", en: "A bit later each day", icon: "📅", src: ["3.4:10", "3.4:10.2"], lead: { en: "shifts", vi: "lệch dần" },
          note: { vi: "Mặt Trăng quay quanh Trái Đất cùng chiều Trái Đất tự quay, hết 27 ngày một vòng – nên triều cao không cùng giờ mỗi ngày.",
                  en: "The Moon orbits the same way the Earth spins, once in 27 days – so high tide is not at the same time each day." } }
      ] },
      { id: "tforce", vi: "Lực thủy triều", en: "Tidal force", icon: "🌙", src: "3.4:3", lead: { en: "are caused by", vi: "do ... gây ra" },
        note: { vi: "Hấp dẫn của Mặt Trăng kéo nước biển dễ hơn kéo đất: lực kéo này là **lực thủy triều (tidal force)**.",
                en: "The Moon's gravity pulls ocean water more easily than land; this pull is the **tidal force**." }, n: [
        { vi: "Hấp dẫn của Mặt Trăng", en: "The Moon's gravity", icon: "🌕", src: ["3.4:3.0", "3.4:3.1"], lead: { en: "comes from", vi: "đến từ" },
          note: { vi: "Mặt Trăng ở trên quỹ đạo nhờ hấp dẫn Trái Đất, nhưng nó cũng có hấp dẫn kéo lại Trái Đất.",
                  en: "The Moon stays in orbit due to the Earth's gravity, but the Moon also has gravity that pulls on the Earth." } },
        { vi: "Nước dễ hơn đất", en: "Water, more than land", icon: "💧", src: "3.4:3.2", lead: { en: "pulls", vi: "kéo" },
          note: { vi: "Biển là nước nên hấp dẫn Mặt Trăng kéo nước dễ hơn kéo đất.", en: "Oceans are water, so the Moon's gravity can pull them more easily than the land." } },
        { vi: "Phía gần và phía xa", en: "The near and far sides", icon: "🌐", src: ["3.4:4", "3.4:4.0", "3.4:4.1"], lead: { en: "raises", vi: "nâng nước ở" },
          note: { vi: "Nhìn từ trên Bắc Cực: phía gần Mặt Trăng và phía xa nhất đều có triều cao (đường xanh là độ sâu, không theo tỉ lệ).",
                  en: "Seen from above the North Pole: the side nearest the Moon and the side furthest away both have high tide." }, n: [
          { vi: "Đổi chỗ sau 12 giờ", en: "Swapping every 12 hours", icon: "🔄", src: ["3.4:4.2", "3.4:4.3"], lead: { en: "keep", vi: "luôn" },
            note: { vi: "Trái Đất tự quay hết 24 giờ, nên 12 giờ sau phía gần thành phía xa – vì thế triều cao cách nhau 12 giờ.",
                    en: "The Earth spins once in 24 hours, so 12 hours later the near side is the far side – hence 12 hours between high tides." } }
        ] },
        { id: "suntide", vi: "Mặt Trời, yếu hơn", en: "The Sun, more weakly", icon: "☀️", src: ["3.4:5", "3.4:5.0"], lead: { en: "also comes from", vi: "còn đến từ" },
          note: { vi: "Mặt Trời cũng gây lực thủy triều nhưng yếu hơn, vì Mặt Trời ở xa hơn Mặt Trăng.", en: "The Sun also makes a tidal force, but weaker, because it is further away than the Moon." }, n: [
          { vi: "Trăng tròn, trăng mới", en: "Full or new moon", icon: "🌑", src: ["3.4:5.1", "3.4:5.2"], lead: { en: "adds up at", vi: "cộng dồn khi" },
            note: { vi: "Mặt Trời, Mặt Trăng, Trái Đất thẳng hàng (trăng tròn, trăng mới) thì lực lớn hơn, biên độ lớn nhất.",
                    en: "With Sun, Moon and Earth in line (full or new moon), the force is larger and the tidal range greatest." } }
        ] }
      ] },
      { vi: "Con người và tự nhiên", en: "People and nature", icon: "⚓", src: ["3.4:6", "3.4:7"], lead: { en: "affect", vi: "ảnh hưởng" },
        note: { vi: "Thủy triều ảnh hưởng **bến cảng (harbour)**, vùng **ven biển (coastal)**, thuyền nhỏ, chuỗi thức ăn; còn tạo được điện.",
                en: "Tides affect **harbours**, **coastal** areas, small boats and food chains, and can generate electricity." }, n: [
        { vi: "Bến cảng giờ nhất định", en: "Harbours, at set times", icon: "⚓", src: "3.4:6.0", lead: { en: "limit", vi: "giới hạn" },
          note: { vi: "Bến cảng là nơi tàu bốc dỡ khách, hàng; có bến chỉ dùng được vài giờ vì nước không đủ sâu.",
                  en: "Harbours are where ships load and unload; some work only at certain times, as shallow water is unsafe." } },
        { vi: "Vùng ven biển ngập", en: "Coastal flooding", icon: "🌧️", src: "3.4:6.1", lead: { en: "can cause", vi: "có thể gây" },
          note: { vi: "Vùng ven biển là đất sát biển; gió mạnh gặp triều cao dễ gây ngập.", en: "Coastal areas are land close to the ocean; with strong winds they flood more easily at high tide." } },
        { vi: "Thuyền nhỏ", en: "Small boats", icon: "🚣", src: "3.4:6.2", lead: { en: "endanger", vi: "đe dọa" },
          note: { vi: "Dòng nước ra vào một số vùng ven biển có thể nguy hiểm cho thuyền nhỏ.", en: "Water flowing in and out of some coastal areas can be dangerous for small boats." } },
        { vi: "Chuỗi thức ăn", en: "Food chains", icon: "🦀", src: ["3.4:7.0", "3.4:7.1"], lead: { en: "shape", vi: "chi phối" },
          note: { vi: "Kể cả của người. Triều thấp chim ăn được sò ốc lộ ra; một số loài cá đi kiếm ăn theo con nước.",
                  en: "Including the human one. At low tide birds eat uncovered shellfish; some fish move to feed with the tides." } },
        { vi: "Điện từ thủy triều", en: "Tidal electricity", icon: "⚡", src: "3.4:7.2", lead: { en: "can generate", vi: "có thể tạo" },
          note: { vi: "Dòng nước lên xuống theo thủy triều có thể dùng để phát điện.", en: "Water moving with the tides can be used to generate electricity." } }
      ] },
      { vi: "Lịch sử giải thích", en: "How tides were explained", icon: "📜", src: "3.4:11", lead: { en: "were explained", vi: "được giải thích" },
        note: { vi: "Từ ý tưởng **lực hút (force of attraction)** “từ tính” tới lời giải của Newton năm 1687.",
                en: "From a 'magnetic' **force of attraction** to Newton's answer in 1687." }, n: [
        { vi: "Thủy thủ Hy Lạp", en: "A Greek sailor", icon: "⛵", src: "3.4:11.0", lead: { en: "→ 330 BCE", vi: "→ 330 TCN" },
          note: { vi: "Nhận thấy nước lên cao nhất hai lần một ngày và nghĩ do Mặt Trăng – khi chưa ai biết lực hấp dẫn.",
                  en: "Noticed water reaching a maximum twice a day and blamed the Moon – nobody knew about gravity then." } },
        { vi: "Lực hút “từ tính”", en: "A 'magnetic' attraction", icon: "🧲", src: "3.4:11.1", lead: { en: "→ about 1600", vi: "→ khoảng 1600" },
          note: { vi: "Một nhà khoa học Đức cho rằng lực hút giữa Mặt Trăng và nước là từ tính. ⚠️ Nay ta biết nó không phải từ tính.",
                  en: "A German scientist said a magnetic attraction between Moon and water caused tides. ⚠️ We now know it is not magnetic." } },
        { vi: "Người ta không tin", en: "People did not believe", icon: "🤨", src: "3.4:11.2", lead: { en: "→ but", vi: "→ nhưng" },
          note: { vi: "Lực hấp dẫn chưa được mô tả, nên không ai tin Mặt Trăng, Mặt Trời ảnh hưởng tới biển.", en: "Gravity had not been described, so no one believed the Moon or Sun could affect the oceans." } },
        { vi: "Tính toán của Newton", en: "Newton's calculations", icon: "🍎", src: "3.4:11.3", lead: { en: "→ 1687", vi: "→ năm 1687" },
          note: { vi: "Newton dùng ý tưởng về hấp dẫn tính lực thủy triều, không cần thí nghiệm; đủ chính xác để mọi người chấp nhận.",
                  en: "Newton used his ideas on gravity to calculate tidal forces without experiments – accurate enough for people to accept." } }
      ] }
    ] },

    // ───────────── 3.5 Energy ─────────────
    { id: "energy", vi: "Năng lượng", en: "Energy", icon: "⚡", sec: "3.5",
      note: { vi: "Năng lượng được dự trữ, rồi chuyển hóa hoặc truyền đi để làm một việc gì đó.", en: "Energy is stored, then changed or transferred to make something happen." }, n: [
      { vi: "Chuyển hóa hay truyền đi", en: "Changed or transferred", icon: "🔀", src: ["3.5:0", "3.5:0.0", "3.5:0.2"], lead: { en: "must be", vi: "phải được" },
        note: { vi: "**Năng lượng (energy)** phải được chuyển hóa hoặc **truyền đi (transferred)** để làm việc; nó cũng có thể được **dự trữ (stored)**.",
                en: "**Energy** must be changed or **transferred** to do something; it can also be **stored**. It happens all around you." } },
      { vi: "Jun (J)", en: "Joules (J)", icon: "📏", src: "3.5:1", lead: { en: "is measured in", vi: "đo bằng" },
        note: { vi: "Đơn vị đo năng lượng là **jun (joule)**, J.", en: "The unit for measuring energy is the **joule**, J." }, n: [
        { vi: "Leo lầu, chạy, đun nước", en: "Climbing, running, boiling", icon: "🫖", src: "3.5:1.0", lead: { en: "counts", vi: "đo" },
          note: { vi: "Sách cho số jun để leo cầu thang một tầng, chạy mỗi mét, đun sôi 1 lít nước lạnh.",
                  en: "The book gives the joules needed to climb one floor, run each metre, and boil 1 litre of cold water." } }
      ] },
      { id: "stores", vi: "Các dạng dự trữ", en: "Energy stores", icon: "🔋", src: "3.5:5", lead: { en: "is kept in", vi: "được giữ trong" },
        note: { vi: "Các kho năng lượng: động năng, hóa năng, nhiệt năng, thế năng đàn hồi, thế năng hấp dẫn.",
                en: "Stores: kinetic, chemical, thermal, elastic potential and gravitational potential." }, n: [
        { id: "kin", vi: "Động năng", en: "Kinetic", icon: "🏃", src: ["3.5:2", "3.5:2.0", "3.5:2.1", "3.5:0.1"], lead: { en: "of movement is", vi: "khi chuyển động" },
          note: { vi: "**Động năng (kinetic)**: năng lượng dự trữ do vật chuyển động – như người chạy tiếp sức.",
                  en: "**Kinetic** energy: stored due to an object's movement – like relay runners." } },
        { id: "chem", vi: "Hóa năng", en: "Chemical", icon: "🍚", src: ["3.5:3", "3.5:3.0"], lead: { en: "in food, fuel is", vi: "trong thức ăn" },
          note: { vi: "**Hóa năng (chemical)** dự trữ trong thức ăn, pin và **nhiên liệu (fuel)** như gỗ, dầu, than.",
                  en: "**Chemical** energy is stored in food, batteries and **fuels** such as wood, oil and coal." } },
        { id: "thermal", vi: "Nhiệt năng", en: "Thermal", icon: "🔥", src: ["3.5:4", "3.5:4.0", "3.5:4.1"], lead: { en: "in hot things is", vi: "trong vật nóng" },
          note: { vi: "**Nhiệt năng (thermal)**: năng lượng nhiệt trong vật nóng, truyền sang vật lạnh hơn – vừa là dự trữ vừa là truyền.",
                  en: "**Thermal** energy: heat stored in hot objects and transferred to colder ones – a store or a transfer." } },
        { id: "elastic", vi: "Thế năng đàn hồi", en: "Elastic potential", icon: "🏹", src: "3.5:5.0", lead: { en: "when squeezed:", vi: "khi bị nén:" },
          note: { vi: "**Thế năng đàn hồi (elastic potential)**: dự trữ khi vật bị kéo giãn hoặc nén, đổi hình dạng.",
                  en: "**Elastic potential**: stored when things are stretched or squeezed to change their shape." } },
        { id: "gpe", vi: "Thế năng hấp dẫn", en: "Gravitational potential", icon: "🏔️", src: "3.5:5.1", lead: { en: "when lifted:", vi: "khi nâng cao:" },
          note: { vi: "**Thế năng hấp dẫn (gravitational potential)**: dự trữ khi vật được nâng ra xa một nguồn hấp dẫn.",
                  en: "**Gravitational potential**: stored when an object is lifted away from a source of gravity." } }
      ] },
      { id: "transfers", vi: "Các cách truyền", en: "Energy transfers", icon: "📡", src: "3.5:6", lead: { en: "moves by", vi: "truyền bằng" },
        note: { vi: "Điện năng, năng lượng âm và năng lượng ánh sáng là các cách năng lượng truyền đi.", en: "Electrical, sound and light energy are ways energy is transferred." }, n: [
        { id: "elec", vi: "Điện năng", en: "Electrical", icon: "🔌", src: "3.5:6.0", lead: { en: "in circuits:", vi: "trong mạch:" },
          note: { vi: "**Điện năng (electrical)**: dòng điện trong mạch truyền năng lượng.", en: "**Electrical**: the flow of current in a circuit transfers energy." } },
        { id: "sound", vi: "Năng lượng âm", en: "Sound", icon: "🔊", src: "3.5:6.1", lead: { en: "from vibration:", vi: "từ dao động:" },
          note: { vi: "**Năng lượng âm (sound)**: truyền từ vật dao động.", en: "**Sound**: energy transferred from vibrating objects." } },
        { id: "light", vi: "Năng lượng ánh sáng", en: "Light", icon: "💡", src: "3.5:6.2", lead: { en: "seen as", vi: "nhìn thấy là" },
          note: { vi: "**Năng lượng ánh sáng (light)**: nhìn thấy được, từ vật **tự phát sáng (luminous)**.",
                  en: "**Light**: visible energy from **luminous** objects (ones that give out their own light)." } }
      ] },
      { id: "bus", vi: "Xe buýt lên dốc", en: "A bus going uphill", icon: "🚌", src: "3.5:7", lead: { en: "mixes in", vi: "hòa trộn ở" },
        note: { vi: "Một vật có thể có nhiều dạng năng lượng cùng lúc.", en: "An object can have many types of energy at once." }, n: [
        { vi: "Xăng, chạy, nóng, ồn", en: "Fuel, motion, heat, noise", icon: "⛽", src: "3.5:7.0", lead: { en: "has", vi: "có" },
          note: { vi: "Hóa năng (chở nhiên liệu), động năng (đang chạy), nhiệt năng (máy nóng), âm (máy kêu).",
                  en: "Chemical (fuel), kinetic (moving), thermal (hot engine), sound (noisy engine)." } },
        { vi: "Đèn, độ cao, lốp xe", en: "Lights, height, tyres", icon: "🛞", src: "3.5:7.1", lead: { en: "also has", vi: "còn có" },
          note: { vi: "Điện năng (đèn), thế năng hấp dẫn (lên dốc), đàn hồi (lốp bị nén).", en: "Electrical (lights), gravitational potential (going uphill), elastic (squeezed tyres)." } }
      ] },
      { vi: "Dự trữ được lâu", en: "Long-lasting stores", icon: "🏺", src: ["3.5:8", "3.5:8.0"], lead: { en: "keeps well in", vi: "giữ lâu trong" },
        note: { vi: "Hóa năng và thế năng hấp dẫn dễ dự trữ lâu; có cách dự trữ dễ hơn cách khác.", en: "Chemical and gravitational potential energy can be stored easily for a long time." }, n: [
        { vi: "Gạo, than, dầu thô", en: "Rice, coal and oil", icon: "🍚", src: "3.5:8.1", lead: { en: "lasts in", vi: "bền trong" },
          note: { vi: "Gạo sống giữ được lâu; than và dầu thô hình thành từ hàng triệu năm trước.", en: "Uncooked rice keeps a long time; coal and crude oil formed millions of years ago." } },
        { vi: "Pin", en: "Batteries", icon: "🔋", src: "3.5:8.2", lead: { en: "is packed in", vi: "nằm trong" },
          note: { vi: "Pin là một cách khác để dự trữ hóa năng; hóa năng khá dễ dự trữ.", en: "A battery is another way to store chemical energy; chemical energy is quite easy to store." } },
        { vi: "Nước bơm lên bể", en: "Water pumped into a tank", icon: "🚰", src: "3.5:8.3", lead: { en: "is lifted into", vi: "được nâng vào" },
          note: { vi: "Thế năng hấp dẫn cũng dễ dự trữ: nước được bơm lên bể cao giữ thế năng hấp dẫn.", en: "Gravitational potential is easy to store too: water pumped up into a tank stores it." } }
      ] },
      { vi: "Chỉ giữ được ngắn", en: "Short-lived stores", icon: "⌛", src: "3.5:9", lead: { en: "leaks fast from", vi: "mất nhanh từ" },
        note: { vi: "Nhiệt năng và động năng chỉ dự trữ được trong thời gian ngắn.", en: "Thermal and kinetic energy can only be stored for a short time." }, n: [
        { vi: "Vật nóng nguội dần", en: "Hot objects cooling", icon: "🍲", src: "3.5:9.0", lead: { en: "is lost by", vi: "mất đi khi" },
          note: { vi: "Vật nóng rồi cũng nguội: mất dần kho nhiệt năng.", en: "Hot objects eventually cool down: they lose their store of thermal energy." } },
        { vi: "Quả bóng tennis đang lăn", en: "A moving tennis ball", icon: "🎾", src: ["3.5:9.1", "3.5:9.2"], lead: { en: "runs out in", vi: "cạn dần ở" },
          note: { vi: "Động năng khó dự trữ hơn hóa năng hay thế năng: bóng tennis có động năng khi chạy nhưng rồi sẽ dừng.",
                  en: "Kinetic energy is harder to store: a tennis ball has it while moving, but it will eventually stop." } }
      ] }
    ] },

    // ───────────── 3.6 Changes in energy ─────────────
    { id: "changes", vi: "Chuyển hóa năng lượng", en: "Changes in energy", icon: "🔄", sec: "3.6",
      note: { vi: "Năng lượng phải được **chuyển hóa (changed)** hoặc truyền đi mới làm được việc.", en: "Energy must be **changed** or transferred in order to do something." }, n: [
      { vi: "Năng lượng đang dự trữ", en: "Stored energy", icon: "📦", src: ["3.6:0", "3.6:0.0", "3.6:0.1", "3.6:0.2"], lead: { en: "begin with", vi: "bắt đầu từ" },
        note: { vi: "Trước khi chuyển hóa hay truyền đi, năng lượng được dự trữ; khi chỉ dự trữ, nó không làm gì cả.",
                en: "Before it is changed or transferred, energy is stored; while it is only stored, it is not doing anything." } },
      { id: "process", vi: "Quá trình hoặc sự kiện", en: "A process or an event", icon: "⚙️", src: ["3.6:5", "3.6:5.0"], lead: { en: "happen in", vi: "xảy ra trong" },
        note: { vi: "Mỗi lần năng lượng chuyển hóa hay truyền đi đều có một **quá trình (process)** hoặc **sự kiện (event)**.",
                en: "Every time energy is changed or transferred there is a **process** or an **event**." }, n: [
        { vi: "Sự cháy", en: "Burning", icon: "🔥", src: "3.6:5.1", lead: { en: "includes", vi: "chẳng hạn" },
          note: { vi: "Sự cháy là một quá trình: biến hóa năng trong nhiên liệu thành nhiệt năng.", en: "Burning is a process: it changes chemical energy in a fuel to thermal energy." } }
      ] },
      { vi: "Sơ đồ năng lượng", en: "Energy diagrams", icon: "🗺️", src: ["3.6:6", "3.6:6.0", "3.6:6.1"], lead: { en: "are drawn as", vi: "được vẽ thành" },
        note: { vi: "Vẽ ô và mũi tên (mũi tên = quá trình). Bếp củi: hóa năng → nhiệt năng.", en: "Boxes and arrows (an arrow = a process). A wood fire: chemical → thermal." }, n: [
        { vi: "Ti vi: điện → âm, ánh sáng", en: "TV: to sound and light", icon: "📺", src: "3.6:6.2", lead: { en: "can split, as in", vi: "có thể tách, như" },
          note: { vi: "Ti vi biến điện năng thành âm và ánh sáng: một ô “điện” với mũi tên tới hai ô.", en: "A TV converts electrical energy to sound and light: one 'electrical' box, arrows to two boxes." } }
      ] },
      { vi: "Ví dụ hằng ngày", en: "Everyday examples", icon: "🏠", lead: { en: "are seen in", vi: "thấy ở" },
        note: { vi: "Bếp củi, leo cầu thang, nhà máy điện, sách rơi.", en: "A wood fire, climbing stairs, a power station, a falling book." }, n: [
        { id: "fire", vi: "Bếp củi nấu ăn", en: "A wood fire", icon: "🪵", src: ["3.6:1", "3.6:1.0", "3.6:1.1", "3.6:1.2"], lead: { en: "chemical → heat", vi: "hóa → nhiệt" },
          note: { vi: "Củi là kho hóa năng; đốt củi biến hóa năng thành nhiệt năng, truyền sang nồi và thức ăn.",
                  en: "Wood is a store of chemical energy; burning it makes thermal energy, which is transferred to the pot and food." } },
        { id: "stairs", vi: "Leo cầu thang", en: "Walking up stairs", icon: "🪜", src: ["3.6:2", "3.6:2.0", "3.6:2.1", "3.6:2.2"], lead: { en: "chem → kin → GPE", vi: "hóa → động → thế" },
          note: { vi: "Hóa năng từ thức ăn thành động năng để đi; đi lên cao nên động năng thành thế năng hấp dẫn.",
                  en: "Chemical energy from food becomes kinetic energy; moving higher turns kinetic into gravitational potential energy." } },
        { id: "plant", vi: "Nhà máy điện khí", en: "A gas power station", icon: "🏭", src: ["3.6:3", "3.6:3.0"], lead: { en: "chemical → elec", vi: "hóa → điện" },
          note: { vi: "Dùng hóa năng trong khí tự nhiên: hóa → nhiệt → động → điện.", en: "Uses the chemical energy in natural gas: chemical → thermal → kinetic → electrical." }, n: [
          { vi: "Đốt khí, quay máy phát", en: "Burn gas, spin generators", icon: "🌀", src: ["3.6:3.1", "3.6:3.2"], lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Đốt khí: hóa năng → nhiệt năng; máy phát lớn quay: nhiệt → động năng → điện năng.",
                    en: "Burning gas: chemical → thermal; large spinning generators: thermal → kinetic → electrical." } },
          { vi: "Dây dẫn tới nhà", en: "Wires to homes", icon: "🏘️", src: "3.6:3.3", lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Điện năng truyền qua dây dẫn vào nhà và các tòa nhà.", en: "The electrical energy is transferred through wires into homes and buildings." } }
        ] },
        { id: "book", vi: "Sách rơi khỏi giá", en: "A book falling", icon: "📕", src: ["3.6:7", "3.6:7.0", "3.6:7.1", "3.6:7.2"], lead: { en: "GPE → kinetic", vi: "thế → động" },
          note: { vi: "Sự kiện: sách trên giá có thế năng hấp dẫn; khi rơi, nó thành động năng. Sơ đồ: thế năng hấp dẫn → động năng.",
                  en: "An event: on the shelf the book has gravitational potential energy; as it falls this becomes kinetic energy." } }
      ] },
      { vi: "Có ích", en: "Useful", icon: "👍", src: ["3.6:8", "3.6:8.0"], lead: { en: "are often", vi: "thường là" },
        note: { vi: "Các chuyển hóa trên có ích – năng lượng đổi theo cách ta muốn. Có cái không có ích (bài 3.7).",
                en: "These changes are useful – energy changes the way we want. Some are not useful (Section 3.7)." }, n: [
        { vi: "Nến: hóa năng → ánh sáng", en: "Candle: chemical → light", icon: "🕯️", src: "3.6:8.2", lead: { en: "include", vi: "gồm" },
          note: { vi: "Chuyển hóa có ích của cây nến viết là “hóa năng thành ánh sáng”.", en: "The useful change in a candle is written 'chemical to light'." } }
      ] },
      { vi: "Nguy hiểm", en: "Dangerous", icon: "🌪️", src: ["3.6:4", "3.6:4.0", "3.6:4.1"], lead: { en: "can also be", vi: "cũng có thể" },
        note: { vi: "Không phải luôn có lợi: bão, cuồng phong, động đất, sóng thần rất nguy hiểm; gió mạnh làm đổ cây, nghiêng cột.",
                en: "Not always helpful: typhoons, hurricanes, earthquakes and tsunamis are very dangerous; strong wind fells trees." } },
      { id: "candle", vi: "Thí nghiệm năng lượng nến", en: "Candle energy experiment", icon: "🧪", src: "3.6:10", lead: { en: "are measured in", vi: "đo trong" },
        note: { vi: "Đun dầu ăn bằng nến và đo nhiệt độ của dầu.", en: "Heat cooking oil with a candle and measure its temperature." }, n: [
        { vi: "Dụng cụ cần có", en: "Equipment needed", icon: "🧰", src: "3.6:10.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Nến, kính bảo hộ, cốc thủy tinh, kiềng và lưới, nhiệt kế, đồng hồ, tấm cách nhiệt, que khuấy, dầu ăn, diêm.",
                  en: "Candle, safety glasses, beaker or can, tripod and gauze, thermometer, timer, heat-proof mat, stirring rod, oil, matches." } },
        { vi: "Đo nhiệt độ ban đầu", en: "Starting temperature", icon: "🌡️", src: "3.6:10.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Đo và ghi nhiệt độ của dầu ăn.", en: "Measure and write down the temperature of the oil." } },
        { vi: "Thắp nến, bấm giờ", en: "Light it, start timing", icon: "⏱️", src: "3.6:10.2", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Thắp nến đặt dưới cốc; bấm đồng hồ.", en: "Light the candle, put it under the beaker; start the stopwatch." } },
        { vi: "Khuấy, đo mỗi phút", en: "Stir, read every minute", icon: "🥄", src: "3.6:10.3", lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "⚠️ Khuấy bằng que, không bằng nhiệt kế! Đo và ghi nhiệt độ mỗi phút.", en: "⚠️ Stir with the rod, not the thermometer! Measure and record the temperature every minute." } },
        { vi: "Dừng khi tăng 10 °C", en: "Stop at +10 °C", icon: "🛑", src: "3.6:10.4", lead: { en: "→ fourth", vi: "→ thứ tư" },
          note: { vi: "Ngừng đun khi dầu tăng 10 °C; cẩn thận thổi tắt nến.", en: "Stop when the oil is 10 °C hotter; carefully blow out the candle." } },
        { vi: "Bảng và đồ thị đường", en: "Table and line graph", icon: "📈", src: ["3.6:11", "3.6:11.0"], lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Lập bảng kết quả; vẽ đồ thị đường, nhiệt độ dầu ở trục đứng.", en: "Make a results table; draw a line graph with oil temperature on the vertical axis." } },
        { vi: "Không phải hết vào dầu", en: "Not all heat to the oil", icon: "♨️", src: "3.6:11.2", lead: { en: "→ but", vi: "→ nhưng" },
          note: { vi: "Không phải toàn bộ nhiệt năng vào dầu – cốc và không khí cũng nóng lên.", en: "Not all the thermal energy goes into the oil – the beaker and the air get heated too." } }
      ] }
    ] },

    // ───────────── 3.7 Where does energy go? ─────────────
    { id: "where", vi: "Năng lượng đi đâu?", en: "Where does energy go?", icon: "💨", sec: "3.7",
      note: { vi: "Mỗi lần dùng năng lượng, một phần **có ích (useful)**, phần còn lại hao phí và tiêu tán.", en: "Each time energy is used, some is **useful** and the rest is wasted and dissipated." }, n: [
      { vi: "Phần có ích, phần hao phí", en: "A useful and a wasted part", icon: "⚖️", src: ["3.7:0", "3.7:0.0"], lead: { en: "splits into", vi: "chia thành" },
        note: { vi: "Khi năng lượng truyền đi hay chuyển hóa luôn có hai phần: có ích và hao phí.", en: "When energy is transferred or changed there are always two parts: useful and wasted." } },
      { id: "moto", vi: "Xe máy chạy xăng", en: "A petrol motorcycle", icon: "🏍️", src: "3.7:1", lead: { en: "is lost in", vi: "bị mất ở" },
        note: { vi: "Xe máy dùng hóa năng trong xăng: một phần thành động năng có ích, còn lại thành nhiệt và âm.",
                en: "A motorcycle uses the chemical energy in petrol: some becomes useful kinetic energy, the rest thermal and sound." }, n: [
        { vi: "Hóa năng trong xăng", en: "Chemical energy in petrol", icon: "⛽", src: ["3.7:1.0", "3.7:1.1"], lead: { en: "runs on", vi: "chạy bằng" },
          note: { vi: "Xăng là kho hóa năng; động cơ dùng hóa năng trong nhiên liệu.", en: "Petrol is a store of chemical energy; the engine uses it." } },
        { vi: "Chuyển động: chỉ 25%", en: "Movement: only 25%", icon: "👍", src: ["3.7:2", "3.7:1.2", "3.7:2.0"], lead: { en: "gives usefully", vi: "cho có ích" },
          note: { vi: "Chỉ khoảng 1/4 (25%) hóa năng thành động năng đưa xe và người đi.", en: "Only about 1/4 (25%) of the chemical energy becomes kinetic energy to move bike and rider." } },
        { vi: "Nhiệt và âm: 75%", en: "Heat and sound: 75%", icon: "👎", src: ["3.7:1.3", "3.7:2.1"], lead: { en: "wastes", vi: "hao phí" },
          note: { vi: "3/4 (75%) còn lại thành nhiệt năng và âm: **năng lượng hao phí (wasted energy)**.", en: "The other 3/4 (75%) becomes thermal and sound energy: **wasted energy**." } }
      ] },
      { id: "diss", vi: "Năng lượng tiêu tán", en: "Dissipated energy", icon: "🌫️", src: "3.7:3", lead: { en: "ends up as", vi: "cuối cùng thành" },
        note: { vi: "Năng lượng hao phí bị **tiêu tán (dissipated)**, không thể **thu hồi (recovered)**.", en: "Wasted energy is **dissipated** and cannot be **recovered**." }, n: [
        { vi: "Tỏa ra, không dùng được", en: "Spread out, no use", icon: "💨", src: "3.7:3.0", lead: { en: "=", vi: "=" },
          note: { vi: "Năng lượng tiêu tán là năng lượng tỏa ra nơi không dùng tới.", en: "Dissipated energy is energy that spreads out where there is no use for it." } },
        { vi: "Gom lại, dùng tiếp", en: "Gathered back for use", icon: "🚫", src: "3.7:3.1", lead: { en: "cannot be", vi: "không thể được" },
          note: { vi: "Không thể gom nhiệt hay âm về một chỗ để dự trữ, chuyển hóa hay truyền tiếp.", en: "You cannot gather thermal or sound energy back into one place to store, change or transfer it." } }
      ] },
      { id: "lamps", vi: "Đèn A và đèn B", en: "Lamps A and B", icon: "💡", src: ["3.7:4", "3.7:4.0"], lead: { en: "is compared in", vi: "được so ở" },
        note: { vi: "Hai đèn sáng như nhau, đều biến điện năng thành ánh sáng, nhưng hao phí rất khác nhau.", en: "Two lamps, same brightness, both change electrical energy to light – but waste very different amounts." }, n: [
        { vi: "Đèn A: 15% thành ánh sáng", en: "Lamp A: 15% to light", icon: "🔴", src: "3.7:4.1", lead: { en: "has a wasteful", vi: "có đèn phí hơn" },
          note: { vi: "Đèn A chỉ biến 15% điện năng thành ánh sáng; 85% hao phí thành nhiệt, tiêu tán.", en: "Lamp A changes only 15% into light; 85% is wasted as thermal energy and dissipated." } },
        { vi: "Đèn B: 50% thành ánh sáng", en: "Lamp B: 50% to light", icon: "🟢", src: "3.7:4.2", lead: { en: "has a better", vi: "có đèn tốt hơn" },
          note: { vi: "Đèn B biến 50% điện năng thành ánh sáng; 50% tiêu tán thành nhiệt.", en: "Lamp B changes about 50% into light; 50% is dissipated as thermal energy." } }
      ] },
      { id: "always", vi: "Luôn có nhiệt hao phí", en: "Always some wasted heat", icon: "♨️", src: ["3.7:5", "3.7:5.0", "3.7:5.1", "3.7:6.3"], lead: { en: "always has", vi: "luôn có" },
        note: { vi: "Mỗi lần chuyển hóa hay truyền, luôn có nhiệt năng hao phí, tiêu tán – kể cả khi ta muốn tạo nhiệt.",
                en: "Every change or transfer wastes and dissipates some thermal energy – even when you want to produce heat." } },
      { id: "wfire", vi: "Đun nước bằng bếp củi", en: "Heating water on a fire", icon: "🔥", src: ["3.7:6", "3.7:6.0"], lead: { en: "escapes from", vi: "thoát ra từ" },
        note: { vi: "Đốt củi: hóa năng → nhiệt năng đun nước; nhưng nhiều nhiệt thoát ra môi trường xung quanh.",
                en: "Burning wood: chemical → thermal energy heats the water, but much of it is wasted to the surroundings." }, n: [
        { vi: "Đá, nồi, không khí, hơi", en: "Rocks, pot, air, steam", icon: "🪨", src: "3.7:6.1", lead: { en: "also heats", vi: "còn làm nóng" },
          note: { vi: "Nhiệt năng còn làm nóng đá, nồi kim loại, không khí; một phần thoát theo hơi nước; lửa còn phát sáng.",
                  en: "Thermal energy also heats the rocks, metal pot and air; some escapes in the steam; the fire also gives out light." } },
        { vi: "Mất đi, không thu hồi", en: "Lost for good", icon: "🌫️", src: "3.7:6.2", lead: { en: "→ all", vi: "→ tất cả" },
          note: { vi: "Tất cả đều là năng lượng hao phí, tiêu tán, không thể thu hồi.", en: "All of this is wasted energy that is dissipated and cannot be recovered." } }
      ] },
      { vi: "Đo sự hao phí", en: "Measuring the loss", icon: "🔬", lead: { en: "is tracked by", vi: "được theo dõi" },
        note: { vi: "Thí nghiệm theo dõi năng lượng tiêu tán.", en: "Experiments that follow energy as it dissipates." }, n: [
        { id: "tea", vi: "Cốc trà nóng nguội dần", en: "A cooling cup of tea", icon: "🍵", src: ["3.7:9", "3.7:9.0"], lead: { en: "times", vi: "đo giờ ở" },
          note: { vi: "Đo nhiệt độ cốc trà nóng mỗi phút. Cần: trà rất nóng, nhiệt kế, thìa nhựa, đồng hồ.",
                  en: "Measure the temperature of hot tea every minute. You need: very hot tea, a thermometer, a plastic spoon, a timer." }, n: [
          { vi: "Bỏng nước trà", en: "Scalding", icon: "⚠️", src: "3.7:9.1", lead: { en: "must avoid", vi: "phải tránh" },
            note: { vi: "⚠️ An toàn: cẩn thận kẻo bị bỏng nước trà nóng.", en: "⚠️ Safety: take care not to scald yourself with the hot tea." } },
          { vi: "Khuấy, đo, ghi cho cả lớp", en: "Stir, measure, record", icon: "📝", src: ["3.7:9.2", "3.7:9.3"], lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Cả lớp thay phiên đo mỗi phút; khuấy bằng thìa, không bằng nhiệt kế; ghi nơi cả lớp thấy.",
                    en: "The class takes turns each minute; stir with the spoon, not the thermometer; record where all can see." } },
          { vi: "Đồ thị đường trơn", en: "A smooth line graph", icon: "📉", src: ["3.7:10", "3.7:10.0"], lead: { en: "→ then", vi: "→ sau đó" },
            note: { vi: "Tự vẽ: thời gian trục ngang, nhiệt độ trục đứng; vẽ đường trơn qua các điểm.", en: "On your own: time across, temperature up; draw the line as smooth as possible." } },
          { vi: "Nóng hơn = nhiều nhiệt hơn", en: "Hotter = more thermal", icon: "🌡️", src: "3.7:10.1", lead: { en: "shows", vi: "cho thấy" },
            note: { vi: "Trà càng nóng, nhiệt năng trong nó càng nhiều.", en: "The higher the tea's temperature, the more thermal energy it has." } }
        ] },
        { vi: "Sóng trong khay nước", en: "A ripple tank wave", icon: "🌊", src: ["3.7:8", "3.7:8.0", "3.7:8.1", "3.7:8.2"], lead: { en: "watches", vi: "quan sát" },
          note: { vi: "Khay nước sâu 1 cm: nâng một cạnh rồi thả, đếm số lần sóng đi lại tới khi tắt hẳn – năng lượng sóng mất dần.",
                  en: "Tray with 1 cm of water: lift an edge and drop it, count the wave's trips until it fades – its energy dies away." } },
        { vi: "Càng xa càng mát", en: "Cooler further away", icon: "🌡️", src: ["3.7:7", "3.7:7.2"], lead: { en: "feels", vi: "cảm thấy" },
          note: { vi: "Đi ra xa một vật nóng, em thấy ít nóng hơn và nhiệt độ giảm.", en: "Moving away from a hot object you feel less heat and the temperature goes down." } }
      ] },
      { id: "joule7", vi: "Cỗ máy của Joule", en: "Joule's machine", icon: "⚙️", src: "3.7:11", lead: { en: "was shown by", vi: "được chứng minh" },
        note: { vi: "Cỗ máy của James Prescott Joule (1845) cho thấy năng lượng có thể chuyển hóa.", en: "James Prescott Joule's machine (1845) showed that energy can be changed." }, n: [
        { vi: "James Joule, sinh 1818", en: "James Joule, born 1818", icon: "👨‍🔬", src: "3.7:11.0", lead: { en: "was built by", vi: "do ... chế tạo" },
          note: { vi: "Joule thích tìm hiểu mọi thứ hoạt động ra sao và năng lượng làm việc đến từ đâu.", en: "Joule was interested in how things worked and where the energy to make things happen came from." } },
        { vi: "Vật rơi quay mái chèo", en: "A falling mass, a paddle", icon: "🪝", src: "3.7:11.1", lead: { en: "used", vi: "dùng" },
          note: { vi: "Vật nặng rơi kéo dây qua ròng rọc, quấn quanh trục gỗ, làm mái chèo quay trong nước.",
                  en: "A falling mass pulled a string over a pulley, wrapped round wood that turned a paddle in water." } },
        { vi: "Nước ấm lên", en: "Water getting warmer", icon: "🌡️", src: "3.7:11.2", lead: { en: "showed", vi: "cho thấy" },
          note: { vi: "Nhiệt độ nước tăng. Ý tưởng của Joule thách thức quan niệm cũ, lúc đầu không được chấp nhận.",
                  en: "The water's temperature rose. His ideas challenged accepted ideas about energy and were not accepted at first." } }
      ] }
    ] }
  ] },
  links: [
    { a: "weight", b: "mass", vi: "≠", en: "≠" },
    { a: "clump", b: "gravity", vi: "do", en: "is caused by" },
    { a: "sunpull", b: "orbit", vi: "giữ vững", en: "holds" },
    { a: "vac", b: "airres", vi: "không có", en: "has no" },
    { a: "tforce", b: "gravity", vi: "là một dạng", en: "is a kind of" },
    { a: "gpe", b: "gravity", vi: "cần nguồn", en: "needs a source of" },
    { a: "stairs", b: "gpe", vi: "kết thúc là", en: "ends as" },
    { a: "plant", b: "elec", vi: "tạo ra", en: "makes" },
    { a: "chem", b: "moto", vi: "chạy", en: "powers" },
    { a: "diss", b: "thermal", vi: "phần lớn là", en: "is mostly" },
    { a: "joule7", b: "gpe", vi: "bắt đầu từ", en: "starts from" },
    { a: "lamps", b: "light", vi: "phát ra", en: "give out" },
    { a: "book", b: "kin", vi: "trở thành", en: "becomes" },
    { a: "thermal", b: "transfers", vi: "cũng là một", en: "is also one of" }
  ]
});
