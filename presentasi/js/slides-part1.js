/**
 * Bab 1–3 (Slide 01–09) — Tata letak editorial lapang, minim kotak, jarak judul–isi lega:
 * 01. Cover: SmartWaste
 * 02. Tekanan Timbulan Sampah Kota Malang
 * 03. Kesenjangan Pengelolaan Hulu dan Hilir
 * 04. Dampak terhadap Lingkungan & Masyarakat (Lintas Batas)
 * 05. Root Cause Analysis: Iceberg Model
 * 06. Fishbone Diagram & 5 Whys
 * 07. Final Problem Statement & Kebutuhan Intervensi
 * 08. Implementasi Smart City: Pemetaan 6 Pilar & 3 Tingkat Implementasi (2 beats)
 * 09. Stakeholder Analysis: Mendelow's Matrix & Strategi Kolaborasi
 */

(function () {
  const { CH, plateHtml, updatePlate } = window.SWDeck;

  /* ---------- Slide 01: Cover (Centered, Zero Boxes) ---------- */
  const judulSlide = {
    id: 'judul',
    chapter: CH.cover,
    title: 'Cover: SmartWaste',
    notes: `
      <p><b>Pembukaan singkat (30 detik).</b> Perkenalkan Kelompok 18, mata kuliah Smart City, dan fokus studi Kota Malang.</p>
      <p>Tekankan sejak awal: <b>SmartWaste bukan sekadar tempat sampah pintar</b>, melainkan intervensi Smart City yang menghubungkan perangkat, data, pengambilan keputusan pemerintah, partisipasi masyarakat, dan pengolahan plastik menjadi sumber daya.</p>`,
    mount(container, ctx) {
      container.innerHTML = `
        <canvas class="cv" id="heroCanvas" width="1920" height="1080"></canvas>
        <div class="hero-wrap">
          <div class="hero-center rise">
            <span class="hero-kicker">Mata Kuliah Smart City · Kelompok 18 · Kota Malang</span>
            <div class="hero-brand">
              <img src="../assets/logo-3d.jpg" alt="Logo SmartWaste" />
              <h1 class="hero-wordmark">SmartWaste</h1>
            </div>
            <h2 class="hero-title">Sistem Pemilahan Sampah Berbasis Kamera dan Penimbangan Digital untuk Mendukung <em>Pengolahan Plastik Menjadi Minyak Pirolisis</em> di TPS3R Kota Malang</h2>
            <div class="hero-team">
              <div class="member-item"><b>Jofanka Al-kautsar Pangestu Abady</b><span>5027241107</span></div>
              <div class="member-item"><b>Nisrina Bilqis</b><span>5027241054</span></div>
              <div class="member-item"><b>Nabilah Anindya Paramesti</b><span>5027241006</span></div>
            </div>
          </div>
        </div>`;

      if (ctx.reducedMotion) return;
      const cv = container.querySelector('#heroCanvas');
      const g = cv?.getContext('2d');
      if (!g) return;
      let raf = 0;
      const orbs = Array.from({ length: 24 }, (_, i) => ({
        x: ((i * 197) % 1840) + 40,
        y: ((i * 131) % 980) + 50,
        r: 2 + (i % 4) * 1.4,
        sp: 0.3 + (i % 5) * 0.14,
        ph: i * 0.7
      }));
      const draw = (ms) => {
        const t = ms * 0.001;
        g.clearRect(0, 0, 1920, 1080);
        orbs.forEach((o) => {
          const x = o.x + Math.sin(t * o.sp + o.ph) * 42;
          const y = o.y + Math.cos(t * o.sp * 0.8 + o.ph) * 28;
          const a = 0.14 + 0.24 * Math.abs(Math.sin(t * 0.9 + o.ph));
          g.fillStyle = `rgba(110, 231, 154, ${a.toFixed(3)})`;
          g.beginPath();
          g.arc(x, y, o.r, 0, Math.PI * 2);
          g.fill();
        });
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
      return () => cancelAnimationFrame(raf);
    }
  };

  /* ---------- Slide 02: Tekanan Timbulan Sampah (Open Editorial Split) ---------- */
  const timbulanSlide = {
    id: 'timbulan',
    chapter: CH.problem,
    title: 'Tekanan Timbulan Sampah',
    notes: `
      <p><b>Buka langsung dengan bukti masalah.</b> Tiga angka utama: 731,29 ton/hari (DLH 2024), ±800 ton/hari (KLH 2025), dan hanya 34,15% dikelola di hulu.</p>
      <p><b>Antisipasi pertanyaan dosen (98,68% vs 34,15%):</b> rilis Pemkot mencakup seluruh sampah yang terangkut termasuk yang masuk TPA, sedangkan 34,15% KLH mengukur pengelolaan <b>di hulu sebelum sampai ke TPA</b>.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
        tag: '01 · Permasalahan Utama',
        title: 'Timbulan Sampah Naik, Pengelolaan Hulu Masih Rendah'
      })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:1.06fr 0.94fr;gap:52px;flex:1;align-items:center" class="rise">
            <!-- Kiri: Bukti Pemberitaan Besar Tanpa Frame -->
            <div style="display:flex;flex-direction:column;gap:12px">
              <img class="news-clip" src="./assets/berita-tpa-malang.jpg" alt="Kumpulan berita krisis TPA Supit Urang Malang: antrean truk, kebakaran 14 ha, dan proyeksi sisa 3 tahun" />
              <div class="foot-caption" style="font-size:15px">Sumber: detikcom, Sustainable Waste Indonesia, TIMES Malang, DLH &amp; KLH.</div>
            </div>

            <!-- Kanan: 2 Kalimat Besar + Grafik Perbandingan + Angka Kunci -->
            <div class="col-divided" style="display:flex;flex-direction:column;justify-content:center;gap:28px">
              <p style="margin:0;font-size:24px;font-weight:300;line-height:1.58;color:#eaf5ee">
                Timbulan sampah Kota Malang melonjak dari <b style="font-weight:700;color:var(--amber)">731,29 ton/hari (2024)</b> menjadi <b style="font-weight:700;color:var(--coral)">±800 ton/hari (2025)</b>, namun pengelolaan hulu baru menyerap <b style="font-weight:700;color:var(--mint)">34,15%</b>. Tanpa pemilahan dari sumber, mayoritas sampah terus membebani <b style="font-weight:700;color:#fff">TPA Supit Urang</b> yang diproyeksikan penuh dalam <b style="font-weight:700;color:var(--coral)">2,5–3 tahun</b>.
              </p>

              <div style="display:grid;grid-template-columns:1.08fr 0.92fr;gap:32px;align-items:end;padding-top:20px;border-top:1px solid rgba(110,231,154,0.18)">
                <div>
                  <span class="eyebrow muted" style="font-size:15px">Timbulan Harian (Ton/Hari)</span>
                  <div class="vbar-chart" style="height:245px;gap:48px;margin-top:10px;padding:12px 8px 10px">
                    <div class="vbar-col" style="width:136px">
                      <span class="vbar-num" style="font-size:30px;color:var(--amber)">731,29</span>
                      <div class="vbar-body" style="height:134px;background:linear-gradient(180deg,#fbbf24,#92400e)"></div>
                      <span class="vbar-year" style="font-size:17px">2024 (DLH)</span>
                    </div>
                    <div class="vbar-col" style="width:136px">
                      <span class="vbar-num" style="font-size:30px;color:var(--coral)">±800</span>
                      <div class="vbar-body" style="height:164px;background:linear-gradient(180deg,#fb7185,#be123c)"></div>
                      <span class="vbar-year" style="font-size:17px">2025 (KLH)</span>
                    </div>
                  </div>
                </div>

                <div style="display:grid;gap:22px;padding-bottom:6px">
                  <div>
                    <span class="eyebrow" style="font-size:15px">Pengelolaan Hulu</span>
                    <div class="stat-num" style="font-size:54px;color:var(--mint);margin-top:4px">34,15%</div>
                    <div class="stat-desc" style="font-size:17px">Baru sebagian kecil di TPS3R &amp; bank sampah.</div>
                  </div>
                  <div>
                    <span class="eyebrow coral" style="font-size:15px">Proyeksi Overload</span>
                    <div class="stat-num" style="font-size:54px;color:var(--coral);margin-top:4px">2,5–3<em>th</em></div>
                    <div class="stat-desc" style="font-size:17px">Sisa tampung TPA tanpa intervensi hulu.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 03: Kesenjangan Hulu & Hilir (Open Ribbon + Borderless SVG) ---------- */
  const kesenjanganSlide = {
    id: 'kesenjangan',
    chapter: CH.problem,
    title: 'Kesenjangan Hulu & Hilir',
    notes: `
      <p><b>Kepatuhan Data:</b> Indikator disajikan terpisah per sumber (bukan pie chart 100%) karena denominator dan periode pengukuran belum seragam.</p>
      <p>Soroti fakta struktural: baru tersedia <b>3 unit TPS3R untuk 55 kelurahan</b> (Jurnal PURE Universitas Brawijaya, 2024).</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
        tag: '01 · Permasalahan Utama',
        title: 'Ketergantungan Tinggi pada Pembuangan Akhir (TPA)'
      })}
        <div class="stage-body">
          <div class="stat-ribbon rise">
            <div class="stat-item">
              <span class="eyebrow">Pengelolaan Hulu (KLH)</span>
              <div class="stat-num" style="color:var(--mint)">34,15%</div>
              <span class="stat-desc">Dikelola di TPS3R &amp; bank sampah</span>
            </div>
            <div class="stat-item">
              <span class="eyebrow coral">Berakhir di TPA (KLH)</span>
              <div class="stat-num" style="color:var(--coral)">64,69%</div>
              <span class="stat-desc">Mengalir langsung ke pembuangan akhir</span>
            </div>
            <div class="stat-item">
              <span class="eyebrow amber">Ke Lingkungan (KLH)</span>
              <div class="stat-num" style="color:var(--amber)">±6,5<em>t/hr</em></div>
              <span class="stat-desc">Terbuang langsung ke lingkungan</span>
            </div>
            <div class="stat-item">
              <span class="eyebrow sky">Struktural (UB 2024)</span>
              <div class="stat-num" style="color:var(--sky)">3 : 55</div>
              <span class="stat-desc">Hanya 3 TPS3R untuk 55 kelurahan (2023)</span>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:0.66fr 1.34fr;gap:48px;flex:1;align-items:center" class="rise">
            <div style="display:flex;flex-direction:column;gap:20px">
              <p style="margin:0;font-size:23px;font-weight:300;line-height:1.6;color:#eaf5ee">
                Persoalan utama Kota Malang bukan sekadar kenaikan volume, melainkan <b style="font-weight:700;color:var(--coral)">ketergantungan 64,69% sampah pada TPA</b> sementara fasilitas hulu masih sangat terbatas (<b style="font-weight:700;color:var(--sky)">3 TPS3R untuk 55 kelurahan</b>). Akibatnya, kapasitas pemilahan dan pengolahan dari sumber belum mampu menahan laju beban menuju TPA Supit Urang.
              </p>
              <div class="foot-caption">Sumber: Data KLH dalam proposal (2025) &amp; Jurnal PURE Universitas Brawijaya (2024).</div>
            </div>

            <div>
              <img src="./assets/alur-sampah-malang.svg" alt="Diagram alur pengelolaan sampah Kota Malang hulu vs hilir" style="width:100%;max-height:430px;display:block;object-fit:contain" />
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 04: Dampak Lingkungan & Masyarakat (Open Typography + Map SVG) ---------- */
  const dampakSlide = {
    id: 'dampak',
    chapter: CH.problem,
    title: 'Dampak Lingkungan & Masyarakat',
    notes: `
      <p><b>Pesan utama:</b> Persoalan sampah bukan hanya persoalan lingkungan, tetapi juga persoalan kualitas hidup masyarakat lintas batas Kota dan Kabupaten Malang.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
        tag: '01 · Permasalahan Utama',
        title: 'Dampak Sampah Tidak Berhenti di Area TPA'
      })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:0.96fr 1.04fr;gap:56px;flex:1;align-items:center" class="rise">
            <!-- Kiri: Kalimat Pembuka Terpisah + Dua Bagian Dampak -->
            <div style="display:grid;gap:32px">
              <p class="slide-lead" style="color:#eaf5ee">Tekanan operasional TPA Supit Urang melampaui batas administrasi antara Kota Malang dan Kabupaten Malang:</p>
              <div style="padding-left:24px;border-left:4px solid var(--coral)">
                <span class="eyebrow coral">Bagi Lingkungan</span>
                <h3 style="font-size:29px;font-weight:700;margin:6px 0 14px">Tekanan Ekologis &amp; Pencemaran</h3>
                <ul class="clean-list coral">
                  <li>Potensi <b>pencemaran air sumur</b> dan udara di sekitar area TPA.</li>
                  <li><b>Bau tidak sedap</b> menyengat dan peningkatan populasi lalat.</li>
                  <li>Peningkatan beban lahan TPA serta insiden <b>kebakaran lahan</b> (Okt 2026).</li>
                </ul>
              </div>

              <div style="padding-left:24px;border-left:4px solid var(--amber)">
                <span class="eyebrow amber">Bagi Masyarakat</span>
                <h3 style="font-size:29px;font-weight:700;margin:6px 0 14px">Kualitas Hidup &amp; Wilayah Terdampak</h3>
                <ul class="clean-list amber">
                  <li>Keluhan berulang warga sekitar TPA hingga peninjauan DPRD.</li>
                  <li>Potensi gangguan <b>kesehatan dan kenyamanan</b> permukiman harian.</li>
                  <li>Meluas dari <b>Kel. Mulyorejo</b> hingga <b>Desa Jedong, Pandanlandung, &amp; Dalisodo</b> (Kec. Wagir, Kab. Malang).</li>
                </ul>
              </div>
            </div>

            <!-- Kanan: Foto Nyata Kebakaran & Dampak TPA Supit Urang (Tanpa Frame) -->
            <div style="display:flex;flex-direction:column;gap:14px">
              <img src="./assets/tpa-supit-urang.jpg" alt="Dokumentasi kebakaran tumpukan sampah TPA Supit Urang Kota Malang" style="width:100%;max-height:580px;object-fit:cover;display:block" />
              <div class="foot-caption">Dokumentasi kebakaran area TPA Supit Urang Kota Malang (Foto: ANTARA News, 22 Okt 2026).</div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 05: Iceberg Model (Borderless Iceberg SVG + Open Hairline Rows) ---------- */
  const icebergSlide = {
    id: 'iceberg',
    chapter: CH.akar,
    title: 'Root Cause: Iceberg Model',
    notes: `
      <p><b>Iceberg Model (4 Lapisan):</b> Sengaja tidak mencantumkan angka keterisian TPA 90% karena bersumber dari tahun 2020 dan belum terverifikasi terkini.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
        tag: '02 · Analisis Akar Masalah · Iceberg Model',
        title: 'Mengapa Masalah Sampah Terus Berulang?',
        sub: ''
      })}
        <div class="stage-body">
          <div style="display:grid;grid-template-columns:0.78fr 1.22fr;gap:56px;flex:1;align-items:center" class="rise">
            <!-- Ilustrasi Gunung Es (4 Lapisan) -->
            <svg viewBox="0 0 540 580" style="width:100%;height:100%;max-height:560px" font-family="Poppins, sans-serif">
              <path d="M 0 162 Q 68 150 135 162 T 270 162 T 405 162 T 540 162" fill="none" stroke="#38bdf8" stroke-width="3"/>
              <text x="530" y="146" fill="#38bdf8" font-size="13.5" font-weight="600" text-anchor="end">TERLIHAT DI PERMUKAAN</text>
              <text x="530" y="188" fill="#9ec0ae" font-size="13.5" font-weight="500" text-anchor="end">AKAR DI BAWAH PERMUKAAN</text>

              <polygon points="270,22 350,154 190,154" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2"/>
              <text x="270" y="120" fill="#fff" font-size="19" font-weight="700" text-anchor="middle">1. EVENT</text>

              <polygon points="184,174 356,174 404,288 136,288" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" stroke-width="2"/>
              <text x="270" y="240" fill="#fbbf24" font-size="20" font-weight="700" text-anchor="middle">2. PATTERN</text>

              <polygon points="132,302 408,302 456,428 84,428" fill="rgba(251,113,133,0.18)" stroke="#fb7185" stroke-width="2"/>
              <text x="270" y="374" fill="#fb7185" font-size="20" font-weight="700" text-anchor="middle">3. STRUCTURE</text>

              <polygon points="88,442 452,442 380,558 160,558" fill="rgba(167,139,250,0.2)" stroke="#a78bfa" stroke-width="2"/>
              <text x="270" y="508" fill="#c4b5fd" font-size="19" font-weight="700" text-anchor="middle">4. MENTAL MODEL</text>
            </svg>

            <!-- Kanan: Kalimat Pembuka Terpisah + 4 Lapisan Bahasa Sederhana -->
            <div style="display:flex;flex-direction:column;justify-content:center;gap:26px">
              <p style="margin:0;font-size:23px;font-weight:300;line-height:1.56;color:#eaf5ee">
                Penumpukan di TPA hanyalah <b style="font-weight:600;color:var(--sky)">bagian yang tampak di permukaan</b>. Lewat <i>Iceberg Model</i>, kita menelusuri penyebab lebih dalam yang membuat masalah sampah terus berulang:
              </p>

              <div class="ice-list">
                <div class="ice-row">
                  <div><strong style="color:var(--sky)">Event</strong><span>Yang Terlihat</span></div>
                  <p><b style="font-weight:600;color:#fff">Sampah terus menumpuk</b> (731 → ±800 ton/hari) hingga membebani TPA Supit Urang dan dikeluhkan warga sekitar.</p>
                </div>
                <div class="ice-row">
                  <div><strong style="color:var(--amber)">Pattern</strong><span>Pola Berulang</span></div>
                  <p><b style="font-weight:600;color:#fff">Mayoritas sampah tetap lari ke TPA</b> (64,69%) karena pengolahan dari hulu selalu rendah (34,15%).</p>
                </div>
                <div class="ice-row">
                  <div><strong style="color:var(--coral)">Structure</strong><span>Kondisi Sistem</span></div>
                  <p><b style="font-weight:600;color:#fff">Fasilitas dan data belum memadai</b> — baru ada 3 TPS3R untuk 55 kelurahan, data berat belum tercatat, dan insentif pilah lemah.</p>
                </div>
                <div class="ice-row">
                  <div><strong style="color:var(--violet)">Mental Model</strong><span>Pola Pikir</span></div>
                  <p><b style="font-weight:600;color:#fff">Sampah masih dianggap cukup dibuang</b> (<i>kumpul–angkut–buang</i>), belum dilihat sebagai bahan yang harus dipilah sejak awal.</p>
                </div>
              </div>
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 06: Fishbone & 5 Whys (Open Borderless SVG) ---------- */
  const fishboneSlide = {
    id: 'fishbone',
    chapter: CH.akar,
    title: 'Fishbone & 5 Whys',
    notes: `
      <p><b>Fishbone &amp; 5 Whys:</b> Jelaskan 6 faktor ringkas secara lisan dengan penekanan pada <b>Process</b> dan <b>Policy &amp; Governance</b>, lalu tutup dengan kesimpulan 5 Whys.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
        tag: '02 · Analisis Akar Masalah · Fishbone & 5 Whys',
        title: 'Enam Faktor Penyebab & Penelusuran 5 Whys'
      })}
        <div class="stage-body">
          <p class="slide-lead rise" style="font-size:23px;color:#eaf5ee">Enam faktor saling berkaitan di balik beban TPA, dengan titik tekan utama pada <b style="font-weight:700;color:var(--coral)">Process</b> yang linear serta <b style="font-weight:700;color:var(--coral)">Policy &amp; Governance</b> di hilir.</p>
          <div class="rise" style="flex:1;display:flex;align-items:center">
            <svg viewBox="0 0 1660 440" style="width:100%;height:100%;max-height:420px" font-family="Poppins, sans-serif">
              <!-- Spine -->
              <line x1="20" y1="220" x2="1310" y2="220" stroke="#6ee79a" stroke-width="4.5"/>
              <polygon points="1310,209 1336,220 1310,231" fill="#6ee79a"/>

              <!-- Effect Head -->
              <rect x="1346" y="148" width="304" height="144" rx="22" fill="rgba(251,113,133,0.14)" stroke="#fb7185" stroke-width="2.5"/>
              <text x="1498" y="194" fill="#fda4af" font-size="15" font-weight="700" text-anchor="middle">MASALAH UTAMA</text>
              <text x="1498" y="232" fill="#fff" font-size="25" font-weight="800" text-anchor="middle">Tekanan Beban</text>
              <text x="1498" y="264" fill="#fff" font-size="25" font-weight="800" text-anchor="middle">TPA Supit Urang</text>

              <!-- Top 3 Bones -->
              <line x1="255" y1="114" x2="340" y2="220" stroke="rgba(158,192,174,0.55)" stroke-width="2.5"/>
              <text x="20" y="38" fill="#6ee79a" font-size="17" font-weight="700">PEOPLE</text>
              <text x="20" y="72" fill="#eef7f1" font-size="20" font-weight="400">Kesadaran masyarakat memilah</text>
              <text x="20" y="100" fill="#eef7f1" font-size="20" font-weight="400">sampah masih rendah</text>

              <line x1="685" y1="114" x2="770" y2="220" stroke="#fb7185" stroke-width="4"/>
              <text x="455" y="38" fill="#fb7185" font-size="17" font-weight="800">★ PROCESS (UTAMA)</text>
              <text x="455" y="72" fill="#fff" font-size="20.5" font-weight="600">Pola kumpul–angkut–buang</text>
              <text x="455" y="100" fill="#fff" font-size="20.5" font-weight="600">masih dominan di hulu</text>

              <line x1="1110" y1="114" x2="1195" y2="220" stroke="rgba(158,192,174,0.55)" stroke-width="2.5"/>
              <text x="890" y="38" fill="#38bdf8" font-size="17" font-weight="700">TECHNOLOGY</text>
              <text x="890" y="72" fill="#eef7f1" font-size="20" font-weight="400">Fasilitas pengolahan hulu terbatas</text>
              <text x="890" y="100" fill="#eef7f1" font-size="20" font-weight="400">(baru 3 TPS3R / 55 kelurahan)</text>

              <!-- Bottom 3 Bones -->
              <line x1="255" y1="326" x2="340" y2="220" stroke="rgba(158,192,174,0.55)" stroke-width="2.5"/>
              <text x="20" y="356" fill="#2dd4bf" font-size="17" font-weight="700">ENVIRONMENT</text>
              <text x="20" y="390" fill="#eef7f1" font-size="20" font-weight="400">Tekanan perkotaan memperbesar</text>
              <text x="20" y="418" fill="#eef7f1" font-size="20" font-weight="400">volume timbulan sampah harian</text>

              <line x1="685" y1="326" x2="770" y2="220" stroke="#fbbf24" stroke-width="3.5"/>
              <text x="455" y="356" fill="#fbbf24" font-size="17" font-weight="700">DATA &amp; RESOURCES</text>
              <text x="455" y="390" fill="#fff" font-size="20" font-weight="500">Data timbulan &amp; kapasitas TPA belum</text>
              <text x="455" y="418" fill="#fff" font-size="20" font-weight="500">terpublikasi rinci dan berkala</text>

              <line x1="1110" y1="326" x2="1195" y2="220" stroke="#fb7185" stroke-width="4"/>
              <text x="890" y="356" fill="#fb7185" font-size="17" font-weight="800">★ POLICY &amp; GOVERNANCE (UTAMA)</text>
              <text x="890" y="390" fill="#fff" font-size="20.5" font-weight="600">Regulasi &amp; insentif pengurangan</text>
              <text x="890" y="418" fill="#fff" font-size="20.5" font-weight="600">sampah dari sumber belum kuat</text>
            </svg>
          </div>

          <div class="note-line danger rise" style="animation-delay:80ms;padding-left:26px;border-left-width:4px;font-size:23px;line-height:1.5">
            <span class="eyebrow coral" style="display:block;margin-bottom:6px;font-size:16px">Kesimpulan 5 Whys · Akar Masalah Utama</span>
            Kebijakan pengelolaan sampah kota masih berorientasi pada <b style="color:#fff">pembuangan akhir (end-of-pipe)</b>, bukan pengurangan dan pengolahan sampah terukur dari sumber.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 07: Final Problem Statement & Kebutuhan Intervensi ---------- */
  const jembatanSlide = {
    id: 'jembatan',
    chapter: CH.akar,
    title: 'Problem Statement & Intervensi',
    notes: `
      <p><b>Jembatan dari Masalah ke Solusi.</b> Teknologi harus menjawab akar masalah secara spesifik, bukan sekadar tambahan perangkat di TPS3R.</p>`,
    mount(container) {
      const pairs = [
        ['Pemilahan sampah di hulu belum optimal', 'Klasifikasi sampah otomatis berbasis kamera AI'],
        ['Data berat per kategori belum tercatat otomatis', 'Load cell dan pencatatan digital per kejadian'],
        ['Data timbulan tidak mudah dipantau berkala', 'Dashboard monitoring harian, mingguan, dan tren'],
        ['Fraksi plastik belum dimanfaatkan secara optimal', 'Jalur pengolahan lanjutan / konsep pirolisis'],
        ['Risiko operasional & keselamatan pengolahan', 'Sensor suhu, sensor gas, dan notifikasi petugas']
      ];
      container.innerHTML = `
        ${plateHtml({
        tag: '02 · Jembatan Menuju Solusi',
        title: 'Kesenjangan Utama & Kebutuhan Intervensi di Hulu'
      })}
        <div class="stage-body">
          <p class="slide-lead rise">Setiap komponen teknologi yang dirancang harus menjawab satu akar masalah lapangan secara langsung:</p>
          <div class="note-line warn rise" style="padding-left:26px;border-left-width:4px">
            <span class="eyebrow amber" style="display:block;margin-bottom:6px">Final Problem Statement</span>
            <span style="font-size:25px;font-weight:500;color:#fff;line-height:1.45">
              “Bagaimana mengembangkan sistem pengelolaan sampah di TPS3R yang mampu mengidentifikasi jenis sampah, mencatat berat setiap kategori, serta menyediakan informasi untuk memantau pengurangan sampah yang menuju TPA?”
            </span>
          </div>

          <div class="rise" style="animation-delay:80ms;flex:1;display:flex;flex-direction:column;justify-content:center">
            <div style="display:grid;grid-template-columns:1fr 72px 1.15fr;padding-bottom:12px;border-bottom:1.5px solid rgba(110,231,154,0.28);font-size:15px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase">
              <span style="color:var(--coral)">Akar Masalah</span>
              <span></span>
              <span style="color:var(--mint)">Kebutuhan Intervensi SmartWaste</span>
            </div>
            <div class="bridge-table">
              ${pairs
          .map(
            ([p, s]) => `
                <div class="bridge-item">
                  <span class="bridge-prob">${p}</span>
                  <span class="bridge-arr">→</span>
                  <span class="bridge-sol">${s}</span>
                </div>`
          )
          .join('')}
            </div>
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 08: Pemetaan 6 Pilar Smart City (2 beats, Open Editorial) ---------- */
  const pilarBeats = [
    {
      title: 'SmartWaste dalam Enam Pilar Kota Cerdas',
      sub: 'Smart Environment sebagai Pilar Utama, didukung 4 pilar pendukung dan 1 pilar tidak relevan.'
    },
    {
      title: 'Tiga Tingkat Implementasi Pilar Smart City',
      sub: 'Membedakan fitur langsung alat, ekosistem kolaborasi, dan dampak jangka panjang yang diharapkan.'
    }
  ];

  const pilarSlide = {
    id: 'pilar',
    chapter: CH.framework,
    title: 'Pemetaan 6 Pilar Smart City',
    beats: 2,
    notes: `
      <p><b>Slide wajib Mata Kuliah Smart City!</b> Pada Beat 1, Smart Environment berdiri dominan di kiri sebagai Pilar Utama, dikelilingi 5 pilar lainnya di kanan.</p>
      <p>Pada Beat 2, tekankan tiga tingkat implementasi secara jujur: <b>Core Implementation</b> (Environment &amp; Governance), <b>Supporting Ecosystem</b> (Economy &amp; Society), dan <b>Expected Outcome</b> (Living).</p>`,
    mount(container, ctx) {
      container.innerHTML = `
        ${plateHtml({ tag: '03 · Kerangka Smart City', title: pilarBeats[0].title, beats: 2, beat: 0 })}
        <div class="stage-body" id="pilarBody"></div>`;

      const body = container.querySelector('#pilarBody');
      const render = (beat) => {
        updatePlate(container, { title: pilarBeats[beat].title, beats: 2, beat });
        if (beat === 0) {
          body.innerHTML = `
            <div style="display:grid;grid-template-columns:0.84fr 1.16fr;gap:52px;flex:1;align-items:center" class="rise">
              <!-- Kiri: Gambar 6 Pilar Smart City Tanpa Frame & Sumber + Pilar Utama -->
              <div style="display:flex;flex-direction:column;gap:22px">
                <img src="./assets/pilar-smartcity.png" alt="Enam Pilar Smart City" style="width:100%;max-height:360px;object-fit:contain;object-position:left center;display:block" />
                <div>
                  <span class="eyebrow" style="font-size:16px">Pilar Utama · Relevansi Sangat Tinggi</span>
                  <h2 style="margin:6px 0 10px;font-size:50px;font-weight:800;line-height:1.08;letter-spacing:-0.025em;color:var(--mint)">Smart Environment</h2>
                  <p style="margin:0;font-size:21px;font-weight:300;line-height:1.54;color:#eaf5ee">
                    Fokus utama SmartWaste: memilah 4 kategori sampah di TPS3R, menekan beban TPA, dan mengarahkan plastik untuk pengolahan pirolisis.
                  </p>
                </div>
              </div>

              <!-- Kanan: 5 Pilar Lainnya dengan Font Besar & Jelas -->
              <div class="col-divided" style="display:flex;flex-direction:column;justify-content:center;gap:18px">
                <p class="slide-lead" style="font-size:22px;color:#eaf5ee">Selain pilar utama lingkungan, SmartWaste terhubung dengan pilar pendukung berikut:</p>
                <div class="pillar-rows">
                  <div class="pillar-row">
                    <div><b>Smart Governance</b><small style="color:var(--sky)">Pendukung · Tinggi</small></div>
                    <p>Dashboard berat, komposisi, &amp; tren untuk pengambilan keputusan DLH dan DPRD.</p>
                  </div>
                  <div class="pillar-row">
                    <div><b>Smart Economy</b><small style="color:var(--mint)">Pendukung · Sedang</small></div>
                    <p>Nilai jual sampah terpilah bagi bank sampah serta peluang minyak pirolisis.</p>
                  </div>
                  <div class="pillar-row">
                    <div><b>Smart Society</b><small style="color:var(--teal)">Pendukung · Tinggi</small></div>
                    <p>Keterlibatan petugas, pengelola TPS3R, kader lingkungan, &amp; edukasi warga.</p>
                  </div>
                  <div class="pillar-row">
                    <div><b>Smart Living</b><small style="color:var(--amber)">Pendukung · Tinggi</small></div>
                    <p>Pengurangan beban TPA diharapkan menekan bau, lalat, &amp; pencemaran warga.</p>
                  </div>
                  <div class="pillar-row muted-row">
                    <div><b>Smart Branding</b><small style="color:var(--muted)">Tidak Relevan</small></div>
                    <p>Bukan fokus intervensi langsung dalam rancangan SmartWaste.</p>
                  </div>
                </div>
              </div>
            </div>`;
        } else {
          body.innerHTML = `
            <p class="slide-lead rise" style="font-size:24px;color:#eaf5ee">Peran SmartWaste dalam mewujudkan pilar Smart City dibagi menjadi <b style="font-weight:700;color:var(--mint)">tiga tahap</b>:</p>

            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:52px;padding-top:16px" class="rise">
              <!-- Tahap 1 -->
              <div style="display:flex;flex-direction:column;gap:18px;border-top:5px solid var(--mint);padding-top:24px">
                <div style="display:flex;align-items:baseline;justify-content:space-between">
                  <span class="eyebrow" style="font-size:17px">Langsung oleh Sistem</span>
                  <span style="font-size:46px;font-weight:800;line-height:1;color:rgba(110,231,154,0.35)">01</span>
                </div>
                <h3 style="margin:0;font-size:36px;font-weight:800;line-height:1.16;color:var(--mint)">Smart Environment &amp; Governance</h3>
                <p style="margin:0;font-size:22px;font-weight:400;color:#eaf5ee;line-height:1.5">Dikerjakan langsung oleh alat dan dashboard SmartWaste.</p>
                <ul class="clean-list" style="gap:14px">
                  <li style="font-size:21.5px">Kamera &amp; timbangan memilah lalu mencatat 4 kategori sampah di TPS3R.</li>
                  <li style="font-size:21.5px">Dashboard menampilkan data harian &amp; tren untuk bahan evaluasi DLH.</li>
                </ul>
              </div>

              <!-- Tahap 2 -->
              <div style="display:flex;flex-direction:column;gap:18px;border-top:5px solid var(--sky);padding-top:24px">
                <div style="display:flex;align-items:baseline;justify-content:space-between">
                  <span class="eyebrow sky" style="font-size:17px">Perlu Dukungan Bersama</span>
                  <span style="font-size:46px;font-weight:800;line-height:1;color:rgba(56,189,248,0.35)">02</span>
                </div>
                <h3 style="margin:0;font-size:36px;font-weight:800;line-height:1.16;color:var(--sky)">Smart Economy &amp; Society</h3>
                <p style="margin:0;font-size:22px;font-weight:400;color:#eaf5ee;line-height:1.5">Berjalan jika didukung kerja sama warga, pengelola, dan mitra.</p>
                <ul class="clean-list sky" style="gap:14px">
                  <li style="font-size:21.5px">Sampah terpilah terhubung ke bank sampah, pengepul, &amp; konsep minyak pirolisis.</li>
                  <li style="font-size:21.5px">Operator TPS3R dilatih dan warga diajak memilah sejak dari rumah.</li>
                </ul>
              </div>

              <!-- Tahap 3 -->
              <div style="display:flex;flex-direction:column;gap:18px;border-top:5px solid var(--amber);padding-top:24px">
                <div style="display:flex;align-items:baseline;justify-content:space-between">
                  <span class="eyebrow amber" style="font-size:17px">Hasil Jangka Panjang</span>
                  <span style="font-size:46px;font-weight:800;line-height:1;color:rgba(251,191,36,0.35)">03</span>
                </div>
                <h3 style="margin:0;font-size:36px;font-weight:800;line-height:1.16;color:var(--amber)">Smart Living</h3>
                <p style="margin:0;font-size:22px;font-weight:400;color:#eaf5ee;line-height:1.5">Dampak yang terasa seiring berkurangnya sampah ke TPA.</p>
                <ul class="clean-list amber" style="gap:14px">
                  <li style="font-size:21.5px">Beban TPA Supit Urang menurun sehingga bau dan lalat bisa ditekan.</li>
                  <li style="font-size:21.5px">Lingkungan sekitar TPA menjadi lebih bersih dan nyaman bagi warga.</li>
                </ul>
              </div>
            </div>`;
        }
      };

      render(0);
      ctx.registerHooks({ setBeat: render });
    }
  };

  /* ---------- Slide 09: Stakeholder Analysis (Mudah Dibaca Audiens, Berbasis Mendelow) ---------- */
  const stakeholderSlide = {
    id: 'stakeholder',
    chapter: CH.framework,
    title: 'Stakeholder Analysis',
    notes: `
      <p><b>Mendelow's Matrix versi ramah audiens:</b> Empat kelompok ini langsung memetakan 4 kuadran Mendelow (B Manage Closely, D Keep Informed, A Keep Satisfied, C Monitor) beserta peran nyatanya, sehingga audiens tidak perlu bolak-balik membaca matriks dan daftar terpisah.</p>
      <p><b>Catatan akademis:</b> Pemetaan ini merupakan hasil analisis kelompok dari sumber sekunder, <b>bukan bukti bahwa seluruh aktor telah menjadi mitra resmi</b>.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '03 · Kerangka Smart City · Pemangku Kepentingan',
          title: 'Siapa Saja yang Terlibat dalam SmartWaste?'
        })}
        <div class="stage-body">
          <p class="slide-lead rise" style="font-size:23px;color:#eaf5ee">Keberhasilan SmartWaste membutuhkan kerja sama empat kelompok pihak berdasarkan <b style="font-weight:700;color:var(--mint)">pengaruh dan tingkat dampaknya</b> (<i>Mendelow's Matrix</i>):</p>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:34px 56px;flex:1;align-content:center" class="rise">
            <!-- Kuadran B: Manage Closely -->
            <div style="border-top:4px solid var(--mint);padding-top:18px;display:flex;flex-direction:column;gap:12px">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
                <h3 style="margin:0;font-size:28px;font-weight:800;color:var(--mint)">1. Penggerak Utama</h3>
                <span class="eyebrow" style="font-size:14px">Manage Closely · Kuadran B</span>
              </div>
              <ul class="clean-list" style="gap:10px">
                <li style="font-size:20.5px"><b>DLH Kota Malang</b> — pengelola sistem dan pengambil keputusan teknis.</li>
                <li style="font-size:20.5px"><b>Komisi C DPRD</b> — pengawasan program dan dukungan kebijakan.</li>
              </ul>
            </div>

            <!-- Kuadran D: Keep Informed -->
            <div style="border-top:4px solid var(--amber);padding-top:18px;display:flex;flex-direction:column;gap:12px">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
                <h3 style="margin:0;font-size:28px;font-weight:800;color:var(--amber)">2. Pelaksana &amp; Warga Terdampak</h3>
                <span class="eyebrow amber" style="font-size:14px">Keep Informed · Kuadran D</span>
              </div>
              <ul class="clean-list amber" style="gap:10px">
                <li style="font-size:20.5px"><b>Pengelola TPS3R &amp; Bank Sampah</b> — pelaksana operasional pemilahan harian.</li>
                <li style="font-size:20.5px"><b>Warga sekitar TPA, kader, &amp; pemulung</b> — pihak paling terdampak, ikut memilah &amp; mengawasi.</li>
              </ul>
            </div>

            <!-- Kuadran A: Keep Satisfied -->
            <div style="border-top:4px solid var(--sky);padding-top:18px;display:flex;flex-direction:column;gap:12px">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
                <h3 style="margin:0;font-size:28px;font-weight:800;color:var(--sky)">3. Pendukung Anggaran &amp; Publik</h3>
                <span class="eyebrow sky" style="font-size:14px">Keep Satisfied · Kuadran A</span>
              </div>
              <ul class="clean-list sky" style="gap:10px">
                <li style="font-size:20.5px"><b>Bappeda Kota Malang</b> — integrasi program ke perencanaan dan anggaran kota.</li>
                <li style="font-size:20.5px"><b>Usaha Horeka/Retail &amp; Diskominfo</b> — peluang dukungan CSR &amp; komunikasi publik.</li>
              </ul>
            </div>

            <!-- Kuadran C: Monitor -->
            <div style="border-top:4px solid rgba(148,163,184,0.55);padding-top:18px;display:flex;flex-direction:column;gap:12px">
              <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
                <h3 style="margin:0;font-size:28px;font-weight:800;color:#cbd5e1">4. Mitra Evaluasi &amp; Riset</h3>
                <span class="eyebrow muted" style="font-size:14px">Monitor · Kuadran C</span>
              </div>
              <ul class="clean-list" style="gap:10px">
                <li style="font-size:20.5px"><b>Akademisi &amp; Peneliti (UB, ITN, UM)</b> — evaluasi teknis independen dan pengembangan teknologi lanjutan.</li>
              </ul>
            </div>
          </div>

          <div class="foot-caption">*Hasil pemetaan analisis kelompok dari sumber sekunder, belum merupakan kesepakatan kemitraan resmi seluruh pihak.</div>
        </div>`;
    }
  };

  window.SWDeck.slides.push(
    judulSlide,
    timbulanSlide,
    kesenjanganSlide,
    dampakSlide,
    icebergSlide,
    fishboneSlide,
    jembatanSlide,
    pilarSlide,
    stakeholderSlide
  );
})();
