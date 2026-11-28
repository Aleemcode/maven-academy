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

// Cohort 2 price and payment links. Change the Paystack links here and every button on the site follows.
// Before foundingUntil the founding price shows; from that date the full price shows automatically (Lagos time).
window.MAVEN_COHORT = {
  name: "Cohort 2",
  starts: "2027-01-09",
  foundingUntil: "2027-01-04",          // founding price ends at the start of 4 January
  foundingPrice: 50000, foundingSplit: 25000,
  price: 70000, split: 35000,
  payUrl: "https://paystack.shop/pay/maven-cohort-2",              // DUMMY: ₦50,000 founding page
  paySplitUrl: "https://paystack.shop/pay/maven-cohort-2-part",    // DUMMY: ₦25,000 (first of two parts)
  payUrlFull: "",       // optional: ₦70,000 page from 4 January (falls back to payUrl)
  paySplitUrlFull: ""   // optional: ₦35,000 part page from 4 January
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
