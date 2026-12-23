// Page templates for everything except booking and privacy (those stay in build.js).
'use strict';
const X = require('./content/extra.js');

module.exports = (h) => {
  const { cfg, T, DURS, DEMO, esc, urlFor, layout, ctx, serviceCard, priceTable, offerTable, contactBlock, hoursList, addressBlock, contactLinks, jsonLd, abs, has, anyContact, hasAddress, hasHours, assetExists } = h;
  const B = cfg.business;
  const IMG = {
    'hero-evening': [1920, 1080], 'hero-water': [1920, 1080], 'hero-stones': [1920, 1080],
    relaxing: [1120, 1400], aromaterapi: [1120, 1400], tradisional: [1120, 1400], 'kaki-bahu-kepala': [1120, 1400],
    offer: [1400, 1120], flower: [1400, 1120], lantern: [1120, 1400], stones: [1400, 1120], linen: [1400, 1120],
  };
  const img = (lang, name, { sizes = '100vw', eager = false, alt, cls = '' } = {}) => {
    const [w, ht] = IMG[name];
    const set = [480, 960, w].map((x) => `/assets/img/${name}-${x}.webp ${x}w`).join(', ');
    return `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/${name}-960.webp" srcset="${set}" sizes="${sizes}" width="${w}" height="${ht}" alt="${esc(alt ?? X[lang].alts[name])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const arrow = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const tKey = (id) => 't-' + id;
  const linkTo = (lang, to) => (to.startsWith('#') ? to : urlFor(lang, to));
  const ld = (d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;

  const hero = (lang, name, h1, lead, { back = '', extra = '' } = {}) => `<section class="phero">
    ${img(lang, name, { eager: true, alt: '', cls: 'phero__img' })}
    <div class="wrap phero__in">${back}<h1>${esc(h1)}</h1>${lead ? `<p class="phero__lead">${esc(lead)}</p>` : ''}${extra}</div>
  </section>`;
  const backLink = (lang, page, label) => `<p class="phero__back"><a href="${urlFor(lang, page)}">${arrow('l')}${esc(label)}</a></p>`;

  const closing = (lang, pic = 'hero-stones') => `<section class="closing">
    ${img(lang, pic, { alt: '', cls: 'closing__img' })}
    <div class="wrap closing__in"><h2>${X[lang].close.title}</h2><a class="btn btn--light btn--large" href="${urlFor(lang, 'booking')}">${X[lang].close.cta}</a></div>
  </section>`;

  const treatCard = (lang, s) => `<li class="tcard"><a href="${urlFor(lang, tKey(s.id))}">
      <span class="tcard__pic">${img(lang, s.id, { sizes: '(min-width:64rem) 24vw, (min-width:40rem) 45vw, 78vw', alt: '' })}</span>
      <span class="tcard__name">${esc(s.name)}</span>
      <span class="tcard__desc">${esc(X[lang].treat.items[s.id].lead)}</span>
      <span class="tcard__from">${X[lang].treatments.from(s.prices[60])}</span></a></li>`;

  /* ---------- reviews ---------- */
  const real = (cfg.reviews && cfg.reviews.items) || [];
  for (const r of real) if (!r.name || !r.text || !r.source) throw new Error('Every review needs a real name, text and source (where it was posted).');
  const stars = (lang, n) => (n ? `<p class="stars" role="img" aria-label="${X[lang].reviews.stars(n)}">${'★'.repeat(n)}<span>${'★'.repeat(5 - n)}</span></p>` : '');
  const reviewCard = (lang, r) => {
    const v = X[lang].reviews;
    const src = v.source(esc(r.source));
    return `<li class="rcard">${stars(lang, r.rating)}<blockquote${r.lang ? ` lang="${r.lang}"` : ''}><p>${esc(r.text)}</p></blockquote>
      <p class="rcard__who"><strong>${esc(r.name)}</strong>${r.meta ? `<span>${esc(r.meta)}</span>` : ''}<span>${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${src}<span class="visually-hidden"> ${T[lang].newTab}</span></a>` : src}</span></p></li>`;
  };
  const sampleCard = (lang, text) => {
    const v = X[lang].reviews;
    return `<li class="rcard rcard--sample"><p><span class="badge">${v.sampleTag}</span></p><blockquote><p>${v_esc(text)}</p></blockquote><p class="rcard__who"><strong>${v.sampleName}</strong><span>${v.sampleMeta}</span></p></li>`;
  };
  const v_esc = esc;
  const writeLink = (lang) => (cfg.reviews && cfg.reviews.writeUrl ? `<a class="btn btn--ghost" href="${esc(cfg.reviews.writeUrl)}" target="_blank" rel="noopener">${X[lang].reviews.write}<span class="visually-hidden"> ${T[lang].newTab}</span></a>` : '');
  const reviewCards = (lang) => (real.length ? real.map((r) => reviewCard(lang, r)) : DEMO ? X[lang].reviews.samples.map((s) => sampleCard(lang, s)) : []);
  const emptyBook = (lang) => `<div class="guestbook"><div>${img(lang, 'flower', { sizes: '(min-width:48rem) 20rem, 90vw', alt: '' })}</div><div><h2>${X[lang].reviews.emptyTitle}</h2><p>${X[lang].reviews.emptyBody}</p>${writeLink(lang)}</div></div>`;
  const sampleNote = (lang) => (!real.length && DEMO ? `<p class="note">${X[lang].reviews.sampleNote}</p>` : '');
  const carousel = (id, items, label, prev, next, cls = '') => `<div class="carousel ${cls}" data-carousel>
      <ul class="carousel__track" id="${id}" tabindex="0" aria-label="${esc(label)}">${items.join('')}</ul>
      <div class="carousel__nav"><button type="button" class="round" data-prev aria-controls="${id}" aria-label="${esc(prev)}">${arrow('l')}</button><button type="button" class="round" data-next aria-controls="${id}" aria-label="${esc(next)}">${arrow('r')}</button></div>
    </div>`;

  /* ---------- journal ---------- */
  const POSTS = ['j-choose', 'j-first', 'j-after'];
  const postCard = (lang, k, lvl = 3) => {
    const j = X[lang].journal; const p = j.posts[k];
    return `<li class="jcard"><a href="${urlFor(lang, k)}"><span class="jcard__pic">${img(lang, p.img, { sizes: '(min-width:48rem) 30vw, 92vw', alt: '' })}</span><h${lvl}>${esc(p.title)}</h${lvl}></a><p>${esc(p.desc)}</p><p class="note">${j.read(p.mins)}</p></li>`;
  };

  /* ---------- pages ---------- */
  const pages = {};

  pages.home = (lang) => {
    const t = T[lang]; const e = X[lang]; const x = ctx(lang);
    const pics = ['hero-evening', 'hero-water', 'hero-stones'];
    const faqs = t.faq.groups.flatMap((g) => g.items).filter((_, i) => [0, 1, 4, 7].includes(i));
    const slides = e.slides.map((s, i) => `<div class="slide${i ? '' : ' is-active'}" data-slide role="group" aria-roledescription="slide" aria-label="${esc(e.slider.go(i + 1, s.tab))}">
        ${img(lang, pics[i], { eager: i === 0, alt: '', cls: 'slide__img' })}
        <div class="wrap slide__in"><h${i ? 2 : 1} class="slide__title">${esc(s.title)}</h${i ? 2 : 1}><p>${esc(s.text)}</p>
          <p class="slide__cta"><a class="btn btn--light btn--large" href="${linkTo(lang, s.to)}">${esc(s.cta)}</a>${i ? '' : `<a class="textlink" href="${urlFor(lang, 'booking')}">${t.bookNow}</a>`}</p></div>
      </div>`).join('');
    const galleryPics = ['flower', 'lantern', 'linen', 'stones', 'aromaterapi'];
    const body = `
  <section class="slider" data-slider aria-roledescription="carousel" aria-label="${esc(e.slider.label)}">
    <div class="slider__stage">${slides}</div>
    <div class="slider__bar"><div class="wrap slider__barin">
      <div class="slider__tabs">${e.slides.map((s, i) => `<button type="button" data-go="${i}" aria-label="${esc(e.slider.go(i + 1, s.tab))}"${i ? '' : ' aria-current="true"'}><i></i><span>${esc(s.tab)}</span></button>`).join('')}</div>
      <button type="button" class="round round--dark" data-toggle data-pause="${esc(e.slider.pause)}" data-play="${esc(e.slider.play)}" aria-label="${esc(e.slider.pause)}"><svg class="i-pause" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M8 5l11 7-11 7z" fill="currentColor"/></svg></button>
    </div></div>
  </section>

  <section class="band welcome"><div class="wrap welcome__in">
    <div><h2 class="display">${e.intro.title}</h2>${e.intro.body.map((p) => `<p>${esc(p)}</p>`).join('')}<p><a class="link-arrow" href="${urlFor(lang, 'about')}">${e.intro.link}</a></p></div>
    <div class="welcome__pic">${img(lang, 'flower', { sizes: '(min-width:56rem) 45vw, 92vw' })}</div>
  </div></section>

  <section class="band band--paper" aria-labelledby="treat-h"><div class="wrap">
    <div class="headrow"><div><h2 id="treat-h">${e.treatments.title}</h2><p class="lead">${e.treatments.lead}</p></div><a class="link-arrow" href="${urlFor(lang, 'menu')}">${e.treatments.all}</a></div>
    <ul class="tgrid">${cfg.services.map((s) => treatCard(lang, s)).join('')}</ul>
  </div></section>

  <section class="pauseoffer" id="offer" aria-labelledby="offer-h"><div class="pauseoffer__in">
    <figure class="pauseoffer__pic">${img(lang, 'offer', { sizes: '(min-width:60rem) 52vw, 100vw', alt: e.offer.imgAlt })}<figcaption aria-hidden="true"><span>60</span><span>90</span><span>120</span></figcaption></figure>
    <div class="pauseoffer__txt"><h2 id="offer-h">${e.offer.title}</h2><p>${e.offer.lead}</p>${offerTable(lang)}<p><a class="btn btn--light" href="${urlFor(lang, 'booking')}?duration=120">${e.offer.cta}</a></p></div>
  </div></section>

  <section class="band" aria-labelledby="steps-h"><div class="wrap"><h2 id="steps-h">${e.steps.title}</h2>
    <ol class="steps">${e.steps.items.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>

  <section class="band band--blush" aria-labelledby="gal-h"><div class="wrap">
    <div class="headrow"><h2 id="gal-h">${e.gallery.homeTitle}</h2><a class="link-arrow" href="${urlFor(lang, 'gallery')}">${e.gallery.homeLink}</a></div>
    <div class="mosaic">${galleryPics.map((g) => img(lang, g, { sizes: '(min-width:48rem) 33vw, 50vw' })).join('')}</div>
    <p class="note">${e.gallery.note}</p></div></section>

  <section class="band band--paper" aria-labelledby="rev-h"><div class="wrap">${reviewCards(lang).length
    ? `<div class="headrow"><h2 id="rev-h">${e.reviews.homeTitle}</h2><a class="link-arrow" href="${urlFor(lang, 'reviews')}">${e.reviews.all}</a></div>${carousel('rev-track', reviewCards(lang), e.reviews.homeTitle, e.reviews.prev, e.reviews.next)}${sampleNote(lang)}`
    : emptyBook(lang).replace('<h2>', '<h2 id="rev-h">')}</div></section>

  <section class="band" aria-labelledby="jour-h"><div class="wrap">
    <div class="headrow"><h2 id="jour-h">${e.journal.homeTitle}</h2><a class="link-arrow" href="${urlFor(lang, 'journal')}">${e.journal.all}</a></div>
    <ul class="jgrid">${POSTS.map((k) => postCard(lang, k)).join('')}</ul></div></section>

  <section class="band band--paper"><div class="wrap split">
    <div><h2>${t.home.faqTitle}</h2><div class="faq">${faqs.map((f) => `<details><summary>${esc(f.q)}</summary><div class="faq__a">${f.a(x)}</div></details>`).join('')}</div><p><a class="link-arrow" href="${urlFor(lang, 'faq')}">${t.home.faqAll}</a></p></div>
    <div><h2>${t.home.contactTitle}</h2>${contactBlock(lang)}</div>
  </div></section>
  ${closing(lang)}`;
    return layout(lang, 'home', { title: t.home.title(x), description: t.home.description, body, bodyClass: 'has-hero', extraHead: jsonLd(lang) });
  };

  pages.menu = (lang) => {
    const t = T[lang]; const m = t.menu; const e = X[lang];
    const body = `${hero(lang, 'hero-water', X[lang].nav.menu, m.lead)}
  <section class="band"><div class="wrap rows">${cfg.services.map((s) => `<div class="row"><a class="row__pic" href="${urlFor(lang, tKey(s.id))}" tabindex="-1" aria-hidden="true">${img(lang, s.id, { sizes: '(min-width:56rem) 40vw, 92vw', alt: '' })}</a><div>${serviceCard(lang, s, 2)}<p><a class="link-arrow" href="${urlFor(lang, tKey(s.id))}">${e.treatments.view}<span class="visually-hidden">: ${esc(s.name)}</span></a></p></div></div>`).join('')}</div></section>
  <section class="band band--blush" aria-labelledby="tbl-h"><div class="wrap medium"><h2 id="tbl-h">${m.tableTitle}</h2>${priceTable(lang, m.tableCaption)}<p class="note"><span class="badge">${t.offerTag}</span> ${m.offerNote}</p></div></section>
  <section class="band band--paper"><div class="wrap narrow"><h2>${m.askTitle}</h2><p>${m.askBody} ${ctx(lang).contactSentence}</p></div></section>${closing(lang)}`;
    return layout(lang, 'menu', { title: m.title, description: m.description, body, bodyClass: 'has-hero' });
  };

  for (const s of cfg.services) {
    pages[tKey(s.id)] = (lang) => {
      const e = X[lang]; const d = e.treat; const i = d.items[s.id];
      const know = [...(i.extra ? [i.extra] : []), ...d.knowItems];
      const body = `<section class="treat"><div class="treat__pic">${img(lang, s.id, { eager: true, sizes: '(min-width:60rem) 50vw, 100vw' })}</div>
    <div class="treat__txt"><p class="treat__back"><a href="${urlFor(lang, 'menu')}">${arrow('l')}${d.back}</a></p><h1>${esc(s.name)}</h1><p class="lead">${esc(i.lead)}</p><p>${esc(i.body)}</p>${serviceCard(lang, s, 2, d.durations)}</div></section>
  <section class="band band--paper"><div class="wrap split"><div><h2>${d.suits}</h2><ul class="ticks">${i.suits.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></div><div><h2>${d.know}</h2><ul class="ticks">${know.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></div></div></section>
  <section class="band"><div class="wrap"><h2>${d.others}</h2><ul class="tgrid tgrid--3">${cfg.services.filter((o) => o !== s).map((o) => treatCard(lang, o)).join('')}</ul></div></section>${closing(lang)}`;
      const serviceLd = ld({ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: i.lead, provider: { '@type': 'Organization', name: B.name }, offers: DURS.map((n) => ({ '@type': 'Offer', name: T[lang].minLong[n], price: String(s.prices[n]), priceCurrency: 'MYR' })) });
      return layout(lang, tKey(s.id), { title: `${s.name}: ${d.titleTail} | ROMANDEWI`, description: i.desc, body, extraHead: serviceLd });
    };
  }

  pages.gallery = (lang) => {
    const g = X[lang].gallery;
    const order = ['hero-evening', 'flower', 'relaxing', 'tradisional', 'stones', 'aromaterapi', 'hero-water', 'lantern', 'linen', 'kaki-bahu-kepala', 'hero-stones', 'offer'];
    const photos = (cfg.gallery && cfg.gallery.photos) || [];
    for (const p of photos) if (!assetExists('photos/' + p.file)) throw new Error(`Gallery photo not found: src/assets/photos/${p.file}`);
    const item = (full, inner, alt) => `<li><button type="button" data-full="${full}" data-alt="${esc(alt)}" aria-label="${esc(g.open(alt))}">${inner}</button></li>`;
    const mood = order.map((n) => item(`/assets/img/${n}-${IMG[n][0]}.webp`, img(lang, n, { sizes: '(min-width:64rem) 32vw, (min-width:36rem) 48vw, 94vw', alt: '' }), X[lang].alts[n])).join('');
    const body = `${hero(lang, 'hero-evening', g.h1, g.lead)}
  ${photos.length ? `<section class="band"><div class="wrap"><h2>${g.photosTitle}</h2><ul class="gallery">${photos.map((p) => item(`/assets/photos/${p.file}`, `<img src="/assets/photos/${p.file}" alt="" loading="lazy">`, p.alt[lang])).join('')}</ul></div></section>` : ''}
  <section class="band"><div class="wrap">${photos.length ? `<h2>${g.moodTitle}</h2>` : ''}<p class="note">${g.note}</p><ul class="gallery">${mood}</ul></div></section>
  <dialog class="lightbox" id="lightbox" aria-label="${esc(g.h1)}"><img alt=""><p></p><button type="button" class="round round--dark lb-close" data-lb="close" aria-label="${g.close}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button><button type="button" class="round round--dark lb-prev" data-lb="prev" aria-label="${g.prev}">${arrow('l')}</button><button type="button" class="round round--dark lb-next" data-lb="next" aria-label="${g.next}">${arrow('r')}</button></dialog>${closing(lang)}`;
    return layout(lang, 'gallery', { title: g.title, description: g.description, body, bodyClass: 'has-hero' });
  };

  pages.reviews = (lang) => {
    const r = X[lang].reviews; const cards = reviewCards(lang);
    const body = `${hero(lang, 'hero-stones', r.h1, r.lead)}<section class="band"><div class="wrap">${cards.length ? `${sampleNote(lang)}<ul class="rwall">${cards.join('')}</ul>${writeLink(lang)}` : emptyBook(lang)}</div></section>${closing(lang, 'hero-evening')}`;
    return layout(lang, 'reviews', { title: r.title, description: r.description, body, bodyClass: 'has-hero' });
  };

  pages.journal = (lang) => {
    const j = X[lang].journal;
    const body = `${hero(lang, 'hero-water', j.h1, j.lead)}<section class="band"><div class="wrap"><ul class="jgrid">${POSTS.map((k) => postCard(lang, k, 2)).join('')}</ul></div></section>${closing(lang)}`;
    return layout(lang, 'journal', { title: j.title, description: j.description, body, bodyClass: 'has-hero' });
  };

  for (const k of POSTS) {
    pages[k] = (lang) => {
      const j = X[lang].journal; const p = j.posts[k];
      const share = `<div class="share" data-share data-title="${esc(p.title)}" hidden><h2>${j.share}</h2><a data-s="wa" target="_blank" rel="noopener">WhatsApp<span class="visually-hidden"> ${T[lang].newTab}</span></a><a data-s="fb" target="_blank" rel="noopener">Facebook<span class="visually-hidden"> ${T[lang].newTab}</span></a><button type="button" data-s="copy" data-ok="${j.copied}" data-fail="${j.copyFail}">${j.copy}</button><span class="visually-hidden" role="status"></span></div>`;
      const body = `<article><header class="arthead"><div class="wrap medium"><p class="treat__back"><a href="${urlFor(lang, 'journal')}">${arrow('l')}${j.back}</a></p><h1>${esc(p.title)}</h1><p class="lead">${esc(p.desc)}</p><p class="note">${j.read(p.mins)}</p></div></header>
    <div class="wrap medium artpic">${img(lang, p.img, { eager: true, sizes: '(min-width:60rem) 56rem, 94vw', alt: '' })}</div>
    <div class="wrap narrow prose">${p.html({ offerTable: offerTable(lang) })}${share}</div></article>
  <section class="band band--paper"><div class="wrap"><h2>${j.more}</h2><ul class="jgrid jgrid--2">${POSTS.filter((o) => o !== k).map((o) => postCard(lang, o)).join('')}</ul></div></section>${closing(lang)}`;
      return layout(lang, k, { title: `${p.title} | ROMANDEWI`, description: p.desc, body, extraHead: ld({ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, inLanguage: T[lang].htmlLang, author: { '@type': 'Organization', name: B.name } }) });
    };
  }

  pages.about = (lang) => {
    const a = T[lang].about; const e = X[lang];
    const body = `${hero(lang, 'hero-evening', a.h1, a.lead)}
  <section class="band"><div class="wrap welcome__in"><div><h2 class="display">${a.pauseTitle}</h2>${a.pauseBody.map((p) => `<p>${esc(p)}</p>`).join('')}</div><div class="welcome__pic">${img(lang, 'lantern', { sizes: '(min-width:56rem) 45vw, 92vw' })}</div></div></section>
  <section class="band band--blush"><div class="wrap"><h2>${e.steps.title}</h2><ol class="steps">${e.steps.items.map(([x1, y1]) => `<li><h3>${x1}</h3><p>${y1}</p></li>`).join('')}</ol></div></section>
  <section class="band band--paper"><div class="wrap"><div class="headrow"><h2>${a.menuTitle}</h2><a class="link-arrow" href="${urlFor(lang, 'menu')}">${e.treatments.all}</a></div><ul class="tgrid">${cfg.services.map((s) => treatCard(lang, s)).join('')}</ul></div></section>${closing(lang)}`;
    return layout(lang, 'about', { title: a.title, description: a.description, body, bodyClass: 'has-hero' });
  };

  pages.visit = (lang) => {
    const t = T[lang]; const v = t.visit; const x = ctx(lang);
    const block = (title, html) => `<div class="vrow"><h2>${title}</h2><div>${html}</div></div>`;
    const p = (m) => `<p class="pending">${m}</p>`;
    const newtab = `<span class="visually-hidden"> ${v.mapNewTab}</span>`;
    const rows = [
      block(v.address, hasAddress ? addressBlock() + (B.mapUrl ? `<p><a class="btn btn--small" href="${esc(B.mapUrl)}" target="_blank" rel="noopener">${v.openMap}${newtab}</a></p>` : '') : p(v.addressPending)),
      block(v.hours, hasHours ? hoursList(lang) : p(v.hoursPending)),
      block(v.contact, anyContact ? contactLinks(lang) : p(v.contactPending)),
    ];
    if (B.directions && B.directions[lang]) rows.push(block(v.directions, `<p>${esc(B.directions[lang])}</p>`));
    if (B.parking && B.parking[lang]) rows.push(block(v.parking, `<p>${esc(B.parking[lang])}</p>`));
    const body = `${hero(lang, 'hero-stones', v.h1, v.lead)}
  <section class="band"><div class="wrap split split--visit"><div>${rows.join('')}</div><div class="visitpic">${img(lang, 'linen', { sizes: '(min-width:56rem) 40vw, 92vw' })}</div></div></section>
  <section class="band band--blush"><div class="wrap narrow"><h2>${v.firstVisitTitle}</h2><p>${v.firstVisitBody}</p><p class="actions"><a class="btn" href="${urlFor(lang, 'faq')}">${t.nav.faq}</a> <a class="btn btn--ghost" href="${urlFor(lang, 'j-first')}">${esc(X[lang].journal.posts['j-first'].title)}</a></p></div></section>${closing(lang, 'hero-evening')}`;
    return layout(lang, 'visit', { title: v.title(x), description: v.description, body, bodyClass: 'has-hero', extraHead: jsonLd(lang) });
  };

  pages.faq = (lang) => {
    const f = T[lang].faq; const x = ctx(lang);
    const faqLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: f.groups.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a(x).replace(/<[^>]+>/g, '').trim() } })) };
    const body = `${hero(lang, 'hero-water', f.h1, f.lead)}<section class="band"><div class="wrap split split--faq">${f.groups.map((g) => `<div><h2>${g.title}</h2><div class="faq">${g.items.map((i) => `<details><summary>${esc(i.q)}</summary><div class="faq__a">${i.a(x)}</div></details>`).join('')}</div></div>`).join('')}</div></section>${closing(lang)}`;
    return layout(lang, 'faq', { title: f.title, description: f.description, body, bodyClass: 'has-hero', extraHead: ld(faqLd) });
  };
  return pages;
};
module.exports.X = X;
