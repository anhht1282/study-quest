// 🏮 The village of Maths 8, unit 7. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/7.1": {
    film: "m8-7-1",
    guess: {
      q: ["Three friends share a long candy stick. They cut it into 10 equal pieces and share them. They cut what is left into 10 again and share, and so on. When is nothing left?", "Ba bạn chia nhau một thanh kẹo dài. Các bạn cắt thành 10 miếng bằng nhau rồi chia. Còn thừa thì lại cắt thành 10 rồi chia tiếp, cứ thế. Khi nào thì hết sạch?"],
      choices: [
        { t: ["After two or three rounds", "Sau hai hoặc ba lượt"] },
        { t: ["Never: one tiny piece is always left", "Không bao giờ: luôn thừa một miếng tí xíu"], ok: true },
        { t: ["After 10 rounds, because there are 10 pieces", "Sau 10 lượt, vì có 10 miếng"] }
      ],
      after: ["10 pieces for 3 friends: 3 each and 1 left. Cut that one into 10: again 3 each and 1 left. It is the same every time. That is why 1 ÷ 3 = 0.333… with 3s that never end.", "10 miếng cho 3 bạn: mỗi bạn 3, thừa 1. Cắt miếng thừa thành 10: lại mỗi bạn 3, thừa 1. Lần nào cũng y như vậy. Vì thế 1 ÷ 3 = 0.333… với những số 3 không bao giờ hết."]
    },
    recall: {
      q: ["How do you change a fraction into a decimal, and what two things can happen?", "Đổi một phân số ra số thập phân thế nào, và có thể xảy ra hai chuyện gì?"],
      parts: [["divide the top by the bottom", "divid", "÷", "chia"], ["it stops: terminating", "terminating", "stop", "ends", "hữu hạn", "dừng"], ["it repeats: recurring", "recurring", "repeat", "lặp", "tuần hoàn"], ["only 2s and 5s in the denominator", "2 and 5", "2s and 5s", "2 or 5", "2 và 5", "2 hoặc 5"]],
      model: ["I divide the top by the bottom. If the division stops, the decimal is terminating. If some digits repeat forever, it is recurring. In its simplest form, a fraction stops only when the prime factors of the bottom are just 2 and 5.", "Em lấy tử chia cho mẫu. Nếu phép chia dừng lại thì được số thập phân hữu hạn. Nếu có chữ số lặp lại mãi thì đó là số tuần hoàn. Phân số tối giản chỉ dừng khi mẫu không có thừa số nguyên tố nào ngoài 2 và 5."]
    },
    riddle: {
      q: ["Multiply 142857 by 2, then by 3, 4, 5 and 6. Look at the digits. What do you see? And what a surprise when you multiply it by 7!", "Nhân 142857 với 2, rồi với 3, 4, 5 và 6. Nhìn kĩ các chữ số. Em thấy gì? Rồi nhân với 7 xem, bất ngờ lắm đấy!"],
      a: ["285714, 428571, 571428, 714285, 857142: always the same six digits, going round in a circle! They are the repeating digits of 1/7 = 0.142857142857… The decimals of 2/7, 3/7 and so on have the same circle and only start in another place. And 142857 × 7 = 999999.", "285714, 428571, 571428, 714285, 857142: vẫn sáu chữ số ấy, chạy vòng tròn! Đó là phần lặp của 1/7 = 0.142857142857… Khi đổi 2/7, 3/7… ra số thập phân, ta gặp đúng vòng tròn đó, chỉ bắt đầu ở chỗ khác. Còn 142857 × 7 = 999999."]
    },
    teach: {
      says: [
        { t: ["1/3 is exactly 0.33.", "1/3 đúng bằng 0.33."], bad: true },
        { t: ["13/25 is a terminating decimal.", "13/25 là số thập phân hữu hạn."] },
        { t: ["5/12 is a recurring decimal.", "5/12 là số thập phân tuần hoàn."] }
      ],
      why: {
        q: ["But the rest is so tiny. Nobody can even see it!", "Nhưng phần còn thiếu bé xíu, có ai nhìn thấy đâu!"],
        choices: [
          { t: ["You must round up: 1/3 = 0.34", "Phải làm tròn lên: 1/3 = 0.34"], no: ["Then three thirds make 3 × 0.34 = 1.02. More than the whole cake?", "Vậy ba phần ba là 3 × 0.34 = 1.02. Nhiều hơn cả cái bánh à?"] },
          { t: ["1/3 cannot be a decimal at all", "1/3 không thể viết thành số thập phân"], no: ["But I divided 1 by 3 and I got a zero, a point and lots of 3s. What is that, then?", "Nhưng tớ lấy 1 chia 3 thì ra số 0, dấu chấm rồi một dãy số 3. Thế đó là gì?"] },
          { t: ["Three thirds make 1. But 3 × 0.33 = 0.99, so something is missing.", "Ba phần ba là 1. Nhưng 3 × 0.33 = 0.99, nên vẫn thiếu một chút."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what is wrong with 0.33, and how do I write 1/3 correctly?", "Giảng lại cho tớ nhé: 0.33 sai ở đâu, và viết 1/3 thế nào mới đúng?"],
        start: "0.33 is close, but…",
        parts: [["0.33 is a little too small", "too small", "less than", "missing", "only about", "0.99", "nhỏ hơn", "thiếu", "gần đúng"], ["the 3s never end", "forever", "never end", "never stop", "go on", "mãi", "không dừng", "vô hạn"], ["show it with a dot or brackets", " dot", "bracket", "dấu chấm trên", "ngoặc"]],
        model: ["0.33 is a little less than 1/3, because 3 × 0.33 = 0.99. In 1/3 the 3s go on forever. I write 0.3 with a dot over the 3, or 0.(3) with brackets.", "0.33 nhỏ hơn 1/3 một chút, vì 3 × 0.33 = 0.99. Trong 1/3, số 3 kéo dài mãi. Tớ viết 0.3 có dấu chấm trên đầu số 3, hoặc 0.(3) có dấu ngoặc."]
      }
    }
  },
  "8/7.2": {
    film: null,
    guess: {
      q: ["Two cakes of the same size. One is cut into 8 equal slices and you get 7. The other is cut into 12 equal slices and you get 11. Which time do you get more cake?", "Hai cái bánh to bằng nhau. Một cái cắt thành 8 miếng bằng nhau, em được 7 miếng. Cái kia cắt thành 12 miếng bằng nhau, em được 11 miếng. Lần nào em được nhiều bánh hơn?"],
      choices: [
        { t: ["The same: only one slice is missing each time", "Như nhau: lần nào cũng chỉ thiếu một miếng"] },
        { t: ["7 of the 8 slices, because they are bigger", "7 trong 8 miếng, vì miếng to hơn"] },
        { t: ["11 of the 12 slices", "11 trong 12 miếng"], ok: true }
      ],
      after: ["One slice is missing each time, but 1/12 of a cake is smaller than 1/8. Less is missing, so 11/12 is more. Decimals agree: 11/12 = 0.91666… and 7/8 = 0.875.", "Lần nào cũng thiếu một miếng, nhưng 1/12 cái bánh nhỏ hơn 1/8. Thiếu ít hơn nghĩa là được nhiều hơn, nên 11/12 lớn hơn. Số thập phân cũng nói vậy: 11/12 = 0.91666… còn 7/8 = 0.875."]
    },
    recall: {
      q: ["How can you put fractions in order, and what is different with negative ones?", "Làm sao sắp xếp các phân số theo thứ tự, và với phân số âm thì có gì khác?"],
      parts: [["same denominator", "denominator", "mẫu"], ["or decimals", "decimal", "thập phân"], ["whole-number parts first", "whole", "mixed", "phần nguyên", "hỗn số"], ["negative: the order turns round", "revers", "turn", "swap", "opposite", "closer to zero", "ngược", "đảo"]],
      model: ["I write them with the same denominator, or change them all to decimals. With mixed numbers I look at the whole-number parts first. For negative fractions the order is reversed: the one that looks bigger is really smaller.", "Em quy đồng mẫu số, hoặc đổi tất cả ra số thập phân. Với hỗn số, em so phần nguyên trước. Với phân số âm thì thứ tự đảo ngược: số trông lớn hơn thật ra lại nhỏ hơn."]
    },
    riddle: {
      q: ["In the 1980s an American restaurant sold a burger with 1/3 of a pound of meat. It cost the same as the famous burger with 1/4 of a pound. But few people bought it. Why?", "Những năm 1980, một nhà hàng ở Mỹ bán bánh burger có 1/3 pound thịt, bằng giá với loại nổi tiếng chỉ có 1/4 pound. Vậy mà ít người mua. Vì sao?"],
      a: ["Many people thought 1/3 was less than 1/4, because 3 is less than 4! They believed they were paying the same for less meat. That is how the owner told the story later. Remember: share something between 3 people and you get more than with 4.", "Nhiều người tưởng 1/3 ít hơn 1/4, vì 3 nhỏ hơn 4! Họ nghĩ mình trả cùng số tiền mà được ít thịt hơn. Chủ nhà hàng sau này kể lại như vậy. Nhớ nhé: chia cho 3 người thì mỗi người được nhiều hơn chia cho 4 người."]
    },
    teach: {
      says: [
        { t: ["5/9 is bigger than 5/11.", "5/9 lớn hơn 5/11."] },
        { t: ["−3/4 is bigger than −1/2.", "−3/4 lớn hơn −1/2."], bad: true },
        { t: ["17/6 is bigger than 2 2/3.", "17/6 lớn hơn 2 2/3."] }
      ],
      why: {
        q: ["But 3/4 of a pizza is more than 1/2. A little minus cannot change the pizza!", "Nhưng 3/4 cái pizza nhiều hơn 1/2 mà. Một dấu trừ bé tí đâu làm thay đổi cái pizza!"],
        choices: [
          { t: ["Think of money: if you owe 3/4 of a dollar, you have less than if you owe 1/2.", "Nghĩ tới tiền nhé: nợ 3/4 đô la thì còn nghèo hơn là nợ 1/2 đô la."], ok: true },
          { t: ["All negative fractions are equally small", "Mọi phân số âm đều nhỏ như nhau"], no: ["So −1 degree and −100 degrees feel the same? Brrr!", "Vậy −1 độ với −100 độ lạnh như nhau à? Brrr!"] },
          { t: ["4 is bigger than 2, so the fraction with 4 is smaller", "4 lớn hơn 2, nên phân số có mẫu 4 nhỏ hơn"], no: ["But without the minus 4 is bigger than 2 as well, and 3/4 is still more than 1/2!", "Nhưng khi chưa có dấu trừ, 4 cũng lớn hơn 2, mà 3/4 vẫn nhiều hơn 1/2!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I compare two negative fractions?", "Giảng lại cho tớ nhé: so sánh hai phân số âm thế nào?"],
        start: "Look at 3/4 and 1/2 first. Then…",
        parts: [["compare without the minus", "without the minus", "forget", "ignore", "bỏ dấu", "không có dấu"], ["then turn the order round", "turn", "revers", "swap", "other way", "ngược", "đảo"], ["picture: a number line or a debt", "number line", "left", "owe", "debt", "zero", "trục số", "bên trái", "nợ", "số 0"]],
        model: ["I forget the minus signs and compare: 3/4 is more than 1/2. Then I turn the order round, because −3/4 is further left on the number line.", "Tớ bỏ dấu trừ rồi so sánh: 3/4 lớn hơn 1/2. Sau đó tớ đảo ngược thứ tự, vì −3/4 nằm xa hơn về bên trái trục số."]
      }
    }
  },
  "8/7.3": {
    film: null,
    guess: {
      q: ["There are 6 1/4 pizzas on the table. The guests eat 2 3/4 pizzas. How much pizza is left?", "Trên bàn có 6 1/4 cái pizza. Khách ăn hết 2 3/4 cái. Còn lại bao nhiêu pizza?"],
      choices: [
        { t: ["3 1/2 pizzas", "3 1/2 cái"], ok: true },
        { t: ["4 1/2 pizzas: 6 − 2 = 4, and 3/4 − 1/4 = 1/2", "4 1/2 cái: 6 − 2 = 4, và 3/4 − 1/4 = 1/2"] },
        { t: ["4 pizzas: 6 − 2 = 4, and the quarters do not matter", "4 cái: 6 − 2 = 4, còn mấy phần tư không đáng kể"] }
      ],
      after: ["The guests eat almost 3 pizzas. If they ate exactly 3, 3 1/4 would be left. They ate 1/4 less, so 3 1/2 are left. The 1/4 on the table is too small to take 3/4 from it: you must cut a whole pizza.", "Khách ăn gần 3 cái. Nếu ăn đúng 3 cái thì còn 3 1/4. Họ ăn ít hơn 1/4 cái, nên còn 3 1/2. Phần 1/4 trên bàn không đủ để lấy đi 3/4: phải cắt thêm một cái nguyên."]
    },
    recall: {
      q: ["You subtract two mixed numbers, and the first fraction part is too small. What do you do, step by step?", "Em trừ hai hỗn số, mà phần phân số của số thứ nhất không đủ để trừ. Em làm từng bước thế nào?"],
      parts: [["common denominator", "denominator", "mẫu"], ["borrow 1 or change to improper fractions", "borrow", "improper", "mượn", "phân số lớn hơn 1"], ["subtract whole numbers and fractions", "whole numbers", "whole parts", "phần nguyên"], ["estimate to check", "estimat", "round", "ước lượng", "làm tròn"]],
      model: ["I give both fractions a common denominator. I borrow 1 and cut it into pieces, or I change both numbers to improper fractions. Then I subtract the fractions and the whole numbers. At the end I check with an estimate.", "Em quy đồng mẫu số hai phân số. Em mượn 1 đơn vị rồi cắt nhỏ ra, hoặc đổi cả hai thành phân số lớn hơn 1. Sau đó trừ phần phân số và phần nguyên. Cuối cùng em ước lượng để kiểm tra."]
    },
    riddle: {
      q: ["You also \"borrow\" when you work out the time from 9:40 to 11:15. What do you borrow? And what is so special about the number 60?", "Khi tính từ 9:40 đến 11:15 là bao lâu, em cũng phải \"mượn\". Em mượn gì? Và số 60 có gì đặc biệt?"],
      a: ["15 minutes are not enough to take away 40, so you borrow 1 hour and get 60 minutes: 75 − 40 = 35. The answer is 1 hour 35 minutes. 60 is the smallest number that you can divide by 1, 2, 3, 4, 5 and 6. So a half, a third, a quarter, a fifth and a sixth of an hour are all whole minutes!", "15 phút không đủ để bớt 40 phút, nên em mượn 1 giờ, tức 60 phút: 75 − 40 = 35. Kết quả là 1 giờ 35 phút. 60 là số nhỏ nhất chia hết cho cả 1, 2, 3, 4, 5 và 6. Vì thế một nửa, một phần ba, phần tư, phần năm, phần sáu của giờ đều là số phút nguyên!"]
    },
    teach: {
      says: [
        { t: ["7 − 2 3/5 = 4 2/5", "7 − 2 3/5 = 4 2/5"] },
        { t: ["17/5 is the same number as 3 2/5.", "17/5 và 3 2/5 là cùng một số."] },
        { t: ["I borrow 1, so 5 2/7 = 4 12/7.", "Tớ mượn 1, nên 5 2/7 = 4 12/7."], bad: true }
      ],
      why: {
        q: ["But when I work out 52 − 17, the 1 that I borrow becomes 10. So 2 becomes 12!", "Nhưng khi tính 52 − 17, số 1 mượn được biến thành 10. Nên 2 thành 12!"],
        choices: [
          { t: ["You can never borrow with fractions", "Với phân số thì không bao giờ mượn được"], no: ["But 3 1/2 pizzas are 2 pizzas and 3 halves. I only cut one. It works!", "Nhưng 3 1/2 cái pizza là 2 cái và 3 nửa. Tớ chỉ cắt một cái thôi. Được mà!"] },
          { t: ["Here you borrow a whole, cut into sevenths. That is 7/7, so you get 4 9/7.", "Ở đây bạn mượn một cái nguyên, cắt thành các phần bảy. Đó là 7/7, nên được 4 9/7."], ok: true },
          { t: ["The 1 becomes one seventh, so you get 4 3/7", "Số 1 biến thành một phần bảy, nên được 4 3/7"], no: ["I give away a whole pizza and get only one slice back? Where is the rest?", "Tớ đưa cả cái pizza mà chỉ nhận lại một miếng à? Phần còn lại đâu rồi?"] }
        ]
      },
      tell: {
        q: ["Tell me again: what do I get when I borrow 1 from the 5 in 5 2/7?", "Giảng lại cho tớ nhé: trong 5 2/7, khi mượn 1 từ số 5 thì tớ được gì?"],
        start: "Think of one whole pizza that is cut into…",
        parts: [["the 1 is seven sevenths", "7/7", "sevenths", "bảy phần", "phần bảy"], ["the whole number goes down by one", "goes down", "one less", "becomes 4", "giảm", "bớt", "còn 4"], ["so I have 9 sevenths, not 12", "9/7", "not ten", "not 10", "không phải 10"]],
        model: ["The 1 that I borrow is 7/7, not 10. The whole number goes down from 5 to 4. With the 2/7 I have 9/7, so 5 2/7 = 4 9/7.", "Số 1 tớ mượn là 7/7, không phải 10. Phần nguyên giảm từ 5 xuống 4. Gộp với 2/7, tớ có 9/7, nên 5 2/7 = 4 9/7."]
      }
    }
  },
  "8/7.4": {
    film: null,
    guess: {
      q: ["One cake needs 1 3/4 cups of flour. How much flour do you need for 4 cakes?", "Một cái bánh cần 1 3/4 cốc bột. Em cần bao nhiêu bột cho 4 cái bánh?"],
      choices: [
        { t: ["4 3/4 cups, because 4 × 1 = 4", "4 3/4 cốc, vì 4 × 1 = 4"] },
        { t: ["7 cups", "7 cốc"], ok: true },
        { t: ["8 cups, because 1 3/4 is the same as 2", "8 cốc, vì 1 3/4 cũng như 2"] }
      ],
      after: ["4 cakes need 4 × 1 cup and also 4 × 3/4 cup. Four times three quarters is 3 whole cups, so 4 + 3 = 7. The answer 8 is a good estimate, but it is a little too much.", "4 cái bánh cần 4 × 1 cốc và cả 4 × 3/4 cốc nữa. Bốn lần ba phần tư là đúng 3 cốc, nên 4 + 3 = 7. Con số 8 là ước lượng tốt, nhưng hơi dư."]
    },
    recall: {
      q: ["How do you multiply a whole number by a mixed number in your head?", "Nhân nhẩm một số nguyên với một hỗn số thế nào?"],
      parts: [["split the mixed number", "split", "partition", "separate", "tách"], ["multiply both parts", "both", "each part", "cả hai", "từng phần", "mỗi phần"], ["put the two results together", " add ", "together", "plus", "cộng"], ["check with rounding", "round", "estimat", "làm tròn", "ước lượng"]],
      model: ["I split the mixed number into its whole part and its fraction. I multiply both by the whole number. Then I add the two results. I check by rounding the mixed number first.", "Em tách hỗn số thành phần nguyên và phần phân số. Em nhân cả hai với số nguyên. Rồi cộng hai kết quả lại. Em kiểm tra bằng cách làm tròn hỗn số trước."]
    },
    riddle: {
      q: ["The Earth needs about 365 1/4 days to go around the Sun. What has this to do with 29 February? Hint: multiply by 4.", "Trái Đất cần khoảng 365 1/4 ngày để đi một vòng quanh Mặt Trời. Điều này liên quan gì đến ngày 29 tháng 2? Gợi ý: nhân với 4."],
      a: ["4 × 365 1/4 = 1461 days, but four years of 365 days are only 1460 days. One day is missing, so almost every fourth year gets an extra day: 29 February. Without it, the calendar would be about 25 days wrong after 100 years, and New Year would slowly move through the seasons!", "4 × 365 1/4 = 1461 ngày, nhưng bốn năm 365 ngày chỉ có 1460 ngày. Thiếu một ngày, nên hầu như cứ bốn năm lại thêm một ngày: 29 tháng 2. Nếu không thêm, sau 100 năm lịch sẽ lệch khoảng 25 ngày, và năm mới sẽ trôi dần qua các mùa!"]
    },
    teach: {
      says: [
        { t: ["2/5 × 10 = 20/50, because I multiply top and bottom by 10.", "2/5 × 10 = 20/50, vì tớ nhân cả tử và mẫu với 10."], bad: true },
        { t: ["1 1/2 × 6 = 9", "1 1/2 × 6 = 9"] },
        { t: ["3 × 2 1/5 = 6 3/5", "3 × 2 1/5 = 6 3/5"] }
      ],
      why: {
        q: ["But everybody says: what you do to the top, you must do to the bottom!", "Nhưng ai cũng bảo: làm gì với tử thì phải làm y như thế với mẫu!"],
        choices: [
          { t: ["Multiply only the bottom: 2/50", "Chỉ nhân mẫu thôi: 2/50"], no: ["2/50 is tiny! Ten portions are less than one portion?", "2/50 bé tí! Mười phần mà còn ít hơn một phần à?"] },
          { t: ["A whole number and a fraction cannot be multiplied", "Số nguyên và phân số không nhân với nhau được"], no: ["But 10 half apples make 5 apples. I can put them on the table!", "Nhưng 10 nửa quả táo ghép lại thành 5 quả. Tớ bày ra bàn được mà!"] },
          { t: ["That rule keeps the fraction equal: 20/50 is still 2/5. Ten times as much is 20/5 = 4.", "Quy tắc đó giữ cho phân số bằng như cũ: 20/50 vẫn là 2/5. Gấp mười lần thì phải là 20/5 = 4."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what do I do with the 2 and the 5 when I work out 2/5 × 10?", "Giảng lại cho tớ nhé: khi tính 2/5 × 10, tớ làm gì với số 2 và số 5?"],
        start: "You have 2 fifths, ten times. So…",
        parts: [["multiply only the top", " top", "numerator", "tử"], ["the bottom stays", "bottom", "denominator", "mẫu"], ["doing both changes nothing", "equal fraction", "still 2/5", "same value", "same fraction", "does not change", "vẫn là 2/5", "không đổi", "như cũ"]],
        model: ["I multiply only the top, and the bottom stays: 20/5 = 4. If I multiply both, I still have the same fraction: its value does not change.", "Tớ chỉ nhân tử số, còn mẫu giữ nguyên: 20/5 = 4. Nếu nhân cả hai thì phân số vẫn như cũ, giá trị không đổi."]
      }
    }
  },
  "8/7.5": {
    film: "m8-7-5",
    guess: {
      q: ["You have 10 litres of juice and glasses that hold 1/4 of a litre. So you work out 10 ÷ 1/4. What is the answer?", "Em có 10 lít nước quả và những chiếc cốc chứa 1/4 lít. Em tính 10 ÷ 1/4. Kết quả là bao nhiêu?"],
      choices: [
        { t: ["40", "40"], ok: true },
        { t: ["2.5, because dividing makes a number smaller", "2.5, vì chia thì số phải nhỏ đi"] },
        { t: ["14, because 10 + 4 = 14", "14, vì 10 + 4 = 14"] }
      ],
      after: ["One litre fills 4 glasses, so 10 litres fill 40 glasses. Dividing asks: how many of these fit in? Small glasses, many glasses! So dividing can make a number bigger.", "Một lít rót đầy 4 cốc, nên 10 lít rót đầy 40 cốc. Phép chia hỏi: chứa được bao nhiêu cái như thế? Cốc càng nhỏ thì càng nhiều cốc! Vậy nên chia cũng có thể làm số lớn lên."]
    },
    recall: {
      q: ["What does it mean to divide a whole number by a fraction, and how do you do it?", "Chia một số nguyên cho một phân số nghĩa là gì, và làm thế nào?"],
      parts: [["how many of them fit in", "how many", " fit", "bao nhiêu"], ["multiply instead", "multipl", "nhân"], ["by the reciprocal", "reciprocal", "upside down", "flip", "nghịch đảo", "lật ngược"], ["a fraction below 1 gives a bigger answer", "bigger", "larger", "greater", "lớn hơn"]],
      model: ["It asks how many of these fractions fit in the whole number. I turn the fraction upside down to get the reciprocal, and I multiply by it. If the fraction is less than 1, the answer is bigger than the number I started with.", "Nó hỏi trong số nguyên đó có bao nhiêu phần như thế. Em lật ngược phân số để được số nghịch đảo, rồi nhân với số đó. Nếu phân số nhỏ hơn 1 thì kết quả lớn hơn số ban đầu."]
    },
    riddle: {
      q: ["A cinema film is a trick: it is only still pictures, and each one is usually on the screen for 1/24 of a second. How many pictures are in a film of 90 minutes? Guess first!", "Phim chiếu rạp là một trò đánh lừa mắt: nó chỉ gồm các ảnh đứng yên, mỗi ảnh thường hiện trong 1/24 giây. Một bộ phim 90 phút có bao nhiêu ảnh? Em đoán trước nhé!"],
      a: ["One second needs 1 ÷ 1/24 = 24 pictures. 90 minutes are 90 × 60 = 5400 seconds, and 5400 ÷ 1/24 = 5400 × 24 = 129600 pictures. About 130 thousand! Your eyes are too slow to see them one by one, so you see movement.", "Một giây cần 1 ÷ 1/24 = 24 ảnh. 90 phút là 90 × 60 = 5400 giây, và 5400 ÷ 1/24 = 5400 × 24 = 129600 ảnh. Khoảng 130 nghìn ảnh! Mắt em không kịp nhìn từng ảnh một, nên em thấy chúng chuyển động."]
    },
    teach: {
      says: [
        { t: ["The reciprocal of 6/7 is 7/6.", "Số nghịch đảo của 6/7 là 7/6."] },
        { t: ["8 ÷ 1/2 = 4, because half of 8 is 4.", "8 ÷ 1/2 = 4, vì một nửa của 8 là 4."], bad: true },
        { t: ["10 ÷ 5/6 = 12", "10 ÷ 5/6 = 12"] }
      ],
      why: {
        q: ["But dividing by a half means cutting it in half!", "Nhưng chia cho một nửa nghĩa là cắt làm đôi mà!"],
        choices: [
          { t: ["Nobody can divide by a number below 1", "Không ai chia cho số nhỏ hơn 1 được"], no: ["I can pour 3 litres into half-litre bottles and count the bottles. Isn't that dividing?", "Tớ rót 3 lít vào các chai nửa lít rồi đếm số chai được mà. Đó không phải là chia à?"] },
          { t: ["You must turn both numbers upside down: 1/16", "Phải lật ngược cả hai số: 1/16"], no: ["8 whole apples, and not even one half apple in them?", "Có tận 8 quả táo mà không có nổi một nửa quả à?"] },
          { t: ["Cutting 8 in half is 8 ÷ 2. But 8 ÷ 1/2 asks how many halves are in 8: there are 16.", "Cắt đôi số 8 là 8 ÷ 2. Còn 8 ÷ 1/2 hỏi trong 8 có bao nhiêu nửa: có 16 nửa."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what is the difference between 8 ÷ 2 and 8 ÷ 1/2?", "Giảng lại cho tớ nhé: 8 ÷ 2 và 8 ÷ 1/2 khác nhau thế nào?"],
        start: "Think of 8 apples. 8 ÷ 2 means…",
        parts: [["8 ÷ 2: two equal shares", "share", "cut in half", "two equal", "= 4", "chia đôi", "hai phần", "cắt đôi"], ["8 ÷ 1/2: how many halves", "how many", "halves", " fit", "bao nhiêu"], ["the answer is 16", "= 16", "is 16", "16 halves", "sixteen", "16 nửa", "là 16", "được 16"]],
        model: ["8 ÷ 2 makes two equal shares of 4. But 8 ÷ 1/2 asks how many halves fit in 8. Every apple gives two, so the answer is 16.", "8 ÷ 2 là chia thành hai phần bằng nhau, mỗi phần 4. Còn 8 ÷ 1/2 hỏi trong 8 có bao nhiêu nửa. Mỗi quả táo cho hai nửa, nên kết quả là 16."]
      }
    }
  },
  "8/7.6": {
    film: null,
    guess: {
      q: ["Mai eats half of a cake and Nam eats a third of the same cake. How much of the cake is left?", "Mai ăn một nửa cái bánh, Nam ăn một phần ba cái bánh đó. Còn lại bao nhiêu bánh?"],
      choices: [
        { t: ["3/5, because 1/2 + 1/3 = 2/5", "3/5, vì 1/2 + 1/3 = 2/5"] },
        { t: ["Nothing at all", "Không còn gì cả"] },
        { t: ["1/6", "1/6"], ok: true }
      ],
      after: ["Cut the cake into 6 slices. Mai eats 3 slices and Nam eats 2, so 1 slice is left: 1/6. And 2/5 cannot be right: it is less than a half, but Mai alone ate a half!", "Cắt bánh thành 6 miếng. Mai ăn 3 miếng, Nam ăn 2 miếng, nên còn 1 miếng: 1/6. Còn 2/5 thì không thể đúng: nó nhỏ hơn một nửa, mà riêng Mai đã ăn hết một nửa rồi!"]
    },
    recall: {
      q: ["You want to add, subtract and divide fractions in your head. Which rules help you?", "Em muốn cộng, trừ và chia phân số trong đầu. Những quy tắc nào giúp em?"],
      parts: [["the same denominator first", "denominator", "quy đồng", "cùng mẫu", "mẫu chung"], ["divide: multiply by the bottom, then use the top", "multiply by", "reciprocal", "upside down", "nhân với", "nghịch đảo"], ["brackets come first", "bracket", "ngoặc"], ["make the answer simpler", "simplif", "simplest", "rút gọn", "tối giản"]],
      model: ["To add or subtract, I change the fractions to the same denominator. To divide, I multiply by the reciprocal. Brackets come first, then × and ÷, then + and −. At the end I simplify.", "Muốn cộng hay trừ, em quy đồng mẫu số. Muốn chia, em nhân với số nghịch đảo. Trong ngoặc làm trước, rồi × và ÷, sau cùng + và −. Cuối cùng em rút gọn."]
    },
    riddle: {
      q: ["You stand 1 metre from a wall. You step half of the way, then half of what is left, then half of what is left again, and so on. Do you ever touch the wall?", "Em đứng cách bức tường 1 mét. Em bước nửa quãng đường, rồi nửa phần còn lại, rồi lại nửa phần còn lại, cứ thế mãi. Có bao giờ em chạm tường không?"],
      a: ["Never, but you get as close as you like! 1/2 + 1/4 + 1/8 = 7/8, so 1/8 is left. After 6 steps it is 63/64 and only 1/64 is left, less than 2 cm. People in ancient Greece were already puzzled by this.", "Không bao giờ, nhưng em đến gần bao nhiêu cũng được! 1/2 + 1/4 + 1/8 = 7/8, nên còn 1/8. Sau 6 bước là 63/64, chỉ còn 1/64 mét, chưa đến 2 cm. Người Hy Lạp cổ đại đã đau đầu vì chuyện này."]
    },
    teach: {
      says: [
        { t: ["3/4 − 2/3 = 1/12", "3/4 − 2/3 = 1/12"] },
        { t: ["1/2 × 1/5 = 1/10", "1/2 × 1/5 = 1/10"] },
        { t: ["1/2 + 1/2 × 1/4 = 1/4", "1/2 + 1/2 × 1/4 = 1/4"], bad: true }
      ],
      why: {
        q: ["But I read from left to right: 1/2 + 1/2 = 1, and then 1 × 1/4 = 1/4!", "Nhưng tớ đọc từ trái sang phải: 1/2 + 1/2 = 1, rồi 1 × 1/4 = 1/4!"],
        choices: [
          { t: ["With fractions you go from right to left", "Với phân số thì tính từ phải sang trái"], no: ["I eat 1/2 of a cake, then 1/4. 1 − 1/2 − 1/4 from the right gives 3/4 left. But I see only 1/4!", "Tớ ăn 1/2 cái bánh, rồi 1/4. Tính 1 − 1/2 − 1/4 từ bên phải thì còn 3/4. Nhưng tớ chỉ thấy còn 1/4!"] },
          { t: ["× comes before +, also with fractions. 1/2 × 1/4 = 1/8 first, then 1/2 + 1/8 = 5/8.", "× làm trước +, với phân số cũng vậy. 1/2 × 1/4 = 1/8 trước, rồi 1/2 + 1/8 = 5/8."], ok: true },
          { t: ["Your mistake is 1/2 + 1/2: it makes 2/4", "Bạn sai ở 1/2 + 1/2: phải bằng 2/4"], no: ["2/4 is only a half! When I eat two halves of a cake, the whole cake is gone.", "2/4 mới là một nửa! Tớ ăn hai nửa cái bánh thì hết cả cái rồi."] }
        ]
      },
      tell: {
        q: ["Tell me again: in which order do I work, and how could I make my way correct?", "Giảng lại cho tớ nhé: tớ phải tính theo thứ tự nào, và làm sao để cách của tớ thành đúng?"],
        start: "Look at the signs before you start…",
        parts: [["× and ÷ first", "multipl", "times", "×", "nhân"], ["+ and − after that", " add", "plus", "+", "cộng"], ["brackets change the order", "bracket", "ngoặc"]],
        model: ["I multiply and divide first, and I add and subtract after that. If I want the sum first, I must put it in brackets.", "Tớ nhân và chia trước, rồi mới cộng và trừ. Nếu muốn tính tổng trước, tớ phải đặt nó trong dấu ngoặc."]
      }
    }
  }
});
window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/7"] = {
  parts: [
    { sec: "7.1", name: ["fractions as decimals", "đổi ra số thập phân"], words: ["decimal", "recurring", "terminating", "thập phân", "tuần hoàn", "hữu hạn"], ask: ["What would a calculator show, and would it ever end?", "Máy tính sẽ hiện ra gì, và có bao giờ hết không?"] },
    { sec: "7.2", name: ["comparing fractions", "so sánh phân số"], words: ["compar", "bigger", "larger", "smaller", "in order", "so sánh", "lớn hơn", "nhỏ hơn", "sắp xếp"], ask: ["Which amount is more? How can you be sure?", "Lượng nào nhiều hơn? Làm sao em chắc chắn?"] },
    { sec: "7.3", name: ["subtracting mixed numbers", "trừ hỗn số"], words: ["subtract", "take away", "borrow", " trừ", "mượn 1"], ask: ["How much is left after you use some?", "Dùng bớt đi rồi thì còn bao nhiêu?"] },
    { sec: "7.4", name: ["multiplying a mixed number", "nhân với hỗn số"], words: ["multipl", "nhân"], ask: ["What if you need the same amount several times?", "Nếu cần cùng một lượng nhiều lần thì sao?"] },
    { sec: "7.5", name: ["dividing by a fraction", "chia cho phân số"], words: ["divid", "reciprocal", " chia", "nghịch đảo"], ask: ["How many small portions fit in?", "Chứa được bao nhiêu phần nhỏ?"] },
    { sec: "7.6", name: ["easy fraction tricks", "mẹo tính phân số"], words: ["same denominator", "common denominator", "bracket", "in my head", "simplif", "quy đồng", "cùng mẫu", "ngoặc", "nhẩm", "rút gọn"], ask: ["Can you make the calculation easier before you start?", "Có cách nào làm phép tính dễ hơn trước khi bắt đầu không?"] }
  ],
  tasks: [
    {
      id: "baker", icon: "🧁",
      q: ["You are the head baker. You have 12 1/4 cups of flour. First you bake 6 cakes with 1 1/2 cups each. A tray of biscuits needs 3/8 of a cup. Tell the whole story of the flour, and explain every step.", "Em là bếp trưởng tiệm bánh. Em có 12 1/4 cốc bột. Trước tiên em làm 6 cái bánh, mỗi cái 1 1/2 cốc. Một khay bánh quy cần 3/8 cốc. Kể lại câu chuyện của chỗ bột đó và giải thích từng bước."],
      start: "First the cakes need…",
      model: ["First I multiply: 6 × 1 1/2 = 9 cups for the cakes. Then I subtract: 12 1/4 − 9 = 3 1/4. I divide 3 cups by 3/8 and get 8 trays, because the reciprocal is 8/3. Is the last 1/4 enough for one more? With the same denominator I can compare: 2/8 is smaller than 3/8, so no. My scales show decimals. 3/8 = 0.375 stops, so I can weigh it exactly.", "Trước tiên tớ nhân: 6 × 1 1/2 = 9 cốc cho bánh. Rồi tớ trừ: 12 1/4 − 9 = 3 1/4. Tớ lấy 3 cốc chia cho 3/8 được 8 khay, vì số nghịch đảo là 8/3. 1/4 cốc cuối có đủ một khay nữa không? Quy đồng để so sánh: 2/8 nhỏ hơn 3/8, nên không đủ. Cân của tớ hiện số thập phân. 3/8 = 0.375 là số dừng lại, nên tớ cân được chính xác."]
    },
    {
      id: "why", icon: "🧮",
      q: ["A friend says: \"Nobody needs fractions. My calculator does everything with decimals!\" What do you answer? Use examples from the whole unit.", "Một bạn nói: \"Chẳng ai cần phân số. Máy tính của tớ làm mọi thứ bằng số thập phân!\" Em trả lời thế nào? Dùng ví dụ từ cả chương."],
      start: "Try 1/3 on your calculator…",
      model: ["1/3 is a recurring decimal. If you write 0.33 and multiply by 3, you get 0.99, but 1/3 × 3 is exactly 1. When I subtract, 3 − 1 1/3 = 1 2/3 is exact too. I can divide 8 by 2/3 in my head: with the reciprocal it is 8 × 3/2 = 12. But decimals help when I compare: 3/5 = 0.6 is smaller than 5/8 = 0.625. So I need both!", "1/3 là số thập phân tuần hoàn. Nếu viết 0.33 rồi nhân với 3, bạn được 0.99, còn 1/3 × 3 thì đúng bằng 1. Khi trừ cũng vậy, 3 − 1 1/3 = 1 2/3 là chính xác. Tớ tính nhẩm được 8 chia cho 2/3: nhờ số nghịch đảo, 8 × 3/2 = 12. Nhưng số thập phân có ích khi so sánh: 3/5 = 0.6 nhỏ hơn 5/8 = 0.625. Vì vậy tớ cần cả hai!"]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent a story about food, music, sport or time that needs at least three lessons of this unit. Then solve it and explain how the steps belong together.", "Tự nghĩ ra một câu chuyện về đồ ăn, âm nhạc, thể thao hay thời gian, phải dùng ít nhất ba bài của chương này. Rồi giải và giải thích các bước nối với nhau thế nào."],
      start: "One day somebody had…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
