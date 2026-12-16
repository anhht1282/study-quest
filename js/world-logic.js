// 🗺️ World map logic (no DOM, no three.js): turns study progress into what the 3D map shows.
// Everything here is a deterministic function of progress or of the date: nothing is random, and nothing
// gives XP. Spec: docs/superpowers/specs/2026-12-09-world-map-3d-design.md · Guide: WORLD_GUIDE.md
window.MQ = window.MQ || {};

MQ.world = (function () {
  const KINDS = ["icefire", "forest", "market", "cave", "lighthouse", "castle", "valley", "workshop", "city", "site",
    "pyramid", "observatory", "volcano", "swamp", "maze", "hall", "harbor", "island", "hill"];

  // Realm keywords (Vietnamese without accents, lower case) -> landmark kind. Whole words only (padded with spaces). First match wins.
  const WORDS = [
    [" bang lua ", "icefire"], [" hai dang ", "lighthouse"], [" kim tu thap ", "pyramid"], [" thien van ", "observatory"],
    [" dam lay ", "swamp"], [" me cung ", "maze"], [" nga re ", "maze"], [" lau dai ", "castle"], [" vuong quoc ", "castle"],
    [" cong truong ", "site"], [" thu vien ", "hall"], [" sanh ", "hall"], [" gian ", "hall"], [" ham ", "hall"],
    [" ben ", "harbor"], [" hai do ", "harbor"], [" thanh pho ", "city"], [" lang ", "city"], [" xuong ", "workshop"],
    [" phong thi nghiem ", "workshop"], [" cho ", "market"], [" hang ", "cave"], [" rung ", "forest"],
    [" quan dao ", "island"], [" hon dao ", "island"], [" dao ", "island"], [" hem nui ", "valley"], [" thung lung ", "valley"]
  ];
  const EMOJI = { "🌋": "volcano", "🧊": "icefire", "🔬": "workshop", "🪐": "observatory" };

  function plain(s) {
    return (" " + String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase() + " ");
  }

  /** landmark kind of a unit, from its emoji and realm name; "hill" when nothing matches */
  function kindOf(unit) {
    const u = unit || {};
    if (u.emoji === "🌋") return "volcano";
    const realm = plain(u.realm), place = plain(String(u.realm || "").split("–").slice(1).join(" "));
    const find = function (s) { return WORDS.find(function (w) { return s.indexOf(w[0]) !== -1; }); };
    const hit = (place.trim() && find(place)) || find(realm);    // the unit's own place first, then the land's name
    if (hit) return hit[1];
    return EMOJI[u.emoji] || "hill";
  }

  /** n points along a spiral path inside the unit circle, evenly spaced along the path; the centre stays free */
  function layout(n) {
    if (n <= 0) return [];
    const turns = n > 10 ? 1.5 : 1, r0 = 0.92, r1 = 0.46, start = -2.2;
    const at = function (s) {
      const a = start + s * turns * Math.PI * 2, r = r0 + (r1 - r0) * s;
      return { x: Math.cos(a) * r, z: Math.sin(a) * r };
    };
    const STEPS = 600, len = [0];
    let prev = at(0);
    for (let i = 1; i <= STEPS; i++) {
      const p = at(i / STEPS);
      len.push(len[i - 1] + Math.hypot(p.x - prev.x, p.z - prev.z));
      prev = p;
    }
    const out = [];
    let j = 0;
    for (let i = 0; i < n; i++) {
      const want = n === 1 ? 0 : len[STEPS] * i / (n - 1);
      while (j < STEPS && len[j] < want) j++;
      const p = at(j / STEPS);
      out.push({ x: Math.round(p.x * 1000) / 1000, z: Math.round(p.z * 1000) / 1000 });
    }
    return out;
  }

  /** how alive a unit's landmark is: 0 fog · 1 clear · 2 lit · 3 flags and creatures · 4 its own show */
  function level(info) {
    if (!info || !info.started) return 0;
    if (info.progress >= 0.95) return 4;
    if (info.avgStars >= 2) return 3;
    if (info.avgStars >= 1) return 2;
    return 1;
  }

  /** progress facts of one unit; S is MQ.state */
  function unitInfo(unit, S) {
    const stars = unit.sections.map(function (s) { return S.starsFor(S.sectionMastery(unit, s)); });
    const progress = S.unitProgress(unit);
    const hasBoss = !!(unit.challenge && unit.challenge.questions && unit.challenge.questions.length);
    const answers = (S.get().answers) || {};
    const prefix = "u" + unit.id + ":";
    const started = progress > 0 || Object.keys(answers).some(function (k) {
      return k.indexOf(prefix) === 0 && answers[k] && answers[k].correct;
    });
    return {
      progress: progress,
      avgStars: stars.length ? stars.reduce(function (a, b) { return a + b; }, 0) / stars.length : 0,
      stars: stars.reduce(function (a, b) { return a + b; }, 0),
      maxStars: stars.length * 3,
      started: started,
      hasBoss: hasBoss,
      bossDone: hasBoss && S.challengeMastery(unit) >= 0.6
    };
  }

  /**
   * every secret of a land and whether its condition is met.
   * infos: { "u3": unitInfo }; strandKeyOf(unit) -> strand key (e.g. "Number")
   */
  function secrets(units, infos, strandKeyOf) {
    const lv = function (u) { return level(infos["u" + u.id]); };
    const out = units.map(function (u) {
      const i = infos["u" + u.id] || {};
      return { id: "chest:u" + u.id, type: "chest", unit: u.id, ready: i.hasBoss ? !!i.bossDone : i.progress >= 0.95 };
    });
    const strands = [];
    units.forEach(function (u) { const k = strandKeyOf(u); if (strands.indexOf(k) === -1) strands.push(k); });
    strands.forEach(function (k) {
      const mine = units.filter(function (u) { return strandKeyOf(u) === k; });
      out.push({ id: "legend:" + k, type: "legend", strand: k, ready: mine.every(function (u) { return lv(u) >= 2; }) });
    });
    const lit = units.filter(function (u) { return lv(u) >= 2; }).length;
    out.push({ id: "portal", type: "portal", ready: units.length > 0 && lit * 2 >= units.length });
    out.push({ id: "summit", type: "summit", ready: units.length > 0 && units.every(function (u) { return lv(u) === 4; }) });
    return out;
  }

  const MAX_EVENTS = 3;
  /**
   * what changed since the learner last looked at the map.
   * levels: { "u3": 2 }; world: state.world. Returns at most 3 events to play, plus seen/shown with
   * EVERYTHING current marked, so a long-time learner is not shown dozens of scenes the first time.
   */
  function pending(levels, secretList, world) {
    const w = world || {};
    const seen0 = w.seen || {}, shown0 = w.shown || {};
    const events = [];
    const seen = {}, shown = {};
    Object.keys(shown0).forEach(function (k) { shown[k] = 1; });
    (secretList || []).forEach(function (s) {
      if (!s.ready) return;
      if (!shown0[s.id]) events.push({ type: "secret", id: s.id, unit: s.unit, strand: s.strand, rank: 10 });
      shown[s.id] = 1;
    });
    Object.keys(levels).forEach(function (k) {
      const now = levels[k], was = seen0[k] || 0;
      if (now > was) events.push({ type: was === 0 ? "fog" : "level", unit: Number(k.slice(1)), to: now, rank: now });
      seen[k] = Math.max(now, was);
    });
    events.sort(function (a, b) { return b.rank - a.rank; });
    return {
      events: events.slice(0, MAX_EVENTS).map(function (e) { const c = Object.assign({}, e); delete c.rank; return c; }),
      seen: seen, shown: shown
    };
  }

  const WEATHER = ["clear", "meteors", "clear", "aurora", "petals", "clear"];
  const VISITOR = ["birds", "none", "whale", "balloons", "birds", "none", "whale"];
  /** the look of the sky for a date: time of day from the clock; weather and visitor from the day (cosmetic only) */
  function ambience(date) {
    const d = date || new Date();
    const hr = d.getHours();
    const time = hr >= 5 && hr < 8 ? "dawn" : hr >= 8 && hr < 17 ? "day" : hr >= 17 && hr < 19 ? "dusk" : "night";
    const day = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    return { time: time, weather: WEATHER[day % WEATHER.length], visitor: VISITOR[day % VISITOR.length], day: day };
  }

  const MODE_KEY = "mathquest.mapMode";
  function mode() {
    try { return localStorage.getItem(MODE_KEY) === "list" ? "list" : "3d"; } catch (e) { return "3d"; }
  }
  /** what the learner chose with the switch, or null when they never did */
  function chosen() {
    try { const m = localStorage.getItem(MODE_KEY); return m === "list" || m === "3d" ? m : null; } catch (e) { return null; }
  }
  function setMode(m) {
    try { localStorage.setItem(MODE_KEY, m === "list" ? "list" : "3d"); } catch (e) { /* storage unavailable: keep default */ }
  }

  return {
    KINDS: KINDS, kindOf: kindOf, layout: layout, level: level, unitInfo: unitInfo, secrets: secrets,
    pending: pending, ambience: ambience, mode: mode, chosen: chosen, setMode: setMode, MAX_EVENTS: MAX_EVENTS
  };
})();

if (typeof module !== "undefined") module.exports = MQ.world;
