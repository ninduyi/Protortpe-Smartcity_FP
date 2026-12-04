/**
 * SmartWaste Presentation Engine
 * Terinspirasi langsung dari arsitektur Metaheuristik-Presentation:
 * - Panggung 1920x1080 terskala presisi ke jendela
 * - Left spine bab + preview hover + pintasan fitur SmartWaste
 * - Transisi tirai bab sinematik, beat per slide, overview, catatan presenter, & kertas naskah popout
 * - Dukungan model 3D <model-viewer> untuk HTTP(S) maupun file://
 */

(function () {
  const STAGE_W = 1920;
  const STAGE_H = 1080;
  const $ = (id) => document.getElementById(id);

  const CH = {
    cover: { id: 'cover', label: 'Cover', isCover: true },
    problem: { id: 'problem', label: 'Permasalahan Utama' },
    akar: { id: 'akar', label: 'Analisis Akar Masalah' },
    framework: { id: 'framework', label: 'Kerangka Smart City' },
    solusi: { id: 'solusi', label: 'Solusi SmartWaste' },
    impact: { id: 'impact', label: 'Dampak & Penutup' }
  };

  /* ---------- Fallback GLB untuk file:// maupun jaringan offline ---------- */
  const fallbackBlobUrls = {};
  function getFallbackBlobUrl(path) {
    const key = String(path || '').replace(/^\.\.\//, '').replace(/^\.\//, '');
    if (fallbackBlobUrls[key]) return fallbackBlobUrls[key];
    const b64 = window.__GLB_FALLBACKS__ && window.__GLB_FALLBACKS__[key];
    if (!b64) return null;
    const binary = atob(b64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    const url = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
    fallbackBlobUrls[key] = url;
    return url;
  }

  /* ---------- Putaran 3D otomatis langsung saat slide dibuka (tanpa perlu hover) ---------- */
  function enableInstantAutoSpin(viewer) {
    if (!viewer || viewer.dataset.instantSpinWired) return;
    viewer.dataset.instantSpinWired = '1';
    viewer.setAttribute('loading', 'eager');
    viewer.setAttribute('reveal', 'auto');
    viewer.setAttribute('auto-rotate-delay', '0');
    viewer.autoRotateDelay = 0;
    viewer.autoRotate = true;

    const rpsAttr = parseFloat(viewer.getAttribute('rotation-per-second'));
    const degPerSec = Number.isFinite(rpsAttr) && rpsAttr !== 0 ? rpsAttr : 16;
    const radPerSec = (degPerSec * Math.PI) / 180;

    let rafId = 0;
    let lastTs = 0;
    let interacting = false;
    let wheelTimer = null;
    let orbit = null;

    const syncOrbit = () => {
      if (typeof viewer.getCameraOrbit !== 'function') return false;
      const o = viewer.getCameraOrbit();
      if (!o || !Number.isFinite(o.theta) || !Number.isFinite(o.phi) || !Number.isFinite(o.radius) || o.radius <= 0) {
        return false;
      }
      orbit = { theta: o.theta, phi: o.phi, radius: o.radius };
      return true;
    };

    const onDown = () => {
      interacting = true;
    };
    const onUp = () => {
      if (!interacting) return;
      interacting = false;
      lastTs = 0;
      requestAnimationFrame(() => syncOrbit());
    };
    const onWheel = () => {
      interacting = true;
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => {
        interacting = false;
        lastTs = 0;
        syncOrbit();
      }, 500);
    };

    viewer.addEventListener('pointerdown', onDown, { passive: true });
    viewer.addEventListener('touchstart', onDown, { passive: true });
    viewer.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    window.addEventListener('pointercancel', onUp, { passive: true });
    window.addEventListener('touchend', onUp, { passive: true });

    const cleanup = () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(wheelTimer);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('touchend', onUp);
    };

    const tick = (ts) => {
      if (!viewer.isConnected) {
        cleanup();
        return;
      }
      if (!interacting && viewer.loaded) {
        if (!orbit) syncOrbit();
        if (orbit) {
          if (viewer.autoRotate) viewer.autoRotate = false;
          if (lastTs) {
            const dt = Math.min((ts - lastTs) / 1000, 0.08);
            orbit.theta += radPerSec * dt;
            viewer.cameraOrbit = `${orbit.theta.toFixed(4)}rad ${orbit.phi.toFixed(4)}rad ${orbit.radius.toFixed(4)}m`;
          }
          lastTs = ts;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    const start = () => {
      orbit = null;
      lastTs = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    viewer.addEventListener('load', () => {
      requestAnimationFrame(() => start());
    });
    if (viewer.loaded) start();
  }

  function attachModelFallback(viewer, srcPath) {
    if (!viewer) return;
    const target = srcPath || viewer.getAttribute('src');
    viewer.dataset.defaultSrc = target;
    enableInstantAutoSpin(viewer);
    viewer.addEventListener('error', () => {
      const blobUrl = getFallbackBlobUrl(target);
      if (blobUrl && viewer.src !== blobUrl) viewer.src = blobUrl;
    });
    if (window.location.protocol === 'file:') {
      const blobUrl = getFallbackBlobUrl(target);
      if (blobUrl) {
        viewer.src = blobUrl;
        return;
      }
    }
    viewer.src = target;
  }

  /* ---------- Elemen Dekoratif Canva-Style untuk Semua Slide ---------- */
  function buildSlideDecor(slideId, chapterId) {
    const pal = {
      cover: { a: '#6ee79a', b: '#fbbf24', c: '#2dd4bf' },
      problem: { a: '#6ee79a', b: '#fb7185', c: '#fbbf24' },
      akar: { a: '#38bdf8', b: '#fbbf24', c: '#a78bfa' },
      framework: { a: '#6ee79a', b: '#38bdf8', c: '#fbbf24' },
      solusi: { a: '#6ee79a', b: '#2dd4bf', c: '#38bdf8' },
      impact: { a: '#6ee79a', b: '#fbbf24', c: '#2dd4bf' }
    }[chapterId] || { a: '#6ee79a', b: '#38bdf8', c: '#fbbf24' };

    const dots = (color, x0 = 16, y0 = 18, cols = 5, rows = 4) => {
      let out = `<g fill="${color}" opacity="0.72">`;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          out += `<circle cx="${x0 + c * 28}" cy="${y0 + r * 28}" r="4.2"/>`;
        }
      }
      return out + '</g>';
    };

    if (slideId === 'judul') {
      return `
        <div class="slide-decor" aria-hidden="true" style="z-index:2">
          <svg style="position:absolute;top:42px;left:128px;width:180px;height:140px;opacity:0.78" viewBox="0 0 180 140" fill="none">
            <path d="M14 92 L14 14 L112 14" stroke="#6ee79a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M30 74 L30 30 L88 30" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
            <path d="M138 22 L143 10 L148 22 L160 27 L148 32 L143 44 L138 32 L126 27 Z" fill="#fbbf24" opacity="0.88"/>
          </svg>
          <svg style="position:absolute;bottom:42px;right:128px;width:190px;height:140px;opacity:0.78" viewBox="0 0 190 140" fill="none">
            <path d="M176 48 L176 126 L78 126" stroke="#6ee79a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M160 66 L160 110 L102 110" stroke="#2dd4bf" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
            <circle cx="52" cy="116" r="5" fill="#6ee79a"/>
            <circle cx="32" cy="102" r="3.5" fill="#fbbf24"/>
          </svg>
        </div>`;
    }

    const variantMap = {
      kesenjangan: 'flow',
      dampak: 'radar',
      iceberg: 'layers',
      fishbone: 'hex',
      jembatan: 'layers',
      pilar: 'hex',
      stakeholder: 'constellation',
      ahp: 'radar',
      'solusi-utama': 'tech',
      arsitektur: 'flow',
      workflow: 'tech',
      prototype: 'tech',
      'galeri-web': 'tech',
      penutup: 'celebrate',
      referensi: 'celebrate'
    };
    const v = variantMap[slideId] || 'tech';

    if (v === 'flow') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-34px;right:-24px;width:440px;height:400px;opacity:0.86" viewBox="0 0 440 400" fill="none">
            <circle cx="310" cy="128" r="158" stroke="${pal.a}" stroke-width="2.8" stroke-dasharray="10 12" opacity="0.62" class="decor-spin-slow"/>
            <path d="M178 96 L218 128 L178 160" stroke="${pal.b}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
            <path d="M214 96 L254 128 L214 160" stroke="${pal.c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
            <path d="M250 96 L290 128 L250 160" stroke="${pal.a}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.78"/>
            <circle cx="352" cy="238" r="7" fill="${pal.a}" opacity="0.82"/>
            <circle cx="378" cy="216" r="4.5" fill="${pal.c}" opacity="0.82"/>
            <path d="M138 112 L143 100 L148 112 L160 117 L148 122 L143 134 L138 122 L126 117 Z" fill="${pal.c}" opacity="0.88"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.86" viewBox="0 0 118 170" fill="none">
            ${dots(pal.a, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.b}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.c}" stroke-width="2.6" stroke-linecap="round" opacity="0.78"/>
          </svg>
          <svg style="position:absolute;bottom:-16px;right:150px;width:540px;height:140px;opacity:0.65" viewBox="0 0 540 140" fill="none">
            <path d="M12 118 Q140 30 272 86 T528 42" stroke="${pal.a}" stroke-width="3" stroke-dasharray="9 9"/>
            <path d="M40 134 Q168 58 302 104 T532 72" stroke="${pal.b}" stroke-width="2.4" opacity="0.82"/>
            <circle cx="272" cy="86" r="6" fill="${pal.a}"/>
            <circle cx="422" cy="72" r="4.5" fill="${pal.c}"/>
          </svg>
        </div>`;
    }

    if (v === 'radar') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-40px;right:-30px;width:450px;height:440px;opacity:0.86" viewBox="0 0 450 440" fill="none">
            <circle cx="312" cy="132" r="172" stroke="${pal.b}" stroke-width="2.8" stroke-dasharray="12 10" opacity="0.65" class="decor-spin-slow"/>
            <circle cx="312" cy="132" r="122" stroke="${pal.a}" stroke-width="2.2" opacity="0.52"/>
            <circle cx="312" cy="132" r="72" stroke="${pal.c}" stroke-width="2" stroke-dasharray="6 8" opacity="0.6"/>
            <path d="M266 178 C272 118, 326 88, 386 92 C372 150, 324 188, 266 178 Z" fill="${pal.a}" fill-opacity="0.24" stroke="${pal.a}" stroke-width="2.6"/>
            <path d="M266 178 Q320 136 372 100" stroke="#c8f7d9" stroke-width="2.2" stroke-linecap="round"/>
            <circle cx="152" cy="116" r="6.5" fill="${pal.b}" opacity="0.88"/>
            <path d="M180 78 L185 66 L190 78 L202 83 L190 88 L185 100 L180 88 L168 83 Z" fill="${pal.c}" opacity="0.88"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.88" viewBox="0 0 118 170" fill="none">
            ${dots(pal.c, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.a}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.b}" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
          </svg>
          <svg style="position:absolute;bottom:-18px;right:156px;width:540px;height:130px;opacity:0.65" viewBox="0 0 540 130" fill="none">
            <path d="M18 112 Q180 28 330 84 T528 50" stroke="${pal.b}" stroke-width="2.8" stroke-dasharray="8 8"/>
            <path d="M46 124 Q205 56 355 98 T530 78" stroke="${pal.a}" stroke-width="2.4" opacity="0.82"/>
            <circle cx="330" cy="84" r="6" fill="${pal.c}"/>
          </svg>
        </div>`;
    }

    if (v === 'layers') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-36px;right:-26px;width:460px;height:420px;opacity:0.88" viewBox="0 0 460 420" fill="none">
            <circle cx="286" cy="130" r="118" stroke="${pal.a}" stroke-width="3" stroke-dasharray="10 10" opacity="0.72" class="decor-spin-slow"/>
            <circle cx="348" cy="158" r="102" stroke="${pal.c}" stroke-width="2.6" opacity="0.62"/>
            <circle cx="286" cy="130" r="64" stroke="${pal.b}" stroke-width="2" opacity="0.52"/>
            <path d="M146 96 L152 82 L158 96 L172 102 L158 108 L152 122 L146 108 L132 102 Z" fill="${pal.b}" opacity="0.9"/>
            <circle cx="192" cy="144" r="5.5" fill="${pal.a}" opacity="0.86"/>
            <circle cx="366" cy="276" r="6.5" fill="${pal.c}" opacity="0.82"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.88" viewBox="0 0 118 170" fill="none">
            ${dots(pal.a, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.b}" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
          </svg>
          <svg style="position:absolute;bottom:-16px;right:150px;width:580px;height:144px;opacity:0.68" viewBox="0 0 580 144" fill="none">
            <path d="M12 120 Q150 32 292 88 T568 44" stroke="${pal.a}" stroke-width="3" stroke-dasharray="9 9"/>
            <path d="M38 134 Q176 58 318 106 T572 74" stroke="${pal.c}" stroke-width="2.4" opacity="0.85"/>
            <circle cx="292" cy="88" r="6" fill="${pal.b}"/>
          </svg>
        </div>`;
    }

    if (v === 'hex') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-32px;right:-24px;width:450px;height:420px;opacity:0.88" viewBox="0 0 450 420" fill="none">
            <polygon points="318,46 376,79 376,145 318,178 260,145 260,79" stroke="${pal.a}" stroke-width="3" fill="${pal.a}" fill-opacity="0.1"/>
            <polygon points="260,145 318,178 318,244 260,277 202,244 202,178" stroke="${pal.b}" stroke-width="2.6" fill="${pal.b}" fill-opacity="0.08"/>
            <polygon points="376,145 434,178 434,244 376,277 318,244 318,178" stroke="${pal.c}" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.82"/>
            <circle cx="318" cy="46" r="6" fill="${pal.a}"/>
            <circle cx="260" cy="145" r="6" fill="${pal.b}"/>
            <circle cx="376" cy="145" r="6" fill="${pal.c}"/>
            <path d="M158 96 L163 84 L168 96 L180 101 L168 106 L163 118 L158 106 L146 101 Z" fill="${pal.c}" opacity="0.9"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.88" viewBox="0 0 118 170" fill="none">
            ${dots(pal.a, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.b}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.c}" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
          </svg>
          <svg style="position:absolute;bottom:-14px;right:154px;width:540px;height:130px;opacity:0.65" viewBox="0 0 540 130" fill="none">
            <path d="M14 112 Q150 30 286 84 T528 48" stroke="${pal.a}" stroke-width="3" stroke-dasharray="8 9"/>
            <path d="M46 124 Q182 58 318 100 T532 76" stroke="${pal.b}" stroke-width="2.4" opacity="0.82"/>
            <circle cx="286" cy="84" r="6" fill="${pal.a}"/>
            <circle cx="430" cy="70" r="4.5" fill="${pal.c}"/>
          </svg>
        </div>`;
    }

    if (v === 'constellation') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-28px;right:-18px;width:450px;height:400px;opacity:0.88" viewBox="0 0 450 400" fill="none">
            <line x1="196" y1="98" x2="318" y2="76" stroke="${pal.a}" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.78"/>
            <line x1="318" y1="76" x2="378" y2="188" stroke="${pal.b}" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.78"/>
            <line x1="196" y1="98" x2="262" y2="212" stroke="${pal.c}" stroke-width="2.4" stroke-dasharray="7 7" opacity="0.78"/>
            <line x1="262" y1="212" x2="378" y2="188" stroke="${pal.a}" stroke-width="2.4" opacity="0.72"/>
            <line x1="318" y1="76" x2="262" y2="212" stroke="${pal.a}" stroke-width="2" opacity="0.5"/>
            <circle cx="318" cy="76" r="18" fill="${pal.a}" fill-opacity="0.22" stroke="${pal.a}" stroke-width="3"/>
            <circle cx="196" cy="98" r="13" fill="${pal.b}" fill-opacity="0.22" stroke="${pal.b}" stroke-width="2.6"/>
            <circle cx="262" cy="212" r="15" fill="${pal.c}" fill-opacity="0.22" stroke="${pal.c}" stroke-width="2.6"/>
            <circle cx="378" cy="188" r="14" fill="${pal.a}" fill-opacity="0.22" stroke="${pal.a}" stroke-width="2.6"/>
            <circle cx="318" cy="76" r="5" fill="#fff"/>
            <circle cx="262" cy="212" r="4" fill="#fff"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.88" viewBox="0 0 118 170" fill="none">
            ${dots(pal.b, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.a}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.c}" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
          </svg>
          <svg style="position:absolute;bottom:-18px;right:152px;width:540px;height:132px;opacity:0.65" viewBox="0 0 540 132" fill="none">
            <path d="M16 116 Q160 28 302 86 T530 48" stroke="${pal.a}" stroke-width="3" stroke-dasharray="9 9"/>
            <path d="M44 128 Q188 54 330 102 T534 74" stroke="${pal.c}" stroke-width="2.4" opacity="0.82"/>
            <circle cx="302" cy="86" r="6" fill="${pal.b}"/>
          </svg>
        </div>`;
    }

    if (v === 'celebrate') {
      return `
        <div class="slide-decor" aria-hidden="true">
          <svg class="decor-float-slow" style="position:absolute;top:-42px;right:-28px;width:470px;height:440px;opacity:0.9" viewBox="0 0 470 440" fill="none">
            <circle cx="322" cy="134" r="176" stroke="${pal.a}" stroke-width="3" stroke-dasharray="10 12" opacity="0.68" class="decor-spin-slow"/>
            <circle cx="322" cy="134" r="126" stroke="${pal.b}" stroke-width="2.2" opacity="0.52"/>
            <path d="M262 190 C268 122, 328 84, 396 88 C380 156, 326 200, 262 190 Z" fill="${pal.a}" fill-opacity="0.28" stroke="${pal.a}" stroke-width="2.8"/>
            <path d="M262 190 Q324 142 380 98" stroke="#d1fae5" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M236 164 C216 116, 240 68, 286 52 C292 104, 272 148, 236 164 Z" fill="${pal.c}" fill-opacity="0.22" stroke="${pal.c}" stroke-width="2.4"/>
            <path d="M150 106 L156 90 L162 106 L178 112 L162 118 L156 134 L150 118 L134 112 Z" fill="${pal.b}" opacity="0.94"/>
            <path d="M198 68 L202 58 L206 68 L216 72 L206 76 L202 86 L198 76 L188 72 Z" fill="${pal.a}" opacity="0.88"/>
            <circle cx="372" cy="274" r="7" fill="${pal.b}" opacity="0.86"/>
          </svg>
          <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.9" viewBox="0 0 118 170" fill="none">
            ${dots(pal.a, 16, 16, 3, 3)}
            <path d="M14 96 L14 156 L88 156" stroke="${pal.b}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M28 112 L28 142 L68 142" stroke="${pal.a}" stroke-width="2.6" stroke-linecap="round" opacity="0.84"/>
          </svg>
          <svg style="position:absolute;bottom:-16px;right:150px;width:580px;height:144px;opacity:0.7" viewBox="0 0 580 144" fill="none">
            <path d="M12 124 Q154 28 296 86 T568 42" stroke="${pal.a}" stroke-width="3" stroke-dasharray="9 9"/>
            <path d="M38 136 Q180 56 322 104 T572 72" stroke="${pal.b}" stroke-width="2.5" opacity="0.86"/>
            <circle cx="296" cy="86" r="6.5" fill="${pal.b}"/>
            <circle cx="452" cy="76" r="5" fill="${pal.a}"/>
          </svg>
        </div>`;
    }

    /* Default: 'tech' (Slides 11, 13, 14) */
    return `
      <div class="slide-decor" aria-hidden="true">
        <svg class="decor-float-slow" style="position:absolute;top:-38px;right:-28px;width:455px;height:430px;opacity:0.88" viewBox="0 0 455 430" fill="none">
          <circle cx="316" cy="134" r="168" stroke="${pal.a}" stroke-width="3.2" stroke-dasharray="22 14 6 14" opacity="0.72" class="decor-spin-slow"/>
          <circle cx="316" cy="134" r="118" stroke="${pal.c}" stroke-width="2.2" opacity="0.54"/>
          <path d="M262 184 C268 122, 326 88, 388 92 C372 152, 324 194, 262 184 Z" fill="${pal.a}" fill-opacity="0.24" stroke="${pal.a}" stroke-width="2.8"/>
          <path d="M262 184 Q320 140 374 100" stroke="#c6f7da" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M148 92 L148 64 L176 64" stroke="${pal.c}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.86"/>
          <path d="M154 128 L159 116 L164 128 L176 133 L164 138 L159 150 L154 138 L142 133 Z" fill="#fbbf24" opacity="0.9"/>
          <circle cx="366" cy="268" r="6.5" fill="${pal.b}" opacity="0.86"/>
        </svg>
        <svg class="decor-float" style="position:absolute;bottom:22px;left:24px;width:118px;height:170px;opacity:0.88" viewBox="0 0 118 170" fill="none">
          ${dots(pal.a, 16, 16, 3, 3)}
          <path d="M14 96 L14 156 L88 156" stroke="${pal.b}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M28 112 L28 142 L68 142" stroke="${pal.c}" stroke-width="2.6" stroke-linecap="round" opacity="0.82"/>
        </svg>
        <svg style="position:absolute;bottom:-16px;right:150px;width:560px;height:142px;opacity:0.68" viewBox="0 0 560 142" fill="none">
          <path d="M14 120 Q150 28 288 86 T550 44" stroke="${pal.a}" stroke-width="3" stroke-dasharray="9 9"/>
          <path d="M40 134 Q176 54 314 104 T554 74" stroke="${pal.c}" stroke-width="2.4" opacity="0.85"/>
          <circle cx="288" cy="86" r="6" fill="${pal.a}"/>
          <circle cx="436" cy="72" r="4.5" fill="${pal.b}"/>
        </svg>
      </div>`;
  }

  /* ---------- Helper Plate Judul + Indikator Beat ---------- */
  function plateHtml({ tag, title, sub = '', beats = 1, beat = 0, center = false }) {
    const dots =
      beats > 1
        ? `<div class="plate-beats">${Array.from({ length: beats }, (_, i) => `<b class="${i < beat ? 'on' : i === beat ? 'now' : ''}"></b>`).join('')}</div>`
        : '';
    return `
      <header class="plate${center ? ' plate-center' : ''}">
        <span class="plate-tag"><i></i>${tag}</span>
        <h1 class="plate-title">${title}</h1>
        ${sub ? `<p class="plate-sub">${sub}</p>` : ''}
        ${dots}
      </header>`;
  }

  function updatePlate(container, { title, sub, beats = 1, beat = 0 }) {
    const t = container.querySelector('.plate-title');
    const s = container.querySelector('.plate-sub');
    if (t && title !== undefined) {
      t.textContent = title;
      t.classList.remove('rise');
      void t.offsetWidth;
      t.classList.add('rise');
    }
    if (s && sub !== undefined) s.textContent = sub;
    const dots = container.querySelectorAll('.plate-beats b');
    dots.forEach((b, i) => {
      b.classList.toggle('on', i < beat);
      b.classList.toggle('now', i === beat);
    });
  }

  /* ---------- Kertas Naskah Narasi Presenter ---------- */
  const SIZE_KEY = 'sw_deck_script_size_v1';
  const ICON = {
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    popout: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };

  function paperMarkup(solo) {
    return `
      <header class="paper-head">
        <b>Naskah Presenter</b>
        <span class="paper-where"></span>
        <div class="paper-tools">
          <button type="button" data-act="smaller" title="Perkecil huruf" aria-label="Perkecil huruf">A−</button>
          <button type="button" data-act="bigger" title="Perbesar huruf" aria-label="Perbesar huruf">A+</button>
          ${solo ? '' : `<button type="button" data-act="popout" title="Buka di jendela terpisah" aria-label="Buka di jendela terpisah">${ICON.popout}</button>`}
          ${solo ? '' : `<button type="button" data-act="close" title="Tutup naskah (T)" aria-label="Tutup naskah">${ICON.close}</button>`}
        </div>
      </header>
      <div class="paper-body"></div>`;
  }

  class ScriptPaper {
    constructor(host) {
      this.host = host;
      this.root = $('script-paper');
      this.size = this.#loadSize();
      this.popup = null;
      this.drag = null;

      this.root.innerHTML = paperMarkup(false);
      this.#wire(this.root);
      this.#enableDrag();
      this.setOpen(false);
    }

    #loadSize() {
      try {
        const n = Number(localStorage.getItem(SIZE_KEY));
        if (n >= 18 && n <= 48) return n;
      } catch {}
      return 28;
    }

    #saveSize() {
      try {
        localStorage.setItem(SIZE_KEY, String(this.size));
      } catch {}
    }

    get isOpen() {
      return !this.root.classList.contains('hidden');
    }

    setOpen(open) {
      this.root.classList.toggle('hidden', !open);
      $('btn-script')?.setAttribute('aria-pressed', String(open));
      if (open) this.update();
    }

    toggle() {
      this.setOpen(!this.isOpen);
    }

    #wire(root) {
      root.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.dataset.act;
        if (act === 'smaller' || act === 'bigger') {
          this.size = Math.min(48, Math.max(18, this.size + (act === 'bigger' ? 3 : -3)));
          this.#saveSize();
          this.update();
        } else if (act === 'close') {
          this.setOpen(false);
        } else if (act === 'popout') {
          this.openWindow();
        }
      });
    }

    #enableDrag() {
      const head = this.root.querySelector('.paper-head');
      head.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        const k = this.host.scale() || 1;
        this.drag = { x: e.clientX, y: e.clientY, left: this.root.offsetLeft, top: this.root.offsetTop, k };
        head.setPointerCapture(e.pointerId);
        this.root.classList.add('dragging');
      });
      head.addEventListener('pointermove', (e) => {
        if (!this.drag) return;
        const d = this.drag;
        const left = Math.max(0, Math.min(STAGE_W - 180, d.left + (e.clientX - d.x) / d.k));
        const top = Math.max(0, Math.min(STAGE_H - 90, d.top + (e.clientY - d.y) / d.k));
        this.root.style.left = `${left}px`;
        this.root.style.top = `${top}px`;
      });
      const stop = () => {
        this.drag = null;
        this.root.classList.remove('dragging');
      };
      head.addEventListener('pointerup', stop);
      head.addEventListener('pointercancel', stop);
    }

    #fill(root, sizePx) {
      if (!root) return;
      const { slide, index, total, beat } = this.host.getState();
      const lines = slide.script && slide.script.length ? slide.script : ['(Belum ada naskah untuk slide ini.)'];
      const body = root.querySelector('.paper-body');
      const active = Math.min(beat, lines.length - 1);
      const sig = `${slide.id}|${lines.length}`;
      if (body.dataset.sig !== sig) {
        body.innerHTML = lines
          .map((_, i) => `<p class="paper-line" data-beat="${i}">${lines.length > 1 ? `<i>${i + 1}</i>` : ''}<span></span></p>`)
          .join('');
        body.querySelectorAll('.paper-line span').forEach((el, i) => {
          el.textContent = lines[i];
        });
        body.dataset.sig = sig;
        body.scrollTop = 0;
      }
      root.style.setProperty('--paper-size', `${sizePx}px`);
      root.querySelector('.paper-where').textContent =
        `${String(index + 1).padStart(2, '0')}/${total} · ${slide.title}` +
        (lines.length > 1 ? ` · beat ${active + 1}/${lines.length}` : '');
      const rows = [...body.querySelectorAll('.paper-line')];
      rows.forEach((row, i) => {
        row.classList.toggle('on', i === active);
        row.classList.toggle('done', i < active);
      });
      const target = rows[active];
      if (target) {
        const want = target.offsetTop - body.clientHeight * 0.18;
        body.scrollTo({ top: Math.max(0, want), behavior: 'smooth' });
      }
    }

    update() {
      if (this.isOpen) this.#fill(this.root, this.size);
      if (this.popup && !this.popup.closed) {
        this.#fill(this.popup.document.getElementById('paper-solo'), Math.round(this.size * 0.92));
      }
    }

    openWindow() {
      if (this.popup && !this.popup.closed) {
        this.popup.focus();
        return;
      }
      const win = window.open('', 'smartwaste-naskah', 'width=960,height=700');
      if (!win) return;
      const css = [...document.querySelectorAll('link[rel="stylesheet"]')]
        .map((l) => `<link rel="stylesheet" href="${l.href}">`)
        .join('');
      win.document.open();
      win.document.write(
        `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><title>Naskah SmartWaste</title>${css}</head>` +
          `<body class="paper-window"><div id="paper-solo" class="paper paper-solo">${paperMarkup(true)}</div></body></html>`
      );
      win.document.close();
      this.popup = win;
      this.#wire(win.document.getElementById('paper-solo'));
      win.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
          e.preventDefault();
          this.host.goBeat(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          this.host.goBeat(-1);
        }
      });
      win.addEventListener('load', () => this.update());
      setTimeout(() => this.update(), 250);
    }
  }

  /* ---------- Presenter Shell ---------- */
  class Presenter {
    constructor(slides) {
      this.slides = slides;
      this.index = 0;
      this.beat = 0;
      this.current = null;
      this.cleanup = null;
      this.hooks = null;
      this.calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      this.curtainEl = null;
      this.curtainTimer = null;
      this.curtainFadeTimer = null;
      this.committedIndex = 0;
      this.previewIndex = null;
      this.restoreTimer = null;
      this.scale = 1;

      this.frame = $('frame');
      this.slidesEl = $('slides');
      this.spineEl = $('spine');
      this.counterEl = $('counter');
      this.notes = $('presenter-notes');
      this.overview = $('overview');
      this.help = $('shortcuts-modal');
      this.paper = new ScriptPaper({
        getState: () => ({ slide: this.slides[this.index], index: this.index, total: this.slides.length, beat: this.beat }),
        scale: () => this.scale,
        goBeat: (d) => (d > 0 ? this.next() : this.prev())
      });
    }

    start() {
      this.#buildSpine();
      this.#buildOverview();
      this.#bind();
      this.#fit();
      if (!this.calm) this.#initAmbientCursor();
      const wanted = location.hash.replace(/^#/, '').trim().toLowerCase();
      const found = this.slides.findIndex((s) => s.id === wanted);
      this.goTo(found >= 0 ? found : 0);
    }

    get chapters() {
      const groups = [];
      this.slides.forEach((slide, i) => {
        const last = groups[groups.length - 1];
        if (last && last.id === slide.chapter.id) last.indices.push(i);
        else groups.push({ id: slide.chapter.id, label: slide.chapter.label, isCover: !!slide.chapter.isCover, indices: [i] });
      });
      return groups;
    }

    get numberedChapters() {
      return this.chapters.filter((c) => !c.isCover);
    }

    beatsOf(slide) {
      return slide.beats || 1;
    }

    #fit() {
      const k = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H);
      this.frame.style.transform = `translate(-50%, -50%) scale(${k})`;
      this.scale = k;
    }

    #buildSpine() {
      let babNo = 0;
      const chaptersHtml = this.chapters
        .map((ch) => {
          const badge = ch.isCover ? '0' : String(++babNo);
          const pillLabel = ch.isCover ? 'Cover' : `${babNo}. ${ch.label}`;
          return `
          <div class="spine-chapter" data-chapter="${ch.id}">
            <button type="button" class="spine-node" data-first="${ch.indices[0]}" aria-label="${pillLabel}">
              <span>${badge}</span><em>${ch.label}</em>
            </button>
            <div class="spine-ticks">
              <span class="spine-ch-pill">${pillLabel}</span>
              ${ch.indices
                .map(
                  (i) =>
                    `<button type="button" class="spine-tick" data-slide="${i}" data-title="${String(i + 1).padStart(2, '0')} · ${this.slides[i].title}" aria-label="Slide ${i + 1}: ${this.slides[i].title}"><i></i></button>`
                )
                .join('')}
            </div>
          </div>`;
        })
        .join('');

      this.spineEl.innerHTML = chaptersHtml;

      this.spineEl.addEventListener('click', (e) => {
        clearTimeout(this.restoreTimer);
        const tick = e.target.closest('.spine-tick');
        const node = e.target.closest('.spine-node');
        if (tick) {
          this.goTo(Number(tick.dataset.slide));
        } else if (node) {
          this.goTo(Number(node.dataset.first));
        }
      });

      this.spineEl.addEventListener('pointerover', (e) => {
        if (e.pointerType === 'touch') return;
        const tick = e.target.closest('.spine-tick');
        if (tick) {
          clearTimeout(this.restoreTimer);
          const idx = Number(tick.dataset.slide);
          if (Number.isInteger(idx) && idx !== this.index) {
            this.previewIndex = idx;
            this.goTo(idx, { silent: true });
          }
        }
      });

      this.spineEl.addEventListener('pointerleave', () => {
        clearTimeout(this.restoreTimer);
        this.restoreTimer = setTimeout(() => {
          if (this.previewIndex !== null && this.committedIndex !== this.index) {
            this.previewIndex = null;
            this.goTo(this.committedIndex, { silent: true });
          }
        }, 140);
      });

      this.ticks = [...this.spineEl.querySelectorAll('.spine-tick')];
      this.spineChapters = [...this.spineEl.querySelectorAll('.spine-chapter')];
    }

    #buildOverview() {
      const chNo = Object.fromEntries(this.numberedChapters.map((c, n) => [c.id, n + 1]));
      this.overview.querySelector('.overview-grid').innerHTML = this.slides
        .map(
          (s, i) => `
          <button type="button" class="ov-card" data-slide="${i}" data-chapter="${s.chapter.id}">
            <small>${String(i + 1).padStart(2, '0')} · ${s.chapter.isCover ? 'Cover' : `Bab ${chNo[s.chapter.id]} — ${s.chapter.label}`}</small>
            <strong>${s.title}</strong>
            <span class="ov-beats">${this.beatsOf(s) > 1 ? `${this.beatsOf(s)} tahap (beats)` : '1 layar penuh'}</span>
          </button>`
        )
        .join('');
      this.overview.addEventListener('click', (e) => {
        const card = e.target.closest('.ov-card');
        if (card) {
          this.#toggle(this.overview, false);
          this.goTo(Number(card.dataset.slide));
        } else if (e.target === this.overview) {
          this.#toggle(this.overview, false);
        }
      });
      this.ovCards = [...this.overview.querySelectorAll('.ov-card')];
    }

    #bind() {
      $('btn-prev').addEventListener('click', () => this.prev());
      $('btn-next').addEventListener('click', () => this.next());
      $('btn-script').addEventListener('click', () => this.paper.toggle());
      $('btn-notes').addEventListener('click', () => this.toggleNotes());
      $('btn-close-notes').addEventListener('click', () => this.toggleNotes(false));
      $('btn-overview').addEventListener('click', () => this.#toggle(this.overview));
      $('btn-close-overview').addEventListener('click', () => this.#toggle(this.overview, false));
      $('btn-help').addEventListener('click', () => this.#toggle(this.help));
      $('btn-close-help').addEventListener('click', () => this.#toggle(this.help, false));
      $('btn-fullscreen').addEventListener('click', () => this.toggleFullscreen());
      this.help.addEventListener('click', (e) => e.target === this.help && this.#toggle(this.help, false));

      window.addEventListener('keydown', (e) => this.#onKey(e));
      window.addEventListener('resize', () => this.#fit());
      window.addEventListener('hashchange', () => {
        const i = this.slides.findIndex((s) => s.id === location.hash.replace(/^#/, '').toLowerCase());
        if (i >= 0 && i !== this.index) this.goTo(i);
      });

      document.addEventListener('click', (e) => {
        const b = e.target.closest?.('button');
        if (b && e.detail > 0) b.blur();
      });
      document.addEventListener('change', (e) => {
        if (e.target.type === 'range') e.target.blur();
      });
    }

    #typing(el) {
      return !!el && (['INPUT', 'SELECT', 'TEXTAREA'].includes(el.tagName) || el.isContentEditable);
    }

    #toggle(el, force) {
      const open = typeof force === 'boolean' ? force : el.classList.contains('hidden');
      el.classList.toggle('hidden', !open);
      if (el === this.overview && open) {
        this.ovCards.forEach((c, i) => c.classList.toggle('current', i === this.index));
        this.ovCards[this.index]?.scrollIntoView({ block: 'center' });
      }
      return open;
    }

    #onKey(e) {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      if (e.key === 'Escape') {
        this.#toggle(this.help, false);
        this.#toggle(this.overview, false);
        this.toggleNotes(false);
        this.paper.setOpen(false);
        if (this.#typing(e.target)) e.target.blur();
        return;
      }
      if (this.#typing(e.target)) return;

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const onButton = e.target?.tagName === 'BUTTON';
      const run = (fn) => {
        e.preventDefault();
        fn();
      };

      if (key === 'ArrowRight' || key === 'PageDown' || ((key === ' ' || key === 'Enter') && !onButton)) run(() => this.next());
      else if (key === 'ArrowLeft' || key === 'PageUp' || key === 'Backspace') run(() => this.prev());
      else if (key === 'Home') run(() => this.goTo(0));
      else if (key === 'End') run(() => this.goTo(this.slides.length - 1));
      else if (key === '0') run(() => this.goTo(0));
      else if (/^[1-9]$/.test(key) && this.numberedChapters[Number(key) - 1]) run(() => this.goTo(this.numberedChapters[Number(key) - 1].indices[0]));
      else if (key === 'f') run(() => this.toggleFullscreen());
      else if (key === 't') run(() => this.paper.toggle());
      else if (key === 'n') run(() => this.toggleNotes());
      else if (key === 'g' || key === 'o') run(() => this.#toggle(this.overview));
      else if (key === '?' || key === 'h') run(() => this.#toggle(this.help));
      else if (key === 'd') run(() => this.goToId('prototype'));
    }

    goToId(id) {
      const idx = this.slides.findIndex((s) => s.id === id);
      if (idx >= 0) this.goTo(idx);
    }

    next() {
      if (this.beat < this.beatsOf(this.slides[this.index]) - 1) this.setBeat(this.beat + 1);
      else if (this.index < this.slides.length - 1) this.goTo(this.index + 1);
    }

    prev() {
      if (this.beat > 0) this.setBeat(this.beat - 1);
      else if (this.index > 0) this.goTo(this.index - 1, { atEnd: true });
    }

    setBeat(beat) {
      this.beat = beat;
      this.hooks?.setBeat?.(beat);
      this.#refresh();
    }

    toggleNotes(force) {
      const open = this.#toggle(this.notes, force);
      $('btn-notes').setAttribute('aria-pressed', String(open));
    }

    toggleFullscreen() {
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      else document.documentElement.requestFullscreen?.().catch(() => {});
    }

    goTo(index, { atEnd = false, silent = false } = {}) {
      if (index < 0 || index >= this.slides.length) return;
      this.#dismissCurtain();
      try {
        this.cleanup?.();
      } catch (err) {
        console.error(err);
      }
      this.cleanup = null;
      this.hooks = null;

      if (!silent) {
        this.committedIndex = index;
        this.previewIndex = null;
      }

      const slide = this.slides[index];
      const prevChapter = this.current?.dataset.chapter;
      this.index = index;
      this.beat = 0;
      document.body.dataset.chapter = slide.chapter.id;

      this.current?.remove();

      const el = document.createElement('section');
      el.className = this.calm || silent ? 'slide' : 'slide slide-fade-in';
      el.id = `slide-${slide.id}`;
      el.setAttribute('aria-label', slide.title);
      el.dataset.chapter = slide.chapter.id;
      this.slidesEl.appendChild(el);
      this.current = el;

      const result = slide.mount(el, {
        reducedMotion: this.calm,
        registerHooks: (h) => {
          this.hooks = Object.assign({}, this.hooks, h);
        }
      });
      if (!el.querySelector('.slide-decor')) {
        el.insertAdjacentHTML('afterbegin', buildSlideDecor(slide.id, slide.chapter.id));
      }
      if (typeof result === 'function') this.cleanup = result;
      if (atEnd && this.beatsOf(slide) > 1) this.setBeat(this.beatsOf(slide) - 1);

      if (!silent && prevChapter && prevChapter !== slide.chapter.id && !slide.chapter.isCover) {
        const chIdx = this.numberedChapters.findIndex((c) => c.id === slide.chapter.id);
        this.#showCurtain(chIdx >= 0 ? chIdx + 1 : 1, slide.chapter.label, slide.title);
      }
      if (!this.calm && !silent) {
        setTimeout(() => el.classList.remove('slide-fade-in'), 260);
      }

      $('notes-title').textContent = `Catatan · ${slide.title}`;
      $('notes-content').innerHTML = slide.notes || '<p>Tidak ada catatan tambahan untuk slide ini.</p>';
      this.#refresh();

      if (!silent) {
        try {
          history.replaceState(null, '', `#${slide.id}`);
        } catch {}
      }
    }

    #showCurtain(num, label, title) {
      if (this.calm) return;
      if (!this.curtainEl) {
        this.curtainEl = document.createElement('div');
        this.curtainEl.className = 'chapter-curtain';
        this.frame.appendChild(this.curtainEl);
        this.curtainEl.addEventListener('click', () => this.#dismissCurtain());
      }
      this.curtainEl.innerHTML = `
        <div class="curtain-card">
          <div class="curtain-number">${String(num).padStart(2, '0')}</div>
          <div class="curtain-line"></div>
          <div class="curtain-label">${label}</div>
          <div class="curtain-title">${title}</div>
        </div>`;
      this.curtainEl.classList.remove('fade-out', 'active');
      void this.curtainEl.offsetWidth;
      this.curtainEl.classList.add('active');
      clearTimeout(this.curtainTimer);
      clearTimeout(this.curtainFadeTimer);
      this.curtainFadeTimer = setTimeout(() => {
        this.curtainEl?.classList.add('fade-out');
        this.curtainTimer = setTimeout(() => this.#dismissCurtain(), 380);
      }, 820);
    }

    #dismissCurtain() {
      clearTimeout(this.curtainTimer);
      clearTimeout(this.curtainFadeTimer);
      this.curtainEl?.classList.remove('active', 'fade-out');
    }

    #refresh() {
      const beats = this.beatsOf(this.slides[this.index]);
      const progress = (this.beat + 1) / beats;
      this.ticks.forEach((t, i) => {
        t.style.setProperty('--fill', String(i < this.index ? 1 : i === this.index ? progress : 0));
        t.classList.toggle('current', i === this.index);
      });
      const ch = this.slides[this.index].chapter.id;
      this.spineChapters.forEach((c) => c.classList.toggle('current', c.dataset.chapter === ch));
      this.paper?.update();
      this.counterEl.textContent = `${String(this.index + 1).padStart(2, '0')} / ${this.slides.length}`;
      const btnPrev = $('btn-prev');
      const btnNext = $('btn-next');
      if (btnPrev) btnPrev.disabled = this.index === 0 && this.beat === 0;
      if (btnNext) btnNext.disabled = this.index === this.slides.length - 1 && this.beat >= beats - 1;
    }

    #initAmbientCursor() {
      const canvas = document.createElement('canvas');
      canvas.className = 'sw-mouse-canvas';
      canvas.width = STAGE_W;
      canvas.height = STAGE_H;
      this.frame.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const particles = [];
      const colors = ['#6ee79a', '#2dd4bf', '#34d399', '#bbf7d0'];
      const toStage = (e) => {
        const r = this.frame.getBoundingClientRect();
        return { x: (e.clientX - r.left) / (this.scale || 1), y: (e.clientY - r.top) / (this.scale || 1) };
      };

      window.addEventListener('pointermove', (e) => {
        const p = toStage(e);
        if (p.x < 0 || p.x > STAGE_W || p.y < 0 || p.y > STAGE_H) return;
        if (Math.random() < 0.35) {
          particles.push({
            x: p.x + (Math.random() - 0.5) * 10,
            y: p.y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.9,
            vy: -0.35 - Math.random() * 0.6,
            r: 1.4 + Math.random() * 2.2,
            a: 0.7,
            decay: 0.025 + Math.random() * 0.02,
            c: colors[Math.floor(Math.random() * colors.length)]
          });
        }
      });

      this.frame.addEventListener('pointerdown', (e) => {
        if (e.target.closest('model-viewer, input, .paper, .modal, .overview, .sheet')) return;
        const p = toStage(e);
        if (p.x < 0 || p.x > STAGE_W || p.y < 0 || p.y > STAGE_H) return;
        const ping = document.createElement('div');
        ping.className = 'sw-click-ping';
        ping.style.left = `${p.x}px`;
        ping.style.top = `${p.y}px`;
        this.frame.appendChild(ping);
        setTimeout(() => ping.remove(), 650);
      });

      const loop = () => {
        ctx.clearRect(0, 0, STAGE_W, STAGE_H);
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.a -= p.decay;
          if (p.a <= 0) {
            particles.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = p.a;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        requestAnimationFrame(loop);
      };
      loop();
    }
  }

  window.SWDeck = {
    CH,
    Presenter,
    attachModelFallback,
    plateHtml,
    updatePlate,
    slides: []
  };
})();
