// Player of the 3D films: picture, words, play/pause, scenes, seek bar. Used by the game (js/film.js) and tools/film3d/page.html.
import { mountFilm } from "./core.js";

/** root: an empty element. o = { capture, vi, autoplay, words: {play, pause, prev, next, seek} }. Returns { dispose, toggle } */
export async function play(root, film, o = {}) {
  const w = Object.assign({ play: "Play", pause: "Pause", prev: "Previous scene", next: "Next scene", seek: "Position" }, o.words);
  root.innerHTML = "<div class='film-stage'><canvas role='img'></canvas><svg class='film-ring' viewBox='0 0 40 40' aria-hidden='true'><circle cx='20' cy='20' r='15.9' fill='none' stroke='#ffffff33' stroke-width='5'/><circle class='arc' cx='20' cy='20' r='15.9' pathLength='100' fill='none' stroke='#ffd43b' stroke-width='5' stroke-dasharray='100'/></svg><div class='film-caps'></div><div class='film-fade'></div><button type='button' class='film-start'>▶</button></div>" +
    "<div class='film-bar'><button type='button' data-f='play'>▶</button><button type='button' data-f='prev'>⏮</button><button type='button' data-f='next'>⏭</button><input type='range' min='0' max='1000' value='0'></div><p class='film-vi' lang='vi'></p><p class='film-credit'></p>";
  const $ = (q) => root.querySelector(q), stage = $(".film-stage"), canvas = $("canvas"), seek = $("input"), btn = (f) => $("[data-f=" + f + "]"), big = $(".film-start");
  canvas.setAttribute("aria-label", film.title.en); seek.setAttribute("aria-label", w.seek); btn("prev").setAttribute("aria-label", w.prev); btn("next").setAttribute("aria-label", w.next); big.setAttribute("aria-label", w.play); $(".film-credit").textContent = film.credit || "";
  const small = !o.capture && matchMedia("(pointer: coarse)").matches, F = await mountFilm(canvas, { caps: $(".film-caps"), fade: $(".film-fade"), ring: $(".film-ring") }, film, { hq: !small });
  let t = 0, on = false, last = 0, raf = 0, dead = false, lost = false, warm = !o.capture;
  const draw = () => { if (lost || warm) return; const k = F.renderAt(t); if (!o.capture) { seek.value = t / F.total * 1000; seek.setAttribute("aria-valuetext", film.scenes[k].name); const vi = o.vi === false ? "" : film.scenes[k].vi || ""; if ($(".film-vi").textContent !== vi) $(".film-vi").textContent = vi; } };
  const ui = () => { btn("play").textContent = on ? "⏸" : "▶"; btn("play").setAttribute("aria-label", on ? w.pause : w.play); big.hidden = on || t > 0; };
  const fit = () => { const b = stage.getBoundingClientRect(); if (dead || !b.width) return; F.resize(Math.round(b.width), Math.round(b.height), o.capture ? 1 : Math.min(small ? 1.5 : 2, devicePixelRatio)); draw(); };
  const loop = (now) => { if (!on || dead) return; t += Math.min(0.1, (now - last) / 1000); last = now; if (t >= F.total) { t = F.total; on = false; ui(); } draw(); if (on) raf = requestAnimationFrame(loop); };
  const toggle = () => { if (warm) return; if (!on && t >= F.total) t = 0; on = !on; last = performance.now(); ui(); if (on) raf = requestAnimationFrame(loop); };
  const go = (d) => { let k = 0; while (k < F.starts.length - 1 && t >= F.starts[k + 1]) k++; t = d > 0 ? F.starts[Math.min(F.starts.length - 1, k + 1)] : t - F.starts[k] > 1.5 ? F.starts[k] : F.starts[Math.max(0, k - 1)]; ui(); draw(); };
  btn("play").onclick = big.onclick = canvas.onclick = toggle; btn("prev").onclick = () => go(-1); btn("next").onclick = () => go(1); seek.oninput = () => { t = seek.value / 1000 * F.total; ui(); draw(); };
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; on = false; if (!dead && o.onLost) o.onLost(); });
  const ro = new ResizeObserver(fit); ro.observe(stage); fit(); ui();
  if (warm) {   // draw every scene once behind a curtain, so that the film does not stop to prepare a new scene while playing
    root.classList.add("film-warm");
    await F.prepare(() => !dead && !lost);
    warm = false; root.classList.remove("film-warm"); if (!dead) draw();
  }
  if (o.autoplay && !dead) toggle();
  if (o.capture) draw();
  return { toggle, renderAt: (x) => { t = x; F.renderAt(x); }, total: F.total, S: F.S, dispose() { dead = true; on = false; cancelAnimationFrame(raf); ro.disconnect(); F.dispose(); root.textContent = ""; } };
}
