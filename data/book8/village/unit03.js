// 🏮 The village of Maths 8, unit 3. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/3.1": {
    film: null,
    guess: {
      q: ["A bucket holds 3 litres of water. You empty it with a small spoon that takes 0.01 litres each time. How many spoons of water is that?", "Một cái xô đựng 3 lít nước. Em múc hết nước bằng một chiếc thìa nhỏ, mỗi lần được 0.01 lít. Phải múc bao nhiêu thìa?"],
      choices: [
        { t: ["0.03, because dividing makes numbers smaller", "0.03, vì phép chia làm số nhỏ đi"] },
        { t: ["30", "30"] },
        { t: ["300", "300"], ok: true }
      ],
      after: ["0.01 is one hundredth, so one litre is 100 spoons, and 3 litres are 300 spoons. Dividing by 0.01 is the same as multiplying by 100. The smaller the spoon, the more times you need it!", "0.01 là một phần trăm, nên một lít là 100 thìa, và 3 lít là 300 thìa. Chia cho 0.01 cũng như nhân với 100. Thìa càng nhỏ thì càng phải múc nhiều lần!"]
    },
    recall: {
      q: ["How can you multiply and divide by 0.1 and 0.01 in your head? Give the four rules.", "Làm sao nhân và chia nhẩm với 0.1 và 0.01? Nêu bốn quy tắc."],
      parts: [["× 0.1 is ÷ 10", "dividing by 10", "divide by 10", "÷ 10", "chia cho 10"], ["× 0.01 is ÷ 100", "dividing by 100", "divide by 100", "÷ 100", "chia cho 100"], ["÷ 0.1 is × 10", "multiplying by 10", "multiply by 10", "× 10", "nhân với 10"], ["÷ 0.01 is × 100", "multiplying by 100", "multiply by 100", "× 100", "nhân với 100"]],
      model: ["Multiplying by 0.1 is the same as dividing by 10, and multiplying by 0.01 is dividing by 100. Dividing by 0.1 is multiplying by 10, and dividing by 0.01 is multiplying by 100.", "Nhân với 0.1 cũng như chia cho 10, nhân với 0.01 cũng như chia cho 100. Chia cho 0.1 cũng như nhân với 10, chia cho 0.01 cũng như nhân với 100."]
    },
    riddle: {
      q: ["One sheet of paper is much too thin for your ruler. How can you still measure its thickness with that ruler?", "Một tờ giấy mỏng quá, thước kẻ không đo nổi. Làm sao vẫn dùng chính cái thước đó để đo độ dày của nó?"],
      a: ["Measure many sheets at once! 100 sheets of normal printer paper are about 1 cm thick, which is 10 mm. Multiply by 0.01, because you want one hundredth: one sheet is about 0.1 mm. Try it with a thick book: two pages are one sheet.", "Đo nhiều tờ cùng lúc! 100 tờ giấy in thường dày khoảng 1 cm, tức là 10 mm. Nhân với 0.01, vì em cần một phần trăm: một tờ dày khoảng 0.1 mm. Em thử với một cuốn sách dày nhé: hai trang là một tờ."]
    },
    teach: {
      says: [
        { t: ["7 ÷ 0.1 = 70", "7 ÷ 0.1 = 70"] },
        { t: ["5 × 0.01 = 0.5", "5 × 0.01 = 0.5"], bad: true },
        { t: ["90 × 0.1 = 9", "90 × 0.1 = 9"] }
      ],
      why: {
        q: ["But 0.01 has only one zero after the point. One zero, one step!", "Nhưng sau dấu chấm của 0.01 chỉ có một số 0. Một số 0 thì một bước chứ!"],
        choices: [
          { t: ["0.01 is one hundredth, so it is 5 ÷ 100, and that is two steps", "0.01 là một phần trăm, nên đó là 5 ÷ 100, tức là hai bước"], ok: true },
          { t: ["0.01 has three digits, so you need three steps", "0.01 có ba chữ số, nên phải ba bước"], no: ["Then 0.1 has two digits and needs two steps? But 5 × 0.1 = 0.5, just one step!", "Thế 0.1 có hai chữ số thì hai bước à? Nhưng 5 × 0.1 = 0.5, chỉ một bước thôi!"] },
          { t: ["Multiplying can never make a number smaller", "Phép nhân không bao giờ làm số nhỏ đi"], no: ["Never? 10 × 0.5 is half of 10, so it is 5!", "Không bao giờ á? 10 × 0.5 là một nửa của 10, tức là 5!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what happens to 5 when I multiply it by 0.01?", "Giảng lại cho tớ nhé: nhân 5 với 0.01 thì chuyện gì xảy ra?"],
        start: "Do not count the zeros. Think of 0.01 as…",
        parts: [["0.01 is one hundredth", "hundredth", "1/100", "phần trăm"], ["so divide by 100", "divide by 100", "dividing by 100", "÷ 100", "chia cho 100"], ["the digits move two places", "two places", "two steps", "2 places", "2 steps", "hai bước", "hai hàng"]],
        model: ["0.01 is one hundredth, so I divide by 100. The digits move two places, and 5 becomes 0.05.", "0.01 là một phần trăm, nên tớ chia cho 100. Các chữ số dịch đi hai hàng, và 5 thành 0.05."]
      }
    }
  },
  "8/3.2": {
    film: null,
    guess: {
      q: ["A museum guide says: \"This bone is 70 000 003 years old. When I started here, it was 70 000 000 years old, and that was 3 years ago.\" What is funny about this?", "Cô hướng dẫn viên bảo tàng nói: \"Khúc xương này 70 000 003 tuổi. Lúc tôi mới vào làm nó 70 000 000 tuổi, mà đó là 3 năm trước.\" Câu này buồn cười ở đâu?"],
      choices: [
        { t: ["Nothing: 3 years have passed, so the sum is right", "Không có gì: 3 năm đã trôi qua nên cộng thế là đúng"] },
        { t: ["70 000 000 is only a rounded number, so 3 years do not matter", "70 000 000 chỉ là số đã làm tròn, nên 3 năm chẳng đáng kể"], ok: true },
        { t: ["She should say 73 million years", "Phải nói là 73 triệu năm mới đúng"] }
      ],
      after: ["Nobody knows the age to the exact year. Only the first digits tell us something; the zeros just show how big the number is. This lesson gives a name to the digits that count: significant figures.", "Không ai biết tuổi của nó chính xác đến từng năm. Chỉ những chữ số đầu cho ta thông tin, các số 0 chỉ cho biết số lớn cỡ nào. Bài này đặt tên cho những chữ số đáng tin: chữ số có nghĩa."]
    },
    recall: {
      q: ["How do you round a number to 2 significant figures? Think of a big number and of a tiny one.", "Làm tròn một số đến 2 chữ số có nghĩa thế nào? Nghĩ đến cả số rất lớn và số rất nhỏ."],
      parts: [["start at the first digit that is not zero", "not zero", "not 0", "non-zero", "khác 0"], ["look at the next digit", "next digit", "to the right", "bên phải", "tiếp theo"], ["5 or more: round up", "5 or more", "round up", "từ 5 trở lên", "làm tròn lên", "tăng"], ["zeros keep the size of the number", "zeros", "size", "số 0 giữ", "các số 0", "thêm số 0", "độ lớn"]],
      model: ["I start at the first digit that is not zero and keep two digits. Then I look at the next digit: 5 or more means round up. In a big number I write zeros so that it keeps its size.", "Em bắt đầu từ chữ số đầu tiên khác 0 và giữ hai chữ số. Rồi em nhìn chữ số bên phải: từ 5 trở lên thì làm tròn lên. Với số lớn, em viết thêm các số 0 để giữ đúng độ lớn."]
    },
    riddle: {
      q: ["In the 1850s people measured the highest mountain in the world. The story says they got exactly 29 000 feet, but they wrote 29 002. Why?", "Những năm 1850, người ta đo ngọn núi cao nhất thế giới. Chuyện kể rằng họ tính ra đúng 29 000 feet, nhưng lại ghi 29 002. Vì sao?"],
      a: ["They were afraid that people would think 29 000 was only a rough, rounded number! Two extra feet made it look exact. Today we write Everest's height as about 8849 m. A number with many zeros makes us ask: is it exact or rounded?", "Họ sợ mọi người tưởng 29 000 chỉ là số làm tròn cho tiện! Thêm 2 feet thì trông mới chính xác. Ngày nay ta ghi núi Everest cao khoảng 8849 m. Gặp số có nhiều số 0, ta nên hỏi: số đúng hay số đã làm tròn?"]
    },
    teach: {
      says: [
        { t: ["0.6007 has two significant figures, because zeros do not count.", "0.6007 có hai chữ số có nghĩa, vì số 0 không tính."], bad: true },
        { t: ["0.052 has two significant figures.", "0.052 có hai chữ số có nghĩa."] },
        { t: ["6180 rounded to 1 significant figure is 6000.", "6180 làm tròn đến 1 chữ số có nghĩa là 6000."] }
      ],
      why: {
        q: ["But in 0.052 we skip the zeros. A zero is nothing, so why count it here?", "Nhưng ở 0.052 ta bỏ qua các số 0 mà. Số 0 là không có gì, sao ở đây lại tính?"],
        choices: [
          { t: ["Every zero counts, wherever it stands", "Số 0 nào cũng tính, đứng ở đâu cũng vậy"], no: ["0.006 km has four then? But it is 6 m, and that has only one!", "Thế 0.006 km có bốn à? Nhưng nó là 6 m, chỉ có một thôi!"] },
          { t: ["It has four, because there are four digits after the point", "Nó có bốn, vì sau dấu chấm có bốn chữ số"], no: ["Then 0.0006 has four as well? I see only a 6 there!", "Thế 0.0006 cũng có bốn à? Tớ chỉ thấy mỗi số 6!"] },
          { t: ["Zeros at the front only show the place. These two stand after the 6, so they tell us something", "Số 0 đứng đầu chỉ để giữ chỗ. Hai số 0 này đứng sau số 6 nên cho ta thông tin"], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: which digits of 0.6007 count, and why?", "Giảng lại cho tớ nhé: những chữ số nào của 0.6007 được tính, và vì sao?"],
        start: "Go from left to right and stop at…",
        parts: [["zeros at the front do not count", "front", "at the start", "đứng đầu"], ["start at the first digit that is not zero", "not zero", "not 0", "non-zero", "first 6", "start at the 6", "start at 6", "khác 0", "từ số 6"], ["zeros in between count", "between", "middle", "after the 6", "ở giữa", "nằm giữa"]],
        model: ["I skip the zeros at the front and start at the first digit that is not zero, the 6. From there every digit counts, also the zeros between 6 and 7. So there are four.", "Tớ bỏ qua số 0 đứng đầu và bắt đầu từ chữ số đầu tiên khác 0, là số 6. Từ đó chữ số nào cũng tính, kể cả các số 0 nằm giữa 6 và 7. Vậy có bốn chữ số."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/3"] = {
  parts: [
    { sec: "3.1", name: ["× and ÷ by 0.1 and 0.01", "nhân, chia với 0.1 và 0.01"], words: [" 0 1 ", " 0 01 ", "tenth", "hundredth", "divide by 10", "dividing by 10", "multiply by 10", "multiplying by 10", "phần mười", "phần trăm", "chia cho 10", "nhân với 10"], ask: ["What happens to each digit when you multiply or divide?", "Khi nhân hoặc chia, mỗi chữ số đi đâu?"] },
    { sec: "3.2", name: ["rounding", "làm tròn"], words: ["rounded", "rounding", " round ", "estimat", "significant", "làm tròn", "ước lượng", "chữ số có nghĩa"], ask: ["Do you need every digit, or is a simpler number enough?", "Em có cần mọi chữ số không, hay một số đơn giản hơn là đủ?"] }
  ],
  tasks: [
    {
      id: "tap", icon: "🚰",
      q: ["A tap drips. Every minute 0.01 litres of water are lost. About how much is that in one day? Explain how you can do it in your head, and how exact your answer should be.", "Một vòi nước bị rỉ. Mỗi phút mất 0.01 lít nước. Một ngày mất khoảng bao nhiêu? Giải thích cách tính nhẩm, và kết quả nên chính xác đến đâu."],
      start: "First I need the number of minutes in a day…",
      model: ["A day has 24 × 60 = 1440 minutes. I need 1440 × 0.01. Because 0.01 is one hundredth, I divide by 100 and get 14.4 litres. But the drops are not all equal, so I should not give every digit. I round to 2 significant figures: about 14 litres a day, more than a whole bucket!", "Một ngày có 24 × 60 = 1440 phút. Em cần tính 1440 × 0.01. Vì 0.01 là một phần trăm nên em chia cho 100, được 14.4 lít. Nhưng các giọt nước không đều nhau, nên không cần ghi đủ mọi chữ số. Em làm tròn đến 2 chữ số có nghĩa: khoảng 14 lít một ngày, hơn cả một xô nước!"]
    },
    {
      id: "same", icon: "🤔",
      q: ["A friend says: \"Rounding 4870 and multiplying 4870 by 0.1 are the same kind of thing. Both make a number simpler.\" Do you agree? Explain with examples.", "Một bạn nói: \"Làm tròn 4870 và nhân 4870 với 0.1 cũng giống nhau thôi. Cả hai đều làm số đơn giản hơn.\" Em có đồng ý không? Giải thích bằng ví dụ."],
      start: "Look at the size of the number before and after…",
      model: ["I do not agree. If I multiply 4870 by 0.1, I get 487. All the digits stay, but each one moves a place, so the number is ten times smaller. If I round 4870 to 2 significant figures, I get 4900. Some digits change, but the size stays nearly the same. So one changes the size and the other only makes it less exact.", "Em không đồng ý. Nếu nhân 4870 với 0.1 thì được 487. Các chữ số vẫn còn, nhưng mỗi chữ số dịch đi một hàng, nên số nhỏ đi mười lần. Nếu làm tròn 4870 đến 2 chữ số có nghĩa thì được 4900. Vài chữ số thay đổi, nhưng độ lớn gần như giữ nguyên. Vậy một cách đổi độ lớn, còn cách kia chỉ làm số kém chính xác đi."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Find something very small or very big at home that you can measure or count. Make a question about it that needs both lessons of this unit, then answer it.", "Tìm ở nhà một thứ rất nhỏ hoặc rất lớn mà em đo hoặc đếm được. Đặt một câu hỏi về nó, phải dùng cả hai bài của chương này, rồi trả lời."],
      start: "I wanted to know how…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
