// 🏮 The village of Maths 8, unit 13. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/13.1": {
    film: "m8-13-1",
    guess: {
      q: ["A drawer has 2 red socks and 2 blue socks. It is dark, and you take two socks. What is more likely?", "Ngăn kéo có 2 chiếc tất đỏ và 2 chiếc tất xanh. Trời tối, em lấy bừa hai chiếc. Khả năng nào cao hơn?"],
      choices: [
        { t: ["Two socks of the same colour", "Hai chiếc cùng màu"] },
        { t: ["Both are equally likely, because there are 2 of each colour", "Hai khả năng như nhau, vì mỗi màu có 2 chiếc"] },
        { t: ["Two socks of different colours", "Hai chiếc khác màu"], ok: true }
      ],
      after: ["Imagine you hold one sock. Three socks are left, and only 1 of them has the same colour. So the probability of a match is 1/3, and of no match 2/3. Listing what can happen is safer than a feeling!", "Hãy tưởng tượng em đã cầm một chiếc. Còn lại ba chiếc, và chỉ 1 chiếc cùng màu. Vậy xác suất cùng màu là 1/3, khác màu là 2/3. Liệt kê những gì có thể xảy ra chắc chắn hơn là đoán theo cảm giác!"]
    },
    recall: {
      q: ["Two things happen together, like a coin and a spinner. How do you work out the probability of an event, and of this event NOT happening?", "Hai việc xảy ra cùng lúc, ví dụ tung đồng xu và quay con quay. Tính xác suất của một biến cố thế nào, và xác suất nó KHÔNG xảy ra thì sao?"],
      parts: [["list all outcomes", "list", "table", "tree", "liệt kê", "bảng", "sơ đồ"], ["they are equally likely", "equally likely", "đồng khả năng"], ["count the ones you want", "count", "đếm", "thuận lợi"], ["divide by the total", "divide", "out of", "÷", "chia"], ["not happening: 1 minus it", "from 1", "1 minus", "1 −", "lấy 1 trừ"]],
      model: ["List all the outcomes in a table or a tree diagram. If they are equally likely, count the ones you want and divide by the total. For \"not happening\", subtract the probability from 1.", "Liệt kê mọi kết quả bằng bảng hoặc sơ đồ cây. Nếu chúng đồng khả năng, đếm số kết quả mình muốn rồi chia cho tổng số kết quả. Với \"không xảy ra\", lấy 1 trừ đi xác suất đó."]
    },
    riddle: {
      q: ["There are 30 people at a party. Do you think two of them have the same birthday (same day and month)? Is it likely or not?", "Một bữa tiệc có 30 người. Theo em, có hai người trùng ngày sinh (cùng ngày, cùng tháng) không? Khả năng cao hay thấp?"],
      a: ["Very likely: the probability is about 70%! A year has 365 days, but 30 people make 435 different pairs, and each pair is a chance. It is easiest to find the probability that nobody matches, about 30%, and subtract it from 1. Ask in your class!", "Khả năng cao đấy: xác suất khoảng 70%! Một năm có 365 ngày, nhưng 30 người tạo thành 435 cặp khác nhau, và mỗi cặp là một cơ hội. Cách dễ nhất là tính xác suất không ai trùng ai, khoảng 30%, rồi lấy 1 trừ đi. Em thử hỏi ở lớp xem!"]
    },
    teach: {
      says: [
        { t: ["With two dice, the probability of a total of 1 is 0.", "Gieo hai xúc xắc, xác suất để tổng bằng 1 là 0."] },
        { t: ["Two dice give 11 totals, from 2 to 12. So the probability of a total of 12 is 1/11.", "Hai xúc xắc cho 11 tổng, từ 2 đến 12. Vậy xác suất để tổng bằng 12 là 1/11."], bad: true },
        { t: ["If the probability of rain is 0.35, the probability of no rain is 0.65.", "Nếu xác suất có mưa là 0.35 thì xác suất không mưa là 0.65."] }
      ],
      why: {
        q: ["But I counted them: 2, 3, 4, … up to 12. There are 11 totals, and 12 is one of them!", "Nhưng tớ đếm rồi: 2, 3, 4, … đến 12. Có 11 tổng, và 12 là một trong số đó!"],
        choices: [
          { t: ["There are 12 totals, so it is 1/12", "Có 12 tổng, nên là 1/12"], no: ["12 totals? Then show me how two dice can make 1!", "12 tổng á? Thế bạn chỉ tớ xem hai xúc xắc ra tổng bằng 1 kiểu gì!"] },
          { t: ["12 comes only from 6 and 6, but 7 comes in 6 different ways. The totals are not equally likely.", "12 chỉ có từ 6 và 6, còn 7 có tới 6 cách khác nhau. Các tổng không đồng khả năng."], ok: true },
          { t: ["12 is rare because it is the biggest number", "12 hiếm vì nó là số lớn nhất"], no: ["Because it is big? But a total of 2 is small, and it is just as rare!", "Vì nó lớn á? Nhưng tổng bằng 2 nhỏ xíu mà cũng hiếm y như thế!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find the right probability for a total of two dice?", "Giảng lại cho tớ nhé: làm sao tìm đúng xác suất cho tổng của hai xúc xắc?"],
        start: "Draw a table with 6 rows and…",
        parts: [["all 36 outcomes", "36 outcomes", "table", "6 × 6", "36 kết quả", "bảng"], ["count the ways to get the total", "ways", "count", "đếm", "mấy cách", "bao nhiêu cách"], ["totals are not equally likely", "equally likely", "not the same chance", "đồng khả năng"]],
        model: ["I make a table with all 36 outcomes, because those are equally likely. The totals are not. Then I count how many ways give my total, and divide by 36. For 12 there is only one way: 1/36.", "Tớ lập bảng có đủ 36 kết quả, vì các kết quả này đồng khả năng, còn các tổng thì không. Rồi tớ đếm xem có mấy cách ra tổng cần tìm, và chia cho 36. Với tổng 12 chỉ có một cách: 1/36."]
      }
    }
  },
  "8/13.2": {
    film: "m8-13-2",
    guess: {
      q: ["You win a prize if at least 70% of your coin throws are heads. The coin is fair. Would you rather throw 10 times or 1000 times?", "Em được thưởng nếu ít nhất 70% số lần tung đồng xu ra mặt ngửa. Đồng xu cân đối. Em nên chọn tung 10 lần hay 1000 lần?"],
      choices: [
        { t: ["10 times", "10 lần"], ok: true },
        { t: ["1000 times: I get more chances", "1000 lần: em có nhiều cơ hội hơn"] },
        { t: ["It does not matter: it is the same coin", "Thế nào cũng được: vẫn là đồng xu đó"] }
      ],
      after: ["With 10 throws, 7 or more heads happens about 1 time in 6: a few throws can be far from one half. With 1000 throws the result stays close to 50%, so 70% is almost impossible.", "Với 10 lần tung, khoảng 1 trên 6 trường hợp sẽ có từ 7 mặt ngửa trở lên: tung ít thì kết quả có thể lệch xa một nửa. Với 1000 lần, kết quả luôn ở gần 50%, nên 70% gần như không thể xảy ra."]
    },
    recall: {
      q: ["You can find a probability by thinking or by trying. What is the difference, and when are the two answers nearly the same?", "Có thể tìm xác suất bằng suy luận hoặc bằng cách làm thử. Hai cách khác nhau thế nào, và khi nào hai kết quả gần như nhau?"],
      parts: [["thinking: theoretical", "theoretical", "equally likely", "lý thuyết", "lí thuyết", "đồng khả năng"], ["trying: experimental", "experiment", "thực nghiệm", "thí nghiệm"], ["how often it happened ÷ number of trials", "divide", "÷", "out of", "chia"], ["many trials bring them together", "many trials", "more trials", "closer", "nhiều lần", "càng gần"]],
      model: ["Theoretical probability comes from equally likely outcomes. Experimental probability comes from results: divide how often it happened by the number of trials. With more trials, the two numbers get closer.", "Xác suất lý thuyết dựa vào các kết quả đồng khả năng. Xác suất thực nghiệm dựa vào kết quả thật: lấy số lần xảy ra chia cho số lần thử. Thử càng nhiều lần, hai số càng gần nhau."]
    },
    riddle: {
      q: ["Can you find the number pi by dropping toothpicks on the floor, without any circle?", "Em có thể tìm ra số π bằng cách thả tăm xuống sàn, không cần hình tròn nào không?"],
      a: ["Yes! Draw parallel lines. The gaps are as wide as a toothpick is long. Drop toothpicks many times. In theory, one crosses a line with probability 2 ÷ π, about 0.64. So 2 divided by your experimental probability is close to π! The problem is from the 1700s, by Buffon.", "Được! Kẻ các đường thẳng song song, cách nhau đúng bằng chiều dài que tăm. Thả tăm thật nhiều lần. Theo lý thuyết, xác suất que tăm cắt một đường kẻ là 2 ÷ π, khoảng 0.64. Vậy lấy 2 chia cho xác suất thực nghiệm, em được số gần π! Bài toán này của Buffon, từ thế kỷ 18."]
    },
    teach: {
      says: [
        { t: ["If I throw a fair dice 300 times, I expect about 50 sixes.", "Gieo xúc xắc cân đối 300 lần, tớ kỳ vọng khoảng 50 lần ra mặt 6."] },
        { t: ["You and I do the same experiment. We can get different experimental probabilities.", "Bạn và tớ làm cùng một thí nghiệm. Xác suất thực nghiệm của hai đứa có thể khác nhau."] },
        { t: ["My fair coin shows heads 5 times in a row. So tails is more likely now.", "Đồng xu cân đối của tớ ra ngửa 5 lần liền. Vậy lần này dễ ra sấp hơn."], bad: true }
      ],
      why: {
        q: ["But in the long run half of the throws are tails. So tails must catch up now!", "Nhưng về lâu dài thì một nửa số lần là sấp. Vậy bây giờ sấp phải đuổi kịp chứ!"],
        choices: [
          { t: ["Heads is more likely now, because the coin is on a lucky run", "Giờ dễ ra ngửa hơn, vì đồng xu đang gặp vận may"], no: ["Lucky? It is a piece of metal. How does it know that it is winning?", "Vận may á? Nó là miếng kim loại mà. Sao nó biết là nó đang thắng?"] },
          { t: ["The coin has no memory, so the next throw is still 1/2. Later, hundreds of throws hide those 5 heads.", "Đồng xu không có trí nhớ, nên lần tiếp theo vẫn là 1/2. Sau này hàng trăm lần tung sẽ làm 5 lần ngửa kia chìm đi."], ok: true },
          { t: ["After 5 heads in a row, a coin cannot be fair", "Ra ngửa 5 lần liền thì đồng xu không thể cân đối"], no: ["Cannot? The probability is 1/32. If everybody in my class tries, it may well happen to someone!", "Không thể á? Xác suất là 1/32. Cả lớp tớ cùng tung thì rất có thể có bạn gặp!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what can I say about the next throw, and what about a thousand throws?", "Giảng lại cho tớ nhé: tớ nói được gì về lần tung tiếp theo, và về một nghìn lần tung?"],
        start: "The coin does not know what happened before, so…",
        parts: [["the coin has no memory", "memory", "remember", "trí nhớ", "không nhớ"], ["the next throw is still 1/2", "1/2", "one half", "một nửa"], ["many throws come close to the theory", "close to", "closer", "gần với", "gần bằng", "càng gần"]],
        model: ["The coin has no memory. For the next throw, the probability of tails is still 1/2. But when I throw it a thousand times, my experimental probability is usually close to the theoretical one.", "Đồng xu không có trí nhớ. Với lần tung tiếp theo, xác suất ra sấp vẫn là 1/2. Nhưng khi tung một nghìn lần, xác suất thực nghiệm của tớ thường gần với xác suất lý thuyết."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/13"] = {
  parts: [
    { sec: "13.1", name: ["calculating probabilities", "tính xác suất"], words: ["outcome", "equally likely", "theoretical", " table", " list", "from 1", "đồng khả năng", "lý thuyết", "lí thuyết", "liệt kê", "bảng", "kết quả có thể"], ask: ["What can happen? Are all these outcomes equally likely?", "Những gì có thể xảy ra? Các kết quả đó có đồng khả năng không?"] },
    { sec: "13.2", name: ["experiments and expected numbers", "thực nghiệm và số lần kỳ vọng"], words: ["experiment", "trial", "expect", "in practice", "many times", "thực nghiệm", "thí nghiệm", "lần thử", "kỳ vọng", "kì vọng", "nhiều lần"], ask: ["What happens when you really try it, again and again?", "Khi em làm thử thật, hết lần này đến lần khác, thì sao?"] }
  ],
  tasks: [
    {
      id: "fair", icon: "🎪",
      q: ["At your school fair, a player throws two dice and wins a sweet if at least one of them shows a 6. 360 people will play. How many sweets should you bring? And how could you notice that a dice is not fair?", "Ở hội chợ của trường, người chơi gieo hai xúc xắc và được một cái kẹo nếu có ít nhất một mặt 6. Sẽ có 360 người chơi. Em nên mang bao nhiêu kẹo? Và làm sao em nhận ra một xúc xắc không cân đối?"],
      start: "First I make a table of everything that can happen with two dice…",
      model: ["I make a table with 36 equally likely outcomes. 11 of them have at least one 6, so the theoretical probability is 11/36. If 360 people play, then I expect about 110 winners. I bring some extra sweets, because an experiment never follows the theory exactly. But if 180 people win, that is far too many. Then I test each dice many times: when one of them shows a 6 much more often than 1/6 of the throws, it is probably not fair.", "Em lập bảng gồm 36 kết quả đồng khả năng. 11 kết quả có ít nhất một mặt 6, nên xác suất lý thuyết là 11/36. Nếu có 360 người chơi thì em kỳ vọng khoảng 110 người thắng. Em mang dư một ít kẹo, vì thực nghiệm không bao giờ khớp hẳn với lý thuyết. Nhưng nếu 180 người thắng thì nhiều quá mức. Khi đó em gieo thử từng xúc xắc thật nhiều lần: nếu một con ra mặt 6 nhiều hơn hẳn 1/6 số lần gieo thì có lẽ nó không cân đối."]
    },
    {
      id: "hands", icon: "✂️",
      q: ["Is \"rock, paper, scissors\" a fair game? Show it by thinking, then explain how you would test it with a friend, and why the two answers may be different.", "\"Oẳn tù tì\" (búa, kéo, bao) có phải trò chơi công bằng không? Hãy chứng tỏ bằng suy luận, rồi nói em sẽ thử với bạn thế nào, và vì sao hai kết quả có thể khác nhau."],
      start: "I can show three things and my friend can show three things, so…",
      model: ["I list what can happen: 3 choices for me times 3 for my friend makes 9 outcomes. If they are equally likely, then I win in 3, lose in 3 and draw in 3, so each probability is 1/3. That is fair. In an experiment of 90 games I expect about 30 wins. But my result may be different, because 90 games are not very many, and because people do not choose at random: when my friend loves rock, paper wins more often.", "Em liệt kê những gì có thể xảy ra: em có 3 cách, bạn có 3 cách, nhân lại được 9 kết quả. Nếu chúng đồng khả năng thì em thắng 3, thua 3, hòa 3, nên mỗi xác suất là 1/3. Như vậy là công bằng. Làm thí nghiệm 90 ván, em kỳ vọng thắng khoảng 30 ván. Nhưng kết quả thật có thể khác, vì 90 ván chưa nhiều lắm, và vì người chơi không chọn ngẫu nhiên: nếu bạn em mê ra búa thì bao sẽ thắng nhiều hơn."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent a game with dice, coins or cards. Work out the probability of winning, then play it many times. Do the two numbers agree? Explain.", "Tự nghĩ ra một trò chơi với xúc xắc, đồng xu hoặc lá bài. Tính xác suất thắng, rồi chơi thật nhiều lần. Hai con số có khớp nhau không? Giải thích."],
      start: "In my game you win if…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
