/*!
 * YouCan Design Kit - loader (v1.4)
 * Reads the store list from stores.txt (edit that file, not this one),
 * then loads the matching design from jsDelivr. Plain code, MIT licensed.
 */
(function () {
  "use strict";

  var GITHUB_USER = "sahou-agency";
  var REPO = "youcan-design-kit";
  // Code version (design files). Bump with a release tag only when design code changes.
  var VERSION = "v1.4.9";

  // Friendly names -> design folder. Lower case, spaces/dashes ignored: "Them1" = "theme-1" = "them1".
  var ALIASES = {
    them1: "atelier", theme1: "atelier", atelier: "atelier",
    them2: "cosmetics", theme2: "cosmetics", cosmetics: "cosmetics",
    them3: "kicks", theme3: "kicks", kicks: "kicks"
  };

  // Safety net used only if stores.txt cannot be fetched.
  var FALLBACK = {
    "localhost": "atelier",
    "souqexpresse.youcan.store": "atelier",
    "elitedxn.youcan.store": "cosmetics",
    "zkssshoes.youcan.store": "kicks"
  };

  var host = location.hostname.replace(/^www\./, "").toLowerCase();
  var override = new URLSearchParams(location.search).get("kit-base");
  var base = override ||
    "https://cdn.jsdelivr.net/gh/" + GITHUB_USER + "/" + REPO + "@" + VERSION + "/";
  // The list is read from the main branch so edits go live in a few minutes, no release needed.
  var LIST_URL = "https://raw.githubusercontent.com/" + GITHUB_USER + "/" + REPO + "/main/stores.txt";

  // Optional colorstyles="name" on a stores.txt line. The presets live in colors.css (repo root),
  // read from the main branch like stores.txt, so adding a preset needs no release.
  var COLORS_URL = "https://raw.githubusercontent.com/" + GITHUB_USER + "/" + REPO + "/main/colors.css";

  function norm(name) {
    return ALIASES[String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "")] || "";
  }

  // Lines look like:  hostname = Them3   (also accepts ":" or "," or quotes). "#" starts a comment.
  function parse(text) {
    var map = {};
    String(text).split(/\r?\n/).forEach(function (line) {
      line = line.replace(/#.*/, "").trim();
      if (!line) return;
      var m = line.match(/^["']?([^\s="':,]+)["']?\s*[=:,]\s*["']?([^\s"',]+)["']?/);
      var wm = line.match(/whatsapp\s*[=:]\s*["'“”]?\s*\+?([\d][\d\s-]{6,18})/i);
      var cm = line.match(/colorstyles?\s*[=:]\s*["'“”]?([^\s"',“”]+)/i);
      if (m) map[m[1].replace(/^https?:\/\//, "").replace(/^www\./, "").toLowerCase()] = { d: m[2], c: cm ? cm[1] : "", w: wm ? wm[1].replace(/\D/g, "") : "" };
    });
    return map;
  }

  function addCss(href) {
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  }
  // async=false keeps the scripts running in the order they were added.
  function addJs(src) {
    var s = document.createElement("script");
    s.src = src;
    s.async = false;
    document.body.appendChild(s);
  }

  function run(design) {
    if (!design) return; // unknown store: do nothing, the YouCan theme stays as is
    var dir = base + "designs/" + design + "/";
    function start() {
      addCss(dir + "design.css");
      addJs(dir + "config.js"); // sets window.KIT_CONFIG
      addJs(dir + "slider.js");
      addJs(dir + "cod.js");
      addJs(dir + "design.js");
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
  }

  var fallbackDesign = FALLBACK[host] || "";
  var done = false;
  function finish(design, color, wa) {
    if (done) return; done = true;
    if (wa) {
      // Per-store WhatsApp number (whatsapp="2126..." in stores.txt): the design button reads it, and static wa.me links are rewritten.
      window.KIT_OVERRIDE = Object.assign({}, window.KIT_OVERRIDE || {}, { whatsapp: wa });
      var fixWa = function () {
        document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
          a.href = a.href.replace(/wa\.me\/\d+/, "wa.me/" + wa);
        });
      };
      [600, 1800, 4000].forEach(function (ms) { setTimeout(fixWa, ms); });
    }
    if (!color || override || !window.fetch) { run(design); return; }
    // Load the color presets first so the page does not flash the default colors.
    var go = function () { run(design); };
    var t2 = setTimeout(go, 1500);
    fetch(COLORS_URL, { cache: "no-cache" })
      .then(function (r) { if (!r.ok) throw new Error("colors"); return r.text(); })
      .then(function (css) {
        clearTimeout(t2);
        var st = document.createElement("style"); st.id = "kit-colors"; st.textContent = css; document.head.appendChild(st);
        var name = String(color).toLowerCase();
        if (css.indexOf('"' + name + '"') >= 0) document.documentElement.setAttribute("data-kit-color", name);
        go();
      })
      .catch(function () { clearTimeout(t2); go(); });
  }

  if (override || !window.fetch) { finish(fallbackDesign); return; }
  var timer = setTimeout(function () { finish(fallbackDesign); }, 1800);
  fetch(LIST_URL, { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("list"); return r.text(); })
    .then(function (t) {
      clearTimeout(timer);
      var rec = parse(t)[host] || {};
      finish(norm(rec.d) || fallbackDesign, rec.c, rec.w);
    })
    .catch(function () { clearTimeout(timer); finish(fallbackDesign); });
})();
