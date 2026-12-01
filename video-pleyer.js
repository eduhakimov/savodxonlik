/* Dars videosi: suzuvchi pleyer (suriladi, o'lchami o'zgaradi, dars yonida yoki to'liq ekran, qismlar ro'yxati,
 * joyini va to'xtagan vaqtini eslab qoladi). (c) 2026 Hakimov B.M. Chaqiruvchi: sayt.js -> KSVP.init({...}). */
(function () {
  "use strict";
  if (window.KSVP) { return; }

  var M = {
    uz: { nom: "Video dars", surish: "Surish uchun ushlab torting", yonida: "Dars yonida", suzuvchi: "Suzuvchi oyna", tolaq: "To‘liq ekran", chiq: "To‘liq ekrandan chiqish", qismlar: "Qismlar", yigish: "Yig‘ish", och: "Videoni ochish", yopish: "Yopish", yt: "YouTube’da ochish", korish: "Shu qismni videoda ko‘rish", olcham: "O‘lchamini o‘zgartirish", qism: "Video qismlari" },
    en: { nom: "Video lesson", surish: "Hold to drag", yonida: "Beside the lesson", suzuvchi: "Floating window", tolaq: "Full screen", chiq: "Exit full screen", qismlar: "Chapters", yigish: "Collapse", och: "Open video", yopish: "Close", yt: "Open on YouTube", korish: "Watch this part in the video", olcham: "Resize", qism: "Video chapters" },
    ru: { nom: "Видеоурок", surish: "Удерживайте, чтобы перетащить", yonida: "Рядом с уроком", suzuvchi: "Плавающее окно", tolaq: "Во весь экран", chiq: "Выйти из полноэкранного режима", qismlar: "Главы", yigish: "Свернуть", och: "Открыть видео", yopish: "Закрыть", yt: "Открыть на YouTube", korish: "Смотреть эту часть в видео", olcham: "Изменить размер", qism: "Главы видео" },
    zh: { nom: "视频课", surish: "按住拖动", yonida: "并排显示", suzuvchi: "浮动窗口", tolaq: "全屏", chiq: "退出全屏", qismlar: "章节", yigish: "收起", och: "打开视频", yopish: "关闭", yt: "在 YouTube 打开", korish: "在视频中查看这一部分", olcham: "调整大小", qism: "视频章节" }
  };
  var IK = {
    yonida: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='3' y='4' width='18' height='16' rx='2'/><path d='M14 4v16'/></svg>",
    suzuvchi: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><rect x='9' y='10' width='12' height='9' rx='1.5'/><path d='M3 5h12M3 9h4'/></svg>",
    tolaq: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'/></svg>",
    chiq: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5'/></svg>",
    qismlar: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01'/></svg>",
    yigish: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M5 12h14'/></svg>",
    yopish: "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M6 6l12 12M18 6 6 18'/></svg>",
    play: "<svg viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><path d='M8 5v14l11-7z'/></svg>"
  };
  var TIL = (function () { var m = decodeURIComponent(location.pathname).match(/\/(en|ru|zh)\//); return m ? m[1] : "uz"; })();
  var T = M[TIL] || M.uz;
  var KALIT = "ks-vp";
  var S = null;          // sozlama (init dan)
  var H = { mode: "float", x: null, y: null, w: 420, dw: 0, t: 0, ch: false, id: "", ochiq: false };
  var R = {};            // DOM
  var iframe = null, tayyor = false, joriyVaqt = 0, saqlaT = 0;

  function ol() { try { var s = JSON.parse(localStorage.getItem(KALIT) || "null"); if (s && typeof s === "object") { for (var k in s) { if (k in H) { H[k] = s[k]; } } } } catch (e) { } }
  function saqla() { try { localStorage.setItem(KALIT, JSON.stringify(H)); } catch (e) { } }
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) { n.className = cls; } if (html != null) { n.innerHTML = html; } return n; }
  function tugma(cls, ik, nom) { var b = el("button", "ksvp-b " + cls, IK[ik]); b.type = "button"; b.title = nom; b.setAttribute("aria-label", nom); return b; }
  function mobil() { return window.innerWidth < 720; }
  function vaqt(s) { s = Math.max(0, Math.floor(s)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), q = s % 60; return (h ? h + ":" + (m < 10 ? "0" : "") : "") + m + ":" + (q < 10 ? "0" : "") + q; }
  function chegara(v, a, b) { return Math.max(a, Math.min(b, v)); }

  var CSS =
    ".ksvp{position:fixed;z-index:2147483001;background:#0d0e10;color:#eee;border:1px solid rgba(255,255,255,.18);border-radius:12px;box-shadow:0 14px 44px rgba(0,0,0,.55);font:13px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;display:flex;flex-direction:column;overflow:hidden;touch-action:none}" +
    ".ksvp [hidden]{display:none!important}" +
    ".ksvp-bar{display:flex;align-items:center;gap:4px;padding:5px 6px 5px 10px;background:#17181b;cursor:grab;user-select:none;-webkit-user-select:none;touch-action:none;min-height:36px}" +
    ".ksvp-bar:active{cursor:grabbing}.ksvp-nom{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:12.5px;opacity:.9}" +
    ".ksvp-b{width:30px;height:30px;flex:none;display:inline-flex;align-items:center;justify-content:center;padding:0;border-radius:8px;border:0;background:transparent;color:#e8e8e6;cursor:pointer}" +
    ".ksvp-b:hover,.ksvp-b:focus-visible{background:rgba(255,255,255,.14)}.ksvp-b svg{width:17px;height:17px}.ksvp-b.on{background:rgba(196,48,43,.55)}" +
    ".ksvp-body{flex:1;min-height:0;display:flex;flex-direction:column;background:#000}" +
    ".ksvp-v{position:relative;flex:none;width:100%;aspect-ratio:16/9;background:#000}.ksvp-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}" +
    ".ksvp.sur .ksvp-v iframe,.ksvp.rz .ksvp-v iframe{pointer-events:none}" +
    ".ksvp.fl .ksvp-ch{max-height:150px}" +
    ".ksvp-ch{flex:1;min-height:80px;max-height:34vh;overflow:auto;background:#121316;border-top:1px solid rgba(255,255,255,.1);padding:6px}" +
    ".ksvp-ch button{display:flex;gap:10px;width:100%;text-align:left;padding:7px 9px;margin:0;border:0;border-radius:8px;background:transparent;color:#d8d8d6;font:inherit;cursor:pointer}" +
    ".ksvp-ch button:hover{background:rgba(255,255,255,.09)}.ksvp-ch button.on{background:rgba(196,48,43,.3);color:#fff}.ksvp-ch time{flex:none;min-width:42px;font:600 12px ui-monospace,Consolas,monospace;opacity:.75}" +
    ".ksvp-rz{position:absolute;right:0;bottom:0;width:22px;height:22px;cursor:nwse-resize;touch-action:none;z-index:2}" +
    ".ksvp-rz:before{content:'';position:absolute;right:5px;bottom:5px;width:10px;height:10px;border-right:2px solid rgba(255,255,255,.55);border-bottom:2px solid rgba(255,255,255,.55);border-radius:0 0 3px 0}" +
    /* dars yonida: ekranning o'ng tomoni */
    ".ksvp.dock{top:0;right:0;bottom:0;left:auto;width:var(--ksvp-dw,40vw);border-radius:0;border-width:0 0 0 1px}.ksvp.dock .ksvp-rz{display:none}.ksvp.dock .ksvp-ch{max-height:none}" +
    "html.ksvp-dock{padding-right:var(--ksvp-dw,40vw)}" +
    "html.ksvp-dock .ks-panel{right:calc(var(--ksvp-dw,40vw) + 14px)!important;max-width:calc(100vw - var(--ksvp-dw,40vw) - 28px)!important}" +
    /* to'liq ekran */
    ".ksvp.full{inset:0;width:auto;border-radius:0;border:0}.ksvp.full .ksvp-v{flex:1;aspect-ratio:auto}.ksvp.full .ksvp-rz{display:none}.ksvp.full .ksvp-ch{max-height:28vh}" +
    /* yig'ilgan: video eshitilib turadi, faqat kichik qator ko'rinadi */
    ".ksvp.min{width:min(300px,calc(100vw - 16px))!important;height:auto!important}.ksvp.min .ksvp-body{height:0;overflow:hidden;flex:none}.ksvp.min .ksvp-rz{display:none}" +
    /* telefon: video tepada qotib turadi, dars pastda aylanadi */
    ".ksvp.top{top:0;left:0;right:0;width:100%!important;height:auto!important;border-radius:0;border-width:0 0 1px}.ksvp.top .ksvp-rz{display:none}.ksvp.top .ksvp-ch{max-height:30vh}" +
    "html.ksvp-top{padding-top:var(--ksvp-h,0px)}html.ksvp-top .topbar,html.ksvp-top header.topbar{top:var(--ksvp-h,0px)!important}" +
    ".ksvp-kor{display:inline-flex;align-items:center;gap:6px;margin:0 0 8px 8px;padding:5px 11px;border-radius:999px;border:1px solid rgba(196,48,43,.7);background:rgba(196,48,43,.14);color:inherit;font:600 12px/1.1 system-ui,sans-serif;cursor:pointer;vertical-align:middle}" +
    ".ksvp-kor:hover{background:rgba(196,48,43,.3)}.ksvp-kor svg{width:12px;height:12px}" +
    "@media (max-width:719px){.ksvp .ksvp-nom{font-size:12px}}";

  function joyla() {
    if (!R.root) { return; }
    var r = R.root, rejim = H.mode, ru = mobil();
    var html = document.documentElement;
    r.classList.remove("dock", "full", "min", "top", "fl");
    html.classList.remove("ksvp-dock", "ksvp-top");
    r.style.cssText = "";
    var effektiv = ru && rejim !== "full" && rejim !== "min" ? "top" : rejim;
    if (effektiv === "dock" && window.innerWidth < 900) { effektiv = "float"; }
    if (effektiv === "float") {
      r.classList.add("fl");
      var w = chegara(H.w || 420, 280, Math.max(280, window.innerWidth - 16));
      r.style.width = w + "px";
      var hh = Math.round(w * 9 / 16) + 36 + (H.ch && S.qismlar ? 150 : 0);
      var x = H.x == null ? window.innerWidth - w - 16 : H.x, y = H.y == null ? window.innerHeight - hh - 72 : H.y;
      x = chegara(x, 0, Math.max(0, window.innerWidth - w)); y = chegara(y, 0, Math.max(0, window.innerHeight - 60));
      r.style.left = x + "px"; r.style.top = y + "px";
      requestAnimationFrame(function () { if (R.root && R.eff === "float") { var bb = R.root.getBoundingClientRect(); if (bb.bottom > window.innerHeight - 6) { r.style.top = Math.max(0, window.innerHeight - 6 - bb.height) + "px"; } } });
    } else if (effektiv === "dock") {
      var dw = H.dw && H.dw > 280 ? chegara(H.dw, 320, Math.round(window.innerWidth * 0.6)) : Math.round(window.innerWidth * 0.4);
      html.style.setProperty("--ksvp-dw", dw + "px");
      r.classList.add("dock"); html.classList.add("ksvp-dock");
    } else if (effektiv === "full") {
      r.classList.add("full");
    } else if (effektiv === "min") {
      r.classList.add("min");
      r.style.left = Math.max(8, window.innerWidth - 316) + "px"; r.style.top = (window.innerHeight - 52) + "px";
    } else if (effektiv === "top") {
      r.classList.add("top"); html.classList.add("ksvp-top");
    }
    R.ch.hidden = !(H.ch && S.qismlar) || effektiv === "min";
    R.bQism.classList.toggle("on", !R.ch.hidden);
    R.bQism.hidden = !S.qismlar;
    var fl = effektiv === "float";
    R.bYon.hidden = !fl; // "dars yonida" tugmasi faqat suzuvchi rejimda
    R.bSuz.hidden = effektiv !== "dock";
    R.bTolaq.innerHTML = effektiv === "full" ? IK.chiq : IK.tolaq;
    R.bTolaq.title = effektiv === "full" ? T.chiq : T.tolaq;
    R.bTolaq.setAttribute("aria-label", R.bTolaq.title);
    R.rz.hidden = effektiv !== "float";
    html.style.setProperty("--ksvp-h", effektiv === "top" ? r.getBoundingClientRect().height + "px" : "0px");
    R.eff = effektiv;
    if (effektiv === "top") { requestAnimationFrame(function () { html.style.setProperty("--ksvp-h", r.getBoundingClientRect().height + "px"); }); }
  }

  function buyruq(func, args) {
    if (!iframe || !iframe.contentWindow) { return; }
    try { iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func: func, args: args || [] }), "*"); } catch (e) { }
  }
  function ket(s) { H.t = Math.max(0, s); buyruq("seekTo", [s, true]); buyruq("playVideo"); saqla(); }

  function qismlarChiz() {
    R.ch.innerHTML = "";
    (S.qismlar || []).forEach(function (q) {
      var b = el("button", "", "<time>" + vaqt(q[0]) + "</time><span></span>");
      b.type = "button"; b.dataset.s = q[0]; b.querySelector("span").textContent = q[1];
      b.addEventListener("click", function () { ket(q[0]); });
      R.ch.appendChild(b);
    });
  }
  function faolQism() {
    if (!S.qismlar || R.ch.hidden) { return; }
    var idx = -1;
    S.qismlar.forEach(function (q, i) { if (joriyVaqt >= q[0]) { idx = i; } });
    [].forEach.call(R.ch.children, function (b, i) { b.classList.toggle("on", i === idx); });
  }

  function xabar(e) {
    if (!iframe || e.source !== iframe.contentWindow) { return; }
    var d = e.data; if (typeof d === "string") { try { d = JSON.parse(d); } catch (x) { return; } }
    if (!d || !d.info) { return; }
    if (typeof d.info.currentTime === "number") {
      joriyVaqt = d.info.currentTime;
      if (Date.now() - saqlaT > 2500) { saqlaT = Date.now(); H.t = joriyVaqt; saqla(); faolQism(); }
    }
  }

  function surish(e) {
    if (e.target.closest(".ksvp-b") || R.eff !== "float" || (e.button && e.button !== 0)) { return; }
    var bosh = R.root.getBoundingClientRect(), dx = e.clientX - bosh.left, dy = e.clientY - bosh.top;
    R.root.classList.add("sur");
    try { R.bar.setPointerCapture(e.pointerId); } catch (x) { }
    function yur(ev) {
      H.x = chegara(ev.clientX - dx, 0, Math.max(0, window.innerWidth - bosh.width));
      H.y = chegara(ev.clientY - dy, 0, Math.max(0, window.innerHeight - 40));
      R.root.style.left = H.x + "px"; R.root.style.top = H.y + "px";
    }
    function tugat() { R.root.classList.remove("sur"); R.bar.removeEventListener("pointermove", yur); R.bar.removeEventListener("pointerup", tugat); R.bar.removeEventListener("pointercancel", tugat); saqla(); }
    R.bar.addEventListener("pointermove", yur); R.bar.addEventListener("pointerup", tugat); R.bar.addEventListener("pointercancel", tugat);
    e.preventDefault();
  }
  function olchamlash(e) {
    if (R.eff !== "float") { return; }
    var bosh = R.root.getBoundingClientRect(), w0 = bosh.width, x0 = e.clientX;
    R.root.classList.add("rz");
    try { R.rz.setPointerCapture(e.pointerId); } catch (x) { }
    function yur(ev) {
      H.w = chegara(w0 + ev.clientX - x0, 280, Math.min(window.innerWidth - 8 - bosh.left, window.innerWidth * 0.9));
      R.root.style.width = H.w + "px";
    }
    function tugat() { R.root.classList.remove("rz"); R.rz.removeEventListener("pointermove", yur); R.rz.removeEventListener("pointerup", tugat); R.rz.removeEventListener("pointercancel", tugat); saqla(); }
    R.rz.addEventListener("pointermove", yur); R.rz.addEventListener("pointerup", tugat); R.rz.addEventListener("pointercancel", tugat);
    e.preventDefault(); e.stopPropagation();
  }

  function rejim(m) { if (H.mode !== m && H.mode !== "min" && H.mode !== "full") { H.prev = H.mode; } H.mode = m; saqla(); joyla(); }

  function qur(autoplay) {
    var st = el("style"); st.textContent = CSS; document.head.appendChild(st);
    var r = R.root = el("div", "ksvp"); r.setAttribute("role", "region"); r.setAttribute("aria-label", T.nom);
    var bar = R.bar = el("div", "ksvp-bar"); bar.title = T.surish;
    var nom = el("div", "ksvp-nom"); nom.textContent = S.sarlavha || T.nom;
    R.bQism = tugma("", "qismlar", T.qismlar); R.bYon = tugma("", "yonida", T.yonida); R.bSuz = tugma("", "suzuvchi", T.suzuvchi);
    R.bTolaq = tugma("", "tolaq", T.tolaq); var bYig = tugma("", "yigish", T.yigish), bYop = tugma("", "yopish", T.yopish);
    [nom, R.bQism, R.bYon, R.bSuz, R.bTolaq, bYig, bYop].forEach(function (x) { bar.appendChild(x); });
    var body = el("div", "ksvp-body"), v = el("div", "ksvp-v");
    iframe = document.createElement("iframe");
    var bosh = Math.floor(H.t || 0);
    iframe.src = "https://www.youtube-nocookie.com/embed/" + S.id + "?enablejsapi=1&rel=0&modestbranding=1&playsinline=1&hl=" + TIL + "&cc_lang_pref=" + TIL + "&cc_load_policy=1" +
      "&origin=" + encodeURIComponent(location.origin) + (bosh > 3 ? "&start=" + bosh : "") + (autoplay ? "&autoplay=1" : "");
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; iframe.setAttribute("allowfullscreen", ""); iframe.title = T.nom;
    iframe.addEventListener("load", function () { try { iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*"); } catch (e) { } });
    v.appendChild(iframe);
    R.ch = el("div", "ksvp-ch"); R.ch.hidden = true; qismlarChiz();
    body.appendChild(v); body.appendChild(R.ch);
    R.rz = el("div", "ksvp-rz"); R.rz.title = T.olcham; R.rz.setAttribute("aria-label", T.olcham);
    r.appendChild(bar); r.appendChild(body); r.appendChild(R.rz);
    document.body.appendChild(r);

    bar.addEventListener("pointerdown", surish);
    R.rz.addEventListener("pointerdown", olchamlash);
    R.bQism.addEventListener("click", function () { H.ch = !H.ch; saqla(); joyla(); faolQism(); });
    R.bYon.addEventListener("click", function () { rejim("dock"); });
    R.bSuz.addEventListener("click", function () { rejim("float"); });
    R.bTolaq.addEventListener("click", function () { rejim(R.eff === "full" ? (H.prev && H.prev !== "full" && H.prev !== "min" ? H.prev : "float") : "full"); });
    bYig.addEventListener("click", function () { if (H.mode === "min") { rejim(H.prev && H.prev !== "min" ? H.prev : "float"); } else { rejim("min"); } });
    bYop.addEventListener("click", yop);
    bar.addEventListener("dblclick", function (e) { if (!e.target.closest(".ksvp-b") && H.mode === "min") { rejim(H.prev || "float"); } });
    window.addEventListener("message", xabar);
    window.addEventListener("resize", function () { if (R.root) { joyla(); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && R.root && H.mode === "full") { rejim(H.prev && H.prev !== "full" && H.prev !== "min" ? H.prev : "float"); } });
    H.ochiq = true; saqla(); joyla();
  }

  function yop() {
    if (!R.root) { return; }
    buyruq("pauseVideo");
    window.removeEventListener("message", xabar);
    R.root.remove(); R.root = null; iframe = null;
    document.documentElement.classList.remove("ksvp-dock", "ksvp-top");
    document.documentElement.style.removeProperty("--ksvp-h");
    H.ochiq = false; saqla();
    window.dispatchEvent(new Event("resize"));
  }

  function bolimTugmalari() {
    var b = S.bolim; if (!b) { return; }
    [].forEach.call(document.querySelectorAll("section.sec[id]"), function (s) {
      var kalit = s.id;
      if (!(kalit in b) || s.querySelector(".ksvp-kor")) { return; }
      var h = s.querySelector("h2, h3"); if (!h) { return; }
      var k = el("button", "ksvp-kor", IK.play + "<span></span>"); k.type = "button"; k.querySelector("span").textContent = T.korish;
      k.addEventListener("click", function () {
        if (!R.root) { qur(false); }
        else if (H.mode === "min") { rejim(H.prev || "float"); }
        ket(b[kalit]);
      });
      h.appendChild(k);
    });
  }

  window.KSVP = {
    /* S: {id, sarlavha, qismlar:[[soniya,nom]], bolim:{bo'lim id: soniya}} */
    init: function (sozlama) {
      S = sozlama; ol();
      bolimTugmalari();
      if (H.ochiq && H.id === S.id && !R.root) { qur(false); }   // sahifa yangilanganda o'sha joyda qaytadi (o'zi ijro etilmaydi)
    },
    ochish: function () {
      if (R.root) { if (H.mode === "min") { rejim(H.prev || "float"); } return; }
      if (H.id !== S.id) { H.t = 0; H.x = null; H.y = null; }
      H.id = S.id; qur(true);
    }
  };
})();
