// ⚡ Ôn cấp tốc Khoa học 7 — tổng hợp từ các đề Progression Test 2024–2026 (js/view-cram.js).
// Part A: how to answer, Biology, Chemistry. Part B (cram-prog7-b.js): Physics, Earth and space, skills.
// Voice: a kind teacher talking to a 12-year-old ("em"): short full sentences, hard words explained at once,
// traps written as "many students… — in fact…", no shouting capitals. Figures live in cram-prog7-figs.js.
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

  c.topics.push({
    id: "how", order: 0, strand: "skill", icon: "🧭",
    title: T("Làm bài sao cho không mất điểm đáng tiếc", "How to answer so you don't lose easy marks"),
    core: [
      T("Bài thi có 45 phút cho 50 điểm, tức là mỗi điểm chỉ có khoảng **50 giây**. Câu 1 điểm em viết một ý là đủ; câu 3 điểm thì cần 3 ý khác nhau.",
        "You have 45 minutes for 50 marks — about **50 seconds** a mark. A 1-mark part needs one point; a 3-mark part needs three different points."),
      T("Gặp chữ **State** hay **Name** (nêu, gọi tên), em chỉ cần viết một từ hoặc một cụm từ ngắn, không phải giải thích.",
        "When you see **State** or **Name**, a word or short phrase is enough — no explanation needed."),
      T("**Describe** (mô tả) là kể lại điều gì xảy ra, nhớ dùng số liệu của đề. **Explain** (giải thích) là nói vì sao, nên câu trả lời thường có chữ «vì» hoặc «nên».",
        "**Describe** means say what happens, using the numbers given. **Explain** means say why, so your answer usually has «because» or «so» in it."),
      T("**Suggest** (đề xuất) là đề cho một tình huống mới lạ. Em chỉ cần đưa ra một ý hợp lí dựa trên kiến thức đã học — không cần giống hệt sách.",
        "**Suggest** gives you a new situation. Any sensible idea based on what you have learnt is fine — it does not have to be from the book."),
      T("**Calculate** (tính) thì em viết cả phép tính, kết quả và **đơn vị** như N, kg, A, °C, cm³ hay %.",
        "For **Calculate**, write the working, the answer and the **unit**, such as N, kg, A, °C, cm³ or %."),
      T("**Compare** (so sánh) thì em nói về cả hai bên trong cùng một câu, ví dụ: «A thì…, còn B thì…».",
        "For **Compare**, talk about both things in one sentence, for example: «A is…, whereas B is…»."),
      T("Giám khảo chấm theo **từ khoá**, nên em cố dùng đúng từ khoa học, ví dụ «absorb water», «large surface area», «fertile offspring», «air resistance».",
        "Examiners look for **key words**, so try to use the exact science words, like «absorb water», «large surface area», «fertile offspring», «air resistance».")
    ],
    traps: [
      T("Đề bảo đánh dấu **hai** ô mà em đánh ba ô thì sẽ mất điểm cả câu. Đếm lại số ô trước khi chuyển câu nhé.",
        "If the paper says tick **two** boxes and you tick three, you lose the whole part. Count your ticks before you move on."),
      T("Khi lấy số từ bảng hay đồ thị, nhiều bạn quên ghi đơn vị hoặc nhìn nhầm hàng. Em dùng ngón tay dò theo hàng cho chắc.",
        "When taking numbers from a table or graph, many students forget the unit or read the wrong row. Run your finger along the row to be sure."),
      T("Câu hỏi «Explain» mà em chỉ kể lại hiện tượng thì chưa đủ điểm. Hãy tự hỏi: mình đã nói **vì sao** chưa?",
        "If an «Explain» question only gets a description, it is not enough. Ask yourself: have I said **why**?"),
      T("Câu «give two…» mà hai ý thực ra giống nhau thì chỉ được 1 điểm. Hãy chọn hai ý thật sự khác nhau.",
        "In «give two…» parts, two answers that say the same thing only score 1 mark. Pick two really different points.")
    ],
    asks: [],
    links: [{ unit: 8, sec: "8.3" }],
    cards: [
      C("Câu hỏi 3 điểm thì em cần viết mấy ý?", "How many points does a 3-mark question need?", "Ba ý khác nhau — mỗi điểm một ý.", "Three different points — one for each mark."),
      C("«Describe» và «Explain» khác nhau thế nào?", "How is «Describe» different from «Explain»?", "Describe là kể điều gì xảy ra. Explain là nói vì sao nó xảy ra.", "Describe says what happens. Explain says why it happens."),
      C("Câu «Calculate» cần có những gì để được đủ điểm?", "What does a «Calculate» answer need?", "Phép tính, kết quả và đơn vị.", "The working, the answer and the unit."),
      C("Câu «Suggest» có cần giống hệt sách không?", "Must a «Suggest» answer match the book?", "Không cần. Chỉ cần hợp lí và dựa trên kiến thức em đã học.", "No. It just needs to be sensible and based on what you have learnt.")
    ]
  });

  // ───────────── Biology ─────────────
  c.topics.push({
    id: "cells", order: 1, strand: "bio", icon: "🔬",
    title: T("Tế bào, tế bào chuyên hoá, mô và cơ quan", "Cells, specialised cells, tissues and organs"),
    core: [
      T("Tế bào động vật có 4 phần chính: **nhân** điều khiển mọi hoạt động; **tế bào chất** là nơi diễn ra các phản ứng; **màng tế bào** quyết định chất nào được vào, chất nào được ra; **ti thể** là nơi hô hấp, giải phóng năng lượng từ thức ăn.",
        "Animal cells have 4 main parts: the **nucleus** controls the cell; the **cytoplasm** is where reactions happen; the **cell membrane** decides what goes in and out; **mitochondria** are where respiration releases energy from food."),
      T("Tế bào thực vật có thêm 3 phần nữa: **thành tế bào** giúp tế bào cứng cáp, giữ hình dạng; **lục lạp** giúp cây quang hợp, tự làm thức ăn; **không bào lớn** chứa đầy dịch bào giúp tế bào căng phồng.",
        "Plant cells have 3 extra parts: the **cell wall** keeps the cell strong and in shape; **chloroplasts** carry out photosynthesis to make food; a **large vacuole** full of cell sap keeps the cell firm."),
      T("Tế bào **chuyên hoá** là tế bào có hình dạng đặc biệt để làm tốt một việc riêng. Khi trả lời, em nói hình dạng của nó giúp nó làm việc gì.",
        "A **specialised** cell has a special shape to do one job well. In your answer, say how its shape helps it do that job."),
      T("**Tế bào lông hút** có một sợi lông dài và mảnh nên có **diện tích bề mặt lớn**, nhờ vậy **hấp thụ nước** và muối khoáng từ đất rất nhanh. Rễ nằm trong đất tối nên tế bào này không có lục lạp.",
        "A **root hair cell** has a long, thin hair, so it has a **large surface area** and **absorbs water** and minerals from the soil quickly. Roots are in the dark soil, so it has no chloroplasts."),
      T("Một vài tế bào chuyên hoá khác: **tế bào mô giậu** ở lá có rất nhiều lục lạp để quang hợp; **hồng cầu** nhỏ, không có nhân, chứa haemoglobin để chở oxygen; **tế bào thần kinh** có sợi trục rất dài để truyền tín hiệu điện; **tế bào có lông rung** quét chất nhầy cùng bụi bẩn ra ngoài.",
        "Some other specialised cells: **palisade cells** in leaves have lots of chloroplasts for photosynthesis; **red blood cells** are small, have no nucleus and contain haemoglobin to carry oxygen; **neurones** have a very long axon to carry electrical signals; **ciliated cells** sweep mucus and dirt away."),
      T("Cơ thể được xây theo thứ tự: **tế bào → mô → cơ quan → hệ cơ quan → cơ thể**. Nhiều tế bào giống nhau làm chung một việc tạo thành mô; nhiều mô cùng làm việc tạo thành cơ quan, ví dụ chiếc lá có mô giậu.",
        "Living things are built in order: **cell → tissue → organ → organ system → organism**. Many similar cells doing one job make a tissue; several tissues working together make an organ, like a leaf with its palisade tissue.")
    ],
    traps: [
      T("Nhiều bạn viết «tế bào lông hút có nhiều lục lạp». Thật ra rễ ở trong đất, không có ánh sáng, nên tế bào này không quang hợp và không có lục lạp.",
        "Many students write «root hair cells have lots of chloroplasts». In fact roots are in the dark soil, so these cells do not photosynthesise and have no chloroplasts."),
      T("Chỉ viết «diện tích bề mặt lớn» thì mới được 1 điểm. Em nhớ nói thêm nó giúp làm gì — «để hấp thụ nước nhanh» — là đủ 2 điểm.",
        "Writing just «large surface area» gets 1 mark. Add what it is for — «to absorb water quickly» — for the second mark."),
      T("Màng tế bào và thành tế bào là hai thứ khác nhau. Tế bào động vật chỉ có màng, không có thành tế bào.",
        "The cell membrane and the cell wall are different things. Animal cells have a membrane but no cell wall."),
      T("Em nên viết ti thể «giải phóng năng lượng» (release energy) thay vì «tạo ra năng lượng», vì năng lượng có sẵn trong thức ăn.",
        "Write that mitochondria «release energy» rather than «make energy», because the energy is already stored in the food.")
    ],
    asks: [["prog2024", "1Q1"], ["prog2024", "1Q5"], ["prog2025", "2Q2"], ["prog2025", "2Q5"], ["prog2026", "2Q1"]],
    links: [{ unit: 1, sec: "1.1" }, { unit: 1, sec: "1.2" }, { unit: 1, sec: "1.3" }, { unit: 1, sec: "1.4" }],
    cards: [
      C("Ba bộ phận nào chỉ có ở tế bào thực vật?", "Which 3 parts do only plant cells have?", "Thành tế bào, lục lạp và không bào lớn.", "Cell wall, chloroplasts and a large vacuole."),
      C("Ti thể làm nhiệm vụ gì?", "What do mitochondria do?", "Là nơi hô hấp, giải phóng năng lượng từ thức ăn.", "They are where respiration releases energy from food."),
      C("Vì sao tế bào lông hút hút nước giỏi?", "Why is a root hair cell good at taking in water?", "Vì sợi lông dài và mảnh tạo diện tích bề mặt lớn, nên hấp thụ được nhiều nước nhanh.", "Its long thin hair gives a large surface area, so it absorbs lots of water quickly."),
      C("Làm sao nhận ra tế bào thần kinh?", "How can you spot a neurone?", "Nó có sợi trục rất dài và nhiều nhánh nhỏ; nó truyền tín hiệu điện.", "It has a very long axon and many small branches; it carries electrical signals."),
      C("Xếp đúng thứ tự: cơ quan, tế bào, hệ cơ quan, mô.", "Put in order: organ, cell, organ system, tissue.", "Tế bào, mô, cơ quan, hệ cơ quan.", "Cell, tissue, organ, organ system."),
      C("Trong lá cây, mô nào làm nhiệm vụ quang hợp?", "Which tissue in a leaf carries out photosynthesis?", "Mô giậu (palisade layer).", "The palisade layer.")
    ]
  });

  c.topics.push({
    id: "living", order: 2, strand: "bio", icon: "🌻",
    title: T("Dấu hiệu của sự sống, virus và loài", "Signs of life, viruses and species"),
    core: [
      T("Sinh vật sống có 7 đặc điểm, em nhớ bằng câu thần chú **MRS GREN**: **M**ovement (vận động), **R**espiration (hô hấp), **S**ensitivity (cảm ứng), **G**rowth (lớn lên), **R**eproduction (sinh sản), **E**xcretion (bài tiết), **N**utrition (dinh dưỡng).",
        "Living things have 7 characteristics — remember the magic words **MRS GREN**: **M**ovement, **R**espiration, **S**ensitivity, **G**rowth, **R**eproduction, **E**xcretion, **N**utrition."),
      T("Cây quay về phía ánh sáng là cây đang thể hiện hai đặc điểm: **cảm ứng** (nhận ra có ánh sáng) và **vận động** (thân và hoa uốn về phía đó).",
        "A plant turning towards the light shows two characteristics: **sensitivity** (it detects the light) and **movement** (its stem and flower bend towards it)."),
      T("**Virus** rất đặc biệt: nó không được tạo thành từ tế bào, và chỉ sinh sản được khi chui vào **bên trong một tế bào sống** khác. Vì thế các nhà khoa học vẫn còn tranh luận nó có phải là sinh vật sống hay không.",
        "**Viruses** are unusual: they are not made of cells, and they can only reproduce **inside another living cell**. That is why scientists still argue about whether they are alive."),
      T("**Loài** là một nhóm sinh vật có thể giao phối với nhau và sinh ra **con non có khả năng sinh sản tiếp** (fertile offspring).",
        "A **species** is a group of organisms that can breed together and produce **fertile offspring** — young that can have young of their own."),
      T("Ngựa và lừa giao phối sinh ra **con la**, nhưng con la **không sinh con được** (bất thụ). Vì vậy ngựa và lừa là **hai loài khác nhau**.",
        "A horse and a donkey can have a **mule**, but the mule **cannot have young** (it is infertile). So horses and donkeys are **different species**.")
    ],
    traps: [
      T("Nhiều bạn nghĩ con la là một loài mới. Thật ra con la không sinh sản được, nên nó không tạo thành một loài.",
        "Many students think the mule is a new species. In fact mules cannot reproduce, so they do not form a species."),
      T("Khi định nghĩa loài, nếu chỉ viết «sinh ra con» thì chưa đủ. Em cần có ý con non **sinh sản được tiếp** (fertile).",
        "When defining a species, «they have young» is not enough. You need the idea that the young are **fertile**."),
      T("Điểm virus giống sinh vật sống là nó **sinh sản được** (tạo ra bản sao). Điểm không giống là nó **không có tế bào**. Em cẩn thận đừng viết ngược hai ý này.",
        "A virus is like a living thing because it **reproduces** (makes copies). It is unlike one because it has **no cells**. Be careful not to swap these."),
      T("Cảm ứng và vận động dễ bị nhầm: cảm ứng là **nhận ra** sự thay đổi, còn vận động là **di chuyển** hay đổi vị trí.",
        "Sensitivity and movement are easy to mix up: sensitivity is **noticing** a change, movement is **changing position**.")
    ],
    asks: [["prog2024", "2Q9"], ["prog2025", "2Q9"], ["prog2025", "2Q12"], ["prog2026", "2Q5"], ["prog2024", "2Q1"]],
    links: [{ unit: 4, sec: "4.1" }, { unit: 4, sec: "4.2" }, { unit: 4, sec: "4.3" }],
    cards: [
      C("MRS GREN là viết tắt của những gì?", "What does MRS GREN stand for?", "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition.", "Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition."),
      C("Loài là gì?", "What is a species?", "Một nhóm sinh vật giao phối được với nhau và sinh ra con non có khả năng sinh sản.", "A group of organisms that can breed together and produce fertile offspring."),
      C("Vì sao ngựa và lừa là hai loài khác nhau?", "Why are horses and donkeys different species?", "Vì con của chúng là con la, mà con la không sinh sản được.", "Because their young, the mule, cannot reproduce."),
      C("Nêu một lí do virus không giống sinh vật sống.", "Give one reason a virus is not like a living thing.", "Nó không có tế bào, và không tự sinh sản được nếu không ở trong một tế bào sống.", "It has no cells, and it cannot reproduce outside a living cell."),
      C("Cây hướng dương quay về phía cửa sổ cho thấy hai đặc điểm nào?", "A sunflower turning to the window shows which two characteristics?", "Cảm ứng và vận động.", "Sensitivity and movement.")
    ]
  });

  c.topics.push({
    id: "keys", order: 3, strand: "bio", icon: "🗝️",
    title: T("Khoá phân loại", "Dichotomous keys"),
    core: [
      T("**Khoá lưỡng phân** là một chuỗi câu hỏi, mỗi câu chỉ có **hai** câu trả lời là có hoặc không. Mỗi câu chia nhóm sinh vật làm đôi, cứ thế cho đến khi chỉ còn lại một sinh vật.",
        "A **dichotomous key** is a chain of questions, each with only **two** answers: yes or no. Each question splits the group in two until only one organism is left."),
      T("Khi dùng khoá, em bắt đầu từ câu 1 với một sinh vật, rồi đi lần lượt theo câu trả lời, không bỏ qua bước nào.",
        "To use a key, start at question 1 with one organism and follow your answers step by step, without skipping any."),
      T("Khi tự viết khoá, em chọn đặc điểm **nhìn thấy rõ và chắc chắn**, như hình dạng lá, mép lá trơn hay có răng cưa, có vây hay không. Tránh những chữ như «to, nhỏ, đẹp».",
        "When you write a key, choose features you can **see clearly and for sure**, like leaf shape, smooth or toothed edges, fins or no fins. Avoid words like «big, small, pretty»."),
      T("Mỗi câu trong khoá phải trả lời được bằng «có» hoặc «không», và hai nhánh phải ghi rõ «Có» và «Không».",
        "Each question must be answered with «yes» or «no», and the two branches should be labelled «Yes» and «No».")
    ],
    traps: [
      T("Câu hỏi như «Lá có hình gì?» không trả lời bằng có/không được, nên không dùng được trong khoá lưỡng phân.",
        "A question like «What shape is the leaf?» cannot be answered yes or no, so it does not work in a dichotomous key."),
      T("Nhiều bạn quên ghi «Có» và «Không» ở hai nhánh của sơ đồ khoá — mất điểm đáng tiếc.",
        "Many students forget to label the two branches «Yes» and «No» — an easy mark lost."),
      T("Khi đã ra tên sinh vật, em đọc lại các câu trả lời một lần nữa để chắc mình không đi nhầm nhánh.",
        "Once you reach a name, read your answers again to make sure you did not take a wrong branch.")
    ],
    asks: [["prog2024", "2Q1"], ["prog2026", "2Q9"]],
    links: [{ unit: 4, sec: "4.4" }, { unit: 4, sec: "4.5" }],
    cards: [
      C("«Lưỡng phân» nghĩa là gì?", "What does «dichotomous» mean?", "Chia làm hai: mỗi câu hỏi có đúng hai lựa chọn.", "Splitting in two: each question has exactly two choices."),
      C("Nêu một câu hỏi tốt để đưa vào khoá phân loại lá.", "Give a good question for a key to leaves.", "Ví dụ: «Mép lá có răng cưa không?» — ai nhìn cũng thấy, trả lời được có hoặc không.", "For example: «Does the leaf have a toothed edge?» — anyone can see it and answer yes or no."),
      C("Vì sao không nên dùng «lá to» trong khoá?", "Why should you avoid «big leaf» in a key?", "Vì to hay nhỏ mỗi người thấy một khác, và lá cùng loài cũng có cái to cái nhỏ.", "Because people judge big or small differently, and leaves of one kind come in different sizes.")
    ]
  });

  c.topics.push({
    id: "food", order: 4, strand: "bio", icon: "🦁",
    title: T("Chuỗi thức ăn, lưới thức ăn và sinh vật phân giải", "Food chains, food webs and decomposers"),
    core: [
      T("Mọi năng lượng đều bắt đầu từ **Mặt Trời**. **Sinh vật sản xuất** như cây xanh, tảo hay thực vật phù du tự làm ra thức ăn, nên chúng luôn đứng ở đầu chuỗi.",
        "All the energy starts from the **Sun**. **Producers** such as green plants, algae and phytoplankton make their own food, so they always start the chain."),
      T("**Mũi tên** trong chuỗi thức ăn cho biết năng lượng đi về đâu: từ con bị ăn sang con ăn nó. Ví dụ «cỏ → châu chấu» nghĩa là châu chấu ăn cỏ.",
        "The **arrows** in a food chain show where the energy goes: from the thing that is eaten to the thing that eats it. «grass → grasshopper» means the grasshopper eats the grass."),
      T("Các con vật đều là **sinh vật tiêu thụ**: con chỉ ăn thực vật gọi là **động vật ăn cỏ**, con ăn động vật khác gọi là **động vật ăn thịt**. Con đi săn là **kẻ săn mồi**, con bị săn là **con mồi**.",
        "Animals are all **consumers**: those that eat only plants are **herbivores**, those that eat other animals are **carnivores**. The hunter is the **predator**; the hunted animal is the **prey**."),
      T("**Sinh vật phân giải** như vi khuẩn và nấm phân huỷ xác chết và chất thải, trả **chất dinh dưỡng** (muối khoáng) về đất để cây hút lên qua rễ.",
        "**Decomposers** such as bacteria and fungi break down dead things and waste, returning **nutrients** (minerals) to the soil for plants to take up through their roots."),
      T("Càng đi lên cao trong chuỗi, **năng lượng càng ít dần**, vì mỗi con dùng phần lớn năng lượng để sống, di chuyển và giữ ấm. Ví dụ bậc 1 có 20 000 kJ, đến bậc 4 chỉ còn 500 kJ.",
        "The higher up the chain, the **less energy** there is, because each animal uses most of its energy to live, move and keep warm. For example level 1 has 20 000 kJ but level 4 only 500 kJ."),
      T("Nếu một loài bị giảm, con ăn nó sẽ thiếu thức ăn và giảm theo, còn con mồi của nó có thể tăng lên. Khi trả lời, em kể lần lượt từng bước một nhé.",
        "If one species goes down, whatever eats it has less food and goes down too, while its own prey may go up. In your answer, explain it one step at a time.")
    ],
    traps: [
      T("Nhiều bạn vẽ mũi tên ngược chiều. Em nhớ: mũi tên luôn chỉ vào **con đang ăn**.",
        "Many students draw the arrows the wrong way. Remember: the arrow always points to **the one doing the eating**."),
      T("Chỉ viết «sinh vật phân giải ăn xác chết» là chưa đủ điểm. Em cần nói thêm chúng **trả chất dinh dưỡng về đất cho cây dùng**.",
        "Writing «decomposers eat dead things» is not enough. Add that they **return nutrients to the soil for plants to use**."),
      T("Mặt Trời là nguồn năng lượng ban đầu, nhưng nó không phải sinh vật, nên em không vẽ Mặt Trời vào chuỗi thức ăn trừ khi đề yêu cầu.",
        "The Sun is where the energy comes from, but it is not a living thing, so do not draw it in the food chain unless the paper asks.")
    ],
    asks: [["prog2024", "2Q5"], ["prog2025", "2Q14"], ["prog2026", "2Q11"]],
    links: [{ unit: 7, sec: "7.1" }, { unit: 7, sec: "7.2" }, { unit: 7, sec: "7.3" }, { unit: 7, sec: "7.4" }],
    cards: [
      C("Mũi tên trong chuỗi thức ăn có ý nghĩa gì?", "What does an arrow in a food chain show?", "Năng lượng đi từ con bị ăn sang con ăn nó.", "Energy moving from the thing eaten to the thing that eats it."),
      C("Ở đại dương, sinh vật nào là sinh vật sản xuất?", "What is a producer in the ocean?", "Thực vật phù du hoặc tảo — chúng tự quang hợp.", "Phytoplankton or algae — they make food by photosynthesis."),
      C("Sinh vật phân giải có vai trò gì?", "What do decomposers do?", "Phân huỷ xác chết và chất thải, trả chất dinh dưỡng về đất cho cây.", "They break down dead things and waste, returning nutrients to the soil for plants."),
      C("Đi lên các bậc cao hơn trong chuỗi, năng lượng thay đổi ra sao?", "How does energy change further up the chain?", "Ít dần — bậc càng cao năng lượng càng ít.", "It goes down — the higher the level, the less energy."),
      C("Kể tên hai nhóm sinh vật phân giải chính.", "Name the two main groups of decomposers.", "Vi khuẩn và nấm.", "Bacteria and fungi.")
    ]
  });

  // ───────────── Chemistry ─────────────
  c.topics.push({
    id: "particles", order: 5, strand: "chem", icon: "🧊",
    cap: T("Chất rắn: hạt xếp đều và sát nhau. Chất lỏng: hạt vẫn sát nhau nhưng lộn xộn. Chất khí: hạt ở xa nhau và lộn xộn.", "Solid: particles in neat rows, touching. Liquid: still touching but jumbled. Gas: far apart and jumbled."),
    title: T("Mô hình hạt, sự chuyển thể và vòng tuần hoàn của nước", "The particle model, changes of state and the water cycle"),
    core: [
      T("Trong **chất rắn**, các hạt xếp **đều đặn, cố định** và sát nhau, chỉ rung nhẹ tại chỗ. Trong **chất lỏng**, các hạt vẫn **sát nhau** nhưng xếp **lộn xộn** và trượt qua nhau được. Trong **chất khí**, các hạt ở **xa nhau**, lộn xộn và bay nhanh khắp nơi.",
        "In a **solid** the particles are in **neat, fixed** rows and touching; they only vibrate. In a **liquid** they are still **touching** but **jumbled**, and slide past each other. In a **gas** they are **far apart**, jumbled and move fast in all directions."),
      T("Chất rắn và chất lỏng giống nhau ở chỗ các hạt đều **sát nhau**, nên rất khó nén. Chất lỏng và chất khí giống nhau ở chỗ các hạt xếp **lộn xộn**, nên chúng chảy được.",
        "Solids and liquids are alike because their particles are **touching**, so they are hard to squash. Liquids and gases are alike because their particles are **jumbled**, so they can flow."),
      T("Tên các sự chuyển thể: **nóng chảy** (rắn thành lỏng), **đông đặc** (lỏng thành rắn), **bay hơi** hay **sôi** (lỏng thành khí), **ngưng tụ** (khí thành lỏng).",
        "The changes of state are: **melting** (solid to liquid), **freezing** (liquid to solid), **evaporation** or **boiling** (liquid to gas) and **condensation** (gas to liquid)."),
      T("Vòng tuần hoàn của nước: nước biển **bay hơi** thành hơi nước; hơi nước **ngưng tụ** thành mây; mây cho **mưa** (precipitation); nước mưa **chảy tràn** trên mặt đất (run-off) về sông và biển.",
        "The water cycle: sea water **evaporates** into water vapour; the vapour **condenses** into clouds; clouds give **precipitation** (rain, snow); rainwater **runs off** the land into rivers and the sea."),
      T("Khi vẽ chất lỏng, em vẽ các hình tròn **cùng cỡ**, **chạm vào nhau** nhưng **không xếp thành hàng**.",
        "To draw a liquid, draw circles of the **same size**, **touching each other**, but **not in rows**.")
    ],
    traps: [
      T("Nhiều bạn vẽ chất lỏng với các hạt cách xa nhau — đó lại là hình của chất khí rồi.",
        "Many students draw a liquid with the particles far apart — that is actually a gas."),
      T("Bay hơi và ngưng tụ rất dễ bị đổi chỗ. Mẹo nhỏ: bay hơi là nước «bay» lên thành hơi; ngưng tụ là hơi «tụ» lại thành giọt.",
        "Evaporation and condensation are easy to swap. Tip: evaporation is water going up as vapour; condensation is vapour gathering into drops."),
      T("Khi bị đun nóng, các hạt **không to lên**. Chúng chỉ chuyển động nhanh hơn và cách xa nhau hơn.",
        "When heated, particles do **not get bigger**. They just move faster and spread further apart.")
    ],
    asks: [["prog2024", "1Q8"], ["prog2024", "1Q2"], ["prog2026", "2Q6"]],
    links: [{ unit: 2, sec: "2.1" }, { unit: 2, sec: "2.2" }, { unit: 2, sec: "2.3" }, { unit: 2, sec: "2.4" }],
    cards: [
      C("Các hạt trong chất rắn được sắp xếp thế nào?", "How are the particles in a solid arranged?", "Xếp thành hàng đều đặn, cố định, sát nhau; chỉ rung nhẹ tại chỗ.", "In neat fixed rows, touching; they only vibrate."),
      C("Chất rắn và chất lỏng giống nhau ở điểm nào?", "What do solids and liquids have in common?", "Các hạt đều sát nhau, chạm vào nhau.", "Their particles are close together, touching."),
      C("Hơi nước biến thành mây — đó là quá trình gì?", "Water vapour turning into clouds is called what?", "Ngưng tụ (condensation).", "Condensation."),
      C("Nước mưa chảy trên mặt đất về sông gọi là gì?", "Rainwater flowing over the land into rivers is called what?", "Chảy tràn (run-off).", "Run-off."),
      C("Mưa và tuyết rơi từ mây gọi chung là gì?", "Rain and snow falling from clouds are called what?", "Giáng thuỷ (precipitation).", "Precipitation.")
    ]
  });

  c.topics.push({
    id: "atoms", order: 6, strand: "chem", icon: "⚛️",
    title: T("Nguyên tố, hợp chất, hỗn hợp và không khí", "Elements, compounds, mixtures and air"),
    core: [
      T("**Nguyên tố** chỉ có một loại nguyên tử. **Hợp chất** có hai loại nguyên tử trở lên **liên kết hoá học** với nhau, ví dụ H₂O, CO₂, NH₃. **Hỗn hợp** là các chất trộn lẫn nhưng **không liên kết** với nhau, nên mỗi chất vẫn giữ tính chất riêng.",
        "An **element** has only one type of atom. A **compound** has two or more types of atom **chemically joined**, like H₂O, CO₂, NH₃. A **mixture** has substances mixed together but **not joined**, so each keeps its own properties."),
      T("Cách đọc hình các hạt: nếu mọi hạt giống nhau và chỉ có một loại nguyên tử thì đó là nguyên tố; nếu mọi hạt giống nhau nhưng mỗi hạt có hai loại nguyên tử thì đó là hợp chất; nếu có nhiều loại hạt khác nhau thì đó là hỗn hợp.",
        "Reading particle pictures: if all the particles are the same and have one type of atom, it is an element; if they are all the same but each has two types of atom, it is a compound; if there are different kinds of particle, it is a mixture."),
      T("Kí hiệu hoá học có 1 hoặc 2 chữ cái, chữ đầu viết hoa (O, Mg, Cl). Một số kí hiệu lấy từ **tên Latin** nên trông lạ: Na (natrium), Fe (ferrum), Cu (cuprum), Ag (argentum), Au (aurum), Pb (plumbum), K (kalium).",
        "Chemical symbols have 1 or 2 letters, the first one a capital (O, Mg, Cl). Some come from **Latin names**, so they look odd: Na (natrium), Fe (ferrum), Cu (cuprum), Ag (argentum), Au (aurum), Pb (plumbum), K (kalium)."),
      T("Trong phản ứng hoá học, các nguyên tử chỉ đổi chỗ ghép với nhau, nên **số nguyên tử mỗi loại luôn giữ nguyên**. Ví dụ 3H₂ + N₂ tạo ra 2NH₃: hai bên đều có 6 nguyên tử H và 2 nguyên tử N.",
        "In a chemical reaction the atoms only swap partners, so **the number of each type of atom stays the same**. For example 3H₂ + N₂ makes 2NH₃: both sides have 6 H atoms and 2 N atoms."),
      T("**Không khí** là một hỗn hợp: khoảng **78% nitrogen**, **21% oxygen**, gần 1% argon và chỉ khoảng 0,04% carbon dioxide (nếu không khí ẩm thì có thêm hơi nước).",
        "**Air** is a mixture: about **78% nitrogen**, **21% oxygen**, nearly 1% argon and only about 0.04% carbon dioxide (plus water vapour if the air is damp)."),
      T("**Hợp kim** là **hỗn hợp** của một kim loại với chất khác. Ví dụ thép là sắt trộn với carbon, đồng thau là đồng trộn với kẽm.",
        "An **alloy** is a **mixture** of a metal with something else. For example steel is iron mixed with carbon, and brass is copper mixed with zinc.")
    ],
    traps: [
      T("Nhiều bạn nghĩ O₂ là hợp chất vì có hai nguyên tử. Thật ra hai nguyên tử ấy cùng một loại, nên O₂ là **nguyên tố**.",
        "Many students think O₂ is a compound because it has two atoms. In fact both atoms are the same type, so O₂ is an **element**."),
      T("Hợp kim là **hỗn hợp**, không phải hợp chất, vì các chất trong đó chỉ trộn với nhau chứ không liên kết hoá học.",
        "An alloy is a **mixture**, not a compound, because its substances are mixed, not chemically joined."),
      T("Khi đề hỏi hạn chế của mô hình hạt, em có thể nói: nguyên tử thật không có màu, kích thước vẽ không đúng tỉ lệ, và mô hình không cho thấy các liên kết bị phá và tạo ra thế nào.",
        "If asked what is wrong with a particle model, you can say: real atoms have no colour, the sizes are not to scale, and the model does not show how bonds break and form."),
      T("Nếu đề nói không khí «khô», em đừng kể hơi nước trong số các khí còn lại nhé.",
        "If the paper says the air is «dry», do not list water vapour as one of the other gases.")
    ],
    asks: [["prog2024", "1Q2"], ["prog2024", "2Q12"], ["prog2025", "2Q6"], ["prog2025", "2Q10"], ["prog2026", "2Q7"], ["prog2025", "2Q8"]],
    links: [{ unit: 2, sec: "2.5" }, { unit: 2, sec: "2.6" }, { unit: 2, sec: "2.7" }, { unit: 5, sec: "5.3" }],
    cards: [
      C("Nguyên tố và hợp chất khác nhau thế nào?", "How is an element different from a compound?", "Nguyên tố chỉ có một loại nguyên tử. Hợp chất có hai loại trở lên liên kết hoá học với nhau.", "An element has one type of atom. A compound has two or more types chemically joined."),
      C("Hỗn hợp là gì?", "What is a mixture?", "Hai chất trở lên trộn lẫn nhưng không liên kết với nhau; mỗi chất giữ tính chất riêng.", "Two or more substances mixed but not joined; each keeps its own properties."),
      C("Không khí gồm những khí chính nào?", "What are the main gases in air?", "Khoảng 78% nitrogen, 21% oxygen, gần 1% argon và rất ít carbon dioxide.", "About 78% nitrogen, 21% oxygen, nearly 1% argon and a tiny bit of carbon dioxide."),
      C("Vì sao kí hiệu của natri (sodium) lại là Na?", "Why is sodium's symbol Na?", "Vì nó lấy từ tên Latin là «natrium».", "Because it comes from the Latin name «natrium»."),
      C("Thép là nguyên tố, hợp chất hay hỗn hợp?", "Is steel an element, a compound or a mixture?", "Hỗn hợp — nó là hợp kim của sắt và carbon.", "A mixture — it is an alloy of iron and carbon."),
      C("Một phân tử NH₃ có bao nhiêu nguyên tử mỗi loại?", "How many atoms of each type are in NH₃?", "1 nguyên tử nitrogen và 3 nguyên tử hydrogen.", "1 nitrogen atom and 3 hydrogen atoms.")
    ]
  });

  c.topics.push({
    id: "metals", order: 7, strand: "chem", icon: "🔩",
    title: T("Kim loại, phi kim và cách tách hỗn hợp", "Metals, non-metals and separating mixtures"),
    core: [
      T("**Kim loại** thường sáng bóng, **dẫn điện và dẫn nhiệt tốt**, dát mỏng hay kéo thành sợi được, có nhiệt độ nóng chảy và khối lượng riêng **cao**, gõ vào kêu vang.",
        "**Metals** are usually shiny, **good conductors of electricity and heat**, can be hammered flat or pulled into wires, have **high** melting points and densities, and ring when struck."),
      T("**Phi kim** thường xỉn màu, **dẫn điện và dẫn nhiệt kém** (gọi là chất cách điện, cách nhiệt), giòn và dễ vỡ khi ở thể rắn, có nhiệt độ nóng chảy và khối lượng riêng **thấp**. Có một ngoại lệ cần nhớ: **than chì** là phi kim nhưng lại dẫn điện.",
        "**Non-metals** are usually dull, **poor conductors** (insulators), brittle when solid, with **low** melting points and densities. One exception to remember: **graphite** is a non-metal that conducts electricity."),
      T("Chỉ có **sắt, niken và coban** (và thép) bị nam châm hút. Phần lớn kim loại khác như nhôm, đồng thì không.",
        "Only **iron, nickel and cobalt** (and steel) are attracted to magnets. Most other metals, like aluminium and copper, are not."),
      T("Muốn tách hỗn hợp, em dựa vào điểm khác nhau của các chất: **lọc** để tách chất rắn không tan; **cho bay hơi** để lấy lại chất rắn đã tan như muối; **chưng cất** với ống sinh hàn để tách các chất lỏng có nhiệt độ sôi khác nhau; **dùng nam châm** để lấy sắt ra.",
        "To separate a mixture, use a difference between the substances: **filter** to remove an insoluble solid; **evaporate** to get back a dissolved solid like salt; **distil** with a condenser to separate liquids with different boiling points; **use a magnet** to pull out iron."),
      T("Ví dụ cát lẫn muối: em cho vào nước để muối tan, **lọc** để giữ cát lại, rồi **đun cho nước bay hơi** để thu muối.",
        "Example — sand mixed with salt: add water so the salt dissolves, **filter** to keep the sand, then **evaporate** the water to get the salt.")
    ],
    traps: [
      T("Không phải kim loại nào cũng bị nam châm hút đâu nhé — lon nhôm hay đồng xu đồng thì không.",
        "Not every metal is magnetic — an aluminium can or a copper coin is not."),
      T("Khi điền bảng so sánh, em dùng chữ «cao» hay «thấp» cho nhiệt độ nóng chảy và khối lượng riêng, chứ không dùng chữ «tốt».",
        "When filling in a comparison table, use «high» or «low» for melting point and density, not «good»."),
      T("Lọc không tách được muối đã tan, vì muối hoà vào nước và đi qua giấy lọc cùng với nước.",
        "Filtering cannot remove dissolved salt, because the salt is in the water and passes through the filter paper with it.")
    ],
    asks: [["prog2024", "2Q2"], ["prog2025", "2Q10"]],
    links: [{ unit: 5, sec: "5.1" }, { unit: 5, sec: "5.2" }, { unit: 5, sec: "5.4" }],
    cards: [
      C("Kể ba tính chất vật lí của kim loại.", "Give three physical properties of metals.", "Sáng bóng, dẫn điện tốt, dẫn nhiệt tốt (ngoài ra: dát mỏng được, nóng chảy ở nhiệt độ cao).", "Shiny, good electrical conductor, good thermal conductor (also: can be hammered flat, high melting point)."),
      C("Phi kim nào dẫn được điện?", "Which non-metal conducts electricity?", "Than chì (graphite), một dạng của carbon.", "Graphite, a form of carbon."),
      C("Làm sao tách cát ra khỏi nước muối?", "How do you get sand out of salty water?", "Lọc — cát sẽ nằm lại trên giấy lọc.", "Filter it — the sand stays on the filter paper."),
      C("Làm sao lấy lại muối từ nước muối?", "How do you get the salt back from salty water?", "Đun cho nước bay hơi hết, muối sẽ còn lại.", "Evaporate the water and the salt is left behind.")
    ]
  });

  c.topics.push({
    id: "acids", order: 8, strand: "chem", icon: "🧪",
    title: T("Acid, kiềm, chất chỉ thị, pH và phản ứng trung hoà", "Acids, alkalis, indicators, pH and neutralisation"),
    core: [
      T("**Thang pH** đi từ 0 đến 14. Dưới 7 là **acid** (số càng nhỏ, acid càng mạnh). Đúng **7 là trung tính**, như nước tinh khiết. Trên 7 là **kiềm** (số càng lớn, kiềm càng mạnh).",
        "The **pH scale** goes from 0 to 14. Below 7 is **acid** (the lower, the stronger). Exactly **7 is neutral**, like pure water. Above 7 is **alkali** (the higher, the stronger)."),
      T("**Chất chỉ thị vạn năng** đổi màu theo pH: đỏ (acid mạnh), cam hoặc vàng (acid yếu), **xanh lá (pH 7)**, xanh lam (kiềm yếu), tím (kiềm mạnh). Em so màu với **bảng màu** để đọc ra số pH.",
        "**Universal indicator** changes colour with pH: red (strong acid), orange or yellow (weak acid), **green (pH 7)**, blue (weak alkali), purple (strong alkali). Match the colour to the **colour chart** to read the pH number."),
      T("**Giấy quỳ** chuyển đỏ trong acid và xanh lam trong kiềm. Quỳ chỉ cho em biết là acid hay kiềm, chứ không cho biết pH bằng bao nhiêu.",
        "**Litmus** turns red in acid and blue in alkali. It only tells you acid or alkali, not the pH number."),
      T("Vài ví dụ quen thuộc: giấm và nước chanh là acid; nước tẩy, xà phòng và ammonia là kiềm; sữa gần trung tính, hơi chua một chút.",
        "Some everyday examples: vinegar and lemon juice are acids; bleach, soap and ammonia are alkalis; milk is nearly neutral, very slightly acidic."),
      T("**Phản ứng trung hoà**: acid gặp kiềm tạo ra **muối và nước**. Thêm acid vào kiềm thì pH **giảm dần** về 7; thêm kiềm (hoặc chất như calcium carbonate) vào acid thì pH **tăng dần** về 7.",
        "**Neutralisation**: an acid and an alkali make **a salt and water**. Adding acid to an alkali makes the pH **fall** towards 7; adding alkali (or something like calcium carbonate) to an acid makes the pH **rise** towards 7."),
      T("Phản ứng trung hoà **toả nhiệt**, nên hỗn hợp **ấm lên**. Thêm càng nhiều kiềm (cho đến khi trung hoà hết acid) thì nhiệt độ tăng càng nhiều.",
        "Neutralisation **gives out heat**, so the mixture **warms up**. The more alkali you add (until all the acid is used up), the bigger the rise.")
    ],
    traps: [
      T("Muốn đo **số pH**, em dùng chất chỉ thị vạn năng hoặc giấy pH rồi so bảng màu. Giấy quỳ thì không đọc được số pH.",
        "To measure the **pH number**, use universal indicator or pH paper and the colour chart. Litmus cannot give a number."),
      T("Khi mô tả cách đo pH, em viết đủ 3 bước: nhỏ chất chỉ thị vạn năng vào từng mẫu, ghi lại màu, rồi so với bảng màu để đọc pH.",
        "When describing how to find the pH, give all 3 steps: add universal indicator to each sample, note the colour, then match it to the colour chart."),
      T("Khi thêm chất trung hoà vào acid, pH của acid **tăng lên** về 7 chứ không giảm. Em nhớ: pH luôn đi về phía số 7.",
        "When something neutralises an acid, the pH **goes up** towards 7, not down. Remember: the pH always heads towards 7."),
      T("Hai kí hiệu nguy hiểm hay gặp: **ăn mòn** (corrosive) vẽ chất lỏng làm hỏng tay và kim loại; **nguy hại cho môi trường** vẽ con cá và cái cây chết.",
        "Two common hazard symbols: **corrosive** shows liquid damaging a hand and metal; **hazardous to the environment** shows a dead fish and tree.")
    ],
    asks: [["prog2024", "1Q10"], ["prog2024", "2Q6"], ["prog2024", "2Q13"], ["prog2025", "2Q1"], ["prog2024", "1Q11"]],
    links: [{ unit: 5, sec: "5.5" }, { unit: 5, sec: "5.6" }, { unit: 8, sec: "8.2" }, { unit: 8, sec: "8.3" }],
    cards: [
      C("pH bằng 7 nghĩa là gì?", "What does pH 7 mean?", "Trung tính — không phải acid, cũng không phải kiềm.", "Neutral — neither acid nor alkali."),
      C("Chất chỉ thị vạn năng có màu gì trong kiềm mạnh?", "What colour is universal indicator in a strong alkali?", "Màu tím.", "Purple."),
      C("Acid và kiềm phản ứng với nhau tạo ra gì?", "What do an acid and an alkali make?", "Muối và nước — đó là phản ứng trung hoà.", "A salt and water — this is neutralisation."),
      C("Thêm dần acid vào dung dịch ammonia thì pH thay đổi thế nào?", "Adding acid to ammonia: how does the pH change?", "Giảm dần, xuống qua 7 và vào vùng acid khi acid bị dư.", "It falls, past 7 and into the acid range when there is extra acid."),
      C("Phản ứng trung hoà làm nhiệt độ thay đổi ra sao?", "How does neutralisation change the temperature?", "Nhiệt độ tăng lên, vì phản ứng toả nhiệt.", "It goes up, because heat is given out."),
      C("Giấm và nước tẩy: chất nào là acid?", "Vinegar or bleach: which is the acid?", "Giấm là acid; nước tẩy là kiềm.", "Vinegar is the acid; bleach is an alkali.")
    ]
  });

  c.topics.push({
    id: "reactions", order: 9, strand: "chem", icon: "💥",
    title: T("Phản ứng hoá học, dấu hiệu nhận biết và cách thử chất khí", "Chemical reactions, how to spot them and gas tests"),
    core: [
      T("**Phản ứng hoá học** tạo ra **chất mới** (gọi là sản phẩm) từ các chất ban đầu (chất phản ứng). Còn biến đổi vật lí như tan hay nóng chảy thì không tạo ra chất mới.",
        "A **chemical reaction** makes a **new substance** (the product) from the starting substances (the reactants). A physical change, like dissolving or melting, makes nothing new."),
      T("Dấu hiệu cho biết có phản ứng: **sủi bọt khí**, **đổi màu** (ví dụ xanh lam thành xanh lục), **nóng lên hay lạnh đi**, xuất hiện **kết tủa**, chất rắn biến mất, hoặc phát sáng.",
        "Signs of a reaction: **bubbles or fizzing**, a **colour change** (like blue to green), **getting hot or cold**, a **precipitate** forming, a solid disappearing, or light being given out."),
      T("**Kết tủa** là chất rắn **không tan** được tạo ra khi trộn hai dung dịch. Nó làm nước bị đục, rồi từ từ lắng xuống đáy.",
        "A **precipitate** is an **insoluble** solid made when two solutions are mixed. It makes the liquid cloudy, then slowly settles to the bottom."),
      T("Cách thử ba chất khí: **hydrogen** — đưa que đóm **đang cháy** lại gần sẽ nghe tiếng **«pốp»** nhỏ. **Oxygen** — que đóm **chỉ còn tàn đỏ** sẽ **bùng cháy lại**. **Carbon dioxide** — sục khí vào **nước vôi trong**, nước vôi sẽ **đục như sữa**.",
        "Testing three gases: **hydrogen** — a **lit** splint gives a small **«squeaky pop»**. **Oxygen** — a **glowing** splint **bursts back into flame**. **Carbon dioxide** — bubble it through **limewater** and the limewater turns **milky**."),
      T("Kim loại tác dụng với acid tạo ra muối và khí **hydrogen** (ví dụ magnesium với hydrochloric acid). Đá vôi (calcium carbonate) tác dụng với acid tạo ra muối, nước và khí **carbon dioxide** — em thấy sủi bọt và cục đá nhỏ dần.",
        "A metal and an acid make a salt and **hydrogen** gas (e.g. magnesium with hydrochloric acid). Limestone (calcium carbonate) and an acid make a salt, water and **carbon dioxide** — you see fizzing and the lump getting smaller.")
    ],
    traps: [
      T("Que đóm rất dễ nhầm: que **đang cháy** dùng để thử hydrogen, que **còn tàn đỏ** dùng để thử oxygen.",
        "The splints are easy to mix up: a **lit** splint tests for hydrogen, a **glowing** splint tests for oxygen."),
      T("Chỉ viết «nước vôi đổi màu» thì chưa được điểm. Em viết rõ nước vôi **đục như sữa** (milky).",
        "Writing «the limewater changes colour» does not score. Say the limewater turns **milky**."),
      T("Kết tủa là **chất rắn**, không phải bọt khí. Bọt khí cho thấy có chất khí mới, còn kết tủa cho thấy có chất rắn mới.",
        "A precipitate is a **solid**, not bubbles. Bubbles show a new gas; a precipitate shows a new solid."),
      T("Khi cục đá vôi nhỏ dần trong acid, đó không chỉ là tan ra: nó đang **phản ứng** và bị dùng hết.",
        "When limestone gets smaller in acid, it is not just dissolving: it is **reacting** and being used up.")
    ],
    asks: [["prog2024", "1Q6"], ["prog2024", "2Q6"], ["prog2024", "2Q10"], ["prog2025", "2Q1"], ["prog2026", "2Q2"], ["prog2026", "2Q14"], ["prog2026", "2Q10"]],
    links: [{ unit: 8, sec: "8.1" }, { unit: 8, sec: "8.2" }, { unit: 8, sec: "8.4" }],
    cards: [
      C("Thử khí hydrogen như thế nào?", "How do you test for hydrogen?", "Đưa que đóm đang cháy lại gần: nghe tiếng «pốp» nhỏ.", "Hold a lit splint near it: you hear a squeaky pop."),
      C("Thử khí oxygen như thế nào?", "How do you test for oxygen?", "Đưa que đóm còn tàn đỏ vào: que bùng cháy lại.", "Put a glowing splint in: it bursts back into flame."),
      C("Thử khí carbon dioxide như thế nào?", "How do you test for carbon dioxide?", "Sục khí qua nước vôi trong: nước vôi đục như sữa.", "Bubble it through limewater: it turns milky."),
      C("Kết tủa là gì?", "What is a precipitate?", "Chất rắn không tan được tạo ra khi trộn hai dung dịch.", "An insoluble solid made when two solutions are mixed."),
      C("Kể ba dấu hiệu cho biết đã có phản ứng hoá học.", "Give three signs that a chemical reaction has happened.", "Sủi bọt khí, đổi màu, nhiệt độ thay đổi (hoặc có kết tủa).", "Fizzing, a colour change, a temperature change (or a precipitate)."),
      C("Magnesium tác dụng với hydrochloric acid sinh ra khí gì?", "Which gas do magnesium and hydrochloric acid make?", "Khí hydrogen.", "Hydrogen.")
    ]
  });
})();
