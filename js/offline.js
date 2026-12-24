// Offline play for the published game: registers sw.js (built by tools/build_sw.js) only on an https site,
// never on the local dev server, so editing the game on localhost is never served from an old cache.
window.MQ = window.MQ || {};
MQ.offline = (function () {
  /**
   * @param {{protocol: string, hostname: string}} loc
   * @returns {boolean} true when the page is served over https from a real host
   */
  function shouldRegister(loc) {
    return loc.protocol === "https:" && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(loc.hostname);
  }

  function register() {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator) || !shouldRegister(window.location)) return;
    const sw = navigator.serviceWorker, had = !!sw.controller, say = function (k, d) { return MQ.t ? MQ.t(k) : d; };
    // a new version arrived while the old one is on screen: offer it (never reload by itself, the learner may be typing)
    sw.addEventListener("controllerchange", function () {
      if (!had || document.querySelector(".new-version")) return;
      const bar = document.createElement("div"), b = document.createElement("button");
      bar.className = "new-version"; bar.setAttribute("role", "status"); bar.textContent = "✨ " + say("offline.new", "Đã có bản mới") + " ";
      b.type = "button"; b.className = "btn"; b.textContent = say("offline.go", "Cập nhật ngay"); b.onclick = function () { window.location.reload(); };
      bar.appendChild(b); document.body.appendChild(bar);
    });
    sw.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
      const seen = function () { if (had && reg.installing && MQ.ui && MQ.ui.toast) MQ.ui.toast("⬇ " + say("offline.getting", "Đang tải bản mới…")); };
      seen(); reg.addEventListener("updatefound", seen);
      document.addEventListener("visibilitychange", function () { if (!document.hidden) reg.update().catch(function () {}); });
    }).catch(function (err) {
      if (window.console) console.warn("MathQuest: offline cache unavailable", err);
    });
  }

  if (typeof window.addEventListener === "function") window.addEventListener("load", register);
  return { shouldRegister: shouldRegister };
})();

if (typeof module !== "undefined") module.exports = MQ.offline;
