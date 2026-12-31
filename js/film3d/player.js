// Player of the 3D films: picture, words, play/pause, scenes, seek bar. Used by the game (js/film.js) and tools/film3d/page.html.
import { mountFilm } from "./core.js";
import { filmSound } from "../film-sound/sound.js";

/** root: an empty element. o = { capture, vi, autoplay, words: {play, pause, prev, next, seek, mute, sound},
 *  guess: function(box, go) — asked once when the first scene ends: it fills box; go() plays on; onEnd() when the film is over,
 *  audio: an AudioContext made in the tap that opened the film (none = silent), muted, onMute(muted) }. Returns { dispose, toggle } */
export async function play(root, film, o = {}) {
  const w = Object.assign({ play: "Play", pause: "Pause", prev: "Previous scene", next: "Next scene", seek: "Position", mute: "Turn the sound off", sound: "Turn the sound on" }, o.words);
  root.innerHTML = "<div class='film-stage'><canvas role='img'></canvas><svg class='film-ring' viewBox='0 0 40 40' aria-hidden='true'><circle cx='20' cy='20' r='15.9' fill='none' stroke='#ffffff33' stroke-width='5'/><circle class='arc' cx='20' cy='20' r='15.9' pathLength='100' fill='none' stroke='#ffd43b' stroke-width='5' stroke-dasharray='100'/></svg><div class='film-caps'></div><div class='film-fade'></div><button type='button' class='film-start'>▶</button></div><div class='film-guess' hidden></div>" +
    "<div class='film-bar'><button type='button' data-f='play'>▶</button><button type='button' data-f='prev'>⏮</button><button type='button' data-f='next'>⏭</button><input type='range' min='0' max='1000' value='0'><button type='button' data-f='mute' hidden>🔊</button></div><p class='film-en' lang='en'></p><p class='film-vi' lang='vi'></p><p class='film-credit'></p>";
  const $ = (q) => root.querySelector(q), stage = $(".film-stage"), canvas = $("canvas"), seek = $("input"), btn = (f) => $("[data-f=" + f + "]"), big = $(".film-start");
  canvas.setAttribute("aria-label", film.title.en); seek.setAttribute("aria-label", w.seek); btn("prev").setAttribute("aria-label", w.prev); btn("next").setAttribute("aria-label", w.next); big.setAttribute("aria-label", w.play); $(".film-credit").textContent = film.credit || "";
  const small = !o.capture && matchMedia("(pointer: coarse)").matches, F = await mountFilm(canvas, { caps: $(".film-caps"), fade: $(".film-fade"), ring: $(".film-ring") }, film, { hq: !small });
  let t = 0, on = false, last = 0, raf = 0, dead = false, lost = false, warm = !o.capture, muted = !!o.muted; let snd = o.audio && !o.capture ? filmSound(o.audio, film) : null, sharp = 1, slow = 0; if (snd) { snd.mute(muted, 0, false); btn("mute").hidden = false; }
  const draw = () => { if (lost || warm) return; const k = F.renderAt(t); if (!o.capture) { seek.value = t / F.total * 1000; seek.setAttribute("aria-valuetext", film.scenes[k].name); const vi = o.vi === false ? "" : film.scenes[k].vi || ""; if ($(".film-vi").textContent !== vi) $(".film-vi").textContent = vi; const sc = film.scenes[k], en = (sc.quiz && sc.ans && t >= F.starts[k] + sc.quiz[1] + 0.6 ? sc.ans : sc.en) || ""; if ($(".film-en").textContent !== en) $(".film-en").textContent = en; } };
  const ui = () => { btn("play").textContent = on ? "⏸" : "▶"; btn("play").setAttribute("aria-label", on ? w.pause : w.play); big.hidden = on || t > 0; btn("mute").textContent = muted ? "🔇" : "🔊"; btn("mute").setAttribute("aria-label", muted ? w.sound : w.mute); };
  const fit = () => { const b = stage.getBoundingClientRect(); if (dead || !b.width) return; F.resize(Math.round(b.width), Math.round(b.height), o.capture ? 1 : Math.min(small ? 1.5 : 2, devicePixelRatio) * sharp); draw(); };
  // The film must never stand still while the button says "playing": a fault in the sound turns the sound off, a bad picture is
  // skipped, a slow computer gets a coarser picture and the film keeps its time.
  const heard = (f) => { if (!snd) return; try { f(snd); } catch (e) { console.warn("The film goes on without sound:", e); const s = snd; snd = null; try { s.stop(); } catch (x) { /* already silent */ } } };
  const shown = () => { try { draw(); } catch (e) { console.warn("A picture of the film was skipped:", e); } };
  // the learner's guess: the film waits, the question stands under the picture
  let guess = o.capture || F.starts.length < 2 ? null : o.guess || null, asking = false; const stopAt = guess ? F.starts[1] - 0.9 : 0;      // before the picture fades to the next scene
  const ask = () => {
    const g = guess, box = $(".film-guess"); guess = null; asking = true; t = stopAt; on = false; cancelAnimationFrame(raf); ui(); shown(); heard((s) => s.stop(0.3));
    box.hidden = false; root.classList.add("film-asking");
    g(box, () => { if (dead || !asking) return; asking = false; box.hidden = true; box.textContent = ""; root.classList.remove("film-asking"); if (!on) toggle(); });
  };
  const loop = () => {
    if (!on || dead) return;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    const now = performance.now(), d = (now - last) / 1000; last = now; t += Math.max(0, d > 1 ? 0.1 : d);      // after a real break (tab in the background) go on from the same place
    slow = d > 0.08 && d < 1 ? slow + 1 : 0; if (slow > 12 && sharp > 0.5) { sharp *= 0.7; slow = 0; fit(); }
    if (guess && t >= stopAt && t - d < F.starts[1]) { ask(); return; }
    if (t >= F.total) { t = F.total; on = false; cancelAnimationFrame(raf); ui(); heard((s) => s.stop(0.6)); if (o.onEnd) o.onEnd(); }
    shown(); if (on) heard((s) => s.pump(t));
  };
  const guard = o.capture ? 0 : setInterval(() => { if (on && !document.hidden && performance.now() - last > 200) loop(); }, 100);      // the browser gives no pictures: the clock does
  const toggle = () => { if (warm || asking) return; if (!on && t >= F.total) t = 0; on = !on; last = performance.now(); ui(); heard((s) => (on ? s.start(t) : s.stop())); if (on) raf = requestAnimationFrame(loop); };
  const go = (d) => { let k = 0; while (k < F.starts.length - 1 && t >= F.starts[k + 1]) k++; t = d > 0 ? F.starts[Math.min(F.starts.length - 1, k + 1)] : t - F.starts[k] > 1.5 ? F.starts[k] : F.starts[Math.max(0, k - 1)]; ui(); shown(); if (on) heard((s) => s.start(t)); };
  btn("play").onclick = big.onclick = canvas.onclick = toggle; btn("prev").onclick = () => go(-1); btn("next").onclick = () => go(1); seek.oninput = () => { t = seek.value / 1000 * F.total; ui(); shown(); if (on) heard((s) => s.start(t)); };
  btn("mute").onclick = () => { muted = !muted; heard((s) => s.mute(muted, t, on)); if (o.onMute) o.onMute(muted); ui(); };
  const hide = () => { if (on) heard((s) => (document.hidden ? s.stop() : s.start(t))); }; document.addEventListener("visibilitychange", hide);
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; on = false; if (snd) snd.stop(); if (!dead && o.onLost) o.onLost(); });
  const ro = new ResizeObserver(fit); ro.observe(stage); fit(); ui();
  if (warm) {   // draw every scene once behind a curtain, so that the film does not stop to prepare a new scene while playing
    root.classList.add("film-warm");
    await F.prepare(() => !dead && !lost);
    warm = false; root.classList.remove("film-warm"); if (!dead) draw();
  }
  if (o.autoplay && !dead) toggle();
  if (o.capture) draw();
  return { toggle, renderAt: (x) => { t = x; F.renderAt(x); }, total: F.total, S: F.S, dispose() { dead = true; on = false; clearInterval(guard); if (snd) snd.stop(); document.removeEventListener("visibilitychange", hide); cancelAnimationFrame(raf); ro.disconnect(); F.dispose(); root.textContent = ""; } };
}
