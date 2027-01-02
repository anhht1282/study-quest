// 🏮 The village of Maths 8, unit 4. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/4.1": {
    film: null,
    guess: {
      q: ["Three runners finish a race in 12.5 s, 12.45 s and 12.405 s. Who wins?", "Ba bạn chạy thi, về đích sau 12.5 s, 12.45 s và 12.405 s. Ai thắng?"],
      choices: [
        { t: ["12.5 s, because 5 is smaller than 45 and 405", "12.5 s, vì 5 nhỏ hơn 45 và 405"] },
        { t: ["12.405 s", "12.405 s"], ok: true },
        { t: ["12.45 s, because it is in the middle", "12.45 s, vì nó nằm ở giữa"] }
      ],
      after: ["Give all of them three decimal places: 12.500, 12.450 and 12.405. Now it is easy to see that 12.405 is the smallest. In a race the smallest time wins, even if it looks like the longest number!", "Viết cả ba với ba chữ số thập phân: 12.500, 12.450 và 12.405. Giờ thì thấy ngay 12.405 nhỏ nhất. Chạy thi thì thời gian nhỏ nhất là thắng, dù con số trông dài nhất!"]
    },
    recall: {
      q: ["How do you put decimals in order? What changes for negative numbers, and what must you do first with measurements?", "Sắp xếp các số thập phân thế nào? Với số âm thì có gì khác, và với số đo thì phải làm gì trước?"],
      parts: [["compare the whole-number parts first", "whole number", "whole-number", "phần nguyên"], ["then tenths, then hundredths", "tenths", "phần mười"], ["negative: the order turns round", "turns round", "other way", "reverse", "closer to zero", "closer to 0", "ngược lại", "gần 0"], ["measurements: the same unit", "same unit", "cùng đơn vị", "cùng một đơn vị"]],
      model: ["I compare the whole-number parts, then the tenths, then the hundredths. For negative numbers the order turns round: the one closer to zero is bigger. I change measurements to the same unit first.", "Em so sánh phần nguyên, rồi phần mười, rồi phần trăm. Với số âm thì ngược lại: số nào gần 0 hơn thì lớn hơn. Với số đo, em đổi về cùng đơn vị trước."]
    },
    riddle: {
      q: ["Which is bigger: 1, or 0.999… with nines that never end?", "Số nào lớn hơn: 1, hay 0.999… với các số 9 kéo dài mãi không hết?"],
      a: ["Neither: they are equal! One third is 0.333…, with threes that never end. Three thirds make 0.999…, but three thirds are also 1. If the nines stop somewhere, the number is less than 1. If they never stop, it is exactly 1.", "Không số nào cả: chúng bằng nhau! Một phần ba là 0.333…, các số 3 kéo dài mãi. Ba lần một phần ba là 0.999…, nhưng ba phần ba cũng chính là 1. Nếu các số 9 dừng lại ở đâu đó thì số ấy nhỏ hơn 1. Nếu không bao giờ dừng thì đúng bằng 1."]
    },
    teach: {
      says: [
        { t: ["0.7 and 0.70 are the same number.", "0.7 và 0.70 là cùng một số."] },
        { t: ["−2.5 is smaller than −2.1.", "−2.5 nhỏ hơn −2.1."] },
        { t: ["6.3 is bigger than 6.48, because tenths are bigger than hundredths.", "6.3 lớn hơn 6.48, vì phần mười lớn hơn phần trăm."], bad: true }
      ],
      why: {
        q: ["But it is true: one tenth is ten times as big as one hundredth!", "Nhưng đúng mà: một phần mười lớn gấp mười lần một phần trăm!"],
        choices: [
          { t: ["True, but 6.48 has tenths too: 4 of them, and 6.3 has only 3", "Đúng, nhưng 6.48 cũng có phần mười: tận 4 phần, còn 6.3 chỉ có 3"], ok: true },
          { t: ["6.48 has more digits, so it is bigger", "6.48 có nhiều chữ số hơn nên lớn hơn"], no: ["So 6.1999 is bigger than 6.5? But 6.5 has more tenths!", "Vậy 6.1999 lớn hơn 6.5 à? Nhưng 6.5 có nhiều phần mười hơn!"] },
          { t: ["Hundredths are bigger, because 100 is bigger than 10", "Phần trăm lớn hơn, vì 100 lớn hơn 10"], no: ["If I cut a cake into 100 pieces, is my piece bigger?", "Cắt bánh thành 100 miếng thì miếng của tớ to hơn à?"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I compare 6.3 and 6.48?", "Giảng lại cho tớ nhé: so sánh 6.3 và 6.48 thế nào?"],
        start: "First look at the digit just after the point…",
        parts: [["compare the tenths first", "tenths", "phần mười"], ["only then the hundredths", "hundredths", "6.30", "phần trăm"], ["the number of digits does not matter", "how many digits", "number of digits", "longer", "length", "bao nhiêu chữ số", "số chữ số", "dài"]],
        model: ["I compare the tenths first: 4 tenths are more than 3 tenths, so 6.48 is bigger. I look at the hundredths only if the tenths are equal. How many digits there are does not matter.", "Tớ so sánh phần mười trước: 4 phần mười nhiều hơn 3 phần mười, nên 6.48 lớn hơn. Chỉ khi phần mười bằng nhau tớ mới nhìn phần trăm. Có bao nhiêu chữ số không quan trọng."]
      }
    }
  },
  "8/4.2": {
    film: null,
    guess: {
      q: ["A square poster is 0.5 m wide and 0.5 m high. How many of these posters cover a square wall of 1 m by 1 m?", "Một tấm áp phích vuông rộng 0.5 m và cao 0.5 m. Cần mấy tấm để phủ kín một mảng tường vuông 1 m × 1 m?"],
      choices: [
        { t: ["4", "4"], ok: true },
        { t: ["2, because 0.5 + 0.5 = 1", "2, vì 0.5 + 0.5 = 1"] },
        { t: ["5", "5"] }
      ],
      after: ["Two next to each other, and two rows: that makes 4. So one poster covers a quarter of the wall, 0.25 m². That is 0.5 × 0.5 = 0.25, and the answer is smaller than both numbers!", "Hai tấm cạnh nhau, hai hàng như thế: tất cả 4 tấm. Vậy một tấm phủ một phần tư mảng tường, 0.25 m². Đó là 0.5 × 0.5 = 0.25, kết quả nhỏ hơn cả hai số!"]
    },
    recall: {
      q: ["How do you work out 2.4 × 0.07, and how do you know where the decimal point goes?", "Tính 2.4 × 0.07 thế nào, và làm sao biết đặt dấu chấm thập phân ở đâu?"],
      parts: [["multiply as whole numbers", "whole numbers", "without the point", "ignore", "số nguyên", "bỏ dấu"], ["count the decimal places of both", "decimal places", "places after the point", "count", "chữ số thập phân", "đếm"], ["check with an estimate", "estimat", "round", "check", "ước lượng", "làm tròn", "kiểm tra"]],
      model: ["I multiply the whole numbers: 24 × 7 = 168. The two numbers have 1 + 2 = 3 decimal places, so the answer is 0.168. I check with an estimate: 2 × 0.07 = 0.14, which is close.", "Em nhân như số nguyên: 24 × 7 = 168. Hai số có 1 + 2 = 3 chữ số thập phân, nên kết quả là 0.168. Em kiểm tra bằng ước lượng: 2 × 0.07 = 0.14, khá gần."]
    },
    riddle: {
      q: ["An A5 page is exactly half of an A4 page. But to shrink A4 to A5, a photocopier is set to 71%, not 50%. Why?", "Trang A5 bằng đúng một nửa trang A4. Nhưng muốn thu nhỏ A4 thành A5, máy photocopy lại đặt 71%, không phải 50%. Vì sao?"],
      a: ["The copier makes the width AND the height smaller. 0.71 × 0.71 = 0.5041, about half of the area. With 50% you would get 0.5 × 0.5 = 0.25: only a quarter of the page!", "Máy thu nhỏ CẢ chiều rộng VÀ chiều cao. 0.71 × 0.71 = 0.5041, tức là khoảng một nửa diện tích. Nếu đặt 50% thì được 0.5 × 0.5 = 0.25: chỉ còn một phần tư trang giấy!"]
    },
    teach: {
      says: [
        { t: ["8 × 0.6 is less than 8.", "8 × 0.6 nhỏ hơn 8."] },
        { t: ["0.5 × 0.4 = 0.02, because the answer needs two decimal places.", "0.5 × 0.4 = 0.02, vì kết quả phải có hai chữ số thập phân."], bad: true },
        { t: ["1.2 × 0.3 = 0.36", "1.2 × 0.3 = 0.36"] }
      ],
      why: {
        q: ["But one place and one place make two places. And 0.2 has only one place, so it cannot be 0.2!", "Nhưng một chữ số cộng một chữ số là hai chữ số thập phân. Mà 0.2 chỉ có một, nên không thể là 0.2!"],
        choices: [
          { t: ["The rule does not work for numbers below 1", "Quy tắc đó không dùng được với số nhỏ hơn 1"], no: ["But 0.7 × 0.3 = 0.21. Both are below 1, and the rule works!", "Nhưng 0.7 × 0.3 = 0.21. Cả hai đều nhỏ hơn 1 mà quy tắc vẫn đúng!"] },
          { t: ["5 × 4 = 20, so the answer is 2", "5 × 4 = 20, nên kết quả là 2"], no: ["0.5 × 0.4 is half of 0.4. Can half of it be bigger than all of it?", "0.5 × 0.4 là một nửa của 0.4. Một nửa mà lại lớn hơn cả cái à?"] },
          { t: ["5 × 4 = 20, so it is 0.20: two places! 0.20 is the same as 0.2", "5 × 4 = 20, nên là 0.20: đủ hai chữ số! 0.20 cũng chính là 0.2"], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: why is 0.5 × 0.4 not 0.02?", "Giảng lại cho tớ nhé: vì sao 0.5 × 0.4 không phải 0.02?"],
        start: "5 × 4 is 20, and I must not lose…",
        parts: [["keep the zero of 20", "zero", "0.20", "số 0"], ["then count two decimal places", "decimal place", "two places", "count", "chữ số thập phân", "đếm"], ["check: half of 0.4", "half", "check", "một nửa", "kiểm tra"]],
        model: ["5 × 4 is 20, and I keep the zero while I count two decimal places: 0.20, which is 0.2. I can check it, because half of 0.4 is 0.2.", "5 × 4 là 20, tớ giữ số 0 trong lúc đếm hai chữ số thập phân: 0.20, tức là 0.2. Tớ kiểm tra được, vì một nửa của 0.4 là 0.2."]
      }
    }
  },
  "8/4.3": {
    film: null,
    guess: {
      q: ["Team A shares 12 sweets between 3 children. Team B shares 120 sweets between 30 children. In which team does a child get more?", "Đội A chia 12 cái kẹo cho 3 bạn. Đội B chia 120 cái kẹo cho 30 bạn. Ở đội nào mỗi bạn được nhiều kẹo hơn?"],
      choices: [
        { t: ["Team B: ten times as many sweets", "Đội B: số kẹo nhiều gấp mười"] },
        { t: ["Team A: fewer children to share with", "Đội A: ít bạn phải chia hơn"] },
        { t: ["The same in both teams", "Hai đội như nhau"], ok: true }
      ],
      after: ["Ten times the sweets, but also ten times the children: everybody gets 4. This is the trick for decimals: 1.2 ÷ 0.3 has the same answer as 12 ÷ 3, so you never need to divide by a decimal.", "Kẹo gấp mười, nhưng số bạn cũng gấp mười: ai cũng được 4 cái. Đây là mẹo cho số thập phân: 1.2 ÷ 0.3 có cùng kết quả với 12 ÷ 3, nên em không bao giờ phải chia cho số thập phân."]
    },
    recall: {
      q: ["How do you make 7.5 ÷ 0.6 easy to work out? Do you have to correct the answer at the end?", "Làm sao để 7.5 ÷ 0.6 trở nên dễ tính? Cuối cùng có phải sửa lại kết quả không?"],
      parts: [["multiply both numbers by 10", "both", "cả hai", "tử và mẫu"], ["until you divide by a whole number", "whole number", "số nguyên"], ["the answer stays the same", "same", "not change", "stays", "không đổi", "giữ nguyên"], ["check by multiplying back", "multiply back", "check", "estimat", "nhân lại", "kiểm tra", "ước lượng"]],
      model: ["I multiply both numbers by 10, so that I divide by a whole number: 75 ÷ 6 = 12.5. The answer stays the same, so I correct nothing. I check by multiplying back: 12.5 × 0.6 = 7.5.", "Em nhân cả hai số với 10 để số chia thành số nguyên: 75 ÷ 6 = 12.5. Thương không đổi nên không phải sửa gì. Em kiểm tra bằng cách nhân lại: 12.5 × 0.6 = 7.5."]
    },
    riddle: {
      q: ["You see lightning and count the seconds until the thunder. Divide by 3 and you know about how many kilometres away it was. Why by 3?", "Em thấy tia chớp rồi đếm số giây đến khi nghe tiếng sấm. Chia cho 3 là biết nó cách em khoảng bao nhiêu ki-lô-mét. Vì sao lại chia cho 3?"],
      a: ["You see the light almost at once, but sound travels only about 0.34 km in one second. For 1 km it needs 1 ÷ 0.34 seconds, and that is about 3. So 9 seconds mean about 3 km.", "Ánh sáng đến gần như ngay lập tức, còn âm thanh mỗi giây chỉ đi được khoảng 0.34 km. Để đi 1 km nó cần 1 ÷ 0.34 giây, tức là khoảng 3 giây. Vậy 9 giây nghĩa là cách khoảng 3 km."]
    },
    teach: {
      says: [
        { t: ["5.6 ÷ 0.07 = 56 ÷ 7 = 8", "5.6 ÷ 0.07 = 56 ÷ 7 = 8"], bad: true },
        { t: ["4 ÷ 0.8 = 40 ÷ 8 = 5", "4 ÷ 0.8 = 40 ÷ 8 = 5"] },
        { t: ["9 ÷ 0.3 is bigger than 9.", "9 ÷ 0.3 lớn hơn 9."] }
      ],
      why: {
        q: ["But that is the trick: make whole numbers! 56 and 7 are both whole numbers.", "Nhưng mẹo là vậy mà: đổi thành số nguyên! 56 và 7 đều là số nguyên rồi."],
        choices: [
          { t: ["You may never change both numbers", "Không bao giờ được đổi cả hai số"], no: ["But 4 ÷ 0.8 = 40 ÷ 8: I changed both, and it was right!", "Nhưng 4 ÷ 0.8 = 40 ÷ 8: tớ đổi cả hai mà vẫn đúng!"] },
          { t: ["You made one 10 times bigger and the other 100 times. It must be 560 ÷ 7", "Một số bạn nhân 10, số kia lại nhân 100. Phải là 560 ÷ 7 mới đúng"], ok: true },
          { t: ["You must divide the 8 by 10 at the end: 0.8", "Cuối cùng phải chia 8 cho 10: được 0.8"], no: ["Let me check: 0.8 × 0.07 = 0.056. That is not 5.6!", "Để tớ thử lại: 0.8 × 0.07 = 0.056. Đâu phải 5.6!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I change 5.6 ÷ 0.07 in the right way?", "Giảng lại cho tớ nhé: đổi 5.6 ÷ 0.07 thế nào cho đúng?"],
        start: "Look at the 0.07 first. It needs…",
        parts: [["make the number you divide by whole", "whole", "number i divide by", "divisor", "số chia", "số nguyên"], ["multiply both by the same number", "same number", "both by 100", "cùng một số", "cùng nhân"], ["check by multiplying back", "check", "multiply back", "kiểm tra", "thử lại"]],
        model: ["I look at the number I divide by. 0.07 needs × 100, so I multiply both by the same number, 100: 560 ÷ 7 = 80. I check: 80 × 0.07 = 5.6.", "Tớ nhìn số chia trước. 0.07 phải nhân với 100, nên tớ nhân cả hai với cùng một số là 100: 560 ÷ 7 = 80. Tớ kiểm tra: 80 × 0.07 = 5.6."]
      }
    }
  },
  "8/4.4": {
    film: null,
    guess: {
      q: ["4 notebooks cost 2.99 dollars each. What is the quickest way to find the total in your head?", "4 quyển vở, mỗi quyển giá 2.99 đô la. Cách nào tính nhẩm tổng tiền nhanh nhất?"],
      choices: [
        { t: ["4 × 3 = 12, then take away 0.01", "4 × 3 = 12, rồi bớt 0.01"] },
        { t: ["4 × 3 = 12, then take away 0.04", "4 × 3 = 12, rồi bớt 0.04"], ok: true },
        { t: ["4 × 3 = 12, then add 0.04", "4 × 3 = 12, rồi cộng thêm 0.04"] }
      ],
      after: ["2.99 is 3 − 0.01. You paid 0.01 too much for each of the 4 notebooks, so take away 4 × 0.01 = 0.04. The total is 11.96 dollars. No long multiplication needed!", "2.99 là 3 − 0.01. Mỗi quyển tính dư 0.01, mà có 4 quyển, nên bớt 4 × 0.01 = 0.04. Tổng là 11.96 đô la. Chẳng cần đặt tính nhân!"]
    },
    recall: {
      q: ["Which three tricks help you to work with decimals in your head?", "Ba mẹo nào giúp em tính nhẩm với số thập phân?"],
      parts: [["use a near whole number, then correct", "near", "close to", "1 − 0.1", "1 − 0.01", "gần"], ["change the order of a multiplication", "order", "rearrange", "swap", "thứ tự", "sắp xếp"], ["split a number into factors", "split", "factors", "tách", "thừa số"]],
      model: ["I use a near whole number and then correct: 0.9 is 1 − 0.1. I change the order of a multiplication to get 10 or 100. And I split a number into factors, like 0.18 = 0.2 × 0.9.", "Em dùng số tròn ở gần rồi bù lại: 0.9 là 1 − 0.1. Em đổi thứ tự phép nhân để được 10 hoặc 100. Và em tách một số thành các thừa số, như 0.18 = 0.2 × 0.9."]
    },
    riddle: {
      q: ["What is 16% of 25? You can find it in three seconds if you turn the question round. How?", "16% của 25 là bao nhiêu? Nếu lật ngược câu hỏi, em tìm ra trong ba giây. Lật thế nào?"],
      a: ["16% of 25 is the same as 25% of 16, and a quarter of 16 is 4! Both are 16 × 25 × 0.01, and in a multiplication the order does not matter. Now try 4% of 75 in the same way: 75% of 4 is 3.", "16% của 25 cũng bằng 25% của 16, mà một phần tư của 16 là 4! Cả hai đều là 16 × 25 × 0.01, và trong phép nhân thứ tự không quan trọng. Thử tương tự với 4% của 75 nhé: 75% của 4 là 3."]
    },
    teach: {
      says: [
        { t: ["6 × 0.5 is half of 6.", "6 × 0.5 là một nửa của 6."] },
        { t: ["25 × 0.7 × 4 = 100 × 0.7 = 70", "25 × 0.7 × 4 = 100 × 0.7 = 70"] },
        { t: ["10 − 0.4 + 0.6 = 10 − 1 = 9", "10 − 0.4 + 0.6 = 10 − 1 = 9"], bad: true }
      ],
      why: {
        q: ["But 0.4 + 0.6 makes a beautiful 1! Looking for nice numbers is the trick, isn't it?", "Nhưng 0.4 + 0.6 thành số 1 đẹp thế cơ mà! Mẹo là đi tìm số đẹp còn gì?"],
        choices: [
          { t: ["Only the 0.4 is taken away. The 0.6 is added: 9.6 + 0.6 = 10.2", "Chỉ bớt 0.4 thôi. Còn 0.6 là cộng thêm: 9.6 + 0.6 = 10.2"], ok: true },
          { t: ["You must always add before you subtract", "Lúc nào cũng phải cộng trước, trừ sau"], no: ["I did add first, and I got 9. But I lose 0.4 and then get 0.6. Should I not have more than 10?", "Tớ cộng trước nên mới ra 9 đấy. Nhưng mất 0.4 rồi được 0.6, đáng lẽ phải hơn 10 chứ?"] },
          { t: ["You may never look for nice numbers with decimals", "Với số thập phân thì không được tìm số đẹp"], no: ["But 10 + 0.7 + 0.3 = 10 + 1 = 11. That worked!", "Nhưng 10 + 0.7 + 0.3 = 10 + 1 = 11. Đúng mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: why can't I make a 1 in 10 − 0.4 + 0.6?", "Giảng lại cho tớ nhé: vì sao trong 10 − 0.4 + 0.6 tớ không được gộp thành 1?"],
        start: "The minus sign belongs to…",
        parts: [["the minus belongs only to the 0.4", "only to", "only the 0.4", "only 0.4", "chỉ của", "chỉ bớt", "chỉ trừ"], ["work from left to right", "left to right", "from the left", "trái sang phải", "từ trái"], ["it is fine when everything is added, or multiplied", "everything is", "only plus", "all plus", "only multipl", "toàn phép", "toàn là"]],
        model: ["The minus belongs only to the 0.4, so I work from left to right: 9.6 + 0.6 = 10.2. I can look for nice numbers in any order when everything is added, or when everything is multiplied.", "Dấu trừ chỉ của số 0.4, nên tớ tính từ trái sang phải: 9.6 + 0.6 = 10.2. Tớ được chọn số đẹp theo thứ tự tùy ý khi toàn phép cộng, hoặc toàn phép nhân."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/4"] = {
  parts: [
    { sec: "4.1", name: ["ordering decimals", "sắp xếp số thập phân"], words: ["compar", "in order", "bigger", "smaller", "smallest", "largest", "biggest", "cheapest", "so sánh", "sắp xếp", "lớn hơn", "nhỏ hơn", "bé hơn", "nhỏ nhất", "lớn nhất", "rẻ nhất"], ask: ["Which number is bigger, and how do you see it?", "Số nào lớn hơn, và nhìn vào đâu để biết?"] },
    { sec: "4.2", name: ["multiplying decimals", "nhân số thập phân"], words: ["multipl", "times", "nhân"], ask: ["What if you need several of them, or only a part of one?", "Nếu cần nhiều cái, hoặc chỉ một phần của một cái thì sao?"] },
    { sec: "4.3", name: ["dividing by decimals", "chia cho số thập phân"], words: ["divid", "chia"], ask: ["How can you find the value for one whole litre, kilogram or metre?", "Làm sao tìm giá trị cho trọn một lít, một ki-lô-gam hay một mét?"] },
    { sec: "4.4", name: ["easier calculations", "tính nhanh"], words: ["easier", "trick", "rearrang", "split", "in my head", "instead of", "dễ hơn", "mẹo", "tính nhanh", "tách", "nhẩm"], ask: ["Can you do it in your head with a friendlier number?", "Có số nào đẹp hơn để em tính nhẩm không?"] }
  ],
  tasks: [
    {
      id: "juice", icon: "🧃",
      q: ["Your class needs 6 litres of juice. Small boxes: 0.4 litres for 0.88 dollars. Bottles: 0.75 litres for 1.50 dollars. Big bottles: 1.5 litres for 2.85 dollars. What should you buy? Show all your thinking.", "Lớp em cần 6 lít nước quả. Hộp nhỏ: 0.4 lít giá 0.88 đô la. Chai: 0.75 lít giá 1.50 đô la. Chai to: 1.5 lít giá 2.85 đô la. Nên mua loại nào? Trình bày hết cách nghĩ của em."],
      start: "The sizes are different, so first I find…",
      model: ["The sizes are different, so I find the price of one litre: I divide the price by the litres. 0.88 ÷ 0.4 = 2.20, 1.50 ÷ 0.75 = 2 and 2.85 ÷ 1.5 = 1.90 dollars. When I compare them, the big bottle is the cheapest. We need 6 ÷ 1.5 = 4 bottles. To multiply 4 × 2.85 in my head, I use 3 instead of 2.85: 12 − 4 × 0.15 = 11.40. So we pay 11.40 dollars.", "Các loại to nhỏ khác nhau, nên em tìm giá của một lít: lấy giá tiền chia cho số lít. 0.88 ÷ 0.4 = 2.20, 1.50 ÷ 0.75 = 2 và 2.85 ÷ 1.5 = 1.90 đô la. Khi so sánh thì chai to rẻ nhất. Ta cần 6 ÷ 1.5 = 4 chai. Để nhân nhẩm 4 × 2.85, em dùng số 3 thay cho 2.85: 12 − 4 × 0.15 = 11.40. Vậy phải trả 11.40 đô la."]
    },
    {
      id: "grow", icon: "🎈",
      q: ["\"Multiplying makes a number bigger, dividing makes it smaller.\" When is this true, and when is it false? Explain it to a younger child.", "\"Nhân thì số to lên, chia thì số nhỏ đi.\" Khi nào câu này đúng, khi nào sai? Giải thích cho một em nhỏ hơn hiểu."],
      start: "Take the number 8 and try…",
      model: ["It is true if the second number is more than 1. But if I multiply 8 by 0.9, I take less than one whole 8. A trick shows it: 8 × 0.9 = 8 − 0.8 = 7.2, and when I compare 7.2 with 8, it is smaller. Now I divide 8 by 0.5. I ask how many halves are in 8. There are 16, because every whole has two halves. So the answer is bigger, and below 1 everything turns round!", "Câu này đúng nếu số thứ hai lớn hơn 1. Nhưng nếu nhân 8 với 0.9 thì em lấy chưa đủ một lần 8. Có mẹo để thấy ngay: 8 × 0.9 = 8 − 0.8 = 7.2, so sánh với 8 thì nhỏ hơn. Giờ em chia 8 cho 0.5, tức là hỏi trong 8 có mấy nửa. Có 16 nửa, vì mỗi đơn vị có hai nửa. Nên kết quả lớn hơn, và với số dương nhỏ hơn 1 thì mọi thứ đảo ngược!"]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Make up a shopping, cooking or sports question with decimals. It must need at least two lessons of this unit. Then solve it and explain.", "Tự nghĩ ra một câu hỏi về mua sắm, nấu ăn hoặc thể thao có số thập phân, phải dùng ít nhất hai bài của chương này. Rồi giải và giải thích."],
      start: "In my kitchen there are…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
