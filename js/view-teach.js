// 🎓 "Teach a friend": the friend at a lesson's door got one thing wrong. The learner finds the mistake, picks the answer that convinces
// the friend, then explains it in their own words (typed or recorded). Nothing is marked and it does not change the lanterns; the friend
// wears a graduation cap afterwards. A recording stays in memory and is never stored or sent. Data: data/village.js (teach).
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, STEPS = ["says", "why", "tell", "end"], LONGEST = 90;      // seconds of a recording
  const two = function (p) { return I.pick(p[0], p[1]); };

  /** record and listen again: buttons in `box`. Returns { off(): microphone off and recording forgotten, has(): something was recorded } */
  function recorder(box, note) {
    let rec = null, stream = null, timer = 0, url = null, sound = null, dead = false, asking = false;
    const can = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    const on = function () { return !!rec && rec.state === "recording"; };
    const micOff = function () { clearTimeout(timer); if (stream) stream.getTracks().forEach(function (k) { k.stop(); }); stream = null; MQ.film.session("playback"); };
    const quiet = function () { if (sound) sound.pause(); };
    const forget = function () { quiet(); sound = null; if (url) URL.revokeObjectURL(url); url = null; };
    const stop = function () { if (on()) rec.stop(); };
    function start() {
      if (asking) return;
      asking = true; quiet(); note(""); MQ.film.session("play-and-record");
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
        asking = false;
        if (dead) { s.getTracks().forEach(function (k) { k.stop(); }); MQ.film.session("auto"); return; }
        const parts = [], r = rec = new MediaRecorder(s); stream = s; forget();
        r.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); };
        r.onstop = function () { micOff(); if (dead) return; if (parts.length) { url = URL.createObjectURL(new Blob(parts, { type: r.mimeType })); sound = new Audio(url); } draw(); };
        r.start(); timer = setTimeout(stop, LONGEST * 1000); draw();
      }).catch(function (e) {
        asking = false; console.warn("MathQuest: no microphone", e.name); micOff();
        if (!dead) note(t(e.name === "NotAllowedError" ? "say.denied" : "say.nomic"));
      });
    }
    function draw() {
      box.textContent = "";
      if (!can) return;
      box.appendChild(h("button.teach-rec" + (on() ? ".on" : ""), { type: "button", "data-act": "rec", onclick: on() ? stop : start }, on() ? "⏹ " + t("teach.rec.stop") : "🎙️ " + t(url ? "teach.rec.again" : "teach.rec")));
      if (url && !on()) box.appendChild(h("button.teach-rec", { type: "button", "data-act": "hear", onclick: function () { sound.currentTime = 0; sound.play().catch(function (e) { console.warn("MathQuest: recording", e.name); note(t("say.nomic")); }); } }, "🔊 " + t("teach.rec.play")));
      box.appendChild(h("p.lamp-note", "🔒 " + t("say.private")));
    }
    draw();
    return { has: function () { return !!url || on(); }, off: function () { dead = true; stop(); micOff(); forget(); MQ.film.session("auto"); } };
  }

  MQ.ui.route("teach", function (p) {
    const u = MQ.unit(p.id), sec = u && u.sections.find(function (x) { return x.id === p.sec; }), all = sec && MQ.lamp.data(sec.id), data = all && all.teach;
    if (!data) { setTimeout(function () { MQ.ui.go("map"); }, 0); return h("div"); }
    const who = MQ.lamp.friend(u, sec), name = t("teach.who." + who.animal);
    const head = h("header.ss-head"), stage = h("div.ss-stage"), root = h("section.session.lamp.teach", [head, stage]);
    let step = 0, mic = null, words = "", told = false;
    const button = function (label, fn) { return h("button.hp-go", { type: "button", onclick: fn }, label); };
    const leave = function () { if (mic) { mic.off(); mic = null; } };
    const village = function (done) { leave(); MQ.ui.go("unit", done === true ? { id: u.id, taught: sec.id } : { id: u.id, at: sec.id }); };
    const next = function () { leave(); step++; draw(); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", function gone() { if (!root.isConnected) { leave(); window.removeEventListener("hashchange", gone); } });

    /** the friend and what it says; say(mood, text pair) changes both */
    function friend(mood, kids) {
      const face = h("div.teach-face", { "aria-hidden": "true" }), bubble = h("div.teach-bubble", { "aria-live": "polite" }, [h("p.lamp-kicker", name)].concat(kids));
      const el = h("div.teach-friend", [face, bubble]), look = function (m) { face.innerHTML = MQ.avatar.svg(who, m); };
      look(mood);
      el.say = function (m, pair) { look(m); bubble.textContent = ""; bubble.appendChild(h("p.lamp-kicker", name)); bubble.appendChild(MQ.ui.bi("p.lamp-q", pair)); };
      return el;
    }

    const VIEW = {
      says: function () {
        const note = h("p.teach-note", { role: "status" }), foot = h("div.ss-foot");
        const list = h("div.teach-says", data.says.map(function (s) {
          return h("button.teach-part", { type: "button", onclick: function (e) {
            const b = e.currentTarget;
            if (!s.bad) { b.classList.add("fine"); b.disabled = true; note.textContent = t("teach.says.fine"); return; }
            list.querySelectorAll("button").forEach(function (x) { x.disabled = true; if (x !== b) x.classList.add("fine"); });
            b.classList.add("bad"); note.textContent = "🎯 " + t("teach.says.yes");
            foot.appendChild(button(t("teach.next"), next)); foot.scrollIntoView({ block: "nearest", behavior: "smooth" });
          } }, [MQ.ui.bi("span", two(s.t))]);
        }));
        return h("div", [h("h1", t("teach.step.says")), h("p.ss-lead", t("teach.says", { who: name })), friend("calm", [list]), note, foot]);
      },
      why: function () {
        const f = friend("think", [MQ.ui.bi("p.lamp-q", two(data.why.q))]), foot = h("div.ss-foot");
        const list = h("div.choices", data.why.choices.map(function (c) {
          return h("button.choice", { type: "button", onclick: function (e) {
            const b = e.currentTarget; b.disabled = true;
            if (c.ok) {
              list.querySelectorAll("button").forEach(function (x) { x.disabled = true; }); b.classList.add("teach-ok");
              f.say("happy", { main: t("teach.why.yes") }); foot.appendChild(button(t("teach.next"), next));
            } else { b.classList.add("teach-no"); f.say("think", two(c.no)); }
            f.scrollIntoView({ block: "nearest", behavior: "smooth" });
          } }, [MQ.ui.bi("span", two(c.t))]);
        }));
        return h("div", [h("h1", t("teach.step.why")), h("p.ss-lead", t("teach.why", { who: name })), f, list, foot]);
      },
      tell: function () {
        const d = data.tell, note = h("p.teach-note", { role: "status" }), recs = h("div.teach-recs");
        const text = h("textarea.lamp-text", { rows: 4, lang: "en", placeholder: t("teach.tell.type"), "aria-label": t("teach.tell.type") });
        let asked = false; told = false;
        mic = recorder(recs, function (s) { note.textContent = s; });
        return h("div", [
          h("h1", t("teach.step.tell")), h("p.ss-lead", t("teach.tell")), friend("calm", [MQ.ui.bi("p.lamp-q", two(d.q))]),
          h("p.teach-start", [t("teach.tell.start") + " ", h("i", { lang: "en" }, d.start)]), text, recs, note,
          h("div.ss-foot", [button(t("teach.tell.done"), function () {
            const C = MQ.coins; told = mic.has() || (C.count(text.value) >= 8 && !C.junk(text.value));        // real teaching: the friend is taught and the parents get to see it
            if (!told && !asked) { asked = true; note.textContent = t("teach.tell.empty"); return; }
            words = text.value.trim();
            if (told) { MQ.state.update(function (s) { s.village.taught[sec.id] = MQ.lamp.today(); C.send(s, "teach:" + sec.id, { text: words, voice: mic.has(), max: window.GAME_COINS.rates.teach }, Date.now()); }); who.acc = "gradcap"; }
            next();
          })])
        ]);
      },
      end: function () {
        const d = data.tell, got = MQ.memory.found(words, d.parts), n = got.filter(Boolean).length;
        return h("div", [
          h("h1", t("teach.end", { who: name })),
          h("p.ss-lead", t("teach.end.back")), friend("wow", [MQ.ui.bi("p.lamp-q", two(d.model))]),
          h("div.lamp-model", [
            h("p", h("b", words ? t("teach.end.got", { n: n, of: got.length }) : t("teach.end.parts"))),
            h("div.lamp-parts", d.parts.map(function (x, i) { return h("span" + (got[i] ? ".on" : ""), (got[i] ? "✔ " : "") + x[0]); })),
            words ? h("p.teach-mine", "“" + words + "”") : null,
            h("p.lamp-note", t("teach.end.why")), h("p", h("b", told ? "📬 " + t("coin.sent") : t("teach.end.skip")))
          ]),
          h("div.ss-foot", [button("🎓 " + t("teach.end.see"), function () { village(told); })])
        ]);
      }
    };
    function draw() {
      head.textContent = ""; stage.textContent = "";
      head.appendChild(h("button.ss-x", { type: "button", "aria-label": t("ss.leave"), onclick: village }, "✕"));
      head.appendChild(h("div.ss-where", [
        h("div.ss-bar", { "aria-hidden": "true" }, STEPS.map(function (s, i) { return h("i" + (i === step ? ".cur" : ""), [h("b", { style: "width:" + (i < step || s === "end" && i === step ? 100 : 0) + "%" })]); })),
        h("p", t("ss.step", { n: step + 1, of: STEPS.length }) + " · " + t("teach.step." + STEPS[step]))
      ]));
      stage.appendChild(VIEW[STEPS[step]]());
    }
    draw();
    return root;
  });
})();
