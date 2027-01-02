// 🏮 The village of Maths 8, unit 11. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/11.1": {
    film: null,
    guess: {
      q: ["One paper cup is 10 cm tall. You put a second cup inside it, and the stack is 11 cm tall. How tall is a stack of 10 cups?", "Một chiếc cốc giấy cao 10 cm. Em lồng thêm một chiếc nữa vào, chồng cốc cao 11 cm. Chồng 10 chiếc cốc cao bao nhiêu?"],
      choices: [
        { t: ["100 cm, because 10 × 10 = 100", "100 cm, vì 10 × 10 = 100"] },
        { t: ["20 cm, because 10 + 10 = 20", "20 cm, vì 10 + 10 = 20"] },
        { t: ["19 cm", "19 cm"], ok: true }
      ],
      after: ["The first cup gives 10 cm. Each of the other 9 cups adds only 1 cm, so the stack is 10 + 9 = 19 cm. One part stays fixed and one part grows with the number of cups: that is a function.", "Chiếc cốc đầu cao 10 cm. Mỗi chiếc trong 9 chiếc còn lại chỉ thêm 1 cm, nên chồng cốc cao 10 + 9 = 19 cm. Một phần cố định, một phần tăng theo số cốc: đó chính là một hàm số."]
    },
    recall: {
      q: ["You pay once to start, and then you pay for every hour. How do you write a function for the cost, and how do you use it?", "Em trả một khoản lúc đầu, rồi trả thêm cho từng giờ. Viết hàm số cho chi phí thế nào, và dùng nó ra sao?"],
      parts: [["multiply the price of one hour by the number of hours", "multiply", "times", "nhân"], ["add the fixed part", "fixed", "cố định"], ["put a number in to find the cost", "substitute", "put the number", "put a number", "thay"], ["work backwards from the cost", "backwards", "equation", "inverse", "ngược", "phương trình"]],
      model: ["Multiply the price of one hour by the number of hours, then add the fixed part. To find the cost, put a number in for the hours. If you know the cost, work backwards to find the hours.", "Lấy giá một giờ nhân với số giờ, rồi cộng phần cố định. Muốn tìm chi phí, thay số giờ vào hàm. Nếu đã biết chi phí, làm ngược lại để tìm số giờ."]
    },
    riddle: {
      q: ["On the top of Fansipan, 3143 m high, water does not boil at 100 °C. Does it boil at a higher or a lower temperature, and can you work out about how much?", "Trên đỉnh Fansipan cao 3143 m, nước không sôi ở 100 °C. Nó sôi ở nhiệt độ cao hơn hay thấp hơn, và em có tính được khoảng bao nhiêu không?"],
      a: ["Lower! The air is thinner up there, so water boils more easily: about 1 °C less for every 300 m. That is a function: t = 100 − h ÷ 300. For 3143 m it gives about 90 °C. So an egg needs longer to cook on a mountain!", "Thấp hơn! Trên đó không khí loãng hơn nên nước dễ sôi hơn: cứ lên 300 m thì giảm khoảng 1 °C. Đó là một hàm số: t = 100 − h ÷ 300. Với 3143 m, kết quả là khoảng 90 °C. Vì vậy luộc trứng trên núi phải lâu hơn!"]
    },
    teach: {
      says: [
        { t: ["For y = 4x + 1, the input x = 5 gives y = 21.", "Với y = 4x + 1, đầu vào x = 5 cho y = 21."] },
        { t: ["A kayak costs $8 to book plus $3 an hour, so for x hours y = 8x + 3.", "Thuê thuyền kayak mất $8 phí đặt chỗ và $3 mỗi giờ, nên thuê x giờ thì y = 8x + 3."], bad: true },
        { t: ["A 30 cm candle loses 2 cm an hour, so after x hours y = 30 − 2x.", "Cây nến 30 cm mỗi giờ ngắn đi 2 cm, nên sau x giờ thì y = 30 − 2x."] }
      ],
      why: {
        q: ["But the story says 8 first and then 3! And for 1 hour I get $11, which is right!", "Nhưng đề bài nói 8 trước, 3 sau mà! Với lại thuê 1 giờ tớ tính ra $11, đúng còn gì!"],
        choices: [
          { t: ["The order does not matter, because it is only an addition", "Thứ tự nào cũng được, vì chỉ là phép cộng"], no: ["But for 2 hours, 8 × 2 + 3 = 19 and 3 × 2 + 8 = 14. That is not the same price!", "Nhưng thuê 2 giờ thì 8 × 2 + 3 = 19, còn 3 × 2 + 8 = 14. Hai giá khác nhau mà!"] },
          { t: ["It should be y = 11x, because 8 + 3 = 11", "Phải là y = 11x, vì 8 + 3 = 11"], no: ["Then for 2 hours I pay the booking fee twice? I booked only once!", "Thế thuê 2 giờ thì tớ trả phí đặt chỗ hai lần à? Tớ chỉ đặt có một lần thôi!"] },
          { t: ["Look at 2 hours: you pay $3 twice, but $8 only once. So x must go with the 3.", "Xem 2 giờ nhé: bạn trả $3 hai lần, nhưng $8 chỉ một lần. Vậy x phải đi với số 3."], ok: true }
        ]
      },
      tell: {
        q: ["Oh, one hour tricked me! Tell me again: how do I know where the x goes?", "Ôi, trường hợp 1 giờ lừa tớ rồi! Giảng lại cho tớ nhé: làm sao biết x đi với số nào?"],
        start: "Ask which number you pay again and again…",
        parts: [["x goes with the price of each hour", "each hour", "every hour", "per hour", "mỗi giờ", "từng giờ"], ["the other one is paid only once", "once", "fixed", "một lần", "cố định"], ["test it with a number", "test", "check", "try ", "thử", "kiểm tra"]],
        model: ["I look for the price that comes back every hour, and I multiply it by x. The fee that I pay only once stands alone. Then I test my function with 2 hours, not just 1.", "Tớ tìm khoản phải trả mỗi giờ rồi nhân nó với x. Khoản chỉ trả một lần thì đứng riêng. Sau đó tớ thử hàm với 2 giờ, chứ không chỉ 1 giờ."]
      }
    }
  },
  "8/11.2": {
    film: "m8-11-2",
    guess: {
      q: ["Drones line up in the night sky. Each drone is 1 m further right and 4 m higher than the one before. What shape do their lights make?", "Đàn drone xếp đội hình trên trời đêm. Mỗi chiếc lệch sang phải 1 m và cao hơn chiếc trước 4 m. Ánh đèn của chúng tạo thành hình gì?"],
      choices: [
        { t: ["A curve that gets steeper, because they get higher and higher", "Một đường cong dốc dần lên, vì chúng càng lúc càng cao"] },
        { t: ["A straight line", "Một đường thẳng"], ok: true },
        { t: ["A zigzag, like stairs", "Một đường gấp khúc như bậc thang"] }
      ],
      after: ["Every step is the same: 1 across, 4 up. The direction never changes, so all the lights lie on one straight line. The line would bend only if the steps were different.", "Bước nào cũng giống nhau: sang phải 1, lên 4. Hướng không bao giờ đổi, nên mọi ánh đèn nằm trên một đường thẳng. Chỉ khi các bước khác nhau thì đường mới cong."]
    },
    recall: {
      q: ["You have a function like y = 3x − 2 and a sheet of squared paper. How do you draw its graph?", "Em có một hàm số như y = 3x − 2 và một tờ giấy kẻ ô. Vẽ đồ thị của nó thế nào?"],
      parts: [["make a table of values", "table", "bảng"], ["choose a scale for the axes", "scale", "axes", "thang", "trục"], ["plot the points", "plot", "point", "điểm"], ["join them with a straight line", "straight", "join", "đường thẳng", "nối"]],
      model: ["Choose some x values, find each y and write them in a table. Pick a scale so that everything fits on the axes. Plot each pair as a point, then join the points with a straight line.", "Chọn vài giá trị x, tính từng y rồi ghi vào bảng. Chọn thang chia sao cho mọi giá trị nằm vừa trên các trục. Vẽ mỗi cặp số thành một điểm, rồi nối các điểm bằng một đường thẳng."]
    },
    riddle: {
      q: ["In your notebook, y = 2x goes up to the right. But if you plot it in many computer drawing programs, it goes down! Why?", "Trong vở của em, y = 2x đi lên về bên phải. Nhưng vẽ trong nhiều chương trình đồ họa máy tính thì nó lại đi xuống! Vì sao?"],
      a: ["On most computer screens the point (0, 0) is the top left corner, and y is counted downwards. Old screens drew the picture line by line from the top, the way you read a page. So a bigger y means lower down. Game makers meet this all the time!", "Trên đa số màn hình máy tính, điểm (0, 0) là góc trên bên trái và y được đếm xuống dưới. Màn hình ngày xưa vẽ ảnh từng dòng từ trên xuống, giống như em đọc sách. Nên y càng lớn thì càng ở thấp. Người làm game gặp chuyện này suốt!"]
    },
    teach: {
      says: [
        { t: ["The line y = 4x − 8 crosses the x-axis at −8.", "Đường y = 4x − 8 cắt trục x tại −8."], bad: true },
        { t: ["On the line y = 4x − 8, x = −1 gives y = −12.", "Trên đường y = 4x − 8, x = −1 cho y = −12."] },
        { t: ["The point (3, 4) is on the line y = 4x − 8.", "Điểm (3, 4) nằm trên đường y = 4x − 8."] }
      ],
      why: {
        q: ["But I can see −8 right there in the function! What other number could it be?", "Nhưng số −8 nằm ngay trong hàm số kìa! Còn số nào khác được nữa?"],
        choices: [
          { t: ["At 8, because the sign always changes when a line crosses an axis", "Tại 8, vì khi cắt trục thì dấu luôn đổi"], no: ["I tried x = 8: 4 × 8 − 8 = 24. That point is high above the x-axis!", "Tớ thử x = 8 rồi: 4 × 8 − 8 = 24. Điểm đó ở tít trên cao so với trục x!"] },
          { t: ["Every point of the x-axis has y = 0. With x = 2, 4 × 2 − 8 = 0, so it crosses at 2.", "Mọi điểm trên trục x đều có y = 0. Với x = 2 thì 4 × 2 − 8 = 0, nên đường cắt tại 2."], ok: true },
          { t: ["At 4, because 4 is the number next to x", "Tại 4, vì 4 là số đứng cạnh x"], no: ["With x = 4, I get 4 × 4 − 8 = 8. The line is already above the axis there!", "Với x = 4, tớ được 4 × 4 − 8 = 8. Chỗ đó đường đã ở phía trên trục rồi!"] }
        ]
      },
      tell: {
        q: ["Then what is the −8 for? Tell me again how to find the two crossing places!", "Thế −8 để làm gì? Giảng lại cho tớ cách tìm hai chỗ cắt nhé!"],
        start: "On each axis, one of the two numbers is…",
        parts: [["one number is zero on an axis", "zero", "= 0", "bằng 0", "số 0"], ["−8 is on the y-axis", "y-axis", "trục y"], ["solve to find x on the x-axis", "x-axis", "trục x"]],
        model: ["I use zero. When x = 0, y is −8, so the line crosses the y-axis at −8. On the x-axis it is y = 0, so I look for the x that makes 4x − 8 equal to nothing: x is 2.", "Tớ dùng số 0. Khi x = 0 thì y là −8, nên đường cắt trục y tại −8. Còn trên trục x thì y = 0, nên tớ tìm x sao cho 4x − 8 = 0: x là 2."]
      }
    }
  },
  "8/11.3": {
    film: "m8-11-3",
    guess: {
      q: ["Ramp A goes up 1 m while you move 10 m along. Ramp B goes up 2 m while you move 20 m along. Which ramp is harder to push a wheelchair up, metre by metre?", "Dốc A lên cao 1 m khi em đi ngang 10 m. Dốc B lên cao 2 m khi em đi ngang 20 m. Đẩy xe lăn lên dốc nào nặng hơn, tính từng mét một?"],
      choices: [
        { t: ["They are equally steep", "Hai dốc dốc như nhau"], ok: true },
        { t: ["Ramp B, because it goes higher", "Dốc B, vì nó lên cao hơn"] },
        { t: ["Ramp A, because it is shorter", "Dốc A, vì nó ngắn hơn"] }
      ],
      after: ["On both ramps you rise 0.1 m for each metre along, so they are equally steep. Ramp B only goes on for longer. Steepness is about how much you rise for 1 step, not about the total height.", "Ở cả hai dốc, cứ đi ngang 1 m thì lên 0.1 m, nên chúng dốc như nhau. Dốc B chỉ kéo dài hơn thôi. Độ dốc nói về việc mỗi bước lên bao nhiêu, không phải tổng chiều cao."]
    },
    recall: {
      q: ["A line has the equation y = mx + c. What do m and c tell you? And how can you spot two parallel lines?", "Một đường thẳng có phương trình y = mx + c. Số m và số c cho em biết gì? Làm sao nhận ra hai đường song song?"],
      parts: [["m is the gradient", "gradient", "steep", "hệ số góc", "độ dốc"], ["how much y changes when x goes up by 1", "goes up by 1", "increases by 1", "for 1", "1 across", "tăng 1", "thêm 1"], ["c is where it meets the y-axis", "y-axis", "y-intercept", "trục y"], ["parallel: the same gradient", "same", "equal", "cùng", "bằng nhau"]],
      model: ["m is the gradient: how much y changes when x goes up by 1. If m is negative, the line goes down. c shows where the line crosses the y-axis. Parallel lines have the same m.", "m là hệ số góc: khi x tăng 1 thì y thay đổi bao nhiêu. Nếu m âm thì đường đi xuống. c cho biết đường cắt trục y ở đâu. Hai đường song song có cùng số m."]
    },
    riddle: {
      q: ["A road up a mountain in Ha Giang is full of bends. A straight road to the top would be much shorter. Why not build that one?", "Đường lên núi ở Hà Giang đầy khúc cua. Làm một con đường thẳng lên đỉnh thì ngắn hơn nhiều. Sao người ta không làm?"],
      a: ["It would be too steep! Say you must climb 100 m. Straight up, over 250 m along, the gradient is 0.4, too much for a loaded truck. With bends you travel 1000 m along, and the gradient is only 0.1. Same height, longer way, easier climb.", "Vì sẽ quá dốc! Giả sử phải lên cao 100 m. Đi thẳng, chỉ 250 m theo chiều ngang, độ dốc là 0.4, quá sức xe tải chở nặng. Đi vòng thì được 1000 m theo chiều ngang, độ dốc chỉ còn 0.1. Cùng độ cao, đường dài hơn, leo nhẹ hơn."]
    },
    teach: {
      says: [
        { t: ["The lines y = 2x + 9 and y = 2x − 4 are parallel.", "Hai đường y = 2x + 9 và y = 2x − 4 song song."] },
        { t: ["The line y = 5x + 1 crosses the y-axis at (0, 1).", "Đường y = 5x + 1 cắt trục y tại (0, 1)."] },
        { t: ["y = 2x + 9 is steeper than y = 5x + 1, because 9 is the biggest number.", "y = 2x + 9 dốc hơn y = 5x + 1, vì 9 là số lớn nhất."], bad: true }
      ],
      why: {
        q: ["But my line starts way up at 9, and the other one starts down at 1!", "Nhưng đường của tớ bắt đầu tít trên số 9, còn đường kia mới ở số 1!"],
        choices: [
          { t: ["Starting high is not being steep. Go 1 across: yours rises 2, the other rises 5.", "Bắt đầu ở cao không có nghĩa là dốc. Sang phải 1: đường của bạn lên 2, đường kia lên 5."], ok: true },
          { t: ["Both are equally steep, because both go up", "Hai đường dốc như nhau, vì đều đi lên"], no: ["A wheelchair ramp and a staircase both go up too. I know which one is steeper!", "Dốc xe lăn với cầu thang cũng đều đi lên. Tớ biết rõ cái nào dốc hơn nhé!"] },
          { t: ["A line that starts high has no room left to climb", "Đường bắt đầu ở cao thì hết chỗ để leo"], no: ["No room? y = 5x + 9 starts just as high, and it goes up 5 every time!", "Hết chỗ á? y = 5x + 9 cũng bắt đầu cao thế, mà mỗi lần vẫn lên 5!"] }
        ]
      },
      tell: {
        q: ["So being high up is not the same as being steep. Tell me again what each number does!", "Vậy ở trên cao không có nghĩa là dốc. Giảng lại cho tớ mỗi số làm việc gì nhé!"],
        start: "The number in front of x tells you…",
        parts: [["the number with x is the steepness", "gradient", "steepness", "hệ số góc", "độ dốc"], ["the number alone is the start on the y-axis", "y-axis", "y-intercept", "start", "trục y", "bắt đầu"], ["compare how much they rise for 1 across", "rise", "goes up", "across", "lên", "sang phải"]],
        model: ["The number in front of x is the gradient. It says how much the line rises when I go 1 across. The number alone only says where I start on the y-axis. So 5x + 1 is steeper than 2x + 9.", "Số đứng trước x là hệ số góc. Nó cho biết sang phải 1 thì đường đi lên bao nhiêu. Số đứng một mình chỉ cho biết tớ bắt đầu ở đâu trên trục y. Nên 5x + 1 dốc hơn 2x + 9."]
      }
    }
  },
  "8/11.4": {
    film: "m7-11-4",
    guess: {
      q: ["A graph shows the water level in a fish tank while you fill it. First the tap is half open, then you open it fully. What does the line do at that moment?", "Một đồ thị cho thấy mực nước trong bể cá khi em bơm nước vào. Lúc đầu vòi mở một nửa, sau đó em mở hết cỡ. Đúng lúc ấy đường đồ thị thế nào?"],
      choices: [
        { t: ["It jumps straight up to a higher place", "Nó nhảy thẳng đứng lên chỗ cao hơn"] },
        { t: ["It goes on just as before", "Nó vẫn đi tiếp y như trước"] },
        { t: ["It gets steeper", "Nó dốc hơn"], ok: true }
      ],
      after: ["The water cannot jump: it goes on from the same level. But now it rises more in every minute, so the line gets steeper. A bend in a graph means that something has changed in the story.", "Nước không thể nhảy vọt: nó dâng tiếp từ đúng mực cũ. Nhưng giờ mỗi phút nước dâng nhiều hơn, nên đường dốc hơn. Chỗ gãy trên đồ thị nghĩa là câu chuyện vừa có gì đó thay đổi."]
    },
    recall: {
      q: ["Two friends go for a walk. One graph shows how far each of them is from home as time goes by. What story can you read from it?", "Hai bạn đi dạo. Một đồ thị cho thấy mỗi bạn cách nhà bao xa theo thời gian. Em đọc được câu chuyện gì?"],
      parts: [["steeper means faster", "steep", "fast", "speed", "nhanh", "tốc độ", "dốc"], ["a flat part means standing still", "flat", "horizontal", "nằm ngang"], ["going down means coming back", "down", "back", "đi xuống", "quay về"], ["lines that cross: they meet", "cross", "meet", "cắt nhau", "gặp nhau"]],
      model: ["A steeper line means a faster walk. A flat part means a rest. When a line goes down, that friend is coming back. Where the two lines cross, they meet: same place, same time.", "Đường dốc hơn nghĩa là đi nhanh hơn. Đoạn nằm ngang là đang nghỉ. Khi đường đi xuống, bạn đó đang quay về. Chỗ hai đường cắt nhau là lúc hai bạn gặp nhau: cùng chỗ, cùng lúc."]
    },
    riddle: {
      q: ["More than 100 years ago, railway planners drew the timetable of a whole day as one picture full of sloping lines. What could they see in it at once?", "Hơn 100 năm trước, người lập lịch chạy tàu đã vẽ giờ tàu cả ngày thành một bức hình đầy đường chéo. Nhìn vào đó họ thấy ngay điều gì?"],
      a: ["Each train is a line on a distance–time graph. A steep line is a fast train, and a flat bit is a stop at a station. Where two lines cross, two trains are at the same place at the same time. On a single track, that must be at a station where they can pass!", "Mỗi chuyến tàu là một đường trên đồ thị quãng đường–thời gian. Đường dốc là tàu nhanh, đoạn nằm ngang là lúc dừng ở ga. Chỗ hai đường cắt nhau là hai tàu ở cùng một nơi, cùng một lúc. Nếu chỉ có một đường ray, chỗ đó phải là ga có chỗ tránh nhau!"]
    },
    teach: {
      says: [
        { t: ["My distance-from-home graph is flat for 10 minutes, so I was standing still.", "Đồ thị quãng đường cách nhà của tớ nằm ngang 10 phút, nên lúc đó tớ đứng yên."] },
        { t: ["My distance-from-home graph goes up, so I was walking up a hill.", "Đồ thị quãng đường cách nhà của tớ đi lên, nên lúc đó tớ đang leo dốc."], bad: true },
        { t: ["If two walkers' lines cross, they are the same distance from home at that time.", "Nếu đường của hai người cắt nhau thì lúc đó họ cách nhà bằng nhau."] }
      ],
      why: {
        q: ["But the line looks exactly like the side of a hill!", "Nhưng đường đó trông y hệt sườn đồi mà!"],
        choices: [
          { t: ["A line that goes up means you walk faster and faster", "Đường đi lên nghĩa là bạn đi càng lúc càng nhanh"], no: ["But my line is straight: 1 km every 15 minutes, all the time. Where do I get faster?", "Nhưng đường của tớ thẳng tắp: lúc nào cũng 15 phút được 1 km. Nhanh lên ở chỗ nào?"] },
          { t: ["The axis shows how far you are from home, not how high. You can walk away on a flat road.", "Trục đó cho biết bạn cách nhà bao xa, không phải bạn ở cao bao nhiêu. Đường bằng phẳng vẫn đi xa nhà được."], ok: true },
          { t: ["A line that goes up means you are walking home", "Đường đi lên nghĩa là bạn đang đi về nhà"], no: ["But home is at 0 km, and the line moves away from 0!", "Nhưng nhà ở mốc 0 km, mà đường này lại rời xa số 0!"] }
        ]
      },
      tell: {
        q: ["So a graph is not a photo of the road! Tell me again: how should I read it?", "Vậy đồ thị không phải ảnh chụp con đường! Giảng lại cho tớ nhé: phải đọc nó thế nào?"],
        start: "Before you look at the line, look at…",
        parts: [["read the axes first", "axes", "axis", "trục"], ["going up means further from home", "further", "away", "xa nhà", "xa hơn"], ["the slope shows the speed", "speed", "fast", "tốc độ", "nhanh"]],
        model: ["First I read the axes: this one is time, that one is distance from home. If the line goes up, I am getting further away. How steep it is shows my speed, not a hill.", "Trước tiên tớ đọc tên các trục: trục này là thời gian, trục kia là khoảng cách tới nhà. Đường đi lên nghĩa là tớ đang đi xa hơn. Nó dốc bao nhiêu là tốc độ của tớ, không phải quả đồi."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/11"] = {
  parts: [
    { sec: "11.1", name: ["functions", "hàm số"], words: ["function", "input", "output", "fixed", "hàm", "cố định", "đầu vào", "đầu ra"], ask: ["Which part stays the same, and which part grows?", "Phần nào giữ nguyên, phần nào thay đổi?"] },
    { sec: "11.2", name: ["plotting graphs", "vẽ đồ thị"], words: ["plot", "table", "coordinate", "points", "bảng", "vẽ", "tọa độ", "các điểm"], ask: ["How would you turn the numbers into a picture?", "Làm sao biến các con số thành một bức hình?"] },
    { sec: "11.3", name: ["gradient and intercept", "độ dốc và giao điểm trục y"], words: ["gradient", "intercept", "steep", "parallel", "hệ số góc", "độ dốc", "dốc hơn", "trục y", "song song"], ask: ["What do the two numbers in y = mx + c do to the line?", "Hai con số trong y = mx + c làm gì với đường thẳng?"] },
    { sec: "11.4", name: ["reading graphs", "đọc đồ thị"], words: ["cross", "meet", "flat", "horizontal", "graph shows", "cắt nhau", "gặp nhau", "nằm ngang", "đồ thị cho thấy", "đọc đồ thị"], ask: ["What does a special place on the line mean in real life?", "Một chỗ đặc biệt trên đường thẳng có ý nghĩa gì ngoài đời?"] }
  ],
  tasks: [
    {
      id: "bikes", icon: "🚲",
      q: ["Bike shop A takes a $10 fee plus $3 an hour. Shop B takes a $4 fee plus $5 an hour. Which shop should your friend choose? Use as much of this unit as you can.", "Tiệm xe đạp A lấy phí $10 và $3 mỗi giờ. Tiệm B lấy phí $4 và $5 mỗi giờ. Bạn em nên chọn tiệm nào? Dùng càng nhiều kiến thức của chương càng tốt."],
      start: "It depends on how long you ride. First I write…",
      model: ["First I write a function for each shop: y = 3x + 10 and y = 5x + 4. Then I make a table and plot both lines. Line B has the bigger gradient, so it is steeper, but it starts lower because its fee is smaller. The lines cross at 3 hours, when both shops cost $19. So if you ride for less than 3 hours, choose B. If you ride longer, choose A.", "Trước tiên tớ viết một hàm số cho mỗi tiệm: y = 3x + 10 và y = 5x + 4. Rồi tớ lập bảng và vẽ hai đường. Đường B có hệ số góc lớn hơn nên dốc hơn, nhưng bắt đầu thấp hơn vì phí nhỏ hơn. Hai đường cắt nhau ở 3 giờ, lúc đó cả hai tiệm đều giá $19. Nếu đi dưới 3 giờ thì chọn B, đi lâu hơn thì chọn A."]
    },
    {
      id: "future", icon: "🔮",
      q: ["A candle is 24 cm tall and gets 3 cm shorter every hour. Can maths see its future? Explain how, and say when the prediction could go wrong.", "Một cây nến cao 24 cm, mỗi giờ ngắn đi 3 cm. Toán học có nhìn được tương lai của nó không? Giải thích cách làm, và nói khi nào dự đoán có thể sai."],
      start: "I can write the height of the candle as…",
      model: ["The function is y = 24 − 3x, because 24 cm is the start and 3 cm goes every hour. If I plot a few points, I get a straight line with gradient −3, so it goes down. It crosses the x-axis at 8, which means the candle is gone after 8 hours. But if the wind makes it burn faster, the line gets steeper. And after 8 hours the function is useless, because a height cannot be negative.", "Hàm số là y = 24 − 3x, vì lúc đầu có 24 cm và mỗi giờ mất 3 cm. Nếu vẽ vài điểm, tớ được một đường thẳng có hệ số góc −3, nên nó đi xuống. Đọc đồ thị, tớ thấy đường gặp trục x tại 8, nghĩa là sau 8 giờ nến cháy hết. Nhưng nếu gió làm nến cháy nhanh hơn thì đường sẽ dốc hơn. Sau 8 giờ hàm số không dùng được nữa, vì chiều cao không thể âm."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Make up your own story with something that grows or shrinks steadily. Ask a question that needs at least two lessons of this unit, then solve it and explain.", "Tự nghĩ ra một câu chuyện có thứ gì đó tăng hoặc giảm đều đặn. Đặt một câu hỏi cần ít nhất hai bài của chương này, rồi giải và giải thích."],
      start: "In my story, something starts at…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
