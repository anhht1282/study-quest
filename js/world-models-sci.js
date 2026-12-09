// 🧊 Concept models of Cambridge Lower Secondary Science Stage 7 (book "s7"): which unit shows which model,
// and the words beside it. The models themselves: js/world3d/models-sci.js. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};
MQ.worldModels = MQ.worldModels || { of: {}, info: {} };
(function (M) {
  const of = {
    "s7": {
      1: "sc-plant-cell", 2: "sc-states", 3: "sc-solar", 4: "sc-key", 5: "sc-ph",
      6: "sc-earth", 7: "sc-foodchain", 8: "sc-reaction", 9: "sc-circuit"
    }
  };
  Object.keys(of).forEach(function (b) { M.of[b] = Object.assign(M.of[b] || {}, of[b]); });
  Object.assign(M.info, {
    "sc-plant-cell": {
      title: { vi: "Tế bào thực vật cắt mở", en: "A plant cell cut open" },
      text: {
        vi: "Tế bào thực vật có thành tế bào (1) cứng bọc ngoài, màng tế bào (2) kiểm soát chất ra vào, tế bào chất (3) dạng keo nơi diễn ra các phản ứng, nhân (4) điều khiển tế bào, lục lạp (5) quang hợp tạo thức ăn và không bào (6) chứa dịch bào.",
        en: "A plant cell has a strong cell wall (1) outside, a cell membrane (2) that controls what goes in and out, jelly-like cytoplasm (3) where reactions happen, a nucleus (4) that controls the cell, chloroplasts (5) that make food by photosynthesis and a sap vacuole (6) full of cell sap."
      },
      watch: {
        vi: "Mặt trước hạ xuống, viên sáng lần lượt chỉ vào từng phần 1 → 6; hãy gọi tên phần đang nhấp nháy.",
        en: "The front slides down and the bright marker visits parts 1 → 6 in turn; name the part that is pulsing."
      }
    },
    "sc-states": {
      title: { vi: "Hạt trong chất rắn, lỏng, khí", en: "Particles in solid, liquid and gas" },
      text: {
        vi: "Ở thể rắn, các hạt xếp sát nhau theo hàng lối và chỉ dao động tại chỗ. Khi được đun nóng, các hạt có thêm năng lượng: chúng trượt qua nhau (thể lỏng), rồi tách xa nhau và bay nhanh về mọi hướng (thể khí). Các hạt vẫn là những hạt cũ, không đổi thành hạt khác.",
        en: "In a solid the particles are packed in regular rows and only vibrate on the spot. When heated they gain energy: they slide past each other (liquid), then move far apart and fly quickly in all directions (gas). The particles themselves stay the same."
      },
      watch: {
        vi: "Ngọn lửa bật lên: mạng hạt (s) tan rã thành các lớp trượt (l) rồi bay khắp bình (g); để ý nhiệt kế đứng yên trong lúc chất đang đổi thể.",
        en: "The flame comes on: the lattice (s) breaks into sliding layers (l), then fills the beaker (g); notice the thermometer stays level while the state is changing."
      }
    },
    "sc-solar": {
      title: { vi: "Lực hấp dẫn và quỹ đạo hành tinh", en: "Gravity and the planets' orbits" },
      text: {
        vi: "Lực hấp dẫn của Mặt Trời kéo các hành tinh về phía nó và giữ chúng chuyển động trên quỹ đạo. Hành tinh càng gần Mặt Trời thì quay hết một vòng càng nhanh. Mặt Trăng cũng được lực hấp dẫn của Trái Đất giữ trên quỹ đạo.",
        en: "The Sun's gravity pulls the planets towards it and keeps them moving in orbit. The closer a planet is to the Sun, the less time one orbit takes. The Moon is held in orbit by the Earth's gravity in the same way."
      },
      watch: {
        vi: "Mũi tên đỏ là lực hấp dẫn kéo Trái Đất về phía Mặt Trời; quả cầu mờ cho thấy nếu không có lực ấy, Trái Đất sẽ bay thẳng ra xa.",
        en: "The red arrow is gravity pulling the Earth towards the Sun; the faint ball shows that without it the Earth would fly off in a straight line."
      }
    },
    "sc-key": {
      title: { vi: "Khoá lưỡng phân", en: "A dichotomous key" },
      text: {
        vi: "Khoá lưỡng phân nhận dạng sinh vật bằng chuỗi câu hỏi chỉ có hai đáp án: có (nhánh xanh) hoặc không (nhánh đỏ). Ở đây: (1) Có chân không? (2) Có vỏ không? (3) Có 8 chân không? Mỗi câu trả lời dẫn tới một nhánh, cho đến khi biết tên sinh vật.",
        en: "A dichotomous key identifies an organism with a chain of questions that have only two answers: yes (green branch) or no (red branch). Here: (1) Does it have legs? (2) Does it have a shell? (3) Does it have 8 legs? Each answer leads down one branch until the organism is named."
      },
      watch: {
        vi: "Theo dõi giun, ốc sên, bọ cánh cứng và nhện lần lượt đi từ câu hỏi 1 xuống đúng ô của mình.",
        en: "Follow the worm, the snail, the beetle and the spider from question 1 down to their own place."
      }
    },
    "sc-ph": {
      title: { vi: "Thang pH và chất chỉ thị vạn năng", en: "The pH scale and universal indicator" },
      text: {
        vi: "Thang pH cho biết dung dịch có tính acid hay kiềm mạnh đến đâu: pH nhỏ hơn 7 là acid, pH 7 là trung tính, pH lớn hơn 7 là kiềm. Chất chỉ thị vạn năng đổi màu theo pH: đỏ (acid mạnh), lục (trung tính), tím (kiềm mạnh).",
        en: "The pH scale shows how acidic or alkaline a solution is: below pH 7 is acidic, pH 7 is neutral, above pH 7 is alkaline. Universal indicator changes colour with pH: red (strong acid), green (neutral), purple (strong alkali)."
      },
      watch: {
        vi: "Nhỏ chất chỉ thị vào nước chanh, nước tinh khiết rồi nước xà phòng: bình đổi màu và mũi tên chỉ đúng vị trí trên thang pH.",
        en: "Indicator is dropped into lemon juice, pure water and soapy water: the flask changes colour and the pointer finds the place on the pH scale."
      }
    },
    "sc-earth": {
      title: { vi: "Cấu tạo bên trong Trái Đất", en: "The structure of the Earth" },
      text: {
        vi: "Trái Đất gồm nhiều lớp: lớp vỏ (1) rắn và mỏng, lớp manti (2) dày và nóng, có thể chảy rất chậm, lõi ngoài (3) là kim loại lỏng, lõi trong (4) là kim loại rắn. Càng vào sâu, nhiệt độ càng cao.",
        en: "The Earth is made of layers: a thin solid crust (1), a thick hot mantle (2) that can flow very slowly, a liquid metal outer core (3) and a solid metal inner core (4). The deeper you go, the hotter it gets."
      },
      watch: {
        vi: "Viên sáng đi từ mặt đất vào tâm; mỗi lớp sáng lên khi viên sáng tới nơi. Các chấm vàng là dòng vật chất chuyển động rất chậm trong manti.",
        en: "The bright marker travels from the surface to the centre; each layer lights up as it arrives. The yellow dots show the very slow currents in the mantle."
      }
    },
    "sc-eclipse": {
      title: { vi: "Nhật thực và nguyệt thực", en: "Solar and lunar eclipses" },
      text: {
        vi: "Nhật thực xảy ra khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất, bóng của Mặt Trăng in lên Trái Đất. Nguyệt thực xảy ra khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng, Mặt Trăng đi vào bóng của Trái Đất.",
        en: "A solar eclipse happens when the Moon passes between the Sun and the Earth, so the Moon's shadow falls on the Earth. A lunar eclipse happens when the Earth is between the Sun and the Moon, so the Moon moves into the Earth's shadow."
      },
      watch: {
        vi: "Khi Mặt Trăng ở giữa, một đốm tối hiện trên Trái Đất (nhật thực); khi Mặt Trăng ra sau Trái Đất, nó chuyển màu đỏ sẫm (nguyệt thực).",
        en: "When the Moon is in between, a dark spot appears on the Earth (solar eclipse); when the Moon goes behind the Earth it turns dark red (lunar eclipse)."
      }
    },
    "sc-foodchain": {
      title: { vi: "Chuỗi thức ăn và sinh vật phân giải", en: "A food chain and its decomposers" },
      text: {
        vi: "Năng lượng từ ánh sáng Mặt Trời được sinh vật sản xuất (cây xanh) giữ lại, rồi truyền sang sinh vật tiêu thụ (thỏ, cáo) qua thức ăn; mỗi bậc chỉ nhận được một phần. Sinh vật phân giải (nấm, vi khuẩn) phân huỷ xác và chất thải, trả chất dinh dưỡng về đất cho cây.",
        en: "Energy from sunlight is captured by the producer (the green plant) and passed on to the consumers (rabbit, fox) in their food; each step gets only part of it. Decomposers (fungi, bacteria) break down dead organisms and waste, returning nutrients to the soil for plants."
      },
      watch: {
        vi: "Quả cầu năng lượng màu cam nhỏ dần qua mỗi bậc; chấm nâu là xác và chất thải đi tới nấm, chấm xanh ngọc là chất dinh dưỡng quay về cây.",
        en: "The orange energy blobs get smaller at each step; brown dots are dead material and waste going to the fungi, turquoise dots are nutrients going back to the plant."
      }
    },
    "sc-reaction": {
      title: { vi: "Phản ứng hoá học: sắt + lưu huỳnh", en: "A chemical reaction: iron + sulfur" },
      text: {
        vi: "Trộn sắt với lưu huỳnh chỉ được một hỗn hợp. Khi đun nóng, nguyên tử sắt liên kết với nguyên tử lưu huỳnh tạo ra chất mới là iron sulfide (FeS) có tính chất khác hẳn. Trong phản ứng hoá học, các nguyên tử không mất đi mà chỉ sắp xếp lại.",
        en: "Mixing iron and sulfur only makes a mixture. When heated, the iron atoms bond with the sulfur atoms to make a new substance, iron sulfide (FeS), with different properties. In a chemical reaction the atoms are not lost, only rearranged."
      },
      watch: {
        vi: "Hai nhóm nguyên tử trộn vào nhau, ngọn lửa bật lên, rồi chúng xếp xen kẽ và nối với nhau; đếm thử xem số nguyên tử có thay đổi không.",
        en: "The two groups of atoms mix, the flame comes on, then they line up alternately and join; count whether the number of atoms changes."
      }
    },
    "sc-neutral": {
      title: { vi: "Phản ứng trung hoà", en: "Neutralisation" },
      text: {
        vi: "Khi thêm kiềm vào acid, chúng phản ứng với nhau và pH tăng dần về 7: đó là phản ứng trung hoà. Chất chỉ thị vạn năng chuyển từ đỏ sang lục khi dung dịch trung tính. Thêm quá tay, dung dịch sẽ thành kiềm.",
        en: "When an alkali is added to an acid they react and the pH rises towards 7: this is neutralisation. Universal indicator turns from red to green when the solution is neutral. Add too much and the solution becomes alkaline."
      },
      watch: {
        vi: "Từng giọt kiềm rơi từ buret xuống cốc acid: màu đổi đỏ → vàng cam → lục (pH 7); thêm vài giọt nữa là sang xanh lam.",
        en: "Alkali drips from the burette into the acid: the colour goes red → orange-yellow → green (pH 7); a few drops more and it turns blue."
      }
    },
    "sc-circuit": {
      title: { vi: "Mạch điện kín và dòng điện", en: "A complete circuit and current" },
      text: {
        vi: "Dòng điện là dòng các electron chuyển động quanh mạch. Electron luôn có sẵn trong dây dẫn; chúng chỉ cùng chuyển động khi mạch kín, đi từ cực âm (−) của pin qua các linh kiện về cực dương (+). Mở công tắc, mạch hở và dòng điện dừng lại.",
        en: "An electric current is a flow of electrons round a circuit. The electrons are always there in the wires; they all move together only when the circuit is complete, from the negative (−) terminal of the cell through the components to the positive (+) terminal. Open the switch and the current stops."
      },
      watch: {
        vi: "Công tắc đóng lại: mọi chấm electron cùng chạy một lúc, đèn sáng và ampe kế chỉ 0.4 A; công tắc mở, tất cả dừng lại.",
        en: "The switch closes: every electron dot starts moving at once, the lamp lights and the ammeter reads 0.4 A; the switch opens and everything stops."
      }
    }
  });
})(MQ.worldModels);
