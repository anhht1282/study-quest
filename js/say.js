// 🎙️ "Say it": sentences of a film to repeat. The learner hears the narrator, records themself and hears both. Nothing is
// marked: a machine's mark would often be unfair. The recording stays in memory and is never stored or sent.
// Sentences: js/film-sound/lines.js (tools/film3d/say_lines.py); voice: voice/<film>.m4a.
window.MQ = window.MQ || {};
MQ.say = (function () {
  const BARS = 44;
  const NONE = ["e8-2-3", "e8-2-6", "e8-3-3", "e8-5-6", "e8-8-1", "s8-9-3", "tides"];   // films without a short sentence

  /** loudness of samples[from..to) as n bars 0..1 (the loudest = 1) */
  function bars(samples, from, to, n) {
    const size = Math.max(1, Math.floor((to - from) / n)), out = [];
    for (let i = 0; i < n; i++) {
      let q = 0, k = 0;
      for (let j = from + i * size; j < Math.min(to, from + (i + 1) * size); j += 4) { q += samples[j] * samples[j]; k++; }
      out.push(k ? Math.sqrt(q / k) : 0);
    }
    const top = Math.max.apply(null, out);
    return out.map(function (v) { return top > 0 ? v / top : 0; });
  }
  /** first and last sample of the speech (silence at the ends cut off), or null when there is no voice */
  function speech(samples, rate) {
    const hop = Math.round(rate / 50), loud = [];
    for (let i = 0; i + hop <= samples.length; i += hop) { let q = 0; for (let j = i; j < i + hop; j += 2) q += samples[j] * samples[j]; loud.push(Math.sqrt(q / (hop / 2))); }
    const top = Math.max.apply(null, loud.concat([0]));
    if (top < 0.004) return null;
    const on = loud.map(function (v, i) { return v > top * 0.12 ? i : -1; }).filter(function (i) { return i >= 0; });
    return [Math.max(0, (on[0] - 5) * hop), Math.min(samples.length, (on[on.length - 1] + 8) * hop)];
  }
  const api = { bars: bars, speech: speech, NONE: NONE };
  if (typeof document === "undefined") return api;

  const canRecord = function () { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder); };
  api.button = function (id) {
    if (NONE.indexOf(id) >= 0 || !/^http/.test(location.protocol) || !(window.AudioContext || window.webkitAudioContext)) return null;
    return MQ.ui.h("button.film-big.say-open", { type: "button", onclick: function () { open(id); } }, "🎙️ " + MQ.t("say.open"));
  };

  function open(id) {
    const h = MQ.ui.h, t = MQ.t, from = document.activeElement;
    if (MQ.film) MQ.film.stop();
    const film = document.querySelector("dialog.film-win[open] [data-f=play]");        // a film in the window behind is paused
    if (film && film.textContent !== "▶") film.click();
    const ctx = MQ.film.wake();                                                         // inside the tap, or a phone stays silent
    const body = h("div.say-body", [h("p", t("say.loading"))]), x = h("button.film-x", { type: "button", "aria-label": t("ui.close"), onclick: function () { win.close(); } }, "✕");
    const win = h("dialog.film-win.say-win", [h("div.film-in", [h("div.film-top", [h("h3", "🎙️ " + t("say.title")), x]), body])]);
    let alive = true, src = null, rec = null, stream = null, timer = 0, track = null, L = [], at = 0, mine = null;

    const silence = function () { if (src) { const s = src; src = null; s.onended = null; try { s.stop(); } catch (e) { /* not started */ } } };
    const micOff = function () { clearTimeout(timer); if (stream) stream.getTracks().forEach(function (k) { k.stop(); }); stream = null; };
    const gone = function () { win.close(); };
    win.addEventListener("close", function () {
      alive = false; silence(); if (rec && rec.state !== "inactive") rec.stop(); micOff(); mine = null;
      if (ctx) ctx.suspend(); MQ.film.session("auto"); window.removeEventListener("hashchange", gone); win.remove();
      if (from && from.isConnected) from.focus({ preventScroll: true });
    });
    window.addEventListener("hashchange", gone);
    document.body.appendChild(win); win.showModal();

    /** plays seconds a..b of a buffer; then() when it has ended by itself */
    function sound(buf, a, b, gain, then) {
      silence(); if (ctx.state !== "running") ctx.resume();
      const s = src = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf; g.gain.value = gain; s.connect(g); g.connect(ctx.destination);
      s.onended = function () { if (src === s) { src = null; if (then) then(); } };
      s.start(0, a, b - a);
    }

    function draw(note) {
      const l = L[at], length = l[1] - l[0], pics = h("div.say-pics");
      const wave = function (name, list, sec, cls) {
        return h("div.say-wave" + cls, [h("span", name + " · " + t("say.sec", { n: MQ.i18n.uiLang() === "vi" ? sec.toFixed(1).replace(".", ",") : sec.toFixed(1) })),
          h("div", { "aria-hidden": "true" }, list.map(function (v) { return h("i", { style: "height:" + Math.round(8 + v * 92) + "%" }); }))]);
      };
      const model = function (then) { sound(track, l[0], l[1], 1.6, typeof then === "function" ? then : null); };
      const recording = rec && rec.state === "recording";
      const r = track.sampleRate;
      pics.appendChild(wave(t("say.film"), bars(track.getChannelData(0), Math.floor(l[0] * r), Math.floor(l[1] * r), BARS), length, ""));
      if (mine) pics.appendChild(wave(t("say.mine"), mine.bars, mine.b - mine.a, ".me"));
      body.textContent = "";
      body.appendChild(h("p.say-n", t("say.count", { n: at + 1, of: L.length })));
      body.appendChild(h("p.say-text", { lang: "en" }, l[2]));
      body.appendChild(pics);
      body.appendChild(h("div.say-acts", [
        h("button", { type: "button", "data-say": "model", disabled: recording, onclick: model }, "🔊 " + t("say.model")),
        canRecord() ? h("button" + (recording ? ".on" : ""), { type: "button", "data-say": "rec", onclick: recording ? stopRec : startRec }, recording ? "⏹ " + t("say.stop") : "🎙️ " + t("say.rec")) : null,
        mine ? h("button", { type: "button", "data-say": "both", disabled: recording, onclick: function () { model(function () { timer = setTimeout(function () { if (alive && mine) sound(mine.buf, mine.a, mine.b, mine.gain); }, 350); }); } }, "👂 " + t("say.both")) : null
      ]));
      body.appendChild(h("p.say-note", { role: "status" }, note || (canRecord() ? t("say.how") : t("say.nomic"))));
      body.appendChild(h("button.say-next", { type: "button", "data-say": "next", disabled: recording, onclick: function () {
        silence(); clearTimeout(timer); mine = null;
        if (at + 1 < L.length) { at++; draw(); } else win.close();
      } }, t(at + 1 < L.length ? "say.next" : "say.end")));
      if (canRecord()) body.appendChild(h("p.say-note", "🔒 " + t("say.private")));
    }

    function startRec() {
      silence(); clearTimeout(timer); MQ.film.session("play-and-record");
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } }).then(function (s) {
        if (!alive) { s.getTracks().forEach(function (k) { k.stop(); }); return; }
        stream = s; mine = null;
        const parts = []; rec = new MediaRecorder(s);
        rec.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); };
        rec.onstop = function () { micOff(); MQ.film.session("playback"); if (alive) heard(new Blob(parts, { type: rec.mimeType })); };
        rec.start(); draw();
        const l = L[at]; timer = setTimeout(stopRec, ((l[1] - l[0]) * 2 + 4) * 1000);     // never left running
      }).catch(function (e) {
        console.warn("MathQuest: no microphone", e.name); micOff(); MQ.film.session("playback");
        if (alive) draw(t(e.name === "NotAllowedError" ? "say.denied" : "say.nomic"));
      });
    }
    function stopRec() { if (rec && rec.state === "recording") rec.stop(); }
    function heard(blob) {
      blob.arrayBuffer().then(function (a) { return new Promise(function (ok, no) { ctx.decodeAudioData(a, ok, no); }); }).then(function (buf) {
        if (!alive) return;
        const d = buf.getChannelData(0), v = speech(d, buf.sampleRate);
        if (!v) { draw(t("say.quiet")); return; }
        let top = 0; for (let i = v[0]; i < v[1]; i += 3) top = Math.max(top, Math.abs(d[i]));
        mine = { buf: buf, a: v[0] / buf.sampleRate, b: v[1] / buf.sampleRate, bars: bars(d, v[0], v[1], BARS), gain: Math.min(6, 0.8 / Math.max(0.05, top)) };
        draw();
      }).catch(function (e) { console.warn("MathQuest: recording not readable", e); if (alive) draw(t("say.nomic")); });
    }

    Promise.all([import("./film-sound/lines.js"), import("./film-sound/sound.js")]).then(function (m) {
      L = m[0].LINES[id] || [];
      if (!L.length || !ctx) throw new Error("no sentences");
      return m[1].loadVoice(ctx, id);
    }).then(function (buf) { if (alive) { track = buf; draw(); } })
      .catch(function (e) { console.warn("MathQuest: Say it", e.message); if (alive) { body.textContent = ""; body.appendChild(h("p", t("say.fail"))); } });
  }
  api.open = open;
  return api;
})();
if (typeof module !== "undefined") module.exports = MQ.say;
