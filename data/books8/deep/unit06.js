// 🔎 Going deeper — Unit 6 Light (Science 8). One entry per key idea of a lesson ("6.1:3" =
// idea 3 of lesson 6.1): how it works, an everyday example, a trap, a question, a moving picture. Format: MINDMAP_GUIDE.md "Going deeper"
(window.GAME_MMDEEP = window.GAME_MMDEEP || []).push({
  book: "s8", unit: 6, full: true,
  ideas: {
    // ───────────── 6.1 Reflection ─────────────
    "6.1:0": {
      why: { en: "A mirror is a very smooth, flat surface. Light that hits it bounces off in a neat, ordered way, so the light keeps the pattern it had when it left your face. That is why you see a clear image. A curved surface sends the light off in changed directions, so the image is stretched or squashed.",
             vi: "Gương là một bề mặt rất nhẵn và phẳng. Ánh sáng chiếu tới bị hắt lại một cách đều đặn, nên vẫn giữ nguyên «hình mẫu» như khi rời khỏi khuôn mặt em. Vì thế em thấy ảnh rõ nét. Bề mặt cong hắt ánh sáng theo những hướng bị thay đổi, nên ảnh bị kéo dài hoặc bị bẹp." },
      eg: { en: "The bathroom mirror gives a true-looking face; the back of a shiny soup spoon gives a funny, stretched one.",
            vi: "Gương nhà tắm cho khuôn mặt trông đúng như thật; mặt sau chiếc thìa canh sáng bóng lại cho khuôn mặt bị kéo dài buồn cười." },
      trap: { en: "'Plane' here is not an aeroplane. A **plane mirror** simply means a mirror with a flat surface.",
              vi: "«Plane» ở đây không phải máy bay. **Gương phẳng (plane mirror)** chỉ có nghĩa là gương có mặt phẳng." }
    },
    "6.1:1": {
      why: { en: "Light travels in straight lines, so we can draw its path with a ruler. Each straight line is a **ray**. When we want to talk about light arriving at a mirror, we give that ray a name: the **incident ray**. Naming the rays lets us describe exactly what happens at the surface.",
             vi: "Ánh sáng truyền theo đường thẳng, nên ta vẽ được đường đi của nó bằng thước kẻ. Mỗi đường thẳng là một **tia sáng (ray)**. Khi nói về ánh sáng đi đến gương, ta đặt tên cho tia đó: **tia tới (incident ray)**. Đặt tên cho các tia giúp ta mô tả chính xác điều xảy ra ở bề mặt." },
      eg: { en: "Sunbeams through a gap in the curtains or torch light in dusty air show light going in straight lines.",
            vi: "Những vệt nắng lọt qua khe rèm, hay ánh đèn pin trong không khí có bụi, cho thấy ánh sáng đi theo đường thẳng." },
      ask: { q: { en: "You cannot see round a corner, but you can hear round one. What does this tell you about light?", vi: "Em không nhìn được qua góc tường nhưng lại nghe được. Điều đó cho biết gì về ánh sáng?" },
             a: { en: "Light travels in straight lines, so it does not bend round the corner to reach your eyes.", vi: "Ánh sáng truyền theo đường thẳng, nên nó không vòng qua góc tường để tới mắt em." } },
      anim: { kind: "chain", items: [{ icon: "💡", en: "Lamp", vi: "Đèn" }, { icon: "➡️", en: "Incident ray", vi: "Tia tới" }, { icon: "🪞", en: "Mirror", vi: "Gương" }, { icon: "👁️", en: "Eye", vi: "Mắt" }],
              token: "✨", arrows: [{ en: "sends", vi: "phát ra" }, { en: "hits", vi: "chạm" }, { en: "reflects to", vi: "phản xạ tới" }],
              cap: { en: "Light leaves the lamp, hits the mirror and reflects into the eye", vi: "Ánh sáng rời đèn, chạm gương rồi phản xạ vào mắt" } }
    },
    "6.1:2": {
      why: { en: "A mirror can be tilted any way, so an angle measured from its surface is awkward to compare. Scientists always use the **normal** instead: a line at 90° to the mirror where the ray hits. Measuring both angles from the same line makes them easy to compare, on a flat or a tilted mirror.",
             vi: "Gương có thể đặt nghiêng kiểu nào cũng được, nên góc đo từ mặt gương khó so sánh. Vì vậy nhà khoa học luôn dùng **pháp tuyến (normal)**: đường vuông góc 90° với gương tại điểm tia chạm. Đo cả hai góc từ cùng một đường giúp so sánh dễ, dù gương phẳng nằm ngang hay nghiêng." },
      trap: { en: "The angle of incidence is NOT the angle between the ray and the mirror. If the ray makes 70° with the mirror, the angle of incidence is 90° − 70° = 20°.",
              vi: "Góc tới KHÔNG phải góc giữa tia và mặt gương. Nếu tia tạo với gương góc 70° thì góc tới là 90° − 70° = 20°." },
      ask: { q: { en: "A ray travels exactly along the normal. What is its angle of incidence?", vi: "Một tia sáng đi đúng dọc theo pháp tuyến. Góc tới của nó bằng bao nhiêu?" },
             a: { en: "0°, because it makes no angle with the normal.", vi: "0°, vì nó không lệch chút nào so với pháp tuyến." } },
      anim: { kind: "gauge", min: 0, max: 90, unit: "°",
              stops: [{ icon: "⬇️", en: "Along the normal: 0°", vi: "Dọc pháp tuyến: 0°", at: 0 }, { icon: "↘️", en: "A slanting ray: 40°", vi: "Tia xiên: 40°", at: 40 }, { icon: "➡️", en: "Skimming the mirror: 90°", vi: "Sát mặt gương: 90°", at: 90 }],
              cap: { en: "Angles of a ray are measured from the normal, from 0° to 90°", vi: "Góc của tia sáng đo từ pháp tuyến, từ 0° đến 90°" } }
    },
    "6.1:3": {
      why: { en: "When light reflects from a smooth mirror, it leaves at the same angle as it arrived, on the other side of the normal – like a ball bouncing cleanly off a wall. This is the **law of reflection**: angle of reflection = angle of incidence. A ray diagram uses this law to show where the light goes.",
             vi: "Khi ánh sáng phản xạ trên gương nhẵn, nó rời đi với đúng góc như khi đến, ở phía bên kia pháp tuyến – giống quả bóng nảy gọn khỏi bức tường. Đó là **định luật phản xạ (law of reflection)**: góc phản xạ = góc tới. Sơ đồ tia dùng định luật này để chỉ ánh sáng đi đâu." },
      eg: { en: "Bounce a ball onto the floor at a slant: it leaves at the same slant on the other side. A ray behaves the same way at a mirror.",
            vi: "Ném xiên quả bóng xuống sàn: nó nảy lên với cùng độ nghiêng ở phía bên kia. Tia sáng ở gương cũng như vậy." },
      trap: { en: "The law does not say the reflected ray goes back the same way. It goes out on the OTHER side of the normal, at the same angle.",
              vi: "Định luật không nói tia phản xạ quay lại đúng đường cũ. Nó đi ra ở phía BÊN KIA pháp tuyến, với cùng một góc." },
      ask: { q: { en: "The angle of incidence is 35°. What is the angle of reflection?", vi: "Góc tới là 35°. Góc phản xạ bằng bao nhiêu?" },
             a: { en: "35°, because the angle of reflection always equals the angle of incidence.", vi: "35°, vì góc phản xạ luôn bằng góc tới." } },
      anim: { kind: "bars", unit: "°", bars: [{ icon: "↘️", en: "i (first ray)", vi: "i (tia 1)", value: 20 }, { icon: "↗️", en: "r (first ray)", vi: "r (tia 1)", value: 20 }, { icon: "↘️", en: "i (second ray)", vi: "i (tia 2)", value: 55 }, { icon: "↗️", en: "r (second ray)", vi: "r (tia 2)", value: 55 }],
              cap: { en: "Two example rays: each angle of reflection matches its angle of incidence", vi: "Hai tia ví dụ: mỗi góc phản xạ bằng đúng góc tới của nó" } }
    },
    "6.1:4": {
      why: { en: "The driver cannot see behind without turning round. Sunlight reflects off the cyclist towards the car mirror; this is the incident ray. The mirror is angled so that the reflected ray goes straight into the driver's eye. The driver sees the cyclist without looking backwards.",
             vi: "Người lái không nhìn thấy phía sau nếu không quay người lại. Ánh sáng Mặt Trời phản xạ từ người đi xe đạp tới gương xe: đó là tia tới. Gương được chỉnh nghiêng sao cho tia phản xạ đi thẳng vào mắt người lái. Người lái thấy người đi xe đạp mà không cần quay lại." },
      eg: { en: "On a motorbike in Hà Nội traffic, the riders check their side mirrors many times on every trip – that is the law of reflection at work.",
            vi: "Đi xe máy giữa phố Hà Nội, người lái nhìn gương chiếu hậu rất nhiều lần mỗi chuyến – đó là định luật phản xạ đang làm việc." },
      ask: { q: { en: "Why must a driver adjust the mirror before driving?", vi: "Vì sao người lái phải chỉnh gương trước khi chạy xe?" },
             a: { en: "The mirror's angle decides where the reflected ray goes; it must be tilted so light from behind reflects into the driver's eye.",
                  vi: "Góc đặt gương quyết định tia phản xạ đi đâu; phải chỉnh nghiêng sao cho ánh sáng từ phía sau phản xạ vào mắt người lái." } },
      anim: { kind: "chain", items: [{ icon: "☀️", en: "Sun", vi: "Mặt Trời" }, { icon: "🚲", en: "Cyclist", vi: "Người đi xe đạp" }, { icon: "🪞", en: "Car mirror", vi: "Gương xe" }, { icon: "👁️", en: "Driver's eye", vi: "Mắt người lái" }],
              token: "✨", arrows: [{ en: "lights", vi: "chiếu sáng" }, { en: "reflects to", vi: "phản xạ tới" }, { en: "reflects into", vi: "phản xạ vào" }],
              cap: { en: "Light from the cyclist reaches the driver by bouncing off the mirror", vi: "Ánh sáng từ người đi xe đạp tới người lái nhờ phản xạ trên gương" } }
    },
    "6.1:5": {
      why: { en: "A ray diagram is a scientific drawing, so it must be accurate. A ruler keeps the rays straight, as light really is. Arrows show which way the light travels. The normal is dashed because it is not light: it is only a guide line for measuring angles.",
             vi: "Sơ đồ tia là một hình vẽ khoa học nên phải chính xác. Thước kẻ giữ cho tia thẳng, đúng như ánh sáng thật. Mũi tên cho biết ánh sáng đi theo chiều nào. Pháp tuyến vẽ nét đứt vì nó không phải ánh sáng: nó chỉ là đường hỗ trợ để đo góc." },
      trap: { en: "A ray with no arrow is only half-drawn: without arrows nobody can tell the incident ray from the reflected ray.",
              vi: "Tia không có mũi tên mới vẽ được một nửa: thiếu mũi tên thì không ai phân biệt được tia tới với tia phản xạ." },
      ask: { q: { en: "Why do we use a set square or protractor to draw the normal?", vi: "Vì sao ta dùng ê ke hoặc thước đo góc để vẽ pháp tuyến?" },
             a: { en: "The normal must be exactly at 90° to the mirror; a set square or protractor makes that right angle accurate.",
                  vi: "Pháp tuyến phải vuông góc đúng 90° với gương; ê ke hoặc thước đo góc giúp vẽ góc vuông đó chính xác." } }
    },
    "6.1:6": {
      why: { en: "Once the normal is drawn, you measure the angle of incidence i from it with a protractor. Then you measure the same angle on the other side of the normal and draw the reflected ray. You are using the law of reflection as a rule for drawing: r is made equal to i.",
             vi: "Vẽ xong pháp tuyến, em dùng thước đo góc đo góc tới i từ đường đó. Rồi em đo một góc bằng thế ở phía bên kia pháp tuyến và vẽ tia phản xạ. Em đang dùng định luật phản xạ như một quy tắc để vẽ: cho r bằng i." },
      eg: { en: "If i = 25°, put the protractor's centre where the ray meets the mirror, count 25° from the normal on the other side, and draw the ray out.",
            vi: "Nếu i = 25°, đặt tâm thước đo góc tại điểm tia gặp gương, đếm 25° từ pháp tuyến ở phía bên kia rồi vẽ tia đi ra." },
      trap: { en: "Reading the wrong scale of the protractor is a common slip: 25° can be misread as 155°. Check that your angle looks small or large as it should.",
              vi: "Đọc nhầm thang của thước đo góc là lỗi hay gặp: 25° có thể bị đọc thành 155°. Kiểm tra xem góc trông nhỏ hay lớn có đúng không." }
    },
    "6.1:8": {
      why: { en: "Mirrors are placed wherever people need to see something that is behind them, around a corner or out of view. Other surfaces can reflect light too, and some reflect well enough to show an image. Looking for what such surfaces share helps you understand what makes a good reflector.",
             vi: "Gương được đặt ở bất cứ nơi nào người ta cần thấy những thứ ở phía sau, khuất sau góc hay ngoài tầm nhìn. Nhiều bề mặt khác cũng phản xạ ánh sáng, có cái đủ tốt để cho thấy ảnh. Tìm điểm chung của các bề mặt ấy giúp em hiểu điều gì làm nên một vật phản xạ tốt." },
      eg: { en: "A round convex mirror on a sharp bend of a mountain road lets drivers see cars coming the other way.",
            vi: "Chiếc gương cầu ở khúc cua gấp trên đường đèo giúp người lái thấy xe đi ngược chiều." },
      ask: { q: { en: "Why do dentists use a small mirror on a stick?", vi: "Vì sao nha sĩ dùng một chiếc gương nhỏ có cán?" },
             a: { en: "To see the backs of teeth, which they cannot see directly: light from the tooth reflects off the mirror into their eye.",
                  vi: "Để thấy mặt sau của răng mà nhìn thẳng không được: ánh sáng từ răng phản xạ qua gương vào mắt nha sĩ." } }
    },
    "6.1:9": {
      why: { en: "To test the law of reflection, you need to record where the rays go. The pencil marks hold the ray's path after the ray box is switched off. Measuring i and r for at least five different angles shows whether the pattern is always true, not just once. A dark room makes the thin ray easy to see.",
             vi: "Để kiểm tra định luật phản xạ, em cần ghi lại tia sáng đi đâu. Các dấu bút chì giữ lại đường đi của tia sau khi tắt hộp chiếu. Đo i và r với ít nhất năm góc khác nhau cho thấy quy luật có luôn đúng hay không, chứ không chỉ một lần. Phòng tối giúp thấy rõ tia sáng mảnh." },
      trap: { en: "If the ray does not hit the mirror exactly where the normal meets it, your angles will not match well. Line them up carefully before marking.",
              vi: "Nếu tia không chạm gương đúng chỗ pháp tuyến gặp gương, các góc đo sẽ lệch nhau. Hãy căn thật khớp trước khi đánh dấu." },
      ask: { q: { en: "Why use a fresh sheet of paper (or a new area) for each angle?", vi: "Vì sao mỗi góc lại dùng một tờ giấy mới (hoặc vùng giấy mới)?" },
             a: { en: "So the marks from different rays do not get mixed up, which would make the measurements wrong.",
                  vi: "Để các dấu của những tia khác nhau không lẫn vào nhau, làm phép đo bị sai." } }
    },

    // ───────────── 6.2 Refraction ─────────────
    "6.2:0": {
      why: { en: "We see things because light travels from them into our eyes. If that light changes direction on the way, our brain still assumes it came in a straight line. So things look moved, bent or stretched. Water in a glass refracts the light passing through it, which is why the view behind looks **distorted**.",
             vi: "Ta nhìn thấy vật vì ánh sáng từ vật đi vào mắt. Nếu trên đường đi ánh sáng đổi hướng, não ta vẫn coi như nó đi thẳng. Vì thế vật trông như bị dời chỗ, bị gãy hay bị kéo dài. Nước trong cốc khúc xạ ánh sáng đi qua nó, nên cảnh phía sau trông **bị méo (distorted)**." },
      eg: { en: "Look at the tiles at the bottom of a swimming pool: the lines seem to wobble when the water moves.",
            vi: "Nhìn những viên gạch dưới đáy bể bơi: các đường kẻ như uốn lượn mỗi khi mặt nước gợn sóng." },
      trap: { en: "The objects themselves do not change shape. Only the path of the light changes, so only how they look changes.",
              vi: "Bản thân vật không hề đổi hình dạng. Chỉ đường đi của ánh sáng thay đổi, nên chỉ cách vật trông có thay đổi." }
    },
    "6.2:1": {
      why: { en: "Any substance that light can travel through is a **medium**: it can be a gas like air, a liquid like water or a solid like glass. Refraction happens at the boundary where light leaves one medium and enters another. Inside one medium, light keeps going straight.",
             vi: "Chất nào ánh sáng truyền qua được đều là **môi trường (medium)**: có thể là chất khí như không khí, chất lỏng như nước hay chất rắn như thuỷ tinh. Khúc xạ xảy ra ở mặt phân cách, nơi ánh sáng rời môi trường này và đi vào môi trường khác. Trong cùng một môi trường, ánh sáng vẫn đi thẳng." },
      eg: { en: "Sunlight going through a fish tank crosses three media: air, glass, then water.",
            vi: "Ánh nắng đi qua bể cá đi qua ba môi trường: không khí, thuỷ tinh rồi nước." },
      ask: { q: { en: "Is the plural of 'medium' 'mediums'?", vi: "Số nhiều của «medium» có phải là «mediums» không?" },
             a: { en: "In science the plural is 'media': air, water and glass are three media.", vi: "Trong khoa học, số nhiều là «media»: không khí, nước và thuỷ tinh là ba môi trường." } }
    },
    "6.2:2": {
      why: { en: "Light is the fastest thing there is: 300 000 km every second in air. Water and glass are much denser than air, and light travels through them more slowly: 225 000 km/s in water and 200 000 km/s in glass. This change of speed is what causes refraction.",
             vi: "Ánh sáng là thứ nhanh nhất: 300 000 km mỗi giây trong không khí. Nước và thuỷ tinh đặc hơn không khí nhiều, và ánh sáng đi trong chúng chậm hơn: 225 000 km/s trong nước và 200 000 km/s trong thuỷ tinh. Chính sự thay đổi tốc độ này gây ra khúc xạ." },
      eg: { en: "Even in glass, light could go round the Earth (about 40 000 km) five times in one second.",
            vi: "Ngay trong thuỷ tinh, ánh sáng vẫn có thể đi vòng quanh Trái Đất (khoảng 40 000 km) năm lần trong một giây." },
      trap: { en: "Slower does not mean slow! Light in glass is still 200 000 km/s – it only seems slow compared with light in air.",
              vi: "Chậm hơn không có nghĩa là chậm! Ánh sáng trong thuỷ tinh vẫn đi 200 000 km/s – chỉ chậm khi so với trong không khí." },
      anim: { kind: "bars", unit: "km/s", bars: [{ icon: "💨", en: "Air", vi: "Không khí", value: 300000 }, { icon: "💧", en: "Water", vi: "Nước", value: 225000 }, { icon: "🔷", en: "Glass", vi: "Thuỷ tinh", value: 200000 }],
              cap: { en: "The book's speeds of light: fastest in air, slowest in glass", vi: "Tốc độ ánh sáng theo sách: nhanh nhất trong không khí, chậm nhất trong thuỷ tinh" } }
    },
    "6.2:3": {
      why: { en: "A beam of light has width. When it enters glass at a slant, one edge of the beam reaches the glass first and slows down, while the other edge is still in the air going fast. The fast side gets ahead of the slow side, so the whole beam swings round to a new direction – like a skater with one foot on grass.",
             vi: "Chùm sáng có bề rộng. Khi đi xiên vào thuỷ tinh, một mép chùm chạm thuỷ tinh trước và chậm lại, trong khi mép kia vẫn ở trong không khí, đi nhanh. Bên nhanh vượt lên trước bên chậm, nên cả chùm quay sang hướng mới – giống người trượt patin có một chân trên cỏ." },
      eg: { en: "Push a toy car with its front wheels running from a smooth floor onto a carpet at a slant: it swings round.",
            vi: "Đẩy xiên một chiếc ô tô đồ chơi từ sàn nhẵn lên thảm: bánh chạm thảm trước bị chậm lại, và xe quay hướng." },
      ask: { q: { en: "In the skate model, what stands for the slower medium?", vi: "Trong mô hình giày patin, cái gì tượng trưng cho môi trường chậm hơn?" },
             a: { en: "The grass: the skate on it slows down, like light entering glass or water.", vi: "Bãi cỏ: chiếc giày trên cỏ bị chậm lại, giống ánh sáng đi vào thuỷ tinh hay nước." } },
      anim: { kind: "chain", items: [{ icon: "🛼", en: "Skating on hard ground", vi: "Trượt trên nền cứng" }, { icon: "🌱", en: "One skate hits grass", vi: "Một chân chạm cỏ" }, { icon: "🐢", en: "That side slows", vi: "Bên đó chậm lại" }, { icon: "↪️", en: "You turn", vi: "Em đổi hướng" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "so", vi: "nên" }, { en: "so", vi: "nên" }],
              cap: { en: "One side slowing first makes the whole skater – or light ray – turn", vi: "Một bên chậm lại trước làm cả người – hay tia sáng – đổi hướng" } }
    },
    "6.2:4": {
      why: { en: "When light goes from air into glass or water, it slows down and bends **towards the normal**. So the refracted ray is closer to the normal than the incident ray: the angle of incidence is bigger than the **angle of refraction**. Both angles are measured from the normal, just like in reflection.",
             vi: "Khi đi từ không khí vào thuỷ tinh hay nước, ánh sáng chậm lại và lệch **lại gần pháp tuyến (towards the normal)**. Vì thế tia khúc xạ gần pháp tuyến hơn tia tới: góc tới lớn hơn **góc khúc xạ (angle of refraction)**. Cả hai góc đều đo từ pháp tuyến, giống như khi phản xạ." },
      trap: { en: "Bending towards the normal does not mean the ray goes along the normal. It only turns part of the way towards it.",
              vi: "Lệch lại gần pháp tuyến không có nghĩa là tia đi dọc pháp tuyến. Nó chỉ quay một phần về phía đó." },
      ask: { q: { en: "A ray enters water with an angle of incidence of 40°. Will the angle of refraction be bigger or smaller than 40°?", vi: "Một tia đi vào nước với góc tới 40°. Góc khúc xạ lớn hơn hay nhỏ hơn 40°?" },
             a: { en: "Smaller: light slows down entering water and bends towards the normal.", vi: "Nhỏ hơn: ánh sáng chậm lại khi vào nước và lệch lại gần pháp tuyến." } },
      anim: { kind: "chain", items: [{ icon: "💨", en: "Ray in air", vi: "Tia trong không khí" }, { icon: "🔷", en: "Enters glass", vi: "Vào thuỷ tinh" }, { icon: "🐢", en: "Slows down", vi: "Chậm lại" }, { icon: "↘️", en: "Bends to the normal", vi: "Lệch gần pháp tuyến" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "so it", vi: "nên" }, { en: "so it", vi: "nên" }],
              cap: { en: "Slower in glass: the ray bends towards the normal", vi: "Chậm hơn trong thuỷ tinh: tia lệch lại gần pháp tuyến" } }
    },
    "6.2:5": {
      why: { en: "Coming out of glass or water into air, light speeds up again. Now the change is the other way round, so the ray bends **away from the normal**. The angle of refraction is bigger than the angle of incidence. Light going into a block and out again bends one way, then back.",
             vi: "Đi từ thuỷ tinh hay nước ra không khí, ánh sáng lại nhanh lên. Lần này thay đổi theo chiều ngược lại, nên tia lệch **ra xa pháp tuyến (away from the normal)**. Góc khúc xạ lớn hơn góc tới. Ánh sáng đi vào một khối rồi ra lại sẽ lệch một chiều, rồi lệch trở lại." },
      eg: { en: "Light from a pebble in a stream leaves the water and bends away from the normal, so the pebble looks higher than it really is.",
            vi: "Ánh sáng từ hòn sỏi dưới suối ra khỏi mặt nước thì lệch ra xa pháp tuyến, nên hòn sỏi trông như nằm cao hơn thực tế." },
      trap: { en: "Do not learn 'light always bends towards the normal'. It depends on the direction: slowing down → towards; speeding up → away.",
              vi: "Đừng học thuộc «ánh sáng luôn lệch lại gần pháp tuyến». Còn tuỳ chiều đi: chậm lại → lại gần; nhanh lên → ra xa." },
      anim: { kind: "chain", items: [{ icon: "🔷", en: "Ray in glass", vi: "Tia trong thuỷ tinh" }, { icon: "💨", en: "Out into air", vi: "Ra không khí" }, { icon: "🚀", en: "Speeds up", vi: "Nhanh lên" }, { icon: "↗️", en: "Bends from the normal", vi: "Lệch xa pháp tuyến" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "so it", vi: "nên" }, { en: "so it", vi: "nên" }],
              cap: { en: "Faster in air: the ray bends away from the normal", vi: "Nhanh hơn trong không khí: tia lệch ra xa pháp tuyến" } }
    },
    "6.2:6": {
      why: { en: "Rain drops on a windscreen are all different shapes and sizes. Each one refracts light in its own direction, so light from the road arrives at your eyes scrambled. The wipers sweep the drops away and leave flat glass, which refracts all the light the same way, so the view is clear again.",
             vi: "Giọt mưa trên kính chắn gió có đủ hình dạng, kích thước. Mỗi giọt khúc xạ ánh sáng theo một hướng riêng, nên ánh sáng từ mặt đường tới mắt em bị xáo trộn. Cần gạt nước gạt các giọt đi, để lại tấm kính phẳng khúc xạ mọi tia theo cùng một cách, nên lại nhìn rõ." },
      eg: { en: "In a heavy afternoon storm in Sài Gòn, drivers turn the wipers to full speed to keep the glass clear of drops.",
            vi: "Trong cơn mưa chiều nặng hạt ở Sài Gòn, tài xế bật cần gạt nước hết tốc độ để kính không đọng giọt." },
      ask: { q: { en: "Why can you see clearly through a dry window, even though glass refracts light?", vi: "Kính cũng khúc xạ ánh sáng, vậy sao nhìn qua cửa kính khô vẫn rõ?" },
             a: { en: "A flat sheet of glass refracts all the light in the same way, so the picture is not scrambled.", vi: "Tấm kính phẳng khúc xạ mọi tia sáng theo cùng một cách, nên hình ảnh không bị xáo trộn." } }
    },
    "6.2:7": {
      why: { en: "A **lens** is glass (or plastic) shaped with curved faces. Because the surface is curved, rays hitting different parts meet the surface at different angles and bend by different amounts. The curve is designed so that the light is bent in a known way – for example, to bring rays together to make a sharp image.",
             vi: "**Thấu kính (lens)** là miếng thuỷ tinh (hay nhựa) có mặt cong. Vì mặt cong, các tia chạm những chỗ khác nhau gặp bề mặt dưới những góc khác nhau và bị lệch nhiều ít khác nhau. Độ cong được thiết kế để ánh sáng bị bẻ theo cách đã biết – ví dụ gom các tia lại để tạo ảnh rõ nét." },
      eg: { en: "Your phone camera, your grandparents' reading glasses and the lens inside your own eye all refract light to make a clear image.",
            vi: "Camera điện thoại, cặp kính đọc sách của ông bà và thấu kính bên trong mắt em đều khúc xạ ánh sáng để tạo ảnh rõ." },
      trap: { en: "A lens does not reflect light to work; it lets light pass through and bends it. Mirrors reflect, lenses refract.",
              vi: "Thấu kính không hoạt động nhờ phản xạ; nó cho ánh sáng đi qua và bẻ hướng. Gương phản xạ, thấu kính khúc xạ." }
    },
    "6.2:8": {
      why: { en: "Each of these tricks happens because light from an object under water changes direction as it leaves the water. Your eyes trace the light back in a straight line, so they 'see' the object in the wrong place. A ray diagram from the object, through the water surface, to the eye explains each trick.",
             vi: "Mỗi «ảo thuật» này xảy ra vì ánh sáng từ vật dưới nước đổi hướng khi ra khỏi mặt nước. Mắt em lần ngược theo đường thẳng, nên «thấy» vật ở sai chỗ. Một sơ đồ tia từ vật, qua mặt nước, tới mắt sẽ giải thích từng ảo thuật." },
      eg: { en: "Standing at the edge of a pond, people often reach for a fish and miss, because the fish is not quite where it appears to be.",
            vi: "Đứng ở bờ ao, người ta hay chụp hụt con cá, vì con cá không thật sự nằm ở chỗ nó trông như đang ở." },
      trap: { en: "The pencil does not really bend or break: the part under water only looks moved, because its light is refracted at the surface.",
              vi: "Bút chì không thật sự cong hay gãy: phần dưới nước chỉ trông như bị dời đi, vì ánh sáng từ nó bị khúc xạ ở mặt nước." }
    },
    "6.2:9": {
      why: { en: "You cannot photograph a ray easily, so you mark two points on each ray and join them with a ruler. This turns a moving beam into an accurate drawing. With normals drawn at both faces, you can measure what happens as light goes in and as it comes out, and repeat for many angles to look for a pattern.",
             vi: "Khó chụp lại một tia sáng, nên em đánh dấu hai điểm trên mỗi tia rồi nối bằng thước. Cách này biến chùm sáng thành một hình vẽ chính xác. Có pháp tuyến ở cả hai mặt, em đo được điều xảy ra khi ánh sáng đi vào và khi đi ra, rồi lặp lại với nhiều góc để tìm quy luật." },
      trap: { en: "Two marks close together give a poor line: a tiny error in a mark changes the angle a lot. Put the marks far apart, about 5 cm.",
              vi: "Hai dấu sát nhau cho đường kẻ kém chính xác: lệch một chút ở một dấu là góc sai nhiều. Hãy đặt hai dấu xa nhau, khoảng 5 cm." },
      ask: { q: { en: "Why is the outline of the block drawn before the ray box is switched on?", vi: "Vì sao phải vẽ viền khối thuỷ tinh trước khi bật hộp chiếu?" },
             a: { en: "After the block is lifted away, the outline shows exactly where the faces were, so the rays and normals can be drawn at the right places.",
                  vi: "Sau khi nhấc khối đi, viền vẽ cho biết chính xác vị trí các mặt, để vẽ tia và pháp tuyến đúng chỗ." } }
    },
    "6.2:11": {
      why: { en: "Sugar water and plain water are both clear, so why can you see one swirling into the other? Light travels at slightly different speeds in them, so it refracts at the boundary between them. That bending makes the edge of the sugar water visible as wavy lines – refraction shows a difference that your eyes could not see otherwise.",
             vi: "Nước đường và nước lã đều trong suốt, vậy sao vẫn thấy dòng này cuộn vào dòng kia? Ánh sáng đi trong chúng với tốc độ hơi khác nhau, nên bị khúc xạ ở chỗ hai chất gặp nhau. Sự lệch hướng đó làm mép dòng nước đường hiện ra thành những vệt gợn – khúc xạ làm lộ ra điều mắt không thấy được." },
      eg: { en: "Stir honey or syrup into a glass of water and watch the wavy streaks before it mixes in.",
            vi: "Khuấy mật ong hay nước đường vào cốc nước và quan sát những vệt gợn trước khi nó tan đều." },
      trap: { en: "Keep liquids well away from the ray box and its power supply: water and electricity together are dangerous.",
              vi: "Giữ chất lỏng thật xa hộp chiếu tia và nguồn điện: nước gặp điện là nguy hiểm." }
    },

    // ───────────── 6.3 Making rainbows ─────────────
    "6.3:0": {
      why: { en: "Before Newton, many people thought the glass itself added the colours. Newton's careful experiment let a thin beam of sunlight fall on a prism in a dark room, and the colours spread out on the far wall. He showed that the colours were already in the white light; the glass only separated them.",
             vi: "Trước Newton, nhiều người nghĩ chính thuỷ tinh đã «thêm» màu vào. Thí nghiệm cẩn thận của Newton cho một chùm ánh sáng Mặt Trời hẹp chiếu vào lăng kính trong phòng tối, và các màu trải ra trên tường. Ông chỉ ra rằng các màu đã có sẵn trong ánh sáng trắng; thuỷ tinh chỉ tách chúng ra." },
      eg: { en: "Sunlight through the edge of a glass of water or a cut-glass ornament can throw little rainbows onto a wall.",
            vi: "Ánh nắng đi qua mép cốc nước hay một món đồ thuỷ tinh có cạnh có thể hắt những cầu vồng nhỏ lên tường." },
      trap: { en: "The prism does not paint colours onto the light. White light is a mixture of colours; the prism only separates them.",
              vi: "Lăng kính không «tô màu» cho ánh sáng. Ánh sáng trắng là hỗn hợp các màu; lăng kính chỉ tách chúng ra." },
      anim: { kind: "chain", items: [{ icon: "☀️", en: "Sunlight", vi: "Ánh sáng Mặt Trời" }, { icon: "🕳️", en: "Small hole", vi: "Lỗ nhỏ" }, { icon: "🔺", en: "Triangular glass", vi: "Khối thuỷ tinh tam giác" }, { icon: "🌈", en: "Colours on a screen", vi: "Các màu trên màn" }],
              token: "✨", arrows: [{ en: "through a", vi: "qua" }, { en: "into", vi: "vào" }, { en: "splits into", vi: "tách thành" }],
              cap: { en: "Newton's set-up: a thin beam of sunlight splits into colours", vi: "Cách Newton bố trí: chùm nắng hẹp tách thành các màu" } }
    },
    "6.3:1": {
      why: { en: "The colours in white light are not seven separate blocks. Each colour shades into the next, like a smooth paint gradient. We give names to parts of the **spectrum** to talk about them, but there is no sharp line where red stops and orange starts.",
             vi: "Các màu trong ánh sáng trắng không phải bảy khối tách rời. Màu này chuyển dần sang màu kia, như một dải màu loang mượt. Ta đặt tên cho các phần của **quang phổ (spectrum)** để dễ nói, nhưng không có vạch rõ ràng chỗ đỏ kết thúc và cam bắt đầu." },
      eg: { en: "Look closely at a real rainbow: between the yellow and the green there is a yellow-green band you could not give a single name to.",
            vi: "Nhìn kĩ một cầu vồng thật: giữa vàng và lục có một dải vàng-lục mà em khó gọi bằng một tên duy nhất." },
      ask: { q: { en: "Why might two people disagree on exactly where 'blue' ends in a spectrum?", vi: "Vì sao hai người có thể không đồng ý chính xác chỗ «lam» kết thúc trong quang phổ?" },
             a: { en: "The colours blend gradually with no sharp edges, so the boundary is a matter of judgement.", vi: "Các màu chuyển dần, không có ranh giới rõ, nên chỗ phân chia tuỳ vào cảm nhận của mỗi người." } }
    },
    "6.3:2": {
      why: { en: "Scientists agree to use seven colour names so that everyone describes the spectrum the same way: red, orange, yellow, green, blue, indigo, violet. 'ROY G BIV' is an easy way to remember the order. The order never changes: red is always at one end and violet at the other.",
             vi: "Các nhà khoa học thống nhất dùng bảy tên màu để ai cũng mô tả quang phổ như nhau: đỏ, cam, vàng, lục, lam, chàm, tím. «ROY G BIV» giúp nhớ thứ tự dễ dàng. Thứ tự không bao giờ đổi: đỏ luôn ở một đầu và tím ở đầu kia." },
      eg: { en: "In Vietnamese, pupils often remember 'đỏ, cam, vàng, lục, lam, chàm, tím' like a little chant.",
            vi: "Học sinh Việt Nam thường nhớ «đỏ, cam, vàng, lục, lam, chàm, tím» như một câu vè." },
      trap: { en: "The seven names are a human choice, not seven separate lights. Newton himself may have first seen only five or six.",
              vi: "Bảy tên màu là lựa chọn của con người, không phải bảy ánh sáng tách rời. Chính Newton có lẽ lúc đầu chỉ thấy năm hoặc sáu màu." }
    },
    "6.3:3": {
      why: { en: "Every colour in white light is refracted when it enters glass, but not by exactly the same amount. Each colour bends through a slightly different angle, so the colours that were travelling together start to spread apart. Splitting light into colours like this is called **dispersion**.",
             vi: "Mọi màu trong ánh sáng trắng đều bị khúc xạ khi vào thuỷ tinh, nhưng không lệch đúng bằng nhau. Mỗi màu lệch một góc hơi khác, nên các màu vốn đi cùng nhau bắt đầu tách ra. Việc tách ánh sáng thành các màu như vậy gọi là **sự tán sắc (dispersion)**." },
      eg: { en: "Runners who start together but run at slightly different speeds spread out along the track – the colours spread out in the same way.",
            vi: "Các vận động viên xuất phát cùng lúc nhưng chạy nhanh chậm hơi khác nhau sẽ giãn ra trên đường chạy – các màu cũng giãn ra như thế." },
      trap: { en: "Dispersion is not a different thing from refraction: it is refraction that is slightly different for each colour.",
              vi: "Tán sắc không phải điều gì khác hẳn khúc xạ: đó chính là khúc xạ hơi khác nhau với mỗi màu." }
    },
    "6.3:4": {
      why: { en: "A **triangular** prism bends light twice, once as it enters and again as it leaves through a sloping face. The two bends add up, so the small differences between colours grow and the spectrum becomes easy to see. Violet light is refracted through the largest angle and red light through the smallest.",
             vi: "Lăng kính **hình tam giác (triangular)** bẻ ánh sáng hai lần: khi đi vào và khi đi ra qua một mặt nghiêng. Hai lần lệch cộng lại, nên khác biệt nhỏ giữa các màu lớn dần và quang phổ hiện rõ. Ánh sáng tím bị khúc xạ qua góc lớn nhất, đỏ qua góc nhỏ nhất." },
      trap: { en: "On a screen, the colour nearest the prism's original direction is red (bent least), not violet.",
              vi: "Trên màn, màu gần hướng ban đầu của tia nhất là đỏ (lệch ít nhất), không phải tím." },
      ask: { q: { en: "Which colour ends up furthest from the direction the white ray first travelled?", vi: "Màu nào nằm xa hướng ban đầu của tia trắng nhất?" },
             a: { en: "Violet, because it is refracted through the largest angle.", vi: "Tím, vì nó bị khúc xạ qua góc lớn nhất." } },
      anim: { kind: "chain", items: [{ icon: "⚪", en: "White light", vi: "Ánh sáng trắng" }, { icon: "🔺", en: "Prism", vi: "Lăng kính" }, { icon: "🔴", en: "Red: bent least", vi: "Đỏ: lệch ít nhất" }, { icon: "🟣", en: "Violet: bent most", vi: "Tím: lệch nhiều nhất" }],
              arrows: [{ en: "enters", vi: "đi vào" }, { en: "spreads to", vi: "tách ra" }, { en: "…through to", vi: "…cho tới" }],
              cap: { en: "In a prism the colours fan out: red bends least, violet most", vi: "Trong lăng kính các màu xoè ra: đỏ lệch ít nhất, tím nhiều nhất" } }
    },
    "6.3:5": {
      why: { en: "Each raindrop acts like a tiny prism. Sunlight enters the drop and refracts, reflects off the back of the drop, then refracts again as it comes out, and the colours separate. Because the light comes back out towards the side it entered, you only see a rainbow when the Sun is behind you and the rain is in front.",
             vi: "Mỗi giọt mưa như một lăng kính tí hon. Ánh sáng Mặt Trời vào giọt nước thì khúc xạ, phản xạ ở mặt sau giọt, rồi khúc xạ lần nữa khi đi ra, và các màu tách nhau. Vì ánh sáng quay ra về phía nó đã đi vào, em chỉ thấy cầu vồng khi Mặt Trời ở sau lưng và mưa ở trước mặt." },
      eg: { en: "Water the garden with a fine spray on a sunny afternoon, with your back to the Sun, and you can make your own rainbow.",
            vi: "Tưới vườn bằng vòi phun sương vào một buổi chiều nắng, quay lưng về phía Mặt Trời, em có thể tự tạo cầu vồng." },
      ask: { q: { en: "You see a rainbow in the morning. Is it in the eastern or the western sky?", vi: "Em thấy cầu vồng vào buổi sáng. Nó ở phía đông hay phía tây bầu trời?" },
             a: { en: "In the west: the morning Sun is in the east, behind you, so the rain and rainbow are in front of you, in the west.",
                  vi: "Phía tây: buổi sáng Mặt Trời ở phía đông, sau lưng em, nên mưa và cầu vồng ở trước mặt, phía tây." } },
      anim: { kind: "chain", items: [{ icon: "☀️", en: "Sun behind you", vi: "Mặt Trời sau lưng" }, { icon: "💧", en: "Refracts into drop", vi: "Khúc xạ vào giọt" }, { icon: "🔁", en: "Reflects inside", vi: "Phản xạ bên trong" }, { icon: "💧", en: "Refracts out", vi: "Khúc xạ ra ngoài" }, { icon: "🌈", en: "Colours reach eye", vi: "Các màu tới mắt" }],
              token: "✨", cap: { en: "Inside every raindrop: refract, reflect, refract – and the colours separate", vi: "Trong mỗi giọt mưa: khúc xạ, phản xạ, khúc xạ – và các màu tách ra" } }
    },
    "6.3:7": {
      why: { en: "A ray box and a prism make a small, controlled rainbow on a screen. Moving the screen lets you see how the colours spread as they travel. The light coming out of the prism is concentrated and very bright, so keeping your eyes at least about 1 m away protects them.",
             vi: "Hộp chiếu tia và lăng kính tạo một cầu vồng nhỏ, có kiểm soát trên màn. Dịch màn giúp em thấy các màu trải ra thế nào khi đi xa. Ánh sáng ra khỏi lăng kính tập trung và rất chói, nên giữ mắt cách ít nhất khoảng 1 m để bảo vệ mắt." },
      trap: { en: "Never look into the ray box or bring your eye close to the prism to 'see better' – bright light can harm your eyes.",
              vi: "Đừng bao giờ nhìn thẳng vào hộp chiếu hay ghé mắt sát lăng kính để «thấy rõ hơn» – ánh sáng chói có thể làm hại mắt." },
      ask: { q: { en: "Why is the experiment done in a room that is as dark as possible?", vi: "Vì sao thí nghiệm làm trong phòng càng tối càng tốt?" },
             a: { en: "Other light in the room would wash out the faint colours on the screen, making them hard to see.", vi: "Ánh sáng khác trong phòng sẽ làm nhạt các màu mờ trên màn, khó nhìn thấy." } },
      anim: { kind: "gauge", min: 0, max: 2, unit: "m",
              stops: [{ icon: "⚠️", en: "Too close: dazzling", vi: "Quá gần: rất chói", at: 0.3 }, { icon: "✅", en: "Safe: about 1 m", vi: "An toàn: khoảng 1 m", at: 1 }, { icon: "👁️", en: "Part 2: about 2 m", vi: "Phần 2: khoảng 2 m", at: 2 }],
              cap: { en: "How far your eyes should stay from the prism", vi: "Mắt em nên cách lăng kính bao xa" } }
    },
    "6.3:8": {
      why: { en: "Without a screen, the refracted rays go straight into your eye, so you see the colours themselves rather than a patch on paper. Moving sideways brings different colours into your eye one after another. Different people judge the blended colours differently, which is why counts of 5 to 7 colours are all common.",
             vi: "Không có màn, các tia khúc xạ đi thẳng vào mắt em, nên em thấy chính các màu chứ không phải một vệt trên giấy. Dịch sang hai bên làm từng màu lần lượt đi vào mắt. Mỗi người đánh giá các màu hoà lẫn khác nhau, vì thế đếm được 5 đến 7 màu đều là chuyện thường." },
      eg: { en: "This is like a real rainbow: you see it because the coloured light from the drops reaches your eye directly.",
            vi: "Điều này giống cầu vồng thật: em thấy nó vì ánh sáng màu từ các giọt nước đi thẳng vào mắt." },
      trap: { en: "Seeing fewer colours than a friend does not mean you did it wrong; the colours blend, so judgements differ.",
              vi: "Thấy ít màu hơn bạn không có nghĩa là em làm sai; các màu hoà vào nhau nên mỗi người đánh giá một khác." }
    },

    // ───────────── 6.4 Colours of light ─────────────
    "6.4:0": {
      why: { en: "Our eyes have three kinds of colour sensors, and red, green and blue light each excite mainly one kind. Mixing these three in different amounts can make the eye see almost any colour. That is why red, green and blue are the **primary colours** of light: no mix of other colours of light can make them.",
             vi: "Mắt ta có ba loại tế bào cảm nhận màu, và ánh sáng đỏ, lục, lam mỗi loại kích thích chủ yếu một loại. Pha ba màu này với lượng khác nhau có thể làm mắt thấy gần như mọi màu. Vì thế đỏ, lục, lam là **màu cơ bản (primary colours)** của ánh sáng: không pha màu ánh sáng nào khác ra chúng được." },
      trap: { en: "Paint and light mix differently. With paints you may have learned other primaries; for light they are red, green and blue.",
              vi: "Sơn và ánh sáng pha màu khác nhau. Với sơn em có thể đã học những màu cơ bản khác; với ánh sáng thì là đỏ, lục, lam." },
      ask: { q: { en: "Can you make red light by mixing two other colours of light?", vi: "Có thể tạo ánh sáng đỏ bằng cách trộn hai màu ánh sáng khác không?" },
             a: { en: "No. Red is a primary colour of light, so it cannot be made from other colours of light.", vi: "Không. Đỏ là màu cơ bản của ánh sáng, nên không tạo được từ các màu ánh sáng khác." } }
    },
    "6.4:1": {
      why: { en: "Adding light means putting more light together on the same spot, so the result is always brighter. Red and green together make yellow; red and blue make **magenta**; blue and green make **cyan**. All three together give white – the eye gets all three signals, just as from sunlight.",
             vi: "Cộng ánh sáng là chiếu thêm ánh sáng vào cùng một chỗ, nên kết quả luôn sáng hơn. Đỏ với lục cho vàng; đỏ với lam cho **đỏ cánh sen (magenta)**; lam với lục cho **lục lam (cyan)**. Cả ba cùng nhau cho trắng – mắt nhận đủ ba tín hiệu, giống như từ ánh sáng Mặt Trời." },
      eg: { en: "At a concert, red and green spotlights crossing on the stage make a yellow patch where they overlap.",
            vi: "Trong buổi hoà nhạc, đèn đỏ và đèn lục chiếu chéo trên sân khấu tạo một vùng vàng ở chỗ chồng lên nhau." },
      trap: { en: "Red + green paint makes a muddy brown, but red + green LIGHT makes yellow. Do not mix up the two rules.",
              vi: "Sơn đỏ + sơn lục cho màu nâu đục, nhưng ÁNH SÁNG đỏ + lục cho vàng. Đừng lẫn hai quy tắc." },
      anim: { kind: "react", in: [{ icon: "🔴", en: "Red light", vi: "Ánh sáng đỏ" }, { icon: "🟢", en: "Green light", vi: "Ánh sáng lục" }], out: [{ icon: "🟡", en: "Yellow light", vi: "Ánh sáng vàng" }],
              arrow: { en: "added", vi: "cộng lại" }, cap: { en: "Two primary colours of light added together make yellow", vi: "Cộng hai màu cơ bản của ánh sáng ra màu vàng" } }
    },
    "6.4:2": {
      why: { en: "A screen is covered in tiny red, green and blue lights, too small to see one by one from normal distance. Each point of the picture turns its three lights up or down. Your eye blends them, so a bright red plus a dimmer green looks orange. Changing the three brightnesses gives a huge range of colours.",
             vi: "Màn hình phủ đầy những nguồn sáng đỏ, lục, lam tí hon, quá nhỏ để nhìn riêng từng cái ở khoảng cách bình thường. Mỗi điểm ảnh tăng hay giảm độ sáng ba nguồn đó. Mắt em hoà chúng lại, nên đỏ sáng cộng lục mờ hơn trông thành cam. Thay đổi độ sáng ba màu cho rất nhiều màu." },
      eg: { en: "Put a drop of water on a phone screen showing white: the drop acts like a lens and you may see the separate red, green and blue dots.",
            vi: "Nhỏ một giọt nước lên màn hình điện thoại đang hiện màu trắng: giọt nước như thấu kính và em có thể thấy các chấm đỏ, lục, lam riêng rẽ." },
      ask: { q: { en: "A screen shows yellow. Which of its tiny lights are on?", vi: "Màn hình đang hiện màu vàng. Những nguồn sáng tí hon nào đang bật?" },
             a: { en: "The red and green ones; the blue ones are off.", vi: "Đỏ và lục; các nguồn lam tắt." } }
    },
    "6.4:3": {
      why: { en: "A **coloured filter** is a clear piece of coloured glass or plastic. It **transmits** light of its own colour and **absorbs** the other colours, turning their energy into a tiny bit of heat. So a filter can only take colours away from light; it can never add a colour that was not there.",
             vi: "**Tấm lọc màu (coloured filter)** là miếng thuỷ tinh hay nhựa màu trong suốt. Nó **truyền qua (transmit)** ánh sáng cùng màu với nó và **hấp thụ (absorb)** các màu khác, biến năng lượng của chúng thành một chút nhiệt. Vì vậy tấm lọc chỉ bớt màu khỏi ánh sáng; không bao giờ thêm vào một màu vốn không có." },
      eg: { en: "Coloured cellophane on a torch, or the red plastic cover on a car's back light, works as a filter.",
            vi: "Giấy bóng kính màu bọc đèn pin, hay nắp nhựa đỏ ở đèn hậu ô tô, đều hoạt động như tấm lọc." },
      trap: { en: "A red filter does not 'turn' white light red. It removes all the other colours, and the red that was already there gets through.",
              vi: "Tấm lọc đỏ không «biến» ánh sáng trắng thành đỏ. Nó bỏ đi mọi màu khác, và màu đỏ vốn có sẵn thì đi qua." },
      anim: { kind: "chain", items: [{ icon: "⚪", en: "White light", vi: "Ánh sáng trắng" }, { icon: "🟥", en: "Red filter", vi: "Tấm lọc đỏ" }, { icon: "🔴", en: "Only red gets through", vi: "Chỉ đỏ đi qua" }],
              arrows: [{ en: "hits", vi: "chiếu vào" }, { en: "transmits", vi: "truyền qua" }],
              cap: { en: "The filter absorbs six colours and transmits only its own", vi: "Tấm lọc hấp thụ sáu màu, chỉ truyền màu của nó" } }
    },
    "6.4:4": {
      why: { en: "Traffic lights could use three coloured lamps, but it is simpler to use three identical white lamps behind red, yellow and green filters. Each filter subtracts six colours from the white light and lets one through. This taking away of colours is called **subtraction**.",
             vi: "Đèn giao thông có thể dùng ba bóng màu, nhưng đơn giản hơn là dùng ba bóng trắng giống nhau sau các tấm lọc đỏ, vàng, lục. Mỗi tấm lọc trừ đi sáu màu khỏi ánh sáng trắng và cho một màu đi qua. Việc bớt màu như vậy gọi là **sự trừ màu (subtraction)**." },
      eg: { en: "If you look closely at an old traffic light, you may see a plain bright lamp glowing behind the coloured lens.",
            vi: "Nhìn kĩ một cột đèn giao thông kiểu cũ, em có thể thấy một bóng đèn sáng trắng phía sau tấm kính màu." },
      ask: { q: { en: "Why can the factory make all three lamps of a traffic light the same?", vi: "Vì sao nhà máy có thể làm ba bóng đèn giao thông giống hệt nhau?" },
             a: { en: "The colour comes from the filter in front, not from the lamp; each white lamp contains all the colours.", vi: "Màu đến từ tấm lọc phía trước chứ không phải từ bóng; bóng trắng nào cũng có đủ các màu." } }
    },
    "6.4:5": {
      why: { en: "A stage light is a powerful white lamp in a dark case with a coloured filter in front. Changing the filter changes the colour on stage without changing the lamp. Photographers do the same with filters over the lens, removing some colours to change the mood of a picture.",
             vi: "Đèn sân khấu là một bóng trắng rất sáng trong vỏ tối màu, có tấm lọc màu phía trước. Thay tấm lọc là đổi màu trên sân khấu mà không cần đổi bóng. Nhiếp ảnh gia cũng làm vậy với tấm lọc trước ống kính, bỏ bớt một số màu để đổi «không khí» của bức ảnh." },
      eg: { en: "At a school performance, the same lights can make a blue 'night' scene and then a warm 'sunset' scene just by changing filters.",
            vi: "Ở buổi văn nghệ của trường, cùng những chiếc đèn có thể tạo cảnh «đêm» màu lam rồi cảnh «hoàng hôn» ấm áp chỉ bằng cách đổi tấm lọc." },
      trap: { en: "A filter makes the light dimmer as well as coloured: the absorbed colours are lost, so less light comes out.",
              vi: "Tấm lọc làm ánh sáng vừa có màu vừa mờ đi: các màu bị hấp thụ mất đi, nên ít ánh sáng đi ra hơn." }
    },
    "6.4:6": {
      why: { en: "Filters can be used one after another. White light through a green filter leaves only green light. A red filter absorbs every colour except red – including green – so the green light is stopped. With nothing left to transmit, no light comes through at all.",
             vi: "Có thể dùng các tấm lọc nối tiếp nhau. Ánh sáng trắng qua tấm lọc lục chỉ còn ánh sáng lục. Tấm lọc đỏ hấp thụ mọi màu trừ đỏ – kể cả lục – nên ánh sáng lục bị chặn lại. Không còn gì để truyền qua, nên không có ánh sáng nào đi ra." },
      eg: { en: "Hold red and green cellophane together in front of a torch: the spot on the wall goes dark.",
            vi: "Chập giấy bóng kính đỏ và lục trước đèn pin: vệt sáng trên tường tối hẳn." },
      ask: { q: { en: "White light passes through a blue filter and then another blue filter. What comes out?", vi: "Ánh sáng trắng đi qua tấm lọc lam rồi một tấm lọc lam nữa. Cái gì đi ra?" },
             a: { en: "Blue light: the first filter leaves blue, and the second blue filter transmits blue.", vi: "Ánh sáng lam: tấm lọc thứ nhất để lại lam, và tấm lọc lam thứ hai truyền qua lam." } },
      anim: { kind: "chain", items: [{ icon: "⚪", en: "White light", vi: "Ánh sáng trắng" }, { icon: "🟩", en: "Green filter", vi: "Tấm lọc lục" }, { icon: "🟢", en: "Green light only", vi: "Chỉ còn lục" }, { icon: "🟥", en: "Red filter", vi: "Tấm lọc đỏ" }, { icon: "⚫", en: "No light at all", vi: "Không còn ánh sáng" }],
              arrows: [{ en: "hits", vi: "chiếu vào" }, { en: "leaves", vi: "còn lại" }, { en: "hits", vi: "chiếu vào" }, { en: "absorbs it", vi: "hấp thụ hết" }],
              cap: { en: "Subtracting colours down to nothing", vi: "Trừ màu đến khi không còn gì" } }
    },
    "6.4:7": {
      why: { en: "Most things around us are **non-luminous**: they give out no light of their own. We see them because light from a source hits them and some of it reflects into our eyes. The colour we see is the colour that is reflected. The other colours are absorbed by the surface.",
             vi: "Hầu hết đồ vật quanh ta **không tự phát sáng (non-luminous)**: chúng không tự phát ra ánh sáng. Ta thấy chúng vì ánh sáng từ một nguồn chiếu tới và một phần phản xạ vào mắt ta. Màu ta thấy là màu được phản xạ. Các màu khác bị bề mặt hấp thụ." },
      eg: { en: "A banana looks yellow because its skin reflects yellow light; a black school bag absorbs nearly all the light, so it looks black.",
            vi: "Quả chuối trông vàng vì vỏ phản xạ ánh sáng vàng; chiếc cặp sách đen hấp thụ gần hết ánh sáng nên trông đen." },
      trap: { en: "The yellow flower does not make yellow light. The yellow was already in the white light; the flower just reflects that part.",
              vi: "Bông hoa vàng không tự tạo ra ánh sáng vàng. Màu vàng có sẵn trong ánh sáng trắng; bông hoa chỉ phản xạ phần đó." },
      anim: { kind: "sort", bins: [{ icon: "⚪", en: "Reflects all", vi: "Phản xạ tất cả" }, { icon: "🎨", en: "Reflects one colour", vi: "Phản xạ một màu" }, { icon: "⚫", en: "Absorbs all", vi: "Hấp thụ tất cả" }],
              items: [{ icon: "📄", en: "White paper", vi: "Giấy trắng", bin: 0 }, { icon: "🌼", en: "Yellow flower", vi: "Hoa vàng", bin: 1 }, { icon: "🍃", en: "Green leaf", vi: "Lá xanh", bin: 1 }, { icon: "🎒", en: "Black bag", vi: "Cặp đen", bin: 2 }, { icon: "☁️", en: "White cloud", vi: "Mây trắng", bin: 0 }],
              cap: { en: "In white light: which colours each object reflects", vi: "Trong ánh sáng trắng: mỗi vật phản xạ những màu nào" } }
    },
    "6.4:8": {
      why: { en: "An object can only reflect colours that actually reach it. A red box reflects red light. In white light there is red to reflect, so it looks red. In blue light there is no red at all, and the blue is absorbed – nothing reflects, so the box looks black.",
             vi: "Một vật chỉ phản xạ được những màu thật sự chiếu tới nó. Hộp đỏ phản xạ ánh sáng đỏ. Trong ánh sáng trắng có đỏ để phản xạ, nên hộp trông đỏ. Trong ánh sáng lam không có chút đỏ nào, còn lam thì bị hấp thụ – không gì phản xạ, nên hộp trông đen." },
      eg: { en: "Under the orange street lights at night, the colours of motorbikes and clothes look strange and dull.",
            vi: "Dưới ánh đèn đường màu cam ban đêm, màu áo quần và xe máy trông lạ và xỉn hẳn đi." },
      trap: { en: "A black-looking object is not always black. It may only be black in that light, because its own colour is missing from the light.",
              vi: "Vật trông đen chưa chắc là vật đen. Có thể nó chỉ đen dưới ánh sáng đó, vì màu của nó không có trong ánh sáng chiếu tới." },
      ask: { q: { en: "A red box is lit with red light. What colour does it look?", vi: "Một hộp đỏ được chiếu bằng ánh sáng đỏ. Nó trông màu gì?" },
             a: { en: "Red: the light contains red, and the box reflects red.", vi: "Đỏ: ánh sáng có màu đỏ, và hộp phản xạ màu đỏ." } },
      anim: { kind: "sort", bins: [{ icon: "🟥", en: "Red box looks red", vi: "Hộp đỏ trông đỏ" }, { icon: "⬛", en: "Red box looks black", vi: "Hộp đỏ trông đen" }],
              items: [{ icon: "⚪", en: "White light", vi: "Ánh sáng trắng", bin: 0 }, { icon: "🔴", en: "Red light", vi: "Ánh sáng đỏ", bin: 0 }, { icon: "🔵", en: "Blue light", vi: "Ánh sáng lam", bin: 1 }, { icon: "🟢", en: "Green light", vi: "Ánh sáng lục", bin: 1 }],
              cap: { en: "The same red box in four kinds of light", vi: "Cùng một hộp đỏ dưới bốn loại ánh sáng" } }
    },
    "6.4:10": {
      why: { en: "Computer colour tools use the same idea as a screen: every colour is a mix of red (R), green (G) and blue (B), each set from zero to full. All three at zero is black – no light at all. All three at full is white. Moving the sliders lets you test colour addition for yourself.",
             vi: "Công cụ màu trên máy tính dùng đúng ý tưởng của màn hình: mỗi màu là hỗn hợp đỏ (R), lục (G), lam (B), mỗi màu chỉnh từ 0 đến tối đa. Cả ba bằng 0 là đen – không có ánh sáng. Cả ba tối đa là trắng. Kéo các thanh trượt giúp em tự kiểm tra phép cộng màu." },
      eg: { en: "In a slide program, choose 'More colours', set R and B to full and G to 0, and see what appears.",
            vi: "Trong phần mềm trình chiếu, chọn «More colours», đặt R và B tối đa, G bằng 0, rồi xem màu gì hiện ra." },
      ask: { q: { en: "What RGB setting gives cyan?", vi: "Đặt RGB thế nào thì ra màu lục lam?" },
             a: { en: "R = 0, with G and B both at full, because cyan is green + blue light.", vi: "R = 0, còn G và B đều tối đa, vì lục lam là ánh sáng lục + lam." } }
    },
    "6.4:11": {
      why: { en: "Coloured light changes how coloured paper and ink look, so words can become hard to read or seem to change colour. Predicting first and then checking shows whether you really understand which colours are reflected and which are absorbed.",
             vi: "Ánh sáng màu làm thay đổi cách giấy màu và mực màu hiện ra, nên chữ có thể khó đọc hoặc như đổi màu. Dự đoán trước rồi kiểm tra cho thấy em có thật sự hiểu màu nào được phản xạ, màu nào bị hấp thụ hay không." },
      eg: { en: "In a photo lab or a theatre lit by red light, red writing on white paper almost disappears.",
            vi: "Trong phòng tối tráng ảnh hay nhà hát chiếu đèn đỏ, chữ đỏ trên giấy trắng gần như biến mất." },
      trap: { en: "Someone from another group must do the guessing: if you already know the colours, your 'prediction' tests nothing.",
              vi: "Phải nhờ người nhóm khác đoán: nếu em đã biết sẵn các màu thì «dự đoán» của em chẳng kiểm tra được gì." }
    },

    // ───────────── 6.5 Galaxies ─────────────
    "6.5:0": {
      why: { en: "Our galaxy is a vast flat disc of stars, and we live inside it. When we look along the disc, we see the light of so many distant stars that they blur into a pale, milky band. That is where the name Milky Way comes from, and 'galaxy' itself comes from the Greek word for milk.",
             vi: "Thiên hà của ta là một đĩa sao khổng lồ, dẹt, và ta sống bên trong nó. Khi nhìn dọc theo đĩa, ta thấy ánh sáng của rất nhiều ngôi sao ở xa nhoè vào nhau thành một dải trắng sữa. Tên Ngân Hà (Milky Way – «đường sữa») xuất phát từ đó, và chính chữ «galaxy» cũng từ chữ Hy Lạp nghĩa là sữa." },
      eg: { en: "Far from city lights, for example on a clear night in the mountains of Hà Giang, the Milky Way is easy to see.",
            vi: "Xa ánh đèn thành phố, ví dụ một đêm trời quang trên núi Hà Giang, có thể thấy rõ Ngân Hà." },
      trap: { en: "The milky band is not a cloud in our air. It is the light of countless stars very far away.",
              vi: "Dải trắng sữa không phải đám mây trong bầu khí quyển. Đó là ánh sáng của vô số ngôi sao ở rất xa." }
    },
    "6.5:1": {
      why: { en: "From far outside, the Milky Way would look like a spiral with arms winding round a bright centre. We are inside one of the arms, so we cannot see the spiral shape directly. Looking along our arm, we see a band of stars across the sky – and nearly all the stars we see at night belong to our galaxy.",
             vi: "Nhìn từ rất xa bên ngoài, Ngân Hà trông như một hình xoắn ốc với các cánh tay cuộn quanh một tâm sáng. Ta ở bên trong một cánh tay, nên không thấy trực tiếp hình xoắn ốc. Nhìn dọc cánh tay đó, ta thấy một dải sao ngang trời – và hầu hết sao ta thấy ban đêm đều thuộc thiên hà của ta." },
      eg: { en: "From inside a forest you cannot see the forest's shape, only trees around you – it is the same for us inside the Milky Way.",
            vi: "Đứng trong rừng em không thấy hình dạng cả khu rừng, chỉ thấy cây quanh mình – ta ở trong Ngân Hà cũng vậy." },
      ask: { q: { en: "How do we know the Milky Way's shape if no one has seen it from outside?", vi: "Chưa ai nhìn Ngân Hà từ bên ngoài, vậy sao ta biết hình dạng của nó?" },
             a: { en: "Scientists map where the stars are from inside and compare with spiral galaxies seen far away.", vi: "Các nhà khoa học lập bản đồ vị trí các sao từ bên trong và so sánh với các thiên hà xoắn ốc thấy ở xa." } }
    },
    "6.5:2": {
      why: { en: "The Milky Way is only one galaxy among a great many. The **Universe** is the word for all of space and everything in it: every galaxy, star, planet and speck of dust. So the order from small to large goes planet, solar system, galaxy, Universe.",
             vi: "Ngân Hà chỉ là một thiên hà giữa rất rất nhiều thiên hà. **Vũ trụ (Universe)** là từ chỉ toàn bộ không gian và mọi thứ trong đó: mọi thiên hà, ngôi sao, hành tinh và hạt bụi. Vì vậy thứ tự từ nhỏ đến lớn là hành tinh, hệ mặt trời, thiên hà, Vũ trụ." },
      trap: { en: "'Galaxy' and 'Universe' are not the same. Our galaxy is a tiny part of the Universe.",
              vi: "«Thiên hà» và «Vũ trụ» không giống nhau. Thiên hà của ta chỉ là một phần rất nhỏ của Vũ trụ." },
      ask: { q: { en: "Is the Sun in the Milky Way, in the Universe, or both?", vi: "Mặt Trời ở trong Ngân Hà, trong Vũ trụ, hay cả hai?" },
             a: { en: "Both: the Sun is in the Milky Way, and the Milky Way is in the Universe.", vi: "Cả hai: Mặt Trời ở trong Ngân Hà, và Ngân Hà ở trong Vũ trụ." } },
      anim: { kind: "zoom", levels: [{ icon: "🌍", en: "Earth", vi: "Trái Đất" }, { icon: "☀️", en: "Solar System", vi: "Hệ Mặt Trời" }, { icon: "🌌", en: "Milky Way", vi: "Ngân Hà" }, { icon: "🌐", en: "Universe", vi: "Vũ trụ" }],
              cap: { en: "Our home, from the Earth out to the whole Universe", vi: "Ngôi nhà của ta, từ Trái Đất ra tới cả Vũ trụ" } }
    },
    "6.5:3": {
      why: { en: "Sorting galaxies by shape helps astronomers compare them. A spiral has arms winding round a centre. An elliptical galaxy is an oval shape without arms. An irregular galaxy has no clear shape at all. Even our nearest known neighbour galaxy can be put into one of these groups.",
             vi: "Xếp thiên hà theo hình dạng giúp các nhà thiên văn so sánh chúng. Thiên hà xoắn ốc có cánh tay cuộn quanh tâm. Thiên hà elip có dạng bầu dục, không có cánh tay. Thiên hà không đều không có hình dạng rõ ràng. Ngay cả thiên hà láng giềng gần nhất đã biết cũng được xếp vào một trong các nhóm này." },
      eg: { en: "It is like sorting clouds by shape: puffy, flat sheets or wispy – a simple way to name what you see.",
            vi: "Giống như phân loại mây theo hình dạng: mây bông, mây tầng hay mây sợi – một cách đơn giản để gọi tên điều em thấy." },
      ask: { q: { en: "A galaxy photo shows a smooth oval of stars with no arms. Which type is it?", vi: "Ảnh một thiên hà cho thấy một đám sao hình bầu dục mịn, không có cánh tay. Đó là loại nào?" },
             a: { en: "An elliptical galaxy.", vi: "Thiên hà elip." } }
    },
    "6.5:4": {
      why: { en: "A galaxy is not just stars. Between the stars there is gas and fine **stellar dust**, and many stars have their own solar systems of planets. Gravity pulls all of this matter together, which is what keeps a galaxy in one piece. Space dust is very thin: about one grain in a million cubic metres near the Earth.",
             vi: "Thiên hà không chỉ có sao. Giữa các sao có khí và **bụi sao (stellar dust)** mịn, và nhiều ngôi sao có hệ hành tinh riêng. Lực hấp dẫn kéo tất cả lại với nhau, giữ cho thiên hà thành một khối. Bụi vũ trụ rất loãng: gần Trái Đất chỉ khoảng một hạt trong một triệu mét khối." },
      eg: { en: "A classroom is about 200 m³, so you would need a space as big as about 5000 classrooms to find one grain of that space dust.",
            vi: "Một phòng học khoảng 200 m³, nên cần không gian rộng cỡ 5000 phòng học mới có một hạt bụi vũ trụ như thế." },
      trap: { en: "'Stellar dust' does not mean dust on stars. It is dust spread out in the space between them.",
              vi: "«Bụi sao» không phải bụi bám trên các ngôi sao. Đó là bụi rải rác trong không gian giữa các sao." }
    },
    "6.5:5": {
      why: { en: "Gravity grows with mass. A galaxy contains so much matter – the Milky Way about 1 500 000 000 000 times the mass of the Sun – that its gravity is strong enough to hold everything together across an enormous distance. Even light, the fastest thing there is, would need more than 100 000 years to cross it.",
             vi: "Lực hấp dẫn càng lớn khi khối lượng càng lớn. Thiên hà chứa rất nhiều vật chất – Ngân Hà nặng khoảng 1 500 000 000 000 lần Mặt Trời – nên lực hấp dẫn đủ mạnh để giữ mọi thứ lại trên một khoảng cách khổng lồ. Ngay cả ánh sáng, thứ nhanh nhất, cũng cần hơn 100 000 năm để đi ngang qua nó." },
      eg: { en: "At the speed of light you could go round the Earth (about 40 000 km) more than 7 times in one second – yet crossing the Milky Way would still take over 100 000 years.",
            vi: "Với tốc độ ánh sáng, em đi vòng quanh Trái Đất (khoảng 40 000 km) hơn 7 lần trong một giây – vậy mà đi ngang Ngân Hà vẫn mất hơn 100 000 năm." },
      ask: { q: { en: "Why does a galaxy have such strong gravity?", vi: "Vì sao thiên hà có lực hấp dẫn mạnh như vậy?" },
             a: { en: "Because it has a huge mass, and stronger gravity comes with greater mass.", vi: "Vì nó có khối lượng rất lớn, mà khối lượng càng lớn thì lực hấp dẫn càng mạnh." } }
    },
    "6.5:6": {
      why: { en: "Nobody can count every galaxy. Scientists count the galaxies in one small patch of sky, then multiply by how many such patches would fill the whole Universe. That gives about 100 000 000 000 galaxies. The answer is only as good as the patch: it may be fuller or emptier than average, and the total volume is not known exactly.",
             vi: "Không ai đếm hết được mọi thiên hà. Các nhà khoa học đếm thiên hà trong một mảnh trời nhỏ, rồi nhân với số mảnh như thế cần để phủ kín Vũ trụ. Kết quả là khoảng 100 000 000 000 thiên hà. Kết quả chỉ tốt bằng mảnh đã chọn: nó có thể dày hay thưa hơn mức trung bình, và tổng thể tích chưa biết chính xác." },
      eg: { en: "To guess the number of people at a crowded festival, organisers count one small square of the crowd and multiply.",
            vi: "Để đoán số người dự một lễ hội đông đúc, ban tổ chức đếm một ô nhỏ trong đám đông rồi nhân lên." },
      trap: { en: "An estimate is not a guess out of nowhere. It is a calculation from a real count, but it can still be off.",
              vi: "Ước tính không phải đoán bừa. Đó là phép tính từ một lần đếm thật, nhưng vẫn có thể sai lệch." },
      anim: { kind: "chain", items: [{ icon: "🔭", en: "Count one region", vi: "Đếm một vùng" }, { icon: "✖️", en: "Multiply up", vi: "Nhân lên" }, { icon: "🌐", en: "About 100 000 000 000", vi: "Khoảng 100 000 000 000" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "gives", vi: "cho" }],
              cap: { en: "Estimating the number of galaxies in the Universe", vi: "Ước tính số thiên hà trong Vũ trụ" } }
    },
    "6.5:7": {
      why: { en: "A jar of sand has far too many grains to count, just as a galaxy has too many stars. Counting a small sample carefully, then measuring how much sand there is in total, lets you scale up to the whole jar. The class works together, as scientists do, to make the sample bigger and the count more reliable.",
             vi: "Một bình cát có quá nhiều hạt để đếm, giống như thiên hà có quá nhiều sao. Đếm thật cẩn thận một mẫu nhỏ, rồi đo tổng lượng cát, giúp em nhân lên cho cả bình. Cả lớp cùng làm, như các nhà khoa học hợp tác, để mẫu lớn hơn và kết quả đếm đáng tin hơn." },
      eg: { en: "Rice farmers can estimate a sack of rice grains the same way: count the grains in one spoonful and weigh the sack.",
            vi: "Người trồng lúa có thể ước tính số hạt gạo trong bao theo cách y hệt: đếm số hạt trong một thìa rồi cân cả bao." },
      trap: { en: "Losing grains while moving them, or counting some twice, makes the estimate wrong. Work over white paper and be careful.",
              vi: "Làm rơi hạt khi chuyển, hay đếm trùng, làm ước tính bị sai. Hãy làm trên giấy trắng và thật cẩn thận." }
    },
    "6.5:8": {
      why: { en: "If the sand in the big jar is, say, 50 times heavier than the sample, it should hold about 50 times as many grains. That is all the formula says: grains ≈ G × L ÷ S. L ÷ S tells you how many 'samples' fit in the jar, and G is the number of grains in each.",
             vi: "Nếu cát trong bình lớn nặng gấp, chẳng hạn, 50 lần mẫu thì nó có khoảng 50 lần số hạt. Công thức chỉ nói vậy: số hạt ≈ G × L ÷ S. L ÷ S cho biết bình chứa bao nhiêu «mẫu», còn G là số hạt trong mỗi mẫu." },
      eg: { en: "A sample of 50 grains has a mass of 0.2 g and the jar holds 10 g: 10 ÷ 0.2 = 50 samples, so about 50 × 50 = 2500 grains.",
            vi: "Mẫu 50 hạt nặng 0.2 g và bình chứa 10 g: 10 ÷ 0.2 = 50 mẫu, nên khoảng 50 × 50 = 2500 hạt." },
      trap: { en: "S and L must be the same kind of measurement in the same unit – both masses in grams, or both volumes in cm³.",
              vi: "S và L phải cùng loại phép đo và cùng đơn vị – cùng là khối lượng tính bằng gam, hoặc cùng là thể tích tính bằng cm³." },
      anim: { kind: "chain", items: [{ icon: "🔢", en: "Count G grains", vi: "Đếm G hạt" }, { icon: "⚖️", en: "Measure sample S", vi: "Đo mẫu S" }, { icon: "🏺", en: "Measure all sand L", vi: "Đo cả bình L" }, { icon: "🧮", en: "Grains ≈ G × L ÷ S", vi: "Số hạt ≈ G × L ÷ S" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "then", vi: "rồi" }, { en: "so", vi: "nên" }],
              cap: { en: "Three measurements give one big estimate", vi: "Ba phép đo cho một ước tính lớn" } }
    },

    // ───────────── 6.6 Rocks in space ─────────────
    "6.6:0": {
      why: { en: "When the Solar System formed, rock and dust clumped together to make planets. Not all of it ended up in a planet. **Asteroids** are rocky pieces left over from that time, still orbiting the Sun. They come in a huge range of sizes, from a rock you could stand next to up to nearly 1000 km across.",
             vi: "Khi Hệ Mặt Trời hình thành, đá và bụi kết lại thành các hành tinh. Không phải tất cả đều trở thành hành tinh. **Tiểu hành tinh (asteroids)** là những mảnh đá còn sót lại từ thời đó, vẫn quay quanh Mặt Trời. Chúng có đủ cỡ, từ một tảng đá em đứng cạnh được cho đến gần 1000 km bề ngang." },
      eg: { en: "The smallest asteroid studied, 2 m wide, is about the size of a family car; the largest is wider than half the length of Vietnam from north to south.",
            vi: "Tiểu hành tinh nhỏ nhất từng nghiên cứu, rộng 2 m, cỡ một chiếc ô tô gia đình; cái lớn nhất rộng hơn nửa chiều dài đất nước Việt Nam từ bắc vào nam." },
      ask: { q: { en: "Do asteroids orbit the Earth or the Sun?", vi: "Tiểu hành tinh quay quanh Trái Đất hay quanh Mặt Trời?" },
             a: { en: "The Sun, like the planets.", vi: "Quanh Mặt Trời, giống các hành tinh." } }
    },
    "6.6:1": {
      why: { en: "Large objects like planets have strong enough gravity to pull themselves into a round ball. Most asteroids are too small for that, so they keep whatever lumpy shape they had – which is why scientists say they look like potatoes, just like ordinary rocks on Earth.",
             vi: "Vật lớn như hành tinh có lực hấp dẫn đủ mạnh để tự kéo mình thành quả cầu tròn. Hầu hết tiểu hành tinh quá nhỏ để làm điều đó, nên giữ nguyên hình dạng lổn nhổn – vì vậy các nhà khoa học tả chúng như củ khoai tây, giống những hòn đá bình thường trên Trái Đất." },
      eg: { en: "Pick up any stone in the schoolyard: it is lumpy, not a perfect ball. Most asteroids are the same, only much bigger.",
            vi: "Nhặt một hòn đá bất kì ở sân trường: nó lồi lõm, không tròn như quả bóng. Hầu hết tiểu hành tinh cũng thế, chỉ to hơn nhiều." },
      trap: { en: "Space rocks are not all round like planets in pictures. Round is the exception for asteroids.",
              vi: "Đá trong không gian không phải đều tròn như hành tinh trong tranh. Với tiểu hành tinh, tròn mới là ngoại lệ." }
    },
    "6.6:2": {
      why: { en: "Most asteroids travel round the Sun in a wide ring between the orbit of Mars and the orbit of Jupiter: the **asteroid belt**. There are millions of them, but the belt is so big that they are usually very far apart. Some have been studied closely and given names.",
             vi: "Phần lớn tiểu hành tinh đi quanh Mặt Trời trong một vành rộng giữa quỹ đạo Sao Hoả và quỹ đạo Sao Mộc: **vành đai tiểu hành tinh (asteroid belt)**. Có hàng triệu tiểu hành tinh, nhưng vành đai rộng đến mức chúng thường cách nhau rất xa. Một số đã được nghiên cứu kĩ và đặt tên." },
      trap: { en: "The belt is not a crowded wall of rocks. Spacecraft have flown through it without hitting anything.",
              vi: "Vành đai không phải một bức tường đá chen chúc. Tàu vũ trụ đã bay xuyên qua mà không va phải gì." },
      ask: { q: { en: "Between which two planets is the asteroid belt?", vi: "Vành đai tiểu hành tinh nằm giữa hai hành tinh nào?" },
             a: { en: "Between Mars and Jupiter.", vi: "Giữa Sao Hoả và Sao Mộc." } },
      anim: { kind: "orbit", center: { icon: "☀️", en: "Sun", vi: "Mặt Trời" },
              bodies: [{ icon: "🔴", en: "Mars", vi: "Sao Hoả", r: 0.35, period: 6 }, { icon: "🪨", en: "Asteroid belt", vi: "Vành đai TH tinh", r: 0.62, period: 14 }, { icon: "🟠", en: "Jupiter", vi: "Sao Mộc", r: 0.92, period: 36 }],
              cap: { en: "The asteroid belt lies between Mars and Jupiter (not to scale)", vi: "Vành đai tiểu hành tinh nằm giữa Sao Hoả và Sao Mộc (không theo tỉ lệ)" } }
    },
    "6.6:3": {
      why: { en: "Ceres is big enough – 975 km across – for its own gravity to pull it round, and it has layers inside like a planet: core, mantle and crust. That is why it was first thought to be a new planet. It is much smaller than any planet, which led to the new word 'asteroid'. If it had kept growing, it might have become a planet.",
             vi: "Ceres đủ lớn – 975 km – để lực hấp dẫn của chính nó kéo nó thành hình tròn, và bên trong có các lớp như một hành tinh: lõi, lớp phủ, lớp vỏ. Vì thế lúc đầu người ta tưởng đó là hành tinh mới. Nó nhỏ hơn mọi hành tinh rất nhiều, nên từ «tiểu hành tinh» ra đời. Nếu tiếp tục lớn lên, có lẽ nó đã thành hành tinh." },
      eg: { en: "Ceres is the one round 'potato' in the asteroid belt – the exception that proves size matters.",
            vi: "Ceres là «củ khoai» tròn duy nhất trong vành đai – ngoại lệ cho thấy kích thước quan trọng thế nào." },
      ask: { q: { en: "Why was Ceres at first mistaken for a planet?", vi: "Vì sao lúc đầu Ceres bị tưởng nhầm là hành tinh?" },
             a: { en: "It is round and orbits the Sun like a planet; only later was it clear it is much smaller than the planets.", vi: "Nó tròn và quay quanh Mặt Trời như hành tinh; mãi sau mới rõ nó nhỏ hơn các hành tinh rất nhiều." } }
    },
    "6.6:4": {
      why: { en: "Asteroids are leftovers from when the Solar System formed, so their rock has changed very little since then. Bringing back a real sample, as a spacecraft did from Itokawa in 2005, lets scientists study that old rock in a laboratory and find evidence of how the Solar System was made.",
             vi: "Tiểu hành tinh là phần còn sót lại từ khi Hệ Mặt Trời hình thành, nên đá của chúng hầu như không đổi từ đó. Mang về một mẫu thật, như tàu vũ trụ đã làm với Itokawa năm 2005, giúp các nhà khoa học nghiên cứu loại đá cổ đó trong phòng thí nghiệm và tìm bằng chứng về cách Hệ Mặt Trời được tạo nên." },
      eg: { en: "Itokawa is about 530 m long – roughly the length of five football pitches in a row.",
            vi: "Itokawa dài khoảng 530 m – cỡ năm sân bóng đá xếp nối nhau." },
      trap: { en: "Small does not mean unimportant: a tiny asteroid's rock can tell us about the whole Solar System's past.",
              vi: "Nhỏ không có nghĩa là không quan trọng: đá của một tiểu hành tinh tí hon có thể kể về quá khứ của cả Hệ Mặt Trời." },
      anim: { kind: "chain", items: [{ icon: "🛰️", en: "Spacecraft visits", vi: "Tàu vũ trụ ghé thăm" }, { icon: "🥄", en: "Collects a sample", vi: "Lấy mẫu bề mặt" }, { icon: "🔬", en: "Scientists study it", vi: "Nhà khoa học nghiên cứu" }, { icon: "📜", en: "Evidence of the past", vi: "Bằng chứng về quá khứ" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "so", vi: "để" }, { en: "finding", vi: "tìm ra" }],
              cap: { en: "From an asteroid sample to the story of the Solar System", vi: "Từ mẫu đá tiểu hành tinh đến câu chuyện Hệ Mặt Trời" } }
    },
    "6.6:5": {
      why: { en: "A small asteroid has only weak gravity. Some, like Itokawa, are loose piles of rock pieces held together so weakly that passing near a planet can pull them into a new shape. Others are small and spin fast; their gravity cannot hold loose pieces on, so only one solid rock remains.",
             vi: "Tiểu hành tinh nhỏ chỉ có lực hấp dẫn yếu. Một số, như Itokawa, là đống khối đá rời được giữ lỏng lẻo đến mức khi đi gần một hành tinh có thể bị kéo thành hình dạng mới. Số khác nhỏ và quay nhanh; lực hấp dẫn không giữ nổi các mảnh rời, nên chỉ còn lại một khối đá liền." },
      eg: { en: "Spin a plate of loose peanuts fast and they fly off; a single potato on the plate stays whole – like a fast-spinning one-rock asteroid.",
            vi: "Quay thật nhanh một đĩa lạc rời, các hạt văng ra; một củ khoai đặt trên đĩa thì vẫn nguyên – giống tiểu hành tinh một khối quay nhanh." },
      trap: { en: "Weak gravity is still gravity. Itokawa's pieces stay together because of it, even though the pull is very small.",
              vi: "Lực hấp dẫn yếu vẫn là lực hấp dẫn. Các mảnh của Itokawa vẫn dính với nhau nhờ nó, dù lực kéo rất nhỏ." }
    },
    "6.6:6": {
      why: { en: "The Earth's gravity pulls on any asteroid that passes nearby, and many asteroids have orbits that come quite close to the Earth. Small ones arrive very often, but most heat up and break apart in the atmosphere before reaching the ground. Large ones are rare: on average one hits about every 130 000 years.",
             vi: "Lực hấp dẫn của Trái Đất kéo mọi tiểu hành tinh đi ngang gần đó, và nhiều tiểu hành tinh có quỹ đạo đi khá gần Trái Đất. Cái nhỏ tới rất thường xuyên, nhưng phần lớn nóng lên và vỡ ra trong khí quyển trước khi chạm đất. Cái lớn thì hiếm: trung bình khoảng 130 000 năm mới có một lần va chạm." },
      eg: { en: "A bright 'shooting star' streaking across the night sky is often a small piece of space rock burning up in the atmosphere.",
            vi: "Một «sao băng» sáng vạch ngang bầu trời đêm thường là một mẩu đá vũ trụ nhỏ đang cháy trong khí quyển." },
      ask: { q: { en: "Give the two reasons the book gives for asteroids hitting the Earth.", vi: "Nêu hai lí do sách đưa ra cho việc tiểu hành tinh va vào Trái Đất." },
             a: { en: "The Earth's gravity pulls strongly on objects passing by, and many asteroids have orbits that pass quite close to the Earth.",
                  vi: "Lực hấp dẫn của Trái Đất kéo mạnh các vật đi ngang qua, và nhiều tiểu hành tinh có quỹ đạo đi khá gần Trái Đất." } },
      anim: { kind: "chain", items: [{ icon: "🪨", en: "Asteroid passes near", vi: "Tiểu hành tinh đi gần" }, { icon: "🌍", en: "Earth's gravity pulls", vi: "Trái Đất hút" }, { icon: "🔥", en: "Enters atmosphere", vi: "Vào khí quyển" }, { icon: "🎆", en: "Small ones break up", vi: "Cái nhỏ vỡ ra" }],
              arrows: [{ en: "then", vi: "rồi" }, { en: "so it", vi: "nên nó" }, { en: "where", vi: "nơi" }],
              cap: { en: "Why space rocks reach the Earth – and why most never touch the ground", vi: "Vì sao đá vũ trụ tới Trái Đất – và vì sao phần lớn không chạm đất" } }
    },
    "6.6:8": {
      why: { en: "Making a model forces you to think about what an asteroid really looks like: a lumpy, rough, grey rock rather than a smooth round ball. Putting the whole class's models together shows how many separate rocks make up part of a belt.",
             vi: "Làm mô hình buộc em suy nghĩ tiểu hành tinh thật sự trông thế nào: một khối đá xám, lồi lõm, sần sùi chứ không phải quả cầu tròn nhẵn. Ghép mô hình của cả lớp cho thấy một phần vành đai gồm nhiều khối đá riêng rẽ đến thế nào." },
      eg: { en: "Glue coarse sand on a pebble, paint it in mixed greys, and compare it with the potato-shaped pictures in the lesson.",
            vi: "Dán cát thô lên một viên sỏi, sơn các sắc xám pha trộn, rồi so với những hình củ khoai trong bài." },
      trap: { en: "A model is not to scale for distances: real asteroids in the belt are usually extremely far apart.",
              vi: "Mô hình không theo tỉ lệ về khoảng cách: các tiểu hành tinh thật trong vành đai thường ở rất xa nhau." }
    },
    "6.6:9": {
      why: { en: "Nobody saw what caused the Tunguska explosion close up, so scientists must work like detectives. Each hypothesis predicts certain clues. A good scientist checks every piece of evidence against every hypothesis, and keeps the explanation that fits the most evidence – while saying clearly what is still uncertain.",
             vi: "Không ai tận mắt thấy gần nguyên nhân vụ nổ Tunguska, nên các nhà khoa học phải làm việc như thám tử. Mỗi giả thuyết dự đoán những manh mối nhất định. Nhà khoa học giỏi đối chiếu từng bằng chứng với từng giả thuyết, giữ lại lời giải thích hợp với nhiều bằng chứng nhất – và nói rõ điều gì vẫn chưa chắc chắn." },
      eg: { en: "A teacher finding a broken window asks which story fits all the clues – the ball on the floor, the glass inside – not just one of them.",
            vi: "Thầy cô thấy cửa kính vỡ sẽ hỏi câu chuyện nào hợp với mọi manh mối – quả bóng trên sàn, mảnh kính rơi vào trong – chứ không chỉ một manh mối." },
      trap: { en: "One piece of evidence rarely proves a hypothesis. Look at all of it, and check whether any evidence rules a hypothesis out.",
              vi: "Một bằng chứng hiếm khi chứng minh được giả thuyết. Hãy xem xét tất cả, và kiểm tra xem có bằng chứng nào bác bỏ một giả thuyết không." }
    }
  }
});
