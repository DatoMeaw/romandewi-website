/* ROMANDEWI site script. No dependencies, no cookies, no storage, no tracking. */
(function () {
  'use strict';
  document.documentElement.classList.remove('no-js');

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var list = document.getElementById('nav-list');
  if (toggle && list) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      list.classList.toggle('is-open', open);
      toggle.querySelector('.nav-toggle__text').textContent = open ? toggle.dataset.closeLabel : toggle.dataset.openLabel;
    };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.site-nav')) setOpen(false);
    });
  }

  /* ---------- header over pictures ---------- */
  var header = document.querySelector('.site-header');
  if (header && document.body.classList.contains('has-hero')) {
    var solid = function () { header.classList.toggle('is-solid', window.scrollY > 40 || !!header.querySelector('.is-open')); };
    window.addEventListener('scroll', solid, { passive: true });
    if (toggle) new MutationObserver(solid).observe(toggle, { attributes: true });
    solid();
  }
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero slider ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (el) {
    var slides = [].slice.call(el.querySelectorAll('[data-slide]')), tabs = [].slice.call(el.querySelectorAll('[data-go]')), btn = el.querySelector('[data-toggle]');
    var i = 0, timer = null, wanted = !calm, held = false, MS = 7000;
    el.style.setProperty('--slide', MS + 'ms');
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-active', k === i); s.inert = k !== i; });
      tabs.forEach(function (t, k) { if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); });
      run();
    }
    function run() {
      clearTimeout(timer);
      var on = wanted && !held && !document.hidden;
      el.classList.toggle('is-playing', on);
      if (on) timer = setTimeout(function () { show(i + 1); }, MS);
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(Number(t.dataset.go)); }); });
    btn.addEventListener('click', function () { wanted = !wanted; held = false; btn.setAttribute('aria-label', wanted ? btn.dataset.pause : btn.dataset.play); run(); });
    if (!wanted) btn.setAttribute('aria-label', btn.dataset.play);
    // Hold while someone is reading a slide or using the keyboard inside it.
    var stage = el.querySelector('.slider__stage');
    stage.addEventListener('focusin', function () { held = true; run(); });
    stage.addEventListener('focusout', function () { held = false; run(); });
    document.addEventListener('visibilitychange', run);
    var x0 = null;
    stage.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - x0; if (x0 !== null && Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });
    show(0);
  });

  /* ---------- review carousel ---------- */
  document.querySelectorAll('[data-carousel]').forEach(function (el) {
    var tr = el.querySelector('.carousel__track'), prev = el.querySelector('[data-prev]'), next = el.querySelector('[data-next]');
    var go = function (d) { var c = tr.children[0]; tr.scrollBy({ left: d * (c.offsetWidth + 19), behavior: calm ? 'auto' : 'smooth' }); };
    var ends = function () { prev.disabled = tr.scrollLeft < 8; next.disabled = tr.scrollLeft > tr.scrollWidth - tr.clientWidth - 8; };
    prev.addEventListener('click', function () { go(-1); }); next.addEventListener('click', function () { go(1); });
    tr.addEventListener('scroll', ends, { passive: true }); window.addEventListener('resize', ends); ends();
  });

  /* ---------- gallery lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (lb && lb.showModal) {
    var pics = [].slice.call(document.querySelectorAll('.gallery button')), at = 0;
    var view = function (n) { at = (n + pics.length) % pics.length; lb.querySelector('img').src = pics[at].dataset.full; lb.querySelector('img').alt = pics[at].dataset.alt; lb.querySelector('p').textContent = pics[at].dataset.alt; };
    pics.forEach(function (b, n) { b.addEventListener('click', function () { view(n); lb.showModal(); }); });
    lb.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]');
      if (!b) return;
      if (b.dataset.lb === 'close') lb.close(); else view(at + (b.dataset.lb === 'next' ? 1 : -1));
    });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') view(at + 1); if (e.key === 'ArrowLeft') view(at - 1); });
    lb.addEventListener('close', function () { pics[at].focus(); });
  }

  /* ---------- share links (plain links, no trackers) ---------- */
  document.querySelectorAll('[data-share]').forEach(function (el) {
    var url = location.origin + location.pathname, copy = el.querySelector('[data-s="copy"]');
    el.querySelector('[data-s="wa"]').href = 'https://wa.me/?text=' + encodeURIComponent(el.dataset.title + ' ' + url);
    el.querySelector('[data-s="fb"]').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    copy.addEventListener('click', function () {
      var say = function (m) { copy.textContent = m; el.querySelector('[role="status"]').textContent = m; };
      if (!navigator.clipboard) { say(copy.dataset.fail); return; }
      navigator.clipboard.writeText(url).then(function () { say(copy.dataset.ok); }, function () { say(copy.dataset.fail); });
    });
    el.hidden = false;
  });

  /* ---------- service cards: duration -> price ---------- */
  document.querySelectorAll('.svc').forEach(function (card) {
    var out = card.querySelector('.svc__amount');
    var forEl = card.querySelector('.svc__for');
    var link = card.querySelector('.svc__book');
    var bar = card.querySelector('.svc__breath span');
    card.addEventListener('change', function (e) {
      var input = e.target;
      if (!input.matches('.dur__input')) return;
      var d = Number(input.value);
      out.textContent = 'RM' + input.dataset.price;
      forEl.textContent = input.dataset.label;
      link.href = card.dataset.bookBase + '?service=' + encodeURIComponent(card.dataset.svc) + '&duration=' + d;
      bar.style.setProperty('--w', (d / 120) * 100 + '%');
    });
  });

  /* ---------- booking ---------- */
  var form = document.getElementById('booking-form');
  var dataEl = document.getElementById('rd-data');
  if (!form || !dataEl) return;
  var D = JSON.parse(dataEl.textContent);
  var S = D.s;
  var byId = {};
  D.services.forEach(function (s) { byId[s.id] = s; });

  var $ = function (sel) { return form.querySelector(sel); };
  var $$ = function (sel) { return Array.prototype.slice.call(form.querySelectorAll(sel)); };
  var radioVal = function (name) { var r = form.querySelector('input[name="' + name + '"]:checked'); return r ? r.value : ''; };
  var submitBtn = $('#bk-submit');
  var statusEl = document.getElementById('bk-status');
  var summaryBox = document.getElementById('error-summary');
  var dateEl = $('#bk-date');
  var timeEl = $('#bk-time');

  function pad(n) { return String(n).padStart(2, '0'); }
  function todayISO() { var d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  if (dateEl) dateEl.min = todayISO();

  function fmtDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    try { return new Intl.DateTimeFormat(D.locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(d); }
    catch (e) { return iso; }
  }
  function fmtTime(hm) {
    if (!hm) return '';
    var p = hm.split(':');
    var d = new Date(2000, 0, 1, Number(p[0]), Number(p[1]));
    try { return new Intl.DateTimeFormat(D.locale, { hour: 'numeric', minute: '2-digit' }).format(d); }
    catch (e) { return hm; }
  }

  function state() {
    var svc = byId[radioVal('service')] || null;
    var dur = Number(radioVal('duration')) || 0;
    return {
      svc: svc,
      dur: dur,
      price: svc && dur ? svc.prices[dur] : null,
      date: dateEl ? dateEl.value : '',
      time: timeEl ? timeEl.value : '',
      method: radioVal('method'),
    };
  }

  function update() {
    var st = state();
    // Duration prices follow the chosen massage.
    $$('[data-dur-price]').forEach(function (el) {
      el.textContent = st.svc ? 'RM' + st.svc.prices[el.dataset.durPrice] : '';
    });
    var set = function (k, v) { var el = form.querySelector('[data-sum="' + k + '"]'); if (el) el.textContent = v || S.summaryNone; };
    set('service', st.svc && st.svc.name);
    set('duration', st.dur && D.minLong[st.dur]);
    set('price', st.price != null ? 'RM' + st.price : '');
    var when = [fmtDate(st.date), fmtTime(st.time)].filter(Boolean).join(', ');
    set('when', when);
    var offer = form.querySelector('[data-sum="offer"]');
    if (offer) offer.hidden = st.dur !== 120;
    // Method panels and button text.
    $$('[data-method-panel]').forEach(function (p) { p.hidden = p.dataset.methodPanel !== st.method; });
    if (submitBtn && !submitBtn.disabled) submitBtn.textContent = st.method === 'email' ? S.submitEmail : S.submitWhatsapp;
  }

  // Pre-select from the link (e.g. ?service=relaxing&duration=120).
  var q = new URLSearchParams(location.search);
  var qs = q.get('service');
  var qd = q.get('duration');
  if (qs && byId[qs]) { var r1 = document.getElementById('bk-' + qs); if (r1) r1.checked = true; }
  if (qd && ['60', '90', '120'].indexOf(qd) > -1) { var r2 = document.getElementById('bk-dur-' + qd); if (r2) r2.checked = true; }
  form.addEventListener('change', update);
  form.addEventListener('input', update);
  update();

  /* ----- validation ----- */
  function clearErrors() {
    $$('.field-error').forEach(function (e) { e.remove(); });
    $$('[aria-invalid]').forEach(function (e) {
      e.removeAttribute('aria-invalid');
      var db = (e.getAttribute('aria-describedby') || '').split(' ').filter(function (id) { return id.indexOf('err-') !== 0; }).join(' ');
      if (db) e.setAttribute('aria-describedby', db); else e.removeAttribute('aria-describedby');
    });
    $$('.has-error').forEach(function (e) { e.classList.remove('has-error'); });
    summaryBox.hidden = true;
    summaryBox.querySelector('ul').innerHTML = '';
  }

  function addError(key, msg, targets, anchor, after) {
    var id = 'err-' + key;
    var p = document.createElement('p');
    p.className = 'field-error';
    p.id = id;
    p.innerHTML = '<span class="visually-hidden">' + S.errorPrefix + ' </span>';
    p.appendChild(document.createTextNode(msg));
    after.insertAdjacentElement('afterend', p);
    targets.forEach(function (t) {
      t.setAttribute('aria-invalid', 'true');
      var db = t.getAttribute('aria-describedby');
      t.setAttribute('aria-describedby', (db ? db + ' ' : '') + id);
    });
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.href = '#' + anchor.id;
    a.textContent = msg;
    a.addEventListener('click', function (e) { e.preventDefault(); anchor.focus(); anchor.scrollIntoView({ block: 'center' }); });
    li.appendChild(a);
    summaryBox.querySelector('ul').appendChild(li);
  }

  function radioError(name, groupId, key, msg) {
    var group = document.getElementById(groupId);
    var radios = $$('input[name="' + name + '"]');
    group.classList.add('has-error');
    addError(key, msg, radios, radios[0], group);
  }

  function validate(st) {
    clearErrors();
    var bad = 0;
    if (!st.svc) { radioError('service', 'bk-service-group', 'service', S.errService); bad++; }
    if (!st.dur) { radioError('duration', 'bk-duration-group', 'duration', S.errDuration); bad++; }
    if (!st.date || st.date < todayISO()) { addError('date', S.errDate, [dateEl], dateEl, dateEl); bad++; }
    if (!st.time) { addError('time', S.errTime, [timeEl], timeEl, timeEl); bad++; }
    if (!st.method) { radioError('method', 'bk-method-group', 'method', S.errMethod); bad++; }
    if (st.method === 'email') {
      var name = $('#bk-name'), phone = $('#bk-phone'), email = $('#bk-email'), consent = $('#bk-consent');
      if (!name.value.trim()) { addError('name', S.errName, [name], name, name); bad++; }
      var pv = phone.value.trim(), ev = email.value.trim();
      if (!pv && !ev) { addError('contact', S.errContact, [phone, email], phone, email); bad++; }
      if (pv && !(/^[+\d][\d\s\-()]{5,}$/.test(pv) && pv.replace(/\D/g, '').length >= 7)) { addError('phone', S.errPhone, [phone], phone, phone.nextElementSibling || phone); bad++; }
      if (ev && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(ev)) { addError('email', S.errEmail, [email], email, email); bad++; }
      if (!consent.checked) { addError('consent', S.errConsent, [consent], consent, consent.nextElementSibling); bad++; }
    }
    if (bad) {
      summaryBox.hidden = false;
      summaryBox.focus();
      summaryBox.scrollIntoView({ block: 'start' });
    }
    return bad === 0;
  }

  /* ----- status messages ----- */
  function showStatus(kind, title, html) {
    statusEl.className = 'status status--' + kind;
    statusEl.innerHTML = (title ? '<h3></h3>' : '') + '<div class="status__body"></div>';
    if (title) statusEl.querySelector('h3').textContent = title;
    statusEl.querySelector('.status__body').innerHTML = html;
    statusEl.focus();
  }
  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }

  function requestLines(st) {
    return [
      [S.waTreatment, st.svc.name],
      [S.waDuration, D.minLong[st.dur]],
      [S.waPrice, 'RM' + st.price],
      [S.waDate, fmtDate(st.date)],
      [S.waTime, fmtTime(st.time)],
    ];
  }

  /* ----- WhatsApp: open a draft; the guest presses Send ----- */
  function sendWhatsapp(st) {
    var text = S.waGreeting + '\n' + requestLines(st).map(function (l) { return l[0] + ': ' + l[1]; }).join('\n') + '\n\n' + S.waClose;
    var url = 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    showStatus('info', '', '<p>' + esc(S.waOpened) + '</p><p>' + esc(S.waBlocked) + ' <a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(S.waLink) + '</a></p>');
  }

  /* ----- Web3Forms: success only when the service confirms ----- */
  var sending = false;
  function sendEmail(st) {
    if (sending) return;
    sending = true;
    submitBtn.disabled = true;
    submitBtn.textContent = S.sending;
    statusEl.className = 'status';
    statusEl.textContent = S.sending;

    var payload = {
      access_key: D.form.key,
      subject: S.emailSubject + ': ' + st.svc.name + ', ' + st.dur + ' min',
      from_name: 'ROMANDEWI website',
      name: $('#bk-name').value.trim(),
      phone: $('#bk-phone').value.trim() || '-',
      treatment: st.svc.name,
      duration: D.minLong[st.dur],
      price: 'RM' + st.price,
      preferred_date: fmtDate(st.date) + ' (' + st.date + ')',
      preferred_time: fmtTime(st.time) + ' (' + st.time + ')',
      note: $('#bk-note').value.trim() || '-',
      language: D.lang === 'ms' ? 'Bahasa Malaysia' : 'English',
      privacy_notice_read: 'yes',
      status: 'REQUEST ONLY: not confirmed until ROMANDEWI replies',
    };
    var email = $('#bk-email').value.trim();
    if (email) payload.email = email; // Web3Forms uses this as the reply-to address
    if ($('#bk-botcheck').checked) payload.botcheck = true;

    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);

    fetch(D.form.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: ctrl ? ctrl.signal : undefined,
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (json) {
          if (res.status === 200 && json && json.success === true) return true;
          throw new Error('not delivered');
        });
      })
      .then(function () {
        var summary = requestLines(st).map(function (l) { return '<li>' + esc(l[0]) + ': ' + esc(l[1]) + '</li>'; }).join('');
        form.reset();
        clearErrors();
        update();
        showStatus('ok', S.sentTitle, '<p>' + esc(S.sentBody) + '</p><ul>' + summary + '</ul>');
      })
      .catch(function () {
        var alt = D.whatsapp ? '<p>' + esc(S.failWhatsapp) + '</p>' : '';
        showStatus('error', S.failTitle, '<p>' + esc(S.failBody) + '</p>' + alt);
      })
      .then(function () {
        clearTimeout(timer);
        sending = false;
        submitBtn.disabled = false;
        update();
      });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.dataset.requestable !== 'true') return;
    var st = state();
    if (!validate(st)) return;
    if (st.method === 'whatsapp' && D.whatsapp) sendWhatsapp(st);
    else if (st.method === 'email' && D.form) sendEmail(st);
  });
})();
