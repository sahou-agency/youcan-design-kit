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
  var VERSION = "v1.4.2";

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
      if (m) map[m[1].replace(/^https?:\/\//, "").replace(/^www\./, "").toLowerCase()] = m[2];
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
  function finish(design) { if (done) return; done = true; run(design); }

  if (override || !window.fetch) { finish(fallbackDesign); return; }
  var timer = setTimeout(function () { finish(fallbackDesign); }, 1800);
  fetch(LIST_URL, { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("list"); return r.text(); })
    .then(function (t) {
      clearTimeout(timer);
      var raw = parse(t)[host];
      finish(norm(raw) || fallbackDesign);
    })
    .catch(function () { clearTimeout(timer); finish(fallbackDesign); });
})();
