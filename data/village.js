// 🏮 The village that remembers (js/memory.js, js/view-lamp.js): per lesson a guess before the film, one thing to recall without
// looking, and a riddle whose answer comes the next day. Trial: Science 8, unit 1. Texts are pairs [English, Vietnamese].
// guess: asked when the first scene of the film ends; exactly one choice has ok. recall.parts: [name, words that count…], lower case.
// teach: a friend got one thing wrong: says (exactly one part is bad), why (one choice ok, the others with the friend's answer "no"),
// tell (the learner explains; start = a way to begin; parts as in recall; model = the friend says it back).
// Never repeat a question of the lesson's practice, nor give the answer to an exercise of the book.
window.GAME_VILLAGE = {
  "s8/1.1": {
    film: "s8-1-1",
    guess: {
      q: ["What is the tube that takes air down to your lungs like?", "Cái ống đưa không khí xuống phổi trông như thế nào?"],
      choices: [
        { t: ["Soft all over, like a balloon", "Mềm hoàn toàn, như quả bóng bay"] },
        { t: ["With stiff rings, like a vacuum cleaner hose", "Có các vòng cứng, như ống máy hút bụi"], ok: true },
        { t: ["Hard all over, like a metal pipe", "Cứng hoàn toàn, như ống kim loại"] }
      ],
      after: ["The windpipe has stiff rings of cartilage. They keep it open, and it can still bend.", "Khí quản có các vòng sụn cứng. Chúng giữ cho ống luôn mở mà vẫn uốn được."]
    },
    recall: {
      q: ["Air goes in through your nose. Which parts does it pass through before it reaches your blood?", "Không khí vào qua mũi. Nó đi qua những bộ phận nào trước khi đến máu?"],
      parts: [["larynx (voicebox)", "larynx", "voicebox", "voice box", "thanh quản"], ["trachea (windpipe)", "trachea", "windpipe", "khí quản"], ["bronchi", "bronchi", "bronchus", "phế quản"], ["bronchioles", "bronchiole", "tiểu phế quản"], ["air sacs", "air sac", "alveoli", "alveolus", "túi khí", "phế nang"]],
      model: ["Larynx, trachea, bronchi, bronchioles, air sacs. The tubes get thinner and thinner.", "Thanh quản, khí quản, phế quản, tiểu phế quản, túi khí. Các ống nhỏ dần."]
    },
    riddle: {
      q: ["How many times do you breathe in one day: about 2 000, 20 000 or 200 000?", "Một ngày em thở khoảng bao nhiêu lần: 2 000, 20 000 hay 200 000?"],
      a: ["About 20 000! Resting, you take about 15 breaths a minute, and 15 × 60 × 24 = 21 600. You never had to think about it.", "Khoảng 20 000! Khi nghỉ, em thở chừng 15 lần mỗi phút, và 15 × 60 × 24 = 21 600. Vậy mà em chẳng cần nghĩ đến việc thở."]
    },
    teach: {
      says: [
        { t: ["Air goes down my windpipe.", "Không khí đi xuống khí quản của tớ."] },
        { t: ["The windpipe splits into two tubes, one for each lung.", "Khí quản chia thành hai ống, mỗi ống vào một lá phổi."] },
        { t: ["My lungs are two empty bags, like balloons.", "Hai lá phổi của tớ là hai cái túi rỗng, như bóng bay."], bad: true }
      ],
      why: {
        q: ["But they fill with air! What is inside them, then?", "Nhưng chúng chứa đầy không khí mà! Vậy bên trong có gì?"],
        choices: [
          { t: ["One big air sac in each lung", "Mỗi lá phổi có một túi khí to"], no: ["One big sac? That is still an empty bag!", "Một túi to? Thế thì vẫn là cái túi rỗng mà!"] },
          { t: ["Thinner and thinner tubes, with millions of tiny air sacs at the ends", "Các ống nhỏ dần, cuối ống là hàng triệu túi khí tí hon"], ok: true },
          { t: ["Only blood. The air stays in the windpipe.", "Chỉ có máu. Không khí ở lại trong khí quản."], no: ["Then how does the oxygen get into my blood?", "Thế thì oxygen vào máu tớ bằng cách nào?"] }
        ]
      },
      tell: {
        q: ["Tell me again: what is inside my lungs?", "Giảng lại cho tớ nhé: bên trong phổi có gì?"],
        start: "Your lungs are not empty. They are full of…",
        parts: [["thin tubes", "tube", "bronchiole", "ống", "phế quản"], ["tiny air sacs", "air sac", "alveoli", "túi khí", "phế nang"], ["like a sponge", "sponge", "spongy", "not empty", "bọt biển", "không rỗng"]],
        model: ["My lungs are more like a sponge! They are full of thin tubes, and at the ends there are tiny air sacs.", "Phổi của tớ giống miếng bọt biển hơn! Trong đó đầy những ống nhỏ, và ở cuối ống là các túi khí tí hon."]
      }
    }
  },
  "s8/1.2": {
    film: "s8-alveolus-1-2",
    guess: {
      q: ["How does oxygen get from the air in your lungs into your blood?", "Oxygen đi từ không khí trong phổi vào máu bằng cách nào?"],
      choices: [
        { t: ["Through small holes in the walls", "Qua những lỗ nhỏ trên thành túi khí"] },
        { t: ["The heart sucks it in", "Tim hút oxygen vào"] },
        { t: ["It spreads through very thin walls", "Oxygen khuếch tán qua những lớp thành rất mỏng"], ok: true }
      ],
      after: ["There are no holes. Oxygen diffuses through two walls, and each is only one cell thick.", "Không có lỗ nào cả. Oxygen khuếch tán qua hai lớp thành, mỗi lớp chỉ dày một tế bào."]
    },
    recall: {
      q: ["Which gas goes into the blood in an air sac, which gas comes out, and what are the walls like?", "Ở túi khí, khí nào đi vào máu, khí nào đi ra, và thành túi khí như thế nào?"],
      parts: [["oxygen in", "oxygen", "oxy", "o2"], ["carbon dioxide out", "carbon dioxide", "cacbonic", "co2"], ["diffusion", "diffus", "khuếch tán"], ["thin walls", "thin", "one cell", "mỏng", "một tế bào"]],
      model: ["Oxygen diffuses into the blood. Carbon dioxide diffuses out into the air sac. The walls are very thin.", "Oxygen khuếch tán vào máu. Carbon dioxide khuếch tán ra túi khí. Các lớp thành rất mỏng."]
    },
    riddle: {
      q: ["Imagine all your air sacs opened out flat. Would they cover a table, a door or a classroom floor?", "Hãy tưởng tượng trải phẳng tất cả các túi khí của em. Chúng phủ kín một cái bàn, một cánh cửa hay cả sàn lớp học?"],
      a: ["About a classroom floor! In an adult it is roughly 50 to 75 square metres, folded up inside the chest.", "Khoảng một sàn lớp học! Ở người lớn là chừng 50 đến 75 mét vuông, gấp gọn trong lồng ngực."]
    },
    teach: {
      says: [
        { t: ["The air I breathe out has no oxygen left.", "Không khí tớ thở ra không còn chút oxygen nào."], bad: true },
        { t: ["It has more carbon dioxide than the air I breathe in.", "Nó có nhiều carbon dioxide hơn không khí tớ hít vào."] },
        { t: ["That carbon dioxide comes from my blood.", "Carbon dioxide đó đến từ máu của tớ."] }
      ],
      why: {
        q: ["But my body needs oxygen! Why would it let some go?", "Nhưng cơ thể tớ cần oxygen mà! Sao lại để thoát ra?"],
        choices: [
          { t: ["The oxygen turns into carbon dioxide in the air sacs", "Oxygen biến thành carbon dioxide trong túi khí"], no: ["But the carbon dioxide was already in my blood when it got there!", "Nhưng carbon dioxide đã có sẵn trong máu khi đến đó rồi mà!"] },
          { t: ["Your nose stops the oxygen", "Mũi của bạn chặn oxygen lại"], no: ["Then how does any oxygen reach my lungs?", "Thế thì làm sao oxygen xuống phổi được?"] },
          { t: ["Only some of the oxygen has time to pass into your blood. The rest goes out again.", "Chỉ một phần oxygen kịp đi vào máu. Phần còn lại lại đi ra."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what happens to the oxygen I breathe in?", "Giảng lại cho tớ nhé: oxygen tớ hít vào đi đâu?"],
        start: "Some of the oxygen goes into…, but the air you breathe out still…",
        parts: [["some goes into the blood", "blood", "máu"], ["some oxygen is left", "left", "still", "16", "rest", "còn"], ["more carbon dioxide comes out", "carbon dioxide", "co2", "cacbonic"]],
        model: ["Some of the oxygen goes into my blood. The air I breathe out still has about 16% oxygen, and more carbon dioxide than before.", "Một phần oxygen đi vào máu tớ. Không khí thở ra vẫn còn khoảng 16% oxygen, và có nhiều carbon dioxide hơn lúc trước."]
      }
    }
  },
  "s8/1.3": {
    film: "lab-syringe",
    guess: {
      q: ["You breathe in. What happens first?", "Em hít vào. Điều gì xảy ra trước?"],
      choices: [
        { t: ["Air comes in and pushes the chest out", "Không khí vào rồi đẩy lồng ngực phồng ra"] },
        { t: ["Muscles make the chest bigger, then air comes in", "Các cơ làm lồng ngực to ra, rồi không khí mới vào"], ok: true },
        { t: ["The lungs pull themselves open", "Hai lá phổi tự kéo mình mở ra"] }
      ],
      after: ["First the muscles make the chest bigger. The pressure in the lungs falls, and then air moves in.", "Trước tiên các cơ làm lồng ngực to ra. Áp suất trong phổi giảm, rồi không khí mới đi vào."]
    },
    recall: {
      q: ["Tell the story of one breath in: ribs, diaphragm, chest, air.", "Kể lại chuyện của một lần hít vào: xương sườn, cơ hoành, lồng ngực, không khí."],
      parts: [["ribs move up and out", "rib", "sườn"], ["diaphragm moves down", "diaphragm", "hoành"], ["the chest gets bigger", "bigger", "larger", "volume", "more space", "to ra", "rộng", "thể tích", "lớn"], ["the pressure falls", "pressure", "áp suất"]],
      model: ["The ribs move up and out, the diaphragm moves down, and the chest gets bigger. The pressure falls, so air moves in.", "Xương sườn nâng lên và ra ngoài, cơ hoành hạ xuống, lồng ngực to ra. Áp suất giảm nên không khí đi vào."]
    },
    riddle: {
      q: ["Hic! Which part of your body jumps when you have hiccups?", "Hức! Khi em bị nấc, bộ phận nào trong người đang giật?"],
      a: ["Your diaphragm! It contracts suddenly and air rushes in. Then your vocal cords close quickly, and that makes the \"hic\".", "Cơ hoành! Nó co đột ngột làm không khí ùa vào. Sau đó dây thanh âm đóng nhanh lại, tạo ra tiếng \"hức\"."]
    },
    teach: {
      says: [
        { t: ["When I breathe out, my ribs move down and in.", "Khi tớ thở ra, xương sườn hạ xuống và thu vào."] },
        { t: ["My diaphragm moves down too, to push the air out.", "Cơ hoành cũng hạ xuống để đẩy không khí ra."], bad: true },
        { t: ["There is less space in my chest.", "Trong lồng ngực còn ít chỗ hơn."] }
      ],
      why: {
        q: ["Why not down? Down feels like pushing!", "Sao lại không hạ xuống? Hạ xuống giống như đang đẩy mà!"],
        choices: [
          { t: ["If it moved down, your chest would get bigger and air would come in", "Nếu nó hạ xuống, lồng ngực sẽ to ra và không khí sẽ đi vào"], ok: true },
          { t: ["The diaphragm never moves. Only the ribs do.", "Cơ hoành không bao giờ chuyển động. Chỉ có xương sườn thôi."], no: ["But I put my hand on my belly, and it moves when I breathe!", "Nhưng tớ đặt tay lên bụng thì thấy bụng chuyển động khi thở mà!"] },
          { t: ["The lungs push the air out with their own muscles", "Phổi tự đẩy không khí ra bằng cơ của nó"], no: ["Do lungs have muscles like that? I thought the ribs and the diaphragm did the moving.", "Phổi có cơ như thế à? Tớ tưởng xương sườn và cơ hoành mới chuyển động chứ."] }
        ]
      },
      tell: {
        q: ["Tell me again: how does the air get out?", "Giảng lại cho tớ nhé: không khí đi ra bằng cách nào?"],
        start: "When you breathe out, your diaphragm moves…, so your chest…",
        parts: [["the diaphragm moves up", " up", "lên"], ["the chest gets smaller", "smaller", "less space", "less room", "nhỏ", "ít chỗ"], ["the pressure rises", "pressure", "áp suất"]],
        model: ["My diaphragm moves up and my chest gets smaller. The pressure in my lungs rises, so the air goes out.", "Cơ hoành của tớ đi lên và lồng ngực nhỏ lại. Áp suất trong phổi tăng nên không khí đi ra."]
      }
    }
  },
  "s8/1.4": {
    film: "lab-peas",
    guess: {
      q: ["These peas are starting to grow in the dark. Do they give out heat?", "Những hạt đậu này đang nảy mầm trong bóng tối. Chúng có tỏa nhiệt không?"],
      choices: [
        { t: ["Yes, a little", "Có, một chút"], ok: true },
        { t: ["No, only animals make heat", "Không, chỉ động vật mới tỏa nhiệt"] },
        { t: ["No, they need sunlight for that", "Không, phải có ánh nắng mới tỏa nhiệt"] }
      ],
      after: ["Yes. Living cells respire, and respiration releases energy. Some of it warms the flask.", "Có. Tế bào sống luôn hô hấp, và hô hấp giải phóng năng lượng. Một phần làm ấm bình."]
    },
    recall: {
      q: ["Aerobic respiration: what does a cell use, what does it make, and what does it get from it?", "Hô hấp hiếu khí: tế bào dùng gì, tạo ra gì, và được lợi gì?"],
      parts: [["glucose", "glucose", "glucozơ", "đường"], ["oxygen", "oxygen", "oxy", "o2"], ["carbon dioxide", "carbon dioxide", "cacbonic", "co2"], ["water", "water", "nước"], ["energy", "energy", "năng lượng"]],
      model: ["It uses glucose and oxygen. It makes carbon dioxide and water. Energy is released for the cell.", "Tế bào dùng glucose và oxygen, tạo ra carbon dioxide và nước. Năng lượng được giải phóng cho tế bào dùng."]
    },
    riddle: {
      q: ["On a cold morning, bees crowd together and shiver. What for?", "Sáng lạnh, đàn ong túm tụm lại và rung mình. Để làm gì?"],
      a: ["To keep warm! Their muscles work and respire faster, so more heat is released. The middle of the crowd stays warm all winter.", "Để giữ ấm! Cơ của chúng hoạt động và hô hấp nhanh hơn nên tỏa nhiều nhiệt hơn. Giữa đàn ong luôn ấm suốt mùa đông."]
    },
    teach: {
      says: [
        { t: ["When I sleep, respiration stops in my cells.", "Khi tớ ngủ, hô hấp trong tế bào dừng lại."], bad: true },
        { t: ["When I run, my muscles respire faster.", "Khi tớ chạy, các cơ hô hấp nhanh hơn."] },
        { t: ["Respiration releases energy from glucose.", "Hô hấp giải phóng năng lượng từ glucose."] }
      ],
      why: {
        q: ["But I am lying still! What do I need energy for?", "Nhưng tớ nằm yên mà! Cần năng lượng để làm gì?"],
        choices: [
          { t: ["To store oxygen for the morning", "Để dự trữ oxygen cho buổi sáng"], no: ["Store oxygen? I cannot even hold my breath for two minutes!", "Dự trữ oxygen? Tớ nín thở hai phút còn không nổi!"] },
          { t: ["Your heart beats, you breathe and you stay warm. All of that needs energy.", "Tim vẫn đập, bạn vẫn thở và người vẫn ấm. Tất cả đều cần năng lượng."], ok: true },
          { t: ["You need none. Only your lungs keep working.", "Không cần. Chỉ có phổi vẫn làm việc thôi."], no: ["But breathing needs muscles, and muscles are made of cells!", "Nhưng muốn thở phải có cơ, mà cơ thì làm từ tế bào mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what do my cells do at night?", "Giảng lại cho tớ nhé: ban đêm tế bào của tớ làm gì?"],
        start: "Your cells respire all the time, because…",
        parts: [["all the time", "all the time", "always", "never stop", "even when", "luôn", "không bao giờ dừng"], ["energy", "energy", "năng lượng"], ["a job that never stops: heart, breathing, warmth", "heart", "breath", "warm", "trái tim", "tim đập", "thở", "ấm"]],
        model: ["My cells respire all the time, even when I sleep. My heart needs energy to beat, and my body needs it to stay warm.", "Tế bào của tớ luôn hô hấp, cả khi tớ ngủ. Trái tim cần năng lượng để đập, và cơ thể cần năng lượng để giữ ấm."]
      }
    }
  },
  "s8/1.5": {
    film: "s8-1-5",
    guess: {
      q: ["Take all the cells out of blood. What colour is the liquid that is left?", "Lấy hết các tế bào ra khỏi máu. Chất lỏng còn lại có màu gì?"],
      choices: [
        { t: ["Red", "Đỏ"] },
        { t: ["Blue", "Xanh dương"] },
        { t: ["Pale yellow", "Vàng nhạt"], ok: true }
      ],
      after: ["Plasma is pale yellow and mostly water. Blood looks red because of its many red cells.", "Huyết tương có màu vàng nhạt và chủ yếu là nước. Máu trông đỏ là nhờ rất nhiều hồng cầu."]
    },
    recall: {
      q: ["Name the parts of blood. What does each one do?", "Kể tên các thành phần của máu. Mỗi thành phần làm việc gì?"],
      parts: [["plasma", "plasma", "huyết tương"], ["red blood cells", "red", "hồng cầu"], ["white blood cells", "white", "bạch cầu"], ["platelets", "platelet", "tiểu cầu"]],
      model: ["Plasma carries the cells and dissolved substances. Red cells carry oxygen. White cells fight pathogens. Platelets help blood to clot.", "Huyết tương chở các tế bào và chất hòa tan. Hồng cầu chở oxygen. Bạch cầu chống mầm bệnh. Tiểu cầu giúp máu đông."]
    },
    riddle: {
      q: ["Squash a mosquito that has not bitten anyone: no red blood. Why is insect blood not red?", "Đập một con muỗi chưa đốt ai: không có máu đỏ. Vì sao máu côn trùng không đỏ?"],
      a: ["Most insects have no red blood cells. Air goes straight to their cells through tiny tubes, so their blood does not need to carry oxygen.", "Hầu hết côn trùng không có hồng cầu. Không khí đi thẳng đến tế bào qua những ống nhỏ li ti, nên máu của chúng không cần chở oxygen."]
    },
    teach: {
      says: [
        { t: ["Red blood cells carry oxygen.", "Hồng cầu chở oxygen."] },
        { t: ["Blood with little oxygen is blue, like the veins on my wrist.", "Máu có ít oxygen thì màu xanh, như tĩnh mạch ở cổ tay tớ."], bad: true },
        { t: ["Blood with a lot of oxygen is bright red.", "Máu có nhiều oxygen thì đỏ tươi."] }
      ],
      why: {
        q: ["But look at my wrist! Why do I see blue lines?", "Nhưng nhìn cổ tay tớ này! Sao tớ thấy những đường màu xanh?"],
        choices: [
          { t: ["The plasma in them is blue", "Huyết tương trong đó màu xanh"], no: ["Plasma? I thought it was pale yellow!", "Huyết tương à? Tớ tưởng nó màu vàng nhạt chứ!"] },
          { t: ["There are no red blood cells in veins", "Trong tĩnh mạch không có hồng cầu"], no: ["Then where do the red cells go? They have to get back to the lungs!", "Thế hồng cầu đi đâu? Chúng phải quay về phổi mà!"] },
          { t: ["The blood in them is dark red. Veins only look blue through your skin.", "Máu trong đó màu đỏ sẫm. Tĩnh mạch chỉ trông xanh khi nhìn qua da."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what colour is my blood?", "Giảng lại cho tớ nhé: máu của tớ màu gì?"],
        start: "Your blood is always…. With less oxygen it is…",
        parts: [["always red", "red", "đỏ"], ["darker with less oxygen", "dark", "sẫm", "thẫm"], ["it only looks blue through the skin", "skin", "look blue", "looks blue", "qua da", "làn da"]],
        model: ["My blood is always red. With less oxygen it is dark red, and my veins only look blue through my skin.", "Máu của tớ luôn màu đỏ. Khi ít oxygen hơn, nó đỏ sẫm, và tĩnh mạch chỉ trông xanh khi nhìn qua da."]
      }
    }
  }
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
