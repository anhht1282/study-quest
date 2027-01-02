// 🧩 Connect the lessons: one explanation that needs several lessons of a unit (js/coins.js scores it, js/view-link.js shows it).
// parts: one per lesson { sec, name, words that count (lower case, English and Vietnamese), ask: a question that leads back to the lesson }.
// tasks: { id, icon, q, start (a way to begin), model }; a task with own: true lets the learner make up the question. Trial: Science 8, unit 1.
window.GAME_LINK = {
  "s8/1": {
    parts: [
      { sec: "1.1", name: ["the airways", "đường dẫn khí"], words: ["trachea", "windpipe", "bronchi", "bronchus", "bronchiole", "airway", "larynx", "khí quản", "phế quản", "đường thở", "đường dẫn khí", "thanh quản"], ask: ["Which tubes does the air go through?", "Không khí đi qua những ống nào?"] },
      { sec: "1.2", name: ["gas exchange", "trao đổi khí"], words: ["air sac", "alveoli", "alveolus", "diffus", "gas exchange", "túi khí", "phế nang", "khuếch tán", "trao đổi khí"], ask: ["Where does oxygen get into the blood, and how?", "Oxygen vào máu ở đâu và bằng cách nào?"] },
      { sec: "1.3", name: ["breathing movements", "cử động thở"], words: ["diaphragm", " rib", "intercostal", "chest", "cơ hoành", "xương sườn", "liên sườn", "lồng ngực"], ask: ["What moves in your body to bring air in?", "Bộ phận nào chuyển động để đưa không khí vào?"] },
      { sec: "1.4", name: ["respiration", "hô hấp tế bào"], words: ["respire", "respiration", "respiring", "glucose", "mitochondri", "energy", "hô hấp", "năng lượng", "ti thể"], ask: ["What do the cells do with the oxygen?", "Tế bào dùng oxygen để làm gì?"] },
      { sec: "1.5", name: ["blood", "máu"], words: ["blood", "haemoglobin", "hemoglobin", "plasma", "máu", "hồng cầu", "huyết tương"], ask: ["What carries the oxygen around the body?", "Cái gì chở oxygen đi khắp cơ thể?"] }
    ],
    tasks: [
      {
        id: "run", icon: "🏃",
        q: ["You run up five floors. Why do you breathe faster, and why does your heart race? Tell the whole story, from the air to your leg muscles.", "Em chạy lên năm tầng lầu. Vì sao em thở gấp và tim đập nhanh? Kể trọn câu chuyện, từ không khí đến cơ chân."],
        start: "My leg muscles need more energy, so…",
        model: ["My leg muscles need more energy, so their cells respire faster and use more glucose and oxygen. That is why my diaphragm and ribs move faster and bring in more air. The air goes down the trachea to the air sacs, where oxygen diffuses into the blood. My heart beats faster, so the blood brings oxygen to my legs sooner and takes the carbon dioxide away.", "Cơ chân cần nhiều năng lượng hơn, nên các tế bào hô hấp nhanh hơn và dùng nhiều glucose, oxygen hơn. Vì vậy cơ hoành và xương sườn chuyển động nhanh hơn để đưa thêm không khí vào. Không khí qua khí quản xuống các túi khí, ở đó oxygen khuếch tán vào máu. Tim đập nhanh hơn, nên máu đưa oxygen đến chân sớm hơn và mang carbon dioxide đi."]
      },
      {
        id: "trip", icon: "🫧",
        q: ["You are an oxygen particle. Tell the story of your journey, from the air outside to a muscle cell. Make it fun, but keep the science right.", "Em là một hạt oxygen. Kể chuyến đi của em, từ không khí bên ngoài đến một tế bào cơ. Kể cho vui, nhưng khoa học phải đúng."],
        start: "I was floating in the air when suddenly…",
        model: ["I was floating in the air when suddenly a diaphragm moved down and I was pulled in! I slid down the trachea into an air sac. The wall was so thin that I diffused through it into the blood. A red cell gave me a lift, because its haemoglobin holds on to oxygen. Then I reached a muscle cell, so I could help with respiration and release energy.", "Tớ đang trôi trong không khí thì bỗng một cơ hoành hạ xuống và tớ bị hút vào! Tớ trượt theo khí quản xuống một túi khí. Thành túi mỏng đến mức tớ khuếch tán qua, vào máu. Một hồng cầu cho tớ đi nhờ, vì hemoglobin của nó giữ được oxygen. Rồi tớ đến một tế bào cơ, nên tớ giúp nó hô hấp và giải phóng năng lượng."]
      },
      {
        id: "mine", icon: "💡", own: true,
        q: ["Make up your own big question, one that needs at least two lessons. Then answer it.", "Tự nghĩ ra một câu hỏi lớn, phải dùng ít nhất hai bài học mới trả lời được. Rồi trả lời nó."],
        start: "What would happen if…"
      }
    ]
  }
};
if (typeof module !== "undefined") module.exports = window.GAME_LINK;
