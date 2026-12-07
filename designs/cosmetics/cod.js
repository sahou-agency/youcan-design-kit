/* Hidaya COD (cash on delivery) order form - our own markup and style.
 * HidayaCOD.mount(el, opts) renders the form into el.
 * opts: { productName, price, currency, demo, onSubmit(data) -> Promise }
 * - demo:true shows a "test store, no real order" message instead of sending.
 * - Real stores: pass onSubmit and connect it to YouCan's order API / SDK for that store
 *   (not wired by default, see README "COD form"). */
(function () {
  "use strict";
  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : t; return d.innerHTML; }

  function mount(el, opts) {
    opts = opts || {};
    var cur = opts.currency || "د.م";
    var price = Number(opts.price) || 0;
    el.innerHTML =
      '<form class="hd-cod" novalidate>' +
        '<h3 class="hd-cod-title">اطلبي الآن والدفع عند الاستلام</h3>' +
        (opts.productName ? '<p class="hd-cod-sub">' + esc(opts.productName) + "</p>" : "") +
        '<label class="hd-f"><input name="name" required autocomplete="name" placeholder=" "><span>الاسم الكامل</span></label>' +
        '<label class="hd-f"><input name="phone" required inputmode="tel" autocomplete="tel" placeholder=" " pattern="0[5-7][0-9]{8}"><span>رقم الهاتف (06...)</span></label>' +
        '<label class="hd-f"><input name="city" required placeholder=" "><span>المدينة</span></label>' +
        '<label class="hd-f"><input name="address" required placeholder=" "><span>العنوان الكامل</span></label>' +
        '<div class="hd-row">' +
          '<div class="hd-qty" role="group" aria-label="الكمية">' +
            '<button type="button" data-d="-1" aria-label="أنقص">−</button>' +
            '<output>1</output>' +
            '<button type="button" data-d="1" aria-label="زد">+</button></div>' +
          '<div class="hd-total"><small>المجموع</small><strong><span class="hd-sum">' + price + "</span> " + esc(cur) + "</strong></div>" +
        "</div>" +
        '<button class="hd-submit" type="submit"><span>اطلبي الآن</span></button>' +
        '<p class="hd-msg" role="status" hidden></p>' +
      "</form>";

    var form = el.querySelector("form"), out = form.querySelector("output"), sum = form.querySelector(".hd-sum"), msg = form.querySelector(".hd-msg");
    var qty = 1;
    form.querySelector(".hd-qty").addEventListener("click", function (e) {
      var d = e.target.getAttribute && e.target.getAttribute("data-d");
      if (!d) return;
      qty = Math.max(1, Math.min(10, qty + Number(d)));
      out.textContent = qty; sum.textContent = Math.round(price * qty * 100) / 100;
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = [].filter.call(form.querySelectorAll("input[required]"), function (i) {
        var ok = i.checkValidity() && i.value.trim(); i.parentNode.classList.toggle("hd-bad", !ok); return !ok;
      });
      if (bad.length) { bad[0].focus(); return; }
      var data = { quantity: qty };
      [].forEach.call(form.querySelectorAll("input"), function (i) { data[i.name] = i.value.trim(); });
      function show(t) { msg.hidden = false; msg.textContent = t; }
      if (opts.demo || !opts.onSubmit) { show("هذا متجر تجريبي: لم يتم إرسال أي طلب حقيقي."); return; }
      form.classList.add("hd-busy");
      opts.onSubmit(data).then(function () { show("تم استلام طلبك، سنتصل بك قريبا."); form.reset(); })
        .catch(function () { show("حدث خطأ، حاول مرة أخرى."); })
        .then(function () { form.classList.remove("hd-busy"); });
    });
  }
  window.HidayaCOD = { mount: mount };
})();
