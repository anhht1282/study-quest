// 🧠 Concept map — Unit 2 Materials and their structure (Science 7). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s7", unit: 2, full: true,
  // Only pure class activities (getting started, card games, role-play models, posters, peer review, practice) or questions with no new fact
  skip: [
    "2.1:0.2", "2.1:8", "2.1:11.2", "2.1:11.3",
    "2.2:0.2", "2.2:4", "2.2:5.3", "2.2:6.3", "2.2:7.3", "2.2:9.0", "2.2:9.2", "2.2:10",
    "2.3:0.0", "2.3:0.1", "2.3:6.0", "2.3:6.1", "2.3:7", "2.3:8",
    "2.4:0.0", "2.4:9", "2.4:10",
    "2.5:0.0", "2.5:9", "2.5:10",
    "2.6:0.0", "2.6:2.3", "2.6:3.2", "2.6:4.1", "2.6:9", "2.6:10",
    "2.7:0.0", "2.7:8.2", "2.7:9.3", "2.7:11.3"
  ],
  // 🖼️ how each group of ideas is DRAWN on its branch board (by node id). Format: MINDMAP_GUIDE.md "Boards"
  views: {
    ptheory: { fig: "2.1:7", steps: [null, 1, 3, 4, null, null] },
    flow: { fig: "2.1:9", wide: true },
    five: { fig: "2.2:3", steps: [1, null, 2, 3, 4] },
    inv: { fig: "2.2:7", wide: true, steps: [null, null, null, 2, 4, null] },
    graph: { fig: "2.2:9", wide: true },
    heatin: { fig: "2.3:2", steps: [1, 3, null] },
    boilx: { fig: "2.3:3", wide: true, steps: [3] },
    condx: { fig: "2.3:4", steps: [3] },
    stages: { fig: "2.4:1", steps: [1, 3, 4, 5] },
    lands: { fig: "2.4:5", wide: true, steps: [1, 2, 3, null, 4] },
    element: { fig: "2.5:4", steps: [null, null, 0, 1, 3] },
    pt: { fig: "2.5:6", steps: [3, 4, 4, 5, null] },
    pdiag: { fig: "2.6:6", steps: [4, 3] },
    formula: { fig: "2.6:8", wide: true, steps: [2, 4, 2, 5] },
    fes: { fig: "2.7:4", steps: [1, 0, 2, 1, 3] },
    evaptest: { fig: "2.7:10", steps: [1, 3, 2, 3, 4] }
  },
  root: { vi: "Vật liệu và cấu trúc", en: "Materials and their structure", icon: "⚛️",
    note: { vi: "Chất ở ba thể, chuyển thể, nguyên tử, nguyên tố, hợp chất và hỗn hợp.", en: "States of matter, changes of state, atoms, elements, compounds and mixtures." },
    n: [
    // ───────────── 2.1 Solids, liquids and gases ─────────────
    { id: "states", vi: "Rắn, lỏng và khí", en: "Solids, liquids and gases", icon: "🧊", sec: "2.1", src: "2.1:0",
      note: { vi: "Mọi thứ ta thấy và cảm nhận được là **chất (matter)**, ở ba **thể của chất (states of matter)**: rắn, lỏng, khí.",
              en: "Everything you can see and feel is **matter**; there are three **states of matter**: solid, liquid and gas." }, n: [
      { id: "matter", vi: "Chất", en: "Matter", icon: "🌍", src: "2.1:0.0", lead: { en: "are states of", vi: "là các thể của" },
        note: { vi: "Nhà khoa học xếp chất thành ba nhóm: chất rắn, chất lỏng và chất khí.", en: "Scientists sort matter into three groups: solids, liquids and gases." }, n: [
        { vi: "Tính chất của mỗi thể", en: "Properties of each state", icon: "📋", src: "2.1:0.1", lead: { en: "shows", vi: "thể hiện" },
          note: { vi: "Mỗi thể «cư xử» khác nhau; các cách cư xử đó là **tính chất (property)** của nó.",
                  en: "Each state behaves in a different way; the ways they behave are their **properties** (one **property**)." } },
        { id: "solid", vi: "Chất rắn", en: "Solid", icon: "🧱", src: "2.1:1", lead: { en: "can be a", vi: "có thể là" },
          note: { vi: "Chất rắn giữ nguyên hình dạng và **thể tích (volume)**; không thể **bị nén (compressed)** hay **rót (pour)**.",
                  en: "Solids keep the same shape and **volume**; they cannot be **compressed** or **poured**." }, n: [
          { vi: "Cùng một hình dạng", en: "The same shape", icon: "🔷", src: "2.1:1.0", lead: { en: "keeps", vi: "giữ" },
            note: { vi: "Chất rắn giữ nguyên hình dạng.", en: "Solids keep the same shape." } },
          { vi: "Cùng một thể tích", en: "The same volume", icon: "📦", src: "2.1:1.1", lead: { en: "takes up", vi: "chiếm" },
            note: { vi: "Chất rắn luôn chiếm cùng một khoảng không gian: thể tích không đổi.", en: "Solids take up the same amount of space: their volume stays the same." } },
          { vi: "Bị nén hay bị rót", en: "Squashing or pouring", icon: "🚫", src: "2.1:1.2", lead: { en: "resists", vi: "không chịu" },
            note: { vi: "Không thể nén (ép bẹp) hay rót chất rắn – viên gạch bị ép mạnh vẫn như cũ.", en: "You cannot compress (squash) or pour a solid – a brick stays the same however hard you push." } }
        ] },
        { id: "liquid", vi: "Chất lỏng", en: "Liquid", icon: "💧", src: "2.1:2", lead: { en: "can flow as a", vi: "có thể chảy là" },
          note: { vi: "Chất lỏng có hình dạng của vật chứa, rót được, không nén được; thể tích không đổi.",
                  en: "Liquids take the shape of their container, can be poured, cannot be compressed; their volume does not change." }, n: [
          { vi: "Hình dạng vật chứa", en: "The container's shape", icon: "🫙", src: "2.1:2.0", lead: { en: "takes", vi: "lấy" },
            note: { vi: "Chất lỏng lấy hình dạng của vật chứa nó.", en: "Liquids take the shape of the container they are in." } },
          { vi: "Rót được, không nén được", en: "Pouring, not squashing", icon: "🫗", src: "2.1:2.1", lead: { en: "allows", vi: "cho phép" },
            note: { vi: "Chất lỏng rót được nhưng không nén được.", en: "Liquids can be poured but cannot be compressed." } },
          { vi: "Thể tích ở mọi vật chứa", en: "Its volume anywhere", icon: "🧪", src: "2.1:2.2", lead: { en: "keeps", vi: "giữ nguyên" },
            note: { vi: "Trong ống đong, đĩa hay cốc, chất lỏng vẫn chiếm cùng một khoảng không gian.", en: "In a measuring cylinder, a dish or a beaker, a liquid takes up the same amount of space." } }
        ] },
        { id: "gas", vi: "Chất khí", en: "Gas", icon: "💨", src: "2.1:3", lead: { en: "can spread as", vi: "có thể lan ra là" },
          note: { vi: "Chất khí **chảy (flow)** như chất lỏng, lấp đầy mọi vật chứa kín và rất dễ nén.",
                  en: "Gases **flow** like liquids, fill any closed container and are very easy to compress." }, n: [
          { vi: "Mọi vật chứa kín", en: "Any closed container", icon: "🎈", src: "2.1:3.0", lead: { en: "fills", vi: "lấp đầy" },
            note: { vi: "Chất khí lấp đầy mọi vật chứa kín mà nó ở trong.", en: "Gases fill any closed container they are in." } },
          { vi: "Thể tích thay đổi", en: "A changing volume", icon: "📉", src: "2.1:3.1", lead: { en: "has", vi: "có" },
            note: { vi: "Thể tích chất khí thay đổi được, và khí rất nhẹ.", en: "The volume of a gas can change, and gases weigh very little." } },
          { vi: "Mùi và gió trên mặt", en: "Smell and moving air", icon: "👃", src: "2.1:3.2", lead: { en: "is sensed by", vi: "nhận ra qua" },
            note: { vi: "Thường không thấy hay sờ được khí, nhưng đôi khi ngửi được và cảm thấy gió trên mặt.", en: "Usually you cannot see or feel gases, but you can sometimes smell them and feel air moving on your face." } },
          { vi: "Chảy như chất lỏng", en: "Flowing, like liquids", icon: "🌊", src: "2.1:3.3", lead: { en: "shares", vi: "chung với lỏng" },
            note: { vi: "Khí chảy được như chất lỏng; khác chất rắn và chất lỏng, khí rất dễ nén.", en: "Gases flow like liquids; unlike solids and liquids, gases are very easy to compress." } }
        ] }
      ] },
      { vi: "Giả thuyết → lý thuyết", en: "Hypothesis → theory", icon: "💡", src: "2.1:4", lead: { en: "are explained by", vi: "giải thích bằng" },
        note: { vi: "Nhà khoa học nêu **giả thuyết (hypothesis)** để giải thích điều họ thấy; được kiểm chứng và công nhận thì thành **lý thuyết (theory)**.",
                en: "Scientists form a **hypothesis** to explain what they see; once tested and accepted it is called a **theory**." }, n: [
        { vi: "Hiện tượng cần giải thích", en: "Things to explain", icon: "🤔", src: "2.1:4.0", lead: { en: "starts from", vi: "bắt đầu từ" },
          note: { vi: "Ngửi thấy mùi nấu ăn ở phòng khác; chất nở ra khi đun; nước đun thành khí; chất lỏng làm lạnh thành rắn.",
                  en: "Smelling food cooking in another room; substances getting bigger when heated; water turning to gas when heated; liquids turning solid when cooled." } },
        { vi: "Giả thuyết", en: "Hypothesis", icon: "❓", src: "2.1:4.1", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Giả thuyết là một gợi ý giải thích; có thể kiểm tra bằng thêm nhiều thí nghiệm.", en: "A hypothesis is a suggested explanation; it can be tested by more investigations." } },
        { vi: "Lý thuyết", en: "Theory", icon: "✅", src: "2.1:4.2", lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Giả thuyết đã được kiểm chứng và các nhà khoa học khác công nhận là đúng thì gọi là lý thuyết.", en: "A hypothesis that has been tested and widely accepted as valid by other scientists is called a theory." } }
      ] },
      { id: "ptheory", vi: "Thuyết hạt", en: "Particle theory", icon: "⚛️", src: ["2.1:5", "2.1:5.0"], lead: { en: "are modelled by", vi: "mô tả bằng" },
        note: { vi: "Lý thuyết tốt nhất giải thích cách chất cư xử dùng ý tưởng về **hạt (particle)**.", en: "The best theory to explain how matter behaves uses the idea of **particles**." }, n: [
        { id: "ptiny", vi: "Hạt rất nhỏ", en: "Tiny particles", icon: "🔹", src: ["2.1:5.1", "2.1:5.2"], lead: { en: "says matter is", vi: "nói chất gồm" },
          note: { vi: "Hạt là những phần rất nhỏ của chất, quá nhỏ để nhìn thấy, sắp xếp khác nhau ở rắn, lỏng, khí.",
                  en: "Particles are tiny portions of matter, much too small to see, arranged differently in solids, liquids and gases." } },
        { id: "psolid", vi: "Hạt trong chất rắn", en: "Particles in a solid", icon: "🧱", src: ["2.1:6", "2.1:6.0", "2.1:9.0"], lead: { en: "describes", vi: "mô tả" },
          note: { vi: "Xếp theo mẫu cố định, sát nhau, giữ chặt bởi lực hút: chất rắn có hình cố định, khó nén, không chảy.",
                  en: "In a fixed pattern, tightly packed, held by strong attractive forces: a solid has a fixed shape, is hard to compress and cannot flow." }, n: [
          { vi: "Dao động tại chỗ", en: "Vibrating in place", icon: "〰️", src: "2.1:6.1", lead: { en: "only keep", vi: "chỉ có thể" },
            note: { vi: "**Dao động (vibrate)** là chuyển động nhỏ; hạt chất rắn dao động nhưng ở nguyên chỗ.", en: "To **vibrate** means to make small movements; particles in a solid vibrate but stay in the same place." } }
        ] },
        { id: "pliquid", vi: "Hạt trong chất lỏng", en: "Particles in a liquid", icon: "💧", src: ["2.1:7", "2.1:7.0"], lead: { en: "explains", vi: "giải thích" },
          note: { vi: "Hạt chạm nhau, được giữ yếu; chúng di chuyển, đổi chỗ được nên chất lỏng đổi hình dạng.",
                  en: "The particles touch and are held together weakly; they can move and change places, so liquids can change shape." }, n: [
          { vi: "Lực hút yếu", en: "Weak attractive forces", icon: "🧲", src: "2.1:9.2", lead: { en: "are held by", vi: "được giữ bởi" },
            note: { vi: "Đủ yếu để hạt di chuyển, đủ mạnh để giữ chúng gần nhau.", en: "Weak enough to let the particles move, strong enough to hold them together." } },
          { vi: "Quá sát để nén", en: "Too close to squash", icon: "🤏", src: "2.1:9.1", lead: { en: "are", vi: "thì" },
            note: { vi: "Hạt rất sát nhau, không ép lại được nên thể tích không đổi; chúng trượt qua nhau.", en: "The particles are very close and cannot be squashed, so the volume cannot change; they move past each other." } }
        ] },
        { id: "gaspart", vi: "Hạt trong chất khí", en: "Particles in a gas", icon: "🎈", src: ["2.1:7.1", "2.1:7.2", "2.1:10"], lead: { en: "pictures", vi: "hình dung" },
          note: { vi: "Hạt không chạm nhau, ở rất xa nhau, tự lan ra lấp đầy chỗ trống; không có lực hút nên khí không có hình hay thể tích cố định.",
                  en: "The particles do not touch, are far apart and spread out to fill the space; no attractive forces, so a gas has no fixed shape or volume." }, n: [
          { vi: "Chuyển động tự do, nhanh", en: "Fast, free movement", icon: "🏃", src: "2.1:10.0", lead: { en: "show", vi: "có" },
            note: { vi: "Hạt khí ở xa nhau, chuyển động nhanh theo mọi hướng vì không có lực hút giữa chúng.", en: "Gas particles are far apart and move quickly in all directions, because there are no attractive forces between them." } },
          { vi: "Ép lại gần nhau", en: "Squashed closer together", icon: "🗜️", src: "2.1:10.1", lead: { en: "can be", vi: "có thể bị" },
            note: { vi: "Nén khí: các hạt đến gần nhau hơn, khí chiếm ít chỗ hơn.", en: "When you squash a gas, the particles move closer together and the gas takes up less space." } },
          { id: "vacuum", vi: "Chân không", en: "Vacuum", icon: "⬛", src: "2.1:10.2", lead: { en: "are absent in", vi: "không có trong" },
            note: { vi: "**Chân không (vacuum)**: khoảng không hoàn toàn không có hạt nào – không chứa gì.", en: "A **vacuum** is a space with no particles at all – it contains nothing." } }
        ] },
        { id: "flow", vi: "Chảy cần hạt di chuyển", en: "Flow needs moving particles", icon: "🔀", src: "2.1:9", lead: { en: "rules that", vi: "cho rằng" },
          note: { vi: "Chất chỉ chảy khi hạt trượt qua nhau, chỉ đổi thể tích khi hạt lan ra hay lại gần; lực hút quyết định điều đó.",
                  en: "Matter flows only if particles can move past each other, and changes volume only if they spread out or move closer; attractive forces decide this." } },
        { vi: "Dựa trên quan sát", en: "Built on observations", icon: "👁️", src: ["2.1:11", "2.1:11.0"], lead: { en: "was", vi: "được" },
          note: { vi: "Thuyết hạt được xây dựng từ quan sát cách rắn, lỏng, khí cư xử; hầu hết chất rắn không nén được.",
                  en: "Particle theory was developed from observations of how solids, liquids and gases behave; most solids cannot be compressed." }, n: [
          { vi: "Bọt biển: chất rắn nén được", en: "Sponge: a squashy solid", icon: "🧽", src: "2.1:11.1", lead: { en: "is tested by", vi: "bị thử thách bởi" },
            note: { vi: "Bọt biển, kẹo dẻo là chất rắn nhưng nén được. Sách hỏi: dùng thuyết hạt giải thích điều này thế nào?",
                    en: "A sponge or a marshmallow is a solid that can be compressed. The book asks: how can particle theory explain this?" } }
        ] }
      ] }
    ] },

    // ───────────── 2.2 Changes of state ─────────────
    { id: "change", vi: "Sự chuyển thể", en: "Changes of state", icon: "🔄", sec: "2.2", src: "2.2:3",
      note: { vi: "Nóng chảy, bay hơi, sôi, ngưng tụ, đông đặc đều là **sự chuyển thể (change of state)**.",
              en: "Melting, evaporating, boiling, condensing and freezing are all **changes of state** (one **change of state**)." }, n: [
      { id: "five", vi: "Năm cách chuyển thể của nước", en: "Five changes of water", icon: "🫖", src: "2.2:3.2", lead: { en: "include", vi: "gồm" },
        note: { vi: "Ấm nước (hơi nóng) ⇄ cốc nước ⇄ nước đá.", en: "Kettle (steam) ⇄ glass of water ⇄ ice." }, n: [
        { id: "melt", vi: "Nóng chảy", en: "Melting", icon: "🫠", src: ["2.2:0", "2.2:0.0"], lead: { en: "solid → liquid", vi: "rắn → lỏng" },
          note: { vi: "Để nước đá ở chỗ ấm, nó **nóng chảy (melt)** thành nước lỏng.", en: "Leave ice in a warm place and it **melts** into liquid water." }, n: [
          { vi: "Nhiệt độ nóng chảy", en: "Melting point", icon: "🌡️", src: "2.2:0.1", lead: { en: "happens at its", vi: "xảy ra ở" },
            note: { vi: "Mỗi chất rắn nóng chảy ở một nhiệt độ gọi là **nhiệt độ nóng chảy (melting point)**.", en: "Each solid melts at a temperature called its **melting point**." } }
        ] },
        { id: "evap", vi: "Bay hơi", en: "Evaporation", icon: "☀️", src: ["2.2:1", "2.2:1.0"], lead: { en: "liquid → gas", vi: "lỏng → khí" },
          note: { vi: "Nước trên mặt đất dần thành **hơi nước (water vapour)**, chất khí không nhìn thấy: đó là **sự bay hơi (evaporation)**.",
                  en: "Water on the ground gradually changes to **water vapour**, an invisible gas: this is **evaporation**." }, n: [
          { vi: "Nước ấm hơn", en: "Warmer water", icon: "🔥", src: "2.2:1.1", lead: { en: "is faster in", vi: "nhanh hơn ở" },
            note: { vi: "Nước càng ấm, bay hơi càng nhanh.", en: "The warmer the water, the more quickly it evaporates." } }
        ] },
        { id: "boil", vi: "Sôi", en: "Boiling", icon: "♨️", src: ["2.2:2", "2.2:2.0"], lead: { en: "liquid → steam", vi: "lỏng → hơi nóng" },
          note: { vi: "Đun nước tới 100 °C nó **sôi (boil)**: toàn bộ nước nhanh chóng thành khí.", en: "Heat water to 100 °C and it will **boil**: all of the water rapidly changes to a gas." }, n: [
          { vi: "Hơi nước nóng", en: "Steam", icon: "💨", src: "2.2:2.1", lead: { en: "makes", vi: "tạo ra" },
            note: { vi: "**Hơi nước nóng (steam)**: nước được đun tới mức biến thành khí.", en: "**Steam** is water heated to the point that it turns into a gas." } },
          { vi: "Nhiệt độ sôi 100 °C", en: "Boiling point: 100 °C", icon: "🌡️", src: "2.2:2", lead: { en: "starts at its", vi: "bắt đầu ở" },
            note: { vi: "100 °C là **nhiệt độ sôi (boiling point)** của nước.", en: "100 °C is the **boiling point** of water." } }
        ] },
        { id: "cond", vi: "Ngưng tụ", en: "Condensing", icon: "🌫️", src: "2.2:3.0", lead: { en: "gas → liquid", vi: "khí → lỏng" },
          note: { vi: "Hơi nước chạm vật lạnh thì **ngưng tụ (condense)** thành nước lỏng: **sự ngưng tụ (condensation)**.",
                  en: "Water vapour or steam touching something cold **condenses** back to liquid water: this is **condensation**." } },
        { id: "freeze", vi: "Đông đặc", en: "Freezing", icon: "❄️", src: "2.2:3.1", lead: { en: "liquid → solid", vi: "lỏng → rắn" },
          note: { vi: "Để nước lỏng trong tủ đá, nó **đông đặc (freeze)** thành nước đá.", en: "Put liquid water in the freezer and it **freezes** and becomes ice." } }
      ] },
      { id: "inv", vi: "Đun nóng nước", en: "Heating water", icon: "🔥", src: ["2.2:7", "2.2:7.0"], lead: { en: "are studied by", vi: "nghiên cứu qua" },
        note: { vi: "Thí nghiệm đo nhiệt độ nước khi đun. Mục tiêu: đo chính xác.", en: "An investigation measuring the temperature of heated water. Aim: take accurate measurements." }, n: [
        { id: "cyl", vi: "Ống đong", en: "Measuring cylinder", icon: "🧪", src: "2.2:5", lead: { en: "reads volume in", vi: "đọc thể tích ở" },
          note: { vi: "Đo thể tích chất lỏng bằng **ống đong (measuring cylinder)**.", en: "Measure the volume of a liquid with a **measuring cylinder**." }, n: [
          { vi: "Mặt khum", en: "Meniscus", icon: "🌙", src: "2.2:5.0", lead: { en: "shows a", vi: "có" },
            note: { vi: "Chất lỏng tạo đường cong ở trên: **mặt khum (meniscus)**.", en: "The liquid forms a curve at the top: the **meniscus**." } },
          { vi: "Đáy mặt khum", en: "Bottom of the meniscus", icon: "⬇️", src: "2.2:5.1", lead: { en: "is read at", vi: "đọc ở" },
            note: { vi: "Đọc thể tích ở đáy mặt khum.", en: "Measure the volume from the bottom of the meniscus." } },
          { vi: "Mắt ngang mặt khum", en: "Eye level with it", icon: "👁️", src: "2.2:5.2", lead: { en: "needs your", vi: "cần" },
            note: { vi: "Để đọc đúng, mắt phải ngang mặt khum.", en: "To read it correctly your eye must be level with the meniscus." } }
        ] },
        { id: "thermo", vi: "Nhiệt kế", en: "Thermometer", icon: "🌡️", src: "2.2:6", lead: { en: "uses a", vi: "dùng" },
          note: { vi: "Đo nhiệt độ bằng **nhiệt kế (thermometer)**.", en: "Measure temperature with a **thermometer**." }, n: [
          { vi: "Chất lỏng nở ra", en: "A liquid that expands", icon: "↕️", src: "2.2:6.0", lead: { en: "contains", vi: "chứa" },
            note: { vi: "Chất lỏng bên trong nở ra khi nóng lên nên dâng lên trong nhiệt kế.", en: "The liquid inside expands as it gets hotter, so it rises up inside the thermometer." } },
          { vi: "Thang đo", en: "The scale", icon: "📏", src: "2.2:6.1", lead: { en: "is read on", vi: "đọc trên" },
            note: { vi: "Đọc nhiệt độ trên thang đo.", en: "Read the temperature from the scale." } },
          { vi: "Mắt ngang đỉnh cột", en: "Eye level with the top", icon: "👁️", src: "2.2:6.2", lead: { en: "needs your", vi: "cần" },
            note: { vi: "Mắt phải ngang với đỉnh cột chất lỏng.", en: "Your eye must be level with the top of the liquid." } }
        ] },
        { vi: "Dụng cụ và an toàn", en: "Equipment and safety", icon: "🥽", src: ["2.2:7.1", "2.2:7.2"], lead: { en: "needs", vi: "cần" },
          note: { vi: "Cốc, đèn Bunsen, giá kẹp, lưới, ống đong, nhiệt kế, kiềng (thêm tấm lót, đồng hồ bấm giờ). Đeo kính bảo hộ; cẩn thận nước nóng.",
                  en: "Beaker, Bunsen burner, clamp stand, gauze, measuring cylinder, thermometer, tripod (plus heat-proof mat, stopwatch). Wear safety spectacles; take care with hot water." } },
        { vi: "Đong nước, kẹp nhiệt kế", en: "Measure water, clamp", icon: "1️⃣", src: ["2.2:8", "2.2:8.0", "2.2:8.1"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Đong chính xác nước vào cốc; kẹp nhiệt kế cho bầu ngập nước – đo nhiệt độ nước, không phải đáy cốc.",
                  en: "Accurately measure water into a beaker; clamp the thermometer with its bulb in the water – to measure the water, not the bottom of the beaker." } },
        { vi: "Đun, ghi mỗi phút", en: "Heat, record each minute", icon: "⏱️", src: ["2.2:8.2", "2.2:8.3"], lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Đun nước, đo và ghi nhiệt độ mỗi phút vào bảng (thời gian – nhiệt độ) đến khi nước sôi mạnh.",
                  en: "Heat the water, measure and record the temperature every minute in a table (time – temperature) until it boils vigorously." } },
        { id: "graph", vi: "Đồ thị thời gian–nhiệt độ", en: "Time–temperature graph", icon: "📈", src: ["2.2:9", "2.2:9.1"], lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Trục ngang: thời gian; trục đứng: nhiệt độ. Mô tả nhiệt độ tăng nhanh thế nào, có đều mỗi phút không.",
                  en: "Time on the horizontal axis, temperature on the vertical axis. Describe how quickly it rose and whether by the same amount each minute." } }
      ] }
    ] },

    // ───────────── 2.3 Explaining changes of state ─────────────
    { id: "explain", vi: "Giải thích chuyển thể", en: "Explaining changes of state", icon: "🔍", sec: "2.3", src: "2.3:9",
      note: { vi: "Năng lượng được truyền vào hay ra khỏi hạt, làm đổi cách hạt chuyển động và độ chặt mà lực giữ chúng.",
              en: "Energy can be transferred to or from particles, changing how they move and how well the forces hold them." }, n: [
      { vi: "Hạt của chất rắn", en: "A solid's particles", icon: "🧱", src: "2.3:0.2", lead: { en: "begin with", vi: "bắt đầu từ" },
        note: { vi: "Trong chất rắn, hạt xếp theo mẫu cố định, giữ chặt, sát nhau; chúng dao động.", en: "In a solid the particles are in a fixed pattern, held strongly and tightly packed; they vibrate." } },
      { id: "heatin", vi: "Đun nóng: nhận năng lượng", en: "Heating: energy in", icon: "🔥", src: "2.3:9.1", lead: { en: "are driven by", vi: "được gây ra bởi" },
        note: { vi: "Đun nóng: **năng lượng nhiệt (heat energy)** **được truyền (transferred)** vào các hạt.", en: "Heating: **heat energy** is **transferred** to the particles." }, n: [
        { id: "expand", vi: "Chất rắn nở ra", en: "A solid expands", icon: "↔️", src: ["2.3:0", "2.3:1", "2.3:1.0", "2.3:1.1"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Hạt nhận năng lượng, dao động mạnh hơn và chiếm nhiều chỗ hơn: chất rắn **nở ra (expand)**.",
                  en: "The particles get energy, vibrate more and take up more space: the solid **expands** (gets bigger)." }, n: [
          { id: "force", vi: "Lực hút", en: "Attractive forces", icon: "🧲", src: "2.3:1.2", lead: { en: "is still held by", vi: "vẫn được giữ bởi" },
            note: { vi: "Hạt vẫn được giữ đúng chỗ bởi **lực hút (attractive force)** giữa chúng.", en: "The particles are still held in position by the **attractive forces** between them." } }
        ] },
        { id: "meltx", vi: "Chất rắn nóng chảy", en: "A solid melts", icon: "🫠", src: ["2.3:2", "2.3:2.0", "2.3:2.1"], lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Đun mạnh hơn: hạt dao động mạnh đến mức lực hút không giữ nổi mẫu cố định; hạt trượt qua nhau – thành chất lỏng.",
                  en: "Heated more strongly, the particles vibrate so much the forces cannot hold the fixed pattern; they slide past one another – a liquid." }, n: [
          { vi: "Hạt vẫn chạm nhau", en: "Particles still touching", icon: "🤝", src: "2.3:2.2", lead: { en: "keeps", vi: "vẫn giữ" },
            note: { vi: "Lực hút vẫn đủ mạnh để các hạt chạm nhau.", en: "The forces are still strong enough for the particles to stay in touch." } },
          { vi: "Càng đun, càng chuyển động", en: "More heat, more movement", icon: "📈", src: "2.3:2.3", lead: { en: "→ hotter gives", vi: "→ nóng hơn thì" },
            note: { vi: "Đun chất lỏng càng lâu, hạt càng có nhiều năng lượng, dao động và di chuyển càng nhiều.", en: "The more the liquid is heated, the more energy the particles get and the more they vibrate and move." } }
        ] },
        { id: "boilx", vi: "Chất lỏng bay hơi, sôi", en: "A liquid evaporates, boils", icon: "♨️", src: ["2.3:3", "2.3:3.0", "2.3:3.1"], lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Trong chất lỏng, hạt chạm nhau, giữ yếu; nhận nhiệt thì chuyển động nhiều hơn.", en: "In a liquid the particles touch and are held weakly; they move more as heat energy is transferred to them." }, n: [
          { vi: "Hạt thoát ra thành khí", en: "Particles escaping as gas", icon: "🚀", src: "2.3:3.2", lead: { en: "sets free", vi: "giải phóng" },
            note: { vi: "Hạt đủ năng lượng phá lực hút yếu, chuyển động tự do và thoát ra thành hạt khí.", en: "Particles with enough energy break the weak attractive forces, move freely and escape as gas particles." } }
        ] }
      ] },
      { id: "heatout", vi: "Làm lạnh: mất năng lượng", en: "Cooling: energy out", icon: "🧊", src: "2.3:9.1", lead: { en: "are reversed by", vi: "ngược lại bởi" },
        note: { vi: "Làm lạnh: năng lượng nhiệt truyền từ hạt ra ngoài.", en: "Cooling: heat energy is transferred from the particles." }, n: [
        { id: "condx", vi: "Chất khí ngưng tụ", en: "A gas condenses", icon: "🌫️", src: ["2.3:4", "2.3:4.0", "2.3:4.1"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Trong khí, hạt tự do và lan ra, không lực nào giữ. Khí lạnh đi thì ngưng tụ thành chất lỏng.",
                  en: "In a gas the particles move anywhere and spread out; no forces hold them. When a gas gets cooler it condenses to a liquid." }, n: [
          { vi: "Bề mặt lạnh", en: "A cold surface", icon: "🪞", src: "2.3:4.2", lead: { en: "starts at", vi: "bắt đầu ở" },
            note: { vi: "Năng lượng nhiệt truyền từ hạt sang bề mặt lạnh: hạt chậm lại, đến gần nhau, thành chất lỏng.", en: "Heat energy transfers from the particles to the cold surface: they move less, get closer and form a liquid." } }
        ] },
        { id: "freezex", vi: "Chất lỏng đông đặc", en: "A liquid freezes", icon: "❄️", src: ["2.3:5", "2.3:5.0", "2.3:5.1"], lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Năng lượng nhiệt truyền ra môi trường: hạt chậm lại, chất lỏng lạnh dần và thành chất rắn.", en: "Heat energy transfers to the surroundings: the particles slow down, the liquid cools and becomes a solid." }, n: [
          { vi: "Hạt chậm dần", en: "Particles slowing down", icon: "🐢", src: "2.3:5.2", lead: { en: "happens as", vi: "xảy ra khi" },
            note: { vi: "Càng lạnh, hạt càng ít năng lượng, càng khó di chuyển hay trượt qua nhau.", en: "The cooler the liquid, the less energy the particles have and the less they can move or slide past each other." } },
          { vi: "Mẫu cố định, chỉ dao động", en: "A fixed, vibrating pattern", icon: "🔷", src: "2.3:5.3", lead: { en: "ends in", vi: "kết thúc ở" },
            note: { vi: "Cuối cùng hạt không còn chảy được, chỉ dao động, xếp thành mẫu cố định: chất rắn.", en: "At last they cannot move and flow any more – they only vibrate – in a fixed pattern: a solid." } }
        ] }
      ] },
      { vi: "Bốn chuyển thể khép vòng", en: "Four changes in a loop", icon: "🔁", src: ["2.3:6", "2.3:6.2"], lead: { en: "are summed up in", vi: "tóm tắt thành" },
        note: { vi: "Thuyết hạt giải thích sự nở ra, sự không nén được, sự chảy. Vòng: rắn →(A nóng chảy) lỏng →(B bay hơi) khí →(D ngưng tụ) lỏng →(C đông đặc) rắn.",
                en: "Particle theory explains expanding, not compressing and flowing. Loop: solid →(A melting) liquid →(B evaporating) gas →(D condensing) liquid →(C freezing) solid." } },
      { vi: "Năng lượng quyết định", en: "Energy decides it all", icon: "⚡", src: ["2.3:9.0", "2.3:9.2"], lead: { en: "all depend on", vi: "đều phụ thuộc" },
        note: { vi: "Cách hạt cư xử phụ thuộc năng lượng của chúng; năng lượng quyết định lực có còn giữ được hạt không.",
                en: "How particles behave depends on how much energy they have; energy decides whether the forces can still hold them together." } }
    ] },

    // ───────────── 2.4 The water cycle ─────────────
    { id: "cycle", vi: "Vòng tuần hoàn của nước", en: "The water cycle", icon: "🌧️", sec: "2.4", src: "2.4:1",
      note: { vi: "Nước luôn di chuyển giữa sông, hồ, đại dương, **khí quyển (atmosphere)** và đất liền: **vòng tuần hoàn của nước (water cycle)**.",
              en: "Water is always moving between rivers, lakes, oceans, the **atmosphere** and the land in the **water cycle**." }, n: [
      { vi: "Nước, sống còn với sự sống", en: "Water, vital for life", icon: "🧍", src: ["2.4:0", "2.4:0.1", "2.4:0.2"], lead: { en: "moves", vi: "luân chuyển" },
        note: { vi: "Nước cần thiết cho mọi sinh vật; cơ thể ta có ít nhất 60% là nước.", en: "Water is vital for all living things; our bodies are at least 60% water." } },
      { vi: "Hệ thống không ngừng", en: "A continuous system", icon: "♾️", src: ["2.4:1.0", "2.4:1.1"], lead: { en: "=", vi: "=" },
        note: { vi: "Nước được tái chế mãi; ta vẫn dùng nước người Hy Lạp, La Mã cổ đã dùng – hơn 4 tỉ năm qua.",
                en: "Water is recycled again and again; you use the same water as the ancient Greeks and Romans – for over four billion years." } },
      { id: "stages", vi: "Các giai đoạn của vòng", en: "Stages of the cycle", icon: "🗺️", src: "2.4:1.2", lead: { en: "goes through", vi: "đi qua" },
        note: { vi: "Sơ đồ: bay hơi từ biển, thoát hơi từ cây, ngưng tụ thành mây, giáng thủy, dòng chảy, nước ngầm, đại dương.",
                en: "Diagram: evaporation from oceans, evapotranspiration from plants, condensation into clouds, precipitation, streamflow, groundwater flow, oceans." }, n: [
        { id: "wevap", vi: "Bay hơi", en: "Evaporation", icon: "☀️", src: ["2.4:2", "2.4:2.0", "2.4:2.1", "2.4:2.2"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Mặt Trời làm nước ấm lên; một số hạt đủ năng lượng thoát khỏi lực giữ và thành **hơi nước (water vapour)**.",
                  en: "The Sun warms the water; some particles gain enough energy to break free from the forces and become **water vapour**." }, n: [
          { vi: "Thoát hơi nước ở cây", en: "Transpiration", icon: "🌿", src: "2.4:2.3", lead: { en: "+", vi: "+" },
            note: { vi: "Nước cũng bay hơi từ cây vào khí quyển: **sự thoát hơi nước (transpiration)**.", en: "Water also evaporates into the atmosphere from plants: **transpiration**." } }
        ] },
        { id: "cloud", vi: "Ngưng tụ thành mây", en: "Condensing into clouds", icon: "☁️", src: ["2.4:3", "2.4:3.0", "2.4:3.1", "2.4:3.3"], lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Hơi nước bốc lên, mất năng lượng, chậm lại và ngưng tụ thành giọt nhỏ tạo mây (như hơi nước đọng trên cửa kính).",
                  en: "Water vapour rises, loses energy, slows down and condenses into tiny droplets forming clouds (like vapour condensing on a window)." }, n: [
          { vi: "Luồng không khí", en: "Air currents", icon: "🌬️", src: "2.4:3.2", lead: { en: "are moved by", vi: "được đẩy bởi" },
            note: { vi: "Luồng không khí trên cao đưa mây đi khắp thế giới.", en: "Air currents high in the atmosphere move the clouds around the world." } }
        ] },
        { id: "rain", vi: "Giáng thủy", en: "Precipitation", icon: "🌧️", src: ["2.4:4", "2.4:4.0", "2.4:4.1"], lead: { en: "→ next", vi: "→ kế đến" },
          note: { vi: "Giọt nước trong mây quá nặng, không khí không giữ nổi, rơi xuống thành mưa: **giáng thủy (precipitation)**.",
                  en: "Cloud droplets become too heavy for the air to hold and fall as rain: **precipitation**." }, n: [
          { vi: "Tuyết, mưa đá, mưa tuyết", en: "Snow, hail or sleet", icon: "🌨️", src: "2.4:4.2", lead: { en: "can also be", vi: "cũng có thể là" },
            note: { vi: "Nếu giọt nước lạnh hơn, chúng có thể thành tuyết, mưa đá hay mưa tuyết.", en: "If the drops become colder they may form snow, hail or sleet." } }
        ] },
        { id: "lands", vi: "Nước rơi xuống đâu", en: "Where the water lands", icon: "📍", src: "2.4:5", lead: { en: "→ after that", vi: "→ sau đó" },
          note: { vi: "Giáng thủy đọng ở sông và **vùng nước mặt (open water)** như hồ lớn, đại dương; đi đâu tiếp tùy chỗ rơi.",
                  en: "Precipitation collects in rivers and **open water** such as large lakes and oceans; where it goes next depends on where it lands." }, n: [
          { vi: "Sông, hồ, biển", en: "Rivers, lakes, oceans", icon: "🌊", src: "2.4:5.0", lead: { en: "falls into", vi: "rơi vào" },
            note: { vi: "Rơi thẳng xuống sông, hồ, biển thì lại bay hơi, vòng lặp bắt đầu lại.", en: "Falling directly onto rivers, lakes and oceans, it evaporates and the cycle starts again." } },
          { vi: "Cây và rễ cây", en: "Plants and their roots", icon: "🌳", src: ["2.4:5.1", "2.4:5.2"], lead: { en: "lands on", vi: "rơi lên" },
            note: { vi: "Trên cây: bay hơi từ lá hoặc nhỏ giọt xuống đất; rễ cây có thể hút một phần nước này.", en: "On plants: it evaporates from leaves or trickles to the ground; roots may take up some of it." } },
          { vi: "Nước ngầm", en: "Groundwater", icon: "🪨", src: ["2.4:6", "2.4:6.0", "2.4:6.1", "2.4:6.2"], lead: { en: "soaks in as", vi: "thấm thành" },
            note: { vi: "Một phần thấm vào đất đá: **nước ngầm (groundwater)**; ở lớp nông thì chảy ra sông, thấm sâu thì bổ sung kho ngầm.",
                    en: "Some soaks into soil and rocks as **groundwater**; shallow water moves to streams and rivers, deeper water refills underground stores." } },
          { vi: "Tuyết, băng, sông băng", en: "Snow, ice and glaciers", icon: "🏔️", src: ["2.4:7", "2.4:7.0", "2.4:7.1", "2.4:7.2"], lead: { en: "builds up as", vi: "tích tụ thành" },
            note: { vi: "Ở xứ lạnh giáng thủy tích thành tuyết, băng, sông băng; trời ấm lên chúng tan, thấm xuống đất hay chảy ra sông, biển.",
                    en: "In cold climates it builds up as snow, ice or glaciers; when it gets warmer they melt and soak into the ground or flow to rivers or the ocean." } },
          { vi: "Dòng chảy mặt", en: "Surface run-off", icon: "🏞️", src: ["2.4:8", "2.4:8.0", "2.4:8.1", "2.4:8.2"], lead: { en: "flows off as", vi: "chảy đi thành" },
            note: { vi: "Nước chảy thẳng trên mặt đất ra sông, hồ, biển: **dòng chảy mặt (surface run-off)**; nhiều quá sẽ cuốn đất, làm sông bồi lấp, tắc.",
                    en: "Water flowing straight across the ground into rivers, lakes and oceans is **surface run-off**; a lot of it carries soil and can silt up and block rivers." } }
        ] }
      ] }
    ] },

    // ───────────── 2.5 Atoms, elements and the Periodic Table ─────────────
    { id: "atoms", vi: "Nguyên tử và nguyên tố", en: "Atoms, elements, the table", icon: "🔬", sec: "2.5",
      note: { vi: "Nguyên tử, nguyên tố và **bảng tuần hoàn (The Periodic Table)**.", en: "Atoms, elements and **The Periodic Table**." }, n: [
      { id: "atom", vi: "Nguyên tử", en: "Atoms", icon: "⚛️", src: "2.5:0", lead: { en: "start with", vi: "bắt đầu với" },
        note: { vi: "**Nguyên tử (atom)**: mảnh vật chất rất nhỏ không thể chia được nữa.", en: "**Atoms**: tiny pieces of matter that cannot be divided any further." }, n: [
        { vi: "Ý tưởng của Democritus", en: "Democritus's idea", icon: "🏛️", src: ["2.5:0.1", "2.5:0.2"], lead: { en: "were named by", vi: "được đặt tên bởi" },
          note: { vi: "Hơn 2000 năm trước, triết gia Hy Lạp Democritus: cắt mãi sẽ còn mảnh không cắt được nữa; «atom» = «không thể chia».",
                  en: "Over 2000 years ago the Greek Democritus said cutting again and again ends in a piece that cannot be cut; 'atom' means 'cannot be divided'." } },
        { vi: "Ống nano carbon", en: "Carbon nanotubes", icon: "🧵", src: ["2.5:1", "2.5:1.1", "2.5:1.2"], lead: { en: "are seen in", vi: "thấy được ở" },
          note: { vi: "Nay ta biết nguyên tử có thật; ảnh trong sách cho thấy nguyên tử trong **ống nano (nanotube)** carbon. «Nano» = rất, rất nhỏ.",
                  en: "We now know atoms exist; the book's photo shows atoms in carbon **nanotubes**. 'Nano' means 'very, very small'." }, n: [
          { vi: "Kính hiển vi quét xuyên hầm", en: "Tunnelling microscopes", icon: "🔭", src: "2.5:1.0", lead: { en: "are imaged by", vi: "được chụp bằng" },
            note: { vi: "Một số loại nguyên tử lớn có thể thấy bằng kính hiển vi đặc biệt: kính hiển vi quét xuyên hầm.", en: "Some large kinds of atom can be seen with special scanning tunnelling microscopes." } }
        ] },
        { vi: "94 loại tự nhiên", en: "94 natural kinds of atom", icon: "🌌", src: ["2.5:2", "2.5:2.0", "2.5:2.2"], lead: { en: "come in", vi: "gồm" },
          note: { vi: "Có 94 loại nguyên tử có trong tự nhiên – nên có 94 nguyên tố tự nhiên.", en: "There are 94 kinds of atom found naturally in the universe – so 94 naturally occurring elements." }, n: [
          { vi: "24 loại làm ở phòng thí nghiệm", en: "24 kinds made in labs", icon: "🧪", src: "2.5:2.1", lead: { en: "+", vi: "+" },
            note: { vi: "Thêm 24 loại nguyên tử được tạo ra trong phòng thí nghiệm.", en: "Another 24 kinds of atom have been made in laboratories." } }
        ] },
        { id: "element", vi: "Nguyên tố", en: "Element", icon: "🥇", src: "2.5:3", lead: { en: "of one kind make", vi: "một loại tạo nên" },
          note: { vi: "**Nguyên tố (element)**: chất chỉ gồm một loại nguyên tử, ví dụ carbon, vàng, bạc.", en: "An **element** is a substance made of just one kind of atom, for example carbon, gold and silver." }, n: [
          { vi: "Carbon, vàng, bạc", en: "Carbon, gold, silver", icon: "💍", src: ["2.5:3.0", "2.5:3.2"], lead: { en: "includes", vi: "gồm" },
            note: { vi: "Carbon chỉ gồm nguyên tử carbon; vàng chỉ nguyên tử vàng; nhẫn bạc nguyên chất là các nguyên tử bạc giống hệt xếp hàng.",
                    en: "Carbon has only carbon atoms; gold only gold atoms; a pure silver ring is identical silver atoms in rows." } },
          { vi: "Tính chất riêng", en: "Its own properties", icon: "🎨", src: "2.5:3.1", lead: { en: "has", vi: "có" },
            note: { vi: "Mỗi loại nguyên tử có tính chất khác nhau nên các nguyên tố có tính chất khác nhau.", en: "Each type of atom has different properties – so different elements have different properties." } },
          { vi: "Nguyên tử tự do (neon)", en: "Free atoms (neon)", icon: "🎈", src: ["2.5:4", "2.5:4.0"], lead: { en: "may have", vi: "có thể có" },
            note: { vi: "Ở sáu nguyên tố như neon (khí), nguyên tử chuyển động tự do, không gắn với nhau.", en: "In six elements, such as neon (a gas), atoms move around freely, not attached to one another." } },
          { vi: "Nguyên tử xếp sát (vàng)", en: "Packed atoms (gold)", icon: "🧈", src: "2.5:4.1", lead: { en: "often has", vi: "thường có" },
            note: { vi: "Ở hầu hết nguyên tố, như vàng và các kim loại khác, nguyên tử xếp sát nhau.", en: "In most elements, such as gold and other metals, atoms are packed closely together." } },
          { vi: "Hạt nhỏ (oxygen, lưu huỳnh)", en: "Small particles (O, S)", icon: "🔗", src: "2.5:4.2", lead: { en: "can form", vi: "có thể tạo" },
            note: { vi: "Ở oxygen, lưu huỳnh, nguyên tử nối thành hạt nhỏ: hạt oxygen = 2 nguyên tử, hạt lưu huỳnh = 8 nguyên tử.",
                    en: "In oxygen and sulfur, atoms join into small particles: an oxygen particle is 2 atoms, a sulfur particle is 8 atoms." } }
        ] }
      ] },
      { id: "pt", vi: "Bảng tuần hoàn", en: "The Periodic Table", icon: "🗂️", src: ["2.5:5", "2.5:5.0", "2.5:5.1"], lead: { en: "are arranged in", vi: "được xếp trong" },
        note: { vi: "**Bảng tuần hoàn (The Periodic Table)**: cách rất hữu ích để xếp các nguyên tố; bảng đủ 118 nguyên tố rất lớn và phức tạp.",
                en: "**The Periodic Table** is a very useful way of arranging the elements; the full table of all 118 is very large and complex." }, n: [
        { vi: "20 nguyên tố đầu", en: "The first 20 elements", icon: "🔢", src: "2.5:5.2", lead: { en: "starts with", vi: "bắt đầu với" },
          note: { vi: "H, He; Li, Be, B, C, N, O, F, Ne; Na, Mg, Al, Si, P, S, Cl, Ar; K, Ca.", en: "H, He; Li, Be, B, C, N, O, F, Ne; Na, Mg, Al, Si, P, S, Cl, Ar; K, Ca." } },
        { vi: "Chu kì", en: "Periods", icon: "➡️", src: ["2.5:6", "2.5:6.0"], lead: { en: "calls rows", vi: "gọi hàng là" },
          note: { vi: "Bảng có hàng và cột; các hàng là **chu kì (period)**.", en: "The table has rows and columns; the rows are **periods**." }, n: [
          { vi: "Khối lượng tăng dần", en: "Mass rising left to right", icon: "⚖️", src: "2.5:6.1", lead: { en: "show", vi: "cho thấy" },
            note: { vi: "Đi từ trái sang phải, nguyên tử nặng dần: hydrogen nhẹ nhất, rồi helium, rồi lithium…", en: "Across a period atoms increase in mass: hydrogen is lightest, then helium, then lithium…" } }
        ] },
        { vi: "Nhóm", en: "Groups", icon: "⬇️", src: "2.5:6", lead: { en: "calls columns", vi: "gọi cột là" },
          note: { vi: "Các cột của bảng là **nhóm (group)**.", en: "The columns of the table are **groups**." } },
        { id: "metal", vi: "Kim loại và phi kim", en: "Metals and non-metals", icon: "🔩", src: ["2.5:8", "2.5:8.0"], lead: { en: "keeps apart", vi: "tách riêng" },
          note: { vi: "Nguyên tố tính chất giống nhau nằm gần nhau: **kim loại (metals)** ô vàng, **phi kim (non-metal)** ô xanh.",
                  en: "Elements with similar properties sit together: **metals** in yellow boxes, **non-metals** (one **non-metal**) in blue." }, n: [
          { vi: "Li, Be, Na, Mg, Al, K, Ca", en: "Li, Be, Na, Mg, Al, K, Ca", icon: "🥈", src: "2.5:8.1", lead: { en: "list metals:", vi: "có kim loại:" },
            note: { vi: "Kim loại trong 20 nguyên tố đầu: lithium, beryllium, sodium, magnesium, aluminium, potassium, calcium; còn lại là phi kim.",
                    en: "Metals in the first 20: lithium, beryllium, sodium, magnesium, aluminium, potassium, calcium; the rest are non-metals." } }
        ] },
        { id: "symbol", vi: "Kí hiệu", en: "Symbols", icon: "🔤", src: ["2.5:7", "2.5:7.0"], lead: { en: "labels each by", vi: "ghi mỗi ô bằng" },
          note: { vi: "**Kí hiệu (symbol)**: cách viết tắt tên nguyên tố; chữ đầu luôn viết hoa, chữ thứ hai (nếu có) viết thường.",
                  en: "A **symbol** is a shorthand for an element; the first letter is always upper case, the second (if any) lower case." }, n: [
          { vi: "Chữ đầu: oxygen là O", en: "First letter: oxygen O", icon: "🅾️", src: "2.5:7.1", lead: { en: "may use the", vi: "có thể dùng" },
            note: { vi: "Đôi khi là chữ đầu tên tiếng Anh: oxygen là O.", en: "Sometimes it is the first letter of the English name: oxygen is O." } },
          { vi: "Thêm chữ: helium là He", en: "Two letters: helium He", icon: "🎈", src: "2.5:7.2", lead: { en: "may add", vi: "có thể thêm" },
            note: { vi: "Đôi khi là chữ đầu cộng một chữ khác trong tên: helium là He.", en: "Sometimes the first letter plus another letter from the name: helium is He." } },
          { vi: "Tiếng Latin: sodium là Na", en: "Latin name: sodium Na", icon: "📜", src: "2.5:7.3", lead: { en: "may come from", vi: "có thể từ" },
            note: { vi: "Đôi khi từ ngôn ngữ khác: sodium là Na, từ tên Latin cổ «natrium».", en: "Sometimes from another language: sodium is Na, from the old Latin name 'natrium'." } },
          { vi: "Al, Zn, Pb, Cu, Fe, Br", en: "Al, Zn, Pb, Cu, Fe, Br", icon: "🖼️", src: "2.5:7.4", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Ảnh trong sách: nhôm Al, kẽm Zn, chì Pb, đồng Cu, sắt Fe, brom Br.", en: "Photos in the book: aluminium Al, zinc Zn, lead Pb, copper Cu, iron Fe, bromine Br." } }
        ] }
      ] }
    ] },

    // ───────────── 2.6 Compounds and formulae ─────────────
    { id: "comp", vi: "Hợp chất và công thức", en: "Compounds and formulae", icon: "🧬", sec: "2.6",
      note: { vi: "Hợp chất: các loại nguyên tử khác nhau liên kết chặt; mỗi hợp chất có tên và công thức.", en: "Compounds: different kinds of atom joined tightly; each compound has a name and a formula." }, n: [
      { id: "compound", vi: "Hợp chất", en: "Compound", icon: "🔗", src: ["2.6:0", "2.6:0.1", "2.6:0.2"], lead: { en: "begin with a", vi: "bắt đầu từ" },
        note: { vi: "Nguyên tố chỉ có một loại nguyên tử; nếu các loại nguyên tử khác nhau nối chặt với nhau, chất đó là **hợp chất (compound)**.",
                en: "An element has only one type of atom; if different types of atom are joined tightly together, the substance is a **compound**." }, n: [
        { vi: "Liên kết", en: "Bonding", icon: "🤝", src: ["2.6:1", "2.6:1.0", "2.6:1.1"], lead: { en: "is held by", vi: "được giữ nhờ" },
          note: { vi: "**Liên kết (bonding)**: hai nguyên tử nối chặt với nhau. Trong hợp chất, hai hay nhiều loại nguyên tử liên kết.",
                  en: "**Bonding** is two atoms joining tightly together. In a compound, two or more different kinds of atom are bonded." } },
        { vi: "Tính chất hoàn toàn mới", en: "Totally new properties", icon: "✨", src: ["2.6:2", "2.6:2.0"], lead: { en: "has", vi: "có" },
          note: { vi: "Khi hai nguyên tố liên kết, chúng mất hẳn tính chất riêng; hợp chất có tính chất hoàn toàn mới.", en: "When two elements bond they completely lose their own properties; the compound has totally new properties." } },
        { id: "nacl", vi: "Sodium chloride", en: "Sodium chloride", icon: "🧂", src: ["2.6:1", "2.6:2.1", "2.6:2.2"], lead: { en: "includes", vi: "ví dụ là" },
          note: { vi: "Sodium liên kết với chlorine tạo **sodium chloride** (muối ăn): ta ăn muối, nhưng không ai muốn ăn sodium hay chlorine.",
                  en: "Sodium bonds with chlorine to form **sodium chloride** (common salt): you eat salt, but would not want to eat sodium or chlorine." } },
        { id: "pdiag", vi: "Sơ đồ hạt", en: "A particle diagram", icon: "🔵", src: ["2.6:6", "2.6:6.0"], lead: { en: "shows up in", vi: "nhận ra qua" },
          note: { vi: "Nhìn sơ đồ hạt dễ biết chất có là hợp chất: các loại nguyên tử khác nhau liên kết trong một hạt.", en: "A particle diagram makes it easy to decide: different kinds of atom bonded in one particle means a compound." }, n: [
          { vi: "CO₂, H₂O, CH₄: hợp chất", en: "CO₂, H₂O, CH₄: compounds", icon: "💧", src: ["2.6:6.1", "2.6:6.2"], lead: { en: "marks", vi: "cho biết" },
            note: { vi: "Carbon dioxide, nước, methane là hợp chất vì hạt chứa các loại nguyên tử khác nhau.", en: "Carbon dioxide, water and methane are compounds: their particles contain different kinds of atom." } },
          { vi: "O₂: một nguyên tố", en: "O₂: an element", icon: "🫧", src: "2.6:6.2", lead: { en: "≠", vi: "≠" },
            note: { vi: "Oxygen là nguyên tố vì cả hai nguyên tử trong hạt đều là oxygen.", en: "Oxygen is an element because both atoms in its particle are oxygen." } }
        ] }
      ] },
      { vi: "Tên hóa học", en: "Chemical names", icon: "🏷️", src: "2.6:3", lead: { en: "are named by", vi: "được gọi theo" },
        note: { vi: "Tên hóa học cho biết hợp chất gồm những nguyên tố nào.", en: "The chemical name tells you which elements are in a compound." }, n: [
        { vi: "Kim loại đứng trước", en: "The metal first", icon: "1️⃣", src: "2.6:3.0", lead: { en: "put", vi: "đặt" },
          note: { vi: "Nếu hợp chất có kim loại, tên kim loại đứng trước.", en: "If the compound contains a metal, the metal's name comes first." } },
        { vi: "Phi kim đổi đuôi: -ide", en: "Non-metal ending: -ide", icon: "✂️", src: "2.6:3.1", lead: { en: "change the", vi: "đổi" },
          note: { vi: "Tên phi kim thường đổi: sodium + chlorine là sodium chloride, không phải «sodium chlorine». Hợp chất hai nguyên tố hay tận cùng -ide.",
                  en: "The non-metal name usually changes: sodium + chlorine is sodium chloride, not 'sodium chlorine'. Two elements often end in 'ide'." } },
        { vi: "Đuôi -ate: có oxygen", en: "Ending -ate: with oxygen", icon: "🪨", src: ["2.6:4", "2.6:4.0", "2.6:3.3"], lead: { en: "may end in", vi: "có thể tận cùng" },
          note: { vi: "Hai nguyên tố + oxygen thường tận cùng -ate: calcium carbonate (calcium, carbon, oxygen); copper sulfate (đồng, lưu huỳnh, oxygen).",
                  en: "Two elements plus oxygen often end in 'ate': calcium carbonate (calcium, carbon, oxygen); copper sulfate (copper, sulfur, oxygen)." } },
        { vi: "di- = 2, mon(o)- = 1", en: "di- = 2, mon(o)- = 1", icon: "✌️", src: ["2.6:5", "2.6:5.0", "2.6:5.1"], lead: { en: "count atoms by", vi: "đếm số bằng" },
          note: { vi: "Carbon dioxide: 1 carbon + 2 oxygen. Carbon monoxide: 1 carbon + 1 oxygen.", en: "Carbon dioxide: one carbon atom joined to two oxygen atoms. Carbon monoxide: one carbon and one oxygen." } },
        { vi: "Tên thường: muối ăn", en: "Everyday name: salt", icon: "🧂", src: "2.6:7.0", lead: { en: "can differ from", vi: "khác với" },
          note: { vi: "Mỗi hợp chất có tên hóa học; một số có cả tên thường – sodium chloride còn gọi là muối ăn.", en: "Every compound has a chemical name; some also have an everyday name – sodium chloride is also called common salt." } }
      ] },
      { id: "formula", vi: "Công thức hóa học", en: "Formula", icon: "🔢", src: "2.6:7", lead: { en: "are written as", vi: "được viết thành" },
        note: { vi: "Mỗi hợp chất có **công thức hóa học (formula)** gồm kí hiệu các nguyên tố liên kết trong nó.", en: "Every compound has a **formula** made of the symbols of the elements bonded in it." }, n: [
        { vi: "Số nhỏ: bao nhiêu nguyên tử", en: "Small number: how many", icon: "🔽", src: ["2.6:8", "2.6:8.1"], lead: { en: "uses a", vi: "dùng" },
          note: { vi: "Số nhỏ dưới, bên phải kí hiệu cho biết số nguyên tử của nguyên tố đó trong một hạt; không có số nghĩa là 1.",
                  en: "The small number below and right of a symbol tells how many atoms of that element are in a particle; no number means one." } },
        { vi: "C (carbon), Ca (calcium)", en: "C (carbon), Ca (calcium)", icon: "⚠️", src: "2.6:8.0", lead: { en: "must not mix up", vi: "không được nhầm" },
          note: { vi: "Đọc kí hiệu thật cẩn thận: đừng nhầm C của carbon với Ca của calcium.", en: "Read symbols very carefully: do not confuse C, carbon, with Ca, calcium." } },
        { vi: "CaO, CO₂, CO", en: "CaO, CO₂, CO", icon: "📋", src: "2.6:7.1", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Calcium oxide CaO (1 Ca, 1 O); carbon dioxide CO₂ (1 C, 2 O); carbon monoxide CO (1 C, 1 O).", en: "Calcium oxide CaO (1 Ca, 1 O); carbon dioxide CO₂ (1 C, 2 O); carbon monoxide CO (1 C, 1 O)." } },
        { vi: "H₂S, CaCO₃, NaOH", en: "H₂S, CaCO₃, NaOH", icon: "📋", src: "2.6:7.2", lead: { en: "also includes", vi: "còn gồm" },
          note: { vi: "Hydrogen sulfide H₂S (2 H, 1 S); calcium carbonate CaCO₃ (1 Ca, 1 C, 3 O); sodium hydroxide NaOH (1 Na, 1 O, 1 H).",
                  en: "Hydrogen sulfide H₂S (2 H, 1 S); calcium carbonate CaCO₃ (1 Ca, 1 C, 3 O); sodium hydroxide NaOH (1 Na, 1 O, 1 H)." } }
      ] }
    ] },

    // ───────────── 2.7 Compounds and mixtures ─────────────
    { id: "mix", vi: "Hợp chất và hỗn hợp", en: "Compounds and mixtures", icon: "🥣", sec: "2.7",
      note: { vi: "Hợp chất có tính chất mới; trong **hỗn hợp (mixture)** mỗi chất giữ tính chất riêng.", en: "A compound has new properties; in a **mixture** each substance keeps its own properties." }, n: [
      { id: "fes", vi: "Sắt và lưu huỳnh", en: "Iron and sulfur", icon: "⚒️", src: ["2.7:0", "2.7:0.3"], lead: { en: "are compared via", vi: "so sánh qua" },
        note: { vi: "Một kim loại và một phi kim. Ảnh: thợ mỏ gánh lưu huỳnh từ miệng núi lửa ở Indonesia; thợ rèn làm vòng tay bằng sắt.",
                en: "A metal and a non-metal. Photos: a miner carrying sulfur from a volcano crater in Indonesia; a blacksmith making an iron bracelet." }, n: [
        { id: "iron", vi: "Sắt, kim loại có từ tính", en: "Iron, a magnetic metal", icon: "🧲", src: "2.7:0.1", lead: { en: "one is", vi: "một là" },
          note: { vi: "Sắt: cứng, xám, bền, dẫn nhiệt và điện, bị nam châm hút.", en: "Iron is hard, grey and strong, conducts heat and electricity and is magnetic." } },
        { vi: "Lưu huỳnh, phi kim vàng", en: "Sulfur, a yellow non-metal", icon: "🟡", src: "2.7:0.2", lead: { en: "the other is", vi: "còn lại là" },
          note: { vi: "Lưu huỳnh: vàng, giòn, không dẫn nhiệt hay điện, không bị nam châm hút.", en: "Sulfur is yellow and brittle, does not conduct heat or electricity and is not magnetic." } },
        { vi: "Dụng cụ và an toàn", en: "Equipment and safety", icon: "🥽", src: ["2.7:2", "2.7:2.0", "2.7:2.1", "2.7:2.2", "2.7:2.3"], lead: { en: "need", vi: "cần" },
          note: { vi: "Kính bảo hộ, cốc, que khuấy, ống nghiệm lớn, kẹp, đèn Bunsen, bông khoáng. Mạt sắt sắc cạnh: không chạm mặt, mắt; phòng thoáng khí.",
                  en: "Safety glasses, beaker, stirrer, boiling tube, holder, Bunsen burner, mineral wool. Iron filings are sharp: keep from face and eyes; ventilated room." } },
        { id: "mixfes", vi: "Hỗn hợp sắt–lưu huỳnh", en: "Iron–sulfur mixture", icon: "🥣", src: ["2.7:3", "2.7:3.0", "2.7:3.1"], lead: { en: "stirred, make", vi: "trộn tạo ra" },
          note: { vi: "Khuấy **mạt (filings)** sắt với bột lưu huỳnh: hỗn hợp; cả hai giữ nguyên tính chất, không đổi về hóa học.",
                  en: "Stir iron **filings** with powdered sulfur: a mixture; both keep their properties and have not changed chemically." }, n: [
          { vi: "Nam châm hút sắt ra", en: "A magnet pulls iron out", icon: "🧲", src: ["2.7:3.2", "2.7:3.3"], lead: { en: "is split by", vi: "được tách bằng" },
            note: { vi: "Dùng tính chất khác nhau để tách: nam châm hút mạt sắt ra khỏi hỗn hợp.", en: "Their different properties separate them: a magnet removes the iron filings." } }
        ] },
        { id: "fesc", vi: "Sắt sulfide", en: "Iron sulfide", icon: "🔥", src: ["2.7:1", "2.7:1.0", "2.7:1.1", "2.7:4", "2.7:4.0", "2.7:4.1"], lead: { en: "heated, make", vi: "nung nóng tạo" },
          note: { vi: "Đun hỗn hợp tới khi hồng lên: nguyên tử sắt và lưu huỳnh liên kết thành hợp chất sắt sulfide – không từ tính, không dẫn nhiệt, điện.",
                  en: "Heat the mixture until it glows: iron and sulfur atoms bond into the compound iron sulfide – not magnetic, no heat or electricity conducted." }, n: [
          { vi: "Thử bằng nam châm", en: "Trying a magnet", icon: "❌", src: ["2.7:4.2", "2.7:4.3"], lead: { en: "fails", vi: "không qua" },
            note: { vi: "Để nguội, thử tách sắt bằng nam châm (qua thành ống). Sách hỏi: có lấy được sắt ra không, vì sao?",
                    en: "Let it cool, then try to separate the iron with a magnet (through the tube wall). The book asks: can you remove it? Explain." } }
        ] }
      ] },
      { vi: "Tinh khiết hay hỗn hợp?", en: "Pure or mixed?", icon: "⚖️", src: "2.7:5", lead: { en: "are sorted by", vi: "phân loại theo" },
        note: { vi: "Chứa một chất duy nhất là **tinh khiết (pure)**; hỗn hợp không tinh khiết vì có nhiều loại hạt trộn lẫn.",
                en: "Something with only a single substance is **pure**; a mixture is not pure – it has different kinds of particle mixed together." }, n: [
        { id: "pure", vi: "Chất tinh khiết", en: "Pure substance", icon: "💎", lead: { en: "one substance →", vi: "một chất →" },
          note: { vi: "Chỉ gồm một chất duy nhất.", en: "Contains only a single substance." }, n: [
          { vi: "Nước tinh khiết", en: "Pure water", icon: "💧", src: "2.7:5.1", lead: { en: "includes", vi: "ví dụ là" },
            note: { vi: "Nước tinh khiết chỉ có nước, không trộn chất nào khác.", en: "Pure water contains only water, with no other substances mixed in." } }
        ] },
        { id: "mixture", vi: "Hỗn hợp", en: "Mixture", icon: "🥗", lead: { en: "many kinds →", vi: "nhiều loại →" },
          note: { vi: "Nhiều loại hạt trộn lẫn, mỗi loại giữ tính chất riêng.", en: "Different kinds of particle mixed together, each keeping its properties." }, n: [
          { vi: "Nguyên tố, hợp chất hay cả hai", en: "Elements, compounds or both", icon: "🔀", src: ["2.7:5.0", "2.7:5.2"], lead: { en: "can be of", vi: "có thể gồm" },
            note: { vi: "Hỗn hợp có thể gồm nguyên tố, hợp chất hay cả hai; sắt + lưu huỳnh là hỗn hợp của hai nguyên tố.", en: "A mixture may be of elements, compounds or both; iron + sulfur is a mixture of two elements." } },
          { vi: "Rắn, lỏng hay khí", en: "Solid, liquid or gas", icon: "🧊", src: "2.7:5.3", lead: { en: "can be a", vi: "có thể là" },
            note: { vi: "Có hỗn hợp ở thể rắn, lỏng và khí.", en: "There are solids, liquids and gases that are mixtures." } }
        ] }
      ] },
      { id: "air", vi: "Không khí", en: "Air", icon: "🌬️", src: ["2.7:6", "2.7:6.0", "2.7:6.1"], lead: { en: "are found in", vi: "có trong" },
        note: { vi: "Không khí là hỗn hợp của nhiều nguyên tố và hợp chất: nitrogen, oxygen, carbon dioxide, hơi nước và ít khí khác.",
                en: "Air is a mixture of several elements and compounds: nitrogen, oxygen, carbon dioxide, water vapour and small amounts of other gases." }, n: [
        { vi: "78% nitrogen, 21% oxygen", en: "78% nitrogen, 21% oxygen", icon: "🥧", src: "2.7:6.2", lead: { en: "is about", vi: "gồm khoảng" },
          note: { vi: "Biểu đồ tròn: 78% nitrogen, 21% oxygen, 1% còn lại là carbon dioxide, argon, hơi nước và khí khác.", en: "Pie chart: 78% nitrogen, 21% oxygen, and 1% for carbon dioxide, argon, water vapour and other gases together." } },
        { vi: "Thành phần thay đổi", en: "A changing composition", icon: "🔄", src: "2.7:7", lead: { en: "has", vi: "có" },
          note: { vi: "**Thành phần (composition)** không khí đổi theo thời tiết, do **phát thải tự nhiên (natural emissions)** và hoạt động của con người.",
                  en: "The **composition** of air changes with the weather, because of **natural emissions** and because of human activity." }, n: [
          { vi: "Thời tiết", en: "The weather", icon: "⛅", src: "2.7:7.0", lead: { en: "varies with", vi: "đổi theo" },
            note: { vi: "Lượng hơi nước luôn thay đổi theo thời tiết.", en: "The amount of water vapour changes all the time, depending on the weather." } },
          { vi: "Hô hấp và quang hợp", en: "Respiring and feeding plants", icon: "🌱", src: "2.7:7.1", lead: { en: "changes by", vi: "đổi do" },
            note: { vi: "Phát thải tự nhiên: động vật, thực vật hô hấp thải carbon dioxide; cây dùng carbon dioxide tạo thức ăn, lấy nó khỏi không khí.",
                    en: "Natural emissions: animals and plants make carbon dioxide when they respire; plants use it to make food, removing it from the air." } },
          { vi: "Đốt nhiên liệu hóa thạch", en: "Burning fossil fuels", icon: "🏭", src: "2.7:7.2", lead: { en: "is altered by", vi: "bị thay đổi bởi" },
            note: { vi: "Đốt nhiên liệu hóa thạch làm tăng carbon dioxide; ô nhiễm khác cũng làm đổi thành phần không khí.", en: "Burning fossil fuels increases carbon dioxide; other pollution also changes the composition of air." } },
          { vi: "Xưa ít oxygen hơn", en: "Less oxygen long ago", icon: "🦕", src: "2.7:7.3", lead: { en: "once had", vi: "từng có" },
            note: { vi: "Thành phần không khí đã đổi qua hàng triệu năm; có thời khí quyển ít oxygen hơn nhiều.", en: "The composition of air has changed over millions of years; once there was much less oxygen." } }
        ] },
        { vi: "Sơ đồ hạt của không khí", en: "A particle diagram of air", icon: "🔴", src: ["2.7:8", "2.7:8.0", "2.7:8.1"], lead: { en: "is drawn in", vi: "được vẽ trong" },
          note: { vi: "Đỏ: oxygen, đen: carbon, xanh: nitrogen, trắng: hydrogen. Các hạt: carbon dioxide, nitrogen, oxygen, nước.",
                  en: "Red: oxygen atoms, black: carbon, blue: nitrogen, white: hydrogen. Particles: carbon dioxide, nitrogen, oxygen, water." } }
      ] },
      { id: "water", vi: "Nước khoáng", en: "Mineral water", icon: "🍶", src: ["2.7:9", "2.7:9.0"], lead: { en: "are dissolved in", vi: "hòa tan trong" },
        note: { vi: "Nước khoáng là hỗn hợp của nước và chất khác: nhãn ghi nhiều **khoáng chất (mineral)**.", en: "Mineral water is a mixture of water and other substances: the label lists many **minerals** (one **mineral**)." }, n: [
        { vi: "Một dung dịch", en: "A solution", icon: "🫗", src: "2.7:9.1", lead: { en: "is", vi: "là" },
          note: { vi: "Khoáng chất hòa tan trong nước: nước khoáng là một dung dịch.", en: "The minerals are dissolved in the water: mineral water is a solution." } },
        { vi: "Nhãn: calcium, magnesium…", en: "Label: calcium, magnesium…", icon: "🏷️", src: "2.7:9.2", lead: { en: "lists on its", vi: "ghi trên" },
          note: { vi: "mg/l: calcium 55, magnesium 19, potassium 1, sodium 24, bicarbonate 248, chloride 37, sulphate 13, nitrate < 0,1; cặn khô 280; pH 7,4.",
                  en: "mg/l: calcium 55, magnesium 19, potassium 1, sodium 24, bicarbonate 248, chloride 37, sulphate 13, nitrate < 0.1; dry residue 280; pH 7.4." } }
      ] },
      { id: "evaptest", vi: "Thử nước uống", en: "Testing drinking water", icon: "🔬", src: ["2.7:10", "2.7:10.0"], lead: { en: "are revealed by", vi: "lộ ra qua" },
        note: { vi: "Mục tiêu: xem nước uống có chứa gì khác ngoài nước không – đun trong bát sứ.", en: "Aim: find out whether drinking water contains anything other than water – heat it in a basin." }, n: [
        { vi: "Bát sứ, tam giác sứ", en: "Basin and pipe-clay triangle", icon: "🥣", src: "2.7:10.1", lead: { en: "uses", vi: "dùng" },
          note: { vi: "Kính bảo hộ, kẹp gắp, **bát sứ (evaporating basin)**, **tam giác sứ (pipe-clay triangle)**, kiềng, đèn Bunsen.",
                  en: "Safety spectacles, tongs, **evaporating basin**, **pipe-clay triangle**, tripod, Bunsen burner." } },
        { vi: "Dung dịch bắn, bát nóng", en: "Spitting, a hot basin", icon: "🥽", src: "2.7:10.2", lead: { en: "warns of", vi: "cảnh báo" },
          note: { vi: "Đeo kính; dung dịch có thể bắn ở bước 2; không cầm bát bằng tay – dùng kẹp. Đọc ghi chú an toàn trước.", en: "Wear safety glasses; the solution may spit in step 2; never touch the basin by hand – use tongs. Read the safety notes first." } },
        { vi: "Đun sôi, rồi đun nhỏ", en: "Boil, then heat gently", icon: "🔥", src: ["2.7:11", "2.7:11.0"], lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Cho nước vào bát, đun đến sôi; rồi giảm lửa, đun nhẹ tiếp.", en: "Put water in the basin and heat until it boils; then turn the heat down and heat gently." } },
        { vi: "Nhấc khỏi lửa", en: "Remove from the heat", icon: "✋", src: "2.7:11.1", lead: { en: "→ then", vi: "→ tiếp theo" },
          note: { vi: "Khi một phần nước đã bay hơi (hoặc dung dịch bắt đầu bắn), nhấc ra khỏi lửa.", en: "When some water has evaporated (or the solution starts to spit), remove it from the heat." } },
        { vi: "Để nguội, nước bay hết", en: "Cool till all evaporates", icon: "⏳", src: "2.7:11.2", lead: { en: "→ finally", vi: "→ cuối cùng" },
          note: { vi: "Để bát nguội; nước có thể mất một, hai ngày mới bay hơi hết, tùy nhiệt độ. Xem còn gì lại trong bát.", en: "Leave the basin to cool; the water may take a day or two to evaporate fully. See what is left in the basin." } }
      ] }
    ] }
  ] },
  links: [
    { a: "ptheory", b: "explain", vi: "được dùng để", en: "is used for" },
    { a: "gaspart", b: "force", vi: "không có", en: "have no" },
    { a: "meltx", b: "melt", vi: "giải thích", en: "explains" },
    { a: "condx", b: "cond", vi: "giải thích", en: "explains" },
    { a: "evap", b: "wevap", vi: "xảy ra trong", en: "happens in" },
    { a: "cond", b: "cloud", vi: "tạo ra", en: "makes" },
    { a: "compound", b: "mixture", vi: "≠", en: "≠" },
    { a: "element", b: "compound", vi: "≠", en: "≠" },
    { a: "symbol", b: "formula", vi: "tạo nên", en: "make up" },
    { a: "fesc", b: "compound", vi: "là một", en: "is a" },
    { a: "iron", b: "metal", vi: "là một trong", en: "is one of" },
    { a: "mixfes", b: "mixture", vi: "là một", en: "is a" },
    { a: "air", b: "mixture", vi: "là một", en: "is a" },
    { a: "evaptest", b: "evap", vi: "dùng", en: "uses" }
  ]
});
