// 🧠 Concept map — Unit 5 Materials and cycles on Earth (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 5, full: true,
  // Only class activities (getting started, discussions, timelines, reports, debates) or the book's own questions with no new fact
  skip: [
    "5.1:0.0", "5.1:2.2", "5.1:3.3", "5.1:4.2", "5.1:6.2", "5.1:7.4", "5.1:9.3", "5.1:11.2", "5.1:11.3",
    "5.2:0.0", "5.2:0.1", "5.2:2.2", "5.2:3.3", "5.2:5.3", "5.2:7.2", "5.2:9.4", "5.2:11.4",
    "5.3:0.0", "5.3:1.1", "5.3:2.2", "5.3:3", "5.3:4.2", "5.3:4.3", "5.3:5.4", "5.3:10.3",
    "5.4:0.1", "5.4:1.2", "5.4:3.1", "5.4:6.2", "5.4:9.1",
    "5.5:0.0", "5.5:1.3", "5.5:4.4", "5.5:9.3", "5.5:11.2", "5.5:12.4"
  ],
  root: { vi: "Vật liệu và chu trình Trái Đất", en: "Materials and cycles on Earth", icon: "🌍",
    note: { vi: "Từ hạt nhỏ nhất trong nguyên tử, đến độ tinh khiết của vàng và muối, đến thời tiết, kỉ băng hà và khí quyển đang ấm lên.",
            en: "From the tiniest particles inside an atom, to the purity of gold and salt, to the weather, ice ages and a warming atmosphere." },
    n: [
    // ───────────── 5.1 The structure of the atom ─────────────
    { id: "atomb", vi: "Cấu tạo nguyên tử", en: "Structure of the atom", icon: "⚛️", sec: "5.1",
      note: { vi: "Nguyên tử gồm hạt nhân (proton, neutron) và electron quanh nó; mô hình này do nhiều nhà khoa học cùng xây dựng.",
              en: "An atom has a nucleus (protons and neutrons) with electrons around it; many scientists built this model together." }, n: [
      { id: "atoms", vi: "Nguyên tử", en: "Atoms", icon: "🔬", src: ["5.1:0", "5.1:0.1"], lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "**Nguyên tử (atoms)** nhỏ đến mức chỉ những kính hiển vi mạnh nhất mới thấy được.",
                en: "**Atoms** are so small that only the most powerful microscopes can show them." }, n: [
        { vi: "«Không thể chia cắt»", en: "'Cannot be split'", icon: "🏛️", src: "5.1:0.2", lead: { en: "is named from", vi: "có tên từ" },
          note: { vi: "Từ «atom» đến từ tiếng Hy Lạp, nghĩa là «không thể chia cắt».", en: "The word 'atom' comes from a Greek word meaning 'cannot be split'." } },
        { id: "same", vi: "Giống nhau trong một nguyên tố", en: "Same in one element", icon: "🟰", src: "5.1:0.3", lead: { en: "are all the", vi: "đều" },
          note: { vi: "Mọi nguyên tử của một nguyên tố giống nhau; nguyên tố khác nhau có nguyên tử khác nhau.",
                  en: "All atoms of one element are the same; different elements have different atoms." } }
      ] },
      { id: "sub", vi: "Hạt dưới nguyên tử", en: "Sub-atomic particles", icon: "🧩", src: ["5.1:1", "5.1:1.0", "5.1:1.1"], lead: { en: "are made of", vi: "gồm" },
        note: { vi: "**Hạt dưới nguyên tử (sub-atomic particles)**: **proton (protons)**, **neutron (neutrons)** và **electron (electrons)**.",
                en: "Atoms are made of smaller **sub-atomic particles**: **protons**, **neutrons** and **electrons**." }, n: [
        { vi: "Cùng một cách sắp xếp", en: "Same plan in every atom", icon: "📐", src: "5.1:1.2", lead: { en: "follow", vi: "theo" },
          note: { vi: "Ba loại hạt được sắp xếp theo cùng một cách trong mọi nguyên tử.", en: "The three kinds of particle are arranged in a similar way in all atoms." } }
      ] },
      { id: "nuc", vi: "Hạt nhân", en: "Nucleus", icon: "🎯", src: "5.1:2", lead: { en: "has a centre:", vi: "có tâm là" },
        note: { vi: "Proton và neutron dồn sát nhau ở tâm thành **hạt nhân (nucleus)**; electron chuyển động quanh hạt nhân.",
                en: "Protons and neutrons are packed together in the centre: the **nucleus**. Electrons move around it." }, n: [
        { vi: "Nguyên tử helium", en: "Helium atom", icon: "🎈", src: "5.1:2.0", lead: { en: "is drawn for", vi: "được vẽ cho" },
          note: { vi: "Hình trong sách: hạt nhân helium có 2 proton và 2 neutron, 2 electron chuyển động quanh.", en: "The book's diagram: a helium nucleus of 2 protons and 2 neutrons, with 2 electrons moving around it." } },
        { vi: "Nhân tế bào", en: "Nucleus of a cell", icon: "🦠", src: "5.1:2.1", lead: { en: "≠", vi: "≠" },
          note: { vi: "Đừng nhầm hạt nhân nguyên tử với nhân tế bào: hai thứ hoàn toàn khác nhau.", en: "Do not confuse the nucleus of an atom with the nucleus of a cell: they are completely different." } }
      ] },
      { id: "mass", vi: "Khối lượng các hạt", en: "Mass of the particles", icon: "⚖️", src: ["5.1:3", "5.1:3.0"], lead: { en: "differ in", vi: "khác nhau về" },
        note: { vi: "Ba loại hạt có tính chất khác nhau, trước hết là khối lượng.", en: "The three particles have different properties – first of all, their mass." }, n: [
        { vi: "Proton và neutron", en: "Protons and neutrons", icon: "🟣", src: "5.1:3.2", lead: { en: "is equal for", vi: "bằng nhau ở" },
          note: { vi: "Proton và neutron có cùng khối lượng, lớn hơn electron rất nhiều.", en: "Protons and neutrons have the same mass, much more than electrons." } },
        { vi: "Electron", en: "Electrons", icon: "🪶", src: "5.1:3.1", lead: { en: "is tiny for", vi: "rất nhỏ ở" },
          note: { vi: "Electron hầu như không có khối lượng.", en: "Electrons have almost no mass." } }
      ] },
      { id: "chg", vi: "Điện tích", en: "Electrical charge", icon: "⚡", src: ["5.1:4", "5.1:4.0"], lead: { en: "carry", vi: "mang" },
        note: { vi: "**Điện tích (electrical charge)**: proton dương, electron âm, neutron không mang điện.",
                en: "**Electrical charge**: protons are positive, electrons are negative, neutrons have no charge." }, n: [
        { vi: "Proton", en: "Protons", icon: "➕", src: "5.1:4.0", lead: { en: "is + on", vi: "dương ở" } },
        { vi: "Neutron", en: "Neutrons", icon: "⚪", lead: { en: "is zero on", vi: "bằng 0 ở" } },
        { id: "elec", vi: "Electron", en: "Electrons", icon: "➖", lead: { en: "is − on", vi: "âm ở" } },
        { vi: "Cùng độ lớn", en: "Same size, + and −", icon: "🟰", src: "5.1:4.1", lead: { en: "has", vi: "có" },
          note: { vi: "Điện tích âm của một electron đúng bằng độ lớn điện tích dương của một proton.", en: "The negative charge of an electron is exactly the same size as the positive charge of a proton." } },
        { id: "esa", vi: "Lực hút tĩnh điện", en: "Electrostatic attraction", icon: "🧲", src: ["5.1:6", "5.1:6.1"], lead: { en: "causes", vi: "gây ra" },
          note: { vi: "**Lực hút tĩnh điện (electrostatic attraction)** giữa proton dương và electron âm giữ mỗi nguyên tử lại với nhau.",
                  en: "The **electrostatic attraction** between positive protons and negative electrons holds each atom together." }, n: [
          { vi: "Dương hút âm", en: "+ and − attract", icon: "🤝", src: "5.1:6.0", lead: { en: "works because", vi: "vì" },
            note: { vi: "Điện tích dương và điện tích âm hút nhau.", en: "Positive and negative charges attract each other." } }
        ] }
      ] },
      { id: "space", vi: "Khoảng trống", en: "Empty space", icon: "🌌", src: ["5.1:5", "5.1:5.0"], lead: { en: "is mostly", vi: "phần lớn là" },
        note: { vi: "Electron ở khá xa hạt nhân, nên phần lớn thể tích nguyên tử là khoảng trống.", en: "Electrons are quite far from the nucleus, so most of an atom's volume is empty space." }, n: [
        { vi: "Không có gì, kể cả không khí", en: "Nothing, not even air", icon: "🚫", src: "5.1:5.1", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Khoảng trống này thật sự trống rỗng: không có không khí hay bất cứ thứ gì.", en: "This space is truly empty: there is no air or anything else in it." } }
      ] },
      { id: "hist", vi: "Tìm ra cấu tạo nguyên tử", en: "Discovering the atom", icon: "🕰️", src: ["5.1:7.0", "5.1:11"], lead: { en: "was found by", vi: "được tìm ra nhờ" },
        note: { vi: "Mô hình nguyên tử là thành quả của nhiều nhà khoa học; mỗi người xây dựng trên ý tưởng của người trước.",
                en: "The model of the atom came from many scientists; each one built on the ideas of others." }, n: [
        { id: "thom", vi: "J. J. Thompson", en: "J. J. Thompson", icon: "👨‍🔬", src: ["5.1:7", "5.1:7.1"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Nhà khoa học người Anh; cuối thập niên 1890 tìm ra electron.", en: "A British scientist; he discovered the electron in the late 1890s." }, n: [
          { id: "plum", vi: "Mô hình bánh pudding mận", en: "Plum pudding model", icon: "🍮", src: ["5.1:7.2", "5.1:7.3"], lead: { en: "suggested", vi: "đề xuất" },
            note: { vi: "Electron nằm rải rác, ngẫu nhiên trong một khối vật chất mang điện dương – như trái cây trong bánh.",
                    en: "Electrons scattered at random through positively charged matter – like fruit in a cake or pudding." } }
        ] },
        { id: "ruth", vi: "Ernest Rutherford", en: "Ernest Rutherford", icon: "🥼", src: ["5.1:8", "5.1:8.0"], lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Học trò của Thompson, quê New Zealand; tìm ra proton (1909) và hạt nhân (1911).", en: "Thompson's student, from New Zealand; he discovered the proton (1909) and the nucleus (1911)." }, n: [
          { id: "foil", vi: "Thí nghiệm lá vàng", en: "Gold foil experiment", icon: "🎯", src: ["5.1:8.1", "5.1:8.2"], lead: { en: "did", vi: "làm" },
            note: { vi: "Bắn hạt nhanh, nhỏ hơn nguyên tử, vào lá vàng rất mỏng; đầu dò cho biết hạt đi đâu.",
                    en: "He fired fast particles, smaller than an atom, at very thin gold foil; detectors showed where they went." } },
          { vi: "Hạt bị lệch hướng", en: "A few deflected", icon: "↗️", src: "5.1:8.3", lead: { en: "saw", vi: "thấy" },
            note: { vi: "Phần lớn hạt đi thẳng qua; chỉ khoảng 1 trên 8000 hạt **bị lệch hướng (deflected)**.",
                    en: "Most particles passed straight through; only about 1 in 8000 were **deflected** – their direction changed." } },
          { vi: "Hiếm hạt bật ngược lại", en: "A rare one bounced back", icon: "↩️", src: "5.1:8.4", lead: { en: "even saw", vi: "còn thấy" } }
        ] },
        { id: "rmod", vi: "Mô hình Rutherford", en: "Rutherford's model", icon: "🪐", src: ["5.1:9", "5.1:9.0", "5.1:9.1"], lead: { en: "→ so", vi: "→ vì thế" },
          note: { vi: "Nguyên tử phần lớn là khoảng trống; hạt nhân nhỏ, đặc, mang điện dương ở tâm, electron ở quanh.",
                  en: "Atoms are mostly empty space, with a small, dense, positive nucleus at the centre and electrons around it." } },
        { vi: "James Chadwick", en: "James Chadwick", icon: "🔎", src: "5.1:9.2", lead: { en: "→ in 1932", vi: "→ năm 1932" },
          note: { vi: "Làm việc cùng Rutherford và Thompson; năm 1932 chứng minh neutron tồn tại.", en: "He worked with Rutherford and Thompson; in 1932 he proved that neutrons exist." } },
        { vi: "Vẫn đang khám phá", en: "Still growing", icon: "🌐", src: ["5.1:11.0", "5.1:11.1"], lead: { en: "→ today", vi: "→ ngày nay" },
          note: { vi: "Ba ông đều nhận giải Nobel; ngày nay nhiều nước cùng dùng Máy va chạm Hadron Lớn ở Thụy Sĩ.",
                  en: "All three won Nobel prizes; today scientists from many countries use the Large Hadron Collider in Switzerland." } }
      ] },
      { id: "peer", vi: "Kiểm chứng phát hiện", en: "Checking discoveries", icon: "🧐", src: ["5.1:10", "5.1:10.0"], lead: { en: "is checked by", vi: "được kiểm bởi" },
        note: { vi: "Nhà khoa học viết lại điều đã làm và ý nghĩa của nó, để người khác kiểm tra.", en: "Scientists write about what they did and what they think it means, so others can check it." }, n: [
        { vi: "Hợp tác", en: "Collaboration", icon: "🤝", src: "5.1:10.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Công trình phức tạp: nhiều nhà khoa học ở nhiều nước cùng làm.", en: "Complicated work: many scientists in different countries working together." } },
        { vi: "Bình duyệt", en: "Peer review", icon: "📝", src: "5.1:10.2", lead: { en: "+", vi: "+" },
          note: { vi: "Người khác xem kĩ kết quả, lặp lại thí nghiệm, tìm lỗi hoặc kết luận sai.", en: "Others look closely at the findings, repeat the experiments and look for mistakes or wrong conclusions." } },
        { vi: "Duyệt công bằng", en: "Fair review", icon: "⚖️", src: "5.1:10.3", lead: { en: "must be", vi: "phải" },
          note: { vi: "Nhiều hơn một người duyệt; xem có đủ số đo để ủng hộ kết luận; người duyệt không bị tác giả tác động.",
                  en: "More than one reviewer; enough measurements to support the conclusions; reviewers not influenced by the authors." } }
      ] }
    ] },

    // ───────────── 5.2 Purity ─────────────
    { id: "purb", vi: "Độ tinh khiết", en: "Purity", icon: "💎", sec: "5.2",
      note: { vi: "Chất tinh khiết chỉ có một thứ; vàng, bạc, kim cương, muối biển và thuốc đều được đo hoặc làm cho tinh khiết.",
              en: "A pure substance holds only one thing; gold, silver, diamonds, sea salt and medicines are measured or made pure." }, n: [
      { id: "pureel", vi: "Nguyên tố tinh khiết", en: "Pure element", icon: "🟡", src: ["5.2:0", "5.2:0.3"], lead: { en: "means a", vi: "nghĩa là" },
        note: { vi: "Chỉ có một loại nguyên tử, mọi nguyên tử giống hệt nhau – như vàng nguyên chất.", en: "Only one type of atom, all exactly the same – like pure gold." }, n: [
        { vi: "Đãi vàng bên suối", en: "Panning for gold", icon: "🥘", src: "5.2:0.2", lead: { en: "is found by", vi: "được tìm bằng" },
          note: { vi: "Ảnh mở đầu: đãi vàng trong chảo bên một con suối.", en: "The opening photo: panning for gold in a pan beside a stream." } }
      ] },
      { id: "carat", vi: "Cara", en: "Carat", icon: "💍", src: ["5.2:1", "5.2:1.0", "5.2:1.1"], lead: { en: "of gold is in", vi: "vàng tính bằng" },
        note: { vi: "**Cara (carat)**: thước đo độ tinh khiết của vàng. 24 cara là vàng nguyên chất; càng nhiều vàng, độ tinh khiết càng cao.",
                en: "**Carat** measures the purity of gold. 24 carat is pure gold; the more gold, the higher the purity." }, n: [
        { vi: "18 phần vàng trên 24", en: "18 parts gold of 24", icon: "🧮", src: "5.2:1.2", lead: { en: "18 carat has", vi: "vàng 18 cara có" },
          note: { vi: "6 phần còn lại là kim loại khác như bạc hoặc đồng: đó là hợp kim.", en: "The other 6 parts are other metals such as silver or copper: it is an alloy." } },
        { id: "pct", vi: "Phần trăm vàng", en: "Percentage of gold", icon: "➗", src: ["5.2:2", "5.2:2.0"], lead: { en: "converts to", vi: "đổi ra" },
          note: { vi: "Phần trăm = số cara ÷ 24 × 100. Ví dụ 18/24 × 100 = 75%.", en: "Percentage = carat ÷ 24 × 100. For example 18/24 × 100 = 75%." }, n: [
          { vi: "Màu đổi theo cara", en: "Colour changes", icon: "🎨", src: "5.2:2.1", lead: { en: "shows as", vi: "thể hiện qua" },
            note: { vi: "Ảnh mẫu 8, 14, 18, 24 cara: màu đổi từ hơi ánh đồng sang vàng óng.", en: "Samples of 8, 14, 18 and 24 carat: the colour goes from slightly coppery to yellow-gold." } }
        ] }
      ] },
      { id: "silv", vi: "Bạc: phần trên 1000", en: "Silver: parts per 1000", icon: "🥈", src: ["5.2:3", "5.2:3.0"], lead: { en: "is marked in", vi: "được ghi bằng" },
        note: { vi: "Bạc ghi số phần bạc trên 1000 phần; chiếc nhẫn khắc số 925.", en: "Silver is marked with the parts of silver per 1000; the photo shows a ring stamped 925." }, n: [
        { vi: "925 = 92.5% bạc", en: "925 = 92.5% silver", icon: "🧮", src: "5.2:3.1", lead: { en: "gives", vi: "cho" },
          note: { vi: "925/1000 × 100 = 92.5%.", en: "925/1000 × 100 = 92.5%." } },
        { vi: "900 kém tinh khiết hơn", en: "900 is less pure", icon: "📉", src: "5.2:3.2", lead: { en: "compares:", vi: "so sánh:" },
          note: { vi: "Bạc ghi 900 có độ tinh khiết thấp hơn bạc ghi 925.", en: "Silver marked 900 is of lower purity than silver marked 925." } }
      ] },
      { id: "dia", vi: "Kim cương", en: "Diamond", icon: "💎", src: ["5.2:4", "5.2:4.0", "5.2:4.1"], lead: { en: "is seen in", vi: "thấy ở" },
        note: { vi: "Kim cương tinh khiết chỉ có carbon, xếp theo một cách đặc biệt; không màu và **trong mờ (translucent)** – cho ánh sáng đi qua.",
                en: "Pure diamond is only carbon atoms arranged in a particular way; colourless and **translucent** – it lets light through." }, n: [
        { vi: "Kim cương có màu", en: "Coloured diamonds", icon: "🌈", src: "5.2:5", lead: { en: "becomes", vi: "trở thành" },
          note: { vi: "Khi nguyên tử nguyên tố khác thay chỗ một số nguyên tử carbon.", en: "When atoms of another element replace some carbon atoms." }, n: [
          { vi: "Nitrogen", en: "Nitrogen", icon: "🟨", src: "5.2:5.0", lead: { en: "turns yellow by", vi: "hóa vàng nhờ" },
            note: { vi: "Vài nguyên tử carbon trong một triệu bị thay bằng nitrogen.", en: "A few carbon atoms per million replaced by nitrogen." } },
          { vi: "Boron", en: "Boron", icon: "🟦", src: "5.2:5.1", lead: { en: "turns blue by", vi: "hóa xanh lam nhờ" } },
          { vi: "N, Ni hoặc H (hiếm nhất)", en: "N, Ni or H (rarest)", icon: "🟩", src: "5.2:5.2", lead: { en: "turns green by", vi: "hóa xanh lục nhờ" },
            note: { vi: "Cứ 1000 nguyên tử carbon có một bị thay bằng nitrogen, nickel hoặc hydrogen.", en: "One atom per 1000 carbon atoms replaced by nitrogen, nickel or hydrogen." } }
        ] }
      ] },
      { id: "sea", vi: "Nước biển", en: "Seawater", icon: "🌊", src: ["5.2:6", "5.2:6.0"], lead: { en: "is tested on", vi: "được xét ở" },
        note: { vi: "Nước biển là hỗn hợp: nước và nhiều muối như sodium chloride.", en: "Seawater is a mixture: water and several salts such as sodium chloride." }, n: [
        { id: "beds", vi: "Ruộng muối", en: "Salt beds", icon: "☀️", src: ["5.2:6.1", "5.2:6.2"], lead: { en: "gives salt in", vi: "cho muối ở" },
          note: { vi: "Nước biển trong ô nông bay hơi nhờ nhiệt Mặt Trời – như ở Nha Trang.", en: "Seawater in flat, shallow beds evaporates in the Sun's heat – as in Nha Trang, Vietnam." } },
        { vi: "35 g muối trong 1000 g", en: "35 g salts in 1000 g", icon: "🧂", src: "5.2:7", lead: { en: "contains", vi: "chứa" },
          note: { vi: "Khoảng 3.5% là muối, nhưng chỉ 68% số muối là sodium chloride: 68/100 × 35 = 23.8 g.", en: "About 3.5% is salts, but only 68% of the salts is sodium chloride: 68/100 × 35 = 23.8 g." }, n: [
          { vi: "Các muối khác", en: "The other salts", icon: "📊", src: "5.2:7.0", lead: { en: "also has", vi: "còn có" },
            note: { vi: "Magnesium chloride 14.6%, sodium sulfate 11.4%, calcium chloride 3.1%, muối khác 2.9%.", en: "Magnesium chloride 14.6%, sodium sulfate 11.4%, calcium chloride 3.1%, other salts 2.9%." } },
          { vi: "Muối biển chưa tinh khiết", en: "Sea salt is not pure", icon: "⚠️", src: "5.2:7.1", lead: { en: "so", vi: "nên" },
            note: { vi: "Muốn có sodium chloride tinh khiết phải loại bỏ các muối khác.", en: "To get pure sodium chloride you must remove the other salts." } }
        ] },
        { vi: "Muối tạo từ acid", en: "Salts come from acids", icon: "🧪", src: ["5.2:8", "5.2:8.0"], lead: { en: "holds salts:", vi: "chứa muối:" },
          note: { vi: "Tên muối cho biết acid: sodium chloride từ hydrochloric acid, sodium sulfate từ sulfuric acid.",
                  en: "A salt's name tells the acid: sodium chloride from hydrochloric acid, sodium sulfate from sulfuric acid." } },
        { id: "evap", vi: "Cân, đun, cân lại", en: "Weigh, heat, weigh", icon: "🔥", src: "5.2:9", lead: { en: "is measured by", vi: "được đo bằng" },
          note: { vi: "Tìm khối lượng muối: cân nước biển, đun cho nước bay hơi rồi cân muối còn lại.", en: "Find the mass of salts: weigh the seawater, heat to evaporate the water, weigh the salts left." }, n: [
          { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "5.2:9.0", lead: { en: "uses", vi: "dùng" },
            note: { vi: "Bát sứ, kẹp, đèn Bunsen, kiềng, tam giác sứ, kính bảo hộ, cân điện tử, nước biển.", en: "Evaporating basin, tongs, Bunsen burner, tripod, pipe-clay triangle, safety glasses, top pan balance." } },
          { vi: "Các bước 1–5", en: "Steps 1 to 5", icon: "🔢", src: ["5.2:9.1", "5.2:9.2", "5.2:9.3"], lead: { en: "→ follows", vi: "→ theo" },
            note: { vi: "Đánh giá rủi ro → cân bát → cân nước biển → đun đến khi bắn tóe rồi nhấc ra → bát nguội, cân muối.",
                    en: "Risk assessment → weigh basin → weigh seawater → heat until it spits, then remove → basin cool, weigh salts." } }
        ] }
      ] },
      { id: "prod", vi: "Sản phẩm tinh khiết", en: "Pure products", icon: "💊", src: ["5.2:10", "5.2:10.0"], lead: { en: "is needed for", vi: "cần cho" },
        note: { vi: "Điều chế thuốc cần sản phẩm tinh khiết: tạp chất làm thuốc mất tác dụng hoặc gây hại.", en: "Medicines must be pure: impurities could stop them working or harm the patient." }, n: [
        { vi: "Một sản phẩm: dễ", en: "One product: easy", icon: "1️⃣", src: "5.2:10.1", lead: { en: "is easy with", vi: "dễ khi có" },
          note: { vi: "magnesium + oxygen → magnesium oxide.", en: "magnesium + oxygen → magnesium oxide." } },
        { vi: "Nhiều sản phẩm: lẫn nhau", en: "Several products: mixed", icon: "🔀", src: ["5.2:10.2", "5.2:10.3"], lead: { en: "is hard with", vi: "khó khi có" },
          note: { vi: "Ví dụ: silver nitrate + sodium chloride → sodium nitrate + silver chloride.", en: "For example: silver nitrate + sodium chloride → sodium nitrate + silver chloride." } },
        { vi: "Tách và làm tinh khiết", en: "Separate and purify", icon: "🧹", src: "5.2:10.4", lead: { en: "→ so", vi: "→ nên" },
          note: { vi: "Sản phẩm lẫn nhau, có khi lẫn cả chất phản ứng chưa dùng hết.", en: "The products are mixed, and may also be mixed with reactants that were not used up." } },
        { id: "five", vi: "Thí nghiệm năm phản ứng", en: "Five-reaction investigation", icon: "🧫", src: "5.2:11", lead: { en: "is tried in", vi: "được thử trong" },
          note: { vi: "Ghi phương trình chữ, quan sát và **đề xuất (suggest)** cách tách, làm tinh khiết sản phẩm.", en: "Record word equations and observations, and **suggest** how to separate and purify the products." }, n: [
          { vi: "An toàn", en: "Safety", icon: "🥽", src: "5.2:11.0", lead: { en: "needs", vi: "cần" },
            note: { vi: "Luôn đeo kính bảo hộ, rửa tay sau khi dùng hóa chất, đánh giá rủi ro từng phản ứng.", en: "Always wear safety glasses, wash hands after handling chemicals, do a risk assessment for each reaction." } },
          { vi: "Phản ứng 1 đến 5", en: "Reactions 1 to 5", icon: "🧪", src: ["5.2:11.1", "5.2:11.2", "5.2:11.3"], lead: { en: "includes", vi: "gồm" },
            note: { vi: "Silver nitrate, trung hòa bằng burette, barium chloride, lead nitrate, copper carbonate + acid (khí qua nước vôi trong).",
                    en: "Silver nitrate, neutralising with a burette, barium chloride, lead nitrate, copper carbonate + acid (gas into limewater)." } }
        ] }
      ] }
    ] },

    // ───────────── 5.3 Weather and climate ─────────────
    { id: "wcb", vi: "Thời tiết và khí hậu", en: "Weather and climate", icon: "🌦️", sec: "5.3",
      note: { vi: "Thời tiết thay đổi từng phút, từng ngày; khí hậu là thời tiết trung bình qua hơn 30 năm.",
              en: "Weather changes minute by minute and day by day; climate is the average weather over more than 30 years." }, n: [
      { id: "wea", vi: "Thời tiết", en: "Weather", icon: "🌤️", src: ["5.3:0", "5.3:0.1"], lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "**Thời tiết (weather)**: trạng thái của **khí quyển (atmosphere)** và sự thay đổi của nó từng phút, giờ, ngày, tuần.",
                en: "**Weather** is the state of the **atmosphere** and how it changes from minute to minute, hour to hour, day to day." }, n: [
        { vi: "Câu hỏi ngắn hạn", en: "Short-term questions", icon: "❔", src: "5.3:0.2", lead: { en: "is asked as", vi: "được hỏi như" },
          note: { vi: "«Hôm nay trời thế nào?», «Mai có mưa không?» – nghĩ trong thời gian ngắn.", en: "'What is the weather like today?', 'Will it rain tomorrow?' – thinking in the short term." } },
        { vi: "Đổi trong vài phút", en: "Changes in minutes", icon: "⏱️", src: "5.3:6.0", lead: { en: "can change", vi: "có thể đổi" },
          note: { vi: "Thời tiết có thể đổi trong vài giờ, thậm chí vài phút.", en: "Weather can change in a few hours or even minutes." } },
        { vi: "Bốn yếu tố ảnh hưởng", en: "Four things affect it", icon: "🌡️", src: "5.3:8.0", lead: { en: "is affected by", vi: "chịu ảnh hưởng" },
          note: { vi: "Nhiệt độ, độ ẩm, mây và lượng mưa.", en: "Temperature, humidity, cloudiness and precipitation." } }
      ] },
      { id: "parts", vi: "Sáu thành phần thời tiết", en: "Six parts of weather", icon: "🧩", src: "5.3:1", lead: { en: "combines", vi: "kết hợp" },
        note: { vi: "Nhiệt độ, **độ ẩm (humidity)**, lượng mưa, mây, **tầm nhìn xa (visibility)** và gió.",
                en: "Temperature, **humidity**, precipitation, cloudiness, **visibility** and wind." }, n: [
        { vi: "Ảnh ở sáu nước", en: "Photos from six countries", icon: "📸", src: "5.3:1.0", lead: { en: "is seen in", vi: "thấy trong" },
          note: { vi: "Tuyết ở Scotland, sa mạc Namibia, mưa New Zealand, mây Canada, cầu vồng Ireland, bão Bangladesh.", en: "Snow in Scotland, desert in Namibia, rain in New Zealand, cloud in Canada, a rainbow in Ireland, a storm in Bangladesh." } }
      ] },
      { id: "whym", vi: "Vì sao đo thời tiết", en: "Why measure weather", icon: "📈", src: ["5.3:2", "5.3:2.0"], lead: { en: "is measured to", vi: "được đo để" },
        note: { vi: "Để dự báo, tìm quy luật và lưu thông tin thời tiết theo thời gian.", en: "To predict it, see patterns and keep information about the weather over time." }, n: [
        { vi: "Giao thông, lương thực, điện", en: "Transport, food, power", icon: "🚆", src: "5.3:2.1", lead: { en: "because it hits", vi: "vì nó ảnh hưởng" },
          note: { vi: "Bão tuyết, nắng nóng ảnh hưởng giao thông, sản xuất lương thực, điện dùng ở nhà và cả đồ người ta mua.", en: "Snowstorms and heat waves affect transport, food production, how much power homes need and what people buy." } }
      ] },
      { id: "read", vi: "Đo cho đúng", en: "Taking good readings", icon: "🌡️", src: "5.3:4", lead: { en: "needs", vi: "cần" },
        note: { vi: "Đo cùng giờ mỗi ngày, đo trong bóng râm, bầu nhiệt kế chỉ chạm không khí.", en: "Same time each day, in the shade, with the thermometer bulb touching only the air." }, n: [
        { vi: "Cùng giờ mỗi ngày", en: "Same time each day", icon: "⏰", src: "5.3:4.0", lead: { en: "is taken at", vi: "đo vào" } },
        { id: "shade", vi: "Trong bóng râm", en: "In the shade", icon: "⛱️", src: "5.3:4.1", lead: { en: "is taken in", vi: "đo trong" },
          note: { vi: "Không để dưới nắng; bầu nhiệt kế không chạm vào vật gì ngoài không khí.", en: "Not in full Sun; the thermometer bulb touches nothing except the air." } }
      ] },
      { id: "srcs", vi: "Nguồn tin đáng tin", en: "Reliable sources", icon: "🔍", src: ["5.3:5", "5.3:5.0", "5.3:5.1"], lead: { en: "is checked in", vi: "được kiểm ở" },
        note: { vi: "Tìm thông tin thời tiết một nơi (giờ nắng, mưa, gió, tuyết) từ nhiều nguồn rồi so sánh.", en: "Find weather facts for a place (sunshine, rain, wind, snow) from several sources and compare them." }, n: [
        { vi: "Nhiều loại nguồn", en: "Different sources", icon: "📚", src: "5.3:5.2", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Công ty du lịch, cơ quan khí tượng quốc gia, người quan sát địa phương, số liệu nhiều năm.", en: "Travel agents, the national weather service, local weather watchers, records from past years." } },
        { vi: "Nguồn thiên lệch", en: "Biased sources", icon: "🎭", src: "5.3:5.3", lead: { en: "may be", vi: "có thể là" },
          note: { vi: "Ví dụ trang du lịch muốn tả thời tiết đẹp để em đến đó.", en: "For example a travel website that wants the weather to look good so you go there." } }
      ] },
      { id: "clim", vi: "Khí hậu", en: "Climate", icon: "🗺️", src: ["5.3:6", "5.3:6.1"], lead: { en: "averages into", vi: "trung bình thành" },
        note: { vi: "**Khí hậu (climate)**: thời tiết trung bình của một nơi qua thường hơn 30 năm; phải nhiều năm mới đổi.",
                en: "**Climate** is the average weather of a place, usually over more than 30 years; it takes several years to change." }, n: [
        { id: "stats", vi: "Số liệu thống kê", en: "Statistics", icon: "📊", src: ["5.3:7", "5.3:7.0", "5.3:7.1"], lead: { en: "is told by", vi: "được nói bằng" },
          note: { vi: "**Số liệu thống kê (statistics)** cho biết thời tiết bình thường và khoảng các hiện tượng cực đoan.",
                  en: "The **statistics** of the weather: the normal weather and the range of extreme weather at that place." } },
        { vi: "Nhiệt độ và lượng mưa", en: "Temperature and rain", icon: "🌧️", src: ["5.3:8", "5.3:8.1"], lead: { en: "depends on", vi: "phụ thuộc" },
          note: { vi: "Hai yếu tố chính của khí hậu: nhiệt độ và lượng mưa.", en: "Climate's two key factors: temperature and precipitation." } },
        { id: "zones", vi: "Các đới khí hậu", en: "Climate zones", icon: "🌐", src: ["5.3:10", "5.3:10.0"], lead: { en: "is sorted into", vi: "chia thành" },
          note: { vi: "Bản đồ: cực, đài nguyên, núi cao, ôn đới, Địa Trung Hải, khô hạn, nhiệt đới.", en: "The map: polar, tundra, mountains, temperate, Mediterranean, arid and tropical." }, n: [
          { vi: "Cực, ôn đới, khô hạn", en: "Polar, temperate, arid", icon: "🧊", src: "5.3:10.1", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Cực: rất lạnh, khô quanh năm. Ôn đới: đông lạnh, hè ôn hòa. Khô hạn: nóng, khô quanh năm.", en: "Polar: very cold and dry all year. Temperate: cold winters, mild summers. Arid: hot and dry all year." } },
          { vi: "Nhiệt đới, Địa Trung Hải, núi", en: "Tropical, Mediterranean…", icon: "🌴", src: "5.3:10.2", lead: { en: "+", vi: "+" },
            note: { vi: "Nhiệt đới: nóng, ẩm quanh năm. Địa Trung Hải: đông ôn hòa, hè nóng khô. Núi cao/đài nguyên/taiga: rất lạnh quanh năm.",
                    en: "Tropical: hot and wet all year. Mediterranean: mild winters, hot dry summers. Mountains/tundra/taiga: very cold all year." } }
        ] }
      ] },
      { id: "study", vi: "Hai ngành khoa học", en: "Two sciences", icon: "🎓", src: "5.3:9", lead: { en: "is studied in", vi: "được học trong" },
        note: { vi: "Ngành nghiên cứu thời tiết và ngành nghiên cứu khí hậu.", en: "One science studies weather, another studies climate." }, n: [
        { id: "met", vi: "Khí tượng học", en: "Meteorology", icon: "⛅", src: "5.3:9.0", lead: { en: "includes", vi: "gồm" },
          note: { vi: "**Khí tượng học (meteorology)**: ngành học về thời tiết.", en: "**Meteorology**: the study of weather." } },
        { vi: "Khí hậu học", en: "Climatology", icon: "🗺️", src: "5.3:9.1", lead: { en: "+", vi: "+" },
          note: { vi: "**Khí hậu học (climatology)**: ngành học về khí hậu.", en: "**Climatology**: the study of climate." } }
      ] }
    ] },

    // ───────────── 5.4 Climate and ice ages ─────────────
    { id: "iceb", vi: "Khí hậu và kỉ băng hà", en: "Climate and ice ages", icon: "🧊", sec: "5.4",
      note: { vi: "Khí hậu Trái Đất đã dao động giữa lạnh và ấm; tảng đá, hóa thạch và lõi than bùn là bằng chứng.",
              en: "The Earth's climate has swung between cold and warm; boulders, fossils and peat cores are the evidence." }, n: [
      { id: "yuka", vi: "Voi ma mút Yuka", en: "Yuka the mammoth", icon: "🦣", src: "5.4:0", lead: { en: "is shown by", vi: "thấy qua" },
        note: { vi: "Xác voi ma mút con sống khoảng 39 000 năm trước, tìm thấy năm 1977 trong đất đóng băng ở đông Siberia.",
                en: "A baby mammoth that lived about 39 000 years ago, found in 1977 in frozen ground in eastern Siberia." }, n: [
        { vi: "Đất đóng băng quanh năm", en: "Ground frozen all year", icon: "🥶", src: "5.4:0.0", lead: { en: "was kept in", vi: "được giữ trong" },
          note: { vi: "Ở đó lạnh đến mức các lớp đất phía dưới đóng băng cứng quanh năm.", en: "It is so cold there that the lower layers of soil stay frozen solid all year round." } }
      ] },
      { id: "ice25", vi: "Băng 25 000 năm trước", en: "Ice 25 000 years ago", icon: "🗺️", src: ["5.4:1", "5.4:1.0"], lead: { en: "had more", vi: "có nhiều" },
        note: { vi: "Khi Yuka sống và hàng nghìn năm sau, Trái Đất lạnh hơn nhiều; băng phủ nhiều vùng hơn bây giờ.",
                en: "When Yuka lived and for thousands of years after, the Earth was much colder; ice covered much more of it." }, n: [
        { vi: "Nơi từng có băng", en: "Where the ice was", icon: "📍", src: "5.4:1.1", lead: { en: "covered", vi: "phủ" },
          note: { vi: "Phần lớn Bắc Mĩ, Bắc Âu, Greenland, Nam Cực và phía nam dãy Andes.", en: "Much of North America, northern Europe, Greenland, Antarctica and the southern Andes." } }
      ] },
      { id: "gi", vi: "Băng hà và gian băng", en: "Glacial and interglacial", icon: "🔁", src: "5.4:3.0", lead: { en: "swings between", vi: "dao động giữa" },
        note: { vi: "Trong 450 000 năm qua, khí hậu đã chuyển qua lại giữa hai loại thời kì.", en: "Over the last 450 000 years the climate has swung between the two kinds of period." }, n: [
        { id: "glac", vi: "Thời kì băng hà", en: "Glacial period", icon: "❄️", src: ["5.4:2", "5.4:2.0", "5.4:2.1"], lead: { en: "includes", vi: "gồm" },
          note: { vi: "**Thời kì băng hà (glacial period)**: rất lạnh, kéo dài đến khoảng 10 000 năm trước. «Glacial» = «đóng băng».",
                  en: "A **glacial period**: very cold, lasting until about 10 000 years ago. 'Glacial' means 'frozen'." } },
        { id: "inter", vi: "Thời kì gian băng", en: "Interglacial period", icon: "🌱", src: "5.4:3", lead: { en: "+", vi: "+" },
          note: { vi: "**Thời kì gian băng (interglacial period)**: Trái Đất đang ở thời kì này. «Inter» = «ở giữa».",
                  en: "An **interglacial period**: the Earth is in one now. 'Inter' means 'between'." } },
        { vi: "Băng lan ra, rút lại", en: "Ice spreads and shrinks", icon: "↕️", src: ["5.4:4", "5.4:4.0"], lead: { en: "moves the ice:", vi: "làm băng:" },
          note: { vi: "Gian băng: băng vĩnh cửu chỉ gần hai cực. Băng hà: băng lan xa khỏi hai cực.", en: "Interglacial: permanent ice only near the poles. Glacial: ice spreads far from both poles." } },
        { vi: "Không phải lúc nào cũng có", en: "Not always a cycle", icon: "☀️", src: ["5.4:5", "5.4:5.0", "5.4:5.1"], lead: { en: "has gaps:", vi: "có lúc ngừng:" },
          note: { vi: "**Chu kì (cycle)** băng hà – gian băng không phải lúc nào cũng có: có lúc không có băng vĩnh cửu, kể cả ở hai cực.",
                  en: "This **cycle** did not always happen: for long times there was no permanent ice, not even at the poles." } }
      ] },
      { id: "iceage", vi: "Kỉ băng hà", en: "Ice ages", icon: "🏔️", src: ["5.4:6", "5.4:6.0"], lead: { en: "are grouped in", vi: "nhóm lại thành" },
        note: { vi: "**Kỉ băng hà (ice ages)**: các thời kì lạnh xen giữa thời kì ấm, gồm cả băng hà và gian băng. Đồ thị từ 2500 triệu năm trước.",
                en: "**Ice ages**: the cold times between warm ones, with glacials and interglacials. The graph goes back 2500 million years." }, n: [
        { vi: "Trái Đất quả cầu tuyết", en: "Snowball Earth", icon: "☃️", src: "5.4:6.1", lead: { en: "was coldest as", vi: "lạnh nhất khi" },
          note: { vi: "Kỉ bắt đầu khoảng 850 triệu năm trước: có thể cả Trái Đất phủ băng tuyết.", en: "The ice age from about 850 million years ago: perhaps the whole Earth was covered with ice and snow." } }
      ] },
      { id: "evid", vi: "Bằng chứng khí hậu xưa", en: "Evidence of past climate", icon: "🕵️", lead: { en: "is proven by", vi: "được chứng minh" },
        note: { vi: "Đá, vết xước, hóa thạch và lõi than bùn cho biết khí hậu xưa.", en: "Rocks, scratches, fossils and peat cores tell us about past climates." }, n: [
        { id: "boul", vi: "Tảng đá lớn", en: "Boulders", icon: "🪨", src: ["5.4:7", "5.4:7.0", "5.4:7.1"], lead: { en: "includes", vi: "gồm" },
          note: { vi: "**Tảng đá lớn (boulder)** ở chỗ lạ như Yosemite: sông băng cổ mang tới rồi để lại khi tan.",
                  en: "**Boulders** in strange places such as Yosemite: ancient glaciers carried them and left them when the ice melted." } },
        { id: "glacier", vi: "Sông băng", en: "Glaciers", icon: "🏞️", src: ["5.4:8", "5.4:8.0", "5.4:8.2"], lead: { en: "is left by", vi: "do để lại" },
          note: { vi: "**Sông băng (glaciers)**: dòng băng chảy chậm xuống dốc, từ tuyết bị nén nhiều năm; mang đá theo (ảnh: Iceland).",
                  en: "**Glaciers**: rivers of ice moving slowly downhill, made from snow pressed into ice; they carry rocks (photo: Iceland)." }, n: [
          { vi: "Vết xước trên đá", en: "Scratches on rock", icon: "〰️", src: "5.4:8.1", lead: { en: "leave", vi: "để lại" },
            note: { vi: "Băng di chuyển kéo lê đá khác qua mặt đá.", en: "Moving ice dragged other rocks across the rock surface." } }
        ] },
        { vi: "Hóa thạch vùng lạnh", en: "Cold-climate fossils", icon: "🦴", src: ["5.4:9", "5.4:9.0"], lead: { en: "+", vi: "+" },
          note: { vi: "Hóa thạch sinh vật sống ở nơi rất lạnh được tìm thấy ở nơi nay khá ấm.", en: "Fossils of living things adapted to very cold places, found where it is now quite warm." } },
        { id: "peat", vi: "Đầm than bùn", en: "Peat bog", icon: "🟫", src: ["5.4:10", "5.4:10.0"], lead: { en: "+ also", vi: "+ cả" },
          note: { vi: "**Đầm than bùn (peat bog)**: thực vật chết phân hủy rất chậm (thiếu oxygen, hơi acid); lớp càng sâu càng cổ.",
                  en: "A **peat bog**: dead plants decay very slowly (no oxygen, slightly acidic); the deeper the layer, the older it is." }, n: [
          { vi: "Lấy lõi bằng auger", en: "Core taken with an auger", icon: "🪛", src: ["5.4:10.1", "5.4:10.2"], lead: { en: "is sampled as", vi: "lấy mẫu thành" },
            note: { vi: "Auger rút ra một lõi; giữ đúng thứ tự để biết phần nào cổ nhất.", en: "An auger removes a core; keep it in the right order to know which part is oldest." } }
        ] },
        { id: "pollen", vi: "Phấn hoa ở New Zealand", en: "Pollen in a NZ core", icon: "🌼", src: ["5.4:11", "5.4:11.0", "5.4:11.1"], lead: { en: "→ read from", vi: "→ đọc từ" },
          note: { vi: "Lớp sâu nhất 127 000 năm tuổi; biết mỗi cây sống ở khí hậu nào nên suy ra khí hậu từng thời.",
                  en: "The deepest layer is 127 000 years old; knowing each plant's climate tells the climate at each time." }, n: [
          { vi: "Câu chuyện từ dưới lên", en: "The story, bottom to top", icon: "📜", src: "5.4:11.2", lead: { en: "tells", vi: "kể" },
            note: { vi: "Băng hà → rừng ấm (gian băng) → lạnh đi, đồng cỏ tăng → cây cận núi cao (băng hà) → ấm lên, rừng đồng bằng.",
                    en: "Glacial → warm forest (interglacial) → cooler, more grassland → subalpine plants (glacial) → warmer, lowland forest." } }
        ] }
      ] }
    ] },

    // ───────────── 5.5 Atmosphere and climate ─────────────
    { id: "atmb", vi: "Khí quyển và khí hậu", en: "Atmosphere and climate", icon: "🌫️", sec: "5.5",
      note: { vi: "Khí quyển đã đổi từ carbon dioxide sang nitrogen và oxygen; nay con người lại làm carbon dioxide tăng.",
              en: "The atmosphere changed from carbon dioxide to nitrogen and oxygen; now humans are making carbon dioxide rise again." }, n: [
      { id: "volc", vi: "Khí từ núi lửa", en: "Gases from volcanoes", icon: "🌋", src: ["5.5:0", "5.5:0.1"], lead: { en: "began as", vi: "bắt đầu là" },
        note: { vi: "**Khí quyển (atmosphere)**: lớp khí trên bề mặt Trái Đất, hình thành từ khí núi lửa khi Trái Đất còn trẻ (khoảng 4600 triệu năm trước).",
                en: "The atmosphere is the layer of gas above the Earth; it formed from volcanic gases when the Earth was young (about 4600 million years ago)." }, n: [
        { vi: "Trái Đất nóng chảy", en: "A hot, molten Earth", icon: "🔥", src: "5.5:0.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Rất nóng hàng triệu năm; nguội dần thành vỏ rắn; núi lửa hoạt động mạnh hơn nay nhiều.", en: "Very hot for millions of years; cooled to a solid crust; far more volcanoes than now." } },
        { id: "oceans", vi: "Mưa tạo đại dương", en: "Rain made the oceans", icon: "🌧️", src: "5.5:0.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Hơi nước từ núi lửa ngưng tụ, rơi thành mưa, tạo hồ và đại dương đầu tiên.", en: "Water vapour from volcanoes condensed, fell as rain and formed the first lakes and oceans." } }
      ] },
      { id: "comp", vi: "Xưa và nay", en: "Then and now", icon: "⏳", src: "5.5:1", lead: { en: "changed from", vi: "đã đổi từ" },
        note: { vi: "4000 triệu năm trước: chủ yếu carbon dioxide, hầu như không có oxygen. Nay: nitrogen 78%, oxygen 21%.",
                en: "4000 million years ago: mainly carbon dioxide, little or no oxygen. Now: 78% nitrogen, 21% oxygen." }, n: [
        { vi: "Ban đầu: 95% CO₂", en: "Early: 95% CO₂", icon: "🟤", src: "5.5:1.0", lead: { en: "was", vi: "từng là" },
          note: { vi: "95% carbon dioxide, 4% hơi nước, ít methane, ammonia, nitrogen; bề mặt trên 400 °C.", en: "95% carbon dioxide, 4% water vapour, traces of methane, ammonia, nitrogen; surface above 400 °C." } },
        { id: "today", vi: "Nay: 78% N₂, 21% O₂", en: "Now: 78% N₂, 21% O₂", icon: "🔵", src: "5.5:1.1", lead: { en: "is now", vi: "nay là" },
          note: { vi: "Một ít carbon dioxide, hơi nước, ammonia, methane; bề mặt trung bình 20 °C.", en: "Traces of carbon dioxide, water vapour, ammonia and methane; average surface 20 °C." } },
        { vi: "Sao Kim 467 °C", en: "Venus at 467 °C", icon: "🪐", src: "5.5:1.2", lead: { en: "was like", vi: "giống" },
          note: { vi: "Khí quyển ban đầu giống Sao Kim ngày nay: bề mặt đủ nóng để làm chảy chì.", en: "The early atmosphere was like Venus today: its surface is hot enough to melt lead." } }
      ] },
      { id: "photo", vi: "Quang hợp", en: "Photosynthesis", icon: "🌿", src: "5.5:2", lead: { en: "added oxygen by", vi: "thêm oxygen nhờ" },
        note: { vi: "**Quang hợp (photosynthesis)**: vi sinh vật rồi thực vật dùng carbon dioxide tạo thức ăn và thải oxygen.",
                en: "**Photosynthesis**: micro-organisms and then plants used carbon dioxide to make food and gave out oxygen." }, n: [
        { vi: "Vi sinh vật đại dương", en: "Ocean micro-organisms", icon: "🦠", src: "5.5:2.0", lead: { en: "→ first in", vi: "→ đầu tiên ở" },
          note: { vi: "Khoảng 3500 triệu năm trước, trong đại dương.", en: "About 3500 million years ago, in the oceans." } },
        { vi: "Phương trình chữ", en: "Word equation", icon: "✍️", src: "5.5:2.1", lead: { en: "=", vi: "=" },
          note: { vi: "carbon dioxide + water → glucose + oxygen (glucose là một loại đường).", en: "carbon dioxide + water → glucose + oxygen (glucose is a sugar)." } },
        { vi: "Dải đá đỏ iron oxide", en: "Red iron oxide bands", icon: "🟥", src: "5.5:2.2", lead: { en: "is proven by", vi: "được chứng minh" },
          note: { vi: "Đủ oxygen để kết hợp với sắt trong đá – như dải đỏ ở Dallo (Ethiopia), 2.1–2.0 tỉ năm tuổi.", en: "Enough oxygen to combine with iron in rocks – like the red bands at Dallo, Ethiopia, 2.1–2.0 billion years old." } }
      ] },
      { id: "carb", vi: "Carbon đi đâu", en: "Where carbon went", icon: "🔄", lead: { en: "stores carbon", vi: "cất carbon" },
        note: { vi: "Đến 200 triệu năm trước khí quyển chỉ còn rất ít carbon dioxide: carbon đã vào sinh vật, nhiên liệu và đá.",
                en: "By 200 million years ago little carbon dioxide was left: the carbon had gone into living things, fuels and rocks." }, n: [
        { id: "recyc", vi: "Được quay vòng", en: "Recycled", icon: "♻️", src: ["5.5:3", "5.5:3.0", "5.5:3.1"], lead: { en: "is", vi: "được" },
          note: { vi: "Carbon thành một phần sinh vật; khi chúng chết và thối rữa, carbon **được quay vòng (recycled)** về môi trường.",
                  en: "Carbon became part of living things; when they die and rot, the carbon goes back to the environment – it is **recycled**." } },
        { id: "fos", vi: "Nhiên liệu hóa thạch", en: "Fossil fuels", icon: "🛢️", src: ["5.5:4", "5.5:4.0"], lead: { en: "is locked up in", vi: "bị giữ lại trong" },
          note: { vi: "Sinh vật không thối rữa thành **nhiên liệu hóa thạch (fossil fuels)** như dầu, than; carbon **bị giữ lại (locked up)** đến khi bị đốt.",
                  en: "Organisms that do not rot can become **fossil fuels** such as oil and coal; their carbon is **locked up** until burned." } },
        { id: "lime", vi: "Đá vôi từ vỏ sinh vật", en: "Limestone from shells", icon: "🐚", src: ["5.5:4.1", "5.5:4.2"], lead: { en: "+", vi: "+" },
          note: { vi: "Vỏ calcium carbonate (CaCO₃) chìm xuống đáy biển 600–400 triệu năm trước; nhiều lớp nén thành đá vôi.",
                  en: "Calcium carbonate (CaCO₃) shells sank to the ocean floor 600–400 million years ago; layers pressed into limestone." } },
        { id: "icecore", vi: "Lõi băng", en: "Ice cores", icon: "🧊", src: "5.5:4.3", lead: { en: "is traced by", vi: "được dò bằng" },
          note: { vi: "Bọt khí bị giữ trong lõi băng sâu ở vùng cực cho biết khí quyển hàng trăm nghìn năm trước.", en: "Air pockets trapped in deep polar ice cores show the atmosphere of hundreds of thousands of years ago." } }
      ] },
      { id: "hum", vi: "Con người thêm CO₂", en: "Humans add CO₂", icon: "🏭", lead: { en: "now rises by", vi: "nay tăng do" },
        note: { vi: "Carbon dioxide giảm đến khoảng 200 năm trước, rồi tăng vì hoạt động của con người.", en: "Carbon dioxide fell until about 200 years ago, then rose because of human activities." }, n: [
        { id: "burn", vi: "Đốt nhiên liệu hóa thạch", en: "Burning fossil fuels", icon: "🔥", src: ["5.5:5", "5.5:5.0", "5.5:5.1"], lead: { en: "includes", vi: "gồm" },
          note: { vi: "Sưởi ấm, công nghiệp, giao thông, nhà máy điện làm tăng **khí thải (emissions)**: carbon + oxygen → carbon dioxide.",
                  en: "Heating, industry, transport and power stations increase **emissions**: carbon + oxygen → carbon dioxide." }, n: [
          { vi: "Tàu, lò gạch, ô tô", en: "Ships, brick kilns, cars", icon: "🚢", src: "5.5:5.2", lead: { en: "is seen in", vi: "thấy ở" },
            note: { vi: "Ảnh: tàu container đốt diesel, lò gạch thải khí, ô tô đốt xăng.", en: "Photos: a container ship burning diesel, brick factories giving out waste gases, cars burning petrol." } }
        ] },
        { id: "defo", vi: "Phá rừng", en: "Deforestation", icon: "🪓", src: ["5.5:6", "5.5:6.1"], lead: { en: "+", vi: "+" },
          note: { vi: "**Phá rừng (deforestation)**: ít cây lớn thì ít carbon dioxide được dùng cho quang hợp.",
                  en: "**Deforestation**: fewer large trees means less carbon dioxide is used up in photosynthesis." }, n: [
          { vi: "Lí do chặt rừng", en: "Why forests are cut", icon: "🌴", src: "5.5:6.0", lead: { en: "happens for", vi: "xảy ra vì" },
            note: { vi: "Lấy gỗ, khai khoáng, trồng cọ dầu, trồng lương thực, làm đồng cỏ nuôi gia súc.", en: "Wood, mining, profit crops such as palm oil, more food, pasture for cattle." } }
        ] },
        { vi: "Gia súc", en: "Cattle", icon: "🐄", src: "5.5:6.2", lead: { en: "+ also", vi: "+ cả" },
          note: { vi: "Gia súc tạo carbon dioxide và methane trong ruột.", en: "Cattle produce carbon dioxide and methane in their intestines." } },
        { vi: "Làm xi măng", en: "Making cement", icon: "🧱", src: "5.5:6.3", lead: { en: "+ even", vi: "+ thậm chí" },
          note: { vi: "calcium carbonate → calcium oxide + carbon dioxide.", en: "calcium carbonate → calcium oxide + carbon dioxide." } }
      ] },
      { id: "ghe", vi: "Hiệu ứng nhà kính", en: "Greenhouse effect", icon: "🏡", src: "5.5:7", lead: { en: "keeps heat by", vi: "giữ nhiệt nhờ" },
        note: { vi: "**Hiệu ứng nhà kính (greenhouse effect)**: carbon dioxide, methane, hơi nước giữ nhiệt – tự nhiên, giữ Trái Đất đủ ấm.",
                en: "The **greenhouse effect**: carbon dioxide, methane and water vapour keep heat in – natural, it keeps the Earth warm enough." }, n: [
        { vi: "Như tấm chăn", en: "Like a blanket", icon: "🛏️", src: "5.5:7.0", lead: { en: "is like", vi: "giống như" },
          note: { vi: "Một phép so sánh: tấm chăn đại diện cho các khí giữ ấm Trái Đất.", en: "An analogy: the blanket stands for the gases that keep the Earth warm." } },
        { vi: "Như nhà kính", en: "Like a greenhouse", icon: "🪟", src: "5.5:7.1", lead: { en: "is also like", vi: "cũng giống" },
          note: { vi: "Nhà kính cho ánh sáng và nhiệt Mặt Trời vào nhưng giữ nhiệt bên trong.", en: "A greenhouse lets in light and heat from the Sun but traps heat inside." } },
        { vi: "Không có thì lạnh hơn", en: "Without it: colder", icon: "🥶", src: "5.5:7.2", lead: { en: "matters:", vi: "quan trọng:" } },
        { id: "gw", vi: "Ấm lên toàn cầu", en: "Global warming", icon: "🌡️", src: "5.5:8", lead: { en: "→ more gives", vi: "→ tăng thì gây" },
          note: { vi: "Khí nhà kính tăng, ít nhiệt thoát ra, khí hậu ấm lên: **sự ấm lên toàn cầu (global warming)**.",
                  en: "More greenhouse gases, less heat escapes, the climate gets warmer: **global warming**." }, n: [
          { vi: "Năng lượng tới (1–2)", en: "Energy in (1–2)", icon: "☀️", src: "5.5:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "(1) Năng lượng Mặt Trời làm Trái Đất ấm; (2) một phần bị phản xạ ra không gian.", en: "(1) The Sun's energy warms the Earth; (2) some is reflected back into space." } },
          { vi: "Năng lượng đi ra (3–5)", en: "Energy out (3–5)", icon: "↩️", src: "5.5:8.1", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "(3) Năng lượng rời Trái Đất; (4) phần lớn bị lớp khí nhà kính hắt lại; (5) một phần ra không gian.", en: "(3) Energy leaves the Earth; (4) much is sent back by the greenhouse gases; (5) some passes into space." } }
        ] },
        { id: "bott", vi: "Mô hình ba chai", en: "Three-bottle model", icon: "🍾", src: "5.5:9", lead: { en: "is modelled by", vi: "được mô phỏng" },
          note: { vi: "Ba chai giống nhau: thêm carbon dioxide, thêm nước, không khí thường; theo dõi nhiệt độ vài ngày.", en: "Three identical bottles: extra carbon dioxide, extra water, normal air; temperatures followed for a few days." }, n: [
          { vi: "Dụng cụ", en: "Equipment", icon: "🧰", src: "5.5:9.0", lead: { en: "uses", vi: "dùng" },
            note: { vi: "Ba chai 2 lít nắp khoét lỗ, ba nhiệt kế, đất nặn, nguồn carbon dioxide.", en: "Three 2-litre bottles with a hole in each lid, three thermometers, modelling clay, a carbon dioxide supply." } },
          { vi: "Chuẩn bị ba chai", en: "Setting up", icon: "🏷️", src: "5.5:9.1", lead: { en: "→ first", vi: "→ đầu tiên" },
            note: { vi: "Bầu nhiệt kế không chạm chai; một chai thêm CO₂, một chai thêm khoảng 5 cm³ nước, một chai không khí thường.", en: "Bulb not touching the bottle; CO₂ in one, about 5 cm³ of water in another, normal air in the third." } },
          { vi: "Đo trong vài ngày", en: "Readings over days", icon: "📅", src: "5.5:9.2", lead: { en: "→ then", vi: "→ rồi" },
            note: { vi: "Đặt cạnh nhau ngoài trời hoặc gần cửa sổ; đo nhiệt độ đầu, rồi đo trong vài ngày.", en: "Side by side outside or near a window; take starting temperatures, then readings over a few days." } }
        ] }
      ] },
      { id: "sol", vi: "Giảm ấm lên", en: "Reducing warming", icon: "🌱", lead: { en: "is cut by", vi: "được giảm nhờ" },
        note: { vi: "Dùng nguồn năng lượng và vật liệu không sinh ra hoặc ít sinh carbon dioxide.", en: "Use energy sources and materials that make little or no carbon dioxide." }, n: [
        { id: "renew", vi: "Tài nguyên tái tạo", en: "Renewable resources", icon: "♻️", src: ["5.5:10", "5.5:10.0"], lead: { en: "uses", vi: "dùng" },
          note: { vi: "**Tài nguyên tái tạo (renewable resources)**: không cạn hoặc được bù lại trong một đời người. Than, dầu, khí tự nhiên thì không tái tạo.",
                  en: "**Renewable resources** do not run out or are replaced within a lifetime. Coal, petroleum and natural gas are non-renewable." }, n: [
          { vi: "Gió", en: "Wind", icon: "🌬️", src: "5.5:10.1", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Tua-bin gió thành trang trại gió; không sinh CO₂ nhưng chỉ có điện khi có gió.", en: "Wind turbines in wind farms; no CO₂, but electricity only when the wind blows." } },
          { vi: "Thủy triều", en: "Tides", icon: "🌊", src: "5.5:10.2", lead: { en: "+", vi: "+" },
            note: { vi: "Nước ở cửa sông giữ sau đập, xả qua tua-bin khi triều rút; chỉ vài giờ mỗi ngày, có thể hại nơi sống sinh vật.", en: "Estuary water held behind a barrier, released through turbines as the tide goes out; only at some times, may harm habitats." } },
          { vi: "Mặt Trời", en: "Solar", icon: "🔆", src: "5.5:10.3", lead: { en: "+ also", vi: "+ cả" },
            note: { vi: "Pin quang điện đổi năng lượng mặt trời thành điện, chỉ khi có nắng.", en: "Photovoltaic cells change solar energy into electrical energy, only when the Sun shines." } }
        ] },
        { id: "biop", vi: "Nhựa sinh học", en: "Bioplastics", icon: "🥄", src: "5.5:11", lead: { en: "+ uses", vi: "+ dùng" },
          note: { vi: "**Nhựa sinh học (bioplastics)**: phân hủy sinh học, làm từ nguồn tái tạo; giảm dùng nhiên liệu hóa thạch và rác nhựa dùng một lần.",
                  en: "**Bioplastics** are biodegradable, made from renewable sources; they cut fossil fuel use and single-use plastic waste." }, n: [
          { vi: "Rác nhựa", en: "Plastic waste", icon: "🗑️", src: "5.5:11.0", lead: { en: "replaces", vi: "thay cho" },
            note: { vi: "Nhựa thường khó phân hủy, hại động vật hoang dã, tích tụ trên đất và đại dương.", en: "Ordinary plastics do not break down easily, harm wildlife and build up on land and in the oceans." } },
          { vi: "Làm từ sinh khối", en: "Made from biomass", icon: "🌽", src: "5.5:11.1", lead: { en: "is", vi: "được" },
            note: { vi: "Dầu thực vật, mùn cưa, rác thực phẩm; nhựa thường làm từ dầu mỏ.", en: "Vegetable oils, sawdust or food waste; ordinary plastics are made from petroleum." } }
        ] }
      ] },
      { id: "heat", vi: "Nắng nóng 2019", en: "The 2019 heat wave", icon: "🔥", src: "5.5:12", lead: { en: "is debated with", vi: "được bàn qua" },
        note: { vi: "Dự án tranh luận về ấm lên toàn cầu và biến đổi khí hậu, dựa trên bằng chứng năm 2019.", en: "A debate project on global warming and climate change, using evidence from 2019." }, n: [
        { vi: "Tháng 6/2019: 16.6 °C", en: "June 2019: 16.6 °C", icon: "🌡️", src: "5.5:12.0", lead: { en: "measured", vi: "đo được" },
          note: { vi: "Nhiệt độ trung bình thế giới, cao hơn 1.1 °C so với trung bình thế kỉ 20.", en: "The average world temperature, 1.1 °C above the twentieth-century average." } },
        { vi: "Hậu quả khắp nơi", en: "Effects around the world", icon: "🚑", src: ["5.5:12.1", "5.5:12.2"], lead: { en: "caused", vi: "gây ra" },
          note: { vi: "Cháy rừng Bắc Cực, thiếu nước ở Ấn Độ, hơn 5000 người Nhật vào viện, châu Âu nóng kỉ lục, dây điện giãn và hỏng.",
                  en: "Arctic wildfires, water shortages in India, over 5000 people in hospital in Japan, record heat in Europe, power cables failing." } },
        { vi: "Hai quan điểm", en: "Two points of view", icon: "🗣️", src: "5.5:12.3", lead: { en: "has", vi: "có" },
          note: { vi: "Gần như mọi nhà khoa học: khí thải CO₂ của con người gây ra; một số người: chỉ là chu kì tự nhiên.",
                  en: "Nearly all scientists: human CO₂ emissions are the cause; some people: just the Earth's normal cycle." } }
      ] }
    ] }
  ] },
  links: [
    { a: "same", b: "pureel", vi: "là ý của", en: "is the idea of" },
    { a: "foil", b: "carat", vi: "làm bằng", en: "made of gold, as" },
    { a: "esa", b: "nuc", vi: "kéo electron về", en: "pulls electrons to" },
    { a: "plum", b: "rmod", vi: "được thay bằng", en: "was replaced by" },
    { a: "dia", b: "fos", vi: "cũng là carbon", en: "is carbon, like" },
    { a: "beds", b: "oceans", vi: "lấy muối từ", en: "take salt from" },
    { a: "wea", b: "volc", vi: "là trạng thái của", en: "is the state of" },
    { a: "stats", b: "heat", vi: "đo được", en: "measure" },
    { a: "clim", b: "gi", vi: "dao động giữa", en: "swings between" },
    { a: "peat", b: "fos", vi: "thối rữa chậm như", en: "rots slowly, like" },
    { a: "pollen", b: "icecore", vi: "là lõi mẫu như", en: "is a core, like" },
    { a: "shade", b: "bott", vi: "cùng lưu ý với", en: "same care as" },
    { a: "photo", b: "defo", vi: "bị giảm do", en: "is reduced by" },
    { a: "burn", b: "gw", vi: "dẫn tới", en: "leads to" }
  ],
  views: {
    atomb: { extra: [{ type: "ladder", icon: "🪜", en: "From particles to atom", vi: "Từ hạt đến nguyên tử",
      ladder: ["sub", "nuc", "atoms"], take: ["atoms", "sub", "nuc"] }] },
    nuc: { fig: "5.1:2", steps: [2, 1] },
    chg: { fig: "5.1:2", steps: [3, 3, 3, 3, 4] },
    space: { fig: "5.1:9", steps: [0] },
    thom: { fig: "5.1:7", steps: [2] },
    ruth: { fig: "5.1:8", steps: [1, 3, 4] },
    rmod: { fig: "5.1:9" },
    carat: { fig: "5.2:2", steps: [1, 3] },
    silv: { fig: "5.2:3", steps: [3, 4] },
    sea: { fig: "5.2:7", steps: [null, 0, 2, null] },
    evap: { fig: "5.2:9", steps: [3, 4] },
    zones: { fig: "5.3:10", steps: [3, 6] },
    iceage: { fig: "5.4:6", steps: [3] },
    pollen: { fig: "5.4:11", steps: [4] },
    comp: { fig: "5.5:1", steps: [1, 3, null] },
    gw: { fig: "5.5:8", steps: [2, 5] },
    bott: { fig: "5.5:9", steps: [0, 3, 4] }
  }
});
