// 🏮 The village of Maths 8, unit 5. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/5.1": {
    film: "m8-5-1",
    guess: {
      q: ["A straight road crosses a railway track at an angle of 70°. After 500 m it crosses a second track, parallel to the first. How big is the angle in the same place there?", "Một con đường thẳng cắt một đường ray, tạo góc 70°. Đi thêm 500 m, nó cắt đường ray thứ hai song song với đường thứ nhất. Góc ở cùng vị trí tại đó lớn bao nhiêu?"],
      choices: [
        { t: ["Smaller than 70°, because it is far away", "Nhỏ hơn 70°, vì ở xa hơn"] },
        { t: ["110°, because the two angles must make 180°", "110°, vì hai góc phải cộng lại bằng 180°"] },
        { t: ["70° again", "Vẫn là 70°"], ok: true }
      ],
      after: ["The road does not bend, and the two tracks point the same way. So you can slide the angle along the road and it fits exactly. The distance changes nothing.", "Con đường không đổi hướng, hai đường ray cũng cùng một hướng. Vì vậy trượt góc dọc theo con đường thì nó vừa khít. Khoảng cách không làm thay đổi gì cả."]
    },
    recall: {
      q: ["A line crosses two parallel lines. Which pairs of angles are equal, and which pairs make 180°?", "Một đường thẳng cắt hai đường thẳng song song. Những cặp góc nào bằng nhau, những cặp nào cộng lại bằng 180°?"],
      parts: [["vertically opposite: X", "vertically", "opposite", "x shape", "letter x", "đối đỉnh", "chữ x"], ["corresponding: F", "corresponding", "f shape", "letter f", "đồng vị", "chữ f"], ["alternate: Z", "alternate", "z shape", "letter z", "so le", "chữ z"], ["the pairs that make 180°", "straight line", "same side", "co-interior", "next to", "kề", "cùng phía"]],
      model: ["Equal: vertically opposite angles (X), corresponding angles (F) and alternate angles (Z). Two angles next to each other on a straight line make 180°, and so do two angles between the parallel lines on the same side.", "Bằng nhau: góc đối đỉnh (chữ X), góc đồng vị (chữ F), góc so le trong (chữ Z). Hai góc kề nhau trên một đường thẳng cộng lại bằng 180°, hai góc trong cùng phía cũng vậy."]
    },
    riddle: {
      q: ["More than 2000 years ago, Eratosthenes worked out the size of the whole Earth with a shadow and no travelling around it. How could a shadow tell him that?", "Hơn 2000 năm trước, Eratosthenes tính được độ lớn của cả Trái Đất nhờ một cái bóng, không cần đi vòng quanh. Làm sao cái bóng cho ông biết điều đó?"],
      a: ["At noon the sun was straight above one city, but in a second city a stick had a shadow, with an angle of about 7°. The sun's rays are parallel, so by alternate angles the angle at the centre of the Earth is about 7° too: about 1/50 of a full turn. So the way around the Earth is about 50 times the distance between the cities!", "Giữa trưa, mặt trời ở ngay trên đỉnh đầu tại một thành phố, nhưng ở thành phố thứ hai cây gậy vẫn có bóng, với góc khoảng 7°. Các tia nắng song song, nên nhờ góc so le trong, góc ở tâm Trái Đất cũng khoảng 7°: chừng 1/50 vòng tròn. Vậy một vòng Trái Đất dài gấp khoảng 50 lần khoảng cách hai thành phố!"]
    },
    teach: {
      says: [
        { t: ["When two straight lines cross, the angles opposite each other are equal.", "Khi hai đường thẳng cắt nhau, hai góc đối nhau thì bằng nhau."] },
        { t: ["A line crosses two other lines. The alternate angles are always equal.", "Một đường thẳng cắt hai đường thẳng khác. Các góc so le trong luôn bằng nhau."], bad: true },
        { t: ["Two angles next to each other on a straight line can both be 90°.", "Hai góc kề nhau trên một đường thẳng có thể cùng bằng 90°."] }
      ],
      why: {
        q: ["But they are in a letter Z, and the angles in a Z are equal. I saw it on the board!", "Nhưng chúng nằm trong chữ Z, mà hai góc trong chữ Z thì bằng nhau. Tớ thấy trên bảng rồi mà!"],
        choices: [
          { t: ["The two angles in a Z add up to 180°", "Hai góc trong chữ Z cộng lại bằng 180°"], no: ["On the board both angles were 50°. That makes only 100°!", "Trên bảng cả hai góc đều là 50°. Cộng lại mới có 100° thôi!"] },
          { t: ["Tilt the bottom line of the Z: one angle changes, the other does not. Equal only when the lines are parallel.", "Nghiêng nét dưới của chữ Z đi: một góc đổi, góc kia không đổi. Chỉ bằng nhau khi hai đường song song."], ok: true },
          { t: ["It only works when the Z is drawn very big", "Chỉ đúng khi vẽ chữ Z thật to"], no: ["I can zoom in on a photo of a Z. It gets bigger, but the angles stay the same!", "Tớ phóng to ảnh chữ Z thì nó to ra, nhưng các góc vẫn y nguyên mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: when can I trust the letter Z?", "Giảng lại cho tớ nhé: khi nào tớ tin được chữ Z?"],
        start: "Before you use the Z, look at the two lines…",
        parts: [["the two lines are parallel", "parallel", "song song"], ["then the angles are equal", "equal", "same size", "bằng nhau"], ["a tilted line breaks the rule", "tilt", "lean", "slope", "not parallel", "nghiêng", "không song song"]],
        model: ["I check that the two lines are parallel. Then the alternate angles are equal. If one line is tilted, I cannot use the Z rule.", "Tớ kiểm tra xem hai đường có song song không. Nếu có thì hai góc so le trong bằng nhau. Nếu một đường bị nghiêng đi, tớ không dùng được quy tắc chữ Z."]
      }
    }
  },
  "8/5.2": {
    film: "m8-5-2",
    guess: {
      q: ["From the front, a tent is a triangle on the ground. You make the angle at the top and the angle at the left peg bigger. What happens to the angle outside the right peg, between the tent and the ground?", "Nhìn từ phía trước, cái lều là một tam giác đặt trên mặt đất. Em làm cho góc ở đỉnh và góc ở chân trái lớn hơn. Góc bên ngoài chân phải, giữa vách lều và mặt đất, thay đổi thế nào?"],
      choices: [
        { t: ["It gets bigger", "Nó lớn lên"], ok: true },
        { t: ["It stays the same, because it is outside the tent", "Nó giữ nguyên, vì nằm ngoài lều"] },
        { t: ["It gets smaller, to leave room for the others", "Nó nhỏ đi, để nhường chỗ cho hai góc kia"] }
      ],
      after: ["The three angles inside always make 180°, so the inside angle at the right peg must shrink. Less inside means more outside. The outside angle grows by exactly as much as the other two together.", "Ba góc bên trong luôn cộng lại bằng 180°, nên góc trong ở chân phải phải nhỏ đi. Bên trong bớt thì bên ngoài thêm. Góc ngoài lớn lên đúng bằng phần tăng của hai góc kia cộng lại."]
    },
    recall: {
      q: ["How can you find an exterior angle of a triangle without measuring it, and why does it work?", "Làm sao tìm góc ngoài của một tam giác mà không cần đo, và vì sao làm được như vậy?"],
      parts: [["the two opposite interior angles", "opposite", "other two", "không kề", "hai góc kia"], ["take their sum", "sum", "add them", "together", "tổng"], ["it lies on a straight line with its neighbour", "straight", "next to", "đường thẳng", "kề bù"], ["both make 180°", "180", "half turn", "nửa vòng"]],
      model: ["It is the sum of the two opposite interior angles. The three angles of a triangle make 180°. The exterior angle and the angle next to it lie on a straight line, so they make 180° too.", "Góc ngoài bằng tổng hai góc trong không kề với nó. Ba góc của tam giác cộng lại bằng 180°. Góc ngoài và góc trong bên cạnh nằm trên một đường thẳng nên cũng cộng lại bằng 180°."]
    },
    riddle: {
      q: ["On paper, a triangle can never have two right angles. But on the Earth you can walk along a triangle with THREE right angles. How?", "Trên giấy, không tam giác nào có hai góc vuông. Nhưng trên Trái Đất, em có thể đi theo một tam giác có tới BA góc vuông. Bằng cách nào?"],
      a: ["Start at the North Pole and go straight south to the equator. Turn 90° and follow the equator for a quarter of the way around the Earth. Turn 90° again and go north: you come back to the Pole at 90° to your first path! The rule of 180° is for flat triangles, and the Earth is a ball.", "Xuất phát từ Bắc Cực, đi thẳng về phía nam tới xích đạo. Rẽ 90°, đi dọc xích đạo một phần tư vòng Trái Đất. Lại rẽ 90° rồi đi lên phía bắc: em về tới Bắc Cực, vuông góc với đường đi lúc đầu! Quy tắc 180° dành cho tam giác phẳng, còn Trái Đất là một quả cầu."]
    },
    teach: {
      says: [
        { t: ["If one exterior angle of a triangle is 90°, the triangle has a right angle.", "Nếu một góc ngoài của tam giác bằng 90° thì tam giác đó có góc vuông."] },
        { t: ["An exterior angle is bigger than each of the two opposite interior angles.", "Góc ngoài lớn hơn từng góc trong không kề với nó."] },
        { t: ["The angle inside a corner is 50°, so the exterior angle there is 310°.", "Góc trong ở một đỉnh là 50°, nên góc ngoài ở đó là 310°."], bad: true }
      ],
      why: {
        q: ["But exterior means outside! All the way round is 360°, and 360° − 50° = 310° is outside.", "Nhưng ngoài là ở bên ngoài! Cả vòng là 360°, mà 360° − 50° = 310° là phần ở ngoài còn gì."],
        choices: [
          { t: ["We extend one side and measure from there. That line is straight, so 180° − 50° = 130°.", "Ta kéo dài một cạnh rồi đo từ đó. Cạnh kéo dài là đường thẳng, nên 180° − 50° = 130°."], ok: true },
          { t: ["No angle can be bigger than 180°", "Không góc nào lớn hơn 180° được"], no: ["What about a reflex angle? When I turn three quarters of the way round, that is 270°!", "Thế góc phản thì sao? Tớ quay ba phần tư vòng là được 270° đấy!"] },
          { t: ["The exterior angle is the same as the inside one: 50°", "Góc ngoài bằng luôn góc trong: 50°"], no: ["Then 50° and 50° would fill a straight line. But that is only 100°!", "Vậy 50° với 50° phải lấp đầy một đường thẳng. Mà mới có 100° thôi!"] }
        ]
      },
      tell: {
        q: ["Tell me again: where exactly is the exterior angle, and how do I get it from the 50°?", "Giảng lại cho tớ nhé: góc ngoài nằm đúng ở đâu, và từ góc 50° tớ tính ra nó thế nào?"],
        start: "Take one side of the triangle and…",
        parts: [["make one side longer", "extend", "longer", "kéo dài"], ["it is a straight line", "straight", "đường thẳng"], ["take the inside angle from 180°", "180", "130"]],
        model: ["I extend one side of the triangle. The exterior angle is between the extended part and the next side. The two angles make a straight line, so it is 180° − 50° = 130°.", "Tớ kéo dài một cạnh của tam giác. Góc ngoài nằm giữa phần kéo dài và cạnh kế tiếp. Hai góc đó tạo thành một đường thẳng, nên góc ngoài là 180° − 50° = 130°."]
      }
    }
  },
  "8/5.3": {
    film: "m8-5-3",
    guess: {
      q: ["Two friends in two different rooms get the same three sticks. Each makes a triangle with them. Will the two triangles look the same?", "Hai bạn ở hai phòng khác nhau nhận ba que dài y như nhau. Mỗi bạn ghép que thành một tam giác. Hai tam giác có giống nhau không?"],
      choices: [
        { t: ["No, each friend can choose the angles", "Không, mỗi bạn tự chọn được các góc"] },
        { t: ["Yes, always, but one may be turned or flipped over", "Có, luôn luôn, nhưng có thể bị xoay hoặc lật"], ok: true },
        { t: ["Only if they make a right angle", "Chỉ khi các bạn ghép thành góc vuông"] }
      ],
      after: ["Three sides leave no choice: the ends of two sticks can meet in only one place above the third stick. So three lengths are enough to draw the triangle, without knowing any angle.", "Ba cạnh không cho ta lựa chọn nào: phía trên que thứ ba, đầu hai que kia chỉ gặp nhau ở đúng một chỗ. Vì vậy biết ba độ dài là đủ để vẽ tam giác, không cần biết góc nào."]
    },
    recall: {
      q: ["You know the three sides of a triangle and have no protractor. How do you draw it exactly?", "Em biết ba cạnh của một tam giác và không có thước đo góc. Làm sao vẽ nó thật chính xác?"],
      parts: [["draw one side first", "one side", "first side", "a side", "một cạnh"], ["open the compasses to the next length", "compass", "radius", "compa", "bán kính"], ["an arc from each end", " arc", "cung"], ["they cross at the third corner", "cross", "meet", "cắt nhau", "gặp nhau", "giao"]],
      model: ["I draw one side with a ruler. I open the compasses to the second length and draw an arc from one end. I do the same with the third length from the other end. The third corner is where the arcs cross.", "Em vẽ một cạnh bằng thước. Mở compa bằng độ dài thứ hai, vẽ một cung từ một đầu. Làm tương tự với độ dài thứ ba từ đầu kia. Đỉnh thứ ba là chỗ hai cung cắt nhau."]
    },
    riddle: {
      q: ["Draw a circle. Do not change the compasses! Put the point on the circle and step around it, mark by mark. How many steps bring you back to the start? Try it first.", "Vẽ một đường tròn. Giữ nguyên độ mở compa! Đặt mũi nhọn lên đường tròn rồi bước vòng quanh, đánh dấu từng bước. Mấy bước thì về chỗ cũ? Em thử trước nhé."],
      a: ["Exactly 6! Each step makes a triangle with the centre, and its three sides are all as long as the radius. So each angle at the centre is 60°, and 6 × 60° = 360°, a full turn. Join the six marks and you have a perfect hexagon.", "Đúng 6 bước! Mỗi bước tạo với tâm một tam giác có ba cạnh đều bằng bán kính. Vì vậy mỗi góc ở tâm là 60°, và 6 × 60° = 360°, vừa tròn một vòng. Nối sáu dấu lại, em có một hình lục giác đều hoàn hảo."]
    },
    teach: {
      says: [
        { t: ["If I know all three angles, I can draw exactly the right triangle.", "Biết cả ba góc là tớ vẽ được đúng tam giác đó."], bad: true },
        { t: ["The hypotenuse is always the longest side of a right-angled triangle.", "Cạnh huyền luôn là cạnh dài nhất của tam giác vuông."] },
        { t: ["The bisector of an 80° angle makes two angles of 40°.", "Tia phân giác của góc 80° tạo ra hai góc 40°."] }
      ],
      why: {
        q: ["But three sides are enough, so three angles must be enough too!", "Nhưng biết ba cạnh là đủ, thì biết ba góc cũng phải đủ chứ!"],
        choices: [
          { t: ["Three angles may not add up to 180°", "Ba góc có thể không cộng lại bằng 180°"], no: ["Mine do: 60° + 60° + 60° = 180°. So now it is enough?", "Ba góc của tớ đủ mà: 60° + 60° + 60° = 180°. Thế là đủ rồi chứ?"] },
          { t: ["Angles cannot be drawn exactly", "Không thể vẽ góc chính xác được"], no: ["I have a protractor, and my 60° looks perfect!", "Tớ có thước đo góc, góc 60° của tớ chuẩn lắm!"] },
          { t: ["With 60°, 60°, 60° the sides can be 2 cm or 2 m. The shape is fixed, but not the size.", "Với 60°, 60°, 60°, cạnh có thể là 2 cm hay 2 m. Hình dạng thì cố định, kích thước thì không."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: why are three angles not enough, and what else do I need?", "Giảng lại cho tớ nhé: vì sao biết ba góc vẫn chưa đủ, và tớ cần biết thêm gì?"],
        start: "The angles only tell you…",
        parts: [["angles give only the shape", "shape", "hình dạng"], ["it can be big or small", "big", "small", "size", "lớn", "nhỏ", "kích thước"], ["I need a side", "side", "length", "cạnh", "độ dài"]],
        model: ["Three angles give me only the shape. Triangles with the same angles can be big or small. I need at least one side too.", "Ba góc chỉ cho tớ biết hình dạng. Các tam giác có cùng ba góc vẫn có thể lớn hay nhỏ. Tớ cần biết thêm ít nhất một cạnh."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/5"] = {
  parts: [
    { sec: "5.1", name: ["angles on parallel lines", "góc và đường thẳng song song"], words: ["parallel", "alternate", "corresponding", "vertically opposite", "song song", "so le", "đồng vị", "đối đỉnh"], ask: ["Are there two lines that never meet? What do you know about the angles there?", "Có hai đường nào không bao giờ gặp nhau không? Em biết gì về các góc ở đó?"] },
    { sec: "5.2", name: ["the exterior angle", "góc ngoài của tam giác"], words: ["exterior", "outside angle", "góc ngoài"], ask: ["What happens if you make one side of the triangle longer?", "Nếu kéo dài một cạnh của tam giác thì có gì?"] },
    { sec: "5.3", name: ["constructions", "dựng hình"], words: ["compass", "construct", " arc", "bisector", "compa", "dựng", "phân giác", "trung trực"], ask: ["How could you draw it exactly, and with which tools?", "Vẽ thật chính xác bằng cách nào, dùng dụng cụ gì?"] }
  ],
  tasks: [
    {
      id: "bridge", icon: "🌉",
      q: ["You design a bridge: two long level beams, and between them a zigzag of bars that makes triangles. How do you draw the plan exactly and check its angles?", "Em thiết kế một cây cầu: hai thanh dầm dài nằm ngang, ở giữa là các thanh chéo zích zắc tạo thành những tam giác. Làm sao vẽ bản thiết kế thật chính xác và kiểm tra các góc?"],
      start: "I begin with one triangle…",
      model: ["I construct the first triangle with compasses, because I know the lengths of its three bars. The two beams are parallel, so each sloping bar makes equal alternate angles with them, and I can find many angles without measuring. Then I check one corner: the exterior angle between the bar and the beam must be the sum of the two opposite interior angles. If it is not, my drawing is wrong.", "Tớ dựng tam giác đầu tiên bằng compa, vì tớ biết độ dài ba thanh của nó. Hai dầm song song nên mỗi thanh chéo tạo với chúng hai góc so le trong bằng nhau, và tớ tìm được nhiều góc mà không cần đo. Rồi tớ kiểm tra một đỉnh: góc ngoài giữa thanh chéo và dầm phải bằng tổng hai góc trong không kề với nó. Nếu không bằng thì bản vẽ của tớ sai."]
    },
    {
      id: "paper", icon: "✂️",
      q: ["Tear off the three corners of a paper triangle and put them together: they make a straight line. Does that prove it for every triangle? Explain why it is always true.", "Xé ba góc của một tam giác giấy rồi ghép lại: chúng tạo thành một đường thẳng. Như vậy đã chứng minh được cho mọi tam giác chưa? Giải thích vì sao điều đó luôn đúng."],
      start: "One paper triangle shows only…",
      model: ["One paper triangle shows only one case, even if I construct it exactly with compasses. For a proof I take any triangle ABC, make BC longer at C, and draw a line through C parallel to AB. Then angle A has an equal alternate angle and angle B an equal corresponding angle at C. Together they fill the exterior angle. Because the exterior angle and angle C make a straight line, A + B + C = 180°.", "Một tam giác giấy chỉ cho thấy một trường hợp, dù tớ dựng nó thật chuẩn bằng compa. Muốn chứng minh, tớ lấy tam giác ABC bất kì, kéo dài BC về phía C, rồi vẽ qua C một đường song song với AB. Góc A bằng góc so le trong ở C, góc B bằng góc đồng vị ở C. Hai góc đó lấp đầy góc ngoài. Vì góc ngoài và góc C tạo thành đường thẳng nên A + B + C = 180°."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Design your own logo or flag with parallel lines and at least one triangle. Give only a few angles. Then show how a friend can find all the others.", "Tự thiết kế một logo hoặc lá cờ có các đường song song và ít nhất một tam giác. Chỉ cho biết vài góc. Rồi chỉ cách để một bạn tìm ra tất cả các góc còn lại."],
      start: "In my design you can see…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
