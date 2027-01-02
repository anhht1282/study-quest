// 👪 For parents: look at the work that needs a person (explanations, teaching, writing, projects, own questions), give 0 to 3 stars and a
// line for the learner; and see how many coins each week brought, to choose fair prices. A four-digit code opens the page; it is a small
// lock on a shared phone, not real protection: a reset is allowed but its date stays visible. Nothing leaves the phone. Rules: js/coins.js.
(function () {
  const h = MQ.ui.h, t = MQ.t, I = MQ.i18n, C = MQ.coins, G = window.GAME_COINS, KEY = "mathquest.parent", PASS = "mathquest.parentPass", TRIES = 5, WAIT = 60000;
  const two = function (p) { return I.pick(p[0], p[1]); };
  const day = function (at) { return new Date(at).toLocaleDateString(I.uiLang() === "en" ? "en-GB" : "vi-VN"); };
  const hash = function (s) { let n = 7; for (let i = 0; i < s.length; i++) n = (n * 131 + s.charCodeAt(i)) >>> 0; return n.toString(36); };
  const read = function () { try { const o = JSON.parse(localStorage.getItem(KEY) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; } };
  const write = function (o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { console.warn("MathQuest: cannot save the code", e); return false; } };
  /** saved progress of any book, as plain data */
  function book(b) {
    if (b === MQ.book) return MQ.state.get();
    try { const d = JSON.parse(localStorage.getItem("mathquest" + b + ".v1") || "null") || {}; return Object.assign({}, d, { coins: C.clean(d.coins), sent: C.cleanSent(d.sent) }); } catch (e) { return { coins: C.blank(), sent: {} }; }
  }
  const waitingIn = function (b) { try { return C.waiting(book(b), G.rates); } catch (e) { console.warn("MathQuest: waiting list", e); return []; } };
  const count = function () { return Object.keys(MQ.BOOKS).reduce(function (n, b) { return n + waitingIn(b).length; }, 0); };

  /** what a piece of work is about: [English, Vietnamese] of its task */
  function about(id) {
    const kind = id.split(":")[0], rest = id.slice(kind.length + 1), lesson = function (s) { const u = MQ.unit(Number(s.split(".")[0])), sec = u && u.sections.find(function (x) { return x.id === s; }); return sec ? [s + " " + sec.title, s + " " + (sec.titleVi || sec.title)] : [s, s]; };
    if (kind === "link") { const p = rest.split("/"), D = (window.GAME_LINK || {})[MQ.book + "/" + p[0]], k = D && D.tasks.find(function (x) { return x.id === p[1]; }); return k ? k.q : [rest, rest]; }
    if (kind === "write") { const w = ((window.GAME_WRITE || {})[MQ.book] || {})[rest]; return w ? [w[1], w[2]] : lesson(rest); }
    if (kind === "teach") return lesson(rest);
    if (kind === "project") { const u = MQ.unit(Number(rest.slice(1))), p = u && u.project; return p ? [p.title, p.titleVi || p.title] : [rest, rest]; }
    return null;                                               // own questions carry their own text
  }

  function lock(done) {
    const me = read(), fresh = !me.pin, note = h("p.lamp-note", { role: "status" });
    const box = h("input.pin", { type: "password", inputMode: "numeric", maxLength: 4, autocomplete: "off", "aria-label": t("par.code") });
    function go() {
      const v = box.value.trim(), now = Date.now(), o = read();
      if (!/^\d{4}$/.test(v)) { note.textContent = t("par.code.four"); return; }
      if (fresh) { if (write({ pin: hash(v), reset: o.reset || 0 })) done(); return; }
      if (o.wait > now) { note.textContent = t("par.code.wait"); return; }
      if (hash(v) === o.pin) { write({ pin: o.pin, reset: o.reset || 0 }); done(); return; }
      const bad = (o.bad || 0) + 1; write({ pin: o.pin, reset: o.reset || 0, bad: bad >= TRIES ? 0 : bad, wait: bad >= TRIES ? now + WAIT : 0 });
      box.value = ""; note.textContent = t(bad >= TRIES ? "par.code.wait" : "par.code.no");
    }
    box.addEventListener("keydown", function (e) { if (e.key === "Enter") go(); });
    const forgot = fresh ? null : h("button.btn.ghost", { type: "button", "data-act": "forgot", onclick: function (e) {
      const b = e.currentTarget; if (!b.dataset.sure) { b.dataset.sure = "1"; b.textContent = t("par.forgot.sure"); return; }
      write({ reset: Date.now() }); MQ.ui.go("parent");
    } }, t("par.forgot"));
    return h("div.card.par-lock", [h("h2", "🔒 " + t(fresh ? "par.set" : "par.enter")), h("p", t(fresh ? "par.set.why" : "par.enter.why")), box, h("button.hp-go", { type: "button", "data-act": "unlock", onclick: go }, t("par.open")), note, forgot]);
  }

  /** one piece of work with its stars */
  function work(w, redraw) {
    const a = about(w.id), pay = function (n) { return Math.max(0, Math.round(w.max * C.SHARE[n]) - (MQ.state.get().coins.paid[w.id] || 0)); };
    const line = h("input.link-ask", { type: "text", maxLength: 200, placeholder: t("par.note"), "aria-label": t("par.note") });
    return h("article.card.par-work", { "data-id": w.id }, [
      h("p.lamp-kicker", MQ.purse.icon(w.kind) + " " + t("coin.k." + w.kind) + (w.at ? " · " + day(w.at) : "")),
      a ? MQ.ui.bi("p.par-q", two(a)) : null, w.ask ? h("p.par-q", "“" + w.ask + "”") : null,
      w.text ? h("p.par-text", w.text) : h("p.lamp-note", "🎙️ " + t("par.voice")),
      h("p.par-try", "💬 " + t("par.try." + w.kind)), line,
      h("div.par-stars", [0, 1, 2, 3].map(function (n) {
        return h("button", { type: "button", "data-stars": n, onclick: function () {
          let got = 0; MQ.state.update(function (d) { got = C.rate(d, w, n, line.value, Date.now()); });
          MQ.ui.toast(n ? "⭐".repeat(n) + " · " + t("coin.got", { n: got }) : t("par.again.done"), n ? "gold" : ""); MQ.ui.renderHud(); redraw();
        } }, [h("b", n ? "⭐".repeat(n) : "✏️"), h("span", t("par.star." + n)), h("small", n ? "+" + pay(n) + " 🪙" : "")]);
      }))
    ]);
  }

  function weeks() {
    const now = C.week(Date.now()), all = Object.keys(MQ.BOOKS).map(function (b) { return book(b).coins.weeks || {}; });
    const list = [0, 1, 2, 3].map(function (i) { return all.reduce(function (n, w) { return n + (w[now - i] || 0); }, 0); }), p = C.prices(list.slice(1)), top = Math.max.apply(null, list.concat([1]));
    return h("div.card", [h("h3", "📅 " + t("par.weeks")), h("ul.par-weeks", list.map(function (n, i) { return h("li", [h("span", t("par.week." + i)), h("i", { "aria-hidden": "true" }, h("em", { style: "width:" + Math.round(n / top * 100) + "%" })), h("b", String(n))]); })),
      h("p", p ? "🎁 " + t("par.prices", { a: p.small, b: p.big[0], c: p.big[1] }) : t("par.prices.wait")), h("p.lamp-note", t("par.kind"))]);
  }

  MQ.ui.route("parent", function () {
    const root = h("section.coins.parent");
    let pass = 0; try { pass = Number(sessionStorage.getItem(PASS)) || 0; sessionStorage.removeItem(PASS); } catch (e) { pass = 0; }
    function open() {
      const list = waitingIn(MQ.book), me = read(), others = Object.keys(MQ.BOOKS).filter(function (b) { return b !== MQ.book; }).map(function (b) { return [b, waitingIn(b).length]; }).filter(function (x) { return x[1]; });
      root.textContent = "";
      [h("h1", "👪 " + t("par.title")), h("p.muted", t("par.lead")),
        me.reset ? h("p.par-reset", "⚠️ " + t("par.reset", { d: day(me.reset) })) : null,
        h("h2", t("par.waiting", { n: list.length, b: I.pick(MQ.BOOKS[MQ.book].name.en, MQ.BOOKS[MQ.book].name.vi).main }))]
        .concat(list.length ? list.map(function (w) { return work(w, open); }) : [h("p.muted", t("par.none"))])
        .concat(others.length ? [h("div.card", [h("h3", t("par.others"))].concat(others.map(function (x) {
          return h("button.btn.ghost", { type: "button", "data-book": x[0], onclick: function () { try { sessionStorage.setItem(PASS, String(Date.now())); } catch (e) { console.warn("MathQuest: no session storage", e); } MQ.compass.jump(x[0], "parent"); } }, I.pick(MQ.BOOKS[x[0]].name.en, MQ.BOOKS[x[0]].name.vi).main + " · " + x[1]);
        })))] : [])
        .concat([weeks(), h("button.btn", { type: "button", "data-act": "done", onclick: function () { MQ.ui.go("coins"); } }, "🔒 " + t("par.done"))])
        .forEach(function (x) { if (x) root.appendChild(x); });
    }
    if (read().pin && Date.now() - pass < 30000) open(); else root.appendChild(lock(open));
    return root;
  });
  MQ.parent = { count: count, waiting: waitingIn, about: about };
})();
