// ⚡ Ôn cấp tốc — "🎈 Hiểu nhanh bằng ví dụ", part B: Physics, Earth and space, science skills (see -explain-a.js).
// Voice: a kind teacher talking to "em"; flowing sentences joined by "nên / vì vậy", not arrows.
window.GAME_CRAM = window.GAME_CRAM || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const X = function (icon, tvi, ten, bvi, ben) { return { icon: icon, t: T(tvi, ten), b: T(bvi, ben) }; };
  let c = window.GAME_CRAM.find(function (x) { return x.id === "prog7"; });
  if (!c) { c = { id: "prog7", book: "s7", topics: [] }; window.GAME_CRAM.push(c); }
  c.explain = Object.assign(c.explain || {}, {
    gravity: [
      X("🎒", "Khối lượng là «có bao nhiêu», trọng lượng là «bị kéo mạnh cỡ nào»", "Mass is «how much stuff», weight is «how hard the pull»",
        "Chiếc cặp sách của em chứa một lượng đồ nhất định. Mang nó lên Mặt Trăng, lượng đồ vẫn y nguyên — đó là **khối lượng**, đo bằng kg. Nhưng Mặt Trăng kéo yếu hơn Trái Đất khoảng 6 lần, nên ở đó em nhấc cặp thấy nhẹ hẳn — đó là **trọng lượng** đã giảm, đo bằng N.",
        "Your school bag holds a certain amount of stuff. Take it to the Moon and it still holds exactly the same — that is its **mass**, in kg. But the Moon pulls about 6 times more weakly than the Earth, so the bag feels much lighter there — its **weight** is smaller, in N."),
      X("🧮", "Trái Đất kéo mỗi kg một lực 10 N", "The Earth pulls each kg with 10 N",
        "Một túi gạo 5 kg sẽ có trọng lượng 5 × 10 = **50 N**. Trên một hành tinh có lực hút mạnh hơn, cũng túi gạo 5 kg ấy lại nặng nhiều newton hơn. Vì vậy, với cùng một khối lượng, ở đâu **trọng lượng lớn nhất** thì ở đó **lực hấp dẫn mạnh nhất**.",
        "A 5 kg bag of rice weighs 5 × 10 = **50 N**. On a planet with a stronger pull, the same 5 kg bag weighs more newtons. So for the same mass, wherever the **weight is biggest**, the **gravity is strongest**."),
      X("☂️", "Chiếc lông chim giống chiếc ô đang mở", "A feather is like an open umbrella",
        "Em thử cầm ô mở rồi chạy ngược gió xem, sẽ thấy bị đẩy lại rất mạnh. Lông chim vừa nhẹ vừa rộng giống chiếc ô ấy: các hạt không khí va vào và cản nó rất nhiều so với sức kéo nhỏ của trọng lực, nên nó rơi chậm. Hòn đá thì nặng và gọn, sức cản chẳng đáng kể, nên rơi nhanh.",
        "Try running into the wind with an open umbrella — you get pushed back hard. A feather is light and wide just like that umbrella: air particles bump into it and hold it back a lot compared with gravity's small pull, so it falls slowly. A stone is heavy and compact, so air hardly slows it and it falls fast."),
      X("🌑", "Không còn không khí thì rơi cùng lúc", "Take away the air and they fall together",
        "Trong **chân không** không còn hạt không khí nào để cản đường, nên **không có sức cản không khí**. Vì vậy lông chim và hòn đá chạm đáy cùng một lúc. Có một nhà du hành vũ trụ đã thử thả búa và lông chim trên Mặt Trăng (nơi không có không khí), và cả hai chạm đất cùng lúc. Trọng lực vẫn còn đó nhé — chỉ có sức cản là biến mất thôi.",
        "In a **vacuum** there are no air particles in the way, so there is **no air resistance**. That is why a feather and a stone land at the same moment. An astronaut once dropped a hammer and a feather on the Moon, where there is no air, and they landed together. Gravity is still there — only the air resistance has gone.")
    ],
    space: [
      X("🧹", "Hệ Mặt Trời ra đời giống như quét bụi thành đống", "The Solar System formed like sweeping dust into a pile",
        "Ngày xưa xa lắm, chỉ có một đám mây **bụi và khí** khổng lồ. **Lực hấp dẫn** kéo chúng dồn lại với nhau, giống như chiếc chổi gom bụi thành đống. Phần lớn nhất ở giữa nóng dần lên rồi phát sáng thành **Mặt Trời**, còn phần sót lại kết thành các hành tinh, trong đó có Trái Đất của chúng ta.",
        "Long, long ago there was just a huge cloud of **dust and gas**. **Gravity** pulled it together, like a broom sweeping dust into a pile. The biggest part in the middle heated up and began to shine as the **Sun**, and the leftovers clumped into the planets — including our Earth."),
      X("🌊", "Thủy triều: Mặt Trăng kéo nước dễ hơn kéo đất", "Tides: the Moon pulls water more easily than land",
        "**Lực hấp dẫn của Mặt Trăng** kéo cả Trái Đất, nhưng nước biển dễ dịch chuyển hơn đất đá rất nhiều, nên nước dồn lại thành một «chỗ phồng» — đó là lúc nước lên cao. Có **2 chỗ phồng** như vậy, một ở phía gần Mặt Trăng và một ở phía xa. Mỗi ngày Trái Đất quay qua cả hai, vì vậy có **2 lần nước lên**, cách nhau khoảng 12 giờ.",
        "The **Moon's gravity** pulls on the whole Earth, but sea water moves much more easily than rock, so the water heaps up in a «bulge» — that is high tide. There are **2 bulges**, one on the side near the Moon and one on the far side. Each day the Earth turns through both, so there are **2 high tides**, about 12 hours apart."),
      X("🔦", "Thử làm nhật thực bằng đèn pin và quả bóng", "Make an eclipse with a torch and a ball",
        "Coi đèn pin là Mặt Trời. Em đưa một quả bóng nhỏ (Mặt Trăng) vào **giữa** đèn và mắt mình, đèn bị che khuất — đó là **nhật thực**. Còn nếu đầu em (Trái Đất) nằm **giữa** đèn và quả bóng, bóng của đầu em sẽ phủ lên quả bóng — đó là **nguyệt thực**. Em chỉ cần nhớ: **vật nằm giữa sẽ tạo bóng che vật kia**.",
        "Let a torch be the Sun. Hold a small ball (the Moon) **between** the torch and your eye and the light is blocked — that is a **solar eclipse**. If your head (the Earth) is **between** the torch and the ball, your head's shadow falls on the ball — that is a **lunar eclipse**. Just remember: **the one in the middle casts the shadow**."),
      X("🍉", "Mô hình bằng trái cây: đúng một nửa thôi", "The fruit model: only half right",
        "Nếu dùng quả dưa hấu làm Sao Mộc và hạt đậu làm Sao Thuỷ, em sẽ thấy đúng **thứ tự** và đúng **độ to nhỏ** giữa các hành tinh. Nhưng nếu đặt chúng cách nhau đúng **khoảng cách** thật theo cùng tỉ lệ thì phải để rất xa nhau, lớp học không đủ chỗ đâu. Đó là **điểm hạn chế** của mô hình này.",
        "If a watermelon is Jupiter and a pea is Mercury, you can see the right **order** and the right **sizes** compared with each other. But to place them at the real **distances** on the same scale, they would have to be so far apart that no classroom would be big enough. That is the model's **limitation**.")
    ],
    energy: [
      X("👛", "Năng lượng giống tiền trong những chiếc ví", "Energy is like money in different wallets",
        "Bữa sáng của em nằm trong «ví hoá năng». Khi em chạy, nó chuyển sang «ví động năng». Khi em leo lên cao, nó lại chuyển sang «ví thế năng hấp dẫn». Tiền chỉ chuyển từ ví này sang ví kia thôi: **không ai in thêm và cũng không tự biến mất**, nên tổng năng lượng luôn giữ nguyên.",
        "Your breakfast sits in the «chemical wallet». When you run, it moves to the «kinetic wallet». When you climb up high, it moves to the «gravitational potential wallet». The money only moves between wallets: **nobody prints more and none disappears**, so the total energy always stays the same."),
      X("🏊", "Chuyến nhảy cầu của bạn Oliver", "Oliver's dive",
        "Oliver ăn sáng nên có **hoá năng**. Bạn ấy leo cầu thang, hoá năng biến thành **động năng**. Lên tới bục cao, bạn có **thế năng hấp dẫn**. Bạn nhảy xuống, rơi càng lúc càng nhanh, thế năng lại thành **động năng**. Cuối cùng «ùm!» một tiếng: năng lượng biến thành **âm thanh** và làm nước ấm lên một chút xíu (**nhiệt năng**).",
        "Oliver eats breakfast, so he has **chemical** energy. He climbs the stairs and it becomes **kinetic** energy. At the top of the board he has **gravitational potential** energy. He jumps and falls faster and faster, so it turns back into **kinetic** energy. Finally — splash! The energy becomes **sound** and warms the water a tiny bit (**thermal** energy)."),
      X("💦", "Năng lượng hao phí giống nước tràn ra sàn", "Wasted energy is like water spilled on the floor",
        "Nước bị tràn ra sàn không mất đi đâu cả, chỉ loang mỏng ra khắp sàn nên em không múc lại để dùng được. Năng lượng hao phí cũng vậy: nó **toả ra môi trường xung quanh** dưới dạng nhiệt và âm thanh, vẫn còn đó nhưng **không còn hữu ích**. Bóng đèn nóng lên là vì một phần điện năng đã bị hao phí thành nhiệt.",
        "Spilled water does not vanish; it just spreads thinly over the floor, so you cannot scoop it back up to use. Wasted energy is the same: it **spreads into the surroundings** as heat and sound — still there, but **no longer useful**. A light bulb gets hot because some electrical energy is wasted as heat."),
      X("☕", "Cốc trà nguội nhanh lúc đầu, chậm về sau", "A cup of tea cools fast at first, then slowly",
        "Trà vừa pha rất nóng, còn phòng thì mát, chênh lệch nhiều nên nhiệt toả ra rất nhanh, giống như trượt xuống một cầu trượt dốc đứng. Khi trà gần bằng nhiệt độ phòng, chênh lệch ít đi nên nguội chậm lại, giống đoạn cuối cầu trượt thoải dần. Vì vậy đồ thị nguội dần là một **đường cong** thoải dần, không phải đường thẳng.",
        "Fresh tea is very hot and the room is cool, so with a big difference the heat pours out quickly — like a steep slide. When the tea is close to room temperature, the difference is small and it cools slowly — like the flat end of the slide. That is why a cooling graph is a **curve** that levels off, not a straight line.")
    ],
    sound: [
      X("🧑‍🤝‍🧑", "Âm thanh giống một hàng người chuyền nhau cú đẩy", "Sound is like a line of people passing on a push",
        "Em đẩy nhẹ người đứng đầu hàng, người đó va vào người kế bên, người kế bên lại va vào người tiếp theo… cứ thế cú đẩy đi tới cuối hàng. Nhưng mỗi người chỉ **lắc lư tại chỗ** thôi. Các hạt không khí cũng vậy: chúng **rung**, **va vào** hạt bên cạnh và truyền dao động đi cho tới tai em.",
        "Give the first person in a line a gentle push: they bump the next person, who bumps the next… and the push travels to the end of the line. But each person only **sways on the spot**. Air particles do the same: they **vibrate**, **bump into** the particles next to them and pass the vibration on until it reaches your ear."),
      X("🚀", "Ngoài vũ trụ hoàn toàn im lặng", "Space is completely silent",
        "Không có hàng người thì chẳng ai chuyền cú đẩy đi được. Trong **chân không** không có hạt nào để rung, nên **âm thanh không truyền đi được**. Vì vậy các nhà du hành vũ trụ khi ra ngoài phải nói chuyện với nhau qua bộ đàm, dùng sóng vô tuyến chứ không phải sóng âm.",
        "With no line of people, nobody can pass the push along. A **vacuum** has no particles to vibrate, so **sound cannot travel**. That is why astronauts outside their spaceship talk by radio, using radio waves instead of sound waves."),
      X("🏐", "Tiếng vang giống quả bóng ném vào tường", "An echo is like a ball thrown at a wall",
        "Em ném quả bóng vào tường, bóng nảy ngược lại. Âm thanh gặp bề mặt rộng, phẳng và cứng như vách đá cũng **phản xạ**, tức là dội ngược lại như thế. Vì âm phải đi **tới vách rồi quay về**, nên em nghe tiếng vang **muộn hơn** tiếng gốc một chút.",
        "Throw a ball at a wall and it bounces back. Sound hitting a large, flat, hard surface like a cliff is **reflected** — it bounces back too. Because the sound has to travel **to the cliff and back**, you hear the echo a little **later** than the original sound."),
      X("🦇", "Con dơi «nhìn» bằng tai", "Bats «see» with their ears",
        "Con dơi phát ra tiếng kêu rất cao rồi lắng nghe tiếng vọng lại. Tiếng vọng quay về **càng nhanh** thì con mồi ở **càng gần**. Tàu thuyền cũng đo độ sâu đáy biển theo cách này. Khi tính khoảng cách, em nhớ **chia đôi**, vì âm thanh đã đi quãng đường đó hai lần — một lượt đi, một lượt về.",
        "A bat makes very high-pitched squeaks and listens for the echo. The **sooner** the echo comes back, the **closer** the prey. Ships measure the depth of the sea the same way. When you work out a distance, remember to **halve it**, because the sound travelled that distance twice — there and back.")
    ],
    earth: [
      X("🥚", "Trái Đất giống quả trứng luộc", "The Earth is like a boiled egg",
        "Lớp vỏ trứng mỏng giống **vỏ Trái Đất**. Lòng trắng dày giống **lớp manti**. Lòng đỏ ở giữa giống **lõi Trái Đất**, được làm từ sắt và niken. Nếu vỏ trứng bị nứt thành nhiều mảnh nhưng vẫn nằm trên lòng trắng, thì đó chính là hình ảnh của các **mảng kiến tạo**.",
        "The thin eggshell is like the **crust**. The thick white is like the **mantle**. The yolk in the middle is like the **core**, made of iron and nickel. If the shell cracks into many pieces but stays on the white, that is just like the **tectonic plates**."),
      X("🍲", "Lớp manti «sôi» giống nồi cháo", "The mantle «bubbles» like a pot of porridge",
        "Khi nấu cháo, đáy nồi nóng làm cháo nóng **nổi lên**, lên tới mặt thì nguội đi và **chìm xuống**. Dòng chảy vòng tròn này gọi là **dòng đối lưu**. Nhiệt từ lõi Trái Đất làm đá trong manti chuyển động y như vậy, chỉ là chậm hơn rất rất nhiều. Nó kéo các mảng phía trên trôi đi vài xăng-ti-mét mỗi năm — cỡ bằng tốc độ móng tay em dài ra.",
        "When porridge cooks, the hot bottom of the pot makes it **rise**; at the top it cools and **sinks**. This circling flow is called a **convection current**. Heat from the Earth's core moves the mantle rock in the same way, only much, much more slowly. It drags the plates on top a few centimetres each year — about as fast as your fingernails grow."),
      X("🧶", "Chuyện gì xảy ra ở nơi hai mảng gặp nhau?", "What happens where two plates meet?",
        "Khi hai mảng **xô vào nhau**, đất bị ép nhăn lại và đẩy lên thành **núi**, giống như khi em đẩy tấm thảm vào sát tường. Khi hai mảng cọ vào nhau, bị kẹt rồi bất ngờ trượt đi, mặt đất rung lên — đó là **động đất**. Khi đá nóng chảy (magma) trồi lên qua các khe nứt, ta có **núi lửa**. Vì vậy cả ba thứ này đều nằm dọc theo ranh giới các mảng.",
        "When two plates **push together**, the land crumples and rises into **mountains**, like when you push a rug against a wall. When plates rub, get stuck and then suddenly slip, the ground shakes — that is an **earthquake**. When melted rock (magma) rises through cracks, we get a **volcano**. So all three are found along plate boundaries."),
      X("🚨", "Núi lửa có «chuông báo» bằng chất khí", "Volcanoes have a gas «alarm»",
        "Trước khi núi lửa phun, magma dâng lên và thải ra nhiều khí, vì vậy lượng **carbon dioxide** trong không khí quanh núi tăng vọt. Các nhà khoa học đo thấy carbon dioxide tăng mạnh là biết cần cảnh báo. Khi đọc bảng số liệu, em nhớ trích **cả số trước và số sau** nhé, ví dụ 6% ngay trước khi phun và 1% sau khi phun.",
        "Before a volcano erupts, rising magma lets out lots of gas, so the **carbon dioxide** in the air around it shoots up. When scientists measure a big rise in carbon dioxide, they know to give a warning. When you read the data, quote **both the before and after numbers**, for example 6% just before the eruption and 1% after it.")
    ],
    circuits: [
      X("🚂", "Electron giống đoàn tàu chạy trên đường ray vòng tròn", "Electrons are like a train on a circular track",
        "Đường ray phải **nối kín** thành vòng thì tàu mới chạy được. Công tắc mở giống như một cây cầu bị gãy, cả đoàn tàu phải dừng lại. Các toa tàu nối liền nhau nên chạy **cùng một tốc độ**, vì vậy trong mạch nối tiếp **dòng điện ở chỗ nào cũng bằng nhau**. Bóng đèn không «ăn mất» electron — nó chỉ lấy năng lượng mà electron mang theo.",
        "The track must be a **closed** loop for the train to run. An open switch is like a broken bridge, so the whole train stops. The carriages are all joined, so they move at **the same speed** — that is why in a series circuit **the current is the same everywhere**. A lamp does not «eat» electrons — it only takes the energy they carry."),
      X("🚧", "Thêm đèn là thêm đường gồ ghề, thêm pin là thêm đầu máy", "More lamps add bumpy track, more cells add engines",
        "Mỗi bóng đèn giống một đoạn đường gồ ghề làm **cả đoàn tàu chạy chậm lại**, nên dòng điện **giảm** và mọi bóng đèn đều **mờ đi**. Mỗi chiếc pin giống thêm một đầu máy kéo tàu, nên tàu chạy **nhanh hơn**, dòng điện **tăng** và đèn sáng hơn.",
        "Each lamp is like a bumpy stretch of track that **slows the whole train down**, so the current **gets smaller** and every lamp gets **dimmer**. Each cell is like an extra engine pulling the train, so it goes **faster**, the current **gets bigger** and the lamps get brighter."),
      X("🎟️", "Ampe kế giống người soát vé đứng ở cổng", "An ammeter is like a ticket checker at a gate",
        "Muốn đếm xem mỗi giây có bao nhiêu toa tàu đi qua, người soát vé phải đứng **ngay trên đường ray**. Vì vậy ampe kế lúc nào cũng được **mắc nối tiếp** trong mạch. Con số người ấy đếm được chính là dòng điện, đơn vị là **ampe (A)**.",
        "To count how many carriages pass each second, the ticket checker must stand **right on the track**. That is why an ammeter is always connected **in series**. The number they count is the current, measured in **amps (A)**."),
      X("🚪", "Vật dẫn điện là cửa mở, vật cách điện là cửa khoá", "Conductors are open doors, insulators are locked doors",
        "Kim loại và than chì giống **cánh cửa mở**: electron đi qua dễ dàng. Nhựa, cao su, gỗ khô giống **cánh cửa khoá**: electron không qua được. Muốn thử, em đặt vật vào chỗ hở của một mạch có bóng đèn — đèn sáng nghĩa là cửa đang mở. Muốn biết cửa nào mở **rộng nhất**, em dùng ampe kế: vật nào cho dòng điện lớn nhất là vật đó.",
        "Metals and graphite are like **open doors**: electrons pass through easily. Plastic, rubber and dry wood are like **locked doors**: electrons cannot get through. To test, put the object in the gap of a circuit with a lamp — if the lamp lights, the door is open. To find the **widest** door, use an ammeter: the object with the biggest current wins.")
    ],
    skills: [
      X("👟", "Thí nghiệm công bằng giống một cuộc đua công bằng", "A fair test is like a fair race",
        "Muốn biết đôi giày nào giúp chạy nhanh hơn, em để cùng một bạn chạy, trên cùng một đường, và chỉ **đổi đôi giày**. Đôi giày là **biến độc lập** (thứ em thay đổi). Thời gian chạy là **biến phụ thuộc** (thứ em đo). Bạn chạy và con đường là **biến kiểm soát** (giữ nguyên). Nếu đổi hai thứ cùng lúc, em sẽ không biết thứ nào làm bạn chạy nhanh hơn.",
        "To find which shoes help you run faster, use the same runner on the same track and only **change the shoes**. The shoes are the **independent variable** (what you change). The time is the **dependent variable** (what you measure). The runner and the track are the **control variables** (kept the same). Change two things at once and you won't know which one made the difference."),
      X("🔁", "Vì sao phải làm lại 3 lần?", "Why do it 3 times?",
        "Một lần đo có thể không may: bấm đồng hồ hơi trễ, hoặc đọc nhầm vạch. Khi làm 3 lần rồi tính **trung bình**, những sai sót nhỏ sẽ bù trừ cho nhau, nên kết quả **đáng tin hơn**. Nếu có một lần lệch hẳn so với các lần khác (kết quả **bất thường**), em bỏ lần đó ra trước khi tính.",
        "One measurement can be unlucky: the stopwatch pressed a bit late, or the scale misread. If you do it 3 times and take the **mean**, small slips cancel each other out, so the result is **more reliable**. If one result is far from the others (an **anomalous** result), leave it out before you calculate."),
      X("📈", "Đường phù hợp nhất đi giữa đám chấm", "A line of best fit goes through the middle of the dots",
        "Mỗi chấm trên đồ thị đều có một chút sai số nhỏ, nên em **không nối từng chấm** thành đường gấp khúc. Thay vào đó, em kẻ **một** đường mượt (thẳng bằng thước, hoặc cong) đi giữa các chấm để thấy được xu hướng, sao cho hai bên đường có số chấm gần bằng nhau. Chấm nào nằm xa hẳn đường kẻ là kết quả **bất thường**.",
        "Every dot on a graph has a small error, so **do not join the dots** in a zigzag. Instead, draw **one** smooth line (straight with a ruler, or curved) through the middle of the dots to show the trend, with about the same number of dots on each side. A dot far from the line is an **anomalous** result."),
      X("💯", "Phần trăm nghĩa là «trong 100 thì có bao nhiêu»", "Percent means «how many out of 100»",
        "Một cái ao có 170 sinh vật, trong đó có 34 con cá. Ta tính 34 ÷ 170 × 100 = **20%**, nghĩa là cứ 100 sinh vật thì có 20 con cá. Tính phần trăm giảm cũng giống vậy: nước từ 90 °C xuống 63 °C là giảm 27 °C, và 27 ÷ 90 × 100 = **30%**. Em nhớ luôn chia cho **tổng số hoặc số ban đầu** nhé.",
        "A pond has 170 organisms, and 34 of them are fish. We work out 34 ÷ 170 × 100 = **20%**, which means 20 fish in every 100 organisms. A percentage fall works the same way: 90 °C down to 63 °C is a fall of 27 °C, and 27 ÷ 90 × 100 = **30%**. Always divide by the **total or the starting number**.")
    ]
  });
})();
