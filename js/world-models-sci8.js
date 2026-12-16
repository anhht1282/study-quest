// 🧊 Concept models of Cambridge Lower Secondary Science Stage 8 (book "s8"): which unit shows which model,
// and the words beside it. The models themselves: js/world3d/models-sci8.js. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};
MQ.worldModels = MQ.worldModels || { of: {}, info: {} };
(function (M) {
  const of = {
    "s8": {
      1: "s8-lungs", 2: "s8-dissolve", 3: "s8-lever", 4: "s8-foodchain", 5: "s8-atom",
      6: "s8-prism", 7: "s8-arm", 8: "s8-metal-acid", 9: "s8-electromagnet"
    }
  };
  Object.keys(of).forEach(function (b) { M.of[b] = Object.assign(M.of[b] || {}, of[b]); });
  Object.assign(M.info, {
    "s8-lungs": {
      title: { vi: "Hít vào và thở ra", en: "Breathing in and out" },
      text: {
        vi: "Khi hít vào, cơ hoành co và hạ xuống, lồng ngực nở ra nên phổi phồng lên và không khí giàu oxygen đi vào. Khi thở ra, cơ hoành giãn và nâng lên, phổi xẹp lại và đẩy không khí giàu carbon dioxide ra ngoài.",
        en: "When you breathe in, the diaphragm contracts and moves down and the ribs move out, so the lungs fill with air rich in oxygen. When you breathe out, the diaphragm relaxes and moves up, the lungs get smaller and push out air rich in carbon dioxide."
      },
      watch: {
        vi: "Theo dõi cơ hoành hạ xuống khi các hạt O₂ đỏ đi vào, rồi nâng lên khi các hạt CO₂ xanh đi ra.",
        en: "Watch the diaphragm move down as red O₂ particles go in, then up as blue CO₂ particles come out."
      }
    },
    "s8-dissolve": {
      title: { vi: "Viên đường hòa tan", en: "A sugar cube dissolves" },
      text: {
        vi: "Khi chất tan hòa tan, các hạt của nó tách khỏi nhau và xen vào giữa các hạt dung môi. Không có hạt nào mất đi, nên khối lượng dung dịch bằng khối lượng chất tan cộng khối lượng dung môi.",
        en: "When a solute dissolves, its particles separate and spread out between the solvent particles. No particles are lost, so the mass of the solution equals the mass of the solute plus the mass of the solvent."
      },
      watch: {
        vi: "Các hạt trắng rời khỏi khối lập phương và tản ra khắp nước, còn số trên cân không đổi.",
        en: "The white particles leave the cube and spread through the water, while the reading on the balance does not change."
      }
    },
    "s8-lever": {
      title: { vi: "Cân bằng moment lực", en: "Balancing turning forces" },
      text: {
        vi: "Moment của một lực bằng lực nhân với khoảng cách vuông góc từ điểm tựa. Vật 3 N đặt cách điểm tựa 2 m cân bằng được vật 6 N đặt cách 1 m, vì 3 × 2 = 6 × 1.",
        en: "The moment of a force is the force multiplied by its perpendicular distance from the pivot. A 3 N weight 2 m from the pivot balances a 6 N weight 1 m away, because 3 × 2 = 6 × 1."
      },
      watch: {
        vi: "Quả nặng xanh trượt ra xa dần; thanh nằm ngang đúng lúc hai moment bằng nhau.",
        en: "The blue weight slides further out; the beam is level exactly when the two moments are equal."
      }
    },
    "s8-foodchain": {
      title: { vi: "Chất độc tích lũy sinh học", en: "Bioaccumulation in a food chain" },
      text: {
        vi: "Một chất độc không bị phân hủy (như DDT hay thủy ngân) đi vào cây với lượng rất nhỏ. Mỗi con vật ăn rất nhiều con ở bậc dưới, nên chất độc dồn lại: động vật ăn thịt ở cuối chuỗi chứa nhiều chất độc nhất.",
        en: "A poison that is not broken down (such as DDT or mercury) enters plants in tiny amounts. Each animal eats many organisms from the level below, so the poison builds up: the top predator ends up with the most."
      },
      watch: {
        vi: "Đếm các chấm tím ở từng bậc: càng lên cao chuỗi thức ăn, số chấm càng nhiều.",
        en: "Count the purple dots on each level: the higher up the food chain, the more dots there are."
      }
    },
    "s8-atom": {
      title: { vi: "Bên trong nguyên tử carbon", en: "Inside a carbon atom" },
      text: {
        vi: "Nguyên tử có hạt nhân rất nhỏ ở giữa, chứa proton mang điện dương và neutron không mang điện. Các electron mang điện âm chuyển động quanh hạt nhân theo các lớp. Nguyên tử carbon có 6 proton, 6 neutron và 6 electron.",
        en: "An atom has a tiny nucleus in the centre, made of positive protons and neutral neutrons. Negative electrons move around the nucleus in shells. A carbon atom has 6 protons, 6 neutrons and 6 electrons."
      },
      watch: {
        vi: "Hạt nhân phóng to để em đếm proton đỏ và neutron xám, rồi các electron xanh trên hai lớp sáng lên.",
        en: "The nucleus grows so you can count red protons and grey neutrons, then the blue electrons on the two shells light up."
      }
    },
    "s8-prism": {
      title: { vi: "Lăng kính tách ánh sáng trắng", en: "A prism splits white light" },
      text: {
        vi: "Ánh sáng bị khúc xạ khi đi vào và đi ra khỏi lăng kính thủy tinh. Mỗi màu bị lệch một lượng khác nhau (tím lệch nhiều nhất, đỏ ít nhất), nên ánh sáng trắng tách thành dải màu gọi là quang phổ. Hiện tượng này là sự tán sắc.",
        en: "Light refracts as it goes into and out of a glass prism. Each colour bends by a different amount (violet the most, red the least), so white light spreads into a band of colours called a spectrum. This is dispersion."
      },
      watch: {
        vi: "Tia trắng chạm lăng kính, rồi bảy tia màu tỏa ra; tia nào lệch nhiều nhất?",
        en: "The white ray hits the prism, then seven coloured rays fan out; which one bends the most?"
      }
    },
    "s8-arm": {
      title: { vi: "Cặp cơ đối kháng ở cánh tay", en: "Antagonistic muscles in the arm" },
      text: {
        vi: "Cơ chỉ có thể co lại để kéo, không thể đẩy. Vì vậy cơ hoạt động theo cặp: cơ hai đầu co thì cẳng tay gập lên ở khớp khuỷu, cơ ba đầu co thì cẳng tay duỗi xuống.",
        en: "Muscles can only contract and pull; they cannot push. So they work in pairs: when the biceps contracts the forearm bends up at the elbow joint, and when the triceps contracts the arm straightens."
      },
      watch: {
        vi: "Khi cẳng tay nâng lên, cơ phía trước ngắn và phình ra, còn cơ phía sau bị kéo dài.",
        en: "As the forearm lifts, the front muscle gets shorter and fatter while the back muscle is stretched."
      }
    },
    "s8-metal-acid": {
      title: { vi: "Kim loại tác dụng với axit", en: "A metal reacts with dilute acid" },
      text: {
        vi: "Magnesium tác dụng với axit loãng tạo ra muối và khí hydrogen; dải kim loại nhỏ dần. Phản ứng tỏa nhiệt nên hỗn hợp ấm lên. Que đóm đang cháy đưa vào khí hydrogen sẽ nổ \"bốp\".",
        en: "Magnesium reacts with dilute acid to make a salt and hydrogen gas, and the ribbon gets smaller. The reaction is exothermic, so the mixture warms up. A lighted splint in hydrogen makes a squeaky pop."
      },
      watch: {
        vi: "Quan sát bọt khí, mực đỏ trong nhiệt kế dâng lên, và tiếng nổ nhỏ khi que đóm tới gần.",
        en: "Watch the bubbles, the red line in the thermometer rising, and the pop when the splint comes close."
      }
    },
    "s8-electromagnet": {
      title: { vi: "Nam châm điện nhấc kẹp giấy", en: "An electromagnet picks up clips" },
      text: {
        vi: "Dòng điện chạy trong cuộn dây tạo ra từ trường; lõi sắt bên trong làm từ trường mạnh hơn. Ngắt điện thì từ trường biến mất, nên nam châm điện có thể bật và tắt.",
        en: "A current in a coil of wire makes a magnetic field, and an iron core makes it stronger. Switch the current off and the field disappears, so an electromagnet can be turned on and off."
      },
      watch: {
        vi: "Khi đèn sáng, các đường sức hiện ra và kẹp giấy bay lên; khi tắt, chúng rơi xuống.",
        en: "When the lamp is lit the field lines appear and the clips jump up; when it goes off, they fall."
      }
    }
  });
})(MQ.worldModels);
