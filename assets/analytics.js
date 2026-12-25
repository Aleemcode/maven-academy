// Google Analytics 4 for the public site. The measurement ID lives in /assets/site-config.js (window.MAVEN_GA_ID),
// so load this file after site-config.js. While the ID is empty, nothing loads and nothing is sent.
//
// Events sent (the same moments the Meta Pixel tracks in /assets/meta-pixel.js):
//   page_view       every page that includes this file (sent by gtag's config)
//   begin_checkout  a click on any "Reserve my seat" / "Join" link (data-pay, or any link to paystack.*)
//   purchase        /welcome, when Paystack sends the buyer back with a payment reference (once per reference)
(function () {
  var id = String(window.MAVEN_GA_ID || "").trim();
  if (!/^G-[A-Z0-9]+$/i.test(id)) return;

  /* Google's standard gtag.js snippet */
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", id);

  // Current seat price from the cohort settings (founding price before foundingUntil, Lagos time).
  function seatPrice() {
    var c = window.MAVEN_COHORT || {};
    var founding = c.foundingUntil && new Date() < new Date(c.foundingUntil + "T00:00:00+01:00");
    return Number(founding ? c.foundingPrice : c.price) || undefined;
  }
  function item() {
    var c = window.MAVEN_COHORT || {};
    return { item_id: "mab-" + String(c.name || "cohort").toLowerCase().replace(/\s+/g, "-"), item_name: "Maven Builder Academy " + (c.name || ""), item_category: "Course", price: seatPrice(), quantity: 1 };
  }

  // Reserve / Join buttons: one listener catches every register link, including ones added later (e.g. the Ask Maven chat).
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !(a.hasAttribute("data-pay") || /(^|\.)paystack\./i.test(a.hostname || ""))) return;
    gtag("event", "begin_checkout", { currency: "NGN", value: seatPrice(), items: [item()], transport_type: "beacon" });
  }, true);

  // Paystack sends buyers back to /welcome?reference=... after paying.
  if (/^\/welcome(\.html)?\/?$/.test(location.pathname)) {
    var q = new URLSearchParams(location.search);
    var ref = q.get("reference") || q.get("trxref");
    if (ref) {
      var key = "mab_ga_purchase_" + ref, seen = false;
      try { seen = !!localStorage.getItem(key); localStorage.setItem(key, "1"); } catch (err) {}
      if (!seen) gtag("event", "purchase", { transaction_id: "paystack-" + ref, currency: "NGN", value: seatPrice(), items: [item()] });
    }
  }
})();
