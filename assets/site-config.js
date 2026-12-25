// One place to edit site-wide contact settings.
// WhatsApp number in international format, digits only (e.g. "2348012345678").
// While this is empty, every WhatsApp button on the site stays hidden.
window.MAVEN_WA = "2347031117241";

// The public "X/30 seats taken" counter stays hidden until this many seats are sold.
// Set to 0 to always show it.
window.MAVEN_SEATS_SHOW_FROM = 9999; // hidden for Cohort 2: the counter still reads Cohort 1's Paystack page

// Where "Join the next cohort" buttons point (e.g. on /warm-fusion). Keep this on the site's pricing/registration
// section so every new cohort is sold through the website. Change it here once per cohort if the page moves.
window.MAVEN_REGISTER_URL = "/#price";

// Meta Pixel (Events Manager → Maven Builder Academy dataset). Digits only. While this is empty, no Pixel loads.
// /assets/meta-pixel.js reads it and sends PageView, InitiateCheckout (register button clicks) and Purchase (/welcome).
window.MAVEN_META_PIXEL = "1145251538349272";

// Google Analytics 4 (analytics.google.com → maven-academy property → web stream "maven-web"). While this is empty, no tag loads.
// /assets/analytics.js reads it and sends page_view, begin_checkout (register button clicks) and purchase (/welcome).
window.MAVEN_GA_ID = "G-XHR6H5Z4J4";

// Cohort 2 price and register links. Change the links here and every button on the site follows.
// Before foundingUntil the founding price shows; from that date the full price shows automatically (Lagos time).
window.MAVEN_COHORT = {
  name: "Cohort 2",
  starts: "2027-01-09",
  foundingUntil: "2027-01-04",          // founding price ends at the start of 4 January
  foundingPrice: 50000,
  price: 70000,
  payUrl: "https://wa.me/2347031117241?text=Hello%20Aleem%2C%20I%20want%20to%20register%20for%20Maven%20Cohort%202.", // registration goes to WhatsApp (was https://paystack.shop/pay/mab-cohort-2)
  payUrlFull: ""        // optional: ₦70,000 page from 4 January (falls back to payUrl)
};

// Computer basics class (/computer-basics): the short recorded class people take before Builders Academy.
// Set payUrl to its Paystack page and every "Join the class" button opens it. While payUrl is empty,
// the buttons open WhatsApp with a message to Aleem (uses MAVEN_WA above).
window.MAVEN_BASICS = {
  price: 10000,
  payUrl: ""
};

// Free live taster class. The "Join the free class" buttons on the landing page show until the last session ends.
// Sign-ups are saved by /api/free-class and listed in the Facilitator page (/app/admin → Free class).
window.MAVEN_FREE_CLASS = {
  time: "5 to 6 PM, Lagos time",
  group: "",   // WhatsApp group invite link for a "Join the class WhatsApp group" button on the sign-up confirmation. Empty hides the button (people message Aleem instead).
  where: "Google Meet",
  sessions: [
    { id: "sat-19-dec", day: "Saturday", date: "19 December", starts: "2026-12-19T17:00:00+01:00", ends: "2026-12-19T18:00:00+01:00" },
    { id: "sun-20-dec", day: "Sunday", date: "20 December", starts: "2026-12-20T17:00:00+01:00", ends: "2026-12-20T18:00:00+01:00" }
  ]
};

// Firebase web app settings for the student app (/app). These are public by design; access is controlled on the server.
// Firebase console → Project settings → General → Your apps → Web app → SDK setup and configuration → Config.
window.MAVEN_FIREBASE = {
  apiKey: "AIzaSyDI9M_vUMc4QpSOerbRqgo3pX2uYwGv74E",
  authDomain: "maven-academy-eb5fb.firebaseapp.com",
  projectId: "maven-academy-eb5fb",
  storageBucket: "maven-academy-eb5fb.firebasestorage.app",
  messagingSenderId: "1054079263158",
  appId: "1:1054079263158:web:e569284d84d3fa3693a117"
};
