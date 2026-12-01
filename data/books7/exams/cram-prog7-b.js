// ⚡ Ôn cấp tốc Khoa học 7 — part B: Physics, Earth and space, working scientifically (see cram-prog7-a.js).
// Same friendly voice as part A. Figures live in cram-prog7-figs.js (c.figs[topicId]).
window.GAME_CRAM = window.GAME_CRAM || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const C = function (qvi, qen, avi, aen) { return { q: T(qvi, qen), a: T(avi, aen) }; };
  let c = window.GAME_CRAM.find(function (x) { return x.id === "prog7"; });
  if (!c) { c = { id: "prog7", book: "s7", topics: [] }; window.GAME_CRAM.push(c); }
  c.title = T("Ôn cấp tốc Khoa học 7 — từ đề Progression", "Science 7 crash review — from the Progression papers");
  c.intro = T("Chào em! Ở đây cô đã gom lại tất cả kiến thức mà 4 đề Progression Test thật (2024, 2025, 2026) từng hỏi, chia thành từng chủ đề nhỏ. Mỗi chủ đề có ví dụ đời thường để hiểu, những điều cần nhớ, những chỗ dễ mất điểm, các câu đề thật và thẻ để em tự kiểm tra. Chủ đề nào có nhiều 🔥 là hay ra thi — em học trước nhé!",
    "Hi! Here is everything the 4 real Progression Tests (2024, 2025, 2026) have asked, sorted into small topics. Each topic has everyday examples, the things to remember, the places where marks slip away, the real questions and cards to check yourself. Topics with more 🔥 come up more often — start with those!");
  c.exams = ["prog2024", "prog2025", "prog2026"];

  // ───────────── Physics ─────────────
  c.topics.push({
    id: "gravity", order: 10, strand: "phys", icon: "🪐",
    title: T("Lực hấp dẫn, trọng lượng, khối lượng và sức cản không khí", "Gravity, weight, mass and air resistance"),
    core: [
      T("**Lực hấp dẫn** là lực **hút** giữa hai vật bất kì có khối lượng. Vật càng nặng thì lực càng mạnh; hai vật càng xa nhau thì lực càng yếu.",
        "**Gravity** is the force of **attraction** between any two objects with mass. The more mass, the stronger the pull; the further apart, the weaker it is."),
      T("**Khối lượng** là lượng chất có trong vật, đo bằng **kg**, và ở đâu cũng **không đổi**. **Trọng lượng** là lực hấp dẫn kéo vật xuống, đo bằng **newton (N)**, và thay đổi khi em đến hành tinh khác.",
        "**Mass** is how much matter something has, measured in **kg**, and it is the **same everywhere**. **Weight** is the pull of gravity on it, measured in **newtons (N)**, and it changes on another planet."),
      T("Công thức: **trọng lượng = khối lượng × 10** trên Trái Đất (vì Trái Đất kéo mỗi kg một lực 10 N). Ví dụ vật 6 kg nặng 60 N. Ở hành tinh nào cùng một vật mà nặng nhất thì hành tinh đó có lực hấp dẫn **mạnh nhất**.",
        "The rule: **weight = mass × 10** on Earth (Earth pulls each kg with 10 N). So 6 kg weighs 60 N. The planet where the same object weighs the most has the **strongest** gravity."),
      T("**Sức cản không khí** xuất hiện khi các hạt không khí va vào vật đang chuyển động và làm nó chậm lại. Vật nhẹ mà rộng như chiếc lông chim bị cản rất nhiều so với trọng lượng nhỏ của nó.",
        "**Air resistance** happens when air particles bump into a moving object and slow it down. A light, wide object like a feather is held back a lot compared with its small weight."),
      T("Trong **chân không** không có hạt không khí nào, nên **không có sức cản không khí**. Vì vậy lông chim và hòn đá **rơi xuống cùng lúc**.",
        "A **vacuum** has no air particles, so there is **no air resistance**. That is why a feather and a stone **land at the same time**."),
      T("Trong nước hay dầu đặc, lực cản còn lớn hơn trong không khí, nên vật rơi chậm hơn nữa.",
        "In water or thick oil the drag is even bigger than in air, so things fall even more slowly.")
    ],
    traps: [
      T("Nhiều bạn ghi trọng lượng bằng kg hoặc khối lượng bằng N. Em nhớ: khối lượng là **kg**, trọng lượng là **N**.",
        "Many students give weight in kg or mass in N. Remember: mass is **kg**, weight is **N**."),
      T("Lên Mặt Trăng, khối lượng của em **không đổi** — chỉ có trọng lượng là nhỏ đi thôi.",
        "On the Moon your mass **stays the same** — only your weight gets smaller."),
      T("Khi giải thích chân không, em viết «không có hạt không khí nên không có sức cản». Đừng viết «không có trọng lực», vì trọng lực vẫn còn đó.",
        "When explaining a vacuum, write «no air particles, so no air resistance». Do not write «no gravity» — gravity is still there."),
      T("Muốn tìm số liệu sai trong bảng, em tìm **quy luật** ở các hàng khác trước (ví dụ lực = khối lượng A × khối lượng B). Hàng nào không theo quy luật là hàng sai.",
        "To find the wrong value in a table, first find the **pattern** in the other rows (e.g. force = mass A × mass B). The row that does not follow it is the wrong one.")
    ],
    asks: [["prog2024", "2Q3"], ["prog2024", "2Q14"], ["prog2025", "2Q3"], ["prog2026", "2Q8"], ["prog2026", "2Q12"]],
    links: [{ unit: 3, sec: "3.1" }, { unit: 3, sec: "3.3" }],
    cards: [
      C("Trọng lượng và khối lượng có đơn vị là gì?", "What are the units of weight and mass?", "Trọng lượng đo bằng newton (N). Khối lượng đo bằng kilôgam (kg).", "Weight is in newtons (N). Mass is in kilograms (kg)."),
      C("Một vật 5 kg nặng bao nhiêu newton trên Trái Đất?", "What does a 5 kg object weigh on Earth?", "5 × 10 = 50 N.", "5 × 10 = 50 N."),
      C("Vì sao lông chim rơi chậm trong không khí?", "Why does a feather fall slowly in air?", "Vì sức cản không khí rất lớn so với trọng lượng nhỏ của nó.", "Because air resistance is big compared with its small weight."),
      C("Trong chân không, lông chim và hòn đá rơi thế nào?", "In a vacuum, how do a feather and a stone fall?", "Rơi cùng lúc, vì không có sức cản không khí.", "They land together, because there is no air resistance."),
      C("Lực hấp dẫn là gì?", "What is gravity?", "Lực hút giữa hai vật có khối lượng.", "The force of attraction between two objects with mass.")
    ]
  });

  c.topics.push({
    id: "space", order: 11, strand: "earth", icon: "🌗",
    cap: T("Vật nằm ở giữa quyết định đó là loại thực nào: Mặt Trăng ở giữa là nhật thực, Trái Đất ở giữa là nguyệt thực.", "The body in the middle decides the eclipse: the Moon in the middle gives a solar eclipse, the Earth in the middle gives a lunar eclipse."),
    title: T("Hệ Mặt Trời, thủy triều, nhật thực và nguyệt thực", "The Solar System, tides and eclipses"),
    core: [
      T("Hệ Mặt Trời (và cả Trái Đất) được hình thành từ một **đám mây bụi và khí** khổng lồ bị **lực hấp dẫn** kéo lại gần nhau. Phần ở giữa trở thành Mặt Trời, phần còn lại kết thành các hành tinh.",
        "The Solar System (and the Earth) formed from a huge **cloud of dust and gas** that **gravity** pulled together. The middle became the Sun and the rest clumped into the planets."),
      T("Thứ tự các hành tinh tính từ Mặt Trời: Sao Thuỷ, Sao Kim, **Trái Đất**, Sao Hoả, **Sao Mộc (lớn nhất)**, Sao Thổ, Sao Thiên Vương, Sao Hải Vương. Mô hình làm bằng trái cây cho thấy đúng thứ tự và độ to nhỏ tương đối, nhưng **khoảng cách thì không đúng tỉ lệ**.",
        "The planets in order from the Sun: Mercury, Venus, **Earth**, Mars, **Jupiter (the biggest)**, Saturn, Uranus, Neptune. A fruit model shows the right order and relative sizes, but **the distances are not to scale**."),
      T("**Thủy triều** xảy ra vì **lực hấp dẫn của Mặt Trăng** (và một phần nhỏ của Mặt Trời) kéo nước đại dương. Mỗi ngày có **2 lần nước lên cao**, cách nhau khoảng **12 giờ**.",
        "**Tides** happen because the **Moon's gravity** (and, a little, the Sun's) pulls on the ocean water. Each day there are **2 high tides**, about **12 hours** apart."),
      T("**Nhật thực** xảy ra khi **Mặt Trăng ở giữa** Mặt Trời và Trái Đất. Bóng của Mặt Trăng rơi lên Trái Đất và che mất Mặt Trời.",
        "A **solar eclipse** happens when the **Moon is in the middle**, between the Sun and the Earth. The Moon's shadow falls on the Earth and hides the Sun."),
      T("**Nguyệt thực** xảy ra khi **Trái Đất ở giữa** Mặt Trời và Mặt Trăng. Bóng của Trái Đất rơi lên Mặt Trăng.",
        "A **lunar eclipse** happens when the **Earth is in the middle**, between the Sun and the Moon. The Earth's shadow falls on the Moon.")
    ],
    traps: [
      T("Nhật thực và nguyệt thực rất dễ nhầm. Mẹo nhỏ: «nhật» là Mặt Trời, nên nhật thực là **Mặt Trời bị che**; «nguyệt» là Mặt Trăng, nên nguyệt thực là **Mặt Trăng bị che**.",
        "Solar and lunar eclipses are easy to mix up. Tip: «solar» means the Sun, so the **Sun is hidden**; «lunar» means the Moon, so the **Moon is hidden**."),
      T("Khi giải thích thủy triều, em cần có cả chữ **lực hấp dẫn** và **Mặt Trăng** (hoặc Mặt Trời). Thiếu một trong hai là mất điểm.",
        "When explaining tides, include both **gravitational force** and **the Moon** (or the Sun). Missing either one loses a mark."),
      T("Khi đọc bảng giờ thủy triều, em so sánh **độ cao** (mét) để tìm lúc nước lên cao nhất, chứ không nhìn giờ.",
        "When reading a tide table, compare the **heights** (in metres) to find the highest tide — not the times.")
    ],
    asks: [["prog2024", "1Q12"], ["prog2024", "2Q4"], ["prog2024", "2Q8"], ["prog2025", "2Q4"], ["prog2026", "2Q4"], ["prog2026", "2Q15"]],
    links: [{ unit: 3, sec: "3.2" }, { unit: 3, sec: "3.4" }, { unit: 6, sec: "6.5" }],
    cards: [
      C("Trái Đất được hình thành như thế nào?", "How did the Earth form?", "Bụi và khí bị lực hấp dẫn kéo lại với nhau.", "Dust and gas were pulled together by gravity."),
      C("Điều gì gây ra thủy triều?", "What causes tides?", "Lực hấp dẫn của Mặt Trăng (và Mặt Trời) kéo nước đại dương.", "The gravitational pull of the Moon (and Sun) on the ocean water."),
      C("Khi có nhật thực, thiên thể nào nằm ở giữa?", "Which body is in the middle during a solar eclipse?", "Mặt Trăng.", "The Moon."),
      C("Khi có nguyệt thực, bóng của gì rơi lên gì?", "During a lunar eclipse, whose shadow falls on what?", "Bóng của Trái Đất rơi lên Mặt Trăng.", "The Earth's shadow falls on the Moon."),
      C("Mỗi ngày có mấy lần nước lên cao?", "How many high tides are there each day?", "Hai lần, cách nhau khoảng 12 giờ.", "Two, about 12 hours apart."),
      C("Mô hình Hệ Mặt Trời bằng trái cây chưa đúng ở điểm nào?", "What is not right about a fruit model of the Solar System?", "Khoảng cách giữa các hành tinh không đúng tỉ lệ.", "The distances between the planets are not to scale.")
    ]
  });

  c.topics.push({
    id: "energy", order: 12, strand: "phys", icon: "⚡",
    title: T("Năng lượng: dự trữ, chuyển hoá, hao phí và sự nguội đi", "Energy: stores, changes, waste and cooling"),
    core: [
      T("Năng lượng có thể được dự trữ dưới nhiều dạng: **động năng** (khi vật chuyển động), **thế năng hấp dẫn** (khi vật ở trên cao), **hoá năng** (trong thức ăn, pin, nhiên liệu), **nhiệt năng** và **thế năng đàn hồi** (khi lò xo bị kéo giãn). Năng lượng được truyền đi bằng **điện, âm thanh, ánh sáng** và nhiệt. Đơn vị đo là **joule (J)**.",
        "Energy can be stored in many ways: **kinetic** (when moving), **gravitational potential** (when high up), **chemical** (in food, batteries, fuel), **thermal** and **elastic potential** (in a stretched spring). It is transferred by **electricity, sound, light** and heating. It is measured in **joules (J)**."),
      T("Khi em leo cầu thang: **hoá năng** từ thức ăn chuyển thành **động năng**, rồi thành **thế năng hấp dẫn** khi em lên cao. Khi nhảy xuống nước: thế năng hấp dẫn thành động năng, và lúc chạm nước thì thành **nhiệt năng và năng lượng âm thanh**.",
        "When you climb stairs: **chemical** energy from food becomes **kinetic**, then **gravitational potential** as you get higher. When you jump into water: gravitational potential becomes kinetic, and on hitting the water it becomes **thermal and sound** energy."),
      T("Năng lượng **không tự sinh ra và không tự mất đi** — nó chỉ chuyển từ dạng này sang dạng khác. Phần năng lượng «mất» thực ra là **năng lượng hao phí**: nó **toả ra môi trường xung quanh** dưới dạng nhiệt và âm thanh, nên không còn hữu ích nữa.",
        "Energy is **never made or destroyed** — it only changes from one form to another. The «lost» energy is really **wasted energy**: it **spreads out into the surroundings** as heat and sound, so it is no longer useful."),
      T("Vật nóng **nguội đi** vì nhiệt năng truyền ra môi trường. Lúc đầu, khi vật nóng hơn xung quanh nhiều, nó nguội **rất nhanh**; khi gần bằng nhiệt độ phòng, nó nguội **chậm lại**. Vì vậy đồ thị là một đường cong đi xuống và thoải dần.",
        "Hot things **cool down** because thermal energy moves to the surroundings. At first, when much hotter than the room, they cool **quickly**; near room temperature they cool **slowly**. So the graph is a curve that goes down and levels off."),
      T("Cách tính phần trăm giảm: lấy phần giảm chia cho số ban đầu rồi nhân 100. Ví dụ nước từ 90 °C xuống 63 °C là giảm 27 °C, và 27 ÷ 90 × 100 = **30%**.",
        "Working out a percentage fall: divide the fall by the starting value, then multiply by 100. For example 90 °C down to 63 °C is a fall of 27 °C, and 27 ÷ 90 × 100 = **30%**.")
    ],
    traps: [
      T("Thay vì viết «năng lượng bị mất», em viết «năng lượng truyền ra môi trường dưới dạng kém hữu ích (hao phí)» — đúng ý khoa học hơn và được điểm.",
        "Instead of «energy is lost», write «energy is transferred to the surroundings in less useful forms (wasted)» — that is the scientific idea and it scores."),
      T("Đồ thị nước nguội dần không phải đường thẳng đâu nhé. Em vẽ một **đường cong mượt** đi xuống và thoải dần.",
        "A cooling graph is not a straight line. Draw a **smooth curve** that goes down and levels off."),
      T("Khi so sánh các cốc nước nguội dần, những thứ cần giữ giống nhau là: **cùng lượng nước**, cùng loại cốc, đặt ở cùng một chỗ.",
        "When comparing cooling beakers, keep these the same: **the same volume of water**, the same kind of beaker, the same place.")
    ],
    asks: [["prog2024", "1Q3"], ["prog2025", "2Q7"]],
    links: [{ unit: 3, sec: "3.5" }, { unit: 3, sec: "3.6" }, { unit: 3, sec: "3.7" }],
    cards: [
      C("Năng lượng được đo bằng đơn vị gì?", "What unit is energy measured in?", "Joule (J).", "Joules (J)."),
      C("Quả bóng đặt trên cao dự trữ dạng năng lượng nào?", "What energy does a ball high up store?", "Thế năng hấp dẫn.", "Gravitational potential energy."),
      C("Pin và thức ăn dự trữ dạng năng lượng nào?", "What energy do batteries and food store?", "Hoá năng.", "Chemical energy."),
      C("Năng lượng hao phí đi đâu?", "Where does wasted energy go?", "Toả ra môi trường xung quanh, chủ yếu dưới dạng nhiệt (và âm thanh).", "Into the surroundings, mostly as heat (and sound)."),
      C("Cốc nước nóng nguội nhanh nhất vào lúc nào?", "When does hot water cool fastest?", "Lúc đầu, khi nó nóng hơn phòng nhiều nhất.", "At the start, when it is much hotter than the room.")
    ]
  });

  c.topics.push({
    id: "sound", order: 13, strand: "phys", icon: "🔊",
    title: T("Sóng âm, tiếng vang và định vị bằng tiếng vang", "Sound waves, echoes and echolocation"),
    core: [
      T("Âm thanh được tạo ra khi có vật **dao động** (rung). Các hạt không khí rung qua lại, **va vào** các hạt bên cạnh và **truyền dao động** đi tiếp, cho đến khi tới tai em.",
        "Sound is made when something **vibrates**. Air particles vibrate back and forth, **bump into** the particles next to them and **pass the vibration on**, until it reaches your ear."),
      T("Âm thanh **không truyền được trong chân không**, vì ở đó không có hạt nào để rung. Âm truyền được qua chất rắn, chất lỏng và chất khí.",
        "Sound **cannot travel through a vacuum**, because there are no particles there to vibrate. It can travel through solids, liquids and gases."),
      T("**Tiếng vang** là âm thanh bị **phản xạ**, tức là dội ngược lại, khi gặp bề mặt rộng, phẳng và cứng như vách đá hay bức tường. Em nghe tiếng vang **sau** âm thanh gốc vì âm phải đi tới vách rồi mới quay về.",
        "An **echo** is sound that is **reflected** — it bounces back — from a large, flat, hard surface like a cliff or a wall. You hear it **after** the original sound because it has to travel to the wall and back."),
      T("**Con dơi** phát ra tiếng kêu rất cao. Âm gặp con mồi thì phản xạ thành tiếng vang, dơi nghe tiếng vang và dựa vào **thời gian** nó quay về để biết con mồi ở đâu. Con mồi **càng gần** thì tiếng vang về **càng nhanh**.",
        "A **bat** makes very high-pitched sounds. The sound reflects off its prey as an echo; the bat hears it and uses **how long** it takes to come back to find the prey. The **closer** the prey, the **sooner** the echo returns."),
      T("Để tính khoảng cách tới vách đá: lấy tốc độ âm nhân với thời gian nghe tiếng vang, rồi **chia đôi**, vì âm đã đi cả lượt đi lẫn lượt về.",
        "To find the distance to a cliff: multiply the speed of sound by the echo time, then **halve it**, because the sound went there and back.")
    ],
    traps: [
      T("Khi giải thích âm truyền đi, em nhớ nhắc tới **các hạt** rung và va vào nhau — thiếu ý này là mất điểm.",
        "When explaining how sound travels, mention **particles** vibrating and bumping into each other — leaving this out loses marks."),
      T("Khi tính khoảng cách bằng tiếng vang, nhiều bạn quên chia đôi. Em nhớ: âm đi hai lần quãng đường.",
        "When working out a distance from an echo, many students forget to halve it. Remember: the sound travels the distance twice."),
      T("Tiếng vang là âm **phản xạ** (dội lại), không phải âm bị hấp thụ.",
        "An echo is **reflected** sound (bounced back), not absorbed sound.")
    ],
    asks: [["prog2024", "1Q7"], ["prog2024", "2Q7"], ["prog2025", "2Q11"]],
    links: [{ unit: 6, sec: "6.1" }, { unit: 6, sec: "6.2" }],
    cards: [
      C("Vì sao âm thanh không truyền được trong chân không?", "Why can't sound travel through a vacuum?", "Vì không có hạt nào để rung và truyền dao động đi.", "Because there are no particles to vibrate and pass the vibration on."),
      C("Tiếng vang là gì?", "What is an echo?", "Âm thanh bị phản xạ (dội lại) khi gặp một bề mặt.", "Sound that is reflected (bounced back) from a surface."),
      C("Khi con mồi bay lại gần dơi, tiếng vang thay đổi thế nào?", "When prey moves closer to a bat, how does the echo change?", "Tiếng vang quay về sớm hơn (và to hơn).", "The echo comes back sooner (and louder)."),
      C("Bề mặt như thế nào phản xạ âm tốt nhất?", "What kind of surface reflects sound best?", "Rộng, phẳng, nhẵn và cứng.", "Large, flat, smooth and hard.")
    ]
  });

  c.topics.push({
    id: "earth", order: 14, strand: "earth", icon: "🌋",
    cap: T("Từ ngoài vào trong: vỏ Trái Đất, manti, lõi ngoài (lỏng) và lõi trong (rắn).", "From the outside in: the crust, the mantle, the outer core (liquid) and the inner core (solid)."),
    title: T("Cấu tạo của Trái Đất và các mảng kiến tạo", "The structure of the Earth and tectonic plates"),
    core: [
      T("Trái Đất có 4 lớp: **vỏ Trái Đất** bằng đá rắn ở ngoài cùng; **manti** là đá rất nóng, có thể chảy chậm; **lõi ngoài** ở thể lỏng; **lõi trong** ở thể rắn. Lõi được làm từ **sắt và niken**.",
        "The Earth has 4 layers: the **crust** of solid rock on the outside; the **mantle** of very hot rock that can flow slowly; a liquid **outer core**; and a solid **inner core**. The core is made of **iron and nickel**."),
      T("Vỏ Trái Đất bị chia thành nhiều mảnh lớn gọi là **mảng kiến tạo**. Các mảng này di chuyển rất chậm trên lớp manti bên dưới; **magma** (đá nóng chảy) từ lớp manti trồi lên qua các khe nứt.",
        "The crust is broken into big pieces called **tectonic plates**. They move very slowly over the mantle below; **magma** (melted rock) rises from the mantle through cracks."),
      T("Vì sao các mảng di chuyển? Nhiệt từ lõi làm đá manti nóng lên và **nổi lên**, khi lên gần mặt thì nguội đi và **chìm xuống**. Dòng chuyển động vòng tròn này gọi là **dòng đối lưu**, và nó kéo các mảng trôi theo.",
        "Why do the plates move? Heat from the core warms the mantle rock so it **rises**; near the top it cools and **sinks**. This circling flow is called a **convection current**, and it drags the plates along."),
      T("Ở **ranh giới giữa các mảng** thường xảy ra **động đất** và **núi lửa** phun trào, và khi hai mảng xô vào nhau thì **núi** được đẩy lên.",
        "At **plate boundaries** you get **earthquakes** and **volcanic eruptions**, and when two plates push together **mountains** are pushed up."),
      T("Núi lửa phun ra nhiều khí, trong đó có carbon dioxide. Lượng carbon dioxide tăng mạnh có thể là **dấu hiệu báo trước** núi lửa sắp phun. Đốt **nhiên liệu hoá thạch** như than, dầu, khí đốt cũng làm tăng carbon dioxide trong không khí.",
        "Volcanoes give out lots of gas, including carbon dioxide. A big rise in carbon dioxide can be a **warning sign** that a volcano is about to erupt. Burning **fossil fuels** like coal, oil and gas also adds carbon dioxide to the air.")
    ],
    traps: [
      T("Manti không hoàn toàn rắn đâu nhé: đá ở đó rất nóng và **có thể chảy**, chỉ là chảy rất chậm.",
        "The mantle is not completely solid: its rock is very hot and **can flow**, just very slowly."),
      T("Khi xếp các lớp, em nhớ vỏ Trái Đất mỏng như vỏ quả trứng và nằm ở **ngoài cùng**, lõi nằm ở **chính giữa**.",
        "When ordering the layers, remember the crust is thin like an eggshell and on the **outside**, and the core is right in the **middle**."),
      T("Khi so sánh số liệu khí trước và sau khi núi lửa phun, em trích **cả hai con số** (ví dụ 75% và 78%), chứ đừng chỉ viết «tăng lên».",
        "When comparing gas data before and after an eruption, quote **both numbers** (e.g. 75% and 78%), not just «it went up».")
    ],
    asks: [["prog2024", "1Q4"], ["prog2025", "2Q8"]],
    links: [{ unit: 6, sec: "6.3" }, { unit: 6, sec: "6.4" }],
    cards: [
      C("Kể bốn lớp của Trái Đất từ ngoài vào trong.", "Name the Earth's four layers from the outside in.", "Vỏ Trái Đất, manti, lõi ngoài (lỏng), lõi trong (rắn).", "Crust, mantle, outer core (liquid), inner core (solid)."),
      C("Lõi Trái Đất được làm từ gì?", "What is the Earth's core made of?", "Sắt và niken.", "Iron and nickel."),
      C("Kể ba hiện tượng thường xảy ra ở ranh giới các mảng.", "Name three things that happen at plate boundaries.", "Động đất, núi lửa và hình thành núi.", "Earthquakes, volcanoes and mountain building."),
      C("Vì sao các mảng kiến tạo di chuyển?", "Why do tectonic plates move?", "Vì dòng đối lưu trong manti: đá nóng nổi lên, nguội thì chìm xuống, và kéo các mảng trôi theo.", "Because of convection currents in the mantle: hot rock rises, cools and sinks, dragging the plates along.")
    ]
  });

  c.topics.push({
    id: "circuits", order: 15, strand: "phys", icon: "💡",
    cap: T("Những kí hiệu đề hay yêu cầu vẽ: pin, bộ pin, bóng đèn (hình tròn có dấu ×), công tắc mở và đóng, ampe kế, còi điện.", "The symbols the papers often ask you to draw: cell, battery, lamp (a circle with ×), open and closed switch, ammeter, buzzer."),
    title: T("Mạch điện nối tiếp, dòng điện, ampe kế và vật dẫn điện", "Series circuits, current, ammeters and conductors"),
    core: [
      T("Dòng điện là dòng các hạt **electron** chạy vòng quanh một mạch **kín**. Nếu mạch bị hở, ví dụ công tắc đang mở, thì không có dòng điện.",
        "An electric current is a flow of **electrons** around a **closed** circuit. If the circuit has a gap, for example an open switch, there is no current."),
      T("Em đo dòng điện bằng **ampe kế**, đơn vị là **ampe (A)**. Ampe kế lúc nào cũng được **mắc nối tiếp** trong mạch.",
        "Current is measured with an **ammeter**, in **amps (A)**. The ammeter is always connected **in series** in the circuit."),
      T("**Mạch nối tiếp** là mạch chỉ có một vòng duy nhất. Trong mạch này, dòng điện **ở chỗ nào cũng bằng nhau**, nên các ampe kế đều chỉ cùng một số (ví dụ 0,6 A, 0,6 A, 0,6 A).",
        "A **series circuit** has just one loop. In it the current is **the same everywhere**, so every ammeter shows the same reading (for example 0.6 A, 0.6 A, 0.6 A)."),
      T("**Thêm bóng đèn** thì dòng điện **giảm** và các đèn **mờ đi** (hai đèn thì dòng điện chỉ còn một nửa). **Thêm pin** thì dòng điện **tăng** và đèn sáng hơn.",
        "**Adding a lamp** makes the current **smaller** and the lamps **dimmer** (two lamps give half the current). **Adding a cell** makes the current **bigger** and the lamps brighter."),
      T("**Vật dẫn điện** cho electron đi qua, ví dụ kim loại như đồng, sắt, nhôm, và cả **than chì**. **Vật cách điện** không cho electron đi qua, ví dụ nhựa, cao su, gỗ khô, thuỷ tinh.",
        "**Conductors** let electrons flow through them, like metals (copper, iron, aluminium) and also **graphite**. **Insulators** do not, like plastic, rubber, dry wood and glass."),
      T("Muốn biết một vật có dẫn điện không, em đặt nó vào chỗ hở của một mạch có bóng đèn: đèn sáng nghĩa là vật dẫn điện. Muốn biết vật nào dẫn điện **tốt nhất**, em dùng **ampe kế** — vật cho dòng điện lớn nhất là tốt nhất.",
        "To test whether something conducts, put it in the gap of a circuit with a lamp: if the lamp lights, it conducts. To find the **best** conductor, use an **ammeter** — the one giving the biggest current is best.")
    ],
    traps: [
      T("Khi vẽ mạch nối tiếp, em vẽ **một vòng kín duy nhất**: không để chỗ hở, không để dây chéo nhau, và không vẽ hai đèn đứng song song.",
        "When drawing a series circuit, draw **one single closed loop**: no gaps, no crossed wires, and no lamps side by side on separate branches."),
      T("Kí hiệu bóng đèn phải có dấu × bên trong hình tròn, và công tắc phải có hai chấm tiếp điểm. Nhiều bạn mất điểm chỉ vì quên những chi tiết nhỏ này.",
        "The lamp symbol needs an × inside the circle, and a switch needs its two contact dots. Many students lose marks just by forgetting these small details."),
      T("Nhiều bạn nghĩ bóng đèn «dùng hết» dòng điện nên ampe kế đặt sau đèn sẽ chỉ số nhỏ hơn. Thật ra trong mạch nối tiếp, dòng điện ở đâu cũng như nhau.",
        "Many students think a lamp «uses up» current, so an ammeter after it reads less. In fact, in a series circuit the current is the same everywhere."),
      T("Em nên viết vật dẫn điện «cho electron đi qua», thay vì «vì nó có điện».",
        "Write that a conductor «lets electrons flow through it», not «because it has electricity».")
    ],
    asks: [["prog2024", "1Q11"], ["prog2024", "1Q13"], ["prog2024", "2Q11"], ["prog2025", "2Q13"], ["prog2026", "2Q3"], ["prog2026", "2Q13"]],
    links: [{ unit: 9, sec: "9.1" }, { unit: 9, sec: "9.2" }, { unit: 9, sec: "9.3" }, { unit: 9, sec: "9.4" }, { unit: 9, sec: "9.5" }],
    cards: [
      C("Đo dòng điện bằng dụng cụ gì, đơn vị gì, mắc như thế nào?", "What measures current, in what unit, and how is it connected?", "Ampe kế, đơn vị ampe (A), mắc nối tiếp.", "An ammeter, in amps (A), connected in series."),
      C("Trong mạch nối tiếp, dòng điện ở các chỗ khác nhau thế nào?", "In a series circuit, how does the current compare at different places?", "Ở chỗ nào cũng bằng nhau.", "It is the same everywhere."),
      C("Thêm một bóng đèn vào mạch nối tiếp thì sao?", "What happens if you add a lamp to a series circuit?", "Dòng điện giảm và các đèn mờ hơn.", "The current gets smaller and the lamps get dimmer."),
      C("Thêm một pin vào mạch thì sao?", "What happens if you add a cell?", "Dòng điện tăng và đèn sáng hơn.", "The current gets bigger and the lamps get brighter."),
      C("Vật cách điện là gì? Cho ví dụ.", "What is an insulator? Give an example.", "Vật không cho electron đi qua, ví dụ nhựa hoặc cao su.", "A material that does not let electrons flow, like plastic or rubber."),
      C("Hạt nào chuyển động tạo ra dòng điện?", "Which particles flow to make an electric current?", "Electron.", "Electrons.")
    ]
  });

  // ───────────── Working scientifically ─────────────
  c.topics.push({
    id: "skills", order: 16, strand: "skill", icon: "📈",
    title: T("Kỹ năng khoa học: biến, bảng, đồ thị, trung bình và an toàn", "Science skills: variables, tables, graphs, means and safety"),
    core: [
      T("**Biến độc lập** là thứ em **thay đổi**. **Biến phụ thuộc** là thứ em **đo**. **Biến kiểm soát** là những thứ em **giữ nguyên** để thí nghiệm được **công bằng** (fair test).",
        "The **independent variable** is what you **change**. The **dependent variable** is what you **measure**. The **control variables** are what you **keep the same** so that it is a **fair test**."),
      T("Em nên **làm lại** thí nghiệm, thường là 3 lần, rồi tính **giá trị trung bình** bằng cách cộng các kết quả rồi chia cho số lần làm. Nhớ bỏ kết quả bất thường ra trước khi tính.",
        "You should **repeat** an experiment, usually 3 times, and work out the **mean**: add up the results and divide by how many there are. Leave out any anomalous result first."),
      T("**Kết quả bất thường** là một kết quả không theo quy luật của các kết quả khác. Ví dụ các lần khác cho thấy 4 cm phải được khoảng 200 cm³, mà lần đó lại chỉ được 75 cm³.",
        "An **anomalous result** is one that does not fit the pattern of the others. For example, the other results show 4 cm should give about 200 cm³, but that one gives only 75 cm³."),
      T("Khi vẽ đồ thị: thứ em thay đổi đặt ở **trục ngang**, thứ em đo đặt ở **trục dọc**. Ghi **tên và đơn vị** cho cả hai trục, chia thang đều nhau và chấm điểm thật cẩn thận.",
        "When drawing a graph: what you change goes on the **horizontal axis** and what you measure goes on the **vertical axis**. Label both axes with **name and unit**, use even scales and plot the points carefully."),
      T("**Đường phù hợp nhất** là một đường thẳng kẻ bằng thước (hoặc một đường cong mượt) đi gần các điểm và bỏ qua điểm bất thường. Em không nối từng chấm với nhau.",
        "A **line of best fit** is one ruled straight line (or one smooth curve) that runs close to the points and ignores the anomalous one. Do not join the dots."),
      T("Khi mô tả đồ thị, em dùng câu mẫu: «Khi … tăng thì … tăng (hoặc giảm)», rồi thêm số liệu, ví dụ «cứ thêm 10 cm³ thì nhiệt độ tăng khoảng 5 °C».",
        "To describe a graph, use the pattern: «As … increases, … increases (or decreases)», then add numbers, e.g. «for every extra 10 cm³ the temperature rises by about 5 °C»."),
      T("**Phần trăm** = phần cần tính chia cho tổng rồi nhân 100. Ví dụ 34 ÷ 170 × 100 = 20%. **Nguồn thứ cấp** là thông tin em lấy từ người khác, như sách, trang web hay kết quả của nhà khoa học khác.",
        "A **percentage** = the part divided by the total, times 100. For example 34 ÷ 170 × 100 = 20%. A **secondary source** is information from other people, such as books, websites or other scientists' results."),
      T("Dụng cụ và đơn vị hay gặp: **nhiệt kế** đo nhiệt độ (°C); **ống đong** đo thể tích chất lỏng (cm³); **ampe kế** đo dòng điện (A); **lực kế** đo lực (N); **cân** đo khối lượng (g, kg); đồng hồ bấm giây (s); thước (cm). Khi làm thí nghiệm, em đeo kính bảo hộ, đeo găng tay và rửa tay sau khi chạm vào đất hay hoá chất.",
        "Common equipment and units: a **thermometer** for temperature (°C); a **measuring cylinder** for liquid volume (cm³); an **ammeter** for current (A); a **forcemeter** for force (N); a **balance** for mass (g, kg); a stopwatch (s); a ruler (cm). In experiments wear goggles and gloves, and wash your hands after touching soil or chemicals.")
    ],
    traps: [
      T("Đồ thị mà nối từng chấm thành đường gấp khúc sẽ không được điểm «đường phù hợp nhất».",
        "A graph that joins the dots in a zigzag will not get the «line of best fit» mark."),
      T("Nhiều bạn quên ghi đơn vị trên trục, hoặc chia thang không đều (ví dụ 0, 5, 20, 30). Em kiểm tra lại trước khi chấm điểm nhé.",
        "Many students forget the units on the axes, or use uneven scales (like 0, 5, 20, 30). Check before you plot."),
      T("Khi tính trung bình, em đừng cộng cả kết quả bất thường vào.",
        "When working out a mean, do not include the anomalous result."),
      T("Câu hỏi «làm sao cho kết quả đáng tin hơn?» thì em trả lời **làm lại nhiều lần rồi tính trung bình**, hoặc **so sánh với kết quả của người khác** — chỉ viết «làm cẩn thận hơn» thì chưa đủ.",
        "For «how can the results be more reliable?», answer **repeat and take a mean**, or **compare with other people's results** — just «be more careful» is not enough.")
    ],
    asks: [["prog2024", "1Q9"], ["prog2024", "1Q11"], ["prog2024", "2Q13"], ["prog2025", "2Q7"], ["prog2026", "2Q10"], ["prog2026", "2Q11"]],
    links: [{ unit: 8, sec: "8.3" }, { unit: 2, sec: "2.2" }, { unit: 3, sec: "3.1" }],
    cards: [
      C("Biến độc lập, biến phụ thuộc và biến kiểm soát là gì?", "What are the independent, dependent and control variables?", "Biến độc lập là thứ em thay đổi, biến phụ thuộc là thứ em đo, biến kiểm soát là thứ em giữ nguyên.", "Independent: what you change. Dependent: what you measure. Control: what you keep the same."),
      C("Tính trung bình của 0,25; 0,27 và 0,20.", "Work out the mean of 0.25, 0.27 and 0.20.", "(0,25 + 0,27 + 0,20) ÷ 3 = 0,24.", "(0.25 + 0.27 + 0.20) ÷ 3 = 0.24."),
      C("Kết quả bất thường là gì?", "What is an anomalous result?", "Một kết quả không theo quy luật của các kết quả khác.", "A result that does not fit the pattern of the others."),
      C("Vẽ đường phù hợp nhất như thế nào?", "How do you draw a line of best fit?", "Kẻ một đường thẳng bằng thước (hoặc một đường cong mượt) đi gần các điểm, bỏ qua điểm bất thường và không nối từng chấm.", "Draw one ruled line (or a smooth curve) close to the points, ignoring anomalous ones, without joining the dots."),
      C("Dụng cụ nào đo thể tích chất lỏng chính xác?", "What measures the volume of a liquid accurately?", "Ống đong (measuring cylinder).", "A measuring cylinder."),
      C("Nguồn thứ cấp là gì?", "What is a secondary source?", "Thông tin từ những người không làm thí nghiệm đó, như sách, trang web hay nhà khoa học khác.", "Information from people who did not do the experiment, like books, websites or other scientists.")
    ]
  });
})();
