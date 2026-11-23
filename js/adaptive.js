// Adaptive difficulty with momentum. A run opens with an easy warm-up (a quick first win), then jumps to the
// learner's own level and keeps them near ~70-80% success: up after confident answers, down after struggles.
// On a first-try streak it can offer an opt-in harder "challenge" question, and a good run can be followed by a
// "climb" run that starts higher — the stretch that makes practice exciting rather than a chore.
window.MQ = window.MQ || {};

MQ.adaptive = (function () {
  const RUN_LENGTH = 6;
  const WARM_LEVEL = 1.2;     // the first question of a run is an easy one
  const OFFER_GAP = 3;        // questions between two challenge offers
  const HARDER = 0.2;         // "harder" = difficulty above the current level by more than this

  /** opts.climb: the learner asked for harder work — no warm-up. */
  function createRun(unit, questions, startLevel, opts) {
    const target = startLevel || 1.4;
    const warm = !(opts && opts.climb);
    return {
      unit: unit,
      pool: questions.slice(),
      done: [],
      target: target,
      warm: warm,
      level: warm ? Math.min(target, WARM_LEVEL) : target,
      streakOk: 0,
      streakBad: 0,
      lastOffer: -OFFER_GAP,
      length: Math.min(RUN_LENGTH, questions.length)
    };
  }

  // Start level from what the learner already showed in this pool.
  function startLevelFor(unit, questions) {
    const solved = questions.filter(function (q) {
      const a = MQ.state.answerOf(unit.id, q.id);
      return a && a.correct;
    });
    if (!solved.length) return 1.3;
    const avg = solved.reduce(function (s, q) { return s + q.diff; }, 0) / solved.length;
    return Math.min(3, avg + 0.3);
  }

  const solvedFirst = function (run, q) {
    const a = MQ.state.answerOf(run.unit.id, q.id);
    return a && a.correct ? (a.firstTry ? 3 : 1.2) : 0;
  };
  const left = function (run) { return run.pool.filter(function (q) { return run.done.indexOf(q.id) === -1; }); };

  function next(run) {
    if (run.done.length >= run.length) return null;
    const rest = left(run);
    if (!rest.length) return null;
    const score = function (q) { return Math.abs(q.diff - run.level) + solvedFirst(run, q) + Math.random() * 0.3; };
    rest.sort(function (a, b) { return score(a) - score(b); });
    return rest[0];
  }

  function band(level) { return level < 1.7 ? 1 : level < 2.4 ? 2 : 3; }

  /** ok: answered correctly; hints: hints used; tries: attempts. @returns {{up: boolean}} up = moved to a higher band */
  function report(run, q, ok, hints, tries) {
    const before = band(run.level);
    run.done.push(q.id);
    if (ok && hints === 0 && tries === 1) {
      run.streakOk += 1; run.streakBad = 0;
      run.level = Math.min(3, run.level + (run.streakOk >= 2 ? 0.6 : 0.35));
      if (run.warm) run.level = Math.max(run.level, run.target);   // warmed up: straight to their own level
    } else if (ok) {
      run.streakOk = 0; run.streakBad = 0;
      run.level = Math.max(1, run.level - 0.1);
    } else {
      run.streakBad += 1; run.streakOk = 0;
      run.level = Math.max(1, run.level - (run.streakBad >= 2 ? 0.8 : 0.45));
    }
    run.warm = false;
    return { up: band(run.level) > before };
  }

  const harderLeft = function (run) {
    return left(run).filter(function (q) { return q.diff > run.level + HARDER || (q.diff === 3 && run.level < 3); });
  };

  /** True when a harder, opt-in question is worth offering now: on a 2+ first-try streak, questions left in the
   *  run, not offered in the last few questions, and something harder than the current level is left. */
  function offerChallenge(run) {
    return run.streakOk >= 2 && run.done.length < run.length && run.done.length - run.lastOffer >= OFFER_GAP &&
      harderLeft(run).length > 0;
  }
  function markOffered(run) { run.lastOffer = run.done.length; }

  /** The hardest question left, unsolved ones first. */
  function nextChallenge(run) {
    const rest = left(run);
    if (!rest.length) return null;
    const score = function (q) { return solvedFirst(run, q) * 2 - q.diff + Math.random() * 0.3; };
    rest.sort(function (a, b) { return score(a) - score(b); });
    return rest[0];
  }

  /** A climb run is worth offering when unsolved questions above this level are left in the pool. */
  function hasHarder(unit, questions, level) {
    return questions.some(function (q) {
      const a = MQ.state.answerOf(unit.id, q.id);
      return q.diff > level + HARDER && !(a && a.correct);
    });
  }

  function levelLabel(level) {
    const b = band(level);
    return b === 1 ? { key: "level.1", cls: "lv1" } : b === 2 ? { key: "level.2", cls: "lv2" } : { key: "level.3", cls: "lv3" };
  }

  return {
    createRun: createRun, startLevelFor: startLevelFor, next: next, report: report, levelLabel: levelLabel,
    offerChallenge: offerChallenge, markOffered: markOffered, nextChallenge: nextChallenge, hasHarder: hasHarder
  };
})();

if (typeof module !== "undefined") module.exports = MQ.adaptive;
