// 🏮 The village of Maths 8, unit 2. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/2.1": {
    film: null,
    guess: {
      q: ["Three friends each buy a bun for b dollars and a juice for 2 dollars. How much do they pay altogether, in dollars?", "Ba bạn, mỗi bạn mua một cái bánh giá b đô la và một hộp nước giá 2 đô la. Cả ba trả tất cả bao nhiêu đô la?"],
      choices: [
        { t: ["3b + 2", "3b + 2"] },
        { t: ["b + 6", "b + 6"] },
        { t: ["3(b + 2)", "3(b + 2)"], ok: true }
      ],
      after: ["One friend pays b + 2, and there are three friends. The brackets say: add first, then multiply. With 3b + 2 they pay for three buns but only one juice!", "Một bạn trả b + 2, mà có ba bạn. Dấu ngoặc nói: cộng trước, rồi mới nhân. Với 3b + 2 thì trả tiền ba cái bánh nhưng chỉ có một hộp nước!"]
    },
    recall: {
      q: ["Look at 5n − 7. What do we call each part? And how do you write \"add 2 to n first, then multiply by 5\"?", "Nhìn 5n − 7. Mỗi phần gọi là gì? Và viết \"lấy n cộng 2 trước, rồi nhân 5\" thế nào?"],
      parts: [["n is the variable", "variable", "unknown", "biến", "chưa biết"], ["5 is the coefficient", "coefficient", "hệ số"], ["7 is the constant", "constant", "hằng số"], ["brackets for what comes first", "bracket", "ngoặc"]],
      model: ["n is the variable, 5 is its coefficient and 7 is the constant. To add first, I need brackets: 5(n + 2).", "n là biến, 5 là hệ số của nó và 7 là hằng số. Muốn cộng trước thì phải đặt dấu ngoặc: 5(n + 2)."]
    },
    riddle: {
      q: ["Choose a square of 4 dates on a calendar, 2 by 2, and tell me only their sum. I can tell you the first date. How do I do it?", "Chọn một ô vuông gồm 4 ngày trên tờ lịch, 2 hàng 2 cột, rồi chỉ nói tổng của chúng. Người đố đoán ra ngay ngày đầu tiên. Làm thế nào nhỉ?"],
      a: ["Call the first date n. The others are n + 1, n + 7 and n + 8, because a week has 7 days. The sum is 4n + 16. So I subtract 16 and divide by 4. If the sum is 60, the first date is 11. Try it with your family!", "Gọi ngày đầu là n. Ba ngày kia là n + 1, n + 7 và n + 8, vì một tuần có 7 ngày. Tổng là 4n + 16. Vậy chỉ cần trừ 16 rồi chia 4. Nếu tổng là 60 thì ngày đầu là 11. Em đố cả nhà thử xem!"]
    },
    teach: {
      says: [
        { t: ["\"3 less than n\" is n − 3.", "\"Ít hơn n 3 đơn vị\" là n − 3."] },
        { t: ["n × n is the same as 2n, because there are two n's.", "n × n cũng là 2n, vì có hai chữ n."], bad: true },
        { t: ["n/4 means n divided by 4.", "n/4 nghĩa là n chia cho 4."] }
      ],
      why: {
        q: ["But I tested it! With n = 2, n × n is 4 and 2n is 4. The same!", "Nhưng tớ thử rồi mà! Với n = 2 thì n × n là 4, 2n cũng là 4. Bằng nhau!"],
        choices: [
          { t: ["It works for 2 because 2 is even", "Với 2 thì đúng vì 2 là số chẵn"], no: ["6 is even too. But 6 × 6 = 36 and 2 × 6 = 12!", "6 cũng chẵn. Nhưng 6 × 6 = 36, còn 2 × 6 = 12!"] },
          { t: ["A letter cannot be multiplied by itself", "Một chữ cái không thể nhân với chính nó"], no: ["My square has sides of n cm. Then it has no area?", "Hình vuông của tớ có cạnh n cm. Thế nó không có diện tích à?"] },
          { t: ["Try n = 5: 25 is not 10. It must work for every number", "Thử n = 5: 25 khác 10. Phải đúng với mọi số mới được"], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what is the difference between n × n and 2n?", "Giảng lại cho tớ nhé: n × n khác 2n ở chỗ nào?"],
        start: "One of them means multiplying, the other one means…",
        parts: [["n × n is n squared", "squared", "n²", "bình phương"], ["2n is n + n", "n + n", "n+n", "twice", "double", "gấp đôi"], ["equal only if it works for every number", "every number", "any number", "all numbers", "mọi số"]],
        model: ["n × n is n squared, but 2n is n + n. They are the same for n = 2, but two expressions are equal only if they match for every number.", "n × n là n bình phương, còn 2n là n + n. Với n = 2 thì chúng bằng nhau, nhưng hai biểu thức chỉ tương đương khi bằng nhau với mọi số."]
      }
    }
  },
  "8/2.2": {
    film: null,
    guess: {
      q: ["A stone falls from a high bridge. In the first second it falls about 5 m. How far has it fallen after 2 seconds?", "Một hòn đá rơi từ cây cầu cao. Trong giây đầu tiên nó rơi được khoảng 5 m. Sau 2 giây, nó đã rơi được bao xa?"],
      choices: [
        { t: ["About 20 m", "Khoảng 20 m"], ok: true },
        { t: ["About 10 m: twice the time, twice the distance", "Khoảng 10 m: thời gian gấp đôi, quãng đường gấp đôi"] },
        { t: ["About 7 m, because 5 + 2 = 7", "Khoảng 7 m, vì 5 + 2 = 7"] }
      ],
      after: ["The stone gets faster and faster. A formula for it is d = 5t². Put 2 in place of t and do the power first: 2² = 4, then 5 × 4 = 20. One short formula gives the answer for every time.", "Hòn đá rơi càng lúc càng nhanh. Công thức là d = 5t². Thay t bằng 2 và tính lũy thừa trước: 2² = 4, rồi 5 × 4 = 20. Một công thức ngắn cho kết quả ở mọi thời điểm."]
    },
    recall: {
      q: ["You have a formula. How do you find its value? And how do you change it so that a different letter stands alone?", "Em có một công thức. Tính giá trị của nó thế nào? Và làm sao để một chữ cái khác đứng một mình?"],
      parts: [["put numbers in place of the letters", "substitut", "in place of", "replace", "put the number", "thế số", "thay"], ["the right order: powers before multiplying", "order", "powers first", "thứ tự"], ["inverse operations", "inverse", "opposite", "undo", "ngược"], ["the same on both sides", "both sides", "hai vế"]],
      model: ["I put numbers in place of the letters and work in the right order. To get another letter alone, I use inverse operations and do the same on both sides.", "Em thay các chữ bằng số rồi tính đúng thứ tự phép tính. Muốn một chữ khác đứng một mình, em dùng phép toán ngược và làm giống nhau ở cả hai vế."]
    },
    riddle: {
      q: ["Can a cricket tell you the temperature?", "Một con dế có thể cho em biết nhiệt độ không?"],
      a: ["Yes, roughly! Many crickets sing faster when it is warmer. For one kind from North America there is even a formula: count the chirps in 8 seconds and add 5. This gives about the temperature in °C. So 20 chirps mean about 25 °C.", "Có, gần đúng thôi! Nhiều loài dế kêu nhanh hơn khi trời ấm hơn. Với một loài ở Bắc Mỹ còn có cả công thức: đếm số tiếng kêu trong 8 giây rồi cộng 5, được khoảng nhiệt độ theo °C. Vậy 20 tiếng kêu là khoảng 25 °C."]
    },
    teach: {
      says: [
        { t: ["When x = −6, 10 − x = 4.", "Khi x = −6 thì 10 − x = 4."], bad: true },
        { t: ["When n = 4, 3n is 12, not 34.", "Khi n = 4 thì 3n là 12, không phải 34."] },
        { t: ["From A = bh I get h = A/b.", "Từ A = bh tớ suy ra h = A/b."] }
      ],
      why: {
        q: ["But I start at 10 and take something away. So the answer must be less than 10!", "Nhưng tớ có 10 rồi bớt đi mà. Vậy kết quả phải nhỏ hơn 10 chứ!"],
        choices: [
          { t: ["Two minus signs always make a number bigger", "Hai dấu trừ luôn làm cho số lớn lên"], no: ["Always? −10 − 6 has two minus signs, and it is −16!", "Luôn luôn á? −10 − 6 có hai dấu trừ mà bằng −16!"] },
          { t: ["Taking away −6 is like losing a debt of 6: you have 6 more. 10 − (−6) = 16", "Bớt đi −6 giống như được xóa khoản nợ 6: bạn có thêm 6. 10 − (−6) = 16"], ok: true },
          { t: ["The two signs become one, so it is 10 + (−6)", "Hai dấu gộp làm một, nên là 10 + (−6)"], no: ["10 + (−6) is 4. That is my answer again!", "10 + (−6) là 4. Lại đúng kết quả của tớ rồi!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what do I do when the number for x is negative?", "Giảng lại cho tớ nhé: khi x là số âm thì tớ làm thế nào?"],
        start: "Write the negative number in…",
        parts: [["put it in brackets", "bracket", "ngoặc"], ["taking away a negative is adding", "adding", "add ", "plus", "cộng"], ["so the answer is bigger than 10", "bigger", "greater", "more than", "lớn hơn", "tăng"]],
        model: ["I put the negative number in brackets: 10 − (−6). Taking away a negative is the same as adding, so it is 10 + 6 = 16, which is bigger than 10.", "Tớ đặt số âm trong ngoặc: 10 − (−6). Trừ một số âm cũng như cộng, nên là 10 + 6 = 16, lớn hơn 10."]
      }
    }
  },
  "8/2.3": {
    film: "m8-2-3",
    guess: {
      q: ["A garden bed is 5 m wide and x m long. You make it 2 m longer. How much does the area grow?", "Một luống vườn rộng 5 m và dài x m. Em kéo dài nó thêm 2 m. Diện tích tăng thêm bao nhiêu?"],
      choices: [
        { t: ["2 m², because it is 2 m longer", "2 m², vì dài thêm 2 m"] },
        { t: ["10 m²", "10 m²"], ok: true },
        { t: ["Nobody can know without x", "Không biết x thì không ai biết được"] }
      ],
      after: ["The new piece is a rectangle, 5 m by 2 m, so it is 10 m², whatever x is. The whole bed is 5(x + 2) = 5x + 10. The 5 multiplies both parts, not only the x.", "Phần mới là hình chữ nhật 5 m × 2 m, nên bằng 10 m², x là bao nhiêu cũng vậy. Cả luống là 5(x + 2) = 5x + 10. Số 5 nhân với cả hai phần, không chỉ với x."]
    },
    recall: {
      q: ["How do you expand something like −4(a + 3) + 6a and make it as short as possible?", "Làm sao mở ngoặc một biểu thức như −4(a + 3) + 6a rồi viết cho gọn nhất?"],
      parts: [["multiply every term inside", "every term", "each term", "both terms", "everything inside", "mọi số hạng", "từng số hạng", "cả hai số hạng"], ["take care of the minus sign", "minus sign", "negative", "signs", "dấu trừ", "số âm"], ["collect like terms", "like terms", "collect", "đồng dạng", "gộp"]],
      model: ["I multiply every term inside by −4, and I take the minus sign with me each time. Then I collect like terms: −4a − 12 + 6a = 2a − 12.", "Em nhân −4 với mọi số hạng trong ngoặc, lần nào cũng mang theo dấu trừ. Rồi em gộp các số hạng đồng dạng: −4a − 12 + 6a = 2a − 12."]
    },
    riddle: {
      q: ["Think of a number. Add 5. Double it. Subtract 4. Halve it. Take away your first number. I know what you have: 3! How can I know?", "Nghĩ một số. Cộng 5. Nhân đôi. Trừ 4. Chia đôi. Trừ đi số ban đầu. Em đang có số 3! Vì sao đoán được nhỉ?"],
      a: ["Call your number n. Doubling gives 2(n + 5) = 2n + 10. Subtract 4: 2n + 6. Halve it: n + 3. Take away n and only 3 is left. Your number disappears, so the trick works for everybody!", "Gọi số của em là n. Nhân đôi được 2(n + 5) = 2n + 10. Trừ 4: 2n + 6. Chia đôi: n + 3. Trừ n đi thì chỉ còn 3. Số em nghĩ biến mất, nên ai chơi cũng ra 3!"]
    },
    teach: {
      says: [
        { t: ["x(x + 4) = x² + 4x", "x(x + 4) = x² + 4x"] },
        { t: ["3(2a + 1) = 6a + 3", "3(2a + 1) = 6a + 3"] },
        { t: ["−2(y − 6) = −2y − 12", "−2(y − 6) = −2y − 12"], bad: true }
      ],
      why: {
        q: ["But there is a minus outside and a minus inside. Minus everywhere, so the answer is minus too!", "Nhưng ngoài ngoặc có dấu trừ, trong ngoặc cũng có dấu trừ. Toàn trừ là trừ, nên kết quả cũng trừ chứ!"],
        choices: [
          { t: ["Try y = 6: the bracket is 0, so the answer must be 0. Yours gives −24", "Thử y = 6: trong ngoặc là 0, nên kết quả phải là 0. Của bạn lại ra −24"], ok: true },
          { t: ["The minus outside only changes the first term", "Dấu trừ bên ngoài chỉ tác động lên số hạng đầu"], no: ["Then −2(y + 6) ends with + 12? For y = 0 it is −2 × 6 = −12!", "Thế −2(y + 6) kết thúc bằng + 12 à? Với y = 0 nó là −2 × 6 = −12 mà!"] },
          { t: ["Two minus signs in one line always make a plus", "Cứ có hai dấu trừ trên một dòng là thành cộng"], no: ["−2 − 6 has two minus signs, and it is −8!", "−2 − 6 có hai dấu trừ mà bằng −8 đấy thôi!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I expand −2(y − 6)?", "Giảng lại cho tớ nhé: mở ngoặc −2(y − 6) thế nào?"],
        start: "The −2 multiplies…",
        parts: [["−2 multiplies both terms", "both", "each term", "every term", "cả hai", "từng số hạng"], ["−2 × −6 is positive", "positive", "+ 12", "plus 12", "dương"], ["check with a number", "check", "test", "try", "thử", "kiểm tra"]],
        model: ["I multiply both terms by −2. Negative times negative is positive, so I get −2y + 12. Then I check with a number: for y = 6 both are 0.", "Tớ nhân −2 với cả hai số hạng. Âm nhân âm ra dương, nên được −2y + 12. Rồi tớ kiểm tra bằng một số: với y = 6 thì cả hai đều bằng 0."]
      }
    }
  },
  "8/2.4": {
    film: "m8-2-4",
    guess: {
      q: ["You have 6 long mats and 15 small square mats. Every row must look the same, and no mat is left over. What is the largest number of rows?", "Em có 6 tấm thảm dài và 15 tấm thảm vuông nhỏ. Hàng nào cũng phải giống nhau và không thừa tấm nào. Xếp được nhiều nhất mấy hàng?"],
      choices: [
        { t: ["6 rows, one long mat in each", "6 hàng, mỗi hàng một tấm dài"] },
        { t: ["5 rows, because 15 ÷ 5 = 3", "5 hàng, vì 15 ÷ 5 = 3"] },
        { t: ["3 rows", "3 hàng"], ok: true }
      ],
      after: ["The number of rows must go into 6 and into 15. The largest such number is 3, and each row has 2 long mats and 5 small ones. With letters: 6x + 15 = 3(2x + 5). That is factorising!", "Số hàng phải là ước của cả 6 và 15. Số lớn nhất như vậy là 3, mỗi hàng có 2 tấm dài và 5 tấm nhỏ. Viết bằng chữ: 6x + 15 = 3(2x + 5). Đó chính là phân tích thành nhân tử!"]
    },
    recall: {
      q: ["How do you factorise 10a + 25? Tell me each step, and how you know that you are right.", "Phân tích 10a + 25 thành nhân tử thế nào? Kể từng bước, và làm sao biết mình đúng?"],
      parts: [["find the highest common factor", "highest common factor", "hcf", "biggest", "largest", "ưcln", "lớn nhất"], ["write it outside the brackets", "outside", "in front", "ra ngoài"], ["divide each term by it", "divid", "chia"], ["check by expanding", "expand", "multiply back", "mở ngoặc"]],
      model: ["I find the highest common factor, 5, and write it outside the brackets. I divide each term by 5: 5(2a + 5). Then I expand to check that I get 10a + 25 again.", "Em tìm ƯCLN là 5 và đặt ra ngoài ngoặc. Em chia từng số hạng cho 5: 5(2a + 5). Rồi em mở ngoặc lại để xem có ra 10a + 25 không."]
    },
    riddle: {
      q: ["Write any three-digit number twice, like 358358. Divide it by 7, then by 11, then by 13 on a calculator. What happens, and why?", "Viết một số có ba chữ số hai lần liền nhau, ví dụ 358358. Dùng máy tính chia cho 7, rồi cho 11, rồi cho 13. Chuyện gì xảy ra, và vì sao?"],
      a: ["You get your three-digit number back! If it is n, then writing it twice makes 1000n + n. Factorise: n(1000 + 1) = 1001n. And 7 × 11 × 13 = 1001, so the three divisions take the 1001 away.", "Em nhận lại đúng số ba chữ số của mình! Gọi số đó là n, viết hai lần thành 1000n + n. Đặt n ra ngoài: n(1000 + 1) = 1001n. Mà 7 × 11 × 13 = 1001, nên ba phép chia làm mất đúng số 1001."]
    },
    teach: {
      says: [
        { t: ["7y + 7 = 7(y + 0), because I took the 7 out.", "7y + 7 = 7(y + 0), vì tớ đã lấy số 7 ra rồi."], bad: true },
        { t: ["6x + 9 = 3(2x + 3)", "6x + 9 = 3(2x + 3)"] },
        { t: ["x² + 2x = x(x + 2)", "x² + 2x = x(x + 2)"] }
      ],
      why: {
        q: ["But the 7 is outside now. If I take my only biscuit out of the box, the box is empty!", "Nhưng số 7 ra ngoài rồi mà. Hộp có một cái bánh, tớ lấy ra thì hộp rỗng chứ!"],
        choices: [
          { t: ["The 7 stays inside too: 7(y + 7)", "Số 7 vẫn ở cả bên trong: 7(y + 7)"], no: ["If I expand that, I get 7y + 49. Too much!", "Mở ngoặc ra thì được 7y + 49. Nhiều quá!"] },
          { t: ["You do not take away, you divide: 7 ÷ 7 = 1, not 0", "Ở đây không phải bớt đi mà là chia: 7 ÷ 7 = 1, không phải 0"], ok: true },
          { t: ["7y and 7 have no common factor", "7y và 7 không có ước chung"], no: ["But 7 goes into 7y, and 7 goes into 7!", "Nhưng 7y chia hết cho 7, mà 7 cũng chia hết cho 7!"] }
        ]
      },
      tell: {
        q: ["Tell me again: what stays in the brackets when I factorise 7y + 7?", "Giảng lại cho tớ nhé: khi phân tích 7y + 7, trong ngoặc còn lại gì?"],
        start: "I do not take away the 7. I…",
        parts: [["divide each term by 7", "divid", "÷", "chia"], ["a 1 is left", "a 1 ", "1 is left", "leaves 1", "y + 1", "số 1", "còn 1"], ["check by expanding", "expand", "check", "multiply back", "mở ngoặc", "kiểm tra"]],
        model: ["I divide each term by 7. 7y ÷ 7 is y, and 7 ÷ 7 leaves 1, so it is 7(y + 1). If I expand it, I get 7y + 7 again.", "Tớ chia từng số hạng cho 7. 7y ÷ 7 là y, còn 7 ÷ 7 được 1, nên là 7(y + 1). Mở ngoặc ra, tớ lại có 7y + 7."]
      }
    }
  },
  "8/2.5": {
    film: "m8-2-5",
    guess: {
      q: ["A bus is as long as 6 metres plus half a bus. How long is the bus?", "Một chiếc xe buýt dài bằng 6 mét cộng với nửa chiếc xe buýt. Xe buýt dài bao nhiêu?"],
      choices: [
        { t: ["12 m", "12 m"], ok: true },
        { t: ["9 m, because half of 6 is 3, and 6 + 3 = 9", "9 m, vì nửa của 6 là 3, và 6 + 3 = 9"] },
        { t: ["6 m", "6 m"] }
      ],
      after: ["Take half a bus away from both. What is left? Half a bus is as long as 6 m, so a whole bus is 12 m. Doing the same on both sides is the secret of every equation.", "Bớt nửa chiếc xe buýt ở cả hai bên. Còn lại gì? Nửa chiếc xe dài bằng 6 m, nên cả chiếc dài 12 m. Làm giống nhau ở cả hai bên là bí quyết của mọi phương trình."]
    },
    recall: {
      q: ["An equation has x on the left and also on the right. How do you find x, and how can you be sure of it?", "Một phương trình có x ở bên trái và cả bên phải. Em tìm x thế nào, và làm sao chắc chắn là đúng?"],
      parts: [["do the same to both sides", "both sides", "hai vế"], ["bring the x terms to one side", "one side", "một vế"], ["use inverse operations", "inverse", "opposite", "undo", "ngược"], ["check: put the answer back", "check", "put it back", "put the answer", "thử lại", "kiểm tra"]],
      model: ["I do the same to both sides. First I bring all the x terms to one side, then I use inverse operations until x is alone. To check, I put the answer back into the equation.", "Em làm giống nhau ở cả hai vế. Trước tiên dồn các số hạng có x về một vế, rồi dùng phép toán ngược đến khi x đứng một mình. Cuối cùng thay vào phương trình để thử lại."]
    },
    riddle: {
      q: ["The sign = is less than 500 years old. Why do you think its inventor chose two lines of the same length?", "Dấu = chưa đến 500 tuổi. Theo em, vì sao người nghĩ ra nó lại chọn hai vạch dài bằng nhau?"],
      a: ["Robert Recorde, from Wales, used it in a book in 1557. He was tired of writing \"is equal to\" again and again. He chose two parallel lines of one length because, he wrote, no two things can be more equal!", "Robert Recorde, người xứ Wales, dùng nó trong một cuốn sách năm 1557. Ông mệt vì cứ phải viết đi viết lại chữ \"bằng\". Ông chọn hai vạch song song dài như nhau vì, theo lời ông, không có hai thứ nào bằng nhau hơn thế!"]
    },
    teach: {
      says: [
        { t: ["If x − 4 = 9, then x = 13.", "Nếu x − 4 = 9 thì x = 13."] },
        { t: ["If 2x + 6 = 20, then x + 6 = 10.", "Nếu 2x + 6 = 20 thì x + 6 = 10."], bad: true },
        { t: ["If 3x = x + 10, then x = 5.", "Nếu 3x = x + 10 thì x = 5."] }
      ],
      why: {
        q: ["But I did the same on both sides! Half of 2x is x, and half of 20 is 10.", "Nhưng tớ làm giống nhau ở cả hai vế mà! Nửa của 2x là x, nửa của 20 là 10."],
        choices: [
          { t: ["You may never divide before you subtract", "Không bao giờ được chia trước khi trừ"], no: ["With 2(x + 3) = 20 I divided first and got x + 3 = 10. That was fine!", "Với 2(x + 3) = 20, tớ chia trước, được x + 3 = 10. Có sao đâu!"] },
          { t: ["You should double the 20, not halve it", "Phải nhân đôi số 20, chứ không chia đôi"], no: ["Halve one side and double the other? My scales would tip over!", "Một vế chia đôi, một vế nhân đôi? Cái cân của tớ nghiêng mất!"] },
          { t: ["You forgot to halve the 6. Half of the whole left side is x + 3", "Bạn quên chia đôi số 6. Nửa của cả vế trái là x + 3"], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: what must I watch when I divide an equation by 2?", "Giảng lại cho tớ nhé: khi chia một phương trình cho 2, tớ phải để ý điều gì?"],
        start: "The equation is like scales, so…",
        parts: [["divide the whole side, every term", "whole side", "every term", "each term", "everything", "the 6 too", "cả vế", "mọi số hạng", "cả số 6"], ["keep the scales balanced", "balance", "level", "stay equal", "cân"], ["it is easier to subtract the 6 first", "subtract", "take away", "trừ"]],
        model: ["The scales stay balanced only if I halve the whole side, so the 6 too. It is easier to subtract 6 first: 2x = 14, then x = 7.", "Cân chỉ thăng bằng nếu tớ chia đôi cả vế, tức là cả số 6 nữa. Dễ hơn là trừ 6 trước: 2x = 14, rồi x = 7."]
      }
    }
  },
  "8/2.6": {
    film: null,
    guess: {
      q: ["A sign at a ride says: \"You must be taller than 120 cm.\" What is the smallest height that is allowed?", "Biển ở một trò chơi ghi: \"Phải cao hơn 120 cm.\" Chiều cao nhỏ nhất được chơi là bao nhiêu?"],
      choices: [
        { t: ["120 cm", "120 cm"] },
        { t: ["There is no smallest height", "Không có chiều cao nhỏ nhất nào cả"], ok: true },
        { t: ["121 cm", "121 cm"] }
      ],
      after: ["120.1 cm is allowed. So is 120.01 cm, and 120.001 cm… You can always get closer to 120, but 120 itself is not allowed. On a number line we show this with an open circle.", "120.1 cm thì được. 120.01 cm cũng được, 120.001 cm cũng được… Lúc nào cũng có số gần 120 hơn nữa, nhưng chính số 120 thì không được. Trên trục số, ta vẽ một vòng tròn rỗng."]
    },
    recall: {
      q: ["What is the difference between the signs < and ≤, and how does a number line show it?", "Dấu < và dấu ≤ khác nhau ở đâu, và trên trục số thì vẽ thế nào?"],
      parts: [["≤ means the number itself is allowed", "equal", "includ", "itself", "bằng", "chính số"], ["open circle for <", "open", "empty", "rỗng"], ["closed circle for ≤", "closed", "solid", "filled", "đặc"]],
      model: ["< means less than. ≤ means less than or equal to, so the number itself is included. On a number line, < has an open circle and ≤ has a closed circle.", "< nghĩa là nhỏ hơn. ≤ nghĩa là nhỏ hơn hoặc bằng, nên lấy cả chính số đó. Trên trục số, < là vòng tròn rỗng, còn ≤ là vòng tròn đặc."]
    },
    riddle: {
      q: ["Can you put rock, paper and scissors in order, from the strongest to the weakest?", "Em có xếp được búa, bao, kéo theo thứ tự từ mạnh nhất đến yếu nhất không?"],
      a: ["No! Rock beats scissors, scissors beat paper, but paper beats rock: you go round in a circle. Numbers never do that. If a > b and b > c, then a > c, always. That is why we can put all numbers on one line.", "Không! Búa thắng kéo, kéo thắng bao, nhưng bao lại thắng búa: cứ chạy vòng tròn. Các số thì không bao giờ như vậy. Nếu a > b và b > c thì luôn có a > c. Vì thế ta xếp được mọi số trên một đường thẳng."]
    },
    teach: {
      says: [
        { t: ["If x ≥ 4, then x can be 4.", "Nếu x ≥ 4 thì x có thể là 4."] },
        { t: ["x > 3 says the same as 3 < x.", "x > 3 cũng có nghĩa như 3 < x."] },
        { t: ["There are 4 whole numbers x with 3 < x < 7, because 7 − 3 = 4.", "Có 4 số nguyên x với 3 < x < 7, vì 7 − 3 = 4."], bad: true }
      ],
      why: {
        q: ["But 7 − 3 is 4! I can show you on the number line: 4 jumps from 3 to 7.", "Nhưng 7 − 3 đúng là 4 mà! Tớ chỉ trên trục số cho xem: từ 3 đến 7 là 4 bước nhảy."],
        choices: [
          { t: ["You must count both ends, so there are 5 numbers", "Phải đếm cả hai đầu, nên có 5 số"], no: ["But 3 < 3 is not true. 3 is not less than itself!", "Nhưng 3 < 3 là sai. 3 đâu có nhỏ hơn chính nó!"] },
          { t: ["You counted jumps. The 4th jump lands on 7, and 7 is not allowed", "Bạn đếm bước nhảy. Bước thứ 4 rơi vào số 7, mà 7 thì không được lấy"], ok: true },
          { t: ["You may not subtract when there is a < sign", "Có dấu < thì không được làm phép trừ"], no: ["But from x > 8 we get x − 2 > 6. That is subtracting!", "Nhưng từ x > 8 ta có x − 2 > 6. Đó là trừ mà!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I count the whole numbers with 3 < x < 7?", "Giảng lại cho tớ nhé: đếm các số nguyên với 3 < x < 7 thế nào?"],
        start: "Before you count, look at…",
        parts: [["look at the two ends", "ends", "3 and 7", "hai đầu", "3 và 7"], ["the sign < leaves them out", "leave", "not allowed", "not includ", "not count", "không lấy", "không được lấy", "không tính"], ["list the numbers", "list", "write them", "4, 5, 6", "4, 5 and 6", "liệt kê", "4, 5 và 6"]],
        model: ["I look at the two ends first. The sign < leaves out 3 and 7. Then I list the numbers: 4, 5 and 6. There are three.", "Tớ nhìn hai đầu trước. Dấu < nghĩa là không lấy 3 và 7. Rồi tớ liệt kê các số: 4, 5 và 6. Có ba số."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/2"] = {
  parts: [
    { sec: "2.1", name: ["expressions", "biểu thức"], words: ["expression", "biểu thức"], ask: ["How can you write it with a letter, before you know the number?", "Khi chưa biết số đó, em viết bằng chữ cái thế nào?"] },
    { sec: "2.2", name: ["formulae", "công thức"], words: ["formula", "substitut", "in place of", "công thức", "thế số", "thay"], ask: ["Is there one rule that works every time, for any number you put in?", "Có quy tắc nào dùng được mọi lần, đặt số nào vào cũng tính được không?"] },
    { sec: "2.3", name: ["expanding brackets", "mở ngoặc"], words: ["expand", "multiply out", "mở ngoặc"], ask: ["What does it look like without the brackets?", "Nếu không còn dấu ngoặc thì trông nó thế nào?"] },
    { sec: "2.4", name: ["factorising", "phân tích thành nhân tử"], words: ["factor", "nhân tử", "ước chung", "ưcln", "thừa số chung"], ask: ["Is there something that all the terms share?", "Các số hạng có gì chung không?"] },
    { sec: "2.5", name: ["equations", "phương trình"], words: ["equation", "solv", "giải phương trình", "lập phương trình", "được phương trình", "có phương trình", "hai vế"], ask: ["If you know the result, how do you find the number?", "Nếu biết kết quả rồi thì tìm số ban đầu thế nào?"] },
    { sec: "2.6", name: ["inequalities", "bất phương trình"], words: ["inequalit", "at least", "at most", "less than", "more than", "greater than", "≤", "≥", "bất phương trình", "bất đẳng thức", "ít nhất", "nhiều nhất", "lớn hơn", "nhỏ hơn", "không quá"], ask: ["Which numbers are possible, and which are too big or too small?", "Những số nào là có thể, số nào thì quá lớn hoặc quá nhỏ?"] }
  ],
  tasks: [
    {
      id: "trip", icon: "🚌",
      q: ["20 students go to a science park. Each one needs a ticket for t dollars and a lunch for 3 dollars. The class has 160 dollars. Help the teacher plan, and use as much of this unit as you can.", "20 học sinh đi công viên khoa học. Mỗi bạn cần một vé giá t đô la và một bữa trưa giá 3 đô la. Cả lớp có 160 đô la. Giúp cô giáo lên kế hoạch, dùng càng nhiều kiến thức của chương càng tốt."],
      start: "One student pays…",
      model: ["One student pays t + 3 dollars. This is an expression, so the formula for the class is C = 20(t + 3). If I expand it, I get 20t + 60: tickets and lunches separately. I can factorise it back, because 20 is a common factor. When the class spends all its money, I solve the equation 20t + 60 = 160, so t = 5. But they may also spend less, so a ticket can cost at most 5 dollars: t ≤ 5.", "Một bạn trả t + 3 đô la. Đây là một biểu thức, nên công thức cho cả lớp là C = 20(t + 3). Nếu mở ngoặc thì được 20t + 60: tiền vé và tiền ăn tách riêng. Em có thể phân tích ngược lại, vì 20 là ước chung. Nếu tiêu hết tiền thì em giải phương trình 20t + 60 = 160, nên t = 5. Nhưng lớp cũng có thể tiêu ít hơn, nên vé giá nhiều nhất là 5 đô la: t ≤ 5."]
    },
    {
      id: "magic", icon: "🎩",
      q: ["A magician says: \"Think of a whole number from 1 up. Add 4, multiply by 3, subtract 6. Tell me the result and I will tell you your number!\" Explain the secret with the whole unit.", "Ảo thuật gia nói: \"Nghĩ một số nguyên từ 1 trở lên. Cộng 4, nhân 3, trừ 6. Cho tôi biết kết quả, tôi sẽ nói số của bạn!\" Hãy giải thích bí mật bằng kiến thức cả chương."],
      start: "Call the secret number n. Then…",
      model: ["Call the number n. The steps make the expression 3(n + 4) − 6. If I expand it, I get 3n + 12 − 6 = 3n + 6, and because 3 is a common factor, this is 3(n + 2). So the magician has an easy formula: R = 3(n + 2). If I say 36, he solves the equation 3(n + 2) = 36, so n = 10. And the result is always at least 9, because n is at least 1. If I say 5, he knows that I made a mistake!", "Gọi số đó là n. Các bước tạo thành biểu thức 3(n + 4) − 6. Nếu mở ngoặc thì được 3n + 12 − 6 = 3n + 6, và vì 3 là ước chung nên bằng 3(n + 2). Vậy ảo thuật gia có công thức dễ nhớ: R = 3(n + 2). Nếu em nói 36 thì ông giải phương trình 3(n + 2) = 36, nên n = 10. Kết quả luôn ít nhất là 9, vì n ít nhất là 1. Nếu em nói 5 thì ông biết ngay em tính nhầm!"]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent your own number trick or your own story with an unknown number. It must need at least two lessons of this unit. Then explain how it works.", "Tự nghĩ ra một trò ảo thuật với số, hoặc một câu chuyện có số chưa biết, phải dùng ít nhất hai bài của chương này. Rồi giải thích vì sao nó đúng."],
      start: "Think of a number, then…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
