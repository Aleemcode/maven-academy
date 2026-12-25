// Meta Pixel for the public site. The Pixel ID lives in /assets/site-config.js (window.MAVEN_META_PIXEL),
// so load this file after site-config.js. While the ID is empty, nothing loads and nothing is sent.
//
// Events sent:
//   PageView          every page that includes this file
//   InitiateCheckout  a click on any "Reserve my seat" / "Join" link (data-pay, or any link to paystack.*)
//   Purchase          /welcome, when Paystack sends the buyer back with a payment reference (once per reference)
(function () {
  var id = String(window.MAVEN_META_PIXEL || "").replace(/\D/g, "");
  if (!id) return;

  /* Meta's standard base code */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');

  fbq("init", id);
  fbq("track", "PageView");

  // Current seat price from the cohort settings (founding price before foundingUntil, Lagos time).
  function seatPrice() {
    var c = window.MAVEN_COHORT || {};
    var founding = c.foundingUntil && new Date() < new Date(c.foundingUntil + "T00:00:00+01:00");
    return Number(founding ? c.foundingPrice : c.price) || undefined;
  }
  function details() {
    var c = window.MAVEN_COHORT || {};
    return { content_name: "Maven Builder Academy " + (c.name || ""), content_category: "Course", value: seatPrice(), currency: "NGN" };
  }

  // Reserve / Join buttons: one listener catches every register link, including ones added later (e.g. the Ask Maven chat).
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !(a.hasAttribute("data-pay") || /(^|\.)paystack\./i.test(a.hostname || ""))) return;
    fbq("track", "InitiateCheckout", details());
  }, true);

  // Paystack sends buyers back to /welcome?reference=... after paying.
  if (/^\/welcome(\.html)?\/?$/.test(location.pathname)) {
    var q = new URLSearchParams(location.search);
    var ref = q.get("reference") || q.get("trxref");
    if (ref) {
      var key = "mab_px_purchase_" + ref, seen = false;
      try { seen = !!localStorage.getItem(key); localStorage.setItem(key, "1"); } catch (err) {}
      if (!seen) fbq("track", "Purchase", details(), { eventID: "paystack-" + ref });
    }
  }
})();
