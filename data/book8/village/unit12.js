// 🏮 The village of Maths 8, unit 12. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/12.1": {
    film: "m8-12-1",
    guess: {
      q: ["A toy car is 10 cm long. The real car is 4 m long. What is the ratio toy : real car?", "Chiếc ô tô đồ chơi dài 10 cm. Ô tô thật dài 4 m. Tỉ số đồ chơi : ô tô thật là bao nhiêu?"],
      choices: [
        { t: ["10 : 4, the numbers are already there", "10 : 4, có sẵn hai số rồi"] },
        { t: ["1 : 40", "1 : 40"], ok: true },
        { t: ["1 : 4, because the toy counts as 1", "1 : 4, vì đồ chơi tính là 1"] }
      ],
      after: ["10 : 4 would mean that the toy is longer than the real car! Use the same units first: 4 m is 400 cm. Then 10 : 400 is 1 : 40, so 40 toys in a line are as long as the real car.", "10 : 4 nghĩa là đồ chơi còn dài hơn cả ô tô thật! Phải đổi về cùng đơn vị trước: 4 m là 400 cm. Khi đó 10 : 400 là 1 : 40, tức là xếp 40 chiếc đồ chơi nối đuôi nhau thì dài bằng ô tô thật."]
    },
    recall: {
      q: ["A ratio has different units, or decimals in it. How do you write it in its simplest form?", "Một tỉ số có các đơn vị khác nhau, hoặc có số thập phân. Viết nó ở dạng tối giản thế nào?"],
      parts: [["change to the same units", "same unit", "cùng đơn vị", "cùng một đơn vị"], ["make whole numbers", "whole", "multiply", "số nguyên", "nhân"], ["divide every number", "divide", "chia"], ["by the highest common factor", "common factor", "hcf", "ước chung", "ưcln"]],
      model: ["Change everything to the same units. If there are decimals, multiply by 10 or 100 to get whole numbers. Then divide every number in the ratio by the highest common factor.", "Đổi tất cả về cùng đơn vị. Nếu có số thập phân, nhân với 10 hoặc 100 để được số nguyên. Rồi chia mọi số trong tỉ số cho ước chung lớn nhất."]
    },
    riddle: {
      q: ["Fold an A4 sheet in half, short edge to short edge. The small sheet has exactly the same shape as the big one. With a square sheet this does not work. What is the secret of A4?", "Gấp đôi tờ giấy A4, cạnh ngắn chập vào cạnh ngắn. Tờ nhỏ có hình dạng giống hệt tờ lớn. Giấy hình vuông thì không được như vậy. Bí mật của A4 là gì?"],
      a: ["The ratio of its sides! A4 is 297 mm by 210 mm, and 297 ÷ 210 is about 1.41. The half is 210 mm by 148.5 mm, and 210 ÷ 148.5 is about 1.41 too. So a page fits perfectly when you copy it at a smaller size. Try it with a ruler!", "Là tỉ số hai cạnh! A4 có kích thước 297 mm × 210 mm, và 297 ÷ 210 khoảng 1.41. Nửa tờ là 210 mm × 148.5 mm, và 210 ÷ 148.5 cũng khoảng 1.41. Nhờ vậy khi phô tô thu nhỏ, trang giấy vẫn vừa khít. Em lấy thước đo thử nhé!"]
    },
    teach: {
      says: [
        { t: ["3 : 5 is the same as 5 : 7, because I added 2 to both numbers.", "3 : 5 cũng bằng 5 : 7, vì tớ cộng 2 vào cả hai số."], bad: true },
        { t: ["40 minutes : 1 hour is the same as 2 : 3.", "40 phút : 1 giờ cũng bằng 2 : 3."] },
        { t: ["20 : 12 is the same as 5 : 3.", "20 : 12 cũng bằng 5 : 3."] }
      ],
      why: {
        q: ["But I did exactly the same thing to both numbers. That is fair!", "Nhưng tớ làm y như nhau với cả hai số mà. Thế là công bằng rồi!"],
        choices: [
          { t: ["You have to add a bigger number, then it works", "Phải cộng số lớn hơn thì mới đúng"], no: ["I added 100 and got 103 : 105. Now the two are almost equal. That is not 3 : 5 at all!", "Tớ cộng 100, được 103 : 105. Giờ hai bên gần bằng nhau rồi. Chẳng giống 3 : 5 chút nào!"] },
          { t: ["You only have to change the order: 7 : 5", "Chỉ cần đổi thứ tự: 7 : 5"], no: ["But then the first number is the bigger one. In 3 : 5 it is the smaller one!", "Nhưng thế thì số đầu lại lớn hơn. Trong 3 : 5 số đầu nhỏ hơn mà!"] },
          { t: ["Try it with 1 : 2. Add 2 to both: 3 : 4. The second is no longer double the first!", "Thử với 1 : 2 nhé. Cộng 2 vào cả hai: 3 : 4. Số sau không còn gấp đôi số trước nữa!"], ok: true }
        ]
      },
      tell: {
        q: ["Oh no, adding breaks it! Tell me again: what am I allowed to do with a ratio?", "Trời, cộng vào là hỏng mất! Giảng lại cho tớ nhé: được làm gì với một tỉ số?"],
        start: "If you have 3 : 5, you may…",
        parts: [["a ratio compares with times", "how many times", "double", "gấp"], ["multiply or divide both numbers", "multiply", "divide", "nhân", "chia"], ["by the same number", "same number", "cùng một số"]],
        model: ["A ratio says how many times bigger one thing is than the other. So I may multiply or divide both sides by the same number, like 3 : 5 = 6 : 10. But I may not add.", "Tỉ số cho biết thứ này gấp mấy lần thứ kia. Nên tớ được nhân hoặc chia cả hai vế với cùng một số, như 3 : 5 = 6 : 10. Nhưng không được cộng."]
      }
    }
  },
  "8/12.2": {
    film: "m7-12-2",
    guess: {
      q: ["You share 20 sweets with your sister like this: 1 for you, 3 for her, again and again until the bag is empty. How many do you get?", "Em chia 20 cái kẹo với em gái thế này: em 1 cái, em gái 3 cái, cứ thế cho đến khi hết túi. Em được mấy cái?"],
      choices: [
        { t: ["5 sweets", "5 cái"], ok: true },
        { t: ["About 7, because 20 ÷ 3 is about 7", "Khoảng 7 cái, vì 20 ÷ 3 khoảng 7"] },
        { t: ["10, because sharing means half each", "10 cái, vì chia là mỗi người một nửa"] }
      ],
      after: ["Each round takes 1 + 3 = 4 sweets. The bag has 20 ÷ 4 = 5 rounds, so you get 5 and your sister gets 15. That is sharing in the ratio 1 : 3.", "Mỗi lượt lấy đi 1 + 3 = 4 cái kẹo. Cả túi được 20 ÷ 4 = 5 lượt, nên em được 5 cái, em gái được 15 cái. Đó chính là chia theo tỉ số 1 : 3."]
    },
    recall: {
      q: ["Three people get some money in the ratio a : b : c. How do you find out how much each one gets?", "Ba người nhận một số tiền theo tỉ số a : b : c. Làm sao tìm được mỗi người nhận bao nhiêu?"],
      parts: [["add the numbers of the ratio", "add ", "total number", "cộng", "tổng số phần"], ["find the value of one part", "one part", "một phần"], ["multiply for each person", "multiply", "times", "nhân"], ["check the sum", "check", "kiểm tra"]],
      model: ["First add a, b and c to get the total number of parts. Divide the money by that total to find one part. Then multiply one part by each number in the ratio. To check, the shares together must give all the money.", "Đầu tiên cộng a, b và c để biết tổng số phần. Lấy số tiền chia cho tổng đó để tìm một phần. Rồi nhân một phần với từng số trong tỉ số. Để kiểm tra, gộp các phần lại phải được đúng số tiền ban đầu."]
    },
    riddle: {
      q: ["An old story: a father leaves 17 camels. The first child gets 1/2 of them, the second 1/3, the third 1/9. Nobody wants to cut a camel! A wise neighbour comes with her own camel. What does she do?", "Chuyện xưa: người cha để lại 17 con lạc đà. Con cả được 1/2, con thứ được 1/3, con út được 1/9. Chẳng ai muốn cắt lạc đà! Một bà hàng xóm thông thái dắt con lạc đà của mình tới. Bà làm gì?"],
      a: ["She lends it! Now there are 18: the children take 9, 6 and 2. That makes 17, and she rides home on her own camel. Why does it work? 1/2, 1/3 and 1/9 add up to only 17/18, not to a whole. In fact the camels are shared in the ratio 9 : 6 : 2.", "Bà cho mượn nó! Giờ có 18 con: ba người con lấy 9, 6 và 2 con. Tổng là 17, và bà lại cưỡi lạc đà của mình về nhà. Vì sao được? 1/2, 1/3 và 1/9 cộng lại chỉ bằng 17/18, chưa đủ một đàn. Thật ra đàn lạc đà được chia theo tỉ số 9 : 6 : 2."]
    },
    teach: {
      says: [
        { t: ["If we share in the ratio 2 : 5, there are 7 equal parts.", "Nếu chia theo tỉ số 2 : 5 thì có 7 phần bằng nhau."] },
        { t: ["$24 shared in the ratio 1 : 3 gives $6 and $18.", "$24 chia theo tỉ số 1 : 3 thì được $6 và $18."] },
        { t: ["If we share in the ratio 2 : 5, the second person always gets $3 more.", "Nếu chia theo tỉ số 2 : 5 thì người thứ hai luôn được nhiều hơn $3."], bad: true }
      ],
      why: {
        q: ["But 5 − 2 = 3. You cannot argue with that!", "Nhưng 5 − 2 = 3. Cái này thì cãi làm sao được!"],
        choices: [
          { t: ["It is $5 more, because the second number is 5", "Nhiều hơn $5, vì số thứ hai là 5"], no: ["I tried it with just $7: one gets $2, the other gets $5. That is not $5 more!", "Tớ thử với đúng $7: một người $2, người kia $5. Có nhiều hơn $5 đâu!"] },
          { t: ["It is 3 parts more, not $3. With $70, one part is $10: they get $20 and $50.", "Nhiều hơn 3 phần, không phải $3. Với $70, một phần là $10: hai người được $20 và $50."], ok: true },
          { t: ["Nobody gets more, because sharing means equal", "Không ai hơn ai, vì chia là phải đều"], no: ["If it is equal, why do we need the numbers 2 and 5 at all?", "Nếu chia đều thì cần gì đến hai số 2 và 5 nữa?"] }
        ]
      },
      tell: {
        q: ["Ah, parts are not dollars! Tell me again: how do I get from parts to dollars?", "À, phần không phải là đô la! Giảng lại cho tớ nhé: từ số phần ra số tiền thế nào?"],
        start: "First count all the…",
        parts: [["count all the parts", "altogether", "all the parts", "total", "tất cả", "tổng"], ["find what one part is worth", "one part", "một phần"], ["the difference grows with the money", "difference", "more money", "hiệu", "chênh"]],
        model: ["I count all the parts: 2 + 5 makes 7. Then I divide the money by 7, and that is one part. The difference is 3 parts, so with more money the difference in dollars gets bigger too.", "Tớ đếm tất cả số phần: 2 + 5 là 7. Rồi tớ lấy số tiền chia cho 7, được một phần. Hai người chênh nhau 3 phần, nên tiền càng nhiều thì số đô la chênh nhau cũng càng lớn."]
      }
    }
  },
  "8/12.3": {
    film: "paintmix",
    guess: {
      q: ["Glass A has 1 spoon of syrup and 3 spoons of water. Glass B has 2 spoons of syrup and 6 spoons of water. Which drink tastes sweeter?", "Cốc A có 1 thìa si-rô và 3 thìa nước. Cốc B có 2 thìa si-rô và 6 thìa nước. Cốc nào ngọt hơn?"],
      choices: [
        { t: ["Glass B, it has more syrup", "Cốc B, vì có nhiều si-rô hơn"] },
        { t: ["Glass A, it has less water", "Cốc A, vì có ít nước hơn"] },
        { t: ["They taste the same", "Hai cốc ngọt như nhau"], ok: true }
      ],
      after: ["In both glasses 1/4 of the drink is syrup: 1 spoon out of 4, or 2 spoons out of 8. Glass B has more to drink, but every sip tastes the same. The taste depends on the proportion, not on the amount.", "Ở cả hai cốc, si-rô chiếm 1/4: 1 thìa trong 4 thìa, hoặc 2 thìa trong 8 thìa. Cốc B nhiều hơn, nhưng mỗi ngụm đều ngọt như nhau. Vị ngọt phụ thuộc vào tỉ lệ, không phải vào lượng."]
    },
    recall: {
      q: ["You know the ratio of red to white in two paints. How do you find out which paint is the redder one?", "Em biết tỉ số đỏ : trắng của hai loại sơn. Làm sao biết loại nào đỏ hơn?"],
      parts: [["add the parts to get the whole", "whole", "total", "add ", "tổng", "toàn bộ"], ["write red as a fraction", "fraction", "phân số"], ["make them easy to compare", "denominator", "decimal", "percent", "mẫu", "thập phân", "phần trăm"], ["the bigger proportion wins", "bigger", "greater", "larger", "lớn hơn"]],
      model: ["For each paint, add the parts to get the whole. Write red as a fraction of the whole. Then use a common denominator, decimals or percentages to compare. The bigger fraction is the redder paint.", "Với mỗi loại sơn, cộng các phần để được tổng số phần. Viết phần đỏ thành phân số của tổng. Rồi quy đồng mẫu, hoặc đổi ra số thập phân hay phần trăm để so sánh. Phân số lớn hơn là sơn đỏ hơn."]
    },
    riddle: {
      q: ["Imagine 100 kg of cucumbers, and 99% of that is water. They dry a little in the sun, and now 98% is water. What do they weigh now? (No, not 99 kg!)", "Tưởng tượng có 100 kg dưa chuột, 99% trong đó là nước. Phơi nắng hơi khô đi, giờ nước chiếm 98%. Bây giờ chúng nặng bao nhiêu? (Không phải 99 kg đâu!)"],
      a: ["Only 50 kg! At first there is 99 kg of water and 1 kg of everything else. That 1 kg does not dry away. Afterwards it is 2% of the weight, and if 2% is 1 kg, then 100% is 50 kg. The ratio water : rest went from 99 : 1 to 49 : 1, so half the weight is gone.", "Chỉ còn 50 kg! Lúc đầu có 99 kg nước và 1 kg phần còn lại. 1 kg đó không bay hơi. Về sau nó chiếm 2% khối lượng, mà 2% là 1 kg thì 100% là 50 kg. Tỉ số nước : phần còn lại đi từ 99 : 1 xuống 49 : 1, nên mất hẳn một nửa khối lượng."]
    },
    teach: {
      says: [
        { t: ["2/7 of my beads are red and the rest are blue, so red : blue = 2 : 5.", "2/7 số hạt của tớ màu đỏ, còn lại màu xanh, nên đỏ : xanh = 2 : 5."] },
        { t: ["My beads are red : blue = 3 : 4, so 3/4 of them are red.", "Chuỗi hạt của tớ có đỏ : xanh = 3 : 4, nên 3/4 số hạt màu đỏ."], bad: true },
        { t: ["If red : blue = 1 : 4, then 20% of the beads are red.", "Nếu đỏ : xanh = 1 : 4 thì 20% số hạt màu đỏ."] }
      ],
      why: {
        q: ["But 3 : 4 and 3/4 have the same numbers. They must be the same thing!", "Nhưng 3 : 4 với 3/4 cùng hai số đó mà. Chắc chắn là một chứ!"],
        choices: [
          { t: ["The 4 counts only the blue beads. All the beads are 3 + 4 = 7 parts, so red is 3/7.", "Số 4 chỉ đếm hạt xanh. Tất cả là 3 + 4 = 7 phần, nên đỏ chiếm 3/7."], ok: true },
          { t: ["It is 4/3, because there is more blue than red", "Phải là 4/3, vì xanh nhiều hơn đỏ"], no: ["4/3 is more than the whole necklace! Where do I get the extra beads?", "4/3 là nhiều hơn cả chuỗi hạt! Tớ lấy đâu ra hạt thừa?"] },
          { t: ["It is 1/2, because there are two colours", "Phải là 1/2, vì có hai màu"], no: ["Then red and blue would be equal. But I have 3 red for every 4 blue!", "Thế thì đỏ với xanh bằng nhau. Nhưng cứ 3 hạt đỏ tớ lại có 4 hạt xanh mà!"] }
        ]
      },
      tell: {
        q: ["So that is why it felt like too much red! Tell me again: how do I turn a ratio into a fraction?", "Hèn gì tớ thấy đỏ nhiều quá! Giảng lại cho tớ nhé: làm sao đổi tỉ số thành phân số?"],
        start: "A fraction compares a part with…",
        parts: [["a ratio compares part with part", "other part", "other colour", "phần kia", "màu kia"], ["a fraction compares with the whole", "whole", "altogether", "toàn bộ", "tất cả"], ["add the parts for the bottom number", "add ", "denominator", "cộng", "mẫu số"]],
        model: ["A ratio compares one colour with the other colour. A fraction compares it with the whole necklace. So I add the parts first: 3 and 4 make 7, and 3/7 of the beads are red.", "Tỉ số so sánh màu này với màu kia. Phân số so sánh với toàn bộ chuỗi hạt. Nên tớ cộng các phần trước: 3 với 4 là 7, và 3/7 số hạt màu đỏ."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/12"] = {
  parts: [
    { sec: "12.1", name: ["simplifying ratios", "rút gọn tỉ số"], words: ["simplif", "simplest", "same unit", "common factor", "rút gọn", "tối giản", "cùng đơn vị", "ước chung"], ask: ["Can you write the ratio with smaller numbers?", "Có thể viết tỉ số đó bằng những số nhỏ hơn không?"] },
    { sec: "12.2", name: ["sharing in a ratio", "chia theo tỉ số"], words: ["one part", "each part", "equal parts", "parts altogether", "một phần", "mỗi phần", "tổng số phần", "phần bằng nhau"], ask: ["How many equal pieces are there, and how big is each?", "Có bao nhiêu mảnh bằng nhau, mỗi mảnh lớn bao nhiêu?"] },
    { sec: "12.3", name: ["proportion", "tỉ lệ trong toàn thể"], words: ["fraction", "proportion", "percent", "of the whole", "phân số", "tỉ lệ", "phần trăm", "toàn bộ"], ask: ["How much of everything is that?", "Cái đó chiếm bao nhiêu trong tất cả?"] }
  ],
  tasks: [
    {
      id: "party", icon: "🍹",
      q: ["Your recipe: 400 ml of juice with 1 litre of water. You need 14 litres for a party. A friend mixes juice and water 1 : 3. Plan your drink, and find out whose drink is stronger.", "Công thức của em: 400 ml nước ép với 1 lít nước. Em cần 14 lít cho buổi tiệc. Một bạn pha nước ép và nước theo tỉ số 1 : 3. Hãy lên kế hoạch pha, và tìm xem đồ uống của ai đậm hơn."],
      start: "First I change the litre into…",
      model: ["First I use the same units: 400 ml to 1000 ml is 2 : 5 in its simplest form. So there are 7 equal parts, and because 14 ÷ 7 = 2, one part is 2 litres. I need 4 litres of juice and 10 litres of water. To compare, I need the fraction of juice. Mine has 2/7, about 29%. My friend's has 1/4, which is 25%, so my drink is stronger.", "Trước tiên tớ đổi về cùng đơn vị: 400 ml với 1000 ml rút gọn là 2 : 5. Vậy có 7 phần bằng nhau, và vì 14 ÷ 7 = 2 nên một phần là 2 lít. Tớ cần 4 lít nước ép và 10 lít nước. Để so sánh, tớ cần phân số chỉ phần nước ép. Của tớ là 2/7, khoảng 29%. Của bạn là 1/4, tức 25%, nên đồ uống của tớ đậm hơn."]
    },
    {
      id: "fair", icon: "⚖️",
      q: ["Two friends wash cars and earn $55. One works 1 hour 45 minutes, the other works 60 minutes. Is half each fair? Explain your idea of fair with this unit.", "Hai bạn rửa xe và kiếm được $55. Một bạn làm 1 giờ 45 phút, bạn kia làm 60 phút. Chia đôi có công bằng không? Dùng kiến thức của chương để giải thích thế nào là công bằng."],
      start: "I think fair means…",
      model: ["Half each is fair only if both work for the same time. Here I use the same units: 105 minutes to 60 minutes, which simplifies to 7 : 4. So there are 11 equal parts, and one part is $5. Then the first friend gets $35 and the second gets $20. I can check it with fractions: the first did 7/11 of the work, and 7/11 of $55 is $35. So this is fair, because pay and work have the same proportion.", "Chia đôi chỉ công bằng nếu hai bạn làm cùng thời gian. Ở đây tớ đổi về cùng đơn vị: 105 phút với 60 phút, rút gọn thành 7 : 4. Vậy có 11 phần bằng nhau, một phần là $5. Bạn đầu được $35, bạn sau được $20. Tớ kiểm tra bằng phân số: bạn đầu làm 7/11 công việc, mà 7/11 của $55 là $35. Thế là công bằng, vì tiền và công có cùng tỉ lệ."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent your own recipe, paint colour or team with a ratio in it. Ask a question that needs at least two lessons of this unit, then solve it and explain.", "Tự nghĩ ra một công thức nấu ăn, màu sơn hoặc đội nhóm có tỉ số. Đặt một câu hỏi cần ít nhất hai bài của chương này, rồi giải và giải thích."],
      start: "In my recipe, the ratio is…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
