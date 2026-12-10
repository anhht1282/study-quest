// 🧠 Concept map — Unit 9 Electricity (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 9, full: true,
  // Only pure class activities (rope/card models' set-up, tables, drawing tasks, equipment lists, self-assessment)
  // or questions with no new fact
  skip: [
    "9.1:0.1", "9.1:0.2", "9.1:4.1", "9.1:8.1", "9.1:9.0", "9.1:9.2", "9.1:10.0",
    "9.2:0.1", "9.2:5.2", "9.2:6.2", "9.2:8.3", "9.2:9", "9.2:10",
    "9.3:0.1", "9.3:0.2", "9.3:1.2", "9.3:5.2", "9.3:6.0", "9.3:7", "9.3:8.0", "9.3:9.2",
    "9.4:0.1", "9.4:9.0", "9.4:9.3", "9.4:10", "9.4:11.0", "9.4:11.3",
    "9.5:0.1", "9.5:2.2", "9.5:6.1", "9.5:9.0", "9.5:9.1", "9.5:10", "9.5:11.0", "9.5:11.4"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    dir: { fig: "9.1:7", steps: [3, 3] },
    free: { fig: "9.1:5", steps: [1, 3, null] },
    diag: { fig: "9.2:1", steps: [3, 4] },
    bell: { fig: "9.2:7", steps: [2, 3] },
    amm: { fig: "9.3:5", steps: [0, null, 3, 4, 2, null] },
    xyz: { fig: "9.3:9", steps: [0, null, 3, 2, null] },
    ins: { fig: "9.4:6", steps: [2, 3, 2, 4, null] },
    test: { fig: "9.4:11", steps: [1, 2, 3] },
    morecells: { fig: "9.5:5", steps: [0, 4, 4, null] },
    morelamps: { fig: "9.5:8", steps: [0, 4, 4] }
  },
  root: { vi: "Điện", en: "Electricity", icon: "⚡",
    note: { vi: "Dòng điện là dòng electron chạy quanh một mạch kín.", en: "A current is a flow of electrons around a complete circuit." },
    n: [
    // ───────────── 9.1 Flow of electricity ─────────────
    { id: "flow", vi: "Dòng điện chạy trong mạch", en: "Flow of electricity", icon: "🔁", sec: "9.1",
      note: { vi: "Dòng điện là electron chạy vòng quanh một mạch kín, từ cực âm tới cực dương.",
              en: "Electricity flows as electrons moving around a complete circuit, from the negative to the positive terminal." }, n: [
      { vi: "Một mạch đơn giản", en: "A simple circuit", icon: "💡", src: ["9.1:0", "9.1:0.0"], lead: { en: "starts in", vi: "bắt đầu từ" },
        note: { vi: "Pin, **công tắc (switch)** và **bóng đèn (lamp)** nối bằng dây: đóng công tắc thì đèn sáng.",
                en: "A cell, a **switch** and a **lamp** joined by wires: close the switch and the lamp lights." } },
      { id: "cell", vi: "Pin", en: "Cell", icon: "🔋", src: "9.1:1", lead: { en: "is pushed by a", vi: "được đẩy bởi" },
        note: { vi: "**Pin (cell)** dự trữ năng lượng hoá học.", en: "A **cell** is a store of chemical energy." }, n: [
        { vi: "Năng lượng điện", en: "Electrical energy", icon: "⚡", src: "9.1:1.0", lead: { en: "supplies", vi: "cung cấp" },
          note: { vi: "Năng lượng hoá học của pin có thể chuyển thành năng lượng điện trong mạch.",
                  en: "The chemical energy in a cell can be changed into electrical energy in a circuit." } },
        { id: "batt", vi: "Bộ pin", en: "Battery", icon: "🔋", src: "9.1:1", lead: { en: "joins into a", vi: "ghép thành" },
          note: { vi: "**Bộ pin (battery)**: hai hay nhiều pin ghép lại với nhau.", en: "A **battery** is two or more cells joined together." }, n: [
          { vi: "Ắc quy xe điện", en: "Electric car battery", icon: "🚗", src: "9.1:1.1", lead: { en: "powers an", vi: "chạy cho" },
            note: { vi: "Bộ pin của xe điện gồm hàng trăm pin riêng lẻ nối với nhau.", en: "An electric car battery is made of hundreds of separate cells joined together." } }
        ] },
        { id: "term", vi: "Cực + và −", en: "Terminals + and −", icon: "➕", src: "9.1:2", lead: { en: "has two", vi: "có hai" },
          note: { vi: "Pin có hai đầu nối gọi là **cực (terminals)**: cực dương (+) và cực âm (−).",
                  en: "A cell has two connections called **terminals**: positive (+) and negative (−)." }, n: [
          { vi: "Dấu + và − trên vỏ", en: "+ and − on the case", icon: "🏷️", src: "9.1:2.1", lead: { en: "are marked", vi: "được ghi" },
            note: { vi: "Hai cực ghi + (dương, positive) và − (âm, negative); thấy được trên vỏ pin.",
                    en: "The terminals are marked + (positive) and − (negative); you can see these signs on a cell." } },
          { vi: "Nguồn điện, linh kiện", en: "Power supplies, components", icon: "🧩", src: "9.1:2.0", lead: { en: "are also on", vi: "cũng có ở" },
            note: { vi: "Mọi pin, bộ pin, nguồn điện và nhiều **linh kiện (components)** khác đều có hai cực.",
                    en: "All cells, batteries, power supplies and many other **components** have two terminals." } }
        ] }
      ] },
      { id: "elec", vi: "Electron", en: "Electrons", icon: "⚛️", src: "9.1:3", lead: { en: "is carried by", vi: "được mang bởi" },
        note: { vi: "**Electron (electrons)**: hạt rất nhỏ trong nguyên tử; chúng chạy trong dây khi có dòng điện.",
                en: "**Electrons** are tiny particles inside atoms; they flow in the wires when there is a current." }, n: [
        { vi: "Nguyên tử", en: "Atoms", icon: "🧱", src: ["9.1:3.1", "9.1:3.2"], lead: { en: "are found in", vi: "nằm trong" },
          note: { vi: "Mọi vật liệu đều chứa nguyên tử (atom); nguyên tử chứa hạt nhỏ hơn – electron là một loại.",
                  en: "All materials contain atoms; atoms contain smaller particles – electrons are one kind." } },
        { id: "neg", vi: "Điện tích âm", en: "Negative charge", icon: "➖", src: "9.1:6", lead: { en: "carry", vi: "mang" },
          note: { vi: "Electron mang **điện tích âm (negative charge)**.", en: "Electrons carry a **negative charge**." } },
        { id: "dir", vi: "Từ cực − tới cực +", en: "From − to + terminal", icon: "🔄", src: ["9.1:7", "9.1:7.2"], lead: { en: "flow", vi: "chạy" },
          note: { vi: "Vì mang điện tích âm, electron chạy vòng quanh mạch về phía cực dương.",
                  en: "Because they are negatively charged, electrons flow around the circuit towards the positive terminal." }, n: [
          { vi: "Cực âm đẩy ra", en: "Pushed out by −", icon: "👐", src: ["9.1:3.0", "9.1:7.1"], lead: { en: "starts:", vi: "bắt đầu:" },
            note: { vi: "Khi mắc vào mạch, cực âm của pin, bộ pin hay nguồn điện **đẩy (repel)** electron đi vòng trong dây.",
                    en: "In a circuit, the negative terminal of a cell, battery or power supply **repels** electrons round the wires." } },
          { vi: "Cực dương hút về", en: "Pulled in by +", icon: "🧲", src: "9.1:7.0", lead: { en: "ends:", vi: "kết thúc:" },
            note: { vi: "Electron bị **hút (attract)** về phía cực dương của nguồn điện.", en: "Electrons are **attracted** towards the positive terminal." } }
        ] }
      ] },
      { id: "charge", vi: "Hút và đẩy", en: "Attract and repel", icon: "🧲", src: "9.1:6.0", lead: { en: "is driven by", vi: "được gây ra bởi" },
        note: { vi: "**Hút (attract)** = kéo lại gần nhau; **đẩy (repel)** = đẩy ra xa nhau.",
                en: "**Attract** means pull together; **repel** means push apart." }, n: [
        { vi: "Trái dấu: + và −", en: "Opposite: + and −", icon: "🤝", src: "9.1:6.1", lead: { en: "pulls together", vi: "kéo lại gần" },
          note: { vi: "Dương và âm hút nhau.", en: "Positive and negative attract." } },
        { vi: "Cùng dấu: + + hay − −", en: "Same: + + or − −", icon: "↔️", src: ["9.1:6.2", "9.1:6.3"], lead: { en: "pushes apart", vi: "đẩy ra xa" },
          note: { vi: "Dương và dương đẩy nhau; âm và âm cũng đẩy nhau.", en: "Positive and positive repel; negative and negative repel too." } }
      ] },
      { id: "cur", vi: "Dòng điện", en: "Current", icon: "➡️", src: ["9.1:4", "9.1:4.0"], lead: { en: "is called", vi: "được gọi là" },
        note: { vi: "**Dòng điện (current)** là dòng chuyển động của electron vòng quanh mạch.",
                en: "**Current** is the flow of electrons around a circuit." }, n: [
        { id: "closed", vi: "Mạch kín", en: "Complete circuit", icon: "⭕", src: ["9.1:8", "9.1:8.0"], lead: { en: "needs a", vi: "cần một" },
          note: { vi: "Electron chỉ chạy trong mạch kín. Chỉ một chỗ hở là mọi electron đều ngừng chạy.",
                  en: "Electrons only flow in a complete circuit. One break anywhere and all the electrons stop." } }
      ] },
      { id: "free", vi: "Electron tự do trong kim loại", en: "Free electrons in metals", icon: "🏃", src: ["9.1:5", "9.1:5.0"], lead: { en: "travels via", vi: "đi qua nhờ" },
        note: { vi: "Trong kim loại, một số electron **tự do chuyển động (free to move)** xuyên qua kim loại.",
                en: "In metals, some electrons are **free to move** through the metal." }, n: [
        { vi: "Hỗn loạn khi để riêng", en: "Random when alone", icon: "🎲", src: "9.1:5.1", lead: { en: "wander", vi: "chạy" },
          note: { vi: "Khi kim loại đứng riêng, các electron này chạy hỗn loạn theo mọi hướng.",
                  en: "In a metal on its own, these electrons move randomly in all directions." } },
        { vi: "Một hướng trong mạch", en: "One way in a circuit", icon: "➡️", src: "9.1:5.3", lead: { en: "all move", vi: "cùng chạy" },
          note: { vi: "Khi kim loại được mắc vào mạch, các electron cùng chuyển động theo một hướng.",
                  en: "When the metal is in a circuit, the electrons all move in the same direction." } },
        { vi: "Hình vẽ không theo tỉ lệ", en: "Pictures not to scale", icon: "🔍", src: "9.1:5.2", lead: { en: "are too tiny for", vi: "quá nhỏ cho" },
          note: { vi: "Electron rất nhỏ; hình vẽ trong sách không theo tỉ lệ.", en: "Electrons are very small; the book's drawings are not to scale." } }
      ] },
      { id: "rope", vi: "Mô hình vòng dây", en: "Rope loop model", icon: "🪢", src: ["9.1:9", "9.1:9.1"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Hoạt động 9.1.1: vòng dây lớn có vạch màu cách đều mô phỏng dòng electron chạy trong mạch.",
                en: "Activity 9.1.1: a big loop of rope with evenly spaced colour marks models electrons flowing in a circuit." }, n: [
        { vi: "Người kéo = pin", en: "Puller = the cell", icon: "💪", src: "9.1:9.3", lead: { en: "has a", vi: "có" },
          note: { vi: "Một người là pin, kéo dây chạy vòng; các bạn khác là linh kiện như đèn hay chuông (buzzer).",
                  en: "One person is the cell and pulls the rope round; the others are components such as lamps or buzzers." } },
        { vi: "Vạch màu = electron", en: "Colour marks = electrons", icon: "🎨", src: "9.1:9.4", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Quan sát vạch màu: phần nào làm dây chạy, tốc độ có như nhau khắp vòng, mô hình đúng/chưa đúng ở đâu.",
                  en: "Watch the marks: what makes the rope move, is the speed the same all round, where is the model right or wrong." } }
      ] },
      { vi: "Bốn đèn đặt xa nhau", en: "Four lamps far apart", icon: "💡", src: ["9.1:10", "9.1:10.1"], lead: { en: "is tested with", vi: "được thử bằng" },
        note: { vi: "Bốn đèn mắc nối tiếp cách nhau vài mét, đèn 1 gần cực âm, đèn 4 gần cực dương; chưa bật nguồn.",
                en: "Four lamps in series a few metres apart, lamp 1 near the negative terminal, lamp 4 near the positive; power still off." }, n: [
        { vi: "Dự đoán thứ tự sáng", en: "Predict the order", icon: "🤔", src: "9.1:10.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Khi bật nguồn, các đèn có sáng cùng lúc không? Dự đoán đó có kiểm tra được không?",
                  en: "When switched on, will the lamps light at the same time? Can the prediction be tested?" } },
        { vi: "Bật nguồn và giải thích", en: "Switch on and explain", icon: "👀", src: "9.1:10.3", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Mô tả điều quan sát được và giải thích bằng dòng chuyển động của electron.",
                  en: "Describe what you see and explain it using the flow of electrons." } }
      ] }
    ] },

    // ───────────── 9.2 Electrical circuits ─────────────
    { id: "circ", vi: "Mạch điện", en: "Electrical circuits", icon: "🔌", sec: "9.2",
      note: { vi: "Mạch điện được vẽ bằng kí hiệu chuẩn; mạch khác nhau làm việc khác nhau.",
              en: "Circuits are drawn with standard symbols; different circuits do different jobs." }, n: [
      { id: "diag", vi: "Sơ đồ mạch điện", en: "Circuit diagram", icon: "🗺️", src: ["9.2:0", "9.2:0.0"], lead: { en: "are drawn as a", vi: "được vẽ thành" },
        note: { vi: "Mạch có thể biểu diễn bằng hình vẽ hoặc bằng **sơ đồ mạch điện (circuit diagram)**.",
                en: "A circuit can be shown as a picture or as a **circuit diagram**." }, n: [
        { vi: "Tốt hơn hình vẽ", en: "Better than a picture", icon: "👍", src: "9.2:1", lead: { en: "is", vi: "thì" },
          note: { vi: "Sơ đồ mạch điện có ba ưu điểm so với hình vẽ.", en: "A circuit diagram has three advantages over a picture." }, n: [
          { vi: "Dễ vẽ", en: "Easy to draw", icon: "✏️", src: "9.2:1.0", lead: { en: "since it is", vi: "vì nó" },
            note: { vi: "Sơ đồ mạch điện dễ vẽ hơn hình vẽ.", en: "A circuit diagram is easier to draw than a picture." } },
          { vi: "Kí hiệu chuẩn", en: "Standard symbols", icon: "🔣", src: "9.2:1.1", lead: { en: "since it uses", vi: "vì nó dùng" },
            note: { vi: "Các linh kiện có kí hiệu chuẩn.", en: "The components have standard symbols." } },
          { vi: "Dây vẽ thẳng", en: "Straight-line wires", icon: "📏", src: "9.2:1.2", lead: { en: "since it has", vi: "vì nó có" },
            note: { vi: "Dây được vẽ bằng nét thẳng nên dễ hiểu.", en: "Wires are drawn as straight lines, so it is easy to understand." } }
        ] },
        { vi: "Quy tắc khi vẽ", en: "Drawing rules", icon: "📐", src: "9.2:6", lead: { en: "follows", vi: "tuân theo" },
          note: { vi: "Khi vẽ sơ đồ: không để hở nét, không vẽ dây xuyên qua linh kiện.", en: "When drawing: leave no gaps, never draw a wire through a component." }, n: [
          { vi: "Hở nét ở góc", en: "Gaps at corners", icon: "🚫", src: "9.2:6.0", lead: { en: "never leaves", vi: "không để" },
            note: { vi: "Không để hở nét, nhất là ở các góc và ở chỗ dây nối vào linh kiện.",
                    en: "No gaps, especially at corners and where wires join components." } },
          { vi: "Dây xuyên linh kiện", en: "Wires through parts", icon: "❌", src: "9.2:6.1", lead: { en: "never draws", vi: "không vẽ" },
            note: { vi: "Không vẽ dây xuyên qua linh kiện.", en: "Never draw a wire through a component." } }
        ] }
      ] },
      { id: "sym", vi: "Kí hiệu mạch điện", en: "Circuit symbols", icon: "🔣", src: ["9.2:2", "9.2:2.1", "9.2:2.2"], lead: { en: "use", vi: "dùng" },
        note: { vi: "**Kí hiệu mạch điện (circuit symbols)** chuẩn dùng ở mọi nước để không ai nhầm. Sách có bảng tên, kí hiệu, chức năng.",
                en: "Standard **circuit symbols** are used in every country so no one is confused. The book has a table of name, symbol, job." }, n: [
        { vi: "Đèn đủ kiểu dáng", en: "Lamps of all shapes", icon: "💡", src: "9.2:2.0", lead: { en: "are shared by", vi: "dùng chung cho" },
          note: { vi: "Có nhiều kiểu bóng đèn to nhỏ, hình dạng khác nhau, nhưng tất cả có cùng một kí hiệu.",
                  en: "Lamps come in many sizes and shapes, but they all have the same symbol." } },
        { id: "symcell", vi: "Pin: vạch dài và ngắn", en: "Cell: long and short line", icon: "🔋", src: ["9.2:3", "9.2:3.1"], lead: { en: "draw a cell as", vi: "vẽ pin là" },
          note: { vi: "Hai vạch song song: vạch dài là cực dương (+), vạch ngắn là cực âm (−).",
                  en: "Two parallel lines: the longer is the positive (+) terminal, the shorter the negative (−)." }, n: [
          { vi: "Năng lượng cho dòng điện", en: "Energy for the current", icon: "⚡", src: "9.2:3", lead: { en: "gives", vi: "cung cấp" },
            note: { vi: "Pin cung cấp năng lượng để dòng điện chạy.", en: "A cell provides the energy for the current to flow." } }
        ] },
        { id: "symamm", vi: "Ampe kế: chữ A", en: "Ammeter: letter A", icon: "🅰️", src: ["9.2:3", "9.2:3.0"], lead: { en: "draw ammeter as", vi: "vẽ ampe kế là" },
          note: { vi: "Vòng tròn có chữ A, hai bên nối dây.", en: "A circle with the letter A, with wires on both sides." }, n: [
          { vi: "Dòng điện", en: "The current", icon: "📏", src: "9.2:3", lead: { en: "measures", vi: "đo" },
            note: { vi: "**Ampe kế (ammeter)** đo dòng điện trong mạch.", en: "An **ammeter** measures the current in a circuit." } }
        ] },
        { vi: "Đèn: vòng tròn có ×", en: "Lamp: circle with ×", icon: "💡", src: ["9.2:4", "9.2:4.0"], lead: { en: "draw a lamp as", vi: "vẽ đèn là" },
          note: { vi: "Kí hiệu bóng đèn: một vòng tròn có dấu × bên trong.", en: "Lamp symbol: a circle with a cross inside." }, n: [
          { vi: "Ánh sáng", en: "Light", icon: "✨", src: "9.2:4", lead: { en: "gives out", vi: "phát ra" },
            note: { vi: "Bóng đèn phát ra ánh sáng.", en: "A lamp gives out light." } }
        ] },
        { vi: "Chuông: nửa hình tròn", en: "Buzzer: half circle", icon: "🔔", src: ["9.2:4", "9.2:4.1"], lead: { en: "draw buzzer as", vi: "vẽ chuông là" },
          note: { vi: "Kí hiệu chuông (buzzer): một hình nửa tròn nối với hai đầu dây.", en: "Buzzer symbol: a half circle joined to two wires." }, n: [
          { vi: "Tiếng kêu", en: "Sound", icon: "🔊", src: "9.2:4", lead: { en: "makes", vi: "phát ra" },
            note: { vi: "Chuông phát ra tiếng kêu.", en: "A buzzer makes a sound." } }
        ] },
        { id: "switch", vi: "Công tắc", en: "Switch", icon: "🔘", src: "9.2:5", lead: { en: "draw switch as", vi: "vẽ công tắc là" },
          note: { vi: "Công tắc mở làm dòng điện ngừng; công tắc đóng làm dòng điện chạy.", en: "An open switch stops the current; a closed switch starts it." }, n: [
          { vi: "Mở: dòng điện ngừng", en: "Open: current stops", icon: "⛔", src: "9.2:5.0", lead: { en: "can be", vi: "có thể" },
            note: { vi: "Kí hiệu công tắc mở: thanh gạt hở lên, không chạm đầu bên kia.", en: "Open switch symbol: the lever is raised and does not touch the other contact." } },
          { vi: "Đóng: dòng điện chạy", en: "Closed: current flows", icon: "✅", src: "9.2:5.1", lead: { en: "can also be", vi: "cũng có thể" },
            note: { vi: "Kí hiệu công tắc đóng: thanh gạt nằm sát, nối liền hai đầu.", en: "Closed switch symbol: the lever lies flat and joins the two contacts." } }
        ] }
      ] },
      { id: "bell", vi: "Chuông cửa", en: "Doorbell", icon: "🚪", src: "9.2:7", lead: { en: "can make a", vi: "có thể làm" },
        note: { vi: "Mạch khác nhau làm việc khác nhau: pin, công tắc và chuông làm được chuông cửa.",
                en: "Different circuits do different jobs: a cell, a switch and a buzzer can make a doorbell." }, n: [
        { vi: "Pin + công tắc + chuông", en: "Cell + switch + buzzer", icon: "🔔", src: "9.2:7.0", lead: { en: "is made of", vi: "gồm" },
          note: { vi: "Mạch gồm một pin, một công tắc và một chuông.", en: "The circuit has one cell, one switch and one buzzer." } },
        { vi: "Nhấn công tắc ngoài cửa", en: "A press at the door", icon: "👆", src: "9.2:7.1", lead: { en: "rings after", vi: "kêu khi có" },
          note: { vi: "Nhấn công tắc ở ngoài cửa: chuông kêu, gây chú ý cho người trong nhà.",
                  en: "Press the switch outside the door: the buzzer sounds and alerts people inside." } }
      ] },
      { id: "room", vi: "Đèn phòng + ampe kế", en: "Room light + ammeter", icon: "🏠", src: ["9.2:8", "9.2:8.0"], lead: { en: "can also make a", vi: "cũng làm được" },
        note: { vi: "Mạch có pin, công tắc, đèn và **ampe kế (ammeter)**: thắp sáng phòng và đo dòng điện.",
                en: "A cell, a switch, a lamp and an **ammeter**: it lights a room and measures the current." }, n: [
        { vi: "Dòng nhỏ đi = pin yếu", en: "Falling current = cell low", icon: "🪫", src: "9.2:8.1", lead: { en: "warns by", vi: "báo bằng" },
          note: { vi: "Dòng điện nhỏ đi nghĩa là pin sắp hết năng lượng dự trữ: biết khi nào cần thay pin.",
                  en: "A smaller current means the cell is running out of stored energy: time to replace it." } },
        { vi: "Đèn mờ dần", en: "A slowly dimming lamp", icon: "🌒", src: "9.2:8.2", lead: { en: "also shows", vi: "cũng cho thấy" },
          note: { vi: "Đèn cũng mờ đi, nhưng có thể bạn không nhận ra cho tới khi đã ngồi trong bóng tối!",
                  en: "The lamp also gets dimmer, but you may not notice until you are sitting in the dark!" } }
      ] }
    ] },

    // ───────────── 9.3 Measuring the flow of current ─────────────
    { id: "meas", vi: "Đo dòng điện", en: "Measuring current", icon: "📏", sec: "9.3",
      note: { vi: "Đo dòng điện bằng ampe kế mắc nối tiếp; đơn vị là ampe (A).", en: "Current is measured with an ammeter in series; the unit is the amp (A)." }, n: [
      { vi: "Tốc độ electron", en: "Electron speed", icon: "🏎️", src: ["9.3:0", "9.3:0.0"], lead: { en: "tracks", vi: "phản ánh" },
        note: { vi: "Khi có dòng điện, electron chuyển động (bài 9.1).", en: "When current flows, electrons move (Topic 9.1)." }, n: [
        { vi: "Dòng điện lớn hơn", en: "A larger current", icon: "⏩", src: "9.3:0", lead: { en: "faster means", vi: "nhanh hơn thì" },
          note: { vi: "Electron chạy nhanh hơn thì dòng điện tăng.", en: "When electrons move more quickly, the current increases." } },
        { vi: "Dòng điện nhỏ hơn", en: "A smaller current", icon: "⏪", src: "9.3:0", lead: { en: "slower means", vi: "chậm hơn thì" },
          note: { vi: "Electron chạy chậm hơn thì dòng điện giảm.", en: "When electrons move more slowly, the current decreases." } }
      ] },
      { id: "amm", vi: "Ampe kế", en: "Ammeter", icon: "🎚️", src: ["9.3:1", "9.3:1.0"], lead: { en: "is done with an", vi: "được làm bằng" },
        note: { vi: "**Ampe kế (ammeter)** là linh kiện dùng để đo dòng điện (bài 9.2).", en: "An **ammeter** is the component used to measure current (Topic 9.2)." }, n: [
        { vi: "Ampe (A)", en: "Amps (A)", icon: "🅰️", src: ["9.3:1", "9.3:1.1"], lead: { en: "reads in", vi: "đo theo đơn vị" },
          note: { vi: "Đơn vị dòng điện là **ampe (amps)**, kí hiệu là chữ A.", en: "Current is measured in **amps**; the symbol is the letter A." } },
        { vi: "Kim chỉ hoặc hiện số", en: "Needle or digital", icon: "🔢", src: ["9.3:2", "9.3:2.0"], lead: { en: "comes as", vi: "có loại" },
          note: { vi: "Có ampe kế kim chỉ (thang 0–20) và ampe kế hiện số (00.00): khác nhau nhưng cùng một việc.",
                  en: "A needle ammeter (0–20 scale) and a digital one (00.00): they look different but do the same job." }, n: [
          { vi: "Hai chốt nối dây", en: "Two terminals", icon: "🔗", src: "9.3:2.1", lead: { en: "both have", vi: "đều có" },
            note: { vi: "Cả hai loại đều có hai chốt (terminals) để nối dây vào.", en: "Both kinds have two terminals for wires to be attached." } }
        ] },
        { vi: "Chốt đỏ và chốt đen", en: "Red and black terminals", icon: "🔴", src: ["9.3:3", "9.3:3.0"], lead: { en: "has", vi: "có" },
          note: { vi: "Một chốt màu đỏ, chốt kia màu đen.", en: "One terminal is red, the other black." }, n: [
          { vi: "Chốt đỏ → phía cực +", en: "Red → positive side", icon: "➕", src: ["9.3:3", "9.3:3.1"], lead: { en: "connects", vi: "nối" },
            note: { vi: "Chốt đỏ nối thẳng vào cực dương, hoặc tới cực dương qua các linh kiện khác.",
                    en: "The red terminal joins the positive terminal, directly or through other components." } }
        ] },
        { vi: "Kí hiệu: vòng tròn chữ A", en: "Symbol: A in a circle", icon: "⭕", src: ["9.3:4", "9.3:4.0"], lead: { en: "is drawn as", vi: "được vẽ là" },
          note: { vi: "Trên sơ đồ, hai đầu kí hiệu như nhau: không cần vẽ chốt đỏ, chốt đen.",
                  en: "On a diagram both ends of the symbol are the same: no red or black terminal is drawn." } },
        { id: "series", vi: "Mắc nối tiếp", en: "In series", icon: "⛓️", src: "9.3:5", lead: { en: "is always wired", vi: "luôn được" },
          note: { vi: "Ampe kế luôn được **mắc nối tiếp (in series)** với các linh kiện khác.", en: "An ammeter is always connected **in series** with the other components." }, n: [
          { vi: "Nối đầu – cuối, không rẽ", en: "End to end, no branches", icon: "➖", src: "9.3:5.0", lead: { en: "=", vi: "=" },
            note: { vi: "Nối tiếp: linh kiện nối đầu – cuối, cái này sau cái kia; mạch không có nhánh rẽ.",
                    en: "In series: components joined end to end, one after another, with no branches." } },
          { vi: "Với pin, công tắc, đèn", en: "With cell, switch, lamp", icon: "🔌", src: "9.3:5.1", lead: { en: "is shown", vi: "được minh hoạ" },
            note: { vi: "Hình: ampe kế mắc nối tiếp với pin, công tắc và đèn; sơ đồ bên cạnh vẽ cùng mạch đó.",
                    en: "Picture: an ammeter in series with a cell, a switch and a lamp; a diagram of the same circuit beside it." } }
        ] },
        { vi: "Số chỉ kèm đơn vị", en: "Reading with its unit", icon: "📝", src: "9.3:6", lead: { en: "gives a", vi: "cho" },
          note: { vi: "Khi ghi số chỉ của ampe kế, luôn ghi kèm đơn vị, ví dụ 2,0 A.", en: "When you write an ammeter reading, always give the unit, e.g. 2.0 A." } }
      ] },
      { id: "xyz", vi: "Đo ở X, Y và Z", en: "Measuring at X, Y and Z", icon: "📍", src: "9.3:8", lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Thí nghiệm: đo dòng điện ở ba vị trí của mạch nối tiếp có hai đèn và công tắc.",
                en: "Experiment: measure the current at three positions in a series circuit with two lamps and a switch." }, n: [
        { vi: "Hai đèn, công tắc nối tiếp", en: "Two lamps, switch in series", icon: "🔌", src: "9.3:8.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Mắc hai đèn và công tắc nối tiếp với pin; chưa mắc ampe kế.", en: "Connect two lamps and a switch in series with a cell; no ammeter yet." } },
        { vi: "Vẽ chiều electron", en: "Arrows for electrons", icon: "↪️", src: "9.3:8.2", lead: { en: "→ second", vi: "→ thứ hai" },
          note: { vi: "Chép sơ đồ mạch, thêm mũi tên chỉ chiều electron chạy.", en: "Copy the circuit diagram and add arrows for the way the electrons flow." } },
        { vi: "Dự đoán: giữ, giảm, tăng?", en: "Predict: same, less, more?", icon: "🤔", src: ["9.3:9", "9.3:9.0", "9.3:9.1"], lead: { en: "→ third", vi: "→ thứ ba" },
          note: { vi: "X trước hai đèn, Y giữa, Z sau. Dòng điện giữ nguyên, giảm dần hay tăng dần quanh mạch?",
                  en: "X before the lamps, Y between, Z after. Does the current stay the same, decrease or increase around the circuit?" } },
        { vi: "Đo ở X, rồi Y, rồi Z", en: "Measure at X, then Y, Z", icon: "🎚️", src: ["9.3:10", "9.3:10.0", "9.3:10.1", "9.3:10.2"], lead: { en: "→ fourth", vi: "→ thứ tư" },
          note: { vi: "Đặt ampe kế ở X, đóng công tắc, ghi số chỉ; làm lại ở Y và Z. Mở công tắc trước khi sửa mạch.",
                  en: "Ammeter at X, close the switch, record; repeat at Y and Z. Open the switch before changing the circuit." } },
        { vi: "Tìm xu hướng, giải thích", en: "Find the trend, explain", icon: "📈", src: ["9.3:10.3", "9.3:10.4"], lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Mô tả xu hướng, kiểm tra dự đoán, giải thích bằng chuyển động của electron. Kết quả nhắc lại ở bài 9.5.",
                  en: "Describe the trend, check the prediction, explain with how electrons move. The result comes back in Topic 9.5." } }
      ] }
    ] },

    // ───────────── 9.4 Conductors and insulators ─────────────
    { id: "mat", vi: "Vật dẫn điện, cách điện", en: "Conductors and insulators", icon: "🔦", sec: "9.4",
      note: { vi: "Vật dẫn điện cho dòng điện chạy qua; vật cách điện thì không.", en: "Conductors let current flow; insulators do not." }, n: [
      { id: "cond", vi: "Vật dẫn điện", en: "Conductor", icon: "🔩", src: ["9.4:0", "9.4:1"], lead: { en: "names a", vi: "gồm" },
        note: { vi: "**Vật dẫn điện (conductor)** **dẫn điện (conduct electricity)**: vật liệu có electron tự do chuyển động.",
                en: "A **conductor** is a material that can **conduct electricity**: its electrons are free to move." }, n: [
        { vi: "Dòng điện chạy qua", en: "Current to flow through", icon: "➡️", src: "9.4:0.0", lead: { en: "allows", vi: "cho" },
          note: { vi: "Vật dẫn điện **cho dòng điện chạy qua (allow current to flow)**.", en: "A conductor will **allow current to flow** through it." } },
        { vi: "Electron tự do", en: "Free electrons", icon: "🏃", src: ["9.4:1.0", "9.4:1.1"], lead: { en: "has", vi: "có" },
          note: { vi: "Dòng điện là dòng electron (bài 9.1), nên vật dẫn điện cho electron chạy qua.",
                  en: "Current is a flow of electrons (Topic 9.1), so a conductor lets electrons flow." } },
        { id: "metal", vi: "Mọi kim loại", en: "Every metal", icon: "⚙️", src: ["9.4:2", "9.4:2.0"], lead: { en: "includes", vi: "bao gồm" },
          note: { vi: "Mọi kim loại đều dẫn điện vì electron trong kim loại tự do chuyển động.",
                  en: "All metals are conductors because the electrons in metals are free to move." } },
        { id: "wires", vi: "Dây và đường dẫn", en: "Wires and tracks", icon: "〰️", src: "9.4:2.1", lead: { en: "is used for", vi: "được dùng làm" },
          note: { vi: "Dây mang dòng điện được làm từ kim loại.", en: "Wires that carry electric current are made from metal." }, n: [
          { id: "copper", vi: "Đồng, vỏ nhựa", en: "Copper, plastic-coated", icon: "🟠", src: ["9.4:3", "9.4:3.0"], lead: { en: "at home are", vi: "trong nhà là" },
            note: { vi: "Dây điện trong nhà và trường học chủ yếu bằng đồng có vỏ nhựa bọc ngoài.",
                    en: "Most wires in houses and schools are copper with a plastic coating." } },
          { vi: "Nhôm hoặc thép", en: "Aluminium or steel", icon: "🗼", src: ["9.4:3.1", "9.4:3.2"], lead: { en: "far away are", vi: "đi xa là" },
            note: { vi: "Dây đi xa (có khi dài hàng trăm km) thường bằng nhôm hoặc thép vì rẻ hơn đồng.",
                    en: "Long-distance wires (some hundreds of km long) are usually aluminium or steel, cheaper than copper." } },
          { vi: "Đường đồng trên bảng mạch", en: "Copper tracks on a board", icon: "📱", src: ["9.4:4", "9.4:4.0", "9.4:4.1"], lead: { en: "in phones are", vi: "trong máy là" },
            note: { vi: "Điện thoại, máy tính xách tay dùng **bảng mạch in** có đường đồng thay dây; màu xanh do lớp phủ.",
                    en: "Phones and laptops use a **printed circuit board** with copper tracks instead of wires; green from a coating." } },
          { vi: "Bạc: dẫn tốt hơn đồng", en: "Silver: beats copper", icon: "🥈", src: ["9.4:9", "9.4:9.1"], lead: { en: "are rarely", vi: "hiếm khi là" },
            note: { vi: "Đồng dẫn điện tốt; bạc còn dẫn tốt hơn. Sách hỏi: vì sao dây trong nhà không làm bằng bạc?",
                    en: "Copper conducts well; silver conducts even better. The book asks: why are home wires not made of silver?" } }
        ] }
      ] },
      { id: "ins", vi: "Vật cách điện", en: "Insulator", icon: "🧤", src: "9.4:5", lead: { en: "also names an", vi: "và cả" },
        note: { vi: "**Vật cách điện (insulator)**: vật liệu không cho dòng điện chạy qua.", en: "An **insulator** is a material that does not let current flow." }, n: [
        { vi: "Phần lớn phi kim", en: "Most non-metals", icon: "🪵", src: "9.4:5.0", lead: { en: "includes", vi: "bao gồm" },
          note: { vi: "Phần lớn phi kim là vật cách điện: nhựa, gỗ, không khí, vải bông (cotton).",
                  en: "Most non-metals are insulators: plastic, wood, air and cotton." } },
        { vi: "Dòng electron", en: "The flow of electrons", icon: "🛑", src: ["9.4:6", "9.4:6.0", "9.4:6.1"], lead: { en: "inhibits", vi: "ngăn cản" },
          note: { vi: "Electron không tự do chuyển động nên vật cách điện **ngăn cản (inhibit)** dòng điện – khác vật dẫn điện.",
                  en: "Its electrons are not free to move, so an insulator will **inhibit** current – unlike a conductor." } },
        { vi: "Vỏ nhựa nhiều màu", en: "Coloured plastic coats", icon: "🌈", src: ["9.4:5.1", "9.4:7.2"], lead: { en: "makes", vi: "làm thành" },
          note: { vi: "Vỏ nhựa làm được nhiều màu để nhận ra từng dây.", en: "Plastic coatings can be different colours to identify each wire." } },
        { id: "plug", vi: "Phích cắm, vỏ dây", en: "Plugs and cable coats", icon: "🔌", src: ["9.4:7", "9.4:7.0"], lead: { en: "protects us in", vi: "bảo vệ ta ở" },
          note: { vi: "Phích cắm làm bằng nhựa nên con người cầm vào được an toàn.", en: "A plug is made of plastic so people can safely touch it." }, n: [
          { vi: "Thân nhựa, chân kim loại", en: "Plastic body, metal pins", icon: "🔌", src: "9.4:9.2", lead: { en: "has a", vi: "có" },
            note: { vi: "Phích cắm ở mỗi nước một kiểu; sách hỏi vì sao thân bằng nhựa còn chân cắm bằng kim loại.",
                    en: "Plugs differ by country; the book asks why the body is plastic but the pins are metal." } },
          { vi: "Không bị điện giật", en: "No electric shocks", icon: "⚡", src: "9.4:7.1", lead: { en: "prevents", vi: "chống" },
            note: { vi: "Dây đi ra từ phích được bọc nhựa để bảo vệ con người khỏi bị điện giật.",
                    en: "The wire from the plug is coated in plastic to protect people from electric shocks." } }
        ] },
        { id: "pylon", vi: "Sứ cách điện trên cột", en: "Insulators on pylons", icon: "🗼", src: ["9.4:8", "9.4:8.0"], lead: { en: "is fitted as", vi: "được lắp thành" },
          note: { vi: "Cái cách điện ngăn dòng điện chạy từ dây dẫn (conductor) vào cột kim loại (metal pylon).",
                  en: "Insulators stop current flowing from the conductor into the metal pylon." }, n: [
          { vi: "Năng lượng mất xuống đất", en: "Energy lost to the ground", icon: "⬇️", src: "9.4:8.1", lead: { en: "stops", vi: "ngăn" },
            note: { vi: "Nếu dòng điện chạy vào cột, năng lượng điện sẽ bị tiêu hao xuống đất.",
                    en: "If current flowed into the pylon, electrical energy would be dissipated into the ground." } },
          { vi: "Người, vật bị giật", en: "Shocks to people, animals", icon: "🐦", src: "9.4:8.2", lead: { en: "avoids", vi: "tránh" },
            note: { vi: "Người và động vật chạm vào cột sẽ không bị điện giật.", en: "People and animals touching the pylon do not get electric shocks." } }
        ] }
      ] },
      { id: "test", vi: "Thử bằng kẹp cá sấu", en: "Crocodile clip test", icon: "🐊", src: "9.4:11", lead: { en: "are sorted by a", vi: "phân biệt bằng" },
        note: { vi: "Mạch có pin, đèn và hai **kẹp cá sấu (crocodile clips)** để thử vật liệu dẫn điện hay cách điện.",
                en: "A circuit with a cell, a lamp and two **crocodile clips** tests if a material conducts or insulates." }, n: [
        { vi: "Chạm hai kẹp vào nhau", en: "Touch the clips together", icon: "🤏", src: "9.4:11.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Mắc mạch, chạm hai kẹp vào nhau và quan sát bóng đèn.", en: "Set up the circuit, touch the clips together and watch the lamp." } },
        { vi: "Kẹp từng vật liệu", en: "Clip in each material", icon: "🧪", src: "9.4:11.2", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Thử từng vật liệu bằng cách kẹp nó vào giữa hai kẹp cá sấu.", en: "Test each material by connecting it between the crocodile clips." } },
        { vi: "Kim loại trông như cách điện", en: "Metals that seem insulators", icon: "❓", src: "9.4:11.4", lead: { en: "can be fooled by", vi: "có thể nhầm với" },
          note: { vi: "Một số đồ vật kim loại trông như vật cách điện trong phép thử này; sách hỏi vì sao và cách chứng minh chúng dẫn điện.",
                  en: "Some metal objects may look like insulators in this test; the book asks why, and how to show they do conduct." } }
      ] }
    ] },

    // ───────────── 9.5 Adding or removing components ─────────────
    { id: "addrm", vi: "Thêm, bớt linh kiện", en: "Adding or removing parts", icon: "🔧", sec: "9.5", src: ["9.5:3", "9.5:3.0", "9.5:3.1"],
      note: { vi: "**Thêm linh kiện (adding components)** hay **bớt linh kiện (removing components)** làm thay đổi dòng điện; tuỳ linh kiện nào: pin hay đèn.",
              en: "**Adding components** or **removing components** changes the current; it depends which ones: cells or lamps." }, n: [
      { id: "same", vi: "Dòng điện như nhau", en: "Same current everywhere", icon: "🟰", src: ["9.5:0", "9.5:0.0"], lead: { en: "builds on", vi: "dựa trên" },
        note: { vi: "Dòng điện như nhau ở mọi chỗ trong mạch nối tiếp (thí nghiệm ở bài 9.3).",
                en: "Current is the same all the way around a series circuit (the experiment in Topic 9.3)." }, n: [
        { id: "train", vi: "Giống một đoàn tàu", en: "Like a train", icon: "🚆", src: "9.5:1", lead: { en: "works", vi: "hoạt động" },
          note: { vi: "Electron trong mạch nối tiếp giống một đoàn tàu.", en: "Electrons in a series circuit are like a train." }, n: [
          { vi: "Cùng một tốc độ", en: "One speed for all", icon: "🚃", src: ["9.5:1.0", "9.5:1.2"], lead: { en: "moves at", vi: "chạy với" },
            note: { vi: "Toa sau không chạy nhanh hơn toa đầu; electron trong mọi dây cũng chạy cùng tốc độ.",
                    en: "The back of a train cannot go faster than the front; electrons in all the wires move at the same speed." } },
          { vi: "Cùng chạy một lúc", en: "Moving all at once", icon: "🚦", src: ["9.5:1.1", "9.5:1.2"], lead: { en: "starts", vi: "bắt đầu" },
            note: { vi: "Một phần chạy là cả đoàn tàu chạy; electron ở một chỗ chạy là tất cả cùng chạy.",
                    en: "When one part of the train moves, all of it moves; when electrons start in one part, they all start." } }
        ] },
        { vi: "Ampe kế ở mọi vị trí", en: "Ammeter in any position", icon: "📍", src: ["9.5:2", "9.5:2.1"], lead: { en: "is read the same", vi: "đọc như nhau" },
          note: { vi: "Đặt ampe kế ở **vị trí (position)** nào trong mạch nối tiếp cũng cho cùng một số chỉ.",
                  en: "An ammeter at any **position** in a series circuit gives the same reading." } },
        { vi: "Linh kiện xếp thứ tự khác", en: "Parts in another order", icon: "🔀", src: "9.5:2.0", lead: { en: "stays with", vi: "vẫn giữ khi" },
          note: { vi: "Đổi thứ tự các linh kiện giống hệt nhau trong mạch nối tiếp, dòng điện vẫn như cũ.",
                  en: "Put the same components of a series circuit in a different order: the current is the same." } }
      ] },
      { id: "morecells", vi: "Số pin", en: "Number of cells", icon: "🔋", lead: { en: "varies", vi: "thay đổi" },
        note: { vi: "Trường hợp 1: thêm hoặc bớt pin, giữ nguyên các linh kiện khác.", en: "Case 1: add or remove cells, keeping the other components the same." }, n: [
        { id: "chem", vi: "Kho năng lượng hoá học", en: "Chemical energy store", icon: "🧪", src: ["9.5:4", "9.5:4.0", "9.5:4.1"], lead: { en: "sets the", vi: "quyết định" },
          note: { vi: "Pin là kho năng lượng hoá học (bài 3.5). Thêm pin = thêm năng lượng hoá học để chuyển thành năng lượng điện.",
                  en: "Cells are chemical energy stores (Topic 3.5). More cells = more chemical energy to change to electrical energy." } },
        { vi: "Hai pin: 1,4 A → 2,8 A", en: "Two cells: 1.4 A → 2.8 A", icon: "⏫", src: ["9.5:5", "9.5:5.0", "9.5:5.1"], lead: { en: "doubled, gives", vi: "gấp đôi thì" },
          note: { vi: "Hai mạch giống hệt nhau trừ số pin: hai pin có năng lượng điện gấp đôi, đèn sáng hơn, dòng điện tăng gấp đôi.",
                  en: "Two circuits alike except for the cells: two cells give double the electrical energy, a brighter lamp, double the current." } },
        { vi: "Dòng điện tăng hay giảm", en: "Current up or down", icon: "↕️", src: "9.5:6", lead: { en: "pushes", vi: "đẩy" },
          note: { vi: "Thêm pin làm dòng điện tăng; bớt pin làm dòng điện giảm (các linh kiện khác giữ nguyên).",
                  en: "Adding cells increases the current; removing cells decreases it (other components kept the same)." } },
        { vi: "Đèn hỏng, dây nóng", en: "Broken lamps, hot wires", icon: "🔥", src: "9.5:6.0", lead: { en: "can risk", vi: "có thể gây" },
          note: { vi: "Cẩn thận khi thêm pin: đèn có thể bị hỏng và dây có thể nóng lên.", en: "Be careful adding cells: lamps can be damaged and wires can get hot." } }
      ] },
      { id: "morelamps", vi: "Số đèn", en: "Number of lamps", icon: "💡", lead: { en: "also varies", vi: "cũng thay đổi" },
        note: { vi: "Trường hợp 2: thêm hoặc bớt đèn, giữ nguyên các linh kiện khác.", en: "Case 2: add or remove lamps, keeping the other components the same." }, n: [
        { vi: "Ánh sáng và nhiệt", en: "Light and thermal energy", icon: "✨", src: ["9.5:7", "9.5:7.0", "9.5:7.1"], lead: { en: "turns energy to", vi: "biến điện thành" },
          note: { vi: "Electron mang năng lượng điện; đi qua đèn, chúng trao một phần cho đèn, đèn biến thành ánh sáng và nhiệt năng.",
                  en: "Electrons carry electrical energy; at a lamp they pass some on, and the lamp changes it to light and thermal energy." } },
        { vi: "Hai đèn: 1,4 A → 0,7 A", en: "Two lamps: 1.4 A → 0.7 A", icon: "⏬", src: ["9.5:8", "9.5:8.2"], lead: { en: "doubled, gives", vi: "gấp đôi thì" },
          note: { vi: "Thêm một đèn: electron chạy với nửa tốc độ, dòng điện giảm một nửa, các đèn **mờ hơn (dimmer)**.",
                  en: "Add a lamp: electrons move at half the speed, the current halves and the lamps are **dimmer**." }, n: [
          { vi: "Chậm khắp vòng mạch", en: "Slower all the way round", icon: "🐢", src: "9.5:8.0", lead: { en: "slows electrons", vi: "làm electron" },
            note: { vi: "Dòng điện như nhau ở mọi vị trí: electron chậm lại trên khắp vòng mạch, không chỉ ở chỗ có đèn.",
                    en: "Current is the same at every position: electrons slow down all the way round, not only at the lamp." } },
          { vi: "Mờ hơn = kém sáng", en: "Dimmer = less bright", icon: "🌗", src: "9.5:8.1", lead: { en: "=", vi: "=" },
            note: { vi: "Mờ hơn nghĩa là các đèn không sáng bằng đèn trong mạch một đèn.",
                    en: "Dimmer means the lamps do not shine as brightly as the lamp in the one-lamp circuit." } }
        ] },
        { vi: "Dòng điện giảm hay tăng", en: "Current down or up", icon: "↕️", src: "9.5:9", lead: { en: "pulls", vi: "kéo" },
          note: { vi: "Thêm đèn làm dòng điện giảm; bớt đèn làm dòng điện tăng (các linh kiện khác giữ nguyên).",
                  en: "Adding lamps decreases the current; removing lamps increases it (other components kept the same)." } }
      ] },
      { vi: "Thí nghiệm thêm đèn, pin", en: "Adding lamps, then cells", icon: "🔬", src: "9.5:11", lead: { en: "is measured by", vi: "được đo qua" },
        note: { vi: "Đo dòng điện khi lần lượt thêm đèn, rồi khi thêm pin; tuân thủ quy tắc an toàn.",
                en: "Measure the current as lamps are added, then as cells are added; follow the safety rules." }, n: [
        { vi: "Quy tắc an toàn", en: "Safety rules", icon: "⚠️", src: "9.5:11.1", lead: { en: "follows", vi: "tuân theo" },
          note: { vi: "Không bỏ hết đèn chỉ để pin; không nối ampe kế thẳng vào pin; đèn sáng quá thì tắt ngay.",
                  en: "Never leave only cells; never join an ammeter straight to cells; if a lamp is too bright, switch off at once." } },
        { vi: "1 pin, thêm đèn 1→3", en: "1 cell, lamps 1 → 3", icon: "💡", src: "9.5:11.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Phần 1: một pin, công tắc, một đèn, ampe kế; ghi dòng điện; thêm đèn thứ hai, thứ ba, mỗi lần ghi.",
                  en: "Part 1: one cell, a switch, one lamp and an ammeter; record; add a second, then a third lamp, recording each time." } },
        { vi: "3 đèn, thêm pin 1→3", en: "3 lamps, cells 1 → 3", icon: "🔋", src: "9.5:11.3", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Phần 2: ba đèn với một pin; ghi dòng điện; lặp lại với hai pin rồi ba pin.",
                  en: "Part 2: three lamps with one cell; record the current; repeat with two cells, then three." } }
      ] }
    ] },

    // ───────────── traps ─────────────
    { vi: "Dễ nhầm", en: "Common mistakes", icon: "⚠️", n: [
      { id: "usedup", vi: "Đèn không “ăn” dòng điện", en: "Lamps don't use up current", icon: "🟰", lead: { en: "forget that", vi: "quên rằng" },
        note: { vi: "Dòng điện ở X, Y, Z như nhau; đèn nhận năng lượng điện từ electron, không làm mất electron.",
                en: "The current is the same at X, Y and Z; a lamp takes electrical energy from the electrons, not the electrons." } },
      { id: "trapdir", vi: "Electron chạy từ − tới +", en: "Electrons go from − to +", icon: "🔄", lead: { en: "reverse that", vi: "đảo ngược rằng" },
        note: { vi: "Electron mang điện tích âm: bị cực âm đẩy ra, bị cực dương hút về.", en: "Electrons are negative: pushed away from −, pulled towards +." } },
      { vi: "Vạch dài là cực +", en: "Long line = + terminal", icon: "🔋", lead: { en: "confuse that", vi: "nhầm rằng" },
        note: { vi: "Trong kí hiệu pin, vạch dài hơn là cực dương, vạch ngắn hơn là cực âm.", en: "In the cell symbol, the longer line is positive and the shorter line negative." } }
    ] }
  ] },
  links: [
    { a: "symcell", b: "term", vi: "chỉ rõ", en: "shows" },
    { a: "cur", b: "amm", vi: "đo bằng", en: "measured with" },
    { a: "symamm", b: "amm", vi: "là kí hiệu của", en: "is the symbol of" },
    { a: "cond", b: "free", vi: "dẫn điện nhờ", en: "conducts thanks to" },
    { a: "ins", b: "free", vi: "không có", en: "has none" },
    { a: "switch", b: "closed", vi: "đóng → tạo", en: "closes to make" },
    { a: "room", b: "cell", vi: "báo pin yếu", en: "warns of a low" },
    { a: "xyz", b: "same", vi: "cho thấy", en: "shows" },
    { a: "rope", b: "train", vi: "giống", en: "is like" },
    { a: "series", b: "same", vi: "luôn có", en: "always has" },
    { a: "cell", b: "chem", vi: "là một", en: "is a" },
    { a: "trapdir", b: "charge", vi: "vì", en: "because of" },
    { a: "plug", b: "copper", vi: "bọc ngoài", en: "coats" },
    { a: "metal", b: "copper", vi: "ví dụ là", en: "such as" }
  ]
});
