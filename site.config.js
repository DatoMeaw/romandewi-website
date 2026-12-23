/**
 * ROMANDEWI website settings, the ONE place to edit business details and integrations.
 *
 * Rules:
 *  - Leave a value as `null` until it is real and confirmed. Anything left `null` is
 *    hidden from customers. The site never shows a placeholder as if it were real.
 *  - After editing, run `node build.js` to regenerate the site in /dist.
 *  - Everything in this file except `services` text is optional; the site adapts.
 *
 * Every value here ends up in public web pages. Do NOT put passwords, API secret keys
 * or private notes in this file. (The Web3Forms access key is public by design.)
 */
module.exports = {
  business: {
    name: 'ROMANDEWI Beauty, Spa & Wellness',
    shortName: 'ROMANDEWI',

    // Public phone number for calls, in international format, e.g. '+60 12-345 6789'.
    phone: null,
    // Public email address shown on the Visit page (can be the same inbox Web3Forms sends to).
    email: null,

    // Full street address. Fill ALL of streetAddress, locality, region, postalCode
    // to enable the address on the site and LocalBusiness structured data.
    address: {
      streetAddress: null, // e.g. 'No. 12, Jalan Example 3'
      locality: null, // city / town, e.g. 'Shah Alam'
      region: null, // state, e.g. 'Selangor'
      postalCode: null, // e.g. '40000'
      country: 'MY',
    },

    // A Google Maps (or similar) link to the real location, e.g. 'https://maps.app.goo.gl/...'.
    mapUrl: null,
    // Optional map coordinates for structured data, e.g. { lat: 3.0733, lng: 101.5185 }.
    geo: null,

    // Opening hours. Use 24-hour 'HH:MM'. Leave the whole array empty until confirmed.
    // Example: { days: ['Mo','Tu','We','Th','Fr'], opens: '10:00', closes: '20:00' }
    // Day codes: Mo Tu We Th Fr Sa Su
    openingHours: [],

    // Parking / getting-there notes, in both languages. Leave null until confirmed.
    parking: { en: null, ms: null },
    directions: { en: null, ms: null },

    // Public social profiles (full URLs), only real ones.
    social: { instagram: null, facebook: null, tiktok: null },
  },

  booking: {
    // WhatsApp number, DIGITS ONLY with country code, no '+' or spaces, e.g. '60123456789'.
    // When set, guests can open a WhatsApp draft with their selected treatment.
    whatsappNumber: null,

    // A real online booking page (e.g. a booking provider link). When set, the site
    // sends guests there; that provider shows the real availability and confirmation.
    bookingUrl: null,
    bookingProviderName: null, // e.g. 'Fresha', shown in the privacy notice

    // Web3Forms email request form. Paste the PUBLIC access key from your Web3Forms
    // dashboard. The receiving email address is set in Web3Forms, not here.
    // Until this is set, the form stays switched off.
    web3formsAccessKey: null,
    web3formsEndpoint: 'https://api.web3forms.com/submit',
  },

  // Real guest reviews only. Copy the words exactly and say where they were posted.
  // Example: { name: 'Name', text: 'Their words', rating: 5, meta: 'Urutan Badan Relaxing, Jan 2027',
  //            source: 'Google', url: 'https://...', lang: 'ms' }   (rating, meta, url, lang optional)
  reviews: {
    items: [],
    writeUrl: null, // your Google "write a review" link; adds a "Write a review" button
  },

  // Real photos of the spa. Put files in src/assets/photos/ and list them here; they appear
  // first in the gallery. Example: { file: 'room.jpg', alt: { en: 'Treatment room', ms: 'Bilik rawatan' } }
  gallery: { photos: [] },

  site: {
    // Colour scheme for the whole site: 'burgundy' (menu colours), 'rose', 'forest' or 'cocoa'.
    colorScheme: 'burgundy',
    // The final public address with https and no trailing slash, e.g. 'https://romandewi.my'.
    // Needed for the sitemap, canonical links, language alternates and social previews.
    url: null,
    // Language served at the site root ('/'): 'ms' or 'en'.
    defaultLanguage: 'ms',
    // Your hosting company (shown in the privacy notice), e.g. 'Netlify'. Null = generic wording.
    hostingProvider: null,
    // Date shown on the privacy notice. Change it whenever you change how data is handled
    // (for example when you switch on WhatsApp, the request form or a booking link).
    privacyUpdated: '2026-12-23',
  },

  // Confirmed menu. Prices in RM. The 120-minute price is the 90-minute price + RM20
  // (menu offer for all massage types); build.js checks this and stops if it doesn't match.
  offer120Addon: 20,
  services: [
    { id: 'relaxing', name: 'Urutan Badan Relaxing', prices: { 60: 99, 90: 149, 120: 169 } },
    { id: 'aromaterapi', name: 'Urutan Badan Aromaterapi', prices: { 60: 109, 90: 159, 120: 179 } },
    { id: 'tradisional', name: 'Urutan Badan Tradisional', prices: { 60: 119, 90: 169, 120: 189 } },
    { id: 'kaki-bahu-kepala', name: 'Urutan Kaki + Bahu & Kepala', prices: { 60: 69, 90: 99, 120: 119 } },
  ],
};
