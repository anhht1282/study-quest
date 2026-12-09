// 🧊 Concept models · Maths Stage 7 and Stage 8, units 1–8: which unit shows which model, and the words beside it.
// The models themselves are in js/world3d/models-math-a.js. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};
MQ.worldModels = MQ.worldModels || { of: {}, info: {} };
(function (M) {
  const of = {
    "7": { 1: "ma-integer-line", 2: "ma-balance", 3: "ma-place-value", 4: "ma-decimal-area", 5: "ma-angles-point", 6: "ma-sample", 7: "ma-fraction-bars", 8: "ma-symmetry" },
    "8": { 1: "ma-prime-tree", 2: "ma-bracket-area", 3: "ma-place-value", 4: "ma-decimal-area", 5: "ma-parallel-angles", 6: "ma-sample", 7: "ma-recurring", 8: "ma-circle-roll" }
  };
  Object.keys(of).forEach(function (b) { M.of[b] = Object.assign(M.of[b] || {}, of[b]); });
  Object.assign(M.info, {
    "ma-integer-line": {
      title: { vi: "Số nguyên trên trục số", en: "Integers on the number line" },
      text: {
        vi: "Cộng một số âm là lùi về bên trái trục số. Trừ một số âm thì ngược lại: đi sang phải, giống như cộng số dương.",
        en: "Adding a negative number moves you left on the number line. Subtracting a negative does the opposite: you move right, just like adding a positive."
      },
      watch: {
        vi: "Đếm số bước nhảy: 5 bước sang trái từ 2 tới −3, rồi 4 bước sang phải tới 1.",
        en: "Count the hops: 5 to the left from 2 to −3, then 4 to the right to 1."
      }
    },
    "ma-prime-tree": {
      title: { vi: "Cây thừa số nguyên tố", en: "Prime factor tree" },
      text: {
        vi: "Mọi số tự nhiên lớn hơn 1 đều tách được thành tích các số nguyên tố. Cứ tách mãi cho tới khi mọi nhánh đều kết thúc ở một số nguyên tố, rồi viết gọn bằng luỹ thừa.",
        en: "Every whole number above 1 can be split into a product of primes. Keep splitting until every branch ends in a prime, then write the answer with indices."
      },
      watch: {
        vi: "Các viên ngọc sáng là số nguyên tố: chúng rơi xuống xếp thành 2 × 2 × 3 × 5 = 2² × 3 × 5.",
        en: "The glowing gems are the primes: they drop down and line up as 2 × 2 × 3 × 5 = 2² × 3 × 5."
      }
    },
    "ma-balance": {
      title: { vi: "Giải phương trình bằng cái cân", en: "Solving an equation on a balance" },
      text: {
        vi: "Phương trình giống một cái cân thăng bằng. Làm gì ở vế này thì phải làm đúng như thế ở vế kia, cân mới giữ thăng bằng.",
        en: "An equation is like a balanced scale. Whatever you do to one side you must do to the other, or it tips."
      },
      watch: {
        vi: "Cân nghiêng khi chỉ một bên bớt 1, rồi cân bằng lại khi bên kia cũng bớt 1. Cuối cùng hộp x mở ra: bên trong có 3.",
        en: "The scale tips when only one side loses 1, and levels when the other side loses 1 too. At the end the x box opens: there are 3 inside."
      }
    },
    "ma-bracket-area": {
      title: { vi: "Khai triển ngoặc bằng diện tích", en: "Expanding brackets as areas" },
      text: {
        vi: "3(x + 2) là diện tích một hình chữ nhật cao 3, rộng x + 2. Cắt nó thành hai phần: 3 × x và 3 × 2, nên 3(x + 2) = 3x + 6.",
        en: "3(x + 2) is the area of a rectangle 3 high and x + 2 wide. Cut it into two parts, 3 × x and 3 × 2, so 3(x + 2) = 3x + 6."
      },
      watch: {
        vi: "Hình chữ nhật tách thành phần xanh 3x và phần cam 6, rồi ghép lại: đó chính là đặt nhân tử chung.",
        en: "The rectangle splits into the blue 3x and the orange 6, then joins again: going back is factorising."
      }
    },
    "ma-place-value": {
      title: { vi: "Nhân, chia cho 10 và 100", en: "Multiplying and dividing by 10 and 100" },
      text: {
        vi: "Khi nhân với 10, mỗi chữ số dịch sang trái một cột và có giá trị gấp 10 lần. Khi chia cho 100, các chữ số dịch sang phải hai cột. Dấu phẩy thập phân luôn đứng yên.",
        en: "When you multiply by 10, every digit moves one column to the left and is worth 10 times more. When you divide by 100, the digits move two columns to the right. The decimal point never moves."
      },
      watch: {
        vi: "Nhìn chấm hồng (dấu phẩy thập phân) đứng yên trong khi 3, 4, 7 nhảy qua các cột: 3.47 → 34.7 → 347 → 3.47.",
        en: "Watch the pink dot (the decimal point) stay still while 3, 4 and 7 hop across the columns: 3.47 → 34.7 → 347 → 3.47."
      }
    },
    "ma-decimal-area": {
      title: { vi: "Nhân hai số thập phân", en: "Multiplying two decimals" },
      text: {
        vi: "Hình vuông lớn là 1, mỗi ô nhỏ là một phần trăm (0.01). Hình chữ nhật 0.3 × 0.4 phủ 3 × 4 = 12 ô, nên 0.3 × 0.4 = 0.12.",
        en: "The big square is 1 and each small square is one hundredth (0.01). A 0.3 by 0.4 rectangle covers 3 × 4 = 12 squares, so 0.3 × 0.4 = 0.12."
      },
      watch: {
        vi: "3 cột vàng gặp 4 hàng xanh: phần chung nổi lên màu xanh lá, đúng 12 ô trong 100 ô.",
        en: "3 yellow columns meet 4 blue rows: the overlap rises in green, exactly 12 squares out of 100."
      }
    },
    "ma-angles-point": {
      title: { vi: "Các góc quanh một điểm", en: "Angles round a point" },
      text: {
        vi: "Các góc quanh một điểm ghép lại thành đúng một vòng tròn, nên tổng của chúng luôn bằng 360°.",
        en: "The angles round a point fit together to make one full turn, so they always add up to 360°."
      },
      watch: {
        vi: "Tia sáng quét lần lượt 150°, 120° rồi 90° và về đúng chỗ xuất phát: 150° + 120° + 90° = 360°.",
        en: "The bright ray sweeps 150°, 120° and then 90° and ends exactly where it started: 150° + 120° + 90° = 360°."
      }
    },
    "ma-parallel-angles": {
      title: { vi: "Góc tạo bởi hai đường song song", en: "Angles on parallel lines" },
      text: {
        vi: "Một đường thẳng cắt hai đường song song tạo ra các góc bằng nhau: hai góc đồng vị bằng nhau và hai góc so le trong bằng nhau.",
        en: "A line crossing two parallel lines makes equal angles: corresponding angles are equal and alternate angles are equal."
      },
      watch: {
        vi: "Góc hồng trượt dọc theo cát tuyến lên đường trên (góc đồng vị), rồi quay nửa vòng thành góc so le trong, vẫn là 60°.",
        en: "The pink angle slides up the crossing line to the top line (corresponding angle), then makes a half turn into the alternate angle, still 60°."
      }
    },
    "ma-sample": {
      title: { vi: "Lấy mẫu từ tổng thể", en: "Taking a sample from a population" },
      text: {
        vi: "Không cần hỏi tất cả mọi người. Một mẫu nhỏ được chọn ngẫu nhiên và công bằng sẽ cho bức tranh gần giống cả tổng thể.",
        en: "You do not need to ask everyone. A small sample chosen fairly at random gives a picture close to the whole population."
      },
      watch: {
        vi: "10 quả bóng được chọn từ 60 quả. So sánh tỉ lệ màu: 5 : 3 : 2 giống hệt 30 : 18 : 12.",
        en: "10 balls are picked from 60. Compare the colour ratios: 5 : 3 : 2 matches 30 : 18 : 12."
      }
    },
    "ma-fraction-bars": {
      title: { vi: "Cộng phân số khác mẫu", en: "Adding fractions: common denominator" },
      text: {
        vi: "Muốn so sánh hay cộng hai phân số, hãy cắt chúng thành những phần bằng nhau, tức là quy đồng mẫu số. 1/2 = 3/6 và 1/3 = 2/6, nên tổng là 5/6.",
        en: "To compare or add two fractions, cut them into pieces of the same size: a common denominator. 1/2 = 3/6 and 1/3 = 2/6, so the total is 5/6."
      },
      watch: {
        vi: "Hai thanh được cắt thành các phần sáu; các miếng màu bay xuống thanh dưới và lấp đầy 5 trong 6 ô.",
        en: "Both bars are cut into sixths; the coloured pieces fly down to the bottom bar and fill 5 of the 6 slots."
      }
    },
    "ma-recurring": {
      title: { vi: "Số thập phân vô hạn tuần hoàn", en: "Recurring decimals" },
      text: {
        vi: "Khi chia 1 cho 3, lần nào cũng được 3 và dư 1. Số dư cứ quay lại mãi, nên chữ số 3 lặp lại không bao giờ dừng: 1/3 = 0.333…",
        en: "When you divide 1 by 3 you get 3 with remainder 1 every time. The remainder keeps coming back, so the digit 3 repeats for ever: 1/3 = 0.333…"
      },
      watch: {
        vi: "Mỗi lần quả bóng đỏ (số dư 1) chạy hết một vòng, máy lại nhả ra một chữ số 3 nhỏ hơn 10 lần.",
        en: "Each time the red ball (remainder 1) finishes a lap, the machine drops another 3 that is worth 10 times less."
      }
    },
    "ma-symmetry": {
      title: { vi: "Đối xứng trục và đối xứng quay", en: "Line and rotational symmetry" },
      text: {
        vi: "Hình có trục đối xứng khi nửa này là ảnh trong gương của nửa kia. Hình có đối xứng quay khi quay chưa hết một vòng mà hình đã trông y như cũ; số lần như thế trong một vòng gọi là bậc đối xứng quay.",
        en: "A shape has a line of symmetry when one half is the mirror image of the other. It has rotational symmetry when it looks the same before a full turn is finished; the number of times this happens in one turn is the order."
      },
      watch: {
        vi: "Tấm gương tạo ra nửa còn lại rồi xoay để chỉ 4 trục đối xứng. Sau đó hình quay 4 lần, mỗi lần 90° đều khớp: bậc 4.",
        en: "The mirror makes the other half, then turns to show 4 lines of symmetry. Then the shape turns 4 times, fitting after every 90°: order 4."
      }
    },
    "ma-circle-roll": {
      title: { vi: "Chu vi đường tròn = π × d", en: "Circumference of a circle = π × d" },
      text: {
        vi: "Bánh xe lăn đúng một vòng thì đi được quãng đường bằng chu vi của nó. Quãng đường ấy luôn dài hơn 3 lần đường kính một chút: đó là số π ≈ 3.14.",
        en: "When a wheel rolls exactly once, it travels a distance equal to its circumference. That distance is always a little more than 3 diameters: this is π ≈ 3.14."
      },
      watch: {
        vi: "Vệt hồng là chu vi. Đặt các thanh cam dài bằng đường kính bên cạnh: vừa 3 thanh và thêm một mẩu đỏ 0.14.",
        en: "The pink trail is the circumference. Orange rods as long as the diameter are laid beside it: 3 rods fit, plus a small red piece of 0.14."
      }
    }
  });
})(MQ.worldModels);
