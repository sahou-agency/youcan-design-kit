/* Atelier COD (cash on delivery) order form - our own markup and style.
 * AtelierCOD.mount(el, opts) renders the form into el.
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
      '<form class="atl-cod" novalidate>' +
        '<h3 class="atl-cod-title">اطلب الآن والدفع عند الاستلام</h3>' +
        (opts.productName ? '<p class="atl-cod-sub">' + esc(opts.productName) + "</p>" : "") +
        '<label class="atl-f"><input name="name" required autocomplete="name" placeholder=" "><span>الاسم الكامل</span></label>' +
        '<label class="atl-f"><input name="phone" required inputmode="tel" autocomplete="tel" placeholder=" " pattern="0[5-7][0-9]{8}"><span>رقم الهاتف (06...)</span></label>' +
        '<label class="atl-f"><input name="city" required placeholder=" "><span>المدينة</span></label>' +
        '<label class="atl-f"><input name="address" required placeholder=" "><span>العنوان الكامل</span></label>' +
        '<div class="atl-row">' +
          '<div class="atl-qty" role="group" aria-label="الكمية">' +
            '<button type="button" data-d="-1" aria-label="أنقص">−</button>' +
            '<output>1</output>' +
            '<button type="button" data-d="1" aria-label="زد">+</button></div>' +
          '<div class="atl-total"><small>المجموع</small><strong><span class="atl-sum">' + price + "</span> " + esc(cur) + "</strong></div>" +
        "</div>" +
        '<button class="atl-submit" type="submit"><span>اطلب الآن</span></button>' +
        '<p class="atl-msg" role="status" hidden></p>' +
      "</form>";

    var form = el.querySelector("form"), out = form.querySelector("output"), sum = form.querySelector(".atl-sum"), msg = form.querySelector(".atl-msg");
    var qty = 1;
    form.querySelector(".atl-qty").addEventListener("click", function (e) {
      var d = e.target.getAttribute && e.target.getAttribute("data-d");
      if (!d) return;
      qty = Math.max(1, Math.min(10, qty + Number(d)));
      out.textContent = qty; sum.textContent = Math.round(price * qty * 100) / 100;
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = [].filter.call(form.querySelectorAll("input[required]"), function (i) {
        var ok = i.checkValidity() && i.value.trim(); i.parentNode.classList.toggle("atl-bad", !ok); return !ok;
      });
      if (bad.length) { bad[0].focus(); return; }
      var data = { quantity: qty };
      [].forEach.call(form.querySelectorAll("input"), function (i) { data[i.name] = i.value.trim(); });
      function show(t) { msg.hidden = false; msg.textContent = t; }
      if (opts.demo || !opts.onSubmit) { show("هذا متجر تجريبي: لم يتم إرسال أي طلب حقيقي."); return; }
      form.classList.add("atl-busy");
      opts.onSubmit(data).then(function () { show("تم استلام طلبك، سنتصل بك قريبا."); form.reset(); })
        .catch(function () { show("حدث خطأ، حاول مرة أخرى."); })
        .then(function () { form.classList.remove("atl-busy"); });
    });
  }
  window.AtelierCOD = { mount: mount };
})();
