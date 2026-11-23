(function () {
  function Q(id, type, diff, skill, source, q, answer, hints, explain, o) {
    o = o || {};
    return {
      id: id, type: type, diff: diff, skill: skill, source: source,
      lang: source === "vn" ? "vi" : "en",
      q: q, svg: o.svg || null, choices: o.choices || null, answer: answer,
      accept: o.accept || [], tol: o.tol || 0, unitLabel: o.unitLabel || "",
      hints: hints, explain: explain, why: o.why || null, howto: o.howto || null
    };
  }
  var B = "book", V = "vn";

  window.GAME_DATA = window.GAME_DATA || { units: [] };
  window.GAME_DATA.units.push({
    id: 1,
    title: "Integers",
    titleVi: "Số nguyên",
    strand: "Number",
    pages: [9, 28],
    realm: "Thành Phố Mật Mã",
    emoji: "🔐",
    story: "Em đến Thành Phố Mật Mã, nơi mọi két sắt được khóa bằng tích của hai số nguyên tố khổng lồ. Kẻ trộm chỉ mở được két nếu phân tích ngược ra hai thừa số. Hãy luyện phân tích thừa số nguyên tố, ƯCLN, BCNN, căn và lũy thừa để trở thành thợ khóa giỏi nhất thành phố!",
    glossary: [
      { en: "prime factor", vi: "thừa số nguyên tố", def: "Ước là số nguyên tố của một số; ví dụ 12 = 2 × 2 × 3 có thừa số nguyên tố 2 và 3." },
      { en: "factor tree", vi: "sơ đồ cây thừa số", def: "Sơ đồ tách số thành tích hai số cho tới khi mọi đầu cành đều là số nguyên tố." },
      { en: "highest common factor (HCF)", vi: "ước chung lớn nhất (ƯCLN)", def: "Lấy mỗi thừa số nguyên tố chung với số mũ nhỏ nhất rồi nhân lại." },
      { en: "lowest common multiple (LCM)", vi: "bội chung nhỏ nhất (BCNN)", def: "Lấy mọi thừa số nguyên tố với số mũ lớn nhất rồi nhân lại." },
      { en: "index (power)", vi: "số mũ (lũy thừa)", def: "2³ = 2 × 2 × 2; số 3 nhỏ phía trên là số mũ." },
      { en: "square root", vi: "căn bậc hai", def: "Số dương có hai căn bậc hai đối nhau: √25 = 5 và −5 cũng là căn bậc hai của 25." },
      { en: "cube root", vi: "căn bậc ba", def: "Mọi số chỉ có một căn bậc ba: ∛(−125) = −5." },
      { en: "natural numbers", vi: "số tự nhiên", def: "Các số đếm và số 0: 0, 1, 2, 3, …" },
      { en: "rational number", vi: "số hữu tỉ", def: "Số viết được dưới dạng phân số; mọi số nguyên đều là số hữu tỉ." }
    ],
    sections: [
      {
        id: "1.1", title: "Factors, multiples and primes", titleVi: "Ước, bội và số nguyên tố",
        learn: [
          "Mọi số nguyên lớn hơn 1 hoặc là số nguyên tố, hoặc viết được thành tích các số nguyên tố.",
          "Dùng sơ đồ cây thừa số: tách số thành tích hai số (không dùng 1) cho tới khi mọi đầu cành là số nguyên tố.",
          "Viết gọn bằng số mũ: 120 = 2 × 2 × 2 × 3 × 5 = 2³ × 3 × 5.",
          "ƯCLN: lấy các thừa số nguyên tố chung với số mũ NHỎ nhất. BCNN: lấy mọi thừa số nguyên tố với số mũ LỚN nhất.",
          "Hai số nguyên tố khác nhau luôn có ƯCLN = 1 và BCNN = tích của chúng."
        ],
        extend: [
          "Dấu hiệu chia hết: một số chia hết cho 2 khi chữ số cuối chẵn; cho 5 khi chữ số cuối là 0 hoặc 5; cho 10 khi chữ số cuối là 0.",
          "Chia hết cho 4: chỉ cần xét số tạo bởi HAI chữ số cuối (7 312 có 12 = 4 × 3 nên chia hết cho 4). Chia hết cho 8: xét số tạo bởi BA chữ số cuối (5 120 có 120 = 8 × 15).",
          "Chia hết cho 3 hoặc 9: cộng tất cả các chữ số; tổng chia hết cho 3 (hoặc 9) thì số đó cũng chia hết. Ví dụ 4 527: 4 + 5 + 2 + 7 = 18 nên 4 527 chia hết cho 9.",
          "Khi có chữ số bị che: nếu dấu hiệu chỉ dùng các chữ số nhìn thấy thì kết luận chắc chắn (chắc chắn đúng hoặc chắc chắn sai); nếu dấu hiệu cần cả chữ số bị che thì thử vài giá trị – có thể đúng, có thể sai."
        ],
        example: {
          q: "Tìm ƯCLN và BCNN của 120 và 75.",
          steps: ["120 = 2³ × 3 × 5 và 75 = 3 × 5².", "ƯCLN: lấy số mũ nhỏ nhất: không có thừa số 2 chung; 3¹ và 5¹ → 3 × 5 = 15.", "BCNN: lấy số mũ lớn nhất: 2³ × 3 × 5² = 8 × 3 × 25 = 600."],
          prompts: ["Muốn so sánh hai số theo thừa số chung, em nên viết mỗi số dưới dạng nào?","Thừa số nào có mặt ở cả hai số? Với mỗi thừa số chung, em giữ số mũ bé hay số mũ lớn?","Bây giờ cần gom mọi thừa số xuất hiện ở ít nhất một số: mỗi thừa số lấy số mũ thế nào, và tích bằng bao nhiêu?"],
          answer: {"type":"text","value":"(15, 600)","accept":["15,600","15;600","(15;600)","15 và 600","15 va 600","ƯCLN=15,BCNN=600","ƯCLN = 15, BCNN = 600"]},
          twist: {"q":"Nếu đổi 75 thành 125 thì ƯCLN của 120 và 125 là bao nhiêu? Vì sao nó nhỏ hơn so với trước?","answer":{"type":"num","value":5}}
        },
        questions: [
          Q("1.1-01", "num", 1, "prime-factor-count", B, "Viết 120 thành tích các thừa số nguyên tố (mỗi thừa số viết riêng, không dùng số mũ). Có tất cả bao nhiêu thừa số?", 5,
            ["Hãy vẽ cây thừa số cho 120 = 12 × 10. Các đầu cành cuối cùng là những số nào?", "12 = 3 × 4 và 4 = 2 × 2; 10 = 2 × 5. Liệt kê các số nguyên tố ở đầu cành.", "Đếm: 2, 2, 2, 3, 5 có bao nhiêu số?"],
            "120 = 2 × 2 × 2 × 3 × 5 nên có 5 thừa số nguyên tố (tính cả lặp lại)."),
          Q("1.1-02", "num", 1, "hcf-lcm", B, "72 = 2ᵃ × 3². Tìm a.", 3,
            ["72 chia cho 3² = 9 được bao nhiêu?", "72 ÷ 9 = 8. Số 8 là lũy thừa nào của 2?", "2 × 2 × 2 = 8 nên số mũ là mấy?"],
            "72 = 8 × 9 = 2³ × 3². Vậy a = 3."),
          Q("1.1-03", "mc", 1, "prime-factor-product", B, "Cách viết nào là phân tích 180 thành tích các thừa số nguyên tố?", 0,
            ["Thừa số nguyên tố phải là số nguyên tố. 10 và 15 và 18 có phải số nguyên tố không?", "Tính thử mỗi lựa chọn: 4 × 9 × 5 bằng bao nhiêu?", "Loại các lựa chọn còn chứa hợp số."],
            "180 = 2² × 3² × 5 = 4 × 9 × 5. Các đáp án khác có 10, 15 hoặc 18 là hợp số nên chưa phân tích đến cùng — đó là lỗi hay gặp.",
            { choices: ["2² × 3² × 5", "2 × 3² × 10", "2² × 3 × 15", "18 × 10"] }),
          Q("1.1-04", "num", 2, "prime-factor-product", B, "Tính giá trị của 2³ × 5 × 7².", 1960,
            ["2³ bằng bao nhiêu? 7² bằng bao nhiêu?", "Nhân 8 × 49 trước, em được bao nhiêu?", "Rồi nhân tiếp với 5."],
            "2³ = 8, 7² = 49. 8 × 49 = 392; 392 × 5 = 1960."),
          Q("1.1-05", "num", 2, "hcf-lcm", B, "Biết 40 = 2 × 2 × 2 × 5 và 28 = 2 × 2 × 7. Tìm ƯCLN của 40 và 28.", 4,
            ["Hai số có những thừa số nguyên tố nào chung?", "Số 2 xuất hiện mấy lần trong 40, mấy lần trong 28? Lấy số lần nào?", "ƯCLN = tích các thừa số chung với số lần nhỏ nhất."],
            "Chung: 2 (3 lần trong 40, 2 lần trong 28 → lấy 2 lần). 5 và 7 không chung. ƯCLN = 2 × 2 = 4."),
          Q("1.1-06", "num", 2, "hcf-lcm", B, "Dùng 40 = 2³ × 5 và 28 = 2² × 7, tìm BCNN của 40 và 28.", 280,
            ["BCNN phải chia hết cho cả hai số, nên cần chứa đủ mọi thừa số của cả hai.", "Lấy số mũ lớn nhất của từng thừa số: 2³, 5, 7.", "Nhân 8 × 5 × 7."],
            "BCNN = 2³ × 5 × 7 = 8 × 35 = 280."),
          Q("1.1-07", "num", 2, "hcf-lcm", B, "Tìm ƯCLN của 396 và 168.", 12,
            ["Phân tích từng số: 396 = 4 × 99, 168 = 8 × 21.", "396 = 2² × 3² × 11 và 168 = 2³ × 3 × 7. Thừa số chung nào?", "Lấy 2² và 3¹ rồi nhân."],
            "396 = 2² × 3² × 11; 168 = 2³ × 3 × 7. Chung với số mũ nhỏ nhất: 2² × 3 = 12."),
          Q("1.1-08", "num", 3, "hcf-lcm", B, "Tìm BCNN của 396 và 168.", 5544,
            ["Dùng 396 = 2² × 3² × 11 và 168 = 2³ × 3 × 7.", "Lấy số mũ lớn nhất của 2, 3, 7, 11. Viết tích đó ra.", "2³ × 3² × 7 × 11 = 72 × 77."],
            "BCNN = 2³ × 3² × 7 × 11 = 8 × 9 × 77 = 5544. Kiểm tra: 396 × 168 ÷ 12 = 5544."),
          Q("1.1-09", "mc", 2, "hcf-lcm", B, "BCNN của 18 và 30 là bao nhiêu?", 0,
            ["18 = 2 × 3² và 30 = 2 × 3 × 5. Số mũ lớn nhất của mỗi thừa số là gì?", "Em có nên nhân 18 × 30 luôn không? Hai số có thừa số chung 2 × 3 đấy.", "Tính 2 × 3² × 5."],
            "BCNN = 2 × 3² × 5 = 90. Lỗi hay gặp: nhân thẳng 18 × 30 = 540 (đó chỉ là một bội chung, không nhỏ nhất) hoặc chọn 6 (là ƯCLN).",
            { choices: ["90", "540", "6", "180"] }),
          Q("1.1-10", "num", 3, "hcf-lcm-reasoning", B, "ƯCLN của 12 và N là 4, BCNN của 12 và N là 60. Tìm N.", 20,
            ["Tích hai số có liên hệ gì với tích ƯCLN × BCNN?", "12 × N = 4 × 60.", "N = 240 ÷ 12. Kiểm tra lại ƯCLN(12, N) = 4."],
            "Với hai số a, b: a × b = ƯCLN × BCNN. 12 × N = 240 nên N = 20. Kiểm tra: 12 = 2² × 3, 20 = 2² × 5: ƯCLN = 4, BCNN = 60.")
        ]
      },
      {
        id: "1.2", title: "Multiplying and dividing integers", titleVi: "Nhân và chia số nguyên",
        learn: [
          "Âm × dương = âm; dương × âm = âm; ví dụ −6 × 3 = −18.",
          "Âm × âm = dương; ví dụ −5 × −2 = 10. Có thể nhận ra từ dãy mẫu: tích tăng đều 5 khi số thứ hai giảm đều 1.",
          "Chia cũng cùng quy tắc dấu: hai số cùng dấu cho thương dương, khác dấu cho thương âm.",
          "Phép chia là phép ngược của phép nhân nên dùng để tìm số còn thiếu: x ÷ −4 = 8 thì x = 8 × (−4).",
          "Thứ tự: làm trong ngoặc trước, rồi lũy thừa, rồi nhân chia, cuối cùng cộng trừ. Ước lượng bằng cách làm tròn các số."
        ],
        extend: [
          "Cộng và trừ số nguyên âm (ôn lại Stage 7): cộng một số âm là trừ đi: 6 + (−8) = 6 − 8 = −2. Trừ một số âm là cộng thêm: 3 − (−5) = 3 + 5 = 8. Trên trục số, cộng thì đi sang phải, trừ thì đi sang trái.",
          "Ô vuông kỳ diệu (magic square): mọi hàng, mọi cột và hai đường chéo có cùng tổng. Tìm một hàng (cột, đường chéo) đã đủ ba số để biết tổng; rồi tìm hàng hay cột chỉ còn thiếu MỘT ô: ô đó = tổng − hai số đã biết. Ví dụ tổng là −6 và đã có 4, −7 thì ô thiếu là −6 − 4 − (−7) = −3."
        ],
        example: {
          q: "Tính (−3 + −5) × −6.",
          steps: ["Làm trong ngoặc trước: −3 + −5 = −8.", "Nhân: −8 × −6, hai số cùng âm nên kết quả dương.", "= 48."],
          prompts: ["Biểu thức có ngoặc nên em làm phép nào trước? Cộng hai số âm thì em đi tiếp về phía nào trên trục số?","Nhân hai số cùng âm: dấu của tích sẽ thế nào? Em giải thích được quy tắc đó bằng cách nào?","Vậy 8 × 6 cho kết quả bao nhiêu, và gắn dấu vừa tìm vào thì ra đáp số nào?"],
          answer: {"type":"num","value":48},
          twist: {"q":"Nếu đổi thành (−3 + 5) × (−6) thì kết quả là bao nhiêu? Dấu của tích đổi như thế nào?","answer":{"type":"num","value":-12}}
        },
        questions: [
          Q("1.2-01", "num", 1, "multiply-negatives", B, "Tính −8 × −11.", 88,
            ["Hai số cùng dấu âm nhân nhau cho dấu gì?", "Bỏ dấu, tính 8 × 11 trước.", "Gắn dấu dương vào kết quả."],
            "Âm × âm = dương. 8 × 11 = 88 nên −8 × −11 = 88."),
          Q("1.2-02", "num", 1, "divide-negatives", B, "Tính −42 ÷ −6.", 7,
            ["Hai số cùng dấu thì thương mang dấu gì?", "42 ÷ 6 bằng bao nhiêu?", "Gắn dấu."],
            "−42 ÷ −6 = 7 vì cùng dấu cho thương dương, và 6 × 7 = 42."),
          Q("1.2-03", "num", 2, "order-of-operations", B, "Tính (−3 + −5) × −6.", 48,
            ["Em phải tính gì trước, dấu ngoặc hay phép nhân?", "−3 + −5 = ?", "Rồi nhân kết quả với −6."],
            "−3 + −5 = −8; −8 × −6 = 48."),
          Q("1.2-04", "num", 2, "order-of-operations", B, "Tính −6 × (−2 − −7).", -30,
            ["Trong ngoặc: trừ một số âm thì sao?", "−2 − (−7) = −2 + 7 = ?", "Nhân −6 với kết quả trong ngoặc."],
            "−2 − −7 = −2 + 7 = 5; −6 × 5 = −30."),
          Q("1.2-05", "num", 2, "missing-number", B, "Tìm x biết 16 ÷ x = −2.", -8,
            ["Nếu 16 ÷ x = −2 thì x × (−2) bằng gì?", "Hoặc: x = 16 ÷ (−2).", "Tính và thử lại bằng cách chia."],
            "x = 16 ÷ (−2) = −8. Thử: 16 ÷ (−8) = −2."),
          Q("1.2-06", "multi", 2, "sign-rules", B, "Chọn tất cả các phép tính ĐÚNG.", [0, 1],
            ["Với mỗi phép tính, hãy đếm số dấu âm.", "Số chẵn dấu âm cho kết quả dương, số lẻ cho kết quả âm.", "Kiểm tra −6 × −3 và −20 ÷ −4: có thể âm không?"],
            "−2 × −5 = 10 đúng; −5 × 2 = −10 đúng. −6 × −3 = +18 (không phải −18) và −20 ÷ −4 = +5 (không phải −5): lỗi nhầm âm × âm.",
            { choices: ["−2 × −5 = 10", "−5 × 2 = −10", "−6 × −3 = −18", "−20 ÷ −4 = −5"] }),
          Q("1.2-07", "num", 2, "estimate", B, "Làm tròn đến hàng chục để ước lượng −48 × −29.", 1500,
            ["Làm tròn −48 và −29 đến hàng chục.", "−48 ≈ −50 và −29 ≈ −30.", "Tính −50 × −30."],
            "−50 × −30 = 1500 (tích dương). Giá trị đúng là 1392, gần với 1500."),
          Q("1.2-08", "num", 3, "pyramid", B, "Kim tự tháp nhân: mỗi ô bằng tích hai ô ngay dưới nó. Hàng đáy là −4, −5, −2. Số ở đỉnh là bao nhiêu?", 200,
            ["Ô giữa tầng hai là tích của hai ô đáy nào?", "−4 × −5 = 20 và −5 × −2 = 10.", "Đỉnh = 20 × 10."],
            "Tầng hai: 20 và 10. Đỉnh: 20 × 10 = 200."),
          Q("1.2-09", "num", 3, "pyramid", B, "Kim tự tháp nhân với hàng đáy 5, −1, ? và ô tầng hai bên phải là 6. Tìm số ở đỉnh.", -30,
            ["Ô bên phải = (−1) × (ô đáy thứ ba). Từ 6 tìm ô đáy thứ ba.", "−1 × ? = 6 nên ? = −6. Ô bên trái tầng hai = 5 × (−1) = ?", "Đỉnh = (−5) × 6."],
            "Ô đáy thứ ba là −6. Tầng hai: 5 × −1 = −5 và 6. Đỉnh: −5 × 6 = −30.", { svg: "<svg viewBox=\"0 0 170 106\" xmlns=\"http://www.w3.org/2000/svg\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"1.5\"><rect x=\"60\" y=\"6\" width=\"50\" height=\"28\"/><rect x=\"35\" y=\"38\" width=\"50\" height=\"28\"/><rect x=\"85\" y=\"38\" width=\"50\" height=\"28\"/><rect x=\"10\" y=\"70\" width=\"50\" height=\"28\"/><rect x=\"60\" y=\"70\" width=\"50\" height=\"28\"/><rect x=\"110\" y=\"70\" width=\"50\" height=\"28\"/><g fill=\"currentColor\" stroke=\"none\" font-size=\"15\" text-anchor=\"middle\"><text x=\"110\" y=\"57\">6</text><text x=\"35\" y=\"89\">5</text><text x=\"85\" y=\"89\">−1</text><text x=\"135\" y=\"89\">?</text></g></svg>", howto: "Dấu ? là ô đáy chưa biết. Em cần tìm số ở ô trên cùng (đỉnh) của kim tự tháp và chỉ nhập số đó." }),
          Q("1.2-10", "mc", 3, "sign-reasoning", B, "Nhân năm số nguyên âm với nhau. Tích có dấu gì?", 1,
            ["Hai số âm nhân nhau cho dấu gì? Ghép các số thành từng cặp.", "Có bao nhiêu cặp và còn thừa mấy số âm?", "Cặp cho dương; số âm thừa nhân vào cho dấu gì?"],
            "Hai cặp cho dương × dương, còn thừa một số âm nên tích âm. Tổng quát: số lẻ thừa số âm cho tích âm.",
            { choices: ["Dương", "Âm", "Có thể dương hoặc âm", "Bằng 0"] })
        ]
      },
      {
        id: "1.3", title: "Square roots and cube roots", titleVi: "Căn bậc hai và căn bậc ba",
        learn: [
          "5² = 25 và (−5)² = 25, nên 25 có hai căn bậc hai là 5 và −5. √25 chỉ căn dương: √25 = 5.",
          "Số âm không có căn bậc hai vì bình phương của số nào cũng không âm. Phương trình x² = −25 vô nghiệm.",
          "Mọi số (dương, âm hay 0) có đúng một căn bậc ba: ∛125 = 5 và ∛(−125) = −5 vì (−5)³ = −125.",
          "Chú ý: −5² = −25 (chỉ 5 bị bình phương) còn (−5)² = 25.",
          "Số tự nhiên là 0, 1, 2, …; số nguyên có thêm số âm; số hữu tỉ là các số viết được dưới dạng phân số."
        ],
        example: {
          q: "Giải x² = 64, x³ = 64 và x³ + 64 = 0. Ba phương trình cộng lại có tất cả bao nhiêu nghiệm thực khác nhau?",
          steps: ["x² = 64 có hai nghiệm: x = 8 hoặc x = −8.", "x³ = 64: x = ∛64 = 4 (một nghiệm).", "x³ + 64 = 0 thì x³ = −64 nên x = ∛(−64) = −4."],
          prompts: ["Có bao nhiêu số mà bình phương lên được 64? Em thử cả số âm xem.","Một số lập phương bằng 64 (dương): số đó có thể âm không? Vì sao?","Từ x³ + 64 = 0, em chuyển vế rồi tự hỏi: lập phương của số nào cho ra −64?"],
          answer: {"type":"num","value":4},
          twist: {"q":"Nếu đổi thành x² = −64 thì có bao nhiêu nghiệm thực? Vì sao?","answer":{"type":"num","value":0}}
        },
        questions: [
          Q("1.3-01", "num", 1, "squares-cubes", B, "Tính (−7)².", 49,
            ["Bình phương là nhân số đó với chính nó. (−7) × (−7) = ?", "Dấu của tích hai số âm là gì?", "7 × 7 = ?"],
            "(−7)² = (−7) × (−7) = 49."),
          Q("1.3-02", "num", 1, "squares-cubes", B, "Tính (−7)³.", -343,
            ["(−7)³ = (−7) × (−7) × (−7). Tính hai thừa số đầu trước.", "(−7) × (−7) = 49. Nhân tiếp với −7.", "Dấu của kết quả là gì?"],
            "49 × (−7) = −343."),
          Q("1.3-03", "num", 1, "cube-root", B, "Tìm ∛(−27).", -3,
            ["Số nào nhân ba lần với chính nó được 27?", "3³ = 27. Còn số âm nào lập phương cho −27?", "(−3)³ = ?"],
            "(−3)³ = −27 nên ∛(−27) = −3."),
          Q("1.3-04", "multi", 2, "square-root", B, "Giải phương trình x² = 144. Chọn tất cả các nghiệm.", [0, 1],
            ["Số dương nào bình phương bằng 144?", "Số đối của nó có bình phương bằng bao nhiêu?", "72 và 0 có thể bình phương cho 144 không?"],
            "12² = 144 và (−12)² = 144. Nên x = 12 hoặc x = −12. Lỗi hay gặp: quên nghiệm âm hoặc chia đôi 144 thành 72.",
            { choices: ["12", "−12", "72", "0"] }),
          Q("1.3-05", "num", 2, "cube-root", B, "Giải x³ + 125 = 0.", -5,
            ["Chuyển 125 sang vế phải: x³ = ?", "x³ = −125. Tìm căn bậc ba của −125.", "Thử lại (−5)³."],
            "x³ = −125 nên x = ∛(−125) = −5."),
          Q("1.3-06", "mc", 2, "no-real-root", B, "Phương trình x² + 9 = 0 có bao nhiêu nghiệm?", 3,
            ["Chuyển 9 sang vế phải: x² = ?", "Bình phương của một số có thể âm không?", "Vậy kết luận số nghiệm."],
            "x² = −9 mà bình phương luôn ≥ 0 nên vô nghiệm. Lỗi hay gặp: chọn ±3 vì bỏ dấu âm.",
            { choices: ["Một nghiệm x = 3", "Một nghiệm x = −3", "Hai nghiệm x = 3 và x = −3", "Vô nghiệm"] }),
          Q("1.3-07", "num", 3, "cube-root", B, "Tính ∛(4³) − ∛((−4)³).", 8,
            ["∛(4³) bằng bao nhiêu? Căn bậc ba và lập phương là hai phép ngược nhau.", "∛((−4)³) = ∛(−64) = ?", "Trừ: 4 − (−4)."],
            "∛(4³) = 4 và ∛((−4)³) = −4. Vậy 4 − (−4) = 8."),
          Q("1.3-08", "mc", 3, "negative-squares", B, "Giá trị của −5² là bao nhiêu?", 1,
            ["Phép bình phương tác dụng lên số 5 hay lên −5?", "Tính 5² trước, sau đó đặt dấu trừ.", "So sánh với (−5)²."],
            "−5² = −(5²) = −25, khác với (−5)² = 25. Lỗi hay gặp: nhầm hai cách viết.",
            { choices: ["25", "−25", "10", "−10"] }),
          Q("1.3-09", "num", 3, "square-equation", B, "Phương trình x² + x = 20 có hai nghiệm nguyên. Tổng hai nghiệm là bao nhiêu?", -1,
            ["Thử x = 4: 4² + 4 = ?", "Thử x = −5: (−5)² + (−5) = ?", "Cộng hai nghiệm 4 và −5."],
            "4² + 4 = 20 và (−5)² − 5 = 20. Hai nghiệm là 4 và −5, tổng bằng −1."),
          Q("1.3-10", "num", 2, "number-types", B, "Trong danh sách 5, −1/5, −500, 16, −4,8, 99½ có bao nhiêu số tự nhiên?", 2,
            ["Số tự nhiên là các số đếm 0, 1, 2, …", "Số nào trong danh sách là số nguyên không âm?", "5 và 16. Đếm."],
            "Chỉ có 5 và 16 là số tự nhiên. Các số âm, phân số và số thập phân không phải số tự nhiên.")
        ]
      },
      {
        id: "1.4", title: "Indices", titleVi: "Lũy thừa (số mũ)",
        learn: [
          "aⁿ nghĩa là nhân n thừa số a: 5³ = 5 × 5 × 5 = 125. Số n là số mũ.",
          "Đi sang phải trong bảng lũy thừa thì nhân thêm với cơ số; đi sang trái thì chia, nên 5¹ = 5 và 5⁰ = 1.",
          "Nhân cùng cơ số: cộng số mũ: 6² × 6³ = 6⁵. Chia cùng cơ số: trừ số mũ: 5⁶ ÷ 5⁴ = 5².",
          "Lũy thừa của lũy thừa: nhân số mũ: (3²)³ = 3⁶.",
          "Chỉ nhân hay chia được bằng cách cộng hoặc trừ số mũ khi cơ số GIỐNG nhau."
        ],
        example: {
          q: "Tính 7⁴ biết 7³ = 343, rồi cho biết 7⁰.",
          steps: ["7⁴ = 7³ × 7 = 343 × 7 = 2401.", "Chia 7¹ cho 7: 7⁰ = 7 ÷ 7 = 1."],
          prompts: ["7⁴ hơn 7³ đúng một thừa số 7. Vậy từ 343 em làm gì để có 7⁴?","Mỗi lần giảm số mũ đi 1 thì giá trị bị chia cho mấy? Hãy đi từ 7¹ xuống 7⁰."],
          answer: {"type":"text","value":"2401 và 1","accept":["2401,1","(2401,1)","2401;1","2401 and 1","2401 va 1"]},
          twist: {"q":"Biết 2⁵ = 32. Tính 2⁶ và 2⁰ rồi cộng hai kết quả. Tổng là bao nhiêu?","answer":{"type":"num","value":65}}
        },
        questions: [
          Q("1.4-01", "num", 1, "index-basic", B, "Tính 2⁹.", 512,
            ["2⁴ = 16. Nhân tiếp lên từng bước.", "2⁵ = 32, 2⁶ = 64, 2⁷ = 128, …", "2⁸ = 256. Còn 2⁹?"],
            "2⁹ = 2⁸ × 2 = 256 × 2 = 512."),
          Q("1.4-02", "num", 1, "zero-index", B, "Tính 5⁰.", 1,
            ["Trong dãy 5³, 5², 5¹, … mỗi lần sang trái em làm phép gì?", "5¹ ÷ 5 = ?", "Vậy 5⁰ = ?"],
            "5⁰ = 5¹ ÷ 5 = 1. Mọi số khác 0 mũ 0 đều bằng 1."),
          Q("1.4-03", "num", 2, "index-multiply", B, "6² × 6³ = 6ⁿ. Tìm n.", 5,
            ["6² = 6 × 6 và 6³ = 6 × 6 × 6. Có tất cả mấy thừa số 6?", "2 + 3 = ?", "n = ?"],
            "Nhân cùng cơ số cộng số mũ: 2 + 3 = 5."),
          Q("1.4-04", "num", 2, "index-multiply", B, "Biết 3⁸ = 6561. Tính 3⁹.", 19683,
            ["3⁹ liên hệ với 3⁸ thế nào?", "3⁹ = 3⁸ × 3.", "6561 × 3 = ?"],
            "3⁹ = 3⁸ × 3 = 6561 × 3 = 19 683."),
          Q("1.4-05", "num", 2, "index-multiply", B, "9³ × 9ᵐ = 9⁸. Tìm m.", 5,
            ["Cùng cơ số 9: số mũ khi nhân thì làm gì?", "3 + m = 8.", "m = ?"],
            "3 + m = 8 nên m = 5."),
          Q("1.4-06", "num", 2, "power-of-power", B, "(2³)² = 2ⁿ. Tìm n.", 6,
            ["(2³)² = 2³ × 2³.", "Cộng số mũ: 3 + 3 = ?", "Hoặc nhân: 3 × 2."],
            "(2³)² = 2³ × 2³ = 2⁶. Quy tắc: nhân hai số mũ: 3 × 2 = 6."),
          Q("1.4-07", "mc", 2, "index-divide", B, "5⁶ ÷ 5² bằng:", 0,
            ["Chia hai lũy thừa cùng cơ số, số mũ làm sao?", "6 − 2 = ?", "Có chia số mũ hay chia cơ số không?"],
            "Chia cùng cơ số: trừ số mũ: 5⁶ ÷ 5² = 5⁴. Lỗi hay gặp: chia số mũ (5³) hoặc chia cơ số (1⁴).",
            { choices: ["5⁴", "5³", "1⁴", "5⁸"] }),
          Q("1.4-08", "mc", 3, "index-reasoning", B, "Sofia nói: \"4² = 2⁴ và 4³ = 3⁴\". Nhận xét nào đúng?", 1,
            ["Tính 4² và 2⁴. Có bằng nhau không?", "Tính 4³ và 3⁴.", "Phát biểu nào của Sofia sai?"],
            "4² = 16 = 2⁴ đúng. 4³ = 64 còn 3⁴ = 81 nên sai. Vậy chỉ phát biểu đầu đúng.",
            { choices: ["Cả hai đúng", "Chỉ phát biểu đầu đúng", "Chỉ phát biểu sau đúng", "Cả hai sai"] }),
          Q("1.4-09", "num", 3, "prime-index", B, "15³ viết được thành 3ᵃ × 5ᵇ. Tìm a + b.", 6,
            ["15 = 3 × 5. Vậy 15³ = (3 × 5)³ = ?", "15³ = 3 × 5 × 3 × 5 × 3 × 5.", "Đếm số thừa số 3 và số thừa số 5."],
            "15³ = 3³ × 5³ nên a = 3 và b = 3, a + b = 6."),
          Q("1.4-10", "num", 3, "power-of-power", B, "4⁶ viết được thành 2ⁿ. Tìm n.", 12,
            ["Viết 4 dưới dạng lũy thừa của 2.", "4 = 2², nên 4⁶ = (2²)⁶.", "Nhân hai số mũ."],
            "4⁶ = (2²)⁶ = 2¹². Vậy n = 12.")
        ]
      }
    ],
    challenge: {
      title: "Thử thách Việt Nam",
      intro: "Cổng Mật Mã cuối cùng chỉ mở với những bài toán số học kiểu thi lớp 7–8 và học sinh giỏi.",
      questions: [
        Q("ch-01", "num", 2, "prime-numbers", V, "Tìm số nguyên tố p sao cho p + 2 và p + 4 cũng là các số nguyên tố.", 3,
          ["Thử p = 2 thì p + 2 = 4 có nguyên tố không?", "Thử p = 3, 5, 7: ba số p, p + 2, p + 4 có cùng nguyên tố không?", "Với p > 3, ba số p, p + 2, p + 4 có số nào chia hết cho 3?"],
          "p = 3 cho 3, 5, 7 đều nguyên tố. Với p > 3, ba số p, p + 2, p + 4 có số dư khác nhau khi chia cho 3 nên một trong chúng chia hết cho 3 và lớn hơn 3 — không nguyên tố. Vậy p = 3."),
        Q("ch-02", "num", 3, "factorization", V, "Số 360 có tất cả bao nhiêu ước nguyên dương?", 24,
          ["Phân tích 360 ra thừa số nguyên tố.", "360 = 2³ × 3² × 5.", "Số ước = (3 + 1)(2 + 1)(1 + 1)."],
          "360 = 2³ × 3² × 5 nên số ước là (3 + 1)(2 + 1)(1 + 1) = 4 × 3 × 2 = 24."),
        Q("ch-03", "num", 3, "hcf-lcm-vn", V, "Hai số a và b có ƯCLN = 12, BCNN = 180. Biết a = 36. Tìm b.", 60,
          ["Nhớ công thức liên hệ giữa a × b, ƯCLN và BCNN.", "a × b = 12 × 180.", "b = 2160 ÷ 36."],
          "a × b = ƯCLN × BCNN = 12 × 180 = 2160 nên b = 2160 ÷ 36 = 60. Kiểm tra: ƯCLN(36, 60) = 12, BCNN = 180."),
        Q("ch-04", "num", 3, "find-x-index", V, "Tìm x biết 4ˣ = 8⁴.", 6,
          ["Viết 4 và 8 dưới dạng lũy thừa của 2.", "4ˣ = 2²ˣ và 8⁴ = 2¹².", "So sánh số mũ: 2x = 12."],
          "4ˣ = 2²ˣ và 8⁴ = (2³)⁴ = 2¹². Cùng cơ số nên 2x = 12, x = 6."),
        Q("ch-05", "mc", 3, "compare-powers", V, "So sánh 2³⁰⁰ và 3²⁰⁰.", 1,
          ["Hai lũy thừa có số mũ khác nhau. Hãy đưa về cùng số mũ 100.", "2³⁰⁰ = (2³)¹⁰⁰ = 8¹⁰⁰ và 3²⁰⁰ = (3²)¹⁰⁰ = 9¹⁰⁰.", "So sánh 8¹⁰⁰ và 9¹⁰⁰."],
          "2³⁰⁰ = 8¹⁰⁰ < 9¹⁰⁰ = 3²⁰⁰. Vậy 3²⁰⁰ lớn hơn.",
          { choices: ["2³⁰⁰ > 3²⁰⁰", "2³⁰⁰ < 3²⁰⁰", "2³⁰⁰ = 3²⁰⁰", "Không so sánh được"] }),
        Q("ch-06", "num", 3, "last-digit", V, "Tìm chữ số tận cùng của 7²⁰²⁴.", 1,
          ["Tính chữ số tận cùng của 7¹, 7², 7³, 7⁴. Chúng lặp lại theo chu kỳ mấy?", "Chu kỳ 4: 7, 9, 3, 1. 2024 chia cho 4 dư bao nhiêu?", "2024 chia hết cho 4 nên giống 7⁴."],
          "7⁴ = 2401 tận cùng 1. 2024 = 4 × 506 nên 7²⁰²⁴ = (7⁴)⁵⁰⁶ tận cùng bằng 1."),
        Q("ch-07", "num", 3, "last-digit", V, "Tìm chữ số tận cùng của 2²⁰²⁵.", 2,
          ["Chữ số tận cùng của 2¹, 2², 2³, 2⁴, 2⁵ là gì?", "Chu kỳ 4: 2, 4, 8, 6.", "2025 chia 4 dư mấy?"],
          "2025 = 4 × 506 + 1 nên 2²⁰²⁵ có chữ số tận cùng giống 2¹, tức là 2."),
        Q("ch-08", "num", 3, "simplify-powers", V, "Tính (2¹² × 3⁵ − 4⁶ × 9²) ÷ (2¹¹ × 3⁴).", 4,
          ["Đưa 4⁶ và 9² về cơ số 2 và 3.", "4⁶ × 9² = 2¹² × 3⁴. Đặt thừa số chung 2¹² × 3⁴ ở tử.", "Tử = 2¹² × 3⁴ × (3 − 1). Rút gọn cho mẫu."],
          "4⁶ × 9² = 2¹² × 3⁴. Tử = 2¹² × 3⁴(3 − 1) = 2¹³ × 3⁴. Chia cho 2¹¹ × 3⁴ được 2² = 4."),
        Q("ch-09", "num", 3, "find-x-cube", V, "Tìm số nguyên x biết (x − 2)³ = −27.", -1,
          ["−27 là lập phương của số nào?", "(−3)³ = −27 nên x − 2 = ?", "Giải x."],
          "(x − 2)³ = −27 nên x − 2 = −3, x = −1. Thử: (−1 − 2)³ = (−3)³ = −27."),
        Q("ch-10", "num", 3, "hcf-word-problem", V, "Cô giáo có 252 quả cam và 168 quả quýt, muốn chia vào các túi quà giống nhau, mỗi túi có số cam bằng nhau và số quýt bằng nhau, không thừa quả nào. Nhiều nhất có thể chia được bao nhiêu túi?", 84,
          ["Số túi phải là ước của cả 252 và 168. Muốn nhiều nhất thì chọn gì?", "252 = 2² × 3² × 7 và 168 = 2³ × 3 × 7.", "ƯCLN = 2² × 3 × 7."],
          "Số túi là ƯCLN(252, 168) = 2² × 3 × 7 = 84. Mỗi túi có 3 quả cam và 2 quả quýt.")
      ]
    },
    project: null
  });
  // 🎲 number variants for spaced review (js/variants*.js)
  const GEN = {"1.1-01": "pf-count", "1.1-02": "pf-exp", "1.1-04": "pf-value", "1.1-05": "hcf2", "1.1-07": "hcf2", "1.1-06": "lcm2", "1.1-08": "lcm2", "1.1-09": "lcm2", "1.1-10": "hcf-lcm-n", "1.2-01": "int-mul", "1.2-02": "int-div", "1.2-03": "int-brackets", "1.2-04": "int-brackets", "1.2-05": "int-missing", "1.2-07": "estimate-mul", "1.2-08": "mul-pyramid", "1.3-01": "neg-power", "1.3-02": "neg-power", "1.3-03": "cbrt-neg", "1.3-05": "cube-eq", "1.4-01": "power-eval", "1.4-03": "index-mul", "1.4-05": "index-mul", "1.4-06": "index-pow", "1.4-07": "index-div", "1.4-10": "index-base"};
  window.GAME_DATA.units.filter(function (u) { return u.id === 1; }).forEach(function (u) {
    u.sections.forEach(function (s) { s.questions.forEach(function (q) { if (GEN[q.id]) q.gen = GEN[q.id]; }); });
  });
})();
