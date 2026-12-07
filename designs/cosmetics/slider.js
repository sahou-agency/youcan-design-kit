/* Hidaya product image slider - hand-rolled, no dependencies.
 * Scroll-snap based (swipe works natively), rounded frame, pill pagination.
 * Usage: HidayaSlider.mount(containerElement)  where container holds <img> children,
 * or let design.js auto-mount on config.gallerySelectors. */
(function () {
  "use strict";
  function mount(box) {
    if (!box || box.dataset.hdSlider) return;
    var imgs = [].slice.call(box.querySelectorAll("img"));
    if (imgs.length < 2) return;
    box.dataset.hdSlider = "1";

    var frame = document.createElement("div");
    frame.className = "hd-slider";
    var track = document.createElement("div");
    track.className = "hd-track";
    var dots = document.createElement("div");
    dots.className = "hd-pills";
    imgs.forEach(function (img, i) {
      var slide = document.createElement("div");
      slide.className = "hd-slide";
      var clone = img.cloneNode(true);
      clone.removeAttribute("srcset"); clone.removeAttribute("loading");
      slide.appendChild(clone);
      track.appendChild(slide);
      var b = document.createElement("button");
      b.type = "button"; b.setAttribute("aria-label", "صورة " + (i + 1));
      b.addEventListener("click", function () { go(i); });
      dots.appendChild(b);
    });
    frame.appendChild(track); frame.appendChild(dots);
    box.innerHTML = ""; box.appendChild(frame);

    var current = 0;
    function w() { return track.clientWidth; }
    function go(i) {
      current = Math.max(0, Math.min(imgs.length - 1, i));
      // RTL: scrollLeft is negative in modern browsers, so use scrollTo with sign
      var sign = getComputedStyle(track).direction === "rtl" ? -1 : 1;
      track.scrollTo({ left: sign * current * w(), behavior: "smooth" });
    }
    function sync() {
      current = Math.round(Math.abs(track.scrollLeft) / (w() || 1));
      [].forEach.call(dots.children, function (d, i) { d.classList.toggle("on", i === current); });
    }
    track.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    frame.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(current + 1);
      if (e.key === "ArrowRight") go(current - 1);
    });
    frame.tabIndex = 0;
    sync();
  }
  window.HidayaSlider = { mount: mount };
})();
