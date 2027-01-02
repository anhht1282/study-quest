// 🪙 Coins: what each kind of work pays, and the presents they can be exchanged for. Change the numbers here only (rules: js/coins.js).
// A rate change counts for work paid from then on; coins already paid stay. Creating and connecting pay most on purpose;
// plain right answers pay nothing (they have XP and stars). Marked (P): the most it can pay, the parents' stars decide how much.
window.GAME_COINS = {
  rates: {
    quest: 2,        // creative quests (🚀): per 💡 point, up to about 40 for one quest
    link: 8,         // (P) connecting lessons in one explanation: per lesson connected
    linkAll: 10,     // … every lesson of the unit connected
    linkChain: 10,   // … the ideas joined with because / so / therefore …
    linkOwn: 20,     // … about a big question the learner made up
    write: 50,       // (P) English: a piece of writing of one's own for a lesson (data/write.js)
    project: 40,     // (P) the project of a unit
    boss: 20,        // the end-of-unit challenge, 80 % or more
    teach: 10,       // (P) a village friend taught
    own: 5,          // (P) a question of one's own, with an explanation (the first 10 of a book)
    long: 5,         // a lesson remembered for a long time
    lit: 2           // a house lit in the village
  },
  gifts: []          // later: { id: "…", icon: "🎁", name: ["English", "Tiếng Việt"], price: 100 }
};
if (typeof module !== "undefined") module.exports = window.GAME_COINS;
