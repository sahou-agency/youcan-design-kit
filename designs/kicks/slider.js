/* STRIDE image slider - hand-rolled, no dependencies.
 * Cross-fade + gentle zoom, autoplay (pauses on hover/touch), swipe, arrows, progress pills.
 * StrideSlider.build(urls, {base}) returns a DOM element. */
(function () {
  "use strict";
  function build(urls, opts) {
    opts = opts || {};
    var frame = document.createElement("div");
    frame.className = "sx-slider";
    frame.setAttribute("role", "region");
    frame.setAttribute("aria-label", "معرض الصور");
    var stage = document.createElement("div");
    stage.className = "sx-stage";
    var pills = document.createElement("div");
    pills.className = "sx-pills";
    var slides = [], dots = [];
    urls.forEach(function (u, i) {
      var s = document.createElement("div");
      s.className = "sx-slide" + (i === 0 ? " on" : "");
      var im = document.createElement("img");
      im.src = u; im.alt = ""; im.loading = i === 0 ? "eager" : "lazy"; im.draggable = false;
      s.appendChild(im); stage.appendChild(s); slides.push(s);
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "صورة " + (i + 1));
      b.innerHTML = "<i></i>";
      b.addEventListener("click", function () { go(i, true); });
      pills.appendChild(b); dots.push(b);
    });
    function arrow(cls, label, d) {
      var a = document.createElement("button");
      a.type = "button"; a.className = "sx-arrow " + cls; a.setAttribute("aria-label", label);
      a.innerHTML = '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
      return a;
    }
    var next = arrow("sx-next", "التالي", "m9 5 7 7-7 7");
    var prev = arrow("sx-prev", "السابق", "m15 5-7 7 7 7");
    frame.appendChild(stage); frame.appendChild(prev); frame.appendChild(next); frame.appendChild(pills);

    var cur = 0, timer = null, paused = false, delay = opts.delay || 4200;
    function go(i, user) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle("on", k === cur); });
      dots.forEach(function (d, k) {
        d.classList.toggle("on", k === cur);
        d.style.setProperty("--sx-d", delay + "ms");
      });
      if (user) restart();
    }
    function restart() { clearInterval(timer); if (!paused && slides.length > 1) timer = setInterval(function () { go(cur + 1); }, delay); }
    // RTL layout: "next" arrow sits on the left
    next.addEventListener("click", function () { go(cur + 1, true); });
    prev.addEventListener("click", function () { go(cur - 1, true); });
    frame.addEventListener("mouseenter", function () { paused = true; frame.classList.add("hold"); clearInterval(timer); });
    frame.addEventListener("mouseleave", function () { paused = false; frame.classList.remove("hold"); restart(); });
    var x0 = null;
    frame.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    frame.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1), true);
    }, { passive: true });
    // Only run while visible (saves battery on phones)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) {
        paused = !en[0].isIntersecting; if (paused) clearInterval(timer); else restart();
      }, { threshold: 0.2 }).observe(frame);
    }
    go(0); restart();
    return frame;
  }
  window.StrideSlider = { build: build };
})();
