// 🗺️ World-map lore: descriptions of the lands and shared sites, the story inside each unit's chest,
// and the legendary creature of each strand. Every text is { vi, en }. Format: WORLD_GUIDE.md
window.MQ = window.MQ || {};

MQ.worldLore = {
  lands: {
    "7": { desc: {
      vi: "Một chuỗi đảo nhỏ rực rỡ giữa biển xanh, nơi mọi cuộc phiêu lưu Toán học bắt đầu. Mỗi hòn đảo cất giữ một bí mật về con số, hình dạng và dữ liệu đang chờ bạn khám phá.",
      en: "A chain of bright little islands in a blue sea, where every Maths adventure begins. Each island hides a secret about numbers, shapes and data, waiting for you to discover it."
    } },
    "8": { desc: {
      vi: "Một lục địa rộng lớn với núi cao, hang sâu và những thành phố cổ dành cho các nhà thám hiểm đã vững tay. Ở đây, các câu đố Toán học lớn hơn và phần thưởng cũng lớn hơn.",
      en: "A huge continent of high mountains, deep caves and ancient cities for explorers who are ready for more. Here the Maths puzzles are bigger, and so are the rewards."
    } },
    "s7": { desc: {
      vi: "Một phòng thí nghiệm khổng lồ ẩn giữa rừng già, nơi cây cối, dòng suối và tia chớp đều là dụng cụ thí nghiệm. Hãy quan sát, đặt câu hỏi và thử nghiệm để hiểu thế giới vận hành ra sao.",
      en: "A giant laboratory hidden in an old forest, where trees, streams and lightning are all science equipment. Observe, ask questions and experiment to find out how the world works."
    } },
    "s8": { desc: {
      vi: "Một ngọn đồi cao chạm mây với đài thiên văn mái vòm, nơi những ngôi sao băng rơi xuống mỗi đêm. Từ hơi thở của em đến các thiên hà xa xôi, mọi bí ẩn ở đây đều chờ được đo đạc, thử nghiệm và giải thích.",
      en: "A hill that touches the clouds, crowned by a domed observatory where shooting stars fall every night. From your own breath to faraway galaxies, every mystery here is waiting to be measured, tested and explained."
    } },
    "e8": { desc: {
      vi: "Một thư viện kỳ diệu với những kệ sách cao tới mây, nơi mỗi cuốn sách mở ra một cánh cửa đến vùng đất khác. Bạn sẽ gặp các nhà thơ, người hùng, quái vật và cả những cái kết bất ngờ.",
      en: "A magical library with shelves that reach the clouds, where every book opens a door to another place. You will meet poets, heroes, monsters and some surprising endings."
    } }
  },

  sites: {
    mindmap: {
      name: { vi: "Cây Tri Thức", en: "Tree of Knowledge" },
      desc: {
        vi: "Hãy trèo lên Cây Tri Thức để nhìn thấy sơ đồ tư duy của từng chương, nơi mọi ý tưởng nối với nhau như những cành cây.",
        en: "Climb the Tree of Knowledge to see the mind map of each unit, where all the ideas connect like branches."
      }
    },
    cram: {
      name: { vi: "Đền Ký Ức", en: "Temple of Memory" },
      desc: {
        vi: "Trước ngày kiểm tra, hãy ghé Đền Ký Ức để lật nhanh những tấm thẻ ôn tập và nạp lại trí nhớ.",
        en: "Before a test, visit the Temple of Memory to flip through quick revision cards and recharge your memory."
      }
    },
    exams: {
      name: { vi: "Đấu Trường", en: "The Arena" },
      desc: {
        vi: "Bước vào Đấu Trường để thử sức với các đề thi thử và xem bạn đã mạnh đến đâu.",
        en: "Step into the Arena to challenge yourself with practice exam papers and see how strong you have become."
      }
    },
    review: {
      name: { vi: "Suối Hồi Tưởng", en: "Spring of Recall" },
      desc: {
        vi: "Mỗi ngày, hãy uống một ngụm nước ở Suối Hồi Tưởng: ôn lại đúng những câu hỏi của hôm nay để kiến thức không bao giờ phai.",
        en: "Every day, take a sip from the Spring of Recall: review exactly the questions that are due today, so your knowledge never fades."
      }
    }
  },

  chests: {
    "7": {
      1: {
        title: { vi: "Que tính đỏ, que tính đen", en: "Red Rods, Black Rods" },
        text: {
          vi: "Khoảng 2.000 năm trước, người Trung Quốc đã tính toán với số âm bằng que tính: que đỏ là số dương, que đen là số âm. Trong khi đó, nhiều nhà toán học châu Âu rất lâu sau vẫn cho rằng số âm là vô lý!",
          en: "About 2,000 years ago, people in China already calculated with negative numbers using counting rods: red rods for positive numbers, black rods for negative ones. Many European mathematicians, much later, still thought negative numbers made no sense!"
        }
      },
      2: {
        title: { vi: "Người phát minh dấu bằng", en: "The Man Who Invented =" },
        text: {
          vi: "Dấu = do Robert Recorde, một người xứ Wales, nghĩ ra năm 1557 vì ông chán phải viết đi viết lại cụm từ \"bằng với\". Ông chọn hai đoạn thẳng song song dài bằng nhau, vì theo ông không có hai thứ nào bằng nhau hơn thế.",
          en: "The = sign was invented in 1557 by Robert Recorde, a Welshman who was tired of writing \"is equal to\" again and again. He chose two parallel lines of the same length because, he explained, no two things could be more equal."
        }
      },
      3: {
        title: { vi: "Sức mạnh của số 0", en: "The Power of Zero" },
        text: {
          vi: "Chữ số La Mã không có số 0, nên tính toán với chúng rất vất vả. Cách viết số theo vị trí với mười chữ số, trong đó có số 0, ra đời ở Ấn Độ, rồi được các học giả Ả Rập mang đến châu Âu. Nhờ số 0, ta mới phân biệt được 52, 502 và 520.",
          en: "Roman numerals have no zero, so calculating with them is hard work. Our place-value system with ten digits, including zero, was born in India and was later carried to Europe by Arab scholars. Thanks to zero, we can tell 52, 502 and 520 apart."
        }
      },
      4: {
        title: { vi: "Dấu phẩy hay dấu chấm?", en: "Comma or Point?" },
        text: {
          vi: "Ở Việt Nam, ta viết 3,5 với dấu phẩy thập phân. Nhưng ở Anh và Mỹ, người ta viết 3.5 với dấu chấm! Cả hai đều chỉ cùng một số. Vì vậy trong sách Cambridge bạn sẽ thấy dấu chấm thập phân.",
          en: "In Vietnam, we write 3,5 with a decimal comma. But in the UK and the USA, people write 3.5 with a decimal point! Both mean the same number. That is why you see a decimal point in your Cambridge books."
        }
      },
      5: {
        title: { vi: "Vì sao là 360 độ?", en: "Why 360 Degrees?" },
        text: {
          vi: "Người Babylon cổ đại đếm theo cơ số 60, và con số 360 cũng gần bằng số ngày trong một năm. Số 360 còn rất tiện lợi: nó chia hết cho 24 số khác nhau, nên chia vòng tròn thành các phần bằng nhau rất dễ.",
          en: "The ancient Babylonians counted in base 60, and 360 is also close to the number of days in a year. The number 360 is very handy too: it can be divided exactly by 24 different numbers, so splitting a circle into equal parts is easy."
        }
      },
      6: {
        title: { vi: "Hai triệu câu trả lời sai", en: "Two Million Wrong Answers" },
        text: {
          vi: "Năm 1936, một tạp chí Mỹ nhận được hơn hai triệu phiếu trả lời để dự đoán ai sẽ thắng cuộc bầu cử tổng thống, và họ đoán sai! Một cuộc khảo sát nhỏ hơn nhiều nhưng chọn mẫu cẩn thận lại đoán đúng. Mẫu tốt quan trọng hơn mẫu lớn.",
          en: "In 1936, an American magazine received more than two million replies to predict who would win the presidential election, and it got the answer wrong! A much smaller survey with a carefully chosen sample got it right. A good sample matters more than a big one."
        }
      },
      7: {
        title: { vi: "Phân số kiểu Ai Cập", en: "Fractions, Egyptian Style" },
        text: {
          vi: "Người Ai Cập cổ đại hầu như chỉ dùng phân số có tử số là 1. Để viết ba phần tư, họ viết một phần hai cộng một phần tư. Các bài toán chia bánh mì của họ vẫn còn trên những cuộn giấy cói hàng nghìn năm tuổi.",
          en: "The ancient Egyptians used almost only fractions with 1 on top. To write three quarters, they wrote one half plus one quarter. Their problems about sharing bread still survive on papyrus scrolls that are thousands of years old."
        }
      },
      8: {
        title: { vi: "Bí mật của bông tuyết", en: "The Snowflake Secret" },
        text: {
          vi: "Mọi bông tuyết đều có sáu nhánh và đối xứng như một hình lục giác. Lý do nằm ở cách các phân tử nước liên kết với nhau khi đóng băng. Dù vậy, gần như không thể tìm được hai bông tuyết giống hệt nhau.",
          en: "Every snowflake has six arms and the symmetry of a hexagon. The reason is the way water molecules join together when they freeze. Even so, it is almost impossible to find two snowflakes that are exactly the same."
        }
      },
      9: {
        title: { vi: "Fibonacci và đàn thỏ", en: "Fibonacci and the Rabbits" },
        text: {
          vi: "Fibonacci là biệt danh của Leonardo xứ Pisa, một người Ý sống cách đây khoảng 800 năm. Trong một cuốn sách, ông đặt câu đố về đàn thỏ sinh sôi, và đáp án là dãy số 1, 1, 2, 3, 5, 8, 13... Mỗi số bằng tổng hai số đứng trước nó.",
          en: "Fibonacci was the nickname of Leonardo of Pisa, an Italian who lived about 800 years ago. In one of his books he asked a puzzle about rabbits having babies, and the answer was the sequence 1, 1, 2, 3, 5, 8, 13... Each number is the sum of the two before it."
        }
      },
      10: {
        title: { vi: "Ký hiệu % từ đâu ra?", en: "Where Does % Come From?" },
        text: {
          vi: "\"Phần trăm\" trong tiếng Anh là \"per cent\", bắt nguồn từ tiếng Latinh \"per centum\", nghĩa là \"trên mỗi một trăm\". Ký hiệu % hình thành dần từ cách các thương nhân Ý viết tắt cụm từ \"per cento\" ngày càng nhanh và ẩu hơn.",
          en: "\"Per cent\" comes from the Latin \"per centum\", which means \"for each hundred\". The % sign slowly developed from the way Italian merchants shortened the words \"per cento\", writing them faster and more carelessly over time."
        }
      },
      11: {
        title: { vi: "Con ruồi trên trần nhà", en: "The Fly on the Ceiling" },
        text: {
          vi: "Hệ tọa độ mang tên nhà toán học Pháp René Descartes. Người ta kể rằng ông nảy ra ý tưởng khi nằm trên giường ngắm một con ruồi trên trần nhà: chỉ cần hai con số, khoảng cách đến hai bức tường, là mô tả được chính xác vị trí của nó.",
          en: "The coordinate grid is named after the French mathematician René Descartes. A popular story says he got the idea while lying in bed, watching a fly on the ceiling: just two numbers, its distances from two walls, could describe exactly where it was."
        }
      },
      12: {
        title: { vi: "Vàng 24K là gì?", en: "What Is 24K Gold?" },
        text: {
          vi: "Chữ K trên trang sức vàng thật ra là một tỉ số! Vàng nguyên chất được tính là 24 phần. Vàng 18K nghĩa là 18 phần vàng và 6 phần kim loại khác, tức là 75% vàng. Pha thêm kim loại khác giúp vàng cứng hơn.",
          en: "The K on gold jewellery is really a ratio! Pure gold counts as 24 parts. 18K gold means 18 parts gold and 6 parts other metals, which is 75% gold. Mixing in other metals makes the gold harder."
        }
      },
      13: {
        title: { vi: "Toán học sinh ra từ trò chơi", en: "Maths Born from Games" },
        text: {
          vi: "Năm 1654, một người mê trò chơi may rủi hỏi nhà toán học Pháp Blaise Pascal về một ván chơi còn dang dở. Pascal viết thư trao đổi với Pierre de Fermat, và từ những lá thư ấy, lý thuyết xác suất ra đời.",
          en: "In 1654, a man who loved games of chance asked the French mathematician Blaise Pascal about an unfinished game. Pascal exchanged letters with Pierre de Fermat, and from those letters the theory of probability was born."
        }
      },
      14: {
        title: { vi: "Ống kính vạn hoa", en: "The Kaleidoscope" },
        text: {
          vi: "Ống kính vạn hoa do nhà khoa học Scotland David Brewster phát minh cách đây khoảng 200 năm. Bên trong chỉ có vài tấm gương và mấy mảnh vụn nhiều màu, nhưng phép phản chiếu lặp đi lặp lại đã biến chúng thành những hoa văn đối xứng tuyệt đẹp.",
          en: "The kaleidoscope was invented about 200 years ago by the Scottish scientist David Brewster. Inside there are only a few mirrors and some coloured pieces, but repeated reflections turn them into beautiful symmetrical patterns."
        }
      },
      15: {
        title: { vi: "Một mét dài bao nhiêu?", en: "How Long Is a Metre?" },
        text: {
          vi: "Khi các nhà khoa học Pháp tạo ra đơn vị mét vào thế kỷ 18, họ định nghĩa nó là một phần mười triệu khoảng cách từ Bắc Cực đến xích đạo. Vì thế quãng đường ấy dài khoảng 10.000 km.",
          en: "When French scientists created the metre in the 18th century, they defined it as one ten-millionth of the distance from the North Pole to the equator. That is why this distance is about 10,000 km."
        }
      },
      16: {
        title: { vi: "Cha đẻ của biểu đồ", en: "The Father of Charts" },
        text: {
          vi: "Biểu đồ cột, biểu đồ đường và biểu đồ tròn đều do cùng một người phát minh: William Playfair, một người Scotland sống cách đây hơn 200 năm. Ông tin rằng một hình vẽ tốt giúp người ta hiểu số liệu nhanh hơn nhiều so với một bảng số dài.",
          en: "The bar chart, the line graph and the pie chart were all invented by the same person: William Playfair, a Scotsman who lived more than 200 years ago. He believed a good picture helps people understand data much faster than a long table of numbers."
        }
      }
    },

    "8": {
      1: {
        title: { vi: "Số nguyên tố giữ bí mật", en: "Primes Keep Secrets" },
        text: {
          vi: "Mỗi khi bạn gửi tin nhắn hay mua hàng trên mạng, số nguyên tố đang bảo vệ bạn. Nhân hai số nguyên tố khổng lồ với nhau thì rất dễ, nhưng từ tích đó tìm lại hai số ban đầu thì ngay cả máy tính cũng mất thời gian cực kỳ lâu.",
          en: "Every time you send a message or buy something online, prime numbers are protecting you. Multiplying two huge primes is easy, but finding the two original primes from the answer takes even computers an extremely long time."
        }
      },
      2: {
        title: { vi: "Từ \"algebra\" đến từ đâu?", en: "Where \"Algebra\" Comes From" },
        text: {
          vi: "Từ \"algebra\" (đại số) bắt nguồn từ \"al-jabr\" trong tên một cuốn sách của nhà toán học al-Khwarizmi, viết ở Baghdad khoảng 1.200 năm trước. \"Al-jabr\" có nghĩa là khôi phục hay nối lại. Từ \"algorithm\" (thuật toán) cũng đến từ chính tên của ông.",
          en: "The word \"algebra\" comes from \"al-jabr\" in the title of a book by the mathematician al-Khwarizmi, written in Baghdad about 1,200 years ago. \"Al-jabr\" means restoring or putting back together. The word \"algorithm\" also comes from his name."
        }
      },
      3: {
        title: { vi: "Mật mã trong các đơn vị", en: "The Code Inside Units" },
        text: {
          vi: "Tên các đơn vị đo chứa những con số bí mật. \"Deci\", \"centi\" và \"milli\" đến từ tiếng Latinh, nghĩa là mười, một trăm và một nghìn, còn \"kilo\" đến từ tiếng Hy Lạp, nghĩa là một nghìn. Vậy nên 1 centimét là một phần trăm của mét.",
          en: "The names of units hide secret numbers. \"Deci\", \"centi\" and \"milli\" come from Latin words for ten, one hundred and one thousand, and \"kilo\" comes from the Greek word for one thousand. So 1 centimetre is one hundredth of a metre."
        }
      },
      4: {
        title: { vi: "Cuốn sách mỏng về số thập phân", en: "A Thin Book on Decimals" },
        text: {
          vi: "Hơn 400 năm trước, kỹ sư Simon Stevin viết một cuốn sách rất mỏng giải thích cách tính với số thập phân thay cho những phân số rắc rối. Cuốn sách giúp số thập phân trở nên phổ biến khắp châu Âu, và ông còn dự đoán tiền và đơn vị đo rồi cũng sẽ chia theo hệ mười.",
          en: "More than 400 years ago, the engineer Simon Stevin wrote a very thin book explaining how to calculate with decimals instead of difficult fractions. It helped make decimals popular across Europe, and he even predicted that money and measurements would one day be based on tens."
        }
      },
      5: {
        title: { vi: "Đo Trái Đất bằng cái bóng", en: "Measuring Earth with a Shadow" },
        text: {
          vi: "Khoảng 2.200 năm trước, Eratosthenes đo chu vi Trái Đất mà không cần rời Ai Cập. Ông coi các tia nắng là những đường thẳng song song, đo góc của bóng nắng ở hai thành phố, rồi dùng hình học để tính. Kết quả của ông gần đúng một cách đáng kinh ngạc.",
          en: "About 2,200 years ago, Eratosthenes measured the distance around the Earth without leaving Egypt. He treated the Sun's rays as parallel lines, measured the angle of shadows in two cities, and used geometry to calculate. His answer was surprisingly close to the real one."
        }
      },
      6: {
        title: { vi: "Cuộc khảo sát của nhà vua", en: "The King's Great Survey" },
        text: {
          vi: "Gần một nghìn năm trước, vua William của nước Anh cử người đi khắp đất nước để ghi lại ai sở hữu đất đai nào, có bao nhiêu ruộng và gia súc. Kết quả được chép thành Sách Domesday, một trong những cuộc thu thập dữ liệu lớn nổi tiếng nhất lịch sử, và nó vẫn còn đến ngày nay.",
          en: "Nearly a thousand years ago, King William of England sent people all over the country to record who owned which land and how many fields and animals they had. The results became the Domesday Book, one of the most famous big data collections in history, and it still exists today."
        }
      },
      7: {
        title: { vi: "Con số xoay vòng 142857", en: "The Spinning Number 142857" },
        text: {
          vi: "Viết 1/7 dưới dạng số thập phân, bạn được 0,142857142857... lặp lại mãi mãi. Điều kỳ lạ là khi nhân 142857 với 2, 3, 4, 5 hoặc 6, bạn luôn nhận được đúng sáu chữ số ấy, chỉ xoay vòng sang vị trí khác. Hãy thử xem!",
          en: "Write 1/7 as a decimal and you get 0.142857142857... repeating forever. The strange thing is that when you multiply 142857 by 2, 3, 4, 5 or 6, you always get the same six digits, just rotated to different positions. Try it!"
        }
      },
      8: {
        title: { vi: "Archimedes săn số pi", en: "Archimedes Hunts for Pi" },
        text: {
          vi: "Hơn 2.000 năm trước, Archimedes muốn biết chu vi hình tròn dài gấp mấy lần đường kính. Ông vẽ các đa giác 96 cạnh nằm bên trong và bên ngoài hình tròn để kẹp con số đó vào giữa, và chứng minh được nó lớn hơn 3 một chút, rất gần với 3,14.",
          en: "More than 2,000 years ago, Archimedes wanted to know how many times longer a circle's circumference is than its diameter. He drew polygons with 96 sides inside and outside a circle to trap that number between them, and proved it is a little more than 3, very close to 3.14."
        }
      },
      9: {
        title: { vi: "Cậu bé cộng nhanh như chớp", en: "The Boy Who Added Fast" },
        text: {
          vi: "Người ta kể rằng khi còn là học sinh nhỏ, nhà toán học Đức Carl Friedrich Gauss được giao cộng tất cả các số từ 1 đến 100. Cậu nhận ra 1 + 100, 2 + 99, 3 + 98... đều bằng 101, và có 50 cặp như thế, nên trả lời ngay: 5050.",
          en: "A famous story says that as a young schoolboy, the German mathematician Carl Friedrich Gauss was told to add all the numbers from 1 to 100. He noticed that 1 + 100, 2 + 99, 3 + 98... each make 101, and there are 50 such pairs, so he answered at once: 5050."
        }
      },
      10: {
        title: { vi: "Thuế một phần trăm thời La Mã", en: "Rome's One Per Cent Tax" },
        text: {
          vi: "Rất lâu trước khi có ký hiệu %, người La Mã đã quen tính theo phần trăm. Hoàng đế Augustus đặt ra một loại thuế bằng một phần trăm giá trị hàng hóa bán trong các cuộc đấu giá. Tính theo phần trăm giúp so sánh mọi thứ thật dễ dàng.",
          en: "Long before the % sign existed, the Romans were used to counting in hundredths. Emperor Augustus created a tax of one hundredth of the value of goods sold at auctions. Working with hundredths makes everything easy to compare."
        }
      },
      11: {
        title: { vi: "Biển báo dốc 10%", en: "The 10% Hill Sign" },
        text: {
          vi: "Bạn đã thấy biển báo giao thông ghi 10% trước một con dốc chưa? Đó chính là độ dốc trong toán học! Nó cho biết cứ đi ngang 100 mét thì con đường cao lên (hoặc thấp xuống) 10 mét. Số càng lớn, dốc càng đứng.",
          en: "Have you seen a road sign that says 10% before a hill? That is gradient from maths! It tells you that for every 100 metres you travel across, the road goes up (or down) 10 metres. The bigger the number, the steeper the hill."
        }
      },
      12: {
        title: { vi: "Tỉ lệ thần kỳ của giấy A4", en: "The Magic Ratio of A4" },
        text: {
          vi: "Gấp đôi một tờ A4, bạn được tờ A5 có hình dạng giống hệt, chỉ nhỏ hơn. Bí mật là tỉ số giữa hai cạnh của tờ giấy: 1 so với căn bậc hai của 2, khoảng 1 : 1,414. Đây là tỉ số duy nhất làm được điều kỳ diệu này.",
          en: "Fold a sheet of A4 paper in half and you get A5, which has exactly the same shape, only smaller. The secret is the ratio of the paper's sides: 1 to the square root of 2, about 1 : 1.414. It is the only ratio that can do this trick."
        }
      },
      13: {
        title: { vi: "Tung đồng xu 10.000 lần", en: "10,000 Coin Tosses" },
        text: {
          vi: "Trong Thế chiến thứ hai, nhà toán học John Kerrich bị giam giữ ở Đan Mạch và có rất nhiều thời gian rảnh. Ông tung một đồng xu 10.000 lần và ghi lại từng kết quả. Số lần ra mặt ngửa chỉ nhỉnh hơn một nửa một chút, đúng như lý thuyết dự đoán.",
          en: "During the Second World War, the mathematician John Kerrich was held prisoner in Denmark and had a lot of free time. He tossed a coin 10,000 times and wrote down every result. Heads came up just a little more than half the time, as theory predicts."
        }
      },
      14: {
        title: { vi: "Kim chỉ nam", en: "The South-Pointing Needle" },
        text: {
          vi: "La bàn được phát minh ở Trung Quốc từ rất lâu đời. Điều thú vị là người xưa coi nó chỉ về hướng nam chứ không phải hướng bắc, nên mới gọi là \"kim chỉ nam\". Ngày nay, các thủy thủ và phi công dùng góc phương vị tính từ hướng bắc để định hướng.",
          en: "The compass was invented in China a very long time ago. Interestingly, people then thought of it as pointing south, not north, which is why Vietnamese still says \"kim chỉ nam\", the south-pointing needle. Today sailors and pilots use bearings measured from north to find their way."
        }
      },
      15: {
        title: { vi: "Một nghìn bước chân La Mã", en: "A Thousand Roman Paces" },
        text: {
          vi: "Từ \"mile\" (dặm) đến từ tiếng Latinh \"mille passus\", nghĩa là \"một nghìn bước\". Với lính La Mã, một bước như vậy là hai lần đặt chân, trái rồi phải. Họ đếm bước khi hành quân để đo đường trên khắp đế chế.",
          en: "The word \"mile\" comes from the Latin \"mille passus\", which means \"a thousand paces\". For Roman soldiers, one pace was two steps, left then right. They counted paces as they marched to measure roads all over the empire."
        }
      },
      16: {
        title: { vi: "Biểu đồ cứu người", en: "The Chart That Saved Lives" },
        text: {
          vi: "Florence Nightingale không chỉ là một y tá nổi tiếng mà còn rất giỏi thống kê. Bà vẽ một biểu đồ hình cánh hoa cho thấy phần lớn binh lính chết vì bệnh tật trong bệnh viện bẩn chứ không phải vì vết thương. Biểu đồ ấy đã thuyết phục chính phủ Anh cải thiện bệnh viện.",
          en: "Florence Nightingale was not only a famous nurse but also very good at statistics. She drew a petal-shaped chart showing that most soldiers died from disease in dirty hospitals, not from their wounds. The chart persuaded the British government to improve its hospitals."
        }
      }
    },

    "s7": {
      1: {
        title: { vi: "Những căn phòng tí hon", en: "Tiny Little Rooms" },
        text: {
          vi: "Năm 1665, nhà khoa học Robert Hooke soi một lát bần mỏng dưới kính hiển vi và thấy vô số ô nhỏ xíu. Chúng làm ông nghĩ đến những căn phòng nhỏ, nên ông gọi chúng là \"cells\". Từ đó ta có từ \"tế bào\" trong khoa học.",
          en: "In 1665, the scientist Robert Hooke looked at a thin slice of cork under a microscope and saw many tiny boxes. They reminded him of small rooms, so he called them \"cells\". That is where the science word comes from."
        }
      },
      2: {
        title: { vi: "Những ô trống của Mendeleev", en: "Mendeleev's Empty Boxes" },
        text: {
          vi: "Khi nhà hóa học Nga Dmitri Mendeleev sắp xếp các nguyên tố thành bảng, ông cố tình để lại vài ô trống. Ông dự đoán rằng đó là những nguyên tố chưa ai tìm ra, và còn mô tả trước tính chất của chúng. Nhiều năm sau, chúng được phát hiện đúng như ông đoán!",
          en: "When the Russian chemist Dmitri Mendeleev arranged the elements in a table, he left some boxes empty on purpose. He predicted these were elements nobody had found yet, and even described their properties. Years later, they were discovered, just as he had said!"
        }
      },
      3: {
        title: { vi: "Búa và lông chim trên Mặt Trăng", en: "Hammer and Feather on the Moon" },
        text: {
          vi: "Năm 1971, trên Mặt Trăng, phi hành gia David Scott thả một cái búa và một chiếc lông chim cùng lúc. Vì Mặt Trăng không có không khí cản lại, cả hai rơi xuống và chạm đất cùng một lúc, đúng như các nhà khoa học đã dự đoán từ nhiều thế kỷ trước.",
          en: "In 1971, on the Moon, astronaut David Scott dropped a hammer and a feather at the same time. Because the Moon has no air to slow things down, they fell and hit the ground together, just as scientists had predicted centuries earlier."
        }
      },
      4: {
        title: { vi: "Con vật bị ngờ là đồ giả", en: "The Animal Called a Fake" },
        text: {
          vi: "Khi các nhà khoa học châu Âu lần đầu thấy mẫu thú mỏ vịt gửi về từ Úc, một số người ngờ rằng ai đó đã khâu mỏ vịt vào thân một con thú! Thú mỏ vịt đẻ trứng nhưng lại nuôi con bằng sữa, nên rất khó xếp nó vào nhóm nào.",
          en: "When European scientists first saw a platypus sent from Australia, some suspected that someone had sewn a duck's beak onto another animal's body! The platypus lays eggs but feeds its babies with milk, so it was very hard to decide which group it belonged to."
        }
      },
      5: {
        title: { vi: "Kim loại tan trong lòng bàn tay", en: "Metal That Melts in Your Hand" },
        text: {
          vi: "Không phải kim loại nào cũng cứng và khó nóng chảy. Thủy ngân là chất lỏng ngay ở nhiệt độ phòng. Còn gali trông như một miếng kim loại rắn bình thường, nhưng nóng chảy ở khoảng 30°C, nên nó sẽ tan thành chất lỏng trong bàn tay ấm của bạn.",
          en: "Not all metals are hard and difficult to melt. Mercury is a liquid at room temperature. Gallium looks like a normal solid metal, but it melts at about 30°C, so it turns into a liquid in your warm hand."
        }
      },
      6: {
        title: { vi: "Sự trùng hợp trên bầu trời", en: "A Coincidence in the Sky" },
        text: {
          vi: "Mặt Trời rộng gấp khoảng 400 lần Mặt Trăng, nhưng cũng ở xa chúng ta hơn khoảng 400 lần. Vì thế trên bầu trời, chúng trông gần như to bằng nhau, và Mặt Trăng có thể che vừa khít Mặt Trời trong một lần nhật thực toàn phần.",
          en: "The Sun is about 400 times wider than the Moon, but it is also about 400 times farther away from us. So in the sky they look almost the same size, and the Moon can just cover the Sun during a total solar eclipse."
        }
      },
      7: {
        title: { vi: "Người bán vải và vi sinh vật", en: "The Cloth Seller and the Microbes" },
        text: {
          vi: "Người đầu tiên nhìn thấy vi khuẩn không phải là giáo sư mà là một người bán vải Hà Lan tên Antonie van Leeuwenhoek. Ông tự mài những thấu kính tí hon và soi nước ao, rồi kinh ngạc khi thấy vô số sinh vật bé xíu bơi lội mà ông gọi là \"những con vật nhỏ\".",
          en: "The first person to see bacteria was not a professor but a Dutch cloth seller named Antonie van Leeuwenhoek. He made his own tiny lenses and looked at pond water, and was amazed to see many tiny living things swimming around, which he called \"little animals\"."
        }
      },
      8: {
        title: { vi: "Vì sao Nữ thần Tự do màu xanh?", en: "Why Is Lady Liberty Green?" },
        text: {
          vi: "Tượng Nữ thần Tự do ở New York được phủ bằng đồng, nên lúc mới dựng nó có màu nâu đỏ sáng bóng như đồng xu mới. Qua nhiều năm, đồng phản ứng hóa học với không khí và nước mưa, tạo ra lớp màu xanh. Lớp này còn bảo vệ phần kim loại bên dưới.",
          en: "The Statue of Liberty in New York is covered in copper, so when it was new it was shiny reddish-brown like a new coin. Over many years, the copper reacted chemically with the air and rain, forming a green layer. This layer also protects the metal underneath."
        }
      },
      9: {
        title: { vi: "Điện và viên hổ phách", en: "Electricity and Amber" },
        text: {
          vi: "Người Hy Lạp cổ đại nhận thấy khi chà xát hổ phách vào lông thú, nó hút được những vật nhẹ như lông chim. Trong tiếng Hy Lạp, hổ phách là \"elektron\". Hơn 2.000 năm sau, từ đó trở thành \"electricity\", nghĩa là điện.",
          en: "The ancient Greeks noticed that when they rubbed amber with fur, it attracted light things like feathers. The Greek word for amber is \"elektron\". More than 2,000 years later, that word became \"electricity\"."
        }
      }
    },

    "s8": {
      1: { title: { vi: "Không khí cháy được", en: "The Air That Feeds a Flame" },
        text: { vi: "Năm 1774, Joseph Priestley đun nóng một chất màu đỏ và thu được một loại khí làm ngọn nến cháy sáng rực, còn chuột trong bình khí ấy sống lâu hơn. Ông đã tìm ra oxygen, chất khí mà mọi tế bào của em cần cho hô hấp.",
          en: "In 1774 Joseph Priestley heated a red powder and collected a gas that made a candle burn brightly, and a mouse in it lived longer. He had found oxygen, the gas every cell in your body needs for respiration." } },
      2: { title: { vi: "Cầu vồng trên giấy lọc", en: "A Rainbow on Filter Paper" },
        text: { vi: "Năm 1900, nhà thực vật học Mikhail Tsvet cho dịch lá cây chảy qua một ống bột phấn và thấy các dải màu tách ra. Ông đặt tên phương pháp là sắc ký, nghĩa là \"viết bằng màu\". Ngày nay cảnh sát vẫn dùng nó để kiểm tra mực.",
          en: "In 1900 the botanist Mikhail Tsvet let a leaf extract run through a tube of chalk powder and saw coloured bands separate. He named the method chromatography, 'colour writing'. Today police still use it to test inks." } },
      3: { title: { vi: "Hãy cho tôi một điểm tựa", en: "Give Me a Place to Stand" },
        text: { vi: "Nhà khoa học Hy Lạp cổ Archimedes hiểu rõ đòn bẩy đến mức ông tuyên bố: \"Hãy cho tôi một điểm tựa, tôi sẽ nâng cả Trái Đất\". Lực nhỏ đặt xa điểm tựa có thể cân bằng một vật rất nặng đặt gần.",
          en: "The ancient Greek scientist Archimedes understood levers so well that he said: 'Give me a place to stand and I will move the Earth.' A small force far from the pivot can balance a heavy load close to it." } },
      4: { title: { vi: "Mùa xuân im lặng", en: "The Silent Spring" },
        text: { vi: "Năm 1962, nhà sinh học Rachel Carson viết cuốn \"Mùa xuân im lặng\", kể rằng thuốc trừ sâu DDT tích tụ dần qua chuỗi thức ăn và làm vỏ trứng đại bàng mỏng đi. Cuốn sách khiến nhiều nước cấm DDT.",
          en: "In 1962 the biologist Rachel Carson wrote 'Silent Spring'. She showed that the pesticide DDT built up along food chains and made eagles' eggshells thin. Her book led many countries to ban DDT." } },
      5: { title: { vi: "Lá vàng mỏng và hạt nhân", en: "Thin Gold and the Nucleus" },
        text: { vi: "Năm 1909, các học trò của Ernest Rutherford bắn hạt nhỏ vào một lá vàng mỏng. Hầu hết hạt đi xuyên qua, nhưng vài hạt bật ngược lại! Rutherford kết luận nguyên tử có một hạt nhân rất nhỏ, đặc ở giữa.",
          en: "In 1909 Ernest Rutherford's students fired tiny particles at a thin sheet of gold. Most went straight through, but a few bounced back! Rutherford concluded that an atom has a tiny, dense nucleus in its centre." } },
      6: { title: { vi: "Lăng kính của Newton", en: "Newton's Prism" },
        text: { vi: "Năm 1666, Isaac Newton cho một tia nắng đi qua lăng kính thủy tinh trong căn phòng tối và thấy một dải bảy màu. Rồi ông dùng lăng kính thứ hai gộp các màu lại thành ánh sáng trắng: ánh sáng trắng là hỗn hợp nhiều màu.",
          en: "In 1666 Isaac Newton passed a sunbeam through a glass prism in a dark room and saw a band of colours. With a second prism he joined the colours back into white light: white light is a mixture of colours." } },
      7: { title: { vi: "Những quả chanh của thủy thủ", en: "The Sailors' Lemons" },
        text: { vi: "Năm 1747, bác sĩ James Lind cho các thủy thủ bị bệnh scorbut ăn những thứ khác nhau. Chỉ những người được ăn cam và chanh mới khỏi bệnh. Đó là một trong những thí nghiệm công bằng đầu tiên, và sau này ta biết bí mật nằm ở vitamin C.",
          en: "In 1747 the doctor James Lind gave sailors with scurvy different foods. Only those who ate oranges and lemons got better. It was one of the first fair tests, and later we learned the secret was vitamin C." } },
      8: { title: { vi: "Túi chườm nóng tự sôi", en: "The Self-Heating Can" },
        text: { vi: "Trong chiến tranh, binh lính có những hộp súp tự nóng: ấn một nút, nước gặp vôi sống ở đáy hộp và phản ứng tỏa nhiệt đun nóng súp. Ngược lại, túi chườm lạnh dùng phản ứng thu nhiệt để lấy nhiệt khỏi vết thương.",
          en: "Soldiers once carried self-heating soup cans: press a button and water meets quicklime in the base, and the exothermic reaction heats the soup. Cold packs do the opposite, using an endothermic change to take heat away from an injury." } },
      9: { title: { vi: "Kim la bàn giật mình", en: "The Twitching Compass" },
        text: { vi: "Năm 1820, khi đang giảng bài, Hans Christian Ørsted nhận thấy kim la bàn lệch đi mỗi lần ông bật dòng điện chạy qua một dây dẫn gần đó. Lần đầu tiên người ta thấy dòng điện tạo ra từ trường, mở đường cho nam châm điện.",
          en: "In 1820, during a lecture, Hans Christian Ørsted saw a compass needle twitch each time he switched on a current in a nearby wire. For the first time people saw that an electric current makes a magnetic field, the start of electromagnets." } }
    },

    "e8": {
      1: {
        title: { vi: "Sóng ở bến cảng", en: "The Harbour Wave" },
        text: {
          vi: "Từ \"tsunami\" (sóng thần) đến từ tiếng Nhật: \"tsu\" là bến cảng và \"nami\" là sóng. Tiếng Anh mượn nguyên từ này. Tiếng Anh rất thích mượn từ của các ngôn ngữ khác để gọi tên những hiện tượng thiên nhiên, ví dụ \"typhoon\" hay \"volcano\".",
          en: "The word \"tsunami\" comes from Japanese: \"tsu\" means harbour and \"nami\" means wave. English borrowed the whole word. English loves borrowing words from other languages to name things in nature, such as \"typhoon\" and \"volcano\"."
        }
      },
      2: {
        title: { vi: "Lu-lu, la-la, à ơi", en: "Lu-lu, La-la, À Ơi" },
        text: {
          vi: "Từ \"lullaby\" (bài hát ru) có phần đầu là \"lull\", bắt chước những âm thanh nhẹ nhàng như \"lu-lu\" hay \"la-la\" mà người lớn dùng để dỗ em bé ngủ. Tiếng Việt cũng có \"à ơi\" và \"ầu ơ\". Ở đâu trên thế giới, người ta cũng hát ru con.",
          en: "The first part of the word \"lullaby\" is \"lull\", which copies soft sounds like \"lu-lu\" or \"la-la\" that adults use to help a baby sleep. Vietnamese has \"à ơi\" and \"ầu ơ\" in the same way. All over the world, people sing their children to sleep."
        }
      },
      3: {
        title: { vi: "Tấm bản đồ ngày mưa", en: "The Rainy-Day Map" },
        text: {
          vi: "\"Đảo giấu vàng\" bắt đầu từ một kỳ nghỉ mưa dầm ở Scotland. Nhà văn Robert Louis Stevenson cùng cậu con riêng của vợ vẽ bản đồ một hòn đảo tưởng tượng, rồi ông nghĩ ra câu chuyện cho nó. Hình ảnh bản đồ kho báu có dấu X nổi tiếng nhờ cuốn sách này.",
          en: "\"Treasure Island\" began on a rainy holiday in Scotland. The writer Robert Louis Stevenson and his stepson drew a map of an imaginary island, and then he invented a story for it. The idea of a treasure map marked with an X became famous because of this book."
        }
      },
      4: {
        title: { vi: "Tin nhắn đầu tiên: \"LO\"", en: "The First Message: \"LO\"" },
        text: {
          vi: "Năm 1969, các nhà khoa học thử gửi tin nhắn đầu tiên giữa hai máy tính ở xa nhau trên mạng lưới tiền thân của internet. Họ định gõ \"LOGIN\", nhưng hệ thống bị sập chỉ sau hai chữ cái. Thế là tin nhắn đầu tiên chỉ là \"LO\".",
          en: "In 1969, scientists tried to send the first message between two distant computers on the network that later grew into the internet. They wanted to type \"LOGIN\", but the system crashed after only two letters. So the first message was just \"LO\"."
        }
      },
      5: {
        title: { vi: "Siêu anh hùng mặc áo choàng", en: "The Hero in a Cape" },
        text: {
          vi: "Superman xuất hiện lần đầu trong một cuốn truyện tranh Mỹ năm 1938 và nhanh chóng nổi tiếng. Từ đó, cả một thế giới siêu anh hùng ra đời. Nhưng từ \"hero\" thì lâu đời hơn nhiều: nó đến từ tiếng Hy Lạp cổ, nơi các anh hùng xuất hiện trong thần thoại.",
          en: "Superman first appeared in an American comic book in 1938 and quickly became famous. After that, a whole world of superheroes was born. But the word \"hero\" is much older: it comes from ancient Greek, where heroes appeared in myths."
        }
      },
      6: {
        title: { vi: "Frankenstein không phải quái vật", en: "Frankenstein Is Not the Monster" },
        text: {
          vi: "Nhiều người nghĩ Frankenstein là tên con quái vật, nhưng thật ra đó là tên nhà khoa học đã tạo ra nó. Mary Shelley bắt đầu viết câu chuyện khi mới 18 tuổi, trong một mùa hè mưa bão, khi bà và bạn bè thách nhau viết truyện ma.",
          en: "Many people think Frankenstein is the monster's name, but it is really the name of the scientist who made it. Mary Shelley began writing the story when she was only 18, during a stormy summer when she and her friends challenged each other to write ghost stories."
        }
      },
      7: {
        title: { vi: "Vì sao cao su là \"rubber\"?", en: "Why Is It Called \"Rubber\"?" },
        text: {
          vi: "Cao su làm từ nhựa mủ trắng của cây cao su. Khi chất này đến nước Anh, người ta phát hiện nó có thể tẩy sạch vết bút chì bằng cách chà lên giấy. \"Chà\" trong tiếng Anh là \"rub\", thế là nó được gọi là \"rubber\".",
          en: "Rubber is made from the white sap of the rubber tree. When this material arrived in England, people discovered that it could remove pencil marks if you rubbed it on paper. So they called it a \"rubber\"."
        }
      },
      8: {
        title: { vi: "Lấp lánh chưa chắc là vàng", en: "Not All That Glitters" },
        text: {
          vi: "Câu \"All that glitters is not gold\" (không phải thứ gì lấp lánh cũng là vàng) nổi tiếng nhờ vở \"Người lái buôn thành Venice\" của Shakespeare, trong đó ông viết \"glisters\" thay vì \"glitters\". Cụm từ \"love is blind\" (tình yêu mù quáng) cũng có trong vở kịch này.",
          en: "The saying \"All that glitters is not gold\" is famous because of Shakespeare's play \"The Merchant of Venice\", where he wrote \"glisters\" instead of \"glitters\". The phrase \"love is blind\" appears in this play too."
        }
      },
      9: {
        title: { vi: "Treo lơ lửng trên vách đá", en: "Hanging from a Cliff" },
        text: {
          vi: "Một cái kết bỏ lửng đầy hồi hộp được gọi là \"cliffhanger\", nghĩa là \"người treo trên vách đá\". Ngày xưa nhiều tiểu thuyết được in từng phần trên tạp chí. Trong một truyện của Thomas Hardy, một phần kết thúc khi nhân vật đang bám vào vách đá thật, và độc giả phải chờ kỳ sau!",
          en: "An exciting ending that leaves you waiting is called a \"cliffhanger\". Long ago, many novels were printed in parts in magazines. In one story by Thomas Hardy, a part ended with a character really hanging from a cliff, and readers had to wait for the next part!"
        }
      }
    }
  },

  legends: {
    "7": {
      "Number": {
        name: { vi: "Rồng Băng Lửa", en: "The Frostfire Dragon" },
        emoji: "🐉",
        riddle: {
          vi: "Ta là một số nằm giữa 1 và 20. Ta là bội của 3, là ước của 36, và ta còn là một số chính phương. Ta là số nào?",
          en: "I am a number between 1 and 20. I am a multiple of 3, a factor of 36, and I am also a square number. Which number am I?"
        },
        answer: {
          vi: "Số 9. Trong các số chính phương nhỏ hơn 20 (1, 4, 9, 16), chỉ có 9 là bội của 3, và 36 = 9 × 4.",
          en: "9. Of the square numbers below 20 (1, 4, 9, 16), only 9 is a multiple of 3, and 36 = 9 × 4."
        }
      },
      "Algebra": {
        name: { vi: "Cú Mèo Ẩn Số", en: "The Unknown Owl" },
        emoji: "🦉",
        riddle: {
          vi: "Ta nghĩ ra một số. Ta nhân đôi nó, rồi cộng thêm 6, và được 20. Số ta nghĩ là số nào?",
          en: "I think of a number. I double it, then add 6, and I get 20. What number did I think of?"
        },
        answer: {
          vi: "Số 7. Làm ngược lại: 20 − 6 = 14, rồi 14 ÷ 2 = 7.",
          en: "7. Work backwards: 20 − 6 = 14, then 14 ÷ 2 = 7."
        }
      },
      "Geometry and measure": {
        name: { vi: "Rùa Thần Compa", en: "The Compass Turtle" },
        emoji: "🐢",
        riddle: {
          vi: "Ta là một hình phẳng. Ta không có góc nào, không có cạnh thẳng nào, nhưng ta có vô số trục đối xứng. Ta là hình gì?",
          en: "I am a flat shape. I have no corners and no straight sides, but I have an endless number of lines of symmetry. What shape am I?"
        },
        answer: {
          vi: "Hình tròn. Mọi đường thẳng đi qua tâm đều là một trục đối xứng của nó.",
          en: "A circle. Every straight line through its centre is a line of symmetry."
        }
      },
      "Statistics and probability": {
        name: { vi: "Cáo Xúc Xắc", en: "The Dice Fox" },
        emoji: "🦊",
        riddle: {
          vi: "Túi của ta có 3 viên bi đỏ, 5 viên bi xanh dương và 2 viên bi xanh lá. Bạn nhắm mắt lấy một viên. Màu nào dễ được lấy nhất, và xác suất là bao nhiêu?",
          en: "My bag holds 3 red marbles, 5 blue marbles and 2 green marbles. You close your eyes and take one. Which colour is most likely, and what is its probability?"
        },
        answer: {
          vi: "Màu xanh dương, với xác suất 5/10 = 1/2. Có 10 viên bi tất cả và 5 viên trong đó màu xanh dương.",
          en: "Blue, with probability 5/10 = 1/2. There are 10 marbles in total and 5 of them are blue."
        }
      }
    },

    "8": {
      "Number": {
        name: { vi: "Phượng Hoàng Mật Mã", en: "The Cipher Phoenix" },
        emoji: "🔥",
        riddle: {
          vi: "Ta là số nguyên dương nhỏ nhất chia hết cho cả 2, 3, 4, 5 và 6. Ta cũng là số phút trong một giờ. Ta là số nào?",
          en: "I am the smallest positive whole number that can be divided exactly by 2, 3, 4, 5 and 6. I am also the number of minutes in an hour. Which number am I?"
        },
        answer: {
          vi: "Số 60. Đó là bội chung nhỏ nhất của 2, 3, 4, 5 và 6.",
          en: "60. It is the lowest common multiple of 2, 3, 4, 5 and 6."
        }
      },
      "Algebra": {
        name: { vi: "Nhân Sư Dãy Số", en: "The Sequence Sphinx" },
        emoji: "🦁",
        riddle: {
          vi: "Dãy số của ta bắt đầu là 3, 7, 11, 15, ... và cứ mỗi bước lại tăng thêm 4. Số hạng thứ 10 của ta là số nào?",
          en: "My sequence begins 3, 7, 11, 15, ... and goes up by 4 at every step. What is my 10th term?"
        },
        answer: {
          vi: "Số 39. Số hạng thứ n là 4n − 1, nên số hạng thứ 10 là 4 × 10 − 1 = 39.",
          en: "39. The nth term is 4n − 1, so the 10th term is 4 × 10 − 1 = 39."
        }
      },
      "Geometry and measure": {
        name: { vi: "Kỳ Lân Kiến Trúc", en: "The Architect Unicorn" },
        emoji: "🦄",
        riddle: {
          vi: "Ta là một hình khối có 5 mặt, 6 đỉnh và 9 cạnh. Hai mặt của ta là hình tam giác, ba mặt còn lại là hình chữ nhật. Ta là hình gì?",
          en: "I am a 3D shape with 5 faces, 6 vertices and 9 edges. Two of my faces are triangles and the other three are rectangles. What shape am I?"
        },
        answer: {
          vi: "Hình lăng trụ tam giác. Nó có hai đáy tam giác nối với nhau bằng ba mặt chữ nhật.",
          en: "A triangular prism. It has two triangular ends joined by three rectangular faces."
        }
      },
      "Statistics and probability": {
        name: { vi: "Dơi Tiên Tri", en: "The Oracle Bat" },
        emoji: "🦇",
        riddle: {
          vi: "Bạn gieo một con xúc xắc sáu mặt cân đối. Điều nào dễ xảy ra hơn: ra một số nguyên tố, hay ra một số lớn hơn 4?",
          en: "You roll a fair six-sided dice. Which is more likely: getting a prime number, or getting a number greater than 4?"
        },
        answer: {
          vi: "Ra số nguyên tố. Các số nguyên tố là 2, 3, 5 (xác suất 3/6), còn các số lớn hơn 4 chỉ có 5 và 6 (xác suất 2/6).",
          en: "A prime number. The primes are 2, 3 and 5 (probability 3/6), but the numbers greater than 4 are only 5 and 6 (probability 2/6)."
        }
      }
    },

    "s7": {
      "Biology": {
        name: { vi: "Tắc Kè Lục Lạp", en: "The Chloroplast Chameleon" },
        emoji: "🦎",
        riddle: {
          vi: "Ta sống bên trong tế bào thực vật, nhưng tế bào động vật không có ta. Ta có màu xanh lục và bắt ánh sáng mặt trời để tạo ra thức ăn cho cây. Ta là gì?",
          en: "I live inside plant cells, but animal cells do not have me. I am green, and I catch sunlight to make food for the plant. What am I?"
        },
        answer: {
          vi: "Lục lạp. Nó chứa chất diệp lục màu xanh, nơi diễn ra quá trình quang hợp.",
          en: "A chloroplast. It contains green chlorophyll, and photosynthesis happens there."
        }
      },
      "Chemistry": {
        name: { vi: "Rồng Ba Thể", en: "The Three-State Dragon" },
        emoji: "🐲",
        riddle: {
          vi: "Ta rơi xuống từ những đám mây và chảy ra biển. Ở 0°C ta hóa thành chất rắn, còn ở 100°C ta sôi lên và bay đi thành khí. Ta là chất gì?",
          en: "I fall from the clouds and flow to the sea. At 0°C I turn into a solid, and at 100°C I boil and fly away as a gas. What substance am I?"
        },
        answer: {
          vi: "Nước. Nước đóng băng ở 0°C và sôi ở 100°C, và nó đi vòng quanh Trái Đất trong vòng tuần hoàn nước.",
          en: "Water. It freezes at 0°C and boils at 100°C, and it travels around the Earth in the water cycle."
        }
      },
      "Physics": {
        name: { vi: "Gấu Trọng Lực", en: "The Gravity Bear" },
        emoji: "🐻",
        riddle: {
          vi: "Bạn không nhìn thấy ta, nhưng ta kéo mọi vật rơi xuống đất. Trên Mặt Trăng ta yếu hơn, và chính ta giữ các hành tinh quay quanh Mặt Trời. Ta là lực gì?",
          en: "You cannot see me, but I pull everything down to the ground. I am weaker on the Moon, and I keep the planets moving around the Sun. What force am I?"
        },
        answer: {
          vi: "Trọng lực (lực hấp dẫn). Mọi vật có khối lượng đều hút nhau, và vật có khối lượng càng lớn thì hút càng mạnh.",
          en: "Gravity. All objects with mass pull on each other, and the more mass an object has, the stronger its pull."
        }
      },
      "Earth and space": {
        name: { vi: "Sói Nhật Thực", en: "The Eclipse Wolf" },
        emoji: "🐺",
        riddle: {
          vi: "Ta xảy ra giữa ban ngày, khi Mặt Trăng đi vào giữa Mặt Trời và Trái Đất. Trong vài phút, bầu trời tối sầm lại. Ta là hiện tượng gì?",
          en: "I happen in the middle of the day, when the Moon moves between the Sun and the Earth. For a few minutes, the sky goes dark. What am I?"
        },
        answer: {
          vi: "Nhật thực. Mặt Trăng che ánh sáng Mặt Trời và bóng của nó đổ lên Trái Đất.",
          en: "A solar eclipse. The Moon blocks the Sun's light and its shadow falls on the Earth."
        }
      }
    },

    "s8": {
      "Biology": { name: { vi: "Phượng Hoàng Phế Nang", en: "The Alveoli Phoenix" }, emoji: "🐦",
        riddle: { vi: "Ta là hàng triệu túi khí tí hon ở cuối cây phế quản. Thành của ta chỉ dày một lớp tế bào và được lưới mao mạch ôm chặt, để oxygen đi vào máu và carbon dioxide đi ra. Ta là gì?",
          en: "I am millions of tiny air sacs at the end of the bronchial tree. My walls are one cell thick and wrapped in capillaries, so oxygen goes into the blood and carbon dioxide comes out. What am I?" },
        answer: { vi: "Phế nang. Diện tích bề mặt rất lớn, thành mỏng và nhiều mạch máu giúp trao đổi khí nhanh.",
          en: "The alveoli. A huge surface area, thin walls and a rich blood supply make gas exchange fast." } },
      "Chemistry": { name: { vi: "Kỳ Lân Hòa Tan", en: "The Dissolving Unicorn" }, emoji: "🦄",
        riddle: { vi: "Ta bỏ vào nước thì biến mất, nhưng nước vẫn nặng thêm đúng bằng khối lượng của ta. Ta là chất tan, còn nước là dung môi. Khi cả hai hòa vào nhau thì tạo thành gì?",
          en: "Put me in water and I seem to vanish, yet the water gets heavier by exactly my mass. I am the solute and the water is the solvent. What do we make together?" },
        answer: { vi: "Một dung dịch. Khối lượng được bảo toàn: khối lượng dung dịch = khối lượng chất tan + khối lượng dung môi.",
          en: "A solution. Mass is conserved: mass of solution = mass of solute + mass of solvent." } },
      "Physics": { name: { vi: "Rồng Từ Trường", en: "The Magnetic Field Dragon" }, emoji: "🐉",
        riddle: { vi: "Ta chỉ là một cuộn dây quấn quanh lõi sắt. Không có dòng điện thì ta ngủ yên, nhưng khi dòng điện chạy qua, ta nhấc bổng cả chiếc ô tô cũ. Quấn thêm vòng dây hay tăng dòng điện thì ta càng mạnh. Ta là gì?",
          en: "I am only a coil of wire around an iron core. With no current I sleep, but when current flows I can lift an old car. More turns or more current make me stronger. What am I?" },
        answer: { vi: "Nam châm điện. Có thể bật, tắt và điều chỉnh độ mạnh của nó.",
          en: "An electromagnet. It can be switched on and off, and its strength can be changed." } },
      "Earth and space": { name: { vi: "Rùa Băng Hà", en: "The Ice Age Tortoise" }, emoji: "🐢",
        riddle: { vi: "Ta đã sống qua những thời kỳ băng hà khi băng phủ kín nửa địa cầu. Các nhà khoa học đọc lịch sử khí hậu của ta trong những bọt khí bị nhốt trong lõi băng. Loại khí nào trong các bọt đó cho biết Trái Đất từng nóng hay lạnh?",
          en: "I lived through the ice ages, when ice covered half the world. Scientists read my climate history in air bubbles trapped in ice cores. Which gas in those bubbles tells them whether the Earth was warm or cold?" },
        answer: { vi: "Carbon dioxide. Khi lượng carbon dioxide trong khí quyển cao thì khí hậu thường ấm hơn.",
          en: "Carbon dioxide. When there was more carbon dioxide in the atmosphere, the climate was usually warmer." } }
    },

    "e8": {
      "Fiction": {
        name: { vi: "Mèo Kể Chuyện", en: "The Storyteller Cat" },
        emoji: "🐈",
        riddle: {
          vi: "Ta không phải là tác giả, nhưng ta kể cho bạn toàn bộ câu chuyện. Khi ta nói \"tôi\", bạn nhìn mọi việc qua đôi mắt của ta. Ta là ai?",
          en: "I am not the author, but I tell you the whole story. When I say \"I\", you see everything through my eyes. Who am I?"
        },
        answer: {
          vi: "Người kể chuyện (ở đây là người kể chuyện ngôi thứ nhất). Đó là giọng kể bên trong câu chuyện, khác với tác giả ngoài đời.",
          en: "The narrator (here, a first-person narrator). It is the voice that tells the story from inside it, and it is different from the real author."
        }
      },
      "Non-fiction": {
        name: { vi: "Đại Bàng Sự Thật", en: "The Truth Eagle" },
        emoji: "🦅",
        riddle: {
          vi: "Ta có thể được kiểm tra và chứng minh là đúng. Người anh em của ta thì chỉ là điều ai đó nghĩ hoặc cảm thấy, và hay bắt đầu bằng \"Tôi cho rằng...\". Ta là gì?",
          en: "I can be checked and proved true. My brother is only what someone thinks or feels, and he often starts with \"I think...\". What am I?"
        },
        answer: {
          vi: "Một sự thật (fact). Người anh em của nó là ý kiến (opinion). Người đọc giỏi luôn biết phân biệt hai thứ này.",
          en: "A fact. Its brother is an opinion. Good readers always know how to tell the two apart."
        }
      },
      "Poetry and drama": {
        name: { vi: "Thiên Nga Vần Điệu", en: "The Rhyming Swan" },
        emoji: "🦢",
        riddle: {
          vi: "Ta so sánh hai thứ khác nhau và luôn dùng từ \"like\" hoặc \"as\". Nhờ ta, một chiến binh có thể \"as brave as a lion\". Ta là biện pháp tu từ nào?",
          en: "I compare two different things, and I always use the word \"like\" or \"as\". Thanks to me, a warrior can be \"as brave as a lion\". Which poetic device am I?"
        },
        answer: {
          vi: "Phép so sánh (simile). Nếu so sánh mà không dùng \"like\" hay \"as\" thì đó là ẩn dụ (metaphor).",
          en: "A simile. If you compare without \"like\" or \"as\", it is a metaphor."
        }
      }
    }
  },

  portal: {
    name: { vi: "Cổng Dịch Chuyển", en: "The Portal" },
    desc: {
      vi: "Bước qua cánh cổng phát sáng này, bạn sẽ bay vút lên trời và trở về bản đồ thế giới.",
      en: "Step through this glowing gate and you will fly up into the sky and back to the world map."
    }
  },
  summit: {
    name: { vi: "Đỉnh Cao", en: "The Summit" },
    desc: {
      vi: "Bạn đã chinh phục mọi chương, và giờ cả vùng đất bừng sáng rực rỡ để chào đón nhà vô địch của mình.",
      en: "You have mastered every unit, and now the whole land shines brightly to welcome its champion."
    }
  }
};

if (typeof module !== "undefined") module.exports = MQ.worldLore;
