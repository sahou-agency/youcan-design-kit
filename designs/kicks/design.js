/* STRIDE (kicks) design - top ticker, glass header always pinned, full-screen menu,
 * WhatsApp button, scroll reveals, hero parallax, and the product page layout
 * (description moved under the order form, with an image slider in the middle). Readable on purpose. */
(function () {
  "use strict";
  var C = Object.assign({}, window.KIT_CONFIG || {}, window.KIT_OVERRIDE || {});
  if (document.getElementById("sx-root")) return;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }

  var tick = (C.ticker || []).map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("");
  var links = (C.menu || []).map(function (m, i) {
    return '<a class="sx-mlink" style="--i:' + i + '" href="' + esc(m.href) + '"><b>0' + (i + 1) + '</b><span>' + esc(m.label) + "</span></a>";
  }).join("");

  var navLinks = (C.menu || []).map(function (m) {
    return '<a href="' + esc(m.href) + '">' + esc(m.label) + "</a>";
  }).join("");

  var root = document.createElement("div");
  root.id = "sx-root";
  root.innerHTML =
    '<div class="sx-ticker" aria-hidden="true"><div class="sx-run">' + tick + tick + tick + tick + "</div></div>" +
    '<header class="sx-header" role="banner">' +
      '<button class="sx-menu-btn" aria-label="القائمة" aria-expanded="false"><b></b><b></b></button>' +
      '<a class="sx-brand" href="/"><i class="sx-mark"></i><span>' + esc(C.brand) + "</span></a>" +
      '<nav class="sx-nav" aria-label="القائمة الرئيسية">' + navLinks + "</nav>" +
      '<div class="sx-actions">' +
        '<button type="button" class="sx-sbtn" aria-label="بحث"><svg viewBox="0 0 24 24" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></button>' +
        '<a class="sx-cart" href="/cart" aria-label="السلة"><svg viewBox="0 0 24 24" stroke-width="1.5"><path d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/></svg></a>' +
      "</div>" +
    '<form class="sx-srow" action="/search" method="get" role="search"><input type="search" name="q" placeholder="ابحث عن حذاء..." aria-label="البحث عن منتج" autocomplete="off"><button type="submit" aria-label="بحث"><svg viewBox="0 0 24 24" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></button></form>' +
    "</header>" +
    '<div class="sx-overlay" aria-hidden="true"><nav>' + links + '</nav><p>' + esc(C.brand) + " · " + esc(C.brandAr || "") + "</p></div>" +
    (C.whatsapp
      ? '<a class="sx-wa" target="_blank" rel="noopener" aria-label="واتساب" href="https://wa.me/' + esc(C.whatsapp) +
        '"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20Z"/></svg></a>'
      : "");
  document.body.insertBefore(root, document.body.firstChild);
  document.documentElement.classList.add("sx-on");
  document.documentElement.dir = "rtl";
  (C.hideSelectors || []).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) { if (!root.contains(el)) el.setAttribute("data-sx-hidden", ""); });
  });

  // Search: the round icon in the header opens a bar (input + button) under the header
  var srow = root.querySelector(".sx-srow"), sinp = srow.querySelector("input"), sbtn = root.querySelector(".sx-sbtn");
  function sopen(on) {
    root.classList.toggle("sx-sopen", on);
    sbtn.setAttribute("aria-expanded", on);
    if (on) setTimeout(function () { sinp.focus(); }, 60);
  }
  sbtn.addEventListener("click", function () { sopen(!root.classList.contains("sx-sopen")); });
  srow.addEventListener("submit", function (e) { if (!sinp.value.trim()) { e.preventDefault(); sinp.focus(); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") sopen(false); });
  document.addEventListener("click", function (e) { if (root.classList.contains("sx-sopen") && !e.target.closest(".sx-srow, .sx-sbtn")) sopen(false); });
  if (location.pathname.indexOf("/search") === 0) { sinp.value = new URLSearchParams(location.search).get("q") || ""; }

  // Menu overlay
  var btn = root.querySelector(".sx-menu-btn"), ov = root.querySelector(".sx-overlay");
  function toggle(open) {
    var on = typeof open === "boolean" ? open : !root.classList.contains("sx-open");
    root.classList.toggle("sx-open", on);
    document.documentElement.classList.toggle("sx-lock", on);
    btn.setAttribute("aria-expanded", on); ov.setAttribute("aria-hidden", !on);
  }
  btn.addEventListener("click", function () { toggle(); });
  ov.addEventListener("click", function (e) { if (e.target.closest("a") || e.target === ov) toggle(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });

  // Header: solid after a little scroll, hides going down, returns going up
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    root.classList.toggle("sx-solid", y > 30);
    root.classList.remove("sx-hide"); /* header always visible */
    lastY = y; ticking = false;
    var hero = document.querySelector(".sx-hero img");
    if (hero && !reduce && y < 900) hero.style.transform = "translate3d(0," + (y * 0.06).toFixed(1) + "px,0) scale(1.04)";
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Reveal on scroll (staggered inside each group)
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("sx-in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll(".sx-pcard, .sx-bubble, .sx-trust > div, .sx-title, .sx-split, .sx-band, .sx-hero").forEach(function (el) {
      var sib = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
      el.classList.add("sx-rev"); el.style.setProperty("--sx-i", sib % 6); io.observe(el);
    });
  } else {
    document.querySelectorAll(".sx-pcard, .sx-bubble").forEach(function (el) { el.classList.add("sx-in"); });
  }

  // Product page: description goes under the order form, with an image slider in the middle of it
  function productPage() {
    var prod = document.querySelector("yc-product.single-product");
    if (!prod || prod.dataset.sxDone) return false;
    var info = prod.querySelector("yc-product-info"), desc = info && info.querySelector(".description");
    if (!desc) return false;
    prod.dataset.sxDone = "1";
    var wrap = document.createElement("section");
    wrap.className = "sx-story";
    var head = document.createElement("h2"); head.textContent = "عن المنتج";
    wrap.appendChild(head);
    var kids = [].slice.call(desc.childNodes).filter(function (n) { return n.nodeType === 1 || (n.textContent || "").trim(); });
    if (kids.length < 2) {  // one block of text: split it by sentence
      var txt = desc.textContent.trim(), parts = txt.split(/(?<=[.!؟?])\s+/);
      kids = parts.map(function (p) { var el = document.createElement("p"); el.textContent = p; return el; });
    }
    var half = Math.ceil(kids.length / 2);
    var a = document.createElement("div"), b = document.createElement("div");
    a.className = b.className = "sx-copy";
    kids.slice(0, half).forEach(function (k) { a.appendChild(k.nodeType ? k : document.createTextNode(k)); });
    kids.slice(half).forEach(function (k) { b.appendChild(k); });
    var urls = [].slice.call(document.querySelectorAll("yc-product-media .main-image img, yc-product-media .gallery img"))
      .map(function (i) { return i.currentSrc || i.src; }).filter(function (u, i, arr) { return u && arr.indexOf(u) === i; });
    (C.storyImages || []).forEach(function (s) { urls.push(s); });
    wrap.appendChild(a);
    if (window.StrideSlider && urls.length > 1) wrap.appendChild(window.StrideSlider.build(urls));
    wrap.appendChild(b);
    desc.remove();
    prod.appendChild(wrap);
    return true;
  }
  if (!productPage()) {
    var tries = 0, t = setInterval(function () { if (productPage() || ++tries > 40) clearInterval(t); }, 250);
  }
})();
