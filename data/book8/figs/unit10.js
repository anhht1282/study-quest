// 📖 Book figures of Unit 10 "Percentages" (Learner's Book 8, pages 224–234), redrawn and played step by step.
// Every number comes from the page named in "page". Format: BOOKFIG_GUIDE.md
window.GAME_BOOKFIGS = window.GAME_BOOKFIGS || [];
window.GAME_BOOKFIGS.push(
  // ---- 10.1 Percentage increases and decreases ----
  {
    book: "8", unit: 10, sec: "10.1", at: 0, page: 225,
    title: { vi: "Dân số tăng: thay đổi tuyệt đối và phần trăm thay đổi", en: "A growing population: absolute change and percentage change" },
    graph: { x: [-0.2, 4.2], y: [0, 3.2], plain: true, h: 190 },
    steps: [
      { say: { vi: "Dân số tăng từ 3.25 triệu lên 3.77 triệu người.", en: "The population has increased from 3.25 million to 3.77 million." }, show: [{ note: { at: [-0.1, 2.95], text: "million people", anchor: "start" } }, { rect: { from: [0, 1.9], to: [3.25, 2.6], fill: "c", label: "3.25" } }, { rect: { from: [0, 0.6], to: [3.77, 1.3] } }, { note: { at: [3.84, 0.95], text: "3.77", anchor: "start" } }] },
      { say: { vi: "Thay đổi tuyệt đối là hiệu của hai giá trị: mới trừ cũ.", en: "The absolute change is the difference between the two values: new minus old." }, show: [{ rect: { from: [0, 0.6], to: [3.25, 1.3], fill: "c", label: "3.25" } }, { rect: { from: [3.25, 0.6], to: [3.77, 1.3], fill: "b", label: "+0.52" } }, { calc: "3.77 − 3.25 = 0.52" }] },
      { say: { vi: "Phần trăm thay đổi: so phần tăng thêm với giá trị CŨ. Dân số tăng 16%.", en: "The percentage change: compare the increase with the OLD value. The population has increased by 16%." }, show: [{ note: { at: [3.51, 1.6], text: "+16%", color: "b" } }, { calc: "0.52/3.25 × 100% = 0.16 × 100% = 16%" }] },
      { say: { vi: "Hai câu “tăng từ 3.25 triệu lên 3.77 triệu” và “tăng 16% từ 3.25 triệu” cho cùng một thông tin.", en: "“Increased from 3.25 million to 3.77 million” and “increased from 3.25 million by 16%” give the same information." }, show: [{ calc: "3.25 → 3.77" }, { calc: "3.25 + 16%" }] }
    ]
  },
  {
    book: "8", unit: 10, sec: "10.1", at: 1, page: 226,
    title: { vi: "Ví dụ mẫu 10.1: thư viện có 2800 quyển sách", en: "Worked example 10.1: a library has 2800 books" },
    graph: { x: [-380, 5400], y: [0, 3.3], plain: true, h: 195 },
    steps: [
      { say: { vi: "a) Tăng 84%. Trước hết viết 84% thành số thập phân.", en: "a) An increase of 84%. First write 84% as a decimal." }, show: [{ note: { at: [-220, 2.25], text: "a", big: true, color: "c" } }, { rect: { from: [0, 1.9], to: [2800, 2.6], label: "2800" } }, { calc: "84% = 0.84" }] },
      { say: { vi: "Tính 84% của 2800: có thêm 2352 quyển.", en: "Work out 84% of 2800: there are 2352 more books." }, show: [{ rect: { from: [2800, 1.9], to: [5152, 2.6], fill: "c", label: "+2352" } }, { calc: "84% × 2800 = 0.84 × 2800 = 2352" }] },
      { say: { vi: "Tăng thì CỘNG phần đó vào số ban đầu.", en: "For an increase, ADD it to the original number." }, show: [{ note: { at: [5152, 2.95], text: "2800 + 2352 = 5152", anchor: "end" } }, { calc: "2800 + 2352 = 5152" }] },
      { say: { vi: "b) Giảm 37%. Tính 37% của 2800: ít đi 1036 quyển.", en: "b) A decrease of 37%. Work out 37% of 2800: there are 1036 fewer books." }, show: [{ note: { at: [-220, 0.95], text: "b", big: true, color: "b" } }, { rect: { from: [0, 0.6], to: [2800, 1.3] } }, { rect: { from: [1764, 0.6], to: [2800, 1.3], fill: "b", label: "−1036" } }, { calc: "37% = 0.37" }, { calc: "37% × 2800 = 0.37 × 2800 = 1036" }] },
      { say: { vi: "Giảm thì TRỪ phần đó khỏi số ban đầu.", en: "For a decrease, SUBTRACT it from the original number." }, show: [{ note: { at: [882, 0.95], text: "1764" } }, { calc: "2800 − 1036 = 1764" }] }
    ]
  },
  {
    book: "8", unit: 10, sec: "10.1", at: 2, page: 225,
    title: { vi: "Giá vé tàu: $75 lên $105, rồi $75 xuống $60", en: "A train fare: $75 up to $105, then $75 down to $60" },
    graph: { x: [-4, 122], y: [0, 4.4], plain: true, h: 235 },
    steps: [
      { say: { vi: "Giá vé tăng từ $75 lên $105. Mức tăng là $30.", en: "The price of a train journey increases from $75 to $105. The increase is $30." }, show: [{ rect: { from: [0, 3.2], to: [75, 3.9], label: "$75" } }, { rect: { from: [0, 1.8], to: [75, 2.5], label: "$75" } }, { rect: { from: [75, 1.8], to: [105, 2.5], fill: "c", label: "+$30" } }, { note: { at: [107, 2.15], text: "$105", anchor: "start" } }, { calc: "$105 − $75 = $30" }] },
      { say: { vi: "Phần trăm tăng: viết mức tăng thành phần trăm của giá BAN ĐẦU.", en: "The percentage increase: write the increase as a percentage of the ORIGINAL price." }, show: [{ note: { at: [90, 2.85], text: "+40%", color: "c" } }, { calc: "30/75 × 100% = 0.4 × 100% = 40%" }] },
      { say: { vi: "Bây giờ giá giảm từ $75 xuống $60. Mức giảm là $15.", en: "Now suppose the price decreases from $75 to $60. The decrease is $15." }, show: [{ rect: { from: [0, 0.4], to: [60, 1.1], label: "$60" } }, { rect: { from: [60, 0.4], to: [75, 1.1], fill: "b", label: "−$15" } }, { calc: "$75 − $60 = $15" }] },
      { say: { vi: "Phần trăm giảm cũng tính trên giá ban đầu.", en: "The percentage decrease is also worked out from the original price." }, show: [{ note: { at: [67.5, 1.45], text: "−20%", color: "b" } }, { calc: "15/75 × 100% = 0.2 × 100% = 20%" }] },
      { say: { vi: "Dù tăng hay giảm, mẫu số của phân số luôn là 75, giá ban đầu.", en: "For an increase or a decrease, 75, the original price, is the denominator of the fraction." }, show: [{ seg: { from: [75, 0.15], to: [75, 4.15], dash: true } }, { calc: "30/75 × 100% = 40%" }, { calc: "15/75 × 100% = 20%" }] }
    ]
  },
  // ---- 10.2 Using a multiplier ----
  {
    book: "8", unit: 10, sec: "10.2", at: 0, page: 230,
    title: { vi: "Tăng $275 thêm 65%: hệ số nhân 1.65", en: "Increasing $275 by 65%: the multiplier 1.65" },
    graph: { x: [0, 10], y: [-24, 185], plain: true, h: 330 },
    steps: [
      { say: { vi: "Bắt đầu với $275. Đó là 100%.", en: "You start with $275. That is 100%." }, show: [{ rect: { from: [1.6, 0], to: [3.2, 100], label: "100%" } }, { note: { at: [2.4, -13], text: "$275", big: true } }, { calc: "$275 = 100%" }] },
      { say: { vi: "Cách cũ: tính 65% của $275 rồi cộng vào.", en: "The long way: find 65% of $275, then add it on." }, show: [{ rect: { from: [6.4, 0], to: [8, 100], label: "100%" } }, { rect: { from: [6.4, 100], to: [8, 165], fill: "c", label: "65%" } }, { seg: { from: [3.2, 100], to: [6.4, 100], dash: true, color: "#667" } }, { note: { at: [7.2, -13], text: "$453.75", big: true } }, { calc: "65% × $275 = $178.75" }, { calc: "$275 + $178.75 = $453.75" }] },
      { say: { vi: "Sau khi tăng, ta có 100% + 65% = 165% của giá trị ban đầu.", en: "After the increase you have 100% + 65% = 165% of the original value." }, show: [{ calc: "100% + 65% = 165%" }] },
      { say: { vi: "Vậy chỉ cần MỘT phép tính: 165% = 1.65 nên nhân $275 với 1.65. Số 1.65 là hệ số nhân.", en: "So ONE calculation is enough: 165% = 1.65, so multiply $275 by 1.65. The number 1.65 is the multiplier." }, show: [{ arrow: { from: [3.2, 100], to: [6.4, 165], label: "× 1.65" } }, { calc: "165% = 1.65" }, { calc: "1.65 × $275 = $453.75" }] }
    ]
  },
  {
    book: "8", unit: 10, sec: "10.2", at: 1, page: 230,
    title: { vi: "Giảm $275 đi 54%: hệ số nhân 0.46", en: "Decreasing $275 by 54%: the multiplier 0.46" },
    graph: { x: [0, 10], y: [-24, 125], plain: true, h: 270 },
    steps: [
      { say: { vi: "Lại bắt đầu với $275 = 100%.", en: "Again, $275 = 100%." }, show: [{ rect: { from: [1.6, 0], to: [3.2, 100], label: "100%" } }, { note: { at: [2.4, -14], text: "$275", big: true } }, { calc: "$275 = 100%" }] },
      { say: { vi: "Giảm 54% nghĩa là bỏ đi 54%, còn lại 46%.", en: "A decrease of 54% takes 54% away and leaves 46%." }, show: [{ seg: { from: [3.2, 100], to: [6.4, 100], dash: true, color: "#667" } }, { poly: { pts: [[6.4, 46], [6.4, 100], [8, 100], [8, 46]], open: true, dash: true, label: "54%" } }, { rect: { from: [6.4, 0], to: [8, 46], fill: "c", label: "46%" } }, { calc: "100% − 54% = 46%" }] },
      { say: { vi: "46% = 0.46 nên nhân $275 với 0.46. Hệ số nhân để giảm 54% là 0.46.", en: "46% = 0.46, so multiply $275 by 0.46. The multiplier for a decrease of 54% is 0.46." }, show: [{ arrow: { from: [3.2, 100], to: [6.4, 46], label: "× 0.46" } }, { note: { at: [7.2, -14], text: "$126.50", big: true } }, { calc: "46% = 0.46" }, { calc: "0.46 × $275 = $126.50" }] },
      { say: { vi: "Tổng quát: giá trị ban đầu × hệ số nhân = giá trị mới.", en: "In general: original value × multiplier = new value." }, show: [{ calc: "$275 × 0.46 = $126.50" }] }
    ]
  },
  {
    book: "8", unit: 10, sec: "10.2", at: 2, page: 230,
    title: { vi: "Ví dụ mẫu 10.2: giá vé máy bay $2300", en: "Worked example 10.2: a flight costing $2300" },
    graph: { x: [-260, 3140], y: [0, 4.4], plain: true, h: 235 },
    steps: [
      { say: { vi: "a) Giá tăng lên $2850. Hệ số nhân = giá trị mới ÷ giá trị ban đầu (làm tròn 3 chữ số thập phân).", en: "a) The cost is increased to $2850. Multiplier = new value ÷ original value (to 3 decimal places)." }, show: [{ rect: { from: [0, 3.2], to: [2300, 3.9], label: "$2300" } }, { note: { at: [-140, 2.15], text: "a", big: true, color: "c" } }, { rect: { from: [0, 1.8], to: [2850, 2.5], label: "$2850" } }, { calc: "2850/2300 = 1.239" }] },
      { say: { vi: "1.239 = 123.9%. Phần vượt quá 100% là phần trăm tăng.", en: "1.239 = 123.9%. The part above 100% is the percentage increase." }, show: [{ rect: { from: [2300, 1.8], to: [2850, 2.5], fill: "c" } }, { note: { at: [2575, 2.85], text: "+23.9%", color: "c" } }, { calc: "1.239 = 123.9%" }, { calc: "123.9% − 100% = 23.9%" }] },
      { say: { vi: "b) Giá giảm xuống $1690. Lại chia giá trị mới cho giá trị ban đầu.", en: "b) The cost is reduced to $1690. Again divide the new value by the original value." }, show: [{ note: { at: [-140, 0.75], text: "b", big: true, color: "b" } }, { rect: { from: [0, 0.4], to: [1690, 1.1], label: "$1690" } }, { poly: { pts: [[1690, 1.1], [2300, 1.1], [2300, 0.4], [1690, 0.4]], open: true, dash: true, color: "b" } }, { calc: "1690/2300 = 0.735" }] },
      { say: { vi: "0.735 = 73.5%. Phần còn thiếu so với 100% là phần trăm giảm.", en: "0.735 = 73.5%. What is missing from 100% is the percentage decrease." }, show: [{ note: { at: [1995, 1.45], text: "−26.5%", color: "b" } }, { calc: "0.735 = 73.5%" }, { calc: "100% − 73.5% = 26.5%" }] },
      { say: { vi: "Nhớ: giá trị ban đầu ($2300) luôn là mẫu số của phân số.", en: "Remember: the original value ($2300) is always the denominator of the fraction." }, show: [{ seg: { from: [2300, 0.15], to: [2300, 4.15], dash: true } }, { calc: "2850/2300 = 1.239" }, { calc: "1690/2300 = 0.735" }] }
    ]
  }
);
