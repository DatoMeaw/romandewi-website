// Wording for the slider, treatment pages, gallery, reviews and journal, in both languages.
// Same rules as en.js / ms.js: nothing here states a fact the business hasn't confirmed.
module.exports = {
  en: {
    slugs: {
      't-relaxing': 'menu/urutan-badan-relaxing', 't-aromaterapi': 'menu/urutan-badan-aromaterapi',
      't-tradisional': 'menu/urutan-badan-tradisional', 't-kaki-bahu-kepala': 'menu/urutan-kaki-bahu-kepala',
      gallery: 'gallery', reviews: 'reviews', journal: 'journal',
      'j-choose': 'journal/60-90-or-120-minutes', 'j-first': 'journal/your-first-massage', 'j-after': 'journal/keeping-the-calm',
    },
    nav: { menu: 'Treatments', gallery: 'Gallery', reviews: 'Reviews', journal: 'Journal' },
    slider: { label: 'Highlights', prev: 'Previous slide', next: 'Next slide', pause: 'Pause slides', play: 'Play slides', go: (n, t) => `Slide ${n}: ${t}` },
    slides: [
      { tab: 'The pause', title: 'A little more room to breathe.', text: 'Step out of the rush and give yourself time to unwind.', cta: 'See our treatments', to: 'menu' },
      { tab: '120 minutes', title: 'Stay two hours. Add only RM20.', text: 'Every massage on our menu: the 90-minute price plus RM20 gives you 120 minutes.', cta: 'See the 120-minute prices', to: '#offer' },
      { tab: 'Feet, shoulders, head', title: 'Start with an hour, from RM69.', text: 'Urutan Kaki + Bahu & Kepala, for the parts of you that carry the day.', cta: 'View this treatment', to: 't-kaki-bahu-kepala' },
    ],
    intro: {
      title: 'A place to put the day down.',
      body: ['ROMANDEWI is built around one simple thing: time. You choose the massage, you choose how long to stay, and the price is right there before you book.', 'Four massages. Sixty, ninety or a hundred and twenty minutes. Nothing to work out when you arrive.'],
      link: 'About ROMANDEWI',
    },
    treatments: { title: 'Four ways to unwind', lead: 'Each one comes in 60, 90 or 120 minutes.', from: (p) => `From RM${p}`, view: 'View treatment', all: 'Compare all prices' },
    offer: { title: 'The longer pause', lead: 'Take any 90-minute massage, add RM20, and stay for 120 minutes. It works for every massage on the menu.', cta: 'Book 120 minutes', imgAlt: 'Three candles of rising height, standing for 60, 90 and 120 minutes' },
    steps: {
      title: 'How your visit comes together',
      items: [
        ['Choose', 'Pick a massage and how long you want to stay. The price shows straight away.'],
        ['Ask', 'Send the day and time you would like.'],
        ['Hear back', 'ROMANDEWI replies to confirm, or suggests another time.'],
        ['Pause', 'Come in, put the phone away, and let the time be yours.'],
      ],
    },
    gallery: {
      title: 'Gallery | ROMANDEWI Beauty, Spa & Wellness', description: 'The mood of ROMANDEWI in pictures: candlelight, frangipani, warm wood and soft linen.',
      h1: 'Gallery', lead: 'Candlelight, frangipani, warm wood and soft linen: the feeling we have in mind.',
      homeTitle: 'The mood', homeLink: 'Open the gallery',
      note: 'These pictures are original illustrations made for this website. They are not photographs of our rooms or team.',
      photosTitle: 'At ROMANDEWI', moodTitle: 'The mood', open: (t) => `Enlarge: ${t}`, close: 'Close', prev: 'Previous picture', next: 'Next picture',
    },
    alts: {
      'hero-evening': 'Candles, smooth black stones and rolled towels in front of a glowing carved screen', 'hero-water': 'Frangipani floating in a brass bowl beside candles on burgundy cloth',
      'hero-stones': 'A stack of black stones topped with a frangipani, beside a lit candle', relaxing: 'Folded cream and blush towels with frangipani flowers', aromaterapi: 'Amber glass bottles, a small bowl with a flower and a pink candle',
      tradisional: 'A brass bowl of frangipani between two candles, in front of a carved screen', 'kaki-bahu-kepala': 'A wide bowl of water with floating frangipani, stones and a rolled towel',
      offer: 'Three lit candles of rising height on a dark wooden tray', flower: 'A white frangipani with a golden centre on blush cloth', lantern: 'Three candles glowing in front of a carved wooden screen',
      stones: 'Balanced black stones with a frangipani on top', linen: 'Rolled towels in cream, blush and burgundy',
    },
    reviews: {
      title: 'Guest reviews | ROMANDEWI Beauty, Spa & Wellness', description: 'What guests say about their time at ROMANDEWI Beauty, Spa & Wellness.',
      h1: 'Guest reviews', lead: 'Real words from real guests, and nothing else.',
      homeTitle: 'What guests say', all: 'Read all reviews',
      emptyTitle: 'Our guest book is open.', emptyBody: 'We only publish reviews from people who have really visited, so this page starts empty. If you have been to ROMANDEWI, we would love to hear how it felt.',
      write: 'Write a review', source: (s) => `Posted on ${s}`, stars: (n) => `${n} out of 5 stars`, prev: 'Previous review', next: 'Next review',
      sampleTag: 'Sample', sampleNote: 'Preview only: these cards show the layout. They are not real reviews and are left out of the live website.',
      samples: ['A guest’s own words will appear here, exactly as they wrote them.', 'A longer review fits comfortably too. The card grows with the text, so nobody’s story has to be cut short to match the others beside it.', 'Short reviews look good as well.', 'Each review can show the treatment the guest had and where the review was posted.'],
      sampleName: 'Guest name', sampleMeta: 'Treatment, month and year',
    },
    journal: {
      title: 'Journal | ROMANDEWI Beauty, Spa & Wellness', description: 'Short reads from ROMANDEWI on choosing a massage, preparing for a first visit and keeping the calm afterwards.',
      h1: 'Journal', lead: 'Short reads for before, during and after your pause.', homeTitle: 'From the journal', all: 'All articles', read: (m) => `${m} min read`, more: 'Keep reading',
      share: 'Share this', copy: 'Copy link', copied: 'Link copied', copyFail: 'Copy the address from your browser', back: 'All articles',
      posts: {
        'j-choose': {
          img: 'offer', mins: 2, title: '60, 90 or 120 minutes: how to choose', desc: 'A simple way to decide how long to book, with the prices side by side.',
          html: (x) => `<p>Most people choose a massage first and a length second. Try it the other way round. Ask how much of the day you can truly give away, then pick the massage that fits inside it.</p>
<h2>60 minutes, when the day is full</h2><p>An hour is a clear, contained break. It fits between other plans, and it is the easiest way to try ROMANDEWI for the first time. If there is one area you care about most, say so when you book.</p>
<h2>90 minutes, when you want to slow down properly</h2><p>The extra half hour takes the hurry out of it. You are not watching the clock in your head, because there is still time left.</p>
<h2>120 minutes, when the pause is the plan</h2><p>Two hours is for days you have set aside. At ROMANDEWI it costs RM20 more than 90 minutes, whichever massage you choose:</p>${x.offerTable}
<h2>Still not sure?</h2><p>Count back from the time you need to leave, and allow a little space on both sides so you don’t arrive rushed or leave in a hurry.</p>`,
        },
        'j-first': {
          img: 'relaxing', mins: 3, title: 'Your first massage: what to ask before you go', desc: 'Seven good questions that make a first visit feel easy.',
          html: () => `<p>A first visit anywhere comes with small unknowns. None of these questions are silly, and any good spa will be glad you asked.</p>
<ol><li><strong>What should I wear or bring?</strong> Ask what is provided and what you will change into.</li><li><strong>How early should I arrive?</strong> A few unhurried minutes make a difference to how you settle in.</li><li><strong>Can I ask for lighter or firmer pressure?</strong> Say what you like at the start, and speak up if it changes.</li><li><strong>Who will be giving my massage?</strong> If you have a preference, mention it when you book.</li><li><strong>Will any oils or scents be used?</strong> Raise allergies, sensitive skin or scents you dislike before the day.</li><li><strong>How do I pay, and what if I need to move the time?</strong> Better known before than after.</li><li><strong>Is there anything about my health you should know?</strong> If you are pregnant, recovering, or unsure about a condition, check with your doctor and tell the spa before booking.</li></ol>
<p>Then stop planning. You don’t need to make conversation, and you don’t need to do anything right.</p>`,
        },
        'j-after': {
          img: 'lantern', mins: 2, title: 'Keeping the calm after you leave', desc: 'Small, ordinary ways to make a quiet hour last into the evening.',
          html: () => `<p>The hour ends, the door opens, and there is the car park. Here is how to stop the day rushing straight back in.</p>
<h2>Leave a gap</h2><p>Try not to book anything for the hour after. Even fifteen spare minutes keeps you from going from still to hurried in one step.</p>
<h2>Let the phone wait</h2><p>Messages will still be there. Give yourself the journey home before you open them.</p>
<h2>Keep the evening small</h2><p>Something warm to drink, a simple dinner, softer lights. Choose one thing you enjoy, and leave the rest of the list for tomorrow.</p>
<h2>Decide when the next pause is</h2><p>It doesn’t have to be a massage. A walk or a quiet cup of tea counts. It only has to be in the diary, so it doesn’t get pushed out.</p>`,
        },
      },
    },
    treat: {
      titleTail: 'times and prices', durations: 'Choose your time', suits: 'Choose this if', know: 'Good to know', others: 'More ways to unwind', back: 'All treatments',
      knowItems: ['Tell us if you prefer lighter or firmer pressure.', 'If you are pregnant or have a health condition, please contact us before booking.', '120 minutes costs the 90-minute price plus RM20.'],
      items: {
        relaxing: { desc: 'Urutan Badan Relaxing at ROMANDEWI: a relaxing body massage. RM99 for 60 minutes, RM149 for 90, RM169 for 120.', lead: 'A body massage for when you simply want to slow down.', body: 'There is no target to reach and nothing to fix. This is the one to choose when the best thing you could do is very little. Lie down, let someone else take over, and let the time pass quietly.', suits: ['you want to switch off, more than anything else', 'it’s your first massage and you want an easy place to start', 'you’re giving yourself a break after a full week'] },
        aromaterapi: { desc: 'Urutan Badan Aromaterapi at ROMANDEWI: a body massage with aromatherapy. RM109 for 60 minutes, RM159 for 90, RM179 for 120.', lead: 'A body massage with aromatherapy, where scent sets the pace.', body: 'Scent has a way of changing a room before anything else does. Here it is part of the massage, so there is something gentle to come back to whenever your mind wanders.', suits: ['scent is part of how you unwind', 'you want your massage to feel like an occasion', 'you’d like something different from a plain body massage'], extra: 'Have an allergy, sensitive skin or a scent you dislike? Tell us before you book.' },
        tradisional: { desc: 'Urutan Badan Tradisional at ROMANDEWI: a body massage in a traditional style. RM119 for 60 minutes, RM169 for 90, RM189 for 120.', lead: 'A body massage in a traditional style.', body: 'Urutan has been part of life here for generations. If that is the kind of massage you grew up knowing, or the kind you have always wanted to try, begin here.', suits: ['you prefer a traditional style of urutan', 'you’re visiting and want to try one', 'it’s the massage your family has always asked for'] },
        'kaki-bahu-kepala': { desc: 'Urutan Kaki + Bahu & Kepala at ROMANDEWI: feet, shoulders and head. RM69 for 60 minutes, RM99 for 90, RM119 for 120.', lead: 'Feet, shoulders and head, in one sitting.', body: 'Some days it’s the standing. Some days it’s the screen. This one leaves the rest and stays with the three places that tend to notice both, and it has the gentlest price on our menu.', suits: ['you’ve been on your feet, or at a desk, all day', 'you’d rather focus on a few areas than a body massage', 'you want to try ROMANDEWI from RM69'] },
      },
    },
    close: { title: 'Whenever you’re ready to pause.', cta: 'Book a massage' },
    social: 'Follow',
  },

  ms: {
    slugs: {
      't-relaxing': 'menu/urutan-badan-relaxing', 't-aromaterapi': 'menu/urutan-badan-aromaterapi',
      't-tradisional': 'menu/urutan-badan-tradisional', 't-kaki-bahu-kepala': 'menu/urutan-kaki-bahu-kepala',
      gallery: 'galeri', reviews: 'ulasan', journal: 'jurnal',
      'j-choose': 'jurnal/60-90-atau-120-minit', 'j-first': 'jurnal/urutan-pertama-anda', 'j-after': 'jurnal/mengekalkan-ketenangan',
    },
    nav: { menu: 'Rawatan', gallery: 'Galeri', reviews: 'Ulasan', journal: 'Jurnal' },
    slider: { label: 'Sorotan', prev: 'Slaid sebelumnya', next: 'Slaid seterusnya', pause: 'Jeda slaid', play: 'Mainkan slaid', go: (n, t) => `Slaid ${n}: ${t}` },
    slides: [
      { tab: 'Jeda anda', title: 'Beri diri anda ruang untuk bernafas.', text: 'Tinggalkan seketika kesibukan harian dan luangkan masa untuk berehat.', cta: 'Lihat rawatan kami', to: 'menu' },
      { tab: '120 minit', title: 'Dua jam penuh. Tambah RM20 sahaja.', text: 'Untuk semua jenis urutan: harga 90 minit ditambah RM20, dan anda dapat 120 minit.', cta: 'Lihat harga 120 minit', to: '#offer' },
      { tab: 'Kaki, bahu, kepala', title: 'Mulakan dengan sejam, dari RM69.', text: 'Urutan Kaki + Bahu & Kepala, untuk bahagian badan yang paling banyak menanggung hari anda.', cta: 'Lihat rawatan ini', to: 't-kaki-bahu-kepala' },
    ],
    intro: {
      title: 'Tempat untuk melepaskan penat seharian.',
      body: ['ROMANDEWI dibina atas satu perkara yang mudah: masa. Anda pilih urutannya, anda pilih berapa lama, dan harganya jelas sebelum anda menempah.', 'Empat jenis urutan. Enam puluh, sembilan puluh atau seratus dua puluh minit. Tiada apa yang perlu dikira apabila anda tiba.'],
      link: 'Tentang ROMANDEWI',
    },
    treatments: { title: 'Empat cara untuk berehat', lead: 'Setiap satu ditawarkan dalam 60, 90 atau 120 minit.', from: (p) => `Dari RM${p}`, view: 'Lihat rawatan', all: 'Bandingkan semua harga' },
    offer: { title: 'Jeda yang lebih panjang', lead: 'Pilih mana-mana urutan 90 minit, tambah RM20, dan nikmati 120 minit. Tawaran ini untuk semua jenis urutan dalam menu.', cta: 'Tempah 120 minit', imgAlt: 'Tiga batang lilin yang semakin tinggi, melambangkan 60, 90 dan 120 minit' },
    steps: {
      title: 'Perjalanan lawatan anda',
      items: [
        ['Pilih', 'Pilih urutan dan tempoh yang anda mahu. Harganya terus dipaparkan.'],
        ['Minta', 'Hantar hari dan masa yang anda inginkan.'],
        ['Tunggu balasan', 'ROMANDEWI membalas untuk mengesahkan, atau mencadangkan masa lain.'],
        ['Berjeda', 'Datang, simpan telefon anda, dan nikmati masa itu sepenuhnya.'],
      ],
    },
    gallery: {
      title: 'Galeri | ROMANDEWI Beauty, Spa & Wellness', description: 'Suasana ROMANDEWI dalam gambar: cahaya lilin, bunga kemboja, kayu yang hangat dan linen yang lembut.',
      h1: 'Galeri', lead: 'Cahaya lilin, bunga kemboja, kayu yang hangat dan linen yang lembut: suasana yang kami bayangkan.',
      homeTitle: 'Suasana', homeLink: 'Buka galeri',
      note: 'Gambar-gambar ini ialah ilustrasi asli yang dihasilkan untuk laman web ini. Ia bukan foto bilik atau pasukan kami.',
      photosTitle: 'Di ROMANDEWI', moodTitle: 'Suasana', open: (t) => `Besarkan: ${t}`, close: 'Tutup', prev: 'Gambar sebelumnya', next: 'Gambar seterusnya',
    },
    alts: {
      'hero-evening': 'Lilin, batu hitam yang licin dan gulungan tuala di hadapan tirai kayu berukir yang bercahaya', 'hero-water': 'Bunga kemboja terapung dalam mangkuk tembaga di sebelah lilin, di atas kain merah tua',
      'hero-stones': 'Susunan batu hitam dengan bunga kemboja di atasnya, di sebelah lilin yang menyala', relaxing: 'Tuala krim dan merah jambu yang dilipat bersama bunga kemboja', aromaterapi: 'Botol kaca perang, mangkuk kecil berisi bunga dan lilin merah jambu',
      tradisional: 'Mangkuk tembaga berisi bunga kemboja di antara dua batang lilin, di hadapan tirai berukir', 'kaki-bahu-kepala': 'Mangkuk air yang lebar dengan bunga kemboja terapung, batu dan gulungan tuala',
      offer: 'Tiga batang lilin menyala yang semakin tinggi di atas dulang kayu gelap', flower: 'Bunga kemboja putih berpusat keemasan di atas kain merah jambu', lantern: 'Tiga batang lilin bercahaya di hadapan tirai kayu berukir',
      stones: 'Batu hitam yang disusun seimbang dengan bunga kemboja di atasnya', linen: 'Gulungan tuala berwarna krim, merah jambu dan merah tua',
    },
    reviews: {
      title: 'Ulasan tetamu | ROMANDEWI Beauty, Spa & Wellness', description: 'Kata tetamu tentang masa mereka di ROMANDEWI Beauty, Spa & Wellness.',
      h1: 'Ulasan tetamu', lead: 'Kata-kata sebenar daripada tetamu sebenar, itu sahaja.',
      homeTitle: 'Kata tetamu kami', all: 'Baca semua ulasan',
      emptyTitle: 'Buku tetamu kami sudah dibuka.', emptyBody: 'Kami hanya menerbitkan ulasan daripada mereka yang benar-benar pernah datang, jadi halaman ini bermula kosong. Jika anda pernah ke ROMANDEWI, kami ingin mendengar pengalaman anda.',
      write: 'Tulis ulasan', source: (s) => `Disiarkan di ${s}`, stars: (n) => `${n} daripada 5 bintang`, prev: 'Ulasan sebelumnya', next: 'Ulasan seterusnya',
      sampleTag: 'Contoh', sampleNote: 'Pratonton sahaja: kad ini menunjukkan susun atur. Ia bukan ulasan sebenar dan tidak disertakan dalam laman web sebenar.',
      samples: ['Kata-kata tetamu akan dipaparkan di sini, sama seperti yang mereka tulis.', 'Ulasan yang lebih panjang juga muat dengan selesa. Kad ini membesar mengikut teks, jadi tiada cerita yang perlu dipendekkan supaya sama dengan kad di sebelahnya.', 'Ulasan yang pendek pun nampak kemas.', 'Setiap ulasan boleh menunjukkan rawatan yang dipilih tetamu dan tempat ulasan itu disiarkan.'],
      sampleName: 'Nama tetamu', sampleMeta: 'Rawatan, bulan dan tahun',
    },
    journal: {
      title: 'Jurnal | ROMANDEWI Beauty, Spa & Wellness', description: 'Bacaan ringkas daripada ROMANDEWI tentang memilih urutan, persediaan lawatan pertama dan mengekalkan ketenangan selepasnya.',
      h1: 'Jurnal', lead: 'Bacaan ringkas untuk sebelum, semasa dan selepas anda berjeda.', homeTitle: 'Daripada jurnal', all: 'Semua artikel', read: (m) => `Bacaan ${m} minit`, more: 'Teruskan membaca',
      share: 'Kongsi', copy: 'Salin pautan', copied: 'Pautan disalin', copyFail: 'Salin alamat daripada pelayar anda', back: 'Semua artikel',
      posts: {
        'j-choose': {
          img: 'offer', mins: 2, title: '60, 90 atau 120 minit: cara memilih', desc: 'Cara mudah untuk menentukan tempoh, dengan harga disusun bersebelahan.',
          html: (x) => `<p>Kebanyakan orang memilih jenis urutan dahulu, kemudian tempohnya. Cuba terbalikkan. Tanya diri berapa banyak masa yang benar-benar boleh anda luangkan hari itu, kemudian pilih urutan yang sesuai dengannya.</p>
<h2>60 minit, apabila hari anda padat</h2><p>Sejam ialah rehat yang ringkas dan jelas. Ia mudah dimuatkan di antara urusan lain, dan cara paling senang untuk mencuba ROMANDEWI buat kali pertama. Jika ada satu bahagian yang paling anda utamakan, beritahu kami semasa menempah.</p>
<h2>90 minit, apabila anda mahu benar-benar perlahan</h2><p>Tambahan setengah jam menghilangkan rasa tergesa-gesa. Anda tidak perlu mengira masa dalam kepala, kerana masih ada masa yang berbaki.</p>
<h2>120 minit, apabila berehat itulah rancangannya</h2><p>Dua jam sesuai untuk hari yang memang anda khaskan. Di ROMANDEWI, harganya RM20 lebih daripada 90 minit, untuk mana-mana urutan yang anda pilih:</p>${x.offerTable}
<h2>Masih belum pasti?</h2><p>Kira semula dari waktu anda perlu pulang, dan tinggalkan sedikit ruang sebelum dan selepas supaya anda tidak tiba atau pulang dalam keadaan terkejar-kejar.</p>`,
        },
        'j-first': {
          img: 'relaxing', mins: 3, title: 'Urutan pertama anda: apa yang patut ditanya', desc: 'Tujuh soalan yang menjadikan lawatan pertama terasa mudah.',
          html: () => `<p>Lawatan pertama ke mana-mana pun ada perkara kecil yang kita tidak pasti. Tiada soalan yang remeh di sini, dan spa yang baik pasti gembira anda bertanya.</p>
<ol><li><strong>Apa yang patut saya pakai atau bawa?</strong> Tanya apa yang disediakan dan apa yang akan anda pakai.</li><li><strong>Berapa awal saya patut tiba?</strong> Beberapa minit tanpa tergesa-gesa membantu anda menyesuaikan diri.</li><li><strong>Bolehkah saya minta tekanan yang lebih lembut atau lebih kuat?</strong> Nyatakan pilihan anda dari awal, dan beritahu jika ia berubah.</li><li><strong>Siapa yang akan mengurut saya?</strong> Jika anda ada pilihan, nyatakannya semasa menempah.</li><li><strong>Adakah minyak atau wangian digunakan?</strong> Maklumkan alahan, kulit sensitif atau bau yang anda tidak suka sebelum hari tersebut.</li><li><strong>Bagaimana cara bayaran, dan bagaimana jika saya perlu menukar masa?</strong> Lebih baik tahu lebih awal.</li><li><strong>Adakah perkara tentang kesihatan saya yang perlu dimaklumkan?</strong> Jika anda hamil, sedang pulih, atau tidak pasti tentang sesuatu keadaan, rujuk doktor anda dan beritahu pihak spa sebelum menempah.</li></ol>
<p>Selepas itu, berhentilah merancang. Anda tidak perlu berbual, dan tiada cara yang salah untuk berehat.</p>`,
        },
        'j-after': {
          img: 'lantern', mins: 2, title: 'Mengekalkan ketenangan selepas pulang', desc: 'Cara kecil dan biasa untuk membawa sejam yang tenang hingga ke malam.',
          html: () => `<p>Masa pun tamat, pintu dibuka, dan anda kembali ke tempat letak kereta. Begini caranya supaya kesibukan tidak terus menyerbu masuk.</p>
<h2>Tinggalkan sedikit ruang</h2><p>Cuba jangan atur apa-apa untuk sejam selepasnya. Lima belas minit pun sudah cukup supaya anda tidak terus bertukar daripada tenang kepada terkejar-kejar.</p>
<h2>Biarkan telefon menunggu</h2><p>Mesej itu tidak akan ke mana-mana. Beri diri anda perjalanan pulang dahulu sebelum membukanya.</p>
<h2>Jadikan malam itu ringkas</h2><p>Minuman panas, makan malam yang mudah, lampu yang lebih malap. Pilih satu perkara yang anda suka, dan tinggalkan yang lain untuk esok.</p>
<h2>Tentukan bila jeda yang seterusnya</h2><p>Ia tidak semestinya urutan. Berjalan kaki atau secawan teh dalam suasana sunyi pun dikira. Yang penting, ia ada dalam jadual supaya tidak terlepas.</p>`,
        },
      },
    },
    treat: {
      titleTail: 'tempoh dan harga', durations: 'Pilih masa anda', suits: 'Pilih ini jika', know: 'Baik untuk diketahui', others: 'Cara lain untuk berehat', back: 'Semua rawatan',
      knowItems: ['Beritahu kami jika anda suka tekanan yang lebih lembut atau lebih kuat.', 'Jika anda hamil atau mempunyai masalah kesihatan, sila hubungi kami sebelum menempah.', '120 minit ialah harga 90 minit ditambah RM20.'],
      items: {
        relaxing: { desc: 'Urutan Badan Relaxing di ROMANDEWI: urutan badan yang santai. RM99 untuk 60 minit, RM149 untuk 90 minit, RM169 untuk 120 minit.', lead: 'Urutan badan untuk saat anda hanya mahu memperlahankan langkah.', body: 'Tiada sasaran yang perlu dicapai dan tiada apa yang perlu dibaiki. Inilah pilihannya apabila perkara terbaik yang boleh anda lakukan ialah tidak melakukan apa-apa. Baring, serahkan kepada kami, dan biarkan masa berlalu dengan tenang.', suits: ['anda mahu berehat sepenuhnya, lebih daripada yang lain', 'ini urutan pertama anda dan anda mahu bermula dengan yang mudah', 'anda mahu memberi diri rehat selepas seminggu yang padat'] },
        aromaterapi: { desc: 'Urutan Badan Aromaterapi di ROMANDEWI: urutan badan dengan aromaterapi. RM109 untuk 60 minit, RM159 untuk 90 minit, RM179 untuk 120 minit.', lead: 'Urutan badan dengan aromaterapi, dengan haruman yang menentukan rentaknya.', body: 'Haruman boleh mengubah suasana sebuah bilik sebelum perkara lain sempat berubah. Di sini, ia menjadi sebahagian daripada urutan, supaya ada sesuatu yang lembut untuk anda kembali setiap kali fikiran melayang.', suits: ['haruman ialah sebahagian daripada cara anda berehat', 'anda mahu urutan ini terasa istimewa', 'anda mahukan sesuatu yang berbeza daripada urutan badan biasa'], extra: 'Ada alahan, kulit sensitif atau bau yang anda tidak suka? Beritahu kami sebelum menempah.' },
        tradisional: { desc: 'Urutan Badan Tradisional di ROMANDEWI: urutan badan gaya tradisional. RM119 untuk 60 minit, RM169 untuk 90 minit, RM189 untuk 120 minit.', lead: 'Urutan badan gaya tradisional.', body: 'Urutan sudah lama menjadi sebahagian daripada kehidupan di sini, dari satu generasi ke satu generasi. Jika inilah jenis urutan yang anda kenali sejak kecil, atau yang selama ini ingin anda cuba, mulakan di sini.', suits: ['anda lebih suka urutan gaya tradisional', 'anda pelawat dan ingin mencubanya', 'inilah urutan yang selalu menjadi pilihan keluarga anda'] },
        'kaki-bahu-kepala': { desc: 'Urutan Kaki + Bahu & Kepala di ROMANDEWI. RM69 untuk 60 minit, RM99 untuk 90 minit, RM119 untuk 120 minit.', lead: 'Kaki, bahu dan kepala, dalam satu sesi.', body: 'Ada hari puncanya berdiri terlalu lama. Ada hari puncanya skrin. Urutan ini menumpukan perhatian pada tiga bahagian yang selalu merasai kedua-duanya, dengan harga paling mesra dalam menu kami.', suits: ['anda berdiri atau duduk di meja sepanjang hari', 'anda lebih suka fokus pada beberapa bahagian berbanding urutan badan', 'anda mahu mencuba ROMANDEWI dari RM69'] },
      },
    },
    close: { title: 'Bila-bila anda bersedia untuk berjeda.', cta: 'Tempah urutan' },
    social: 'Ikuti kami',
  },
};
