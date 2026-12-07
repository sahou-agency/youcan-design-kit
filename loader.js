/*!
 * YouCan Design Kit - loader
 * Maps a store's domain to a design folder and loads it from jsDelivr.
 * Plain, readable code. No obfuscation. MIT licensed.
 */
(function () {
  "use strict";

  // 1) EDIT THESE TWO LINES after you create your GitHub repo.
  var GITHUB_USER = "sahou-agency";
  var REPO = "youcan-design-kit";
  // Use a release tag (e.g. "v1.2.1") in production so changes only go live when you tag.
  var VERSION = "v1.3.0";

  // 2) One line per store: hostname -> design folder name (inside /designs).
  var STORES = {
    "localhost": "atelier",
    "souqexpresse.youcan.store": "atelier",
    "elitedxn.youcan.store": "cosmetics",
    "zkssshoes.youcan.store": "kicks"
    // "my-client-store.com": "atelier",
  };

  var host = location.hostname.replace(/^www\./, "");
  var design = STORES[host];
  if (!design) return; // unknown store: do nothing, the YouCan theme stays as is

  // Allow local testing: add ?kit-base=http://localhost:8080/ to the URL.
  var override = new URLSearchParams(location.search).get("kit-base");
  var base = override ||
    "https://cdn.jsdelivr.net/gh/" + GITHUB_USER + "/" + REPO + "@" + VERSION + "/";
  var dir = base + "designs/" + design + "/";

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

  function start() {
    addCss(dir + "design.css");
    addJs(dir + "config.js"); // sets window.KIT_CONFIG
    addJs(dir + "slider.js");
    addJs(dir + "cod.js");
    addJs(dir + "design.js");
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
