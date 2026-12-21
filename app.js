/* APEX MENU — landing page behaviour */
(function () {
  "use strict";

  var RUN = "https://github.com/ahmohu123-ctrl/apexmenu-ci/actions/runs/50624119847";
  var REPO = "https://github.com/ahmohu123-ctrl/apexmenu-ci";

  var BUILDS = [
    { loader: "Fabric", mc: "1.21.1", file: "apexmenu-1.21.1-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.1-1.7.5.jar", verified: true },
    { loader: "Forge", mc: "1.21.1", file: "apexmenu-1.21.1-forge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.1-forge-1.7.5.jar", verified: true },
    { loader: "NeoForge", mc: "1.21.1", file: "apexmenu-1.21.1-neoforge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.1-neoforge-1.7.5.jar", verified: true },
    { loader: "Fabric", mc: "1.21.11", file: "apexmenu-1.21.11-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.11-1.7.5.jar", verified: true },
    { loader: "Forge", mc: "1.21.11", file: "apexmenu-1.21.11-forge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.11-forge-1.7.5.jar", verified: true },
    { loader: "NeoForge", mc: "1.21.11", file: "apexmenu-1.21.11-neoforge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-1.21.11-neoforge-1.7.5.jar", verified: true },
    { loader: "Fabric", mc: "26.1.2", file: "apexmenu-26.1.2-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.1.2-1.7.5.jar", verified: true },
    { loader: "Forge", mc: "26.1.2", file: "apexmenu-26.1.2-forge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.1.2-forge-1.7.5.jar", verified: true },
    { loader: "NeoForge", mc: "26.1.2", file: "apexmenu-26.1.2-neoforge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.1.2-neoforge-1.7.5.jar", verified: true },
    { loader: "Fabric", mc: "26.3", file: "apexmenu-26.3-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.3-1.7.5.jar", verified: true },
    { loader: "Forge", mc: "26.3", file: "apexmenu-26.3-forge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.3-forge-1.7.5.jar", verified: true },
    { loader: "NeoForge", mc: "26.3", file: "apexmenu-26.3-neoforge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.3-neoforge-1.7.5.jar", verified: true },
    { loader: "Fabric", mc: "26.4.1", file: "apexmenu-26.4.1-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.4.1-1.7.5.jar", verified: true },
    { loader: "Forge", mc: "26.4.1", file: "apexmenu-26.4.1-forge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.4.1-forge-1.7.5.jar", verified: false },
    { loader: "NeoForge", mc: "26.4.1", file: "apexmenu-26.4.1-neoforge-1.7.5.jar", url: "https://github.com/ahmohu123-ctrl/apexmenu-ci/releases/download/v1.7.5/apexmenu-26.4.1-neoforge-1.7.5.jar", verified: false }
  ];

  var EN = {
    "nav.features": "Features",
    "nav.shots": "Screens",
    "nav.download": "Download",
    "nav.install": "Install",
    "nav.source": "Source",
    "hero.kicker": "Client mod · Minecraft Java",
    "hero.h1": "The ESC menu, rebuilt.",
    "hero.lead": "APEX MENU replaces the vanilla pause screen with a glass panel drawn over the world itself: seven settings tabs, a live preview rail, and an in-game mod browser that only pulls builds matching your loader and Minecraft version.",
    "cta.download": "Download ApexClient — mod included",
    "cta.source": "Open source",
    "hero.jar": "or take just the mod jar",
    "hero.meta": "Mod version 1.7.5 · Fabric · Forge · NeoForge · client-side",
    "hero.caption": "The pause screen over a real world. The panel is glass, and the world shows through it.",
    "feat.kicker": "Features",
    "feat.h2": "Everything on one screen",
    "feat.sub": "The screen you open every minute in the game is now the good-looking part of it.",
    "f1.t": "Glass over the world",
    "f1.p": "No black dim, no shadow plate. The panel is drawn at 50% and 35% alpha over whatever you are standing in, so the world stays readable behind it.",
    "f2.t": "Seven tabs",
    "f2.p": "MODS, HUD OVERLAYS, PERFORMANCE, KEYSTROKES, COSMETICS, KEYBINDS, PROFILES. The tabs slide; the screen is never reloaded.",
    "f3.t": "Download mods in-game",
    "f3.p": "The MODS tab searches Modrinth and lists only builds for the loader and Minecraft version you are actually running. No build for your version means it is not in the list at all.",
    "f4.t": "Live preview rail",
    "f4.p": "Library, keystrokes, FPS counter, minimap and radar, armor status, crosshair. Every card shows what it looks like before you turn it on.",
    "f5.t": "Motion and sound",
    "f5.p": "Open and close animation, hover and press states on every button, tab transitions, and UI sounds.",
    "f6.t": "A UI mod",
    "f6.p": "All of it runs on your side: it changes the screens you see and does not need to be installed on the server.",
    "shots.kicker": "Screens",
    "shots.h2": "Captured in-game",
    "shots.sub": "Not renders, not a mockup: stills from a build running on Minecraft 1.20.1. The screen is labelled APEX CLIENT in-game.",
    "g1.c": "MODS tab: library, keystrokes and the FPS counter in the left rail.",
    "g2.c": "HUD OVERLAYS tab: HUD background, coordinates, FPS counter and layout.",
    "g3.c": "The same screen on a flat world: no dim, sky and grass behind it.",
    "g4.c": "The same screen on the game's main menu.",
    "tabs.label": "The seven tabs",
    "dl.kicker": "Download",
    "dl.h2": "Get the launcher, or just the mod",
    "dl.p": "ApexClient is the Minecraft launcher for Windows, and APEX MENU is inside it: it puts the right jar for your profile's loader and version into mods, so the new screen is there the first time you press ESC. It carries five builds today: Fabric and Forge for 1.20.1, Fabric and NeoForge for 1.21.1, and Fabric for 1.21.11. If you only want the mod, take the jar below.",
    "dl.btn": "Download ApexClient — mod included",
    "dl.jar": "or take just the mod jar",
    "dl.ver": "ApexClient v1.7.22 · Windows",
        "compat.caption": "Mod version: 1.7.5 · JAR release tag: v1.7.5",
    "compat.loader": "Loader",
    "compat.mc": "Minecraft",
    "compat.state": "Status",
    "state.ci": "CI build",
    "state.dl": "Download",
    "state.verified": "Verified",
    "state.unverified": "Not yet verified",
    "inst.kicker": "Install",
    "inst.h2": "Three steps",
    "inst.sub": "No installer, no side steps: one file in the mods folder.",
    "s1.t": "With ApexClient",
    "s1.p": "Download the launcher above: it puts the right jar for your profile's loader and version into mods and moves stale copies aside. The five builds inside: Fabric and Forge 1.20.1, Fabric and NeoForge 1.21.1, and Fabric 1.21.11.",
    "s2.t": "Or with the jar",
    "s2.p": "Install the loader that matches your version, then drop the jar in the mods folder. On Windows:",
    "s2b.p": "On Linux and macOS:",
    "s3.t": "Start the game, press ESC",
    "s3.p": "APEX MENU opens instead of the vanilla pause screen, and the settings live inside it.",
    "warn.t": "A jar built for another loader will not load.",
    "warn.p": "Install the Forge build on Fabric (or the other way round) and the mod will not load: it shows as incompatible in the mod list or the game stops at startup. Check the loader and version row before you download.",
    "src.kicker": "Source",
    "src.h2": "Open on GitHub",
    "src.p": "The code and the build pipeline live in one public repository. You can read what gets built, build it yourself, and follow what changes.",
    "src.btn": "Open the repository",
    "foot.note": "Every image on this page is a screenshot of the game itself.",
    "dlg.title": "Pick your loader and version",
    "dlg.sub": "Mod version: 1.7.5 · JAR release tag: v1.7.5 · 15 jars.",
    "dlg.foot": "Thirteen builds are verified by real client boots with the pause screen drawn over a world. The Forge 26.4.1 and NeoForge 26.4.1 jars are published but not yet verified. Check the loader and version before downloading.",
    "dlg.open": "Open build",
  };

  var TITLE = {
    ar: "APEX MENU — قائمة ESC جديدة لماين كرافت جافا",
    en: "APEX MENU — a new ESC menu for Minecraft Java"
  };
  var DESC = {
    ar: "APEX MENU يستبدل شاشة الوقفة في ماين كرافت جافا بلوحة زجاجية فوق العالم: سبعة تابات إعدادات، معاينة حيّة، ومتصفّح مودات داخل اللعبة يجلب من Modrinth النسخ المطابقة لإصدارك. مفتوح المصدر.",
    en: "APEX MENU replaces Minecraft Java's pause screen with a glass panel over the world: seven settings tabs, a live preview rail, and an in-game Modrinth browser that only offers builds for your version."
  };

  var lang = "ar";
  var snap = new Map();

  function snapshot() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      snap.set(el.getAttribute("data-i18n"), el.textContent);
    });
  }

  function render(l) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = l === "en" ? EN[k] : snap.get(k);
      if (typeof v === "string") el.textContent = v;
    });
    var html = document.documentElement;
    html.lang = l;
    html.dir = l === "ar" ? "rtl" : "ltr";
    document.title = TITLE[l];
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", DESC[l]);
    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.textContent = l === "ar" ? "EN" : "AR";
      btn.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    }
    renderBuilds();
  }

  function renderBuilds() {
    var list = document.getElementById("dlList");
    if (!list) return;
    list.innerHTML = "";
    BUILDS.forEach(function (b) {
      var li = document.createElement("li");

      var box = document.createElement("div");
      var name = document.createElement("div");
      name.className = "dl-name";
      name.textContent = b.loader + " \u00b7 " + b.mc;
      var sub = document.createElement("div");
      sub.className = "dl-sub";
      var statusText = b.verified ? (lang === "ar" ? "\u062a\u0645 \u0627\u0644\u062a\u062d\u0642\u0642" : EN["state.verified"]) : (lang === "ar" ? "\u0644\u0645 \u064a\u062a\u0645 \u0627\u0644\u062a\u062d\u0642\u0642 \u0628\u0639\u062f" : EN["state.unverified"]);
      sub.textContent = b.file + " · " + statusText;
      box.appendChild(name);
      box.appendChild(sub);
      li.appendChild(box);

      var cta = document.createElement("div");
      cta.className = "dl-cta";
      if (b.file) {
        var a = document.createElement("a");
        a.href = b.url;
        a.setAttribute("download", "");
        a.textContent = lang === "ar" ? "\u062a\u062d\u0645\u064a\u0644" : "Download";
        cta.appendChild(a);
      } else {
        var s2 = document.createElement("span");
        s2.textContent = lang === "ar" ? "\u0645\u0634 \u0645\u062a\u0627\u062d" : "not available";
        cta.appendChild(s2);
      }
      li.appendChild(cta);
      list.appendChild(li);
    });
  }

  function init() {
    snapshot();
    var q = "";
    try { q = new URLSearchParams(location.search).get("lang") || ""; } catch (e) {}
    var stored = "";
    try { stored = localStorage.getItem("apexmenu.lang") || ""; } catch (e) {}
    lang = q === "en" || q === "ar" ? q : (stored === "en" ? "en" : "ar");
    render(lang);

    var btn = document.getElementById("langBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        lang = lang === "ar" ? "en" : "ar";
        try { localStorage.setItem("apexmenu.lang", lang); } catch (e) {}
        render(lang);
      });
    }

    var dlg = document.getElementById("dlDialog");
    ["jarBtn", "jarBtn2"].forEach(function (id) {
      var b = document.getElementById(id);
      if (!b || !dlg) return;
      b.addEventListener("click", function () {
        if (typeof dlg.showModal === "function") dlg.showModal();
        else dlg.setAttribute("open", "");
      });
    });

    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lbImg");
    document.querySelectorAll(".zoomable").forEach(function (b) {
      b.addEventListener("click", function () {
        var src = b.getAttribute("data-full");
        var img = b.querySelector("img");
        if (!lb || !lbImg || !src) return;
        lbImg.src = src;
        lbImg.alt = img ? img.alt : "";
        lb.hidden = false;
        document.body.style.overflow = "hidden";
      });
    });
    function closeLb() {
      if (!lb) return;
      lb.hidden = true;
      if (lbImg) lbImg.removeAttribute("src");
      document.body.style.overflow = "";
    }
    if (lb) {
      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.closest(".lb-close")) closeLb();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !lb.hidden) closeLb();
      });
    }

    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
