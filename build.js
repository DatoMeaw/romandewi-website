#!/usr/bin/env node
/**
 * ROMANDEWI static site builder. No dependencies: needs only Node.js 18+.
 *
 *   node build.js          -> builds the real site into ./dist
 *   node build.js --test   -> builds a LOCAL TEST copy into ./.test-build with fake
 *                             WhatsApp/form settings and a local mock form endpoint.
 *                             Never deploy .test-build.
 *   node build.js --demo   -> builds ./.demo-build: the real site plus clearly labelled
 *                             sample review cards, for showing the layout. Never deploy it.
 *   node build.js --github <repository-name> -> builds ./docs for GitHub Pages (client preview,
 *                                 hidden from search engines)
 *   node build.js --relative -> builds ./share-build with relative links to explicit
 *                             index.html files, for hosts that serve the site from a
 *                             sub-folder or a preview link (e.g. a shared Claude link).
 */
'use strict';
const fs = require('fs');
const path = require('path');

const TEST = process.argv.includes('--test');
const DEMO = process.argv.includes('--demo');
const PAGES_AT = process.argv.indexOf('--github') > -1 ? '/' + (process.argv[process.argv.indexOf('--github') + 1] || '').replace(/^\/|\/$/g, '') : null; // repository name
const RELATIVE = process.argv.includes('--relative') || PAGES_AT !== null;
const ROOT = __dirname;


// Fresh copy of the config each build.
const cfgArg = process.argv.indexOf('--config');
const cfgPath = cfgArg > -1 ? path.resolve(process.argv[cfgArg + 1]) : './site.config.js';
const cfg = structuredClone(require(cfgPath));
const OUT_OVERRIDE = process.argv.indexOf('--out');
const OUT = OUT_OVERRIDE > -1 ? path.resolve(process.argv[OUT_OVERRIDE + 1]) : path.join(ROOT, TEST ? '.test-build' : DEMO ? '.demo-build' : PAGES_AT !== null ? 'docs' : RELATIVE ? 'share-build' : 'dist');
if (TEST) {
  // Fake values for local testing only. 60000000000 is not a real WhatsApp number.
  cfg.booking.whatsappNumber = '60000000000';
  cfg.booking.web3formsAccessKey = 'TEST-ACCESS-KEY';
  cfg.booking.web3formsEndpoint = '/__mock/web3forms';
}
const T = { en: require('./src/content/en.js'), ms: require('./src/content/ms.js') };
const { X } = require('./src/pages.js');
const LANGS = ['en', 'ms'];
for (const l of LANGS) { Object.assign(T[l].slugs, X[l].slugs); Object.assign(T[l].nav, X[l].nav); }
const PAGES = ['home', 'menu', ...cfg.services.map((s) => 't-' + s.id), 'about', 'gallery', 'reviews', 'journal', 'j-choose', 'j-first', 'j-after', 'visit', 'faq', 'booking', 'privacy'];
const FOOT = ['menu', 'about', 'gallery', 'reviews', 'journal', 'visit', 'faq', 'booking', 'privacy'];
const SCHEMES = { burgundy: '#4e0f21', rose: '#7b2f45', forest: '#22382c', cocoa: '#3d271f' };
const DURS = [60, 90, 120];

/* ---------- validation ---------- */
for (const s of cfg.services) {
  for (const d of DURS) if (!Number.isInteger(s.prices[d])) throw new Error(`Missing ${d}-minute price for ${s.name}`);
  if (s.prices[120] !== s.prices[90] + cfg.offer120Addon) {
    throw new Error(`${s.name}: 120-minute price RM${s.prices[120]} is not the 90-minute price RM${s.prices[90]} + RM${cfg.offer120Addon}`);
  }
}
const B = cfg.business;
const BK = cfg.booking;
const SITE = cfg.site;
const SCHEME = SITE.colorScheme || 'burgundy';
if (!SCHEMES[SCHEME]) throw new Error('site.colorScheme must be one of: ' + Object.keys(SCHEMES).join(', '));
if (SITE.url) SITE.url = SITE.url.replace(/\/+$/, '');
if (BK.whatsappNumber && !/^\d{8,15}$/.test(BK.whatsappNumber)) throw new Error('booking.whatsappNumber must be digits only, with country code (e.g. 60123456789)');
for (const k of ['bookingUrl', 'mapUrl']) {
  const v = k === 'mapUrl' ? B.mapUrl : BK.bookingUrl;
  if (v && !/^https:\/\//.test(v)) throw new Error(`${k} must start with https://`);
}

/* ---------- helpers ---------- */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const minPrice = Math.min(...cfg.services.flatMap((s) => DURS.map((d) => s.prices[d])));
const maxPrice = Math.max(...cfg.services.flatMap((s) => DURS.map((d) => s.prices[d])));
const addr = B.address || {};
const hasAddress = !!(addr.streetAddress && addr.locality && addr.region && addr.postalCode);
const hasHours = Array.isArray(B.openingHours) && B.openingHours.length > 0;
const has = {
  whatsapp: !!BK.whatsappNumber,
  form: !!BK.web3formsAccessKey,
  bookingUrl: !!BK.bookingUrl,
  phone: !!B.phone,
  email: !!B.email,
};
const anyBooking = has.whatsapp || has.form || has.bookingUrl;
const anyContact = has.whatsapp || has.phone || has.email;
const waLink = has.whatsapp ? `https://wa.me/${BK.whatsappNumber}` : null;
const telHref = has.phone ? `tel:${B.phone.replace(/[^\d+]/g, '')}` : null;

const urlFor = (lang, page) => {
  const slug = T[lang].slugs[page];
  return `/${lang}/${slug ? slug + '/' : ''}`;
};
const abs = (p) => (SITE.url ? SITE.url + p : null);

function ctx(lang) {
  const t = T[lang];
  const x = {
    lang,
    hasWhatsapp: has.whatsapp,
    hasForm: has.form,
    hasBookingUrl: has.bookingUrl,
    hasContact: anyContact,
    hostingProvider: SITE.hostingProvider ? esc(SITE.hostingProvider) : null,
    bookingProviderName: BK.bookingProviderName ? esc(BK.bookingProviderName) : null,
    locality: hasAddress ? addr.locality : null,
    href: (p) => urlFor(lang, p),
  };
  x.contactSentence = anyContact ? t.faq.contactYes(urlFor(lang, 'visit')) : t.faq.contactNo;
  const list = [];
  if (has.phone) list.push(`<a href="${telHref}">${esc(B.phone)}</a>`);
  if (has.email) list.push(`<a href="mailto:${esc(B.email)}">${esc(B.email)}</a>`);
  if (has.whatsapp) list.push(`<a href="${waLink}" target="_blank" rel="noopener">WhatsApp ${t.newTab}</a>`);
  x.contactList = list.join(', ');
  x.contactSentencePrivacy = t.privacy.who(x);
  return x;
}

/* ---------- SVG pieces ---------- */
const leafMark = `<svg class="mark" viewBox="0 0 24 32" aria-hidden="true" focusable="false"><path d="M4 30C4 16 10 6 22 2c0 13-6 22-18 28z" fill="currentColor"/><path d="M5 29C9 20 13 13 19 6" fill="none" stroke="var(--cream)" stroke-width="1.2" stroke-linecap="round"/></svg>`;

const sprig = (cls = '') => `<svg class="sprig ${cls}" viewBox="0 0 220 120" aria-hidden="true" focusable="false">
  <path d="M6 112C60 96 120 70 212 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  <g fill="none" stroke="currentColor" stroke-width="1.2">
    <path d="M52 98c-4-16 4-28 18-34-2 16-8 27-18 34z"/>
    <path d="M58 94c14 4 26 0 34-12-14-2-26 2-34 12z"/>
    <path d="M104 72c-2-17 7-28 22-32-3 16-10 26-22 32z"/>
    <path d="M110 68c14 5 27 2 36-9-14-3-27 0-36 9z"/>
    <path d="M156 42c0-15 9-25 23-27-4 14-11 23-23 27z"/>
    <path d="M162 39c13 3 24 0 31-9-12-3-23-1-31 9z"/>
  </g>
</svg>`;

// "Breathing timeline": the visual thread of the ROMANDEWI Pause.
const pauseLine = (t) => `<div class="pause-line" aria-hidden="true">
  <div class="pause-line__track"><span class="pause-line__breath"></span></div>
  <ol class="pause-line__marks">
    <li style="--at:50%"><span>60</span></li>
    <li style="--at:75%"><span>90</span></li>
    <li style="--at:100%"><span>120 ${t.min}</span></li>
  </ol>
</div>`;

/* ---------- components ---------- */
function serviceCard(lang, s, headingLevel = 3, heading = '') {
  const t = T[lang];
  const h = `h${headingLevel}`;
  const def = 90;
  const book = urlFor(lang, 'booking');
  const opts = DURS.map((d) => `
        <input class="dur__input" type="radio" id="${s.id}-${d}" name="dur-${s.id}" value="${d}" data-price="${s.prices[d]}" data-label="${t.minLong[d]}" ${d === def ? 'checked' : ''}>
        <label class="dur__opt" for="${s.id}-${d}"><span class="dur__min">${d}</span> <span class="dur__unit">${t.min}</span>${d === 120 ? `<span class="dur__tag">${t.offerTag}</span>` : ''}</label>`).join('');
  return `<article class="svc" data-svc="${s.id}" data-book-base="${book}" aria-labelledby="svc-${s.id}">
    <${h} class="svc__name" id="svc-${s.id}">${esc(heading || s.name)}</${h}>
    ${heading ? '' : `<p class="svc__desc">${esc(t.services[s.id])}</p>`}
    <fieldset class="dur">
      <legend class="visually-hidden">${esc(t.durationFor(s.name))}</legend>
      <div class="dur__opts">${opts}
      </div>
    </fieldset>
    <div class="svc__breath" aria-hidden="true"><span style="--w:${(def / 120) * 100}%"></span></div>
    <div class="svc__foot">
      <p class="svc__price"><span class="visually-hidden">${t.priceFor}: </span><output class="svc__amount" aria-live="polite">RM${s.prices[def]}</output> <span class="svc__for">${t.minLong[def]}</span></p>
      <a class="btn btn--small svc__book" href="${book}?service=${s.id}&amp;duration=${def}">${t.bookThisShort}<span class="visually-hidden">: ${esc(s.name)}</span></a>
    </div>
  </article>`;
}

function priceTable(lang, caption) {
  const t = T[lang];
  return `<div class="table-wrap" role="region" aria-label="${esc(caption)}" tabindex="0">
  <table class="price-table">
    <caption class="visually-hidden">${esc(caption)}</caption>
    <thead><tr><th scope="col">${t.menu.colName}</th>${DURS.map((d) => `<th scope="col">${t.minLong[d]}</th>`).join('')}</tr></thead>
    <tbody>
${cfg.services.map((s) => `      <tr><th scope="row">${esc(s.name)}</th>${DURS.map((d) => `<td>RM${s.prices[d]}</td>`).join('')}</tr>`).join('\n')}
    </tbody>
  </table>
</div>`;
}

function offerTable(lang) {
  const t = T[lang];
  const c = t.home.offerCol;
  return `<div class="table-wrap" role="region" aria-label="${esc(t.home.offerTableCaption)}" tabindex="0">
  <table class="offer-table">
    <caption class="visually-hidden">${esc(t.home.offerTableCaption)}</caption>
    <thead><tr><th scope="col">${c.name}</th><th scope="col">${c.p90}</th><th scope="col">${c.add}</th><th scope="col">${c.p120}</th></tr></thead>
    <tbody>
${cfg.services.map((s) => `      <tr><th scope="row">${esc(s.name)}</th><td>RM${s.prices[90]}</td><td>+ RM${cfg.offer120Addon}</td><td><strong>RM${s.prices[120]}</strong></td></tr>`).join('\n')}
    </tbody>
  </table>
</div>`;
}

function hoursList(lang) {
  const t = T[lang].visit;
  return `<dl class="hours">${B.openingHours.map((h) => `<div><dt>${h.days.map((d) => t.days[d]).join(', ')}</dt><dd>${h.closed ? t.closed : `${esc(h.opens)} – ${esc(h.closes)}`}</dd></div>`).join('')}</dl>`;
}

function addressBlock() {
  return `<address class="addr">${esc(addr.streetAddress)}<br>${esc(addr.postalCode)} ${esc(addr.locality)}<br>${esc(addr.region)}, Malaysia</address>`;
}

function contactLinks(lang) {
  const t = T[lang];
  const items = [];
  if (has.whatsapp) items.push(`<li><a class="contact-link" href="${waLink}" target="_blank" rel="noopener" aria-label="${esc(t.visit.whatsappLabel)}">${t.visit.whatsapp}</a></li>`);
  if (has.phone) items.push(`<li><a class="contact-link" href="${telHref}">${t.visit.call}: ${esc(B.phone)}</a></li>`);
  if (has.email) items.push(`<li><a class="contact-link" href="mailto:${esc(B.email)}">${t.visit.emailUs}: ${esc(B.email)}</a></li>`);
  for (const [k, v] of Object.entries(B.social || {})) {
    if (v) items.push(`<li><a class="contact-link" href="${esc(v)}" target="_blank" rel="noopener">${k[0].toUpperCase() + k.slice(1)} <span class="visually-hidden">${t.newTab}</span></a></li>`);
  }
  return items.length ? `<ul class="contact-list">${items.join('')}</ul>` : '';
}

// Compact visit/contact block for the homepage. Only real details are shown.
function contactBlock(lang) {
  const t = T[lang];
  const parts = [];
  if (hasAddress) {
    parts.push(`<div class="info"><h3>${t.visit.address}</h3>${addressBlock()}${B.mapUrl ? `<p><a href="${esc(B.mapUrl)}" target="_blank" rel="noopener">${t.visit.openMap} <span class="visually-hidden">${t.visit.mapNewTab}</span></a></p>` : ''}</div>`);
  }
  if (hasHours) parts.push(`<div class="info"><h3>${t.visit.hours}</h3>${hoursList(lang)}</div>`);
  if (anyContact) parts.push(`<div class="info"><h3>${t.visit.contact}</h3>${contactLinks(lang)}</div>`);
  if (!parts.length) {
    return `<div class="notice notice--soft"><p>${t.contactBlock.pending}</p></div>`;
  }
  return `<div class="info-grid">${parts.join('')}</div><p><a class="link-arrow" href="${urlFor(lang, 'visit')}">${t.contactBlock.seeVisit}</a></p>`;
}

/* ---------- structured data ---------- */
function jsonLd(lang) {
  // Only when the real details needed for a local business listing are configured.
  if (!hasAddress || !(has.phone || SITE.url)) return '';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'DaySpa',
    name: B.name,
    address: {
      '@type': 'PostalAddress',
      streetAddress: addr.streetAddress,
      addressLocality: addr.locality,
      addressRegion: addr.region,
      postalCode: addr.postalCode,
      addressCountry: addr.country || 'MY',
    },
    priceRange: `RM${minPrice}–RM${maxPrice}`,
    currenciesAccepted: 'MYR',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: T[lang].menu.h1,
      itemListElement: cfg.services.flatMap((s) => DURS.map((d) => ({
        '@type': 'Offer',
        name: `${s.name} (${T[lang].minLong[d]})`,
        price: String(s.prices[d]),
        priceCurrency: 'MYR',
        itemOffered: { '@type': 'Service', name: s.name },
      }))),
    },
  };
  if (SITE.url) { data.url = abs(urlFor(lang, 'home')); data['@id'] = SITE.url + '/#business'; }
  if (has.phone) data.telephone = B.phone;
  if (has.email) data.email = B.email;
  if (B.geo && typeof B.geo.lat === 'number') data.geo = { '@type': 'GeoCoordinates', latitude: B.geo.lat, longitude: B.geo.lng };
  if (B.mapUrl) data.hasMap = B.mapUrl;
  const dayMap = { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' };
  if (hasHours) {
    data.openingHoursSpecification = B.openingHours.filter((h) => !h.closed).map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => dayMap[d]),
      opens: h.opens,
      closes: h.closes,
    }));
  }
  const same = Object.values(B.social || {}).filter(Boolean);
  if (same.length) data.sameAs = same;
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
}

/* ---------- layout ---------- */
function layout(lang, page, { title, description, body, bodyClass = '', extraHead = '', noindex = false }) {
  const t = T[lang];
  const other = lang === 'en' ? 'ms' : 'en';
  const here = urlFor(lang, page);
  const there = urlFor(other, page);
  const navItems = ['menu', 'about', 'gallery', 'reviews', 'journal', 'visit', 'faq']
    .map((p) => `<li><a href="${urlFor(lang, p)}"${p === page || (p === 'menu' && page.startsWith('t-')) || (p === 'journal' && page.startsWith('j-')) ? ' aria-current="page"' : ''}>${t.nav[p]}</a></li>`)
    .join('');
  const alt = SITE.url
    ? `<link rel="canonical" href="${abs(here)}">
  <link rel="alternate" hreflang="${T.en.htmlLang}" href="${abs(urlFor('en', page))}">
  <link rel="alternate" hreflang="${T.ms.htmlLang}" href="${abs(urlFor('ms', page))}">
  <link rel="alternate" hreflang="x-default" href="${abs(urlFor(SITE.defaultLanguage, page))}">
  <meta property="og:url" content="${abs(here)}">
  <meta property="og:image" content="${abs('/assets/og-image.png')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="ROMANDEWI Beauty, Spa &amp; Wellness">`
    : '';
  const bookHref = urlFor(lang, 'booking');
  const footerContact = [];
  if (hasAddress) footerContact.push(addressBlock());
  const fl = contactLinks(lang);
  if (fl) footerContact.push(fl);
  if (!footerContact.length) footerContact.push(`<p>${t.contactBlock.pending}</p>`);

  return `<!DOCTYPE html>
<html lang="${t.htmlLang}" class="no-js" data-scheme="${SCHEME}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  ${noindex ? '<meta name="robots" content="noindex">' : ''}
  ${TEST || DEMO || PAGES_AT !== null ? '<meta name="robots" content="noindex, nofollow">' : ''}
  <meta name="theme-color" content="${SCHEMES[SCHEME]}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(B.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:locale" content="${t.ogLocale}">
  <meta property="og:locale:alternate" content="${T[other].ogLocale}">
  <meta name="twitter:card" content="summary_large_image">
  ${alt}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
  ${extraHead}
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">${t.skip}</a>
  ${DEMO ? '<div class="test-banner" role="note">Preview copy: sample review cards are layout placeholders, not real reviews.</div>' : ''}
  ${TEST ? '<div class="test-banner" role="note">LOCAL TEST BUILD: fake WhatsApp number and mock form endpoint. Do not deploy.</div>' : ''}
  <header class="site-header">
    <div class="wrap site-header__inner">
      <a class="brand" href="${urlFor(lang, 'home')}" aria-label="ROMANDEWI Beauty, Spa &amp; Wellness, ${t.nav.home}">
        <span class="brand__word">ROMANDEW<span class="brand__i">I${leafMark}</span></span>
        <span class="brand__tag">${t.tagline}</span>
      </a>
      <nav class="site-nav" aria-label="${t.mainNav}">
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-list" data-open-label="${t.menuButton}" data-close-label="${t.closeMenu}">
          <span class="nav-toggle__bars" aria-hidden="true"></span><span class="nav-toggle__text">${t.menuButton}</span>
        </button>
        <ul class="nav-list" id="nav-list">${navItems}</ul>
      </nav>
      <a class="lang-switch" href="${there}" hreflang="${T[other].htmlLang}" lang="${T[other].htmlLang}" aria-label="${esc(t.switchLabel)}">${other === 'ms' ? 'BM' : 'EN'}</a>
      ${page === 'booking' ? '' : `<a class="btn header-book" href="${bookHref}">${t.bookNow}</a>`}
    </div>
  </header>

  <main id="main" tabindex="-1">
${body}
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <p class="brand brand--footer"><span class="brand__word">ROMANDEW<span class="brand__i">I${leafMark}</span></span><span class="brand__tag">${t.tagline}</span></p>
        <p class="footer-note">${t.footer.noteRequest}</p>
      </div>
      <nav aria-label="${t.footer.explore}">
        <h2 class="footer-h">${t.footer.explore}</h2>
        <ul class="footer-links">
          ${FOOT.map((p) => `<li><a href="${urlFor(lang, p)}"${p === page ? ' aria-current="page"' : ''}>${t.nav[p]}</a></li>`).join('')}
        </ul>
      </nav>
      <div>
        <h2 class="footer-h">${t.footer.visitHead}</h2>
        ${footerContact.join('')}
      </div>
      <div>
        <h2 class="footer-h">${t.footer.langHead}</h2>
        <ul class="footer-links">
          <li><a href="${urlFor('en', page)}" hreflang="en-MY" lang="en-MY"${lang === 'en' ? ' aria-current="true"' : ''}>English</a></li>
          <li><a href="${urlFor('ms', page)}" hreflang="ms-MY" lang="ms-MY"${lang === 'ms' ? ' aria-current="true"' : ''}>Bahasa Malaysia</a></li>
        </ul>
      </div>
    </div>
    <div class="wrap footer-base"><p>${t.footer.rights(new Date().getFullYear())}</p></div>
  </footer>

  ${page === 'booking' ? '' : `<div class="mobile-book"><a class="btn btn--block" href="${bookHref}">${t.bookNow}<span class="mobile-book__from"> · RM${minPrice}+</span></a></div>`}
  <script src="/assets/app.js" defer></script>
</body>
</html>
`;
}

/* ---------- pages ---------- */
function pageHeader(eyebrow, h1, lead) {
  return `<section class="page-head">
    <div class="wrap">
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${h1}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    ${sprig('sprig--head')}
  </section>`;
}

function pageBooking(lang) {
  const t = T[lang];
  const b = t.booking;
  const privacy = urlFor(lang, 'privacy');
  const req = `<span class="req">(${b.required})</span>`;
  const opt = `<span class="opt">(${b.optional})</span>`;
  const methods = [];
  if (has.whatsapp) methods.push('whatsapp');
  if (has.form) methods.push('email');
  const requestable = methods.length > 0;

  const liveBlock = has.bookingUrl
    ? `<div class="notice notice--live">
        <h2>${b.liveTitle}</h2>
        <p>${esc(b.liveBody(BK.bookingProviderName))}</p>
        <p><a class="btn" href="${esc(BK.bookingUrl)}" target="_blank" rel="noopener">${b.liveCta} <span class="visually-hidden">${b.liveNewTab}</span></a></p>
        ${requestable ? `<p>${b.orRequest}</p>` : ''}
      </div>`
    : '';
  const inactiveBlock = !anyBooking
    ? `<div class="notice notice--warn" role="status">
        <h2>${b.inactiveTitle}</h2>
        <p>${b.inactiveBody}</p>
      </div>`
    : '';

  const svcOpts = cfg.services.map((s) => `
          <div class="choice">
            <input type="radio" name="service" id="bk-${s.id}" value="${s.id}" required>
            <label for="bk-${s.id}"><span class="choice__title">${esc(s.name)}</span><span class="choice__meta">${esc(t.services[s.id])}</span><span class="choice__meta">RM${s.prices[60]} · RM${s.prices[90]} · RM${s.prices[120]}</span></label>
          </div>`).join('');
  const durOpts = DURS.map((d) => `
          <div class="choice choice--dur">
            <input type="radio" name="duration" id="bk-dur-${d}" value="${d}" required>
            <label for="bk-dur-${d}"><span class="choice__title">${t.minLong[d]}</span><span class="choice__price" data-dur-price="${d}"></span>${d === 120 ? `<span class="badge">${t.offerTag}: + RM${cfg.offer120Addon}</span>` : ''}</label>
          </div>`).join('');

  const methodOpts = methods.map((m) => `
          <div class="choice">
            <input type="radio" name="method" id="bk-m-${m}" value="${m}" required${methods.length === 1 ? ' checked' : ''}>
            <label for="bk-m-${m}"><span class="choice__title">${m === 'whatsapp' ? b.methodWhatsapp : b.methodEmail}</span><span class="choice__meta">${m === 'whatsapp' ? b.methodWhatsappHint : b.methodEmailHint}</span></label>
          </div>`).join('');

  const data = {
    lang,
    locale: t.htmlLang,
    services: cfg.services,
    addon: cfg.offer120Addon,
    whatsapp: has.whatsapp ? BK.whatsappNumber : null,
    form: has.form ? { key: BK.web3formsAccessKey, endpoint: BK.web3formsEndpoint } : null,
    minLong: t.minLong,
    s: Object.fromEntries(Object.entries(b).filter(([, v]) => typeof v === 'string')),
  };

  const requestSteps = requestable ? `
      <fieldset class="step" id="step-when">
        <legend><span class="step__n">3</span> ${b.step3}</legend>
        <p class="hint" id="when-hint">${b.step3Hint}</p>
        <div class="field-row">
          <div class="field">
            <label for="bk-date">${b.date} ${req}</label>
            <input type="date" id="bk-date" name="date" required aria-describedby="when-hint">
          </div>
          <div class="field">
            <label for="bk-time">${b.time} ${req}</label>
            <input type="time" id="bk-time" name="time" step="900" required aria-describedby="when-hint">
          </div>
        </div>
      </fieldset>

      <fieldset class="step" id="step-method">
        <legend><span class="step__n">4</span> ${b.step4}</legend>
        <div class="choices choices--two" id="bk-method-group">${methodOpts}
        </div>

        ${has.whatsapp ? `<div class="method-panel" data-method-panel="whatsapp" hidden>
          <p class="hint">${b.whatsappPrivacy(privacy)}</p>
        </div>` : ''}

        ${has.form ? `<div class="method-panel" data-method-panel="email" hidden>
          <h3 class="step__sub">${b.contactTitle}</h3>
          <p class="hint" id="contact-hint">${b.contactHint}</p>
          <div class="field">
            <label for="bk-name">${b.name} ${req}</label>
            <input type="text" id="bk-name" name="name" autocomplete="name" maxlength="80">
          </div>
          <div class="field-row">
            <div class="field">
              <label for="bk-phone">${b.phone}</label>
              <input type="tel" id="bk-phone" name="phone" autocomplete="tel" inputmode="tel" maxlength="25" aria-describedby="contact-hint phone-hint">
              <p class="hint" id="phone-hint">${b.phoneHint}</p>
            </div>
            <div class="field">
              <label for="bk-email">${b.email}</label>
              <input type="email" id="bk-email" name="email" autocomplete="email" maxlength="120" aria-describedby="contact-hint">
            </div>
          </div>
          <div class="field">
            <label for="bk-note">${b.note} ${opt}</label>
            <textarea id="bk-note" name="note" rows="3" maxlength="300" aria-describedby="note-hint"></textarea>
            <p class="hint" id="note-hint">${b.noteHint}</p>
          </div>
          <div class="field field--check">
            <input type="checkbox" id="bk-consent" name="consent" value="yes">
            <label for="bk-consent">${b.consent(privacy)} ${req}</label>
          </div>
          <div class="hp" aria-hidden="true">
            <label for="bk-botcheck">Leave this box unticked</label>
            <input type="checkbox" id="bk-botcheck" name="botcheck" tabindex="-1" autocomplete="off">
          </div>
        </div>` : ''}
      </fieldset>` : '';

  const body = `
  ${pageHeader('ROMANDEWI', b.h1, b.lead)}
  <section class="section section--tight">
    <div class="wrap booking">
      ${liveBlock}
      ${inactiveBlock}
      <noscript><div class="notice notice--warn"><p>${b.noJs}</p></div></noscript>
      <form class="booking-form" id="booking-form" novalidate data-requestable="${requestable}">
        <div class="error-summary" id="error-summary" tabindex="-1" hidden>
          <h2>${b.errorSummary}</h2>
          <ul></ul>
        </div>
        ${requestable ? `<p class="hint">${b.requiredNote}</p>` : ''}

        <fieldset class="step" id="step-service">
          <legend><span class="step__n">1</span> ${b.step1}</legend>
          <div class="choices" id="bk-service-group">${svcOpts}
          </div>
        </fieldset>

        <fieldset class="step" id="step-duration">
          <legend><span class="step__n">2</span> ${b.step2}</legend>
          <div class="choices choices--three" id="bk-duration-group">${durOpts}
          </div>
        </fieldset>
        ${requestSteps}

        <section class="step summary" aria-labelledby="summary-title">
          <h2 class="summary__title" id="summary-title"><span class="step__n">${requestable ? 5 : 3}</span> ${b.step5}</h2>
          <dl class="summary__list">
            <div><dt>${b.summaryService}</dt><dd data-sum="service">${b.summaryNone}</dd></div>
            <div><dt>${b.summaryDuration}</dt><dd data-sum="duration">${b.summaryNone}</dd></div>
            <div class="summary__price"><dt>${b.summaryPrice}</dt><dd data-sum="price">${b.summaryNone}</dd></div>
            ${requestable ? `<div><dt>${b.summaryWhen}</dt><dd data-sum="when">${b.summaryNone}</dd></div>` : ''}
          </dl>
          <p class="offer-applied" data-sum="offer" hidden>${b.offerApplied}</p>
          <ul class="summary__notes">
            <li>${b.pendingNote}</li>
            <li>${b.termsNote}</li>
          </ul>
          ${requestable ? `<button class="btn btn--large btn--block" type="submit" id="bk-submit">${methods[0] === 'whatsapp' && methods.length === 1 ? b.submitWhatsapp : methods.length === 1 ? b.submitEmail : b.submitWhatsapp}</button>` : ''}
          ${!requestable && has.bookingUrl ? `<p><a class="btn btn--large btn--block" href="${esc(BK.bookingUrl)}" target="_blank" rel="noopener">${b.liveCta} <span class="visually-hidden">${b.liveNewTab}</span></a></p>` : ''}
          ${!anyBooking ? `<p class="notice notice--warn notice--inline">${b.inactiveTitle}.</p>` : ''}
          <div class="status" id="bk-status" role="status" aria-live="polite" tabindex="-1"></div>
        </section>
      </form>
    </div>
  </section>
  <script type="application/json" id="rd-data">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  return layout(lang, 'booking', { title: b.title, description: b.description, body, bodyClass: 'page-booking' });
}

function pagePrivacy(lang) {
  const t = T[lang];
  const p = t.privacy;
  const x = ctx(lang);
  const d = new Date(SITE.privacyUpdated + 'T00:00:00');
  const dateStr = new Intl.DateTimeFormat(t.htmlLang, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  const body = `
  ${pageHeader('', p.h1, p.updated(dateStr))}
  <section class="section section--tight">
    <div class="wrap narrow prose">
      ${p.intro(x)}
      ${p.sections(x).map((s) => `<h2>${s.h}</h2>${s.b}`).join('\n')}
    </div>
  </section>`;
  return layout(lang, 'privacy', { title: p.title, description: p.description, body });
}

/* ---------- special files ---------- */
function rootIndex() {
  const dl = SITE.defaultLanguage === 'en' ? 'en' : 'ms';
  const target = urlFor(dl, 'home');
  return `<!DOCTYPE html>
<html lang="${T[dl].htmlLang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ROMANDEWI Beauty, Spa &amp; Wellness</title>
  ${PAGES_AT !== null ? `<meta name="robots" content="noindex">` : ``}<meta http-equiv="refresh" content="0; url=${target}">
  ${SITE.url ? `<link rel="canonical" href="${abs(target)}">
  <link rel="alternate" hreflang="en-MY" href="${abs('/en/')}">
  <link rel="alternate" hreflang="ms-MY" href="${abs('/ms/')}">
  <link rel="alternate" hreflang="x-default" href="${abs(target)}">` : ''}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body class="page-plain">
  <main class="wrap plain">
    <h1 class="brand"><span class="brand__word">ROMANDEWI</span><span class="brand__tag">Beauty, Spa &amp; Wellness</span></h1>
    <p><a href="/ms/" hreflang="ms-MY" lang="ms-MY">Bahasa Malaysia</a> · <a href="/en/" hreflang="en-MY" lang="en-MY">English</a></p>
  </main>
</body>
</html>
`;
}

function notFound() {
  return `<!DOCTYPE html>
<html lang="ms-MY">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Halaman tidak ditemui · Page not found | ROMANDEWI</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/styles.css">
</head>
<body class="page-plain">
  <main class="wrap plain" id="main">
    <p class="brand"><span class="brand__word">ROMANDEWI</span><span class="brand__tag">Beauty, Spa &amp; Wellness</span></p>
    <h1>Halaman tidak ditemui</h1>
    <p>Maaf, halaman ini tiada. Mari kembali ke tempat yang lebih tenang.</p>
    <p><a class="btn" href="/ms/">Ke laman utama</a> <a class="btn btn--ghost" href="/ms/menu/">Menu urutan</a></p>
    <hr>
    <div lang="en-MY">
      <h2>Page not found</h2>
      <p>Sorry, this page doesn't exist. Let's take you somewhere calmer.</p>
      <p><a class="btn" href="/en/">Go to the homepage</a> <a class="btn btn--ghost" href="/en/menu/">Massage menu</a></p>
    </div>
  </main>
</body>
</html>
`;
}

function sitemap() {
  const urls = PAGES.flatMap((p) => LANGS.map((l) => `  <url>
    <loc>${abs(urlFor(l, p))}</loc>
${LANGS.map((l2) => `    <xhtml:link rel="alternate" hreflang="${T[l2].htmlLang}" href="${abs(urlFor(l2, p))}"/>`).join('\n')}
  </url>`));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

const pages = require('./src/pages.js')({
  cfg, T, DURS, DEMO, esc, urlFor, layout, ctx, serviceCard, priceTable, offerTable, contactBlock, hoursList, addressBlock, contactLinks, jsonLd, abs, has, anyContact, hasAddress, hasHours,
  assetExists: (f) => fs.existsSync(path.join(ROOT, 'src', 'assets', f)),
});

/* ---------- write ---------- */
// Rewrites root-absolute links ("/en/menu/") into relative ones ("../menu/index.html").
function relativize(rel, html) {
  // Work with paths relative to the site root, then resolve both against one fake root
  // so the result never depends on the folder the build runs in.
  const fromDir = '/' + path.posix.dirname(rel.split(path.sep).join('/').replace(/^\/+/, ''));
  const fix = (target) => {
    const m = target.match(/^\/([^?#]*)(.*)$/);
    let p = m[1];
    if (p === '' || p.endsWith('/')) p += 'index.html';
    let r = path.posix.relative(fromDir, '/' + p);
    if (!r.startsWith('.')) r = './' + r;
    return r + m[2];
  };
  return html
    .replace(/(href|src|data-book-base|data-full)="(\/[^"]*)"/g, (_, a, t) => `${a}="${fix(t)}"`)
    .replace(/srcset="([^"]*)"/g, (_, v) => `srcset="${v.split(', ').map((q) => fix(q.split(' ')[0]) + ' ' + q.split(' ')[1]).join(', ')}"`)
    .replace(/(url=)(\/[^"]*)"/g, (_, a, t) => `${a}${fix(t)}"`);
}

function write(rel, content) {
  // The 404 page can appear at any depth, so it needs full paths rather than relative ones.
  if (PAGES_AT !== null && rel === '404.html') content = content.replace(/(href|src)="\/(?!\/)/g, `$1="${PAGES_AT}/`);
  else if (RELATIVE && rel.endsWith('.html')) content = relativize(rel, content);
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
const builders = { ...pages, booking: pageBooking, privacy: pagePrivacy };
for (const lang of LANGS) {
  for (const p of PAGES) write(path.join(urlFor(lang, p), 'index.html'), builders[p](lang));
}
write('index.html', rootIndex());
write('404.html', notFound());
write('.nojekyll', '');
write('robots.txt', TEST || DEMO ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n${SITE.url ? `\nSitemap: ${SITE.url}/sitemap.xml\n` : ''}`);
if (SITE.url && !TEST && !DEMO) write('sitemap.xml', sitemap());
fs.cpSync(path.join(ROOT, 'src', 'assets'), path.join(OUT, 'assets'), { recursive: true });

/* ---------- report ---------- */
const warn = [];
if (!SITE.url) warn.push('site.url is not set: sitemap.xml, canonical links, language alternates and social images are skipped.');
if (!anyBooking) warn.push('No WhatsApp number, booking link or Web3Forms key: the booking page says requests are not open yet.');
if (!hasAddress) warn.push('Address incomplete: Visit page shows "coming soon" and LocalBusiness structured data is skipped.');
if (!hasHours) warn.push('Opening hours not set: Visit page shows "coming soon".');
if (!anyContact) warn.push('No phone, email or WhatsApp: contact sections show "coming soon".');
if (!(cfg.reviews && cfg.reviews.items.length)) warn.push('No real reviews yet: the reviews section shows the open guest book message.');
console.log(`Built ${TEST ? 'LOCAL TEST build' : DEMO ? 'PREVIEW build with sample reviews' : RELATIVE ? 'relative-link share build' : 'site'} -> ${path.relative(ROOT, OUT)}/`);
console.log(`  Booking: WhatsApp ${has.whatsapp ? 'ON' : 'off'} · request form ${has.form ? 'ON' : 'off'} · booking link ${has.bookingUrl ? 'ON' : 'off'}`);
for (const w of warn) console.log('  note: ' + w);
