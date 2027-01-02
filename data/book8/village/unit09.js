// 🏮 The village of Maths 8, unit 9. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/9.1": {
    film: null,
    guess: {
      q: ["Water plants cover twice as much of a pond every day. On day 30 the pond is full. On which day was it half full?", "Mỗi ngày, đám bèo phủ mặt ao rộng gấp đôi hôm trước. Đến ngày thứ 30 thì bèo phủ kín ao. Ngày nào bèo phủ nửa ao?"],
      choices: [
        { t: ["Day 15, because 15 is half of 30", "Ngày 15, vì 15 là một nửa của 30"] },
        { t: ["Day 20, because plants grow faster at the end", "Ngày 20, vì càng về cuối bèo mọc càng nhanh"] },
        { t: ["Day 29", "Ngày 29"], ok: true }
      ],
      after: ["The rule from one day to the next is \"multiply by 2\". To go back one day, do the opposite: divide by 2. So one day before it was full, the pond was half full. On day 29 it still looks as if there is plenty of room!", "Quy luật từ hôm nay sang hôm sau là \"nhân 2\". Muốn lùi lại một ngày thì làm ngược lại: chia 2. Vậy một ngày trước khi kín, ao mới phủ một nửa. Ngày 29 trông ao vẫn còn rộng lắm!"]
    },
    recall: {
      q: ["A sequence has a rule with two steps. How do you find the next number, and how do you go back to an earlier one?", "Một dãy số có quy luật gồm hai bước. Tìm số tiếp theo thế nào, và muốn lùi về số đứng trước thì làm sao?"],
      parts: [["start from the term you have", "term you have", "this term", "last term", "previous", "số hạng đang có", "số hạng trước"], ["do the steps in order", "in order", "right order", "đúng thứ tự", "theo thứ tự"], ["going back: inverse operations", "inverse", "opposite", "undo", "phép tính ngược", "phép ngược", "ngược lại"], ["the final step comes first", "final step", "last step", "bước cuối"]],
      model: ["Take the term you have and do the steps in order: that gives the next term. To go back, use inverse operations, and begin with the last step.", "Lấy số hạng đang có và làm các bước theo đúng thứ tự: được số hạng tiếp theo. Muốn lùi lại thì dùng phép tính ngược, và bắt đầu từ bước cuối."]
    },
    riddle: {
      q: ["Choose a whole number. If it is even, halve it. If it is odd, multiply by 3 and add 1. Do it again and again. Where do you always seem to finish?", "Chọn một số nguyên dương. Nếu chẵn thì chia đôi. Nếu lẻ thì nhân 3 rồi cộng 1. Cứ làm như thế mãi. Hình như lúc nào em cũng đi đến số nào?"],
      a: ["At 1! For example 6, 3, 10, 5, 16, 8, 4, 2, 1. Computers have tried a huge amount of numbers and always reached 1. But nobody has proved that it works for every number. Such a simple rule, and still a mystery for mathematicians!", "Về số 1! Ví dụ 6, 3, 10, 5, 16, 8, 4, 2, 1. Máy tính đã thử vô cùng nhiều số và lần nào cũng về 1. Nhưng chưa ai chứng minh được rằng số nào cũng thế. Quy luật đơn giản vậy mà vẫn là bí ẩn với các nhà toán học!"]
    },
    teach: {
      says: [
        { t: ["Rule: \"multiply by 2, then add 3\". If I start with 4, I get 4, 11, 25.", "Quy luật: \"nhân 2 rồi cộng 3\". Bắt đầu từ 4 thì tớ được 4, 11, 25."] },
        { t: ["Rule: \"multiply by 2, then add 3\". Before 11 comes 11 ÷ 2 − 3 = 2.5.", "Quy luật: \"nhân 2 rồi cộng 3\". Trước số 11 là 11 ÷ 2 − 3 = 2.5."], bad: true },
        { t: ["Two sequences can have the same rule but different numbers.", "Hai dãy số có thể cùng quy luật mà các số lại khác nhau."] }
      ],
      why: {
        q: ["But I used the inverse operations: ÷ 2 for × 2, and − 3 for + 3!", "Nhưng tớ dùng phép tính ngược rồi mà: ÷ 2 cho × 2, và − 3 cho + 3!"],
        choices: [
          { t: ["The order never matters, so your answer is fine", "Thứ tự không quan trọng, nên kết quả của bạn đúng rồi"], no: ["But 2.5 × 2 + 3 = 8. I wanted to arrive at 11!", "Nhưng 2.5 × 2 + 3 = 8. Tớ muốn ra 11 cơ mà!"] },
          { t: ["To go back, just do × 2 and + 3 once more", "Muốn lùi lại thì làm × 2 và + 3 thêm lần nữa"], no: ["Then I get 25. That is the next term, not the one before!", "Thế thì ra 25. Đó là số tiếp theo, đâu phải số đứng trước!"] },
          { t: ["Right operations, wrong order: + 3 came last, so undo it first. 11 − 3 = 8, then 8 ÷ 2 = 4.", "Đúng phép tính nhưng sai thứ tự: + 3 làm sau cùng nên phải gỡ trước. 11 − 3 = 8, rồi 8 ÷ 2 = 4."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: the rule has two steps. How do I find the term before?", "Giảng lại cho tớ nhé: quy luật có hai bước. Làm sao tìm số hạng đứng trước?"],
        start: "Think of socks and shoes: what do you take off first…",
        parts: [["use inverse operations", "inverse", "opposite", "undo", "phép tính ngược", "phép ngược"], ["undo the last step first", "last step", "shoes", "bước cuối", "giày"], ["check by going forwards", "check", "forward", "kiểm tra", "thử lại"]],
        model: ["I use inverse operations, and I begin with the last step, as I take off my shoes before my socks. Then I check: I put my answer into the rule and go forwards.", "Tớ dùng phép tính ngược, và bắt đầu từ bước cuối, giống như cởi giày trước rồi mới cởi tất. Sau đó tớ kiểm tra: cho kết quả vào quy luật và tính xuôi lại."]
      }
    }
  },
  "8/9.2": {
    film: null,
    guess: {
      q: ["A long table has 8 seats: three on each side and one at each end. Two tables joined end to end have 14 seats. How many seats do 10 joined tables have?", "Một bàn dài có 8 chỗ: mỗi bên ba chỗ, mỗi đầu một chỗ. Ghép nối đuôi hai bàn thì có 14 chỗ. Ghép 10 bàn thành một dãy thì có bao nhiêu chỗ?"],
      choices: [
        { t: ["80 seats, because 10 × 8 = 80", "80 chỗ, vì 10 × 8 = 80"] },
        { t: ["62 seats", "62 chỗ"], ok: true },
        { t: ["70 seats, because 5 × 14 = 70", "70 chỗ, vì 5 × 14 = 70"] }
      ],
      after: ["Where tables touch, the end seats disappear. Each table gives 6 seats at its sides, and only 2 seats are left at the two ends of the long row: 6 × 10 + 2 = 62. Now you can do 100 tables without drawing them!", "Chỗ hai bàn chạm nhau thì mất ghế ở đầu bàn. Mỗi bàn cho 6 chỗ ở hai bên, cả dãy chỉ còn 2 chỗ ở hai đầu: 6 × 10 + 2 = 62. Giờ thì 100 bàn em cũng tính được mà không cần vẽ!"]
    },
    recall: {
      q: ["A pattern grows by the same number each time. How do you find a rule that gives any pattern at once, even number 100?", "Một mẫu hình cứ mỗi lần lại nhiều thêm một số như nhau. Làm sao tìm quy luật tính được ngay mẫu bất kỳ, kể cả mẫu số 100?"],
      parts: [["how much it goes up", "goes up", "difference", "increase", "mức tăng", "tăng thêm"], ["multiply the position by it", "multiply", "times", "nhân"], ["compare and adjust", "compare", "adjust", "add or subtract", "so sánh", "so với"], ["check with two positions", "check", "test", "kiểm tra", "thử lại"]],
      model: ["See how much it goes up each time. Multiply the position by that number. Compare with the real terms, and add or subtract to make them fit. Check the rule with at least two positions.", "Xem mức tăng mỗi lần là bao nhiêu. Nhân vị trí với số đó. So sánh với các số hạng thật rồi cộng hoặc trừ cho khớp. Kiểm tra quy luật với ít nhất hai vị trí."]
    },
    riddle: {
      q: ["At three o'clock a clock strikes 3 times. From the first strike to the last takes 4 seconds. How long does it take to strike 6 times at six o'clock?", "Lúc ba giờ, đồng hồ đánh 3 tiếng. Từ tiếng đầu đến tiếng cuối mất 4 giây. Lúc sáu giờ, đồng hồ đánh 6 tiếng thì mất bao lâu?"],
      a: ["10 seconds, not 8! Time passes in the gaps, not in the strikes. 3 strikes have only 2 gaps, so each gap is 2 seconds. 6 strikes have 5 gaps: 5 × 2 = 10. The number of gaps is always \"strikes − 1\": a position-to-term rule!", "10 giây, không phải 8! Thời gian trôi ở khoảng nghỉ giữa các tiếng. 3 tiếng chỉ có 2 khoảng nghỉ, nên mỗi khoảng dài 2 giây. 6 tiếng có 5 khoảng: 5 × 2 = 10. Số khoảng nghỉ luôn là \"số tiếng − 1\": một quy luật theo vị trí đấy!"]
    },
    teach: {
      says: [
        { t: ["My bead stars have 7, 13, 19, … beads. Star 5 has 31 beads, so Star 10 has 62.", "Các ngôi sao hạt của tớ có 7, 13, 19, … hạt. Sao số 5 có 31 hạt, nên sao số 10 có 62 hạt."], bad: true },
        { t: ["7, 13, 19, … goes up by 6, so the rule has \"6 × position\" in it.", "7, 13, 19, … tăng 6 mỗi lần, nên quy luật có \"6 × vị trí\"."] },
        { t: ["A rule must work for every position, not only for the first one.", "Quy luật phải đúng với mọi vị trí, không chỉ vị trí đầu tiên."] }
      ],
      why: {
        q: ["But 10 is two times 5! My star has one bead in the middle and 6 arms. Twice the number, twice the beads!", "Nhưng 10 gấp đôi 5 mà! Sao của tớ có một hạt ở giữa và 6 cánh. Số gấp đôi thì hạt cũng gấp đôi chứ!"],
        choices: [
          { t: ["Star 10 is 5 stars later, so it has 5 more beads: 36", "Sao số 10 đứng sau 5 sao nữa, nên có thêm 5 hạt: 36 hạt"], no: ["Only 5 more? But every new star needs 6 more beads, one for each arm!", "Thêm có 5 hạt á? Nhưng mỗi sao mới cần thêm 6 hạt, mỗi cánh một hạt mà!"] },
          { t: ["Only the arms double, from 30 to 60. The middle is still one bead, so it is 61.", "Chỉ các cánh gấp đôi, từ 30 lên 60. Ở giữa vẫn là một hạt, nên có 61 hạt."], ok: true },
          { t: ["Star 10 is 10 times Star 1, so it has 70 beads", "Sao số 10 gấp 10 lần sao số 1, nên có 70 hạt"], no: ["Then Star 2 would have 14 beads. I count 13!", "Vậy sao số 2 phải có 14 hạt. Tớ đếm chỉ có 13 thôi!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find the number of beads in a very big star without making it?", "Giảng lại cho tớ nhé: làm sao biết một ngôi sao thật to có bao nhiêu hạt mà không cần xâu nó?"],
        start: "Look at the part that grows, and the part that…",
        parts: [["the part that grows: multiply", "multiply", "times", "nhân"], ["the part that stays the same", "middle", "stays", "never changes", "ở giữa", "không đổi"], ["check with a small star", "check", "test", "kiểm tra", "thử"]],
        model: ["I multiply the position by 6, because each of the 6 arms grows by one bead. Then I add the one bead in the middle: it never changes. I check my rule with a small star that I can count.", "Tớ nhân vị trí với 6, vì mỗi cánh trong 6 cánh dài thêm một hạt. Rồi tớ cộng một hạt ở giữa: hạt này không đổi. Tớ kiểm tra quy luật với một ngôi sao nhỏ đếm được."]
      }
    }
  },
  "8/9.3": {
    film: null,
    guess: {
      q: ["The first row of a theatre has 12 seats. Each row has 2 seats more than the row before. How many seats are in row 20?", "Hàng ghế đầu của một nhà hát có 12 ghế. Mỗi hàng nhiều hơn hàng trước 2 ghế. Hàng thứ 20 có bao nhiêu ghế?"],
      choices: [
        { t: ["50 seats", "50 ghế"], ok: true },
        { t: ["52 seats, because 12 + 20 × 2 = 52", "52 ghế, vì 12 + 20 × 2 = 52"] },
        { t: ["40 seats, because 20 × 2 = 40", "40 ghế, vì 20 × 2 = 40"] }
      ],
      after: ["From row 1 to row 20 there are only 19 steps, so it is 12 + 19 × 2 = 50. The short way is a formula with the row number n: 2n + 10. Check it: row 1 gives 2 + 10 = 12.", "Từ hàng 1 đến hàng 20 chỉ có 19 bước, nên là 12 + 19 × 2 = 50. Cách nhanh là một công thức theo số hàng n: 2n + 10. Thử xem: hàng 1 cho 2 + 10 = 12."]
    },
    recall: {
      q: ["You know the nth term of a sequence. How do you find any term, and how do you test if a number belongs to it?", "Em biết số hạng tổng quát của một dãy. Tìm một số hạng bất kỳ thế nào, và làm sao biết một số có thuộc dãy không?"],
      parts: [["n is the position", "position", "vị trí"], ["put the number in place of n", "in place of", "replace", "substitute", "thay"], ["make an equation and solve it", "equation", "solve", "phương trình", "giải"], ["n must be a positive whole number", "whole number", "số nguyên"]],
      model: ["n is the position. To find a term, put its position in place of n. To test a number, write an equation and solve it. If n is a positive whole number, the number is in the sequence.", "n là vị trí. Muốn tìm một số hạng, thay n bằng vị trí của nó. Muốn thử một số, viết phương trình rồi giải. Nếu n là số nguyên dương thì số đó thuộc dãy."]
    },
    riddle: {
      q: ["The Summer Olympics of 2028 are Games number 34. But with these Games, only 31 will really have taken place. How is that possible?", "Thế vận hội Mùa hè 2028 mang số thứ tự 34. Nhưng tính cả kỳ này mới chỉ có 31 kỳ thật sự diễn ra. Sao lại thế?"],
      a: ["The Games are numbered like a sequence: number n belongs to the year 4n + 1892. The first was in 1896. In 1916, 1940 and 1944 there was war and no Games, but the numbers 6, 12 and 13 were kept. Try n = 34: 4 × 34 + 1892 = 2028!", "Các kỳ được đánh số như một dãy số: kỳ thứ n ứng với năm 4n + 1892. Kỳ đầu là năm 1896. Các năm 1916, 1940 và 1944 có chiến tranh nên không tổ chức, nhưng số 6, 12 và 13 vẫn được giữ. Thử n = 34: 4 × 34 + 1892 = 2028!"]
    },
    teach: {
      says: [
        { t: ["The sequence with nth term 50 − 4n goes down.", "Dãy có số hạng tổng quát 50 − 4n là dãy giảm."] },
        { t: ["If the nth term is 6n − 2, the first term is 4.", "Nếu số hạng tổng quát là 6n − 2 thì số hạng đầu là 4."] },
        { t: ["9, 13, 17, 21, … has nth term n + 4, because I add 4 each time.", "9, 13, 17, 21, … có số hạng tổng quát n + 4, vì mỗi lần cộng thêm 4."], bad: true }
      ],
      why: {
        q: ["But I really do add 4 every time: 9 + 4 is 13, and 13 + 4 is 17!", "Nhưng đúng là lần nào tớ cũng cộng 4 mà: 9 + 4 là 13, 13 + 4 là 17!"],
        choices: [
          { t: ["\"Add 4\" starts from the term before. But n is the position: for n = 1, n + 4 is 5, not 9.", "\"Cộng 4\" là tính từ số hạng trước. Còn n là vị trí: với n = 1 thì n + 4 là 5, không phải 9."], ok: true },
          { t: ["It starts with 9, so write n + 9", "Dãy bắt đầu bằng 9 nên phải viết n + 9"], no: ["Then the first term is 1 + 9 = 10. But mine is 9!", "Thế thì số hạng đầu là 1 + 9 = 10. Nhưng của tớ là 9!"] },
          { t: ["It goes up by 4, so 4n is enough", "Dãy tăng 4 nên chỉ cần viết 4n"], no: ["4 × 1 = 4, 4 × 2 = 8. But my sequence is 9, 13!", "4 × 1 = 4, 4 × 2 = 8. Nhưng dãy của tớ là 9, 13 cơ!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I get the nth term when a sequence goes up by 4 each time?", "Giảng lại cho tớ nhé: dãy cứ tăng 4 mỗi lần thì tìm số hạng tổng quát thế nào?"],
        start: "Put the 4 in front of…",
        parts: [["start with 4n", "4n", "4 × n", "multiply", "nhân với n", "nhân n"], ["see how much is missing", "missing", "adjust", "compare", "còn thiếu", "so sánh", "cho khớp"], ["check the first term", "check", "first term", "test", "kiểm tra", "số hạng đầu"]],
        model: ["I start with 4n, which gives 4, 8, 12. I compare this with my sequence 9, 13, 17: 5 is missing each time, so the nth term is 4n + 5. Then I check with n = 1: 4 + 5 = 9.", "Tớ bắt đầu với 4n, được 4, 8, 12. So sánh với dãy 9, 13, 17 của tớ: lần nào cũng còn thiếu 5, nên số hạng tổng quát là 4n + 5. Rồi tớ kiểm tra với n = 1: 4 + 5 = 9."]
      }
    }
  },
  "8/9.4": {
    film: "machine",
    guess: {
      q: ["Two machines stand in a row: first × 2, then + 10. You put in 6 and 22 comes out. Now they change places: first + 10, then × 2. What comes out for 6?", "Hai cái máy đứng nối nhau: đầu tiên × 2, rồi + 10. Cho 6 vào thì ra 22. Giờ hai máy đổi chỗ: đầu tiên + 10, rồi × 2. Cho 6 vào thì ra bao nhiêu?"],
      choices: [
        { t: ["22 again, because they are the same two machines", "Lại 22, vì vẫn là hai cái máy đó"] },
        { t: ["32", "32"], ok: true },
        { t: ["26, because 6 + 10 × 2 = 26", "26, vì 6 + 10 × 2 = 26"] }
      ],
      after: ["Now the 10 is added first: 6 + 10 = 16. Then everything is doubled, the 10 as well: 16 × 2 = 32. In a function machine the order of the steps matters.", "Bây giờ cộng 10 trước: 6 + 10 = 16. Rồi tất cả được nhân đôi, kể cả số 10: 16 × 2 = 32. Trong máy hàm số, thứ tự các bước rất quan trọng."]
    },
    recall: {
      q: ["Explain what a function is. How can you write it down, and how do you get from the end back to the start?", "Hãy giải thích hàm số là gì. Em có thể ghi nó lại bằng những cách nào, và làm sao đi từ cuối về đầu?"],
      parts: [["input and output", "input", "output", "đầu vào", "đầu ra"], ["the same rule for every number", "rule", "quy tắc", "quy luật"], ["equation, table or mapping diagram", "equation", "table", "mapping", "phương trình", "bảng giá trị", "sơ đồ"], ["the inverse function", "inverse", "backwards", "hàm ngược", "phép tính ngược"]],
      model: ["A function changes each input into one output with the same rule. You can show it as a machine, a table, a mapping diagram or an equation. To go from output to input, use the inverse function.", "Hàm số biến mỗi đầu vào thành một đầu ra theo cùng một quy tắc. Có thể ghi lại bằng máy hàm số, bảng giá trị, sơ đồ ánh xạ hoặc phương trình. Muốn đi từ đầu ra về đầu vào thì dùng hàm ngược."]
    },
    riddle: {
      q: ["Julius Caesar wrote secret letters: D for A, E for B, F for C, and so on. Which function machine did he use? And what does FDW mean?", "Julius Caesar viết thư mật: D thay cho A, E thay cho B, F thay cho C, cứ thế. Ông đã dùng máy hàm số nào? Và FDW nghĩa là gì?"],
      a: ["He moved every letter 3 places on: a machine \"+ 3\" for letters! To read the letter, his friends used the inverse function: 3 places back. F, D, W becomes C, A, T: cat. Write your own secret letter tonight, and choose another number!", "Ông đẩy mỗi chữ cái đi 3 bước: đúng là máy \"+ 3\" cho chữ cái! Muốn đọc thư, bạn ông dùng hàm ngược: lùi lại 3 bước. F, D, W thành C, A, T: cat, con mèo. Tối nay em thử viết một lá thư mật với một số khác nhé!"]
    },
    teach: {
      says: [
        { t: ["If a machine adds 4, then −4 goes in and 0 comes out.", "Nếu máy cộng 4 thì cho −4 vào sẽ ra 0."] },
        { t: ["I put in 2 and 6 comes out. So the machine must be y = 3x.", "Tớ cho 2 vào thì ra 6. Vậy máy chắc chắn là y = 3x."], bad: true },
        { t: ["The inverse of \"multiply by 3\" is \"divide by 3\".", "Hàm ngược của \"nhân 3\" là \"chia 3\"."] }
      ],
      why: {
        q: ["But 3 × 2 is 6. I even checked it with a calculator!", "Nhưng 3 × 2 đúng là 6 mà. Tớ còn bấm máy tính kiểm tra rồi!"],
        choices: [
          { t: ["No, the machine must be y = x + 4", "Không, máy chắc chắn là y = x + 4"], no: ["Must be? My rule gives 6 and your rule gives 6. Why should yours win?", "Chắc chắn á? Quy tắc của tớ ra 6, của bạn cũng ra 6. Sao của bạn lại thắng?"] },
          { t: ["A machine can give a different output each time", "Mỗi lần máy có thể cho ra một số khác nhau"], no: ["If 2 gives 6 today and 9 tomorrow, I would take that machine to be repaired!", "Nếu hôm nay cho 2 ra 6, mai cho 2 lại ra 9, thì tớ đem máy đi sửa ngay!"] },
          { t: ["y = x + 4 also turns 2 into 6. One pair fits many rules, so try another input.", "y = x + 4 cũng biến 2 thành 6. Một cặp số hợp với nhiều quy tắc, nên hãy thử thêm một đầu vào khác."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find out which function is hidden in a machine?", "Giảng lại cho tớ nhé: làm sao tìm ra hàm số nào đang giấu trong máy?"],
        start: "One number is not enough, so…",
        parts: [["try several inputs", "several", "more than one", "another", "vài đầu vào", "nhiều đầu vào", "thêm một"], ["see how the output changes", "change", "goes up by", "thay đổi", "tăng bao nhiêu"], ["the rule must fit every pair", "every pair", "all the pairs", "fits", "mọi cặp", "tất cả các cặp"]],
        model: ["I try several inputs, for example 1, 2 and 3. I look at how the output changes when the input goes up by 1. Then I write a rule and make sure that it works for every pair.", "Tớ thử vài đầu vào, ví dụ 1, 2 và 3. Tớ xem đầu ra thay đổi thế nào khi đầu vào tăng 1. Rồi tớ viết quy tắc và xem nó có đúng với mọi cặp số không."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/9"] = {
  parts: [
    { sec: "9.1", name: ["term-to-term rules", "quy luật từ số này sang số kế"], words: ["term-to-term", "previous", "term before", "next term", "each time", "every time", "step by step", "số hạng trước", "số hạng tiếp", "số trước", "mỗi lần", "từng bước"], ask: ["How do you get from one number to the next one?", "Từ một số, làm sao đi đến số kế tiếp?"] },
    { sec: "9.2", name: ["patterns and positions", "mẫu hình và vị trí"], words: ["pattern", "position", "mẫu hình", "hình mẫu", "vị trí"], ask: ["Can you jump straight to number 100?", "Em có nhảy thẳng đến số thứ 100 được không?"] },
    { sec: "9.3", name: ["the nth term", "số hạng tổng quát"], words: ["nth term", "general term", "7n", "10n", "số hạng tổng quát", "số hạng thứ n"], ask: ["How would you write it with the letter n?", "Nếu dùng chữ n thì em viết thế nào?"] },
    { sec: "9.4", name: ["functions", "hàm số"], words: ["function", "input", "output", "machine", "inverse", "backwards", "hàm số", "đầu vào", "đầu ra", "hàm ngược", "máy"], ask: ["What goes in, what comes out, and can you go the other way?", "Cái gì đi vào, cái gì đi ra, và có đi theo chiều ngược lại được không?"] }
  ],
  tasks: [
    {
      id: "fence", icon: "🪵",
      q: ["A fence has a post, 6 bars, a post, 6 bars, a post… 1 section needs 8 pieces of wood, 2 need 15, 3 need 22. Describe it in every way you know. How many sections can you build with 100 pieces?", "Hàng rào gồm cọc, 6 thanh, cọc, 6 thanh, cọc… 1 đoạn cần 8 thanh gỗ, 2 đoạn cần 15, 3 đoạn cần 22. Hãy mô tả nó bằng mọi cách em biết. Có 100 thanh gỗ thì làm được mấy đoạn?"],
      start: "When I add one more section, I need…",
      model: ["Each time I add a section, I need 7 more pieces: one post and 6 bars. That is the term-to-term rule, but it is slow. If I use the position, then I can jump: 7 times the position, and 1 more for the extra post. So the nth term is 7n + 1. It is also a function: the input is the number of sections, the output is the wood. Going backwards from 100, I get 99 ÷ 7, a bit more than 14. So I can build 14 sections, and one piece is left.", "Mỗi lần thêm một đoạn, em cần thêm 7 thanh: một cọc và 6 thanh ngang. Đó là quy luật từ số này sang số kế, nhưng tính lâu. Nếu dùng vị trí thì em nhảy thẳng được: 7 nhân vị trí, thêm 1 vì còn một cọc ở đầu. Nên số hạng tổng quát là 7n + 1. Nó cũng là hàm số: đầu vào là số đoạn, đầu ra là số gỗ. Đi ngược từ 100, em được 99 ÷ 7, hơn 14 một chút. Vậy làm được 14 đoạn và thừa một thanh."]
    },
    {
      id: "coins", icon: "🪙",
      q: ["Plan A gives 30 coins in week 1 and then 10 more each week: 30, 40, 50, … Plan B gives 1 coin in week 1 and doubles every week: 1, 2, 4, … Which plan would you choose? Use the whole unit.", "Gói A cho 30 xu ở tuần 1, rồi mỗi tuần thêm 10 xu so với tuần trước: 30, 40, 50, … Gói B cho 1 xu ở tuần 1, rồi mỗi tuần gấp đôi: 1, 2, 4, … Em chọn gói nào? Dùng kiến thức cả chương."],
      start: "For one week I would choose… but when the weeks go on…",
      model: ["Both plans have a term-to-term rule: A adds 10, B multiplies by 2. For A, I can use the position, so the nth term is 10n + 20. It works like a function: the input is the week and the output is the coins. Week 7 gives 90 in A, week 8 gives 100. For B, I double step by step: week 7 gives 64 and week 8 gives 128. So if the game is short, A is better. When it lasts many weeks, I choose B, because doubling wins in the end.", "Cả hai gói đều có quy luật từ số trước sang số sau: A cộng 10, B nhân 2. Với A, em dùng vị trí được, nên số hạng tổng quát là 10n + 20. Nó giống một hàm số: đầu vào là tuần, đầu ra là số xu. Ở A, tuần 7 được 90, tuần 8 được 100. Với B, em nhân đôi từng bước: tuần 7 được 64, tuần 8 được 128. Nếu chơi ít tuần thì A lợi hơn. Chơi lâu thì em chọn B, vì cứ gấp đôi mãi thì cuối cùng sẽ thắng."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent your own growing pattern with matches, beads or blocks. Describe it in at least two ways from this unit, then ask a question about it and answer it.", "Tự nghĩ ra một mẫu hình lớn dần bằng que diêm, hạt hoặc khối gỗ. Mô tả nó bằng ít nhất hai cách của chương này, rồi đặt một câu hỏi về nó và trả lời."],
      start: "My first picture has… and each time I add…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
