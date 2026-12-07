/* Hidaya (cosmetics) design - header, menu sheet, WhatsApp pill, reveal. Readable on purpose. */
(function () {
  "use strict";
  var C = Object.assign({}, window.KIT_CONFIG || {}, window.KIT_OVERRIDE || {});
  if (document.getElementById("hd-root")) return;

  function esc(t) {
    var d = document.createElement("div");
    d.textContent = t == null ? "" : String(t);
    return d.innerHTML;
  }

  var logo = C.logoUrl
    ? '<img src="' + esc(C.logoUrl) + '" alt="' + esc(C.brand) + '">'
    : '<span class="hd-word">' + esc(C.brand) + '</span><span class="hd-word-ar">' + esc(C.brandAr || "") + "</span>";

  var msgs = (C.announcements || []).map(function (m, i) {
    return '<span class="hd-note' + (i === 0 ? " on" : "") + '">' + esc(m) + "</span>";
  }).join("");

  var links = (C.menu || []).map(function (m) {
    return '<a class="hd-mlink" href="' + esc(m.href) + '"><span>' + esc(m.label) + '</span><i aria-hidden="true">‹</i></a>';
  }).join("");

  var root = document.createElement("div");
  root.id = "hd-root";
  root.innerHTML =
    '<div class="hd-top"><div class="hd-top-pill">' + msgs + "</div></div>" +
    '<header class="hd-header" role="banner">' +
      '<button class="hd-menu-btn" aria-label="القائمة" aria-expanded="false"><b></b><b></b><b></b></button>' +
      '<a class="hd-brand" href="/">' + logo + "</a>" +
      '<div class="hd-tools">' +
        '<a class="hd-ico" href="/search" aria-label="بحث"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg></a>' +
        '<a class="hd-ico" href="/cart" aria-label="السلة"><svg viewBox="0 0 24 24"><path d="M6 8h12l-1 11H7L6 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg></a>' +
      "</div>" +
    "</header>" +
    '<div class="hd-sheet" aria-hidden="true"><div class="hd-grab"></div><nav>' + links + "</nav></div>" +
    '<div class="hd-veil"></div>' +
    (C.whatsapp
      ? '<a class="hd-wa" target="_blank" rel="noopener" href="https://wa.me/' + esc(C.whatsapp) +
        '"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.3 18.8L4 20Z"/></svg><span>تواصلي معنا</span></a>'
      : "");
  document.body.insertBefore(root, document.body.firstChild);
  document.documentElement.classList.add("hd-on");
  document.documentElement.dir = "rtl";

  (C.hideSelectors || []).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (!root.contains(el)) el.setAttribute("data-hd-hidden", "");
    });
  });

  // Menu sheet
  var btn = root.querySelector(".hd-menu-btn");
  var sheet = root.querySelector(".hd-sheet");
  function toggle(open) {
    var on = typeof open === "boolean" ? open : !root.classList.contains("hd-open");
    root.classList.toggle("hd-open", on);
    btn.setAttribute("aria-expanded", on);
    sheet.setAttribute("aria-hidden", !on);
  }
  btn.addEventListener("click", function () { toggle(); });
  root.querySelector(".hd-veil").addEventListener("click", function () { toggle(false); });
  sheet.addEventListener("click", function (e) { if (e.target.closest("a")) toggle(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") toggle(false); });

  // Announcement messages fade one after another
  var items = root.querySelectorAll(".hd-note");
  if (items.length > 1) {
    var k = 0;
    setInterval(function () {
      items[k].classList.remove("on");
      k = (k + 1) % items.length;
      items[k].classList.add("on");
    }, 3800);
  }

  // Header gets a soft shadow once the page scrolls
  function onScroll() { root.classList.toggle("hd-scrolled", window.scrollY > 20); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  (C.gallerySelectors || []).forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      if (window.HidayaSlider) window.HidayaSlider.mount(el);
    });
  });
  document.querySelectorAll("[data-hd-cod]").forEach(function (el) {
    if (window.HidayaCOD) window.HidayaCOD.mount(el, {
      productName: el.getAttribute("data-name"), price: el.getAttribute("data-price"),
      currency: el.getAttribute("data-currency"), demo: el.hasAttribute("data-demo")
    });
  });

  // Gentle reveal: fade and settle from slightly smaller
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("hd-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".hd-pcard, .hd-bubble, .hd-trust div").forEach(function (c, i) {
      c.classList.add("hd-rev");
      c.style.setProperty("--hd-i", i % 4);
      io.observe(c);
    });
  }
})();
