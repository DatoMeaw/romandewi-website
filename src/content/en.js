// English copy. Service names stay exactly as on the menu.
// Functions receive `x`, the build context (which contact methods are switched on, etc.).
module.exports = {
  lang: 'en',
  htmlLang: 'en-MY',
  ogLocale: 'en_MY',
  langName: 'English',
  switchTo: 'Bahasa Malaysia',
  switchLabel: 'Baca laman ini dalam Bahasa Malaysia',

  slugs: { home: '', menu: 'menu', booking: 'booking', visit: 'visit', faq: 'faq', about: 'about', privacy: 'privacy' },
  nav: { home: 'Home', menu: 'Massage menu', booking: 'Book', visit: 'Visit', faq: 'FAQ', about: 'About', privacy: 'Privacy' },

  skip: 'Skip to main content',
  menuButton: 'Menu',
  closeMenu: 'Close menu',
  mainNav: 'Main',
  bookNow: 'Book now',
  bookNowAria: 'Book a massage',
  tagline: 'Beauty, Spa & Wellness',
  minutes: 'minutes',
  min: 'min',
  minLong: { 60: '60 minutes (1 hour)', 90: '90 minutes (1 hour 30 minutes)', 120: '120 minutes (2 hours)' },
  rm: (n) => `RM${n}`,

  services: {
    relaxing: 'A relaxing body massage, for when you simply want to slow down.',
    aromaterapi: 'A body massage with aromatherapy.',
    tradisional: 'A body massage in a traditional style.',
    'kaki-bahu-kepala': 'A massage for the feet, shoulders and head.',
  },
  durationFor: (name) => `Choose a duration for ${name}`,
  priceFor: 'Price',
  bookThis: (name) => `Book ${name}`,
  bookThisShort: 'Book this',
  offerTag: 'Offer',

  // Home
  home: {
    title: (x) => `ROMANDEWI Beauty, Spa & Wellness | Massage menu & booking${x.locality ? ' in ' + x.locality : ''}`,
    description: 'Body, aromatherapy, traditional, and foot, shoulder & head massages at ROMANDEWI Beauty, Spa & Wellness. 60, 90 or 120 minutes from RM69. Add RM20 to any 90-minute price for a 120-minute session.',
    eyebrow: 'The ROMANDEWI Pause',
    heroTitle: 'A little more room to breathe.',
    heroLead: 'Step out of the rush and give yourself time to unwind. Choose your massage, choose how long you would like to pause, and we will take it from there.',
    viewMenu: 'See the massage menu',
    fromPrice: 'Massages from RM69 · 60, 90 or 120 minutes',
    offerEyebrow: 'The longer pause',
    offerTitle: '120 minutes for RM20 more than 90.',
    offerLead: 'For every massage on our menu, a 120-minute session costs the 90-minute price plus RM20.',
    offerTableCaption: '120-minute prices for each massage',
    offerCol: { name: 'Massage', p90: '90 minutes', add: 'Add', p120: '120 minutes' },
    offerCta: 'Book a 120-minute massage',
    menuEyebrow: 'Massage menu',
    menuTitle: 'Choose your massage and how long to stay.',
    menuLead: 'Pick a duration to see the price, then book in a few steps.',
    fullMenu: 'View the full menu and price table',
    introEyebrow: 'Welcome',
    introTitle: 'Time set aside, just for you.',
    introBody: [
      'ROMANDEWI Beauty, Spa & Wellness is a place to pause. We keep things simple: a clear menu, honest prices, and the time you choose to unwind.',
      'Not sure which massage or how long? Send us a request and tell us what you have in mind.',
    ],
    aboutLink: 'About ROMANDEWI',
    faqEyebrow: 'First visit',
    faqTitle: 'Good to know before you come.',
    faqAll: 'See all questions',
    contactEyebrow: 'Visit & contact',
    contactTitle: 'Find us and get in touch.',
  },

  // Menu page
  menu: {
    title: 'Massage menu & prices | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Full massage menu at ROMANDEWI: Urutan Badan Relaxing, Aromaterapi, Tradisional, and Urutan Kaki + Bahu & Kepala. 60, 90 and 120-minute prices in RM.',
    h1: 'Massage menu',
    lead: 'Four massages, three lengths of pause. Prices are in Malaysian ringgit (RM).',
    tableTitle: 'All prices at a glance',
    tableCaption: 'Massage prices by duration, in RM',
    colName: 'Massage',
    offerNote: '120-minute prices: the 90-minute price plus RM20, for all massage types.',
    askTitle: 'Questions about a treatment?',
    askBody: 'If you would like to know more before you book, or you have a health condition or are pregnant, please contact us first.',
  },

  // Booking page
  booking: {
    title: 'Book a massage | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Request a massage at ROMANDEWI Beauty, Spa & Wellness. Choose your treatment and duration, see the price, and send your request.',
    h1: 'Book a massage',
    lead: 'Choose your massage and duration, tell us when you would like to come, and send your request. Your booking is confirmed only when ROMANDEWI replies.',
    inactiveTitle: 'Online booking requests are not open yet',
    inactiveBody: 'We are still setting up our booking contact details. You can browse the menu and prices below; booking will open here soon.',
    liveTitle: 'Book online',
    liveBody: (p) => `See real availability and book on ${p || 'our booking page'}. Availability and confirmation are handled there.`,
    liveCta: 'Open the booking page',
    liveNewTab: '(opens in a new tab)',
    orRequest: 'Or send us a request below.',
    requiredNote: 'Fields marked “required” must be filled in.',
    required: 'required',
    optional: 'optional',
    step1: 'Choose your massage',
    step2: 'Choose how long',
    step3: 'When would you like to come?',
    step3Hint: 'This is your preferred time, not a reserved slot. We will reply to confirm or suggest another time.',
    date: 'Preferred date',
    time: 'Preferred time',
    step4: 'How would you like to send your request?',
    methodWhatsapp: 'WhatsApp',
    methodWhatsappHint: 'Opens a WhatsApp message with your choices filled in. Nothing is sent until you press Send in WhatsApp.',
    methodEmail: 'Request form',
    methodEmailHint: 'Send your request by email to ROMANDEWI. We will reply using the contact details you give.',
    contactTitle: 'Your contact details',
    contactHint: 'We only use these to reply about this booking request. Please give a phone number, an email address, or both.',
    name: 'Your name',
    phone: 'Phone number',
    phoneHint: 'For example +60 12-345 6789',
    email: 'Email address',
    note: 'Anything else about your booking?',
    noteHint: 'For example a preferred pressure. Please do not include health or medical details here; contact us directly about those.',
    consent: (privacyHref) => `I have read the <a href="${privacyHref}">privacy notice</a> and agree to ROMANDEWI using these details to reply to my request.`,
    whatsappPrivacy: (privacyHref) => `Your WhatsApp draft includes only the treatment, duration, price and preferred date and time. Want us to call you back? You can add your number in the chat. See our <a href="${privacyHref}">privacy notice</a>.`,
    step5: 'Check your request',
    summaryService: 'Massage',
    summaryDuration: 'Duration',
    summaryPrice: 'Price',
    summaryWhen: 'Preferred date and time',
    summaryNone: 'Not chosen yet',
    pendingNote: 'This is a booking request, not a confirmed appointment. It stays pending until ROMANDEWI replies to confirm.',
    termsNote: 'Payment, deposit and cancellation terms have not been published yet. Please ask us about them when we reply.',
    offerApplied: 'Includes the 120-minute offer: 90-minute price + RM20.',
    submitWhatsapp: 'Open WhatsApp draft',
    submitEmail: 'Send booking request',
    sending: 'Sending…',
    errorSummary: 'Please fix the following:',
    errService: 'Choose a massage.',
    errDuration: 'Choose a duration.',
    errDate: 'Enter a preferred date that is today or later.',
    errTime: 'Enter a preferred time.',
    errMethod: 'Choose how to send your request.',
    errName: 'Enter your name.',
    errContact: 'Enter a phone number or an email address so we can reply.',
    errEmail: 'Enter an email address in the format name@example.com.',
    errPhone: 'Enter a phone number using digits, spaces, +, - or brackets.',
    errConsent: 'Tick the box to confirm you have read the privacy notice.',
    errorPrefix: 'Error:',
    waOpened: 'WhatsApp should now be open with your message ready. Your request is only sent when you press Send in WhatsApp, and it stays pending until ROMANDEWI confirms.',
    waBlocked: 'If WhatsApp did not open, use this link:',
    waLink: 'Open WhatsApp message',
    sentTitle: 'Request sent',
    sentBody: 'Your request has been sent to ROMANDEWI. It is not a confirmed booking yet: we will reply to confirm the time, or suggest another one.',
    failTitle: 'Your request was not sent',
    failBody: 'Something went wrong and we could not confirm delivery, so please do not assume it arrived. Your details are still in the form. Please try again in a moment.',
    failWhatsapp: 'You can also send your request by WhatsApp instead.',
    noJs: 'The booking form needs JavaScript. Please turn it on, or use the contact details on our Visit page.',
    waGreeting: 'Hello ROMANDEWI, I would like to request a booking:',
    waTreatment: 'Treatment',
    waDuration: 'Duration',
    waPrice: 'Price',
    waDate: 'Preferred date',
    waTime: 'Preferred time',
    waClose: 'I understand this is a request until you confirm. Thank you!',
    emailSubject: 'New booking request (website)',
  },

  // Visit
  visit: {
    title: (x) => `Visit ROMANDEWI${x.locality ? ' in ' + x.locality : ''} | Address, hours & contact`,
    description: 'How to find and contact ROMANDEWI Beauty, Spa & Wellness: address, opening hours, directions and contact options.',
    h1: 'Visit ROMANDEWI',
    lead: 'Everything you need to find us and plan your visit.',
    address: 'Address',
    hours: 'Opening hours',
    parking: 'Parking',
    directions: 'Getting here',
    contact: 'Contact',
    openMap: 'Open in maps',
    mapNewTab: '(opens in a new tab)',
    pending: 'Coming soon',
    addressPending: 'Our address will be published here soon.',
    hoursPending: 'Our opening hours will be published here soon.',
    contactPending: 'Our contact details will be published here soon.',
    call: 'Call',
    whatsapp: 'WhatsApp',
    whatsappLabel: 'Message ROMANDEWI on WhatsApp (opens in a new tab)',
    emailUs: 'Email',
    days: { Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday' },
    closed: 'Closed',
    firstVisitTitle: 'Planning your first visit?',
    firstVisitBody: 'Have a look at our questions and answers, or ask us anything when you book.',
  },

  // FAQ
  faq: {
    title: 'Questions & first visit | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Answers about booking, prices, the 120-minute offer and what to expect at ROMANDEWI Beauty, Spa & Wellness.',
    h1: 'Questions & first visit',
    lead: 'If your question is not here, please ask us when you get in touch.',
    groups: [
      {
        title: 'Booking & prices',
        items: [
          {
            q: 'Is my appointment confirmed when I send a request?',
            a: () => '<p>No. Sending a request through our website, the request form or WhatsApp does not confirm an appointment. It stays pending until ROMANDEWI replies to confirm the time or suggest another one.</p>',
          },
          {
            q: 'How does the 120-minute offer work?',
            a: () => '<p>For every massage type, a 120-minute session costs the 90-minute price plus RM20. For example, Urutan Badan Relaxing is RM149 for 90 minutes and RM169 for 120 minutes.</p>',
          },
          {
            q: 'How much does each massage cost?',
            a: (x) => `<p>Prices start from RM69 for a 60-minute Urutan Kaki + Bahu &amp; Kepala. See every price on our <a href="${x.href('menu')}">massage menu</a>.</p>`,
          },
          {
            q: 'How can I pay, and is there a cancellation policy?',
            a: () => '<p>Our payment, deposit and cancellation terms have not been published on this website yet. Please ask us when we reply to your booking request.</p>',
          },
        ],
      },
      {
        title: 'Your visit',
        items: [
          {
            q: 'What should I wear, and when should I arrive?',
            a: () => '<p>Please ask us when you book, and we will let you know what to expect for your treatment.</p>',
          },
          {
            q: 'How do I tell you my pressure preference?',
            a: () => '<p>You are welcome to mention it in your booking request or when you arrive. Let us know if you prefer lighter or firmer pressure.</p>',
          },
          {
            q: 'I have comfort or access needs. Who can I talk to?',
            a: (x) => `<p>Please contact us before booking so we can talk through what is possible for your visit. ${x.contactSentence}</p>`,
          },
          {
            q: 'I am pregnant or have a health condition. Can I book?',
            a: (x) => `<p>Please contact us before booking. We cannot give medical advice; if you are unsure whether a massage is right for you, check with your doctor first. ${x.contactSentence}</p>`,
          },
        ],
      },
    ],
    contactYes: (link) => `You can find our contact details on the <a href="${link}">Visit page</a>.`,
    contactNo: 'Our contact details will be published on this website soon.',
  },

  // About
  about: {
    title: 'About ROMANDEWI Beauty, Spa & Wellness',
    description: 'ROMANDEWI Beauty, Spa & Wellness: a welcoming place to pause, with a clear massage menu and honest prices.',
    h1: 'About ROMANDEWI',
    lead: 'A welcoming reset, with time to unwind.',
    pauseTitle: 'The ROMANDEWI Pause',
    pauseBody: [
      'Most days leave very little room to stop. We think a good massage starts with that room: time that is set aside, unhurried and yours.',
      'That is why our menu is built around time. Choose 60, 90 or 120 minutes, and pick the length of pause that suits your day. For a longer pause, the 120-minute session costs just RM20 more than 90 minutes.',
    ],
    menuTitle: 'What we offer',
    menuBody: 'Four massages: Urutan Badan Relaxing, Urutan Badan Aromaterapi, Urutan Badan Tradisional, and Urutan Kaki + Bahu & Kepala.',
  },

  // Privacy
  privacy: {
    title: 'Privacy notice | ROMANDEWI Beauty, Spa & Wellness',
    description: 'How the ROMANDEWI website handles your information when you browse or send a booking request.',
    h1: 'Privacy notice',
    updated: (d) => `Last updated: ${d}`,
    intro: (x) => `<p>This notice explains what happens to your information when you use the ROMANDEWI Beauty, Spa &amp; Wellness website. It is provided in English and Bahasa Malaysia.</p><p>${x.contactSentencePrivacy}</p>`,
    who: (x) => x.hasContact
      ? `Questions about your information? Contact ROMANDEWI: ${x.contactList}.`
      : 'Our business contact details will be published on this website. Until then, you can ask about your information when you contact us.',
    sections: (x) => {
      const s = [];
      s.push({
        h: 'Browsing this website',
        b: `<p>This website does not use cookies, analytics, advertising trackers or embedded third-party content, and it does not save information in your browser. Our pages and images are served from our own website, and we use your device's built-in fonts.</p><p>Like most websites, our hosting provider${x.hostingProvider ? ` (${x.hostingProvider})` : ''} may automatically keep standard technical logs when you visit, such as your IP address, browser type, the page requested and the time. These are used to run and secure the website.</p><p>Links that share an article to WhatsApp or Facebook open that service only when you press them.</p>`,
      });
      if (!x.hasWhatsapp && !x.hasForm && !x.hasBookingUrl) {
        s.push({
          h: 'Booking requests',
          b: '<p>Online booking requests are not open on this website yet. When they open, this notice will be updated to explain how that information is handled.</p>',
        });
      }
      if (x.hasForm) {
        s.push({
          h: 'The booking request form',
          b: `<p>When you send the request form, we collect: your name; your phone number and/or email address; your chosen massage, duration, price and preferred date and time; any note you add; and your confirmation that you have read this notice.</p>
<p>We use this only to reply to your request and arrange your appointment. Please do not include health or medical details in the form.</p>
<p>The form is delivered by <strong>Web3Forms</strong>, a third-party form service, which forwards your request to ROMANDEWI's business email inbox. Web3Forms states that its servers are in the United States, that it does not store form submissions, and that its server logs may contain personal information which it deletes periodically. Your request is then kept in ROMANDEWI's email inbox, and in the email provider used for that inbox.</p>
<p>The form only sends your information when you press “Send booking request”. Nothing you type is sent before then.</p>`,
        });
      }
      if (x.hasWhatsapp) {
        s.push({
          h: 'Booking by WhatsApp',
          b: '<p>If you choose WhatsApp, this website opens a WhatsApp message to ROMANDEWI with your chosen massage, duration, price and preferred date and time filled in. The website itself does not send or keep this message. It is only sent if you press Send in WhatsApp.</p><p>Once sent, your message and your WhatsApp profile details (such as your phone number and name) are shared with ROMANDEWI through WhatsApp, which is operated by WhatsApp/Meta under its own privacy policy.</p>',
        });
      }
      if (x.hasBookingUrl) {
        s.push({
          h: 'Online booking page',
          b: `<p>Our “Book online” link takes you to ${x.bookingProviderName ? `<strong>${x.bookingProviderName}</strong>, ` : ''}an external booking page. Information you enter there is handled by that provider under its own privacy policy, and shared with ROMANDEWI to manage your booking.</p>`,
        });
      }
      if (x.hasWhatsapp || x.hasForm || x.hasBookingUrl) {
        s.push({
          h: 'Keeping and sharing your information',
          b: '<p>We use your details only to handle your booking request and visit. We do not sell your information or use it for marketing. We keep booking messages only as long as we need them to manage your appointment and our business records.</p>',
        });
      }
      s.push({
        h: 'Your choices and rights',
        b: `<p>You can ask us to access or correct the personal information we hold about you, or ask questions about how it is used. ${x.contactSentence}</p>`,
      });
      return s;
    },
  },

  notFound: { title: 'Page not found' },

  footer: {
    explore: 'Explore',
    visitHead: 'Visit',
    noteRequest: 'Booking requests are confirmed only when ROMANDEWI replies.',
    rights: (y) => `© ${y} ROMANDEWI Beauty, Spa & Wellness`,
    langHead: 'Language',
  },

  contactBlock: {
    pending: 'Our address, opening hours and contact details will be published here soon.',
    seeVisit: 'Address, hours & directions',
  },
  newTab: '(opens in a new tab)',
};
