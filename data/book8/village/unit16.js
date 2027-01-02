// 🏮 The village of Maths 8, unit 16. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/16.1": {
    film: "m8-16-1",
    guess: {
      q: ["24 paper planes fly 24 different distances. You draw one bar for each distance. Its height is the number of planes that flew exactly that far. What does your diagram look like?", "24 máy bay giấy bay được 24 quãng khác nhau. Em vẽ một cột cho mỗi quãng, chiều cao là số máy bay bay đúng quãng đó. Biểu đồ của em trông thế nào?"],
      choices: [
        { t: ["A hill, with the tallest bar in the middle", "Một ngọn đồi, cột cao nhất ở giữa"] },
        { t: ["24 tiny bars, all the same height", "24 cột bé xíu, cao bằng nhau"], ok: true },
        { t: ["Stairs: the further the plane flew, the taller the bar", "Cầu thang: máy bay bay càng xa, cột càng cao"] }
      ],
      after: ["Every distance happened only once, so every bar has height 1. That picture tells you nothing! If you put the distances into groups first, you can see where most planes landed.", "Quãng nào cũng chỉ có một lần, nên cột nào cũng cao 1. Bức hình đó chẳng cho biết gì! Nếu gom các quãng thành nhóm trước, em sẽ thấy phần lớn máy bay hạ cánh ở đâu."]
    },
    recall: {
      q: ["You have many different measurements, for example times. How do you turn them into a frequency diagram?", "Em có nhiều số đo khác nhau, ví dụ các khoảng thời gian. Làm sao biến chúng thành biểu đồ tần số?"],
      parts: [["classes of equal width", "equal", "same width", "same size", "bằng nhau", "đều nhau", "cùng độ rộng"], ["count each class", "count", "how many", "tally", "đếm"], ["the height is the frequency", "height", " tall", " high", "chiều cao", "cột cao"], ["no gaps for continuous data", " gap", "touch", "sát nhau", "khoảng trống", "khoảng cách"]],
      model: ["I make classes of equal width and count the values in each class. The height of each bar shows that number. Times are continuous data, so there are no gaps between the bars.", "Em chia thành các nhóm rộng bằng nhau rồi đếm số giá trị trong mỗi nhóm. Chiều cao mỗi cột là số đó. Thời gian là dữ liệu liên tục, nên các cột đứng sát nhau."]
    },
    riddle: {
      q: ["Write down the populations of a few hundred towns. Look only at the first digit of each number. Is each digit from 1 to 9 first equally often?", "Viết ra số dân của vài trăm thị trấn. Chỉ nhìn chữ số đầu tiên của mỗi số. Các chữ số từ 1 đến 9 có đứng đầu nhiều như nhau không?"],
      a: ["No! About 30% start with 1, and fewer than 5% start with 9. The bars go down like a slide. A town of 1000 must double to reach 2000, but a town of 9000 needs only a little more to reach 10 000. This is called Benford's law.", "Không! Khoảng 30% bắt đầu bằng 1, và chưa tới 5% bắt đầu bằng 9. Các cột thấp dần như cầu trượt. Thị trấn 1000 dân phải tăng gấp đôi mới tới 2000, còn thị trấn 9000 dân chỉ cần thêm chút ít là tới 10 000. Đây là định luật Benford."]
    },
    teach: {
      says: [
        { t: ["The bars for the jumps touch each other, because lengths are continuous.", "Các cột cho những cú nhảy đứng sát nhau, vì độ dài là dữ liệu liên tục."] },
        { t: ["If I add the heights of all the bars, I get the number of jumps.", "Cộng chiều cao của mọi cột thì được số cú nhảy."] },
        { t: ["The tallest bar is the one from 3 m to 4 m, so the longest jump is in it.", "Cột cao nhất là cột từ 3 m đến 4 m, nên cú nhảy xa nhất nằm ở đó."], bad: true }
      ],
      why: {
        q: ["It is the biggest bar! The biggest bar must have the biggest jump.", "Đó là cột to nhất mà! Cột to nhất phải có cú nhảy xa nhất chứ."],
        choices: [
          { t: ["The height counts jumps, it does not measure metres. For long jumps, look at the last bar on the right.", "Chiều cao là đếm số cú nhảy, không phải đo mét. Muốn tìm cú nhảy xa thì nhìn cột cuối cùng bên phải."], ok: true },
          { t: ["No, the longest jump is in the shortest bar", "Không, cú nhảy xa nhất nằm ở cột thấp nhất"], no: ["My shortest bar is the first one, from 1 m to 2 m. Those are baby jumps!", "Cột thấp nhất của tớ là cột đầu, từ 1 m đến 2 m. Toàn cú nhảy tí hon!"] },
          { t: ["A diagram like this tells you nothing about long jumps", "Biểu đồ kiểu này chẳng cho biết gì về những cú nhảy xa"], no: ["But I can see a bar from 5 m to 6 m. So somebody did jump that far!", "Nhưng tớ thấy có một cột từ 5 m đến 6 m. Tức là có bạn nhảy xa tới đó!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I read the bars, and where are the longest jumps?", "Giảng lại cho tớ nhé: đọc các cột thế nào, và những cú nhảy xa nhất ở đâu?"],
        start: "Look up for one thing and along for another…",
        parts: [["the height is the frequency", "frequency", "count", "how many", "number of", "tần số", "đếm", "bao nhiêu cú"], ["the horizontal axis shows metres", "axis", "metres", "horizontal", "trục", "mét"], ["the last bar has the longest jumps", "last", "right", "cuối", "bên phải"]],
        model: ["The height of a bar tells me how many jumps there are. The horizontal axis tells me how long they are, in metres. So the longest jumps are in the last bar, even if it is a low one.", "Chiều cao của cột cho tớ biết có bao nhiêu cú nhảy. Trục nằm ngang cho biết chúng dài mấy mét. Nên những cú nhảy xa nhất nằm ở cột cuối, dù cột đó thấp."]
      }
    }
  },
  "8/16.2": {
    film: "m8-16-2",
    guess: {
      q: ["You measure the snow on the first day of each month. 1 January: 30 cm. 1 February: 50 cm. You join the two points with a straight line. How deep was the snow on 16 January?", "Em đo tuyết vào ngày đầu mỗi tháng. Ngày 1 tháng 1: 30 cm. Ngày 1 tháng 2: 50 cm. Em nối hai điểm bằng một đoạn thẳng. Ngày 16 tháng 1 tuyết dày bao nhiêu?"],
      choices: [
        { t: ["Exactly 40 cm, the line shows it", "Đúng 40 cm, đoạn thẳng cho thấy thế"] },
        { t: ["Still 30 cm, it changes on 1 February", "Vẫn 30 cm, tới ngày 1 tháng 2 mới đổi"] },
        { t: ["Perhaps 40 cm, but nobody can be sure", "Có lẽ 40 cm, nhưng không ai chắc được"], ok: true }
      ],
      after: ["Only the two points were measured. The line helps you to see the change and to estimate. But perhaps all the new snow fell in one wild night at the end of January!", "Chỉ có hai điểm là được đo thật. Đoạn thẳng giúp em thấy sự thay đổi và ước lượng. Nhưng biết đâu toàn bộ tuyết mới rơi trong một đêm bão tuyết cuối tháng 1!"]
    },
    recall: {
      q: ["You see a time series graph. What do the dots tell you, and what do the lines between them tell you?", "Em nhìn một biểu đồ theo thời gian. Các chấm cho biết gì, và những đoạn nối giữa chúng cho biết gì?"],
      parts: [["the dots are real measurements", "measure", "real", "data", "số đo", "đo thật", "đo được"], ["the lines show the trend", "trend", "going up", "goes up", "rise", "fall", "xu hướng", "tăng", "giảm"], ["steep means a fast change", "steep", "fast", "quick", "dốc", "nhanh"], ["between the dots it is only an estimate", "estimate", "not sure", "not certain", "guess", "ước lượng", "không chắc"]],
      model: ["The dots are real measurements. The lines show the trend: a steep line means a fast change. Between the dots I can only estimate, and the future is even less certain.", "Các chấm là số đo thật. Các đoạn nối cho thấy xu hướng: đoạn dốc là thay đổi nhanh. Ở giữa các chấm em chỉ ước lượng được, còn tương lai thì càng khó chắc."]
    },
    riddle: {
      q: ["Since 1958, scientists on a mountain in Hawaii have measured the carbon dioxide in the air. The graph goes up, but every year it also makes a small dip. What pulls it down each northern summer?", "Từ năm 1958, các nhà khoa học trên một ngọn núi ở Hawaii đo khí carbon dioxide trong không khí. Đồ thị đi lên, nhưng năm nào cũng có một chỗ trũng nhỏ. Cái gì kéo nó xuống vào mỗi mùa hè phương bắc?"],
      a: ["Plants! Most of the land is in the northern half of the Earth. In its summer, billions of leaves take carbon dioxide out of the air. In autumn and winter many leaves rot and give it back. You can see the forests breathe in a graph!", "Cây cối! Phần lớn đất liền nằm ở nửa bắc Trái Đất. Vào mùa hè ở đó, hàng tỉ chiếc lá lấy carbon dioxide từ không khí. Sang thu đông, nhiều lá mục đi và trả nó lại. Nhìn đồ thị là thấy rừng đang thở!"]
    },
    teach: {
      says: [
        { t: ["In the steepest part of a graph, the change is fastest.", "Đoạn dốc nhất của đồ thị là chỗ thay đổi nhanh nhất."] },
        { t: ["My bean was 10 cm, then 16 cm, then 18 cm. The line gets flatter, so the bean is shrinking.", "Cây đậu của tớ cao 10 cm, rồi 16 cm, rồi 18 cm. Đường nối thoải dần, nên cây đang lùn đi."], bad: true },
        { t: ["A graph of the last weeks cannot tell me for sure what comes next week.", "Đồ thị của mấy tuần qua không cho tớ biết chắc tuần sau sẽ thế nào."] }
      ],
      why: {
        q: ["First the line climbs fast, then it drops towards flat. Dropping means less!", "Lúc đầu đường nối leo nhanh, sau đó nó xẹp xuống gần như nằm ngang. Xẹp xuống là ít đi mà!"],
        choices: [
          { t: ["A flat line means that the bean has stopped growing", "Đường nối thoải nghĩa là cây đã ngừng lớn"], no: ["Stopped? I measured 16 cm and then 18 cm. That is 2 cm more!", "Ngừng á? Tớ đo được 16 cm rồi 18 cm. Thêm tận 2 cm cơ mà!"] },
          { t: ["How steep the line is does not matter at all", "Đường nối dốc hay thoải chẳng có ý nghĩa gì"], no: ["Then how can I see at once in which week it grew most?", "Thế làm sao tớ nhìn một cái là biết tuần nào nó lớn nhiều nhất?"] },
          { t: ["18 is more than 16, and the line still goes up. So the bean is growing, only more slowly.", "18 lớn hơn 16, và đường nối vẫn đi lên. Nên cây vẫn đang lớn, chỉ là chậm hơn thôi."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what does a steep line mean, and what does a flatter one mean?", "Giảng lại cho tớ nhé: đường nối dốc nghĩa là gì, còn thoải hơn nghĩa là gì?"],
        start: "First ask: does the line go up or down? Then…",
        parts: [["up means growing", "grow", "increas", "getting taller", "lớn lên", "tăng", "đang lớn"], ["steep means fast", "fast", "quick", "nhanh"], ["flatter means slow", "slow", "chậm"]],
        model: ["If the line goes up, my bean is growing. A steep line means that it grows fast, and a flatter line means that it grows slowly. It shrinks only if the line goes down.", "Nếu đường nối đi lên thì cây đậu đang lớn. Dốc nghĩa là lớn nhanh, thoải hơn nghĩa là lớn chậm. Chỉ khi đường nối đi xuống thì cây mới lùn đi."]
      }
    }
  },
  "8/16.3": {
    film: "m8-16-3",
    guess: {
      q: ["A farmer calls out the masses of 15 pumpkins, all mixed up. You want them in order, quickly, and you want to keep every number. What is a clever way?", "Bác nông dân đọc khối lượng của 15 quả bí ngô, lộn xộn hết cả. Em muốn xếp theo thứ tự thật nhanh mà vẫn giữ được mọi số. Cách nào khôn ngoan?"],
      choices: [
        { t: ["Put them in rows first: the tens, the twenties, the thirties…", "Xếp vào từng hàng trước: hàng mười mấy, hai mươi mấy, ba mươi mấy…"], ok: true },
        { t: ["Look for the smallest of all, then start again from the beginning", "Tìm số nhỏ nhất trong tất cả, rồi lại tìm lại từ đầu"] },
        { t: ["Only write how many pumpkins are in each group", "Chỉ ghi mỗi nhóm có bao nhiêu quả"] }
      ],
      after: ["In rows, you only have to order a few numbers at a time. If you look through the whole list again and again, it takes long. If you only count, the real masses are lost.", "Khi đã chia hàng, mỗi lần em chỉ phải sắp xếp vài số. Dò cả danh sách hết lần này đến lần khác thì rất lâu. Còn nếu chỉ đếm thì mất luôn các khối lượng thật."]
    },
    recall: {
      q: ["How do you build a stem-and-leaf diagram so that everybody can read it?", "Em lập biểu đồ thân–lá thế nào để ai cũng đọc được?"],
      parts: [["the tens are the stem", " tens", "first digit", "hàng chục", "chữ số đầu"], ["the units are the leaves", "units", "last digit", " ones", "hàng đơn vị", "chữ số cuối"], ["leaves in order", "order", "smallest to largest", "thứ tự", "tăng dần", "từ bé đến lớn"], ["a key", " key", "khóa", "khoá", "chú giải"]],
      model: ["The tens digit goes in the stem and the units digit is the leaf. I write the leaves in order, from smallest to largest. Then I add a key, for example 2 | 9 means 29.", "Chữ số hàng chục là thân, chữ số hàng đơn vị là lá. Em viết các lá theo thứ tự từ bé đến lớn. Rồi em thêm khóa, ví dụ 2 | 9 nghĩa là 29."]
    },
    riddle: {
      q: ["The American scientist John Tukey made stem-and-leaf diagrams famous in the 1970s. He also invented a very short word. Today everybody who talks about computers uses it. Which word?", "Nhà khoa học Mỹ John Tukey làm cho biểu đồ thân–lá nổi tiếng vào những năm 1970. Ông cũng nghĩ ra một từ rất ngắn mà ngày nay ai nói về máy tính cũng dùng. Từ nào vậy?"],
      a: ["The word \"bit\"! He made it in the 1940s from \"binary digit\": a 0 or a 1. Eight bits make a byte. So he found a short way to draw numbers, and a short word for the smallest piece of information.", "Từ \"bit\"! Ông ghép nó từ \"binary digit\" vào những năm 1940: một chữ số 0 hoặc 1. Tám bit là một byte. Vậy là ông có cách vẽ số thật gọn, và cả một từ thật gọn cho mẩu thông tin nhỏ nhất."]
    },
    teach: {
      says: [
        { t: ["With the key 3 | 7 means 37, the number 30 is written 3 | 0.", "Với khóa 3 | 7 nghĩa là 37, số 30 được viết là 3 | 0."] },
        { t: ["My pumpkins are 25, 25 and 28 kg. I write 2 | 5 8, because one 5 is enough.", "Bí của tớ nặng 25, 25 và 28 kg. Tớ viết 2 | 5 8, vì một số 5 là đủ rồi."], bad: true },
        { t: ["The row with the most leaves has the most values.", "Hàng có nhiều lá nhất là hàng có nhiều giá trị nhất."] }
      ],
      why: {
        q: ["Writing the same leaf twice is a waste of ink. Everybody can see that there is a 25!", "Viết hai lần cùng một cái lá thì phí mực. Ai cũng thấy là có số 25 rồi mà!"],
        choices: [
          { t: ["Then write a small 2 on it: 2 | 5² 8", "Thế thì viết thêm số 2 nhỏ: 2 | 5² 8"], no: ["5² is 25 already! Then somebody will think that I have a strange leaf called 25.", "5² là 25 luôn rồi! Người ta lại tưởng tớ có chiếc lá kì lạ tên là 25."] },
          { t: ["You have three pumpkins, but your row has only two leaves. One pumpkin is lost!", "Bạn có ba quả bí, mà hàng chỉ có hai lá. Mất toi một quả rồi!"], ok: true },
          { t: ["Add the two leaves: 2 | 10 8", "Cộng hai lá lại: 2 | 10 8"], no: ["A leaf with two digits? Somebody will read 210 kg. What a pumpkin!", "Lá có hai chữ số á? Người ta sẽ đọc thành 210 kg. Bí gì mà khủng thế!"] }
        ]
      },
      tell: {
        q: ["Tell me again: why must I write the same leaf twice?", "Giảng lại cho tớ nhé: vì sao phải viết cùng một cái lá hai lần?"],
        start: "Each leaf stands for…",
        parts: [["one leaf for one value", "one value", "one pumpkin", "each value", "every value", "each pumpkin", "every pumpkin", "một giá trị", "một quả", "mỗi giá trị", "mỗi quả"], ["so I can count them", "count", "how many", "number of", "đếm", "bao nhiêu"], ["and find the mode or the median", "mode", "median", "most often", "mốt", "trung vị"]],
        model: ["Each leaf stands for one pumpkin. If I leave one out, I count too few pumpkins, and I cannot find the mode or the right median.", "Mỗi lá là một quả bí. Nếu bỏ bớt một lá, tớ đếm thiếu bí, và tớ không tìm được mốt hay trung vị đúng."]
      }
    }
  },
  "8/16.4": {
    film: "m8-16-4",
    guess: {
      q: ["Two ice cream stands show pie charts. Strawberry is one half of stand A's circle and only one third of stand B's circle. Who sold more strawberry ice creams?", "Hai quầy kem treo biểu đồ tròn. Kem dâu chiếm một nửa hình tròn của quầy A, nhưng chỉ một phần ba hình tròn của quầy B. Quầy nào bán được nhiều kem dâu hơn?"],
      choices: [
        { t: ["Stand A, because a half is more than a third", "Quầy A, vì một nửa lớn hơn một phần ba"] },
        { t: ["We cannot tell yet", "Chưa thể biết được"], ok: true },
        { t: ["Stand B, because 3 is more than 2", "Quầy B, vì 3 lớn hơn 2"] }
      ],
      after: ["A pie chart shows only the share. If A sold 10 ice creams, half is 5. If B sold 90, a third is 30! You must ask how many each stand sold altogether.", "Biểu đồ tròn chỉ cho biết phần chia. Nếu A bán 10 cây kem thì một nửa là 5. Nếu B bán 90 cây thì một phần ba là 30! Em phải hỏi mỗi quầy bán tất cả bao nhiêu cây."]
    },
    recall: {
      q: ["How do you work out how big a sector must be? And how do you get back from a sector to a number of people?", "Làm sao tính được hình quạt phải rộng bao nhiêu? Và từ hình quạt tìm lại số người thế nào?"],
      parts: [["a fraction of the whole", "fraction", "proportion", "share", "phân số", "tỉ lệ", "chia cho"], ["the circle is 360°", "360", "full turn", "cả vòng"], ["you need the total", "total", "altogether", "tổng", "tất cả"]],
      model: ["I write the frequency as a fraction of the total and multiply it by 360°. To go back, I take the angle as a fraction of 360° and multiply it by the total number of people.", "Em viết tần số thành phân số của tổng rồi nhân với 360°. Muốn đi ngược lại, em lấy góc chia cho 360° rồi nhân với tổng số người."]
    },
    riddle: {
      q: ["Draw the dry air around you as a pie chart. We need oxygen to live. Is the oxygen sector bigger than half of the circle?", "Hãy vẽ không khí khô quanh em thành biểu đồ tròn. Chúng ta cần oxygen để sống. Hình quạt oxygen có lớn hơn nửa hình tròn không?"],
      a: ["Not at all! Oxygen is only about 21%, a sector of about 76°, less than a quarter. Most of the circle is nitrogen: about 78%, or 281°. We breathe it in and breathe it out again. All the other gases share a very thin slice of about 1%.", "Còn lâu! Oxygen chỉ khoảng 21%, hình quạt chừng 76°, chưa tới một phần tư. Phần lớn hình tròn là nitrogen: khoảng 78%, tức 281°. Ta hít nó vào rồi lại thở nó ra. Mọi khí còn lại chia nhau một lát rất mỏng, khoảng 1%."]
    },
    teach: {
      says: [
        { t: ["15% of my class walk to school, so that sector is 15°.", "15% lớp tớ đi bộ đến trường, nên hình quạt đó là 15°."], bad: true },
        { t: ["If half of the class like mangoes, that sector is 180°.", "Nếu một nửa lớp thích xoài thì hình quạt đó là 180°."] },
        { t: ["If the circle is drawn bigger, the angles stay the same.", "Vẽ hình tròn to hơn thì các góc vẫn như cũ."] }
      ],
      why: {
        q: ["Percent or degrees, both numbers just say how big the slice is!", "Phần trăm hay độ thì cũng đều nói lát bánh to bao nhiêu thôi mà!"],
        choices: [
          { t: ["Then double it to be safe: 30°", "Thế thì nhân đôi cho chắc: 30°"], no: ["Then the whole class, 100%, is only 200°. Who ate the rest of the pie?", "Thế thì cả lớp, 100%, chỉ là 200°. Ai ăn mất phần bánh còn lại?"] },
          { t: ["15° is right if the circle is small", "Nếu hình tròn nhỏ thì 15° là đúng"], no: ["A small circle has 360° too, just like a big one!", "Hình tròn nhỏ cũng có 360°, y như hình tròn to thôi!"] },
          { t: ["The whole class is 100%, but the whole circle is 360°. 15% of 360° is 54°.", "Cả lớp là 100%, nhưng cả hình tròn là 360°. 15% của 360° là 54°."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: how do I turn a percentage into an angle?", "Giảng lại cho tớ nhé: làm sao đổi phần trăm thành góc?"],
        start: "A whole circle has…",
        parts: [["the circle has 360°", "360", "full turn", "cả vòng"], ["take that percentage of it", "% of", "percentage of", "part of", "multipl", "% của", "phần trăm của", "nhân"], ["check that all angles fill the circle", "check", "add up", "sum", "kiểm tra", "cộng lại", "tổng"]],
        model: ["A whole circle has 360°, not 100°. So I work out 15% of 360°, and that is 54°. At the end I check that all my angles add up to 360°.", "Cả hình tròn có 360°, không phải 100°. Nên tớ tính 15% của 360°, được 54°. Cuối cùng tớ kiểm tra xem mọi góc cộng lại có đúng 360° không."]
      }
    }
  },
  "8/16.5": {
    film: null,
    guess: {
      q: ["A farm sold twice as much milk as last year. Its poster shows a small milk carton for last year, and for this year one twice as tall and twice as wide. What do your eyes tell you?", "Trang trại bán được gấp đôi lượng sữa năm ngoái. Tấm áp phích vẽ một hộp sữa nhỏ cho năm ngoái, và năm nay là hộp cao gấp đôi, rộng gấp đôi. Mắt em thấy thế nào?"],
      choices: [
        { t: ["This year looks like twice as much", "Năm nay trông gấp đôi"] },
        { t: ["This year looks like 3 times as much", "Năm nay trông gấp 3"] },
        { t: ["This year looks like 4 times as much", "Năm nay trông gấp 4"], ok: true }
      ],
      after: ["Four small cartons fit into the big picture: two across and two up. So the poster makes the farm look better than it is. In a fair diagram, only the height of the bars changes.", "Bức hình lớn chứa vừa bốn hộp nhỏ: hai hàng ngang, hai hàng dọc. Nên tấm áp phích làm trang trại trông oai hơn sự thật. Trong biểu đồ công bằng, chỉ chiều cao của cột thay đổi."]
    },
    recall: {
      q: ["Which diagram would you choose for: a change over months, the parts of a whole, the age and height of many trees, a short list of exact marks?", "Em chọn biểu đồ nào cho: sự thay đổi qua các tháng, các phần của một tổng thể, tuổi và chiều cao của nhiều cái cây, một danh sách ngắn các điểm số chính xác?"],
      parts: [["change: a time series graph", "time series", "line graph", "biểu đồ đoạn thẳng", "đồ thị đường", "theo thời gian"], ["parts: a pie chart", "pie", "biểu đồ tròn"], ["two measurements: a scatter graph", "scatter", "phân tán"], ["exact values: a stem-and-leaf diagram", "stem", "thân"]],
      model: ["For a change over months I choose a time series graph, and for the parts of a whole a pie chart. Age and height together need a scatter graph. A stem-and-leaf diagram keeps exact marks.", "Thay đổi qua các tháng thì em chọn biểu đồ theo thời gian, còn các phần của tổng thể thì chọn biểu đồ tròn. Tuổi đi cùng chiều cao thì cần đồ thị phân tán. Biểu đồ thân–lá giữ được điểm chính xác."]
    },
    riddle: {
      q: ["A scatter graph looks like a dinosaur. Another one looks like a star. Can both have the same mean across and the same mean up?", "Một đồ thị phân tán trông như con khủng long. Một đồ thị khác trông như ngôi sao. Trung bình theo chiều ngang và theo chiều dọc của chúng có thể giống nhau không?"],
      a: ["Yes! Researchers made a whole family like this in 2017: a dinosaur, a star, a circle and more. Their means are the same to 2 decimal places. So never trust only the numbers: draw your data too, there may be a dinosaur in it!", "Có! Năm 2017, các nhà nghiên cứu đã tạo ra cả một gia đình như vậy: khủng long, ngôi sao, hình tròn và nhiều hình khác. Trung bình của chúng giống nhau tới 2 chữ số thập phân. Nên đừng chỉ tin con số: hãy vẽ dữ liệu ra, biết đâu có khủng long trong đó!"]
    },
    teach: {
      says: [
        { t: ["A Venn diagram can show who plays chess, who swims, and who does both.", "Biểu đồ Venn cho thấy ai chơi cờ, ai đi bơi, và ai làm cả hai."] },
        { t: ["A stem-and-leaf diagram is not practical for 5000 numbers.", "Biểu đồ thân–lá không tiện dùng cho 5000 số."] },
        { t: ["I weigh my puppy every week. A pie chart is best: one sector for each week.", "Tuần nào tớ cũng cân chú cún. Vẽ biểu đồ tròn là hay nhất: mỗi tuần một hình quạt."], bad: true }
      ],
      why: {
        q: ["Why not? Every week gets its own colour, and it looks so pretty!", "Sao lại không? Mỗi tuần một màu riêng, trông xinh ơi là xinh!"],
        choices: [
          { t: ["The weeks are not parts of one big puppy! A line shows better how it grows from week to week.", "Các tuần đâu phải là những phần của một chú cún to! Một đường nối cho thấy rõ hơn nó lớn lên từng tuần."], ok: true },
          { t: ["A pie chart can have only 6 sectors", "Biểu đồ tròn chỉ có được 6 hình quạt"], no: ["Who says so? I have 12 coloured pencils and a very sharp eye!", "Ai bảo thế? Tớ có 12 cây bút màu và cặp mắt rất tinh!"] },
          { t: ["Use a Venn diagram: the weeks on the left, the kilograms on the right", "Dùng biểu đồ Venn: bên trái là tuần, bên phải là ki-lô-gam"], no: ["And what goes in the middle? Something that is a week AND a kilogram?", "Thế ở giữa ghi gì? Một thứ vừa là tuần VỪA là ki-lô-gam à?"] }
        ]
      },
      tell: {
        q: ["Tell me again: when is a pie chart good, and what do I need for my puppy?", "Giảng lại cho tớ nhé: khi nào nên dùng biểu đồ tròn, còn chú cún của tớ thì cần gì?"],
        start: "First ask what you want to show. Sectors are good for…",
        parts: [["a pie chart shows parts of a whole", "whole", "proportion", "part", "tổng thể", "tỉ lệ", "các phần"], ["my puppy changes over time", "change", "over time", "grow", "thay đổi", "lớn lên", "thời gian trôi"], ["so I draw a line: a time series graph", "line", "time series", "đường", "đoạn thẳng", "biểu đồ theo thời gian"]],
        model: ["A pie chart is good for the parts of one whole. But my puppy changes from week to week, so I need a time series graph: points joined by a line that shows how it grows.", "Biểu đồ tròn hợp với các phần của một tổng thể. Nhưng chú cún của tớ thay đổi từng tuần, nên tớ cần biểu đồ theo thời gian: các điểm nối bằng đoạn thẳng cho thấy nó lớn lên."]
      }
    }
  },
  "8/16.6": {
    film: "datastats",
    guess: {
      q: ["Nine children have 2 sweets each. Then a tenth child comes in with 102 sweets! What is the mean number of sweets now?", "Chín bạn nhỏ, mỗi bạn có 2 cái kẹo. Rồi bạn thứ mười bước vào với 102 cái kẹo! Bây giờ số kẹo trung bình là bao nhiêu?"],
      choices: [
        { t: ["2, because almost everybody has 2", "2, vì hầu như ai cũng có 2"] },
        { t: ["52, in the middle between 2 and 102", "52, ở chính giữa 2 và 102"] },
        { t: ["12", "12"], ok: true }
      ],
      after: ["Put all the sweets together: 9 × 2 + 102 = 120. Share them between 10 children: 12 each. But nobody has 12! One big number pulls the mean up. The median is still 2.", "Gom hết kẹo lại: 9 × 2 + 102 = 120. Chia đều cho 10 bạn: mỗi bạn 12. Nhưng chẳng ai có 12 cái cả! Một số quá lớn đã kéo trung bình lên. Trung vị thì vẫn là 2."]
    },
    recall: {
      q: ["You want to compare two teams in a fair way. Which numbers do you work out, and what does each one tell you?", "Em muốn so sánh hai đội cho công bằng. Em tính những số nào, và mỗi số cho em biết điều gì?"],
      parts: [["an average: mean or median", "median", "average", "the mean", "trung vị", "trung bình"], ["the range", " range", "khoảng biến thiên"], ["how steady they are", "consistent", "steady", "spread", "close together", "đều hơn", "ổn định", "đều đặn"], ["one extreme value pulls the mean", "extreme", "very big", "very large", "very high", "outlier", "quá lớn", "rất lớn", "ngoại lai"]],
      model: ["I compare an average to see who is better in general, and the range to see who is more consistent. If there is a very big or very small value, I choose the median, because the mean is pulled away.", "Em so sánh số trung bình để biết đội nào nhìn chung tốt hơn, và khoảng biến thiên để biết đội nào đều hơn. Nếu có giá trị quá lớn hoặc quá nhỏ thì em chọn trung vị, vì trung bình bị kéo lệch."]
    },
    riddle: {
      q: ["In 1906, nearly 800 people at a fair in England guessed how much meat an ox would give. Many were far away from the truth. How good was the middle guess, the median?", "Năm 1906, tại một hội chợ ở Anh, gần 800 người đoán xem một con bò cho bao nhiêu thịt. Nhiều người đoán sai rất xa. Con số đoán ở chính giữa, tức là trung vị, đúng tới mức nào?"],
      a: ["Amazingly good: it was less than 1% away from the truth! Some guessed too much, others too little, and the mistakes balanced out. People call this \"the wisdom of the crowd\". Try it in your class with a jar of beans.", "Giỏi đến kinh ngạc: nó lệch chưa tới 1% so với sự thật! Người đoán dư, người đoán thiếu, và các sai lầm bù cho nhau. Người ta gọi đó là \"trí tuệ đám đông\". Thử ở lớp em với một lọ đậu xem!"]
    },
    teach: {
      says: [
        { t: ["The mean of 4, 4 and 10 is 6, and nobody has to have a 6.", "Trung bình của 4, 4 và 10 là 6, và không nhất thiết phải có ai được 6."] },
        { t: ["An's scores: 6, 6, 7, 7. Bo's scores: 2, 5, 9, 10. Bo is more consistent, because Bo's range is bigger.", "Điểm của An: 6, 6, 7, 7. Điểm của Bo: 2, 5, 9, 10. Bo đều hơn, vì khoảng biến thiên của Bo lớn hơn."], bad: true },
        { t: ["To find the median, I must put the numbers in order first.", "Muốn tìm trung vị, trước hết tớ phải xếp các số theo thứ tự."] }
      ],
      why: {
        q: ["But Bo's range is 8 and An's is only 1. 8 beats 1!", "Nhưng khoảng biến thiên của Bo là 8, của An chỉ có 1. 8 thắng 1 chứ!"],
        choices: [
          { t: ["An is more consistent because An has the higher mean", "An đều hơn vì trung bình của An cao hơn"], no: ["I have worked it out: both means are 6.5!", "Tớ tính rồi: cả hai đều có trung bình 6.5 mà!"] },
          { t: ["The range is no score. It is the distance from the lowest to the highest, so small means steady.", "Khoảng biến thiên đâu phải điểm số. Nó là khoảng cách từ thấp nhất đến cao nhất, nên nhỏ mới là đều."], ok: true },
          { t: ["Nobody can say anything with only four scores", "Chỉ có bốn điểm số thì chẳng ai nói được gì"], no: ["But look: An hardly moves, and Bo jumps about like a frog!", "Nhưng nhìn xem: An gần như đứng yên, còn Bo nhảy lung tung như ếch!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what does the range tell me, and what does it not tell me?", "Giảng lại cho tớ nhé: khoảng biến thiên cho biết gì, và không cho biết gì?"],
        start: "It is not a score. Take the highest and…",
        parts: [["highest minus lowest", "minus", "subtract", "take away", "difference", "trừ", "hiệu"], ["a small range means consistent", "consistent", "steady", "close together", "ổn định", "là đều", "đều đặn", "gần nhau"], ["for who is better, use an average", "average", "median", "the mean", "trung bình", "trung vị"]],
        model: ["The range is the highest score minus the lowest. If it is small, the scores are consistent. It does not tell me who is better: for that I compare the mean or the median.", "Khoảng biến thiên là điểm cao nhất trừ điểm thấp nhất. Nếu nó nhỏ thì điểm số ổn định. Nó không cho biết ai giỏi hơn: muốn biết thì tớ so trung bình hoặc trung vị."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/16"] = {
  parts: [
    { sec: "16.1", name: ["frequency diagrams", "biểu đồ tần số"], words: ["frequency", "tần số"], ask: ["You have many different measurements. How can you see where most of them are?", "Em có rất nhiều số đo khác nhau. Làm sao thấy phần lớn nằm ở đâu?"] },
    { sec: "16.2", name: ["time series graphs", "biểu đồ theo thời gian"], words: ["time series", "trend", "over time", "biểu đồ theo thời gian", "biểu đồ đoạn thẳng", "xu hướng"], ask: ["Is it the same every day, or does it change?", "Ngày nào cũng thế, hay nó thay đổi?"] },
    { sec: "16.3", name: ["stem-and-leaf diagrams", "biểu đồ thân–lá"], words: ["stem", "leaf", "biểu đồ thân", "thân–lá", "thân và lá"], ask: ["How can you order the numbers and still keep each one?", "Làm sao xếp thứ tự các số mà vẫn giữ được từng số?"] },
    { sec: "16.4", name: ["pie charts", "biểu đồ tròn"], words: ["pie chart", "sector", "biểu đồ tròn", "hình quạt"], ask: ["What share of the whole group is it?", "Nó chiếm bao nhiêu phần của cả nhóm?"] },
    { sec: "16.5", name: ["choosing a diagram", "chọn biểu đồ"], words: ["right diagram", "best diagram", "choose", "misleading", "scatter", "bar chart", "venn", "chọn biểu đồ", "gây hiểu lầm", "phân tán", "biểu đồ cột"], ask: ["Does this picture show the truth, and does it fit the question?", "Bức hình này có nói đúng sự thật không, và có hợp với câu hỏi không?"] },
    { sec: "16.6", name: ["averages and range", "trung bình, trung vị, khoảng biến thiên"], words: ["median", " range", "the mean ", "average", "trung bình", "trung vị", "khoảng biến thiên"], ask: ["Which single number could stand for the whole group?", "Con số nào có thể đại diện cho cả nhóm?"] }
  ],
  tasks: [
    {
      id: "sleep", icon: "😴",
      q: ["Does your class sleep enough? Plan the whole investigation: what you ask, what you draw, what you work out, and how you tell the others. Use as much of this unit as you can.", "Lớp em có ngủ đủ không? Lên kế hoạch cho cả cuộc điều tra: hỏi gì, vẽ gì, tính gì, và kể lại cho mọi người thế nào. Dùng càng nhiều kiến thức của chương càng tốt."],
      start: "First I ask everybody how long…",
      model: ["First I ask everybody how long they slept. The times are all different, so I group them and draw a frequency diagram. If I want to keep every exact number, I use a stem-and-leaf diagram. For one week I write down my own sleep and draw a time series graph. A pie chart shows what part of the class sleeps enough. I choose the diagram that fits each question, because a wrong one hides the answer. When I compare two classes, I use the median and the range.", "Trước tiên tớ hỏi mọi người ngủ bao lâu. Các khoảng thời gian đều khác nhau, nên tớ gom nhóm và vẽ biểu đồ tần số. Nếu muốn giữ mọi số chính xác thì tớ dùng biểu đồ thân–lá. Trong một tuần, tớ ghi lại giấc ngủ của mình rồi vẽ biểu đồ theo thời gian. Biểu đồ tròn cho thấy phần nào của lớp ngủ đủ. Tớ chọn biểu đồ hợp với từng câu hỏi, vì chọn sai thì câu trả lời bị giấu mất. Khi so sánh hai lớp, tớ dùng trung vị và khoảng biến thiên."]
    },
    {
      id: "advert", icon: "🍦",
      q: ["A poster says: \"Everybody loves our ice cream! Sales are flying up, and the average mark is 9 out of 10.\" It is full of colourful diagrams. How would you find out if it is true?", "Một tấm áp phích viết: \"Ai cũng mê kem của chúng tôi! Doanh số tăng vùn vụt, điểm trung bình là 9 trên 10.\" Trên đó đầy biểu đồ sặc sỡ. Làm sao em biết được có đúng không?"],
      start: "I do not believe it yet, because…",
      model: ["I look at the bar chart first: if the axis does not start at 0, it is misleading. Then I ask for the time series graph of the whole year, because ice cream always sells better when summer comes. The pie chart shows only a share, so I ask how many people answered. A stem-and-leaf diagram of their ages tells me if they asked only small children. The average can hide bad marks, so I want to see the median, the range and a frequency diagram of all the marks.", "Trước tiên tớ xem biểu đồ cột: nếu trục không bắt đầu từ 0 thì nó gây hiểu lầm. Rồi tớ hỏi biểu đồ theo thời gian của cả năm, vì cứ đến hè là kem bán chạy hơn. Biểu đồ tròn chỉ cho biết phần chia, nên tớ hỏi có bao nhiêu người trả lời. Biểu đồ thân–lá về tuổi của họ cho tớ biết có phải họ chỉ hỏi trẻ nhỏ không. Điểm trung bình có thể giấu những điểm xấu, nên tớ muốn xem trung vị, khoảng biến thiên và biểu đồ tần số của mọi điểm."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Choose something in your own life that you can count or measure. Show it with at least two different diagrams and explain what each one shows better than the other.", "Chọn một điều trong cuộc sống của em mà em đếm hoặc đo được. Thể hiện nó bằng ít nhất hai loại biểu đồ khác nhau, và giải thích mỗi loại cho thấy rõ điều gì hơn loại kia."],
      start: "I want to find out…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
