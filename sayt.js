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

  // ===== 6. Vazifa topshirish: tajriba natijasini rasmga olish va Discord'ga yuborish =====
  var VZ = {
    forum: "savodxonlik-vazifalari",
    rol: "To‘garak",
    // html2canvas-pro: zamonaviy CSS ranglarini (color(), oklch) ham tushunadi
    h2c: "https://cdn.jsdelivr.net/npm/html2canvas-pro@1.5.8/dist/html2canvas-pro.min.js"
  };
  var vzCss =
    ".ks-rasm{margin-left:auto;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:999px;border:1px solid rgba(127,127,127,.4);background:#1f5fa8;color:#fff;font:600 12.5px/1 system-ui,-apple-system,Segoe UI,sans-serif;cursor:pointer;white-space:nowrap}" +
    ".ks-rasm:hover{background:#2a74c9}.ks-rasm[disabled]{opacity:.6;cursor:wait}" +
    ".ks-rasm-joy{display:flex;justify-content:flex-end;margin:10px 0 0}" +
    ".ks-muhr{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 16px;padding:10px 14px;margin:0 0 12px;border-radius:10px;background:#1f5fa8;color:#fff;font:600 13px/1.4 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-muhr b{font-weight:800}" +
    ".ks-qadam{position:fixed;inset:0;z-index:2147483003;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:16px}" +
    ".ks-qadam>div{width:min(560px,100%);max-height:calc(100vh - 32px);overflow:auto;background:#141517;color:#e8e8e6;border-radius:14px;padding:20px 22px;box-shadow:0 10px 40px rgba(0,0,0,.5);font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}" +
    ".ks-qadam h3{margin:0 0 10px;font-size:18px;color:#fff}.ks-qadam ol{margin:0 0 12px;padding-left:22px}.ks-qadam li{margin:4px 0}" +
    ".ks-qadam .ks-ok{background:#1d3b24;border:1px solid #2f6b3c;border-radius:10px;padding:10px 12px;margin:0 0 12px}" +
    ".ks-qadam .ks-rol{background:#232428;border-radius:10px;padding:10px 12px;margin:0 0 12px;font-size:14px}" +
    ".ks-qadam input{width:100%;box-sizing:border-box;margin:6px 0 12px;padding:10px 12px;border-radius:8px;border:1px solid #444;background:#0f1012;color:#fff;font-size:15px}" +
    ".ks-qadam .ks-tg{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}" +
    ".ks-qadam .ks-tg a,.ks-qadam .ks-tg button{padding:9px 14px;border-radius:999px;border:0;font:600 14px system-ui,sans-serif;cursor:pointer;text-decoration:none;color:#fff;background:#3a3c42}" +
    ".ks-qadam .ks-tg .ks-asosiy{background:#5865f2}.ks-qadam .ks-tg .ks-kok{background:#1f5fa8}" +
    ".ks-qadam code{background:#2b2d31;padding:1px 6px;border-radius:5px}";

  function darsNomi() {
    var t = (document.title || "").split(/[·|]/)[0].trim();
    return darsRaqam ? (darsRaqam + "-dars" + (t ? ". " + t.replace(/^\d+-(dars|mashg‘ulot|mashg'ulot)\s*[.·:]?\s*/i, "") : "")) : t;
  }
  function ismOl() { try { return localStorage.getItem("ks-ism") || ""; } catch (x) { return ""; } }
  function ismSaqla(v) { try { localStorage.setItem("ks-ism", v); } catch (x) { } }
  function fayl(s) { return s.replace(/[\\\/:*?"<>|]+/g, "").replace(/\s+/g, "_").slice(0, 60); }

  function rolMatni() {
    return "<div class='ks-rol'><b>To‘garakda onlayn qatnashmoqchimisiz?</b> Discord serverda <b>“" + VZ.rol + "”</b> rolini oling:" +
      "<ol><li>Serverga kiring: <a href='" + SAYT.discord + "' target='_blank' rel='noopener' style='color:#7fb2f0'>taklif havolasi</a>.</li>" +
      "<li>Chap yuqoridagi server nomini bosing → <b>Channels &amp; Roles</b> (Kanallar va rollar).</li>" +
      "<li>Savollarda <b>“" + VZ.rol + "”</b>ni belgilang — darsxona va vazifa kanallari ochiladi.</li></ol></div>";
  }

  function yoriqnoma(ok) {
    var o = el("div", { "class": "ks-qadam", role: "dialog", "aria-label": "Vazifani topshirish" });
    var n = darsRaqam ? darsRaqam + "-dars vazifalari" : "dars vazifalari";
    o.innerHTML = "<div>" +
      (ok ? "<div class='ks-ok'>✅ Rasm saqlandi: <b>" + ok + "</b><br>U kompyuteringizdagi <b>Yuklab olingan fayllar</b> (Downloads) papkasida.</div>" : "") +
      "<h3>Vazifani qanday topshiraman?</h3><ol>" +
      "<li>Har bir tajribani bajaring, keyin tajriba yonidagi <b>📸 Natijani rasmga olish</b> tugmasini bosing.</li>" +
      "<li>Rasm darrov qurilmangizga yuklab olinadi.</li>" +
      "<li>Discord serverdagi <code>" + VZ.forum + "</code> forumiga kiring va <b>“" + n + "”</b> postini oching.</li>" +
      "<li>Rasm(lar)ni shu postga yuboring. Har bir dars rasmi faqat o‘z postiga yuboriladi.</li></ol>" +
      rolMatni() +
      "<div class='ks-tg'><button data-yop='1'>Yopish</button><a class='ks-asosiy' href='" + SAYT.discord + "' target='_blank' rel='noopener'>Discord'ni ochish</a></div></div>";
    o.addEventListener("click", function (e) {
      if (e.target === o || (e.target.getAttribute && e.target.getAttribute("data-yop"))) { o.remove(); }
    });
    document.body.appendChild(o);
  }

  function ismSora(keyin) {
    var o = el("div", { "class": "ks-qadam", role: "dialog", "aria-label": "Ismingiz" });
    o.innerHTML = "<div><h3>Ismingizni yozing</h3>" +
      "<div style='font-size:14px;color:#b9bcc2'>Rasm ustiga ismingiz, dars va sana yoziladi — ustoz kim bajarganini biladi. Bir marta so‘raladi.</div>" +
      "<input type='text' maxlength='60' placeholder='Ism Familiya' value='" + ismOl().replace(/'/g, "&#39;") + "'>" +
      "<div class='ks-tg'><button data-yop='1'>Bekor qilish</button><button class='ks-kok' data-ok='1'>Davom etish</button></div></div>";
    var inp = o.querySelector("input");
    function ok() { var v = inp.value.trim(); if (v.length < 3) { inp.focus(); return; } ismSaqla(v); o.remove(); keyin(v); }
    o.addEventListener("click", function (e) {
      if (e.target === o || e.target.getAttribute("data-yop")) { o.remove(); }
      if (e.target.getAttribute("data-ok")) { ok(); }
    });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { ok(); } });
    document.body.appendChild(o);
    setTimeout(function () { inp.focus(); }, 30);
  }

  var h2cYuk = null;
  function h2cOl() {
    if (window.html2canvas) { return Promise.resolve(window.html2canvas); }
    if (!h2cYuk) {
      h2cYuk = new Promise(function (ok, xato) {
        var s = el("script", { src: VZ.h2c, crossorigin: "anonymous", referrerpolicy: "no-referrer" });
        s.onload = function () { ok(window.html2canvas); };
        s.onerror = function () { h2cYuk = null; xato(new Error("yuklanmadi")); };
        document.head.appendChild(s);
      });
    }
    return h2cYuk;
  }

  function sana() {
    var d = new Date(), z = function (x) { return (x < 10 ? "0" : "") + x; };
    return { kun: d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), vaqt: z(d.getHours()) + ":" + z(d.getMinutes()) };
  }

  function rasmgaOl(blok, nomi, tugma) {
    var ism = ismOl();
    if (!ism) { ismSora(function () { rasmgaOl(blok, nomi, tugma); }); return; }
    var s = sana();
    var muhr = el("div", { "class": "ks-muhr" },
      "<span>👤 <b>" + ism.replace(/</g, "&lt;") + "</b></span><span>📘 " + darsNomi().replace(/</g, "&lt;") + " · " + nomi.replace(/</g, "&lt;") + "</span><span>🕒 " + s.kun + " " + s.vaqt + "</span>");
    var eski = tugma.textContent;
    tugma.disabled = true; tugma.textContent = "⏳ Tayyorlanmoqda…";
    blok.insertBefore(muhr, blok.firstChild);
    var fon = getComputedStyle(document.body).backgroundColor;
    if (!fon || fon === "rgba(0, 0, 0, 0)" || fon === "transparent") { fon = "#141517"; }
    var sozlama = {
      backgroundColor: fon, scale: Math.min(2, window.devicePixelRatio || 1), useCORS: true, logging: false,
      ignoreElements: function (n) { return n.classList && (n.classList.contains("ks-rasm") || n.classList.contains("ks-rasm-joy")); }
    };
    h2cOl().then(function (h2c) {
      // birinchi urinish ba'zan shrift yuklanishi tufayli o'xshamaydi — bir marta qayta urinamiz
      return h2c(blok, sozlama).catch(function () {
        return new Promise(function (r) { setTimeout(r, 600); }).then(function () { return h2c(blok, sozlama); });
      });
    }).then(function (cv) {
      var qisqa = nomi.split(" — ")[0];
      var nom = fayl((darsRaqam ? darsRaqam + "-dars_" : "") + qisqa + "_" + ism) + "_" + s.kun + ".png";
      cv.toBlob(function (b) {
        var u = URL.createObjectURL(b);
        var a = el("a", { href: u, download: nom });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
        yoriqnoma(nom);
      }, "image/png");
    }).catch(function () {
      alert("Rasmga olib bo‘lmadi. Internetni tekshirib, qayta urinib ko‘ring.\nYoki klaviaturada Win + Shift + S bosib, ekrandan rasm oling.");
    }).then(function () {
      muhr.remove(); tugma.disabled = false; tugma.textContent = eski;
    });
  }

  function vazifaTugmalari() {
    if (!darsRaqam) { return; }
    var st = el("style", { "data-ks": "2" }); st.textContent = vzCss; document.head.appendChild(st);
    var bloklar = [];
    [].forEach.call(document.querySelectorAll(".lab"), function (lab) {
      var teg = lab.querySelector(".lab-h .tag"), sar = lab.querySelector(".lab-h h4");
      var nomi = ((teg ? teg.textContent.trim() : "Tajriba") + (sar ? " — " + sar.textContent.trim() : ""));
      bloklar.push({ blok: lab, nomi: nomi, joy: lab.querySelector(".lab-h") });
    });
    var test = document.querySelector("section#test");
    if (test) { bloklar.push({ blok: test, nomi: "Test natijasi", joy: null }); }
    bloklar.forEach(function (b) {
      var t = el("button", { type: "button", "class": "ks-rasm", title: "Natijani rasm qilib yuklab olish (Discord'ga yuborish uchun)" }, "📸 Natijani rasmga olish");
      t.addEventListener("click", function () { rasmgaOl(b.blok, b.nomi, t); });
      if (b.joy) { b.joy.style.display = "flex"; b.joy.style.alignItems = "center"; b.joy.style.gap = "10px"; b.joy.appendChild(t); }
      else { var j = el("div", { "class": "ks-rasm-joy" }); j.appendChild(t); b.blok.appendChild(j); }
    });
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
    if (darsRaqam) { h += "<a href='#' class='ks-vz' style='background:#5865f2;border-color:#5865f2'>📤 Vazifa topshirish</a>"; }
    h += "<a href='" + ildiz + "index.html'>☰ Kurs</a>";
    h += "<a href='" + SAYT.youtube + "' target='_blank' rel='noopener'>YouTube</a>";
    h += "<a href='" + SAYT.telegram + "' target='_blank' rel='noopener'>Telegram</a>";
    if (SAYT.discord) { h += "<a href='" + SAYT.discord + "' target='_blank' rel='noopener'>Discord</a>"; }
    h += "<a href='" + SAYT.ilmiy + "' target='_blank' rel='noopener'>Muallif</a>";
    h += "<a href='#' class='ks-tog' title='Panelni yig‘ish' aria-label='Panelni yig‘ish'>⋯</a>";
    p.innerHTML = h;
    p.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) { return; }
      if (a.getAttribute("data-video")) { e.preventDefault(); videoOyna(a.getAttribute("data-video")); }
      if (a.classList.contains("ks-vz")) { e.preventDefault(); yoriqnoma(""); }
      if (a.classList.contains("ks-tog")) {
        e.preventDefault();
        p.classList.toggle("ks-yopiq");
        try { localStorage.setItem("ks-yopiq", p.classList.contains("ks-yopiq") ? "1" : ""); } catch (x) { }
      }
    });
    try { if (localStorage.getItem("ks-yopiq")) { p.classList.add("ks-yopiq"); } } catch (x) { }
    document.body.appendChild(p);
    try { vazifaTugmalari(); } catch (x) { }
  }

  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", qur); } else { qur(); }
})();
