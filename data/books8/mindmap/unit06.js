// 🧠 Concept map — Unit 6 Light (Science 8). FULL map: every point of the unit. Format: MINDMAP_GUIDE.md
// Every node of depth ≥ 2 has a `lead`: a VERB or SYMBOL drawn on its branch line, so "parent —lead→ child" reads as a sentence.
(window.GAME_MINDMAP = window.GAME_MINDMAP || []).push({
  book: "s8", unit: 6, full: true,
  // Only warm-up questions, the book's own exercise lists, results tables and self-assessment
  skip: [
    "6.1:0.3", "6.1:7", "6.1:10",
    "6.2:0.3", "6.2:7.2", "6.2:10",
    "6.3:0.3", "6.3:6", "6.3:7.3", "6.3:8.2",
    "6.4:0.2", "6.4:9", "6.4:11.3",
    "6.5:0.2", "6.5:6.2", "6.5:8.2", "6.5:8.3",
    "6.6:0.0", "6.6:7", "6.6:8.2", "6.6:10"
  ],
  root: { vi: "Ánh sáng", en: "Light", icon: "💡",
    note: { vi: "Ánh sáng phản xạ ở gương, khúc xạ khi đổi môi trường, tách thành màu qua lăng kính – và cho ta nhìn thấy thiên hà, tiểu hành tinh.",
            en: "Light reflects from mirrors, refracts when it changes medium, splits into colours in a prism – and lets us see galaxies and asteroids." },
    n: [
    // ───────────── 6.1 Reflection ─────────────
    { id: "refl", vi: "Sự phản xạ", en: "Reflection", icon: "🪞", sec: "6.1",
      note: { vi: "**Sự phản xạ (reflection)**: ánh sáng gặp một bề mặt như gương thì bị hắt trở lại.",
              en: "**Reflection**: light hits a surface such as a mirror and bounces back." }, n: [
      { vi: "Gương phẳng", en: "Plane mirrors", icon: "🪞", src: ["6.1:0", "6.1:0.0", "6.1:0.1"], lead: { en: "starts with", vi: "bắt đầu từ" },
        note: { vi: "Nói đến phản xạ là nghĩ đến soi gương. Phần lớn gương là **gương phẳng (plane mirror)**: «plane» nghĩa là một mặt bằng phẳng.",
                en: "Reflection makes us think of looking in a mirror. Most mirrors are **plane mirrors**: 'plane' means a flat surface." }, n: [
        { vi: "Mặt thìa cong", en: "Curved spoon", icon: "🥄", src: "6.1:0.2", lead: { en: "≠", vi: "≠" },
          note: { vi: "Soi mặt vào mặt cong của thìa: ảnh bị méo vì bề mặt không phẳng.",
                  en: "Look at your face in the curved side of a spoon: the image is distorted because the surface is not flat." } }
      ] },
      { id: "ray", vi: "Tia sáng", en: "Rays", icon: "📏", src: ["6.1:1", "6.1:1.0"], lead: { en: "travels as", vi: "truyền thành" },
        note: { vi: "Ánh sáng truyền theo đường thẳng; mỗi đường thẳng ấy là một **tia sáng (ray)**.",
                en: "Light travels in straight lines; each straight line of light is a **ray**." }, n: [
        { id: "inc", vi: "Tia tới", en: "Incident ray", icon: "➡️", src: "6.1:1.1", lead: { en: "is called", vi: "được gọi là" },
          note: { vi: "**Tia tới (incident ray)**: tia sáng đi đến một bề mặt, ví dụ mặt gương.",
                  en: "An **incident ray** is a ray of light that arrives at a surface, such as a mirror." } }
      ] },
      { id: "norm", vi: "Pháp tuyến", en: "The normal", icon: "📐", src: ["6.1:2", "6.1:2.0"], lead: { en: "is measured from", vi: "được đo từ" },
        note: { vi: "Góc của tia sáng không đo từ mặt gương mà đo từ **pháp tuyến (normal)** – đường **vuông góc (perpendicular)** với gương.",
                en: "The angle of a ray is not measured from the mirror but from the **normal** – a line **perpendicular** to the mirror." }, n: [
        { vi: "Góc 90° với gương", en: "At 90° to the mirror", icon: "⊥", src: "6.1:2.1", lead: { en: "=", vi: "=" },
          note: { vi: "Trong vật lí và toán, «normal» nghĩa là vuông góc: tạo góc 90° với một vật.",
                  en: "In physics and maths, 'normal' means perpendicular: at 90° to something." } }
      ] },
      { id: "law", vi: "Định luật phản xạ", en: "Law of reflection", icon: "⚖️", src: ["6.1:3", "6.1:3.1"], lead: { en: "obeys the", vi: "tuân theo" },
        note: { vi: "**Định luật phản xạ ánh sáng (law of reflection)**: góc phản xạ bằng góc tới.",
                en: "The **law of reflection**: the angle of reflection equals the angle of incidence." }, n: [
        { vi: "Sơ đồ tia sáng", en: "Ray diagrams", icon: "🗺️", src: "6.1:3.0", lead: { en: "is drawn in", vi: "được vẽ bằng" },
          note: { vi: "**Sơ đồ tia sáng (ray diagram)** vẽ đường đi của ánh sáng khi phản xạ, theo đúng định luật.",
                  en: "A **ray diagram** shows the path of light as it reflects, following the law." } },
        { vi: "Định luật luôn đúng", en: "A law is always true", icon: "📜", src: "6.1:3.2", lead: { en: "is", vi: "là" },
          note: { vi: "Trong khoa học, «định luật» là điều luôn luôn đúng.", en: "In science, a 'law' is something that is always true." } }
      ] },
      { id: "car", vi: "Gương xe ô tô", en: "Car mirror", icon: "🚗", src: "6.1:4", lead: { en: "is used in a", vi: "được dùng ở" },
        note: { vi: "Gương giúp người lái ô tô nhìn thấy người đi xe đạp ở phía sau.",
                en: "A mirror lets a car driver see a cyclist behind the car." }, n: [
        { vi: "Xe đạp → gương", en: "Cyclist → mirror", icon: "🚲", src: "6.1:4.0", lead: { en: "→ first", vi: "→ trước hết" },
          note: { vi: "Ánh sáng Mặt Trời phản xạ từ người đi xe đạp tới gương xe: đó là tia tới.",
                  en: "Sunlight reflects off the cyclist to the car mirror: this is the incident ray." } },
        { vi: "Gương → mắt người lái", en: "Mirror → driver's eye", icon: "👁️", src: ["6.1:4.1", "6.1:4.2"], lead: { en: "→ then", vi: "→ sau đó" },
          note: { vi: "Tia phản xạ từ gương đi vào mắt người lái. Ảnh trong sách kèm sơ đồ tia cho thấy điều này.",
                  en: "The reflected ray goes from the mirror into the driver's eye. The book's photo has a ray diagram showing this." } }
      ] },
      { id: "draw", vi: "Cách vẽ sơ đồ tia", en: "Drawing a ray diagram", icon: "✏️", src: "6.1:5", lead: { en: "is shown by", vi: "được vẽ qua" },
        note: { vi: "Luôn dùng thước kẻ và vẽ mũi tên chỉ hướng; dùng **thước đo góc (protractor)** hoặc **ê ke (set square)**.",
                en: "Always use a ruler and draw arrows for the direction; use a **protractor** or a **set square**." }, n: [
        { vi: "Tia tới và gương", en: "Incident ray and mirror", icon: "1️⃣", src: "6.1:5.0", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Vẽ tia tới và gương (đôi khi đề đã vẽ sẵn).", en: "Draw the incident ray and the mirror (sometimes they are already drawn)." } },
        { vi: "Kéo tia đến gương", en: "Extend ray to mirror", icon: "2️⃣", src: "6.1:5.1", lead: { en: "→ next", vi: "→ tiếp" },
          note: { vi: "Dùng thước kẻ kéo dài tia tới đến khi gặp gương.", en: "Use a ruler to extend the incident ray until it meets the mirror." } },
        { vi: "Pháp tuyến nét đứt", en: "Dashed normal", icon: "3️⃣", src: "6.1:5.2", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Vẽ pháp tuyến vuông góc với gương tại điểm tia gặp gương; vẽ nét đứt để khỏi nhầm với tia sáng.",
                  en: "Draw the normal at 90° to the mirror where the ray meets it; make it dashed so it is not mixed up with a ray." } },
        { id: "ai", vi: "Đo góc tới i", en: "Measure angle i", icon: "4️⃣", src: ["6.1:6", "6.1:6.0"], lead: { en: "→ after that", vi: "→ sau đó" },
          note: { vi: "Đo góc giữa tia tới và pháp tuyến: **góc tới (angle of incidence)**, kí hiệu i.",
                  en: "Measure the angle between the incident ray and the normal: the **angle of incidence**, i." } },
        { id: "ar", vi: "Vẽ tia phản xạ, r = i", en: "Reflected ray, r = i", icon: "5️⃣", src: ["6.1:6.1", "6.1:6.2"], lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Bên kia pháp tuyến, đo một góc bằng i: **góc phản xạ (angle of reflection)** r. Vẽ tia phản xạ có mũi tên.",
                  en: "On the other side of the normal, measure an angle equal to i: the **angle of reflection**, r. Draw the reflected ray with an arrow." } }
      ] },
      { vi: "Gương quanh em", en: "Mirrors around us", icon: "🔍", src: ["6.1:8", "6.1:8.0"], lead: { en: "is found in", vi: "có ở" },
        note: { vi: "Hoạt động 6.1.1: theo cặp, liệt kê những nơi dùng gương và giải thích vì sao dùng gương ở đó.",
                en: "Activity 6.1.1: in pairs, list places where mirrors are used and explain why they are used there." }, n: [
        { vi: "Bề mặt không phải gương", en: "Surfaces that are not mirrors", icon: "✨", src: ["6.1:8.1", "6.1:8.2"], lead: { en: "also include", vi: "còn gồm" },
          note: { vi: "Một số bề mặt không phải gương cũng cho phản xạ. Liệt kê chúng và tìm điểm chung.",
                  en: "Some surfaces that are not mirrors also reflect light. List them and look for what they have in common." } }
      ] },
      { id: "rbox", vi: "Đo góc i và r", en: "Measuring i and r", icon: "🔦", src: ["6.1:9", "6.1:9.0", "6.1:9.1"], lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Thí nghiệm theo cặp, phòng tối: hộp chiếu tia sáng, gương phẳng dựng bằng đất nặn, giấy trắng, bút chì, thước đo góc, thước kẻ.",
                en: "Pairs, in a dark room: a ray box, a plane mirror held up with modelling clay, white paper, pencil, protractor, ruler." }, n: [
        { vi: "Đặt gương, vẽ pháp tuyến", en: "Mirror and normal", icon: "📐", src: "6.1:9.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Dựng gương ở một cạnh giấy, đánh dấu mặt trước gương; vẽ pháp tuyến tại mặt gương.",
                  en: "Stand the mirror at one edge of the paper and mark its front; draw a normal at the mirror." } },
        { vi: "Chiếu tia, đánh dấu", en: "Shine and mark", icon: "✏️", src: "6.1:9.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Chiếu tia vào đúng chỗ pháp tuyến gặp gương; đánh dấu vị trí tia tới và tia phản xạ.",
                  en: "Aim the ray where the normal meets the mirror; mark where the incident and reflected rays go." } },
        { vi: "Vẽ, đo, lặp lại", en: "Draw, measure, repeat", icon: "🔁", src: "6.1:9.4", lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "Bỏ gương, nối các dấu, đo i và r; lặp lại với ít nhất bốn góc tới khác.",
                  en: "Remove the mirror, join the marks, measure i and r; repeat for at least four other angles." } }
      ] }
    ] },

    // ───────────── 6.2 Refraction ─────────────
    { id: "refr", vi: "Sự khúc xạ", en: "Refraction", icon: "🥛", sec: "6.2",
      note: { vi: "**Sự khúc xạ ánh sáng (refraction)**: ánh sáng đổi hướng khi đi từ môi trường này sang môi trường khác vì tốc độ thay đổi.",
              en: "**Refraction**: light changes direction when it goes from one medium into another, because its speed changes." }, n: [
      { id: "dist", vi: "Cảnh bị méo", en: "A distorted view", icon: "🥛", src: ["6.2:0", "6.2:0.0", "6.2:0.1", "6.2:0.2"], lead: { en: "begins with", vi: "bắt đầu từ" },
        note: { vi: "Nhìn qua cốc nước hay cửa kính ướt, cảnh phía sau **bị méo (distorted)** – khác với ban đầu – vì nước khúc xạ ánh sáng.",
                en: "Through a glass of water or a wet window, things look **distorted** – changed from how they really are – because the water refracts light." } },
      { id: "med", vi: "Môi trường", en: "Medium", icon: "🧊", src: ["6.2:1", "6.2:1.0"], lead: { en: "happens between", vi: "xảy ra giữa" },
        note: { vi: "**Môi trường (medium)**: chất mà ánh sáng truyền qua, ví dụ không khí, thuỷ tinh, nước.",
                en: "A **medium** is a substance light travels through, such as air, glass or water." }, n: [
        { id: "speed", vi: "Tốc độ ánh sáng", en: "Speed of light", icon: "🚀", src: ["6.2:2", "6.2:2.1"], lead: { en: "changes the", vi: "làm đổi" },
          note: { vi: "Ánh sáng đi rất nhanh và chậm lại khi đi từ không khí vào nước hay thuỷ tinh.",
                  en: "Light is very fast, and it slows down when it goes from air into water or glass." }, n: [
          { vi: "300 000 km/s trong không khí", en: "300 000 km/s in air", icon: "💨", src: "6.2:2.0", lead: { en: "in air is", vi: "trong không khí" },
            note: { vi: "Tốc độ ánh sáng trong không khí là 300 000 kilômét mỗi giây (km/s).", en: "The speed of light in air is 300 000 kilometres per second (km/s)." } },
          { vi: "225 000 km/s trong nước", en: "225 000 km/s in water", icon: "💧", src: "6.2:2.2", lead: { en: "in water is", vi: "trong nước" },
            note: { vi: "Bảng của sách: trong nước ánh sáng đi 225 000 km/s.", en: "The book's table: in water light travels at 225 000 km/s." } },
          { vi: "200 000 km/s trong thuỷ tinh", en: "200 000 km/s in glass", icon: "🔷", src: "6.2:2.2", lead: { en: "in glass is", vi: "trong thuỷ tinh" },
            note: { vi: "Bảng của sách: trong thuỷ tinh ánh sáng đi 200 000 km/s – chậm nhất trong ba môi trường.", en: "The book's table: in glass light travels at 200 000 km/s – the slowest of the three." } }
        ] }
      ] },
      { id: "refdef", vi: "Đổi hướng do đổi tốc độ", en: "Speed change turns light", icon: "↪️", src: "6.2:3", lead: { en: "means", vi: "nghĩa là" },
        note: { vi: "Khi tốc độ thay đổi, ánh sáng có thể đổi hướng: đó là khúc xạ.",
                en: "When its speed changes, light can change direction: this is refraction." }, n: [
        { vi: "Mô hình giày patin", en: "Roller-skate model", icon: "🛼", src: "6.2:3.0", lead: { en: "is pictured by", vi: "hình dung bằng" },
          note: { vi: "Em trượt patin với tốc độ không đổi trên mặt cứng, rồi một chân lăn sang bãi cỏ.",
                  en: "You roller-skate at a steady speed on a hard surface, then one foot rolls onto grass." }, n: [
          { vi: "Một chân chậm hơn", en: "One skate slower", icon: "🌱", src: "6.2:3.1", lead: { en: "→ so", vi: "→ nên" },
            note: { vi: "Chiếc giày trên cỏ chậm hơn chiếc kia, nên em bị quay sang hướng khác.",
                    en: "The skate on the grass is slower than the other, so you turn to a new direction." } },
          { vi: "Tia sáng cũng vậy", en: "A ray does the same", icon: "🔦", src: "6.2:3.2", lead: { en: "→ just like", vi: "→ giống như" },
            note: { vi: "Tia sáng đi vào thuỷ tinh hay nước: một bên tia chậm lại trước, nên tia đổi hướng.",
                    en: "A ray going into glass or water: one side of it slows down first, so the ray changes direction." } }
        ] }
      ] },
      { id: "tow", vi: "Lại gần pháp tuyến", en: "Towards the normal", icon: "↘️", src: ["6.2:4", "6.2:4.0", "6.2:4.2"], lead: { en: "into glass bends", vi: "vào thuỷ tinh" },
        note: { vi: "Từ không khí vào thuỷ tinh hay nước, ánh sáng chậm lại và **bị lệch hướng (bent)** **lại gần pháp tuyến (towards the normal)**.",
                en: "From air into glass or water, light slows down and is **bent** **towards the normal**." }, n: [
        { vi: "Góc tới > góc khúc xạ", en: "Angle i > angle r", icon: "📐", src: "6.2:4.1", lead: { en: "so", vi: "nên" },
          note: { vi: "Góc tới lớn hơn **góc khúc xạ (angle of refraction)**; cả hai góc đều đo từ pháp tuyến.",
                  en: "The angle of incidence is bigger than the **angle of refraction**; both are measured from the normal." } }
      ] },
      { id: "away", vi: "Ra xa pháp tuyến", en: "Away from the normal", icon: "↗️", src: ["6.2:5", "6.2:5.0"], lead: { en: "out to air bends", vi: "ra không khí" },
        note: { vi: "Từ thuỷ tinh hay nước ra không khí, ánh sáng nhanh lên và lệch **ra xa pháp tuyến (away from the normal)**.",
                en: "From glass or water into air, light speeds up and bends **away from the normal**." }, n: [
        { vi: "Góc khúc xạ > góc tới", en: "Angle r > angle i", icon: "📐", src: "6.2:5.1", lead: { en: "so", vi: "nên" },
          note: { vi: "Khi đó góc khúc xạ lớn hơn góc tới; cả hai vẫn đo từ pháp tuyến.",
                  en: "Now the angle of refraction is bigger than the angle of incidence; both are still measured from the normal." } }
      ] },
      { id: "wet", vi: "Kính chắn gió ướt", en: "Wet windscreen", icon: "🌧️", src: ["6.2:6", "6.2:6.0", "6.2:6.1"], lead: { en: "is a problem on", vi: "gây khó ở" },
        note: { vi: "Mỗi giọt nước trên kính khúc xạ ánh sáng theo một hướng riêng, nên rất khó nhìn rõ.",
                en: "Each drop of water on the glass refracts light in its own direction, so it is hard to see clearly." }, n: [
        { vi: "Cần gạt nước", en: "Wipers", icon: "🧽", src: "6.2:6.2", lead: { en: "is fixed by", vi: "được xử lí bằng" },
          note: { vi: "Gạt nước gạt các giọt đi; khúc xạ qua tấm kính lại theo cùng một hướng nên nhìn rõ hơn.",
                  en: "Wipers clear the drops away; then all refraction through the glass is in the same direction, so you see better." } }
      ] },
      { id: "lens", vi: "Thấu kính", en: "Lenses", icon: "👓", src: ["6.2:7", "6.2:7.0", "6.2:7.1"], lead: { en: "is useful in", vi: "có ích ở" },
        note: { vi: "**Thấu kính (lenses)**: miếng thuỷ tinh cong khúc xạ ánh sáng theo cách đã biết – có trong mắt, máy ảnh điện thoại, kính đeo.",
                en: "**Lenses** are curved glass made to refract light in a known way – in eyes, phone cameras and glasses." } },
      { vi: "Tự thử khúc xạ", en: "Try refraction", icon: "🧪", lead: { en: "is seen by", vi: "được thấy qua" },
        note: { vi: "Hai hoạt động, một thí nghiệm vẽ sơ đồ chính xác và một dự án cuối chương.",
                en: "Activities, an accurate ray-diagram investigation and an end-of-unit project." }, n: [
        { vi: "Ba hiệu ứng khúc xạ", en: "Three refraction effects", icon: "🪙", src: "6.2:8", lead: { en: "includes", vi: "gồm" },
          note: { vi: "Hoạt động 6.2.1: đồng xu hiện ra, bút chì «gãy», bút chì trong nước và dầu ăn.",
                  en: "Activity 6.2.1: the appearing coin, the 'broken' pencil, and a pencil in water and cooking oil." }, n: [
            { vi: "Đồng xu hiện ra", en: "The appearing coin", icon: "🪙", src: "6.2:8.0", lead: { en: "→ first", vi: "→ đầu tiên" },
              note: { vi: "Đồng xu vừa khuất sau thành cốc; rót nước vào thì đồng xu hiện ra. Giải thích bằng sơ đồ tia.",
                      en: "A coin is just hidden behind the side of a cup; pour in water and the coin appears. Explain with a ray diagram." } },
            { vi: "Bút chì «gãy»", en: "The 'broken' pencil", icon: "✏️", src: "6.2:8.1", lead: { en: "→ then", vi: "→ rồi" },
              note: { vi: "Bút chì nghiêng trong cốc nước, nhìn từ bên cạnh: như bị gãy ở mặt nước.",
                      en: "A pencil leaning in a glass of water, seen from the side, looks broken at the water surface." } },
            { vi: "Nước và dầu ăn", en: "Water and oil", icon: "🫗", src: "6.2:8.2", lead: { en: "→ last", vi: "→ cuối cùng" },
              note: { vi: "Rót dầu ăn lên trên nước rồi nhìn bút chì: điều đó cho biết gì về tốc độ ánh sáng trong hai chất lỏng?",
                      en: "Pour cooking oil on top of water and look at the pencil: what does it tell you about the speed of light in each liquid?" } }
          ] },
        { vi: "Khối thuỷ tinh", en: "Glass block test", icon: "🔦", src: ["6.2:9", "6.2:9.0"], lead: { en: "is measured in", vi: "được đo trong" },
          note: { vi: "Nhóm 3–4 người, phòng tối: giấy trắng lớn, khối thuỷ tinh hình hộp, hộp chiếu tia sáng, bút chì, thước đo góc, thước kẻ.",
                  en: "Groups of 3–4, dark room: large white paper, a rectangular glass block, a ray box, pencil, protractor, ruler." }, n: [
            { vi: "Đánh dấu tia vào, tia ra", en: "Mark rays in and out", icon: "✏️", src: "6.2:9.1", lead: { en: "→ first", vi: "→ đầu tiên" },
              note: { vi: "Vẽ viền khối; chiếu tia xiên vào khối; đánh dấu tia tới ở hai chỗ (cách khối khoảng 5 cm và chỗ chạm khối), và tia ló ở mặt kia.",
                      en: "Draw round the block; aim the ray at an angle; mark the incident ray in two places (about 5 cm away and where it meets the block), and the ray coming out." } },
            { vi: "Nối tia, vẽ pháp tuyến", en: "Join rays, draw normals", icon: "📐", src: "6.2:9.2", lead: { en: "→ then", vi: "→ rồi" },
              note: { vi: "Bỏ khối, nối các tia bằng thước, vẽ pháp tuyến ở cả hai mặt, đo góc tới và góc khúc xạ ở mỗi mặt.",
                      en: "Remove the block, join the rays with a ruler, draw normals at both faces, measure the angles at each face." } },
            { vi: "Lặp lại, kể cả i = 0", en: "Repeat, also i = 0", icon: "🔁", src: "6.2:9.3", lead: { en: "→ last", vi: "→ cuối cùng" },
              note: { vi: "Lặp lại với góc khác trên giấy mới; nhớ làm cả trường hợp góc tới bằng 0.",
                      en: "Repeat with other angles on new paper; remember to try an angle of incidence of 0 too." } }
          ] },
        { vi: "Dự án: nước đường, muối", en: "Project: sugar, salt water", icon: "🍬", src: ["6.2:11", "6.2:11.0", "6.2:11.1", "6.2:11.2"], lead: { en: "ends with", vi: "kết thúc bằng" },
          note: { vi: "Rót nước đường hay nước muối trong suốt vào nước: vẫn thấy được hai chất lỏng nhờ khúc xạ. Điều tra chất nào khúc xạ nhiều nhất; giữ chất lỏng xa nguồn điện.",
                  en: "Pour clear sugar or salt solution into water: you can see both liquids because of refraction. Find which refracts most; keep liquids away from the power supply." } }
      ] }
    ] },

    // ───────────── 6.3 Making rainbows ─────────────
    { id: "rain", vi: "Tạo cầu vồng", en: "Making rainbows", icon: "🌈", sec: "6.3",
      note: { vi: "Ánh sáng trắng là hỗn hợp nhiều màu; lăng kính hay giọt nước tách các màu đó ra.",
              en: "White light is a mixture of colours; a prism or a raindrop splits the colours apart." }, n: [
      { vi: "Lăng kính của Newton", en: "Newton's prism, 1666", icon: "🍎", src: ["6.3:0", "6.3:0.0", "6.3:0.1", "6.3:0.2"], lead: { en: "was shown by", vi: "được chỉ ra bởi" },
        note: { vi: "Năm 1666, Isaac Newton cho ánh sáng Mặt Trời qua một lỗ nhỏ vào khối thuỷ tinh tam giác: trên màn hiện các màu tạo nên ánh sáng trắng.",
                en: "In 1666 Isaac Newton let sunlight through a small hole into a triangular glass block: the colours that make up white light appeared on a screen." } },
      { id: "spec", vi: "Quang phổ", en: "Spectrum", icon: "🌈", src: ["6.3:1", "6.3:1.0"], lead: { en: "makes a", vi: "tạo thành" },
        note: { vi: "**Quang phổ (spectrum)**: dải màu thấy được trong ánh sáng trắng; các màu hoà dần vào nhau, không có ranh giới rõ.",
                en: "The **spectrum** is the band of colours seen in white light; the colours blend into each other with no sharp edges." }, n: [
        { vi: "Bảy màu: ROY G BIV", en: "Seven colours: ROY G BIV", icon: "🔤", src: ["6.3:2", "6.3:2.1", "6.3:2.2"], lead: { en: "has", vi: "có" },
          note: { vi: "Đỏ, cam, vàng, lục, lam, chàm, tím (red, orange, yellow, green, blue, indigo, violet); «ROY G BIV» là chữ cái đầu tiếng Anh.",
                  en: "Red, orange, yellow, green, blue, indigo, violet; 'ROY G BIV' is made of their first letters." }, n: [
          { vi: "Newton thấy 5 hay 6 màu?", en: "Newton saw 5 or 6?", icon: "🤔", src: "6.3:2.0", lead: { en: "may first be", vi: "lúc đầu có lẽ" },
            note: { vi: "Có người cho rằng lúc đầu Newton chỉ thấy năm hoặc sáu màu; ngày nay đa số đồng ý là bảy.",
                    en: "Some people think Newton first saw only five or six colours; today most people agree on seven." } }
        ] }
      ] },
      { id: "disp", vi: "Sự tán sắc", en: "Dispersion", icon: "🔀", src: ["6.3:3", "6.3:3.0"], lead: { en: "is caused by", vi: "do" },
        note: { vi: "**Sự tán sắc ánh sáng (dispersion)**: tách ánh sáng thành các màu, vì mỗi màu bị khúc xạ qua một góc hơi khác nhau.",
                en: "**Dispersion** is splitting light into colours; it happens because each colour is refracted through a slightly different angle." } },
      { id: "prism", vi: "Lăng kính", en: "Prism", icon: "🔺", src: ["6.3:4", "6.3:4.0"], lead: { en: "is done by a", vi: "được làm bằng" },
        note: { vi: "**Lăng kính (prism)**: khối thuỷ tinh đặc **hình tam giác (triangular)**, như khối Newton đã dùng.",
                en: "A **prism** is a solid **triangular** block of glass, like the one Newton used." }, n: [
        { vi: "Tím lệch nhiều nhất", en: "Violet bends most", icon: "🟣", src: "6.3:4.1", lead: { en: "turns", vi: "làm" },
          note: { vi: "Qua lăng kính, ánh sáng tím bị khúc xạ qua góc lớn nhất.", en: "In a prism, violet light is refracted through the largest angle." } },
        { vi: "Đỏ lệch ít nhất", en: "Red bends least", icon: "🔴", src: "6.3:4.1", lead: { en: "but turns", vi: "nhưng làm" },
          note: { vi: "Ánh sáng đỏ bị khúc xạ qua góc nhỏ nhất.", en: "Red light is refracted through the smallest angle." } }
      ] },
      { id: "bow", vi: "Cầu vồng", en: "Rainbow", icon: "🌦️", src: "6.3:5", lead: { en: "happens in a", vi: "xảy ra ở" },
        note: { vi: "Giọt nước trong không khí tán sắc ánh sáng Mặt Trời; ánh sáng còn phản xạ bên trong giọt nước.",
                en: "Water drops in the air disperse sunlight; the light also reflects inside the drops." }, n: [
        { vi: "Nắng mạnh", en: "Bright sunshine", icon: "☀️", src: "6.3:5.0", lead: { en: "needs", vi: "cần" },
          note: { vi: "Mặt Trời phải chiếu sáng để có ánh sáng mạnh.", en: "The Sun must be shining to give strong light." } },
        { vi: "Giọt nước trong không khí", en: "Water drops in the air", icon: "💧", src: "6.3:5.1", lead: { en: "+", vi: "+" },
          note: { vi: "Phải có mưa hoặc giọt nước nhỏ để tán sắc ánh sáng.", en: "There must be rain or tiny water drops to disperse the light." } },
        { vi: "Mặt Trời sau lưng em", en: "Sun behind you", icon: "🧍", src: ["6.3:5.2", "6.3:5.3"], lead: { en: "and has the", vi: "và có" },
          note: { vi: "Vì giọt nước phản xạ ánh sáng bên trong, Mặt Trời phải ở sau lưng em – như cầu vồng ở vòi phun nước trong ảnh của sách.",
                  en: "Because the drops reflect light inside them, the Sun must be behind you – like the rainbow from a water spray in the book's photo." } }
      ] },
      { vi: "Tạo cầu vồng: phần 1", en: "Make a rainbow: part 1", icon: "🔦", src: ["6.3:7", "6.3:7.0", "6.3:7.2"], lead: { en: "is made with", vi: "được tạo bằng" },
        note: { vi: "Nhóm 2–3 người: hộp chiếu tia sáng, lăng kính tam giác, màn giấy trắng. Chỉnh đến khi thấy các màu, rồi dịch màn lại gần, ra xa.",
                en: "Groups of 2–3: a ray box, a triangular prism, a white paper screen. Adjust until you see the colours, then move the screen nearer and further." }, n: [
        { vi: "Mắt cách lăng kính ≥ 1 m", en: "Eyes ≥ 1 m from prism", icon: "⚠️", src: "6.3:7.1", lead: { en: "keeps", vi: "luôn giữ" },
          note: { vi: "An toàn: ánh sáng qua lăng kính rất chói, có thể hại mắt. Làm trong phòng càng tối càng tốt.",
                  en: "Safety: the light from the prism is very bright and can harm your eyes. Make the room as dark as possible." } }
      ] },
      { vi: "Phần 2: nhìn trực tiếp", en: "Part 2: look directly", icon: "👁️", src: ["6.3:8", "6.3:8.0", "6.3:8.1"], lead: { en: "is then seen in", vi: "rồi được thấy ở" },
        note: { vi: "Bỏ màn, đứng cách khoảng 1 m rồi 2 m, nhìn các tia khúc xạ bằng một mắt và dịch sang hai bên để thấy các màu.",
                en: "Take the screen away, stand about 1 m then 2 m away, look at the refracted rays with one eye and move sideways to see the colours." }, n: [
        { vi: "Mỗi người thấy 5–7 màu", en: "People see 5 to 7 colours", icon: "🌈", src: "6.3:8.3", lead: { en: "shows", vi: "cho thấy" },
          note: { vi: "Mỗi người thường thấy từ 5 đến 7 màu; vì sao mỗi người lại thấy số màu khác nhau?",
                  en: "People usually see between 5 and 7 colours; why might different people see a different number?" } }
      ] }
    ] },

    // ───────────── 6.4 Colours of light ─────────────
    { id: "col", vi: "Màu của ánh sáng", en: "Colours of light", icon: "🎨", sec: "6.4",
      note: { vi: "Cộng các màu ánh sáng tạo màu mới; tấm lọc trừ bớt màu; vật có màu nhờ ánh sáng nó phản xạ.",
              en: "Adding colours of light makes new colours; filters take colours away; objects get their colour from the light they reflect." }, n: [
      { id: "prim", vi: "Màu cơ bản", en: "Primary colours", icon: "🔴", src: ["6.4:0", "6.4:0.0"], lead: { en: "starts from", vi: "bắt đầu từ" },
        note: { vi: "**Màu cơ bản (primary colours)** của ánh sáng: đỏ, lục, lam – tạo được mọi màu khác, nhưng không trộn ra được từ màu khác.",
                en: "The **primary colours** of light are red, green and blue – they make all other colours, but cannot be made by mixing others." }, n: [
        { vi: "Khác màu cơ bản của sơn", en: "Not the paint primaries", icon: "🖌️", src: "6.4:0.1", lead: { en: "≠", vi: "≠" },
          note: { vi: "Ánh sáng trộn màu khác với sơn, nên màu cơ bản của ánh sáng khác màu cơ bản của sơn.",
                  en: "Light mixes differently from paint, so the primary colours of light are not the same as those of paint." } }
      ] },
      { id: "add", vi: "Cộng màu ánh sáng", en: "Adding colours", icon: "➕", src: ["6.4:1", "6.4:1.0"], lead: { en: "can be", vi: "có thể được" },
        note: { vi: "Ba chùm sáng màu cơ bản chiếu chồng lên nhau: chỗ chồng hai màu và chỗ chồng cả ba cho màu mới.",
                en: "Three beams of the primary colours overlap: where two overlap, and where all three overlap, new colours appear." }, n: [
        { id: "yel", vi: "Vàng", en: "Yellow", icon: "🟡", src: "6.4:1", lead: { en: "red + green =", vi: "đỏ + lục =" },
          note: { vi: "Ánh sáng đỏ cộng ánh sáng lục cho ánh sáng vàng.", en: "Red light added to green light gives yellow light." } },
        { id: "mag", vi: "Đỏ cánh sen", en: "Magenta", icon: "🟣", src: "6.4:1", lead: { en: "red + blue =", vi: "đỏ + lam =" },
          note: { vi: "Đỏ cộng lam cho **đỏ cánh sen (magenta)**.", en: "Red added to blue gives **magenta**." } },
        { id: "cyan", vi: "Lục lam", en: "Cyan", icon: "🩵", src: "6.4:1", lead: { en: "blue + green =", vi: "lam + lục =" },
          note: { vi: "Lam cộng lục cho **lục lam (cyan)**.", en: "Blue added to green gives **cyan**." } },
        { id: "white", vi: "Trắng", en: "White", icon: "⚪", src: "6.4:1", lead: { en: "all three =", vi: "cả ba =" },
          note: { vi: "Đỏ + lục + lam cho ánh sáng trắng.", en: "Red + green + blue gives white light." } }
      ] },
      { id: "screen", vi: "Màn hình", en: "Screens", icon: "📱", src: ["6.4:2", "6.4:2.0", "6.4:2.1", "6.4:2.3"], lead: { en: "is used by", vi: "được dùng ở" },
        note: { vi: "Màn hình điện thoại, ti vi có các nguồn sáng đỏ, lục, lam nhỏ; đổi độ sáng từng màu cho rất nhiều màu. Sách viết: phần lớn màn hình hiện được 256 màu, cũng là số màu phần lớn người phân biệt được.",
                en: "Phone and TV screens have tiny red, green and blue lights; changing how bright each is gives many colours. The book says most screens show 256 colours, about as many as most people can tell apart." }, n: [
        { vi: "Cam = đỏ sáng + lục", en: "Orange = bright red + green", icon: "🟠", src: "6.4:2.2", lead: { en: "mixes", vi: "pha ra" },
          note: { vi: "Màu cam = đỏ + lục, nhưng đỏ sáng hơn lục.", en: "Orange is red + green, but with the red brighter than the green." } }
      ] },
      { id: "filt", vi: "Tấm lọc màu", en: "Coloured filters", icon: "🟥", src: ["6.4:3", "6.4:3.0"], lead: { en: "is cut by", vi: "bị bớt bởi" },
        note: { vi: "**Tấm lọc màu (coloured filters)**: miếng thuỷ tinh hay nhựa màu trong suốt bỏ bớt màu khỏi ánh sáng. Trong hoá học, cái lọc cũng tách một thứ ra khỏi hỗn hợp.",
                en: "**Coloured filters** are clear coloured glass or plastic that remove colours from light. In chemistry, a filter also separates something from a mixture." }, n: [
        { id: "trans", vi: "Truyền qua màu của nó", en: "Transmits its colour", icon: "✅", src: "6.4:3.1", lead: { en: "lets through", vi: "cho đi qua" },
          note: { vi: "Chỉ ánh sáng cùng màu tấm lọc được **truyền qua (transmit)**.", en: "Only light of the filter's colour is **transmitted**." } },
        { id: "abs", vi: "Hấp thụ các màu khác", en: "Absorbs the rest", icon: "⛔", src: "6.4:3", lead: { en: "absorbs", vi: "hấp thụ" },
          note: { vi: "Các màu khác **bị hấp thụ (absorbed)**.", en: "The other colours are **absorbed**." } }
      ] },
      { id: "sub", vi: "Sự trừ màu", en: "Subtraction", icon: "🚦", src: ["6.4:4", "6.4:4.1"], lead: { en: "works by", vi: "hoạt động bằng" },
        note: { vi: "**Sự trừ màu (subtraction)**: ánh sáng trắng qua tấm lọc đỏ bị trừ đi sáu màu, chỉ còn đỏ.",
                en: "**Subtraction**: white light through a red filter has six colours taken away, leaving only red." }, n: [
        { vi: "Đèn giao thông", en: "Traffic lights", icon: "🚥", src: ["6.4:4.0", "6.4:4.2"], lead: { en: "is used in", vi: "được dùng ở" },
          note: { vi: "Ba bóng trắng giống nhau (đủ bảy màu) với tấm lọc đỏ, vàng, lục; mỗi tấm hấp thụ sáu màu, truyền một màu.",
                  en: "Three identical white lamps (all seven colours) with red, yellow and green filters; each filter absorbs six colours and transmits one." } },
        { vi: "Đèn sân khấu, máy ảnh", en: "Stage lights, cameras", icon: "🎭", src: ["6.4:5", "6.4:5.0", "6.4:5.1", "6.4:5.2"], lead: { en: "and in", vi: "và ở" },
          note: { vi: "Đèn sân khấu = bóng trắng + tấm lọc màu; thay tấm lọc để đổi màu. Nhiếp ảnh gia lắp tấm lọc lên máy ảnh để tạo hiệu ứng, như giấy bóng kính lục lam.",
                  en: "A stage light is a white lamp + a coloured filter; change the filter to change the colour. Photographers put filters on cameras for effects, like cyan cellophane." } },
        { vi: "Trừ đến không còn gì", en: "Down to nothing", icon: "0️⃣", src: ["6.4:6", "6.4:6.0", "6.4:6.1"], lead: { en: "can go", vi: "có thể trừ" },
          note: { vi: "Như với số, có thể trừ đến 0: ánh sáng trắng qua tấm lọc lục còn lục; tấm lọc đỏ hấp thụ lục, nên không gì đi qua.",
                  en: "Like numbers, you can subtract to zero: white light through a green filter leaves green; a red filter absorbs green, so nothing gets through." } }
      ] },
      { id: "nonlum", vi: "Vật không tự phát sáng", en: "Non-luminous objects", icon: "🌼", src: ["6.4:7", "6.4:7.0"], lead: { en: "explains", vi: "giải thích" },
        note: { vi: "Vật **không tự phát sáng (non-luminous)** không tự phát ra ánh sáng; ta thấy nó nhờ ánh sáng nó phản xạ.",
                en: "A **non-luminous** object gives out no light of its own; we see it by the light it reflects." }, n: [
        { vi: "Hoa vàng", en: "A yellow flower", icon: "🌼", src: "6.4:7.1", lead: { en: "reflects", vi: "phản xạ" },
          note: { vi: "Trong ánh sáng trắng, hoa trông vàng vì chỉ phản xạ ánh sáng vàng, hấp thụ sáu màu kia.",
                  en: "In white light the flower looks yellow because it reflects only yellow light and absorbs the other six colours." } },
        { vi: "Vật trắng và vật đen", en: "White and black objects", icon: "⚫", src: "6.4:7.2", lead: { en: "compares", vi: "so sánh" },
          note: { vi: "Vật trắng phản xạ mọi màu như nhau; vật đen hấp thụ tất cả – như ba quả bóng trong sách.",
                  en: "A white object reflects all colours equally; a black object absorbs them all – like the three balls in the book." } }
      ] },
      { id: "dark", vi: "Vật màu dưới ánh sáng màu", en: "Objects in coloured light", icon: "🟦", src: ["6.4:8", "6.4:8.0"], lead: { en: "changes with", vi: "thay đổi theo" },
        note: { vi: "Vật đỏ chỉ phản xạ đỏ, vật lam chỉ phản xạ lam; ánh sáng chiếu tới không có màu đó thì vật trông đen.",
                en: "A red object reflects only red, a blue one only blue; if the light has none of that colour, the object looks black." }, n: [
        { vi: "Hộp đỏ, ánh sáng lam", en: "Red box, blue light", icon: "🟥", src: "6.4:8.1", lead: { en: "looks black:", vi: "trông đen:" },
          note: { vi: "Không có đỏ để phản xạ, còn lam bị hấp thụ: hộp đỏ trông đen.", en: "There is no red to reflect and the blue is absorbed: the red box looks black." } },
        { vi: "Hộp lam, ánh sáng đỏ", en: "Blue box, red light", icon: "🟦", src: "6.4:8.2", lead: { en: "and also:", vi: "và cũng vậy:" },
          note: { vi: "Hộp lam hấp thụ ánh sáng đỏ và không phản xạ gì: trông đen.", en: "The blue box absorbs the red light and reflects nothing: it looks black." } }
      ] },
      { vi: "Tự thử màu", en: "Try colours", icon: "🧪", lead: { en: "is tested by", vi: "được thử bằng" },
        note: { vi: "Một hoạt động trên máy tính và một thí nghiệm với tấm lọc.", en: "A computer activity and an investigation with filters." }, n: [
        { vi: "Thanh trượt RGB", en: "RGB sliders", icon: "🎚️", src: ["6.4:10", "6.4:10.0", "6.4:10.1", "6.4:10.2", "6.4:10.3"], lead: { en: "uses", vi: "dùng" },
          note: { vi: "Hoạt động 6.4.1: RGB = red, green, blue. Đỏ tươi: R tối đa, G = B = 0; vàng: R, G tối đa, B = 0. Thử tạo đỏ cánh sen, lục lam, trắng, đen.",
                  en: "Activity 6.4.1: RGB = red, green, blue. Bright red: R full, G = B = 0; yellow: R and G full, B = 0. Try magenta, cyan, white, black." } },
        { vi: "Nhận diện màu", en: "Identifying colours", icon: "🔦", src: ["6.4:11", "6.4:11.0", "6.4:11.1", "6.4:11.2"], lead: { en: "predicts with", vi: "dự đoán bằng" },
          note: { vi: "Viết tên màu bằng bút khác màu trên giấy màu; chiếu đèn pin qua tấm lọc rồi nhờ bạn đoán màu giấy và màu chữ; đổi tấm lọc, lặp lại.",
                  en: "Write colour names in other-coloured pens on coloured paper; shine a torch through a filter and ask others to name the colours; change the filter and repeat." } }
      ] }
    ] },

    // ───────────── 6.5 Galaxies ─────────────
    { id: "gal", vi: "Thiên hà", en: "Galaxies", icon: "🌌", sec: "6.5",
      note: { vi: "**Thiên hà (galaxy)**: rất nhiều ngôi sao, khí và bụi được lực hấp dẫn giữ lại với nhau.",
              en: "A **galaxy** is a huge group of stars, gas and dust held together by gravity." }, n: [
      { id: "milky", vi: "Ngân Hà", en: "The Milky Way", icon: "🌌", src: ["6.5:0", "6.5:0.0", "6.5:0.1"], lead: { en: "includes ours:", vi: "gồm của ta:" },
        note: { vi: "Đêm trời quang, xa ánh đèn, thấy một dải sáng màu sữa ngang trời: một phần thiên hà của ta. «Galaxy» bắt nguồn từ chữ Hy Lạp nghĩa là «sữa».",
                en: "On a clear night far from lights you see a milky band across the sky: part of our galaxy. 'Galaxy' comes from a Greek word meaning 'milk'." }, n: [
        { vi: "Hình xoắn ốc", en: "A spiral", icon: "🌀", src: ["6.5:1", "6.5:1.0"], lead: { en: "is shaped like", vi: "có dạng" },
          note: { vi: "Ngân Hà là thiên hà **xoắn ốc (spiral)**; ta ở bên trong nên chỉ thấy một «cánh tay» – dải sáng ngang trời.",
                  en: "The Milky Way is a **spiral** galaxy; we are inside it, so we see only one 'arm' – the band across the sky." } },
        { vi: "Hầu hết sao ta thấy", en: "Most stars we see", icon: "✨", src: "6.5:1.1", lead: { en: "holds", vi: "chứa" },
          note: { vi: "Hầu hết các ngôi sao ta thấy ban đêm đều thuộc thiên hà của chúng ta.", en: "Most of the stars we see at night are in our own galaxy." } },
        { vi: "Khoảng 250 000 000 sao", en: "About 250 000 000 stars", icon: "⭐", src: "6.5:1.2", lead: { en: "has", vi: "có" },
          note: { vi: "Sách viết: ước tính Ngân Hà có khoảng 250 000 000 ngôi sao, kể cả Mặt Trời.", en: "The book says the Milky Way has an estimated 250 000 000 stars, including the Sun." } }
      ] },
      { id: "univ", vi: "Vũ trụ", en: "The Universe", icon: "🌐", src: ["6.5:2", "6.5:2.0"], lead: { en: "is one of many", vi: "là một trong" },
        note: { vi: "**Vũ trụ (Universe)**: toàn bộ không gian và mọi thứ trong đó, kể cả mọi thiên hà.",
                en: "The **Universe** is all of space and everything in it, including every galaxy." } },
      { id: "shapes", vi: "Ba hình dạng", en: "Three shapes", icon: "🔷", src: ["6.5:3", "6.5:3.0"], lead: { en: "is sorted into", vi: "được xếp theo" },
        note: { vi: "Thiên hà được xếp loại theo hình dạng: xoắn ốc, **hình elip (elliptical)** hoặc **không đều (irregular)**.",
                en: "Galaxies are classified by shape: spiral, **elliptical** or **irregular**." }, n: [
        { vi: "Xoắn ốc", en: "Spiral", icon: "🌀", src: "6.5:3.0", lead: { en: "can be", vi: "có thể là" },
          note: { vi: "Có các cánh tay cuộn quanh tâm, như Ngân Hà.", en: "Arms winding round a centre, like the Milky Way." } },
        { vi: "Hình elip", en: "Elliptical", icon: "🥚", src: "6.5:3.0", lead: { en: "or", vi: "hoặc" },
          note: { vi: "Dạng bầu dục, không có cánh tay.", en: "An oval shape with no arms." }, n: [
          { vi: "Thiên hà Lùn Đại Khuyển", en: "Canis Major Dwarf Galaxy", icon: "🐕", src: "6.5:3.1", lead: { en: "includes", vi: "gồm" },
            note: { vi: "Thiên hà gần Ngân Hà nhất đã biết; sách viết nó có dạng elip và cách ta 240 000 triệu triệu km.",
                    en: "The nearest known galaxy to the Milky Way; the book says it is elliptical and 240 000 million million km away." } }
        ] },
        { vi: "Không đều", en: "Irregular", icon: "☁️", src: "6.5:3.0", lead: { en: "or else", vi: "hoặc là" },
          note: { vi: "Không có hình dạng đều đặn nào.", en: "No regular shape at all." } }
      ] },
      { id: "made", vi: "Thành phần thiên hà", en: "What is in a galaxy", icon: "🧩", src: "6.5:4", lead: { en: "is made of", vi: "được tạo từ" },
        note: { vi: "Thiên hà gồm bụi sao, khí, các ngôi sao và các hệ mặt trời.", en: "A galaxy contains stellar dust, gas, stars and solar systems." }, n: [
        { vi: "Bụi sao", en: "Stellar dust", icon: "🌫️", src: ["6.5:4.0", "6.5:4.1"], lead: { en: "contains", vi: "chứa" },
          note: { vi: "**Bụi sao (stellar dust)**: bụi trong không gian. Trái Đất đang đi qua một đám bụi sao, chỉ khoảng một hạt trong mỗi một triệu m³.",
                  en: "**Stellar dust** is dust in space. Earth is passing through a cloud of it, with only about one grain in every million m³." } },
        { vi: "Sao, khí, hệ mặt trời", en: "Stars, gas, solar systems", icon: "☀️", src: "6.5:4", lead: { en: "+", vi: "+" },
          note: { vi: "Cùng với bụi là khí, rất nhiều ngôi sao và các hệ mặt trời như hệ của chúng ta.", en: "Along with the dust there is gas, many stars and solar systems like ours." } },
        { id: "grav", vi: "Lực hấp dẫn", en: "Gravity", icon: "🧲", src: ["6.5:4", "6.5:5"], lead: { en: "held by", vi: "được giữ bởi" },
          note: { vi: "Lực hấp dẫn giữ mọi thứ trong thiên hà lại; lực rất mạnh vì thiên hà có khối lượng rất lớn.",
                  en: "Gravity holds everything in a galaxy together; it is very strong because a galaxy has a huge mass." } }
      ] },
      { id: "huge", vi: "Ngân Hà khổng lồ", en: "A giant galaxy", icon: "🏋️", src: "6.5:5", lead: { en: "is truly", vi: "thật sự là" },
        note: { vi: "Ngân Hà có khối lượng rất lớn và rộng khủng khiếp.", en: "The Milky Way has a huge mass and is enormously wide." }, n: [
        { vi: "Hơn 100 000 năm ánh sáng đi", en: "Over 100 000 years to cross", icon: "⏳", src: "6.5:5.0", lead: { en: "takes light", vi: "ánh sáng mất" },
          note: { vi: "Dù đi với tốc độ ánh sáng (300 000 km/s) cũng mất hơn 100 000 năm để đi từ bên này sang bên kia.",
                  en: "Even at the speed of light (300 000 km/s) it would take over 100 000 years to cross from one side to the other." } },
        { vi: "1.5 triệu triệu Mặt Trời", en: "1.5 million million Suns", icon: "⚖️", src: "6.5:5.1", lead: { en: "has the mass of", vi: "nặng bằng" },
          note: { vi: "Các nhà khoa học ước tính khối lượng Ngân Hà gấp 1 500 000 000 000 lần khối lượng Mặt Trời.",
                  en: "Scientists estimate the mass of the Milky Way is 1 500 000 000 000 times the mass of the Sun." } }
      ] },
      { id: "count", vi: "Đếm thiên hà", en: "Counting galaxies", icon: "🔢", src: "6.5:6", lead: { en: "is estimated by", vi: "được ước tính" },
        note: { vi: "Đếm thiên hà trong một vùng rồi nhân lên: khoảng 100 000 000 000 thiên hà trong Vũ trụ – một con số có thể chưa chính xác.",
                en: "Count the galaxies in one region, then multiply up: about 100 000 000 000 galaxies in the Universe – a number that may not be accurate." }, n: [
        { vi: "Vùng đếm có thể khác", en: "The region may differ", icon: "🔭", src: "6.5:6.0", lead: { en: "is unsure as", vi: "chưa chắc vì" },
          note: { vi: "Vùng đã đếm có thể nhiều hoặc ít thiên hà hơn phần còn lại của Vũ trụ.", en: "The region counted may have more or fewer galaxies than the rest of the Universe." } },
        { vi: "Chưa rõ thể tích", en: "Volume not known", icon: "📦", src: "6.5:6.1", lead: { en: "and because", vi: "và vì" },
          note: { vi: "Các nhà khoa học có thể chưa biết chính xác tổng thể tích của Vũ trụ.", en: "Scientists may not know the exact total volume of the Universe." } }
      ] },
      { id: "sand", vi: "Ước tính số hạt cát", en: "Estimating sand grains", icon: "🏖️", src: ["6.5:7", "6.5:7.0", "6.5:7.1"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Không đếm hết được số sao, nhưng ước tính được; đếm hạt cát trong bình lớn là một phép so sánh. Nhóm 2–3 người, cát thô, kính lúp, giấy trắng, cân hoặc dụng cụ đo thể tích.",
                en: "We cannot count every star, but we can estimate; counting sand in a big jar is an analogy. Groups of 2–3, coarse sand, hand lens, white paper, a balance or volume measure." }, n: [
        { vi: "Đếm mẫu nhỏ", en: "Count a small sample", icon: "🔍", src: "6.5:7.2", lead: { en: "→ first", vi: "→ đầu tiên" },
          note: { vi: "Đổ một ít cát ra giấy, tách và đếm từng hạt, cho vào bình nhỏ; lặp lại và ghi tổng số hạt.",
                  en: "Tip a little sand onto paper, separate and count the grains, put them in a small jar; repeat and record the total." } },
        { vi: "Đo mẫu và cả bình", en: "Measure sample and jar", icon: "⚖️", src: "6.5:7.3", lead: { en: "→ then", vi: "→ rồi" },
          note: { vi: "Cả lớp chọn đo khối lượng hay thể tích; đo phần cát trong bình nhỏ, rồi đo toàn bộ cát trong bình lớn.",
                  en: "The class chooses mass or volume; measure the sand in the small jar, then all the sand in the big jar." } },
        { id: "gls", vi: "Số hạt ≈ G × L ÷ S", en: "Grains ≈ G × L ÷ S", icon: "🧮", src: ["6.5:8", "6.5:8.0", "6.5:8.1"], lead: { en: "→ last", vi: "→ cuối cùng" },
          note: { vi: "G = số hạt đã đếm; S = khối lượng (thể tích) mẫu; L = khối lượng (thể tích) cả bình lớn.",
                  en: "G = grains counted; S = mass (or volume) of the sample; L = mass (or volume) of all the sand in the big jar." } }
      ] }
    ] },

    // ───────────── 6.6 Rocks in space ─────────────
    { id: "rock", vi: "Đá trong không gian", en: "Rocks in space", icon: "☄️", sec: "6.6",
      note: { vi: "Tiểu hành tinh là đá còn sót lại từ khi Hệ Mặt Trời hình thành; đôi khi chúng va vào Trái Đất.",
              en: "Asteroids are rocks left over from when the Solar System formed; sometimes they hit the Earth." }, n: [
      { id: "ast", vi: "Tiểu hành tinh", en: "Asteroids", icon: "🪨", src: ["6.6:0", "6.6:0.1"], lead: { en: "are called", vi: "được gọi là" },
        note: { vi: "**Tiểu hành tinh (asteroids)**: vật bằng đá quay quanh Mặt Trời, nhỏ hơn hành tinh; có lẽ là đá còn sót lại khi Hệ Mặt Trời hình thành.",
                en: "**Asteroids** are rocky objects orbiting the Sun, smaller than planets; probably rocks left over from when the Solar System formed." }, n: [
        { vi: "Từ 2 m đến 975 km", en: "From 2 m to 975 km wide", icon: "📏", src: "6.6:0", lead: { en: "range", vi: "rộng" },
          note: { vi: "Tiểu hành tinh lớn nhất rộng 975 km; cái nhỏ nhất từng được nghiên cứu chỉ rộng 2 m.",
                  en: "The biggest asteroid is 975 km wide; the smallest ever studied is just 2 m wide." } },
        { vi: "Hình củ khoai tây", en: "Potato shapes", icon: "🥔", src: ["6.6:1", "6.6:1.0"], lead: { en: "mostly look like", vi: "thường trông như" },
          note: { vi: "Hầu hết có hình dạng không đều – giống củ khoai tây, như những hòn đá trên Trái Đất.",
                  en: "Most have irregular shapes – like potatoes, just as rocks on Earth do." } }
      ] },
      { id: "belt", vi: "Vành đai tiểu hành tinh", en: "Asteroid belt", icon: "💫", src: ["6.6:2", "6.6:2.0"], lead: { en: "mostly orbit in", vi: "phần lớn quay ở" },
        note: { vi: "**Vành đai tiểu hành tinh (asteroid belt)**: vùng giữa quỹ đạo Sao Hoả và Sao Mộc, có hàng triệu tiểu hành tinh; một số đã được đặt tên.",
                en: "The **asteroid belt** is the region between the orbits of Mars and Jupiter, with millions of asteroids; some have been studied and named." } },
      { id: "ceres", vi: "Ceres", en: "Ceres", icon: "🟤", src: "6.6:3", lead: { en: "the largest is", vi: "lớn nhất là" },
        note: { vi: "Tìm ra năm 1801: tròn, đường kính 975 km, có lõi, lớp phủ và lớp vỏ.", en: "Found in 1801: round, 975 km across, with a core, mantle and crust." }, n: [
        { id: "crat", vi: "Phủ đầy hố va chạm", en: "Covered in craters", icon: "🕳️", src: ["6.6:3", "6.6:3.1"], lead: { en: "is", vi: "bị" },
          note: { vi: "Ảnh tàu vũ trụ chụp năm 2015: Ceres phủ đầy **hố va chạm (craters)**, trông như một hành tinh nhỏ.",
                  en: "A spacecraft photo from 2015: Ceres is covered in **craters** and looks like a small planet." } },
        { vi: "Tên «tiểu hành tinh»", en: "The name 'asteroid'", icon: "🏷️", src: "6.6:3.0", lead: { en: "gave us", vi: "sinh ra" },
          note: { vi: "Lúc đầu người ta tưởng Ceres là hành tinh mới; nó nhỏ hơn hành tinh rất nhiều nên thuật ngữ «tiểu hành tinh» ra đời.",
                  en: "At first scientists thought Ceres was a new planet; it looked much smaller than a planet, so the word 'asteroid' was made." } },
        { vi: "Suýt thành hành tinh", en: "Almost a planet", icon: "🪐", src: "6.6:3.2", lead: { en: "could have been", vi: "đã có thể là" },
          note: { vi: "Có lẽ Ceres đã thành hành tinh nếu nó tiếp tục lớn lên khi Hệ Mặt Trời hình thành.",
                  en: "Ceres might have become a planet if it had kept growing while the Solar System formed." } }
      ] },
      { id: "itok", vi: "Itokawa", en: "Itokawa", icon: "🥔", src: "6.6:4", lead: { en: "a tiny one is", vi: "một cái nhỏ là" },
        note: { vi: "Một trong những tiểu hành tinh nhỏ nhất được tàu vũ trụ ghé thăm: dài khoảng 530 m, rộng khoảng 250 m.",
                en: "One of the smallest asteroids visited by a spacecraft: about 530 m long and 250 m wide." }, n: [
        { vi: "Lấy mẫu năm 2005", en: "Sampled in 2005", icon: "🛰️", src: ["6.6:4", "6.6:4.0"], lead: { en: "was visited and", vi: "được ghé và" },
          note: { vi: "Năm 2005 tàu vũ trụ lấy mẫu bề mặt; mẫu đá cho thêm bằng chứng về cách Hệ Mặt Trời hình thành.",
                  en: "In 2005 a spacecraft took a surface sample; the rock gives evidence about how the Solar System formed." } },
        { id: "pile", vi: "Ghép từ các khối đá", en: "A pile of rocks", icon: "🧱", src: ["6.6:5", "6.6:5.0"], lead: { en: "is made of", vi: "được ghép từ" },
          note: { vi: "Như ghép từ các khối đá, có lẽ từ hành tinh nhỏ hay vệ tinh vỡ do **va chạm (impacts)**; lực hấp dẫn giữ chúng yếu vì tiểu hành tinh nhỏ.",
                  en: "It seems built of rock pieces, maybe from small planets or moons broken in **impacts**; gravity holds them weakly because the asteroid is small." } },
        { vi: "Đổi dạng do lực thuỷ triều", en: "Reshaped by tidal forces", icon: "🌊", src: "6.6:5.1", lead: { en: "can be", vi: "có thể bị" },
          note: { vi: "Đi qua gần một vật lớn như hành tinh, lực thuỷ triều có thể làm đổi hình dạng của nó.",
                  en: "Passing near a big object such as a planet, tidal forces can change its shape." } }
      ] },
      { vi: "Một khối đá duy nhất", en: "One single rock", icon: "🌀", src: "6.6:5.2", lead: { en: "others are", vi: "số khác là" },
        note: { vi: "Một số tiểu hành tinh nhỏ, quay nhanh chỉ là một khối đá: lực hấp dẫn quá yếu để giữ các mảnh rời.",
                en: "Some small, fast-spinning asteroids are one single rock: their gravity is too weak to hold loose pieces together." } },
      { id: "hit", vi: "Va vào Trái Đất", en: "Hitting the Earth", icon: "🌍", src: ["6.6:6", "6.6:6.0"], lead: { en: "sometimes end", vi: "đôi khi kết thúc" },
        note: { vi: "Bản đồ trong sách cho thấy những nơi tiểu hành tinh va vào Trái Đất từ 1994 đến 2013.",
                en: "A map in the book shows where asteroids hit the Earth from 1994 to 2013." }, n: [
        { vi: "Cái lớn: ~130 000 năm/lần", en: "Big one every ~130 000 years", icon: "💥", src: "6.6:6", lead: { en: "on average", vi: "trung bình" },
          note: { vi: "Trung bình khoảng 130 000 năm có một tiểu hành tinh lớn va vào Trái Đất.", en: "On average a large asteroid hits the Earth about once every 130 000 years." } },
        { vi: "Cái nhỏ vỡ trong khí quyển", en: "Small ones break up", icon: "🎆", src: ["6.6:6", "6.6:6.1"], lead: { en: "but often", vi: "nhưng thường" },
          note: { vi: "Tiểu hành tinh nhỏ va rất thường xuyên; nhiều cái vỡ ra trong khí quyển, không chạm tới mặt đất.",
                  en: "Small asteroids hit very often; many break up in the atmosphere and never reach the ground." } },
        { vi: "Hai lí do", en: "Two reasons", icon: "🧲", src: "6.6:6.2", lead: { en: "happens for", vi: "xảy ra vì" },
          note: { vi: "Trái Đất hút mạnh các vật đi ngang qua bằng lực hấp dẫn; và nhiều tiểu hành tinh có quỹ đạo đi khá gần Trái Đất.",
                  en: "The Earth's gravity pulls strongly on objects passing by; and many asteroids have orbits that pass quite close to the Earth." } }
      ] },
      { vi: "Mô hình tiểu hành tinh", en: "Model asteroids", icon: "🎨", src: ["6.6:8", "6.6:8.0", "6.6:8.1"], lead: { en: "is modelled by", vi: "mô phỏng bằng" },
        note: { vi: "Hoạt động 6.6.1: đá nhỏ, cát thô, keo, sơn đen và trắng pha các sắc xám; ghép mô hình cả lớp thành một phần vành đai.",
                en: "Activity 6.6.1: small stones, coarse sand, glue, black and white paint mixed to greys; the class joins its models into part of a belt." } },
      { id: "tung", vi: "Tunguska, 1908", en: "Tunguska, 1908", icon: "🌲", src: ["6.6:9", "6.6:9.0"], lead: { en: "is studied at", vi: "nghiên cứu ở" },
        note: { vi: "Rừng miền bắc nước Nga: sáng 30/6/1908 một vụ nổ rất lớn ở độ cao 5–10 km; thấy và nghe từ hơn 800 km; cây đổ trên 2000 km².",
                en: "A forest in northern Russia: on 30 June 1908 a huge explosion 5–10 km up; seen and heard over 800 km away; trees flattened over 2000 km²." }, n: [
        { vi: "Năm giả thuyết", en: "Five hypotheses", icon: "💡", src: "6.6:9.1", lead: { en: "has", vi: "có" },
          note: { vi: "Sao chổi, núi lửa, một loại bom mới, tàu vũ trụ người ngoài hành tinh, tiểu hành tinh.",
                  en: "A comet, a volcano, a new kind of bomb, an alien spacecraft, an asteroid." } },
        { vi: "Cân nhắc bằng chứng", en: "Weigh the evidence", icon: "🔎", src: "6.6:9.2", lead: { en: "is tested by", vi: "được thử bằng" },
          note: { vi: "Mỗi bằng chứng (hướng cây đổ, độ cao vỡ của sao chổi, mảnh đá tìm thấy…) ủng hộ hay bác bỏ từng giả thuyết – em tự cân nhắc.",
                  en: "Each piece of evidence (how the trees fell, how high comets break up, rock pieces found…) supports or rules out each hypothesis – weigh it yourself." } }
      ] }
    ] }
  ] },
  links: [
    { a: "tow", b: "norm", vi: "lệch lại gần", en: "bends towards" },
    { a: "away", b: "norm", vi: "lệch ra xa", en: "bends away from" },
    { a: "disp", b: "refdef", vi: "bắt nguồn từ", en: "comes from" },
    { a: "bow", b: "refl", vi: "còn dùng", en: "also uses" },
    { a: "filt", b: "spec", vi: "bỏ bớt một phần", en: "removes part of" },
    { a: "nonlum", b: "refl", vi: "được thấy nhờ", en: "is seen by" },
    { a: "pile", b: "grav", vi: "cũng được giữ bởi", en: "is also held by" },
    { a: "sand", b: "count", vi: "mô phỏng", en: "models" },
    { a: "huge", b: "speed", vi: "đo bằng", en: "is measured with" },
    { a: "belt", b: "milky", vi: "nằm trong", en: "lies inside" },
    { a: "lens", b: "tow", vi: "dùng", en: "uses" }
  ],
  // boards: each box shows its book figure (data/books8/figs/unit06.js), drawn up to the step of the chosen idea
  views: {
    car: { fig: "6.1:4", steps: [2, 3] },
    draw: { fig: "6.1:6", steps: [0, 1, 2, 3, 4] },
    rbox: { fig: "6.1:9", steps: [1, 3, 5] },
    refr: { extra: [
      { type: "venn", icon: "⚖️", en: "Into glass or out into air?", vi: "Vào thuỷ tinh hay ra không khí?", fig: "6.2:4",
        a: { en: "Air → glass or water", vi: "Không khí → thuỷ tinh hay nước" },
        both: { en: "Both", vi: "Cả hai" },
        b: { en: "Glass or water → air", vi: "Thuỷ tinh hay nước → không khí" },
        onlyA: "tow", shared: "med", onlyB: "away",
        none: { en: "Nothing else: the two differ only in the way the ray bends", vi: "Không còn gì khác: hai trường hợp chỉ khác nhau ở hướng tia sáng bị lệch" },
        take: ["tow", "away"] }
    ] },
    speed: { fig: "6.2:2", steps: [1, 2, 3] },
    refdef: { fig: "6.2:3", steps: [3] },
    tow: { fig: "6.2:4", steps: [4] },
    away: { fig: "6.2:5", steps: [3] },
    prism: { fig: "6.3:4", steps: [4, 4] },
    bow: { fig: "6.3:5", steps: [1, 2, 3] },
    add: { fig: "6.4:1", steps: [1, 2, 2, 3] },
    filt: { fig: "6.4:4", steps: [2, 2] },
    sub: { fig: "6.4:6", steps: [null, null, 3] },
    dark: { fig: "6.4:8", steps: [2, 3] },
    shapes: { fig: "6.5:3", steps: [0, 1, 2] },
    belt: { fig: "6.6:2" },
    tung: { fig: "6.6:9", steps: [1, 2] }
  }
});
