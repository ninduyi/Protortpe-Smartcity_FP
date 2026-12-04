/**
 * Bab 4 — SmartWaste Solution (Slide 10–14) — Tata letak editorial terbuka & 3D mengambang:
 * 10. Pemilihan Alternatif Solusi (AHP & WDM + Simulator Sensitivitas)
 * 11. Proposed Solution: SmartWaste (Daftar Terbuka + 3D Mengambang)
 * 12. System Architecture: 4 Lapisan Teknologi (4 beats)
 * 13. System Workflow: 8 Langkah Semiotomatis & Monitoring Pirolisis 3D (2 beats)
 * 14. Showcase Prototype 3D & Dashboard Monitoring
 */

(function () {
  const { CH, plateHtml, updatePlate, attachModelFallback } = window.SWDeck;

  /* ---------- Slide 10: Pemilihan Alternatif Solusi (AHP & WDM — Statis, Jelas & Mudah Dipahami) ---------- */
  const ahpSlide = {
    id: 'ahp',
    chapter: CH.solusi,
    title: 'Pemilihan Alternatif (AHP-WDM)',
    notes: `
      <p><b>Dasar Perhitungan AHP-WDM:</b> Menggunakan bobot AHP dengan <b>CR = 0,048 (&lt; 0,1, konsisten)</b>: Kinerja 41,5%, Biaya 17,5%, Pemeliharaan 17,5%, Kemudahan 13,8%, Keamanan &amp; Privasi 9,6%.</p>
      <p><b>Skor WDM (skala 1–5):</b> Paket C unggul di Kinerja (5) dan Keamanan/Privasi Edge AI + blur + RBAC (4), moderat di Kemudahan (3) &amp; Pemeliharaan modular (3), serta jujur paling rendah di Biaya (2) → total <b>3,75 (Peringkat #1)</b>. Paket B total <b>3,10 (#2)</b>, dan Paket A manual total <b>2,74 (#3)</b>.</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Solusi SmartWaste · Evaluasi AHP & WDM',
          title: 'Mengapa Memilih Rancangan SmartWaste?'
        })}
        <div class="stage-body" style="gap:24px">
          <div class="ahp-lead-block rise">
            <p class="ahp-lead-main">
              Tiga opsi solusi dinilai pada <b>5 kriteria AHP</b> (<span style="color:var(--mint);font-weight:600">CR = 0,048 · konsisten</span>):
            </p>
            <p class="ahp-criteria-line">
              <b>Kinerja 41,5%</b> &nbsp;·&nbsp; Biaya 17,5% &nbsp;·&nbsp; Pemeliharaan 17,5% &nbsp;·&nbsp; Kemudahan 13,8% &nbsp;·&nbsp; Privasi 9,6%
            </p>
          </div>

          <div class="ahp-grid rise">
            <!-- Paket A -->
            <div class="ahp-frame">
              <div class="ahp-frame-head">
                <span class="eyebrow muted" style="font-size:15px;white-space:nowrap">Paket A</span>
                <span class="ahp-rank" style="color:var(--dim)">Peringkat #3</span>
              </div>
              <div class="ahp-score-row">
                <span class="ahp-score" style="color:var(--dim)">2,74</span>
                <span class="ahp-scale">/ 5,00</span>
              </div>
              <h3>Pemilahan Manual</h3>
              <p class="ahp-desc">Timbangan biasa dan pencatatan manual lewat Google Form di HP petugas.</p>
              <div class="ahp-pros">
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--mint)">+</span><span>Biaya paling rendah dan paling mudah diterapkan.</span></div>
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--coral)">−</span><span>Akurasi bergantung petugas, data rawan salah catat.</span></div>
              </div>
            </div>

            <!-- Paket B -->
            <div class="ahp-frame mid">
              <div class="ahp-frame-head">
                <span class="eyebrow sky" style="font-size:15px;white-space:nowrap">Paket B</span>
                <span class="ahp-rank" style="color:var(--sky)">Peringkat #2</span>
              </div>
              <div class="ahp-score-row">
                <span class="ahp-score" style="color:var(--ink)">3,10</span>
                <span class="ahp-scale">/ 5,00</span>
              </div>
              <h3>Kamera AI + Timbang Manual</h3>
              <p class="ahp-desc">Kamera AI mengenali kategori, namun berat sampah tetap dicatat manual.</p>
              <div class="ahp-pros">
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--mint)">+</span><span>Klasifikasi kategori konsisten dan privasi lokal terjaga.</span></div>
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--coral)">−</span><span>Berat masih dicatat manual dan belum otomatis ke dashboard.</span></div>
              </div>
            </div>

            <!-- Paket C -->
            <div class="ahp-frame win">
              <div class="ahp-frame-head">
                <span class="eyebrow" style="font-size:15px;white-space:nowrap">Paket C · SmartWaste</span>
                <span class="ahp-rank" style="color:var(--mint);font-weight:700">Terpilih · #1</span>
              </div>
              <div class="ahp-score-row">
                <span class="ahp-score" style="color:var(--mint)">3,75</span>
                <span class="ahp-scale">/ 5,00</span>
              </div>
              <h3 style="color:var(--mint)">Kamera AI + Load Cell</h3>
              <p class="ahp-desc">Klasifikasi kamera AI dan berat 4 wadah tercatat otomatis ke dashboard.</p>
              <div class="ahp-pros">
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--mint)">+</span><span>Kinerja dan kelengkapan data tertinggi untuk pemantauan DLH.</span></div>
                <div class="ahp-pro-row"><span class="ahp-sym" style="color:var(--amber)">−</span><span>Trade-off biaya perangkat dan kalibrasi rutin paling tinggi.</span></div>
              </div>
            </div>
          </div>

          <div class="ahp-summary rise" style="animation-delay:80ms">
            <b>Kesimpulan Keputusan:</b> Karena bobot terbesar ada pada <b>Kinerja &amp; Data (41,5%)</b>, <b>Paket C meraih skor tertinggi (3,75)</b> dan dipilih sebagai rancangan SmartWaste — dengan trade-off biaya perangkat yang disiapkan bertahap lewat pilot TPS3R.
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 11: Proposed Solution — SmartWaste (Open + Floating 3D) ---------- */
  const solusiUtamaSlide = {
    id: 'solusi-utama',
    chapter: CH.solusi,
    title: 'SmartWaste',
    notes: `
      <p><b>Masuk ke solusi utama!</b> SmartWaste bukan sekadar membantu pemilahan, melainkan menghasilkan <b>data berat &amp; komposisi terukur</b> bagi evaluasi pengelolaan sampah kota.</p>`,
    mount(container) {
      container.innerHTML = `
        <header class="plate" style="top:64px">
          <div class="plate-tag">04 · Solusi SmartWaste</div>
          <h1 class="plate-title" style="font-size:70px;line-height:1.02;letter-spacing:-0.03em;color:var(--mint)">SmartWaste</h1>
          <div style="margin-top:8px;font-size:29px;font-weight:600;line-height:1.25;color:var(--ink);letter-spacing:-0.01em">Pemilahan Sampah Berbasis AI, Penimbangan Digital &amp; Monitoring</div>
        </header>
        <div class="stage-body" style="top:276px">
          <div style="display:grid;grid-template-columns:1.08fr 0.92fr;gap:48px;flex:1;min-height:0;align-items:center" class="rise">
            <!-- Left: Copywriting Ukuran Slide 2 + Daftar Kemampuan & 4 Kategori -->
            <div style="display:flex;flex-direction:column;gap:24px">
              <p style="margin:0;font-size:24px;font-weight:300;line-height:1.54;color:#eaf5ee">
                Bukan sekadar tempat sampah pintar melainkan sistem <b style="font-weight:700;color:#fff">pemilahan, pencatatan berat otomatis</b>, dan jalur pengolahan plastik dari hulu.
              </p>

              <div>
                <div style="font-size:22px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--mint);margin-bottom:14px">6 Kemampuan Terintegrasi</div>
                <ul class="clean-list" style="gap:11px">
                  <li style="font-size:22px;line-height:1.45">Identifikasi jenis sampah lewat <b>kamera &amp; AI</b>.</li>
                  <li style="font-size:22px;line-height:1.45">Pilah ke dalam <b>empat kategori terpisah</b> di meja TPS3R.</li>
                  <li style="font-size:22px;line-height:1.45">Timbang otomatis tiap wadah dengan <b>4× load cell</b>.</li>
                  <li style="font-size:22px;line-height:1.45">Catat waktu, kategori, &amp; berat langsung ke <b>database</b>.</li>
                  <li style="font-size:22px;line-height:1.45">Pantau komposisi &amp; tren harian di <b>dashboard DLH</b>.</li>
                  <li style="font-size:22px;line-height:1.45">Arahkan plastik PE/PP ke <b>konsep pengolahan pirolisis</b>.</li>
                </ul>
              </div>

              <div class="hairline-t" style="display:grid;grid-template-columns:repeat(4,1fr);gap:18px;padding-top:18px">
                <div>
                  <span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--cat-org);margin-right:6px"></span>
                  <b style="font-size:21px">Organik</b>
                  <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px">Jalur kompos</div>
                </div>
                <div>
                  <span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--cat-pla);margin-right:6px"></span>
                  <b style="font-size:21px">Plastik</b>
                  <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px">PE/PP → pirolisis</div>
                </div>
                <div>
                  <span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--cat-krt);margin-right:6px"></span>
                  <b style="font-size:21px">Kertas/Logam</b>
                  <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px">Bank sampah</div>
                </div>
                <div>
                  <span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--cat-res);margin-right:6px"></span>
                  <b style="font-size:21px">Residu</b>
                  <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px">Tercatat ke TPA</div>
                </div>
              </div>

              <div class="note-line" style="font-size:22px;line-height:1.48">
                <b>Nilai Utama:</b> Setiap kilogram sampah yang dipilah langsung berubah menjadi data terukur bagi evaluasi DLH.
              </div>
            </div>

            <!-- Right: Borderless Floating 3D Model -->
            <div class="floating-3d" style="height:100%">
              <model-viewer
                id="introSorter3D"
                src="../assets/mini_smart_waste_sorter.glb"
                alt="Render 3D SmartWaste"
                loading="eager"
                reveal="auto"
                camera-controls
                auto-rotate
                auto-rotate-delay="0"
                rotation-per-second="18deg"
                shadow-intensity="1"
                exposure="1.05"
                environment-image="neutral"
                camera-orbit="30deg 72deg auto"
                field-of-view="30deg"
                interaction-prompt="none"
              ></model-viewer>
              <div class="floating-3d-caption">
                <span>Drag untuk memutar · Scroll untuk zoom</span>
              </div>
            </div>
          </div>
        </div>`;

      attachModelFallback(container.querySelector('#introSorter3D'), '../assets/mini_smart_waste_sorter.glb');
    }
  };

  /* ---------- Slide 12: Arsitektur Empat Lapisan (Diagram Gambar User) ---------- */
  const arsitekturSlide = {
    id: 'arsitektur',
    chapter: CH.solusi,
    title: 'Arsitektur 4 Lapisan',
    notes: `
      <p><b>Arsitektur 4 Lapisan:</b> Jelaskan aliran dari kiri ke kanan — <b>Perangkat</b> (kamera, 4 load cell, HX711, termokopel, sensor gas, meja pilah) → <b>Jaringan</b> (Wi-Fi/Ethernet lokal TPS3R &amp; 4G/fiber) → <b>Platform</b> (Mini PC Edge AI, database lokal, sinkronisasi Google Sheets) → <b>Aplikasi</b> (Dashboard Looker Studio/Grafana &amp; notifikasi Telegram/WhatsApp).</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Solusi SmartWaste · Arsitektur Sistem',
          title: 'Arsitektur Empat Lapisan Sistem SmartWaste'
        })}
        <div class="stage-body" style="gap:20px">
          <p class="slide-lead rise" style="font-size:22.5px;color:#eaf5ee">
            Empat lapisan — <b>Perangkat, Jaringan, Platform, dan Aplikasi</b> — menghubungkan meja pilah TPS3R hingga dashboard DLH dan alarm petugas:
          </p>
          <div class="rise" style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;animation-delay:60ms">
            <img
              src="./assets/arsitektur-smartwaste.jpg"
              alt="Diagram Arsitektur Empat Lapisan SmartWaste: Perangkat, Jaringan, Platform, dan Aplikasi"
              style="width:100%;max-height:610px;object-fit:contain;background:#ffffff;border-radius:16px;padding:16px 20px;box-shadow:0 22px 54px rgba(2,10,7,0.45)"
            />
          </div>
        </div>`;
    }
  };

  /* ---------- Slide 13: System Workflow (Open 8-Step + Floating 3D Pirolisis) ---------- */
  const wfBeats = [
    {
      title: 'Alur Kerja SmartWaste (Semiotomatis 8 Langkah)',
      sub: 'Kamera AI membantu klasifikasi secara konsisten, sementara pemindahan ke wadah tetap dilakukan petugas.'
    },
    {
      title: 'Konsep Pirolisis Plastik',
      sub: 'Pengolahan sampah plastik terpilah melalui pemanasan tanpa oksigen menjadi minyak pirolisis untuk menekan residu ke TPA.'
    }
  ];

  const workflowSlide = {
    id: 'workflow',
    chapter: CH.solusi,
    title: 'Cara Kerja & Konsep Pirolisis',
    beats: 2,
    notes: `
      <p><b>Poin Wajib Beat 1:</b> Tegaskan bahwa sistem ini bersifat <b>SEMIOTOMATIS</b> — kamera mengklasifikasikan, tetapi <b>petugas tetap memindahkan sampah secara manual</b> ke wadah tujuan.</p>
      <p><b>Poin Wajib Beat 2:</b> Jelaskan konsep pirolisis secara sederhana dan tegaskan <b>masih bersifat konseptual</b> (belum memproduksi minyak nyata). Fokus pada PE/PP karena rendemen LDPE ~62% vs PET ~9% (ULM); sensor gas bersifat indikasi awal, bukan alat ukur baku mutu emisi.</p>`,
    mount(container, ctx) {
      container.innerHTML = `
        ${plateHtml({ tag: '04 · Solusi SmartWaste · Alur Kerja', title: wfBeats[0].title, beats: 2, beat: 0 })}
        <div class="stage-body" id="wfBody"></div>`;

      const body = container.querySelector('#wfBody');

      const render = (beat) => {
        updatePlate(container, { title: wfBeats[beat].title, beats: 2, beat });
        if (beat === 0) {
          body.innerHTML = `
            <p class="slide-lead rise" style="font-size:22.5px;color:#eaf5ee">${wfBeats[0].sub}</p>
            <div class="rise" style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center">
              <img
                src="./assets/alur-kerja-smartwaste.jpg"
                alt="Diagram 8 Langkah Alur Kerja Semiotomatis SmartWaste"
                style="width:100%;max-height:475px;object-fit:contain;background:#ffffff;border-radius:16px;padding:14px 18px;box-shadow:0 22px 54px rgba(2,10,7,0.44)"
              />
            </div>
            <div class="rise" style="animation-delay:80ms;padding-top:18px;border-top:1px solid rgba(110,231,154,0.2);display:grid;grid-template-columns:240px repeat(4,1fr);gap:24px;align-items:center">
              <div style="font-size:19px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:var(--mint);line-height:1.3">4 Kategori<br/>Pemilahan</div>
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="width:12px;height:12px;border-radius:50%;background:var(--cat-org);flex:none"></span>
                  <b style="font-size:21px;color:var(--ink)">Organik</b>
                </div>
                <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px;padding-left:20px">Diarahkan ke jalur kompos</div>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="width:12px;height:12px;border-radius:50%;background:var(--cat-pla);flex:none"></span>
                  <b style="font-size:21px;color:var(--ink)">Plastik</b>
                </div>
                <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px;padding-left:20px">PE/PP → konsep pirolisis</div>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="width:12px;height:12px;border-radius:50%;background:var(--cat-krt);flex:none"></span>
                  <b style="font-size:21px;color:var(--ink)">Kertas / Logam</b>
                </div>
                <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px;padding-left:20px">Daur ulang &amp; bank sampah</div>
              </div>
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="width:12px;height:12px;border-radius:50%;background:var(--cat-res);flex:none"></span>
                  <b style="font-size:21px;color:var(--ink)">Residu</b>
                </div>
                <div style="font-size:17px;font-weight:300;color:var(--dim);margin-top:4px;padding-left:20px">Berat tercatat ke TPA</div>
              </div>
            </div>`;
        } else {
          body.innerHTML = `
            <p class="slide-lead rise" style="font-size:23px;color:#eaf5ee">${wfBeats[1].sub}</p>
            <div style="display:grid;grid-template-columns:0.88fr 1.12fr;gap:48px;flex:1;min-height:0;align-items:center" class="rise">
              <!-- Left: Borderless Floating 3D Pirolisis -->
              <div class="floating-3d" style="height:100%">
                <model-viewer
                  id="wfPiroViewer"
                  src="../assets/pyrolysis_module.glb"
                  alt="Model 3D Konsep Pirolisis"
                  loading="eager"
                  reveal="auto"
                  camera-controls
                  auto-rotate
                  auto-rotate-delay="0"
                  rotation-per-second="16deg"
                  shadow-intensity="0.85"
                  exposure="1.05"
                  environment-image="neutral"
                  camera-orbit="195deg 78deg 118%"
                  field-of-view="30deg"
                  interaction-prompt="none"
                ></model-viewer>
                <div class="floating-3d-caption">
                  <span>Drag untuk memutar · Scroll untuk zoom</span>
                </div>
              </div>

              <!-- Right: Penjelasan Konsep Pirolisis yang Jelas & Mudah Dipahami -->
              <div style="display:flex;flex-direction:column;gap:24px">
                <div style="display:flex;flex-direction:column;gap:20px">
                  <div style="border-left:4px solid var(--mint);padding-left:20px">
                    <div style="font-size:22px;font-weight:700;color:var(--mint);margin-bottom:6px">1. Cara Kerja Singkat</div>
                    <p style="margin:0;font-size:20.5px;font-weight:300;line-height:1.5;color:#eaf5ee">
                      Plastik terpilah dipanaskan dalam reaktor tertutup <b>tanpa oksigen</b> (~300–450°C), lalu uapnya didinginkan melalui kondensor hingga menjadi minyak cair.
                    </p>
                  </div>

                  <div style="border-left:4px solid var(--sky);padding-left:20px">
                    <div style="font-size:22px;font-weight:700;color:var(--sky);margin-bottom:6px">2. Fokus pada Plastik PE &amp; PP</div>
                    <p style="margin:0;font-size:20.5px;font-weight:300;line-height:1.5;color:#eaf5ee">
                      Diutamakan untuk plastik <b>PE/PP</b> karena rendemennya tinggi — studi ULM mencatat <b>LDPE ~62%</b> dibanding <b>PET ~9%</b>, dengan potensi fraksi solar 72%, minyak tanah 17%, dan bensin 11% (Undip).
                    </p>
                  </div>

                  <div style="border-left:4px solid var(--amber);padding-left:20px">
                    <div style="font-size:22px;font-weight:700;color:var(--amber);margin-bottom:6px">3. Pengawasan Keselamatan Reaktor</div>
                    <p style="margin:0;font-size:20.5px;font-weight:300;line-height:1.5;color:#eaf5ee">
                      Dipantau <b>termokopel suhu</b> dan <b>sensor gas indikasi awal</b> tiap menit; bila melebihi ambang aman, sistem langsung mengirim peringatan ke petugas lewat Telegram/WhatsApp.
                    </p>
                  </div>
                </div>

                <div class="note-line warn" style="font-size:19.5px;line-height:1.5">
                  <b>Status Konseptual:</b> Modul pirolisis pada tahap ini masih berupa konsep rancangan (belum memproduksi minyak nyata) dan disiapkan sebagai tahap pengembangan lanjutan.
                </div>
              </div>
            </div>`;

          attachModelFallback(body.querySelector('#wfPiroViewer'), '../assets/pyrolysis_module.glb');
        }
      };

      render(0);
      ctx.registerHooks({ setBeat: render });
    }
  };

  /* ---------- Slide 14: Prototype 3D & Screenshot Dashboard (Bersih Tanpa Deskripsi Tambahan) ---------- */
  const prototypeSlide = {
    id: 'prototype',
    chapter: CH.solusi,
    title: 'Prototype 3D & Dashboard',
    notes: `
      <p><b>Slide Showcase:</b> Kiri menampilkan model 3D <i>Mini Smart Waste Sorter</i> (bisa diputar langsung dengan mouse). Kanan menampilkan tangkapan layar asli antarmuka web Dashboard Monitoring SmartWaste (tegaskan angka di dashboard merupakan data simulasi demo).</p>`,
    mount(container) {
      container.innerHTML = `
        ${plateHtml({
          tag: '04 · Solusi SmartWaste',
          title: 'Prototype 3D & Dashboard Monitoring'
        })}
        <div class="stage-body" style="top:220px">
          <div style="display:grid;grid-template-columns:0.78fr 1.22fr;gap:36px;flex:1;min-height:0;align-items:center" class="rise">
            <div class="floating-3d" style="height:100%">
              <model-viewer
                id="scViewer"
                src="../assets/mini_smart_waste_sorter.glb"
                alt="Mini Smart Waste Sorter 3D"
                loading="eager"
                reveal="auto"
                camera-controls
                auto-rotate
                auto-rotate-delay="0"
                rotation-per-second="18deg"
                shadow-intensity="1"
                exposure="1.05"
                environment-image="neutral"
                camera-orbit="25deg 72deg auto"
                field-of-view="30deg"
                interaction-prompt="none"
              ></model-viewer>
            </div>

            <div style="display:flex;align-items:center;justify-content:center;height:100%">
              <img
                src="./assets/dashboard-smartwaste.png"
                alt="Tangkapan Layar Dashboard Monitoring SmartWaste"
                style="width:100%;max-height:700px;object-fit:contain;border-radius:16px;box-shadow:0 24px 60px rgba(2,10,7,0.5)"
              />
            </div>
          </div>
        </div>`;

      attachModelFallback(container.querySelector('#scViewer'), '../assets/mini_smart_waste_sorter.glb');
    }
  };

  /* ---------- Slide 15: Galeri Tangkapan Layar Website SmartWaste (Murni Foto, Tanpa Tulisan) ---------- */
  const galeriWebSlide = {
    id: 'galeri-web',
    chapter: CH.solusi,
    title: 'Galeri Website SmartWaste',
    notes: `
      <p><b>Galeri Visual Website SmartWaste:</b> Tunjukkan 4 bagian utama prototype web kita — halaman beranda (Hero 3D), penjelajah Prototype 3D interaktif, bagian Modul Pirolisis Plastik, serta halaman khusus Full Dashboard Monitoring.</p>`,
    mount(container) {
      container.innerHTML = `
        <div class="stage-body rise" style="top:54px;bottom:64px;left:132px;right:88px;justify-content:center">
          <div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:26px;width:100%;height:100%">
            <div style="border-radius:16px;overflow:hidden;box-shadow:0 22px 54px rgba(2,10,7,0.52);background:#f2f6f2">
              <img src="./assets/web-hero.png" alt="Beranda SmartWaste" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block" />
            </div>
            <div style="border-radius:16px;overflow:hidden;box-shadow:0 22px 54px rgba(2,10,7,0.52);background:#f2f6f2">
              <img src="./assets/web-dashboard.png" alt="Full Dashboard SmartWaste" style="width:100%;height:100%;object-fit:cover;object-position:top left;display:block" />
            </div>
            <div style="border-radius:16px;overflow:hidden;box-shadow:0 22px 54px rgba(2,10,7,0.52);background:#f2f6f2">
              <img src="./assets/web-prototype.png" alt="Prototype 3D SmartWaste" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block" />
            </div>
            <div style="border-radius:16px;overflow:hidden;box-shadow:0 22px 54px rgba(2,10,7,0.52);background:#f2f6f2">
              <img src="./assets/web-pyrolysis.png" alt="Modul Pirolisis SmartWaste" style="width:100%;height:100%;object-fit:cover;object-position:center;display:block" />
            </div>
          </div>
        </div>`;
    }
  };

  window.SWDeck.slides.push(ahpSlide, solusiUtamaSlide, arsitekturSlide, workflowSlide, prototypeSlide, galeriWebSlide);
})();
