// 🏮 The village of Maths 8, unit 8. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/8.1": {
    film: "m8-8-1",
    guess: {
      q: ["You join four equal straws at the corners to make a square. Then you push the top sideways, so it leans. What shape is it now?", "Em nối bốn ống hút dài bằng nhau ở các góc thành một hình vuông. Rồi em đẩy cạnh trên sang bên cho nó nghiêng đi. Bây giờ nó là hình gì?"],
      choices: [
        { t: ["Still a square, because the four straws are still equal", "Vẫn là hình vuông, vì bốn ống hút vẫn bằng nhau"] },
        { t: ["A rectangle, because opposite sides are still parallel", "Hình chữ nhật, vì các cạnh đối vẫn song song"] },
        { t: ["A rhombus", "Hình thoi"], ok: true }
      ],
      after: ["The straws did not change, so all four sides are still equal. But the corners are no longer 90°. Four equal sides without right angles: a rhombus. Push it upright and the square is back!", "Ống hút không đổi nên bốn cạnh vẫn bằng nhau. Nhưng các góc không còn 90° nữa. Bốn cạnh bằng nhau mà không có góc vuông: đó là hình thoi. Dựng thẳng lên là lại có hình vuông!"]
    },
    recall: {
      q: ["Why can we say that a square is a special rectangle and also a special rhombus?", "Vì sao có thể nói hình vuông vừa là hình chữ nhật đặc biệt, vừa là hình thoi đặc biệt?"],
      parts: [["rectangle: four right angles", "right angle", "90°", "góc vuông"], ["rhombus: four equal sides", "equal", "same length", "bằng nhau"], ["parallel sides", "parallel", "song song"], ["the square has everything", "both", "everything", "cả hai", "đủ cả"]],
      model: ["A rectangle needs four right angles. A rhombus needs four equal sides. In each of them, opposite sides are parallel. A square has both: right angles and equal sides, so it belongs to the two families.", "Hình chữ nhật cần bốn góc vuông. Hình thoi cần bốn cạnh bằng nhau. Hình nào cũng có các cạnh đối song song. Hình vuông có cả hai điều: góc vuông và cạnh bằng nhau, nên thuộc về hai gia đình."]
    },
    riddle: {
      q: ["A builder wants to know if a floor is a true rectangle. There is only a tape measure, nothing to measure angles. How can it be done?", "Bác thợ xây muốn biết nền nhà có đúng là hình chữ nhật không. Bác chỉ có thước dây, không có dụng cụ đo góc. Làm thế nào?"],
      a: ["Measure the sides: opposite sides must be equal. Then measure the two diagonals! If they are equal too, the corners are right angles. If the floor leans like a parallelogram, one diagonal is longer than the other. Builders really do this.", "Đo các cạnh: các cạnh đối phải bằng nhau. Rồi đo hai đường chéo! Nếu chúng cũng bằng nhau thì các góc là góc vuông. Nếu nền bị xiên như hình bình hành thì một đường chéo dài hơn đường kia. Thợ xây làm đúng như vậy đấy."]
    },
    teach: {
      says: [
        { t: ["A rhombus folds exactly in half along its diagonal.", "Gấp hình thoi theo đường chéo thì hai nửa trùng khít."] },
        { t: ["A long rectangle has 4 lines of symmetry, and two of them go from corner to corner.", "Hình chữ nhật dài có 4 trục đối xứng, trong đó hai trục đi từ góc này sang góc kia."], bad: true },
        { t: ["A regular pentagon has 5 lines of symmetry.", "Ngũ giác đều có 5 trục đối xứng."] }
      ],
      why: {
        q: ["But the line from corner to corner cuts my rectangle into two equal triangles!", "Nhưng đường từ góc này sang góc kia chia hình chữ nhật của tớ thành hai tam giác bằng nhau mà!"],
        choices: [
          { t: ["The two triangles are not really equal", "Hai tam giác đó thật ra không bằng nhau"], no: ["I cut them out and turned one round. It covers the other one exactly!", "Tớ cắt ra rồi xoay một cái. Nó đè khít lên cái kia luôn!"] },
          { t: ["They are equal, but try to fold along that line: the corners stick out", "Chúng bằng nhau, nhưng thử gấp theo đường đó xem: các góc bị thò ra ngoài"], ok: true },
          { t: ["A diagonal can never be a line of symmetry", "Đường chéo không bao giờ là trục đối xứng"], no: ["Never? I can fold a square along its diagonal, and it fits!", "Không bao giờ á? Tớ gấp hình vuông theo đường chéo thì khít mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find out if a line is a line of symmetry?", "Giảng lại cho tớ nhé: làm sao biết một đường có phải trục đối xứng không?"],
        start: "Take a piece of paper and…",
        parts: [["fold along the line", "fold", "mirror", "gấp", "soi gương"], ["the halves land on each other", "exactly", "on top", "trùng khít", "vừa khít"], ["two equal pieces are not enough", "not enough", "diagonal", "chưa đủ", "đường chéo"]],
        model: ["I fold the shape along the line. One side must land exactly on the other side. Two equal pieces are not enough: the diagonal of a long rectangle makes equal triangles, but it is not a line of symmetry.", "Tớ gấp hình theo đường đó. Bên này phải trùng khít lên bên kia. Hai mảnh bằng nhau vẫn chưa đủ: đường chéo của hình chữ nhật dài tạo ra hai tam giác bằng nhau, nhưng không phải trục đối xứng."]
      }
    }
  },
  "8/8.2": {
    film: "m8-8-2",
    guess: {
      q: ["A glass is 15 cm tall and 7 cm wide at the top. You put a string once round the rim. Which is longer: the string or the height of the glass?", "Một cái cốc cao 15 cm, miệng cốc rộng 7 cm. Em quấn một sợi dây đúng một vòng quanh miệng cốc. Sợi dây và chiều cao cốc, cái nào dài hơn?"],
      choices: [
        { t: ["The string", "Sợi dây"], ok: true },
        { t: ["The height: the glass is about twice as tall as it is wide", "Chiều cao: cốc cao gấp khoảng hai lần bề rộng"] },
        { t: ["They are about the same", "Hai cái dài gần như nhau"] }
      ],
      after: ["Once round a circle is a little more than 3 times the distance across: 3.14 × 7 ≈ 22 cm. That is much longer than 15 cm. Our eyes see the width and forget the way round. Try it with a glass at home!", "Một vòng quanh hình tròn dài hơn 3 lần bề ngang một chút: 3.14 × 7 ≈ 22 cm. Dài hơn hẳn 15 cm. Mắt mình chỉ thấy bề ngang mà quên mất đường vòng. Em thử với một cái cốc ở nhà xem!"]
    },
    recall: {
      q: ["You know how wide a round table is. How do you find the distance around it? And how do you go back?", "Em biết bề ngang của một cái bàn tròn. Tính độ dài một vòng quanh bàn thế nào? Còn đi ngược lại thì sao?"],
      parts: [["the diameter", "diameter", "đường kính"], ["multiply", "multiply", "times", "×", "nhân"], ["by pi, about 3.14", " pi", "3.14", "π"], ["to go back, divide", "divide", "÷", "chia"]],
      model: ["Multiply the diameter by pi, which is about 3.14. This gives the circumference. To go back, divide the circumference by pi.", "Nhân đường kính với π, khoảng 3.14, được chu vi. Muốn đi ngược lại thì chia chu vi cho π."]
    },
    riddle: {
      q: ["A rope lies tightly round the Earth: about 40 000 km. You want to lift it 1 metre above the ground, all the way round. How much more rope do you need?", "Một sợi dây quấn sát quanh Trái Đất: dài khoảng 40 000 km. Em muốn nâng nó cao lên 1 mét so với mặt đất, ở khắp mọi chỗ. Cần thêm bao nhiêu mét dây?"],
      a: ["Only about 6.3 metres! The radius grows by 1 m, so the diameter grows by 2 m, and the circumference grows by 3.14 × 2 = 6.28 m. The size of the ball does not matter: for an orange you need the same extra rope.", "Chỉ khoảng 6.3 mét! Bán kính thêm 1 m thì đường kính thêm 2 m, nên chu vi thêm 3.14 × 2 = 6.28 m. Quả cầu to hay nhỏ không quan trọng: với một quả cam, em cũng cần thêm đúng chừng ấy dây."]
    },
    teach: {
      says: [
        { t: ["If one wheel is twice as wide as another, it goes twice as far in one turn.", "Bánh xe rộng gấp đôi thì lăn một vòng đi xa gấp đôi."] },
        { t: ["Once round any circle is a bit more than 3 times its diameter.", "Một vòng quanh hình tròn nào cũng dài hơn 3 lần đường kính một chút."] },
        { t: ["The perimeter of half a pizza is half the perimeter of the whole pizza.", "Chu vi của nửa cái pizza bằng một nửa chu vi của cả cái pizza."], bad: true }
      ],
      why: {
        q: ["But I cut it exactly through the middle, so everything is halved!", "Nhưng tớ cắt đúng giữa mà, nên cái gì cũng chia đôi chứ!"],
        choices: [
          { t: ["The crust is halved, but your cut makes a new straight edge, and you must go along it too", "Phần viền thì chia đôi, nhưng nhát cắt tạo ra một cạnh thẳng mới, phải đi dọc cả cạnh đó nữa"], ok: true },
          { t: ["The perimeter does not change when you cut a shape", "Cắt hình ra thì chu vi không đổi"], no: ["Not at all? But half of the crust is on my brother's plate!", "Không đổi chút nào á? Nhưng nửa viền bánh đang ở đĩa của em trai tớ mà!"] },
          { t: ["Half a pizza has only a quarter of the crust", "Nửa cái pizza chỉ có một phần tư viền bánh"], no: ["A quarter? Then my two halves together have only half of the crust. Who ate the rest?", "Một phần tư? Thế hai nửa ghép lại chỉ có một nửa viền bánh. Ai ăn mất phần còn lại?"] }
        ]
      },
      tell: {
        q: ["Tell me again: how far does an ant walk all the way round half a pizza?", "Giảng lại cho tớ nhé: con kiến đi hết một vòng quanh nửa cái pizza thì đi bao xa?"],
        start: "First the ant walks along the crust…",
        parts: [["half of the circumference", "circumference", "crust", "curve", "viền", "đường cong", "nửa đường tròn"], ["then the straight edge", "straight", "cạnh thẳng", "đường thẳng", "vết cắt"], ["it is as long as the diameter", "diameter", "đường kính"]],
        model: ["I take half of the circumference: that is the crust. Then I add the straight edge, where you cut. It is as long as the diameter.", "Tớ lấy nửa chu vi hình tròn: đó là phần viền bánh. Rồi tớ cộng thêm cạnh thẳng ở chỗ cắt. Nó dài đúng bằng đường kính."]
      }
    }
  },
  "8/8.3": {
    film: "m8-8-3",
    guess: {
      q: ["A cube of cheese has 8 corners. You cut one small corner off with a knife. How many corners does the cheese have now?", "Một khối phô mai hình lập phương có 8 đỉnh. Em dùng dao cắt đi một góc nhỏ. Bây giờ miếng phô mai có bao nhiêu đỉnh?"],
      choices: [
        { t: ["7, because one corner is gone", "7, vì mất một đỉnh"] },
        { t: ["10", "10"], ok: true },
        { t: ["8, because the cheese is still almost a cube", "8, vì miếng phô mai vẫn gần như hình lập phương"] }
      ],
      after: ["One corner is gone, but the cut leaves a small triangle, and a triangle brings 3 new corners: 8 − 1 + 3 = 10. Cutting a corner off gives you more corners!", "Mất một đỉnh, nhưng nhát cắt để lại một hình tam giác nhỏ, và tam giác đem đến 3 đỉnh mới: 8 − 1 + 3 = 10. Cắt bớt một góc mà lại có nhiều đỉnh hơn!"]
    },
    recall: {
      q: ["What three things can you count on a box or a pyramid, and which rule joins the three numbers?", "Trên một cái hộp hay một hình chóp, em đếm được ba thứ gì, và quy tắc nào nối ba con số đó?"],
      parts: [["faces", " face", "mặt"], ["vertices", "vertices", "vertex", "corner", "đỉnh"], ["edges", " edge", "cạnh"], ["F + V = E + 2", "2 more", "two more", "+ 2", "add 2", "hơn 2", "cộng 2"]],
      model: ["Count the faces, the vertices and the edges. Faces plus vertices is always two more than the number of edges: F + V = E + 2.", "Đếm số mặt, số đỉnh và số cạnh. Số mặt cộng số đỉnh luôn lớn hơn 2 đơn vị so với số cạnh: F + V = E + 2."]
    },
    riddle: {
      q: ["A board has three holes: a circle, a square and a triangle. Can you make ONE cork that goes through every hole and fills each one exactly?", "Một tấm ván có ba lỗ: hình tròn, hình vuông và hình tam giác. Em có làm được MỘT cái nút chui qua cả ba lỗ và lấp vừa khít từng lỗ không?"],
      a: ["Yes! Take a cylinder that is as tall as it is wide. From above it is a circle, from the front a square. Now slice off two sloping sides, from a line across the top down to the bottom edge. From the side it is a triangle. One solid, three different views!", "Được chứ! Lấy một hình trụ có chiều cao bằng bề ngang. Nhìn từ trên là hình tròn, từ trước là hình vuông. Rồi vát chéo hai bên, từ một đường ngang trên đỉnh xuống mép đáy. Nhìn từ bên là tam giác. Một khối mà có ba hình chiếu khác nhau!"]
    },
    teach: {
      says: [
        { t: ["A drawing at 1:100 is bigger than a drawing at 1:10, because 100 is bigger than 10.", "Bản vẽ tỉ lệ 1:100 to hơn bản vẽ tỉ lệ 1:10, vì 100 lớn hơn 10."], bad: true },
        { t: ["The plan view of a standing tin can is a circle.", "Hình chiếu bằng của lon nước đặt đứng là hình tròn."] },
        { t: ["At a scale of 1:20, 1 cm on paper means 20 cm in real life.", "Với tỉ lệ 1:20, 1 cm trên giấy ứng với 20 cm ngoài đời."] }
      ],
      why: {
        q: ["But 100 is ten times as big as 10! A bigger number must make a bigger picture!", "Nhưng 100 gấp mười lần 10 cơ mà! Số lớn hơn thì hình phải to hơn chứ!"],
        choices: [
          { t: ["Both drawings are the same size, because it is the same door", "Hai bản vẽ to như nhau, vì vẫn là cái cửa đó"], no: ["The same size? Then why does anybody write the scale?", "To như nhau á? Thế người ta ghi tỉ lệ để làm gì?"] },
          { t: ["1:100 means the real thing is 100 times smaller than the drawing", "1:100 nghĩa là vật thật nhỏ hơn bản vẽ 100 lần"], no: ["Then my door is smaller than my sheet of paper. How do I get into my house?", "Thế thì cửa nhà tớ bé hơn tờ giấy. Tớ vào nhà bằng cách nào?"] },
          { t: ["You divide by that number: a 200 cm door is 2 cm tall at 1:100, but 20 cm tall at 1:10", "Phải chia cho số đó: cửa cao 200 cm thì ở tỉ lệ 1:100 chỉ cao 2 cm, còn ở 1:10 cao 20 cm"], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find the lengths for my drawing when I have a scale?", "Giảng lại cho tớ nhé: có tỉ lệ rồi thì tính độ dài trên bản vẽ thế nào?"],
        start: "First check the units. Then…",
        parts: [["change to the same unit first", "centimetre", "same unit", "cùng đơn vị", "xăng-ti-mét"], ["divide by the scale number", "divide", "÷", "chia"], ["bigger number, smaller drawing", "smaller", "nhỏ hơn", "nhỏ đi", "bé hơn"]],
        model: ["I change the real length into centimetres first. Then I divide it by the number after the 1 in the scale. So a bigger number there gives a smaller drawing.", "Tớ đổi độ dài thật ra xăng-ti-mét trước. Rồi tớ chia cho số đứng sau số 1 trong tỉ lệ. Vì thế số đó càng lớn thì bản vẽ càng nhỏ đi."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/8"] = {
  parts: [
    { sec: "8.1", name: ["quadrilaterals and polygons", "tứ giác và đa giác"], words: ["quadrilateral", "polygon", "square", "rectangle", "rhombus", "parallel", "right angle", "symmetry", "tứ giác", "đa giác", "hình vuông", "hình chữ nhật", "hình thoi", "song song", "góc vuông", "đối xứng"], ask: ["Which flat shapes with straight sides can you see, and how do you know their names?", "Em thấy những hình phẳng nào có cạnh thẳng, và làm sao biết tên của chúng?"] },
    { sec: "8.2", name: ["the circumference of a circle", "chu vi đường tròn"], words: ["circumference", "diameter", "radius", "circle", " pi", "π", "3.14", "hình tròn", "đường tròn", "đường kính", "bán kính"], ask: ["Is anything round? How long is the way around it?", "Có chỗ nào tròn không? Đi một vòng quanh nó thì dài bao nhiêu?"] },
    { sec: "8.3", name: ["3D shapes and views", "hình khối và hình chiếu"], words: [" face", " edge", "vertices", "cylinder", "cuboid", "prism", "3d", "plan view", "elevation", "scale", "số mặt", "số đỉnh", "hình khối", "hình trụ", "hình hộp", "hình chiếu", "tỉ lệ"], ask: ["What does the whole object look like from above, from the front and from the side?", "Cả vật đó trông thế nào khi nhìn từ trên, từ trước và từ bên?"] }
  ],
  tasks: [
    {
      id: "label", icon: "🥫",
      q: ["You peel the paper label off a tin can and lay it flat. What shape is it, and how can you find its size from a drawing of the can?", "Em bóc nhãn giấy quanh một lon đồ hộp rồi trải phẳng ra. Nó là hình gì, và làm sao tìm được kích thước của nó từ bản vẽ cái lon?"],
      start: "When the label lies flat, it has four corners…",
      model: ["The label is a rectangle, because it has four right angles. One side is the height of the can. The other side went once round the can, so it is as long as the circumference. The can is a cylinder, and its plan view is a circle. If I measure the diameter there, then I multiply it by pi. When the drawing has a scale of 1:2, I must double the lengths first.", "Nhãn là một hình chữ nhật, vì nó có bốn góc vuông. Một cạnh là chiều cao của lon. Cạnh kia đã quấn đúng một vòng quanh lon, nên nó dài bằng chu vi đường tròn. Lon là hình trụ, hình chiếu bằng của nó là hình tròn. Nếu em đo đường kính ở đó thì em nhân với π. Khi bản vẽ có tỉ lệ 1:2, em phải nhân đôi các độ dài trước."]
    },
    {
      id: "cake", icon: "🎂",
      q: ["A round cake just fits into a box. Which ribbon is longer: one that goes once round the cake, or one that goes once round the sides of the box? Explain with the whole unit.", "Một cái bánh tròn vừa khít trong hộp. Dải ruy băng nào dài hơn: dải quấn một vòng quanh bánh, hay dải quấn một vòng quanh bốn mặt bên của hộp? Giải thích bằng kiến thức cả chương."],
      start: "Look at the box and the cake from above…",
      model: ["The cake is a cylinder and the box is a cuboid. In the plan view I see a circle inside a square. The cake just fits, so each side of the square is as long as the diameter. The ribbon round the box is 4 diameters long, because a square has four equal sides. The ribbon round the cake is the circumference, only about 3.14 diameters. So the ribbon round the box is longer, and it does not matter how big the cake is.", "Bánh là hình trụ, còn hộp là hình hộp chữ nhật. Ở hình chiếu bằng, em thấy một hình tròn nằm trong một hình vuông. Vì bánh vừa khít nên mỗi cạnh hình vuông dài bằng đường kính. Ruy băng quanh hộp dài 4 lần đường kính, vì hình vuông có bốn cạnh bằng nhau. Ruy băng quanh bánh là chu vi, chỉ khoảng 3.14 lần đường kính. Do đó ruy băng quanh hộp dài hơn, dù bánh to hay nhỏ."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Choose an object at home. Make up a question about it that needs at least two lessons of this unit. Then solve it and explain.", "Chọn một đồ vật trong nhà. Tự nghĩ ra một câu hỏi về nó, phải dùng ít nhất hai bài của chương này mới giải được. Rồi giải và giải thích."],
      start: "My object is… From above it looks like…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
