// ⚡ Ôn cấp tốc — "🎈 Hiểu nhanh bằng ví dụ": each topic explained with an everyday picture, then the science idea.
// Part A: how to answer, Biology, Chemistry. Stored as c.explain[topicId] so files can load in any order.
// Voice: a kind teacher talking to "em"; flowing sentences joined by "nên / vì vậy", not arrows.
window.GAME_CRAM = window.GAME_CRAM || [];
(function () {
  const T = function (vi, en) { return { vi: vi, en: en }; };
  const X = function (icon, tvi, ten, bvi, ben) { return { icon: icon, t: T(tvi, ten), b: T(bvi, ben) }; };
  let c = window.GAME_CRAM.find(function (x) { return x.id === "prog7"; });
  if (!c) { c = { id: "prog7", book: "s7", topics: [] }; window.GAME_CRAM.push(c); }
  c.explain = Object.assign(c.explain || {}, {
    how: [
      X("🎯", "Barem chấm giống một danh sách để tick", "A mark scheme is like a tick list",
        "Thầy cô chấm bài sẽ đọc bài của em và tìm từng ý có trong barem, thấy ý nào thì tick ý đó. Câu 3 điểm mà em chỉ viết một ý, dù dài, cũng chỉ được 1 tick. Vì vậy em hãy viết **đủ số ý bằng số điểm**, mỗi ý tách riêng, có thể đánh số 1, 2, 3 cho rõ.",
        "The examiner reads your answer and looks for each point on the list, ticking the ones you made. If a 3-mark question gets one long point, it still gets only 1 tick. So write **as many points as there are marks**, each one separate — you can even number them 1, 2, 3."),
      X("⚽", "Mô tả và giải thích — giống kể chuyện trận bóng", "Describe and explain — like telling a football story",
        "**Mô tả** là kể lại chuyện gì đã xảy ra, ví dụ «Đội A ghi 2 bàn ở những phút cuối». **Giải thích** là nói vì sao, ví dụ «vì hậu vệ đội B đã mệt». Trong khoa học cũng vậy: «nhiệt độ tăng 24 °C» là mô tả, còn «vì phản ứng trung hoà toả nhiệt» là giải thích.",
        "**Describing** is saying what happened: «Team A scored 2 late goals». **Explaining** is saying why: «because team B's defenders were tired». Science works the same way: «the temperature rose by 24 °C» describes, and «because neutralisation gives out heat» explains."),
      X("🧩", "Câu chuyện mới, kiến thức cũ", "A new story, old knowledge",
        "Câu «Suggest» hay kể một chuyện em chưa gặp bao giờ, như con dơi, núi lửa hay cái ao. Đừng lo! Kiến thức vẫn là bài em đã học. Em tự hỏi: «Chuyện này giống bài nào nhỉ?» — con dơi là bài tiếng vang, cái ao là bài chuỗi thức ăn — rồi dùng bài đó để trả lời.",
        "«Suggest» questions often tell a story you have never met, like a bat, a volcano or a pond. Don't worry! The science is still from your lessons. Ask yourself: «Which lesson is this like?» — a bat is the echo lesson, a pond is the food chain lesson — and use it to answer."),
      X("⏱️", "Mỗi điểm khoảng 50 giây", "About 50 seconds a mark",
        "Bài thi có 45 phút cho 50 điểm, nên mỗi điểm em chỉ có chừng 50 giây. Câu 1 điểm viết một dòng là đủ rồi. Em để dành thời gian cho câu vẽ đồ thị và những câu 3–4 điểm nhé.",
        "45 minutes for 50 marks means about 50 seconds a mark. One line is enough for a 1-mark question. Save your time for graph questions and the 3–4 mark ones.")
    ],
    cells: [
      X("🏭", "Tế bào giống một nhà máy nhỏ", "A cell is like a small factory",
        "**Nhân** giống phòng giám đốc: giữ bản hướng dẫn và ra lệnh cho cả nhà máy. **Màng tế bào** giống bác bảo vệ ở cổng, quyết định ai được vào, ai được ra. **Tế bào chất** là xưởng làm việc. **Ti thể** là nhà máy điện: nó dùng thức ăn để hô hấp và giải phóng năng lượng cho cả tế bào.",
        "The **nucleus** is like the manager's office: it keeps the instructions and runs the factory. The **cell membrane** is like the guard at the gate, deciding who comes in and out. The **cytoplasm** is the workshop. **Mitochondria** are the power station: they use food in respiration to release energy for the cell."),
      X("🌿", "Vì sao cây cần thêm 3 bộ phận?", "Why do plants need 3 extra parts?",
        "Cây không đi kiếm ăn được nên phải tự làm thức ăn — **lục lạp** giống những tấm pin mặt trời nhỏ. Cây cũng không có xương, nên nhờ **thành tế bào** cứng như khung gạch và **không bào** căng đầy nước như quả bóng bơm căng để đứng thẳng. Khi thiếu nước, không bào xẹp xuống, vì vậy cây bị héo rũ.",
        "Plants cannot go and find food, so they make their own — **chloroplasts** are like tiny solar panels. Plants have no bones either, so they stand up thanks to the stiff **cell wall**, like a brick frame, and the **vacuole**, full of water like a pumped-up balloon. Without water the vacuole goes soft, and that is why plants wilt."),
      X("🧽", "Lông hút giống chiếc khăn bông", "A root hair is like a fluffy towel",
        "Em để ý nhé: khăn bông có nhiều sợi lông nên thấm nước nhanh hơn tấm nilông phẳng, vì có nhiều chỗ chạm vào nước hơn. Tế bào lông hút cũng có sợi lông dài và mảnh nên **diện tích bề mặt lớn**, nhờ vậy nó **hấp thụ nước** nhanh. Rễ ở trong đất tối, nên tế bào này không cần lục lạp.",
        "Notice how a fluffy towel soaks up water faster than flat plastic, because more of it touches the water. A root hair cell also has a long thin hair, so it has a **large surface area** and **absorbs water** quickly. Roots live in the dark soil, so this cell needs no chloroplasts."),
      X("🧱", "Viên gạch, bức tường, căn phòng, ngôi nhà", "Brick, wall, room, house",
        "Nhiều viên gạch giống nhau xây thành bức tường, giống như nhiều tế bào giống nhau tạo thành **mô**. Nhiều bức tường ghép lại thành căn phòng, giống như nhiều mô cùng làm việc tạo thành **cơ quan** — chiếc lá có mô giậu, mô biểu bì… Nhiều căn phòng thành ngôi nhà, giống như nhiều cơ quan tạo thành **hệ cơ quan** và cả **cơ thể**.",
        "Many identical bricks make a wall, just as many similar cells make a **tissue**. Walls together make a room, just as tissues working together make an **organ** — a leaf has palisade tissue, epidermis and more. Rooms make a house, just as organs make an **organ system** and the whole **organism**.")
    ],
    living: [
      X("🚗", "Chiếc ô tô có phải là sinh vật không?", "Is a car alive?",
        "Ô tô chạy được, «ăn» xăng và thải ra khói, nghe cũng giống sinh vật đấy! Nhưng ô tô không **lớn lên**, không **sinh ra** ô tô con và không có tế bào. Một sinh vật thật sự phải có **đủ cả 7** đặc điểm MRS GREN, chứ không chỉ vài cái.",
        "A car moves, «eats» petrol and gives out fumes — a bit like a living thing! But it does not **grow**, it does not **have baby cars** and it has no cells. A real living thing has **all 7** MRS GREN characteristics, not just a few."),
      X("💾", "Virus giống chiếc USB có mã độc", "A virus is like a USB stick with a computer virus",
        "Chiếc USB nằm trên bàn thì chẳng làm gì cả. Nhưng khi cắm vào máy tính, mã độc bắt máy chép nó ra hàng nghìn bản. Virus cũng vậy: ở bên ngoài, nó nằm im; khi vào được **tế bào sống**, nó bắt tế bào làm ra thật nhiều virus mới. Virus **sinh sản** được, giống sinh vật, nhưng lại **không có tế bào**, nên các nhà khoa học vẫn còn tranh luận về nó.",
        "A USB stick on a desk does nothing. But plug it into a computer and the computer virus makes the machine copy it thousands of times. A real virus is the same: outside, it just sits there; inside a **living cell**, it makes the cell build lots of new viruses. It can **reproduce** like living things, but it has **no cells**, so scientists still argue about it."),
      X("🐴", "Con la và câu hỏi «có cùng loài không?»", "The mule and the «same species?» question",
        "Hai con vật là cùng loài nếu con của chúng lớn lên lại **sinh con được** (fertile). Ngựa và lừa sinh ra con la, nhưng con la không sinh con được, nên dòng dõi dừng lại ở đó. Vì vậy ngựa và lừa là **hai loài khác nhau**. Từ khoá giúp em ăn điểm là **fertile offspring**.",
        "Two animals are the same species if their young can grow up and **have young too** (fertile). A horse and a donkey have a mule, but the mule cannot have young, so the family line stops there. That is why horses and donkeys are **different species**. The key words that win marks are **fertile offspring**."),
      X("🌻", "Cây không có mắt mà vẫn «thấy» ánh sáng", "Plants have no eyes but still «see» light",
        "Em thử đặt chậu cây cạnh cửa sổ vài ngày, sẽ thấy ngọn cây uốn về phía có ánh sáng. Cây **nhận ra** ánh sáng (đó là cảm ứng) và **uốn mình** về phía đó (đó là vận động). Chỉ là cây chuyển động chậm quá nên mắt mình không nhìn thấy ngay.",
        "Try leaving a pot plant by a window for a few days: its top bends towards the light. The plant **notices** the light (that is sensitivity) and **bends** towards it (that is movement). It just moves too slowly for us to see straight away.")
    ],
    keys: [
      X("🎮", "Trò chơi đoán con vật bằng câu hỏi có/không", "The «guess the animal» yes/no game",
        "Bạn em nghĩ về một con vật, em hỏi: «Nó có lông vũ không?» — «Không». «Nó sống dưới nước à?» — «Có»… Mỗi câu hỏi loại đi một nửa số con vật. **Khoá lưỡng phân** chính là trò chơi này, chỉ là được viết sẵn ra giấy.",
        "A friend thinks of an animal and you ask: «Does it have feathers?» — «No». «Does it live in water?» — «Yes»… Each question rules out half the animals. A **dichotomous key** is exactly this game, just written down on paper."),
      X("👀", "Đặc điểm tốt là ai nhìn cũng trả lời giống nhau", "A good feature gets the same answer from everyone",
        "Nếu hỏi «Lá có to không?», bạn bảo to, mình lại bảo nhỏ, thế là tranh cãi. Còn hỏi «Mép lá có răng cưa không?» thì ai nhìn cũng trả lời như nhau. Vì vậy khoá phân loại dùng những đặc điểm **nhìn thấy rõ và chắc chắn**, không dùng to/nhỏ hay đẹp/xấu.",
        "Ask «Is the leaf big?» and you might say yes while your friend says no — an argument! Ask «Does the leaf edge have teeth?» and everyone gives the same answer. That is why keys use **clear, certain features**, not big/small or pretty/ugly."),
      X("🪜", "Dùng khoá giống như bước lên cầu thang", "Using a key is like climbing stairs",
        "Em bắt đầu từ bậc thứ nhất và mỗi lần chỉ bước một bậc theo câu trả lời, không nhảy cóc. Khi đã tới tên sinh vật, em đọc lại các câu trả lời một lần để chắc chắn mình không đi nhầm đường.",
        "Start on the first step and go up one step at a time, following your answer — no jumping. When you reach a name, read your answers again to be sure you did not take a wrong turn.")
    ],
    food: [
      X("💸", "Năng lượng được chuyền đi như tiền", "Energy is passed on like money",
        "Mặt Trời «trả» năng lượng cho cỏ. Châu chấu ăn cỏ thì nhận được năng lượng đó, rồi chim ăn châu chấu lại nhận tiếp. **Mũi tên chỉ đường đi của năng lượng**: từ cỏ sang châu chấu, rồi sang chim. Mẹo nhỏ: mũi tên luôn chỉ vào **cái miệng đang ăn**.",
        "The Sun «pays» energy to the grass. A grasshopper eats the grass and gets that energy, then a bird eats the grasshopper and gets it next. **The arrows show where the energy goes**: from the grass to the grasshopper, then to the bird. Tip: the arrow always points to **the mouth that is eating**."),
      X("📉", "Mỗi lần chuyền đi lại hao đi rất nhiều", "A lot is lost every time it is passed on",
        "Châu chấu dùng phần lớn năng lượng để nhảy, thở, giữ ấm và thải ra chất thải. Chỉ một phần nhỏ trở thành thịt để chim ăn. Giống như mỗi lần chuyển tiền lại bị trừ một khoản phí lớn, nên đến cuối chuỗi chỉ còn rất ít. Vì vậy ngoài tự nhiên có rất nhiều cỏ nhưng chỉ có vài con đại bàng.",
        "A grasshopper uses most of its energy to jump, breathe, keep warm and make waste. Only a small part becomes body for the bird to eat. It is like paying a big fee every time money is passed on, so very little is left at the end. That is why nature has lots of grass but only a few eagles."),
      X("♻️", "Sinh vật phân giải là đội tái chế của thiên nhiên", "Decomposers are nature's recycling team",
        "Lá rụng và xác con vật được nấm và vi khuẩn «ăn» dần. Chúng trả lại **muối khoáng** cho đất, rồi rễ cây hút lên để lớn — và vòng tuần hoàn bắt đầu lại. Nếu không có đội tái chế này, xác chết sẽ chất đống và đất sẽ cạn hết chất dinh dưỡng.",
        "Fallen leaves and dead animals are slowly «eaten» by fungi and bacteria. They give **minerals** back to the soil, and plant roots take them up to grow — and the cycle starts again. Without this recycling team, dead things would pile up and the soil would run out of nutrients."),
      X("🎳", "Lưới thức ăn giống hàng quân domino", "A food web is like a row of dominoes",
        "Nếu một loài biến mất, những con ăn nó sẽ bị đói và giảm dần, còn những con nó vẫn hay ăn thì lại tăng lên. Khi trả lời, em kể lần lượt từng quân domino đổ: «Cỏ ít đi, nên hươu cao cổ thiếu ăn và giảm số lượng; hươu giảm thì sư tử thiếu ăn và cũng giảm theo».",
        "If one species disappears, whatever eats it goes hungry and becomes fewer, while whatever it used to eat becomes more. In your answer, knock the dominoes over one by one: «There is less grass, so giraffes have less food and become fewer; with fewer giraffes, lions have less food and become fewer too».")
    ],
    particles: [
      X("🏫", "Các hạt giống học sinh trong trường", "Particles are like students at school",
        "**Chất rắn** giống cả lớp đang ngồi học ngay ngắn từng hàng, chỉ ngọ nguậy tại chỗ. **Chất lỏng** giống giờ ra chơi ở hành lang chật: các bạn vẫn đứng sát nhau nhưng đi lại lộn xộn, chen qua nhau. **Chất khí** giống lúc tan học ùa ra sân rộng: các bạn ở xa nhau và chạy nhanh khắp nơi.",
        "A **solid** is like a class sitting in neat rows, only fidgeting in their seats. A **liquid** is like break time in a crowded corridor: everyone is still close together but moving about and squeezing past. A **gas** is like home time on a big playground: everyone is far apart, running fast in all directions."),
      X("🔥", "Đun nóng là cho các hạt thêm năng lượng", "Heating gives particles more energy",
        "Khi được đun nóng, các hạt có thêm năng lượng nên chạy nhanh hơn và đẩy nhau ra xa hơn. Vì vậy chất rắn nóng chảy thành chất lỏng, rồi chất lỏng bay hơi thành chất khí. Làm lạnh thì ngược lại. Các hạt **không hề to lên** — chúng chỉ chạy nhanh hơn và cách xa nhau hơn thôi.",
        "When heated, particles get more energy, so they move faster and push further apart. That is why a solid melts into a liquid and a liquid evaporates into a gas. Cooling does the opposite. The particles **do not get bigger** — they just move faster and spread out."),
      X("🍲", "Vòng tuần hoàn của nước giống nồi nước có vung", "The water cycle is like a pan with a lid",
        "Khi em đun nồi nước, nước bốc thành hơi (**bay hơi**). Hơi gặp chiếc vung lạnh thì đọng lại thành giọt (**ngưng tụ**), rồi các giọt nhỏ xuống (**mưa**). Ngoài trời, Mặt Trời là chiếc bếp, còn những đám mây là chiếc vung. Nước mưa chảy trên mặt đất về sông gọi là **chảy tràn**.",
        "When you heat a pan of water, the water turns into vapour (**evaporation**). The vapour meets the cool lid and forms drops (**condensation**), and the drops fall back down (**precipitation**). Outside, the Sun is the stove and the clouds are the lid. Rainwater flowing over the land into rivers is called **run-off**."),
      X("🥤", "Cốc nước đá «đổ mồ hôi»", "A glass of ice water «sweats»",
        "Những giọt nước bám bên ngoài cốc nước đá không phải thấm từ trong ra đâu. Đó là **hơi nước** có sẵn trong không khí, khi chạm vào thành cốc lạnh thì mất năng lượng và **ngưng tụ** thành nước. Mây trên trời cũng được tạo ra theo đúng cách này!",
        "The drops on the outside of a glass of ice water did not leak through the glass. They are **water vapour** from the air that touched the cold glass, lost energy and **condensed** into water. Clouds in the sky are made in exactly the same way!")
    ],
    atoms: [
      X("🧱", "Nguyên tử giống những khối LEGO", "Atoms are like LEGO bricks",
        "**Nguyên tố** giống một túi chỉ toàn khối LEGO một màu, vì nó chỉ có một loại nguyên tử. **Hợp chất** giống những khối khác màu đã **gắn chặt** với nhau thành một mô hình, ví dụ H₂O là 2 khối trắng gắn với 1 khối đỏ. **Hỗn hợp** giống nhiều mô hình khác nhau đổ chung vào một hộp, nhưng **không gắn** vào nhau.",
        "An **element** is like a bag of LEGO bricks all of one colour, because it has only one type of atom. A **compound** is like bricks of different colours **clicked together** into a model — H₂O is 2 white bricks joined to 1 red one. A **mixture** is like different models tipped into the same box, but **not clicked** together."),
      X("🔄", "Phản ứng hoá học giống tháo LEGO ra rồi lắp lại", "A reaction is like taking LEGO apart and rebuilding",
        "Khi có phản ứng, các nguyên tử rời chỗ cũ và ghép với nhau theo kiểu mới. Nhưng **không khối nào bị mất đi hay thêm vào**. Vì vậy khi đếm, số nguyên tử mỗi loại ở hai bên luôn bằng nhau: trước phản ứng có 6 H và 2 N, sau phản ứng cũng có 6 H và 2 N.",
        "In a reaction, atoms leave their old partners and join up in new ways. But **no brick is lost or added**. So when you count, each type of atom is the same on both sides: 6 H and 2 N before, and 6 H and 2 N after."),
      X("🫙", "Không khí trong 100 viên bi", "Air as 100 marbles",
        "Hãy tưởng tượng không khí là 100 viên bi: **78 viên là nitrogen**, **21 viên là oxygen**, viên còn lại chủ yếu là argon. Carbon dioxide thì ít đến mức phải có 2500 viên bi mới tìm được 1 viên carbon dioxide.",
        "Imagine air as 100 marbles: **78 are nitrogen**, **21 are oxygen**, and the last one is mostly argon. Carbon dioxide is so rare that you would need 2500 marbles to find just 1."),
      X("🥣", "Bát ngũ cốc khác chiếc bánh nướng", "A bowl of cereal is not a baked cake",
        "**Hỗn hợp** giống bát ngũ cốc trộn các loại hạt: em vẫn nhặt riêng từng thứ ra được, và thứ nào cũng giữ vị riêng. **Hợp chất** giống chiếc bánh đã nướng: không thể tách lại trứng và bột, và chiếc bánh có tính chất hoàn toàn mới. Ví dụ kim loại sodium rất nguy hiểm, khí chlorine thì độc, vậy mà khi kết hợp lại thành muối ăn vô hại.",
        "A **mixture** is like a bowl of mixed cereal: you can still pick each bit out, and each keeps its own taste. A **compound** is like a baked cake: you cannot get the egg and flour back, and the cake has completely new properties. For example, sodium metal is dangerous and chlorine gas is poisonous, yet together they make harmless table salt.")
    ],
    metals: [
      X("🍳", "Chiếc chảo: thân kim loại, cán nhựa", "A frying pan: metal body, plastic handle",
        "Thân chảo làm bằng kim loại vì kim loại **dẫn nhiệt tốt**, đưa nhiệt vào thức ăn nhanh. Cán chảo làm bằng nhựa hay gỗ vì chúng **cách nhiệt**, nên em cầm không bị bỏng. Dây điện trong nhà cũng thế: lõi bằng đồng để **dẫn điện**, vỏ bằng nhựa để **cách điện**.",
        "The pan is made of metal because metal **conducts heat** well and gets it into the food quickly. The handle is plastic or wood because these **insulate**, so you don't burn your hand. Electric cables at home are the same: a copper core to **conduct electricity** and a plastic coat to **insulate**."),
      X("🔨", "Gõ búa: dẹt ra hay vỡ vụn?", "Hit it with a hammer: flat or shattered?",
        "Gõ búa vào một miếng nhôm, nó dẹt ra như đất nặn — kim loại **dát mỏng được**. Gõ búa vào một cục lưu huỳnh (là phi kim), nó vỡ vụn ra — phi kim **giòn**. Đây là một cách nhanh để phân biệt kim loại và phi kim.",
        "Hit a piece of aluminium with a hammer and it flattens like modelling clay — metals are **malleable**. Hit a lump of sulfur (a non-metal) and it shatters — non-metals are **brittle**. This is a quick way to tell them apart."),
      X("🧲", "Nam châm không hút mọi kim loại", "Magnets don't pick up every metal",
        "Em thử đưa nam châm lại gần lon nước ngọt bằng nhôm hay đồng xu bằng đồng — chẳng có gì xảy ra cả. Chỉ có **sắt, niken, coban** (và thép) mới bị nam châm hút. Ở bãi phế liệu, người ta dùng nam châm thật lớn để nhặt sắt thép ra khỏi nhôm.",
        "Try holding a magnet near an aluminium drink can or a copper coin — nothing happens. Only **iron, nickel, cobalt** (and steel) are attracted. At scrapyards, huge magnets lift steel out from the aluminium."),
      X("🧂", "Tách hỗn hợp là dựa vào điểm khác nhau", "Separating means using a difference",
        "Cát **không tan** trong nước nên giấy lọc giữ cát lại, giống như chiếc vợt giữ cá mà vẫn cho nước chảy qua. Còn muối **tan** trong nước nên đi qua giấy lọc cùng với nước. Muốn lấy muối, em phải **đun cho nước bay hơi** hết — giống như ruộng muối phơi nắng ở ven biển.",
        "Sand **does not dissolve**, so the filter paper holds it back, like a net that keeps the fish but lets water through. Salt **dissolves**, so it goes through the filter paper with the water. To get the salt, you **evaporate** all the water — just like salt pans drying in the sun by the sea.")
    ],
    acids: [
      X("🌡️", "Thang pH giống chiếc «nhiệt kế đo độ chua»", "The pH scale is like a «sourness thermometer»",
        "Số **7** nằm ở giữa là **trung tính**, giống nước lọc. Càng về gần **0** thì acid càng mạnh: dịch dạ dày khoảng 1–2, nước chanh khoảng 2, giấm khoảng 3. Càng về gần **14** thì kiềm càng mạnh: xà phòng khoảng 10, nước tẩy khoảng 12–13.",
        "**7** in the middle is **neutral**, like pure water. The closer to **0**, the stronger the acid: stomach juice is about 1–2, lemon juice about 2, vinegar about 3. The closer to **14**, the stronger the alkali: soap is about 10, bleach about 12–13."),
      X("🌈", "Chất chỉ thị vạn năng giống chiếc cầu vồng", "Universal indicator is like a rainbow",
        "Em nhỏ vài giọt vào mẫu rồi nhìn màu: đỏ, cam, vàng là acid; **xanh lá là 7**; xanh lam, tím là kiềm. Sau đó so với **bảng màu** để đọc ra số pH. Giấy quỳ thì giống đèn chỉ có hai màu đỏ và xanh: nó cho em biết là acid hay kiềm, nhưng **không cho biết con số**.",
        "Add a few drops to a sample and look at the colour: red, orange and yellow are acids; **green is 7**; blue and purple are alkalis. Then match it to the **colour chart** to read the pH number. Litmus is like a light with only red and blue: it tells you acid or alkali, but **not the number**."),
      X("⚖️", "Phản ứng trung hoà giống chiếc bập bênh", "Neutralisation is like a see-saw",
        "Acid ngồi ở một đầu, kiềm ngồi ở đầu kia. Em thêm từ từ cho đến khi bập bênh thăng bằng ở **pH 7**. Thêm acid vào kiềm thì pH **đi xuống** dần về 7; thêm kiềm vào acid thì pH **đi lên** dần về 7. Lúc nào cũng hướng về số 7! Kết quả tạo ra **muối và nước**, và hỗn hợp **ấm lên**.",
        "The acid sits on one end and the alkali on the other. Add slowly until the see-saw balances at **pH 7**. Adding acid to an alkali makes the pH **go down** towards 7; adding alkali to an acid makes it **go up** towards 7. Always heading for 7! It makes **a salt and water**, and the mixture **warms up**."),
      X("💊", "Trung hoà có ở quanh em", "Neutralisation is all around you",
        "Khi đau bụng vì dạ dày có quá nhiều acid, người ta uống thuốc chữa khó tiêu (một chất kiềm nhẹ) để trung hoà. Khi đất trồng quá chua, bác nông dân rắc vôi lên ruộng. Kem đánh răng hơi có tính kiềm, giúp trung hoà acid do vi khuẩn trong miệng tạo ra.",
        "When someone has a stomach ache from too much acid, they take an indigestion remedy (a weak alkali) to neutralise it. When soil is too acidic, farmers spread lime on the fields. Toothpaste is slightly alkaline, which helps neutralise the acid made by bacteria in your mouth.")
    ],
    reactions: [
      X("🍳", "Rán trứng — không thể quay lại được", "Frying an egg — there's no going back",
        "Quả trứng đã rán chín thì không bao giờ trở lại thành trứng sống được nữa, vì đã có **chất mới** được tạo ra. Đó là biến đổi **hoá học**. Còn cục đá tan thành nước, cho vào tủ lạnh lại thành đá, không có chất mới nào cả — đó chỉ là biến đổi **vật lí**.",
        "Once an egg is fried, it can never turn back into a raw egg, because a **new substance** has been made. That is a **chemical** change. Ice melting into water and freezing again makes nothing new — that is only a **physical** change."),
      X("🕵️", "Bốn manh mối của thám tử hoá học", "Four clues for a chemistry detective",
        "Thứ nhất, **sủi bọt** — có một chất khí mới. Thứ hai, **đổi màu** — ví dụ xanh lam thành xanh lục. Thứ ba, **nóng lên hay lạnh đi**. Thứ tư, nước bị **vẩn đục** — có một chất rắn mới gọi là kết tủa. Chỉ cần thấy một manh mối là em biết rất có thể đã có chất mới được tạo thành.",
        "First, **fizzing** — a new gas. Second, a **colour change** — like blue turning green. Third, **getting hotter or colder**. Fourth, the liquid **goes cloudy** — a new solid called a precipitate. Spot just one clue and a new substance has probably been made."),
      X("🔥", "Vì sao ba cách thử khí lại hiệu quả?", "Why do the three gas tests work?",
        "**Hydrogen** cháy cực kì nhanh, nên khi gặp que đóm đang cháy nó nổ «pốp» một tiếng nhỏ. **Oxygen** giúp mọi thứ cháy mạnh hơn, nên que đóm sắp tắt chỉ còn tàn đỏ sẽ bùng cháy trở lại. **Carbon dioxide** phản ứng với nước vôi trong tạo ra một chất rắn màu trắng không tan, nên nước vôi trở nên đục như sữa.",
        "**Hydrogen** burns super fast, so a lit splint makes it go «pop». **Oxygen** helps things burn better, so a dying, glowing splint bursts back into flame. **Carbon dioxide** reacts with limewater to make a white solid that does not dissolve, so the limewater turns milky."),
      X("🥛", "Kết tủa giống bột khuấy trong nước", "A precipitate is like flour stirred into water",
        "Em trộn hai dung dịch trong suốt vào nhau, chúng phản ứng và tạo ra một chất mới **không tan được** trong nước. Chất đó hiện ra như những hạt bụi nhỏ li ti làm nước bị đục, rồi từ từ lắng xuống đáy. Đó chính là **kết tủa** — một chất rắn, chứ không phải bọt khí.",
        "When you mix two clear solutions, they react and make a new substance that **cannot dissolve** in water. It appears as tiny specks that make the liquid cloudy, then slowly settles to the bottom. That is a **precipitate** — a solid, not bubbles.")
    ]
  });
})();
