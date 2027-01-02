// 🏮 The village of Maths 8, unit 1. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/1.1": {
    film: "m8-1-1",
    guess: {
      q: ["One light flashes every 6 seconds, another every 8 seconds. They flash together now. When is the next time?", "Một đèn nháy mỗi 6 giây, đèn kia nháy mỗi 8 giây. Bây giờ chúng cùng nháy. Lần cùng nháy tiếp theo là khi nào?"],
      choices: [
        { t: ["After 14 seconds, because 6 + 8 = 14", "Sau 14 giây, vì 6 + 8 = 14"] },
        { t: ["After 24 seconds", "Sau 24 giây"], ok: true },
        { t: ["After 48 seconds, because 6 × 8 = 48", "Sau 48 giây, vì 6 × 8 = 48"] }
      ],
      after: ["24 is the first number in both the 6 and the 8 times tables: the lowest common multiple. At 48 they flash together again, but that is not the first time.", "24 là số đầu tiên có trong cả bảng nhân 6 và bảng nhân 8: bội chung nhỏ nhất. Ở giây 48 chúng lại cùng nháy, nhưng đó không phải lần đầu."]
    },
    recall: {
      q: ["You have two numbers written as products of primes. How do you get the HCF and the LCM?", "Em có hai số đã viết thành tích các thừa số nguyên tố. Tìm ƯCLN và BCNN thế nào?"],
      parts: [["prime factors", "prime", "nguyên tố"], ["HCF: the ones they share", "share", "common", "both", "chung"], ["smallest powers for the HCF", "smallest", "lowest power", "smaller", "nhỏ nhất", "nhỏ hơn"], ["largest powers for the LCM", "largest", "highest power", "biggest", "lớn nhất", "lớn hơn"]],
      model: ["HCF: take the prime factors they share, with the smallest powers. LCM: take every prime factor, with the largest powers.", "ƯCLN: lấy các thừa số nguyên tố chung, với số mũ nhỏ nhất. BCNN: lấy mọi thừa số nguyên tố, với số mũ lớn nhất."]
    },
    riddle: {
      q: ["Some cicadas stay under the ground and come out only every 13 or 17 years. Why might prime numbers be good for them?", "Có loài ve sầu sống dưới đất, cứ 13 hoặc 17 năm mới chui lên một lần. Vì sao số nguyên tố có thể có lợi cho chúng?"],
      a: ["A prime number has few factors, so they seldom meet enemies with a shorter cycle. With a 4-year enemy, 12-year cicadas would meet it every time, but 13-year cicadas only every 52 years. Scientists think this may be the reason.", "Số nguyên tố có rất ít ước, nên ve ít khi gặp kẻ thù có chu kì ngắn hơn. Với kẻ thù chu kì 4 năm, ve 12 năm lần nào cũng gặp, còn ve 13 năm thì 52 năm mới gặp một lần. Các nhà khoa học cho rằng đây có thể là lí do."]
    },
    teach: {
      says: [
        { t: ["9 is odd, so 9 is a prime number.", "9 là số lẻ nên 9 là số nguyên tố."], bad: true },
        { t: ["2 is the only even prime number.", "2 là số nguyên tố chẵn duy nhất."] },
        { t: ["1 is not a prime number.", "1 không phải là số nguyên tố."] }
      ],
      why: {
        q: ["But 3, 5 and 7 are odd, and they are all prime!", "Nhưng 3, 5, 7 đều lẻ, và đều là số nguyên tố mà!"],
        choices: [
          { t: ["9 is too big to be a prime number", "9 lớn quá nên không là số nguyên tố"], no: ["Too big? But 11 is bigger, and 11 is prime!", "Lớn quá á? Nhưng 11 còn lớn hơn mà vẫn là số nguyên tố!"] },
          { t: ["9 = 3 × 3, so 9 has a factor that is not 1 or 9", "9 = 3 × 3, nên 9 có một ước khác 1 và 9"], ok: true },
          { t: ["Odd numbers are never prime", "Số lẻ không bao giờ là số nguyên tố"], no: ["Never? Then what about 3, 5 and 7?", "Không bao giờ? Thế còn 3, 5 và 7?"] }
        ]
      },
      tell: {
        q: ["Tell me again: how can I check if a number is prime?", "Giảng lại cho tớ nhé: làm sao kiểm tra một số có phải số nguyên tố không?"],
        start: "Being odd is not enough. Look for…",
        parts: [["look at its factors", "factor", "divide", "ước", "chia hết"], ["exactly two: 1 and itself", "itself", "two factors", "only 1", "chính nó", "hai ước"], ["an odd number that is not prime", "odd", "3 × 3", "3 x 3", "lẻ"]],
        model: ["I look for factors. A prime number has only two: 1 and itself. 9 is odd, but 3 goes into it, so it is not prime.", "Tớ đi tìm các ước. Số nguyên tố chỉ có hai ước: 1 và chính nó. 9 là số lẻ nhưng chia hết cho 3, nên không phải số nguyên tố."]
      }
    }
  },
  "8/1.2": {
    film: null,
    guess: {
      q: ["3 × −5 = −15, 2 × −5 = −10, 1 × −5 = −5, 0 × −5 = 0. What comes next: −1 × −5?", "3 × −5 = −15, 2 × −5 = −10, 1 × −5 = −5, 0 × −5 = 0. Tiếp theo, −1 × −5 bằng bao nhiêu?"],
      choices: [
        { t: ["−5", "−5"] },
        { t: ["5", "5"], ok: true },
        { t: ["−6", "−6"] }
      ],
      after: ["Look at the answers: −15, −10, −5, 0. They go up by 5 each time, so the next one is 5. That is why a negative times a negative is positive.", "Nhìn các kết quả: −15, −10, −5, 0. Mỗi lần tăng thêm 5, nên số tiếp theo là 5. Vì thế âm nhân âm ra dương."]
    },
    recall: {
      q: ["Two integers are multiplied or divided. How do you know the sign of the answer?", "Nhân hoặc chia hai số nguyên. Làm sao biết dấu của kết quả?"],
      parts: [["same signs", "same", "cùng dấu"], ["positive answer", "positive", "dương"], ["different signs", "different", "khác dấu", "trái dấu"], ["negative answer", "negative", "âm"]],
      model: ["Same signs: the answer is positive. Different signs: the answer is negative. It is the same rule for multiplying and dividing.", "Hai số cùng dấu: kết quả dương. Hai số khác dấu: kết quả âm. Nhân và chia dùng chung một quy tắc."]
    },
    riddle: {
      q: ["Turn around once: you look back. Turn around twice: where do you look? What has this to do with −1 × −1?", "Quay người một lần: em nhìn ra sau. Quay hai lần: em nhìn đi đâu? Điều này liên quan gì đến −1 × −1?"],
      a: ["To the front again! Multiplying by −1 is like turning round on the number line. Do it twice and you are back where you started, so −1 × −1 = 1.", "Lại nhìn về phía trước! Nhân với −1 giống như quay ngược lại trên trục số. Quay hai lần là về hướng ban đầu, nên −1 × −1 = 1."]
    },
    teach: {
      says: [
        { t: ["−4 × 3 = −12", "−4 × 3 = −12"] },
        { t: ["−4 × −3 = 12", "−4 × −3 = 12"] },
        { t: ["−4 + −3 = 7, because two negatives make a positive.", "−4 + −3 = 7, vì hai số âm thành số dương."], bad: true }
      ],
      why: {
        q: ["But everybody says \"two negatives make a positive\"!", "Nhưng ai cũng nói \"hai âm thành dương\" mà!"],
        choices: [
          { t: ["That is for multiplying and dividing. Here you add: 4 below zero, then 3 more below.", "Câu đó dành cho nhân và chia. Ở đây là cộng: dưới 0 bốn nấc, rồi xuống thêm ba nấc."], ok: true },
          { t: ["It is only true for big numbers", "Câu đó chỉ đúng với số lớn"], no: ["But −4 × −3 = 12, and those are small numbers!", "Nhưng −4 × −3 = 12, toàn số nhỏ mà!"] },
          { t: ["The answer is 1, because 4 − 3 = 1", "Kết quả là 1, vì 4 − 3 = 1"], no: ["I owe 4 and then I owe 3 more. Do I owe only 1?", "Tớ nợ 4 rồi nợ thêm 3. Vậy tớ chỉ nợ 1 thôi à?"] }
        ]
      },
      tell: {
        q: ["Tell me again: when do two negatives make a positive?", "Giảng lại cho tớ nhé: khi nào hai số âm cho kết quả dương?"],
        start: "Only when you multiply or…",
        parts: [["when you multiply or divide", "multipl", "divid", "nhân", "chia"], ["not when you add", "add", "sum", "cộng"], ["adding goes further below zero", "below", "further", "more negative", "-7", "−7", "minus 7", "xuống", "âm hơn"]],
        model: ["Two negatives make a positive only when I multiply or divide them. If I add them, I go further below zero: −4 + −3 = −7.", "Hai số âm chỉ cho kết quả dương khi tớ nhân hoặc chia. Nếu cộng, tớ đi xuống xa hơn dưới số 0: −4 + −3 = −7."]
      }
    }
  },
  "8/1.3": {
    film: "m8-1-3",
    guess: {
      q: ["A square garden has an area of 36 m². You want a square garden with twice the area. How long is its side?", "Một khu vườn vuông rộng 36 m². Em muốn một khu vườn vuông rộng gấp đôi. Cạnh của nó dài bao nhiêu?"],
      choices: [
        { t: ["12 m: twice as long", "12 m: dài gấp đôi"] },
        { t: ["A little more than 8 m", "Hơn 8 m một chút"], ok: true },
        { t: ["9 m, because 36 ÷ 4 = 9", "9 m, vì 36 ÷ 4 = 9"] }
      ],
      after: ["Twice the area is 72 m². The side is the square root of 72. 8 × 8 = 64 and 9 × 9 = 81, so it is between 8 m and 9 m. A 12 m side would give 144 m², four times the area.", "Gấp đôi diện tích là 72 m². Cạnh là căn bậc hai của 72. 8 × 8 = 64 và 9 × 9 = 81, nên cạnh nằm giữa 8 m và 9 m. Cạnh 12 m cho tới 144 m², gấp bốn lần."]
    },
    recall: {
      q: ["How are square roots and cube roots different? Think about how many there are, and about negative numbers.", "Căn bậc hai và căn bậc ba khác nhau thế nào? Nghĩ xem có mấy căn, và với số âm thì sao."],
      parts: [["a positive number has two square roots", "two", "hai căn"], ["one positive, one negative", "positive", "± ", "dương"], ["negative numbers have no square root", "no square root", "have none", "không có căn"], ["every number has one cube root", "one cube root", "một căn bậc ba"]],
      model: ["A positive number has two square roots: one positive and one negative. Negative numbers have no square root. But every number has one cube root, even a negative number.", "Số dương có hai căn bậc hai: một số dương và một số âm. Số âm không có căn bậc hai. Nhưng số nào cũng có đúng một căn bậc ba, kể cả số âm."]
    },
    riddle: {
      q: ["Add the first odd numbers: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. What is special about the answers?", "Cộng các số lẻ đầu tiên: 1, 1 + 3, 1 + 3 + 5, 1 + 3 + 5 + 7. Các kết quả có gì đặc biệt?"],
      a: ["1, 4, 9, 16: they are all square numbers! Draw a square of dots and add an L-shaped border: each border has the next odd number of dots.", "1, 4, 9, 16: toàn là số chính phương! Vẽ một hình vuông bằng các chấm rồi thêm viền chữ L: mỗi viền có đúng số lẻ tiếp theo."]
    },
    teach: {
      says: [
        { t: ["6² = 36 and (−6)² = 36.", "6² = 36 và (−6)² = 36."] },
        { t: ["The cube root of 64 is 4.", "Căn bậc ba của 64 là 4."] },
        { t: ["The square root of 64 is 32, because half of 64 is 32.", "Căn bậc hai của 64 là 32, vì một nửa của 64 là 32."], bad: true }
      ],
      why: {
        q: ["But it is called a SQUARE root, and squaring has a little 2. So I divide by 2!", "Nhưng đó là căn bậc HAI, mà bình phương có số 2 nhỏ. Nên tớ chia cho 2!"],
        choices: [
          { t: ["32 is too even", "32 chẵn quá"], no: ["Too even? 8 is even as well!", "Chẵn quá á? 8 cũng chẵn mà!"] },
          { t: ["You should divide by 4, because a square has 4 sides", "Phải chia cho 4, vì hình vuông có 4 cạnh"], no: ["64 ÷ 4 = 16. Is 16 × 16 equal to 64?", "64 ÷ 4 = 16. Vậy 16 × 16 có bằng 64 không?"] },
          { t: ["Check it: 32 × 32 is more than 1000. You need a number that gives 64 when multiplied by itself.", "Thử lại đi: 32 × 32 hơn 1000. Cần một số nhân với chính nó thì ra 64."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what does a square root ask for?", "Giảng lại cho tớ nhé: tìm căn bậc hai là tìm cái gì?"],
        start: "It does not mean half. It asks: which number…",
        parts: [["a number multiplied by itself", "itself", "squared", "chính nó", "bình phương"], ["it is not half", "half", "divide by 2", "chia đôi", "một nửa", "chia cho 2"], ["an example you can check", "8 × 8", "8 x 8", "8 times 8", "= 64"]],
        model: ["A square root is not half of the number. I ask which number multiplied by itself gives 64. 8 × 8 = 64, so the positive square root is 8.", "Căn bậc hai không phải là một nửa của số đó. Tớ hỏi số nào nhân với chính nó thì ra 64. 8 × 8 = 64, nên căn bậc hai dương là 8."]
      }
    }
  },
  "8/1.4": {
    film: "m8-1-4",
    guess: {
      q: ["Fold a sheet of paper in half again and again. After 10 folds, how many layers are there?", "Gấp đôi một tờ giấy, rồi gấp đôi mãi. Sau 10 lần gấp có bao nhiêu lớp?"],
      choices: [
        { t: ["About 1000", "Khoảng 1000"], ok: true },
        { t: ["20", "20"] },
        { t: ["100", "100"] }
      ],
      after: ["Each fold doubles the layers: 2, 4, 8, 16… After 10 folds that is 2 multiplied by itself 10 times, 1024 layers. In real life the paper gets too thick to fold long before that!", "Mỗi lần gấp, số lớp tăng gấp đôi: 2, 4, 8, 16… Sau 10 lần là tích của 10 số 2, bằng 1024 lớp. Ngoài đời, tờ giấy dày quá nên không gấp nổi đến đó!"]
    },
    recall: {
      q: ["Powers of the same number: what do you do with the indices when you multiply, and when you divide?", "Các lũy thừa cùng cơ số: khi nhân thì làm gì với số mũ, khi chia thì làm gì?"],
      parts: [["same base", "same number", "same base", "cùng cơ số"], ["multiply: add the indices", "add", "cộng"], ["divide: subtract the indices", "subtract", "take away", "trừ"]],
      model: ["If the powers have the same base: to multiply, add the indices. To divide, subtract the indices.", "Nếu các lũy thừa cùng cơ số: khi nhân thì cộng các số mũ, khi chia thì trừ các số mũ."]
    },
    riddle: {
      q: ["An old story: one grain of rice on the first square of a chessboard, two on the second, four on the third, and so on. Could a king pay for all 64 squares?", "Chuyện xưa: ô đầu bàn cờ đặt một hạt gạo, ô thứ hai hai hạt, ô thứ ba bốn hạt, cứ thế. Nhà vua có trả nổi cho cả 64 ô không?"],
      a: ["No! It is 2⁶⁴ − 1 grains, more than 18 billion billion. That is hundreds of times the rice the whole world grows in a year.", "Không! Tổng cộng là 2⁶⁴ − 1 hạt, hơn 18 tỉ tỉ hạt. Số đó gấp hàng trăm lần lượng gạo cả thế giới làm ra trong một năm."]
    },
    teach: {
      says: [
        { t: ["2³ means 2 × 2 × 2.", "2³ nghĩa là 2 × 2 × 2."] },
        { t: ["2³ × 2⁴ = 2¹², because 3 × 4 = 12.", "2³ × 2⁴ = 2¹², vì 3 × 4 = 12."], bad: true },
        { t: ["2¹ = 2", "2¹ = 2"] }
      ],
      why: {
        q: ["There is a × between them, so I multiply the little numbers too!", "Ở giữa có dấu × mà, nên tớ nhân luôn hai số nhỏ!"],
        choices: [
          { t: ["Count the 2s: three of them, then four more. That makes seven.", "Đếm các số 2 đi: có ba số, rồi thêm bốn số nữa. Tất cả là bảy."], ok: true },
          { t: ["The answer is 4⁷, because 2 × 2 = 4", "Kết quả là 4⁷, vì 2 × 2 = 4"], no: ["But I only see 2s in 2 × 2 × 2 × 2 × 2 × 2 × 2. Where are the seven 4s?", "Nhưng trong 2 × 2 × 2 × 2 × 2 × 2 × 2 tớ chỉ thấy số 2. Bảy số 4 ở đâu?"] },
          { t: ["You cannot multiply powers", "Không nhân các lũy thừa với nhau được"], no: ["But 2³ = 8 and 2⁴ = 16. I can multiply 8 by 16!", "Nhưng 2³ = 8 và 2⁴ = 16. Tớ nhân 8 với 16 được mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: why do I add the indices?", "Giảng lại cho tớ nhé: vì sao lại cộng các số mũ?"],
        start: "The index tells you how many…",
        parts: [["the index counts the factors", "how many", "count", "number of", "bao nhiêu", "đếm"], ["add them", "add", "altogether", "total", "cộng", "tất cả"], ["same base only", "same", "cùng"]],
        model: ["The index tells me how many 2s I multiply. Three 2s and four more 2s make seven 2s, so I add: 2³ × 2⁴ = 2⁷. It works only with the same base.", "Số mũ cho tớ biết có bao nhiêu số 2 nhân với nhau. Ba số 2 và bốn số 2 nữa là bảy số 2, nên tớ cộng: 2³ × 2⁴ = 2⁷. Chỉ làm được khi cùng cơ số."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/1"] = {
  parts: [
    { sec: "1.1", name: ["factors and primes", "ước và số nguyên tố"], words: ["factor", "prime", "multiple", "nguyên tố", "ước", "bội", "thừa số"], ask: ["What do you get if you break the number into primes?", "Nếu tách số đó thành các số nguyên tố thì được gì?"] },
    { sec: "1.2", name: ["negative numbers", "số âm"], words: ["negative", "minus", "số âm", "dấu âm", "âm nhân âm", "cùng dấu", "khác dấu"], ask: ["What changes if one of the numbers is negative?", "Nếu có một số âm thì điều gì thay đổi?"] },
    { sec: "1.3", name: ["roots", "căn"], words: ["root", "căn bậc", "√", "∛"], ask: ["Which number was multiplied by itself?", "Số nào đã được nhân với chính nó?"] },
    { sec: "1.4", name: ["powers", "lũy thừa"], words: ["power", "index", "indices", "squared", "cubed", "lũy thừa", "số mũ", "bình phương", "lập phương"], ask: ["How could you write a long multiplication in a short way?", "Viết gọn một phép nhân dài bằng cách nào?"] }
  ],
  tasks: [
    {
      id: "spy", icon: "🕵️",
      q: ["Be a number detective: tell everything you can find out about the number 64. Use as much of this unit as you can, and say how you know.", "Làm thám tử số học: kể mọi điều em tìm ra về số 64. Dùng càng nhiều kiến thức của chương càng tốt, và nói vì sao em biết."],
      start: "First I break 64 into…",
      model: ["First I break 64 into prime factors. I get only 2s, six of them, so 64 is a power of 2. Because six is even, I can share the 2s into two equal groups, so the square root is 8. But a negative number works too, because −8 × −8 = 64. Six also splits into three groups, so the cube root is 4.", "Trước tiên tớ tách 64 thành các thừa số nguyên tố. Chỉ có số 2, tất cả sáu số, nên 64 là một lũy thừa của 2. Vì sáu là số chẵn nên tớ chia được các số 2 thành hai nhóm bằng nhau, căn bậc hai là 8. Nhưng số âm cũng được, vì −8 × −8 = 64. Sáu cũng chia được thành ba nhóm, nên căn bậc ba là 4."]
    },
    {
      id: "sign", icon: "🎭",
      q: ["Why does −8 have a cube root but no square root? Explain it to a friend who has missed the whole unit.", "Vì sao −8 có căn bậc ba mà không có căn bậc hai? Giải thích cho một bạn nghỉ học cả chương."],
      start: "Think about what happens when you multiply a negative number…",
      model: ["If you break 8 into prime factors, you get three 2s, so 8 is 2 cubed. For −8 you need three negative numbers: −2 × −2 is positive, and then times −2 makes it negative again. So the cube root of −8 is −2. A square root needs only two equal numbers. Two negative numbers give a positive answer, and so do two positive ones, so no number squared gives −8.", "Nếu tách 8 thành thừa số nguyên tố, em được ba số 2, nên 8 là 2 lập phương. Với −8 cần ba số âm: −2 × −2 ra dương, rồi nhân −2 lại ra âm. Nên căn bậc ba của −8 là −2. Căn bậc hai chỉ cần hai số bằng nhau. Hai số âm cho kết quả dương, hai số dương cũng vậy, nên không có số nào bình phương lên bằng −8."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Make up your own number puzzle that needs at least two lessons of this unit. Then solve it and explain.", "Tự nghĩ ra một câu đố về số, phải dùng ít nhất hai bài của chương này mới giải được. Rồi giải và giải thích."],
      start: "I am thinking of a number that…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
