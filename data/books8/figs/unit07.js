// 📖 Book figures of Unit 7 "Diet and growth" (Science Learner's Book 8, pages 233–262), redrawn and played step by step.
// Every label and number comes from the page named in "page"; the bar heights are read from the printed bar charts. Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
(function () {
  var BONE = "#f6f1e4", BONE_E = "#a89a7c", MUS = "#e27a5f";
  var bone = function (a, b, w) { return { seg: { from: a, to: b, color: BONE_E, width: w || 7 } }; };
  var r1 = function (n) { return Math.round(n * 100) / 100; };

  // bar chart drawn on a plain picture: axes, light grid lines, tick numbers
  function axes(o) {
    var out = [], per = (o.top - o.y0) / o.max;
    for (var v = 0; v <= o.max; v += 1) out.push({ seg: { from: [o.x0, r1(o.y0 + v * per)], to: [o.x1, r1(o.y0 + v * per)], color: "#bfe3ee", width: v % o.step === 0 ? 1.1 : 0.5 } });
    for (var t = 0; t <= o.max; t += o.step) out.push({ note: { at: [o.x0 - 0.15, r1(o.y0 + t * per)], text: String(t), anchor: "end" } });
    out.push({ seg: { from: [o.x0, o.y0], to: [o.x1, o.y0], color: "a", width: 1.8 } }, { seg: { from: [o.x0, o.y0], to: [o.x0, r1(o.top + 0.2)], color: "a", width: 1.8 } });
    return out;
  }
  function bar(o, cx, v, fill, l1, l2) {
    var per = (o.top - o.y0) / o.max, out = [{ rect: { from: [r1(cx - o.bw / 2), o.y0], to: [r1(cx + o.bw / 2), r1(o.y0 + v * per)], fill: fill, solid: true, color: o.edge } }];
    out.push({ note: { at: [cx, r1(o.y0 - (o.l1 || 0.45))], text: l1 } });
    if (l2) out.push({ note: { at: [cx, r1(o.y0 - (o.l2 || 0.95))], text: l2 } });
    return out;
  }

  // ---- 7.1 Nutrients ----
  window.GAME_BOOKFIGS.push(
    {
      book: "s8", unit: 7, sec: "7.1", at: 0, page: 234,
      title: { vi: "Mỗi món trên đĩa cho chất dinh dưỡng gì?", en: "What does each food on the plate give you?" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 300 },
      steps: [
        { say: { vi: "Ảnh chụp một đĩa có nhiều món khác nhau. Mỗi món giúp cơ thể khỏe mạnh và có năng lượng như thế nào?", en: "The photograph shows a plate with several different kinds of food. How does each one help the body to stay healthy and have energy?" },
          show: [{ circle: { at: [3, 3], r: 2.6, fill: "#2f4a7a", solid: true, color: "#2f4a7a" } }, { circle: { at: [3, 3], r: 2.35, fill: "#f3efe6", solid: true, color: "#f3efe6" } }] },
        { say: { vi: "Cơm chứa nhiều tinh bột (starch). Tinh bột là một loại carbohydrate. Cơ thể phân giải tinh bột thành glucose – nhiên liệu cho hô hấp tế bào – nên carbohydrate cho em năng lượng.", en: "The rice contains a lot of starch. Starch is a type of carbohydrate. The body breaks starch down into glucose – the fuel for respiration – so carbohydrates give you energy." },
          show: [{ circle: { at: [1.9, 3.95], r: 0.8, fill: "#ffffff", solid: true, color: "h" } }, { seg: { from: [1.2, 5.65], to: [1.65, 4.65], color: "a", width: 1.2 } }, { note: { at: [0.2, 5.85], text: "rice: starch, a carbohydrate", anchor: "start" } }] },
        { say: { vi: "Thịt gà và đậu chứa nhiều protein. Protein dùng để tạo tế bào mới, giúp cơ thể lớn lên hoặc tự sửa chữa; nó cũng cần để tạo hemoglobin và kháng thể.", en: "The chicken and beans contain a lot of protein. Protein is used to make new cells, so the body can grow or repair itself; it is also needed to make haemoglobin and antibodies." },
          show: [{ poly: { pts: [[3.3, 5.1], [4.9, 4.4], [4.5, 3.1], [3.0, 3.7]], fill: "b", solid: true, color: "b" } },
            { circle: { at: [3.7, 2.2], r: 0.17, fill: "d", solid: true, color: "d" } }, { circle: { at: [4.05, 1.95], r: 0.17, fill: "d", solid: true, color: "d" } }, { circle: { at: [3.4, 1.9], r: 0.17, fill: "d", solid: true, color: "d" } }, { circle: { at: [4.1, 2.4], r: 0.17, fill: "d", solid: true, color: "d" } },
            { seg: { from: [5.7, 3.4], to: [4.6, 3.9], color: "a", width: 1.2 } }, { seg: { from: [5.7, 3.3], to: [4.25, 2.3], color: "a", width: 1.2 } }, { note: { at: [5.8, 3.4], text: "chicken and beans: protein", anchor: "start" } }] },
        { say: { vi: "Quả bơ chứa chất béo và dầu. Ở nhiệt độ thường chất béo ở thể rắn, dầu ở thể lỏng. Chúng cho năng lượng và cần để tạo màng tế bào.", en: "The avocado contains fats and oils. At normal temperatures fats are solid and oils are liquid. They give you energy, and they are needed to make cell membranes." },
          show: [{ rect: { from: [1.3, 2.0], to: [1.7, 2.4], fill: "e", solid: true, color: "e" } }, { rect: { from: [1.85, 1.6], to: [2.25, 2.0], fill: "e", solid: true, color: "e" } }, { rect: { from: [1.4, 1.25], to: [1.8, 1.65], fill: "e", solid: true, color: "e" } }, { rect: { from: [2.3, 2.25], to: [2.7, 2.65], fill: "e", solid: true, color: "e" } },
            { seg: { from: [5.7, 1.0], to: [2.1, 1.4], color: "a", width: 1.2 } }, { note: { at: [5.8, 1.0], text: "avocado: fats and oils", anchor: "start" } }] },
        { say: { vi: "Protein, carbohydrate và chất béo là chất dinh dưỡng (nutrients): các chất có trong thức ăn mà em cần để giữ sức khỏe.", en: "Protein, carbohydrate and fat are nutrients: substances found in food that you need to stay healthy." },
          show: [{ note: { at: [8.1, 2.2], text: "nutrients", big: true, color: "c" } }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.1", at: 5, page: 236,
      title: { vi: "Suy nghĩ như nhà khoa học: thử tinh bột trong thức ăn", en: "Think like a scientist: testing foods for starch" },
      graph: { x: [0, 10.6], y: [0, 5], plain: true, equal: true, h: 250 },
      grid: { rows: [["Food", "Colour of iodine solution", "Does it contain starch?"], ["", "", ""], ["", "", ""]], head: 1 },
      steps: [
        { say: { vi: "Cần: ít nhất sáu loại thức ăn để riêng trên các đĩa, một đĩa sứ trắng, và lọ dung dịch iodine có ống nhỏ giọt. Dung dịch iodine màu nâu cam.", en: "You need: at least six different kinds of food on separate plates, a white tile, and a bottle of iodine solution with a dropper. Iodine solution is orange-brown." },
          show: [{ rect: { from: [0.5, 0.6], to: [5.5, 1.6], fill: "#ffffff", solid: true, color: "h" } }, { note: { at: [3, 0.25], text: "white tile" } },
            { rect: { from: [2.85, 3.0], to: [3.15, 4.3], fill: "#e9eef5", solid: true, color: "h" } }, { circle: { at: [3, 4.5], r: 0.22, fill: "#555555", solid: true, color: "#555555" } }, { poly: { pts: [[2.85, 3.0], [3.15, 3.0], [3, 2.6]], fill: "#e9eef5", solid: true, color: "h" } },
            { note: { at: [3.5, 4.0], text: "iodine solution (orange-brown)", anchor: "start" } }] },
        { say: { vi: "Bước 1: lấy sáu loại thức ăn, có loại từ thực vật, có loại từ động vật, và giữ chúng hoàn toàn tách riêng. Bước 2: kẻ bảng kết quả ba cột như bảng bên cạnh.", en: "Step 1: collect six different foods, some from plants and some from animals, and keep them completely separate. Step 2: draw a results table with three columns, like the one shown." },
          show: [{ hl: [[0, 0], [0, 1], [0, 2]] }] },
        { say: { vi: "Bước 3: đặt một mẩu nhỏ của thức ăn thứ nhất lên đĩa sứ trắng.", en: "Step 3: take a small piece of the first food and put it onto the white tile." },
          show: [{ rect: { from: [1.3, 1.6], to: [2.5, 2.05], fill: "f", solid: true, color: "b" } }, { note: { at: [1.9, 2.35], text: "food" } }] },
        { say: { vi: "Bước 4: nhỏ vài giọt dung dịch iodine lên mẩu thức ăn, rồi ghi màu em thấy vào bảng kết quả.", en: "Step 4: add a few drops of iodine solution to the food, and record the colour that you see in your results table." },
          show: [{ circle: { at: [3, 2.35], r: 0.09, fill: "#c8771e", solid: true, color: "#c8771e" } }, { arrow: { from: [3, 2.25], to: [2.35, 2.05], color: "#c8771e" } }, { hl: [[1, 1]] }] },
        { say: { vi: "Nếu thức ăn có tinh bột, iodine chuyển sang xanh đen rất đậm; nếu không, nó vẫn màu nâu cam.", en: "If the food contains starch, the iodine turns very dark blue-black; if not, it stays orange-brown." },
          show: [{ circle: { at: [6.4, 1.4], r: 0.28, fill: "#1b1f3a", solid: true, color: "#1b1f3a" } }, { note: { at: [6.85, 1.4], text: "blue-black: starch", anchor: "start" } },
            { circle: { at: [6.4, 0.6], r: 0.28, fill: "#c8771e", solid: true, color: "#c8771e" } }, { note: { at: [6.85, 0.6], text: "orange-brown: no starch", anchor: "start" } }] },
        { say: { vi: "Bước 5: rửa sạch đĩa sứ, lặp lại bước 3 và 4 với các thức ăn khác, lần nào cũng rửa đĩa. Bước 6: điền cột cuối. Đến lượt em: vì sao phải để các thức ăn tách riêng, và vì sao dùng đĩa trắng?", en: "Step 5: clean the tile and repeat steps 3 and 4 for the other foods, cleaning the tile each time. Step 6: complete the last column. Now you try: why keep the foods separate, and why use a white tile?" },
          show: [{ hl: [[1, 2], [2, 2]] }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.1", at: 10, page: 239,
      title: { vi: "Sắt, hemoglobin và bệnh thiếu máu", en: "Iron, haemoglobin and anaemia" },
      graph: { x: [0, 10.6], y: [0, 4.4], plain: true, equal: true, h: 225 },
      steps: [
        { say: { vi: "Sắt là một chất khoáng em cần ăn. Nguồn sắt tốt: thịt (nhất là thịt đỏ), rau xanh đậm, nhiều loại cá, hải sản có vỏ, một số quả hạch và hạt.", en: "Iron is a mineral that you need to eat. Good sources: meat (especially red meat), dark green vegetables, many kinds of fish and shellfish, and some nuts and seeds." },
          show: [{ rect: { from: [0.2, 1.7], to: [2.0, 2.7], fill: "d", color: "d" } }, { note: { at: [1.1, 2.2], text: "iron" } }] },
        { say: { vi: "Cơ thể dùng sắt để tạo hemoglobin.", en: "The body uses iron to make haemoglobin." },
          show: [{ arrow: { from: [2.1, 2.2], to: [2.9, 2.2], color: "a" } }, { rect: { from: [3.0, 1.7], to: [5.3, 2.7], fill: "b", color: "b" } }, { note: { at: [4.15, 2.2], text: "haemoglobin" } }] },
        { say: { vi: "Hemoglobin trong hồng cầu vận chuyển oxygen đi khắp cơ thể.", en: "Haemoglobin in red blood cells transports oxygen around the body." },
          show: [{ arrow: { from: [5.4, 2.2], to: [6.2, 2.2], color: "a" } }, { circle: { at: [6.9, 2.5], r: 0.45, fill: "#d9483b", solid: true, color: "#b23a30" } }, { circle: { at: [7.7, 1.9], r: 0.45, fill: "#d9483b", solid: true, color: "#b23a30" } }, { circle: { at: [8.4, 2.6], r: 0.45, fill: "#d9483b", solid: true, color: "#b23a30" } },
            { note: { at: [7.7, 3.5], text: "red blood cells carry oxygen" } }] },
        { say: { vi: "Ăn không đủ sắt → không tạo đủ hemoglobin → không đủ oxygen được vận chuyển đi khắp cơ thể. Đó là bệnh thiếu máu (anaemia), khiến người bệnh rất mệt mỏi.", en: "Not enough iron → not enough haemoglobin → not enough oxygen is transported around the body. This causes anaemia, which makes a person feel very tired." },
          show: [{ note: { at: [5.3, 0.7], text: "too little iron → anaemia: feels very tired", color: "#d9483b" } }] },
        { say: { vi: "Đến lượt em: dùng hiểu biết về hô hấp tế bào để giải thích vì sao người bị thiếu máu không có nhiều năng lượng.", en: "Now you try: use your knowledge about respiration to explain why a person with anaemia does not have much energy." }, show: [] }
      ]
    }
  );

  // ---- 7.2 A balanced diet ----
  var mj = { l1: 0.6, l2: 1.3, x0: 1.2, x1: 10.4, y0: 2.2, top: 12.6, max: 12, step: 2, bw: 0.8, edge: "b" };
  var bt = { x0: 1.6, x1: 10.2, y0: 2.0, top: 10.8, max: 10, step: 2, bw: 1.3, edge: "#b59a1e" };
  window.GAME_BOOKFIGS.push(
    {
      book: "s8", unit: 7, sec: "7.2", at: 5, page: 243,
      title: { vi: "Biểu đồ cột: năng lượng những người khác nhau cần mỗi ngày", en: "Bar chart: the energy different people need each day" },
      graph: { x: [0, 10.6], y: [0, 13.2], plain: true, h: 360 },
      steps: [
        { say: { vi: "Biểu đồ cột cho thấy năng lượng mà những người khác nhau cần mỗi ngày. Trục đứng là số megajoule (MJ); một megajoule là một triệu joule.", en: "The bar chart shows some examples of the energy that different people need each day. The vertical axis is the number of megajoules (MJ); a megajoule is one million joules." },
          show: axes(mj).concat([{ note: { at: [1.2, 13.0], text: "Number of megajoules of energy needed each day", anchor: "start" } }, { note: { at: [5.8, 0.15], text: "Person" } }]) },
        { say: { vi: "Hai cột đầu: em bé 3 tháng tuổi và trẻ 8 tuổi.", en: "The first two bars: a baby aged 3 months and a child aged 8 years." },
          show: bar(mj, 1.95, 2, "#f4a582", "baby", "3 months").concat(bar(mj, 3.45, 8, "#f4a582", "child", "8 years")) },
        { say: { vi: "Tiếp theo: một bạn nam và một bạn nữ, cùng 15 tuổi.", en: "Next: a boy and a girl, both aged 15 years." },
          show: bar(mj, 4.95, 11, "#f4a582", "boy", "15 years").concat(bar(mj, 6.45, 9, "#f4a582", "girl", "15 years")) },
        { say: { vi: "Cuối cùng: một người đàn ông và một người phụ nữ, cùng 50 tuổi.", en: "Last: a man and a woman, both aged 50 years." },
          show: bar(mj, 7.95, 10, "#f4a582", "man", "50 years").concat(bar(mj, 9.45, 8, "#f4a582", "woman", "50 years")) },
        { say: { vi: "Đến lượt em: đọc biểu đồ để tìm số MJ trung bình một trẻ 8 tuổi cần. Rồi thử giải thích vì sao người đàn ông 50 tuổi cần ít năng lượng hơn cậu bé 15 tuổi.", en: "Now you try: read the chart to find how many MJ an 8-year-old child needs on average. Then suggest why a man aged 50 needs less energy than a boy aged 15." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.2", at: 6, page: 244,
      title: { vi: "Chất xơ đi qua hệ tiêu hóa nhưng không vào máu", en: "Fibre travels through the digestive system but never into the blood" },
      graph: { x: [0, 10.6], y: [0, 4.6], plain: true, equal: true, h: 240 },
      steps: [
        { say: { vi: "Ngoài sáu chất dinh dưỡng, em cần ăn nhiều chất xơ (fibre). Thức ăn từ thực vật như ngũ cốc, hạt, trái cây và rau tươi chứa nhiều chất xơ.", en: "As well as the six nutrients, you need to eat plenty of fibre. Foods from plants – cereal grains, seeds, fresh fruit and vegetables – contain a lot of it." },
          show: [{ seg: { from: [0.4,3.8], to: [1.6,3.6], color: "#e8a598", width: 12 } }, { seg: { from: [1.6,3.6], to: [2.6,2.6], color: "#e8a598", width: 12 } }, { seg: { from: [2.6,2.6], to: [3.8,2.2], color: "#e8a598", width: 12 } }, { seg: { from: [3.8,2.2], to: [5.2,2.6], color: "#e8a598", width: 12 } }, { seg: { from: [5.2,2.6], to: [6.6,3.4], color: "#e8a598", width: 12 } }, { seg: { from: [6.6,3.4], to: [8,3], color: "#e8a598", width: 12 } }, { seg: { from: [8,3], to: [9.2,2.2], color: "#e8a598", width: 12 } }, { seg: { from: [9.2,2.2], to: [10,1.6], color: "#e8a598", width: 12 } }, { note: { at: [0.5, 4.3], text: "mouth" } }, { note: { at: [5.2, 4.0], text: "digestive system" } }] },
        { say: { vi: "Chất xơ không phải chất dinh dưỡng, vì em không tiêu hóa được nó. Nó không đi vào máu hay vào tế bào.", en: "Fibre is not actually a nutrient, because you cannot digest it. It does not go into the blood or to your cells." },
          show: [{ rect: { from: [2.4, 0.85], to: [7.0, 1.15], fill: "#d9483b", solid: true, color: "#d9483b" } }, { note: { at: [7.3, 1.0], text: "blood", anchor: "start" } }, { arrow: { from: [3.8, 1.95], to: [3.8, 1.25], color: "h", dash: true } }, { seg: { from: [3.6, 1.8], to: [4.0, 1.45], color: "#d9483b", width: 3 } }, { seg: { from: [4.0, 1.8], to: [3.6, 1.45], color: "#d9483b", width: 3 } }] },
        { say: { vi: "Nó chỉ đi suốt dọc hệ tiêu hóa, rồi ra khỏi cơ thể dưới dạng phân (faeces).", en: "Instead, it just travels all the way through the digestive system. It leaves the body as faeces." },
          show: [{ circle: { at: [1.6, 3.6], r: 0.12, fill: "e", solid: true, color: "e" } }, { circle: { at: [3.8, 2.2], r: 0.12, fill: "e", solid: true, color: "e" } }, { circle: { at: [6.6, 3.4], r: 0.12, fill: "e", solid: true, color: "e" } }, { circle: { at: [9.2, 2.2], r: 0.12, fill: "e", solid: true, color: "e" } },
            { arrow: { from: [9.9, 1.55], to: [10.3, 1.0], color: "e" } }, { note: { at: [9.4, 0.6], text: "faeces" } }, { note: { at: [7.0, 2.4], text: "fibre", color: "e" } }] },
        { say: { vi: "Nhưng chất xơ rất quan trọng: nó giữ hệ tiêu hóa khỏe và giúp phòng táo bón (constipation) – khi hệ tiêu hóa chậm lại và phân bị ứ bên trong.", en: "But fibre is very important: it keeps the digestive system healthy and helps to prevent constipation – when the digestive system slows down and faeces collect inside it." },
          show: [{ note: { at: [5.0, 0.35], text: "keeps the digestive system healthy", color: "c" } }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.2", at: 8, page: 245,
      title: { vi: "Tháp thực phẩm, dựng từng tầng", en: "The food triangle, layer by layer" },
      graph: { x: [0, 10.6], y: [0, 6.4], plain: true, equal: true, h: 320 },
      steps: [
        { say: { vi: "Diện tích trong tam giác càng lớn thì loại thức ăn đó càng nên chiếm phần lớn trong khẩu phần. Tầng đáy lớn nhất: nhiều cơm, bánh mì, mì ống – tốt nhất là nguyên hạt – cho tinh bột và chất xơ.", en: "The bigger the area in the triangle, the greater the share of your diet that kind of food should make up. The bottom layer is the biggest: plenty of rice, bread and pasta – preferably whole grain – for starch and fibre." },
          show: [{ poly: { pts: [[0.2, 0.2], [5.4, 0.2], [4.75, 1.7], [0.85, 1.7]], fill: "f", solid: true, color: "#ffffff" } }, { note: { at: [2.8, 0.95], text: "rice, bread, pasta" } },
            { note: { at: [5.7, 1.2], text: "plenty of rice, bread, pasta –", anchor: "start" } }, { note: { at: [5.7, 0.75], text: "whole grain: starch and fibre", anchor: "start" } }] },
        { say: { vi: "Tầng tiếp theo: nhiều trái cây và rau tươi, cho chất khoáng, vitamin và chất xơ.", en: "Next layer: lots of fresh fruit and vegetables, for minerals, vitamins and fibre." },
          show: [{ poly: { pts: [[0.85, 1.7], [4.75, 1.7], [4.1, 3.2], [1.5, 3.2]], fill: "e", solid: true, color: "#ffffff" } }, { note: { at: [2.8, 2.45], text: "fruit and vegetables" } },
            { note: { at: [5.7, 2.75], text: "lots of fresh fruit and", anchor: "start" } }, { note: { at: [5.7, 2.3], text: "vegetables: minerals,", anchor: "start" } }, { note: { at: [5.7, 1.85], text: "vitamins and fibre", anchor: "start" } }] },
        { say: { vi: "Tầng trên nữa: khá nhiều thịt, cá, trứng, các loại đậu hoặc sữa và chế phẩm từ sữa, cho protein.", en: "Above that: quite a lot of meat, fish, eggs, pulses or dairy products, for protein." },
          show: [{ poly: { pts: [[1.5, 3.2], [4.1, 3.2], [3.45, 4.7], [2.15, 4.7]], fill: "g", solid: true, color: "#ffffff" } }, { note: { at: [2.8, 3.9], text: "protein" } },
            { note: { at: [5.7, 4.3], text: "quite a lot of meat, fish,", anchor: "start" } }, { note: { at: [5.7, 3.85], text: "eggs, pulses or dairy", anchor: "start" } }, { note: { at: [5.7, 3.4], text: "products: for protein", anchor: "start" } }] },
        { say: { vi: "Đỉnh tháp nhỏ nhất: không quá nhiều đồ ngọt hay đồ chiên rán.", en: "The top is the smallest: not too many sweets or fried foods." },
          show: [{ poly: { pts: [[2.15, 4.7], [3.45, 4.7], [2.8, 6.2]], fill: "#d9483b", solid: true, color: "#ffffff" } },
            { note: { at: [5.7, 5.6], text: "not too many sweets", anchor: "start" } }, { note: { at: [5.7, 5.15], text: "or fried foods", anchor: "start" } }] },
        { say: { vi: "Đến lượt em: giải thích vì sao đồ ngọt và đồ chiên ở đỉnh tháp, và vì sao bánh mì nguyên cám hay gạo lứt tốt hơn bánh mì trắng, gạo trắng.", en: "Now you try: explain why sweets and fried foods are at the top of the triangle, and why whole-grain bread or brown rice is better than white bread or white rice." }, show: [] }
      ]
    }
  );

  // ---- 7.3 Growth, development and health ----
  var cell = function (a, b) { return [{ rect: { from: a, to: b, fill: "g", color: "a" } }, { circle: { at: [r1((a[0] + b[0]) / 2), r1((a[1] + b[1]) / 2)], r: 0.08, fill: "d", solid: true, color: "d" } }]; };
  var w = 8.8 / 21, ageBoxes = [];
  for (var ag = 0; ag <= 20; ag++) {
    ageBoxes.push({ rect: { from: [r1(1.6 + ag * w), 0.7], to: [r1(1.6 + (ag + 1) * w), 1.4], color: "a" } }, { note: { at: [r1(1.6 + (ag + 0.5) * w), 1.05], text: String(ag) } });
  }
  window.GAME_BOOKFIGS.push(
    {
      book: "s8", unit: 7, sec: "7.3", at: 0, page: 249,
      title: { vi: "Sinh trưởng: tế bào phân chia, rồi mỗi tế bào lớn lên", en: "Growth: cells divide, then each cell grows" },
      graph: { x: [0, 10.6], y: [0, 3.8], plain: true, equal: true, h: 200 },
      steps: [
        { say: { vi: "Mỗi người trên Trái Đất bắt đầu cuộc đời là một tế bào duy nhất.", en: "Every person on Earth began their life as a single cell." },
          show: [{ circle: { at: [0.8, 2], r: 0.55, fill: "g", color: "a" } }, { circle: { at: [0.8, 2], r: 0.1, fill: "d", solid: true, color: "d" } }] },
        { say: { vi: "Tế bào đó phân chia, tạo ra hai tế bào.", en: "This cell divided to produce two cells." },
          show: [{ arrow: { from: [1.45, 2], to: [2.1, 2], color: "a" } }].concat(cell([2.2, 2.05], [3.0, 2.5]), cell([2.2, 1.5], [3.0, 1.95]), [{ note: { at: [1.8, 0.95], text: "divides into two" } }]) },
        { say: { vi: "Mỗi tế bào mới lớn lên.", en: "Each of these cells got bigger." },
          show: [{ arrow: { from: [3.1, 2], to: [4.1, 2], color: "a" } }].concat(cell([4.2, 2.05], [5.3, 2.85]), cell([4.2, 1.15], [5.3, 1.95]), [{ note: { at: [3.6, 0.4], text: "each cell grows" } }]) },
        { say: { vi: "Rồi các tế bào lại phân chia…", en: "Then the cells divided again…" },
          show: [{ arrow: { from: [5.4, 2], to: [6.4, 2], color: "a" } }].concat(cell([6.5, 2.05], [7.05, 2.85]), cell([7.1, 2.05], [7.65, 2.85]), cell([6.5, 1.15], [7.05, 1.95]), cell([7.1, 1.15], [7.65, 1.95]), [{ note: { at: [6.0, 0.95], text: "the cells divide again" } }]) },
        { say: { vi: "…và mỗi tế bào lại lớn lên. Lúc đầu các tế bào đều giống nhau; chúng tạo thành một khối cầu nhỏ gọi là phôi (embryo), và dần thành em bé.", en: "…and each cell grew again. To begin with, the cells are all the same. They produce a little ball of cells called an embryo, and eventually a baby." },
          show: [{ arrow: { from: [7.75, 2], to: [8.6, 2], color: "a" } }].concat(cell([8.7, 2.05], [9.55, 3.0]), cell([9.6, 2.05], [10.45, 3.0]), cell([8.7, 1.0], [9.55, 1.95]), cell([9.6, 1.0], [10.45, 1.95]), [{ note: { at: [8.4, 0.4], text: "each cell grows" } }, { note: { at: [5.3, 3.5], text: "embryo: a little ball of cells", color: "c" } }]) },
        { say: { vi: "Đến lượt em: một số trẻ nhỏ không được ăn đủ protein hoặc năng lượng. Giải thích vì sao các em có thể không cao lắm.", en: "Now you try: some young children do not get enough protein or energy in their diet. Explain why they may not grow very tall." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.3", at: 4, page: 249,
      title: { vi: "Các giai đoạn phát triển từ 0 đến 20 tuổi", en: "The stages of development from 0 to 20 years" },
      graph: { x: [0, 10.6], y: [0, 3], plain: true, h: 180 },
      steps: [
        { say: { vi: "Mỗi người lớn và phát triển với tốc độ riêng, nhưng ai cũng trải qua cùng các giai đoạn. Đây là thang tuổi từ 0 đến 20.", en: "Everyone grows and develops at different rates, but everyone goes through the same stages in development. Here is the age scale from 0 to 20 years." },
          show: ageBoxes.concat([{ note: { at: [0.75, 1.25], text: "age in" } }, { note: { at: [0.75, 0.85], text: "years" } }]) },
        { say: { vi: "Đầu tiên là giai đoạn sơ sinh (baby), rồi tập đi (toddler).", en: "First comes the baby stage, then the toddler stage." },
          show: [{ rect: { from: [1.6, 1.6], to: [3.49, 2.5], fill: "g", solid: true, color: "g" } }, { note: { at: [1.81, 2.05], text: "baby" } }, { note: { at: [2.86, 2.05], text: "toddler" } }] },
        { say: { vi: "Tiếp theo là giai đoạn trẻ em (child).", en: "Next comes the child stage." },
          show: [{ rect: { from: [3.49, 1.6], to: [6.42, 2.5], fill: "b", solid: true, color: "b" } }, { note: { at: [4.95, 2.05], text: "child" } }] },
        { say: { vi: "Rồi đến tuổi vị thành niên (adolescent).", en: "Then comes adolescence: the adolescent stage." },
          show: [{ rect: { from: [6.42, 1.6], to: [8.93, 2.5], fill: "f", solid: true, color: "f" } }, { note: { at: [7.89, 2.05], text: "adolescent" } }] },
        { say: { vi: "Cuối cùng là người trưởng thành (adult). Lưu ý: mỗi giai đoạn chuyển dần sang giai đoạn sau – không có ranh giới rõ rệt.", en: "Last comes the adult stage. Notice that each stage blends gradually into the next one – there are no sharp divisions between them." },
          show: [{ rect: { from: [8.93, 1.6], to: [10.4, 2.5], fill: "#e05a8a", solid: true, color: "#e05a8a" } }, { note: { at: [9.77, 2.05], text: "adult" } }, { note: { at: [6, 2.8], text: "each stage blends gradually into the next", color: "c" } }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.3", at: 9, page: 250,
      title: { vi: "Carbon monoxide chiếm chỗ của oxygen trên hemoglobin", en: "Carbon monoxide takes the place of oxygen on haemoglobin" },
      graph: { x: [0, 10.6], y: [0, 4.8], plain: true, equal: true, h: 250 },
      steps: [
        { say: { vi: "Trong hồng cầu, hemoglobin kết hợp với oxygen và vận chuyển nó đến mọi tế bào cần nó.", en: "Inside red blood cells, haemoglobin combines with oxygen and transports it to all the body cells that need it." },
          show: [{ circle: { at: [2.6, 2.4], r: 1.4, fill: "#d9483b", solid: true, color: "#b23a30" } }, { circle: { at: [1.6, 3.4], r: 0.3, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.6, 3.4], r: 0.3, fill: "g", solid: true, color: "g" } }, { circle: { at: [1.6, 1.4], r: 0.3, fill: "g", solid: true, color: "g" } }, { circle: { at: [3.6, 1.4], r: 0.3, fill: "g", solid: true, color: "g" } },
            { note: { at: [2.6, 4.4], text: "red blood cell with oxygen" } }, { note: { at: [2.6, 0.45], text: "non-smoker" } }] },
        { say: { vi: "Khói thuốc lá chứa carbon monoxide, một khí độc.", en: "Tobacco smoke contains carbon monoxide, a poisonous gas." },
          show: [{ circle: { at: [6.1, 3.9], r: 0.3, fill: "h", solid: true, color: "h" } }, { circle: { at: [6.7, 4.3], r: 0.3, fill: "h", solid: true, color: "h" } }, { circle: { at: [5.7, 4.4], r: 0.3, fill: "h", solid: true, color: "h" } }, { note: { at: [8.4, 4.4], text: "carbon monoxide" } }] },
        { say: { vi: "Khi vào cơ thể, nó kết hợp với hemoglobin trong hồng cầu, chiếm chỗ mà lẽ ra oxygen dùng.", en: "When it gets into the body, it combines with haemoglobin inside red blood cells, taking the places that oxygen would use." },
          show: [{ circle: { at: [7.9, 2.4], r: 1.4, fill: "#d9483b", solid: true, color: "#b23a30" } }, { circle: { at: [6.9, 3.4], r: 0.3, fill: "h", solid: true, color: "h" } }, { circle: { at: [8.9, 3.4], r: 0.3, fill: "h", solid: true, color: "h" } }, { circle: { at: [6.9, 1.4], r: 0.3, fill: "h", solid: true, color: "h" } }, { circle: { at: [8.9, 1.4], r: 0.3, fill: "g", solid: true, color: "g" } }] },
        { say: { vi: "Vì vậy hemoglobin không mang được nhiều oxygen: tế bào người hút nhận quá ít oxygen, không hô hấp đủ, nên không có đủ năng lượng.", en: "So haemoglobin cannot carry much oxygen: a smoker's cells don't get enough oxygen, cannot carry out enough respiration, and so don't have enough energy." },
          show: [{ note: { at: [7.9, 0.45], text: "smoker: less oxygen carried", color: "#d9483b" } }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.3", at: 11, page: 251,
      title: { vi: "Biểu đồ cột: hút thuốc khi mang thai và trẻ sinh nhẹ cân", en: "Bar chart: smoking during pregnancy and low birthweight" },
      graph: { x: [0, 10.6], y: [0, 11.4], plain: true, h: 340 },
      steps: [
        { say: { vi: "Biểu đồ cột cho thấy phần trăm trẻ sinh ra nhẹ cân hơn bình thường, theo số điếu thuốc người mẹ hút mỗi ngày khi mang thai.", en: "This bar chart shows the percentages of babies with a birthweight lower than normal, born to mothers who smoked different numbers of cigarettes per day while pregnant." },
          show: axes(bt).concat([{ note: { at: [1.6, 11.2], text: "Percentage of babies born with low birthweight", anchor: "start" } }, { note: { at: [5.9, 0.35], text: "Number of cigarettes per day smoked by mother during pregnancy" } }]) },
        { say: { vi: "Cột thứ nhất: người mẹ không hút thuốc.", en: "The first bar: mothers who did not smoke." },
          show: bar(bt, 3.0, 3.5, "#f7e26b", "none") },
        { say: { vi: "Cột thứ hai: người mẹ hút dưới 15 điếu mỗi ngày.", en: "The second bar: mothers who smoked less than 15 cigarettes a day." },
          show: bar(bt, 5.9, 8, "#f7e26b", "less than 15") },
        { say: { vi: "Cột thứ ba: người mẹ hút từ 15 điếu trở lên mỗi ngày.", en: "The third bar: mothers who smoked 15 or more cigarettes a day." },
          show: bar(bt, 8.8, 9, "#f7e26b", "15 or more") },
        { say: { vi: "Đến lượt em: đọc phần trăm trẻ nhẹ cân của các bà mẹ không hút thuốc, rồi mô tả việc hút thuốc khi mang thai ảnh hưởng thế nào đến khả năng sinh con nhẹ cân.", en: "Now you try: read the percentage of low-birthweight babies born to non-smoking mothers, then describe how smoking during pregnancy affects the chance of a low-birthweight baby." }, show: [] }
      ]
    }
  );

  // ---- 7.4 Moving the body ----
  // an upper arm (scapula + humerus) with its left edge at ox
  function upper(ox) {
    return [{ poly: { pts: [[ox + 0.4, 5.6], [ox + 1.8, 5.8], [ox + 2.1, 5.3], [ox + 1.4, 4.7], [ox + 0.8, 4.8]], fill: BONE, solid: true, color: BONE_E } },
      bone([ox + 1.85, 5.3], [ox + 1.85, 1.75], 8), { seg: { from: [ox + 1.85, 5.3], to: [ox + 1.85, 1.75], color: BONE, width: 5 } }];
  }
  window.GAME_BOOKFIGS.push(
    {
      book: "s8", unit: 7, sec: "7.4", at: 3, page: 253,
      title: { vi: "Khớp bản lề và khớp cầu", en: "Hinge joints and ball-and-socket joints" },
      graph: { x: [0, 10.6], y: [0, 4.8], plain: true, equal: true, h: 250 },
      steps: [
        { say: { vi: "Xương không uốn cong được. Cử động chỉ xảy ra ở nơi hai xương gặp nhau – gọi là khớp (joint).", en: "Bones cannot bend. Movement can only take place where two bones meet one another. These places are called joints." },
          show: [{ rect: { from: [0.6, 2.3], to: [2.9, 2.7], fill: BONE, solid: true, color: BONE_E } }, { rect: { from: [3.1, 2.3], to: [5.0, 2.7], fill: BONE, solid: true, color: BONE_E } }, { mark: { at: [3.0, 2.5], label: "joint", below: true } }] },
        { say: { vi: "Một số khớp hoạt động như bản lề cửa: cho xương chuyển động qua lại theo một hướng, như cửa mở và đóng. Đó là khớp bản lề (hinge joint).", en: "Some joints work like the hinges on a door. They let the bones move back and forth in one direction, in the same way that a door opens and closes. These are hinge joints." },
          show: [{ arrow: { from: [4.9, 2.95], to: [3.7, 4.2], bend: 30, color: "#d9483b" } }, { note: { at: [2.6, 1.35], text: "hinge joint" } }, { note: { at: [2.6, 0.85], text: "back and forth in one direction" } }] },
        { say: { vi: "Ở một số khớp khác, một xương có đầu hình quả cầu; xương kia có hõm như cái chén (ổ khớp) để quả cầu khớp vào.", en: "At some other joints, one of the bones has an end shaped like a ball. The other bone has a cup, or socket, that the ball fits into." },
          show: [{ poly: { pts: [[6.0, 1.6], [7.4, 1.6], [7.4, 1.9], [7.15, 2.05], [7.0, 2.3], [6.95, 2.5], [7.0, 2.7], [7.15, 2.95], [7.4, 3.1], [7.4, 3.4], [6.0, 3.4]], fill: BONE, solid: true, color: BONE_E } },
            { circle: { at: [7.45, 2.5], r: 0.45, fill: BONE, solid: true, color: BONE_E } }, { rect: { from: [7.85, 2.3], to: [9.9, 2.7], fill: BONE, solid: true, color: BONE_E } },
            { note: { at: [6.6, 3.75], text: "socket" } }, { seg: { from: [7.9, 3.75], to: [7.55, 2.95], color: "a", width: 1 } }, { note: { at: [8.2, 3.95], text: "ball" } }] },
        { say: { vi: "Những khớp này cho xương chuyển động cả một vòng tròn. Đó là khớp cầu (ball-and-socket joint).", en: "These joints let the bones move in a complete circle. They are called ball-and-socket joints." },
          show: [{ arc: { at: [7.45, 2.5], from: 15, to: 345, r: 40 } }, { note: { at: [8.0, 1.0], text: "ball-and-socket joint" } }, { note: { at: [8.0, 0.5], text: "moves in a complete circle" } }] },
        { say: { vi: "Đến lượt em: trên hình bộ xương hoặc trên chính cơ thể mình, tìm ít nhất hai khớp bản lề và hai khớp cầu, và ghi lại những xương nào gặp nhau ở mỗi khớp.", en: "Now you try: on the skeleton diagram, or on your own body, find at least two hinge joints and two ball-and-socket joints, and note which bones meet at each one." }, show: [] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.4", at: 8, page: 256,
      title: { vi: "Gập khớp khuỷu tay, từng bước", en: "Bending the elbow joint, step by step" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 300 },
      steps: [
        { say: { vi: "Đây là cánh tay: xương bả vai, xương cánh tay, và cẳng tay đang duỗi. Cơ hai đầu (biceps) ở mặt trước, cơ ba đầu (triceps) ở mặt sau.", en: "Here is the arm: the scapula, the humerus, and the forearm held out. The biceps is at the front of the upper arm and the triceps at the back." },
          show: upper(0.6).concat([{ seg: { from: [2.45, 1.65], to: [7.6, 1.65], color: "h", width: 3, dash: true } }, { note: { at: [6.2, 1.15], text: "forearm at the start" } },
            { poly: { pts: [[2.6, 5.1], [2.9, 4.4], [3.05, 3.4], [3.0, 2.5], [2.75, 1.9], [2.6, 1.8], [2.65, 2.5], [2.7, 3.4], [2.65, 4.4]], fill: MUS, solid: true, color: "b" } },
            { poly: { pts: [[2.25, 5.1], [2.0, 3.6], [2.05, 2.1], [2.3, 1.5], [2.25, 2.1], [2.22, 3.6]], fill: MUS, solid: true, color: "b" } },
            { note: { at: [4.3, 3.55], text: "biceps", anchor: "start" } }, { seg: { from: [4.25, 3.55], to: [3.05, 3.4], color: "a", width: 1 } },
            { note: { at: [0.3, 2.6], text: "triceps", anchor: "start" } }]) },
        { say: { vi: "Khi em quyết định gập tay, não gửi một xung điện dọc theo một nơron (neurone) đến cơ hai đầu.", en: "When you decide to bend your arm, your brain sends an electrical impulse along a neurone, to your biceps muscle." },
          show: [{ arrow: { from: [7.0, 5.4], to: [3.25, 4.2], dash: true, color: "d" } }, { note: { at: [7.3, 5.4], text: "impulse from the brain", anchor: "start" } }] },
        { say: { vi: "Các tế bào cơ hai đầu đáp lại bằng cách co lại, làm cả bắp cơ ngắn lại.", en: "The cells in the biceps muscle respond to this electrical impulse by contracting. This makes the whole muscle get shorter." },
          show: [{ arrow: { from: [3.5, 4.6], to: [3.5, 3.9], color: "g" } }, { arrow: { from: [3.5, 2.2], to: [3.5, 2.9], color: "g" } }, { note: { at: [4.3, 4.05], text: "contracts (gets shorter)", anchor: "start" } }] },
        { say: { vi: "Cơ hai đầu gắn chắc vào xương bả vai ở một đầu và xương quay ở đầu kia. Khi nó ngắn lại, hai xương bị kéo lại gần nhau: xương quay đi lên và khuỷu tay gập. Cơ ba đầu dãn.", en: "The biceps is firmly fixed to the scapula at one end and the radius at the other. When it gets shorter, these bones are pulled closer together: the radius moves upwards and the elbow bends. The triceps relaxes." },
          show: [bone([2.45, 1.65], [6.9, 3.3], 7), { seg: { from: [2.45, 1.65], to: [6.9, 3.3], color: BONE, width: 4 } }, { arrow: { from: [6.2, 2.0], to: [6.2, 2.95], color: "g" } }, { note: { at: [6.5, 2.15], text: "pulling force", anchor: "start", color: "g" } }, { note: { at: [0.3, 1.0], text: "triceps relaxes", anchor: "start" } }] },
        { say: { vi: "Đến lượt em (Hoạt động 7.4.2): đặt tay thẳng trên bàn, đặt ngón tay của tay kia lên cơ hai đầu, rồi từ từ gập tay lên vài lần. Em cảm thấy gì ở cánh tay trên?", en: "Now you try (Activity 7.4.2): rest your arm straight on the table, put the fingers of your other hand on your biceps, and slowly bend your arm upwards several times. What can you feel in your upper arm?" }, show: [] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.4", at: 10, page: 257,
      title: { vi: "Cặp cơ đối kháng: cơ hai đầu và cơ ba đầu", en: "Antagonistic muscles: the biceps and the triceps" },
      graph: { x: [0, 10.6], y: [0, 6], plain: true, equal: true, h: 300 },
      steps: [
        { say: { vi: "Để gập tay, cơ hai đầu co (ngắn lại) và cơ ba đầu dãn.", en: "To bend the arm, the biceps contracts (gets shorter) and the triceps relaxes." },
          show: upper(0).concat([bone([1.85, 1.7], [4.8, 3.2], 7), { seg: { from: [1.85, 1.7], to: [4.8, 3.2], color: BONE, width: 4 } },
            { poly: { pts: [[2.1, 5.1], [2.5, 4.5], [2.75, 3.7], [2.6, 2.8], [2.25, 2.15], [2.15, 2.3], [2.2, 3.0], [2.25, 3.8], [2.15, 4.5]], fill: MUS, solid: true, color: "b" } },
            { poly: { pts: [[1.6, 5.1], [1.45, 3.6], [1.5, 2.0], [1.65, 1.55], [1.6, 2.2], [1.58, 3.6]], fill: MUS, solid: true, color: "b" } },
            { note: { at: [2.4, 1.05], text: "biceps contracts" } }, { note: { at: [2.4, 0.6], text: "triceps relaxes" } }]) },
        { say: { vi: "Cơ chỉ kéo được, không đẩy được: nó tạo lực khi ngắn lại, không tạo lực khi dài ra. Vì vậy cơ hai đầu không thể đẩy tay thẳng lại.", en: "Muscles can only pull. They cannot push: they make a force by getting shorter, but not by getting longer. So the biceps cannot push the arm straight again." },
          show: [{ note: { at: [10.5, 4.4], text: "muscles only pull", anchor: "end", color: "#d9483b" } }] },
        { say: { vi: "Cần một cơ khác kéo tay thẳng ra: cơ ba đầu co và kéo gân, nên xương trụ đi xuống. Cơ hai đầu dãn.", en: "Another muscle must pull the arm straight: the triceps contracts and pulls on its tendon, so the ulna moves downwards. The biceps relaxes." },
          show: upper(4.8).concat([bone([6.65, 1.7], [7.1, 0.3], 7), { seg: { from: [6.65, 1.7], to: [7.1, 0.3], color: BONE, width: 4 } },
            { poly: { pts: [[6.9, 5.1], [7.0, 4.0], [7.0, 2.8], [6.9, 1.9], [6.85, 2.8], [6.87, 4.0]], fill: MUS, solid: true, color: "b" } },
            { poly: { pts: [[6.4, 5.1], [6.0, 4.2], [5.9, 3.2], [6.05, 2.2], [6.35, 1.5], [6.45, 2.2], [6.4, 3.2], [6.4, 4.2]], fill: MUS, solid: true, color: "b" } },
            { arrow: { from: [7.6, 1.5], to: [7.85, 0.4], color: "g" } }, { note: { at: [9.2, 3.0], text: "triceps contracts" } }, { note: { at: [9.2, 2.55], text: "biceps relaxes" } }]) },
        { say: { vi: "Hai cơ làm việc như một đội: cơ này co thì cơ kia dãn, và chúng kéo xương ở khớp theo hai hướng ngược nhau. Hai cơ như vậy gọi là cặp cơ đối kháng (antagonistic muscles).", en: "The two muscles work as a team: when one contracts the other relaxes, and they move the bones at the joint in opposite directions. Two muscles like this are called antagonistic muscles." },
          show: [{ note: { at: [9.2, 1.5], text: "antagonistic", color: "c" } }, { note: { at: [9.2, 1.05], text: "muscles", color: "c" } }] }
      ]
    },
    {
      book: "s8", unit: 7, sec: "7.4", at: 11, page: 257,
      title: { vi: "Suy nghĩ như nhà khoa học: lắp mô hình cánh tay", en: "Think like a scientist: setting up the model arm" },
      graph: { x: [0, 10.6], y: [0, 5.6], plain: true, equal: true, h: 290 },
      steps: [
        { say: { vi: "Bài 3.4 cho thấy cánh tay hoạt động như một đòn bẩy. Lấy một miếng gỗ hoặc bìa cứng làm «xương cánh tay», gắn chặt vào một tấm đỡ.", en: "Topic 3.4 showed that the arm acts like a lever. Use a piece of wood or strong card to represent the humerus bone, firmly attached to a support." },
          show: [{ rect: { from: [1.6, 0.9], to: [7.4, 5.4], fill: "#efe3b5", solid: true, color: "#b59a5a" } }, { note: { at: [2.4, 5.1], text: "support" } },
            { rect: { from: [6.6, 1.3], to: [7.1, 5.1], fill: "#8b6a43", solid: true, color: "#8b6a43" } }, { circle: { at: [6.85, 4.85], r: 0.1, fill: "#ffffff", solid: true, color: "a" } },
            { note: { at: [8.9, 4.85], text: "'humerus'" } }, { note: { at: [8.9, 4.4], text: "fixed to support" } }] },
        { say: { vi: "Một miếng gỗ hoặc bìa nữa làm «xương quay», nối với «xương cánh tay» bằng một chốt quay tự do.", en: "Another piece of wood or card represents the radius. It is attached to the 'humerus' with a freely moving pivot." },
          show: [{ rect: { from: [1.0, 1.3], to: [7.1, 1.8], fill: "#8b6a43", solid: true, color: "#8b6a43" } }, { circle: { at: [6.85, 1.55], r: 0.1, fill: "#ffffff", solid: true, color: "a" } },
            { note: { at: [8.9, 1.75], text: "'radius'" } }, { note: { at: [8.9, 1.3], text: "freely moving pivot" } }] },
        { say: { vi: "Trên «xương quay» có các móc cách nhau 10 cm: móc 1 gần khuỷu nhất, móc 4 xa nhất.", en: "The 'radius' has hooks at 10 cm intervals: hook 1 is nearest the elbow and hook 4 is furthest away." },
          show: [{ circle: { at: [5.9, 2.0], r: 0.13, color: "a" } }, { circle: { at: [4.7, 2.0], r: 0.13, color: "a" } }, { circle: { at: [3.5, 2.0], r: 0.13, color: "a" } }, { circle: { at: [2.3, 2.0], r: 0.13, color: "a" } },
            { note: { at: [5.9, 2.45], text: "1" } }, { note: { at: [4.7, 2.45], text: "2" } }, { note: { at: [3.5, 2.45], text: "3" } }, { note: { at: [2.3, 2.45], text: "4" } },
            { note: { at: [4.1, 0.55], text: "hooks at 10 cm intervals" } }] },
        { say: { vi: "Treo một hoặc hai quả nặng trên giá ở đầu «xương quay», và ghi khối lượng vào bảng kết quả.", en: "Put one or two masses on the hanger at the end of the 'radius', and record these masses in your results chart." },
          show: [{ seg: { from: [1.1, 1.3], to: [1.1, 0.85], color: "a", width: 1.4 } }, { rect: { from: [0.7, 0.55], to: [1.5, 0.8], fill: "h", solid: true, color: "a" } }, { rect: { from: [0.7, 0.25], to: [1.5, 0.5], fill: "h", solid: true, color: "a" } }, { note: { at: [1.1, 0.0], text: "masses" } }] },
        { say: { vi: "Móc lực kế vào móc 1. Kéo nhẹ, đều tay, thẳng đứng lên cho đến khi «xương quay» vuông góc với «xương cánh tay». Ghi số chỉ lực kế khi giữ ở vị trí đó.", en: "Attach the forcemeter to hook 1. Pull gently and steadily vertically upwards until the 'radius' makes a right angle with the 'humerus'. Record the forcemeter reading as you hold it there." },
          show: [{ rect: { from: [5.75, 2.9], to: [6.05, 4.3], fill: "#ffffff", solid: true, color: "a" } }, { circle: { at: [5.9, 4.5], r: 0.15, color: "a" } }, { seg: { from: [5.9, 2.9], to: [5.9, 2.13], color: "a", width: 1.4 } },
            { arrow: { from: [5.3, 3.2], to: [5.3, 4.3], color: "g" } }, { note: { at: [4.5, 4.7], text: "forcemeter" } }, { arc: { at: [6.85, 1.55], from: 90, to: 180 } }] },
        { say: { vi: "Lặp lại với móc 2, 3 rồi 4; sau đó thêm quả nặng và làm lại. Đến lượt em: trong mô hình này, lực kế đại diện cho gì?", en: "Repeat with hooks 2, 3 and then 4; then add more masses and repeat. Now you try: what does the forcemeter represent in this model?" }, show: [] }
      ]
    }
  );
})();
