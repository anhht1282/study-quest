// 🏮 The village that remembers (js/memory.js, js/view-lamp.js): per lesson a guess before the film, one thing to recall without
// looking, and a riddle whose answer comes the next day. Trial: Science 8, unit 1. Texts are pairs [English, Vietnamese].
// guess: asked when the first scene of the film ends; exactly one choice has ok. recall.parts: [name, words that count…], lower case.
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
    }
  }
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
