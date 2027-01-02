// 🏮 The village of Maths 8, unit 10. Format and rules: VILLAGE_GUIDE.md. Texts are pairs [English, Vietnamese].
window.GAME_VILLAGE = Object.assign(window.GAME_VILLAGE || {}, {
  "8/10.1": {
    film: "m8-10-1",
    guess: {
      q: ["A balloon grows from 40 cm to 60 cm: that is 50% more. Then it shrinks back from 60 cm to 40 cm. By what percentage does it get smaller?", "Một quả bóng bay phồng từ 40 cm lên 60 cm: tăng 50%. Rồi nó xẹp từ 60 cm về lại 40 cm. Nó giảm bao nhiêu phần trăm?"],
      choices: [
        { t: ["50%, because it is the same 20 cm", "50%, vì vẫn là 20 cm đó"] },
        { t: ["20%, because it loses 20 cm", "20%, vì nó mất 20 cm"] },
        { t: ["About 33%", "Khoảng 33%"], ok: true }
      ],
      after: ["The change is 20 cm both times, but it is compared with a different start. 20 is half of 40, but only one third of 60. So the same change can be +50% and about −33%.", "Cả hai lần đều thay đổi 20 cm, nhưng được so với hai giá trị ban đầu khác nhau. 20 là một nửa của 40, nhưng chỉ là một phần ba của 60. Vì thế cùng một thay đổi mà có thể là +50% và khoảng −33%."]
    },
    recall: {
      q: ["Something was big and now it is smaller (or the other way round). How do you work out the percentage change?", "Một thứ đang lớn rồi nhỏ đi (hoặc ngược lại). Làm sao tính phần trăm thay đổi?"],
      parts: [["find the difference", "difference", "subtract", "hiệu", "trừ"], ["divide", "divide", "÷", "chia"], ["by the original value", "original", "old value", "ban đầu", "giá trị cũ"], ["times 100", "100", "hundred", "một trăm"]],
      model: ["Find the difference between the new value and the old value. Divide it by the original value, not by the new one. Then multiply by 100 to get a percentage.", "Tìm hiệu giữa giá trị mới và giá trị cũ. Chia hiệu đó cho giá trị ban đầu, không phải giá trị mới. Rồi nhân với 100 để được phần trăm."]
    },
    riddle: {
      q: ["Never put a full glass bottle of water in the freezer! Water gets about 9% bigger when it freezes. And when the ice melts again, does it get 9% smaller?", "Đừng bao giờ cho chai thủy tinh đầy nước vào ngăn đá! Nước đóng băng thì to thêm khoảng 9%. Vậy khi băng tan, thể tích có giảm đi 9% không?"],
      a: ["Not quite! 100 ml of water becomes about 109 ml of ice. The ice loses 9 ml when it melts, but 9 out of 109 is only about 8%. The change is the same, the start is different. And the 9% is strong enough to break the bottle!", "Không hẳn! 100 ml nước thành khoảng 109 ml băng. Khi tan, băng mất 9 ml, nhưng 9 trên 109 chỉ khoảng 8%. Lượng thay đổi như nhau, chỉ khác giá trị ban đầu. Còn 9% đó đủ mạnh để làm vỡ cả chai!"]
    },
    teach: {
      says: [
        { t: ["If you increase a number by 50%, you add half of it.", "Tăng một số thêm 50% nghĩa là cộng thêm một nửa của nó."] },
        { t: ["My cat video went from 50 views to 200 views. That is an increase of 400%.", "Video mèo của tớ từ 50 lượt xem lên 200 lượt xem. Thế là tăng 400%."], bad: true },
        { t: ["When all the cheese is eaten, the amount of cheese has gone down by 100%.", "Khi ăn hết sạch phô mai thì lượng phô mai đã giảm 100%."] }
      ],
      why: {
        q: ["But 200 is 4 times 50, and 4 times is 400%! My calculator says so too!", "Nhưng 200 gấp 4 lần 50, mà gấp 4 lần là 400%! Máy tính cũng bảo thế!"],
        choices: [
          { t: ["200 is 400% OF 50. But the first 100% was there already. Only 150 is new, and 150 is 300% of 50.", "200 BẰNG 400% của 50. Nhưng 100% đầu tiên đã có sẵn rồi. Chỉ 150 là mới, mà 150 là 300% của 50."], ok: true },
          { t: ["No, it is 150%, because there are 150 new views", "Không, là 150%, vì có thêm 150 lượt xem"], no: ["150 new views, yes. But 150% of 50 is only 75!", "Đúng là thêm 150 lượt. Nhưng 150% của 50 chỉ là 75 thôi!"] },
          { t: ["No, it is 75%, because 150 ÷ 200 = 0.75", "Không, là 75%, vì 150 ÷ 200 = 0.75"], no: ["You divided by the new number. But I started with 50 views, not 200!", "Bạn chia cho số mới rồi. Nhưng lúc đầu tớ có 50 lượt xem, đâu phải 200!"] }
        ]
      },
      tell: {
        q: ["Tell me again: how do I find the increase in % when my views grow so much?", "Giảng lại cho tớ nhé: lượt xem tăng nhiều như thế thì tính phần trăm tăng ra sao?"],
        start: "Look only at the views that are new…",
        parts: [["only the new part", "new part", "extra", "difference", "phần tăng thêm", "phần mới"], ["divide by the start", "start", "original", "ban đầu", "lúc đầu"], ["the first 100% does not count", "already", "100%", "có sẵn", "đã có"]],
        model: ["I take only the extra views: 200 − 50 = 150. I divide them by the number at the start: 150 ÷ 50 = 3, so that is 300%. The 50 views that I already had are not part of the increase.", "Tớ chỉ lấy phần tăng thêm: 200 − 50 = 150. Tớ chia cho số lúc đầu: 150 ÷ 50 = 3, tức là 300%. 50 lượt xem đã có từ trước không nằm trong phần tăng."]
      }
    }
  },
  "8/10.2": {
    film: "m8-10-2",
    guess: {
      q: ["A café takes 20% off for children and adds 10% for service. What is better for you: first take 20% off, or first add 10%?", "Một quán giảm 20% cho trẻ em và cộng 10% phí phục vụ. Cách nào có lợi cho em hơn: giảm 20% trước, hay cộng 10% trước?"],
      choices: [
        { t: ["First take 20% off: then the 10% is smaller", "Giảm 20% trước: khi đó phần 10% nhỏ hơn"] },
        { t: ["You pay the same", "Trả tiền như nhau"], ok: true },
        { t: ["First add 10%: then the 20% off is bigger", "Cộng 10% trước: khi đó phần giảm 20% lớn hơn"] }
      ],
      after: ["Taking 20% off means × 0.8. Adding 10% means × 1.1. You can multiply in any order: a $50 meal costs 50 × 0.8 × 1.1 = $44, and 50 × 1.1 × 0.8 = $44. One multiplication for each change!", "Giảm 20% nghĩa là × 0.8. Cộng 10% nghĩa là × 1.1. Nhân theo thứ tự nào cũng được: bữa ăn $50 thành 50 × 0.8 × 1.1 = $44, và 50 × 1.1 × 0.8 = $44. Mỗi lần thay đổi chỉ cần một phép nhân!"]
    },
    recall: {
      q: ["How can you make a value go up or down by a percentage with only ONE calculation?", "Làm sao tăng hoặc giảm một giá trị theo phần trăm mà chỉ cần MỘT phép tính?"],
      parts: [["the old value is 100%", "100%", "old value", "giá trị cũ"], ["up: add", "add the", "more than 1", "cộng", "lớn hơn 1"], ["down: subtract", "subtract", "take away", "less than 1", "trừ", "nhỏ hơn 1"], ["write the multiplier and multiply", "multipl", "nhân"]],
      model: ["The old value is 100%. To go up, add the percentage to it. To go down, subtract it. Write the result as a decimal: this is the multiplier. For 30% more it is 1.3, for 30% less it is 0.7.", "Giá trị cũ là 100%. Muốn tăng thì cộng thêm số phần trăm. Muốn giảm thì trừ đi. Viết kết quả thành số thập phân: đó là hệ số nhân. Tăng 30% thì là 1.3, giảm 30% thì là 0.7."]
    },
    riddle: {
      q: ["A giant pumpkin gets 10% heavier every day. After how many days is it twice as heavy? It is not 10!", "Một quả bí ngô khổng lồ mỗi ngày nặng thêm 10%. Sau mấy ngày thì nó nặng gấp đôi? Không phải 10 ngày đâu!"],
      a: ["After a little more than 7 days! Multiply by 1.1 again and again: after 7 days the multiplier is about 1.95, after 8 days about 2.14. It goes faster than you think, because each new 10% belongs to a bigger pumpkin.", "Sau hơn 7 ngày một chút! Cứ nhân với 1.1 mãi: sau 7 ngày hệ số khoảng 1.95, sau 8 ngày khoảng 2.14. Nhanh hơn em tưởng, vì mỗi lần 10% mới lại tính trên một quả bí to hơn."]
    },
    teach: {
      says: [
        { t: ["50% off, and then another 50% off: the T-shirt is free!", "Giảm 50%, rồi giảm thêm 50% nữa: cái áo miễn phí!"], bad: true },
        { t: ["If I multiply a price by 0.9, it goes down by 10%.", "Nhân giá tiền với 0.9 thì giá giảm 10%."] },
        { t: ["If I multiply a price by 1.07, it goes up by 7%.", "Nhân giá tiền với 1.07 thì giá tăng 7%."] }
      ],
      why: {
        q: ["But 50 + 50 = 100, and 100% off means free!", "Nhưng 50 + 50 = 100, mà giảm 100% là miễn phí chứ!"],
        choices: [
          { t: ["The second 50% does not count, so you pay half", "Lần giảm 50% thứ hai không tính, nên bạn trả một nửa"], no: ["It does count! I saw the price go down two times.", "Có tính mà! Tớ thấy giá giảm hai lần rõ ràng."] },
          { t: ["Shops never take money off two times", "Cửa hàng không bao giờ giảm giá hai lần"], no: ["This one does! And the shopkeeper still wants money from me. Why?", "Cửa hàng này có đấy! Thế mà bác bán hàng vẫn đòi tiền tớ. Vì sao?"] },
          { t: ["The second 50% is half of the NEW price. 0.5 × 0.5 = 0.25, so you still pay a quarter.", "Lần thứ hai là 50% của giá MỚI. 0.5 × 0.5 = 0.25, nên bạn vẫn trả một phần tư."], ok: true }
        ]
      },
      tell: {
        q: ["Tell me again: a price changes two times. How do I work out the whole change?", "Giảng lại cho tớ nhé: giá thay đổi hai lần. Tính cả hai lần gộp lại thế nào?"],
        start: "Do not add the percentages. Instead…",
        parts: [["a multiplier for each change", "multiplier", "hệ số"], ["multiply them", "multiply", "times", "×", "nhân hai", "nhân chúng"], ["the second change uses the new price", "new price", "new value", "giá mới", "giá trị mới"]],
        model: ["I find the multiplier for each change. Then I multiply the two numbers together. I cannot just add the percentages, because the second change works on the new price.", "Tớ tìm hệ số của từng lần thay đổi. Rồi tớ nhân hai hệ số với nhau. Không được cộng các phần trăm, vì lần thứ hai tính trên giá mới."]
      }
    }
  }
});

window.GAME_LINK = window.GAME_LINK || {};
window.GAME_LINK["8/10"] = {
  parts: [
    { sec: "10.1", name: ["percentage change", "phần trăm thay đổi"], words: ["original", "percentage change", "percentage increase", "percentage decrease", "old price", "old value", "old level", "difference", "giá cũ", "giá trị cũ", "ban đầu", "phần trăm tăng", "phần trăm giảm", "mực nước cũ"], ask: ["Percent of what? Which number do you compare with?", "Phần trăm của cái gì? Em đang so với số nào?"] },
    { sec: "10.2", name: ["multipliers", "hệ số nhân"], words: ["multiplier", "multiply by", "times 0.", "times 1.", "× 0.", "× 1.", "hệ số", "nhân với"], ask: ["Can you do the whole change with one multiplication?", "Em có làm cả lần thay đổi đó bằng một phép nhân được không?"] }
  ],
  tasks: [
    {
      id: "sale", icon: "🏷️",
      q: ["At night a shop raises all its prices by 25%. In the morning a big poster says: \"SALE! 20% OFF!\" Is it a real sale? Explain to the customers.", "Ban đêm, một cửa hàng tăng mọi giá thêm 25%. Sáng ra có tấm biển to: \"GIẢM GIÁ 20%!\" Đây có phải giảm giá thật không? Hãy giải thích cho khách hàng."],
      start: "Take something that cost $40 yesterday…",
      model: ["It is not a real sale, because you pay exactly the old price. The multiplier for 25% more is 1.25, and for 20% less it is 0.8. 1.25 × 0.8 = 1, so nothing changes. If something cost $40, then it cost $50 at night and $40 again in the morning. The difference is $10 both times. But 10 is 25% of 40 and only 20% of 50, so the percentages look different.", "Đây không phải giảm giá thật, vì khách trả đúng bằng giá cũ. Hệ số nhân của tăng 25% là 1.25, của giảm 20% là 0.8. 1.25 × 0.8 = 1, nên chẳng có gì thay đổi. Nếu món đồ giá $40 thì ban đêm thành $50, sáng ra lại về $40. Hai lần đều chênh $10. Nhưng 10 là 25% của 40, còn chỉ là 20% của 50, nên hai số phần trăm trông khác nhau."]
    },
    {
      id: "lake", icon: "🌊",
      q: ["In the dry season a lake loses 60% of its water. Someone says: \"The rain must bring 60% more, and the lake is full again.\" What is wrong, and what is right?", "Mùa khô, một cái hồ mất 60% lượng nước. Có người nói: \"Mưa xuống, nước tăng 60% là hồ lại đầy.\" Sai ở đâu, và thế nào mới đúng?"],
      start: "If the full lake is 100%, then after the dry season…",
      model: ["After losing 60%, only 40% of the original water is left, so the multiplier is 0.4. If the water grows by 60%, I multiply by 1.6, and 0.4 × 1.6 is only 0.64, so the lake is not full. To get back to 1, I need the multiplier 1 ÷ 0.4 = 2.5. That is an increase of 150%! The number is so big because now we compare with the small amount, not with the full lake.", "Sau khi mất 60%, chỉ còn 40% lượng nước ban đầu, nên hệ số nhân là 0.4. Nếu nước tăng 60% thì em nhân với 1.6, mà 0.4 × 1.6 chỉ được 0.64, nên hồ chưa đầy. Muốn quay về 1, cần hệ số 1 ÷ 0.4 = 2.5. Tức là tăng 150%! Số này lớn như vậy vì bây giờ ta so với lượng nước ít ỏi còn lại, không phải với cái hồ đầy."]
    },
    {
      id: "mine", icon: "💡", own: true,
      q: ["Invent a story where two percentage changes give a surprising result. Work it out with both lessons of this unit and explain the surprise.", "Tự nghĩ ra một câu chuyện có hai lần thay đổi phần trăm mà kết quả gây bất ngờ. Tính bằng cả hai bài của chương này và giải thích vì sao bất ngờ."],
      start: "Yesterday my… was… Then it went up by…"
    }
  ]
};
if (typeof module !== "undefined") module.exports = window.GAME_VILLAGE;
