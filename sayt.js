/*!
 * "Kompyuter savodxonligi" kursi — (c) Hakimov Bahtiyorjon Muzaffar o'g'li, 2026.
 * Barcha huquqlar himoyalangan. Materiallar faqat ko'rish va o'rganish uchun.
 * Ruxsatsiz ko'chirish, qayta joylash va tarqatish taqiqlanadi.
 */
(function () {
  "use strict";

  // ===== 1. SOZLAMALAR — havolalarni shu yerda o'zgartiring =====
  var SAYT = window.SAYT = {
    asl: "https://eduhakimov.github.io/savodxonlik/",
    muallif: "Hakimov Bahtiyorjon Muzaffar o'g'li",
    qisqa: "Hakimov B.M.",
    telegram: "https://t.me/IT_yangi_qadam",
    discord: "https://discord.gg/vdVWnAvY7k", // COMMUNICATION serveri, muddatsiz
    youtube: "https://www.youtube.com/@Bahtiyor_Studio",
    playlist: "https://www.youtube.com/playlist?list=PLKk-oBfVKJgo",
    ilmiy: "https://eduhakimov.github.io/",
    // Dars raqami -> YouTube video ID. Yangi video chiqqanda shu yerga bitta qator qo'shiladi.
    videolar: {
      18: "8yYQ-e3ZIfo",
      19: "3WZSfL98lT8",
      20: "LPATGPZh_Sg"
    }
  };

  // ===== 2. Ruxsat etilgan manzillar (boshqa joyga ko'chirilsa ogohlantirish chiqadi) =====
  var host = location.hostname;
  var ruxsat = host === "eduhakimov.github.io" || host === "localhost" || host === "127.0.0.1";

  // Saytni boshqa sayt ichiga (iframe) joylashni taqiqlash
  try { if (window.top !== window.self) { window.top.location = window.self.location.href; } } catch (e) { }

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) { n.setAttribute(k, attrs[k]); }
    if (html != null) { n.innerHTML = html; }
    return n;
  }

  // ===== 3. Himoya uslublari =====
  var css =
    "html,body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    "input,textarea,select,[contenteditable],[contenteditable] *{-webkit-user-select:text;user-select:text}" +
    "img,svg,video,canvas{-webkit-user-drag:none}" +
    "@media print{body>*{display:none!important}body:after{content:'Bu material mualliflik huquqi bilan himoyalangan. Chop etish taqiqlangan. Asl manba: eduhakimov.github.io/savodxonlik';display:block;padding:40px;font:18px sans-serif}}" +
    ".ks-suv{position:fixed;inset:0;pointer-events:none;z-index:2147483000;opacity:.045;" +
    "background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='420' height='220'><text x='10' y='120' transform='rotate(-22 210 110)' font-family='Arial' font-size='17' fill='%23888'>%C2%A9 Hakimov B.M. %C2%B7 eduhakimov.github.io/savodxonlik</text></svg>\")}" +
    ".ks-panel{position:fixed;right:14px;bottom:14px;z-index:2147483001;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:calc(100vw - 28px);font:600 13px/1 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-panel a,.ks-panel button{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.35);background:rgba(20,21,23,.86);color:#fff;text-decoration:none;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 2px 10px rgba(0,0,0,.18)}" +
    ".ks-panel a:hover,.ks-panel button:hover{background:#1f5fa8}" +
    ".ks-panel .ks-yt{background:#c4302b;border-color:#c4302b}" +
    ".ks-panel.ks-yopiq a:not(.ks-tog){display:none}" +
    ".ks-oyna{position:fixed;inset:0;z-index:2147483002;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:16px}" +
    ".ks-oyna>div{width:min(960px,100%);background:#141517;border-radius:12px;overflow:hidden;box-shadow:0 10px 40px rgba(0,0,0,.5)}" +
    ".ks-oyna iframe{display:block;width:100%;aspect-ratio:16/9;border:0}" +
    ".ks-oyna p{margin:0;padding:10px 14px;color:#cfd2d6;font:13px system-ui,sans-serif;display:flex;justify-content:space-between;gap:10px}" +
    ".ks-oyna p a{color:#7fb2f0}" +
    ".ks-ogoh{position:fixed;inset:0;z-index:2147483646;background:#141517;color:#e8e8e6;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;font:16px/1.6 system-ui,sans-serif}" +
    ".ks-ogoh a{color:#7fb2f0}";

  function qoshUslub() {
    var s = el("style", { "data-ks": "1" });
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }
  qoshUslub();

  // ===== 4. Nusxalash, o'ng tugma, saqlash va ko'zdan kechirish qisqa tugmalarini cheklash =====
  function maydonmi(t) {
    // input maydonlari va darsdagi klaviatura mashqlari ([data-keys]) cheklanmaydi
    return t && t.closest && t.closest("input,textarea,select,[contenteditable],[data-keys]");
  }
  document.addEventListener("contextmenu", function (e) { if (!maydonmi(e.target)) { e.preventDefault(); } });
  ["copy", "cut"].forEach(function (ev) {
    document.addEventListener(ev, function (e) { if (!maydonmi(e.target)) { e.preventDefault(); } });
  });
  document.addEventListener("dragstart", function (e) {
    var t = e.target;
    if (t && (t.tagName === "IMG" || t.tagName === "A" || t.tagName === "svg")) { e.preventDefault(); }
  });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase();
    var ctrl = e.ctrlKey || e.metaKey;
    var taqiq =
      k === "f12" ||
      (ctrl && (k === "s" || k === "u" || k === "p")) ||
      (ctrl && e.shiftKey && (k === "i" || k === "j" || k === "c")) ||
      (ctrl && (k === "c" || k === "x" || k === "a") && !maydonmi(e.target));
    if (taqiq) { e.preventDefault(); e.stopPropagation(); }
  }, true);

  // ===== 5. Dars raqamini aniqlash =====
  var yol = decodeURIComponent(location.pathname);
  var m = yol.match(/\/(\d{1,2})-dars[^\/]*$/);
  var darsRaqam = m ? parseInt(m[1], 10) : null;
  var ildiz = /\/\d{2}-modul[^\/]*\/[^\/]*$/.test(yol) ? "../" : "";
  var ichki = /(Bosh sahifa|mundarijasi|-dars)/.test(yol);

  function videoOyna(id) {
    var o = el("div", { "class": "ks-oyna", role: "dialog", "aria-label": "Video dars" });
    o.innerHTML =
      "<div><iframe src='https://www.youtube-nocookie.com/embed/" + id + "?rel=0&modestbranding=1&autoplay=1' allow='autoplay; encrypted-media; picture-in-picture; fullscreen' allowfullscreen title='Video dars'></iframe>" +
      "<p><span>" + darsRaqam + "-dars videosi · " + SAYT.qisqa + "</span><span><a href='https://youtu.be/" + id + "' target='_blank' rel='noopener'>YouTube'da ochish</a> · <a href='#' data-yop='1'>Yopish ✕</a></span></p></div>";
    o.addEventListener("click", function (e) {
      if (e.target === o || (e.target.getAttribute && e.target.getAttribute("data-yop"))) { e.preventDefault(); o.remove(); }
    });
    document.addEventListener("keydown", function esc(e) { if (e.key === "Escape") { o.remove(); document.removeEventListener("keydown", esc); } });
    document.body.appendChild(o);
  }

  function qur() {
    if (!ruxsat) {
      var w = el("div", { "class": "ks-ogoh" },
        "<div><b>Bu nusxa ruxsatsiz ko'chirilgan.</b><br>“Kompyuter savodxonligi” kursi mualliflik huquqi bilan himoyalangan.<br>" +
        "Muallif: " + SAYT.muallif + "<br><br>Asl manba: <a href='" + SAYT.asl + "'>" + SAYT.asl + "</a></div>");
      document.body.appendChild(w);
      return;
    }
    document.body.appendChild(el("div", { "class": "ks-suv", "aria-hidden": "true" }));

    if (!ichki) { return; } // bosh sahifa (index.html) o'z tugmalariga ega

    var p = el("nav", { "class": "ks-panel", "aria-label": "Kurs havolalari" });
    var vid = darsRaqam && SAYT.videolar[darsRaqam];
    var h = "";
    if (vid) { h += "<a href='#' class='ks-yt' data-video='" + vid + "'>▶ Video dars</a>"; }
    h += "<a href='" + ildiz + "index.html'>☰ Kurs</a>";
    h += "<a href='" + SAYT.telegram + "' target='_blank' rel='noopener'>Telegram</a>";
    if (SAYT.discord) { h += "<a href='" + SAYT.discord + "' target='_blank' rel='noopener'>Discord</a>"; }
    h += "<a href='#' class='ks-tog' title='Panelni yig‘ish' aria-label='Panelni yig‘ish'>⋯</a>";
    p.innerHTML = h;
    p.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) { return; }
      if (a.getAttribute("data-video")) { e.preventDefault(); videoOyna(a.getAttribute("data-video")); }
      if (a.classList.contains("ks-tog")) {
        e.preventDefault();
        p.classList.toggle("ks-yopiq");
        try { localStorage.setItem("ks-yopiq", p.classList.contains("ks-yopiq") ? "1" : ""); } catch (x) { }
      }
    });
    try { if (localStorage.getItem("ks-yopiq")) { p.classList.add("ks-yopiq"); } } catch (x) { }
    document.body.appendChild(p);
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", qur); } else { qur(); }
})();
