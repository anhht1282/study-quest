// 🔎 Going deeper — Unit 1 Respiration (Science 8). One entry per key idea of a lesson ("1.2:5" =
// idea 5 of lesson 1.2): how it works, an everyday example, a trap, a question, a moving picture. Format: MINDMAP_GUIDE.md "Going deeper"
(window.GAME_MMDEEP = window.GAME_MMDEEP || []).push({
  book: "s8", unit: 1, full: true,
  ideas: {
    // ───────────── 1.1 The human respiratory system ─────────────
    "1.1:0": {
      why: { en: "Every living cell has work to do: growing, repairing, moving things around. All of that needs energy, and respiration is the set of chemical reactions that gets the energy out of food. That is why it happens inside every cell, all the time, in every living thing – a plant, a fish or you.",
             vi: "Mỗi tế bào sống đều có việc phải làm: lớn lên, sửa chữa, vận chuyển các chất. Mọi việc đó cần năng lượng, và hô hấp là chuỗi phản ứng hóa học lấy năng lượng ra từ thức ăn. Vì thế nó diễn ra trong từng tế bào, liên tục, ở mọi sinh vật – cây, cá hay chính em." },
      trap: { en: "Respiration is not the same as breathing. Breathing moves air in and out of the lungs. Respiration is a chemical reaction that happens inside cells – even in plants, which do not breathe like we do.",
              vi: "Hô hấp tế bào không phải là sự thở. Sự thở đưa không khí vào và ra khỏi phổi. Hô hấp là phản ứng hóa học trong tế bào – có cả ở cây, dù cây không thở như ta." },
      ask: { q: { en: "A cactus has no lungs. Does it respire? Explain.", vi: "Cây xương rồng không có phổi. Nó có hô hấp không? Giải thích." },
             a: { en: "Yes. Respiration happens in every living cell, so the cactus cells respire even though the plant has no lungs.",
                  vi: "Có. Hô hấp diễn ra trong mọi tế bào sống, nên tế bào xương rồng vẫn hô hấp dù cây không có phổi." } }
    },
    "1.1:1": {
      why: { en: "'Aerobic' means 'using air'. In aerobic respiration the cell uses oxygen from the air to break down its food. Carbon dioxide is left over as waste, and the cell must get rid of it, just as a fire leaves smoke behind.",
             vi: "“Hiếu khí” nghĩa là “dùng không khí”. Trong hô hấp hiếu khí, tế bào dùng oxygen lấy từ không khí để phân giải thức ăn. Carbon dioxide còn lại là chất thải và tế bào phải thải nó đi, giống như ngọn lửa để lại khói." },
      eg: { en: "Hold a cold mirror near your mouth and breathe out: it mists up. Your breath carries water and the carbon dioxide your cells made, back out of your body.",
            vi: "Hà hơi vào chiếc gương lạnh: gương mờ đi. Hơi thở của em mang hơi nước và carbon dioxide do tế bào tạo ra ra khỏi cơ thể." },
      ask: { q: { en: "Which gas does aerobic respiration take in, and which gas does it give out?", vi: "Hô hấp hiếu khí lấy vào khí nào và thải ra khí nào?" },
             a: { en: "It takes in oxygen and gives out carbon dioxide.", vi: "Nó lấy vào oxygen và thải ra carbon dioxide." } },
      anim: { kind: "react", cap: { en: "Inside a cell: oxygen is used and carbon dioxide is made", vi: "Trong tế bào: oxygen được dùng, carbon dioxide được tạo ra" },
        in: [{ icon: "🫧", en: "Oxygen", vi: "Oxygen" }], out: [{ icon: "♻️", en: "Carbon dioxide", vi: "Carbon dioxide" }],
        arrow: { en: "in a cell", vi: "trong tế bào" } }
    },
    "1.1:2": {
      why: { en: "Your cells are deep inside your body, far from the air. They cannot reach the air themselves, so the blood acts as a delivery service. It loads oxygen in the lungs, drops it off at every cell, picks up carbon dioxide and brings it back to the lungs to be breathed out.",
             vi: "Tế bào của em nằm sâu trong cơ thể, xa không khí. Chúng không tự lấy được không khí, nên máu làm “dịch vụ giao hàng”. Máu nhận oxygen ở phổi, giao đến từng tế bào, nhận carbon dioxide và đưa về phổi để thở ra." },
      eg: { en: "It is like a delivery driver on a scooter in Hà Nội: fresh goods out from the warehouse, empty boxes back on the return trip, again and again all day.",
            vi: "Giống như anh giao hàng chạy xe máy ở Hà Nội: chở hàng mới từ kho đi, chở thùng rỗng về trên đường quay lại, cứ thế suốt ngày." },
      ask: { q: { en: "Where does the blood pick up oxygen, and where does it drop off carbon dioxide?", vi: "Máu nhận oxygen ở đâu và trả carbon dioxide ở đâu?" },
             a: { en: "It picks up oxygen in the lungs and also drops off carbon dioxide in the lungs, to be breathed out.", vi: "Máu nhận oxygen ở phổi và cũng trả carbon dioxide ở phổi để thở ra ngoài." } },
      anim: { kind: "chain", cap: { en: "Oxygen travels from the air to a cell", vi: "Oxygen đi từ không khí đến một tế bào" }, token: "🫧",
        items: [{ icon: "🌬️", en: "Air", vi: "Không khí" }, { icon: "🫁", en: "Lungs", vi: "Phổi" }, { icon: "🩸", en: "Blood", vi: "Máu" }, { icon: "🧫", en: "Body cell", vi: "Tế bào cơ thể" }],
        arrows: [{ en: "breathed in", vi: "hít vào" }, { en: "into blood", vi: "vào máu" }, { en: "delivered", vi: "được giao" }] }
    },
    "1.1:3": {
      why: { en: "No single organ can do the whole job. Some parts carry the air (nose, trachea, bronchi), some keep the tubes open (cartilage), some move the air (ribs, intercostal muscles, diaphragm) and the lungs are where the gases are swapped. Working together, they form one organ system.",
             vi: "Không cơ quan nào làm hết được mọi việc. Có bộ phận dẫn khí (mũi, khí quản, phế quản), có bộ phận giữ ống luôn mở (sụn), có bộ phận làm không khí chuyển động (xương sườn, cơ liên sườn, cơ hoành), còn phổi là nơi đổi khí. Cùng làm việc, chúng tạo thành một hệ cơ quan." },
      eg: { en: "A school is a system too: the gate, the corridors and the classrooms each have their own job, but together they let pupils get in and learn.",
            vi: "Trường học cũng là một hệ thống: cổng, hành lang và lớp học mỗi nơi một việc, nhưng cùng nhau giúp học sinh vào trường và học." },
      trap: { en: "The respiratory system is not only the lungs. The tubes, the ribs, the intercostal muscles and the diaphragm are all part of it.",
              vi: "Hệ hô hấp không chỉ có phổi. Các ống dẫn khí, xương sườn, cơ liên sườn và cơ hoành đều thuộc hệ này." }
    },
    "1.1:4": {
      why: { en: "Air can come in through two doors, the nose or the mouth, but both lead to the same tube: the trachea. It is a wide pipe in the front of your neck, so it is also called the windpipe. Everything you breathe in goes down it on the way to the lungs.",
             vi: "Không khí có thể vào qua hai cửa, mũi hoặc miệng, nhưng cả hai đều dẫn tới cùng một ống: khí quản. Đó là một ống rộng ở phía trước cổ, nên còn gọi là ống khí. Mọi thứ em hít vào đều đi xuống ống này để đến phổi." },
      eg: { en: "When you have a blocked nose from a cold, you can still breathe through your mouth – because the mouth also leads to the trachea.",
            vi: "Khi bị cảm và nghẹt mũi, em vẫn thở được bằng miệng – vì miệng cũng thông với khí quản." },
      ask: { q: { en: "Why is the trachea also called the windpipe?", vi: "Vì sao khí quản còn được gọi là ống khí?" },
             a: { en: "Because it is a pipe that carries air ('wind') down to the lungs and back out.", vi: "Vì nó là một cái ống dẫn không khí xuống phổi và đưa ra ngoài." } },
      anim: { kind: "chain", cap: { en: "The way air travels into the lungs", vi: "Đường không khí đi vào phổi" }, token: "💨",
        items: [{ icon: "👃", en: "Nose or mouth", vi: "Mũi hoặc miệng" }, { icon: "🌀", en: "Trachea", vi: "Khí quản" }, { icon: "🌿", en: "Bronchi", vi: "Phế quản" }, { icon: "🌳", en: "Bronchioles", vi: "Tiểu phế quản" }, { icon: "🫧", en: "Air sacs", vi: "Túi khí" }] }
    },
    "1.1:5": {
      why: { en: "Every time you breathe in, the pressure inside the tube changes. A soft tube could squash flat and block the air. The rings of cartilage are firm, so they hold the trachea open all the time, while the soft parts between them still let your neck bend.",
             vi: "Mỗi lần hít vào, áp suất trong ống thay đổi. Một ống mềm có thể bị xẹp lại và chặn không khí. Các vòng sụn chắc nên giữ khí quản luôn mở, còn phần mềm giữa các vòng vẫn cho cổ em cúi, ngửa dễ dàng." },
      eg: { en: "The hose of a vacuum cleaner has stiff rings inside its soft wall. When the cleaner sucks hard, the rings stop the hose from squashing flat.",
            vi: "Ống của máy hút bụi có các vòng cứng bên trong lớp vỏ mềm. Khi máy hút mạnh, các vòng này giữ cho ống không bị bẹp." },
      ask: { q: { en: "What could happen to breathing if the trachea had no cartilage rings?", vi: "Nếu khí quản không có vòng sụn thì sự thở có thể bị ảnh hưởng thế nào?" },
             a: { en: "The trachea could collapse and close, so air could not move freely into and out of the lungs.", vi: "Khí quản có thể bị xẹp và đóng lại, nên không khí không vào ra phổi dễ dàng được." } }
    },
    "1.1:6": {
      why: { en: "You have two lungs, one on each side of the chest, so the trachea must split to reach both. At the bottom it divides into two bronchi. Like the trachea, each bronchus is held open by cartilage, and it carries air deep into its own lung.",
             vi: "Em có hai lá phổi, mỗi bên lồng ngực một lá, nên khí quản phải tách ra để đến cả hai. Ở phía dưới, nó chia thành hai phế quản. Giống khí quản, mỗi phế quản được sụn giữ cho mở, và đưa không khí vào sâu trong lá phổi của nó." },
      trap: { en: "'Bronchi' is the plural word and 'bronchus' is the singular. Say 'one bronchus' and 'two bronchi', just like 'one cactus, two cacti'.",
              vi: "“Bronchi” là số nhiều, “bronchus” là số ít. Nói “one bronchus” và “two bronchi”, giống như “one cactus, two cacti”." },
      ask: { q: { en: "How many bronchi does the trachea split into, and where does each one go?", vi: "Khí quản chia thành bao nhiêu phế quản, và mỗi phế quản đi đâu?" },
             a: { en: "Two bronchi; each one goes into one lung.", vi: "Hai phế quản; mỗi phế quản đi vào một lá phổi." } }
    },
    "1.1:7": {
      why: { en: "If the lungs were two empty bags, the air would only reach the middle. Instead, each bronchus branches again and again into thinner bronchioles, like a tree into twigs. At the very ends are tiny air sacs, so air reaches every corner of the lung, ready for oxygen to pass into the blood.",
             vi: "Nếu phổi chỉ là hai cái túi rỗng, không khí chỉ đến được phần giữa. Thay vào đó, mỗi phế quản phân nhánh mãi thành các tiểu phế quản mảnh hơn, như cây tỏa thành cành nhỏ. Ở tận cùng là các túi khí li ti, nên không khí đến được mọi ngóc ngách của phổi, sẵn sàng cho oxygen đi vào máu." },
      eg: { en: "Turn a tree upside down: the trunk is the trachea, the big branches are the bronchi, the twigs are the bronchioles and the leaves are the air sacs.",
            vi: "Hãy lật ngược một cái cây: thân là khí quản, cành lớn là phế quản, cành nhỏ là tiểu phế quản, còn lá là túi khí." },
      ask: { q: { en: "Which comes first on the way in: a bronchiole or a bronchus?", vi: "Trên đường vào, gặp cái nào trước: tiểu phế quản hay phế quản?" },
             a: { en: "A bronchus. It divides into the smaller bronchioles, which end in the air sacs.", vi: "Phế quản. Nó chia thành các tiểu phế quản nhỏ hơn, tận cùng là túi khí." } },
      anim: { kind: "zoom", cap: { en: "Zooming in from a lung to one air sac", vi: "Phóng to từ một lá phổi đến một túi khí" },
        levels: [{ icon: "🫁", en: "Lung", vi: "Lá phổi" }, { icon: "🌿", en: "Bronchus", vi: "Phế quản" }, { icon: "🌳", en: "Bronchiole", vi: "Tiểu phế quản" }, { icon: "🫧", en: "Air sac", vi: "Túi khí" }] }
    },
    "1.1:9": {
      why: { en: "Air passes through the larynx every time you breathe. To speak, you tighten the vocal cords across the air stream. The air breathing out makes them vibrate, and vibrations make sound. Tighter cords vibrate faster and give a higher sound; looser cords give a lower one.",
             vi: "Không khí đi qua thanh quản mỗi lần em thở. Khi nói, em căng dây thanh âm chắn ngang luồng khí. Khí thở ra làm dây rung, và dao động tạo ra âm thanh. Dây căng hơn rung nhanh hơn, cho âm cao hơn; dây chùng hơn cho âm trầm hơn." },
      eg: { en: "A guitar string works the same way: tighten it and the note goes up, loosen it and the note goes down.",
            vi: "Dây đàn guitar cũng vậy: vặn căng thì nốt cao lên, nới chùng thì nốt trầm xuống." },
      trap: { en: "You cannot speak while breathing in deeply, because the sound comes from air flowing out past the vocal cords.",
              vi: "Em khó nói khi đang hít sâu, vì âm thanh tạo ra nhờ luồng khí thở ra đi qua dây thanh âm." },
      anim: { kind: "wave", cap: { en: "A low hum and a high hum: the cords vibrate slower or faster", vi: "Ngân trầm và ngân cao: dây thanh rung chậm hay nhanh" },
        rows: [{ en: "Low hum", vi: "Ngân trầm", amp: 0.7, freq: 2 }, { en: "High hum", vi: "Ngân cao", amp: 0.7, freq: 6 }] }
    },

    // ───────────── 1.2 Gas exchange ─────────────
    "1.2:0": {
      why: { en: "The lungs feel soft and spongy because they are mostly air. Each bronchiole ends in a bunch of tiny air sacs, the alveoli. There are so many of them that, under a microscope, a slice of lung looks like lace full of holes.",
             vi: "Phổi sờ thấy mềm và xốp vì phần lớn là không khí. Mỗi tiểu phế quản tận cùng bằng một chùm túi khí li ti là phế nang. Chúng nhiều đến mức, dưới kính hiển vi, một lát phổi trông như tấm ren đầy lỗ." },
      eg: { en: "A kitchen sponge is light because it is mostly holes. The lungs are like that too, but each hole is a living air sac.",
            vi: "Miếng bọt biển rửa bát nhẹ vì phần lớn là lỗ. Phổi cũng thế, nhưng mỗi lỗ là một túi khí sống." },
      ask: { q: { en: "What are the 'holes' you see in a microscope photo of a lung?", vi: "Các “lỗ” thấy trong ảnh hiển vi của phổi là gì?" },
             a: { en: "They are the air sacs, also called alveoli.", vi: "Đó là các túi khí, còn gọi là phế nang." } },
      anim: { kind: "zoom", cap: { en: "From the lungs to the blood beside an air sac", vi: "Từ phổi đến dòng máu cạnh một túi khí" },
        levels: [{ icon: "🫁", en: "Lungs", vi: "Phổi" }, { icon: "🌳", en: "Bronchiole", vi: "Tiểu phế quản" }, { icon: "🫧", en: "Alveolus", vi: "Phế nang" }, { icon: "🕸️", en: "Capillary", vi: "Mao mạch" }] }
    },
    "1.2:1": {
      why: { en: "Oxygen must get from the air into the blood, so blood has to come very close to every air sac. Capillaries are the tiniest blood vessels. A net of them wraps round each air sac, so a lot of blood passes right next to the air.",
             vi: "Oxygen phải đi từ không khí vào máu, nên máu phải đến thật gần mỗi túi khí. Mao mạch là mạch máu nhỏ nhất. Một mạng mao mạch quấn quanh mỗi túi khí, nên rất nhiều máu chảy sát bên không khí." },
      eg: { en: "Think of a string bag holding a balloon: the balloon is the air sac and the strings are the capillaries.",
            vi: "Hãy nghĩ đến chiếc túi lưới bọc quả bóng bay: quả bóng là túi khí, các sợi lưới là mao mạch." },
      trap: { en: "You cannot see capillaries in the microscope photo of lung, but that does not mean they are not there. Diagrams show things that photos may miss.",
              vi: "Ảnh hiển vi của phổi không thấy mao mạch, nhưng không có nghĩa là chúng không có. Sơ đồ cho thấy những thứ ảnh chụp có thể bỏ sót." }
    },
    "1.2:2": {
      why: { en: "Gases cross thin walls quickly and thick walls slowly. The wall of an air sac is just one thin cell, and the capillary wall is one thin cell too. Pressed together, they make the path from air to blood as short as it can be.",
             vi: "Chất khí đi qua thành mỏng thì nhanh, qua thành dày thì chậm. Thành túi khí chỉ là một tế bào mỏng, thành mao mạch cũng là một tế bào mỏng. Ép sát vào nhau, chúng làm đường đi từ không khí vào máu ngắn nhất có thể." },
      eg: { en: "Smells come through a thin paper bag much faster than through a thick wooden box. Thin walls let things through quickly.",
            vi: "Mùi thơm lọt qua túi giấy mỏng nhanh hơn nhiều so với qua hộp gỗ dày. Thành mỏng cho các chất đi qua nhanh." },
      ask: { q: { en: "Why is it useful that the capillary is pressed tightly against the air sac?", vi: "Vì sao mao mạch ép sát vào túi khí lại có ích?" },
             a: { en: "It keeps the distance between the air and the blood very short, so the gases can cross quickly.", vi: "Nó làm khoảng cách giữa không khí và máu rất ngắn, nên khí đi qua nhanh." } }
    },
    "1.2:3": {
      why: { en: "Two gases move at the same place and at the same time, but in opposite directions. Oxygen goes from the air sac into the blood, and carbon dioxide goes from the blood into the air sac. Because they swap places, this is called gas exchange.",
             vi: "Hai chất khí chuyển động ở cùng một chỗ, cùng một lúc, nhưng ngược chiều nhau. Oxygen đi từ túi khí vào máu, carbon dioxide đi từ máu vào túi khí. Vì chúng đổi chỗ cho nhau nên gọi là trao đổi khí." },
      eg: { en: "At a market stall you hand over money and get vegetables back. Gas exchange is a swap too: the blood gives carbon dioxide and gets oxygen.",
            vi: "Ở sạp chợ, em đưa tiền và nhận lại rau. Trao đổi khí cũng là một cuộc đổi: máu đưa carbon dioxide và nhận oxygen." },
      trap: { en: "Gas exchange does not happen in the trachea or the bronchi. Their walls are too thick. It happens only in the air sacs.",
              vi: "Trao đổi khí không diễn ra ở khí quản hay phế quản. Thành của chúng quá dày. Nó chỉ diễn ra ở túi khí." },
      anim: { kind: "chain", cap: { en: "Oxygen crosses from the air sac into the blood", vi: "Oxygen đi từ túi khí vào máu" }, token: "🫧",
        items: [{ icon: "🫧", en: "Air in air sac", vi: "Khí trong túi khí" }, { icon: "📄", en: "Two thin cells", vi: "Hai tế bào mỏng" }, { icon: "🩸", en: "Blood", vi: "Máu" }] }
    },
    "1.2:4": {
      why: { en: "Blood reaching the lungs has just been round the body. The cells there used up oxygen in respiration and added carbon dioxide. Meanwhile, the air in the air sac has just come from outside, which is rich in oxygen. So each gas is crowded on one side and scarce on the other.",
             vi: "Máu đến phổi vừa đi một vòng khắp cơ thể. Tế bào ở đó đã dùng oxygen cho hô hấp và thải thêm carbon dioxide. Trong khi đó, khí trong túi khí vừa từ bên ngoài vào, nơi giàu oxygen. Vì vậy mỗi chất khí đều đông ở bên này và thưa ở bên kia." },
      trap: { en: "Blood coming to the lungs is not completely empty of oxygen. It just has less oxygen than the air in the air sac – and that difference is what matters.",
              vi: "Máu đến phổi không phải hoàn toàn không có oxygen. Nó chỉ có ít oxygen hơn khí trong túi khí – và chính sự chênh lệch đó mới quan trọng." },
      ask: { q: { en: "Why does the blood arriving at the lungs have a lot of carbon dioxide?", vi: "Vì sao máu đến phổi có nhiều carbon dioxide?" },
             a: { en: "It has just passed through the body's organs, where the cells respire and make carbon dioxide.", vi: "Vì nó vừa đi qua các cơ quan trong cơ thể, nơi tế bào hô hấp và tạo ra carbon dioxide." } }
    },
    "1.2:5": {
      why: { en: "Gas particles are always moving and bumping about at random. Where there are many, more of them happen to wander towards places where there are few than the other way round. So overall they spread from crowded to less crowded places. No pump is needed: this spreading is diffusion.",
             vi: "Các hạt khí luôn chuyển động và va chạm hỗn loạn. Ở chỗ có nhiều hạt, số hạt tình cờ đi sang chỗ ít hạt nhiều hơn số đi chiều ngược lại. Vì vậy, nhìn chung chúng lan từ chỗ đông sang chỗ thưa. Không cần máy bơm: sự lan ra đó là sự khuếch tán." },
      eg: { en: "Someone opens a bag of durian at one end of the classroom. Soon you can smell it at the other end: the smell particles have diffused through the air.",
            vi: "Ai đó mở túi sầu riêng ở đầu lớp. Chẳng bao lâu, cuối lớp cũng ngửi thấy: các hạt mùi đã khuếch tán qua không khí." },
      ask: { q: { en: "In which direction do particles move overall when they diffuse?", vi: "Khi khuếch tán, nhìn chung các hạt đi theo hướng nào?" },
             a: { en: "From where there are many of them to where there are fewer.", vi: "Từ nơi có nhiều hạt sang nơi có ít hạt." } },
      anim: { kind: "particles", cap: { en: "Gas particles spread out by themselves: diffusion", vi: "Các hạt khí tự lan ra: sự khuếch tán" },
        boxes: [{ state: "gas", en: "Two gases mixing", vi: "Hai khí trộn lẫn", mix: true }] }
    },
    "1.2:6": {
      why: { en: "Oxygen first dissolves in the watery blood, then moves into the red blood cells. There it joins onto haemoglobin, a red substance that can hold a lot of oxygen. This lets the blood carry far more oxygen than could just dissolve in it.",
             vi: "Oxygen trước hết hòa tan vào máu (máu có nhiều nước), rồi đi vào hồng cầu. Ở đó nó gắn vào hemoglobin, một chất màu đỏ giữ được rất nhiều oxygen. Nhờ vậy máu chở được nhiều oxygen hơn hẳn so với chỉ hòa tan." },
      eg: { en: "Haemoglobin is like seats on a bus: oxygen climbs on in the lungs and gets off where the cells need it.",
            vi: "Hemoglobin giống như ghế ngồi trên xe buýt: oxygen lên xe ở phổi và xuống xe ở nơi tế bào cần." },
      trap: { en: "Oxygen is not simply 'floating' in the blood as bubbles. It dissolves first, and most of it is then held by haemoglobin in the red blood cells.",
              vi: "Oxygen không “trôi” trong máu dưới dạng bọt khí. Nó hòa tan trước, rồi phần lớn được hemoglobin trong hồng cầu giữ lại." },
      anim: { kind: "chain", cap: { en: "Where oxygen goes once it reaches the blood", vi: "Oxygen đi đâu khi đến máu" }, token: "🫧",
        items: [{ icon: "🫧", en: "Air sac", vi: "Túi khí" }, { icon: "💧", en: "Dissolves in blood", vi: "Hòa tan vào máu" }, { icon: "🔴", en: "Red blood cell", vi: "Hồng cầu" }, { icon: "🧲", en: "Joins haemoglobin", vi: "Gắn với hemoglobin" }] }
    },
    "1.2:7": {
      why: { en: "Diffusion works for any gas, in whichever direction it is less crowded. Carbon dioxide is plentiful in the blood that has come from the body and scarce in the fresh air in the sac. So carbon dioxide diffuses the opposite way to oxygen, out of the blood into the air sac, and is breathed out.",
             vi: "Khuếch tán xảy ra với mọi chất khí, theo hướng nào thưa hơn. Carbon dioxide nhiều trong máu từ cơ thể về và ít trong khí tươi ở túi khí. Vì vậy carbon dioxide khuếch tán ngược chiều với oxygen, từ máu ra túi khí, rồi được thở ra." },
      ask: { q: { en: "Do oxygen and carbon dioxide diffuse in the same direction in the air sac?", vi: "Ở túi khí, oxygen và carbon dioxide có khuếch tán cùng chiều không?" },
             a: { en: "No. Oxygen moves from the air into the blood; carbon dioxide moves from the blood into the air.", vi: "Không. Oxygen đi từ không khí vào máu; carbon dioxide đi từ máu ra không khí." } },
      trap: { en: "Each gas follows its own difference: oxygen goes where oxygen is scarce, carbon dioxide where carbon dioxide is scarce. They do not push each other.",
              vi: "Mỗi khí đi theo sự chênh lệch của riêng nó: oxygen đến nơi thiếu oxygen, carbon dioxide đến nơi thiếu carbon dioxide. Chúng không đẩy nhau." },
      anim: { kind: "chain", cap: { en: "Carbon dioxide leaves the blood and is breathed out", vi: "Carbon dioxide rời máu và được thở ra" }, token: "♻️",
        items: [{ icon: "🩸", en: "Blood", vi: "Máu" }, { icon: "📄", en: "Two thin cells", vi: "Hai tế bào mỏng" }, { icon: "🫧", en: "Air in air sac", vi: "Khí trong túi khí" }, { icon: "😮‍💨", en: "Breathed out", vi: "Được thở ra" }] }
    },
    "1.2:8": {
      why: { en: "You cannot watch oxygen entering the blood in your own lungs. So scientists build a model: something you can see that behaves in a similar way. Here coloured dye spreading into jelly stands for oxygen spreading into the blood, and you can compare dishes with different holes.",
             vi: "Em không thể nhìn oxygen đi vào máu trong phổi của chính mình. Vì vậy các nhà khoa học làm mô hình: một thứ nhìn thấy được và diễn ra tương tự. Ở đây thuốc nhuộm lan vào thạch tượng trưng cho oxygen lan vào máu, và em so sánh hai đĩa có lỗ khác nhau." },
      eg: { en: "A map of Việt Nam is a model too: it is not the real country, but it helps you think about distances and routes.",
            vi: "Bản đồ Việt Nam cũng là một mô hình: nó không phải đất nước thật, nhưng giúp em suy nghĩ về khoảng cách và đường đi." },
      trap: { en: "In a fair comparison, only the holes should differ. The same jelly, the same dye and the same waiting time must be used in both dishes.",
              vi: "Để so sánh công bằng, chỉ được khác nhau ở các lỗ. Hai đĩa phải dùng cùng loại thạch, cùng thuốc nhuộm và cùng thời gian chờ." }
    },
    "1.2:9": {
      why: { en: "An analogy says 'this works like that'. The holes play the part of the air sacs, the dye plays oxygen and the jelly plays the blood around them. Because the total volume of the small holes equals that of the big holes, the only real difference between the dishes is how the same space is split up.",
             vi: "Phép tương tự nói “cái này giống cái kia”. Lỗ đóng vai túi khí, thuốc nhuộm đóng vai oxygen, thạch đóng vai máu xung quanh. Vì tổng thể tích các lỗ nhỏ bằng các lỗ to, khác biệt thật sự duy nhất giữa hai đĩa là cùng một khoảng trống được chia ra thế nào." },
      eg: { en: "Saying 'the heart is a pump' is an analogy: it is not a machine, but thinking of a pump helps you understand what it does.",
            vi: "Nói “tim là một cái bơm” là một phép tương tự: tim không phải máy móc, nhưng nghĩ đến cái bơm giúp em hiểu tim làm gì." },
      trap: { en: "Every analogy has limits. Jelly is not blood, and dye is not oxygen. A good analogy matches the important part, not every detail.",
              vi: "Phép tương tự nào cũng có giới hạn. Thạch không phải máu, thuốc nhuộm không phải oxygen. Phép tương tự tốt khớp ở phần quan trọng, không phải mọi chi tiết." }
    },
    "1.2:10": {
      why: { en: "Carbon dioxide is invisible, so we need a test that shows it. Limewater is clear, but it turns cloudy (milky) when carbon dioxide bubbles through it. The more carbon dioxide, the sooner it goes cloudy. That lets you compare the air you breathe in with the air you breathe out.",
             vi: "Carbon dioxide không nhìn thấy được, nên cần một phép thử làm nó lộ ra. Nước vôi trong thì trong suốt, nhưng hóa đục (trắng như sữa) khi carbon dioxide sủi qua. Càng nhiều carbon dioxide thì càng nhanh đục. Nhờ đó em so sánh được khí hít vào với khí thở ra." },
      eg: { en: "It is like using a thermometer for heat: you cannot see temperature, but the thermometer shows it. Limewater 'shows' carbon dioxide.",
            vi: "Giống như dùng nhiệt kế đo độ nóng: em không thấy được nhiệt độ, nhưng nhiệt kế cho thấy. Nước vôi trong “cho thấy” carbon dioxide." },
      ask: { q: { en: "What would you see if you bubbled carbon dioxide from a gas cylinder through limewater?", vi: "Nếu sủi khí carbon dioxide từ bình khí qua nước vôi trong, em sẽ thấy gì?" },
             a: { en: "The limewater would turn cloudy (milky).", vi: "Nước vôi trong sẽ hóa đục (trắng như sữa)." } },
      anim: { kind: "react", cap: { en: "Limewater shows carbon dioxide by turning cloudy", vi: "Nước vôi trong cho biết có carbon dioxide bằng cách hóa đục" },
        in: [{ icon: "🧪", en: "Clear limewater", vi: "Nước vôi trong" }, { icon: "♻️", en: "Carbon dioxide", vi: "Carbon dioxide" }],
        out: [{ icon: "🥛", en: "Cloudy limewater", vi: "Nước vôi hóa đục" }], signs: ["colour"] }
    },
    "1.2:11": {
      why: { en: "The two glass tubes are set up so that air goes through the limewater in one tube when you breathe in, and through the other tube when you breathe out. Both tubes get the same number of breaths, so the only difference is the kind of air. Breathing gently keeps the limewater out of your mouth.",
             vi: "Hai ống thủy tinh được lắp sao cho khi hít vào, khí đi qua nước vôi ở một ống, khi thở ra thì qua ống kia. Hai ống nhận cùng số hơi thở, nên khác biệt duy nhất là loại khí. Thở nhẹ để nước vôi không vào miệng." },
      trap: { en: "Blowing or sucking hard does not make the test better. It only risks getting limewater in your mouth. Gentle, steady breaths are enough.",
              vi: "Thổi hay hút thật mạnh không làm thí nghiệm tốt hơn. Nó chỉ làm nước vôi dễ vào miệng. Thở nhẹ, đều là đủ." },
      ask: { q: { en: "Why must both test tubes hold the same volume of limewater?", vi: "Vì sao hai ống nghiệm phải chứa cùng một thể tích nước vôi trong?" },
             a: { en: "So the test is fair: then only the kind of air (in or out) is different between the two tubes.", vi: "Để thí nghiệm công bằng: khi đó chỉ có loại khí (hít vào hay thở ra) là khác nhau giữa hai ống." } }
    },

    // ───────────── 1.3 Breathing ─────────────
    "1.3:0": {
      why: { en: "A big breath out is too much air to catch in a balloon and measure easily. The trick is to let the air push water out of a bottle that is full of water. The space the air takes up is the volume of your breath, and you read it on the scale.",
             vi: "Một hơi thở ra thật sâu là quá nhiều khí để hứng vào bóng bay rồi đo cho dễ. Mẹo là để khí đẩy nước ra khỏi một chai đầy nước. Khoảng trống khí chiếm chính là thể tích hơi thở, và em đọc nó trên thang đo." },
      eg: { en: "Swimmers and singers practise breathing so they can push out more air in one breath.",
            vi: "Người bơi và ca sĩ luyện thở để đẩy ra được nhiều khí hơn trong một hơi." },
      trap: { en: "The bottle measures only the air you push out in one breath, not all the air in your lungs. Some air always stays inside.",
              vi: "Cái chai chỉ đo lượng khí em đẩy ra trong một hơi, không phải toàn bộ khí trong phổi. Luôn có một ít khí ở lại bên trong." }
    },
    "1.3:1": {
      why: { en: "The bottle needs a scale before you can read a volume. Pouring in known volumes from a measuring cylinder and marking each level makes your own scale. When the full bottle is upside down in water, the air outside pushes on the water surface and holds the water up inside it.",
             vi: "Chai cần có thang đo thì mới đọc được thể tích. Đổ vào từng thể tích đã biết bằng ống đong và đánh dấu từng mức là em tự làm thang đo. Khi chai đầy nước được úp ngược trong chậu, không khí bên ngoài ép lên mặt nước trong chậu và giữ nước ở lại trong chai." },
      eg: { en: "Turn a full glass of water upside down in a bowl of water and lift it a little: the water stays in the glass as long as the rim is under the surface.",
            vi: "Úp ngược cốc nước đầy vào chậu nước rồi nhấc lên một chút: nước vẫn ở trong cốc miễn là miệng cốc còn dưới mặt nước." },
      ask: { q: { en: "Why should you mark the scale before you start breathing into the bottle?", vi: "Vì sao phải vạch thang đo trước khi bắt đầu thở vào chai?" },
             a: { en: "Because once water is pushed out, you need the marks to read how much air took its place.", vi: "Vì khi nước bị đẩy ra, em cần các vạch để đọc xem khí đã chiếm chỗ bao nhiêu." } }
    },
    "1.3:2": {
      why: { en: "One reading can be unlucky: maybe you did not breathe in fully that time. Repeating the measurement and taking a mean smooths out these small differences. The mean is found by adding the results and dividing by how many there are.",
             vi: "Một lần đo có thể không may: có khi lần đó em chưa hít vào hết sức. Lặp lại phép đo và lấy trung bình giúp san bằng những chênh lệch nhỏ. Trung bình tính bằng cách cộng các kết quả rồi chia cho số lần đo." },
      eg: { en: "A footballer's goals per match are worked out as a mean over the season, not from one lucky game.",
            vi: "Số bàn thắng mỗi trận của một cầu thủ được tính trung bình cả mùa, không dựa vào một trận may mắn." },
      ask: { q: { en: "Tú breathes out 3.0 L, 3.2 L and 3.1 L. Is his mean bigger than 3.2 L? Explain.", vi: "Tú thở ra 3.0 L, 3.2 L và 3.1 L. Trung bình của Tú có lớn hơn 3.2 L không? Giải thích." },
             a: { en: "No. A mean always lies between the smallest and the largest value; here it is 3.1 L.", vi: "Không. Trung bình luôn nằm giữa giá trị nhỏ nhất và lớn nhất; ở đây là 3.1 L." } },
      anim: { kind: "bars", cap: { en: "Three tries give slightly different volumes (Tú's results below)", vi: "Ba lần thử cho thể tích hơi khác nhau (kết quả của Tú ở dưới)" }, unit: "L",
        bars: [{ icon: "1️⃣", en: "Try 1", vi: "Lần 1", value: 3.0 }, { icon: "2️⃣", en: "Try 2", vi: "Lần 2", value: 3.2 }, { icon: "3️⃣", en: "Try 3", vi: "Lần 3", value: 3.1 }] }
    },
    "1.3:3": {
      why: { en: "A hypothesis is an idea that can be tested, such as 'trombone players breathe out more air than violin players'. To test it fairly you compare the two groups while keeping other things, like age and size, as similar as you can, and you test several people in each group.",
             vi: "Giả thuyết là một ý có thể kiểm tra được, ví dụ “người chơi trombone thở ra nhiều khí hơn người chơi violin”. Để kiểm tra công bằng, em so sánh hai nhóm và giữ các yếu tố khác như tuổi, vóc dáng càng giống nhau càng tốt, và đo nhiều người ở mỗi nhóm." },
      trap: { en: "Testing one trombone player and one violin player is not enough. One person could just be unusual. Test many people in each group.",
              vi: "Đo một người chơi trombone và một người chơi violin là chưa đủ. Một người có thể chỉ là trường hợp đặc biệt. Hãy đo nhiều người ở mỗi nhóm." },
      ask: { q: { en: "Give one thing you should keep the same when comparing trombone and violin players.", vi: "Nêu một yếu tố cần giữ giống nhau khi so sánh người chơi trombone và violin." },
             a: { en: "For example their age, or their body size, or using the same bottle and method for everyone.", vi: "Ví dụ tuổi, hoặc vóc dáng, hoặc dùng cùng một cái chai và cách đo cho mọi người." } }
    },
    "1.3:4": {
      why: { en: "Breathing goes on all day and night without you thinking about it. When you pay attention, you can feel that it is not just air moving: your ribs rise and something inside, the diaphragm, moves too. Breathing is a movement made by muscles.",
             vi: "Sự thở diễn ra suốt ngày đêm mà em không cần nghĩ tới. Khi chú ý, em cảm nhận được không chỉ có không khí chuyển động: xương sườn nâng lên và có thứ bên trong – cơ hoành – cũng chuyển động. Sự thở là một chuyển động do cơ tạo ra." },
      eg: { en: "Watch a sleeping baby or a cat: its chest and belly rise and fall gently, again and again.",
            vi: "Nhìn em bé hay chú mèo đang ngủ: ngực và bụng nhấp nhô nhẹ nhàng, lặp đi lặp lại." },
      trap: { en: "The lungs have no muscles of their own. They cannot pull air in by themselves; the ribs and the diaphragm do the moving.",
              vi: "Phổi không có cơ riêng để tự kéo khí vào. Xương sườn và cơ hoành mới là thứ chuyển động." },
      anim: { kind: "cycle", cap: { en: "Breathing goes round and round, all day and night", vi: "Sự thở cứ lặp lại, suốt ngày đêm" }, token: "💨",
        items: [{ icon: "📥", en: "Breathe in", vi: "Hít vào" }, { icon: "🎈", en: "Chest gets bigger", vi: "Ngực to ra" }, { icon: "📤", en: "Breathe out", vi: "Thở ra" }, { icon: "📉", en: "Chest gets smaller", vi: "Ngực nhỏ lại" }] }
    },
    "1.3:5": {
      why: { en: "Gas particles hit the walls of their container and push on them: that is pressure. Squeeze the same particles into a smaller space and they hit the walls more often, so the pressure goes up. Give them more space and the pressure goes down. Breathing uses this rule.",
             vi: "Các hạt khí va vào thành bình và ép lên đó: đó là áp suất. Ép cùng số hạt vào chỗ nhỏ hơn thì chúng va vào thành nhiều hơn, nên áp suất tăng. Cho chúng nhiều chỗ hơn thì áp suất giảm. Sự thở dùng chính quy luật này." },
      eg: { en: "Put your finger over the end of a bicycle pump and push the handle: the air inside gets squashed and pushes back harder and harder.",
            vi: "Bịt ngón tay vào đầu bơm xe đạp rồi ấn cán bơm: không khí bên trong bị ép lại và đẩy ngược lại ngày càng mạnh." },
      ask: { q: { en: "You squeeze a closed plastic bottle of air. What happens to the pressure of the air inside?", vi: "Em bóp một chai nhựa đậy kín chứa không khí. Áp suất khí bên trong thay đổi thế nào?" },
             a: { en: "It increases, because the same air now has a smaller volume.", vi: "Nó tăng lên, vì cùng lượng khí giờ có thể tích nhỏ hơn." } },
      anim: { kind: "particles", squeeze: true, cap: { en: "Squeeze a gas into less space and its pressure rises", vi: "Ép chất khí vào chỗ nhỏ hơn thì áp suất tăng" },
        boxes: [{ state: "gas", en: "Air in a container", vi: "Không khí trong bình" }] }
    },
    "1.3:6": {
      why: { en: "Muscles can only pull, by getting shorter (contracting). The intercostal muscles pull the ribs up and out, like lifting a bucket handle. The diaphragm is a dome of muscle under the lungs; when it contracts it flattens and moves down. Both movements make the chest bigger.",
             vi: "Cơ chỉ có thể kéo, bằng cách ngắn lại (co). Cơ liên sườn kéo xương sườn lên trên và ra ngoài, như nhấc quai xô. Cơ hoành là một vòm cơ dưới phổi; khi co nó phẳng ra và hạ xuống. Cả hai chuyển động làm lồng ngực to ra." },
      eg: { en: "Lift the handle of a bucket from its side: it swings up and outwards. Your ribs move in a similar way when you breathe in.",
            vi: "Nhấc quai xô từ bên hông lên: quai đưa lên và ra ngoài. Xương sườn em chuyển động tương tự khi hít vào." },
      trap: { en: "When the diaphragm contracts it goes down, not up. 'Contract' means the muscle gets shorter, which pulls the dome flat.",
              vi: "Khi cơ hoành co, nó đi xuống chứ không đi lên. “Co” nghĩa là cơ ngắn lại, kéo vòm phẳng ra." },
      anim: { kind: "chain", cap: { en: "Breathing in, step by step", vi: "Hít vào, từng bước một" }, token: "💪",
        items: [{ icon: "💪", en: "Muscles contract", vi: "Cơ co" }, { icon: "🎈", en: "Chest volume up", vi: "Thể tích ngực tăng" }, { icon: "📉", en: "Pressure down", vi: "Áp suất giảm" }, { icon: "🌬️", en: "Air flows in", vi: "Không khí đi vào" }] }
    },
    "1.3:7": {
      why: { en: "When the chest gets bigger, the lungs stretch with it, so the air inside them has more room and its pressure drops below the pressure of the air outside. Air always moves from higher to lower pressure, so it rushes in down the trachea until the pressures are equal.",
             vi: "Khi lồng ngực to ra, phổi giãn theo, nên khí bên trong có thêm chỗ và áp suất của nó giảm xuống thấp hơn áp suất không khí bên ngoài. Không khí luôn đi từ nơi áp suất cao sang nơi áp suất thấp, nên nó tràn vào theo khí quản cho đến khi áp suất bằng nhau." },
      eg: { en: "Pull back the plunger of a syringe with its tip in water: the space inside gets bigger and water is pushed in to fill it.",
            vi: "Đặt đầu ống tiêm vào nước rồi kéo pít-tông: khoảng trống bên trong lớn ra và nước bị đẩy vào lấp đầy." },
      ask: { q: { en: "When you breathe in, is the pressure inside your lungs higher or lower than outside?", vi: "Khi hít vào, áp suất trong phổi cao hơn hay thấp hơn bên ngoài?" },
             a: { en: "Lower, which is why air moves in from outside.", vi: "Thấp hơn, vì thế không khí từ ngoài đi vào." } }
    },
    "1.3:8": {
      why: { en: "Breathing out at rest needs no pulling. The intercostal muscles and the diaphragm simply relax, which means they go back to their normal length. The ribs drop down under their own weight and the diaphragm springs back into its dome shape.",
             vi: "Thở ra lúc nghỉ ngơi không cần kéo. Cơ liên sườn và cơ hoành chỉ việc giãn, tức là trở lại độ dài bình thường. Xương sườn tự hạ xuống do sức nặng của chúng, còn cơ hoành bật trở lại hình vòm." },
      eg: { en: "Let go of a stretched hair tie and it goes back to its normal size by itself. Relaxed muscles return to their normal length in a similar way.",
            vi: "Thả tay khỏi chun buộc tóc đang kéo căng, nó tự trở về kích thước cũ. Cơ giãn ra cũng trở về độ dài bình thường theo cách tương tự." },
      trap: { en: "'Relax' does not mean the muscle pushes. Muscles cannot push; they just stop pulling and return to their normal length.",
              vi: "“Giãn” không có nghĩa là cơ đẩy. Cơ không đẩy được; chúng chỉ thôi kéo và trở lại độ dài bình thường." }
    },
    "1.3:9": {
      why: { en: "With the ribs down and the diaphragm domed again, the chest is smaller. The same air in the lungs now has less room, so its pressure rises above the pressure outside. Air moves from higher to lower pressure, so it is squeezed out up the trachea.",
             vi: "Khi xương sườn hạ xuống và cơ hoành vòm lại, lồng ngực nhỏ đi. Cùng lượng khí trong phổi giờ có ít chỗ hơn, nên áp suất tăng cao hơn bên ngoài. Không khí đi từ áp suất cao sang thấp, nên bị ép ra theo khí quản." },
      ask: { q: { en: "What makes the pressure in the lungs rise when you breathe out?", vi: "Điều gì làm áp suất trong phổi tăng khi em thở ra?" },
             a: { en: "The volume of the chest decreases, so the air inside is squeezed into less space.", vi: "Thể tích lồng ngực giảm, nên khí bên trong bị ép vào chỗ nhỏ hơn." } },
      eg: { en: "Squeeze a soft plastic bottle with its cap off: air rushes out of the top because you made the space inside smaller.",
            vi: "Bóp chai nhựa mềm đã mở nắp: không khí phụt ra ở miệng chai vì em đã làm khoảng trống bên trong nhỏ lại." },
      anim: { kind: "chain", cap: { en: "Breathing out, step by step", vi: "Thở ra, từng bước một" }, token: "😌",
        items: [{ icon: "😌", en: "Muscles relax", vi: "Cơ giãn" }, { icon: "📦", en: "Chest volume down", vi: "Thể tích ngực giảm" }, { icon: "📈", en: "Pressure up", vi: "Áp suất tăng" }, { icon: "💨", en: "Air squeezed out", vi: "Khí bị ép ra" }] }
    },
    "1.3:10": {
      why: { en: "Scientists use models to show how something works when the real thing is hidden. In this model, moving the plunger changes the space inside the syringe, and you can watch what the balloon does. Then you compare each part of the model with the body, and look for where the model is not quite like the real thing.",
             vi: "Các nhà khoa học dùng mô hình để cho thấy một thứ hoạt động thế nào khi vật thật bị che khuất. Trong mô hình này, kéo đẩy pít-tông làm thay đổi khoảng trống trong ống tiêm, và em quan sát quả bóng. Rồi em so từng bộ phận của mô hình với cơ thể, và tìm chỗ mô hình chưa giống thật." },
      trap: { en: "A model is never perfect. Finding what it cannot show is part of using it well, not a sign that the model is useless.",
              vi: "Mô hình không bao giờ hoàn hảo. Tìm ra điều nó không thể hiện được là một phần của việc dùng mô hình tốt, không có nghĩa mô hình vô dụng." },
      ask: { q: { en: "Why should you pull the plunger out slowly and steadily rather than with a jerk?", vi: "Vì sao nên kéo pít-tông ra từ từ, đều tay thay vì giật mạnh?" },
             a: { en: "So you can watch the balloon carefully as it changes, and so the model is not damaged.", vi: "Để quan sát kĩ quả bóng thay đổi thế nào, và để mô hình không bị hỏng." } }
    },
    // ───────────── 1.4 Respiration ─────────────
    "1.4:0": {
      why: { en: "Nothing happens without energy. Your muscles need it to move, your brain needs it to send electrical impulses along neurones while you think, and your body needs it to stay warm when the air around you is cold. All of this energy is released by respiration in your cells.",
             vi: "Không có năng lượng thì không việc gì xảy ra. Cơ cần năng lượng để chuyển động, não cần nó để gửi xung điện dọc nơ-ron khi em suy nghĩ, và cơ thể cần nó để giữ ấm khi không khí quanh em lạnh. Toàn bộ năng lượng này do hô hấp trong tế bào giải phóng." },
      eg: { en: "Even when you sit still doing a maths test, you are using energy: your brain is busy and your body is keeping at about the same warm temperature.",
            vi: "Ngay cả khi ngồi yên làm bài kiểm tra toán, em vẫn dùng năng lượng: não đang làm việc và cơ thể vẫn giữ ấm ở nhiệt độ gần như không đổi." },
      trap: { en: "You do not only use energy when you exercise. Thinking, keeping warm and even sleeping all need energy from respiration.",
              vi: "Không phải chỉ khi tập thể dục em mới dùng năng lượng. Suy nghĩ, giữ ấm và cả lúc ngủ đều cần năng lượng từ hô hấp." }
    },
    "1.4:1": {
      why: { en: "The energy in your body did not appear from nowhere: it came from the food you ate. Many foods give energy, but carbohydrates such as rice, bread and potatoes are especially good at it, which is why they make up a big part of most meals.",
             vi: "Năng lượng trong cơ thể không tự nhiên mà có: nó đến từ thức ăn em ăn. Nhiều loại thức ăn cho năng lượng, nhưng carbohydrate như cơm, bánh mì, khoai đặc biệt tốt, vì vậy chúng chiếm phần lớn trong hầu hết các bữa ăn." },
      eg: { en: "Runners often eat a big plate of rice or noodles the evening before a race, to fill up on carbohydrates.",
            vi: "Vận động viên chạy thường ăn một đĩa cơm hoặc mì lớn vào tối trước cuộc đua để nạp đầy carbohydrate." },
      ask: { q: { en: "Name two foods rich in carbohydrate that people in Việt Nam eat every day.", vi: "Kể tên hai thức ăn giàu carbohydrate mà người Việt Nam ăn hằng ngày." },
             a: { en: "For example rice, noodles (phở, bún), bread (bánh mì), sweet potatoes or cassava.", vi: "Ví dụ cơm, phở, bún, bánh mì, khoai lang hoặc sắn." } }
    },
    "1.4:2": {
      why: { en: "A grain of rice is far too big to get into a cell. The digestive system breaks carbohydrates down into a small sugar called glucose. Glucose is small enough to pass into the blood, and the blood carries it to every cell, ready to be used.",
             vi: "Một hạt cơm quá to để vào được tế bào. Hệ tiêu hóa phân giải carbohydrate thành một loại đường nhỏ gọi là glucose. Glucose đủ nhỏ để đi vào máu, và máu chở nó đến từng tế bào, sẵn sàng để sử dụng." },
      eg: { en: "Chew a piece of plain bread slowly for a minute: it starts to taste a little sweet, because the carbohydrate is already being broken down into sugar.",
            vi: "Nhai chậm một miếng bánh mì không trong một phút: em thấy hơi ngọt, vì carbohydrate đã bắt đầu được phân giải thành đường." },
      ask: { q: { en: "How does glucose get from your small intestine to a muscle cell in your leg?", vi: "Glucose đi từ ruột non đến một tế bào cơ ở chân em bằng cách nào?" },
             a: { en: "It passes into the blood, and the blood carries it to the leg muscle cell.", vi: "Nó đi vào máu, và máu chở nó đến tế bào cơ ở chân." } },
      anim: { kind: "chain", cap: { en: "From a bowl of rice to the energy a cell uses", vi: "Từ bát cơm đến năng lượng tế bào dùng" }, token: "🍬",
        items: [{ icon: "🍚", en: "Carbohydrate food", vi: "Thức ăn carbohydrate" }, { icon: "🍬", en: "Glucose", vi: "Glucose" }, { icon: "🩸", en: "Blood", vi: "Máu" }, { icon: "🧫", en: "Every cell", vi: "Mọi tế bào" }],
        arrows: [{ en: "digested", vi: "tiêu hóa" }, { en: "into blood", vi: "vào máu" }, { en: "delivered", vi: "được giao" }] }
    },
    "1.4:3": {
      why: { en: "Energy in a store does nothing until it is released and transferred. Glucose is a chemical energy store, like a battery that has not been connected. The cell must first unlock the energy from the glucose, and only then can it be used to make things happen.",
             vi: "Năng lượng trong kho không làm được gì cho đến khi được giải phóng và truyền đi. Glucose là kho năng lượng hóa học, giống viên pin chưa được nối mạch. Tế bào phải mở khóa năng lượng từ glucose trước, rồi mới dùng nó để làm việc được." },
      eg: { en: "Money in a piggy bank cannot buy anything until you take it out. The energy in glucose is the same: it must be released first.",
            vi: "Tiền trong heo đất chưa mua được gì cho đến khi em lấy ra. Năng lượng trong glucose cũng thế: phải được giải phóng trước." },
      trap: { en: "Eating sugar does not give your muscles energy straight away. The glucose must be carried to the cells and respired before its energy can be used.",
              vi: "Ăn đường không cho cơ năng lượng ngay lập tức. Glucose phải được chở đến tế bào và qua hô hấp thì năng lượng mới dùng được." }
    },
    "1.4:4": {
      why: { en: "Mitochondria are the parts of a cell where respiration releases energy from glucose. A cell that does a lot of work needs a lot of energy, so it has many mitochondria. Most cells contain lots of them, but they are so small that you need a very good microscope to see them.",
             vi: "Ti thể là bộ phận của tế bào, nơi hô hấp giải phóng năng lượng từ glucose. Tế bào làm nhiều việc cần nhiều năng lượng, nên có nhiều ti thể. Hầu hết tế bào có rất nhiều ti thể, nhưng chúng nhỏ đến mức cần kính hiển vi rất tốt mới thấy." },
      eg: { en: "Think of a factory with many small power stations inside. Each mitochondrion is one of those power stations.",
            vi: "Hãy nghĩ đến một nhà máy có nhiều trạm phát điện nhỏ bên trong. Mỗi ti thể là một trạm như thế." },
      trap: { en: "Mitochondria do not make energy out of nothing. They release energy that was already stored in glucose.",
              vi: "Ti thể không tạo ra năng lượng từ hư không. Chúng giải phóng năng lượng vốn đã dự trữ trong glucose." },
      anim: { kind: "zoom", cap: { en: "Zooming in to where respiration happens", vi: "Phóng to đến nơi hô hấp diễn ra" },
        levels: [{ icon: "🧍", en: "Body", vi: "Cơ thể" }, { icon: "💪", en: "Muscle", vi: "Cơ" }, { icon: "🧫", en: "Muscle cell", vi: "Tế bào cơ" }, { icon: "🔋", en: "Mitochondrion", vi: "Ti thể" }] }
    },
    "1.4:5": {
      why: { en: "The word equation is a short way to tell the story of respiration. On the left are the substances the cell uses up; on the right are the new substances made. Some of the energy that was stored in the glucose is released along the way, and that is the whole point of the reaction.",
             vi: "Phương trình chữ là cách viết ngắn gọn câu chuyện của hô hấp. Bên trái là các chất tế bào dùng hết; bên phải là các chất mới tạo ra. Trên đường đi, một phần năng lượng dự trữ trong glucose được giải phóng, và đó chính là mục đích của phản ứng." },
      trap: { en: "Energy is not a substance, so it is not written as one of the chemicals in the equation. It is released by the reaction.",
              vi: "Năng lượng không phải là một chất, nên không viết như một chất trong phương trình. Nó được giải phóng nhờ phản ứng." },
      ask: { q: { en: "Which gas in the respiration equation comes from the air you breathe in?", vi: "Chất khí nào trong phương trình hô hấp đến từ không khí em hít vào?" },
             a: { en: "Oxygen. That is why it is called aerobic respiration.", vi: "Oxygen. Vì thế nó được gọi là hô hấp hiếu khí." } },
      anim: { kind: "react", cap: { en: "Aerobic respiration in a mitochondrion", vi: "Hô hấp hiếu khí trong ti thể" },
        in: [{ icon: "🍬", en: "Glucose", vi: "Glucose" }, { icon: "🫧", en: "Oxygen", vi: "Oxygen" }],
        out: [{ icon: "♻️", en: "Carbon dioxide", vi: "Carbon dioxide" }, { icon: "💧", en: "Water", vi: "Nước" }],
        arrow: { en: "energy out", vi: "nhả năng lượng" }, signs: ["heat"] }
    },
    "1.4:6": {
      why: { en: "If all the energy in glucose came out at once, it would be like a small explosion, and most of it would be wasted as heat. Instead, respiration releases the energy in many small steps. The cell gets just as much as it needs, when it needs it.",
             vi: "Nếu toàn bộ năng lượng trong glucose thoát ra cùng lúc, nó sẽ giống một vụ nổ nhỏ, và phần lớn bị phí thành nhiệt. Thay vào đó, hô hấp giải phóng năng lượng qua nhiều bước nhỏ. Tế bào nhận vừa đủ lượng cần, đúng lúc cần." },
      eg: { en: "Burning a whole bag of charcoal at once gives a huge flash of heat. Burning it slowly in a stove cooks the rice properly. Cells 'burn' glucose the slow, controlled way.",
            vi: "Đốt cả bao than một lúc cho một luồng nhiệt khổng lồ. Đốt từ từ trong bếp thì nấu chín được nồi cơm. Tế bào “đốt” glucose theo cách chậm và có kiểm soát." },
      trap: { en: "Respiration is not the same as burning, even though both use oxygen. Burning releases energy all at once, with flames; respiration releases it bit by bit, with no flames.",
              vi: "Hô hấp không giống sự cháy, dù cả hai đều dùng oxygen. Sự cháy giải phóng năng lượng một lúc, có lửa; hô hấp giải phóng từng chút, không có lửa." }
    },
    "1.4:7": {
      why: { en: "Every energy transfer wastes some energy as heat; no transfer is perfect. In respiration, energy stored in glucose is passed on for the cell to use, and some of it ends up as heat. That is why living, respiring things are slightly warmer than their surroundings.",
             vi: "Mỗi lần truyền năng lượng đều có một phần bị hao phí thành nhiệt; không lần truyền nào hoàn hảo. Trong hô hấp, năng lượng dự trữ trong glucose được chuyển cho tế bào dùng, và một phần trở thành nhiệt. Vì thế các vật sống đang hô hấp ấm hơn xung quanh một chút." },
      eg: { en: "A crowded classroom gets warm even with the windows open: forty bodies are all respiring and giving out heat.",
            vi: "Lớp học đông người trở nên ấm dù mở cửa sổ: bốn mươi cơ thể đều đang hô hấp và tỏa nhiệt." },
      ask: { q: { en: "Why do you feel hot after running, even on a cool day?", vi: "Vì sao em thấy nóng sau khi chạy, kể cả vào ngày mát trời?" },
             a: { en: "Your muscle cells respire faster to release more energy, and some of that energy becomes heat.", vi: "Tế bào cơ hô hấp nhanh hơn để giải phóng nhiều năng lượng hơn, và một phần năng lượng đó thành nhiệt." } },
      anim: { kind: "chain", cap: { en: "Where the energy in glucose goes", vi: "Năng lượng trong glucose đi đâu" }, token: "⚡",
        items: [{ icon: "🍬", en: "Energy in glucose", vi: "Năng lượng trong glucose" }, { icon: "🔋", en: "Respiration", vi: "Hô hấp" }, { icon: "🏃", en: "Used by the cell", vi: "Tế bào sử dụng" }, { icon: "🌡️", en: "Some lost as heat", vi: "Một phần thành nhiệt" }] }
    },
    "1.4:8": {
      why: { en: "A seed looks lifeless, but it is alive. When it starts to germinate it builds a root and a shoot, and building new cells takes a lot of energy. So a germinating seed respires fast, and that releases heat that you can measure with a thermometer.",
             vi: "Hạt trông như không sống, nhưng thật ra nó sống. Khi bắt đầu nảy mầm, hạt tạo rễ và chồi, và tạo tế bào mới tốn rất nhiều năng lượng. Vì vậy hạt nảy mầm hô hấp nhanh, và tỏa ra nhiệt mà em đo được bằng nhiệt kế." },
      eg: { en: "A big sack of germinating bean sprouts (giá đỗ) feels warm in the middle – the seeds are respiring.",
            vi: "Bao giá đỗ đang ủ sờ vào giữa thấy ấm – các hạt đang hô hấp." },
      trap: { en: "Plants respire all the time, day and night, just like animals. Respiration is not something only animals do.",
              vi: "Cây hô hấp liên tục, cả ngày lẫn đêm, giống như động vật. Hô hấp không phải chỉ động vật mới có." }
    },
    "1.4:9": {
      why: { en: "To be sure the heat comes from respiration, the two flasks must be the same in every way except one: live seeds or dead seeds. Dead seeds cannot respire. The insulation keeps heat in, so a small warming can be measured, and regular readings show how the temperature changes over time.",
             vi: "Để chắc chắn nhiệt đến từ hô hấp, hai bình phải giống nhau mọi mặt trừ một: hạt sống hay hạt chết. Hạt chết không hô hấp được. Lớp cách nhiệt giữ nhiệt lại, nên đo được cả sự ấm lên nhỏ, và các lần đo đều đặn cho thấy nhiệt độ thay đổi theo thời gian." },
      eg: { en: "Testing two phone chargers fairly means the same phone, the same cable and the same starting battery – only the charger changes.",
            vi: "So sánh hai củ sạc điện thoại công bằng nghĩa là cùng điện thoại, cùng dây, cùng mức pin ban đầu – chỉ thay củ sạc." },
      ask: { q: { en: "Why are the flasks wrapped in insulating material?", vi: "Vì sao các bình được bọc vật liệu cách nhiệt?" },
             a: { en: "To stop heat escaping to the surroundings, so the small amount of heat from the seeds stays in and can be measured.", vi: "Để nhiệt không thoát ra ngoài, nên lượng nhiệt nhỏ từ hạt được giữ lại và đo được." } }
    },
    "1.4:10": {
      why: { en: "Warm objects give off heat that our eyes cannot see. A thermal camera detects it and paints each temperature a different colour on a thermogram, using a colour scale. This lets you compare how warm different objects are, just by looking.",
             vi: "Vật ấm tỏa ra nhiệt mà mắt ta không thấy. Camera nhiệt thu nhận nhiệt đó và tô mỗi nhiệt độ một màu khác nhau trên ảnh nhiệt, theo một thang màu. Nhờ vậy em so sánh được độ ấm của các vật chỉ bằng cách nhìn." },
      eg: { en: "At some airports, thermal cameras check passengers for a fever: a person with a high temperature shows up in a 'hotter' colour.",
            vi: "Ở một số sân bay, camera nhiệt kiểm tra hành khách có sốt không: người có nhiệt độ cao hiện lên bằng màu “nóng” hơn." },
      trap: { en: "The colours on a thermogram are not the real colours of the objects. They are only a code for temperature – always read the colour scale.",
              vi: "Màu trên ảnh nhiệt không phải màu thật của vật. Chúng chỉ là mã cho nhiệt độ – luôn đọc thang màu đi kèm." }
    },
    "1.4:11": {
      why: { en: "The two words sound alike, so people mix them up. Breathing is a movement of muscles that moves air into and out of the lungs. Respiration is a chemical reaction inside every cell that releases energy from glucose. Breathing supplies the oxygen; respiration uses it.",
             vi: "Hai từ nghe giống nhau nên người ta hay nhầm. Sự thở là chuyển động của cơ, đưa không khí vào và ra khỏi phổi. Hô hấp tế bào là phản ứng hóa học trong mọi tế bào, giải phóng năng lượng từ glucose. Sự thở cung cấp oxygen; hô hấp sử dụng nó." },
      eg: { en: "Breathing is like a lorry bringing coal to a factory; respiration is the factory using the coal to make power.",
            vi: "Sự thở giống chiếc xe tải chở than đến nhà máy; hô hấp là nhà máy dùng than để tạo ra điện." },
      ask: { q: { en: "Does a germinating seed breathe? Does it respire?", vi: "Hạt đang nảy mầm có thở không? Có hô hấp không?" },
             a: { en: "It does not breathe (it has no lungs or breathing movements), but it does respire.", vi: "Nó không thở (không có phổi hay cử động thở), nhưng nó có hô hấp." } },
      anim: { kind: "sort", cap: { en: "Is it about breathing or about respiration?", vi: "Đó là sự thở hay hô hấp tế bào?" },
        bins: [{ icon: "🌬️", en: "Breathing", vi: "Sự thở" }, { icon: "⚗️", en: "Respiration", vi: "Hô hấp tế bào" }],
        items: [{ icon: "🦴", en: "Ribs move", vi: "Sườn nâng lên", bin: 0 }, { icon: "🫁", en: "Air into lungs", vi: "Khí vào phổi", bin: 0 }, { icon: "⬇️", en: "Diaphragm moves", vi: "Cơ hoành cử động", bin: 0 },
                { icon: "🔋", en: "In mitochondria", vi: "Trong ti thể", bin: 1 }, { icon: "🍬", en: "Uses glucose", vi: "Dùng glucose", bin: 1 }, { icon: "⚡", en: "Releases energy", vi: "Nhả năng lượng", bin: 1 }] }
    },

    // ───────────── 1.5 Blood ─────────────
    "1.5:0": {
      why: { en: "Respiration needs a steady supply of glucose and oxygen, and it makes carbon dioxide and water that must not pile up. Cells cannot travel to fetch things, so the blood does it. The heart pumps all the time, keeping the blood moving round the body inside blood vessels.",
             vi: "Hô hấp cần nguồn glucose và oxygen đều đặn, và tạo ra carbon dioxide cùng nước không được để ứ lại. Tế bào không đi lấy được, nên máu làm việc đó. Tim bơm liên tục, giữ cho máu chảy khắp cơ thể bên trong các mạch máu." },
      eg: { en: "A city needs lorries bringing food in and rubbish trucks taking waste away, every single day. Blood does both jobs for your cells.",
            vi: "Thành phố cần xe chở thực phẩm vào và xe rác chở rác đi, ngày nào cũng vậy. Máu làm cả hai việc đó cho tế bào." },
      ask: { q: { en: "Name two things blood brings to a cell for respiration.", vi: "Kể hai thứ máu mang đến tế bào cho hô hấp." },
             a: { en: "Glucose and oxygen.", vi: "Glucose và oxygen." } }
    },
    "1.5:1": {
      why: { en: "Blood looks like one red liquid, but it is a mixture. Under a microscope you can see what it is made of: a very pale yellow liquid, the plasma, with lots of cells floating in it.",
             vi: "Máu trông như một chất lỏng đỏ, nhưng thật ra là hỗn hợp. Dưới kính hiển vi, em thấy nó gồm: một chất lỏng màu vàng rất nhạt là huyết tương, và rất nhiều tế bào nổi trong đó." },
      eg: { en: "Bubble tea is a liquid with pearls floating in it. Blood is a pale yellow liquid with cells floating in it.",
            vi: "Trà sữa trân châu là chất lỏng có hạt trân châu nổi trong đó. Máu là chất lỏng vàng nhạt có tế bào nổi trong đó." },
      trap: { en: "Plasma is not red. The red colour of blood comes from the red blood cells, not from the liquid part.",
              vi: "Huyết tương không màu đỏ. Màu đỏ của máu là do hồng cầu, không phải do phần lỏng." }
    },
    "1.5:2": {
      why: { en: "Red blood cells are tiny, but there are enormous numbers of them: about 5 million in every 1 cm³ of blood, and at least 20 trillion in an adult. So many red cells packed together are what make blood look red.",
             vi: "Hồng cầu rất nhỏ nhưng số lượng khổng lồ: khoảng 5 triệu trong mỗi 1 cm³ máu, và ít nhất 20 nghìn tỉ ở người trưởng thành. Chính vô số hồng cầu xếp sát nhau làm máu có màu đỏ." },
      eg: { en: "One grain of red sand looks pale, but a whole beach of it looks deep red. One red cell is faint; billions together look strongly red.",
            vi: "Một hạt cát đỏ trông nhạt màu, nhưng cả bãi cát đỏ thì đỏ đậm. Một hồng cầu thì mờ nhạt; hàng tỉ hồng cầu cùng nhau thì đỏ rực." },
      ask: { q: { en: "About how many red blood cells are there in 2 cm³ of blood?", vi: "Trong 2 cm³ máu có khoảng bao nhiêu hồng cầu?" },
             a: { en: "About 10 million (5 million in each 1 cm³, so 2 × 5 million).", vi: "Khoảng 10 triệu (mỗi 1 cm³ có 5 triệu, nên 2 × 5 triệu)." } }
    },
    "1.5:3": {
      why: { en: "White blood cells are much rarer than red cells, and they look different. They have a nucleus, which the red cells do not, and some kinds are bigger. In a photo the blood is stained with dye, so the white cells are not white at all: their nuclei show up dark purple.",
             vi: "Bạch cầu ít hơn hồng cầu rất nhiều và trông khác hẳn. Chúng có nhân, còn hồng cầu thì không, và một số loại to hơn. Trong ảnh, máu được nhuộm màu nên bạch cầu không hề trắng: nhân của chúng hiện lên màu tím đậm." },
      trap: { en: "'White' blood cells are not white in a stained photo. Look for the nucleus, not the colour, to tell them apart from red cells.",
              vi: "“Bạch cầu” không có màu trắng trong ảnh đã nhuộm. Hãy tìm nhân, chứ không nhìn màu, để phân biệt với hồng cầu." },
      ask: { q: { en: "You see a cell with a large dark purple nucleus in a stained blood photo. Which kind of blood cell is it?", vi: "Trong ảnh máu đã nhuộm, em thấy một tế bào có nhân lớn màu tím đậm. Đó là loại tế bào máu nào?" },
             a: { en: "A white blood cell, because red blood cells have no nucleus.", vi: "Bạch cầu, vì hồng cầu không có nhân." } },
      anim: { kind: "sort", cap: { en: "Sort the features: red cell or white cell?", vi: "Xếp đặc điểm: hồng cầu hay bạch cầu?" },
        bins: [{ icon: "🔴", en: "Red blood cell", vi: "Hồng cầu" }, { icon: "⚪", en: "White blood cell", vi: "Bạch cầu" }],
        items: [{ icon: "🚫", en: "No nucleus", vi: "Không có nhân", bin: 0 }, { icon: "🟥", en: "Haemoglobin", vi: "Hemoglobin", bin: 0 }, { icon: "🫧", en: "Carries oxygen", vi: "Chở oxygen", bin: 0 },
                { icon: "🟣", en: "Has a nucleus", vi: "Có nhân", bin: 1 }, { icon: "🧷", en: "Makes antibodies", vi: "Tiết kháng thể", bin: 1 }, { icon: "🦠", en: "Fights pathogens", vi: "Chống mầm bệnh", bin: 1 }] }
    },
    "1.5:4": {
      why: { en: "Plasma is mostly water, and many substances dissolve in water. So plasma can carry dissolved glucose from the digestive system to the cells, and dissolved carbon dioxide from the cells to the lungs. It also carries all the blood cells along with it.",
             vi: "Huyết tương chủ yếu là nước, và nhiều chất hòa tan được trong nước. Vì vậy huyết tương chở được glucose hòa tan từ hệ tiêu hóa đến tế bào, và carbon dioxide hòa tan từ tế bào về phổi. Nó cũng cuốn theo mọi tế bào máu." },
      eg: { en: "Stir sugar into iced tea and it disappears, but every sip tastes sweet: the sugar is carried all through the water. Plasma carries glucose in the same way.",
            vi: "Khuấy đường vào trà đá, đường biến mất nhưng ngụm nào cũng ngọt: đường được nước mang đi khắp nơi. Huyết tương chở glucose theo cách tương tự." },
      trap: { en: "Dissolved does not mean gone. You cannot see the glucose in plasma, but it is still there, still holding its store of energy.",
              vi: "Hòa tan không có nghĩa là biến mất. Em không thấy glucose trong huyết tương, nhưng nó vẫn ở đó, vẫn giữ kho năng lượng của mình." },
      anim: { kind: "chain", cap: { en: "Carbon dioxide's trip in the plasma", vi: "Hành trình của carbon dioxide trong huyết tương" }, token: "♻️",
        items: [{ icon: "🧫", en: "Respiring cell", vi: "Tế bào đang hô hấp" }, { icon: "💧", en: "Dissolves in plasma", vi: "Hòa tan vào huyết tương" }, { icon: "🫁", en: "Lungs", vi: "Phổi" }, { icon: "😮‍💨", en: "Breathed out", vi: "Được thở ra" }] }
    },
    "1.5:5": {
      why: { en: "Most cells are built for many jobs, but a red blood cell is built for one: carrying oxygen. Its cytoplasm is packed with haemoglobin, the red pigment that holds oxygen. There is no nucleus and there are no mitochondria, so almost all the space inside is used for haemoglobin.",
             vi: "Phần lớn tế bào được “thiết kế” cho nhiều việc, còn hồng cầu chỉ cho một việc: chở oxygen. Tế bào chất của nó chứa đầy hemoglobin, sắc tố đỏ giữ oxygen. Không có nhân, không có ti thể, nên gần như mọi chỗ bên trong đều dành cho hemoglobin." },
      eg: { en: "A delivery van has no kitchen or beds inside – all the space is for parcels. A red blood cell is like that: all the space is for haemoglobin.",
            vi: "Xe tải giao hàng không có bếp hay giường bên trong – mọi chỗ đều để chở hàng. Hồng cầu cũng vậy: mọi chỗ đều để chứa hemoglobin." },
      ask: { q: { en: "Which substance in red blood cells gives blood its red colour?", vi: "Chất nào trong hồng cầu làm máu có màu đỏ?" },
             a: { en: "Haemoglobin.", vi: "Hemoglobin." } }
    },
    "1.5:6": {
      why: { en: "In the lungs there is a lot of oxygen, so oxygen diffuses into the blood and then into the red blood cells. There it joins onto haemoglobin to make oxyhaemoglobin. This is bright red, which is why blood coming from the lungs is a brighter red than blood returning from the body.",
             vi: "Ở phổi có nhiều oxygen, nên oxygen khuếch tán vào máu rồi vào hồng cầu. Ở đó nó gắn với hemoglobin tạo thành oxyhemoglobin. Chất này màu đỏ tươi, vì thế máu từ phổi đi ra đỏ tươi hơn máu từ cơ thể trở về." },
      trap: { en: "Oxyhaemoglobin is not a new kind of cell. It is haemoglobin with oxygen joined on; when the oxygen leaves, it is haemoglobin again.",
              vi: "Oxyhemoglobin không phải là một loại tế bào mới. Đó là hemoglobin có gắn oxygen; khi oxygen rời đi, nó lại là hemoglobin." },
      ask: { q: { en: "Where in the body does haemoglobin turn into oxyhaemoglobin?", vi: "Hemoglobin biến thành oxyhemoglobin ở đâu trong cơ thể?" },
             a: { en: "In the lungs, where oxygen diffuses into the red blood cells.", vi: "Ở phổi, nơi oxygen khuếch tán vào hồng cầu." } },
      anim: { kind: "react", cap: { en: "In the lungs: haemoglobin picks up oxygen", vi: "Ở phổi: hemoglobin nhận oxygen" },
        in: [{ icon: "🟥", en: "Haemoglobin", vi: "Hemoglobin" }, { icon: "🫧", en: "Oxygen", vi: "Oxygen" }],
        out: [{ icon: "✨", en: "Oxyhaemoglobin", vi: "Oxyhemoglobin" }], arrow: { en: "in the lungs", vi: "ở phổi" }, signs: ["colour"] }
    },
    "1.5:7": {
      why: { en: "Oxyhaemoglobin holds oxygen firmly where oxygen is plentiful, in the lungs, but lets it go where oxygen is scarce, near respiring cells. The released oxygen diffuses into the cells. The blood, now low in oxygen, goes back to the lungs to load up again, round and round.",
             vi: "Oxyhemoglobin giữ chặt oxygen ở nơi nhiều oxygen là phổi, nhưng nhả nó ra ở nơi thiếu oxygen, gần các tế bào đang hô hấp. Oxygen được nhả ra khuếch tán vào tế bào. Máu, giờ ít oxygen, quay về phổi để nhận thêm, cứ thế xoay vòng." },
      eg: { en: "A water tanker fills up at the river and empties at the dry fields, then drives back to the river to fill up again.",
            vi: "Xe bồn chở nước lấy nước ở sông, xả ở cánh đồng khô, rồi chạy về sông lấy nước tiếp." },
      ask: { q: { en: "Why does blood go back to the lungs after it has delivered its oxygen?", vi: "Vì sao máu quay lại phổi sau khi đã giao oxygen?" },
             a: { en: "To pick up more oxygen, so it can keep supplying the respiring cells.", vi: "Để nhận thêm oxygen, nhờ đó tiếp tục cung cấp cho các tế bào đang hô hấp." } },
      anim: { kind: "cycle", cap: { en: "Red blood cells go round, loading and unloading oxygen", vi: "Hồng cầu đi vòng tròn, nhận rồi nhả oxygen" }, token: "🔴",
        items: [{ icon: "🫁", en: "Lungs", vi: "Phổi" }, { icon: "✨", en: "Rich in oxygen", vi: "Giàu oxygen" }, { icon: "🧫", en: "Respiring cells", vi: "Tế bào hô hấp" }, { icon: "🩸", en: "Low in oxygen", vi: "Ít oxygen" }],
        arrows: [{ en: "loads O₂", vi: "nhận O₂" }, { en: "travels", vi: "đi khắp" }, { en: "gives up O₂", vi: "nhả O₂" }, { en: "returns", vi: "quay về" }] }
    },
    "1.5:8": {
      why: { en: "Each feature of a red blood cell helps its one job. No nucleus leaves extra room for haemoglobin. No mitochondria means it does not use up the oxygen it carries. Being small lets it slip through the narrowest capillaries, right up close to the air sacs and the cells that need oxygen.",
             vi: "Mỗi đặc điểm của hồng cầu đều giúp công việc duy nhất của nó. Không nhân để thêm chỗ cho hemoglobin. Không ti thể nên không tự dùng hết oxygen nó chở. Kích thước nhỏ giúp nó lọt qua mao mạch hẹp nhất, đến sát túi khí và các tế bào cần oxygen." },
      eg: { en: "In the narrow alleys (hẻm) of Sài Gòn, a small motorbike can reach every door, but a truck cannot. Small red cells reach every cell through tiny capillaries.",
            vi: "Trong những con hẻm nhỏ ở Sài Gòn, xe máy đến được từng nhà, còn xe tải thì không. Hồng cầu nhỏ đến được mọi tế bào qua các mao mạch li ti." },
      trap: { en: "Having no nucleus is not a fault in a red blood cell. It is part of what makes it so good at carrying oxygen.",
              vi: "Không có nhân không phải là khuyết điểm của hồng cầu. Đó là một phần lý do nó chở oxygen giỏi đến vậy." }
    },
    "1.5:9": {
      why: { en: "Some bacteria and viruses cause disease when they get into the body; these are pathogens. White blood cells are the body's defenders against them. They are easy to spot because they always have a nucleus, and some kinds are bigger than red blood cells.",
             vi: "Một số vi khuẩn và virus gây bệnh khi vào cơ thể; chúng là mầm bệnh. Bạch cầu là lực lượng bảo vệ cơ thể chống lại chúng. Bạch cầu dễ nhận ra vì luôn có nhân, và một số loại to hơn hồng cầu." },
      trap: { en: "Not all bacteria are pathogens. Only those that cause disease are called pathogens; many bacteria are harmless or even helpful.",
              vi: "Không phải vi khuẩn nào cũng là mầm bệnh. Chỉ những loại gây bệnh mới gọi là mầm bệnh; nhiều vi khuẩn vô hại, thậm chí có ích." },
      ask: { q: { en: "What is a pathogen?", vi: "Mầm bệnh là gì?" },
             a: { en: "A microorganism, such as some bacteria or viruses, that causes disease when it gets into the body.", vi: "Một vi sinh vật, như một số vi khuẩn hay virus, gây bệnh khi vào cơ thể." } }
    },
    "1.5:10": {
      why: { en: "Some white blood cells can change shape. When one meets a pathogen, it pushes out 'fingers' of cytoplasm that flow round the pathogen until it is trapped inside the cell. Then the white cell makes chemicals that kill and digest it.",
             vi: "Một số bạch cầu có thể thay đổi hình dạng. Khi gặp mầm bệnh, nó vươn ra những “ngón tay” tế bào chất bao quanh mầm bệnh cho đến khi nhốt được nó bên trong tế bào. Rồi bạch cầu tiết ra chất giết và tiêu hóa mầm bệnh." },
      eg: { en: "It is like a hand closing round a ball until the ball is completely hidden, then squeezing it.",
            vi: "Giống như bàn tay khép quanh quả bóng cho đến khi che kín hoàn toàn, rồi bóp nát nó." },
      ask: { q: { en: "Why is it useful that these white blood cells can change shape?", vi: "Vì sao việc những bạch cầu này thay đổi được hình dạng lại có ích?" },
             a: { en: "So they can wrap round a pathogen and take it inside to kill and digest it.", vi: "Để chúng bao quanh được mầm bệnh và đưa vào bên trong để giết và tiêu hóa nó." } },
      anim: { kind: "chain", cap: { en: "A white blood cell catches a pathogen", vi: "Một bạch cầu bắt mầm bệnh" }, token: "🦠",
        items: [{ icon: "🦠", en: "Pathogen nearby", vi: "Mầm bệnh ở gần" }, { icon: "🫳", en: "Cell wraps round it", vi: "Bạch cầu bao lấy nó" }, { icon: "💥", en: "Pathogen digested", vi: "Mầm bệnh bị tiêu hóa" }] }
    },
    "1.5:11": {
      why: { en: "Other white blood cells make antibodies. Each kind of antibody fits only one kind of pathogen, like a key fits one lock. Antibodies stick to the pathogen and either kill it or clump many pathogens together. Clumped pathogens cannot move, so other white cells catch them easily.",
             vi: "Các bạch cầu khác tiết ra kháng thể. Mỗi loại kháng thể chỉ khớp với một loại mầm bệnh, như chìa khóa chỉ mở một ổ. Kháng thể bám vào mầm bệnh rồi giết nó hoặc dính nhiều mầm bệnh thành chùm. Bị dính chùm, mầm bệnh không di chuyển được nên bạch cầu khác dễ bắt." },
      eg: { en: "Clumping is like tying the shoelaces of many runners together: none of them can run away, and they are easy to catch.",
            vi: "Dính chùm giống như buộc dây giày của nhiều người chạy vào nhau: không ai chạy thoát được, và rất dễ bắt." },
      trap: { en: "One antibody does not work against every pathogen. A different pathogen needs a different kind of antibody.",
              vi: "Một loại kháng thể không chống được mọi mầm bệnh. Mầm bệnh khác cần loại kháng thể khác." },
      anim: { kind: "chain", cap: { en: "Antibodies clump pathogens together", vi: "Kháng thể làm mầm bệnh dính chùm" }, token: "🧷",
        items: [{ icon: "⚪", en: "White cell", vi: "Bạch cầu" }, { icon: "🧷", en: "Antibodies made", vi: "Tiết ra kháng thể" }, { icon: "🦠", en: "Pathogens clumped", vi: "Mầm bệnh dính chùm" }, { icon: "🫳", en: "Caught and killed", vi: "Bị bắt và tiêu diệt" }] }
    }
  }
});
