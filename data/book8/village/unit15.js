// 🏮 The village of Maths 8, unit 15. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/15.1": {
    film: "m8-15-1",
    guess: {
      q: ["In many streets in England the speed sign says 30. That means 30 miles per hour. What does a speedometer in km/h show at that speed?", "Ở nhiều con phố nước Anh, biển tốc độ ghi 30, nghĩa là 30 dặm một giờ. Ở tốc độ đó, đồng hồ tính theo km/h chỉ bao nhiêu?"],
      choices: [
        { t: ["30, the speed is the same", "30, vì vẫn là tốc độ đó"] },
        { t: ["About 19", "Khoảng 19"] },
        { t: ["About 48", "Khoảng 48"], ok: true }
      ],
      after: ["A mile is longer than a kilometre: about 1.6 km. So 30 miles are about 30 × 1.6 = 48 km. The car goes just as fast, but you need more of the short kilometres to measure the same road.", "Một dặm dài hơn một ki-lô-mét: khoảng 1.6 km. Nên 30 dặm là khoảng 30 × 1.6 = 48 km. Xe vẫn chạy nhanh như thế, nhưng cần nhiều ki-lô-mét ngắn hơn để đo cùng một quãng đường."]
    },
    recall: {
      q: ["How do you change miles to kilometres, and kilometres to miles? And how do you notice if you chose the wrong way?", "Đổi dặm ra ki-lô-mét, và đổi ki-lô-mét ra dặm thế nào? Làm sao phát hiện mình đã đổi nhầm chiều?"],
      parts: [["5 miles are about 8 km", "5 miles", "1.6", "5 dặm"], ["miles to km: divide by 5, multiply by 8", "multiply by 8", "× 8", "nhân với 8", "nhân 8"], ["km to miles: divide by 8, multiply by 5", "multiply by 5", "× 5", "nhân với 5", "nhân 5"], ["a mile is longer, so there are fewer miles", "longer", "fewer", "smaller", "dài hơn", "ít hơn", "nhỏ hơn"]],
      model: ["5 miles are about 8 km. Miles to kilometres: divide by 5, then multiply by 8. Kilometres to miles: divide by 8, then multiply by 5. To check: a mile is longer, so the number of miles must be smaller.", "5 dặm khoảng bằng 8 km. Dặm ra ki-lô-mét: chia cho 5 rồi nhân với 8. Ki-lô-mét ra dặm: chia cho 8 rồi nhân với 5. Để kiểm tra: dặm dài hơn, nên số dặm phải nhỏ hơn."]
    },
    riddle: {
      q: ["Look at 1, 1, 2, 3, 5, 8, 13, 21, 34: each number is the sum of the two before it. Somebody uses this list to change miles to kilometres without any calculation. How?", "Nhìn dãy 1, 1, 2, 3, 5, 8, 13, 21, 34: mỗi số là tổng của hai số đứng trước. Có người dùng dãy này để đổi dặm ra ki-lô-mét mà không cần tính. Bằng cách nào?"],
      a: ["Just read the next number! 5 miles are about 8 km, 8 miles about 13 km, 13 miles about 21 km, 21 miles about 34 km. In this list (the Fibonacci numbers) each number is soon about 1.62 times the one before, and a mile is about 1.61 km. A lucky coincidence!", "Chỉ cần đọc số kế tiếp! 5 dặm khoảng 8 km, 8 dặm khoảng 13 km, 13 dặm khoảng 21 km, 21 dặm khoảng 34 km. Trong dãy này (dãy Fibonacci), càng về sau mỗi số càng gần bằng 1.62 lần số trước, còn một dặm khoảng 1.61 km. Một sự trùng hợp may mắn!"]
    },
    teach: {
      says: [
        { t: ["A mile is longer than a kilometre.", "Một dặm dài hơn một ki-lô-mét."] },
        { t: ["160 km is about 256 miles, because miles are bigger.", "160 km khoảng 256 dặm, vì dặm lớn hơn."], bad: true },
        { t: ["40 miles is about 64 km.", "40 dặm khoảng 64 km."] }
      ],
      why: {
        q: ["But a mile is bigger, so the number should be bigger too!", "Nhưng dặm lớn hơn, thì con số cũng phải lớn hơn chứ!"],
        choices: [
          { t: ["The number stays the same, only the name changes", "Con số giữ nguyên, chỉ đổi tên thôi"], no: ["Then 5 miles would be 5 km. But 5 miles is about 8 km!", "Thế thì 5 dặm bằng 5 km à? Nhưng 5 dặm khoảng 8 km cơ mà!"] },
          { t: ["Cross the room with giant steps, then with tiny steps. Big steps: you need fewer!", "Đi ngang phòng bằng bước khổng lồ, rồi bằng bước tí hon. Bước lớn thì cần ít bước hơn!"], ok: true },
          { t: ["Miles are only for ships, so you cannot change them", "Dặm chỉ dùng cho tàu thuyền, nên không đổi được"], no: ["But my cousin in England sees miles on the road signs, and there are no ships there!", "Nhưng anh họ tớ ở Anh thấy dặm ghi trên biển báo đường bộ, làm gì có tàu thuyền nào!"] }
        ]
      },
      tell: {
        q: ["Giant steps! I will never forget that. So how do I change 160 km into miles?", "Bước khổng lồ! Tớ sẽ không bao giờ quên. Vậy đổi 160 km ra dặm thế nào?"],
        start: "A mile is a giant step, so…",
        parts: [["a mile is longer, so the number is smaller", "fewer", "smaller", "ít hơn", "nhỏ hơn"], ["divide by 8 and multiply by 5", "divide by 8", "÷ 8", "chia cho 8", "chia 8"], ["it is 100 miles", "100 miles", "100 dặm"]],
        model: ["A mile is a giant step, so I need fewer of them. I divide by 8 and multiply by 5: 160 ÷ 8 is 20, and 20 × 5 makes 100 miles. That is smaller than 160, so it makes sense.", "Dặm là bước khổng lồ, nên tớ cần ít hơn. Tớ chia cho 8 rồi nhân 5: 160 ÷ 8 là 20, 20 × 5 được 100 dặm. Số này nhỏ hơn 160, nên hợp lí."]
      }
    }
  },
  "8/15.2": {
    film: "m8-15-2",
    guess: {
      q: ["Four sticks are joined at the corners and make a rectangle. You push the top sideways, so it leans over and becomes a parallelogram. What happens to the area inside?", "Bốn thanh gỗ nối với nhau ở góc thành một hình chữ nhật. Em đẩy thanh trên sang một bên, khung nghiêng đi thành hình bình hành. Diện tích bên trong thế nào?"],
      choices: [
        { t: ["It gets smaller", "Nhỏ đi"], ok: true },
        { t: ["It stays the same, because the sticks are the same", "Giữ nguyên, vì vẫn bốn thanh gỗ ấy"] },
        { t: ["It gets bigger, because the shape is longer now", "Lớn hơn, vì hình dài ra"] }
      ],
      after: ["Push it all the way down and nothing is left inside! The sticks keep their length, but the height gets smaller, and so does the area. The area needs the straight-up height, not the leaning side.", "Cứ đẩy cho nằm bẹp xuống thì bên trong chẳng còn gì! Các thanh gỗ vẫn dài như cũ, nhưng chiều cao giảm đi, nên diện tích cũng giảm. Tính diện tích phải dùng chiều cao thẳng đứng, không dùng cạnh nghiêng."]
    },
    recall: {
      q: ["How do you find the area of a parallelogram, and the area of a trapezium?", "Tính diện tích hình bình hành và diện tích hình thang thế nào?"],
      parts: [["parallelogram: base times height", "base", "đáy"], ["the height is perpendicular", "perpendicular", "right angle", "vuông góc"], ["trapezium: add the parallel sides", "add ", "sum", "cộng", "tổng"], ["take half", "half", "halve", "divide by 2", "một nửa", "chia đôi", "chia cho 2"]],
      model: ["Parallelogram: base times perpendicular height, never the sloping side. Trapezium: add the two parallel sides, multiply by the perpendicular height, then take half, because two equal trapezia make one parallelogram.", "Hình bình hành: đáy nhân chiều cao vuông góc, không dùng cạnh nghiêng. Hình thang: cộng hai cạnh song song, nhân với chiều cao vuông góc, rồi lấy một nửa, vì hai hình thang bằng nhau ghép thành một hình bình hành."]
    },
    riddle: {
      q: ["Look at a steel bridge, a tower crane or an electricity pylon. They are full of triangles. Why not simply use rectangles?", "Nhìn cây cầu thép, cần cẩu tháp hay cột điện cao thế mà xem. Chỗ nào cũng thấy tam giác. Sao không dùng hình chữ nhật cho đơn giản?"],
      a: ["Four bars joined at the corners can lean over into a parallelogram and even fall flat. Three bars cannot move: with three fixed lengths there is only one possible triangle. So one diagonal bar makes a rectangle strong, because it becomes two triangles. Try it with drinking straws!", "Bốn thanh nối ở góc có thể nghiêng thành hình bình hành, thậm chí đổ bẹp. Ba thanh thì không nhúc nhích được: với ba độ dài cố định chỉ có một hình tam giác. Vì vậy thêm một thanh chéo là hình chữ nhật vững ngay, vì nó thành hai tam giác. Em thử với ống hút nhé!"]
    },
    teach: {
      says: [
        { t: ["A trapezium with parallel sides 4 cm and 10 cm and height 3 cm has area 42 cm².", "Hình thang có hai cạnh song song 4 cm và 10 cm, cao 3 cm thì diện tích là 42 cm²."], bad: true },
        { t: ["A parallelogram with base 9 cm and perpendicular height 4 cm has area 36 cm².", "Hình bình hành có đáy 9 cm và chiều cao vuông góc 4 cm thì diện tích là 36 cm²."] },
        { t: ["The height of a trapezium is the perpendicular distance between its parallel sides.", "Chiều cao hình thang là khoảng cách vuông góc giữa hai cạnh song song."] }
      ],
      why: {
        q: ["But I added the parallel sides and multiplied by the height: 14 × 3 = 42. What did I forget?", "Nhưng tớ cộng hai cạnh song song rồi nhân chiều cao: 14 × 3 = 42. Tớ quên gì nhỉ?"],
        choices: [
          { t: ["You must multiply all three numbers: 4 × 10 × 3 = 120", "Phải nhân cả ba số: 4 × 10 × 3 = 120"], no: ["120? A whole rectangle of 10 cm by 3 cm is only 30 cm²!", "120 á? Cả hình chữ nhật 10 cm × 3 cm cũng chỉ có 30 cm² thôi!"] },
          { t: ["Use only the longer side: 10 × 3 = 30", "Chỉ dùng cạnh dài hơn: 10 × 3 = 30"], no: ["That is a full rectangle. But my shape gets narrower, down to 4 cm!", "Đó là cả hình chữ nhật. Nhưng hình của tớ hẹp dần, chỉ còn 4 cm!"] },
          { t: ["42 cm² is the parallelogram made of two of your trapezia. You have only one, so halve it.", "42 cm² là hình bình hành ghép từ hai hình thang của bạn. Bạn chỉ có một, nên chia đôi."], ok: true }
        ]
      },
      tell: {
        q: ["Two of them, like a puzzle! Tell me again: why is there one more step at the end?", "Hai cái ghép lại, như xếp hình! Giảng lại cho tớ nhé: sao cuối cùng còn phải làm thêm một bước?"],
        start: "Take a second trapezium, turn it round and…",
        parts: [["two trapezia make a parallelogram", "parallelogram", "hình bình hành"], ["its base is the two parallel sides together", "base", "together", "đáy"], ["take half at the end", "half", "halve", "một nửa", "chia đôi"]],
        model: ["I turn a copy round and join the two. They make a parallelogram. Its base is 4 and 10 together, so 14 cm, and its area is 42 cm². One trapezium is half of that: 21 cm².", "Tớ xoay một bản sao rồi ghép hai hình lại, được một hình bình hành. Đáy của nó là 4 với 10 gộp lại, tức 14 cm, diện tích 42 cm². Một hình thang là một nửa: 21 cm²."]
      }
    }
  },
  "8/15.3": {
    film: "m8-15-3",
    guess: {
      q: ["A chocolate bar is a long triangular block. Bar A is made twice as long. Bar B keeps its length, but its triangle is made twice as high. Which one has more chocolate now?", "Một thanh sô-cô-la hình khối tam giác dài. Thanh A được làm dài gấp đôi. Thanh B giữ nguyên chiều dài, nhưng tam giác cao gấp đôi. Giờ thanh nào nhiều sô-cô-la hơn?"],
      choices: [
        { t: ["Bar A, because long bars have more", "Thanh A, vì thanh dài thì nhiều hơn"] },
        { t: ["They have the same amount", "Hai thanh bằng nhau"], ok: true },
        { t: ["Bar B, because it is thicker", "Thanh B, vì nó dày hơn"] }
      ],
      after: ["Think of thin slices. Bar A has twice as many slices. Bar B has the same number of slices, but each one is twice as big. Both bars have double the chocolate they had before.", "Hãy nghĩ đến những lát mỏng. Thanh A có số lát gấp đôi. Thanh B có số lát như cũ, nhưng mỗi lát to gấp đôi. Cả hai thanh đều nhiều gấp đôi lúc đầu."]
    },
    recall: {
      q: ["How do you find the volume of a triangular prism? What must you look at before you multiply?", "Tính thể tích lăng trụ tam giác thế nào? Trước khi nhân phải để ý điều gì?"],
      parts: [["find the cross-section", "cross-section", "mặt cắt"], ["half × base × height", "half", "½", "một nửa"], ["multiply by the length of the prism", "length", "chiều dài"], ["same units everywhere", "same unit", "cùng đơn vị", "cùng một đơn vị"]],
      model: ["First make sure that all the measurements have the same units. Find the area of the triangle cross-section: half × base × height. Then multiply it by the length of the prism.", "Trước hết kiểm tra mọi số đo có cùng đơn vị chưa. Tính diện tích mặt cắt hình tam giác: một nửa đáy nhân chiều cao. Rồi nhân với chiều dài của lăng trụ."]
    },
    riddle: {
      q: ["No formula in any book gives the volume of your hand. But you can measure it in one minute with a big measuring jug. How?", "Không có công thức nào tính được thể tích bàn tay em. Nhưng với một chiếc ca đong lớn, em đo được trong một phút. Làm thế nào?"],
      a: ["Pour in some water, read the level, put your hand in and read again. The water goes up by exactly the volume of your hand! 1 ml is 1 cm³, so if it rises by 250 ml, your hand is 250 cm³. An old story says that Archimedes had this idea in his bath.", "Đổ nước vào ca, đọc mực nước, nhúng bàn tay vào rồi đọc lại. Nước dâng lên đúng bằng thể tích bàn tay em! 1 ml là 1 cm³, nên nếu nước dâng 250 ml thì bàn tay em là 250 cm³. Chuyện xưa kể rằng Archimedes nghĩ ra điều này khi đang tắm bồn."]
    },
    teach: {
      says: [
        { t: ["The volume of a prism is the area of its cross-section times its length.", "Thể tích lăng trụ bằng diện tích mặt cắt nhân chiều dài."] },
        { t: ["A prism with a 15 cm² triangle and a length of 4 cm has volume 60 cm³.", "Lăng trụ có mặt cắt tam giác 15 cm² và dài 4 cm thì thể tích là 60 cm³."] },
        { t: ["1 m³ is 100 cm³, because 1 m is 100 cm.", "1 m³ bằng 100 cm³, vì 1 m bằng 100 cm."], bad: true }
      ],
      why: {
        q: ["But 1 m really is 100 cm! I checked it on my ruler!", "Nhưng 1 m đúng là 100 cm mà! Tớ đo bằng thước rồi!"],
        choices: [
          { t: ["A 1 m cube is 100 cm long, 100 cm wide and 100 cm high: 100 × 100 × 100 = 1 000 000 little cubes.", "Khối 1 m dài 100 cm, rộng 100 cm, cao 100 cm: 100 × 100 × 100 = 1 000 000 khối nhỏ."], ok: true },
          { t: ["It is 300 cm³, because there are three directions: 100 + 100 + 100", "Là 300 cm³, vì có ba chiều: 100 + 100 + 100"], no: ["300 little cubes do not even cover the bottom of the box. That alone needs 100 × 100 = 10 000!", "300 khối nhỏ còn chưa phủ kín đáy hộp. Riêng đáy đã cần 100 × 100 = 10 000 khối rồi!"] },
          { t: ["It is 1000 cm³, because 1 m³ is 1000 litres", "Là 1000 cm³, vì 1 m³ là 1000 lít"], no: ["But 1000 cm³ is just 1 litre, one carton of milk. A box of 1 m³ is bigger than a washing machine!", "Nhưng 1000 cm³ chỉ là 1 lít, bằng một hộp sữa. Thùng 1 m³ còn to hơn cả cái máy giặt!"] }
        ]
      },
      tell: {
        q: ["A million! My head is spinning. Tell me again, slowly: why so many?", "Một triệu! Tớ chóng mặt rồi. Giảng lại chầm chậm cho tớ: sao nhiều thế?"],
        start: "Imagine you fill the big box with little cubes. First you lay…",
        parts: [["100 cubes in a row", "row", "hàng"], ["100 rows make one layer", "layer", "lớp"], ["three directions, so multiply three times", "three times", "three directions", "ba lần", "ba chiều"]],
        model: ["One row has 100 little cubes. 100 rows make one layer: 10 000 cubes. And 100 layers fill the box: 1 000 000. A volume has three directions, so I use the 100 three times.", "Một hàng có 100 khối nhỏ. 100 hàng thành một lớp: 10 000 khối. Và 100 lớp thì đầy thùng: 1 000 000 khối. Thể tích có ba chiều, nên tớ dùng số 100 ba lần."]
      }
    }
  },
  "8/15.4": {
    film: "m8-15-4",
    guess: {
      q: ["Two equal tents stand side by side in a field. You join them end to end into one long tent, with no wall in the middle. Compared with the two tents, how much fabric does the long tent need?", "Hai chiếc lều giống nhau đứng cạnh nhau. Em nối chúng đầu với đầu thành một chiếc lều dài, ở giữa không có vách. So với hai chiếc lều, lều dài cần bao nhiêu vải?"],
      choices: [
        { t: ["The same, because there is just as much room inside", "Bằng nhau, vì bên trong vẫn rộng như thế"] },
        { t: ["More, because the tent is longer", "Nhiều hơn, vì lều dài hơn"] },
        { t: ["Less", "Ít hơn"], ok: true }
      ],
      after: ["There is just as much room inside, but two triangular walls are gone: the ones that would touch in the middle. So you save fabric. Room inside and fabric outside are two different things: volume and surface area.", "Bên trong vẫn rộng như cũ, nhưng mất đi hai vách tam giác: hai vách đáng lẽ chạm nhau ở giữa. Nên em tiết kiệm được vải. Chỗ trống bên trong và vải bên ngoài là hai chuyện khác nhau: thể tích và diện tích toàn phần."]
    },
    recall: {
      q: ["How do you find the surface area of a triangular prism or a square-based pyramid without forgetting anything?", "Tính diện tích toàn phần của lăng trụ tam giác hoặc hình chóp đáy vuông thế nào để không bỏ sót?"],
      parts: [["draw the net", " net", "khai triển"], ["add the areas of all the faces", "add ", "sum", "cộng"], ["prism: 2 triangles and 3 rectangles", "rectangle", "hình chữ nhật"], ["pyramid: a square and 4 triangles, height along the face", "slant", "along the face", "height of the face", "đường cao mặt bên", "chiều cao của mặt bên"]],
      model: ["Draw the net, so you see all 5 faces. A triangular prism has 2 triangles and 3 rectangles. The pyramid has a square and 4 triangles, and for these you use the slant height. Find each area, then add them.", "Vẽ hình khai triển để thấy đủ 5 mặt. Lăng trụ tam giác có 2 tam giác và 3 hình chữ nhật. Hình chóp có 1 hình vuông và 4 tam giác, với tam giác phải dùng đường cao mặt bên. Tính từng diện tích rồi cộng lại."]
    },
    riddle: {
      q: ["An African elephant has ears as big as blankets. They help it to hear, but they have another important job. Which one? Think of surface area!", "Voi châu Phi có đôi tai to như tấm chăn. Tai giúp voi nghe, nhưng còn một việc quan trọng khác. Việc gì vậy? Hãy nghĩ đến diện tích bề mặt!"],
      a: ["To keep cool! A huge body makes a lot of heat, but it has little skin for its volume. The ears are thin and full of blood vessels, so they add a lot of surface. Warm blood flows through them and the heat goes out into the air. Flapping the ears helps even more.", "Để làm mát! Thân hình khổng lồ sinh ra nhiều nhiệt, nhưng so với thể tích thì lại có ít da. Đôi tai mỏng và đầy mạch máu, nên thêm được nhiều diện tích bề mặt. Máu ấm chảy qua tai và nhiệt thoát ra không khí. Vẫy tai thì càng mát hơn."]
    },
    teach: {
      says: [
        { t: ["A triangular prism has 5 faces: 2 triangles and 3 rectangles.", "Lăng trụ tam giác có 5 mặt: 2 tam giác và 3 hình chữ nhật."] },
        { t: ["For the side faces of a pyramid, I use the height from the top straight down to the floor.", "Với các mặt bên của hình chóp, tớ dùng chiều cao từ đỉnh thẳng xuống mặt đất."], bad: true },
        { t: ["A pyramid with a 4 cm square base and face triangles 7 cm high has surface area 72 cm².", "Hình chóp có đáy vuông 4 cm, các tam giác mặt bên cao 7 cm thì diện tích toàn phần là 72 cm²."] }
      ],
      why: {
        q: ["But height is height! That is how I measure how tall I am, too.", "Nhưng chiều cao là chiều cao chứ! Tớ đo mình cao bao nhiêu cũng thế mà."],
        choices: [
          { t: ["That line runs down inside the pyramid. The face leans, so its own height is longer.", "Đường đó chạy bên trong hình chóp. Mặt bên thì nghiêng, nên chiều cao của chính nó dài hơn."], ok: true },
          { t: ["Use the edge from the top to a corner", "Dùng cạnh nối từ đỉnh xuống một góc đáy"], no: ["But that edge is a side of the triangle. It does not meet the base at a right angle, so it is no height!", "Nhưng cạnh đó là một cạnh của tam giác. Nó không vuông góc với đáy, nên đâu phải chiều cao!"] },
          { t: ["It is the right height, but you must halve it", "Đúng chiều cao đó, nhưng phải chia đôi"], no: ["Then my triangles are only half as tall as the pyramid. They will never reach the top!", "Thế thì tam giác của tớ chỉ cao bằng nửa hình chóp. Không bao giờ với tới đỉnh!"] }
        ]
      },
      tell: {
        q: ["So the face has its own height! Tell me again: which height do I take, and when?", "Vậy mặt bên có chiều cao riêng! Giảng lại cho tớ nhé: lúc nào dùng chiều cao nào?"],
        start: "Imagine an ant that walks up the middle of a face…",
        parts: [["the face leans", "lean", "slop", "nghiêng"], ["use the height along the face", "along the face", "slant", "trên mặt bên", "đường cao mặt bên"], ["the vertical height is inside", "inside", "bên trong"]],
        model: ["The face leans, so I measure along the face, from the top to the middle of the base edge. That is the slant height. The straight-down height is inside the pyramid, and no face is there.", "Mặt bên nghiêng, nên tớ đo ngay trên mặt bên, từ đỉnh xuống giữa cạnh đáy. Đó là đường cao mặt bên. Còn chiều cao thẳng đứng nằm bên trong hình chóp, ở đó chẳng có mặt nào."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/15"] = {
  parts: [
    { sec: "15.1", name: ["miles and kilometres", "dặm và ki-lô-mét"], words: ["mile", "kilomet", "dặm", "ki-lô-mét", " km"], ask: ["How far is it, and in which unit?", "Xa bao nhiêu, và đo bằng đơn vị nào?"] },
    { sec: "15.2", name: ["parallelogram and trapezium", "hình bình hành và hình thang"], words: ["parallelogram", "trapezi", "parallel sides", "hình bình hành", "hình thang", "cạnh song song"], ask: ["How much flat ground does it cover?", "Nó chiếm bao nhiêu mặt đất?"] },
    { sec: "15.3", name: ["volume of a prism", "thể tích lăng trụ"], words: ["volume", "cross-section", "thể tích", "mặt cắt"], ask: ["How much fits inside?", "Bên trong chứa được bao nhiêu?"] },
    { sec: "15.4", name: ["surface area", "diện tích toàn phần"], words: ["surface", " net ", "faces", "toàn phần", "khai triển", "các mặt"], ask: ["How much material do you need for the outside?", "Cần bao nhiêu vật liệu cho bên ngoài?"] }
  ],
  tasks: [
    {
      id: "camp", icon: "⛺",
      q: ["You are in England and plan a camping trip: a ride to the camp, a piece of ground, and a tent shaped like a triangular prism. What can you work out? Choose sensible numbers and use the whole unit.", "Em đang ở Anh và chuẩn bị đi cắm trại: đạp xe tới trại, chọn một mảnh đất, dựng chiếc lều hình lăng trụ tam giác. Em tính được những gì? Tự chọn số hợp lí và dùng cả chương."],
      start: "The sign on the road says…",
      model: ["The camp is 15 miles away, so I ride about 24 km. Our ground is a trapezium with parallel sides 5 m and 7 m and height 6 m, so its area is 36 m². The end of the tent is a triangle, 3 m wide and 2 m high. The tent is 4 m long, so its volume is 12 m³. If I draw the net, I see two triangles, two sloping sides of 2.5 m by 4 m and the floor. Then the surface area is 38 m².", "Trại cách 15 dặm, nên tớ đạp xe khoảng 24 km. Mảnh đất là hình thang có hai cạnh song song 5 m và 7 m, cao 6 m, nên diện tích là 36 m². Đầu lều là tam giác rộng 3 m, cao 2 m. Lều dài 4 m, nên thể tích là 12 m³. Nếu vẽ hình khai triển, tớ thấy hai tam giác, hai mái nghiêng 2.5 m × 4 m và sàn. Vậy diện tích toàn phần là 38 m²."]
    },
    {
      id: "which", icon: "📏",
      q: ["How far? How much ground? How much inside? How much wrapping? A friend always mixes these up. How can you know what to calculate, and in which unit? Give an example from every lesson.", "Xa bao nhiêu? Chiếm bao nhiêu đất? Chứa được bao nhiêu? Gói hết bao nhiêu giấy? Một bạn cứ nhầm lẫn suốt. Làm sao biết phải tính gì, với đơn vị nào? Mỗi bài học cho một ví dụ."],
      start: "Ask what you want to do: go, cover, fill or…",
      model: ["If you want to know how far to go, you need a length, so you use miles or kilometres. When you cover flat ground, like a parking bay shaped like a parallelogram, you need an area in m², because you multiply two lengths. If you fill a box, you need its volume in m³, because there are three directions. When you wrap the box, you need its surface area. That is in m² again, because you only add flat faces.", "Nếu muốn biết đi bao xa thì cần độ dài, nên dùng dặm hoặc ki-lô-mét. Khi phủ kín một mặt phẳng, như chỗ đỗ xe hình bình hành, em cần diện tích theo m², vì nhân hai độ dài. Nếu đổ đầy một chiếc hộp thì cần thể tích theo m³, vì có ba chiều. Khi gói chiếc hộp, em cần diện tích toàn phần. Nó lại tính theo m², vì chỉ cộng các mặt phẳng lại."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Design your own thing: a box for sweets, a ramp, a roof, a tent. Ask a question about it that needs at least two lessons of this unit, then solve it and explain.", "Tự thiết kế một món đồ: hộp kẹo, con dốc, mái nhà, chiếc lều. Đặt một câu hỏi về nó cần ít nhất hai bài của chương này, rồi giải và giải thích."],
      start: "I want to build…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
