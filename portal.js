/* ══════════════════════════════════════════════════════════════
   JINI Apps Collection — Shared Portal UI & Motion Runtime
   Compatible with apps-data.js single source of truth.
══════════════════════════════════════════════════════════════ */

(function () {
  const APPS_LOGO_SVG = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2.5" y="2.5" width="8" height="8" rx="2.4" fill="rgba(244,243,239,0.88)"/>
      <rect x="2.5" y="13.5" width="8" height="8" rx="2.4" fill="rgba(244,243,239,0.42)"/>
      <rect x="13.5" y="13.5" width="8" height="8" rx="2.4" fill="#5EEAD4"/>
      <g class="logo-pop-tile">
        <rect x="13.5" y="2.5" width="8" height="8" rx="2.6" transform="rotate(8 17.5 6.5)" fill="#E8C589"/>
        <circle cx="17.6" cy="6.5" r="1.4" fill="#0B0C0F"/>
      </g>
    </svg>`;

  /* Official SanbonJINI M1 small-scale white monochrome mark (footer attribution) */
  const SANBONJINI_M1_SVG = `
    <svg width="18" height="20" viewBox="0 0 100 108" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(4 2)">
        <path d="M33 76 H72 C75 84 65 91 54 91 C43 91 35 87 31 81 L17 66 L23 66 Z" fill="#FFFFFF"/>
        <path d="M75 76 C91 69 95 82 78 85" stroke="#FFFFFF" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43 71 Q56 60 70 71" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="56" cy="64" r="1.7" fill="#FFFFFF"/>
        <path d="M56 92 V96 M46 97 H67" stroke="#FFFFFF" stroke-width="3.1" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M19 64 C11 52 24 44 43 45 C61 46 66 36 80 28" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M81 4 C83 11 85 12 92 14 C85 16 83 18 81 25 C79 18 77 16 70 14 C77 12 79 10 81 4 Z" fill="#FFFFFF"/>
      </g>
    </svg>`;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function extractHost(app) {
    if (!app.external || !app.href) return '';
    try {
      const parts = new URL(app.href).hostname.split('.');
      return parts.length >= 2 ? parts.slice(-2).join('.') : parts[0];
    } catch {
      return '외부';
    }
  }

  function formatDate(iso) {
    return iso ? String(iso).slice(0, 10) : '';
  }

  function badgesRowHtml(app) {
    const inner = `${authorBadgeHtml(app)}${deviceBadgesHtml(app)}${featureBadgesHtml(app)}`;
    return inner ? `<div class="k-tags">${inner}</div>` : '';
  }

  function renderMotionBackdrop() {
    return `
      <div class="scroll-bar"><div class="scroll-bar-fill" id="scroll-bar-fill"></div></div>
      <div class="bg-motion-layer" aria-hidden="true">
        <div class="bg-pattern-grid"></div>
        <div class="bg-shimmer-sweep"></div>
        <div class="bg-orb bg-orb-1"></div>
        <div class="bg-orb bg-orb-2"></div>
        <div class="bg-orb bg-orb-3"></div>
        <span class="bg-float-tile" style="top:90px;left:8%;width:52px;height:52px;--dur:11s;--r0:-8deg;--r1:10deg;--dx:16px;--dy:-24px;"></span>
        <span class="bg-float-tile mint" style="top:240px;right:7%;width:42px;height:42px;--dur:13s;--r0:12deg;--r1:-6deg;--dx:-18px;--dy:20px;"></span>
        <span class="bg-float-ring" style="top:130px;right:18%;width:180px;height:180px;"></span>
        <span class="bg-float-tile mint" style="top:68%;left:5%;width:38px;height:38px;--dur:14s;--r0:6deg;--r1:22deg;--dx:20px;--dy:-18px;"></span>
        <span class="bg-float-tile" style="top:82%;right:6%;width:56px;height:56px;--dur:15s;--r0:-10deg;--r1:8deg;--dx:-16px;--dy:-22px;"></span>
      </div>`;
  }

  function renderHeader(query, isHome) {
    const brandTag = isHome
      ? `<a class="ma-brand-group" href="index.html" id="brand-home" aria-label="JINI Apps Collection 홈">`
      : `<a class="ma-brand-group" href="index.html" aria-label="JINI Apps Collection 홈">`;
    return `
      <header class="ma-nav">
        <div class="ma-nav-inner">
          ${brandTag}
            <span class="app-logo-mark">${APPS_LOGO_SVG}</span>
            <span class="ma-site-title"><span class="accent">JINI</span> Apps Collection</span>
          </a>
          <div class="ma-nav-right">
            <div class="ma-search">
              <span class="ma-search-ico" aria-hidden="true">⌕</span>
              <input id="ma-search" type="search" placeholder="앱 이름, 기능, 제작자 검색..." value="${escapeHtml(query)}" aria-label="앱 검색">
              <span class="ma-kbd" aria-hidden="true">⌘K</span>
            </div>
            <button class="ma-cta-btn" type="button" id="btn-shuffle">🎲 랜덤</button>
          </div>
        </div>
      </header>`;
  }

  function renderFooter(showCounter) {
    const counterHtml = showCounter
      ? `<span class="ma-visit" id="visit-counter">👁️ <span id="visit-count">…</span>명 방문</span>`
      : '';
    return `
      <footer class="ma-footer">
        <a class="sbj-logo-m1" href="https://sanbonjini.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="sanbonjini 브랜드 사이트">
          ${SANBONJINI_M1_SVG}
          <span class="sbj-wordmark">sanbonjini<span class="sbj-dot-mid"></span></span>
        </a>
        <div class="ma-footer-meta">
          ${counterHtml}
          <span>Copyright All rights reserved by SanbonJINI, 2026</span>
        </div>
      </footer>`;
  }

  function renderShuffleModal() {
    return `
      <div class="modal-bg" id="shuffle-modal" role="dialog" aria-modal="true" aria-labelledby="shuffle-title">
        <div class="modal-box">
          <div style="font-family:var(--font-mono);font-size:11px;color:#5EEAD4;letter-spacing:0.08em;">RANDOM LAUNCHER</div>
          <h3 id="shuffle-title" style="font-size:18px;margin-top:6px;">지금 바로 즐겨볼 미니앱</h3>
          <div class="slot-window" id="slot-window">
            <div class="slot-ico" id="slot-ico">🎲</div>
            <div class="slot-name" id="slot-name">고르는 중...</div>
            <div class="slot-desc" id="slot-desc"></div>
          </div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="ma-cta-btn subtle" type="button" id="btn-respin">↻ 다시</button>
            <a class="ma-cta-btn" id="btn-launch-pick" href="#">바로 실행 →</a>
            <button class="ma-cta-btn subtle" type="button" id="btn-close-shuffle">닫기</button>
          </div>
        </div>
      </div>`;
  }

  function renderAppCard(app, idx, badgeHtml = '') {
    const stagger = Math.min(idx * 40, 220);
    const host = extractHost(app);
    return `
      <a class="k-card anim-in" style="--stagger:${stagger}ms" href="${app.href}" ${cardLinkAttrs(app)}>
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
          <div class="k-icon">${app.icon}</div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${badgeHtml}
            ${host ? `<span class="k-tag" style="font-family:var(--font-mono);font-size:10px;">${host}</span>` : ''}
            <span class="k-arrow-pill" aria-hidden="true">${app.external ? '↗' : '→'}</span>
          </div>
        </div>
        <div>
          <div class="k-title">${app.title}</div>
          <p class="k-desc" style="margin-top:5px;">${app.desc}</p>
        </div>
        ${badgesRowHtml(app)}
      </a>`;
  }

  function matchesApp(app, { cat, device, query }) {
    const okC = !cat || cat === 'all' || app.category === cat;
    const okD = !device || device === 'all' || (app.devices || []).includes(device);
    const q = (query || '').trim().toLowerCase();
    if (!q) return okC && okD;
    const catLabel = (CATEGORY_META[app.category] && CATEGORY_META[app.category].label) || '';
    const host = extractHost(app);
    const okQ = app.title.toLowerCase().includes(q)
      || app.desc.toLowerCase().includes(q)
      || (app.author && app.author.toLowerCase().includes(q))
      || catLabel.toLowerCase().includes(q)
      || host.toLowerCase().includes(q);
    return okC && okD && okQ;
  }

  function bindCardMotion(root) {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    root.querySelectorAll('.k-card').forEach(card => {
      if (finePointer && !reduced) {
        card.addEventListener('mousemove', e => {
          const r = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - r.left}px`);
          card.style.setProperty('--my', `${e.clientY - r.top}px`);
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
          card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      }

      if (!reduced) {
        card.addEventListener('pointerdown', e => {
          const r = card.getBoundingClientRect();
          const rip = document.createElement('span');
          rip.className = 'click-ripple';
          rip.style.left = `${e.clientX - r.left}px`;
          rip.style.top = `${e.clientY - r.top}px`;
          card.appendChild(rip);
          setTimeout(() => rip.remove(), 620);
        });
      }
    });
  }

  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const fill = document.getElementById('scroll-bar-fill');
      if (!fill) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      fill.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
    }, { passive: true });
  }

  function initVisitorCounter() {
    const countEl = document.getElementById('visit-count');
    if (!countEl) return;
    const NAMESPACE = 'mini-apps-chs2147';
    const KEY = 'landing';
    fetch(`https://api.counterapi.dev/v1/${NAMESPACE}/${KEY}/up`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => {
        countEl.textContent = data.count.toLocaleString('ko-KR');
      })
      .catch(() => {
        const el = document.getElementById('visit-counter');
        if (el) el.style.display = 'none';
      });
  }

  function initShuffleModal(poolFn) {
    let spinTimer = null;

    function open() {
      const pool = poolFn();
      if (!pool.length) return;
      const modal = document.getElementById('shuffle-modal');
      const win = document.getElementById('slot-window');
      const ico = document.getElementById('slot-ico');
      const name = document.getElementById('slot-name');
      const desc = document.getElementById('slot-desc');
      const launch = document.getElementById('btn-launch-pick');

      modal.classList.add('open');
      win.classList.add('spin');
      desc.textContent = '앱을 고르는 중...';

      clearInterval(spinTimer);
      let n = 0;
      spinTimer = setInterval(() => {
        const a = pool[Math.floor(Math.random() * pool.length)];
        ico.textContent = a.icon;
        name.textContent = a.title;
        if (++n >= 14) {
          clearInterval(spinTimer);
          win.classList.remove('spin');
          desc.textContent = a.desc;
          launch.href = a.href;
          if (a.external) {
            launch.target = '_blank';
            launch.rel = 'noopener noreferrer';
            launch.textContent = '새 탭에서 실행 ↗';
          } else {
            launch.removeAttribute('target');
            launch.removeAttribute('rel');
            launch.textContent = '바로 실행 →';
          }
        }
      }, 60);
    }

    function close() {
      clearInterval(spinTimer);
      document.getElementById('shuffle-modal')?.classList.remove('open');
    }

    document.getElementById('btn-respin')?.addEventListener('click', open);
    document.getElementById('btn-close-shuffle')?.addEventListener('click', close);
    document.getElementById('shuffle-modal')?.addEventListener('click', e => {
      if (e.target.id === 'shuffle-modal') close();
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') close();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        document.getElementById('ma-search')?.focus();
      }
    });

    return { open, close };
  }

  window.JiniPortal = {
    escapeHtml,
    extractHost,
    formatDate,
    badgesRowHtml,
    renderMotionBackdrop,
    renderHeader,
    renderFooter,
    renderShuffleModal,
    renderAppCard,
    matchesApp,
    bindCardMotion,
    initScrollProgress,
    initVisitorCounter,
    initShuffleModal,
  };
})();
