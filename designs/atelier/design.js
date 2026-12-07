/* Atelier design - header injection. Readable on purpose. */
(function () {
  "use strict";
  var C = Object.assign({}, window.KIT_CONFIG || {}, window.KIT_OVERRIDE || {});
  if (document.getElementById("atl-root")) return;

  function esc(t) {
    var d = document.createElement("div");
    d.textContent = t == null ? "" : String(t);
    return d.innerHTML;
  }

  var logo = C.logoUrl
    ? '<img src="' + esc(C.logoUrl) + '" alt="' + esc(C.brand) + '">'
    : '<span class="atl-wordmark">' + esc(C.brand) + "</span>";

  var links = (C.menu || []).map(function (m) {
    return '<a class="atl-link" href="' + esc(m.href) + '"><span>' + esc(m.label) + "</span></a>";
  }).join("");

  var root = document.createElement("div");
  root.id = "atl-root";
  root.innerHTML =
    '<div class="atl-bar"><div class="atl-marquee"><span>' + esc(C.announcement) +
    "</span></div></div>" +
    '<header class="atl-header" role="banner">' +
      '<button class="atl-burger" aria-label="القائمة" aria-expanded="false"><i></i><i></i></button>' +
      '<a class="atl-logo" href="/">' + logo + "</a>" +
      '<div class="atl-tools">' +
        '<a class="atl-icon" href="/cart" aria-label="السلة">' +
        '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11H6.2L5 8Zm4 0a3 3 0 0 1 6 0"/></svg></a>' +
      "</div>" +
    "</header>" +
    '<nav class="atl-drawer" aria-hidden="true">' + links + "</nav>" +
    '<div class="atl-scrim"></div>' +
    (C.whatsapp
      ? '<a class="atl-wa" target="_blank" rel="noopener" aria-label="WhatsApp" href="https://wa.me/' +
        esc(C.whatsapp) + '"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20Z"/></svg></a>'
      : "");

  document.body.insertBefore(root, document.body.firstChild);
  document.documentElement.classList.add("atl-on");
  document.documentElement.dir = "rtl";

  (C.hideSelectors || []).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (!root.contains(el)) el.setAttribute("data-atl-hidden", "");
    });
  });

  // Drawer
  var burger = root.querySelector(".atl-burger");
  var drawer = root.querySelector(".atl-drawer");
  var scrim = root.querySelector(".atl-scrim");
  function toggle(open) {
    var on = typeof open === "boolean" ? open : !root.classList.contains("atl-open");
    root.classList.toggle("atl-open", on);
    burger.setAttribute("aria-expanded", on);
    drawer.setAttribute("aria-hidden", !on);
  }
  burger.addEventListener("click", function () { toggle(); });
  scrim.addEventListener("click", function () { toggle(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });

  // Shrink on scroll
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      root.classList.toggle("atl-scrolled", window.scrollY > 40);
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Product image slider: mount on the theme's gallery containers
  (C.gallerySelectors || []).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (window.AtelierSlider) window.AtelierSlider.mount(el);
    });
  });

  // COD form: mount into any element with data-atl-cod (set price/name as data attributes)
  document.querySelectorAll("[data-atl-cod]").forEach(function (el) {
    if (window.AtelierCOD) window.AtelierCOD.mount(el, {
      productName: el.getAttribute("data-name"), price: el.getAttribute("data-price"),
      currency: el.getAttribute("data-currency"), demo: el.hasAttribute("data-demo")
    });
  });

  // Reveal-on-scroll for product cards (our own signature: soft rise + stagger)
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("atl-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    var cards = document.querySelectorAll(".atl-pcard, .product-card, .product-item, [class*='product-card']");
    cards.forEach(function (c, i) {
      c.classList.add("atl-card");
      c.style.setProperty("--atl-i", i % 4);
      io.observe(c);
    });
  }
})();
