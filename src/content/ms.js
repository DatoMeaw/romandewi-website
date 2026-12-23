// Teks Bahasa Malaysia. Nama rawatan kekal seperti dalam menu.
// Fungsi menerima `x`, konteks binaan (kaedah hubungan yang aktif, dsb.).
module.exports = {
  lang: 'ms',
  htmlLang: 'ms-MY',
  ogLocale: 'ms_MY',
  langName: 'Bahasa Malaysia',
  switchTo: 'English',
  switchLabel: 'Read this page in English',

  slugs: { home: '', menu: 'menu', booking: 'tempahan', visit: 'lawatan', faq: 'soalan-lazim', about: 'tentang-kami', privacy: 'privasi' },
  nav: { home: 'Utama', menu: 'Menu urutan', booking: 'Tempah', visit: 'Lawatan', faq: 'Soalan lazim', about: 'Tentang kami', privacy: 'Privasi' },

  skip: 'Langkau ke kandungan utama',
  menuButton: 'Menu',
  closeMenu: 'Tutup menu',
  mainNav: 'Utama',
  bookNow: 'Tempah sekarang',
  bookNowAria: 'Tempah urutan',
  tagline: 'Beauty, Spa & Wellness',
  minutes: 'minit',
  min: 'minit',
  minLong: { 60: '60 minit (1 jam)', 90: '90 minit (1 jam 30 minit)', 120: '120 minit (2 jam)' },
  rm: (n) => `RM${n}`,

  services: {
    relaxing: 'Urutan badan yang santai, untuk saat anda mahu berehat dan memperlahankan langkah.',
    aromaterapi: 'Urutan badan dengan aromaterapi.',
    tradisional: 'Urutan badan gaya tradisional.',
    'kaki-bahu-kepala': 'Urutan untuk kaki, bahu dan kepala.',
  },
  durationFor: (name) => `Pilih tempoh untuk ${name}`,
  priceFor: 'Harga',
  bookThis: (name) => `Tempah ${name}`,
  bookThisShort: 'Tempah ini',
  offerTag: 'Tawaran',

  home: {
    title: (x) => `ROMANDEWI Beauty, Spa & Wellness | Menu urutan & tempahan${x.locality ? ' di ' + x.locality : ''}`,
    description: 'Urutan badan, aromaterapi, tradisional, serta urutan kaki, bahu & kepala di ROMANDEWI Beauty, Spa & Wellness. 60, 90 atau 120 minit, dari RM69. Tambah RM20 sahaja pada harga 90 minit untuk sesi 120 minit.',
    eyebrow: 'Jeda ROMANDEWI',
    heroTitle: 'Beri diri anda ruang untuk bernafas.',
    heroLead: 'Tinggalkan seketika kesibukan harian dan luangkan masa untuk berehat. Pilih urutan anda, pilih berapa lama anda mahu berjeda, dan selebihnya serahkan kepada kami.',
    viewMenu: 'Lihat menu urutan',
    fromPrice: 'Urutan dari RM69 · 60, 90 atau 120 minit',
    offerEyebrow: 'Jeda yang lebih panjang',
    offerTitle: '120 minit, hanya RM20 lebih daripada 90 minit.',
    offerLead: 'Untuk semua jenis urutan dalam menu kami, sesi 120 minit ialah harga 90 minit ditambah RM20.',
    offerTableCaption: 'Harga 120 minit bagi setiap urutan',
    offerCol: { name: 'Urutan', p90: '90 minit', add: 'Tambah', p120: '120 minit' },
    offerCta: 'Tempah urutan 120 minit',
    menuEyebrow: 'Menu urutan',
    menuTitle: 'Pilih urutan anda dan berapa lama anda mahu berehat.',
    menuLead: 'Pilih tempoh untuk melihat harga, kemudian tempah dalam beberapa langkah.',
    fullMenu: 'Lihat menu penuh dan jadual harga',
    introEyebrow: 'Selamat datang',
    introTitle: 'Masa yang diluangkan, khas untuk anda.',
    introBody: [
      'ROMANDEWI Beauty, Spa & Wellness ialah tempat untuk berjeda seketika. Kami pastikan semuanya mudah: menu yang jelas, harga yang telus, dan masa berehat yang anda pilih sendiri.',
      'Tidak pasti urutan mana atau berapa lama? Hantar permintaan kepada kami dan beritahu apa yang anda inginkan.',
    ],
    aboutLink: 'Tentang ROMANDEWI',
    faqEyebrow: 'Lawatan pertama',
    faqTitle: 'Perkara yang baik untuk diketahui sebelum datang.',
    faqAll: 'Lihat semua soalan',
    contactEyebrow: 'Lawatan & hubungi',
    contactTitle: 'Cari kami dan hubungi kami.',
  },

  menu: {
    title: 'Menu urutan & harga | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Menu urutan penuh ROMANDEWI: Urutan Badan Relaxing, Aromaterapi, Tradisional, serta Urutan Kaki + Bahu & Kepala. Harga 60, 90 dan 120 minit dalam RM.',
    h1: 'Menu urutan',
    lead: 'Empat jenis urutan, tiga pilihan tempoh. Semua harga dalam ringgit Malaysia (RM).',
    tableTitle: 'Semua harga dengan sekali pandang',
    tableCaption: 'Harga urutan mengikut tempoh, dalam RM',
    colName: 'Urutan',
    offerNote: 'Harga 120 minit: harga 90 minit ditambah RM20, untuk semua jenis urutan.',
    askTitle: 'Ada soalan tentang rawatan?',
    askBody: 'Jika anda ingin tahu lebih lanjut sebelum menempah, atau anda mempunyai masalah kesihatan atau sedang hamil, sila hubungi kami terlebih dahulu.',
  },

  booking: {
    title: 'Tempah urutan | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Hantar permintaan tempahan urutan di ROMANDEWI Beauty, Spa & Wellness. Pilih rawatan dan tempoh, lihat harga, kemudian hantar permintaan anda.',
    h1: 'Tempah urutan',
    lead: 'Pilih urutan dan tempoh, beritahu kami bila anda mahu datang, kemudian hantar permintaan anda. Tempahan anda hanya disahkan apabila ROMANDEWI membalas.',
    inactiveTitle: 'Permintaan tempahan dalam talian belum dibuka',
    inactiveBody: 'Kami masih menyediakan saluran hubungan untuk tempahan. Anda boleh melihat menu dan harga di bawah; tempahan akan dibuka di sini tidak lama lagi.',
    liveTitle: 'Tempah dalam talian',
    liveBody: (p) => `Lihat slot sebenar yang tersedia dan buat tempahan di ${p || 'halaman tempahan kami'}. Slot dan pengesahan diuruskan di sana.`,
    liveCta: 'Buka halaman tempahan',
    liveNewTab: '(dibuka dalam tab baharu)',
    orRequest: 'Atau hantar permintaan kepada kami di bawah.',
    requiredNote: 'Ruangan bertanda “wajib” mesti diisi.',
    required: 'wajib',
    optional: 'pilihan',
    step1: 'Pilih urutan anda',
    step2: 'Pilih tempoh',
    step3: 'Bila anda mahu datang?',
    step3Hint: 'Ini ialah masa pilihan anda, bukan slot yang telah ditempah. Kami akan membalas untuk mengesahkan atau mencadangkan masa lain.',
    date: 'Tarikh pilihan',
    time: 'Masa pilihan',
    step4: 'Bagaimana anda mahu menghantar permintaan?',
    methodWhatsapp: 'WhatsApp',
    methodWhatsappHint: 'Membuka mesej WhatsApp dengan pilihan anda yang telah diisi. Tiada apa-apa dihantar sehingga anda menekan Hantar dalam WhatsApp.',
    methodEmail: 'Borang permintaan',
    methodEmailHint: 'Hantar permintaan anda melalui e-mel kepada ROMANDEWI. Kami akan membalas menggunakan butiran hubungan yang anda berikan.',
    contactTitle: 'Butiran hubungan anda',
    contactHint: 'Kami hanya menggunakan butiran ini untuk membalas permintaan tempahan ini. Sila berikan nombor telefon, alamat e-mel, atau kedua-duanya.',
    name: 'Nama anda',
    phone: 'Nombor telefon',
    phoneHint: 'Contoh: +60 12-345 6789',
    email: 'Alamat e-mel',
    note: 'Ada apa-apa lagi tentang tempahan anda?',
    noteHint: 'Contohnya tekanan urutan yang anda gemari. Jangan masukkan butiran kesihatan atau perubatan di sini; sila hubungi kami terus tentang perkara itu.',
    consent: (privacyHref) => `Saya telah membaca <a href="${privacyHref}">notis privasi</a> dan bersetuju ROMANDEWI menggunakan butiran ini untuk membalas permintaan saya.`,
    whatsappPrivacy: (privacyHref) => `Draf WhatsApp anda hanya mengandungi rawatan, tempoh, harga serta tarikh dan masa pilihan. Mahu kami telefon semula? Anda boleh berikan nombor anda dalam perbualan. Lihat <a href="${privacyHref}">notis privasi</a> kami.`,
    step5: 'Semak permintaan anda',
    summaryService: 'Urutan',
    summaryDuration: 'Tempoh',
    summaryPrice: 'Harga',
    summaryWhen: 'Tarikh dan masa pilihan',
    summaryNone: 'Belum dipilih',
    pendingNote: 'Ini ialah permintaan tempahan, bukan janji temu yang disahkan. Ia kekal belum disahkan sehingga ROMANDEWI membalas untuk mengesahkannya.',
    termsNote: 'Terma bayaran, deposit dan pembatalan belum diterbitkan. Sila tanya kami apabila kami membalas.',
    offerApplied: 'Termasuk tawaran 120 minit: harga 90 minit + RM20.',
    submitWhatsapp: 'Buka draf WhatsApp',
    submitEmail: 'Hantar permintaan tempahan',
    sending: 'Sedang menghantar…',
    errorSummary: 'Sila betulkan perkara berikut:',
    errService: 'Pilih jenis urutan.',
    errDuration: 'Pilih tempoh.',
    errDate: 'Masukkan tarikh pilihan bermula hari ini atau selepasnya.',
    errTime: 'Masukkan masa pilihan.',
    errMethod: 'Pilih cara untuk menghantar permintaan anda.',
    errName: 'Masukkan nama anda.',
    errContact: 'Masukkan nombor telefon atau alamat e-mel supaya kami boleh membalas.',
    errEmail: 'Masukkan alamat e-mel dalam format nama@contoh.com.',
    errPhone: 'Masukkan nombor telefon menggunakan angka, ruang, +, - atau kurungan.',
    errConsent: 'Tandakan kotak untuk mengesahkan anda telah membaca notis privasi.',
    errorPrefix: 'Ralat:',
    waOpened: 'WhatsApp sepatutnya kini dibuka dengan mesej anda. Permintaan anda hanya dihantar apabila anda menekan Hantar dalam WhatsApp, dan ia kekal belum disahkan sehingga ROMANDEWI mengesahkannya.',
    waBlocked: 'Jika WhatsApp tidak dibuka, gunakan pautan ini:',
    waLink: 'Buka mesej WhatsApp',
    sentTitle: 'Permintaan telah dihantar',
    sentBody: 'Permintaan anda telah dihantar kepada ROMANDEWI. Ia belum lagi tempahan yang disahkan: kami akan membalas untuk mengesahkan masa, atau mencadangkan masa lain.',
    failTitle: 'Permintaan anda tidak dihantar',
    failBody: 'Berlaku masalah dan kami tidak dapat mengesahkan penghantaran, jadi jangan anggap ia telah sampai. Butiran anda masih ada dalam borang. Sila cuba lagi sebentar lagi.',
    failWhatsapp: 'Anda juga boleh menghantar permintaan melalui WhatsApp.',
    noJs: 'Borang tempahan memerlukan JavaScript. Sila hidupkannya, atau gunakan butiran hubungan di halaman Lawatan kami.',
    waGreeting: 'Salam ROMANDEWI, saya ingin membuat permintaan tempahan:',
    waTreatment: 'Rawatan',
    waDuration: 'Tempoh',
    waPrice: 'Harga',
    waDate: 'Tarikh pilihan',
    waTime: 'Masa pilihan',
    waClose: 'Saya faham ini hanya permintaan sehingga disahkan. Terima kasih!',
    emailSubject: 'Permintaan tempahan baharu (laman web)',
  },

  visit: {
    title: (x) => `Lawati ROMANDEWI${x.locality ? ' di ' + x.locality : ''} | Alamat, waktu operasi & hubungi`,
    description: 'Cara mencari dan menghubungi ROMANDEWI Beauty, Spa & Wellness: alamat, waktu operasi, arah dan saluran hubungan.',
    h1: 'Lawati ROMANDEWI',
    lead: 'Semua yang anda perlukan untuk mencari kami dan merancang lawatan anda.',
    address: 'Alamat',
    hours: 'Waktu operasi',
    parking: 'Tempat letak kereta',
    directions: 'Cara ke sini',
    contact: 'Hubungi',
    openMap: 'Buka dalam peta',
    mapNewTab: '(dibuka dalam tab baharu)',
    pending: 'Akan datang',
    addressPending: 'Alamat kami akan diterbitkan di sini tidak lama lagi.',
    hoursPending: 'Waktu operasi kami akan diterbitkan di sini tidak lama lagi.',
    contactPending: 'Butiran hubungan kami akan diterbitkan di sini tidak lama lagi.',
    call: 'Telefon',
    whatsapp: 'WhatsApp',
    whatsappLabel: 'Hantar mesej WhatsApp kepada ROMANDEWI (dibuka dalam tab baharu)',
    emailUs: 'E-mel',
    days: { Mo: 'Isnin', Tu: 'Selasa', We: 'Rabu', Th: 'Khamis', Fr: 'Jumaat', Sa: 'Sabtu', Su: 'Ahad' },
    closed: 'Tutup',
    firstVisitTitle: 'Merancang lawatan pertama?',
    firstVisitBody: 'Lihat soalan lazim kami, atau tanya kami apa sahaja semasa membuat tempahan.',
  },

  faq: {
    title: 'Soalan lazim & lawatan pertama | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Jawapan tentang tempahan, harga, tawaran 120 minit dan perkara yang boleh dijangka di ROMANDEWI Beauty, Spa & Wellness.',
    h1: 'Soalan lazim & lawatan pertama',
    lead: 'Jika soalan anda tiada di sini, sila tanya kami semasa menghubungi kami.',
    groups: [
      {
        title: 'Tempahan & harga',
        items: [
          {
            q: 'Adakah janji temu saya disahkan sebaik sahaja saya menghantar permintaan?',
            a: () => '<p>Tidak. Permintaan yang dihantar melalui laman web, borang permintaan atau WhatsApp tidak mengesahkan janji temu. Ia kekal belum disahkan sehingga ROMANDEWI membalas untuk mengesahkan masa atau mencadangkan masa lain.</p>',
          },
          {
            q: 'Bagaimana tawaran 120 minit berfungsi?',
            a: () => '<p>Untuk semua jenis urutan, sesi 120 minit ialah harga 90 minit ditambah RM20. Contohnya, Urutan Badan Relaxing berharga RM149 untuk 90 minit dan RM169 untuk 120 minit.</p>',
          },
          {
            q: 'Berapakah harga setiap urutan?',
            a: (x) => `<p>Harga bermula dari RM69 untuk Urutan Kaki + Bahu &amp; Kepala selama 60 minit. Lihat semua harga dalam <a href="${x.href('menu')}">menu urutan</a> kami.</p>`,
          },
          {
            q: 'Bagaimana cara bayaran, dan adakah polisi pembatalan?',
            a: () => '<p>Terma bayaran, deposit dan pembatalan kami belum diterbitkan di laman web ini. Sila tanya kami apabila kami membalas permintaan tempahan anda.</p>',
          },
        ],
      },
      {
        title: 'Lawatan anda',
        items: [
          {
            q: 'Apakah yang patut saya pakai, dan bila patut saya tiba?',
            a: () => '<p>Sila tanya kami semasa membuat tempahan, dan kami akan maklumkan perkara yang boleh dijangka untuk rawatan anda.</p>',
          },
          {
            q: 'Bagaimana saya boleh beritahu tekanan urutan yang saya gemari?',
            a: () => '<p>Anda boleh nyatakannya dalam permintaan tempahan atau semasa tiba. Beritahu kami jika anda lebih suka tekanan yang lembut atau lebih kuat.</p>',
          },
          {
            q: 'Saya mempunyai keperluan keselesaan atau akses. Siapa yang boleh saya hubungi?',
            a: (x) => `<p>Sila hubungi kami sebelum menempah supaya kami boleh berbincang tentang apa yang boleh disediakan untuk lawatan anda. ${x.contactSentence}</p>`,
          },
          {
            q: 'Saya hamil atau mempunyai masalah kesihatan. Bolehkah saya menempah?',
            a: (x) => `<p>Sila hubungi kami sebelum menempah. Kami tidak dapat memberikan nasihat perubatan; jika anda tidak pasti sama ada urutan sesuai untuk anda, dapatkan nasihat doktor terlebih dahulu. ${x.contactSentence}</p>`,
          },
        ],
      },
    ],
    contactYes: (link) => `Butiran hubungan kami ada di <a href="${link}">halaman Lawatan</a>.`,
    contactNo: 'Butiran hubungan kami akan diterbitkan di laman web ini tidak lama lagi.',
  },

  about: {
    title: 'Tentang ROMANDEWI Beauty, Spa & Wellness',
    description: 'ROMANDEWI Beauty, Spa & Wellness: tempat yang mesra untuk berjeda seketika, dengan menu urutan yang jelas dan harga yang telus.',
    h1: 'Tentang ROMANDEWI',
    lead: 'Ruang untuk bermula semula, dengan masa untuk berehat.',
    pauseTitle: 'Jeda ROMANDEWI',
    pauseBody: [
      'Hari-hari yang sibuk jarang memberi kita ruang untuk berhenti seketika. Bagi kami, urutan yang baik bermula dengan ruang itu: masa yang diluangkan, tanpa tergesa-gesa, dan milik anda.',
      'Itulah sebabnya menu kami disusun mengikut masa. Pilih 60, 90 atau 120 minit, mengikut jeda yang sesuai dengan hari anda. Untuk jeda yang lebih panjang, sesi 120 minit hanya RM20 lebih daripada 90 minit.',
    ],
    menuTitle: 'Apa yang kami tawarkan',
    menuBody: 'Empat jenis urutan: Urutan Badan Relaxing, Urutan Badan Aromaterapi, Urutan Badan Tradisional, serta Urutan Kaki + Bahu & Kepala.',
  },

  privacy: {
    title: 'Notis privasi | ROMANDEWI Beauty, Spa & Wellness',
    description: 'Cara laman web ROMANDEWI mengendalikan maklumat anda semasa anda melayari laman atau menghantar permintaan tempahan.',
    h1: 'Notis privasi',
    updated: (d) => `Kemas kini terakhir: ${d}`,
    intro: (x) => `<p>Notis ini menerangkan apa yang berlaku kepada maklumat anda apabila anda menggunakan laman web ROMANDEWI Beauty, Spa &amp; Wellness. Notis ini disediakan dalam Bahasa Malaysia dan bahasa Inggeris.</p><p>${x.contactSentencePrivacy}</p>`,
    who: (x) => x.hasContact
      ? `Ada soalan tentang maklumat anda? Hubungi ROMANDEWI: ${x.contactList}.`
      : 'Butiran hubungan perniagaan kami akan diterbitkan di laman web ini. Sementara itu, anda boleh bertanya tentang maklumat anda semasa menghubungi kami.',
    sections: (x) => {
      const s = [];
      s.push({
        h: 'Melayari laman web ini',
        b: `<p>Laman web ini tidak menggunakan kuki, analitik, penjejak pengiklanan atau kandungan pihak ketiga yang dibenamkan, dan tidak menyimpan maklumat dalam pelayar anda. Halaman dan imej kami disajikan dari laman web kami sendiri, dan kami menggunakan fon sedia ada pada peranti anda.</p><p>Seperti kebanyakan laman web, penyedia hos kami${x.hostingProvider ? ` (${x.hostingProvider})` : ''} mungkin menyimpan log teknikal standard secara automatik apabila anda melawat, seperti alamat IP, jenis pelayar, halaman yang diminta dan masa. Log ini digunakan untuk mengendalikan dan melindungi laman web.</p><p>Pautan untuk berkongsi artikel ke WhatsApp atau Facebook hanya membuka perkhidmatan itu apabila anda menekannya.</p>`,
      });
      if (!x.hasWhatsapp && !x.hasForm && !x.hasBookingUrl) {
        s.push({
          h: 'Permintaan tempahan',
          b: '<p>Permintaan tempahan dalam talian belum dibuka di laman web ini. Apabila ia dibuka, notis ini akan dikemas kini untuk menerangkan cara maklumat tersebut dikendalikan.</p>',
        });
      }
      if (x.hasForm) {
        s.push({
          h: 'Borang permintaan tempahan',
          b: `<p>Apabila anda menghantar borang permintaan, kami mengumpul: nama anda; nombor telefon dan/atau alamat e-mel anda; urutan, tempoh, harga serta tarikh dan masa pilihan anda; sebarang nota yang anda tambah; dan pengesahan bahawa anda telah membaca notis ini.</p>
<p>Kami menggunakan maklumat ini hanya untuk membalas permintaan anda dan mengatur janji temu anda. Jangan masukkan butiran kesihatan atau perubatan dalam borang.</p>
<p>Borang ini dihantar melalui <strong>Web3Forms</strong>, perkhidmatan borang pihak ketiga, yang memajukan permintaan anda ke peti masuk e-mel perniagaan ROMANDEWI. Web3Forms menyatakan bahawa pelayannya terletak di Amerika Syarikat, bahawa ia tidak menyimpan serahan borang, dan bahawa log pelayannya mungkin mengandungi maklumat peribadi yang dipadam secara berkala. Permintaan anda kemudiannya disimpan dalam peti masuk e-mel ROMANDEWI, dan oleh penyedia e-mel bagi peti masuk tersebut.</p>
<p>Borang hanya menghantar maklumat anda apabila anda menekan “Hantar permintaan tempahan”. Tiada apa-apa yang anda taip dihantar sebelum itu.</p>`,
        });
      }
      if (x.hasWhatsapp) {
        s.push({
          h: 'Tempahan melalui WhatsApp',
          b: '<p>Jika anda memilih WhatsApp, laman web ini membuka mesej WhatsApp kepada ROMANDEWI yang telah diisi dengan urutan, tempoh, harga serta tarikh dan masa pilihan anda. Laman web ini sendiri tidak menghantar atau menyimpan mesej tersebut. Ia hanya dihantar jika anda menekan Hantar dalam WhatsApp.</p><p>Selepas dihantar, mesej anda dan butiran profil WhatsApp anda (seperti nombor telefon dan nama) dikongsi dengan ROMANDEWI melalui WhatsApp, yang dikendalikan oleh WhatsApp/Meta di bawah dasar privasinya sendiri.</p>',
        });
      }
      if (x.hasBookingUrl) {
        s.push({
          h: 'Halaman tempahan dalam talian',
          b: `<p>Pautan “Tempah dalam talian” kami membawa anda ke ${x.bookingProviderName ? `<strong>${x.bookingProviderName}</strong>, ` : ''}halaman tempahan luaran. Maklumat yang anda masukkan di sana dikendalikan oleh penyedia tersebut di bawah dasar privasinya sendiri, dan dikongsi dengan ROMANDEWI untuk menguruskan tempahan anda.</p>`,
        });
      }
      if (x.hasWhatsapp || x.hasForm || x.hasBookingUrl) {
        s.push({
          h: 'Penyimpanan dan perkongsian maklumat',
          b: '<p>Kami menggunakan butiran anda hanya untuk mengendalikan permintaan tempahan dan lawatan anda. Kami tidak menjual maklumat anda atau menggunakannya untuk pemasaran. Kami menyimpan mesej tempahan hanya selama yang diperlukan untuk menguruskan janji temu anda dan rekod perniagaan kami.</p>',
        });
      }
      s.push({
        h: 'Pilihan dan hak anda',
        b: `<p>Anda boleh meminta untuk mengakses atau membetulkan maklumat peribadi anda yang kami simpan, atau bertanya tentang cara ia digunakan. ${x.contactSentence}</p>`,
      });
      return s;
    },
  },

  notFound: { title: 'Halaman tidak ditemui' },

  footer: {
    explore: 'Teroka',
    visitHead: 'Lawatan',
    noteRequest: 'Permintaan tempahan hanya disahkan apabila ROMANDEWI membalas.',
    rights: (y) => `© ${y} ROMANDEWI Beauty, Spa & Wellness`,
    langHead: 'Bahasa',
  },

  contactBlock: {
    pending: 'Alamat, waktu operasi dan butiran hubungan kami akan diterbitkan di sini tidak lama lagi.',
    seeVisit: 'Alamat, waktu & arah',
  },
  newTab: '(dibuka dalam tab baharu)',
};
