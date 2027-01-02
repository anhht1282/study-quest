// 🏮 The village of Maths 8, unit 14. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/14.1": {
    film: "m8-14-1",
    guess: {
      q: ["Two boats are side by side. One captain says: \"The lighthouse is on my left.\" The other says: \"It is on my right.\" Can both be telling the truth?", "Hai con thuyền ở ngay cạnh nhau. Một thuyền trưởng nói: \"Hải đăng ở bên trái tôi.\" Người kia nói: \"Nó ở bên phải tôi.\" Cả hai có thể cùng nói thật không?"],
      choices: [
        { t: ["No, one of them has mixed up left and right", "Không, một người đã nhầm trái với phải"] },
        { t: ["No, they must be looking at two different lighthouses", "Không, chắc họ đang nhìn hai ngọn hải đăng khác nhau"] },
        { t: ["Yes, if the boats point in opposite directions", "Có, nếu hai thuyền quay mũi về hai phía ngược nhau"], ok: true }
      ],
      after: ["Left and right depend on the way you are facing. North is the same for everybody. So sailors measure every direction from north, and then nobody gets lost.", "Trái và phải phụ thuộc vào việc em đang quay mặt về đâu. Còn hướng Bắc thì ai cũng như ai. Vì thế người đi biển đo mọi hướng bắt đầu từ hướng Bắc, và không ai bị lạc."]
    },
    recall: {
      q: ["How do you measure and write the bearing of an island from your boat?", "Em đo và viết góc phương vị của một hòn đảo nhìn từ thuyền của em thế nào?"],
      parts: [["start from north", "north", "hướng bắc", "phía bắc", "mũi tên bắc"], ["turn clockwise", "clockwise", "chiều kim đồng hồ"], ["three figures", "three figures", "three digits", "3 figures", "3 digits", "ba chữ số", "3 chữ số"]],
      model: ["At my boat I start from north. I turn clockwise until I face the island. I write the angle with three figures, so 7° becomes 007°.", "Ở chỗ thuyền, em bắt đầu từ hướng Bắc. Em quay theo chiều kim đồng hồ tới khi nhìn thẳng vào đảo. Em viết góc bằng ba chữ số, nên 7° thành 007°."]
    },
    riddle: {
      q: ["An explorer leaves her tent. She walks 1 km south, 1 km east and 1 km north, and she is back at her tent! A bear is eating her sandwich. What colour is the bear?", "Một nhà thám hiểm rời lều. Cô đi 1 km về phía Nam, 1 km về phía Đông, 1 km về phía Bắc, và lại đứng ngay trước lều! Một con gấu đang ăn bánh mì của cô. Con gấu màu gì?"],
      a: ["White: it is a polar bear! The tent is at the North Pole. From there, every direction is south, so bearings stop working. (There are also places like this near the South Pole, but no bears live there.)", "Màu trắng: đó là gấu Bắc Cực! Lều nằm ở Cực Bắc. Từ đó đi hướng nào cũng là về phía Nam, nên góc phương vị không dùng được nữa. (Gần Cực Nam cũng có những chỗ như vậy, nhưng ở đó không có gấu.)"]
    },
    teach: {
      says: [
        { t: ["Due east is a bearing of 090°.", "Hướng chính Đông có góc phương vị 090°."] },
        { t: ["I sail on a bearing of 110°. For the way back I use 250°, because 360 − 110 = 250.", "Tớ đi theo góc phương vị 110°. Lúc về tớ dùng 250°, vì 360 − 110 = 250."], bad: true },
        { t: ["A bearing can be bigger than 180°.", "Góc phương vị có thể lớn hơn 180°."] }
      ],
      why: {
        q: ["But a full turn is 360°. Going back is the rest of the turn!", "Nhưng cả vòng là 360° mà. Đi về là phần còn lại của vòng!"],
        choices: [
          { t: ["Try it with north, 000°. The way back is south: 180°, not 360°. Looking back is half a turn, so add 180°: 290°.", "Thử với hướng Bắc, 000°. Đường về là hướng Nam: 180°, đâu phải 360°. Nhìn lại phía sau là quay nửa vòng, nên cộng 180°: 290°."], ok: true },
          { t: ["It is the same line, so the way back is 110° too", "Vẫn là đường thẳng đó, nên đường về cũng là 110°"], no: ["Same line, yes. But if I sail on 110° again, I get even further from home!", "Đúng là cùng một đường. Nhưng đi tiếp 110° thì tớ càng xa nhà hơn!"] },
          { t: ["Take it away from 180°: the way back is 070°", "Lấy 180° trừ đi: đường về là 070°"], no: ["070° goes east. But 110° took me east already. I want to go home, to the west!", "070° là đi về phía Đông. Mà 110° đã đưa tớ sang phía Đông rồi. Tớ muốn về nhà, ở phía Tây cơ!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find the bearing for the way home?", "Giảng lại cho tớ nhé: làm sao tìm góc phương vị để quay về?"],
        start: "When you look back, you turn…",
        parts: [["looking back is half a turn", "half", "180", "nửa vòng"], ["add or subtract", " add", "subtract", "take away", "plus", "minus", "cộng", "trừ"], ["measure from north again", "north", "hướng bắc", "phía bắc"]],
        model: ["I turn half a turn to look back. So I add 180°, or I subtract 180° if the bearing is already 180° or more. The new angle starts from north again.", "Tớ quay nửa vòng để nhìn lại. Nên tớ cộng 180°, hoặc trừ 180° nếu góc phương vị đã từ 180° trở lên. Góc mới lại bắt đầu từ hướng Bắc."]
      }
    }
  },
  "8/14.2": {
    film: "m8-14-2",
    guess: {
      q: ["A lamp hangs exactly halfway between two posts. One post is 3 m from a wall, the other is 11 m from the same wall. How far from the wall is the lamp?", "Một ngọn đèn treo đúng giữa hai cây cột. Một cột cách bức tường 3 m, cột kia cách bức tường đó 11 m. Đèn cách tường bao nhiêu?"],
      choices: [
        { t: ["4 m, half of the 8 m between the posts", "4 m, một nửa của 8 m giữa hai cột"] },
        { t: ["7 m", "7 m"], ok: true },
        { t: ["5.5 m, half of 11 m", "5.5 m, một nửa của 11 m"] }
      ],
      after: ["The posts are 8 m apart, and half of that is 4 m. But you start at the first post, not at the wall: 3 + 4 = 7. Or take the mean: 3 + 11 = 14, and 14 ÷ 2 = 7.", "Hai cột cách nhau 8 m, một nửa là 4 m. Nhưng phải đi từ cột thứ nhất chứ không phải từ tường: 3 + 4 = 7. Hoặc lấy trung bình cộng: 3 + 11 = 14, và 14 ÷ 2 = 7."]
    },
    recall: {
      q: ["You know both ends of a line segment. How do you find its midpoint? And if you know the midpoint and only one end?", "Em biết hai đầu của một đoạn thẳng. Tìm trung điểm thế nào? Còn nếu chỉ biết trung điểm và một đầu thì sao?"],
      parts: [["the mean of the coordinates", "mean", "average", "divide by 2", "trung bình", "chia cho 2", "chia 2"], ["x and y separately", "y-coord", "separate", "tung độ", "riêng"], ["the same step again", "again", "same step", "same distance", "thêm một lần", "lần nữa", "bước y như vậy"]],
      model: ["I take the mean of the two x-coordinates, then the mean of the two y-coordinates. If I know only one end, I go from it to the midpoint, then I take the same step again.", "Em lấy trung bình cộng của hai hoành độ, rồi của hai tung độ. Nếu chỉ biết một đầu, em đi từ đầu đó tới trung điểm, rồi đi bước y như vậy lần nữa."]
    },
    riddle: {
      q: ["Draw any four-sided shape, as strange as you like. Mark the midpoint of each side and join the four midpoints in order. What do you get? Try another shape!", "Vẽ một hình bốn cạnh bất kì, kì quặc đến mấy cũng được. Đánh dấu trung điểm mỗi cạnh rồi nối bốn trung điểm theo thứ tự. Em được hình gì? Thử thêm một hình khác nhé!"],
      a: ["A parallelogram, every time! It is as if the midpoints tidy up the strange shape. A French mathematician, Pierre Varignon, proved it about 300 years ago.", "Lần nào cũng ra hình bình hành! Cứ như các trung điểm đã dọn dẹp cái hình kì quặc cho ngay ngắn. Nhà toán học Pháp Pierre Varignon đã chứng minh điều này khoảng 300 năm trước."]
    },
    teach: {
      says: [
        { t: ["If M is the midpoint of AB, then AM and MB have the same length.", "Nếu M là trung điểm của AB thì AM và MB dài bằng nhau."] },
        { t: ["The midpoint of (0, 0) and (6, 10) is (3, 5).", "Trung điểm của đoạn nối (0, 0) và (6, 10) là (3, 5)."] },
        { t: ["The midpoint of (2, 3) and (10, 5) is (4, 1).", "Trung điểm của đoạn nối (2, 3) và (10, 5) là (4, 1)."], bad: true }
      ],
      why: {
        q: ["From one end to the other I go 8 across and 2 up. Half of that is 4 and 1!", "Từ đầu này sang đầu kia tớ đi 8 ô ngang và 2 ô lên. Một nửa là 4 và 1 mà!"],
        choices: [
          { t: ["Do not halve at all: the midpoint is (8, 2)", "Đừng chia đôi: trung điểm là (8, 2)"], no: ["(8, 2) is lower than both ends. How can it be in the middle?", "(8, 2) còn thấp hơn cả hai đầu. Sao nó ở giữa được?"] },
          { t: ["4 and 1 are steps, not a place. Take these steps from (2, 3) and you land on (6, 4).", "4 và 1 là số bước, chưa phải vị trí. Đi những bước đó từ (2, 3) thì tới (6, 4)."], ok: true },
          { t: ["You went the wrong way. From the other end it is (−4, −1).", "Bạn đi nhầm chiều. Đi từ đầu kia thì được (−4, −1)."], no: ["(−4, −1)? Both ends have positive coordinates. That point is not even near them!", "(−4, −1) á? Hai đầu đều có tọa độ dương. Điểm đó còn chẳng ở gần chúng!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I get to the middle?", "Giảng lại cho tớ nhé: làm sao để tới được chính giữa?"],
        start: "Look how far it is from end to end, then…",
        parts: [["go half of the way", "half", "halve", "nửa"], ["begin at one end", "one end", "first point", "start at", "start from", "một đầu", "điểm đầu", "từ điểm"], ["or use the mean", "mean", "average", "trung bình"]],
        model: ["I start at one end, (2, 3), and go half of the way: 4 across and 1 up. That is (6, 4). The mean of the coordinates gives the same point.", "Tớ bắt đầu từ một đầu, (2, 3), rồi đi một nửa quãng đường: 4 ô ngang và 1 ô lên. Thế là tới (6, 4). Lấy trung bình cộng các tọa độ cũng ra điểm đó."]
      }
    }
  },
  "8/14.3": {
    film: "m8-14-3",
    guess: {
      q: ["Glowing drones make the shape of a boat in the night sky. The whole boat must move and keep its shape. What do you tell the drones?", "Các drone phát sáng xếp thành hình con thuyền trên trời đêm. Cả con thuyền phải bay sang chỗ khác mà vẫn giữ nguyên hình. Em ra lệnh gì cho các drone?"],
      choices: [
        { t: ["\"All of you: fly to the same point!\"", "\"Tất cả: bay tới cùng một điểm!\""] },
        { t: ["\"All of you: fly 6 m right and 3 m up!\"", "\"Tất cả: bay sang phải 6 m và lên 3 m!\""], ok: true },
        { t: ["\"The outside ones fly further than the inside ones!\"", "\"Drone ở ngoài bay xa hơn drone ở trong!\""] }
      ],
      after: ["If every drone makes exactly the same move, the boat keeps its shape and size. If they all fly to one point, they crash. If some fly further than others, the boat is stretched.", "Nếu drone nào cũng bay y hệt nhau thì con thuyền giữ nguyên hình dạng và kích thước. Nếu tất cả bay tới một điểm, chúng đâm vào nhau. Nếu có chiếc bay xa hơn chiếc khác, con thuyền bị méo."]
    },
    recall: {
      q: ["What do the two numbers of a column vector tell you? And what happens to the shape?", "Hai số trong một vectơ cột cho em biết điều gì? Và hình thì thế nào?"],
      parts: [["top number: right or left", "right", "left", "sang phải", "sang trái"], ["bottom number: up or down", " up", "down", "đi lên", "đi xuống", "lên hoặc xuống", "lên hay xuống"], ["what a negative number means", "negative", "minus", "số âm"], ["same shape and size", "same shape", "same size", "congruent", "bằng nhau", "giữ nguyên", "không đổi"]],
      model: ["The top number tells me how far to go right, or left if it is negative. The bottom number tells me how far to go up, or down if it is negative. The image has the same shape and size.", "Số trên cho biết đi sang phải bao nhiêu, nếu là số âm thì sang trái. Số dưới cho biết đi lên bao nhiêu, nếu là số âm thì đi xuống. Hình vẫn giữ nguyên hình dạng và kích thước."]
    },
    riddle: {
      q: ["A chess knight jumps 2 squares one way and 1 square to the side. Each jump is a translation. Can the knight be back on its starting square after exactly 3 jumps?", "Quân mã trong cờ vua nhảy 2 ô theo một chiều rồi 1 ô sang bên. Mỗi lần nhảy là một phép tịnh tiến. Sau đúng 3 lần nhảy, quân mã có thể về lại ô xuất phát không?"],
      a: ["Never! Each jump takes the knight to a square of the other colour. After 3 jumps it is on the wrong colour, so it cannot be home. After 2 jumps it can: jump, then use the opposite vector.", "Không bao giờ! Mỗi lần nhảy, quân mã sang ô khác màu. Sau 3 lần nó đứng ở ô khác màu với ô ban đầu, nên không thể là ô cũ. Sau 2 lần thì được: nhảy đi, rồi nhảy theo vectơ ngược lại."]
    },
    teach: {
      says: [
        { t: ["A square goes from x = 1 to x = 3. Its image goes from x = 7 to x = 9. So it moved 4 to the right.", "Hình vuông nằm từ x = 1 đến x = 3. Ảnh của nó nằm từ x = 7 đến x = 9. Vậy nó đã sang phải 4 ô."], bad: true },
        { t: ["With −2 on top and 5 below, a shape moves 2 left and 5 up.", "Số trên là −2, số dưới là 5 thì hình sang trái 2 ô và lên 5 ô."] },
        { t: ["A translation never turns a shape.", "Phép tịnh tiến không bao giờ làm hình xoay đi."] }
      ],
      why: {
        q: ["But I counted the gap between the two squares. It is 4!", "Nhưng tớ đã đếm khoảng trống giữa hai hình vuông. Đúng 4 ô mà!"],
        choices: [
          { t: ["You must count both squares as well: 2 + 4 + 2 = 8", "Phải đếm cả hai hình vuông nữa: 2 + 4 + 2 = 8"], no: ["If I move the left side 8 squares, it goes from 1 to 9. But the image starts at 7!", "Nếu dời cạnh trái 8 ô thì nó từ 1 sang 9. Nhưng ảnh bắt đầu ở 7 cơ!"] },
          { t: ["It should be −4, because the image comes second", "Phải là −4, vì ảnh đến sau"], no: ["Minus means left. My square went to the right!", "Dấu trừ là sang trái. Hình vuông của tớ sang phải mà!"] },
          { t: ["Follow one side: the left side goes from 1 to 7. That is 6.", "Theo dõi một cạnh thôi: cạnh trái đi từ 1 tới 7. Là 6 ô."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: how do I see how far a shape has moved?", "Giảng lại cho tớ nhé: làm sao biết một hình đã dời đi bao xa?"],
        start: "Do not look at the whole shape. Choose…",
        parts: [["follow one corner", "corner", "vertex", "đỉnh", "góc của hình"], ["to the same corner of the image", "image", "matching", "corresponding", "ảnh", "tương ứng"], ["do not count the gap", "gap", "space between", "khoảng trống", "khoảng cách giữa"]],
        model: ["I choose one corner and find the matching corner of the image. I count from one to the other. I do not count the gap between the shapes.", "Tớ chọn một đỉnh rồi tìm đỉnh tương ứng của ảnh. Tớ đếm từ đỉnh này sang đỉnh kia. Tớ không đếm khoảng trống giữa hai hình."]
      }
    }
  },
  "8/14.4": {
    film: "m8-14-4",
    guess: {
      q: ["A wet drop of paint is 3 cm to the left of a fold line. You fold the paper, press it, and open it again. How far apart are the two drops now?", "Một giọt sơn còn ướt nằm cách nếp gấp 3 cm về bên trái. Em gấp giấy lại, ép xuống rồi mở ra. Bây giờ hai giọt sơn cách nhau bao xa?"],
      choices: [
        { t: ["6 cm", "6 cm"], ok: true },
        { t: ["3 cm, the distance to the fold", "3 cm, bằng khoảng cách tới nếp gấp"] },
        { t: ["0 cm, because they touched each other", "0 cm, vì chúng đã chạm vào nhau"] }
      ],
      after: ["The new drop is 3 cm to the right of the fold: the same distance, on the other side. So from drop to drop it is 3 + 3 = 6 cm. They touch only while the paper is folded.", "Giọt mới nằm cách nếp gấp 3 cm về bên phải: cùng khoảng cách, ở phía bên kia. Nên từ giọt này sang giọt kia là 3 + 3 = 6 cm. Chúng chỉ chạm nhau lúc giấy đang gấp."]
    },
    recall: {
      q: ["How do you draw the image of a vertex in a mirror line? What if the vertex is on the line?", "Em vẽ ảnh của một đỉnh qua đường gương thế nào? Nếu đỉnh nằm ngay trên đường gương thì sao?"],
      parts: [["same distance", "same distance", "equal distance", "just as far", "cùng khoảng cách", "cách đều", "khoảng cách bằng"], ["on the other side", "other side", "opposite side", "bên kia"], ["at right angles", "right angle", "90°", "perpendicular", "vuông góc"], ["a vertex on the line stays", "stay", "not move", "đứng yên", "không di chuyển", "giữ nguyên"]],
      model: ["I cross the mirror line at right angles and go the same distance on the other side. A vertex on the line stays where it is.", "Em đi vuông góc qua đường gương, rồi đi cùng khoảng cách ở phía bên kia. Đỉnh nằm trên đường gương thì đứng yên."]
    },
    riddle: {
      q: ["You want to see yourself from head to toe in a mirror on the wall. How tall must the mirror be? Does it help to step back?", "Em muốn soi gương treo tường thấy cả người từ đầu đến chân. Gương phải cao ít nhất bao nhiêu? Lùi ra xa có giúp được gì không?"],
      a: ["Half your height is enough, if it hangs at the right place. Your image is as far behind the mirror as you are in front, so the mirror is halfway and needs only half the size. Stepping back does not help: both distances grow together.", "Chỉ cần nửa chiều cao của em, nếu treo đúng chỗ. Ảnh của em ở sau gương, xa bằng em ở trước gương, nên gương nằm chính giữa và chỉ cần cao một nửa. Lùi ra xa không giúp gì: hai khoảng cách cùng tăng như nhau."]
    },
    teach: {
      says: [
        { t: ["The line x = 2 is vertical.", "Đường thẳng x = 2 là đường thẳng đứng."] },
        { t: ["Reflect (4, 1) in the x-axis and you get (−4, 1).", "Lấy đối xứng (4, 1) qua trục x thì được (−4, 1)."], bad: true },
        { t: ["If I reflect a shape twice in the same line, it is back where it started.", "Lấy đối xứng một hình hai lần qua cùng một đường thì nó về chỗ cũ."] }
      ],
      why: {
        q: ["It is the x-axis, so it must be the x that changes!", "Là trục x mà, nên phải đổi x chứ!"],
        choices: [
          { t: ["Both numbers change: (−4, −1)", "Cả hai số đều đổi: (−4, −1)"], no: ["From (4, 1) to (−4, −1) I go on a slant. But I must cross the mirror at right angles!", "Từ (4, 1) tới (−4, −1) phải đi chéo. Nhưng tớ phải đi vuông góc qua gương cơ mà!"] },
          { t: ["The x-axis lies flat. The point is 1 above it, so the image is 1 below it: (4, −1).", "Trục x nằm ngang. Điểm ở phía trên trục 1 ô, nên ảnh ở phía dưới 1 ô: (4, −1)."], ok: true },
          { t: ["Nothing changes: an axis is not a real mirror", "Không có gì đổi cả: trục tọa độ đâu phải gương thật"], no: ["Any straight line can be a mirror line. And only points on it stay where they are!", "Đường thẳng nào cũng làm đường gương được. Và chỉ điểm nằm trên nó mới đứng yên!"] }
        ]
      },
      tell: {
        q: ["Tell me again: which coordinate changes if the mirror is the x-axis?", "Giảng lại cho tớ nhé: gương là trục x thì tọa độ nào đổi?"],
        start: "Picture how the axis lies…",
        parts: [["the x-axis is horizontal", "horizontal", "flat", "nằm ngang"], ["from above to below", "below", "under", "phía dưới", "bên dưới", "xuống dưới"], ["so the y changes", "the y ", "y-coordinate", "y changes", "height", "tung độ", "độ cao"]],
        model: ["The x-axis is horizontal. A point above it goes the same distance below it. So the y changes its sign, and the x stays the same: (4, 1) becomes (4, −1).", "Trục x nằm ngang. Điểm ở phía trên sẽ xuống phía dưới, cùng khoảng cách. Nên tung độ đổi dấu, còn hoành độ giữ nguyên: (4, 1) thành (4, −1)."]
      }
    }
  },
  "8/14.5": {
    film: "m7-14-5",
    guess: {
      q: ["Put a photo on the table. Turn it a quarter turn clockwise, three times. Which single turn gives the same result?", "Đặt một tấm ảnh lên bàn. Xoay nó một phần tư vòng theo chiều kim đồng hồ, ba lần. Chỉ xoay một lần thôi thì xoay thế nào để được kết quả y hệt?"],
      choices: [
        { t: ["A half turn", "Nửa vòng"] },
        { t: ["Three quarters of a turn anticlockwise", "Ba phần tư vòng ngược chiều kim đồng hồ"] },
        { t: ["A quarter turn anticlockwise", "Một phần tư vòng ngược chiều kim đồng hồ"], ok: true }
      ],
      after: ["Three quarter turns are 270°. A full turn is 360°, so only 90° are missing. Going 90° the other way ends at the same place. Try it with your phone!", "Ba lần một phần tư vòng là 270°. Cả vòng là 360°, nên chỉ còn thiếu 90°. Xoay 90° theo chiều ngược lại là tới đúng chỗ đó. Thử với điện thoại của em xem!"]
    },
    recall: {
      q: ["Your friend wants to rotate a shape exactly as you did. What three things must you say? What stays the same?", "Bạn em muốn quay một hình giống hệt như em đã làm. Em phải nói ba điều gì? Điều gì không thay đổi?"],
      parts: [["the centre", "centre", "center", "tâm"], ["the angle", "angle", "how many degrees", "góc quay", "bao nhiêu độ"], ["the direction", "clockwise", "direction", "chiều"], ["same shape and size", "same size", "same shape", "congruent", "kích thước", "bằng nhau"]],
      model: ["I say the centre of rotation, the angle, and the direction: clockwise or anticlockwise. The image has the same shape and the same size as the object.", "Em nói tâm quay, góc quay và chiều quay: cùng hay ngược chiều kim đồng hồ. Ảnh vẫn có hình dạng và kích thước như hình ban đầu."]
    },
    riddle: {
      q: ["Write the year 1961 with simple digits and turn the paper upside down. It still says 1961! When is the next year like that?", "Viết năm 1961 bằng chữ số đơn giản rồi xoay ngược tờ giấy lại. Vẫn đọc được 1961! Năm tiếp theo như vậy là năm nào?"],
      a: ["The year 6009! In a half turn, 0, 1 and 8 stay the same, and 6 and 9 change places. No year between 1961 and 6009 works, so we must wait about 4000 years more.", "Năm 6009! Khi xoay nửa vòng, 0, 1 và 8 vẫn như cũ, còn 6 và 9 đổi cho nhau. Không có năm nào ở giữa 1961 và 6009 làm được thế, nên phải đợi khoảng 4000 năm nữa."]
    },
    teach: {
      says: [
        { t: ["A quarter turn clockwise about the origin takes (3, 1) to (1, 3).", "Quay (3, 1) một phần tư vòng cùng chiều kim đồng hồ quanh gốc O thì được (1, 3)."], bad: true },
        { t: ["A point and its image are the same distance from the centre.", "Một điểm và ảnh của nó cách tâm quay bằng nhau."] },
        { t: ["The centre of rotation can be outside the shape.", "Tâm quay có thể nằm ngoài hình."] }
      ],
      why: {
        q: ["But in a quarter turn, across becomes up and up becomes across. So I just swap the numbers!", "Nhưng quay một phần tư vòng thì ngang thành dọc, dọc thành ngang. Nên tớ chỉ việc đổi chỗ hai số!"],
        choices: [
          { t: ["Point your arm to the right and turn it clockwise: it points down. So 3 right becomes 3 down: (1, −3).", "Giơ tay sang phải rồi quay cùng chiều kim đồng hồ: tay chỉ xuống dưới. Nên 3 ô sang phải thành 3 ô xuống: (1, −3)."], ok: true },
          { t: ["Change both signs instead: (−3, −1)", "Phải đổi dấu cả hai số: (−3, −1)"], no: ["But that is straight across on the other side of the centre. That is a half turn!", "Nhưng điểm đó nằm đối diện hẳn bên kia tâm. Thế là nửa vòng rồi!"] },
          { t: ["Leave the numbers and change one sign: (3, −1)", "Giữ nguyên hai số, chỉ đổi một dấu: (3, −1)"], no: ["That is the same point in a mirror lying on the x-axis. Nothing has turned!", "Đó là ảnh trong gương đặt trên trục x. Có quay gì đâu!"] }
        ]
      },
      tell: {
        q: ["Tell me again: where does (3, 1) go in a quarter turn clockwise about the origin?", "Giảng lại cho tớ nhé: quay (3, 1) một phần tư vòng cùng chiều kim đồng hồ quanh gốc O thì tới đâu?"],
        start: "Imagine an arrow that goes 3 to the right. After the turn it…",
        parts: [["right becomes down", "down", "below", "xuống"], ["the numbers swap", "swap", "change places", "đổi chỗ"], ["one of them is negative", "negative", "minus", "sign", "số âm", "dấu trừ", "đổi dấu"]],
        model: ["After the turn, 3 right becomes 3 down, and 1 up becomes 1 right. So the numbers swap, and one of them is negative: (1, −3).", "Sau khi quay, 3 ô sang phải thành 3 ô xuống, còn 1 ô lên thành 1 ô sang phải. Nên hai số đổi chỗ, và một số thành số âm: (1, −3)."]
      }
    }
  },
  "8/14.6": {
    film: "m8-14-6",
    guess: {
      q: ["A crown in a picture has a sharp point with an angle of 40°. An artist paints the same crown exactly twice as big on a wall. What is the angle of the point now?", "Chiếc vương miện trong tranh có một đỉnh nhọn với góc 40°. Hoạ sĩ vẽ đúng chiếc đó to gấp đôi lên tường. Bây giờ góc ở đỉnh nhọn là bao nhiêu?"],
      choices: [
        { t: ["80°, because everything is doubled", "80°, vì cái gì cũng gấp đôi"] },
        { t: ["40°", "40°"], ok: true },
        { t: ["20°, because big things look less sharp", "20°, vì vật to trông đỡ nhọn hơn"] }
      ],
      after: ["Every length is doubled, but the angles do not change. If the point opened to 80°, it would be a different, flatter crown. Same angles, same shape!", "Mọi độ dài đều gấp đôi, nhưng các góc không đổi. Nếu đỉnh nhọn mở ra thành 80° thì đó là một chiếc vương miện khác, bẹt hơn. Góc như nhau thì hình dạng mới như nhau!"]
    },
    recall: {
      q: ["You enlarge a shape. How do you find the new place of each vertex? What happens to the sides and the angles?", "Em phóng to một hình. Làm sao tìm vị trí mới của mỗi đỉnh? Các cạnh và các góc thì thế nào?"],
      parts: [["start at the centre", "centre", "center", "tâm"], ["multiply by the scale factor", "multipl", "scale factor", "nhân", "hệ số"], ["the angles do not change", "same angle", "stay the same", "not change", "giữ nguyên", "không đổi"]],
      model: ["I go from the centre of enlargement to the vertex and multiply the steps across and up by the scale factor. Every side is multiplied too, but the angles stay the same.", "Em đi từ tâm phóng to tới đỉnh, rồi nhân số ô ngang và số ô dọc với hệ số tỉ lệ. Mọi cạnh cũng được nhân lên, còn các góc giữ nguyên."]
    },
    riddle: {
      q: ["In stories, a giant is a person enlarged with scale factor 10. Why could a giant like that not even stand up?", "Trong truyện, người khổng lồ là một người được phóng to với hệ số 10. Vì sao một người khổng lồ như thế còn không đứng nổi?"],
      a: ["He is 10 times as tall, wide and thick, so he is 1000 times as heavy. But the area of a cut through his leg bones is only 100 times as big. Each bit of bone carries 10 times as much! That is why elephants need such thick legs.", "Ông ấy cao, rộng và dày gấp 10, nên nặng gấp 1000 lần. Nhưng diện tích mặt cắt của xương chân chỉ gấp 100 lần. Mỗi mẩu xương phải đỡ nặng gấp 10! Vì thế voi mới cần những cái chân to đến vậy."]
    },
    teach: {
      says: [
        { t: ["With scale factor 2, the perimeter is doubled too.", "Với hệ số tỉ lệ 2, chu vi cũng gấp đôi."] },
        { t: ["If a 5 cm side becomes 20 cm, the scale factor is 4.", "Nếu cạnh 5 cm thành 20 cm thì hệ số tỉ lệ là 4."] },
        { t: ["A 2 cm by 6 cm card with scale factor 3 becomes 5 cm by 9 cm.", "Tấm thẻ 2 cm × 6 cm phóng to với hệ số 3 thì thành 5 cm × 9 cm."], bad: true }
      ],
      why: {
        q: ["I gave every side 3 cm more. That is fair to all the sides!", "Tớ cho mỗi cạnh dài thêm 3 cm. Thế là công bằng với mọi cạnh!"],
        choices: [
          { t: ["Add 3 cm at both ends: 8 cm by 12 cm", "Phải thêm 3 cm ở cả hai đầu: 8 cm × 12 cm"], no: ["Then my long thin card is nearly a square. It does not look like my card at all!", "Thế thì tấm thẻ dài và mảnh của tớ gần thành hình vuông. Chẳng giống thẻ của tớ chút nào!"] },
          { t: ["The long side was 3 times the short one. With 5 and 9 it is not, so the shape has changed. Multiply: 6 cm by 18 cm.", "Cạnh dài vốn gấp 3 cạnh ngắn. Với 5 và 9 thì không còn thế, nên hình đã méo. Phải nhân: 6 cm × 18 cm."], ok: true },
          { t: ["Only the long side grows: 2 cm by 18 cm", "Chỉ cạnh dài được tăng: 2 cm × 18 cm"], no: ["That is a ruler, not my card! The short side must grow as well.", "Thế thành cái thước kẻ chứ đâu phải thẻ của tớ! Cạnh ngắn cũng phải to lên chứ."] }
        ]
      },
      tell: {
        q: ["Tell me again: what do I do with the scale factor?", "Giảng lại cho tớ nhé: tớ phải làm gì với hệ số tỉ lệ?"],
        start: "Do not add it. Take every…",
        parts: [["multiply", "multipl", "times", "nhân"], ["every length", "every length", "every side", "all the sides", "all the lengths", "each side", "mọi cạnh", "mọi độ dài", "tất cả các cạnh", "mỗi cạnh"], ["so the shape stays the same", "same shape", "similar", "hình dạng", "đồng dạng", "không méo"]],
        model: ["I multiply every side by the scale factor; I do not add it. 2 × 3 = 6 and 6 × 3 = 18. Then the card is bigger, but it has the same shape.", "Tớ nhân mọi cạnh với hệ số tỉ lệ, chứ không cộng. 2 × 3 = 6 và 6 × 3 = 18. Khi đó tấm thẻ to hơn nhưng vẫn giữ hình dạng cũ."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/14"] = {
  parts: [
    { sec: "14.1", name: ["bearings", "góc phương vị"], words: ["bearing", "from north", "north line", "phương vị", "hướng bắc"], ask: ["How would you give the direction to somebody who cannot see you?", "Em chỉ hướng cho một người không nhìn thấy em bằng cách nào?"] },
    { sec: "14.2", name: ["midpoints", "trung điểm"], words: ["midpoint", "halfway", "trung điểm", "chính giữa"], ask: ["Is there a point that is equally far from both?", "Có điểm nào cách đều cả hai không?"] },
    { sec: "14.3", name: ["translations", "phép tịnh tiến"], words: ["translat", "vector", " slid", "tịnh tiến", "vectơ", "trượt"], ask: ["What if every point makes exactly the same move?", "Nếu điểm nào cũng dời đi y hệt nhau thì sao?"] },
    { sec: "14.4", name: ["reflections", "phép đối xứng"], words: ["reflect", "mirror", "đối xứng", "phản xạ", "gương"], ask: ["What would you see if you folded the paper?", "Nếu gấp tờ giấy lại thì em thấy gì?"] },
    { sec: "14.5", name: ["rotations", "phép quay"], words: ["rotat", "quarter turn", "half turn", "phép quay", "tâm quay", "quay quanh", "quay nửa vòng", "quay 90", "quay 180"], ask: ["What if one point stays still and everything goes round it?", "Nếu một điểm đứng yên và mọi thứ xoay quanh nó thì sao?"] },
    { sec: "14.6", name: ["enlargements", "phép phóng to"], words: ["enlarg", "scale factor", "phóng to", "hệ số"], ask: ["Which move changes the size but keeps the shape?", "Cách nào làm đổi kích thước mà vẫn giữ hình dạng?"] }
  ],
  tasks: [
    {
      id: "detective", icon: "🕵️",
      q: ["While you were away, somebody moved a shape on your grid. You see the old shape and the new one. How can you find out exactly what was done to it? Use as much of this unit as you can.", "Lúc em đi vắng, ai đó đã làm gì đó với một hình trên lưới ô vuông của em. Em thấy hình cũ và hình mới. Làm sao tìm ra chính xác hình đã bị làm gì? Dùng càng nhiều kiến thức của chương càng tốt."],
      start: "First I compare the sizes, because…",
      model: ["First I compare the sizes. If the sides are longer, it is an enlargement, and I work out the scale factor. If the size is the same, I watch one arrow on the shape. When its bearing has not changed, the shape was translated, so I write the vector. If the arrow has made a quarter turn, it was a rotation. If the shape is back to front, it was reflected. Then the mirror line goes through the midpoint between two matching corners, because both are equally far from it.", "Trước tiên tớ so kích thước. Nếu các cạnh dài ra thì đó là phép phóng to, và tớ tính hệ số tỉ lệ. Nếu kích thước như cũ, tớ nhìn một mũi tên trên hình. Khi góc phương vị của nó không đổi thì hình đã được tịnh tiến, nên tớ viết vectơ. Nếu mũi tên đã xoay một phần tư vòng thì đó là phép quay. Nếu hình bị lật ngược thì đó là phép đối xứng. Khi đó đường gương đi qua trung điểm của hai đỉnh tương ứng, vì hai đỉnh cách đều nó."]
    },
    {
      id: "treasure", icon: "🗺️",
      q: ["You have hidden a treasure on an island with a grid map. Write clues that lead a friend to it, step by step. Use as many ideas of this unit as you can, and check that every step works.", "Em giấu kho báu trên một hòn đảo có bản đồ kẻ ô. Viết các manh mối dẫn bạn tới đó, từng bước một. Dùng càng nhiều ý của chương càng tốt, và kiểm tra xem bước nào cũng đúng."],
      start: "Start at the palm tree at…",
      model: ["Start at the palm tree at (1, 2) and walk on a bearing of 090° to the well at (7, 2). Then go back to the midpoint, (4, 2). If you translate this point 2 left and 3 up, you get (2, 5). Reflect it in the line x = 5, so you are at (8, 5). Rotate it 180° about (6, 4): (4, 3). You are not there yet, because the last clue is an enlargement: centre (1, 1), scale factor 2. Dig at (7, 5)!", "Bắt đầu ở cây cọ tại (1, 2) và đi theo góc phương vị 090° tới cái giếng ở (7, 2). Rồi lùi về trung điểm, (4, 2). Nếu tịnh tiến điểm này sang trái 2 ô và lên 3 ô thì được (2, 5). Lấy đối xứng qua đường x = 5, nên bạn ở (8, 5). Làm phép quay 180° quanh (6, 4) thì được (4, 3). Vẫn chưa phải kho báu, vì manh mối cuối là phép phóng to: tâm (1, 1), hệ số 2. Hãy đào ở (7, 5)!"]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Design your own logo or pattern from one small shape. Use at least two kinds of moves from this unit, and explain exactly how somebody else can draw it.", "Tự thiết kế một logo hoặc hoa văn từ một hình nhỏ. Dùng ít nhất hai cách biến đổi trong chương này, và giải thích thật chính xác để người khác vẽ lại được."],
      start: "I begin with a small shape at…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
