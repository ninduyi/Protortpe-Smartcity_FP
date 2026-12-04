/**
 * Bab 5 — Expected Impact & Closing (Slide 15–16) — Kolom editorial terbuka tanpa kotak berlebih:
 * 15. Expected Impact & Closing
 * 16. Referensi Utama
 */

(function () {
  const { CH, Presenter, plateHtml } = window.SWDeck;

  /* ---------- Slide 15: Dampak yang Diharapkan (Ringkas & Bersih) ---------- */
  const penutupSlide = {
    id: 'penutup',
    chapter: CH.impact,
    title: 'Dampak yang Diharapkan',
    notes: `
      <p><b>Penutup Kuat!</b> Sampaikan keempat dampak yang diharapkan secara ringkas (Lingkungan, Pemerintahan, Ekonomi, Masyarakat), lalu tutup dengan pesan inti &amp; tagline SmartWaste.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '05 · Dampak & Penutup',
          title: 'Dampak yang Diharapkan'
        })}
        <div class="stage-body" style="justify-content:space-between">
          <p class="slide-lead rise" style="font-size:23px;color:#eaf5ee">SmartWaste diharapkan menghadirkan dampak nyata pada empat aspek utama di Kota Malang:</p>
          <div class="split-4 rise" style="padding-top:12px">
            <div class="impact-col">
              <div class="impact-no">01</div>
              <span class="eyebrow" style="font-size:15px">Lingkungan</span>
              <h3 style="font-size:26px">Kurangi Beban TPA</h3>
              <p style="font-size:20px;line-height:1.5">Menekan volume sampah ke TPA Supit Urang lewat pemilahan dari hulu.</p>
            </div>
            <div class="impact-col">
              <div class="impact-no" style="color:var(--sky)">02</div>
              <span class="eyebrow sky" style="font-size:15px">Pemerintahan</span>
              <h3 style="font-size:26px">Kebijakan Berbasis Data</h3>
              <p style="font-size:20px;line-height:1.5">Menyediakan data berat &amp; tren TPS3R untuk evaluasi DLH dan DPRD.</p>
            </div>
            <div class="impact-col">
              <div class="impact-no" style="color:var(--amber)">03</div>
              <span class="eyebrow amber" style="font-size:15px">Ekonomi</span>
              <h3 style="font-size:26px">Nilai Tambah Sirkular</h3>
              <p style="font-size:20px;line-height:1.5">Membuka nilai jual sampah terpilah bagi bank sampah &amp; konsep pirolisis.</p>
            </div>
            <div class="impact-col">
              <div class="impact-no" style="color:var(--teal)">04</div>
              <span class="eyebrow teal" style="font-size:15px">Masyarakat</span>
              <h3 style="font-size:26px">Budaya Pilah &amp; Nyaman</h3>
              <p style="font-size:20px;line-height:1.5">Mendorong partisipasi pilah warga &amp; menjaga kenyamanan sekitar TPA.</p>
            </div>
          </div>

          <div class="closing-strip rise" style="animation-delay:90ms">
            <p class="closing-quote" style="font-size:22px">
              <b>SmartWaste</b> membangun pengelolaan sampah Kota Malang yang lebih terukur, terintegrasi, dan berbasis data dari hulu.
            </p>
            <div class="closing-brand">
              <strong>SMARTWASTE</strong>
              <span>Sampah Dipilah. Berat Tercatat. Data Terbaca.</span>
              <small>Smart Environment for a Sustainable City</small>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 16: Referensi Utama (Ringkas & Bersih) ---------- */
  const referensiSlide = {
    id: 'referensi',
    chapter: CH.impact,
    title: 'Referensi Utama',
    notes: `
      <p><b>Catatan Validasi:</b> Seluruh bukti divalidasi melalui triangulasi sumber sekunder (portal resmi pemerintah, jurnal ilmiah, dan media arus utama); wawancara langsung dengan DLH dijadwalkan pada fase awal pilot.</p>`,
    mount(container) {
      const REFS = [
        ['Data Pemerintah', 'DLH Kota Malang (2024)', 'Portal Data Kota Malang & JatimTIMES'],
        ['Data Nasional', 'Kementerian Lingkungan Hidup (2025)', 'Data Pengelolaan Sampah Kota Malang'],
        ['Kajian TPS3R', 'Universitas Brawijaya (2024)', 'Jurnal PURE, Vol. 13 No. 2'],
        ['Teknologi Sensor', 'ITN Malang (2023)', 'Jurnal JATI — Sensor Load Cell'],
        ['Riset Pirolisis', 'Jurnal ULM, UHAMKA, UNDIP & UPN Jatim', 'Kajian Pirolisis Plastik PE/PP'],
        ['Dokumentasi Lapangan', 'Media & Pemberitaan TPA Supit Urang (2025–2026)', 'ANTARA News, detikcom, TIMES Malang, Disway.id']
      ];
      container.innerHTML = `
        ${plateHtml({
          tag: '05 · Referensi',
          title: 'Referensi Utama'
        })}
        <div class="stage-body" style="justify-content:center">
          <div class="ref-cols rise" style="gap:10px 64px">
            ${REFS.map(
              ([tag, title, source]) => `
              <article class="ref-row" style="padding:22px 0">
                <span class="eyebrow muted" style="font-size:14.5px">${tag}</span>
                <h3 style="font-size:24px;margin:6px 0 6px">${title}</h3>
                <p style="font-size:18.5px">${source}</p>
              </article>`
            ).join('')}
          </div>
        </div>`;
    }
  };

  window.SWDeck.slides.push(penutupSlide, referensiSlide);

  /* ---------- Naskah Narasi Presenter (Tombol T — 12–15 Menit) ---------- */
  const NASKAH = {
    judul: [
      'Selamat pagi/siang Bapak/Ibu dosen dan teman-teman. Kami dari Kelompok 18—Jofanka, Nisrina, dan Nabilah—mempresentasikan SmartWaste: sistem pemilahan sampah berbasis kamera dan penimbangan digital untuk mendukung pengolahan plastik menjadi minyak pirolisis di TPS3R Kota Malang. Hari ini kami akan mengajak Bapak/Ibu mengikuti alur pemecahan masalah perkotaan—mulai dari bukti tekanan sampah, pembongkaran akar masalah, kerangka Smart City, hingga solusi dan demo prototype.'
    ],
    timbulan: [
      'Kita langsung masuk ke inti persoalan di Kota Malang. Data Dinas Lingkungan Hidup mencatat timbulan sampah 2024 sebesar 731,29 ton per hari, dan pada 2025 sumber Kementerian Lingkungan Hidup memperkirakannya naik menjadi sekitar 800 ton per hari. Di sisi lain, pengelolaan di tingkat hulu melalui TPS3R dan bank sampah baru mencapai 34,15%. Sebagai catatan definisi, angka 98,68% dikelola dari rilis Pemkot mencakup sampah yang terangkut sampai TPA, sedangkan 34,15% KLH mengukur pengolahan sebelum TPA. Tekanan inilah yang memicu proyeksi TPA Supit Urang kelebihan kapasitas dalam 2,5 hingga 3 tahun tanpa intervensi dari hulu.'
    ],
    kesenjangan: [
      'Persoalannya bukan sekadar jumlah sampah yang naik, tetapi ketimpangan besar antara hulu dan hilir. Sumber KLH melaporkan 64,69% sampah berakhir di TPA, hanya 34,15% ditangani di hulu, dan sekitar 6,5 ton per hari terbuang ke lingkungan—sengaja kami sajikan sebagai indikator terpisah karena denominator dan tahun ukurnya berbeda. Secara struktural, kajian Universitas Brawijaya 2024 mencatat baru ada 3 unit TPS3R untuk 55 kelurahan di Kota Malang, sehingga kapasitas pengolahan dari sumber jauh tertinggal dibanding pertumbuhan timbulan.'
    ],
    dampak: [
      'Dampak persoalan ini tidak berhenti di pagar TPA Supit Urang. Secara administratif TPA berada di Kelurahan Mulyorejo, Kecamatan Sukun, Kota Malang, tetapi berbatasan langsung dengan tiga desa di Kecamatan Wagir, Kabupaten Malang—yaitu Jedong, Pandanlandung, dan Dalisodo. Warga merasakan bau menyengat, lalat, potensi pencemaran air sumur, hingga insiden kebakaran lahan TPA. Artinya, sampah adalah persoalan lingkungan sekaligus persoalan kualitas hidup masyarakat lintas batas.'
    ],
    iceberg: [
      'Menggunakan Iceberg Model, kita melihat bahwa beban TPA dan keluhan warga hanyalah gejala di permukaan atau Event. Di bawahnya terdapat Pattern berupa rendahnya pengolahan hulu yang berulang; lebih dalam lagi ada Structure berupa terbatasnya TPS3R, data yang belum terintegrasi, dan lemahnya insentif; hingga Mental Model yang masih berorientasi kumpul, angkut, dan buang. Sengaja kami tidak menampilkan angka keterisian 90% karena itu data lama tahun 2020 yang belum terverifikasi terkini.'
    ],
    fishbone: [
      'Kami memetakan enam faktor pada Fishbone Diagram—People, Process, Technology, Data and Resources, Environment, serta Policy and Governance. Dua faktor paling dominan adalah Process yang masih linear kumpul-angkut-buang serta Policy and Governance yang belum kuat mendorong pengurangan dari sumber. Penelusuran 5 Whys menyimpulkan akar masalah utamanya: kebijakan pengelolaan sampah kota masih berorientasi pada pembuangan akhir, bukan pengurangan dan pengolahan terukur dari hulu.'
    ],
    jembatan: [
      'Dari akar masalah tersebut lahir rumusan masalah utama kami: bagaimana mengembangkan sistem di TPS3R yang mampu mengidentifikasi jenis sampah, mencatat berat tiap kategori, dan menyediakan informasi untuk memantau pengurangan sampah ke TPA. Pemetaan dua kolom ini menunjukkan hubungan langsung satu-ke-satu—kamera, load cell, dashboard, pirolisis, dan sensor alarm hadir tepat untuk menjawab tiap akar masalah, bukan sekadar tambahan alat.'
    ],
    pilar: [
      'Dalam kerangka enam pilar Smart City, Smart Environment menjadi Pilar Utama yang paling dominan karena inti intervensinya adalah pemilahan sampah dan pengurangan beban TPA. Smart Governance, Smart Economy, Smart Society, dan Smart Living berperan sebagai pilar pendukung, sedangkan Smart Branding tidak menjadi domain intervensi langsung.',
      'Agar transparan secara akademis, kami membagi penerapannya ke tiga tingkat. Core Implementation adalah Smart Environment dan Smart Governance yang langsung diwujudkan perangkat dan dashboard. Supporting Ecosystem adalah Smart Economy dan Smart Society yang membutuhkan kemitraan bank sampah, edukasi, dan partisipasi warga. Sedangkan Smart Living adalah Expected Outcome jangka panjang yang diharapkan terwujud saat beban TPA berkurang.'
    ],
    stakeholder: [
      'Keberhasilan implementasi sangat bergantung pada kolaborasi stakeholder yang kami petakan memakai Mendelow Matrix. Aktor kunci di Kuadran B adalah DLH Kota Malang sebagai pengelola teknis dan Komisi C DPRD sebagai pengawas kebijakan. Di Kuadran D terdapat warga sekitar TPA, pengelola TPS3R, komunitas lingkungan, dan pemulung yang paling terdampak namun kewenangan formalnya rendah. Sebagai catatan akademis, pemetaan ini merupakan hasil analisis kelompok dari sumber sekunder, bukan bukti persetujuan resmi seluruh aktor.'
    ],
    ahp: [
      'Untuk memilih rancangan teknologi yang paling tepat, kami membandingkan tiga alternatif solusi pada lima kriteria menggunakan AHP dan WDM dengan rasio konsistensi 0,048 yang valid. Karena akar masalah utama kita ada pada ketiadaan data dan konsistensi pemilahan, kriteria Kinerja dan Data memegang bobot terbesar yaitu 41,5 persen. Hasil penilaian menempatkan Paket C—Kamera AI dengan empat load cell otomatis—di peringkat pertama dengan skor 3,75, mengungguli Paket B di angka 3,10 dan Paket A manual di angka 2,74. Karena itu Paket C dipilih sebagai rancangan SmartWaste, dengan tetap mengakui trade-off biaya perangkat dan kalibrasi yang kita siapkan bertahap lewat pilot TPS3R.'
    ],
    'solusi-utama': [
      'Inilah solusi yang kami usulkan: SmartWaste. Sistem ini mengintegrasikan kamera AI, pemilahan empat kategori—Organik, Plastik PE/PP, Kertas/Logam, dan Residu—penimbangan digital load cell, penyimpanan database, dashboard monitoring, serta konsep pengolahan plastik menjadi minyak pirolisis. Nilai utamanya bukan hanya membantu pemilahan, melainkan menghasilkan data terukur untuk evaluasi pengelolaan sampah kota.'
    ],
    arsitektur: [
      'Secara teknis, SmartWaste dibangun dalam empat lapisan teknologi Smart City. Pertama, lapisan Perangkat di TPS3R terdiri dari kamera dengan pencahayaan tetap, empat load cell dengan modul ADC HX711, termokopel suhu, sensor gas di reaktor, dan meja pilah. Kedua, lapisan Jaringan menghubungkan perangkat ke Mini PC melalui Wi-Fi atau Ethernet lokal serta internet 4G atau fiber untuk dashboard dan notifikasi. Ketiga, lapisan Platform pada Mini PC menjalankan penerima data sensor, model klasifikasi Edge AI, penyimpanan di database lokal agar tahan gangguan internet, dan sinkronisasi ke Google Sheets. Keempat, lapisan Aplikasi menampilkan kategori, berat, dan tren di dashboard Looker Studio atau Grafana serta mengirim notifikasi alarm lewat Telegram atau WhatsApp kepada pengelola dan DLH.'
    ],
    workflow: [
      'Alur kerja SmartWaste terdiri dari delapan langkah dan penting ditegaskan bahwa sistem ini bersifat semiotomatis. Petugas meletakkan sampah di area inspeksi, kamera menangkap citra, AI mengklasifikasikan ke empat kategori, lalu petugas tetap memindahkan sampah secara manual ke wadah yang sesuai. Setelah masuk wadah, load cell menimbang otomatis, database mencatat, dashboard diperbarui, dan fraksi plastik diarahkan ke konsep pengolahan pirolisis.',
      'Sebagai kelanjutan jalur plastik terpilah, kami menyiapkan konsep pengolahan pirolisis. Cara kerjanya, plastik dipanaskan di dalam reaktor tertutup tanpa oksigen pada suhu 300 hingga 450 derajat Celcius, lalu uapnya didinginkan melalui kondensor hingga menjadi minyak cair. Fokusnya diarahkan pada plastik jenis PE dan PP karena literatur ULM mencatat rendemen LDPE mencapai sekitar 62 persen dibanding PET yang hanya 9 persen. Untuk keselamatan, reaktor dirancang dipantau termokopel suhu dan sensor gas indikasi awal setiap menit yang terhubung ke notifikasi petugas. Perlu ditegaskan bahwa modul pirolisis ini masih bersifat konseptual dan belum memproduksi minyak nyata.'
    ],
    prototype: [
      'Berikut tampilan prototype rancangan kami. Di sebelah kiri adalah model 3D Mini Smart Waste Sorter yang dilengkapi kamera USB dan LED di bagian atas, area inspeksi dan empat wadah terpisah, empat load cell di bawah wadah, serta unit kontrol Mini PC. Di sebelah kanan adalah tampilan Dashboard Monitoring SmartWaste dari web prototype kami yang menampilkan total berat tercatat, komposisi per kategori, dan riwayat pencatatan harian. Angka di dashboard ini merupakan data simulasi demo antarmuka.'
    ],
    'galeri-web': [
      'Berikut cuplikan lengkap halaman website prototype SmartWaste kami — mulai dari halaman utama, tampilan konsol full dashboard pemantauan TPS3R, penjelajah model 3D komponen pemilah, hingga rincian konsep modul pirolisis plastik.'
    ],
    penutup: [
      'Sebagai penutup, implementasi SmartWaste diharapkan menghadirkan empat dampak: mengurangi beban TPA bagi lingkungan, mendukung pengambilan keputusan berbasis data bagi pemerintahan, membuka nilai tambah ekonomi sirkular, dan mendorong budaya pemilahan di masyarakat. SmartWaste bukan sekadar teknologi pemilah sampah, melainkan langkah membangun pengelolaan sampah Kota Malang yang lebih terukur, terintegrasi, dan berbasis data dari hulu. Sampah Dipilah, Berat Tercatat, Data Terbaca—Smart Environment for a Sustainable City.'
    ],
    referensi: [
      'Berikut daftar pustaka utama yang mendasari analisis dan rancangan kami—dari DLH Kota Malang, KLH, Universitas Brawijaya, ITN Malang, jurnal pirolisis ULM, UHAMKA, dan UNDIP, hingga dokumentasi dampak TPA Supit Urang. Terima kasih atas perhatian Bapak/Ibu dosen dan teman-teman, kami persilakan bila ada pertanyaan atau masukan.'
    ]
  };

  function boot() {
    const slides = window.SWDeck.slides.map((s) => Object.assign({}, s, { script: NASKAH[s.id] || [] }));
    const presenter = new Presenter(slides);
    presenter.start();
    window.__SMARTWASTE_DECK__ = presenter;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
